"use client";

import { services } from "@/lib/services";
import {
  B,
  Badge,
  body,
  Callout,
  Deck,
  DeckLink,
  G,
  glass,
  heading,
  RevealCards,
  RevealCounter,
  type Slide,
} from "./deck";

const youDo = [
  { t: "Get an AI plan", d: "Claude Pro or ChatGPT Plus. Already pay for one? Use that." },
  { t: "Install its app", d: "Claude Desktop or the Codex app. One download, like any other app." },
  { t: "Pick a folder", d: "Point the app at your Documents folder." },
  { t: "Paste one message", d: "We give you the exact words. Copy, paste, press Enter." },
];

const aiDoes = [
  "Installs Node.js and the developer tools",
  "Adds its browser extension (Chrome, Edge, Brave or Arc), so it can open pages and click for you",
  "Walks you through two sign-ups, one click at a time",
  "Connects GitHub and Vercel, then adds your database",
  "Creates your project and puts it live on the internet",
  "Saves, publishes and manages your database from then on",
];

const serviceIcons: Record<string, string> = {
  GitHub: "🐙",
  Vercel: "▲",
  Neon: "🗄️",
  Cloudflare: "☁️",
  Resend: "✉️",
};

const toolkit = [
  ...services.map((s) => ({
    icon: serviceIcons[s.name] ?? "•",
    title: `${s.name}: ${s.role.toLowerCase()}`,
    text: s.analogy,
    foot: s.later ? `Later · ${s.cost}` : s.cost,
  })),
  {
    icon: "✳️",
    title: "Your AI: the builder",
    text: "Claude Code or Codex, in its desktop app. It writes the code, saves to GitHub, publishes to Vercel, and manages your database. You just talk to it.",
    foot: "Claude Pro or ChatGPT Plus (about $20/mo)",
  },
];

const bring = [
  { icon: "💻", title: "Your laptop", text: "Mac or Windows (not a Chromebook or iPad), charged, with a few GB free and an admin login you know the password to." },
  { icon: "📧", title: "Your email inbox", text: "Open on your phone. You'll receive a few verification codes." },
  { icon: "💳", title: "A credit card", text: "For Claude Pro or ChatGPT Plus (about $20/mo), if you don't already pay for one. Everything else starts free." },
  { icon: "🌐", title: "Your website address", text: "If you have one. Your AI can rebuild it as your starting point." },
];

const SLIDES: Slide[] = [
  {
    id: "welcome",
    label: "Welcome",
    render: () => (
      <div className="max-w-[min(90vw,80rem)]">
        <Badge>Chamber of Commerce · Build with AI</Badge>
        <h1 className={`${heading} mt-7 text-[clamp(3.25rem,8.5vw,10rem)]`}>
          You describe it.
          <br />
          <G>AI builds it.</G>
        </h1>
        <p className={`${body} mt-[4vh] max-w-[46ch]`}>
          In about an hour you&apos;ll have a computer set up like a professional developer&apos;s, with a live website
          you can change just by asking. You do four small things. Your AI does the rest.
        </p>
        <div className="mt-[5vh] flex flex-wrap gap-3">
          <DeckLink href="/start">Start setup →</DeckLink>
          <DeckLink href="/build" secondary>
            See what you can build
          </DeckLink>
        </div>
      </div>
    ),
  },
  {
    id: "your-part",
    label: "Your part",
    builds: youDo.length,
    render: ({ build }) => (
      <div className="mx-auto w-full max-w-[min(92vw,84rem)]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge>Your part · about 15 minutes</Badge>
            <h2 className={`${heading} mt-5 text-[clamp(2.5rem,5vw,5.5rem)]`}>
              Four small <G>things.</G>
            </h2>
          </div>
          <RevealCounter build={build} total={youDo.length} />
        </div>
        <ol className="mt-[5vh] grid gap-[1.4vw] md:grid-cols-2 lg:grid-cols-4">
          {youDo.map((s, i) => {
            const shown = i < build;
            return (
              <li
                key={s.t}
                className={`rounded-3xl border p-[clamp(1.25rem,2.2vw,2.5rem)] backdrop-blur-xl transition-[box-shadow,border-color] duration-500 ${
                  shown
                    ? `build-in bg-deck-panel ${
                        i === build - 1
                          ? "border-deck-accent shadow-[0_0_0_1px_var(--deck-accent),0_24px_70px_-30px_var(--deck-accent)]"
                          : "border-deck-border"
                      }`
                    : "border-dashed border-deck-fg-3/40"
                }`}
              >
                <div
                  className={`deck-gradient-text font-sans text-[clamp(3.5rem,6.5vw,7rem)] font-bold leading-[0.9] tracking-[-0.08em] ${
                    shown ? "" : "opacity-20"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className={shown ? "" : "invisible"}>
                  <p className="mt-[2.5vh] text-[clamp(1.2rem,1.9vw,2rem)] font-semibold tracking-tight text-deck-fg">{s.t}</p>
                  <p className="mt-2 text-[clamp(0.95rem,1.25vw,1.35rem)] leading-relaxed text-deck-fg-2">{s.d}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    ),
  },
  {
    id: "ai-part",
    label: "AI's part",
    builds: aiDoes.length,
    render: ({ build }) => (
      <div className="grid items-center gap-x-[5vw] gap-y-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div>
          <Badge>Your AI&apos;s part</Badge>
          <h2 className={`${heading} mt-6 text-[clamp(3rem,6.5vw,7.5rem)]`}>
            Everything <G>else.</G>
          </h2>
          <div className="mt-[4vh]">
            <Callout icon="👆">
              When your AI needs you, it stops and says exactly what to click, like &ldquo;Click the green{" "}
              <B>Authorize</B> button.&rdquo; You never type code.
            </Callout>
          </div>
        </div>
        <ul className="space-y-[1.4vh]">
          {aiDoes.map((c, i) => {
            const shown = i < build;
            return (
              <li
                key={c}
                className={`flex items-center gap-4 rounded-2xl border px-[clamp(1rem,1.6vw,1.75rem)] py-[clamp(0.8rem,1.4vh,1.25rem)] backdrop-blur-xl transition-[border-color,opacity] duration-500 ${
                  shown ? `build-in bg-deck-panel ${i === build - 1 ? "border-deck-accent" : "border-deck-border"}` : "border-dashed border-deck-fg-3/30"
                }`}
              >
                <span
                  className={`grid h-[1.9em] w-[1.9em] shrink-0 place-items-center rounded-full text-[clamp(0.9rem,1.2vw,1.25rem)] font-bold transition ${
                    shown ? "bg-deck-accent text-white shadow-[0_0_20px_-4px_var(--deck-accent)]" : "border border-deck-border text-transparent"
                  }`}
                >
                  ✓
                </span>
                <span
                  className={`text-[clamp(1rem,1.55vw,1.65rem)] font-medium tracking-tight ${
                    shown ? "text-deck-fg" : "invisible"
                  }`}
                >
                  {c}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    ),
  },
  {
    id: "toolkit",
    label: "Your toolkit",
    builds: toolkit.length,
    render: ({ build }) => (
      <div className="mx-auto w-full max-w-[min(92vw,86rem)]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge>Your toolkit · the same services the pros use</Badge>
            <h2 className={`${heading} mt-5 text-[clamp(2.25rem,4.4vw,4.75rem)]`}>
              What runs your <G>site.</G>
            </h2>
          </div>
          <RevealCounter build={build} total={toolkit.length} />
        </div>
        <div className="mt-[4vh]">
          <RevealCards items={toolkit} build={build} />
        </div>
      </div>
    ),
  },
  {
    id: "bring",
    label: "Bring to class",
    render: () => (
      <div className="mx-auto w-full max-w-[min(92vw,86rem)]">
        <Badge>Before class</Badge>
        <h2 className={`${heading} mt-5 text-[clamp(2.5rem,5vw,5.5rem)]`}>
          Bring these <G>four things.</G>
        </h2>
        <div className="mt-[5vh] grid gap-[1.4vw] sm:grid-cols-2 lg:grid-cols-4">
          {bring.map((b, i) => (
            <div
              key={b.title}
              className={`${glass} build-in rounded-3xl p-[clamp(1.25rem,2vw,2.25rem)]`}
              style={{ animationDelay: `${120 + i * 90}ms` }}
            >
              <div className="grid h-[2.2em] w-[2.2em] place-items-center rounded-2xl bg-deck-panel-2 text-[clamp(1.6rem,2.4vw,2.6rem)]">
                {b.icon}
              </div>
              <p className="mt-[3vh] text-[clamp(1.15rem,1.7vw,1.8rem)] font-semibold tracking-tight text-deck-fg">{b.title}</p>
              <p className="mt-2 text-[clamp(0.95rem,1.2vw,1.3rem)] leading-relaxed text-deck-fg-2">{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "go",
    label: "Let's go",
    render: () => (
      <div className="max-w-[min(90vw,76rem)]">
        <Badge>Ready?</Badge>
        <h2 className={`${heading} mt-7 text-[clamp(3rem,7.5vw,8.5rem)]`}>
          Let&apos;s get you
          <br />
          <G>set up.</G>
        </h2>
        <p className={`${body} mt-[4vh] max-w-[40ch]`}>
          Four quick steps. The last one is pasting a message, and your AI takes it from there.
        </p>
        <div className="mt-[5vh] flex flex-wrap gap-3">
          <DeckLink href="/start">Start setup →</DeckLink>
          <DeckLink href="/build" secondary>
            See what you can build
          </DeckLink>
        </div>
      </div>
    ),
  },
];

export function HomeDeck() {
  return <Deck slides={SLIDES} title="Build with AI" current="/" />;
}
