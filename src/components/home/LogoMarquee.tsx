import { CLIENT_LOGOS } from "@/data/site";

const SYMBOLS = ["✦", "◉", "▲", "◐", "◆", "▢", "✳", "◒"];

/**
 * CSS-only infinite marquee of fictional client wordmarks. The list is
 * duplicated once so the -50% keyframe loops seamlessly; CSS pauses it for
 * hover and prefers-reduced-motion.
 */
export default function LogoMarquee() {
  const items = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section className="logo-marquee" aria-label="Selected clients">
      <div className="container marquee-head">
        <p className="marquee-kicker">Trusted by teams who care about the details</p>
        <span className="marquee-rule" aria-hidden="true" />
        <p className="marquee-note">D2C · Hospitality · SaaS · Fintech</p>
      </div>
      <div className="marquee" role="group" aria-label="Client logos scrolling">
        <div className="marquee-track logo-track">
          {items.map((name, index) => (
            <span
              key={`${name}-${index}`}
              className={`client-logo client-logo-${index % CLIENT_LOGOS.length}`}
              aria-hidden={index >= CLIENT_LOGOS.length ? "true" : undefined}
            >
              <span className="client-logo-symbol" aria-hidden="true">
                {SYMBOLS[index % SYMBOLS.length]}
              </span>
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
