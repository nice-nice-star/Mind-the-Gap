# Mind the Gap · Welcome, Citizen / Last Orders / A Matter of Concern / The Bigger Picture

[Play Monday to Thursday in a browser](Mind%20the%20Gap.html) · [Design](GAME_DESIGN.md) · [Art Bible](ART_BIBLE.html) · [Shared week](story/TIMELINE.md)

The single HTML file includes the English story, original concept plates, interface and synthesised audio. It runs offline. Open that file directly in a current desktop browser. The smaller index.html is the development entry point and requires Vite.

## Play

- Select **New game** and choose an account. Violet has a fixed history. The Student starts with editable details and the Reporter preset. Reassign four extra points or try Local wit for the chairs response.
- Click the illustration or Continue to advance. Space and Enter advance dialogue, number keys select an available reply, Tab moves focus and Escape opens or dismisses a menu. Read longer passages by scrolling the dialogue area.
- Click a document in the scene or press **F** for **Files**. Select a sheet, switch with the arrows, compare both plans or zoom from 100% to 300% with the buttons or +/−. Scroll the enlarged image for detail. Escape returns to the same line of dialogue.
- Files reconstructs the collection from the reached beats in each save, including earlier Monday saves. Violet sees Greyford Connect before The Library. The Student sees both together. The handbill appears only at the shelter. A student who asks to see the back can read the booking line. Only Violet sees the second inscription, at home.
- Open CIVIC to compare the first statement with the summary. A student who has been misquoted can append a correction at night. Echo opens at the representation question. A skipped post stays private. The book holds dialogue and choice history.
- Sound starts muted. Use the speaker or Settings for rain and interface sounds. Text appears instantly. Settings also controls text scale and transitions.
- Every decision or advance updates the autosave. Use the save icon for one of three manual snapshots before trying the other route. Load and delete from Load game. Continue opens the autosave or the most recent manual slot if no autosave exists.
- Saves live in IndexedDB in the current browser profile. Private sessions, different origins, moving a local file and clearing browser data can affect access. A warning appears if persistence is unavailable. No information is sent to a server.

## Scope

Four days, two accounts. Choose **Tuesday · Last Orders** on the Monday closing screen. Existing Monday saves can continue from the same dialogue or closing screen. Choose **Wednesday · A Matter of Concern** at the end of Tuesday. Older Tuesday saves use the same scene positions.

- Visit the Crown for a redacted room diary (E1), or walk the high street for the diversion notice. Inspect the partial floor plan in Files once it reaches your character. Files calls it **Unidentified floor plan** throughout Tuesday.
- Violet can protect her source or credit the club. The Student makes a separate agreement with a volunteer or driver. Review it in History. The public thread is independent of the daily Echo post. Silence creates no new CIVIC entry.
- Tuesday choices, undertakings and the exact public response persist for later chapters. Echo keeps each day’s reply separate. The Student can choose one unused Chatter topic each evening.

- On Wednesday, use **Files → Compare crop** after the entry changes to **Project Harbour**. Violet receives the photocopy at the shelter. The Student sees the missing margin on the afternoon visit. The timing and status of current negotiations remain unknown.
- A pinned correction or removal affects Echo. The private diary stays out of CIVIC. An attached correction leaves the original entry visible. The clerk offers early access only if the lead promised confidentiality. History shows whether the promise survived. Early access brings the service schedule on Thursday morning. Filing the correction opens the public register.
- Three different evening Chatter topics across the first four days let the Student encounter an optional save-screen joke. The exchange takes place in the dialogue panel. Real saves and the concern band remain unaffected.

### Thursday · The Bigger Picture

Choose **Thursday · The Bigger Picture** at Wednesday’s close, including after loading a Wednesday save.

- Both leads get the tender clarification at 12.10. At 13.00 inspect **Files → Press** and select a headline to see the exact sentence that supports it. The clarification is separate from the evidence ledger.
- Choose the town hall for the service schedule or the high street for the delivery check and the encounter at the copier. Oliver can collect a missing schedule in the evening. If you already have one, he can check the alternative unloading point.
- With both public pages in hand, use **Files → Compare evidence → Attach both pages**. Reading the documents alone leaves them separate. You can attach them later, including on the closing screen.
- The Student can revisit Tuesday’s public statement. A direct reversal invites a response from Violet. The available skill replies depend on what you knew before taking Oliver’s offer. Review the two quotations in CIVIC and attach public context if desired.
- Both routes stop at the close of Thursday. The Friday consultation and the results of your preparations are still in the screenplay.

Later chapters, the complete political simulation, achievements, native desktop packaging and production character layers are outside this slice. The computer room shares the college illustration. The plan sheets and handbill are reference material. They do not count as the room diary or procurement evidence. Upbringing affects Monday evening. Cultural ties affect Tuesday’s conversation about the sale. Finance remains available for later scenes.

## Development

Use Node 22.13 or newer and npm. Run `npm ci` then `npm run dev` for the local server. Run `npm test` for the branch matrix and `npm run build` to recreate dist and the portable HTML file. The build embeds the three concept plates and four document illustrations from art, plus the three project marks, and the vector documents from src/Papers.vue. No CDN is needed at runtime.

Vue 3 renders the current beat from src/story.ts and the daily scripts src/tuesday.ts, src/wednesday.ts and src/thursday.ts. A save holds the route, player profile, decision map, Echo response and cursor. Rebuilding the history from those inputs prevents double application of effects. Keep stable identifiers and increment the save version or provide a migration when reordering scenes. The current slice uses this TypeScript script in place of Ink.

For an optional browser smoke test, make Playwright available to Node and point CHROME_BIN at a local Chrome executable if it is not installed at /usr/bin/google-chrome. Run `node tests/browser.cjs` after building. The test uses an isolated context and writes screenshots to /tmp. Set ROUTE=student or ROUTE=violet for shorter runs.
