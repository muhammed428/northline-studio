export const SITE = {
  name: "Northline Studio",
  shortName: "Northline",
  tagline: "Digital product & web development agency",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://northline.studio",
  description:
    "Northline Studio is a Kannur-based digital product and web development agency. We design and build high-performing websites, e-commerce stores, SaaS products and brands for ambitious companies worldwide.",
  email: "hello@northlinestudio.com",
  phoneDisplay: "+91 98470 12345",
  phoneHref: "tel:+919847012345",
  address: {
    line1: "2nd Floor, Skyline Arcade",
    line2: "Fort Road, Kannur",
    region: "Kerala 670001, India",
  },
  availability: "2 project slots open · Q1 2027",
  responseTime: "Within one business day (IST)",
  hours: "Mon–Fri · 9:30 am – 6:30 pm IST",
  founded: "2019",
  credit: {
    name: "Muhammed TP",
    github: "https://github.com/muhammed428",
    linkedin: "https://www.linkedin.com/in/muhammed-tp/",
  },
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/muhammed-tp/" },
    { label: "GitHub", href: "https://github.com/muhammed428" },
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Behance", href: "https://www.behance.net/" },
  ],
} as const;

export const NAV_LINKS = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

/* -------------------------------------------------------------------------- */
/*                                  Services                                  */
/* -------------------------------------------------------------------------- */

export interface ServiceDetail {
  slug: string;
  number: string;
  title: string;
  short: string;
  summary: string;
  description: string[];
  deliverables: string[];
  timeline: string;
  startingPrice: string;
  bestFor: string;
}

export const SERVICES: ServiceDetail[] = [
  {
    slug: "web-design",
    number: "01",
    title: "Web Design",
    short: "Editorial, conversion-aware websites that feel unmistakably yours.",
    summary: "Websites with a point of view — designed to earn attention and turn it into action.",
    description: [
      "We design marketing sites, product launches and editorial platforms from first principles. Every layout starts with your story and your customer's next question, not a template.",
      "You get a senior designer from day one, weekly walkthroughs and a Figma file your developers will thank you for.",
    ],
    deliverables: [
      "Stakeholder workshop & sitemap",
      "Wireframes for key page types",
      "High-fidelity responsive UI (mobile → desktop)",
      "Clickable Figma prototype",
      "Reusable component library & dev handoff",
    ],
    timeline: "2–4 weeks",
    startingPrice: "₹85,000",
    bestFor: "New brands, rebrands and sites that need to punch above their weight.",
  },
  {
    slug: "web-development",
    number: "02",
    title: "Web Development",
    short: "Fast, accessible Next.js builds with a CMS your team will actually use.",
    summary: "Hand-crafted front-ends on a modern stack — quick to load, easy to edit, built to last.",
    description: [
      "We turn approved designs into production-grade Next.js sites with clean TypeScript, thoughtful motion and a content model that makes editing painless.",
      "Performance and accessibility are part of the definition of done: semantic HTML, keyboard-friendly interactions and Core Web Vitals in the green.",
    ],
    deliverables: [
      "Next.js + TypeScript build",
      "Headless CMS setup & content modelling",
      "Motion & interaction polish",
      "Analytics, SEO metadata & structured data",
      "QA across devices, deployment & handover docs",
    ],
    timeline: "3–6 weeks",
    startingPrice: "₹1,50,000",
    bestFor: "Teams who want a bespoke front-end without hiring a full in-house squad.",
  },
  {
    slug: "e-commerce",
    number: "03",
    title: "E-commerce",
    short: "Headless storefronts that look like a flagship and sell like a machine.",
    summary: "Store design, build and conversion optimisation for D2C brands ready to grow.",
    description: [
      "We build Shopify and headless commerce experiences around how people actually shop: fast product discovery, confident product pages and a checkout with zero friction.",
      "From migration and merchandising to email flows and CRO experiments, we stay close after launch so the numbers keep moving.",
    ],
    deliverables: [
      "CRO & analytics audit",
      "Store strategy and UX architecture",
      "Custom Shopify / Hydrogen theme",
      "Product page & checkout optimisation",
      "Klaviyo flows and launch campaign templates",
      "Migration and 30-day launch support",
    ],
    timeline: "4–8 weeks",
    startingPrice: "₹2,00,000",
    bestFor: "D2C brands outgrowing a stock theme or replatforming from a legacy store.",
  },
  {
    slug: "brand-identity",
    number: "04",
    title: "Brand Identity",
    short: "Positioning, identity and tools that make your brand impossible to confuse.",
    summary: "A distinctive brand system — from strategy and naming to the smallest digital detail.",
    description: [
      "Good identity work is more than a logo. We help you find the sharpest version of your story, then express it through type, colour, motion and voice.",
      "Every engagement ends with practical guidelines and templates, so your team can apply the brand consistently from day one.",
    ],
    deliverables: [
      "Brand strategy & positioning workshop",
      "Logo suite and visual identity system",
      "Colour, typography & motion direction",
      "Brand guidelines (web + PDF)",
      "Social, deck and launch templates",
    ],
    timeline: "3–5 weeks",
    startingPrice: "₹75,000",
    bestFor: "Startups launching, or established businesses ready to look the part.",
  },
  {
    slug: "seo-performance",
    number: "05",
    title: "SEO & Performance",
    short: "Technical SEO, Core Web Vitals and local search that bring the right people in.",
    summary: "Be found by the people already looking for what you do — and keep them once they land.",
    description: [
      "We start with the technical foundations: crawlability, structured data, page speed and mobile experience. Then we layer on content architecture and local search.",
      "No black-hat tricks or vanity dashboards. Just a prioritised roadmap and measurable gains in qualified organic traffic.",
    ],
    deliverables: [
      "Technical SEO & Core Web Vitals audit",
      "Speed and accessibility fixes",
      "On-page & local SEO (Google Business Profile)",
      "Schema / structured data implementation",
      "Keyword & content roadmap",
      "Live performance dashboard",
    ],
    timeline: "2–3 weeks",
    startingPrice: "₹40,000",
    bestFor: "Businesses with a site that deserves more traffic — and better leads from it.",
  },
  {
    slug: "product-strategy",
    number: "06",
    title: "Product Strategy",
    short: "Clarity on what to build next, for whom, and how you'll know it worked.",
    summary: "A short, sharp sprint to align your team and de-risk your next release.",
    description: [
      "Before pixels or code, we help you get the hard questions right: who is this for, what job does it do, and what should we ship first?",
      "A typical sprint combines customer interviews, product teardown, journey mapping and a prioritised roadmap your team can run with.",
    ],
    deliverables: [
      "Customer & stakeholder interviews",
      "Product / funnel teardown",
      "User journey map & opportunity map",
      "MVP scope and prioritised roadmap",
      "Success metrics & measurement plan",
    ],
    timeline: "1–2 weeks",
    startingPrice: "₹60,000",
    bestFor: "Founders and product teams deciding what to build next — or why growth stalled.",
  },
];

export function getService(slug: string): ServiceDetail | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

/* -------------------------------------------------------------------------- */
/*                               Process & stats                              */
/* -------------------------------------------------------------------------- */

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discover",
    duration: "Week 1",
    description:
      "We go deep before we go wide: stakeholder interviews, customer conversations, analytics and a teardown of what exists today. You leave with a shared brief and success metrics everyone agrees on.",
    deliverables: ["Kickoff workshop", "Research & audit", "Success metrics"],
  },
  {
    number: "02",
    title: "Design",
    duration: "Weeks 2–4",
    description:
      "Story, structure and interface take shape together. We explore bold directions, prototype the riskiest flows and review in weekly walkthroughs — no big-reveal surprises.",
    deliverables: ["Sitemap & wireframes", "Visual direction", "Clickable prototype"],
  },
  {
    number: "03",
    title: "Build",
    duration: "Weeks 4–8",
    description:
      "Design moves into production with the same people in the room. Clean, componentised code, real content early and a staging link you can poke at every week.",
    deliverables: ["Front-end build", "CMS integration", "Weekly staging demos"],
  },
  {
    number: "04",
    title: "Launch",
    duration: "Launch week",
    description:
      "We sweat the details: cross-browser QA, performance budgets, analytics, redirects, schema and a calm go-live checklist. Then we hand over the keys with a walkthrough recording.",
    deliverables: ["QA & performance pass", "Analytics & SEO setup", "Team handover"],
  },
  {
    number: "05",
    title: "Grow",
    duration: "Post-launch",
    description:
      "Launch day is a baseline, not a finish line. We review real behaviour, run experiments and plan the next highest-leverage improvement — whether that's CRO, content or a new feature.",
    deliverables: ["30-day review", "Experiment roadmap", "Priority support"],
  },
] as const;

export const STATS = [
  { value: 68, suffix: "+", label: "Projects shipped", detail: "Across 12 industries" },
  { value: 12, suffix: "", label: "Industries served", detail: "From D2C to fintech" },
  { value: 94, suffix: "%", label: "Clients return or refer", detail: "Since 2019" },
  { value: 4.9, suffix: "/5", label: "Average client rating", decimals: 1, detail: "On 32 post-launch reviews" },
] as const;

/* -------------------------------------------------------------------------- */
/*                         Testimonials, stack, FAQ, etc.                     */
/* -------------------------------------------------------------------------- */

export const TESTIMONIALS = [
  {
    quote:
      "Northline didn't just redesign our store. They gave us a brand we're proud to send to stockists, and a site our team can actually run.",
    author: "Priya Menon",
    role: "Founder",
    company: "Nexora Living",
    initials: "PM",
    accent: "#8B5CF6",
    metric: "+42% conversion rate",
  },
  {
    quote:
      "Northline brought the discipline we were missing. They turned a hundred features into a product our customers can understand in five minutes.",
    author: "Rohan Kapoor",
    role: "Co-founder & CEO",
    company: "BizPilot",
    initials: "RK",
    accent: "#14B8A6",
    metric: "+27% trial activation",
  },
  {
    quote:
      "The site feels like walking into the dining room. Guests arrive already knowing what they want to order — and our phone stops ringing during dinner service.",
    author: "Sneha Rao",
    role: "Co-founder",
    company: "Saffron House",
    initials: "SR",
    accent: "#F59E0B",
    metric: "2.1× online reservations",
  },
  {
    quote:
      "They gave us a brand that investors remembered after one slide. Six months on, it still feels like us — only sharper.",
    author: "Ananya Iyer",
    role: "Founder",
    company: "Aurora Finance",
    initials: "AI",
    accent: "#2563EB",
    metric: "120k waitlist sign-ups",
  },
] as const;

export const TECH_STACK = [
  { name: "Next.js", kind: "Framework" },
  { name: "React", kind: "UI" },
  { name: "TypeScript", kind: "Language" },
  { name: "Node.js", kind: "Runtime" },
  { name: "Shopify", kind: "Commerce" },
  { name: "Sanity", kind: "CMS" },
  { name: "Figma", kind: "Design" },
  { name: "PostgreSQL", kind: "Data" },
  { name: "Stripe", kind: "Payments" },
  { name: "Vercel", kind: "Hosting" },
  { name: "Motion", kind: "Animation" },
  { name: "AWS", kind: "Cloud" },
] as const;

export const FAQS = [
  {
    question: "How much does a website or product cost?",
    answer:
      "Most marketing sites land between ₹85,000 and ₹3,00,000 depending on scope, and e-commerce or product work typically starts around ₹2,00,000. After a 30-minute discovery call we send a fixed-scope proposal with clear deliverables and milestones — no hourly surprises.",
  },
  {
    question: "How long will our project take?",
    answer:
      "A focused marketing site takes 3–5 weeks. A headless store or SaaS product engagement usually runs 6–10 weeks. We only take on two to three projects at a time, so the timeline we give you is the timeline we keep.",
  },
  {
    question: "Do you work with clients outside Kerala or India?",
    answer:
      "Absolutely. Our studio is based in Kannur, Kerala, and we work remotely with founders and teams across India, the Middle East, Europe and North America. We overlap at least four hours with your working day and run everything through shared docs, Figma and weekly demos.",
  },
  {
    question: "Do you use templates or page builders?",
    answer:
      "No. Every project is designed around your content and customers, and built with hand-written Next.js or Shopify code. We do use proven component patterns and an accessible design system, but your site will never look like a stock theme.",
  },
  {
    question: "Who writes the copy and sources the imagery?",
    answer:
      "We can work either way. Many clients bring rough messaging and we shape it into clear website copy; others ask us to lead content and art direction end-to-end. Either way, we plan content early so design is never blocked by placeholders.",
  },
  {
    question: "What happens after launch?",
    answer:
      "Every project includes a post-launch support window (two to six weeks depending on package) for fixes, training and small tweaks. After that, most clients move to a light monthly care plan or a quarterly CRO and growth retainer.",
  },
  {
    question: "How do payments work?",
    answer:
      "We invoice 50% to reserve your project slot and 50% at launch. Larger engagements can be split across three or four milestones. Prices shown are exclusive of 18% GST.",
  },
] as const;

/* -------------------------------------------------------------------------- */
/*                          Services page specifics                          */
/* -------------------------------------------------------------------------- */

export const ENGAGEMENT_MODELS = [
  {
    name: "Project Sprint",
    kicker: "Fixed scope, fixed price",
    price: "From ₹1,50,000",
    duration: "4–10 weeks",
    description:
      "The most popular way to work with us. A defined outcome — a new site, store or brand — with a dedicated designer and developer, weekly demos and a launch date in the calendar.",
    points: ["Dedicated two-person squad", "Weekly demo & async updates", "Fixed deliverables and timeline", "30-day post-launch support"],
    featured: false,
  },
  {
    name: "Design Partner",
    kicker: "Ongoing product & web design",
    price: "From ₹90,000 / month",
    duration: "3-month minimum",
    description:
      "For teams shipping continuously. We plug into your standups and Slack as an embedded design partner, handling websites, campaigns, product flows and whatever else the roadmap throws up.",
    points: ["~40 hours per month", "Shared Slack channel", "Design system stewardship", "Pause or scale with two weeks' notice"],
    featured: true,
  },
  {
    name: "Embedded Squad",
    kicker: "Design + engineering, end to end",
    price: "From ₹2,50,000 / month",
    duration: "6-month minimum",
    description:
      "A cross-functional pod — strategist, designer and full-stack engineer — that owns an entire product surface from roadmap to release. Best for funded startups and transformation programmes.",
    points: ["Strategist, designer + 2 engineers", "Sprint planning & releases", "Quarterly roadmap reviews", "Priority SLA support"],
    featured: false,
  },
] as const;

export interface PricingPackage {
  name: string;
  price: string;
  priceNote: string;
  tagline: string;
  timeline: string;
  features: string[];
  cta: string;
  featured?: boolean;
}

export const PACKAGES: PricingPackage[] = [
  {
    name: "Launch",
    price: "₹85,000",
    priceNote: "one-off project fee",
    tagline: "For new businesses that need a sharp, credible presence — fast.",
    timeline: "2–3 weeks",
    features: [
      "Up to 5 custom-designed pages",
      "Responsive Next.js build",
      "Mobile-first, accessible UI",
      "Contact form + WhatsApp button",
      "On-page SEO & analytics setup",
      "2 rounds of revisions",
      "2 weeks post-launch support",
    ],
    cta: "Start with Launch",
  },
  {
    name: "Growth",
    price: "₹2,45,000",
    priceNote: "one-off project fee",
    tagline: "For established brands ready to turn their website into a growth channel.",
    timeline: "4–6 weeks",
    features: [
      "Up to 10 pages + CMS",
      "Art direction & content support",
      "E-commerce or booking flow",
      "Technical SEO + schema markup",
      "Core Web Vitals performance budget",
      "Conversion analytics dashboard",
      "4 rounds of revisions",
      "6 weeks post-launch support + CRO plan",
    ],
    cta: "Choose Growth",
    featured: true,
  },
  {
    name: "Scale",
    price: "From ₹5,00,000",
    priceNote: "scoped per engagement",
    tagline: "For funded startups and multi-market teams with product-sized ambitions.",
    timeline: "8–12+ weeks",
    features: [
      "Multi-market or multi-language builds",
      "Headless commerce or web app",
      "Custom design system & Storybook",
      "Dedicated product squad",
      "Quarterly roadmap & experiments",
      "Priority SLA support",
      "Team training & documentation",
    ],
    cta: "Talk about Scale",
  },
];

/* -------------------------------------------------------------------------- */
/*                                  About page                                */
/* -------------------------------------------------------------------------- */

export const VALUES = [
  {
    number: "01",
    title: "Clarity over cleverness",
    body: "If a visitor has to think about where to click next, the design isn't finished. We choose sharp, obvious ideas over decoration every time.",
  },
  {
    number: "02",
    title: "Small team, senior hands",
    body: "The people you meet in the pitch are the people doing the work. No hand-offs to juniors, no account managers playing telephone.",
  },
  {
    number: "03",
    title: "Ship, measure, improve",
    body: "We have opinions, but the market has the final word. Every launch includes measurement, and every experiment starts with a hypothesis.",
  },
  {
    number: "04",
    title: "Leave it better",
    body: "Better than we found it: faster, clearer, more accessible, easier for your team to run. That's the bar for every handover.",
  },
] as const;

export const TEAM = [
  {
    name: "Aisha Rahman",
    role: "Founder & Design Director",
    initials: "AR",
    focus: "Brand, interface & art direction",
    bio: "Former agency design lead who has shaped digital experiences for hospitality, retail and fintech brands across three continents.",
    tint: "lime",
  },
  {
    name: "Arjun Nair",
    role: "Head of Engineering",
    initials: "AN",
    focus: "Next.js, performance & headless commerce",
    bio: "Full-stack engineer who cares unreasonably about Core Web Vitals, clean content models and shipping on Fridays when it's ready.",
    tint: "blue",
  },
  {
    name: "Meera Krishnan",
    role: "Product Strategist",
    initials: "MK",
    focus: "Research, positioning & growth",
    bio: "Turns fuzzy briefs into roadmaps. Previously built growth loops for two B2B SaaS startups and still loves a good customer interview.",
    tint: "violet",
  },
  {
    name: "Kabir Shah",
    role: "Brand & Motion Designer",
    initials: "KS",
    focus: "Identity, 3D & motion systems",
    bio: "Designs identities that move — literally. Obsessed with type, title sequences and making loading states feel like part of the brand.",
    tint: "amber",
  },
] as const;

export const MILESTONES = [
  {
    year: "2019",
    title: "A studio is born in Kannur",
    body: "Aisha starts Northline from a co-working desk with one belief: smaller teams, closer to the work, make better digital products.",
  },
  {
    year: "2021",
    title: "First clients across borders",
    body: "A restaurant group in Dubai and a SaaS startup in Berlin join the roster. Remote playbooks and async demo rituals become our default.",
  },
  {
    year: "2023",
    title: "Product practice takes shape",
    body: "After a run of store and dashboard launches, we formalise product strategy and design systems as a core offering alongside web.",
  },
  {
    year: "2025",
    title: "12 industries, 60+ launches",
    body: "From D2C homeware to fintech, our small senior team crosses 60 shipped projects and 94% client return-or-refer rate.",
  },
  {
    year: "2026",
    title: "Building in the open",
    body: "A distributed team of nine across India, with a growing library of tools and experiments. Next stop: whoever we build with next.",
  },
] as const;

export const CLIENT_LOGOS = [
  "Nexora",
  "Saffron House",
  "BizPilot",
  "Aurora Finance",
  "Kestrel Foods",
  "Vantora Home",
  "Lumen Labs",
  "Halcyon",
] as const;
