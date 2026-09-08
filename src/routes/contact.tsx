import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ActionButton, ActionLink } from "@/components/Buttons";
import { Icon3D } from "@/components/Icon3D";
import { AmbientShapes, Reveal } from "@/components/Parallax";
import { Headshot } from "@/components/Placeholder";
import { TiltCard } from "@/components/TiltCard";
import { leadership, site, team } from "@/data/site";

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
  component: Contact;
});

function Contact() {
  return <div />;
}
