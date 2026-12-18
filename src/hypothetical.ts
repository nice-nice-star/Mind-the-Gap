import {script,type Run} from './story.ts'
import {sundayState} from './sunday.ts'
import {fridayState} from './friday.ts'

type Outcome='A'|'B'|'C'
type Previous={outcome:Outcome,name?:string,reverse?:boolean,streak?:string}
export type Completion={violet?:Outcome,student?:Outcome,latest?:Outcome,count?:number,previous?:Previous}
export type ColdOpen={at:number,trial:number,both:boolean,previous:Previous}

function previous(s:Run):Previous{
 const {outcome,streak}=sundayState(s)
 return {outcome,name:s.name,reverse:fridayState(s).reverse,streak}
}
function count(a:Completion){
 return a.count??(a.violet&&a.student?2:a.latest?1:0)
}
export function finish(a:Completion,s:Run):Completion{
 const p=previous(s)
 return {...a,[s.violet?'violet':'student']:p.outcome,latest:p.outcome,previous:p,
  count:Math.max(count(a),s.trial??1,a[s.violet?'student':'violet']?2:1)}
}

// The original archive only kept outcome letters. Never borrow from an unfinished week.
export function recover(a:Completion,slots:(Run|null)[]):Completion{
 if(!a.latest||a.previous)return a
 const matching=slots.filter((s):s is Run=>!!s&&s.choices.chapter==='Sunday'
  &&a[s.violet?'violet':'student']===a.latest&&sundayState(s).outcome===a.latest
  &&script(s)[s.at]?.who==='End of Sunday')
 const found=matching.sort((x,y)=>y.stamp-x.stamp)[0]
 if(found)return {...a,previous:previous(found)}
 if(a.violet===a.latest&&a.student!==a.latest)return {...a,previous:{outcome:a.latest,name:'Violet Mercer'}}
 return a
}

// Freeze all callbacks when the new game is confirmed. Loading a slot never consults a later archive.
export function beginWeek(s:Run,a:Completion){
 if(!a.latest)return
 s.trial=count(a)+1
 s.coldOpen={at:0,trial:s.trial,both:!!(a.student&&a.violet),previous:a.previous??{outcome:a.latest}}
}

export type Shot='office'|'wide'|'bell'|'vale'|'desk'|'alone'|'file'|'title'
export type Cue='paper'|'cup'|'phone'|'clock'|'pen'
type Line={speaker:string,text:string,shot:Shot,cue?:Cue}
export function conversation({previous:p,both,trial}:ColdOpen):Line[]{
 const lines:Line[]=[]
 const line=(speaker:string,text:string,shot:Shot,cue?:Cue)=>lines.push({speaker,text,shot,cue})
 const bell=(text:string,shot:Shot='bell',cue?:Cue)=>line('Arthur Bell',text,shot,cue)
 const vale=(text:string,shot:Shot='vale',cue?:Cue)=>line('Sir Edmund Vale',text,shot,cue)
 const pause=(text:string,shot:Shot,cue:Cue)=>line('',text,shot,cue)
 pause('A Hypothetical Conversation','office','clock')
 bell('Sir Edmund, may I ask you a hypothetical question?','wide')
 vale('Certainly, Arthur. Those are generally the safest kind.')
 bell('Supposing the public were opposed to the redevelopment.')
 vale('Are they?')
 bell('Well, we don’t know yet.')
 vale('Excellent. Do go on.','wide','cup')
 bell('Supposing, hypothetically, that we consulted the public and discovered that the public didn’t want what we were proposing to give them.')
 vale('Then we should have to reconsider.')
 bell('The proposal?')
 vale('The consultation.','wide')
 pause('Arthur consults the questionnaire.','desk','paper')
 bell('There doesn’t appear to be a box marked “No”.')
 vale('No.')
 bell('No, there isn’t?')
 vale('Precisely.')
 bell('But how can we establish whether people approve of something if we don’t give them the opportunity to disapprove of it?','wide')
 vale('Arthur, the purpose of a consultation is to establish the extent of public support.')
 bell('And opposition?')
 vale('That would be a different consultation.')
 pause('Arthur turns the form over.','desk','paper')
 if(p.reverse){
  bell('Supposing somebody were to write “Against demolition” on the reverse of the questionnaire.')
  vale('That’s a remarkably specific hypothesis, Arthur.')
  bell('Thank you, Sir Edmund.')
  vale('It wasn’t a compliment.','wide')
 }else{
  bell('What if somebody writes “No” on the back?')
  pause('Sir Edmund puts down his cup.','desk','cup')
  vale('Has somebody written “No” on the back?')
  bell('Hypothetically.')
 }
 vale('Then, hypothetically, we shall be very interested to hear what they have to say.')
 bell('And practically?')
 vale('We shall be very interested to establish why they wrote it on the back.','wide')
 if(p.outcome==='C'){
  bell('And supposing an independent inquiry found that we had acted improperly?')
  vale('Then we should appoint an independent person to establish how the inquiry came to that conclusion.')
  bell('Would that be another inquiry?')
  vale('A review.')
  bell('Of the inquiry?')
  vale('Of its independence.','wide')
 }else if(p.outcome==='B'){
  bell('Let’s say the residents have saved their public house.')
  vale('Splendid.')
  bell('They can no longer afford to drink in it.')
  vale('Then we have also made a useful contribution to public health.','wide')
 }else{
  bell('Suppose we open the computer service for just two hours a week.')
  vale('On Wednesdays, I believe.')
  bell('What do we tell the people who come on Thursday?')
  vale('That they’re six days early.','wide')
 }
 pause('The telephone rings.','desk','phone')
 bell('It’s the college, Sir Edmund. They’re asking whether the students are free to express their own opinions.','wide')
 vale('Of course they are.')
 bell('All of them?')
 vale('Preferably one at a time.')
 if(p.streak==='A Man for All Seasons'){
  bell('This particular student agreed with every position we took.','desk','paper')
  vale('An exceptionally well-balanced young person.')
  bell('Even when we reversed our position?')
  vale('Particularly then.')
 }else if(p.streak==='Independent, Apparently'){
  bell('This one disagreed with us on every occasion.','desk','paper')
  vale('A most independent mind.')
  bell('Even when we agreed with them?')
  vale('A rather dependent form of independence.')
 }
 if(both){
  bell('The Duplicate Participation Review has sent these two accounts back.','desk','paper')
  vale('Do they agree?')
  bell('No, sir. We’ve checked them both. They’re both accurate.')
  vale('Then I should send them back separately.')
 }
 if(trial>=3){
  bell('We’ve had another application from the same individual.','wide')
  vale('Again?')
  bell('With a slightly different personality.')
  vale('Ah. Higher education.')
 }
 bell('There is one other matter, Sir Edmund.','wide')
 vale('Yes?')
 bell('Supposing somebody were to go back to the beginning of the week.')
 vale('I’m sorry?')
 bell('Knowing everything that was going to happen, they might make entirely different decisions.')
 vale('How very interesting.')
 bell('Wouldn’t that rather defeat the purpose of the exercise?')
 vale('On the contrary, Arthur.')
 bell('Sir Edmund?')
 vale('The first time, we discover what they think.')
 pause('He takes a sip of tea.','desk','cup')
 vale('The second time, we discover what they think we want them to think.')
 pause('Silence.','wide','clock')
 bell('And the third time?')
 vale('By then, they’re practically members of the Civil Service.')
 pause('Arthur leaves. Sir Edmund opens a folder.','alone','paper')
 pause('He takes up his pen.','file','pen')
 pause('Your opinion matters.','title','clock')
 return lines
}
