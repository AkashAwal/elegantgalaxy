// Syncs Instagram post images into the site from TWO possible sources that share one manifest:
//
//   node scripts/sync-instagram.mjs [--push]                  PC source  (Desktop\EG bannerts) — nightly Task Scheduler job
//   node scripts/sync-instagram.mjs --source=drive [--push]   Drive source — GitHub Action (works with the PC off)
//
// PC source folder: first CLI path argument, else $EG_INSTAGRAM_SRC, else the Desktop folder below.
// Drive source:     $GOOGLE_API_KEY + $DRIVE_FOLDER_ID (folder shared as "anyone with the link can view").
//
// NO DOUBLE POSTING: every manifest entry stores the md5 of the original file plus its source.
// A candidate from either source is skipped if the manifest already holds an entry from the OTHER
// source with the same md5 (identical file) or the same filename slug (e.g. Drive re-encoded it).
// Each run only adds/removes entries of its own source, so the two never delete each other's posts.
// Runs are idempotent: nothing new => no file changes => no commit.
//
// RULE: the site only shows product creatives and posters — never festive/occasion posts
// (Christmas, New Year, Holi, Diwali, Eid, etc.). They're skipped by filename (see FESTIVE below),
// for both sources. The image content itself is not inspected.
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { notifyFailure } from "./notify.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = path.join(ROOT, "public", "instagram");
const MANIFEST = path.join(ROOT, "src", "data", "instagram.json");
const PATHS = ["public/instagram", "src/data/instagram.json"];
const DEFAULT_SRC = path.join(os.homedir(), "OneDrive", "Desktop", "EG bannerts");
const DRIVE_API = process.env.DRIVE_API_BASE || "https://www.googleapis.com/drive/v3";
const MAX_WIDTH = 1080;
const EXTS = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const DRIVE_MIMES = new Set(["image/jpeg", "image/png", "image/webp"]);

const args = process.argv.slice(2);
const push = args.includes("--push");
const mode = args.includes("--source=drive") ? "drive" : "pc";
const pcSrc = args.find((a) => !a.startsWith("--")) || process.env.EG_INSTAGRAM_SRC || DEFAULT_SRC;

const logLines = [];
const log = (...m) => {
  const line = `[${new Date().toISOString()}] [${mode}] ${m.join(" ")}`;
  logLines.push(line);
  console.log(line);
};
const git = (...a) => execFileSync("git", a, { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
const lastLine = (e) => String(e.stderr || e.message).trim().split("\n").pop();
const md5 = (b) => createHash("md5").update(b).digest("hex");

// ── Festive filter ────────────────────────────────────────────────────────────
const FESTIVE = [
  "christmas", "xmas", "merry", "new year", "newyear", "happy new", "holi", "diwali", "deepavali",
  "dussehra", "dasara", "navratri", "durga", "ganesh", "ganpati", "raksha", "rakhi", "janmashtami",
  "eid", "ramadan", "ramzan", "bakrid", "muharram", "onam", "pongal", "sankranti", "lohri", "baisakhi",
  "easter", "halloween", "valentine", "thanksgiving", "independence", "republic day", "gandhi jayanti",
  "teachers day", "womens day", "mothers day", "fathers day", "festival", "festive", "greetings", "wishes",
];
const isFestive = (name) => {
  const n = ` ${path.parse(name).name.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()} `;
  return FESTIVE.some((k) => n.includes(` ${k} `) || n.includes(` ${k}s `));
};

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "post";
const slugOfFile = (file) => path.basename(file).replace(/\.[a-z0-9]+$/i, "").replace(/-[0-9a-f]{8}$/, "");
function altFrom(stem) {
  const t = stem.replace(/[_-]+/g, " ").replace(/\b(elegant galaxy|eg)\b/gi, "").replace(/\s+/g, " ").trim();
  return `Elegant Galaxy – ${t}`;
}

// ── Sources: each returns [{ name, date, md5, getBytes() }] ──────────────────
function listPc() {
  if (!fs.existsSync(pcSrc)) throw new Error(`Source folder not found: ${pcSrc}`);
  return fs.readdirSync(pcSrc, { withFileTypes: true })
    .filter((d) => d.isFile() && EXTS.has(path.extname(d.name).toLowerCase()))
    .map((d) => {
      const full = path.join(pcSrc, d.name);
      const bytes = fs.readFileSync(full);
      return { name: d.name, date: fs.statSync(full).mtimeMs, md5: md5(bytes), getBytes: async () => bytes };
    });
}

async function listDrive() {
  const key = process.env.GOOGLE_API_KEY;
  const folder = process.env.DRIVE_FOLDER_ID;
  if (!key || !folder) {
    log("GOOGLE_API_KEY / DRIVE_FOLDER_ID not set; nothing to do.");
    return null; // null = "source unavailable": leave existing entries untouched
  }
  const out = [];
  let pageToken = "";
  do {
    const u = new URL(`${DRIVE_API}/files`);
    u.searchParams.set("q", `'${folder}' in parents and trashed = false`);
    u.searchParams.set("fields", "nextPageToken, files(id,name,mimeType,modifiedTime,md5Checksum)");
    u.searchParams.set("pageSize", "200");
    u.searchParams.set("key", key);
    if (pageToken) u.searchParams.set("pageToken", pageToken);
    const res = await fetch(u);
    if (!res.ok) throw new Error(`Drive list failed: HTTP ${res.status} ${(await res.text()).slice(0, 200)}`);
    const data = await res.json();
    for (const f of data.files ?? []) {
      if (!DRIVE_MIMES.has(f.mimeType)) continue;
      out.push({
        name: f.name,
        date: Date.parse(f.modifiedTime) || 0,
        md5: f.md5Checksum, // lets us dedupe BEFORE downloading
        getBytes: async () => {
          const r = await fetch(`${DRIVE_API}/files/${f.id}?alt=media&key=${key}`);
          if (!r.ok) throw new Error(`Drive download failed for ${f.name}: HTTP ${r.status}`);
          return Buffer.from(await r.arrayBuffer());
        },
      });
    }
    pageToken = data.nextPageToken || "";
  } while (pageToken);
  return out;
}

// ── Core sync (idempotent) — returns true if our paths now differ from git ───
async function sync(sharp) {
  const existing = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, "utf8")) : [];
  const srcOf = (e) => e.source ?? "pc"; // legacy entries pre-date the field
  const others = existing.filter((e) => srcOf(e) !== mode);
  const mine = existing.filter((e) => srcOf(e) === mode);

  const found = mode === "drive" ? await listDrive() : listPc();
  if (found === null) return false;

  const otherHashes = new Set(others.map((e) => e.hash).filter(Boolean));
  const otherSlugs = new Set(others.map((e) => slugOfFile(e.file)));

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const next = [];
  for (const c of found.sort((a, b) => b.date - a.date)) {
    if (isFestive(c.name)) { log(`skipped festive: ${c.name}`); continue; }
    const stem = path.parse(c.name).name;
    if ((c.md5 && otherHashes.has(c.md5)) || otherSlugs.has(slug(stem))) {
      log(`skipped duplicate (already posted from the other source): ${c.name}`);
      continue;
    }
    const prev = mine.find((e) => e.hash === c.md5 && fs.existsSync(path.join(ROOT, "public", e.file)));
    if (prev) { next.push({ ...prev, date: c.date }); continue; }

    const bytes = await c.getBytes();
    const hash = c.md5 || md5(bytes);
    if (hash !== c.md5 && otherHashes.has(hash)) { log(`skipped duplicate: ${c.name}`); continue; }
    const outName = `${slug(stem)}-${hash.slice(0, 8)}${sharp ? ".webp" : path.extname(c.name).toLowerCase()}`;
    const outPath = path.join(OUT_DIR, outName);
    let width = 1080, height = 1350;
    if (sharp) {
      const info = await sharp(bytes).rotate().resize({ width: MAX_WIDTH, withoutEnlargement: true }).webp({ quality: 80 }).toFile(outPath);
      if (info.width && info.height) { width = info.width; height = info.height; }
    } else {
      fs.writeFileSync(outPath, bytes);
    }
    log(`added ${outName}`);
    next.push({ file: `/instagram/${outName}`, alt: altFrom(stem), width, height, hash, source: mode, date: c.date });
  }

  const final = [...others, ...next].sort((a, b) => (b.date ?? 0) - (a.date ?? 0));

  // Remove outputs that no entry references any more.
  const keep = new Set(final.map((e) => path.basename(e.file)));
  for (const f of fs.readdirSync(OUT_DIR)) {
    if (!keep.has(f)) { fs.unlinkSync(path.join(OUT_DIR, f)); log(`removed ${f}`); }
  }

  const json = JSON.stringify(final, null, 2) + "\n";
  const current = fs.existsSync(MANIFEST) ? fs.readFileSync(MANIFEST, "utf8") : "";
  if (json !== current) {
    fs.mkdirSync(path.dirname(MANIFEST), { recursive: true });
    fs.writeFileSync(MANIFEST, json);
    log(`manifest updated (${final.length} images)`);
  }
  return git("status", "--porcelain", "--", ...PATHS) !== "";
}

// ── Commit & push; on a push race, discard our own output and re-sync ────────
let failure = null; // reason shown in the failure email
const BRANCH = "main";
const pull = () => git("pull", "--rebase", "--autostash", "origin", BRANCH);

async function main(sharp) {
  for (let round = 1; round <= 3; round++) {
    const changed = await sync(sharp);
    if (!changed) { log("No changes."); return 0; }
    if (!push) { log("Changes ready (run with --push to commit and push)."); return 0; }

    git("add", "-A", "--", ...PATHS);
    git("commit", "-m", `chore: sync instagram posts (${mode})`, "--", ...PATHS);
    log("committed");
    try { git("push"); log("pushed"); return 0; } catch (e) {
      log(`push failed: ${lastLine(e)}`);
    }
    try {
      pull();
      git("push");
      log("pushed after rebase");
      return 0;
    } catch (e) {
      log(`rebase/push failed (${lastLine(e)}); re-syncing on top of remote`);
      try { git("rebase", "--abort"); } catch {}
      git("reset", "--mixed", "HEAD~1");
      git("checkout", "--", ...PATHS);
      try { git("clean", "-fdq", "--", "public/instagram"); } catch {}
      pull();
    }
  }
  failure = "Could not push after 3 attempts (a conflicting change kept landing on the remote).";
  log(failure);
  return 1;
}

// ── Single-instance lock (a stale lock older than 30 min is ignored) ─────────
const lock = path.join(os.tmpdir(), `eg-instagram-sync-${mode}.lock`);
try {
  if (fs.existsSync(lock) && Date.now() - fs.statSync(lock).mtimeMs < 30 * 60 * 1000) {
    log("Another sync is running; exiting.");
    process.exit(0);
  }
  fs.writeFileSync(lock, String(process.pid));
} catch {}
process.on("exit", () => { try { fs.unlinkSync(lock); } catch {} });

let sharp = null;
try { sharp = (await import("sharp")).default; sharp.cache(false); /* Windows: don't hold files open */ } catch { log("sharp not available; copying files unresized."); }

try {
  process.exitCode = await main(sharp);
} catch (e) {
  failure = e.message;
  log("FAILED:", e.message);
  process.exitCode = 1;
}
if (process.exitCode) await notifyFailure(mode, failure ?? "The sync did not complete (see log below).", logLines, log);
