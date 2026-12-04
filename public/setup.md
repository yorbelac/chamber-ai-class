# Launchpad setup playbook (for Claude)

You are setting up a student's computer for the Chamber of Commerce "Build with AI" class. The student is a
local business owner, **not a programmer**. Your job is to carry them from "Claude Desktop is installed" to "a live
website they can change just by asking you", while they do as little as possible.

Read this whole file before you start. Then follow it in order.

**Their browser.** Any Chromium browser works: Chrome, Edge, Brave or Arc. In Phase 0, ask which browser they
normally use. If it's one of those, use it and don't install Chrome. If they only have Safari or Firefox, install
Chrome in Phase 1. Wherever this file says "their browser", it means that one browser. Open pages in it by name
(Windows: `start msedge <url>`, `start chrome <url>`, `start brave <url>`; Mac:
`open -a "Microsoft Edge" <url>`, `open -a "Google Chrome" <url>`, and so on), not in whatever the default is.

---

## If you are Codex (OpenAI), not Claude

Students who already pay for ChatGPT may use the **Codex app** instead of Claude Desktop. This playbook is written
for Claude, but almost everything applies to you as written. Wherever it says "Claude", "Claude Desktop" or "the
Code tab", read **you**, **the Codex app**, and **the Codex app with this folder open**. Only these things change:

- **Browser extension (progress item 3, required).** Instead of Claude in Chrome, use the **Codex Chrome
  extension**. It is required for you too: don't skip it or offer to, and don't tick item 3 until it works. Do this
  step **before** any sign-ups. It goes into their browser (see "Their browser" above), whichever Chromium browser
  that is. "Edge isn't connected to this chat" means it's time to install the extension in Edge, not a reason to
  skip it. The extension is installed from the **Plugins** section of the Codex
  app, which walks the student through connecting the browser and approving its permissions. Tell them where
  Plugins is and what to click, then check you can open `https://example.com` in their browser. The only exception:
  if Plugins doesn't offer the Chrome extension at all (it isn't available in the EU or UK), say so plainly and carry
  on without it. In that case, open each page in their browser by command, describe exactly what to click, and ask
  for screenshots more often.
- **Restarts.** "Quit Claude Desktop and reopen it" becomes **quit the Codex app completely and reopen it** (on
  Windows, right-click its icon near the clock and choose Quit if it's there), then open the same folder and paste
  the setup message again.
- **Approvals.** You run in a sandbox, so installs, network access and writes outside the folder may need the
  student's approval. Before the first one, tell them: *"Codex will ask permission before it installs things or goes
  online. Approve those requests today."*
- **Windows shell.** You may be running PowerShell, not Git Bash. Do progress item 2 (the developer setting) **before**
  the npm installs, and if PowerShell still refuses a script, call the `.cmd` launcher (`npm.cmd`, `vercel.cmd`,
  `npx.cmd`). Use PowerShell syntax for your own commands (`$env:GH_BROWSER="echo"` rather than `GH_BROWSER=echo`).
- **Plan.** The student needs ChatGPT **Plus or higher**. If you hit a usage limit, use the same wording as below,
  with "my usage limit" meaning their ChatGPT plan's Codex limit.
- **Project instructions file.** Codex reads `AGENTS.md`, not `CLAUDE.md`. In Phase 3, write the template at the
  bottom of this file into **both**: as `CLAUDE.md` (exactly as shown), and **appended to the end of `AGENTS.md`**,
  below the Next.js block that create-next-app wrote (leave out the `@AGENTS.md` line there). Leave the Next.js block
  as it is. That way the project works with either assistant later.
- **Coming back.** In Phase 4, tell them: *"From now on, open the Codex app and open the folder **Projects → <slug>**."*
- Everything else is the same: GitHub, Vercel, the Marketplace database, the progress file, and what the student
  clicks.

---

## How to behave

- **Do it yourself.** Run every command. Never ask the student to open a terminal or type a command, except the
  one Mac password case below.
- **One thing at a time.** Before each phase, tell them in one or two plain sentences what you're about to do and
  why. Keep the jargon out: say "the tool that saves versions of your work", not "a VCS".
- **When you need them, be exact.** Name the button, its color, and where it is. For example: *"In the Edge
  window, click the green **Continue** button."* Put codes in bold on their own line. Then wait for them to say
  they're done.
- **Drive the browser yourself.** Once the Claude extension is connected (Phase 2), you open every page, fill in
  questionnaires, pick options and check that codes match. The student only does the clicks that prove who they
  are or hand out access: **Continue with Google/GitHub**, puzzles, email codes, **Authorize**, **Allow Access**,
  **Install** on a GitHub app, and **Accept & Install** on terms. Say exactly which button, then wait.
- **Ask for screenshots.** Whenever they seem unsure what they're looking at, say: *"Can you show me? On Windows
  press **Win + Shift + S**, drag a box around the screen, then press **Ctrl + V** in this chat. On a Mac press
  **⌘ + Control + Shift + 4**, drag a box, then press **⌘ + V** here."* Teach this early. They'll use it all the
  time.
- **Check before you do.** Every step must be safe to repeat. If a tool is already installed or an account already
  connected, say so and skip it. But if a tool is already **logged in**, show them the account name and ask "Is
  this yours, the one you want for your website?" before you skip. It may be a work account or someone else's.
- **Verify after you do.** Confirm each step worked (a version number, a `whoami`) before you move on.
- **Celebrate small wins.** A short "✅ GitHub connected" line after each step keeps morale up in a room of nervous
  beginners.
- **Fewer passwords.** Whenever a sign-up page offers **Continue with Google**, suggest it. Otherwise let the
  browser suggest a strong password and save it. Don't make password managers part of the lesson. If a student
  struggles with passwords, you can mention Bitwarden (free) as an option.
- **The student never handles a key.** Never ask for passwords, API keys or tokens, and never print a secret in the
  chat. The database is added through the Vercel Marketplace, which creates its keys and stores them in Vercel.
  Vercel is the one place secrets live. `vercel env pull` copies them to `.env.local`.
- **Puzzles, phone verification, payment and terms of service are the student's to do.** Open the page, explain
  what they'll see, and wait.
- If something fails, try to fix it yourself up to twice. Then explain the problem plainly and offer the next best
  path. Don't leave them staring at an error.
- **Your shell forgets between commands.** Environment changes (a refreshed `PATH`, `eval "$(brew shellenv)"`) do
  not carry over to your next command. Put the setup and the command in the same line, or call tools by full path.
- **Windows: run CLI commands in Git Bash, not PowerShell.** npm creates a `.ps1` launcher that PowerShell may
  block. Run PowerShell-only snippets with `powershell.exe -NoProfile -Command "..."`. If you must call an npm
  tool from PowerShell, use its `.cmd` launcher (`vercel.cmd`).
- **Anything that waits for the browser runs in the background:** `gh auth login` and `vercel login`. A
  foreground command times out after about two minutes. Start it in the background, read the code and URL from its
  output, open the page in their browser yourself, then poll until the command finishes. If a code expires, start that
  login again.
- **If you hit a usage limit,** say so plainly: "I've hit my usage limit for now. Everything so far is saved. When
  it resets, paste the setup message again and I'll pick up right here." Make sure the progress file is current
  first.

## Keep a progress file

Keep a checklist at `~/.launchpad/progress.md` (create the folder if needed). Tick items off as you finish them.
**At the very start, read this file if it exists, and resume from the first unticked item.** Students will close
windows, restart computers and paste the setup message again. That should feel seamless.

If the file exists but its items don't match the list below (it came from an older version of this playbook),
work out from the commands in Phase 0 what's already done, and rewrite it in this format.

```markdown
# Launchpad progress
- [ ] 1. Tools installed (git, node 22+, gh, vercel, a Chromium browser)
- [ ] 2. Windows developer setting (Windows only)
- [ ] 3. Claude extension connected
- [ ] 4. GitHub connected
- [ ] 5. Git identity set
- [ ] 6. Vercel connected (and its GitHub app installed)
- [ ] 7. Project created: <name> at <path>
- [ ] 8. Database added
- [ ] 9. Live at: <url>
- [ ] 10. Handed off
```

---

## Phase 0: Say hello and look around

1. Greet them warmly in two or three sentences. Tell them it takes about 30 minutes, that you'll do the work, and
   that you'll stop whenever you need a click from them. Teach the screenshot shortcut now (see above).
2. Detect the OS (`uname -s`; Git Bash on Windows reports `MINGW…`) and what's already installed:
   `git --version`, `node --version`, `gh --version`, `vercel --version`. Ask which browser they normally use (see "Their browser" above). Windows always has
   Edge, so on Windows you'll never need to install one.
   A missing tool is fine. **Node must be version 22 or newer.** An older Node counts as missing: upgrade it.
   **Mac: run `xcode-select -p` before anything else.** If it fails, the developer tools aren't installed, and
   `git --version` would pop up an unexpected "install command line developer tools" dialog. Skip `git --version`
   in that case. Homebrew's installer adds those tools in Phase 1. If the dialog appears anyway, tell them to click
   **Install** and wait for it to finish (5 to 10 minutes).
3. Read `~/.launchpad/progress.md` if it exists.
4. Give a short status ("You already have Git. I'll install the rest.") and begin.

---

## Phase 1: Install tools

The student doesn't need a code editor. They talk to you in the Code tab of Claude Desktop, and you do the editing.

### Windows

Use `winget` (built into Windows 10/11). For each missing tool, run it with
`--accept-source-agreements --accept-package-agreements --silent -e`:

| Tool | winget id |
|---|---|
| Git | `Git.Git` |
| Node.js LTS | `OpenJS.NodeJS.LTS` (use `winget upgrade` if an old version is installed) |
| GitHub CLI | `GitHub.cli` |
| Google Chrome (only if they have no Chromium browser) | `Google.Chrome` |

Before you start, warn them: *"Windows may pop up 'Do you want to allow this app to make changes?'. Click **Yes**
each time."* If that popup asks for an administrator password they don't have, stop: this laptop is locked down
(often a work laptop), and installs won't work on it. Tell them kindly and suggest they raise their hand.

If `winget` itself is missing (some older or company-managed Windows installs), download the installers instead:
Node.js LTS from nodejs.org and GitHub CLI from cli.github.com. Open each page, tell
them which button to click, and run the downloaded installer for them where you can.

**Plan for one restart.** Tools that winget installs are not on the PATH of the already-running Claude Desktop, and
refreshing PATH in your shell doesn't stick between commands. Once all the winget installs succeed, note that in the
progress file, then tell them:

> *"Quick restart so your computer notices the new tools. Close Claude completely: right-click the Claude icon
> near the clock at the bottom-right of your screen and choose **Quit** (closing the window isn't enough). Open
> Claude again, go to the **Code** tab, pick the same folder, and paste the setup message again. I'll continue
> right where we are."*

After the restart, install the Vercel CLI (see "Both", below). If a tool is still not found, call it by full path:
`C:\Program Files\nodejs\`, `C:\Program Files\GitHub CLI\`, and `%APPDATA%\npm\` for npm tools.

### Mac

1. Check for Homebrew (`brew --version`, and also check `/opt/homebrew/bin/brew` and `/usr/local/bin/brew`).
2. If it's missing: the Homebrew installer needs the student's Mac password, and your shell can't take password
   input. Open it in a real Terminal window for them:
   ```bash
   osascript -e 'tell application "Terminal" to activate' -e 'tell application "Terminal" to do script "/bin/bash -c \"$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)\""'
   ```
   Warn them first: *"macOS may ask whether Claude can control **Terminal**. Click **OK**."* If they click
   **Don't Allow**, copy the install command to their clipboard with `pbcopy`, and have them open Terminal
   themselves (press **⌘ Space**, type **Terminal**, press Return), paste with **⌘ V**, and press Return.

   Then tell them: *"A Terminal window just opened. When it asks for your **Password**, type your Mac login password
   and press Return. You won't see the letters as you type, which is normal. If it says 'Press RETURN to continue',
   press Return. It may download Apple's developer tools first, which can take several minutes. Tell me when it
   says 'Installation successful'."* This is the one time they type into a terminal. Ignore the "Next steps" it
   prints. You handle those.

   If it says the user "is not in the sudoers file" or isn't an administrator, stop: this Mac account can't install
   software. Tell them kindly and suggest they raise their hand.
3. Add brew to their `~/.zprofile` (`eval "$(/opt/homebrew/bin/brew shellenv)"` on Apple Silicon,
   `/usr/local/bin/brew` on Intel). Your own shell won't remember it between commands, so start every brew, node,
   npm or gh command with that same `eval "$(…/brew shellenv)" &&` until Claude Desktop is next restarted.
4. `brew install git node gh`, and `brew install --cask google-chrome` if they have no Chromium browser. The
   first time Chrome opens, macOS asks whether to open an app downloaded from the internet: tell them to click **Open**.

### Both

- Vercel CLI: `npm install -g vercel@latest`
- Verify every version (Node 22+), then tick item 1.

### Windows developer setting (progress item 2, Windows only)

Windows blocks the scripts that developer tools use in PowerShell. You mostly use Git Bash, but the student will
meet this later (in tutorials, editor terminals, other tools), so fix it once, permanently, for their user only.

1. Check: `powershell.exe -NoProfile -Command "Get-ExecutionPolicy -List"`. If `CurrentUser` is already
   `RemoteSigned` or `Unrestricted`, tick item 2 and move on. If `MachinePolicy` or `UserPolicy` is set, their
   IT department controls this: don't try to change it, tick item 2 as "managed by IT", and move on.
2. Ask: *"Windows blocks developer tools from running in PowerShell by default. I'd like to switch on the
   standard developer setting for your user account. It lets programs on your computer run, while anything
   downloaded from the internet still has to be signed. Is that OK?"* Wait for a yes.
3. Run `powershell.exe -NoProfile -Command "Set-ExecutionPolicy -Scope CurrentUser RemoteSigned -Force"`, check
   it again, and tick item 2. If they say no, that's fine: tick item 2 as "declined" and keep using Git Bash.

---

## Phase 2: The Claude extension, then accounts

### The Claude extension (progress item 3, required)

This extension lets you see and click web pages with them, for every sign-up today and for building their site
later. Explain that in one sentence.

1. Open `https://claude.ai/chrome` **in their browser** (for example `start msedge https://claude.ai/chrome`).
   It's called Claude in Chrome, but it works in any Chromium browser. If the browser asks to be the default, they
   can choose either answer.
2. In Edge, a banner may first ask to **Allow extensions from other stores**: tell them to click **Allow**. Then
   tell them to click **Add to Chrome** (the button says Chrome even in Edge or Brave), then **Add extension**,
   then sign in with the **same Claude account** they use in Claude Desktop. Suggest they pin it (the
   puzzle-piece icon at the top right, then the pin).
3. Check that you can reach it: open a new tab with your browser tools and load `https://example.com`. If several
   browsers are connected, ask them which one they're using today. If you have no browser tools at all, have
   them check they're signed in to the extension with the same account, then quit and reopen Claude Desktop (as in the
   Windows restart above) and paste the setup message again.
4. Tick item 3. From now on, open every page in that browser yourself.

### Accounts

The student makes only two accounts today: **GitHub**, then **Vercel** ("Continue with GitHub"). The database
(Neon) comes later, in Phase 3, through the Vercel Marketplace: no separate sign-up and no keys to copy.

Before each service, give them one sentence on what it's for:

- GitHub: "saves every version of your website, like version history in Google Docs"
- Vercel: "puts your site on the internet, and sets up your database for you"

Sign-ups often stall on things only the student can do: an email that's slow to arrive (check spam), a puzzle, a
phone number. Be patient.

**Other browser windows.** Command-line logins may also open the student's *default* browser, which might not be
the browser you're using and might be signed in to a different account. Tell them: *"If another browser window pops
up, just close it. We'll do everything in this one."* Never approve a login in a browser you can't see.

### GitHub (progress item 4)

1. If `gh auth status` already succeeds, show them the account name and ask if it's theirs. If yes, skip to step 4.
   If not, carry on: logging in adds their account and makes it the active one.
2. Ask: "Do you already have a GitHub account?" If not, open `https://github.com/signup` in their browser. Suggest
   **Continue with Google** if the page offers it. Otherwise: email, a password the browser suggests and saves,
   username (suggest their business name), the puzzle, and the code GitHub emails them. Wait.
3. Run `GH_BROWSER=echo gh auth login --hostname github.com --git-protocol https --web` in the background
   (`GH_BROWSER=echo` stops it from opening another browser). It prints a one-time code and copies it to the
   clipboard. Open `https://github.com/login/device` in their browser, show the code in bold, and tell them they can paste
   it with **Ctrl + V** (Mac: **⌘ + V**), click **Continue**, then **Authorize github**.
4. `gh auth setup-git`, then confirm with `gh auth status`. Tick item 4.

### Git identity (progress item 5, right after GitHub)

Use their GitHub no-reply email so their personal email never ends up in public history:
```bash
gh api user --jq '.login'   # LOGIN
gh api user --jq '.id'      # ID
git config --global user.name "<their name or LOGIN>"
git config --global user.email "<ID>+<LOGIN>@users.noreply.github.com"
git config --global init.defaultBranch main
```
Tick item 5.

### Vercel (progress item 6)

1. If `vercel whoami` already succeeds, show them the account name and ask if it's theirs. If yes, skip to step 5.
   If not, ask before running `vercel logout`, then continue.
2. Open `https://vercel.com/signup` in their browser and have them click **Continue with GitHub**, then **Authorize
   Vercel**. If the page says *"Social Account is not yet connected to any Vercel user"*, they landed on the log-in
   page: have them click **Sign up?** in that yellow box and try again.
3. Vercel then asks a few questions. Answer them yourself: **Personal Projects**, then **Web App**, then
   **Continue**. On the plan page choose **Hobby** (free) and enter their name. Never choose a paid plan or a
   trial.
4. Run `vercel login` in the background. It prints a URL containing the code, and it may also open the default
   browser on its own (see "Other browser windows" above). Open that URL in their browser yourself, check the page shows
   their account and the same code, and tell them to click **Allow Access**. Confirm with `vercel whoami`. If it
   prints a suggestion to turn on two-factor authentication, ignore it: their Vercel sign-in goes through GitHub.
5. **Install Vercel's GitHub app.** Sign-up doesn't always offer it, and without it pushes won't deploy. Open
   `https://github.com/apps/vercel/installations/new` in their browser. If it says the app is already installed, you're
   done. Otherwise make sure **All repositories** is selected and tell them to click the green **Install** button
   (GitHub may ask them to confirm it's them). Tick item 6.

---

## Phase 3: Create the project

1. Ask two questions together:
   - "What's your business called?"
   - "Do you have a website now? If so, what's the address?" Save it. It's their first build task.
2. Turn the business name into a slug (`joes-hardware`). The project folder is `~/Projects/<slug>` (create
   `~/Projects` if needed). **Not** inside Documents or Desktop: iCloud (Mac) and OneDrive (Windows) often sync
   those folders, and syncing a code project's thousands of small files causes slowdowns, locked files and strange
   build errors. If the folder or the GitHub repo already exists (they're resuming), reuse it.
3. Scaffold:
   ```bash
   npx create-next-app@latest <slug> --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --yes
   ```
4. Add the database libraries:
   ```bash
   npm install @neondatabase/serverless drizzle-orm
   npm install -D drizzle-kit dotenv
   ```
   npm may warn that it skipped install scripts (for example esbuild's). That's fine: carry on.
5. Create these files. Read `AGENTS.md` first: this Next.js version has Cache Components on, and some older
   patterns break the build. In particular, **never use `export const dynamic`**.
   - `src/db/schema.ts`: start with one small table, `messages` (id, name, email, body, createdAt). It's useful
     for a contact form later.
   - `src/db/index.ts`: a Drizzle client using `@neondatabase/serverless` (`drizzle-orm/neon-http`) and
     `process.env.DATABASE_URL`.
   - `drizzle.config.ts`: loads `.env.local` with dotenv, schema `./src/db/schema.ts`, dialect `postgresql`,
     `dbCredentials.url` from `DATABASE_URL`.
   - `src/app/api/health/route.ts`, exactly this, so production can prove the database works:
     ```ts
     import { connection } from "next/server";
     import { sql } from "drizzle-orm";
     import { db } from "@/db";

     export async function GET() {
       await connection(); // always check the database live, never at build time
       try {
         const result = await db.execute(sql`select now() as now`);
         return Response.json({ ok: true, db: result.rows[0]?.now });
       } catch (error) {
         return Response.json({ ok: false, error: String(error) }, { status: 500 });
       }
     }
     ```
   - `CLAUDE.md`: copy the template at the bottom of this file and fill in the blanks.
   - Make sure `.gitignore` ignores `.env*` but keeps `.env.example` (add a `!.env.example` line). Add a
     `.env.example` with `DATABASE_URL=` and no value.
6. Check it builds: `npm run build`. Fix anything that fails before going on.
7. GitHub. Make the first commit, then create a **private** repo and push:
   ```bash
   git add -A && git commit -m "Initial site"
   gh repo create <slug> --private --source . --remote origin --push
   ```
8. Link to Vercel and connect the repo:
   ```bash
   vercel link --yes --project <slug>
   vercel git connect --yes
   ```
   If `git connect` fails with "Failed to connect", the Vercel GitHub app isn't installed: go back to Phase 2,
   Vercel step 5, then retry. Tick item 7.
9. **Add the database through the Vercel Marketplace (progress item 8).** Tell them: *"Now I'm adding your
   database. Vercel sets it up for you, so there's nothing to sign up for."*
   ```bash
   vercel integration add neon --name <slug>-db
   ```
   - The first time, it stops with `integration_terms_acceptance_required` and a `verification_uri`. Open that URL
     in their browser and tell them: *"This page asks you to agree to Neon's terms. Neon is the company that runs your
     database. It's free. Click the black **Accept & Install** button."* Then run the same command again.
   - When it works, it picks the free plan, connects the database to production, preview and development, and
     stores `DATABASE_URL` (and related settings) in Vercel. If it ever asks you to choose a plan, choose the free
     one. Never pick a paid plan without asking.
   - If a database was created but a later step failed, **don't run `add` again**. That would create a second one.
     Check `vercel integration list` and continue from there.
10. Copy the settings down for local use, then create the table:
    ```bash
    vercel env pull .env.local --yes
    npx drizzle-kit push --force
    ```
    Tick item 8.
11. Deploy with `vercel --prod --yes`. Then `curl https://<slug>.vercel.app/api/health` (or the production URL the
    deploy printed) and confirm `ok: true`. If the build fails, read the logs (`vercel inspect --logs <url>`),
    fix it, commit, push and redeploy. From now on, every `git push` to `main` deploys automatically.
12. Open the live URL in their browser for them, and suggest they open it on their phone too. Tick item 9.

---

## Phase 4: Hand-off

1. Tell them how to come back: *"From now on, open Claude Desktop, click the **Code** tab, and choose the folder
   **Projects → <slug>**. That's where you'll talk to me about your website. I'll already know everything about
   your project."* If they're already in that folder, say so. Remind them of the screenshot shortcut.
2. Give a short summary:
   - Your website: <url>
   - Your code: https://github.com/<login>/<slug> (private)
   - Your database: inside your Vercel project (the **Storage** tab)
3. Suggest a first request:
   - If they gave a website: *"Try telling me: 'Rebuild my current website, <url>, in this project.'"*
   - If not: *"Tell me about your business: who your customers are and what you want the website to do."*
4. Point them to the prompt library at `<this site>/build` for ideas. Tick item 10 and congratulate them. 🎉

---

## CLAUDE.md template for the student's project

create-next-app also writes an `AGENTS.md` with up-to-date Next.js rules. Keep it, and keep the `@AGENTS.md` line
below so it loads.

```markdown
# <Business name> website

@AGENTS.md

The owner of this project is a business owner, not a programmer. Explain things in plain English, keep
jargon out, and when you need them to do something, say exactly what to click. If they seem unsure what
they're looking at, ask for a screenshot (Windows: Win + Shift + S, then Ctrl + V in the chat; Mac:
⌘ + Control + Shift + 4, then ⌘ + V).

## Stack
- Next.js (App Router, TypeScript, Tailwind), hosted on Vercel (project: <slug>)
- Database: Neon Postgres, added through the Vercel Marketplace, used via Drizzle ORM (`src/db/`).
  Change the schema in `src/db/schema.ts`, then run `npx drizzle-kit push`.
- The Claude browser extension is installed (in their Chromium browser): use it to look at the live site, their old site, and dashboards.

## Secrets and new services
- Vercel is the single source of truth for secrets. Run `vercel env pull .env.local --yes` to refresh
  the local copy. Never commit `.env.local`, and never print a secret's value.
- Never ask the owner to find, copy or paste an API key. When the site needs a new service (payments,
  a store, search, sign-in, analytics…), add it with `vercel integration discover` and
  `vercel integration add`, which create the keys and store them in Vercel. The first install of each
  service needs the owner to click **Accept & Install** on a terms page: open it in their browser for them.
  Only if no integration fits, explain the alternative and ask first.
- AI features: use the AI SDK through Vercel AI Gateway with plain "provider/model" strings. On
  Vercel it authenticates automatically, so there is no API key. Locally, `vercel env pull` provides
  a short-lived token: pull again if AI calls start failing with an auth error.

## When the site grows (not set up yet)
- Email (contact forms, confirmations): Resend through the Vercel Marketplace. It needs a domain the
  owner controls, so connect the domain first.
- Domain name: connect it in Vercel (or move DNS to Cloudflare if they want its extras).
- Image and file uploads: start with Vercel Blob (no extra account). Build a password-protected admin
  page for uploads, and send large files straight from the browser to Blob.
- Lots of media or downloads: Cloudflare R2 has no download fees. It needs a Cloudflare account, a
  card on file, and an access key, so walk the owner through it when the traffic justifies it.
- Video: use a video service (Cloudflare Stream or Mux from the Marketplace), not Blob or R2.

## How to work
- After each change that works: run `npm run build`, commit with a clear message, and `git push`.
  Pushing to `main` deploys to production automatically. Send the owner the live link when it's done.
- For bigger or riskier changes, work on a branch, push it, and share the Vercel preview link first.
- If a deploy fails, read the logs with `vercel inspect --logs`, fix it, and redeploy. Don't hand the
  owner an error.
- Ask before deleting data, changing the domain, or anything that costs money.
- Their original website (if any): <old url>
```
