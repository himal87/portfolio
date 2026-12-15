import { createClient } from "npm:@supabase/supabase-js@2";

const allowedOrigins = new Set([
  "https://himalkoirala.com.np",
  "https://www.himalkoirala.com.np",
]);

function response(body: unknown, status: number, origin: string | null) {
  const headers = new Headers({
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "Vary": "Origin",
  });
  if (origin && allowedOrigins.has(origin)) {
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set("Access-Control-Allow-Methods", "POST, OPTIONS, GET");
    headers.set("Access-Control-Allow-Headers", "apikey, content-type, x-client-info, authorization");
  }
  return new Response(JSON.stringify(body), { status, headers });
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[ch] || ch));
}

async function sha256(value: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") {
    if (!origin || !allowedOrigins.has(origin)) return new Response(null, { status: 403 });
    return response({ ok: true }, 200, origin);
  }
  if (req.method === "GET") return response({ ok: true, service: "contact-message" }, 200, origin);
  if (req.method !== "POST") return response({ ok: false, message: "Method not allowed." }, 405, origin);
  if (!origin || !allowedOrigins.has(origin)) return response({ ok: false, message: "This website is not allowed to submit this form." }, 403, origin);

  try {
    const contentLength = Number(req.headers.get("content-length") || "0");
    if (contentLength > 7000) return response({ ok: false, message: "The submitted message is too large." }, 413, origin);
    const body = await req.json();

    // Quietly discard automated submissions caught by the honeypot.
    if (typeof body.website === "string" && body.website.trim()) {
      return response({ ok: true, message: "Your message has been received." }, 202, origin);
    }

    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const subject = String(body.subject || "").trim();
    const message = String(body.message || "").trim();
    if (name.length < 1 || name.length > 100 ||
        email.length < 5 || email.length > 160 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        subject.length < 2 || subject.length > 140 ||
        message.length < 5 || message.length > 5000) {
      return response({ ok: false, message: "Please check your name, email, subject and message." }, 400, origin);
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const secretMap = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}");
    const secretKey = secretMap.default || Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const resendKey = Deno.env.get("RESEND_API_KEY");
    const recipient = Deno.env.get("CONTACT_RECIPIENT");
    if (!supabaseUrl || !secretKey || !resendKey || !recipient) {
      console.error("Contact message service is missing required server-side configuration.");
      return response({ ok: false, message: "The contact service is not configured yet. Please try again later." }, 503, origin);
    }

    const admin = createClient(supabaseUrl, secretKey, { auth: { autoRefreshToken: false, persistSession: false } });
    const forwarded = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("cf-connecting-ip") || "unknown";
    const ipHash = await sha256(forwarded + "|himal-arcade-contact");
    const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { count, error: countError } = await admin.from("contact_messages")
      .select("id", { count: "exact", head: true })
      .eq("ip_hash", ipHash).gte("created_at", since);
    if (countError) {
      console.error("Contact rate-limit lookup failed:", countError.message);
      return response({ ok: false, message: "The contact service is temporarily unavailable." }, 503, origin);
    }
    if ((count || 0) >= 5) {
      return response({ ok: false, message: "Too many messages from this connection. Please try again later." }, 429, origin);
    }

    const { data: saved, error: insertError } = await admin.from("contact_messages")
      .insert({ name, email, subject, message, ip_hash: ipHash, email_status: "pending" })
      .select("id,created_at").single();
    if (insertError || !saved) {
      console.error("Contact message could not be stored:", insertError?.message || "No row returned");
      return response({ ok: false, message: "Your message could not be saved. Please try again." }, 503, origin);
    }

    const html = `
      <h2>New website contact message — Himal Arcade</h2>
      <table cellpadding="8" cellspacing="0" border="1" style="border-collapse:collapse">
        <tr><th align="left">Name</th><td>${escapeHtml(name)}</td></tr>
        <tr><th align="left">Email</th><td>${escapeHtml(email)}</td></tr>
        <tr><th align="left">Subject</th><td>${escapeHtml(subject)}</td></tr>
        <tr><th align="left">Message</th><td>${escapeHtml(message).replace(/\n/g, "<br>")}</td></tr>
        <tr><th align="left">Received</th><td>${escapeHtml(saved.created_at)}</td></tr>
        <tr><th align="left">Reference</th><td>${escapeHtml(saved.id)}</td></tr>
      </table>`;

    try {
      const mail = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Authorization": "Bearer " + resendKey,
          "Content-Type": "application/json",
          "Idempotency-Key": "himal-arcade-contact-" + saved.id,
        },
        body: JSON.stringify({
          from: "Himal Arcade <onboarding@resend.dev>",
          to: [recipient],
          reply_to: email,
          subject: "Website contact: " + subject,
          html,
        }),
        signal: AbortSignal.timeout(10000),
      });
      const result = await mail.json().catch(() => ({}));
      if (!mail.ok || !result.id) throw new Error(String(result.message || result.error || ("Resend HTTP " + mail.status)).slice(0, 240));
      await admin.from("contact_messages").update({ email_status: "sent", email_error: null }).eq("id", saved.id);
      return response({ ok: true, message: "Your message has been sent. Thank you for contacting us." }, 202, origin);
    } catch (mailError) {
      const reason = (mailError instanceof Error ? mailError.message : "Email delivery failed.").slice(0, 240);
      await admin.from("contact_messages").update({ email_status: "failed", email_error: reason }).eq("id", saved.id);
      console.error("Contact message email delivery failed:", reason);
      return response({ ok: false, message: "Your message was saved, but email delivery failed. Please try again later." }, 503, origin);
    }
  } catch (error) {
    console.error("Contact message request failed:", error instanceof Error ? error.message : "Unknown error");
    return response({ ok: false, message: "Something went wrong while sending your message." }, 500, origin);
  }
});
