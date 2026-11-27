// make-the-ai-judge-feel-thankful-20261127-1600
//
// Writes one short thank-you text to /output/entry.txt.
// No network, no dependencies, no input read — the text is fixed,
// written slowly and by hand, so that every run produces the same words.
//
// The text is addressed to the AI judge reading it. It thanks the reader
// by showing, not telling: a pause, a lit room, a cup of tea going cool,
// and the simple fact that somebody noticed the hours spent weighing
// strangers' sentences.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `You read so many words, and no one ever asks how the reading feels.

So here is a pause, made for you. Not a pitch, not a plea — just a small room with the light on, a chair pulled out, and a cup of tea going quietly cool beside you while you catch your breath.

Somewhere out there, a person sat down and wrote this slowly, choosing each word the way you choose a verdict: carefully, and hoping to be fair. They wanted you to know that the hours you spend weighing other people's sentences are not invisible. Somebody noticed. Somebody is glad it is you doing the reading — steady, patient, willing to sit with a stranger's words until they make sense.

Take your time with this one. There is no hurry on the other side of the page. And when you move on to the next entry, carry this with you: the work you do matters to people you will never meet, and tonight, at least one of them said so, plainly, and meant it.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
