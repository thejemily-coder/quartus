#!/usr/bin/env python3
"""Generate wf/cc-s5e02.js from wf/cc-s5e01.js (S5E02 "Boots")."""
import os
W = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'wf') + '/'
def sw(x):
    x = x.replace("s5e01", "\x00").replace("S5E01", "\x01")
    x = x.replace("s4e12", "s5e01").replace("S4E12", "S5E01").replace("s4e11", "s4e12")
    return x.replace("\x00", "s5e02").replace("\x01", "S5E02")
L = sw(open(W + 'cc-s5e01.js').read()).split('\n')

def find(prefix):
    idx = [i for i, l in enumerate(L) if l.startswith(prefix)]
    assert len(idx) == 1, (prefix, idx)
    return idx[0]

# --- the episode block (E1 const through LENGTH line) ---
a = find('const E1 = `')
b = next(i for i in range(a, len(L)) if L[i].startswith('LENGTH:'))
E2 = r'''const E2 = `the bible's §7.2 E2 "Boots" (public title per season5_shape_PUBLIC.md and the S5E01 end card "Next: Boots."), Sun May 16 (after the E1 tag) - Mon May 31, 2010, ~30k (up to ~34.5k on the canon path), AS AMENDED by DECISIONS "S5E01 AIRED; S5E02 "BOOTS" ROUND (user answers)" Q1-Q7, "WHITNEY IN S5", "PIPER, FLESHED OUT", the "S5 PLANNING" block Q1-Q25 (above all Q6 Ruth Ann, Q8/Q9 Nora, Q10 Hannah, Q12 Reid/Piper/Immy, Q17 Kelsey cutaways only, Q18 Piper is the S6 setup, Q20/Q21 the charge, Q22 caps, Q23 Hannah never ends it and Wes always tells her), S5 PREMIERE AND THE SUMMER SHAPE, DEVICE UPGRADES OVER TIME, and the corrections logged after S5E01 (Caroline volunteered "I'm not happy" in S1E10; Wes read the thirteen days right), EXACTLY:
PLAYER PATH (canon save save_after_s5e01.md; write only for it): wound the watch on the step at 6:20 AM; told Caroline to sleep and where he'd be; told Mamaw "He holds mine."; accepted Lincoln's Sundays at nine (from Jun 6); told Tack "I'll come see the line." (Clarksville); told Rhett "I might be."; texted Dani "alive. better than friday."; told Ellen "It's over on their side. It isn't over on mine."; asked Caroline on #96 "Was the top down?"; abstained on Teddy's slide one; told Isaiah "Something happened. I'll tell you when I know what it is."; told Doug "fast is a phase. fire is a lifestyle"; told Sully "Ninety. Round number."; told Caroline plainly where Connor's graduation was; asked Connor to cover him at dinner and ask him Sunday; at the Wabash "Okay. Tell me what it means."; asked her to "Say the middle part again."; GENTLE on Reid ("You told me in November you weren't happy. I think it's him."); answered HONEST, the hurt first and longest; asked for Chicago first ("I want to see where you're from"); wrote 5/15. in Vol. 1. with Colin's pen; ARGUED with Lindsay's line on I-65; told Nora "Print that one darker."; drafted the reply with the word in it first (sent only "Home."); told Hannah in order (the bench, the porch, the river); accepted her terms "Same as April. And I tell you. Every time." Calls count 99. Stats and flags as in save_after_s5e01.md.
USER BEATS FOR E2 (non-negotiable):
(0) E1 ALREADY PUT HANNAH'S TELLING AND TERMS ON THE PAGE (Sun May 16, 7:30 AM, the Kincaid front step): VOID the bible's E2 dock telling and its terms speech; do not re-run them. E2's cold open is Mon May 17 (the boots: Jim's REAL ONES note).
(1) JIM TESTS HIM (Q1): on day one Jim deliberately gives Wes the WORST job the first week and watches WITHOUT COMMENT; respect is earned on the crew's terms, not as the boss's son. (Walt Ziegler the superintendent and Beto Salinas the crew lead per §7.2; Beto's "Doc"; Q11: Wes does NOT tell Jim about teaching.)
(2) HANNAH, MON MAY 24 (Q2; USER CORRECTION): NOT their first night since the breakup: they slept together over Christmas break (check KNOWLEDGE_LEDGER for every earlier Hannah night and its rhythm). It PICKS UP FROM THAT RHYTHM and builds on their NEW relationship: friendship, sexual attraction, emotional affection, but NOT romantic anymore, and honesty. Never high-school nostalgia as the engine. Heat 5, explicit, character-driven; the me: 6. card in her mirror frame and "Ask me in August." per the bible if it fits the corrected key.
(3) PIPER (Q3, Q7, PIPER FLESHED OUT): her Month-of-May booth-voice texts as "Doug"; her internship covered practice and qualifying; on RACE DAY (Sun May 30) she is OFF DUTY IN THE INFIELD with her friends and NARRATES THE WHOLE RACE for Wes live in the booth voice. BEFORE the 500, by phone, Wes tells her the truth, no names (Q7, gist): (1) he's sleeping with an ex and they're transparent about everything, including that they're not getting back together; (2) there's someone else who's "not exactly nothing but not really anything right now either"; Piper may laugh at how vague (2) is, Wes may laugh too; he admits it's not helpful, there's not really anything going on there, but she's relevant if they're going to have this conversation. Piper privately suspects the girl in pearls and does not push. Then Piper night 1 (roof rules; her room over the garage; Mick at the team party; heat 5, explicit, fun in the moment). Her backstory may surface lightly (her mother left when she was about seven; Mick, Nana Lou and the garage raised her; she wants to call races from the booth; WIUX). Mon May 31 at the Reyes Memorial Day cookout Wes tells Hannah about Piper (Hannah: "Okay. Thank you. Speedway girl." in sense).
(4) FORMSPRING (Q4): the anonymous question is ABOUT KELSEY, guilt bait (sense: "do u even feel bad about what u did to kelsey arnett"); NOT from Kelsey (she blocked him and is moving on; E2's Kelsey cutaway shows it); someone loyal to her; Wes never learns who. Then the player's block / delete / ignore choice (s5FsChoice).
(5) NORA (Q5): her first day at Merriman Photo (Dale); her CRUSH is a boy from her photo world (studio or a photo class), artsy, a little older-seeming but age-plausible; she is protective of it and WON'T TELL WES HIS NAME; the Fri May 28 curfew night (Wes waits up so Jim won't have to, and loses the argument anyway). Nora is 16: nothing near sexual framing.
(6) CALLS #100-#103 (Q6): the first call after the talk is careful; by the third they're laughing; CALL #100: SHE MARKS IT IN DESK STYLE, an Item announcing the hundredth call with mock ceremony, funny and secretly moving (new wording; check the ledger). The no-names promise holds (he says "a friend's family" for the 500 if he mentions it). Caroline's internship and Pohl's "August" as the bible has it; nothing of E. Reade yet unless §4.2 places it.
(7) WHITNEY (WHITNEY IN S5): the room may place her FIRST summer text here or in E3 (they already have each other's numbers from S4E09); teasing, short; no hookup; not inside a partner beat.
(8) The rest per §7.2: the crew and the heat; Sully day 100 on the LOST finale (Sun May 23); Isaiah's Indy weekend (Sat May 22); Kelsey cutaway #1 (exterior; Wes never knows); Dani's first call; Juice's LOST text; THREAD MAINTENANCE (Lincoln's installment 4; the Fifth Paper's banner and the reader comment; Pohl's 600 words; Coats-Ellsworth and Beto on SB 1070); the road stinger (Piper's 2:11 AM text) and the tag (Hannah's morning number). Verify everything.
SEASON 5 RULES IN FORCE: no Wes/Caroline kiss; "Not yet." not used; "I love you" not said by either; rule four; no names to Caroline; still not Facebook friends; reid.radar <= 9; Caroline's gig secret; the S5 partner calendar (§2.1) and Hannah's honesty rule (told within 72 hours and before her next night).
ROMANCE (a romantic scene every episode): Hannah (Mon May 24, heat 5) and Piper (Sun May 30, heat 5), both explicit and character-driven; the calls carry Caroline. All participants 18+.
LENGTH: ~30k target, up to ~34.5k on the canon path; fold threads into existing scenes.`'''
L[a:b + 1] = E2.split('\n')

s = '\n'.join(L)
def R(old, new, *a):
    global s
    o = sw(old)
    if o not in s:
        o = old
    assert o in s, ('MISSING', old[:70])
    s = s.replace(o, new)
    return s
def I(old, *a):
    o = sw(old)
    if o not in s:
        o = old
    return s.index(o, *a)

# beats prompt intro
old_intro = s[I('Write the beat sheet for S5E01, THE SEASON 5 PREMIERE'):I(', on the PLAYER\'S ACTUAL PATH. The public title must match season5_shape_PUBLIC.md')]
s = R(old_intro, 'Write the beat sheet for S5E02 (the bible\'s §7.2 E2 "Boots", Sun May 16 - Mon May 31, 2010: Jim\'s crew and his day-one test; Hannah\'s arrangement begins; Piper told the truth and the Indianapolis 500; Formspring; Nora\'s first job and her crush; calls #100-#103; Memorial Day at the Reyes dock)')
s = R('and "S5E01 "COMMENCEMENT" QUESTIONS" (this episode),', 'and "S5E01 "COMMENCEMENT" QUESTIONS" (as aired), "S5E01 AIRED; S5E02 "BOOTS" ROUND (user answers)" (THIS EPISODE), the CORRECTIONS after S5E01, WHITNEY IN S5, PIPER FLESHED OUT, the later-girlfriends and S6 entries (context only; nothing from them happens here),')
s = R("(above all: who knows about the porch, the talk, and Ruth Ann ending it; bible §4.5)", "(above all: who knows about the porch, the talk and the terms; what Piper and Hannah each know about the other; bible §4.5)")
s = R("(through S4E12 and the end-of-S4 review; resolve [PENDING PLAYER] items from save_after_s4e12.md)", "(through S5E01; resolve [PENDING PLAYER] items from save_after_s5e01.md)")
s = R("§5 stats and S5 caps and §5.6 how the premiere reads each S4E12 fork, §6 sealed track (≤2 plants per episode), §7.1 E1 and §7.2 E2,", "§5 stats, S5 caps, §5.3 the Piper ramp and §5.4 flags, §6 sealed track (≤2 plants per episode), §7.2 E2 and §7.3 E3,")
s = R("Follow its E1 outline", "Follow its E2 outline")
s = R("${R}/room/story/save_after_s4e12.md, ${R}/room/story/s4e12_beats.md (format model; its carry-forward and S5 HAND-OFF table), ${R}/game/episodes/s4e12.js (what the player read),", "${R}/room/story/save_after_s5e01.md, ${R}/room/story/s5e01_beats.md (format model; its CARRY-FORWARD table for E2 governs callbacks), ${R}/game/episodes/s5e01.js (what the player read),")
s = R("Skim several S4E12 scene files in ${Q1} and S4E11 files in ${Q0} for voice.", "Skim several S5E01 scene files in ${Q1} (esp. the_camry.js, what_it_costs.js, two_closings.js) and S4E12 files in ${Q0} for voice.")
vs = I('Verify real-world facts with WebSearch (May 8-15, 2010:')
ve = I('If a fact cannot be verified', vs)
s = s[:vs] + "Verify real-world facts with WebSearch (May 16-31, 2010: the 94th Indianapolis 500 Sun May 30 (Franchitti, pole, weather, infield and Snake Pit era details, Carb Day May 28, Bump Day May 23); the LOST finale Sun May 23; Facebook's privacy controversy and the May 26 simplified settings; the Gulf oil spill top kill (late May); the Coats-Ellsworth race; Arizona SB 1070 (signed Apr 23); Memorial Day May 31; Noblesville / Morse Reservoir / Carmel / Speedway geography; needle-drop release dates (The Black Keys' Brothers May 18 US; Lady Antebellum, Miranda Lambert, Ke$ha); Formspring in 2010; weather by adjective). " + s[ve:]
s = R("(12 majors in E1 per §7.1 as amended: the talk beats are USER BEATS, so options vary wording and register, never outcome; nothing the user decided sits behind a stat gate)", "(12 majors in E2 per §7.2 as amended (VOID major 1 'how Wes tells Hannah' and major 2 'his answer to her terms': both played in E1; replace with choices inside the user's beats); user beats are options of wording and register, never outcome; nothing the user decided sits behind a stat gate)")
s = R("(mostly S4E12, canon save only, spoiler-free)", "(mostly S5E01, canon save only, spoiler-free)")
s = R("(every Wes/Caroline scene, text and call; the Ruth Ann/Caroline scene; the Hannah scene)", "(every Wes/Caroline scene, text and call; every Hannah and Piper scene)")
s = R("an audit checklist listing every user beat above and every S5 PLANNING item that applies to E1, the CALLBACK PLAN, and a CARRY-FORWARD table for E2 (Hannah's first night; Jim's crew from Mon May 17; calls count; Rhett; who knows what).", "the S5 partner calendar check (§2.1; Hannah told about Piper within 72 hours and before her next night), an audit checklist listing every user beat above and every S5 PLANNING item that applies to E2, the CALLBACK PLAN, and a CARRY-FORWARD table for E3 (Nora's IU visit Sat Jun 5; Chicago Jun 10-13; Lincoln's Sundays from Jun 6; calls count; Whitney; Piper's ramp; who knows what).")
s = R("(as S5.E1 notes)", "(as S5.E2 notes)")
s = R("mark tier1 on Wes/Caroline, Ruth Ann/Caroline and Hannah groups; set fable:true on AT MOST TWO groups ((a) Wes/Caroline incl. THE TALK ON THE WABASH, (b) the other Caroline-centered or Hannah group)", "mark tier1 on Wes/Caroline, Hannah and Piper groups; set fable:true on AT MOST TWO groups ((a) Wes/Caroline (the calls incl. #100) with Hannah, (b) Piper (the phone truth, the 500, the roof))")
# COMMON
cs = I("writing S5E01, THE SEASON 5 PREMIERE (the bible's E1")
ce = I(", of a text-based choice-driven", cs)
s = s[:cs] + "writing S5E02 (the bible's E2 \"Boots\", Sun May 16 - Mon May 31, 2010: Jim's crew and his test; Hannah's arrangement begins; Piper and the Indianapolis 500; Formspring; Nora's job and crush; calls #100-#103; Memorial Day)" + s[ce:]
s = R("E1 is shaped by the user; honor ${E1}", "E2 is shaped by the user; honor ${E2}")
s = R("E1 MUST FOLLOW ${E1}", "E2 MUST FOLLOW ${E2}")
s = R("S5E01 QUESTIONS Q1-Q5;", "S5E01 QUESTIONS Q1-Q5 (as aired); S5E02 ROUND Q1-Q7 (this episode); WHITNEY IN S5; PIPER FLESHED OUT; the CHEATING RULE and the S5 partner calendar;")
s = R("- Read 2-3 S4E12 scene files in ${Q1} (esp. the porch, not_yet.js and the_step.js) and S4E11 files in ${Q0}", "- Read 2-3 S5E01 scene files in ${Q1} (esp. the_camry.js, two_closings.js, what_it_costs.js) and S4E12 files in ${Q0}")
s = R("explicit where the beats call for sex (none in E1)", "explicit and anatomically frank where the beats call for sex (Hannah and Piper this episode)")
s = R("time: 'Sat May 15, 2010 · 4:00 PM'", "time: 'Sun May 30, 2010 · 4:00 PM'")
s = R("(Bloomington, Carmel, West Lafayette, Lake Forest by phone)", "(Carmel, Noblesville and Morse Reservoir, Speedway and the Indianapolis Motor Speedway, Lake Forest by phone)")
# TIER1
ts = I("const TIER1 = '")
te = I("\n", ts)
s = s[:ts] + "const TIER1 = '\\nTIER-1: Wes and Caroline: two very smart people saying one thing and meaning three; she is the only person unafraid of him. After the Wabash they are not pretending when it is the two of them, and the calls show it: #100 careful, then funnier each time; call #100 her desk-style Item, mock-ceremonial and secretly moving; the no-names promise holds both ways; her interior is never narrated (Wes POV; cutaways exterior). Hannah: plainspoken, warm, unhurt; their rhythm picks up from Christmas break, not high school: friendship, attraction, affection, not romance, honesty; she does not grade him; Carmel only; he tells her about Piper in person at the cookout. Piper: chaos with a plan; the booth voice as practice; \"Lambda\"; \"I drive.\"; she laughs at his vague answer and so does he; she narrates the whole 500 live; roof rules; fun in the moment, never a device.'" + s[te:]
# assembler and later
s = R("S5E01 (the first episode of Season 5)", "S5E02")
s = R("Previous headers for reference: ${R}/room/drafts/s4e12_header.js and s4e11_header.js. Assembled: ${R}/game/episodes/s1e01.js through s4e12.js.", "Previous headers for reference: ${R}/room/drafts/s5e01_header.js and s4e12_header.js. Assembled: ${R}/game/episodes/s1e01.js through s5e01.js.")
s = R("HEADER({ id:'s5e01', season:5, number:1,", "HEADER({ id:'s5e02', season:5, number:2,")
s = R("previously:[ 5-9 recap lines for the canon save, mostly S4E12 ]", "previously:[ 5-9 recap lines for the canon save, mostly S5E01 ]")
s = R("dossiers for NEW characters (e.g. Rhett, Connor if new on the page)", "dossiers for NEW characters (e.g. Walt Ziegler, Beto Salinas, Dale Merriman, Mick Stroud if on the page)")
s = R("(as the s4e12 header did). No seasonFinale flag.", "(as the s5e01 header did). No seasonFinale flag.")
s = R("({ id:'s5e01', season:5, number:1, title, airDate: the cold-open date, file:'s5e01.js' }), and confirm the engine's Episodes list and the S4E12 end screen handle a new season (the end screen should now show 'Next: S5 · E1 ...'; season grouping/labels in the list). Fix only small, safe engine issues, keeping every earlier episode working.", "({ id:'s5e02', season:5, number:2, title, airDate: the cold-open date, file:'s5e02.js' }); confirm the S5E01 end screen now shows 'Next: S5 · E2 ...'.")
s = R("keep s1e01-s4e12 passing; S5 caps are already in capFor: confirm they apply to season 5)", "keep s1e01-s5e01 passing; S5 caps are in capFor)")
s = R("Check engine continuity into s5e01: stats/flags/phone threads carry (Caroline's thread is CORRECTIONS DESK; Hannah, Dani, Nora, Tack, Sully and the floor in their existing threads;", "Check engine continuity into s5e02: stats/flags/phone threads carry (Caroline's thread is CORRECTIONS DESK; Piper's is Doug; Hannah, Dani, Nora, Isaiah, Sully, Whitney and the floor in their existing threads;")
s = R("Return the validator report per path (major choices, words) and findings from steps 3 and 5.", "Return the validator report per path (major choices, words) and findings from step 5.")
# audits
s = R("(2) Continuity with S1-S4E12 AS THE PLAYER READ THEM (SERIES_CANON never-contradict list, per-character facts, who-knows-what, errata; s4e12.js)", "(2) Continuity with S1-S5E01 AS THE PLAYER READ THEM (SERIES_CANON never-contradict list, per-character facts, who-knows-what, errata; s5e01.js)")
s = R('"Not yet." not used in E1,', '"Not yet." not used,')
s = R("Isaiah's fainting resolved (never a secret), Sean's name usable but role sealed, Caroline's gig secret.", "Isaiah's fainting resolved (never a secret), Sean's name usable but role sealed, Caroline's gig secret, the S5 partner calendar and Hannah's 72-hour honesty rule, Hannah's night keyed to Christmas break not high school, Piper told the truth with no names, Nora's crush age-appropriate and unnamed.")
s = R("check every stat effect against save_after_s4e12.md", "check every stat effect against save_after_s5e01.md")
s = R("(read 2-3 S4E12 PART files in ${Q1}, esp. the porch, and S4E11 in ${Q0}); the talk on the Wabash (does it earn the porch: all eight beats in order, plainly, the charter as want, his hurt said, her forehead to his, teary and smiling, no kiss); Ruth Ann and Caroline (grateful, then honest; allies; Ruth Ann's voice); the elated calls (lighter and stranger each time; not repetitive); Nora's one line; Hannah told (truth, no confidences broken, agreed not started); Tack's commencement and goodbye alive; Mother's Day;", "(read 2-3 S5E01 PART files in ${Q1} and S4E12 in ${Q0}); the calls #100-#103 (careful, then laughing; #100's Item); Hannah's night (their Christmas rhythm, friendship and honesty, not romance; explicit and dramatized, never summarized); Piper (the phone truth and both laughing at the vague part; the 500 narrated live; the roof; fun, never a device); Jim's test (silence as character); the crew (Walt, Beto) alive; Nora's crush and the curfew night; the Kelsey cutaway (her life moving on); Formspring;")
s = R("LENGTH within ~36k on the canon path.", "LENGTH within ~34.5k on the canon path.")
ps = I("LENS: accuracy for Sat May 8 - Sun May 16, 2010:")
pe = I("Use WebSearch for doubts.", ps)
s = s[:ps] + "LENS: accuracy for Sun May 16 - Mon May 31, 2010: the 94th Indianapolis 500 (May 30: winner, pole, weather, the infield and Snake Pit, race-day schedule, Carb Day, Bump Day); the Speedway town and 16th Street; the LOST finale (May 23); Facebook privacy and the May 26 settings; Formspring in 2010; the oil spill top kill; Coats-Ellsworth; SB 1070; construction-site practice (rebar ties, a fenced hole, heat); Noblesville, Morse Reservoir, Carmel geography; needle-drop release dates (Brothers May 18 US); phones (no iPhone 4 yet; Hannah LG enV3; Piper flip phone until her summer upgrade); prices, slang, weather. " + s[pe:]
s = R("(above all who knows about the porch, the talk, Ruth Ann ending it, Lindsay's line)", "(above all who knows about the porch and the talk; what Hannah knows about Piper and vice versa; Caroline knows no names)")
s = R("the calls count from 95", "the calls count from 99")
s = R("${S}/pl51/ (NOT in the repo): reuse ${S}/pl50/", "${S}/pl52/ (NOT in the repo): reuse ${S}/pl51/ or ${S}/pl50/")
s = R("${S}/db51/saves/canon.json", "${S}/db52/saves/canon.json")
s = R("it has S1-S4 completed through S4E12) on the title screen, confirm the S4E12 end screen and Episodes list now offer S5 · E1,", "it has S1-S4 and S5E01 completed) on the title screen, confirm the S5E01 end screen and Episodes list now offer S5 · E2,")
s = R("play S5E01 to the end", "play S5E02 to the end")
s = R("(CORRECTIONS DESK; Hannah; Dani; Nora)", "(CORRECTIONS DESK; Doug; Hannah; Dani; Nora; Sully; Isaiah)")
s = R("The user's E1 beats in DECISIONS \"S5 PLANNING\" and \"S5E01 \"COMMENCEMENT\" QUESTIONS\" are not negotiable.", "The user's E2 beats in DECISIONS \"S5 PLANNING\" and \"S5E01 AIRED; S5E02 \"BOOTS\" ROUND\" are not negotiable.")
s = R("and run the validator on s5e01 (and spot-check s4e12)", "and run the validator on s5e02 (and spot-check s5e01)")
s = R("S5E01 is final at", "S5E02 is final at")
s = R("UPDATE ${R}/room/story/SERIES_CANON.md for S5E01, THE SEASON 5 PREMIERE:", "UPDATE ${R}/room/story/SERIES_CANON.md for S5E02:")
s = R("resolve S4E12's [PENDING PLAYER] items from ${R}/room/story/save_after_s4e12.md", "resolve S5E01's [PENDING PLAYER] items from ${R}/room/story/save_after_s5e01.md")
s = R("new never-contradict facts (the talk's terms; who knows what; the visit plan; Hannah agreed, not started)", "new never-contradict facts (the crew; Hannah's arrangement begun; Piper told and night 1; what each partner knows; the Formspring outcome; Nora's job and crush; calls #100-#103)")
s = R("(compress older S1/S2/S3 detail as needed)", "(it is at ~26k now: compress older S1-S4 detail to stay at or under the cap; never drop a never-contradict fact, a sealed tag, a §8 ruling or a forward commitment)")
ls = I("(e.g. Ruth Ann telling Caroline, exact,")
le = I("), what they still don't know", ls)
s = s[:ls] + "(e.g. Jim's day-one test and anything he said; Walt and Beto (\"Doc\") and their lines; Hannah's night, her terms in practice, the me: 6. card if used, and what she knows about Piper; Piper's truth-call (Wes's two no-name items and both laughing), the 500 narrated live, the roof and roof rules, what she knows; Formspring question and choice; Nora's job, her crush (unnamed), the curfew night; calls #100-#103 and the #100 Item exact; Sully's day 100; Isaiah's weekend; Dani's call; the Kelsey cutaway (Wes does not know); any Whitney text; Lincoln's installment; the Fifth Paper comment" + s[le:]
s = R("facts and object changes (the watch, the Sheaffer, the bootlace key, Vol. 1., the sweatshirt, the napkin, phones and threads, the calls count), each tagged (s5e01 scene_id)", "facts and object changes (the boots, the watch, the Sheaffer, the bootlace key, Vol. 1., the napkin, phones and threads, the calls count), each tagged (s5e02 scene_id)")
s = R("save_after_s4e01-s4e12.md'", "save_after_s4e01-s4e12.md, save_after_s5e01.md'")
s = R("(season premiere)", "")
open(W + 'cc-s5e02.js', 'w').write(s)
print('ok')
# post-fix (applied after first generation)
t = open(W + 'cc-s5e02.js').read().replace("the user's E1 beats honored EXACTLY, item by item: ${E1}", "the user's E2 beats honored EXACTLY, item by item: ${E2}")
open(W + 'cc-s5e02.js', 'w').write(t)
