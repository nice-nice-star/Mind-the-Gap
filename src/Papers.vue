<script setup>
import {projects} from './projects'
import quay from '../art/north-quay.svg?inline'
defineProps({id:String})
const dates=['14 Oct','21 Oct','28 Oct','04 Nov','11 Nov','18 Nov','25 Nov','02 Dec','09 Dec','16 Dec','23 Dec','30 Dec']
</script>
<template>
<svg :viewBox="id==='full'?'0 0 600 584':'0 0 600 424'"  role="img" :aria-label="id==='full'?projects.full.name+' with unfolded costing margin':id==='crop'?'A torn scan with thirty-six bed symbols':id==='notice'?'Proposed loading hours':'Twelve Thursday bookings with contact details covered'">
 <template v-if="id==='crop'||id==='full'">
  <path fill="#ddd9c9" d="M0 0H600V200l-14 4 14 7V424H0Z"/>
  <g stroke="#35454a" fill="none" transform="rotate(-.6 300 212)">
   <path stroke-width="7" d="M-5 12H513V411H-5M25 12V411M513 117H600M513 308H600"/>
   <g v-for="i in 3" :transform="'translate('+(26+(i-1)*162)+' 14)'">
    <g v-for="j in 2" :transform="'translate(0 '+((j-1)*236)+')'">
     <path stroke-width="4" :d="j===1?'M0 0V157H55M87 157H162V0':'M0 159V0H55M87 0H162V159'"/>
     <path :d="j===1?'M55 157v-32a32 32 0 0 1 32 32':'M55 0v32A32 32 0 0 0 87 0'"/>
     <g v-for="k in 6" class="bed" :transform="'translate('+(k>3?94:6)+' '+(11+((k-1)%3)*51)+')'">
      <rect width="61" height="34" stroke-width="1.8"/><rect x="4" y="4" width="10" height="26" rx="3"/><path d="M18 0V34M18 10L30 0"/>
     </g>
    </g>
   </g>
   <path stroke-width="3" d="M516 122h74v182h-74M513 180v65M553 123v120"/>
   <path v-for="i in 12" :d="'M516 '+(121+i*10)+'h74'"/>
   <path d="M532 140v130h39V140l-6 9m6-9 6 9" stroke-width="2"/>
   <path d="M0 210L600 214" stroke="#afa88e" stroke-width="5" opacity=".55"/>
  </g>
  <path d="M595 0L590 424" stroke="#988d77" stroke-width="5" opacity=".6"/>
  <g v-if="id==='full'" font-family="monospace">
   <path fill="#eee9da" d="M0 424H600V584H0Z"/>
   <path stroke="#796b59" stroke-dasharray="5 4" d="M0 424H600"/>
   <rect x="12" y="436" width="576" height="137" fill="none" stroke="#35454a" stroke-width="2"/>
   <image :href="quay" x="24" y="444" width="39" height="39"/>
   <text x="75" y="455" font-size="13" letter-spacing="1.6">NORTH QUAY PARTNERSHIPS</text>
   <text x="74" y="480" font-size="23" font-weight="bold">{{projects.full.name}}</text>
   <path stroke="#35454a" d="M405 436v54M12 490h576"/>
   <text x="420" y="458" font-size="20" font-weight="bold">{{projects.full.ref}}</text>
   <text x="420" y="479" font-size="14">SIX MONTHS AGO</text>
   <text x="25" y="510" font-size="17" font-weight="bold">{{projects.full.title}}</text>
   <text x="25" y="528" font-size="14">Commercially sensitive · Preliminary layout for costing</text>
   <text x="25" y="546" font-size="14">36 bed spaces illustrated · Capacity subject to survey</text>
   <text x="25" y="566" fill="#81362f" font-size="17" font-weight="bold">NO AUTHORITY TO PROCEED</text>
  </g>
 </template>
 <template v-else-if="id==='diary'">
  <rect width="600" height="424" fill="#eae0c6"/>
  <rect width="18" height="424" fill="#2e475a"/>
  <text x="40" y="42" font-size="27">Crown &amp; Anchor · Upstairs bookings</text>
  <g v-for="(d,i) in dates" :transform="'translate(40 '+(80+i*29)+')'">
   <path d="M0 7h540" stroke="#83969a"/>
   <text font-style="italic" font-size="19">Thu {{d}}　 12.00　 Lunch club</text>
   <rect x="337" y="-16" width="194" height="18" fill="#25282a"/>
  </g>
 </template>
 <template v-else>
  <rect width="600" height="424" fill="#f1e7c8"/>
  <path fill="#1a3443" d="M0 0H600V64H0Z"/>
  <g text-anchor="middle" font-family="Arial" font-size="22">
   <text x="300" y="40" fill="white" letter-spacing="3">GREYFORD · HIGHWAYS</text>
   <text x="300" y="124" fill="#883a30" font-weight="bold">PROPOSED LOADING RESTRICTION</text>
   <text x="300" y="175">High Street　 /　 Goods vehicles only</text>
   <text x="300" y="264" font-size="68" font-weight="bold">07.00 – 08.00</text>
   <path d="M52 305H548" stroke="#172938"/>
   <text x="300" y="363">Apply to the public desk for exemptions</text>
  </g>
 </template>
</svg>
</template>
<style scoped>svg{display:block;width:100%;height:auto;fill:#203449}</style>
