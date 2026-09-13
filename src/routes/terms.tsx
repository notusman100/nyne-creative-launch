import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/data/site";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service — Nyne Inc." },
      {
        name: "description",
        content:
          "The terms covering use of the Nyne Inc. website, how our creative services are contracted, and our limitation of liability.",
      },
      { property: "og:title", content: "Terms of Service — Nyne Inc." },
      {
        property: "og:description",
        content: "Website use, client agreements, and limitation of liability.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        property: "og:url",
        content: "https://nyne-creative-powerhouse.lovable.app/terms",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://nyne-creative-powerhouse.lovable.app/terms",
      },
    ],
  }),
  component: Terms,
});

function Terms() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="September 2026"
      intro={`These terms cover your use of ${site.domain} and describe how creative work from ${site.legalName} is contracted.`}
      sections={[
        {
          heading: "Services are provided under individual agreements",
          body: (
            <p>
              All creative work — video editing, design, strategy and automation — is delivered under
              a separate agreement, statement of work or contract signed with each client. That
              document governs scope, deliverables, revisions, timelines, fees, ownership and
              confidentiality. Nothing on this website replaces or overrides it.
            </p>
          ),
        },
        {
          heading: "Website content is informational",
          body: (
            <>
              <p>
                The content on this website — including service descriptions, portfolio examples,
                statistics and testimonials — is provided for general information. It illustrates the
                kind of work we do; it is not an offer, a guarantee of results, or a commitment to any
                particular timeline or price.
              </p>
              <p>
                We publish no fixed pricing. Any figures discussed become binding only in a signed
                agreement.
              </p>
            </>
          ),
        },
        {
          heading: "No guarantees without a signed agreement",
          body: (
            <p>
              No representation on this website, in an email, or in a call creates an obligation on
              our part until a written agreement is in place. Outcomes such as audience growth,
              views, conversions or revenue depend on many factors outside our control and are never
              guaranteed.
            </p>
          ),
        },
        {
          heading: "Intellectual property",
          body: (
            <p>
              The Nyne Inc. name, logo, website design and content are our property or used with
              permission. Portfolio work is shown for demonstration purposes and remains the
              property of the respective clients. Please don't reproduce material from this site
              without permission.
            </p>
          ),
        },
        {
          heading: "Third-party links",
          body: (
            <p>
              Links to Calendly, WhatsApp, Google Drive, Instagram, X and YouTube lead to services we
              don't control. We're not responsible for their content, availability or practices.
            </p>
          ),
        },
        {
          heading: "Limitation of liability",
          body: (
            <p>
              To the fullest extent permitted by law, this website is provided "as is" without
              warranties of any kind. Nyne Inc. is not liable for any indirect, incidental,
              consequential or punitive damages, or for any loss of profit, revenue, data or goodwill
              arising from your use of this website. Where liability cannot be excluded, it is
              limited to the amount, if any, paid to us under the applicable client agreement.
            </p>
          ),
        },
        {
          heading: "Changes and contact",
          body: (
            <p>
              We may update these terms from time to time; the current version always appears here.
              Questions can be sent to{" "}
              <a href={`mailto:${site.email}`} className="text-primary-glow underline">
                {site.email}
              </a>
              .
            </p>
          ),
        },
      ]}
    />
  );
}
