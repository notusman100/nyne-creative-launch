import type { ReactNode } from "react";
import { AmbientShapes } from "./Parallax";

export function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: { heading: string; body: ReactNode }[];
}) {
  return (
    <div className="overflow-hidden">
      <section className="relative border-b border-border">
        <AmbientShapes />
        <div className="relative mx-auto max-w-4xl px-5 pb-12 pt-14 md:pt-20 lg:px-8">
          <p className="eyebrow">Legal</p>
          <h1 className="mt-4 text-5xl md:text-6xl">{title}</h1>
          <p className="mt-4 text-xs text-muted-foreground">Last updated {updated}</p>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{intro}</p>
        </div>
      </section>

      <section className="relative">
        <div className="mx-auto max-w-4xl px-5 py-14 lg:px-8">
          <div className="divide-y divide-border border-y border-border">
            {sections.map((s, i) => (
              <article key={s.heading} className="py-8">
                <p className="eyebrow">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="mt-3 text-2xl md:text-3xl">{s.heading}</h2>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
                  {s.body}
                </div>
              </article>
            ))}
          </div>

          <div className="glass mt-10 rounded-2xl border border-border-strong p-6">
            <p className="eyebrow">Please note</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              This document is a standard AI-drafted template, not legal advice. We recommend having
              it reviewed by a qualified lawyer before treating it as binding — especially given our
              international client base and the differing rules that apply across jurisdictions.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
