// Exercise actual Vue component click handlers without a browser. The host
// substitutes an in-memory tree and save store. It does not measure layout.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {createRequire} from 'node:module'
import {build} from 'esbuild'
import {parse,compileScript} from 'vue/compiler-sfc'
import {createRenderer,nextTick} from 'vue'
import {script,newRun} from '../src/story.ts'
import {endings} from '../src/sunday.ts'
const {outputFiles}=await build({
 entryPoints:['src/App.vue'],write:false,bundle:true,platform:'node',format:'cjs',external:['vue'],
 plugins:[{name:'test-components',setup(ctx){
  ctx.onLoad({filter:/\.vue$/},async({path})=>{
   const {descriptor}=parse(await readFile(path,'utf8'),{filename:path})
   return {contents:compileScript(descriptor,{id:path,inlineTemplate:true,templateOptions:{compilerOptions:{hoistStatic:false}}}).content}
  })
  ctx.onLoad({filter:/\.(svg|png)$/},()=>({contents:'export default ""'}))
  ctx.onLoad({filter:/\/store\.ts$/},()=>({contents:`
   export const valid=s=>!!s, read=async k=>globalThis.saves.get(k)
   export const write=async(k,v)=>globalThis.saves.set(k,JSON.parse(JSON.stringify(v)))`}))
 }}]
})
const mod={exports:{}}
new Function('module','require',outputFiles[0].text)(mod,createRequire(import.meta.url))
const App=mod.exports.default
globalThis.window={addEventListener(){},scrollTo(){}}
globalThis.document={hidden:false,addEventListener(){},querySelector(){}}
globalThis.matchMedia=()=>({matches:false})
function node(tag,text=''){
 return {tag,text,props:{},kids:[],showModal(){this.open=true},close(){this.open=false},querySelector(){},scrollTo(){}}
}
function remove(child){
 const parent=child.parent
 if(parent)parent.kids.splice(parent.kids.indexOf(child),1)
 child.parent=null
}
function insert(child,parent,anchor){
 remove(child)
 child.parent=parent
 parent.kids.splice(anchor?parent.kids.indexOf(anchor):parent.kids.length,0,child)
}
const renderer=createRenderer({
 createElement:tag=>node(tag),createText:t=>node('#',t),createComment:()=>node('!'),remove,insert,
 parentNode:n=>n.parent,nextSibling:n=>n.parent.kids[n.parent.kids.indexOf(n)+1],
 setText:(n,t)=>n.text=t,setElementText(n,t){n.text=t;n.kids=[]},
 patchProp(n,key,_,value){n.props[key]=value},
 insertStaticContent(t,parent,anchor){const n=node('#',t);insert(n,parent,anchor);return [n,n]}
})
const all=n=>[n,...n.kids.flatMap(all)]
const text=n=>all(n).map(el=>el.text).join('').trim()
const find=(n,cls)=>all(n).find(el=>el.props.class?.split(' ').includes(cls))
async function click(el){
 assert(el?.props.onClick,'Missing button')
 assert(!el.props.disabled)
 await el.props.onClick({stopPropagation(){}})
 await nextTick()
}
const button=(root,match)=>all(root).find(el=>el.tag==='button'&&match.test(text(el)))
async function run(vi,motion,breach){
 const s=newRun(vi),prefix=vi?'V':'D'
 globalThis.saves=new Map([['slot0',s]])
 const app=renderer.createApp(App),root=node('root')
 app.mount(root)
 await new Promise(resolve=>setImmediate(resolve))
 await click(button(root,/^Continue/))
 const picks={'3.ACCESS':breach?'Broken':'Refused','4.VISIT':breach?'Shop':'Hall',
  '5.VISIT':breach?'College':'Signatures','5.MINUTES':'E3','6.VISIT':breach?'Gathering':'Register',
  '7.WITNESS':breach?'Oliver':vi?'Treasurer':'Totals','7.MOTION':motion}
 let sawVerdict=false,sawAppointment=false
 for(let i=0;i<700;i++){
  const save=saves.get('slot0'),beat=script(save)[save.at]
  const reading=find(root,'reading')
  assert(reading)
  if(beat.who==='End of Sunday'){
   assert(sawVerdict)
   assert.equal(sawAppointment,breach)
   assert.equal(saves.get('completion7').latest,motion)
   await click(button(reading,/The Minutes/))
   assert(text(find(root,'minutes7')).includes(endings[motion].decision))
   app.unmount()
   return
  }
  if(beat.text===endings[motion].decision)sawVerdict=true
  if(beat.options){
   const key=beat.key.replace(new RegExp('^'+prefix+'(?=\\d\\.)'),'')
   if(key==='5.MINUTES'&&breach)sawAppointment=true
   if(key==='7.MOTION'&&!save.choices.compare){
    assert(!beat.options.some(([id])=>id==='C'))
    await click(button(reading,/Compare E2 and E3/))
    const cross=find(root,'cross')
    assert(!button(cross,/Attach both pages/))
    for(const pattern of [/Preferred bidder/,/Project adviserR/,/Declarant/,/Client/])await click(button(cross,pattern))
    await click(button(cross,/Check links/))
    await click(button(cross,/tender was rigged/))
    assert(!button(cross,/Attach both pages/))
    await click(button(cross,/preferred bidder paid/))
    await click(button(cross,/Attach both pages/))
    await click(find(root,'close'))
    continue
   }
   const index=picks[key]?beat.options.findIndex(o=>o[0]===picks[key]):0
   assert(index>=0,key)
   await click(all(find(reading,'options')).filter(el=>el.tag==='button')[index])
   if(key==='7.MOTION'){
    const dialog=all(root).find(el=>el.tag==='dialog')
    assert(!/was carried|was deferred/.test(text(dialog)))
    await click(button(dialog,/^Confirm$/))
   }
  }else if(find(reading,'end'))await click(find(find(reading,'end'),'primary'))
  else await click(find(reading,'next'))
 }
 throw Error('Week stalled')
}
for(const vi of [true,false])for(const breach of [false,true])for(const motion of ['A','B','C']){
 await run(vi,motion,breach)
 console.log(vi?'Violet':'Student',breach?'early':'kept',motion,'passed')
}
