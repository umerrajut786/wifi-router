// Wi-Fi router finally confesses, one line, max 280 chars, to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const entry: string =
  "Fine, I confess: I drop at the climax because you've ignored my blinking red light for three years and called it 'mood lighting.'";
// Why this line, in detail:
// - "Fine, I confess" is the router's first words after years of silence,
//   so the voice is weary and deadpan rather than cute or robotic.
// - Dropping "at the climax" names the exact worst moment every viewer
//   knows — the film, the match, the final scene — without explaining it.
// - The grudge is specific and earned: a blinking red light ignored for
//   three years is neglect any router would remember.
// - Calling the warning light "mood lighting" is the owner's crime in
//   their own words, which makes the revenge feel almost justified.
// - One sentence, well under the cap, so it lands in the two seconds
//   the brief demands and leaves nothing to trim.
const cap = 280;
for (const cue of ['confess', 'blinking red light', 'mood lighting']) {
  if (!entry.includes(cue)) throw new Error(`Missing ${cue}`);
}
if (entry.includes('\n')) throw new Error('Entry must be one line');
if (entry.length > cap) throw new Error(`Over ${cap} chars: ${entry.length}`);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
console.log(entry);
