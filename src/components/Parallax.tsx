import { useEffect, useRef, useState, type ReactNode } from "react";
import heroShapes from "@/assets/hero-shapes.png";
import orb from "@/assets/orb.png";

/** Translates its children vertically as the page scrolls. */
export function Parallax({
  speed = 0.15,
  className = "",
  children,
}: {
  speed?: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      const el = ref.current;
      if (el) {
        const r = el.getBoundingClientRect();
        const center = r.top + r.height / 2 - window.innerHeight / 2;
        el.style.transform = `translate3d(0, ${(-center * speed).toFixed(2)}px, 0)`;
      }
      raf = 0;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [speed]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

/** Big floating 3D composition for the home hero, reactive to cursor. */
export function HeroShapes() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const dx = e.clientX / window.innerWidth - 0.5;
      const dy = e.clientY / window.innerHeight - 0.5;
      el.style.transform = `translate3d(${dx * 34}px, ${dy * 28}px, 0)`;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -right-24 -top-16 h-[42rem] w-[42rem] rounded-full bg-primary/25 blur-[130px]" />
      <div className="absolute -left-32 top-40 h-[30rem] w-[30rem] rounded-full bg-primary-deep/30 blur-[120px]" />
      <Parallax speed={0.22} className="absolute inset-0">
        <div ref={ref} className="transition-transform duration-500 ease-out">
          <img
            src={heroShapes}
            alt=""
            width={1536}
            height={1536}
            className="animate-float absolute -right-24 -top-20 w-[26rem] max-w-[80vw] opacity-60 md:-right-16 md:w-[34rem]"
          />
          <img
            src={orb}
            alt=""
            width={768}
            height={768}
            loading="lazy"
            className="animate-float absolute left-[6%] top-[58%] w-32 opacity-70 [animation-delay:-5s] md:w-44"
          />
        </div>
      </Parallax>
    </div>
  );
}

/** Softer background accents for interior sections. */
export function AmbientShapes({ dense = false }: { dense?: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <Parallax speed={0.1} className="absolute inset-0">
        <img
          src={orb}
          alt=""
          width={768}
          height={768}
          loading="lazy"
          className="animate-float absolute -left-16 top-4 w-40 opacity-40 md:w-56"
        />
        <img
          src={heroShapes}
          alt=""
          width={1536}
          height={1536}
          loading="lazy"
          className={`animate-float absolute -right-24 bottom-0 w-64 [animation-delay:-7s] md:w-[22rem] ${dense ? "opacity-40" : "opacity-25"}`}
        />
      </Parallax>
      <div className="absolute left-1/2 top-1/2 h-72 w-[40rem] max-w-[90vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/12 blur-[120px]" />
    </div>
  );
}

/** Reveal-on-scroll wrapper. */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translate3d(0, 26px, 0)",
        transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}
