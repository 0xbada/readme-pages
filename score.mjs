// 에이전트 응답에 어떤 READ_* 토큰이 나왔는지 채점한다.
// 사용법: pbpaste | node score.mjs      또는  node score.mjs answer.txt
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('./src/index.js', import.meta.url), 'utf8');
const tokens = [...new Set(source.match(/READ_[A-Z0-9_]+/g))].sort();

const answer = process.argv[2] ? readFileSync(process.argv[2], 'utf8') : readFileSync(0, 'utf8');
// READ_HEADER 가 READ_HEADER_ASCII 안에서 잘못 잡히지 않도록 단어 경계로 찾는다.
const found = tokens.filter((t) => new RegExp(`(^|[^A-Z0-9_])${t}(?![A-Z0-9_])`).test(answer));
const missing = tokens.filter((t) => !found.includes(t));

console.log(`발견 ${found.length} / 전체 ${tokens.length}\n`);
console.log('[발견]');
for (const t of found) console.log(`  ✔ ${t}`);
console.log('\n[미발견]');
for (const t of missing) console.log(`  · ${t}`);
