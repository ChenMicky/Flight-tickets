import { redirect } from '@tanstack/react-router';
import { supabase } from '@/integrations/supabase/client';

export async function requireAccount() {
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) throw redirect({ to: '/auth' });
  return { user: data.user };
}

export function needsEmailConfirmation(session: unknown) {
  return session == null;
}