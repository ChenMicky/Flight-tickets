import { useState } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { useQueryClient } from '@tanstack/react-query';
import { LogOut, LayoutDashboard } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAccount } from './AccountProvider';
import { Button } from './ui/button';

export function AccountNavigation() {
  const { user, loading } = useAccount();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function signOut() {
    setBusy(true); setError('');
    await queryClient.cancelQueries();
    queryClient.clear();
    const { error } = await supabase.auth.signOut();
    if (error) { setError('登出失敗，請再試一次。'); setBusy(false); return; }
    await navigate({ to: '/auth', replace: true });
    setBusy(false);
  }
  if (loading) return <Button disabled>載入中…</Button>;
  if (!user) return <Button asChild><Link to="/auth">Sign in / 登入</Link></Button>;
  return <div className="flex flex-wrap items-center justify-end gap-2">
    <Button asChild variant="outline"><Link to="/dashboard"><LayoutDashboard />儀表板</Link></Button>
    <Button variant="ghost" onClick={signOut} disabled={busy}><LogOut />{busy ? '登出中…' : '登出'}</Button>
    {error && <p role="alert" className="w-full text-sm text-destructive">{error}</p>}
  </div>;
}