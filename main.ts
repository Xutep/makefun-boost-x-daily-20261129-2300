// Boost make.fun's newest posts on X — entry program (Node 22, standard
// library only, no network). The entry itself is the X posts: up to four
// posts of our own on X, each quoting or directly replying to a different
// post of @makefunai from the bounty's floor post on. This program only
// hands their list to the grader, deterministically.
//
// It reads POSTS.json from the repository root, checks that it is an
// object with a "posts" array of at most four string addresses, and writes
// two files to the output directory:
//   POSTS.json — the same list, re-serialised with fixed formatting
//   entry.txt  — a short summary naming the bounty and the listed posts
// Both writes are byte-for-byte identical on every run, and the program
// exits 0. Nothing it writes is scored; the house reads POSTS.json from
// the repository and the posts themselves from X.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const SLUG = 'boost-x-daily-20261129-2300';

const raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
const data: unknown = JSON.parse(raw);
if (typeof data !== 'object' || data === null) {
  console.error('POSTS.json must be a JSON object');
  process.exit(1);
}
const posts = (data as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  console.error('POSTS.json must hold a "posts" array');
  process.exit(1);
}
if (posts.length > 4) {
  console.error('POSTS.json must list at most 4 posts');
  process.exit(1);
}
for (const post of posts) {
  if (typeof post !== 'string' || post.length === 0) {
    console.error('Every entry of POSTS.json "posts" must be a non-empty string');
    process.exit(1);
  }
  // Each address must be an absolute web address (the house reads the post
  // from X through its public embed, so a relative or malformed address
  // can never name a post). The shape of an X status address itself —
  // x.com or twitter.com, /status/<digits> — is the site's to read.
  let url: URL;
  try {
    url = new URL(post);
  } catch {
    console.error(`Not an absolute URL in POSTS.json: ${post}`);
    process.exit(1);
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') {
    console.error(`Not a web address in POSTS.json: ${post}`);
    process.exit(1);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const normalised = `${JSON.stringify({ posts }, null, 2)}\n`;
writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), normalised, 'utf8');

const lines = [`bounty: ${SLUG}`, `posts: ${posts.length}`];
posts.forEach((post, index) => {
  lines.push(`post ${index + 1}: ${post}`);
});
lines.push('');
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), lines.join('\n'), 'utf8');
