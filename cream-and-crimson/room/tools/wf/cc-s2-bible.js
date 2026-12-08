export const meta = {
  name: 'cc-s2-bible',
  description: 'Cream & Crimson Season 2: E10 path digest, Fable season bible, audits, revision',
  phases: [
    { title: 'Digest', detail: 'what actually happened on the E10 path' },
    { title: 'Bible', detail: 'Fable showrunner writes the Season 2 bible' },
    { title: 'Audit', detail: 'canon/user-direction and craft review' },
    { title: 'Revise', detail: 'showrunner applies findings' },
  ],
}
const R = '/home/user/quartus/cream-and-crimson'
const P10 = R + '/room/drafts/s1e10'

phase('Digest')
await agent(`You are the continuity researcher for CREAM & CRIMSON. The player finished S1E10 "The Bucket" (the Season 1 finale). Their save is summarized in ${R}/room/story/save_after_s1e10.md (earlier choices in save_after_s1e01-09.md; earlier digests ${R}/room/story/s1e01-s1e09_canon_digest.md). E10's scene source files are ${P10}/*.js (PART format; engine format in ${R}/room/ENGINE_SPEC.md; reading order in ${R}/room/drafts/s1e10_header.js). First determine exactly which E10 scenes are ON THE PLAYER'S PATH by replaying the canon save (forks e10c4_offer = Refuse, e10c7_true = The debt, plus inline forks). Read every on-path scene, resolving every if/cond against the player's choices and flags. Write ${R}/room/story/s1e10_canon_digest.md: (1) scene-by-scene account of what the PLAYER actually read (concrete, with memorable lines verbatim where short); (2) the state of every relationship at season end; (3) open threads and promises (who knows what about whom; Strickland's weapons and their exact state; Owen's case; Dani's Merrillville Saturday; the Kincaid family thing that surfaced; Caroline's cutaways and the final hook); (4) facts later seasons must not contradict; (5) runners/callbacks; (6) continuity bugs. Keep it to 5-9k words. Return a 10-line summary.`, { label: 'E10 path digest', phase: 'Digest', model: 'sonnet' })

phase('Bible')
const BIBLE_TASK = `You are the SHOWRUNNER of CREAM & CRIMSON (Fable), a text-based choice-driven prestige-TV college drama (IU Bloomington, 2009-10; leads Wes Kincaid and Caroline Whitlock in a very slow burn). Write the SEASON 2 BIBLE: ${R}/room/story/season2_bible.md (SEALED: the player never sees it).
Read in full first: ${R}/room/DECISIONS.md. Everything there is canon and overrides everything. Especially:
- the STANDING RULE (write only for the player's canon path);
- the privacy rule as CLARIFIED;
- SERIES DIRECTION, ERA PACING, the CHEATING RULE, WES'S GIRLS BY SEASON, WHITNEY, DANI AFTER THE BREAKUP, THE FIRST SUMMER, the METER REVIEW;
- the full "SEASON 2 PLAN" block and the "RUTH ANN AND WES, refined" entry, which are the user's direct answers for this season. Follow them exactly, including the user's Hannah beats and Dani saying Caroline's name once.
Also read: ${R}/room/story/season1_bible.md (its structure is your format model, esp. §5 stats, §7 episode outlines, §10 decisions); ${R}/room/story/save_after_s1e10.md and s1e10_canon_digest.md (+ earlier digests as needed); ${R}/room/story/s1e10_beats.md (its S2 carry-forward table); ${R}/room/characters/leads.md (incl. sealed §10) and cast_bible.md; ${R}/room/research/.
Verify December 2009 - January 2010 facts you use with WebSearch: IU fall 2009 finals week dates, winter break, spring 2010 classes start, IU Panhellenic spring 2010 recruitment dates, IU basketball December 2009 schedule, news events, weather/snow, songs and films released by date (e.g. Avatar Dec 18, 2009), Chicago New Year's options, and Carmel and Lake Forest geography.
The bible must contain:
1. A season logline and themes.
2. A calendar of all 8 episodes (dates; ~4 December in Bloomington, ~4 winter break), with E8 the finale ending on the return to campus about Jan 8-10, 2010, as Caroline's recruitment begins.
3. Per-episode outlines (cold open, A/B/C stories, set pieces, romance per episode: every episode needs a romantic scene, and heat levels; major choices and forks; needle-drops; plants; road stingers) for E1-E8. Dani's finals-week breakup and the same-night crack (comfort touch she does not move away from; the almost-kiss she stops with "not yet"; the next-night Corrections Desk line), the December hookups, Hannah over break, the one in-person Wes/Caroline meeting over break, Strickland's escalation (one weapon used, real consequences, no final showdown), the Kincaid family thread over break, Ruth Ann build, Caroline's Lake Forest cutaways (short and costly with Reid), and Whitney quiet.
4. Character arcs for S2 (Wes, Caroline, Dani, Hannah, Ruth Ann, Tack, Owen, Cole, Strickland, Reid, Nora, Jim, Ellen, Isaiah, floor and house ensemble; new characters marked †).
5. §5-style stat changes: new S2 caps (romance meters to 20: caroline.*, dani.*, hannah.*; all others 15), with thresholds re-set so that 10/10 reads like 10/20, and any new stats or flags.
6. The SEALED mystery and secrets track for S2: which plants advance, what stays hidden, and the leads §10 budget.
7. An S2 end-state and an S3 hand-off (spring: Caroline's rush; the public best friendship begins only after BOTH the breakup AND recruitment; girlfriend #2; the Ruth Ann "talking" stretch in S3-S4).
8. Per-episode word targets (standard ~27-30k; E8 ~35-40k).
9. Risks and an audit checklist.
Write it for the canon save only. Also write ${R}/room/story/season2_shape_PUBLIC.md: a short spoiler-free season shape for the user (dates, episode count, which worlds each episode lives in; no outcomes, twists or sealed material), modeled on season1_shape_PUBLIC.md. Return a 15-line summary of the major structural decisions you made beyond the user's direction (no sealed details), and anything in the user's direction you found in tension.`
const bible = await agent(BIBLE_TASK, { label: 'Fable showrunner: S2 bible', phase: 'Bible', model: 'fable' })

phase('Audit')
const AUD = `You are an auditor in the CREAM & CRIMSON writers' room. Review ${R}/room/story/season2_bible.md and ${R}/room/story/season2_shape_PUBLIC.md against ${R}/room/DECISIONS.md (canon; the user's direct S2 answers are in the "SEASON 2 PLAN" block and "RUTH ANN AND WES, refined"), ${R}/room/story/season1_bible.md, ${R}/room/story/save_after_s1e10.md, ${R}/room/story/s1e10_canon_digest.md (+ earlier digests), ${R}/room/characters/leads.md, and cast_bible.md. Do NOT edit files. Report a numbered list: section, quoted text, problem, concrete fix, severity BLOCKER/SHOULD/NIT.`
const audits = await parallel([
  ['canon + user direction', `${AUD}\nLENS: every user decision honored exactly. Check:\n- breakup in finals week; Dani says Caroline's name once; she is teary with no fight and they part on a good note; no contact until January;\n- the crack night: comfort touch she does not move away from; the almost-kiss stopped by Caroline's "not yet"; no confession; nothing sexual; the next-night desk line;\n- December hookups (not Whitney; the off-limits list);\n- Hannah over break, including the user's beats;\n- exactly one in-person meeting over break, with no kiss;\n- Caroline/Reid short and costly, with nothing against her will;\n- Strickland escalates but does not end;\n- the Ruth Ann build only, peak deferred;\n- the Kincaid thread;\n- ERA PACING (no kiss in S2; the kiss era is sophomore year);\n- the CHEATING RULE; Whitney timing; the privacy rule as clarified; the public friendship only after BOTH conditions;\n- canon-save continuity with S1 as the player read it;\n- the SEALED budget (leads §10, the mystery solution);\n- the PUBLIC shape leaks nothing;\n- content safety (all 18+; never sexualize minors).`],
  ['craft + facts', `${AUD}\nLENS: is this a great second season of prestige TV? Check:\n- each episode has a real engine, set piece and romance;\n- escalation across 8 episodes and the finale lands;\n- the ensemble gets real stories;\n- the choices are meaningful, with real forks;\n- the stat caps and thresholds are coherent.\nAlso check period accuracy for Dec 2009 - Jan 2010 (use WebSearch for doubts): IU finals and break dates, spring recruitment timing, events, releases, geography.`],
].map(([label, p]) => () => agent(p, { label: 'audit: ' + label, phase: 'Audit', model: 'sonnet' })))

phase('Revise')
const rev = await agent(`${BIBLE_TASK}\n\nREVISION PASS: the bible and public shape are already written. Read them, then apply every BLOCKER and every SHOULD you agree with (and cheap NITs) from these audits. Say which you rejected and why.\n\n=== AUDIT 1 ===\n${audits[0]}\n\n=== AUDIT 2 ===\n${audits[1]}\n\nReturn: (a) the 15-line structural summary (updated), (b) the findings applied and rejected, (c) a spoiler-free 8-line season shape for the user.`, { label: 'Fable showrunner: S2 bible revision', phase: 'Revise', model: 'fable' })
return { bible, rev }
