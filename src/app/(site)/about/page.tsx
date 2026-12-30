import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Clock3, Globe2, HeartHandshake } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import MagneticLink from "@/components/site/MagneticLink";
import CtaBand from "@/components/home/CtaBand";
import { MILESTONES, SITE, TEAM, VALUES } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Northline Studio — a senior, independent digital product team in Kannur, Kerala. Our story, values, people and milestones since 2019.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Northline Studio — small team, senior hands, serious outcomes",
    description:
      "A senior digital product studio in Kannur, Kerala. Meet the team, values and milestones behind 68+ launches.",
    url: "/about",
    images: ["/images/team-2.jpg"],
  },
};

const CULTURE_POINTS = [
  {
    icon: Globe2,
    title: "Remote-first, by design",
    text: "Nine people across four cities. We overlap deeply with clients and each other, and protect focus time.",
  },
  {
    icon: Clock3,
    title: "Two projects at a time",
    text: "We deliberately stay small. It means senior attention on every screen and a calendar that doesn't slip.",
  },
  {
    icon: BookOpen,
    title: "Learning budget",
    text: "Every month has room for a teardown, a new tool or a course — and we share what we learn on Friday demos.",
  },
  {
    icon: HeartHandshake,
    title: "Real life comes first",
    text: "Family, health and time away are non-negotiable. Great work comes from rested people, not heroic hours.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="about-title">
        <div className="hero-bg" aria-hidden="true">
          <span className="hero-grid" />
          <span className="hero-glow hero-glow-blue" />
          <span className="hero-glow hero-glow-lime" />
        </div>
        <div className="container page-hero-inner">
          <div className="row align-items-center gy-5 gx-lg-5">
            <div className="col-12 col-lg-7">
              <p className="eyebrow-pill">
                <span className="pulse-dot" aria-hidden="true" />
                About Northline · Est. 2019 in Kannur
              </p>
              <h1 id="about-title" className="page-title">
                A small studio with a big <span className="page-title-accent">problem-solving streak.</span>
              </h1>
              <p className="page-sub">
                We&apos;re designers, engineers and strategists who believe the best digital work
                comes from small senior teams, close to the problem — and close to you.
              </p>
              <div className="page-hero-actions">
                <MagneticLink href="/contact" className="btn-nl btn-nl-lime btn-nl-lg">
                  Work with us
                  <ArrowUpRight size={19} strokeWidth={2.3} aria-hidden="true" />
                </MagneticLink>
                <Link href="/work" className="btn-nl btn-nl-ghost btn-nl-lg">
                  <span className="magnetic-inner">
                    See what we&apos;ve shipped <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </Link>
              </div>
              <div className="page-hero-pills">
                <span className="info-pill">
                  <Globe2 size={15} aria-hidden="true" /> Kannur, Kerala → Worldwide
                </span>
                <span className="info-pill">9 senior people</span>
                <span className="info-pill">12 industries</span>
              </div>
            </div>

            <div className="col-12 col-lg-5">
              <Reveal delay={0.15}>
                <div className="about-collage">
                  <div className="about-collage-item">
                    <Image
                      src="/images/team-2.jpg"
                      alt="Five Northline team members collaborating around a wooden table with laptops"
                      fill
                      priority
                      sizes="(max-width: 991px) 45vw, 22vw"
                    />
                  </div>
                  <div className="about-collage-item">
                    <Image
                      src="/images/team-4.jpg"
                      alt="A client and designer celebrating a launch with a high-five across a desk"
                      fill
                      priority
                      sizes="(max-width: 991px) 45vw, 22vw"
                    />
                  </div>
                  <p className="about-collage-badge">
                    <strong>9</strong> senior humans · 0 account layers
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <div className="band band-light rounded-top">
        <section className="section story-section" aria-labelledby="story-title">
          <div className="container">
            <div className="row gy-4 gx-lg-5">
              <div className="col-12 col-lg-5">
                <Reveal>
                  <p className="eyebrow">
                    <span className="eyebrow-num">01</span> Our story
                  </p>
                  <h2 id="story-title" className="display-title">
                    We started Northline to prove something <span className="ink-highlight">simple.</span>
                  </h2>
                </Reveal>
              </div>
              <div className="col-12 col-lg-7">
                <Reveal delay={0.1}>
                  <p className="story-lead">
                    Great digital products don&apos;t need bigger teams. They need the right people,
                    close enough to the problem to ask better questions.
                  </p>
                  <div className="story-body">
                    <p>
                      Northline began in 2019 at a shared desk in Kannur, Kerala, with one designer,
                      one engineer and a stubborn idea: that a small studio could out-think and
                      out-build much larger agencies. No layers of account managers. No handing
                      your project to someone who wasn&apos;t in the room.
                    </p>
                    <p>
                      Seven years later, we&apos;re a team of nine across India working with D2C
                      brands, restaurants, SaaS startups and fintech teams from Kochi to Berlin.
                      The tools have changed. The principle hasn&apos;t: senior people, close to the
                      work, accountable for outcomes.
                    </p>
                  </div>
                  <p className="story-pull">
                    &ldquo;We&apos;re not trying to be the biggest studio in the room. We&apos;re
                    trying to be the one you call when it actually matters.&rdquo;
                    <span> — Aisha Rahman, Founder &amp; Design Director</span>
                  </p>
                </Reveal>
              </div>
            </div>

            <Reveal>
              <figure className="story-media">
                <Image
                  src="/images/team-3.jpg"
                  alt="Top-down view of a shared studio table with laptops, tablets, notebooks and coffee cups"
                  fill
                  sizes="(max-width: 1379px) 92vw, 1300px"
                />
                <figcaption>
                  <span>The studio table, mid-sprint — everyone who touches the work sits here.</span>
                  <span>Kannur · 2026</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </section>

        <section className="section values-section" aria-labelledby="values-title">
          <div className="container">
            <div className="row align-items-end gy-3 section-head">
              <div className="col-12 col-lg-7">
                <Reveal>
                  <p className="eyebrow">
                    <span className="eyebrow-num">02</span> How we think
                  </p>
                  <h2 id="values-title" className="display-title">
                    Four values we actually <span className="ink-highlight">use.</span>
                  </h2>
                </Reveal>
              </div>
              <div className="col-12 col-lg-5">
                <Reveal delay={0.1}>
                  <p className="section-lead mb-0">
                    They&apos;re on the wall, but more importantly they show up in how we scope,
                    design, review and hand over work.
                  </p>
                </Reveal>
              </div>
            </div>

            <div className="row g-3 g-lg-4">
              {VALUES.map((value, index) => (
                <div className="col-12 col-sm-6 col-lg-3" key={value.number}>
                  <Reveal delay={index * 0.07} className="h-100">
                    <article className="value-card">
                      <span className="value-num">{value.number}</span>
                      <h3>{value.title}</h3>
                      <p>{value.body}</p>
                    </article>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <div className="band band-ink rounded-top band-overlap">
        <section className="team-section" aria-labelledby="team-title">
          <div className="container">
            <div className="row align-items-end gy-4 section-head">
              <div className="col-12 col-lg-7">
                <Reveal>
                  <p className="eyebrow eyebrow-on-dark">
                    <span className="eyebrow-num">03</span> The people
                  </p>
                  <h2 id="team-title" className="display-title display-title-on-dark">
                    Senior hands. Low egos.
                    <br />
                    <span className="lime-highlight">Zero hand-offs.</span>
                  </h2>
                </Reveal>
              </div>
              <div className="col-12 col-lg-5">
                <Reveal delay={0.1}>
                  <p className="section-lead section-lead-on-dark mb-0">
                    The people you meet in the first call are the people doing the work. Four
                    leads, one shared standard for craft.
                  </p>
                </Reveal>
              </div>
            </div>

            <div className="row g-3 g-lg-4">
              {TEAM.map((member, index) => (
                <div className="col-12 col-sm-6 col-lg-3" key={member.name}>
                  <Reveal delay={index * 0.07} className="h-100">
                    <article className="team-card">
                      <span className={`team-avatar team-tint-${member.tint}`} aria-hidden="true">
                        {member.initials}
                      </span>
                      <h3 className="team-name">{member.name}</h3>
                      <p className="team-role">{member.role}</p>
                      <p className="team-focus">{member.focus}</p>
                      <p className="team-bio">{member.bio}</p>
                    </article>
                  </Reveal>
                </div>
              ))}
            </div>
            <p className="visually-hidden">
              Team portraits are represented by initials in this portfolio template.
            </p>
          </div>
        </section>

        <section className="culture-section" aria-labelledby="culture-title">
          <div className="container">
            <div className="row align-items-center gy-5 gx-lg-5">
              <div className="col-12 col-lg-6">
                <Reveal>
                  <div className="culture-media">
                    <Image
                      src="/images/team-1.jpg"
                      alt="Two Northline developers pair-programming at a bright studio desk with a laptop and monitor"
                      fill
                      sizes="(max-width: 991px) 92vw, 46vw"
                    />
                    <span className="culture-media-tag">
                      <span className="pulse-dot" aria-hidden="true" /> Friday demo · Kannur studio
                    </span>
                  </div>
                </Reveal>
              </div>
              <div className="col-12 col-lg-6">
                <Reveal delay={0.12}>
                  <p className="eyebrow eyebrow-on-dark">
                    <span className="eyebrow-num">04</span> Life at Northline
                  </p>
                  <h2 id="culture-title" className="display-title display-title-on-dark">
                    Deep work, real life, and room to <span className="lime-highlight">think.</span>
                  </h2>
                  <p className="section-lead section-lead-on-dark">
                    We&apos;ve built the studio we always wanted to work at: calm, focused, and
                    generous with trust. The result is work that&apos;s considered — and a team
                    that stays.
                  </p>
                  <div className="culture-list">
                    {CULTURE_POINTS.map((point) => {
                      const Icon = point.icon;
                      return (
                        <div className="culture-item" key={point.title}>
                          <Icon size={18} aria-hidden="true" />
                          <div>
                            <strong>{point.title}</strong>
                            <span>{point.text}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="band band-light rounded-top">
        <section className="section milestones-section" aria-labelledby="milestones-title">
          <div className="container">
            <div className="row gy-5 gx-lg-5">
              <div className="col-12 col-lg-4">
                <Reveal>
                  <p className="eyebrow">
                    <span className="eyebrow-num">05</span> Milestones
                  </p>
                  <h2 id="milestones-title" className="display-title">
                    Seven years, <span className="ink-highlight">one direction.</span>
                  </h2>
                  <p className="section-lead">
                    A few moments that shaped the studio — from a single desk in {SITE.address.line2.split(",")[0]} to
                    clients across three continents.
                  </p>
                  <Link href="/work" className="text-link">
                    See the work behind them <ArrowUpRight size={17} aria-hidden="true" />
                  </Link>
                </Reveal>
              </div>
              <div className="col-12 col-lg-8">
                <div className="milestones-list">
                  {MILESTONES.map((milestone, index) => (
                    <Reveal key={milestone.year} delay={index * 0.05}>
                      <article className="milestone">
                        <span className="milestone-year">{milestone.year}</span>
                        <div className="milestone-body">
                          <h3>{milestone.title}</h3>
                          <p>{milestone.body}</p>
                        </div>
                      </article>
                    </Reveal>
                  ))}
                </div>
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
