export const meta = {
  name: 'cc-s1e08',
  description: 'Cream & Crimson S1E08: path digest, Fable beat sheet, scene writers, assemble, audit, fix',
  phases: [
    { title: 'Digest', detail: 'what actually happened on the player path' },
    { title: 'Beats', detail: 'Fable showrunner writes the E8 beat sheet' },
    { title: 'Write', detail: 'scene writers (Fable on Wes/Caroline TIER-1, Opus elsewhere)' },
    { title: 'Assemble', detail: 'header, recap, dossiers, assemble + validate' },
    { title: 'Audit', detail: 'canon/sealed, voice, period, playtest' },
    { title: 'Fix', detail: 'apply findings' },
  ],
}
const R = '/home/user/quartus/cream-and-crimson'
const D = R + '/room/drafts/s1e08'
const P1 = R + '/room/drafts/s1e01'
const P2 = R + '/room/drafts/s1e02'
const P3 = R + '/room/drafts/s1e03'
const P4 = R + '/room/drafts/s1e04'
const P5 = R + '/room/drafts/s1e05'
const P6 = R + '/room/drafts/s1e06'
const P7 = R + '/room/drafts/s1e07'

phase('Digest')
const digest = await agent(`You are the continuity researcher for CREAM & CRIMSON. The player finished S1E07 "Thriller". Their save is summarized in ${R}/room/story/save_after_s1e07.md (earlier choices in save_after_s1e01-06.md; earlier digests ${R}/room/story/s1e01-s1e06_canon_digest.md). E7's scene source files are ${P7}/*.js (PART format; engine format in ${R}/room/ENGINE_SPEC.md; reading order in ${R}/room/drafts/s1e07_header.js). First determine exactly which E7 scenes are ON THE PLAYER'S PATH by replaying the canon save (forks: e7c1_page via flag page.road, e7c6_drew). Read every on-path scene, resolving every if/cond against the player's choices and flags, and the option responses they actually picked. Write ${R}/room/story/s1e07_canon_digest.md: (1) a scene-by-scene account of what the PLAYER actually read (concrete: who said what, physical details, objects, running jokes, exact memorable lines worth calling back, verbatim where short); (2) the state of every relationship at episode end; (3) open threads and promises (who knows what about whom; what Dani has seen; what Ruth Ann and Whitney have each gathered); (4) facts established that later episodes must not contradict; (5) runners/callbacks available; (6) continuity bugs you notice. Keep it to 5-9k words. Return a 10-line summary including the on-path scene list.`, { label: 'E7 path digest', phase: 'Digest', model: 'sonnet' })

phase('Beats')
const GROUPS = { type: 'object', properties: { groups: { type: 'array', items: { type: 'object', properties: { ids: { type: 'array', items: { type: 'string' } }, tier1: { type: 'boolean' }, notes: { type: 'string' } }, required: ['ids', 'tier1', 'notes'] } }, order: { type: 'array', items: { type: 'string' } }, summary: { type: 'string' } }, required: ['groups', 'order', 'summary'] }
const beats = await agent(`You are the SHOWRUNNER of CREAM & CRIMSON (Fable). Write the beat sheet for S1E08 "Watch Check" (per the bible, Mon Nov 2 - Sun Nov 8, 2009; adjust if the path demands) on the PLAYER'S ACTUAL PATH.
STANDING RULE: write ONLY for the player's canon path (DECISIONS 'WRITE ONLY FOR THE PLAYER'S PATH'): no hedging or conditionals for earlier choices they did not make; recaps, bios and callbacks assume the canon save exactly; choices inside this episode still get fully written outcomes.
Read, in full: ${R}/room/DECISIONS.md. Everything there is canon and overrides the bible. In particular:
- The STANDING RULE.
- The CANON 'WHEN THE FRIENDSHIP GOES PUBLIC' (private until Dani's breakup AND January recruitment; never on Lambda Nu property).
- The SERIES DIRECTION block and everything after it: Dani's breakup; the CHEATING RULE; Whitney timing; Ruth Ann timing; Wes's girls by season; the first summer; Dani after the breakup; era pacing; the METER REVIEW rule.
- Most importantly, "Showrunner notes after S1E07 (for E8)":
  - DANI'S BREAKUP MOVES TO DECEMBER (S2). The bible's E8 dock breakup and the 'last time' framing are VOID. E8-E10 build toward it, with Dani seeing more each episode, unsaid.
  - CUT the bible's Whitney-night branch.
  - No physical intimacy with anyone but Dani while he is with Dani. The Hannah option is non-physical only.
  - No Ruth Ann kiss with Wes.
  - The 3 a.m. off-the-record call with Caroline is fine.
  - E8 focus is WES UNDER PRESSURE: the fraternity (barn, Brick, Sully) and the temper storylines, with Caroline and Dani as his two anchors pulling in different directions.
- Also: Caroline/Reid scenes stay short (uninterested, dutiful); primary intimacy is dramatized, never summarized; no duration phrasing in sex scenes reaching before 18; pilot length ~27-30k words.
Also read: ${R}/room/story/season1_bible.md (esp. §2, §4, §5, §6, §7 E8 and neighbors E9-E10, §8, §9, §10 incl. all of 10.A-10.F), ${R}/room/story/save_after_s1e07.md (+ earlier saves), ${R}/room/story/s1e07_canon_digest.md (+ earlier digests), ${R}/room/story/s1e07_beats.md (format model), ${R}/room/characters/leads.md (incl. sealed §10), ${R}/room/characters/cast_bible.md, ${R}/room/research/ (verify Nov 2-8 2009 events you use; WebSearch where needed), ${R}/room/ENGINE_SPEC.md. Skim several E7 scene files in ${P7} for voice (lot_fight, wells_three, cut_gyros, gyro_desk, dani_rosie, dunn_street).
Adapt the bible's E8 outline to the canon save exactly. Key points of the save:
- Page 41 went to the PRESS (Caroline); Wes's name was in the paper.
- He laughed at Strickland.
- The fight: "I'm being careful with her" (Dani, plainly).
- He told Dani everything he could at the gyro desk.
- He defended Drew at chapter, outing himself as the person present.
- "I hope you're okay, man" to Tanner.
- He gave Tack a job at the backfire.
- He was exactly a pair of hands for Hannah and gave a half statement.
- Tack bond is 9; hannah.bond is 10; dani.bond and dani.trust are 10; caroline is at 10/10/10.
- Plus everything else in the save.
Re-plan E8-E10's runway so the S1 finale (Thanksgiving) sets up December's breakup, and log the plan in bible §10 (as 10.G). Make it deep and specific to this path. Romance: Wes/Dani explicit and fully dramatized (not 'the last time'), plus other ensemble romance per the bible where it does not violate canon. 6-10 major choices, 1-2 true forks, carry-forward flags, 'previously' lines for the canon save. Target ~27-30k words on the path (word targets per scene). Mark TIER-1 scenes. Include era/phone notes, needle-drops (released by scene date), verified calendar, plants (sealed budget), an audit checklist, and a carry-forward table.
Write it to ${R}/room/story/s1e08_beats.md (SEALED).
Then return structured output: groups = writer assignments (2-4 scenes each; all Wes+Caroline scenes in as few groups as possible with tier1:true), notes = guidance per group; order = all scene ids in reading order; summary = 5-line spoiler-free summary (no outcomes, no twists).`, { label: 'Fable showrunner: E8 beats', phase: 'Beats', model: 'fable', schema: GROUPS })

const COMMON = `You are a writer in the CREAM & CRIMSON writers' room, writing S1E08 "Watch Check" of a text-based choice-driven prestige-TV college drama set at IU Bloomington, Fall 2009.
MUST READ before writing:
- ${R}/room/DECISIONS.md (canon; overrides everything; NOTE all showrunner notes incl. the newest ones: no consent check-in beats as a device; primary intimacy must be dramatized, never summarized; STANDING RULE: write only for the player's canon path, no hedging for other earlier choices; after S1E07: Dani's breakup is in DECEMBER (S2), NOT this episode; Dani keeps seeing more, unsaid; NO Whitney with Wes; NO physical intimacy with anyone but Dani; NO Ruth Ann kiss with Wes; focus is Wes under pressure (fraternity/temper) with Caroline and Dani as anchors pulling different ways; Ruth Ann and Whitney simmer; the CHEATING RULE (Wes never cheats before Caroline); Caroline closer but PRIVATELY (no public best-friend pair until after Dani's breakup AND January recruitment; she never sets foot on Lambda Nu property), milestones do not move (no cheating, no Reid admission, no kiss); no duration phrasing in sex scenes reaching before 18; Whitney quiet seeding only)
- ${R}/room/ENGINE_SPEC.md and ${R}/game/episodes/demo.js (format example; content is placeholder)
- ${R}/room/story/s1e08_beats.md: header, branch map, choice index, carry-forward, word targets, audit checklist, and the FULL entries for your scenes plus neighbors. Hit every beat, canon line, choice id/option/effect/flag.
- ${R}/room/story/s1e07_canon_digest.md (+ earlier digests) (what the player actually read: honor every established fact, call back naturally) and ${R}/room/story/save_after_s1e07.md
- ${R}/room/characters/leads.md (§10 SEALED: subtext only), ${R}/room/characters/cast_bible.md (your characters), ${R}/room/story/season1_bible.md (§5 stats, E8, §10), research in ${R}/room/research/ (esp. s1_factcheck.md).
- Read 2-3 E7 scene files in ${P7} (e.g. lot_fight.js, wells_three.js, gyro_desk.js, dani_rosie.js, dunn_street.js) and MATCH THEIR VOICE AND QUALITY; the user called E7 great and loved E6 (slow burn picking up; the privacy rules and her public-voice warning say more than they literally say; Ruth Ann and Whitney gathering information), called E5 great and heavy, loved E4's building tension and E2.
STYLE: third-person past tense prestige-TV prose; cinematic, specific, funny, sensory 2009 Bloomington; Gilmore-fast dialogue; Greek x Euphoria warmth and rawness; no purple prose or cliché; dramatize, don't summarize. Each p block = one paragraph. Phone blocks for texts/Facebook/BBM (Wes iPhone 3GS; Caroline BlackBerry; Dani prepaid Razr, short texts; Hannah LG enV3; FB 2009 statuses start "Name is"). Real songs only if actually released by the scene date.
CONTENT: intimacy LITERARY-RAW, explicit and anatomically frank where the beats call for sex, character/emotion-driven, all participants 18+, never sexualize minors. Real public figures only as the beats allow, no invented conduct.
CHOICES: exact choice ids from the beat sheet, tone tags, inline option responses via option.blocks, forks via goto, effects via stat/flag/log (short past-tense spoiler-free logs), hints only where beats ask, cond+lockedHint for temper locks, if blocks for carry-forwards. Expression helpers: s, f, has(), chose(id, idxOrText).
OUTPUT: each scene as its own file ${D}/<sceneId>.js containing exactly one PART('<sceneId>', { title, location, time: 'Mon Nov 2, 2009 · 2:00 PM', pov, heat, blocks:[...], next }); Plain JS object literal; double quotes or backticks (never \${ in backticks); curly quotes/apostrophes in prose preferred. Write big scenes in several steps. Then run node ${R}/room/tools/check_part.js ${D}/<sceneId>.js until OK, no ERROR. Hit word targets (±10%).
Do NOT write other files, touch game/, or commit. Return one line per scene: id, words, choice ids, exits, deviations (or none).`

phase('Write')
const groups = (beats && beats.groups) || []
const written = await parallel(groups.map((g, i) => () => agent(`${COMMON}\n\nYOUR SCENES: ${g.ids.join(', ')}.\nSHOWRUNNER NOTES FOR YOU: ${g.notes}${g.tier1 ? '\nTIER-1: these are the most important scenes in the episode. Wes and Caroline: two very smart people saying one thing and meaning three; she is the only person unafraid of him; their friendship is a bad idea clearly covering something else. Make them extraordinary and consistent with the E1 fire stairs, the E2 nights, the E3 porches, the E5 lot_record, the E6 wells_two and jacket_walk, and the E7 lot_fight and wells_three.' : ''}`, { label: (g.tier1 ? 'TIER-1 ' : '') + g.ids.join(', '), phase: 'Write', model: g.tier1 ? 'fable' : undefined })))

phase('Assemble')
const asm = await agent(`You are the episode assembler for CREAM & CRIMSON S1E08. Parts: ${D}/*.js. Beat sheet: ${R}/room/story/s1e08_beats.md. Spec: ${R}/room/ENGINE_SPEC.md. Engine: ${R}/game/index.html. Previous headers for reference: ${R}/room/drafts/s1e07_header.js and s1e06_header.js. Assembled: ${R}/game/episodes/s1e01-s1e07.js. Save: ${R}/room/story/save_after_s1e07.md (+ earlier saves). STANDING RULE: write ONLY for the player's canon path (DECISIONS 'WRITE ONLY FOR THE PLAYER'S PATH'): no hedging or conditionals for earlier choices they did not make; recaps, bios and callbacks assume the canon save exactly; choices inside this episode still get fully written outcomes.
1. Write ${R}/room/drafts/s1e08_header.js: HEADER({ id:'s1e08', season:1, number:8, title:'Watch Check', subtitle, airDate, era (incl. phones map like the pilot), previously:[ 5-9 recap lines covering E1-E6 lightly and mostly E7, written for the canon save (plain text entries are fine); use {cond,text} entries keyed on choices/flags (chose('e4c6_lincoln',1), f.teo etc.) so the recap fits any save, but make sure the player's actual path reads well ], castIntro:[new characters this episode], cast:{ dossiers for NEW characters plus updated bios for existing ones only where the player learned more; spoiler-free, nothing sealed, nothing future }, start, order:[reading order] }). Also include cast entries for any phone thread/from ids used in E8 or carried from E1-E7 (the E7 header repeated the pilot's phone-only ids for this reason).
2. Run node ${R}/room/tools/assemble.js ${R}/room/drafts/s1e08_header.js ${D} ${R}/game/episodes/s1e08.js
3. Run node ${R}/room/tools/validate_ep.js game/episodes/s1e08.js in CANON-SAVE mode (add s1e08 default majors; it must read save_after_s1e01-07.md and force all earlier choices; random earlier saves are not required; keep s1e01-s1e07 passing). Path enumeration should cover the E8 forks (use --fork for inline forks). Fix structural problems in the PART files and re-assemble.
4. Add the s1e08 entry to ${R}/game/episodes/manifest.js (title 'Watch Check', airDate = the cold-open date, matching the header).
5. Check engine continuity into s1e08 (stats/flags/phone carry; next episode offered after s1e07). The engine does not clamp stats: confirm E8 stat conditions behave on the canon save, and that caroline.* and dani.* are clamped in-scene where E8 raises them. Report precisely; do not fix the engine yourself.
Return the validator report per path (major choices, words) and findings from step 5.`, { label: 'assembler', phase: 'Assemble' })

phase('Audit')
const AUD = `You are an auditor in the CREAM & CRIMSON writers' room. S1E08 is assembled at ${R}/game/episodes/s1e08.js from parts in ${D}/*.js (PART files are the source of truth). Reference: ${R}/room/DECISIONS.md, ${R}/room/story/s1e04_beats.md (esp. its audit checklist), ${R}/room/story/s1e07_canon_digest.md (+ s1e01-s1e06 digests), ${R}/room/story/save_after_s1e07.md, ${R}/room/characters/leads.md, ${R}/room/characters/cast_bible.md, ${R}/room/research/*.md, ${R}/room/ENGINE_SPEC.md. Do NOT edit files. Report a numbered list: PART file, scene, exact quoted text, problem, concrete fix (replacement text where possible), severity BLOCKER/SHOULD/NIT.`
const audits = await parallel([
  ['canon + sealed + safety', `${AUD}\nLENS: continuity with E1-E7 AS THE PLAYER READ THEM (digests) and within E8 (canon save only; contradictions on non-canon earlier roads are NOT bugs per the standing rule); the barn/hazing and withdrawal handled responsibly (no glamorizing, no instructional detail); the CHEATING RULE (no physical intimacy with anyone but Dani; no Whitney night; no Ruth Ann kiss with Wes); Dani does NOT break up in E8 (December); Dani's noticing stays unsaid; carry-forward flags; checklist items on every path; SEALED leaks (leads §10, mystery solution) in prose, logs, hints, dossiers, recap; content safety (18+, no minors sexualized, real people only as allowed); the consent-beat note (no consent check-in beats as a device; Wes's carefulness is character); the rule that primary intimacy is dramatized not summarized; the love-life and Whitney canon in DECISIONS (Whitney: quiet seeding only in S1); Caroline closer but PRIVATELY (not a public pair until after Dani's breakup AND January recruitment; not at Lambda Nu), NO cheating, NO Reid admission, NO kiss or touch beyond the bible row ; Caroline never on Lambda Nu property, not a known pair (the bible's porch fight must be restaged privately); no duration phrasing in sex scenes reaching before 18; per bible nothing against Caroline's will on page with Reid; she denies it.`],
  ['voice + prose', `${AUD}\nLENS: voice vs. bibles and vs. E2/E3 (read ${P6}/wells_two.js, jacket_walk.js and ${P7}/lot_fight.js, wells_three.js, gyro_desk.js, dani_rosie.js for the bar); whether Wes under pressure lands and the temper storyline is earned; whether the prose is specific to the canon path (flag generic or hedged writing); Wes/Caroline chemistry and the "friendship covering something else"; repetition along a path; cliché; summarizing; explaining subtext; 2009 idiom; whether the Dani scene is emotion-driven, fully dramatized and lands; floor crew, Tack, Sully, Brick, Cole, Isaiah, Ruth Ann, Bernie and Caroline's girls distinct and given real stories.`],
  ['period + campus facts', `${AUD}\nLENS: accuracy for Nov 2-8, 2009 (and any other dates the beats use): Fort Hood shooting Nov 5 (facts, timing, coverage), IU vs Wisconsin Nov 7 (L 28-31), House health-care vote late Nov 7 (220-215), Owen County and Lake Monroe geography, Oxy withdrawal depicted responsibly, FAFSA/Pell 2009 rules, Indiana Secretary of State business search, songs released by scene date, phones/Facebook features of Nov 2009, IU geography (Kilroy's, Kroger on Third), prices, slang. Use WebSearch for doubts.`],
  ['playtest', `${AUD}\nLENS: does it play, INCLUDING CONTINUATION FROM A PILOT SAVE. Build a harness in the scratchpad /tmp/claude-0/-home-user-quartus/5ebec1ee-944e-55e8-a34c-448e25643a37/scratchpad/pl8/ (NOT in the repo): wrap ${R}/game/index.html in a minimal html skeleton (see scratchpad/wrap.sh), symlink the episodes dir, serve with python3 -m http.server, drive with Playwright. Import the player's real save (its save code: build CC1:+base64(utf8 JSON) from /tmp/claude-0/-home-user-quartus/5ebec1ee-944e-55e8-a34c-448e25643a37/scratchpad/db7/saves/canon.json's data, unpacking 'packed' if present; it has E1-E7 completed) on the title screen, confirm the game offers Episode 8, that 'Previously' renders sensibly, stats/flags persist, and play E8 to the end on at least 3 paths covering every fork option. Also confirm E1-E7 still open from the Episodes list. Screenshots at deviceScaleFactor 1; check console errors, undo, save code at end, no raw {{}} or undefined, overlays. Report bugs with repro steps (engine or content).`],
].map(([label, p]) => () => agent(p, { label: 'audit: ' + label, phase: 'Audit', model: 'sonnet' })))

phase('Fix')
const fix = await agent(`You are the script editor for CREAM & CRIMSON S1E08. Apply every BLOCKER and every SHOULD you agree with (and cheap NITs) by editing PART files in ${D} (header ${R}/room/drafts/s1e08_header.js for recap/dossiers; engine ${R}/game/index.html only for clear, small, safe engine bugs, keeping s1e01-s1e07 working). Surgical edits; preserve the best prose, especially in TIER-1 Wes/Caroline scenes; leave beat-sheet canon lines alone except as allowed below. Then check_part all parts, re-assemble (node ${R}/room/tools/assemble.js ${R}/room/drafts/s1e08_header.js ${D} ${R}/game/episodes/s1e08.js), and run the validator on s1e01-s1e08; STANDING RULE: write ONLY for the players canon path (DECISIONS WRITE ONLY FOR THE PLAYERS PATH): no hedging or conditionals for earlier choices they did not make; recaps, bios and callbacks assume the canon save exactly; choices inside this episode still get fully written outcomes. Reject findings that only concern non-canon earlier roads until clean. Beat-sheet canon lines: you MAY change one when an auditor shows it contradicts canon (DECISIONS, digests) or the no-future-narrator rule; list each such change. Return fixes applied, rejected findings with reasons, final validator report.

=== ASSEMBLER REPORT ===
${asm}

=== AUDIT FINDINGS ===
${audits.map((a, i) => `--- auditor ${i + 1} ---\n${a || '(no result)'}`).join('\n\n')}`, { label: 'script editor', phase: 'Fix' })

return { digest, beats, written, asm, audits, fix }