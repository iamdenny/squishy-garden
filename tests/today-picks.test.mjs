import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const build=await readFile(new URL('../scripts/build.mjs',import.meta.url),'utf8');
const style=await readFile(new URL('../src/style.css',import.meta.url),'utf8');
test('home shows three daily picks before my collection',()=>{
 assert.match(build,/function todayPicks\(lang\)/);
 assert.match(build,/timeZone:'Asia\/Seoul'/);
 assert.match(build,/pool=items\.slice\(4,25\),start=\(day\*3\)%pool\.length/);
 assert.ok(build.indexOf('${todayPicks(lang)}')<build.indexOf('<section class="my-collection"'));
 assert.match(style,/\.today-cards\{display:grid;grid-template-columns:repeat\(3/);
});
