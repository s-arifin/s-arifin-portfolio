export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="contact-panel glass reveal">
          <div className="contact-glow" aria-hidden="true"></div>
          <h2 className="contact-title">
            Let’s build something <span className="grad-text">useful.</span>
          </h2>
          <p className="contact-sub">
            I’m open to entry-level data roles, AI internships, freelance websites,
            automation projects, and collaboration opportunities.
          </p>
          <div className="contact-actions">
            <a href="mailto:shamsularifin229@gmail.com" className="btn btn-primary magnetic">Email Me</a>
            <a href="https://github.com/" target="_blank" rel="noopener" className="btn btn-glass magnetic">GitHub</a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noopener" className="btn btn-glass magnetic">LinkedIn</a>
            <a href="#" className="btn btn-ghost magnetic" download>Download CV</a>
          </div>
        </div>
      </div>
    </section>
  );
}
