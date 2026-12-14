import { useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import { Plane, ArrowLeft, LoaderCircle } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { passwordResetRedirect } from '@/lib/auth';
import { usePageMeta } from '@/lib/page-meta';

// /forgot-password: asks Supabase to email a reset link that opens /reset-password.
export default function ForgotPasswordPage() {
  usePageMeta('忘記密碼 — Flight Price Notifier', [
    { name: 'description', content: '重設你的 Flight Price Notifier 帳戶密碼。' },
  ]);
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError('');
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: passwordResetRedirect(window.location.origin),
      });
      if (error) throw error;
      setSent(true);
    } catch (err) {
      const code = (err as { code?: string }).code;
      setError(code === 'over_email_send_rate_limit' || code === 'over_request_rate_limit'
        ? '寄信次數過多，請稍後再試。' : err instanceof Error ? err.message : '無法寄出重設信，請稍後再試。');
    } finally { setBusy(false); }
  }
  return <main className="mx-auto min-h-screen max-w-6xl px-6 py-6">
    <Button asChild variant="ghost"><Link to="/sign-in"><ArrowLeft />返回登入</Link></Button>
    <section className="mx-auto max-w-md py-16">
      <Plane className="mb-5 h-9 w-9 text-primary" />
      <p className="mb-2 font-medium text-muted-foreground">Flight Price Notifier</p>
      <h1 className="text-3xl font-bold">忘記密碼</h1>
      <p className="mt-3 mb-8 text-sm text-muted-foreground">輸入註冊時使用的 Email，我們會寄一封重設密碼的信給你。</p>
      {sent
        ? <p role="status" className="border-l-2 border-primary pl-3 text-sm leading-relaxed">
            如果 {email.trim()} 有註冊帳戶，重設密碼的信已經寄出。請查看信箱（包含垃圾郵件匣）並點擊信中的連結。
          </p>
        : <form onSubmit={submit} className="space-y-5">
            <div className="space-y-2"><label htmlFor="email" className="text-sm">Email</label><Input id="email" type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} /></div>
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            <Button type="submit" className="w-full" disabled={busy}>{busy && <LoaderCircle className="animate-spin" />}{busy ? '寄送中…' : '寄送重設密碼信'}</Button>
          </form>}
    </section>
  </main>;
}
