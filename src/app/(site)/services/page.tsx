import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Clock3,
  Code2,
  Compass,
  Gauge,
  Palette,
  PenTool,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import Reveal from "@/components/site/Reveal";
import MagneticLink from "@/components/site/MagneticLink";
import CtaBand from "@/components/home/CtaBand";
import FaqAccordion from "@/components/home/FaqAccordion";
import TechStrip from "@/components/home/TechStrip";
import { ENGAGEMENT_MODELS, FAQS, PACKAGES, SERVICES } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web design, Next.js development, e-commerce, brand identity, SEO & performance and product strategy. Explore deliverables, timelines, starting prices, engagement models and packages from Northline Studio.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services — Northline Studio",
    description:
      "Design, development, e-commerce, branding, SEO and product strategy under one roof. Clear deliverables, honest timelines and fixed-scope packages from ₹85,000.",
    url: "/services",
    images: ["/images/abstract-7.jpg"],
  },
};

const SERVICE_ICONS = {
  "web-design": Palette,
  "web-development": Code2,
  "e-commerce": ShoppingBag,
  "brand-identity": PenTool,
  "seo-performance": Gauge,
  "product-strategy": Compass,
} as const;

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="services-title">
        <div className="hero-bg" aria-hidden="true">
          <span className="hero-grid" />
          <span className="hero-glow hero-glow-blue" />
          <span className="hero-glow hero-glow-lime" />
        </div>
        <div className="container page-hero-inner">
          <div className="row align-items-center gy-5 gx-lg-5">
            <div className="col-12 col-lg-7">
              <p className="eyebrow-pill">
                <span className="pulse-dot" aria-hidden="true" /> Services · Strategy → Design → Build → Grow
              </p>
              <h1 id="services-title" className="page-title">
                Design, build and grow — <span className="page-title-accent">under one roof.</span>
              </h1>
              <p className="page-sub">
                Six connected services, one senior team. Whether you need a site that finally does
                your brand justice or a product partner for the next stage, we scope the work
                clearly and own the outcome.
              </p>
              <div className="page-hero-actions">
                <MagneticLink href="/contact" className="btn-nl btn-nl-lime btn-nl-lg">
                  Get a project quote
                  <ArrowUpRight size={19} strokeWidth={2.3} aria-hidden="true" />
                </MagneticLink>
                <Link href="/work" className="btn-nl btn-nl-ghost btn-nl-lg">
                  <span className="magnetic-inner">
                    See the results <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </Link>
              </div>
              <div className="page-hero-pills">
                <span className="info-pill info-pill-lime">Projects from ₹85,000</span>
                <span className="info-pill">Fixed scope &amp; price</span>
                <span className="info-pill">2–10 week timelines</span>
              </div>
            </div>
            <div className="col-12 col-lg-5">
              <Reveal delay={0.15}>
                <div className="page-hero-media page-hero-media-tall">
                  <Image
                    src="/images/abstract-7.jpg"
                    alt="A designer's monitor displaying colour swatches, typography scales and widget templates for a design system"
                    fill
                    priority
                    sizes="(max-width: 991px) 92vw, 38vw"
                  />
                  <div className="page-hero-media-caption">
                    <span>Every deliverable documented, every handover recorded.</span>
                    <strong>Built to be owned</strong>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <div className="band band-light rounded-top">
        <section className="section services-list-section" aria-labelledby="services-detail-title">
          <div className="container">
            <div className="row align-items-end gy-3 section-head">
              <div className="col-12 col-lg-8">
                <Reveal>
                  <p className="eyebrow">
                    <span className="eyebrow-num">01</span> What we do
                  </p>
                  <h2 id="services-detail-title" className="display-title">
                    Six services. One standard of <span className="ink-highlight">craft.</span>
                  </h2>
                </Reveal>
              </div>
              <div className="col-12 col-lg-4">
                <Reveal delay={0.1}>
                  <p className="section-lead mb-0">
                    Mix and match what you need — most projects combine two or three. Prices are
                    starting points and exclude 18% GST.
                  </p>
                </Reveal>
              </div>
            </div>

            {SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.slug as keyof typeof SERVICE_ICONS];
              return (
                <article className="service-detail" id={service.slug} key={service.slug}>
                  <div className="row gy-4 gx-lg-5">
                    <div className="col-12 col-lg-4">
                      <Reveal>
                        <div className="service-detail-aside">
                          <div className="service-detail-kicker">
                            <span className="service-detail-icon">
                              <Icon size={24} strokeWidth={2} aria-hidden="true" />
                            </span>
                            <span className="service-detail-num">SERVICE / {service.number}</span>
                          </div>
                          <h2>{service.title}</h2>
                          <p className="service-detail-summary">{service.summary}</p>
                          <div className="service-facts">
                            <div className="service-fact">
                              <span className="service-fact-label">Starting from</span>
                              <span className="service-fact-value">{service.startingPrice}</span>
                            </div>
                            <div className="service-fact">
                              <span className="service-fact-label">Typical timeline</span>
                              <span className="service-fact-value">{service.timeline}</span>
                            </div>
                          </div>
                          <p className="service-bestfor">
                            <strong>Best for:</strong> {service.bestFor}
                          </p>
                        </div>
                      </Reveal>
                    </div>

                    <div className="col-12 col-lg-8">
                      <Reveal delay={0.1}>
                        <div className="service-detail-main">
                          {service.description.map((paragraph) => (
                            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                          ))}

                          <div className="deliverables">
                            <h3 className="deliverables-title">What you get</h3>
                            <ul role="list">
                              {service.deliverables.map((item) => (
                                <li key={item}>
                                  <Check size={17} strokeWidth={2.6} aria-hidden="true" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="service-detail-cta">
                            <Link href="/contact" className="text-link">
                              Discuss a {service.title.toLowerCase()} project{" "}
                              <ArrowUpRight size={17} aria-hidden="true" />
                            </Link>
                          </div>
                        </div>
                      </Reveal>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="section engagement-section" aria-labelledby="engagement-title">
          <div className="container">
            <div className="row align-items-end gy-3 section-head">
              <div className="col-12 col-lg-7">
                <Reveal>
                  <p className="eyebrow">
                    <span className="eyebrow-num">02</span> Engagement models
                  </p>
                  <h2 id="engagement-title" className="display-title">
                    Three ways to <span className="ink-highlight">work together.</span>
                  </h2>
                </Reveal>
              </div>
              <div className="col-12 col-lg-5">
                <Reveal delay={0.1}>
                  <p className="section-lead mb-0">
                    Start with a fixed-scope sprint, or keep us close as an ongoing design and
                    engineering partner. We&apos;ll recommend the right fit on our first call.
                  </p>
                </Reveal>
              </div>
            </div>

            <div className="row g-3 g-lg-4">
              {ENGAGEMENT_MODELS.map((model, index) => (
                <div className="col-12 col-lg-4" key={model.name}>
                  <Reveal delay={index * 0.08} className="h-100">
                    <article className={`model-card ${model.featured ? "model-card-featured" : ""}`}>
                      <p className="model-kicker">{model.kicker}</p>
                      <h3 className="model-name">{model.name}</h3>
                      <p className="model-price">{model.price}</p>
                      <p className="model-duration">{model.duration}</p>
                      <p className="model-desc">{model.description}</p>
                      <ul className="model-points" role="list">
                        {model.points.map((point) => (
                          <li key={point}>
                            <Check size={16} strokeWidth={2.6} aria-hidden="true" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                      <Link
                        href="/contact"
                        className={`btn-nl ${model.featured ? "btn-nl-lime" : "btn-nl-outline"}`}
                      >
                        <span className="magnetic-inner">
                          Start a conversation <ArrowUpRight size={16} aria-hidden="true" />
                        </span>
                      </Link>
                    </article>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <div className="band band-ink rounded-top band-overlap">
        <section className="section pricing-section" aria-labelledby="pricing-title">
          <div className="container">
            <div className="row align-items-end gy-3 section-head">
              <div className="col-12 col-lg-7">
                <Reveal>
                  <p className="eyebrow eyebrow-on-dark">
                    <span className="eyebrow-num">03</span> Pricing packages
                  </p>
                  <h2 id="pricing-title" className="display-title display-title-on-dark">
                    Simple packages.
                    <br />
                    <span className="lime-highlight">No surprise invoices.</span>
                  </h2>
                </Reveal>
              </div>
              <div className="col-12 col-lg-5">
                <Reveal delay={0.1}>
                  <p className="pricing-head-note">
                    Every package is scoped in writing before we start: deliverables, timeline,
                    revision rounds and what happens after launch. Need something in between? We&apos;ll
                    tailor a hybrid.
                  </p>
                </Reveal>
              </div>
            </div>

            <div className="row g-3 g-lg-4 align-items-stretch">
              {PACKAGES.map((pkg, index) => (
                <div className="col-12 col-lg-4" key={pkg.name}>
                  <Reveal delay={index * 0.08} className="h-100">
                    <article className={`package-card ${pkg.featured ? "package-card-featured" : ""}`}>
                      <div className="package-top">
                        <h3 className="package-name">{pkg.name}</h3>
                        {pkg.featured && (
                          <span className="package-badge">
                            <Sparkles size={12} aria-hidden="true" style={{ marginRight: 4 }} /> Most chosen
                          </span>
                        )}
                      </div>
                      <p className="package-tagline">{pkg.tagline}</p>
                      <p className="package-price">{pkg.price}</p>
                      <p className="package-price-note">{pkg.priceNote}</p>
                      <span className="package-timeline">
                        <Clock3 size={13} aria-hidden="true" /> {pkg.timeline}
                      </span>
                      <ul className="package-features" role="list">
                        {pkg.features.map((feature) => (
                          <li key={feature}>
                            <Check size={16} strokeWidth={2.6} aria-hidden="true" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Link
                        href="/contact"
                        className={`btn-nl ${pkg.featured ? "btn-nl-ink" : "btn-nl-lime"}`}
                      >
                        <span className="magnetic-inner">
                          {pkg.cta} <ArrowUpRight size={16} aria-hidden="true" />
                        </span>
                      </Link>
                    </article>
                  </Reveal>
                </div>
              ))}
            </div>
            <p className="pricing-footnote">
              All prices in INR, exclusive of 18% GST. 50% to reserve your slot, 50% at launch.
              Payment plans available for Scale engagements.
            </p>
          </div>
        </section>
      </div>

      <div className="band band-light rounded-top">
        <TechStrip />

        <section className="section faq-section" id="faq" aria-labelledby="services-faq-title">
          <div className="container">
            <div className="row gy-5">
              <div className="col-12 col-lg-4">
                <Reveal>
                  <p className="eyebrow">
                    <span className="eyebrow-num">04</span> Good to know
                  </p>
                  <h2 id="services-faq-title" className="display-title">
                    Before you <span className="ink-highlight">ask.</span>
                  </h2>
                  <p className="section-lead">
                    A few practical answers about budgets, timelines and how we work. Anything
                    else, just ask — we reply within one business day.
                  </p>
                  <Link href="/contact" className="text-link">
                    Ask us a question <ArrowUpRight size={17} aria-hidden="true" />
                  </Link>
                </Reveal>
              </div>
              <div className="col-12 col-lg-8">
                <Reveal delay={0.1}>
                  <FaqAccordion items={FAQS} idPrefix="services-faq" />
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="band rounded-top band-overlap">
        <CtaBand />
      </div>
    </>
  );
}
