import { useEffect, useState } from "react";
import logoAsset from "@/assets/nyne-logo.png.asset.json";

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
      className={`fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-background transition-opacity duration-700 ${
        phase === "out" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 animate-pulse-glow rounded-full bg-primary/30 blur-[90px]" />
      <img
        src={logoAsset.url}
        alt=""
        width={1264}
        height={257}
        className="intro-logo absolute left-1/2 top-1/2 w-56 max-w-[70vw] sm:w-64"
      />
      <div className="absolute left-1/2 top-[calc(50%+5.5rem)] h-[3px] w-44 -translate-x-1/2 overflow-hidden bg-secondary">
        <span
          className="bg-brand-gradient block h-full origin-left"
          style={{ animation: "nyne-load 1.5s cubic-bezier(0.16,1,0.3,1) forwards" }}
        />
      </div>
      <style>{`@keyframes nyne-load{from{transform:scaleX(0)}to{transform:scaleX(1)}}`}</style>
    </div>
  );
}
