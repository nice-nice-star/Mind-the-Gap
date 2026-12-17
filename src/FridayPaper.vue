<script setup>
import {boxes,survey} from './friday'
defineProps({id:String,state:Object})
</script>
<template>
<div class="page5" :class="id">
 <template v-if="id==='gazette'">
  <div class="mast">Greyford Gazette</div>
  <div class="rule">Friday · Late edition <b>Greyford Quay &nbsp; / &nbsp; 85p</b></div>
  <div class="headline">{{state.headline}}</div>
  <div class="result"><strong>{{state.favourable}}</strong> favourable <b>/ {{state.total}} returned</b></div>
  <div class="graph"><div :style="{width:100*state.favourable/state.total+'%'}"></div></div>
  <div class="columns">The borough’s draft recommendation backs Greyford Connect at the Crown &amp; Anchor. The date on which the building will open to residents has yet to be agreed.</div>
  <div class="rule">Inside <b>Letters · Page 6</b></div>
 </template>
 <template v-else-if="id==='slips'">
  <div class="rule">Crown &amp; Anchor <b>Public copy</b></div>
  <div class="paperTitle">Thursday Lunch Club</div>
  <div class="tickets"><div v-for="(date,i) in ['14 Oct','21 Oct','28 Oct','04 Nov','11 Nov','18 Nov','25 Nov','02 Dec','09 Dec','16 Dec','23 Dec','30 Dec']">
   <b>No. {{114+i}} · {{date}}</b><br>Upstairs &nbsp; ▬▬▬▬
  </div></div>
 </template>
 <template v-else>
  <div class="rule">Greyford Borough Council <b>GBC/DC/117</b></div>
  <div class="paperTitle">Greyford Connect</div>
  <div class="sub">Long-term community facilities</div>
  <div class="question">{{survey}}</div>
  <div class="box" v-for="(box,i) in boxes"><b>{{id==='copy'&&state.box===i?'✓':''}}</b>{{box}}</div>
  <div v-if="id==='survey'" class="rule">Please tick one box <b>Page 1 of 1</b></div>
  <template v-else>
   <div class="rule">{{state.held?'Retained · Not submitted':'Carbon copy'}}<b>{{state.held?'':state.reverse?'Other':'Favourable'}}</b></div>
   <div v-if="state.reverse" class="ink">On reverse — Against demolition</div>
   <div v-if="state.rider" class="ink">{{state.rider}}<div class="seal" :class="{draft:state.held}">{{state.stamp}}</div></div>
  </template>
 </template>
</div>
</template>
<style scoped>
.page5{background:linear-gradient(115deg,#fffef4,#e7e4d8);color:#183f57;padding:5cqw;font:3.5cqw/1.18 Arial}
.rule,.result{display:flex;align-items:center;justify-content:space-between;border-block:.36cqw solid;padding:1.5cqw 0;text-transform:uppercase;letter-spacing:.1cqw;font:700 2.8cqw Arial}
.paperTitle{font:bold 8.6cqw/1 Georgia;letter-spacing:-.4cqw;margin:4cqw 0 1cqw}
.sub{font-size:4cqw}
.question{background:#184660;color:white;margin:4cqw 0 1cqw;padding:2cqw;font-weight:bold}
.box{display:flex;align-items:center;gap:3cqw;padding:1.15cqw 2cqw}
.box b{border:.3cqw solid;width:4.4cqw;height:4.4cqw;flex:none;color:#195581;font:6cqw/3cqw Arial}
.box+.rule{margin-top:3cqw}
.copy{background:#e0ecec}
.ink{font:italic 3.8cqw/1.1 Georgia;color:#244982;margin:2cqw 0}
.seal{display:table;margin:1.6cqw 0 0 auto;padding:.6cqw;border:.45cqw double;transform:rotate(-2deg);text-transform:uppercase;color:#922d21;font:900 3cqw Arial}
.draft{color:#43546b;border-style:dashed}
.gazette,.slips{color:#1f2626;background:repeating-linear-gradient(90deg,#0001 0,transparent .32cqw,transparent .8cqw),#eee6cf}
.mast{font:900 11.6cqw/1.18 Georgia;letter-spacing:-.65cqw;text-align:center;border-bottom:1.1cqw solid}
.headline{font:bold 8.1cqw/.98 Georgia;letter-spacing:-.36cqw;margin:4cqw 0}
.result{justify-content:start;gap:2cqw;border:0;font-size:3.4cqw}
.result strong{font:bold 9cqw/.95 Georgia;color:#215749}
.graph{height:3cqw;background:#913e32}
.graph div{background:#215749;height:100%}
.columns{columns:2;column-rule:.2cqw solid;margin:3cqw 0;font:3.6cqw/1.14 Georgia;text-align:justify}
.tickets{display:grid;grid-template-columns:1fr 1fr;font:3.3cqw monospace;margin-top:3cqw}
.tickets div{padding:1.4cqw;border:.25cqw dashed}
</style>
