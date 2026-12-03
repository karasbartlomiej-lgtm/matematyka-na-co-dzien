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
