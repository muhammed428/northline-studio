import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Compass,
  Gauge,
  Palette,
  PenTool,
  ShoppingBag,
} from "lucide-react";
import Reveal from "@/components/site/Reveal";
import { SERVICES } from "@/data/site";

const ICONS = {
  "web-design": Palette,
  "web-development": Code2,
  "e-commerce": ShoppingBag,
  "brand-identity": PenTool,
  "seo-performance": Gauge,
  "product-strategy": Compass,
} as const;

const CARD_STYLES: Record<string, string> = {
  "web-design": "bento-card bento-ink bento-feature",
  "brand-identity": "bento-card bento-lime",
  "web-development": "bento-card bento-blue",
  "e-commerce": "bento-card bento-paper",
  "seo-performance": "bento-card bento-paper",
  "product-strategy": "bento-card bento-paper",
};

const ORDER = [
  "web-design",
  "brand-identity",
  "web-development",
  "e-commerce",
  "seo-performance",
  "product-strategy",
];

const COL_CLASSES: Record<string, string> = {
  "web-design": "col-12 col-lg-7",
  "brand-identity": "col-12 col-lg-5",
  "web-development": "col-12 col-md-6 col-lg-4",
  "e-commerce": "col-12 col-md-6 col-lg-4",
  "seo-performance": "col-12 col-md-6 col-lg-4",
  "product-strategy": "col-12 col-md-6 col-lg-4",
};

export default function ServicesBento() {
  return (
    <section className="section services-section" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="row align-items-end gy-4 section-head">
          <div className="col-12 col-lg-8">
            <Reveal>
              <p className="eyebrow">
                <span className="eyebrow-num">01</span> What we do
              </p>
              <h2 id="services-title" className="display-title">
                Everything a modern brand needs to show up — and <span className="ink-highlight">stand out.</span>
              </h2>
            </Reveal>
          </div>
          <div className="col-12 col-lg-4">
            <Reveal delay={0.1}>
              <p className="section-lead">
                Strategy, design and engineering under one roof. No hand-offs, no bloated account
                layers — just a small senior team accountable for the outcome.
              </p>
              <Link href="/services" className="text-link">
                Explore all services <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>

        <div className="row g-3 g-lg-4 bento-grid">
          {ORDER.map((slug, index) => {
            const service = SERVICES.find((entry) => entry.slug === slug);
            if (!service) return null;
            const Icon = ICONS[slug as keyof typeof ICONS];
            return (
              <div className={COL_CLASSES[slug]} key={slug}>
                <Reveal delay={(index % 3) * 0.08} className="h-100">
                  <Link href={`/services#${slug}`} className={CARD_STYLES[slug]}>
                    <div className="bento-top">
                      <span className="bento-icon">
                        <Icon size={24} strokeWidth={2} aria-hidden="true" />
                      </span>
                      <span className="bento-number">{service.number}</span>
                    </div>

                    <div className="bento-body">
                      <h3 className="bento-title">{service.title}</h3>
                      <p className="bento-text">{service.short}</p>
                    </div>

                    <div className="bento-foot">
                      <span className="bento-meta">From {service.startingPrice}</span>
                      <span className="bento-arrow" aria-hidden="true">
                        <ArrowUpRight size={20} strokeWidth={2.2} />
                      </span>
                    </div>

                    {slug === "web-design" && (
                      <div className="bento-art" aria-hidden="true">
                        <div className="bento-art-window">
                          <span className="bento-art-dot" />
                          <span className="bento-art-dot" />
                          <span className="bento-art-dot" />
                          <div className="bento-art-hero" />
                          <div className="bento-art-lines">
                            <span />
                            <span />
                            <span />
                          </div>
                        </div>
                        <div className="bento-art-chip">Award-worthy, by default</div>
                      </div>
                    )}

                    {slug === "brand-identity" && (
                      <span className="bento-star" aria-hidden="true">
                        ✦
                      </span>
                    )}
                  </Link>
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
