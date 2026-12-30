import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import { projects } from "@/data/projects";

const HOME_PROJECTS = ["nexora", "bizpilot", "saffron-house", "aurora-finance"];

export default function WorkShowcase() {
  const selected = HOME_PROJECTS.map((slug) => projects.find((project) => project.slug === slug)).filter(
    (project): project is (typeof projects)[number] => Boolean(project),
  );

  return (
    <section className="section work-section" id="work" aria-labelledby="work-title">
      <div className="container">
        <div className="row align-items-end gy-4 section-head">
          <div className="col-12 col-lg-8">
            <Reveal>
              <p className="eyebrow">
                <span className="eyebrow-num">02</span> Selected work
              </p>
              <h2 id="work-title" className="display-title">
                Work that earned its place in the <span className="ink-highlight ink-highlight-blue">line-up.</span>
              </h2>
            </Reveal>
          </div>
          <div className="col-12 col-lg-4">
            <Reveal delay={0.1}>
              <p className="section-lead">
                Four recent partnerships — each one a real business problem, a bold idea and a
                measurable result. Pick a story and see how we got there.
              </p>
              <Link href="/work" className="text-link">
                View all case studies <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>

        <div className="row g-4 g-lg-5 work-grid">
          {selected.map((project, index) => (
            <div
              className={`col-12 col-md-6 ${index % 2 === 1 ? "work-col-stagger" : ""}`}
              key={project.slug}
            >
              <Reveal delay={index % 2 === 0 ? 0 : 0.1}>
                <article className="work-card" style={{ "--card-accent": project.accent } as CSSProperties}>
                  <Link href={`/work/${project.slug}`} className="work-card-link">
                    <div className="work-card-media">
                      <Image
                        src={project.cover}
                        alt={project.coverAlt}
                        fill
                        sizes="(max-width: 767px) 92vw, 44vw"
                        className="work-card-img"
                      />
                      <span className="work-card-cat">{project.category}</span>
                      <span className="work-card-year">{project.year}</span>
                      <span className="work-card-arrow" aria-hidden="true">
                        <ArrowUpRight size={22} strokeWidth={2.2} />
                      </span>
                    </div>

                    <div className="work-card-body">
                      <div className="work-card-tags">
                        {project.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                      <h3 className="work-card-title">
                        {project.name}
                        <span className="work-card-tagline"> — {project.tagline}</span>
                      </h3>
                      <p className="work-card-excerpt">{project.excerpt}</p>
                      <div className="work-card-foot">
                        <span className="work-card-metric">
                          <strong>{project.metrics[0].value}</strong> {project.metrics[0].label}
                        </span>
                        <span className="work-card-more">
                          Read case study <ArrowRight size={16} aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </article>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
