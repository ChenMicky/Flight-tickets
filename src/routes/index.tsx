import { createFileRoute } from "@tanstack/react-router";
import { Plane, BellRing, Radar, CalendarX } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Flight Price Notifier — 機票降價通知" },
      {
        name: "description",
        content: "設定航線與目標價，機票降價就通知你。We email you when the fare from Taipei drops.",
      },
      { property: "og:title", content: "Flight Price Notifier — 機票降價通知" },
      {
        property: "og:description",
        content: "Set a route and a target price — we email you when the fare drops.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const features = [
  {
    icon: Radar,
    title: "盯緊熱門航線",
    en: "Always-on route watching",
    body: "持續監控台北出發的熱門航線（東京、首爾），自動抓最低票價。",
  },
  {
    icon: BellRing,
    title: "達標自動通知",
    en: "Target-price email alerts",
    body: "低於你設定的目標價，就寄 email 提醒你，附上立即訂購連結。",
  },
  {
    icon: CalendarX,
    title: "隨時取消",
    en: "Cancel anytime",
    body: "月訂閱制，不想用隨時停，沒有綁約。",
  },
];

function Index() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-hero" />
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2 font-semibold">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-primary text-primary-foreground">
            <Plane className="h-4 w-4" />
          </span>
          Flight Price Notifier
        </div>
        <button
          type="button"
          className="rounded-lg bg-gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
        >
          Sign in / 登入
        </button>
      </header>

      <main className="relative z-10">
        <section className="mx-auto max-w-4xl px-6 pb-24 pt-20 text-center sm:pt-28">
          <Reveal>
            <p className="mb-5 inline-block rounded-full border bg-card/60 px-3 py-1 text-xs text-muted-foreground">
              台北出發 · 東京 · 首爾
            </p>
            <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">
              Flight Price <span className="text-gradient">Notifier</span>
            </h1>
            <p className="mt-6 text-xl font-medium sm:text-2xl">設定航線與目標價，機票降價就通知你</p>
            <p className="mt-3 text-muted-foreground">
              Set a route and a target price — we email you when the fare drops.
            </p>
          </Reveal>
        </section>

        <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-28 md:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.en} delay={i * 120}>
              <div className="h-full rounded-2xl border bg-card p-7 transition-colors hover:border-primary/60">
                <span className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-accent text-primary-glow">
                  <f.icon className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-semibold">
                  {f.title} <span className="text-sm font-normal text-muted-foreground">({f.en})</span>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
              </div>
            </Reveal>
          ))}
        </section>
      </main>

      <footer className="relative z-10 border-t py-8 text-center text-sm text-muted-foreground">
        © 2026 Flight Price Notifier
      </footer>
    </div>
  );
}
