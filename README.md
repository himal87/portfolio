# Online Games

A browser-based games collection hosted at **https://himalkoirala.com.np**.

## Main files

- `index.html` — homepage, game collection, game launchers, multiplayer interfaces and Community UI.
- `three-cup-shuffle.html` — standalone Three-Cup Shuffle game embedded by the homepage.
- `upload.html` — account sign-in, HTML game publishing, private library, preview and deletion.
- `supabase-config.js` — Supabase project URL and public publishable key.
- `upload-setup.sql` — private user game library and Storage bucket.
- `community-games-setup.sql` — public player-submitted game listings and Storage bucket.
- `community-social-setup.sql` — community posts, comments and game reviews.
- `UPLOAD_SETUP.md` — complete Supabase setup and deployment instructions.

## Supabase setup

Follow [UPLOAD_SETUP.md](UPLOAD_SETUP.md). All three SQL files must be run in the documented order. Configure the Supabase project URL and publishable key in `supabase-config.js`.

Only a public publishable key belongs in browser code. Never commit a Supabase secret or `service_role` key.

## Current features

- Thirteen built-in browser games.
- Search, category filters and expandable game collection.
- Featured and popular game sections.
- Local game play and supported private multiplayer room flows.
- Three-Cup Shuffle with one-ball and two-ball modes.
- Community game publishing and public game listings.
- Community posts, comments, ratings and reviews.
- Email/password account sign-in and optional Google sign-in.

## Deployment

The repository is configured for the custom domain `himalkoirala.com.np` using the root `CNAME` file. The homepage entry point is `index.html`.


## Search discovery (SEO)

- `robots.txt` allows public crawling and points crawlers to `sitemap.xml`.
- `sitemap.xml` lists the canonical public pages.
- `games-like-poki.html` is an independent, factual guide comparing browser-game platforms and describing the 13 built-in games.
- Public pages use canonical URLs and page-specific descriptions and social-sharing metadata.
