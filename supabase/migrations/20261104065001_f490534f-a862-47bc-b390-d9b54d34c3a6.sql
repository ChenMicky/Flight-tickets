REVOKE EXECUTE ON FUNCTION public.handle_new_profile() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.touch_profile_updated_at() FROM PUBLIC, anon, authenticated;