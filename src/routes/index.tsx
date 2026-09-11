import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ActionLink, ActionRoute } from "@/components/Buttons";
import { Icon3D } from "@/components/Icon3D";
import { AmbientShapes, HeroShapes, Parallax, Reveal } from "@/components/Parallax";
import { EmbedSlot, ImageSlot } from "@/components/Placeholder";
import { TiltCard } from "@/components/TiltCard";
import { FloatingThreeAccents } from "@/components/FloatingThreeAccents";
import { faqs, services, site, stats } from "@/data/site";
import { clientLogos } from "@/data/clientLogos";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nyne Inc. — Full-Stack Creative Agency for Brands & Agencies" },
      {
        name: "description",
        content:
          "Nyne Inc. is a full-stack creative agency: video editing, design, strategy and automation for brands, plus a white-label editing team for agencies. 5,000+ videos delivered.",
      },
      {
        property: "og:title",
        content: "Nyne Inc. — Full-Stack Creative Agency for Brands & Agencies",
      },
      {
        property: "og:description",
        content:
          "One partner for editing, design, strategy, and automation — for brands and agencies alike.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function SectionHead({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-4xl md:text-5xl">{title}</h2>
      {sub && <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">{sub}</p>}
    </div>
  );
}

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1600;
        const tick = (now: number) => {
          const p = Math.min((now - start) / dur, 1);
          setValue(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to]);

  return (
    <span ref={ref} className="text-gradient font-display text-5xl font-bold md:text-6xl">
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mt-10 divide-y divide-border border-y border-border">
      {faqs.map((f, i) => (
        <div key={f.q}>
          <button
            type="button"
            data-cursor
            aria-expanded={open === i}
            onClick={() => setOpen(open === i ? null : i)}
            className="flex w-full items-center gap-4 py-5 text-left"
          >
            <Icon3D shape={i % 2 ? "prism" : "sphere"} size={28} />
            <span className="font-display flex-1 text-lg font-semibold tracking-tight md:text-xl">
              {f.q}
            </span>
            <span
              className={`text-primary-glow transition-transform duration-300 ${open === i ? "rotate-45" : ""}`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M11 5h2v14h-2z" />
                <path d="M5 11h14v2H5z" />
              </svg>
            </span>
          </button>
          <div
            className="grid overflow-hidden transition-all duration-400 ease-out"
            style={{ gridTemplateRows: open === i ? "1fr" : "0fr" }}
          >
            <p className="min-h-0 pb-5 pl-12 pr-8 text-sm leading-relaxed text-muted-foreground">
              {f.a}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

function Home() {
  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative border-b border-border">
        <HeroShapes />
        <div className="relative mx-auto max-w-[88rem] px-5 pb-20 pt-16 md:pb-28 md:pt-24 lg:px-8">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-border-strong px-3 py-1.5 text-xs font-medium text-muted-foreground">
              <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-primary-glow" />
              Full-stack creative agency · Wyoming, USA · worldwide
            </div>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-6 max-w-4xl text-[2.75rem] leading-[0.95] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
              Stop Juggling Freelancers.{" "}
              <span className="text-gradient">Start Working With a Team.</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {site.tagline} One partner for editing, design, strategy, and automation — for brands
              and agencies alike.
            </p>
          </Reveal>
          <Reveal delay={220}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ActionLink href={site.calendly} size="lg">
                Book a Call
              </ActionLink>
              <ActionRoute to="/portfolio" variant="outline" size="lg">
                See the work
              </ActionRoute>
            </div>
          </Reveal>
        </div>
      </section>

      {/* TWO PATHS */}
      <section className="relative border-b border-border">
        <div className="mx-auto max-w-[88rem] px-5 py-16 md:py-20 lg:px-8">
          <SectionHead
            eyebrow="Two ways to work with us"
            title="Pick your lane."
            sub="Whether you're building a brand or running an agency, the team behind the work is the same — the way we plug in changes."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {[
              {
                shape: "sphere" as const,
                kicker: "For Brands & Founders",
                title: "Full-service content production, hired direct.",
                points: [
                  "One team for editing, design, strategy and automation",
                  "Direct line to the leads running your account",
                  "Built for consistent output, not one-off deliverables",
                ],
                cta: "Start a project",
              },
              {
                shape: "cube" as const,
                kicker: "For Agencies",
                title: "A white-label creative team that scales you quietly.",
                points: [
                  "We stay invisible — you keep the client relationship",
                  "Editing benches per niche, ready for overflow volume",
                  "Scale headcount without scaling chaos",
                ],
                cta: "Partner with us",
              },
            ].map((p, i) => (
              <Reveal key={p.kicker} delay={i * 90}>
                <TiltCard className="h-full p-7 md:p-9">
                  <Icon3D shape={p.shape} size={48} />
                  <p className="eyebrow mt-6">{p.kicker}</p>
                  <h3 className="mt-3 text-2xl md:text-3xl">{p.title}</h3>
                  <ul className="mt-5 space-y-2.5">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex gap-3 text-sm text-muted-foreground">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-glow" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7">
                    <ActionRoute to="/contact">{p.cta}</ActionRoute>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="relative border-b border-border">
        <FloatingThreeAccents variant="stats" />
        <div className="relative mx-auto max-w-[88rem] px-5 py-16 md:py-20 lg:px-8">
          <SectionHead eyebrow="The receipts" title="Volume, handled." />
          <div className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label} className="bg-background/60 p-7">
                {s.value === null ? (
                  <span className="text-gradient font-display text-5xl font-bold md:text-6xl">
                    {"text" in s ? s.text : ""}
                  </span>
                ) : (
                  <CountUp to={s.value} suffix={s.suffix} />
                )}
                <p className="mt-3 text-sm font-medium text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
          <p className="font-display mt-8 text-xl tracking-tight md:text-2xl">
            Clients who work with us once, stay.
          </p>
        </div>
      </section>

      {/* CLIENT MARQUEE */}
      <section className="relative overflow-hidden border-b border-border py-10">
        <p className="eyebrow mx-auto max-w-[88rem] px-5 lg:px-8">Trusted by teams like</p>
        <div className="mt-6 flex w-max animate-marquee gap-3">
          {[...clientLogos, ...clientLogos].map((c, i) => (
            <div
              key={`${c.name}-${i}`}
              className="glass flex h-16 shrink-0 items-center gap-3 rounded-full border border-border px-5"
            >
              <img
                src={c.src}
                alt={`${c.name} logo`}
                loading="lazy"
                className="h-10 w-10 shrink-0 rounded-full object-cover"
              />
              <span className="whitespace-nowrap text-sm font-medium text-foreground/90">
                {c.name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="relative border-b border-border">
        <div className="mx-auto max-w-[88rem] px-5 py-16 md:py-20 lg:px-8">
          <SectionHead
            eyebrow="Testimonials"
            title="In their words."
            sub="Unedited screenshots straight from client chats and inboxes."
          />
          <Reveal>
            <div className="glass neon-edge mt-10 rounded-2xl p-4 shadow-[var(--glow-edge)] md:p-6">
              <div className="flex flex-wrap items-end justify-between gap-3 px-1 pb-4">
                <div>
                  <p className="eyebrow">On camera</p>
                  <h3 className="mt-2 text-2xl md:text-3xl">Featured video testimonial.</h3>
                </div>
                <span className="rounded-full border border-border px-3 py-1 text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground">
                  Highlight
                </span>
              </div>
              <EmbedSlot label="Featured Video Testimonial" />
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {Array.from({ length: 10 }, (_, i) => (
              <Reveal key={i} delay={i * 40}>
                <TiltCard strength={8} className="p-2">
                  <ImageSlot label={`Testimonial Screenshot ${i + 1}`} />
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES TEASER */}
      <section className="relative border-b border-border">
        <div className="mx-auto max-w-[88rem] px-5 py-16 md:py-20 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead
              eyebrow="Services"
              title="Four lines. One team."
              sub="Everything needed to produce, polish and scale content — under one roof."
            />
            <ActionRoute to="/services" variant="outline">
              All services
            </ActionRoute>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 70}>
                <Link to="/services" data-cursor className="block h-full">
                  <TiltCard className="h-full p-6">
                    <Icon3D shape={s.shape} size={44} />
                    <h3 className="mt-5 text-xl">{s.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.summary}</p>
                  </TiltCard>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO TEASER */}
      <section className="relative border-b border-border">
        <Parallax speed={0.06} className="absolute inset-0">
          <div className="absolute left-1/3 top-10 h-64 w-64 rounded-full bg-primary-deep/25 blur-[110px]" />
        </Parallax>
        <div className="relative mx-auto max-w-[88rem] px-5 py-16 md:py-20 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead
              eyebrow="Featured work"
              title="A quick look."
              sub="Six specialist teams, one standard of finish."
            />
            <ActionRoute to="/portfolio" variant="outline">
              Full portfolio
            </ActionRoute>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              "Short-Form Team — Short-Form Video 1",
              "Long-Form/YouTube Team — Long-Form Video 1",
              "Commercial/Ads Team — Short-Form Video 1",
            ].map((label, i) => (
              <Reveal key={label} delay={i * 80}>
                <TiltCard strength={9} className="p-3">
                  <EmbedSlot label={label} />
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative border-b border-border">
        <div className="mx-auto max-w-[88rem] px-5 py-16 md:py-20 lg:px-8">
          <SectionHead eyebrow="FAQ" title="Answers, upfront." />
          <Faq />
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative">
        <AmbientShapes dense />
        <div className="relative mx-auto max-w-[88rem] px-5 py-20 text-center lg:px-8">
          <h2 className="mx-auto max-w-3xl text-4xl md:text-6xl">
            Ready to hand off the <span className="text-gradient">heavy lifting?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
            Pick whichever's easiest. No pricing pages, no packages — every scope is different, so
            we'll quote yours directly.
          </p>
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {[
              { title: "Book a Call", copy: "30 minutes, straight to the brief.", href: site.calendly, label: "Open Calendly" },
              { title: "WhatsApp", copy: `Message us on ${site.whatsappNumber}.`, href: site.whatsapp, label: "Open WhatsApp" },
              { title: "Contact Form", copy: "Tell us the scope, we'll reply by email.", href: null, label: "Go to form" },
            ].map((c) => (
              <TiltCard key={c.title} className="p-7 text-left">
                <h3 className="text-2xl">{c.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.copy}</p>
                <div className="mt-6">
                  {c.href ? (
                    <ActionLink href={c.href}>{c.label}</ActionLink>
                  ) : (
                    <ActionRoute to="/contact">{c.label}</ActionRoute>
                  )}
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
