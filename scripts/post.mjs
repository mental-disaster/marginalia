import { mkdirSync, writeFileSync } from 'node:fs';
import { sections } from '../src/sections.ts';

const [input = '', ...words] = process.argv.slice(2);
const name = input.trim().toLowerCase();
const categories = Object.entries(sections).filter(([key]) => key !== 'notes');
const match = categories.find(([key, { title, slug }]) => [key, title.toLowerCase(), slug].includes(name));

if (!match) {
  console.error("사용법: pnpm post <카테고리> ['제목']");
  for (const [key, { title, slug }] of categories) console.error(`  ${title} / ${key} / ${slug}`);
  process.exit(1);
}

const [category, section] = match;
const date = new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().replace('Z', '+09:00');
const day = date.slice(0, 10);
const title = words.join(' ').trim();
const slug = title
  .normalize('NFC')
  .slice(0, 80)
  .replace(/[^\p{L}\p{N}]+/gu, '-')
  .replace(/^-|-$/g, '');
const base = `src/content/posts/${day}-${slug || category}`;

// Reserve a fresh folder even when two posts have the same title.
mkdirSync('src/content/posts', { recursive: true });
let dir = base;
for (let n = 2; ; n++) {
  try {
    mkdirSync(dir);
    break;
  } catch (error) {
    if (error.code !== 'EEXIST') throw error;
    dir = `${base}-${n}`;
  }
}

const file = `${dir}/index.md`;
const content = `---
title: ${JSON.stringify(title || section.title + ' ' + day)}
date: "${date}"
category: ${category}
description: ""
draft: true
---

`;
writeFileSync(file, content, { flag: 'wx' });
console.log(`초안 생성: ${file}`);
console.log('발행하려면 draft: true를 지우고 커밋한 뒤 푸시하세요.');
