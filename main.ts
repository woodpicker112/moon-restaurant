// Entry for make.fun: "One-Sentence Moon Restaurant Review"
// Writes one sentence — a restaurant review of the Moon, in the voice of
// a diner who has just eaten there — to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The Moon's only restaurant serves a grey, airless room, a cheese plate made of the floor itself, and a bill so large it needed its own launch window \u2014 I would still book again for the silence.";

// Gate: the review must be one sentence of 1-240 characters,
// not whitespace-only.
if (LINE.length < 1 || LINE.length > 240 || LINE.trim().length === 0) {
  throw new Error(`review must be 1-240 non-blank characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
