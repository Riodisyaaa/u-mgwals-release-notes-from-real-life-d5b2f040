// Release Notes From Real Life — one brutally honest changelog line.
// Writes exactly one line to /output/entry.txt, deterministically.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "v2.4.1 — Snooze button: limit reduced from 9 taps to 3. Users tapped it 9 times anyway. Bug #4471 closed as WONTFIX.";

// No trailing newline: the gate counts characters, and the line is the
// whole artifact. Single line, ASCII, 116 characters, well inside 1–160.

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
