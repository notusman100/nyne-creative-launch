import { useEffect, useRef, useState } from "react";

/**
 * Custom cursor: a small gradient dot with a trailing ring that grows and
 * softens over interactive elements. Disabled entirely on touch/coarse pointers.
 */
export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);
    document.documentElement.classList.add("cursor-enabled");

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      const el = e.target as HTMLElement | null;
      setActive(
        !!el?.closest?.('a, button, input, textarea, select, [role="button"], [data-cursor]'),
      );
    };

    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("cursor-enabled");
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[9999]">
      <div
        ref={ring}
        className="absolute -left-5 -top-5 h-10 w-10 rounded-full border border-primary-glow/70 transition-[width,height,opacity,margin] duration-200 ease-out"
        style={
          active
            ? { width: 60, height: 60, marginLeft: -10, marginTop: -10, opacity: 0.9 }
            : { opacity: 0.5 }
        }
      />
      <div
        ref={dot}
        className="bg-brand-gradient absolute -left-1 -top-1 h-2 w-2 rounded-full"
        style={active ? { opacity: 0.4 } : { opacity: 1 }}
      />
    </div>
  );
}
