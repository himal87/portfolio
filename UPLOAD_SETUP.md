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
