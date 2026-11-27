// Deal Lantern — entry program (Node 22, standard library only).
// Copies the static site (app/) and its screenshots (screenshots/) from this
// repository into the output directory and writes dossier.json there with
// the vendored make.fun library. Outside the grader, MAKEFUN_OUTPUT_DIR
// stands in for /output. Runs are deterministic: files are copied in sorted
// order and every output file is written with plain open/write plus an
// explicit chmod 644, so two runs produce byte-identical output.
import { chmodSync, mkdirSync, openSync, readFileSync, readdirSync, statSync, writeSync, closeSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function writeFile644(path, data) {
  const fd = openSync(path, "w", 0o644);
  try {
    writeSync(fd, data);
  } finally {
    closeSync(fd);
  }
  chmodSync(path, 0o644);
}

function copyTreeSorted(src, dest) {
  mkdirSync(dest, { recursive: true });
  const names = readdirSync(src).sort();
  for (const name of names) {
    const from = join(src, name);
    const to = join(dest, name);
    if (statSync(from).isDirectory()) {
      copyTreeSorted(from, to);
    } else {
      writeFile644(to, readFileSync(from));
    }
  }
}

mkdirSync(outDir, { recursive: true });
copyTreeSorted(join(here, "app"), join(outDir, "app"));
copyTreeSorted(join(here, "screenshots"), join(outDir, "screenshots"));

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
const dossierBytes = typeof dossier === "string" ? Buffer.from(dossier, "utf8") : Buffer.from(dossier);
mkdirSync(dirname(join(outDir, "dossier.json")), { recursive: true });
writeFile644(join(outDir, "dossier.json"), dossierBytes);
