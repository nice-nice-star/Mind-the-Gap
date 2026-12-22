// Branch on the actual menu rather than manufacturing combinations of flags.
// Counts are itineraries, not estimates of what players will do.
import assert from 'node:assert/strict'
import {script,newRun,collection} from '../src/story.ts'
import {days} from '../src/replay.ts'
import {fridayState} from '../src/friday.ts'
import {saturdayState} from '../src/saturday.ts'
import {endings,sundayState} from '../src/sunday.ts'

const branches=new Set(['2.VISIT','2.SOURCE','3.ACCESS','3.FILE','review3','4.VISIT','4.LEAD',
 '5.VISIT','5.MINUTES','5.SLOT','6.VISIT','6.PRESS'])
const rows={}
const answer=(s,key,value)=>key==='evening'?{...s,post:+value}:{...s,choices:{...s.choices,[key]:value}}
function walk(s){
 const lines=script(s),b=lines.at(-1)
 if(!b.options){
  const day=b.day??1
  assert.equal(b.who,'End of '+days[day-1])
  assert(day<7)
  return walk(answer(s,'chapter',days[day]))
 }
 const key=b.key.replace(/^[VD](?=\d\.)/,'')
 if(key==='7.MOTION')return audit(s,lines)
 const options=b.options.filter(([id,,lock])=>!lock&&id!=='Cynic')
 const testimony=options.find(([id])=>id==='Totals')
 const selected=branches.has(key)?options:[testimony??options[0]]
 assert(selected[0],b.key)
 for(const [value] of selected)walk(answer(s,b.key,value))
}
function audit(s,lines){
 const p=s.violet?'V':'D',c=s.choices
 const get=key=>c[p+key]
 const status=get('2.SOURCE')!=='Pledge'?'public':get('3.ACCESS')==='Broken'?'Wed':get('5.SLOT')==='Broken'?'Fri':get('6.PRESS')==='Broken'?'Sat':'kept'
 const sat=saturdayState(s),fri=fridayState(s),ids=collection(lines)
 const key=[s.registerPickup?'current':'previous',p,status].join(' ')
 const row=rows[key]??={weeks:0,A:0,B:0,C:0,ABC:0,ABC_room:0,ABC_room_bay:0}
 row.weeks++
 assert.equal(sat.kept,status==='kept')
 assert.equal(sat.broken,['Wed','Fri','Sat'].includes(status))
 assert.equal(sat.first,status==='Fri')
 assert.equal(sat.fullQuote,status==='Sat')
 assert.equal(sat.bookings,ids.includes('diary')||ids.includes('slips'))
 assert.equal(sat.schedule,ids.includes('schedule'))
 assert.equal(sat.declaration,ids.includes('declaration'))
 assert.equal(sat.room,get('5.MINUTES')==='Room')
 assert.equal(sat.signatures,get('5.VISIT')==='Signatures'||get('6.VISIT')==='Gathering')
 assert.equal(lines.some(b=>b.who==='A Matter of Principle'),sat.kept)
 const witnesses=lines.find(b=>b.key===p+'7.WITNESS').options.map(o=>o[0])
 assert.equal(witnesses.includes('Totals'),!s.violet&&sat.kept)
 assert.equal(witnesses.includes('Treasurer'),s.violet&&(sat.kept||status==='public'))
 const menu=b=>b.options.map(o=>o[0]).filter(id=>id.length===1)
 const expected=sat.bookings&&sat.signatures?['A','B']:['A']
 assert.deepEqual(menu(lines.at(-1)),expected)
 if(sat.schedule&&sat.declaration){
  s=answer(s,'compare','Attached')
  expected.push('C')
 }
 const b=script(s).at(-1)
 assert.deepEqual(menu(b),expected)
 if(expected.length===3){
  row.ABC++
  if(sat.room)row.ABC_room++
  if(sat.room&&fri.bayReady)row.ABC_room_bay++
  if(s.registerPickup)assert(!sat.room)
  if(status==='kept')assert(!fri.bayReady&&!sat.room)
 }
 for(const motion of expected){
  row[motion]++
  let run=answer(s,b.key,motion)
  for(let i=0;i<4;i++){
   const story=script(run),last=story.at(-1)
   if(last.options){
    run=answer(run,last.key,last.options[0][0])
    continue
   }
   assert.equal(last.who,'End of Sunday')
   assert.equal(sundayState(run).outcome,motion)
   assert.equal(story.filter(x=>x.text===endings[motion].decision).length,1)
   assert.equal(story.find(x=>x.panel==='paper').art,'after'+motion)
   assert.equal(story.filter(x=>x.who.endsWith('· Private message')).length,1)
   assert.equal(story.some(x=>x.text.includes('The exemption is in the windscreen')),motion==='A'&&fri.bayReady)
   assert.equal(story.some(x=>x.text.includes('opens hearing ·')),sat.first)
   if(!s.violet&&sat.kept)assert(story.some(x=>x.who==='Source · Private message'&&x.text.includes('figures are there')))
   break
  }
  assert.equal(script(run).at(-1).who,'End of Sunday')
 }
}
for(const registerPickup of [false,true])for(const vi of [true,false])walk({...newRun(vi),registerPickup})
for(const [key,r] of Object.entries(rows)){
 assert(r.A&&r.B&&r.C&&r.ABC,key)
 if(key.startsWith('previous')&&key.endsWith('Wed'))assert(r.ABC_room_bay>0)
 if(key.startsWith('current'))assert.equal(r.ABC_room,0)
}
assert.equal(Object.keys(rows).length,20)
console.table(rows)
