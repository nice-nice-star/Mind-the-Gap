<script setup>
import {computed,ref,nextTick} from 'vue'
import {projects} from './projects'
import {headlines,reply,question} from './thursday'
import {scope,survey,boxes} from './friday'
import {instruction} from './saturday'
import Icon from './Icon.vue'
import Plate from './Plate.vue'
const props=defineProps({ids:Array,initial:String,violet:Boolean,attached:Boolean,sealed:Boolean,friday:Object,saturday:Object,trio:Boolean})
const emit=defineEmits(['attach'])
const quote=ref(-1)
const f=props.friday
const notes={
 summons:['Clerk’s message','Return of originals','Saturday · 10.16',instruction,'Special scrutiny hearing · Sunday 11.00'],
 placards:['Placards','A face on a placard',props.saturday.gathering?'Outside the Crown · Saturday 14.00':'Gazette clip · Saturday 14.00','“36 BEDS · SIGNED AND SEALED” and “ROOM FOR EVERYONE” use the same photograph. '+props.saturday.correction,props.saturday.clipping||'Friday’s correction stands. Thirty-six was a costing example.'],
 hearing:['Sunday papers','Special scrutiny hearing','Sunday · 11.00',props.saturday.order+'. Witnesses give evidence separately.','The motion concerns the permanent project. Interim use requires a separate decision.'],
 slips:['E1 · Slips','Thursday Lunch Club','Public desk · Friday 12.30','Twelve weekly bookings upstairs from Thursday 14 October. Names withheld.','Public copies · Evidence of regular use'],
 survey:['Questionnaire',scope,'Friday · 16.00',survey+' '+boxes.join(' / '),'One box only · No question on interim use'],
 copy:['My form',scope,f.held?'Retained · Not submitted':'Returned · Carbon copy',f.held?'No answer submitted.':f.reverse?'Against demolition · Reverse · Other':boxes[f.box]+' · Favourable',f.rider?f.stamp+' · '+f.rider:'No rider'],
 gazette:['Gazette',f.headline,'Friday · 21.00',f.favourable+' favourable responses from '+f.total+' returned forms.','Draft recommendation · Approve Greyford Connect'],

 bulletin:['Question 17','Project Harbour · Public tender bulletin','Thursday · 12.10',question,'Under negotiation · No award or handover date'],
 press:['Press','One reply, three headlines','Thursday · 13.00','Choose a headline to underline the sentence quoted in the procurement reply.','All three refer to Question 17.'],
 schedule:['E2 · Schedule','Service schedule','Greyford Connect · Public annex','Adviser R. Fenwick. Preferred bidder North Quay Partnerships. The premises will be available on weekdays. Staffed help is guaranteed on Wednesdays from 10.00 to noon.','Two hours guaranteed once open · Start date unknown'],
 declaration:['E3 · Register','Declaration of interests','Public register · Entry 041','R. Fenwick declared a consultancy fee from North Quay Partnerships a fortnight before the consultation pack was issued.','A declared interest alone does not establish wrongdoing.'],
 sketch:['Sketch','Proposed unloading point','Oliver · Thursday 21.10','The van fits in a recess by the bins, leaving the ramp clear.','A proposal, pending a decision on access.'],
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
const selected=ref(props.initial||(props.ids.includes('full')?'full':props.ids.includes('crop')?'crop':canCompare?'pair':props.ids[0]))
const both=computed(()=>['pair','margin','compare','trio'].includes(selected.value))
const panels=computed(()=>selected.value==='trio'?['a','b','full']:selected.value==='compare'?['schedule','declaration']:selected.value==='margin'?['crop','full']:both.value?['a','b']:[selected.value])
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
 if(zoom.value===1)viewport.value.scrollTo(0,0)
}
function key(e){
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
 if(zoom.value!==1)return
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
 <nav aria-label="Collected documents">
  <button v-for="id in tabs" :aria-pressed="id===selected" @click="select(id)">{{notes[id][0]}}</button>
  <button v-if="trio" :aria-pressed="selected==='trio'" @click="select('trio')">Three drawings</button>
  <button v-if="canCompare"  :aria-pressed="selected==='pair'"  @click="select('pair')">Compare</button>
 <button v-if="ids.includes('full')" :aria-pressed="selected==='margin'" @click="select('margin')">Compare crop</button>
 <button v-if="ids.includes('schedule')&&ids.includes('declaration')" :aria-pressed="selected==='compare'" @click="select('compare')">Compare evidence</button>
 </nav>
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
  <p v-if="!saturday.signatures&&!attached">An objection alone lets the draft pass.</p>
 </div>
 <div class="evidence" v-if="selected==='compare'">
 <p>{{violet?'I put a ruler under the name on the schedule. Same initials. Same firm. The declaration’s dated a fortnight before they sent us the pack.':'The service schedule names the adviser. The register names the same firm and records a payment.'}} The consultation pack lists the adviser’s qualifications. The declaration is missing.</p>
 <b v-if="attached" role="status">Cross-reference saved. Both public pages attached.</b>
 <b v-else-if="sealed">The hearing record is closed.</b>
 <template v-else><button class="primary" @click="emit('attach')">Attach both pages</button><button @click="select('schedule')">Leave separate</button></template>
 </div>
 <div class="descriptions"  :class="{dual:both}" aria-live="polite">
  <article v-for="id in panels" :key="id">
   <small>{{notes[id][2]}}<template v-if="projects[id]"> · {{projects[id].ref}}</template></small><h4>{{notes[id][1]}}</h4>
   <p>{{notes[id][3]}}</p>
   <p v-if="id==='bulletin'"><span v-for="(sentence,i) in reply" :style="{textDecoration:quote===i?'underline':'none'}">{{sentence + ' '}}</span></p><strong>{{notes[id][4]}}</strong>
  </article>
 </div>
</div>
</template>
<style scoped>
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
