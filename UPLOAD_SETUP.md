# Online Games — upload account setup

The upload page is in `upload.html`. It uses Supabase Auth for accounts and a private Supabase Storage bucket for game files. The browser uses only the project's public publishable key; never place a Supabase `service_role` or secret key in this repository.

## 1. Create a Supabase project

Create a project at https://supabase.com/dashboard.

## 2. Create the private library

Open **SQL Editor → New query**, paste the complete contents of `upload-setup.sql`, and run it.

This creates:
- The `user_games` table for game titles and file metadata.
- A private `user-games` storage bucket.
- Row Level Security and storage policies that restrict each account to its own files.

## 3. Connect this website

In Supabase, open **Project Settings → API** and copy:
- **Project URL**
- **Publishable key** (the legacy anon key also works)

Edit `supabase-config.js` in this repository and replace the two placeholders:

```js
window.ONLINE_GAMES_SUPABASE = {
  url: "https://YOUR_PROJECT_REF.supabase.co",
  publishableKey: "YOUR_SUPABASE_PUBLISHABLE_KEY"
};
```

Only the URL and public publishable key belong here. Do not add a secret or service-role key.

## 4. Enable account methods

In **Authentication → Sign In / Providers**:
- Enable Email.
- Enable Phone for phone-number/password accounts.
- Enable Google and complete the Google OAuth client setup.

For phone-number signup confirmation, configure an SMS provider in Supabase. The upload page includes a 6-digit SMS verification step when Supabase requires phone confirmation. Supabase documents phone/password accounts and the SMS verification flow in its password guide: https://supabase.com/docs/guides/auth/passwords

For Google sign-in, add the website origin `https://himalkoirala.com.np` to the Google OAuth client's authorized JavaScript origins. Add the callback URL shown in the Supabase Google provider settings to the Google OAuth client's authorized redirect URIs. In Supabase **Authentication → URL Configuration**, set the Site URL to:

`https://himalkoirala.com.np`

Add this redirect URL to the allow list:

`https://himalkoirala.com.np/upload.html`

Google provider setup guide: https://supabase.com/docs/guides/auth/social-sign-in/auth-google

## 5. Publish and test

After the configuration file is committed and the site has redeployed, open:

https://himalkoirala.com.np/upload.html

Test email signup, phone signup/verification, Google sign-in, upload, preview, and delete. The upload page currently accepts a single self-contained `.html` or `.htm` file up to 5 MB. Files are private to the account and run in a sandboxed preview frame.

## Important

The GitHub changes provide the upload page, client-side Auth/Storage integration, configuration template, and SQL policies. Authentication and uploads will not work until a Supabase project is created, the SQL is run, the public project values are added to `supabase-config.js`, and the chosen Auth providers are enabled. Email/SMS delivery and Google OAuth credentials are managed in the Supabase dashboard.
