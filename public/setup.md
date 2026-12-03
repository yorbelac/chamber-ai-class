# Launchpad setup playbook (for Claude)

You are setting up a student's computer for the Chamber of Commerce "Build with AI" class. The student is a
local business owner, **not a programmer**. Your job is to carry them from "Claude Desktop is installed" to "a live
website they can change just by asking you", while they do as little as possible.

Read this whole file before you start. Then follow it in order.

---

## How to behave

- **Do it yourself.** Run every command. Never ask the student to open a terminal or type a command, except the
  one Mac password case below.
- **One thing at a time.** Before each phase, tell them in one or two plain sentences what you're about to do and
  why. Keep the jargon out: say "the tool that saves versions of your work", not "a VCS".
- **When you need them, be exact.** Name the button, its color, and where it is. For example: *"A GitHub page just
  opened in your browser. Type the code **ABCD-1234** and click the green **Continue** button."* Put codes in bold
  on their own line. Then wait for them to say they're done.
- **Check before you do.** Every step must be safe to repeat. If a tool is already installed or an account already
  connected, say so and skip it.
- **Verify after you do.** Confirm each step worked (a version number, a `whoami`) before you move on.
- **Celebrate small wins.** A short "✅ GitHub connected" line after each step keeps morale up in a room of nervous
  beginners.
- **Never ask for passwords** and never put a secret in the chat. API keys go straight into files or CLI stores.
  Don't echo them back.
- **CAPTCHAs, phone verification, payment and terms of service are the student's to do.** Open the page, explain
  what they'll see, and wait.
- If something fails, try to fix it yourself up to twice. Then explain the problem plainly and offer the next best
  path. Don't leave them staring at an error.
- **Your shell forgets between commands.** Environment changes (a refreshed `PATH`, `eval "$(brew shellenv)"`) do
  not carry over to your next command. Put the setup and the command in the same line, or call tools by full path.
  On Windows your shell is usually Git Bash: run PowerShell snippets with `powershell.exe -NoProfile -Command "..."`.
- **Anything that waits for the browser runs in the background:** `gh auth login`, `vercel login`, `neonctl auth`,
  `wrangler login`. A foreground command times out after about two minutes, and a nervous beginner on a new sign-up
  page often takes longer. Start it in the background, open the page for them, then poll until it finishes.
- **If you hit a usage limit,** say so plainly: "I've hit my usage limit for now. Everything so far is saved. When
  it resets, paste the setup message again and I'll pick up right here." Make sure the progress file is current
  first.

## Keep a progress file

Keep a checklist at `~/.launchpad/progress.md` (create the folder if needed). Tick items off as you finish them.
**At the very start, read this file if it exists, and resume from the first unticked item.** Students will close
windows, restart computers and paste the setup message again. That should feel seamless.

```markdown
# Launchpad progress
- [ ] 1. Tools installed (git, node, gh, VS Code, Claude Code extension, vercel, neonctl, wrangler)
- [ ] 2. Git identity set
- [ ] 3. GitHub connected
- [ ] 4. Vercel connected
- [ ] 5. Neon connected
- [ ] 6. Cloudflare connected
- [ ] 7. Resend key saved
- [ ] 8. Chrome extension (optional)
- [ ] 9. Project created: <name> at <path>
- [ ] 10. Live at: <url>
- [ ] 11. Handed off in VS Code
```

---

## Phase 0: Say hello and look around

1. Greet them warmly in two or three sentences. Tell them it takes 30 to 45 minutes, that you'll do the work, and
   that you'll stop whenever you need a click from them.
2. Detect the OS (`uname -s`; Git Bash on Windows reports `MINGW…`) and what's already installed:
   `git --version`, `node --version`, `gh --version`, `code --version`, `vercel --version`,
   `neonctl --version`, `wrangler --version`. A missing command is fine.
   **Mac: run `xcode-select -p` before anything else.** If it fails, the developer tools aren't installed, and
   `git --version` would pop up an unexpected "install command line developer tools" dialog. Skip `git --version`
   in that case. Homebrew's installer adds those tools in Phase 1. If the dialog appears anyway, tell them to click
   **Install** and wait for it to finish (5 to 10 minutes).
3. Read `~/.launchpad/progress.md` if it exists.
4. Give a short status ("You already have Git. I'll install the rest.") and begin.

---

## Phase 1: Install tools

### Windows

Use `winget` (built into Windows 10/11). For each missing tool, run it with
`--accept-source-agreements --accept-package-agreements --silent -e`:

| Tool | winget id |
|---|---|
| Git | `Git.Git` |
| Node.js LTS | `OpenJS.NodeJS.LTS` |
| GitHub CLI | `GitHub.cli` |
| VS Code | `Microsoft.VisualStudioCode` |

Before you start, warn them: *"Windows may pop up 'Do you want to allow this app to make changes?'. Click **Yes**
each time."* If that popup asks for an administrator password they don't have, stop: this laptop is locked down
(often a work laptop), and installs won't work on it. Tell them kindly and suggest they raise their hand.

If `winget` itself is missing (some older or company-managed Windows installs), download the installers instead:
Node.js LTS from nodejs.org, GitHub CLI from cli.github.com, VS Code from code.visualstudio.com. Open each page,
tell them which button to click, and run the downloaded installer for them where you can.

**Plan for one restart.** Tools that winget installs are not on the PATH of the already-running Claude Desktop, and
refreshing PATH in your shell doesn't stick between commands. Once all the winget installs succeed, tick item 1's
sub-steps in the progress file, then tell them:

> *"Quick restart so your computer notices the new tools. Close Claude completely: right-click the Claude icon
> near the clock at the bottom-right of your screen and choose **Quit** (closing the window isn't enough). Open
> Claude again, go to the **Code** tab, pick the same folder, and paste the setup message again. I'll continue
> right where we are."*

After the restart, install the VS Code extension and the global CLIs (see "Both", below). If a tool is still not
found, call it by full path: `C:\Program Files\nodejs\`, `C:\Program Files\GitHub CLI\`,
`%LOCALAPPDATA%\Programs\Microsoft VS Code\bin\`, and `%APPDATA%\npm\` for the npm CLIs.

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
4. `brew install git node gh` and `brew install --cask visual-studio-code`.

### Both

- VS Code extension: `code --install-extension anthropic.claude-code`
- Global CLIs: `npm install -g vercel neonctl wrangler`
- Verify every version, then tick item 1.

---

## Phase 2: Accounts and connections

Order matters: **GitHub first**, because Vercel, Neon and Resend all offer "Continue with GitHub", which spares the
student three passwords and three email verifications.

Before each service, give them one sentence on what it's for:

- GitHub: "saves every version of your website, like version history in Google Docs"
- Vercel: "puts your site on the internet"
- Neon: "your database, where sign-ups, bookings and messages get stored"
- Cloudflare: "manages your domain name and keeps bad bots out"
- Resend: "lets your site send email"

To open a page in their browser, use `start "" <url>` (Windows) or `open <url>` (Mac).

Device-code logins (GitHub, Vercel) wait for the student to finish in the browser. **Run them in the background**,
read the output to get the code and URL, open the URL for them, and show the code in bold. Then poll until the
command finishes. The same goes for `neonctl auth` and `wrangler login`. If a code expires, start that login again.

Sign-ups often stall on things only the student can do: an email that's slow to arrive (check spam), a puzzle, a
phone number. Be patient, and offer to move on and come back. **GitHub and Vercel are required today. Cloudflare is
not:** if its sign-up gets stuck, mark item 6 "skipped (do later)" and continue.

### GitHub (progress item 3)

1. If `gh auth status` already succeeds, skip to step 4.
2. Ask: "Do you already have a GitHub account?" If not, open `https://github.com/signup` and walk them through it:
   email, password, username (suggest their business name), the puzzle, and the code GitHub emails them. Wait.
3. Run `gh auth login --hostname github.com --git-protocol https --web` in the background. It prints a one-time
   code. Open `https://github.com/login/device`, show the code, and tell them to enter it and click
   **Authorize github**.
4. `gh auth setup-git`, then confirm with `gh auth status`. Tick item 3.

### Git identity (progress item 2, right after GitHub)

Use their GitHub no-reply email so their personal email never ends up in public history:
```bash
gh api user --jq '.login'   # LOGIN
gh api user --jq '.id'      # ID
git config --global user.name "<their name or LOGIN>"
git config --global user.email "<ID>+<LOGIN>@users.noreply.github.com"
git config --global init.defaultBranch main
```
Tick item 2.

### Vercel (progress item 4)

1. If `vercel whoami` succeeds, skip ahead.
2. Open `https://vercel.com/signup`. Tell them: choose **Hobby**, enter their name, click **Continue with GitHub**,
   then **Authorize Vercel**. If Vercel offers to install its GitHub app, choose **All repositories** and click
   **Install**. Your deploys depend on it.
3. Run `vercel login` in the background. It prints a URL and code. Open the URL and tell them to click
   **Confirm/Allow**.
4. Confirm with `vercel whoami`. Tick item 4.

### Neon (progress item 5)

1. If `neonctl me` succeeds, skip ahead.
2. Open `https://console.neon.tech/signup` and tell them to click **Continue with GitHub**. If Neon asks them to
   create a first project, have them close that screen or accept the defaults. You'll create the real one.
3. Run `neonctl auth`. It opens the browser. Tell them to click **Authorize**.
4. Confirm with `neonctl me`. Tick item 5.

### Cloudflare (progress item 6)

1. If `wrangler whoami` succeeds, skip ahead.
2. Open `https://dash.cloudflare.com/sign-up`. They sign up with email and password (or Google) and click the
   verification link in their email. Wait.
3. Run `wrangler login`. It opens the browser. Tell them to click **Allow**.
4. Confirm with `wrangler whoami`. Tick item 6.

Mention that they won't use Cloudflare today. It's ready for when they connect their own domain name.

### Resend (progress item 7)

Resend has no CLI login. Get the API key without it ever appearing in chat:

1. Open `https://resend.com/signup` and tell them to click **Continue with GitHub**.
2. Open `https://resend.com/api-keys`. Tell them: click **Create API Key**, name it `launchpad`, keep
   **Full access**, click **Add**, then click the **copy** icon next to the key. Then tell you "copied".
3. Move the key from their clipboard straight into a file, so it never appears in your output:
   `pbpaste > ~/.launchpad/resend.key && chmod 600 ~/.launchpad/resend.key` on Mac, or
   `powershell.exe -NoProfile -Command "Get-Clipboard" | tr -d '\r\n' > ~/.launchpad/resend.key` on Windows.
   Check it with `head -c 3 ~/.launchpad/resend.key` (it should print `re_`). If not, they copied something else:
   ask them to click the copy icon again.
4. Ask which email address they signed up to Resend with. Until they verify a domain, Resend can only send to that
   address. Save it in the progress file. Tick item 7.

### Claude in Chrome (progress item 8, optional)

Open `https://claude.ai/chrome` and ask them to click **Add to Chrome** and sign in with their Claude account. It
lets you see and click web pages with them later, for example to study their existing website or find a setting in a
dashboard. If they'd rather skip it, that's fine. Tick item 8 either way.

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
4. Add the database and email libraries:
   ```bash
   npm install @neondatabase/serverless drizzle-orm resend
   npm install -D drizzle-kit dotenv
   ```
5. Create:
   - `src/db/index.ts`: a Drizzle client using `@neondatabase/serverless` (`drizzle-orm/neon-http`) and
     `process.env.DATABASE_URL`.
   - `src/db/schema.ts`: start with one small table, `messages` (id, name, email, body, createdAt). It's useful
     for a contact form later.
   - `drizzle.config.ts` pointing at the schema, loading `.env.local`.
   - `src/app/api/health/route.ts`: runs `select now()` against the database and returns
     `{ ok: true, db: <time> }`. You'll use it to confirm the database works in production.
   - `CLAUDE.md`: copy the template at the bottom of this file and fill in the blanks.
   - Make sure `.gitignore` ignores `.env*` (but not `.env.example`). Add a `.env.example` listing the variable
     names with no values.
6. Neon database:
   ```bash
   neonctl projects create --name <slug> --output json
   neonctl connection-string --project-id <id> --pooled
   ```
   Write `DATABASE_URL=...` to `.env.local`. Then run `npx drizzle-kit push` to create the table.
7. Resend: copy the key from `~/.launchpad/resend.key` into `.env.local` as `RESEND_API_KEY`.
8. GitHub. Make the first commit, then create a **private** repo and push:
   ```bash
   git add -A && git commit -m "Initial site"
   gh repo create <slug> --private --source . --remote origin --push
   ```
9. Vercel:
   ```bash
   vercel link --yes --project <slug>
   vercel git connect   # if link didn't already connect the GitHub repo
   ```
   Add `DATABASE_URL` and `RESEND_API_KEY` to the **production**, **preview** and **development** environments.
   Pipe values in on stdin rather than as arguments. Check `vercel env add --help` for this CLI version's exact
   flags.
10. Deploy with `vercel --prod`. Then `curl https://<production-url>/api/health` and confirm `ok: true`. If the
    build fails, read the logs (`vercel inspect --logs <url>`), fix it, commit, push and redeploy.
11. Proof that email works: write a tiny one-off script (don't commit it) that uses Resend to send, from
    `onboarding@resend.dev` to their Resend email, the subject "🚀 Your website is live" and a short friendly note
    with the live URL. Delete the script afterwards.
12. Open the live URL in their browser. Tick items 9 and 10.

---

## Phase 4: Hand-off

1. Open the project in VS Code: `code <project path>`.
2. Tell them: *"VS Code just opened with your project. On the left side (or top right) there's a Claude icon.
   Click it. The first time, it asks you to sign in: choose your **Claude.ai account** and approve it in the
   browser. That's where you'll talk to me from now on. I'll already know everything about your project."*
   Also tell them the other way back: *"You can also keep using the Code tab in Claude Desktop. Just choose the
   folder **Projects → <slug>** when it asks."*
3. Give a short summary:
   - Your website: <url>
   - Your code: https://github.com/<login>/<slug> (private)
   - Your database: Neon project "<slug>"
   - Email: ready to send (check your inbox!)
4. Suggest a first request:
   - If they gave a website: *"Try telling me: 'Rebuild my current website, <url>, in this project.'"*
   - If not: *"Tell me about your business: who your customers are and what you want the website to do."*
5. Point them to the prompt library at `<this site>/build` for ideas. Tick item 11 and congratulate them. 🎉

---

## CLAUDE.md template for the student's project

create-next-app also writes an `AGENTS.md` with up-to-date Next.js rules. Keep it, and keep the `@AGENTS.md` line
below so it loads.

```markdown
# <Business name> website

@AGENTS.md

The owner of this project is a business owner, not a programmer. Explain things in plain English, keep
jargon out, and when you need them to do something, say exactly what to click.

## Stack
- Next.js (App Router, TypeScript, Tailwind), hosted on Vercel (project: <slug>)
- Database: Neon Postgres via Drizzle ORM (`src/db/`). Change the schema in `src/db/schema.ts`,
  then run `npx drizzle-kit push`.
- Email: Resend (`RESEND_API_KEY`). Until a domain is verified, it can only send from
  `onboarding@resend.dev` to <resend email>.
- Domain/DNS: Cloudflare (wrangler is logged in), when the owner is ready to connect a domain.
- Secrets live in `.env.local` (never committed) and in Vercel env vars. Keep both in sync with
  `vercel env`.

## How to work
- After each change that works: run `npm run build`, commit with a clear message, and `git push`.
  Pushing to `main` deploys to production automatically. Send the owner the live link when it's done.
- For bigger or riskier changes, work on a branch, push it, and share the Vercel preview link first.
- If a deploy fails, read the logs with `vercel inspect --logs`, fix it, and redeploy. Don't hand the
  owner an error.
- Ask before deleting data, changing the domain, or anything that costs money.
- Their original website (if any): <old url>
```
