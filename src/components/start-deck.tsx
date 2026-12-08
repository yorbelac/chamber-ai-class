"use client";

import Image, { type StaticImageData } from "next/image";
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
import { AI_NAME, type Ai, type Os } from "./os";
import claudeCodeButton from "./shots/claude-code-button.png";
import codexMenu from "./shots/codex-menu.png";

/** A screenshot of the app, with what to click ringed in pink. */
function Shot({ src, alt }: { src: StaticImageData; alt: string }) {
  return (
    <Image src={src} alt={alt} className="h-auto w-full max-w-sm rounded-2xl border border-deck-border shadow-lg" sizes="24rem" />
  );
}

/** Claude Desktop on Windows needs Git installed by hand first; Codex doesn't. */
const totalSteps = (os: Os, ai: Ai) => (ai === "claude" && os === "windows" ? 5 : 4);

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

function PasteSlide({ host, os, ai }: { host: string; os: Os; ai: Ai }) {
  const prompt = useMagicPrompt(ai);
  const n = totalSteps(os, ai);
  const name = AI_NAME[ai];
  return (
    <div className="mx-auto max-w-[min(90vw,78rem)]">
      <Badge>
        Step {n} of {n} · from here, {name} leads
      </Badge>
      <h2 className={`${heading} mt-5 text-[clamp(2.5rem,5vw,5.5rem)]`}>
        Paste this into <G>{name}.</G>
      </h2>
      <div className="mt-[4vh]">
        <PromptWindow
          to={name}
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

function moments(ai: Ai) {
  const name = AI_NAME[ai];
  return [
    {
      icon: "🛠️",
      title: "Installing your tools",
      text: `Click “Allow” when ${name} asks. Mac: you'll type your password once (it stays hidden, which is normal). Windows: click Yes on the install popups, quit and reopen ${name} once, and say yes to a standard developer setting.`,
    },
    ai === "claude"
      ? {
          icon: "🧩",
          title: "Claude's browser extension",
          text: "Click “Add to Chrome” (it says Chrome even in Edge), then sign in with your Claude account. From then on, Claude opens the pages and fills in the forms. You just click the buttons it names.",
        }
      : {
          icon: "🧩",
          title: "Codex's browser extension",
          text: "Codex shows you its Plugins page. Add the Chrome extension and approve its permissions. From then on, Codex opens the pages and fills in the forms. You just click the buttons it names.",
        },
    {
      icon: "🐙",
      title: "GitHub",
      text: `Sign up (“Continue with Google” is easiest). Paste the code ${name} shows you with Ctrl+V or ⌘V, then click Authorize.`,
    },
    {
      icon: "🔗",
      title: "Vercel",
      text: `Click “Continue with GitHub” and Authorize. Then ${name} asks for three more clicks: Allow Access, Install, and Accept & Install. That adds your database, with no extra accounts or keys.`,
    },
    {
      icon: "📸",
      title: `Showing ${name} your screen`,
      text: "Not sure what you're looking at? Windows: press Win+Shift+S, drag a box, then Ctrl+V in the chat. Mac: ⌘+Control+Shift+4, drag a box, then ⌘V.",
    },
    {
      icon: "✍️",
      title: "Naming your project",
      text: `${name} asks what your business is called and whether you have a website. Just answer normally.`,
    },
    {
      icon: "🚀",
      title: "Launch",
      text: `${name} gives you a real web address. Open it on your phone. That's your site, live.`,
    },
  ];
}
const MOMENT_COUNT = moments("claude").length;

function ChoiceCard({
  on,
  onClick,
  title,
  sub,
  note,
  tag,
  kbd,
}: {
  on: boolean;
  onClick: () => void;
  title: string;
  sub: string;
  note?: string;
  tag?: string;
  kbd?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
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
      {tag && (
        <span className="mb-3 inline-block rounded-full bg-deck-accent/15 px-3 py-0.5 text-[clamp(0.7rem,0.85vw,0.85rem)] font-semibold uppercase tracking-[0.12em] text-deck-accent">
          {tag}
        </span>
      )}
      <span className={`block ${heading} text-[clamp(2rem,4.2vw,4.75rem)]`}>{title}</span>
      <span className="mt-2 block text-[clamp(1rem,1.4vw,1.4rem)] text-deck-fg-2">{sub}</span>
      {note && <span className="mt-3 block text-[clamp(0.9rem,1.15vw,1.15rem)] leading-relaxed text-deck-fg-3">{note}</span>}
      {kbd && (
        <kbd className="mt-6 inline-block rounded-lg border border-deck-border px-2.5 py-0.5 font-mono text-[clamp(0.75rem,0.95vw,0.95rem)] text-deck-fg-3">
          {kbd}
        </kbd>
      )}
    </button>
  );
}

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
          <G>Then your AI takes over.</G>
        </h1>
        <p className={`${body} mt-[4vh] max-w-[42ch]`}>
          About 15 minutes of your time. Follow along on your own computer at <Address>{host}/start</Address>
        </p>
      </div>
    ),
  },
  {
    id: "assistant",
    label: "Your AI",
    render: ({ ai, setAi }) => (
      <div className="mx-auto w-full max-w-[min(90vw,70rem)] text-center">
        <Badge>Before we start</Badge>
        <h2 className={`${heading} mt-6 text-[clamp(2.5rem,5.5vw,6rem)]`}>Which AI will you use?</h2>
        <div className="mt-[6vh] grid grid-cols-2 gap-[2vw]">
          <ChoiceCard
            on={ai === "claude"}
            onClick={() => setAi("claude")}
            tag="By Anthropic"
            title="Claude"
            sub="Claude Pro or Max"
            note="Already pay for Claude? Use that account and skip a sign-up."
          />
          <ChoiceCard
            on={ai === "codex"}
            onClick={() => setAi("codex")}
            tag="By OpenAI"
            title="Codex"
            sub="ChatGPT Plus or higher"
            note="Comes with your ChatGPT plan. Already pay for ChatGPT? Use that account."
          />
        </div>
        <p className={`${body} mt-[5vh]`}>
          Already pay for one? <B>Use that one.</B> Starting fresh? Either works, about $20 a month.
        </p>
      </div>
    ),
  },
  {
    id: "computer",
    label: "Your computer",
    // Only Claude's steps differ by computer (Windows adds Git), so Codex students skip the question.
    onlyAi: "claude",
    render: ({ os, setOs }) => (
      <div className="mx-auto w-full max-w-[min(90vw,70rem)] text-center">
        <Badge>Before we start</Badge>
        <h2 className={`${heading} mt-6 text-[clamp(2.5rem,5.5vw,6rem)]`}>Mac or Windows?</h2>
        <div className="mt-[6vh] grid grid-cols-2 gap-[2vw]">
          {(["mac", "windows"] as const).map((o) => (
            <ChoiceCard
              key={o}
              on={os === o}
              onClick={() => setOs(o)}
              title={o === "mac" ? "Mac" : "Windows"}
              sub={o === "mac" ? "4 quick steps" : "5 quick steps (adds Git)"}
              kbd={`press ${o === "mac" ? "M" : "W"}`}
            />
          ))}
        </div>
        <p className={`${body} mt-[5vh]`}>
          Windows has one extra step. Everything else is the same.
        </p>
      </div>
    ),
  },
  {
    id: "account",
    label: "Account",
    render: ({ os, ai }) =>
      ai === "claude" ? (
        <StepSlide
          n={1}
          total={totalSteps(os, ai)}
          title="Your Claude account"
          time="3 min"
          actions={<Go href="https://claude.ai/upgrade">Open claude.ai</Go>}
        >
          <p>New to Claude? Sign up at claude.ai with your email or Google account.</p>
          <Callout icon="⭐">
            Choose the <B>Pro</B> plan. The free plan doesn&apos;t include Claude Code, the part that builds your
            website.
          </Callout>
          <Callout icon="👋">
            Already pay for <B>Pro</B> or <B>Max</B>? You&apos;re done with this step. Use the account you want your
            website under.
          </Callout>
        </StepSlide>
      ) : (
        <StepSlide
          n={1}
          total={totalSteps(os, ai)}
          title="Your ChatGPT account"
          time="1 min"
          actions={<Go href="https://chatgpt.com/pricing">See ChatGPT plans</Go>}
        >
          <p>Codex comes with ChatGPT, so you use the account you already have. Nothing new to sign up for.</p>
          <Callout icon="⭐">
            You need <B>Plus</B> or higher. On the free plan, Codex runs out long before setup is done.
          </Callout>
        </StepSlide>
      ),
  },
  {
    id: "desktop",
    label: "Desktop app",
    render: ({ os, ai }) => (
      <StepSlide
        n={2}
        total={totalSteps(os, ai)}
        title={ai === "claude" ? "Install Claude Desktop" : "Install the Codex app"}
        time="3 min"
        actions={
          <>
            {ai === "claude" ? (
              <Go href="https://claude.ai/download">Download Claude</Go>
            ) : (
              <Go href="https://developers.openai.com/codex/app">Download Codex</Go>
            )}
          </>
        }
      >
        {ai === "claude" ? (
          os === "mac" ? (
            <p>
              Open the download and drag <B>Claude</B> into <B>Applications</B>. Open it and sign in.
            </p>
          ) : (
            <p>Run the installer, then open Claude and sign in with your Claude account.</p>
          )
        ) : (
          <>
            <p>
              <B>Mac:</B> open the download and drag <B>Codex</B> into <B>Applications</B>.{" "}
              <B>Windows:</B> it opens the <B>Microsoft Store</B>. Click <B>Get</B>.
            </p>
            <p>Then open Codex and sign in with your ChatGPT account.</p>
          </>
        )}
        <Callout icon="🌐">
          Use <B>Chrome, Edge, Brave or Arc</B>, whichever you already have. During setup, {AI_NAME[ai]} adds its
          browser extension so it can open pages and click through sign-ups with you. Only have Safari or Firefox?{" "}
          {AI_NAME[ai]} installs Chrome for you.
        </Callout>
      </StepSlide>
    ),
  },
  {
    id: "git",
    label: "Git",
    only: "windows",
    onlyAi: "claude",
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
    label: "Pick a folder",
    render: ({ os, ai }) =>
      ai === "claude" ? (
        <StepSlide n={totalSteps(os, ai) - 1} total={totalSteps(os, ai)} title="Open Claude's Code tab" time="2 min">
          <p>
            {os === "windows" && <>Restart Claude Desktop so it notices Git. </>}
            Click the <B>&lt;/&gt;</B> button at the top of Claude&apos;s left-hand panel (ringed in pink below). That&apos;s
            the Code tab. When it asks for a folder, choose <B>Documents</B>.
          </p>
          <Shot src={claudeCodeButton} alt="Claude's left-hand panel, with the </> Code button at the top right ringed in pink" />
          <Callout icon="✅">
            Claude asks before it runs anything on your computer. When you see those prompts, click <B>Allow</B>. It
            explains each one first.
          </Callout>
        </StepSlide>
      ) : (
        <StepSlide n={totalSteps(os, ai) - 1} total={totalSteps(os, ai)} title="Point Codex at a folder" time="2 min">
          <p>
            If the app opens on <B>ChatGPT</B>, click the word <B>ChatGPT</B> at the top and choose <B>Codex</B> (ringed in
            pink below).
          </p>
          <Shot src={codexMenu} alt="The menu under ChatGPT at the top of the app, with Codex ringed in pink" />
          <p>
            When Codex asks which folder or project to work in, choose <B>Documents</B>. Then start a new chat.
          </p>
          <Callout icon="✅">
            Codex asks before it does anything outside that folder, like installing tools or going online. When you see
            those requests, <B>approve</B> them. It explains each one first.
          </Callout>
        </StepSlide>
      ),
  },
  {
    id: "paste",
    label: "The message",
    render: ({ host, os, ai }) => <PasteSlide host={host} os={os} ai={ai} />,
  },
  {
    id: "moments",
    label: "What's next",
    builds: MOMENT_COUNT,
    render: ({ build, ai }) => (
      <div className="mx-auto w-full max-w-[min(92vw,84rem)]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge>30 to 45 minutes, mostly {AI_NAME[ai]} working</Badge>
            <h2 className={`${heading} mt-5 text-[clamp(2.25rem,4.4vw,4.75rem)]`}>When {AI_NAME[ai]} will need you</h2>
          </div>
          <RevealCounter build={build} total={MOMENT_COUNT} />
        </div>
        <div className="mt-[4vh]">
          <RevealCards items={moments(ai)} build={build} />
        </div>
      </div>
    ),
  },
  {
    id: "stuck",
    label: "If you get stuck",
    render: ({ ai }) => (
      <div className="max-w-[min(90vw,70rem)]">
        <Badge>Got stuck or closed the window?</Badge>
        <h2 className={`${heading} mt-7 text-[clamp(2.75rem,6.5vw,7.5rem)]`}>
          Paste the same <G>message again.</G>
        </h2>
        <p className={`${body} mt-[4vh] max-w-[38ch]`}>{AI_NAME[ai]} picks up exactly where you left off. Nothing is lost.</p>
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
    render: ({ ai }) => (
      <div className="max-w-[min(90vw,76rem)]">
        <Badge>All set up?</Badge>
        <h2 className={`${heading} mt-7 text-[clamp(3rem,7vw,8rem)]`}>
          Your site is live.
          <br />
          <G>Now make it yours.</G>
        </h2>
        <p className={`${body} mt-[4vh] max-w-[42ch]`}>
          Ready-made messages to send {AI_NAME[ai]}: rebuild your current website, add a contact form, take bookings, and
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
