// symbiot — reopening Symbiot for the runs that need it, once, when the user says.
// No run may stop or restart the app it runs under (apprun.mjs, held by guard.mjs). One that needs a new
// version loaded asks in its QUESTIONS.md under a fixed heading, "Reopen Symbiot to load 0.94.15 {#reopen-app}":
// - every lane's ask is one card (oneReopen), which lists what waits on it;
// - Reopen Symbiot now is kept in reopen.json (press) and given to no agent: an agent told "yes" could only try
//   the restart the guard holds. No run starts from then on, and server.mjs reopens the app, or updates it when
//   the version asked for is on npm, once the runs that are open have finished;
// - back up, on that version or a newer one, the lanes' asks are taken out, what waited on them is open again
//   ([~] to [ ], with when), and those lanes carry on (settle). Any restart does, the user's own too.
// Back on an older version, the card stays and says so, rather than going round again.
import { join } from "node:path";
import { homedir } from "node:os";
import { readFileSync, writeFileSync, mkdirSync, renameSync, unlinkSync, statSync } from "node:fs";

const REOPEN_ID = "reopen-app";
const HEAD = /^Reopen Symbiot(?: to load v?(\d+\.\d+\.\d+))?[.?]?$/i;
const FILE = (home = homedir()) => join(home, ".config", "symbiot", "reopen.json");
const read = (f) => { try { return readFileSync(f, "utf8"); } catch { return ""; } };
const isReopen = (x) => !!x && (x.id === REOPEN_ID || HEAD.test(String(x.q || "").trim()));
const versionIn = (q) => (String(q || "").match(/\b(\d+\.\d+\.\d+)\b/) || [])[1] || "";
const older = (a, b) => { const x = String(a).split(".").map(Number), y = String(b).split(".").map(Number); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) < (y[i] || 0); return false; };

// ── what waits on it: the lane's [~] items that say so ──
const NOTE = /\s*\((?:waits on|waiting on):?[^()]*\breopen\w*\b[^()]*\)/i;
const ITEM = /^(\s*(?:[-*+]|\d+[.)])\s*)\[~\](\s+)(.+)$/;
function waitsIn(md) {
  return String(md || "").split("\n").map((l) => l.match(ITEM)).filter((m) => m && NOTE.test(m[3]))
    .map((m) => { const t = m[3].replace(NOTE, "").replace(/\s*\[checked [^\]]*\]/g, "").replace(/[*`]/g, "").trim(), s = t.split(/(?<=[.:;])\s/)[0].replace(/[.:;]$/, ""); return s.length > 90 ? s.slice(0, 89).replace(/\s+\S*$/, "") + "…" : s; });
}
// ── the user's press ──
function state({ home, now = Date.now() } = {}) { let s = null; try { s = JSON.parse(read(FILE(home))); } catch {} return s && now - (Number(s.at) || 0) < 86400000 ? s : null; }
function save(s, { home } = {}) {
  const f = FILE(home);
  try { if (!s) { unlinkSync(f); return; } mkdirSync(join(f, ".."), { recursive: true, mode: 0o700 }); const t = `${f}.${process.pid}.tmp`; writeFileSync(t, JSON.stringify(s), { mode: 0o600 }); renameSync(t, f); } catch {}
}
// pressed and not reopened yet: no run starts (agents.mjs runHandoff), or the open ones would never be the last
const pending = (o = {}) => { const s = state(o); return !!s && !s.failed; };
const sayWait = (open) => (open > 0 ? `Symbiot reopens when the ${open === 1 ? "open run finishes" : `${open} open runs finish`}.` : "Reopening Symbiot…");
function press(version = "", { home, now = Date.now(), open = 0 } = {}) {
  const had = state({ home, now });
  if (!had || had.failed) save({ at: now, version }, { home });
  return { ok: true, saved: 0, keep: true, reopen: true, said: sayWait(open) };
}
// The answer that is the button, or a plain yes typed; anything else is for the agent.
const says = (a, options = []) => { const t = String(a || "").trim(); return options.some((o) => String(o).trim() === t) || /^\W*(?:🤖\s*Agent:\s*I'll reopen|yes|ok(?:ay)?|go(?: ahead)?|sure|do it|reopen(?: symbiot)?(?: now)?)\b[^?]{0,40}$/iu.test(t); };

// ── the card ──
const WHY = (v) => `A run needs ${v ? "the new version loaded" : "Symbiot reopened"}. It didn't restart Symbiot itself, because that would have stopped the run halfway.`;
// The lanes' asks as one: agents is the Agents list (agents.mjs agentsList), newest first. The first lane with it
// keeps the question, for the newest version any of them wants; the others lose theirs from the screen only.
function oneReopen(agents, { waits = () => [], open = 0, home, now } = {}) {
  const mine = (a) => ((a.ask && a.ask.questions) || []).filter(isReopen), with_ = agents.filter((a) => mine(a).length); if (!with_.length) return agents;
  const first = with_[0], version = with_.flatMap((a) => mine(a).map((x) => versionIn(x.q))).reduce((m, v) => (v && (!m || older(m, v)) ? v : m), "");
  const list = with_.flatMap((a) => { const w = waits(a.path); return (w.length ? w : ["A run's next step"]).map((text) => ({ text, lane: a.name })); });
  const s = state({ home, now }), said = s && !s.failed ? sayWait(open) : "";
  return agents.map((a) => {
    if (!mine(a).length) return a;
    let kept = a !== first;
    const questions = a.ask.questions.flatMap((x) => {
      if (!isReopen(x)) return [x]; if (kept) return []; kept = true;
      const { task, preview, release, ...q } = x; // its list says what it's for
      return [{ ...q, id: REOPEN_ID, shown: version ? `Reopen Symbiot to load ${version}` : "Reopen Symbiot", context: WHY(version), options: (x.options || []).slice(0, 1), labels: ["Reopen Symbiot now"], reopen: { version, waits: list, ...(said ? { said } : {}), ...(s && s.failed ? { failed: s.failed } : {}) } }];
    });
    return { ...a, ask: { ...a.ask, questions } };
  });
}

// ── after a restart ──
// The question's block taken out of QUESTIONS.md, so the same ask can come again for a later version.
function withoutAsk(md) {
  const out = []; let skip = false;
  for (const l of String(md || "").split("\n")) {
    const h = l.match(/^###\s+(.+?)\s*$/); if (h) skip = isReopen({ q: h[1].replace(/\s*\{#[\w-]+\}\s*$/, ""), id: (h[1].match(/\{#([\w-]+)\}\s*$/) || [])[1] }); else if (/^##?\s/.test(l)) skip = false;
    if (!skip) out.push(l);
  }
  return out.join("\n");
}
const reopened = (md, note) => String(md || "").split("\n").map((l) => { const m = l.match(ITEM); return m && NOTE.test(m[3]) ? `${m[1]}[ ]${m[2]}${m[3].replace(NOTE, "")} [${note}]` : l; }).join("\n");
const stamp = (t) => { const d = new Date(t), p = (n) => String(n).padStart(2, "0"); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`; };
// Symbiot is up (since started) on this version: each folder that asked before then, and has it now, is settled.
// Returns the folders to start again.
function settle(paths, { version, started = Date.now(), home, now = Date.now() } = {}) {
  const s = state({ home, now }), back = []; let short = "";
  for (const path of new Set(paths)) {
    const dir = join(path, ".symbiot"), qf = join(dir, "QUESTIONS.md"), qs = read(qf); if (!/Reopen Symbiot|\{#reopen-app\}/i.test(qs)) continue;
    const heads = [...qs.matchAll(/^###\s+(.+?)\s*$/gm)].map((m) => ({ q: m[1].replace(/\s*\{#[\w-]+\}\s*$/, ""), id: (m[1].match(/\{#([\w-]+)\}\s*$/) || [])[1] })).filter(isReopen); if (!heads.length) continue;
    try { if (statSync(qf).mtimeMs > started) continue; } catch { continue; } // asked since this start: it wants another
    const want = heads.map((x) => versionIn(x.q)).find((v) => v && older(version, v)); if (want) { short = want; continue; }
    try {
      writeFileSync(qf, withoutAsk(qs));
      const tf = join(dir, "TASKS.md"), t = read(tf), note = `reopened ${stamp(started)} on ${version}`; if (t) { const n = reopened(t, note); if (n !== t) writeFileSync(tf, n); }
      const af = join(dir, "ANSWERS.md"); writeFileSync(af, (read(af) || "# Answers from the user\n").replace(/\s*$/, "\n") + `\n### Symbiot: it was reopened\nSymbiot was ${note}. What waited on that is open again in TASKS.md: carry on with it.\n_${stamp(now).slice(0, 10)}_\n`);
      back.push(path);
    } catch {}
  }
  if (s) save(short ? { ...s, failed: `Symbiot reopened on ${version}, but ${short} isn't on this computer yet. Press again once it's out.` } : null, { home });
  return back;
}
const fail = (why, o = {}) => { const s = state(o); if (s) save({ ...s, failed: why }, o); };

export { REOPEN_ID, FILE as REOPEN_FILE, isReopen, versionIn, waitsIn, state as reopenState, pending as reopenPending, press as pressReopen, says as saysReopen, sayWait, oneReopen, withoutAsk, settle as settleReopen, fail as failReopen };
