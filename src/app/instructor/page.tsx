import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Instructor notes", robots: { index: false } };

const costs = [
  ["Claude Pro", "$20/mo", "Required. Claude Code isn't on the free plan. Heavy builders may want Max."],
  ["GitHub", "Free", "Private repos included."],
  ["Vercel", "Free → $20/mo", "Hobby is for non-commercial use. A live business site should move to Pro."],
  ["Neon", "Free", "0.5 GB storage, scales to zero. Plenty for a small business."],
  ["Cloudflare", "Free", "Domains at wholesale cost (~$10/yr) if they buy through Cloudflare."],
  ["Resend", "Free", "3,000 emails/mo. Sending from their own domain requires DNS verification."],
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
  ["Vercel GitHub app", "If a student skips “Install” for the Vercel GitHub app, pushes won't auto-deploy. Claude can still deploy with the CLI, and the playbook re-opens the install page."],
  ["Resend sandbox", "Until a domain is verified, Resend only delivers to the account owner's address. Fine for contact forms that email the owner."],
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
          walks the student through each sign-up, logs in every CLI, scaffolds a Next.js + Neon + Resend project,
          pushes it to GitHub, deploys it to Vercel, emails them proof, and opens VS Code.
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
