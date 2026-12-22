<script setup>
import {computed,ref,nextTick} from 'vue'
import {projects} from './projects'
import {headlines,reply,question} from './thursday'
import {scope,survey,boxes} from './friday'
import {instruction} from './saturday'
import Icon from './Icon.vue'
import Evidence from './Evidence.vue'
import Plate from './Plate.vue'
const props=defineProps({ids:Array,initial:String,violet:Boolean,attached:Boolean,sealed:Boolean,friday:Object,saturday:Object,thursday:Object,deadlines:Boolean,trio:Boolean})
const emit=defineEmits(['attach'])
const quote=ref(-1)
const f=props.friday
const notes={
 summons:['Clerk’s message','Return of originals','Saturday · 10.16',instruction,'Special scrutiny hearing · Sunday 11.00'],
 placards:['Placards','A face on a placard',props.saturday.gathering?'Outside the Crown · Saturday 14.00':'Gazette clip · Saturday 14.00','“36 BEDS · SIGNED AND SEALED” and “ROOM FOR EVERYONE” use the same photograph. '+props.saturday.correction,props.saturday.clipping||'Friday’s correction stands. Thirty-six was a costing example.'],
 hearing:['Sunday papers','Special scrutiny hearing','Sunday · 11.00',props.saturday.order+'. Witnesses give evidence separately.','The motion concerns the permanent project. Interim use requires a separate decision.'],
 slips:['E1 · Slips','Thursday Lunch Club',props.deadlines?'College reception · Friday 13.15':'Public desk · Friday 12.30','Twelve weekly bookings upstairs from Thursday 14 October. Names withheld.','Public copies · Evidence of regular use'],
 survey:['Questionnaire',scope,'Friday · 16.00',survey+' '+boxes.join(' / '),'One box only · No question on interim use'],
 copy:['My form',scope,f.held?'Retained · Not submitted':'Returned · Carbon copy',f.held?'No answer submitted.':f.reverse?'Against demolition · Reverse · Other':boxes[f.box]+' · Favourable',f.rider?f.stamp+' · '+f.rider:'No rider'],
 gazette:['Gazette',f.headline,'Friday · 21.00',f.favourable+' favourable responses from '+f.total+' returned forms.','Draft recommendation · Approve Greyford Connect'],

 bulletin:['Question 17','Project Harbour · Public tender bulletin','Thursday · 12.10',question,'Under negotiation · No award or handover date'],
 press:['Press','One reply, three headlines','Thursday · 13.00','Choose a headline to underline the sentence quoted in the procurement reply.','All three refer to Question 17.'],
 schedule:['E2 · Schedule','Service schedule','Greyford Connect · Public annex','Adviser R. Fenwick. Preferred bidder North Quay Partnerships. The premises will be available on weekdays. Staffed help is guaranteed on Wednesdays from 10.00 to noon.','Two hours guaranteed once open · Start date unknown'],
 declaration:['E3 · Register','Declaration of interests','Public register · Entry 041','R. Fenwick declared a consultancy fee from North Quay Partnerships a fortnight before the consultation pack was issued.','A declared interest alone does not establish wrongdoing.'],
 sketch:['Sketch','Proposed unloading point','Oliver · Thursday 21.10','A recess by the bins leaves the ramp clear. Vehicle dimensions must be checked.','A proposal, pending a decision on access.'],
 full:[projects.full.name,projects.full.title,'North Quay Partnerships · Six months ago','Commercially sensitive · Preliminary layout for costing. The same tear and stair turn as Tuesday’s scan. 36 bed spaces illustrated, capacity subject to survey.',props.ids.includes('bulletin')?'Superseded layout · See Question 17 for current negotiations':'Preliminary · No authority to proceed · Current negotiations unknown'],
 diary:['E1 · Diary','Thursday Lunch Club','Crown & Anchor · Room diary','Twelve weekly bookings upstairs, starting Thursday 14 October. Names and telephone numbers covered before copying.','Evidence of use · Petition still required'],
 notice:['Diversion','Proposed loading restriction','High street · Public notice','Goods deliveries between 07.00 and 08.00 only. The wholesaler opens at eight.','Proposal · Exemptions by request'],
 crop:['Unidentified floor plan','The missing margin','Tuesday · Partial copy · Reference unknown','Thirty-six bed symbols beside a turning staircase. The scan stops at a fold.','Date, purpose and approval status unknown'],
 a:[projects.a.name,projects.a.title,'Four years ago · Club archive','A lending library downstairs, a community room and a local history collection upstairs. A new passenger lift would have connected the two floors.','Shelved · Capital funding withdrawn'],
 b:[projects.b.name,projects.b.title,'Current consultation · Council publicity','A replacement building with step-free access, public computers, employment advice and flexible meeting space. The £4.2 million covers construction.','Opening date subject to confirmation'],
 front:['Handbill','The Crown & Anchor','Six years ago · Greyford Quay','A swallow over the shipyard. The paper has been folded along one wing.',props.violet?'Dad did the cranes. I drew the bird.':'Seen at the bus shelter'],
 booking:['Pencil line','A glimpse of the reverse','Greyford Quay · 16.12','“Thu 14 Oct · upstairs · paid. Then weekly.”','Only the booking line was visible.'],
 back:['Reverse','Two hands on one sheet','Bedroom · 21.08','Dad’s pencil · “Thu 14 Oct · upstairs · paid. Then weekly.”','In a different hand · “Leave one chair by the door.”']
}
const canCompare=props.ids.includes('a')&&props.ids.includes('b')
// The original scan remains inspectable in the comparison, not a separate proposal.
const tabs=props.ids.filter(id=>id!=='crop'||!props.ids.includes('full'))
const groups=[
 ['Brief',['brief','hearing','summons']],
 ['Evidence',['diary','slips','schedule','declaration','compare']],
 ['Plans',['a','b','crop','full','pair','margin','trio']],
 ['Council',['bulletin','survey','copy','notice','sketch']],
 ['News',['press','gazette','placards']],
 ['Personal',['front','booking','back']]
]
const labels={brief:'Hearing brief',pair:'Compare',margin:'Compare crop',trio:'Three drawings',compare:'Compare evidence'}
const available=new Set([...tabs,'brief'])
if(canCompare)available.add('pair')
if(props.trio&&tabs.includes('full'))available.add('trio')
if(tabs.includes('full'))available.add('margin')
if(tabs.includes('schedule')&&tabs.includes('declaration'))available.add('compare')
const folders=groups.map(([name,ids])=>({name,ids:ids.filter(id=>available.has(id))})).filter(f=>f.ids.length)
const selected=ref(props.initial||(tabs.length>=6?'brief':props.ids.includes('full')?'full':props.ids.includes('crop')?'crop':canCompare?'pair':props.ids[0]))
const folder=computed(()=>folders.find(f=>f.ids.includes(selected.value==='crop'&&tabs.includes('full')?'full':selected.value)))
const both=computed(()=>['pair','margin','trio'].includes(selected.value))
const panels=computed(()=>selected.value==='trio'?['a','b','full']:selected.value==='margin'?['crop','full']:both.value?['a','b']:[selected.value])
const zoom=ref(1), viewport=ref()
function select(id,index=-1){
 quote.value=index
 selected.value=id; zoom.value=1
 nextTick(()=>{viewport.value?.scrollTo(0,0);viewport.value?.closest('dialog')?.scrollTo(0,0)})
}
function move(d){
 const current=selected.value==='crop'&&tabs.includes('full')?'full':selected.value
 select(tabs[(tabs.indexOf(current)+d+tabs.length)%tabs.length])
}
function adjust(d){
 zoom.value=Math.min(3,Math.max(1,zoom.value+d))
 if(zoom.value===1)viewport.value?.scrollTo(0,0)
}
function key(e){
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
 if(zoom.value!==1||['brief','compare'].includes(selected.value))return
 e.preventDefault()
 const dir=e.key==='ArrowRight'?1:-1
 if(both.value)select(panels.value[dir===1?panels.value.length-1:0])
 else move(dir)
 }else if(e.key==='+'||e.key==='=')adjust(.5)
 else if(e.key==='-')adjust(-.5)
}
</script>
<template>
<div v-if="!ids.length" class="empty"><Icon name="load"/><h3>No files yet</h3><p>Plans and papers will appear here as you encounter them.</p></div>
<div v-else class="archive" @keydown="key" tabindex="-1">
 <nav aria-label="Folders" class="folders">
  <button v-for="f in folders" :aria-pressed="folder===f" @click="select(f.ids[0])">{{f.name}}</button>
 </nav>
 <nav aria-label="Collected documents" v-if="folder">
  <button v-for="id in folder.ids" :aria-pressed="id===selected" @click="select(id)">{{labels[id]||notes[id][0]}}</button>
 </nav>
 <section v-if="selected==='brief'" class="brief">
  <h4>What is proposed?</h4>
  <button v-if="ids.includes('a')" @click="select('a')"><b>The Library</b> Shelved four years ago. Funding withdrawn.</button>
  <button v-if="ids.includes('b')" @click="select('b')"><b>Greyford Connect</b> New building with computers and advice. Opening date unknown.</button>
  <button v-if="ids.includes('full')" @click="select('full')"><b>Project Harbour</b> Temporary accommodation. 36 beds was a costing example. {{ids.includes('bulletin')?'Talks continue. No contract awarded.':'Approval unknown.'}}</button>
  <button v-else-if="ids.includes('crop')" @click="select('crop')"><b>Unidentified plan</b> 36 bed symbols. Date and purpose unknown.</button>
  <template v-if="ids.includes('bulletin')">
   <h4>Sunday’s options</h4>
   <p>Build the centre · No papers required.</p>
   <p>Keep the Crown · {{ids.includes('diary')||ids.includes('slips')?'Booking dates on file':'Need booking dates (E1)'}} · {{saturday.signatures?'Petition signed':'Need signatures'}}</p>
   <p>Request a pause · {{attached?'Both pages attached':available.has('compare')?'Compare the two public pages':'Need '+[!ids.includes('schedule')&&'schedule (E2)',!ids.includes('declaration')&&'register (E3)'].filter(Boolean).join(' and ')}}</p>
   <button v-if="available.has('compare')" class="primary" @click="select('compare')">{{attached?'Review attached pages':'Compare E2 and E3'}}</button>
   <template v-if="deadlines">
    <h4>Time and commitments</h4>
    <p v-if="!ids.includes('schedule')">{{friday.signatures||friday.minutes==='Room'||friday.minutes==='Check'?'E2 collection closed for this hearing.':friday.minutes==='E2'?'Collecting the reserved page at college.':thursday.reserved?'E2 reserved only. Collect at college on Friday instead of booking Room B.':thursday.lead?'E2 reservation deadline missed.':'E2 at the town hall on Thursday. If missed, reserve it that evening.'}}</p>
    <p v-if="thursday.appointment&&!ids.includes('declaration')">{{friday.signatures||friday.minutes==='Room'?(saturday.visit?'Friday appointment missed.':'E3 available at the register on Saturday.'):friday.minutes==='E3'?'Collecting the declaration.':'E3 reserved at college for Friday. Collect it instead of Room B or try the register on Saturday.'}}</p>
    <p v-if="friday.signatures||friday.minutes">{{saturday.room?'Room B booked for Thursday lunch.':'Room B unavailable.'}}</p>
    <p v-if="friday.bay&&ids.includes('survey')">{{friday.bayReady?'Delivery application supported.':'Delivery application incomplete.'}}</p>
    <p v-if="!saturday.visit&&!ids.includes('declaration')&&!saturday.signatures">Saturday at two · Choose the register or the petition. Both close at four.</p>
    <p v-if="friday.slot==='Refused'">Source protected on Friday. Public speaking slot after the press leave.</p>
   </template>
   <p v-if="ids.includes('hearing')">{{saturday.order}}.</p>
  </template>
 </section>
 <KeepAlive><Evidence v-if="selected==='compare'" :attached="attached" :sealed="sealed" :violet="violet" @attach="emit('attach')" @leave="select('schedule')"/></KeepAlive>
 <template v-if="!['brief','compare'].includes(selected)">
 <div v-if="selected==='press'" class="pressLinks">
 <button v-for="h in headlines" @click="select('bulletin',h.quote)"><b>{{h.paper}}</b>{{h.title}}</button>
 </div>
 <div v-if="selected==='bulletin'&&ids.includes('press')" class="source"><button @click="select('press')">View headlines</button>{{headlines.find(h=>h.quote===quote)?.paper}}</div>
 <div class="viewbox" :class="{dual:both}" ref="viewport" tabindex="0" aria-label="Document images">
  <button class="inspect" v-for="id in panels" :key="id" :style="{'--zoom':zoom}" :aria-label="'Inspect '+notes[id][0]" @click="both?select(id):adjust(zoom===1?1:-2)"><Plate :saturday="saturday" :friday="friday" :id="id" :quote="quote"/></button>
 </div>
 <div class="controls">
  <button aria-label="Previous file" :disabled="both||ids.length===1" @click="move(-1)"><Icon name="back"/></button>
  <button :disabled="zoom===1" @click="adjust(-.5)" aria-label="Zoom out">−</button>
  <button @click="adjust(-2)" aria-label="Reset zoom">{{zoom*100}}%</button>
  <button :disabled="zoom===3" @click="adjust(.5)" aria-label="Zoom in">+</button>
  <button aria-label="Next file" :disabled="both||ids.length===1" @click="move(1)"><Icon name="arrow"/></button>
 </div>
 <div class="evidence" v-if="selected==='hearing'">
  <p v-for="m in saturday.motions"><b>{{m.title}}</b> · {{m.note}}</p>
  <button class="primary" v-if="saturday.schedule&&saturday.declaration" @click="select('compare')">{{attached?'Review attached pages':'Compare E2 and E3'}}</button>

 </div>
 <div class="descriptions"  :class="{dual:both}" aria-live="polite">
  <article v-for="id in panels" :key="id">
   <small>{{notes[id][2]}}<template v-if="projects[id]"> · {{projects[id].ref}}</template></small><h4>{{notes[id][1]}}</h4>
   <p>{{notes[id][3]}}</p>
   <p v-if="id==='bulletin'"><span v-for="(sentence,i) in reply" :style="{textDecoration:quote===i?'underline':'none'}">{{sentence + ' '}}</span></p><strong>{{notes[id][4]}}</strong>
  </article>
 </div>
</template>
</div>
</template>
<style scoped>
.folders{background:#e1dacb}
.brief{padding:1em 5%;font-size:calc(17px * var(--reading))}
.brief button:not(.primary){width:100%;display:block;border-bottom:1px solid var(--rule);padding:12px 0}
.brief b{display:block;color:var(--wine)}
.brief h4{margin-top:1em}
.brief p{margin:12px 0}
.evidence,.pressLinks,.source{padding:12px 4%;border-bottom:1px solid var(--rule)}
.pressLinks button{display:flex;justify-content:flex-start;width:100%;font-family:Georgia}
.pressLinks b{font:700 13px Arial;min-width:124px;color:var(--wine)}
.source button{text-decoration:underline}
.evidence p{margin-bottom:12px}
@media(max-width:620px){.pressLinks button{display:grid;gap:3px}}
.empty{text-align:center;padding:3em 1em}
.empty svg{width:42px;height:42px;margin-bottom:10px}
nav,.controls{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;padding:9px;gap:4px;font:bold 14px Arial}
nav button[aria-pressed=true]{color:var(--paper);background:var(--ink)}
.viewbox{display:flex;align-items:flex-start;gap:2%;padding:18px 2%;background:#263339;overflow:auto;max-height:52dvh;scrollbar-color:#ada084 #263339}
.inspect{padding:0;flex:none;width:calc(min(100%,53dvh) * var(--zoom));cursor:zoom-in;margin:auto}
.inspect:has(.sheet-front,.sheet-back,.sheet-booking){width:calc(min(100%,31dvh) * var(--zoom))}
.dual .inspect{width:calc(min(49%,54dvh) * var(--zoom));margin:0}
/* At 100% keep the costing notice visible below the fold on both sheets. */
.viewbox:has(.sheet-full) .inspect{width:calc(min(100%, 52dvh - 36px) * var(--zoom))}
.viewbox.dual:has(.sheet-full) .inspect{width:calc(min(49%, 52dvh - 36px) * var(--zoom))}
.viewbox:has(.sheet-schedule,.sheet-declaration) .inspect{width:calc(min(100%,49dvh) * var(--zoom))}
.viewbox.dual:has(.sheet-schedule) .inspect{width:calc(min(49%,49dvh) * var(--zoom))}
.viewbox.dual:has(.inspect:nth-child(3)) .inspect{width:calc(min(32%, 52dvh - 36px) * var(--zoom))}
.descriptions.dual:has(article:nth-child(3)){grid-template-columns:repeat(3,1fr)}
.viewbox:has(.page6) .inspect{width:calc(min(100%,46dvh - 18px) * var(--zoom))}
.viewbox:has(.sheet-placards) .inspect{width:calc(min(100%,63dvh) * var(--zoom))}
.viewbox:has(.page5) .inspect{width:calc(min(100%,47dvh) * var(--zoom))}
.dual .inspect:first-child{margin-left:auto}
.dual .inspect:last-child{margin-right:auto}
.inspect .sheet{width:100%}
.controls{border-bottom:1px solid var(--rule);padding:4px}
.controls button{font-size:18px}
.controls button:nth-child(3){font:14px monospace}
.descriptions{display:grid;padding:18px 4% 26px;gap:24px;font-size:calc(16px * var(--reading))}
.descriptions.dual{grid-template-columns:1fr 1fr}
h4{font:1.4em/1.1 Georgia;margin:7px 0}
strong{color:var(--wine);font-size:.9em;display:block;margin-top:10px}
@media(max-width:620px){
nav button{padding:8px;font-size:13px}
.descriptions.dual,.descriptions.dual:has(article:nth-child(3)){grid-template-columns:1fr}
}
</style>
