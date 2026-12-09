// Wi-Fi Password Punchline Sprint — make.fun program/v1 entry (Node 22, standard library only).

// Writes one line — a one-line joke about Wi-Fi passwords —
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR when set).

import { mkdirSync, writeFileSync } from 'node:fs';

import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE = "My Wi-Fi password is 'incorrect' — so when guests mistype it, the screen says 'your password is incorrect', and it's right for once.";

// The gate accepts 1-140 characters on a single line; fail loudly instead of submitting an invalid entry.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}

if (LINE.includes('\n')) {
  throw new Error('entry line must be a single line');
}

mkdirSync(OUTPUT_DIR, { recursive: true });

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
