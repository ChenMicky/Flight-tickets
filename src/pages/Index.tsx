import { Plane, BellRing, Radar, CalendarX } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { AccountNavigation } from "@/components/AccountNavigation";
import { SantoriniScene } from "@/components/SantoriniScene";
import { SkyBackdrop } from "@/components/SkyBackdrop";
import { usePageMeta } from "@/lib/page-meta";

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

export default function Index() {
  usePageMeta("Flight Price Notifier — 機票降價通知", [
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
  ]);
  return (
    <div className="relative min-h-screen overflow-hidden bg-sky">
      <SkyBackdrop />
      <header className="relative z-10 mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5">
        <div className="flex items-center gap-2 font-semibold text-white">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-white text-primary shadow-glow">
            <Plane className="h-4 w-4" />
          </span>
          Flight Price Notifier
        </div>
        <AccountNavigation />
      </header>

      <main className="relative z-10">
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-10 pt-8 sm:pt-12 lg:grid-cols-[1.05fr_1fr]">
          <Reveal>
            <div className="text-white">
              <p className="font-script text-6xl leading-[0.95] drop-shadow-sm sm:text-8xl">
                Let&apos;s
                <br />
                Travel
              </p>
              <div className="mt-3 flex w-64 items-center gap-1 sm:w-80" aria-hidden="true">
                <span className="h-0.5 flex-1 -rotate-2 rounded-full bg-white/90" />
                <Plane className="h-5 w-5 fill-white" />
              </div>
              <p className="mt-7 inline-block rounded-full bg-white/25 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                台北出發 · 東京 · 首爾
              </p>
              <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">
                Flight Price Notifier
              </h1>
              <p className="mt-5 text-xl font-medium sm:text-2xl">
                設定航線與目標價，機票降價就通知你
              </p>
              <p className="mt-3 text-white/85">
                Set a route and a target price — we email you when the fare drops.
              </p>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="relative">
              <Plane
                aria-hidden="true"
                className="absolute -right-2 -top-10 z-10 h-20 w-20 rotate-[-30deg] fill-white text-slate-300 drop-shadow-lg sm:h-24 sm:w-24"
              />
              <div className="overflow-hidden rounded-[2rem] border-4 border-white/70 shadow-[var(--shadow-card)]">
                <SantoriniScene className="block aspect-[10/7] w-full" />
              </div>
            </div>
          </Reveal>
        </section>

        <section className="relative mx-auto max-w-6xl px-6 pb-32">
          <Reveal>
            <div className="travel-card overflow-hidden">
              <div className="grid md:grid-cols-3">
                {features.map((f, i) => (
                  <div
                    key={f.en}
                    className={`p-7 ${i > 0 ? "border-t md:border-l md:border-t-0" : ""}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-accent text-primary">
                        <f.icon className="h-5 w-5" />
                      </span>
                      <h3 className="text-lg font-semibold">
                        {f.title}{" "}
                        <span className="block text-sm font-normal text-muted-foreground">
                          ({f.en})
                        </span>
                      </h3>
                    </div>
                    <span
                      className="mt-4 block h-0.5 w-16 rounded-full bg-primary"
                      aria-hidden="true"
                    />
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="relative z-10 py-8 text-center text-sm text-slate-600">
        © 2026 Flight Price Notifier
      </footer>
    </div>
  );
}
