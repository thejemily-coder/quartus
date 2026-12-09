# S4E06 "Friends" — BEAT SHEET [SEALED]

**Bible E6 "Friends" (public title and sealed working title agree). Mon Apr 5 – Thu Apr 8, 2010. A shot that rims out, a pitch at lunch, a study group, a post that prints what it can prove, a dinner with a toast, a walk. About 29.5k words read on one path (ceiling 33k).**
- The episode opens Monday at 11:18 PM in the Lambda Nu TV room with 3.6 seconds on a clock in Indianapolis.
- It closes Thursday night on a corkboard in the A-D-Tau front hall: *Moms' Weekend dinner Sat 7PM — Arnett +3 (Pam, Jean, Lindsay) + WES.*
- END OF EPISODE SIX. Next: "Formal." (public row 7, `season4_shape_PUBLIC.md`).

**Title check (reported).** `season4_shape_PUBLIC.md` row 6 reads "Friends", Apr 5-8 ("A TV room, the Commons, a restaurant on the square"; one-liner "A buzzer-beater that isn't, and a toast."). S4E05's end card (`game/episodes/s4e05.js`) reads "END OF EPISODE FIVE. Next: “Friends.”" The bible §7 heading reads E6 "Friends". **No disagreement.** The public "Worlds" column does not list Wells or Teter; that is a spoiler-safe omission, not a conflict.

**Discrepancies found while reading (reported; this sheet follows the save and the latest DECISIONS):**
- **SERIES_CANON §1 "Method" and parts of KNOWLEDGE_LEDGER's S4E05 entries still carry E5's canon-EXPECTATION values.** The save (`save_after_s4e05.md`) says: **c4 LEAD** (not FOLLOW); **m3 "Reid told you before I did."** (not "We are."); **m4 "47. Still proud."**; **m7 "Sure did."** (Reid: "That's my—" and stops himself; not "You did."); **m11 WALLET** (Brody's drawing is in Wes's wallet, NOT in STUBS); **c9 DESK** ("Does the desk have an opening this weekend? Off the record."); **m13 *Desk open?*** (not *Asleep.*); **c13 "Better than good."** (Kelsey: "Don't get *cocky.*"; "Scoreboard."/"That's *allowed.*" was NOT said on canon). E6 is written on the save. The continuity editor corrects SERIES_CANON §1 and the ledger (CORRECTIONS LOG).
- **Bible §7 E6 "A (Reid's joke)" is spent** (S4E04 and S4E05 used every line). Per Q1 it becomes the double-date pitch plus one new cliché.
- **DECISIONS Q3 is superseded by Q3 REDO.** The HOLD draft is not opened and gets no new line. Owen is asked and declines.
- **"Ask me in the fall" (S3E08) is about RUSHING LAMBDA NU** ("your thing. The house."). It is never a reason for the hold, never about the story. On the page Owen himself keeps the two apart (see `owen_says`).
- **Simone† has never been on the page.** The bible calls her "a regular now"; E6 is her first appearance and plays it that way (she and Wes have crossed at a Banneker sign-in sheet; `banneker1`, `isaiahMondays:'yes'`).
- **The Tuesday group has not met since before break.** S4E03's Wells scene (Tue Mar 23) was Wes and Caroline alone at the west windows; Mar 30 was not staged; Lincoln has no line at Wells in S4. This sheet makes that lapse a FACT Lincoln reports (he sat at the old table in the bound periodicals, alone, twice). It is the on-page reason Caroline reconvenes the full group.
- **Not verified, kept off the page:** the page count of the health-care law; the 2010 name of IU's student-discipline office (use "the Dean of Students' office", already page canon); Tallent's April 2010 menu beyond "local, seasonal, a tasting menu" (the duck is user canon and stays generic); Bloomington's daily weather (adjective only); the exact tip time (see §9).

**STANDING RULE.** Written for the PLAYER'S CANON PATH only (`save_after_s4e05.md`). No scene hedges for a choice the player did not make in S1-S4E05. No either-or narration (STYLE RULE): where a choice inside this episode changes a later paragraph, write separate `if` versions. **Every choice inside this episode is written in full on every road.** The user's E6 staging (DECISIONS "S4E05 AIRED; S4E06 ROUND", Q1, Q2, Q3 REDO, Q4-Q8) wins over bible §7 E6 wherever they differ; §1 lists the differences.

**What the player did in S4E05, as it touches E6:**
- **THE LIE, PLAIN:** "If I'd wanted to be with Caroline like that, I would be. I wouldn't be with you. I'm with you. I love you. I've meant it every time." It worked. `knowsNotPast`. Lindsay banked it (`lindsayHeardLie`); Wes knows she heard.
- **Told Kelsey:** Dani's whole reason; Nov 14 (the stairs, one punch, the tooth; not who held his watch). **No terms** (`noTerms`): "I don't want rules. I want to trust you."
- **LEAD** on the ladder (Mon night).
- **"Reid told you before I did."** → "Zeta Chi is quick. The desk is not offended." **"Sure did."** to Reid → "That's my—" (he stopped).
- **"That was something."** to Teo → "...Yeah." Teo knows.
- **Contact kept:** *Kelsey (Scoreboard: Undefeated)*. Wall post liked.
- **"Text me from the state line."** → *Illinois. It has not improved.*
- **The cares call (#64):** "completely inn—"; "It is not the same thing, Caroline."; then **"The correspondent has a correction to file… On Monday I told Kelsey something that wasn't true. About you. Sort of about you. You should hear it. What I said, and that it wasn't true. You're owed both of those." / "But not today."** Caroline: "The desk will hold the space. Front page." / "It does not hold space indefinitely, Kincaid. That is not what space is for." (`owedCarolineTheLie`).
- **The secrecy ask, desk register:** "Does the desk have an opening this weekend? Off the record." No window. 2:07 AM *Desk open?* → *The desk never closed.* → to 4:12 AM (*Go to sleep, Wes.*).
- **Franklin:** Denny told about Kelsey; Jim asked ("It holds land, mostly."); "mostly my fault" to Ellen; catch with Brody; Butler; **the drawing in his wallet**; sang; squeezed Lindsay's hand; "To be good to her, ma'am."; "Thank you, ma'am."; **"Better than good."**

---

## §0 HEADER

```js
CC.registerEpisode({
  id: 's4e06', season: 4, number: 6,
  title: 'Friends',
  subtitle: 'April 5 – 8, 2010',
  airDate: '2010-04-05',
  era: { phone: 'iphone3gs', social: 'fb2009',
         phones: { caroline:'blackberry', reid:'iphone3gs', kelsey:'razr', bree:'razr', lindsay:'razr',
                   isaiah:'razr', sully:'razr', hannah:'razr', teo:'razr', lincoln:'razr', owen:'razr' } },
  previously: [ /* 8 lines; the assembler copies each VERBATIM from game/episodes/s4e05.js */
    '“If I’d wanted to be with Caroline like that, I would be. I wouldn’t be with you. I’m with you. I love you. I’ve meant it every time.”',
    '“I don’t want rules. I want to trust you. So I’m going to.”',
    '“Told you she’d come around.” “Sure did.”',
    '“On Monday I told Kelsey something that wasn’t true. About you. Sort of about you.” “But not today.”',
    '“The desk will hold the space. Front page.”',
    '“Does the desk have an opening this weekend? Off the record.”',
    '“What are your intentions, honey?” “To be good to her, ma’am.”',
    '“We’re good?” “Better than good.”'
  ],
  castIntro: ['wes','kelsey','caroline','reid','lincoln','owen','ruthann','colin','isaiah','simone'],
  start: 'cold_open'
});
```
(Use the cast ids registered in s4e01-s4e05. `simone` is the only new id. Check Lincoln's and Owen's phone skins against earlier headers; default `razr`.)

**Previously:** eight lines, all on-screen S4E05 moments of the canon save. Nothing sealed; no drunk call; no call count; no *3/18.*

**Cast bios** (canon save; spoiler-free; no hedging):
- **Kelsey:** "Alpha Delta Tau. Franklin. Undefeated, according to your phone. She said she didn't want rules. Formal is Friday."
- **Caroline:** "Kappa Rho. A chair on a porch, a table at Wells, and a space on the front page she is holding for a correction."
- **Reid:** "Zeta Chi. Caroline's boyfriend. Knows everybody's calendar. Has made a reservation."
- **Lincoln:** "Next door on 4 North. Chaperone of record. Owes your father $600 at forty a month and has never been late on purpose."
- **Owen:** "Third floor. Remembers up to nine. Said it once, in February, to the person it goes to. Keeps track of what month it is."
- **Ruth Ann:** "Caroline's roommate. Nursing. Brings her own chair."
- **Colin:** "The chair. Wisconsin in the fall. Has a binder."
- **Isaiah:** "Your roommate. Loyalty and arithmetic."
- **Simone:** "A junior. Social work. Thursdays at Banneker. Calls him Booker."

### §0.1 Meter caps and stat envelope (the engine does not clamp; every fx carries its clamp)

S4 caps: romance 30; other 0-N meters 25; `wes.want` −20..+20 (stays **14**; bible grants nothing in E6); `wes.belief` −5..+5 (stays 2); `reid.radar` stage cap 9 (stays 7).

| Meter | In | Movement | Out (canon expectation) | Cap |
|---|---|---|---|---|
| kelsey.bond | 27 | +0 (bible: next +1 is the formal, E7) | **27** | 30 |
| kelsey.trust | 16 | +0; +1 only on ★c8 TO KELSEY | **16** | 30 |
| kelsey.family | 16 | +0 | 16 | 25 |
| kelsey.ledger (hidden) | 21 | +1 on ★c1 PORCH; +1 on m8 THE TIE | **21** | 25 |
| caroline.bond | 22 | +0 (bible: next +1 is E7) | **22** | 30 |
| caroline.trust | 21 | **+1 `one_am` (fixed: her one plain line)** | **22** | 30 |
| caroline.tension | 21 | +0 (bible: next +1 is E7) | **21** | 30 |
| caroline.jealous | 13 | +0 | 13 | 25 |
| wes.want | 14 | +0 | **14** | ±20 |
| calls.count | 69 | **+3, deliberately incremented:** #70 `seventy` (Mon night); #71 `seventy_one` (Tue night); #72 one-sentence recall closing `four_north` (Thu night). **Wed has no call** (the walk). | **72** | counter |
| lincoln.bond | 17 | +1 `wells_tuesday` (fixed) | **18** | 25 |
| owen.trust | 11 | +1 on ★c4 STRAIGHT or THE OUT (HER WORDS +0) | **12** | 25 |
| colin.bond | 12 | +1 `the_binder` (fixed) | **13** | 25 |
| wes.politics | 1 | c6: WINDOW +0 / ASSUMPTIONS +1 / CONCEDE −1 | 1 | ±10 |
| reid.radar; strickland.grudge; isaiah.bond; sully.bond; dani.*; hannah.* | 7; 18; 13; 18; 9/18/11; 15/15 | +0 | same | — |

**Clamp templates:**
```js
s['caroline.trust'] = Math.min(30, (s['caroline.trust']||0) + 1);
s['kelsey.trust']   = Math.min(30, (s['kelsey.trust']||0) + 1);
s['kelsey.ledger']  = Math.min(25, (s['kelsey.ledger']||0) + 1);
s['lincoln.bond']   = Math.min(25, (s['lincoln.bond']||0) + 1);
s['owen.trust']     = Math.min(25, (s['owen.trust']||0) + 1);
s['colin.bond']     = Math.min(25, (s['colin.bond']||0) + 1);
s['wes.politics']   = Math.max(-10, Math.min(10, (s['wes.politics']||0) + 1));
s['calls.count']    = (s['calls.count']||0) + 1;   // three times in E6
```

**Touch ledger (S4):** in at **6**; E6 adds **none** (the walk is hands-off; the half-sheets pass paper, not fingers). Hugs stay **3**. **Late walks:** in at 2; `one_am` is **#3**.
**Caroline's "Wes":** S4 total in at 6. E6 **+1**, in `one_am` only (her one plain sentence). **S4 total 7.** Everywhere else "Kincaid".
**Wes's "Caroline" to her face:** S4 total in at 2. E6 +0, or **+1 only on c12 GOODNIGHT** (`s4e6CarolineCount`).

---

## §1 HOW THE SAVE AND THE USER BEND THE BIBLE

| Bible §7 E6 | This sheet | Why |
|---|---|---|
| A: Reid's joke in full at Tue lunch | **The double-date pitch + ONE new cliché** ("Happy wife, happy life…"); Kelsey and Caroline both at the table | Q1; spent lines |
| Major 2 Reid's joke (laugh/correct/nothing) | c2: how Wes takes the cliché | Q1 |
| Major 3 tell Caroline about the joke | Cut (she is sitting there). Replaced by **c4, how he asks Owen** | Q3 REDO |
| — | **Wells, full group, Lincoln central; half-sheet Items under the table** | Q2; REVIVE THREADS |
| — | **The Fifth Paper: Owen asked, declines; the process post; HOLD untouched** | Q3 REDO |
| — | **The health-care banter on call #71** | Q4 |
| Major 6 let Reid order / order himself | Reid orders on every road ("trust me"); c7 is Wes's wording | user staging |
| Major 8 restroom: ask Kelsey after | kept (c9); **"Girl stuff." on both roads; he never learns** | Q5 |
| "Kelsey [X] (she holds on too hard)" | **The cost only in her body; the wrist, even asleep; he eases it out to go** | Q8 |
| Major 10 the walk (take it / not) | The walk happens on every road (user beat). The choice is at Read's door (c12) | Q6 |
| Major 11 "The duck was good." (the only line) | The duck stays; then **"I lied about us"**; her **desk ruling**; **one plain line** | Q6, Q7 |
| Major 5 what Wes wears | demoted to minor m8 | budget |
| C: binder, Simone, Strickland's window | kept; the window is folded into the walk home from Wells | LENGTH rule |
| Plants: none | none | §6.2 |

---

## §2 BRANCH MAP

Linear spine; no scene is skipped on any road. Forks are inline (option.blocks) or short `if` blocks on this episode's flags.

`cold_open` (c1, m1, m2) → `seventy` → `the_pitch` (c2, c3) → `owen_says` (c4, m3) → `wells_tuesday` (m4, m5, m6) → `seventy_one` (c6) → `proper_channels` [ext] → `what_it_can_prove` (m7, m8, m9) → `tallent` (m10, c7, c8) → `teter_after` (c9, c10) → `one_am` (c11, c12) → `the_binder` (c13) → `four_north` (m11, m12) → `tag` [ext].

**Carry-forward keys read in E6:** `s4e5Lie:'plain'`, `owedCarolineTheLie`, `noTerms`, `s4e5Reid:'suredid'`, `s4e4Burgers:'sure'`, `s4e5Fools:'keep'` (contact name), `s4e5Drawing:'wallet'`, `s4e5Ask:'desk'`, `s4e5Butler:'for'`, `s4e1ReadReid` (the runner), `s4e1LongWay:'meadow'`, `banneker1`, `owenAnswer:'fall'`, `abeyance`, `knowsBlog`, `lnSweatshirt` (by absence).
**`if` blocks required inside E6:** `s4e6Stand` (cold_open's last paragraph; one line in `teter_after` is NOT keyed to it: the body tell is the same on both roads); `s4e6Wear:'tie'` (one Kelsey line in `tallent`); `friendsToast` (one beat each in `tallent`).

---

## §3 CHOICE INDEX

Ids `s4e6cN_slug` / `s4e6mN_slug`. **The `s4e6` prefix is unused anywhere in `game/` or `room/`** (grepped). Flags are the camelCase slug. Canon expectation in **bold** (the room's guess; every road is written).

### Majors (12)

| # | id | Scene | Options | Consequence |
|---|---|---|---|---|
| 1 | ★ `s4e6c1_stand` | cold_open | **INSIDE: stay in the room, on the couch arm with Kelsey** / PORCH: step out at the last timeout and watch it through the window beside the glider | INSIDE: Kelsey has his hand for the last 3.6 seconds; through the glass Caroline does not look at the room, only the screen. PORCH: Kelsey turns at the buzzer to grab his arm and he is not there; she finds him through the window, beside the glider; she comes out bright ("There you *are!*"). Ledger +1. `s4e6Stand` |
| 2 | `s4e6c2_cliche` | the_pitch | **LAUGH** / "Sure." / say nothing | Reid's cliché. LAUGH: "*There* it is." is NOT used (spent); Reid points the fork at him, pleased. SURE: "He says *sure.* Like a man signing for a package." NOTHING: Kelsey laughs for him, a beat early. radar +0 on all. `s4e6Cliche` |
| 3 | `s4e6c3_yes` | the_pitch | **"We're in."** / "Sounds great, man." / "What time?" | **A choice that is not a fork (user beat: nobody can say no). #1 of 2.** Kelsey has already said yes, first and brightest, on every road. `s4e6Yes`, `doubleDate:true` |
| 4 | ★ `s4e6c4_owen` | owen_says | **STRAIGHT: "She's asking if you'd tell it yourself. Your words, in the paper. You can say no."** / HER WORDS: he reads Caroline's sentence off the half-sheet / THE OUT: "I'm supposed to ask you something. The answer can be no and I walk away." | **Owen declines on every road** (user beat). STRAIGHT and OUT: owen.trust +1. HER WORDS: Owen holds up the flat hand: "That's her. *You* ask." and Wes asks it plain; +0. `s4e6Owen`, `owenDeclined:true` |
| 5 | `s4e6c6_accounting` | seventy_one | **THE WINDOW: "It's ten years of revenue against six years of spending."** / THE ASSUMPTIONS: "It only balances if Congress makes every cut it booked." / CONCEDE: "The score's the score. I don't believe a ten-year anything." | Three written rounds of the same fight; she wins a different point on each; the public option lands on all. `wes.politics` +0 / +1 / −1. `s4e6Accounting`, `healthCareBanter:true` |
| 6 | `s4e6c7_order` | tallent | **"Trust him."** / "I was going to get the duck." | Reid orders on both. DUCK: "Brother K. I *got* you the duck." `s4e6Order` |
| 7 | ★ `s4e6c8_toast` | tallent | **DRINK: raise it and drink** / SAID: "To friends." back / TO KELSEY: "And to Kelsey, who's never been here." | Reid's toast on every road; Caroline says "To friends." impeccably on every road; Kelsey says it loudest. SAID: Kelsey's knee finds his under the table and stays. TO KELSEY: Kt +1; Reid: "*Hear,* hear" is NOT used (spent); he knocks the table twice. **`friendsToast`** ('drank'/'said'/'kelsey'; bible-reserved name; read in E7 and E9) |
| 8 | `s4e6c9_restroom` | teter_after | ASK: "What was so funny? You and Caroline." / **DON'T ASK** | ASK: "*Girl* stuff." (a kiss on his jaw; cheerful; closed). DON'T: she volunteers nothing; at the restaurant she already said "Girl stuff." to Reid's "What'd we miss?" **He never learns on either road.** `s4e6Restroom` |
| 9 | `s4e6c10_fun` | teter_after | **"It was fun."** / "You were the best thing at that table." / kiss her instead | Her "That was fun, right?" (asked ONCE; she does not ask twice tonight, and he notices). She never says a word against the evening on any road. `s4e6Fun` |
| 10 | `s4e6c11_file` | one_am | **DESK: "The correspondent isn't ready to file the correction."** / PLAIN: "I'm not ready to tell you what I said to her." / HALF: "The correction isn't— I'm not ready." | **A choice that is not a fork (user beat). #2 of 2.** Every road goes on to the same content (§4). `s4e6Walk`, `liedAboutUs:true` |
| 11 | ★ `s4e6c12_door` | one_am | **NOD: say nothing** / "Okay." / GOODNIGHT: "Goodnight, Caroline." | At Read's east door, after her plain line. NOD: she nods back, once. OKAY: "Yes. That one." GOODNIGHT: she stops with her card in the reader; does not turn; "Goodnight." (no name back). **GOODNIGHT is Wes's "Caroline" S4 #3** (`s4e6CarolineCount:1`). `s4e6Door` |
| 12 | `s4e6c13_binder` | the_binder | **TAKE IT: "I'll read it."** / ASK: "Why me?" / AFTER: "After the weekend." | He leaves with the binder on every road. ASK: "Because you're the only man in this house who has been the incident." (on the other roads Colin says it unasked, shorter: "You've been the incident."). `s4e6Binder`, `binderHeld:true` |

### Minors, inline and phone (12)

| # | id | Scene | Options | Consequence |
|---|---|---|---|---|
| m1 | `s4e6m1_hannah` | cold_open (7:50 AM, recalled) | **"3."** / "1." / "6." | Hannah's Monday. Fresh replies, lowercase, each ending "monday." Never "finally an honest number". |
| m2 | `s4e6m2_isaiah` | cold_open (11:33 PM) | **"Two inches."** / "Loyalty." / no reply | Isaiah: *loyalty held. arithmetic didnt.* TWO INCHES: *dont measure it.* LOYALTY: *yeah.* |
| m3 | `s4e6m3_relay` | owen_says (4:58 PM text) | ***Asked. The answer is no. His words when I see you.*** / *He said no.* | Desk: *Received. The desk thanks him.* (both roads; "thanks him", not "thanks you") |
| m4 | `s4e6m4_installment` | wells_tuesday | **"I'll carry it up Saturday."** / "Mail it. He'd like a stamp on it." | The envelope. CARRY: "The courier is reinstated." MAIL: "Then I will require a receipt from the postal service. I do not trust a blue box." (Ruth Ann, who checks a blue box twice, looks up; she says nothing.) |
| m5 | `s4e6m5_quorum` | wells_tuesday (8:41 PM) | **relay Kelsey's hi** / pocket the phone | RELAY: Lincoln: "Guest Arnett sends regards. Entered." Caroline: "Do tell her the desk says hello." POCKET: Lincoln, not looking up: "Your pocket is lit." |
| m6 | `s4e6m6_item` | wells_tuesday (10:50 PM) | ***Received.*** / *The correspondent will be there.* / *One is late for a desk.* | Her last Item: *Tomorrow the desk closes at 6:30. It reopens at one. East door.* LATE: *The desk keeps its own hours. It always has.* The walk is set on every road. |
| m7 | `s4e6m7_sully` | what_it_can_prove (5:15 AM, recalled) | **"54."** / "54. Day of the duck." | SULLY: *what duck* (he has heard about the reservation from Rhett). |
| m8 | ★ `s4e6m8_wear` | what_it_can_prove | **the blue shirt, no tie** / THE TIE (the one Caroline gave him) / the church tie | TIE: at Tallent Kelsey straightens it and says, bright, "Is that *the* tie? It's a *good* tie." (she knows whose it was); ledger +1. `s4e6Wear` |
| m9 | `s4e6m9_read` | what_it_can_prove (6:12 PM) | ***Good.*** / *Read it. Twice.* / nothing; he'll see her in forty minutes | GOOD (her own word for clean copy, borrowed): *The desk does not know what the correspondent is referring to. It thanks him.* TWICE: *Once is the usual number.* NOTHING: no text; she does not look at him in the car any differently. `s4e6Read` |
| m10 | `s4e6m10_sing` | tallent (the Range Rover) | sing along with Kelsey / **don't** | "Bulletproof". SING: Reid: "Brother K has *pipes.*" Caroline, to the windshield: "He sings like a radiator." (knowing callback, hers, from Kilroy's; said in front of Reid and Kelsey, which is the point). DON'T: Kelsey sings it at him. |
| m11 | `s4e6m11_moms` | four_north (7:05 PM text) | ***in pen. got it.*** / *should i wear the tie* | Kelsey: *mom + mamaw sat 7. malibu grill. ur coming. i wrote u on the list in PEN*. TIE: *im doing ur tie friday. saturday u can dress urself* |
| m12 | `s4e6m12_simone` | four_north | **"Through May. Then we'll see."** / "As long as they'll have me." | Simone: "Monday. You staying on, or was that a semester thing?" Either: "Booker said you'd say that." |

(12 majors, 12 minors. c3 and c11 are the two "forks that cannot fork". **There is no `s4e6c5`:** the reply to the last Item was demoted to m6; ids are not renumbered so the scene cards and this index agree.)

---

## §4 SCENE BY SCENE

POV is Wes close third except where marked [ext]. **Kelsey's interior is never written. Caroline's interior is never written.** Every scene card carries a clock time. **TIER-1** = every Wes/Caroline scene (in person, call, text) and every Kelsey scene.

### `cold_open` — "Two Inches" — TIER-1 (Kelsey; Caroline at the window)
Phi Lambda Nu, the TV room and the porch · Mon Apr 5, 11:18 – 11:36 PM · Wes, Kelsey, Caroline (glider, through glass), Sully, Teo, Rhett, Tack, Colin, Brick, the spring pledges; Herman B · 1,600 words
- **Preludes, one line each:** 5:15 AM Sully's *52.* (returned). 7:50 AM Hannah's Monday (**m1**).
- The room: forty men and a dog; the television whose button is broken in the on position (s3e08, knowing). CBS. Duke 60, Butler 59. **Verified sequence (§9):** Hayward's baseline fadeaway over Zoubek misses; Zoubek rebounds and is fouled; he makes the first (**61-59**, 3.6 seconds) and misses the second on purpose; Hayward takes the rebound up the right side, one screen at midcourt, and lets it go from just past half court. **Backboard. Rim. Out.**
- **Caroline is on the porch glider, on the other side of the window, watching the screen through the glass.** She ate at the house (the cook knows her order) and went out at the under-eight timeout. Nobody says why. When a pledge offers her the couch she says: "The desk does not attend. It observes." (new; exterior only). The room is Kelsey's tonight.
- **Kelsey** arrives at the under-four timeout from A-D-Tau (formal-week chapter ran long), breathless, in Rick's old Butler T-shirt. She thanks the storm door.
- **c1 ★.** INSIDE: she is on the couch arm with his hand in both of hers, and at 3.6 she is holding on hard enough that he feels the bones of it (the body motif starts here, unremarked). PORCH: he has stepped out at the last timeout ("You can't watch it through a window." "The desk can."); they watch it shoulder to shoulder, not touching, through the glass; Kelsey comes up the walk and finds them there. "There you *are!*" She takes his other side and his hand.
- The whole room on its feet while the ball is in the air. Then the sound a room makes. Sully (Coke) says nothing; his DVR will have it. Rhett: "Gentlemen. We have witnessed a *eulogy.*" Kelsey: "Dad's going to be so quiet. He's going to be quiet for a *week.*" (Rick, a Butler man; `s4e5Butler:'for'`).
- Through the glass, Caroline has not moved. She looks at the screen two seconds longer than the room does. Then at him, once. Then she gets up. `if s4e6Stand` writes the last paragraph twice.
- 11:33: Isaiah's text (**m2**). 11:36: he walks Kelsey to Teter. (Caroline has gone; no goodbye is staged.)
- No Mamaw "sandwich" (spent). No "As friends do." (not tonight; Teo's order holds while Kelsey is in the house).

### `seventy` — "The Paper Has a Request" — TIER-1 (Wes/Caroline) — call #70
Briscoe, the north stairs, third step · Tue Apr 6, 12:42 – 1:06 AM (Mon night) · Wes, Caroline (BlackBerry; the Read east stair, unnamed) · 1,500 words
- Nothing has changed (`noTerms`): the same hour as ever. One sentence on the lie under the call; no more.
- The game first, in the desk register: "The desk watched a sporting event through a pane of glass. It found the glass improved it." / "It was two inches." / "It is always two inches, Kincaid. That is what makes it a sport."
- **Her IDS week (byline life):** she filed three inches today on the parking operations committee; Gretchen Pohl cut it to two and ran it without a name, as always. "The headline is 'Committee Reviews Permit Zones.' The desk would have preferred the one it wrote in September." (knowing callback to her own "Area University Begins Semester; Parking Still Bad.", s1; she does not re-quote it in full: "the one about the parking"). **New:** Gretchen offered her the Greek-life beat for the fall, with a byline. She has not answered. "One cannot cover a street one lives on." Beat. "One can, evidently. One cannot sign it."
- **The request (Q3 REDO).** She changes voice by a degree: "This is not the desk. This is the paper." Zeta's hearing is coming. The HOLD has sat since November because the person it happened to had not said yes. "He has since said it himself, to the Dean, in February. You told me. So the paper has one question left, and it is not mine to ask him." **She asks Wes to ask Owen whether he would give the Fifth Paper his account in his own words.** "Asked. Not informed." (knowing: Wes's own distinction from the first night, s1e01; she gives it back to him as policy.)
- Wes: "He said nobody types him." / "Then he will say it again, and the paper will have its answer. Ask him standing up." (Owen's own phrase, which Wes reported to her in January; she is quoting a source accurately.)
- **She never says "Ask me in the fall", and neither does Wes's interior tie it to the story.** If the fall crosses his mind at all it is as the other thing, the house, and he sets it aside in one clause.
- **She reconvenes the group:** "And Kincaid. Tuesday. Eight. The whole of it. The quorum has been sent a notice of change of venue. The desk has been remiss." He had not thought about Lincoln on a Tuesday in three weeks, and knows it as she says it (one line).
- "Goodnight, Kincaid." #70 (+1). She hangs up first.

### `the_pitch` — "Forks" — TIER-1 (Kelsey; Caroline) 
IMU, the Commons, the table under the clock · Tue Apr 6, 12:15 – 12:52 PM · Wes, Caroline, Kelsey, Reid; Callie and Jordyn two tables off (watching; no lines) · 2,100 words
- The standing Tue/Thu lunch, with Kelsey in it (the second stint's effort; she has been coming since last Thursday). The duet from last Wednesday has become a routine with a rhythm: Kelsey compliments; Caroline returns it at exactly the same weight. Kelsey: Butler ("my dad didn't answer his *phone*"). Caroline: "Do give him the desk's condolences." Kelsey: "You're *so* sweet."
- **Reid drops in (not his first time; he has since March).** Hunter-green quarter-zip, a tray he does not need, the clap on Wes's shoulder. He sits backwards on a chair.
- **The pitch (Q1).** His idea, his booking: **"Tallent. Tomorrow. Seven. The four of us. I already called."** The callback, knowingly, to a debt of his own: "I did burgers. Burgers were March. Kincaid got his over a hedge." To Kelsey: "Arnett never got her burger. I owe Arnett a burger. I'm paying it in duck." (He knows he fed only Wes on Mar 31.) "April, we use forks."
- **Kelsey says yes first and brightest:** "Oh my gosh, *yes.* I've never been. Is it fancy? I have a dress. I have a dress I haven't even *worn.*" She thanks him. She thanks the table.
- **Caroline:** "How lovely." (two words; impeccable). **c3:** Wes's yes (register only).
- **THE ONE NEW CLICHÉ (man to man, leaning in, audible to everyone):** **"Happy wife, happy life, Brother K. Doesn't rhyme with 'girlfriend,' but the math holds."** A laugh; the fork pointed at him. **c2.** (Checked against the ledger: unused anywhere. It is NOT any of: "you know how girls are, they overreact", "Perception matters", "I'd bet you'll remember now", "Care feels just terrible", "Just be more careful", "Told you she'd come around". Reid also does not say "That's my guy", "There he is", "It's still March", "Everybody loves a burger".)
  - Caroline, to her tea: "How well you put things." Kelsey laughs loudest.
- **Wes's read (runner `s4e1ReadReid`; interior, exact, said to no one):** Caroline did not want this dinner and could not tell Reid no. He reads it off one thing (the quarter turn of the water glass, her tell from Mar 31). **Then the rationalization, sincere, uncorrected: *Reid means well.*** (Bible's line. It is true, which is why it works.)
- Reid goes ("Dean stuff. Lawyers at two. It's a *process.*"; no detail; he knows nothing of the post that is coming).
- Kelsey, after: "He's *so* nice." Caroline: "He is very nice." (her "He is very nice" was said to the binder in E4; here it is plain and public, and Wes hears the difference between the two times; one clause.)
- Tag of the scene, texture: at 1:31 PM Kelsey posts on Caroline's wall, *DOUBLE DATE TOMORROW!!! what are you wearing*. Caroline likes it. Callie and Jordyn see it before Wes does.

### `owen_says` — "It's April" — Owen
Wright Quad, the food court, a two-top by the window · Tue Apr 6, 4:40 – 4:56 PM · Wes, Owen · 1,300 words
- Owen eats early and eats at Wright ("Nobody from the house eats at Wright. I checked." is his, s3e06; do not re-say it; the location says it). Backpack on his knees. He sees Wes coming with no tray.
- **Owen keeps his months straight (the user's correction, on the page, in Owen's mouth):** "Kincaid." Beat. **"It's April."** / "It's not that one." / "The house one's still the fall." / "Still the fall. This is a different question." / "Okay." He lets his breath go. "Then ask." (Knowing use of his own "It's not January." habit; "Ask me in the fall" is NOT re-quoted and is unmistakably about rushing Lambda Nu.)
- **c4 ★.** The ask, per road. On HER WORDS: the flat hand, his mother's hand at a counter (s2e08, knowing): "That's her. *You* ask." (He knows there is a "her" with a notebook; he has never been told a name and the scene uses none.)
- **OWEN DECLINES (user beat), in his voice, short:**
  - "No."
  - "I went to the Dean. I said it once, to the person it goes to. She said thank you." (the woman who listened forty minutes; he does not re-tell it.)
  - "If there's another one of me out there, a typed one, then there's two, and people get to pick the one they like."
  - "When I said nobody types me I didn't mean the lady with the machine." (extends his own line; he knows he said it twice.)
  - "Tell her it's not about her. She did the first one right. She left my mom in." (True to S1E07's post; Owen's "You left out my mom reading it" was to Wes in January. Writers: verify the Oct 21 post's text before using "left my mom in"; if it does not name Julie, cut this line.)
- He has a hearing date; **he does not give it:** "They gave me a day. I'm not telling you the day. I just want one thing that's mine till it happens." (This is why Caroline has to get the date officially.)
- Wes takes the no standing up. "Okay." / "You're not going to push." / "No." / "Huh." (his own "Huh.")
- No names in this scene: not Reid, not Cole, not Strickland, not Caroline. Owen does not ask whether Cole was asked too (he was not; the request was only ever for Owen).
- 4:58 PM, outside: **m3**, the text to the desk.

### `wells_tuesday` — "Session Twelve" — TIER-1 (Wes/Caroline) — LINCOLN CENTRAL
Wells Library: the front steps; the fourth floor, the west table; Jordan Avenue after · Tue Apr 6, 7:52 – 11:08 PM · Wes, Caroline, Lincoln, Ruth Ann; a spring pledge (the tall one with the ears; one word) · 3,800 words
- **7:52, the steps (two minutes; Wes/Caroline).** He gives her Owen's words, plainly, the ones that are Owen's to give ("once, to the person it goes to"; "two of me"). **She respects it fully and at once:** "Then it is his. It was always going to be his." No sigh, no second ask, no "perhaps later". "The paper will print what it can prove. It will go and ask what day it is." (Her plan in one line: official questions, on the record. She does not explain further and he does not ask.)
- **8:00, the table.** The west windows; the scar in the blond wood. **Four chairs tonight.** Lincoln is already there, in the necktie, thermos squared to the table edge, the folder with the label-maker label: **SESSION 12 (SPRING) — TUESDAY.** Under it, typed, smaller: *NEW VENUE (NOTICED).* Beside it, three-hole punched, her email: NOTICE OF CHANGE OF VENUE.
- **"The chaperone of record calls the session to order."** (his formula; he is entitled to it.) "Present: the Ambassador. Present: Counsel. Present: Guest, Yoder, R.A." Ruth Ann has brought her own chair cushion ("Brought own chair" was his minute in February; tonight he amends: "Brought own cushion. The chair is the library's.").
- **THE STATISTICIAN'S READ (his set piece; flat, exact, not wounded, which is what wounds):**
  - "Twelve Tuesdays this term, excluding the break. Session two was cancelled and restored. Sessions ten and eleven I attended at the bound periodicals. I was the quorum. I was also the attendance."
  - "I have entered them as *held without members.* A session held without members is valid. It is only quiet."
  - "Attendance of the two named members at each other, this term: one point zero zero. Attendance of the two named members at the quorum: point eight three. I am not offended. I am a rounding error. I would like to be told when the table moves."
  - **Caroline's repair (never a plain "I'm sorry", plant #6):** "That was careless of the desk. The quorum was owed notice and did not get it. It has it now, in writing, and it will have it every week." **Wes's, plain:** "I'm sorry, Lincoln. That was on me." / "It is on both. I have apportioned it." He shows the apportionment (60/40; he does not say who is the sixty).
  - Why it matters is never said: a group that stops meeting was a cover. Caroline's eyes go once to Ruth Ann and back to Hobsbawm. `studyGroupRestored:true`. lincoln.bond +1.
- **THE $40 (Q2).** The white business envelope, ruled with a straightedge: **DR. J. R. KINCAID / INSTALLMENT 2 OF 15.** (Installment 1 went up Feb 28, s3e09.) "It was due on the first. On the third the courier went to Carmel and did not notify the debtor. I have assessed myself a late fee." Inside: two twenties facing the same way, and a one. **m4.** Wes: "He won't take the dollar." / "Then he will have to return it, and I will have a letter from a surgeon."
- **THE NIKON.** The D90 on the table, lens cap on. "For the archive" (his phrase): one frame of the table, no flash ("The record has no flash." is spent; he simply doesn't use one). Then the read he has been holding: **"I have reviewed the semester. There are two hundred and twelve frames with both the Ambassador and Counsel in them. In one hundred and ninety, one of you is looking at the other. I checked for bias. I am the bias. I point the camera where the event is."** Nobody answers. Ruth Ann turns a page of pharmacology. Lincoln: "I withdraw the observation. I do not withdraw the count." (uses his own "I withdraw it." knowingly.)
- **"MA'AM."** A Lambda Nu spring pledge (the tall one with the ears) passes the table with a cart of reserve books, sees her, stops, stands straighter: "Ma'am." And to Wes: "Sir." Caroline: a nod, exact. ("The desk is not a ma'am. The desk is nineteen." is SPENT; she does not say it.) Lincoln, writing: "She has been promoted by that house twice. I was declined by it once. I note the variance." (new; not "I am a creditor.")
- **THE ITEMS, UNDER THE TABLE (Q2; half-sheets of legal paper, passed below the table edge now that there is a chaperone again; the desk register; about tomorrow):**
  - 8:25, hers: *Item. The desk is informed that it is dining out tomorrow. It was not consulted on the guest list.*
  - his: *The correspondent was informed at the same lunch.*
  - 8:50, hers: *Item. Zeta Chi will order for the table. The desk has seen this done. The correct response is to enjoy it.*
  - 9:15, his (the second Item he has ever started; the first was deferred revenue, s4e03; he knows it): *Item. Request for guidance. What does the correspondent say when he is asked how the two of them met.* / hers: *A staircase. It is public record. He need not say which one.*
  - 9:40, hers: *Item. The desk asks that nobody be funny tomorrow. It will not be able to laugh correctly.*
  - 10:50, hers, the last: ***Item. Tomorrow the desk closes at 6:30. It reopens at one. East door.*** **m6.** (She offers the walk. He does not ask; the secrecy ask of Apr 3 is not repeated as new.)
  - Lincoln sees every one go under. At 9:41: "The table has a second table. I am not chaperoning the second table. I was not hired for it."
- **8:41, Kelsey's text** (*Kelsey (Scoreboard: Undefeated)*): *tell the quorum hi!! tell him i still have his rubric* **m5.** (She has been a guest of the group since January; she is fine with it and says so by texting into it.)
- **Ruth Ann** (exterior only; nothing sealed): one line to Wes at the water fountain, 10:10: "You look tired, Wesley. It is a Tuesday. You are not usually tired until Thursday." (new; her no-contractions voice.) She does not mention a count.
- **The east carrels:** empty. The boy with the highlighter is not there, for the first Tuesday Wes can remember. One sentence; no comment.
- **10:58, Jordan Avenue, the walk home (all four).** Past Zeta Chi: **every light on in the dining room; through the window, Strickland standing at the head of the long table with papers in front of him, a laptop, eight or nine brothers, a gray-haired man in a suit jacket who is nobody's brother; Reid halfway down, pen behind his ear, laughing at something.** The house is writing something. (The written response to the Dean; nobody on the sidewalk says so.) Caroline looks one second longer than the others. Lincoln: "In Wenzhou a meeting at eleven at night is a confession." Ruth Ann: "Or a barn raising." Strickland does not look out.
- Read first (Caroline, Ruth Ann; "Goodnight, Kincaid. Goodnight, Mr. Zhou."), then Briscoe. Lincoln at his door: "Session twelve. Attendance one point zero zero. I will sleep."

### `seventy_one` — "The Desk Has Read the Bill" — TIER-1 (Wes/Caroline) — call #71 — POLITICAL BANTER
Briscoe, the north stairs · Wed Apr 7, 12:20 – 1:01 AM (Tue night) · Wes, Caroline · 2,000 words
- He walked Kelsey nowhere tonight (she is at the house; formal favors). The call comes at the usual hour.
- **The banter returns (Q4), their sparring register, the first real round since February.** Entry: she is "reading a long document for work" (the Student Code; she does not say for which paper) and it is "the second-longest thing the desk has read this month."
- **She has read the law.** "All of it. The desk will not say how many pages, because that depends on who set the margins." (keeps every page count off the page; in September it was "a thousand and seventeen pages" of the House bill, which is spent.) "They invented a Commissioner in the House bill. He did not survive the Senate. The desk misses him."
- **Facts allowed (all verified, §9):** signed Tue Mar 23; the reconciliation act signed Tue Mar 30 (a week later; the student-loan changes rode on it); most of the coverage does not begin until 2014; the Congressional Budget Office scored it as reducing the deficit over ten years; **there is no public option in it.**
- **c6: he argues the accounting** (Kelley, not ideology; `wes.politics` 1). WINDOW: "It's ten years of revenue against six years of spending. Anything balances if you start the clock early." ASSUMPTIONS: "It only balances if Congress makes every cut it booked. Has Congress met Congress?" CONCEDE: "The score's the score. I don't believe a ten-year anything. Nobody at Kelley would sign it."
  - She fights each one properly and wins a point on each (she knows the scoring rules better than he expected; "The desk read the footnotes. That is where they keep it.").
- **THE SORE SPOT.** He goes for it: "And your public option?" Silence, one second. Then the desk, formal, wounded and funny: **"Correction. On the tenth of September this desk reported the public option as 'resting.' It was not resting. It has since been buried, by a gentleman from Connecticut, without the desk's consent. The desk regrets—" Beat. "The desk regrets nothing. It is merely *furious.*"** (Knowing callbacks, all hers and his: the first correction she ever sent him, Sep 10, 2:16 AM; "We regret nothing."; and his "You heard a eulogy. I heard a negotiation." He: "I heard a negotiation." / "You heard one, Kincaid. For forty-seven days you were even right." He was; `publicOptionRight`. Neither re-tells September; both know it.)
- **The "Wes cares" seed, small and deniable:** she pushes the accounting point past where it is fun until he gets short with her ("That is not what a liability is, and you know it."), and there is a breath on the line that is not offence. "Noted." is NOT used (spent in #64); she says: "There. Entered." Never explained.
- Tomorrow is not discussed. The Items covered it. "Goodnight, Kincaid." #71 (+1). `healthCareBanter:true`.

### `proper_channels` — "On the Record" — TIER-1 (Caroline) — [ext] EXTERIOR
Ernie Pyle Hall, a newsroom telephone; Read Center, her desk · Wed Apr 7, 9:05 AM – 4:55 PM · Caroline; a voice at the Dean of Students' office; Gretchen Pohl (two lines); Ruth Ann (asleep or out) · 1,300 words
- **Exterior only. Her interior is never written.** What the camera has: her hands, the black notebook, a list of questions numbered in her slanted hand, the phone.
- **9:05, the call.** "This is a reporter with *The Fifth Paper.* I have six questions about process and I would like the answers on the record." (Her formula, s1e06.) The questions we hear are all procedural and all exactly aimed: *Is an organizational hearing on the calendar this month? On what date? Is it open? When is a chapter's written response due? How long after a hearing is a decision issued? May the record include statements given in person by individual students? Is the number of such statements in the current matter greater than one?*
  - The voice: "We don't comment on individual students." / "I have not asked about one. I asked about a number." A hold. Then: "Yes."
  - She writes one word. She does not underline it.
- **What she never says on any call: Owen, Cole, Reid, Wes, Pit Night, Zeta Chi by name** ("a chapter under notice"). **She uses what Wes gave her only to know what to ask.**
- A second call, shorter (the IFC office; one question; an answer she writes down). A records request slip filled in at a counter, in block capitals, for the hearing calendar.
- **1:40 PM, the IDS (byline life).** Gretchen: "Whitlock. Two inches on the bike-rack survey by six. And I need an answer on the fall." (A fictional, mundane brief; no real event is claimed.) / "You shall have the two inches." (She gives no answer on the fall. She files the brief at 3:10. No name on it.)
- **4:20 – 4:55, Read.** The laptop beside the Royal. The editor's window: the drafts list shows **HOLD.** one line above the new post, dated 11/23/09. **The cursor passes it. She does not open it.** (Untouched, Q3 REDO.)
- **The post** (the reader sees the headline and three or four lines here; the rest in the next scene through Wes): ***"HOW A HOUSE IS HEARD; A CALENDAR"***. She reads it through once with her lips not moving, changes one comma, and publishes at **4:55 PM**. Reid's Range Rover is due at 6:40.
- Last image: she closes the laptop and takes the camel coat off its hanger. The lavalier is on the dresser. She puts it on.

### `what_it_can_prove` — "A Gap" — TIER-1 (Wes/Caroline by text)
Briscoe 4 North: the hall, 4N-12 · Wed Apr 7, 5:20 – 6:30 PM · Wes, Lincoln; Isaiah (leaving for practice film; one line) · 1,500 words
- Prelude: 5:15 AM Sully's *54.* (**m7**).
- **Lincoln at the door with the floor ledger** (the list he keeps of every campus publication and when it last printed; s3e08: "A gap."): **"The *Fifth Paper* has posted. Four fifty-five. The gap is closed. It was the longest on my list."** He reads the headline aloud. He does not know who edits it, and two nights ago he sat across a table from her. He leaves the laptop.
- **Wes reads it (Q3 REDO).** Mostly procedure, in her print voice, dry and exact: how an organizational hearing works; who sits; that it is closed; what a chapter may submit.
  - **The calendar:** a chapter's written response is due **Friday, April 9, by five o'clock**; a hearing is set for **Tuesday, April 27**; a decision is issued in writing within three business days.
  - **"Abeyance":** defined in one paragraph. *From the Old French; it means gaping.* **He knows that sentence.** She ruled on that word for him at Wells in December, when it was his ("I would not have chosen it for you."). It is the first place he finds himself in the post, and his name is nowhere in it.
  - **The little real information (two confirmed, sourced, non-identifying facts):** (1) the date and the deadline, confirmed on the record by the Dean of Students' office; (2) one line: *Asked whether the record in the current matter includes more than one statement given in person, the office said: "Yes."*
  - **He reads "more than one" and sees two boys cross a quad a day apart.** February third. February fourth. He gave her that. There is no name in the post, no night, no stairs, no house. **Every question in it is one only somebody who knew the answer would think to ask.** He sees how much of it is standing on what he told her, and not a word of it shows.
  - The last line is the paper's own, from October: ***It prints what it can prove.*** (knowing; hers; he recognizes it.)
  - What he does not see: the HOLD. He knows it exists. He does not wonder aloud whether she opened it.
- Isaiah, tying a shoe: "You reading the news or is the news reading you." (new.)
- **m8** (what he wears). **m9** (the text).
- 6:30: he goes down to wait for a black Range Rover.

### `tallent` — "To Friends" — TIER-1 (Kelsey; Caroline) — SET PIECE
Reid's Range Rover; Restaurant Tallent, on the square (North Walnut, a block off Kirkwood) · Wed Apr 7, 6:40 – 9:38 PM · Wes, Kelsey, Caroline, Reid; a server (unnamed) · 5,600 words
- **The car.** Reid collects Caroline at Read, then Teter, where Wes is already on the steps with Kelsey (the new dress, sky blue, the one she has not worn; she turns once for him on the sidewalk). Reid driving, Caroline in front, Wes and Kelsey in back. **"Bulletproof" (La Roux)** on the radio. Reid turns it up: "This song is a *blast.*" Kelsey sings all of it. **m10.** Caroline's hands are in her lap. It has rained and stopped; the square is wet (adjective only).
- **The room.** Small, white cloths, a kitchen you can smell. A menu that names where things came from. Kelsey reads all of it aloud, delighted, including a word she asks the server to pronounce, and thanks her for it.
- **REID ORDERS FOR THE TABLE (user beat).** He closes his menu and everyone else's with two fingers. "Nope. Trust me." To the server: the tasting, for four; "and whatever you've got that sparkles and that you're allowed to bring us." (Nobody at the table is twenty-one. The server brings sparkling water in wine glasses. Reid: "*Perfect.*" He means it.) **c7.** The duck is a course; Reid: "Wait for the duck. I'm serious. The duck is why we're here."
- **KELSEY, RELENTLESSLY CHEERFUL** (the third forced Caroline evening in eight days: Wed, Thu, Wed). Everything is the best thing she has ever eaten. She asks Caroline about Lake Forest, Easter, the Saab, her sorority's formal ("Yours is the week after ours! We should get *ready* together." "What a thought."). She laughs at all of Reid's jokes a half-beat early. She says "your friend Caroline" zero times tonight; she has trained it out. She thanks the bread.
- **CAROLINE, IMPECCABLY POLITE.** Full sentences. "Kelsey" every time. She asks about room nine and listens to the answer. She passes things before they are asked for. She does not use the word "desk" once. **The desk cannot speak in front of anyone**, and Wes hears its absence the whole meal like a radio that has been switched off in the next room. Twice she begins a sentence in the third person and turns it into "I".
- **How they met** (Reid asks it, for Kelsey's benefit): Wes: "A staircase." Reid: "The Welcome Week thing! At *our* house. I introduced them." (He did, s1e01; he tells it as his story.) Caroline turns her water glass a quarter turn.
- **Reid on the blog (the Fifth Paper folded in; 6 lines).** "Oh, hey. That anonymous blog's back. Put the hearing date up this afternoon. G had it on the projector at dinner, he's losing it. He thinks it's a professor." The editor passes him the butter. Caroline: "How tiresome for Garrett." Kelsey: "What blog?" Reid: "Nothing. Campus stuff. Dean stuff." Wes eats his bread. (Reid does not know; Kelsey does not know; Wes knows; the narration says none of that, it only seats them.)
- **THE TOAST (user beat).** Before the duck. Reid stands his glass up: he has been thinking about this since lunch. Two sentences about a rough couple of weeks, a wrong idea, online garbage, and how it turns out the fix was the oldest one there is, a table. **"So. To friends."** **c8 ★.** On every road: Kelsey, loudest, "To *friends!*"; Caroline, level, "To friends."; glass on glass, four ways. **All three hate it and none can say no.**
- **Wes's read (the runner; interior, exact, unsaid):** she is here because she could not tell Reid no; she is being the girl Reid thinks he is having dinner with; it costs her something he can see in the corner of her mouth and nowhere else. He reads it and tells no one, including himself in so many words. Then: ***Reid means well.*** (once more only if the_pitch's use reads light; never three times.)
- **THE RESTROOM (Q5; offscreen).** After the duck, Kelsey: "I'm going to find the ladies'. Caroline, come with me, I'll get *lost.*" Caroline: "Of course." They go. **The camera stays at the table.** Four minutes. Reid, to Wes, easy, nothing: the duck; Butler ("Two inches, man."); "This was a good call, right? I make good calls." Wes: "It's a good dinner, Reid." (true.)
  - **They come back laughing at the same thing**, both of them, properly; Kelsey is wiping under one eye; Caroline has a hand flat on her own sternum, and it is very nearly the real laugh. Reid: "What'd we miss?" **Kelsey: "*Girl* stuff."** Cheerful, and closed. Caroline unfolds her napkin.
  - **Truce working, or a second round of oven mitts: genuinely unclear.** Writers give Wes two readings of the same thirty seconds and let neither win. **Nobody ever tells him** (not here, not in E7, not from Caroline on the walk).
- Dessert. Reid pays, standing, at the host stand, waving Wes off: "You get the next one." Kelsey thanks the server, the host, the door.
- **The duck** is good. Everyone says so at the table, in ordinary voices. (The line as a LINE belongs to `one_am`. At the table it is only a thing people say about food.)
- **The car back.** Quieter. Kelsey's head on Wes's shoulder and her hand around his wrist, lightly, already. Reid: "Same time next month. I'm making it a thing." Kelsey: "*Yes.*" Teter first. Caroline, from the front seat, not turning all the way: "Goodnight, Kelsey. Goodnight, Kincaid." 9:38.
- `if s4e6Wear=='tie'`: the tie line (m8). `if friendsToast`: one beat per road. `doubleDate:true` already set.
- **Never in this scene:** any Reid line from the spent list; "knife fight in oven mitts" as narration (spent as an image; the scene must earn its own); "As friends do."; the sweatshirt; any touch between Wes and Caroline.

### `teter_after` — "It Was Fun" — TIER-1 (Kelsey) — [X] heat 4
Teter Quad, Kelsey and Bree's room: the loft · Wed Apr 7, 9:50 PM – Thu Apr 8, 12:41 AM · Wes, Kelsey · 3,000 words (explicit passage ~900-1,000; not a lifted-length scene)
- Bree is sleeping at the house (formal week). The room: the quilt of family shirts, STUBS, Reggie, the Post-its. The sky blue dress goes over the desk chair, carefully; she thanks it.
- **She never says a word against the evening (Q8).** "That was fun, right?" **Asked once.** (She asks stuff twice. Tonight she doesn't. He notices; the narration does not say what he makes of it.) **c10.** She tells him three things she liked: the bread, the server's earrings, Reid "doing the *voice*" on the toast. All bright. All true as far as they go.
- **c9** (the restroom). "Girl stuff."
- **THE SCENE (graphic, character-driven, dramatized; both 18+; heat 4).** The cost shows ONLY IN HER BODY:
  - She starts it before he has his shoes off, and not as a joke. No announcer voice tonight. No scoring. No "fun, not fast." (Their established play is absent, and the absence is the tell; do not have him list what is missing.)
  - She takes the Hamilton off his left wrist herself and sets it on the shelf by STUBS (in the den it knocked the couch arm; she remembers). Then she keeps her hand where the watch was.
  - **Urgent, a little desperate:** she pulls him up the ladder; her grip, her mouth, her heel in the back of his thigh; she wants his weight; she wants it not to stop; when he slows to look at her she shuts her eyes and says his name, **"Wes,"** once, quietly (she says it only in bed and only when it is serious). She comes hard and holds on through it as if something might be taken. He follows.
  - It is good. It is also not like any other time with her, and he is inside it and knows that.
  - **His right hand cannot go to his left wrist. Her hand is there.** (The tell is blocked by her body. Do not explain it.)
- **After.** She does not let go of his wrist. Not when she turns over, not when she pulls the quilt up, not when her breathing goes long. **Asleep, she still has it.** He lies there. **Wes reads it. The narration does not spell it out** (no sentence beginning "She was afraid", "She knew", "It was as if she"; give the hand, the weight of it, the clock).
- **12:38 AM.** He has to go; the desk reopens at one. **He eases his wrist out of her sleeping hand.** One finger at a time; her hand closes on the quilt instead. He puts the Hamilton back on in the dark. He goes down the ladder. **Once, plainly, no comment.** No interior verdict, no "no rules were broken", no guilt paragraph, no rationalization. The paragraph ends at the door.
- No "I love you" exchange is required; if she says it, it is early and bright, at the door, not in the loft. No "I'm not worried about anything anymore." (spent). No "I believe you." (reserved).

### `one_am` — "The Duck Was Good" — TIER-1 (Wes/Caroline) — late walk #3
Read Center, the east door; Jordan, the long way by the meadow, and back · Thu Apr 8, 12:58 – 1:44 AM · Wes, Caroline · 3,000 words
- She is on the step in the camel coat. Not the sweatshirt (it is in a drawer; nobody mentions it). The air has turned; the pavement is wet (adjective only).
- **TWENTY SILENT MINUTES.** Written as walking: the route they took on Mar 11 (`s4e1LongWay:'meadow'`); two umbrellas' width apart by habit though it is not raining; her heels; a sprinkler somebody forgot; the light at Tenth changing for nobody. He counts nothing. Neither says a word about the dinner. Give the silence real length on the page (about 500 words) and let it be easy, which is what is strange about it.
- At 1:19, by the meadow, she says it to the street: **"The duck was good."** / He: **"The duck was good."** (User and bible. Exactly these words, once each. No one laughs. It is the entire review.)
- **Then (Q6). c11** opens it (register only). Then, on every road, in his voice, plain, a little too long, the following and nothing more:
  - **He is not ready to file the correction yet.** (She is holding the front page; he knows; "The space is still held." may be her only interjection, early.)
  - **But he wants her to know one thing about it: it was about them.** "I said 'about you, sort of.' That was me bending it. **It was about us.** I lied about us." (Escalates #64.)
  - **Until Monday he had prided himself on something:** everything he has ever said about the two of them, to anyone (Kelsey, Dani, Reid, Sully, his sister), was TRUE. Not the whole truth. But true. He could have signed every sentence. "I was careful. I was proud of how careful."
  - **This time he told a lie.** An actual one. He knew it while it was in his mouth.
  - **He doesn't know what that means.**
  - **And the part he likes least:** he almost feels more honest about that, about simply lying, than about what he has been doing all year, **bending true things into a shield.** "At least a lie knows what it is."
  - **He stops.** "I'm rambling. I haven't told you anything you didn't know on Tuesday." He has not. **Nothing of the lie's content is revealed:** not the sentence, not the *if*, not Lindsay's question, not the floor.
- **CAROLINE (Q7). She does not pry. She does not ask what he said.**
  - **First, the desk ruling on bending versus lying** (her register, walking, eyes ahead; gist: a shield is still a thing you hold up): **"Ruling. The desk does not accept the distinction as filed. A true thing chosen for what it covers is a shield, Kincaid, and a shield is still a thing one holds up. One's arm gets tired. The desk notes that the correspondent has found a way to put his down for a moment, and that he did not care for it."** Then, drier: "It does not find that lying is the more honest. It finds that it is the more *restful.* Those are different columns."
  - **Then ONE plain sentence, out of the desk voice** (no third person, no "the desk", her own pronoun, and his name): **"I've bent things about us too, Wes."** ("Wes" S4 #7. It is the only plain sentence she says on the walk. She does not say to whom, or what, or since when. He does not ask. `carolineBentToo:true`; caroline.trust +1.)
  - Silence again, shorter. They are already on Read's walk.
- **Read's east door. c12 ★.** Her card in the reader. She goes in. No touch; no hug; nobody turns a head. No "Not yet." No "more to say." Nobody says love.
- He walks back to Briscoe. One paragraph. **No rationalization tonight** (the absence is deliberate: this is the first Caroline scene of S4 that he does not file under something smaller). The Hamilton says 1:44.
- **Never in this scene:** the restroom; the toast; the post; Kelsey's wrist; Reid's name more than once; the sweatshirt; "The desk never closed."; "Noted."; a plain "I'm sorry" from her.

### `the_binder` — "The Incident" — Lambda Nu
Phi Lambda Nu, the chair's study off the front hall · Thu Apr 8, 4:30 – 4:52 PM · Wes, Colin; Tack (in the doorway; one line) · 1,300 words
- One line first: the Thursday lunch happened under the clock, the three of them; nobody mentioned the duck (DAILY VISIBILITY).
- Colin at the desk in the reading glasses he does not need, a three-ring binder two inches thick: **RISK MANAGEMENT PLAN — DRAFT — DUE 30 APRIL.** The February ruling's condition. He has written forty pages and distrusts thirty of them.
- **He hands Wes the binder.** "Read it. Mark every sentence that is a lie." / "A lie." / "A thing we would write down and not do. National can smell those. So can a dean." **c13.** "You've been the incident." (or the longer form on ASK).
- **Footnote** (his habit, in use): "Footnote: somebody at the *Fifth Paper* can read a calendar, which is more than I can say for my own executive board. I would like to hire them. I expect they are unavailable." (He does not know who it is.) He has circled April 27 on his blotter. It is not Lambda Nu's hearing and he has circled it anyway: "The house across the street is about to be an example. I would like us to be a different one."
- Elections are a week from Sunday (Apr 18). Colin does not say "risk manager". He says: "I am leaving in May. Somebody is going to own this in the fall. I would rather it were someone who reads." (Wisconsin is known to Wes; `s4e1Wisc`.)
- Tack, in the door, UK cap: "That's a heavy book, Catcher. Lift with your legs." colin.bond +1.
- No Brick. No Strickland. No Reid.

### `four_north` — "Thursdays" — Briscoe
Briscoe 4N-12 · Thu Apr 8, 6:40 – 7:25 PM · Wes, Isaiah, Simone†; Lincoln (through the wall; one line) · 1,200 words
- Wes comes in with the binder. **A woman at Isaiah's desk** cutting construction paper into fraction strips: **Simone†**, twenty, a junior in social work, hair wrapped, reading glasses pushed up, unhurried; she volunteers at Banneker on Thursdays and has for two years. She calls him **"Booker."** He lets her.
- "You're Monday," she says to Wes. "I've seen your name on the sheet. You write the whole date." / "You're Thursday." / "I'm Thursday." (They have crossed on paper, never in person; this is their first meeting.) **m12.**
- Isaiah, on the bed, a legal pad of fraction problems; the Butler loss three days old and not healed: "Don't." / "I didn't say anything." / "You were about to say two inches." (The *loyalty and arithmetic* text belongs to `cold_open`; here it is only the bruise.)
- **Simone reads the room in her own register** (distinct from every woman on the show: older, dry, professionally patient, says a thing once and goes back to the scissors): of the binder, "That's a lot of paper to say *don't.*" Of Wes, to Isaiah, after one look: "He's tired." Isaiah: "He's always tired on Thursday." (An echo of Ruth Ann's Tuesday line that neither of them knows about; the audience hears the two together. Do not point at it.)
- **Logistics, said in passing:** Isaiah is going home Saturday ("Joy's got a thing at church. I'm back Sunday."). Nothing is made of it.
- **7:05 PM, Kelsey's text. m11.** The list, in pen. Wes tells Isaiah: "Her mom's coming Saturday. And her grandmother." Isaiah: "The one with the shirts." / "Yes." / "Iron Friday. Don't iron Saturday." Through the wall, Lincoln: "I will iron. It is like watching a man park." (his own line, knowingly re-issued as an offer.)
- **Close, one sentence each:** tonight Kelsey is at the house until late (the formal is tomorrow; she is doing his tie herself, she has told him twice). And **#72**, 12:15 AM, nineteen minutes, about nothing: a correction the *IDS* ran, and whether Lowell will ever hand back the essays. Neither of them mentioned Wednesday. (calls +1 → 72.)

### `tag` — "+ WES" — [ext] EXTERIOR
Alpha Delta Tau, the front hall corkboard · Thu Apr 8, 9:15 PM · no speaking parts (Tori's hand; Jordyn passing) · 350 words
- The corkboard by the stairs: formal bus times (Fourwinds, buses at 5:30), a sign-up for favors, a lost earring in a baggie. And the Malibu Grill reservations list, typed, with additions in ballpoint.
- Down the list of names and plus-ones to one line, the handwriting getting rounder: ***Moms' Weekend dinner Sat 7PM — Arnett +3 (Pam, Jean, Lindsay)*** and then, added after, in blue pen, in capitals, underlined twice: ***+ WES.***
- A hand (Tori's; the Big) counts chairs down the margin with a pencil and writes a total. She counts his.
- **END OF EPISODE SIX. Next: "Formal."**

---

## §4.5 CALLBACK PLAN (each bit is spent in exactly ONE scene; who says it; what they already know)

| Bit / object / line | Origin | E6 scene (only) | Who | Knowledge note |
|---|---|---|---|---|
| The TV whose button is broken "on" | s3e08 | cold_open | narration | texture, one clause |
| Sully's daily number (52; 54) | S2-S4 | cold_open (52), what_it_can_prove (54) | Sully by text | 51 was Apr 4; never a number out of sequence |
| Hannah's Monday number | S3 | cold_open | Hannah by text | never "finally an honest number" |
| "loyalty and arithmetic" | Isaiah, s4e02-03 | cold_open (text) | Isaiah | his coinage; `four_north` only shows the bruise |
| Rick is a Butler man | s4e05 | cold_open | Kelsey | Wes took Butler |
| "A eulogy" | Wes's "You heard a eulogy. I heard a negotiation." (s1e02) | cold_open (Rhett, coincidence, about the game) AND seventy_one (Wes/Caroline, the real callback) | Rhett; then Wes | Rhett does not know the phrase's history. **If the double use reads as a clash, Rhett's line is cut**; seventy_one owns it |
| "Asked. Not informed." | Wes, s1e01 | seventy | Caroline | she gives his own distinction back |
| "standing up" | Owen, s2e08 | seventy (Caroline quoting), owen_says (Wes does it) | — | reported to her by Wes in January |
| Her parking headline | s1 | seventy | Caroline | alluded to, not re-quoted |
| Gretchen Pohl | s1e06 | seventy (reported), proper_channels (two lines) | — | she benched Caroline once; now offers a beat |
| The burgers ("I said March") | s3e06, s4e04, s4e05 | the_pitch | Reid | he fed only Wes (Mar 31); Kelsey's is unpaid |
| Quarter turn of the water glass | Caroline, s4e05 oven_mitts | the_pitch AND tallent (her tell; a tell may recur) | narration | Wes reads it both times; do not name it a "tell" twice |
| "He is very nice." | Caroline, s4e04 | the_pitch | Caroline | said then to the binder |
| *Reid means well.* | bible | the_pitch (and at most once more, tallent) | Wes's interior | sincere, uncorrected |
| "It's not January." habit → **"It's April."** | Owen, s2e02 | owen_says | Owen | his own bit; the fall = the house |
| "Nobody types me." | Owen, s2e08/s3e06 | owen_says | Owen | he extends it; knows he said it twice |
| The flat hand (his mother's, at a counter) | s2e08 | owen_says (HER WORDS road only) | Owen | — |
| "Huh." | Owen's | owen_says | Owen | not Bernie's, not Tack's |
| SESSION folder, label maker, necktie, thermos | s3e01-05 | wells_tuesday | Lincoln | last on page SESSION 4; "12" counts Tuesdays |
| "The chaperone of record calls the session to order." / "I am the quorum." | s3e01 | wells_tuesday | Lincoln | his formula, in use |
| "Ambassador" / "Counsel" / "Guest, Yoder, R.A." | s1e03 / s3 / s3e05 | wells_tuesday | Lincoln | "Brought own chair" amended, knowingly |
| INSTALLMENT 2 OF 15; two twenties facing the same way | s3e09 (1 of 15, Feb 28) | wells_tuesday | Lincoln | Wes carried #1; Jim put it in the bench drawer unopened |
| "For the archive" / the D90 | S1-S3 | wells_tuesday | Lincoln | "The record has no flash." NOT repeated |
| "I withdraw it." | Lincoln's | wells_tuesday | Lincoln | the observation, not the count |
| "Ma'am." / "Sir." (spring pledges) | s4e03 | wells_tuesday | the pledge with the ears | Caroline does NOT repeat "The desk is nineteen." |
| Half-sheet "Item"s | s4e03 | wells_tuesday | both | Wes's is his second ever; first was deferred revenue |
| "A staircase." (how they met) | s1e01 | wells_tuesday (her Item) → tallent (he says it) | Caroline, then Wes | planted and paid inside the episode; Reid claims the introduction |
| Kelsey's "rubric" | Lincoln's "I have a rubric." (s3e09) | wells_tuesday (her text) | Kelsey | she was the subject of the rubric |
| Ruth Ann and the blue box | s3e08 | wells_tuesday (m4 MAIL road; a look only) | Ruth Ann | she never says why |
| The east carrel boy | s2e07, s4e03 | wells_tuesday | narration | empty; one sentence |
| "In Wenzhou…" | Lincoln's formula | wells_tuesday (the Zeta window) | Lincoln | new instance |
| The first correction ("resting") | Sep 10, 2:16 AM, s1e02 | seventy_one | Caroline | both remember; not re-told |
| "We regret nothing." | hers | seventy_one | Caroline | bent to "merely furious" |
| Forty-seven days (he was right) | s1e08 | seventy_one | Caroline | `publicOptionRight` |
| The Commissioner | her s1 bill joke | seventy_one | Caroline | new turn: he did not survive the Senate |
| "This is a reporter with *The Fifth Paper.*" | s1e06 | proper_channels | Caroline | her formula |
| The HOLD draft (11/23/09) | s1e10 | proper_channels | camera | NOT opened |
| Lincoln's publications list, "A gap." | s3e08 | what_it_can_prove | Lincoln | he does not know the editor |
| "Abeyance. From the Old French. It means gaping." | Caroline to Wes, Wells, Dec (s2e03) | what_it_can_prove (in print) | the post | Wes recognizes his own word; "I would not have chosen it for you." remembered, not re-said aloud |
| "It prints what it can prove." | Oct 7 post | what_it_can_prove | the post | its second appearance in print |
| "Good" (her word for clean copy) | hers | what_it_can_prove (m9, his text) | Wes | borrowed, knowingly |
| The tie she gave him | s3e08 | what_it_can_prove → tallent (m8 road only) | Kelsey | Kelsey knows whose it was |
| "You sing like a radiator, Kincaid." | Kilroy's, s4e03 | tallent (m10 SING road only) | Caroline | said in front of Reid and Kelsey |
| "Bulletproof" | new | tallent (the car there) | radio | title only |
| Kelsey thanks doors / bread / the dress | hers | tallent (door, server, bread), teter_after (the dress), cold_open (storm door) | Kelsey | one object per scene |
| "I ask stuff twice." | hers | teter_after | by ABSENCE: asked once | he notices |
| Announcer voice; scoring; "fun, not fast" | hers | teter_after | by ABSENCE | not listed by the narration |
| The Hamilton comes off (the den, *Tock*) | s4e05 | teter_after | Kelsey | she remembers it knocks |
| Her "Wes" (bed only, serious) | s3e07 | teter_after | Kelsey | once |
| The wrist tell (right hand to left wrist) | s4e05 runner | teter_after (blocked by her hand); the_pitch (once, at the cliché) | Wes | nowhere else in E6 |
| "The duck was good." ×2 | bible/user | one_am | Caroline, then Wes | at the table it is only talk about food |
| "The desk will hold the space. Front page." | #64 | one_am ("The space is still held.") | Caroline | one interjection |
| "About you. Sort of about you." | #64 | one_am (he corrects it: "about us") | Wes | — |
| The long way by the meadow | Mar 11 | one_am | route | `s4e1LongWay` |
| "Footnote:" | Colin's | the_binder | Colin | in use |
| "Catcher" | Tack's | the_binder | Tack | — |
| "It is like watching a man park." | Lincoln, s3e06 | four_north | Lincoln | re-issued as an offer, knowingly |
| Mamaw Jean checks shirts | s3 | four_north ("the one with the shirts") | Isaiah | he heard about her in February |
| The list "in PEN" | new | four_north → tag | Kelsey | paid in the tag's blue ink |

**Held, NOT used in E6:** "As friends do."; the sweatshirt (absence only); "Not yet."; "more to say"; the slip ("twenty"); the gull; the cornhole rematch; Dani (not on the page); *3/18.* and *Vol. 1.*; Brody's drawing (in his wallet; not taken out); "Scoreboard" as a verdict (she does not score Wednesday); the drunk call; the secrecy ask as a new act; "The desk never closed."; "Noted."; every spent Reid line.

---

## §4.6 WHO KNOWS WHAT, SCENE BY SCENE

| Scene | Who | Knows | Does not know |
|---|---|---|---|
| cold_open | Kelsey | Caroline is the Desk and has a porch chair; "most nights"; the lie as truth | why Caroline is outside; any call tonight |
| | Caroline | they are reconciled; a lie is owed to her | its content; the floor |
| seventy | Caroline | Owen went to the Dean Feb 3, Cole Feb 4 (from Wes); "Nobody types me"; "standing up"; the HOLD's reason | Owen's hearing date; that Owen will say no |
| | Wes | she is the Fifth Paper (`knowsBlog`); the HOLD exists and names Reid | Gretchen's offer until she says it |
| the_pitch | Reid | they're back; "wrong idea"; he fed Wes a burger | the calls' frequency, the drunk call, the porch, the lie, the Fifth Paper's editor, the walk |
| | Kelsey | Reid promised burgers; Caroline is Reid's girlfriend; she has to make the effort | that Caroline dreads it as much |
| | Callie, Jordyn | the lunch schedule; the wall post | everything else |
| owen_says | Owen | Wes's source is a "her" with a notebook; the Oct 21 post ran; he told the Dean; his own hearing date; Cole said call twice | her name; that Wes and she talk nightly; any other name Wes might give |
| wells_tuesday | Lincoln | Tuesdays; the venue moved without him; the friendship is public; Kelsey is Wes's girlfriend; $600 | the calls; the Fifth Paper's editor; what the Items say; why the group exists |
| | Ruth Ann | what Dec 15 was (since December); she is counting calls [WDK to both] | the lie; tomorrow's 1 AM (she will hear the door) |
| | Kelsey (by text) | the group exists and who is in it | that Items pass under the table |
| | Strickland (window) | — (does not see them) | — |
| seventy_one | both | Sep 10's correction; the forty-seven days | — |
| proper_channels | the Dean's office voice | a reporter from an anonymous blog asked six process questions | who she is; that she has a source |
| | Gretchen | Whitlock files clean briefs and will not sign them | the Fifth Paper |
| what_it_can_prove | Lincoln | the Fifth Paper posted at 4:55 | who edits it |
| | Wes | every fact under the post | whether the HOLD was opened (it was not) |
| tallent | Reid | "some anonymous blog" put the date up; Garrett is furious | that the editor is beside him; that Wes fed it |
| | Kelsey | this is the third evening; Caroline is polite; Reid is nice | the blog's meaning; the 1 AM walk; the Items |
| | Caroline | what was said in the restroom | — |
| | Wes | NOT what was said in the restroom, ever | — |
| teter_after | Kelsey | "most nights"; no rules; she trusts him (she said so) | that he leaves at 12:38 (she is asleep); where he goes |
| one_am | Caroline | a lie, to Kelsey, **about the two of them**, owed, deferred; he has been bending true things all year (she is told so tonight) | the sentence; the *if*; Lindsay's question; the wrist |
| | Wes | she has "bent things about us too" | to whom, what, when (she does not say; he does not ask) |
| the_binder | Colin | the Fifth Paper posted the date; the plan is due Apr 30; Wes was the fall's incident | who the Fifth Paper is; that Wes is its source |
| four_north | Simone | Wes tutors Mondays; Isaiah's roommate; "the girlfriend from Franklin" exists (Isaiah) | Caroline, the calls, anything of the week |
| | Isaiah | Kelsey; the Arnett women; that Wes has been out late (he hears the door) | where |
| tag | A-D-Tau | Wes is on the list; the dislike of Lambda Nu persists | — |

---

## §5 CARRY-FORWARD

### 5.1 Flags out (new; no collisions: grepped `game/episodes`, `save_after_s1e01…s4e05.md`, SERIES_CANON, `room/tools`)
- **Choice flags:** `s4e6Stand` ('inside'|'porch'), `s4e6Cliche` ('laugh'|'sure'|'nothing'), `s4e6Yes`, `s4e6Owen` ('straight'|'hers'|'out'), `s4e6Accounting` ('window'|'assumptions'|'concede'), `s4e6Order` ('trust'|'duck'), **`friendsToast`** ('drank'|'said'|'kelsey'; reserved by bible §5.4, first set here), `s4e6Restroom` ('ask'|'leave'), `s4e6Fun`, `s4e6Walk` ('desk'|'plain'|'half'), `s4e6Door` ('nod'|'okay'|'goodnight'), `s4e6Binder` ('take'|'ask'|'after'); minors `s4e6Hannah`, `s4e6Isaiah`, `s4e6Relay`, `s4e6Installment`, `s4e6Quorum`, `s4e6Item`, `s4e6Sully`, `s4e6Wear` ('blue'|'tie'|'church'), `s4e6Read` ('good'|'twice'|'nothing'), `s4e6Sing`, `s4e6Moms`, `s4e6Simone`.
- **Story flags:** `doubleDate:true`, `owenDeclined:true`, `fifthProcessPost:true`, `holdStillHeld:true`, `studyGroupRestored:true`, `healthCareBanter:true`, `liedAboutUs:true`, `carolineBentToo:true`, `lateWalk3:true`, `restroomUnknown:true`, `binderHeld:true`, `metSimone:true`, `malibuList:true`, `s4e6WesCount:1` (Caroline's "Wes"; S4 total 7), `s4e6CarolineCount` (0, or 1 on c12 GOODNIGHT; S4 total 2 or 3).
- **Counters deliberately incremented:** `calls.count` +3 (69 → 72). `owedCarolineTheLie` stays true (nothing is filed).
- **Not set here (reserved):** `riskManager` (E9, the election), `chairEmpty`, `bindingSignIn`, `breakup2`.

### 5.2 Stat line out (canon expectation)
Kb 27, Kt 16, Kf 16, Kl 21; vouch 5 (spent); Cb 22, tension 21, **trust 22**, Cj 13; Want 14; belief 2; pastIt 6 (frozen), cameBack 7; **calls 72**; radar 7; **lincoln 18**; **owen.trust 12**; **colin 13**; sully 18; isaiah 13; strickland 18. All inside S4 caps.

### 5.3 Carry-forward table (to E7 "Formal")

| Item | State out of E6 | E7 use |
|---|---|---|
| The lie | still unfiled; Caroline now knows it was **about the two of them**; content unknown to her | underneath Fourwinds and the 6:48 call; the reveal is the admission, not before |
| Her plain line | "I've bent things about us too, Wes." Never elaborated | E7 must not have her explain it; it sits under "Are you close?" "No." |
| `friendsToast` | per road | Reid's "same time next month"; Kelsey may quote the toast at the door (room's call); E9's foursome |
| The restroom | unknown to Wes forever | never resolved; never asked of Caroline |
| The wrist | she held it asleep; he eased it out once | E7 cold open: she ties his tie herself ("I'm doing this one."); the hands motif continues |
| Kelsey's cost | never spoken | she is at her best Friday; the body said it Wednesday |
| Moms' Weekend | he is on the list in pen; Pam, Mamaw Jean, Lindsay | Sat 7 PM Malibu Grill; the empty chair |
| Calls | #72 Thu; next #73 | the 6:48 PM Saturday call is not in the desk's voice |
| Late walks | 3 | — |
| "Wes" / "Caroline" counts | 7 / 2 (3 on GOODNIGHT) | continuity reads `s4e6CarolineCount` |
| Study group | restored; SESSION 12; Lincoln notified weekly | **Tue Apr 13 is SESSION 13** (E8): it meets, and who shows up is the scene |
| Lincoln | installment 2 handed over; the 212/190 count said and half-withdrawn | installment 3 is May; the count is his to mention again once |
| The Fifth Paper | process post up Wed 4:55 PM; Zeta saw it; HOLD untouched | written response due Fri Apr 9 (the alumni dinner is Sat Apr 10 [SEALED §0.7]); hearing Tue Apr 27 |
| IDS | Gretchen's fall beat offer, unanswered | room's call; a thread for E8-E11 |
| Owen | declined; has a hearing date he keeps to himself; "the fall" untouched | speaks for himself Apr 27 |
| Political banter | revived (#71) | next: Indiana's Senate primary (May 4), verified by date |
| Reid | pitch, cliché, toast, "same time next month"; radar 7 | E8's screen insert; nothing in E7 but the 8:10 text |
| Colin's binder | in Wes's room | E9 elections (risk manager); delivered Apr 30 |
| Simone† | met; Thursdays; "Booker" | Isaiah away Sat Apr 10 (said in passing) |
| Zeta | drafting at 11 PM Tuesday; Strickland at the head of the table | E7 [SEALED] |
| Sully | 55 on Thu Apr 8 | 56 Fri |
| Hannah | Monday Apr 5 number sent | Mon Apr 12 |
| Dani | not on the page | bad coffee Mon Apr 12 |
| Sweatshirt | at Read; unmentioned | by absence |
| Touches / hugs | 6 / 3 | unchanged |

### 5.4 Open items for the room
- **Continuity editor:** correct SERIES_CANON §1 Method and the ledger's S4E05 entries to the save (list at the top of this sheet). Add Simone†, SESSION 12, INSTALLMENT 2, the post's headline and its three facts, "Happy wife, happy life" to Reid's spent list, and the DORMANT THREADS table (all four threads on the page in E6).
- **Writers verify before drafting:** the Oct 21 post's text (does it name Julie?) for Owen's "She left my mom in"; Lincoln's and Owen's phone skins; that "Counsel" is Lincoln's address for Wes at the table.

---

## §6 WORD TARGETS (≈29,550 on one path; hard ceiling 33,000)

| Scene | Words |
|---|---|
| cold_open | 1,600 |
| seventy | 1,500 |
| the_pitch | 2,100 |
| owen_says | 1,300 |
| wells_tuesday | 3,800 |
| seventy_one | 2,000 |
| proper_channels | 1,300 |
| what_it_can_prove | 1,500 |
| tallent | 5,600 |
| teter_after | 3,000 |
| one_am | 3,000 |
| the_binder | 1,300 |
| four_north | 1,200 |
| tag | 350 |
| **Total** | **≈29,550** |

Bible §10 target 29k; +15% allowance = ~33k. The four revived threads ride on scenes that already existed or on calls (Wells carries Lincoln and the Items; the banter is call #71; the Fifth Paper adds `owen_says`, `proper_channels` and half of `what_it_can_prove`, about 3,400 words, which is the whole overage). If a draft runs long, cut in this order: Rhett's line in cold_open; the IFC call in proper_channels; Tack in the_binder; the wall post in the_pitch. **Never cut:** the silence in one_am, the wrist, Lincoln's read, Owen's no.

---

## §7 ERA AND PHONE NOTES
- **Wes:** iPhone 3GS; SMS in threaded bubbles; contacts *Kelsey (Scoreboard: Undefeated)*, *Corrections Desk*. He reads the post on Lincoln's laptop (Blogspot; no mobile theme worth using in 2010).
- **Caroline:** BlackBerry Bold; capitalized, punctuated; the desk register by text. A landline at the IDS for the Dean's office call (a newsroom phone; she does not use her own number).
- **Kelsey:** blue Razr; lowercase, T9; "ur", doubled exclamation marks; ringtone "Hey, Soul Sister" for him.
- **Reid:** white iPhone; the Range Rover's radio (FM; no Bluetooth audio banter).
- **Facebook (2009-10 layout):** wall-to-wall posts; "like" exists; Kelsey's post on Caroline's wall is visible to mutual friends.
- **TV:** CBS carried the final (V). No announcer is named on the page.
- **Blog:** thefifthpaper.blogspot.com; About box empty; comments on. The post has a time stamp (4:55 PM). No comment count is given.
- **No one at Tallent is 21.** No alcohol is served or drunk. The toast is sparkling water.

## §8 NEEDLE-DROPS (titles only; no lyrics, ever)
- **"Bulletproof" (La Roux).** UK single June 2009; on the US Hot 100 in spring 2010 (later peak No. 8). On the Range Rover's radio, Wed Apr 7, ~6:50 PM (`tallent`). Released by scene date: yes.
- "Hey, Soul Sister" (Train): Kelsey's ringtone (established; no new placement).
- No music at Tallent is named. No music on the walk. "Haven't Met You Yet" stays held for E7.

## §9 VERIFIED CALENDAR

| Date | Fact | Status |
|---|---|---|
| Mon Apr 5, 2010 | NCAA final: **Duke 61, Butler 59**, Lucas Oil Stadium, Indianapolis, CBS | V |
| | Final seconds: Hayward's baseline jumper over Zoubek misses; Zoubek fouled, makes the first (61-59), misses the second intentionally with 3.6 s left; Hayward's heave from about half court hits **backboard, then rim**, and bounces out | V (accounts differ by a few tenths on the clock; use "3.6" once) |
| | Tip time | **Not confirmed.** One summary table gives a 9:21 PM start (probably Eastern). The page says "a little before eleven-thirty" for the end and gives no tip time |
| Tue Mar 23, 2010 | Patient Protection and Affordable Care Act signed | V |
| Tue Mar 30, 2010 | Health Care and Education Reconciliation Act signed (one week later) | V |
| — | No public option in the law as enacted; CBO scored the package as reducing deficits over 2010-2019 (about $138 billion in the estimate found) | V for the fact; **no dollar figure on the page** unless a writer re-verifies it |
| — | Coverage expansion mostly begins 2014 | H (well established); allowed |
| — | Page counts of the law (any number) | **NOT verified; off the page** |
| — | Location of the Mar 30 signing | not verified; off the page |
| Apr 5 and Apr 7, 2010 | Central Indiana: storms with hail late on Apr 5 (warm front) and the evening of Apr 7 ahead of a cold front; the first week of April well above normal | V for the region; **Bloomington specifics NOT verified.** On the page: "warm for April" early in the week; "it had rained and stopped" Wednesday evening; "the air had turned" at 1 AM. No hail, no numbers |
| — | Restaurant Tallent: 208 N. Walnut St. (on the square); dinner 5-10 PM, Mon-Sat; local and seasonal menu that changed several times a year; tasting menus offered | V |
| — | A duck course at Tallent in April 2010 | not verified; user canon; kept generic (no farm, no preparation named) |
| — | "Bulletproof" (La Roux): UK June 2009; US Hot 100 peak No. 8 in 2010 | V (US release date not pinned; "on the radio in April 2010" is M-H) |
| — | IU's discipline office name in 2010 ("Office of Student Ethics") | **NOT verified.** Page uses "the Dean of Students' office" only |
| — | Process terms in the post ("written response", "hearing", "three business days", "abeyance") | fictional process for a fictional case; consistent with page canon (Dean Nakamura's office; the Feb 12 notice). Not presented as IU's actual 2010 code |
| Tue Apr 27, 2010 | Zeta's hearing (bible §0.12); Fri Apr 9 written response (room; consistent with §0.7); Fri Apr 30 ruling = three business days | bible canon |
| Mon-Thu Apr 5-8 | weekdays check (Apr 4 was Easter Sunday) | V |

## §10 PLANTS [SEALED]
**Budget: none (bible §6.2), and none is used.**
- No Sean (name not used), no Frankie, no Whitney, no Hutch on the page (the empty carrel is an absence, not a plant), no P30/#11, no bridge loan, no Lindsay finding.
- Strickland is seen, silent, through a window: bible C-thread, not a plant. Nothing he holds is shown.
- "Happy wife, happy life" is a cliché in Reid's mouth and nothing more; the narration does not lean on "wife".
- BREAKUP 2 and KELSEY GOES TO DANI: **planted only by temperature** (the wrist; the pen). Nothing of either is on the page. Dani does not appear.
- Caroline's interior: never written, including in `proper_channels`.

## §11 AUDIT CHECKLIST (every item of the user's E6 answers + standing rules)

| # | Item (source) | Where | Check |
|---|---|---|---|
| 1 | Cold open Mon Apr 5, Lambda Nu TV room; Duke 61, Butler 59; Hayward's half-court shot rims out; room on its feet | cold_open | ☐ |
| 2 | Caroline on the porch glider watching through the window; where-he-stands major | cold_open c1 | ☐ |
| 3 | Q1: Reid drops into the Tuesday Commons lunch and pitches the double date: Tallent, Wednesday, the four of them, his idea, his booking | the_pitch | ☐ |
| 4 | Q1: may call back to the S4E04 burgers | the_pitch | ☐ |
| 5 | Q1: ONE new cliché, oblivious man-to-man, fresh, ledger-checked | the_pitch ("Happy wife, happy life…") | ☐ |
| 6 | Q1: NONE of the six spent lines reused as new | the_pitch, tallent | ☐ |
| 7 | Q1: nobody can say no; Kelsey says yes first and brightest | the_pitch c3 | ☐ |
| 8 | Q2: Tue 8 PM, Wells, 4th-floor west table, the FULL group | wells_tuesday | ☐ |
| 9 | Q2: Lincoln central: the $40 installment to Jim; the Nikon; a statistician's read; "Ambassador"; "Ma'am" per ledger | wells_tuesday | ☐ |
| 10 | Q2: desk register under the table, half-sheet Items about tomorrow's dinner | wells_tuesday | ☐ |
| 11 | Q2: Kelsey knows the group exists and is fine with it | wells_tuesday m5 | ☐ |
| 12 | Q3 REDO: Caroline asks Wes to ask Owen for his account in his own words | seventy | ☐ |
| 13 | Q3 REDO: Wes asks; an Owen scene, short, in Owen's voice | owen_says c4 | ☐ |
| 14 | Q3 REDO: OWEN DECLINES: he went to the Dean; he doesn't want a separate account out there | owen_says | ☐ |
| 15 | Q3 REDO: Caroline respects it fully | wells_tuesday (steps) | ☐ |
| 16 | Q3 REDO: she uses what Wes gave her as BACKGROUND to ask officially, on the record; never names Owen, Cole, Reid, Wes | proper_channels | ☐ |
| 17 | Q3 REDO: a mostly PROCEDURAL post: how hearings work, the calendar, what "abeyance" means | what_it_can_prove | ☐ |
| 18 | Q3 REDO: a little real information, one or two confirmed non-identifying facts | the date/deadline; "more than one… Yes." | ☐ |
| 19 | Q3 REDO: Wes reads it and sees how much stands on what he told her without a word showing | what_it_can_prove | ☐ |
| 20 | Q3 REDO: the HOLD draft stays held and untouched | proper_channels | ☐ |
| 21 | **User correction: "Ask me in the fall" is about RUSHING LAMBDA NU, never the story** | seventy (never cited); owen_says ("It's April." / "The house one's still the fall.") | ☐ |
| 22 | "It prints what it can prove." | what_it_can_prove | ☐ |
| 23 | Q4: political banter returns: the health-care law (Mar 23; reconciliation Mar 30), on a call | seventy_one | ☐ |
| 24 | Q4: she has read the bill; he argues the accounting; the public option is her sore spot; facts verified by date | seventy_one c6 | ☐ |
| 25 | Double date at Tallent, Wed; Reid orders for the table ("trust me") | tallent c7 | ☐ |
| 26 | Reid's toast to "friends"; all three others hate it and can't say no | tallent c8 | ☐ |
| 27 | Kelsey relentlessly cheerful (third forced Caroline evening in eight days) | tallent | ☐ |
| 28 | Caroline impeccably polite; the desk can't speak | tallent | ☐ |
| 29 | Q5: the restroom offscreen; back laughing at the same thing; won't say what; "Girl stuff," cheerful and closed | tallent | ☐ |
| 30 | Q5: Wes never learns; truce or oven mitts genuinely unclear | tallent, teter_after c9 | ☐ |
| 31 | "Bulletproof" (La Roux) in Reid's Range Rover | tallent m10 | ☐ |
| 32 | Wes's exact, unsaid read of Caroline with Reid (S4E01 runner) | the_pitch, tallent | ☐ |
| 33 | Q8: Kelsey at Teter after, [X] heat 4; she never says a word against the evening; "fun" | teter_after c10 | ☐ |
| 34 | Q8: the cost ONLY in her body: urgent, a little desperate | teter_after | ☐ |
| 35 | Q8: she won't let go of his wrist, even asleep; Wes reads it; the narration doesn't spell it out | teter_after | ☐ |
| 36 | Q8: he eases his wrist out of her sleeping hand to go; once, plainly, no comment | teter_after | ☐ |
| 37 | Q6: the 1 AM walk; twenty silent minutes | one_am | ☐ |
| 38 | Q6: "The duck was good." / "The duck was good." | one_am | ☐ |
| 39 | Q6: not ready to file the correction, but he lied ABOUT THEM (escalates "About you. Sort of about you.") | one_am c11 | ☐ |
| 40 | Q6: he'd prided himself on always saying TRUE things about them, even when not the whole truth | one_am | ☐ |
| 41 | Q6: this time he told a lie; he doesn't know what that means | one_am | ☐ |
| 42 | Q6: almost feels more honest about simply lying than about bending the truth into a shield | one_am | ☐ |
| 43 | Q6: he stops: rambling, nothing new told | one_am | ☐ |
| 44 | Q7: Caroline's desk-register ruling on bending vs lying (a shield is still a thing you hold up) | one_am | ☐ |
| 45 | Q7: then ONE plain sentence, out of the desk voice: she has bent things about them too | one_am | ☐ |
| 46 | Q7: then Read's door; no prying; no content of the lie revealed | one_am c12 | ☐ |
| 47 | Bible C: Colin hands Wes the risk-plan binder | the_binder c13 | ☐ |
| 48 | Bible C: Isaiah and Simone† (IU junior, social work, Banneker volunteer) | four_north | ☐ |
| 49 | Bible C: Strickland seen through a Zeta window (the written response) | wells_tuesday (walk home) | ☐ |
| 50 | TAG Thu Apr 8: the Malibu Grill list, *Moms' Weekend dinner Sat 7PM — Arnett +3 (Pam, Jean, Lindsay) + WES.* | tag | ☐ |
| 51 | THREADS: Wells study group with Lincoln; the Fifth Paper; IDS byline life; political banter | §THREAD MAINTENANCE | ☐ |
| 52 | LENGTH: ≤ ~33k on the canon path; threads folded into existing scenes | §6 | ☐ |
| 53 | WRITE ONLY FOR THE PLAYER'S PATH; no either-or narration; `if` versions where a choice matters | all | ☐ |
| 54 | PRIVACY / DAILY VISIBILITY: a public sighting every day (Mon porch; Tue lunch + Wells; Wed dinner; Thu lunch) | cold_open, the_pitch, wells_tuesday, tallent, the_binder (one line) | ☐ |
| 55 | CHEATING RULE / ERA PACING: no kiss, no almost, no touch between Wes and Caroline | all | ☐ |
| 56 | "I love you" SERIES RULE: nobody says love to Caroline | all | ☐ |
| 57 | "Wes" vs "Kincaid": "Wes" once (one_am); "Kincaid" everywhere else | all Caroline scenes | ☐ |
| 58 | MUTUAL JEALOUSY: small, dry, never a fight | tallent | ☐ |
| 59 | WHY CAROLINE IS INTO WES — HE CARES: one small deniable poke | seventy_one | ☐ |
| 60 | WES RATIONALIZES: *Reid means well.*, sincere, uncorrected; and none after the walk | the_pitch, tallent; one_am | ☐ |
| 61 | NO TERMS / calls unchanged: #70, #71, #72; no call Wednesday | seventy, seventy_one, four_north | ☐ |
| 62 | Plant #6: Caroline never says a plain "I'm sorry" | wells_tuesday, one_am | ☐ |
| 63 | BREAKUP 2 / KELSEY GOES TO DANI: planting only; nothing on the page; Dani absent | §10 | ☐ |
| 64 | SEALED: nothing of §10; Sean's name unused; Caroline's and Kelsey's interiors never written | all | ☐ |
| 65 | CHARACTER KNOWLEDGE: CALLBACK PLAN one-scene rule; WHO-KNOWS-WHAT honored | §4.5, §4.6 | ☐ |
| 66 | Romance every episode: Kelsey [X]; the Items and the walk | teter_after; wells_tuesday, one_am | ☐ |
| 67 | Stats inside S4 caps; flags collide with nothing | §0.1, §5.1 | ☐ |
| 68 | Real-world facts only as verified in §9 | cold_open, seventy_one, tallent | ☐ |
| 69 | Public title "Friends" and end card "Next: “Formal.”" | header, tag | ☐ |

## THREAD MAINTENANCE (STANDING DIRECTION: REVIVE DROPPED THREADS)
- **Tuesday study group at Wells, with Lincoln:** `wells_tuesday` (Tue Apr 6, full group, SESSION 12; reconvened in `seventy`). **Lincoln as a presence:** `wells_tuesday` (central), `what_it_can_prove` (the ledger, next door), `four_north` (through the wall). Next: SESSION 13, Tue Apr 13 (E8).
- **The Fifth Paper:** `seventy` (the request), `owen_says`, `wells_tuesday` (the steps), `proper_channels` (the reporting and the post), `what_it_can_prove` (Wes reads it), `tallent` (Reid mentions it), `the_binder` (Colin mentions it).
- **Caroline's IDS work (byline life):** `seventy` (the parking brief; Gretchen's fall offer), `proper_channels` (two inches by six; no name on it). One beat rides on the Fifth Paper reporting (the newsroom telephone).
- **Political banter:** `seventy_one` (the health-care law). Next planned: Indiana's Senate primary, May 4 (E11-E12).
- **All four threads are on the page. DORMANT THREADS table: all rows reset to "S4E06".**
- **EPISODE LENGTH: MAY GROW TO FIT, NOT BALLOON:** ≈29,550 against a 29k target and a 33k allowance. One new standalone scene pair (`owen_says`, `proper_channels`) is required by Q3 REDO; everything else is folded into scenes the bible already had.

## §12 HAND-OFF

| Group | Scenes | Tier-1 | Model | Note |
|---|---|---|---|---|
| **A · The Desk** | seventy, wells_tuesday, seventy_one, one_am | yes | **Fable** | The request ("Asked. Not informed."); the group reconvened; **Lincoln's read, the $40, the Nikon, "Ma'am"**; the Items under the table and "It reopens at one."; Strickland's window; **the banter** (the law, the accounting, "merely *furious*"; the small "cares" poke); **the walk**: twenty silent minutes, the duck twice, "about us", the shield, her ruling, **"I've bent things about us too, Wes."**, the door (c12). Only this group writes "Wes" from Caroline (once). |
| **B · Kelsey** | cold_open, the_pitch, tallent, teter_after | yes | **Fable** | The shot and where he stands (c1); the pitch, the one new cliché, Kelsey's bright yes; **the dinner** (order, toast, the blog, the restroom offscreen, "Girl stuff."); **Teter [X] heat 4**: the cost only in her body, the wrist, asleep, eased out once with no comment. The restroom is never explained. |
| **C · The Paper** | owen_says, proper_channels, what_it_can_prove | yes (Caroline; W/C by text) | Opus | **Owen's no in Owen's voice** ("It's April."; the fall is the house); Caroline's reporting, exterior only, never a name; the IDS brief; **the HOLD not opened**; the post and its three facts; Wes sees what it stands on. |
| **D · The Houses** | the_binder, four_north, tag | no (tag is [ext]; Kelsey by text only) | Opus | Colin's binder ("You've been the incident."); Simone† introduced, distinct; Isaiah's bruise; the list "in PEN"; #72 in one sentence; the corkboard. |

**Seams.**
- **B → A (Mon):** `cold_open` ends 11:36 with Wes walking Kelsey to Teter. `seventy` opens 12:42 on the Briscoe stairs. B does not stage the walk; A does not stage the game.
- **A → B → C → A (Tue):** `seventy` plants the request and the 8 PM group. `the_pitch` 12:15-12:52. `owen_says` 4:40-4:58 (C owns the relay text, m3). `wells_tuesday` opens 7:52 on the steps: **A writes Wes reporting Owen's words; C does not write Caroline's response.**
- **The "staircase" answer:** A plants it in an Item (9:15 PM Tue); B pays it at Tallent. B must use the words "A staircase." and nothing longer.
- **A → C → C → B (Wed):** `seventy_one` ends 1:01 AM. `proper_channels` 9:05 AM-4:55 PM. `what_it_can_prove` ends 6:30 on the Briscoe steps (m8, m9 set `s4e6Wear`, `s4e6Read`). `tallent` opens 6:40 at Teter.
- **B → A (Wed night):** `teter_after` ends at Kelsey's door at 12:41 with the watch back on. `one_am` opens at Read's east door at 12:58. **A never mentions the wrist. B never mentions where he is going** (the reader knows from the 10:50 Item).
- **A → D (Thu):** `one_am` ends 1:44 AM. `the_binder` 4:30 PM carries Thursday's lunch in one line. `four_north` closes with #72. `tag` 9:15 PM.
- **"The duck was good." as a line is A's alone.** B may have people praise the duck at the table in ordinary words.
- **"Reid means well."** is B's (twice at most).
- **The Fifth Paper's headline and three facts** are fixed in this sheet; C writes the post's prose; B (Reid) and D (Colin) refer only to "the hearing date" and "a calendar".

*End of the S4E06 beat sheet. Sealed.*
