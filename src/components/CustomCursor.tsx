import { useEffect, useRef } from "react";

/**
 * Site-wide luminous pointer ring. It mounts once at the root and is disabled
 * entirely on touch/coarse pointers.
 */
export function CustomCursor() {
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!pointer.matches) return;
    document.documentElement.classList.add("cursor-enabled");

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let raf = 0;
    let visible = false;

    const setInteractive = (active: boolean) => {
      ring.current?.toggleAttribute("data-active", active);
    };

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!visible) {
        currentX = targetX;
        currentY = targetY;
        visible = true;
        ring.current?.setAttribute("data-visible", "true");
      }
      const target = event.target instanceof Element ? event.target : null;
      setInteractive(
        Boolean(
          target?.closest(
            'a, button, input, textarea, select, summary, [role="button"], [data-cursor]',
          ),
        ),
      );
    };

    const onLeave = () => ring.current?.removeAttribute("data-visible");
    const onEnter = () => {
      visible = true;
      ring.current?.setAttribute("data-visible", "true");
    };
    const onDown = () => ring.current?.setAttribute("data-pressed", "true");
    const onUp = () => ring.current?.removeAttribute("data-pressed");

    const loop = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      ring.current?.style.setProperty("--cursor-x", `${currentX}px`);
      ring.current?.style.setProperty("--cursor-y", `${currentY}px`);
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("cursor-enabled");
    };
  }, []);

  return (
    <div ref={ring} aria-hidden data-custom-cursor className="custom-cursor-ring" />
  );
}
