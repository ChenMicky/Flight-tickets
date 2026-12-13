import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

// Runs in the browser with the signed-in user's session, so the profiles RLS
// policy (auth.uid() = id) scopes the query to the caller's own row.
export async function getOwnProfile(userId: string) {
  const { data, error } = await supabase
    .from("profiles")
    .select("display_name")
    .eq("id", userId)
    .single();
  if (error) throw new Error("無法載入個人資料，請稍後再試。");
  return data;
}

export const profileOptions = (userId: string) =>
  queryOptions({ queryKey: ["own-profile", userId], queryFn: () => getOwnProfile(userId) });
