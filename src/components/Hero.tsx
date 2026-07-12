import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../lib/motion";

const TYPED_WORDS = [
  "Machine Learning",
  "Neural Networks",
  "Data Pipelines",
  "AI Automation",
  "Smart APIs",
];

const BADGES = [
  "BSc Computer Science with AI",
  "AWS Certified",
  "React / TypeScript",
  "Python / PyTorch",
  "SQL / Power BI",
  "FastAPI / ML APIs",
];

/* neural-network layer geometry (identical to the vanilla build) */
const NN_HEIGHT = 170;
const NN_LAYERS = [
  { n: 4, x: 40, cls: "nn-node" },
  { n: 5, x: 150, cls: "nn-node dim" },
  { n: 3, x: 260, cls: "nn-node out" },
];
const NN_POINTS = NN_LAYERS.map((L) =>
  Array.from({ length: L.n }, (_, i) => ({
    x: L.x,
    y: (NN_HEIGHT / (L.n + 1)) * (i + 1),
    cls: L.cls,
  }))
);
const NN_LINKS: { x1: number; y1: number; x2: number; y2: number }[] = [];
for (let l = 0; l < NN_POINTS.length - 1; l++) {
  for (const a of NN_POINTS[l]) {
    for (const b of NN_POINTS[l + 1]) {
      NN_LINKS.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y });
    }
  }
}

export default function Hero() {
  const typedRef = useRef<HTMLSpanElement>(null);
  const nnRef = useRef<SVGSVGElement>(null);

  /* typed rotating word */
  useEffect(() => {
    const el = typedRef.current;
    if (!el || prefersReducedMotion) return;
    let wi = 0;
    let ci = TYPED_WORDS[0].length;
    let deleting = true;
    let timer = 0;

    const tick = () => {
      const word = TYPED_WORDS[wi];
      if (deleting) {
        ci--;
        el.textContent = word.slice(0, ci);
        if (ci === 0) {
          deleting = false;
          wi = (wi + 1) % TYPED_WORDS.length;
          timer = window.setTimeout(tick, 350);
          return;
        }
        timer = window.setTimeout(tick, 38);
      } else {
        ci++;
        el.textContent = TYPED_WORDS[wi].slice(0, ci);
        if (ci === TYPED_WORDS[wi].length) {
          deleting = true;
          timer = window.setTimeout(tick, 2600);
          return;
        }
        timer = window.setTimeout(tick, 68);
      }
    };
    timer = window.setTimeout(tick, 3000);
    return () => clearTimeout(timer);
  }, []);

  /* pulse random forward paths in the NN diagram */
  useEffect(() => {
    const svg = nnRef.current;
    if (!svg || prefersReducedMotion) return;
    const links = [...svg.querySelectorAll<SVGLineElement>(".nn-link")];
    const interval = window.setInterval(() => {
      const lit: SVGLineElement[] = [];
      for (let k = 0; k < 3; k++) {
        lit.push(links[Math.floor(Math.random() * links.length)]);
      }
      lit.forEach((l) => l.classList.add("lit"));
      window.setTimeout(() => lit.forEach((l) => l.classList.remove("lit")), 650);
    }, 900);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero section" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow reveal">
            <span className="eyebrow-dot"></span>
            Computer Science with AI · Aspiring Machine Learning Engineer
          </p>
          <h1 className="hero-title reveal" data-delay="1">
            Building <span className="grad-text">Intelligent Systems</span> with Code, Data &amp;{" "}
            <span className="typed-wrap">
              <span id="typed" ref={typedRef}>
                Machine Learning
              </span>
              <span className="caret"></span>
            </span>
          </h1>
          <p className="hero-sub reveal" data-delay="2">
            I’m a Computer Science with Artificial Intelligence student building web apps,
            dashboards, machine learning projects, APIs, and AI automations that turn data
            into useful products.
          </p>
          <div className="hero-cta reveal" data-delay="3">
            <a href="#projects" className="btn btn-primary magnetic">View Projects</a>
            <a href="#skills" className="btn btn-glass magnetic">Explore Skills</a>
            <a href="#contact" className="btn btn-ghost magnetic">Contact Me</a>
          </div>
          <div className="hero-badges reveal" data-delay="4">
            {BADGES.map((b) => (
              <span className="chip" key={b}>{b}</span>
            ))}
          </div>
        </div>

        {/* hero ML dashboard */}
        <div className="hero-visual reveal" data-delay="2">
          <div className="dash glass tilt" data-tilt-max="6">
            <div className="dash-reflection"></div>
            <div className="dash-head">
              <div className="traffic"><i></i><i></i><i></i></div>
              <span className="mono dash-title">model_pipeline.ipynb</span>
              <span className="live-pill"><span className="pulse-dot"></span>live</span>
            </div>

            <div className="dash-body">
              {/* neural net */}
              <div className="dash-card nn-card">
                <div className="dash-card-label mono">neural network · y = Wx + b</div>
                <svg id="nn-svg" ref={nnRef} viewBox="0 0 300 170" aria-hidden="true">
                  {NN_LINKS.map((l, i) => (
                    <line key={i} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} className="nn-link" />
                  ))}
                  {NN_POINTS.flat().map((p, i) => (
                    <circle key={i} cx={p.x} cy={p.y} r={6} className={p.cls} />
                  ))}
                </svg>
              </div>

              <div className="dash-col">
                {/* training chart */}
                <div className="dash-card chart-card">
                  <div className="dash-card-label mono">training loss</div>
                  <svg viewBox="0 0 200 80" className="loss-chart" aria-hidden="true">
                    <defs>
                      <linearGradient id="lossFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" style={{ stopColor: "rgba(var(--accent-rgb), .35)" }} />
                        <stop offset="100%" style={{ stopColor: "rgba(var(--accent-rgb), 0)" }} />
                      </linearGradient>
                    </defs>
                    <path
                      className="loss-area"
                      d="M0,14 C30,18 45,38 70,48 C95,58 120,62 150,66 C170,68 185,69 200,70 L200,80 L0,80 Z"
                      fill="url(#lossFill)"
                    />
                    <path
                      className="loss-line"
                      d="M0,14 C30,18 45,38 70,48 C95,58 120,62 150,66 C170,68 185,69 200,70"
                      fill="none"
                    />
                  </svg>
                  <div className="chart-meta mono">
                    <span>epoch 48/50</span>
                    <span className="ok">loss 0.041</span>
                  </div>
                </div>

                {/* status */}
                <div className="dash-card status-card">
                  <span className="status-icon">✓</span>
                  <div>
                    <div className="status-title">Model Status</div>
                    <div className="status-sub mono">Training Complete</div>
                  </div>
                </div>
              </div>

              {/* api card */}
              <div className="dash-card code-card">
                <div className="dash-card-label mono">POST /predict</div>
                <pre className="mono">
                  <code>
                    <span className="c-k">{"{"}</span> "input": <span className="c-s">[0.42, 1.7, …]</span>{" "}
                    <span className="c-k">{"}"}</span>
                    {"\n"}
                    <span className="c-arrow">→</span> <span className="c-k">{"{"}</span> "label":{" "}
                    <span className="c-s">"stop_sign"</span>,{"\n"}
                    {"    "}"confidence": <span className="c-n" id="conf-num">0.97</span>{" "}
                    <span className="c-k">{"}"}</span>
                  </code>
                </pre>
              </div>

              {/* confidence */}
              <div className="dash-card conf-card">
                <div className="dash-card-label mono">prediction confidence</div>
                <div className="conf-bar">
                  <div className="conf-fill" data-target="97"></div>
                </div>
                <div className="conf-value mono">
                  <span className="count" data-count="97">0</span>%
                </div>
              </div>
            </div>

            {/* floating accessory chips */}
            <div className="float-chip fc-1 glass mono">
              accuracy <b className="ok">98.2%</b>
            </div>
            <div className="float-chip fc-2 glass mono">∇L(θ) ↓</div>
          </div>
        </div>
      </div>
      <a href="#about" className="scroll-hint" aria-label="Scroll down"><span></span></a>
    </section>
  );
}
