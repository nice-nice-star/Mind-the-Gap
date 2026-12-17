import {readFileSync,writeFileSync} from 'node:fs'
const load=f=>readFileSync('dist/'+f,'utf8')
let html=load('index.html')
 .replace(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g,(_,file)=>'<style>'+load(file)+'</style>')
 .replace(/<script type="module"[^>]*src="([^"]+)"><\/script>/g,(_,file)=>'<script type="module">'+load(file).replaceAll('</script','<\\/script')+'</script>')
if(!html.includes('data:image/png;base64,'))throw Error('Missing inline art')
writeFileSync('Mind the Gap.html',html)
