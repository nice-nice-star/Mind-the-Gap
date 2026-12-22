<script setup>
import {ref,computed} from 'vue'
import {fields} from './evidence'
const props=defineProps({attached:Boolean,sealed:Boolean,violet:Boolean})
const emit=defineEmits(['attach','leave'])
const marked=ref({schedule:[],declaration:[]})
const feedback=ref(''),matched=ref(false),solved=ref(false)
const complete=computed(()=>Object.values(marked.value).every(rows=>rows.length===2))
function toggle(id,key){
 const rows=marked.value[id]
 if(rows.includes(key))rows.splice(rows.indexOf(key),1)
 else if(rows.length<2)rows.push(key)
 else {feedback.value='Remove one mark on this page first.';return}
 feedback.value=''
 matched.value=solved.value=false
}
function check(){
 matched.value=Object.values(marked.value).every(rows=>rows.includes('person')&&rows.includes('firm'))
 feedback.value=matched.value?'':'Compare the values in the two columns. Both should appear on each page.'
}
const conclusions=[
 ['The council has already awarded the contract.','A preferred bidder can still be waiting for a decision.'],
 ['The preferred bidder paid the project adviser a consultancy fee.',''],
 ['The adviser failed to declare the payment.','Look again at the date on the register.'],
 ['The payment proves the tender was rigged.','A payment alone cannot tell you how the bids were judged.']
]
function infer(reason){
 feedback.value=reason
 solved.value=!reason
}
</script>
<template>
<section class="cross">
 <p v-if="!attached&&!sealed">Mark two details on each page that link the records. Select a mark again to remove it.</p>
 <div class="pages">
 <article v-for="(rows,id) in fields" :key="id">
 <h4>{{id==='schedule'?'E2 · Service schedule':'E3 · Interests, entry 041'}}</h4>
 <button v-for="[key,label,value] in rows" :key="key" :disabled="attached||sealed"
  :aria-pressed="attached?['person','firm'].includes(key):marked[id].includes(key)"
  @click="toggle(id,key)"><small>{{label}}</small><b>{{value}}</b></button>
 </article>
 </div>
 <p v-if="solved||attached">{{violet?'Same initials. Same firm. I turn back to the consultation pack.':'The register records a fee from the preferred bidder to the adviser.'}} The pack lists the adviser’s qualifications but leaves out the declaration. That omission is worth questioning.</p>
 <strong v-if="attached" role="status">Cross-reference saved. Both public pages attached.</strong>
 <strong v-else-if="sealed">The hearing record is closed.</strong>
 <template v-else>
 <div v-if="solved"><button class="primary" @click="emit('attach')">Attach both pages</button><button @click="emit('leave')">Leave separate</button></div>
 <div v-else-if="matched" class="inferences"><b>What can these two pages establish?</b>
 <button v-for="[claim,reason] in conclusions" @click="infer(reason)">{{claim}}</button></div>
 <button v-else class="primary" :disabled="!complete" @click="check">Check links</button>
 <p role="status">{{feedback}}</p>
 </template>
</section>
</template>
<style scoped>
.cross{padding:1em 4%;font-size:calc(16px * var(--reading))}
.pages{display:grid;grid-template-columns:1fr 1fr;gap:1em;margin:1em 0}
article{background:#fffaf0;border-top:5px solid #006e6b;padding:.8em;box-shadow:0 2px 6px #10233222}
article+article{border-color:var(--wine)}
h4{font:1.35em Georgia;margin:0 0 .6em}
article button,.inferences button{display:flex;justify-content:space-between;flex-wrap:wrap;gap:4px;width:100%;border-top:1px solid var(--rule);padding:.65em .4em}
article button:disabled{opacity:1}
article button[aria-pressed=true]{background:#f4db8d;box-shadow:inset 4px 0 #99600c}
.inferences button{justify-content:flex-start}
p,.inferences b{display:block;margin:.65em 0}
[role=status]{color:var(--wine)}
@media(max-width:620px){.pages{grid-template-columns:1fr;gap:10px}article button{padding:.45em}}
</style>
