import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import { PROCESS_STEPS } from "@/data/site";

export default function ProcessTimeline() {
  return (
    <section className="process-section" id="process" aria-labelledby="process-title">
      <div className="container">
        <div className="row gy-5">
          <div className="col-12 col-lg-5">
            <div className="process-intro">
              <Reveal>
                <p className="eyebrow eyebrow-on-dark">
                  <span className="eyebrow-num">04</span> How we work
                </p>
                <h2 id="process-title" className="display-title display-title-on-dark">
                  A calm, predictable path from idea to <span className="lime-highlight">impact.</span>
                </h2>
                <p className="section-lead section-lead-on-dark">
                  No black boxes, no big-reveal surprises. You see work every week, talk directly
                  to the people building it, and always know what happens next.
                </p>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="process-note">
                  <p className="process-note-label">Typical engagement</p>
                  <p className="process-note-value">6–10 weeks, two to three projects at a time.</p>
                  <Link href="/contact" className="btn-nl btn-nl-outline-light">
                    <span className="magnetic-inner">
                      Book a discovery call <ArrowUpRight size={17} aria-hidden="true" />
                    </span>
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="col-12 col-lg-7">
            <ol className="process-list" role="list">
              {PROCESS_STEPS.map((step, index) => (
                <Reveal key={step.number} delay={index * 0.06}>
                  <li className="process-step">
                    <div className="process-step-head">
                      <span className="process-step-num">{step.number}</span>
                      <span className="process-step-duration">{step.duration}</span>
                    </div>
                    <div className="process-step-body">
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                      <ul className="process-step-tags" role="list">
                        {step.deliverables.map((deliverable) => (
                          <li key={deliverable}>{deliverable}</li>
                        ))}
                      </ul>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
