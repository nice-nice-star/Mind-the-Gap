// A reproducible editorial sample, not a simulation of player preferences.
import assert from 'node:assert/strict'
import {newRun,script,presets} from '../src/story.ts'
import {saturdayState} from '../src/saturday.ts'
import {sundayState} from '../src/sunday.ts'

const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']
const scarce={'2.VISIT':'Street','4.VISIT':'Shop','4.LEAD':'Rest','5.VISIT':'College','5.MINUTES':'Room','6.VISIT':'Register','6.PLEDGE':'Rehearsed'}
const samples=[
 ['01',true,{},false,'A'],
 ['02',true,{'2.TAPES':'Home','6.PLEDGE':'Archive','7.MOTION':'B'},false,'B'],
 ['03',true,{...scarce,'3.FILE':'Unfiled','4.LEAD':'Late','5.MINUTES':'E2','6.PLEDGE':'Meals','7.MOTION':'C'},true,'C'],
 ['04',true,{...scarce,'3.FILE':'Unfiled','7.MOTION':'Object'},false,'A'],
 ['05',false,{},false,'A'],
 ['06',false,{'1.REP':'Reader','1.VISIT':'College','2.SOURCE':'Public','5.FORM':'Held','7.MOTION':'B',thread2:'Pass',thread4:'Pass'},false,'B'],
 ['07',false,{thread2:'Local',thread4:'Duty',challenge:'Reason','5.FORM':'Reverse','6.VISIT':'Register','7.MOTION':'C'},true,'C'],
 ['08',false,{...scarce,'2.SOURCE':'Public','1.REP':'Reader',review3:'Unfiled','7.MOTION':'Abstain',thread2:'Pass',thread4:'Pass'},false,'A']
]
const words=text=>text.match(/[a-z0-9]+(?:[’'\-][a-z0-9]+)*/gi)?.length??0
function play([id,vi,inputs,attach,expected],preset='Reporter'){
 const s=newRun(vi),prefix=vi?'V':'D',used=new Set()
 s.points=[...presets[preset]]
 let lines
 for(const chapter of days){
  s.choices.chapter=chapter
  for(let i=0;i<30;i++){
   lines=script(s)
   const b=lines.at(-1)
   if(!b.options)break
   if(attach&&b.key.endsWith('.MOTION')&&!s.choices.compare){
    const state=saturdayState(s)
    assert(state.schedule&&state.declaration)
    s.choices.compare='Attached'
    continue
   }
   const key=b.key.startsWith(prefix)?b.key.slice(1):b.key
   const code=inputs[key]??b.options.find(o=>!o[2])[0]
   used.add(key)
   assert(b.options.some(o=>o[0]===code&&!o[2]),id+' '+key+' '+code)
   if(key==='evening')s.post=Number(code)
   else s.choices[b.key]=code
  }
  assert.equal(lines.at(-1).who,'End of '+chapter)
 }
 for(const key of Object.keys(inputs))assert(used.has(key),key)
 const state=saturdayState(s),end=sundayState(s)
 assert.equal(end.outcome,expected)
 const menu=lines.filter(b=>b.key)
 return {id,route:prefix,words:lines.reduce((n,b)=>n+words(b.text)+(b.options??[]).reduce((m,o)=>m+words(o[1]),0),0),
  prompts:menu.length,main:menu.filter(b=>/^[VD][1-7]\./.test(b.key)).length,
  daily:days.map((_,i)=>menu.filter(b=>(b.day??1)===i+1).length).join('/'),
  available:state.motions.map((m,i)=>m.ready?'ABC'[i]:'').join(''),end:end.outcome,quote:end.quote,
  proof:used.has('proof4'),challenge:used.has('challenge'),preface:used.has('opening7')}
}
console.table(samples.map(sample=>play(sample)))
for(const preset of Object.keys(presets)){
 const {proof,challenge,preface}=play(samples[4],preset)
 console.log(preset,{proof,challenge,preface})
}
