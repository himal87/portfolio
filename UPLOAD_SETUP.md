# Online Games — Supabase setup

The website uses Supabase for account sign-in, private game storage, public community-game listings, community discussions, comments and game reviews.

The browser uses only the project's public publishable key. Never put a Supabase `service_role` key or any secret key in this repository.

## 1. Create a Supabase project

Create a project at https://supabase.com/dashboard.

## 2. Run all three database setup files

Open **SQL Editor → New query**. Run these repository files in this order, executing each file completely:

1. `upload-setup.sql` — creates the private `user_games` table and private `user-games` Storage bucket.
2. `community-games-setup.sql` — creates the public `community_games` table and public `community-games` Storage bucket used to publish player-submitted games.
3. `community-social-setup.sql` — creates community posts, comments and game-review tables, with row-level security policies.

Running only the first file is not sufficient for public game publishing or the Community section.

## 3. Connect the website

In Supabase, open **Project Settings → API** and copy the **Project URL** and **Publishable key**.

Edit `supabase-config.js` in this repository:

```js
window.ONLINE_GAMES_SUPABASE = {
  url: "https://YOUR_PROJECT_REF.supabase.co",
  publishableKey: "YOUR_SUPABASE_PUBLISHABLE_KEY"
};
```

Replace the example values with the project's real URL and public publishable key. A publishable key is intended for browser use. Do not use a secret or `service_role` key.

## 4. Configure authentication

The current `upload.html` implementation supports **email address and password** authentication, password recovery by email, and optional Google sign-in. It does not currently implement phone-number sign-in or SMS/OTP verification.

In **Authentication → Sign In / Providers**:

- Enable Email.
- Configure email confirmation and the email templates as required for your project.
- To enable Google sign-in, enable Google and provide the Google OAuth Web Client ID and Client Secret.

For Google sign-in, add `https://himalkoirala.com.np` to the Google OAuth client's authorized JavaScript origins. Add the callback URL displayed in the Supabase Google provider settings to its authorized redirect URIs.

In Supabase **Authentication → URL Configuration**, set the Site URL to:

`https://himalkoirala.com.np`

Add this redirect URL to the allow list:

`https://himalkoirala.com.np/upload.html`

Google provider guide: https://supabase.com/docs/guides/auth/social-sign-in/auth-google

## 5. Deploy and test

After the configuration file and website changes are deployed, open:

https://himalkoirala.com.np/upload.html

Test email signup, email confirmation, sign-in, password recovery, upload, preview and delete. Test Google sign-in only after configuring the Google provider.

The upload page accepts one self-contained `.html` or `.htm` file up to 5 MB. Each upload is stored in the user's private library and separately published in the public `community-games` bucket so it can appear in All Games. The preview uses a sandboxed iframe.

## Important

The SQL files configure the database and storage policies, but they do not configure email delivery, Google OAuth credentials or project URL settings. Those settings must be completed in the Supabase dashboard. The site-owner game cards are part of `index.html`; player-submitted games are loaded from `community_games`.


## Public submissions, privacy and content review

The public upload flow stores a private library copy and publishes a second copy in the public `community-games` bucket. The upload page accepts one HTML/HTM file up to 5 MB. A visitor's public copy can be played by anyone who visits the All Games collection. The private library is not a promise that the public copy is private.

The homepage Community section displays public member posts, questions, comments and game reviews. Review `community-social-setup.sql` and `community-games-setup.sql` against the live database. The existing SQL defines public reads and authenticated member submissions; it does not provide a complete moderator queue, pre-publication approval or a dedicated report-management dashboard.

Before enabling advertising, establish and operate a moderation process. Review reports, inspect uploaded HTML before allowing it to remain public, remove content that violates law or publisher policy, restrict repeat offenders and keep ads away from unreviewed user-generated content. The site includes a private contact form for content reports and privacy requests. Configure and test it using `CONTACT_SETUP.md`; the destination mailbox is stored only in Supabase Edge Function secrets, not in public website files.

Read `privacy.html` and `terms.html` before deployment. Update them whenever collection, storage, authentication, upload visibility, third-party providers or advertising integrations change.

## Production test checklist

- [ ] Confirm the production Supabase project URL and public publishable key in `supabase-config.js`. Never put a secret/service-role key in browser code.
- [ ] Confirm email sign-up, confirmation, sign-in and password recovery on the production domain.
- [ ] Confirm Google OAuth only if you intend to offer it.
- [ ] Verify private library records and private file objects cannot be read by another account or anonymous visitor.
- [ ] Verify public community-game rows/files are intentionally public, and deleting an upload removes both the public listing/file and private copy.
- [ ] Test community post, comment and review read/write/delete rules with anonymous and authenticated sessions.
- [ ] Test the advertising enquiry form, notification email, Resend delivery and rate limiting.
- [ ] Review every user-generated page before placing advertisements on it.


## Private contact form

Follow `CONTACT_SETUP.md` to apply the private contact-message migration, deploy the `contact-message` Edge Function and configure its private Resend notification secrets. The public form does not display or embed the destination mailbox. Do not place a private recipient address or a service-role key in browser code.

## Moderation workflow

New posts, comments, reviews and user-submitted games are pending by default. The migration `supabase/migrations/20261216174500_add_community_moderation.sql` adds status fields, report storage, moderator-only policies and private-first upload handling. Only approved content is publicly visible.

### Activate the moderator account

After applying the migration, sign in to the site with the owner account, copy its UUID from Supabase Dashboard → Authentication → Users, then run:

```sql
insert into private.moderation_admins (user_id)
values ('YOUR_AUTH_USER_UUID')
on conflict (user_id) do nothing;
```

Open `/moderation.html`, sign in with that account and review the pending queues. Never expose a service-role key in browser code. A game upload stays in private `user-games` storage until approval; approval copies it into the public `community-games` bucket.

### Required pre-launch tests

- [ ] Anonymous visitor cannot read pending posts, comments, reviews or game listings.
- [ ] Contributor can see their own pending content but cannot approve it.
- [ ] Ordinary authenticated account cannot call moderator actions or change moderation status.
- [ ] Moderator can approve, reject and remove each content type.
- [ ] Approved games are copied to public storage only after approval.
- [ ] Reports can be submitted and only moderators can read or resolve them.
- [ ] User can delete their own pending or approved upload without affecting another user's files.
- [ ] Re-run Supabase Security Advisor and resolve remaining critical findings.
