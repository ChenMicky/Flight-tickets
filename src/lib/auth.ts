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

/** Supabase hides existing emails on sign-up: it returns a user with no identities and sends no email. */
export function isRepeatedSignup(user: { identities?: unknown[] | null } | null | undefined) {
  return !!user && Array.isArray(user.identities) && user.identities.length === 0;
}

/** Path of the page the password-reset email links to. */
export const RESET_PASSWORD_PATH = "/reset-password";

/** Absolute redirect URL for supabase.auth.resetPasswordForEmail. */
export function passwordResetRedirect(origin: string) {
  return `${origin}${RESET_PASSWORD_PATH}`;
}

/**
 * Supabase reports a bad or expired email link in the URL hash or query,
 * e.g. #error=access_denied&error_code=otp_expired. Returns the error code, or null.
 */
export function authLinkError(hash: string, search = ""): string | null {
  for (const part of [hash.replace(/^#/, ""), search.replace(/^\?/, "")]) {
    const params = new URLSearchParams(part);
    const code = params.get("error_code") ?? params.get("error");
    if (code) return code;
  }
  return null;
}
