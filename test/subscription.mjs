// Your Claude subscription (ai.mjs): Claude Code signed in on this computer answers
// for Symbiot, no API key. A stand-in `claude` (SYMBIOT_CLAUDE_CMD) says whether it's
// signed in and answers -p calls, writing down how it was called.
// Isolated HOME (set before the modules load).
//
//   node test/subscription.mjs
//
import { mkdtempSync, mkdirSync, rmSync, writeFileSync, readFileSync, chmodSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const HOME = mkdtempSync(join(tmpdir(), "symbiot-sub-"));
process.env.HOME = HOME; process.env.USERPROFILE = HOME;
for (const k of ["ANTHROPIC_API_KEY", "ANTHROPIC_AUTH_TOKEN", "OPENAI_API_KEY", "GEMINI_API_KEY", "GOOGLE_API_KEY", "SYMBIOT_MODEL"]) delete process.env[k];
const CFG = join(HOME, ".config", "symbiot"); mkdirSync(CFG, { recursive: true });
let pass = 0, fail = 0;
const ok = (n, c, got) => { if (c) { pass++; console.log("  ✓ " + n); } else { fail++; console.log("  ✗ " + n + (got !== undefined ? "  got: " + JSON.stringify(got) : "")); } };

// the stand-in: SIGNED=1 says signed in with a Claude account; -p answers RESULT (or fails)
const fake = join(HOME, "fake-claude"), calls = join(HOME, "calls.json");
writeFileSync(fake, `#!/usr/bin/env node
const fs = require("fs"), a = process.argv.slice(2);
if (a[0] === "auth") { if (process.env.AUTH === "junk") { console.log("Error: still starting"); process.exit(1); } const j = JSON.stringify({ loggedIn: process.env.SIGNED === "1", authMethod: "claude.ai" }, null, 2); console.log(process.env.AUTH === "notice" ? "Update available: 9.9.9\\n" + j + "\\nRun claude update" : j); process.exit(0); }
let stdin = ""; process.stdin.on("data", (d) => stdin += d).on("end", () => {
  const fi = a.indexOf("--system-prompt-file"), sys = fi >= 0 ? fs.readFileSync(a[fi + 1], "utf8") : (a.indexOf("--system-prompt") >= 0 ? a[a.indexOf("--system-prompt") + 1] : null);
  fs.writeFileSync(${JSON.stringify(calls)}, JSON.stringify({ args: a, stdin, cwd: process.cwd(), sys }));
  if (process.env.FAIL === "1") { console.log(JSON.stringify({ type: "result", is_error: true, result: "Your usage limit is reached" })); process.exit(1); }
  console.log(JSON.stringify({ type: "result", subtype: "success", is_error: false, result: "hello from your subscription" }));
});
`); chmodSync(fake, 0o755);
process.env.SYMBIOT_CLAUDE_CMD = fake;
const setCfg = (c) => writeFileSync(join(CFG, "config.json"), JSON.stringify(c));

try {
  const { resolveProvider, write, connectProvider, claudeState, claudeChecking, PROVIDERS } = await import("../ai.mjs");

  console.log("WHICH AI — the subscription first, with no choice saved");
  process.env.SIGNED = "1"; setCfg({});
  let r = resolveProvider(); claudeState(true);
  r = resolveProvider();
  ok("Claude Code signed in, nothing chosen: your subscription, no key", r && r.provider === "claude" && !r.key && /subscription/.test(r.source), r);
  setCfg({ apiKey: "sk-ant-old" }); claudeState(true);
  ok("…even with an old key saved: the subscription comes first", resolveProvider().provider === "claude", resolveProvider());
  setCfg({ provider: "openai", openai: { apiKey: "sk-x" } }); claudeState(true);
  ok("a provider you chose stays chosen", resolveProvider().provider === "openai", resolveProvider());
  process.env.SIGNED = "0"; setCfg({ apiKey: "sk-ant-old" }); claudeState(true);
  ok("not signed in: the old key, as before", resolveProvider().provider === "anthropic" && resolveProvider().key === "sk-ant-old", resolveProvider());
  setCfg({}); claudeState(true);
  ok("…and with nothing at all: not connected (Home's Connect an AI)", resolveProvider() === null, resolveProvider());
  ok("it's first in the list of AIs", Object.keys(PROVIDERS)[0] === "claude" && PROVIDERS.claude.sub === true, Object.keys(PROVIDERS));

  console.log("A CHECK THAT ISN'T AN ANSWER — right after a boot (9 Nov and 9 Dec 2026)");
  process.env.SIGNED = "1"; setCfg({}); claudeState(true);
  process.env.AUTH = "junk"; let s = claudeState(true);
  ok("signed in, then a check that timed out or printed no answer: still signed in, still connected", s.signedIn && !s.unsure && resolveProvider() && resolveProvider().provider === "claude", s);
  ok("…and it's asked again within 15 s, not kept 5 minutes", Date.now() - s.at > 300000 - 16000, Date.now() - s.at);
  const fresh = await import("../ai.mjs?boot"); s = fresh.claudeState(true);
  ok("…the very first check after a boot comes back empty: unsure, asked again soon (not 'not signed in' for 5 minutes)", s.unsure === true && !s.signedIn, s);
  ok("…and while it's unsure the screen is told 'checking', not 'No AI connected'", fresh.claudeChecking() === true && !fresh.resolveProvider());
  process.env.AUTH = ""; s = fresh.claudeState(true);
  ok("…and the next one that answers says signed in", s.signedIn && !s.unsure, s);
  ok("…and is no longer 'checking'", fresh.claudeChecking() === false);
  process.env.AUTH = "notice"; s = claudeState(true);
  ok("an update notice printed around its answer: still read as signed in", s.signedIn && !s.unsure, s);
  process.env.SIGNED = "0"; s = claudeState(true);
  ok("…and a clear 'not signed in' is still not signed in", !s.signedIn && !s.unsure, s);
  ok("…and that's 'No AI connected', not 'checking'", claudeChecking() === false);
  delete process.env.AUTH;

  console.log("ANSWERING — Claude Code, headless, on the subscription");
  process.env.SIGNED = "1"; setCfg({}); claudeState(true);
  const a = await write("You are Symbiot.", "Say hello.");
  const c = JSON.parse(readFileSync(calls, "utf8"));
  ok("its answer is the reply", a.text === "hello from your subscription", a);
  ok("run as claude -p with Symbiot's system prompt (from a file), the prompt on stdin, JSON out", c.args[0] === "-p" && c.args.includes("--output-format") && c.args.includes("--system-prompt-file") && c.sys === "You are Symbiot." && c.stdin === "Say hello.", c);
  ok("…the file is gone afterwards (it holds Symbiot's instructions)", !existsSync(c.args[c.args.indexOf("--system-prompt-file") + 1]), "");
  ok("…no tools, none of your settings, plugins or servers, no session kept", c.args[c.args.indexOf("--tools") + 1] === "" && c.args[c.args.indexOf("--setting-sources") + 1] === "" && c.args.includes("--strict-mcp-config") && c.args.includes("--no-session-persistence"), c.args);
  ok("…never --bare (it ignores the subscription sign-in), and in Symbiot's own folder", !c.args.includes("--bare") && c.cwd === CFG, [c.args, c.cwd]);
  await write("You are Symbiot.", "What's this?", { images: [{ mime: "image/png", data: Buffer.from("png").toString("base64") }] });
  const ci = JSON.parse(readFileSync(calls, "utf8")), shot = (ci.stdin.match(/Read tool\): (\S+)/) || [])[1];
  ok("a screenshot: saved for it, and the Read tool only, to look at it", ci.args[ci.args.indexOf("--tools") + 1] === "Read" && shot && existsSync(shot) && readFileSync(shot, "utf8") === "png", [ci.args, ci.stdin]);
  setCfg({ provider: "claude", claude: { model: "sonnet" } }); claudeState(true);
  await write("s", "p");
  ok("a model you picked is passed on", JSON.parse(readFileSync(calls, "utf8")).args.join(" ").includes("--model sonnet"), JSON.parse(readFileSync(calls, "utf8")).args);
  process.env.FAIL = "1";
  const f = await write("s", "p");
  ok("when it can't answer, it says why (a limit, signed out)", /Couldn't reach the model: Claude Code: Your usage limit is reached/.test(f.error || ""), f);
  delete process.env.FAIL;

  console.log("CONNECTING IT — Settings and symbiot login");
  process.env.SIGNED = "0"; setCfg({});
  const no = await connectProvider({ provider: "claude" });
  ok("not signed in: it says how (run claude once and sign in), and saves nothing", !no.ok && /sign in with your Claude account/.test(no.message) && !JSON.parse(readFileSync(join(CFG, "config.json"), "utf8")).provider, no);
  process.env.SIGNED = "1";
  const yes = await connectProvider({ provider: "claude", model: "" });
  ok("signed in: chosen, no key asked", yes.ok && /No key needed/.test(yes.message) && JSON.parse(readFileSync(join(CFG, "config.json"), "utf8")).provider === "claude", yes);

  console.log("ANOTHER AI SAYS NO — why, in words you can act on (gemini-4-argon with no billing, 2026-10-14)");
  {
    const { modelTrouble, modelCheck } = await import("../ai.mjs");
    const { converse } = await import("../mind.mjs");
    const FREE0 = '{ "error": { "code": 429, "message": "You exceeded your current quota, please check your plan and billing details. * Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_input_token_count, limit: 0, model: gemini-4-argon", "status": "RESOURCE_EXHAUSTED" } }';
    const real = globalThis.fetch;
    globalThis.fetch = async (u, o = {}) => (o.method === "POST" ? new Response(FREE0, { status: 429 }) : new Response('{"models":[]}', { status: 200 })); // the key lists models; the model won't answer
    try {
      setCfg({ provider: "gemini", gemini: { model: "gemini-4-argon" } }); writeFileSync(join(CFG, "secrets.json"), JSON.stringify({ gemini: { apiKey: "AQ.test" } }));
      const said = await write("s", "p");
      ok("write() says { error }, never a string that reads as an answer", said && typeof said === "object" && !("text" in said) && typeof said.error === "string", said);
      ok("a model outside the free tier: it says so, and what to do (billing, or a free model)", /^Couldn't reach the model: Gemini \(Google\) won't run gemini-4-argon on this key: it isn't in Google's free tier/.test(said.error || "") && /Turn billing on/.test(said.error) && /gemini-flash-latest/.test(said.error), said);
      const chat = await converse({ where: "Home", question: "hi", ask: async () => said, map: {} });
      ok("…and the chat shows that, not a bare '(couldn't reach the model)'", chat.reply === said.error, chat.reply);
      const c = await connectProvider({ provider: "gemini", key: "AQ.test", model: "gemini-4-argon" });
      ok("connecting it: one word asked first, and not connected, saying why", !c.ok && /^Not connected: Gemini \(Google\) won't run gemini-4-argon/.test(c.message), c);
    } finally { globalThis.fetch = real; }
    const busy = modelTrouble("gemini", "gemini-3.8-flash", 503, '{"error":{"message":"This model is currently experiencing high demand."}}'), none = modelTrouble("gemini", "gemini-9", 404, "models/gemini-9 is not found for API version v1beta");
    ok("a busy model, or none by that name: said so too", /too busy/.test(busy) && /no model called gemini-9/.test(none) && modelTrouble("gemini", "x", 500, "boom") === "", [busy, none]);
    ok("…and a model that answers connects as before", (await modelCheck("gemini", "k", "gemini-flash-latest", async () => new Response("{}", { status: 200 }))) === "", "");
  }
} finally {
  rmSync(HOME, { recursive: true, force: true });
}
console.log(`\n${fail ? "✗" : "✓"} subscription: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
