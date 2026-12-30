import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Hero from "@/components/home/Hero";
import LogoMarquee from "@/components/home/LogoMarquee";
import ServicesBento from "@/components/home/ServicesBento";
import WorkShowcase from "@/components/home/WorkShowcase";
import StatsBand from "@/components/home/StatsBand";
import ProcessTimeline from "@/components/home/ProcessTimeline";
import TestimonialSlider from "@/components/home/TestimonialSlider";
import TechStrip from "@/components/home/TechStrip";
import FaqAccordion from "@/components/home/FaqAccordion";
import CtaBand from "@/components/home/CtaBand";
import Reveal from "@/components/site/Reveal";
import { FAQS, SITE } from "@/data/site";

export const metadata: Metadata = {
  title: { absolute: "Northline Studio — Digital Product & Web Development Agency" },
  description:
    "Northline Studio is a Kannur-based digital product agency designing and building high-performing websites, e-commerce stores, SaaS products and brands for ambitious companies worldwide. 68+ projects shipped, 4.9/5 client rating.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />

      <div className="band band-light rounded-top">
        <LogoMarquee />
        <ServicesBento />
        <WorkShowcase />
      </div>

      <div className="band band-ink rounded-top band-overlap">
        <StatsBand />
        <ProcessTimeline />
      </div>

      <div className="band band-light rounded-top">
        <section className="section testimonials-section" aria-labelledby="testimonials-title">
          <div className="container">
            <div className="row align-items-end gy-4 section-head">
              <div className="col-12 col-lg-7">
                <Reveal>
                  <p className="eyebrow">
                    <span className="eyebrow-num">05</span> Client stories
                  </p>
                  <h2 id="testimonials-title" className="display-title">
                    Clients stay for the work.
                    <br />
                    <span className="ink-highlight">And the way it feels.</span>
                  </h2>
                </Reveal>
              </div>
              <div className="col-12 col-lg-5">
                <Reveal delay={0.1}>
                  <p className="section-lead">
                    94% of our clients come back or send a friend. Here&apos;s what a few of them
                    say when we&apos;re not in the room.
                  </p>
                </Reveal>
              </div>
            </div>
            <Reveal>
              <TestimonialSlider />
            </Reveal>
          </div>
        </section>

        <TechStrip />

        <section className="section faq-section" id="faq" aria-labelledby="faq-title">
          <div className="container">
            <div className="row gy-5">
              <div className="col-12 col-lg-4">
                <Reveal>
                  <p className="eyebrow">
                    <span className="eyebrow-num">07</span> Good to know
                  </p>
                  <h2 id="faq-title" className="display-title">
                    Questions,
                    <br />
                    <span className="ink-highlight">answered.</span>
                  </h2>
                  <p className="section-lead">
                    Budgets, timelines, working together remotely — the things founders usually
                    ask on our first call.
                  </p>
                  <Link href="/contact" className="text-link">
                    Ask us something else <ArrowUpRight size={17} aria-hidden="true" />
                  </Link>
                  <div className="faq-card">
                    <p className="faq-card-label">Prefer a human?</p>
                    <p>
                      Email{" "}
                      <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or book a 30-minute
                      discovery call. We reply {SITE.responseTime.toLowerCase()}.
                    </p>
                  </div>
                </Reveal>
              </div>
              <div className="col-12 col-lg-8">
                <Reveal delay={0.1}>
                  <FaqAccordion items={FAQS} idPrefix="home-faq" />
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
