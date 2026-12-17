-- Allow a game owner to update an existing upload without creating a second guide.
-- The community_games row ID is the stable guide identity. The existing moderation
-- trigger resets owner edits to pending, so changed games must be reviewed again.

grant update (title,description,storage_path,original_file_name,file_size)
  on public.user_games to authenticated;

drop policy if exists "Owners can update their own saved games" on public.user_games;
create policy "Owners can update their own saved games"
  on public.user_games for update to authenticated
  using ((select auth.uid())=user_id)
  with check ((select auth.uid())=user_id);

grant update (title,description,storage_path,original_file_name,file_size,guide_objective,guide_controls,guide_instructions,guide_tips)
  on public.community_games to authenticated;

drop policy if exists "Owners can update their own uploaded games" on public.community_games;
create policy "Owners can update their own uploaded games"
  on public.community_games for update to authenticated
  using ((select auth.uid())=user_id)
  with check ((select auth.uid())=user_id and moderation_status='pending');

-- Public files live under the same owner UUID folder as their private source.
-- Owners may remove only objects in their own folder when replacing a version;
-- moderator approval remains the only path that publishes a new public object.
drop policy if exists "Owners can remove their own community game files" on storage.objects;
create policy "Owners can remove their own community game files"
  on storage.objects for delete to authenticated
  using (
    bucket_id='community-games'
    and (storage.foldername(name))[1]=(select auth.uid())::text
  );

notify pgrst,'reload schema';
