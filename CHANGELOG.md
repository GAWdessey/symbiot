# Changelog

What each Symbiot release brought, newest first. When Approve bumps the version, it writes that release here from the tasks it approved, worded as release notes by your connected AI (or in the tasks' own words without one), for anyone who installs the app: what changed in it, never whose work it was (no projects, people, accounts, services, run ids or task wording of the person who made it). The app shows the releases newer than yours under "What's new" when it offers an update, and once more after you update.

## Unreleased

- **Closed the other ways a run could restart Symbiot under itself:** through its own quit and update buttons, by its port or process, inside `bash -c`, or by reinstalling it. Each now asks you to reopen instead.
- **One card to reopen Symbiot, however many runs need it:** it lists what waits on it, and **Reopen Symbiot now** is done by Symbiot itself, once open runs finish. When it's back, what waited is open again and carries on.
- **Symbiot no longer starts work on its own that a project's list already has**: when its next idea is a job already waiting on something, or already done, in other words or by the same PR, no agent run is spent on it. A fault that comes back still starts one.
- **"No AI connected" shows on a phone too**: at a phone's width the line was hidden, so nothing at the top said Symbiot couldn't work. It now has a row of its own under the header, on Home and over any open page, and a tap opens the place to connect one. "Checking your Claude sign-in…" shows there as well. A phone paired with your computer uses the computer's AI, so it gets no such line.
- **The orb in the middle of a phone's Home says how many things need you**, where it was blank. With nothing waiting it says so, where those words used to sit over a group's heading.

## 0.94.14 — 2026-12-09

- **A reply you send leaves its box at once**: Home's cards, the Workdesk's questions, a report's and an update's ask box, Marketing's change box and Home's chat empty the moment you send. A redraw while the answer is on its way no longer puts your words back, and a failed send returns them with the reason. Sending typed words while the mic is listening stops the mic.
- **The agent's reply sits on the question you asked it**: on the Workdesk, the You / Agent exchange shows in that question's own block, under the question and above its options, with "Sending…" or why it failed on a line there. On a Home card, a failed send scrolls so your words and the reason are both in view.
- **Vault: change a saved password in place**: Edit has a value field (left empty it keeps the saved one; a set of codes can be replaced whole). The unlock box stays in view wherever you scroll, the detail pane and counts follow the search, a shown value on a phone takes the full width with Hide and Copy under it, and an empty vault shows one card with one button.
- Small fixes to the install test and the Windows nightly check.

## 0.94.13 — 2026-11-16

- **Home's assistant knows Symbiot-to-Symbiot sync exists**: its context says sync is built, whether this computer is paired and when it last synced, and how to run it (`symbiot sync now`), so "sync my work from the other computer" is run instead of answered with "I have no record sync is built".

## 0.94.12 — 2026-11-10

- **A list inside a pop-up is read to its very end**, even one that loads more as it's scrolled: `symbiot screens map --whole` and `screens whole` wait at the list's end for the rest to load and carry on, and `screens scroll <id> bottom` goes to the end of all of it, not just of what had loaded. A whole page that loads more at its bottom gets the same wait.
- **A header that sticks at the top of a pop-up's list shows once** in a whole-page map, at the top, instead of on every part of it over the rows it hid; those rows are now in the map.
- The marketing lane reads every scheduled post still to come live, all of it, for its weekly report and to find a post's free day, and lists any slot only its records have apart.

## 0.94.11 — 2026-11-05

- **A goal whose older runs were cleared from the record now finishes and is judged**, instead of reading as still going forever. At most two follow-up runs start per pass, and none in a paused lane.
- **A private repo's Merge PR card names the GitHub login that can open it**, and a new "Merge it for me" button merges it once its checks pass.
- `symbiot shoot`'s still-loading note says "missing it" when only one thing was late.
- Small fixes and improvements.

## 0.94.10 — 2026-10-30

- **Home makes no Merge PR card for an archived repo**, even where you're an admin on it, and never calls a PR that GitHub blocks "ready".
- **Pressing an on/off switch works when its real checkbox is hidden**: the switch is pressed on its face, and Press says when a switch didn't change.

## 0.94.9 — 2026-10-29

- **Home no longer lists a PR to merge in a repo you can't merge into.** A Merge PR card appears only where your GitHub login has push, maintain or admin rights, checked per repo, so repos you only clone stop refilling the list.
- **Home's chat clears cards for real.** It says "cleared" only once Home no longer shows them, and a dismissed Merge PR card stays gone when its CI line changes.
- **A report rewritten with only new times stays read**, and two wordings of one job never run side by side.
- The design critic now holds only PRs that touch UI files.

## 0.94.8 — 2026-10-29

- **Agents and the chat now work from the same facts.** A reply typed under a question that offered options is taken as that question's answer. A new task that names an open one joins it instead of becoming a second job. A run sees the user's own words under a task the chat wrote. Every chat, not only Home's, checks a PR on GitHub before saying whether it merged. A paused lane's queued tasks show on Home. A goal is Done only with proof in the records, never just because its parts ended.
- The test suite no longer fails after 10:00 UTC on the day the shared log was added, which had stopped the 0.94.7 release from publishing.

## 0.94.7 — 2026-10-29

- **Each lane keeps one shared log that every session reads first and writes to.** Agents in a lane's folder, runs beside it, background runs and handovers all add what was asked, what was done and what is still open, with who wrote it and when; every agent's brief starts from it, and the chat answers "where are we" from it too. A request another session leaves as a REQUEST.md, pulled down into the lane's folder, becomes an open request and a task for that lane, so nobody has to carry messages between sessions. `symbiot tether` shows and writes it from a terminal.
- **A question's buttons are its real choices.** Preview lines written above an agent's options (a page's name, address and so on) are shown as part of the question, not offered as answers, so picking one can no longer go down as your answer.
- **An answer starts the lane's agent again, and the task stops saying none came in.** A start that didn't take no longer holds a task once you've answered or the lane has run since, and when there really is nothing new it says the last run already had your newest answer.
- **A question that asks you to approve something shows it.** Pictures, details and long text an agent prepared appear on the question's card as they'll be used: pictures open full size, details read label by label, long text folds behind "Show all". If part of it can't be shown, the card names what's missing and stops saying "as shown", and the agent is told what you couldn't see.
- Small fixes and improvements.

## 0.94.6 — 2026-10-29

- **Reports shows what agents leave in Symbiot's own reports folder.** A report written by a run outside any lane is listed on Reports, and the chat says a report is on Reports only when Reports lists it.
- **A finished read-only run is done.** A lookup that changed no files isn't reopened or left waiting for Approve.
- **A lane card says where its work really stands.** It reads Idle until GitHub answers, names the real blocker ("Needs your merge: PR #…") only while the PR is open, and says when it has been merged.
- **A run beside a lane stays under its lane,** even once its copy is gone, and a copy a run is on is never removed.
- **The design critic of a run beside a lane gets a worktree of its own** and never asks you to make one.
- **On Home, the chat and a "Needs you" card no longer overlap.**

## 0.94.5 — 2026-10-28

- **A card you answered stays answered.** Answer a Home card in either wording, from its own chat, or by a standing decision, and a later run no longer brings it back.
- **A "Needs you" card always asks something.** A line saying a job waits on your answer to a card you already have is no second card, and "Check first" is that job's own, never another lane's state.
- **Reports are kept once, and Approve, Drop and Read stick.** Copies of a report written by different runs are one report, a decision on one applies to all, and a refused option is never offered again.
- **A Workdesk card that says it has a question shows it.** The question is on the card in full, with its answers as buttons, and a question that can't be found is never counted.
- **A paired phone shows your computer's Reports and Dashboard,** and asks for no setup once paired.
- **Home's chat says whether a pull request is open, merged or closed from GitHub itself,** not from an agent's old words.

## 0.94.4 — 2026-10-27

- **Agents can see and press what's inside a page's frames.** A screen map now includes the buttons, links and fields drawn inside a page's frames, including ads and widgets from other sites and frames inside frames, each where it shows on the page with its link. Press reaches them, and a new tab one of them opens is followed in the same tab.
- **A card that asks for a key, token or login says why.** It says which task needs it, what will be done with it, and what is lost if you skip it, before it reaches you.
- **A task for a lane that's only on your other computer waits for it.** It's no longer run here in a different lane that happens to have the same name.

## 0.94.3 — 2026-10-26

- **A key you made but never pasted is asked for once, plainly.** When you've made a token on a site but its value never reached the vault, you get one line on one card: the token exists, roll it on the site and paste the value in chat. Cards no longer suggest you didn't make it, ask for it again on another card, or tell you to save it to the vault yourself: what you paste in chat or on a card is saved there by itself.

## 0.94.2 — 2026-10-26

- **A pasted password is saved for the site it's on.** Paste a sign-up or new-password page into Home and the password is saved under that page's site and the account shown beside it, even when you already use the same password elsewhere. It's no longer filed under another site's login that happens to match, and an email address right before "password" is read as the account, not the site.
- **The Vault keeps both logins that share a password.** Two sites' logins with the same password are both real: the Vault says they share it and suggests changing one on its site, instead of telling you to delete one.

## 0.94.1 — 2026-10-26

- **A goal stops asking for a step that's already done.** When a later run on the same work finishes, the earlier runs that were waiting on you, or stopped with work left, are closed with it. Your goal no longer brings back a question you've answered, or one another run has already taken care of, and it can close once its work is done.

## 0.94.0 — 2026-10-26

- **A Go card names what it will press, and lets you say no.** A card for a send, payment, delete or saved-password fill in your Chrome has two buttons: one named for the press (Send, Post, Pay R 289, Delete, Fill password) and its no (Don't send, Don't pay). Don't closes the hold, nothing is pressed, and the agent is told.
- **You see the real press, not just the agent's heading.** Under the heading, one line from the hold itself says where and what: "In your Chrome, on the site: Clicks Send on the reply". A payment also shows its money line on Home, where you press it.
- **Only a Go opens the hold.** The button, or a plain yes, lets that one press through. Anything else you type on the card ("not yet", "change the subject first") goes to the agent as words, and the press stays held.
- **You see what came of each Go.** After a Go, the card says what happens next: the press goes through once, when its agent tries again within 30 minutes. Each agent's block on the Workdesk, and Settings → Connections → Your own Chrome, then list what happened: sent at a time, your Go lapsed, you said Don't, or what went wrong.
- **The Vault's "Fills only on" can be set and changed.** Add one with its website, or change or clear it later with Edit, as in a password manager. An entry with no website says it asks you before its first fill. Saving the form as it shows no longer renames an entry.
- **Settings fits a phone.** On a narrow screen, the Your own Chrome button sits under its text, full width.
## 0.93.2 — 2026-10-26

- **One press answers a question on the Workdesk.** Its choices are buttons now, not round ticks: when an agent asks one thing, pressing Go (or any other choice) sends it and the agent carries on, instead of a pick and then "Send answers & continue". When it asks several, your presses pick an answer for each, and Send answers sends them together. Your own words go with Send answer beside the box, or Enter.
- **The question card has room to breathe.** Its text no longer sits against the card's left edge, and on a phone each choice is a full-width button.
- **"Files changed" counts only the agent's own work.** A run kept in a folder inside a project no longer shows that project's changed files as its own, so a run that only sent an email says "No files changed."

## 0.93.1 — 2026-10-26

- **A step that only you can take now says exactly what to do.** A card asking you to sign in names the site, the account to sign in as and what the agent does there next, and its button says what you're confirming ("I'm signed in") instead of something vague like "Access is set up". A card never asks you to grant access to one of Symbiot's own pages.
- **Vague cards go back to the agent instead of to you.** If a card can't say which site, which account or what happens next, you don't see it. Its agent is asked to write the step again, exactly.
- **Old cards clear once the work moves on.** A goal's card asking for your step goes away once its agent carries on, once the agent's own card for that step is showing, or once the agent is waiting on a newer step. It used to stay up after the agent had moved on.

## 0.93.0 — 2026-10-26

- **Agents can sign in with a password from your vault, without seeing it.** On a page in your own Chrome, an agent can put a password or code you saved in the Vault into its box with `symbiot screens secret`. Symbiot reads it and the extension fills it in, so the agent never sees it, and it never shows up in a map of the page, an answer or a log. This works even for agents that can't read the vault.
- **Each saved password fills only on its own site.** As in a password manager, a password fills only on the site it was saved for, or a part of that site: a password saved for example.com fills on accounts.example.com too, and nowhere else. The page checks this again before anything goes in, and it fills only a password box or a box for a code. A password saved without a site asks for your Go on a card the first time it's filled, and the site you allow then stays its own. Saving it again can't move it to another site. To move it, delete it and save it again.
- **The Vault shows where each one fills.** An entry with a site says "Fills only on" with that site. Its "Last used" line and Recent activity show when it was filled in your Chrome, and where. A set of recovery codes, or a code a site sent you, is spent once it's filled. A password stays.

## 0.92.1 — 2026-10-26

- **The keyboard stays put after you unlock the Vault.** When Copy, Show or Add asks for your PIN, focus goes back to that button once the vault unlocks or you press Escape, instead of falling to the top of the page.

## 0.92.0 — 2026-10-26

- **Everything Symbiot does on a page now works in your own Chrome.** Choose in a menu, Fill a form and press its button, Replace part of a field, Upload a file and Whole page now work there too, along with Press, Type and Scroll. Choose, Fill and Upload use the same page code as Symbiot's own browser. A whole page is drawn as one tall screen.
- **Sends, payments and deletes wait for your Go.** When an agent wants to press Send, Post, Pay or Delete in your Chrome, or Enter in a message box, you get a card first. Once you say Go, that one press goes through, once. The same holds and cards already cover agents acting in your Chrome another way.
- **A site you allowed goes to your Chrome by itself.** Once you've pressed Allow for a site on Symbiot's button in Chrome, agents' maps of that site use your Chrome without being told to.
- **Chrome closed? Symbiot opens it quietly.** If the extension has connected before and you haven't pressed Stop, Symbiot starts Chrome with no window and waits for the extension. It never adds anything that would mark Chrome as automated.

## 0.91.0 — 2026-10-26

- **Symbiot can work in your own Chrome.** Some sites turn away a browser under remote control. Symbiot now has its own Chrome extension, so it can work in your everyday Chrome instead, signed in as you, with nothing that marks it as automated. Set it up in Settings → Connections → Your own Chrome. Set up prepares the extension and connects it to Symbiot, and the card shows how to load it in Chrome once. After that, the card says whether it's connected.
- **Only the sites you allow, in a window of its own.** The extension can't touch any site until you press Allow for that site on its button in Chrome's toolbar, and Forget there takes a site back. It also only works on sites you've linked in Symbiot. It opens its pages in a window of its own, in a tab group named Symbiot, and never touches your own tabs. Stop on its button closes its tabs and disconnects it.
- **Agents can map, press, type and scroll there, but some presses stay yours.** An agent never presses Send, Post, Pay or Delete in your Chrome, nor Enter in a message box. It leaves the page ready in the Symbiot tab and tells you so. Chrome lets an extension take pictures of pages only if it has access to every site, so a map from your Chrome is a drawing instead: every button, link and field outlined where it is on the page.

## 0.90.18 — 2026-10-26

- **Sites that refuse this computer's connection are remembered.** When a site's page says this computer's internet address is blocked, or calls it a proxy or VPN, Symbiot notes that site. No browser on this computer gets in there, your own Chrome included, so a step there now asks you to use your phone on mobile data, with the site's own review form when it has one. That step no longer offers a Sign in button, and agents stop retrying the site.
- **Check your connection in Settings → Connections.** Check asks two free lists whether this computer's address is listed as a proxy, and says what each one found. Below it are the sites that refused this computer, each with Forget for when it's sorted out.

## 0.90.17 — 2026-10-26

- **A copy that fails says so where you pressed.** When this window can't use the clipboard, the Copy button reads Not copied and the line under it says why, in red, instead of a note at the foot of the screen that covered other buttons on a phone. Copy name does the same, beside the name.
- **The Vault says when your copy leaves the clipboard.** The line under a copied value counts down the seconds until it's wiped, then says it was cleared.
- **The keyboard stays where you were.** After Copy, Show or Hide, focus returns to the button you pressed, so Tab carries on from there.
- **Recovery codes stay on one line.** Shown codes sit in two wide columns on a computer, and a code's Copy button no longer changes width when it says Copied, so nothing beside it moves. On a phone, a code's Copy shows its icon alone.
- **The red Delete button is easier to read in the dark look.** It uses dark text on its light red, as the error notes do.
- **Page headers are solid.** Nothing shows through the top bar when you scroll a page.
- **Vault names read right.** "Wi-Fi" keeps its hyphen, and "github.com" shows as GitHub.com.

## 0.90.16 — 2026-10-26

- **The Vault's error note is easy to read in Ferrofluid.** Notes like "This window can't use the clipboard" now use dark text on the red in the dark look, where the white text was faint. Glass and Pearl are unchanged.

## 0.90.15 — 2026-10-26

- **Your own steps on a site happen in your own Chrome.** When only you can do something on a site (a password or a code), the card now tells you to do it in your everyday Chrome, with the exact address and what to enter, instead of signing in through the Symbiot Browser. Cards that still asked for the Symbiot Browser are reworded, and they no longer carry a button that opens it.
- **Blocked connections are named.** When a site refuses this computer's own internet address (it says you're on a proxy), the card says so and offers your phone on mobile data, since no browser on this computer gets past it.

## 0.90.14 — 2026-10-26

- **Copying in the Vault answers where you pressed.** Copy name now turns to Copied on its own button, as Copy does, instead of a note at the foot of the screen that covered it on a phone, and it's an easier tap on a phone. Unlocking clears a note left from before, so "Locked" no longer shows once it's open.

## 0.90.13 — 2026-10-26

- **The Vault's error screen stands on its own.** When the list can't load, any open unlock box and old notes close, the error sits alone in the middle with Try again (on a phone too, where it was hidden), and Try again shows the list loading while it retries. An empty vault's message now shows on a phone as well.

## 0.90.12 — 2026-10-25

- **Handovers under way shows only live work.** Home's list now holds only handovers whose agent is running, waiting to start, or waiting on your answer.
- **Approvals pass their tests again.** A merge had dropped three helpers from the design module, so every approval failed its tests and its lane sat waiting. They are back.
- **Agent runs open their own pull request.** A finished run commits its work, syncs with main, runs the tests and opens the PR with auto-merge on green checks, instead of leaving changes for you to approve.
- **Queued work starts by itself.** A task whose agent marked it waiting without naming anything real in its way is open work again, and its lane starts on it. A task whose last run ended unfinished starts again on its own a few times an hour instead of waiting for Go.
- **The hourly cap counts each piece of work on its own.** Three automatic starts on one thing no longer hold back new, unrelated work in the same project for the rest of the hour.
- **Fixes to Symbiot noted from chat start right away**, like any other task, instead of waiting for Go.
- **One job, one run.** A run that ended is no longer started again at once in a side copy or a one-off agent folder, a deploy script from the runbook counts as the deploy, and Try again leaves a run that's already at work alone.
- **A design review holds only its own pull request**, not every merge into the project.
- **No false correction in Home's chat** when a reply says an agent already running is on the job, and one is.

## 0.90.11 — 2026-10-25

- **A handed next step stays handed even when its last space differs.** The Kaggle plan's longest step was cut at the length limit, keeping its trailing space in one saved copy and losing it in the next, so each new copy listed the same step as open again. Steps are now compared without that space.

## 0.90.10 — 2026-10-25

- **A next step you handed to an agent stays handed.** An agent saved its plan again under a new name nine times, and each copy was a new report whose steps showed up as open again, so "Hand to agent" came back every time you pressed it. A step handed over, done or dropped in one report now counts as handled in every other report that lists the same step.

## 0.90.9 — 2026-10-25

- **Approved work goes to the right branch on GitHub.** A project's approved changes sat on Home as "Send <project>'s approved work: no PR opened" and the button never worked: with no default branch recorded in the clone, Symbiot picked an old `main` that shares no history with the project (its real default is `master`), so every pull request failed with "no history in common with main". It now picks the one branch that shares history with the work.

## 0.90.8 — 2026-10-25

- **Step cards already on Home get their check too.** The "run the deploy as root" card was written before steps had a check, so it stayed after the work was done. Cards are now written again once, with the commands to run and a read-only check of what the step changes (a file the same on both sides, a version, how long a service has run).

## 0.90.7 — 2026-10-24

- The 'Symbiot on its own' digest (SYMBIOT-DIGEST-2026-10-24-08.md) never says which mode it ran in or why it didn't act.
- New job: find which of the 110 test files fails after the exit 126 fix, fix it, commit, sync with origin/main and open a PR with auto-merge on green CI.
- Bug: Symbiot sends a 'Design first' product-designer brief for jobs that have no screens or are already built.
- Bug: Symbiot wrapped one agent brief inside another.

## 0.90.6 — 2026-10-24

- **A step that is commands to run is direct.** When a card needs you to run something, it now shows an **Open terminal** button (opens a terminal on this computer, in the project's folder), each command in a box of its own with a **Copy** button (run them one at a time, in order), and a **Done** button. Before, you got a question and had to find a terminal and work out what to paste. The card writer picks the exact commands out of the agent's words; with no AI connected it uses the ones the agent fenced in a code block.
- **No more "undefined has done this already: undefined".** An agent's own "so far" line was drawn as if another lane had finished the work.

## 0.90.5 — 2026-10-24

- **Reports offer the next steps they list.** Most reports gave no ideas to hand to an agent at the bottom, even when their text said what to do, because only a few heading names counted. A list under "What must change", "Still open", "Remaining", "Not done" or a plan now counts (and a bold lead-in ending in a colon works as a heading), and up to 8 steps are offered instead of 4.

## 0.90.4 — 2026-10-24

- **No more replies to no-reply senders.** Symbiot offered to draft replies to automated email (Kaggle's, for one), and a reply sent to a no-reply address only bounced. An automated email is now refused up front, the drafting agent checks who an email is from and writes "not replyable" instead of a reply (no card, and that email stops waiting on you), and the send step won't send to a no-reply address.

## 0.90.3 — 2026-10-24

- **Approve no longer fails on a finished report.** A task that only wrote a report (nothing changed in the repo) was refused with "an agent is still at work here" whenever another agent was working in the same repo, even though there was nothing half-done to commit. It is now approved at once; the wait only applies when there are files of the finished task to commit.

## 0.90.2 — 2026-10-24

- **A run no longer fails on a script it can't start.** A wrapper script saved without permission to run (such as `claude-fallback`) made every run die at once with "Permission denied", and each failed run then asked you "Run it again?". Symbiot now makes the script runnable before it starts the run.

## 0.90.1 — 2026-10-23

- **Updates only show what you can see and act on.** A note saying something waited on you ("waiting on one yes from you", "the texts wait only for your Go") sent you looking for a question that wasn't on screen. Anything that needs you is already a card on Home, with its buttons, so those notes no longer appear and Symbiot no longer writes them.
- **Notes that are out of date are no longer shown.** A note stays at most 12 hours, and a newer note about the same project replaces the older one. "Waits for your Go" no longer sits beside "it went out".
- **A clipped note opens in full when clicked,** and a suggested change to how Symbiot works shows the whole rule.

## 0.90.0 — 2026-10-23

- **Background work, all in one place.** Symbiot's background jobs used to be about 25 separate timers, each quietly swallowing its own errors: checking the agents, judging questions, following goals, reading your watches and the rest. They're now named jobs in one list. A job never runs twice at once. When one fails, what it said is kept rather than lost. And the state of every job (when it last ran, how long it took, what failed) can be read at `/api/timers`.
- **A project keeps its tasks when its folder is renamed or moved.** A project used to be just its folder's name, so renaming the folder stranded its tasks under a name nothing picked up. Each project now has an identity that survives that: its git history's first commit, or its path for a folder without git. Tasks follow their project to its new name by themselves. Two copies of the same repository are still told apart.

## 0.89.0 — 2026-10-23

- **No change to what you see.** The app's page was one 4,700-line file. It's now kept in parts: the stylesheet, the markup, and the code for each area of the app (Home, the Workdesk, the Vault, Marketing, Settings and the rest). They're joined back into exactly the same page, checked to the byte. Future changes to one area no longer mean working in a file that holds all of them.

## 0.88.0 — 2026-10-23

- **Your inbox can be read without its web page.** Put an app password for your Google account in the Vault (name it "Gmail app password", with your email address as its account). Symbiot then reads your inbox over IMAP, mail's standard way in, instead of scraping the page in its own browser, where Google's sign-ins don't last. It only reads who wrote, what about, when, and whether you've read it. Nothing is ever marked as read.
- **Trello comes in.** Put a Trello API key and token in the Vault ("Trello API key", "Trello token"). Symbiot then adds a Trello watch by itself and brings in your unread notifications, plus the cards on you that are due within three days.

## 0.87.0 — 2026-10-23

- **An Approve from your phone waits instead of failing.** If an agent is still at work on that project, or another Approve is already running, a phone Approve now waits. It goes ahead by itself as soon as the way is clear, as long as the work is still what your phone showed. Before, it was marked failed and Home kept saying so for a day.
- **Home only shows a failed phone Approve while it's news:** for two hours, and not once that project has been approved again since.
- **Symbiot measures how often it asks you something it shouldn't.** A question counts as a miss when you say so on its card ("you should know this", "it's in the vault", "who makes these cards?"), or when its agent takes it back and answers it itself. Settings shows this week's count and share next to last week's. The latest misses are also shown to the check that decides what reaches you, as examples of what not to pass on.

## 0.86.0 — 2026-10-23

- **"Done" is checked, not just said.** When an agent ticks an item, Symbiot now checks it against what the run actually did before the tick counts:
  - a code change must have changed files, and the project's tests must have run after the last edit and passed;
  - a message, email or post needs a check that it landed;
  - a deploy needs a check of the live address after it.

  An item without that evidence is reopened, with what's missing, and its agent starts again. After two tries it comes to you, saying what couldn't be confirmed. Investigations, reports and drafts aren't checked this way, and UI work keeps its design critic.

## 0.85.1 — 2026-10-23

- **Clearer asks from agents.** A question about spending money now has to say what it's for and why it beats a cheaper route already on the table. A step only you can do says exactly what to do and where, and why it's yours. And agents no longer hand you a report to read as your step: they check it's current, sum it up in a few lines, and ask the one question that's left.

## 0.85.0 — 2026-10-23

- **Your secrets move into the computer's keyring.** On Linux, Symbiot used the keyring only when one small command-line tool was installed, and most desktops don't ship it. So every secret sat encrypted on disk, right next to its key. Symbiot now talks to the keyring directly, moves the secrets it kept on disk into it when it starts, checks each one reads back, and then deletes the key file.
- **Ops runs work inside walls of their own.** An agent working outside your projects (servers, accounts, the browser) keeps its full network, so ssh and APIs work as before. But it can no longer change:
  - Claude Code's settings;
  - your shell's start-up files, autostart or systemd entries;
  - your SSH keys (it can still use them);
  - the installed Symbiot or Claude;
  - Symbiot's guard settings, standing rules, memory, customisations, or its record of what you've settled.

  It also can't read the vault's key or PIN file. Before, the only protection was a check on the commands it typed. You can turn the walls off with `opsWalls: false` in the settings file.

## 0.84.0 — 2026-10-23

- **Approve no longer holds the project folder while it sends.** Approve used to keep agents out of a project's folder for the whole send, often 3 to 12 minutes. That covered bringing the change up to date with main, running the tests and pushing, all done in the folder an agent works in. Now the folder is held only for the few seconds it takes to commit. The rest happens in a separate copy, and agents can start again meanwhile.
- **Tests check exactly what goes out.** Approve's tests now run on the commit being sent, brought up to date with main. Before, they ran on the folder, which could include half-finished edits from a run still going.
- **Nothing changes under a running agent.** Once the change is up, the folder follows: right away, or, if an agent is at work there, as soon as its run ends. If you approve again before that, the new work goes up as the next commit on the same branch, not as a second copy of the first.

## 0.83.0 — 2026-10-23

- **New screens are designed before they're built.** When an agent is about to build a new page, screen, dashboard or flow, or rework one, Symbiot first starts a designer on its strongest model. The designer writes no code. It looks at what's there and writes a spec:
  - what the screen is for, and the best product of its kind to measure it against;
  - every flow people expect;
  - each screen at desktop and phone size;
  - its states and its actual words;
  - what's left out of this round;
  - an acceptance checklist.

  The builder then builds to that spec, and the design critic judges the result against it as well as the usual standard. Small fixes (a colour, spacing, one button) go straight to the builder.
- **The critic's review stays out of the builder's conversation.** A run started after a review now carries on from the builder's own conversation, not the critic's.

## 0.82.1 — 2026-10-23

- **Approve keeps what's yours out of public repos.** Before it pushes a change to a public repository, Approve checks what the change adds, on your computer: the names of your projects, the people you work with, the servers you connect to and this computer's own addresses. A change that names any of them isn't pushed; Approve says what it found and where, so it can be taken out first. Private repos are yours, and aren't checked.
- **"Merge once checks pass" waits for checks that haven't started.** A pull request opened a moment ago has no checks yet, and that read as "all passed", so it could merge before its checks had run. It now waits for them.
- **The privacy check covers addresses too.** Symbiot's own tests now fail if any file holds an address of the computer they run on, or of a server it has signed in to.

## 0.82.0 — 2026-10-23

- **The Vault, rebuilt as a proper password manager.** Everything saved is grouped by the service it belongs to, with readable names ("Example Pay · Auth token", not "example-pay-auth-token"), and the one you pick opens in a panel beside the list, or as its own page on a phone. Search finds names, services and emails, and filters narrow it to passwords, keys or codes. Press / to search, and use the arrow keys to move through the list.
- **Unlock where you are.** Pressing Show, Copy or any change while it's locked brings up the unlock box over the page, then does what you pressed. It stays unlocked while you use it and locks 5 minutes after you stop. The first time, the same box sets your vault PIN.
- **Keep it tidy.** Add a login, key or set of codes yourself; rename one (agents then ask for it by its new name); delete one, with a few seconds to undo. "Needs a look" lists what's worth fixing: a name that says nothing ("token"), the same value saved twice (compared on this computer, never shown), a file's name saved as a password, and code sets that are all used. Each comes with its fix.
- **Values read clearly.** A shown value has its digits and symbols coloured, so 0 and O and 1 and l can't be confused. A set of codes lists the unused ones first, and copying shows "Copied" right on the button.
- **UI work isn't merged before its design review passes.** While Symbiot's design critic still has a page under review or sent back for fixes, an agent can't merge into that repo; after two rounds the decision is yours. The critic and the builder now also judge whether a page does its whole job (finding, adding, changing, removing, undoing, first use, phone), not only whether it looks tidy.

## 0.81.2 — 2026-10-23

- **An agent can't restart the Symbiot app it is running under.** Stopping or restarting the app from a run ended that run halfway with nobody told. Now the command is held, and the run asks you to reopen Symbiot instead, then carries on with the rest.
- **Your app's key stays out of the list of running programs.** Symbiot's window opens with a one-use pass that's good for a minute, rather than the key itself, which any program on the computer could read.
- **A post editor in Symbiot's browser keeps what you typed.** Typing, choosing, uploading and pressing from a lane all happen on the same open page while the app runs. If the app can't be reached, the command waits a minute and then says so, with nothing done, rather than opening the page again and losing the text.
- **A scheduled post can be moved.** Telling Symbiot the new time of a post already marked scheduled now updates it, instead of keeping the old time.
- **Fewer pointless sign-in asks.** When signing in isn't what's in the way on a site, the card asks for what is: letting agents act there, or saying it's already signed in.
- **A request for a run that's still going joins that run**, rather than starting a second one beside it.
- **Sites' "Verify you are human" checks pass in the Symbiot Browser.** Its window was opened with a connection that told every page it was driven by software, so those checks failed however often you clicked them. Now it's plain Chrome: nothing attached to it and nothing added to its pages. A window left open and unused still closes by itself, and agents get your sign-ins once it closes.
- **No task gets lost under a lane that doesn't exist.** A task filed under a copy of a project's folder, or a near miss of a lane's name, goes to that lane. One filed under something that's no lane at all shows on Home, and every task on the Workdesk has a lane picker to move it to another lane.
- **A new task always starts its lane's agent.** A task you queue goes in as new work, even when that lane's agent has marked a similar one as waiting. A task the agent marked waiting now says on the Workdesk what it waits on, rather than "didn't start". Symbiot also stops retrying it every few minutes, and starting that one lane's agent opens it again.
- **The Workdesk shows each task's words again.** The model picker had taken the whole row. On a phone, the pickers now sit under the task.
- **Agents can type into rich-text boxes on web pages.** A message box drawn as an editor (one that isn't a plain text field, or sits in its own frame inside the page) now shows up as a field named by its label, so an agent can fill it.
- **Approve no longer loses work that sits in a merge.** Bringing approved work up to date with main used to replay only its plain commits, so whatever a merge commit carried was dropped without a word. Work that has merges of its own now has main merged in instead, and an agent asked to sort out a clash is told to do the same.

## 0.81.1 — 2026-10-23

- **A new page is on Home, not hidden under "more".** Home shows the parts you use most, so a page that has just come in a release, never used yet, used to start out under "more" where nobody would find it. It now has its own place on Home for three weeks or until you open it, whichever comes first, and is ranked like the rest after that. The Vault is the first.
- **Ask for the Vault and it opens.** "Open the vault" or "where's my password" in the chat now goes to the Vault. Every part of Home can be opened by asking, and a check keeps it that way for pages still to come.

## 0.81.0 — 2026-10-23

- **A Vault page to look up what's saved.** The logins, API keys and codes that you or your agents saved in Symbiot are now on a page of their own (from Settings, or by name from Home). Search by name, kind or email; each entry shows its kind, the account it belongs to and when it was saved. Values stay hidden. Showing or copying one needs your vault PIN, set the first time you open it, and an unlock lasts two minutes; leaving the page or hiding the window locks it again. A copied value is cleared from the clipboard after 30 seconds. Five wrong PINs in a row mean a five-minute wait. Each show and copy is noted on this computer (which entry and when, never the value), and nothing on the page is sent to the AI. The vault itself is unchanged: the page reads it and never spends, renames or deletes anything. Forgot the PIN? `symbiot secret pin-reset` in a terminal clears it.

## 0.80.4 — 2026-10-22

- **Home shows jobs that are parked on someone else.** A job that is staged and waiting on a person outside, another project or a set time used to be invisible: Home listed only what was running. It now shows each one with what it waits on ("parked · waiting on someone outside: staged, nothing sent, waiting on a yes"), and counts them in its top line.
- **Home's chat no longer says a card is waiting when none is.** It is told outright when nothing is waiting for you.

## 0.80.3 — 2026-10-22

- **More work counts as UI work.** Any task that is about screens, pages, layout, styling, components, buttons, mobile or desktop app screens or demo screenshots now gets the UI specialist: the design standard in its brief, the strongest model, screenshots it must look at before it ticks, and the design critic's review. Before, only tasks that named a "UI", a dashboard or a demo did.

## 0.80.2 — 2026-10-22

- **A card says who is doing the work.** Each card opens with its agent's own line: what it's on and what it has done so far, then the one thing it needs from you. A card that showed only a task's words read like a to-do list for you.
- **A card asks what the agent needs, in its own words.** When an agent's waiting item didn't say what it waits on, its card no longer shows the task as your step. It asks with the sentence from the agent's report that names what it needs. When that's a yes, the button says Go ahead, and pressing it carries the work on.
- **Cards don't ask for what an agent can find.** Before a card reaches you, it's checked against the keys you've saved and the sites and mailboxes you've linked. If what it asks for is there, its agent is sent to find it and carry on. A card that mentions a login names the account it means.
- **No "New job" on a card when nothing was launched.** The routing words a handover carries stay out of the agent's task, its name and its cards.

## 0.80.1 — 2026-10-22

- **Approve works on a project an agent left mid-merge.** When an agent had merged the main branch in and left it uncommitted, every Approve failed at its commit. Approve now finishes that merge first and then ships the work as usual; a merge that still has clashes goes back to the agent to finish, said in one plain line.
- **What you type on a card is your answer, saved against its question.** On a step that's yours ("Did you allow the microphone?"), your own words count as done only when they say so ("i did", "allowed it"). Anything else ("nothing loads there", "start it so I can press it") goes to its agent as your answer, not as "done", and the card settles instead of coming back.
- **The answer box empties when you send.** Words sent from "or answer in your own words" no longer come back into the box on the next refresh, whether they answered the card or were a question to its agent.

## 0.80.0 — 2026-10-22

- **Updates you can act on.** Each thing Symbiot noticed or would have done on its own has its own line: **Do it** (it starts now, and anything outward still asks you first), **Not useful** (fewer like it from now on) and **Open** (its project). An Ask box under each update answers questions about it, or does what you tell it.

## 0.79.1 — 2026-10-22

- **Updates opens when you click it.** The button sat under the moving background, so clicks never reached it.

## 0.79.0 — 2026-10-22

- **Make Symbiot yours, safely.** Your own rules for its agents, adjustments to how it words cards and judges questions, and your own triggers live in a customisations folder that survives updates. Each change is checked (Symbiot must still run with it), the previous version is kept, it's logged in plain words, and it can be undone in one step. Settings → Customisations lists them, with an Off switch back to base behaviour.
- **It notices when you keep pushing back on the same thing** and proposes a rule, with your own words as the reason, on Updates: Apply or Not now. Nothing goes in without your OK, and no customisation can loosen a safety rule.

## 0.78.1 — 2026-10-22

- **Email waits show how long they've really waited**, counted from when the email was sent; they all read "0 min ago" before.
- **One run per piece of work.** A second run on work another run is already doing waits for it and starts when it ends, instead of both working it side by side; and a hand-over that names an earlier run continues in that run's folder rather than opening a new one.

## 0.78.0 — 2026-10-22

- **Symbiot moves work forward on its own.** It reads where everything stands and your focus (a file you write: goals, projects, people, what to ignore), and looks at each new event once: a run ending, a merge, a reply, a watched site, a CI failure. Then it does what a sharp assistant would do unasked: the next step on stalled work, a check after a merge, a draft you'll need, a line about anything worth knowing.
- **It knows its limits.** Reading and drafting it just does; internal, reversible work it does and logs; anything that goes out (an email, a message, a push, a deploy) it prepares and asks you first, until you've said yes to that kind three times (a no takes that back, and Settings lists and revokes it); deleting and paying always ask. Every existing check still applies.
- **It tells you the right amount.** Urgent things right away, the rest in a digest twice a day (a report and one Update), the rest not at all; kinds you keep ignoring get quieter, and what you put away it does less of. It can suggest additions to your focus, which go in only with your OK.
- **It watches before it acts.** For its first day it only says what it would have done; then it acts, unless you choose. Off, watch or act, and your focus, under Settings → On its own.

## 0.77.0 — 2026-10-22

- **The task list shows its tasks again.** The model picker beside each task took the whole row and hid the task's words; it now sits small at the end.
- **No more status questions.** A card asking you whether something has happened or what state it's in ("Is it moved yet?") never reaches Needs you: its agent is sent back to check for itself and carry on.

## 0.76.0 — 2026-10-22

- **Only real requests become goals.** A question, a reply, a "yes" or a complaint no longer opens a goal of its own; an instruction about work already going joins the goal it's about. Rows opened earlier from such messages are closed as not goals, so the list shows what you actually asked for.
- **Editing isn't sending.** Opening, editing or saving a post in your Chrome no longer waits for your Go; posting and scheduling still do. A test chat with your own AI coach isn't held either, unless it names an address or channel a person reads.
- **Your Go releases what it was given for.** Only your own yes releases a held action (Symbiot never answers those for you), even when its card was already marked answered, and the retry is matched by the hold itself, not only its exact words.

## 0.75.0 — 2026-10-22

- **Every run shows what it did.** Earlier runs of the same job listed as "0 steps, $0.00" because only the newest run's part of the log was read; each now shows its own steps, cost and words.
- **A go-ahead means go.** Agents are told to act when you say go ahead and, if something truly stops them, to name the one thing only you can do (and where) instead of asking the same question again. They ask once per job, everything they'll need, never one small thing per run, and never ask you whether something has happened: they check.
- **Questions about things Symbiot already knows are answered from its memory** (your email, your number, an earlier choice), not asked again.

## 0.74.1 — 2026-10-22

- **Symbiot stops opening itself on your phone.** The computer app no longer pushes its "link to this computer" prompt to a phone connected over Wi-Fi, or to any phone once one is paired, and never again after a phone sleeps and reconnects: it only does so once for a phone on a cable.
- **Agents ask before they open an app on your phone.** An agent's attempt to launch an app or tap its screen over adb waits for your yes on a card, goes through once, and only one run uses the phone at a time.

## 0.74.0 — 2026-10-22

- **Needs you holds only what you decide or do.** Each card there is a short question you can answer at a glance: one line on why, buttons that say what they do (hover to see what happens), the recommended one first. When your step is to try or listen to something, the card lets you tell the agent what you found.
- **Updates live apart.** A job finished, a report written: they're under Updates in the header, to read or put away, not mixed in with your decisions.
- A goal waiting on you shows the step it's waiting for, never your own request back, and "Already covered?" is gone from cards.

## 0.73.0 — 2026-10-22

- **A UI specialist for UI work.** A task that builds something people look at (a page, a dashboard, a demo) gets a concrete design standard in its brief and the strongest model, and must screenshot every screen at desktop and phone size with the new `symbiot shoot`, look at them and check them against that standard before it ticks.
- **A separate design critic.** When UI work is ticked, a fresh agent looks at it and passes it, or sends it back with specific fixes. After two rounds it tells you honestly that it still doesn't pass, instead of calling it done.

## 0.72.0 — 2026-10-22

- **Agents can click and type on any site in your Chrome**, without a card asking you to switch each site on: one switch in Settings → Connections. Sending, posting, paying and deleting still wait for your Go on a card, one action at a time.

## 0.71.1 — 2026-10-22

- **Typing on a Go ahead / Skip card decides it only when you say yes or no.** A question or a remark ("I've already answered") goes to the card's agent and the card stays; before, anything that wasn't a "no" counted as Go ahead.

## 0.71.0 — 2026-10-22

- **Talk to a card's agent on the card.** Ask something on a card ("did you fix it?", with or without a question mark) and its agent answers right there, from what that run knows, and does the work if you asked for it. The card's question stays open, the conversation shows on it, and it goes to the agent with your answer when you give one.
- **A card's report belongs to the same agent.** What you type under the report a card links to goes to that card: an answer answers it and closes the card, a question is answered by its agent.

## 0.70.1 — 2026-10-22

- **Plain words when approved work isn't on GitHub.** The card says what's wrong and what happens next in one line; branches, commits and git's own words are under Details. A clash an agent is already sorting out no longer asks for you.

## 0.70.0 — 2026-10-22

- **What you ask for is followed through to the end.** Each request becomes a goal that Symbiot owns until it's done, across every lane and handover it touches. While it waits, Symbiot chases it: a card when it needs you, a drafted follow-up after a day without a reply (sent only if you say so), a restart when the time it waited for comes, and "Stalled" on Home after a day with nothing moving.
- **Every goal ends with a breakdown.** When it's done you get "Done: …" under Reports: what you asked, what was done, how that's known, what's left, and the time it took. If it can't be finished, one more run looks at what's left, and then you get "Not finished: …" with what's missing. Nothing is closed silently.
- **A handover that comes back unfinished says so**, and an email that has waited a week for a reply comes up on Home.

## 0.69.1 — 2026-10-22

- **A code card on your phone has one main button: let the phone pass the code on.** On Android, a card waiting for a code a site texts you now leads with that switch, as a big button. An answer that only said the same thing is no longer shown, so pressing the obvious button can't close the card before the code arrives. Its other answers, like skipping it, stay underneath.
- **A code goes only to a card that's still waiting for it.** Once you've answered a code card another way (skipped it, say), a code that arrives after isn't passed on and isn't kept. A code is kept only when the card it answers records that it's in the vault.
- **A question from an agent working outside a project reaches Home once it's been checked.** Every new question is checked before it becomes a card. One asked by an agent working outside a project could miss Home for good: Home looked while it was being checked, and kept that answer. Now it shows as soon as it's cleared, or once the check's wait is over.
- **The phone check is steadier.** Its card goes up before it looks for the phone, and shows on Home at once. It keeps the phone's screen on while it runs, checks the phone app's own version rather than the computer's, and only one check touches the phone at a time.

## 0.69.0 — 2026-10-21

- **Privacy:** the code, tests and docs no longer name the people, companies, servers or addresses Symbiot was built around. Its comments and examples use made-up names, and every release is now checked for private names in every file, not only in these notes.

## 0.68.1 — 2026-10-21

- **Every screen tells the same story about a run.** How a run ended is worked out once, when it ends: waiting (on you, another lane, a reply or a time, and what), paused with work left, ready for review, done or failed. Home, the Workdesk, the Agents tab and the chat all read that one record, so a run waiting on something no longer shows as Finished somewhere else.
- **Restarts follow it.** A lane waiting on you, a reply or a time isn't started again; one waiting on a handover starts when that handover reports back; an answer moves a waiting run on.

## 0.68.0 — 2026-10-21

- **Only questions that are really yours reach you.** Every question an agent writes is judged before it can become a card. One that an agent could do itself, or that's only there because Symbiot is broken or lacks something, never becomes your chore: the run is told to do it or hand it over, and Symbiot's own faults are recorded for fixing. One your earlier answers already settle is answered from them. Decisions about your business, money, sign-ins and anything sent in your name still come to you.

## 0.67.2 — 2026-10-21

- **Agent runs' card shows one job at a time.** Its line comes from the run whose question it shows, and the question says which job it's for, so two unrelated jobs no longer share one card.

## 0.67.1 — 2026-10-21

- **Runs close their tabs in your Chrome.** A run that still has tabs open in your Chrome when it finishes is sent back once to close them, so its tab group doesn't stay behind.

## 0.67.0 — 2026-10-21

- **Lanes stop going round in circles.** A lane starts again by itself at most 3 times an hour, and only when it has fewer open items than last time. A finished handover restarts the lane that asked only if it has open work, and a run that stopped on purpose (to ask, hand over or wait) isn't rerun on a stronger model.
- **Done means done.** Runs mark an item they can't finish yet as waiting, with what it waits on, instead of ticking it. Its card says what it's waiting on, not Finished, and runs are no longer told to tick something every time.
- **Fewer cards.** One card per subject across runs; nothing is raised from a run whose own words say nothing waits on you; "Already covered?" only shows a rule that really matches.
- **Each run shows its own report.** Several runs in one folder no longer all show the newest one's report and cost.
- **Sandboxed runs reach the browser and the network.** Opening Symbiot a second time no longer cuts runs off from the Symbiot Browser, and Node in a run goes through the sandbox's proxy.
- **A flaky test no longer stops an Approve.** A test file that fails alongside the others runs once more on its own; one that passes is named as flaky, and a real failure names its file on the card.
- **Blocked steps say why**, in full.
- **Asking about a report sees what happened since.** It knows when a draft has already gone out and reads the lane's newest findings before answering or starting work, so it doesn't contradict them or redo them.
- **"Should I reply?" isn't closed by work that sent nothing.** An ask to reply, send or tell someone is only marked done by a handover that did that.

## 0.66.16 — 2026-10-21

- Capturing Symbiot's own screens works again: the made-up copy it starts for the capture was never found, so every capture gave up after 30 seconds.
- Small fixes and improvements.

## 0.66.15 — 2026-10-21

- Check that a Google sign-in in the Symbiot Browser lands in its Default profile.
- Pain point (the user, 20 Oct): they expect a lane to be able to film a screen demo itself.
- Chrome inside a lane's sandbox hangs on Google's sites (accounts, console, calendar) over HTTP/2 through the network proxy, while curl and other sites work.

## 0.66.14 — 2026-10-20

- **Agents can read sites in your own Chrome.** With the Claude extension in your Chrome, each agent run can open, read and close tabs of its own there, signed in as you. Sites see a person's browser there, so sites that block Symbiot's browser read fine there. Agents try the site's API first, then your Chrome, then Symbiot's browser.
- **Reading only.** Agents work in their own tab group, never in your tabs, and can't click, type, send or pay in your Chrome. Anything like that still goes through Symbiot's browser, which asks you first. Each site also needs your Allow in the Claude extension, and an agent asks you for that rather than for a sign-in. Set `chromeAgents` to false to turn it off.

## 0.66.13 — 2026-10-20

- **Your own Chrome's sign-ins now carry over on Linux without anything extra installed.** Symbiot reads Chrome's key from the system keyring through Python when `secret-tool` isn't there. Before, nothing ever came across on a stock Pop!_OS or Ubuntu.
- **Agents stop at fewer sign-in pages.** When a page on one of your linked sites lands on its login page, Symbiot first takes your Chrome's sign-in for that site and opens it again. It asks you only if that doesn't work. It tries once per site every ten minutes, and never for a site you haven't linked.
- **One Chrome profile, the one agents act as.** Symbiot takes sign-ins only from Chrome's first profile, or the one set in `chromeProfile` (by folder or by the name Chrome shows), never from whichever profile happens to have one. Profiles past the fourth are found too.

## 0.66.12 — 2026-10-20

- **A stalled agent is dealt with for you.** When a run makes no progress for much longer than it usually takes, Symbiot stops it and starts it once more from a note saying where it got stuck, keeping its changes. If it stalls again, Home shows one urgent card naming the agent and the step it stuck on, instead of a quiet "no progress" label.
- **Changes with no ticked task say where they came from.** While an agent is still editing a checkout, the Workdesk shows it at work instead of offering its half-done changes for approval. Changes left behind say which run left them and when, and they no longer count as waiting on you on Home.
- **A step that's already settled no longer holds its project back.** One whose card you skipped or dismissed, or that asked for a key you've since pasted, stops counting as waiting on you, and its agent is told where the key is.
- **Someone new gets a north star on Home.** With projects found but no tasks yet, Home offers to have their agent look over the project they worked on last and suggest what to do first, changing nothing.
- **Ordinary words are no longer taken for passwords.** A word with an apostrophe or an id shaped like a UUID stays in your chat and tasks instead of being moved into the vault, and ones moved that way before are put back where they were. Keys made of dot-separated parts are caught as keys.
- **A card can have a single button**, such as Send, when all it waits on is your go-ahead.
- **Approving a content plan in Marketing marks it agreed**, instead of asking an agent to post it somewhere.
- An approved post with no time of its own goes on the next free day, keeping to one post a day, instead of going out at once.
- "Deploy it?" is asked only when a change touches the files the deploy actually runs for.
- **A Pro subscription's key lasts as long as the subscription**, so a monthly customer pastes it once instead of every month.
- `symbiot app --fresh` walks through first-run setup the way someone new sees it.

## 0.66.11 — 2026-10-19

- **No more asks to sign in to a site in Symbiot's browser just so an agent can read it.** Agents use the site's API, its command line or a connector instead, and ask you only for a key they can't find. Sites whose sign-ins that browser can't hold get no Sign in button. A sign-in you already did that still doesn't work isn't asked about again: Home says the browser can't hold it and the agent takes the API route.
- **A password typed in chat without "password:" in front of it is caught too**, for example right after an email address, and kept in Symbiot's vault instead of the chat history. `symbiot secret scrub` goes through what was stored before and does the same.
- **Approving shows on the card while it runs**, and the phone can't start a second approve of the same work. A branch that's already on GitHub is checked against main before more goes up on it, so a clash is caught before the pull request opens. The deploy question says when the merge is only queued, not done.
- **A report's progress log stays out of the Workdesk.** Lines that only say how a job went ("…: done", "(update, 14:50): …") are kept as findings, not filed as new jobs.
- **The website has a "From your phone" section**: approving work from your phone, in three steps, with the Android app link.

## 0.66.10 — 2026-10-19

- **No more offers to answer mail that can't be answered.** Home no longer offers to draft a reply to no-reply senders, GitHub and CI notifications, receipts, alerts or newsletters. Before, a single CI failure email showed up as "draft a response for 1 email".
- **Commit messages and pull requests stay free of private details.** Approve titles a commit and its PR from the tasks' first sentences and leaves out any that name your projects, people, servers, home folder or run ids. Those stay in Symbiot. The same check already guards the release notes.
- **Approve starts a fresh branch once a branch's PR has merged**, even when that PR's last commit was pushed from somewhere else, such as another checkout or a fix made on GitHub. Before, Approve treated the branch as still live, so the next PR carried the merged PR's commits again and conflicted with main.
- **Home no longer locks up when a card you've answered is drawn again while it's still sending.** The card's "Sending…" made Home redo its layout from inside the layout itself, over and over, until the page stopped responding.
- **A damaged settings or task file is always kept for you.** Two set aside in the same moment could overwrite each other; each now gets a name of its own.

## 0.66.9 — 2026-10-19

- **A usage meter for your AI.** A corner indicator shows how much of Claude's 5-hour and weekly limits the agents have used, read from Claude Code's own rate-limit report, with the reset time. When a limit is hit it turns red, says when Claude is back, and pauses the agents until then.
- **Changes a lane makes for another lane ship by themselves.** When one lane hands work to another and that work changes code, Approve no longer has to come from you each time. Symbiot ships it and links it to the handover. It still waits for you when the change holds a secret: a keystore, a `.env` file, a private key or a password.
- **`symbiot screens` can press radio buttons**, including Angular Material ones, and fill in the fields they reveal. Before, a choice like "Android apps" on a cloud console's settings page wasn't on the map at all.
- **Pick the model for a task, or leave it on Auto.** A task can be set to a local model, Haiku, Sonnet, Opus or Fable. On Auto, a routine job runs on a smaller model. A run on Sonnet that ends in an error, or does nothing, is tried again once on Opus.
- **Marketing sorts drafts properly.** A blog post or Hacker News submission is a post with its own card and Approve, not a document. Approving a Show HN has its agent submit it from your account with its first comment. If you change the post after approving it, it asks again.
- **A report that asks you to approve drafts shows those drafts' cards**, so there's something to press. The Reports page's "Read, open actions" tab no longer fills with lines that ask for nothing, or with actions a later task already covers.
- **Your Chrome sign-ins carry over.** An agent that hits a sign-in page on a site you're already signed in to in your everyday Chrome uses that session, instead of asking you to sign in again. Nothing is written to Chrome's profile, and nothing leaves your computer.
- A command-line tool's login (gh, gcloud, wrangler…) for a site that's signed in in the Symbiot Browser is started by the agent, not handed to you.
- **Permission cards, per-run phases and per-lane models.** A permission you grant on a card holds for that lane. Each run shows which phase it's in. A lane can keep its own model in `lanes.json`.
- An agent asking for your OK now gets a card with Go ahead on it. Before, its card told you to press a button somewhere else.
- Verification codes typed into one-box-per-character fields are now spread one character per box.

## 0.66.8 — 2026-10-19

- **Release notes say what changed in the app, not whose work it came from.** Approve used to copy a task's own wording into the release notes, so names of projects, people, accounts, servers, run ids and dated requests could reach everyone who updates. Each line is now checked before it goes in. A line that names something private, or a task that changed nothing in the app, is left out, and Approve says what it left out and why. A release note an agent wrote into `CHANGELOG.md` by hand is checked the same way before it merges.

## 0.66.7 — 2026-10-16

- Symbiot now recognises Claude Code under any command name, so wrappers like claude-fallback get the guard, connectors, model routing and live steps they were silently missing.
- Deny rules for the config and secrets files now take effect, and each lane's existing settings are migrated.
- Dead "running" entries are swept, so real runs are no longer pushed out of the list.
- A handover to a mistyped lane goes to the nearest lane, or to ops with a plain message.
- Home's "What could be done next" card now starts the task when tapped even if something needs you, and shows any error on the card.

## 0.66.6 — 2026-10-16

- When a site signs itself out of the Symbiot Browser after a while, agents now use that site's own API through a key one of your projects already holds, instead of asking you to sign in again.
- `symbiot screens --help` shows how to use the command, instead of listing your saved pages.

## 0.66.5 — 2026-10-16

- Answering a card ("I've done this", Go ahead, Run it again) while Approve is still committing, testing or pushing that lane no longer says "It didn't start. Check your agent in Settings." It says Approve is busy, keeps your answer, and starts the lane's agent once Approve is done.

## 0.66.4 — 2026-10-16

- Every lane can use the Symbiot Browser's signed-in sites now (WhatsApp Web and the rest). A lane runs in a sandbox and couldn't reach the browser, so it said it couldn't reach a site without trying. The app now opens a private door just for reading those pages, and lanes use it by themselves.
- Each lane's brief lists the sites Symbiot's browser is signed in to, and tells it to try them before saying it can't.
- Handovers to ops no longer stop with "4 handovers in a row" for no reason: a lane's own task was being counted as part of an earlier chain. A long job between two lanes now carries on, and only the same job coming back round is stopped, with a note saying so.
- A job that's all on a server a lane can't reach, like putting a fix live on your server, goes straight to ops instead of stalling in that lane, and you're told why.
- The Linux downloads (.deb and AppImage) are built again. For 0.66.2 and 0.66.3 the Linux build gave up waiting for npm 10 seconds too soon, so symbiot.co.za/get/?app=linux and ?app=appimage still gave out 0.66.1.

## 0.66.3 — 2026-10-16

- "Sign in to <site>" on a card opens the Symbiot Browser every time. Before, an agent using Symbiot's hidden browser at that moment could take the window, which then opened out of sight, so the click seemed to do nothing. If the window really can't open, the card now says why.
- The card says "Opening…" as soon as you click, and then whether it opened, on the card itself instead of only in Home's chat.

## 0.66.2 — 2026-10-16

- When a question's answer comes back, check it's one of that question's own options: the LinkedIn sign-in question came back with an option from a different question while LinkedIn was still signed out.
- When `symbiot screens` runs inside a lane's sandbox, where the browser profile is read-only, say so instead of "Symbiot's browser is already open".

## 0.66.1 — 2026-10-15

- `symbiot screens` works inside a lane's sandbox: its hidden browser now goes through the sandbox's network proxy. Before, every page failed with "no internet".
- The app no longer stalls for about 2 seconds every few seconds once a folder has had more than one run. The Workdesk and agents list were asking git about those runs again on every refresh.

## 0.66.0 — 2026-10-15

Fixes from a full audit of Symbiot: freezes, wasted runs, Approve, runs beside the lane, and security.

**Fewer pointless runs, less spend**
- A lane no longer switches to Opus for good once its usual run costs $2 or more. Opus is chosen by what the task asks for, and API-key write-ups use Sonnet.
- A word in capitals (SMTP, CORS, UUID) no longer marks a task urgent, so it no longer stops the run in progress.
- When Claude's session limit is hit or its sign-in runs out, every run waits until it's back, with one "Sign in to Claude again" card. Before, lanes were relaunched every few seconds.
- A task that waits for a time or an event ("at 08:50", "once the switch is live") isn't started again until then.
- Only your own answers start a lane again, not handover reports or Symbiot's notes. A reworded task counts as the same task.
- An answer goes only to lanes whose question it answers, no longer to every lane that mentions gmail.com or claude.ai.
- Spend is kept as a daily total for 90 days, not just the last 400 runs.

**Runs beside the lane**
- A run beside the lane that clashes with your changes leaves its task open, with the patch attached. Before, it ticked the task and started "Merge a finished task's changes…" tasks that clashed again and nested.
- Handovers, questions, waits and facts from a run beside the lane are kept when its copy is removed. The task is marked done as soon as it merges, so it isn't started again 20 seconds later.
- The copy starts from your current work, not from the last commit.

**Approve**
- Approve commits only the files it lists. Anything else you had staged stays staged.
- It never rebases over unsaved work. A clash stops it cleanly, and an agent is given the job of resolving it.
- It never renames a branch of your own, and cleans up after a commit that fails.
- No run starts and no update restarts the app while Approve is shipping. Git runs in the background, so the app keeps answering.
- The version offered skips one that an open PR already uses.

**Freezes**
- The Map is built in the background, and opening it again is instant.
- The page is sent compressed, and unchanged data isn't sent again. The Workdesk asks for updates every 8 seconds instead of every 2.
- Knowledge indexing and checks run in the background.

**Safety and housekeeping**
- Runs can no longer write anywhere in your home folder, your Symbiot settings or ~/.claude. Knowledge in your home folder is read only at the top level.
- The app's token is no longer printed into app.log. Saved state is written safely and is private to you.
- A daily clean-up removes old finished drafts, old screenshots, leftover temp files and patches.
- A phone's chat can't start agents, pairing links only accept local addresses, and an update no longer opens a second window.
- Fixed text from a web page or email being able to break out of the page's markup.
- Commit SHAs and long URLs you paste are no longer saved as secrets.
- Model errors say what went wrong, and calls to OpenAI, Gemini and Ollama time out.
- Phone width: the Low GPU button, Drift, Marketing and the Workdesk header fit.

## 0.65.3 — 2026-10-15

- Security: a folder, branch or commit author's email with `$(…)`, backticks or quotes in its name could run as a command when Symbiot read the repo (the scan, Map, drift, week and post write-ups). git, gh and find are now handed their arguments directly, with no shell in between, so a name is only ever a name.
- Also ships 0.65.2, whose release didn't reach npm.

## 0.65.2 — 2026-10-14

- Home no longer keeps a standing "Sign in again to 10 sites" card for every linked site that has signed out. An agent asks for one site, with its Sign in button, only when its job needs it; Settings → Connections still shows which are signed out.
- Sites that keep a sign-in only in an open tab stay signed in: the Symbiot Browser's tab storage is now read while the window is open and kept at Done, so a sign-in held only in a tab survives that tab closing.
- A sign-up page ("Create an account", "Sign up", "Register", a /signup address) reads as signed out, so a site's card no longer says all is well when it isn't.
- A site added by its bare name (example.com) is checked at the page you reach once signed in, and a site that still reads signed out after Done says on its card what the window last showed.
- An answer sent from a Home card no longer comes back as a draft when the card is redrawn while it sends.
- "I've done this" on a step that needs a release ("once 0.65.2 is installed, sign in…") waits until that release is installed here, so a sign-in done on the old one isn't taken as done.
- Every card under "Needs you" (on Home, on the Workdesk and in a project) has a × that dismisses it in one click, with Undo. A new question from the same agent, or a changed Approve, still shows.
- Removing a task on the Workdesk, or with the × next to a waiting task on Home's work view, now cancels it into the Archive (marked "removed") instead of deleting it, with Undo. Restore in the Archive brings it back later too.
- A report's next steps no longer offer findings ("…is already approved, not pending") as tasks. Findings already filed from a report are ticked as done, marked "finding" in the Archive, so they leave the Workdesk by themselves.
- After a restart while an update waits for npm's download, the page says it's still waiting straight away, rather than only after its first look comes back. A test that sometimes failed on GitHub over this (and held this release back) now waits for it.

## 0.65.1 — 2026-10-14

- Approve no longer stops before the push when a project's tests only fail because its test database isn't running on this computer. It pushes, says the tests couldn't run here, and CI checks them on the PR. When tests really fail, it now gives the line that says why.

## 0.65.0 — 2026-10-14

- Merged parallel changes for choosing the Opus model based only on a run's active task.
- Changed model selection to pick Opus based only on the task a run is actively working on, rather than all open tasks.
- Protected saved tasks and settings from crash corruption, prevented multiple app instances, and automatically stopped hanging agent runs.
- Reduced the context agents read before starting by archiving older answers, deduplicating brief rules, and loading only needed plugins and connectors.
- Added a `screens verify` command and updated `screens fill` and agent instructions so sends and saves are verified before marking tasks done.
- Merged parallel fixes for the browser automation tool.
- Fixed stuck approval locks so finished or failed approvals always unlock, and stopped showing user action cards for work already handed to ops.
- Merged parallel changes fixing the browser tool loop on Outlook calendar confirmation modals.
- Merged parallel changes that prevent waiting agent runs from repeatedly restarting.
- Fixed the browser tool so clicks opening in-page modals no longer reload the page, and stopped agents from repeating failed actions endlessly.
- Stopped waiting agent runs from restarting repeatedly when nothing has changed, cutting unnecessary daily spend and usage.
- Prevented background handover notes from triggering waiting agent lanes to restart when the user has not answered.
- Recorded when an agent run finishes without making changes or asking questions so it waits until its inputs or tasks change.
- Fixed the "Sign in to" button on agent request cards so clicking it reliably opens the Symbiot Browser to the requested site.

## 0.64.2

- **When another AI won't answer, Symbiot says why.** With Gemini set to gemini-4-argon, every chat said "(couldn't reach the model)". Google was answering that the model isn't in its free tier and the key's project has no billing. Symbiot now says that, and what to do: turn billing on, or pick a free model. The same goes for a model that's out of credit, rate-limited, too busy, or doesn't exist, on Gemini and OpenAI.
- **Connecting checks the model you picked.** Settings used to check only that the key worked, so it connected a model that would never answer. It now asks that model one word first, and if it won't answer, Symbiot isn't connected to it and says why.
- **Gemini's default model is gemini-flash-latest.** The old default, gemini-1.5-flash, is no longer offered.

## 0.64.1

- **Sign-ins stay in the profile they were made in.** Symbiot's browser opened whichever Chrome profile was used last. A Google sign-in in its window made a second profile ("Sign in to Chrome?"), and from then on every check and agent opened that one, where none of your earlier sign-ins were: ten linked sites showed their sign-in page while the sign-ins sat in the first profile, and the Gmail card read the other account's inbox. Every Symbiot browser now opens its own first profile, whatever Chrome used last.
- **"This session only" sign-ins don't run out after 12 hours.** A site that signs you in for the session only (many registrars and consoles) was kept for 12 hours and then lost, used or not. It's now kept for 14 days and renewed every time Symbiot's browser starts, so one in use stays signed in until the site itself ends it.
- **Signed out says signed out.** A site that showed its sign-in page long after you'd signed in kept saying "it may still be saving, Symbiot checks again in a moment", for days. It now says it's signed out, and Home shows one "Sign in again" card naming the sites.

## 0.64.0 — 2026-10-13

- Added `symbiot capture --file` for a product's own video: it goes into the pick tray with its sound, and faces and names get blur boxes.
- Fixed failed updates so the bar now says why the update failed and offers Try again.
- Fixed updates so they wait for the download to finish and check it's available before installing.
- Added a mark in Connections showing which sites agent runs can use too, before you link them.
- Changed the Dashboard to lead with what you watch, and to show Posts only once it can draft.
- Fixed Home's right-hand orbs covering zone names on screens 1366 to 1440 pixels wide.
- Added a "Pick your agent" step on Home's first run, with one click for the agent Symbiot found.
- Added a prompt asking to see your inbox the first time a run waits on a reply that nothing could notice.
- Changed Posts to stay hidden until an AI is connected and LinkedIn is linked or your voice is filled in, with one line instead.
- Added first steps at the top of Settings that tick themselves off as you finish them and disappear once all are done.
- Changed Approve on a Marketing plan to just mark it accepted, instead of trying to post it.
- Added sharing of your answers with the other agents on the same work, so they stop asking what you've already answered.
- Fixed the failing automated checks on a pending improvement, without changing what it does.
- Changed the phone setup guide to say the relay is live, phones have paired, and what the relay can see.
- Fixed the phone link's secret being visible to the agents and tools the Android app starts.
- Changed the phone to say when the relay is busy or an answer is too big, instead of calling the computer asleep.
- Fixed the phone treating a slow computer as unreachable while loading its latest state.
- Changed the phone to try the relay first when away from home, switching back to Wi-Fi once the computer answers there.
- Fixed the Android app's search for your computer on the network running out of time before it finished.
- Changed the Android app to restart Symbiot by itself after it stops, up to three times, then show "Symbiot keeps stopping".
- Fixed phone requests failing with "Check the time on your phone" after a clock drifted; the phone now keeps in step.
- Fixed the phone giving up when another device took the computer's old address; only replies with the computer's key now count.
- Fixed Update & restart stopping the Android app's Symbiot when Termux's Symbiot was already using the usual port.
- Fixed "Use the app's own Symbiot" leaving Termux's Symbiot running, so the two no longer both run agents and the weekly write-up.
- Fixed phone sync stopping for good after one failed change; failures now come back with why, and unpairing drops what's queued.
- Fixed a replacement handover never starting when the run it replaced had already finished.
- Changed Approve to open a fresh branch and pull request when the branch's earlier one was already merged.
- Added automatic updates that install a new version within minutes whenever no agent is working.
- Fixed a handover you let through still being listed as "couldn't hand it over" after it had started.
- Changed follow-up handovers so a second run on the same task knows the first exists, instead of duplicating its work.
- Changed nothing in the app for moving company logins to a new email address; that move happens outside this release.

## 0.63.12

- **`symbiot screens upload` sends a photo through WhatsApp's "Photos & videos", not the sticker box.** When the only file box found is a page-wide guess ("the only / nearest file box on the page") and the target is a button or menu item, it now presses the target and catches its own file dialog first; the guess is only the fallback.
- **The app-menu entry no longer breaks after the install test.** The test's throwaway install rewrote it to point at a deleted temp folder; the test now uses its own home, and the launcher is never written for a script in the temp folder. Opening from the menu shows a notification if Symbiot doesn't start.
- **A Home card waiting on a step only you can take no longer reads as done.** It shows "Waiting on you" and the button says "I've done this" (no longer "Done it (recommended)"), with Skip beside it; the Agents tab button says the same.
- **The smoke test passes on this PC (Node 20 and 22).** It now covers the saved-secrets endpoints and no longer assumes no AI is connected.
- **The app no longer burns CPU re-reading running agents' logs, and no longer leaks a file handle per run.** A log that only grew (the normal case while an agent works) now costs just the added bytes instead of a re-read of up to 16 MB every 20 seconds per lane; a run's start time is read from its header line alone; and the log file opened to start a run is closed in the app once the run has it (one stayed open per run, 101 by the time it was noticed).
- Fix where a `### symbiot` handover from the marketing lane lands.

## 0.63.11

- **Symbiot no longer runs out of memory.** A cache of task words kept a link to the whole agent log each word came from, so every version of a busy agent's log stayed in memory. The app grew by about 15 MB a minute while agents worked, and crashed at its 2 GB limit after an hour or two. That's what stopped it mid-update. It now keeps only the words.
- **The pinned taskbar icon starts Symbiot.** Pinning Symbiot's window to the dock pinned Chrome's name for it, which nothing could start, so with the window closed the icon did nothing and only Chrome's Restore brought it back. Symbiot now installs an entry under that name, and the pin opens Symbiot like the app menu does.
- **An update installed from a terminal takes by itself.** After `npm install -g symbiot@latest`, the running app stayed on the old version until something restarted it. It now notices within two minutes and restarts onto the new one.
- **No false "didn't take".** If the app crashed, or you restarted your computer, after you pressed Update but before it could install, the bar said the update didn't take and told you to use a terminal. It now just offers the update again.

## 0.63.10 — 2026-10-12

- Fixed sign-ins made in the Symbiot Browser window, such as a registrar's, being lost when `symbiot screens` opened the same site.
- Fixed allowing an agent to read your ssh keys having no effect; lists Symbiot can't safely open are now refused with an explanation.
- Fixed `symbiot screens map` missing buttons and fields inside some page components, such as Reddit's comment box and its image button.
- Fixed `symbiot screens` skipping clickable text like "Send Email OTP instead?" and losing open pop-ups when mapping the whole page or scrolling.
- Fixed `symbiot screens press` and `type` acting on the page as it is only when the mapped item is there and uncovered.
- Fixed `symbiot screens press` clicking whatever sat underneath a pop-up instead of the button you mapped in it.
- Changed the Linux installer's description to "Your coding agents work. You only do what only you can do", matching the site.
- Added a way to approve finished work on a task that's still in progress.
- Fixed agent permission questions on Home rejecting a picked option with "Pick or type at least one answer," so choosing an option now sends it.

## 0.63.9

- **Answering an agent no longer rereads its whole conversation.** Each answer you gave an agent picked its conversation up again, all of it: a one-word "yes" to an agent that had read 195,000 tokens cost 195,000 again, and resumed runs were three quarters of a week's use. Once an agent's conversation is past 60k, your answer now starts it fresh (about 22k), with a note of where it got to in its own words. Short ones still carry on as before.
- **See how much an agent carries.** A run on the Workdesk shows its context: what it rereads with every step.

## 0.63.8

- **No more file names on permission questions, anywhere.** When an agent asked for a permission, Home said it in plain words with an Allow button, but the same question on the Workdesk, on a project's card and on your phone still read "allow the list in .symbiot/allowlist.proposed.json". Every screen now says what the agent wants to do ("connect to the computer at 203.0.113.10") with Allow.
- **Allow sticks.** Saying Allow along with a few words of your own that sounded like git ("check the deployed commit, git status and served files") was taken for a git chore and handed back to the agent, which can't give itself permission, so it asked you again. A permission is now always turned on as one.

## 0.63.7 — 2026-10-12

- **`symbiot capture Symbiot` works in one go.** It used to refuse, because your running Symbiot shows your real work, and needed a copy started by hand. It now starts a throwaway Symbiot with a made-up company in it (Acme: its repos, its agents' questions, what arrived, its week, a Marketing draft), captures Home, the Workdesk, the Dashboard, the Week, the Map and Marketing, then stops it and deletes it. Symbiot's own tray can be brought up to date after every release.
- **Captures no longer blur a page's backdrop.** A drawing behind the whole page (Symbiot's liquid) was taken for a picture that might show faces, so every capture of Symbiot came out blurred end to end. A page's live title isn't taken for a notification either.
- **Your computer's reports on your phone.** The phone's Reports opened only the phone's own, which was empty. The copy your computer sends the phone now carries its 5 newest reports, so you can read an audit or a plan away from your desk, offline too. Each says which computer it's from. A long one comes in its first part, which says the rest is on your computer.
- **A Reddit draft previews as a Reddit post.** Marketing showed every draft as a LinkedIn post. A Reddit one now shows as Reddit would: its subreddit, who posts it, its title, its flair, then the body, with `code` set as code. It counts the title against Reddit's 300 characters.
- **Each agent gets its own tab in Symbiot's hidden browser.** Two agents using `symbiot screens` at once (one on LinkedIn, one in another site's console) shared one page, so a scheduled post being written lost its text and picture between steps, and one agent's typing could land on the other's page. Now each agent's next step carries on from its own page, just as it left it.
- **"← All reports" stays in view on a long report.** It no longer scrolls away with the report: the bar with it, and the report's path where it fits, stays pinned under the Reports header, so the list is one click away from anywhere in it.
- **A draft post opens large on Marketing.** Click a draft (in Needs you, in what its agent drafted, its preview, or a card on the posts board) and it opens over the page: its pictures and video near full size, its whole text in reading type, which product it's for and where it goes (LinkedIn, or r/ClaudeAI with its flair). Click a picture to see it alone, and go through a post's pictures with the arrow keys or a swipe. Approve, Edit and Skip work right there. Esc, the X or a click outside closes it. The pick tray's captures open large the same way.
- **A handover the loop guard stops still reaches its lane.** After four handovers in a row, Symbiot doesn't start another agent, so two lanes can't pass the same thing back and forth. It used to drop the handover there, so ops' User-Agent fix for this repo was only found by reading `lanes.json`. It now lands in the receiving repo's tasks for its next run, and the lane that sent it sees why it didn't start.
- **Agents can change one line of a post without retyping it.** `symbiot screens type <id> <field> --replace "old" "new"` types over only that part of a field, so the rest stays as it is. Retyping a scheduled LinkedIn post to change one word had dropped its picture. If the words aren't there, or are there more than once, nothing changes and it says so.
- **Symbiot records a desktop app's window under Wayland too.** On COSMIC, GNOME or KDE, a window that isn't running under XWayland used to be out of reach for `symbiot capture --window`. It now goes through your desktop's own screen sharing: you pick the window in its prompt the first time (a notification says which one), and Symbiot remembers it, so later captures of it don't ask.
- **Your phone finds your computer on your Wi-Fi, even with a VPN on.** With Tailscale (or another VPN) running, your computer told the phone on your network it was at the VPN's address, which the phone can't reach, so it couldn't find the computer again after the router handed out new addresses. It now answers each phone with the address on that phone's own network, and never gives out a VPN's.
- **Agents can pick from a website's dropdown.** `symbiot screens choose <id> <menu> "<option>"` picks an option in a native `<select>` (a DNS record's type, say), and the fields that depend on it update, like the Priority box an MX record turns on.
- The npm package and the installers now list Symbiot's own address as the author.
- **Your phone's Home is what you act on there.** Paired with your computer, it no longer opens on the liquid with your computer's work behind a droplet: it's a plain list, with what needs you there first (its agents' questions to answer, its work to Approve), then its tasks to tick or add, then what Watch found. What the phone itself needs sits under your computer's, its setup in one row. Settings, Reports, the Dashboard and the rest are a row along the top, one tap each. On a phone-sized screen the header fits on one line too: the look switch isn't cut off any more.
- **Symbiot only answers for you when the answer is purely an action.** A question whose recommended option says something before its agent tag ("Yes, it's through. Agent: …"), or has no tag at all, states a fact only you know, so it comes to you instead of being picked for you.
- **A handover says where it stands, on the block of the lane that sent it.** Each one shows whether its lane has it yet and, if not, why: not picked up yet, queued behind a busy agent, waiting for the run on its earlier version to end, or couldn't go. Once it's with its lane, you see how far that agent has got (tasks ticked, what it's doing now) until its answer comes back. It shows in the Agents tab and on the project on the Workdesk.
- **A sent handover no longer looks unsent.** Once everything in a lane's `.symbiot/HANDOFF.md` has gone, Symbiot rewrites the file as a dated list of what went where. One lane's agent had seen its file still there and told you it hadn't been sent, while ops had both its handovers running.
- **Answering a question on Home works again, and you see it work.** A card that shows a question in plain words (a permission ask with Allow, or one naming a file) sent those plain words back, which matched no question, so Allow and Send did nothing and the error only showed in Home's talk. Its answer now goes under the agent's own question. A click shows at once (the button pressed, "Sending…"), then the card goes, or says on itself what went wrong. Pressing it again doesn't add a second answer, and a card you've answered doesn't come back while Home catches up. A long question your phone shows cut short is still found too.
- **A question about work that's since been done says so.** When a lane asks about something it handed over, and the lane that took it has finished it, its card says who did it and puts Close it first. A lane kept asking whether it could put its service back on the server after ops had already done it.
- **Done in the Symbiot Browser closes it, every time.** Done could find nothing to close when Symbiot had been started from a terminal, so the window stayed open and no site was checked, however often you pressed it. It now closes every window of it, says at once that it's closing, and tells you if Symbiot isn't answering. Closing it with its X does the same as Done: Symbiot checks each site within a minute. A site the browser can't read yet is tried again a little later, instead of being skipped.
- **Reddit's sign-in is read right.** Signed out, Reddit's home page has no password box, only a Log In button, so Symbiot couldn't tell the two apart. A page whose own button is just "Log in" or "Sign in" now counts as signed out. Once a site you were asked to sign in to reads signed in, the agent's question about it is answered for you and that agent carries on, so Marketing's "sign in to www.reddit.com" clears by itself.
- **Agents can use Screens while the app runs.** Every map, press and type failed with "The Symbiot Browser is open: click Done", with no window open: a hidden Chrome on Symbiot's browser profile that the app hadn't started itself was taken for the Symbiot Browser. Symbiot now reads whether the Chrome holding the profile is hidden. A hidden one left by another Symbiot (a one-off command, or an app from before an update) gets a few seconds to finish, then is closed.
- **Symbiot captures your product for its posts by itself, so you don't need a demo video.** **Capture a product** on the Marketing page, or `symbiot capture <product>`, opens it in a browser of its own, works out its key screens from its routes and README, and takes a picture of each and short clips (MP4 and GIF). A desktop app's window is recorded instead. Marketing's agent does this on a product's first run.
- **Nothing private reaches the pick tray unblurred.** Before a capture lands there, Symbiot blurs names, emails, phone numbers, addresses, keys and tokens, account and card numbers, what's typed into forms, notifications, chats, avatars and pictures, and text inside pictures. The Marketing page shows each box. Switch any off, or draw your own over anything it missed. A desktop recording says to look it over first, because Symbiot can't see faces in a window, and it can't go on a post until you've clicked **Looked it over**. The unblurred originals are never shown and never posted.
- Added a check that a step naming a file is done only once that file has actually changed.
- Changed the update process to wait and retry when a newly listed version can't be downloaded yet.
- Fixed Symbiot failing to update on Linux.
- Fixed the reply watcher counting your own sent email as the reply you were waiting for.
- Fixed the reply watcher firing on inbox rows where the newest message is your own.
- Changed Symbiot's guard to let agents read public SSH keys, while private keys and everything else there stay blocked.
- Changed pairing so scanning the code on your computer opens the Android app straight away, without the website first.
- Changed the phone relay setup for symbiot.co.za to retry once its DNS token has the permissions it needs.
- Added reaching your computer from your phone away from home through a relay that only passes sealed messages.

## 0.63.6

- **Approve opens on what you came for.** Clicking Review and approve on Home showed every project's work waiting for review, each task in full, with the Approve button several screens down. Now you see only that project, with its Approve button straight under its name, and its tasks one line each: the first three, with the rest a click away. Click a task to read it all. The other projects waiting on you are one line, with a button to show them.
- **Low GPU.** A new switch beside Glass, Ferrofluid and Pearl. With it on, Home's liquid draws at half the resolution and only when something changes, and the blur behind the glass panels is off. Your graphics card stops running at full clock all day. Symbiot remembers it on this computer.
- **A Symbiot window you aren't using rests.** Whether or not Low GPU is on, the liquid now draws only when something changes while you're in another window, instead of redrawing all the time behind your other apps.

## 0.63.5

- **Home stops stalling on git.** Every few seconds Home asked git, one project after another, what each of your last 60 agent runs changed, and what's waiting for review. The app couldn't do anything else while it waited: 20 seconds in every 45 on a busy day. It now reuses each answer and refreshes it in the background, so Home answers straight away. Approve still checks git fresh, and Home forgets what it kept as soon as you approve.

## 0.63.4

- **Symbiot no longer freezes as your task list grows.** Every 20 seconds it checks the ideas your agents left against all your tasks, and with a few hundred tasks that took up to 10 seconds a time, until the app stopped answering altogether. The update to 0.63.3 then couldn't restart it. The same check now takes a fraction of a second.
- **An update keeps trying for 10 minutes.** npm can list a new version a few minutes before its download is ready. Symbiot gave up after 2.5 minutes; now it keeps trying every 30 seconds for 10.

## 0.63.3

- **Allow works on a request that takes access away.** When an agent asked to lock itself out of something (a deny rule, with nothing new allowed), Symbiot dropped the request, so clicking Allow did nothing and the agent waited for good. Now it's turned on, without asking you, and the agent carries on.
- **A script in your project no longer reads as "outside your work".** Running `python3 scripts/x.py`, or checking a public web address, was taken for a folder elsewhere on your computer, so you got a permission card. Now it turns on by itself. A web request that sends something, and anything about a live project, still asks you.

## 0.63.2

- **Permission cards stop landing on you for Symbiot's own plumbing.** An agent connecting to a computer this one already connects to (your own server) no longer asks you, and a request too broad to allow safely goes back to the agent to spell out, not to you.
- **What still needs you reads in plain words.** A permission card says what it lets the agent do, like "use your phone over the USB cable" or "connect to the computer at 203.0.113.10", with an Allow button. No file names or commands, on the card or when you hover over it.

## 0.63.1

- **Fewer things put on your plate.** A permission an agent needs for your own work (building your app, using your phone over USB, recording its screen) now turns on by itself instead of showing up as a card: a tool installed in `~/.local/bin` and the marketing lane's own folder no longer count as "outside your work".
- **Your agent's own sensible answer is taken for you.** When an agent asks something and its recommended answer is a step it takes itself and can undo, Symbiot picks it and the agent carries on. Approvals, publishing, sending, money, accounts and other machines still come to you.
- **Open tasks don't just sit there.** A lane whose run ends with tasks still open starts again by itself, as long as it keeps ticking them off, and a question about one task no longer stops the rest.

## 0.63.0

- **The Android app is built again.** 0.62.1's release went out without its APK: a link to a build folder on this computer had been committed by mistake, so GitHub's build couldn't make the folder. It's gone, and the ignore rule now covers a link as well as a folder. 0.63.0 carries 0.62.1's phone fix (setup going to **Your computer**).
- **Symbiot's new mark.** The app's own orb, lit the way Home lights it, with an S inside in the two colours Symbiot already speaks in: the silver of agents at work above, the amber of "needs you" below. It's everywhere: the app-menu, Start-menu and dock icon (in each look: Ferrofluid's black chrome, Glass's clear droplet, Pearl's mirror), the window and tab icon (a simpler drawing at small sizes), the app's header (the old green dot is gone), setup, the Windows, Mac and Linux installers (the Mac one inside Apple's icon grid), the tray and the Mac menu bar, the Android app and its notifications, and symbiot.co.za, which now has a sharing image for links.
## 0.62.1

- **A phone that had Symbiot before goes to "Your computer" first.** Installing the new app over an older one kept the old app's setup, already started at "Meet Symbiot", so the phone went on to "Your AI" and asked to install Claude Code, and never offered to pair with your computer. An unfinished setup on a phone that isn't paired now opens on **Your computer** (scan the QR your computer shows, or type its address and code), once; "No computer" carries on as before. Checked on the Android emulator: 0.59.0, then 0.62.0 over it (the problem), then this over that (fixed).

## 0.62.0 — 2026-10-09

- **Your phone shows your computer's work, and you can act on it there.** Pair Symbiot's Android app (or Symbiot in Termux) with your computer and the phone gets a droplet on Home, **On <your computer>**: your tasks, what needs you, your agents' questions, the work waiting for your Approve, and what Watch found (as notifications too). Tick and add tasks, answer an agent and approve from it. "Watch on your phone" is now **Your phone**, in Settings and in Setup.
- **Sealed between the two.** At pairing the phone and the computer agree a key, and everything after is encrypted with it and stamped so a copy can't be sent again. Your mail's subjects no longer cross your Wi-Fi in the clear. Phones paired before this are asked to pair again.
- **Pair by scanning.** Switch it on and the computer shows a QR: point your phone's camera at it and the app pairs. The QR carries your computer's key, so a scan can't pair with a stand-in. Typing the address and code still works, with the computers found on your network listed, and `symbiot phone code` prints the QR in the terminal.
- **In Setup.** A new install's Setup has an optional **Your phone** step, and the Android app's Setup starts with **Your computer** (or "No computer: use Symbiot on this phone"). Settings' first steps list it too.
- **Found again by itself.** While the link is on, your computer says it's there on your network (mDNS, under a neutral name), so your phone finds it after the router hands it a new address, without pairing again.
- **Back without a wait.** After a failed try the phone asks again in 15 seconds, 30, then a minute, and at once when its network changes or you open the app. A network error never unpairs it.
- **Your work, with the computer off.** The phone keeps the last copy and shows it, with one calm line saying the computer is out of reach and when it last heard from it. What you change meanwhile shows at once, marked "waiting to send", and goes in order once the computer is back, each change once. If your computer changed the same thing later, the computer's stays and the phone says so.
- **Approve from your phone, safely.** An approve goes through only if the work is still exactly what the phone showed; it runs the same Approve as the button, and Home and the Workdesk say which phone approved. Unpairing a phone stops it at once, including what it had queued. A phone can do these few things only; nothing else on your computer is reachable from it.
- **Away from home, through symbiot.co.za.** With a phone paired, your computer keeps a line open to a relay at relay.symbiot.co.za, which passes the sealed messages on and can't read them or keep them. At home nothing goes through it, and **Away from home too** in Settings switches it off. The relay is in the repo (`relay/`); it goes live once it's deployed.
- **Keys kept safer.** Your computer keeps only a hash of each phone's token (a copied config can't pose as your phone) and its own key in `secrets.json`, out of agents' reach. The Android app keeps its key sealed by Android's Keystore.
- **A sign-in stays signed in.** Sites that keep your login only until the browser closes (some registrars', with an SMS PIN) lost it the moment you were done signing in. Symbiot now keeps those sign-ins for 12 hours, and lets Chrome finish saving them before it closes.
- **A sign-in kept in a tab comes along too.** Some sites keep you signed in in the tab's own storage (sessionStorage) rather than a cookie. Symbiot now carries that over from the Symbiot Browser, site by site, for 12 hours, and no other site's page can see it.
- **Setup on the phone starts at "Your computer".** A new install of the Android app opened on "Meet Symbiot", so a phone paired by scanning the QR showed nothing, not even an error. It now starts at "Your computer", and a pairing link that arrives during setup shows there, paired or why not.
- **Sign in to any site, from where you are.** Settings → Connections has **Add a site**: type the page you see once signed in (www.example.com/dashboard), and the Symbiot Browser opens on it straight away. The site appears under **Your sites** (here and in the Symbiot Browser, whose address bar adds a site the same way), turns green once you've signed in and clicked Done, and agents can use it. Each trusted site has a **Sign in** button too.
- **A card or a reply that asks you to sign in has the button for it.** "Sign in to example.com" opens the Symbiot Browser on it, instead of a pointer to "Symbiot's browser" with no way to find it. Agents and Talk to Symbiot now name the site and where to sign in.
- Agents can run `symbiot screens` from where Symbiot is installed again: the guard stopped any command that only mentioned its folder. Changing Symbiot's own files is still stopped.
- symbiot.co.za's footer says © 2026 Symbiot.
- The 4-week posting test counts posts that went out through Marketing too (marked posted, or their scheduled time on LinkedIn passed), and its replies are comments, replies, mentions and messages, not reactions or a bare badge count.

## 0.61.1

- **The Symbiot Browser opens on its page, not blank.** 0.61.0 only knew the page's address in the copy of Symbiot that hands over to one already running, so in the running app "Open the Symbiot Browser" opened an empty window. It's set where the app starts serving now, and a test checks it.

## 0.61.0

- **The Symbiot Browser.** Where you sign in to your sites for Symbiot, now a window of its own, named and marked as Symbiot's, instead of a plain Chrome window that looked like any other. It opens on a page of your sites (Gmail, Outlook, calendars, GitHub, Slack, WhatsApp, Jira, LinkedIn…), each saying whether you're signed in, with a **Sign in** (or **Connect**) button, an address bar for any other site, and **Done**, which closes it and has Symbiot check each site. Open it from **Settings → Links → Open the Symbiot Browser**, or `symbiot browser [site]`; connecting a site anywhere in Symbiot opens it too.
- **No more invisible sign-in windows.** If Symbiot's hidden browser was running, a sign-in window could open inside it, where you'd never see it. It's closed first now.
- **No more stray empty windows.** While the Symbiot Browser (or any sign-in window) is open, Symbiot's background reads wait for Done instead of starting a second Chrome, which popped an empty window into yours.

## 0.60.0

- **A release no longer trips on file times.** Linux stamps files with a clock a few milliseconds behind the precise one, so a run that asked a question straight away could look as if it asked before it started, and wasn't noted as waiting on you. Symbiot now allows for that (it also made a test fail on GitHub's machines, which held up 0.59.0).
- **Symbiot in any language.** It uses your computer's language, or any you name in **Settings → Language** (Afrikaans, isiZulu, Português, 日本語…). Chats, the week, standups and to-dos are written in it, and a chat answers in whatever language you write to it in. The app's own words (every screen, button and message) are translated by your AI the first time they're shown, with its fastest model, in about half a minute, then kept on your computer, so it's instant after that. A small note says it's translating while it does. Your own content (tasks, chats, drafts, write-ups, names, code) is never translated, and drafts stay exactly as they'll be sent.

## 0.59.0

- **Symbiot Free and Symbiot Pro.** Every install starts with 14 days of Pro. After that, Free keeps the orb, Home, Talk to Symbiot, your week and standups, voice and the Away screen, with one agent at a time, up to 3 projects and one connected inbox or chat. Pro (US$12 a month or US$99 a year) adds any number of agents at once, every project, every inbox and chat, the marketing lane and Approve-and-ship. **Settings → Symbiot Pro** shows where you stand, takes a key and lets you swap one of Free's 3 projects. A limit never stops anything running: the next thing just doesn't start, with a line saying why. Keys are checked offline (signed by Symbiot; cancelled keys are listed on symbiot.co.za).
- **Symbiot doesn't work on its own code.** No agent runs in Symbiot's repo or a fork of it, and the guard stops agents editing Symbiot's installed files or its licence files.
- **Elastic License 2.0** from this version on (0.58.2 and earlier stay MIT).
- **Tests never sign in or install for real.** The test that presses every button was starting a real Claude sign-in in the browser and running Anthropic's installer; both are now switched off in tests (`SYMBIOT_NO_SIGNIN`).
## 0.58.3 — 2026-10-09

- Fixed urgent requests to a parked project: it is now unparked for the work, and other projects are released if nothing starts.
- Fixed a stuck urgent hold that kept projects paused for hours; it now clears about two minutes after nothing starts running.
- Changed agents so they no longer start in a folder with no open tasks or new answers, which avoids wasted sessions.
- Fixed Symbiot saying an agent was "already on urgent work" when nothing was running.
- Added a "posted" status for marketing drafts so a posted draft leaves the Marketing orb and can't be posted twice.
- Added `symbiot screens upload` to attach a picture or video to a page's file field, such as a LinkedIn post.
- Added a fact-only brand brief for the designer making the Symbiot icon and logo.
- Changed the LinkedIn reader to capture who sent each message and what each notification is about, not just badge counts.
- Added a review of the mobile companion spec, with follow-up tasks and open decisions.
- Added a "superseded" status so a redone marketing post replaces the old one on the Marketing orb.
- Added the pick tray to the Marketing page, showing captures with switchable blur boxes and one-click media selection.
- Fixed Home cards erasing what you were typing in "answer in your own words" whenever the page updated.
- Fixed tall question cards on Home overlapping the working-agents row below them.
- Changed where Symbiot keeps your AI key and app token so agent runs can no longer read them.

## 0.58.2

- **A voice that doesn't sound robotic, picked for you.** When Symbiot reads a reply out, it uses your computer's own voice only when that's a modern, natural one (Edge's Natural voices on Windows, Apple's Premium and Enhanced voices, a phone's own). Otherwise, as on Linux, where Chrome only has its older Google voices and espeak, Symbiot speaks with its own voice: Piper, a small open-source speech engine that runs on your computer. The accent follows where you are (British English for South Africa, the UK, Australia and the rest; American for the US and Canada), and both voices are public domain. Nothing to choose, no account, nothing leaves your computer. It downloads once (about 85 MB) the first time it's needed, while the system voice covers that first reply, and then answers sentence by sentence, the first in under a second.

## 0.58.1

- **No more "couldn't reach the model" after an update.** An update restarted Symbiot in whatever folder had started it, and when that folder was later deleted, Claude Code refused to run there: Symbiot thought you'd signed out of Claude and fell back to an old API key that no longer worked. Symbiot now always runs, and asks Claude Code, from your home folder.
- **Setup installs Claude Code and signs you in.** If Claude Code isn't on your computer, setup's "Your AI" step has an **Install Claude Code** button (Anthropic's own installer, for Windows, Mac or Linux) and then **Sign in with Claude**, which opens the sign-in page and ticks itself once you've signed in. No terminal at any point. If the page shows a code instead, setup has a box to paste it in. Symbiot also finds Claude Code in `~/.local/bin`, where that installer puts it.
- **Ready for the desktop app.** Running inside Symbiot's installed app, Symbiot doesn't offer npm updates (the app updates itself) or make shortcuts of its own (the installer made them), and "Start at login" starts the app.

## 0.58.0

- **Talk to Symbiot instead of typing.** A mic on the talk bar: click it and speak. Your words appear as you say them, and a pause sends them, as Enter would. When you spoke, Symbiot reads its answer out too, in the most natural voice your computer has (typed questions stay quiet), and talking again cuts it off. It uses the speech recognition built into Chrome and Edge: no key, nothing to pay. If the microphone is blocked or missing, it says what to do.

## 0.57.9

- **On Windows, Symbiot is in the Start menu and on your desktop.** Installing puts a Symbiot shortcut with the orb in both (your real desktop, even when it's in OneDrive), and opens Symbiot right away, into setup. The shortcuts start it through a small hidden script, so no black console window flashes up; `symbiot uninstall` takes them away again. Installing on a Windows desktop now opens Symbiot too, and says so in the terminal.

## 0.57.8

- **An approved deploy with your server key goes through.** The membrane read `scp -i ~/.ssh/oracle_key …` as copying your key, when the key is only what scp signs in with (`ssh -i` already passed). So meridian's deploy to the game server stayed blocked even after you approved it twice. Now scp's sign-in options don't count as files it copies. Copying a key or credentials themselves (`scp ~/.ssh/id_rsa host:`) is still stopped.
- **Agents check Symbiot in a copy of their own.** Every brief now says to see Symbiot working in a sandbox (`symbiot app --fresh`), and the membrane stops a browser or screenshot pointed at your running app. That's what closed your window five times on 2026-10-08. Reading its API with curl is still fine.

## 0.57.7

- **A reply you sent yourself leaves Home.** If you paste a drafted reply in and send it yourself, then say so, its card goes, and so does a draft its agent noted as sent. Before, 0.57.6 kept asking for your OK on Frikkie's reply, already sent at 14:10, and showed the agent's note "Sent by the user… shortened to…" as if it were part of the reply.
- **One Symbiot, even mid-update.** A launch that found Symbiot still restarting after an update used to start a second copy on another port, with its own window, and every timer then ran twice. Now it waits for the restarted app, opens that window and leaves it at that.

## 0.57.6

- **See a drafted reply before you OK it.** A card like "Draft: Messaging, 1 new notification waits for your OK" used to say "The reply to Frikkie is ready for you to send" without showing the reply, so to check it you had to open LinkedIn. Now the card is "Reply to Frikkie on LinkedIn", with the reply itself on it, as it will look there (a LinkedIn message, a WhatsApp bubble or an email) and with none of the agent's notes. **Go ahead** sends it from your account in Symbiot's signed-in browser, exactly as shown. **Skip** drops it. **Change it** takes what you'd change in your own words: the agent redrafts, and the new version shows on the same card. The card no longer says the agent can't send it.
- **Every waiting task says why.** On Home, a waiting task now says in plain words what it's waiting on: its lane's agent is on it now, it's queued behind that lane's run (named, with what it's doing), it waits on your answer or your OK (a tap opens that card on the Workdesk), or it's blocked (no folder, no agent, parked, or its start failed, and why). One that's sat for more than a few minutes with nothing in its way, or whose run ended without finishing it, is flagged instead of sitting there quietly.
- **Tasks start by themselves.** A waiting task goes to its lane's agent as soon as that lane is free, without pressing Go; lanes run side by side. A "🤖 Agent: …" task (the ops lane) starts as an agent run of its own instead of waiting forever; a "👤 You" one is left to you. `"autoStart": false` in settings leaves it all to Go.
- **Commit and push are an agent's job.** When a CI run fails and the fix is local git work (stage, commit, pull, push), the lane's agent does it and only asks for your OK on the Workdesk, with the files, before it pushes. It no longer lands under "Only the user can do" asking you to paste git commands into a terminal.
- **See a post the way it will look.** Under Marketing, **Preview** shows each draft its agent wrote as the platform's own post: for LinkedIn, your name, headline and photo, the text with its real line breaks, cut with "…see more" where the feed cuts it, hashtags, and its picture or video inline. The agent's notes are folded away below it, never mixed into the post: each draft keeps the post under `## Post` and the notes under `## Notes`, so the preview and what goes out are the same text.
- **Approving the preview is your only step in a post.** **Approve** and **Skip** sit next to the preview. Approved, Marketing's agent posts it, or schedules it for its date, through Symbiot's browser, already signed in to LinkedIn, with exactly the text you approved. If the post changes afterwards, it asks you again. A Marketing question no longer asks you to schedule, paste or attach posts on a platform you've linked: that's the agent's option now, once you approve. Only signing in stays yours.
- **What's linked is never asked for again.** With LinkedIn signed in in Symbiot's browser, no card asks you to sign in, link it, make a developer app or do it by hand: those options become the agent's ("post it through Symbiot's browser, already signed in to LinkedIn, once you approve its preview"). It asks you to sign in again only when a real attempt found the session expired, and says so. Every agent's brief now says to prefer the linked session over an API or app that needs you.
- **A post to approve, lit.** Every draft Marketing's agent wrote that you haven't approved or skipped shows under Marketing's **Needs you** as "a post to approve", with **Preview** one click away, and lights Marketing's orb on Home.
- **Reports end with what to do about them.** A report's own "Top 3 next" (or next steps, recommendations) shows at its end as up to 4 ideas you tick straight onto the Workdesk, in that report's lane, with a box to ask Symbiot about the report right there. A draft report (a post preview, say) gets **Approve** and **Reject** instead.
- **"Sent to" names the right lane.** Answering a Marketing question named the agent rather than the lane. It now names the lane the answer was saved in, and an answer's note no longer lingers under another project's cards.
- **Approve stages only the task's own files**, runs git in the background with a longer timeout, and says plainly what went wrong instead of `ETIMEDOUT`.

## 0.57.5

- **Symbiot's window stops closing by itself.** Since 0.55.1, opening a second Symbiot window closes the older one, so you don't end up with a pile of them. But an agent taking a screenshot of Home in a headless browser counted as a new window too, so each screenshot closed the one you were using. Today that looked like Symbiot crashing again and again while the symbiot agent was checking Home's layout. The app itself never stopped. A headless browser no longer counts as a window, and the window you're in never closes itself: if a newer one opens, it says so and offers "Use this one".
- **Urgent work goes first.** When you hand over something urgent (the app crashing, "urgent", "comes first", or a word in capitals), Symbiot parks every other lane that has work going or waiting. Their current run finishes, but nothing new starts. If the lane's own agent is on routine work, it stops (its changes stay in the folder) and the urgent task starts at once. Once that run is done, the parked lanes pick up again in the order they were parked. Lanes you parked yourself stay parked. Home's reply says what got parked, and urgent tasks get a section of their own at the top of the brief, whatever kind of task they are.

## 0.57.4

- **Home's layout holds with agents at work.** The agents at work used to sit among the section orbs. That pushed the headings off their own orbs ("Projects" over Todo, "Resources" over Workdesk), drew "Watching" on top of "Areas", scattered what you watch, and squeezed each agent's name into a narrow column ("Ste / ve"). Now they have a band of their own under "Needs you": a small orb each, the lane's name in full, and its step, what it's on and the time left under it. The sections keep their own places, each heading by its orbs. When the window is too small for that and Home falls back to its free layout, no heading is drawn on another.
- **No stray orb by the chat.** An orb reaching toward your pointer could hang in the gap as an orb of its own, with no label. It now stays a bulge on the orb's edge.
- **The Needs-you card no longer covers its orb.** It sits clear to the side, joined to the orb by a short liquid line.

## 0.57.3

- **See how far along each agent is.** Home used to say only "Agents working: 2". Now each agent at work gets its own drop by the Workdesk, showing its lane, which step of its brief it's on ("step 2 of 4: look and feel, plus a zoned world") and what it's doing right now ("shooting the monsters, camp and gates"), taken from its latest actions. The same line shows on its lane under Tasks, on the Away screen, and in what Home's chat knows. Every brief now asks an agent to say "Step N: …" as it starts each numbered step, so the count stays right.
- **How long it has left.** Next to the step, a range like "5–15 min left". It comes from that lane's past runs of the same kind, counting only the ones that ran longer than this one has so far, so a run 20 minutes in isn't compared with one-minute replies. Tasks queued for the lane's next run add to it ("+2 queued: 30–60 min in all"). If a run is past nearly all of its lane's runs, it says "longer than its usual 10–25 min" rather than guessing. Symbiot also keeps how long each finished run took, and on which task, so the estimate gets better the more you use it.
- **A stalled run is flagged.** If an agent hasn't said or done anything for 20 minutes, its drop turns amber and says "no progress in 25 min". The same happens if its last five steps were all the same call ("repeating the same step"). The middle of Home counts them: "2 agents working (1 stalled)".

## 0.57.2

- **No more "Show me your work" when you've already said.** On a big home folder the search for your projects could run out of time and come back empty, so Home asked where your repos were. Repos found before the cut-off are now kept, a short search keeps the repos the last one found, the folders you set in Settings count as your answer, and your main checkout stays a lane even when a worktree is fresher. Tool installs like `~/.nvm` and `~/.rustup` are no longer taken for projects.

## 0.57.1

- **Windows is tested on every change.** A Windows job runs on GitHub with each pull request: Symbiot has to install, start, open into setup, find your Claude subscription and uninstall cleanly there, or the change doesn't go in. The whole suite runs there too and reports what isn't Windows-ready yet.
- **Your Claude subscription on Windows.** Claude Code installs as `claude.cmd` on Windows, which Symbiot didn't find, so it fell back to asking for a key. And Symbiot's instructions now reach Claude Code in a file instead of on the command line, which Windows caps at about 8,000 characters.
- **`symbiot --version` and `symbiot --help` work.** Both ran the weekly write-up instead.


## 0.57.0

- **Setup, before anything else.** A new Symbiot opens straight into setup: what it is (it watches, it works, it asks), your AI (your Claude subscription, found by itself), your work (your projects, found while you read), your coding agent (one click), every app you use (each connected, or marked "I don't use it"; you can't go on until they're all decided), and an optional folder of your documents. Then a short "finding your way" and Home. Where you are is kept, so closing it resumes there; Settings → Setup → Run setup again walks it again.
- **Installing opens it.** `npm install -g symbiot` on a desktop opens Symbiot right away, into setup, and says so in the terminal (npm used to hide that line).
- **No more blank orb on the first run.** Symbiot searched your folders for projects again on every Home refresh, and built the Map at startup even when you didn't open it: on a big home folder that froze it for a minute. Your projects are now found once, in the background, kept between runs and refreshed every ten minutes or when your folders change; the Map is built when you open it. Anything slow is noted in Symbiot's log.
- **The icon follows your look.** Ferrofluid, Glass or Pearl: the app menu's icon and the window's change with it.
- A new install's Home says "Nothing needs you right now" instead of "All handled".

## 0.56.0

- **Symbiot in your app menu, no terminal.** On Linux, `npm install -g symbiot` puts Symbiot in your app menu with its own icon, the orb. Click it and Symbiot starts in the background and opens its window; click it again and the window comes up. You never need a terminal to run it. Its window shows the orb in your taskbar too, and the menu entry keeps itself pointing at the installed Symbiot (a new Node, a moved install).
- **`symbiot uninstall`** removes Symbiot and everything it added: the menu entry and icon, start at login, the Away shortcut, and its data (`--keep-data` keeps your settings, tasks and memory). Claude Code and its sign-in stay.
- `symbiot open` does what the icon does, from a terminal.

## 0.55.3

- **Your Claude subscription, no API key.** With Claude Code signed in to your Claude account (Pro or Max), Symbiot now answers through it: chats, write-ups, posts, screenshots. Nothing to connect, no separate bill. It comes first when you haven't picked an AI, ahead of an old saved key. `symbiot login` and Settings → Your AI offer it first; if Claude Code isn't signed in yet, they tell you to run `claude` once and sign in. Before, a fresh install sent you to `symbiot login`, which only asked for an API key.
- **Home remembers the conversation you're having.** Home's chat didn't pass its own last turns to the AI, only what was said elsewhere in the app, so a "yeah" to its own "want that?" was read as an answer to something else and the task you'd agreed to was never made. Home now keeps its own thread: the last 16 turns, each in full, from the last 12 hours. A short answer (yes, yeah, ok, do it, 2) always answers what it just said there.
- **Ideas get hashed out first.** Bring Symbiot an idea and it sharpens it with you (what's strong, where it's weak, what's missing) before proposing a task, and files it once you agree.
- **An ambiguous ask gets readings, not a guess.** When a request could mean two things (which project, how big, what done looks like), Symbiot gives two or three numbered readings, its pick first, and asks which. Clear asks still go straight through.

## 0.55.2 — 2026-10-07

- Fixed a feature description being read as something waiting on you: an agent's "lit amber when something needs you: work waiting for your OK" showed as a Marketing lane step only you could do. A "when / if / once / until" before the words now means it describes behaviour.
- Added a Marketing lane on Home that gathers marketing work for all your products, tags each item by product, and lights up when something needs you.
- Added drafting of social posts in the Marketing lane, each opening with a hook, explaining the product and its goal, and never posted without your approval.
- Fixed the Pearl look so the middle orb's words show inside it and stay readable on both its bright and dark sides.
- Added a Minimize control to the Home chat, also triggered by Esc or clicking outside, which keeps your conversation so you can reopen it.
- Added a "What could be done next" box on Home when nothing waits on you, suggesting a few useful actions you can start in one tap.
- Changed finished agent runs so your AI reads their last words, catching new ways of saying something still waits on you.
- Added a sandbox for project agent runs that limits where they can write, which you can turn off with "agentSandbox": false in settings.
- Fixed the Seen button and reorganized the Map into tidy lanes, merged Tasks and Agents into a Workdesk, and added Reports and Marketing pages.

## 0.55.1

- **No more stray Symbiot windows.** 0.55.0's smoke test called Away like every other endpoint, so each full test run (yours, or an agent's in the symbiot repo) opened Away windows on your screen. Away now opens only when asked to by name, and never while windows are turned off (as in tests).
- **One Symbiot window, not a pile.** Opening Symbiot again (its icon, `symbiot app`) used to add a window each time. Now the newest window wins and older ones close themselves; a tab that can't close itself says Symbiot is open in a newer window, with **Use this one**. An update's restart that can't get its port bows out instead of lingering unseen.
- **Away is Super+`** (Super and the key above Tab). Super+S stacks windows on COSMIC, so it was the wrong key; `symbiot away --shortcut` sets up Super+` and clears the old one.

## 0.55.0

- **Away: Super+S.** Symbiot full screen while you're away from the desk: the orb at rest, the time, the agents at work and what each is doing, how many things only you can do, and how much waits on what you watch. Counts only, never anyone's words. Any key or click brings you back. On X11 with more than one screen the orb bounces across all of them; under Wayland (COSMIC, GNOME, KDE) it's one window on your screen, because no app may place windows there. `symbiot away --shortcut` sets up Super+S (on COSMIC it's done for you). Super+Esc still locks.
- **Approve no longer strands a commit.** It picked a branch name only by what's local, so a name already on GitHub (an earlier PR of that name, merged) had its push refused, and the approved work sat in a commit with no PR. Now it picks a name free on GitHub too, and if a push is still refused, it moves the commit to a fresh name and pushes that.

## 0.54.4 — 2026-10-07

- Removed the "Add a task" row from Tasks, since you add tasks through the bottom chat bar, and moved Send to repos beside Close.
- Fixed agent runs that wait on you, such as unsent drafts or steps only you can take, so they now appear on Home with what to check first.
- Moved the Reports Refresh button so it sits beside Close instead of under it.
- Added a Marketing section with post drafts, replies marked "maybe a customer", picture tools and the 4-week table, moved off the Dashboard.
- Reviewed where sandboxing for agent runs stands, with no changes to the app.
- Added marks on Connections showing which sites your agents can also use, visible before you link them.
- Changed the Dashboard to lead with what you watch; posts now appear under Marketing once drafting is possible.
- Fixed Home's right-side orbs overlapping zone names on screens 1366–1440 pixels wide.
- Added a "Pick your agent" step on first run that sets up the detected agent, such as Claude Code, in one click.

## 0.54.3 — 2026-10-07

- Added questions on Home for stuck or failed agent runs, so you can allow access, skip, or run them again right there.
- Added a ready picture to post drafts whose idea is a screen of an app you run locally; keep it or remove it.
- Changed post drafting to try once more by itself when every draft gets dropped for claiming things git doesn't show.
- Added a separate sandbox for trying Symbiot's first-run setup without touching your real settings, drafts or files.
- Fixed Orca losing track of a repo when a handover renames its folder; Symbiot now adds it again at the new location.
- Fixed reply tracking treating a signed-out inbox as watched; Home now asks you to sign in again so replies aren't missed.
- Added a "Where your files disagree" alert under Watching on Home when your files contradict each other on something important.

## 0.54.2

- **Lighter without a graphics card.** When the liquid is drawn by the CPU (no GPU, or a headless browser like the ones agents check Symbiot's screens in), it used 6 cores or more. Now it draws at a third of the resolution, without the breathing, and only when something actually moved, at most 20 times a second: about a third of the CPU. It does the same when your system asks for less motion. With a graphics card, Home also draws half as often at rest and a sixth as often behind an open panel, where it barely shows.

## 0.54.1

- **No more lag from a big agent log.** An agent's log keeps every run and everything it reads, screenshots included; one reached 144 MB, and Symbiot reread all of it on almost every refresh, so the app stalled for 5–28 seconds at a time and ate a core. Now it reads only the newest run, from the end of the file, and keeps it until the file changes. A log past 8 MB starts afresh at the next run, with the old one kept as `agent.log.old`.

## 0.54.0

- **Show Symbiot a screenshot.** Paste one into "Talk to Symbiot" (Ctrl+V) or drop it on the bar: it shows as a thumbnail you can remove, goes with what you say, and the AI you connected sees it (Claude, OpenAI, Gemini, or a local model that reads images). If Symbiot hands the work to an agent, the agent gets the screenshot too. Up to 4 at a time; they're kept a week, readable by you only.
- **A pass over every screen, in every look.**
  - Scrollbars match the look everywhere: thin, no arrows, no white track.
  - On the Dashboard, emails that land minutes apart fan out along their current instead of melting into one blob.
  - The **Go** button no longer peeks out under the top of an open panel.
  - A project's page no longer shows the same Approve twice ("Needs you here" and "Awaiting your review").
  - The Agents and Reports **Refresh** buttons are round icons, like the Dashboard's.
  - In Pearl, the main buttons lose the old chrome stripe for a soft pearl sheen.
  - In the light looks, the Tasks screen's status line is crisp instead of washed out.

## 0.53.4

- **Updates wait for npm instead of giving up.** npm lists a new version a little before its download is there, so an update straight after a release could fail and tell you to run `npm install` in a terminal. Now Symbiot tries again every 30 seconds (up to 5 times) and the bar says it's waiting on npm; there's nothing for you to do.

## 0.53.3

- **The window's top bar matches the look.** Symbiot now tells the browser its colour, so the bar the app window opens with is the look's own (warm grey in Pearl, near-black in Ferrofluid, cool grey in Glass) instead of your desktop's accent colour.
- **It opens maximised,** filling the screen but leaving your taskbar, rather than needing full screen.

## 0.53.2

- **Replies you're waiting on sit on the stream.** An email your agent is waiting on a reply to is a ring on your inbox's current, where it was sent, with a thread to now; it fills when the reply is in. Point at it for who, what was asked, and Stop waiting. The header says how many you're waiting on.
- **Drafts to post, as a shelf.** Your drafted posts sit side by side as cards: the start of each, where it goes, and Approve, Edit or Skip; Read it all opens the rest.
- **A project's tasks, calmer.** How tasks work folds away; each task shows two lines (click for all of it), without its repo's name inside its own page; the review card is a quiet card with a live dot while its agent works.
- **Fixed:** the top of the work view drew the heading, the old summary and the status line over each other; Go sat off the bottom of the window. Go now sits beside Home.

## 0.53.1

- **Named for Symbiot.** Agents working on their own is **Symbiosis** (Settings → Your agent); the guard that stops what only you do is **the membrane**; your answer going back into the same conversation is **one mind**; agents deciding what can be undone themselves is **instinct**. Same behaviour, each with what it does spelled out next to it.

## 0.53.0

- **Agents work on their own.** A Claude agent now just does the work: no permission prompts, no "You" for a folder or a command. Symbiot's guard, which Claude Code runs before every action, still stops the few things only you do: pushing to main, force-pushing, publishing, deleting outside its folder, sudo, piping a script from the internet into a shell, reading your keys, changing Symbiot's settings. A stopped agent is told why and asks. Settings → Your agent → **Agents work on their own** (on; off keeps allow lists).
- **One conversation that goes on.** When you answer an agent, the same conversation resumes, so it carries on knowing everything it knew, instead of a new agent rereading a brief.
- **Agents decide like a colleague.** They choose what can be undone themselves and say what they chose; they ask only about what can't be undone, costs money, goes out in your name or needs who you are, with their pick first.

## 0.52.1

- **Agents stop asking you for permission inside your work.** An agent reaches your knowledge folders from the start, and an ops agent your repos too. When it needs more and proposes a list that stays inside the folders you gave Symbiot, asks for nothing that could run anything, and doesn't publish or reach another machine, Symbiot turns it on by itself and the agent carries on: no question reaches you. Only a list that reaches outside your work (`~/.ssh`, `~/.config`, another machine) still asks, and it says why. Asks already waiting clear the same way.

## 0.52.0

- **Your agents, on the Tasks screen.** No need to open Agents: a line at the top says where everything stands ("1 question for you · 1 ready for your OK · 2 at work"), and a blob per project shows what its agent did or is doing, what it asks you (its answers as buttons, or your own words), Review and approve when its work is ready, and the extra tasks it suggests, each with **+ task** or **Skip**. The liquid moves left to make room.
- **Agents, organised.** Runs are grouped: what needs you first, then what's at work, then what's finished, folded away. Handovers show only what's under way; the finished ones fold into one line, and repeats show once (×2).

## 0.51.2 — 2026-10-07

- Replaced the Quit button with an X in the top corner, and Home warns about your AI, agent or connectors only when one is missing.
- Added a Park button so a blocked project stops starting agent runs, even when forced, until you unpark it.
- Changed the review card to say when a run is only partly done, with Answer its questions first and Approve the changes so far second.
- Added answer bubbles on Home linked to each asking project, showing its familiar name, the question and two answer buttons or your own words.
- Added a Home alert asking to see your inbox when a run awaits an emailed reply that nothing would notice.
- Added first steps at the top of Settings that tick themselves off and say whether agent runs can use your linked site.
- Added checks that flag where your company folder's files disagree on dates, leave, holidays or customer details, listed under Settings.
- Changed Home into tidy, fixed groups, with projects sortable by needs you, recent or name, and repeated handovers shown once.
- Moved Go to a small bottom-corner button, and opening a highlighted project now shows what needs you at the top.

## 0.51.1

- **Allowing an agent's list works when the list is fine.** An exact command such as `rm -r ~/myapp/site` no longer counts as dangerous; only Bash with no command, a shell, sudo, or a wildcard `rm`/`dd`/`chmod` does. Before, one such rule refused the whole list, silently, and the agent asked you again and again.
- **When a list is too wide, you're told why.** The note names the rules, the agent is asked for a narrower list, and it starts again, instead of waiting on a click that can't work.
- **An agent can never edit Symbiot's own settings.** Every list Symbiot turns on also blocks editing `config.json`, where what agents may do is kept.

## 0.51.0

What your agents built on the symbiot repo yesterday, merged with everything since:

- **`symbiot post`.** Drafts three posts a week from your real git activity, releases and CHANGELOG (shipped, learned or fixed, and a longer one) in your voice from `voice.md`. They wait on the Dashboard for Approve, Edit or Skip; nothing is published without your approval, and every choice is logged. It can draft replies to comments too, for you to approve.
- **Company knowledge folders.** Point Symbiot at a folder of documents (Settings → Knowledge folders) and every chat can quote them and say which file; worked examples are kept apart from facts.
- **Reports.** What agents write up (findings, audits, plans) shows in one place, unread ones marked.
- **Waiting on replies.** When an agent's email needs an answer, Symbiot watches your inbox for it and hands the reply on to the next step itself.
- **Facts from a run.** An agent can hand back what it learned; Remember or Skip it on the run's block.
- **A first-run sandbox**, to walk through Symbiot's setup like a new user, apart from your real data.
- **Fixed:** the same task listed twice in different words, or spelled out in steps; a task you closed coming back; long tasks cut mid-sentence; mail and WhatsApp chats you've already read still counting as waiting on you; agent runs denied the Gmail, Calendar, Drive and Notion tools right after you connected them.

## 0.50.3

- **Finer tags on the spheres.** A sphere's tag is the short form of its task: no "(§5 of .symbiot/BRIEF…)" asides, paths or markdown, cut at a word, in smaller type and two lines at most; point at it for the whole text. The layout makes room for every tag, so a tag never lands on another tag or sphere.
- **Go sits beside Home** at the top of the work view, clear of the chat.

## 0.50.2

- **An allow list is one click.** When an agent needs permissions it doesn't have, it proposes them, as narrow as the task needs, in `.symbiot/allowlist.proposed.json` and offers it as a choice. Pick it in the app and Symbiot turns it on for that folder only and runs the agent again: no copying files, no running claude in a terminal. A list that would let an agent run anything at all (a shell, sudo, rm) is never turned on by a click.
- **Fixed:** a flag could end up in the agent command as a rule (`Bash(--allowedtools:*)`). It can't any more, and an old one is cleaned out on the next grant.

## 0.50.1

- **A permission you pick is given.** When an agent asks for one ("let agents read ~/.config/symbiot/screens") and you choose it in the app, Symbiot grants it then and there (as Settings' grant boxes do) and the agent carries on, instead of leaving it as a step for you to do by hand. Steps only you can do, like pasting your own message, are still yours.
- **The chat on home rolls.** Newest at the bottom by the input; older lines fade as they rise and dissolve before they reach the droplets. Point at it or scroll back to read the whole conversation clearly.
- **No asterisks in names.** An agent's name on home no longer shows its markdown (`**What's needed:**`).

## 0.50.0

- **The Map, by nearest neighbours.** Your repos are droplets in the liquid, each beside the repos most like it: what they're built with, the weeks you work on them, and what they're about (from their READMEs). The closest merge into one shape, the next are joined by a thread of liquid; each cluster is named over its region; what you haven't touched in a while is smaller and sinks; "you are here" sits where your recent work is. Point at a repo to see its neighbours and why; click for its details, now with **Most like it** and your last 12 weeks. Zoom and fit buttons, and the languages and tools you build with underneath instead of a coloured legend. Screens folds away.
- **Every panel in the look.** Week, Standup and Todo are a page with a title and dates, the write-up set as a document. Tasks are calm rows with round check beads; Ask and Remove are icons. Agents' questions get a calm card with bead radio buttons. Drift has a status bead per repo, switches for its options, and its issues listed under each. Settings is a column of titled cards.
- **Icons, not emoji.** Chat, person, agent, idea, question, archive and plug are drawn line icons in the look's ink.
- **Close stays clean.** Content scrolls under the Close bar instead of colliding with it.

## 0.49.2

- **Projects shows your projects.** Click **Projects** on the liquid and each repo with work on it is a sphere: what's going on there under its name (an agent at work, ready for your OK, or how many tasks are waiting), spheres orbiting while an agent works, amber when its work waits for you. Click one to open just that project's tasks; right-click comes back.
- **The Dashboard, in detail.** A headline that says what's waiting, with when it was last read; a 24 hours / 3 days / 7 days switch instead of the old dropdown; a round refresh; **Close** instead of "Sink back". Feeds go by their short names ("Inbox", with your address under it). What you've already seen stays on the stream as small faint beads, so a quiet day isn't an empty line, and the stream lines up with "now" however wide the window is.
- **Connections.** The link chips are now a grid by kind of site, each with a bead: solid when linked, amber when it wants you to sign in, hollow when it isn't linked. Link, check and Unlink show when you point at one. It's on the Dashboard as well as in Settings.
- **Every panel's controls, in the look.** Dropdowns have a dark menu in Ferrofluid instead of the white one, buttons are solid in the look's ink (Pearl keeps its chrome), and the card list drops its emoji and green borders.
- **README** brought up to date: the looks, P.A.R.A., the stream, Connections, click to open and right-click to go back.

## 0.49.1

- **Click a sphere, it opens.** A sphere (or its name) opens its screen straight away.
- **Right-click goes back.** One step at a time: from a panel to the screen you opened it from, from the Tasks scene to home. Your mouse's back button does the same. In a text box, or over text you've selected, right-click still gives the usual menu.

## 0.49.0

- **Home by P.A.R.A.** The liquid groups everything Symbiot holds four ways: **Projects** (work with an end: Tasks, Agents, Todo, and what's asking you), **Areas** (what you keep up with: the Dashboard, your feeds, Week, Standup), **Resources** (to look things up in: Map, Drift, Settings) and the **Archive** (what's done). Each group has its own part of the screen and its name on the liquid; tap a name to open it. Projects move the most, the Archive is still, and Agents has spheres orbiting it while one works.
- **The Dashboard as a stream.** Time runs left to right, one current per feed, "now" on the right. Each message is a bead placed when it arrived, amber when it's waiting for your reply. Point at one to read it and Draft a reply or Open it; each feed's Seen, Talk and Check now sit under its name. The cards are still there under "All of it as a list".
- **Amber means it needs you, everywhere.** The liquid can tint a single droplet, so what's asking you glows amber at home and in the stream, in every look.

## 0.48.0

- **Three looks, one switch.** Ferrofluid (glossy black liquid metal, lit like a studio), Glass (clear droplets that bend the colours behind them) and Pearl (silver lit like a product photo). Switch at the top left, next to the name; Ferrofluid is first. Panels follow the look.
- **Geist, in the package.** The app's type is Geist, shipped with Symbiot, so it looks the same offline.
- **Names without pills.** Each droplet's name sits under it as plain type; tap the droplet or its name and it opens into a small card with Open.
- **A chat without boxes.** Symbiot's replies are plain text, yours sit in a soft capsule, and the steps fold into one line you can open. No more sideways scrolling.
- **Nearest neighbours.** Parts you go between sit together (k-nearest neighbours on how you move between them), so home grows into clusters with gaps between, not a ring. Before you've used it, the work (Tasks, Agents, Todo), your time (Week, Standup) and your repos (Dashboard, Map, Drift) start together. In the Tasks scene, waiting tasks gather round the agent working in their repo.

## 0.47.1

- **Sharp, not blurry.** The liquid renders at your screen's full pixel density (it was capped at 1.5x, so 2x screens were stretched). Sphere edges are crisp at any size, each sphere casts a tight shadow below it instead of a fuzzy halo round it, and tags sit on whole pixels with almost no frosting, so their text is sharp.

## 0.47.0

- **Tasks and agents in the liquid.** Opening Tasks or Agents re-forms the liquid: each agent at work is a sphere with small spheres revolving round it, named for what it's doing in plain words; work ready for your OK sits at the top; tasks waiting their turn sit below. One **Go** (or just say "go") starts everything waiting.
- **Tags float on their spheres.** Each sphere carries just its name, floating with a shadow. Tap the sphere to open its tag for a line about it and **Open** for the details.
- **Less to read.** An agent's block shows what it's doing and its to-do list; steps, files, tokens and cost are under "details".
- **No stray box.** The moving silver edge round open panels is gone.

## 0.46.0 — 2026-10-06

- **The Symbiot look on every part.** Whatever you open pools over the liquid as glass, with a slow silver edge: cards are glass, the main buttons chrome, the map's nodes small silver spheres.
- **Watch an agent work, as it works.** What it's doing right now, its own to-do list ticking off (with a progress ring), each step in plain words with how long it took, test results, the files it changed, its pace, its model, turns, tokens and cost, and finally its answer.
- **Update prompts show again.** Since 0.45.0 the "Update & restart" bar was hidden behind the liquid; it now sits on top, as a chrome bar at the top of the window.
- **Calm, readable droplets.** Droplets keep clear of each other, past where their metal would merge, so none of them flicker or shake their labels; when a screen can't hold them all, the least used go under "more" instead of crowding.
- **See Symbiot think.** Under each chat reply: what it did to answer (what it recalled, the links it looked up, that it matched how you talk, what it handed over or remembered).

## 0.45.0 — 2026-10-06

- **The liquid.** Symbiot's home is now one surface of liquid silver that shapes itself to you, with no settings. Its droplets are what only you can do, what's new on what you watch, and the parts of the app, which pool open over it. Talk to it in the bar at the bottom; leave it alone and it rests as one orb.
- It learns how you work: what you open, in what order and at what time of day decides each part's size and distance (Fitts's law, Hick's law, entropy), and it only rearranges when it wakes from rest, so nothing moves under your hand.
- It matches how you talk: every chat and agent brief is told your style (short or long, casual, requests or questions, Afrikaans words kept as they are).
- It follows your system's colours, live: light or dark, high contrast, reduced transparency, forced colours, reduced motion, your accent colour, dimmer at night.
- WhatsApp lines that don't name their sender are no longer read as coming from the other person.
- Linked mail connectors reach agent runs (or you're told they aren't wired up), runs don't start again until the file a "👤 You" step names has changed, near-duplicate tasks are merged, and this changelog shows what's new when you update.

## 0.44.1 — 2026-10-06

- Add a **Skip** button to each idea in the Agents tab, so you can turn down an idea you don't want and the next one moves up, without having to open the rest with "more ideas"
- Tasks whose work was approved as "changes without a task" come back on the next send: all seven in this round were already done in #93, with nothing ticked, so this run only checked and ticked them.

## 0.44.0 — 2026-10-06

- Version bump only.

## 0.43.1 — 2026-10-06

- Changed agents' questions to two options at a time, each saying what it changes for the project and the company, with the recommended one judged on evidence first.
- `symbiot watch chat <id> "question"`: a Dashboard card's chat from a terminal, so an agent can go over what's new with you too
- A 👤 step done in Settings (Allow command, a connector) changes the agent command, not a file in the repo, so the run waiting on it needs **Start it now**.
- Don't start an agent run when the files that the open "👤 You:" answers point to (here `.env`) haven't changed since the last run.
- Added a 💬 chat on each Dashboard card, to agree a reply with the agent before it drafts one.
- Show a repo's open questions in the Agents tab after the app restarts.
- `symbiot watch board --line`: one line like "2 emails · 1 WhatsApp message", for a status bar with no `jq`
- An "Open in WhatsApp" button on a WhatsApp reply that's been drafted.
- Whole page for Gmail too: scroll the list of mail inside the page and put the pieces together, so a whole inbox is one screen
- When an answer picks a "👤 You:" option, remind the user that the step is still theirs to do, and don't start the next run until the file it names has changed.

## 0.43.0 — 2026-10-06

- TASKS.md lists two items twice in slightly different words: the webhook tunnel restart (Aug 03 and Aug 04) and setting `WA_WABA_ID` (templates and Flows).
- Connectors linked in Symbiot (mail, Drive) don't reach agent runs, because `--allowedTools` lists only `Bash(...)` entries.

## 0.42.0 — 2026-10-06

- Changes approved without a task, in README.md, agents.mjs, headless.mjs, index.mjs, links.mjs, screens.mjs and 8 more.

## 0.41.7 — 2026-10-06

- Changes approved without a task, in core.mjs.

## 0.41.6 — 2026-10-05

- Don't start an agent run when `.env` and ANSWERS.md haven't changed since the last run that blocked on them.
- Connectors a user links in Symbiot (mail, Drive) never reach agent runs, because `--allowedTools` lists only `Bash(...)` entries.
- Tasks that were approved as merged or dropped (a duplicate task, say) reappear when TASKS.md is regenerated.
- Add `mcp__claude_ai_Google_Drive__search_files` (and a mail connector, if there is one) to `--allowedTools` when a task asks the agent to check your messages.

## 0.41.5 — 2026-10-05

- Map the whole page at once: one tall screenshot with every button, link and field on it, for a page that scrolls as a whole (not for Gmail, whose list scrolls inside the page)
- Make `symbiot app`'s Week tab button save to `weeks/` too, like the tray's "Write my week now" now does, so the two apps behave the same.
- `symbiot watch board`: the Dashboard's cards as JSON from a terminal, for an agent or a status bar
- Open the Dashboard first, instead of the Map, once you watch at least one page
- A "Seen" button on each Dashboard card that sets its count back to 0 without clearing what the other cards found
- Draft a reply on WhatsApp too: the agent types the reply into the chat's message box in Symbiot's hidden browser and leaves it unsent, the same Send guard as mail

## 0.41.4 — 2026-10-05

- Added Scroll down to Map page, so the part of a site below the window gets mapped too.

## 0.41.3 — 2026-10-05

- Added the Dashboard: one card each for your mail, WhatsApp and GitHub, with what's new on them.
- `symbiot watch draft <id>`: Draft a reply from a terminal too, for an email `symbiot watch new` lists, the same as the button
- Export a tiny `isAppRunningWeekly()` helper from the CLI, so the tray doesn't have to know about `/api/desktop` and the app token.
- Let `runWeekly()` in `desktop.mjs` skip its own notification (e.g. `runWeekly(produce, { notify: false })`), so symbiot-desktop can call it instead of copying the `weeks/` file format.
- Lint the page's own JavaScript too: `npm run lint` covers the modules, but the browser code inside ui.mjs is a string, so a name lost there is only caught when the smoke test happens to run that button
- An agent's suggestion is still cut at 300 characters (`parseQuestions` in agents.mjs), though a task now holds 1000, so a long idea added in one click arrives cut off.

## 0.41.2 — 2026-10-05

- `symbiot phone pair <address> <code>` for Termux, to pair from the command line without the app window
- Lint in CI: an ESLint `no-undef` / `no-unused-vars` pass over the modules would catch a name lost in a move like the module split
- Drafts, the second half of the assistant you asked for: a "Draft a reply" button on a new email under Watching that hands it to your coding agent, which opens it in Gmail through Screens, writes a reply and leaves it…

## 0.41.1 — 2026-10-05

- Lint in CI: an ESLint `no-undef` / `no-unused-vars` pass over the modules would catch a name lost in a move like this split (I ran one by hand here, outside the repo)
- Catch near-duplicate tasks, not just exact ones: #70, #72 and #81 each list the same task twice in slightly different words (a colon for a bracket, one clause more)

## 0.41.0 — 2026-10-05

- Let Watch notifications reach your phone when the computer finds something, through the Symbiot app on the phone
- Put what's new from Watch into Standup: "3 emails waiting on you", next to your commits
- Watch GitHub too: map github.com/notifications and click Watch, so new review requests and failed CI runs reach you the same way
- ## Next steps 1. **Add the `v*` tag-protection rule from #71.** #77 and #78 made publishing hands-off, so an unprotected tag namespace is now the weak point.
- Reconcile the README and CONTRIBUTING with what actually ships: Android, Watch, email, auto-merge, agent Q&A and tag protection.
- Continue the ui.mjs split (#50) by pulling the server routes and the scan code out of index.mjs into their own modules, so each piece can be tested on its own.
- Review the batches of 'symbiot: N approved tasks' and 'changes approved without a task' commits (#64–#83) for half-finished or overlapping features (email tracking, Watch, Screens, proot history).
- Add tests for the core paths that auto-publish on every merge now exercises: git scan and repo-set selection, the week/standup/todo prompts with a stubbed AI, and the tasks.json/TASKS.md round-trip with auto-archive.
- Let a suggestion name its target repo, so Symbiot app ideas from another project's run go to the symbiot project's tasks, not that project's

## 0.40.5 — 2026-10-05

- Fix Symbiot's `grantAgent()` (symbiot repo) so a rule already in `Bash(…)` form is kept as is and only bare commands get wrapped, so `Bash(npm install:*)` can't become `Bash(Bashnpm install:*:*)`
- Tag Symbiot's question options with 👤 You / 🤖 Agent so it's always clear who acts

## 0.40.4 — 2026-10-05

- Added Watch: Symbiot checks the pages you've mapped, like your inbox, and notifies you of what's new.

## 0.40.3 — 2026-10-05

- Read Claude Code's history inside proot distros too (`debian/root/.claude/projects`), so projects your agent worked on in Debian get their "agent" badge on the Map, as they do on a computer

## 0.40.2 — 2026-10-05

- Don't offer a "Done" answer for a step that needs a release that hasn't published yet.
- Approve shouldn't add to a PR that can't merge any more.
- Keep the hidden browser open between actions for a few minutes, so an agent can type into a field and then press a separate button on the same page.
- Add Gmail under Settings → Trusted sites as `mail.google.com` (or `google.com` for all of Google): "gmail" opens gmail.com, which sends you on to mail.google.com, so trusting `gmail.com` alone wouldn't cover your inbox
- Map page on gmail: click Sign in, sign in to Google once in the window that opens, close it, then Map page again to see your inbox mapped

## 0.40.1 — 2026-10-05

- Fixed an update opening a second copy of the app: it now restarts the one that's open.
- Release 0.39.0 after merging: on `main`, run `git pull && git tag v0.39.0 && git push origin --tags`.
- Tag releases automatically: a GitHub workflow that, when a merge to `main` changes `package.json`'s version, tags `v<version>` and publishes, so the manual tag step goes away.
- Split your three existing whole-desktop screenshots: open each in Screens and click "Split by display" (the one with the "Meta" region moves it onto eDP-1), then delete the whole ones.
- Added Map page: Symbiot opens a site in a hidden browser, takes its screenshot and marks its buttons, links and fields, with no clicking by hand.
- Save screenshots privately: split pieces, "each display" captures and loaded images are written readable by every user on the computer (0664), while the desktop's screenshot tool saves its own images private (0600).
- Added the Android app (APK), with Symbiot inside.
- Fixed the Android app so it installs and starts on a real phone.
- Attach the APK to each GitHub release from the publish workflow, so a phone can download the current one instead of copying it from this PC
- Try the Android app on your phone: copy `android/build/symbiot-0.39.1-aarch64.apk` (built from these changes) to it, install it, allow All files access, and note anything that doesn't work
- Fixed the Android app not finding your files and projects: it asks for All files access and reads your phone's storage.
- Try Symbiot in Termux on your phone (`pkg install nodejs git gh`, `npm install -g symbiot`, `symbiot app`) and note anything that doesn't work there
- Once the split screens look right in Screens, delete the backup of the three whole screenshots: `rm -r ~/.config/symbiot/screens-whole-backup`
- Pick a version bump when you approve this batch: it carries the phone fixes, and GitHub now has the signing key, so it would also be the first release with the APK attached.
- Pick a version bump when you approve this batch, so the phone fix reaches npm (and the first APK release).
- Keep the hidden browser open between actions for a few minutes, so an agent can type into a field and then press a separate button on the same page (today each press or type starts from the page's address again, so…

## 0.39.1 — 2026-10-02

- Changes approved without a task, in .github/workflows/publish.yml.

## 0.39.0 — 2026-10-02

- Added a capture for each display on its own, and Split by display for a screenshot of the whole desktop.
- Release 0.38.0 after merging: on `main`, run `git pull && git tag v0.38.0 && git push origin --tags`.
- Auto-bump the version on Approve: this batch shows a warning on the review card when `main` is past the last `v*` tag (and says which tag to push if the changes bump `package.json`).

## 0.38.0 — 2026-10-02

- Couldn't take a screenshot (tried cosmic-screenshot, grim).
- Bump the version in every approved PR that changes the app (or warn on Approve when `main` is ahead of the last `v*` tag), so merged features don't sit unreleased like these did.
- Screens, next slice: "Click here" on Windows (PowerShell `SetCursorPos` + `mouse_event`), so clicking works on all three platforms.
- Adding the same task twice makes a duplicate (this brief had both tasks listed twice).

## 0.37.0 — 2026-10-02

- Version bump only.

## 0.36.1 — 2026-10-02

- fix: QUESTIONS.md preamble list showed up as fake questions

## 0.36.0 — 2026-10-02

- agents: grant a blocked agent a tool/folder from Settings (no command surgery)

## 0.35.0 — 2026-10-02

- Let Approve ship uncommitted changes that have no ticked task behind them (for example "Approve changes without a task"), so work like the 0.34.0 preset change can't get stuck again.
- Give the Codex, Gemini and Aider presets the same "can run the tests" treatment.
- Give the "Orca IDE: run Claude in a tab" preset the same `--allowedTools` rules, so runs started that way can test their own work too.
- Run `npm test` before approving this batch.
- Move the README's Development, Releasing and Config sections into CONTRIBUTING.md to shorten the README further.
- Run `npm test` before approving this batch. test/app.mjs, the smoke and fixture additions, and the grouped preset chips in Settings were all written without being run.
- Make the Claude Code handoff preset allow running the repo's tests (`--allowedTools "Bash(npm test:*)"`), so unattended runs can check their own work instead of leaving it unrun.
- Run `npm test` locally before approving this batch.
- Consider splitting the large single-file app or embedded UI into a few modules, so changes stop breaking unrelated views.
- Don't start a handoff in a folder where an agent is already running (two identical runs started on this repo, 6 seconds apart, in an earlier round)
- Disable the Send to repos button until its handoffs have started, so a double click can't send twice
- Don't rewrite a repo's TASKS.md while an agent is still running there; hold the new tasks until it finishes, so a run doesn't see its task list change under it

## 0.34.0 — 2026-10-02

- Audit the command and feature surface (handoff presets, mail, folders, drift --ci) and either cut or clearly mark as experimental anything you don't use weekly.
- Stop the 'sync main to published X' commits by tagging releases from main only, so main and npm cannot diverge.
- Added ideas and options from every agent, not only Claude: they show in the Agents tab, ready to add as tasks.
- Added Email (experimental): Week and Standup can include the mail you sent, read from your desktop mail app's files, with no API or password.
- Add a few fixture-based tests for the risky stateful flows: review→approve→ship (including the .symbiot gitignore case), single-instance reuse, and mail ingestion.
- Add smoke tests that catch the regressions you have already hit: the installed bin actually executes, embedded app JS parses, every app endpoint answers with the right method, and the update check does not loop.

## 0.33.0 — 2026-10-02

- Agent questions/ideas: the handoff brief tells any agent to write decisions it needs + ideas to .symbiot/QUESTIONS.md; the Agents tab shows up to 5 questions with options + answer boxes and a '+ task' per idea.
- Email without an API (mail.mjs): reads a desktop mail app's Sent folder (Thunderbird/Apple Mail/Evolution/KMail/Maildir) or an exported .mbox — HEADERS ONLY (date/to/subject), Sent only, OFF by default (Settings →…
- Correctly did NOT do the ui/ split (couldn't verify without running tests).

## 0.32.0 — 2026-10-01

- Version bump only.

## 0.31.0 — 2026-10-01

- Changes approved without a task, in README.md, index.mjs, test/smoke.mjs, ui.mjs.

## 0.30.0 — 2026-10-01

- Changes approved without a task, in index.mjs, ui.mjs.

## 0.29.0 — 2026-10-01

- folders: Overview & suggestions

## 0.28.4 — 2026-10-01

- fix: add-task needs a repo + visibility

## 0.28.3 — 2026-10-01

- fix: Approve/ship 'git add failed: .symbiot ignored'

## 0.28.2 — 2026-10-01

- fix: in-app update loop

## 0.28.1 — 2026-10-01

- refactor: split app UI into ui.mjs

## 0.28.0 — 2026-10-01

- Changes approved without a task, in .github/workflows/publish.yml, test/fixtures.mjs.

## 0.27.2 — 2026-10-01

- Version bump only.

## 0.27.1 — 2026-10-01

- fix: Map AI review summary disappeared

## 0.27.0 — 2026-10-01

- Review loop: pendingReview/approveRepo/sendBack/shipChanges — after an agent runs, its ticked tasks land in a Review list showing the working diff; Approve branches+commits+pushes+opens a PR (gh), Send back reopens the…
- agentChanges(): the Agents tab shows 'What it did · N files · +x/-y' + commits, excluding .symbiot/.
- semverGt(): update bar only shows when npm is strictly newer (fixes a false 'update' when a local build runs ahead of npm).
- New test/install.mjs (bin-symlink + npm-pack install); fixtures+smoke expanded. gitignore .symbiot/ scratch.

## 0.26.0 — 2026-10-01

- orca handoff: wait for graph-ready before terminal create

## 0.25.0 — 2026-10-01

- No version anywhere in the UI. Added a version badge next to the brand (fed by /api/ping's version field).
- The server cached npm's 'latest' at startup and only re-checked every 10 min, so a version published after launch stayed invisible until then.

## 0.24.0 — 2026-10-01

- Both Orca presets now lead with '<orca> open; ' (full orca-ide path, never bare 'orca' — that's @blade-ai/orca, a different tool on PATH).
- migrateOrcaCmd(): a command saved BEFORE this (no open step) is patched in place on next use — inserts '<orca> open; ' before the first 'repo add', idempotent, non-orca commands untouched.

## 0.23.0 — 2026-10-01

- Stable URL: the app binds a fixed port (7391, SYMBIOT_PORT/appPort to override; random fallback if busy) and a persisted token, so the URL survives a restart.
- Heartbeat: the page polls /api/ping every 4s.
- /api/ping reports {version, started, latest}; a background check polls npm every 10min for the newest symbiot.
- Update bar: when a newer version is on npm, a banner offers 'Update & restart'.

## 0.22.0 — 2026-10-01

- hasCmd(): command -v on posix, 'where' on Windows.
- Orca IDE found across OSes: known Linux/mac/Windows paths + a bounded, cached find fallback (so a Mac picks it up).
- Orca preset no longer hardcodes Claude: adds 'Orca — open repo (use your Orca agent)' (generic, for GPT etc.) alongside 'run Claude in a tab'.
- macOS editors detected as .app bundles -> 'open -a "App" {dir}' when the CLI isn't on PATH.
- More agent CLIs: codex (OpenAI --full-auto), gemini, plus claude/aider/ cursor-agent.

## 0.21.0 — 2026-10-01

- week/standup/todo use the Map's repo set

## 0.20.0 — 2026-10-01

- map: non-git project folders

## 0.19.0 — 2026-10-01

- scan: configurable folders, inside or outside home

## 0.18.0 — 2026-10-01

- handoff: make-changes preset + wider repo scan

## 0.17.0 — 2026-10-01

- Filter the Tasks list by Type and Repo (clickable chips); Send to repos respects the active filter, so filtering IS selecting what to send.
- Auto-archive: a Sync (runs on Tasks-tab open) reads each repo's .symbiot/TASKS.md, marks done any task the AGENT checked off (- [x]), then archives every done task — completed work clears itself out.
- Clarify the left checkbox (= mark done/auto-archive, NOT send) with a note + tooltip, since it was mistaken for a send-selector.
- Ollama: a model that isn't pulled now returns a clear 'run setup-local --model X' message instead of a cryptic error.

## 0.16.0 — 2026-10-01

- one-command local-model setup, OS-aware

## 0.15.0 — 2026-10-01

- map: scan agents + AI into the initial picture

## 0.14.1 — 2026-10-01

- handoff: Orca IDE preset

## 0.14.0 — 2026-09-30

- agents: live activity view — watch the handoff work

## 0.13.0 — 2026-09-30

- handoff: generic settings-based agent command

## 0.12.0 — 2026-09-30

- Batch: tasks were a flat, mixed pile of near-identical items.
- Open in IDE: writing the file still left you to open it.

## 0.11.0 — 2026-09-30

- review: restraint verdict — gauge against over-engineering

## 0.10.3 — 2026-09-30

- app: suppress Chrome first-run ToS prompt

## 0.10.2 — 2026-09-30

- fix: Send to repos GET/POST mismatch + endpoint smoke test

## 0.10.1 — 2026-09-30

- push: fast + clear feedback

## 0.10.0 — 2026-09-30

- push tasks to the coding agent

## 0.9.4 — 2026-09-30

- fix: app UI dead since 0.6.4 — embedded JS syntax error

## 0.9.3 — 2026-09-30

- fix: installed CLI ran nothing (bin symlink guard)

## 0.9.2 — 2026-09-30

- drift --ci: quote GitHub's exact not-running reason

## 0.9.1 — 2026-09-30

- Off-default PR merges: for each, diff its head vs merge-base and check whether its ADDED files exist on the default branch.
- CI (--ci): deterministic not-running signal — conclusion=failure AND every job has 0 steps => 'CI is NOT running (billing/spending-limit), not failing tests'; otherwise a real failure.
- Staleness loud: show FETCH_HEAD age; tag behind/upstream lines '(as of Nd ago)' when >1 day.
- F7 fixture now asserts the never-landed signal.

## 0.9.0 — 2026-09-30

- drift report: what's out of sync/at risk across repos

## 0.8.1 — 2026-09-30

- test: accuracy regression fixtures

## 0.8.0 — 2026-09-30

- Identity: match ALL of your author identities (per-repo + global email, GitHub noreply login, matching name), fallback to everyone if <10% of an active repo matches.
- Stale checkout: detect when the working tree equals an ancestor of HEAD (or is mostly deletions) and report 'STALE, not new work' instead of 'N uncommitted' — and never advise committing it (would revert history).
- Worktrees: group by git-common-dir, review only the freshest checkout.
- README: send its last-changed date + commits-ago; tell the model recent commits beat the README.
- Repo shape: send a folder tree with counts + manifests + docs, not the first 60 filenames alphabetically.
- House rules: read CLAUDE.md/AGENTS.md/CONTRIBUTING.md + ~/.config/symbiot/ rules.md as 'conventions, do not advise against' (kills the .env advice).
- Footer on every report: version, path, branch, commits matched vs total, README age, working-tree state — show what was read.
- Privacy wording in README corrected to what's actually sent.

## 0.7.1 — 2026-09-30

- fix: map scan hang

## 0.7.0 — 2026-09-30

- hardware-based model recommendations

## 0.6.4 — 2026-09-30

- map: tick ideas into a persistent Tasks list

## 0.6.3 — 2026-09-30

- map: AI repo review under the graph

## 0.6.2 — 2026-09-30

- Drag a node to reposition it (pointerdown on node = move; on empty = pan).
- Bottom summary bar: hover shows a node's facts (repo path, branch, last commit, file count, languages, tools); click still opens the detail panel.
- Prove it's the user's machine: /api/map stats now include the scanned base path and total file count; each repo node carries branch, last-commit date, file count and full path.

## 0.6.1 — 2026-09-30

- map: fix node click

## 0.6.0 — 2026-09-30

- map: interactive graph + per-repo suggestions

## 0.5.0 — 2026-09-30

- app: Map view — local node graph of your work

## 0.4.1 — 2026-09-30

- app: cross-platform chrome-less window

## 0.4.0 — 2026-09-30

- symbiot app: visual UI in a chrome-less browser window

## 0.3.0 — 2026-09-30

- symbiot login is now a provider picker (1-4) or --provider <name>.
- Providers: anthropic (SDK), openai / gemini / ollama via fetch — no new deps.
- Per-provider default models; SYMBIOT_MODEL overrides any of them.
- Auto-detect env keys in order: ANTHROPIC_* -> OPENAI_API_KEY -> GEMINI/GOOGLE.
- Config gains { provider, <provider>: { apiKey, model } }; legacy { apiKey } still resolves as Claude (backward compatible).
- Each provider validated against its own endpoint at login; local Ollama needs no key and keeps all data on the machine. whoami shows provider + model.

## 0.2.0 — 2026-09-30

- symbiot login: paste a key once, validated against the API, saved to ~/.config/symbiot/config.json (0600).
- Auto-detect credentials: ANTHROPIC_API_KEY / ANTHROPIC_AUTH_TOKEN env, saved login, or an 'ant auth login' profile. symbiot whoami shows which.
- Replace the dead 'ant auth login' hint with a real setup path.
- Default model -> claude-opus-5-5 (newer, cheaper); effort:low for this summary workload; SYMBIOT_MODEL documented with a cheaper option.

## 0.1.1 — 2026-09-30

- Version bump only.

## 0.1.0 — 2026-09-30

- symbiot — your week, written from your real work
