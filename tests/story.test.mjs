import {test} from 'node:test'
import assert from 'node:assert/strict'
import {newRun,script,file,collection,consequences,presets} from '../src/story.ts'

function run(violet,choices={},background=[0,0,0],points=presets.Reporter){
 const s={...newRun(violet),background,points}
 for(let i=0;i<22;i++){
  const lines=script(s), b=lines.at(-1)
  s.at=lines.length-1
  assert.deepEqual(script(JSON.parse(JSON.stringify(s))),lines)
  if(!b.options){assert.equal(b.who,'End of Monday');return {s,lines,report:file(s),flags:consequences(s)}}
  const choice=choices[b.key]??b.options[0][0]
  assert(b.options.some(([code,,lock])=>choice===code&&!lock))
  if(b.key==='evening')s.post=Number(choice)
  else s.choices[b.key]=choice
 }
 throw Error('loop')
}
test('All 27 Violet branches. A personal choice never becomes a public attachment.',()=>{
 for(const form of ['Work','Music','Query'])for(const ask of ['Lunch','Hours','Name'])for(const wing of ['Read','Shown','Closed']){
  const out=run(true,{'V1.FORM':form,'V1.ASK':ask,'V1.WING':wing})
  assert.deepEqual(out.flags,{activity:form,question:ask,wing})
  assert(out.report.summary)
  assert(!out.report.correction)
  assert(!JSON.stringify(out.report).includes('Thursday'))
 }
})
test('All student backgrounds, all four roles, both visits, correction and refusal',()=>{
 for(const a of [0,1,2])for(const b of [0,1,2])for(const c of [0,1,2])
 for(const role of ['Delegate','Reader','Individual','Chairs'])
 for(const visit of ['College','Shelter'])for(const note of ['Correct','Leave']){
  const {s,flags,report,lines}=run(false,{'D1.REP':role,'D1.VISIT':visit,'D1.NOTE':note,evening:'3'},[a,b,c],presets['Local wit'])
  assert.equal(s.post,3)
  assert.equal(flags.seen,visit==='Shelter')
  assert.equal(flags.margaretTrust,role==='Chairs'?1:0)
  assert.equal(!!report.correction,role!=='Reader'&&note==='Correct')
  assert.equal(report.concern,role==='Reader'||note==='Correct'?0:1)
  assert.equal(lines.some(x=>x.key==='D1.NOTE'),role!=='Reader')
  assert(lines.some(x=>x.text.includes(['side door','stamped envelope','leave of the chair'][b])))
  if(visit==='College')assert(!lines.some(x=>x.art==='bird'||x.key==='chat'))
 }
})
test('No locked choice or premature information. Echo closure is deterministic.',()=>{
 const s=newRun()
 assert(script(s).at(-1).options.at(-1)[2])
 assert(!file(s).entry)
 for(const flyer of ['Photo','Pass'])for(const post of ['0','1','2','3']){
  const {lines,flags}=run(false,{flyer,evening:post,pitch:'Refuse'})
  assert.equal(flags.echo,Number(post))
  assert.equal(flags.conformity,1)
  assert(!flags.seen)
  assert(!lines.some(x=>x.text.includes('See the pencil')))
 }
})
test('Files follow the current cursor, never later choices or the other route',()=>{
 const v=run(true).lines
 const until=(lines,id)=>collection(lines.slice(0,lines.findIndex(x=>x.exhibit===id)+1))
 assert.deepEqual(collection(v.slice(0,1)),[])
 assert.deepEqual(until(v,'b'),['b'])
 assert.deepEqual(until(v,'a'),['a','b'])
 assert.deepEqual(until(v,'front'),['a','b','front'])
 assert.deepEqual(until(v,'booking'),['a','b','front','booking'])
 for(const wing of ['Shown','Read','Closed']){
  const {lines}=run(true,{'V1.WING':wing})
  assert.deepEqual(collection(lines),['a','b','front','back'])
  assert.equal(lines.some(b=>b.exhibit==='booking'),wing==='Shown')
 }
 for(const flyer of ['Photo','Seen','Pass']){
  const {lines}=run(false,{flyer})
  assert.deepEqual(collection(lines),['a','b','front',...(flyer==='Seen'?['booking']:[])])
 }
 assert.deepEqual(collection(run(false,{'D1.VISIT':'College'}).lines),['a','b'])
})

import {tuesdayState} from '../src/tuesday.ts'

function secondDay(vi,picks,background=[0,0,0]){
 const {s,lines:monday}=run(vi,{},background)
 s.choices.chapter='Tuesday'
 for(let i=0;i<10;i++){
  const lines=script(s),b=lines.at(-1)
  s.at=lines.length-1
  assert.deepEqual(lines.slice(0,monday.length),monday)
  assert.deepEqual(script(JSON.parse(JSON.stringify(s))),lines)
  if(!b.options){
   assert.equal(b.who,'End of Tuesday')
   const first=lines.findIndex(b=>b.exhibit==='crop')
   assert.equal(lines[first].time,vi?'18.30':'19.06')
   assert(!collection(lines.slice(0,first)).includes('crop'))
   assert(!lines.some(b=>/five.year|costing|capacity subject/i.test(b.text)))
   return {s,lines,ids:collection(lines),state:tuesdayState(s)}
  }
  const code=picks[b.key]??b.options[0][0]
  assert(b.options.some(([id])=>id===code))
  s.choices[b.key]=code
 }
 throw Error('Tuesday stalled')
}

test('Tuesday · Violet separates her source, tapes, timing and bay application',()=>{
 for(const source of ['Pledge','Club'])for(const visit of ['Pub','Street'])for(const first of [true,false]){
  const pub=visit==='Pub'
  const {ids,state,lines}=secondDay(true,{'V2.VISIT':visit,'V2.SOURCE':source,'V2.TAPES':first?'Archive':'Home','V2.BAY':first?'Bay':'Timed'})
  assert.equal(ids.includes('diary'),pub)
  assert.equal(ids.includes('notice'),!pub)
  assert.equal(state.archive,pub&&first)
  assert.equal(state.bay,!pub&&first)
  assert.equal(state.timed,!pub&&!first)
  assert.equal(state.pledge,source==='Pledge')
  assert.equal(lines.filter(b=>b.key?.startsWith('V2.')).length,3)
 }
})

test('Tuesday · student replies, promises, restricted documents, daily posts and chat',()=>{
 for(const source of ['Public','Pledge'])for(const visit of ['Pub','Street'])for(const thread2 of ['Local','Duty','Open','Pass'])for(const tie of [0,1,2]){
  const pub=visit==='Pub'
  const {s,state,lines,ids}=secondDay(false,{'D2.VISIT':visit,'D2.SOURCE':source,thread2,echo2:'3'},[0,0,tie])
  assert.equal(s.post,0)
  assert.equal(state.post,3)
  assert.equal(state.pledge,source==='Pledge')
  assert.equal(ids.includes('diary'),pub)
  assert.equal(state.violetTrust,+pub)
  assert.equal(state.yusufTrust,+!pub)
  assert.equal(file(s).statement,thread2==='Pass'?undefined:lines.find(b=>b.key==='thread2').decision)
  assert(!lines.find(b=>b.key==='chat2').options.some(([id])=>id===s.choices.chat))
  assert(!lines.some(b=>/sister’s the one selling/.test(b.text)))
 }
})

import {wednesdayState} from '../src/wednesday.ts'

function thirdDay(vi,picks){
 const {s,lines:tuesday}=secondDay(vi,picks)
 s.choices.chapter='Wednesday'
 for(let i=0;i<12;i++){
  const lines=script(s),b=lines.at(-1)
  s.at=lines.length-1
  assert.deepEqual(lines.slice(0,tuesday.length),tuesday)
  assert.deepEqual(script(JSON.parse(JSON.stringify(s))),lines)
  if(!b.options){
   assert.equal(b.who,'End of Wednesday')
   const start=lines.findIndex(b=>b.exhibit==='full')
   assert.equal(lines[start].time,vi?'08.11':'14.00')
   assert(!collection(lines.slice(0,start)).includes('full'))
   assert(collection(lines).includes('full'))
   assert.doesNotMatch(JSON.stringify(lines.slice(0,start)), /Project Harbour|NQP\/TA\/036|Interim Accommodation Provision/i)
   assert.match(lines[start].text,/Project Harbour/)
   assert(!lines.some(b=>/five-year|Question 17/.test(b.text)))
   const review=lines.findIndex(b=>b.who==='CIVIC · Review')
   assert(review>start)
   assert(!file(s,lines.slice(0,review)).review)
   return {s,lines,state:wednesdayState(s),report:file(s)}
  }
  const code=picks[b.key]??b.options[0][0]
  assert(b.options.some(([id])=>id===code))
  s.choices[b.key]=code
 }
 throw Error('Wednesday stalled')
}

test('Wednesday · independent review, source bargain and public correction on both routes',()=>{
 for(const vi of [true,false]){
  const key=vi?'V':'D'
  const actions=vi?['Pinned','Direct','Deferred']:['Private','Public','Amplify','Reject','Wait']
  for(const visit of ['Desk','Table'])for(const act of actions)
  for(const access of ['Broken','Refused','Absent'])for(const review of ['Filed','Unfiled']){
   const {state,lines,report}=thirdDay(vi,{
    [key+'2.SOURCE']:access==='Absent'?(vi?'Club':'Public'):'Pledge',
    [vi?'V3.CHECK':'D3.VISIT']:visit,[key+'3.IMAGE']:act,
    [vi?'V3.FILE':'review3']:review,[key+'3.ACCESS']:access,caption3:'Alarm'
   })
   assert.equal(state.response,vi?act:act==='Private'?'Pinned':act==='Public'?'Direct':'Deferred')
   assert.equal(lines.some(b=>b.key===key+'3.ACCESS'),access!=='Absent')
   assert.equal(state.early,access==='Broken')
   assert.equal(state.live,access==='Refused')
   assert.equal(!!report.attachment,review==='Filed')
   assert.equal(report.concern,review==='Filed'?1:2)
   assert(!JSON.stringify(report).includes('dangerous'))
   assert.equal(state.alarm,!vi)
   assert.equal(lines.some(b=>b.art==='hall'),visit==='Desk')
   assert.equal(lines.some(b=>b.who==='Echo · Post removed'),state.response==='Direct')
  }
 }
})
test('Wednesday · third conversation joke is optional and never alters the record',()=>{
 const a=thirdDay(false,{invitation:'Invite'}),b=thirdDay(false,{invitation:'Decline'})
 assert(a.lines.some(b=>b.who==='I Can Fix Her'))
 assert(!b.lines.some(b=>b.who==='I Can Fix Her'))
 assert.deepEqual(a.report,b.report)
 assert.equal(new Set(a.state.topics).size,3)
 assert(!thirdDay(false,{chat2:'Pass'}).lines.some(b=>b.key==='invitation'))
})

import {thursdayState,headlines,reply} from '../src/thursday.ts'

function dayFour(vi,picks,points=presets.Reporter){
 const {s,lines:previous}=thirdDay(vi,picks)
 s.points=[...points]
 s.choices.chapter='Thursday'
 for(let count=0;count<15;count++){
  const lines=script(s),last=lines.at(-1)
  s.at=lines.length-1
  assert.deepEqual(script(JSON.parse(JSON.stringify(s))),lines)
  if(!last.options){
   assert.equal(last.who,'End of Thursday')
   assert.equal(lines[previous.length].day,4)
   assert.equal(lines.find(b=>b.exhibit==='bulletin').time,'12.10')
   assert.equal(lines.find(b=>b.exhibit==='press').time,'13.00')
   assert(!lines.filter(b=>b.day===4&&b.time<'12.10').some(b=>b.text.includes('five-year')))
   return {s,lines,ids:collection(lines),state:thursdayState(s),record:file(s)}
  }
  const choice=picks[last.key]??last.options[0][0]
  assert(last.options.some(([id])=>id===choice),last.key+' '+choice)
  s.choices[last.key]=choice
 }
 throw Error('Thursday stalled')
}
test('Thursday · public bulletin, confidential shop scene and document gates',()=>{
 assert.equal(new Set(headlines.map(h=>reply[h.quote])).size,3)
 for(const vi of [true,false])for(const visit of ['Hall','Shop'])
 for(const early of [false,true])for(const filed of [false,true])for(const help of [false,true]){
  const k=vi?'V':'D'
  const {s,lines,ids,state}=dayFour(vi,{
   [k+'2.SOURCE']:'Pledge',[k+'3.ACCESS']:early?'Broken':'Refused',
   [vi?'V3.FILE':'review3']:filed?'Filed':'Unfiled',
   [k+'4.VISIT']:visit,[k+'4.LEAD']:help?(vi?'Late':'Fold'):'Rest'
  })
  const hall=visit==='Hall',e2=early||hall
  assert.equal(ids.includes('schedule'),e2)
  assert.equal(ids.includes('declaration'),false)
  assert.equal(state.appointment,filed&&early)
  assert.equal(state.reserved,help&&!e2)
  assert.equal(ids.includes('sketch'),help&&(early||hall))
  assert.equal(lines.some(b=>b.who==='Samir'),!hall)
  assert.equal(state.library,!hall)
  assert.equal(state.compared,false)
  assert.equal(lines.filter(b=>b.who==='Samir'&&b.exhibit).length,0)
  assert(!JSON.stringify(file(s)).includes('Samir'))
  s.choices.compare='Attached'
  assert.equal(thursdayState(s).compared,false)
  assert.deepEqual(script(s),lines)
 }
})
test('Thursday · only opposite public commitments count, once per save',()=>{
 for(const before of ['Local','Duty','Open','Pass'])for(const now of ['Local','Duty','Open','Pass']){
  const {s,lines,state,record}=dayFour(false,{thread2:before,thread4:now,'D3.IMAGE':'Amplify',append4:'Append'})
  const changed=['LocalDuty','DutyLocal'].includes(before+now)
  assert.equal(state.reversal,changed)
  assert.equal(lines.filter(b=>b.key==='challenge').length,+changed)
  assert.equal(lines.filter(b=>b.key==='proof4').length,Number(!changed))
  const old=file(s,lines.filter(b=>b.day!==4))
  assert.equal(record.concern,old.concern+Number(changed))
  assert.equal(record.reversal,changed)
  assert.deepEqual(file(structuredClone(s)),record)
  assert.deepEqual(thursdayState(structuredClone(s)),state)
 }
})
test('Thursday · skills, later annex, pressure and denial',()=>{
 const base={thread2:'Duty',thread4:'Local','D3.ACCESS':'Refused','D4.VISIT':'Shop','D4.LEAD':'Fold'}
 const late=dayFour(false,base)
 assert(!late.state.schedule&&late.state.reserved)
 assert(!late.lines.find(b=>b.key==='challenge').options.some(x=>x[0]==='Reason'))
 for(const challenge of ['Reason','Empathy','Nerve','Rhetoric','Cynicism','Absurdity','Clarify']){
  const points=['Rhetoric','Cynicism','Absurdity'].includes(challenge)?presets['Local wit']:presets.Reporter
  const {state}=dayFour(false,{...base,'D4.VISIT':'Hall',challenge,context:'Deny'},points)
  assert.equal(state.callback,challenge==='Rhetoric'?'denial':['Absurdity','Cynicism'].includes(challenge)?'unresolved':'candour')
 }
})
test('Thursday · last Chatter topic reaches the joke once, without changing CIVIC',()=>{
 const picks={chat2:'Pass',chat4:'Archive'}
 const a=dayFour(false,{...picks,invitation4:'Invite'})
 const b=dayFour(false,{...picks,invitation4:'Decline'})
 assert.equal(a.lines.filter(x=>x.who==='I Can Fix Her').length,1)
 assert.equal(b.lines.filter(x=>x.who==='I Can Fix Her').length,0)
 assert.deepEqual(a.record,b.record)
 assert(!dayFour(false,{}).lines.some(x=>x.key==='invitation4'))
})

import {fridayState,riders} from '../src/friday.ts'
function dayFive(vi,picks,points=presets.Reporter){
 const {s,lines:before,record}=dayFour(vi,picks,points)
 s.choices.chapter='Friday'
 for(let count=0;count<14;count++){
  const lines=script(s),last=lines.at(-1)
  s.at=lines.length-1
  assert.deepEqual(script(JSON.parse(JSON.stringify(s))),lines)
  assert.deepEqual(lines.slice(0,before.length),before)
  if(!last.options){
   assert.equal(last.who,'End of Friday')
   assert.equal(lines[before.length].day,5)
   assert.equal(lines.find(b=>b.exhibit==='gazette').time,'21.00')
   assert.equal(file(s,lines.slice(0,lines.findIndex(b=>b.exhibit==='copy'))).concern,record.concern)
   return {s,lines,state:fridayState(s),ids:collection(lines),delta:file(s).concern-record.concern}
  }
  const choice=picks[last.key]??last.options[0][0]
  assert(last.options.some(([id])=>id===choice),last.key+' '+choice)
  s.choices[last.key]=choice
 }
 throw Error('Friday stalled')
}
test('Friday · only the submitted answer affects the tally, never the rider or diary',()=>{
 for(const form of ['Printed','Reverse','Held'])for(const rider5 of ['0','1','2','None']){
  const {s,state,delta,ids}=dayFive(false,{'D5.FORM':form,rider5,box5:'3'})
  assert.equal(state.rider,riders[Number(rider5)])
  assert.equal(state.total,form==='Held'?47:48)
  assert.equal(state.favourable,form==='Printed'?48:47)
  assert.equal(state.headline.startsWith('Broad'),form==='Reverse')
  assert.equal(delta,Number(form==='Reverse'))
  assert.equal(state.stamp,form==='Held'?'Private draft':'Outside the scope of this question')
  assert(state.renewed&&ids.includes('copy'))
  assert(!JSON.stringify(file(s)).includes('Renewed'))
  if(state.rider)assert(!JSON.stringify(file(s)).includes(state.rider))
 }
 for(let i=0;i<4;i++)assert.equal(dayFive(false,{box5:String(i)}).state.box,i)
})
test('Friday · only college offers minutes, public evidence still needs explicit attachment',()=>{
 for(const vi of [true,false])for(const route of ['Room','E2','Signatures']){
  const k=vi?'V':'D'
  const {s,lines,state,ids}=dayFive(vi,{
   [k+'2.VISIT']:'Street',[k+'2.SOURCE']:'Pledge',[k+'3.ACCESS']:'Refused',
   [vi?'V3.FILE':'review3']:'Filed',[k+'4.VISIT']:'Shop',[k+'4.LEAD']:vi?'Late':'Fold',
   [k+'5.VISIT']:route==='Signatures'?route:'College',[k+'5.MINUTES']:route
  })
  assert.equal(ids.includes('slips'),route!=='Signatures')
  assert(!ids.includes('diary'))
  assert.equal(state.signatures,route==='Signatures')
  assert.equal(state.room,route==='Room')
  assert.equal(ids.includes('schedule'),route==='E2')
  assert.equal(lines.some(b=>b.key===k+'5.MINUTES'),!state.signatures)
  assert.equal(state.compared,false)
  s.choices.compare='Attached'
  assert.equal(fridayState(s).compared,false) // the public register is still closed
  assert.deepEqual(script(s),lines)
 }
})
test('Friday · commitment, delivery and public record survive reload',()=>{
 for(const vi of [true,false])for(const broken of [true,false])for(const slot of ['Refused','Broken']){
  const k=vi?'V':'D'
  const {lines,state,delta}=dayFive(vi,{
   [k+'2.VISIT']:'Pub',[k+'2.SOURCE']:'Pledge',[k+'3.ACCESS']:broken?'Broken':'Refused',
   [k+'5.SLOT']:slot,[k+'5.FORM']:'Reverse','D5.BAY':'Return'
  })
  assert.equal(lines.some(b=>b.key===k+'5.SLOT'),!broken)
  assert.equal(state.first,!broken&&slot==='Broken')
  assert.equal(state.live,!broken&&slot==='Refused')
  assert.equal(state.bay,vi)
  assert.equal(delta,1)
 }
})
test('Friday · callbacks, deferred Chatter and no second Echo after a reload',()=>{
 const picks={thread2:'Duty',thread4:'Local',challenge:'Admit',chat2:'Pass',chat4:'Pass',chat5:'Archive',invitation5:'Invite',echo5:'1'}
 const {lines,s,state}=dayFive(false,picks)
 assert(lines.some(b=>b.text==='Want me to wait while you read it?'))
 assert(lines.some(b=>b.text.includes('who’s got a dog')))
 assert.equal(lines.filter(b=>b.who==='I Can Fix Her').length,1)
 assert.equal(state.post,1)
 assert(!lines.some(b=>b.key==='echo5'))
 assert.deepEqual(script(structuredClone(s)),lines)
 const {lines:denied}=dayFive(false,{...picks,challenge:'Rhetoric',context:'Deny','D5.VISIT':'College'},presets['Local wit'])
 assert(denied.some(b=>b.text.includes('both dated printouts')))
 assert(!denied.some(b=>b.text.includes('who’s got a dog')))
})
test('Friday · financial background, receipt and document release times',()=>{
 const {s,lines}=dayFive(false,{'D2.VISIT':'Street','D2.BAY':'Bay','D2.SOURCE':'Public','D5.VISIT':'College','D5.FORM':'Held',caption5:'Pass'})
 assert(!lines.some(b=>b.key==='D5.BAY'||b.key==='D5.SLOT'))
 assert(!fridayState(s).renewed)
 assert(lines.some(b=>b.text.includes('checked the reference')))
 for(const [i,text] of ['paid for the quarter','promise in writing','when the van can arrive'].entries()){
  const alt=structuredClone(s)
  alt.background[0]=i
  assert(script(alt).some(b=>b.day===5&&b.text.includes(text)))
 }
 for(const id of ['slips','survey','copy','gazette']){
  const at=lines.findIndex(b=>b.exhibit===id)
  assert(at>0)
  assert(!collection(lines.slice(0,at)).includes(id))
  assert(collection(lines.slice(0,at+1)).includes(id))
 }
})

import {saturdayState} from '../src/saturday.ts'
function daySix(vi,picks,points){
 const {s,lines:before}=dayFive(vi,picks,points)
 const civic=file(s)
 s.choices.chapter='Saturday'
 for(let i=0;i<10;i++){
  const lines=script(s),last=lines.at(-1)
  s.at=lines.length-1
  assert.deepEqual(lines.slice(0,before.length),before)
  assert.deepEqual(script(structuredClone(s)),lines)
  if(!last.options){
   assert.equal(last.who,'End of Saturday')
   assert.deepEqual(file(s),civic)
   assert.equal(lines.filter(b=>b.text.includes('same stapler')).length,1)
   assert.equal(lines.some(b=>b.text.includes('Graham asked')),vi)
   assert.equal(lines.find(b=>b.exhibit==='hearing').time,'22.40')
   return {s,lines,state:saturdayState(s),ids:collection(lines)}
  }
  const choice=picks[last.key]??last.options[0][0]
  assert(last.options.some(([id])=>id===choice),last.key+' '+choice)
  s.choices[last.key]=choice
 }
 throw Error('Saturday stalled')
}
test('Saturday · late recovery requires a deliberate comparison, one favour only',()=>{
 for(const vi of [true,false])for(const job of ['Meals','Archive','Rehearsed']){
  const k=vi?'V':'D'
  const {s,lines,state,ids}=daySix(vi,{
   [k+'2.VISIT']:'Street',[k+'3.ACCESS']:'Refused',[vi?'V3.FILE':'review3']:'Unfiled',
   [k+'4.VISIT']:'Shop',[k+'4.LEAD']:vi?'Late':'Fold',[k+'5.VISIT']:'College',[k+'5.MINUTES']:'E2',
   [k+'6.VISIT']:'Register',[k+'6.PLEDGE']:job})
  assert.equal(ids.includes('summons'),!vi)
  assert(!collection(lines.slice(0,lines.findIndex(b=>b.day===6))).includes('declaration'))
  assert(ids.includes('schedule')&&ids.includes('declaration'))
  assert.equal(state.archive,job==='Archive')
  assert(!state.room)
  assert(!lines.find(b=>b.key===k+'6.PLEDGE').options.some(([id])=>['Room','Signatures'].includes(id)))
  assert.equal(state.rehearsed,job==='Rehearsed')
  assert.deepEqual(state.motions.map(m=>m.ready),[true,false,false])
  s.choices.compare='Attached'
  assert(saturdayState(s).motions[2].ready)
  assert.deepEqual(script(s),lines)
 }
})
test('Saturday · three refusals, separate rewards for each breach and public alternatives',()=>{
 for(const vi of [true,false])for(const breach of [0,3,5,6,'public']){
  const k=vi?'V':'D'
  const {lines,state}=daySix(vi,{
   [k+'2.SOURCE']:breach==='public'?(vi?'Club':'Public'):'Pledge',
   [k+'3.ACCESS']:breach===3?'Broken':'Refused',[k+'5.SLOT']:breach===5?'Broken':'Refused',
   [k+'6.PRESS']:breach===6?'Broken':'Kept'})
  assert.equal(state.kept,breach===0)
  assert.equal(state.broken,[3,5,6].includes(breach))
  assert.equal(state.first,breach===5)
  assert.equal(state.fullQuote,breach===6)
  assert.equal(lines.filter(b=>b.who==='A Matter of Principle').length,Number(!breach))
  assert.equal(lines.some(b=>b.key===k+'6.PRESS'),breach===0||breach===6)
  if(!vi)assert.equal(state.testimony,breach===0?'Anonymous totals':'Public rounded figures only')
 }
})
test('Saturday · shared exchange, clippings and missing tasks on both itineraries',()=>{
 for(const visit of ['Gathering','Register'])for(const action of ['Public','Amplify','Private','Wait']){
  const {s,lines,state}=daySix(false,{'D3.IMAGE':action,'D5.VISIT':'College','D5.MINUTES':'Room','D6.VISIT':visit,minute6:'Violet',echo6:'1'})
  assert.equal(state.clipping.includes('margin'),action==='Public')
  assert.equal(state.clipping.includes('AT'),action==='Amplify')
  assert.equal(state.correction.includes('minutes'),['Wait','Amplify'].includes(action))
  assert.equal(lines.some(b=>b.who==='Yusuf · Gazette clip'),visit==='Register')
  const jobs=lines.find(b=>b.key==='D6.PLEDGE').options.map(o=>o[0])
  assert.deepEqual(jobs,['Notices','Rehearsed'])
  assert(lines.some(b=>b.text.includes('staples out')))
  assert.equal(state.post,1)
  assert.equal(s.choices.echo6,'1')
 }
})

import {sundayState} from '../src/sunday.ts'
function daySeven(vi,picks={},attach=true,points){
 const {s,lines:before}=daySix(vi,picks,points)
 s.choices.chapter='Sunday'
 for(let i=0;i<10;i++){
  const lines=script(s),b=lines.at(-1)
  s.at=lines.length-1
  assert.deepEqual(lines.slice(0,before.length),before)
  assert.deepEqual(script(structuredClone(s)),lines)
  if(!b.options){
   assert.equal(b.who,'End of Sunday')
   assert.equal(lines.filter(b=>b.panel==='report').length,1)
   assert.equal(lines.filter(b=>b.who.endsWith('· Private message')&&b.day===7).length,1)
   return {s,lines:lines.slice(before.length),state:sundayState(s)}
  }
  if(attach&&b.key.endsWith('.MOTION')&&!s.choices.compare){
   s.choices.compare='Attached'
   assert.equal(script(s)[s.at].key,b.key)
   continue
  }
  const value=picks[b.key]??b.options[0][0]
  assert(b.options.some(([id])=>id===value),b.key+' '+value)
  s.choices[b.key]=value
 }
 throw Error('Sunday stalled')
}
test('Sunday · all six epilogues, last words and both speaking orders',()=>{
 for(const vi of [true,false])for(const motion of ['A','B','C'])for(const first of [true,false]){
  const k=vi?'V':'D'
  const {lines,state}=daySeven(vi,{[k+'2.SOURCE']:'Pledge',[k+'3.ACCESS']:'Refused',[k+'4.VISIT']:'Hall',[k+'5.SLOT']:first?'Broken':'Refused',[k+'6.VISIT']:'Register',[k+'7.MOTION']:motion,[k+'7.QUOTE']:(vi?['Own','Bird','Chair']:['Voice','Date','Question'])['ABC'.indexOf(motion)]})
  assert.equal(state.outcome,motion)
  assert.equal(lines.find(b=>b.panel==='paper').art,'after'+motion)
  assert.equal(lines.find(b=>b.key===k+'7.QUOTE').decision,state.line)
  assert.equal(lines.at(-2).panel,vi?'bird':'card')
  if(!vi){
   assert.equal(lines.findIndex(b=>b.art==='row7')>lines.findIndex(b=>b.key==='D7.QUOTE'),first)
   assert.equal(lines.filter(b=>b.text.includes('When you say the room')).length,1)
  }
 }
})
test('Sunday · an objection or abstention leaves the draft in force, without evidence no alternative is offered',()=>{
 for(const vi of [true,false]){
  const k=vi?'V':'D'
  const {lines,state}=daySeven(vi,{[k+'5.VISIT']:'College',[k+'5.MINUTES']:'Room',[k+'6.VISIT']:'Register',[k+'6.PLEDGE']:'Rehearsed',[k+'7.MOTION']:'Object'},false)
  assert.deepEqual(lines.find(b=>b.key===k+'7.MOTION').options.map(o=>o[0]),vi?['A','Object']:['A','Object','Abstain'])
  assert.equal(state.outcome,'A')
 }
 assert.equal(daySeven(false,{'D7.MOTION':'Abstain'}).state.outcome,'A')
})
test('Sunday · private drafts stay private, seating controls audibility, trust controls the witness',()=>{
 for(const held of [true,false])for(const close of [true,false]){
  const {lines}=daySeven(false,{'D5.FORM':held?'Held':'Reverse',rider5:'0','D7.WITNESS':close?'Violet':'Alone'})
  assert.equal(lines.some(b=>b.text===riders[0]),!held)
  assert.equal(lines.some(b=>b.text.includes('Can I have my original back')),close)
 }
 for(const broken of [true,false]){
  const {lines}=daySeven(true,{'V2.SOURCE':'Pledge','V3.ACCESS':broken?'Broken':'Refused','V5.SLOT':'Refused','V6.PRESS':'Kept'})
  assert.equal(lines.find(b=>b.key==='V7.WITNESS').options.some(o=>o[0]==='Treasurer'),!broken)
 }
})
test('Sunday · streaks use exactly one timeline and stop on question or skip',()=>{
 const {s}=daySeven(false)
 for(const i of [0,1,2,3]){
  s.post=i
  for(let n=2;n<=7;n++)s.choices['echo'+n]=String(i)
  const streak=sundayState(s).streak
  assert.equal(!!streak,i<2)
  if(streak)assert.equal(script(s).filter(b=>b.who===streak).length,1)
  s.choices.echo5='3'
  assert.equal(sundayState(s).streak,'')
 }
})
test('Sunday · broken confidence overrides other mail, red dots stay private and the last errand wins',()=>{
 for(const job of ['Archive','Room','Rehearsed']){
  const {lines}=daySeven(false,{'D2.VISIT':'Street','D2.SOURCE':'Public','D5.VISIT':job==='Room'?'College':'Signatures','D6.PLEDGE':job==='Room'?'Rehearsed':job})
  const name=lines.find(b=>b.who.endsWith('· Private message')).who
  assert.equal(name.split(' ·')[0],job==='Archive'?'Violet':job==='Room'?'Oliver':'Yusuf')
 }
 const {lines,state}=daySeven(false,{'D2.SOURCE':'Pledge','D3.ACCESS':'Refused','D5.SLOT':'Refused','D6.PRESS':'Broken'})
 assert.equal(lines.find(b=>b.who==='Source · Private message').text,'Please use the office number from now on.')
 assert(lines.find(b=>b.who==='Gazette · Photograph').text.includes(state.line))
})
test('Sunday · Friday totals do not select a motion and the microphone cannot restore a missing annex',()=>{
 for(const form of ['Printed','Reverse','Held']){
  const {lines,state}=daySeven(true,{'V2.SOURCE':'Club','V4.VISIT':'Shop','V4.LEAD':'Rest','V5.VISIT':'Signatures','V5.FORM':form,'V6.VISIT':'Register','V7.WITNESS':'Oliver','V7.MOTION':'B'})
  assert.equal(state.outcome,'B')
  assert(!lines.find(b=>b.key==='V7.MOTION').options.some(o=>o[0]==='C'))
  assert(lines.some(b=>b.text.includes('£9.50')))
 }
})

import {conversation,beginWeek,recover,finish} from '../src/hypothetical.ts'
test('Cold open · first game, old records, and a frozen replay context',()=>{
 const first=newRun(true)
 beginWeek(first,{})
 assert.equal(first.coldOpen,undefined)
 const {s}=daySeven(false,{'D5.FORM':'Reverse','D7.MOTION':'B'})
 const legacy={latest:'B',student:'B'}
 const recovered=recover(legacy,[{...s,at:0},null,s])
 assert.equal(recovered.previous.name,s.name)
 assert.equal(recovered.previous.reverse,true)
 assert.equal(recover(legacy,[{...s,at:0}]).previous,undefined)
 const replay=newRun(true)
 beginWeek(replay,recovered)
 assert.equal(replay.coldOpen.trial,2)
 assert.deepEqual(script(replay),script(first))
 const lines=conversation(replay.coldOpen)
 assert(lines.some(b=>b.text.includes('Against demolition')))
 assert(lines.some(b=>b.text.includes('public health')))
 assert(!lines.some(b=>b.text.includes('Higher education')))
 assert.equal(lines.at(-2).shot,'file')
 const next=finish(recovered,{...daySeven(true).s,trial:2})
 const third=newRun()
 beginWeek(third,next)
 const extra=conversation(third.coldOpen)
 assert.equal(third.trial,3)
 assert(extra.some(b=>b.text.includes('Higher education')))
 assert(extra.some(b=>b.text.includes('Duplicate Participation Review')))
 assert.deepEqual(conversation(structuredClone(replay.coldOpen)),lines)
})
test('Cold open · a single previous outcome and Echo streak select the inserts',()=>{
 for(const [outcome,phrase] of [['A','six days early'],['B','public health'],['C','Of its independence']]){
  for(const [streak,line] of [['A Man for All Seasons','Particularly then'],['Independent, Apparently','dependent form'],['','']]){
   const lines=conversation({trial:2,at:0,both:false,previous:{outcome,streak}})
   assert(lines.some(b=>b.text.includes(phrase)))
   if(line)assert(lines.some(b=>b.text.includes(line)))
   assert.equal(lines.filter(b=>/Particularly then|dependent form/.test(b.text)).length,Number(!!line))
  }
 }
})

test('Print room · six skills, three ordinary replies and a private proof',()=>{
 const base={thread2:'Pass',thread4:'Pass','D4.VISIT':'Hall','D4.LEAD':'Fold'}
 const reference=dayFour(false,{...base,proof4:'Pass'})
 const endings={Reason:'Wednesday is now',Empathy:'paper form',Rhetoric:'initials off',Nerve:'offices are now closed',Cynicism:'underlines the question',Absurdity:'Neither of you laughs',Ring:'little longer',Council:'They sent me the leaflet',Pass:'dry corner'}
 for(const [proof4,fragment] of Object.entries(endings)){
  const points=['Rhetoric','Cynicism','Absurdity'].includes(proof4)?presets['Local wit']:presets.Reporter
  const {s,lines,state,ids,record}=dayFour(false,{...base,proof4},points)
  const at=lines.findIndex(b=>b.key==='proof4')
  assert.equal(lines[at].place,'College print room')
  assert.deepEqual(lines[at].options.map(o=>o[0]),['Ring',...(points===presets.Reporter?['Reason','Empathy','Nerve']:['Rhetoric','Cynicism','Absurdity']),'Council','Pass'])
  assert(lines.slice(at+1,lines.findIndex(b=>b.key==='D4.LEAD')).some(b=>b.text.includes(fragment)))
  assert.equal(state.proof,proof4)
  assert.equal(state.oliverTrust,proof4==='Rhetoric'?0:1)
  assert.deepEqual(ids,reference.ids)
  assert.deepEqual(record,reference.record)
  const waiting=structuredClone(s)
  delete waiting.choices.proof4
  assert.equal(script(waiting).length,at+1)
  assert.equal(script(waiting).at(-1).decision,undefined)
 }
 assert(!dayFour(true,{}).lines.some(b=>b.key==='proof4'))
})
test('Print room · no borrowing a later annex or moving a legacy save',()=>{
 const picks={'D3.ACCESS':'Refused','D4.VISIT':'Shop','D4.LEAD':'Fold',proof4:'Absurdity'}
 const {s,lines,state}=dayFour(false,picks,[2,2,1,1,2,2])
 assert(state.reserved&&!state.schedule&&!state.scheduleBeforeThread)
 assert.deepEqual(lines.find(b=>b.key==='proof4').options.map(o=>o[0]),['Ring','Empathy','Cynicism','Absurdity','Council','Pass'])
 assert(lines.some(b=>b.text.includes('alternate Wednesdays')))
 const legacy=structuredClone(s)
 delete legacy.printRoom
 delete legacy.choices.proof4
 const start=lines.findIndex(b=>b.key==='thread4')+1
 const end=lines.findIndex(b=>b.text.startsWith('I’ve got one hour left'))
 assert.deepEqual(script(legacy),[...lines.slice(0,start),...lines.slice(end)])
 const sunday=daySeven(false).s
 const old=structuredClone(sunday)
 delete old.printRoom
 delete old.choices.proof4
 old.at=script(old).length-1
 assert.equal(script(JSON.parse(JSON.stringify(old)))[old.at].who,'End of Sunday')
 assert.deepEqual(script(old).find(b=>b.key==='D7.MOTION'),script(sunday).find(b=>b.key==='D7.MOTION'))
})

test('Sunday · private proof, public opening and evidence remain separate',()=>{
 const common={'D4.VISIT':'Hall','D6.VISIT':'Register','D7.WITNESS':'Oliver','D7.MOTION':'A',thread4:'Pass'}
 const check={Reason:'two different promises',Empathy:'stationery',Rhetoric:'Which half?',Cynicism:'Democratic Services',Absurdity:'space on the back'}
 for(const [opening7,fragment] of Object.entries(check)){
  const wit=['Rhetoric','Cynicism','Absurdity'].includes(opening7)
  const {lines,state}=daySeven(false,{...common,opening7,proof4:opening7},false,wit?presets['Local wit']:presets.Reporter)
  const options=key=>lines.find(b=>b.key===key).options.map(o=>o[0])
  assert.deepEqual(options('opening7'),wit?['Separate','Pass','Rhetoric','Cynicism','Absurdity']:['Separate','Pass','Reason','Empathy'])
  assert.equal(options('D7.QUOTE').includes('Nerve'),!wit)
  assert(!options('D7.MOTION').includes('C'))
  assert(lines.some(b=>b.text.includes(fragment)))
  assert(!lines.some(b=>b.text.includes('solicitor')))
  assert.equal(state.outcome,'A')
 }
 const {lines}=daySeven(false,{...common,proof4:'Pass',opening7:'Empathy'})
 assert(lines.some(b=>b.text.includes('public side')))
 assert(!lines.some(b=>b.text.includes('Graham asked')))
})
test('Sunday · no documents, no evidence shortcuts, reversal still gets a hearing',()=>{
 const picks={thread2:'Duty',thread4:'Local',challenge:'Admit','D2.SOURCE':'Public','D3.ACCESS':'Refused',review3:'Unfiled','D4.VISIT':'Shop','D4.LEAD':'Rest','D5.VISIT':'College','D5.MINUTES':'Room','D6.VISIT':'Gathering',opening7:'Pass'}
 const {lines}=daySeven(false,picks,false,[2,1,2,2,2,1])
 assert.deepEqual(lines.find(b=>b.key==='opening7').options.map(o=>o[0]),['Separate','Pass','Rhetoric'])
 assert(!lines.find(b=>b.key==='D7.MOTION').options.some(o=>o[0]==='C'))
})
test('Sunday · the seventeen seconds belong to the student alone',()=>{
 for(const motion of ['A','B','C']){
  const picks={'D4.VISIT':'Hall','D5.VISIT':'Signatures','D6.VISIT':'Register','D7.MOTION':motion,'D7.QUOTE':'Nerve',opening7:'Pass'}
  const {lines,state,s}=daySeven(false,picks)
  assert.equal(state.line,'I am.')
  assert.equal(state.outcome,motion)
  assert.equal(lines.filter(b=>b.hold).length,1)
  const i=lines.findIndex(b=>b.hold)
  assert.equal(lines[i-1].text,state.line)
  assert.equal(lines[i].seconds,17)
  assert.equal(lines[i+1].seconds,0)
  assert.equal(lines.filter(b=>b.text.includes('When you say the room')).length,1)
  const old=structuredClone(s)
  delete old.hearingSkills
  old.choices['D7.QUOTE']='Voice'
  assert(!script(old).some(b=>b.hold||b.seconds===17))
  assert.equal(script(old).at(-1).who,'End of Sunday')
 }
 assert(!daySeven(true).lines.some(b=>b.hold||b.seconds===17))
})

import {checkpoint,recoverPoints,rewind,readKey} from '../src/replay.ts'
test('Replay · old weeks recover seven starts and only prior decisions',()=>{
 for(const vi of [true,false]){
  const k=vi?'V':'D'
  const {s}=daySeven(vi,{[k+'4.VISIT']:'Hall',[k+'6.VISIT']:'Register',[k+'7.MOTION']:'C'})
  const story=script(s)
  recoverPoints(s,story)
  assert.equal(s.pointsInTime.filter(p=>!p.action).length,7)
  for(const [i,p] of s.pointsInTime.entries()){
   const restored=rewind(s,i)
   const b=script(restored)[restored.at]
   assert.equal(b?.text,story[p.at].text)
   assert.equal(b.decision,undefined)
   assert.equal(restored.choices[k+'7.MOTION'],b.key===k+'7.QUOTE'?'C':undefined)
   if(p.day<7)assert.equal(restored.choices.compare,undefined)
   if(p.day===4&&!p.action){
    assert.equal(restored.choices[k+'4.VISIT'],undefined)
    assert.equal(restored.choices[k+'5.VISIT'],undefined)
    assert.equal(restored.choices.echo4,undefined)
   }
  }
 }
})
test('Replay · side actions at the same position restore in order',()=>{
 const s=newRun(),b=script(s)[0]
 checkpoint(s,b)
 checkpoint(s,b,'Echo')
 s.post=2
 checkpoint(s,b,'Attach')
 s.choices.compare='Attached'
 s.silenceLeft=3
 const before=rewind(s,2)
 assert.equal(before.post,2)
 assert.equal(before.choices.compare,undefined)
 assert.equal(before.silenceLeft,17)
 assert.equal(rewind(before,1).post,-1)
 assert.equal(s.choices.compare,'Attached')
 assert.notEqual(readKey(s,b),readKey(s,{...b,text:'An unseen line.'}))
 assert.notEqual(readKey(s,b),readKey(newRun(true),b))
})
test('Scene continuity · the shelter plan and the actual Echo post',()=>{
 for(const vi of [true,false]){
  const {lines}=dayFive(vi,vi?{'V2.SOURCE':'Club','V3.IMAGE':'Deferred'}:{'D3.IMAGE':'Wait'})
  const post=lines.find(b=>b.who==='Echo · Violet Mercer'&&b.exhibit==='crop')
  const projection=lines.find(b=>b.day===5&&b.projection)
  assert.equal(projection.projection,post.text)
  assert.equal(lines.some(b=>b.text.includes('room without windows')),false)
  if(vi){
   const plan=lines.find(b=>b.text.includes('towards the light'))
   assert.equal(plan.exhibit,'full')
   assert.notEqual(plan.art,'hands')
  }
 }
})

test('Deadlines · a protected source still allows scrutiny, at a real cost',()=>{
 for(const vi of [true,false]){
  const k=vi?'V':'D'
  const common={[k+'2.SOURCE']:'Pledge',[k+'3.ACCESS']:'Refused',[vi?'V3.FILE':'review3']:'Filed',
   [k+'5.SLOT']:'Refused',[k+'6.PRESS']:'Kept',[k+'4.LEAD']:vi?'Late':'Fold'}
  for(const tuesday of ['Pub','Street'])for(const thursday of ['Hall','Shop'])
  for(const friday of ['Signatures','Room',...(thursday==='Shop'?['E2']:[])])
  for(const saturday of ['Gathering','Register']){
   const {s,lines,ids}=daySix(vi,{...common,[k+'2.VISIT']:tuesday,[k+'4.VISIT']:thursday,
    [k+'5.VISIT']:friday==='Signatures'?friday:'College',[k+'5.MINUTES']:friday,[k+'6.VISIT']:saturday})
   s.choices.compare='Attached'
   const state=saturdayState(s)
   assert(state.kept&&!state.first&&!state.fullQuote)
   assert.equal(state.bookings,ids.includes('diary')||ids.includes('slips'))
   assert.equal(state.declaration,ids.includes('declaration'))
   assert.equal(state.schedule,ids.includes('schedule'))
   assert.equal(state.motions[2].ready,saturday==='Register'&&(thursday==='Hall'||friday==='E2'))
   assert.equal(state.motions.every(m=>m.ready),tuesday==='Pub'&&thursday==='Hall'&&friday==='Signatures'&&saturday==='Register')
   if(state.motions.every(m=>m.ready))assert(!state.room&&!thursdayState(s).library&&!fridayState(s).earlyBay)
   assert(!lines.some(b=>b.day===4&&b.time>'18.00'&&b.exhibit==='schedule'))
  }
  const {state}=daySix(vi,{...common,[k+'3.ACCESS']:'Broken',[k+'4.VISIT']:'Shop',
   [k+'5.VISIT']:'College',[k+'5.MINUTES']:'Room',[k+'6.VISIT']:'Gathering'})
  assert(state.broken&&state.schedule&&!state.declaration&&state.room&&state.signatures)
 }
})
test('Deadlines · a reservation is required and previous editions still play',()=>{
 for(const vi of [false,true]){
  const k=vi?'V':'D'
  const {s,lines}=dayFive(vi,{[k+'2.SOURCE']:'Pledge',[k+'3.ACCESS']:'Refused',
   [k+'4.VISIT']:'Shop',[k+'4.LEAD']:'Rest',[k+'5.VISIT']:'College'})
  assert(!lines.find(b=>b.key===k+'5.MINUTES').options.some(([id])=>id==='E2'))
  assert(!fridayState(s).schedule)
  delete s.deadlines
  s.choices[k+'4.LEAD']=vi?'Late':'Fold'
  assert(script(s).some(b=>b.time==='21.10'&&b.exhibit==='schedule'))
  assert.equal(script(s).at(-1).who,'End of Friday')
 }
})

test('Register appointments · a reservation never counts as an exhibit and cannot survive rewind',()=>{
 for(const vi of [true,false]){
  const p=vi?'V':'D'
  const early={[p+'2.SOURCE']:'Pledge',[p+'3.ACCESS']:'Broken',[vi?'V3.FILE':'review3']:'Filed',
   [p+'4.VISIT']:'Shop',[p+'5.VISIT']:'College',[p+'5.MINUTES']:'E3',[p+'6.VISIT']:'Gathering'}
  const {s,lines}=daySix(vi,early)
  const index=lines.findIndex(b=>b.exhibit==='declaration')
  assert.equal(lines[index].day,5)
  assert(!collection(lines.slice(0,index)).includes('declaration'))
  assert(!saturdayState(s).room)
  s.choices.compare='Attached'
  assert(saturdayState(s).motions.every(m=>m.ready))
  recoverPoints(s,lines)
  const point=s.pointsInTime.findIndex(x=>x.at===lines.findIndex(b=>b.key===p+'5.MINUTES'))
  const back=rewind(s,point)
  assert.equal(script(back)[back.at].key,p+'5.MINUTES')
  assert(!fridayState(back).declaration&&!back.choices.compare)
  back.choices[p+'5.MINUTES']='Room'
  assert(fridayState(back).room&&!fridayState(back).declaration)
  assert(!collection(script(back)).includes('declaration'))
  const old=structuredClone(back)
  delete old.registerPickup
  assert(thursdayState(old).declaration)
  assert.equal(script(old).find(b=>b.exhibit==='declaration').day,4)
 }
})

test('Sunday · anonymous testimony has a voice but cannot replace public records',()=>{
 for(const visit of ['Street','Pub']){
  const {lines}=daySeven(false,{'D2.VISIT':visit,'D2.SOURCE':'Pledge','D3.ACCESS':'Refused',
   'D4.VISIT':'Shop','D4.LEAD':'Rest','D5.VISIT':'Signatures','D5.SLOT':'Refused',
   'D6.VISIT':'Register','D6.PRESS':'Kept','D7.WITNESS':'Totals'})
  assert(lines.some(b=>b.who==='Clerk'&&b.text.includes(visit==='Street'?'exact times without the names':'full count without the names')))
  assert(lines.some(b=>b.who==='Source · Private message'&&b.text.includes('My name isn’t')))
  const motions=lines.find(b=>b.key==='D7.MOTION').options.map(o=>o[0])
  assert.equal(motions.includes('B'),visit==='Pub')
  assert(!motions.includes('C'))
 }
})
