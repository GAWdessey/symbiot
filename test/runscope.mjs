// A run outlives a stop of the app's service: under systemd each run gets a scope of its
// own (agents.mjs runScope, runSpawn), so stopping or restarting the app's unit no longer
// kills every open run with it (9 Dec 2026). The live part needs a systemd user manager
// (skipped where there is none, as on CI's runners).
//
//   node test/runscope.mjs
//
import { mkdtempSync, mkdirSync, rmSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
const HOME = mkdtempSync(join(tmpdir(), "symbiot-runscope-"));
process.env.HOME = HOME; process.env.USERPROFILE = HOME;
mkdirSync(join(HOME, ".config", "symbiot"), { recursive: true });
let pass = 0, fail = 0;
const ok = (n, c, got) => { if (c) { pass++; console.log("  ✓ " + n); } else { fail++; console.log("  ✗ " + n + (got !== undefined ? "  got: " + JSON.stringify(got).slice(0, 400) : "")); } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const alive = (pid) => { try { process.kill(pid, 0); return true; } catch { return false; } };
const live = process.platform === "linux" && spawnSync("systemd-run", ["--user", "--scope", "--quiet", "--collect", "--", "true"], { stdio: "ignore", timeout: 5000 }).status === 0;
process.env.INVOCATION_ID = process.env.INVOCATION_ID || "test"; // as if the app ran under a systemd unit
const a = await import("../agents.mjs");
const AGENTS = fileURLToPath(new URL("../agents.mjs", import.meta.url));
try {
  console.log("1) ONLY UNDER SYSTEMD ON LINUX, AND ONLY WHERE IT WORKS");
  const yes = () => true, no = () => false;
  ok("Linux under a unit, systemd-run there and working: a scope", a.runScope({ platform: "linux", env: { INVOCATION_ID: "x" }, has: yes, probe: yes }) === true);
  ok("not under a unit (started from a terminal): none", a.runScope({ platform: "linux", env: {}, has: yes, probe: yes }) === false);
  ok("macOS or Windows: none", a.runScope({ platform: "darwin", env: { INVOCATION_ID: "x" }, has: yes, probe: yes }) === false && a.runScope({ platform: "win32", env: { INVOCATION_ID: "x" }, has: yes, probe: yes }) === false);
  ok("no systemd-run: none", a.runScope({ platform: "linux", env: { INVOCATION_ID: "x" }, has: no, probe: yes }) === false);
  ok("systemd-run there but refused (no user manager): none", a.runScope({ platform: "linux", env: { INVOCATION_ID: "x" }, has: yes, probe: no }) === false);
  ok("SYMBIOT_NO_SCOPE=1 or a sandbox: none", a.runScope({ platform: "linux", env: { INVOCATION_ID: "x", SYMBIOT_NO_SCOPE: "1" }, has: yes, probe: yes }) === false && a.runScope({ platform: "linux", env: { INVOCATION_ID: "x", SYMBIOT_SANDBOX: "1" }, has: yes, probe: yes }) === false);
  ok("a probe that throws: none", a.runScope({ platform: "linux", env: { INVOCATION_ID: "x" }, has: yes, probe: () => { throw new Error("x"); } }) === false);

  console.log("2) WHAT IS SPAWNED");
  const s = a.runSpawn("echo 'hi there' && true", "ab12cd34", true);
  ok("in a scope: systemd-run, named for the run, then the command through sh unchanged", s.file === "systemd-run" && !s.shell && s.args.includes("--scope") && s.args.includes("--user") && s.args.includes("--unit=symbiot-run-ab12cd34") && s.args.slice(-3).join("|") === "/bin/sh|-c|echo 'hi there' && true", s);
  const n = a.runSpawn("echo hi", "ab12cd34", false);
  ok("no scope: the command through the shell, as before", n.file === "echo hi" && n.shell === true && n.args.length === 0, n);

  if (!live) console.log("3) (skipped: no systemd user manager here)");
  else {
    console.log("3) A RUN STARTED BY TRACK SITS IN ITS OWN SCOPE");
    const lane = join(HOME, "lane"); mkdirSync(lane, { recursive: true });
    const e = a.track("scope test", "cat /proc/self/cgroup", lane);
    for (let i = 0; i < 50 && e.status === "running"; i++) await sleep(100);
    const log = readFileSync(join(lane, ".symbiot", "agent.log"), "utf8");
    ok("it ran", e.status === "done", e);
    ok("...in symbiot-run-<its id>.scope", log.includes(`symbiot-run-${e.id}.scope`), log.slice(-300));

    console.log("4) STOPPING THE APP'S SERVICE LEAVES A SCOPED RUN GOING, NOT A PLAIN ONE");
    const unit = "symbiot-runscope-test-" + Math.random().toString(36).slice(2, 8);
    const pids = join(HOME, "pids.json"), app = join(HOME, "app.mjs");
    writeFileSync(app, `import { spawn } from "node:child_process"; import { writeFileSync } from "node:fs";
const a = await import(${JSON.stringify(AGENTS)});
const go = (scope) => { const s = a.runSpawn("sleep 60", Math.random().toString(16).slice(2, 10), scope); const c = spawn(s.file, s.args, { shell: s.shell, detached: true, stdio: "ignore" }); c.unref(); return c.pid; };
writeFileSync(${JSON.stringify(pids)}, JSON.stringify({ scoped: go(true), plain: go(false) }));
setInterval(() => {}, 1000);
`);
    const r = spawnSync("systemd-run", ["--user", `--unit=${unit}`, "--quiet", "--collect", `--setenv=HOME=${HOME}`, process.execPath, app], { encoding: "utf8", timeout: 10000 });
    ok("the stand-in app started as a service", r.status === 0, r.stderr);
    for (let i = 0; i < 100 && !existsSync(pids); i++) await sleep(100);
    const P = JSON.parse(readFileSync(pids, "utf8"));
    await sleep(300);
    ok("both runs going", alive(P.scoped) && alive(P.plain), P);
    spawnSync("systemctl", ["--user", "stop", unit], { timeout: 15000 });
    await sleep(500);
    ok("the plain run died with the service (how runs were dropped)", !alive(P.plain), P);
    ok("the scoped run is still going", alive(P.scoped), P);
    try { process.kill(P.scoped, "SIGTERM"); } catch {}
    try { process.kill(P.plain, "SIGKILL"); } catch {}
  }
} finally {
  rmSync(HOME, { recursive: true, force: true });
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
