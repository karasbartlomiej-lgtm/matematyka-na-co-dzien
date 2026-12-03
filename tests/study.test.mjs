import test from 'node:test'
import assert from 'node:assert/strict'
import {subjects,curriculum} from '../dist/study.mjs'
import {grades} from '../dist/math.mjs'
test('twelve subjects with exactly fifteen unique topics in each supported grade',()=>{
 assert.equal(subjects.length,12)
 for(const [id] of subjects)for(const [g,topics] of Object.entries(curriculum[id])){
  assert.equal(topics.length,15,id+' '+g)
  assert.equal(new Set(topics.map(t=>t.name)).size,15)
  for(const t of topics){assert.ok(t.note);for(const link of t.links)assert.ok(grades[+g].some(c=>c.id===link),link)}
 }
})
test('all existing exercises remain reachable',()=>{
 for(let g=1;g<=8;g++){const links=[...curriculum.math[g],...(curriculum.pol[g]||[])].flatMap(t=>t.links)
 for(const c of grades[g])assert.ok(links.includes(c.id),g+' '+c.id)}
 assert.equal(curriculum.pol[4][0].links[0],'narnia')
})
