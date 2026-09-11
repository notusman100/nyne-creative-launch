import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ActionButton, ActionLink } from "@/components/Buttons";
import { Icon3D } from "@/components/Icon3D";
import { AmbientShapes, Reveal } from "@/components/Parallax";
import { Headshot } from "@/components/Placeholder";
import { TiltCard } from "@/components/TiltCard";
import { FloatingThreeAccents } from "@/components/FloatingThreeAccents";
import { leadership, site, team } from "@/data/site";
import abdulHadiAsset from "@/assets/Abdul_Hadi.png.asset.json";
import afnanAsset from "@/assets/Afnan.jpeg.asset.json";
import anusAsset from "@/assets/Anus.jpeg.asset.json";
import hamzaAsset from "@/assets/Hamza.jpeg.asset.json";
import haziqAsset from "@/assets/Haziq.jpeg.asset.json";
import rohaanAsset from "@/assets/Rohaan.jpeg.asset.json";
import usmanAsset from "@/assets/Usman.png.asset.json";
import wakeelAsset from "@/assets/Wakeel.jpeg.asset.json";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Team — Nyne Inc. Creative Agency" },
      {
        name: "description",
        content:
          "Meet the Nyne Inc. leadership and team leads, then book a call, message us on WhatsApp, or send a brief. Contact us for a custom quote — no fixed pricing.",
      },
      { property: "og:title", content: "Contact & Team — Nyne Inc." },
      {
        property: "og:description",
        content: "Book a call, message us on WhatsApp, or send your brief to contact@nyneincc.com.",
      },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

const fieldClass =
  "w-full rounded-xl border border-input bg-surface/70 px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary-glow";

const headshots: Record<string, string> = {
  "Usman Aamir Siddiqui": usmanAsset.url,
  "Abdul Hadi": abdulHadiAsset.url,
  Afnan: afnanAsset.url,
  Hamza: hamzaAsset.url,
  Annas: anusAsset.url,
  Haziq: haziqAsset.url,
  Wakeel: wakeelAsset.url,
  Rohaan: rohaanAsset.url,
};

function ContactForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = [
      `Name: ${f.get("name")}`,
      `Email: ${f.get("email")}`,
      `Company: ${f.get("company")}`,
      `Brand or Agency: ${f.get("type")}`,
      "",
      String(f.get("message") ?? ""),
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      `New enquiry — ${f.get("name")}`,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="eyebrow">
            Name
          </label>
          <input id="name" name="name" required className={`mt-2 ${fieldClass}`} placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="email" className="eyebrow">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className={`mt-2 ${fieldClass}`}
            placeholder="you@company.com"
          />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="company" className="eyebrow">
            Company
          </label>
          <input id="company" name="company" className={`mt-2 ${fieldClass}`} placeholder="Company name" />
        </div>
        <div>
          <label htmlFor="type" className="eyebrow">
            Are you a Brand or Agency?
          </label>
          <select id="type" name="type" required defaultValue="" className={`mt-2 ${fieldClass}`}>
            <option value="" disabled>
              Select one
            </option>
            <option value="Brand">Brand / Founder</option>
            <option value="Agency">Agency (white-label)</option>
            <option value="Other">Something else</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="message" className="eyebrow">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={`mt-2 ${fieldClass} resize-y`}
          placeholder="What are you producing, and how much of it?"
        />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <ActionButton type="submit" size="lg">
          Send enquiry
        </ActionButton>
        <p className="text-xs text-muted-foreground">
          {sent
            ? "Your email app should be open with the details filled in — just hit send."
            : `Goes straight to ${site.email}.`}
        </p>
      </div>
    </form>
  );
}

function Contact() {
  return (
    <div className="overflow-hidden">
      <section className="relative border-b border-border">
        <FloatingThreeAccents variant="team" />
        <div className="relative mx-auto max-w-[88rem] px-5 pb-16 pt-14 md:pt-20 lg:px-8">
          <p className="eyebrow">Leadership</p>
          <h1 className="mt-4 max-w-4xl text-5xl md:text-7xl">
            The people <span className="text-gradient">behind the output.</span>
          </h1>
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {leadership.map((p, i) => (
              <Reveal key={p.name} delay={i * 90}>
                <TiltCard strength={8} className="h-full p-6 md:p-8">
                  <div className="flex flex-col gap-6 sm:flex-row">
                    <Headshot
                      name={p.name}
                      src={headshots[p.name] ?? null}
                      className="h-56 w-full shrink-0 sm:h-64 sm:w-52"
                    />
                    <div>
                      <h2 className="text-3xl md:text-4xl">{p.name}</h2>
                      <p className="mt-2 text-sm font-semibold text-primary-glow">{p.role}</p>
                      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.bio}</p>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative border-b border-border">
        <FloatingThreeAccents variant="team" />
        <div className="relative mx-auto max-w-[88rem] px-5 py-16 lg:px-8">
          <p className="eyebrow">Team leads</p>
          <h2 className="mt-3 text-4xl md:text-5xl">Six specialists, six benches.</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={i * 60}>
                <TiltCard className="h-full p-5">
                  <div className="flex items-center gap-4">
                    <Headshot
                      name={m.name}
                      src={headshots[m.name] ?? null}
                      className="h-16 w-16 shrink-0 rounded-full"
                    />
                    <div>
                      <h3 className="text-xl">{m.name}</h3>
                      <p className="text-xs font-semibold text-primary-glow">{m.role}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{m.specialty}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative">
        <AmbientShapes dense />
        <div className="relative mx-auto max-w-[88rem] px-5 py-16 md:py-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="eyebrow">Get in touch</p>
              <h2 className="mt-3 text-4xl md:text-5xl">
                Three ways in. <span className="text-gradient">Pick one.</span>
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                We don't publish fixed pricing — contact us for a custom quote and we'll scope it
                around your volume and turnaround.
              </p>

              <div className="mt-8 grid gap-3">
                <TiltCard strength={6} className="flex items-center gap-4 p-5">
                  <Icon3D shape="torus" size={40} />
                  <div className="flex-1">
                    <p className="font-display text-lg font-semibold tracking-tight">Book a Call</p>
                    <p className="text-xs text-muted-foreground">30 minutes on Calendly</p>
                  </div>
                  <ActionLink href={site.calendly} size="sm">
                    Book
                  </ActionLink>
                </TiltCard>
                <TiltCard strength={6} className="flex items-center gap-4 p-5">
                  <Icon3D shape="spark" size={40} />
                  <div className="flex-1">
                    <p className="font-display text-lg font-semibold tracking-tight">WhatsApp</p>
                    <p className="text-xs text-muted-foreground">{site.whatsappNumber}</p>
                  </div>
                  <ActionLink href={site.whatsapp} size="sm" variant="outline">
                    Message
                  </ActionLink>
                </TiltCard>
                <TiltCard strength={6} className="flex items-center gap-4 p-5">
                  <Icon3D shape="cube" size={40} />
                  <div className="flex-1">
                    <p className="font-display text-lg font-semibold tracking-tight">Email</p>
                    <p className="text-xs text-muted-foreground">{site.email}</p>
                  </div>
                  <ActionLink href={`mailto:${site.email}`} external={false} size="sm" variant="outline">
                    Email
                  </ActionLink>
                </TiltCard>
              </div>
              <p className="mt-6 text-xs text-muted-foreground">{site.hq}</p>
            </div>

            <div className="glass neon-edge rounded-2xl p-6 md:p-9">
              <h3 className="text-2xl md:text-3xl">Send us a brief</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                The more detail on scope and volume, the faster we can answer.
              </p>
              <div className="mt-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
