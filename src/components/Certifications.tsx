interface Cert {
  name: string;
  provider: string;
  badge: string;
  iconClass: string;
  icon: string;
  delay?: string;
}

const CERTS: Cert[] = [
  { name: "AWS Solutions Architect Associate", provider: "Amazon Web Services", badge: "Cloud", iconClass: "aws", icon: "☁︎" },
  { name: "JavaScript / TypeScript Certification", provider: "Certification Body", badge: "Programming", iconClass: "js", icon: "{ }", delay: "1" },
  { name: "IBM AI Fundamentals", provider: "IBM", badge: "AI", iconClass: "ibm", icon: "◈", delay: "2" },
  { name: "Career Essentials in Generative AI", provider: "Microsoft & LinkedIn", badge: "Generative AI", iconClass: "ms", icon: "▦" },
  { name: "Introduction to Responsible AI", provider: "Google Cloud", badge: "Responsible AI", iconClass: "gc", icon: "◉", delay: "1" },
  { name: "Certified Python Developer", provider: "W3Schools", badge: "Programming", iconClass: "py", icon: "🐍", delay: "2" },
];

export default function Certifications() {
  return (
    <section className="section" id="certifications">
      <div className="container">
        <p className="section-eyebrow reveal">Credentials</p>
        <h2 className="section-title reveal">Certifications</h2>

        <div className="cert-grid">
          {CERTS.map((c) => (
            <div className="cert-card glass reveal" key={c.name} data-delay={c.delay}>
              <div className="cert-top">
                <span className={`cert-icon ${c.iconClass}`}>{c.icon}</span>
                <span className="badge">{c.badge}</span>
              </div>
              <h3>{c.name}</h3>
              <p className="cert-provider mono">{c.provider}</p>
              <a href="#" className="cert-link">View Certificate →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
