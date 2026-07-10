/* ═══════════════════════════════════════════════
   Shamsul Arifin — Liquid Glass Portfolio · JS
   ═══════════════════════════════════════════════ */

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ── 0 · Theme system (toggle + picker) ──────── */
const getAccentRGB = () =>
  getComputedStyle(document.documentElement).getPropertyValue("--accent-rgb").trim() || "214, 168, 79";
let themeAccentRGB = getAccentRGB();

(() => {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const menu = document.getElementById("theme-menu");
  const items = menu ? [...menu.querySelectorAll("[data-set-theme]")] : [];

  function markActive() {
    const cur = root.getAttribute("data-theme") || "obsidian";
    items.forEach((b) => b.classList.toggle("active", b.dataset.setTheme === cur));
  }

  function setTheme(next) {
    const apply = () => {
      root.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
      themeAccentRGB = getAccentRGB();
      markActive();
    };
    // seamless crossfade where supported
    if (document.startViewTransition && !prefersReducedMotion) {
      document.startViewTransition(apply);
    } else {
      apply();
    }
  }

  if (toggleBtn && menu) {
    // tap the theme button → theme menu pops up
    toggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      menu.classList.toggle("open");
    });

    items.forEach((b) =>
      b.addEventListener("click", () => {
        setTheme(b.dataset.setTheme);
        menu.classList.remove("open");
      })
    );
    document.addEventListener("click", (e) => {
      if (!menu.contains(e.target) && !toggleBtn.contains(e.target)) menu.classList.remove("open");
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") menu.classList.remove("open");
    });
  }

  markActive();
})();

/* ── 1 · Neural network canvas background ────── */
(() => {
  const canvas = document.getElementById("neural-bg");
  const ctx = canvas.getContext("2d");
  let nodes = [];
  let w, h, dpr;
  const mouse = { x: -9999, y: -9999 };

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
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
  }

  function step() {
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
        const a = nodes[i], b = nodes[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < linkDist) {
          const alpha = (1 - dist / linkDist) * 0.14;
          ctx.strokeStyle = `rgba(${themeAccentRGB}, ${alpha})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    for (const n of nodes) {
      ctx.fillStyle = `rgba(${themeAccentRGB}, 0.5)`;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(step);
  }

  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  resize();
  if (!prefersReducedMotion) step();
})();

/* ── 2 · Cursor glow ─────────────────────────── */
(() => {
  const glow = document.querySelector(".cursor-glow");
  if (!glow || prefersReducedMotion || !window.matchMedia("(pointer: fine)").matches) return;
  let raf = null;
  window.addEventListener("pointermove", (e) => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";
      glow.style.opacity = "1";
      raf = null;
    });
  });
})();

/* ── 3 · Navbar behaviour ────────────────────── */
(() => {
  const nav = document.getElementById("navbar");
  const toggle = document.getElementById("nav-toggle");
  const links = document.getElementById("nav-links");

  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 40);
  }, { passive: true });

  toggle.addEventListener("click", () => {
    toggle.classList.toggle("open");
    links.classList.toggle("open");
  });
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      toggle.classList.remove("open");
      links.classList.remove("open");
    })
  );

  // active link highlighting
  const sections = [...document.querySelectorAll("section[id]")];
  const navAnchors = [...links.querySelectorAll("a")];
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navAnchors.forEach((a) =>
            a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`)
          );
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => spy.observe(s));
})();

/* ── 4 · Scroll reveal ───────────────────────── */
(() => {
  const revealEls = document.querySelectorAll(".reveal");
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
  revealEls.forEach((el) => io.observe(el));
})();

/* ── 5 · Typed rotating word in hero ─────────── */
(() => {
  const el = document.getElementById("typed");
  if (!el || prefersReducedMotion) return;
  const words = ["Machine Learning", "Neural Networks", "Data Pipelines", "AI Automation", "Smart APIs"];
  let wi = 0, ci = words[0].length, deleting = true;

  function tick() {
    const word = words[wi];
    if (deleting) {
      ci--;
      el.textContent = word.slice(0, ci);
      if (ci === 0) {
        deleting = false;
        wi = (wi + 1) % words.length;
        setTimeout(tick, 350);
        return;
      }
      setTimeout(tick, 38);
    } else {
      ci++;
      el.textContent = words[wi].slice(0, ci);
      if (ci === words[wi].length) {
        deleting = true;
        setTimeout(tick, 2600);
        return;
      }
      setTimeout(tick, 68);
    }
  }
  setTimeout(tick, 3000);
})();

/* ── 6 · 3D tilt cards ───────────────────────── */
(() => {
  if (prefersReducedMotion || !window.matchMedia("(pointer: fine)").matches) return;
  document.querySelectorAll(".tilt").forEach((card) => {
    const max = parseFloat(card.dataset.tiltMax || "6");
    let raf = null;

    card.addEventListener("pointermove", (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${px * max}deg) rotateX(${-py * max}deg) translateZ(0)`;
        raf = null;
      });
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg)";
    });
  });
})();

/* ── 7 · Magnetic buttons ────────────────────── */
(() => {
  if (prefersReducedMotion || !window.matchMedia("(pointer: fine)").matches) return;
  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.18}px, ${y * 0.28}px)`;
    });
    btn.addEventListener("pointerleave", () => {
      btn.style.transform = "";
    });
  });
})();

/* ── 8 · Hero neural network SVG ─────────────── */
(() => {
  const svg = document.getElementById("nn-svg");
  if (!svg) return;
  const NS = "http://www.w3.org/2000/svg";
  const layers = [
    { n: 4, x: 40, cls: "nn-node" },
    { n: 5, x: 150, cls: "nn-node dim" },
    { n: 3, x: 260, cls: "nn-node out" },
  ];
  const H = 170;
  const pts = layers.map((L) =>
    Array.from({ length: L.n }, (_, i) => ({
      x: L.x,
      y: (H / (L.n + 1)) * (i + 1),
      cls: L.cls,
    }))
  );

  const links = [];
  // links first (behind nodes)
  for (let l = 0; l < pts.length - 1; l++) {
    for (const a of pts[l]) {
      for (const b of pts[l + 1]) {
        const line = document.createElementNS(NS, "line");
        line.setAttribute("x1", a.x); line.setAttribute("y1", a.y);
        line.setAttribute("x2", b.x); line.setAttribute("y2", b.y);
        line.setAttribute("class", "nn-link");
        svg.appendChild(line);
        links.push(line);
      }
    }
  }
  for (const layer of pts) {
    for (const p of layer) {
      const c = document.createElementNS(NS, "circle");
      c.setAttribute("cx", p.x); c.setAttribute("cy", p.y);
      c.setAttribute("r", 6);
      c.setAttribute("class", p.cls);
      svg.appendChild(c);
    }
  }

  // pulse random forward paths
  if (!prefersReducedMotion) {
    setInterval(() => {
      const lit = [];
      for (let k = 0; k < 3; k++) lit.push(links[Math.floor(Math.random() * links.length)]);
      lit.forEach((l) => l.classList.add("lit"));
      setTimeout(() => lit.forEach((l) => l.classList.remove("lit")), 650);
    }, 900);
  }
})();

/* ── 9 · Counters + confidence bar ───────────── */
(() => {
  const counters = document.querySelectorAll(".count");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        const dur = 1600;
        const t0 = performance.now();
        function frame(t) {
          const p = Math.min((t - t0) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased);
          if (p < 1) requestAnimationFrame(frame);
        }
        requestAnimationFrame(frame);
        io.unobserve(el);
      });
    },
    { threshold: 0.6 }
  );
  counters.forEach((c) => io.observe(c));

  const fill = document.querySelector(".conf-fill");
  if (fill) {
    const fio = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            fill.style.width = fill.dataset.target + "%";
            fio.unobserve(fill);
          }
        });
      },
      { threshold: 0.4 }
    );
    fio.observe(fill);
  }
})();

/* ── 10 · Pipeline light-up sequence ─────────── */
(() => {
  const pipeline = document.querySelector(".pipeline");
  if (!pipeline) return;
  const nodes = pipeline.querySelectorAll(".pipe-node");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        nodes.forEach((n, i) => setTimeout(() => n.classList.add("lit"), i * 260));
        io.unobserve(pipeline);
      });
    },
    { threshold: 0.35 }
  );
  io.observe(pipeline);
})();

/* ── 11 · Footer year ────────────────────────── */
document.getElementById("year").textContent = new Date().getFullYear();
