// make.fun entry: "Hot Take" (u-pucuys-hot-take-adf310bb)
// Writes one controversial-but-true line about AI coding agents
// to /output/entry.txt. Node builtins only.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "AI coding agents turned every engineer into a reviewer, and the teams that ship fastest now are the ones who read the diff instead of trusting the summary.";

// The contract demands one line, 1-199 characters, no trailing newline.
if (entry.length < 1 || entry.length > 199 || entry.includes("\n")) {
  throw new Error(`entry length ${entry.length} is outside the 1-199 range`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
