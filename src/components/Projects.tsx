import type { CSSProperties, ReactNode } from "react";

const cssVar = (vars: Record<string, string>): CSSProperties => vars as CSSProperties;

interface ProjectDef {
  title: string;
  badge: string;
  description: string;
  chips: string[];
  actions: string[];
  thumbClass: string;
  delay?: string;
  thumb: ReactNode;
}

const PROJECTS: ProjectDef[] = [
  {
    title: "Pass Theory UK",
    badge: "EdTech / Full-Stack App",
    description:
      "A modern UK driving theory learning app designed around mock tests, progress tracking, weak-area revision, and future AI-powered recommendations.",
    chips: ["React", "TypeScript", "APIs", "Vercel", "Analytics"],
    actions: ["Case Study", "GitHub", "Live Demo"],
    thumbClass: "thumb-edtech",
    thumb: (
      <div className="mini-dash glass-inner">
        <div className="mini-row">
          <span className="mini-label mono">Mock Test</span>
          <span className="mini-score ok">86%</span>
        </div>
        <div className="mini-bars">
          <i style={cssVar({ "--h": "70%" })}></i>
          <i style={cssVar({ "--h": "45%" })}></i>
          <i style={cssVar({ "--h": "85%" })}></i>
          <i style={cssVar({ "--h": "60%" })}></i>
          <i style={cssVar({ "--h": "92%" })}></i>
        </div>
        <div className="mini-row">
          <span className="mini-label mono">🔥 12-day streak</span>
          <span className="mini-pill">Ready{" "}✓</span>
        </div>
      </div>
    ),
  },
  {
    title: "Learner Performance Analytics Dashboard",
    badge: "Data Analytics",
    description:
      "A dashboard concept that analyses learner scores, revision behaviour, weak topics, and test readiness using structured data.",
    chips: ["Power BI", "SQL", "Excel", "Python", "Pandas"],
    actions: ["Case Study", "GitHub"],
    thumbClass: "thumb-analytics",
    delay: "1",
    thumb: (
      <div className="mini-dash glass-inner">
        <svg viewBox="0 0 180 60" className="mini-line">
          <path d="M0,45 C25,40 40,25 65,28 C90,31 105,15 130,12 C150,10 165,8 180,6" fill="none" />
        </svg>
        <div className="mini-row">
          <span className="mini-label mono">readiness</span>
          <span className="mini-score">78/100</span>
        </div>
        <div className="mini-topics">
          <i style={cssVar({ "--w": "82%" })}></i>
          <i style={cssVar({ "--w": "55%" })}></i>
          <i style={cssVar({ "--w": "68%" })}></i>
        </div>
      </div>
    ),
  },
  {
    title: "Road Sign Recognition Model",
    badge: "Machine Learning",
    description:
      "A computer vision model that classifies road signs and displays predictions, confidence scores, and evaluation metrics.",
    chips: ["Python", "PyTorch", "scikit-learn", "Matplotlib", "FastAPI"],
    actions: ["Case Study", "GitHub"],
    thumbClass: "thumb-ml",
    thumb: (
      <div className="mini-dash glass-inner">
        <div className="mini-row">
          <span className="sign-swatch">⛔</span>
          <div>
            <div className="mini-label mono">prediction</div>
            <div className="mini-score">stop_sign</div>
          </div>
          <span className="mini-pill ok">0.97</span>
        </div>
        <div className="conf-matrix">
          <i className="hot"></i><i></i><i></i>
          <i></i><i className="hot"></i><i></i>
          <i></i><i></i><i className="hot"></i>
        </div>
      </div>
    ),
  },
  {
    title: "AI Business Chatbot",
    badge: "AI Automation",
    description:
      "An interactive chatbot concept that connects to live business data and answers operational questions automatically.",
    chips: ["Python", "FastAPI", "APIs", "React", "AI Automation"],
    actions: ["Case Study", "GitHub"],
    thumbClass: "thumb-chatbot",
    delay: "1",
    thumb: (
      <div className="mini-dash glass-inner">
        <div className="bubble user mono">What were sales last week?</div>
        <div className="bubble bot mono">
          £4,280 — up <b className="ok">12%</b> ↗
        </div>
        <div className="mini-table"><i></i><i></i><i></i><i></i><i></i><i></i></div>
      </div>
    ),
  },
  {
    title: "Local Business Website System",
    badge: "Freelance / Web Development",
    description:
      "A modern website system for local businesses with responsive pages, strong design, contact forms, and conversion-focused layouts.",
    chips: ["React", "TypeScript", "Vercel", "GitHub", "SEO"],
    actions: ["Case Study", "Live Demo"],
    thumbClass: "thumb-web",
    thumb: (
      <>
        <div className="mini-browser glass-inner">
          <div className="mini-browser-bar">
            <i></i><i></i><i></i>
            <span className="mono">localbiz.co.uk</span>
          </div>
          <div className="mini-hero"></div>
          <div className="mini-cols"><i></i><i></i><i></i></div>
        </div>
        <div className="mini-widget glass-inner mono">
          visits <b className="ok">+34%</b>
        </div>
      </>
    ),
  },
  {
    title: "ML Prediction API",
    badge: "ML Engineering",
    description:
      "A FastAPI-based machine learning API structure that accepts input data, returns predictions, and demonstrates backend ML deployment thinking.",
    chips: ["FastAPI", "Python", "scikit-learn", "REST API", "Deployment"],
    actions: ["Case Study", "GitHub"],
    thumbClass: "thumb-api",
    delay: "1",
    thumb: (
      <div className="mini-dash glass-inner mono">
        <div className="api-line">
          <span className="c-k">POST</span> /predict <span className="mini-pill ok">200</span>
        </div>
        <div className="api-pipe">
          <i>data</i>→<i>model</i>→<i>API</i>
        </div>
        <div className="api-line dim">{'{"prediction": 0.94}'}</div>
      </div>
    ),
  },
];

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <p className="section-eyebrow reveal">Portfolio</p>
        <h2 className="section-title reveal">Selected Projects</h2>
        <p className="section-sub reveal" data-delay="1">
          Practical projects across machine learning, data analytics, full-stack apps, and AI automation.
        </p>

        <div className="project-grid">
          {PROJECTS.map((p) => (
            <article
              key={p.title}
              className="project-card glass tilt reveal"
              data-tilt-max="4"
              data-delay={p.delay}
            >
              <div className={`thumb ${p.thumbClass}`}>{p.thumb}</div>
              <div className="project-body">
                <span className="badge">{p.badge}</span>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="chips">
                  {p.chips.map((c) => (
                    <span key={c}>{c}</span>
                  ))}
                </div>
                <div className="project-actions">
                  {p.actions.map((a, i) => (
                    <a key={a} className={`btn ${i === 0 ? "btn-glass" : "btn-ghost"} btn-sm`} href="#">
                      {a}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
