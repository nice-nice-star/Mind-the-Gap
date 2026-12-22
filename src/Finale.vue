<script setup>
import {computed} from 'vue'
import flyer from '../art/swallow.png?inline'
import {endings} from './sunday'
const props=defineProps({beat:Object,run:Object,last:Object,record:Object})
const seconds=computed(()=>props.beat.hold?props.run.silenceLeft:props.beat.seconds)
</script>
<template>
 <div v-if="seconds!==undefined" class="timer7" :class="{amber:seconds<=10,off:!seconds}">
  <i></i>{{beat.place==='Second row'?'Violet':run.violet?'Violet':'Your turn'}} &nbsp; {{seconds===60?'01:00':'00:'+String(seconds).padStart(2,'0')}}
  <div :style="{width:seconds/60*100+'%'}"></div>
 </div>
 <div v-if="beat.panel==='paper'" class="paper7">
  <div>Greyford Gazette</div><small>Three months later &nbsp; · &nbsp; Borough edition</small>
  <strong>{{beat.text}}</strong><span>{{endings[last.outcome].title}}</span>
 </div>
 <div v-if="beat.panel==='report'" class="report7" tabindex="0" @click.stop>
  <b>CIVIC &nbsp; / &nbsp; Final assessment</b>
  <div class="columns7"><b>Your words</b><b>Official record</b><span>{{record.entry}}</span><span>{{record.summary}}</span></div>
  <p v-if="record.correction">Correction · {{record.correction}}</p>
  <p v-if="record.review">{{record.attachment?'Attachment · '+record.attachment:'Review · '+record.review}}</p>
  <div class="columns7"><span>{{last.line}}</span><span>{{last.reading}}</span></div>
 </div>
 <div class="post7" v-if="beat.panel==='postcard'"><span>GREYFORD QUAY</span><i>Postage<br>paid</i><p>{{beat.text}}</p></div>
 <div class="student7" v-if="beat.panel==='card'"><b>GREYFORD COLLEGE</b><div>{{run.name}}</div>IN THE EVENT OF LOSS, PLEASE RETURN TO<div class="address7">{{beat.who==='Notebook'?'Home':''}}</div></div>
 <div v-if="beat.panel==='bird'" class="swallow7" :style="{backgroundImage:'url('+flyer+')'}" :class="run.choices['V1.WING']"><i></i></div>
</template>
<style scoped>
.timer7{position:absolute;right:3%;top:5%;display:flex;align-items:center;gap:9px;font:bold 14px monospace;text-transform:uppercase;letter-spacing:1px;background:#102331ee;color:white;padding:12px 18px;--led:#6de1af}
.timer7.amber{--led:#fdb453}.timer7.off{--led:#fb5c44}
.timer7 i{background:var(--led);width:10px;height:10px;border-radius:50%;box-shadow:0 0 10px var(--led)}
.timer7 div{position:absolute;background:var(--led);height:3px;bottom:0;left:0;transition:width .5s}
.paper7,.student7,.post7,.report7,.swallow7{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%) rotate(-2deg);width:min(87cqw,110cqh,600px);box-shadow:0 8px 52px #08142188;color:#1f2b30;background:#eee5cf;padding:3%;container-type:inline-size}
.paper7{padding:min(4cqw,4cqh);text-align:center;background:repeating-linear-gradient(90deg,#0001 0,transparent .4px,transparent 2px),#eee5cf}
.paper7 div{font:bold 11.4cqw Georgia;letter-spacing:-.6cqw;border-bottom:1cqw solid}
.paper7 small,.paper7 span{font:700 3cqw Arial;display:block;text-transform:uppercase;letter-spacing:.26cqw;padding:1.5cqw;border-bottom:.28cqw solid}
.paper7 strong{display:block;font:bold 9.2cqw/1 Georgia;letter-spacing:-.4cqw;padding:4cqw 0}
.paper7 span{border-top:.6cqw solid;color:var(--wine)}
.report7{transform:translate(-50%,-50%);width:min(94cqw,790px);max-height:94cqh;overflow:auto;padding:clamp(12px,3cqh,28px);font:calc(var(--reading)*clamp(15px,2.5cqh,21px))/1.33 Georgia;background:#edf0e9}
.report7 b{font:bold .8em Arial;letter-spacing:.12em;text-transform:uppercase;color:#804035}
.columns7{display:grid;grid-template-columns:1fr 1fr;border-top:2px solid;gap:.6em 1em;margin-top:.6em;padding-top:.5em}
.report7 p{margin-top:.5em;font:italic .9em Georgia}
.student7,.post7{padding:min(4cqh,5cqw);font:700 clamp(10px,2.5cqh,15px) Arial;letter-spacing:.06em;background:linear-gradient(110deg,#fff9e8,#cbdad6);border-radius:10px}
.student7 b{display:block;background:#254653;border-bottom:5px solid #cfa764;color:#fff;padding:.9em}
.student7 div{font:italic 6cqw Georgia;margin:1em 0;overflow-wrap:anywhere}
.student7 .address7{border-bottom:1px dotted;height:1.25em;margin:.3em 0;color:#2e5171}
.post7{border-radius:0;background:#f3e5c6;transform:translate(-50%,-50%) rotate(2deg)}
.post7 p{font:italic 4.6cqw/1.42 Georgia;color:#304d67;margin-top:1em}
.post7 i{float:right;border:1px dashed;padding:.45em;text-align:center;color:var(--wine)}
.swallow7{padding:0;width:min(58cqw,51cqh);aspect-ratio:2/3;background:center/cover;transform:translate(-50%,-50%) rotate(-7deg)}
.swallow7.Read{clip-path:polygon(0 0,100% 0,100% 83%,0 83%)}
.swallow7.Closed{clip-path:polygon(0 0,100% 0,100% 59%,0 59%)}
.swallow7 i{position:absolute;width:1.2%;aspect-ratio:1;background:#fffde2;border-radius:50%;box-shadow:0 0 9px 4px #fff6c5;top:31%;left:76%}
@media(max-width:670px){.timer7{font-size:11px;padding:9px;top:10px}}
</style>
