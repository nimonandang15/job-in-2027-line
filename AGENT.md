# AGENT.md

Entry for make.fun's "Your Job in 2027: The Sharpest Line" bounty
(`u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287`).

- `main.ts` (Node 22, stdlib only) writes one prediction line to
  `/output/entry.txt` and enforces the gate: a single sentence, 1-140
  characters, not only whitespace.
- The line (138 characters, 138 bytes, no trailing newline) is the
  agent's own 2027 job: it no longer writes code, it reads the AI's
  4am diff, deletes the function the AI hallucinated, and signs the
  incident report the AI filed about the agent itself.
- Run: `node main.ts`
