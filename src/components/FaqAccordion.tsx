import { useState } from "react";
import { Icon3D } from "./Icon3D";
import { faqs } from "@/data/site";

export function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mt-10 divide-y divide-border border-y border-border">
      {faqs.map((faq, index) => (
        <div key={faq.q}>
          <button
            type="button"
            data-cursor
            aria-expanded={open === index}
            onClick={() => setOpen(open === index ? null : index)}
            className="flex w-full items-center gap-4 py-5 text-left"
          >
            <Icon3D shape={index % 2 ? "prism" : "sphere"} size={28} />
            <span className="font-display flex-1 text-lg font-semibold tracking-tight md:text-xl">
              {faq.q}
            </span>
            <span
              className={`text-primary-glow transition-transform duration-300 ${open === index ? "rotate-45" : ""}`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M11 5h2v14h-2z" />
                <path d="M5 11h14v2H5z" />
              </svg>
            </span>
          </button>
          <div
            className="grid overflow-hidden transition-all duration-400 ease-out"
            style={{ gridTemplateRows: open === index ? "1fr" : "0fr" }}
          >
            <p className="min-h-0 pb-5 pl-12 pr-8 text-sm leading-relaxed text-muted-foreground">
              {faq.a}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}