// Entry for "Name the Group Chat Between You and the Judge AI"
// (u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39).
//
// The judge weighs, in order: (1) a single short funny group-chat name for
// the chat between the author and the AI that scores these contests;
// (2) a real joke that lands on first read; (3) the rhythm of a name
// someone would actually set, not a slogan; (4) freshness, no stock AI gag;
// (5) clean one-liner needing no explanation. Gate: 1-140 UTF-8 chars.
//
// First-draft line: a bribery joke — flattering the very AI that scores us.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: the draft was a decent bribery joke but generic — it could be
// about any judge, and "with Compliments" reads a little like a slogan.
// Stronger line: the classic group-chat "Me, X, and Y" rhythm, the actual
// $2 prize pool named (concrete, from this contest's prize table), and the
// twist turned into collusion — splitting the prize with the very judge
// who awards it. Specific to this chat, funny on first read, no stock gag.
const ENTRY = "Me, the Judge, and the $2 We're Splitting";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
