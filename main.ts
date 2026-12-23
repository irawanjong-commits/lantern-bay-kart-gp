// Lantern Bay Kart GP — entry point (Node 22, standard library only).
//
// The game itself is the static site in game/: one self-contained index.html
// with every line of CSS and JavaScript inline, so it runs offline in a
// desktop browser with no network requests and no build step. You race a
// yellow kart against seven rivals over three laps of a lantern-lit coastal
// circuit at dusk, grabbing glowing item lanterns for a boost, a shield, or
// an oil slick, and try to cross the chequered line first.
//
// This program hands the entry in: it copies game/ and screenshots/ next to
// this file into the output directory (/output in the grader, or
// MAKEFUN_OUTPUT_DIR locally) and writes dossier.json there using the
// vendored make.fun library, which summarises the entry for the judge.
//
// Try it locally:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// then open game/index.html in a browser (or serve the folder statically).

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Stage the playable game and its screenshots exactly as they sit in the repo.
mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Caps the scorer enforces; passing them here means a local run refuses
// anything the grader would refuse, before submission rather than after.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('Lantern Bay Kart GP: dossier.json written to ' + out);
} catch (err) {
  if (err instanceof DossierError) {
    console.error('Lantern Bay Kart GP: entry refused — ' + err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
