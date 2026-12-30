import { ArrowUpRight, Mail } from "lucide-react";
import MagneticLink from "@/components/site/MagneticLink";
import { SITE } from "@/data/site";

const NEXT_STEPS = [
  { num: "01", text: "We reply within one business day with first thoughts and questions." },
  { num: "02", text: "A 30-minute discovery call to talk goals, scope and fit." },
  { num: "03", text: "A fixed-scope proposal with timeline and investment in 2–3 days." },
];

export default function CtaBand() {
  return (
    <section className="cta-band" aria-labelledby="cta-title">
      <div className="cta-star" aria-hidden="true">
        <svg viewBox="0 0 120 120" fill="none">
          <path
            d="M60 0v120M0 60h120M17.6 17.6l84.8 84.8M102.4 17.6 17.6 102.4"
            stroke="currentColor"
            strokeWidth="10"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="container">
        <div className="row gy-5 align-items-end">
          <div className="col-12 col-lg-7">
            <p className="eyebrow eyebrow-on-ink">
              <span className="pulse-dot pulse-dot-ink" aria-hidden="true" /> {SITE.availability}
            </p>
            <h2 id="cta-title" className="cta-title">
              Have a project in mind?
              <br />
              Let&apos;s make it <span className="cta-title-underline">move.</span>
            </h2>
            <p className="cta-copy">
              Tell us where you are and where you want to go. You&apos;ll get a thoughtful reply
              from a senior person — not a sales sequence.
            </p>
            <div className="cta-actions">
              <MagneticLink href="/contact" className="btn-nl btn-nl-ink btn-nl-xl">
                Start a project
                <ArrowUpRight size={21} strokeWidth={2.4} aria-hidden="true" />
              </MagneticLink>
              <a href={`mailto:${SITE.email}`} className="cta-email">
                <Mail size={18} aria-hidden="true" />
                {SITE.email}
              </a>
            </div>
          </div>

          <div className="col-12 col-lg-5">
            <div className="cta-next">
              <p className="cta-next-title">What happens next</p>
              <ol role="list">
                {NEXT_STEPS.map((step) => (
                  <li key={step.num}>
                    <span className="cta-next-num">{step.num}</span>
                    <span>{step.text}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
