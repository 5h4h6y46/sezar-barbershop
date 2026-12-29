/**
 * Normalizes prerender segment filenames in the exported `out/` directory.
 *
 * With `output: "export"`, Next.js writes per-segment RSC payloads that the
 * client prefetcher requests at URLs like
 * `/route/__next.route.__PAGE__.txt`. The filename is derived from a
 * `path.relative()` result, but the conversion only replaces `/` with `.`.
 * On Windows the relative path uses `\`, so the file ends up nested in
 * folders (`out/route/__next.route/__PAGE__.txt`) and every prefetch gets a
 * 404. On Linux/macOS CI the flat files are already correct and this script
 * is a no-op.
 *
 * Runs automatically via the npm `postbuild` script after `next build`.
 */
import { readdir, rename, rm, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "out");

/** Directories directly under `out/` that are missing or empty are fine. */
async function listDirs(dir) {
  try {
    const entries = await readdir(dir, { withFileTypes: true });
    return entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name);
  } catch {
    return [];
  }
}

async function listFiles(dir) {
  const files = [];
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await listFiles(full)));
    else if (entry.isFile()) files.push(full);
  }
  return files;
}

let moved = 0;
const misplacedDirs = [];

async function walk(dir, insideMisplaced) {
  for (const name of await listDirs(dir)) {
    const full = path.join(dir, name);
    if (insideMisplaced || name.startsWith("__next.")) {
      misplacedDirs.push(full);
      if (!insideMisplaced) await walk(full, true);
    } else {
      await walk(full, false);
    }
  }
}

await walk(outDir, false);

const targets = new Map(); // topmost misplaced dir -> files to move
for (const dir of misplacedDirs) {
  const rel = path.relative(outDir, dir);
  const parts = rel.split(path.sep);
  const firstNext = parts.findIndex((part) => part.startsWith("__next."));
  if (firstNext === -1) continue;
  const top = path.join(outDir, ...parts.slice(0, firstNext + 1));
  if (!targets.has(top)) targets.set(top, { prefix: parts.slice(0, firstNext), dirs: [] });
  targets.get(top).dirs.push(dir);
}

for (const [top, info] of targets) {
  for (const file of await listFiles(top)) {
    const parts = path.relative(outDir, file).split(path.sep);
    const firstNext = parts.findIndex((part) => part.startsWith("__next."));
    const filename = parts.slice(firstNext).join(".");
    const destination = path.join(outDir, ...parts.slice(0, firstNext), filename);
    const existing = await stat(destination).catch(() => null);
    if (existing?.isFile()) {
      // Same file already emitted correctly; drop the misplaced duplicate.
      await rm(file);
    } else {
      await rename(file, destination);
      moved++;
    }
  }
  // Remove now-empty misplaced directory trees (deepest first).
  const dirs = [...new Set(info.dirs)].sort((a, b) => b.length - a.length);
  for (const dir of dirs) await rm(dir, { recursive: true, force: true });
}

if (moved > 0) {
  console.log(`[export-segments] normalized ${moved} prefetch segment file(s)`);
} else if (targets.size === 0) {
  console.log("[export-segments] prefetch segment files already normalized");
} else {
  console.log("[export-segments] removed duplicate misplaced segment folders");
}
