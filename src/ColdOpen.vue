<script setup>
import {computed,watch,ref,nextTick} from 'vue'
import Icon from './Icon.vue'
import {officeCue} from './audio'
const props=defineProps({scene:Object,line:Object,volume:Number,paused:Boolean})
defineEmits(['advance','skip','menu','sound'])
const stage=ref()
const trial=computed(()=>String(props.scene.trial).padStart(2,'0'))
watch(()=>props.scene.at,()=>{
 officeCue(props.volume,props.line.cue)
 nextTick(()=>stage.value?.scrollTo(0,0))
},{immediate:true})
watch(()=>props.volume&&!props.paused, (active,_,cleanup)=>{
 if(active){
  const timer=setInterval(()=>officeCue(props.volume*.38,'clock'),1000)
  cleanup(()=>clearInterval(timer))
 }
},{immediate:true})
</script>
<template>
<section class="office" :class="line.shot==='title'?'endTitle':line.shot">
 <header>
  <div class="brand"><Icon name="swallow"/><span>Greyford Borough Council</span></div>
  <div class="tools">
   <button @click="$emit('sound')" :aria-label="volume?'Mute sound':'Enable sound'"><Icon :name="volume?'volume':'mute'"/></button>
   <button @click="$emit('skip')">Skip scene</button>
   <button @click="$emit('menu')" aria-label="Menu"><Icon name="menu"/></button>
  </div>
 </header>
 <div class="frame" @click="$emit('advance')">
  <div v-if="line.shot==='file'" class="dossier">
   <div><Icon name="swallow"/> CIVIC <small>Restricted</small></div>
   <strong>Behavioural<br>Consistency Study</strong>
   <label>Participant</label><em>{{scene.previous.name||'Name not recorded'}}</em>
   <b>TRIAL {{trial}}</b>
  </div>
  <div v-else-if="line.shot==='title'" class="endCard"><Icon name="swallow"/><p>{{line.text}}</p><h1>Mind <i>the</i> Gap</h1></div>
  <div v-else :key="line.shot" class="stillFrame"></div>
 </div>
 <div class="captions" ref="stage">
  <div aria-live="polite" aria-atomic="true">
   <template v-if="line.shot==='office'">
    <small>Monday &nbsp; / &nbsp; 08.47 &nbsp; · &nbsp; Chief Executive’s Office</small>
    <h2>{{line.text}}</h2>
   </template>
   <template v-else-if="line.shot!=='title'">
    <small v-if="line.speaker">{{line.speaker}} <span>{{line.speaker==='Arthur Bell'?'Assistant Private Secretary':'Chief Executive'}}</span></small>
    <p :class="{pause:!line.speaker}">{{line.text}}</p>
   </template>
  </div>
  <button @click="$emit('advance')" class="continueOffice">{{line.shot==='title'?'Monday · Welcome, Citizen':'Continue'}} <Icon name="arrow"/></button>
 </div>
</section>
</template>
<style scoped>
.office{background:#111b21;color:#f5ebd9;display:grid;height:100dvh;grid-template-rows:auto minmax(0,1fr) auto;overflow:hidden}
header{background:#101a20;min-height:0;padding:6px 4%;border-bottom:1px solid #e2c68450}
header button,.continueOffice{font:bold 11px Arial;letter-spacing:.13em;text-transform:uppercase}
.frame{container-type:size;display:grid;place-items:center;cursor:pointer;background:radial-gradient(ellipse,#243236,#0a1014);overflow:hidden}
.stillFrame,.stillFrame:before{background-image:url('../art/office.png')}
.stillFrame{width:min(100cqw,224cqh);aspect-ratio:2.25;background-size:201.4% 304%;background-position:0 0;box-shadow:0 0 38px #0008}
.wide .stillFrame{background-position:100% 0}
.bell .stillFrame{background-position:0 50%}
.vale .stillFrame{background-position:100% 50%}
.desk .stillFrame{background-position:0 100%}
.alone .stillFrame{background-position:100% 100%}
.captions{border-top:2px solid #b9925b;padding:clamp(14px,3vh,34px) 9vw 16px;min-height:25dvh;max-height:50dvh;overflow:auto;display:flex;flex-direction:column;justify-content:space-between;gap:14px}
.captions small,.endCard p{display:block;font:700 12px/1.6 Arial;letter-spacing:.17em;text-transform:uppercase;color:#e4c183}
.captions small span{font-weight:400;color:#ded8cacc;margin-left:1.5em;font-size:.85em}
.captions h2{font-size:calc(clamp(32px,4vw,64px)*var(--reading));margin:10px 0}
.captions p{font:calc(clamp(22px,2.08vw,36px)*var(--reading))/1.3 Georgia;margin-top:10px}
.captions .pause{font-style:italic;text-align:center;color:#e2d9c8}
.continueOffice{align-self:flex-end;color:#e4c183}
.continueOffice:hover{background:#fff1}
.office.endTitle .captions{border:none;min-height:12dvh}
.endCard{text-align:center}
.endCard svg{width:70px;height:50px;color:#dbb56f}
.endCard h1{font-size:min(12cqw,18cqh);margin:5cqh 0 0}
.dossier{color:#332d26;width:min(83cqw,102cqh,650px);background:linear-gradient(120deg,#deba83,#f0d5a6 50%,#c69860);padding:min(6cqh,6cqw);transform:rotate(-3deg);box-shadow:inset 6px 0 #0002,0 10px 30px #0009;position:relative;container-type:inline-size;border-radius:5px}
.dossier:before{content:'';position:absolute;top:-4%;left:0;width:35%;height:6%;background:#deba83;border-radius:6px 20px 0 0}
.dossier div{display:flex;align-items:center;gap:2cqw;border-block:2px solid;padding:2cqw 0;font:bold 5cqw Georgia}
.dossier svg{width:9cqw;height:6cqw}
.dossier small,.dossier label{font:bold 3cqw monospace;text-transform:uppercase;letter-spacing:.15em;margin-left:auto}
.dossier strong{display:block;font:bold 9cqw/1.02 Georgia;letter-spacing:-.04em;margin:5cqw 0}
.dossier em{display:block;font:italic 5.8cqw Georgia;border-bottom:1px solid;padding:1cqw 0;overflow-wrap:anywhere}
.dossier b{display:block;width:max-content;margin:4cqw 0 0 auto;font:bold 6cqw monospace;color:#842e24;border:.9cqw double;padding:.6cqw 2cqw;transform:rotate(-5deg)}
@media(max-aspect-ratio:1/1){
 .office{grid-template-rows:auto minmax(0,1fr) auto}
 .captions{padding:22px 6vw;min-height:34dvh}
 .captions small span{display:block;margin:3px 0}
 .brand span{display:none}
 .stillFrame{width:100%;height:100%;aspect-ratio:auto;background-size:auto 304%;background-image:none;position:relative;overflow:hidden}
 .stillFrame:before{content:'';position:absolute;top:50%;left:50%;height:max(303cqh,135cqw);aspect-ratio:1.5;background-position:center;background-size:cover;transform:translate(var(--cx,-25%),var(--cy,-16.66%))}
 .bell{--cx:-21%;--cy:-50%}.vale{--cx:-78%;--cy:-50%}.desk{--cy:-83.33%}.alone{--cx:-79%;--cy:-83.33%}
 .wide .stillFrame{height:min(100cqh,50cqw);--cx:-75%}
 .wide .stillFrame:before{height:152cqw}
}
</style>
