import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import { LoaderCircle } from 'lucide-react';
import { TravelAuthLayout } from '@/components/TravelAuthLayout';
import { supabase } from '@/integrations/supabase/client';
import { useAccount } from '@/components/AccountProvider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { isRepeatedSignup, needsEmailConfirmation } from '@/lib/auth';
import { usePageMeta } from '@/lib/page-meta';

// /sign-in renders mode "login" and /sign-up renders mode "signup"; the tabs switch routes.
export default function AuthPage({ mode }: { mode: 'login' | 'signup' }) {
  usePageMeta('登入與註冊 — Flight Price Notifier', [
    { name: 'description', content: '註冊或登入 Flight Price Notifier，查看你的機票通知帳戶。' },
    { property: 'og:title', content: '登入與註冊 — Flight Price Notifier' },
    { property: 'og:description', content: '登入你的機票降價通知帳戶。' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' },
  ]);
  const { user } = useAccount();
  const navigate = useNavigate();
  const setMode = (next: 'login' | 'signup') => { void navigate(next === 'login' ? '/sign-in' : '/sign-up', { replace: true }); };
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  useEffect(() => { if (user) void navigate('/app', { replace: true }); }, [user, navigate]);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError(''); setMessage('');
    try {
      if (mode === 'signup') {
        const { data, error } = await supabase.auth.signUp({ email: email.trim(), password,
          options: { data: { display_name: name.trim() }, emailRedirectTo: window.location.origin },
        });
        if (error) throw error;
        if (isRepeatedSignup(data.user)) {
          setError('這個 Email 已經註冊過了，請改用登入。'); setPassword('');
        } else if (needsEmailConfirmation(data.session)) {
          setMessage('請查看你的信箱並點擊確認連結，完成後即可登入。'); setPassword('');
        } else await navigate('/app', { replace: true });
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) throw error;
        await navigate('/app', { replace: true });
      }
    } catch (err) {
      const code = (err as { code?: string }).code;
      setError(code === 'invalid_credentials' ? 'Email 或密碼不正確。' : code === 'email_not_confirmed'
        ? '請先在信箱中確認你的 Email。' : code === 'over_email_send_rate_limit' || code === 'over_request_rate_limit'
        ? '嘗試次數過多，請稍後再試。' : err instanceof Error ? err.message : '無法完成操作，請稍後再試。');
    } finally { setBusy(false); }
  }
  return <TravelAuthLayout backTo="/" backLabel="返回首頁">
      <h1 className="text-3xl font-bold tracking-tight">{mode === 'login' ? '登入你的帳戶' : '建立新帳戶'}</h1>
      <div className="my-7 grid grid-cols-2 gap-1 rounded-full bg-muted p-1">
        <Button className="rounded-full" variant={mode === 'login' ? 'default' : 'ghost'} disabled={busy} onClick={() => { setMode('login'); setError(''); setMessage(''); }}>登入</Button>
        <Button className="rounded-full" variant={mode === 'signup' ? 'default' : 'ghost'} disabled={busy} onClick={() => { setMode('signup'); setError(''); setMessage(''); }}>註冊</Button>
      </div>
      <form onSubmit={submit} className="space-y-5">
        {mode === 'signup' && <div className="space-y-2"><label htmlFor="display-name" className="text-sm">顯示名稱</label><Input id="display-name" className="h-11 rounded-xl bg-white" autoComplete="nickname" required maxLength={80} value={name} onChange={e => setName(e.target.value)} /></div>}
        <div className="space-y-2"><label htmlFor="email" className="text-sm">Email</label><Input id="email" className="h-11 rounded-xl bg-white" type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} /></div>
        <div className="space-y-2"><div className="flex items-center justify-between"><label htmlFor="password" className="text-sm">密碼</label>{mode === 'login' && <Link to="/forgot-password" className="text-sm text-muted-foreground underline-offset-4 hover:text-primary hover:underline">忘記密碼？</Link>}</div><Input id="password" className="h-11 rounded-xl bg-white" type="password" autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} required minLength={mode === 'signup' ? 8 : 1} value={password} onChange={e => setPassword(e.target.value)} />{mode === 'signup' && <p className="text-xs text-muted-foreground">至少 8 個字元</p>}</div>
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        {message && <p role="status" className="rounded-xl border-l-4 border-primary bg-accent px-4 py-3 text-sm leading-relaxed">{message}</p>}
        <Button type="submit" className="h-12 w-full rounded-full text-base shadow-glow" disabled={busy}>{busy && <LoaderCircle className="animate-spin" />}{busy ? '處理中…' : mode === 'login' ? '登入帳戶' : '建立帳戶'}</Button>
      </form>
  </TravelAuthLayout>;
}