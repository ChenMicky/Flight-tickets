import { createServerFn } from '@tanstack/react-start';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';

export const getOwnProfile = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase.from('profiles')
      .select('display_name').eq('id', context.userId).single();
    if (error) throw new Error('無法載入個人資料，請稍後再試。');
    return data;
  });