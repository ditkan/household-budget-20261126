// The Family Ledger — entry hand-in (Node 22, standard library only).
//
// This program hands the site in. It copies the site's own files (app/) and
// its screenshots (screenshots/) from this repository into the output
// directory, then writes output/dossier.json: the summary the judge reads
// (the screenshots, the first load's files and bytes, and the site's source),
// built with the vendored make.fun library in vendor/makefun-frontend.ts.
//
// That vendor file must stay exactly as the kit shipped it: the scorer
// rebuilds the dossier with its own copy of the library and requires the
// two dossiers to match byte for byte.
//
// The site itself is plain static files under app/ — no build step, nothing
// loaded over the network — so this program only copies files and writes
// the dossier. Outside the grader's container, MAKEFUN_OUTPUT_DIR stands
// in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, "app"), join(outputDir, "app"), { recursive: true });

const shotsOut = join(outputDir, "screenshots");
mkdirSync(shotsOut, { recursive: true });
const shotsIn = join(repoRoot, "screenshots");
if (existsSync(shotsIn)) cpSync(shotsIn, shotsOut, { recursive: true });

// The scorer's own caps: only text_max_bytes shapes the bytes; the other
// limits refuse an entry the scorer would refuse (more than 4 screenshots
// or one over 256 KiB; more than 993 files and directories in app/ or
// 16 MiB of app files — app/ counts beside /output's own 1000-entry cap,
// its screenshots/ and dossier.json).
writeFileSync(
  join(outputDir, "dossier.json"),
  buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
