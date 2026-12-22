import type {Beat,Exhibit,Run} from './story.ts'

export const heritage=['Leave the Crown alone.','Even the stairs?','Who decided that?','Skip']
const views:Record<string,string>={
 Local:'Local people should always have the final say.',
 Duty:'There are some things a council ought to provide even if the street votes against them.',
 Open:'Who gets a vote if they haven’t got an address yet?'
}

export function tuesdayState(s:Run){
 const c=s.choices
 const key=s.violet?'V2.':'D2.'
 const visit=c[key+'VISIT'],source=c[key+'SOURCE']
 const archive=c['V2.TAPES']==='Archive'||c['D2.ARCHIVE']==='Archive'
 const bay=c[key+'BAY']==='Bay'
 return {visit,source,pledge:source==='Pledge',archive,bay,timed:c['V2.BAY']==='Timed',
   violetTrust:!s.violet&&archive?1:0,yusufTrust:!s.violet&&bay?1:0,
   statement:views[c.thread2],chat:c.chat2,post:Number(c.echo2??-1)}
}

export function tuesday(s:Run,lines:Beat[],pause:object){
 const c=s.choices,vi=s.violet,state=tuesdayState(s)
 const key=vi?'V2.':'D2.'
 let time='08.05',place='Bedroom',art='room'
 function move(t:string,p=place,a=art){time=t;place=p;art=a}
 function say(who:string,text:string,exhibit?:Exhibit){
   lines.push({day:2,who,text,time,place,art,exhibit})
 }
 function ask(key:string,text:string,options:[string,string][],who='Your choice'){
   const decision=options.find(([id])=>c[key]===id)?.[1]
   lines.push({day:2,key,time,place,art,who,text,options,decision})
   if(!decision)throw pause
 }
 const n=(text:string,id?:Exhibit)=>say(vi?'Violet · private':'Notebook',text,id)
 const v=(text:string)=>say('Violet',text)
 const y=(text:string)=>say('Yusuf',text)
 if(vi){
   say('Pub owner · Voicemail','Blue book’s under the short leg of the table on the landing. Bring something about as thick. And Vi? I’m telling them tonight. I’ve accepted an offer, subject to what the council decides.')
   say('Pub owner · Voicemail','I’d like a morning when I don’t have to come down and turn the beer on.')
   n('I had a whole speech ready for a property developer. I haven’t got one for a woman who wants a lie-in.')
   move('12.15')
   n('Two messages. The lunch club treasurer can let me in. Yusuf’s got the council’s proposed diversion and an actual van due.')
 }else{
   move('13.50','College corridor','corridor')
   n('The landlord wants the room measured before the sale. Yusuf wants somebody to stand at the other end of a proposed diversion. Both say it’ll take ten minutes.')
 }
 ask(key+'VISIT',vi?'One afternoon. Where do I go?':'Where will you be useful?',[
   ['Pub',s.deadlines?'Check the booking diary at the Crown (E1).':vi?'Take a paperback to the Crown.':'Hold the tape upstairs at the Crown.'],
   ['Street',vi?'Walk the delivery route with Yusuf.':'Walk from the loading bay to the shop.']
 ])
 const pub=state.visit==='Pub'
 if(pub){
   move('14.00','The Crown & Anchor','pub')
   if(vi){
     n('The table steadies on a prospectus for the college. First useful thing I’ve done with it.')
     if(c['V1.WING']==='Closed')n('I slip the flyer inside my coat before taking the photograph.')
   }else{
     v('Hold the end marked zero. Don’t move. You’re the only bit of this place I can rely on being straight.')
     n('The blue diary is holding up the table. You keep it level while she slips a prospectus underneath.')
   }
   n(vi?'Thursday 14 October. I trace twelve Thursdays in the blue diary. I cover the telephone column and photograph the dates.':
     (c.flyer==='Seen'?'The pencilled Thursday matches.':'You start with the first legible entry.')+' Twelve Thursdays. You photograph the page with the names covered.','diary')
   if(vi){
     say('Treasurer','Your dad always put a chair out for Graham. Meant well. Still had to get up the stairs to sit on it.')
     if(c['V1.WING']==='Shown')n('The student’s sent “Try the week after half term.” There’s a booking then too.')
     if(c['V1.WING']==='Read')say('Violet · Chatter','October.')
     ask('V2.TAPES','What happens to the tapes?',[
       ['Archive','Could you keep the cleared copies here till the college collects them?'],['Home','I’ll keep them together for now.']])
     if(state.archive)say('Treasurer','I’ll sign for twelve. Those two with the red dots go home with you. Here’s your receipt.')
     else n('I can just get the tin shut if I sit on it. The diary copy goes in my inside pocket.')
   }
 }else{
   move('14.00','High street','street')
   if(vi){
     n('Yusuf’s van is early. Under the proposal it can unload between seven and eight. The wholesaler opens at eight.','notice')
     y('Here. You be the driver. I’ll be the council.')
     n('He hands me an empty box, walks fifty yards and rings me to ask why I’m late.')
     ask('V2.BAY','What can I do about the diversion?',[
       ['Bay','Put the delivery times down. I’ll walk the request in.'],['Timed','Can I time the walk first?']])
     if(state.bay){
       say('Clerk','One copy for highways, one for you.')
       n('The carbon’s faint. I go over the reference in biro.')
     }else{
       n('Seven minutes empty. Eleven full.')
       y('And does your little watch do a week’s wages?')
     }
   }else n('Yusuf hands you an empty box and sets off with the full one. You swap halfway. The road gets considerably longer. He gives you the diversion notice.','notice')
 }
 if(!vi){
   move('14.25')
   ask('thread2','If the people who live here vote against the permanent centre, should that settle it?',[
     ['Local',views.Local],['Duty',views.Duty],['Open',views.Open],['Pass','Leave the thread without replying.']
   ],'Violet · Public college thread')
   move('14.40')
   n(pub?'A club volunteer has totalled the weekly lunches.':'A relief driver has listed actual delivery times.')
   ask('D2.SOURCE','You can use the figures. I’m still trying to get next week’s shifts. Can we be clear what you’ll say if they ask who did the counting?',[
     ['Pledge','They can have the figures. Nobody gets your name from me.'],['Public','Could I use the public sheet instead?']
   ],pub?'Club volunteer':'Relief driver')
   say('Source · Chatter',state.pledge?'Right. I’ll leave the times in. Only the anonymous totals can go public.':'Of course. It’s rounded to the nearest hour. Apparently we all finish at once.')
   move('15.10')
   if(pub){
     v('The library will take twelve recordings. Two people said I could keep theirs at home. Would you mind reading the dots while I pack?')
     ask('D2.ARCHIVE','Can you help with the collection?',[
       ['Archive','Red stays here with you. I’ll take the receipt.'],['Pending','I can’t take them today. Leave me the collection number.']])
     if(state.archive)n('You count twelve aloud. She counts them again under her breath.')
     else n('“Saturday will do.” She writes on the back of your hand. The six prints backwards on your cheek that night.')
   }else{
     y('The new unloading hour ends at eight. Guess when the wholesaler opens.')
     ask('D2.BAY','What about the loading bay?',[
       ['Bay','Eight. Shall we put in for an exemption?'],['Pending','Can I keep the notice till Friday?']])
     if(state.bay)n('He signs. The clerk stamps the copy hard enough to leave the date on the desk.')
     else y('Keep it off the internet. The number at the bottom’s the till.')
   }
 }
 move('18.30','Bedroom','room')
 say('Greyford Gazette','Crown & Anchor owner accepts offer subject to council decision.')
 if(vi){
   n('A scan arrives from the treasurer. I recognise the turn in the stairs. Where we usually put the drums there’s a row of little beds. The picture stops at a crease.','crop')
   n('I count them twice. Thirty-six. I check the stair again. I don’t ask what’s on the other side of the fold.','crop')
   say('Treasurer · Chatter','Came with a request for a price to store our tables. Keep me out of the papers, will you? My sister’s the one selling.')
   ask('V2.SOURCE','Set the terms before posting.',[
     ['Pledge','I won’t tell anyone who sent it. May I put the drawing up?'],['Club','Could the club sign it off as a group?']])
   if(!state.pledge)move('18.44')
   say('Treasurer · Chatter',state.pledge?'Aye. Just the drawing.':'Use “Thursday Lunch Club, supplied copy”. No names, mind.')
 }else{
   n('Underneath the statement the college has put a photograph of the stairs.')
   const [question,reply]=[
     ['I recognise that torn poster. They used to pay the support band in chips.','Only if the kitchen was open.'],
     ['Who’s taking the Thursday dinners downstairs?','Whoever finishes first.'],
     ['Whose pictures are on the wall?','People who knew to get in front of the camera. We’ve got tapes of some of the others.']
   ][s.background[2]]
   say(s.name+' · Chatter',question)
   say('Violet Mercer · Chatter',reply)
 }
 move('19.06')
 say('Echo · Violet Mercer','Apparently this is what a community centre looks like now. Thirty-six beds. No library. No community room. Must be a very different sort of community.'+(state.source==='Club'?'\n— Thursday Lunch Club, supplied copy':''),'crop')
 say('Echo · Reply','So they’ve signed for thirty-six, then?')
 say('Echo · Violet Mercer','Looks settled to me.')
 if(vi)n('The first share’s from a man who used to come for the dominoes. By ten he’s got a date for demolition and I’ve apparently been inside the building with a tape measure.')
 move('22.00')
 say('Echo · Unverified repost','Permanent asylum hostel. Contracts signed. Work starts Monday.')
 if(vi){
   n('I start typing “Where did you get Monday?” Then I look at the word settled under my own name.')
   say('Violet · Chatter','Can you open the sheet right out for me? Right to the edges.')
 }else{
   n('I enlarge the picture. The beds get bigger. No more paper appears.','crop')
   ask('chat2','A message to Violet before bed?',chats.filter(([id])=>id!==c.chat||id==='Pass'),'Chatter')
   if(c.chat2!=='Pass')say('Violet · Chatter',replies[c.chat2])
   if(state.post<0)ask('echo2','Keep the Crown exactly as it is.',heritage.map((t,i)=>[String(i),t]),'Echo · Protect Local Heritage')
 }
 say('End of Tuesday','Last Orders')
}

export const chats:[string,string][]=[['Music','How much to get in upstairs?'],['Coffee','Is the machine at college any good?'],['Archive','What do you call a tape if nobody knows who’s on it?'],['Pass','Close Chatter.']]
export const replies:Record<string,string>={Music:'Three quid. Four if you know the drummer.',Coffee:'Very good at giving you your money back.',Archive:'Thursday, usually.'}

// Offer the joke once, on the evening the last unused topic is completed.
export function eveningChat(day:number,c:Run['choices'],topics:string[],
 ask:(key:string,text:string,options:[string,string][],who:string)=>void,
 say:(who:string,text:string)=>void){
 if(topics.length<3){
  ask('chat'+day,'A message to Violet before bed?',chats.filter(([id])=>id==='Pass'||!topics.includes(id)),'Chatter')
  if(c['chat'+day]!=='Pass'){
   say('Violet · Chatter',replies[c['chat'+day]])
   if(topics.length===2){
    say('Save game · ♥','Violet · Affection 60%')
    ask('invitation'+day,'An evening free of paperwork?', [['Invite','Invite Violet to dinner.'],['Decline','Get on with the paperwork.']],'♥')
    if(c['invitation'+day]==='Invite'){
     say('CIVIC · Association risk 60%','An unsupervised conversation has been proposed. Please allow five working days for spontaneity.')
     say('Violet · Chatter','It’s a cup of tea. How many people have you invited?')
     say('I Can Fix Her','Your own appointment has been brought forward.')
    }
   }
  }
 }
}
