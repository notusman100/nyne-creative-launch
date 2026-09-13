import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/data/site";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Nyne Inc." },
      {
        name: "description",
        content:
          "How Nyne Inc. collects and handles information submitted through the contact form, and how to request deletion of your data.",
      },
      { property: "og:title", content: "Privacy Policy — Nyne Inc." },
      {
        property: "og:description",
        content: "What we collect, how we use it, and how to request deletion.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        property: "og:url",
        content: "https://nyne-creative-powerhouse.lovable.app/privacy",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://nyne-creative-powerhouse.lovable.app/privacy",
      },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="September 2026"
      intro={`This policy explains what information ${site.legalName} ("Nyne Inc.", "we") collects through ${site.domain}, how we use it, and the choices you have.`}
      sections={[
        {
          heading: "Information we collect",
          body: (
            <>
              <p>
                When you submit our contact form we collect the details you choose to provide: your
                name, email address, company name, whether you're a brand or an agency, and the
                content of your message.
              </p>
              <p>
                We do not ask for payment details, identity documents or sensitive personal
                information through this website.
              </p>
            </>
          ),
        },
        {
          heading: "How we use it",
          body: (
            <p>
              We use your information solely to respond to your enquiry, discuss potential work,
              prepare a quote, and keep a record of our correspondence. If we begin working
              together, further handling of information is governed by the agreement we sign with
              you.
            </p>
          ),
        },
        {
          heading: "We do not sell your data",
          body: (
            <p>
              We do not sell, rent or trade your personal information to third parties. We share it
              internally only with the team members who need it to respond to you.
            </p>
          ),
        },
        {
          heading: "Third-party tools",
          body: (
            <>
              <p>
                Booking a call through Calendly and messaging us on WhatsApp both take place on
                those companies' own platforms. When you use them, your information is processed
                according to Calendly's and WhatsApp's respective privacy policies, not this one.
              </p>
              <p>
                Links to Instagram, X and YouTube likewise lead to services governed by their own
                policies.
              </p>
            </>
          ),
        },
        {
          heading: "Retention and deletion",
          body: (
            <p>
              We keep enquiry correspondence only as long as it's useful for the relationship. You
              can request access to, correction of, or deletion of your data at any time by emailing{" "}
              <a href={`mailto:${site.email}`} className="text-primary-glow underline">
                {site.email}
              </a>
              . We'll action reasonable requests promptly.
            </p>
          ),
        },
        {
          heading: "Contact",
          body: (
            <p>
              Questions about this policy can be sent to{" "}
              <a href={`mailto:${site.email}`} className="text-primary-glow underline">
                {site.email}
              </a>
              . Nyne Inc. is registered in Wyoming, USA, and works with clients worldwide.
            </p>
          ),
        },
      ]}
    />
  );
}
