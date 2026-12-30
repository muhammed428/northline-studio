import type { Enquiry } from "@/lib/types";

/**
 * Demo enquiry data. These records are loaded into the in-memory store on
 * first access and reset whenever the server process (or a serverless
 * function instance) cold-starts.
 */
function hoursAgo(hours: number): string {
  return new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();
}

function daysAgo(days: number): string {
  return hoursAgo(days * 24);
}

export function createSeedEnquiries(): Enquiry[] {
  return [
    {
      id: "seed-nl-1042",
      reference: "NL-1042",
      name: "Priya Menon",
      email: "priya@kestrelfoods.in",
      company: "Kestrel Foods",
      phone: "+91 98470 22118",
      service: "E-commerce",
      budget: "₹3L – ₹8L",
      message:
        "We are relaunching our D2C spice range and want a headless Shopify store that feels as considered as our packaging. Current site converts poorly on mobile and takes 6+ seconds to load. Can you help with design, build and migration before our March campaign?",
      status: "New",
      notes: "",
      createdAt: hoursAgo(2),
      updatedAt: hoursAgo(2),
    },
    {
      id: "seed-nl-1041",
      reference: "NL-1041",
      name: "Rohan Kapoor",
      email: "rohan@bizpilot.io",
      company: "BizPilot",
      phone: "+91 99870 44120",
      service: "Product Strategy",
      budget: "₹8L+",
      message:
        "BizPilot's onboarding is leaking activated accounts. We have a strong sales team but the product tour is dated. Looking for a partner to rethink the first-run experience and build a scalable design system across our web app.",
      status: "Qualified",
      notes:
        "Discovery call done on Monday. Team loved the dashboard audit. Phase 2 proposal due Friday — include design system retainer and 2 sprints of onboarding work.",
      createdAt: daysAgo(1),
      updatedAt: hoursAgo(5),
    },
    {
      id: "seed-nl-1040",
      reference: "NL-1040",
      name: "Ananya Iyer",
      email: "ananya@aurorafinance.co",
      company: "Aurora Finance",
      phone: "+91 90040 77321",
      service: "Brand Identity",
      budget: "₹3L – ₹8L",
      message:
        "Aurora is a new neobank for freelancers and we need an identity that feels trustworthy but not like every other fintech. Scope would cover brand strategy, visual identity, and art direction for the app launch.",
      status: "Contacted",
      notes:
        "Shared brand sprint deck and two mood routes. Waiting on founder feedback about the dark aurora direction versus the warmer palette.",
      createdAt: daysAgo(2),
      updatedAt: daysAgo(1),
    },
    {
      id: "seed-nl-1039",
      reference: "NL-1039",
      name: "David Fernandes",
      email: "david@vantorahome.com",
      company: "Vantora Home",
      phone: "+91 98460 11054",
      service: "Web Design",
      budget: "₹1L – ₹3L",
      message:
        "We need a crisp marketing website for our modular furniture line launching in Bengaluru. Roughly 8 pages, a lookbook and dealer enquiry form. Timeline is flexible if the work is right.",
      status: "Closed",
      notes:
        "Launch slipped to next quarter due to warehouse expansion. Reconnect in March; David asked us to send a lightweight project brief template.",
      createdAt: daysAgo(5),
      updatedAt: daysAgo(3),
    },
    {
      id: "seed-nl-1038",
      reference: "NL-1038",
      name: "Sneha Rao",
      email: "sneha@saffronhouse.in",
      company: "Saffron House",
      phone: "+91 95670 88431",
      service: "SEO & Performance",
      budget: "Under ₹1L",
      message:
        "Our restaurant site ranks for the brand name but not for 'best fine dining in Kannur'. We are opening a second outlet and want local SEO, faster mobile pages and structured data for menus and reservations.",
      status: "New",
      notes: "",
      createdAt: hoursAgo(6),
      updatedAt: hoursAgo(6),
    },
  ];
}
