"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TESTIMONIALS } from "@/data/site";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  const total = TESTIMONIALS.length;
  const active = TESTIMONIALS[index];

  const goTo = (next: number) => setIndex((next + total) % total);

  return (
    <div className="testimonial-slider">
      <div className="testimonial-card">
        <div className="row g-0">
          <div className="col-12 col-md-4">
            <div
              className="testimonial-aside"
              style={{
                background: `radial-gradient(120% 90% at 15% 10%, ${active.accent} 0%, #101728 55%, #070B14 100%)`,
              }}
            >
              <span className="testimonial-quote-mark" aria-hidden="true">
                &ldquo;
              </span>
              <div className="testimonial-aside-bottom">
                <span className="testimonial-avatar" aria-hidden="true">
                  {active.initials}
                </span>
                <p className="testimonial-company">{active.company}</p>
                <p className="testimonial-aside-label">Result</p>
                <p className="testimonial-metric">{active.metric}</p>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-8">
            <div className="testimonial-main" aria-live="polite">
              <div className="testimonial-top">
                <span className="testimonial-kicker">Client stories</span>
                <span className="testimonial-count">
                  {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                </span>
              </div>

              <div className="testimonial-quote-wrap">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.figure
                    key={index}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.38, ease: EASE }}
                    className="testimonial-quote"
                  >
                    <blockquote>
                      <p>&ldquo;{active.quote}&rdquo;</p>
                    </blockquote>
                    <figcaption>
                      <strong>{active.author}</strong>
                      <span>
                        {active.role}, {active.company}
                      </span>
                    </figcaption>
                  </motion.figure>
                </AnimatePresence>
              </div>

              <div className="testimonial-controls">
                <div className="testimonial-dots" role="group" aria-label="Choose testimonial">
                  {TESTIMONIALS.map((testimonial, dotIndex) => (
                    <button
                      key={testimonial.author}
                      type="button"
                      className={`testimonial-dot ${dotIndex === index ? "is-active" : ""}`}
                      aria-label={`Show testimonial from ${testimonial.author}`}
                      aria-current={dotIndex === index ? "true" : undefined}
                      onClick={() => goTo(dotIndex)}
                    >
                      <span />
                    </button>
                  ))}
                </div>
                <div className="testimonial-arrows">
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label="Previous testimonial"
                    onClick={() => goTo(index - 1)}
                  >
                    <ArrowLeft size={19} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label="Next testimonial"
                    onClick={() => goTo(index + 1)}
                  >
                    <ArrowRight size={19} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
