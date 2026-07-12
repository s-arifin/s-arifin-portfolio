import { prefersReducedMotion } from "./motion";

export type Theme = "obsidian" | "light" | "mono";

export const THEME_CYCLE: Theme[] = ["obsidian", "light", "mono"];

const getAccentRGB = (): string =>
  getComputedStyle(document.documentElement)
    .getPropertyValue("--accent-rgb")
    .trim() || "124, 255, 155";

/** Mutable accent colour shared with the canvas background (read every frame). */
export const themeAccent = { rgb: "124, 255, 155" };

export function currentTheme(): Theme {
  const t = document.documentElement.getAttribute("data-theme");
  return THEME_CYCLE.includes(t as Theme) ? (t as Theme) : "obsidian";
}

export function nextTheme(cur: Theme): Theme {
  return THEME_CYCLE[(THEME_CYCLE.indexOf(cur) + 1) % THEME_CYCLE.length];
}

export function applyTheme(next: Theme, onApplied?: () => void): void {
  const apply = () => {
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    themeAccent.rgb = getAccentRGB();
    onApplied?.();
  };
  // seamless crossfade where supported
  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => void;
  };
  if (doc.startViewTransition && !prefersReducedMotion) {
    doc.startViewTransition(apply);
  } else {
    apply();
  }
}

export function syncAccentFromDOM(): void {
  themeAccent.rgb = getAccentRGB();
}
