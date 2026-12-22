import type {Beat,Exhibit,Run} from './story.ts'
import {chats,replies,tuesdayState} from './tuesday.ts'

export const moderation=['Take them down for now.','Keep the picture with its full caption.','Who decided that?','Skip']
const corrections={
 Pinned:'I said it looked settled. I was wrong. Thirty-six was a costing example. Nobody’s approved that number.',
 Direct:'It’s a preliminary layout. Please take your copy down.',
 Deferred:'I’ll put all three plans on the table on Friday.'
}

export function wednesdayState(s:Run){
 const c=s.choices,prior=tuesdayState(s),vi=s.violet
 const action=c[vi?'V3.IMAGE':'D3.IMAGE']
 const response=vi?action:!action?undefined:action==='Private'?'Pinned':action==='Public'?'Direct':'Deferred'
 const filed=c[vi?'V3.FILE':'review3']==='Filed'
 const access=prior.pledge?c[vi?'V3.ACCESS':'D3.ACCESS']:undefined
 return {
  action,response,filed,alarm:c.caption3==='Alarm',bus:vi||c['D1.VISIT']==='Shelter',
  broken:access==='Broken',early:access==='Broken',refused:access==='Refused',
  live:prior.pledge&&access!=='Broken',post:Number(c.echo3??-1),
  violetTrust:prior.violetTrust+Number(action==='Private'),
  margaretTrust:Number(c['D1.REP']==='Chairs')+Number(filed&&!vi),
  contrarianism:action==='Reject'?2:1,
  topics:[c.chat,c.chat2,c.chat3].filter(t=>t&&t!=='Pass')
 }
}

export function wednesday(s:Run,lines:Beat[],pause:object,priorConcern:number){
 const vi=s.violet,c=s.choices,state=wednesdayState(s)
 let time='08.11',place=vi?'Greyford Quay':'Bedroom',art=vi?'street':'room'
 function move(t:string,p:string,a:string){time=t;place=p;art=a}
 function say(who:string,text:string,exhibit?:Exhibit){
   lines.push({day:3,who,text,time,place,art,exhibit})
 }
 function ask(key:string,text:string,options:[string,string][],who='Your choice'){
   const decision=options.find(([id])=>c[key]===id)?.[1]
   lines.push({day:3,key,time,place,art,who,text,options,decision})
   if(!decision)throw pause
 }
 const n=(text:string,id?:Exhibit)=>say(vi?'Violet · private':'Notebook',text,id)
 const m=(text:string)=>say('Margaret',text)
 const v=(text:string)=>say('Violet',text)
 const student=(text:string)=>say(vi?'Student':s.name,text)
 if(vi){
   n('Eight minutes. The treasurer has left a full photocopy at the shop. It goes translucent against the shelter glass.')
   n('I turn the plan towards the light. The date sits under my nail. Project Harbour. Six months ago. “Preliminary layout for costing.” I read the line below the beds twice.','full')
 }else n(state.bus?'I check the bus app again. Eight minutes. Exactly what it said on Monday. A council notice slides over the timetable.':'The bus app says eight minutes. A council notice slides over the timetable.')
 say('Council · Public statement','The image circulating online is out of date. No 36-bed facility has been approved at the Crown & Anchor.')
 if(vi){
   n('The statement ends there.')
   say('Student · Chatter','Is that the drawing they’re using on Friday?')
   ask('V3.CHECK','Where do I check?', [['Desk','Go to the town hall for the current plan.'],['Table','Meet the student at the Crown.']])
 }else{
   say('Oliver · Chatter','Can I put “council rules it out”?')
   student('Give me till four.')
   ask('D3.VISIT','Find the missing edge.',[['Desk','Check the corrections file at the town hall.'],['Table','Meet Violet at the Crown.']])
 }
 if(c[vi?'V3.CHECK':'D3.VISIT']==='Desk'){
   move('14.00','Town hall','hall')
   if(vi){
     say('Clerk','We’re consulting on Greyford Connect. That’s the one on the board.','b')
     v('And Project Harbour?')
     say('Clerk','You’d need to ask about that in writing.')
     n('I send the student the public link and the title block. I cover the sender’s details.','full')
   }else{
     n('A redacted title block beside Greyford Connect. The clerk lends me a transparent ruler.','b')
     say('Clerk','It was a free gift with the filing cabinets. They went digital in June.')
     n('The tear matches. Project Harbour, six months ago. “Preliminary layout for costing.” Thirty-six bed spaces illustrated. No authority to proceed.','full')
   }
 }else{
   move('14.00','The Crown & Anchor','pub')
   v('Read that bit under my thumb.')
   student('No authority to proceed.')
   v('I got as far as thirty-six.')
   n(vi?'I turn the dated corner towards the student. The other messages stay in my pocket.':'She unfolds the return. The same tear. Project Harbour. Six months ago, a preliminary layout for costing.','full')
 }
 time='15.00'
 if(vi){
   ask('V3.IMAGE','What happens to my post?',[
    ['Pinned','Pin a correction. “'+corrections.Pinned+'”'],
    ['Direct','Take it down and message everyone. “'+corrections.Direct+'”'],
    ['Deferred','Leave it up. “'+corrections.Deferred+'”']])
 }else{
   ask('D3.IMAGE','What goes back into circulation?',[
    ['Private','Privately · Your reply says settled. The drawing says for costing. Will you put the rest up?'],
    ['Public','Publicly · Here’s the missing margin. There’s no approval for thirty-six beds.'],
    ['Amplify','I’ve seen the clip. That explains the lot.'],
    ['Reject','I was on the fence till the council denied it. Now I reckon it’s true.'],
    ['Wait','I’ll ask what they’re actually pricing.']])
 }
 if(state.response==='Pinned'){
   say('Echo · Pinned correction',corrections.Pinned,'full')
   if(vi)n('Forty-three shares on the picture. Two on the correction. One of those is Dad.')
   else say('Violet · Chatter','There. It’s got one like. Was that you?')
 }else if(state.response==='Direct'){
   say('Echo · Post removed','The original has been removed. A screenshot is still circulating.')
   if(vi)n('At the ninth message I get a reply. “Can I leave the question up?”')
   else say('Violet · Chatter','I’ve taken it down. I’m writing to everyone who shared it.')
 }else{
   if(vi){
     say('Yusuf · Chatter','The picture’s doing the rounds today, Vi.')
     n('I turn my phone over. It buzzes its way to the edge of the desk.')
   }else if(state.action==='Amplify')n('A neighbour forwards the crop with my initials on it.')
   else if(state.action==='Wait')n('Oliver leaves a blank line in his announcement.')
   else say('Oliver · Chatter','What am I meant to put in the announcement, then?')
   say('Violet · Chatter',corrections.Deferred)
 }
 if(!vi)ask('caption3','A note for yourself?',[['Alarm','I thought she was dangerous.'],['Pass','Leave the page blank.']],'Private diary')
 move(vi?'16.40':'16.10','Margaret’s office','recordsRoom')
 say('CIVIC · Review',vi?'Commissioned a redevelopment proposal.':'Originator of drawing.')
 if(vi){
   m('It says here you commissioned a redevelopment proposal.')
   v('I haven’t got the deposit for a locker.')
   m('I’ve been asked to flag misleading information about the other use.')
   v('Have they told you what the other use is?')
   m('No, dear. That information is restricted.')
   n('She draws a neat line through “commissioned” on her own copy.')
   m('I can attach your version. Whoever reads it will get to it after the first six pages.')
   ask('V3.FILE','A correction to my own record?', [['Filed','Please put “circulated an earlier drawing”.'],['Unfiled','Can I take the form away?']],'CIVIC')
 }else{
   if(priorConcern+1>=2){
     m('Is the account with your name on it yours?')
     student('Which one?')
     m('That’s what I’m trying to establish.')
   }
   n('On the screen my name appears under “Originator of drawing”.')
   student('I can’t draw a bath.')
   m('When did you first see the picture?')
   student('Tuesday evening.')
   m('Good. I can put that in a box.')
   ask('review3','Attach a correction to the original entry?', [['Filed','File “I first saw the crop on Tuesday evening.”'],['Unfiled','Keep my copy.']],'CIVIC')
 }
 if(state.filed)m(s.deadlines?'Take this index slip to Interests. You’ll need the adviser’s name from the schedule. One desk per morning, I’m afraid.':vi?'There. Look up the adviser’s surname under Interests tomorrow. The index is public.':'Look under Interests tomorrow. Use the adviser’s surname on this index slip. Please quote the register if you find anything.')
 else m(vi?'Of course. I’ll put “further reading requested”.':'The public desk opens again on Saturday.')
 if(state.live||state.broken){
   move('17.00','College corridor','corridor')
   say('Clerk · Chatter',vi?'Give me the sender’s name and I can match the correspondence tonight. You’d have the annex before breakfast.':'I can check your figures against the originals tonight if you give me the name. I’d send the service schedule back with them.')
   ask(vi?'V3.ACCESS':'D3.ACCESS',s.deadlines?'You promised to protect the source. The public queue takes Thursday morning. The register opens again on Saturday.':'You promised to protect the source.',[
    ['Refused',vi?'I’ll take my place in the queue.':'Just the public copy, whenever it’s ready.'],
    ['Broken','Send the name privately to the clerk.']],'Chatter')
   if(state.broken){
     say('Clerk · Chatter','Thank you. I’ll send the schedule in the morning.')
     say(vi?'Treasurer · Chatter':'Source · Chatter',vi?'They’ve just rung my sister, Vi.':'Somebody’s rung about my shifts. I thought we were clear.')
   }else if(vi){
     time='17.02';n('I receive a ticket.')
     time='17.03';n('I receive a questionnaire about the ticket.')
   }else n('The reply says I’ve moved up the queue from 17 to 17.')
 }
 move('21.10','Bedroom','room')
 if(vi)n(state.response==='Deferred'?'I count the people who’ve shared the picture since I found out. I stop at fifty-two. Enough to fill the bus, if it ever comes.':'Dad’s put a tick beside my correction. He used to do that on my sums, even the ones where the answer was wrong and the working was right.')
 else{
   if(state.action==='Amplify')n('I’ve only seen part one, but I’m fairly confident I could chair this.')
   else if(state.action==='Reject')n('I was inclined to believe it until I saw the letterhead.')
   ask('chat3','A message to Violet before bed?',chats.filter(([id])=>id==='Pass'||![c.chat,c.chat2].includes(id)),'Chatter')
   if(c.chat3!=='Pass')say('Violet · Chatter',replies[c.chat3])
   if(state.topics.length===3){
     say('Save game · ♥','Violet · Affection 60%')
     ask('invitation','An evening free of paperwork?', [['Invite','Invite Violet to dinner.'],['Decline','Get on with the paperwork.']],'♥')
     if(c.invitation==='Invite'){
       say('CIVIC · Association risk 60%','An unsupervised conversation has been proposed. Please allow five working days for spontaneity.')
       say('Violet · Chatter','It’s a cup of tea. How many people have you invited?')
       say('I Can Fix Her','Your own appointment has been brought forward.')
     }
   }
   if(state.post<0)ask('echo3','Remove disputed drawings until verified.',moderation.map((t,i)=>[String(i),t]),'Echo · Combat Misinformation')
 }
 say('End of Wednesday','A Matter of Concern')
}
