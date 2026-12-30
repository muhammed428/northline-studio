import Reveal from "@/components/site/Reveal";
import Counter from "@/components/home/Counter";
import { STATS } from "@/data/site";

export default function StatsBand() {
  return (
    <section className="stats-section" aria-labelledby="stats-title">
      <div className="container">
        <div className="row gy-5 align-items-end">
          <div className="col-12 col-lg-5">
            <Reveal>
              <p className="eyebrow eyebrow-on-dark">
                <span className="eyebrow-num">03</span> By the numbers
              </p>
              <h2 id="stats-title" className="display-title display-title-on-dark">
                Small studio.
                <br />
                <span className="lime-highlight">Serious outcomes.</span>
              </h2>
              <p className="section-lead section-lead-on-dark">
                We measure our work the way you do: in revenue, time saved and customers won.
                Seven years in, the pattern is consistent.
              </p>
            </Reveal>
          </div>

          <div className="col-12 col-lg-7">
            <div className="stats-grid">
              {STATS.map((stat, index) => (
                <Reveal key={stat.label} delay={index * 0.08} className="stat-cell-wrap">
                  <div className="stat-cell">
                    <p className="stat-value">
                      <Counter
                        value={stat.value}
                        suffix={stat.suffix}
                        decimals={"decimals" in stat ? stat.decimals : 0}
                      />
                    </p>
                    <p className="stat-label">{stat.label}</p>
                    <p className="stat-detail">{stat.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
