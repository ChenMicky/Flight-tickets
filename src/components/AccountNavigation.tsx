import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useQueryClient } from '@tanstack/react-query';
import { LogOut, LayoutDashboard } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAccount } from './AccountProvider';
import { Button } from './ui/button';

// Styled for the sky-blue page headers it sits on.
const pill = 'rounded-full border-0 bg-white px-5 text-primary shadow-glow hover:bg-white/90 hover:text-primary';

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
    await navigate('/sign-in', { replace: true });
    setBusy(false);
  }
  if (loading) return <Button disabled className={pill}>載入中…</Button>;
  if (!user) return <Button asChild className={pill}><Link to="/sign-in">Sign in / 登入</Link></Button>;
  return <div className="flex flex-wrap items-center justify-end gap-2">
    <Button asChild variant="outline" className={pill}><Link to="/app"><LayoutDashboard />儀表板</Link></Button>
    <Button variant="ghost" className="rounded-full text-white hover:bg-white/20 hover:text-white" onClick={signOut} disabled={busy}><LogOut />{busy ? '登出中…' : '登出'}</Button>
    {error && <p role="alert" className="w-full rounded-full bg-white px-3 py-1 text-right text-sm text-destructive">{error}</p>}
  </div>;
}