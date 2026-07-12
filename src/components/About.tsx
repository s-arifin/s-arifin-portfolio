const INFO_TILES = [
  { key: "Name", val: "Shamsul Arifin" },
  { key: "Location", val: "London / Essex, UK" },
  { key: "Focus", val: "Machine Learning Engineering, Data Analytics, Full-Stack Apps" },
  { key: "Currently", val: "CS with AI student + builder of practical AI/data projects" },
  { key: "Open to", val: "Entry-level data roles, AI internships, freelance web/automation projects" },
];

const STATS = [
  { count: 6, suffix: "+", label: "Projects Built" },
  { count: 6, suffix: "", label: "Certifications" },
  { count: 10, suffix: "+", label: "Technologies" },
];

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <p className="section-eyebrow reveal">About</p>
        <h2 className="section-title reveal">
          From apps to analytics to <span className="grad-text">machine learning.</span>
        </h2>

        <div className="about-card glass reveal" data-delay="1">
          <div className="about-left">
            <p>
              I’m studying <strong>Computer Science with Artificial Intelligence</strong> and
              building my path toward machine learning engineering through practical projects —
              full-stack development, data analytics, AI automation, and ML deployment.
            </p>
            <p>
              Alongside my degree I work part-time while growing a portfolio and a freelance
              website business. That balance has taught me discipline, consistency, clear
              communication, and a real-world understanding of how software actually gets
              shipped and used.
            </p>
            <div className="about-stats">
              {STATS.map((s) => (
                <div className="stat" key={s.label}>
                  <span className="stat-num">
                    <span className="count" data-count={s.count}>0</span>
                    {s.suffix}
                  </span>
                  <span className="stat-label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="about-right">
            {INFO_TILES.map((t) => (
              <div className="info-tile glass-inner" key={t.key}>
                <span className="info-key mono">{t.key}</span>
                <span className="info-val">{t.val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
