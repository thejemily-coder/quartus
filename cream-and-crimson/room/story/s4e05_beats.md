# S4E05 "Easter" — BEAT SHEET [SEALED]

**Bible E5 "Easter" (public title and sealed working title agree). Mon Mar 29 – Sun Apr 4, 2010. The make-up, the lie, the good week, Easter in Franklin. About 31k words read on one path.**
- The episode opens at 2:40 PM Monday at Kelsey's door in Teter, with the letter in her hand: "Once."
- It closes late Easter Sunday with one more call and one word from Caroline: "Good."
- END OF EPISODE FIVE. Next: "Friends." (public row 6, `season4_shape_PUBLIC.md`).

**Title check (reported).** `season4_shape_PUBLIC.md` row 5 reads "Easter", Mar 29–Apr 4 ("Teter, the Commons, Carmel, Franklin, a pew"; one-liner "One conversation on a floor, two televisions, and a ham."). S4E04's end card (`game/episodes/s4e04.js`) reads "END OF EPISODE FOUR. Next: “Easter.”" The bible §7 heading reads E5 "Easter". **No disagreement.**

**Task-text discrepancies (reported; this sheet follows the files):**
- The task names "save_after_s4e05.md" and "S4E05 AIRED; S4E05 ROUND". The real files are **`save_after_s4e04.md`** and DECISIONS **"S4E04 AIRED; S4E05 ROUND"**.
- The task says Reid's lines "Care feels just terrible" and "she'll be more careful" were "used in S4E05". **They were used (the first) and held (the second) in S4E04.** Neither is spoken in E5.
- The task says "he answers the letter's questions straight". The letter was redesigned (user, S4E04) into a box score of Kelsey's wins with **no questions in it**. This sheet re-reads the beat: **she hears him out on the letter's terms (the record), then he answers HER month's questions** (the four-question sheet he still carries, plus "Her or me") **straight and in order**. Frequency is answered as already told: "Most nights. Since before Christmas."
- The task (and bible) say "Facebook status back to 'in a relationship'". **On canon the status never changed** (`s4e4Status:'leave'`; a linked relationship status shows the same on both profiles, and his still reads *In a relationship with Kelsey Arnett*). The beat is re-thought as **Kelsey's April Fools' wall post** (m6). No status edit happens on the page.
- The bible/outline has "Kenzie's drawing of 'Wes and Aunt Kelsey'". **Kenzie is a baby on the page** (S3E06-E08). **The drawing is Brody's (4)**, with the title in Amber's handwriting because Brody dictated it.
- The bible's "Tyler: 'You're invited, dummy'". **The page (s3e10) has Tyler: "You're invited, dumbass."** It is not repeated; it pays as one word at the door (§4.5).
- The bible's E5 "terms" (laughing pact), "11:30 truce's hour" and "take it in the yard, ten minutes" are **SUPERSEDED** by DECISIONS Q3, Q4 and Q8.

**STANDING RULE.** This sheet is written for the PLAYER'S CANON PATH only (`save_after_s4e04.md`).
- No scene hedges for a choice the player did not make in S1-S4E04. There is no either-or narration (STYLE RULE).
- **Every choice made inside this episode is written in full on every road.** The canon expectation is in **bold**.
- **The user's E5 staging (DECISIONS "S4E04 AIRED; S4E05 ROUND", Q1-Q8, plus THE MAKE-UP TALK: THE LIE, EASTER DURING THE SECOND STINT, BREAKUP 1 SHORTER, SERIES DIRECTION: WHY CAROLINE IS DEEPLY INTO WES — HE CARES) wins over bible §7 E5 wherever they differ.** §1 lists the differences.

**What the player did in S4E04, as it touches E5 (the save; SERIES_CANON §1's canon-expectation values are superseded where they differ):**
- **c1 GO; c2 BOTH** ("I'm not going to stop being her friend. I love you. Both of those are true."). Kelsey heard "both" on her own steps.
- **c3 PLEASE; c4 YOURS:** *Okay. Leaving you alone. Not going anywhere. When you want all of it, it's yours.* **"All of it" is the promise the lie betrays.** Kelsey has this text; she can quote "all of it".
- **c5 LEAN** ("As friends do, Sully."). The runner lives in the house.
- **c6 TELL; c7 SAY ("Caroline. You're glad."); c8 BOTH** ("Unbelievable." and the laugh). `reliefAdmitted`.
- **m5 "Let me walk you."** → "No. You'll sit. That is part of the advice." → *In.* 11:52 PM.
- **m6 LEAVE** (Facebook unchanged). **m13 "44. Proud of you."** → *dont make it weird.* **m7 phone down.**
- **c9 take; m8 just walk** (Dani said "River walk, Carmel. Very serious creek." anyway). **c10 LAUGH** with Reid ("*There* he is."); **m9 "Sure."** ("That's my guy.").
- **c11 RECORD; c12 NOD** (Shayna nodded back); **m10 "Okay."** (no reply).
- **m11 Hannah TELL:** "She broke up with me. I'm trying." → *ok. monday anyway.* **Hannah knows the breakup; she does not know about the hearing.**
- **c13 SAID:** "I did what you said." / "Then you did it correctly." **Caroline does NOT know about Monday's hearing.** E5 keeps it that way until Reid's text Tuesday (see `under_the_clock`).
- **m12 "Received."** The sweatshirt is NOT returned.

---

## §0 HEADER

```js
CC.registerEpisode({
  id: 's4e05', season: 4, number: 5,
  title: 'Easter',
  subtitle: 'March 29 – April 4, 2010',
  airDate: '2010-03-29',
  era: { phone: 'iphone3gs', social: 'fb2009',
         phones: { caroline:'blackberry', reid:'iphone3gs', kelsey:'razr', bree:'razr', lindsay:'razr',
                   shayna:'razr', teo:'razr', sully:'razr', hannah:'razr', jordyn:'razr', tori:'razr',
                   nora:'razr', ellen:'razr', pam:'razr' } },
  previously: [
    '“So it’s her or me, Wes.” “I’m not going to stop being her friend. I love you. Both of those are true.”',
    '“Please leave me alone.” He stopped.',
    '“Okay. Leaving you alone. Not going anywhere. When you want all of it, it’s yours.”',
    '10:58 PM, a porch glider. “Caroline. You’re glad.” “I am glad it is not her.”',
    '“You’re a jackass, Carmel, and you deserve this, but breakups still suck, and you’re my jackass.”',
    'A letter at the Teter desk. OVERALL RECORD SINCE JANUARY.',
    '“tomorrow. after my 1:00. i’ll hear you out.”'
  ],
  castIntro: ['wes','kelsey','caroline','lindsay','reid','pam','rick','mamawjean','travis','tyler','jim','ellen','denny'],
  start: 'cold_open'
});
```
(Writers/assembler: use the cast ids already registered in s4e01-s4e04 headers for the Arnetts and Kincaids; do not invent new ids for existing people.)

**Previously:** seven lines, all public on-screen S4E04 moments of the canon save (c2 BOTH, c3 stop, c4 YOURS, c7 SAY, Dani's coffee, c11 RECORD, Kelsey's 4:48 text). Nothing sealed, no drunk call, no *3/18.*, no call count.

**Cast bios** (canon save; spoiler-free; no hedging):
- **Kelsey:** "Alpha Delta Tau. Franklin. Volleyball, room nine, a shoebox called STUBS. She said she would hear him out. Once."
- **Caroline:** "Kappa Rho. The desk keeps a chair on a porch, a sweatshirt in a drawer, and Easter in Lake Forest."
- **Lindsay:** "Kelsey's sister. Basically retired. She told Kelsey to hear him once, and gave her one question to ask."
- **Reid:** "Zeta Chi. Caroline's boyfriend. He said she'd come around. He likes being right."
- **Pam:** "Runs the school office in Franklin, and also the school. Has a word for things that are not finished: *mostly.*"
- **Rick:** "Arnett & Sons Heating & Air. Says about four things a day. Butler man."
- **Mamaw Jean:** "Kelsey's grandmother. Checks the backs of shirts. Reads lips. Has your birthday on the church calendar in pen."
- **Travis:** "The oldest. Throws a slider he tips with his glove. Said 'Easter.' and shook on it."
- **Tyler:** "Linebacker. Nine words an afternoon. Already said you were invited."
- **Jim:** "Orthopedic surgeon. 'Hm.' Reads his mail at the garage bench."
- **Ellen:** "Carmel High English. Green pen. Moved Easter to Saturday so everybody could have it."
- **Denny:** "Jim's younger brother. Fixes outboards at Lake Monroe. Said he'd think on Easter. That wasn't a no."

### §0.1 Meter caps and stat envelope (the engine does not clamp; every fx below carries its clamp)

S4 caps: romance 30; all other 0-N meters 25 (`lindsay.vouch` 5); `wes.want` −20..+20; `wes.belief` −5..+5 (does not move in E5; stays 2); `reid.radar` stage cap 9, at 7 (+0: he is falsely rewarded).

| Meter | In | Movement this episode | Out (canon) | Cap |
|---|---|---|---|---|
| kelsey.bond | 25 | +1 `the_loft` (fixed); +1 `i_65` (fixed) | **27** | 30 |
| kelsey.trust | 12 | +2 `the_floor` (fixed, at "It works"); +1 ★c1 WHOLE (PARTIAL +0); +1 ★c3 YES (NOT YET +0) | **16** | 30 |
| kelsey.family | 14 | +1 `two_televisions` (fixed: the arrival and the game); +1 `the_ham` (fixed: Pam's towel) | **16** | 25 |
| kelsey.ledger (hidden) | 21 | **+0** (the lie works; nothing is filed) | **21** | 25 |
| lindsay.vouch (hidden) | 4 | +1 `smith_avenue_tuesday` (fixed: she hears the lie and banks it) | **5** (cap; spent) | 5 |
| caroline.bond | 21 | +1 `two_oh_seven` (fixed: the longest exchange) | **22** | 30 |
| caroline.trust | 21 | +0 | **21** | 30 |
| caroline.tension | 20 | +1 `the_cares_call` (fixed: the flash) | **21** | 30 |
| caroline.jealous | 12 | +1 `oven_mitts` (fixed: the duet) | **13** | 25 |
| wes.want | 16 | **−2 `the_floor` (fixed: the lie)** | **14** | ±20 |
| pastIt / cameBack (hidden) | 6 / 7 | **+0 / +0. `pastIt` FROZEN forever** (`knowsNotPast`) | **6 / 7** | open |
| calls.count | 63 | **+6, deliberately incremented:** #64 `the_cares_call` (Tue night); #65 (Wed night) and #66 (Thu night) incremented in `undefeated` (Wed's recalled in its prelude; Thu's at its close); #67 (Fri night) in `glider_friday` close; #68 `the_yard` (Sat); #69 `tag` (Sun). **Monday has no call** (he is in the loft). Texts never count. | **69** | counter |
| sully.bond / teo.bond | 18 / 13 | +0 / +0 | 18 / 13 | 25 |
| dani.* | 9/18/11 | +0 (Dani is not on the page in E5) | same | 25 |
| reid.radar | 7 | +0 | **7** | 9 |
| hannah.* / strickland.grudge / whitney.interest | 15/15, 18, 9 | +0 | same | — |

**Clamp templates (every fx):**
```js
s['kelsey.bond']    = Math.min(30, (s['kelsey.bond']||0) + 1);
s['kelsey.trust']   = Math.min(30, (s['kelsey.trust']||0) + 2);   // c1/c3: +1, same template
s['kelsey.family']  = Math.min(25, (s['kelsey.family']||0) + 1);
s['lindsay.vouch']  = Math.min(5,  (s['lindsay.vouch']||0) + 1);
s['caroline.bond']  = Math.min(30, (s['caroline.bond']||0) + 1);
s['caroline.tension'] = Math.min(30, (s['caroline.tension']||0) + 1);
s['caroline.jealous'] = Math.min(25, (s['caroline.jealous']||0) + 1);
s['wes.want']       = Math.max(-20, Math.min(20, (s['wes.want']||0) - 2));
s['calls.count']    = (s['calls.count']||0) + 1;   // once per call, six times in E5
```

**Touch ledger (S4):** in at **6**. E5 adds **none** (no touch between Wes and Caroline; the Monday coffee and the glider are hands-off). Hugs stay **3**.
**Caroline "Wes" count:** in at 4. E5 +2: `the_cares_call` (when she pushes: "Wes."), `two_oh_seven` (*Go to sleep, Wes.*). **S4 total 6.** Everywhere else she says "Kincaid".
**Wes "Caroline" to her:** in at 1. E5 +1: `the_cares_call` ("It's not the same thing, Caroline."). **S4 total 2.**

---

## §1 HOW THE SAVE AND THE USER BEND THE BIBLE

| Bible §7 E5 | This sheet | Why |
|---|---|---|
| "He answers the letter's questions straight" | He hears her out on the letter's terms (she reads its last line back to him), then pulls the **four-question sheet** from his back pocket (SERIES_CANON §1B: still folded there) and answers **her** questions in order, plus "Her or me" | Letter redesigned (user, S4E04) |
| The lie, Kelsey's own question | **Lindsay's question, asked through Kelsey: "why not her?"** The lie answers both | DECISIONS Q1/Q2 |
| The terms (laughing pact) | **No terms at all.** "I don't want rules. I want to trust you." | Q3 |
| 11:30 "truce's hour" every night; tag at 11:30 | **Nothing changes.** Most nights, late, no hour; tag is a late call like the others | Q4 |
| Reid texts *told u. wrong idea. all good* | Kept (Tue 11:04 AM, to Caroline). **Plus** in person to Wes, Wed Mar 31 on Jordan (the last day of March; the burgers he promised for March): **only** "Told you she'd come around." | Q5; writers' pick |
| — | **The "Wes cares" seed call** (Tue night, #64) | Q6; SERIES DIRECTION |
| Wed dinner, both smile | **An overly polite duet: a knife fight in oven mitts** | Q7 |
| Sat call: take it in the yard / VM | **The secrecy ask** (wording-only major); no time found; **the long text exchange** after both houses sleep | Q8 |
| "Kenzie's drawing" | **Brody's drawing** | Kenzie is a baby |
| Facebook status back | **Kelsey's April Fools' wall post** (status never changed) | `s4e4Status:'leave'` |
| Drive to Franklin: Bree's Civic / Accord | Cut. He drives the Accord from Carmel (Kelsey went home Friday with Lindsay). **Major 7 becomes Ellen in the driveway** ("Pam said you two had a fight.") | Logistics of the split weekend (§0.17) |
| Tue: Wells (daily sighting) | Tue: the standing Commons lunch (Tue/Thu fixture); Wells mentioned, not staged | Word budget; the lunch is the fixture |
| "Wes and Aunt Kelsey" | kept as the drawing's title | — |
| Mamaw Jean "That Hayward boy needs a sandwich." | kept, verbatim | bible |
| Plant: Jim's statement | kept: "It reads fine. That's what bothers me." ASK → "land" once | §6.2 |

---

## §2 BRANCH MAP

Linear spine; no scene is skipped on any road. Forks are inline (option.blocks) or short `if` blocks on this episode's flags.
- `cold_open` → `twelve_fifteen` (flashback card "Two hours earlier"; **m2 SKIP** plays the same scene with Wes alone at the Commons window and no Caroline; written in full) → `the_floor` (c1, c2, c3 inline; the lie on every road) → `the_loft` (c4 fork: LEAD / FOLLOW, two written versions of the same night) → `under_the_clock` → `smith_avenue_tuesday` [ext] → `the_cares_call` → `last_of_march` → `oven_mitts` → `undefeated` → `glider_friday` → `carmel_saturday` (c5, c6, c7) → `two_televisions` (c8, m10, m11) → `the_yard` (c9) → `the_den` → `two_oh_seven` (m13) → `the_pew` (c10, m12) → `the_ham` (c11, c12) → `i_65` (c13) → `tag`.
- **Carry-forward keys used in E5:** `s4e4c4:'yours'` (Kelsey quotes "all of it"), `s4e4c13:'said'` (Caroline doesn't know Monday), `s4e4m11:'tell'` (Hannah knows), `s4e4c10:'laugh'` (Reid's "There he is" is his last word to Wes), `s4e4m9:'sure'` (burgers), `s4e4m13:'proud'` (Sully), `lnSweatshirt` (not returned), `tylerEaster:'invited'`, `pewHymn:'sang'`, `kilroysDance`.

---

## §3 CHOICE INDEX

Choice ids use `s4e5cN_slug` (majors) and `s4e5mN_slug` (minors). **The `s4e5` prefix is unused anywhere in `game/` or `room/`** (grepped). Each choice's flag is its camelCase slug (`s4e5Dani`, `s4e5Lie`, …). New non-choice flags are listed in §5.1; none collides with any earlier flag (grepped `game/episodes`, `save_after_s4e04.md`, SERIES_CANON; `knowsNotPast`, `knuckleWhole`, `easterSplit` were reserved by the bible §5.4 and are first set here).

### Majors (13)

| # | id | Scene | Options (canon **bold**) | Consequence |
|---|---|---|---|---|
| 1 | ★ `s4e5c1_dani` | the_floor | **WHOLE: "Dani ended it because she thought I was in love with Caroline. She said it on the dock. I didn't tell you because I didn't want it to happen again."** / PARTIAL: "Dani thought I wasn't over somebody. That's why. I didn't want it to happen again." | WHOLE: Kelsey: "...She *said* that. To your face." Kt +1. PARTIAL: Kelsey fills the name in herself ("Somebody." "...Caroline.") and he says "Yes."; Kt +0. **Both roads lead to Lindsay's question.** `s4e5Dani` |
| 2 | `s4e5c2_lie` | the_floor | **PLAIN: "If I'd wanted to be with Caroline like that, I would be. I wouldn't be with you. I'm with you. I love you. I've meant it every time."** / LIGHT: "Kels. If I wanted to be with Caroline, I'd be with Caroline. I'm on your floor. I love you." / HEAVY: "Because I don't want to be. If I did, I would be, and I'm not. I'm here. I love you, and I've meant it every time I said it." | **A choice that is not a fork (user beat; register only). Every option is THE LIE, every option adds the true thing (he loves her).** On all roads: it works; Kt +2 (fixed); Want −2 (fixed); `knowsNotPast:true`; the torment paragraph (§4 the_floor) plays once; the porch-hug correction plays once. `s4e5Lie` |
| 3 | ★ `s4e5c3_nov14` | the_floor | **YES: the Den, the stairs, Strickland with Cole by the neck, one punch, the tooth; "That's the knuckle."** / NOT YET: "There's one more thing, from November. Some of it isn't mine to tell. The part that's mine, I'll tell you. Not today." | YES: `knuckleWhole:true`; Kt +1; she takes his right hand and looks at the fifth knuckle; **he does not say who drove him away or who held the watch** (omission; narration names it once, plainly). NOT YET: Kt +0; "Okay. Not today." She writes nothing down; she remembers. `s4e5Nov14` |
| 4 | `s4e5c4_night` | the_loft | LEAD (he takes the ladder first; he sets the pace) / **FOLLOW (she does; "Stay there. I'm deciding.")** | Two fully written versions of the make-up night, heat 5, same beats (§4). Kb +1 fixed on both. `s4e5Night` |
| 5 | ★ `s4e5c5_denny` | carmel_saturday | **KELSEY: he tells Denny about Kelsey (Franklin, furnaces, the fight, tonight's game)** / A FRIEND: he talks about "a friend" instead, without a name | KELSEY: Denny: "Fight about what?" / "A friend." / "...Huh." (that is all). FRIEND: Denny listens to the whole thing, then looks at the whiteboard where Ellen has written *SAT — EASTER (OURS)* and, under it, *SUN — FRANKLIN (W.)*: "Who's in Franklin?" "Kelsey." "Huh." Neither road explains anything. `s4e5Denny` |
| 6 | ★ `s4e5c6_statement` | carmel_saturday | **ASK: "What is it?"** / LET IT GO | Both: Jim at the bench, the WHITLOCK, PRUITT & CO. envelope opened, the written statement he asked for: **"It reads fine. That's what bothers me."** ASK: "It's a fund. It holds land, mostly. It's very well written." (**"land" said once; the sealed plant; never explained.**) LET: Jim folds it in thirds and puts it under the coffee can. `s4e5Statement` |
| 7 | `s4e5c7_ellen` | carmel_saturday | **TRUE: "We did. It was mostly my fault. We're okay."** / SHORT: "We're good, Mom." | Ellen at the Accord window, the Easter lily on the passenger seat (hers, for Pam): **"Pam said you two had a fight."** (Pam and Ellen talk on the phone; this is how Wes learns the family knows "a big fight"). TRUE: "Mostly." Ellen's eyebrow; "Then be good." (her word; never "be careful"). SHORT: "Hm." (Ellen borrows Jim's "Hm" better) and "Be good." `s4e5Ellen` |
| 8 | `s4e5c8_butler` | two_televisions | **FOR: Butler** / AGAINST: "I'm a Big Ten guy." | FOR: Rick: "Good." (one word, a hand on the back of the couch). AGAINST: Rick, very level: "In my house." The room laughs; Wes switches by the under-eight timeout and Rick says "Good." anyway. No stat; `s4e5Butler` |
| 9 | `s4e5c9_ask` | the_yard | **PLAIN: "Is there a time this weekend that works for both of us? Where nobody notices."** / DESK: "Does the desk have an opening this weekend? Off the record." / BROKEN: "Can we find a time that's just— Without anybody noticing." | **The secrecy ask (Q8). A choice that is not a fork: all three are the ask, the first time he arranges secrecy around her.** On all roads: a two-second pause; she does not remark on it: "...Let us look." They lay out both weekends; no window exists; **she:** "Then when the houses are asleep." **He:** "I'll text you." `s4e5Ask`, `secrecyAsk:true` |
| 10 | `s4e5c10_hymn` | the_pew | **SING** / MOUTH IT | SING: Mamaw Jean, without looking: "There he is." (her own; new). Rick does not sing; Pam's eyes close. MOUTH: Mamaw reads lips; low: "You're not saying anything, honey. I can see." He sings the last verse. `s4e5Hymn` |
| 11 | `s4e5c11_towel` | the_ham | **THANKS: "Thank you, ma'am."** / MOSTLY: "It was mostly my fault." / QUIET: he dries the plate and nods | Pam hands him the dish towel (not Cody's drying lesson; Pam's sink). **"Whatever it was, I'm glad."** (on all roads). THANKS: "Don't thank me. Dry." MOSTLY: Pam, with her whole face: "*Mostly.*" (she owns that word; she lets him borrow it once). QUIET: she bumps his arm with her elbow. Kf +1 fixed. `s4e5Towel` |
| 12 | `s4e5c12_mamaw` | the_ham | **ANSWER: "To be good to her, ma'am."** / JOKE: "To finish this ham." | Mamaw Jean: "What are your intentions, honey?" ANSWER: "Good. Eat." JOKE: "Then finish it." **On both roads he cannot finish the plate, and Pam notices** (bible §4.5). `s4e5Mamaw` |
| 13 | `s4e5c13_good` | i_65 | WE'RE GOOD: "We're good." / BETTER: "Better than good." / **SCOREBOARD: "Scoreboard." ("It's a holiday.")** | Kelsey: "We're good?" (asked once; she asks stuff twice, and this time she doesn't need to). SCOREBOARD: he borrows her word under her own ruling (he may use it "on holidays", s3e05); she laughs: "That's *allowed.*" GOOD: "Okay. Good." BETTER: "Don't get *cocky.*" Kb +1 fixed. `s4e5Good` |

### Minors, inline and phone (13)

| # | id | Scene | Options (canon **bold**) | Consequence |
|---|---|---|---|---|
| m1 | `s4e5m1_hannah` | twelve_fifteen (7:52 AM) | **"2."** / "5." / "0." | Hannah: *2. ok. that's a real one. monday.* / *5. liar. monday.* / *0 is a number. monday.* (each fresh; never "finally an honest number"). |
| m2 | ★ `s4e5m2_coffee` | twelve_fifteen | **GO (12:15, the Commons, coffee with Caroline)** / SKIP | GO: the rationalization "I said I wouldn't stop, so I'm not stopping" (sincere, uncorrected). SKIP: he sits at the window alone with two coffees he didn't need to buy; at 12:31 her BlackBerry text *The desk understands.*; he can't bear that she does. `s4e5Coffee` |
| m3 | `s4e5m3_informed` | under_the_clock | **"We are."** / "Reid told you before I did." / "I was going to tell you." | Caroline: "Zeta Chi informs me you are reconciled." WE ARE: "Good." TOLD: "Zeta Chi is quick. The desk is not offended." GOING TO: "The desk did not ask." |
| m4 | `s4e5m4_sully` | last_of_march (5:15 AM text, recalled) | **"47."** / "47. Still proud." | IDENTICAL: the ritual. STILL PROUD: *still weird.* (knowing callback to *dont make it weird.*). |
| m5 | `s4e5m5_fools` | undefeated (7:10 AM Thu) | **KEEP *Kelsey (Scoreboard: Undefeated)*** / change it back | KEEP: it stays through E6. CHANGE: he types it back; at lunch she checks his phone: "You *demoted* me." `s4e5Fools` |
| m6 | `s4e5m6_wall` | undefeated (7:15 AM) | **LIKE** / reply "Confirmed." / leave it | Her post on his wall: *APRIL FOOLS!!!! jk i really am undefeated. ask him.* LIKE: Bree comments *ugh.* REPLY: Lindsay likes his reply. LEAVE: Kelsey at lunch: "You didn't *like* it." Texture only. |
| m7 | `s4e5m7_reid` | last_of_march | **"You did."** / "Sure did." / he laughs | Reid: "Told you she'd come around." YOU DID: "I *did.*" SURE DID: "That's my—" (he stops himself from repeating; laughs). LAUGH: Reid laughs with him. radar +0 on all. |
| m8 | `s4e5m8_teo` | oven_mitts (after) | "That was nice." / **"That was something."** | Teo: "That was nice, right? That was nice." NICE: Teo looks at him a second too long. SOMETHING: "...Yeah." Teo knows. |
| m9 | `s4e5m9_stateline` | glider_friday | "Drive safe." / **"Text me from the state line."** / "See you Monday." | STATE LINE: *Illinois. It has not improved.* at 4:51 PM. SAFE: "I shall." (not "The desk always does.", which belongs to E4's unplayed road). MONDAY: "Monday is a very long way off, Kincaid." |
| m10 | `s4e5m10_brody` | two_televisions (pregame) | **catch with Brody in the yard** / "After the game, bud." | CATCH: Brody's throw, Travis watching from the barn door. AFTER: Brody waits at Wes's knee through the first half and falls asleep on his shoe (callback: asleep on his shoe, s3e06). **Wes never says "bud"** (Kelsey's word for him): AFTER line is "After the game, buddy." |
| m11 | `s4e5m11_drawing` | two_televisions (halftime) | **into STUBS (he gives it to Kelsey)** / his wallet | Brody's crayon drawing; Amber's handwriting: *WES AND AUNT KELSEY.* STUBS: "That's a *stub.*" WALLET: behind his ID with Pam's card and Dani's slips (the wallet is getting crowded; the narration doesn't comment). |
| m12 | `s4e5m12_pew` | the_pew | **squeeze back** / a nod | Lindsay's hand reaches past Kelsey and squeezes his. SQUEEZE: she lets go first, eyes front. NOD: she nods once, eyes front. Neither says anything. |
| m13 | `s4e5m13_opener` | two_oh_seven (2:07 AM) | ***Asleep.*** / *House is down.* / *Desk open?* | Her reply within 40 seconds on all roads: *The desk never closed.* (new). |

(13 majors, 13 minors. Majors 2 and 9 are the episode's two "forks that cannot fork", the bible's ≤2 per episode.)

---

## §4 SCENE BY SCENE

POV is Wes close third, except where a scene is marked [ext]. **Kelsey's interior is never written. Caroline's interior is never written.** Every scene card carries a clock time. Word counts sum to ≈31k (§6).

### `cold_open` — "Once." — TIER-1 (Kelsey)
Teter Quad: the front desk, the hall, her door · Mon Mar 29, 2:36 – 2:44 PM · Wes, Kelsey, Shayna · 700 words
- 2:36 PM, the Teter desk. Shayna signs him in. New line, not "Noted.": **"She's expecting you."** (Shayna gave Bree the letter Sunday; she has carried a lot this weekend.) She does not smile; she does not not-smile.
- The hall. Her door. The whiteboard: *K - CALL MOM* (still there). Bree's half of the board wiped.
- 2:40. **Kelsey opens the door with the letter in her hand**, folded to a hard small square (she folded it Sunday). Plain gray hoodie again; no scarf. She looks at him the way she reads a serve.
- **"Once."** (her first word; she holds up one finger; it means Lindsay's rule, "Hear him once", and he does not know that yet).
- She steps back to let him in. She does not thank the door. (He notices. The narration says only that he noticed.)
- Hard cut, card: *Two hours earlier.*

### `twelve_fifteen` — "I Said I Wouldn't Stop" — TIER-1 (Wes/Caroline)
Briscoe 4N-12 (7:52 AM); the Commons, the window table (not the clock table; it is Monday) · Mon Mar 29, 7:52 AM; 12:15 – 12:58 PM · Wes, Caroline; Hannah by text; Isaiah (one line) · 1,100 words
- **7:52 AM, Hannah:** *monday.* (she signs off and opens with the same word now). **m1.** Isaiah, from the bottom bunk, eyes closed: "You send her a real one?" (Isaiah knows the ritual; not "Don't narrate").
- **12:15, the Commons.** On GO (canon): she is already there, two coffees, his black. She says nothing about where he is going at 2:40, because **she doesn't know** (c13 SAID). She has no bag; **the sweatshirt is not with her and he does not ask** (by absence).
  - Talk: nothing. Lowell's reading; a Kappa Rho standards memo she is "editing for tone"; the IDS. The desk register, light.
  - **The rationalization (bible §4.5, sincere, never corrected):** *He had said on her steps that he would not stop being her friend. So he was not stopping. That was all this was. It would have been a lie to stop.*
  - He checks the Hamilton. Four times. **Caroline (exterior):** "You have consulted that watch four times, Kincaid. The desk is not asking." She does not ask. At 12:58 he goes. She stays with her coffee. (Exterior: she looks at the door he went through for exactly as long as it takes to close.)
- **SKIP (written in full):** he goes to the Commons anyway, buys two coffees out of habit, sits at the window, does not text her. 12:31: *The desk understands.* He reads it three times. The second coffee goes cold. He can't bear that she understands.
- No touch. No "Wes".

### `the_floor` — "Why Not Her" — TIER-1 (Kelsey) — SET PIECE
Teter, Kelsey and Bree's room: the floor under her loft · Mon Mar 29, 2:44 – 4:40 PM · Wes, Kelsey · 4,000 words
- **The room:** the loft over her desk; the quilt of family shirts; STUBS on the shelf; Reggie the rooster set to "take messages"; the braided rug. They sit on the floor under the loft because it is the only place in the room that isn't a bed or a chair. He skips his four o'clock. (Fixed; one sentence.)
- **The letter's terms.** She unfolds the square. She reads the last line aloud, flat, like a box score: *"OVERALL RECORD SINCE JANUARY: You — everything on this page. Me — one. I got you. That's the only one I can't lose."* Then: "You said all of it. In your text. *When you want all of it, it's yours.* I want it." (c4 YOURS quoted; she has it word for word.)
- **Her questions, in order.** He takes the four-question sheet out of his back pocket (folded since Saturday; her questions in his handwriting). She sees it and stops breathing for a second. Then he answers each straight:
  1. *Why is Caroline here?* — "Because she's my friend and I wanted her there. That's the true answer. It's not a good one for you."
  2. *Why does she know that?* (twenty turns) — "Because I talk to her most nights, and I say things. I wind it every night. She's heard me count."
  3. *How often does she call you, exactly?* — **"Most nights. Since before Christmas."** "I know. You told me." "I'm telling you again. It's the same answer."
  4. *Does Reid know about that?* — "He knows what she told him Saturday. I don't know if that was the calls. I didn't ask him." (true)
  5. (she adds it aloud) *Her or me.* — "You. And I'm still her friend. I'm not going to say something on your floor I didn't say on your steps." She takes that; it is the same word, and that is why she takes it.
- **c1, the Dani truth.** "Why did Dani end it?" Per road (§3). He tells her why he hid it: "I didn't want it to happen again." On WHOLE: "She said it on the dock. In December."
- **Lindsay's question (Q1/Q2).** Kelsey: "Linds told me to ask you one thing. Just one. She said I'd know from the answer." Beat. **"If she's everything Dani thought she was. Why aren't you with her?"** (Kelsey's voice, not verbatim to Lindsay's; "Why not her?" is the spine.)
- **c2, THE LIE.** Per road. All three are the lie plus the true thing.
  - **The narration, ONCE, explicitly (sincere, no wink):** this is the first time in his life he has said a thing he knew was false to someone he loved, on purpose, to keep her. He knows it as he says it. It was easy. That is the worst part of it to him: how easy. Everything he had believed about himself since January ("Kelsey means I'm past it") breaks in the middle of the sentence, and he finishes the sentence anyway.
  - **The porch-hug correction, ONCE (bible §4.5; S3E10 Mar 9):** mid-sentence he knows what the hug on the Lambda Nu porch was. It was not an inside joke. He had filed it as one. The narration says this in one plain sentence and never again.
  - **What is true and what is false, for the writer only (never on the page as analysis):** he loves Kelsey (true); he does not want to be with Caroline (false); he could not be with her (she is with Reid; that is why the sentence "works" in his own head as a technicality, and he knows it is not one).
  - **It works.** Her shoulders come down. She laughs once, wet: "Okay." Kt +2 (fixed). `knowsNotPast:true`; Want −2 (fixed); `pastIt` never moves again.
  - **It lives in his body from here (runner, every Kelsey scene after):** right hand to the left wrist. It is the tell the player knows.
- **c3, Nov 14.** She: "Is there anything else. Anything." Per road. YES: the stairs, Strickland's hand on Cole's neck, one straight right, the tooth, the third knuckle. **He does not say how he got out of the Den, or who drove, or who held the watch.** Narration: one plain sentence naming that omission; it is smaller than the lie and he notices that he is now measuring.
- **No terms (Q3).** Kelsey: "Linds said I get to make rules now. Like, conditions." Beat. "I don't want rules. I don't want to be a girlfriend with a list. I want to trust you. So I'm going to." **Generous, lighter, and it makes the calls weigh more on him** (narration notes the weight, once; the word *calls* is in his head and not in his mouth).
- **The turn.** She leans over and puts her forehead on his shoulder. "You *stopped.*" (She knows he stopped on Third Street; she says it to him now, the first time to his face.) "When I said." He: "You said." She thanks the floor. ("Thank you." to the rug; the door-thanking is back; he hears it as the best sound of the day.)
- 4:40 PM: she has chapter at seven ("I have to go be seen"). She will tell Tori to unfreeze Lambda Nu. "Tori froze you. I'm unfreezing you. I said so." (A-D-Tau dislike runner: the freeze lifts because Kelsey says so; the dislike stays.)

### `the_loft` — "Treaty, Article Four" — TIER-1 (Kelsey) — [X] heat 5
Teter, the loft · Mon Mar 29, 9:48 PM – Tue 7:05 AM · Wes, Kelsey; Bree (7:00 AM, one line) · 2,300 words
- **9:40 PM text:** *come back. bree's at callie's.* (lowercase). The door has a Post-it in Bree's hand: *SLEEPING AT CALLIE'S. TREATY ARTICLE 4. —B* (the Post-it treaty; new article, no explanation).
- **c4 LEAD / FOLLOW.** Two complete versions of the same night. **Graphic, character-driven, both 18+, dramatized not summarized; literary-raw.** The third rung of the ladder talks. The ceiling eighteen inches over them. The Christmas lights behind Reggie.
  - Beats on both roads: she is fierce and then very gentle; laughing at one point (the ceiling, her elbow); she wants the lamp joke and there is no lamp here, so she says so ("No *lamp.* We're doing this without a *lamp.*"). Eyes open. She says "I love you" (Kelsey is allowed) and he says it back, and it is true, and he is aware it is the true part of the afternoon.
  - FOLLOW (canon): "Stay there. I'm deciding." She sets everything.
  - LEAD: he takes the ladder first; she follows up and says "Captain's on the ladder" (her "Captain" family of lines; new combination, not "Captain drives").
  - **No consent check-in as a device** (DECISIONS showrunner note). No duration phrasing reaching before 18.
- **After, the tell:** she falls asleep with her hand on his left wrist, on the Hamilton. He is awake. The watch ticks under her hand. He does not wind it at the usual time; he winds it at 1:20 AM without waking her, twenty turns, counting in his head. *He knew who else knew he counted.* (one line).
- **No call Monday.** His phone face down on her desk, under the loft; nothing comes. (Caroline does not call; she doesn't know where he is; the narration does not explain her.)
- **7:00 AM:** Bree in the doorway with a towel and a shower caddy. **"Hi, Wes."** (she answers now; E4's silence is over; she does not smile). Kb +1 (fixed).

### `under_the_clock` — "Zeta Chi Informs Me" — TIER-1 (Wes/Caroline)
Kelley lecture hall (11:04 AM, [ext] cutaway); the Commons, the table under the clock · Tue Mar 30, 11:04 AM; 12:15 – 12:55 PM · Caroline; Reid by text; Wes; (Lincoln at the next table, optional, no lines) · 1,200 words
- **11:04 AM [ext], a Kelley lecture hall:** Caroline's BlackBerry, the red light. **Reid: *told u. wrong idea. all good*** (verbatim; lowercase; his iPhone). She reads it. Exterior only: she types nothing; she turns the phone face down; she writes the lecturer's next sentence in her notebook in very good handwriting.
- **12:15, under the clock (the standing Tue/Thu fixture).** He sits. She: **"Zeta Chi informs me you are reconciled."** **m3.**
  - **She learned it from Reid, not from him.** That is the sting (exterior; he feels it; she does not remark on it).
  - Talk otherwise normal. Daily visibility: two A-D-Tau pledges at a far table look over (Callie, mouth open; no camera).
  - She asks nothing about the floor. He tells her nothing about the floor. (Nobody knows about the lie but Wes.)
- No touch; "Kincaid".

### `smith_avenue_tuesday` — "He Said That" — TIER-1 (Kelsey) — [ext] EXTERIOR
Lindsay's house on Smith Avenue: the kitchen, then the back step · Tue Mar 30, 5:30 – 6:20 PM · Kelsey, Lindsay; Pam by phone; Peyton · 900 words
- **Exterior only; no interior for either sister.** Lindsay at the counter with PT-school paperwork under the Indiana magnet; the chore-wheel arrow on BATHROOMS.
- Kelsey tells her. **She repeats the lie, in her own voice: "He said if he wanted to be with her like that, he would be. He wouldn't be with me."** (Q1: Lindsay hears it secondhand.)
- Lindsay is quiet for a long time (a measurement). Then: **"Okay. That's a real answer."** And: "I'm glad I made you ask." **Lindsay banks it** (vouch +1, fixed; `lindsayHeardLie:true`). It is part of why she keeps vouching; it costs her in E10 [SEALED; nothing on the page].
- Kelsey: "No rules. I told him no rules." Lindsay: "Good. Rules are for people who already decided not to." (new)
- **K - CALL MOM:** Kelsey calls Pam from the back step (Peyton's chin on her knee). We hear only Kelsey's side: "We had a big fight. Like a *big* one. We got through it." (**This is all the family knows: "a big fight they got through"**, user.) "Yes, he's still coming. Yes, Saturday. *Mom.* Yes, he eats." Pam's reaction (reported in Kelsey's face): delighted. A big fight they got through reads to them as a better sign than never fighting.

### `the_cares_call` — "Inn—" — TIER-1 (Wes/Caroline) — call #64
Briscoe, the fourth-floor stairwell · Wed Mar 31, 12:14 – 1:01 AM (Tue night) · Wes, Caroline (BlackBerry; she is in the Read east stair, the location not mentioned by her) · 2,000 words
- **12:02 AM:** he has walked Kelsey to Teter (11:40), kissed her at the door, walked back (eleven minutes). **12:14 AM:** she calls. **Nothing has changed (Q4):** same hour as ever, no new rule, no one says a word about it. The lie sits under the call; the narration says so once, lightly, and never again this episode.
- Small talk first; the desk register. Then **Reid's text** surfaces (she brings it up): **a flash of distaste**, exterior and in her diction only: "He said it was fine before I had finished the sentence. On Saturday. He said 'It's fine' to a photograph." Then, precisely: "It was exactly what I needed him to say. I should like that noted." (She doesn't want Reid much anyway; it's the contrast. **Never explained.**)
- **The hypothetical (Q6):** "Kincaid. If it were your girlfriend. In those photographs. Dancing on somebody at one in the morning, wearing his sweatshirt to a breakfast. How would you have handled it?"
  - He tries reasonable, a teacher/historian: **"Well, I know all the facts, though, so it's not a fair comparison. I know it was completely inn—"** and **"innocent" dies in his mouth** (he thinks of the drunk call, the Read stair, his hands in her hair, and everything he has called by a smaller name). Silence on the line, four seconds.
  - **She pushes** (she heard it die): "Completely what." / "If it were her. Not you. Someone else's arm. Someone else's sweatshirt." / **"Wes."** (S4 #5).
  - **He gets defensive, then angry at the supposed hypothetical** (a flash; level voice, formal, contraction-free, his angry register): **"It is not the same thing, Caroline."** (Wes's "Caroline" S4 #2.) "I would not have said it was fine. I would not have said anything was fine. I would have—" He stops himself.
  - **She likes it more than she should.** Exterior on the call: a breath; then the desk, too quickly: "Noted." Beat. "Thank you, Kincaid. That was all the desk required." **Never explained on the page; the player sees it in hindsight.**
- Tension +1 (fixed). `wesCaresSeed:true`. #64 (+1).
- They talk eleven more minutes about nothing (Lowell's essay prompt). "Goodnight, Kincaid." She hangs up first.

### `last_of_march` — "Told You" — Reid
Jordan Avenue, the Zeta Chi side lawn (a grill) · Wed Mar 31, 5:12 – 5:24 PM · Wes, Reid; (Pauly in a backward visor, no lines) · 700 words
- **Prelude (5:15 AM, recalled in one line):** Sully's *47.* **m4.**
- Wes walking from Kelley to the Lambda Nu dinner. Across Jordan, Reid in the hunter-green quarter-zip at a Weber (Zeta under a Dean's conduct notice: a quiet grill, no music, no banner). He keeps his word: it is still March ("Last day. I said March.").
- **Reid, only this (Q5): "Kincaid! Told you she'd come around."** He may call back to Sunday by gesture (the clap on the shoulder, the burger handed across a hedge on a paper plate). **He does NOT say "Care feels just terrible", "she'll be more careful", "Perception matters", "I'd bet you'll remember now", "It's still March" or "Arnett loves a burger"** (all spent).
- **m7.** Reid is falsely rewarded (bible): to him the make-up is proof there was nothing to see. radar +0.
- Wes's interior: **he knows what he knows** (one line). The burger is good. He eats half and carries the plate across Jordan.

### `oven_mitts` — "A Knife Fight in Oven Mitts" — TIER-1 (Kelsey; Caroline) — SET PIECE
The Lambda Nu dining room · Wed Mar 31, 5:45 – 7:20 PM · Wes, Kelsey, Caroline, Teo, Sully, Rhett, Colin, Tack, Lincoln; the cook (no name; he knows Caroline's order) · 2,000 words
- **The speed is the point (BREAKUP 1 SHORTER):** two days ago she was on Lindsay's couch; tonight Kelsey walks in with her sky blue scarf back on and sits **next to Caroline, on purpose** (the second stint's effort begins; both hate it; both feel they have to).
- **The overly polite duet (Q7):** they compliment each other's everything (the scarf; the coat; the handwriting; the volleyball; the IDS correction in October; "you have *such* good posture"; "you have such a *gift* for doors"), finish each other's small talk, **laugh a beat too long**. Kelsey uses "your friend Caroline" once and then, catching herself, "Caroline". Caroline calls her "Kelsey" every time, fully.
  - The table thinks it's sweet (Rhett: "This is the best dinner this house has had since the war." Colin: "Which war." Rhett: "All of them.").
  - **Wes alone sees a knife fight in oven mitts** (the image belongs to the narration, once).
- The cook sets down Caroline's order without asking. Kelsey sees it. "He *knows* your order." Caroline: "He is very kind." Kelsey: "He is *so* kind." (The duet at its sharpest; nobody else hears a thing.)
- Jealous +1 (fixed; Caroline; small, never a fight). Mutual jealousy small and dry (DECISIONS).
- Under the table, at 7:02, Kelsey's hand on his knee, holding on (exterior; he puts his hand over hers; the right one, the wrist tell inverted).
- **After, the porch steps, 7:20:** Caroline leaves first ("Goodnight, Kincaid. Goodnight, *Kelsey.*"). Teo, low: "That was nice, right? That was nice." **m8.**
- Night: he walks Kelsey to Teter. (Wed's call #65 happens late, off the page; it is recalled in `undefeated`'s first line.)

### `undefeated` — "Scoreboard: Undefeated" — TIER-1 (Kelsey; Caroline)
Briscoe 4N-12 (7:10 AM); the Commons under the clock · Thu Apr 1 (April Fools' Day), 7:10 AM; 12:15 – 1:05 PM · Wes, Kelsey, Caroline; Isaiah (one line); Jordyn (seen) · 1,700 words
- **First line:** last night's call (#65, 12:20 AM, thirty-one minutes; recalled, not staged; one sentence; +1).
- **7:10 AM:** a text arrives from *Kelsey (Scoreboard: Undefeated)*. She renamed herself in his phone on Wednesday night at Teter while he brushed his teeth. *good morning. check ur contacts. APRIL FOOLS. jk. its true.* **m5.**
- **7:15 AM, Facebook:** her wall post: *APRIL FOOLS!!!! jk i really am undefeated. ask him.* **m6.** (The relationship status line under his name has not changed since January; the narration notes it, one line, by its blue link.)
- Isaiah: "Your phone's very happy." (new)
- **12:15, the clock table: Kelsey joins the standing lunch.** She arrives at 12:14. **"I set my watch."** (callback: the thread line she quoted on the steps, "Commons, Tuesday and Thursday, twelve-fifteen. Set your watch."; now she owns it, with a smile that is almost real.)
  - Second forced Caroline-Kelsey meal in two days: lighter than Wednesday, because April Fools gives them a topic. Caroline: "The desk does not observe the holiday." Kelsey: "That's what someone who's *been* got would say." Caroline, gravely: "The desk has been got. Once. In 1999. It does not discuss it." (Kelsey laughs for real, once, and looks surprised at herself.)
  - Jordyn two tables away with her flip phone at hip level (daily visibility; the dislike runner; she does not post anything on the page).
  - Caroline leaves at 1:05 for a 1:10. Kelsey, after she's gone: "She's really funny. I hate it." (new; a small dry remark; mutual jealousy, no fight).
- **Close:** Thursday night's call (#66, 12:31 AM Fri; one sentence; +1). Sully's *48.* (one line).

### `glider_friday` — "As Friends Do" — TIER-1 (Wes/Caroline)
The Lambda Nu porch, the glider; then the curb · Fri Apr 2, 12:30 PM (Kelsey's text); 1:30 – 1:52 PM · Wes, Caroline; Sully; Kelsey and Lindsay by text · 1,100 words
- **12:30, text from Kelsey:** *on the road w linds. she is singing. pray for me. love you.* (Kelsey and Lindsay drive to Franklin after Kelsey's last Friday class; Peyton in the back.) Wes: "Love you. Tell Linds I'm praying." (fixed).
- **1:30, the porch.** The Saab at the curb, top up, a garment bag hung in the back. Caroline in the glider (the Kappa seat) for twenty minutes before the drive north. Nothing important is said, which is the point: her mother's Easter, Nonny's coach house, which hymns she will be made to sing; his Saturday in Carmel, his Sunday in Franklin. Neither says the word "Kelsey" until she does, once, correctly: "Give Kelsey my regards. Sincerely." (He hears that "sincerely" is a word she has chosen; exterior.)
- **Sully, at the window, as Caroline goes down the steps: "As friends do."** (the runner; Sully's coinage; said low, to Wes, out of Caroline's hearing; Wes lets it go).
- **m9.** STATE LINE (canon): 4:51 PM *Illinois. It has not improved.*
- **Close:** Friday night call (#67, 11:58 PM, from Lake Forest, her childhood room; recalled in one sentence; +1).
- No touch.

### `carmel_saturday` — "Then He Can Have Saturday" — Kincaids (plant)
Carmel, the cul-de-sac off 116th: the kitchen and table; the garage; the driveway · Sat Apr 3, 11:10 AM – 2:35 PM · Wes, Ellen, Jim, Denny, Nora, Teddy · 2,200 words
- **The split weekend (bible §0.17): `easterSplit:true`.** The Kincaid Easter is Saturday this year so Wes can have Sunday in Franklin and Denny can have a day at all. **Teddy quotes Ellen: "Mom said 'Then he can have Saturday' like a judge."** (the line is Ellen's; Teddy reports it; it is not said as new by Ellen).
- The whiteboard: *SAT — EASTER (OURS)* in green; *SUN — FRANKLIN (W.)* in Wes's gray; and the old *DEN — EASTER?* with Jim's question mark **crossed out in black** (Jim did it; capitals; twice a year).
- **Denny arrives** in the S-10 (blue gone chalky) at 11:40 with nothing, as promised ("I can't bring nothing. I don't cook."). Ellen has set a place. He sits. Ellen says grace; Denny bows his head and keeps his cap in his lap.
- **Lunch:** ham-and-scalloped (Ellen's), the Easter lily on the counter for Pam. Nora (16) looks at Wes once over the potatoes, a long look; says nothing (she knows Kelsey; she gave Caroline frame 19; she says nothing). Teddy's box-score talk about Butler.
- **c5, the back step with Denny** (Thermos cup, the Evinrude cup is at the marina; this is Ellen's mug). Per road (§3). Denny does not know Wes's "it" and does not ask.
- **c6, the garage, 1:45.** Jim at the pegboard bench, reading glasses in his hair, the one pull-chain bulb. The envelope: WHITLOCK, PRUITT & CO. The written statement he asked for "this quarter" has come. **"It reads fine. That's what bothers me."** Per road (§3). Wes knows "You know the daughter." Jim does not say it again (spent ×3). **[SEALED plant: the bridge loan & land deal; nothing explained.]**
- **c7, the driveway, 2:30.** Ellen at the Accord window with the lily wrapped in foil: "For Pam. Tell her it's from my side of the phone." ("The remark stands" is Ellen's to Ruth Ann; do not reuse.) Then: **"Pam said you two had a fight."** Per road (§3). "Be good." Hand on the back of his neck through the window (since he was small).
- Calls: none on page.

### `two_televisions` — "That Hayward Boy" — TIER-1 (Kelsey present) — SET PIECE
Franklin, the Arnett house: the door, the yard, the kitchen (radio), the living room (big TV) and the kitchen counter TV · Sat Apr 3, 3:48 – 10:30 PM · Wes, Kelsey, Rick, Pam, Mamaw Jean, Travis, Amber, Brody, Kenzie (baby), Cody, Tyler, Lindsay, Peyton · 2,400 words
- **3:48, the door.** **Tyler opens it. One word: "Invited."** (Pays S3E10's "You're invited, dumbass." without repeating it.) He takes the lily from Wes without being asked and carries it to Pam like a football.
- Kelsey in the hall, in socks, scarf, laughing: "You brought the *invitation.*" (He did: the Easter card from his birthday, *THIS IS THE INVITATION*, in his jacket pocket; callback assigned here only.)
- Travis: the handshake (no word; "Easter." was his promise and this is it kept).
- **m10** (Brody; the yard; the barn door).
- **5:30 – 6:00, the kitchen: "Need You Now" (Lady Antebellum) on the kitchen radio** while Pam does deviled eggs and Kelsey and Lindsay sing it badly at each other with wooden spoons (title only; no lyrics; the narration may note only that it is a song about a phone call late at night, and that Wes hears it that way and nobody else does). Pam turns it off at 6:00 for the pregame.
- **6:07 PM tip, CBS (V).** Two televisions: the big one in the living room (Rick, Cody, Tyler, Travis, Mamaw Jean, Wes, Kelsey) and the small one on the kitchen counter (Pam, Amber, Lindsay); the kitchen is a second behind, so every cheer comes twice. **c8.**
  - **Mamaw Jean, verbatim: "That Hayward boy needs a sandwich."**
  - Rick does not turn the TV off (he turned off Indiana-Minnesota once; not this) and does not sit down for the last minute. Kelsey announces Rick in third person ("Arnett Senior has left the couch").
  - **The end (V):** Butler shot one field goal in the last twelve minutes and still won. Nored makes both free throws (52-49, six seconds). Lucious misses the second free throw on purpose; **Hayward has the rebound with two seconds left**. **Butler 52, Michigan State 50.** The house comes apart; the kitchen comes apart one second later.
  - Travis, at the sink after, to Wes, low: "Kels said y'all had a big one. Amber and me had a big one our first year. Best thing ever happened to us." (the family's version; "a big fight they got through"). Kf +1 (fixed, at the end of the game).
- **Halftime, m11** (Brody's drawing).
- **8:47 PM:** Duke-West Virginia starts (V, approx.). The house watches it the way you watch the other half of a sandwich. Mamaw Jean goes to bed at 9:30 ("Night," from the door; she reads his lips saying "Night" back).
- **Wes's body, once:** at supper (chili, Pam's game food) he eats half. Nobody notices tonight. (Sunday, Pam will.)

### `the_yard` — "Without Anybody Noticing" — TIER-1 (Wes/Caroline) — call #68
The Arnett back yard by the pole barn, the security light · Sat Apr 3, 10:40 – 10:52 PM · Wes, Caroline (Lake Forest, 9:40 PM CDT) · 1,100 words
- 10:40: *Corrections Desk* on the screen. Inside, Duke is finishing off West Virginia. He goes out the back door (Kelsey, through the kitchen window, lifts a hand: exterior; she does not ask; she never asks about the calls).
- The barn's security light clicks on. The curved-screen TV in the barn is dark. Cold for April at night; warm all week (no numbers).
- Talk: her Saturday (her mother's dinner; Nonny's coach house; dyed eggs; the Hallorans for Sunday luncheon at one; no Sean on the page). His Saturday (Denny came; Butler; Mamaw Jean's sandwich line, which makes the desk honk once).
- **c9, THE SECRECY ASK.** Per road. **This is new for him: the first time he actively arranges secrecy around her (Q8).** The narration notes it once, plainly; no rationalization is offered for it (he does not have one yet, and does not look for one).
  - She pauses two seconds. "...Let us look." They lay out both Sundays aloud: her church at nine, luncheon at one with the Hallorans, dinner with her mother; his pew at ten-thirty, ham at one, the drive back at five with Kelsey. **There is no window.** (They both hear what it would mean to make one.)
  - **She: "Then when the houses are asleep."** He: "I'll text you."
- #68 (+1). Twelve minutes. "Goodnight, Kincaid."
- He stands in the yard a minute after. The security light clicks off on its timer and he is in the dark.

### `the_den` — "Floors Are Cold" — TIER-1 (Kelsey) — [X] heat 4, hushed
The Arnetts' den: the couch, a quilt · Sun Apr 4, 1:00 – 1:48 AM · Wes, Kelsey · 1,800 words
- Wes on the den couch (as in February). His phone on the floor, face down, silent; he has not texted yet. He is waiting for the house to be asleep.
- **1:00 AM:** the stairs creak once. **Kelsey comes down in her socks.** He is wearing the crimson-and-cream socks she gave him at Part Two. She sees them: **"Told you. Floors are cold."** (knowing callback; her own line from Mar 10).
- **Mamaw Jean's door at the end of the hall** (upstairs; the hall carries sound; she reads lips, not walls). Peyton is shut in with Lindsay ("I checked."). **Hushed, heat 4; graphic, character-driven, both 18+; laughter swallowed into the quilt; the couch has one spring that talks.**
- **The knife (dialogue, not narration):** after, her head on his chest, whispering: "I told Linds what you said. Monday. About— if you wanted to be with her, you would be." Beat. "She said 'okay' like it was a *verdict.*" **Wes learns that Lindsay heard the lie.** His right hand goes to his left wrist; the watch is on the end table; his fingers find bare skin.
- 1:48: she goes back up in her socks, thanking the stair rail in a whisper. ("Thank you.")
- No "I'm not worried about anything anymore" (spent, E2). No "I believe you" (reserved, later).

### `two_oh_seven` — "Asleep." — TIER-1 (Wes/Caroline) — the long text exchange
The den (Wes), Lake Forest, her childhood room (Caroline, exterior through her texts only) · Sun Apr 4, 2:07 – 4:12 AM EDT (1:07 – 3:12 AM CDT) · Wes, Caroline (SMS; iPhone 3GS threading; BlackBerry punctuation) · 1,700 words
- **2:07 AM, m13.** He sends it nineteen minutes after Kelsey's door closed. **The narration states the sequence plainly once (she went up; he waited for the house; he texted) and does not comment on it.** That is the whole judgment the page makes.
- **One of their longest exchanges ever (Q8): about two hours, ~120 messages; on the page, ~35-45 phone blocks with short narration between.** Content (no love, no kiss, no confession, no sex, no "more to say"):
  - the two houses (who snores; Mamaw's door; her mother's alarm system that "chimes like a hotel");
  - Butler, again (she watched it in her father's study with the sound off; she reports Hayward "had the rebound in the manner of a man accepting a parcel");
  - Lake Forest Easter facts (Nonny's onion-skin eggs; the hymn she will be made to sing; "Dreams" is not on the radio there);
  - the desk register at its loosest: Statement / Received / Noted / Item; he answers in kind;
  - one item about Reid's text, from her, crossed out by her next message (*Withdrawn.*);
  - **his iPhone at 11%; he plugs it into the outlet behind the couch and lies on the floor so the cord reaches** (the battery is the clock);
  - nothing about the floor, the lie, or Kelsey, by either of them;
  - she says nothing about "without anybody noticing" (exterior; it hangs).
- **4:12 AM:** *Go to sleep, Wes.* (S4 #6.) He: *You first.* She: *The desk is already asleep. This is a recording.* He laughs into the quilt so the house won't hear.
- Caroline bond +1 (fixed). `longTexts:true`. (Texts do not count as calls.)

### `the_pew` — "There He Is" — TIER-1 (Kelsey)
Franklin, the Arnetts' church: the pew (the Arnett row) · Sun Apr 4, Easter, 10:30 – 11:40 AM · Wes, Kelsey, Mamaw Jean, Pam, Rick, Lindsay, Travis, Amber, Brody, Kenzie, Cody, Tyler · 1,500 words
- Three hours of sleep; Ellen's ironed shirt (he ironed it himself at 8, at Pam's board).
- **Mamaw Jean's seat is next to Wes** (she arranged it; ledger). **She lays her hand flat on his back before they sit: "Cold water. You listened."** (pays "I'll look at it next time", s3e06; assigned here only).
- Lilies on the altar; theirs among them, with Ellen's name on the card in the bulletin ("given by Ellen Kincaid, Carmel", Pam's doing).
- **c10** (the Easter hymn; title may be named if public domain, e.g. "Christ the Lord Is Risen Today"; no lyrics quoted).
- **m12: Lindsay reaches past Kelsey and squeezes Kelsey's hand, then reaches past her and squeezes his** (user beat). Lindsay knows the details and is very much happy they're still together. Neither of them speaks.
- Tyler arrives during the second verse and stays through the postlude this time (callback to s3e06, where he left before it; narration notes it in one clause).
- The sermon is about a stone that was rolled away; Wes hears every word and none of it applies to him in a way he can stand; the narration leaves it at the hand to the wrist.

### `the_ham` — "Whatever It Was" — TIER-1 (Kelsey present)
The Arnett dining room, then the kitchen sink · Sun Apr 4, 1:00 – 3:10 PM · Wes, Kelsey, Pam, Rick, Mamaw Jean, the family · 1,700 words
- The ham, Mamaw Jean's grace (eleven words; not quoted; the count is the callback). The leaf in the table. Brody under it.
- **c12, Mamaw Jean's intentions question.** Per road.
- **He cannot finish the plate. Pam notices** (bible §4.5). Pam: "Wes. You didn't finish." He: "I'm full, ma'am. It's really good." Pam: "Mm." (She doesn't believe "full"; she does not press.) Later: a foil plate, labelled in marker: **WES — EASTER — EAT THIS.** (new label).
- **c11, the dish towel, the sink, 2:40 PM.** Pam washes; she hands him the towel. **"Whatever it was, I'm glad."** (on every road). Per road. Kf +1 (fixed). **The weight of her gladness on the lie** is played in his hands on the plate, not in a paragraph.
- Rick on the porch, not alone (it was a win): "Tell your dad I said it's a good watch." (Rick has never mentioned the watch; new; small.) [Optional, writers' discretion; cut if long.]

### `i_65` — "We're Good?" — TIER-1 (Kelsey)
The Accord, Franklin to Bloomington · Sun Apr 4, 5:10 – 6:25 PM · Wes, Kelsey · 900 words
- The foil plate on her lap; Brody's drawing in STUBS in her bag (on m11 STUBS) / in his wallet (WALLET).
- The road south and west (no route names beyond "37" if needed). Weather: warm, windows cracked (adjective only).
- She sleeps twenty minutes with her feet on the dash, wakes, and asks: **"We're good?"** **c13.**
- Kb +1 (fixed).
- **Teter, 6:25 PM:** she thanks the Accord's door. He watches her go in. His hand on his wrist.

### `tag` — "Good." — TIER-1 (Wes/Caroline) — call #69
Briscoe, the fourth-floor stairwell (Read for her, unstated) · Sun Apr 4, 11:52 PM – 12:06 AM · Wes, Caroline · 500 words
- **A late call like the others (Q4); no special hour.** She is back in Bloomington (drove down after the Hallorans' luncheon).
- He does not say Easter was the best weekend of his year. **She asks** ("And Franklin, Kincaid. File it."). **He says it.** "It was the best weekend I've had all year."
- **"Good."** Two beats. The narration: *It was.* (one line, sincere; it is true; that is the problem, and the page doesn't say so).
- #69 (+1). "Goodnight, Kincaid." END OF EPISODE FIVE. Next: "Friends."

---

## §4.5 CALLBACK PLAN (each bit is spent in exactly one scene)

| Bit (origin) | Scene | Who says or does it | What they know when they do |
|---|---|---|---|
| "Once." / Lindsay's "Hear him once. Then decide." (s4e04 smith_avenue_sunday) | cold_open | Kelsey (one finger) | Lindsay's rule; Wes does not know its source |
| *K - CALL MOM* (Bree's whiteboard) | cold_open (seen); smith_avenue_tuesday (done) | — / Kelsey | — |
| The letter's last line (c11 RECORD) | the_floor | Kelsey reads it aloud | She read it Sunday 4:05 |
| "When you want all of it, it's yours." (c4 YOURS) | the_floor | Kelsey quotes it | She has the text |
| The four-question sheet (back pocket; SERIES_CANON §1B) | the_floor | Wes takes it out | Her questions, his handwriting |
| "Most nights. Since before Christmas." (s4e03 HONEST) | the_floor | Wes, again; "I know. You told me." | Both know it was said |
| "He *stopped.*" / "When I said." (Kelsey to Lindsay, s4e04) | the_floor | Kelsey, to Wes's face for the first time | She saw him stop |
| Door-thanking ("Thank you!") | the_floor (the rug); the_den (stair rail); i_65 (car door) | Kelsey | Her bit; skipped at the cold_open door on purpose |
| The porch hug "inside joke" (s3e10 sink) | the_floor | Narration, once | Wes's own knowledge |
| Nov 14 (the Den, one punch, the tooth) | the_floor (c3) | Wes | Kelsey knows only "the knuckle" before |
| Tori's freeze (s4e04 brunch) | the_floor | Kelsey ("I'm unfreezing you.") | She is a pledge with a Big |
| Post-it treaty | the_loft | Bree (Article 4) | Roommate law |
| The lamp (s4e02) | the_loft | Kelsey ("No *lamp.*") | Beach week |
| "Captain" family | the_loft (LEAD only: "Captain's on the ladder") | Kelsey | Her coinages |
| The Hamilton, twenty turns, wound at night | the_loft | Wes, silently counting | Who else knows he counts (Caroline; the slip) |
| Bree's silence ("Hi, Bree." unanswered, s4e04) | the_loft | Bree: "Hi, Wes." | The weekend |
| "Zeta Chi" / Reid's text *told u. wrong idea. all good* | under_the_clock | Reid (text), Caroline ("Zeta Chi informs me") | Reid heard via Greek Row Tue morning |
| "Material support" / Lindsay's measurement look | smith_avenue_tuesday (the look only; "Material support" NOT reused) | Lindsay | — |
| The drunk call (Read east stair; hands in her hair) | the_cares_call | Wes, interior only (why "innocent" dies) | Only Wes and Caroline know it |
| The sweatshirt; Kilroy's dance; the breakfast photo | the_cares_call | Caroline (the hypothetical) | Public via the thread |
| Reid's "It's fine." (s4e04 cold_open, "Care. It's fine.") | the_cares_call | Caroline quotes the gist ("He said 'It's fine' to a photograph.") | She was on the call |
| Reid "She'll come around." (s4e04) → "Told you she'd come around." | last_of_march | Reid (his own callback) | He said it Sunday |
| Reid's burgers in March ("March. I'll do burgers."; m9 "Sure.") | last_of_march | Reid ("Last day. I said March.") | Wes said "Sure." |
| Sully's count (45 Mon → 51 Sun) | last_of_march (47); undefeated (48); others unshown | Sully | Day count |
| "your friend Caroline" (Kelsey, s4e02) | oven_mitts | Kelsey, once, corrected to "Caroline" | — |
| The cook knows her order (fixture) | oven_mitts | the cook; Kelsey notices | Public fixture |
| Kelsey's scarf (absent on the steps) | oven_mitts | Kelsey wears it again | — |
| "Commons, Tuesday and Thursday, twelve-fifteen. Set your watch." (thread → Kelsey on the steps) | undefeated | Kelsey: "I set my watch." | She quoted it Saturday |
| *Kelsey (Scoreboard)* contact name | undefeated | Kelsey renames herself | — |
| "As friends do." (Sully coined, s4e04) | glider_friday | Sully | The house's runner |
| The Kappa seat / the glider | glider_friday | Caroline sits | Public fixture |
| *DEN — EASTER?* / "I'll think on it. That ain't a no." | carmel_saturday | the whiteboard; Denny shows up (no line repeated) | — |
| "I can't bring nothing. I don't cook." | carmel_saturday | Denny arrives empty-handed (shown, not said) | — |
| "Then he can have Saturday." (bible §0.17) | carmel_saturday | **Teddy quotes Ellen** | Ellen said it |
| WHITLOCK, PRUITT & CO. statement; "You know the daughter." | carmel_saturday | Jim (not said again) | `jimMoney:'told'` |
| "Be good." / hand on the back of his neck (Ellen) | carmel_saturday | Ellen | — |
| Pam and Ellen talk on the phone | carmel_saturday | Ellen: "Pam said you two had a fight." | Pam heard Tue from Kelsey |
| "You're invited, dumbass." (Tyler, s3e10) | two_televisions | Tyler: "Invited." | He said it |
| "Easter." handshake (Travis, s3e10) | two_televisions | Travis, the handshake kept, no word | — |
| Easter card "THIS IS THE INVITATION" (s4e01) | two_televisions | Kelsey: "You brought the *invitation.*" | She made it |
| Brody asleep on his shoe (s3e06) | two_televisions (m10 AFTER road only) | Brody | — |
| Rick turned off Indiana-Minnesota (s3e08) | two_televisions | Rick does not turn this one off | — |
| Kelsey's third-person announcer voice | two_televisions | Kelsey ("Arnett Senior has left the couch") | — |
| "Night" from the door; lip-reading (Mamaw Jean) | two_televisions | Mamaw Jean | — |
| Crimson-and-cream socks "floors are cold" (s4e01 Part Two) | the_den | Kelsey: "Told you. Floors are cold." | Her gift |
| Peyton on the couch (Feb 21) | the_den | absent ("Peyton's with Linds. I checked.") | — |
| Mamaw Jean's checks the shirt back; "I'll look at it next time" (s3e06) | the_pew | Mamaw Jean: "Cold water. You listened." | She said she'd look |
| Sang in the Arnett pew (`pewHymn:'sang'`; Pam "Rick hasn't sung in thirty years") | the_pew (c10) | Wes; Mamaw "There he is." | Pam's line NOT repeated |
| Tyler late to the pew, left before the postlude (s3e06) | the_pew | Tyler stays this time | — |
| Mamaw Jean's eleven-word grace | the_ham | (count only) | — |
| "Mostly." (Pam's word) | the_ham (c11 MOSTLY road only) | Wes borrows it; Pam: "*Mostly.*" | Pam coined it |
| Foil plates labelled in marker (Pam) | the_ham | Pam: WES — EASTER — EAT THIS | — |
| "Scoreboard." on holidays (s3e05 ruling) | i_65 (c13) | Wes | Her ruling |
| "We're good?" / "I ask stuff twice" | i_65 | Kelsey asks once | — |
| *Corrections Desk* contact name | the_yard | the screen | — |
| The desk register (Statement / Received / Noted / Withdrawn) | two_oh_seven (texts); the_cares_call ("Noted.") | Caroline | — |
| "Goodnight, Kincaid." | the_cares_call; the_yard; tag | Caroline | Her sign-off (a fixture; allowed in more than one scene) |

**NOT to be used in E5 (spent or reserved):** Reid's "Care feels just terrible", "she'll be more careful", "Perception matters", "I'd bet you'll remember now", "It's still March", "Arnett loves a burger"; Pam's "Rick hasn't sung in that pew in thirty years"; Mamaw's "Well, that's not nice."; Cody's "You dry like a deputy"; Ellen's "The remark stands"; Lindsay's "Material support", "basically retired", "Hear him once"; Kelsey's "I'm not worried about anything anymore", "I believe you. That's the worst part." (E-later), "Is there a Vol. Two?"; Dani's "I told you so" (Apr 18); the slip ("twenty"); the gull (#6); the Read east stair (as a scene location); "Not yet."; the cornhole rematch ("I've been *practicing.*"); "Haven't Met You Yet" (E7); "You sing like a radiator"; Jim's "You know the daughter."; Denny "One at a time, Jimmy" (Jim's line; may not be aimed at Wes); "bud" from anyone but Kelsey to Wes.

---

## §4.6 WHO KNOWS WHAT, SCENE BY SCENE

| Scene | Wes | Kelsey | Caroline | Lindsay | Reid | Others |
|---|---|---|---|---|---|---|
| cold_open | That she'll hear him | The letter; his text "all of it" | Nothing of the hearing (c13 SAID) | Sent her ("Once.") | Nothing | Shayna: the letter's route |
| twelve_fifteen | Where he's going at 2:40 | — | **Not where he's going**; reads the watch checks | — | — | Hannah: the breakup (m11 TELL), not the hearing |
| the_floor | **He is not past it (`knowsNotPast`)**; the lie is a lie | **The Dani truth (WHOLE)**; Nov 14 (YES); the lie as truth | — | Her question, asked | — | — |
| the_loft | Lindsay sent the question | No rules; trusts him | — | — | — | Bree: they're back |
| under_the_clock | That Caroline learned it from Reid | — | **Reconciled (via Reid's text)**; nothing of the floor | — | They're back; "wrong idea" | Callie: the three of them, again |
| smith_avenue_tuesday | — | — | — | **The lie, secondhand**; banks it | — | **Pam: "a big fight they got through"** |
| the_cares_call | The drunk call (why "innocent" died) | — | Reid said "fine"; hears "innocent" die; hears him angry | — | — | — |
| last_of_march | What Reid doesn't know | — | — | — | "Told you she'd come around"; believes it | — |
| oven_mitts | The knife fight | Caroline's order is known | Kelsey's effort | — | — | The table: "sweet" |
| undefeated | — | — | — | Likes the post (m6 REPLY road) | — | Jordyn: the lunch |
| glider_friday | — | Driving home | Easter plans both sides | Driving | — | Sully: "As friends do." |
| carmel_saturday | Jim's statement "reads fine"; (ASK) "land"; **the family knows "a big fight"** | — | — | — | — | Ellen: the fight (from Pam); Denny: Kelsey (KELSEY road) |
| two_televisions | Butler | — | — | — | — | Travis: "a big one" |
| the_yard | **He asked for secrecy** | Sees him take a call; asks nothing | **He asked for secrecy**; no window | — | — | — |
| the_den | **Lindsay heard the lie** | Told Lindsay; told him she did | — | — | — | Mamaw Jean: asleep (her door shut) |
| two_oh_seven | Two hours of texts after Kelsey went up | **Nothing of it** | Two hours of texts | — | Nothing | — |
| the_pew | — | — | — | **The details**; happy | — | Family: "a big fight" |
| the_ham | — | — | — | — | — | Pam: he didn't finish |
| i_65 / tag | Easter was the best weekend of his year (true) | "We're good." | That it was the best weekend; "Good." | — | — | — |

---

## §5 CARRY-FORWARD

### 5.1 Flags out (new; no collisions — grepped `game/episodes`, `save_after_s4e04.md`, SERIES_CANON)
- Choice flags: `s4e5Dani` ('whole'|'partial'), `s4e5Lie` ('plain'|'light'|'heavy'), `s4e5Nov14` ('yes'|'notyet'), `s4e5Night` ('lead'|'follow'), `s4e5Denny` ('kelsey'|'friend'), `s4e5Statement` ('ask'|'let'), `s4e5Ellen` ('true'|'short'), `s4e5Butler` ('for'|'against'), `s4e5Ask` ('plain'|'desk'|'broken'), `s4e5Hymn` ('sing'|'mouth'), `s4e5Towel` ('thanks'|'mostly'|'quiet'), `s4e5Mamaw` ('answer'|'joke'), `s4e5Good` ('good'|'better'|'scoreboard'); minors `s4e5Hannah`, `s4e5Coffee` ('go'|'skip'), `s4e5Informed`, `s4e5Sully`, `s4e5Fools` ('keep'|'change'), `s4e5Wall`, `s4e5Reid`, `s4e5Teo`, `s4e5StateLine`, `s4e5Brody`, `s4e5Drawing` ('stubs'|'wallet'), `s4e5Pew`, `s4e5Opener`.
- Story flags: **`knowsNotPast:true`** (bible-reserved; first set), **`knuckleWhole`** (c3 YES only; bible-reserved), **`easterSplit:true`** (bible-reserved), `lindsayHeardLie:true`, `wesCaresSeed:true`, `secrecyAsk:true`, `longTexts:true`, `noTerms:true`, `s4e5WesCount:2` (Caroline's "Wes" this episode; S4 total 6), `s4e5CarolineCount:1` (Wes's "Caroline" to her; S4 total 2).
- **Counters deliberately incremented:** `calls.count` +6 (63 → 69). `lindsay.vouch` +1 to its cap (5).

### 5.2 Stat line out (canon)
Kb **27**, Kt **16**, Kf **16**, Kl 21; vouch **5**; Cb **22**, Ct 21, Cr **21**, Cj **13**; Want **14**; belief 2; pastIt 6 (frozen), cameBack 7; calls **69**; radar 7; sully 18; teo 13; dani 9/18/11; hannah 15/15; strickland 18; whitney 9. All inside S4 caps.

### 5.3 Carry-forward table (to E6 "Friends")
| Item | State out of E5 | E6 use |
|---|---|---|
| The lie | Said; works; Lindsay banked it; Wes knows Lindsay heard it | Underneath the double date; E10 cost [SEALED] |
| `knowsNotPast` | set; `pastIt` frozen 6 | Narration never again writes him "past it" |
| The wrist tell | live in every Kelsey scene | continues |
| No terms | Kelsey trusts; asks nothing about calls | The calls go on most nights; the double date is the third forced Caroline-Kelsey evening in eight days (Wed, Thu, Wed) |
| Calls | #69 Sun; next #70 | E6 counts from 70 |
| Secrecy ask | made once; no window found | not repeated in E6 as new; it is now a thing he has done |
| The long text exchange | `longTexts` | Never referred to by either |
| "Wes cares" seed | planted; unexplained | grows later; never explained in S4 |
| Reid | "Told you she'd come around" spent; texts spent | **E6 Tue Apr 6 lunch joke: the bible's "Caroline felt just awful… She'll be more careful" is VOID (Q5: "felt awful" was used in E4 as "Care feels just terrible").** E6 Reid uses only the cliché ("Girls get emotional…"), "Pays to be careful how things look, Brother K" (new wording; not "Perception matters"), the bet/clap/laugh, and must find a NEW closing line. Flag to the E6 showrunner. |
| Caroline knows | they are reconciled (from Reid); nothing of the floor | — |
| Sweatshirt | still at Read; never mentioned | by absence until the user's garment beats |
| Kelsey's contact name | *Kelsey (Scoreboard: Undefeated)* on KEEP | E6 texts use it |
| Facebook | status unchanged since January; her April Fools' wall post | — |
| A-D-Tau | Tori's calendar freeze lifted "because Kelsey says so"; the dislike stays (Jordyn, Callie watching) | Moms' Weekend list tag (E6) |
| Arnetts | Kf 16; the family's version "a big fight they got through"; Pam noticed the plate | Moms' Weekend dinner (E7) |
| Jim | statement read; ASK → "land" said once | §6.2 next step E11 |
| Denny | came Saturday; the board's question mark crossed out | marina with Tack (bible May 1) |
| Sully | 51 on Sun Apr 4 | 52 Mon Apr 5 |
| Hannah | Mon Mar 29 number sent ("2." canon) | next Monday Apr 5 |
| Dani | not on page; no bad coffee before Apr 12 | holds |
| Butler | in the final Mon Apr 5 vs Duke (E6 cold open) | — |
| Held/unspent | the slip ("twenty"); the gull (#6); the Read east stair; "Not yet."; the cornhole rematch; Dani's "I told you so" | unchanged |
| Touches / hugs | 6 / 3 | unchanged |

### 5.4 Who knows what (after E5)
- **Kelsey:** the Dani truth (WHOLE); Nov 14 (YES; not how he got out); the lie as truth; "most nights" (again); that Lindsay approved. Not: the calls' hour, the cares call, the secrecy ask, the texts, the porch (E4), the drunk call.
- **Lindsay:** the lie, secondhand; the fight's details. Not: anything after.
- **The Arnetts (except Lindsay) and the Kincaids:** "a big fight they got through".
- **Caroline:** reconciled (Reid); his answer to the hypothetical (and that "innocent" died); the secrecy ask. Not: the floor, the lie, Lindsay's question.
- **Reid:** they're back; "wrong idea"; nothing else.
- **Hannah:** the breakup; a Monday number.

### 5.5 Open items for the room
- **Ledger corrections (for the continuity editor):** KNOWLEDGE_LEDGER S4E04 entries still carry canon-expectation values in places (c4 ALONE; "Thanks, Shayna"; "Get home safe"; "Yeah. I'll remember."; "Monday." to Hannah; TOLD). **The save is YOURS, NOD, "Let me walk you", LAUGH, TELL, SAID.** SERIES_CANON §1 Method lists the S4E04 canon-expectation forks; resolve to the save.
- **Bible misquotes:** Tyler's "dummy" (page: "dumbass"); Kenzie's drawing (Brody's).

---

## §6 WORD TARGETS (≈31,000)

| Scene | Words |
|---|---|
| cold_open | 700 |
| twelve_fifteen | 1,100 |
| the_floor | 4,000 |
| the_loft | 2,300 |
| under_the_clock | 1,200 |
| smith_avenue_tuesday | 900 |
| the_cares_call | 2,000 |
| last_of_march | 700 |
| oven_mitts | 2,000 |
| undefeated | 1,700 |
| glider_friday | 1,100 |
| carmel_saturday | 2,200 |
| two_televisions | 2,400 |
| the_yard | 1,100 |
| the_den | 1,800 |
| two_oh_seven | 1,700 |
| the_pew | 1,500 |
| the_ham | 1,700 |
| i_65 | 900 |
| tag | 500 |
| **Total** | **≈31,500** (one path) |

---

## §7 ERA AND PHONE NOTES
- **Wes:** iPhone 3GS (black); SMS in threaded bubbles; contacts *Kelsey (Scoreboard)* → *Kelsey (Scoreboard: Undefeated)* (Thu), *Corrections Desk*. Battery matters at 2 AM (11%; charger behind the couch).
- **Caroline:** BlackBerry Bold, punctuated, capitalized texts; red light; the desk register.
- **Kelsey:** blue flip phone (razr), lowercase, T9-short; ringtone "Hey, Soul Sister" for him.
- **Lindsay, Bree, Sully, Hannah, Tori, Jordyn:** flip phones, lowercase. Sully: number + period.
- **Reid:** white iPhone; lowercase "told u".
- **Facebook (2009-10 layout):** wall posts; "like" on posts exists (used in S4E03); relationship status line under the name with a blue link to the partner; **no status edit happens in E5**; a change would have appeared in the feed (E4's road) — not relevant on canon.
- **TV:** CBS for the Final Four (V). A second TV in the kitchen a beat behind the living room (texture; no technical claim).
- **No iPad on the page except as a news item** (Sat Apr 3: Teddy, at lunch, mentions people lined up for it since dawn; V: on sale 9 AM, Apple stores and Best Buy; Wi-Fi model only). Optional; writers may cut.

## §8 NEEDLE-DROPS (titles only; no lyrics, ever)
- **"Need You Now" (Lady Antebellum).** Single released Aug 11, 2009; album Jan 26, 2010 (V). Franklin kitchen radio, Sat Apr 3, ~5:30 PM (`two_televisions`).
- "Hey, Soul Sister" (Train) as Kelsey's ringtone (established; no new placement).
- No other new songs. "Haven't Met You Yet" held for E7.

## §9 VERIFIED CALENDAR
| Date | Fact | Status |
|---|---|---|
| Mon Mar 29, 2010 | Kelsey's hearing after her 1:00 (page canon, `kelseyHearing:'mon-after-1'`) | canon |
| Thu Apr 1, 2010 | April Fools' Day is a Thursday (calendar arithmetic from Mon Mar 29) | V |
| Sat Apr 3, 2010 | iPad (Wi-Fi) on sale in the US, 9 AM, Apple stores and most Best Buys (Apple press release Mar 29, 2010) | V |
| Sat Apr 3, 2010 | **Butler 52, Michigan State 50**, NCAA Final Four semifinal, **Lucas Oil Stadium, Indianapolis**; **tip 6:07 PM EDT, CBS**; Nored 2 FTs for 52-49 with 6 s left; Lucious's intentional miss, **Hayward's rebound with 2 s left**; Butler had one field goal in the last 12:18; Butler shot 15-for-49 | V |
| Sat Apr 3, 2010 | Duke vs West Virginia, second semifinal, ~8:47 PM EDT (40 min after game 1), CBS; Duke won 78-57 | V (time approximate; one source says 7:47; use "after the first game") |
| Sun Apr 4, 2010 | Easter Sunday | V |
| Mon Apr 5, 2010 | Final: Duke 61, Butler 59 (E6) | V (bible) |
| Apr 2010 | Indianapolis area: 2nd-warmest April on record (NWS/MRCC summary); **daily highs for Mar 29–Apr 4 NOT verified** | V (month) / **weather by adjective only on the page: "warm for April"**; no numbers, no storms |
| Good Friday Apr 2 | IU classes in session: **NOT verified** | off the page (Kelsey leaves "after her last class") |
| IU spring 2010 calendar beyond page canon | NOT verified | off the page |
| Facebook relationship-status mechanics 2010 | linked status shows on both profiles; changes post to the feed (general, M) | only "unchanged" is on the page |
| "Need You Now" | single Aug 11, 2009; album Jan 26, 2010 | V |
| Mar 31 sunset/time-of-day light | not verified | "still light at seven" by adjective only |

## §10 PLANTS [SEALED]
Budget: **one** (bible §6.2).
- **Jim reads Whitlock, Pruitt's written statement:** "It reads fine. That's what bothers me." On ASK, "land" is said once ("It holds land, mostly."). Nothing else. (The bridge loan & land deal; the Monroe County parcel; Big Tom's company: none on the page.)
- **Nothing else sealed advances.** No Sean (name not used in E5), no Frankie, no Whitney *3/9.*, no Strickland on the page, no Hutch, no P30/#11. Caroline's interior never written.

## §11 AUDIT CHECKLIST (every item of the user's E5 answers + standing rules)
| # | Item (source) | Where | Check |
|---|---|---|---|
| 1 | Cold open Mon 2:40 PM Teter, letter in hand, "Once." | cold_open | ☐ |
| 2 | She hears him out on the letter's terms (not "answering its questions") | the_floor | ☐ |
| 3 | Her questions answered straight, in order; frequency "Most nights. Since before Christmas." | the_floor | ☐ |
| 4 | Whole truth about Dani (Dani ended it over Caroline; he was afraid it would happen again) | the_floor c1 | ☐ |
| 5 | **Q1/Q2: Lindsay told her to ask one thing: why not her?** | the_floor | ☐ |
| 6 | **THE LIE** ("If I'd wanted to be with Caroline like that, I would be. I wouldn't be with you."), plus he loves her; register-only major | the_floor c2 | ☐ |
| 7 | He knows it as he says it; first knowing big lie; how easy it was; narration explicit ONCE | the_floor | ☐ |
| 8 | The porch-hug "inside joke" corrected ONCE | the_floor | ☐ |
| 9 | "Kelsey means I'm past it" breaks; `knowsNotPast`; pastIt frozen | the_floor | ☐ |
| 10 | It works; eases her; answers Lindsay too | the_floor; smith_avenue_tuesday | ☐ |
| 11 | Nov 14: the stairs and the punch, not the why | the_floor c3 | ☐ |
| 12 | **Q3: NO TERMS.** "I don't want rules. I want to trust you."; calls weigh more on him | the_floor | ☐ |
| 13 | Make-up night Monday [X] heat 5, graphic, dramatized | the_loft | ☐ |
| 14 | **Q4: calls unchanged** all week; no 11:30 hour; Kelsey never asks; the lie under every one | the_cares_call; undefeated; glider_friday; the_yard; tag | ☐ |
| 15 | Reid's Tue text to Caroline *told u. wrong idea. all good*; Reid falsely rewarded | under_the_clock | ☐ |
| 16 | **Q5: Reid in person ONLY "told you she'd come around"**; no "Care feels terrible", no "more careful" | last_of_march | ☐ |
| 17 | **Q6: the cares call**: distaste for Reid not caring; the hypothetical; "completely inn—"; she pushes; defensiveness + anger; she likes it; never explained | the_cares_call | ☐ |
| 18 | Good week, strong, very good; the speed is the point | the_loft → glider_friday | ☐ |
| 19 | **Q7: Wed dinner duet**, compliments, finishing small talk, laughing too long; table thinks sweet; knife fight in oven mitts | oven_mitts | ☐ |
| 20 | Thu Commons lunch with Kelsey | undefeated | ☐ |
| 21 | April Fools' rename *Kelsey (Scoreboard: Undefeated)* | undefeated m5 | ☐ |
| 22 | Daily sightings with Caroline continue (Mon, Tue, Wed, Thu, Fri; weekend by phone) | all week | ☐ |
| 23 | Facebook beat (re-thought: status never changed; wall post) | undefeated m6 | ☐ |
| 24 | Carmel lunch: Denny, Ellen, Jim; Jim's statement "It reads fine. That's what bothers me." | carmel_saturday | ☐ |
| 25 | Franklin: Butler 52-50 on two TVs; Mamaw "That Hayward boy needs a sandwich." | two_televisions | ☐ |
| 26 | "Need You Now" on the Franklin kitchen radio | two_televisions | ☐ |
| 27 | **Q8: the Saturday call = the secrecy ask**; first time he arranges secrecy; no time found | the_yard c9 | ☐ |
| 28 | The long text exchange after both houses sleep (Sat → Easter morning) | two_oh_seven | ☐ |
| 29 | Den couch [X] heat 4, hushed; socks; Mamaw Jean's door; sequenced before the texts | the_den | ☐ |
| 30 | Easter pew; Lindsay squeezes Kelsey's hand then his | the_pew m12 | ☐ |
| 31 | Lindsay knows the details; family knows only "a big fight they got through" (a better sign) | smith_avenue_tuesday; carmel_saturday; two_televisions; the_ham | ☐ |
| 32 | The ham; Pam's dish towel "Whatever it was, I'm glad." | the_ham c11 | ☐ |
| 33 | He cannot finish a meal; Pam notices | the_ham | ☐ |
| 34 | Tyler's invitation pays (page wording "dumbass" not repeated: "Invited.") | two_televisions | ☐ |
| 35 | Tag: he doesn't say best weekend; she asks; he says it; "Good." It is. (late call, no special hour) | tag | ☐ |
| 36 | Monday coffee rationalization "I said I wouldn't stop, so I'm not stopping" (sincere, uncorrected) | twelve_fifteen | ☐ |
| 37 | Caroline does not know about Monday (c13 SAID) until Reid's text | twelve_fifteen; under_the_clock | ☐ |
| 38 | Sweatshirt not returned (by absence) | twelve_fifteen | ☐ |
| 39 | Hannah's Monday number Mar 29 (never 6) | twelve_fifteen m1 | ☐ |
| 40 | No Kelsey-Dani material | all | ☐ |
| 41 | Hannah: nothing physical | all | ☐ |
| 42 | No Wes/Caroline kiss; nobody says love to Caroline; no plain "I'm sorry" from Caroline; no confession; "more to say" unpaid | all W/C | ☐ |
| 43 | Kelsey says "I love you"; Wes says it to Kelsey only | the_floor; the_loft; glider_friday text | ☐ |
| 44 | Lambda Nu treats Caroline like his girlfriend too (the cook; Kappa seat; "As friends do.") | oven_mitts; glider_friday | ☐ |
| 45 | Mutual jealousy small and dry; no fights | oven_mitts; undefeated | ☐ |
| 46 | Caroline "Kincaid" default; "Wes" ×2 (S4 6); Wes "Caroline" ×1 (S4 2) | the_cares_call; two_oh_seven | ☐ |
| 47 | Wes reads Caroline correctly about Reid (interior runner): on the cares call he hears that "fine" was what she needed and not what she wanted | the_cares_call | ☐ |
| 48 | No either-or narration; per-choice versions | all | ☐ |
| 49 | Knowledge rule: nobody repeats their own joke as new; §4.5 NOT-to-use list honored | all | ☐ |
| 50 | SEALED: Sean's role, Frankie, leads §10, the land deal beyond "land" once: absent | all | ☐ |
| 51 | All 18+; Nora (16) and Teddy never near sexual framing; Brody/Kenzie children only as children | carmel_saturday; two_televisions; the_ham | ☐ |
| 52 | Stats within caps; clamps on every fx | §0.1 | ☐ |
| 53 | Kelsey's interior never written; Caroline's interior never written; [ext] scenes exterior | all | ☐ |
| 54 | Kelsey never says "Kincaid" or "Carmel"; "Wes" from her only when serious | all Kelsey | ☐ |

## §12 HAND-OFF

| Group | Scenes | Tier-1 | Model | Note |
|---|---|---|---|---|
| **A · The Desk** | under_the_clock, the_cares_call, the_yard, two_oh_seven, tag | yes | **Fable** (this run: Opus) | Reid's text [ext] and "Zeta Chi informs me"; **the cares call verbatim to Q6** ("inn—"; "Wes."; "It is not the same thing, Caroline."; she likes it, unexplained); **the secrecy ask** (c9 wording-only; no window; "Then when the houses are asleep."); **the long text exchange** after Kelsey has gone up (2:07-4:12 AM; m13; *Go to sleep, Wes.*); tag "Good." |
| **B · Kelsey** | cold_open, the_floor, the_loft, smith_avenue_tuesday, the_den | yes | **Fable** (this run: Opus) | "Once."; the letter's terms; her questions in order; Dani truth (c1); **Lindsay's question and THE LIE** (c2, register only; narration explicit once; hug corrected once); Nov 14 (c3); **no terms**; the loft [X] heat 5 (c4 two versions); Lindsay hears the lie [ext]; Pam "a big fight"; the den [X] heat 4 hushed and "She said 'okay' like it was a verdict." |
| **C · Franklin and Carmel** | carmel_saturday, two_televisions, the_pew, the_ham, i_65 | yes (Kelsey present) | Opus | Easter split; Denny (c5); Jim's statement, the one plant (c6); Ellen's driveway (c7); "Invited."; "Need You Now"; Butler 52-50 on two TVs (c8, m10, m11), Mamaw's sandwich line; the pew (c10, m12); the ham, the plate he can't finish, Pam's towel (c11), Mamaw's intentions (c12); "We're good?" (c13). |
| **D · The Good Week** | twelve_fifteen, last_of_march, oven_mitts, undefeated, glider_friday | yes (Wes/Caroline; Kelsey) | Opus | Hannah's number (m1); the Monday coffee and its rationalization (m2), the sweatshirt by absence; Reid's "Told you she'd come around." only (m4, m7); **the oven-mitts duet** (m8); April Fools and the Thursday lunch (m5, m6); the glider and "As friends do." (m9); calls #65-#67 recalled in one sentence each. |

**Seams.**
- **B → D → B (Mon):** `cold_open` ends on the card *Two hours earlier.* `twelve_fifteen` ends 12:58 with Wes leaving the Commons (GO) or with the cold coffee (SKIP); its last image hands back to the Teter door at 2:44 (B picks up "Once." again in one line, not re-staged).
- **B → B → A → B → A (Mon-Tue):** `the_floor` ends 4:40 (chapter at seven). `the_loft` runs 9:48 PM to Tue 7:05 AM (Bree's "Hi, Wes."). A's `under_the_clock` (Tue 11:04 AM / 12:15). B's `smith_avenue_tuesday` (5:30 PM). A's `the_cares_call` (Tue night, 12:14 AM Wed). **Kelsey's walk to Teter at 11:40 PM Tue is A's first line; B does not stage it.**
- **D (Wed-Fri):** `last_of_march` 5:12 PM → `oven_mitts` 5:45 PM (same evening; the burger plate is carried across Jordan into the dining room). **D owns calls #65-#67 as one-sentence recalls; A owns #64, #68, #69 as staged calls.**
- **D → C (Fri → Sat):** `glider_friday` ends with #67 at 11:58 PM Fri. `carmel_saturday` opens 11:10 AM Sat.
- **C → A → B → A → C (Sat night-Sun):** `two_televisions` ends ~10:30 PM as Duke finishes. A's `the_yard` 10:40-10:52 ("I'll text you."). B's `the_den` 1:00-1:48 AM (his phone silent and face down; he has not texted). A's `two_oh_seven` opens at 2:07, 19 minutes after her door. C's `the_pew` opens Sunday at 8 AM ironing (three hours' sleep). **Nobody contradicts: Kelsey never sees the texts; Wes never texts before 2:07.**
- **C → A:** `i_65` ends 6:25 PM at Teter. `tag` 11:52 PM.
- **Counts:** only A writes "Wes" from Caroline (cares call; 4:12 AM text) and Wes's "Caroline" (cares call). D and C never.
- **The lie's narration** (explicit) is B's alone, once. Every other group plays it only in the body (wrist; the plate).

*End of the S4E05 beat sheet. Sealed.*
