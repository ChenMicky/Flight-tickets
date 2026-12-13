import { Suspense } from 'react';
import { Link } from 'react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import type { User } from '@supabase/supabase-js';
import { Plane, UserRound, Bell } from 'lucide-react';
import { AccountNavigation } from '@/components/AccountNavigation';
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
  return <div className="min-h-screen">
    <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-b px-6 py-5">
      <Link to="/" className="flex items-center gap-2 font-semibold"><Plane className="h-5 w-5 text-primary" />Flight Price Notifier</Link>
      <AccountNavigation />
    </header>
    <main className="mx-auto max-w-6xl px-6 py-12">
      <p className="text-sm text-muted-foreground">我的帳戶</p>
      <h1 className="mt-3 text-3xl font-bold">你好，{profile.display_name || '旅人'}</h1>
      <section className="mt-10 border-y py-6">
        <h2 className="flex items-center gap-2 text-lg font-semibold"><UserRound className="h-5 w-5 text-primary" />個人資料</h2>
        <dl className="mt-6 grid gap-6 sm:grid-cols-2"><div><dt className="text-sm text-muted-foreground">顯示名稱</dt><dd className="mt-1 break-words">{profile.display_name || '尚未設定'}</dd></div><div><dt className="text-sm text-muted-foreground">Email</dt><dd className="mt-1 break-all">{user.email}</dd></div></dl>
      </section>
      <section className="py-8"><h2 className="flex items-center gap-2 text-lg font-semibold"><Bell className="h-5 w-5 text-primary" />機票通知</h2><p className="mt-4 text-sm text-muted-foreground">航線追蹤與降價通知尚未啟用。</p></section>
    </main>
  </div>;
}