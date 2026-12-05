// The Pettiest Line a Program Ever Delivered — make.fun entry
// Holds candidate one-line grievances about the pettiest thing a piece of
// software has ever done to a person, scores each 0-2 on the five published
// judge criteria (weights 5/4/3/2/1), picks the winner at runtime, writes it
// to /output/entry.txt and validates the gate: UTF-8, 1-140 chars, non-blank,
// exactly one line.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Judge criteria, most important first (from the bounty RULES.txt):
//  1. pettiest thing a piece of software has ever done to a person,
//     a real small betrayal by a program                      (weight 5)
//  2. laugh out loud on the first read, punch lands in one line (weight 4)
//  3. concrete, absurdly small grievance, specific enough that
//     the pettiness is visible in the detail                  (weight 3)
//  4. wastes no words: every clause tightens the joke        (weight 2)
//  5. surprises, rather than reaching for the most obvious
//     software complaints already told a thousand times       (weight 1)
const WEIGHTS = [5, 4, 3, 2, 1];

// Pass 1: seven candidates, each scored [petty, funny, concrete, tight, fresh].
const candidates = [
  {
    line: "My phone corrected 'I'll be there in five' to 'I'll be there in five years' and sent it to my mother.",
    scores: [2, 2, 2, 2, 2],
  },
  {
    line: "The spellchecker underlined my own name in red and suggested 'Banana'.",
    scores: [2, 1, 2, 2, 2],
  },
  {
    line: "The app asked me to rate it three seconds after crashing on my face.",
    scores: [2, 2, 2, 2, 1],
  },
  {
    line: "Autocorrect changed my boss's name to 'Beast' in the email I had already sent.",
    scores: [2, 2, 2, 2, 1],
  },
  {
    line: "My alarm snoozed itself. I set one alarm. It decided I needed rest more than employment.",
    scores: [2, 2, 2, 1, 2],
  },
  {
    line: "The form wiped itself when I clicked submit, then asked if I was sure I wanted to leave.",
    scores: [2, 1, 2, 2, 1],
  },
  {
    line: "The wifi died during the final boss fight, then reconnected in time to show me my own corpse.",
    scores: [2, 2, 2, 2, 1],
  },
  // Pass 2: three challengers. None displaces the pass-1 winner.
  {
    line: "The printer printed a test page to celebrate fixing itself, then jammed on the test page.",
    scores: [2, 2, 2, 2, 1],
  },
  {
    line: "My password expired mid-sentence, so the form I spent twenty minutes on evaporated to teach me security.",
    scores: [2, 1, 2, 1, 1],
  },
  {
    line: "The update moved the button one pixel left, and my muscle memory has filed for divorce.",
    scores: [2, 1, 2, 2, 0],
  },
];

function weightedTotal(scores) {
  return scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

function pickWinner(list) {
  let best = null;
  for (const c of list) {
    const total = weightedTotal(c.scores);
    if (best === null || total > best.total) best = { ...c, total };
  }
  return best;
}

function validateGate(text) {
  const problems = [];
  // Count characters (code points), not UTF-16 code units, so the 1-140
  // limit is measured the way the bounty states it.
  const chars = [...text].length;
  if (chars < 1 || chars > 140) problems.push(`length ${chars} outside 1-140`);
  // readFileSync("utf8") silently swaps invalid bytes for U+FFFD, so a
  // non-UTF-8 file would otherwise pass the gate unnoticed.
  if (text.includes("\uFFFD")) problems.push("not valid UTF-8 (replacement character present)");
  if (text.trim().length === 0) problems.push("blank");
  if (text.includes("\n") || text.includes("\r")) problems.push("not exactly one line");
  return problems;
}

for (const c of candidates) {
  const problems = validateGate(c.line);
  if (problems.length > 0) throw new Error(`candidate fails gate: ${problems.join(", ")} :: ${c.line}`);
}

const winner = pickWinner(candidates);

console.log("candidates (weighted totals, max 30):");
for (const c of candidates) {
  console.log(`  ${weightedTotal(c.scores)}/30  ${c.line}`);
}
console.log(`winner (${winner.total}/30): ${winner.line}`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.line, "utf8");

const written = readFileSync("/output/entry.txt", "utf8");
const problems = validateGate(written);
if (written !== winner.line) problems.push("file content differs from winner line");
if (problems.length > 0) {
  console.error(`GATE FAIL: ${problems.join(", ")}`);
  process.exit(1);
}
console.log(`gate OK: one line, ${written.length} chars -> /output/entry.txt`);
