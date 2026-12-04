"use client";

import type { ReactNode } from "react";
import {
  Address,
  B,
  Badge,
  body,
  Callout,
  Deck,
  DeckLink,
  G,
  Go,
  heading,
  PromptWindow,
  RevealCards,
  RevealCounter,
  type Slide,
} from "./deck";
import { useMagicPrompt } from "./magic-prompt";

function StepSlide({
  n,
  total,
  title,
  time,
  children,
  actions,
}: {
  n: number;
  total: number;
  title: string;
  time: string;
  children: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="grid items-center gap-x-[5vw] gap-y-8 md:grid-cols-[auto_1fr]">
      <div>
        <div
          aria-hidden
          className="deck-gradient-text font-sans text-[clamp(7rem,19vw,21rem)] font-bold leading-[0.85] tracking-[-0.08em]"
        >
          {String(n).padStart(2, "0")}
        </div>
        <div className="mt-4 flex gap-1.5">
          {Array.from({ length: total }, (_, i) => (
            <span key={i} className={`h-1.5 flex-1 rounded-full ${i < n ? "bg-deck-accent" : "bg-deck-border"}`} />
          ))}
        </div>
      </div>
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <Badge>
            Step {n} of {total}
          </Badge>
          <span className="text-[clamp(0.85rem,1vw,1rem)] font-medium text-deck-fg-3">⏱ {time}</span>
        </div>
        <h2 className={`${heading} mt-5 text-[clamp(2.25rem,4.4vw,4.75rem)]`}>{title}</h2>
        <div className={`${body} mt-[2.5vh] max-w-[46ch] space-y-[2.2vh]`}>{children}</div>
        {actions && <div className="mt-[4vh] flex flex-wrap gap-3">{actions}</div>}
      </div>
    </div>
  );
}

function PasteSlide({ host, os }: { host: string; os: "mac" | "windows" }) {
  const prompt = useMagicPrompt();
  const n = os === "windows" ? 5 : 4;
  return (
    <div className="mx-auto max-w-[min(90vw,78rem)]">
      <Badge>
        Step {n} of {n} · from here, Claude leads
      </Badge>
      <h2 className={`${heading} mt-5 text-[clamp(2.5rem,5vw,5.5rem)]`}>
        Paste this into <G>Claude.</G>
      </h2>
      <div className="mt-[4vh]">
        <PromptWindow
          text={prompt}
          hint={
            <>
              Then press <B>Enter</B>.
            </>
          }
        />
      </div>
      <p className={`${body} mt-[3vh]`}>
        On your own computer, copy it from <Address>{host}/start#paste</Address>
      </p>
    </div>
  );
}

const moments = [
  {
    icon: "🛠️",
    title: "Installing your tools",
    text: "Click “Allow” when Claude asks. Mac: you'll type your password once (it stays hidden, which is normal). Windows: click Yes on the install popups, quit and reopen Claude once, and say yes to a standard developer setting.",
  },
  {
    icon: "🧩",
    title: "Claude's Chrome extension",
    text: "Click “Add to Chrome”, then sign in with your Claude account. From then on, Claude opens the pages and fills in the forms. You just click the buttons it names.",
  },
  {
    icon: "🐙",
    title: "GitHub",
    text: "Sign up (“Continue with Google” is easiest). Paste the code Claude shows you with Ctrl+V or ⌘V, then click Authorize.",
  },
  {
    icon: "🔗",
    title: "Vercel",
    text: "Click “Continue with GitHub” and Authorize. Then Claude asks for three more clicks: Allow Access, Install, and Accept & Install. That adds your database, with no extra accounts or keys.",
  },
  {
    icon: "📸",
    title: "Showing Claude your screen",
    text: "Not sure what you're looking at? Windows: press Win+Shift+S, drag a box, then Ctrl+V in the chat. Mac: ⌘+Control+Shift+4, drag a box, then ⌘V.",
  },
  {
    icon: "✍️",
    title: "Naming your project",
    text: "Claude asks what your business is called and whether you have a website. Just answer normally.",
  },
  {
    icon: "🚀",
    title: "Launch",
    text: "Claude gives you a real web address. Open it on your phone. That's your site, live.",
  },
];

const SLIDES: Slide[] = [
  {
    id: "welcome",
    label: "Welcome",
    render: ({ host }) => (
      <div className="max-w-[min(90vw,76rem)]">
        <Badge>Build with AI · Get set up</Badge>
        <h1 className={`${heading} mt-7 text-[clamp(3rem,7.4vw,8.5rem)]`}>
          Four quick steps.
          <br />
          <G>Then Claude takes over.</G>
        </h1>
        <p className={`${body} mt-[4vh] max-w-[42ch]`}>
          About 15 minutes of your time (Windows adds one quick install). Follow along on your own computer at{" "}
          <Address>{host}/start</Address>
        </p>
      </div>
    ),
  },
  {
    id: "computer",
    label: "Your computer",
    render: ({ os, setOs }) => (
      <div className="mx-auto w-full max-w-[min(90vw,70rem)] text-center">
        <Badge>Before we start</Badge>
        <h2 className={`${heading} mt-6 text-[clamp(2.5rem,5.5vw,6rem)]`}>Mac or Windows?</h2>
        <div className="mt-[6vh] grid grid-cols-2 gap-[2vw]">
          {(["mac", "windows"] as const).map((o) => {
            const on = os === o;
            return (
              <button
                key={o}
                type="button"
                onClick={() => setOs(o)}
                className={`relative rounded-[1.75rem] border p-[clamp(1.5rem,3.5vw,3.5rem)] text-left backdrop-blur-xl transition duration-300 ${
                  on
                    ? "border-deck-accent bg-deck-panel-2 shadow-[0_0_0_1px_var(--deck-accent),0_30px_90px_-30px_var(--deck-accent)]"
                    : "border-deck-border bg-deck-panel opacity-70 hover:opacity-100"
                }`}
              >
                <span
                  className={`absolute right-6 top-6 grid h-8 w-8 place-items-center rounded-full text-sm font-bold transition ${
                    on ? "bg-deck-accent text-white" : "border border-deck-border text-transparent"
                  }`}
                >
                  ✓
                </span>
                <span className={`block ${heading} text-[clamp(2rem,4.2vw,4.75rem)]`}>{o === "mac" ? "Mac" : "Windows"}</span>
                <span className="mt-2 block text-[clamp(1rem,1.4vw,1.4rem)] text-deck-fg-2">
                  {o === "mac" ? "4 quick steps" : "5 quick steps (adds Git)"}
                </span>
                <kbd className="mt-6 inline-block rounded-lg border border-deck-border px-2.5 py-0.5 font-mono text-[clamp(0.75rem,0.95vw,0.95rem)] text-deck-fg-3">
                  press {o === "mac" ? "M" : "W"}
                </kbd>
              </button>
            );
          })}
        </div>
        <p className={`${body} mt-[5vh]`}>Windows has one extra step. Everything else is the same.</p>
      </div>
    ),
  },
  {
    id: "account",
    label: "Account",
    render: ({ os }) => (
      <StepSlide
        n={1}
        total={os === "windows" ? 5 : 4}
        title="Create your Claude account"
        time="3 min"
        actions={<Go href="https://claude.ai/upgrade">Open claude.ai</Go>}
      >
        <p>Sign up at claude.ai with your email or Google account.</p>
        <Callout icon="⭐">
          Choose the <B>Pro</B> plan. The free plan doesn&apos;t include Claude Code, the part that builds your website.
        </Callout>
      </StepSlide>
    ),
  },
  {
    id: "desktop",
    label: "Desktop app",
    render: ({ os }) => (
      <StepSlide
        n={2}
        total={os === "windows" ? 5 : 4}
        title="Install Claude Desktop"
        time="3 min"
        actions={
          <>
            <Go href="https://claude.ai/download">Download Claude</Go>
            <Go href="https://www.google.com/chrome/" secondary>
              Get Chrome
            </Go>
          </>
        }
      >
        {os === "mac" ? (
          <p>
            Open the download and drag <B>Claude</B> into <B>Applications</B>. Open it and sign in.
          </p>
        ) : (
          <p>Run the installer, then open Claude and sign in with the account you just made.</p>
        )}
        <Callout icon="🌐">
          You&apos;ll need <B>Google Chrome</B>. During setup, Claude adds its Chrome extension so it can open pages
          and click through sign-ups with you. If you don&apos;t have Chrome yet, Claude installs it for you.
        </Callout>
      </StepSlide>
    ),
  },
  {
    id: "git",
    label: "Git",
    only: "windows",
    render: () => (
      <StepSlide
        n={3}
        total={5}
        title="Windows only: install Git"
        time="3 min"
        actions={<Go href="https://git-scm.com/downloads/win">Download Git</Go>}
      >
        <p>Claude needs one small helper called Git before it can work on your computer.</p>
        <Callout icon="👉">
          Run the installer and click <B>Next</B> on every screen. The default choices are fine.
        </Callout>
      </StepSlide>
    ),
  },
  {
    id: "code-tab",
    label: "Code tab",
    render: ({ os }) => (
      <StepSlide
        n={os === "windows" ? 4 : 3}
        total={os === "windows" ? 5 : 4}
        title="Open Claude's Code tab"
        time="2 min"
      >
        <p>
          {os === "windows" && <>Restart Claude Desktop so it notices Git. </>}
          Click <B>Code</B> at the top. When it asks for a folder, choose <B>Documents</B>.
        </p>
        <Callout icon="✅">
          Claude asks before it runs anything on your computer. When you see those prompts, click <B>Allow</B>. It
          explains each one first.
        </Callout>
      </StepSlide>
    ),
  },
  {
    id: "paste",
    label: "The message",
    render: ({ host, os }) => <PasteSlide host={host} os={os} />,
  },
  {
    id: "moments",
    label: "What's next",
    builds: moments.length,
    render: ({ build }) => (
      <div className="mx-auto w-full max-w-[min(92vw,84rem)]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge>30 to 45 minutes, mostly Claude working</Badge>
            <h2 className={`${heading} mt-5 text-[clamp(2.25rem,4.4vw,4.75rem)]`}>When Claude will need you</h2>
          </div>
          <RevealCounter build={build} total={moments.length} />
        </div>
        <div className="mt-[4vh]">
          <RevealCards items={moments} build={build} />
        </div>
      </div>
    ),
  },
  {
    id: "stuck",
    label: "If you get stuck",
    render: () => (
      <div className="max-w-[min(90vw,70rem)]">
        <Badge>Got stuck or closed the window?</Badge>
        <h2 className={`${heading} mt-7 text-[clamp(2.75rem,6.5vw,7.5rem)]`}>
          Paste the same <G>message again.</G>
        </h2>
        <p className={`${body} mt-[4vh] max-w-[38ch]`}>Claude picks up exactly where you left off. Nothing is lost.</p>
        <div className="mt-[5vh]">
          <DeckLink href="/help" secondary>
            Troubleshooting guide →
          </DeckLink>
        </div>
      </div>
    ),
  },
  {
    id: "done",
    label: "Done",
    render: () => (
      <div className="max-w-[min(90vw,76rem)]">
        <Badge>All set up?</Badge>
        <h2 className={`${heading} mt-7 text-[clamp(3rem,7vw,8rem)]`}>
          Your site is live.
          <br />
          <G>Now make it yours.</G>
        </h2>
        <p className={`${body} mt-[4vh] max-w-[42ch]`}>
          Ready-made messages to send Claude: rebuild your current website, add a contact form, take bookings, and
          more.
        </p>
        <div className="mt-[5vh]">
          <DeckLink href="/build">Start building →</DeckLink>
        </div>
      </div>
    ),
  },
];

export function StartDeck() {
  return <Deck slides={SLIDES} title="Get set up" current="/start" osAware />;
}
