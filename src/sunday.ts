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
 Nerve:['I am.','Participant utilised the full allocation of speaking time.'],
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
 const enhanced=!vi&&s.hearingSkills
 const [reason,empathy,rhetoric,nerve,cynicism,absurdity]=s.points
 const hold=enhanced&&nerve>=2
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
 if(!vi&&sat.kept)witnesses.push(['Totals','Clerk, will you enter the anonymous totals without the names?'])
 witnesses.push(['Alone',vi?'I’ll do this bit myself.':'I’ll speak for myself.'])
 ask(k+'WITNESS',vi?'Who stands with me?':'Who can answer a question?',witnesses)
 switch(d.witness){
  case 'Totals':
   clerk(tue.visit==='Pub'?'Thursday lunches, including the meals taken downstairs. I’ll enter the full count without the names.':'The delivery log puts the van here at eight fifteen. The public sheet rounds that down to eight. I’ll enter the exact times without the names.')
   n('The clerk draws a line through the space for a signature and initials it herself.')
   break
  case 'Yusuf':
   say('Yusuf',vi?'I can tell you about our van. You’ll have to ask the others about theirs.':'Eight fifteen, except when you send someone to count it. Then it’s early.')
   if(fri.bay)n(fri.earlyBay||!vi?'Yusuf reads the exemption reference into the record.':'Yusuf gives Friday’s submission date.')
   break
  case 'Oliver':
   if(enhanced&&thu.proof==='Reason'&&sat.schedule){
    n('Oliver unfolds Thursday’s leaflet. Wednesday is on the outside.')
    say('Oliver','Staffed help guaranteed on Wednesdays, ten till twelve. The building’s open five days. Those are two different promises.')
   }else{
    if(enhanced&&thu.proof==='Rhetoric')say('Oliver','I can answer for the hours. You’ll have to ask the author about the wording.')
    say('Oliver',sat.schedule?'Two hours of staffed help. Wednesday, ten till twelve.':vi?'I’ve asked for a guarantee in writing.':'I can guarantee I asked.')
   }
   break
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
 if(s.deadlines&&fri.slot==='Refused')n(vi?'The reporter has left a paper cup on her chair. I can see the little half-moon where she drank from it.':'The last reporter slips out as your name is called. The chair starts the clock.')
 if(sat.rehearsed)n(vi?'Fifty-eight seconds. Time to take a breath before the light goes green.':'The clerk’s stopwatch and yours agree to the second.')
 if(wed.filed)n(vi?'Margaret slips my corrected wording into the pack.':'Margaret has crossed out “originator” on the working copy. The original remains in CIVIC.')
 else if(vi)n('I can see “commissioned” upside down.')
 if(['Staff','Initialled'].includes(thu.hours))n('The clerk recognises her initials and waves the page through.')
 chair((fri.minutes==='Check'?'Six empty chairs have been removed from Friday’s attendance figure. Thank you. ':'')+'Today’s recommendation concerns the permanent project. Interim accommodation would require a separate decision. No such decision is on today’s agenda.')
 if(fri.submitted&&fri.rider){clerk(fri.rider);chair('Does that change your recommendation?')}
 seconds=60
 if(vi)ask('opening7','An opening sentence for the record?',[
  ['Site','I don’t want the Crown used for accommodation. I want the council to find another site and tell us what it will cost.'],
  ['Consider','If it’s warm, safe and people have a say in where they go, I’d consider it. Ask us that question separately.'],
  ['Survey','I can’t tell you whether the site’s suitable. You haven’t given us the survey.'],['Pass','Go straight to the recommendation.']])
 else if(enhanced){
  const openings:[string,string][]=[
   ['Separate','Could the minutes say which use of the building we’re voting on?'],
   ['Pass','Go straight to the recommendation.']]
  if(reason>=2&&sat.schedule)openings.push(['Reason','Would you put the opening hours and the staffed hours on separate lines?'])
  if(empathy>=2)openings.push(['Empathy',thu.proof==='Empathy'?'Graham asked me to collect a paper form. Could I have one, please?':'If somebody wants a paper form, where do they go?'])
  if(rhetoric>=2)openings.push(['Rhetoric','You’ve asked us about two uses of the building and given us one box.'])
  if(cynicism>=2&&sat.declaration)openings.push(['Cynicism','Who decided which declarations of interest went into our pack?'])
  if(absurdity>=2)openings.push(['Absurdity','I was extremely satisfied.'])
  ask('opening7','Before the recommendation',openings)
  switch(c.opening7){
   case 'Separate':
    if(thu.selfAwareness>=2&&thu.statement)say(s.name,'I gave my answer about the permanent centre. That’s as far as it goes.')
    else if(sat.curiosity>=2)say(s.name,'The brochure shows the centre. The tender reply gives no date for handing it over.')
    clerk('Permanent centre only. I’ll put it in the heading.')
    break
   case 'Reason':
    if(thu.proof==='Reason'&&d.witness!=='Oliver')n('You turn the fold of Thursday’s leaflet towards the clerk.')
    clerk('Monday to Friday. And below that, Wednesday, ten till twelve.')
    chair('So help will be available throughout the week.')
    say(s.name,'The building will. I’m sure the building will be excellent.')
    n('The clerk stops typing.')
    clerk('Shall I leave the two lines in?')
    chair('If you feel you must.')
    n('She puts a little more space between them.')
    break
   case 'Empathy':
    if(thu.proof==='Empathy'){
     chair('So you’re speaking on behalf of Graham?')
     say(s.name,'Only as far as the stationery’s concerned.')
     n('The clerk reaches under the desk and hands you a form.')
     clerk('Would he like a hand with it?')
     say(s.name,'I’ll ask him.')
    }else{
     clerk('There’s a request form on the website.')
     n('You wait. The clerk looks at the stack by her elbow.')
     clerk('Or here, I suppose.')
     n('She moves the stack to the public side of the desk.')
    }
    break
   case 'Rhetoric':
    chair('Both form part of a single strategic vision.')
    say(s.name,'Then I should be delighted to support half the vision.')
    chair('Which half?')
    say(s.name,'Precisely.')
    n('The chair takes off his spectacles.')
    chair('For the avoidance of doubt, today’s vote concerns the permanent centre alone.')
    break
   case 'Cynicism':
    if(thu.proof==='Cynicism')n('On the back of Thursday’s leaflet Oliver has underlined a question mark twice. You start with the paperwork.')
    clerk('Democratic Services compiled the pack.')
    say(s.name,'Would you put their name next to the missing page?')
    chair('It’s rather difficult to annotate a page that isn’t there.')
    say(s.name,'You could put it in the minutes.')
    n('The clerk types “Democratic Services”. Nobody offers to spell it for her.')
    break
   case 'Absurdity':
    n(thu.proof==='Absurdity'?'Oliver writes “demand management” in the margin of his agenda. He still doesn’t laugh.':'Oliver turns towards you.')
    chair('With the proposal?')
    say(s.name,'With the space on the back of the form.')
    clerk('That wasn’t one of the options.')
    say(s.name,'No. That’s what I liked about it.')
    n(fri.reverse?'The clerk turns your return over. There, under “Other”, is your objection.':'The clerk turns a spare form over. For a moment the whole committee is looking at a blank page.')
    break
  }
 }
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
   else clerk(sat.first?'Against. We’ll hear the other speaker before we put the motion.':'Against. Your objection will be recorded.');break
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
 if(hold){
  seconds=17
  chair('I think we’ve understood the substance of your—')
 }else seconds=10
 if(vi)n('The amber light comes on. I look past the microphone to the empty chair by the door.')
 const closing:[string,string][]=(vi?['Own','Bird','Chair']:['Question','Voice','Date']).map(id=>[id,quotes[id][0]])
 if(hold)closing.push(['Nerve','I’ve got seventeen seconds left.'])
 ask(k+'QUOTE','What goes in the last line?',closing,hold?'Seventeen seconds left':'Ten seconds left')
 if(d.quote!=='Nerve')seconds=10
 switch(d.quote){
  case 'Nerve':
   chair('I’m quite aware of that.')
   say(s.name,'Good.')
   n(thu.proof==='Nerve'?'On Thursday you waited for a recorded voice to finish. Today the chair is waiting for you.':'The chair’s hand is still on the switch.')
   chair('Would you care to use them?')
   say(s.name,quotes.Nerve[0])
   lines.push({day:7,place,time,art,seconds,hold:true,who:'At the lectern',text:'Somewhere behind you, a chair creaks. The chair takes his hand off the switch.'})
   break
  case 'Own':n(wed.response==='Deferred'?'I wait until she’s finished typing “preliminary”.':'The clerk starts a new line.');break
  case 'Chair':n('Someone at the door reaches for the chair, then stops.');break
  case 'Bird':n('I hold the flyer up by its corners with the number folded in.'+(c['V1.WING']==='Shown'?' The student in the second row turns their hand over.':''));break
  case 'Question':n('The clerk draws an arrow from page nine to page two.');break
  case 'Voice':n('Oliver puts a line through “unanimous”.'+(c['D1.REP']==='Delegate'?' He turns the page so you can check it.':''));break
  case 'Date':n('The chair looks towards the clerk. The clerk looks towards the calendar. The calendar advertises last year.')
 }
 art='cut7';seconds=0
 if(vi){say('Violet · unamplified','Can I have my original back?');n('The clerk slides it across. A staple has gone straight through the sky.')}
 else n(d.quote==='Nerve'?'The light goes red of its own accord. For once, nobody speaks for you.':'The light goes red. The clerk takes the microphone.')
 seconds=undefined
 if(!vi&&sat.first)secondRow()
 art='chamber7';place='Council chamber'
 if(vi&&sat.first)say('Student','I was at the consultation. There was only one question on the form.')
 if(!vi&&d.post<0)ask('echo7',prompt7,comments.map((t,i)=>[String(i),t]),'Echo · Mental Health Awareness')
 chair(endings[d.outcome].decision)
 if(d.streak)say(d.streak,d.post===0?'Held every fashionable opinion at precisely the correct moment.':'Disagreed with everyone in exactly the same way.')
 epilogue(s,lines,record,d,wed,thu,fri,sat)
}
