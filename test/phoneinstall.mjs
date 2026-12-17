// Put Symbiot on your phone (phoneinstall.mjs): the phones on adb read plainly, the newest
// Android build found on the releases, an install that downloads, installs and reads the
// version back from the phone, each failure in plain words with no raw Android code alone,
// Wi-Fi debugging paired with its code, Open it and pair over the existing pairing route,
// and "connected" only once the phone has asked. adb and GitHub are fakes here: no phone is touched.
//
//   node test/phoneinstall.mjs
//
import { mkdtempSync, mkdirSync, rmSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const HOME = mkdtempSync(join(tmpdir(), "symbiot-phoneinstall-"));
process.env.HOME = HOME; process.env.USERPROFILE = HOME; process.env.SYMBIOT_NO_ADB = "1";
mkdirSync(join(HOME, ".config", "symbiot"), { recursive: true });
let pass = 0, fail = 0;
const ok = (n, c, got) => { if (c) { pass++; console.log("  ✓ " + n); } else { fail++; console.log("  ✗ " + n + (got !== undefined ? "  got: " + JSON.stringify(got).slice(0, 600) : "")); } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const until = async (f, ms = 3000) => { for (const t = Date.now() + ms; Date.now() < t; await sleep(10)) if (f()) return true; return !!f(); };
const SRC = join(dirname(fileURLToPath(import.meta.url)), "..");
const P = await import("../phoneinstall.mjs");

// A fake phone behind a fake adb: what it says to each read, and what an install does.
function fakePhone(o = {}) {
  const ph = { serial: "R5CY12ABC", via: "cable", state: "device", name: "Galaxy A26 5G", has: "0.94.12", verify: "1", locked: false, asleep: false, install: "Success", pair: "Successfully paired to 192.168.0.245:37123 [guid=adb-R5CY]", ...o };
  const calls = [];
  const run = async (args) => {
    calls.push(args.join(" "));
    if (args[0] === "devices") return "List of devices attached\n" + (ph.gone ? "" : `${ph.serial}  ${ph.state} usb:1-1 product:a26xxeea model:SM_A266B device:a26x transport_id:3\n`);
    if (args[0] === "pair") { if (/Successfully/.test(ph.pair)) return ph.pair; const e = new Error("failed"); e.said = ph.pair; throw e; }
    if (args[0] === "mdns") return "List of discovered mdns services\nadb-R5CY-abc\t_adb-tls-connect._tcp\t192.168.0.245:43425\nadb-OTHER\t_adb-tls-connect._tcp\t192.168.0.99:40000\n";
    if (args[0] === "connect") { ph.serial = args[1]; return `connected to ${args[1]}`; }
    if (args[0] !== "-s") throw new Error("unexpected " + args.join(" "));
    const rest = args.slice(2).join(" ");
    if (rest === "shell settings get global device_name") return ph.name;
    if (rest === "shell getprop ro.product.marketname") return "";
    if (rest === "shell getprop ro.product.model") return "SM-A266B";
    if (rest === "shell dumpsys package co.symbiot.app") return ph.has ? `Packages:\n  Package [co.symbiot.app]\n    versionCode=9414 minSdk=26\n    versionName=${ph.has}\n` : "";
    if (rest === "shell settings get global verifier_verify_adb_installs") return ph.verify;
    if (rest === "shell dumpsys window policy") return `KeyguardServiceDelegate\n    showing=${ph.locked}\n    mShowingLockscreen=${ph.locked}\n`;
    if (rest === "shell dumpsys power") return `mWakefulness=${ph.asleep ? "Asleep" : "Awake"}\n`;
    if (args[2] === "uninstall") { ph.has = ""; return "Success"; }
    if (args[2] === "install") { await sleep(20); if (ph.install === "Success") { ph.has = ph.installs || "0.94.14"; return "Performing Streamed Install\nSuccess\n"; } const e = new Error("failed"); e.said = ph.install; throw e; }
    throw new Error("unexpected " + args.join(" "));
  };
  return { ph, calls, run };
}
const RELEASES = [
  { tag_name: "desktop-0.95.0", assets: [] },
  { tag_name: "apk-0.94.13", assets: [{ name: "symbiot-aarch64.apk", size: 11, browser_download_url: "https://example.test/0.94.13.apk" }] },
  { tag_name: "apk-0.94.14", assets: [{ name: "symbiot-0.94.14-aarch64.apk", size: 11, browser_download_url: "https://example.test/x.apk" }, { name: "symbiot-aarch64.apk", size: 11, browser_download_url: "https://example.test/0.94.14.apk" }] },
  { tag_name: "apk-0.95.0", draft: true, assets: [{ name: "symbiot-aarch64.apk", size: 11, browser_download_url: "https://example.test/draft.apk" }] },
];
function fakeFetch({ fail = false, slow = false } = {}) {
  const got = [];
  const fn = async (url, opt = {}) => {
    got.push(url);
    if (/api\.github\.com/.test(url)) return fail ? { ok: false, status: 503 } : { ok: true, status: 200, json: async () => RELEASES };
    const body = (async function* () { for (const part of ["symbiot", "-apk"]) { if (slow) await sleep(300); if (opt.signal && opt.signal.aborted) throw new Error("aborted"); yield Buffer.from(part); } })();
    return { ok: true, status: 200, body, headers: { get: (h) => (h === "content-length" ? "11" : null) } };
  };
  fn.got = got; return fn;
}
function fakeLink() {
  const L = { codes: [], pushed: 0, phones: [] };
  L.newCode = (o) => { L.codes.push(o); return {}; };
  L.adbLink = () => { L.pushed++; return []; };
  L.linkState = () => ({ role: "computer", phones: L.phones });
  return L;
}
const cfgStore = () => { let c = {}; return { load: () => JSON.parse(JSON.stringify(c)), save: (x) => { c = x; }, get: () => c }; };
let n = 0;
const make = (o = {}) => { const f = o.phone || fakePhone(o.ph), fetchFn = o.fetchFn || fakeFetch(), link = o.link || fakeLink(), cfg = o.cfg || cfgStore(), clock = o.clock || { t: Date.now() };
  const I = P.makeInstaller({ run: f.run, has: () => o.adb !== false, fetchFn, dir: join(HOME, "apk" + n++), link, now: () => clock.t, cfg });
  return { I, f, fetchFn, link, cfg, clock }; };

try {
  console.log("1) WHAT ADB AND ANDROID SAY, IN PLAIN WORDS");
  const ds = P.parseDevices("List of devices attached\nR5CY12ABC              device usb:1-1 product:a26 model:SM_A266B device:a26x transport_id:3\n192.168.0.245:43425    device product:a26 model:SM_A266B transport_id:4\nadb-R5CY-abc._adb-tls-connect._tcp device\nZY22   unauthorized usb:2-1 transport_id:5\n* daemon started successfully\n");
  ok("a cable's phone, a Wi-Fi one by address and one by its network name, and one not allowed yet", ds.length === 4 && ds[0].via === "cable" && ds[0].model === "SM A266B" && ds[1].via === "wifi" && ds[1].addr === "192.168.0.245" && ds[2].via === "wifi" && ds[3].state === "unauthorized", ds);
  const pp = P.installError("adb: failed to install x.apk: Failure [INSTALL_FAILED_VERIFICATION_FAILURE: Install not allowed]");
  ok("Play Protect's refusal: said plainly, as one to try again at the phone", pp.kind === "protect" && /Play Protect stopped it/.test(pp.text) && !/INSTALL_FAILED/.test(pp.text), pp);
  ok("signed by another build: offered as remove and install", P.installError("Failure [INSTALL_FAILED_UPDATE_INCOMPATIBLE: Package co.symbiot.app signatures do not match]").kind === "signed");
  ok("not allowed this computer: tap Allow", /tap Allow/.test(P.installError("error: device unauthorized.", "Pixel 7").text));
  const odd = P.installError("Failure [INSTALL_FAILED_DUPLICATE_PERMISSION: perm x]");
  ok("any other Android reason: in words, never the raw code", odd.kind === "other" && /duplicate permission/.test(odd.text) && !/INSTALL_FAILED/.test(odd.text), odd);
  ok("the phone's own name first, its model last", P.nameOf({ device: "Galaxy A26 5G", model: "SM-A266B" }) === "Galaxy A26 5G" && P.nameOf({ device: "null", market: "", model: "Pixel 7" }) === "Pixel 7" && P.nameOf({}) === "your phone");
  ok("the version read off the phone", P.versionOf("    versionCode=9414\n    versionName=0.94.14\n") === "0.94.14" && P.versionOf("") === "");
  ok("a locked phone, an asleep one", P.lockedOf("mShowingLockscreen=true") && !P.lockedOf("mShowingLockscreen=false") && P.asleepOf("mWakefulness=Asleep") && !P.asleepOf("mWakefulness=Awake"));
  const lr = await P.latestRelease({ fetchFn: fakeFetch() });
  ok("the newest Android build on the releases (no draft, no desktop tag), its plain file", lr.version === "0.94.14" && lr.url === "https://example.test/0.94.14.apk", lr);

  console.log("2) FIRST LOOK: NO PHONE, THEN A PHONE");
  { const { I, f } = make({ ph: { gone: true } });
    let s = await I.state();
    ok("no phone: none listed, the newest build named", s.adb && s.devices.length === 0 && s.latest.version === "0.94.14", s);
    f.ph.gone = false; s = await I.state();
    const d = s.devices[0];
    ok("a phone: its name, how it's connected, the Symbiot on it, whether Google checks installs", d && d.name === "Galaxy A26 5G" && d.via === "cable" && d.has === "0.94.12" && d.verify === "on" && !d.locked, d);
    ok("looking only reads the phone: devices, settings get, getprop, dumpsys", f.calls.every((c) => /^devices -l$|^-s \S+ shell (settings get|getprop|dumpsys) /.test(c)), f.calls);
    f.ph.verify = "0"; s = await I.state();
    ok("read again within 15 s: the same, not asked again", s.devices[0].verify === "on");
    s = await I.recheck(f.ph.serial);
    ok("I switched it off: check again reads it fresh", s.devices[0].verify === "off", s.devices[0]); }
  { const { I, f } = make({ adb: false }); const s = await I.state();
    ok("no adb on this computer: said, and nothing run", s.adb === false && !s.devices.length && !f.calls.length, s); }

  console.log("3) INSTALL: DOWNLOAD, INSTALL, THE VERSION READ BACK");
  { const { I, f, fetchFn } = make(); await I.state();
    let s = await I.install(f.ph.serial);
    ok("it starts at once, downloading", s.job && s.job.phase === "download", s.job);
    await until(() => ["done", "error"].includes(I._job().phase));
    s = await I.state();
    ok("installed: the version read back from the phone", s.job.phase === "done" && s.job.has === "0.94.14" && s.devices[0].has === "0.94.14", s.job);
    ok("downloaded from the release's own file, then installed with -r", fetchFn.got.includes("https://example.test/0.94.14.apk") && f.calls.some((c) => /^-s R5CY12ABC install -r .*symbiot-0\.94\.14-aarch64\.apk$/.test(c)), f.calls);
    ok("nothing opened on the phone by the install", !f.calls.some((c) => / am | input | monkey/.test(c)), f.calls);
    const n0 = fetchFn.got.length; await I.install(f.ph.serial); await until(() => ["done", "error"].includes(I._job().phase));
    ok("installing again uses the file already downloaded", fetchFn.got.filter((u) => /\.apk$/.test(u)).length === fetchFn.got.slice(0, n0).filter((u) => /\.apk$/.test(u)).length); }
  { const { I, f } = make({ ph: { install: "adb: failed to install /x.apk: Failure [INSTALL_FAILED_VERIFICATION_FAILURE: Install not allowed]" } });
    await I.install(f.ph.serial); await until(() => ["done", "error"].includes(I._job().phase));
    const s = await I.state();
    ok("Play Protect stopped it: the plain reason, kind protect (Try again, I'm at the phone)", s.job.phase === "error" && s.job.error.kind === "protect" && !/INSTALL_FAILED/.test(s.job.error.text), s.job);
    ok("…and it isn't retried by itself", f.calls.filter((c) => / install -r /.test(c)).length === 1); }
  { const { I, f } = make({ ph: { locked: true } });
    await I.install(f.ph.serial); await until(() => ["done", "error"].includes(I._job().phase));
    const s = await I.state();
    ok("locked, with Google checking installs: 'Unlock it, then Try again', and no install tried", s.job.error && s.job.error.kind === "locked" && /is locked\. Unlock it, then Try again/.test(s.job.error.text) && !f.calls.some((c) => / install /.test(c)), s.job); }
  { const { I, f } = make({ ph: { locked: true, verify: "0" } });
    await I.install(f.ph.serial); await until(() => ["done", "error"].includes(I._job().phase));
    ok("locked but Verify apps over USB off: it installs (nothing to tap)", I._job().phase === "done", I._job()); }
  { const { I, f } = make({ ph: { installs: "0.94.12" } });
    await I.install(f.ph.serial); await until(() => ["done", "error"].includes(I._job().phase));
    ok("Android says Success but the phone has another version: not called installed", I._job().phase === "error" && /reports Symbiot 0\.94\.12/.test(I._job().error.text), I._job()); }
  { const { I, f } = make({ ph: { install: "Failure [INSTALL_FAILED_UPDATE_INCOMPATIBLE: signatures do not match]" } });
    await I.install(f.ph.serial); await until(() => ["done", "error"].includes(I._job().phase));
    ok("signed differently: kind signed, nothing removed without the press", I._job().error.kind === "signed" && !f.calls.some((c) => / uninstall /.test(c)));
    f.ph.install = "Success"; await I.install(f.ph.serial, { remove: true }); await until(() => ["done", "error"].includes(I._job().phase));
    const ui = f.calls.findIndex((c) => / uninstall co\.symbiot\.app$/.test(c)), ii = f.calls.map((c, i) => [c, i]).filter(([c]) => / install -r /.test(c)).pop()[1];
    ok("Remove it and install: removed, then installed", I._job().phase === "done" && ui > 0 && ui < ii, f.calls); }
  { const { I, f } = make({ fetchFn: fakeFetch({ slow: true }) });
    await I.install(f.ph.serial); await sleep(100);
    const s = await I.cancel(); await sleep(400);
    ok("Cancel while it downloads: cancelled, nothing installed", s.job.phase === "cancelled" && I._job().phase === "cancelled" && !f.calls.some((c) => / install /.test(c)), I._job()); }
  { const { I, f } = make({ fetchFn: fakeFetch({ fail: true }) });
    const s0 = await I.state();
    ok("GitHub not answering: said, no version made up", !s0.latest && /503/.test(s0.latestErr), s0);
    await I.install(f.ph.serial); await until(() => ["done", "error"].includes(I._job().phase));
    ok("…and an install says it couldn't fetch the build", I._job().error.kind === "download" && /Couldn't fetch the newest build from GitHub/.test(I._job().error.text), I._job()); }

  console.log("4) OVER WI-FI: PAIR WITH THE PHONE'S CODE");
  { const { I, f } = make({ ph: { gone: true } });
    let s = await I.pair("192.168.0.245:37123", "12");
    ok("a code that isn't 6 digits: said, nothing run", s.pair && !s.pair.ok && !f.calls.some((c) => /^pair/.test(c)), s.pair);
    f.ph.pair = "Failed: Wrong password or connection was dropped.";
    s = await I.pair("192.168.0.245:37123", "123456");
    ok("a wrong code: 'That code didn't work…'", /That code didn't work/.test(s.pair.text), s.pair);
    f.ph.pair = "Successfully paired to 192.168.0.245:37123"; f.ph.gone = false;
    s = await I.pair("192.168.0.245:37123", "123456");
    ok("paired, then connected to the phone's debugging port it announces (not the pairing port)", s.pair.ok && f.calls.includes("connect 192.168.0.245:43425"), f.calls);
    ok("…and it shows over Wi-Fi at its address", s.devices[0].via === "wifi" && s.devices[0].addr === "192.168.0.245", s.devices[0]); }

  console.log("5) OPEN IT AND PAIR, THEN CONNECTED ONLY ONCE THE PHONE ASKS");
  { const clock = { t: Date.now() }, { I, f, link } = make({ clock });
    await I.state(); f.ph.has = "0.94.14";
    let r = await I.open(f.ph.serial);
    ok("on the cable: a new code for the cable (Pair a phone's route) and the link sent once", link.codes.length === 1 && link.codes[0].usb === true && link.pushed === 1, link);
    ok("not connected yet: waiting on the phone", r.install.opened && !r.install.connected, r.install);
    link.phones = [{ id: "a", name: "Galaxy A26", seen: clock.t - 60000, via: "wifi" }];
    ok("a phone that asked before the open doesn't count", !(await I.state()).connected);
    clock.t += 12000; link.phones[0].seen = clock.t - 1000;
    const s = await I.state();
    ok("it asked: connected, with the version and how", s.connected && s.connected.version === "0.94.14" && s.connected.via === "wifi" && s.connected.phone === "Galaxy A26 5G", s.connected);
    const c = make({ clock: { t: Date.now() } }), cfg = c.cfg; await c.I.state();
    const done = await c.I.finish();
    ok("Done: kept as done for this version, the block's state cleared", cfg.get().phoneInstall.done === "0.94.14" && done.done === "0.94.14" && !done.job && !done.opened, done); }
  { const clock = { t: Date.now() }, ph = fakePhone({ serial: "192.168.0.245:43425" }), { I, link } = make({ phone: ph, clock });
    const r = await I.open(ph.ph.serial);
    ok("over Wi-Fi: a code for the QR, nothing pushed to the phone", link.codes[0].usb === false && link.pushed === 0 && r.install.opened.via === "wifi", link);
    clock.t += 2 * 60000 + 1000;
    ok("no request within 2 minutes: said ('hasn't reached this computer yet')", (await I.state()).opened.late === true); }

  console.log("6) THE SETTINGS BLOCK");
  const UI = readFileSync(join(SRC, "ui", "js", "phone.mjs"), "utf8"), SV = readFileSync(join(SRC, "server.mjs"), "utf8");
  for (const w of ["Put Symbiot on your phone", "'Connect'", "'Install'", "'Open and pair'", "No phone found. Looking every few seconds", "By cable:", "Over Wi-Fi:", "Pair device with pairing code", "Install Symbiot ", "Update to ", "Try again, I&rsquo;m at the phone", "How to switch the check off", "Open it and pair", "Remove it and install", "I switched it off: check again", "Verify apps over USB is off: it won&rsquo;t ask.", "Be at your phone with it unlocked", "Tap <b>Approve</b> on your phone", "Installed, but it hasn&rsquo;t reached this computer yet", "Installing&hellip; ", "Downloading ", "installed &middot; checked on the phone", "Tap Build number 7 times".replace("Tap", "tap")])
    ok(`the block's words: ${w}`, UI.includes(w));
  ok("exactly one step marked current, for screen readers too", /aria-current='step'/.test(UI) && /n===step\?'cur'/.test(UI));
  ok("not on the phone itself: the block is only made off Android", /if\(!window\.SymbiotAndroid\)h\+="<div id='pinstall'><\/div>"/.test(UI));
  ok("the server: the install routes answer only on the computer", /startsWith\("\/api\/phone\/install"\)/.test(SV) && /role !== "computer"\) return json\(res, \{ error/.test(SV));
  const css = readFileSync(join(SRC, "ui", "style.mjs"), "utf8");
  ok("at phone width the steps stack and the main button runs full width", /@media \(max-width:560px\)\{\.pisteps\{flex-direction:column/.test(css) && /\.pimain\{flex:1 1 100%;width:100%/.test(css));
} finally { rmSync(HOME, { recursive: true, force: true }); }
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
