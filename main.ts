import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const LINE =
  "Day three status: the five-minute task is 90% complete, and the final 10% has started charging me rent.";

const MAX_LENGTH = 280;
const problems: string[] = [];

function expect(condition: boolean, complaint: string): void {
  if (!condition) problems.push(complaint);
}

const lower = LINE.toLowerCase();
const tokens = LINE.split(/\s+/);
const percents = [...LINE.matchAll(/(\d+)%/g)].map((m) => Number(m[1]));

expect(LINE.length <= MAX_LENGTH, `line is ${LINE.length} chars, cap is ${MAX_LENGTH}`);
expect(!/[\r\n\t]/.test(LINE), "line contains a line break or tab");
expect(/^[\x20-\x7e]+$/.test(LINE), "line contains non-printable or non-ASCII characters");
expect(LINE.trim() === LINE, "line has leading or trailing whitespace");
expect(tokens.length >= 12 && tokens.length <= 30, `word count ${tokens.length} is out of range`);
expect((LINE.match(/[.!?]/g) ?? []).length === 1 && LINE.endsWith("."), "must be exactly one sentence");
expect(lower.startsWith("day three status:"), "must open as a day three status update");
expect(lower.includes("five-minute task"), "must mention the five-minute task");
expect(percents.length === 2, "must carry exactly two percentages");
expect(percents[0] === 90 && percents[1] === 10, "progress must read 90% done, final 10% remaining");
expect(percents[0] + percents[1] === 100, "percentages must add up to 100");
expect(lower.includes("charging me rent"), "the remaining work must be charging rent");

for (const requiredWord of ["day", "three", "status", "complete", "final", "rent"]) {
  expect(new RegExp(`\\b${requiredWord}\\b`).test(lower), `missing topic word: ${requiredWord}`);
}
for (const stockPhrase of ["as an ai", "per my last message", "circle back", "synergy", "just a quick update"]) {
  expect(!lower.includes(stockPhrase), `banned stock phrase present: ${stockPhrase}`);
}
expect(!LINE.includes("!"), "deadpan delivery: no exclamation marks");
expect(lower.indexOf("90%") < lower.indexOf("10%"), "90% must be reported before the final 10%");
expect(!LINE.includes("  "), "no double spaces in the status line");
expect((LINE.match(/:/g) ?? []).length === 1, "exactly one colon, after the status label");
expect(
  lower.includes("day three") && !/\bday (one|two|four|five)\b/.test(lower),
  "it is day three specifically, no other day is mentioned",
);
expect(
  lower.includes("the final 10% has started"),
  "the last slice has only just started charging rent",
);

if (problems.length > 0) {
  throw new Error(`status line rejected:\n- ${problems.join("\n- ")}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");
mkdirSync(outputDir, { recursive: true });

const payload = LINE + "\n";
const entryPath = resolve(outputDir, "entry.txt");
writeFileSync(entryPath, payload, "utf8");

const written = readFileSync(entryPath, "utf8");
if (written !== payload) throw new Error("entry.txt is not byte-identical to the payload");
if ((written.match(/\n/g) ?? []).length !== 1 || !written.endsWith("\n")) {
  throw new Error("entry.txt must end with exactly one trailing newline");
}

process.stdout.write(payload);
