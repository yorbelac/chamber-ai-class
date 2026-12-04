"use client";

import {
  Badge,
  body,
  Deck,
  DeckLink,
  G,
  glass,
  heading,
  PromptWindow,
  RevealCards,
  RevealCounter,
  type Slide,
} from "./deck";
import { AI_NAME, type Ai } from "./os";

type Recipe = {
  id: string;
  label: string;
  icon: string;
  tag: string;
  title: string;
  /** Takes the assistant's name ("Claude" or "Codex"). */
  why: (name: string) => string;
  prompt: string;
};

const recipes: Recipe[] = [
  {
    id: "rebuild",
    label: "Rebuild",
    icon: "🔁",
    tag: "Start here",
    title: "Rebuild my current website",
    why: (name) => `The fastest way to start: ${name} studies your existing site and recreates it as a modern web app you fully own.`,
    prompt:
      "My current website is https://YOUR-SITE.com. Please look through it page by page (use the browser extension if you need to) and rebuild it in this project: same content, same pages, same overall feel, but modern, fast, and great on phones. Download the images we need. When it looks right, save, push and deploy, then send me the live link.",
  },
  {
    id: "describe",
    label: "Describe",
    icon: "💬",
    tag: "Start here",
    title: "Build from a description",
    why: () => "No website yet? Describe your business like you would to a new employee.",
    prompt:
      "I run [BUSINESS NAME], a [WHAT YOU DO] in [TOWN]. Our customers are mostly [WHO]. Please build a website with a home page, an about page, a services page, and a contact page. Make it warm and professional. Ask me any questions you need, then build it, deploy it, and send me the link.",
  },
  {
    id: "contact",
    label: "Contact form",
    icon: "✉️",
    tag: "Email",
    title: "Contact form that emails me",
    why: () => "Messages get saved to your database. Once your domain is connected, they can land in your inbox too.",
    prompt:
      "Add a contact form to the site. When someone submits it, save the message in the database and show the visitor a friendly thank-you message. Give me a simple password-protected page where I can read the messages. If my domain is connected, also email each message to me at [YOUR EMAIL]. Deploy it and send me a test.",
  },
  {
    id: "bookings",
    label: "Bookings",
    icon: "📅",
    tag: "Database",
    title: "Bookings & appointments",
    why: () => "Your first real web app: customers pick a time, you get notified.",
    prompt:
      "Add an appointment booking page. Customers choose a service and an open time slot (I'm available [DAYS/HOURS]), enter their name, email and phone, and see a confirmation (plus a confirmation email if my domain is connected). Store bookings in the database. Give me a simple password-protected page where I can see upcoming bookings.",
  },
  {
    id: "signups",
    label: "Sign-ups",
    icon: "📝",
    tag: "Database",
    title: "Customer sign-up list",
    why: () => "Collect emails for a newsletter or loyalty program.",
    prompt:
      "Add a newsletter sign-up box to the home page and footer. Save sign-ups in the database, send each new subscriber a welcome email, and give me a private page where I can see the list and download it as a spreadsheet.",
  },
  {
    id: "premium",
    label: "Premium look",
    icon: "✨",
    tag: "Polish",
    title: "Make it look premium",
    why: () => "Good for the second pass, once the content is right.",
    prompt:
      "Look at the site with fresh eyes like a top web designer would. Improve the typography, spacing, colors and photos so it feels premium and trustworthy, and make sure it's excellent on phones. Show me what you changed, then deploy.",
  },
  {
    id: "domain",
    label: "Domain",
    icon: "🌍",
    tag: "Domain",
    title: "Connect my domain name",
    why: () => "Point yourbusiness.com at your new site, and let it send email from your own address.",
    prompt:
      "I own the domain [YOURDOMAIN.COM]. It's registered at [GoDaddy / Squarespace / Cloudflare / not sure]. Walk me through connecting it to this site on Vercel, then set up email (Resend through the Vercel Marketplace) so the site can send from my domain. Do as much as you can yourself and tell me exactly what to click for the rest.",
  },
  {
    id: "explain",
    label: "Explain",
    icon: "🧭",
    tag: "Anytime",
    title: "Explain what you did",
    why: () => "You're the owner. It's worth knowing how your site works.",
    prompt:
      "Explain how my website works in plain English, like I'm a smart business owner who isn't a programmer. Where does it live, where's my data, what costs money, and what should I keep an eye on?",
  },
];

const habits = (name: string) => [
  {
    icon: "🗣️",
    title: "Talk like you would to a contractor",
    text: "Say what you want and why. You don't need technical words. “Make the phone number easier to find” works.",
  },
  {
    icon: "1️⃣",
    title: "One change at a time",
    text: "Small requests come out better than one giant one. Look at the result, then ask for the next thing.",
  },
  {
    icon: "🎯",
    title: "Say what's wrong, specifically",
    text: "“The menu covers the logo on my phone” beats “it looks weird.” Screenshots help: drag them right into the chat.",
  },
  {
    icon: "🚀",
    title: "Ask it to deploy",
    text: `${name} saves and publishes as it goes. If you're unsure, ask “Is this live yet? Send me the link.”`,
  },
  {
    icon: "↩️",
    title: "Undo is always there",
    text: "Every version is saved on GitHub. “Undo the last change” or “go back to how it was yesterday” both work.",
  },
];

const nn = (i: number) => String(i + 1).padStart(2, "0");

function RecipeSlide({ r, i, ai }: { r: Recipe; i: number; ai: Ai }) {
  const fillIns = /\[[^\]]+\]|YOUR-SITE/.test(r.prompt);
  return (
    <div className="grid items-center gap-x-[4vw] gap-y-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <Badge>{r.tag}</Badge>
          <span className="font-mono text-[clamp(0.8rem,0.95vw,1rem)] text-deck-fg-3">
            {nn(i)} / {nn(recipes.length - 1)}
          </span>
        </div>
        <div className="mt-[4vh] text-[clamp(2.5rem,4.2vw,4.5rem)] leading-none">{r.icon}</div>
        <h2 className={`${heading} mt-[2.5vh] text-[clamp(2.25rem,4vw,4.5rem)]`}>{r.title}</h2>
        <p className={`${body} mt-[2.5vh] max-w-[30ch]`}>{r.why(AI_NAME[ai])}</p>
      </div>
      <PromptWindow
        to={AI_NAME[ai]}
        text={r.prompt}
        size="md"
        hint={fillIns ? <>Fill in the highlighted parts, then send.</> : <>Copy, paste, send.</>}
      />
    </div>
  );
}

const SLIDES: Slide[] = [
  {
    id: "start",
    label: "Pick one",
    render: ({ jump, ai }) => (
      <div className="mx-auto w-full max-w-[min(92vw,86rem)]">
        <Badge>Eight ready-made messages</Badge>
        <h2 className={`${heading} mt-5 text-[clamp(2.25rem,4.4vw,4.75rem)]`}>
          Let&apos;s get <G>building.</G>
        </h2>
        <p className={`${body} mt-[2vh] max-w-[60ch]`}>
          {ai === "claude"
            ? "Open Claude Desktop, click the Code tab, and choose your project folder."
            : "Open the Codex app and choose your project folder."}{" "}
          Then copy a message, fill in the{" "}
          <span className="rounded-md bg-deck-accent/15 px-1.5 font-mono text-[0.85em] text-deck-accent">[BRACKETS]</span>,
          and send it.
        </p>
        <div className="mt-[4vh] grid gap-[1.2vw] sm:grid-cols-2 lg:grid-cols-4">
          {recipes.map((r, i) => (
            <button
              key={r.id}
              type="button"
              onClick={() => jump(r.id)}
              className={`${glass} build-in group flex flex-col rounded-2xl p-[clamp(1rem,1.4vw,1.5rem)] text-left transition duration-300 hover:-translate-y-1 hover:border-deck-accent hover:bg-deck-panel-2 hover:shadow-[0_24px_70px_-30px_var(--deck-accent)]`}
              style={{ animationDelay: `${i * 45}ms` }}
            >
              <div className="flex items-center justify-between">
                <span className="text-[clamp(1.5rem,2vw,2.2rem)]">{r.icon}</span>
                <span className="font-mono text-[clamp(0.7rem,0.85vw,0.9rem)] text-deck-fg-3">{nn(i)}</span>
              </div>
              <span className="mt-4 text-[clamp(0.7rem,0.85vw,0.85rem)] font-medium uppercase tracking-[0.14em] text-deck-accent">
                {r.tag}
              </span>
              <span className="mt-1 text-[clamp(1rem,1.35vw,1.45rem)] font-semibold leading-snug tracking-tight text-deck-fg">
                {r.title}
              </span>
              <span className="mt-auto pt-4 text-sm font-medium text-deck-fg-3 transition group-hover:translate-x-1 group-hover:text-deck-accent">
                Open →
              </span>
            </button>
          ))}
        </div>
      </div>
    ),
  },
  ...recipes.map(
    (r, i): Slide => ({
      id: r.id,
      label: r.label,
      render: ({ ai }) => <RecipeSlide r={r} i={i} ai={ai} />,
    }),
  ),
  {
    id: "habits",
    label: "Habits",
    builds: habits("").length,
    render: ({ build, ai }) => (
      <div className="mx-auto w-full max-w-[min(92vw,84rem)]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge>How to get great results</Badge>
            <h2 className={`${heading} mt-5 text-[clamp(2.25rem,4.4vw,4.75rem)]`}>Five habits that work</h2>
          </div>
          <RevealCounter build={build} total={habits("").length} />
        </div>
        <div className="mt-[4vh]">
          <RevealCards items={habits(AI_NAME[ai])} build={build} />
        </div>
      </div>
    ),
  },
  {
    id: "keep-going",
    label: "Keep going",
    render: ({ ai }) => (
      <div className="max-w-[min(90vw,76rem)]">
        <Badge>You&apos;re the owner now</Badge>
        <h2 className={`${heading} mt-7 text-[clamp(3rem,7vw,8rem)]`}>
          Keep asking.
          <br />
          <G>It keeps building.</G>
        </h2>
        <p className={`${body} mt-[4vh] max-w-[42ch]`}>
          Every version is saved, so you can always undo. If something goes wrong, tell {AI_NAME[ai]} what you see, or check
          the help page.
        </p>
        <div className="mt-[5vh] flex flex-wrap gap-3">
          <DeckLink href="/help">Help & troubleshooting →</DeckLink>
          <DeckLink href="/start" secondary>
            Back to setup
          </DeckLink>
        </div>
      </div>
    ),
  },
];

export function BuildDeck() {
  return <Deck slides={SLIDES} title="Start building" current="/build" />;
}
