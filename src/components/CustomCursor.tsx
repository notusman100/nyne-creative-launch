import { useEffect, useRef } from "react";

/**
 * Site-wide luminous pointer ring. Position is written straight from the
 * pointer event for real-time tracking; disabled on touch/coarse pointers.
 */
export function CustomCursor() {
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!pointer.matches) return;
    document.documentElement.classList.add("cursor-enabled");

    const el = ring.current;
    if (!el) return;

    const place = (x: number, y: number) => {
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    };

    const onMove = (event: PointerEvent) => {
      place(event.clientX, event.clientY);
      if (el.getAttribute("data-visible") !== "true") {
        el.setAttribute("data-visible", "true");
      }
      const target = event.target instanceof Element ? event.target : null;
      const interactive = Boolean(
        target?.closest(
          'a, button, input, textarea, select, summary, [role="button"], [data-cursor]',
        ),
      );
      el.toggleAttribute("data-active", interactive);
    };

    const onLeave = () => el.removeAttribute("data-visible");
    const onEnter = () => el.setAttribute("data-visible", "true");
    const onDown = () => el.setAttribute("data-pressed", "true");
    const onUp = () => el.removeAttribute("data-pressed");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.classList.remove("cursor-enabled");
    };
  }, []);

  return (
    <div ref={ring} aria-hidden data-custom-cursor className="custom-cursor-ring" />
  );
}
