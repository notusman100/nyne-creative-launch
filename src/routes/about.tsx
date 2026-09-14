import { createFileRoute } from "@tanstack/react-router";
import { FloatingThreeAccents } from "@/components/FloatingThreeAccents";
import { Headshot } from "@/components/Placeholder";
import { Reveal } from "@/components/Parallax";
import { TiltCard } from "@/components/TiltCard";
import { leadership, site, stats, team } from "@/data/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Nyne Inc. — Creative Agency Leadership & Story" },
      {
        name: "description",
        content:
          "Meet Nyne Inc.'s founders and specialist team leads, and learn how our 30+ person creative agency has delivered 5,000+ videos worldwide.",
      },
      { property: "og:title", content: "About Nyne Inc. — Our Story & Leadership" },
      {
        property: "og:description",
        content:
          "The story, leadership, and people behind Nyne Inc.'s full-stack creative firepower.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        property: "og:url",
        content: "https://nyne-creative-powerhouse.lovable.app/about",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://nyne-creative-powerhouse.lovable.app/about",
      },
    ],
  }),
  component: About,
});

const headshots: Record<string, string> = {
  "Usman Aamir Siddiqui": "/Usman.png",
  "Abdul Hadi": "/Abdul_Hadi.png",
  Afnan: "/Afnan.jpeg",
  Hamza: "/Hamza.jpeg",
  Anus: "/Anus.jpeg",
  Haziq: "/Haziq.jpeg",
  Wakeel: "/Wakeel.jpeg",
  Rohaan: "/Rohaan.jpeg",
};

function About() {
  return (
    <div className="overflow-hidden">
      <section className="relative border-b border-border">
        <FloatingThreeAccents variant="team" />
        <div className="relative mx-auto max-w-[88rem] px-5 pb-16 pt-14 md:pb-20 md:pt-20 lg:px-8">
          <p className="eyebrow">Mission &amp; Story</p>
          <h1 className="mt-4 max-w-5xl text-5xl md:text-7xl">
            Full-stack creative firepower for businesses that move fast.
          </h1>
          <p className="mt-7 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Nyne Inc was built on a simple idea — that brands and agencies shouldn't have to choose
            between speed and quality. Since launching, we've grown into a 30+ person team spanning
            editing, design, strategy, and automation, delivering 5,000+ videos to clients worldwide.
            What started as a small team has become a full-stack partner trusted by 100+ clients and
            10+ agency partners across the globe.
          </p>
        </div>
      </section>

      <section className="relative border-b border-border">
        <FloatingThreeAccents variant="stats" />
        <div className="relative mx-auto max-w-[88rem] px-5 py-16 md:py-20 lg:px-8">
          <p className="eyebrow">Built at scale</p>
          <h2 className="mt-3 text-4xl md:text-5xl">The work behind the story.</h2>
          <div className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-background/70 p-7">
                <p className="text-gradient font-display text-5xl font-bold md:text-6xl">
                  {stat.value === null ? stat.text : `${stat.value.toLocaleString()}${stat.suffix}`}
                </p>
                <p className="mt-3 text-sm font-medium text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative border-b border-border">
        <FloatingThreeAccents variant="team" />
        <div className="relative mx-auto max-w-[88rem] px-5 py-16 md:py-20 lg:px-8">
          <p className="eyebrow">Leadership spotlight</p>
          <h2 className="mt-3 max-w-3xl text-4xl md:text-5xl">Built and led from the work itself.</h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {leadership.map((person, index) => (
              <Reveal key={person.name} delay={index * 90}>
                <TiltCard strength={7} className="h-full p-5 md:p-7">
                  <Headshot
                    name={person.name}
                    src={headshots[person.name] ?? null}
                    className="headshot-leadership aspect-[6/5] w-full"
                  />
                  <div className="pt-6">
                    <h3 className="text-3xl md:text-4xl">{person.name}</h3>
                    <p className="mt-2 text-sm font-semibold text-primary-glow">{person.role}</p>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{person.bio}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative">
        <div className="mx-auto max-w-[88rem] px-5 py-16 md:py-20 lg:px-8">
          <p className="eyebrow">Team leaders</p>
          <h2 className="mt-3 max-w-3xl text-4xl md:text-5xl">Specialists across every format.</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member, index) => (
              <Reveal key={member.name} delay={index * 60}>
                <TiltCard strength={8} className="h-full p-4">
                  <Headshot
                    name={member.name}
                    src={headshots[member.name] ?? null}
                    className="headshot-team aspect-[5/4] w-full"
                  />
                  <div className="p-3 pb-2 pt-5">
                    <h3 className="text-2xl">{member.name}</h3>
                    <p className="mt-2 text-sm font-semibold text-primary-glow">{member.role}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {member.specialty}
                    </p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
          <p className="mt-10 text-sm text-muted-foreground">{site.hq}</p>
        </div>
      </section>
    </div>
  );
}