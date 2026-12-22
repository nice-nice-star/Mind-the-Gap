import type {Beat,Run} from './story.ts'

export const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']

// Only mutable week state belongs in a checkpoint. The character and script
// version stay with the parent save, so checkpoints never contain each other.
export type Point=Pick<Run,'at'|'choices'|'post'|'silenceLeft'> & {
 day:number, action?:string, time:string
}
export function checkpoint(s:Run,b:Beat,action?:string){
 const points=s.pointsInTime??=[]
 points.push({at:s.at,choices:{...s.choices},post:s.post,silenceLeft:s.silenceLeft,
  day:b.day??1,time:b.time,action})
}

export function rewind(s:Run,index:number):Run{
 const points=s.pointsInTime!
 const {at,choices,post,silenceLeft,action}=points[index]
 // Keep the chapter marker, but replace the old decision when choosing again.
 return {...s,at,choices:{...choices},post,silenceLeft,coldOpen:undefined,
  pointsInTime:points.slice(0,index+(action?0:1))}
}

// Beat indices move when an Echo prompt disappears or a branch changes.
export function readKey(s:Run,b:Beat){
 return JSON.stringify([s.violet,b.day,b.time,b.place,b.who,b.text,b.exhibit,b.panel,b.seconds,b.projection])
}

// Older saves contain the final answers but no timestamps for optional actions.
// Restore Echo at the day boundary and attachments only at the hearing, when
// they can affect the motion. Never change the actual loaded position.
export function recoverPoints(s:Run,history:Beat[]){
 if(s.pointsInTime)return
 const cursor:Run={...s,choices:{},post:-1,silenceLeft:17,pointsInTime:[]}
 let day=0
 for(const [i,b] of history.entries()){
  cursor.at=i
  if((b.day??1)!==day){
   if(day===1)cursor.post=s.post
   else if(day&&s.choices['echo'+day]!=null)cursor.choices['echo'+day]=s.choices['echo'+day]
   day=b.day??1
   if(day>1)cursor.choices.chapter=days[day-1]
   checkpoint(cursor,b)
  }
  if(!b.key||!b.decision||i>=s.at)continue
  if(b.key.endsWith('7.MOTION')){
   for(const key of ['compare','civic4'])if(s.choices[key])cursor.choices[key]=s.choices[key]
  }
  checkpoint(cursor,b,b.decision)
  cursor.choices[b.key]=s.choices[b.key]
 }
 s.pointsInTime=cursor.pointsInTime
}
