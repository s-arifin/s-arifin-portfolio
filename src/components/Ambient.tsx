import { useEffect, useRef } from "react";
import { prefersReducedMotion, hasFinePointer } from "../lib/motion";
import { themeAccent } from "../lib/theme";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

const MATH_FRAGMENTS: { text: string; style: React.CSSProperties }[] = [
  { text: "y = Wx + b", style: { top: "12%", left: "6%" } },
  { text: "∇L(θ)", style: { top: "34%", right: "4%" } },
  { text: "P(y|x)", style: { top: "58%", left: "3%" } },
  { text: "σ(z) = 1/(1+e⁻ᶻ)", style: { top: "76%", right: "8%" } },
  { text: "argmin θ", style: { top: "22%", right: "22%" } },
  { text: "E[X] = Σxᵢpᵢ", style: { top: "88%", left: "28%" } },
  { text: "∂L/∂w", style: { top: "47%", left: "44%" } },
];

export default function Ambient() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  /* neural network canvas */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let nodes: Node[] = [];
    let w = 0;
    let h = 0;
    let rafId = 0;
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(90, Math.floor((w * h) / 22000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.6 + 0.6,
      }));
    };

    const step = () => {
      ctx.clearRect(0, 0, w, h);
      const linkDist = 130;

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;

        // gentle attraction to cursor
        const dx = mouse.x - n.x;
        const dy = mouse.y - n.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 32000) {
          n.x += dx * 0.0016;
          n.y += dy * 0.0016;
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.14;
            ctx.strokeStyle = `rgba(${themeAccent.rgb}, ${alpha})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        ctx.fillStyle = `rgba(${themeAccent.rgb}, 0.5)`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(step);
    };

    const onPointer = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer);
    resize();
    if (!prefersReducedMotion) rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  /* cursor glow */
  useEffect(() => {
    const glow = glowRef.current;
    if (!glow || prefersReducedMotion || !hasFinePointer()) return;
    let raf: number | null = null;
    const onMove = (e: PointerEvent) => {
      if (raf !== null) return;
      raf = requestAnimationFrame(() => {
        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";
        glow.style.opacity = "1";
        raf = null;
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <>
      <canvas id="neural-bg" ref={canvasRef} aria-hidden="true"></canvas>
      <div className="orbs" aria-hidden="true">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
        <div className="orb orb-4"></div>
      </div>
      <div className="grid-overlay" aria-hidden="true"></div>
      <div className="math-layer" aria-hidden="true">
        {MATH_FRAGMENTS.map((m) => (
          <span key={m.text} style={m.style}>
            {m.text}
          </span>
        ))}
      </div>
      <div className="cursor-glow" ref={glowRef} aria-hidden="true"></div>
    </>
  );
}
