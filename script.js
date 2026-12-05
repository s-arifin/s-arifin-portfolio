const root = document.documentElement;

// ---------------------------------------------------------------
// Header: shrinks once you scroll, hides when scrolling down,
// comes back when scrolling up.
// ---------------------------------------------------------------
const header = document.querySelector('.site-header');
const grid = document.querySelector('.grid-bg');
let lastY = window.scrollY;

function onScroll() {
  const y = window.scrollY;
  // Grid is fully visible at the top and gone after about 80% of a screen of scrolling
  const fade = Math.max(0, 1 - y / (window.innerHeight * 0.8));
  grid.style.setProperty('--grid-opacity', fade.toFixed(3));
  header.classList.toggle('is-scrolled', y > 20);
  if (Math.abs(y - lastY) < 6) return;
  const goingDown = y > lastY;
  header.classList.toggle('is-hidden', goingDown && y > 200 && !root.classList.contains('menu-open'));
  lastY = y;
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ---------------------------------------------------------------
// Mobile menu
// ---------------------------------------------------------------
const toggle = document.querySelector('.menu-toggle');
const drawer = document.getElementById('drawer');

function setMenu(open) {
  root.classList.toggle('menu-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  drawer.setAttribute('aria-hidden', String(!open));
}
toggle.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
window.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
window.matchMedia('(min-width: 769px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

// ---------------------------------------------------------------
// Experience tabs (arrow keys move between them)
// ---------------------------------------------------------------
const tabs = [...document.querySelectorAll('.jobs__tabs [role="tab"]')];
const highlight = document.querySelector('.jobs__highlight');

function moveHighlight() {
  const tab = tabs.find((t) => t.getAttribute('aria-selected') === 'true');
  if (!tab) return;
  const horizontal = getComputedStyle(tab.parentElement).flexDirection === 'row';
  if (horizontal) {
    highlight.style.width = `${tab.offsetWidth}px`;
    highlight.style.height = '2px';
    highlight.style.transform = `translate(${tab.offsetLeft}px, ${tab.offsetTop + tab.offsetHeight - 2}px)`;
  } else {
    highlight.style.width = '2px';
    highlight.style.height = `${tab.offsetHeight}px`;
    highlight.style.transform = `translateY(${tab.offsetTop}px)`;
  }
}

function selectTab(index, focus) {
  tabs.forEach((tab, i) => {
    const on = i === index;
    tab.setAttribute('aria-selected', String(on));
    tab.tabIndex = on ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !on;
  });
  if (focus) tabs[index].focus();
  moveHighlight();
}

tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectTab(i, false));
  tab.addEventListener('keydown', (e) => {
    const next = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!next) return;
    e.preventDefault();
    selectTab((i + next + tabs.length) % tabs.length, true);
  });
});
window.addEventListener('resize', moveHighlight);
moveHighlight();

// ---------------------------------------------------------------
// Scroll reveal: each section fades up as it comes into view
// ---------------------------------------------------------------
if (root.classList.contains('can-reveal') && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));
} else {
  root.classList.remove('can-reveal');
}

// ---------------------------------------------------------------
// Expanding reveal
//   1. The "SA" logo draws itself in the middle of the screen.
//   2. A dark frame fills the logo's box.
//   3. That small frame grows until it covers the whole screen,
//      matching the page underneath (same colour, same grid).
//   4. The intro layer fades away and the hero text comes in.
// Any click or key press skips straight to the end.
// ---------------------------------------------------------------
(function intro() {
  clearTimeout(window.__introFallback);
  if (!root.classList.contains('is-intro')) return;

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);

  const logo = document.querySelector('.intro-logo');
  const frame = document.querySelector('.intro-frame');
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  let done = false;

  function finish() {
    if (done) return;
    done = true;
    root.classList.remove('is-intro', 'is-playing', 'is-filling', 'is-expanding', 'is-revealing');
    frame.style.clipPath = '';
    window.removeEventListener('pointerdown', finish);
    window.removeEventListener('keydown', finish);
    moveHighlight();
  }

  window.addEventListener('pointerdown', finish);
  window.addEventListener('keydown', finish);

  async function run() {
    // Give the heading font a moment so the logo letters don't swap mid-animation.
    if (document.fonts && document.fonts.ready) {
      await Promise.race([document.fonts.ready, wait(700)]);
    }
    if (done) return;

    // 1. Draw the logo
    root.classList.add('is-playing');
    await wait(1250);
    if (done) return;

    // 2. Clip the full-screen frame to exactly where the logo's box is
    const l = logo.getBoundingClientRect();
    const top = l.top;
    const left = l.left;
    const right = window.innerWidth - l.right;
    const bottom = window.innerHeight - l.bottom;
    frame.style.clipPath = `inset(${top}px ${right}px ${bottom}px ${left}px round 12px)`;
    root.classList.add('is-filling');
    await wait(280);
    if (done) return;

    // 3. Grow the frame to cover the screen
    root.classList.add('is-expanding');
    frame.style.clipPath = 'inset(0px 0px 0px 0px round 0px)';
    await wait(1000);
    if (done) return;

    // 4. Fade out the intro layer and bring in the hero content
    root.classList.add('is-revealing');
    await wait(650);
    finish();
  }

  run();
})();
