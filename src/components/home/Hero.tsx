"use client";

import Image from "next/image";
import { motion, type Variants } from "motion/react";
import { ArrowDownRight, ArrowUpRight, Gauge, Star, TrendingUp, Zap } from "lucide-react";
import MagneticLink from "@/components/site/MagneticLink";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

const visual: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.95, delay: 0.28, ease: EASE },
  },
};

const TRUST_AVATARS = [
  { initials: "PM", tint: "#8B5CF6" },
  { initials: "RK", tint: "#14B8A6" },
  { initials: "SR", tint: "#F59E0B" },
  { initials: "AI", tint: "#2563EB" },
];

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        <span className="hero-grid" />
        <span className="hero-glow hero-glow-blue" />
        <span className="hero-glow hero-glow-lime" />
      </div>

      <div className="container hero-container">
        <div className="row align-items-center gy-5 gx-lg-5">
          <motion.div
            className="col-12 col-lg-7"
            variants={container}
            initial="hidden"
            animate="show"
          >
            <motion.p className="eyebrow-pill hero-pill" variants={item}>
              <span className="pulse-dot" aria-hidden="true" />
              Independent digital studio
              <span className="pill-sep" aria-hidden="true">
                ·
              </span>
              <span className="pill-muted">Kannur → Worldwide</span>
            </motion.p>

            <motion.h1 id="hero-title" className="hero-title" variants={item}>
              <span className="hero-line">We design &amp; build</span>
              <span className="hero-line">digital products</span>
              <span className="hero-line">
                that <span className="hero-accent">move business</span>
              </span>
              <span className="hero-line">forward.</span>
            </motion.h1>

            <motion.p className="hero-sub" variants={item}>
              Northline is a senior studio in Kannur, Kerala. We partner with ambitious founders
              and teams to design, build and grow websites, stores and products people love to
              use — and competitors can&apos;t ignore.
            </motion.p>

            <motion.div className="hero-ctas" variants={item}>
              <MagneticLink href="/contact" className="btn-nl btn-nl-lime btn-nl-lg">
                Start a project
                <ArrowUpRight size={19} strokeWidth={2.4} aria-hidden="true" />
              </MagneticLink>
              <MagneticLink href="/work" className="btn-nl btn-nl-ghost btn-nl-lg">
                Explore our work
                <ArrowDownRight size={19} strokeWidth={2.2} aria-hidden="true" />
              </MagneticLink>
            </motion.div>

            <motion.div className="hero-trust" variants={item}>
              <div className="avatar-stack" aria-hidden="true">
                {TRUST_AVATARS.map((avatar) => (
                  <span
                    key={avatar.initials}
                    className="avatar-chip"
                    style={{ backgroundColor: avatar.tint }}
                  >
                    {avatar.initials}
                  </span>
                ))}
              </div>
              <div>
                <div className="hero-stars" aria-label="Rated 4.9 out of 5 by clients">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} size={13} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                  ))}
                  <span>4.9/5</span>
                </div>
                <p>Trusted by 40+ founders across 12 industries</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="col-12 col-lg-5"
            variants={visual}
            initial="hidden"
            animate="show"
          >
            <div className="hero-visual">
              <div className="hero-visual-frame">
                <Image
                  src="/images/abstract-2.jpg"
                  alt="Flowing ribbons of electric blue and cyan light — the Northline Studio hero artwork"
                  fill
                  priority
                  sizes="(max-width: 991px) 92vw, 38vw"
                  className="hero-visual-img"
                />
                <div className="hero-visual-shade" aria-hidden="true" />

                <div className="hero-frame-top">
                  <span className="hero-live">
                    <span className="pulse-dot" aria-hidden="true" /> Studio reel · 2026
                  </span>
                  <span className="hero-frame-code">N°04</span>
                </div>

                <div className="hero-frame-card">
                  <div className="hero-frame-card-top">
                    <span className="hero-frame-icon">
                      <Zap size={16} strokeWidth={2.3} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="hero-frame-label">Live project · Aurora Finance</p>
                      <p className="hero-frame-value">Onboarding flow, v3</p>
                    </div>
                    <span className="hero-frame-pct">82%</span>
                  </div>
                  <div className="hero-frame-bar" aria-hidden="true">
                    <span style={{ width: "82%" }} />
                  </div>
                </div>
              </div>

              <motion.div
                className="float-chip chip-lighthouse"
                aria-hidden="true"
                animate={{ y: [0, -9, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="chip-icon chip-icon-lime">
                  <Gauge size={20} strokeWidth={2.2} />
                </span>
                <div>
                  <strong>99</strong>
                  <span>Lighthouse score</span>
                </div>
              </motion.div>

              <motion.div
                className="float-chip chip-conversion"
                aria-hidden="true"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
              >
                <span className="chip-icon chip-icon-ink">
                  <TrendingUp size={19} strokeWidth={2.3} />
                </span>
                <div>
                  <strong>+42%</strong>
                  <span>Conversion lift</span>
                </div>
              </motion.div>

              <motion.div
                className="float-chip chip-shipped"
                aria-hidden="true"
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
              >
                <span className="chip-avatar">NL</span>
                <div>
                  <strong>Shipped in 6 weeks</strong>
                  <span>Design → build → launch</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
