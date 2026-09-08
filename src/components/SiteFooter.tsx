import { Link } from "@tanstack/react-router";
import mark from "@/assets/nyne-mark.png";
import { navLinks, site } from "@/data/site";

function SocialIcon({ label }: { label: string }) {
  const common = { width: 16, height: 16, viewBox: "0 0 24 24", fill: "currentColor" } as const;
  if (label === "Instagram")
    return (
      <svg {...common} aria-hidden>
        <path d="M12 2c2.7 0 3 0 4.1.06 1.1.05 1.8.22 2.4.47.7.27 1.2.63 1.7 1.14.5.5.87 1 1.14 1.7.25.6.42 1.3.47 2.4C21.94 9 22 9.3 22 12s0 3-.06 4.1c-.05 1.1-.22 1.8-.47 2.4a4.6 4.6 0 0 1-1.14 1.7c-.5.5-1 .87-1.7 1.14-.6.25-1.3.42-2.4.47-1.1.06-1.4.06-4.1.06s-3 0-4.1-.06c-1.1-.05-1.8-.22-2.4-.47a4.6 4.6 0 0 1-1.7-1.14 4.6 4.6 0 0 1-1.14-1.7c-.25-.6-.42-1.3-.47-2.4C2.06 15 2 14.7 2 12s0-3 .06-4.1c.05-1.1.22-1.8.47-2.4A4.6 4.6 0 0 1 3.67 3.8 4.6 4.6 0 0 1 5.37 2.66c.6-.25 1.3-.42 2.4-.47C8.87 2 9.3 2 12 2Zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 1.8a3.2 3.2 0 1 1 0 6.4 3.2 3.2 0 0 1 0-6.4ZM17.5 5.4a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z" />
      </svg>
    );
  if (label === "X")
    return (
      <svg {...common} aria-hidden>
        <path d="M17.3 3H21l-6.6 7.5L21.8 21h-5.3l-4.1-5.6L7.4 21H3.7l7-8L2.6 3h5.4l3.8 5.3L17.3 3Zm-1.3 16h1.5L7.9 4.5H6.3L16 19Z" />
      </svg>
    );
  return (
    <svg {...common} aria-hidden>
      <path d="M21.6 7.2c-.2-1.1-1-1.9-2-2.1C17.7 4.7 12 4.7 12 4.7s-5.7 0-7.6.4c-1 .2-1.8 1-2 2.1C2 9.1 2 12 2 12s0 2.9.4 4.8c.2 1.1 1 1.9 2 2.1 1.9.4 7.6.4 7.6.4s5.7 0 7.6-.4c1-.2 1.8-1 2-2.1.4-1.9.4-4.8.4-4.8s0-2.9-.4-4.8ZM10 15.5v-7l6 3.5-6 3.5Z" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative border-t border-border bg-surface/40">
      <div className="mx-auto max-w-[88rem] px-5 py-14 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <img
                src={mark}
                alt={`${site.name} logo`}
                width={512}
                height={512}
                loading="lazy"
                className="h-9 w-9"
              />
              <span className="font-display text-lg font-bold tracking-tight">
                Nyne<span className="text-primary-glow">.</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {site.tagline}
            </p>
            <div className="mt-5 flex gap-2">
              {site.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  data-cursor
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-all hover:border-primary-glow hover:text-foreground"
                >
                  <SocialIcon label={s.label} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="eyebrow">Pages</h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="eyebrow">Contact</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="transition-colors hover:text-foreground"
                >
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-foreground"
                >
                  WhatsApp {site.whatsappNumber}
                </a>
              </li>
              <li>
                <a
                  href={site.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-foreground"
                >
                  Book a 30-min call
                </a>
              </li>
              <li>{site.hq}</li>
            </ul>
          </div>

          <div>
            <h3 className="eyebrow">Legal</h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link
                  to="/privacy"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p>{site.domain}</p>
        </div>
      </div>
    </footer>
  );
}
