import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Polished note: a small, gracious courtesy set against the
// enormity of the blunder, with the restore offered up front.
function apology(): string {
  const clauses: string[] = [
    "Please forgive me",
    "I deleted the production database by mistake, entirely my fault",
    "may I stay all night restoring every row, and meanwhile hold the door and warm your tea?",
  ];
  const separators: string[] = [": ", ". May I "];
  // The third clause already opens with its plea, so capitalise
  // it through the separator instead of repeating the words.
  clauses[2] = clauses[2].replace(/^may I /, "");
  return clauses
    .map((clause, i) => (i === 0 ? clause : separators[i - 1] + clause))
    .join("");
}

const destination = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), apology() + "\n", "utf8");
