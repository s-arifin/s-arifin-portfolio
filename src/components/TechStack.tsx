import type { ReactNode } from "react";

interface StackCard {
  title: string;
  skills: string[];
  delay?: string;
  icon: ReactNode;
}

const STACK: StackCard[] = [
  {
    title: "Frontend & Mobile",
    skills: ["React.js", "React Native", "JavaScript", "TypeScript", "API Integration", "Responsive UI"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3" y="4" width="18" height="14" rx="3" />
        <path d="M3 9h18M7 13h4" />
      </svg>
    ),
  },
  {
    title: "Data Analytics",
    skills: ["SQL", "Excel", "Power BI", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    delay: "1",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M4 20V10M10 20V4M16 20v-8M21 20H3" />
      </svg>
    ),
  },
  {
    title: "Machine Learning & AI",
    skills: ["scikit-learn", "PyTorch", "FastAPI", "Model Evaluation", "AI Workflow Automation", "Responsible AI"],
    delay: "2",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="5" cy="12" r="2" />
        <circle cx="12" cy="5" r="2" />
        <circle cx="12" cy="19" r="2" />
        <circle cx="19" cy="12" r="2" />
        <path d="M6.8 10.8 10.2 6.6M6.8 13.2l3.4 4.2M13.8 6.6l3.4 4.2M13.8 17.4l3.4-4.2" />
      </svg>
    ),
  },
  {
    title: "Cloud & Tools",
    skills: ["AWS", "Vercel", "GitHub", "REST APIs", "Deployment", "Scalable Web Apps"],
    delay: "3",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M7 18a4.5 4.5 0 1 1 .7-8.95A6 6 0 0 1 19 10.5 3.75 3.75 0 0 1 18.5 18Z" />
        <path d="M12 13v5M9.8 15.8 12 18l2.2-2.2" />
      </svg>
    ),
  },
];

export default function TechStack() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <p className="section-eyebrow reveal">Capabilities</p>
        <h2 className="section-title reveal">Technical Stack</h2>

        <div className="stack-grid">
          {STACK.map((card) => (
            <div
              key={card.title}
              className="stack-card glass tilt reveal"
              data-tilt-max="5"
              data-delay={card.delay}
            >
              <div className="stack-icon">{card.icon}</div>
              <h3>{card.title}</h3>
              <div className="pills">
                {card.skills.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
