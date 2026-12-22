<script setup>
import {ref,computed,onMounted,watch,nextTick} from 'vue'
import ColdOpen from './ColdOpen.vue'
import {beginWeek,finish,recover,conversation} from './hypothetical'
import Finale from './Finale.vue'
import {sundayState,endings,comments,prompt7} from './sunday'
import Plate from './Plate.vue'
import Files from './Files.vue'
import Icon from './Icon.vue'
import {newRun,script,collection,file,echo,consequences,fields,skills,presets} from './story'
import {read,write,valid} from './store'
import {saturdayState,freedom,microphone} from './saturday'
import {fridayState,participation} from './friday'
import {accountability,thursdayState} from './thursday'
import {moderation,wednesdayState} from './wednesday'
import {heritage,tuesdayState} from './tuesday'
import {days,checkpoint,rewind,readKey,recoverPoints} from './replay'
import {sound} from './audio'
const screen=ref('title'),run=ref(newRun()),draft=ref(newRun()),slots=ref([null,null,null,null]),ready=ref(false)
const modal=ref(''),dialog=ref(),pending=ref(null),notice=ref(''),blocked=ref(false)
const prefs=ref({size:100,volume:0,motion:!matchMedia('(prefers-reduced-motion: reduce)').matches})
const lines=computed(()=>script(run.value)),beat=computed(()=>lines.value[run.value.at]),record=computed(()=>file(run.value,history.value))
const history=computed(()=>lines.value.slice(0,run.value.at+1))
const collected=computed(()=>collection(history.value))
const exhibit=computed(()=>beat.value.exhibit)
const display=computed(()=>exhibit.value==='trio'?['a','b','full']:exhibit.value==='pair'?['a','b']:[exhibit.value])
const titles=['','Last Orders','A Matter of Concern','The Bigger Picture','Public Consultation','Keep Calm','Lessons Have Been Learned']
const day=computed(()=>beat.value.day||1)
const done=computed(()=>beat.value.who==='End of '+days[day.value-1])
const sun=computed(()=>day.value===7)
const last=computed(()=>sundayState(run.value))
const archive=ref({})
const completed=ref({})
const weeks=computed(()=>Object.values(completed.value))
const choicesOnly=ref(false)
const decisions=computed(()=>(run.value.pointsInTime||[]).map((p,i)=>({...p,i})).filter(p=>p.action).reverse())
function rememberWeek(s){
 const route=s.violet?'violet':'student'
 completed.value[route]=copy(s)
 write('week-'+route,s).catch(failure)
}
function replay(s,i){
 const p=s.pointsInTime[i]
 confirm((!s.registerPickup&&p.day===1&&!p.action?'Monday starts with the new collection deadlines. ':'')+'Return to '+days[p.day-1]+' · '+p.time+'? This replaces the autosave. Manual saves and completed weeks are kept.',()=>{
  close()
  run.value=copy(rewind(s,i))
  if(p.day===1&&!p.action)run.value.deadlines=run.value.registerPickup=true
  go('play')
  save()
  ping()
 })
}
const scene=computed(()=>run.value.coldOpen)
const exchanges=computed(()=>scene.value?conversation(scene.value):[])
function advanceOffice(skip=false){
 if(!scene.value||modal.value)return
 if(skip||scene.value.at+1>=exchanges.value.length){
  delete run.value.coldOpen
  ping('civic')
 }else scene.value.at++
 save()
}
const reviewChoice=ref('')
const silent=computed(()=>sun.value&&(beat.value.seconds===0||['bird','card','black'].includes(beat.value.panel)))
const voting=computed(()=>beat.value.key?.endsWith('7.MOTION'))
let finishing
function complete(){
 rememberWeek(run.value)
 archive.value=finish(archive.value,run.value)
 finishing=write('completion7',archive.value).catch(failure)
}
function review(name){
 reviewChoice.value=name
}
const sat=computed(()=>day.value===6)
const sixth=computed(()=>saturdayState(run.value))
const fri=computed(()=>day.value===5)
const fifth=computed(()=>fridayState(run.value))
const thu=computed(()=>beat.value.day===4)
const fourth=computed(()=>thursdayState(run.value))
const readyCompare=computed(()=>collected.value.includes('schedule')&&collected.value.includes('declaration'))
const firstPair=computed(()=>readyCompare.value&&!collection(history.value.slice(0,-1)).includes(beat.value.exhibit)&&['schedule','declaration'].includes(beat.value.exhibit))
const startFile=ref('')
function attach(){
 if(!readyCompare.value||sixth.value.compared||last.value.motion)return
 checkpoint(run.value,beat.value,'Attach E2 and E3')
 run.value.choices.compare='Attached'
 save();ping('civic')
}
function inspectEvidence(){open('Files');startFile.value='compare'}
function addContext(){
 checkpoint(run.value,beat.value,'Attach public context')
 run.value.choices.civic4='Context'
 save();ping('civic')
}
const wed=computed(()=>beat.value.day===3)
const third=computed(()=>wednesdayState(run.value))
const weekday=b=>['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][(b.day||1)-1]
const tue=computed(()=>beat.value.day===2)
const notes=computed(()=>tuesdayState(run.value))
const feed=computed(()=>{
 const posts=history.value.filter(b=>b.who.startsWith('Echo · ')&&!b.key)
 const removed=posts.some(b=>b.who==='Echo · Post removed')
 return posts.filter(b=>!removed||(b.day||1)>=3||b.who==='Echo · Unverified repost').reverse()
})
const daily=computed(()=>sun.value?comments:sat.value?freedom:fri.value?participation:thu.value?accountability:wed.value?moderation:tue.value?heritage:echo)
const response=computed(()=>sun.value?last.value.post:sat.value?sixth.value.post:fri.value?fifth.value.post:thu.value?fourth.value.post:wed.value?third.value.post:tue.value?notes.value.post:run.value.post)
function nextDay(){
 run.value.choices.chapter=days[day.value]
 run.value.at++
 checkpoint(run.value,beat.value)
 ping('civic')
 save()
 nextTick(()=>document.querySelector('.reading')?.focus())
}
const playing=computed(()=>screen.value==='play')
const remaining=computed(()=>10-draft.value.points.reduce((a,b)=>a+b,0))
const recent=computed(()=>slots.value[0]||slots.value.slice(1).filter(Boolean).sort((a,b)=>b.stamp-a.stamp)[0])
const echoOpen=computed(()=>run.value.violet?feed.value.length>0:history.value.some(b=>b.key===(sun.value?'D7.WITNESS':sat.value?'D6.VISIT':fri.value?'D5.FORM':thu.value?'thread4':wed.value?'D3.IMAGE':tue.value?'D2.VISIT':'D1.REP')))
const profile=computed(()=>run.value.violet?'I  /  Violet Mercer':'II  /  '+run.value.name)
const flags=computed(()=>consequences(run.value))
const correction=computed(()=>beat.value.key==='D1.NOTE')
const names=['Violet','Oliver','Yusuf','Margaret']
const portrait=computed(()=>names.includes(beat.value.who)&&(['desk','street','pub','recordsRoom','corridor','printRoom'].includes(beat.value.art)||(fri.value&&beat.value.art==='hall'))&&!(run.value.violet&&beat.value.who==='Violet')&&beat.value.who!==run.value.name)
const copy=x=>JSON.parse(JSON.stringify(x))
const label=s=>s.violet?'I · Violet Mercer':'II · '+s.name
function stamp(s){let b=script(s)[s.at];return (s.coldOpen?'Mon · Council offices · 08.47':weekday(b)+' · '+b.place+' · '+b.time)+'  /  '+new Date(s.stamp).toLocaleString('en-GB',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'})}
let timer
function flash(t){notice.value=t;clearTimeout(timer);timer=setTimeout(()=>notice.value='',2600)}
function failure(){blocked.value=true}
async function save(i=0,clear=false){
 const snap=clear?null:{...copy(run.value),stamp:Date.now()}
 slots.value[i]=snap
 try{await write('slot'+i,snap);if(i&&!clear)flash('Saved to slot 0'+i)}
 catch{failure()}
}
onMounted(async()=>{
 try{
 await Promise.all(slots.value.map(async(_,i)=>{let s=await read('slot'+i);if(valid(s)){
  // Saves use beat indices. Only opt older runs in before the scripts diverge.
  if(!s.choices.thread4)s.printRoom=true
  if(!s.choices['D7.WITNESS']&&!s.hearingSkills){
   s.hearingSkills=true
   s.silenceLeft=17
  }
  if(!s.choices.chapter||['Monday','Tuesday'].includes(s.choices.chapter))s.deadlines=s.registerPickup=true
  recoverPoints(s,script(s).slice(0,s.at+1))
  slots.value[i]=s
 }}))
 for(const route of ['violet','student']){
  const week=await read('week-'+route)
  if(week?.pointsInTime&&valid(week))completed.value[route]=week
 }
 const readLines=await read('read-lines')
 seen.value=new Set(readLines||[])
 for(const s of slots.value.filter(Boolean).sort((a,b)=>b.stamp-a.stamp)){
  const story=script(s)
  if(!readLines&&!s.coldOpen)for(const b of story.slice(0,s.at))if(!b.options)seen.value.add(readKey(s,b))
  if(story[s.at].who==='End of Sunday'&&!completed.value[s.violet?'violet':'student'])rememberWeek(s)
 }
 if(!readLines&&seen.value.size)await write('read-lines',[...seen.value])
 const saved=await read('completion7')||{}
 archive.value=recover(saved,slots.value)
 if(!saved.previous&&archive.value.previous)await write('completion7',archive.value)
 Object.assign(prefs.value,await read('preferences')||{})
 }catch{failure()}
 ready.value=true
})
watch(prefs,()=>{if(ready.value)write('preferences',prefs.value).catch(failure)},{deep:true})
const ping=(kind='step')=>sound(prefs.value.volume/100,kind)
function go(s){screen.value=s;nextTick(()=>window.scrollTo(0,0))}
function open(title){
 skipping.value=false
 choicesOnly.value=false
 startFile.value=''
 pending.value=null;modal.value=title
 if(!dialog.value.open)dialog.value.showModal()
 nextTick(()=>{dialog.value.scrollTop=0;dialog.value.querySelector(title==='Files'&&collected.value.length?'.archive nav [aria-pressed=true]':'.close')?.focus()})
}
function close(){dialog.value.close();modal.value='';pending.value=null}
function confirm(text,fn){pending.value={text,fn};nextTick(()=>dialog.value.querySelector('.cancel')?.focus())}
function begin(s){
 const fn=()=>{
  close()
  const week=copy(s)
  beginWeek(week,archive.value)
  run.value=week
  checkpoint(week,beat.value)
  go('play')
  ping(week.coldOpen?'':'civic')
  save()
 }
 if(slots.value[0]){open('New game');confirm('Starting a new game replaces the autosave. Manual saves will be kept.',fn)}
 else fn()
}
function load(s){
 const fn=()=>{close();run.value=copy(s);go('play');save();ping()}
 if(playing.value||slots.value[0]&&s!==slots.value[0]){open('Load game');confirm('Load this record and replace your current autosave?',fn)}
 else fn()
}
// Reading and choosing never consume speaking time. Only the deliberate pause runs.
const hidden=ref(document.hidden)
document.addEventListener('visibilitychange',()=>{hidden.value=document.hidden})
const holding=computed(()=>playing.value&&beat.value.hold)
watch(()=>holding.value&&!modal.value&&!hidden.value&&run.value.silenceLeft,(seconds,_,cleanup)=>{
 if(!seconds)return
 const id=setTimeout(()=>{
  if(seconds===1)answer()
  else{run.value.silenceLeft--;save()}
 },1000)
 cleanup(()=>clearTimeout(id))
})
const seen=ref(new Set())
const skipping=ref(false)
const lineKey=computed(()=>readKey(run.value,beat.value))
const canSkip=computed(()=>playing.value&&!scene.value&&!modal.value&&!hidden.value&&!done.value&&
 !beat.value.options&&!beat.value.hold&&!silent.value&&seen.value.has(lineKey.value))
function toggleSkip(){
 if(canSkip.value)skipping.value=!skipping.value
}
watch([skipping,canSkip,beat],([active,allowed],_,cleanup)=>{
 if(!active)return
 if(!allowed){skipping.value=false;return}
 const timer=setTimeout(()=>{if(skipping.value&&canSkip.value)answer()},110)
 cleanup(()=>clearTimeout(timer))
})
function answer(code,confirmed=false){
 const b=beat.value
 if(!playing.value||done.value||modal.value)return
 if(b.options){
 const opt=b.options.find(x=>x[0]===code)
 if(!opt||opt[2])return
 if(voting.value&&!confirmed){
  open('Motion')
  confirm('“'+opt[1]+'” Submit this to the chair?',()=>{close();answer(code,true)})
  return
 }
 checkpoint(run.value,b,opt[1])
 if(b.key==='evening')run.value.post=Number(code)
 else run.value.choices[b.key]=code
 }
 if(!b.options&&!seen.value.has(lineKey.value)){
  seen.value.add(lineKey.value)
  write('read-lines',[...seen.value]).catch(failure)
 }
 if(!['evening','echo2','echo3','echo4','echo5','echo6','echo7'].includes(b.key))run.value.at++
 if(sun.value&&done.value)complete()
 if(!skipping.value&&!beat.value.hold&&!b.hold)ping(beat.value.record?'civic':'step')
 save()
 nextTick(()=>{const box=document.querySelector('.reading');if(box){box.scrollTop=0;box.focus({preventScroll:true})}})
}
function post(i){
 checkpoint(run.value,beat.value,'Echo · '+daily.value[i])
 if(sun.value)run.value.choices.echo7=String(i)
 else if(sat.value)run.value.choices.echo6=String(i)
 else if(fri.value)run.value.choices.echo5=String(i)
 else if(thu.value)run.value.choices.echo4=String(i)
 else if(wed.value)run.value.choices.echo3=String(i)
 else if(tue.value)run.value.choices.echo2=String(i)
 else run.value.post=i
 save();close();ping()}
function toggleSound(){prefs.value.volume=prefs.value.volume?0:35;ping()}
async function returnTitle(){await finishing;close();go('title')}
function key(e){
 if(!playing.value||e.ctrlKey||e.metaKey||e.altKey||e.repeat||modal.value)return
 if(scene.value){
  if(e.key==='Escape')open('Menu')
  if((e.key===' '||e.key==='Enter')&&!e.target.closest('button')){
   e.preventDefault();advanceOffice()
  }
  return
 }
 if(e.key.toLowerCase()==='s'){toggleSkip();return}
 if(skipping.value){skipping.value=false;return}
 if(e.key.toLowerCase()==='h')open('History')
 if(e.key.toLowerCase()==='f')open('Files')
 if(e.key==='Escape')open('Menu')
 if(e.key===' '||e.key==='Enter'){
 if(e.target.closest('button,input,select,a'))return
 e.preventDefault();answer()
 }
 if(beat.value.options&&/^[1-9]$/.test(e.key))answer(beat.value.options?.[+e.key-1]?.[0])
}
onMounted(()=>window.addEventListener('keydown',key))
</script>

<template>
<main :class="{still:!prefs.motion}" :style="{'--reading':prefs.size/100}">
<section v-if="screen==='title'" class="title page">
 <div class="art" :class="archive.latest?'after'+archive.latest:'bird'"></div><div class="wash"></div>
 <header><div class="brand"><Icon name="swallow"/> Greyford <i></i> England</div>
 <button class="round soundSwitch" @click="toggleSound" :aria-label="prefs.volume?'Mute sound':'Enable sound'"><span v-if="ready&&!prefs.volume">Sound off · Enable</span><Icon :name="prefs.volume?'volume':'mute'"/></button></header>
 <div class="splash">
  <div class="kicker gold"><em></em> A political visual novel</div>
  <h1>Mind<br><i>the</i> Gap</h1>
  <nav class="mainNav">
   <button v-if="recent" @click="load(recent)">Continue <Icon name="arrow"/></button>
   <button :disabled="!ready" @click="go('routes')">New game <Icon name="arrow"/></button>
   <button @click="open('Load game')">Load game <Icon name="load"/></button>
   <button v-if="weeks.length" @click="open('Replay chapter')">Replay chapter <Icon name="back"/></button>
   <button v-if="archive.latest" @click="open('The Minutes')">The Minutes <Icon name="book"/></button>
   <button v-if="archive.violet&&archive.student" @click="reviewChoice='';open('Duplicate Participation Review')">CIVIC · Internal <Icon name="file"/></button>
   <button @click="open('Settings')">Settings <Icon name="settings"/></button>
  </nav>
 </div>
 <footer><span>Chapters 01–07</span><span>Monday &nbsp; / &nbsp; Sunday</span></footer>
</section>

<section v-else-if="screen==='routes'" class="setup page">
 <header><button @click="go('title')"><Icon name="back"/> Title</button><span>Mind the Gap &nbsp; / &nbsp; 01</span></header>
 <div class="setupBody">
 <span class="kicker">Monday · Welcome, Citizen</span><h2>Choose your account</h2>
 <div class="routes">
 <button v-for="(v,i) in [true,false]" :key="i" @click="v?begin(newRun(true)):(draft=newRun(),go('create'))">
 <div class="plate"><div class="art" :class="v?'hands':'bird'"></div></div>
 <div class="intro"><span class="kicker">{{v?'I   /   First person':'II   /   Witness'}}</span>
 <h3>{{v?'Violet Mercer':'The Student'}}</h3>
 <p>{{v?'“What if I’m wrong?”':'“What do I actually believe?”'}}</p>
 <strong>{{v?'Begin as Violet':'Create your student'}} <Icon name="arrow"/></strong></div>
 </button></div>
 </div>
</section>

<section v-else-if="screen==='create'" class="setup page">
 <header><button @click="go('routes')"><Icon name="back"/> Routes</button><span>II · The Student</span></header>
 <form @submit.prevent="draft.name.trim()&&!remaining&&begin({...draft,name:draft.name.trim(),title:draft.title.trim()})" class="setupBody">
 <span class="kicker">Greyford College &nbsp; / &nbsp; Form 01</span><h2>Student enrolment</h2>
 <div class="formGrid"><div>
 <div class="names"><label>Display name<input v-model="draft.name" required maxlength="25"></label>
 <label>Title (optional)<input v-model="draft.title" maxlength="10" placeholder="e.g. Mx"></label></div>
 <label v-for="(field,i) in fields" :key="field[0]">{{field[0]}}
 <select v-model="draft.background[i]"><option v-for="(option,j) in field.slice(1)" :value="j">{{option}}</option></select>
 <small>{{[['Notice unpaid set-up time.','Spot when a rota makes no promises.','Ask about delivery terms.'],['Remember the side entrance.','Compare another council’s survey.','Ask about unfamiliar local customs.'],['Recognise a torn gig poster.','Know how the lunch club works.','Ask whose stories the pub keeps.']][i][draft.background[i]]}}</small></label>
 </div><div><div class="between"><b>Skills · {{remaining}} left</b>
 <div><button type="button" v-for="(points,n) in presets" @click="draft.points=[...points]" class="preset">{{n}}</button></div></div>
 <div class="skill" v-for="(skill,i) in skills"><div>{{skill}}<small>{{['Compare claims','Read the room','Persuade others','Hold your ground','Question motives','Take things literally'][i]}}</small></div>
 <button type="button" :aria-label="'Reduce '+skill" :disabled="draft.points[i]<=1" @click="draft.points[i]--">−</button><b>{{draft.points[i]}}</b>
 <button type="button" :aria-label="'Raise '+skill" :disabled="draft.points[i]>=3||!remaining" @click="draft.points[i]++">+</button></div>
 </div></div>
 <div class="between bottom"><small>{{remaining?'Allocate all four extra points.':'Review your details before submitting.'}}</small><button class="primary" :disabled="!!remaining||!draft.name.trim()">Enrol & begin <Icon name="arrow"/></button></div>
 </form>
</section>

<ColdOpen v-else-if="scene" :scene="scene" :line="exchanges[scene.at]" :volume="prefs.volume" :paused="!!modal"
 @advance="advanceOffice()" @skip="advanceOffice(true)" @menu="open('Menu')" @sound="toggleSound"/>
<section v-else class="play page"  :class="{silent,black:beat.panel==='black'}">
 <header v-if="!silent">
 <div class="brand"><Icon name="swallow"/><span>{{profile}}</span></div>
 <div class="tools">
 <button class="skipRead" :disabled="!canSkip" @click="toggleSkip" :aria-pressed="skipping" title="Skip read dialogue (S)">{{skipping?'Stop':'Skip read'}}</button>
 <button v-if="echoOpen" @click="open('Echo')"><Icon name="chat"/> Echo <i v-if="!run.violet&&response<0" class="dot"></i></button>
 <button class="fileTool" @click="open('Files')" aria-label="Files"><Icon name="load"/> Files</button>
 <button @click="open('CIVIC')"><Icon name="file"/> CIVIC</button>
 <button @click="open('History')" aria-label="History"><Icon name="book"/></button>
 <button @click="open('Save game')" aria-label="Save game"><Icon name="save"/></button>
 <button @click="open('Menu')" aria-label="Menu"><Icon name="menu"/></button></div>
 </header>
 <div class="stage" :key="beat.art" @click="skipping?toggleSkip():!beat.options&&answer()">
 <div class="art" :class="beat.art"></div>
 <Finale v-if="sun" :beat="beat" :last="last" :run="run" :record="record"/>
 <div v-if="beat.projection" class="projection">
  <div><b>Echo · Violet Mercer</b><p>{{beat.projection}}</p><Plate id="crop"/></div>
 </div>
 <div class="stamp" v-if="!beat.projection&&!exhibit&&!beat.panel&&beat.seconds===undefined"><Icon name="clock"/> {{weekday(beat)}} &nbsp; {{beat.time}} <i></i> {{beat.place}}</div>
 <button v-if="exhibit" class="exhibit" :class="{double:display.length===2,triple:display.length===3}" aria-label="Inspect documents" @click.stop="open('Files')">
  <Plate v-for="id in display" :key="id" :id="id" :friday="fifth" :saturday="sixth"/>
  <span><Icon name="load"/> {{display.length>1?'Compare plans':'Inspect'}} · F</span>
 </button>
 <div class="portrait" v-else-if="portrait" :key="beat.who" :style="{'--person':names.indexOf(beat.who)}"></div>
 </div>
 <div tabindex="-1" class="reading" :key="run.at" aria-live="polite"><div class="text">
 <div class="between" v-if="!silent"><span class="kicker">{{beat.who}}</span><span class="folio">0{{day}} — {{days[day-1]}}</span></div>
 <h2 v-if="done">{{beat.text}}</h2>
 <p v-else-if="beat.panel==='paper'">{{endings[last.outcome].title}}</p>
 <p v-else-if="beat.panel==='postcard'">Three things I remember.</p>
 <p v-else>{{beat.text}}</p>
 <div v-if="voting" class="motion7"><span v-for="m in sixth.motions" :class="{missing:!m.ready}">{{m.title}} · {{m.note}}</span></div>
 <div v-if="beat.record||correction" class="comparison">
 <div><b>My words</b>{{record.entry}}</div><div><b>Official summary</b>{{record.summary}}</div>
 <div v-if="record.correction"><b>Correction</b>{{record.correction}}</div></div>
 <button class="primary" v-if="readyCompare&&!last.motion&&(firstPair||beat.who==='Files'||done||voting)" @click="inspectEvidence">{{sixth.compared?'Review attached pages':'Compare E2 and E3'}}</button>
 <div v-if="beat.options" class="options">
 <button v-for="([code,text,locked],j) in beat.options" :key="code" :disabled="!!locked" @click="answer(code)"><b>0{{j+1}}</b><span>{{text}} <small v-if="['challenge','proof4','opening7','D7.QUOTE'].includes(beat.key)&&skills.includes(code)">{{code}} 2{{code==='Reason'?' · E2':beat.key==='opening7'&&code==='Cynicism'?' · E3':code==='Nerve'&&beat.key==='D7.QUOTE'?' · Hold the floor in silence':''}}</small><small v-if="code==='Chairs'">{{locked||'Absurdity 2'}}</small></span></button>
 </div>
 <div v-else-if="done" class="end">
 <p v-if="!sun">{{days[day-1]}}’s account is complete.</p>
 <p v-else>{{endings[last.outcome].title}} · {{run.violet?'Violet Mercer':run.name}}</p>
 <button v-if="sun" @click="open('History');choicesOnly=true">Return to choice</button>
 <button v-if="sun" @click="open('The Minutes')">The Minutes</button>
 <button v-if="days[day]" class="primary" @click="nextDay">{{days[day]}} · {{titles[day]}} <Icon name="arrow"/></button>
 <button v-if="sat" @click="open('Files');startFile='hearing'">Sunday papers</button>
 <button @click="open('CIVIC')">Review CIVIC</button><button @click="open('Save game')">Save game</button><button @click="returnTitle" class="primary">Return to title <Icon name="arrow"/></button></div>
 <button v-else class="next" @click="skipping?toggleSkip():answer()">{{skipping?'Stop skipping':beat.hold?'Skip silence':'Continue'}} <Icon name="arrow"/></button>
 </div></div>
</section>

<dialog :class="{files:modal==='Files'}" ref="dialog"  @cancel.prevent="close" aria-labelledby="heading">
 <div class="bar"><h3 id="heading">{{pending?'Confirm':modal}}</h3><button class="close" aria-label="Close" @click="close"><Icon name="close"/></button></div>
 <Files v-if="modal==='Files'" :ids="collected" :thursday="fourth" :deadlines="run.deadlines" :friday="fifth" :saturday="sixth" :trio="fri||sat||sun" :sealed="!!last.motion" :initial="startFile||exhibit" :attached="sixth.compared" @attach="attach" :violet="run.violet"/>
 <div v-else class="inside">
 <template v-if="pending"><p>{{pending.text}}</p><div class="between"><button class="cancel" @click="close">Cancel</button><button class="primary" @click="pending.fn">Confirm</button></div></template>
 <article class="minutes7" v-else-if="modal==='The Minutes'">
 <b>Greyford Borough Council</b><h3>Special scrutiny hearing</h3>
 <small>Sunday · 11.00 &nbsp; / &nbsp; Approved extract</small>
 <h4>Item 7 — Community engagement</h4>
 <p>A number of residents expressed a range of views.</p><p>Members noted the concerns raised.</p><p>Lessons have been learned.</p>
 <strong>{{endings[playing&&sun?last.outcome:archive.latest].decision}}</strong>
 <div class="log" v-if="archive.violet&&archive.student"><b>Related file</b>Duplicate Participation Review · Available from the main menu.</div>
 </article>
 <article v-else-if="modal==='Duplicate Participation Review'" class="minutes7">
 <b>CIVIC · Internal use only</b><h3>Two accounts have described the same event differently.</h3>
 <p>Both accounts appear to be accurate.</p><p>Please select the incorrect one.</p>
 <div class="menu"><button @click="review('Violet Mercer')">Violet Mercer</button><button @click="review('The Student')">The Student</button><button disabled>Both accounts are valid.</button></div>
 <strong v-if="reviewChoice" role="status">{{reviewChoice}} · Unable to mark an accurate account as incorrect. Please try again.</strong>
 </article>
 <div class="menu" v-else-if="modal==='Menu'">
 <button v-for="s in (scene?['Save game','Load game','Settings']:['Save game','Load game','History','Settings'])" @click="open(s)">{{s}} <Icon name="arrow"/></button>
 <button @click="returnTitle">Return to title <Icon name="back"/></button></div>
 <template v-else-if="modal==='Replay chapter'">
 <p class="hint">Start a day from the last completed week for each account.</p>
 <section v-for="week in weeks" :key="week.violet" class="menu">
 <h3>{{label(week)}}</h3>
 <template v-for="(p,i) in week.pointsInTime" :key="i">
 <button v-if="!p.action" @click="replay(week,i)">{{days[p.day-1]}} <Icon name="arrow"/></button>
 </template></section>
 </template>
 <template v-else-if="modal==='Settings'">
 <label>Text size · {{prefs.size}}%<input type="range" min="85" max="200" step="5" v-model.number="prefs.size"></label>
 <label>Rain & effects · {{prefs.volume}}%<input type="range" min="0" max="100" v-model.number="prefs.volume" @input="sound(Number($event.target.value)/100)"></label>
 <label><input type="checkbox" v-model="prefs.motion"> Scene transitions</label>
 <p :style="{fontSize:(prefs.size/100)+'em'}">Your opinions are important to us. They have been recorded.</p>
 <small>Space or Enter to advance · Number keys to choose · S to skip read dialogue · H for history · Esc for the menu. Text appears instantly.</small>
 </template>
 <template v-else-if="modal==='Save game'||modal==='Load game'">
 <p class="hint">Stored in this browser on this device.</p>
 <div class="slot" v-for="(s,i) in slots" :key="i">
 <button :disabled="modal==='Save game'?!i:!s" @click="modal==='Load game'?load(s):s?confirm('Overwrite slot 0'+i+'?',()=>{save(i);close()}):(save(i),close())">
 <b>{{i?'0'+i:'Auto'}}</b><span>{{s?label(s):'Empty slot'}}<small v-if="s">{{stamp(s)}}</small></span></button>
 <button v-if="s&&modal==='Load game'" :aria-label="'Delete '+(i?'slot '+i:'autosave')" @click="confirm('Delete '+(i?'slot 0'+i:'the autosave')+' permanently?',()=>{save(i,true);pending=null})"><Icon name="trash"/></button>
 </div></template>
 <template v-else-if="modal==='Echo'"> 
 <template v-if="!run.violet">
 <b class="kicker">{{sun?'Mental Health Awareness':sat?'Freedom of Speech':fri?'Democratic Participation':thu?'Corporate Accountability':wed?'Combat Misinformation':tue?'Protect Local Heritage':'Community Inclusion'}}</b>
 <p>{{sun?prompt7:sat?microphone:fri?'Count every returned form.':thu?'Publish the operator’s fees.':wed?'Remove disputed drawings until verified.':tue?'Keep the Crown exactly as it is.':'Give every resident a say in the new centre.'}}</p>
 <div class="menu" v-if="response<0"><button v-for="(t,i) in daily" @click="post(i)">{{t}}</button></div>
 <p v-else>{{response===3?'No reply posted.':'Your reply · '+daily[response]}}</p></template>
 <div v-for="b in feed" class="log"><b>{{b.time}} · {{b.who}}</b>{{b.text}}</div>
 </template>
 <template v-else-if="modal==='History'">
 <div class="historyTabs">
 <button :aria-pressed="!choicesOnly" @click="choicesOnly=false">Dialogue</button>
 <button :aria-pressed="choicesOnly" @click="choicesOnly=true">Return to choice</button>
 </div>
 <template v-if="choicesOnly">
 <p class="hint" v-if="!decisions.length">New choices will appear here once you make them.</p>
 <button class="decision log" v-for="p in decisions" :key="p.i" @click="replay(run,p.i)">
 <b>{{days[p.day-1]}} · {{p.time}}</b>{{p.action}}</button>
 </template>
 <template v-else>
 <div v-if="notes.source" class="log"><b>Chatter · Source agreement</b>{{ sixth.kept?'A Matter of Principle · promise kept':sixth.fullQuote?'Promise broken · full quotation':fifth.first?'Promise broken · first speaking slot':fifth.slot==='Refused'?'Identity protected · second offer declined':third.broken?(collected.includes('schedule')?'Promise broken · schedule received':'Promise broken · schedule due tomorrow'):third.refused?'Identity protected · first offer declined':{Pledge:'Identity protected · promise active',Club:'Thursday Lunch Club · collective credit only',Public:'Public figures only'}[notes.source]}}</div>
 <div v-if="sixth.compared" class="log"><b>Files · Public evidence</b>Cross-reference saved · E2 and E3 attached.</div>
 <div v-if="last.post>=0&&last.post<3" class="log"><b>Echo · Mental Health Awareness</b>{{comments[last.post]}}</div>
 <div v-if="sixth.post>=0&&sixth.post<3" class="log"><b>Echo · Freedom of Speech</b>{{freedom[sixth.post]}}</div>
 <div v-if="fifth.post>=0&&fifth.post<3" class="log"><b>Echo · Democratic Participation</b>{{participation[fifth.post]}}</div>
 <div v-if="fourth.post>=0&&fourth.post<3" class="log"><b>Echo · Corporate Accountability</b>{{accountability[fourth.post]}}</div>
 <div v-if="third.post>=0&&third.post<3" class="log"><b>Echo · Combat Misinformation</b>{{moderation[third.post]}}</div>
 <div v-if="notes.post>=0&&notes.post<3" class="log"><b>Echo · Protect Local Heritage</b>{{heritage[notes.post]}}</div>
 <div class="log" v-for="b in [...history].reverse()"><b>{{weekday(b)}} · {{b.time}} · {{b.who}}</b>{{b.text}}<p v-if="b.decision">→ {{b.decision}}</p></div>
 <div v-if="run.post>=0&&run.post<3" class="log"><b>Echo · Community Inclusion</b>{{echo[run.post]}}</div>
 </template>
 </template>
 <template v-else-if="modal==='CIVIC'">
 <div class="between"><b>Participation record</b><span class="badge">{{record.concern>=4?'Follow-up requested':record.concern>=2?'Under review':'Routine'}}</span></div>
 <h3>{{run.title}} {{run.name}}</h3>
 <p v-if="!record.entry">No statement received.</p>
 <template v-else><div class="log"><b>My words · {{lines[0].time}}</b>{{record.entry}}</div><div class="log"><b>Official summary</b>{{record.summary}}</div>
 <div v-if="record.correction" class="log"><b>Correction · 21.00</b>{{record.correction}}</div>
 <p v-if="flags.requested&&!collected.includes('schedule')">Service schedule · Requested, awaiting copy.</p>
 <p v-if="flags.representative==='Delegate'">Draft received · “We, the students of Greyford College…”</p></template>
 <template v-if="record.statement"><div class="log"><b>Tuesday · 14.25 · My words</b>{{record.statement}}</div><div class="log"><b>Official summary</b>{{record.second}}</div></template>
 <template v-if="record.review"><div class="log"><b>Wednesday · {{run.violet?'16.40':'16.10'}} · Official entry</b>{{record.review}}</div>
 <div v-if="record.attachment" class="log"><b>Attached correction</b>{{record.attachment}}</div></template>
 <div v-if="record.thursdayPost" class="log"><b>Thursday · 20.10 · My words</b>{{record.thursdayPost}}</div>
 <template v-if="record.reversal">
 <div class="log"><b>Official assessment</b>Political consistency below acceptable threshold. Susceptibility to external influence high. Further education recommended.</div>
 <div class="log" v-if="run.choices.civic4"><b>Attached context · College thread</b>Both statements concern the same residents’ vote on Greyford Connect.<p v-for="b in history.filter(b=>['challenge','motive','context'].includes(b.key)&&b.decision&&b.decision!=='Leave it there.')">{{b.decision}}</p></div>
 <button v-else class="primary" @click="addContext">Attach public context</button>
 </template>
 <div v-if="record.reverse" class="log"><b>Friday · 16.00 · Official entry</b>Submitted a response in a non-standard location.</div>
 <template v-if="history.some(b=>b.panel==='report')">
 <div class="log"><b>Sunday · My words</b>{{last.line}}</div><div class="log"><b>Official summary</b>{{last.reading}}</div>
 <div v-if="record.reversal&&!run.choices.civic4" class="log"><b>My response</b><p v-for="b in history.filter(b=>['challenge','motive','context'].includes(b.key)&&b.decision)">{{b.decision}}</p></div>
 </template>
 <details><summary>Enrolment details</summary><p v-if="run.violet">History · Greyford · 19</p>
 <template v-else><p v-for="(f,i) in fields">{{f[0]}} · {{f[1+run.background[i]]}}</p><p v-for="(skill,i) in skills">{{skill}} · {{run.points[i]}}</p></template></details>
 </template>
 </div>
</dialog>
<div class="toast" v-if="blocked||notice" role="status">{{blocked?'Browser storage unavailable. Saves last only for this session.':notice}}</div>
</main>
</template>
