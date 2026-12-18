<script setup>
import {projects} from './projects'
import SaturdayPaper from './SaturdayPaper.vue'
import FridayPaper from './FridayPaper.vue'
import ThursdayPaper from './ThursdayPaper.vue'
import Papers from './Papers.vue'
import a from '../art/the-library.png?inline'
import b from '../art/greyford-connect.png?inline'
import front from '../art/swallow.png?inline'
import back from '../art/reverse.png?inline'
defineProps({id:String,quote:Number,friday:Object,saturday:Object})
</script>
<template>
<div class="sheet" :class="'sheet-'+id">
 <SaturdayPaper v-if="['summons','placards','hearing'].includes(id)" :id="id" :state="saturday"/>
 <FridayPaper v-else-if="['survey','copy','gazette','slips'].includes(id)" :id="id" :state="friday"/>
 <ThursdayPaper v-else-if="['bulletin','schedule','declaration','press','sketch'].includes(id)" :id="id" :quote="quote"/>
 <Papers v-else-if="['full','crop','diary','notice'].includes(id)" :id="id"/>
 <template v-else-if="id==='a'||id==='b'">
  <div class="letterhead">
   <img v-if="id==='a'" src="../art/library-crest.svg" alt="">
   <img v-else src="../art/connect-mark.svg" alt="">
   <div><strong>{{projects[id].name}}</strong><small>{{projects[id].title}}</small></div>
   <div class="issuer">Greyford Borough Council<small>{{projects[id].ref}}</small></div>
  </div>
  <img :src="id==='a'?a:b" :alt="id==='a'?'A yellow-coated girl cycles past the old Crown converted into a lending library, with a new lift on the right.':'A girl in a yellow coat cycles past the proposed glass-fronted community centre.'">
  <div class="strap">{{id==='a'?'Preserving our past. Building our future.':'A brighter, more connected Greyford.'}}</div>
  <div v-if="id==='a'" class="cancelled">Funding withdrawn</div>
  <div v-else class="investment">£4.2 million investment</div>
 </template>
 <img v-else-if="id==='front'" :src="front" alt="A black swallow flying left above the shipyard. A crease crosses its wing.">
 <img v-else-if="id==='back'" :src="back" alt="Booking in pencil, with a second inscription below it.">
 <div v-else class="glimpse"><div class="pencil" role="img" aria-label="Thu 14 Oct · upstairs · paid. Then weekly." :style="{backgroundImage:'url('+back+')'}"></div><div>Folded under</div></div>
</div>
</template>
<style scoped>
.sheet{position:relative;container-type:inline-size;background:#e1c69b;color:#283629;box-shadow:0 5px 16px #06101d55;text-align:left;font-family:Georgia,serif;aspect-ratio:2/3;flex:none}
.sheet img{width:100%;display:block}
.sheet:has(.page6),.sheet:has(.page5),.sheet:has(.page4),.sheet-full,.sheet-crop,.sheet-notice,.sheet-diary,.sheet-a,.sheet-b{aspect-ratio:auto}
.sheet-b{background:#e7f5f9;color:#123f67}
.letterhead,.strap{display:flex;align-items:center;justify-content:space-between;padding:1.4cqw 3cqw}
.letterhead strong{font:700 4.3cqw/1 Georgia}
.letterhead{justify-content:flex-start;gap:1.8cqw;border-bottom:.45cqw solid}
.letterhead img{width:7.2cqw}
.letterhead small{font:2.05cqw/1.2 Georgia;color:inherit;margin:.4cqw 0 0}
.issuer{text-align:right;margin-left:auto;font:1.95cqw Arial}
.issuer small{font:700 2.3cqw monospace;letter-spacing:.08em}
.sheet-b .letterhead{background:white;border-color:#00877d}
.sheet-b .letterhead strong{font:700 4.3cqw/1 Arial;letter-spacing:-.045em}
.sheet-b .letterhead div:first-of-type small{font-family:Arial;color:#056960}
.sheet-b .strap{font:700 3.4cqw/1.23 Arial;color:white;background:#006e6b}
.cancelled,.investment{font:bold 2.3cqw Arial;letter-spacing:.09em;text-transform:uppercase}
.strap{font:italic 3.4cqw/1.23 Georgia;padding:1.8cqw 3cqw}
.cancelled,.investment{position:absolute;right:3.6%;top:19%;background:#f0d7accf;padding:1.2cqw 1.8cqw}
.cancelled{border:.55cqw double;color:#90341f;transform:rotate(6deg);opacity:.95}
.investment{background:#17557b;color:white}
.glimpse{position:absolute;inset:0;background:repeating-linear-gradient(6deg,#d4ae79,#e9d0aa 51%,#b3976e 51.4%,#ddc099 52%);overflow:hidden}
.glimpse .pencil{height:48%;background-size:100% auto}
.glimpse div:last-child{position:absolute;inset:49% -8% -10%;font:bold 3.2cqw Arial;letter-spacing:.16em;text-transform:uppercase;display:grid;place-items:center;color:#665036;background:linear-gradient(155deg,#987649,#efce9b 10%,#d6ad78 70%,#b98e58);transform:rotate(5deg);box-shadow:0 -3px 9px #2b201687}
</style>
