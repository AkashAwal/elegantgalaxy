// Tiny dependency-free failure-email helper for the Instagram sync (SMTP over TLS, e.g. Gmail).
//
// Config comes from env vars (EG_MAIL_USER, EG_MAIL_PASS, EG_MAIL_TO) or, on the PC, from
// %LOCALAPPDATA%\eg-sync\mail.json — written by scripts/setup-failure-email.ps1 so the address and
// app password never live in the repo. No config => notifications are silently skipped.
//
//   node scripts/notify.mjs --test     sends a test email using the saved config
import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import tls from "node:tls";
import { pathToFileURL } from "node:url";

export const stateDir = () =>
  process.env.EG_SYNC_STATE_DIR || path.join(process.env.LOCALAPPDATA || os.tmpdir(), "eg-sync");

export function loadMailConfig() {
  const e = process.env;
  let c = null;
  if (e.EG_MAIL_USER && e.EG_MAIL_PASS && e.EG_MAIL_TO) {
    c = { user: e.EG_MAIL_USER, pass: e.EG_MAIL_PASS, to: e.EG_MAIL_TO };
  } else {
    try { c = JSON.parse(fs.readFileSync(path.join(stateDir(), "mail.json"), "utf8")); } catch { return null; }
  }
  if (!c?.user || !c?.pass || !c?.to) return null;
  return {
    ...c,
    host: e.EG_SMTP_HOST || c.host || "smtp.gmail.com",
    port: Number(e.EG_SMTP_PORT || c.port || 465),
    secure: (e.EG_SMTP_SECURE ?? "1") !== "0",
  };
}

const b64 = (s) => Buffer.from(s, "utf8").toString("base64");

export function sendMail(cfg, subject, text) {
  return new Promise((resolve, reject) => {
    const sock = cfg.secure
      ? tls.connect({ host: cfg.host, port: cfg.port, servername: cfg.host })
      : net.connect({ host: cfg.host, port: cfg.port });
    let buf = "";
    const waiters = [];
    const done = (err) => { sock.destroy(); if (err) reject(err); else resolve(); };
    sock.setTimeout(20000, () => done(new Error("SMTP timeout")));
    sock.on("error", done);
    sock.on("data", (d) => {
      buf += d.toString("utf8");
      const lines = buf.split("\r\n").filter(Boolean);
      if (buf.endsWith("\r\n") && /^\d{3} /.test(lines[lines.length - 1] ?? "") && waiters.length) {
        const r = buf; buf = ""; waiters.shift()(r);
      }
    });
    const reply = () => new Promise((r) => waiters.push(r));
    const cmd = async (line, expect) => {
      if (line !== null) sock.write(line + "\r\n");
      const r = await reply();
      if (!r.startsWith(String(expect))) throw new Error(`SMTP: expected ${expect}, got "${r.trim().slice(0, 120)}"`);
    };
    (async () => {
      await cmd(null, 220);
      await cmd(`EHLO ${os.hostname().replace(/[^\w.-]/g, "") || "localhost"}`, 250);
      await cmd("AUTH LOGIN", 334);
      await cmd(b64(cfg.user), 334);
      await cmd(b64(cfg.pass), 235);
      await cmd(`MAIL FROM:<${cfg.user}>`, 250);
      await cmd(`RCPT TO:<${cfg.to}>`, 250);
      await cmd("DATA", 354);
      const body = text.replace(/\r?\n/g, "\r\n").replace(/^\./gm, "..");
      const msg = [
        `From: EG Site Sync <${cfg.user}>`,
        `To: ${cfg.to}`,
        `Subject: ${subject.replace(/[^\x20-\x7e]/g, "-")}`,
        `Date: ${new Date().toUTCString()}`,
        "MIME-Version: 1.0",
        "Content-Type: text/plain; charset=utf-8",
        "Content-Transfer-Encoding: base64",
        "",
        Buffer.from(body, "utf8").toString("base64").replace(/(.{76})/g, "$1\r\n"),
      ].join("\r\n");
      await cmd(msg + "\r\n.", 250);
      sock.write("QUIT\r\n");
      done();
    })().catch(done);
  });
}

/** Emails a failure report, at most once per 12 hours (the PC job also fires at every logon). */
export async function notifyFailure(source, reason, logTail, log = console.log) {
  const cfg = loadMailConfig();
  if (!cfg) { log("failure email not configured; skipping."); return; }
  const stamp = path.join(stateDir(), "last-failure-mail.txt");
  try {
    const last = Number(fs.readFileSync(stamp, "utf8"));
    if (Date.now() - last < 12 * 3600 * 1000) { log("failure email suppressed (sent within the last 12h)."); return; }
  } catch {}
  const subject = `[EG Instagram sync] FAILED (${source})`;
  const text = [
    `The Instagram sync (${source} source) failed on ${os.hostname()} at ${new Date().toISOString()}.`,
    "",
    `Reason: ${reason}`,
    "",
    "Recent log:",
    ...logTail.slice(-15),
    "",
    "New posts will not appear on the site until this is fixed. It retries automatically at the next run.",
  ].join("\n");
  try {
    await sendMail(cfg, subject, text);
    fs.mkdirSync(stateDir(), { recursive: true });
    fs.writeFileSync(stamp, String(Date.now()));
    log(`failure email sent to ${cfg.to}`);
  } catch (e) {
    log(`failure email could not be sent: ${e.message}`);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href && process.argv.includes("--test")) {
  const cfg = loadMailConfig();
  if (!cfg) { console.error("No mail config found. Run scripts/setup-failure-email.ps1 first."); process.exit(1); }
  sendMail(cfg, "[EG Instagram sync] test email", "If you can read this, failure emails are working.")
    .then(() => console.log(`Test email sent to ${cfg.to}.`))
    .catch((e) => { console.error("Failed:", e.message); process.exit(1); });
}
