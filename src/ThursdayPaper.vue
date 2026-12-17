<script setup>
import {question,reply,headlines} from './thursday'
defineProps({id:String,quote:Number})
</script>
<template>
<div class="page4" :class="id">
 <template v-if="id==='press'">
  <div class="mast">Greyford <i>Press</i></div><div class="line">Thursday &nbsp; / &nbsp; 13.00 <b>Three alerts</b></div>
  <div v-for="h in headlines" class="headline"><em>{{h.paper}}</em>{{h.title}}</div>
 </template>
 <template v-else-if="id==='sketch'">
  <div class="line">Greyford Connect <b>Site visit · O.W.</b></div>
  <svg viewBox="0 0 500 295" role="img" aria-label="A van in a recess by the bins, leaving the entrance clear">
   <g stroke="#225074" stroke-width="3" fill="none">
    <path d="M18 148H307V61H478V148H497M18 242H490M16 195H490" stroke-dasharray="15 7"/>
    <path d="M23 21H226V72H23ZM90 72V146H192V72M142 125V88l9 9m-9-9-9 9M254 38h38v30h-38zM320 73h145v61H320zM430 73v61"/>
   </g>
   <g font-size="18" font-family="Georgia" fill="#225074" text-anchor="middle">
    <text x="120" y="52">Entrance</text><text x="273" y="28">Bins</text><text x="380" y="109">Van</text>
    <text x="134" y="171">Keep clear</text><text x="250" y="274">High Street</text>
   </g>
  </svg>
  <p>Suggested bay only · Not to scale</p>
 </template>
 <template v-else>
  <div class="line">Greyford Borough Council <b>{{id==='bulletin'?'NQP/TA/036':id==='schedule'?'GBC/DC/117':'Public register'}}</b></div>
  <template v-if="id==='bulletin'">
   <em>Project Harbour · Tender bulletin</em><h5>Question 17</h5><strong>{{question}}</strong>
   <p><span v-for="(sentence,i) in reply" :class="{highlight:quote===i}">{{sentence + ' '}}</span></p>
   <div class="line">Clarification issued <b>Thursday · 12.10</b></div>
  </template>
  <template v-else-if="id==='schedule'">
   <em>Greyford Connect · Public annex</em><h5>Service schedule</h5>
   <div class="field">Preferred bidder <b>North Quay Partnerships</b></div>
   <div class="field">Project adviser <b>R. Fenwick</b></div>
   <div class="field">Premises available <b>Monday – Friday</b></div>
   <div class="field highlight">Staffed help <b>Wednesday 10.00–12.00</b></div>
   <div class="field">Commencement <b>To be confirmed</b></div>
   <p>Minimum service upon opening. Additional hours by separate agreement.</p>
  </template>
  <template v-else>
   <em>Interests · Entry 041</em><h5>Declaration of interests</h5>
   <div class="field">Declarant <b>R. Fenwick</b></div>
   <div class="field">Role <b>Project adviser</b></div>
   <div class="field highlight">Client <b>North Quay Partnerships</b></div>
   <div class="field">Nature of interest <b>Consultancy fee received</b></div>
   <div class="field">Filed <b>14 days before pack issue</b></div>
   <p>Public copy · Declaration received and entered in the register.</p>
  </template>
 </template>
</div>
</template>
<style scoped>
.page4{padding:5cqw;color:#203449;background:#f8f4e9;font:3.25cqw/1.33 Arial;min-height:76cqw;border-top:1.5cqw solid #203449}
h5,.mast{font:700 6.4cqw/1 Georgia;letter-spacing:-.03em;margin:2cqw 0 3cqw}
p{margin:3cqw 0}
.field,.line{display:flex;justify-content:space-between;align-items:center;padding:2cqw 0;border-top:1px solid #29465855}
.line,em{font:bold 2.5cqw/1.2 monospace;text-transform:uppercase;letter-spacing:.05em}
em{display:block;margin:2.5cqw 0 1cqw;color:#80362e}
.highlight{background:#f4db8d;color:#142534}
.schedule{border-color:#006e6b}
.declaration{border-color:#81362f}
.press{background:#eae1cd}
.headline{font:700 4.3cqw/1.1 Georgia;border-top:2px solid #19283b;padding-bottom:2cqw}
.sketch{background:repeating-linear-gradient(0deg,#f4eddf,#f4eddf 4cqw,#c3d7dd 4.2cqw)}
.sketch svg{width:100%;height:auto}
</style>
