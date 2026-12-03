import test from 'node:test'
import assert from 'node:assert/strict'
import {curriculum} from '../dist/study.mjs'
import {studyId,isStudyId,studyQuestions,studyMatches,questionBank} from '../dist/study-quiz.mjs'
import {readingTexts,publications,topicReading} from '../dist/study-reading.mjs'
import {profile,gradeAnswer,valid,record} from '../dist/game.mjs'
test('all 945 topics have questions and all supported grades have a reading',()=>{
 let count=0
 for(const [id,grades] of Object.entries(curriculum))for(const [g,topics] of Object.entries(grades)){
  assert.equal(questionBank[id][g].length,15);assert.ok(readingTexts[id][g].length>100)
  for(const [i,t] of topics.entries()){
   count++;assert.ok(topicReading(id,+g,i).length>=t.note.length);assert.ok(publications[id]?.length);assert.ok(isStudyId(+g,studyId(id,i)))
   for(const l of [3,4,5]){
    const two=studyQuestions(id,+g,l,30,i,()=>.5);assert.equal(two.length,30,id+' '+g+' '+i+' '+l);assert.equal(new Set(two.map(q=>q.prompt)).size,30);assert.equal(new Set(two.map(q=>q.variant)).size,30)
    for(const q of two){assert.equal(q.id,studyId(id,i));assert.ok(studyMatches(q.answer,q));if(q.type==='abc'){assert.ok(q.options.includes(q.answer));assert.ok(q.options.length>=2);assert.equal(new Set(q.options).size,q.options.length)}}
   }
  }
  for(const l of [3,4,5])for(const n of [5,10,15,20,30]){
   const qs=studyQuestions(id,+g,l,n,null,()=>.5);assert.equal(qs.length,n);assert.equal(new Set(qs.map(q=>q.id+':'+q.variant)).size,n)
  }
 }assert.equal(count,945)
})
test('new category stats survive saved-profile validation',()=>{
 const p=profile('Test');p.grade=4;const id=studyId('pol',1);gradeAnswer(p,4,id,4,true);assert.equal(record(p,4,id)[3][1],1)
 assert.equal(p.coins,10);assert.ok(valid({version:1,active:p.id,theme:'light',motion:true,profiles:[p]}))
})
