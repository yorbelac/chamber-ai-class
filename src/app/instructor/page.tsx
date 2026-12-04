import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Instructor notes", robots: { index: false } };

const costs = [
  ["Claude Pro", "$20/mo", "Required. Claude Code isn't on the free plan. Heavy builders may want Max."],
  ["or ChatGPT Plus", "$20/mo", "Alternative for students who already pay for ChatGPT: they use the Codex app instead. Same playbook; it has a Codex section."],
  ["GitHub", "Free", "Private repos included."],
  ["Vercel", "Free → $20/mo", "Hobby is for non-commercial use. A live business site should move to Pro."],
  ["Neon", "Free", "0.5 GB storage, scales to zero. Plenty for a small business."],
  ["Resend (later)", "Free", "3,000 emails/mo. Not in class setup: the Marketplace install needs a domain the student owns."],
  ["Cloudflare (later)", "Free", "Not in class setup. For DNS, and R2 storage once media traffic grows (R2 needs a card on file)."],
];

const checklist = [
  "Run the full flow yourself on a clean Mac and a clean Windows machine (or VM) the week before class.",
  "Tell students ahead of time: bring a Mac or Windows laptop (not a Chromebook or iPad) they have admin rights on, with a few GB free. Work laptops with locked-down IT often can't install software.",
  "Ask them to sign up for Claude Pro and install Claude Desktop before class. That takes the slowest step off the clock.",
  "Have the class Wi-Fi password on the board. Installs pull a few hundred MB per laptop.",
  "Expect GitHub to flag a burst of sign-ups from one IP. Have students create GitHub accounts on phone data if it starts rejecting them.",
  "Keep this site's URL short and on the board. Students type it once to reach /start.",
];

const gotchas = [
  ["Mac + Homebrew", "Homebrew needs the Mac password, which Claude's shell can't take. The playbook opens a Terminal window and has the student type it there. That's the one time they touch a terminal."],
  ["Windows restart", "Tools installed by winget don't show up in Claude's already-running shell, and PATH changes don't persist between Claude's commands. The playbook plans one restart: quit Claude from the system tray (closing the window isn't enough), reopen, paste the message again."],
  ["Mac developer tools", "A fresh Mac downloads Apple's command line tools (often 1 GB+) during the Homebrew install. Twenty Macs doing that at once will crawl on shared Wi-Fi. Strongly consider having students do setup as homework, or at least install Homebrew before class."],
  ["Mac Terminal permission", "macOS asks “Claude wants to control Terminal” before the Homebrew window opens. Students must click OK. The playbook has a copy-and-paste fallback if they don't."],
  ["iCloud / OneDrive", "Documents and Desktop are often cloud-synced, which wrecks node_modules. The playbook puts projects in ~/Projects instead."],
  ["Usage limits", "Setup is a long, tool-heavy session. On Pro, a student who already used Claude heavily that day could hit the limit mid-setup. Progress is saved, but it stalls them for hours. Time a full run on a fresh Pro account."],
  ["Hosting this site", "The pasted message points at this site's /setup.md, so it must be deployed at a public https address. A localhost or plain-http address won't work on students' laptops."],
  ["Claude Desktop on Windows needs Git", "That's why Git is a manual step on Windows before the Code tab will work."],
  ["Vercel GitHub app", "Vercel's sign-up no longer reliably offers its GitHub app, and without it the repo can't connect or auto-deploy. The playbook installs it as its own step."],
  ["Claude in Chrome", "Required. Any Chromium browser works (Chrome, Edge, Brave, Arc); Claude installs Chrome only if the student has none. The student adds the extension before any sign-ups. Claude then drives the sign-ups; the student clicks Authorize, Allow Access, Install and Accept & Install."],
  ["Other browsers popping up", "CLI logins can open the student's default browser (Edge, Brave…), possibly signed in to someone else. Students should close those. Claude approves everything in the browser with its extension."],
  ["Marketplace terms", "The first Marketplace install (Neon) stops until the student clicks Accept & Install on a terms page. Claude opens it and retries."],
  ["PowerShell scripts", "Windows blocks npm's PowerShell launchers by default. With the student's OK, the playbook sets CurrentUser to RemoteSigned once. On IT-managed machines it leaves it alone."],
  ["Email needs a domain", "Resend through the Marketplace requires a domain the student owns, so email is a later build step, after the domain is connected."],
  ["Codex students", "Students with ChatGPT Plus can pick Codex on /start (the slides turn blue and the steps change). Codex uses its own Chrome extension (from the app's Plugins section; not available in the EU or UK) and writes its project notes into AGENTS.md as well as CLAUDE.md. Not yet dry-run end to end: test one Codex setup before class."],
  ["Permission prompts", "Claude asks before running commands. Tell students to read the one-line explanation and click Allow. It's also a good teaching moment about trust."],
];

export default function InstructorPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 pt-16 sm:pt-20">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-clay">Instructor notes</p>
      <h1 className="mt-3 font-display text-5xl font-semibold tracking-tight">How this works</h1>
      <div className="prose-guide mt-4 max-w-3xl text-lg">
        <p>
          Students do four human-only things: make a Claude account, install Claude Desktop, open the Code tab, and
          paste one message. That message tells Claude to read{" "}
          <Link href="/setup.md">/setup.md</Link>, a playbook written <i>for Claude</i>. It installs the tools,
          adds the Claude in Chrome extension, walks the student through two sign-ups (GitHub and Vercel), scaffolds a
          Next.js project, adds a Neon database through the Vercel Marketplace (so students never handle an API key),
          pushes it to GitHub, deploys it to Vercel, and opens the live site.
        </p>
        <p>
          <b>To change the student experience, edit <code>public/setup.md</code> and redeploy.</b> Every student who
          pastes the message after that gets the new version. Claude keeps a progress file at{" "}
          <code>~/.launchpad/progress.md</code>, so pasting the message again resumes where they left off.
        </p>
      </div>

      <h2 className="mt-14 font-display text-3xl font-semibold tracking-tight">What students will pay</h2>
      <div className="mt-5 overflow-hidden rounded-2xl border border-line bg-white">
        <table className="w-full text-left text-sm">
          <tbody className="divide-y divide-line">
            {costs.map(([s, c, n]) => (
              <tr key={s}>
                <td className="px-5 py-3.5 font-semibold">{s}</td>
                <td className="px-5 py-3.5 whitespace-nowrap">{c}</td>
                <td className="px-5 py-3.5 text-muted">{n}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-14 font-display text-3xl font-semibold tracking-tight">Before class</h2>
      <ul className="mt-5 space-y-3">
        {checklist.map((c) => (
          <li key={c} className="flex gap-3 leading-relaxed text-ink-soft">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
            {c}
          </li>
        ))}
      </ul>

      <h2 className="mt-14 font-display text-3xl font-semibold tracking-tight">Known rough edges</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {gotchas.map(([t, d]) => (
          <div key={t} className="rounded-2xl border border-line bg-white p-5">
            <p className="font-semibold">{t}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
