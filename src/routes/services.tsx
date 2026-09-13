import { createFileRoute } from "@tanstack/react-router";
import { ActionLink, ActionRoute } from "@/components/Buttons";
import { Icon3D } from "@/components/Icon3D";
import { AmbientShapes, Reveal } from "@/components/Parallax";
import { TiltCard } from "@/components/TiltCard";
import { services, site } from "@/data/site";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Video Editing, Design, Strategy & Automation | Nyne Inc." },
      {
        name: "description",
        content:
          "Nyne Inc. services: short-form and long-form video editing, motion and AI visuals, brand design, content strategy and workflow automation — direct for brands, white-label for agencies.",
      },
      { property: "og:title", content: "Services — Nyne Inc. Full-Stack Creative Agency" },
      {
        property: "og:description",
        content:
          "Video editing, design, strategy and automation — direct for brands, white-label for agencies.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        property: "og:url",
        content: "https://nyne-creative-powerhouse.lovable.app/services",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://nyne-creative-powerhouse.lovable.app/services",
      },
    ],
  }),
  component: Services,
});

function Tag({ label }: { label: string }) {
  const agency = label.startsWith("Agency");
  return (
    <span
      className={`rounded-full border px-2.5 py-1 text-[0.7rem] font-semibold tracking-tight ${
        agency
          ? "border-border-strong bg-primary/15 text-foreground"
          : "border-border bg-secondary/60 text-muted-foreground"
      }`}
    >
      {label}
    </span>
  );
}

function Services() {
  return (
    <div className="overflow-hidden">
      <section className="relative border-b border-border">
        <AmbientShapes />
        <div className="relative mx-auto max-w-[88rem] px-5 pb-16 pt-14 md:pb-20 md:pt-20 lg:px-8">
          <p className="eyebrow">Services</p>
          <h1 className="mt-4 max-w-4xl text-5xl md:text-7xl">
            Four service lines, <span className="text-gradient">one production engine.</span>
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
            Hire one line or all four. Brands work with us directly; agencies use us as a
            white-label team behind their own name.
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            <Tag label="Agency white-label" />
            <Tag label="Brand direct" />
            <span className="text-xs text-muted-foreground">
              Badges on each service show who it fits best.
            </span>
          </div>
        </div>
      </section>

      <section className="relative border-b border-border">
        <div className="mx-auto max-w-[88rem] px-5 py-16 md:py-20 lg:px-8">
          <div className="grid gap-5 lg:grid-cols-2">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 70}>
                <TiltCard strength={9} className="h-full p-7 md:p-9">
                  <div className="flex items-start justify-between gap-4">
                    <Icon3D shape={s.shape} size={48} />
                    <div className="flex flex-wrap justify-end gap-2">
                      {s.tags.map((t) => (
                        <Tag key={t} label={t} />
                      ))}
                    </div>
                  </div>
                  <h2 className="mt-6 text-3xl md:text-4xl">{s.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.summary}</p>

                  <p className="eyebrow mt-7">What's included</p>
                  <ul className="mt-3 space-y-2">
                    {s.includes.map((it) => (
                      <li key={it} className="flex gap-3 text-sm text-muted-foreground">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-glow" />
                        {it}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 grid gap-px border border-border bg-border sm:grid-cols-2">
                    <div className="bg-background/60 p-4">
                      <p className="eyebrow">Best for brands</p>
                      <p className="mt-2 text-sm text-muted-foreground">{s.brands}</p>
                    </div>
                    <div className="bg-background/60 p-4">
                      <p className="eyebrow">Best for agencies</p>
                      <p className="mt-2 text-sm text-muted-foreground">{s.agencies}</p>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative">
        <AmbientShapes dense />
        <div className="relative mx-auto max-w-[88rem] px-5 py-20 lg:px-8">
          <div className="glass neon-edge rounded-2xl p-9 md:p-14">
            <h2 className="max-w-2xl text-4xl md:text-5xl">
              No fixed price list. <span className="text-gradient">Contact us for a custom quote.</span>
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
              Scope, volume and turnaround shape every engagement differently. Tell us what you're
              producing and we'll come back with a clear plan.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ActionLink href={site.calendly} size="lg">
                Book a Call
              </ActionLink>
              <ActionLink href={site.whatsapp} variant="outline" size="lg">
                Message on WhatsApp
              </ActionLink>
              <ActionRoute to="/contact" variant="outline" size="lg">
                Contact form
              </ActionRoute>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
