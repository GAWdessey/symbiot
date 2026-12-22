// symbiot — would this shell command stop, restart or replace the Symbiot app a run runs under? (guard.mjs)
// An ops run restarted its own service to load a new version on 22 Oct 2026: the run ended halfway through
// the phone check and nobody was told. systemctl, pkill symbiot and the like were held after that, but the
// app's own quit and update addresses, its port, its bare pid, `pkill node`, a `bash -c` around any of them,
// ending the session and reinstalling the package all still went through (22 Dec 2026).
// What "the app" is comes from this computer, not from a guess: the port it is set to, the pid in its lock
// (core.mjs takeAppLock), that process's parents (the keeper, or the desktop build's Electron), and the
// parents of the run itself. A sandbox copy on a port of its own is none of those, so it can quit itself.
import { join, resolve, basename } from "node:path";
import { homedir } from "node:os";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const readJson = (f) => { try { return JSON.parse(readFileSync(f, "utf8")); } catch { return null; } };
// A process's parent and command line: /proc where there is one, ps elsewhere.
function procOf(pid) {
  try {
    const st = readFileSync(`/proc/${pid}/stat`, "utf8");
    return { ppid: Number(st.slice(st.lastIndexOf(")") + 2).split(" ")[1]) || 0, cmd: readFileSync(`/proc/${pid}/cmdline`, "utf8").replace(/\0/g, " ").trim() };
  } catch {}
  if (process.platform === "win32" || process.platform === "linux") return null;
  try { const m = execFileSync("ps", ["-o", "ppid=,args=", "-p", String(pid)], { encoding: "utf8", timeout: 2000, stdio: ["ignore", "pipe", "ignore"] }).trim().match(/^(\d+)\s+(.*)$/s); return m ? { ppid: Number(m[1]), cmd: m[2] } : null; } catch { return null; }
}
function lineage(pid, proc) {
  const out = []; let p = Number(pid) || 0;
  for (let i = 0; i < 40 && p > 1; i++) { const x = proc(p); if (!x) break; out.push({ pid: p, cmd: x.cmd }); p = x.ppid; }
  return out;
}
// { ports, pids, cmds }: the app's ports, the pids that are it, its parents or the run's parents, and the app's
// own command lines (never the run's: its prompt is in its command line, and any word in it would match).
function appNow({ home = homedir(), env = process.env, from = process.ppid, proc = procOf } = {}) {
  const dir = join(home, ".config", "symbiot"), ports = new Set(), pids = new Set(), cmds = [];
  ports.add(Number(env.SYMBIOT_PORT || (readJson(join(dir, "config.json")) || {}).appPort) || 7391);
  if (Number(env.SYMBIOT_APP_PORT)) ports.add(Number(env.SYMBIOT_APP_PORT)); // the port it took when its own was busy (server.mjs)
  for (const port of ports) {
    const lock = readJson(join(dir, `app-${port}.lock`));
    for (const x of lineage(lock && lock.pid, proc)) { pids.add(x.pid); if (x.cmd) cmds.push(x.cmd); }
  }
  for (const x of lineage(from, proc)) pids.add(x.pid);
  return { ports: [...ports], pids: [...pids], cmds };
}

// ── a shell command as the simple commands it runs, quotes respected ──
// Each is { w: its words (quotes off, $NAME set earlier in the same command filled in), pipe: the text of the
// steps piped into it, stdin: a heredoc or here-string fed to it }. $(…) and `…` stay in their word, and what
// they run comes back as commands of their own.
function simpleCommands(src) {
  const out = [], vars = {}, later = []; let w = [], cur = "", has = false, piped = "", start = 0, stdin = "";
  const s = String(src || "").replace(/\\\r?\n/g, " ");
  const word = () => { if (has) w.push(cur); cur = ""; has = false; };
  const end = (i, pipe) => {
    word();
    const mine = { w, pipe: piped, stdin };
    if (w.length) { out.push(mine); if (w.every((x) => /^[A-Za-z_]\w*=/.test(x))) for (const x of w) vars[x.slice(0, x.indexOf("="))] = x.slice(x.indexOf("=") + 1); }
    piped = pipe ? `${piped} ${s.slice(start, i)}` : ""; w = []; stdin = "";
    for (const l of later) if (!l.to) l.to = mine;
  };
  const closing = (i) => { let d = 0, q = ""; for (let j = i; j < s.length; j++) { const c = s[j]; if (q) { if (c === "\\" && q === '"') j++; else if (c === q) q = ""; continue; } if (c === "'" || c === '"') q = c; else if (c === "(") d++; else if (c === ")" && --d === 0) return j; } return s.length; };
  const dollar = (i) => { // at a "$": the index after what it took
    if (s[i + 1] === "(") { const e = closing(i + 1); cur += s.slice(i, e + 1); has = true; out.push(...simpleCommands(s.slice(i + 2, e))); return e + 1; }
    const m = /^\$(?:(\w+)|\{(\w+)\})/.exec(s.slice(i, i + 80)), n = m && (m[1] || m[2]);
    cur += m ? (Object.hasOwn(vars, n) ? vars[n] : m[0]) : "$"; has = true; return i + (m ? m[0].length : 1);
  };
  const tick = (i) => { let j = i + 1; while (j < s.length && s[j] !== "`") j += s[j] === "\\" ? 2 : 1; cur += s.slice(i, j + 1); has = true; out.push(...simpleCommands(s.slice(i + 1, j))); return j + 1; };
  for (let i = 0; i < s.length;) {
    const c = s[i];
    if (c === "'") { const e = s.indexOf("'", i + 1), j = e < 0 ? s.length : e; cur += s.slice(i + 1, j); has = true; i = j + 1; continue; }
    if (c === '"') { has = true; i++; while (i < s.length && s[i] !== '"') { if (s[i] === "\\") { cur += s[i + 1] || ""; i += 2; } else if (s[i] === "$") i = dollar(i); else if (s[i] === "`") i = tick(i); else cur += s[i++]; } i++; continue; }
    if (c === "\\") { cur += s[i + 1] || ""; has = true; i += 2; continue; }
    if (c === "$") { i = dollar(i); continue; }
    if (c === "`") { i = tick(i); continue; }
    if (c === "#" && !has) { while (i < s.length && s[i] !== "\n") i++; continue; }
    if (s.startsWith("<<<", i)) { word(); i += 3; const m = /^\s*('[^']*'|"[^"]*"|\S+)/.exec(s.slice(i)); if (m) { stdin += m[1].replace(/^['"]|['"]$/g, ""); i += m[0].length; } continue; }
    const h = c === "<" && /^<<-?\s*(['"]?)([\w.-]+)\1/.exec(s.slice(i, i + 80));
    if (h) { word(); later.push({ tag: h[2] }); i += h[0].length; continue; }
    if (c === "\n") {
      end(i, false); i++;
      while (later.length) { // the heredoc's lines are the command's input, never commands here
        const { tag, to } = later.shift(), lines = []; let done = false;
        while (i < s.length && !done) { let e = s.indexOf("\n", i); if (e < 0) e = s.length; const l = s.slice(i, e); i = e + 1; if (l.trim() === tag) done = true; else lines.push(l); }
        to.stdin += lines.join("\n");
      }
      start = i; continue;
    }
    if (c === "|" && s[i + 1] !== "|") { end(i, true); i += s[i + 1] === "&" ? 2 : 1; start = i; continue; }
    if (c === "&" && (s[i + 1] === ">" || s[i - 1] === ">")) { word(); i++; continue; } // &> and 2>&1
    if (/[;&|()]/.test(c)) { end(i, false); i += s[i + 1] === c && c !== "(" && c !== ")" ? 2 : 1; start = i; continue; }
    if (/[{}]/.test(c) && !has && /[\s;]/.test(s[i + 1] || " ")) { end(i, false); i++; start = i; continue; }
    if (/\s/.test(c) || c === "<" || c === ">") { word(); i++; continue; }
    cur += c; has = true; i++;
  }
  end(s.length, false);
  return out;
}

const WRAP = /^(timeout|nice|nohup|env|time|command|builtin|exec|setsid|stdbuf|ionice|systemd-run|xargs|then|do|else|if|while|until|!)$/;
const WRAP_VALUE = { timeout: /^(-s|--signal|-k|--kill-after)$/, nice: /^(-n|--adjustment)$/, env: /^(-u|--unset|-C|--chdir)$/, ionice: /^-[cnp]$/, stdbuf: /^-[ioe]$/, "systemd-run": /^(-u|--unit|-p|--property|-E|--setenv|-M)$/, xargs: /^-[IinLPsdaE]$/ };
const progOf = (x) => String(x || "").split("/").pop();
// The command itself: VAR=… and the wrappers before it (timeout 5, nohup, env X=1) taken off.
function unwrap(w) {
  let i = 0, xargs = false; const env = {};
  for (;;) {
    while (i < w.length && /^[A-Za-z_]\w*=/.test(w[i])) { env[w[i].slice(0, w[i].indexOf("="))] = w[i].slice(w[i].indexOf("=") + 1); i++; }
    const p = progOf(w[i]); if (i >= w.length || !WRAP.test(p)) break;
    if (p === "xargs") xargs = true;
    i++;
    while (i < w.length && (w[i].startsWith("-") || (p === "timeout" && /^[\d.]+[smhd]?$/.test(w[i])))) i += WRAP_VALUE[p] && WRAP_VALUE[p].test(w[i]) ? 2 : 1;
  }
  return { w: w.slice(i), xargs, env };
}
const LOCAL = /^(?:\w+@)?(?:localhost|127\.\d+\.\d+\.\d+|::1|0\.0\.0\.0)$/i;
const SHELL = /^(ba|z|da|k|a|fi)?sh$/;
// The script a shell is given inline: `bash -c '…'` (-lc too), `eval …`, or one fed on its input. "" for none.
function inlineScript(w, stdin = "") {
  const p = progOf(w[0]);
  if (p === "eval") return w.slice(1).join(" ");
  if (p === "ssh") { const i = w.findIndex((x) => LOCAL.test(x)); return i > 0 ? w.slice(i + 1).join(" ") : ""; } // ssh to this computer runs it here
  if (!SHELL.test(p)) return "";
  const c = w.findIndex((x, i) => i && /^-[a-z]*c[a-z]*$/.test(x));
  if (c > 0) return w.slice(c + 1).find((x) => !x.startsWith("-")) || "";
  return w.slice(1).some((x) => !x.startsWith("-")) ? "" : stdin;
}
// Every simple command it runs, those inside inline shells too, with the wrappers off.
function commandsIn(src, depth = 0) {
  const out = [];
  for (const c of simpleCommands(src)) {
    const u = unwrap(c.w); if (!u.w.length) continue;
    out.push({ ...u, pipe: c.pipe });
    const inner = depth < 4 ? inlineScript(u.w, c.stdin) : ""; if (inner) out.push(...commandsIn(inner, depth + 1));
  }
  return out;
}
// The inline scripts in a command (guard.mjs judges each as if it ran on its own).
const inlineScripts = (src) => simpleCommands(src).map((c) => { const u = unwrap(c.w); return u.w.length ? inlineScript(u.w, c.stdin) : ""; }).filter(Boolean);

const NAMES = ["node", "electron", "symbiot"], CMDS = ["/usr/bin/node /usr/lib/node_modules/symbiot/index.mjs app", "electron /opt/Symbiot/resources/app"], UNITS = ["symbiot.service", "app-symbiot@autostart.service"];
const OURS = /symbiot|index\.mjs/i;
const SVC_STOP = /^(restart|stop|kill|try-restart|reload-or-restart|try-reload-or-restart|force-reload)$/;
const matches = (p, xs, flags = "") => { let re; try { re = new RegExp(p, flags); } catch { return false; } return xs.some((x) => re.test(x)); };
const portIn = (t, ports) => ports.some((p) => new RegExp(`(^|\\D)${p}(\\D|$)`).test(t));
const READS = /^(cat|less|more|head|tail|grep|egrep|fgrep|rg|ls|wc|diff|jq|echo|printf|test|\[|sed|awk|git|gh|find)$/; // these name the app's address in text, they don't ask it

// pkill's and killall's words: what they match, and whether the app is among it
const PK_VALUE = /^(-[uUGgtPsF]|--(signal|euid|uid|group|pgroup|terminal|parent|session|pidfile|ns|nslist))$/;
function broadKill(prog, args, app) {
  const pats = [], opt = {}; let full = false, exact = prog === "killall", ci = "";
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (!a.startsWith("-")) { pats.push(a); continue; }
    if (a === "-0" || a === "-l" || a === "--list") return false; // asks, kills nothing
    if (prog === "pkill" ? PK_VALUE.test(a) : /^(-[usoy]|--(user|signal|older-than|younger-than))$/.test(a)) { opt[a] = args[++i] || ""; continue; }
    if (/^--full$|^-[a-z]*f[a-z]*$/.test(a)) full = true;
    if (/^--exact$|^-[a-z]*x[a-z]*$/.test(a)) exact = true;
    if (/^(-i|--ignore-case|-I)$/.test(a)) ci = "i";
    if (prog === "killall" && /^(-r|--regexp)$/.test(a)) exact = false;
  }
  const parent = opt["-P"] || opt["--parent"];
  if (parent) return parent.split(",").some((p) => app.pids.includes(Number(p)));
  if (!pats.length) return Object.keys(opt).some((k) => !/^(-s|--signal)$/.test(k)); // everything of a user, group or terminal
  if (pats.some((p) => OURS.test(p))) return true;
  const names = [...NAMES, ...app.cmds.map((c) => progOf(c.split(" ")[0]))], lines = [...CMDS, ...app.cmds], on = full ? lines : names;
  return pats.some((p) => matches(exact ? `^(?:${p})$` : p, on, ci));
}
// the pids a kill is sent to: `kill -9 123`, `kill -s TERM -- -123`, `kill 123 456`; null when it only asks
function killTargets(args) {
  const a = args.slice();
  if (/^(-0|-l|-L|--list|--table)$/.test(a[0] || "")) return null;
  if (/^(-s|--signal|-n)$/.test(a[0] || "")) { if (a[1] === "0") return null; a.splice(0, 2); } else if (/^-/.test(a[0] || "") && a[0] !== "--") a.shift();
  if (a[0] === "--") a.shift();
  return a;
}
const NPM_CHANGE = /^(i|in|ins|install|add|ci|update|up|upgrade|un|uninstall|remove|rm|r|link|ln|unlink)$/;
// npm i -g symbiot@latest and its kin: the running app's files are swapped under it, and it restarts onto them.
function replacesApp(prog, args, { cwd, env }) {
  const yarnG = prog === "yarn" && args[0] === "global", w = yarnG ? args.slice(1) : args;
  if (args.some((a) => /^--(prefix|global-dir)(=|$)/.test(a)) || env.npm_config_prefix || env.NPM_CONFIG_PREFIX) return false; // into a folder of its own
  const words = w.filter((a) => !a.startsWith("-")), verb = words[0] || "", pkgs = words.slice(1);
  if (!NPM_CHANGE.test(verb)) return false;
  const globally = yarnG || w.some((a) => /^(-g|--global|--location=global)$/.test(a)) || (/^(link|ln)$/.test(verb) && !pkgs.length);
  if (!globally) return false;
  if (!pkgs.length && /^(update|up|upgrade)$/.test(verb)) return true; // every global package
  const named = (d) => (readJson(join(d, "package.json")) || {}).name === "symbiot";
  if (!pkgs.length) return named(cwd);
  return pkgs.some((p) => /^symbiot(@|$)/.test(p) || /@npm:symbiot(@|$)/.test(p) || /^symbiot[-.\w]*\.tgz$/.test(basename(p)) || (/^(\.|\/|~|file:)/.test(p) && named(resolve(cwd, p.replace(/^file:/, "").replace(/^~(?=\/|$)/, homedir())))));
}
// One simple command (its words, what's piped into it): does it stop, restart or replace the app?
function stopsApp({ w, pipe = "", xargs = false, env = {} }, app, cwd) {
  const prog = progOf(w[0]), args = w.slice(1), all = args.join(" ");
  if (prog === "systemctl") {
    const v = args.filter((a) => !a.startsWith("-")), units = v.slice(1);
    if (/^(daemon-reexec|exit|isolate|kexec|soft-reboot|reboot|poweroff|halt)$/.test(v[0] || "")) return true;
    return SVC_STOP.test(v[0] || "") && units.some((u) => /symbiot/i.test(u) || /^(default|graphical-session)\.target$/.test(u) || (/[*?[]/.test(u) && matches("^" + u.replace(/[.+^${}()|\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\?/g, ".") + "$", UNITS)));
  }
  if (prog === "loginctl") return /^(terminate|kill)-(user|session|seat)$/.test(args.find((a) => !a.startsWith("-")) || "");
  if (/^(pkill|killall)$/.test(prog)) return broadKill(prog, args, app);
  if (prog === "kill") {
    const t = killTargets(args); if (!t) return false;
    const from = xargs ? `${all} ${pipe}` : all;
    if (/symbiot|agent\.pid|\$\{?PPID\b/i.test(from)) return true;
    if (t.some((x) => x === "-1" || app.pids.includes(Math.abs(Number(x))))) return true;
    if (/\b(lsof|fuser|ss|netstat)\b/.test(from) && portIn(from, app.ports)) return true;
    const pg = simpleCommands(from.replace(/\$\(|`|\)/g, " ; ")).map((c) => unwrap(c.w).w).find((x) => /^(pgrep|pidof)$/.test(progOf(x[0]))); // kill $(pgrep node)
    return !!pg && broadKill(progOf(pg[0]) === "pidof" ? "killall" : "pkill", pg.slice(1), app);
  }
  if (prog === "fuser") return /(^|\s)(-\w*k\w*|--kill)(\s|$)/.test(all) && portIn(all, app.ports);
  if (prog === "kill-port") return portIn(all, app.ports);
  if (/^(npx|bunx|pnpx)$/.test(prog)) { const x = args.filter((a) => !a.startsWith("-")); return x[0] === "kill-port" ? portIn(all, app.ports) : /^symbiot(@|$)/.test(x[0] || "") && x[1] === "update"; }
  if (/^(npm|pnpm|yarn|bun)$/.test(prog)) return replacesApp(prog, args, { cwd, env });
  if (prog === "symbiot") return args.find((a) => !a.startsWith("-")) === "update";
  if (/^(node|nodejs)$/.test(prog)) { const i = args.findIndex((a) => !a.startsWith("-")); if (i >= 0 && /symbiot.*\/index\.mjs$/.test(args[i]) && args[i + 1] === "update") return true; }
  if (READS.test(prog)) return false;
  // its own quit and update addresses, by curl, wget, or a line of node or python
  return app.ports.some((p) => new RegExp(`(?:127(?:\\.\\d+){3}|localhost|0\\.0\\.0\\.0|\\[::1\\]):${p}/+api/(?:quit|update)(?![\\w/-])`, "i").test(all));
}
// app: what the app is (appNow), or null to look now; looked up only when there's something to weigh.
function restartsApp(src, { app = null, cwd = process.cwd(), home = homedir() } = {}) {
  if (!/kill|fuser|systemctl|loginctl|symbiot|\/api\/|\b(npm|pnpm|yarn|bun)\b/i.test(String(src || ""))) return false;
  const cmds = commandsIn(src); if (!cmds.length) return false;
  const now = app || appNow({ home });
  return cmds.some((c) => stopsApp(c, now, cwd));
}

export { restartsApp, appNow, simpleCommands, inlineScripts };
