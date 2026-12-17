<script setup>
defineProps({name:String})
const paths={
 play:'M7 4l12 8-12 8z',arrow:'M3 12h17m-7-7 7 7-7 7',back:'M21 12H4m7 7-7-7 7-7',
 load:'M3 18V5h6l2 3h10v3M3 19l3-8h16l-3 8z',save:'M4 3h13l4 4v14H4zM8 3v6h8V3M8 21v-8h9v8',
 settings:'M3 6h5m4 0h9M3 18h9m4 0h5M3 12h12m4 0h2M8 4h4v4H8zm7 6h4v4h-4zm-3 6h4v4h-4z',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 close:'M5 5l14 14M5 19 19 5',menu:'M3 6h18M3 12h18M3 18h18',
 file:'M5 3h10l4 4v14H5zM9 10h6m-6 4h6m-6 4h4',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 6v6l4 2',
 volume:'M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q7 7 0 14',mute:'M3 9h4l5-4v14l-5-4H3zM16 9l6 6m-6 0 6-6',
 trash:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15m-7 4v7m3-7v7',
 chat:'M3 4h18v13H9l-6 4zM7 9h10m-10 4h7'}
</script>
<template><svg v-if="name==='swallow'" viewBox="0 0 100 60" fill="currentColor" aria-hidden="true"><path d="M1 27l10-2Q16 18 27 23Q39 13 77 1L54 21l-11 5 17 2 36-12-22 15 24 9-36-5-17 2q8 6 15 22L24 35Q15 33 11 28Z"/><circle cx="17" cy="25" r="1.4" fill="#122334"/></svg>
<svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="paths[name]"/></svg></template>
