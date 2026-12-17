// symbiot — Put Symbiot on your phone (Settings → Your phone): find a phone on adb (a cable, or
// Wi-Fi debugging paired here with its code), install the newest Android build from the release on
// it, read the version back from the phone, then open it with the pairing link (a cable) or show
// the QR (Wi-Fi), and call it connected only once a request from the phone has come in.
// Why (17 Dec 2026): the app wasn't on the user's phone for weeks. Tapping the downloaded file
// failed, and an adb install was stopped by Google Play Protect's "Install anyway" box, which timed
// out with nobody at the phone. So the step that needs a hand on the phone is said before it
// starts (be at it, unlocked; or switch off Developer options → Verify apps over USB, which this
// only reads, never changes), and each failure names its cause and its fix in plain words.
// Pressing Install here is the user's yes, given at this computer: nothing reaches the phone
// without a press, and nothing is retried in a loop. Only reads (devices, getprop, settings get,
// dumpsys) run on their own, every few seconds while the block is on screen.
import { execFile } from "node:child_process";
import { join } from "node:path";
import { mkdirSync, statSync, renameSync, unlinkSync, createWriteStream } from "node:fs";
import { CONFIG_DIR, hasCmd, loadConfig, saveConfig, semverGt } from "./core.mjs";

const PKG = "co.symbiot.app", REPO = "GAWdessey/symbiot", ASSET = "symbiot-aarch64.apk";
const INFO_MS = 15000, LATEST_MS = 10 * 60000, INSTALL_MS = 3 * 60000, OPEN_MS = 2 * 60000;
// a phone over Wi-Fi debugging: host:port, or the name adb gives one it found by mDNS
const isWifi = (s) => /:\d+$/.test(s) || /\._adb-tls-connect\._tcp\.?$/.test(s);

// adb, without blocking the app: resolves with its output, rejects with what it said
function adbExec(args, { timeout = 10000 } = {}) {
  return new Promise((res, rej) => execFile(process.env.SYMBIOT_ADB_BIN || "adb", args, { encoding: "utf8", timeout, maxBuffer: 8 << 20 }, (err, out, errOut) => {
    if (err) { err.said = `${out || ""}\n${errOut || ""}`.trim() || err.message; return rej(err); }
    res(`${out || ""}${errOut ? "\n" + errOut : ""}`);
  }));
}

// `adb devices -l` → [{ serial, state, via: cable|wifi, addr }]
function parseDevices(out) {
  return String(out || "").split("\n").slice(1).map((l) => l.trim()).filter(Boolean).map((l) => {
    const [serial, state = ""] = l.split(/\s+/), model = (l.match(/\bmodel:(\S+)/) || [])[1] || "";
    const via = isWifi(serial) ? "wifi" : "cable", addr = via === "wifi" ? (serial.match(/^([\d.]+):\d+$/) || [])[1] || "" : "";
    return { serial, state, via, ...(addr ? { addr } : {}), ...(model ? { model: model.replace(/_/g, " ") } : {}) };
  }).filter((d) => d.serial && !/^\*/.test(d.serial) && d.state !== "no");
}
// Android's answer to an install, in plain words: { kind, text }. Never the raw code alone.
function installError(said, name = "your phone") {
  const s = String(said || "");
  if (/INSTALL_FAILED_VERIFICATION_FAILURE|Install not allowed|INSTALL_FAILED_REJECTED_BY_BUILDTYPE|PACKAGE_VERIFICATION/i.test(s)) return { kind: "protect", text: "Google's Play Protect stopped it: nobody tapped 'Install anyway' in time." };
  if (/INSTALL_FAILED_UPDATE_INCOMPATIBLE|signatures do not match/i.test(s)) return { kind: "signed", text: "The Symbiot on your phone was signed by a different build, so it can't be updated in place. Removing it deletes its pairing and anything not yet sent." };
  if (/unauthori[sz]ed/i.test(s)) return { kind: "unauth", text: `${name} hasn't allowed this computer. On the phone, tap Allow on 'Allow USB debugging?'` };
  if (/INSTALL_FAILED_INSUFFICIENT_STORAGE|not enough space/i.test(s)) return { kind: "other", text: `${name} is out of space: free up about 200 MB on it, then Try again.` };
  if (/INSTALL_FAILED_USER_RESTRICTED/i.test(s)) return { kind: "other", text: `${name} said no to installs from this computer. In Developer options, switch on Install via USB, then Try again.` };
  if (/INSTALL_FAILED_NO_MATCHING_ABIS/i.test(s)) return { kind: "other", text: `This build is for 64-bit ARM phones, and ${name} isn't one.` };
  if (/INSTALL_FAILED_ABORTED|INSTALL_CANCELED_BY_USER/i.test(s)) return { kind: "protect", text: "The install was turned down on the phone, or its box closed before anyone tapped it." };
  if (/device offline|no devices|not found/i.test(s)) return { kind: "gone", text: `${name} went away from this computer during the install. Plug it in or reconnect it, then Try again.` };
  if (/timed? ?out|ETIMEDOUT|SIGTERM/i.test(s)) return { kind: "protect", text: "The phone didn't answer in time: if Google showed 'Install anyway', nobody tapped it." };
  const code = (s.match(/INSTALL_FAILED_([A-Z_]+)/) || [])[1];
  return { kind: "other", text: code ? `Android stopped it: ${code.toLowerCase().replace(/_/g, " ")}.` : `The install didn't finish${s.trim() ? `: ${s.trim().split("\n").pop().slice(0, 160)}` : "."}` };
}
const versionOf = (dump) => (String(dump || "").match(/versionName=(\S+)/) || [])[1] || "";
// the phone's own name for itself ("Galaxy A26 5G", "Pixel 7"), else its model
function nameOf({ device = "", market = "", model = "" } = {}) {
  for (const n of [device, market, model]) { const t = String(n || "").trim(); if (t && t !== "null" && !/^\[?\]?$/.test(t)) return t; }
  return "your phone";
}
const lockedOf = (win) => /(?:mShowingLockscreen|mDreamingLockscreen|mKeyguardShowing|isKeyguardShowing|keyguardShowing|mIsShowing)=true/.test(String(win || ""));
const asleepOf = (power) => /mWakefulness=(?:Asleep|Dozing)/.test(String(power || ""));

// The newest Android build on the releases: { version, url, size }
async function latestRelease({ fetchFn = fetch } = {}) {
  const r = await fetchFn(`https://api.github.com/repos/${REPO}/releases?per_page=20`, { headers: { accept: "application/vnd.github+json", "user-agent": "symbiot" } });
  if (!r.ok) throw new Error(`GitHub answered ${r.status}`);
  const list = await r.json();
  const rel = (list || []).filter((x) => !x.draft && !x.prerelease && /^apk-\d+\.\d+\.\d+$/.test(x.tag_name || "")).map((x) => ({ x, v: x.tag_name.slice(4) }))
    .sort((a, b) => (semverGt(a.v, b.v) ? -1 : semverGt(b.v, a.v) ? 1 : 0))[0];
  if (!rel) throw new Error("no Android build on the releases");
  const a = (rel.x.assets || []).find((y) => y.name === ASSET) || (rel.x.assets || []).find((y) => /aarch64\.apk$/.test(y.name || ""));
  if (!a) throw new Error(`release ${rel.x.tag_name} has no Android file`);
  return { version: rel.v, url: a.browser_download_url, size: a.size || 0 };
}

function makeInstaller({ run = adbExec, has = () => process.env.SYMBIOT_NO_ADB !== "1" && hasCmd(process.env.SYMBIOT_ADB_BIN || "adb"), fetchFn = fetch, dir = join(CONFIG_DIR, "apk"), link = null, now = () => Date.now(), cfg = { load: loadConfig, save: saveConfig } } = {}) {
  const info = new Map(); // serial -> { at, name, has, verify, locked, asleep }
  let latest = null, latestAt = 0, latestErr = "", job = null, opened = null, pairMsg = null;
  const L = async () => link || (link = await import("./phone.mjs"));

  async function readInfo(d, fresh = false) {
    const c = info.get(d.serial);
    if (c && !fresh && now() - c.at < INFO_MS) return c;
    const sh = async (...a) => { try { return String(await run(["-s", d.serial, "shell", ...a], { timeout: 6000 })).trim(); } catch { return ""; } };
    const [device, market, model, dump, verify, win, power] = await Promise.all([sh("settings", "get", "global", "device_name"), sh("getprop", "ro.product.marketname"), sh("getprop", "ro.product.model"),
      sh("dumpsys", "package", PKG), sh("settings", "get", "global", "verifier_verify_adb_installs"), sh("dumpsys", "window", "policy"), sh("dumpsys", "power")]);
    const v = { at: now(), name: nameOf({ device, market, model: model || d.model }), has: versionOf(dump), verify: verify === "0" ? "off" : "on", locked: lockedOf(win), asleep: asleepOf(power) };
    info.set(d.serial, v); return v;
  }
  async function getLatest(fresh = false) {
    if (latest && !fresh && now() - latestAt < LATEST_MS) return latest;
    try { latest = await latestRelease({ fetchFn }); latestAt = now(); latestErr = ""; } catch (e) { latestErr = String(e.message || e); latestAt = now(); }
    return latest;
  }
  async function devices(fresh = false) {
    let out = ""; try { out = await run(["devices", "-l"], { timeout: 6000 }); } catch { return []; }
    const list = parseDevices(out);
    for (const d of list) if (d.state === "device") Object.assign(d, await readInfo(d, fresh)); else d.name = d.model || "your phone";
    for (const s of info.keys()) if (!list.some((d) => d.serial === s)) info.delete(s);
    return list.map(({ at, ...d }) => d);
  }
  // What the block shows: the phones on adb, the newest build, the install under way or its end,
  // and once the app was opened, whether a request from the phone has come in since.
  async function state({ fresh = false } = {}) {
    const adb = has();
    const [lt, list] = await Promise.all([getLatest(), adb ? devices(fresh) : []]);
    let connected = null;
    if (opened) {
      const ls = (await L()).linkState(), p = (ls.phones || []).filter((x) => x.seen && x.seen >= opened.at).sort((a, b) => b.seen - a.seen)[0];
      if (p) connected = { name: p.name, seen: p.seen, via: p.via || "", version: opened.version, phone: opened.name };
      else if (now() - opened.at > OPEN_MS) opened.late = true;
    }
    const done = (cfg.load().phoneInstall || {}).done || "";
    return { adb, devices: list, ...(lt ? { latest: { version: lt.version, size: lt.size } } : {}), ...(latestErr && !lt ? { latestErr } : {}),
      ...(job ? { job: pub(job) } : {}), ...(opened ? { opened: { serial: opened.serial, via: opened.via, at: opened.at, ...(opened.late && !connected ? { late: true } : {}) } } : {}),
      ...(connected ? { connected } : {}), ...(pairMsg ? { pair: pairMsg } : {}), ...(done ? { done } : {}) };
  }
  const pub = (j) => ({ serial: j.serial, version: j.version, phase: j.phase, started: j.started, got: j.got, total: j.total, ...(j.error ? { error: j.error } : {}), ...(j.has ? { has: j.has } : {}) });

  // Wi-Fi debugging: pair with the code the phone shows, then connect to the phone's debugging port.
  async function pair(address, code) {
    const a = String(address || "").trim(), c = String(code || "").trim();
    if (!/^[\w.-]+:\d{2,5}$/.test(a)) { pairMsg = { ok: false, text: "Type the address the phone shows under Pair device with pairing code, like 192.168.0.245:37123." }; return state(); }
    if (!/^\d{6}$/.test(c)) { pairMsg = { ok: false, text: "The code is the 6 digits the phone shows under Pair device with pairing code." }; return state(); }
    let out = ""; try { out = await run(["pair", a, c], { timeout: 20000 }); } catch (e) { out = e.said || String(e.message || ""); }
    if (!/Successfully paired/i.test(out)) { pairMsg = { ok: false, text: "That code didn't work. The code changes each time you open Pair device: use the one on screen now." }; return state(); }
    pairMsg = { ok: true, text: "Paired with the phone's Wi-Fi debugging." };
    const host = a.split(":")[0];
    try { // the debugging port isn't the pairing port: the phone says it on the network
      const svc = await run(["mdns", "services"], { timeout: 6000 }), m = String(svc).split("\n").map((l) => l.match(/_adb-tls-connect\._tcp\.?\s+([\d.]+):(\d+)/)).find((x) => x && x[1] === host);
      if (m) await run(["connect", `${m[1]}:${m[2]}`], { timeout: 10000 });
    } catch {}
    return state({ fresh: true });
  }
  // Install (or update) the newest build on that phone: download, install, read the version back.
  function install(serial, { remove = false } = {}) {
    if (job && (job.phase === "download" || job.phase === "install")) return state();
    const s = String(serial || ""); job = { serial: s, phase: "download", started: now(), got: 0, total: 0, ctl: new AbortController() };
    pairMsg = null; opened = null;
    const j = job;
    (async () => {
      const d = (await devices(true)).find((x) => x.serial === s);
      if (!d || d.state !== "device") { j.phase = "error"; j.error = d && d.state === "unauthorized" ? installError("unauthorized", d.name) : { kind: "gone", text: "That phone isn't on this computer any more. Plug it in or reconnect it, then Try again." }; return; }
      if (d.verify !== "off" && (d.locked || d.asleep)) { j.phase = "error"; j.error = { kind: "locked", text: `${d.name} is locked. Unlock it, then Try again.` }; return; }
      const lt = await getLatest(true);
      if (!lt) { j.phase = "error"; j.error = { kind: "download", text: `Couldn't fetch the newest build from GitHub: ${latestErr || "no answer"}.` }; return; }
      j.version = lt.version; j.total = lt.size;
      let file;
      try { file = await download(lt, j); } catch (e) {
        j.phase = j.ctl.signal.aborted ? "cancelled" : "error"; if (!j.ctl.signal.aborted) j.error = { kind: "download", text: `Couldn't fetch the ${lt.version} build from GitHub: ${String(e.message || e).slice(0, 160)}.` }; return;
      }
      if (j.ctl.signal.aborted) { j.phase = "cancelled"; return; }
      j.phase = "install";
      if (remove) { try { await run(["-s", s, "uninstall", PKG], { timeout: 30000 }); } catch {} }
      let out = ""; try { out = await run(["-s", s, "install", "-r", file], { timeout: INSTALL_MS }); } catch (e) { out = e.said || String(e.message || ""); }
      if (!/^\s*Success\s*$/m.test(out)) { j.phase = "error"; j.error = installError(out, d.name); return; }
      const back = await readInfo(d, true);
      if (back.has !== lt.version) { j.phase = "error"; j.error = { kind: "other", text: `Android said it installed, but ${d.name} reports ${back.has ? `Symbiot ${back.has}` : "no Symbiot"}. Try again.` }; return; }
      j.phase = "done"; j.has = back.has;
    })().catch((e) => { j.phase = "error"; j.error = { kind: "other", text: `The install stopped: ${String(e.message || e).slice(0, 160)}.` }; });
    return state();
  }
  async function download(lt, j) {
    mkdirSync(dir, { recursive: true });
    const file = join(dir, `symbiot-${lt.version}-aarch64.apk`);
    try { if (lt.size && statSync(file).size === lt.size) { j.got = lt.size; return file; } } catch {}
    const r = await fetchFn(lt.url, { signal: j.ctl.signal, redirect: "follow" });
    if (!r.ok || !r.body) throw new Error(`GitHub answered ${r.status}`);
    j.total = Number(r.headers.get("content-length")) || lt.size || 0;
    const part = `${file}.part`, out = createWriteStream(part);
    try {
      for await (const chunk of r.body) { if (j.ctl.signal.aborted) throw new Error("cancelled"); j.got += chunk.length; if (!out.write(chunk)) await new Promise((res) => out.once("drain", res)); }
      await new Promise((res, rej) => out.end((e) => (e ? rej(e) : res())));
    } catch (e) { out.destroy(); try { unlinkSync(part); } catch {} throw e; }
    if (j.total && statSync(part).size !== j.total) { try { unlinkSync(part); } catch {} throw new Error("the download came in short"); }
    renameSync(part, file); return file;
  }
  function cancel() { if (job && job.phase === "download") { job.ctl.abort(); job.phase = "cancelled"; } return state(); }
  // Open it and pair: on a cable, a new code goes to the phone with the link (phone.mjs adbLink, the
  // route Pair a phone already takes, so it asks "Link to <this computer>?" once); over Wi-Fi the QR shows.
  async function open(serial) {
    const s = String(serial || ""), list = await devices(true), d = list.find((x) => x.serial === s);
    const ph = await L(), via = d ? d.via : "wifi";
    opened = { serial: s, via, at: now(), version: (d && d.has) || (job && job.has) || "", name: (d && d.name) || "your phone" };
    ph.newCode({ usb: via === "cable" });
    if (via === "cable") { try { ph.adbLink(); } catch {} }
    return { link: ph.linkState(), install: await state() };
  }
  function recheck(serial) { info.delete(String(serial || "")); return state({ fresh: true }); }
  function finish() { const c = cfg.load(); c.phoneInstall = { ...(c.phoneInstall || {}), done: (latest && latest.version) || "" }; cfg.save(c); job = null; opened = null; pairMsg = null; return state(); }
  return { state, pair, install, cancel, open, recheck, finish, _job: () => job };
}

const installer = makeInstaller();
export { installer, makeInstaller, parseDevices, installError, versionOf, nameOf, lockedOf, asleepOf, latestRelease, isWifi, PKG };
