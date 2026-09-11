import { useEffect, useState } from "react";
import logoAsset from "@/assets/Nyne_Logo-without_background.png.asset.json";

/**
 * Branded intro: the mark glows in while a gradient bar fills, then the veil
 * lifts. Shown once per browser session.
 */
export function IntroLoader() {
  const [phase, setPhase] = useState<"hidden" | "in" | "out">("hidden");

  useEffect(() => {
    if (sessionStorage.getItem("nyne-intro") === "seen") return;
    sessionStorage.setItem("nyne-intro", "seen");
    setPhase("in");
    const a = setTimeout(() => setPhase("out"), 1500);
    const b = setTimeout(() => setPhase("hidden"), 2300);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);

  if (phase === "hidden") return null;

  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[10000] grid place-items-center bg-background transition-opacity duration-700 ${
        phase === "out" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="absolute inset-0 grid place-items-center">
        <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 animate-pulse-glow rounded-full bg-primary/30 blur-[90px]" />
        <div className="relative h-[8.75rem] w-56 overflow-hidden sm:h-[9.5rem] sm:w-60">
          <img
            src={logoAsset.url}
            alt=""
            width={1619}
            height={1029}
            className="intro-logo absolute h-full w-auto max-w-none object-contain"
          />
        </div>
      </div>
      <div className="absolute left-1/2 top-[calc(50%+4.75rem)] h-[3px] w-44 -translate-x-1/2 overflow-hidden bg-secondary sm:top-[calc(50%+5.1rem)]">
        <span
          className="bg-brand-gradient block h-full origin-left"
          style={{ animation: "nyne-load 1.5s cubic-bezier(0.16,1,0.3,1) forwards" }}
        />
      </div>
      <style>{`@keyframes nyne-load{from{transform:scaleX(0)}to{transform:scaleX(1)}}`}</style>
    </div>
  );
}
