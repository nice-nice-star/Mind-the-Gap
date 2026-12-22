import type {Beat,Run,file} from './story.ts'
import type {sundayState} from './sunday.ts'
import type {wednesdayState} from './wednesday.ts'
import type {thursdayState} from './thursday.ts'
import type {fridayState} from './friday.ts'
import type {saturdayState} from './saturday.ts'

const memories=[
 ['I still look for the missing quarter of an hour.','I check the guarantee before the rota now.','I know which end of a delivery hour to ask about.'],
 ['They’ve put the side entrance on the notice.','A stamped envelope arrives. The address is the baths.','I got leave of the chair. I gave the chair back.'],
 ['The band have put chips on their invoice.','Someone’s drawn up a rota for carrying trays.','I look at the gaps between the people in the photographs.']
]
export function epilogue(s:Run,lines:Beat[],record:ReturnType<typeof file>,d:ReturnType<typeof sundayState>,
 wed:ReturnType<typeof wednesdayState>,thu:ReturnType<typeof thursdayState>,fri:ReturnType<typeof fridayState>,sat:ReturnType<typeof saturdayState>){
 const vi=s.violet,c=s.choices,end=d.outcome
 let art='after'+end
 function say(who:string,text:string,panel?:Beat['panel']){
  lines.push({day:7,place:'Greyford',time:'Three months later',art,who,text,panel})
 }
 const n=(text:string)=>say(vi?'Violet · private':'Postcard',text)
 const headline={
  A:vi?'New service opens its doors to all':'First computer session fully booked',
  B:vi?'Historic frontage secured for future generations':'Familiar face returns to the high street',
  C:vi?'Independent inquiry appoints chair':'Inquiry publishes timetable'
 }
 say('Greyford Gazette',sat.first?(vi?'Mercer opens hearing · ':'Student opens hearing · ')+headline[end]:headline[end],'paper')
 if(!vi)say('Gazette · Photograph',sat.fullQuote?'“'+d.line+'” — '+s.name:'A student speaks.')
 if(end==='A'){
  n(vi?'The interim bid lapsed after the hearing. They’ve started taking down the Crown. The date on the board for the new centre is still blank. For now, the computers are in the college, one door down from Room B.':'The interim bid has lapsed. Behind the hoarding the pub is coming down. At college a strip of paper says “Temporary service, Wednesdays 10–12, ground floor”. Someone’s rubbed out the permanent opening date hard enough to make a hole.')
  if(vi)n('There’s a button at chair height. Graham presses it twice for the pleasure of watching the doors part. A woman inside is taking her coat off. It’s five to ten on Wednesday. At twelve she’ll put it on again.')
  else if(thu.hours==='Advice')n('The first half-hour is reserved for applications. Oliver has taped the keyboard to the desk with a length of string.')
  n(fri.bayReady?'A white van pulls into the marked recess. The exemption is in the windscreen.':
    vi?'The Friday application still says “received”. Yusuf wheels a crate round the corner.':'Yusuf parks round the corner and comes past twice, carrying half a box each time.')
  if(s.deadlines&&fri.bay&&thu.sketch&&thu.visit==='Hall'&&!fri.earlyBay)n('The council has painted the recess blue, just like Oliver’s drawing. A notice asks for the width of the van.')
  if(thu.route==='Ramp')n('The sign has moved six inches on the revised plan.')
  n(vi?'My certificate comes in a cardboard tube. I use the tube to get the crease out of the bird.':'Your certificate says “Outstanding contribution”. The envelope says “Do not bend”. It’s folded in three.')
 }else if(end==='B'){
  n(vi?'Dad looks at the price of a pint. He looks at me. We go halves. At £9.50 he insists on measuring.':'It’s the old sign. Underneath it a chain is charging £9.50 for a pint. Neither proposal will go ahead here.')
  n(vi?'The council’s looking elsewhere for accommodation. The new landlord’s framed a picture of the old upstairs room. We stand underneath it to read the list of private hire charges. The frame is exactly where the extension lead used to hang.':'The council is looking at other sites for temporary accommodation. The upstairs room now has a minimum spend. It takes you a moment to realise the figure is per head.')
 }else{
  n('Both sets of talks are on hold. The official who stepped down to give the inquiry a clear run has come back to chair it.')
  n(vi?'The timetable for the inquiry has arrived without any dates. In the photograph he’s holding the missing page.':'The timetable lists the decisions in order. Every date reads “to follow”. The public register gets a credit in the paper. Margaret doesn’t.')
  if(vi)n('Margaret’s name is nowhere in the article. I check twice. The second time I catch myself using a ruler, like she does.')
 }
 if(sat.job==='Notices')n('Somebody’s added a second arrow to Oliver’s sign. Twelve people find the room without ringing the caretaker.')
 if(sat.meals)n(end==='C'?'Oliver took Graham his lunch that first Thursday. The rota is back on the landing. Eleven Thursdays still need a name.':'Oliver delivered the first lunch. The next eleven dates are still on the rota, beside an empty box marked “Venue”.')
 else if(sat.room)n(vi?'On Thursday I carry the lunches into Room B. Graham’s got there first. He’s put his shopping on the piano stool.':'Thursday, twelve o’clock. The piano in Room B has acquired a checked cloth and a row of salt cellars.')
 else if(end==='C')n(vi?'Another Thursday upstairs. I take Graham’s lunch down before I take my coat off.':'The Thursday climb continues. Someone has put a chair on the landing.')
 else n(vi?'My phone says “Lunch club, noon”. I dismiss it. It asks if I mean this week or every week.':'Your phone asks whether you still mean to walk to lunch. The club’s booking page has an address field with nothing in it.')
 if(sat.archive)n(vi?'The library catalogue has twelve entries under Greyford Voices. The box at home still rattles when I shake it.':'The local catalogue gains twelve entries.')
 else n(vi?'A red dot comes loose from one of the two private tapes. I write the restrictions out in full before I put it back.':'Violet is still asking around for a dry cupboard.')
 if(!vi)say('Postcard · Reverse',s.background.map((v,i)=>memories[i][v]).join(' '),'postcard')
 art='window7'
 const msg=(name:string,text:string)=>say(name+' · Private message',text)
 if(s.deadlines&&vi&&sat.kept)n('Under the photograph, in type smaller than the tide tables, I find my five words. “Thirty-six was a costing example.”')
 if(vi){
  if(sat.broken){
   msg('Treasurer','Your dad left his scarf. I’ll put it through your door.')
   n('I type “I’ll come and get it.” I delete it.'+(sat.fullQuote?' My words fill half a page beside the phone.':''))
  }else if(d.quote==='Own')msg('Margaret','Enclosed, the minutes. Page six, bottom line. I checked the wording.')
  else if(d.quote==='Chair')msg('Yusuf','Graham says he wants his chair back. Someone’s put a plant on it.')
  else{msg('Dad','Found the first one you drew. You gave it legs.');n('There’s a photograph attached. Six legs. I was very thorough.')}
 }else{
  // Friday's delivery desk follows the minutes. An early reference is only verified there.
  const last=lines.filter(b=>b.decision&&['D2.BAY','D2.ARCHIVE','D5.MINUTES','D5.BAY','D6.PLEDGE'].includes(b.key||'')&&['Room','Archive','Bay'].includes(c[b.key!])).at(-1)
  const job=last&&c[last.key!]
  if(sat.broken)msg('Source','Please use the office number from now on.')
  else if(sat.kept)msg('Source',d.witness==='Totals'?'I saw the minutes. The figures are there. My name isn’t. I’m back on Thursdays.':'My shifts came through. Thursdays again. Thanks for keeping me out of it.')
  else if(job==='Room')msg('Oliver','The caretaker would like the spoon back. Keep the key.')
  else if(job==='Archive')msg('Violet','They’ve put us between Greyford United and Greyford Water. I’ll take that.')
  else if(job==='Bay')msg('Yusuf',end==='A'&&fri.bayReady?'Eight fifteen. Spot on.':'They’ve put the application on hold. I’ve kept the number.')
  else if(d.witness==='Violet')msg('Violet','You can borrow the handbill for the display if you cover the number.')
  else if(d.witness==='Yusuf')msg('Yusuf','We’ve got the stapler back. Two, actually.')
  else if(d.witness==='Oliver')msg('Oliver','Next time I’m putting a year on it.')
  else msg('Margaret','I checked.')
 }
 if(thu.library)n('The newsagent has put up a little notice. “PRINTING FROM PHONES. ASK AT TILL.” Underneath, in a different hand, “Yes, even on Thursdays.”')
 if(vi)say('Echo · Archive',wed.response==='Pinned'?'The archive opens on the pinned correction.':wed.response==='Direct'?'A dead link beside the surviving screenshot.':'Friday’s transcript sits below the original picture.')
 else{
  if(record.statement)say('CIVIC · Tuesday',record.statement)
  if(record.thursdayPost)say('CIVIC · Thursday',record.thursdayPost)
  if(record.reversal){
   say('CIVIC · Assessment','Political consistency below acceptable threshold. Susceptibility to external influence high. Further education recommended.')
   for(const b of lines.filter(b=>['challenge','motive','context'].includes(b.key||'')&&b.decision))say('Your response',b.decision!)
  }
 }
 say('CIVIC · Closing assessment',record.concern>=4?'Please indicate a convenient Wednesday.':record.concern>=2?'Please check the attached summary.':'Thank you for taking part.','report')
 if(vi){
  art='hands'
  n(({Shown:'I smooth the paper flat.',Read:'I unfold it just to the pencil line.',Closed:'I keep the number tucked away.'} as Record<string,string>)[c['V1.WING']]+' A little daylight through the staple hole.')
  art='window7'
  say('Violet','Dad used to hold the paper still and turn his chair round to see it my way.','bird')
  say('Violet','I try it.','bird')
 }else{
  n('You hold your student card up to the window. The face has finally come through.')
  say('Greyford College','There’s a line on the back you haven’t filled in.','card')
  say('Notebook','You put your own address.','card')
 }
 say('End of Sunday','Lessons Have Been Learned','black')
}
