import { Plane } from "lucide-react";

// Decorative sky: drifting clouds and a dashed flight path. Sits behind page content.
export function SkyBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="cloud left-[-6rem] top-24 h-24 w-72" />
      <div className="cloud right-[-4rem] top-64 h-28 w-80 opacity-80" />
      <div className="cloud left-[18%] top-[55%] h-20 w-64 opacity-70" />
      <div className="cloud bottom-10 right-[12%] h-24 w-96 opacity-90" />
      <div className="cloud bottom-[-3rem] left-[-5rem] h-32 w-[28rem]" />
      <svg
        className="absolute bottom-6 right-6 h-24 w-80 opacity-70 sm:right-16"
        viewBox="0 0 320 96"
        fill="none"
      >
        <path
          d="M4 90 C80 70 170 80 280 26"
          stroke="#fff"
          strokeWidth="2"
          strokeDasharray="6 8"
          strokeLinecap="round"
        />
      </svg>
      <Plane className="absolute bottom-[6.6rem] right-6 h-8 w-8 -rotate-12 fill-white/70 text-[#3b7ddd] sm:right-16" />
    </div>
  );
}
