import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ActionLink } from "@/components/Buttons";
import { AmbientShapes, Reveal } from "@/components/Parallax";
import { EmbedSlot } from "@/components/Placeholder";
import { TiltCard } from "@/components/TiltCard";
import { niches, portfolioSlots, site, type Niche } from "@/data/site";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Video Editing Work by Niche | Nyne Inc." },
      {
        name: "description",
        content:
          "Browse Nyne Inc.'s versatile video editing portfolio across short-form, motion and AI visuals, long-form, commercials, podcasts, and corporate brand video.",
      },
      { property: "og:title", content: "Portfolio — Nyne Inc." },
      {
        property: "og:description",
        content: "A versatile body of long-form and short-form work, filterable by category.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        property: "og:url",
        content: "https://nyne-creative-powerhouse.lovable.app/portfolio",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://nyne-creative-powerhouse.lovable.app/portfolio",
      },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  const [filter, setFilter] = useState<Niche | "All">("All");
  const visible = filter === "All" ? niches : niches.filter((n) => n === filter);

  return (
    <div className="overflow-hidden">
      <section className="relative border-b border-border">
        <AmbientShapes />
        <div className="relative mx-auto max-w-[88rem] px-5 pb-14 pt-14 md:pt-20 lg:px-8">
          <p className="eyebrow">Portfolio</p>
          <h1 className="mt-4 max-w-4xl text-5xl md:text-7xl">
            Work That <span className="text-gradient">Speaks for Itself</span>
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
            Explore the range of our editing capabilities, from fast-moving social content to
            polished campaigns and long-form stories. Filter by category to see the work closest to
            yours.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {(["All", ...niches] as const).map((n) => (
              <button
                key={n}
                type="button"
                data-cursor
                onClick={() => setFilter(n)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold tracking-tight transition-all ${
                  filter === n
                    ? "bg-brand-gradient border-transparent text-primary-foreground shadow-[var(--glow-brand)]"
                    : "border-border text-muted-foreground hover:border-primary-glow hover:text-foreground"
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
      </section>

      {visible.map((niche, ni) => {
        const slots = portfolioSlots.filter((s) => s.niche === niche);
        return (
          <section key={niche} className="relative border-b border-border">
            <div className="mx-auto max-w-[88rem] px-5 py-14 lg:px-8">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="eyebrow">Category {String(ni + 1).padStart(2, "0")}</p>
                  <h2 className="mt-3 text-3xl md:text-4xl">{niche}</h2>
                </div>
                <p className="text-xs text-muted-foreground">
                  2 long-form · 2 short-form
                </p>
              </div>
              <div className="hairline mt-6" />
              <div className="mt-8 grid items-start gap-5 lg:grid-cols-2">
                {(["Long-Form", "Short-Form"] as const).map((format) => (
                  <div
                    key={format}
                    className={`grid items-start gap-5 ${format === "Short-Form" ? "grid-cols-2" : "grid-cols-1"}`}
                  >
                    {slots
                      .filter((s) => s.format === format)
                      .map((slot, i) => (
                        <Reveal key={slot.label} delay={i * 60}>
                          <TiltCard strength={9} className="h-full p-3">
                            <EmbedSlot
                              label={slot.label}
                              embedUrl={slot.embedUrl}
                              aspect={format === "Short-Form" ? "9 / 16" : "16 / 9"}
                            />
                            <div className="flex items-center justify-between gap-2 px-1 pb-1 pt-3">
                              <p className="text-xs font-semibold tracking-tight">{format}</p>
                              <span className="rounded-full border border-border px-2 py-0.5 text-[0.65rem] text-muted-foreground">
                                Slot {i + 1}
                              </span>
                            </div>
                          </TiltCard>
                        </Reveal>
                      ))}
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section className="relative">
        <AmbientShapes dense />
        <div className="relative mx-auto max-w-[88rem] px-5 py-20 text-center lg:px-8">
          <h2 className="mx-auto max-w-2xl text-4xl md:text-5xl">
            Want work like this for <span className="text-gradient">your channel?</span>
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ActionLink href={site.calendly} size="lg">
              Book a Call
            </ActionLink>
            <ActionLink href={site.whatsapp} variant="outline" size="lg">
              Message on WhatsApp
            </ActionLink>
          </div>
        </div>
      </section>
    </div>
  );
}
