import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import { Plane, ArrowLeft, LoaderCircle } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAccount } from '@/components/AccountProvider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { authLinkError } from '@/lib/auth';
import { usePageMeta } from '@/lib/page-meta';

// /reset-password: the reset email lands here. Supabase turns the link's token into a
// short recovery session (AccountProvider sees the user), then the user picks a new password.
export default function ResetPasswordPage() {
  usePageMeta('設定新密碼 — Flight Price Notifier', [
    { name: 'description', content: '為你的 Flight Price Notifier 帳戶設定新密碼。' },
  ]);
  const { user, loading } = useAccount();
  const navigate = useNavigate();
  // Read before the Supabase client clears the hash.
  const [linkError] = useState(() => authLinkError(window.location.hash, window.location.search));
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError('');
    if (password !== confirm) { setError('兩次輸入的密碼不一致。'); return; }
    setBusy(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      await navigate('/app', { replace: true });
    } catch (err) {
      const code = (err as { code?: string }).code;
      setError(code === 'same_password' ? '新密碼不能和舊密碼相同。' : code === 'weak_password'
        ? '密碼強度不足，請換一個更長或更複雜的密碼。' : err instanceof Error ? err.message : '無法更新密碼，請稍後再試。');
    } finally { setBusy(false); }
  }
  const invalidLink = !loading && !user;
  return <main className="mx-auto min-h-screen max-w-6xl px-6 py-6">
    <Button asChild variant="ghost"><Link to="/sign-in"><ArrowLeft />返回登入</Link></Button>
    <section className="mx-auto max-w-md py-16">
      <Plane className="mb-5 h-9 w-9 text-primary" />
      <p className="mb-2 font-medium text-muted-foreground">Flight Price Notifier</p>
      <h1 className="text-3xl font-bold">設定新密碼</h1>
      {loading
        ? <p className="mt-8 flex items-center gap-2 text-sm text-muted-foreground"><LoaderCircle className="h-4 w-4 animate-spin" />驗證連結中…</p>
        : invalidLink
        ? <div className="mt-8 space-y-5">
            <p role="alert" className="text-sm text-destructive">
              {linkError === 'otp_expired' ? '這個重設連結已經過期。' : '這個重設連結無效或已經使用過。'}請重新申請一封重設密碼信。
            </p>
            <Button asChild className="w-full"><Link to="/forgot-password">重新寄送重設信</Link></Button>
          </div>
        : <form onSubmit={submit} className="mt-8 space-y-5">
            {user?.email && <p className="text-sm text-muted-foreground">帳戶：{user.email}</p>}
            <div className="space-y-2"><label htmlFor="new-password" className="text-sm">新密碼</label><Input id="new-password" type="password" autoComplete="new-password" required minLength={8} value={password} onChange={e => setPassword(e.target.value)} /><p className="text-xs text-muted-foreground">至少 8 個字元</p></div>
            <div className="space-y-2"><label htmlFor="confirm-password" className="text-sm">確認新密碼</label><Input id="confirm-password" type="password" autoComplete="new-password" required minLength={8} value={confirm} onChange={e => setConfirm(e.target.value)} /></div>
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            <Button type="submit" className="w-full" disabled={busy}>{busy && <LoaderCircle className="animate-spin" />}{busy ? '更新中…' : '更新密碼'}</Button>
          </form>}
    </section>
  </main>;
}
