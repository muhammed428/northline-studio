export type ProjectCategory = "Web" | "E-commerce" | "SaaS" | "Brand";

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Web",
  "E-commerce",
  "SaaS",
  "Brand",
];

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectApproachStep {
  title: string;
  body: string;
}

export interface Project {
  slug: string;
  name: string;
  client: string;
  category: ProjectCategory;
  tags: string[];
  year: string;
  duration: string;
  cover: string;
  coverAlt: string;
  tagline: string;
  excerpt: string;
  overview: string[];
  challenge: string;
  challengePoints: string[];
  approach: ProjectApproachStep[];
  outcome: string;
  metrics: ProjectMetric[];
  services: string[];
  stack: string[];
  gallery: ProjectImage[];
  quote: {
    text: string;
    author: string;
    role: string;
  };
  accent: string;
  seoTitle: string;
  seoDescription: string;
}

/**
 * Fictional client stories created for this portfolio template.
 * All imagery is self-hosted in /public/images and was downloaded from
 * Unsplash (see README for credits).
 */
export const projects: Project[] = [
  {
    slug: "nexora",
    name: "Nexora",
    client: "Nexora Living",
    category: "E-commerce",
    tags: ["Shopify Hydrogen", "UX & CRO", "Art Direction"],
    year: "2026",
    duration: "10 weeks",
    cover: "/images/abstract-1.jpg",
    coverAlt:
      "Abstract waves of violet, blue, cyan and warm amber — the Nexora launch gradient",
    tagline: "A headless store that turns browsers into buyers.",
    excerpt:
      "We rebuilt Nexora's D2C home and lifestyle store on Shopify Hydrogen — with art direction that feels like the products and a checkout that takes seconds.",
    overview: [
      "Nexora Living makes considered homeware for small apartments: modular shelving, warm lighting and clever storage. Their products were beautiful, but their legacy store made them look like everyone else — and on mobile, it took more than six seconds before a shopper could even see a price.",
      "We partnered with the Nexora team for ten weeks to reposition the store as a flagship brand experience: a bold gradient identity, editorial product storytelling and a headless Shopify build that stays fast even on a mid-range phone.",
    ],
    challenge:
      "Nexora's growth had stalled behind a slow, template-bound store. Paid traffic was rising, but mobile conversion was half of desktop and almost every product page looked the same.",
    challengePoints: [
      "6.4s mobile page load and a 4.1-step checkout.",
      "62 SKUs trapped in inconsistent, supplier-supplied product pages.",
      "No room to merchandise seasonal drops without a developer.",
    ],
    approach: [
      {
        title: "Make the product the hero",
        body: "We replaced the generic catalogue grid with editorial collections, a full-bleed gradient campaign system and product pages that lead with lifestyle context, dimensions and honest materials.",
      },
      {
        title: "Design for the thumb",
        body: "Every decision started at 390px: sticky add-to-cart, swipeable galleries, a one-screen cart drawer and an express checkout that remembers returning shoppers.",
      },
      {
        title: "Build for speed and merchandising",
        body: "Shopify Hydrogen with React Server Components, edge-cached product data and Sanity-powered landing pages. The marketing team can ship a campaign page in an afternoon without touching code.",
      },
      {
        title: "Improve after launch",
        body: "We instrumented every step of the funnel and ran a six-week experiment calendar — hero messaging, offer framing, delivery reassurance — so launch day was the start, not the finish.",
      },
    ],
    outcome:
      "The new store went live three weeks ahead of Nexora's March campaign. Within the first quarter, mobile conversion had grown 42%, average order value was up 28%, and the team was finally shipping campaign pages without a developer in the loop.",
    metrics: [
      { value: "+42%", label: "Conversion rate" },
      { value: "1.1s", label: "Mobile LCP" },
      { value: "+28%", label: "Average order value" },
    ],
    services: [
      "UX Research",
      "Art Direction",
      "Shopify Hydrogen Development",
      "Conversion Optimisation",
      "Lifecycle & Email Design",
    ],
    stack: [
      "Shopify Hydrogen",
      "React",
      "TypeScript",
      "Sanity CMS",
      "Klaviyo",
      "Vercel",
    ],
    gallery: [
      {
        src: "/images/abstract-1.jpg",
        alt: "Layered abstract waves in purple, cyan, blue and amber that form Nexora's campaign gradient",
        caption: "The Nexora launch gradient — used across campaign art, packaging inserts and the store's collection headers.",
      },
      {
        src: "/images/product-1.jpg",
        alt: "A designer sketching mobile product page wireframes on paper with a black pen",
        caption: "Early product-page sketches. We tested three mobile layouts before writing a line of code.",
      },
      {
        src: "/images/abstract-3.jpg",
        alt: "Soft-focus gradient of deep red, violet, blue and bright cyan",
        caption: "A colour study from the seasonal drop system, moving from warm red to electric cyan.",
      },
      {
        src: "/images/product-3.jpg",
        alt: "A tablet displaying a dark analytics dashboard comparing page load time and bounce rate",
        caption: "The performance dashboard from our weekly CRO reviews — load time and bounce rate, side by side.",
      },
    ],
    quote: {
      text: "Northline didn't just redesign our store. They gave us a brand we're proud to send to stockists, and a site our team can actually run.",
      author: "Priya Menon",
      role: "Founder, Nexora Living",
    },
    accent: "#8B5CF6",
    seoTitle: "Nexora case study — headless Shopify store",
    seoDescription:
      "How Northline Studio rebuilt Nexora Living's D2C store on Shopify Hydrogen: +42% conversion, 1.1s mobile LCP and a scalable campaign system.",
  },
  {
    slug: "saffron-house",
    name: "Saffron House",
    client: "Saffron House",
    category: "Web",
    tags: ["Hospitality", "Local SEO", "Reservations UX"],
    year: "2025",
    duration: "6 weeks",
    cover: "/images/abstract-5.jpg",
    coverAlt:
      "Golden particle helix glowing against a dark backdrop — artwork inspired by saffron threads for Saffron House",
    tagline: "A modern Indian kitchen with a website as warm as the dining room.",
    excerpt:
      "A cinematic restaurant site with a sensory art direction, one-tap reservations and local SEO that filled the second outlet before it opened.",
    overview: [
      "Saffron House is a modern Indian kitchen in Kannur known for its wood-fired small plates and slow-braised curries. Their online presence was a PDF menu and a phone number — while competitors were taking bookings through three different apps.",
      "We designed and built a site that captures the warmth of the dining room: deep plum and amber tones, a golden saffron-thread motif and a reservation flow that takes fewer than ten seconds on a phone. Then we made sure people in Kannur could actually find it.",
    ],
    challenge:
      "Bookings arrived through phone calls and Instagram DMs, often during service. The team had no way to promote the second outlet, and Google had almost nothing to show people searching for a special-occasion dinner.",
    challengePoints: [
      "No structured menu, location or reservation data for search engines.",
      "71% of visitors arriving on mobile, many on slow connections.",
      "Private dining and chef's table enquiries were handled ad hoc in DMs.",
    ],
    approach: [
      {
        title: "Art-direct the appetite",
        body: "We built the visual language around the glow of saffron: a golden particle helix on ink, plum-magenta gradients for private dining, and generous typography that lets dishes and room photography breathe.",
      },
      {
        title: "Remove every step to a table",
        body: "One clear 'Reserve a table' action, a compact booking widget with outlet and party size, and a pre-filled WhatsApp fallback for guests who prefer to chat.",
      },
      {
        title: "Own local search",
        body: "Structured data for Restaurant, menu and outlets, location landing pages for both branches, and a faster, cleaner Google Business profile. Content answers the questions diners actually search.",
      },
      {
        title: "Give the floor team control",
        body: "Seasonal menus, specials and event nights are edited in a friendly CMS. No ticket to the developer for a new dessert.",
      },
    ],
    outcome:
      "Online reservations doubled within the first three months and the site now takes the majority of bookings outside service hours. The second outlet opened with a full opening weekend, driven largely by organic search.",
    metrics: [
      { value: "2.1×", label: "Online reservations" },
      { value: "0.9s", label: "Mobile load time" },
      { value: "+64%", label: "Organic local traffic" },
    ],
    services: [
      "Web Design",
      "Web Development",
      "Reservation UX",
      "Local SEO & Structured Data",
      "Content Art Direction",
    ],
    stack: ["Next.js", "TypeScript", "Sanity CMS", "Resend", "Vercel", "Schema.org"],
    gallery: [
      {
        src: "/images/abstract-5.jpg",
        alt: "A glowing golden particle helix spiralling upward against a dark background",
        caption: "The saffron-thread motif: a golden particle helix that anchors the brand across web and print.",
      },
      {
        src: "/images/abstract-4.jpg",
        alt: "Deep plum and magenta abstract gradient with a soft glowing centre",
        caption: "Plum and magenta gradients echo the low light of the private dining room.",
      },
      {
        src: "/images/product-2.jpg",
        alt: "A laptop on a reflective table showing an analytics dashboard with charts and visitor numbers",
        caption: "The reporting view we set up for the owners: covers, booking sources and busy nights at a glance.",
      },
    ],
    quote: {
      text: "The site feels like walking into the dining room. Guests arrive already knowing what they want to order — and our phone stops ringing during dinner service.",
      author: "Sneha Rao",
      role: "Co-founder, Saffron House",
    },
    accent: "#F59E0B",
    seoTitle: "Saffron House case study — restaurant website & local SEO",
    seoDescription:
      "How Northline Studio designed a cinematic restaurant site for Saffron House with 10-second reservations, local SEO and 2.1× more online bookings.",
  },
  {
    slug: "bizpilot",
    name: "BizPilot",
    client: "BizPilot",
    category: "SaaS",
    tags: ["Product Strategy", "UX Design", "Design System"],
    year: "2026",
    duration: "8 weeks",
    cover: "/images/product-2.jpg",
    coverAlt:
      "A laptop displaying a teal-and-navy analytics dashboard with charts and KPI cards",
    tagline: "Turning a powerful dashboard into a product teams actually adopt.",
    excerpt:
      "A first-run experience, data-visualisation language and design system that helped BizPilot cut time-to-insight by a third.",
    overview: [
      "BizPilot helps small and mid-sized distributors see stock, cash flow and sales in one place. The product was powerful — but new customers landed on a dense dashboard with 40+ widgets and no clear first step.",
      "We joined the founding team for eight weeks to rethink onboarding from the ground up, establish a calm visual language for data and leave behind a documented design system their growing product team could build on.",
    ],
    challenge:
      "Trial accounts were being created every day, but too few reached the 'aha' moment. Support tickets clustered around the same question: 'Where do I start?' Meanwhile, three different UI kits had crept into the codebase.",
    challengePoints: [
      "41% of new trials never completed the nine-step setup wizard.",
      "Median time to first useful report was 11 minutes.",
      "Inconsistent components and chart styles across web and mobile.",
    ],
    approach: [
      {
        title: "Define the first value moment",
        body: "We interviewed 14 customers and mapped every path to the first useful insight. The answer was simple: connect one data source, then see one live cash-flow chart — not five.",
      },
      {
        title: "Redesign onboarding around one question",
        body: "A guided three-step setup with real sample data, plain-language explanations and progress that survives a refresh. Every later feature is introduced in context, when it becomes useful.",
      },
      {
        title: "A calm language for numbers",
        body: "A compact chart library, a clear hierarchy for KPI cards and status colours that pass contrast checks. Dashboards now answer 'what changed and why?' before showing every metric.",
      },
      {
        title: "Ship a system, not a mockup",
        body: "Tokens, 48 accessible components and usage guidelines in Storybook. Engineers paired with our designer for two sprints so the system shipped in the real product, not just in Figma.",
      },
    ],
    outcome:
      "Activation within 60 days rose 27%, time to first insight dropped by a third, and NPS climbed from 38 to 61. The design system now underpins every new feature the BizPilot team ships.",
    metrics: [
      { value: "+27%", label: "Trial activation" },
      { value: "−34%", label: "Time to first insight" },
      { value: "38→61", label: "Net Promoter Score" },
    ],
    services: [
      "Product Strategy",
      "UX Research",
      "UI/UX Design",
      "Design System & Data Viz",
      "Front-end Consultancy",
    ],
    stack: ["Figma", "React", "TypeScript", "Storybook", "Recharts", "PostHog"],
    gallery: [
      {
        src: "/images/product-2.jpg",
        alt: "A laptop showing a navy sidebar, KPI cards and teal area charts in a business analytics dashboard",
        caption: "The redesigned analytics home: three headline questions above the fold, detail on demand.",
      },
      {
        src: "/images/product-3.jpg",
        alt: "A tablet screen with bright cyan histograms and pink line graphs on a dark background",
        caption: "Data-visualisation explorations: testing chart density, colour and legibility on dark surfaces.",
      },
      {
        src: "/images/abstract-7.jpg",
        alt: "A desktop monitor showing colour guides, typography scales and component styles in a design file",
        caption: "The design system documentation open on the studio monitor: colour, type and component foundations.",
      },
      {
        src: "/images/product-1.jpg",
        alt: "Hands sketching a user-flow diagram on paper with a marker",
        caption: "Mapping the new three-step setup flow during a working session with the BizPilot founders.",
      },
    ],
    quote: {
      text: "Northline brought the discipline we were missing. They turned a hundred features into a product our customers can understand in five minutes.",
      author: "Rohan Kapoor",
      role: "Co-founder & CEO, BizPilot",
    },
    accent: "#14B8A6",
    seoTitle: "BizPilot case study — SaaS onboarding & design system",
    seoDescription:
      "How Northline Studio redesigned BizPilot's onboarding and analytics experience: +27% activation, 34% faster time-to-insight and a 48-component design system.",
  },
  {
    slug: "aurora-finance",
    name: "Aurora Finance",
    client: "Aurora Finance",
    category: "Brand",
    tags: ["Brand Strategy", "Identity", "Product UI"],
    year: "2025",
    duration: "12 weeks",
    cover: "/images/abstract-2.jpg",
    coverAlt:
      "Flowing ribbons of electric blue and cyan light sweeping across a deep blue background",
    tagline: "A fintech brand that feels like momentum, not a bank.",
    excerpt:
      "Naming, identity, motion language and the first app screens for a neobank built for freelancers — trusted enough for money, bold enough to remember.",
    overview: [
      "Aurora Finance set out to build a bank for India's 15 million freelancers: income that arrives in waves, taxes that surprise you, and banking apps that feel like they were designed for someone else.",
      "Before a single regulatory approval landed, the founders needed a brand that could win a waitlist, reassure partners and give their product team a head start. We built the story, identity, motion system and launch app screens in twelve weeks.",
    ],
    challenge:
      "Fintech branding tends to oscillate between sterile blue banks and playful cards that feel risky with real money. Aurora needed both trust and energy — and a product language that would hold up across onboarding, payments and tax tools.",
    challengePoints: [
      "No name equity, visual identity or product design language.",
      "Six investor and partner audiences to convince before launch.",
      "A lean team that needed reusable tokens and components from day one.",
    ],
    approach: [
      {
        title: "Position around momentum",
        body: "Strategy workshops landed on a clear promise: banking that moves at your pace. Aurora is for people whose income flows in projects and seasons — so the brand would be built around light and movement.",
      },
      {
        title: "An aurora you can own",
        body: "A flowing ribbon monogram drawn from light trails, paired with Midnight Ink, Electric Blue and a single Signal Lime accent. Confident, dark-first and instantly recognisable at app-icon size.",
      },
      {
        title: "Motion as a brand asset",
        body: "Ribbons of blue and cyan flow through transitions, loading states and card art. We documented timing curves and exported Rive animations so product and marketing teams could stay consistent.",
      },
      {
        title: "From identity to interface",
        body: "We designed the onboarding, account overview and tax-pot flows, then packaged everything as tokens and components in a design system the React Native team could implement immediately.",
      },
    ],
    outcome:
      "Aurora's waitlist passed 120,000 sign-ups in its first eight weeks and the launch app opened to a 4.8-star rating. The brand system now stretches from app icons to airport hoardings without losing its thread.",
    metrics: [
      { value: "120k", label: "Waitlist sign-ups" },
      { value: "4.8★", label: "App Store rating" },
      { value: "31%", label: "Faster onboarding" },
    ],
    services: [
      "Brand Strategy",
      "Visual Identity",
      "Motion & Art Direction",
      "Product UI Design",
      "Design System",
    ],
    stack: ["Figma", "Rive", "Style Dictionary", "React Native", "Framer"],
    gallery: [
      {
        src: "/images/abstract-2.jpg",
        alt: "Layered ribbons of bright blue and cyan light flowing like silk across the frame",
        caption: "The Aurora ribbon: light trails in electric blue and cyan, reused in app transitions and card art.",
      },
      {
        src: "/images/abstract-4.jpg",
        alt: "Dark indigo abstract scene with a glowing magenta and violet wave",
        caption: "An early dark-first mood study exploring glow and depth for the app's night mode.",
      },
      {
        src: "/images/product-1.jpg",
        alt: "A person sketching boxes and arrows for a user flow on white paper",
        caption: "Sketching the first-run flow: from sign-up to a funded account in under four minutes.",
      },
      {
        src: "/images/abstract-7.jpg",
        alt: "A monitor showing colour swatches, text styles and component previews in a design tool",
        caption: "Identity foundations translated into tokens, type styles and components for the product team.",
      },
    ],
    quote: {
      text: "They gave us a brand that investors remembered after one slide. Six months on, it still feels like us — only sharper.",
      author: "Ananya Iyer",
      role: "Founder, Aurora Finance",
    },
    accent: "#2563EB",
    seoTitle: "Aurora Finance case study — fintech brand identity",
    seoDescription:
      "How Northline Studio built Aurora Finance's brand strategy, identity, motion system and product UI — 120k waitlist sign-ups in eight weeks.",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
