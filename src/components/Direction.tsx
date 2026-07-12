import { Fragment } from "react";

const PIPELINE = ["Data", "Cleaning", "Analysis", "Model", "API", "Deployment", "Product"];

const DIRECTION_CARDS = [
  "Data Understanding",
  "Model Building",
  "API Deployment",
  "Product Integration",
  "Monitoring & Improvement",
];

export default function Direction() {
  return (
    <section className="section" id="direction">
      <div className="container">
        <p className="section-eyebrow reveal">Trajectory</p>
        <h2 className="section-title reveal">
          Direction: <span className="grad-text">Machine Learning Engineering</span>
        </h2>

        <div className="pipeline glass reveal" data-delay="1">
          <div className="pipe-track">
            {PIPELINE.map((stage, i) => (
              <Fragment key={stage}>
                {i > 0 && <i className="pipe-link"></i>}
                <div className="pipe-node"><span>{stage}</span></div>
              </Fragment>
            ))}
          </div>
        </div>

        <p className="direction-text reveal" data-delay="2">
          My goal is to become a Machine Learning Engineer by combining strong foundations in
          software development, data analytics, cloud deployment, and practical machine learning projects.
        </p>

        <div className="direction-cards">
          {DIRECTION_CARDS.map((label, i) => (
            <div
              className="dir-card glass reveal"
              key={label}
              data-delay={i > 0 ? String(i) : undefined}
            >
              <span className="mono dir-num">{String(i + 1).padStart(2, "0")}</span>
              {label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
