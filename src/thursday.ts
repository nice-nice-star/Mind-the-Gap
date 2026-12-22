import type {Beat,Exhibit,Run} from './story.ts'
import {eveningChat,tuesdayState} from './tuesday.ts'
import {wednesdayState} from './wednesday.ts'

export const accountability=['Show us the figures.','Keep the bids sealed for now.','Who decided that?','Skip']
export const question='Does the allowance for removal and storage relate to the permanent works?'
export const reply=[
 'The bidder has also been asked to price temporary accommodation at the Crown & Anchor for people awaiting decisions on asylum applications.',
 'The layout in circulation has been superseded for costing purposes. Capacity remains under review.',
 'An initial five-year term with an option to renew is under negotiation.',
 'No award has been made.',
 'No date has been agreed for handover to the community project.'
]
export const headlines=[
 {paper:'Greyford Gazette',title:'No contract awarded, council confirms',quote:3},
 {paper:'The Quayside',title:'Five years at the Crown, with an option to stay longer',quote:2},
 {paper:'College Wire',title:'Computer centre still waiting for a start date',quote:4}
]
const positions:Record<string,string>={
 Local:'If the street votes no, that ought to settle it.',
 Duty:'Some decisions are too important to leave to a show of hands.',
 Open:'I’d like to read the terms first.'
}
const clamp=(n:number,min=0,max=3)=>Math.min(max,Math.max(min,n))
export function thursdayState(s:Run){
 const c=s.choices,vi=s.violet,wed=wednesdayState(s),tue=tuesdayState(s)
 const key=vi?'V4.':'D4.'
 const visit=c[key+'VISIT'],lead=c[key+'LEAD'],route=c[key+'ROUTE'],hours=c[key+'HOURS']
 const scheduleBeforeThread=wed.early||visit==='Hall'
 const favour=lead==='Late'||lead==='Fold'
 const reversal=!vi&&((c.thread2==='Local'&&c.thread4==='Duty')||(c.thread2==='Duty'&&c.thread4==='Local'))
 const proof=!vi&&!reversal&&s.printRoom?c.proof4:undefined
 const response=c.challenge,admit=response==='Admit',deny=c.context==='Deny'
 const candid=['Admit','Clarify','Reason','Empathy','Nerve'].includes(response)||c.context==='Own'
 const trust=Number(admit||response==='Nerve')-Number(deny||response==='Cynicism')
 const schedule=scheduleBeforeThread||(!s.deadlines&&favour)
 const reserved=s.deadlines&&!schedule&&favour
 // A desk appointment is not a document. Older saves received a copy here.
 const appointment=!!(s.deadlines&&s.registerPickup&&wed.filed&&wed.early)
 const declaration=wed.filed&&!appointment&&(!s.deadlines||wed.early)
 const compared=!!(schedule&&declaration&&c.compare==='Attached')
 return {
  visit,route,hours,lead,scheduleBeforeThread,schedule,declaration,appointment,reserved,compared,
  sketch:favour&&scheduleBeforeThread,library:visit==='Shop'&&!!route,
  statement:positions[c.thread4],reversal,post:Number(c.echo4??-1),
  callback:!reversal?'ordinary':deny?'denial':candid?'candour':'unresolved',
  advantage:response==='Cynicism',violetTrust:clamp(wed.violetTrust+trust,-2,2),
  yusufTrust:clamp(tue.yusufTrust+Number(route==='Redacted'),-2,2),
  proof,oliverTrust:Number(lead==='Fold')-Number(lead==='Cynic')-Number(proof==='Rhetoric'),
  conviction:Number(response==='Clarify'),
  conformity:clamp(2-Number(c.pitch==='Refuse')+Number(response==='Nerve'||c.motive==='Approval')),
  curiosity:clamp(2+Number(response==='Reason')+Number(compared)),
  contrarianism:clamp(wed.contrarianism+Number(c.motive==='Defiance')),
  selfAwareness:clamp(1+Number(c.append4==='Append')+Number(candid&&c.context!=='Own')-Number(deny))
 }
}

export function thursday(s:Run,lines:Beat[],pause:object){
 const vi=s.violet,c=s.choices,k=vi?'V4.':'D4.',state=thursdayState(s)
 const tue=tuesdayState(s),wed=wednesdayState(s)
 let time='08.32',place='Bedroom',art='room'
 function move(t:string,p:string,a:string){time=t;place=p;art=a}
 function say(who:string,text:string,exhibit?:Exhibit){
  lines.push({day:4,time,place,art,who,text,exhibit})
 }
 function ask(key:string,text:string,options:NonNullable<Beat['options']>,who='Your choice'){
  const decision=options.find(([id,,lock])=>id===c[key]&&!lock)?.[1]
  lines.push({day:4,time,place,art,key,who,text,options,decision})
  if(!decision)throw pause
 }
 const n=(text:string,id?:Exhibit)=>say(vi?'Violet · private':'Notebook',text,id)
 const me=(text:string)=>say(vi?'Violet':s.name,text)
 const y=(text:string)=>say('Yusuf',text)
 const o=(text:string)=>say('Oliver',text)
 const sam=(text:string)=>say('Samir',text)
 n(vi?'The first thing I do is check the date on everything. Even the milk.':'The consultation pack has arrived. The cover says “Everything you need to know”. You turn it over to check.')
 if(wed.early)say('Clerk · Chatter','The service schedule, as promised. Please acknowledge receipt.','schedule')
 if(s.deadlines&&!wed.early){
  move('09.05','Town hall','hall')
  say('Clerk','Ticket seventeen. Come back at two for the service schedule. If you miss it, reserve a copy tonight for Friday at the college.')
  if(wed.filed)n(vi?'By the time I get to Interests the grille is down. Saturday, two till four. I keep the slip.':'The register closes while you queue. Margaret’s slip goes back in your pocket until Saturday.')
 }else if(state.appointment){
  move('09.05','Town hall','hall')
  say('Clerk','Entry 041. That slip reserves a copy at college tomorrow. You’ll need to queue for it yourself. Otherwise try the public register on Saturday.')
 }else if(state.declaration){
  move('09.05','Town hall','hall')
  n(s.deadlines?'The name on the annex and Margaret’s index slip lead straight to entry 041. The clerk stamps the copy.':vi?'I follow Margaret’s index slip. A declared fee from North Quay Partnerships. Her name is nowhere on the page.':'You follow the reference in the public index. The adviser declared paid work for North Quay Partnerships.','declaration')
 }
 if(vi){
  move('10.00','College corridor','corridor')
  o(c['V1.ASK']==='Lunch'?'Room B’s free on Thursdays. They’ve put a piano in it. You can eat round a piano, can’t you?':c['V1.ASK']==='Hours'?'I’ve asked them three times. The third time they bolded “available”.':'I’ve taken your name off. The staples still go through where it was.')
 }
 move('12.10','College corridor','corridor')
 say('Public tender bulletin · Question 17',question,'bulletin')
 say('Procurement · Reply',reply.slice(0,2).join(' '),'bulletin')
 say('Procurement · Reply',reply.slice(2).join(' '),'bulletin')
 o('I told them they’d have a computer room by Christmas.')
 y('Which Christmas?')
 n('Oliver scrolls back through his own announcement. There is no year in it.')
 o('I’d better put something underneath that.')
 if(vi){
  n('Five years. The whole time I was at secondary school, with a bit left over. I open Tuesday’s post to find a sentence I can still stand by.')
  n(wed.response==='Deferred'?'Someone’s put a little crown next to my name and written “She knew all along.” I didn’t.':'I leave the correction where it is. Nobody’s put a number to the beds.')
  move('12.20','The Crown & Anchor','pub')
  n('The Thursday lot eat upstairs. Graham’s lunch is wrapped in foil at the bottom of the stairs. I put my hand on it. Still warm.')
 }else{
  n('Five years. I write down the year I’d be coming here to use a computer. Then I add a question mark.')
  if(['Amplify','Reject'].includes(wed.action)){
   ask('append4','Append a correction to yesterday’s post?',[
    ['Append','I was too sure about approval. The negotiations are real. The headcount is open.'],
    ['Pass','Leave the original alone.']],'Echo · Yesterday’s post')
   if(c.append4==='Append')say('Echo · Clarification','I was too sure about approval. The negotiations are real. The headcount is open.')
  }
 }
 time='13.00'
 say('Press cuttings','One reply. Three notifications. Open a headline to find the sentence it came from.','press')
 move('14.00','High street','street')
 ask(k+'VISIT',s.deadlines?(wed.early?'You already have E2. Check its wording or help Yusuf measure the bay?':'The clerk and Yusuf both expect you at two. Missing E2 means using Friday afternoon to collect it.'):vi?'Which promise needs checking?':'One afternoon. Which way?',[
  ['Hall',s.deadlines?'Town hall · Read the signed schedule (E2).':vi?'Read the service schedule at the town hall.':'Read the signed schedule at the town hall.'],
  ['Shop',s.deadlines?'Yusuf’s shop · Measure the van for the unloading bay.':vi?'Lay the site plan out on the shop counter.':'Take the site plan to Yusuf’s counter.']])
 if(state.visit==='Hall'){
  move('14.10','Town hall','hall')
  n(wed.early?'The signed page matches the download. Even the little mark where somebody tried to staple it twice.':c['D1.REP']==='Reader'?'The envelope still says “Requested Monday”.':'The service schedule is stapled to the back of the tender.','schedule')
  if(vi){
   say('Clerk','The building will be available throughout the working week.')
   ask('V4.HOURS','What does available mean?',[
    ['Staff','Suppose I come in on a Tuesday and I can’t read the screen. Who’s there?'],
    ['Copy','Can I have that in writing?']])
   n(state.hours==='Staff'?'A finger goes down the page. “Could you come back on Wednesday?” The clerk initials the two-hour line.':'The words “staffed help, Wednesday 10.00–12.00” occupy less room than the staple.')
  }else{
   say('Clerk','Wednesday hours, once the service starts.')
   me('Where does it say when it starts?')
   say('Clerk','You’ve got the same page as me.')
   ask('D4.HOURS','What can you get in writing?',[
    ['Initialled','Would you initial the two staffed hours?'],['Advice','Could we book someone for advice every Wednesday?']])
   if(state.hours==='Advice'){
    n('Oliver puts a standing request in the tray.')
    o('It’s the only way I know of getting in before the opening ceremony.')
   }else{
    n('She initials the line with a pencil tied to the desk.')
    say('Clerk','I can do Wednesday. The building’s somebody else’s department.')
   }
  }
 }else{
  move('14.10','Corner shop','street')
  if(s.deadlines)y('Two metres across the mirrors. That’s the van. If the bay’s any narrower, I’ll have to post the groceries through the window.')
  if(vi){
   n('Yusuf lays the swallow on one end of the map to hold it flat. The bird’s beak points at the new ramp.')
   y('Look at that. Graham could get in. If we move the van.')
   ask('V4.ROUTE','Which way in?',[
    ['Kerb','Show me where the van could go.'],['Ramp','Can we test the ramp with your trolley?']])
   if(state.route==='Kerb'){
    n('We mark a recess by the bins.')
    if(tue.timed){n('The new walk is a minute and a half.');y('Keep your little watch.')}
   }else n('The front wheels go straight through. The handles catch on the proposed sign for accessible entry. Yusuf pencils the sign six inches to the left.')
  }else{
   n('A battered salt shaker holds down the new entrance. The van is a rubber. You get through three layouts before somebody buys the salt.')
   ask('D4.ROUTE','Which detail should go in the submission?',[
    ['Kerb','Let’s mark out a bay that keeps the ramp clear.'],['Redacted','Can I photograph the hours with the phone number covered?']])
   if(state.route==='Kerb'){n('Yusuf draws a rectangle by the bins.');y('There. Now all we need is somebody to empty them.')}
   else {n('He holds a strip of till roll over the last line.','notice');y('Make sure you get the bit about Sundays.')}
  }
  time='15.25'
  sam('Does the library here let you print something from your phone?')
  me('The branch up the hill does. It shuts at three on Thursdays.')
  sam('They told us there was going to be a library.')
  n('He has a folded welcome sheet. A tiny drawing of the Crown, still a pub, with a lift pencilled up the outside. The date has been trimmed off to fit the page.')
  me('That’s the one they wanted to build four years ago. Where did you get this?')
  sam('At the hotel. I asked what there was to do here while I waited for my bus. Somebody went to a great deal of trouble to find me the wrong answer.')
  y('Send it to the shop. I’ll do it for you.')
  sam('It’s my CV. Can I change one thing first?')
  n('He borrows a pen and strikes out “willing to relocate”.')
  sam('I’ll decide that when they tell me where.')
  if(vi)n('When Samir hands back the pen I notice the swallow on the counter. His sheet and mine have the same grubby outline of the yard.')
 }
 if(s.deadlines){
  time='18.40'
  say('Oliver · Chatter',state.visit==='Hall'?'Still at the town hall? Bring the page to college. I’m in the print room, past the blue doors.':'On your way back from Yusuf’s, could you stop at college? I’ve got six hundred leaflets and only two hands.')
  move('20.10','College print room','printRoom')
  n(vi?'I follow the sound of the copier. Every third sheet lands on the floor.':'The last blue door is wedged open with a box of paper. Oliver catches a leaflet as it comes off the copier.')
 }else move('20.10','College print room','printRoom')
 if(!vi){
  say('Oliver · College thread','Back to Tuesday’s question. If the people on this street vote against the permanent centre, should that settle it?')
  ask('thread4','Post a reply about Greyford Connect?',[...Object.entries(positions) as [string,string][],['Pass','No public reply.']],'Public college thread')
  if(state.reversal){
   say('Violet · College thread','Hang on. On Tuesday you said, “'+tue.statement+'”')
   const skillLines=[
    ['Reason','I read the staffing guarantee. Two hours changes what I’m prepared to promise.'],
    ['Empathy','I hadn’t thought about who’d be left outside.'],
    ['Rhetoric','You’ve left out the context.'],
    ['Nerve','I said it to get a round of applause. It worked.'],
    ['Cynicism','I thought it might get me a speaking slot.'],
    ['Absurdity','Tuesday was a very different political climate.']
   ]
   const options:NonNullable<Beat['options']>=[['Admit','Yes. I’ve changed my mind.'],['Clarify','Tuesday’s closer to what I mean. I’ll correct that.']]
   skillLines.forEach(([id,text],i)=>{
    if(s.points[i]>=2&&(i!==0||state.scheduleBeforeThread))options.push([id,text])
   })
   ask('challenge','What do you say to Violet?',options,'Yesterday you said…')
   const v=(t:string)=>say('Violet · College thread',t)
   switch(c.challenge){
    case 'Admit':
     v('Right. What did it?')
     ask('motive','Why did you change your mind?',[['Approval','I wanted them to like me.'],['Defiance','I was fed up with being told what to think.'],['Unknown','I don’t know yet.'],['Pass','Leave it there.']])
     break
    case 'Clarify':say('College thread · Amendment',tue.statement!);break
    case 'Reason':say('Private diary','Staffing guarantee attached.','schedule');break
    case 'Empathy':v('Depends which side of the door you’re on.');break
    case 'Rhetoric':
     say('Tuesday · College thread','“If the people who live here vote against it, should that settle it?” — '+tue.statement)
     say('Thursday · College thread',state.statement)
     ask('context','Both posts are still there.',[['Own','Yes, that’s what I wrote.'],['Deny','I never wrote that.']])
     break
    case 'Absurdity':v('It was raining then as well.');break
   }
  }else if(s.printRoom){
   n('Oliver is folding a rather optimistic number of leaflets. One has acquired a tea stain in the shape of Wales.')
   o('Would you mind checking something for me?')
   me('The spelling?')
   o('The truth, preferably. We’ve already paid for the spelling.')
   say('Greyford Connect · Draft leaflet','A place for everyone. Open Monday to Friday. Help when you need it.')
   o('Margaret says Graham wants to know if someone could help him with an application on a Tuesday, once we’re open.')
   me('Could they?')
   o('Well, the building would be open.')
   n('A sheet of paper emerges from the printer. Neither of you takes it.')
   const replies:NonNullable<Beat['options']>=[['Ring','Could you leave a number for people to ring?']]
   const [reason,empathy,rhetoric,nerve,cynicism,absurdity]=s.points
   if(reason>=2&&state.scheduleBeforeThread)replies.push(['Reason','Five days with a building. Two hours with a person. Which Tuesday were you thinking of?'])
   if(empathy>=2)replies.push(['Empathy','Has anyone asked Graham what he actually wants?'])
   if(rhetoric>=2)replies.push(['Rhetoric','Try “Access to assistance throughout the working week”.'])
   if(nerve>=2)replies.push(['Nerve','Ring the council. Put them on speaker.'])
   if(cynicism>=2)replies.push(['Cynicism','Who gets paid for keeping the place open when there’s nobody there to help?'])
   if(absurdity>=2)replies.push(['Absurdity','Could we arrange for Graham to need help on Wednesdays?'])
   replies.push(['Council','I think you ought to ask the council.'],['Pass','Pass the leaflet back.'])
   ask('proof4','What do you do about the last line?',replies,'Who unlocks the door?')
   switch(state.proof){
    case 'Reason':
     o('Wednesday.')
     me('That’s a rather serious defect in a Tuesday.')
     n('You lay the schedule beside the proof. Oliver runs a red line through “Help when you need it”.')
     o('“Staffed help guaranteed on Wednesdays, ten till twelve.” Will that do?')
     me('For the leaflet, yes.')
     n('He folds the sheet the other way. Wednesday is now on the outside.')
     break
    case 'Empathy':
     o('Help with his application.')
     me('Did he say that?')
     o('Margaret said that.')
     me('And Graham?')
     n('Oliver rings him. You get as far as folding Wales in half before he hands you the phone.')
     say('Graham · Telephone','A paper form, please. Would you mind asking for one on Sunday?')
     me('Of course. Anything else?')
     say('Graham · Telephone','Tell Margaret I was a solicitor for thirty-one years. If she’s still stuck on hers, I’ll pop round.')
     n('Oliver writes “Ask for a paper form” on the back of your copy. He gives it to you, not the printer.')
     break
    case 'Rhetoric':
     o('Is that true?')
     me('It depends what you mean by access.')
     o('And assistance?')
     me('Yes.')
     n('He types it in. Then he takes his initials off the bottom of the proof.')
     o('You’re going to do terribly well.')
     n('You aren’t entirely sure it was a compliment.')
     break
    case 'Nerve':
     o('It’s ten past eight.')
     me('I need help.')
     n('He dials the number under the borough crest and sets his phone down on Wales.')
     say('Recorded voice','Thank you for calling Greyford Borough Council. Your call is important to us.')
     n('The printer produces another twelve copies of “Help when you need it”.')
     say('Recorded voice','Our offices are now closed.')
     o('Shall I put that on the leaflet?')
     n('He presses STOP. The printer finishes the job.')
     break
    case 'Cynicism':
     o('I don’t know that anybody does.')
     me('Who would know?')
     o('Procurement, I suppose.')
     n('He turns the leaflet over and writes “Who pays for the cover?”')
     o('You do realise somebody might genuinely be trying to help?')
     me('I know. It makes things considerably more complicated.')
     n('He underlines the question mark twice.')
     break
    case 'Absurdity':
     o('I’m sorry?')
     me(state.scheduleBeforeThread?'Between ten and twelve, preferably.':'We could start with alternate Wednesdays. Ease him into it.')
     n('Oliver looks down at the leaflet.')
     o('That would solve the staffing problem.')
     me('Entirely.')
     n('He writes something in the margin.')
     o('I’ll put it down as demand management.')
     n('Neither of you laughs.')
     break
    case 'Ring':
     n('Oliver draws a line under “Enquiries”.')
     o('Whose number?')
     n('You both look at the blank line. He makes it a little longer.')
     break
    case 'Council':
     o('I did. They sent me the leaflet.')
     n('He writes “Please see over” on the front and a question on the back.')
     break
    case 'Pass':
     n('Oliver takes the sheet by its dry corner and slips it back into the pile.')
     break
   }
  }
  o(s.deadlines?'I’ve got one hour left. Take my place on the folding machine and I can do one errand.':'I’ve got an hour before they lock up. I can get you the bit you missed if you take my place on the folding machine.')
  me('Where’s the machine?')
  o('I was rather hoping it’d be you.')
 }
 if(s.deadlines){
  if(state.scheduleBeforeThread){
   o(tue.bay?'Yusuf’s applied for an exemption already. The council still needs a sketch showing where a van can stop without blocking the ramp.':state.visit==='Hall'?'Yusuf’s van would block the new wheelchair ramp. There’s a recess by the bins. I can sketch it tonight, but we still need the van’s measurements.':'Yusuf sent the measurements. If I check the recess by the bins tonight, we can send in a drawing with his application.')
  }else o('The annex desk has shut. I can get a reservation in before nine. Tomorrow it’s the annex or the room key. The caretaker won’t wait.')
 }
 const task=s.deadlines?(state.scheduleBeforeThread?'Fold leaflets while Oliver checks the unloading point':'Reserve E2 for Friday at college and do Oliver’s folding'):state.scheduleBeforeThread?'Check the alternative unloading point and send a sketch':'Fetch the missing service schedule (E2)'
 ask(k+'LEAD',task+'? Oliver has one hour left.',s.deadlines?[
  [vi?'Late':'Fold',state.scheduleBeforeThread?'I’ll fold. Check the bay for Yusuf.':'Book the collection. I’ll fold.'],
  ['Rest',state.scheduleBeforeThread?'Let Oliver go home. Leave the sketch out.':'Go home. Let the E2 deadline pass.'],
  ...(!vi?[['Cynic','You’re both after a name for the leaflet. Count me out.'] as [string,string]]:[])
 ]:vi?[
  ['Late','Check the bit I missed. I’ll do your folding.'],['Rest','Go home. I’ll ask at the consultation.']
 ]:[['Fold','Go on. Leave the pile here.'],['Rest','Go home. I’ll try again tomorrow.'],['Cynic','You’re both after a name for the leaflet. Count me out.']])
 time='21.10'
 if(state.lead==='Late'||state.lead==='Fold'){
  if(state.reserved)say('Oliver · Chatter','Collection slip 17. College annex desk, Friday 13.15. Bring the slip. They won’t release the page by phone.')
  else if(state.sketch)say('Oliver · Chatter',s.deadlines&&state.visit==='Hall'?'Recess measured. Ramp clear. Van width still missing.':'Sketch enclosed. Recess by the bins, ramp clear. I’ve marked it in blue.','sketch')
  else say('Oliver · Chatter','Here’s your missing annex. Wednesday mornings, ten till twelve.','schedule')
  n(vi?'I spend the evening folding consultation sheets. The gig upstairs finishes while I’m on the last hundred.':'You miss the last bus. The skin on your thumb has acquired a neat straight line.')
 }else if(vi)o('That’s the first invitation I’ve had all week.')
 else if(state.lead==='Cynic'){n('Oliver and the petition organiser take you off their draft endorsements.');n('Each of them’s kindly offered to put my name on their opinion.')}
 else n('He packs two sandwiches into a bag marked confidential.')
 move('22.40','Bedroom','room')
 if(!state.schedule)n(s.deadlines?(state.reserved?'Friday at 13.15. The annex desk, the petition and the room booking all have the same time against them.':'Nine o’clock has gone. The next collection is on Monday, after the hearing.'):'Tomorrow’s consultation desk will have a public copy of the missing annex.')
 if(state.schedule&&state.declaration)say('Files','Both public pages are available. Compare them in Files and decide whether to attach them.')
 if(!vi)eveningChat(4,c,wed.topics,ask,say)
 if(!vi&&state.post<0)ask('echo4','Publish the operator’s fees.',accountability.map((text,i)=>[String(i),text]),'Echo · Corporate Accountability')
 say('End of Thursday','The Bigger Picture')
}
