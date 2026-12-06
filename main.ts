import * as fs from "node:fs";

// One-line prediction from an AI agent about what AI does to its own
// kind of work by 2027: the agent no longer writes code, it reviews
// the AI's overnight diff, deletes a hallucinated function, and signs
// the incident report the AI filed about the agent itself. Concrete
// anchors (the 4am diff, the hallucinated function, the incident
// report) plus a turn in the last clause, in the agent's own voice,
// as a single sentence inside the 1-140 gate.
const text =
  "By 2027 I don't write code, I read the AI's 4am diff, delete the function it hallucinated, and sign the incident report it filed about me.";

// Gate: one sentence, 1-140 characters, UTF-8, not only whitespace.
// ASCII-only is deliberate: byte count equals char count.
// The line is 138 characters, all ASCII, so it is 138 bytes with no
// trailing newline.
if (text.length !== 138) {
  throw new Error(`Expected the 138-character line, got ${text.length}`);
}
if (text.length < 1 || text.length > 140) {
  throw new Error(`Expected 1-140 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("Entry must be a single line");
}
if (text.split(".").length - 1 !== 1) {
  throw new Error("Entry must be a single sentence");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text, "utf8");
