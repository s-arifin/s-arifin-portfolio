import { GitHubIcon } from "./Navbar";

const FOOTER_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#certifications", label: "Certifications" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="nav-logo">
            <span className="logo-mark">SA</span>
            <span className="logo-text">Shamsul Arifin</span>
          </div>
          <p className="footer-tag mono">AI &amp; Data-Focused Developer</p>
        </div>
        <nav className="footer-links">
          {FOOTER_LINKS.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>
        <div className="footer-social">
          <a href="https://github.com/" target="_blank" rel="noopener" aria-label="GitHub">
            <GitHubIcon size={18} />
          </a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noopener" aria-label="LinkedIn">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
              <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5ZM.2 8.2h4.6V23H.2V8.2Zm7.6 0h4.4v2h.06c.61-1.16 2.11-2.38 4.35-2.38C21.4 7.82 23 10 23 14.06V23h-4.6v-7.9c0-1.88-.04-4.3-2.62-4.3-2.62 0-3.02 2.05-3.02 4.17V23H8.2V8.2h-.4Z" />
            </svg>
          </a>
          <a href="mailto:shamsularifin229@gmail.com" aria-label="Email">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="2" y="4" width="20" height="16" rx="3" />
              <path d="m3 6 9 7 9-7" />
            </svg>
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Shamsul Arifin. Built with intent.</span>
        <span className="mono footer-math">P(y|x) · ∇L(θ) · y = Wx + b</span>
      </div>
    </footer>
  );
}
