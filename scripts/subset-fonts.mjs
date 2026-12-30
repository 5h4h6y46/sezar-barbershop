#!/usr/bin/env node
/**
 * Subsets the heavy Persian/Arabic display fonts to a durable "daily use"
 * character set so pages download ~50% fewer font bytes:
 *
 *   - printable Latin + Latin-1,
 *   - all standard Arabic letters, Persian letters (پ چ ژ گ ک ی ...),
 *     diacritics, Arabic-Indic and Persian digits and Arabic punctuation,
 *   - every non-ASCII character that appears anywhere in app/content or
 *     app/components (so nothing the site currently renders can be missing).
 *
 * Masters (unmodified originals) live in scripts/font-source/. The optimized
 * subsets replace the files in app/fonts/ that next/font loads.
 *
 * Re-run after editing copy that introduces characters outside the ranges
 * above:  npm run optimize:fonts
 *
 * Fonts still covering glyphs outside those ranges (Latin display faces, etc.)
 * are left untouched.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import subsetFont from "subset-font";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = path.join(root, "scripts/font-source");
const targetDir = path.join(root, "app/fonts");

const FONTS = [
  "Lalezar-Regular.woff2",
  "Amiri-Regular.woff2",
  "Amiri-Bold.woff2",
  "Amiri-Italic.woff2",
  "Amiri-BoldItalic.woff2",
  "HVDPeace.woff2",
];

const chars = new Set();
const addRange = (from, to) => {
  for (let cp = from; cp <= to; cp++) chars.add(String.fromCodePoint(cp));
};

addRange(0x20, 0x7e); // printable ASCII
addRange(0xa0, 0xff); // Latin-1 supplement
addRange(0x0621, 0x064a); // Arabic letters
addRange(0x0651, 0x0652); // shadda, sukun
addRange(0x0660, 0x0669); // Arabic-Indic digits
addRange(0x066a, 0x066d); // Arabic punctuation
addRange(0x0670, 0x0671); // superscript alef, alef wasla
for (const ch of "پچژگکیۀ") chars.add(ch); // Persian letters
addRange(0x06d4, 0x06d5); // Arabic full stop, ae
addRange(0x06f0, 0x06f9); // Persian digits
for (const ch of "«»،؛؟٪٫٬؍؞–—…‹›‘’“”•←↑→↗×") chars.add(ch);

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.(tsx?|json)$/.test(entry.name)) out.push(full);
  }
  return out;
}

// Include every character used by the site's copy so nothing can render in
// a fallback face.
for (const file of [
  ...walk(path.join(root, "app/content")),
  ...walk(path.join(root, "app/components")),
]) {
  for (const ch of fs.readFileSync(file, "utf8")) {
    if (ch.codePointAt(0) > 0x7f) chars.add(ch);
  }
}

const text = [...chars].join("");
console.log(`Subsetting to ${chars.size} characters...`);

/** Writes a subset and logs the before/after size. */
async function writeSubset(sourceFile, outputFile, subsetText) {
  const input = fs.readFileSync(sourceFile);
  const output = await subsetFont(input, subsetText, { targetFormat: "woff2" });
  fs.writeFileSync(outputFile, output);
  const saved = Math.round((1 - output.length / input.length) * 100);
  console.log(
    `${path.basename(outputFile).padEnd(26)} ${(input.length / 1024).toFixed(1).padStart(6)} KB -> ${(output.length / 1024).toFixed(1).padStart(6)} KB (-${saved}%)`,
  );
}

for (const name of FONTS) {
  const source = path.join(sourceDir, name);
  if (!fs.existsSync(source)) {
    console.warn(`skip ${name}: master not found`);
    continue;
  }
  await writeSubset(source, path.join(targetDir, name), text);
}

/*
 * TitrZebr is the hero headline face. Its outlines are so large that a single
 * all-script subset is still ~253 KB, so split it into two disjoint files
 * (Arabic/Persian and Latin) served under the same `.font-titr-zebr` utility
 * with `unicode-range` (see documentFonts.ts + globals.css). Each language
 * then downloads only the script it renders (~171 KB for fa/ar, ~98 KB for en).
 */
const arChars = new Set([" ", "%", ..."0123456789"]);
const addArRange = (from, to) => {
  for (let cp = from; cp <= to; cp++) arChars.add(String.fromCodePoint(cp));
};
// Arabic + Persian letters, diacritics, digits and punctuation.
addArRange(0x0621, 0x063a);
addArRange(0x0641, 0x064a);
addArRange(0x0651, 0x0652);
addArRange(0x0660, 0x066d);
addArRange(0x0670, 0x0671);
addArRange(0x06d4, 0x06d5);
addArRange(0x06f0, 0x06f9);
for (const ch of "پچژگکیۀ«»،؛؟٪٫٬؍؞\u00a0") arChars.add(ch);
// Shared punctuation/format characters so a single-script heading never has
// to pull in the other subset just for a dash, quote, ZWNJ or bullet.
addArRange(0x200c, 0x200f);
addArRange(0x2010, 0x2027);
addArRange(0x2030, 0x205e);
addArRange(0x2190, 0x2199);
for (const ch of "–—…‹›‘’“”•") arChars.add(ch);
const arSubsetText = [...arChars].join("");

const latChars = new Set();
const addLatRange = (from, to) => {
  for (let cp = from; cp <= to; cp++) latChars.add(String.fromCodePoint(cp));
};
addLatRange(0x20, 0x7e);
addLatRange(0xa0, 0xff);
addLatRange(0x2000, 0x206f);
addLatRange(0x2190, 0x2199);
for (const ch of "€™−\ufeff\ufffd") latChars.add(ch);
const latSubsetText = [...latChars].join("");

const titrSource = path.join(sourceDir, "TitrZebr.woff2");
await writeSubset(titrSource, path.join(targetDir, "TitrZebr-ar.woff2"), arSubsetText);
await writeSubset(titrSource, path.join(targetDir, "TitrZebr-lat.woff2"), latSubsetText);
// The single all-script file is no longer referenced; drop it if present.
fs.rmSync(path.join(targetDir, "TitrZebr.woff2"), { force: true });
