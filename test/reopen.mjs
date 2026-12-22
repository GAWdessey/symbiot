// Reopening Symbiot for the runs that need it (reopen.mjs): their asks are one card, its button is Symbiot's to
// carry out and no agent's, no run starts while it's on its way, and once it's back what waited is open again.
//
//   node test/reopen.mjs
//
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync, existsSync, utimesSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const HOME = mkdtempSync(join(tmpdir(), "symbiot-reopen-"));
process.env.HOME = HOME; process.env.USERPROFILE = HOME;
const CFG = join(HOME, ".config", "symbiot"); mkdirSync(CFG, { recursive: true });
let pass = 0, fail = 0;
const ok = (n, c, got) => { if (c) { pass++; console.log("  ✓ " + n); } else { fail++; console.log("  ✗ " + n + (got !== undefined ? "  got: " + JSON.stringify(got).slice(0, 500) : "")); } };
const ASK = (v) => `# Questions\n\n### Reopen Symbiot${v ? ` to load ${v}` : ""} {#reopen-app}\nThe fix is in ${v || "it"}.\n- 🤖 Agent: I'll reopen Symbiot, then carry on\n`;
const lane = (name, q, tasks = "") => { const p = join(HOME, "work", name), s = join(p, ".symbiot"); mkdirSync(s, { recursive: true }); writeFileSync(join(s, "QUESTIONS.md"), q); writeFileSync(join(s, "TASKS.md"), tasks); return p; };
const file = (p, f) => readFileSync(join(p, ".symbiot", f), "utf8");
const T1 = "## Tasks\n- [~] Check the disconnect fix is live. Why now: it was just merged. (waits on: Symbiot reopening to load 0.94.15)\n- [~] Ask the bank (waits on: a reply)\n- [ ] Something else\n";
const a = lane("atlas", ASK("0.94.15"), T1), b = lane("birch", ASK("0.94.14") + "\n### Which colour?\nFor the button.\n- 🤖 Agent: green\n- 🤖 Agent: blue\n", "- [~] Confirm the banner clears (waits on: Symbiot reopening to load 0.94.14)\n");
writeFileSync(join(CFG, "runs.json"), JSON.stringify([a, b].map((path, i) => ({ path, name: ["atlas", "birch"][i], at: Date.now() }))));
writeFileSync(join(CFG, "config.json"), JSON.stringify({ agentCmd: "true" }));
const R = await import("../reopen.mjs");
const A = await import("../agents.mjs");
try {
  console.log("ONE CARD — however many runs ask");
  const entry = (path, name) => ({ path, name, ask: A.agentQuestions(path, name) });
  const list = R.oneReopen([entry(a, "atlas"), entry(b, "birch")], { waits: (p) => R.waitsIn(file(p, "TASKS.md")) });
  const qs = list.flatMap((x) => x.ask.questions), card = qs.find((q) => q.id === R.REOPEN_ID);
  ok("two lanes ask: one card, for the newest version either wants", qs.filter((q) => q.id === R.REOPEN_ID).length === 1 && card.shown === "Reopen Symbiot to load 0.94.15", qs);
  ok("it lists what waits, each with its lane, in a few words", JSON.stringify(card.reopen.waits) === JSON.stringify([{ text: "Check the disconnect fix is live", lane: "atlas" }, { text: "Confirm the banner clears", lane: "birch" }]), card.reopen);
  ok("one button, in the app's words, and why the run didn't do it", card.labels.join() === "Reopen Symbiot now" && /didn't restart Symbiot itself, because that would have stopped the run halfway/.test(card.context), card);
  ok("the other lane keeps its other question", list[1].ask.questions.map((q) => q.q).join() === "Which colour?", list[1].ask.questions);
  ok("a heading without its id is known too", R.isReopen({ q: "Reopen Symbiot to load 0.94.15" }) && R.isReopen({ q: "Reopen Symbiot" }) && !R.isReopen({ q: "Reopen Symbiot's bank account?" }), "");

  console.log("THE BUTTON — Symbiot's to do");
  const opt = "🤖 Agent: I'll reopen Symbiot, then carry on";
  const r = A.answerQuestions(a, [{ q: "Reopen Symbiot to load 0.94.15", a: opt }], { rerun: true });
  ok("pressed: kept for the app to do, and the card says so", r.ok && r.keep && r.reopen && r.said === "Reopening Symbiot…" && R.reopenPending() && R.reopenState().version === "0.94.15", r);
  ok("…its agent isn't told yes, nor started", !existsSync(join(a, ".symbiot", "ANSWERS.md")), "");
  const h = A.runHandoff(b, { force: true });
  ok("no run starts while it's on its way, forced or not", h && h.busy && h.reopening, h);
  ok("with runs open it says how many it waits for", R.sayWait(2) === "Symbiot reopens when the 2 open runs finish." && R.sayWait(1) === "Symbiot reopens when the open run finishes.", R.sayWait(1));
  ok("…and the card shows that in place of its button", R.oneReopen([entry(a, "atlas")], { open: 2 })[0].ask.questions[0].reopen.said === R.sayWait(2), "");
  ok("words that aren't a yes go to the agent, and press nothing", !R.saysReopen("why does it need that?", [opt]) && !R.saysReopen("no, leave it", [opt]) && R.saysReopen("yes", [opt]) && R.saysReopen(opt, [opt]), "");

  console.log("BACK UP — what waited is open again");
  const old = new Date(Date.now() - 60000); for (const p of [a, b]) utimesSync(join(p, ".symbiot", "QUESTIONS.md"), old, old);
  let back = R.settleReopen([a, b], { version: "0.94.14" });
  ok("back on 0.94.14: the lane that wanted that carries on, the one for 0.94.15 doesn't", back.join() === b && /\[~\] Check the disconnect/.test(file(a, "TASKS.md")), back);
  ok("…and the card says the version isn't here, rather than going round again", /reopened on 0\.94\.14, but 0\.94\.15 isn't on this computer yet/.test(R.reopenState().failed) && !R.reopenPending(), R.reopenState());
  ok("its other question is still there", /### Which colour\?/.test(file(b, "QUESTIONS.md")) && !/Reopen Symbiot/.test(file(b, "QUESTIONS.md")), file(b, "QUESTIONS.md"));
  back = R.settleReopen([a], { version: "0.94.15" });
  const t = file(a, "TASKS.md");
  ok("back on 0.94.15: its item is open again, with when and on what", back.join() === a && /^- \[ \] Check the disconnect fix is live\. Why now: it was just merged\. \[reopened \d{4}-\d\d-\d\d \d\d:\d\d on 0\.94\.15\]$/m.test(t), t);
  ok("…an item waiting on something else still waits", /- \[~\] Ask the bank \(waits on: a reply\)/.test(t), t);
  ok("…its agent is told, the card is gone, and runs start again", /it was reopened/.test(file(a, "ANSWERS.md")) && !A.agentQuestions(a, "").questions.length && !R.reopenState(), file(a, "ANSWERS.md"));
  writeFileSync(join(a, ".symbiot", "QUESTIONS.md"), ASK(""));
  ok("the same ask can come again later, and isn't taken as answered", A.agentQuestions(a, "").questions.some((q) => q.id === R.REOPEN_ID), "");
  ok("one asked since this start waits for the next", R.settleReopen([a], { version: "0.94.15", started: Date.now() - 60000 }).length === 0, "");

  console.log("IT DIDN'T COME BACK — the page says so itself, as the app can't");
  const { EMBEDDED_UI } = await import("../ui.mjs"), i = EMBEDDED_UI.indexOf("var LASTREOPEN=0;"), src = EMBEDDED_UI.slice(i, EMBEDDED_UI.indexOf("function askHtml(a)", i));
  const line = { textContent: "Reopening Symbiot…", classList: { add: (c) => { line.cls = c; } } }, pg = new Function("document", "esc", src + "\nreturn { reopenHtml, reopenLost };")({ querySelectorAll: () => [line] }, (x) => String(x));
  pg.reopenLost(Date.now() - 300000); ok("no reopen pressed: a lost server says nothing on the card", !line.cls, line);
  pg.reopenHtml({ said: "Reopening Symbiot…", waits: [] }); pg.reopenLost(Date.now() - 60000); ok("a minute without it is still reopening", !line.cls, line);
  pg.reopenLost(Date.now() - 121000); ok("after two, it says to open it from the menu, in red", line.cls === "err" && line.textContent === "Symbiot didn't come back after reopening. Open it from the menu.", line);
} catch (e) { ok("ran", false, String((e && e.stack) || e)); }
finally { rmSync(HOME, { recursive: true, force: true }); }
console.log(`\n${fail ? "✗" : "✓"} reopen: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
