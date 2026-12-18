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
export async function write(key:string,value:any){
 const snapshot=JSON.parse(JSON.stringify(value))
 const ref=await db
 return new Promise<void>((resolve,reject)=>{
 const transaction=ref.transaction('game','readwrite')
 const store=transaction.objectStore('game')
 if(snapshot===null)store.delete(key)
 else store.put(snapshot,key)
 transaction.oncomplete=()=>resolve()
 transaction.onabort=()=>reject(transaction.error)
 })
}
export function valid(s:Run){
 try{return (!s.coldOpen||!!conversation(s.coldOpen)[s.coldOpen.at]) && s.version===1 && Array.isArray(s.points) && Boolean(script(s)[s.at])}catch{return false}
}
