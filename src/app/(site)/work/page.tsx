import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/site/Reveal";
import WorkGrid from "@/components/work/WorkGrid";
import CtaBand from "@/components/home/CtaBand";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies from Northline Studio: Nexora's headless Shopify store, BizPilot's SaaS onboarding, Saffron House's restaurant website and Aurora Finance's fintech brand. Filter by Web, E-commerce, SaaS and Brand.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "Selected work — Northline Studio",
    description:
      "Four recent partnerships in e-commerce, hospitality, SaaS and fintech — with the strategy, craft and numbers behind each one.",
    url: "/work",
    images: ["/images/abstract-1.jpg"],
  },
};

const HERO_COVERS = ["nexora", "bizpilot", "saffron-house"];

export default function WorkPage() {
  const heroProjects = HERO_COVERS.map((slug) => projects.find((project) => project.slug === slug)).filter(
    (project): project is (typeof projects)[number] => Boolean(project),
  );

  return (
    <>
      <section className="page-hero" aria-labelledby="work-page-title">
        <div className="hero-bg" aria-hidden="true">
          <span className="hero-grid" />
          <span className="hero-glow hero-glow-blue" />
          <span className="hero-glow hero-glow-lime" />
        </div>
        <div className="container page-hero-inner">
          <div className="row align-items-center gy-5 gx-lg-5">
            <div className="col-12 col-lg-7">
              <p className="eyebrow-pill">
                <span className="pulse-dot" aria-hidden="true" /> Selected work · 2025 — 2026
              </p>
              <h1 id="work-page-title" className="page-title">
                Proof, not <span className="page-title-accent">promises.</span>
              </h1>
              <p className="page-sub">
                Four recent partnerships across e-commerce, hospitality, SaaS and fintech. Every
                project below started with a business problem — and ended with a number worth
                talking about.
              </p>
              <div className="page-hero-pills">
                <span className="info-pill info-pill-lime">68+ launches since 2019</span>
                <span className="info-pill">4.9/5 client rating</span>
                <span className="info-pill">94% return or refer</span>
              </div>
            </div>
            <div className="col-12 col-lg-5">
              <Reveal delay={0.15}>
                <div className="work-hero-stack" aria-hidden="true">
                  {heroProjects.map((project, index) => (
                    <div className={`work-hero-card work-hero-card-${index}`} key={project.slug}>
                      <Image src={project.cover} alt="" fill sizes="220px" />
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <div className="band band-light rounded-top">
        <section className="section work-page-section" aria-labelledby="work-grid-title">
          <div className="container">
            <Reveal>
              <h2 id="work-grid-title" className="visually-hidden">
                Case studies
              </h2>
              <WorkGrid />
            </Reveal>
          </div>
        </section>
      </div>

      <div className="band rounded-top band-overlap">
        <CtaBand />
      </div>
    </>
  );
}
