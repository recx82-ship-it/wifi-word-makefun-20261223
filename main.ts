import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One coined word for the speed, then a note short enough to land before
// the page finishes loading: even the spinner has given up waiting.
const word = "Snail-Fi";
const note = "even the loading spinner is asking for patience";
const line = `${word} — ${note}.`;

const LIMIT = 180;
if (/[\r\n]/.test(line)) throw new Error("One line only.");
if (/\s/.test(word)) throw new Error("The speed gets exactly one word.");
const noteWords = note.split(/\s+/).filter(Boolean);
if (noteWords.length > 8) throw new Error(`Note is ${noteWords.length} words; gate is 8.`);
if ([...note].length > 100) throw new Error("Note over 100 characters.");
const out = line + "\n";
if ([...out].length > LIMIT) {
  throw new Error(`Entry is ${[...out].length} chars incl. newline; gate is ${LIMIT}.`);
}
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), out, "utf8");
