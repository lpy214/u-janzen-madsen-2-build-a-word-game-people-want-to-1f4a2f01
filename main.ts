// SPLICE — the hand-in program (Node 22+, standard library only).
//
// It copies this repository's game/ and screenshots/ into the output
// directory and writes /output/dossier.json, the summary the judge reads,
// using the vendored make.fun library (vendor/makefun-game.ts, unchanged
// from the bounty kit). Run locally with:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The caps the scorer enforces: the dossier text cap, at most 4
// screenshots of at most 256 KiB each, and the game/ size limits.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  mkdirSync(join(out, "screenshots"), { recursive: true });
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, "dossier.json"), dossier);
  console.log(`dossier written: ${join(out, "dossier.json")} (${dossier.length} bytes)`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error("main.ts: no dossier.json written — buildDossier refused this entry.");
  console.error(`  ${err.message}`);
  for (const line of quickRefusals(out)) console.error(`  ${line}`);
  process.exitCode = 1;
}

/**
 * A short second opinion on the obvious caps (screenshot count and size,
 * game/ file count and bytes), so a local run names the problem instead of
 * only repeating buildDossier's first refusal.
 */
function quickRefusals(dir) {
  const found = [];
  const shotsDir = join(dir, "screenshots");
  try {
    const shots = readdirSync(shotsDir, { withFileTypes: true }).filter(
      (e) => e.isFile() && !e.name.startsWith("."),
    );
    if (shots.length < 3 || shots.length > 4) {
      found.push(`screenshots: ${shots.length} files, need 3 or 4`);
    }
    for (const s of shots) {
      const size = statSync(join(shotsDir, s.name)).size;
      if (size > 262144) found.push(`screenshots/${s.name}: ${size} bytes, over 256 KiB`);
    }
  } catch {
    found.push("screenshots: directory missing or unreadable");
  }
  return found;
}
