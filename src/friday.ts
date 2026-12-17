import type {Beat,Exhibit,Run} from './story.ts'
import {eveningChat,tuesdayState} from './tuesday.ts'
import {wednesdayState} from './wednesday.ts'
import {thursdayState} from './thursday.ts'

export const participation=['Count the lot.','Exclude the blank ones.','Who decided that?','Skip']
export const boxes=['Very satisfied','Satisfied','Broadly satisfied','I would welcome further information about the benefits']
export const riders=[
 'I’d support temporary housing here if residents can see the conditions first.',
 'I’d prefer a different site. Publish the alternatives and the cost.',
 'Why have you asked for my view on the room and left out the five years?'
]
export const scope='Greyford Connect · Long-term community facilities'
export const survey='How satisfied are you with the proposal?'
const otherReturns=47

export function fridayState(s:Run){
 const c=s.choices,k=s.violet?'V5.':'D5.',thu=thursdayState(s),wed=wednesdayState(s),tue=tuesdayState(s)
 const visit=c[k+'VISIT'],minutes=visit==='College'?c[k+'MINUTES']:undefined
 const schedule=thu.schedule||minutes==='E2'
 const form=c[k+'FORM'],printed=form==='Printed',reverse=form==='Reverse',held=form==='Held'
 const box=printed?(s.violet?3:Number(c.box5)):-1
 const rider=s.violet?undefined:riders[Number(c.rider5)]
 const compared=schedule&&thu.declaration&&c.compare==='Attached'
 const slot=wed.live?c[k+'SLOT']:undefined
 const submitted=printed||reverse
 const total=otherReturns+Number(submitted),favourable=otherReturns+Number(printed)
 return {
  visit,minutes,curiosity:Math.min(3,thu.curiosity+Number(!thu.compared&&compared)),
  signatures:visit==='Signatures',room:minutes==='Room',schedule,
  compared,
  bay:tue.bay||(s.violet?!!visit:c[k+'BAY']==='Bay'),earlyBay:tue.bay,
  form,box,rider,submitted,reverse,held,renewed:c.caption5==='Renewed',
  first:slot==='Broken',broken:wed.broken||slot==='Broken',live:wed.live&&slot!=='Broken',slot,
  total,favourable,post:Number(c.echo5??-1),
  headline:reverse?(s.violet?'Broad welcome for centre':'Broad welcome for community centre'):
   'Unanimous welcome among respondents'+(s.violet?'':' for community centre'),
  stamp:held?'Private draft':'Outside the scope of this question'
 }
}

export function friday(s:Run,lines:Beat[],pause:object){
 const vi=s.violet,c=s.choices,k=vi?'V5.':'D5.',f=fridayState(s)
 const tue=tuesdayState(s),wed=wednesdayState(s),thu=thursdayState(s)
 let time='09.10',place='Council chamber',art='hall'
 function move(t:string,p:string,a:string){time=t;place=p;art=a}
 function say(who:string,text:string,exhibit?:Exhibit){lines.push({day:5,time,place,art,who,text,exhibit})}
 function ask(key:string,text:string,options:[string,string][],who='Your choice',exhibit?:Exhibit){
  const decision=options.find(([id])=>id===c[key])?.[1]
  lines.push({day:5,time,place,art,key,who,text,options,decision,exhibit})
  if(!decision)throw pause
 }
 const n=(text:string,id?:Exhibit)=>say(vi?'Violet · private':'Notebook',text,id)
 const v=(text:string)=>say('Violet',text)
 const y=(text:string)=>say('Yusuf',text)
 const o=(text:string)=>say('Oliver',text)
 const clerk=(text:string)=>say('Clerk',text)
 n(vi?'The sun comes out. A strip of it moves across the corridor while we carry chairs into a room without windows.':'Sun in the corridor. None in the room.')
 n(vi?'I put the three plans on the table before the meeting. Someone puts a plate of custard creams over the dates. I move it.':'A plate of custard creams lands on the dates of three drawings. Violet moves it.','trio')
 if(wed.response==='Pinned')n(vi?'A woman has printed out my correction. She asks me to sign it, as if it might go up in value.':'Someone asks Violet to sign a printout of her correction.')
 else if(wed.response==='Direct')n(vi?'Someone’s brought a screenshot. One of the nine people I wrote to turns it over and writes “FOR COSTING” on the back.':'A man writes FOR COSTING across the back of a screenshot.')
 else n(vi?'My original post is on the projector. When the chair asks who can explain the discrepancy, I have to walk through my own handwriting to get to the front.':'Violet walks through the projected crop to get to the front.')
 v('The Library never got built. Greyford Connect is the Hub you’re asking us about. Project Harbour is the one I put up.')
 v('I said it looked settled. That was wrong. Thirty-six was an example. They are talking about accommodation. I want to know why Thursday’s the first we’ve heard of it.')
 time='09.25'
 n('The clerk turns Greyford Connect towards the room.','b')
 v('Suppose Project Harbour takes the five years. When does the Hub open?')
 say('Council officer','On completion of any temporary use.')
 v('And if they renew?')
 say('Council officer','Then on completion of that.')
 o('Could we have a separate question on whether people want accommodation here in the meantime? I’d be quite happy to vote for it.')
 say('Chair','That would require a second consultation.')
 y('Is there a box for wanting one?')
 say('Chair','There will be, if we have one.')
 if(vi&&thu.library)n('I nearly tell them about the man at the copier. I remember how quickly the last thing I posted acquired a life of its own. I leave his name out of it.')
 if(!vi){
  n('Oliver passes you a staffing worksheet. An unsigned exercise sheet. The annex number has been left blank.')
  say(s.name,['Doors at ten. Turning the computers on at quarter to. Who gets paid for the quarter?','You’ve put somebody on the rota for Friday. What have they got to promise in writing?','Is the time on the order when the van can arrive or when it has to be gone?'][s.background[0]])
  n(['Oliver writes 09.45 in the margin.','He puts a ring round Wednesday.','Yusuf asks to borrow the question.'][s.background[0]])
 }
 time='12.30'
 clerk('We’ll adjourn until four.')
 if(tue.visit!=='Pub'){
  if(wed.broken)n('The envelope reads “For public use” where '+(vi?'my':'your')+' name would have been.')
  n('The treasurer leaves twelve dated booking slips on the public desk. Every Thursday, names covered.','slips')
 }
 if(!vi)n('The prospective buyer’s undertaking protects the frontage. You look for the price of a Thursday. There isn’t one.')
 ask(k+'VISIT',vi?'Before the second sitting':'Back by four',[
  ['Signatures',vi?'Take the petition round the Crown.':'Take responsibility for the petition at the Crown.'],
  ['College',vi?'Go through the draft minutes with Oliver.':'Check the minutes with Oliver.']])
 if(f.signatures){
  move('13.15','The Crown & Anchor','pub')
  if(vi){n('The last signature is the owner’s.');say('Pub owner','I’m selling it, love. Doesn’t mean I want them to knock it down.')}
  else n('One woman insists on crossing out “save our local” and writing “save the room”. The clerk accepts the change.')
 }else{
  move('13.15','Greyford College','desk')
  if(!vi)n('His draft calls the meeting well attended. Somebody’s counted the stack of chairs by the door.')
  o('There’s a copy of the annex in the other building. If I go for it now, you’re doing these on your own.')
  ask(k+'MINUTES','Carbon paper',[
   ['Room',vi?'Stay. Put the Thursday room in the minutes.':'Put a room number against Thursday lunch.'],
   ['E2',vi?'Go for the annex. I’ll get the times right.':'Get the public annex. I’ll do the attendance.']])
  if(f.room){
   n(vi?'He crosses out “space to be explored”. We write “Room B, Thursdays, noon, ground floor”. The caretaker hands me a key on a wooden spoon.':'Oliver gets a key marked B on a wooden spoon.')
   if(!vi)o('Room B, ground floor, twelve till two. They can have it as long as they don’t mind the piano.')
  }else{
   n(vi?'An elderly man asks me to spell his street correctly. By the time I finish, the caretaker’s gone.':'By the time the last chair has been subtracted, the caretaker has gone.')
   say('Clerk',thu.schedule?'That’s a true copy. I’ll initial it for you.':'Public annex. Staffed help on Wednesdays from ten till twelve.','schedule')
  }
 }
 move('15.55','Delivery desk','hall')
 if(tue.bay)clerk('Exemption request received on Tuesday. I’ve checked the reference.')
 else if(vi)say('Violet','Yusuf’s signed the request. May I have a receipt?')
 else ask(k+'BAY','Yusuf’s signed authority is clipped to the request.',[['Bay','Yusuf asked me to lodge this.'],['Return','I’ll give it back to him.']])
 if(!tue.bay&&(vi||f.bay))clerk('Received today. A decision will follow if the restriction goes ahead.')
 if(vi||f.bay){
  if(thu.route==='Kerb'||thu.sketch)n('The unloading sketch goes in with the request. The till number stays covered.')
  if(thu.route==='Redacted')n('The clerk staples the redacted hours to the request.')
 }
 if(thu.route==='Ramp')n('The clerk moves the sign clear of the ramp on the display plan.')
 y('If I get the letter on Monday I’ll be impressed. We’ve still got a Christmas card in there from the old postmaster.')
 move('16.00','Council chamber','hall')
 if(!vi){
  if(thu.callback==='denial')n('Violet puts both dated printouts by the clerk’s elbow.')
  else v(thu.callback==='candour'?'Want me to wait while you read it?':thu.callback==='unresolved'?'I’ll leave a spare here.':'Have they given you the back page?')
 }
 say('Projector',scope+'. '+survey,'survey')
 if(vi)y('Turn it over. Plenty of democracy on the back.')
 else{y('Go back a page.');say(s.name,'That was the page.');y('Right. Give us the pencil.')}
 ask(k+'FORM',survey,[
  ['Printed',vi?'Tick “I would welcome further information about the benefits”.':'Choose a printed answer.'],
  ['Reverse','Write “Against demolition” on the back and ask for it to be counted.'],
  ['Held',vi?'Keep the form. “I’d like a copy of the question.”':'Abstain. “I’d like to keep the question.”']
 ],'Greyford Connect','survey')
 if(!vi){
  if(f.form==='Printed')ask('box5',survey,boxes.map((t,i)=>[String(i),t]),'Greyford Connect','survey')
  ask('rider5',f.held?'Keep a note with the question?':'Add a handwritten rider before handing it in?',[
   ...riders.map((t,i):[string,string]=>[String(i),t]),['None','Leave it as it is.']])
 }
 if(f.reverse){
  if(vi){clerk('I can put it under Other.');v('Lovely. How many of us are there?')}
  n(vi?'She turns over the rest of the pile.':'She turns the rest of the pile over. Somebody’s done a long division.')
  if(!vi)clerk('I’ll have to put that one to one side.')
 }else if(f.held){
  if(vi)clerk('Then we’ll have to take you out of the total.')
  n(vi?'I get smaller by one.':'The clerk takes one off the denominator. The percentage stays where it was.')
 }else{
  if(vi)clerk('That’s a welcome, then.')
  n(vi?'I watch a green bar get a fraction longer.':'The clerk puts it on the green pile. Even the request for information earns a green mark.')
 }
 n(f.rider?f.stamp+'. '+f.rider:f.held?'The question goes home unanswered.':'The clerk hands back the carbon copy.','copy')
 if(!vi)ask('caption5','Private diary',[['Renewed','I thought she might have been right.'],['Pass','Leave the caption blank.']])
 if(wed.live){
  time='16.40'
  say('Organiser',vi?'If we can put a name to that drawing, you can open on Sunday. Otherwise it’s the public minute, right at the end.':'If you give me the name behind those figures I can put you on first. The press usually stay for the first one.')
  ask(k+'SLOT','Sunday’s speaking order',[
   ['Refused',vi?'I can stand for a bit.':'I’ve got a book. I’ll wait.'],['Broken','Give the organiser the name in confidence.']])
  if(f.first)n(vi?'“In confidence” comes out beautifully on the carbon copy. The treasurer tells me she won’t sit beside me.':'The words “in confidence” show on both carbon copies. You’re first on Sunday.')
  else n(vi?'They put my card behind a water jug. From the second row you can just see the V.':'He hands you a queue card with a little bus on it.')
 }
 move('21.00','Bedroom','room')
 say('Greyford Gazette',f.headline+'. '+f.favourable+' favourable responses from '+f.total+' returned forms.','gazette')
 say('Draft recommendation','Approve Greyford Connect. No separate question was put on interim use.')
 if(vi){
  o('I got them to change “all residents” to “respondents”.')
  n(thu.lead==='Late'?'I recognise my own crooked fold right across the word.':'He sounds as though he’s had a whole night’s sleep. I briefly dislike him for it.')
 }else{
  const minutes:Record<string,string>={Delegate:'Oliver’s draft now says “students present”.',Individual:'Oliver’s draft says “one individual delegation”.',Reader:'You find your request logged beneath “reading matter”.',Chairs:'One of the chairs has a reserved sign with your name on it.'}
  n(minutes[c['D1.REP']])
  if(f.signatures)n('I’ve learnt more about this street in an hour than I have in a term. Mainly who’s got a dog.')
  say('Oliver · Chatter','You can still ask for a separate question on Sunday.')
  say(s.name,'Before or after they decide?')
  n('Oliver starts typing. The dots disappear.')
  time='22.40'
  const topics=[...wed.topics,c.chat4].filter(t=>t&&t!=='Pass')
  eveningChat(5,c,topics,ask,say)
  if(f.post<0)ask('echo5','Count every returned form.',participation.map((text,i)=>[String(i),text]),'Echo · Democratic Participation')
 }
 say('End of Friday','Public Consultation')
}
