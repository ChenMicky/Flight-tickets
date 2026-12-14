import { Suspense } from 'react';
import { Link } from 'react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import type { User } from '@supabase/supabase-js';
import { Plane, UserRound, Bell } from 'lucide-react';
import { AccountNavigation } from '@/components/AccountNavigation';
import { SkyBackdrop } from '@/components/SkyBackdrop';
import { useAccount } from '@/components/AccountProvider';
import { profileOptions } from '@/lib/profile';
import { usePageMeta } from '@/lib/page-meta';

export default function Dashboard() {
  usePageMeta('我的儀表板 — Flight Price Notifier', [
    { name: 'description', content: '你的 Flight Price Notifier 帳戶與機票通知儀表板。' },
    { property: 'og:title', content: '我的儀表板 — Flight Price Notifier' },
    { property: 'og:description', content: '你的個人機票降價通知帳戶。' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' },
    { name: 'robots', content: 'noindex' },
  ]);
  // RequireAccount only renders this page for a signed-in user.
  const { user } = useAccount();
  return <Suspense fallback={null}><DashboardContent user={user!} /></Suspense>;
}

function DashboardContent({ user }: { user: User }) {
  const { data: profile } = useSuspenseQuery(profileOptions(user.id));
  return <div className="relative min-h-screen overflow-hidden bg-sky">
    <SkyBackdrop />
    <header className="relative z-10 mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5">
      <Link to="/" className="flex items-center gap-2 font-semibold text-white"><span className="grid h-9 w-9 place-items-center rounded-xl bg-white text-primary shadow-glow"><Plane className="h-4 w-4" /></span>Flight Price Notifier</Link>
      <AccountNavigation />
    </header>
    <main className="relative z-10 mx-auto max-w-6xl px-6 pb-32 pt-8">
      <div className="text-white">
        <p className="font-script text-4xl leading-none sm:text-5xl">Let&apos;s Travel</p>
        <p className="mt-4 text-sm text-white/85">我的帳戶</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">你好，{profile.display_name || '旅人'}</h1>
      </div>
      <div className="travel-card mt-8 overflow-hidden">
        <section className="p-7 sm:p-8">
          <h2 className="flex items-center gap-3 text-lg font-semibold"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-accent text-primary"><UserRound className="h-5 w-5" /></span>個人資料</h2>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2"><div className="rounded-xl border bg-muted/60 px-4 py-3"><dt className="text-sm text-muted-foreground">顯示名稱</dt><dd className="mt-1 break-words font-medium">{profile.display_name || '尚未設定'}</dd></div><div className="rounded-xl border bg-muted/60 px-4 py-3"><dt className="text-sm text-muted-foreground">Email</dt><dd className="mt-1 break-all font-medium">{user.email}</dd></div></dl>
        </section>
        <section className="border-t p-7 sm:p-8"><h2 className="flex items-center gap-3 text-lg font-semibold"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-accent text-primary"><Bell className="h-5 w-5" /></span>機票通知</h2><p className="mt-4 text-sm text-muted-foreground">航線追蹤與降價通知尚未啟用。</p></section>
      </div>
    </main>
  </div>;
}
