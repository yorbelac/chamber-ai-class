"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { AI_NAME, useOs, type Ai, type Os } from "./os";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type DeckCtx = {
  os: Os;
  setOs: (o: Os) => void;
  ai: Ai;
  setAi: (a: Ai) => void;
  /** How many of this slide's reveal steps are showing. */
  build: number;
  host: string;
  /** Jump to another slide by id. */
  jump: (id: string) => void;
};

export type Slide = {
  id: string;
  label: string;
  only?: Os;
  /** Show this slide only for one assistant. */
  onlyAi?: Ai;
  /** Number of extra "clicks" this slide reveals before moving on. */
  builds?: number;
  render: (c: DeckCtx) => ReactNode;
};

/* ------------------------------------------------------------------ */
/* Building blocks for slides                                          */
/* ------------------------------------------------------------------ */

export const heading = "font-sans font-semibold tracking-[-0.04em] leading-[1.02] text-deck-fg";
export const body = "text-[clamp(1.1rem,1.75vw,1.8rem)] leading-relaxed text-deck-fg-2";
export const glass = "border border-deck-border bg-deck-panel backdrop-blur-xl";

const subscribe = () => () => {};
function useHost() {
  return useSyncExternalStore(subscribe, () => window.location.host, () => "this-site");
}

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span
      className={`${glass} inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-[clamp(0.72rem,0.95vw,0.95rem)] font-medium uppercase tracking-[0.16em] text-deck-fg-2`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-deck-accent shadow-[0_0_12px_var(--deck-accent)]" />
      {children}
    </span>
  );
}

export function Address({ children }: { children: ReactNode }) {
  return (
    <span className={`${glass} whitespace-nowrap rounded-lg px-2.5 py-0.5 font-mono text-[0.9em] text-deck-fg`}>
      {children}
    </span>
  );
}

export const B = ({ children }: { children: ReactNode }) => <b className="font-semibold text-deck-fg">{children}</b>;

export const G = ({ children }: { children: ReactNode }) => <span className="deck-gradient-text">{children}</span>;

/** External link that also shows its address, since a projector audience can't click. */
export function Go({ href, children, secondary }: { href: string; children: ReactNode; secondary?: boolean }) {
  const shown = href.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center gap-4 rounded-2xl py-2.5 pl-6 pr-2.5 text-[clamp(1rem,1.3vw,1.3rem)] font-semibold transition hover:-translate-y-0.5 ${
        secondary
          ? `${glass} text-deck-fg hover:bg-deck-panel-2`
          : "bg-deck-accent text-white shadow-[0_10px_40px_-10px_var(--deck-accent)] hover:brightness-110"
      }`}
    >
      {children}
      <span
        className={`rounded-xl px-3 py-1 font-mono text-[0.78em] font-medium ${
          secondary ? "bg-deck-panel-2 text-deck-fg-2" : "bg-black/15 text-white/90"
        }`}
      >
        {shown}
      </span>
    </a>
  );
}

/** Internal link styled like a deck button. */
export function DeckLink({ href, children, secondary }: { href: string; children: ReactNode; secondary?: boolean }) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-3 rounded-2xl px-7 py-3.5 text-[clamp(1.05rem,1.4vw,1.4rem)] font-semibold transition hover:-translate-y-0.5 ${
        secondary
          ? `${glass} text-deck-fg hover:bg-deck-panel-2`
          : "bg-deck-accent text-white shadow-[0_10px_40px_-10px_var(--deck-accent)] hover:brightness-110"
      }`}
    >
      {children}
    </Link>
  );
}

export function Callout({ icon, children }: { icon: string; children: ReactNode }) {
  return (
    <div
      className={`${glass} flex max-w-[52ch] items-start gap-4 rounded-2xl p-[clamp(1rem,1.5vw,1.5rem)] text-[clamp(1rem,1.4vw,1.4rem)] leading-relaxed text-deck-fg-2`}
    >
      <span className="grid h-[2em] w-[2em] shrink-0 place-items-center rounded-xl bg-deck-panel-2 text-[1em]">{icon}</span>
      <div className="pt-[0.2em]">{children}</div>
    </div>
  );
}

/** Copy text, falling back to the legacy API where the async clipboard isn't allowed (plain-http pages). */
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  }
}

function CopyPill({ text, label = "Copy message" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        if (!(await copyText(text))) return;
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }}
      className={`rounded-2xl px-6 py-3 text-[clamp(0.95rem,1.15vw,1.15rem)] font-semibold transition ${
        copied
          ? "bg-emerald-500 text-white"
          : "bg-deck-accent text-white shadow-[0_10px_40px_-10px_var(--deck-accent)] hover:brightness-110"
      }`}
    >
      {copied ? "✓ Copied" : label}
    </button>
  );
}

/** A message to paste into Claude, shown as an app window. [BRACKETS] are highlighted as fill-ins. */
export function PromptWindow({
  text,
  size = "lg",
  hint,
  to = "Claude",
}: {
  text: string;
  size?: "md" | "lg";
  hint?: ReactNode;
  /** Who the message is for, shown in the window's title bar. */
  to?: string;
}) {
  const fillIn = /(\[[^\]]+\]|https:\/\/YOUR-SITE\.com)/g;
  const parts = text.split(fillIn);
  return (
    <div className={`${glass} overflow-hidden rounded-3xl shadow-[0_40px_120px_-40px_var(--deck-glow-a)]`}>
      <div className="flex items-center gap-2 border-b border-deck-border px-5 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-xs font-medium text-deck-fg-3">Message to {to}</span>
      </div>
      <div className="p-[clamp(1.25rem,2.2vw,2.5rem)]">
        <p
          className={`font-mono leading-relaxed text-deck-fg ${
            size === "lg" ? "text-[clamp(1rem,1.65vw,1.65rem)]" : "text-[clamp(0.92rem,1.3vw,1.35rem)]"
          }`}
        >
          <span className="text-deck-accent">›</span>{" "}
          {parts.map((p, i) =>
            i % 2 === 1 ? (
              <span key={i} className="rounded-md bg-deck-accent/15 px-1 text-deck-accent">
                {p}
              </span>
            ) : (
              <span key={i}>{p}</span>
            ),
          )}
          <span className="deck-caret ml-1 inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-deck-accent" />
        </p>
        <div className="mt-[3vh] flex flex-wrap items-center gap-4">
          <CopyPill text={text} />
          {hint && <span className="text-[clamp(0.9rem,1.1vw,1.1rem)] text-deck-fg-3">{hint}</span>}
        </div>
      </div>
    </div>
  );
}

/** Cards that appear one per click. Unrevealed cards show as dashed placeholders. */
export function RevealCards({
  items,
  build,
}: {
  items: { icon: string; title: string; text: string; foot?: string }[];
  build: number;
}) {
  return (
    <ol className="grid gap-[1.4vw] md:grid-cols-2 lg:grid-cols-3">
      {items.map((m, i) => {
        const shown = i < build;
        const latest = i === build - 1;
        return (
          <li
            key={m.title}
            className={`relative rounded-2xl border p-[clamp(1rem,1.5vw,1.6rem)] backdrop-blur-xl transition-[box-shadow,border-color] duration-500 ${
              shown
                ? `build-in bg-deck-panel ${
                    latest
                      ? "border-deck-accent shadow-[0_0_0_1px_var(--deck-accent),0_24px_70px_-30px_var(--deck-accent)]"
                      : "border-deck-border"
                  }`
                : "border-dashed border-deck-fg-3/40"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className={`text-[clamp(1.4rem,2vw,2.2rem)] ${shown ? "" : "opacity-0"}`}>{m.icon}</span>
              <span className="font-mono text-[clamp(0.75rem,0.9vw,0.95rem)] text-deck-fg-3">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <div className={shown ? "" : "invisible"}>
              <p className="mt-3 text-[clamp(1.05rem,1.45vw,1.55rem)] font-semibold tracking-tight text-deck-fg">{m.title}</p>
              <p className="mt-1.5 text-[clamp(0.9rem,1.1vw,1.2rem)] leading-relaxed text-deck-fg-2">{m.text}</p>
              {m.foot && (
                <p className="mt-3 border-t border-deck-border pt-2.5 text-[clamp(0.78rem,0.9vw,0.95rem)] font-medium text-deck-accent">
                  {m.foot}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function RevealCounter({ build, total }: { build: number; total: number }) {
  return (
    <p className="font-sans text-[clamp(1.5rem,2.6vw,3rem)] font-semibold tabular-nums tracking-tight">
      <G>{build}</G>
      <span className="text-deck-fg-3"> / {total}</span>
    </p>
  );
}

/* ------------------------------------------------------------------ */
/* Player                                                              */
/* ------------------------------------------------------------------ */

const MODE_KEY = "launchpad-deck-mode";
type Mode = "dark" | "light";

const NAV = [
  { href: "/start", label: "Set up" },
  { href: "/build", label: "Build" },
  { href: "/help", label: "Help" },
];

/** Find the current slide; if it was filtered out (e.g. "Git" after switching to Mac), use the next one. */
function resolveIndex(all: Slide[], slides: Slide[], id: string) {
  const i = slides.findIndex((s) => s.id === id);
  if (i !== -1) return i;
  const pos = all.findIndex((s) => s.id === id);
  return Math.max(0, slides.findIndex((s) => all.indexOf(s) > pos));
}

export function Deck({
  slides: all,
  title,
  current,
  osAware = false,
}: {
  slides: Slide[];
  title: string;
  /** Which nav item is this deck. */
  current: string;
  /** Show the Mac/Windows and Claude/Codex switches (and let M/W keys change the OS). */
  osAware?: boolean;
}) {
  const { os, setOs, ai, setAi } = useOs();
  const host = useHost();
  const slides = all.filter((s) => (!s.only || s.only === os) && (!s.onlyAi || s.onlyAi === ai));

  const [id, setId] = useState(all[0].id);
  const [build, setBuild] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [mode, setModeState] = useState<Mode>("dark");
  const [blank, setBlank] = useState(false);
  const [idle, setIdle] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  const index = resolveIndex(all, slides, id);
  const slide = slides[index];
  const maxBuild = slide.builds ?? 0;

  const setMode = (m: Mode) => {
    localStorage.setItem(MODE_KEY, m);
    setModeState(m);
  };

  const go = (to: number, toBuild = 0) => {
    const clamped = Math.max(0, Math.min(slides.length - 1, to));
    setDir(clamped >= index ? 1 : -1);
    setId(slides[clamped].id);
    setBuild(toBuild);
  };

  const jump = (target: string) => {
    const i = slides.findIndex((s) => s.id === target);
    if (i !== -1) go(i);
  };

  const next = () => {
    if (build < maxBuild) setBuild(build + 1);
    else if (index < slides.length - 1) go(index + 1);
  };

  const prev = () => {
    if (build > 0) setBuild(build - 1);
    else if (index > 0) go(index - 1, slides[index - 1].builds ?? 0);
  };

  const toggleFullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void document.documentElement.requestFullscreen?.();
  };

  // Restore slide (from #slide-id) and color mode once; keep the URL in sync after.
  const hydrated = useRef(false);
  useEffect(() => {
    // Only once: the URL sync below may already have rewritten the hash by a second (Strict Mode) run.
    if (hydrated.current) return;
    hydrated.current = true;
    const fromHash = decodeURIComponent(window.location.hash.slice(1));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate from the browser once
    if (all.some((s) => s.id === fromHash)) setId(fromHash);
    if (localStorage.getItem(MODE_KEY) === "light") setModeState("light");
  }, [all]);
  useEffect(() => {
    window.history.replaceState(null, "", `#${slide.id}`);
  }, [slide.id]);
  // Follow hash links / edits made while the deck is open (replaceState above doesn't fire this).
  useEffect(() => {
    const onHash = () => {
      const target = decodeURIComponent(window.location.hash.slice(1));
      if (all.some((s) => s.id === target)) {
        setId(target);
        setBuild(0);
      }
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [all]);

  // Take over the screen: no page scroll behind the slides.
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onFs = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFs);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("fullscreenchange", onFs);
    };
  }, []);

  // Hide the controls and cursor when the presenter isn't touching the mouse.
  const idleTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => {
    // Touch screens have no hover to bring controls back, so keep them visible there.
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const wake = () => {
      setIdle(false);
      clearTimeout(idleTimer.current);
      idleTimer.current = setTimeout(() => setIdle(true), 2500);
    };
    wake();
    window.addEventListener("mousemove", wake);
    window.addEventListener("pointerdown", wake);
    return () => {
      clearTimeout(idleTimer.current);
      window.removeEventListener("mousemove", wake);
      window.removeEventListener("pointerdown", wake);
    };
  }, []);

  // Keyboard + presentation clickers (which send arrows / PageUp / PageDown / B / .)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const onControl = (e.target as HTMLElement).closest("button, a, input, textarea, select");
      if (blank) {
        e.preventDefault();
        setBlank(false);
        return;
      }
      switch (e.key) {
        case "ArrowRight":
        case "ArrowDown":
        case "PageDown":
          e.preventDefault();
          next();
          break;
        case " ":
        case "Enter":
          if (onControl) return; // let the focused button do its own thing
          e.preventDefault();
          if (e.shiftKey) prev();
          else next();
          break;
        case "ArrowLeft":
        case "ArrowUp":
        case "PageUp":
        case "Backspace":
          e.preventDefault();
          prev();
          break;
        case "Home":
          e.preventDefault();
          go(0);
          break;
        case "End":
          e.preventDefault();
          go(slides.length - 1);
          break;
        case "f":
        case "F":
          toggleFullscreen();
          break;
        case "t":
        case "T":
          setMode(mode === "dark" ? "light" : "dark");
          break;
        case "b":
        case "B":
        case ".":
          setBlank(true);
          break;
        case "m":
        case "M":
          if (osAware) setOs("mac");
          break;
        case "w":
        case "W":
          if (osAware) setOs("windows");
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Swipe on touch screens.
  const touchX = useRef<number | null>(null);

  const fade = `transition-opacity duration-500 ${idle ? "pointer-events-none opacity-0" : "opacity-100"}`;
  const ctrl = "text-deck-fg-2 hover:text-deck-fg hover:bg-deck-panel-2";
  const progress = (index + (maxBuild ? build / (maxBuild + 1) : 0)) / Math.max(1, slides.length - 1);
  const upcoming = build < maxBuild ? "Reveal next" : slides[index + 1]?.label;

  // Background glows drift to a new spot on every slide.
  const t = index / Math.max(1, slides.length - 1);
  const glowA = { left: `${-15 + 55 * t}%`, top: `${-30 + 25 * Math.sin(index * 1.3)}%` };
  const glowB = { right: `${-20 + 45 * (1 - t)}%`, bottom: `${-35 + 20 * Math.cos(index * 1.1)}%` };

  return (
    <div
      data-mode={mode}
      data-ai={ai}
      className={`deck fixed inset-0 z-50 overflow-hidden bg-deck-bg font-sans text-deck-fg transition-colors duration-500 ${
        idle ? "cursor-none" : ""
      }`}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
        touchX.current = null;
      }}
      role="region"
      aria-roledescription="slideshow"
      aria-label={title}
    >
      {/* Ambient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div
          className="absolute h-[70vmax] w-[70vmax] rounded-full blur-[120px] transition-all duration-[1400ms] ease-out"
          style={{ ...glowA, background: "radial-gradient(circle, var(--deck-glow-a), transparent 65%)" }}
        />
        <div
          className="absolute h-[60vmax] w-[60vmax] rounded-full blur-[120px] transition-all duration-[1400ms] ease-out"
          style={{ ...glowB, background: "radial-gradient(circle, var(--deck-glow-b), transparent 65%)" }}
        />
        <div className="deck-dots absolute inset-0" />
      </div>

      {/* Top progress hairline (always visible) */}
      <div className="absolute inset-x-0 top-0 z-20 h-[3px] bg-deck-border">
        <div
          className="h-full bg-gradient-to-r from-deck-accent to-deck-accent-2 shadow-[0_0_16px_var(--deck-accent)] transition-[width] duration-500 ease-out"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      {/* Top bar */}
      <header className={`absolute inset-x-0 top-0 z-10 flex items-center gap-4 px-5 pt-4 ${fade}`}>
        <Link href="/" className={`${glass} flex shrink-0 items-center gap-2.5 rounded-2xl py-1.5 pl-1.5 pr-4`} aria-label="Launchpad home">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-deck-accent to-deck-accent-2 text-white">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M12 3c3 2.5 4.5 6 4.5 10l-2 3h-5l-2-3C7.5 9 9 5.5 12 3Z" />
              <path d="M9.5 16 8 20.5M14.5 16l1.5 4.5" />
              <circle cx="12" cy="10" r="1.6" />
            </svg>
          </span>
          <span className="hidden text-sm font-semibold tracking-tight sm:inline">Launchpad</span>
        </Link>

        <nav className="hidden min-w-0 flex-1 justify-center xl:flex" aria-label="Slides">
          <div className={`${glass} flex items-center gap-0.5 overflow-x-auto rounded-2xl p-1`}>
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => go(i, i < index ? (s.builds ?? 0) : 0)}
                aria-current={i === index ? "step" : undefined}
                className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                  i === index
                    ? "bg-deck-fg text-deck-bg"
                    : i < index
                      ? "text-deck-fg-2 hover:bg-deck-panel-2 hover:text-deck-fg"
                      : "text-deck-fg-3 hover:bg-deck-panel-2 hover:text-deck-fg"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </nav>

        <div className={`${glass} ml-auto flex shrink-0 items-center gap-1 rounded-2xl p-1 xl:ml-0`}>
          {osAware && (
            <>
              {/* Codex's steps are the same on Mac and Windows, so the OS switch only shows for Claude. */}
              {ai === "claude" && (["mac", "windows"] as const).map((o) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => setOs(o)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                    os === o ? "bg-deck-fg text-deck-bg" : ctrl
                  }`}
                >
                  {o === "mac" ? "Mac" : "Windows"}
                </button>
              ))}
              {ai === "claude" && <span className="mx-1 h-5 w-px bg-deck-border" />}
              {(["claude", "codex"] as const).map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setAi(a)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                    ai === a ? "bg-deck-fg text-deck-bg" : ctrl
                  }`}
                >
                  {AI_NAME[a]}
                </button>
              ))}
              <span className="mx-1 h-5 w-px bg-deck-border" />
            </>
          )}
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={n.href === current ? "page" : undefined}
              className={`hidden rounded-xl px-3 py-1.5 text-xs font-medium transition md:inline-block ${
                n.href === current ? "text-deck-accent" : ctrl
              }`}
            >
              {n.label}
            </Link>
          ))}
          <span className="mx-1 hidden h-5 w-px bg-deck-border md:block" />
          <button
            type="button"
            onClick={() => setMode(mode === "dark" ? "light" : "dark")}
            title={mode === "dark" ? "Light mode (T)" : "Dark mode (T)"}
            aria-label={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className={`grid h-8 w-8 place-items-center rounded-xl transition ${ctrl}`}
          >
            {mode === "dark" ? (
              <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
                <circle cx="10" cy="10" r="3.5" />
                <path d="M10 2v1.5M10 16.5V18M2 10h1.5M16.5 10H18M4.3 4.3l1.1 1.1M14.6 14.6l1.1 1.1M4.3 15.7l1.1-1.1M14.6 5.4l1.1-1.1" />
              </svg>
            ) : (
              <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden>
                <path d="M16.5 12.5A7 7 0 0 1 7.5 3.5a7 7 0 1 0 9 9Z" />
              </svg>
            )}
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            title="Full screen (F)"
            aria-label={fullscreen ? "Exit full screen" : "Full screen"}
            className={`grid h-8 w-8 place-items-center rounded-xl transition ${ctrl}`}
          >
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              {fullscreen ? (
                <path d="M8 3v5H3M12 3v5h5M8 17v-5H3M12 17v-5h5" />
              ) : (
                <path d="M3 8V3h5M17 8V3h-5M3 12v5h5M17 12v5h-5" />
              )}
            </svg>
          </button>
        </div>
      </header>

      {/* Stage */}
      <div className="absolute inset-0 flex items-start justify-center overflow-y-auto px-[6vw] pb-28 pt-24">
        <div key={slide.id} className={`my-auto w-full max-w-[96rem] ${dir === 1 ? "slide-in-next" : "slide-in-prev"}`}>
          {slide.render({ os, setOs, ai, setAi, build, host, jump })}
        </div>
      </div>

      {/* Bottom dock */}
      <footer className={`absolute inset-x-0 bottom-5 z-10 flex items-end justify-center px-5 ${fade}`}>
        <p className="absolute bottom-2 left-5 hidden items-center gap-1.5 text-xs text-deck-fg-3 xl:flex">
          <Kbd>←</Kbd>
          <Kbd>→</Kbd> move <span className="mx-1">·</span> <Kbd>F</Kbd> full screen <span className="mx-1">·</span>
          <Kbd>T</Kbd> theme <span className="mx-1">·</span> <Kbd>B</Kbd> blank
        </p>
        <div className={`${glass} flex items-center gap-2 rounded-2xl p-1.5 shadow-2xl shadow-black/20`}>
          <button
            type="button"
            onClick={prev}
            disabled={index === 0 && build === 0}
            aria-label="Previous"
            className={`grid h-10 w-10 place-items-center rounded-xl transition disabled:opacity-30 ${ctrl}`}
          >
            ←
          </button>
          <div className="hidden items-center gap-1 px-2 sm:flex" aria-hidden>
            {slides.map((s, i) => (
              <span
                key={s.id}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === index ? "w-6 bg-deck-accent" : i < index ? "w-1.5 bg-deck-fg-2" : "w-1.5 bg-deck-border"
                }`}
              />
            ))}
          </div>
          <span className="px-1 font-mono text-xs tabular-nums text-deck-fg-3">
            {index + 1}/{slides.length}
          </span>
          <button
            type="button"
            onClick={next}
            disabled={!upcoming}
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-deck-fg px-4 text-sm font-semibold text-deck-bg transition hover:bg-deck-accent hover:text-white disabled:opacity-30"
          >
            {upcoming ? <>{upcoming} →</> : "The end"}
          </button>
        </div>
      </footer>

      {/* Blank screen (B or . on most clickers) */}
      {blank && (
        <button
          type="button"
          aria-label="Return to slides"
          onClick={() => setBlank(false)}
          className="absolute inset-0 z-30 cursor-none bg-black"
        />
      )}
    </div>
  );
}

function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="rounded-md border border-deck-border bg-deck-panel px-1.5 py-px font-mono text-[0.7rem] text-deck-fg-2">
      {children}
    </kbd>
  );
}
