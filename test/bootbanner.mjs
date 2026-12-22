// The header's AI line, on screen, through a computer's start (ui/js/core.mjs refresh). After a
// boot Claude's sign-in check is slow; the header said a red "No AI connected" and kept it until a
// reload, though the server had long read the sign-in right (9 Nov and 9 Dec 2026). Here the real
// app runs on an isolated HOME with a stand-in `claude`, and a real (headless) browser opens it once,
// is never reloaded, and is watched the whole time:
// 1. a slow start: the check hangs, then prints no answer, then says signed in;
// 2. a red line that was right (signed out) clears once Claude is signed in and the app is back.
// Skipped where there's no Chrome.
//
//   node test/bootbanner.mjs [--shots <folder>]
//
import { spawn } from "node:child_process";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync, readFileSync, realpathSync, chmodSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { chromeBinary } from "../core.mjs";
import { sandboxEnv } from "../sandbox.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
let pass = 0, fail = 0;
const ok = (n, c, got) => { if (c) { pass++; console.log("  ✓ " + n); } else { fail++; console.log("  ✗ " + n + (got !== undefined ? "  got: " + JSON.stringify(got).slice(0, 600) : "")); } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const done = () => { console.log(`\n${fail ? "✗" : "✓"} bootbanner: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0); };
if (!chromeBinary()) { console.log("  - no Chrome here: skipped"); done(); }
if (process.platform === "win32") { console.log("  - the stand-in claude is a script with a #! line: skipped on Windows"); done(); }

const si = process.argv.indexOf("--shots"), SHOTS = si > 0 ? process.argv[si + 1] : "";
const HOME = realpathSync(mkdtempSync(join(tmpdir(), "symbiot-bootbanner-"))), CFG = join(HOME, ".config", "symbiot");
mkdirSync(CFG, { recursive: true });
writeFileSync(join(CFG, "config.json"), JSON.stringify({ lastSeenVersion: JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")).version, agentCmd: 'claude -p "{prompt}"' }));
// the stand-in reads how it answers from a file: hang (longer than the check's 8 s), junk, out, in
const mode = join(HOME, "mode"), fake = join(HOME, "fake-claude"), set = (m) => writeFileSync(mode, m);
writeFileSync(fake, `#!${process.execPath}
const m = require("fs").readFileSync(${JSON.stringify(mode)}, "utf8");
if (process.argv[2] !== "auth") process.exit(1);
if (m === "hang") setTimeout(() => {}, 60000);
else if (m === "junk") { console.log("Error: still starting"); process.exit(1); }
else console.log(JSON.stringify({ loggedIn: m === "in", authMethod: "claude.ai" }));
`); chmodSync(fake, 0o755);
const token = () => { for (const f of ["secrets.json", "config.json"]) try { const t = JSON.parse(readFileSync(join(CFG, f), "utf8")).appToken; if (t) return t; } catch {} return ""; };
const PORT = 24000 + (process.pid % 3000);
let app = null, chrome = null;
const start = () => new Promise((res, rej) => {
  let o = ""; const see = (d) => { o += d; const m = o.match(/is running at (http:\/\/127\.0\.0\.1:\d+\/)/); if (m) res(m[1]); };
  app = spawn(process.execPath, [join(ROOT, "index.mjs"), "app"], { env: { ...sandboxEnv(HOME, process.env, PORT), SYMBIOT_NO_OPEN: "1", SYMBIOT_NO_RELAY: "1", SYMBIOT_NO_ADB: "1", SYMBIOT_CLAUDE_CMD: fake }, stdio: ["ignore", "pipe", "pipe"] });
  app.stdout.on("data", see); app.stderr.on("data", see); setTimeout(() => rej(new Error("the app gave no address: " + o.slice(-500))), 60000).unref();
});
const stopApp = async () => { const a = app; if (!a || a.exitCode !== null) return; const gone = new Promise((r) => a.once("exit", r)); a.kill("SIGTERM"); await Promise.race([gone, sleep(5000).then(() => a.kill("SIGKILL"))]); await sleep(300); };
const finish = async () => { try { if (chrome) chrome.kill("SIGKILL"); } catch {} try { await stopApp(); } catch {} await sleep(300); try { rmSync(HOME, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }); } catch {} done(); };

try {
  chrome = spawn(chromeBinary(), ["--headless=new", "--remote-debugging-pipe", "--user-data-dir=" + join(HOME, "chrome"), "--no-first-run", "--no-sandbox", "about:blank"], { stdio: ["ignore", "ignore", "ignore", "pipe", "pipe"] });
  let next = 1, buf = Buffer.alloc(0); const wait = new Map();
  chrome.stdio[4].on("data", (c) => { buf = Buffer.concat([buf, c]); for (let e; (e = buf.indexOf(0)) >= 0; buf = buf.subarray(e + 1)) { const m = JSON.parse(buf.subarray(0, e).toString()); if (m.id && wait.has(m.id)) { wait.get(m.id)(m); wait.delete(m.id); } } });
  const send = (method, params = {}, sessionId) => new Promise((r) => { const id = next++; wait.set(id, r); chrome.stdio[3].write(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }) + "\0"); });
  const { result: { targetId } } = await send("Target.createTarget", { url: "about:blank" });
  const { result: { sessionId } } = await send("Target.attachToTarget", { targetId, flatten: true });
  const s = (m, p) => send(m, p, sessionId);
  const js = async (e) => { const r = await s("Runtime.evaluate", { expression: e, returnByValue: true }); return r.result && r.result.result ? r.result.result.value : undefined; };
  const shot = async (name) => { if (!SHOTS) return; mkdirSync(SHOTS, { recursive: true }); const r = await s("Page.captureScreenshot", { format: "png" }); writeFileSync(join(SHOTS, name + ".png"), Buffer.from(r.result.data, "base64")); };
  await s("Page.enable"); await s("Runtime.enable");
  await s("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  // what's on screen: the header's line as drawn (its words, colour class, whether it takes room), any
  // "No AI connected" or "Connect an AI" anywhere visible, and a mark a reload would lose
  const LOOK = `(function(){var e=document.getElementById('status');if(!e||!document.body)return null;var b=e.getBoundingClientRect(),shown=b.width>0&&b.height>0&&getComputedStyle(e).visibility!=='hidden';return{text:shown?e.textContent:'',red:shown&&e.classList.contains('urgent'),page:/No AI connected|Connect an AI/.test(document.body.innerText),mark:window.__mark===1};})()`;
  // watch until want(look), keeping every different look on the way
  const watch = async (want, ms) => { const seen = [], t = Date.now(); let last = ""; while (Date.now() - t < ms) { const l = await js(LOOK); if (l) { const k = JSON.stringify(l); if (k !== last) { seen.push({ ...l, s: Math.round((Date.now() - t) / 100) / 10 }); last = k; } if (want(l)) return { hit: l, seen, s: Math.round((Date.now() - t) / 1000) }; } await sleep(150); } return { hit: null, seen, s: Math.round(ms / 1000) }; };

  console.log("A SLOW START — the check hangs, then has no answer, then says signed in");
  set("hang");
  const url = await start();
  await s("Page.navigate", { url: url + "?t=" + token() });
  let w = await watch((l) => /Checking your Claude sign-in/.test(l.text), 45000);
  ok("the header says it's checking your Claude sign-in", !!w.hit, w.seen);
  ok("…muted, not red", w.hit && !w.hit.red, w.hit);
  await js("window.__mark=1"); await shot("1-checking");
  set("junk"); const before = w.seen;
  w = await watch(() => false, 16000);
  const during = [...before, ...w.seen];
  ok("a check that gives no answer: still checking", w.seen.length && /Checking/.test(w.seen[w.seen.length - 1].text), w.seen);
  set("in");
  w = await watch((l) => l.text === "", 60000);
  ok("Claude answers: the line goes by itself", !!w.hit, w.seen);
  ok("…with no reload", w.hit && w.hit.mark, w.hit);
  await sleep(1500); await shot("2-connected");
  const all = [...during, ...w.seen];
  ok("“No AI connected” and “Connect an AI” were never on screen, from opening to connected", !all.some((l) => l.red || l.page), all);
  console.log(`    (cleared ${w.s} s after Claude could answer)`);

  console.log("A RED LINE THAT WAS RIGHT — signed out, then signed in and the app back");
  await stopApp(); set("out"); await start();
  await s("Page.navigate", { url: "about:blank" }); await s("Page.navigate", { url: url + "?t=" + token() });
  w = await watch((l) => l.red && /No AI connected/.test(l.text), 30000);
  ok("signed out: the header says No AI connected, in red", !!w.hit, w.seen);
  await shot("3-signed-out");
  await stopApp(); set("in"); await start();
  w = await watch((l) => l.text === "" && !l.page, 60000);
  ok("signed in and the app back: the red line and the Connect card both go, with nobody touching the window", !!w.hit, w.seen);
  await sleep(1000); await shot("4-cleared");
  const st = await (await fetch(url + "api/status", { headers: { "x-symbiot-token": token() } })).json();
  ok("…as the server says", st.connected === true && st.provider === "claude", st);
} catch (e) { ok("the run went through", false, String((e && e.stack) || e)); }
await finish();
