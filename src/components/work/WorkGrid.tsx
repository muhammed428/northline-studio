"use client";

import { useMemo, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECT_CATEGORIES, projects, type ProjectCategory } from "@/data/projects";

type Filter = "All" | ProjectCategory;

const FILTERS: Filter[] = ["All", ...PROJECT_CATEGORIES];
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function WorkGrid() {
  const [active, setActive] = useState<Filter>("All");

  const filtered = useMemo(
    () => (active === "All" ? projects : projects.filter((project) => project.category === active)),
    [active],
  );

  const countFor = (filter: Filter) =>
    filter === "All" ? projects.length : projects.filter((project) => project.category === filter).length;

  return (
    <>
      <div className="filter-bar">
        <div className="filter-tabs" role="group" aria-label="Filter case studies by category">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              className={`filter-btn ${active === filter ? "is-active" : ""}`}
              aria-pressed={active === filter}
              onClick={() => setActive(filter)}
            >
              {filter}
              <span className="filter-btn-count">{countFor(filter)}</span>
            </button>
          ))}
        </div>
        <p className="filter-count" aria-live="polite">
          Showing {filtered.length} of {projects.length} case studies
        </p>
      </div>

      <div className="row g-4 g-lg-5 work-page-grid">
        <AnimatePresence mode="popLayout" initial={false}>
          {filtered.map((project, index) => (
            <motion.div
              layout
              key={project.slug}
              className="col-12 col-md-6"
              initial={{ opacity: 0, y: 26, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
              transition={{ duration: 0.55, delay: index * 0.06, ease: EASE }}
              style={{ "--card-accent": project.accent } as CSSProperties}
            >
              <article className="work-card">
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
                    <h2 className="work-card-title">
                      {project.name}
                      <span className="work-card-tagline"> — {project.tagline}</span>
                    </h2>
                    <p className="work-card-excerpt">{project.excerpt}</p>
                    <div className="work-card-metrics">
                      {project.metrics.slice(0, 2).map((metric) => (
                        <span key={metric.label}>
                          <strong>{metric.value}</strong> {metric.label}
                        </span>
                      ))}
                    </div>
                    <div className="work-card-foot">
                      <span className="work-card-metric">
                        <strong>{project.duration}</strong> engagement
                      </span>
                      <span className="work-card-more">
                        Read case study <ArrowRight size={16} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
