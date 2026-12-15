import test from 'node:test';import assert from 'node:assert/strict';
import {howToMake} from '../src/how-to-make.mjs';
import {collections} from '../src/collections.mjs';

test('how-to-make guide has complete structured content in every locale',()=>{
 assert.deepEqual(Object.keys(howToMake).sort(),['en','ja','ko']);
 for(const lang of ['ko','en','ja']){
  const g=howToMake[lang];
  assert(g.title.trim()&&g.description.trim()&&g.intro.trim(),lang);
  assert(g.supplies.length>=5,lang);
  assert(g.printSettings.length>=4,lang);
  assert(g.steps.length>=5,lang);
  assert(g.tips.length>=4,lang);
  assert(g.faqs.length>=3,lang);
  for(const [name,note] of g.supplies)assert(name.trim()&&note.trim(),lang);
  for(const [heading,body] of g.steps)assert(heading.trim()&&body.trim(),lang);
 }
 assert.match(howToMake.ko.title,/종이 스퀴시 만드는 법/);
 assert.match(howToMake.ko.description,/종이 스퀴시 만드는 법/);
});

test('only character-IP collections are flagged for the rights notice',()=>{
 assert.deepEqual(collections.filter(c=>c.characterIp).map(c=>c.id),['sanrio','pokemon']);
});
