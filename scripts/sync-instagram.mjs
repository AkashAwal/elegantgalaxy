// Syncs Instagram post images from a local folder into the site.
//
//   node scripts/sync-instagram.mjs            sync files + manifest only
//   node scripts/sync-instagram.mjs --push     ...then commit and push (what the nightly task runs)
//
// Source folder: first CLI path argument, else $EG_INSTAGRAM_SRC, else the Desktop folder below.
// Idempotent: output names embed a content hash, so a second run with nothing new changes nothing
// and makes no commit. Removing an image from the source folder removes it from the site.
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = path.join(ROOT, "public", "instagram");
const MANIFEST = path.join(ROOT, "src", "data", "instagram.json");
const DEFAULT_SRC = path.join(os.homedir(), "OneDrive", "Desktop", "EG bannerts");
const MAX_WIDTH = 1080;
const EXTS = new Set([".jpg", ".jpeg", ".png", ".webp"]);

const args = process.argv.slice(2);
const push = args.includes("--push");
const src = args.find((a) => !a.startsWith("--")) || process.env.EG_INSTAGRAM_SRC || DEFAULT_SRC;

const log = (...m) => console.log(`[${new Date().toISOString()}]`, ...m);

// ── Single-instance lock (a stale lock older than 30 min is ignored) ──────────
const lock = path.join(os.tmpdir(), "eg-instagram-sync.lock");
try {
  if (fs.existsSync(lock) && Date.now() - fs.statSync(lock).mtimeMs < 30 * 60 * 1000) {
    log("Another sync is running; exiting.");
    process.exit(0);
  }
  fs.writeFileSync(lock, String(process.pid));
} catch {}
const release = () => { try { fs.unlinkSync(lock); } catch {} };
process.on("exit", release);

let sharp = null;
try { sharp = (await import("sharp")).default; } catch { log("sharp not available; copying files unresized."); }

const git = (...a) => execFileSync("git", a, { cwd: ROOT, encoding: "utf8" }).trim();

function altFrom(stem) {
  const t = stem.replace(/[_-]+/g, " ").replace(/\b(elegant galaxy|eg)\b/gi, "").replace(/\s+/g, " ").trim();
  return `Elegant Galaxy – ${t}`;
}
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "post";

if (!fs.existsSync(src)) {
  log(`Source folder not found: ${src}`);
  process.exit(1);
}

// ── Build the desired set ─────────────────────────────────────────────────────
// RULE: the site only shows product creatives and posters — never festive/occasion posts
// (Christmas, New Year, Holi, Diwali, Eid, etc.). They are skipped by filename, so name festive
// files accordingly (e.g. "Diwali sale eg.jpg"); the image content itself is not inspected.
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

const files = fs.readdirSync(src, { withFileTypes: true })
  .filter((d) => d.isFile() && EXTS.has(path.extname(d.name).toLowerCase()))
  .filter((d) => {
    if (!isFestive(d.name)) return true;
    log(`skipped festive: ${d.name}`);
    return false;
  })
  .map((d) => {
    const full = path.join(src, d.name);
    return { name: d.name, full, mtime: fs.statSync(full).mtimeMs };
  })
  .sort((a, b) => b.mtime - a.mtime);

fs.mkdirSync(OUT_DIR, { recursive: true });
const ext = sharp ? ".webp" : null;
const entries = [];

for (const f of files) {
  const bytes = fs.readFileSync(f.full);
  const hash = createHash("sha1").update(bytes).digest("hex").slice(0, 8);
  const stem = path.parse(f.name).name;
  const outName = `${slug(stem)}-${hash}${ext ?? path.extname(f.name).toLowerCase()}`;
  const outPath = path.join(OUT_DIR, outName);
  if (!fs.existsSync(outPath)) {
    if (sharp) {
      await sharp(bytes).rotate().resize({ width: MAX_WIDTH, withoutEnlargement: true }).webp({ quality: 80 }).toFile(outPath);
    } else {
      fs.writeFileSync(outPath, bytes);
    }
    log(`added ${outName}`);
  }
  // Real dimensions so the site can render posts uncropped (Instagram uses 4:5, 1:1, 1.91:1).
  let width = 1080, height = 1350;
  if (sharp) {
    const m = await sharp(outPath).metadata();
    if (m.width && m.height) { width = m.width; height = m.height; }
  }
  entries.push({ file: `/instagram/${outName}`, alt: altFrom(stem), width, height });
}

// Remove outputs whose source is gone.
const keep = new Set(entries.map((e) => path.basename(e.file)));
for (const existing of fs.readdirSync(OUT_DIR)) {
  if (!keep.has(existing)) {
    fs.unlinkSync(path.join(OUT_DIR, existing));
    log(`removed ${existing}`);
  }
}

// Manifest: no timestamps, so it only changes when the image set changes.
const json = JSON.stringify(entries, null, 2) + "\n";
const current = fs.existsSync(MANIFEST) ? fs.readFileSync(MANIFEST, "utf8") : "";
if (json !== current) {
  fs.mkdirSync(path.dirname(MANIFEST), { recursive: true });
  fs.writeFileSync(MANIFEST, json);
  log(`manifest updated (${entries.length} images)`);
}

// ── Commit & push (only our own paths; unrelated work is left alone) ─────────
const paths = ["public/instagram", "src/data/instagram.json"];
const changed = git("status", "--porcelain", "--", ...paths);
if (!changed) {
  log("No changes.");
  process.exit(0);
}
if (!push) {
  log("Changes ready (run with --push to commit and push):\n" + changed);
  process.exit(0);
}

git("add", "-A", "--", ...paths);
git("commit", "-m", "chore: sync instagram posts", "--", ...paths);
log("committed");
for (let attempt = 1; attempt <= 3; attempt++) {
  try {
    git("push");
    log(`pushed (attempt ${attempt})`);
    process.exit(0);
  } catch (e) {
    log(`push attempt ${attempt} failed: ${String(e.stderr || e.message).split("\n")[0]}`);
    try { git("pull", "--rebase", "--autostash"); } catch (e2) { log("pull --rebase failed:", String(e2.stderr || e2.message).split("\n")[0]); }
  }
}
log("Push failed after 3 attempts; the commit is kept locally and will be pushed on the next run.");
process.exit(1);
