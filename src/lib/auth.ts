import type { User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

/** Returns the signed-in user only when Supabase verifies the session, else null. */
export async function getVerifiedUser(): Promise<User | null> {
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return null;
  return data.user;
}

export function needsEmailConfirmation(session: unknown) {
  return session == null;
}
