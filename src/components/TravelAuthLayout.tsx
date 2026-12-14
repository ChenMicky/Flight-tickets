import type { ReactNode } from "react";
import { Link } from "react-router";
import { Plane, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SkyBackdrop } from "@/components/SkyBackdrop";

// Shared frame for the sign-in / sign-up / password pages: sky background,
// script greeting, and a white rounded card holding the page's own content.
export function TravelAuthLayout({
  backTo,
  backLabel,
  children,
}: {
  backTo: string;
  backLabel: string;
  children: ReactNode;
}) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-sky">
      <SkyBackdrop />
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-6">
        <Button
          asChild
          variant="ghost"
          className="rounded-full text-white hover:bg-white/20 hover:text-white"
        >
          <Link to={backTo}>
            <ArrowLeft />
            {backLabel}
          </Link>
        </Button>
        <section className="mx-auto max-w-md pb-24 pt-8">
          <div className="mb-6 text-center text-white">
            <p className="font-script text-5xl leading-none drop-shadow-sm sm:text-6xl">
              Let&apos;s Travel
            </p>
            <div className="mx-auto mt-2 flex w-44 items-center gap-1">
              <span className="h-0.5 flex-1 rounded-full bg-white/90" />
              <Plane className="h-4 w-4 fill-white" />
            </div>
          </div>
          <div className="travel-card p-7 sm:p-8">
            <div className="mb-5 flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent text-primary">
                <Plane className="h-5 w-5" />
              </span>
              <p className="font-medium text-muted-foreground">Flight Price Notifier</p>
            </div>
            {children}
          </div>
        </section>
      </div>
    </main>
  );
}
