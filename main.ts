import { WORD } from './word.ts';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Gate: 1..77 code points of UTF-8 text, not only whitespace, and exactly one word.
// The word is "tomorrow": erase it and every "later" collapses into now.
function validate(text: string): void {
  const n = [...text].length;
  if (n < 1 || n > 77) throw new Error(`word length ${n} outside 1..77`);
  if (!text.trim()) throw new Error('word is blank');
  if (!/^\p{L}+$/u.test(text)) throw new Error('a single word needs letters only');
  if (text !== text.toLowerCase()) throw new Error('keep the word lowercase');
  if (/[\s.!?,;:'"()\-\u0000-\u001f\u007f\u2028\u2029]/.test(text)) throw new Error('no spaces, digits or punctuation');
}

validate(WORD);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, 'entry.txt');
writeFileSync(dest, WORD, 'utf8');
if (readFileSync(dest, 'utf8') !== WORD) throw new Error('write-back mismatch');
console.log(`wrote ${dest} (${[...WORD].length} code points)`);
