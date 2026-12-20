// Wi-Fi Dies, One Sentence: The Funny Backup Plan
// make.fun one-line entry (Node 22, standard library only).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry =
  'The Wi-Fi died, so we talked to each other like pioneers and ' +
  'discovered the cat has been judging us this whole time.';

// Guard the one-line cap so a future edit cannot invalidate the entry.
if (entry.length > 160) throw new Error(`entry too long: ${entry.length}`);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry + '\n');
console.log(entry);
