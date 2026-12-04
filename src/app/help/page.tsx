import type { Metadata } from "next";
import { CopyBlock } from "@/components/copy-block";

export const metadata: Metadata = { title: "Help" };

const faqs: { q: string; a: string }[] = [
  {
    q: "I already pay for ChatGPT. Do I need Claude too?",
    a: "No. Use Codex, OpenAI's builder, which comes with ChatGPT Plus and higher. On the setup page, choose Codex at “Which AI will you use?” and the steps change to match. Everything on this page works the same way: where it says Claude, read Codex.",
  },
  {
    q: "I already have Claude Pro or Max.",
    a: "Great, skip the sign-up. Just make sure you're signed in to Claude Desktop with the account you want your website under.",
  },
  {
    q: "I closed Claude halfway through setup. Do I start over?",
    a: "No. Open Claude Desktop, go to the Code tab, choose the same folder, and paste the setup message again. Claude checks what's already done and continues from there.",
  },
  {
    q: "Claude asked me to restart it. How do I fully quit?",
    a: "On Windows, closing the window isn't enough: right-click the Claude icon near the clock (bottom-right of the screen; click the little ^ arrow if you don't see it) and choose Quit. On a Mac, press ⌘Q while Claude is open. Then open Claude again, go to the Code tab and paste the setup message.",
  },
  {
    q: "My Mac asks to install “command line developer tools”.",
    a: "Click Install and wait for it to finish. It's a free Apple download that the coding tools need. It can take 5 to 10 minutes on class Wi-Fi.",
  },
  {
    q: "My Mac asks whether Claude can control Terminal.",
    a: "Click OK. Claude needs to open one Terminal window so you can type your Mac password for an install. If you clicked Don't Allow, just tell Claude and it will give you another way.",
  },
  {
    q: "Claude says I've reached a usage limit.",
    a: "Your progress is saved. The limit resets after a few hours. When it does, paste the setup message again and Claude continues where it stopped.",
  },
  {
    q: "Another browser window opened (Edge, Brave, Firefox…).",
    a: "Just close it. Your AI does everything in the browser where you installed its extension, where it can see the page. Never click Allow in a window Claude didn't ask you about.",
  },
  {
    q: "On Windows, Claude asked to turn on a “developer setting”.",
    a: "It lets developer tools run in PowerShell, Windows' command window, for your user account only. Anything downloaded from the internet still has to be signed. It's the standard setting for anyone building software. Saying no is fine too.",
  },
  {
    q: "How do I show Claude what's on my screen?",
    a: "Windows: press Win + Shift + S, drag a box around what you see, then press Ctrl + V in the Claude chat. Mac: press ⌘ + Control + Shift + 4, drag a box, then press ⌘ + V in the chat.",
  },
  {
    q: "It asks for an administrator password I don't have.",
    a: "This computer doesn't let you install software, which is common on work laptops. Raise your hand. You'll need a computer where you're the administrator.",
  },
  {
    q: "I don't see a “Code” tab in Claude Desktop.",
    a: "Make sure you're on the Pro plan (Settings → Billing) and that Claude Desktop is up to date (Claude menu → Check for Updates). Then restart the app.",
  },
  {
    q: "Claude asked me to type a password, but nothing shows up when I type.",
    a: "That's normal on a Mac. Password fields in the terminal stay hidden. Type your Mac login password and press Enter.",
  },
  {
    q: "Windows says “Do you want to allow this app to make changes?”",
    a: "Click Yes. That's Windows confirming an install Claude started for you (Git, Node.js, etc.).",
  },
  {
    q: "A sign-in page said the code expired.",
    a: "Tell Claude: “The code expired, can you get me a new one?” It will start that sign-in again.",
  },
  {
    q: "GitHub, Vercel or another site wants a phone number or a puzzle.",
    a: "That's the site checking you're a real person. Claude isn't allowed to do it for you. Complete it yourself, then tell Claude “done”.",
  },
  {
    q: "Claude says a command “isn't recognized” right after installing something.",
    a: "Claude needs a fresh start to notice the new tools. Quit Claude Desktop completely (see “How do I fully quit?” above), open it again, and paste the setup message. It will continue.",
  },
  {
    q: "Is it safe to give Claude access to all these accounts?",
    a: "Each connection is limited to that service and stays on your computer. You can remove any of them at any time from that service's settings. Claude will never ask for your passwords. If something asks you to paste a password into the chat, don't.",
  },
  {
    q: "What will this cost me?",
    a: "Claude Pro is $20/month. GitHub and Neon (your database) are free. Email and Cloudflare, if you add them later, also start free. Vercel is free while you're learning. Once your site is used for your business, Vercel's terms require the Pro plan ($20/month). Domain names are about $10 to $15 a year.",
  },
];

export default function HelpPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 pt-16 sm:pt-20">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-clay">Help</p>
      <h1 className="mt-3 font-display text-5xl font-semibold tracking-tight">Stuck? Start here.</h1>
      <p className="mt-5 text-lg leading-relaxed text-ink-soft">
        Your first move is always to ask Claude. It can see what happened on your computer and usually knows how to
        fix it. Try this:
      </p>
      <div className="mt-6">
        <CopyBlock text="Something went wrong. Please figure out what happened, fix it if you can, and explain it to me in plain English. If you need me to do something, tell me exactly what to click." />
      </div>

      <h2 className="mt-16 font-display text-3xl font-semibold tracking-tight">Common questions</h2>
      <div className="mt-6 divide-y divide-line rounded-2xl border border-line bg-white">
        {faqs.map((f) => (
          <details key={f.q} className="group px-6 py-5">
            <summary className="flex items-center justify-between gap-4 font-medium">
              {f.q}
              <span className="chev text-muted transition">›</span>
            </summary>
            <p className="mt-3 leading-relaxed text-ink-soft">{f.a}</p>
          </details>
        ))}
      </div>

      <div className="mt-12 rounded-2xl bg-clay-soft/60 p-6 text-ink-soft">
        <b className="text-ink">Still stuck?</b> Raise your hand in class, or bring your laptop to the next session. We
        can sort it out together in a couple of minutes.
      </div>
    </div>
  );
}
