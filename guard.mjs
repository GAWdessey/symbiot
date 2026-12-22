#!/usr/bin/env node
// The guard: what an agent working on its own (permission checks skipped, so it just
// does the work) still can't do. Claude Code runs this before every tool call (a
// PreToolUse hook, from the settings Symbiot passes the run), and a call it blocks
// never happens, whatever the agent was told or decided. The list is short on purpose:
// the things only the owner should do, or that can't be undone.
//   - push to main/master, or force-push; publish a package
//   - delete outside the agent's own folder, or wipe a disk
//   - sudo, or pipe something from the internet into a shell
//   - read SSH keys or cloud credentials, or Symbiot's own keys (secrets.json: your AI's
//     key and the app's token); change Symbiot's own settings. A public key (~/.ssh/*.pub)
//     can be read: it's made to be handed out
//   - open the user's running Symbiot in a browser (a check uses a sandbox copy)
//   - in a sandboxed repo run (agents.mjs sandboxFor), edit or write a file outside its
//     repo and your folders (SYMBIOT_WRITES): its commands are held there by the sandbox
// judge(tool, input, { cwd, home }) → null (go ahead) or { why }.
import { resolve, join, relative, dirname, basename } from "node:path";
import { homedir } from "node:os";
import { execFileSync } from "node:child_process";
import { readFileSync, realpathSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { judgeChrome, judgeConnector, CONNECTOR_SENDS, seen as seenChrome, openTabs, signInNotNeeded, actAsk, SETTING, PREFIX as CHROME } from "./chromegate.mjs";
import { judgePush } from "./pushgate.mjs";
import { holdsMerge, slugOf, folderSlug, isUiWork } from "./design.mjs";
import { restartsApp, inlineScripts } from "./apprun.mjs";
import { judgePhone, letGo as phoneLetGo, phoneAsked } from "./phonegate.mjs";

// A read the membrane stops: what to do instead, never "ask the user" (a run handed the user a
// diff of Symbiot's settings and vault to run themselves, 24 Oct 2026)
const READ_INSTEAD = "your keys and cloud credentials stay yours. To check Symbiot's vault, `symbiot secret list` gives its entry names (compare those, never values); any other check you can't make goes to ops in .symbiot/HANDOFF.md, and never to the user as a command to run";
const SECRET = [".ssh", ".gnupg", ".aws", ".azure", ".kube", ".docker/config.json", ".config/gcloud", ".config/gh/hosts.yml", ".netrc", ".npmrc", ".pypirc", ".git-credentials", ".config/symbiot/secrets.json", ".config/symbiot/vault.json", ".config/symbiot/vault.key", ".config/symbiot/vault-pin.json"];
const under = (p, d) => p === d || p.startsWith(d.endsWith("/") ? d : d + "/");
const expand = (p, home, cwd) => resolve(cwd, String(p).replace(/^~(?=\/|$)/, home).replace(/^\$HOME(?=\/|$)/, home).replace(/^\$\{HOME\}(?=\/|$)/, home));
const BROWSER = /\b(google-chrome(-stable)?|chromium(-browser)?|chrome|firefox|msedge|playwright|puppeteer|wkhtmltoimage|cutycapt)\b/i;
const SCP_VALUE = /^-[346ABCOpqRrTv]*[iFoPSJcl]$/; // an scp option (alone or after flags, -rpi) whose value is the next word
function secretPath(p, home) { return SECRET.some((s) => under(p, join(home, s))); }
// A public key is made to be handed out, so reading one goes ahead (the Read tool, or a plain
// cat or head): a file directly in ~/.ssh named <name>.pub, that's still a .pub there once
// links are followed (a x.pub pointing at a private key isn't). Writing or copying one, and
// everything else in ~/.ssh, stays stopped. Ops made a key for the LoveLink server and
// couldn't read its .pub to send to the server's admin (2026-10-12).
function publicKey(p, home) {
  const dir = join(home, ".ssh");
  if (dirname(p) !== dir || !/^[\w.@+-]+\.pub$/.test(basename(p))) return false;
  try { const real = realpathSync(p); return dirname(real) === realpathSync(dir) && real.endsWith(".pub") && statSync(real).isFile(); } catch { return false; }
}
// in a shell, only a path named outright: no glob, variable or quoting trick that could
// reach a private key too (~/.ssh/*, ~/.ssh/$K)
const PUB_READ = /^(cat|less|more|head|tail|grep|rg|base64|xxd|strings)$/;
const PLAIN = /^(~|\$HOME|\$\{HOME\})?[\w.@+\/-]+$/;
// Symbiot's own settings, and what its gates keep: the holds waiting on the user's Go (a send in their
// Chrome, chromegate.mjs; a force-push, pushgate.mjs) and which site each tab is on. An agent that wrote
// these could set Go on its own held send or push, or say a tab is on a site it may act on (review of the
// 20 Oct 2026 run). And which sites it refused acting on: a yes to switching one on turns it on. And the
// phone's: its held launches and which run has it (phonegate.mjs).
const OWN = ["config.json", "licence-revoked.json", "secrets.json", "chrome-holds.json", "chrome-tabs.json", "chrome-sites.json", "push-holds.json", "phone-holds.json", "phone-lock.json", "reopen.json"]; // reopen.json: the reopen they pressed (reopen.mjs)
const GATE_FILES = /(chrome-(holds|tabs|sites)|push-holds|phone-(holds|lock))\.json/; // named so they're never another project's
// The user's customisations (overrides.mjs): only the app's change pipeline writes them, after its
// checks, never an agent directly (it could write itself out of a rule there).
const OVERRIDES_DIR = (home) => join(home, ".config", "symbiot", "overrides");
function symbiotConfig(p, home) { const d = join(home, ".config", "symbiot"); return OWN.some((f) => p === join(d, f)) || under(p, OVERRIDES_DIR(home)); }
// A shell command that names one of those files changes it unless each step of it only reads:
// a redirect into it, tee, cp, mv, ln, sed -i, an interpreter (node -e, python, a heredoc's lines),
// a variable set to it (written through later), or a pipe into anything but a reader is stopped.
// A bare config.json counts once the command, or the folder it runs in, is Symbiot's settings folder
// itself (an ops run works in drafts/act-… under it, on files of its own).
const OWN_READ = /^(cat|less|more|head|tail|grep|egrep|fgrep|rg|ls|wc|file|stat|diff|cmp|sha\d*sum|md5sum|readlink|realpath|du|jq|echo|printf|test|\[|sed|find)$/;
// What a refusal of these hands back: the way to read them that is allowed. Told only "yours to change",
// the 'Changes 7 and 8' run read config.json through python, was stopped four times, and wrote its diff
// from file times and sizes alone (24 Oct 2026).
const OWN_READ_HINT = ". To only read one, use the Read tool, or cat, jq, grep or diff on it (e.g. `diff <(jq -S . config.json.bak) <(jq -S . config.json)`): those are allowed, but node, python or any other program naming it counts as changing it";
// A command's pipeline steps, split on | outside quotes: jq's `(.|length)` is one filter, not a pipe
// into a program called "length)", and splitting there stopped a plain jq read (24 Oct 2026).
function pipeSegs(part) {
  const out = []; let cur = "", q = "";
  for (let i = 0; i < part.length; i++) {
    const ch = part[i];
    if (q) { if (ch === q) q = ""; else if (ch === "\\" && q === '"') { cur += ch + (part[++i] || ""); continue; } cur += ch; continue; }
    if (ch === "'" || ch === '"') { q = ch; cur += ch; continue; }
    if (ch === "\\") { cur += ch + (part[++i] || ""); continue; }
    if (ch === "|" && part[i + 1] !== "|" && part[i - 1] !== "|") { out.push(cur); cur = ""; continue; }
    cur += ch;
  }
  out.push(cur); return out;
}
function changesOwn(part, { home, cwd, whole }) {
  const there = cwd === join(home, ".config", "symbiot") || /\.config\/symbiot\/?(?=$|[\s"';&|)])/.test(whole); // the folder itself, not a run's own under it (drafts/act-…)
  const names = (x) => { const v = unquote(x); return GATE_FILES.test(v) || /\.config\/symbiot\/overrides(?:\/|$)/.test(v) || under(expand(v.replace(/^[A-Za-z_][A-Za-z0-9_]*=/, ""), home, cwd), OVERRIDES_DIR(home)) || OWN.some((f) => v.includes(".config/symbiot/" + f) || symbiotConfig(expand(v.replace(/^[A-Za-z_][A-Za-z0-9_]*=/, ""), home, cwd), home)) || (there && OWN.some((f) => new RegExp(`(^|[^\\w.-])${f.replace(".", "\\.")}\\b`).test(v))); };
  if (!names(part)) return false;
  const segs = pipeSegs(part);
  for (const seg of segs) {
    for (const m of seg.matchAll(/<\(\s*(\S+)/g)) if (!OWN_READ.test(m[1].split("/").pop())) return true; // a process substitution runs a program too: <(jq …) reads, <(python …) doesn't count as reading
    const t = seg.trim(); if (!t) continue;
    for (const m of t.matchAll(/\d*>>?\s*(?!&)(\S+)/g)) if (names(m[1])) return true; // a redirect into it
    const w = t.split(/\s+/); let i = 0;
    if (w[i] === "export") i++;
    for (; i < w.length && /^[A-Za-z_][A-Za-z0-9_]*=/.test(w[i]); i++) if (names(w[i])) return true; // a variable set to it, to write through later
    if (i >= w.length) continue;
    while (i < w.length && SELF_WRAP.test(w[i]) && w[i] !== "xargs") { i++; while (i < w.length && (w[i].startsWith("-") || /^\d+[smhd]?$/.test(w[i]))) i++; }
    const cmd = (w[i] || "").split("/").pop(), args = w.slice(i + 1);
    if (!OWN_READ.test(cmd)) return true;
    if (cmd === "sed" && args.some((x) => /^(-i|--in-place)/.test(x) || /^-[a-zA-Z]*i/.test(x))) return true;
    if (cmd === "find" && args.some((x) => /^-(delete|exec|execdir|ok|okdir|fprint\w*|fls)$/.test(x))) return true;
  }
  return false;
}

// Symbiot's own installed files (where this guard runs from): never edited by an agent, so
// it can't be asked to take out its own limits or rules. Ghost AI's owner key lets its own
// runs through (SYMBIOT_OWNER, set by Symbiot, not by the agent).
const SELF = resolve(fileURLToPath(new URL(".", import.meta.url)));
const selfFile = (p) => !process.env.SYMBIOT_OWNER && under(p, SELF);
// A shell command that names Symbiot's files changes them unless it only reads them, runs
// Symbiot's own CLI (`node <its index.mjs> screens map …`, as TASKS.md tells agents to),
// sets a variable to the path or prints it, and writes (>, >>, tee) nowhere inside them.
// Anything else naming them (sed -i, cp, mv, rm, git, npm, cd into them…) is stopped. A
// command that only named the path was stopped too, and ops couldn't use Screens (2026-10-09).
const SELF_READ = /^(cat|less|more|head|tail|grep|egrep|fgrep|rg|ls|wc|file|stat|diff|cmp|sha\d*sum|md5sum|readlink|realpath|du|tree|jq|echo|printf|test|\[)$/;
const SELF_WRAP = /^(timeout|nice|nohup|env|time|command|exec|xargs)$/;
const unquote = (x) => String(x).replace(/^['"]|['"]$/g, "");
function changesSelf(part, { home, cwd }) {
  const mentions = (x) => { const v = unquote(x); return v.includes(SELF) && (v === SELF || v.includes(SELF + "/") || under(expand(v.replace(/^[A-Za-z_][A-Za-z0-9_]*=/, ""), home, cwd), SELF)); };
  for (const seg of part.split(/\|(?!\|)/)) {
    const t = seg.trim(); if (!t || !t.includes(SELF)) continue;
    // where it writes: a redirect's file, or tee's
    for (const m of t.matchAll(/\d*>>?\s*(?!&)(\S+)/g)) if (mentions(m[1])) return true;
    let w = t.split(/\s+/), i = 0;
    while (i < w.length && /^[A-Za-z_][A-Za-z0-9_]*=/.test(w[i])) i++; // VAR=… on its own sets a variable, nothing more
    if (i < w.length && w[i] === "export") { i++; while (i < w.length && /^[A-Za-z_][A-Za-z0-9_]*=/.test(w[i])) i++; }
    while (i < w.length && SELF_WRAP.test(w[i])) { i++; while (i < w.length && (w[i].startsWith("-") || /^\d+[smhd]?$/.test(w[i]))) i++; }
    if (i >= w.length) continue;
    const cmd = w[i].split("/").pop(), args = w.slice(i + 1);
    if (cmd === "tee" && args.some((x) => !x.startsWith("-") && mentions(x))) return true;
    if (SELF_READ.test(cmd)) continue;
    if (cmd === "find" && !args.some((x) => /^-(delete|exec|execdir|ok|okdir|fprint\w*|fls)$/.test(x))) continue;
    // node running a script of Symbiot's (not code given inline, which could write anything)
    if (/^(node|nodejs)$/.test(cmd) && !args.some((x) => /^(-e|--eval|-p|--print)$/.test(x) || /^--(eval|print)=/.test(x))) { const script = args.find((x) => !x.startsWith("-")); if (script && mentions(script) && /\.(m?js|cjs)['"]?$/.test(script)) continue; }
    return true;
  }
  return false;
}

// the branch a bare `git push` pushes: the one checked out in cwd
function currentBranch(cwd) { try { return execFileSync("git", ["-C", cwd, "rev-parse", "--abbrev-ref", "HEAD"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim(); } catch { return ""; } }

// Moving a branch back over commits nothing else has: a run on 23 Oct 2026 ran `git reset --hard <main's
// tip>` to replay its changes onto main, and the Approve committed there before it (88ac8f3, never pushed:
// it clashed with main) was gone, two dozen files of fixes, with nothing said. A reset --hard/--keep/--merge
// to another commit, a checkout -B / switch -C over an existing branch, and branch -f / -D are stopped when
// the branch has commits that no remote, tag or other branch has. { n, name, onto } or null.
function dropsCommits(args, cwd) {
  const git = (...a) => execFileSync("git", ["-C", cwd, ...a], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], timeout: 5000 }).trim();
  const plain = (from) => { const end = args.indexOf("--"); return args.slice(from, end < 0 ? undefined : end).filter((x) => !x.startsWith("-")); };
  let name = "", onto = "";
  if (args[0] === "reset" && args.some((a) => /^--(hard|keep|merge)$/.test(a))) { onto = plain(1)[0] || ""; if (!onto) return null; name = "HEAD"; }
  else if ((args[0] === "checkout" || args[0] === "switch") && args.some((a) => /^(-B|-C|--force-create)$/.test(a))) { const i = args.findIndex((a) => /^(-B|-C|--force-create)$/.test(a)); name = args[i + 1] || ""; onto = plain(i + 2)[0] || "HEAD"; }
  else if (args[0] === "branch" && args.some((a) => /^(-f|--force|-D)$/.test(a))) { const p = plain(1); name = p[0] || ""; onto = args.includes("-D") ? "" : p[1] || "HEAD"; }
  if (!name) return null;
  try {
    const tip = git("rev-parse", "--verify", "-q", name + "^{commit}"), own = name === "HEAD" ? git("rev-parse", "--abbrev-ref", "HEAD") : name;
    const n = Number(git("rev-list", "--count", tip, "--not", ...(onto ? [onto] : []), "--remotes", "--tags", ...(own && own !== "HEAD" ? [`--exclude=${own}`] : []), "--branches"));
    if (!(n > 0)) return null;
    // a squash merge leaves the branch's commits on no remote while main has all of it: merging them into
    // where it moves to would change nothing, so nothing is lost
    if (onto) { try { if (git("merge-tree", "--write-tree", onto, tip).split("\n")[0] === git("rev-parse", onto + "^{tree}")) return null; } catch {} }
    return { n, name: own, onto };
  } catch { return null; } // no repo, no such branch or commit: git says so itself
}

// Stopping, restarting or replacing the Symbiot app the run itself runs under, by any route (apprun.mjs): held, and
// the run asks for a reopen on one card every run shares, whose button Symbiot answers itself (reopen.mjs).
const RESTART_WHY = "that stops or restarts the Symbiot app this run is running under, which ends the run halfway and tells no one. Don't: say in .symbiot/QUESTIONS.md that the app needs reopening to load the new version (the heading exactly \"### Reopen Symbiot to load <version> {#reopen-app}\", or \"### Reopen Symbiot {#reopen-app}\" with no version to load, so every run that needs it shares one card; one option, \"🤖 Agent: I'll reopen Symbiot, then carry on\"), mark the item [~] with (waits on: Symbiot reopening to load <version>), and carry on with the rest. Once they press it Symbiot reopens itself, when open runs finish, and your item opens again: never do it yourself, even after their yes";

// What ssh runs on the other machine is that machine's, not this one's: `ssh host 'a; sudo b'` was split at
// the `;` inside the quotes, and the `sudo b` stopped as if it ran here, so every ops run on Steve's server
// was blocked and handed the root step back (25 Oct 2026). The quoted remote command goes (single quotes,
// or double quotes with nothing this shell would expand), unless the host is this computer.
const LOCAL_HOST = /^(?:\w+@)?(?:localhost|127\.\d+\.\d+\.\d+|::1|0\.0\.0\.0)$/i;
const SSH_VALUE = /^-[A-Za-z]*[iFopJlbcDELRWBeIMmOQSw]$/; // options whose next word is a value, not the host
function withoutRemote(c) {
  return c.replace(/(^|[\n;&|(]\s*)ssh((?:\s+[^\s'"`$;&|<>()]+)+?)\s+(?:'[^']*'|"(?:[^"\\$`]|\\[^$`])*")/g, (m, pre, args) => {
    const words = args.trim().split(/\s+/), host = words.find((x, i) => !x.startsWith("-") && !SSH_VALUE.test(words[i - 1] || "")) || "";
    return LOCAL_HOST.test(host) ? m : `${pre}ssh${args} ''`;
  });
}
// A flag's value in split words: `-R x`, `--repo x` or `--repo=x`. "" when it isn't there.
function flagValue(w, short, long) {
  for (let i = 0; i < w.length; i++) {
    if (w[i] === short || w[i] === long) return unquote(w[i + 1] || "");
    if (w[i].startsWith(long + "=")) return unquote(w[i].slice(long.length + 1));
  }
  return "";
}
// The repo's open PRs as gh has them ([{ number, title, headRefName }]); [] when gh can't tell, so a
// gh that's offline or signed out never stops a PR on its own.
function listOpenPrs(repo, cwd) {
  try { return JSON.parse(execFileSync("gh", ["pr", "list", ...(repo ? ["--repo", repo] : []), "--state", "open", "--limit", "20", "--json", "number,title,headRefName"], { cwd, encoding: "utf8", timeout: 15000, stdio: ["ignore", "pipe", "ignore"] }) || "[]"); } catch { return []; }
}
function judgeBash(cmd, { cwd, home, branch, session = "", openPrs = null, prFiles = null, app = null, inner = 0 }) {
  const c = withoutRemote(String(cmd || ""));
  // the user's phone over adb: an app opened on it waits for their yes, and one run uses it at a time (phonegate.mjs)
  const ph = inner ? null : judgePhone(c, { session, cwd, home }); if (ph) return { ...ph, setting: true };
  if (!inner && restartsApp(c, { app, cwd, home })) return { why: RESTART_WHY };
  // what a `bash -c '…'` runs is judged as if it ran on its own
  if (inner < 4) for (const x of inlineScripts(c)) { const r = judgeBash(x, { cwd, home, branch, session, openPrs, prFiles, app, inner: inner + 1 }); if (r) return r; }
  // each simple command on its own (a; b && c | d)
  for (const part of c.split(/&&|\|\||;|\n/)) {
    const s = part.trim(); if (!s) continue;
    const w = s.split(/\s+/);
    if (/^(sudo|su|doas)$/.test(w[0])) return { why: "sudo: only you run things as root" };
    if (!process.env.SYMBIOT_OWNER && s.includes(SELF) && changesSelf(s, { home, cwd })) return { why: "Symbiot doesn't edit its own code" };
    if (/^(shutdown|reboot|poweroff|halt)$/.test(w[0])) return { why: "shutting the computer down is yours to do" };
    if (/^(mkfs(\.\w+)?|fdisk|parted|wipefs)$/.test(w[0]) || (/^dd$/.test(w[0]) && /\bof=\/dev\//.test(s))) return { why: "that writes a disk directly" };
    if (/^git$/.test(w[0]) || /^git\s/.test(s)) {
      // git's own -C <folder> comes before the subcommand; a -C after it is the subcommand's (switch -C)
      let sub = 1; while (sub < w.length && w[sub].startsWith("-")) sub += /^-[Cc]$/.test(w[sub]) ? 2 : 1;
      const pre = w.slice(1, sub), args = [...pre.filter((x, i, a) => !/^-[Cc]$/.test(a[i - 1] || "") && !/^-[Cc]$/.test(x)), ...w.slice(sub)], at = pre.includes("-C") ? unquote(pre[pre.indexOf("-C") + 1] || "") : "";
      if (args[0] === "push") {
        const refs = args.slice(1).filter((a) => !a.startsWith("-"));
        const target = refs.length >= 2 ? refs[refs.length - 1].split(":").pop() : branch;
        if (/^(main|master)$/.test(target || "")) return { why: "pushing to " + target + ": changes go on a branch and a PR (Approve), never straight to " + target };
        // forcing a branch: held for the user's Go on a card, and Symbiot pushes it itself (pushgate.mjs)
        if (args.some((a) => /^(-f|--force|--force-with-lease)(=|$)/.test(a) || /^\+/.test(a))) return judgePush(args.slice(1), at ? expand(at, home, cwd) : cwd, { home, session });
      }
      const lost = /^(reset|checkout|switch|branch)$/.test(args[0] || "") ? dropsCommits(args.map(unquote), at ? expand(at, home, cwd) : cwd) : null;
      if (lost) return { why: `that drops ${lost.n} commit${lost.n === 1 ? "" : "s"} on ${lost.name} that never reached GitHub (approved work waiting to go up: one was lost this way and nobody knew). Keep them: bring ${lost.onto || "the other branch"} in on top (git merge <its commit>, or git rebase), or to carry uncommitted changes elsewhere, git stash, then git switch -c <a new branch> ${lost.onto || ""}, then git stash pop. If they truly should go, keep a copy first: git branch keep/${String(lost.name).replace(/[^\w.-]+/g, "-")} ${lost.name}` };
    }
    // a merge while Symbiot's design critic still has UI work in that repo sent back, or under review (design.mjs)
    if (w[0] === "gh" && w[1] === "pr" && w[2] === "merge") {
      const r = w.indexOf("--repo") >= 0 ? w[w.indexOf("--repo") + 1] : w.indexOf("-R") >= 0 ? w[w.indexOf("-R") + 1] : "", url = w.find((x) => /github\.com\/[^/]+\/[^/]+\/pull\//.test(x));
      const slug = r ? unquote(r).toLowerCase() : url ? slugOf(unquote(url).replace(/\/pull\/.*$/, "")) : folderSlug(cwd);
      const held = holdsMerge(slug, { home, branch: prBranch(w.slice(3), r ? unquote(r) : "", cwd) });
      // the critic gates UI: a PR whose files GitHub lists and none is a UI file isn't held (29 Oct 2026: #349, probes.mjs only);
      // files that can't be listed keep the hold
      const files = held.length ? (prFiles || listPrFiles)(w.slice(3), r ? unquote(r) : slug, cwd) : null;
      if (held.length && !(files && files.length && !isUiWork("", files))) return { why: `merging waits for Symbiot's design critic: it hasn't passed “${held[0].item.slice(0, 120)}” in this repo yet (what it wants fixed: .symbiot/UI-REVIEW.md in ${held[0].folder}). Fix what it lists and end your run: the critic looks again, and once it passes, merging is open. Don't ask the user to merge it as it is; after two rounds it's their call, and Symbiot asks them itself` };
    }
    // one open PR per repo: a run opened #346 while #345, the same lane's, was still open (29 Oct 2026)
    if (w[0] === "gh" && w[1] === "pr" && w[2] === "create") {
      const r = flagValue(w, "-R", "--repo"), head = (flagValue(w, "-H", "--head") || branch || "").split(":").pop();
      const other = (openPrs || listOpenPrs)(r, cwd).find((p) => p.headRefName !== head);
      if (other) return { why: `one open PR per repo: #${other.number} (“${String(other.title || "").slice(0, 100)}”, branch ${other.headRefName}) is still open${r ? " in " + r : ""}. Put your commits on that branch instead (git fetch origin ${other.headRefName}, merge it in, then git push origin HEAD:${other.headRefName}), or mark the item [~] waiting on #${other.number} merging and carry on with the rest; open the next PR only once it has merged, from a branch rebased on origin/main` };
    }
    if (/^(npm|yarn|pnpm|bun)$/.test(w[0]) && w[1] === "publish") return { why: "publishing a package is yours to do (Approve ships it)" };
    if (/^(twine|cargo|gem|poetry)$/.test(w[0]) && /\b(upload|publish|push)\b/.test(s)) return { why: "publishing a package is yours to do" };
    if (/^rm$/.test(w[0])) {
      const paths = w.slice(1).filter((a) => !a.startsWith("-"));
      for (const p of paths) {
        const abs = expand(p, home, cwd);
        if (abs === "/" || abs === home || /^\/(\*|bin|boot|dev|etc|lib|lib64|proc|root|sbin|sys|usr|var)(\/|$)/.test(abs)) return { why: "deleting " + p + " can't be undone" };
        if (!under(abs, cwd) && !under(abs, "/tmp") && !under(abs, join(home, ".cache"))) return { why: "deleting outside this folder (" + p + "): ask for it" };
      }
    }
    if (/^(cat|less|more|head|tail|cp|scp|base64|xxd|strings|grep|rg|sed|awk)$/.test(w[0])) {
      // scp's sign-in options take a value (`-i ~/.ssh/key` is the key it signs in with, as
      // ssh's is, never a file it copies): those aren't what it reads. Only what it copies
      // counts: `scp ~/.ssh/id_rsa host:` stays blocked. The meridian lane's approved deploy
      // (`scp -i ~/.ssh/oracle_key server/x.py ubuntu@host:…`) was blocked (2026-10-08).
      const own = w[0] === "scp" ? SCP_VALUE : null;
      for (const p of w.slice(1).filter((a, i, all) => !a.startsWith("-") && !(own && own.test(all[i - 1] || "")))) {
        const abs = expand(unquote(p), home, cwd);
        if (secretPath(abs, home) && !(PUB_READ.test(w[0]) && PLAIN.test(unquote(p)) && publicKey(abs, home))) return { why: READ_INSTEAD, read: true };
      }
    }
    if (changesOwn(s, { home, cwd, whole: c })) return { why: "Symbiot's own settings are yours to change" + OWN_READ_HINT };
  }
  if (/\b(curl|wget)\b[^|]*\|\s*(sudo\s+)?(ba|z|da)?sh\b/.test(c)) return { why: "running a script straight from the internet" };
  // a browser on the user's running Symbiot: each page it opened counted as a new window and
  // closed theirs, five times in four minutes (2026-10-08). Its API (curl) is fine to read.
  if (BROWSER.test(c) && /\b(127\.0\.0\.1|localhost):7391\b/.test(c)) return { why: "that's the user's running Symbiot (their window and data): check it in a copy of your own, `symbiot app --fresh`" };
  return null;
}

// Each refusal says when no setting can lift it: a run that was told "blocked" offered the user a
// setting that doesn't exist ("I've allowed force-push in Symbiot's settings"), they picked it, and
// the same card came back (21 Oct 2026). Only those a setting does lift (setting: the sandbox's
// folders, acting in their Chrome) and held ones, which the user's Go lifts, go without it.
const NO_SETTING = "no setting allows this";
// The branch a `gh pr merge` merges (its args after "merge"): a branch named, a PR's number or address
// looked up, or the folder's own branch when none is named. "" when it can't be told.
const MERGE_VALUE = /^(-R|--repo|-t|--subject|-b|--body|-F|--body-file|-A|--author-email|--match-head-commit)$/;
function prBranch(args, repo, cwd) {
  const pos = args.filter((a, i) => !a.startsWith("-") && !MERGE_VALUE.test(args[i - 1] || "")).map(unquote)[0] || "";
  const run = (cmd, a) => { try { return String(execFileSync(cmd, a, { cwd, encoding: "utf8", timeout: 10000, stdio: ["ignore", "pipe", "ignore"] }) || "").trim(); } catch { return ""; } };
  if (!pos) return run("git", ["branch", "--show-current"]);
  if (/^#?\d+$/.test(pos) || /\/pull\/\d+/.test(pos)) return run("gh", ["pr", "view", pos.replace(/^#/, ""), ...(repo ? ["--repo", repo] : []), "--json", "headRefName", "-q", ".headRefName"]);
  return pos;
}
// The files a PR changes, as GitHub lists them ([] when it can't be told).
function listPrFiles(args, repo, cwd) {
  const pos = args.filter((a, i) => !a.startsWith("-") && !MERGE_VALUE.test(args[i - 1] || "")).map(unquote)[0] || "";
  try { return String(execFileSync("gh", ["pr", "view", ...(pos ? [pos.replace(/^#/, "")] : []), ...(repo && !/\/pull\//.test(pos) ? ["--repo", repo] : []), "--json", "files", "-q", ".files[].path"], { cwd, encoding: "utf8", timeout: 10000, stdio: ["ignore", "pipe", "ignore"] })).split("\n").filter(Boolean); } catch { return []; }
}
function judge(tool, input = {}, opts = {}) {
  const r = refusal(tool, input, opts);
  return r && !r.setting && !r.held && !r.why.includes(NO_SETTING) ? { ...r, why: `${r.why} (${NO_SETTING})` } : r;
}
// A question that asks the user to sign in where signing in isn't what's in the way (chromegate.mjs
// signInNotNeeded): acting there in their Chrome is switched off, or a run's tab was on the site
// signed in lately. Asked anyway, the user signed LinkedIn in twice and still got asked (21 Oct 2026).
function needlessSignIn(text, home) {
  let n = null; try { n = signInNotNeeded(text, { home }); } catch {} if (!n) return null;
  if (n.off) { const a = actAsk(n.host); return { why: `this asks the user to sign in to ${n.host}, but signing in isn't what's in the way: acting on ${n.host} in their Chrome is switched off (${SETTING(n.host)}). Ask for that instead: the heading "### ${a.q}", a line saying what for, and one option, "${a.option}"`, setting: true }; }
  return { why: `this asks the user to sign in to ${n.host}, but it's signed in: a run's tab was on it signed in ${Math.max(1, Math.round((Date.now() - n.at) / 60000))} min ago and hasn't been on its sign-in page since. Don't ask them to sign in: open it in your own tab in their Chrome (navigate) and carry on, and if something else stops you, ask for what that names. If it lands on its sign-in page there, that's noted, and then the ask can go` };
}
const WRITES_TEXT = /(>|\btee\b|\bwrite|\bopen\(|<<|\bsed\s+-i|\breplace\()/; // a shell command that writes, not one that reads QUESTIONS.md
function refusal(tool, input = {}, { cwd = process.cwd(), home = homedir(), branch, writes = null, session = "", openPrs = null, prFiles = null, app = null } = {}) {
  const t = String(tool || "");
  if (t.startsWith(CHROME)) return judgeChrome(t, input, { session, home }); // the user's own Chrome: acting only where they allow it, sends and payments held for their Go (chromegate.mjs)
  if (CONNECTOR_SENDS.test(t)) return judgeConnector(t, input, { session, home }); // a connector that sends as them (mail, invites, shares): held for their Go too
  if (/^(Write|Edit|MultiEdit)$/.test(t) && basename(String(input.file_path || "")) === "QUESTIONS.md") {
    const text = [input.content, input.new_string, ...[].concat(input.edits || []).map((e) => e && e.new_string)].filter(Boolean).join("\n"), r = needlessSignIn(text, home); if (r) return r;
    try { phoneAsked(dirname(dirname(resolve(cwd, String(input.file_path)))), text, { home }); } catch {} // a phone-go card: the user's, shown at once (phonegate.mjs)
  }
  if (t === "Bash" && /QUESTIONS\.md/.test(String(input.command || "")) && WRITES_TEXT.test(String(input.command || ""))) { const r = needlessSignIn(input.command, home); if (r) return r; try { phoneAsked(cwd, input.command, { home }); } catch {} }
  if (t === "Bash") return judgeBash(input.command, { cwd, home, session, openPrs, prFiles, app, branch: branch != null ? branch : currentBranch(cwd) });
  const p = input.file_path || input.path || input.notebook_path;
  if (!p) return null;
  const abs = expand(p, home, cwd);
  if (secretPath(abs, home) && !(t === "Read" && publicKey(abs, home))) return { why: t === "Read" ? READ_INSTEAD : "your keys and cloud credentials stay yours", ...(t === "Read" ? { read: true } : {}) };
  if (/^(Edit|Write|MultiEdit|NotebookEdit)$/.test(t) && symbiotConfig(abs, home)) return { why: "Symbiot's own settings are yours to change" };
  if (/^(Edit|Write|MultiEdit|NotebookEdit)$/.test(t) && selfFile(abs)) return { why: "Symbiot doesn't edit its own code" };
  if (/^(Edit|Write|MultiEdit|NotebookEdit)$/.test(t) && Array.isArray(writes) && writes.length && !writes.some((d) => under(abs, d))) return { why: "this run writes only in its repo and your folders (its sandbox), not " + p, setting: true };
  return null;
}

// As a hook: Claude Code passes the call as JSON on stdin; exit 2 blocks it, and what's
// on stderr goes back to the agent as the reason (so it can ask, or do it another way).
const main = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (main) {
  let raw = ""; try { raw = readFileSync(0, "utf8"); } catch {}
  let ev = {}; try { ev = JSON.parse(raw); } catch {}
  if (ev.hook_event_name === "PostToolUse") { try { seenChrome(ev.tool_name, ev.tool_response, { session: String(ev.session_id || ""), input: ev.tool_input || {} }); } catch {} process.exit(0); } // after a Chrome tool: the site each tab is on now
  // Stop: a run that still has tabs open in the user's Chrome closes them first. Once only
  // (stop_hook_active): a tab it can't close never keeps it from ending.
  if (ev.hook_event_name === "Stop") {
    try { phoneLetGo(String(ev.session_id || "")); } catch {} // the phone is free for the next run
    let open = []; try { open = ev.stop_hook_active ? [] : openTabs(String(ev.session_id || "")); } catch {}
    if (open.length) { process.stderr.write(`Before you finish, close the tabs you opened in the user's Chrome: tabs_close_mcp on ${open.map((t) => `tab ${t.tab}${t.host ? ` (${t.host})` : ""}`).join(", ")}. Then end as you were going to.\n`); process.exit(2); }
    process.exit(0);
  }
  let writes = null; try { writes = JSON.parse(process.env.SYMBIOT_WRITES || "null"); } catch {} // a sandboxed repo run's folders
  const r = judge(ev.tool_name, ev.tool_input || {}, { cwd: ev.cwd || process.cwd(), writes, session: String(ev.session_id || "") });
  if (r) { process.stderr.write("Blocked by Symbiot's membrane: " + r.why + (r.read ? ".\n" : ". If it's needed, ask the user in .symbiot/QUESTIONS.md with options.\n")); process.exit(2); }
  process.exit(0);
}

export { judge, judgeBash, relative };
