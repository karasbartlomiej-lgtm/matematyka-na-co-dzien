import {grade3Bank} from '../dist/grade3-bank.mjs'
import assert from 'node:assert/strict'
import {narniaBank,narniaSession,narniaMatches} from '../dist/narnia-bank.mjs'
import {grades,activeGrade,activeTopics,exercise,matches,parse} from '../dist/math.mjs'
import {buySupply,pointsForAnswer,animals, profile, gradeAnswer, record, rank, progress, dailySet, claim, buy, care, readPet, feedingStatus, migratePets, feedingPointMs, foodDuration, foodInventory, foodReserveMs, getSupply, valid, today} from '../dist/game.mjs'

const placeNames=[
 'jedności','dziesiątek','setek','tysięcy','dziesiątek tysięcy','setek tysięcy',
 'milionów','dziesiątek milionów','setek milionów','miliardów'
]
function solvePlaceValue(prompt){
 if(prompt.startsWith('Zapisz jedną liczbą: ')){
  return prompt.slice('Zapisz jedną liczbą: '.length).split(' + ').reduce((sum,part)=>{
   const [digit,unit]=part.split(' × ').map(value=>Number(value.replaceAll(' ','')))
   return sum+digit*unit
  },0)
 }
 const [,place,number]=prompt.match(/na miejscu (.+) w liczbie ([\d ]+)\?$/)
 const offset=placeNames.indexOf(place)
 assert(offset>=0)
 const digits=number.replaceAll(' ','')
 const digit=Number(digits.at(-1-offset))
 return prompt.startsWith('Jaka cyfra')?digit:Number(String(digit)+'0'.repeat(offset))
}
assert.equal(activeGrade,4)
assert.equal(activeTopics.length,13)
assert.equal(activeTopics[0].id,'narnia')
assert.equal(narniaBank.length,80)
assert.equal(new Set(narniaBank.map(q=>q.prompt)).size,80)
for(const [l,n] of [[0,80],[3,30],[4,30],[5,20]]){
 const qs=narniaSession(l,80);assert.equal(qs.length,n);assert.equal(new Set(qs.map(q=>q.id)).size,n);
 for(const [i,q] of qs.entries()){assert.equal(q.type,i%2?'open':'abc');assert(narniaMatches(q.answer,q));if(q.type==='abc'){assert.equal(new Set(q.options).size,3);assert(q.options.includes(q.answer));assert(!narniaMatches(q.options.find(x=>x!==q.answer),q))}else{assert(!/\\s/.test(q.answer));assert(!narniaMatches('nie wiem',q));for(const a of q.aliases)assert(narniaMatches(a,q))}}
}
assert(narniaMatches('asLAn',narniaBank.find(q=>q.answer==='Aslan')))
assert(narniaMatches('Tumnnus',narniaBank.find(q=>q.answer==='Tumnus')))
assert(narniaMatches('4',narniaBank.find(q=>q.answer==='Cztery')))
assert(narniaMatches('lagodna',narniaBank.find(q=>q.answer==='Łagodna')))
assert(!narniaMatches('Edmund',narniaBank.find(q=>q.answer==='Aslan')))
for(const l of [3,4,5]){assert.equal(pointsForAnswer(true,l,'narnia'),10);assert.equal(pointsForAnswer(false,l,'narnia'),-5)}
assert(activeTopics.some(topic=>topic.id==='placeValue'))
assert.equal(parse('1 234 567 890'),1234567890)
assert.equal(parse('1\u202f234\u202f567\u202f890'),1234567890)
assert.equal(parse('12 34'),null)
assert(matches('9 000 000 000','9000000000'))

function solve(q){
 const s=q.prompt, nums=s.match(/\d+(?:,\d+)?/g)?.map(n=>+n.replace(',','.'))??[]
 const [a,b,c,d]=nums
 if(/^(Jaka cyfra|Jaką wartość|Zapisz jedną liczbą)/.test(s))return solvePlaceValue(s)
 if(s.startsWith('Policz kropki'))return [...s].filter(x=>x==='●').length
 if(/^\d+  \?/.test(s))return a===b?'=':a<b?'<':'>'
 if(s.startsWith('Ola'))return s.includes('pudełek')?a*b+c:a+b
 if(s.startsWith('Jest'))return (b+c)%60
 if(s.startsWith('Płacisz'))return a-b
 if(s.startsWith('Ile wielokrotności'))return Math.floor(c/a)
 if(/^Ile (cm|g|m|mm) to/.test(s)){
  const [,target,n,unit]=s.match(/^Ile (\w+) to (\d+) (\w+)/)
  const units={mm:1,cm:10,m:1000,km:1000000,g:1,kg:1000}
  return +n*units[unit]/units[target]
 }
 if(s.startsWith('Kąty'))return 180-a-b
 if(/^(Prostokąt ma|Obwód prostokąta)/.test(s))return 2*(a+b)
 if(s.startsWith('Pole trójkąta'))return a*b/2
 if(s.startsWith('Pole prostokąta'))return a*b
 if(s.startsWith('Oblicz średnią'))return ((s.includes('liczb -')?-a:a)+b+c)/3
 if(s.startsWith('Oblicz '))return a*c+b
 if(s.startsWith('Ile to '))return a*b/100
 if(s.startsWith('Objętość'))return a*b*c
 if(s.startsWith('Trójkąt prostokątny'))return Math.hypot(a,b)
 if(s.startsWith('W woreczku'))return a/(a+b)
 if(s.startsWith('√'))return Math.sqrt(a)
 if(s.startsWith('∛'))return Math.cbrt(a)
 if(s.endsWith('²'))return a*a
 if(s.endsWith('³'))return a*a*a
 if(s.includes('Ile wynosi x?'))return ((s.includes('= -')?-c:c)-b)/a
 if(/^−/.test(s))return b-a
 if(s.includes('/'))return a/b+(s.includes('−')?-1:1)*c/d
 if(s.includes('÷'))return a/b
 if(s.startsWith('('))return (a+b)*c-(d??0)
 if(s.includes('+')&&s.includes('×'))return a+b*c
 if(s.includes('×'))return a*b
 if(s.includes('+'))return a+b
 if(s.includes('−'))return a-b
 throw Error('Brak niezależnej reguły: '+s)
}
function solveOrder(prompt){
 assert.match(prompt,/^[\d ()²+−×÷]+$/)
 const js=prompt.replaceAll('²','**2').replaceAll('−','-').replaceAll('×','*').replaceAll('÷','/')
 return Function('return ('+js+')')()
}
const orderTypes=[
 /^\d+ ÷ \d+ × \d+$/,
 /^\d+ × \d+ ÷ \d+$/,
 /^\d+ \+ \d+ ÷ \d+ × \d+$/,
 /^\(\d+ \+ \d+\) × \d+ ÷ \d+$/,
 /^\d+² − \d+$/,
 /^\d+ − \d+ \+ \d+$/
]
const random=Math.random
try{
 for(const [type,pattern] of orderTypes.entries())for(let i=0;i<100;i++){
  let chooseType=true
  Math.random=()=>{
   if(chooseType){chooseType=false;return (type+0.5)/orderTypes.length}
   return i/100
  }
  const q=exercise('order',4,4)
  assert.match(q.prompt,pattern)
  const result=solveOrder(q.prompt)
  assert.equal(parse(q.answer),result)
  const steps=q.steps.slice(1)
  assert(steps.length>=2)
  for(const equation of steps){
   const [calculation,answer]=equation.split(' = ')
   assert.equal(solveOrder(calculation),Number(answer))
  }
  assert.equal(Number(steps.at(-1).split(' = ').at(-1)),result)
  for(const number of [q.prompt,...steps].join(' ').match(/\d+/g).map(Number)){
   assert(number>=0&&number<=100,JSON.stringify(q))
  }
 }
}finally{Math.random=random}

for(const [level,place] of [[1,'jedności'],[1,'dziesiątek'],[3,'milionów'],[5,'miliardów']]){
 const index=placeNames.indexOf(place)
 const min=level===1?0:index-2
 const rolls=[(index-min+0.5)/(level===1?2:3),0.23,0]
 try{
  Math.random=()=>rolls.shift()
  const q=exercise('placeValue',4,level)
  assert(q.prompt.includes('na miejscu '+place+' w liczbie'))
  assert.equal(parse(q.answer),solvePlaceValue(q.prompt))
 }finally{Math.random=random}
}

function solveGrade3(q,id){
 const p=q.prompt,n=p.match(/\d+/g)?.map(Number)||[];
 if(id==='clock'&&q.clock){const {h,m,pm}=q.clock;return String(h+(pm?12:0)).padStart(2,'0')+':'+String(m).padStart(2,'0')}
 if(id==='unknown'){
  const [left,right]=p.split(' = '), [a,op,b]=left.split(' '),r=Number(right);
  return a==='□'?(op==='+'?r-Number(b):r+Number(b)):(op==='+'?r-Number(a):Number(a)-r)
 }
 if(id==='order')return solveOrder(p);
 if(id==='time'){
  if(p.includes('pół doby'))return 12;if(p.includes('pół roku'))return 6;
  const [,quantity,from,to]=p.match(/^Przelicz: (\d+) \((.+)\) na (.+)\.$/);
  const factor={kwadransów:15,minut:1,godzin:60,sekund:1/60,dób:1440,tygodni:7,dni:1,kwartałów:3,miesięcy:1,lat:12};
  return Number(quantity)*factor[from]/factor[to];
 }
 if(id==='word'){
  if(p.startsWith('W godzinę'))return n[0]*n[1];
  if(p.startsWith('Przejście'))return n[2]/n[1];
  if(p.startsWith('Napisanie'))return n[0]*n[1];
  if(p.startsWith('Test ma')){const [count,seconds,h,m]=n;const end=h*60+m+count*seconds/60;return String(Math.floor(end/60)).padStart(2,'0')+':'+String(end%60).padStart(2,'0')}
 }
 return solve(q);
}
const expectedGrade3={add:240,sub:140,compare:120,order:110,unknown:160,clock:60,time:50,word:100,mul:24};
for(const [id,total] of Object.entries(expectedGrade3)){
 const qs=Object.values(grade3Bank[id]).flat();
 assert.equal(qs.length,total,id);
 assert.equal(new Set(qs.map(q=>q.prompt+'|'+q.answer)).size,total,id);
 for(const q of qs){const expected=solveGrade3(q,id);assert.equal(parse(q.answer),expected,JSON.stringify(q));assert(matches(q.answer,q.answer));assert(q.steps.length>=2);}
}
assert(matches('8:15','08:15'));
assert.equal(parse('24:00'),null);
assert.equal(parse('17:60'),null);

let samples=0, variants=0
for(let g=1;g<=8;g++)for(const {id} of grades[g])for(let l=3;l<=5;l++){
 if(id==='narnia')continue
 variants++
 for(let i=0;i<80;i++){
  const q=exercise(id,g,l), answer=g===3?solveGrade3(q,id):id==='order'&&g===4&&l===4?solveOrder(q.prompt):solve(q),actual=parse(q.answer)
  if(typeof answer==='number')assert(Math.abs(answer-actual)<1e-9,JSON.stringify(q))
  else assert.equal(actual,answer,q.prompt)
  assert(matches(q.answer,q.answer),q.prompt)
  assert(q.steps.length>=1&&q.steps.every(x=>x.length>2&&!/undefined|NaN|Infinity/.test(x)))
  samples++
 }
}
assert(matches(' 2/4 ', '0,5'))
assert(matches('−3', '-3'))
assert.equal(parse('1/0'),null)
assert.equal(parse(''),null)
assert.equal(matches('1,2,3','1,2'),false)
const p=profile('Test A'), b=profile('Test B'), date='2026-11-21'
for(let i=0;i<12;i++)gradeAnswer(p,4,'add',3,true,date)
assert.deepEqual(record(p,4,'add')[2],[12,12])
assert.deepEqual([p.coins,p.food,p.toys],[96,0,1])
assert.equal(progress(record(p,4,'add')),100)
assert.equal(rank(p).index,1)
assert.equal(rank(b).index,0)
const legacy=profile('Starszy profil')
legacy.grade=7
for(let i=0;i<12;i++)gradeAnswer(legacy,7,'pct',3,true,date)
assert.equal(progress(record(legacy,7,'pct')),100)
assert.equal(rank(legacy).index,1)
assert.equal(record(legacy,activeGrade,'pct')[2][0],0)
assert.equal(progress([[100,100],[20,20],[1,1],[0,0],[0,0]])<100,true)
assert.equal(progress([[0,0],[0,0],[13,10],[0,0],[0,0]])<100,true)
assert.equal(progress(record(p,3,'add')),0)
gradeAnswer(p,4,'add',3,false,date)
assert.equal(p.coins,92)
assert.equal(dailySet(4,date).length,3)
assert.notDeepEqual(dailySet(4,date),dailySet(4,'2026-11-22'))
assert(claim(p,4,'any',date))
assert(!claim(p,4,'any',date))
for(let i=0;i<12;i++)gradeAnswer(p,2,'add',1,true,date)
assert(!claim(p,2,'any',date))
assert(!claim(p,4,'any','2026-11-22'))
assert(!buy(b,0))
p.coins=10000
for(let i=0;i<animals.length;i++){
 const balance=p.coins
 assert(buy(p,i))
 assert.equal(p.coins,balance-animals[i][1])
 assert(!buy(p,i))
}
const now=Date.parse(date+'T12:00:00Z')
assert.deepEqual([b.coins,b.food,b.toys,Object.keys(b.pets).length],[0,0,0,0])
const snapshot={version:1,active:p.id,profiles:[p,b],theme:'dark',motion:false}
assert(valid(JSON.parse(JSON.stringify(snapshot))))
assert(valid({...snapshot,active:legacy.id,profiles:[legacy]}))
assert(valid({...snapshot,keepScreenAwake:true}))
assert(!valid({...snapshot,keepScreenAwake:'true'}))
assert(!valid({...snapshot,version:2}))
assert(!valid({...snapshot,profiles:[p,p]}))
assert(valid({...snapshot,profiles:[{...p,coins:-5},b]}))
assert(!valid({...snapshot,profiles:[{...p,coins:-0.5},b]}))

for(const [level,good,bad] of [[3,8,-4],[4,10,-5],[5,13,-7]]){
 assert.equal(pointsForAnswer(true,level),good)
 assert.equal(pointsForAnswer(false,level),bad)
}
const caretaker=profile('Opiekun')
caretaker.coins=1000
const evening=Date.parse('2026-11-24T22:59:00Z'),hour=3600000
assert(buy(caretaker,0,evening))
assert(buy(caretaker,1,evening))
assert(buySupply(caretaker,'ball'))
assert(!care(caretaker,0,'food',evening,'apple'))
assert(!care(caretaker,0,'food',evening,'meal'))
assert.equal(foodDuration(getSupply('apple')),5760000)
assert.equal(foodDuration(getSupply('crunch')),10368000)
assert.equal(foodDuration(getSupply('feast')),17280000)
assert.equal(feedingPointMs*150,24*hour)
for(const [id,n] of [['apple',3],['feast',5],['crunch',1]])for(let j=0;j<n;j++)assert(buySupply(caretaker,id))
assert.deepEqual(foodInventory(caretaker).map(row=>row.count),[3,1,5])
assert.equal(foodReserveMs(caretaker),198*feedingPointMs)
const balance=caretaker.coins
caretaker.credits=[evening]
const oldCredits=caretaker.credits.slice()
for(let j=0;j<5;j++)assert(care(caretaker,0,'food',evening,'feast'))
assert.equal(caretaker.pets[0].fedUntil,evening+24*hour)
assert.equal(caretaker.supplies.feast,0)
assert.equal(caretaker.coins,balance)
assert.deepEqual(caretaker.credits,oldCredits)
assert.equal(readPet(caretaker.pets[0],evening+12*hour).food,75)
assert.equal(readPet(caretaker.pets[0],evening+24*hour).food,0)
assert(care(caretaker,0,'food',evening+hour,'apple'))
assert.equal(caretaker.pets[0].fedUntil,evening+24*hour+5760000)
assert(care(caretaker,0,'food',evening+hour,'crunch'))
assert.equal(caretaker.pets[0].fedUntil,evening+24*hour+5760000+10368000)
assert.equal(readPet(caretaker.pets[0],evening+hour).food,150)
assert.equal(feedingStatus(caretaker,evening+hour).fed,1)
assert(care(caretaker,0,'sleep',evening+23*hour))
assert(care(caretaker,0,'play',evening+24*hour,'ball'))
assert.equal(caretaker.supplies.ball,2)
assert.equal(caretaker.coins,balance)
assert.deepEqual(foodInventory(caretaker).map(row=>row.count),[2,0,0])
assert.equal(foodReserveMs(caretaker),20*feedingPointMs)
const full={scale:150,food:150,happy:150,energy:150,sleep:0,updated:evening}
assert.equal(readPet(full,evening+24*hour).happy,75)
assert.equal(readPet(full,evening+48*hour).energy,0)
assert.equal(readPet(full,evening+48*hour).happy,0)
assert(valid({...snapshot,active:caretaker.id,profiles:[caretaker]}))
const deadline=caretaker.pets[0].fedUntil
caretaker.avatar={...caretaker.avatar,type:'pet',pet:0}
const late=deadline+3650*24*hour
for(const days of [1,6,7,30,365,3650]){
 const now=deadline+days*24*hour
 assert.equal(migratePets(caretaker,now).changed,false)
 assert.deepEqual(Object.keys(caretaker.pets),['0','1'])
 assert.equal(feedingStatus(caretaker,now).total,2)
 assert.equal(feedingStatus(caretaker,now).fed,0)
 assert.equal(readPet(caretaker.pets[0],now).food,0)
 assert.equal(caretaker.avatar.type,'pet')
 assert.equal(caretaker.coins,balance)
 assert.deepEqual(foodInventory(caretaker).map(row=>row.count),[2,0,0])
}
const reopened=JSON.parse(JSON.stringify(caretaker))
assert(valid({...snapshot,active:reopened.id,profiles:[reopened]}))
assert.equal(feedingStatus(reopened,late).total,2)
assert(care(reopened,0,'food',late,'apple'))
assert.equal(reopened.pets[0].fedUntil,late+5760000)
assert.equal(reopened.coins,balance)
assert.equal(reopened.supplies.apple,1)
assert.equal(feedingStatus(reopened,late).fed,1)
const restored=profile('Migracja')
restored.pets[0]={...full,food:0}
restored.pets[1]={...full,food:150,updated:evening+36*hour}
assert(migratePets(restored,evening+48*hour).changed)
assert.equal(restored.pets[0].fedUntil,evening+48*hour)
assert.equal(restored.pets[1].fedUntil,evening+60*hour)
assert(!migratePets(restored,late).changed)
assert.deepEqual(Object.keys(restored.pets),['0','1'])
const rescue=profile('Powrót');rescue.coins=60
assert(buy(rescue,0,evening))
assert(buySupply(rescue,'apple'))
assert.equal(rescue.coins,0)
assert(care(rescue,0,'food',late,'apple'))
assert.equal(rescue.pets[0].fedUntil,late+5760000)
assert.equal(rescue.coins,0)
assert(!care(rescue,0,'food',late,'apple'))
assert(!buySupply(rescue,'apple'))
assert(valid({...snapshot,active:rescue.id,profiles:[rescue]}))
const {verifyProfile}=await import('../dist/profile-lock.mjs')
assert(await verifyProfile(caretaker,'12'))
assert(!await verifyProfile(caretaker,'34'))
assert(await verifyProfile(caretaker,'12'))
assert(!await verifyProfile(caretaker,'12345'))
console.log(samples+' zadań, '+variants+' zestawień klasy, kategorii i trudności. Testy logiki gry i kopii zakończone pomyślnie.')
