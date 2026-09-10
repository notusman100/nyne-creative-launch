import shimmerwaliLogo from "@/assets/Shimmerwali.jpeg.asset.json";
import takeTheNerdOutLogo from "@/assets/Take_the_Nerd_out.jpg.asset.json";
import hyperheroLogo from "@/assets/hyperhero.jpg.asset.json";
import tctvLogo from "@/assets/Tradingcardtv.jpg.asset.json";
import elitismtvLogo from "@/assets/Elitismtv.jpg.asset.json";
import pokeHavenLogo from "@/assets/pokehavencollects.jpg.asset.json";
import operationOuchLogo from "@/assets/Operation_Ouch.jpeg.asset.json";
import cbbcLogo from "@/assets/images_3.jpeg.asset.json";
import longGameOfWealthLogo from "@/assets/Long_Game_of_Wealth.jpg.asset.json";

export const site = {
  name: "Nyne Inc.",
  legalName: "Nyne Incorporation",
  domain: "nyneincc.com",
  tagline: "Full-stack creative firepower for businesses that move fast.",
  hq: "Wyoming, USA — hybrid team, worldwide clients",
  email: "contact@nyneincc.com",
  whatsappNumber: "+92 333 9991480",
  whatsapp: "https://wa.me/923339991480",
  calendly: "https://calendly.com/nyneincc/30min",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/nyne.inc/" },
    { label: "X", href: "https://x.com/NyneIncc" },
    { label: "YouTube", href: "https://www.youtube.com/@NyneInc" },
  ],
} as const;

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/contact", label: "Contact" },
] as const;

export const stats = [
  { value: 5000, suffix: "+", label: "Videos Delivered" },
  { value: 100, suffix: "+", label: "Clients Served" },
  { value: 10, suffix: "+", label: "Agencies Partnered With" },
  { value: 3, suffix: "+", label: "Years in Business" },
  { value: 30, suffix: "+", label: "Person Team" },
  { value: null, suffix: "", label: "Worldwide Client Base", text: "Global" },
] as const;

export const clients: { name: string; logo?: string }[] = [
  { name: "Shimmerwali", logo: shimmerwaliLogo.url },
  { name: "Take the Nerd Out", logo: takeTheNerdOutLogo.url },
  { name: "HyperHero", logo: hyperheroLogo.url },
  { name: "TCTV", logo: tctvLogo.url },
  { name: "ElitismTV", logo: elitismtvLogo.url },
  { name: "Poke Haven Collects", logo: pokeHavenLogo.url },
  { name: "Dr. Danial Olaiya — The Fly Doctor" },
  { name: "Operations Ouch", logo: operationOuchLogo.url },
  { name: "CBBC", logo: cbbcLogo.url },
  { name: "Long Game of Wealth", logo: longGameOfWealthLogo.url },
  { name: "Open Slot" },
  { name: "Open Slot" },
  { name: "Open Slot" },
];

export const faqs = [
  {
    q: "What does Nyne Inc actually do?",
    a: "We're a full-stack creative agency offering video editing, design, strategy, and automation — everything a brand needs to produce and scale content, under one roof.",
  },
  {
    q: "How does white-label editing work for agencies?",
    a: "We plug directly into your existing workflow as your behind-the-scenes creative team — you keep the client relationship, we handle the execution, quietly and reliably.",
  },
  {
    q: "What's your turnaround time?",
    a: "Turnaround depends on project scope and volume — we'll give you a clear timeline once we understand your brief.",
  },
  {
    q: "What industries do you work with?",
    a: "We work across content creators, entertainment brands, e-commerce, and agencies worldwide — our team adapts to your niche.",
  },
  {
    q: "Do you offer ongoing/retainer work or one-off projects?",
    a: "Both — we support one-off projects and long-term retainer partnerships, whichever fits your needs.",
  },
  {
    q: "How do I get started?",
    a: "Book a call, message us on WhatsApp, or fill out the contact form — whichever's easiest for you.",
  },
  {
    q: "Do you work with international clients?",
    a: "Yes, our team is hybrid and we work with clients worldwide.",
  },
  {
    q: "How is pricing handled?",
    a: "We don't publish fixed pricing since every project scope is different — contact us for a custom quote.",
  },
];

export type ServiceShape = "sphere" | "prism" | "torus" | "cube";

export const services: {
  slug: string;
  title: string;
  shape: ServiceShape;
  summary: string;
  includes: string[];
  brands: string;
  agencies: string;
  tags: ("Agency white-label" | "Brand direct")[];
}[] = [
  {
    slug: "video-editing",
    title: "Video Editing",
    shape: "sphere",
    summary:
      "The engine room. Short-form, long-form, ads, podcasts and motion — delivered at volume without the quality drop.",
    includes: [
      "Short-form editing for Reels, Shorts and TikTok",
      "Long-form / YouTube editing with narrative pacing",
      "Commercial and ad edits built to convert",
      "Podcast and talking-head editing, plus clip extraction",
      "Motion graphics and AI-assisted visuals",
    ],
    brands: "A full production team on tap, so your channel never goes quiet.",
    agencies: "A white-label editing bench that scales with your client roster.",
    tags: ["Agency white-label", "Brand direct"],
  },
  {
    slug: "design",
    title: "Design",
    shape: "prism",
    summary:
      "The visual layer around your content — identity, thumbnails and assets that look like they belong together.",
    includes: [
      "Brand identity systems and visual guidelines",
      "Thumbnail design and A/B variants",
      "Social graphics and campaign assets",
      "Presentation, pitch and document design",
    ],
    brands: "One consistent visual language across every platform you post on.",
    agencies: "Overflow design capacity under your brand, matched to your style guides.",
    tags: ["Brand direct", "Agency white-label"],
  },
  {
    slug: "strategy",
    title: "Strategy",
    shape: "torus",
    summary:
      "The thinking before the timeline. Content direction, briefs and growth planning that make production purposeful.",
    includes: [
      "Content strategy and platform-specific formats",
      "Client onboarding translated into clear project briefs",
      "Growth planning, content calendars and testing loops",
      "Performance reviews and iteration cycles",
    ],
    brands: "Know what to make next, and why, before a single clip is cut.",
    agencies: "Briefs your editors can execute without a dozen clarifying calls.",
    tags: ["Brand direct"],
  },
  {
    slug: "automation",
    title: "Automation",
    shape: "cube",
    summary:
      "The quiet advantage. Systems and workflow automation that shrink delivery time and remove manual handoffs.",
    includes: [
      "Delivery pipeline design and asset routing",
      "Intake, review and approval automations",
      "Project tracking and reporting dashboards",
      "AI-assisted repurposing and QA workflows",
    ],
    brands: "Faster turnarounds and fewer places for work to get stuck.",
    agencies: "A production backbone that lets you take on more without more chaos.",
    tags: ["Agency white-label"],
  },
];

export const niches = [
  "Short-Form Team",
  "Motion & AI Visuals Team",
  "Long-Form/YouTube Team",
  "Commercial/Ads Team",
  "Podcast & Talking-Head Team",
  "Corporate/Brand Video Team",
] as const;

export type Niche = (typeof niches)[number];

export type PortfolioSlot = {
  niche: Niche;
  format: "Long-Form" | "Short-Form";
  label: string;
  embedUrl: string | null;
};

export const portfolioSlots: PortfolioSlot[] = niches.flatMap((niche) =>
  (["Long-Form", "Short-Form"] as const).flatMap((format) =>
    [1, 2].map((i) => ({
      niche,
      format,
      label: `${niche} — ${format} Video ${i}`,
      embedUrl: null,
    })),
  ),
);

export const leadership = [
  {
    name: "Usman Aamir Siddiqui",
    role: "Founder & CEO",
    bio: "With a decade in the content and IT agency world, Usman has co-founded and helped scale multiple successful ventures before launching Nyne Inc. Having closed 100+ client partnerships throughout his career, he brings a rare mix of creative instinct and business acumen — leading Nyne Inc's vision, strategy, and top-level client relationships.",
  },
  {
    name: "Abdul Hadi",
    role: "Director",
    bio: "With 5-6 years of hands-on experience in video editing, operations, and team management, Abdul Hadi keeps Nyne Inc running at full speed. He oversees day-to-day editing operations, manages ongoing projects, and leads hiring and onboarding — balancing workload, quality, and growth across multiple teams simultaneously. His ability to juggle editing, operations, and people management in a fast-moving environment has been key to scaling Nyne Inc's delivery without losing quality.",
  },
];

export const team = [
  {
    name: "Afnan",
    role: "Team Leader, Short-Form Team",
    specialty: "Specializes in Reels/TikTok-style fast-paced social content",
  },
  {
    name: "Hamza",
    role: "Team Leader, Motion & AI Visuals Team",
    specialty: "Specializes in motion graphics, AI-generated visuals, and animated overlays",
  },
  {
    name: "Anus",
    role: "Team Leader, Long-Form/YouTube Team",
    specialty: "Specializes in long-form storytelling, pacing, and narrative structure",
  },
  {
    name: "Haziq",
    role: "Team Leader, Commercial/Ads Team",
    specialty: "Specializes in high-conversion ad edits and commercial campaigns",
  },
  {
    name: "Wakeel",
    role: "Team Leader, Podcast & Talking-Head Team",
    specialty: "Specializes in podcast cuts, clip extraction, and interview-style editing",
  },
  {
    name: "Rohaan",
    role: "Team Leader, Corporate/Brand Video Team",
    specialty: "Specializes in polished brand videos, case studies, and corporate content",
  },
];
