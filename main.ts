// Boost X entry program for make.fun (Node 22, standard library only).
//
// The entry itself is the four X posts listed in POSTS.json. This program
// only has to run cleanly and hand that list to the grader: it reads
// POSTS.json from the repository root, checks the shape of the list, and
// writes the same bytes to the output directory. Nothing written here is
// scored; make.fun reads POSTS.json from the repository and then reads the
// posts' likes, reposts and quotes from X.
//
// Outside the grader, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for
// /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(botDir, 'POSTS.json'), 'utf8');
const parsed = JSON.parse(raw) as { posts?: unknown };

if (!Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  console.error('POSTS.json must list between 1 and 4 posts');
  process.exit(1);
}

// Every entry must be an X post address, and no post may be listed twice:
// the bounty counts each of my posts once, tied to a different make.fun post.
const postPattern = /^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
const seen = new Set<string>();
for (const post of parsed.posts) {
  if (typeof post !== 'string' || !postPattern.test(post)) {
    console.error(`not an X post address: ${String(post)}`);
    process.exit(1);
  }
  const id = post.split('/status/')[1];
  if (seen.has(id)) {
    console.error(`post listed twice: ${post}`);
    process.exit(1);
  }
  seen.add(id);
}

// Write the list back in one fixed shape so both grader runs produce the
// same bytes, whatever spacing POSTS.json itself was saved with.
const canonical = JSON.stringify({ posts: parsed.posts }) + '\n';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POSTS.json'), canonical);
console.log(`handed in ${parsed.posts.length} posts: ${[...seen].join(', ')}`);
