import type {Beat,Run,file} from './story.ts'
import {tuesdayState} from './tuesday.ts'
import {wednesdayState} from './wednesday.ts'
import {thursdayState} from './thursday.ts'
import {fridayState} from './friday.ts'
import {saturdayState} from './saturday.ts'
import {epilogue} from './ending.ts'

export const comments=['Give them a quiet minute.','Leave the comments open.','Who decided that?','Skip']
export const prompt7='Suspend the live comments during testimony.'
export const endings={
 A:{title:'A Resounding Success',decision:'The recommendation to build Greyford Connect was carried.'},
 B:{title:'We Saved the Pub!',decision:'The amendment to retain the Crown & Anchor was carried.'},
 C:{title:'Nothing to See Here',decision:'The award was deferred pending independent scrutiny.'}
}
const quotes:Record<string,[string,string]>={
 Own:['On Tuesday I said those thirty-six beds were settled. I was wrong. Put that beside my name.','Participant reports a history of inaccurate submissions.'],
 Bird:['My dad drew those cranes. I drew the bird.','Industrial illustration attributed to a family partnership.'],
 Chair:['Before you move that chair, ask Graham what he wants it for.','A request for furniture has been referred to Estates.'],
 Question:['If you print my answer, could you print the question above it?','Requested additional examination material.'],
 Voice:['I agreed to speak. I didn’t agree to speak for everybody.','Representation declined following attendance.'],
 Date:['Put the date of the next meeting in before you send it out.','Available for further meetings.']
}
export function sundayState(s:Run){
 const vi=s.violet,c=s.choices,k=vi?'V7.':'D7.',motion=c[k+'MOTION'],quote=c[k+'QUOTE']
 const outcome=motion==='B'||motion==='C'?motion:'A'
 const posts=[s.post,...[2,3,4,5,6,7].map(i=>Number(c['echo'+i]??-1))]
 const streak=vi?'':posts.every(i=>i===0)?'A Man for All Seasons':posts.every(i=>i===1)?'Independent, Apparently':''
 return {motion,quote,outcome,witness:c[k+'WITNESS'],line:quotes[quote]?.[0],reading:quotes[quote]?.[1],post:posts[6],streak} as const
}
export function sunday(s:Run,lines:Beat[],pause:object,record:ReturnType<typeof file>){
 const vi=s.violet,c=s.choices,k=vi?'V7.':'D7.',d=sundayState(s)
 const tue=tuesdayState(s),wed=wednesdayState(s),thu=thursdayState(s),fri=fridayState(s),sat=saturdayState(s)
 let art='stop7',time='09.35',place='Greyford Quay',seconds:number|undefined
 function say(who:string,text:string){
  lines.push({day:7,place,time,art,seconds,who,text})
 }
 function ask(key:string,text:string,options:[string,string][],who='Your choice'){
  const decision=options.find(([id])=>id===c[key])?.[1]
  lines.push({day:7,place,time,art,seconds,who,text,key,options,decision})
  if(!decision)throw pause
 }
 const n=(text:string)=>say(vi?'Violet · private':'Notebook',text)
 const v=(text:string)=>say('Violet',text)
 const chair=(text:string)=>say('Chair',text)
 const clerk=(text:string)=>say('Clerk',text)
 n(vi?'The shelter’s gone. Two pale holes in the paving.':'Two holes where the shelter stood. Someone has taped a note to the railings.')
 say('Bus stop relocated','Other side by the chemist.')
 say('In pencil','Still eight minutes.')
 art='chamber7';time='11.00';place='Special scrutiny hearing'
 n(vi?'The student is in the second row. There’s an empty chair by the door. I leave it where it is.':'The clerk has written your name the way you gave it on Monday. For the first time this week you recognise yourself on paper.')
 clerk(sat.order+'. Witnesses have their own time. Your minute starts on green.')
 const witnesses:[string,string][]=[
  ['Yusuf',vi?'Yusuf, will you tell them about the van?':'Yusuf, could you tell them when the van comes?'],
  ['Oliver',vi?'Oliver, read the opening hours out.':'Oliver, will you tell us what you can guarantee?']]
 if(!vi)witnesses.unshift(['Violet','Violet, will you read out the Thursday dates?'])
 if(vi&&(sat.kept||tue.source==='Club'))witnesses.push(['Treasurer','Will you read the bookings with me?'])
 witnesses.push(['Alone',vi?'I’ll do this bit myself.':'I’ll speak for myself.'])
 ask(k+'WITNESS',vi?'Who stands with me?':'Who can answer a question?',witnesses)
 switch(d.witness){
  case 'Yusuf':
   say('Yusuf',vi?'I can tell you about our van. You’ll have to ask the others about theirs.':'Eight fifteen, except when you send someone to count it. Then it’s early.')
   if(fri.bay)n(fri.earlyBay||!vi?'Yusuf reads the exemption reference into the record.':'Yusuf gives Friday’s submission date.')
   break
  case 'Oliver':say('Oliver',sat.schedule?'Two hours of staffed help. Wednesday, ten till twelve.':vi?'I’ve asked for a guarantee in writing.':'I can guarantee I asked.');break
  case 'Treasurer':n('She takes the seat beside me. Nobody asks her about the scan.');say('Treasurer','I’ll read the Thursdays. You do the bank holidays.');break
  case 'Violet':v(sat.violetTrust<0?'I’ll read what’s on the sheet. You can do your own summing up.':'Twelve Thursdays. The next one’s got “cancelled” next to it. I’ve left that one out.');break
  default:if(vi)n('The clerk moves the spare microphone three inches away. It takes both hands.')
   else clerk('In that case, don’t lean on that one. It goes straight to the hearing loop.')
 }
 function secondRow(){
  art='row7';place='Second row';seconds=60
  n(c.caption==='Admiration'&&wed.alarm&&fri.renewed?'On Monday I thought she was brilliant. On Wednesday I thought she was dangerous. On Friday I thought she might have been right. It’s Sunday. I’m running out of days.':
   c['D1.VISIT']==='Shelter'?'She’s folded the bird along the same wing. I’ve folded my statement so many times it opens like a concertina.':'There’s a black bird on her bit of paper. Mine’s got a number. I turn it over in case I’ve missed something.')
  seconds=39
  v('When you say the room’s available to hire, does that mean the people who use it now can afford it?')
  chair('We have no schedule of charges before us.')
  seconds=10
  v('Well, if you find one, there’s twelve Thursdays on there I’d like you to price up.')
  seconds=0;art='cut7'
  n('Violet carries on speaking. I can see the paper shake when the clerk pulls the staple out.')
  n(d.witness==='Violet'?'“Can I have my original back?” That’s what she said.':'I make out the word “back”. By tea time the paper will have a whole sentence.')
  if(c.flyer==='Seen')n('I remember the pencil under her thumb.')
  seconds=undefined
 }
 if(!vi&&!sat.first)secondRow()
 art='chamber7';place='At the lectern'
 if(vi&&!sat.first)say('Student','I was at the consultation. There was only one question on the form.')
 if(sat.first)n(vi?'The press benches are full. I’m up first.':'The press are still taking their coats off. You’re first.')
 if(sat.rehearsed)n(vi?'Fifty-eight seconds. Time to take a breath before the light goes green.':'The clerk’s stopwatch and yours agree to the second.')
 if(wed.filed)n(vi?'Margaret slips my corrected wording into the pack.':'Margaret has crossed out “originator” on the working copy. The original remains in CIVIC.')
 else if(vi)n('I can see “commissioned” upside down.')
 if(['Staff','Initialled'].includes(thu.hours))n('The clerk recognises her initials and waves the page through.')
 chair('Today’s recommendation concerns the permanent project. Interim accommodation would require a separate decision. No such decision is on today’s agenda.')
 if(fri.submitted&&fri.rider){clerk(fri.rider);chair('Does that change your recommendation?')}
 seconds=60
 if(vi)ask('opening7','An opening sentence for the record?',[
  ['Site','I don’t want the Crown used for accommodation. I want the council to find another site and tell us what it will cost.'],
  ['Consider','If it’s warm, safe and people have a say in where they go, I’d consider it. Ask us that question separately.'],
  ['Survey','I can’t tell you whether the site’s suitable. You haven’t given us the survey.'],['Pass','Go straight to the recommendation.']])
 else if(sat.curiosity>=2||thu.selfAwareness>=2){
  ask('opening7','Before the recommendation',[
   ['Separate','The brochure gives us a building. The tender reply gives us no date. Can we take the centre and the intervening use separately?'],['Pass','Go straight to the recommendation.']])
  if(c.opening7==='Separate')n('I want the ramp. I’d also like to know who’s paying for it. Can we have two votes?')
 }
 seconds=42
 const motions:[string,string][]=[['A',vi?'Approve the centre. Put staffed access in the agreement.':'Build the centre. If you want an interim use, put it to us separately.']]
 if(sat.motions[1].ready)motions.push(['B',vi?'Keep the building. Enter the bookings and petition together.':'Here are the bookings and signatures. Please consider the cost of moving the people who already use the place.'])
 if(sat.compared)motions.push(['C',vi?'Pause the award. Put the declaration beside the service schedule.':'The schedule names your adviser. The register records a payment. Why was the declaration missing when we were asked to choose?'])
 if(motions.length===1)motions.push(['Object',vi?'Record my objection. I haven’t got the papers to move an alternative.':'I’m against demolition. Please record that even if I can’t move an amendment.'])
 if(!vi)motions.push(['Abstain','I’ll abstain. Please count me in the room.'])
 ask(k+'MOTION','What do you ask the chair to do?',motions,'One recommendation')
 seconds=24
 switch(d.motion){
  case 'Abstain':clerk('Present, no vote.');break
  case 'Object':if(vi)v('Please leave the word “against” in. '+(fri.reverse?'I went to some trouble to get it on the form.':'It wasn’t on the form.'))
   else clerk(sat.first?'Against. We’ll hear the other speaker before we put the motion.':'Against, motion carried.');break
  case 'A':
   if(vi){
    v('On Thursday I stood over a foil tray going cold at the foot of the stairs. We can keep saying Graham’s welcome. It’d be good if he could get in.')
    v(sat.schedule?'And if he gets in on Tuesday, who’s going to help him?':'Tell him which days somebody’ll be there before he pays the fare.')
   }else{chair('We can minute that request.');if(thu.hours==='Advice')n('Oliver slides his Wednesday booking across.')}
   break
  case 'B':
   if(vi)v('These are the people who say they want the room. These are the dates they actually used it. I’d like the buyer to say what a Thursday will cost.')
   chair('The buyer’s undertaking covers the frontage.')
   say(vi?'Violet':s.name,vi?'It’s going to be a tight squeeze on the window ledge.':'Can we put a table and twelve chairs on it?')
   break
  case 'C':
   if(vi)v('The adviser named here was paid by the preferred bidder. It was declared. You left the declaration out of our pack. I’d like the decision held until we’ve heard why.')
   chair(vi?'Are you alleging an offence?':'Are you asking us to find against the adviser?')
   say(vi?'Violet':s.name,vi?'I’m asking for the missing page.':'I’m asking you to pause the award and have somebody check the pack.')
 }
 seconds=10
 if(vi)n('The amber light comes on. I look past the microphone to the empty chair by the door.')
 ask(k+'QUOTE','What goes in the last line?',(vi?['Own','Bird','Chair']:['Question','Voice','Date']).map(id=>[id,quotes[id][0]]),'Ten seconds left')
 switch(d.quote){
  case 'Own':n(wed.response==='Deferred'?'I wait until she’s finished typing “preliminary”.':'The clerk starts a new line.');break
  case 'Chair':n('Someone at the door reaches for the chair, then stops.');break
  case 'Bird':n('I hold the flyer up by its corners with the number folded in.'+(c['V1.WING']==='Shown'?' The student in the second row turns their hand over.':''));break
  case 'Question':n('The clerk draws an arrow from page nine to page two.');break
  case 'Voice':n('Oliver puts a line through “unanimous”.'+(c['D1.REP']==='Delegate'?' He turns the page so you can check it.':''));break
  case 'Date':n('The chair looks towards the clerk. The clerk looks towards the calendar. The calendar advertises last year.')
 }
 art='cut7';seconds=0
 if(vi){say('Violet · unamplified','Can I have my original back?');n('The clerk slides it across. A staple has gone straight through the sky.')}
 else n('The light goes red. The clerk takes the microphone.')
 seconds=undefined
 if(!vi&&sat.first)secondRow()
 art='chamber7';place='Council chamber'
 if(vi&&sat.first)say('Student','I was at the consultation. There was only one question on the form.')
 if(!vi&&d.post<0)ask('echo7',prompt7,comments.map((t,i)=>[String(i),t]),'Echo · Mental Health Awareness')
 chair(endings[d.outcome].decision)
 if(d.streak)say(d.streak,d.post===0?'Held every fashionable opinion at precisely the correct moment.':'Disagreed with everyone in exactly the same way.')
 epilogue(s,lines,record,d,wed,thu,fri,sat)
}
