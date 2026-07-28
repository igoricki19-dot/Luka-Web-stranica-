import { useLayoutEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

/**
 * Apple "Liquid Glass" bottom tab bar.
 *
 * Zero dependencies beyond React — the styles ship inside this file, so the
 * component can be dropped into any React app (Vite, Next, Expo Web, CRA)
 * without touching the host project's CSS pipeline or Tailwind config.
 *
 * The glass is built from four stacked layers, which is what actually sells
 * the effect at this size:
 *   1. backdrop-filter  — blur + saturation boost = the material itself
 *   2. tint             — a faint white gradient so the pill reads as a solid object
 *   3. specular edge    — inset highlights: bright top-left, dim bottom-right
 *   4. drop shadow      — separates the capsule from the content behind it
 *
 * (A real SVG feDisplacementMap refraction pass is deliberately left out: it
 * only lands in Chromium, and at a 64px capsule the edge highlights read as
 * glass more convincingly than the distortion does.)
 */

export type TabKey = "voznje" | "karte" | "povijest" | "profil";

type Tab = {
  key: TabKey;
  label: string;
  icon: (active: boolean) => ReactNode;
};

type GlassTabBarProps = {
  /** Currently selected tab. Leave undefined to let the bar manage its own state. */
  value?: TabKey;
  onChange?: (key: TabKey) => void;
  /** "auto" follows the OS appearance via prefers-color-scheme. */
  theme?: "light" | "dark" | "auto";
};

/* ------------------------------------------------------------------ icons */
/* Stroke-based, SF Symbols proportions. Weight thickens on the active tab
   instead of swapping to a filled variant — keeps the silhouette stable
   while the lens slides underneath. */

const stroke = (active: boolean) => ({
  fill: "none",
  stroke: "currentColor",
  strokeWidth: active ? 2 : 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

const ICONS = {
  voznje: (active: boolean) => (
    <svg viewBox="0 0 24 24" width="23" height="23" {...stroke(active)}>
      <path d="M5 17h14M5 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm18 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z" />
      <path d="M3 17v-4.2a2 2 0 0 1 .32-1.08l2.3-3.55A2 2 0 0 1 7.3 7.25h9.4a2 2 0 0 1 1.68.92l2.3 3.55A2 2 0 0 1 21 12.8V17" />
      <path d="M6.5 11.5h11" />
    </svg>
  ),
  karte: (active: boolean) => (
    <svg viewBox="0 0 24 24" width="23" height="23" {...stroke(active)}>
      <path d="M3 8.5V7a1.5 1.5 0 0 1 1.5-1.5h15A1.5 1.5 0 0 1 21 7v1.5a2.4 2.4 0 0 0 0 4.8V17a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17v-3.7a2.4 2.4 0 0 0 0-4.8Z" />
      <path d="M14 5.5v13" strokeDasharray="2.2 2.4" />
    </svg>
  ),
  povijest: (active: boolean) => (
    <svg viewBox="0 0 24 24" width="23" height="23" {...stroke(active)}>
      <path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1" />
      <path d="M3.2 4.6v4h4" />
      <path d="M12 7.6V12l3 1.9" />
    </svg>
  ),
  profil: (active: boolean) => (
    <svg viewBox="0 0 24 24" width="23" height="23" {...stroke(active)}>
      <circle cx="12" cy="8.2" r="3.7" />
      <path d="M4.8 19.4a7.4 7.4 0 0 1 14.4 0" />
    </svg>
  ),
};

const TABS: Tab[] = [
  { key: "voznje", label: "Vožnje", icon: ICONS.voznje },
  { key: "karte", label: "Karte", icon: ICONS.karte },
  { key: "povijest", label: "Povijest", icon: ICONS.povijest },
  { key: "profil", label: "Profil", icon: ICONS.profil },
];

/* ----------------------------------------------------------------- styles */

const CSS = `
.lgtb-root {
  position: fixed;
  left: 50%;
  bottom: calc(env(safe-area-inset-bottom, 0px) + 14px);
  transform: translateX(-50%);
  z-index: 60;

  width: min(calc(100% - 28px), 430px);
  padding: 7px;
  border-radius: 30px;

  display: flex;
  align-items: stretch;
  isolation: isolate;
  -webkit-tap-highlight-color: transparent;

  /* Layer 1 — the material. saturate() is what stops the blur looking grey. */
  -webkit-backdrop-filter: blur(26px) saturate(180%) brightness(1.06);
  backdrop-filter: blur(26px) saturate(180%) brightness(1.06);

  /* Layer 2 — tint: brighter at the top edge, where light would enter. */
  background:
    linear-gradient(to bottom, rgba(255,255,255,0.62), rgba(255,255,255,0.34));
  border: 0.5px solid rgba(255,255,255,0.7);

  /* Layers 3 + 4 — specular edge and float shadow. */
  box-shadow:
    inset 0 1px 0.5px rgba(255,255,255,0.95),
    inset 0 -1px 0.5px rgba(0,0,0,0.045),
    inset 1px 0 1px rgba(255,255,255,0.4),
    0 1px 1px rgba(0,0,0,0.04),
    0 8px 24px rgba(0,0,0,0.10),
    0 18px 50px rgba(0,0,0,0.10);
}

/* Hairline that catches the light along the top curve of the capsule. */
.lgtb-root::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 0.5px;
  background: linear-gradient(
    to bottom,
    rgba(255,255,255,0.95) 0%,
    rgba(255,255,255,0.25) 32%,
    rgba(255,255,255,0) 62%,
    rgba(255,255,255,0.35) 100%
  );
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  mask-composite: exclude;
  pointer-events: none;
}

/* The sliding lens behind the active tab — a second, denser piece of glass. */
.lgtb-lens {
  position: absolute;
  top: 7px;
  left: 0;
  height: calc(100% - 14px);
  border-radius: 24px;
  pointer-events: none;
  z-index: 0;

  background: linear-gradient(
    to bottom,
    rgba(255,255,255,0.85),
    rgba(255,255,255,0.55)
  );
  box-shadow:
    inset 0 1px 1px rgba(255,255,255,1),
    inset 0 -1px 1px rgba(0,0,0,0.05),
    0 2px 6px rgba(0,0,0,0.09),
    0 6px 14px rgba(0,0,0,0.07);

  /* Slight overshoot on the spring — the "liquid" part of liquid glass. */
  transition:
    transform 0.52s cubic-bezier(0.34, 1.42, 0.5, 1),
    width 0.52s cubic-bezier(0.34, 1.42, 0.5, 1);
}

/* Momentary horizontal stretch while travelling, like surface tension. */
.lgtb-lens[data-sliding="true"] { transform: var(--lgtb-x) scaleX(1.07); }

.lgtb-tab {
  position: relative;
  z-index: 1;
  flex: 1 1 0;
  min-width: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  padding: 8px 4px 7px;
  border-radius: 24px;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;

  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter",
    system-ui, sans-serif;
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.005em;
  color: rgba(60, 60, 67, 0.62);

  transition: color 0.28s ease, transform 0.28s cubic-bezier(0.32, 0.72, 0, 1);
}

.lgtb-tab:active { transform: scale(0.94); }
.lgtb-tab:focus-visible {
  outline: 2px solid rgba(0, 122, 255, 0.85);
  outline-offset: 1px;
}

.lgtb-tab[data-active="true"] {
  color: rgba(0, 0, 0, 0.88);
  font-weight: 600;
}

.lgtb-tab svg {
  transition: transform 0.42s cubic-bezier(0.34, 1.42, 0.5, 1);
}
.lgtb-tab[data-active="true"] svg {
  transform: translateY(-0.5px) scale(1.04);
}

.lgtb-label {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* --------------------------------------------------------------- dark mode */

.lgtb-root[data-theme="dark"] {
  background: linear-gradient(
    to bottom,
    rgba(255,255,255,0.13),
    rgba(255,255,255,0.06)
  );
  border-color: rgba(255,255,255,0.14);
  box-shadow:
    inset 0 1px 0.5px rgba(255,255,255,0.28),
    inset 0 -1px 0.5px rgba(0,0,0,0.4),
    0 8px 24px rgba(0,0,0,0.44),
    0 18px 50px rgba(0,0,0,0.34);
}
.lgtb-root[data-theme="dark"]::before {
  background: linear-gradient(
    to bottom,
    rgba(255,255,255,0.42) 0%,
    rgba(255,255,255,0.08) 40%,
    rgba(255,255,255,0) 70%,
    rgba(255,255,255,0.12) 100%
  );
}
.lgtb-root[data-theme="dark"] .lgtb-lens {
  background: linear-gradient(
    to bottom,
    rgba(255,255,255,0.22),
    rgba(255,255,255,0.10)
  );
  box-shadow:
    inset 0 1px 1px rgba(255,255,255,0.34),
    inset 0 -1px 1px rgba(0,0,0,0.22),
    0 4px 12px rgba(0,0,0,0.34);
}
.lgtb-root[data-theme="dark"] .lgtb-tab { color: rgba(235, 235, 245, 0.58); }
.lgtb-root[data-theme="dark"] .lgtb-tab[data-active="true"] { color: #fff; }

@media (prefers-reduced-motion: reduce) {
  .lgtb-lens, .lgtb-tab, .lgtb-tab svg { transition-duration: 0.01ms; }
}

/* Fallback for browsers without backdrop-filter — opaque instead of muddy. */
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .lgtb-root { background: rgba(250, 250, 252, 0.94); }
  .lgtb-root[data-theme="dark"] { background: rgba(28, 28, 30, 0.94); }
}
`;

let styleInjected = false;

function useGlassStyles() {
  useLayoutEffect(() => {
    if (styleInjected || typeof document === "undefined") return;
    const el = document.createElement("style");
    el.dataset.lgtb = "";
    el.textContent = CSS;
    document.head.appendChild(el);
    styleInjected = true;
  }, []);
}

/* -------------------------------------------------------------- component */

export default function GlassTabBar({
  value,
  onChange,
  theme = "auto",
}: GlassTabBarProps) {
  useGlassStyles();

  const [internal, setInternal] = useState<TabKey>("voznje");
  const active = value ?? internal;

  const [resolvedTheme, setResolvedTheme] = useState<"light" | "dark">(
    theme === "auto" ? "light" : theme
  );
  const [lens, setLens] = useState({ x: 0, w: 0 });
  const [sliding, setSliding] = useState(false);

  const rootRef = useRef<HTMLElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useLayoutEffect(() => {
    if (theme !== "auto") {
      setResolvedTheme(theme);
      return;
    }
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => setResolvedTheme(mq.matches ? "dark" : "light");
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [theme]);

  /* Measure the active button rather than assuming equal widths, so the lens
     stays correct if a label is translated to something longer. */
  useLayoutEffect(() => {
    const measure = () => {
      const el = tabRefs.current[active];
      if (el) setLens({ x: el.offsetLeft, w: el.offsetWidth });
    };
    measure();

    const ro = new ResizeObserver(measure);
    if (rootRef.current) ro.observe(rootRef.current);
    return () => ro.disconnect();
  }, [active]);

  const select = (key: TabKey) => {
    if (key === active) return;
    setSliding(true);
    window.setTimeout(() => setSliding(false), 260);
    if (value === undefined) setInternal(key);
    onChange?.(key);
  };

  const lensTransform = `translateX(${lens.x}px)`;

  return (
    <nav
      ref={rootRef}
      className="lgtb-root"
      data-theme={resolvedTheme}
      aria-label="Glavna navigacija"
    >
      <span
        className="lgtb-lens"
        data-sliding={sliding}
        style={{
          width: lens.w,
          transform: lensTransform,
          // Consumed by the [data-sliding] rule so the stretch composes with
          // the translate instead of replacing it.
          ["--lgtb-x" as string]: lensTransform,
        }}
      />

      {TABS.map((tab) => {
        const isActive = tab.key === active;
        return (
          <button
            key={tab.key}
            ref={(el) => {
              tabRefs.current[tab.key] = el;
            }}
            type="button"
            className="lgtb-tab"
            data-active={isActive}
            aria-current={isActive ? "page" : undefined}
            onClick={() => select(tab.key)}
          >
            {tab.icon(isActive)}
            <span className="lgtb-label">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
