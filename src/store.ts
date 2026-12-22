import {conversation} from './hypothetical'
import {script,type Run} from './story'
const db=new Promise<IDBDatabase>((resolve,reject)=>{
 const r=indexedDB.open('greyford-monday',1)
 r.onupgradeneeded=()=>r.result.createObjectStore('game')
 r.onsuccess=()=>resolve(r.result)
 r.onerror=()=>reject(r.error)
})
export async function read(key:string){
 const ref=await db
 return new Promise<any>((resolve,reject)=>{
 const request=ref.transaction('game').objectStore('game').get(key)
 request.onsuccess=()=>resolve(request.result)
 request.onerror=()=>reject(request.error)
 })
}
// Coalesce advances while a transaction is in flight. The last value for
// each slot wins, and related updates in the same turn commit together.
const pending=new Map<string,unknown>()
let writing:Promise<void>|undefined
export function write(key:string,value:any){
 pending.set(key,JSON.parse(JSON.stringify(value)))
 return writing??=flush()
}
async function flush(){
 try{
  const ref=await db
  while(pending.size){
   await new Promise<void>((resolve,reject)=>{
    const transaction=ref.transaction('game','readwrite')
    const store=transaction.objectStore('game')
    for(const [key,snapshot] of pending){
     if(snapshot===null)store.delete(key)
     else store.put(snapshot,key)
    }
    pending.clear()
    transaction.oncomplete=()=>resolve()
    transaction.onabort=()=>reject(transaction.error)
   })
  }
 }finally{writing=undefined}
}
export function valid(s:Run){
 try{return (!s.coldOpen||!!conversation(s.coldOpen)[s.coldOpen.at]) && s.version===1 && Array.isArray(s.points) && Boolean(script(s)[s.at])}catch{return false}
}
