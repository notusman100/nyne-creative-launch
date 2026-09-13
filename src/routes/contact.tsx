import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ActionButton, ActionLink } from "@/components/Buttons";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Icon3D } from "@/components/Icon3D";
import { AmbientShapes, Reveal } from "@/components/Parallax";
import { TiltCard } from "@/components/TiltCard";
import { site } from "@/data/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Nyne Inc. — Book a Call or Send a Brief" },
      {
        name: "description",
        content:
          "Contact Nyne Inc. for a custom creative quote. Send your brief, book a call on Calendly, or message us directly on WhatsApp.",
      },
      { property: "og:title", content: "Contact Nyne Inc. — Start a Project" },
      {
        property: "og:description",
        content: "Book a call, message us on WhatsApp, or send your brief to contact@nyneincc.com.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        property: "og:url",
        content: "https://nyne-creative-powerhouse.lovable.app/contact",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://nyne-creative-powerhouse.lovable.app/contact",
      },
    ],
  }),
  component: Contact,
});

const fieldClass =
  "w-full rounded-xl border border-input bg-surface/70 px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary-glow";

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
        <AmbientShapes dense />
        <div className="relative mx-auto max-w-[88rem] px-5 pb-16 pt-14 md:py-20 lg:px-8">
          <p className="eyebrow">Get in touch</p>
          <h1 className="mt-4 max-w-4xl text-5xl md:text-7xl">
            Tell us what you're building. <span className="text-gradient">We'll scope the rest.</span>
          </h1>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <Reveal>
              <div className="glass neon-edge rounded-2xl p-6 md:p-9">
                <h2 className="text-2xl md:text-3xl">Send us a brief</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  The more detail on scope and volume, the faster we can answer.
                </p>
                <div className="mt-7">
                  <ContactForm />
                </div>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div>
                <p className="eyebrow">Prefer a conversation?</p>
                <h2 className="mt-3 text-4xl md:text-5xl">Choose the fastest way in.</h2>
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
                      <p className="font-display text-lg font-semibold tracking-tight">
                        Message us on WhatsApp
                      </p>
                      <p className="text-xs text-muted-foreground">{site.whatsappNumber}</p>
                    </div>
                    <ActionLink href={site.whatsapp} size="sm" variant="outline">
                      Message
                    </ActionLink>
                  </TiltCard>
                </div>
                <p className="mt-6 text-xs text-muted-foreground">
                  {site.email} · {site.hq}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative">
        <div className="mx-auto max-w-[88rem] px-5 py-16 md:py-20 lg:px-8">
          <p className="eyebrow">FAQ</p>
          <h2 className="mt-3 text-4xl md:text-5xl">Answers, upfront.</h2>
          <FaqAccordion />
        </div>
      </section>
    </div>
  );
}
