# Community moderation setup

## Workflow

- New community posts, comments and reviews are stored as `pending`.
- Uploaded HTML games are stored in the private `user-games` bucket first. They are copied to the public `community-games` bucket only after moderator approval.
- Visitors can read only approved community content.
- Contributors can see their own pending submissions but cannot approve them.
- Moderators can approve, reject or remove posts, comments, reviews and games.
- Visitors can report public posts, comments, reviews and games. Reports are visible only to moderators.
- Moderator authority is held in the non-public `private.moderation_admins` table. Browser users cannot grant themselves moderator access.

## Activate the owner moderator

1. Review and apply `supabase/migrations/20261216174500_add_community_moderation.sql` to the production Supabase project.
2. Sign in to the website with the owner account.
3. Copy the owner user's UUID from Supabase Dashboard → Authentication → Users.
4. Run in Supabase SQL Editor, replacing the placeholder:
   ```sql
   insert into private.moderation_admins (user_id)
   values ('YOUR_AUTH_USER_UUID')
   on conflict (user_id) do nothing;
   ```
5. Deploy the GitHub branch after merging the PR, then open `https://himalkoirala.com.np/moderation.html`.
6. Sign in. The page verifies permission through `is_current_user_moderator()`.
7. Test with a separate ordinary account before reopening public submissions.

## Safety checks

- Never expose a Supabase service-role or secret key in a browser file.
- Keep `user-games` private.
- Do not insert unreviewed HTML into the public bucket.
- Review the Supabase Security Advisor after the migration.
- Review reports and pending queues regularly; the dashboard must be actively operated.
- Review uploaded HTML source before approval. Moderation approval is not a guarantee that every script is harmless.
