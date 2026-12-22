# Mind the Gap · Welcome, Citizen / Last Orders / A Matter of Concern / The Bigger Picture / Public Consultation / Keep Calm / Lessons Have Been Learned

[Play Monday to Sunday in a browser](Mind%20the%20Gap.html) · [Design](GAME_DESIGN.md) · [Art Bible](ART_BIBLE.html) · [Shared week](story/TIMELINE.md)

[一周目创作复盘](docs/FIRST_PLAYTHROUGH.md) · [后续开发大纲](docs/NEXT_EDITION.md) · Internal notes in Chinese, including spoilers.

The single HTML file includes the English story, original concept plates, interface and synthesised audio. It runs offline. Open that file directly in a current desktop browser. The smaller index.html is the development entry point and requires Vite.

## Play

- Select **New game** and choose an account. Violet has a fixed history. The Student starts with editable details and the Reporter preset. Reassign four extra points or try Local wit for the chairs response.
- Click the illustration or Continue to advance. Space and Enter advance dialogue, number keys select an available reply, Tab moves focus and Escape opens or dismisses a menu. Read longer passages by scrolling the dialogue area.
- Click a document in the scene or press **F** for **Files**. Select a sheet, switch with the arrows, compare both plans or zoom from 100% to 300% with the buttons or +/−. Scroll the enlarged image for detail. Escape returns to the same line of dialogue.
- Files reconstructs the collection from the reached beats in each save, including earlier Monday saves. Violet sees Greyford Connect before The Library. The Student sees both together. The handbill appears only at the shelter. A student who asks to see the back can read the booking line. Only Violet sees the second inscription, at home.
- Open CIVIC to compare the first statement with the summary. A student who has been misquoted can append a correction at night. Echo opens at the representation question. A skipped post stays private. The book holds dialogue and choice history.
- Use **Skip read** or **S** to fast-forward dialogue you have already advanced through on this account. It stops at new lines, choices, timed silence and chapter breaks. Press **S** again or click the scene to stop.
- Press **H** or open **History** to review dialogue. **Return to choice** restores the moment before a reply or an optional action. Confirming replaces the autosave. Save manually first to keep both branches.
- After finishing, select **Replay chapter** on the title screen. Each account keeps its latest completed week separately, including the character and earlier decisions. Read dialogue and completed weeks remain on this device when you replace a save.
- Older saves can recover choices and chapter starts from their story so far. They lacked timestamps for optional actions, so recovered checkpoints carry Echo replies into the next day and restore attachments at the motion. An ending letter alone cannot reconstruct a week.
- Sound starts muted. Use the speaker or Settings for rain and interface sounds. Text appears instantly. Settings also controls text scale and transitions.
- Every decision or advance updates the autosave. Use the save icon for one of three manual snapshots before trying the other route. Load and delete from Load game. Continue opens the autosave or the most recent manual slot if no autosave exists.
- Saves live in IndexedDB in the current browser profile. Private sessions, different origins, moving a local file and clearing browser data can affect access. A warning appears if persistence is unavailable. No information is sent to a server.

## Collection deadlines

Start a new week or replay Monday to use the new timetable. Weeks already at Wednesday or later in older builds keep their original collection rules and scene order. The new Files interface works with either timetable.

Open **Files → Brief** to check the plans you have seen, outstanding documents and commitments. The folders show only material you have reached. The hearing brief distinguishes a collection reservation from a document in hand.

## Scope

Seven days, two accounts. Choose **Tuesday · Last Orders** on the Monday closing screen. Existing Monday saves can continue from the same dialogue or closing screen. Choose **Wednesday · A Matter of Concern** at the end of Tuesday. Older Tuesday saves use the same scene positions.

- Visit the Crown for a redacted room diary (E1), or walk the high street for the diversion notice. Inspect the partial floor plan in Files once it reaches your character. Files calls it **Unidentified floor plan** throughout Tuesday.
- Violet can protect her source or credit the club. The Student makes a separate agreement with a volunteer or driver. Review it in History. The public thread is independent of the daily Echo post. Silence creates no new CIVIC entry.
- Tuesday choices, undertakings and the exact public response persist for later chapters. Echo keeps each day’s reply separate. The Student can choose one unused Chatter topic each evening.

- On Wednesday, use **Files → Plans → Compare crop** after the entry changes to **Project Harbour**. Violet receives the photocopy at the shelter. The Student sees the missing margin on the afternoon visit. The timing and status of current negotiations remain unknown.
- A pinned correction or removal affects Echo. The private diary stays out of CIVIC. An attached correction leaves the original entry visible. The clerk offers early access only if the lead promised confidentiality. History shows whether the promise survived. Early access brings the service schedule on Thursday morning. Filing the correction gives you an index slip. With an early schedule you can use the slip on Thursday morning to reserve E3 for Friday at college. You still have to collect it instead of booking Room B. Otherwise the register reopens on Saturday.
- Three different evening Chatter topics across the first four days let the Student encounter an optional save-screen joke. The exchange takes place in the dialogue panel. Real saves and the concern band remain unaffected.

### Thursday · The Bigger Picture

Choose **Thursday · The Bigger Picture** at Wednesday’s close, including after loading a Wednesday save.

- Both leads get the tender clarification at 12.10. At 13.00 inspect **Files → News → Press** and select a headline to see the exact sentence that supports it. The clarification is separate from the evidence ledger.
- Choose the town hall for the service schedule or the high street for the delivery check and the encounter at the copier. Oliver can reserve a missing schedule that evening. You must collect it in person on Friday. Without a reservation the deadline passes. If you have the schedule he can sketch the bay, but a sketch lacks the van measurements unless you visited Yusuf.
- With both public pages in hand, use **Files → Evidence → Compare evidence**. Mark two linked entries per page, check the links, choose a supported conclusion and select **Attach both pages**. Reading the documents alone leaves them separate. You can attach them later, including on the closing screen.
- The Student can revisit Tuesday’s public statement. A direct reversal invites a response from Violet. The available skill replies depend on what you knew before taking Oliver’s offer. Review the two quotations in CIVIC and attach public context if desired.
- **Who unlocks the door?** At 20.10, keep your position or decline to post to check Oliver’s leaflet privately. Try Reporter with the town hall schedule, then Local wit. Returning the sheet is always possible. Saves made before this update that have already answered Thursday’s post keep their old sequence.

### Friday · Public Consultation

Choose **Friday · Public Consultation** at Thursday’s close. An existing Thursday save keeps its original dialogue position and choices.

- At 09.10, inspect **Files → Plans → Three drawings**. Select any drawing for its full caption. Both accounts hear Violet correct the record and the chair explain what the consultation covers.
- Only the college has redacted slips if you missed the club diary. Choose between signatures at the Crown and a college visit. At college you can book Room B or collect a reserved annex. Use **Compare evidence** to attach the annex and declaration together.
- At the delivery desk, an existing reference is verified. Otherwise Violet files with Yusuf’s permission. The Student can file or return the request.
- At 16.00, inspect **Questionnaire** for the original and **My form** for your copy after the decision. The Student can add a rider. A returned rider is stamped outside scope. A retained rider stays private. Neither counts towards an accommodation vote. The reverse entry adds one CIVIC concern. Private diary captions stay out of the assessment.
- A live promise brings a second offer. Revealing the source buys the first speaking slot and ends the promise. The Student can answer **Echo → Democratic Participation** from the survey onwards.
- At 21.00, open **Gazette** for the figures behind the headline.

The prototype assumes 47 other returned forms, all classified as favourable. Only Greyford Connect appears on the ballot.

| Your answer | Favourable | Returned | Headline |
| --- | ---: | ---: | --- |
| Any printed box, including a request for information | 48 | 48 | Unanimous welcome |
| Against demolition on the reverse | 47 | 48 | Broad welcome |
| Keep the form | 47 | 47 | Unanimous welcome |

[Three drawings](preview/friday-plans.jpg) · [Survey](preview/friday.jpg) · [Student copy on mobile](preview/friday-mobile.jpg) · [Evening edition](preview/friday-gazette.jpg)

### Saturday · Keep Calm

Choose **Saturday · Keep Calm** from the Friday closing screen. A Friday save keeps the same scene positions.

- At 10.16, Violet gets a call about the swallow handbill. The Student receives a note from the clerk. Only Violet hears her father’s explanation.
- At 14.00, go to the gathering for signatures or the public register for the declaration. Both routes see the same exchange, in person or through the Gazette clip. Reopen **Files → News → Placards** to check the clipping. The Student can answer **Echo → Freedom of Speech** from the visit choice.
- At 17.15, Oliver can help with directions, a lunch delivery or cleared recordings. Neither the petition nor Room B can be recovered. You can also rehearse.
- At the press deadline, a third refusal earns **A Matter of Principle** in this save. Giving the editor a name buys space in print. Only Friday’s offer changes speaking order. A broken promise leaves the Student with rounded public figures.
- At 22.40, open **Sunday papers** for the speaking order and available motions. The centre proposal is always available. Keeping the Crown needs booking evidence and signatures. Scrutiny requires the schedule and declaration attached together. Use **Compare E2 and E3 → Check links**, choose a conclusion and select **Attach both pages**, then return to **Sunday papers** to review the updated list. No time passes during comparison.

[Opposing placards](preview/saturday-placards.jpg) · [Gazette clip on mobile](preview/saturday-mobile.jpg) · [Hearing papers](preview/saturday-hearing.jpg)

### Sunday · Lessons Have Been Learned

Select **Sunday · Lessons Have Been Learned** at Saturday’s close. A manual save there lets you revisit the hearing with the same papers.

- At 09.35 the shelter has gone. At 11.00 choose a witness or speak alone. Friday’s first slot changes the speaking order. A witness gives evidence outside the minute. The Student can invite Violet to hear what she says after the microphone cuts out. After three refusals, the Student can instead ask the clerk to enter anonymous figures. Testimony never replaces public papers.
- The clock follows the script. Reading, opening Files and considering a choice never cost seconds. The hearing concerns the permanent project. Returned riders are read aloud. An opening statement about interim use does not select the motion.
- **The record, please** gives the Student skill replies at 2 points. Reason needs E2 and Cynicism needs E3. With Nerve 2, choose “I’ve got seventeen seconds left.” to hold the floor. Only this silence counts down in real time. Open a dialog to pause, or choose **Skip silence** to reach the same ending. Older saves past witness selection retain the original hearing.
- At **One recommendation**, inspect the requirements and attach the service schedule and register if available. Cancel the confirmation to keep editing. Confirming closes the evidence record. Where offered, abstention or an unsupported objection leaves the draft in force. The final quotation is a separate decision.
- The Student’s last Echo question is available from witness selection. A seven-day run of support or opposition earns a closing line. A question or skip breaks the run. Replies from different saves never combine.
- Three months later, the Gazette reports the outcome. The club, archive, delivery arrangements and one private message reflect earlier choices. CIVIC compares the first and last statements with the official record. Continue through the last shot to reach **End of Sunday**.

[Greyford Quay](preview/sunday-stop.jpg) · [Hearing](preview/sunday-hearing.jpg) · [Second row on mobile](preview/sunday-student.jpg)

### After the hearing

**The Minutes** and the title illustration follow the latest completed outcome. Finish both accounts in the same browser profile and origin to unlock **CIVIC · Internal**. The review is fictional and does not change your saves. The game never requests your home address.

### A Hypothetical Conversation

After finishing either account, choose **New game**, select an account and confirm the new week. Monday now begins at 08.47 in the Chief Executive’s office. Click or use Space or Enter to advance. **Skip scene** goes straight to college. The menu offers manual saves, loading and settings. **Continue** resumes from the saved line.

The office exchange responds to the previous ending, the reverse of the questionnaire and a seven-day Echo streak. Later trials and the two-account review have separate inserts. The conversation is outside the playable characters’ records. The week itself starts with fresh choices.

[Two-shot](preview/office-pair.jpg) · [Arthur Bell](preview/office-bell.jpg) · [Sir Edmund Vale](preview/office-vale.jpg)

The local IndexedDB entry `completion7` records each route’s outcome, the latest completed trial number and the previous participant’s display name, outcome, reverse response flag and Echo streak. Older records can recover details from a matching completed save. Missing details are omitted. It survives starting a new game and deleting individual slots. Clearing this browser’s site data also removes the unlocks.

A cross-save achievement gallery, native desktop packaging and production character layers are outside this version. The computer room shares the college illustration. The plan sheets and handbill are reference material. They do not count as the room diary or procurement evidence. Upbringing affects Monday evening. Cultural ties affect Tuesday’s conversation about the sale. Finance changes the Student’s question about the staffing worksheet on Friday.

## Development

Use Node 22.13 or newer and npm. Run `npm ci` then `npm run dev` for the local server. Run `npm test` for story regressions, `npm run test:balance` for the previous and current timetable comparison, `npm run test:components` for twelve full weeks using an in-memory Vue renderer, and `npm run build` to recreate dist and the portable HTML file. The build embeds the concept plates, the eight-panel Sunday illustration and four document illustrations from art, plus the three project marks, and the documents from src/Papers.vue, src/ThursdayPaper.vue, src/FridayPaper.vue and src/SaturdayPaper.vue. No CDN is needed at runtime.

Vue 3 renders the current beat from src/story.ts and the daily scripts src/tuesday.ts, src/wednesday.ts, src/thursday.ts, src/friday.ts, src/saturday.ts, src/sunday.ts and src/ending.ts. A save holds the route, player profile, decision map, Echo response and cursor. Rebuilding the history from those inputs prevents double application of effects. Keep stable identifiers and increment the save version or provide a migration when reordering scenes. The current slice uses this TypeScript script in place of Ink.

For an optional browser smoke test, make Playwright available to Node and point CHROME_BIN at a local Chrome executable if it is not installed at /usr/bin/google-chrome. Run `node tests/browser.cjs` after building. The test uses an isolated context and writes screenshots to /tmp. Set ROUTE=student or ROUTE=violet for shorter runs.

Run `node --experimental-strip-types tests/print-room.cjs` with Playwright to check the narrow-screen skill menu, keyboard selection, private history boundary and autosave positions before and after P1.1.

Run `node --experimental-strip-types tests/hearing.cjs` with Playwright for the student’s timed silence, pause, reload and skip.

Run `node --experimental-strip-types tests/sunday.cjs` with the same Playwright setup to exercise Sunday separately. The test creates Saturday autosaves in a temporary browser profile, visits every ending with both accounts, reloads the final report and checks the two-account unlock.

Run `node tests/fieldwork.cjs` to check the late E2 route, incorrect inferences and returning to Friday before collection.

Run `node tests/replay.cjs` to finish both accounts, reload, replay a day, rewind a choice and check read skipping.

Run `node --experimental-strip-types tests/office.cjs` with Playwright to check first-play gating, completion, both new-game routes, resuming the office scene and skipping it.
