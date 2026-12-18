<script setup>
import {instruction} from './saturday'
defineProps({id:String,state:Object})
</script>
<template>
 <div class="page6" :class="id">
  <template v-if="id==='placards'">
   <div class="strip"><b>Greyford Gazette</b><span>{{state.gathering?'Greyford Quay · 14.00':'▶  00:14 / 00:30'}}</span></div>
   <div class="boards">
    <div class="board"><strong>36 BEDS</strong><em>SIGNED AND SEALED</em><div class="campaignFace"></div></div>
    <div class="board"><strong>ROOM FOR</strong><em>EVERYONE</em><div class="campaignFace"></div></div>
   </div>
   <div class="caption">{{state.clipping||'Outside the Crown & Anchor · Saturday'}}</div>
  </template>
  <template v-else>
   <div class="strip"><b>Greyford Borough Council</b><span>{{id==='hearing'?'Agenda · 01':'Clerk’s Office'}}</span></div>
   <div class="heading">Special scrutiny hearing</div>
   <div class="subline">Sunday &nbsp; / &nbsp; 11.00 &nbsp; / &nbsp; Council chamber</div>
   <template v-if="id==='summons'">
    <div class="message">{{instruction}}</div>
    <div class="stamp6">Copy</div>
   </template>
   <template v-else>
    <div class="order">{{state.order}}</div>
    <div v-for="m in state.motions" class="motion" :class="{ready:m.ready}">
     <b>{{m.ready?'✓':'–'}}</b><div>{{m.title}}<small>{{m.note}}</small></div>
    </div>
    <div class="prep">
     <span>{{state.room?'Room B secured':'Room unconfirmed'}}</span>
     <span>{{state.archive?'12 tapes deposited':'Tapes retained'}}</span>
     <span>{{state.rehearsed?'Rehearsed · 58s':'One minute'}}</span>
    </div>
    <div class="foot">{{state.testimony||'Witnesses speak separately'}} · {{state.kept?'Promise kept':state.broken?'Promise broken':'Public credit only'}}</div>
   </template>
  </template>
 </div>
</template>
<style scoped>
.page6{background:linear-gradient(115deg,#fff9e9,#e3d8ba);padding:5cqw;font:3.4cqw/1.2 Arial;color:#172e39}
.strip,.prep{display:flex;justify-content:space-between;align-items:center;font:700 2.85cqw Arial}
.strip{border-block:.5cqw solid;padding:1.7cqw 0;letter-spacing:.07cqw;text-transform:uppercase}
.heading{font:bold 8cqw/1 Georgia;letter-spacing:-.4cqw;margin:4cqw 0 1.2cqw}
.subline{font-weight:bold;text-transform:uppercase;font-size:3cqw}
.order,.message{font:italic 4.6cqw Georgia;color:#335778;margin:4cqw 0 2cqw}
.message{font-size:7cqw;margin:10cqw 0}
.stamp6{width:max-content;color:#993f34;border:1cqw double;text-transform:uppercase;letter-spacing:.3cqw;font:bold 6cqw Arial;padding:.6cqw 2cqw;margin:4cqw 1cqw 3cqw auto;transform:rotate(-9deg)}
.motion{display:flex;align-items:center;gap:3cqw;border-top:.2cqw solid #655e4e88;padding:2cqw 0;font:bold 4.7cqw Georgia}
.motion b{display:grid;place-items:center;width:7cqw;height:7cqw;color:#913e35;border:.4cqw solid;font:700 5cqw Arial}
.ready b{color:#fff9e9;background:#235950;border-color:#235950}
.motion small{display:block;font:3.3cqw Arial;color:#893a30;margin-top:.4cqw}
.ready small{color:#235950}
.prep{background:#19343f;color:#fff6db;padding:2cqw}
.foot{padding-top:2cqw;font:italic 3.6cqw Georgia}
.placards{padding:0;background:#233441;color:#f5ecd6;overflow:hidden}
.placards .strip{padding:1.5cqw 4cqw;border:none}
.placards .strip b{font:bold 4.4cqw Georgia;letter-spacing:-.15cqw;text-transform:none}
.boards{display:flex;gap:4cqw;justify-content:center;padding:5cqw 0 6cqw;overflow:hidden;background:repeating-linear-gradient(127deg,#1527370c 0 .4cqw,transparent .4cqw .8cqw),linear-gradient(170deg,#b4c1bf,#647477)}
.board{width:41cqw;position:relative;background:#862f2b;color:#fff1d4;text-align:center;box-shadow:1cqw 1cqw 2cqw #1117;transform:rotate(-5deg);padding:1.6cqw 1.6cqw 2cqw;border:.6cqw solid #ebd6a7}
.board:before{content:'';position:absolute;top:100%;left:46%;background:linear-gradient(90deg,#795238,#c79d6d,#765037);width:4cqw;height:15cqw}
.board:after{content:'';position:absolute;inset:1cqw;border:.16cqw solid #fff5df77;background:repeating-linear-gradient(0deg,#2b15120d 0 .2cqw,transparent .2cqw .5cqw)}
.board strong,.board em{display:block;font:900 8.2cqw/1 Arial;letter-spacing:-.4cqw}
.board em{font:900 3.38cqw/1.5 Arial;letter-spacing:0}
.board+.board{transform:rotate(4deg);background:#10504d}
.board+.board strong{font-size:5.6cqw}
.board+.board em{font:bold 6.4cqw/1.2 Georgia;letter-spacing:-.35cqw}
.campaignFace{height:32cqw;background-size:400% auto;background-position:left 9%;filter:grayscale(1) sepia(.23) contrast(1.2)}
.caption{font:italic 3.3cqw Georgia;padding:1.6cqw 4cqw}
</style>
