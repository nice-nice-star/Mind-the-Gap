import type {Beat,Exhibit,Run} from './story.ts'
import {eveningChat,tuesdayState} from './tuesday.ts'
import {wednesdayState} from './wednesday.ts'
import {thursdayState} from './thursday.ts'
import {fridayState} from './friday.ts'

export const freedom=['A minute each.','Give the time to people with evidence.','Who decided that?','Skip']
export const microphone='Give every group a minute at the microphone.'
export const instruction='Bring an original if you wish to have it returned.'

export function saturdayState(s:Run){
 const vi=s.violet,c=s.choices,k=vi?'V6.':'D6.'
 const tue=tuesdayState(s),wed=wednesdayState(s),thu=thursdayState(s),fri=fridayState(s)
 const visit=c[k+'VISIT'],gathering=visit==='Gathering',job=c[k+'PLEDGE']
 const petition=fri.signatures||gathering
 const signatures=petition||!s.deadlines&&job==='Signatures',room=fri.room||!s.deadlines&&job==='Room',archive=tue.archive||job==='Archive'
 const bookings=tue.visit==='Pub'||(s.deadlines?fri.visit==='College':!!fri.visit)
 const declaration=fri.declaration||visit==='Register',schedule=fri.schedule
 const compared=schedule&&declaration&&c.compare==='Attached'
 const press=fri.live?c[k+'PRESS']:undefined,broken=fri.broken||press==='Broken'
 const kept=wed.refused&&fri.slot==='Refused'&&press==='Kept'
 const initials=s.name.trim().split(/\s+/).map(word=>Array.from(word)[0]).slice(0,3).join('').toUpperCase()
 const clipping=wed.action==='Public'?'The clipping includes the missing margin you posted.':
  wed.action==='Amplify'?'The forwarded crop still bears your initials, '+initials+'.':''
 const correction=wed.response==='Deferred'?'A marshal copies Friday’s correction from the minutes.':'The correction is taped to the back of one placard.'
 const order=vi?(fri.first?'Violet before the other delegations':'Other delegations before Violet'):
  (fri.first?'You speak first, then Violet':'Violet speaks first, then you')
 const missing=[!schedule&&'E2 · Schedule',!declaration&&'E3 · Register'].filter(Boolean)
 const motions=[
  {title:'Build Greyford Connect',ready:true,note:'Draft recommendation · No evidence required'},
  {title:'Keep the Crown',ready:bookings&&signatures,note:!bookings?(signatures?'Missing booking dates (E1)':'Missing booking dates (E1) and signatures'):!signatures?'Missing petition signatures':'Booking dates and petition secured'},
  {title:'Pause the award for scrutiny',ready:compared,note:missing.length?'Missing '+missing.join(' and '):compared?'Schedule and declaration attached':'Compare E2 and E3, then attach both pages'}
 ]
 return {visit,gathering,job,meals:job==='Meals',petition,signatures,room,archive,bookings,declaration,schedule,compared,
  press,broken,kept,fullQuote:press==='Broken',first:fri.first,rehearsed:job==='Rehearsed',
  testimony:vi?undefined:kept?'Anonymous totals':'Public rounded figures only',
  violetTrust:Math.min(2,thu.violetTrust+Number(!vi&&job==='Archive')),
  curiosity:Math.min(3,fri.curiosity+Number(compared&&!fri.compared)),
  clipping,correction,order,motions,post:Number(c.echo6??-1)}
}

export function saturday(s:Run,lines:Beat[],pause:object){
 const vi=s.violet,c=s.choices,k=vi?'V6.':'D6.',state=saturdayState(s)
 const tue=tuesdayState(s),wed=wednesdayState(s),fri=fridayState(s)
 let time='10.16',place='Bedroom',art='room'
 function say(who:string,text:string,exhibit?:Exhibit){lines.push({day:6,time,place,art,who,text,exhibit})}
 function ask(key:string,text:string,options:[string,string][],who='Your choice'){
  const decision=options.find(([id])=>id===c[key])?.[1]
  lines.push({day:6,time,place,art,key,who,text,options,decision})
  if(!decision)throw pause
 }
 const n=(text:string,id?:Exhibit)=>say(vi?'Violet · private':'Notebook',text,id)
 const v=(text:string)=>say('Violet',text)
 if(vi){
  const dad=(text:string)=>say('Dad · Telephone',text)
  n('The tin of recordings has left a rusty circle on the desk. Dad rings while I’m working at it with the cuff of my jumper.')
  dad('Have you still got that little bird?')
  v('It’s been in my pocket all week.')
  dad('Then it’s been further than I have.')
  n('I ask about the chair by the door. He takes so long I think I’ve lost him.','back')
  dad('Graham asked for that. Somewhere to put the shopping while he got his breath back. I told you it was for him to sit down, didn’t I?')
  v('That’s what I told everybody.')
  dad('Well. There were two of us wrong, then.')
 }else{
  say('Clerk · Chatter',instruction,'summons')
  n('You put the message in Files and immediately wonder whether that makes it a copy.')
 }
 if(s.deadlines)say('Oliver · Chatter',(fri.signatures?'The petition’s in. ':'The petition shuts at four. ')+(state.schedule?'':'Too late for E2 now. ')+(fri.declaration?'You have the register page.':'The register shuts at four. I can’t collect for you.'))
 ask(k+'VISIT',s.deadlines?'Two desks, one last afternoon. No late signatures or copies.':vi?'A public afternoon':'Two things at two o’clock',[
  ['Gathering',s.deadlines?(fri.signatures?'Check the petition count outside the Crown.':'Collect the final petition signatures.'):vi?'Join the gathering outside the Crown.':'Go to the gathering outside the Crown.'],
  ['Register',s.deadlines?(fri.declaration?'Check the stamped copy against the register.':'Collect entry 041 at the town hall (E3).'):vi?'Read the register at the town hall.':'Go to the public register.']])
 time='14.00'
 const live=state.gathering
 if(live){
  place='Outside the Crown';art='street'
  if(fri.signatures)n(vi?'I check the count and strike out a duplicate.':'You cross out a duplicate. A man with a megaphone makes you spell “duplicate”.')
  else n(vi?'The last sheet of the petition fills up on the bonnet of a blue car.':'You collect the last signatures. A man with a megaphone makes you spell “duplicate”.')
  if(vi)n('The man with the megaphone hands it to me. I use it to ask whoever owns the blue car to let the bus through.')
 }else{
  place='Public register';art='hall'
  n(vi?'The desk closes at four. The clock above it has been stopped at four since Easter.':'The clerk finds the declaration under “Other”.')
  say('Clerk',s.deadlines?'Entry 041. The clerk stamps the register page and hands it across.':wed.filed?'Entry 041. I’ve marked the page for the hearing. The fee is recorded here.':'Entry 041. R. Fenwick declared a fee from North Quay Partnerships a fortnight before the pack went out.','declaration')
  n(vi?'My phone starts playing a clip from the Gazette. Thirty seconds.':'The Gazette clip starts on your phone while the clerk puts the volume away.')
 }
 say(live?'Outside the Crown':'Gazette · 00:00 / 00:30',vi?'Two placards. “36 BEDS · SIGNED AND SEALED”. “ROOM FOR EVERYONE”. Both of them have my face on.':'“36 BEDS · SIGNED AND SEALED”. “ROOM FOR EVERYONE”. Both campaigns have used the same photograph of Violet.','placards')
 const scene=(who:string,text:string)=>say(live?who:who+' · Gazette clip',text)
 scene('Reporter','Yusuf, could you give us the immigrant community’s reaction?')
 scene('Yusuf','I can give you the reaction of the shop on the corner. We lent both lots the same stapler. We’d like it back.')
 scene('Violet','Excuse me. Where did you get that picture?')
 scene('Campaigner','It’s public. You put it on your profile.')
 scene('Violet','I put it on my bus pass as well. That doesn’t make me a bus.')
 n(state.correction+' Neither side asks '+(vi?'me':'Violet')+' to speak.')
 if(vi)n('I recognise my photograph. It was taken on a good day. I wish I could remember which one.')
 else{
  if(state.clipping)n(state.clipping,'placards')
  const violet=(text:string)=>say(live?'Violet':'Violet · Chatter',text)
  violet('If you find out who I’m voting for, let me know.')
  say(s.name,'I’ll ask the other placard.')
  ask('minute6','Would you give both of them a minute?',[
   ['Both','Yes. I’d like to hear either of them explain the picture.'],
   ['Violet','I’d give you the minute. It’s your face.'],
   ['Wait','Ask me when I’ve heard them.'],['Pass','Leave it there.']],live?'Violet':'Violet · Chatter')
  if(c.minute6==='Both')violet('I’ll lend them the back of it.')
  if(c.minute6==='Violet')violet('I’d spend it getting the staples out.')
  if(c.minute6==='Wait')violet('That’s going to play havoc with the running order.')
 }
 time='17.15';place='College corridor';art='corridor'
 if(s.deadlines)n(live?'By the time the crowd thins, the register is shut. Oliver is waiting by the college doors.':'The last petition sheet has gone in. Back at college, Oliver is propping the doors open with his bike.')
 say('Oliver','I’ve got a bike, a key and twenty minutes. Give me one job. Think carefully about hills.')
 const tasks:[string,string][]=[]
 if(!s.deadlines&&!state.petition)tasks.push(['Signatures',vi?'Take the petition to the Thursday lot.':'I’ll get the names. Can you bring the sheet?'])
 if(s.deadlines&&fri.room)tasks.push(['Notices','Put directions to Room B on the old entrance.'])
 if(s.deadlines&&!fri.room)tasks.push(['Meals','Take Graham his lunch next Thursday. Room B has gone.'])
 if(!s.deadlines&&!fri.room)tasks.push(['Room',vi?'See if we can still have Room B.':'Ask for Room B before they lock up.'])
 if(!tue.archive)tasks.push(['Archive',vi?'Take the twelve cleared tapes to the library.':'Collect the twelve cleared tapes with Violet.'])
 tasks.push(['Rehearsed',vi?'Put the kettle on. I’ll write it myself.':'Take the night off. I’ll practise with the timer.'])
 ask(k+'PLEDGE',vi?'What can still be done?':'One favour left',tasks)
 if(state.job==='Signatures')n(vi?'Three people sign at the shop counter. The fourth brings a pen and changes her mind. Her line stays empty.':'The last two sign by the shop. Someone lends you a hardback on municipal drainage to lean on.')
 if(state.job==='Notices')n('Oliver takes a roll of tape and a thick black pen. He draws the arrow first.')
 if(state.meals)n('Oliver writes “Graham, noon” on his wrist. One Thursday covered. Eleven still to find.')
 if(state.job==='Room')n(vi?'The caretaker drops the key through the college letterbox. We spend ten minutes getting it back out.':'A picture of a wooden spoon comes back. Then the other side, with the key attached.')
 if(state.job==='Archive')n(vi?'I keep the two with the red dots. Oliver texts a receipt and a picture of his thumb.':'Violet checks off the catalogue numbers herself. The red dots stay with her.')
 if(state.rehearsed)n(vi?'I get the statement down from a minute forty to fifty-eight seconds. There’s room to take a breath.':'You get down to fifty-eight seconds by taking out every “as I say”.')
 time='20.30';place='Bedroom';art='room'
 if(fri.live){
  ask(k+'PRESS',vi?'Tell me privately who gave you the plan. I’ll run your correction in full beside the picture tomorrow.':'Put a name to the figures, just for me, and I’ll run your last line in full. Otherwise it’s a caption. We lose a column on Sundays to the tide tables.',[
   ['Kept',vi?'You can have my name. It was my post.':'People are fond of the tide tables. Keep them.'],
   ['Broken','Send the editor the name on background.']],'Editor · Chatter')
  if(state.kept){
   if(vi){say('Editor · Chatter','I can give you a line under the photo.');v('Make it the one about the number.')}
   else say('Source · Chatter','I saw the proof. Thank you.')
   say('A Matter of Principle','Three offers declined. The promise stands.')
  }else if(vi){
   n('The proof arrives before the treasurer’s message. My correction is there in full.')
   say('Treasurer · Chatter','I’d have said yes if you’d asked me again.')
  }else{
   say('Editor · Chatter','Your last line goes in full.')
   say('Source · Chatter','You could’ve asked.')
  }
 }else if(vi)n(fri.broken?'The paper runs the dated plan without a source credit.':'The credit reads “Thursday Lunch Club, supplied copy”.')
 if(!vi){
  n(state.kept?'The anonymous totals can go in as testimony.':'Only the public sheet goes in. Everything neatly rounded to the nearest hour.')
  if(state.job==='Signatures')n('I’ve learnt more about this street in an hour than I have in a term. Mainly who’s got a dog.')
  eveningChat(6,c,[...wed.topics,c.chat4,c.chat5].filter(t=>t&&t!=='Pass'),ask,say)
  if(state.post<0)ask('echo6',microphone,freedom.map((text,i)=>[String(i),text]),'Echo · Freedom of Speech')
 }
 time='22.40'
 say('Files',state.order+'. Witnesses give evidence outside the timed minutes. Check the papers before tomorrow’s hearing.','hearing')
 if(vi)n('I try drawing the swallow on the back of my statement. The first one looks like a pair of scissors. The second one looks like the first one seen from further away.')
 say('End of Saturday','Keep Calm')
}
