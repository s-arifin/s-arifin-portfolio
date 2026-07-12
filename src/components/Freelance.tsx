const SERVICES = [
  { icon: "🌐", label: "Modern Websites" },
  { icon: "🚀", label: "Landing Pages", delay: "1" },
  { icon: "📅", label: "Booking & Contact Systems", delay: "2" },
  { icon: "📊", label: "Power BI / Excel Dashboards" },
  { icon: "💬", label: "AI FAQ Chatbots", delay: "1" },
  { icon: "⚡", label: "Business Automation Workflows", delay: "2" },
];

export default function Freelance() {
  return (
    <section className="section section-sm" id="freelance">
      <div className="container">
        <p className="section-eyebrow reveal">Freelance</p>
        <h2 className="section-title reveal">
          Websites &amp; AI Tools for <span className="grad-text">Local Businesses</span>
        </h2>
        <p className="section-sub reveal" data-delay="1">
          I also build modern websites, dashboards, and AI-powered tools for local businesses,
          helping them look better online and understand their business data more clearly.
        </p>

        <div className="service-grid">
          {SERVICES.map((s) => (
            <div className="service-card glass reveal" key={s.label} data-delay={s.delay}>
              <span className="service-icon">{s.icon}</span>
              {s.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
