# S1E09 — "FOR THE KIDS" — BEAT SHEET (PLAYER'S PATH)

**SEALED. Writers' room only.** Built on `season1_bible.md` §2, §4, §5 (esp. §5.3), §6, §7 (E9, E10), §8, §9, §10 (10.A-10.G, esp. **#142-149**, and the new **10.H**); `leads.md` §§1-4 and §10 (10.4, 10.7); `cast_bible.md`; the eight canon digests; `save_after_s1e01-08.md`; `DECISIONS.md` (every section, newest first, including **"Showrunner notes after S1E08"**, the privacy canon, the CHEATING RULE, "S1 FINALE HOOK" and the METER REVIEW). Passages marked **[SEALED]** touch leads §10 and must never surface in player-facing text, recaps, dossiers, hints or `log` strings.

**Read before drafting:** `s1e08_canon_digest.md` in full. If this sheet and a digest disagree about what the player read, the digest wins.

**STANDING RULE (DECISIONS, after E5).** Written for the canon save only. No conditionals for E1-E8 choices the player did not make. Recaps, bios and callbacks assume the save exactly. The only branches are the ones opened by choices inside this episode, and those are written in full.

**The shape, in one line.** A week that starts with a pen over a box marked *No* and a video game at midnight, and ends thirty-six hours into a dance for sick children: a boy who told nobody he was running a source walks into a house that has been set for him, feels his own hand take his grandfather's watch off for the first time, and is stopped by the one person on campus who has never climbed that staircase; then a parked car on a causeway, a question he refuses before it is asked, and a watch handed back across a folding table while his girlfriend stands ten feet away and nods once.

**The seven rulings this episode is built on (DECISIONS, post-E8; bible 10.G #142-144).**
1. **VIOLENCE IS VISCERAL.** When the temper breaks through it is written fully physical and graphic: the reader feels every hit, in the body that lands it and the body that takes it, with concrete injuries, an aftermath and a cost. **It is never glamorized.** The horror is the point. Wes's disgust and fear afterward are on the page in four scenes (`causeway`, `dawn_hands`, `hour_twenty`, `reveal`). The quiet still changes the prose register (the tells in order, contractions gone, the list-clarity he described on the phone), **but the violence itself is not softened, summarized or cut away from.**
2. **ONE TOUCH.** Season 1 allows exactly one deliberate touch from Caroline: her hand on the back of his neck at the top of Zeta's main staircase. It is protective, not romantic. **Both freeze. So does the house.** It costs her (Zeta's witnesses; Bitsy's "Seen" column gets its first entry before January). **Nothing else: not in the car, not at the table, not a sleeve.**
3. **THE CAUSEWAY IS WORDS ONLY, AND HE STOPS IT.** No lean, no foreheads, no hand cleaned by her (this overrides the bible's napkin and 10.G #144's "or cleans a hand on B/C": she hands him the napkin and the miniature and keeps both hands on the wheel, parked). The near-miss is a sentence: "Off the record—" **"Don't. Not tonight. I'd answer."** She sleeps eleven minutes in the driver's seat, not touching him. He tells Dani that day.
4. **THE TIER IS COMPUTED, NOT CHOSEN FOR HIM** (§1.1 below). On this save the arithmetic lands on **Tier B, "one."** That is the canon road and is written at full length. Tiers A and C exist only where a choice inside this episode moves T, and are written in full for that reason.
5. **The friendship stays private.** Caroline is never on Lambda Nu property. On Wednesday she meets Tack on a limestone wall, on an errand of her own. On Saturday she is in Zeta's house because she is looking for her boyfriend, and what the witnesses are given is "Reid's girl handled the Lambda Nu kid."
6. **Wes does nothing wrong with Caroline while he is with Dani.** No option flirts, hides a meeting, or protects a feeling with a lie. He never contacts the Corrections Desk first. The touch is hers; the car is hers; the question is hers and he refuses it. The one place he can deceive Dani (leaving the car out on Saturday morning) is marked as an omission, is exposed in public on Sunday, and is paid in December.
7. **Dani: no breakup, no elegy; she sees more and does not say it.** Wes/Dani on Thursday is heat 4, dramatized door to door, **with the roles turned** (she is the one who is somewhere else, and gives him his own line back). Saturday at dawn she asks for the hands. Sunday at 8:02 she sees who hands the watch back, and nods once. That is E9's filing and the last one she needs (10.G #127).

**Rules that say more than they literally say (keep doing exactly this).** This episode's: *"Three is a study group."* (still) / *"I noticed who wasn't at it."* / *"Tell him Kincaid. Saturday. One o'clock. Alone."* / *"You're going to walk me to my car."* / *"Rule six is suspended for emergencies. It has been un-suspended."* / *"The desk doesn't deliver to doors."* / *"You left this in a car, Kincaid."*

**Voice note (DECISIONS, E7 edit, still live).** Trim "watched," "squared," and lines said to an object instead of a person: one per scene at most, none in consecutive scenes.

---

## 0. EPISODE HEADER

```js
CC.registerEpisode({
  id: 's1e09', season: 1, number: 9,
  title: 'For the Kids', subtitle: 'Thirty-six hours.',
  airDate: '2009-11-09',
  era: { phone: 'iphone3gs', social: 'fb2009' },   // as E8. caroline, juice, reid:'blackberry'; dani, tack, bernie, hannah, sully:'razr'; brick's LG enV is prose; kasia's Sidekick is prose
  previously: [
    'Page 41 came out of the Briscoe binder over Halloween. Page forty, page forty-two, three paper collars in a dated envelope. The one photocopy is in chapter eight of your accounting book.',
    'A sentence on Jordan Ave Confidential. For the money. Put a kid in the hospital. You told Dani: "Some of the second part is true. I can\'t tell you which part." She said: "Stay on this side of that street."',
    'Question nine. Arrested, charged, adjudicated, adult or juvenile. Due the ninth. Colin: "The form needs an answer. I don\'t. Those are different creditors."',
    'Cole Mahler signed in at the desk as your guest and told you the night in order. "I said call. I said it twice." And at the door: "I\'d still put you in jail if I could."',
    'Fort Hood on a television. A cap left on the arm of a couch. You followed. "He asks you who gets your stuff." "Bobby put his mom."',
    'Friday, daylight, the blinds up. She tapped the crystal. "This stays. It\'s got tenure. Come back the same guy."',
    'Owen County. Legal until 11:41. "Give me his. All of it." Then a tank, and Sully, and Tack\'s two fingers under the strap. "I got it, Catcher. I\'ll hold it." He kept it a day and a half.',
    'The truck home. "It ain\'t the swine, Carmel." You asked if you could tell one person. He picked the nurse.',
    'Saturday you climbed a stadium alone with nothing on your wrist.',
    '3:02 AM. The desk called. "What is it like. From inside." "Clear. Everything turns into a list. It\'s the best my head ever works. That\'s the part I don\'t like." An hour and twenty-nine minutes. Then: "The word is \'safe.\' The desk has checked."',
    'You told her a friend had taken your watch. "Then I should like to meet the hand."',
    'Sunday breakfast. Tack wound it twenty. "You weren\'t angry. You were happy. I know that face." And: "You were reaching for it. Right hand. Now you know." "Watch check." "On."',
    'Behind Kilroy\'s. Brick, on a keg: "Same bench. They own us too." You said: "You\'re the bench. You\'re just ours." You dictated a text. You told no one.',
    'You told Dani who called at three. "That\'s two." "Two what?" "Nothing. Sign for a package."',
    'Teddy took a box score apart on speakerphone. Isaiah has known since he was twelve. "Come to Carmel." "Ask your mama first. Then ask me again."',
    'A phone on a back step: "There\'s nothing there." A pleasant voice: "Then Saturday\'s going to be fun." And on a closed door across Jordan, a yellow note: MAHLER.'
  ],
  castIntro: ['mia', 'kit', 'trip'],
  // mia:  "Mia Delgado. Seven. A Riley kid. She has opinions about your hand."
  // kit:  "Kit Osborne. President of the house with the money. A fifth-year. Nobody calls her Kitty."
  // trip: "Trip Vandermeer. The Dex. Speaks to everyone as a customer."   (skip if already unlocked)
  // Unlocked by `set` in scene, not castIntro: okafor (cut_okafor), loomis (den: "Dane Loomis. A junior. Runs the Den.")
  start: 'cold_open',
  scenes: { /* §4 */ }
})
```

`cold_open` begins with a silent `set`: `wes.temper` = `wes.temperFloor` (**1**), then `wes.temper` −1 for `brick:'used'` (→ **0**; see §1.1). `caroline.bond/tension/trust` held at 10 (**S1 cap stays 10**, METER REVIEW; nothing here awards above it; one option can take trust down); `dani.bond` 10, `dani.trust` 9 (cap 10); `nora.trust` 9; `wes.exposure` 9 (**the cap lifts to 10 in this episode only at the staircase**); `wes.want` 7 (awards stopped, deductions live); `tack.bond`, `hannah.bond` cap 10; `otr.played` stays **5** (no game is played in E9). New stat: `caroline.seen` 0 (Bitsy's column; hidden even from hints). Flags unset at start: `nine`, `vets`, `coleCover`, `sullyRoad`, `den`, `incident.tier`, `causeway`, `daniTold9`, `nikonCard`, `isaiahYes`.

---

## 1. HOW THIS SAVE BENDS THE BIBLE'S E9

### 1.1 THE TIER, COMPUTED (show your work)

Bible §7 E9: the tier is "set by T at the trigger after modifiers." 10.G #143 adds this save's modifiers. §5.1 gives the trigger values. `wes.temper` is used as the running T; every line below is a `set` or an option `fx`, so the engine's number and this table agree.

| Step | Source | This save | T |
|---|---|---|---|
| Carried in | `wes.temper` 1 = `wes.temperFloor` 1 (save after E8) | | **1** |
| Saturday (10.G #134, #143) | `denny` −2 / `hartsock` −1 | **`sat:'steps'`: neither. No modifier.** (He climbed a stadium alone; nobody told him where to put it.) | 1 |
| Brick (10.G #135, #143) | `brick:'used'` −1 | **−1.** Strickland's read of him has been wrong since Nov 8, and Wes walks in knowing it is bait | **0** |
| The barn (10.G #131, #143) | `brickSawSmile` +1 | **false (`barn:'took'`): +0.** Tack's hand was there before the smile; nobody across the street has a price list | 0 |
| *In-episode, hidden ◆* | `e9c1_nine` "No" → `wes.temperFloor` +1, T +1 (a lie re-told alone) | blank / Carmel: +0 | 0 (or 1) |
| The Den, scripted (§5.1) | a friend pinned and helpless +2; laughter +1 | every road | **3** |
| *In-episode ★* | `e9c4_sully`: go now 0 / Teo first −2 (bible) / send Brick alone +2 (bible: Sully already hurt) | | 3 |
| *In-episode ★* | `e9c5_den`: talk −1 / take him and go 0 / hit the man holding him +3 (bible) | | 3 |
| Tack (bible; E8 carry-forward) | −1 if Tack follows from the porch. `tack.bond` 10, `fortHood:'followed'`: **he follows on this save.** He gets as far as the front door | −1 | **2** |
| The stairs, scripted (§5.1) | a boy hauled who has stopped fighting +3; a Mahler in frame +1 | every road | **6** |

**Default arithmetic on this save, with the two neutral choices (go now; take him and go): T = 6. Bands (bible): A ≤ 4 · B 5-7 · C ≥ 8. → TIER B, "ONE."** That is the canon road.

**Every reachable combination** (first number: `nine` ≠ no; in parentheses: `nine:'no'`, +1):

| `e9c4_sully` \ `e9c5_den` | Talk (−1) | Take him and go (0) | Hit (+3) |
|---|---|---|---|
| **Go now** (0) | 5 **B** (6 B) | **6 B** (7 B) | 9 **C** (10 C) |
| **Teo first** (−2) | 3 **A** (4 A) | 4 **A** (**5 B**) | 7 **B** (8 **C**) |
| **Send Brick alone** (+2) | 7 **B** (**8 C**) | 8 **C** (9 C) | 11 **C** (12 C) |

Things the table says that the prose must honor: **(a)** on this save the line cannot hold by temper management alone. The only doors to Tier A are a person (Teo, told the truth two minutes before) and words. **(b)** Refusing the bait and sending another man in his place is the most dangerous thing on the menu. **(c)** A box ticked *No* on Monday can be the difference between A and B, or B and C, on Saturday; no hint says so. **(d)** `sat:'steps'` cost him two points he would have had from a marina; the sheet never says that either.

**Engine.** `den` opens with `stat wes.temper +3`. `e9c4_sully` and `e9c5_den` carry their own fx. `jordan` carries `−1` (Tack). The last block of `den` is `stat wes.temper +4`, then an `if` chain on `s['wes.temper']`: `<= 4` → `goto stairs_a`; `<= 7` → `goto stairs_b`; else `goto stairs_c`. Flag `incident.tier` is set in the stairs scene. After the hand: `setStat wes.temper 3`. End of episode: `wes.temper` returns to floor.

**Undo ruling (closes bible §10 item 5).** No `noUndo` flag. The "—" is not a choice and writes no history row, so the one-step undo returns to `e9c6_stairs` (A, B) or to `e9c5_den` (C). The quiet cannot be rewound past the last thing he chose. That is correct and stays.

### 1.2 Save facts and what they change

| Save fact | What it changes here |
|---|---|
| `brick:'used'`, `brickDouble`; Wes told no one | **Wes knows about Saturday by Thursday.** Brick shows him Strickland's texts before he answers them. Strickland wants one of theirs to come for the stolen porch letters. Wes dictates the answer: himself, alone, one o'clock. **Then he tells nobody, because the arrangement only works if nobody is told, and the one person he did not tell is the one who walks in first.** The episode's whole machine is the Kincaid method (handle it alone, quietly) failing in his hands |
| `cole:'listened'`, `coleAccount`, `benchTip`; the binder line *Guest: C. Mahler. Host: W. KINCAID* | Brick's first relayed text is "who'd mahler see at briscoe wed." **Wes learns that he burned a source by being his host** (10.G #130: the lot fight's argument turned on its author). `e9c3_cole` is what he does about it with the only tool he has, which is a liar he owns |
| `sat:'steps'`, `wes.want` 7 | No Denny, no Hartsock, no standing call. **Isaiah names the fade** (E8 carry-forward). The causeway is twenty minutes from a marina he has always known the exact location of, and he says nothing |
| `barn:'took'`, `watchHeld`, `knowsTell6` (via Tack, Sunday breakfast) | **He feels his hand go.** In the barn another man's fingers were already there. On the staircase nobody's are. Tell #6 is completed by Wes for the first time on the page, and he is present for it |
| `hour:'told'`, `daniKnowsHour`, "That's two," `dani.trust` 9 | She has never been lied to. So the weight on Thursday is hers, not his: she is the one who is somewhere else. There is no call-log scene (that was `held`). Saturday he can go on telling her everything, and the sheet prices the two places he can stop |
| `inside:'clear'`, `wordSafe`, "I should like to meet the hand" | The list is the prose form of the staircase. She said "safe" before she had seen it; **Saturday she sees it and Saturday night at 11:57 the word stands.** She meets the hand on Wednesday and again in a doorway on Saturday, where a senior nobody will let in watches a freshman nobody will stop |
| `thanksgiving:'carmel'`; "Ask your mama first. Then ask me again." | The cold open is the call to Ellen. Eight chairs. He asks Isaiah again in `midnight` and gets a yes with a condition (`isaiahYes`). Closes E8 digest risk #12: Carmel is Thursday; Merrillville's Saturday is E10's invitation, and E9 only lets Dani almost say it |
| `sully:'hannah'`, `sullyHelp` | Hannah walked Sully to Student Health on Monday. She is on the marathon's first-aid corner Friday and is the first to see he is using again. She is also the one who finds a bare wrist at dawn and asks where it is |
| `teoPledged`, `teo.bond` 6; `lincoln:'asked'` (no bid) | Teo is the second anchor and is available (≥ 5). Lincoln is not a pledge: he is the Tuesday quorum, the Briscoe team's photographer, and the person who tells "Ambassador" where Wes went. He follows with the Nikon |
| `isaiah.heart:'asked'`, `isaiahRestricted`; treadmill benign | No 4 a.m. scare. Friday at 8 he is at the end of a bench in warm-ups for the opener, in the box score as DNP, and on the dance floor by eleven under orders to sit ten minutes an hour |
| `strickland.grudge` 8, `stricklandKnowsStudyGroup`, `stricklandUsedFirstName` | He is on the page for the first time since Oct 20: a wreath on Wednesday (one road), then a staircase. He believes he is testing a golden retriever. He is running the experiment himself because his man said there was nothing there |
| `kincaidInvests`, `graham:'vouch'`; her card declined Nov 8; `bernieRefused` | Thursday the first card declines again and the drawer card pays Bernie's dancer minimum, anonymously. Saturday night Bernie finds out. Caroline cannot say why that was the wrong card to be generous with |
| `jrdTraced`, `rule4:'gap'` | Tuesday, as an accounting problem in front of a third chair: the lender's principal office. Closes E8 digest risk #5: **the Winnetka suite is Halloran Development's**, and she says so without saying a name |
| `noraHasNumber`, `nora.trust` 9, `nora8:'asked'` | On B and C Nora reads it on a website by Saturday afternoon and asks him "is this new." Then she checks his answer against a second source |
| `caroline.ledger` 2 | For the first time the payment runs the other way. New hidden stat `caroline.seen` |

### 1.3 Changes to the bible's outline (logged in 10.H)

- **Cold open is Monday, not the midnight launch:** a phone call home and a pen over a box. The launch is scene three and keeps its job ("the last good night on one couch").
- **Veterans Day** is one scene with three ways in (go / stay / tell her where he sits). Caroline asks "What did it smell like?" on a limestone wall, off every fraternity's property, and Wes hears it on every road.
- **The letters war is bait.** The porch letters go missing Sunday night; by Thursday they hang over Zeta's Den bar in a tagged photograph.
- **Sully does not "leave the floor to take the letters back" on impulse alone.** He goes because he is high, because it is for the house, and **because nobody told him it was a trap.**
- **Brick crosses Jordan with Wes** and goes in by the back door he uses on Tuesdays.
- **The staircase:** written to the DECISIONS violence rule. The hand lands **from the doorway at the top**, from behind, after she has passed a falling man on the stairs. One line in the building voice, and it is a job: **"You're going to walk me to my car."** She does not say his first name ("Wes." is the finale's).
- **Caroline cleans nothing.** The gin and the napkin are in his own hands. She holds the watch.
- **Hour 30 is the watch** (10.G #144). She has had it twenty-nine hours.
- **The bible's ER tag moves into the body** (`cut_after`, Sat 6:05 AM). **The last scene is Lincoln's card,** and the choice about it is the last choice of the episode.
- Kasia's Babcia dies in hour 34; the drive to Kokomo leaves from the reveal. Reid and Kit are one short cutaway. Juice and the Dex are one short cutaway.
- **Sex is withheld from Wes after the staircase** (§5.3) on B and C: `party_usa` is two people standing in a stairwell.

---

## 2. BRANCH MAP

```
ACT ONE    cold_open ─ chapter_ten ─ midnight ─ cut_okafor ─ wells_five
ACT TWO    vets_wed (three openings, one scene) ─ letters ─ cut_juice ─ brick_thu ─ cut_card ─ dani_thu
ACT THREE  iudm_open ─ cut_bench ─ cut_kit ─ hour_five
              ★1 (e9c4_sully: who is in the Den when he gets there, and in what state)
           ─ jordan ─ den
              ★2 (e9c5_den; T is summed at the last block)
                 ┌─ stairs_a  (T ≤ 4: the line holds; the watch can go back on)  ─┐
           cut_foot ─┼─ stairs_b  (T 5-7: ONE. THE CANON ROAD ON THIS SAVE)      ─┼─ causeway
                 └─ stairs_c  (T ≥ 8: the quiet chooses)                        ─┘
ACT FOUR   causeway ─ cut_cuff ─ dawn_hands ─ cut_after ─ cut_seen ─ hour_twenty ─ cut_money
           ─ party_usa ─ cut_babcia ─ reveal ─ tag_card ─ END
```
`cut_foot` plays between `den` and the stairs on every road (it is the same minute from the foot of the staircase). Thirty scenes on a path; thirty-two to draft.

**Who else each fork moves (bible §6.1).**
- **★1 Sully:** *Sully* (walked out whole, or carried out with the surgical knee wrenched); *Teo* (told the truth about Saturday two minutes before, the first person in the house Wes tells anything, and he is in the Den first); *Brick* (walks in beside the man he was sent to deliver, or is sent in alone and fails); *Tack* (what he is told afterward about who knew).
- **★2 the Den → the tier:** *Strickland* (unmarked and holding a draft email; a broken nose; or a wired jaw and two ribs); *Cole* (`cole.thaw` +5 / +3 / +2: debt, debt with horror, horror with debt); *Caroline* (what her hand stops, and what is on her cuff); *Nora* (0 / −2 / −3); *Dani* (what the hands look like at dawn); *Dane Loomis†* (on Hit, a second injured man and a second witness); *Reid* (what he is told at six in the morning); *Lincoln* (what is on the card).

---

## 3. CHOICE INDEX

| # | id | Scene | Kind | Gist |
|---|---|---|---|---|
| 1 | `e9c1_nine` | cold_open | **major**, hidden ◆ | A pen, a box, and your mother on the phone |
| m1 | `e9m1_controller` | midnight | minor | A level that asks if you want to skip it |
| m2 | `e9m2_jrd` | wells_five | minor | A filing anyone may look up, and a doorbell |
| 2 | `e9c2_vets` | wells_five | **major** | A man who will not be at a ceremony |
| 3 | `e9c3_cole` | brick_thu | **major** | You were his host. It is in a binder |
| m3 | `e9m3_draft` | dani_thu | minor | She was somewhere else |
| 4 | `e9c4_sully` | hour_five | **major ★ FORK 1** | "Wrong one showed up." |
| 5 | `e9c5_den` | den | **major ★ FORK 2** | A wooden letter across the back of a friend's neck |
| 6 | `e9c6_stairs` | stairs_a / stairs_b | **major** (menu set by T) | What you say with the watch in your pocket |
| x | `e9x_quiet` | stairs_b / stairs_c | **locked menu (not a choice)** | The "—" |
| m4 | `e9m4_watch` | causeway | minor | A buckle you cannot do up |
| 7 | `e9c7_otr` | causeway | **major** | "Off the record—" |
| 8 | `e9c8_dani` | dawn_hands | **major**, hidden ◆ | How much of the night she gets |
| m5 | `e9m5_nora` | hour_twenty | minor (phone; B, C) | "is this new." |
| m6 | `e9m6_mia` | reveal | minor | A seven-year-old asks about your hand |
| 9 | `e9c9_card` | tag_card | **major**, hidden ◆ | Thirty-one frames |

Nine majors, two forks, six minors, one display-only locked menu. No timed choices; one-step undo everywhere. **The watch comes off by his own hand, once.** `wes.temper`: 0 at the cold open; 3 in the Den; 3 to 12 at the stairs by road; 3 after the hand.

---

## 4. SCENE-BY-SCENE

### ACT ONE — THE NINTH (Mon Nov 9 – Tue Nov 10)

#### `cold_open` — "Eight Chairs"
**Location:** the back steps of Lambda Nu, the accounting book on his knee · **Time:** Mon Nov 9 · 8:25 PM · **POV:** wes · **Target:** 900
**Purpose.** Two errands on one phone call: the kindest thing he has asked his mother for all year, and the form. "The lie has to be re-told at every door" (leads §1.9) lands here, with Ellen on the line and a choice about whether to make her say it.
**Beats.**
1. Thirty-five minutes to chapter. The form is flat on chapter eight, on top of a photocopy, a signed correction and six pages of Caulaincourt. Eight questions are ticked. The pen is capped. He calls home instead.
2. Ellen picks up on the second ring, grading. He asks the easy thing first: can Isaiah come for Thanksgiving. She does not let him finish. **"Does he eat pork? Find out what he doesn't eat. I'll put him in Connor's room, and Connor can sleep with his feet off the end of the couch, it builds character."** Teddy, from another room, already shouting a name with two A's. Jim, farther: "Tell him to bring shoes he can run in." **"That's eight chairs. I've been setting seven since Maggie left and it's never looked right."**
3. A quiet on the line that is hers, not his: "Are you eating? You sound like you're outside." "I'm outside." "Wear the coat."
4. **Choice `e9c1_nine`.** The pen. The ninth box. Her breathing.
5. Whatever he chose, the scene ends with the form folded once and the screen door behind him. From the basement, Colin's record.

**Choice `e9c1_nine` (major, hidden ◆).** Prompt: *Question nine is due in thirty-five minutes. The person who knows what the word "sealed" bought is on the phone.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Ask her. "Mom. There's a form. It asks about before. What do I put?" | Ask her | flags `nine:'no'`, `nineEllen: true`; `wes.want` −1 | She stops grading; he hears the pen go down. The teacher's voice, each word placed: **"Mr. Feeney† was very clear with us. When a form asks, the answer is no. That is what it's for, Wesley. That's what we—" She does not say *paid.* "You write no."** A breath. "Don't tell your father I said it that plainly." He writes it with her on the line. It does not feel like lying. It feels like minding. **No change to T: he did not carry this one alone.** |
| Say goodnight. Hang up. Tick *No*. | No | flag `nine:'no'`; `wes.temperFloor` +1, `wes.temper` +1; `wes.want` −1 | "Love you. Wear the coat." Then the box. Two strokes of a pen. It takes less time than "yes" would have taken to spell. He has now told it to the university (by omission), to a girl on a loading dock (by half), and to a national office in Ohio† in ink |
| Leave nine empty. Sign the bottom. Hand it in like that. | Blank | flag `nine:'blank'`; `colin.bond` +1 | He signs under eight answers and a white box. It is the only honest thing the form has room for. It is also a flare: a blank is the one answer somebody has to ask about |
`log`: "Monday, the back steps. Eight chairs. A box."
**Needle-drop.** Wilco under the floorboards, unidentifiable, then the gavel.
**Audit hooks.** **Ellen names no event, no boy, no sister.** Nora is not mentioned by either of them; if the writer wants one line, it is Ellen's "Everyone's fine" and nothing else. What the law permits is given only as what a family lawyer told a frightened mother in 2008 (in-character belief; the sheet makes no legal claim). Jim does not come to the phone. The Isaiah half of the call is warm and is not spoiled by the second half: play them as two different mothers in one kitchen.

---

#### `chapter_ten` — "Collected"
**Location:** Lambda Nu basement, then the side yard · **Time:** Mon Nov 9 · 9:00 PM · **POV:** wes · **Target:** 800
**Purpose.** The form leaves his hands; the porch letters are missing; Sully is suddenly well; and Wes gets his first delivery from a source he owns.
**Beats.**
1. Drew collects ten forms into a manila folder without reading them. Then he reads them, because he is Drew. On `blank` his pencil stops on Wes's and he slides it to Colin, who looks at it for the length of one breath, initials the corner and puts it in the folder with the others: **"These go in the mail on the twentieth. A blank is an answer the national writes back about. I have eleven days of not having been asked. Different creditors, Kincaid; same Friday."** On `no`: nothing happens, which is what a *No* is for.
2. **The letters.** Colin: "The chair notes the absence of three wooden letters from the front of this house. Carved in 1962† by a man who went on to be a dentist. The chair has a theory and no evidence, a condition this house calls *history.*" Rhett Strand (social chair; the first time the player has had him in a room since E6) wants war. Colin's ruling: **"Nothing between midnight and six. Nothing with a handle on it. Nothing you would not do in front of Mrs. Fairbanks."** Dell: "Is a lawn sign a speech act?" Gabe: "Finally."
3. Sully is funny again. Loud, loose, pink in the face, doing Brick's whistle with two fingers. Hannah walked him to Student Health at eight this morning (one line; he reports it as an abduction: "She had a *clipboard,* Carmel. She signed me in like a library book"). Tack, on the wall, is watching Sully's eyes and not laughing. So is Wes. Neither says so. **(Closes E8 digest risk #7: "Don't tell Strand" was Rhett Strand, who tells everybody everything. Sully says it again here, to Wes, with Rhett eight feet away.)**
4. After, the side yard, the surveyor's stakes. Brick, hood up, holds out the LG without being asked. One text from a contact saved as **G**, 6:52 PM: ***mahler was at briscoe wed. who'd he see.*** "You said first. That's first. I ain't answered." Wes reads it twice. Thursday, he says. The Ram. He needs to think. Brick: "He don't like waiting." "Then he'll learn something."
5. Brick, going: **"That was your name in the book, Kincaid. *Host.* I seen it over there. They got a kid reads binders now."** He means Tanner. He does not know Tanner said nothing.

`phone` sms, CORRECTIONS DESK, **11:57 PM** (arrives in line at the game store; stored here): *Correction: In seminar today Mr. Kincaid is reported to have said the Wall "fell." It was opened, twenty years ago tonight, by a spokesman who had not read his own memo. The desk approves of this as a method. The desk is closed.*
**Audit hooks.** Nobody in the room knows about Brick but Wes. Tack's look at Brick is one beat; do not let him say "the truck." The Berlin anniversary is one text and, optionally, one line of Lowell's seminar remembered (Schabowski and *ab sofort*: a public record; no invented conduct). How she knows what he said in a seminar she is not in: Lincoln, who audits everything. Do not explain it.

---

#### `midnight` — "No Russian"
**Location:** the game store by College Mall; the Briscoe lot; the 4 North lounge · **Time:** Mon Nov 9 · 11:20 PM to Tue Nov 10 · 1:40 AM · **POV:** wes · **Target:** 1,200
**Purpose.** The bible's cold open, kept whole: the last good night on one couch. Everybody on it is carrying something the others do not know about, and for two hours it does not matter.
**Beats.**
1. A line down a strip-mall sidewalk at 11:20, four hundred people, breath showing. Naveen pre-ordered in August and has the receipt in a sandwich bag. Juice does the math on sleep. Lincoln has come to observe "a religious festival." Sully is first out the door at 12:03 with the bag over his head like a trophy, running on the bad knee as if there had never been a knee.
2. **The sprint** across the Briscoe lot, six of them and Isaiah, who walks, because he has been told to, and still gets there second. Dani at the Center Desk, deadpan: **"Sign in your video game. It's a guest. Host?"** Naveen prints his own name. She makes him initial it.
3. One couch, one television, one console (Naveen's). **Tanner** in the lounge doorway with a laundry basket, on his way to anywhere else. Sully, not looking up: **"Evansville. We need a body. Sit down, you're letting the heat out."** He sits on the arm. Nobody mentions anything. It is the only mercy in the episode that costs nobody.
4. The game. Two-player missions on a split screen, passed down the couch. Lincoln scores the trash talk (*laugh / no laugh*). Isaiah turns out to be terrifying at it and takes no pleasure in that.
5. **The airport.** Somebody starts the campaign. A screen comes up first, plain white text, asking whether the player would like to skip a level some people may find disturbing. Naveen: "It asks you." Lincoln: "In my country it would not ask." Then an elevator opens on a crowd, and the room goes quiet in the way eight boys go quiet. It has been five days since Thursday. Nobody says the name of the post. The controller comes down the couch to Wes. **Choice `e9m1_controller`.**
6. 1:20. Down to four. Isaiah, eyes on the screen: "You ask your mama?" "Eight chairs. She wants to know what you don't eat." **"I eat." A beat. "Then I'm the eighth chair. But hear me. I'm coming to your house, not to a place you ain't at. You been leaving the room since that stadium. You're good at it. Quit."** (The fade, named: `sat:'steps'`.) "Wednesday night I'm at my daddy's. You come get me Thursday morning. He's gonna want to shake a surgeon's hand. Let him." Flag `isaiahYes`.
7. Last image: Sully asleep sitting up with the controller in his lap, mouth open, and Tanner still on the arm of the couch at 1:40, having never once sat all the way down.

**Choice `e9m1_controller` (minor).** Prompt: *A level that asks first. The controller is in your hands.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Pass it on. "I'll watch." | Pass | — | He watches Juice walk through it without firing. It can be done that way. Hardly anybody notices that it can |
| "Skip it. It asked." | Skip | `isaiah.bond` +1 | Naveen: "That's the *content,* man." Isaiah: "He said skip it." It is skipped. The room is relieved and would die before saying so |
| Play it. | Play | `wes.want` −1 | He plays it the way he does everything he is handed: carefully, completely, to the end. It is very clear. He puts the controller down and goes to refill a water bottle he has not drunk from |
**Needle-drops.** Kid Cudi, "Day 'n' Nite" (2008), Juice's laptop, low; the game's own menu.
**Audit hooks.** The game is real (released Nov 10, 2009; the skippable level is real); no gameplay is described beyond an elevator door and a crowd; **nobody compares it to Texas aloud.** Sully is high, and the scene does not say so: he is simply the happiest person in Indiana. Tanner is accused of nothing. Dani is on the page for forty words and is funny in all of them.

---

#### `cut_okafor` — "A Careful Sentence" (cutaway) · **TIER-1** (Dani)
**Location:** Residential Programs office, Briscoe · **Time:** Tue Nov 10 · 10:00 AM · **POV:** dani · **Target:** 600
**Purpose.** The page is still her job. She is asked a question she can answer truthfully only by choosing every word, and she is given a date.
**Beats.**
1. The white interview blouse again. Mrs. Okafor has the incident note, the binder (pages 40 and 42 open like a missing tooth) and reading glasses on a chain. She is kind in the way of women who have fired people.
2. Okafor commends the report. Then: the Dean of Students' office† has asked Residential Programs for a written account of the loss from the clerk who found it. Signed. **Due Monday the twenty-third.** "They are not accusing you of anything, Daniela. They are assembling a folder."
3. **"Is there anything else about that page that this office should know?"** Dani, who had a close with *custodian of records* in it: **"Not that's mine to give you, ma'am."** Okafor takes the glasses off. "That is a very careful sentence." "Yes, ma'am." "I taught high-school civics for eleven years. I know what one sounds like." She lets it stand. "Write down what you saw and when. Don't write down what you think. And don't put anything in it you'd have to take back."
4. In the hall, Dani writes ***11/23*** on the back of her hand, under the ghost of last week's ***2:15 TUES.*** Inside her: she will leave things out. **She will not put a wrong thing in.** There is one photocopy on God's earth and it is in a boy's accounting book, and what he does with it is now also what happens to her.
5. She has thirteen days, a grant that posts in January, and a boyfriend who tells her everything. She buys a pop from the machine by the stairs. It is not for her. (It is for a hillbilly.)
**Audit hooks.** She does not lie to Okafor. **No Caroline in her head in this scene.** The grant stays unsaid to everyone. No real university office is given a named officer or a procedure beyond "a written account." Sets E10's stinger (a): "they asked me about the binder. i told them the truth."

---

#### `wells_five` — "Related Parties" · **TIER-1** (Wes and Caroline, 1 of 5)
**Location:** Wells Library, fourth floor, the room with the clipboard · **Time:** Tue Nov 10 · 8:30 PM · **POV:** wes · **Target:** 1,700
**Purpose.** The quorum, second sitting. Three chairs, the door propped, and two things said in accounting because a third person is in the room: who holds his house's note, and where a man will be sitting tomorrow at eleven.
**Beats.**
1. *Kincaid, W. (+2).* The door is already open when he gets there; she has wedged it with a volume of the *Accounting Review.* Two knocks anyway, hers, on the table. "Kincaid." "Whitlock." "Zhou." Lincoln has the necktie on and has brought a legal pad headed **SUPPLEMENT (FORTHCOMING).**
2. **The supplement arrives.** She produces four stapled pages, typed, with a running head: *Supplement to Chapter Nine. Not for Distribution.* Problem 6-A is in it, verbatim from last week. Lincoln reads it with reverence. "It has a page number." "It has *four.*" **The laugh of the scene:** Lincoln finds problem 6-B, which she wrote to see if anyone would read that far: *A study group of three convenes weekly. One member contributes nothing but a necktie. Is he an asset or a prepaid expense?* "I am an asset." "You're amortizing."
3. Chapter nine for an honest forty minutes. She is quicker than he is at this now and does not pretend otherwise. He is better at saying what a number means, and she makes him do it twice so Lincoln has it.
4. Lincoln, erasing: his wire from home came short this month. **"My mother says the bank has made a mixup. It is a season for mixups. Everyone's bank is making them."** Caroline's pencil stops for exactly as long as it takes to read one line of a text message from a father, and starts again. Wes sees the stop. He does not know what it is. The player does.
5. **Problem nine-A** (she turns to the last page; it is in the supplement; she has planned this): **"A small firm's note is purchased by a lender. The lender is a shell, six weeks old. Its filing lists a principal office: a suite. The suite's other tenant is a developer who has wanted the small firm's land for a year. Is the lender a related party?"** Lincoln: "This is fraud." "It's a disclosure question." Wes: "Whose suite?" The small voice, eyes on the page: **"The desk has addressed an envelope to that suite every December since it was twelve. The desk knows what the doorbell sounds like. That part isn't in the supplement."** Rule four has a gap the width of a statement, and she has just driven a Saab through it. He has it: the house that holds Lambda Nu's note and the house across the street eat at the same address. **Choice `e9m2_jrd`.**
6. The statements, such as can be played in front of a third chair. Hers: **"Statement. The Daily Student has assigned an unbylined ninety words on tomorrow's ceremony to a freshman it does not name. The freshman has been told to get a veteran. The freshman is aware of one."** His turn. **Choice `e9c2_vets`.**
7. She packs first. At the door, building voice, for the hall: "Thursday's quiz is through ten, Kincaid." "Whitlock." The west stairs. No knock. Lincoln, when she is gone: **"She wrote a supplement. To win an argument with me. From last week." "Yes." "Wes. Brother. Nobody has ever forged an appendix for me."**

`phone` sms, CORRECTIONS DESK, **11:57 PM:** *Correction: Mr. Zhou is an asset. The desk was unkind. It was also accurate as to the necktie. The desk is closed.*

**Choice `e9m2_jrd` (minor).** Prompt: *A public filing, and a doorbell.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "Can I take the filing across the street? To my chair?" | Ask | `wes.asks` +1; flag `jrdAsked`, `colinKnowsJRD` | "It isn't mine to give. It's the State of Indiana's. Anyone with a library card may look." A beat. **"The doorbell is off the record." "Received."** Wednesday he tells Colin where to look and not who told him. Colin looks. Colin says nothing for a long time, then: "A related party." |
| "Received." | Hold | flag `jrdHeld` | He writes *9-A* in the margin and nothing else. He now holds two things about his own house that his president does not have |
| "Why are you telling me?" | Why | flag `jrdWhy` | **"Because a contingency is disclosed to the party it's contingent on. I looked it up." A beat. "I wrote it. Then I looked it up."** |

**Choice `e9c2_vets` (major).** Prompt: *She has not asked where he will be. She has said she is aware of one.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "Statement. He won't be at it. Eleven o'clock, there's a wall behind the geology building." | Tell her | flag `vets:'tell'`; `tack.bond` −1 (Wednesday) | "Received." Her pencil writes nothing down. He has just decided, for another man, who gets to find him. He will hear about it |
| "Statement. He won't be at it. I'll be with him." | Stay | flag `vets:'stay'`; `tack.bond` held at cap | "Then the freshman will have to find her veteran the way freshmen do." "Which is?" "Asking the wrong person the right question." She will find him by 11:15, without help |
| "Statement. Somebody from the house should be at it. I'll go." | Go | flag `vets:'go'`; `lambda.standing` +1 | "Then the desk will see you from a distance and not know you." "Kincaid." "Precisely." |
`log`: "Tuesday. Three chairs. Problem nine-A."
**Needle-drops.** None.
**Audit hooks.** Door open, third chair, her rule; Lincoln sees accounting, one forged appendix and one stopped pencil. **She names no family, no person, no town.** "Halloran" is not spoken; "Reid" is not spoken; the envelope is the whole disclosure. He does not ask how she knows the doorbell. The Fort Hood memorial that afternoon is, at most, a lounge television on the way in. `caroline.trust` cannot rise; nothing here lowers it.

---

### ACT TWO — WHO WASN'T AT IT (Wed Nov 11 – Thu Nov 12)

#### `vets_wed` — "What Did It Smell Like" · **TIER-1** (Wes and Caroline, 2 of 5; Caroline meets the hand)
**Location:** a limestone wall behind the Geology Building; taps from the ceremony carries · **Time:** Wed Nov 11 · 10:50 to 11:40 AM · **POV:** wes · **Target:** 1,300
**Purpose.** The bible's bunker scene, moved off the property (10.G #144). She asks the one question nobody has asked him in three years. Tack answers it, and decides she is dangerous *because* he answered. One scene, three ways in.
**Openings (one plays, about 300 words).**
- **`stay`:** Wes and Tack on the wall from 10:50, two coffees, the UK cap, sunflower seeds. Tack on why he is not at it: **"That's for the ones come back. They don't read nobody's name. I was there for the other kind."** At 11:14 a camel coat comes around the corner of the building with a steno pad, sees two men, and does not break stride.
- **`go`:** the ceremony, four minutes of it: a color guard, a colonel, a wreath from the fraternity council carried by a senior in a quarter-zip with a flag pin. Strickland, after, hand out, delighted: **"Kincaid. Good of you. Where's your veteran?" "He had a midterm." "Geology. Sure. Rocks are patient."** Across the crowd a freshman with a steno pad is asking a sergeant something; the sergeant points north with his whole arm. Wes gets to the wall four minutes after she does.
- **`tell`:** he arrives at 11:20 with two coffees and she is already sitting on the wall, an arm's length and a half from Tack, pad shut on her knee. Tack looks at Wes. Tack looks at the coffees. Tack knows.
**Core (all roads).**
1. Building voice. "Kincaid." "Whitlock." To Tack: **"Mr. Tackett. Caroline Whitlock, Daily Student. I've got ninety words to write about a ceremony. I noticed who wasn't at it."** "You noticed, or you were told?" On `tell`: "I was told." (She does not look at Wes. She does not have to.) Otherwise: **"I asked a sergeant which of his student veterans he hadn't seen this morning. He said the one in the Kentucky hat."**
2. "I got nothing for a newspaper." "I don't want a quote. I have a colonel for quotes." "Then what."
3. **"What did it smell like?"**
4. Taps finishes somewhere south. Tack looks at her for a long time, the look he gave a television on Thursday. Then he answers, and it is the most he has said about it on the page: **"Diesel. Burnt trash; they burn everything. Shit, pardon me; they burn that too. And bread. There was a bakery by the gate. Mornings you'd get the bread on top of all of it and for about a minute you didn't know where you were."**
5. "Thank you." "You putting that in?" **"No. It isn't for the paper." "What's it for?" "I'd like to know one true thing about a place before I write ninety words that could be about anywhere."** She has not opened the pad.
6. She stands. To Tack, the small voice, once: **"You're the hand."** "Ma'am?" "A friend of yours had something held for him. I said I should like to meet the hand." Tack's eyes go to Wes's left wrist and back. **"Ma'am, I don't know what you're talking about." "No. Of course not."** A beat that is nearly the honk and is not. "Good morning, Mr. Tackett. Kincaid." Gone, by the long way, toward Ernie Pyle.
7. Tack, when she is out of earshot, the canon line: **"That girl's walking point. She's gonna get you killed, and you're gonna say thank you."** "She asked you one question." **"She asked the one. I been home three years. My own mamaw ain't asked me that one."** He spits a shell. "And I answered her. You see that? I didn't decide to."
8. Then, because it is Tack: **"You gonna tell me about Brickman, or do I keep timing him?"** "I can't." "Can't or won't." "…Can't yet." **"That's one you're carrying by yourself. I know what those weigh. I got a duffel."** He lets it go. He will not let it go twice.
**Closings (by road).** `tell`: **"You sent her." "I told her where you'd be." "Don't do that again without asking me. I ain't a landmark."** "You're right." It is the same sin as every other one in this show, in miniature, and he hears it. (`tack.bond` −1.) `stay`: Tack hands him the lid of the coffee: "You sat here. Noted." `go`: "How was it?" "A colonel. A wreath." "Who carried the wreath?" "…Strickland." Tack laughs once, with nothing in it.

`phone` sms, CORRECTIONS DESK, **11:57 PM:** *Correction: The brief ran at ninety-four words. It contained a colonel and no smells. The desk regrets the four. The desk is closed.*
**Needle-drops.** Taps, from a distance, live. Nothing else.
**Audit hooks.** **Off every fraternity's property; a reporter with a pad; deniable from thirty feet.** She gives Wes one name-word and never the small voice. She does not say "watch." Tack does not confirm anything. No real officer is named; the ceremony is generic (location unverified: do not name the lawn). The smells are Tack's and are not embroidered: four items, one of them bread. Tack was at Campbell, not Hood; northern Iraq 2005-06. **Brick is not explained to Tack.** On `go`, Strickland is sunny and has no menace in him at all; that is the menace.

---

#### `letters` — "For Sale by Owner"
**Location:** Zeta's lawn at 11:40 PM; then the 4 North lounge · **Time:** Wed Nov 11, night, into Thu Nov 12 · **POV:** wes · **Target:** 700
**Purpose.** The letters war, played as the comedy it is to everyone but one person in it. The retaliation is legal under Colin's three rules. The answer to it is a photograph.
**Beats.**
1. Eleven-forty, because midnight is the law. Ten pledges, forty yard signs from a print shop on Walnut (Teo got a bulk rate and has the receipt), planted on Zeta's lawn in six minutes in rows a surveyor would respect: **FOR SALE BY OWNER. MOTIVATED. INQUIRE WITHIN.** On `colinKnowsJRD`, the last line reads **INQUIRE: J.R.D.** and Colin, who was not there, will be very calm about it in the morning. Dell is ecstatic. Gabe: "It is unambiguously a speech act." Sully does a cartwheel on a surgically repaired knee and lands it.
2. Wes plants his four and stands on the sidewalk side of the grass the whole time. He has a girlfriend who asked him to stay on this side of that street. He is, by eleven inches of concrete, keeping the letter of it.
3. A light on the second floor. A curtain. Nobody comes out. Brick, from the curb, hands in his pouch: "Home by eleven fifty-nine, ladies." It is 11:51. He counts ten by name.
4. Thursday, 2:10 PM, the lounge, Naveen's laptop. `phone` fb: a photograph, tagged by **Dane Loomis**: three wooden letters hung crooked over a basement bar, a boar's head above them wearing a Lambda Nu pledge pin. Caption: ***phi lambda WHO. new decor in the den. come visit.*** Forty-one likes in an hour. Reid Halloran's is one of them, with a comment: *lol be nice.*
5. Sully, reading over a shoulder, very still, then very loud: "Oh, we're *visiting.*" Teo: "We are not visiting." "Teo. Buddy. They put a *hat* on it."
**Needle-drops.** Dropkick Murphys, "I'm Shipping Up to Boston" (2005), from Sully's Razr speaker, tinny, on the lawn.
**Audit hooks.** No alcohol, no handle, before midnight: Colin's rules are kept and Brick is proud of it. The photo is a tag with a caption; nobody is in the frame. **Reid's comment is sunny and means nothing by it.** Wes does not step onto the grass.

---

#### `cut_juice` — "Franchise" (cutaway)
**Location:** Read Center lobby, the vending alcove · **Time:** Thu Nov 12 · 3:10 PM · **POV:** juice · **Target:** 450
**Purpose.** Juice and the Dex (bible), and the plain mechanism by which Sully is using again.
**Beats.**
1. Juice doing arithmetic aloud to a vending machine: thirty-six hours, four hundred dancers†, a product that keeps people awake. "It's not dealing. It's a pharmacy with a waitlist."
2. **Trip Vandermeer** in a peacoat, two phones, the courtesy of a concierge: **"You're not competition, Jason. You're a franchise. Franchises pay a fee."** A number. Sunday.
3. Juice: he doesn't have it. Trip, pleasantly: then he will take accounts in lieu. **"I've already opened one. Red hair. Bad knee. He was buying through you at a markup, which I found disrespectful to him. He's direct now. He's very loyal. I'd describe him as *motivated.*"**
4. Juice understands what he sold on Tuesday and to whom, and that it was not Adderall, and that he did it as a favor. He does the math on that out loud and gets as far as "If I tell" and stops.
**Audit hooks.** No quantities, prices per pill, sourcing or methods. Trip never touches anything. Juice is frightened and not absolved. Neither says "Oxy"; Trip says "the other thing."

---

#### `brick_thu` — "First" · **TIER-1** (the source; the choice that makes Saturday his)
**Location:** Brick's Ram, the gravel behind Lambda Nu · **Time:** Thu Nov 12 · 5:05 PM · **POV:** wes · **Target:** 900
**Purpose.** What it is to run a source. Wes learns he burned one man and is offered the chance to walk into a trap in another man's place. He takes it, and tells no one. This is the Kincaid method working perfectly for forty-eight hours.
**Beats.**
1. The same cab, Tack's cup from the barn still in the holder. Brick has three texts now and has answered none. He reads them out, flat, like roll: ***who'd mahler see at briscoe wed*** / ***cute signs. yours are all at the dance thing sat. so are mine. come get your letters. which one of yours has the balls*** / ***bring him by. late. id like to meet your retriever properly***
2. **The burned source.** Brick, unasked: "Halloran saw the Mahler kid coming out of your building. Said it at dinner like it was weather. Kid's diary said McNutt. Then somebody read the desk book." He looks at the windshield. **"You signed him in, Kincaid. Under *host.* Three weeks ago you tore a strip off a girl in a parking lot for wanting a name. I heard about that. Houses talk."** Wes says nothing, because it is true. *I'm being careful with her.* He had been. He had not been careful with a Mahler, and had not thought he needed to be.
3. **Choice `e9c3_cole`** (the first text).
4. **The second and third are not a choice.** Wes, in the voice he used to dictate on Sunday: **"Tell him Kincaid. Saturday. One o'clock. Alone."** Brick types it. Thumb over *send.* "That's what he wants." "I know." "You know and you're—" "He wants one of ours in that basement at one in the morning with everybody who'd stop it a mile away at a dance. He's going to get one. It should be the one who knows." Brick sends it. **"You gonna tell Tackett?" "No." "Colin?" "No." "Kid, that ain't a plan. That's a will."**
5. Brick, quieter: he will walk him over. He has to; he was told to bring him, and if he does not walk in beside him, "I'm burned and you're blind." It is the bravest thing Brick has offered anyone and he offers it like a ride to the airport.
6. Wes gets out. The watch is on. He checks it with his eyes, not his hand, and is aware of the difference.

**Choice `e9c3_cole` (major).** Prompt: *Who did Mahler see at Briscoe on Wednesday. You have a man who will type whatever you say.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "Tell him: Kincaid. Mahler came to tell him to stay away from his family. Kincaid stood there and took it." | Cover him | flag `coleCover:'lie'`; `cole.thaw` +1; `lot.odds` +1; `wes.want` −1 | Most of it is even true. Brick types it. "You're getting good at this." "Don't." On Saturday Strickland will say *remedial* instead of *leak,* and Cole will be hauled anyway: the diary lied, and a pledge who lies in his diary reads |
| "Tell him you don't know. Then I get word to Cole." | Warn him | flag `coleCover:'warn'`; `cole.thaw` +2; `juice.bond`† +1 | Through Juice, at dinner, on a napkin: *don't be in the house Saturday night.* Cole reads it, folds it, and is in the house Saturday night, because he is a pledge and it is not up to him. But he knows who sent it. On the stairs he will look for Wes before Wes speaks |
| "Don't answer that one." | Leave it | flag `coleCover:'none'`; `wes.temperFloor` +0 | "He'll ask again." "Then he asks again." It is the only option that does not use Brick for a lie or Juice for an errand. It is also nothing. *It isn't mine* has stopped being a sufficient sentence and he knows it |
`log`: "Thursday. A truck. Saturday, one o'clock, alone."
**Audit hooks.** **No narration names the Kincaid bargain.** Brick is frightened, decent and compromised in every line. Nobody says the room's name; the texts say "letters," "by," "late." Wes's decision to go alone is not offered as a choice because on this save (`brick:'used'`, "nobody else was told") it is who he has been since Sunday; the choice the player gets is on Saturday, when the plan has already failed.

---

#### `cut_card` — "Emergencies" (cutaway) · **TIER-1** (Caroline; sealed-aware)
**Location:** Read Center lobby, a folding table with a cash box and a laptop · **Time:** Thu Nov 12 · 6:40 PM · **POV:** caroline · **Target:** 450
**Purpose.** She pays a friend's way with the wrong card. Sets Saturday's fight; keeps the Whitlock money on the page as a thing only the audience can see failing.
**Beats.**
1. A committee sophomore in an FTK shirt taking dancer minimums until seven. A printed roster. One name highlighted in pink: *TRAVERS, B. — balance due.* Bernie has been canning outside the Kroger on Third for two weekends and is short by a sum Caroline would not notice in a coat pocket.
2. "I'd like to clear a balance. Not mine. It's to say *anonymous* on the sheet." The first card. The machine thinks about it. **Declined.** Graham had said Tuesday. It is Thursday. "Tuesday had been two days ago, and her father was a man who said *Tuesday* the way other men said *soon.*"
3. The other card, from the back of the wallet, where it has lived in a Read drawer since August *for emergencies.* She looks at it the way one looks at a fire extinguisher. It goes through at once. That is somehow worse.
4. The sophomore writes ANON. in the margin. Caroline asks for the receipt and then does not know where to put it. Not the Moleskine. She folds it into the steno pad, behind ninety-four words about a colonel.
5. Whitney, at the mailboxes with her key in her hand and no mail, has seen two cards and one of them fail. She adds nothing to a legal pad. She does not need to write that one down.
**Audit hooks.** [SEALED] No trust, no loan, no reason: a bank's mix-up that has outlived its Tuesday. She does not call her father. No amount is printed. Bernie is not present and is not told.

---

#### `dani_thu` — "Somewhere Else" · **TIER-1** (the Wes/Dani scene; heat 4; fully dramatized; the roles turned)
**Location:** Dani's room, Briscoe 5 · **Time:** Thu Nov 12 · 9:30 PM to 11:50 PM · **POV:** wes · **Target:** 1,700
**Purpose.** DECISIONS: a romantic scene in every episode, never summarized. 10.G #143: **she is the one who is somewhere else, and she gives him his own line back.** It is the last ordinary night before the marathon; he is, for once, entirely in the room, and that is how he can feel that she has left it. It is not a goodbye and nothing in it knows what is coming.
**Beats.**
1. Jess is in Valparaiso a day early. Kristen's television through the wall, a sitcom's laugh. Dani has traded Friday and Saturday desk shifts to dance and is making a list on the back of a flyer of who owes her for it. On the desk: a pop, sweating. "That's not yours. That's for your hillbilly. I been carrying it since Tuesday, it's been through a lot." (She will leave it on the Lambda Nu porch rail tomorrow with a note in capitals: **FOR THE GUY WHO HOLDS STUFF. D.C.**)
2. He pays a debt: **"My sister says to tell hot dog girl it's not for the money. I don't have any."** The laugh comes out of her like a dropped tray. "I *like* her. Tell her I knew. Tell her I checked."
3. Small real talk, and December gets its second plank without anybody laying it. Isaiah is the eighth chair. "Good. Your ma's gonna feed that boy till he tips. Everybody's ma wants him. Mine'd put him on the *insurance.*" Then: **"My ma says—" She stops.** "Says what?" "Says turkey. She's still on turkey. Take your shirt off, I been at a desk all day." She had been about to say something with a Saturday in it. She does not.
4. **The scene (heat 4, on the page, literary-raw; about 1,000 words).** The lamp on. The watch on; she taps the crystal on her way past it, tenure confirmed. She is the one in charge of the pace, as ever, and tonight he keeps up with her without effort and without the old paperwork: he has been asked for his eyes in daylight and he gives them at night unprompted. She notices and says so ("Look at you. Showing up."). Her hands, her mouth, the gold chain, the yellowed bruise on her shin that is nearly gone. Plain words for all of it. She is on top; she likes the leverage and says that too.
5. **And then, in the middle of it, she is gone.** Not her body: her body is doing everything right. Her eyes are on the cinderblock over his shoulder, and her hips have gone onto a rhythm that is correct and uninhabited, and one of her hands has stopped. He knows precisely what he is looking at because he has been it. He stills. She comes back with a small jolt, like a person who has missed a stair.
6. **"You were somewhere else."** She looks down at him. A lot goes across her face and she lets all of it. Then, in his own flat Carmel voice, an impression so exact it is nearly cruel and is in fact tender: **"Yeah. For a second. I came back."** **Choice `e9m3_draft`.**
7. She does come back, and it is deliberate, and it is fierce: she takes his right hand and puts it on her breastbone under the chain where it was on Friday, and keeps her eyes on his to the end like a person holding a door shut with her shoulder. She finishes first and does not let him look away from that either. Afterward she is on his chest, heavy, and for once not talking.
8. Then talking. "Thirty-six hours. I'm gonna be so *nice* by hour thirty I'll be a different girl. Don't get attached to her." At 11:50 she walks him to the stairwell door in his T-shirt. **"Dance near me tomorrow. Not *with.* You dance like a guy carrying a couch. Near."**

**Choice `e9m3_draft` (minor).** Prompt: *She has handed you your own sentence. On Halloween she let it stand.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Let it stand, the way she did. | Let it stand | flag `draft:'stood'` | He nods. She watches him decide to. "…Yeah," she says, to that, and something in her shoulders comes down an inch. He has given her what she gave him. Neither of them is sure it was a gift either time |
| "I felt the draft." | Her line | flag `draft:'said'` | Her line, handed back. She laughs once, wet. **"Don't. That's mine. Get your own."** She kisses him hard to end the conversation, and it works |
| "Where?" | Ask | flag `draft:'asked'`; `wes.asks` +0 (she is not the person it happened to; it is hers) | "A desk." It is true. "It's a desk thing. It's boring. It's got a date on it." "Do you want—" "No. I want what I was doing." She holds up the back of her hand; there is a number on it he cannot read in this light. She does not turn it toward him |
`log`: "Thursday, the fifth floor. She came back."
**Needle-drops.** None chosen. A sitcom through a wall (a Thursday network comedy; unquoted, untitled).
**Audit hooks.** **Dramatized door to door; no summary bridge standing in for the intimacy; no consent check-ins; no duration phrasing; both are eighteen and the text has said so all season.** The watch is on. **No elegy, no "last," no narration that knows December.** She is in love and funny in every beat. What took her out of the room is never told to him; the player has `cut_okafor` and may also think of a binder line in small capitals. **She does not say Caroline's name. He does not think it.** "You don't look at me like that" stays held. The Merrillville invitation is not made (E10's). He leaves before midnight at her word.

---

### ACT THREE — FOR THE KIDS (Fri Nov 13, 7:30 PM – Sat Nov 14, 1:25 AM)

#### `iudm_open` — "Hour One"
**Location:** the HPER building, the big gym (venue: see §9; keep "the gym" in prose) · **Time:** Fri Nov 13 · 7:30 PM to 11:15 PM · **POV:** wes · **Target:** 1,500
**Purpose.** The set piece opens at full joy. Introduce Mia. Put every person who will matter at 8 a.m. Sunday in one room, standing up. **Wes and Caroline exchange nothing here but a sightline.**
**Beats.**
1. Eight o'clock. Several hundred people in color-team shirts on a gym floor that will not see a chair for thirty-six hours; a stage, a banner (*Encourage hope. Celebrate life. Dare to dream big.*), a sound system with opinions. The countdown, the roar. The first song is the one it has to be. The rule is explained from the stage by a morale captain with no voice left already: **you do not sit, you do not sleep, you stay on your feet, because the kids can't choose to stop either.**
2. The line dance, taught in eight-counts, to be done every hour on the hour. Wes learns it the way he learned to block a plate. Dani, three bodies off, in a bandana and somebody's glitter: "*Near,* Carmel. I said near." Teo is good at it and furious about being good at it. Lincoln has the Nikon and a lanyard that says PHOTO in his own handwriting. Naveen is against a wall with a laptop bag, facing the room for once.
3. **Mia Delgado†, seven,** the Riley kid paired with the Briscoe-and-Lambda Nu color team: a knit hat with ears, a mother two steps back holding a coat, a clear plastic tube that goes into her collar and that she has clearly been told nobody will ask about. She takes inventory of nine college students and stops at Wes's right hand. **"What happened to that one?" "I broke it." "On what?" "…A car door." "Did you cry?" "A little." "I didn't." She shows him the back of her own hand, a small scar with a history. "It goes in here. I'm the best at it on the whole floor. Ask anybody."** She appoints him to hold her juice. It is a job. He is extremely good at it.
4. **Across the gym, not near:** Reid Halloran on the lip of the stage with a wireless microphone, announcing Zeta's check with his whole chest, the most likable man in the building, and it is not an act. Caroline one step down and one step left in a white FTK shirt and pearls, clapping at the right height. Her eyes cross the floor on their way to something else and pass over a juice box in a large hand. Nothing happens to her face. **He does not go over. She does not come over. In hour one there is no reason on earth they would.**
5. **Ruth Ann** (volunteer smock, the first-aid corner with Hannah) crossing the floor with a tray of paper cups. A Dex sophomore in a neon headband dances into her path, and then into it again, and has things to say about her hair. Wes does not look at him. He steps into the eight-count between them and does the line dance, badly, with total commitment, facing the wrong way, taking up the space a refrigerator would. The sophomore finds somewhere else to be. Ruth Ann, passing: **"You made yourself into furniture." "It's a gift." "I find it one."** (Ruth Ann, column one: his protectiveness. No hands, no look, no menace.)
6. Ten o'clock: Reid kisses Caroline's cheek at the edge of the stage, says something with *an hour* in it, and goes out the east doors with his coat over his arm. She looks at her BlackBerry once at 10:40. Once at 11:05.
7. **Eleven: Isaiah,** straight from Assembly Hall, still in the candy-striped warm-up pants, to a noise from the floor crew that stops the DJ. Juice: "Did you *play?*" "I *sat.* I sat so good." `phone` sms, TEDDY, 10:52 PM: *83-60. BOOKER, DNP. that means did not play. coach's decision. HE IS IN THE BOX SCORE WES. it's a line. he has a line* Mia wants the pants. Isaiah tells her they are government property. Hannah arrives with a folding chair and a stopwatch: **"Ten minutes an hour, Booker. Sitting. I'm not asking. I've got it in writing from a man in Carmel."**
**Needle-drops.** The Black Eyed Peas, "I Gotta Feeling" (2009); Journey, "Don't Stop Believin'" (1981); Taylor Swift, "You Belong with Me" (2009) for the line dance.
**Audit hooks.** Mia is seven: written with dignity and no pathos-milking; her illness is unnamed; nothing about her is cute for the camera. **"A car door" is the Noblesville story (leads §1.9); Wes tells it to a child on reflex and hears himself.** No real person is on the stage. Reid is stage 2 and sunny. **Wes and Caroline: no words, no approach.** Morale-rule wording is M (§9): keep it in a hoarse student's mouth.

---

#### `cut_bench` — "DNP" (cutaway)
**Location:** Assembly Hall, the end of the home bench · **Time:** Fri Nov 13 · 8:00 to 9:50 PM · **POV:** isaiah · **Target:** 400
**Purpose.** Whose story is he playing (bible §3). The same two hours as hour one, from the seat he was told he could have.
**Beats.**
1. A sellout. The candy stripes on his own legs, which he has pictured since he was nine and which itch. He is cleared to practice and not to scrimmage, so tonight his job is to stand up when the bench stands up.
2. He finds his father without looking for him: section, row, arms folded, the 1986 photograph thirty years older and exactly as sure. Reggie is not watching the game. Reggie is watching the end of the bench the way a man watches his own name on a check.
3. Isaiah takes his pulse during a media timeout with two fingers under the warm-up cuff. Sixty-eight. He has been doing that since October and has told one person.
4. Final: 83-60. He did not play and it is the best night of his life, and he knows those are two different facts and that his father will tell it as one. A boy somewhere in Carmel with a poster board is, at this minute, deciding how to score it.
**Audit hooks.** Real result, attendance and tip time (§9, verified). **No real player or coach is given a line or an invented act;** the coach is a clapping figure forty feet away. Isaiah has no diagnosis.

---

#### `cut_kit` — "Renewable" (cutaway; Reid/Kit, short)
**Location:** the O-Chi house, a third-floor single · **Time:** Fri Nov 13 · 11:40 PM · **POV:** ensemble (Reid's eye) · **Target:** 400 · **Heat:** 4
**Purpose.** The compartment (bible §4.1). Where he is while nine messages go unread. Keep it SHORT (DECISIONS).
**Beats.**
1. A room with a mirror, a fiancé's photograph turned ten degrees toward the wall, Sade low. Kit Osborne, twenty-two, a fifth-year, unhurried; Reid, twenty, who took his watch off in the car because she once said it scratched.
2. The sex, plainly and briefly: practiced, competent, joyless on both sides and neither minds. He is good at it the way he is good at a toast. She keeps her eyes open and on the ceiling fan. Nobody says a name.
3. On the nightstand the BlackBerry lights nine times in an hour and a half: the first six are from **Care**, about where he is; the last three are one line each. He sees the red light. **He turns the phone face down.** It is the whole of his character in one wrist.
4. Kit, after, reaching for a glass: **"Reid is a lovely boy. Lovely boys are a renewable resource."** She says it to him, in the third person, fondly. He laughs. He thinks it is a compliment.
**Needle-drop.** Sade, "No Ordinary Love" (1992).
**Audit hooks.** Reid 20, Kit 22: adults, consensual, stated. Explicit and brief; nothing lingers. The fiancé is unnamed and stays OPEN (cast bible). Reid is stage 2: careless, not cruel. **BBM shows D on nine messages and R on none.** He does not know anything is happening on Jordan.

---

#### `hour_five` — "Pinned" · ★ FORK 1 chosen here
**Location:** the gym; the first-aid corner; the east doors · **Time:** Sat Nov 14 · 12:25 to 12:58 AM · **POV:** wes · **Target:** 900
**Purpose.** The plan fails before it starts. Wes had forty-eight hours of control and has two minutes of choice.
**Beats.**
1. Hour four and a half. The kids went home at ten; the floor is all students now, and the music has gone stupid and wonderful. Wes has checked the watch eleven times since midnight, with his eyes. He means to leave at 12:50.
2. **Hannah,** at his elbow, not loud: **"Your friend's pinned." "What?" "His pupils. Like a period at the end of a sentence. I walked him in Monday and he looked me in the eye and said *taper.* Wes, that's not a taper. That's a refill."** She is not angry at Sully. She is angry in general, like a nurse. "Where is he? I want him sitting next to Booker where I can see him."
3. He is not sitting next to Booker. Dell, sweating through his shirt: **"Sully? He left. Like ten minutes ago. He said he was getting our letters. He said it's *for the kids.*"** Dell thinks this is the funniest thing he has ever been part of.
4. **Brick,** at the east doors, already has his keys out and the LG open in his fist. One text from **G**, 12:41 AM: ***wrong one showed up. he's fun though. you coming or not*** Brick's face has done the two things, in order. "I didn't tell him, Kincaid. Nobody told him. *You* didn't tell him."
5. That is the whole of it. He told a truck, on Thursday, and nobody else, and the one man who needed to know that basement was a set went down into it singing. **Choice `e9c4_sully`.**
6. Lincoln, six feet away with the lens cap off, has heard *Zeta* and *Sullivan* and seen two men's faces. He has learned what Americans look like when a second act starts. He goes to find the Ambassador, who is standing by a table of orange slices looking at a telephone.
7. Dani, mid-floor, sees him at the doors with his jacket. He holds up one hand: *back.* She holds up both: *the hands.* It is a joke. It is the last one for a while.

**Choice `e9c4_sully` (major ★ FORK 1).** Prompt: *He wanted you alone at one. He has Sully at twelve-forty. It is a trap, and now there is a friend in it.*
| Option | Tag | fx | Road |
|---|---|---|---|
| "Now. Brick, you're with me. Back door." | Go now | flag `sullyRoad:'now'`; T +0 | They are on Jordan in six minutes. Sully is pinned and unhurt when they come down the Den stairs |
| "Two minutes." Find Teo. Tell him all of it: the trap, the hour, the truck. "Go in the front. Get next to him. I'm behind you." | Teo first | flag `sullyRoad:'teo'`, `teoKnows`; `teo.bond` +2; T −2; `wes.asks` +1 | Teo listens to forty seconds of it without blinking. **"You knew Thursday." "Yes." "We will talk about that on Sunday." He hands Wes his own jacket. "Hands in your pockets on the way over. I'm not asking."** He is in the Den four minutes ahead of them, on a barstool, negotiating. He is the first person in the house Wes has told anything |
| "It's me he wants. If I don't walk in, there's no show. Brick: go get him. Alone." | Don't take it | flag `sullyRoad:'wait'`; T +2; `sully.bond` −2; flag `sullyHurt` | It is the reasonable thing. It is what a boy who has been told all his life not to go into the room would do. Brick goes. Wes stands at the east doors for fourteen minutes with his hands in his jacket. 12:57, Brick, three words: ***they got his knee*** He runs. He does not remember Jordan |
`log`: "Hour five. The wrong one showed up."
**Needle-drops.** Owl City, "Fireflies" (2009), the whole gym singing it badly, under Hannah's line.
**Audit hooks.** Hannah names no drug. **Wes's failure is stated once, by Brick, and not editorialized.** On `teo`, Wes tells Teo about Brick's phone and *not* about 2007 or what Brick is ("He's getting texts from over there. He showed me."); Teo can count. Dani is given a true signal and no lie; there is no time for more, and he owes her the rest by morning (`dawn_hands`). On `wait`, narration must not call it cowardice or wisdom.

---

#### `jordan` — "Crossing"
**Location:** North Jordan Avenue; Lambda Nu's porch; Zeta's back lot · **Time:** Sat Nov 14 · 1:04 AM · **POV:** wes · **Target:** 450
**Purpose.** The street Dani asked him to stay on one side of. He crosses it.
**Beats.**
1. The Ram at the curb, the engine ticking. Jordan is empty the way a street is only when four thousand people are somewhere else. A car goes by slow with its windows down and the song everybody has had on for a month coming out of it: a piano, a city that is not this one.
2. Lambda Nu's porch, no letters over it, three paler shapes on the brick where they hung for forty-seven years. Tack on the top step with a coffee and Herman B's head on his boot, because somebody has to keep a house. He sees two men get out of a truck and not come up the walk. He sees which way they go.
3. Wes does not look at the porch. If he looked he would have to say something, and anything he said would be the first true thing he has told that man in a week. He feels the look on the back of his neck like weather. **Stat: T −1.** Behind him a coffee cup is set down on a porch rail, exactly, next to a can of pop with a note under it.
4. Brick, at Zeta's back lot, by a door with no handle on the outside, propped with a brick (he does not see the joke; he never has): **"Tuesdays and Saturdays. You stay behind me till we're down. I'm the bench. You're what I brought."** On `wait`: there is no Brick; the door is propped anyway; Wes goes down alone and fast.
5. From below: bass through a floor, and men laughing.
**Needle-drop.** Jay-Z and Alicia Keys, "Empire State of Mind" (2009), from a passing car.
**Audit hooks.** **The eleven inches of sidewalk from `letters` are crossed here, and the prose notes the curb once.** Tack is not told; he follows by himself, forty seconds behind, to the front of the house, because he does not know there is a back. Dani's pop is on the rail (if drafted: one clause).

---

#### `den` — "New Decor" · **TIER-1** (temper; ★ FORK 2)
**Location:** the Zeta Chi Den (basement bar) · **Time:** Sat Nov 14 · 1:08 AM · **POV:** wes · **Target:** 1,300
**Purpose.** Trigger one. A friend helpless under other men's hands, and laughter. It is theater, staged for him, and it works on him anyway.
**Engine.** First block: `stat wes.temper +3`.
**Beats.**
1. Low ceiling, a pool table, a bar built by sophomores in 1994, a stereo. Over the bar, the boar's head in a pledge pin, and two wooden letters: **Φ** and **N**. The third is in use.
2. **Sully is face-down over the end of the pool table.** One sophomore has his right arm up between his shoulder blades. **Dane Loomis†,** a junior with a wrestler's neck and a beer, has the wooden **Λ** laid across the back of Sully's neck like a yoke, both hands on it, leaning, the point of the letter over his spine. Sully is laughing. He is high enough that it is still partly funny to him, and he is crying out of the eye Wes can see. **"Carmel! They got our *lambda!* Tell Colin I found it!"**
3. Tell 1. Wes has stopped moving on the bottom stair.
4. Loomis, delighted, to Brick: **"Bench! You brought the dog."** Brick, in the role, and hating the role: "Garrett said hand the kid over when he showed. He showed." "Garrett's upstairs with a study group. He said have fun first." He leans. The letter creaks. Sully's laugh goes up a third.
5. By road. **`now`:** as above. **`teo`:** Teo is on a barstool at Loomis's elbow with a beer he has not touched, mid-sentence, entirely calm: "…forty dollars, and a formal apology, which I am prepared to deliver in Spanish so that it will sound sincere." He sees Wes on the stair. Not loud: **"Hands in your pockets. I'm not asking."** Wes's hands go into his pockets. It is the second anchor and it holds. **`wait`:** Brick is against the wall with a split lip he will say he got from a door. A third man is kneeling on the back of Sully's left leg, the surgical one, and has been rocking his weight on it; Sully is not laughing; the sound he is making is the one from the barn with nothing funny left in it, and when he sees Wes he says, very clearly, **"Don't. Wes. Don't."**
6. Tell 2 arrives with the first thing he says, on every road. **Choice `e9c5_den`.**
7. However it goes, Sully is off the table within ninety seconds and somebody (Teo; Brick; on `wait`, both) has him under the arms. The Λ comes with them or does not. Then Loomis, to the ceiling, mock-helpful: **"You're gonna want the front stairs, Kincaid. Garrett said. He's got something of yours up there too."** Something of *yours.* The sophomores laugh. Up the Den stairs, into the foyer: a runner carpet, a chandelier with two bulbs out, and the main staircase.
8. Last block: `stat wes.temper +4` (what he sees when he looks up), then the tier `if` (§1.1).

**Choice `e9c5_den` (major ★ FORK 2).** Prompt: *A wooden letter across the back of Sully's neck, and a man leaning on it. Everybody in the room is waiting to see what you are.*
| Option | Tag | fx | What happens |
|---|---|---|---|
| The voice for asking a stranger to move his car. "Dane. I would like my friend, and I would like our letters. You may keep the hat." | Talk | flag `den:'talk'`; T −1; `sully.bond` +1; `strickland.grudge` +1 | It is so courteous that one of the sophomores laughs for real, and that lets the air out. Loomis, who was told to have fun and not told what to do if the dog had manners: "…He's all yours, Emily Post." He lifts the letter and drops it on the felt. Wes picks it up. He takes all three. The boar keeps the pin |
| Cross the room. Put both hands on the wood. Lift it off him. Get Sully up. Go. | Take him | flag `den:'took'`; T +0; `sully.bond` +2 | He touches oak and a friend and nobody else. Loomis lets go when the letter moves, because there is a kind of strength it is embarrassing to contest in front of sophomores. "Easy, big man. It's a *joke.*" Wes has Sully's weight and the Λ in one arm. He does not answer. He has stopped using their names |
| Hit the man leaning on him. | Hit him | flag `den:'hit'`, `denHit`; T +3; `sully.bond` +1; `nora.trust` −1; `strickland.grudge` +2; `wes.exposure` +1 (cap 10) | **Written in full, no cutaway.** A left to the body, because the right is across Sully and the left is free: under the ribs on the beer side, wrist-deep, where the liver is. Loomis does not fly. He folds, exactly in half, makes a sound like a man trying to say a word that starts with H, and sits down on the Den floor in his own spilled beer with his mouth open and nothing coming in. Then it comes in, and what goes out is everything he drank since nine, onto his own lap. The sophomore lets go of Sully's arm as if it were hot. **It took less than a second and it felt like putting down something heavy.** Wes looks at his left hand, which is the tell, which has never before been the weapon, and it is not shaking yet. Sully, sliding off the table: "Aw, *Wes.*" Not thanks. The stairs after this are Tier C on every road but one (§1.1) |
`log`: "The Den. Two letters over a bar. The third one was in use."
**Needle-drop.** Kenny Chesney, "Out Last Night" (2009), on the Den stereo, too loud, never turned off.
**Audit hooks.** **Sully is hurt only on `wait`** (the knee wrenched: swollen to twice its size by dawn; Hannah Sunday, a film Monday; no ER tonight, at his own shouted insistence). No alcohol is forced on anyone; no one is struck but Loomis, and only on Hit. On Hit the body shot is anatomical and ugly, **not athletic**: no admiring verb, no witness impressed, and the first thing in Wes's head afterward is the word *left.* Brick does not break cover in front of Loomis. **Nobody in the Den says the name of an upstairs room;** Loomis says "upstairs," "a study group," "something of yours." Tells shown in the Den: 1, and 2 at the choice. No more than that here; the countdown is for the stairs.

---

#### `cut_foot` — "Sixteen" (cutaway) · **TIER-1** (Caroline; sealed-aware; plant #2 reaches its S1 surface)
**Location:** Zeta's front walk, porch and foyer · **Time:** Sat Nov 14 · 1:12 to 1:17 AM (the same minutes as `den` and the tells) · **POV:** caroline · **Target:** 500
**Purpose.** How she is in that house, why nobody stops her, and a staircase. The exterior only.
**Beats.**
1. Nine messages. D, D, D, D, D, D, D, D, D. She has a reason to be on Jordan that would satisfy a chapter president, a mother and a column: **she is looking for her boyfriend.** She has a second reason, delivered at an orange-slice table by a boy in a necktie ("Ambassador. Wes has gone to the house of the boar. With the man with the whistle. In my country this is the second act."), and she has not examined it. The Saab is at the curb on Jordan, on Zeta's side.
2. The porch. **Jimmy Calloway** in a cardigan with a book he is not reading, who has been put there or has put himself there. **"He's not here, Caro." "Where is he." "Out." "James." "…I'd go back to the dance."** He does not say *the long way* this time. He does not stand up to stop her, either. He has never once stopped anybody.
3. The front doors, both leaves open to the cold. Two pledges on them with orders: Tanner Hollis and a boy she does not know. In front of them, hands open and visible at his sides, a man in a Kentucky cap, saying in a voice that carries without rising: **"Son, I ain't gonna hit a pledge. I just need you to move."** Tanner is not moving and looks as if he may be sick. Mr. Tackett sees her. He does not say *ma'am.* He looks at her the way he looked at her on the wall, and then past her, up.
4. **Tanner steps aside for her before she has asked.** "Miss Whitlock—" It is that simple and that ugly: a decorated sergeant cannot get through that door, and Reid Halloran's girlfriend is not even slowed by it. She notes it. She goes through.
5. The foyer. From overhead, a voice she knows saying *relax,* and another voice, courteous, with no contractions in it, that she has heard once on a telephone described from the inside.
6. **The staircase.** A runner with brass rods. A banister worn pale by forty years of hands. **Sixteen stairs; she has never needed to count them and finds that she knows.** She has been in this house every weekend since August, and in all that time she has not stood on its third stair. **She puts her hand on the banister.** The camera stays on the hand.
7. She climbs.
**Audit hooks.** **[SEALED] Exterior only. No reason is given, thought or implied for why she has never gone up; no memory, no sister, no year, no room, no word "Library" in her hearing or her head.** On first viewing this is plant #2 doing what it has done since the pilot: propriety, and a girl who waits on porches. Jimmy drove a car once; nothing here says so. Tanner is a boy following an order; he is not forgiven and not condemned. Lincoln is on the lawn behind her with a camera and she does not know it. She does not say "Wes," aloud or otherwise.

---

#### `stairs_b` — "Remedial Reading" (TIER B, "ONE") · **TIER-1** · **THE CANON ROAD ON THIS SAVE** (Wes and Caroline, 3 of 5)
**Location:** the Zeta Chi main staircase; the doorway at its top · **Time:** Sat Nov 14 · 1:13 to 1:19 AM · **POV:** wes · **Target:** 2,400 · **Plays when** T is 5-7
**Purpose.** The watch comes off in his own hand, and he is there for it. One blow, written so the reader takes it. A hand. A house that stops. The scene must make the player pay for having wanted it (leads §1.9), and then give them the only touch of the season.
**Geometry (fixed; hold to it).** Sixteen stairs, straight, banister on the right going up, wall on the left. At the top, a cased doorway onto the second-floor hall. Strickland and two actives (**Hutch†** and **Pruitt†**) are at stair twelve with Cole Mahler between them, stalled, because Cole's legs have stopped. Wes goes up the banister side past all four of them and turns in the doorway: **his body is between them and the hall.** Strickland comes up to stair fourteen to talk to him. Caroline enters the foyer at tell 2 and is on stair thirteen, against the wall, when it happens. He falls down the banister side, past her.
**Beats.**
1. **What he sees from the foyer.** Three men carrying a fourth up a staircase by the arms and the belt, and the fourth is letting them. Cole Mahler in pledge khakis and a blue oxford with the tail out, the Greyhounds lanyard swinging, his feet finding each stair a half-second late. **He is not fighting. That is the thing.** He looks the way a person looks who has already been told what happens. Strickland has one hand flat on the back of Cole's neck, steering, the way you would walk a child through a crowd. An active's voice, to the ceiling: "Library's open, Mahler."
2. Strickland, over his shoulder, warm, as if they had met at a wedding: **"Kincaid! You got your letters. Good. This is house business. Remedial reading; he's behind. You know how it is with Mahlers. Somebody always has to explain things to them twice."**
3. Sully is behind Wes with somebody's arm around him. The front doors are open and there is a voice in them he would know anywhere and does not turn toward. He goes up the stairs. **He takes them one at a time, which is not running.** Nobody stops him, because they have been told not to. He passes within a foot of Cole and Cole's eyes come up. (On `coleCover:'warn'`: they were already on him.) He turns in the doorway. Behind him the hall: a runner, closed doors, a radiator with composition books stacked on it, and at the far end a square of yellow on the last door. He sees it once. The camera does not look at it again.
4. **The tells, in order, each in its own short paragraph so the player can count.** **1:** he has stopped; even his breathing has gone tidy. **2:** **"Garrett. I would like you to let go of him."** **3:** his ears, under a chandelier with two bulbs out; his face is fine. Strickland comes up two stairs to look at them. He is fascinated. He has paid a man since August for a description of this and was told on Sunday it did not exist. **"Look at that. *There* he is."** **4:** the left hand opens and closes, once, slowly. Strickland: **"Relax, Kincaid."** **5:** the smile. Small, apologetic, real. Something in Strickland steps back and his feet do not.
5. **6.** His right hand crosses his body. **And this time he feels it go.** Tack told him he does it; he had never once caught it. Now he is standing inside his own arm, watching the thumb find the buckle, the strap come through the keeper, the weight leave the wrist. Nobody else's fingers are there. He knows whose hand it is. He could stop it. It is like watching a man put his keys on a table. The Hamilton goes into his right front pocket. His wrist is cold.
6. From the foyer, past a boy's shoulder, at an ordinary volume: **"Watch check."** Wes does not turn. **"It is off."** Everything in the house hears that it is not a joke anymore. (Carry-forward from E8: the phrase is said once more, on a staircase, by someone who means it.)
7. **Menu `e9c6_stairs` at T 5-7.** Two options are dark: *Put it back on.* (hint: *It is in his pocket. He put it there himself. He knows that now.*) / *Walk down.* (hint: *There is a boy on the stairs who has stopped fighting.*) Two are lit; see the table.
8. Whatever he says, Strickland answers it by using the hand he already has on Cole. He closes it on the back of the boy's neck and bends him at the waist, toward the edge of stair thirteen, the way you push a dog's nose at a mess: **"Bow to the man, Mahler. Go on. His family's done so much for yours."** Cole's hands come up too late to catch himself. He makes no sound at all.
9. **Locked menu `e9x_quiet`.** One line, lit: **"—"**.
10. **THE BLOW (written in full; do not cut away; about 250 words in the draft).** The prose is a list now, because that is what it is like from inside. *One: the nose.* A straight right, from the shoulder, thrown downhill from a doorway two stairs up, with a catcher's whole back behind it and nothing in front of it but a pleasant face. It lands on the bridge. **The sound is small and wet, like a stalk of celery snapped inside a towel.** Under his second knuckle the nose does not break so much as *go*: it gives, and slides left, and stays there. An upper tooth opens his middle knuckle to the white on the way through and he does not feel that for an hour. Strickland's head goes back and his hands come off Cole and his heels miss the stair. **Three stairs.** Tailbone on thirteen. Shoulder blades on twelve. The back of his skull into a banister spindle, which cracks, the spindle and not the skull, and he comes to rest on eleven, at Pruitt's feet, with one leg bent under him wrong and his loafer off. Then the blood, which waited: both nostrils at once, over the lip, into the mouth, down the quarter-zip, over the flag pin. He tries to say something and it is a cough, and the cough puts a fan of red on the runner. His eyes are streaming; it is the nerve, not grief; he cannot stop it. One hand comes up to find his face and stops an inch short, afraid of what is there. He breathes in through it and it bubbles.
11. **And Wes is already on the next stair down.** The list has a second line and it is very clear: *Two: the jaw, when he looks up.* The right hand has reloaded by itself. He is not angry. He has never been less angry. Hutch and Pruitt have let go of Cole and backed into the wall. Cole is sitting on stair twelve where he was dropped, with a view. Nobody is going to stop this. There is nobody in the building who can.
12. **THE HAND.** She was on thirteen, flat to the wall, when a chapter president went past her backward. She has kept climbing. He stepped down; she stepped up; they have passed each other, shoulder by shoulder, and she is in the doorway now, above him and behind him, where he was. **Without thinking, she puts her hand on the back of his neck.** Flat. Cool. Above the collar, under the hair. No grip in it. Not a grab. It is the first time she has touched him on purpose.
13. **The list stops.** There is no line three. There is a hand.
14. **They both go completely still, and so does the house.** Hutch. Pruitt. Cole. Tanner in the door with his mouth open. Tack, who can see all of it and get to none of it. Jimmy Calloway in the foyer with a book. A man on stair eleven breathing through blood. Out on the lawn, unheard, a shutter. **Four seconds.** In them he can feel her pulse in the heel of her hand, and it is not fast.
15. Then her voice. Not the small one. **The building voice, at normal volume, for the room:** **"Kincaid."** A beat. **"I'm parked on Jordan. You're going to walk me to my car."** It is a job. "Yes." **"Now, please."** He turns. Only when he has turned all the way does she take the hand back, and she looks at her own palm once, briefly, like a person checking a figure. **She has not looked behind her. She does not go one step farther down that hall.**
16. Down. She goes first, one hand on the banister; he is one stair behind, as instructed. At stair eleven she stops, over the president of her boyfriend's fraternity, and speaks past him: **"Jimmy. He needs the hospital. You have a car. Now."** "Yes." Jimmy is already moving. **Nobody in that house makes a telephone call first.** She steps over Strickland's bent leg without hurry and without looking down, which a great many people will describe to one another by noon.
17. Cole, as Wes passes him, not to anyone, in the voice of a boy doing arithmetic: **"One. It was one."** He has sixteen months of a different number. He will not be able to stop saying it.
18. The door. Tanner gets out of the way of both of them. Tack, to her, low: **"Ma'am."** "Mr. Tackett. I have him as far as a car." **"I'll get the rest of mine home."** He looks at the back of Wes's neck, where the hand was. He looks at her hand. He has been wrong about one thing since Wednesday and he is a man who writes that down. To Wes: nothing. Not yet.
→ `causeway`.

**Menu `e9c6_stairs` at Tier B (major).** Prompt: *The watch is in your pocket. You are between them and the hall.*
| Option | Tag | fx | Before beat 8 |
|---|---|---|---|
| "Cole. Look at me." | Cole | flag `stairsSaid:'cole'`; `cole.thaw` +1 | He has never said the first name to him. Cole looks. It is the first time anybody on that staircase has spoken *to* him rather than about him. **"You do not have to go up there." "Yeah I do,"** Cole says, very quietly, and that is when Strickland bends him |
| "Garrett. Last time." | Garrett | flag `stairsSaid:'garrett'`; `strickland.grudge` +1 | "Or what, Wesley?" The first name, the crosswalk voice. "Or nothing. I am telling you it is the last time." Strickland smiles like a man whose check has cleared, and bends the boy |
*Dark:* Put it back on. · Walk down.
**fx at the blow (all B roads):** flag `incident.tier:'B'`, `struck`, `strickHurt:'nose'`, `handHurt:'cut'`, `firstTouch`, `seenColumn`; `wes.exposure` +3 (cap **10**); `nora.trust` −2; `cole.thaw` +3; `strickland.grudge` +6 (cap 10); `caroline.seen` +1; `reid.radar` +1; `tack.bond` held; `lot.odds` −2. After beat 15: `setStat wes.temper 3`.
`log`: "Zeta's main stairs. The watch was off. One."
**Injuries, for continuity (B).** *Strickland:* displaced nasal fracture, set and packed at Bloomington Hospital; a split upper lip, three stitches; a chipped upper incisor; a bruised tailbone; a knot on the occiput, no loss of consciousness, a CT that is clean. Two black eyes by Monday. *Wes:* a tooth-cut across the third knuckle of the right hand (Hannah: "That's a mouth. That's antibiotics, not a Band-Aid"); the hand swollen to the wrist by dawn; the old fifth-metacarpal break aching like weather; **not re-broken.** *The house:* one banister spindle; a runner nobody will get clean.
**Needle-drops.** None. The Den's bass through the floor until beat 5, then it is not that he stops hearing it; somebody below has turned it off.
**Audit hooks.**
- **Visceral, per DECISIONS: the blow is on the page, anatomical, sounded, with its injuries; nothing is softened and nothing is admired.** No verb of grace or skill. No witness is impressed. The camera stays on the man who was hit for as long as it stays on the man who hit him.
- **The quiet changes the register** (courtesy, no contractions, numbered clarity) **and does not excuse the content.**
- **One blow. The second is loaded and never thrown.** Narration may say what the list said; it may not say what he "would have" done.
- **Tell #6 is completed by Wes, alone, aware.** Tack is at the door and cannot get in: that is the point (10.G #143).
- **ONE TOUCH: her palm on the back of his neck, for the length of beats 12-15, and nothing else in the episode.** She does not take his arm on the stairs, steady him at the door, or brush him in the car. Protective, not romantic: it is the gesture a brother and a mother have used (leads §1.9), and she found it without being told. Do not let narration call it tender.
- **She says "Kincaid." She does not say "Wes."** She gives a job in the building voice. What Zeta's witnesses carry out of that house is "Reid's girl handled the Lambda Nu kid."
- **[SEALED] She stops in the doorway. No look down the hall, no word for the room, no reaction to a yellow note. The staircase is "one she has never climbed" and the prose leaves it there.** "Library" is said once, by Hutch, in beat 1, before she is in the house.
- Strickland's last line is about the Mahlers and the Kincaids as *families;* he knows the rumor and nothing else. **No one says what Grant did, what Wes did, or a sister's name.** Cole knows only what he has always known.
- Strickland is not a cartoon as he falls: he is twenty-two and frightened and it hurts.
- Never on the menu: anything toward Cole, toward her, toward Tack.

---

#### `stairs_a` — "The Line Holds" (TIER A) · **TIER-1** · off the default arithmetic; reached with Teo in the Den (§1.1)
**Location / time / POV:** as `stairs_b` · **Target:** 1,700 · **Plays when** T ≤ 4
**Purpose.** The bible's right road, and the only one on which the season's question ("would the watch stay on") gets a new answer: it comes off, he feels it, **and he can put it back.** It should be the tensest of the three versions, because nothing happens.
**Beats.**
1-6. As `stairs_b` beats 1-6, with these differences: Teo's jacket is on him and his hands were in its pockets across Jordan; the tells arrive at half the speed, and **tell 5 does not come.** He feels his hand go at 6, exactly as in B, and the watch goes into his pocket. "Watch check." **"It is off."**
7. **Menu `e9c6_stairs` at T ≤ 4: three options, all lit** (table below).
8. Strickland bends Cole toward the stair: "Bow to the man, Mahler." And Wes, who has his body between them and the hall, does the thing a catcher does with a runner coming home: he does not go to the man, he takes the space. One step down, into the eighteen inches between Strickland's chest and the top of the stairs, so that the next stair up for anybody is through him. **The bible's line, verbatim: "I think he's done reading. I'd really like us all to have a good night."** With contractions. Somebody in the foyer breathes out.
9. Strickland looks at him for a long count. He came for a police report and is being offered a pleasantry by a man with a bare wrist. He takes his hand off Cole's neck finger by finger. **"Psycho,"** he says, on the way down, not loudly, to his own actives, like a diagnosis he is disappointed not to have confirmed. "Put him to bed. He can read tomorrow."
10. Cole is standing on stair twelve under his own power with nobody holding him. He looks at the wrist. He looks at the pocket. **"You took it off." "Yes." "And then you didn't." "No."** Cole, who has a brother: "…Huh." It is the most frightened he has been all night, and it is not of Wes.
11. **The hand.** She reached the top while Strickland was deciding. Wes turns in the doorway to follow Cole down, and there she is, where there has never been anybody, and **without thinking she puts her hand on the back of his neck.** There is nothing left to stop. That is what makes it worse for both of them: it cannot be called an emergency. Four seconds. The house, still. **"Kincaid. I'm parked on Jordan. You're going to walk me to my car."** "Yes." She takes the hand back and looks at her palm. She does not look down the hall.
12. Out, as B beats 16-18, without a man on the stairs. To Jimmy she says only: "James. Find Reid." Tack at the door, to her: **"Ma'am. Whatever you did." "I did nothing, Mr. Tackett. I arrived."** To Wes, the one line: **"Watch check." "…Pocket." "Put it on when you can do the buckle. Not before."**

**Menu `e9c6_stairs` at Tier A (major).**
| Option | Tag | fx | Result |
|---|---|---|---|
| Get between them and the stairs. Say nothing yet. | Between | flag `stairsSaid:'between'` | Beat 8 as written |
| "Cole. Look at me." | Cole | flag `stairsSaid:'cole'`; `cole.thaw` +1 | As B. "You do not have to go up there." "Yeah I do." "Not tonight you do not." Then beat 8 |
| Take it out of your pocket. Put it back on. In front of all of them. | The watch | flag `stairsSaid:'watch'`, `watchBackOn`; `wes.temperFloor` −1 (min 0); `tack.bond` held; `wes.want` +0 | The longest eight seconds in the episode: a strap through a keeper, a buckle, a wrist, with four men and a boy looking on and no idea what they are seeing. From the door Tack makes a sound that is not a word. **It is the first time a Kincaid man has ever put it back on.** Then beat 8, and his voice has its contractions before he opens his mouth. (On this option the watch is on his wrist in the car, and he takes it off again himself on the causeway because he cannot bear the weight of it: `e9m4_watch` plays as written) |
**fx (all A roads):** flag `incident.tier:'A'`, `firstTouch`, `seenColumn`; `wes.exposure` +1 (cap 10); `cole.thaw` +5; `strickland.grudge` +3 (cap 10); `caroline.seen` +1. No `nora.trust` change. `setStat wes.temper 2`.
`log`: "Zeta's main stairs. The watch was off. Nobody was hit."
**Audit hooks.** **Nobody is struck.** The touch is the same touch and costs her the same column. Strickland calls him a psycho and has no injury and no report; he has a draft (see `cut_after`, A). Everything sealed in B's hooks applies.

---

#### `stairs_c` — "The Quiet Chooses" (TIER C) · **TIER-1** · off the default arithmetic; reached by Hit in the Den or by sending Brick alone (§1.1)
**Location / time / POV:** as `stairs_b` · **Target:** 2,600 · **Plays when** T ≥ 8
**Purpose.** April 2008, in Bloomington, in front of a Mahler. Written to the DECISIONS rule at its full extent: the reader takes every blow and wants it to stop before it does. **The audience may have wanted this; the show makes them pay.**
**Beats.**
1-3. As `stairs_b` beats 1-3, colder. (On `denHit` his left hand is already swelling and there is beer on his shoe. On `sullyHurt` Sully is being carried behind him and is saying his name.)
4. **The tells do not wait to be counted.** 1 through 5 inside ten seconds, each still given a line: stopped; "Garrett. Let go of him."; the ears; the hand; the smile, which is on his face before Strickland has finished saying **"Relax."** 6: he feels the watch go, as in B, and there is no space in him to mind. Pocket. "Watch check." **He does not answer.** At the door Tack stops asking the pledges to move and starts moving them.
5. **Locked menu `e9x_quiet`, shown alone.** Three dark: *Say his name.* (hint: *He has stopped using names.*) / *Put it back on.* (hint: *It is off.*) / *Look at the door.* (hint: *He is not looking at anyone.*) One lit: **"—"**. There is no `e9c6_stairs` on this road.
6. Strickland bends Cole. "Bow to the man."
7. **THE QUIET (written in full; about 500 words in the draft; list form; no cutaway, no ellipsis, no fade).** Contractions are gone from the narration too.
   - ***One: the nose.*** As `stairs_b` beat 10, entire: the sound, the slide, the tooth in the knuckle, three stairs, the spindle, the blood.
   - ***Two: the jaw, when he looks up.*** He does look up. Wes is down the three stairs by then, standing over him with a foot on eleven and a foot on twelve. A left hook, short, turned over at the end, into the hinge under the ear. **It is not a loud sound. It is a deep one, a green branch going inside a wet coat,** and Strickland's lower face moves a half-inch to the right of his upper face and stays. His mouth will not close after that. A noise comes out of it with no consonants in it.
   - ***Three. Four: the ribs.*** Strickland rolls to his side on the stairs to get away, which is the wrong side. Wes puts a knee on his hip and holds a fistful of quarter-zip with the left hand, and the right goes in under the raised arm, twice, short, the way you drive a tent stake. **He feels the first one go through his own knuckles: a give, like stepping on a board that looks sound.** The second is easier. That is the worst thing he will know about himself in the morning. Something in his right hand gives as well, low on the outside edge, in the place it gave before, and he notes that and files it.
   - ***Five.*** Strickland has stopped covering up. His arms have simply gone down. He is looking at Wes out of one eye that is already closing with a face Wes has seen exactly once before, on asphalt, under a Dairy Queen sign, and there is no word for that face except that it has stopped expecting anything. **Wes hits it.**
   - Hutch has him around the chest from behind by then, and Pruitt has an arm. **Grabbed from behind by a man.** He does not turn on them. He just does not come off. Pruitt goes into the banister with his back and two more spindles go, and Pruitt sits down on the stairs holding his shoulder and says "Jesus Christ, Jesus Christ" in the voice of a child. Hutch hangs on like a man on a horse.
   - ***Six*** is loaded.
   - Above all of it, on stair twelve, Cole Mahler, eighteen, sits where they dropped him with his hands open on his knees and watches the thing that took half the sight from his brother's left eye being done, on his behalf, to a man who had him by the neck. He is not grateful. He is not anything. His lips are moving. He is counting.
8. **THE HAND.** She was on the fifth stair when it started. Everyone else in that foyer has gone backward. **She has come up.** Eleven stairs, one hand on the banister, past a boy holding his shoulder, to a stair just below the one a man is being beaten on. She stands level with Wes's lowered head, inside the reach of his right arm, with Hutch's forearm an inch from her face. **She reaches past his raised fist and lays her palm on the back of his neck.** Flat. Cool. No grip.
9. **It works the way only Connor's arms ever have.** The list ends in the middle of a number. His hand opens in the air. He can hear a man trying to breathe around his own jaw.
10. Stillness: all of them. Hutch lets go because he suddenly cannot remember why he is holding on. Tack is inside the door at last with Tanner Hollis sitting on the porch behind him, unhit, and he has stopped ten feet short. **Five seconds.** Her hand does not move.
11. **"Kincaid."** The building voice, and it shakes once on the second syllable and then does not. **"I'm parked on Jordan. You're going to walk me to my car."** He looks at what is on the stairs. "Yes." **"Don't look at that. Look at the door. Now, please."** He stands. She keeps the hand there until he is upright and facing down the stairs, and then she takes it back, and there is blood on the heel of it that is not his and not hers.
12. She does not go up. She has climbed eleven of sixteen and the hall is above her and she does not raise her eyes to it. To the foyer, in the same voice: **"Jimmy. Hospital. Now. Don't move his head."** Jimmy is already on the stairs with his cardigan off.
13. Cole, as they pass, to nobody: **"Five. It was five."** Then, smaller: **"Grant was more."**
14. The door. Tack looks at Wes and Wes cannot look at him. **"Wesley."** Nothing after it. To her: "Ma'am. Get him off this street." "That is what I'm doing, Mr. Tackett."
15. **The gutter.** He makes it to the curb on Jordan beside a silver Saab before his body does what it does. On his knees on the cold concrete, both hands on the curbstone, everything he has eaten since Thursday. She stands on the sidewalk four feet away with her car key in her fist and her back to him, facing the house, **so that nobody on that porch can see him do it.** She does not touch him. When it is over: "Can you stand." "Yes." "Then do."
→ `causeway`.
**fx:** flag `incident.tier:'C'`, `struck`, `strickHurt:'jaw'`, `handHurt:'fracture'`, `firstTouch`, `seenColumn`; `wes.exposure` +5 (cap **10**); `nora.trust` −3; `cole.thaw` +2; `strickland.grudge` → 10; `caroline.seen` +1; `reid.radar` +2; `lot.odds` −3; `lambda.standing` −2. `setStat wes.temper 3`.
`log`: "Zeta's main stairs. The watch was off. You did not stop."
**Injuries, for continuity (C).** *Strickland:* displaced nasal fracture; **mandible fractured at the left angle, wired Sunday**; two ribs on the right, no lung involvement; a left eye swollen shut; a concussion, observed overnight; he will drink through a straw at the Offer (bible E10). *Pruitt:* a separated shoulder. *(On `denHit`: Loomis, a bruised liver, a night of vomiting, nothing broken.)* *Wes:* the fifth metacarpal of the right hand, **re-fractured along the old line** (Jim will read it across a table in Carmel without touching it); the tooth-cut; both hands swollen; blood under every nail. *The house:* three spindles and a runner.
**Audit hooks.** Everything in `stairs_b`'s hooks, and:
- **No softening. No summary ("he kept hitting him"). Each blow has a target, a sound, a result in the other body and a sensation in his.** The reader should want it to stop before blow three.
- **No glamor.** No one is thrown heroically; nothing is fast in a way that reads as skill; the only adjectives are plain. The last blow is to a man who has stopped defending himself, and the prose says so in those words.
- The echo of April 2008 is one image (a face, asphalt, a sign) and **names nothing: no boy, no reason, no sister.**
- **He never turns on the men who grab him.** Pruitt is hurt by being attached to him, not by being hit.
- **Her hand is the same hand: one touch, sustained, no other contact, not at the curb.** Her voice breaks once and recovers; she is not afraid of him and the scene does not explain why.
- [SEALED] Eleven stairs of sixteen. She does not look up. Nothing is said.
- Vomiting is on the page (§5.3). So is a girl turning her back to give him privacy in public, which is not touch.
- Bible's "Nora calls that night; 'Mr. Brightside' plays to an empty Saab" is **cut** (the phone is in his pocket in the Saab; there is no empty car). Nora's turn is `hour_twenty`.

---

### ACT FOUR — HOUR THIRTY (Sat Nov 14, 1:25 AM – Sun Nov 15, noon)

#### `causeway` — "Eleven Minutes" · **TIER-1** (Wes and Caroline, 4 of 5; the near-miss, in words; he stops it)
**Location:** the Saab: Jordan Avenue; State Road 446 south; a gravel pull-off at the north end of the Lake Monroe causeway · **Time:** Sat Nov 14 · 1:25 to 4:05 AM · **POV:** wes · **Target:** 2,300
**Purpose.** The ceiling of Era 1 (bible §4.1), rebuilt to DECISIONS: **words only.** After the one touch, the scene is two people in a parked car who do not touch, and the not-touching is the charge. His disgust and his fear are said aloud to the one person who saw it. She keeps a word. He refuses a question before it is asked.
**Beats (written to Tier B, the canon road; A and C deltas at the end).**
1. **The curb.** Jordan, her side of the street. She unlocks his door from inside and does not get out to do it. "Seatbelt." His right hand will not work the tongue into the buckle. **She does not help.** She sits with both hands on the wheel, at ten and two, engine off, and waits for him to do it left-handed. It takes a while. Across the street a porch with no letters and a dog. On Zeta's lawn a Grand Cherokee is backing up to the steps very fast.
2. She turns the key. The tape deck comes on with the engine, as it always does: her father's sailing tape, a bass line, a woman's voice four bars into a song about what you had and what you lost. **She turns it off.** "Not tonight." It is the first thing either has said that was not an instruction.
3. South. She drives the way she writes: under the limit, exact, both hands. Nobody says where. Past the mall, past the last light, onto a two-lane with trees close on both sides. He does not ask. At some point he understands that he knows this road: it goes to a lake, and on the lake there is a marina, and at the marina there is a man with his last name. He says nothing about that either.
4. **"Pull over."** A gravel apron where the causeway begins, black water on both sides, one sodium light. He gets out and is sick over the guardrail, twice, with his left hand on the cold steel and his right held out away from his body as if it belonged to somebody else. **She stays in the car. She leaves the headlights on so he can see the rail.** That is all she does, and he knows it was chosen.
5. When he gets back in the glovebox is open. In it: an owner's manual, a tire gauge, a stack of cocktail napkins with a crowned boar on them, and one miniature bottle of gin. **"It was a favor at a function. I don't drink gin. I keep meaning to throw it away." "Don't." "No."** She sets the bottle and four napkins on the console between them, on his side of the gearshift, and puts her hands back on the wheel. **"Over the cut, not the napkin. Then the napkin. Then again."** He does it himself. It is like putting his knuckle in a socket. "That's a tooth." "Yes." "Whose?" "…The president's." **"Then it's a clean one. He flosses. He's told me. At length."** The laugh surprises both of them; it is short and it is horrible and it is real. (Every scene they share has one.)
6. **The watch. Choice `e9m4_watch`.** It ends in her hand on every road. "It's heavier than it looks." **"It is my grandfather's." "You're still doing that." "Doing what." "Talking like a subpoena." "I am aware." "When does it stop?" "When the hand does." "Which hand?"** He holds up both. Both are shaking. She clicks the dome light on, takes the Moleskine from the door pocket, slides the elastic off, and writes one line in the tiny hand. "What is that." **"Two forty-one. When it started. I'll put down when it stops. Somebody ought to keep it. You were busy."**
7. **The disgust (his; aloud; the scene's center).** **"I felt it. My hand. Tack told me I do it and I had never once felt it. Tonight I stood there and felt it go for the buckle. I knew whose hand it was. And I let it."** "Could you have stopped it?" "Yes." **"Did you want to?"** A long time. **"No."** "Thank you." "For what?" "For not saying yes." Then: **"There was a second one. It was already going. I was not angry. I want that understood. I have never in my life been as calm as I was on those stairs. That is the part that—"** He does not finish. He said the end of that sentence on a telephone a week ago and she has it in writing.
8. **The fear.** "He is going to the police." **"He is going to a hospital, with a story about why three men were carrying a freshman up a staircase at one in the morning. I'd like to read that story. I'd like to *edit* it."** "Cole." **"Mr. Mahler walked down those stairs on his own feet. I saw that. It is the only thing in that house I would swear to."** "My sister reads that website." She does not say it will be all right. She says: **"Then she'll want it from you before she gets it from them."**
9. **What he noticed.** "You were not afraid." "Is that a question?" "A statement." **"Received."** Nothing else. Then he says the other thing: **"You went up the stairs." "I did." "You do not go upstairs in that house." "Is that a statement?" "It is an observation." "Noted."** She looks at the water. She does not explain, and he, who has a door of his own, does not ask.
10. **The touch, named once and put away.** "You put your hand—" **"I know where I put it."** "Rule six." **"Rule six is suspended for emergencies. It has been un-suspended. It's in the supplement."** Her hands have not left the wheel since Jordan Avenue, except for a pen. "It's going to cost you." She turns her left wrist to the dome light: a rust-brown smear on a camel cuff, the size of a thumbprint. **"It's cost me a cuff." "And a column."** "…Yes." "Caroline, I'm—" **"Don't. It's a word. People use it to feel better. You don't get to feel better yet and neither do I."**
11. **The word.** "The desk may want to revisit a word. From Sunday." **"The desk doesn't correct on the night. The desk sleeps on things." "You have not slept since Thursday." "Then the desk will be late."**
12. His hands stop. She sees it before he does. She writes the time: **3:06.** She flips to the inside of the back cover to check it against something, **and for the space of four frames there is a rectangle of newsprint taped there: yellowed, one column wide, a block of small type under a darker line he cannot read by a dome light, the corners gone soft from being opened to.** Then the cover is shut and the elastic is on. He has no idea what he saw. He does not ask about that either. (**Plant #20. Nothing else.**)
13. Quiet. The heater. Black water. The sodium light makes the inside of the car the color of an old photograph. She is looking straight ahead through the windshield, and her voice when it comes is the small one, the stairwell one, and there is the half-beat in front of it there has always been:
    **"Off the record—"**
    **Choice `e9c7_otr`.**
14. After it: a silence with a floor in it. **"That's the first time you've refused one before it was asked." "Yes." "It isn't in the rules." "Add it." "Rule nine." "What is rule nine?" "You just said it."** She caps the pen.
15. **Eleven minutes.** She says she is going to shut her eyes "for the length of a paragraph." She is asleep before the sentence is quite over: upright in the driver's seat, head back against the rest, mouth a little open, **his grandfather's watch held loosely in her right hand in her lap, face up.** He does not move. He does not look at her for long. He looks at the watch, upside down, and reads it: 3:19. A truck crosses the causeway going south and its lights go over both of them and she does not wake. 3:30. Her hand tightens on the strap and she is back, all at once, like a person surfacing. "How long." **"Eleven minutes." "You timed it." "You are holding the instrument."** The honk, the real one, half of it, caught in her free hand.
16. North. Near town he says it, plainly, so that it has been said in the car and not after: **"I'm going to tell Dani all of this. Tonight. The car too."** **"I should think less of you otherwise. It's a car, Kincaid. It has a license plate. Tell her the plate."**
17. Seventh Street, a block short of the HPER doors. She stops under a tree. **"The desk doesn't deliver to doors."** "No." He gets out. He thanks her for the ride as he would thank anybody. "Kincaid." "Whitlock." The Saab goes. He is forty feet along the sidewalk before his right hand goes to his left wrist, of its own accord, and finds skin. **He does not go after the car. She did not offer. A man in a Kentucky hat once kept it a day so he would feel where it was not.**

**Choice `e9m4_watch` (minor).** Prompt: *It is in your pocket and your wrist is cold. You cannot do up a buckle.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Hold it out. "Would you hold this." | Ask | `wes.asks` +0; flag `watchGiven:'asked'` | She takes it by the strap, not touching his fingers; it is done like passing a scalpel. "Until when?" "I don't know." "Then until you do." |
| Try to put it on. Fail. | Try | flag `watchGiven:'tried'` | Three tries. The pin will not find the hole. **"Give it here. I can't watch you do that."** He sets it on the console. She picks it up from there |
| Leave it in your pocket. | Keep | flag `watchGiven:'kept'` | "Where is it?" "Pocket." "Take it out of your pocket. I'd like to see what all the fuss is." He puts it on the console; she turns it over and reads the back. "There's a year on it." "Yes." She keeps holding it and neither of them mentions that |

**Choice `e9c7_otr` (major).** Prompt: *She has started the sentence. She has not asked the question yet.*
| Option | Tag | fx | Result |
|---|---|---|---|
| **"Don't. Not tonight. I'd answer."** | Stop it | flag `causeway:'answer'`; `caroline.trust` held at cap; `caroline.tension` held at cap; `wes.want` +1 (max 10) | She does not move for a long time. Her hands are on the wheel and the knuckles are a different color. **"…Received."** It is the smallest he has ever heard it. He has told her there is an answer, that it is ready, and that it is the kind a person should not give at three in the morning with another man's blood on him and somebody else's Saturdays in his pocket. He has not told her what it is. He did not have to |
| "Don't." | Just stop it | flag `causeway:'dont'` | "Is that a forfeit?" "It is a don't." "On what grounds?" "…Tonight." She accepts it as she would a ruling she means to appeal. "Noted." He has stopped it and kept the reason. She will spend the drive to Kokomo on the reason |
| "Ask." | — | **locked**; `lockedHint`: *Not tonight. Not like this. Not while somebody is holding his Saturdays.* | — |
`log`: "A causeway. Two forty-one to three-oh-six. A question you did not let her ask."
**fx (scene):** flag `watchInSaab`; `caroline.ledger` unchanged (**he paid nothing here; she did**). `otr.played` stays 5: no game was played.
**A delta (Tier A).** No vomiting, no gin, no cut; the napkins stay in the glovebox. He holds his own hands up at beat 6 and they are shaking just the same ("Nobody was hit." "No." "Then why—" "Because I took it off."). Beat 7 becomes: **"I took it off. Me. And then I put my body in a doorway and said good night. I do not know which of those was me."** (On `watchBackOn`: "I put it back on. I have never seen anyone do that. I did not know it went that direction.") Beat 8: Strickland has no report; his fear is the word *psycho* said in front of four men. Beat 10: no cuff; "It's cost me a column." Her times: 2:41 and 2:52. Everything from 11 on is as written.
**C delta (Tier C).** He has already been sick on Jordan and is sick again at the rail, on nothing. Both hands need the gin; he cannot hold the bottle in the right, so he pours with the left and she tells him when. **She still does not touch him.** Beat 7 has no "second one": **"I do not know how many. I have a list and it stops at five and I do not know that five was the last."** "It was the last. I was there." "Was he—" "Breathing. Loudly. James had his head." Beat 8: it is not a question of whether there is a report. **"There will be a police officer. I don't know what day. When he comes you will say one sentence, and it will be that you'd like to telephone your father. Say it back to me."** He says it back. Beat 9: "You were not afraid." Her voice goes once: "…Received." Her times: 2:41 and **3:31**; the sleep is eleven minutes from 3:44. Beat 16: "I am going to tell Dani." "Yes. Before a website does."
**Needle-drop.** Fleetwood Mac, "Dreams" (1977): four bars from a tape deck, turned off.
**Audit hooks.**
- **WORDS ONLY (DECISIONS, post-E8). No lean. No foreheads. No hand on his hand; she does not clean the cut; she does not steady him at the rail. The watch passes between them by a strap or a console and their fingers do not meet.** Her hands are on the wheel whenever they are not holding a pen or a watch.
- **He stops it.** Both live options are his refusal; the locked one says why.
- No "Wes." She says "Kincaid." He says "Caroline" once, in beat 10, in a car at 3 a.m.; that is permitted (he has before) and she cuts him off.
- No confession, no word about Reid, about Dani beyond beat 16, or about what this is. Rule four: **he observes that she went upstairs and she declines to explain;** nothing in the car says why.
- **[SEALED] #20: four frames, unreadable, unasked, unremarked. No headline word, no year, no name. The notebook is otherwise shut.**
- #7 texture: she is not afraid and does not say she is glad. #6: she stops an apology with the canon line and it reads as pride.
- She does not sleep on him, toward him or against anything of his. Eleven minutes, upright.
- The marina is his silence and is not explained to her (`sat:'steps'`).
- The laugh is in beat 5 and the half-honk in beat 15; neither is cute.
- His disgust and his fear are stated in his own mouth; narration does not console him.
- He announces he will tell Dani **before** he leaves the car.

---

#### `cut_cuff` — "Cold, Not Hot" (cutaway) · **TIER-1** (Ruth Ann, piece one of E9; sealed-aware)
**Location:** a women's locker room in the HPER, the row of sinks · **Time:** Sat Nov 14 · 5:15 AM · **POV:** ruthann · **Target:** 350
**Purpose.** Ruth Ann, column three (what she has seen of the two of them). One sink, two objects.
**Beats.**
1. Ruth Ann, off the first-aid corner for ten minutes to wash her face. At the last sink, her roommate, in the white shirt and pearls, coat off, holding the left cuff of a camel coat under a running tap and working at it with a paper towel. On the steel shelf above the sink, set down the way one sets down a sleeping bird: **a man's wristwatch, old, with a leather strap.**
2. The water is steaming. **"Cold," Ruth Ann says. "Not hot. Hot sets it."** Caroline looks at her in the mirror. She turns the tap. "Thank you." She does not say what it is. Ruth Ann has done laundry for eight people since she was nine and does not need it said.
3. Caroline lays a paper towel over the watch. Not quickly. Ruth Ann has already read the hour off it.
4. She dries her face and goes back to her corner. Twenty minutes later a boy holds out a right hand for her to wrap, and it smells of juniper, and his left wrist has a pale band on it. **She puts the two things side by side in her mind, like jars on a shelf, and shuts the cupboard.** She will say nothing. She cannot lie, and nobody is going to ask.
**Tier A.** No cuff: Caroline is only washing her hands, for a long time, with the watch on the shelf. Ruth Ann's line becomes: "You've washed those." "Have I." Beat 4's "juniper" becomes "nothing at all."
**Audit hooks.** No name is said. No question is asked. Ruth Ann's judgment is withheld; she is gathering, not acting (DECISIONS).

---

#### `dawn_hands` — "The Hands" · **TIER-1** (Dani; the second anchor at full pull)
**Location:** the HPER: the first-aid corner, then a fire stairwell off the gym · **Time:** Sat Nov 14 · 5:35 to 6:20 AM · **POV:** wes · **Target:** 1,500
**Purpose.** He tells Dani that day (10.G #144): this is the day, and it is forty minutes after he gets out of the car. Hannah finds the wrist; Ruth Ann wraps the hand; Dani asks for both hands and gets the night. She was the one who said *stay on this side of that street* and *come back the same guy.* The scene is love, fear for him, and a great deal she does not say.
**Beats (Tier B).**
1. Hour nine and a half. The gym has the gray look of a place where everybody has been awake together. Juice is vertical only in the technical sense. Isaiah is in his chair on Hannah's orders, asleep with his arms folded exactly like a photograph on a wall in Briscoe.
2. **Hannah** sees him come in the side door and sees the hand before the face. She walks him to the first-aid corner by the elbow of his jacket. Light, water, a look. **"That's a mouth. That's antibiotics, not a Band-Aid. Student Health, Monday, eight. I'm walking Sullivan there anyway; I'll get a group rate."** She does not ask whose mouth. Two fingers go to his left wrist for the pulse and stop, as they did a week ago, an inch short. **"Wes. Where is it." "In a car." "Whose." "…Caroline Whitlock's."** Hannah looks at him for a while. **"I said I hoped she was careful with it. I meant it as a figure of speech."** "I know." "Ninety-six. Sitting. Go find Dani before somebody else does."
3. **Ruth Ann** wraps it: gauze, tape, quick, her eyes on the work. **"I am still afraid of you. I'd like that known." "It's known." "Hold still."** Then, tearing tape: **"Did the other man stop?" "He fell." "And then you stopped." "I was stopped." "I find that honest."** (Column two: her estimation, up a notch, on the worst night to earn it. She has a smell of juniper to file and files it.)
4. **Dani.** She has seen him from the floor. She comes across it in the bandana with glitter on one cheekbone and her FTK shirt knotted at the hip, and she looks, in order, at his face, his left wrist, his right hand. **"You lost your tenure." A beat. "And you got a hand."** She pushes the bar on a fire door with her hip. A concrete stairwell, a caged bulb. She sits on the third stair and holds out both of hers, palms up. **"I told you. You ever fight with anybody, I want the hands."** He gives them to her. She turns the right one over by the wrist, above the tape, where it does not hurt.
5. **Choice `e9c8_dani`.**
6. **On `all` (the honest road; write at length).** He tells it in order, because that is how she taught him to. Brick's phone on Thursday and what he did not tell anyone. Sully. The basement, the letter on his neck. The front stairs, three men, Cole Mahler not fighting. **"I took the watch off. I felt it. Then I hit him. Once." "Once." "There was going to be a second." "What stopped it?" "Caroline Whitlock put her hand on the back of my neck."** The ice she has been working on since four o'clock stops moving in her cheek. "Say that again." He does. **"And that worked." "Yes."** She takes the ice out of her mouth and holds it in her fist, where it will melt. It is the third time he has ever seen her do that.
   Her car; a lake road; he was sick; gin from a glovebox; he cleaned it himself; **"She started to ask me something. I stopped her." "What was it?" "I don't know. I didn't let her get to it." "How come?"** He looks at their four hands. **"Because I'd have answered it."**
   Nothing, for the length of a morale song coming through a fire door. Then Dani nods, slowly, twice, at the taped knuckle and not at him. **"…Okay." "Which—" "Mine. That's my okay. You can't have it."**
   And then, because she is who she is, the list, out loud, of what she is and is not: **"I ain't mad you went. Sully's Sully, you were gonna go, I knew it when I said it. I'm mad there's some cop somewhere with a pen. I'm mad I was in there doing the *line dance.*"** Her voice goes and comes back. **"I ain't scared of you. I want that on the record. I'm scared of a guy with a clipboard deciding what you are."** "You said come back the same guy." **"Yeah." She lifts the hand and puts her mouth to the tape over the third knuckle, once, without asking, the way she did the first night to a different one. "You came back and you told me. In order. With the car in it. That's the guy. That's the whole guy."** She believes it. It is also the most honest account anybody has ever given her of why she is going to lose him, and she has just thanked him for it.
7. She stands. She wipes her wet hand down her shirt. **"Where's the watch?" "Her car. I left it." "You *left* your grandpa in a Saab."** The laugh is real and has a crack in it. "She'll bring it back." "Oh, I know she will." Then: "Go stand up. They're doing that dance at six and you owe a seven-year-old a juice."
8. At the fire door she stops with her back to him. **"Carmel. You were in the room Thursday. All the way. I noticed. I want you to know I noticed."** She goes out into the noise.

**Choice `e9c8_dani` (major, hidden ◆).** Prompt: *She has both your hands and she has asked for the night.*
| Option | Tag | fx | Result |
|---|---|---|---|
| All of it. In order. The stairs, the hand on your neck, the car, the question. | All of it | flag `daniTold9:'all'`; `dani.trust` +1 (cap 10); `wes.asks` +0 | Beat 6 in full. Nothing is taken from him for it. She has been handed, by him, the sentence *Because I'd have answered it* |
| What happened, in order. The stairs, the one, that Whitlock drove you off the property, where the watch is. Not the hand. Not the question. | The facts | flag `daniTold9:'facts'`; `dani.trust` −2 at `hour_twenty` | Beat 6 without the neck and without the question; "What stopped it?" "…It stopped." She takes that. **By two in the afternoon a girl in the bathroom line has told her what stopped it, with a gesture.** She comes and finds him: **"You left a thing out. I got it from a Theta with a ponytail. I don't ever want to get you from a Theta."** She says the date. She will say it again |
| The fight. Sully, the stairs, the one. Leave the car out. | The fight | flag `daniTold9:'fight'`, `daniLiedTo`; `dani.trust` −3 at `reveal` | "Where's the watch?" "…I took it off. It's safe." It is the first time he has chosen a word to get past her, and it is *her* word for him, borrowed from a correction. She kisses the knuckle. **On Sunday at 8:02 a girl in pearls hands it to him across a table and says where it was.** Dani nods once, and the nod has a second thing in it. December will have a date in it: **the fourteenth** |
`log`: "Hour ten. A stairwell. She wanted the hands."
**A delta.** No tape; Hannah finds the bare wrist and a pulse of eighty-eight. Dani: "You lost your tenure." "I took it off. Myself. On their stairs." "And?" "And then I stood there." **"…You took it off and you *stood* there." She is very still. "Carmel, that's the best thing I ever heard and I don't know why I want to throw up."** The hand on the neck and the question are told or not by the same three options. **C delta.** Both hands. She cannot find a place to put her thumb. "How many." "I do not know." "Is he—" "Jimmy Calloway drove him." **"I said I didn't have a drawer. I don't have a *building.*"** She is crying and furious about it: "It's glitter. It's in my eye. Shut *up.*" She does not let go of his wrists. She stays. **(Dani stays on every tier. December is not about this.)**
**Needle-drops.** Through the fire door, whatever the gym is playing; unidentified.
**Audit hooks.** **No breakup language, no accusation, no "her," no count spoken aloud.** She says Caroline's full name back zero times. "You don't look at me like that" stays held. She is not afraid of him and says so (cast canon: Caroline's fearlessness is unique because Caroline was *there* and unafraid; Dani is afraid of the *state*). Hannah is two fingers and a sentence. Ruth Ann does not mention a sink. The knuckle is the only place Dani's mouth goes: sex is withheld after violence (§5.3). On `fight`, the lie is one word and narration marks it as his first.

---

#### `cut_after` — "Yet" (cutaway; the bible's tag, moved into the body)
**Location (B, C):** Bloomington Hospital emergency department · **Time:** Sat Nov 14 · 6:05 AM · **POV:** ensemble · **Target:** 450
**Beats (B).**
1. A curtained bay. Strickland on a gurney with his nose packed and splinted and a paper cup of ice, the quarter-zip in a plastic bag. A police officer on a rolling stool with a notebook open on his knee: the hospital called it in, because hospitals do. "Mr. Strickland. Who did this?"
2. In the waiting area, alone on a bench bolted to the floor, Jimmy Calloway with dried blood on a cardigan. **It is the only bench in the room.** The scene does not say whose it has been.
3. Reid arrives at 5:58 with wet hair, smelling of somebody else's soap, his BlackBerry lit with nine messages he has now read all at once. He is horrified, and it is real, and it is about the right person for the wrong reason. "Garrett. Jesus. *Who*—" Hutch, from a chair: **"Your girl handled it, man. She walked him right out. Like a dog."** Reid laughs, startled, proud. "*Care* did?"
4. Strickland, through the packing, to the officer, each word careful: **"I didn't see who it was."** His eyes go to Reid and stay there. **"Yet."** The officer writes that down too.
**C.** His jaw is not wired until Sunday; tonight he cannot speak. He takes the officer's pen in his left hand and writes it on the notebook page himself, and underlines the last word. **A (plays instead, 2:10 AM, a Zeta second-floor bathroom).** Strickland, unmarked, sitting on the edge of a tub with the BlackBerry: an email addressed to the risk-management office of Phi Lambda Nu's national. Subject: *A member's answer to Question 9.* (On `nine:'blank'`: *A member's failure to answer Question 9.*) He reads it over. **Draft saved.**
**Audit hooks.** **Strickland cannot report it without explaining what he was doing on those stairs** (bible): the scene shows him choosing not to, for now. No real hospital staff or police officer is named. Reid is stage 2. The bench is not explained.

---

#### `cut_seen` — "Precedent" (cutaway) · **TIER-1** (the cost; Whitney, piece one of E9; sealed-aware)
**Location:** the HPER balcony rail above the gym · **Time:** Sat Nov 14 · 11:10 AM · **POV:** ensemble (Whitney's eye) · **Target:** 500
**Purpose.** The bill for the hand (DECISIONS; 10.G #144). A column that was to stay empty until January gets a line.
**Beats.**
1. Bitsy Hargrove at the rail in a K-Rho quarter-zip with a pink BlackBerry and a leather folder she takes everywhere, looking down at four hundred people with the expression of a woman doing a head count. Audra Kessler beside her. The call came at seven from a Zeta officer; by eleven it has come from three more.
2. What they have been told, in the words it arrived in: **Reid Halloran's girlfriend walked into Zeta at one in the morning, went up the main stairs, and called a Lambda Nu pledge off the chapter president with one hand.** (On A: "…off the main stairs with one hand.") Audra: "It reads *well.* It reads like a president's girlfriend keeping a house out of the paper." Bitsy: **"It reads like a hand on a boy. I don't write down how a thing reads. I write down what was seen."**
3. She opens the folder to a typed sheet, one row per January hopeful. Whitlock, C.: *Legacy (M. Aldrich '84).* Then a column, headed **Seen,** blank all the way down the page for every girl but two. She uncaps a pen. ***11/14. Zeta Chi, main stairs. Approx. 1:20 a.m. Physical contact, male, Lambda Nu pledge (Kincaid). Left premises with same, her vehicle. Source: Z.C. officers (3).*** "I don't do favors," she says, to the paper. **"I do precedent."**
4. Ten feet down the rail, at the water table, filling a cup she is not going to drink: **Whitney Blanton,** who has heard every word. Her own row has nothing in that column. She has known for eleven weeks that Caroline's had nothing in it either. She takes the legal pad out of her tote. She writes ***Seen: 1.*** and under it, after some thought, one letter: ***K.*** She does nothing else. It is still a year too early to do anything else.
5. Below, on the floor, the subject of the entry is at an orange-slice table in yesterday's pearls, on her feet, perfect, with her left cuff folded back twice.
**Audit hooks.** [SEALED] The legacy line says "M. Aldrich '84" and nothing more; **no other Whitlock is on the sheet or in anyone's mouth.** Bitsy is not cruel; she is a system. Whitney acts on nothing (DECISIONS: no Whitney with Wes in S1; `whitney.interest` 6). No one on the balcony says "the Library."

---

#### `hour_twenty` — "A TV Nobody Is Watching"
**Location:** the gym and its lobby · **Time:** Sat Nov 14 · noon to 6 PM · **POV:** wes · **Target:** 1,100
**Purpose.** The long flat middle of the marathon, in which the cost arrives by installments: a website, a sister, a friend who wants to know how he knew, a boy who has to be told he is going to be fine, and a child.
**Beats.**
1. Noon. A lobby television with the football game on it for nobody: Indiana up ten after a quarter in Pennsylvania. Teo, passing, without looking: "They will lose." (They will: tied at the half, a third-quarter interception run back, 31-20.) `phone` sms, TEDDY, 12:38: *10-0!!!!* / 2:55: *never mind*
2. The floor crew knows. Nobody says the word. Juice does arithmetic on jail time, out loud, until Teo puts a hand over his mouth. Lincoln has not taken the lens cap off since one o'clock in the morning and keeps his camera bag between his feet. Naveen is standing very still against a wall with his phone, and has been for an hour.
3. **The website** (B, C). 11:40 AM, Jordan Ave Confidential: ***Which Carmel boy did it AGAIN, on a staircase on Jordan, 1 a.m.? And which North Shore legacy called him off like a dog? Ask a Zeta pledge. Ask anybody.*** Counter: 2,300 by two. (On A: *Which North Shore legacy walked a Lambda Nu pledge out of Zeta by the scruff?* and nothing about Carmel.)
4. **Nora** (B, C). `phone` sms, NORA, 2:14 PM: *is this new.* / *don't use the careful voice.* **Choice `e9m5_nora`.**
5. **Tack,** at three, at the side door, with two coffees and no hat (the second time the cap has been off his head on the page). He has put Sully in a bed and Herman B outside the door of it. He does not sit. **"I ain't here about what you did. That's between you and whatever you got. I'm here about one thing. You walked in there knowing. I seen your face crossing that street; that wasn't a man surprised. How'd you know?"** Wes cannot say. **"That's twice. Wednesday you said *can't yet.* It's yet."** A long look. **"The pop was good, by the way. Tell your girl. She signs her notes like a deposition."** He leaves the second coffee. He does not say "watch check." There is nothing to check.
6. **Isaiah,** in his chair, ten minutes on the stopwatch: he has heard. He does not ask what happened. **"You still coming to get me Thursday?" "Yes." "Then that's what I need to know."** A beat. "I'm gonna tell my daddy you got that hand in a door. He likes a door."
7. `phone` sms, JULIE RENNER, 4:20 PM: *Owen's coming back Monday the 16th. He asked me to ask if you'd be around. No pressure honey.* He reads it standing up in a gym with a hand he cannot close.
8. **Mia,** back at four with her mother and the hat with ears. She looks at the tape. She does not ask yet. She puts a juice box in his left hand instead, because she has noticed which one works. (The question is `reveal`'s.)

**Choice `e9m5_nora` (minor, phone; B and C only).** Prompt: *She found it on a website before you found a way to tell her.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "yes. new. last night. one time. somebody stopped me. nobody you love is hurt." | Truth | `nora.trust` +1 (net −1 on B, −2 on C); flag `nora9:'truth'` | *ok.* / *that's not my ok. that's just ok.* / *was it for somebody* — "yes." — *a girl* — "no. two guys." — ***huh.*** He does not know where she got *huh.* It is not a Kincaid word |
| "i'm ok. i'll call sunday." | Careful | `nora.trust` −1 more; flag `nora9:'careful'` | *that's the voice.* Nothing after it. She does not answer Sunday's call. Teddy does, and reads him a box score |
| Call her. | Call | flag `nora9:'call'` | It rings out. Then: *not on the phone.* / *type it.* He types the first option, and she answers as above; the trust is the first option's |
On C the first option reads: "yes. new. last night. more than once. somebody stopped me. nobody you love is hurt."
**Needle-drop.** Jay Sean, "Down" (2009), the gym, relentlessly.
**Audit hooks.** **Violence costs Nora every time (canon): the number moves on B and C whatever he types.** Nora is sixteen and is written only as a texter with a mind. Wes does not learn who runs the website or who sent the item; Naveen is a still figure on a wall and nothing more. Tack is not told about Brick; the debt is now explicit and dated for E10. Julie's text sets Ask-Owen. Real score, real sequence (§9); no real player named.

---

#### `cut_money` — "The Minimum" (cutaway) · **TIER-1** (Caroline and Bernie: the season's best fight between two women)
**Location:** a loading-dock door at the back of the HPER, propped open to the cold · **Time:** Sat Nov 14 · 9:40 PM (hour 26) · **POV:** caroline · **Target:** 1,000
**Purpose.** Bible Act II, moved to the hour when both are too tired to be careful. It starts over money and ends on the truest thing anyone says about her all season. She cannot defend herself on either count without saying something she will not say.
**Beats.**
1. `phone` sms (her BlackBerry; **Wes never sees this**), an unsaved 317 number, 2:31 PM, read now for the fourth time: ***is he okay. don't tell him i asked.*** Her reply, sent at 2:33: *He is in one piece. I was there. He stopped. I would tell you if any of that changed. I won't tell him. C.* And the answer: *ok. thats my real one.* She puts the phone away.
2. **Bernie,** in a Forest Park hoodie over the FTK shirt, twenty-six hours on her feet, holding a printed dancer roster somebody left on a table. Her line is highlighted pink and struck through. In the margin, in a sophomore's ballpoint: **ANON.** "There are six people on this campus who know I was short. Five of them are broke."
3. Round one, **the money.** "It was nothing." **"I know it was nothing. That's what's wrong with it. I stood outside a Kroger for two Saturdays with a bucket. I was *forty dollars* out. I'd have had it by Friday. You took my Friday."** "I took nothing. I closed a balance." **"You closed *me.* I told you in the lobby and I'll tell you on a loading dock: I'm not a charity you're on the board of."** Caroline, very exact: "I heard you the first time." "Then you did it on purpose the second."
4. What Caroline cannot say: that it was the wrong card; that the right card declines; that for a week she has not known what her own name is good for at a grocery, and that paying forty dollars for someone else was the one transaction all week that went through and felt like herself. She says instead: **"It's only—"** and stops, because she has been told what kind of person can finish that sentence.
5. Round two, **and it is not about money.** Bernie has heard by now. Everyone has. "And then last night." "Last night I was looking for Reid." **"You were looking for Reid for an hour and a half in a car?"** Flat, Dubois County, no heat in it at all: **"I've watched you since August. You pay for things so you don't have to stand in them. Dinner. My registration. A *bus* you turned into a Saab. And then last night you walk up a staircase with your own hand out in front of every boy in that house and pay with the one thing you don't have any extra of."**
6. "He was going to—" **"I know what he was going to. I'm glad you did it. Somebody ought to've."** And then the canon line, quietly, as a friend and not a prosecutor: **"You know that's not about him, right? You know he's just the wall you're throwing yourself at."**
7. Caroline does not answer. She cannot say *it isn't a wall,* because she does not know that. She cannot say *I'm sorry about the forty dollars,* because she does not say that. What she says, after a time, in the small voice Bernie has heard perhaps twice: **"Noted."** "That's not an answer." **"No. It's a receipt."** (She has learned what one is worth. She gives it anyway.)
8. Bernie folds the roster into her hoodie pocket. **"I'm paying you back. Forty a month. Don't argue, I'll mail it to your mother."** "Huh," says Caroline Whitlock, in Bernie's own voice, and they both nearly laugh, and do not.

`phone` sms, to Wes, CORRECTIONS DESK, **11:57 PM** (he reads it on the gym floor): ***Correction: none. The word stands. The desk has slept on it for eleven minutes and checked twice. The desk is closed.*** (On C: *…The word stands. The desk was present. The desk is closed.*)
**Audit hooks.** [SEALED] The card is "the wrong card" and nothing more. **Bernie's line is verbatim (cast bible).** Bernie is right and is not made cruel; Caroline is cornered and is not made a victim. No "sorry" (#6); nobody remarks on it. **Nora's text is on Caroline's phone only**; "huh" travels from Bernie to Caroline to a sixteen-year-old in Carmel and nobody on the page traces it (E10 pays it). Nora is written only as text on a screen. The correction is the test of "safe," kept: **it does not explain her.**

---

#### `party_usa` — "3 A.M."
**Location:** the gym; the fire stairwell · **Time:** Sun Nov 15 · 3:00 to 5:10 AM (hours 31-33) · **POV:** wes · **Target:** 800
**Purpose.** Joy comes back, with the shadow under it. And the show withholds what it has given him in every episode since the second.
**Beats.**
1. Three in the morning, hour thirty-one, the song that has been promised since Friday. Four hundred people who can no longer feel their feet put their hands up, because the chorus says to. Dani has no voice and is using it. Teo has given in. Lincoln scores the room: STRONG AUDIENCE.
2. Wes dances *near.* The right hand is taped and held against his chest like something borrowed. He finds he is laughing, and then that he has been checking a bare wrist with his eyes all night, and then that both of those are true at once.
3. **The stairwell.** She pulls him through the fire door by his left sleeve at 3:20, glitter and sweat and a ring of salt on the bandana, and kisses him the way she has for eleven weeks, both hands on his jaw. He kisses her back. And then his hands will not go where they go. They hang. The right one cannot and the left one will not. **He is standing in a stairwell with a girl he is crazy about, and he cannot put his hands on her, twenty-six hours after he put one on a man.**
4. She feels it. She does not make it a thing. She takes half a step back, far enough to see him, and sets her own hands flat on his chest, one over the taped one. **"Hey. I ain't asking for 'em back yet. I'm just standing here." "Dani—" "Nope. Standing. It's a marathon. It's the whole *point.*"** They stand. On A: there is nothing to withhold; she gets both hands and a concrete wall, and they miss the next line dance.
5. Five o'clock. **Juice** has fallen asleep on his feet with his forehead on Hannah Reyes's shoulder at the first-aid corner. She has let him. She is filling out a form around him. "Expected value," she says, when Wes looks. "Still worth it, apparently." Sully's knee (on `wait`) is under a bag of ice at the house; Hannah has already been, at midnight, on her own break, and will be again at eight.
**Needle-drop.** Miley Cyrus, "Party in the U.S.A." (2009).
**Audit hooks.** **Aftermath rule (§5.3): on B and C, a kiss and no more; his hands do not go to her.** Not a rejection of Dani and not played as one; she is funny and steady. No narration of December. Hannah and Juice: one image, no romance.

---

#### `cut_babcia` — "Hour Thirty-Four" (cutaway)
**Location:** the gym floor; a hallway by a trophy case · **Time:** Sun Nov 15 · 6:10 AM · **POV:** kasia · **Target:** 600
**Purpose.** The gut-punch the cast bible promised. Written from inside, without spectacle (bible §9).
**Beats.**
1. Kasia has danced thirty-four hours in Docs for a sorority she is not in yet, because a woman in Kokomo who was initiated in 1961 asked her to see what it was like. The septum ring is flipped down. She stopped flipping it up around hour twenty and nobody has said a word.
2. The Sidekick, the replacement one, with nothing old on it. **MA.** At ten past six on a Sunday. She knows before she slides it open. She lets it ring through the chorus because once she answers, it will have happened.
3. Her mother, in Polish and then in English, because the English is easier to say it in. In her sleep. At home, not the place. Father Tomasz† had been on Thursday. **"She asked was it the weekend of the dancing. I said yes. She said, *good, then she is standing up.*"**
4. Kasia goes back onto the floor. There are a hundred and ten minutes left and she was asked to stand up. She dances the six o'clock line dance, every count, with her face doing nothing at all.
5. Bernie sees. Bernie, who has a brother she does not talk about, gets there first and does not say anything Catholic; she puts her forehead against Kasia's temple and keeps the count for both of them. Ruth Ann arrives with a paper cup of water, and holds it. Whitney, of all people, stands on the outside of the three of them with her back to them, facing the room, so the room cannot look.
6. Caroline is last. She has had eleven minutes of sleep since Thursday and a day that would have put anyone else on the floor. She does not say she is sorry. **"When it ends, I'll drive." "It's Kokomo. It's two hours." "I know where Kokomo is. I've got a full tank and nothing I'd rather do."** Kasia: **"Babcia says smile with the bottom teeth." "Then don't smile."** Kasia doesn't. It is the kindest thing anybody says to her that day.
**Needle-drop.** Lady Gaga, "Bad Romance" (2009), the six o'clock dance; she finishes it.
**Audit hooks.** Death offstage, at home, in sleep; no deathbed. The Sidekick has no old voicemails (E6). **Second funeral drive of the season ("You drove").** Whitney's back to the room is one clause and is not redeemed further. No "sorry" from Caroline (#6): here it reads as tact.

---

#### `reveal` — "$1,520,418.21" · **TIER-1** (Wes and Caroline, 5 of 5; Dani's filing)
**Location:** the gym; a folding table by the east doors · **Time:** Sun Nov 15 · 7:40 to 8:10 AM · **POV:** wes · **Target:** 1,300
**Purpose.** The total, a child's hand, and hour 30 as re-planned (10.G #144): **in the building voice, across a table, she hands back the watch.** Ten feet away the girl who said it had tenure nods once. That is E9's filing and the last one she needs.
**Beats.**
1. Hour thirty-six. The Riley families are back, on the stage, in rows. The gym smells like four hundred people and oranges. The rule is still the rule, and for the last ten minutes nobody needs it; nobody could sit down if they tried.
2. **Mia** has found him. She puts her left hand up into his left, the working one, without discussion, the way you take hold of a railing. She looks at the tape on the other. **Choice `e9m6_mia`.**
3. The morale captain with no voice. Students walk out one at a time holding white cards face-in against their chests, in a line across the front of the stage. The music is cut. **Silence**, the first in a day and a half, four hundred people and the hum of the lights. A count from the floor that nobody leads.
4. The cards turn, left to right, one digit at a time. **$ 1 , 5 2 0 , 4 1 8 . 2 1** The sound that comes up is not a cheer at first. It is lower than that. Then it is a cheer. Mia is screaming a number she cannot read yet. On the stage a father has his face in a mother's hair. Isaiah has stood up out of his chair without permission and Hannah lets him. Wes is holding a seven-year-old's hand with his good one and has the other against his chest, taped, split, **and he cannot clap.** He is aware that he is the only person in the building who cannot clap, and why.
5. Dani, ten feet off, hoarse, glitter gone gray, turns to find him in it and is laughing and crying at once, like everybody. She has started toward him.
6. **The table.** By the east doors, a folding table where dancers hand in wristbands and lanyards. Behind it, pressed into service because she was standing near it, a girl in pearls and a white shirt with her left cuff rolled twice, car keys by her hand. Kasia is against the wall by the door with a duffel and a face. The Saab is at the curb with its hazards on.
7. He is in the line because the line goes past the table. When he is across from her she does not look up from a clipboard at once. Then she does. **The building voice. Thirty people can hear it and are meant to.**
   **"Kincaid."**
   **"Whitlock."**
   **"You left this in a car."**
   She sets his grandfather's watch on the table between them, on top of a pile of surrendered wristbands. Strap flat, face up. It is running. It has the right time. **Somebody has wound it.** She does not hand it to him. She puts it down and takes her hand away before his comes, so that at no point are both their hands on it.
8. He picks it up left-handed. He cannot do the buckle. He puts it in his pocket. "Thank you." "It's a watch." "It was a ride." "It was that as well." And then, lower, because Kasia is at the wall: "Kokomo." "Kokomo." "Drive—" He does not say *safe.* It is her word and it is about him. **"…Drive."** "That is the intention, Kincaid." She takes the keys. She goes to Kasia and puts a hand under the duffel strap, not on the girl, and they are out the east doors, and the hazards stop.
9. **Dani.** She has stopped ten feet away, where she was when the voice said *Kincaid.* She has heard six words and seen where a watch was set down and how carefully two people did not touch it at the same time. She saw that wrist bare on a Saturday a week ago and said nothing but *I don't have a drawer.* She told him on a Friday it had tenure.
   **She nods. Once.** Small. Not to him: he is looking at the doors. To the table, or to the watch, or to a column of figures that has finally footed. It is the nod of a person at a desk who has added it twice and got the same number.
   Then her face comes all the way back, and she covers the ten feet, and gets under his left arm, and says into his shirt, with what is left of her voice: **"One million *five.* For the kids, Carmel. We did that. I'm gonna sleep till Thursday."** She means every word. She puts two fingers in the pocket where the watch is, feels that it is there, and takes them out again.
   - On `daniTold9:'fight'`: he told her it was "safe." She has just learned where safe was. The nod is the same nod; there is a second, smaller movement after it, at the hinge of her jaw. `dani.trust` −3. She still comes and gets under his arm. She says the same line. **She does not put her fingers in the pocket.**
   - On `daniTold9:'facts'`: as canon; she already had the car. The nod is for the voice.
10. Mia, from waist height, tugging the left hand she still has: "Who was *that?*" "A girl from my accounting class." **Mia considers this. "She fixed your watch."** "…Yeah." "Okay." She has seven years of experience with people who say *okay,* and uses his.

**Choice `e9m6_mia` (minor).** Prompt: *"What happened to that one NOW?"*
| Option | Tag | fx | Result |
|---|---|---|---|
| "I hit somebody." | True | `wes.asks` +0; flag `mia:'true'` | "On purpose?" "Yes." "Did he say sorry?" "No." "Did *you?*" "…Not yet." She thinks. **"You should. You have to mean it though. They can tell."** She goes back to the stage with her eyes |
| "I hurt it being stupid." | True, smaller | flag `mia:'small'` | "Like a wall? My brother hit a wall." "Like a wall." "Walls don't say sorry." "No." "That's why it's stupid." |
| "A car door. Again." | The old story | `wes.want` −1; flag `mia:'door'` | She looks at him for a long time. She is seven and has been lied to by experts. **"That's the same thing you said last time."** She keeps hold of his hand anyway. That is worse |
`log`: "Hour thirty-six. $1,520,418.21. You left this in a car."
**fx:** flag `watchReturned`, `daniSawWatch`; `caroline.seen` +0 (thirty people heard a classmate return lost property); `dani.bond` held.
**Needle-drop.** **Silence until the number** (bible). After it: Journey again, because it is always Journey.
**Audit hooks.**
- **No touch. The watch goes table to hand. Building voice throughout; "Kincaid," "Whitlock"; not one private syllable.** A bystander hears a girl returning something a classmate left in her car.
- **Dani nods once and says nothing about it. No count aloud, no "three," no look that accuses, no Caroline's name.** Narration gives the nod and the arithmetic image and does not interpret further. She is loving and exhausted and proud in the next breath, and that is not a mask.
- **The line "You don't look at me like that" stays held. No breakup shadow.**
- The total is exact (§9) and is revealed by cards in silence; the mechanism is M, so keep it simple.
- Mia is seven: no sexual framing of any kind, nothing sentimental at her expense. Her illness is still unnamed.
- Wes cannot clap: say it once.
- He does not say "safe."
- On every road the watch ends the scene **in his pocket, not on his wrist.**

---

#### `tag_card` — "Come Look" (the cliff; the last choice)
**Location:** a McNutt double; then Briscoe 4 North, Lincoln and Naveen's room · **Time:** Sun Nov 15 · 11:50 AM to 12:15 PM · **POV:** ensemble, then wes · **Target:** 600
**Beats.**
1. **McNutt, 11:50.** Cole Mahler on his bed in yesterday's khakis, shoes on. The iPhone. To **GRANT:** *u up* Then: *i saw kincaid do it. to garrett. on the stairs. it was* The cursor. He adds: *for me* He looks at that for the length of time it takes a brother to drive to Oxford, Ohio. He deletes it letter by letter. He types: *hows the eye today.* He does not send that either. (On A the unsent line is: *he took the watch off and then he didnt.*)
2. **Briscoe, noon.** Wes has slept four hours with his shoes on. The watch is on the desk on a folded T-shirt; he still cannot do the buckle. A knock that is two knocks. Lincoln, in the hall, no necktie, the Nikon held in both hands like a full bowl. Naveen is "at the library," and has been since eight.
3. **"Wes. Brother. Come look."**
4. The room with the *Prison Break* poster and the rice cooker. Lincoln sits on the bed and turns the camera's screen toward him "the way you turn a plate toward a guest." **"In October I did not take a picture. I wanted this known. On Saturday I took thirty-one."** He thumbs the wheel.
   - *0412.* An open double door, a foyer, a staircase. A big man's back in a cased doorway at the top. His right hand is at his left wrist.
   - *0419.* Sharper. Four figures on the stairs. One in a quarter-zip has his hand closed on the back of a boy's neck, and the boy is bent double over a stair. **Every face is legible.**
   - *0424.* (B, C) Blur, and inside the blur a face coming apart from its own nose. (A: a man in a doorway with his hand out, palm down, like someone calming a horse.)
   - *0431.* The last one. A camel sleeve. **A girl's hand flat on the back of a boy's neck.** Around them, in perfect focus, nine people who have all turned to look at exactly that.
5. Lincoln, quietly: the wire did not come again on Friday. He has put a card on the bulletin board in the Union. **NIKON D90, LIKE NEW.** "The camera I must sell. The card I do not have to sell. But I do not know what the card is. In my country I would know. Here I am asking you."
6. **Choice `e9c9_card`.**

**Choice `e9c9_card` (major, hidden ◆).** Prompt: *Thirty-one frames. One of them is evidence against a man who had a boy by the neck. One of them is evidence against you. One of them is a hand.*
| Option | Tag | fx | Closing line |
|---|---|---|---|
| "Delete them. All of them. Now. While I watch." | Delete | flag `nikonCard:'none'`; `lot.odds` +0; `case.owen` −1; `wes.want` −1 | Lincoln does it, one at a time, because the camera makes you confirm each. At *0419* his thumb waits. "This one is the man's hand on the boy." "All of them." **"In my country, when you burn the photograph, the day still happened."** *0431* goes last. It takes him two tries |
| "Don't delete them. Don't show anyone. Get that card out of the camera and out of this room." | Keep it safe | flag `nikonCard:'safe'`; `lincoln.bond` +1; `case.owen` +1 | Lincoln ejects the card and holds it on his palm, a blue square the size of a postage stamp. He looks around the room. He lifts the lid of the rice cooker. **"No American has ever looked in here."** He has scored the line before he finishes it: *laugh.* |
| "…I can't look at that right now." | Not now | flag `nikonCard:'loose'` | "Okay." "Lincoln." "It is okay. I will keep it for you." He puts the lens cap on. **The card is still in the camera. The camera is still for sale.** Through the wall, somebody's television; a man is selling a truck |
`log`: "Sunday noon. Thirty-one frames."

`end` summary: *Seven days. A box. A video game at midnight. Problem nine-A. What did it smell like. Saturday, one o'clock, alone. The wrong one showed up. A wooden letter. Sixteen stairs. The watch was off. A hand. Two forty-one to three-oh-six. Eleven minutes. She wanted the hands. One million, five hundred twenty thousand, four hundred eighteen dollars and twenty-one cents. You left this in a car.*
End card: ***"You're going to walk me to my car."***
**Audit hooks.** Cole knows nothing new about 2008; his unsent text is about Saturday only. **Frame 0431 exists on every tier.** [SEALED] No frame shows the second-floor hall. Lincoln is not a pledge; he was on a public lawn. The agency essay and the visa are not mentioned. Naveen's absence is a clause. The end summary and card contain nothing sealed and no outcome the player did not see.

---

## 5. CARRY-FORWARD TABLE (what E10 and December read)

| Flag / stat | Values | Set in | Read by |
|---|---|---|---|
| `incident.tier` | **B (canon default)** / A / C | `stairs_*` | E10 every scene; S2E1; Okafor statement; Offer terms |
| `struck`, `strickHurt` | false / nose / jaw | `stairs_*` | E10 (Strickland's face at the Offer); police-report leverage |
| `handHurt` | none / cut / fracture | `stairs_*` | E10 (Student Health Mon Nov 16; he cannot buckle the watch until it heals) |
| `firstTouch` | true on all tiers | `stairs_*` | Era ledger: **the one crisis touch is spent.** No second one in E10 |
| `caroline.seen` | 1 | `stairs_*`, `cut_seen` | January recruitment (S2); Whitney's pad; Bernie |
| `causeway` | **answer** / dont | `causeway` | E10 parking lot ("Ask me after" is now a callback to a question he already stopped once); `wes.want` |
| `watchGiven` | asked / tried / kept | `causeway` | texture only |
| `watchInSaab` → `watchReturned`, `daniSawWatch` | set | `causeway`, `reveal` | December: Dani's filing three of three |
| `daniTold9` | **all** / facts / fight (+`daniLiedTo`) | `dawn_hands` | S2E1 breakup text; on `fight`, the dated lie (Nov 14) |
| `nine` (+`nineEllen`) | no / blank | `midnight` | the Offer's "answered no" term; Colin mails forms Fri Nov 20; Tier A's email draft |
| `vets` | tell / stay / go | `vets_wed` | E10 (what Caroline knows about the grandfather; Colin texture) |
| `coleCover` | lie / warn / none | `wells_five` | E10 Cole's phone call |
| `cole.thaw` | 1 → 4 (B) / 6 (A) / 3 (C), plus scene deltas | `stairs_*` | E10: at ≥4 he calls Grant; at <4 Grant calls him |
| `sullyRoad`, `teoKnows`, `sullyHurt` | now / teo / wait | `brick_thu`–`den` | Hannah, Student Health; Teo's standing as the man who was asked |
| `den`, `denHit` | talk / took / hit | `den` | tier arithmetic; Dane Loomis as a second complainant on `hit` |
| `draft`, `isaiahYes` | stood / said / asked; true | `letters`, `iudm_open` | Thanksgiving in Carmel: **Dani and Isaiah both** (pickup Thu Nov 26, morning, Reggie's) |
| `nora9` | truth / careful / call | `hour_twenty` | E10 Thanksgiving table; Nora's "huh" |
| `mia` | true / small / door | `reveal` | texture; `wes.want` |
| `nikonCard` | none / safe / loose | `tag_card` | **E10's evidence state.** safe: a second lever against the Offer. loose: the camera sells with the card in it. none: nothing, and Lincoln knows what was burned |
| `jrdAsked`, `colinKnowsJRD`, `jrdHeld`, `jrdWhy` | per `vets_wed` | `vets_wed` | E10 (Colin's reaction to the Halloran suite) |
| `wes.temper` / `temperFloor` | end of E9: temper 3, floor **2** (B) / 2, 1 (A) / 4, 3 (C) | end | E10 cold open |
| `wes.exposure` | 10 (capped) on B and C; 10 on A | `stairs_*` | E10: there is no version in which he is not known |
| `strickland.grudge` | 10 | `stairs_*` | the Offer |
| `reid.radar` | 4 (B) / 3 (A) / 5 (C) | `cut_after` | E10 stage 2→3: "ur buddy kincaid" becomes "why were you there" |
| `nora.trust`, `dani.trust`, `lot.odds`, `lambda.standing` | per §1.1 and scene tables | several | E10 thresholds |
| Tack's question | open, twice asked | `hour_twenty` | E10: Wes owes him Brick, or a reason |
| Ask-Owen | Owen returns Mon Nov 16 | `hour_twenty` | E10 scene one |
| Okafor statement | due Mon Nov 23 | `cut_okafor` | E10; Dani wrote hers Thursday and has not rewritten it |

## 6. WORD TARGETS

On-path scenes (30): **29,050**. Off-path tier scenes (`stairs_a` 1,700; `stairs_c` 2,600) are written in full and do not count toward the path. Per-scene targets are in each scene header; they are floors for TIER-1 scenes and ceilings for cutaways. If the episode runs long, cut from `iudm_open` and `hour_twenty`, never from `stairs_b`, `causeway`, `dawn_hands` or `dani_thu`.

| Act | Scenes | Words |
|---|---|---|
| One (Mon–Wed) | cold_open, chapter_ten, midnight, cut_okafor, wells_five, vets_wed | 6,500 |
| Two (Wed–Thu) | letters, cut_juice, brick_thu, cut_card, dani_thu | 4,200 |
| Three (Fri–Sat 1:25 AM) | iudm_open, cut_bench, cut_kit, hour_five, jordan, den, cut_foot, stairs_b | 7,850 |
| Four (Sat–Sun) | causeway, cut_cuff, dawn_hands, cut_after, cut_seen, hour_twenty, cut_money, party_usa, cut_babcia, reveal, tag_card | 10,500 |

## 7. ERA AND PHONE NOTES

- **Phones as carried:** Wes, an LG flip (T9; no pictures worth the name); Caroline, a BlackBerry Curve; Reid, a BlackBerry; Cole, an iPhone 3G (the only one in the pledge class); Kasia, a replacement Sidekick with nothing old on it; Bitsy, a pink BlackBerry; Dani, a Samsung slider with a cracked corner. Nobody has a group chat. Nobody films the staircase: in November 2009 a phone video is a 15-second smear, and the one camera in range is a Nikon on a lawn.
- **Texts** are lowercase for Nora, Teddy, Reid; punctuated for Caroline and the Corrections Desk; all caps never, except Teddy's score.
- **The Nikon D90** writes to an SD card; the screen reviews one frame at a time and makes you confirm each delete.
- **Jordan Ave Confidential** is a blog with a hit counter, not a feed. News moves by BlackBerry and by bathroom line.
- **Modern Warfare 2** midnight launch, Mon Nov 9 into Tue Nov 10: a line outside a game shop that the page does not name; Xbox 360 on the Lambda Nu chapter-room television.
- **No:** Instagram, Snapchat, Venmo, Uber, "ghosting," "toxic," "red flag," "gaslighting," streaming playlists. Music is a tape deck, an iPod on a dock, and a gym PA.
- **Money:** forty dollars is real money to Bernie; a declined card is a paper slip and a look.
- **Hospital and police:** a hospital reports an assault injury; an officer takes a statement on paper. No one is named and no procedure is shown past a notebook.

## 8. NEEDLE-DROPS (all released on or before the scene date)

| Scene | Song | Released | Use |
|---|---|---|---|
| `cold_open` | Wilco, unidentifiable, under the floorboards | — | then the gavel |
| `midnight` | Kid Cudi, "Day 'n' Nite" | 2008 | Juice's laptop, low |
| `vets_wed` | Taps, live, at a distance | — | nothing else |
| `letters` | Dropkick Murphys, "I'm Shipping Up to Boston" | 2005 | Sully's Razr speaker, tinny |
| `iudm_open` | The Black Eyed Peas, "I Gotta Feeling"; Journey, "Don't Stop Believin'"; Taylor Swift, "You Belong with Me" | 2009; 1981; 2009 | the doors; the room; the line dance |
| `cut_kit` | Sade, "No Ordinary Love" | 1992 | a room that is not his |
| `hour_five` | Owl City, "Fireflies" | 2009 | the whole gym, badly |
| `jordan` | Jay-Z and Alicia Keys, "Empire State of Mind" | Oct 2009 | a passing car |
| `den` | Kenny Chesney, "Out Last Night" | 2009 | the Den stereo, too loud |
| `stairs_*` | none | — | the bass stops |
| `causeway` | Fleetwood Mac, "Dreams" | 1977 | four bars of a tape, turned off |
| `hour_twenty` | Jay Sean, "Down" | 2009 | the gym, relentlessly |
| `party_usa` | Miley Cyrus, "Party in the U.S.A." | Aug 2009 | three in the morning |
| `cut_babcia` | Lady Gaga, "Bad Romance" | Oct 26, 2009 | the dance she finishes |
| `reveal` | silence, then Journey | — | the number |
Cut from the bible: "Mr. Brightside" over an empty Saab. Titles only on the page; never a lyric.

## 9. REAL-WORLD CALENDAR (confidence: H high, M medium, L low)

| Date | Fact | Conf. | Use |
|---|---|---|---|
| Mon Nov 9, 2009 | 20th anniversary of the fall of the Berlin Wall | H | Corrections Desk, 11:57 PM |
| Tue Nov 10 | *Call of Duty: Modern Warfare 2* released; midnight launches | H | `midnight` |
| Wed Nov 11 | Veterans Day (a Wednesday; classes in session) | H | `vets_wed` |
| Fri Nov 13 | Indiana 83, Howard 60, Assembly Hall, 8 PM, 17,383 | H | a television in a lobby; one line |
| Fri Nov 13, 8 PM – Sun Nov 15, 8 AM | IU Dance Marathon, 19th annual, 36 hours | H | Acts Three and Four |
| Sun Nov 15 | IUDM total **$1,520,418.21** | H | `reveal` |
| Sat Nov 14 | Penn State 31, Indiana 20: IU 10-0 after one, 10-10 at half, a third-quarter interception return for 17-10 | H | `hour_twenty` |
| Sat Nov 14 | kickoff about noon Eastern | M | Teddy's text times |
| — | IUDM venue the HPER gym | M | named once as "the HPER"; do not describe architecture beyond a gym, a balcony, a lobby |
| — | IUDM 2009 theme wording | M | **not quoted** |
| — | no-sitting rule, line dance, morale captains, Riley families on stage, total revealed on cards | M | traditions of the event generally; keep simple |
| Mon Nov 23 | Okafor statement due | invented | E10 |
| Thu Nov 26 | Thanksgiving | H | Carmel |
**Avoid (unverified):** the name or location of any game shop; where IU held a Veterans Day ceremony; a dancer fundraising minimum in dollars (Bernie is "forty dollars out," never "of" a stated figure); the first snow; any weather beyond cold; a named hospital employee or officer; the Fort Hood memorial. **No real person is named anywhere in the episode;** no real player, coach, morale captain or Riley family.

## 10. PLANTS [SEALED: ROOM ONLY]

| # | Plant | Where | Budget spent | Rule |
|---|---|---|---|---|
| **#20** | a yellowed clipping taped inside the Moleskine's back cover | `causeway` beat 12 | **four frames; unreadable** | no headline, year or name; he does not ask; never mentioned again in E9 |
| **#2 (surface)** | she does not go upstairs in that house, and went | `cut_foot`, `stairs_*`, `causeway` beat 9 | one observation, one "Noted" | **no reason is given by anyone.** `cut_foot` shows a foot stopping on a stair and starting again, and nothing else |
| the Library | never named | — | 0 | the word does not appear in E9 |
| "M. Aldrich '84" | Bitsy's sheet | `cut_seen` | one line | the only Whitlock relation on any page |
| the wrong card | `cut_card`, `cut_money` | two | a declined slip; no cause, no parent on the phone |
| "huh" | Bernie → Caroline → Nora | `cut_money`, `hour_twenty` | two | untraced on the page; E10 pays it |
| the only bench in the room | `cut_after` | one clause | unexplained (`benchTip`) |
| Caroline is not afraid | `causeway` beat 9 | "Received." | **she does not explain why** (#7) |
| the wound watch | `reveal` | "Somebody has wound it." | nobody says who |
Writers who are not on a TIER-1 group do not get this section. **Caroline never says "Wes" in E9.** The first is E10.

## 11. AUDIT CHECKLIST

- [ ] Canon road is **Tier B, one blow.** Tiers A and C are reachable only through `e9c4_sully` and `e9c5_den`; nothing hedges an earlier episode's unmade choice.
- [ ] Tier arithmetic in §1.1 matches the `stat` effects in `brick_thu`, `den` and `stairs_*` to the unit.
- [ ] **Violence:** every blow has a sound, a body and a consequence on the page; no slow motion, no wit, no cheering. Wes's disgust and fear are his own, aloud, in `causeway` and `dawn_hands`. The six tells appear in order.
- [ ] **One touch.** Her hand on the back of his neck, on the stairs, both freeze. Search the draft for any other contact between them: seatbelt, napkin, rail, watch, table. There is none.
- [ ] **The causeway is words.** He stops the question on both live options.
- [ ] The touch **costs her**: `cut_seen` exists and has a dated entry.
- [ ] Dani: knows the 3 a.m. call; is told that day; nods once at the watch; **says nothing she has counted.** No breakup language. Heat 4 in `dani_thu` with roles turned; sex withheld after the stairs on B and C.
- [ ] Carmel: Dani **and** Isaiah, both honored, pickup Thursday.
- [ ] Privacy canon: Caroline is never on Lambda Nu property; "Kincaid" / "Whitlock" in public; the building voice in `stairs_*` and `reveal`.
- [ ] Reid and Kit: `cut_kit` only, 400 words, no interiority beyond the scene; Reid is absent from the staircase and learns it in an ER.
- [ ] Wes is not unfaithful in any act; Caroline is not either.
- [ ] No "sorry" from Caroline. No "Wes" from Caroline. No "safe" from Wes in `reveal`.
- [ ] Sealed: §10 budgets exactly; no Library; no second Whitlock.
- [ ] Minors (Mia, 7; Nora, 16; Teddy): nothing sexual in their scenes, no sentiment at their expense.
- [ ] Real world: only §9's H facts stated as fact; no real person named; songs by title only and released by the scene date.
- [ ] Era: no phone, word or app after November 2009.
- [ ] Every choice writes a flag in §5; locked options show a hint and write nothing.
- [ ] No `noUndo`: the staircase can be undone one step like anything else.
- [ ] Each Wes and Caroline scene has one laugh. Each scene ends on an image or a line, not a summary.

## 12. RUNWAY: E9 → E10 → DECEMBER

- **E10 "The Offer" (Mon Nov 16 – Sun Nov 29).** Opens Monday at Student Health with a hand, and Owen back on campus. Strickland, with a face, makes the Offer: the police report stays unsigned if Wes stays quiet about a staircase, a sign-in sheet and a year. The Nikon card (`nikonCard`) is the counter-lever or its absence. Colin mails forms Friday the 20th. Okafor's statements are due Monday the 23rd. Tack is owed an answer. Reid moves from pride to a question. Thanksgiving in Carmel, Thursday the 26th, with Dani and Isaiah at Ellen's table and Nora watching a hand. Caroline says "Wes" once.
- **What Dani carries out of E9:** a bare wrist on a Saturday; a phone call at three in the morning that she was told about; a watch set down on a folding table. Three, added twice. On `daniTold9:'all'` she also carries *Because I'd have answered it,* which he gave her himself. She says none of it. She goes to Carmel. She is happy there, and it is real.
- **December (S2E1).** It is hers to end, and it will not be about a fight. The line she has held since October is still held.
- **What Caroline carries:** a line in a column; a cuff; a debt of forty dollars a month she is being paid against her will; a word she kept; a question she was not allowed to ask and knows the answer to.
- **What Wes carries:** a floor one notch higher than it was. A watch in his pocket.

*End of S1E09 beat sheet. SEALED.*
