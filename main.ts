import { writeFileSync, chmodSync, existsSync, mkdirSync } from "node:fs";

const ENTRY =
  "If you serve mashed potatoes with the skins on, you haven't made rustic mash\u2014you've just lost a fight with a peeler.";

const OUT_DIR = "/output";
const OUT_PATH = "/output/entry.txt";

// Guard: never write an empty or whitespace-only entry.
if (ENTRY.trim().length === 0) {
  throw new Error("Refusing to write an empty entry");
}

// The grader sandbox provides /output; create it if it is missing
// (e.g. a local run) so the write does not fail on ENOENT.
if (!existsSync(OUT_DIR)) {
  mkdirSync(OUT_DIR, { recursive: true });
}

// Direct write to the final path (no temp file + rename), explicit UTF-8.
writeFileSync(OUT_PATH, ENTRY, { encoding: "utf8" });
chmodSync(OUT_PATH, 0o644);
