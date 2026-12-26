import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';

const date = new Date().toISOString();
const file = `src/content/notes/${date.replace(/[:.]/g, '-')}.md`;
// pnpm on Windows can double the backslashes in a script argument.
const body = process.argv.slice(2).join(' ').replace(/(?:\\{1,2}r)?\\{1,2}n/g, '\n');

mkdirSync('src/content/notes', { recursive: true });
writeFileSync(file, `---\ndate: "${date}"\n---\n\n${body}\n`);
console.log(`노트 생성: ${file}`);

for (const [step, ...commands] of [
  ['커밋', ['add', file], ['commit', '-m', 'note', file]],
  ['푸시', ['push']],
]) {
  try {
    for (const args of commands) execFileSync('git', args, { stdio: 'pipe' });
    console.log(`${step} 완료`);
  } catch (error) {
    console.log(`${step} 실패: 여기서 멈춤\n${error.stderr.toString().trim()}`);
    break;
  }
}
