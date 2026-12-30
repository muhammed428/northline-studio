import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CircleAlert, MoveRight } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import CtaBand from "@/components/home/CtaBand";
import { getNextProject, getProject, projects } from "@/data/projects";

interface CasePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: CasePageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Case study not found" };
  }

  return {
    title: project.seoTitle,
    description: project.seoDescription,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      title: `${project.seoTitle} — Northline Studio`,
      description: project.seoDescription,
      url: `/work/${project.slug}`,
      images: [{ url: project.cover, alt: project.coverAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: project.seoTitle,
      description: project.seoDescription,
      images: [project.cover],
    },
  };
}

const FOUR_IMAGE_COLS = [
  "col-12 col-md-6 col-lg-7",
  "col-12 col-md-6 col-lg-5",
  "col-12 col-md-6 col-lg-5",
  "col-12 col-md-6 col-lg-7",
];

const THREE_IMAGE_COLS = ["col-12 col-md-7", "col-12 col-md-5", "col-12"];

export default async function CaseStudyPage({ params }: CasePageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(project.slug);
  const isFourImages = project.gallery.length === 4;
  const galleryCols = isFourImages ? FOUR_IMAGE_COLS : THREE_IMAGE_COLS;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${project.name} case study`,
    headline: project.tagline,
    description: project.seoDescription,
    image: project.cover,
    about: project.services,
    creator: { "@type": "Organization", name: "Northline Studio" },
    datePublished: project.year,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <article>
        <header
          className="case-hero"
          style={{ "--project-accent": project.accent } as CSSProperties}
        >
          <div className="case-hero-glow" aria-hidden="true" />
          <div className="container case-hero-inner">
            <nav aria-label="Breadcrumb">
              <ol className="breadcrumbs">
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/work">Work</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{project.name}</li>
              </ol>
            </nav>

            <div className="row align-items-center gy-5 gx-lg-5">
              <div className="col-12 col-lg-7">
                <div className="case-hero-tags">
                  <span className="info-pill info-pill-lime">{project.category}</span>
                  <span className="info-pill">{project.year}</span>
                  <span className="info-pill">{project.duration}</span>
                </div>
                <h1 className="page-title">
                  {project.name}
                  <span className="case-hero-tagline">{project.tagline}</span>
                </h1>
                <p className="page-sub">{project.excerpt}</p>
                <div className="page-hero-actions">
                  <Link href="/contact" className="btn-nl btn-nl-lime btn-nl-lg">
                    <span className="magnetic-inner">
                      Start a project like this <ArrowUpRight size={19} strokeWidth={2.3} aria-hidden="true" />
                    </span>
                  </Link>
                  <Link href="/work" className="btn-nl btn-nl-ghost btn-nl-lg">
                    <span className="magnetic-inner">
                      <ArrowLeft size={18} aria-hidden="true" /> All work
                    </span>
                  </Link>
                </div>
              </div>

              <div className="col-12 col-lg-5">
                <div className="case-hero-cover">
                  <Image
                    src={project.cover}
                    alt={project.coverAlt}
                    fill
                    priority
                    sizes="(max-width: 991px) 92vw, 38vw"
                  />
                  <span className="case-hero-cover-badge">
                    Client story · <strong>{project.client}</strong>
                  </span>
                </div>
              </div>
            </div>

            <dl className="case-facts">
              <div>
                <dt className="case-fact-label">Client</dt>
                <dd className="case-fact-value mb-0">{project.client}</dd>
              </div>
              <div>
                <dt className="case-fact-label">Engagement</dt>
                <dd className="case-fact-value mb-0">{project.category} · {project.duration}</dd>
              </div>
              <div>
                <dt className="case-fact-label">Services</dt>
                <dd className="case-fact-value mb-0">{project.services.slice(0, 2).join(" · ")}</dd>
              </div>
              <div>
                <dt className="case-fact-label">Year</dt>
                <dd className="case-fact-value mb-0">{project.year}</dd>
              </div>
            </dl>
          </div>
        </header>

        <div className="band band-light rounded-top">
          <div className="container case-body">
            <section className="case-section" aria-labelledby="overview-title">
              <div className="row gy-4 gx-lg-5">
                <div className="col-12 col-lg-4">
                  <Reveal>
                    <p className="eyebrow">
                      <span className="eyebrow-num">01</span> Overview
                    </p>
                    <h2 id="overview-title" className="display-title">
                      The short <span className="ink-highlight">version.</span>
                    </h2>
                  </Reveal>
                </div>
                <div className="col-12 col-lg-8">
                  <Reveal delay={0.08}>
                    <p className="case-overview-lead">{project.overview[0]}</p>
                    <div className="case-overview-body">
                      {project.overview.slice(1).map((paragraph) => (
                        <p key={paragraph.slice(0, 30)}>{paragraph}</p>
                      ))}
                    </div>
                  </Reveal>
                </div>
              </div>

              <div className="case-metrics">
                {project.metrics.map((metric, index) => (
                  <Reveal key={metric.label} delay={index * 0.08}>
                    <div className="case-metric">
                      <strong>{metric.value}</strong>
                      <span>{metric.label}</span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>

            <section className="case-section" aria-labelledby="challenge-title">
              <Reveal>
                <div className="case-challenge-panel">
                  <div className="row align-items-center gy-4 gx-lg-5">
                    <div className="col-12 col-lg-5">
                      <p className="eyebrow">
                        <span className="eyebrow-num">02</span> The challenge
                      </p>
                      <h2 id="challenge-title" className="case-challenge-title">
                        What was standing in the way.
                      </h2>
                      <p className="case-challenge-copy">{project.challenge}</p>
                    </div>
                    <div className="col-12 col-lg-7">
                      <ul className="case-challenge-list" role="list">
                        {project.challengePoints.map((point) => (
                          <li key={point}>
                            <CircleAlert size={18} aria-hidden="true" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            </section>

            <section className="case-section" aria-labelledby="approach-title">
              <div className="row gy-4 gx-lg-5">
                <div className="col-12 col-lg-4">
                  <Reveal>
                    <p className="eyebrow">
                      <span className="eyebrow-num">03</span> Approach
                    </p>
                    <h2 id="approach-title" className="display-title">
                      How we got <span className="ink-highlight">there.</span>
                    </h2>
                  </Reveal>
                </div>
                <div className="col-12 col-lg-8">
                  <ol className="approach-list" role="list">
                    {project.approach.map((step, index) => (
                      <Reveal key={step.title} delay={index * 0.05}>
                        <li className="approach-step">
                          <span className="approach-num" aria-hidden="true">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <div>
                            <h3>{step.title}</h3>
                            <p>{step.body}</p>
                          </div>
                        </li>
                      </Reveal>
                    ))}
                  </ol>
                </div>
              </div>
            </section>

            <section className="case-section" aria-labelledby="gallery-title">
              <div className="row align-items-end gy-3 section-head">
                <div className="col-12 col-lg-7">
                  <Reveal>
                    <p className="eyebrow">
                      <span className="eyebrow-num">04</span> Inside the work
                    </p>
                    <h2 id="gallery-title" className="display-title">
                      A closer <span className="ink-highlight">look.</span>
                    </h2>
                  </Reveal>
                </div>
                <div className="col-12 col-lg-5">
                  <Reveal delay={0.08}>
                    <p className="section-lead mb-0">
                      Art direction, sketches and artefacts from the {project.duration} engagement
                      — the thinking behind the final screens.
                    </p>
                  </Reveal>
                </div>
              </div>

              <div className="row g-4">
                {project.gallery.map((image, index) => {
                  const isWideFeature = !isFourImages && index === project.gallery.length - 1;
                  return (
                    <div className={galleryCols[index] ?? "col-12 col-md-6"} key={image.src + index}>
                      <Reveal delay={index * 0.06}>
                        <figure className={`gallery-item ${isWideFeature ? "gallery-item-feature" : ""}`}>
                          <div className="gallery-media">
                            <Image
                              src={image.src}
                              alt={image.alt}
                              fill
                              sizes="(max-width: 767px) 92vw, 48vw"
                            />
                          </div>
                          <figcaption>
                            <span className="gallery-caption-num">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            {image.caption}
                          </figcaption>
                        </figure>
                      </Reveal>
                    </div>
                  );
                })}
              </div>
            </section>

            <Reveal>
              <figure className="case-quote">
                <span className="case-quote-mark" aria-hidden="true">
                  &ldquo;
                </span>
                <blockquote>
                  <p>{project.quote.text}</p>
                </blockquote>
                <figcaption>
                  <strong>{project.quote.author}</strong>
                  <span>
                    {project.quote.role} · {project.client}
                  </span>
                </figcaption>
              </figure>
            </Reveal>

            <section className="case-section mt-5" aria-labelledby="outcome-title">
              <div className="row gy-4 gx-lg-5">
                <div className="col-12 col-lg-8">
                  <Reveal>
                    <p className="eyebrow">
                      <span className="eyebrow-num">05</span> Outcome
                    </p>
                    <h2 id="outcome-title" className="display-title mb-4">
                      The difference it <span className="ink-highlight">made.</span>
                    </h2>
                    <div className="case-outcome-copy">
                      <p>{project.outcome}</p>
                    </div>
                  </Reveal>
                </div>
                <div className="col-12 col-lg-4">
                  <Reveal delay={0.1}>
                    <aside className="case-stack-card" aria-label="Services and technology">
                      <div className="case-stack-group">
                        <h3 className="case-stack-label">Services</h3>
                        <ul className="case-stack-chips" role="list">
                          {project.services.map((service) => (
                            <li key={service}>{service}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="case-stack-group">
                        <h3 className="case-stack-label">Stack &amp; tools</h3>
                        <ul className="case-stack-chips" role="list">
                          {project.stack.map((tool) => (
                            <li key={tool}>{tool}</li>
                          ))}
                        </ul>
                      </div>
                    </aside>
                  </Reveal>
                </div>
              </div>
            </section>

            <section className="case-section" aria-label="Next case study">
              <Reveal>
                <Link
                  href={`/work/${nextProject.slug}`}
                  className="case-next"
                  style={{ "--project-accent": nextProject.accent } as CSSProperties}
                >
                  <div className="row align-items-center gy-4 gx-lg-5">
                    <div className="col-12 col-lg-7">
                      <p className="case-next-kicker">Next case study</p>
                      <h2 className="case-next-title">{nextProject.name}</h2>
                      <p className="case-next-desc">
                        {nextProject.category} · {nextProject.tagline}
                      </p>
                      <span className="case-next-cta">
                        View case study
                        <span className="case-next-arrow" aria-hidden="true">
                          <MoveRight size={20} strokeWidth={2.3} />
                        </span>
                      </span>
                    </div>
                    <div className="col-12 col-lg-5">
                      <div className="case-next-media">
                        <Image
                          src={nextProject.cover}
                          alt={nextProject.coverAlt}
                          fill
                          sizes="(max-width: 991px) 92vw, 34vw"
                        />
                      </div>
                    </div>
                  </div>
                </Link>
              </Reveal>
            </section>
          </div>
        </div>
      </article>

      <div className="band rounded-top band-overlap">
        <CtaBand />
      </div>
    </>
  );
}
