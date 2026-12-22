# Mind the Gap

**[Art Bible · dual viewpoint study](ART_BIBLE.html)**

**[Route II · Political development and dialogue inserts](story/STUDENT.md)**

**Perspective update.** Route I follows Violet Mercer in first person. Route II shows Violet in third person through the custom student. The latter is the working interpretation of the external viewpoint. The enrolment choices, relationship with Violet, optional invitation and decision budget below describe Route II. Route I keeps Violet’s established history. See the [seven-day English screenplay](story/VIOLET.md) and [shared timeline and branch rules](story/TIMELINE.md) for its choices and crossovers. Read the [Route II seven-day screenplay](story/STUDENT_WEEK.md) alongside the [student dialogue bank](story/STUDENT.md). Share locations and public events while keeping knowledge separate.

**Game design document · First playable edition · v0.3 · 16 December 2026**

> Your opinions are important to us. They have been recorded.

| Production brief | Decision |
|---|---|
| Format | Single-player dystopian visual novel with political role-playing and British black comedy |
| Language | English original script, British spelling and usage throughout the game |
| Setting | Greyford, a fictional northern English port in a parallel present-day Britain |
| Player | An adult student beginning a course at a local college, with a player-defined background |
| Play time | 30–60 minutes for one complete seven-day run |
| Platforms | Web, Linux and Windows, with a browser build first |
| Central question | When the official account of a meeting bears little resemblance to the meeting, whose version will you put your name to? |

**How to use this document.** Sections 1–2 set the creative direction and scope. The remaining sections propose a playable implementation within those limits. Names, thresholds, sample dialogue, evidence details and production estimates can change in playtesting. This is a design document with an English script sample. The full branching screenplay remains a separate production deliverable.

## 1. Creative direction

| Decision | Consequence for the first edition |
|---|---|
| **1A · Gentle satire** | Play official language completely straight. Let a polite answer, a missing box on a form or an inconvenient opening time land the joke. Keep the darker consequences visible. |
| **2B · Parallel Britain** | Keep recognisable geography, history, currency, institutions of everyday life and cultural references. Invent the borough, political actors, contractors, pilot scheme and central incident. |
| **3C · Custom background** | Give the player a family economic history, a place they grew up and a cultural connection. Let these affect what they notice, whom they know and how they speak. |
| **4B · Pessimistic realism** | Institutions absorb the scandal. People can still keep a job, find a room, repair a friendship or get their words back on the record. All three endings carry a cost. |

### The pitch

The Crown & Anchor has stood in Greyford for 137 years. The council intends to replace it with Greyford Connect, a privately run Community Cohesion & Digital Inclusion Hub. The college wants a student representative at Friday's consultation. You volunteer, or fail to untick the box.

On Tuesday a floor plan showing thirty-six beds circulates. On Wednesday the council denies approving it. On Thursday a public tender reply confirms that temporary accommodation for people awaiting asylum decisions is still being priced. Friday's form asks only about the centre.

By Sunday you will have heard four plausible accounts of what the town needs and read a fifth account, attributed to you, that you never gave. You have one minute at a public hearing. What deserves that minute?

The title draws on the familiar Underground announcement. The recurring visual is the gap between two adjacent records, one personal and one official. Greyford itself makes do with buses.

### Principles for every scene

- Give someone an ordinary practical need before asking the player for a political position.
- Allow a persuasive defence of several positions. A supporter of the centre should have a case as strong as a campaigner for the pub.
- Write officials as people working under constraints. A well-intentioned action can be funny and harmful at once.
- Aim the joke at procedure, incentives, vanity and the distance between words and results. Give the affected person the last word occasionally.
- Preserve the player's wording in the private log. A joke about misrepresentation depends on the player being able to check.
- Keep friendship, disagreement, solidarity and betrayal central. Romance exists only as a brief optional interface joke.

**Creative origin.** Early discussions took inspiration from the public response to Amelia in *Pathways*, especially the distance between an individual and the symbol others make of her. Greyford, Violet and the supporting cast have their own histories, images and dialogue. The production uses original art, writing, music and interface assets.

## 2. First edition scope

| Item | Budget |
|---|---|
| Story | Seven named days, one local dispute, three endings, one optional Easter egg |
| Cast and locations | Four principal NPCs and six illustrated locations. Minor speakers appear through text, notices and announcements |
| Choices | 25 named decisions in I and 24 in II. Optional dialogue, diary and Echo replies sit inside the existing day structure |
| Systems | Six skills, three background choices, four relationships, five hidden political dimensions, a visible risk band and paired records. Route II adds five influence tendencies and six temporary political phases |
| Writing | Initial estimate of 12,000–16,000 English words across all branches, about 5,000–7,500 read per run. Time actual readers before expanding |
| Extras | Twelve achievements, a small simulated phone, three collectible records and three shared planning sheets |
| Outside this edition | Open-world movement, combat, elections, romance routes, real social feeds, full voice acting, other languages and a fourth perfect ending |

**Intended audience.** Players who enjoy dialogue-led mysteries, civic satire and short replays. No knowledge of British politics should be required. Explain the stakes of a tender through the local shop losing deliveries, for example, before asking anyone to read a contract.

## 3. Greyford and the dispute

Greyford grew around a shipyard, steelworks and a busy quay. The yard gates are chained. A high street of charity shops, betting shops and empty units leads down to the water. When it rains, the bus shelter leaks on the side with the seats.

The Crown & Anchor hosts a Thursday lunch club, a tenants' advice session and a small music night. Its upstairs room is cheap and accessible only by stairs. Its owner wants to retire. Saving the building will not, on its own, keep the room affordable.

The proposed centre would provide step-free access, computers and help with online applications. The library has cut its hours. There is genuine demand. The capital grant pays for construction, while the operator's commitment to staffed opening hours is strikingly small.

The college is piloting **CIVIC**, a contractor-built service that classifies participation and recommends pastoral reviews. Its slogan reads *A safer tomorrow, starting with your behaviour today.* Joining is voluntary. The online enrolment form cannot issue a student card without a participation reference.

The council wants student testimony before a funding deadline. On Friday it will consult on the use of the site. On Sunday a special scrutiny hearing will decide what recommendation goes forward. A consultation can influence the recommendation even if the preferred outcome was drafted months ago.

### Three drawings, one address

Use the [shared English scenes and facsimile text](story/PLANS.md) together with the [call sheet](story/TIMELINE.md). The following is writer knowledge. Reveal it in stages.

| Sheet | Public discovery | What it establishes |
|---|---|---|
| The Library · GBC/HR/042 | Monday, club archive | Four years ago a library, lift and upstairs room lost their funding. The same illustration survives in a welcome leaflet |
| Greyford Connect · GBC/DC/117 | Monday, consultation pack | A £4.2m long-term replacement with computers and meeting space. No start date. This is the sole subject of Friday’s survey |
| Project Harbour · NQP/TA/036 | Tuesday crop, Wednesday full sheet, Thursday procurement reply | An early 36-bed costing is obsolete. The bidder is still discussing temporary accommodation for asylum applicants in the existing pub for an initial five years with an option to renew. Capacity and award remain open |

#### Project names and document identities

| Files heading | Name on the paperwork | Everyday usage | Design |
|---|---|---|---|
| The Library | Greyford Heritage & Community Renewal Scheme | Locals call it the Library even though it never opened | Borough crest, serif lettering, worn stock and a withdrawal stamp |
| Greyford Connect | Community Cohesion & Digital Inclusion Hub | Oliver introduces the Hub. Officials use Greyford Connect | Linked blue and teal forms, sans serif type and a construction figure |
| Project Harbour | Interim Accommodation Provision — Phase I | Residents may call it the hostel. The bidder uses the project title | North Quay monogram, numbered engineering block and a preliminary costing notice |

On Tuesday the Files entry reads **Unidentified floor plan**. Withhold its reference, client, title and use. Each lead learns the name **Project Harbour** on seeing the unfolded margin on Wednesday. Rename the existing entry and keep the original under **Compare crop**. Restore the anonymous label when loading an earlier save. The council's Thursday reply is the first confirmation of the intended occupants and proposed term. Only then describe the talks as **under negotiation**. Preserve the earlier status of the drawing itself.

The debate has three independent questions. What does the drawing prove? Would the site be suitable for temporary housing? Did the consultation give residents enough information about timing? Players can change one answer while keeping the other two. A visitor looking for a promised library has his own business in town. Keep his private details out of the campaign.

### What the writer knows

- The council has announced a preferred bidder, North Quay Partnerships. The people staffing the public desk genuinely believe the centre will help.
- A council adviser also undertook paid work for the bidder. The declaration was filed, then omitted from the summary pack. This warrants scrutiny. It does not prove a crime.
- The preservation campaign has a buyer willing to keep the pub open. Its offer protects the sign and the frontage. It says nothing about the upstairs room.
- CIVIC rewards completed reviews. An ambiguous remark generates more work and more evidence that the pilot is useful. No secret mastermind is needed.

## 4. Player creation and cast

### Two playable leads

Violet starts with a strong English identity, local loyalties and distrust of the political establishment. She leans towards right-wing populism on immigration and local control. Her starting sympathies leave room to harden, moderate or revise particular views. Her question is *What if I’m wrong?*

The student begins with few settled commitments and is unusually receptive to persuasive people, peers and headlines. Their question is *What do I actually believe?* The student can disagree with Violet and still earn her respect. Keep family history in the existing background choices. The first edition excludes family comedy scenes, family group chats and coincidental links between relatives and the dispute.

### Enrolment form

Enter a display name, choose a form of address or omit it, then choose one answer per row. Provide an editable default and a short preview of the opening each answer offers. Use second person in narration. The player is aged 18 or over.

| Field | Choices and first payoff |
|---|---|
| Family finances | **Irregular wages** recognises unpaid set-up time in the staffing plan. **Steady wages** recognises the gap between a rota and a guarantee. **Family business** knows how to ask for the delivery terms. |
| Upbringing | **Greyford** remembers the side entrance. **Elsewhere in Britain** can compare another council's consultation. **Outside Britain** can ask the chair to explain an assumed local custom. |
| Cultural ties | **Local music** recognises a gig poster. **Community volunteering** knows how the lunch club works. **Family traditions** can open a conversation about whose memories the pub preserves. |

Give each selection a second callback by Day 7. Background unlocks approaches and information, never a prescribed belief. All critical evidence remains reachable with every combination. Players can review the form before submitting it.

### Four principal characters

**Violet Mercer, 19 · History student and local music enthusiast**

Her father worked at the yard. She collects gig flyers and records oral histories because the official archive ends the year the yard closed. She wants the upstairs room kept in local hands. On Tuesday she mistakes a cropped costing layout for a settled bed count. On Saturday rival campaigns use her face without asking. Correcting her privately may earn more trust than helping her spread it. Her decisive moment is choosing whether to correct the campaign's most popular post.

> “They've put the old shipyard on the logo. First time it's appeared on a council document in years.”

**Oliver Whitmore, 20 · Students' union president**

He has helped students complete applications on their phones in the rain. He wants the computer room built and a photograph of himself opening it. His draft speech describes students as unanimous. Give him a practical alternative and he may surrender a good headline to secure a staffed afternoon.

> “I'd be delighted to include a dissenting view. How attached are you to the word ‘against’?”

**Yusuf Khan, 21 · Student, delivery rider and shopkeeper's son**

Born at Greyford General, Yusuf helps run his British Pakistani family's shop. A loading restriction could cost them their morning deliveries. He wants a written exemption and resents being asked to speak for an entire community. He will share the delivery notice if the player agrees what may be quoted.

> “If they want the community's view, they'll have to come back at six. I'm the only one on till.”

**Margaret Pritchard, 54 · College safeguarding and community cohesion officer**

A former teacher with two years left on the mortgage. Her department needs a quota of completed reviews to retain staff. She can attach a correction to a student's record, but the original classification remains visible. She risks a reprimand if she circulates the missing appendix. She will point a careful student towards the public register.

> “I can put down that you disagree. I can't put down what with. That's the next screen.”

### Relationship rule

Each NPC has trust from −2 to +2, beginning at 0, and one remembered promise. Kept promises, fair quotation and thoughtful disagreement can raise trust. Breaking confidence lowers it. Show reactions in dialogue and messages. Avoid visible approval meters. A person may support the player's case while refusing to speak to them afterwards.

## 5. The playable week

**Daily rhythm.** Morning brings a required scene and a headline. Afternoon offers one visit from two destinations. Evening brings the consequence or a conversation. At night the player can inspect the phone, compare records and advance. Reading evidence, changing settings and saving never consume time. Label travel that will advance the clock.

| Day | Chapter and dramatic question | Afternoon choice | Night-time consequence | Decisions |
|---|---|---|---|---:|
| 1 | **Welcome, Citizen** · Will you represent the college? | Meet Violet at the stop or Oliver at college | The first paired record arrives even if you declined | 3 |
| 2 | **Last Orders** · What does the room provide? | Visit the pub or walk Yusuf's delivery route | The owner confirms the sale. A cropped accommodation layout circulates | 4 |
| 3 | **A Matter of Concern** · Will you correct the image? | Check Project Harbour at the town hall or inspect the missing margin with Violet | Margaret conducts a review. The first correction can be filed | 3 |
| 4 | **The Bigger Picture** · What did the bidder promise? | After Question 17, read the tender or meet Samir on the delivery walk | An ally offers the missed lead at a personal cost | 4 |
| 5 | **Public Consultation** · Who gets counted? | Help Oliver amend the minutes or organise signatures at the pub | The council reports only on Greyford Connect. The draft recommendation arrives | 4 |
| 6 | **Keep Calm** · Who may use your testimony? | See the placards in person or on video while checking declarations | Confirm sources, settle a promise and prepare a statement | 3 |
| 7 | **Lessons Have Been Learned** · What will you sign? | Choose a witness or speak alone, then give evidence at the hearing | Read the decision, one personal message and the CIVIC report | 3 |

The table budgets 24 authored decisions. The afternoon visit counts as one decision. Some follow-ups appear only on the relevant route. Character creation and the optional joke are counted separately.

| Day | Decision slots in script order |
|---|---|
| 1 | D1.REP representation · D1.VISIT destination · D1.NOTE correction if misquoted |
| 2 | D2.VISIT destination · D2.SOURCE terms of confidence · D2.ARCHIVE recordings at the pub · D2.BAY delivery request on the walk |
| 3 | D3.VISIT destination · D3.IMAGE response to the drawing · D3.ACCESS offer of early access if entrusted with a source |
| 4 | D4.VISIT destination · D4.HOURS challenge the guarantee at the town hall · D4.ROUTE document the loading restriction on the street · D4.LEAD accept an ally's terms |
| 5 | D5.VISIT destination · D5.MINUTES edit the minutes or request the annex with Oliver · D5.FORM response to the survey · D5.SLOT speaking offer if a confidence is at stake |
| 6 | D6.VISIT destination · D6.PLEDGE use a favour for lunch delivery, directions or archive deposit · D6.PRESS accept or decline the editor's bargain if a confidence is at stake |
| 7 | D7.WITNESS witness · D7.MOTION recommendation · D7.QUOTE final words |

D2.SOURCE can establish a standing promise to keep the source's identity private. Rejecting a bargain keeps the promise active for the next offer. Day 5's pub visit secures signatures, while the gathering on Day 6 offers a second opportunity. On Day 3, Margaret offers a correction during the review even if D1.NOTE never appeared. Comparing documents in Files is free. Day 7 replaces ordinary travel with hearing preparation.

### Evidence ledger

The three project drawings and the public clarification are shared reference materials. Keep them distinct from E1–E3 and from endings A–C in Files. The Project Harbour sheet alone cannot open an inquiry. The five-year proposal gives a reason to check the bidder’s interests.

| ID | Document and discovery | Alternative route | What it supports |
|---|---|---|---|
| E1 | **Room diary**, upstairs at the pub on Day 2 | Visit the college for booking slips on Day 5, giving up the petition that day | Regular community use. With signatures, a credible case for preservation |
| E2 | **Service schedule**, town hall on Day 4 | Reserve with Oliver on Thursday night and collect on Friday instead of signatures or Room B | Only two staffed hours per week are guaranteed. Names the bidder and adviser |
| E3 | **Declaration of interests**, public register on Day 6 | With early E2 and a filed correction, reserve E3 on Thursday and collect it on Friday instead of booking Room B | Confirms the adviser's paid role. Compare with E2 to establish the omission |

A document has a short plain-English summary, a dated facsimile, player-selected highlights in the comparison and a source. Mark private testimony separately. Never require a reader to decipher a texture. If a route closes, explain the missed opportunity before committing time.

Keeping all three promises leaves one itinerary with every motion available. Collect the diary on Tuesday, read E2 at the town hall, gather signatures on Friday and visit the register on Saturday. This sacrifices the shop visit, the delivery exemption, Room B, a first speaking slot and a full quotation. Keeping a promise never disqualifies a motion in itself.

## 6. Political role-playing

### P1.1 · Who unlocks the door?

On Thursday at 20.10 the student can [check Oliver’s leaflet](story/STUDENT_WEEK.md#who-unlocks-the-door). Compare the two public posts first. Local ↔ Duty goes to Violet’s existing challenge. Every other pair, including silence, goes to the print room. Give the student one private reply before the existing favour. Use the same skill labels as the challenge. Never roll or charge a favour.

| Reply | What changes in the room |
|---|---|
| Reason 2 + E2 already held | Oliver replaces an open-ended promise with the two guaranteed hours. Later collection cannot unlock this reply. |
| Empathy 2 | Graham asks the student to request a paper form on Sunday. He does not delegate his vote. |
| Rhetoric 2 | Oliver prints a vague substitute and removes his initials. Oliver trust −1, cumulative with the independent folding decision. |
| Nerve 2 | The council switchboard answers after hours. No service hours are established. |
| Cynicism 2 | Oliver writes down a procurement question. No payment is inferred. |
| Absurdity 2 | Oliver calls it demand management. Only quote the exact hours with E2. |
| Ring / Council / Pass | Leave a blank contact line, send the question back or return the sheet. Always available. |

Keep `proof4` in the private history. It grants no evidence, endorsement, motion or CIVIC concern. The draft is distinct from Violet’s swallow handbill. The new scene ends at the folding offer. Only the public hearing supplies lines for subsequent press and CIVIC treatment.

### P1.2 · The record, please

[Student hearing script](story/STUDENT_WEEK.md#the-record-please) · [Speaking order](story/TIMELINE.md#sunday-blocking)

Choose a witness, one opening, one recommendation and one last line. No roll. A skill needs 2 points. Any student can ask for separate wording or pass. Curiosity and self-awareness affect the supporting sentence. Preserve the three ordinary closing quotations. Oliver can repeat the correction or distance himself from the wording only when invited.

| Skill | Gate and feedback |
|---|---|
| Reason | E2 in hand. The clerk separates opening times from guaranteed staffed help. |
| Empathy | With Thursday’s request, collect Graham’s form. Otherwise move the forms within public reach. |
| Rhetoric | The chair repeats the scope of the vote. No additional ballot. |
| Cynicism | E3 in hand. Name the department compiling the pack. Only an attached comparison with E2 permits scrutiny. |
| Absurdity | The praise refers to blank space. Friday’s actual response and its tally stand. |
| Nerve | At 17 seconds, choose silence instead of another last line. The final spoken words are “I am.” |

The clock waits for reading and choices. Only the silence runs in real time. Pause in dialogs or a hidden tab. Save whole seconds remaining. Skipping and waiting reach the same microphone cut. Older saves after witness selection keep the old hearing. The extended CIVIC summaries and selective publicity quotation remain planned for P1.3.

### Skills and dialogue checks

Start each skill at 1. Distribute four extra points, maximum 3 per skill. Offer quick builds such as **Reporter** (+2 Reason, +1 Empathy, +1 Nerve) and **Local wit** (+2 Absurdity, +1 Rhetoric, +1 Cynicism). A relevant document or background can add 1 to a specific check. Display the requirement and the reason for a bonus. Use deterministic thresholds of 2–4. Always provide an ordinary response.

| Skill | What it lets the player do | Example at the hearing |
|---|---|---|
| Reason | Compare claims with dates and figures | “Would you put the opening hours and the staffed hours on separate lines?” |
| Empathy | Notice discomfort and negotiate permission | “If somebody wants a paper form, where do they go?” |
| Rhetoric | Reframe a motion without changing its substance | “You’ve asked us about two uses of the building and given us one box.” |
| Nerve | Hold the floor under pressure | “I’ve got seventeen seconds left.” |
| Cynicism | Read incentives behind careful wording | “Who decided which declarations of interest went into our pack?” |
| Absurdity | Expose a contradiction by taking it literally | “With the space on the back of the form.” |

In the current hearing, hide unmet checks. Witness selection comes first and cannot be revoked by an opening. Essential facts always have a non-skill route.

### Political profile

Track five hidden axes from −3 to +3. Start the student at zero. Violet’s opening sympathies are scripted in I. Record later changes relative to that starting point. Tag only choices that express a view. Move at most one step per relevant axis. Silence, background and skill allocation carry no ideological weight in the author's model.

| Negative end | Positive end | Example issue |
|---|---|---|
| Personal liberty | Collective order | Compulsory enrolment |
| Tradition | Social reform | Who inherits the room |
| Institutional trust | Institutional scepticism | Whether the summary is sufficient |
| Economic equality | Market freedom | Conditions on the private buyer |
| Idealism | Pragmatism | Taking a partial concession |

Use these dimensions to recall things the player said and select an epilogue observation. Never gate an ending on ideological consistency. CIVIC independently interprets events through crude tags. Its final report cites two incidents, allowing the player to inspect how it reached a ridiculous conclusion.

### Route II · Changes of mind

- **Political Plasticity** tracks Conviction, Conformity, Curiosity, Contrarianism and Self-awareness. These tendencies affect inner speech and available explanations. The student always controls the vote.
- **Political Phases** supply temporary voices for the Idealist, Newly Enlightened, Contrarian, Activist, Cynic and Independent Thinker. They can recur in any order. No phase earns a preferred ending.
- **Yesterday You Said…** compares the public D2.VISIT and D4.LEAD statements on local authority. Violet can quote either earlier position. A reasoned revision, social pressure, personal advantage, defiance and denial produce different callbacks. CIVIC sees the public change and may misread it.
- **Fashionable Opinions** offers one daily campus post on Echo. Support, oppose, question or skip it. Two seven-day achievements reward opposite patterns. Neither grants political insight or affects evidence access.

Use the [Route II writing and state rules](story/STUDENT.md) for trigger conditions, British English dialogue, the seven posts and Sunday variants. Keep these systems out of Violet’s private narration.

### Paired records and risk

Keep an append-only in-game history for the current timeline. Each important event stores a scene ID, the exact selected line, context, the official summary, any change in concern and a possible correction. Returning to an earlier save restores its own history.

| Private diary | CIVIC summary | Concern |
|---|---|---:|
| Asked when the library closed | Expressed concern about local services | +1 |
| Waited for a bus beside a demonstration | Present at a public gathering | +1 |
| Declined to speak on Yusuf's behalf | Unwilling to assist with community representation | +1 |
| Attached the original quotation | Review completed with supporting material | −1 |

Clamp concern to 0–6. Display **Routine** at 0–1, **Under review** at 2–3 and **Follow-up requested** at 4–6. Higher concern changes Margaret's questions and the closing letter. It never locks the player out of the hearing. A correction appends the player's wording alongside the original. It can matter to an individual even when the category stays the same.

### Phone and information

- **Chatter** holds direct messages, promises and permissions to quote.
- **Echo** shows a short scripted thread that changes with the campaign image and the player's public statements.
- **Greyford Gazette** and **The Quayside** give two headlines about the same event. Both draw from identifiable witnesses.
- **CIVIC** shows the public concern band, records and corrections.
- **Files** stores clippings and evidence. **Map** displays the two available visits and their time cost.

The phone is a set of local story screens. No live network, real monitoring, account or personal data collection is needed. Treat public reputation as a handful of remembered events. Money appears in dialogue and documents. Neither needs a separate economy in the first edition.

## 7. Hearing and endings

Read the chair’s scope statement before the motion. Approval of Greyford Connect gives no authority to adopt Project Harbour. Day 7 gives the player three decisions. Choose a witness or go alone, select the recommendation, then decide which authorised quote or personal observation goes on the record. Before the second decision, show the available motions and what is missing. When more than one motion qualifies, the player chooses. Never silently prioritise the investigation.

| Ending | Motion and prerequisites | Institutional outcome | Personal outcome to test |
|---|---|---|---|
| **A · A Resounding Success** | Accept the centre, argue for a concession or abstain. Always available | The interim bid lapses. Demolition begins. Wednesday help runs at college from ten till noon pending construction. The player receives a certificate | Oliver may secure a regular advice slot. Yusuf may keep the loading bay if the exemption was submitted |
| **B · We Saved the Pub!** | Move to preserve the building with E1 and the signed petition from Day 5 or 6 | Both site proposals fall away. A chain buys the pub, keeps the sign and charges £9.50 a pint | Violet can keep the recordings. If the player negotiated a room before the sale, the lunch club has somewhere to meet |
| **C · Nothing to See Here** | Request scrutiny with E2 and E3 compared in Files. Cite both public documents | Both negotiations pause. Three months later the official who stepped down is appointed chair of the inquiry | Margaret's name stays out of the coverage if the public register was cited without disclosing the private tip. A corrected statement can reach the paper |

If evidence is insufficient, let the player voice the objection and warn that it cannot force a vote. The default recommendation then passes. No ending requires breaking a confidence. Each ending gets a headline, a three-month postcard, one message from the person most affected by a promise and the final assessment. Resolve ties by the last promise addressed. If none was made, use the witness or Margaret.

**Personal consequences to seed.** Ask for the delivery exemption during the Day 2 walk or Day 5 consultation. Reserve a substitute room at the college on Day 5 or through Oliver on Day 6. Offer to deposit Violet's recordings on Day 2 or 6. Let the player agree quotation terms before any source is published. Flag these opportunities in Chatter.

### Three sample playthroughs

1. Visit the shop, obtain the loading notice, insist on written access and support the centre. Demolition begins. Yusuf sends a photograph of the first delivery van back outside the shop.
2. Copy the room diary, collect signatures and turn down Oliver's offer of a substitute room. The sign survives. A Thursday calendar reminder appears for a lunch that has nowhere to go.
3. Read the service schedule, check the declaration, compare the two and request scrutiny. Protect Margaret's confidence. Her final message contains a scan of the corrected minutes with a small pencil tick.

## 8. English script specimen

**Writing convention.** English is the source language from the first draft. Use British vocabulary, short speech turns, sentence case, pounds sterling and dates such as 14 October. Let region come through in rhythm and specific observations. Avoid phonetic caricature. Stage directions and state notes below are for production only.

### D1.02 · A representative sample

*College reception. A wet ring from a mug surrounds the word VOLUNTARY on a laminated notice. A ticket machine prints 41. The display reads 43.*

**MARGARET**  
You're early.

**PLAYER**  
Have I missed my number?

**MARGARET**  
No, love. We're a little ahead of ourselves.

*She lifts the lid of the printer. The display returns to 38.*

**MARGARET**  
There we are. Would you be willing to represent the college at the consultation on Friday?

**PLAYER**  
What are they consulting us about?

**MARGARET**  
The Crown & Anchor. They're thinking of putting a computer room there.

**PLAYER**  
We've got a computer room.

**MARGARET**  
We have. That's where we're keeping the chairs for Friday.

*Choice D1.REP. Show the four lines in full.*

| Player line | Margaret's reply | State note |
|---|---|---|
| “All right. Can I ask the other students first?” | “Please do. If you could let us know what they think by Thursday, we'll have the minutes ready.” | Set representative. Oliver sends the draft |
| “I'd sooner speak for myself.” | “Lovely. I'll put you down as an individual delegation.” | Set independent speaker. Record the wording below |
| “Could I see the proposal before I decide?” | “Certainly. Would you prefer the short version or the one with the figures?” | Flag early lead to E2. No evidence awarded yet |
| **[Absurdity 2]** “Can I represent the chairs? They're already in the room.” | “Only if one of them seconds you.” | Margaret suppresses a smile. Set rapport flag |

*All paths rejoin. A student card slides out. There is a small blank rectangle where the photograph should be.*

**MARGARET**  
Keep that out of the rain till your face comes through.

*Cut to the bus shelter. A phone vibrates. On the independent path, show these entries side by side.*

| My words | CIVIC participation record |
|---|---|
| “I'd sooner speak for myself.” | Student has declined to represent peers. Alternative arrangements may be required. |

**[Add a correction]** opens a preview. **[Leave it for now]** keeps the entry available in the evening.

**PLAYER'S CORRECTION**  
I offered to speak.

**CIVIC**  
Thank you. Your offer to speak has been added to the record of your refusal.

*Let the printer sound play once more over the rain. End scene.*

### D5.03 · Public consultation

*Projector slide. Above the question, “Greyford Connect · Long-term community facilities”. The heading reads “How satisfied are you with the proposal?”*

- Very satisfied
- Satisfied
- Broadly satisfied
- I would welcome further information about the benefits

**YUSUF**  
Go back a page.

**PLAYER**  
That was the page.

**YUSUF**  
Right. Give us the pencil.

*He turns the form over. The player can help write a fifth answer, submit the printed form or ask that the blank backs be counted. The next headline uses the number of submitted forms as its denominator. If the clerk agreed to count handwritten answers, the headline changes from “Unanimous welcome” to “Broad welcome”.*

## 9. Running jokes and optional content

Use a few recurring jokes with consequences. Leave quiet space after the moment someone loses something.

- **Eight minutes.** The bus countdown reads eight minutes on Days 1 and 3. On Day 7 the stop vanishes. The council reports a fall in recorded delays. A taped note tells regulars where to wait instead.
- **A reasonable adjustment.** Friday is the one sunny day. The consultation takes place in a windowless room. An accessibility request moves the meeting downstairs, which actually helps someone attend.
- **The rebrand.** The department changes its name on Days 1, 3, 5 and 7. Old stationery is visible beneath the stickers. Files contains the invoice for replacing the stickers.
- **Human verification.** A mock image grid asks for politically contentious items, including tea, a pigeon and an empty square. After one answer the site accepts the player. Provide an equivalent text option and a skip button.

### Easter egg · Love Is Under Review

On three different days, choose optional conversations about music, coffee and the archive with Violet. These are free evening exchanges, available after meeting her. On or after Day 3, a small heart briefly appears beside a **Save game** slot. A deliberately over-sweet instrumental plays. A mock invitation appears inside the story.

> **Invite Violet to dinner**  
> **Get on with the paperwork**

Selecting the invitation rotates the heart into a camera icon. **Affection 60%** becomes **Association risk 60%**. The screen reads *An unsupervised conversation has been proposed. Please allow five working days for spontaneity.*

**VIOLET**  
“It's a cup of tea. How many people have you invited?”

Award **I Can Fix Her** with the description *Your own appointment has been brought forward.* Restore the ordinary interface immediately. Declining simply returns to the story. The joke runs once per playthrough, changes no actual risk, trust, ending or save data beyond its own seen flag and achievement. No romantic follow-up. The save menu remains usable throughout. With reduced motion, swap the labels without animation.

### Achievement list

| Achievement | Trigger |
|---|---|
| Literally 1984 | Attend the first review |
| Average British Experience | Check the bus countdown on both available days |
| Oi, You Got a Licence? | Request the form to correct a form |
| Both Sides Hate Me | Lose the confidence of both Violet and Oliver |
| Tea, Actually | Put the kettle on during the live consultation recap |
| A Matter of Principle | Decline three offers that require breaking a promise |
| Democracy Manifest | Submit a consultation response |
| Task Failed Successfully | Preserve the sign while losing the lunch room |
| For the Record | Have a correction read into the minutes |
| I Can Fix Her | Complete the optional interface joke |
| A Man for All Seasons | Support all seven campus posts in a single Route II run |
| Independent, Apparently | Oppose all seven campus posts in a single Route II run |

Budget three explicit offers for **A Matter of Principle**. On Days 3, 5 and 6 offer early access, a speaking slot and a favourable quotation respectively in exchange for disclosing something previously agreed to be private. Ensure one route can encounter all three.

## 10. Art, sound and interaction

### Visual direction

Hand-drawn British editorial illustration, restrained caricature, visible ink, muted washes and the coarse grain of a local paper. Build faces from close observation of age, posture and weather. Violet's dark clothes and muted purple hair sit in the same world as Margaret's damp cardigan. Keep the image grounded in northern England. Avoid anime conventions, neon cityscapes and generic futuristic surveillance imagery.

| Location | Key composition | Change over the week |
|---|---|---|
| College | Red brick extension, stackable chairs, laminated notices and a tea urn | Consultation chairs gradually fill the computer room |
| Crown & Anchor | Etched glass, stained carpet, brass rail, flyers by the stairs | A surveyor's mark appears beside the door |
| High street | Shuttered units, shop awning, chip wrappers, church tower | Parking notice becomes a campaign noticeboard |
| Town hall | Victorian stone outside, municipal carpet and a borrowed projector inside | Department names change on the same lectern |
| Bus stop | Leaking shelter, wet road, distant shipyard cranes | Shelter removed, handwritten notice remains |
| Bedroom | Radiator, drying coat, desk lamp, college card | Paper accumulates according to the player's visits |

Produce six background masters with small overlay changes, four waist-up portraits with three expressions each, three evidence facsimiles, three planning sheets with a cropped view of Project Harbour and a small original icon set. Frame conversations with the speaker off-centre so the location remains legible. Use a quiet held shot after a difficult choice.

| Colour | Hex | Use |
|---|---|---|
| Deep blue | `#19283B` | Portal, headings and primary ink |
| Oxblood | `#802D32` | Stamps, warnings |
| Industrial grey | `#737977` | Buildings and inactive decoration |
| Newsprint | `#E4DFCF` | Reading surfaces |
| Bottle green | `#304B3F` | Pub woodwork and local notices |
| Muted purple | `#694873` | Music flyers and Violet's accents |
| Warning yellow | `#D5AE42` | Focus and highlighted evidence |

Use dark ink on newsprint for long passages. Check text contrast in the actual interface. Pair colour with icons and words. Choose a readable humanist sans for public services, a sturdy serif for the paper and a monospaced face for record IDs. Keep texture behind the text layer.

**Reference board.** Study *Yes, Minister* for polite evasions, *This Is England* for material detail, *Disco Elysium* for conflicting interior perspectives, *Not Tonight* for mundane administrative pressure and *Papers, Please* for readable document comparison. Use references to guide questions about craft. Draw all compositions and characters afresh.

### Sound

A kettle switching off, a radiator knocking, rain on a polycarbonate roof, the printer's feed roller and a distant gull establish the town. Give the pub an original sparse bass-and-guitar motif. Use a courteous two-note chime for CIVIC. Repeat it at the hearing with the second note missing. Allow silence after the verdict. Separate music, effects and ambience controls. Caption meaningful sounds.

### Interface and accessibility

Start on a fictional public service portal. Keep plain functional labels alongside the jokes.

| Portal copy | Persistent plain label |
|---|---|
| Begin new assessment | New game |
| Resume participation | Continue |
| Submit a personal statement | Save game |
| Revise the historical record | Load game |
| Reasonable adjustments | Settings |
| Citizen file | Achievements |
| Withdraw consent | Quit to title |
| Exercise the right to be forgotten | Delete save |

On desktop use a wide scene above the dialogue and an optional side drawer for Files. On narrow screens stack paired entries with explicit labels. Support keyboard and pointer, visible focus, remappable text speed including instant display, text scaling, reduced motion, history, skip-read and separate volume controls. No timed reading, forced fake crashes or misleading destructive confirmations. Autosave before travel and the hearing. Provide three manual slots with day, time and location. Confirm overwrites and deletion in plain English.

## 11. Production plan

**Proposed stack.** Vue 3, TypeScript and Vite for the interface. Ink compiled for inkjs for narrative flow. Pinia holds presentation state. IndexedDB stores local saves. Use HTML, CSS and SVG for forms and documents. Add Howler.js if layered audio warrants it, Tauri 2 for desktop packaging after the browser build works, and PixiJS only if a measured rendering need emerges.

**Ownership of state.** Ink owns story variables, checks, evidence, promises and ending eligibility. The interface renders named events and sends choices back. Save the Ink state, a versioned event log, current screen and content version together. Keep settings and unlocked achievements separate. Loading must not replay a reward or append a duplicate entry. All apparent surveillance is authored fiction.

**Suggested writing files.** Use one English Ink file per day, a shared cast and variable file, separate endings, and a table of record text keyed by stable choice ID. Keep each line's original text and official paraphrase together during review. Mark recurring props, sound cues, callbacks and conditions in the scene header.

| Milestone | Deliverable | Exit test |
|---|---|---|
| 1 · Paper prototype | Enrolment, Day 1 exchange and paired record | A reader can explain what they said and what CIVIC changed |
| 2 · Vertical slice | First three days, two visits, review, phone, one correction and save/load | Two backgrounds produce distinct later lines. A reload restores the exact record |
| 3 · Complete week | Days 4–7, evidence, three motions, personal outcomes and Easter egg | All three sample playthroughs work without debug controls |
| 4 · Presentation pass | Illustrated scenes, audio, final English edit, keyboard and narrow-screen layouts | No clipped choices or inaccessible evidence. Jokes survive with sound off |
| 5 · Release candidate | Web, Linux and Windows builds, save compatibility check and timed playtests | Verify each target separately. Record actual play time and outstanding platform issues |

### Acceptance checklist

- [ ] In both routes check all three plans, Wednesday’s limited denial, Thursday’s independent confirmation, Friday’s single-topic tally and Sunday’s separate decisions. Play each itinerary with and without the optional library encounter.

- [ ] In II, test Local → Duty and Duty → Local. Repeat with an open question, the same stance and a private change of mind. Only the two public reversals trigger Violet’s quotation.
- [ ] Load immediately before and after D4.LEAD. Check that concern, trust and diary changes apply once. Test a return to a previous phase without losing any motion.
- [ ] Complete both Echo streaks separately. A skipped day, a question or a mixed set earns neither badge. Check that all posts appear even when the student never visits the shelter.

- [ ] All 27 background combinations can complete the week. Each selected background receives its promised callback.
- [ ] Every skill has a meaningful use. A player who misses every optional check can still finish.
- [ ] Test E1 with and without signatures, E2 and E3 alone and together, and all motions available at once.
- [ ] A player can support the centre for a defensible reason, preserve the pub or request scrutiny without being told which opinion is correct.
- [ ] Each ending has at least two distinct personal outcomes. Keeping a promise visibly changes something.
- [ ] Verify all 25 Route I and 24 Route II decision slots against the final script, including alternative visits and the three offers tied to promises.
- [ ] Every official misreading is traceable to a real line or event. Corrections survive saving and loading.
- [ ] All twelve achievements can be earned across multiple runs. The Easter egg is optional, short and mechanically harmless.
- [ ] A keyboard-only player can read, compare, save, load, decline the joke, delete a save and leave the game.
- [ ] All player-facing text, including errors, achievements and endings, has had a British English edit.
- [ ] Time first-time readers. If the run is long, cut repeated exposition before cutting decisions or personal consequences.

**First playtest question.** Ask the player what they were trying to save. If everyone answers “the pub”, revisit the people who need the computer room and the people who need neither.
