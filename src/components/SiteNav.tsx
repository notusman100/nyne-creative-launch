import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import mark from "@/assets/nyne-mark.png";
import { navLinks, site } from "@/data/site";
import { ActionLink } from "./Buttons";

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`glass border-b border-border transition-all duration-500 ${
          scrolled ? "py-2 shadow-[0_10px_40px_-24px_black]" : "py-4"
        }`}
      >
        <nav className="mx-auto flex max-w-[88rem] items-center justify-between gap-6 px-5 lg:px-8">
          <Link to="/" data-cursor className="flex items-center gap-2.5">
            <img
              src={mark}
              alt={`${site.name} logo`}
              width={512}
              height={512}
              className={`transition-all duration-500 ${scrolled ? "h-7 w-7" : "h-9 w-9"}`}
            />
            <span
              className={`font-display font-bold tracking-tight transition-all duration-500 ${
                scrolled ? "text-base" : "text-lg"
              }`}
            >
              Nyne<span className="text-primary-glow">.</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  data-cursor
                  activeProps={{ className: "text-foreground bg-secondary/60" }}
                  inactiveProps={{ className: "text-muted-foreground" }}
                  activeOptions={{ exact: l.to === "/" }}
                  className="rounded-full px-4 py-2 text-sm font-medium transition-colors hover:text-foreground"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <ActionLink
              href={site.calendly}
              size={scrolled ? "sm" : "md"}
              className="hidden sm:inline-flex"
            >
              Book a Call
            </ActionLink>
            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={open}
              data-cursor
              onClick={() => setOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border md:hidden"
            >
              <span className="relative block h-3 w-4">
                <span
                  className={`absolute left-0 h-0.5 w-4 bg-foreground transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`}
                />
                <span
                  className={`absolute left-0 h-0.5 w-4 bg-foreground transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`}
                />
              </span>
            </button>
          </div>
        </nav>

        {open && (
          <ul className="mt-3 grid gap-1 border-t border-border px-5 pt-3 md:hidden">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="py-2">
              <ActionLink href={site.calendly} size="sm" className="w-full">
                Book a Call
              </ActionLink>
            </li>
          </ul>
        )}
      </div>
    </header>
  );
}
