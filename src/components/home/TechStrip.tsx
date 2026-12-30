import { TECH_STACK } from "@/data/site";

/** Infinite strip of the tools we reach for most. Duplicated for a seamless loop. */
export default function TechStrip() {
  const items = [...TECH_STACK, ...TECH_STACK];

  return (
    <section className="tech-section" aria-labelledby="tech-title">
      <div className="container">
        <div className="tech-head">
          <p className="eyebrow">
            <span className="eyebrow-num">06</span> Our toolkit
          </p>
          <h2 id="tech-title" className="tech-title">
            Modern stack. <span className="ink-highlight">No lock-in.</span>
          </h2>
          <p className="tech-note">
            Chosen for speed, longevity and how easy it is for your team to own after handover.
          </p>
        </div>
      </div>
      <div className="marquee tech-marquee" role="group" aria-label="Technologies we use">
        <div className="marquee-track tech-track">
          {items.map((tool, index) => (
            <span
              key={`${tool.name}-${index}`}
              className="tech-pill"
              aria-hidden={index >= TECH_STACK.length ? "true" : undefined}
            >
              <span className="tech-pill-dot" aria-hidden="true" />
              <strong>{tool.name}</strong>
              <span className="tech-pill-kind">{tool.kind}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
