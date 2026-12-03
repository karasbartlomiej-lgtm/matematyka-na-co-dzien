import test from 'node:test'
import assert from 'node:assert/strict'
import {playerNames} from '../dist/players.mjs'
test('all online players, alphabetically and without ranking data',()=>{
 const rows=[{name:'Zosia',value:900},{name:'Adam',value:10},{name:'Łukasz',value:100},{name:'Ewa',value:50},{name:'Ania',value:800},{name:'Ola',value:2}]
 assert.deepEqual(playerNames(rows),['Adam','Ania','Ewa','Łukasz','Ola','Zosia'])
 assert.equal(rows[0].name,'Zosia')
})
test('offline uses local players and preserves duplicate names',()=>{
 assert.deepEqual(playerNames(null,[{name:'Ola'},{name:'Adam'},{name:'Ola'}]),['Adam','Ola','Ola'])
 assert.deepEqual(playerNames([],[]),[])
})

import {playerRows} from '../dist/players.mjs'
test('public stats do not expose private local results',()=>{const r=playerRows([{name:'Ola',count:3,value:200,coins:900}], [{id:'a',name:'Adam',stats:{secret:1}},{id:'b',name:'Ola',stats:{secret:2}}],'b');assert.equal(r.length,3);assert.ok(r.some(x=>x.own));assert.ok(r.every(x=>!('stats' in x)&&!('coins' in x)));assert.equal(r.find(x=>x.count===3).value,200)})
