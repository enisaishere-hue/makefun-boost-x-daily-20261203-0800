// Program for the make.fun bounty "Boost make.fun's newest posts on X",
// competition boost-x-daily-20261203-0800. It runs on Node 22 and uses only
// the standard library, so it needs no install step, no network and no clock.
//
// The posts on X are the entry, not anything here. We publish up to four of
// our own posts, all from a single public X account, each one quoting (or
// answering directly) a different recent post by @makefunai, each written in
// its own words and carrying make.fun or the @makefunai tag together with our
// play code. make.fun reads the list of those posts out of POSTS.json in this
// repository and counts their reposts, quotes and likes on X. This program's
// output is not scored at all.
//
// All this program has to do is hand the list over: read POSTS.json from the
// repository root, check that it really is a list, and write those exact
// bytes to POSTS.json inside the output folder, then leave with exit code 0.
// The copy is byte for byte, so running it twice gives identical output. It
// only ever writes inside the output folder; it never removes, renames or
// re-permissions the folder itself or anything else.
//
// To try it outside the grader's container, where MAKEFUN_BOT_DIR stands in
// for /bot and MAKEFUN_OUTPUT_DIR stands in for /output:
//
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

const sourcePath = join(botDir, 'POSTS.json');
let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch (err) {
  fail(`could not read ${sourcePath}: ${(err as Error).message}`);
}

let list: unknown;
try {
  list = JSON.parse(raw!.toString('utf8'));
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}

const posts = (list as { posts?: unknown } | null)?.posts;
if (!Array.isArray(posts) || posts.length > 4 || !posts.every((p) => typeof p === 'string')) {
  fail('POSTS.json must hold a "posts" array of at most 4 address strings');
}
// NOTE: the list ships with clearly marked placeholders. They parse and copy
// fine, but they are not real posts: the four real post addresses replace
// them before this entry is submitted, and only then is it submittable.

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'POSTS.json'), raw!);
