import type {Point} from "./replay.ts"
import type {ColdOpen} from './hypothetical.ts'
import {sunday} from './sunday.ts'
import {saturday} from './saturday.ts'
import {friday} from './friday.ts'
import {thursday,thursdayState} from './thursday.ts'
import {wednesday,wednesdayState} from './wednesday.ts'
import {tuesday,tuesdayState,chats,replies} from './tuesday.ts'
export const fields=[
  ['Family finances','Irregular wages','Steady wages','Family business'],
  ['Upbringing','Greyford','Elsewhere in Britain','Outside Britain'],
  ['Cultural ties','Local music','Community volunteering','Family traditions']
]
export const skills=['Reason','Empathy','Rhetoric','Nerve','Cynicism','Absurdity']
export const presets={Reporter:[3,2,1,2,1,1],'Local wit':[1,1,2,1,2,3]}
export const echo=['Everyone gets a say.','Ask the regular users first.','Who decided that?','Skip']
export function newRun(violet=false){
  return {version:1,registerPickup:true,deadlines:true,printRoom:true,hearingSkills:true,silenceLeft:17,violet,name:violet?'Violet Mercer':'Alex Taylor',title:'',background:violet?[0,0,0]:[1,0,0],points:[...presets.Reporter],choices:{} as Record<string,string>,at:0,post:-1,stamp:0}
}
export type Run=ReturnType<typeof newRun> & {trial?:number,coldOpen?:ColdOpen,pointsInTime?:Point[]}
type Option=[string,string, string?]
export type Exhibit = "a" | "b" | "pair" | "front" | "booking" | "back" | "diary" | "notice" | "crop" | "full" | "schedule" | "declaration" | "press" | "bulletin" | "sketch" | "trio" | "slips" | "survey" | "copy" | "gazette" | "summons" | "placards" | "hearing"
export type Beat={day?:2|3|4|5|6|7,seconds?:number,hold?:boolean,projection?:string,panel?:'black'|'card'|'bird'|'report'|'paper'|'postcard',exhibit?:Exhibit,place:string,time:string,art:string,who:string,text:string,key?:string,options?:Option[],decision?:string,record?:boolean}
export function script(s:Run){
 const c=s.choices, lines:Beat[]=[]
 let place='College reception',time=s.violet?'09.24':'09.17',art='desk'
 function move(t:string,p:string,a:string){time=t;place=p;art=a}
 function say(who:string,text:string,record=false){lines.push({who,text,place,time,art,record})}
 function show(exhibit:Exhibit){ lines[lines.length-1].exhibit=exhibit }
 const n=(text:string)=>say(s.violet?'Violet · private':'Notebook',text)
 const m=(t:string)=>say('Margaret',t),o=(t:string)=>say('Oliver',t),v=(t:string)=>say('Violet',t),u=(t:string)=>say(s.violet?'Student':s.name,t)
 function ask(key:string,text:string,options:Option[],who='Your choice'){
   const pick=options.find(x=>x[0]===c[key]&&!x[2])
   lines.push({who,text,key,options,place,time,art,decision:pick?.[1]})
   if(!pick)throw pause
 }
 const pause={}
 try {
 if(s.violet){
 n('The student ahead of me leaves with a card still warm from the machine. There’s a little rectangle where their face ought to be. I look down at mine. Same.')
 m('They develop in a minute. Mind you keep yours separate. We had two lads in last year came out as each other.')
 say('CIVIC','Tell us about an activity you undertake outside college.')
 n('The box is big enough for a sentence. Dad and I have got thirty-six hours on tape and half a biscuit tin of little slips saying who’s happy for me to play what.')
 ask('V1.FORM','What goes in the box?',[
 ['Work','I record people who worked at the yard.'],['Music','I help put gigs on upstairs at the Crown.'],['Query','I’d like to know who reads this.']])
 if(c['V1.FORM']==='Work')n('The printer gives me a badge that says INDUSTRY LIAISON. Dad’ll want to know if there’s a pension.')
 else m(c['V1.FORM']==='Music'?'Oh, good. You might know where our extension lead’s got to.':'At present, me. If you put that in the box, quite a few of us.')
 move('12.40','College corridor','corridor')
 n('A photocopy of Greyford Connect, the council’s new proposal, curls away from the glass. A white rectangle occupies the corner where the pub should be.');show('b')
 o('We’ve got until Friday to put in what we’d like in the new place.')
 v('Could we have the old place in it?')
 o('Have you ever tried getting a wheelchair round that first turn on the stairs?')
 n('I have. We took the wheels off. It took three of us to put them back on and by then Graham had gone home.')
 n('I pull up the picture the club keeps on its website. The Library. Four years ago they were going to put the books downstairs. Dad kept renewing his books on the strength of it.');show('a')
 o('That grant fell through. This one’s got a budget.');show('pair')
 v('Has it got a date?')
 ask('V1.ASK','Which question do I leave with Oliver?',[
 ['Lunch','Find out what happens to the Thursday lot.'],['Hours','How many hours will there be someone at the computers?'],['Name','Can you leave my name off your statement till I’ve read it?']])
 if(c['V1.ASK']==='Lunch')n('He writes THURSDAY in the margin of his speech. “There’s a room here we might get.”')
 else if(c['V1.ASK']==='Hours')n('He draws a neat line under available. “I thought that meant staffed.” He reads it again.')
 else n('He takes his thumb off the second page. I’m third down.')
 move('16.12','Greyford Quay','hands')
 n('Eight minutes on the display. Rain ticking on the metal seat.')
 n('Dad did the cranes. I drew the bird. We never did agree which way it was going.');show('front')
 n('Ink has come off on my thumb. I leave it there.')
 n('I fold the bird along its wing. Another student edges under the dry bit of the roof.')
 u('Is that tonight?')
 v('You’ve missed it by six years.')
 u('About right for this bus. Can I see the other side?')
 ask('V1.WING','Who gets to see the back?',[
 ['Shown','Turn it over. “Thursday. See the pencil?”'],['Read','I’ll read you the bit that matters. “Room paid up to the 14th.”'],['Closed','Sorry. It’s got our home number on it.']])
 if(c['V1.WING']==='Shown'){n('I cover the telephone number with my thumb.');show('booking');u('Every Thursday?');v('That’s what I’m going to find out.')}
 else if(c['V1.WING']==='Read'){u('Fourteenth of what?');v('Exactly.')}
 else {u('Fair enough.');n('They shift along so the drip lands between us.')}
 move('21.08','Bedroom','room')
 n('On the back, in Dad’s pencil, “Thu 14 Oct · upstairs · paid. Then weekly.” Underneath in a different hand, “Leave one chair by the door.”');show('back')
 n('I ring the pub. The answerphone plays half the first verse of a song I remember being much better. I ask if they’ve still got the book.')
 say('CIVIC','Your participation record is ready.',true)
 n('The badge develops. It’s me, with my eyes shut.')
 }else{
 n('A ticket reads 41. The sign above Margaret reads 43.')
 m('You’re early.');u('Have I missed my number?');m('No, love. We’re a little ahead of ourselves.')
 n('She opens the printer. The sign goes back to 38.')
 m('Would you be willing to represent the college at the consultation on Friday?')
 u('What are they consulting us about?');m('The Crown & Anchor. They’re thinking of putting a computer room there.')
 u('We’ve got a computer room.');m('We have. That’s where we’re keeping the chairs for Friday.')
 ask('D1.REP','In what capacity?',[
 ['Delegate','All right. Can I ask the other students first?'],['Individual','I’d sooner speak for myself.'],['Reader','Could I see the proposal before I decide?'],['Chairs','Can I represent the chairs? They’re already in the room.',s.points[5]<2?'Absurdity 2 required':'']])
 const role=c['D1.REP']
 if(role==='Delegate'){
 m('Please do. If you could let us know what they think by Thursday, we’ll have the minutes ready.')
 ask('reason','Anything to add?',[['Idealist','Nobody should be left out.'],['Pass','Leave it there.']])
 }else if(role==='Individual')m('Lovely. I’ll put you down as an individual delegation.')
 else if(role==='Reader')m('Certainly. Would you prefer the short version or the one with the figures?')
 else {m('Only if one of them seconds you.');n('She pushes the spare one out with her foot.')}
 n('The card comes out blank where your face should be.')
 m('Keep that out of the rain till your face comes through.')
 move('09.24','College corridor','corridor')
 n('A woman in a dark coat takes your place. Out in the corridor Oliver flips between two pictures.');show('pair')
 o('That was The Library. They lost the grant. This one’s Greyford Connect. Everyone calls it the Hub.');show('pair')
 n('The people in the pictures have changed their clothes. The little girl on the bicycle hasn’t aged a day.');show('pair')
 o('If we can get six computers in there, nobody has to do a housing application on a phone again.')
 n('Everyone else has got a pen out. I borrow one.')
 ask('pitch','Oliver holds out a clipboard.',[['Defended','Then let’s get it built.'],['Copy','Can I borrow a copy?'],['Refuse','I’m not signing just because the others have.'],['Pass','Hand back the pen.']])
 move('16.12','College gates','street')
 ask('D1.VISIT','Where will you spend the afternoon?',[['Shelter','Try the bus.'],['College','Ask Oliver to show you the computer room.']])
 if(c['D1.VISIT']==='Shelter'){
 move('16.12','Greyford Quay','bird')
 n('She folds the bird along its wing. The display still says eight minutes.');show('front')
 u('Is that tonight?');v('You’ve missed it by six years.');u('About right for this bus.')
 ask('flyer','The paper is coming apart at the fold.',[['Seen','Can I see the other side?'],['Photo','May I take a photograph?'],['Pass','Wait in silence.']])
 if(c.flyer==='Seen'){n('You pocket your phone. She turns the pencil line towards you, thumb over the number.');v('Thursday. See the pencil?');show('booking');u('Every Thursday?');v('That’s what I’m going to find out.')}
 if(c.flyer==='Photo'){v('Sorry. It’s got our home number on it.');u('Fair enough.')}
 n('You tell her what Oliver said.');v('Six computers. Lovely. How many flats?')
 n('I want to ask him that. I also want to know what happened to the computer room we’ve already got.')
 ask('reply','What do you say?', [['Questioned','How many, indeed?'],['Computers','I still want the computers.'],['Pass','Say nothing.']])
 n('She moves her bag off the dry seat.')
 ask('caption','A note for yourself?',[['Admiration','I thought she was brilliant.'],['Pass','Leave the page blank.']],'Private diary')
 }else{
 move('16.12','Computer room','desk')
 n('Oliver unlocks the computer room. The chairs are stacked six high. One monitor is on. It says “Please take a seat”.')
 o('I helped a lad appeal his housing decision in here. The form gave him ten minutes. It took us eleven to get the keyboard out of the cupboard.')
 ask('reply','Oliver waits.',[['Questioned','Will the new place have anyone to get the keys?'],['Speech','Put that in your speech.'],['Pass','Let him think.']])
 if(c.reply==='Speech')n('He writes down eleven.')
 }
 move('21.00','Bedroom','room')
 say('Chatter','Oliver sends a scan of a consultation entrance notice.')
 if(s.background[1]===0){n('You remember the side door behind the bins.');u('That entrance has a step. Put the side one on as well.')}
 if(s.background[1]===1){u('Our council sent a stamped envelope. Where do the replies go here?');o('Good question. Last year we got half of them back in the suggestion box at the baths.')}
 if(s.background[1]===2){u('What’s “leave of the chair”?');o('Permission to speak.');u('From the person?');o('Usually.')}
 if(c['D1.VISIT']==='Shelter'){
 ask('chat','A message to Violet before bed?', chats,'Chatter')
 if(c.chat!=='Pass')say('Violet · Chatter',replies[c.chat])
 }
 say('CIVIC','Your participation record is ready.',true)
 if(role!=='Reader'){
 const correction=role==='Delegate'?'I offered to ask.':role==='Individual'?'I offered to speak.':'That was a joke.'
 ask('D1.NOTE','Would you like to add a correction?',[['Correct',correction],['Leave','Leave it for now.']],'CIVIC')
 if(c['D1.NOTE']==='Correct')say('CIVIC',role==='Individual'?'Your offer to speak has been added to the record of your refusal.':'Your clarification has been added to the original entry.',true)
 else n('The little red dot stays on the envelope. You turn the phone over. There’s a much smaller one on the back.')
 }
 if(c.pitch==='Defended'&&c.reply==='Questioned')n('I should probably read the proposal. I put it under the kettle so I’ll have to. By ten I’ve learnt to make tea left-handed.')
 if(c.reason==='Idealist')n('There are enough chairs. Surely we can start there.')
 if(s.post<0)ask('evening','Give every resident a say in the new centre.',echo.map((t,i)=>[String(i),t]),'Echo · Community Inclusion')
 }
 say('End of Monday','Welcome, Citizen')
 if(['Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'].includes(c.chapter))tuesday(s,lines,pause)
 if(['Wednesday','Thursday','Friday','Saturday','Sunday'].includes(c.chapter))wednesday(s,lines,pause,file(s,lines).concern)
 if(['Thursday','Friday','Saturday','Sunday'].includes(c.chapter))thursday(s,lines,pause)
 if(['Friday','Saturday','Sunday'].includes(c.chapter))friday(s,lines,pause)
 if(['Saturday','Sunday'].includes(c.chapter))saturday(s,lines,pause)
 if(c.chapter==='Sunday')sunday(s,lines,pause,file(s,lines))
 }catch(e){if(e!==pause)throw e}
 return lines
}
export function file(s:Run,lines=script(s)){
 const first=lines.find(x=>x.key===(s.violet?'V1.FORM':'D1.REP'))
 const entry=first?.decision,role=s.choices[first?.key||'']
 const summary:Record<string,string>={
 Work:'Maintains a register of former employees.',Music:'Organises meetings above licensed premises.',Query:'Requests wider circulation.',
 Delegate:'Mandate secured from student body.',Individual:'Student has declined to represent peers. Alternative arrangements may be required.',Reader:'Awaiting papers.',Chairs:'Furniture delegate appointed.'}
 const correction=s.choices['D1.NOTE']==='Correct'?lines.find(x=>x.key==='D1.NOTE')?.decision:null
 const statement=tuesdayState(s).statement
 const second=statement?(s.choices.thread2==='Open'?'Queries electoral arrangements.':'Offers advice on decision-making powers.'):null
 const review=lines.find(b=>b.who==='CIVIC · Review')?.text
 const filed=!!review&&wednesdayState(s).filed
 const attachment=filed?(s.violet?'Circulated an earlier drawing.':'I first saw the crop on Tuesday evening.'):null
 const fourth=thursdayState(s)
 const thursdayPost=lines.some(b=>b.key==='thread4'&&b.decision)?fourth.statement:undefined
 const reversal=!!thursdayPost&&fourth.reversal
 const reverse=lines.some(b=>b.exhibit==='copy')&&s.choices[s.violet?'V5.FORM':'D5.FORM']==='Reverse'
 const concern=Number(reverse)+Number(reversal)+Number(!!entry&&role!=='Reader'&&!correction)+Number(!!statement)+Number(!!review&&!filed)
 return {entry,summary:summary[role],correction,statement,second,review,attachment,concern,thursdayPost,reversal,reverse}
}

// Derive Monday's consequences from the saved choices so replay never applies a modifier twice.
export function consequences(s:Run){
 const c=s.choices
 if(s.violet)return {activity:c['V1.FORM'],question:c['V1.ASK'],wing:c['V1.WING']}
 return {
  representative:c['D1.REP'],requested:c['D1.REP']==='Reader',
  margaretTrust:c['D1.REP']==='Chairs'?1:0,
  conformity:c.pitch==='Refuse'?1:2,idealism:c.reason==='Idealist',
  sawShelter:c['D1.VISIT']==='Shelter',seen:c.flyer==='Seen',
  admiration:c.caption==='Admiration',chat:c.chat,echo:s.post
 }
}

// Derive the collection from reached beats, including in pre-Files Monday saves.
// A booking glimpse never unlocks the second inscription.
export function collection(history:Beat[]):Exhibit[]{
 const seen=new Set(history.map(b=>b.exhibit))
 if(seen.has('trio')){seen.add('a');seen.add('b');seen.add('full')}
 const ids:Exhibit[]=[]
 if(seen.has('a')||seen.has('pair'))ids.push('a')
 if(seen.has('b')||seen.has('pair'))ids.push('b')
 if(seen.has('front'))ids.push('front')
 if(seen.has('back'))ids.push('back')
 else if(seen.has('booking'))ids.push('booking')
 for(const id of ['diary','notice','crop','full','bulletin','press','schedule','declaration','sketch','slips','survey','copy','gazette','summons','placards','hearing'] as const)if(seen.has(id))ids.push(id)
 return ids
}
