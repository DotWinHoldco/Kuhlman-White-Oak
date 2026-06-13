-- ============================================================================
-- 0002_harden_handle_new_user.sql
-- handle_new_user() is a SECURITY DEFINER function fired only by the
-- on_auth_user_created trigger. It is never meant to be called directly through
-- the PostgREST RPC surface, so revoke EXECUTE from the API roles. Trigger
-- execution does not depend on the inserting role holding EXECUTE, so signup is
-- unaffected. Clears Supabase linter 0028/0029.
-- ============================================================================

revoke execute on function public.handle_new_user() from public, anon, authenticated;
