/* DOM-wide interaction effects, ported 1:1 from the original vanilla script.
   Each initialiser returns a cleanup function for React strict-mode safety. */

import { prefersReducedMotion, hasFinePointer } from "./motion";

type Cleanup = () => void;

/* ── Scroll reveal ───────────────────────────── */
export function initReveal(): Cleanup {
  const els = document.querySelectorAll<HTMLElement>(".reveal");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  els.forEach((el) => io.observe(el));
  return () => io.disconnect();
}

/* ── 3D tilt cards ───────────────────────────── */
export function initTilt(): Cleanup {
  if (prefersReducedMotion || !hasFinePointer()) return () => {};
  const cleanups: Cleanup[] = [];

  document.querySelectorAll<HTMLElement>(".tilt").forEach((card) => {
    const max = parseFloat(card.dataset.tiltMax || "6");
    let raf: number | null = null;

    const onMove = (e: PointerEvent) => {
      if (raf !== null) return;
      raf = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${px * max}deg) rotateX(${-py * max}deg) translateZ(0)`;
        raf = null;
      });
    };
    const onLeave = () => {
      card.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg)";
    };

    card.addEventListener("pointermove", onMove);
    card.addEventListener("pointerleave", onLeave);
    cleanups.push(() => {
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerleave", onLeave);
    });
  });

  return () => cleanups.forEach((fn) => fn());
}

/* ── Magnetic buttons ────────────────────────── */
export function initMagnetic(): Cleanup {
  if (prefersReducedMotion || !hasFinePointer()) return () => {};
  const cleanups: Cleanup[] = [];

  document.querySelectorAll<HTMLElement>(".magnetic").forEach((btn) => {
    const onMove = (e: PointerEvent) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.18}px, ${y * 0.28}px)`;
    };
    const onLeave = () => {
      btn.style.transform = "";
    };
    btn.addEventListener("pointermove", onMove);
    btn.addEventListener("pointerleave", onLeave);
    cleanups.push(() => {
      btn.removeEventListener("pointermove", onMove);
      btn.removeEventListener("pointerleave", onLeave);
    });
  });

  return () => cleanups.forEach((fn) => fn());
}

/* ── Animated counters ───────────────────────── */
export function initCounters(): Cleanup {
  const counters = document.querySelectorAll<HTMLElement>(".count");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        const target = parseInt(el.dataset.count || "0", 10);
        const dur = 1600;
        const t0 = performance.now();
        const frame = (t: number) => {
          const p = Math.min((t - t0) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = String(Math.round(target * eased));
          if (p < 1) requestAnimationFrame(frame);
        };
        requestAnimationFrame(frame);
        io.unobserve(el);
      });
    },
    { threshold: 0.6 }
  );
  counters.forEach((c) => io.observe(c));
  return () => io.disconnect();
}

/* ── Confidence bar fill ─────────────────────── */
export function initConfFill(): Cleanup {
  const fill = document.querySelector<HTMLElement>(".conf-fill");
  if (!fill) return () => {};
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          fill.style.width = (fill.dataset.target || "0") + "%";
          io.unobserve(fill);
        }
      });
    },
    { threshold: 0.4 }
  );
  io.observe(fill);
  return () => io.disconnect();
}

/* ── Pipeline light-up sequence ──────────────── */
export function initPipeline(): Cleanup {
  const pipeline = document.querySelector<HTMLElement>(".pipeline");
  if (!pipeline) return () => {};
  const nodes = pipeline.querySelectorAll<HTMLElement>(".pipe-node");
  const timers: number[] = [];
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        nodes.forEach((n, i) =>
          timers.push(window.setTimeout(() => n.classList.add("lit"), i * 260))
        );
        io.unobserve(pipeline);
      });
    },
    { threshold: 0.35 }
  );
  io.observe(pipeline);
  return () => {
    io.disconnect();
    timers.forEach((t) => clearTimeout(t));
  };
}
