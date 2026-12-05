# S3E01 — "BID DAY" — BEAT SHEET (PLAYER'S PATH) — SEASON 3 PREMIERE

**SEALED. Writers' room only.** Public title **"Bid Day"** (the S2E08 end card promised *End of Season Two. Next: "Bid Day."*; checked in `game/episodes/s2e08.js`; `season3_shape_PUBLIC.md` row 1 agrees, so there is nothing to reconcile). Subtitle **"The desk is open."** (four words on a porch rail at 10:52). No sealed working title is in play for E1. Built on `DECISIONS.md` (every section; above all the STANDING RULE, the PRIVACY RULE AS CLARIFIED, WHEN THE FRIENDSHIP GOES PUBLIC, the CHEATING RULE, ERA PACING, the Bid Day and nightly-call rulings, MORE CHOICES, the Immy / Dani / Hannah / Kelsey S3 rulings, WES'S INTERIOR ABOUT CAROLINE, CAROLINE CHOOSES HER DAYLIGHT); `SERIES_CANON.md`; `season3_bible.md` §0-§6, §7 E1 (E2 and E3 as neighbors), §8-§13; `save_after_s2e08.md`; `s2e08_beats.md` §5 and §12; `review/s2e08_fresh.md` (what the player actually read); `leads.md` incl. §10; `cast_bible.md` (CURRENT STATE AFTER S2); `research/`; `ENGINE_SPEC.md`. Passages marked **[SEALED]** touch leads §10 and never surface in player-facing text.

**Read before drafting:** `review/s2e08_fresh.md` in full (it wins over this sheet on what the player read); `drafts/s2e08/desk_minute.js` (Dani's mouth, to the comma: the Dani writer quotes nothing from the minute in E1, but must sound like the person who said it); `drafts/s2e08/last_call.js` and `drafts/s2e07/hour.js` (the desk on a telephone); `drafts/s2e08/porch_snow.js` (the Lambda Nu porch, Tack, "Watch check"); `drafts/s2e08/forest.js` (the Saab); `drafts/s1e10/porch.js` (the street with nobody on it: Bid Day is that street with everybody on it); the Immy scenes of S2 as shipped (her caps, her footnotes); SERIES_CANON's desk vocabulary and its never-contradict list.

**STANDING RULE.** Written for the canon save only (`save_after_s2e08.md`). No hedging for roads the player did not take; recap and bios assume the canon save. Choices **inside** this episode get every road written in full; the road this sheet expects is marked **(canon line)** for planning only and is never preferred by the prose.

**The shape in one line.** The lightest hour the show has had: a street full of girls running, a desk that reopens on a porch rail, a telephone in a stairwell every night, a Tuesday at Dani's desk where he is asked to be a regular person, and a Wednesday that is his to spend. One cold fact is laid under it in the last ninety seconds, and he does not see it.

## RULINGS (govern where this sheet and the bible differ)

1. **Bid Day is two beats and both are exterior to her.** (a) 10:00, from the Lambda Nu porch: she runs home in new letters, into Reid's arms first; Wes keeps his face still. (b) 10:52, his phone on the rail: the desk, before her mother. He never crosses the street. She never looks at the porch. The proof that he was first is shown to the player only (a sent folder, one second); **Wes learns it at 11:40 PM because she chooses to enter it.**
2. **No kiss, no confession, no almost, no touch between Wes and Caroline in E1.** The Ballantine walk is a yard apart and stays a yard apart. Surnames in public, always. She does not say "Wes" in E1 (the count stays where S2 left it). He does not say "Caroline."
3. **Stat discipline.** `caroline.bond` +1 once (14 → 15, clamp 15), awarded at the end of `first_call` on every road. **No `tension`, `trust`, `jealous`, `paid` or `ledger` movement anywhere in E1**, whatever the bible's "Ct" tag on major 2 says (the §11 audit table governs). `wes.belief` does not move. `dani.trust` holds at 16 on every road.
4. **Wes's interior about Caroline (§4.4, round 11).** Sincere and never corrected by the prose: *she is Reid's, in public, in the letters. That is the fact and he is going to live in it. The desk reopening is a friend back.* Beside it, unremarked, once per Caroline scene at most: what he does. In E1 that is: he looks at the phone on the rail before he looks at anything else. The narration never winks.
5. **The nightly calls begin and are counted.** Mon 11:40 PM (stairwell, 14 min) · Tue 11:52 PM (the Saab, 6 min) · Wed 6:55 PM (study-hours break, 4 min; "It will not always be eleven") · Thu 11:26 PM (the Saab, 11 min). `calls.count` 0 → 4. The Wednesday call is early **so that it is over before Immy's text exists.** He tells Caroline nothing false on any road and is asked nothing about his evening.
6. **Immy's Wednesday is a real choice, declinable without penalty, never medicinal.** He is single and owes nobody an account (CHEATING RULE: not engaged). IMMY is the planning line. If taken: explicit, dramatized, literary-raw, quick and bright, both adults (she is 20, he is 18), no consent check-ins, no summary except as a bridge, 900 words maximum for the explicit passage. If declined, she is funny about it and Jan 19 is still hers to offer.
7. **Dani's Tuesday is not the front-door talk.** That is E3 (Jan 21), and nothing here pre-empts it. She is not angry yet, she is busy with her own life, she is never told about any hookup, and the minute of Jan 8 is not quoted by either of them. The back way continues (`backWay` is only touched on the IMMY road, Thursday).
8. **The yellow scarf.** One sentence, at speed, in a crowd of sky-blue shirts: a girl shouts "Thank you!" at a bus driver. He does not see her face. The prose does not linger, does not repeat the color later, and no log, hint or card mentions it. `kScarfClocked` is not set.
9. **Tack is his Big and nobody says so.** Lindsay, the Arnetts, Franklin: not in E1.
10. **Sealed nouns stay sealed.** Mrs. Carrow has no first name. Caroline does not say "sister" about a person. No Frances/Frankie, no Library in the sealed sense, no Bird. The one plant is the word **"again"** (#13), spoken once, in a cutaway Wes is not in.
11. **Real-world facts** on the page are limited to §9's verified list. No thermometer reading is stated (the bible's "nine degrees" is cut: unverified); "below freezing" and old snow are verified. No real player is named.
12. **Wes's phone is a black iPhone 3GS** (SMS, no read receipts). `s2e08_beats` §7 said "LG flip" in error.

---

## 0. HEADER

```js
CC.registerEpisode({
  id: 's3e01', season: 3, number: 1,
  title: 'Bid Day',
  subtitle: 'The desk is open.',
  airDate: '2010-01-11',
  era: { phone: 'iphone3gs', social: 'fb2009',
         phones: { caroline:'blackberry', reid:'blackberry', dani:'razr', hannah:'razr',
                   sully:'razr', immy:'razr', nora:'razr', lincoln:'razr' } },
  previously: [
    'In December a green-stickered letter from Columbus, Ohio held your membership "in abeyance." The chapter voted twenty-six to four to keep you anyway. You answered Question 9 yourself, in your father\'s black pen, and mailed it certified.',
    'On a Sunday in December you told Dani you loved her. Two days later she made her case, and she was right. In January you asked her for a minute and she kept it. "You get the desk. You get \'Hi, Carmel.\' You get slips when it\'s funny." Tuesdays, four to eight.',
    'A basement on Morse Reservoir. Hannah stopped and asked where you were just now. You said: "…Illinois." "Okay. Thank you." Later: "Text me a number like your guy does. Not six."',
    'New Year\'s Eve, a garage in Beverly. Sully Sullivan, three days dry, telling one person. He has texted you a number every morning since.',
    'Christmas Eve, your father\'s garage. He told you a year, and what he did in it. Then: "I\'d like to hear about whoever\'s holding yours."',
    'An hour on the telephone with one of you in next year. A laminated card in capitals: IF THE DESK IS CLOSED. Five rules. A curb on West 18th Street where she did not get out and you did not ask.',
    'January 6, 11:59 PM: "The desk closes at midnight and reopens on Bid Day, by order of people who have never read it. Corrections will accumulate. The desk regrets the schedule." You sent one word: "Yet." Your phone rang once.',
    'You filed to a closed desk anyway. A birdhouse carrying first snow. And: "Jordan Ave., 8:41 PM. A hand, on the back of a neck, two seconds. The source saw it. No reply requested."',
    'Room 3N, standing up. Owen Renner said yes, with two conditions: "I say it. Me. Nobody types me." And: "Cole gets asked first."',
    'On a side door step on Tenth Street: "It was nine in September. It is four."',
    'Brick, on the Lambda Nu walk: "Monday. I\'m telling him Monday. You said you\'d stand there."',
    'Tack, from the far end of the porch: "Watch check." You said: "On."'
  ],
  castIntro: [],
  start: 'cold_open',
  scenes: { /* §4 */ }
});
```

`previously` is twelve lines across the whole of Season 2, Wes's knowledge only, canon save only, no S3 fact in it. **Writers: check every quoted string against `review/s2e08_fresh.md` and the S2 digests before shipping; where a digest differs by a comma, the digest wins.** Dani's line of Dec 15 is described and not quoted. No sealed noun.

### 0.1 Meter caps and stat envelope (S3; repeat in the file header comment)

Romance meters (`caroline.bond/tension/trust`, `dani.bond/trust`, `hannah.bond/line`, `kelsey.bond/trust`) cap **30**. Every other 0-N meter caps **20**. `wes.want` −12…+12. `wes.belief` −5…+5 (S3 floor 1, ceiling 3; Caroline/Reid evidence only). `wes.temperFloor` 0-5; `wes.temper` no S3 award above 6, no blow. `wes.politics` ±10. **S3 award stops:** `caroline.bond` 18, `tension` 18, `trust` 18; `ruthann.bond` 13. Uncapped counts: `wes.asks`, `otr.played`, `caroline.paid`, `kelsey.ledger`, `calls.count`, `backWay`. The engine does not clamp; every `fx` here is written with its clamp.

| Stat | In | E1 movement | Out |
|---|---|---|---|
| caroline.bond / tension / trust / jealous | 14 / 16 / 15 / 9 | bond +1 once (`first_call`, clamp 15); others 0 | 15 / 16 / 15 / 9 |
| calls.count | 0 | +1 Mon, Tue, Wed, Thu | 4 |
| backWay | 1 | +1 on IMMY (Thu 6:50 AM) | 2 (IMMY) / 1 (FLOOR) |
| wes.want | 7 | +1 if the form is pocketed | 8 / 7 |
| wes.belief / temper / temperFloor | 3 / 3 / 2 | temper reset to floor at open; no awards | 3 / 2 / 2 |
| dani.trust / bond · dani.anger | 16 / 11 · 0 | holds | 16 / 11 · 0 |
| hannah.bond / line · hannahCount | 14 / 13 · 4 | none | same |
| ruthann.bond | 9 | none (her column is a cutaway) | 9 |
| wes.asks | 21 | +1 on each plain question he asks (c5 "How was it?", c8 any, m11 ask) | 21-24 |
| tack / sully / lincoln / isaiah / colin | 13 / 13 / 12 / 10 / 9 | each at most +1 (clamp 20), where §4 says | ≤ +1 each |
| lambda.standing, reid.radar, whitney.interest, strickland.grudge, case.owen, fatherSon, nora.trust, cole.thaw | 8, 7, 7, 13, 12, 12, 11, 7 | **0** (whitney.interest moves in the tag by set, not by choice: 7 → 8) | whitney 8 |

---

## 1. HOW THE SAVE BENDS THE BIBLE

The bible's E1 stands. What the canon save and the DECISIONS add:

1. **`lastWord:'yet'`** governs her third backlog item ("The desk rang once. The desk considers the item answered and declines to say how.").
2. **`lastFiled:'text'`** (the hand, "two seconds") is what her first correction corrects; **`filed:'text'`** (the birdhouse) is acknowledged in passing on the Monday call ("The birdhouse is received. The desk has no correction to a birdhouse."), not in the 10:52 texts, which stay three.
3. **`owenTerms` / `owen11`**: her second item approves whose words they will be. On the call, Owen is one of his three openings.
4. **`brickMonday`**: paid at 4:50 PM. **`tannerCouch`**: paid ten minutes later.
5. **`hannahNews` / the review**: paid by text Monday afternoon. Monday's number is 17 (Sat 31, Sun 4).
6. **`daniTuesday` / `daniKept`**: paid Tuesday 4-8, with the fish.
7. **`immyJan` ("the 11th stands")**: paid in Lowell's seminar; the bookmark at p. 412.
8. **`sullyBack`**: dry since Dec 28. The numbers are **fourteen** (Mon), **fifteen** (Tue), **sixteen** (Wed), **seventeen** (Thu). Wes sends the same number back, daily; that is not a choice.

**Changes to the bible's E1 (also logged in the bible §13 as S3.E1 notes):**

- **A thirteenth major** (`e1c13_record`, Thursday's call) and the minors re-dealt (§3). Budget: 13 majors; 12 minors on FLOOR, 13 on IMMY (one over the 9-12 band, by MORE CHOICES).
- **The Wednesday call moved to 6:55 PM** as its own short scene (`four_minutes`), ruling 5.
- **Tuesday's call** is a closing beat of `wells_three`.
- **"Which number he sends"** is Wednesday's (Monday's is fixed at 17 by her reply). "Six" is displayed and locked.
- **"Nine degrees"** cut; **"Lean on Me" from the lounge TV** cut (the telethon it would come from is Jan 22). The FLOOR road has no needle-drop; it has a Vernors.
- **The "ten-minute passing period"** is written as "the passing period" with no number (unverified).
- **New flags** beyond §5.5: `porchHands`, `smolensk`, `firstReport`, `enteredHow`, `breakTold`, `declForm`, `reidExchange`, `thuRecord`, `noraBid`, `tackSeeds`, `ctrlBack`, `teddyMon`, `isaiahLook`, `lincInvoice`, `waxAsked`, `numSent`, `kristenDock`, `bookClub`, `shoeBox`, `hannahSentence`. All checked against every earlier beats file, the save and the shipped episodes: no collision. (`noraAsk`, `fish`, `porch`, `dock`, `card`, `sign`, `count`, `hour`, `numbers`, `seminar`, `controller`, `tanner`, `statement` are taken and are not used.)
- **The couch** (Tanner) is the Lambda Nu **porch** couch for this scene: Wes is in abeyance and does not cross the threshold in E1.

---

## 2. BRANCH MAP

```
cold_open → jordan_ten → desk_open → cut_pin → seminar_nine → brick_porch ★brickStood
  → couch_rings → monday_night → first_call → cut_count
  → ballantine_walk → dani_tuesday → lounge_seven → wells_three
  → wax_dawn → four_minutes ─★immyS3─┬─ IMMY:  collins_cousins → back_door ─┐
                                      └─ FLOOR: floor_drive ────────────────┴→ lowell_form
  → reid_jordan → saab_dreams → tag_meeting → END
```

Two forks. `brickStood` is a fork of stance (both roads continue in the same scene; it is read in E2 by Colin and in E6 by `colin2007Disclosed`). `immyS3` is a fork of road (two full scenes, one stinger each, rejoin Thursday). No other scene is gated.

---

## 3. CHOICE INDEX

**Majors (13).** ★ fork · ◆ read later, no stat now · (P) phone.

| # | id | Scene | The choice | Tag | Sets |
|---|---|---|---|---|---|
| 1 | `e1c1_hands` | jordan_ten | Where his hands go while she runs | Face | `porchHands` |
| 2 | `e1c2_three` (P) | desk_open | Answer the hand: "Three." / "The source did not count." / nothing | Desk | `handCount` |
| 3 | `e1c3_smolensk` ◆ | seminar_nine | Immy's nine minutes: concede Smolensk / hold | Mind | `smolensk` |
| 4 | `e1c4_stood` ★ | brick_porch | Stand beside / speak | Loyalty | `brickStood` |
| 5 | `e1c5_report` | first_call | What he reports first | Desk | `firstReport` |
| 6 | `e1c6_entered` | first_call | "Entered." / "Entered. Before Lake Forest." / the locked question | Desk | `enteredHow` |
| 7 | `e1c7_daylight` ◆ | ballantine_walk | Talk / let her set the distance | Daylight | `dayWalk` |
| 8 | `e1c8_regular` | dani_tuesday | How he asks about her break | Dani | `daniBreakTalk` |
| 9 | `e1c9_mine` | dani_tuesday | What he tells of his own | Honest | `breakTold` |
| 10 | `e1c10_wednesday` ★ (P) | four_minutes (end) | IMMY / FLOOR | Want | `immyS3` |
| 11 | `e1c11_form` | lowell_form | Pocket / hand back / "Ask me in March." | Want | `declForm` |
| 12 | `e1c12_after` | reid_jordan | "Come by after": yes / "I'm a pledge." / "Ask me when I'm not." | Street | `reidExchange` |
| 13 | `e1c13_record` | saab_dreams | What goes on Thursday's record | Desk | `thuRecord` |

**Minors (12 FLOOR / 13 IMMY).**

| id | Scene | What | Sets |
|---|---|---|---|
| `e1m1_seeds` (inline) | jordan_ten | Tack's seeds | `tackSeeds` |
| `e1m2_didshe` (P) | desk_open | Nora: "did she get it" | `noraBid` |
| `e1m3_loan` (inline) | seminar_nine | Immy's Caulaincourt: keep it or hand it back | `immyBook` |
| `e1m4_thumbs` (inline) | couch_rings | Tanner's controller | `ctrlBack` |
| `e1m5_sentence` (P) | couch_rings | Hannah's sentence, three replies | `hannahSentence`, `hannahReview:'cleared'` |
| `e1m6_teddy` (P) | monday_night | Teddy's Sunday call, on a Monday | `teddyMon` |
| `e1m7_looking` (inline) | monday_night | Isaiah: "You watching or you looking?" | `isaiahLook` |
| `e1m8_invoice` (inline) | wells_three | Lincoln's invoice for chaperone services | `lincInvoice` |
| `e1m9_wax` (inline) | wax_dawn | Sully's wax | `waxAsked` |
| `e1m10_number` (P) | wax_dawn | Wednesday's number to Hannah (six is locked) | `numSent` |
| `e1m11_haiti` (P) | wax_dawn | Text HAITI: give / pass | `haitiText` |
| `e1m12_club` (inline, IMMY) | collins_cousins | "I'm fine with that. Are you?" | `bookClub` |
| `e1m13_front` (inline, IMMY) | back_door | Kristen: "Front's open, you know." | `kristenDock` |
| `e1m14_shoebox` (inline, FLOOR) | floor_drive | Juice's shoe box | `shoeBox` |

Phone choices: 6 (c2, c10, m2, m5, m6, m10, m11 = 7 with Teddy's call). Inline: 9. Longest run without a decision: `dani_tuesday`'s fish (about 900 words). No id repeats an S1E01 or S2E01 id (those used `e1c1_plans … e1c10_porch`, `e1m1_album … e1m5_sat`; every slug here is new).

---

## 4. SCENE BY SCENE

### `cold_open` — "Fourteen"
**SRSC · Mon Jan 11, 5:15 AM · Wes · 1,100 words**

- Dark, old snow banked along the lot, the kind of cold that makes the gym doors stick. No number on it.
- Wes rebounds for Isaiah. The laminated box score lives in Isaiah's bag. One exchange about Saturday is allowed (Illinois, at home, a lead that did not last: 66-60), no player named.
- Isaiah: "Big day on your street." "Not my street." "Then don't narrate. Rebound."
- 5:15 on the dot, the phone on the baseline: **SULLY: "fourteen."** He sends **"fourteen."** back. That is the whole exchange and it is fixed. (`sully.bond` +1, clamp 20: once per episode, here.)
- Then his own, to **hannah**: **"17"**. Interior, two sentences: the rule is any number but six; Saturday was 31 and Sunday was 4; he does not know what they mean and suspects that is the point.
- Isaiah, shooting: "You got a lot of mail for five in the morning." "It's numbers." "That's worse."
- `set` `wes.temper` to `wes.temperFloor` (2) here, as S2 did at each open.
- Out on the walk back: buses already idling on Fee Lane with paper signs in the windshields. He does not know what they are for until he does.

`log`: "Fourteen from Sully. Seventeen to Hannah." Flags: `bidDay` (set here, true).
**Audit hooks:** no choice block; Sully's text lower-case with the period; Hannah's thread name is lower-case `hannah`; nothing about Caroline in the interior before the buses.

### `jordan_ten` — "Jordan Avenue" — **TIER-1**
**Lambda Nu porch · Mon 9:40-10:20 AM · Wes · 2,500 words (the bible's largest)**

**Beats.**
- The street as it has never been: every porch full, banners on bedsheets, speakers in windows, six porches playing the same song a half-beat apart ("Tik Tok"). Eight hundred women due down it. Below freezing and nobody in a coat who can help it.
- Wes on the Lambda Nu porch with a shovel he has been issued. Tack at the far end by the bunker door with seeds: "Abeyance don't cover porches. Covers shovels, apparently." Herman B at the storm door. Strand in the camel overcoat narrating arrivals off a legal pad as if they were a procession; Drew counting.
- **`e1m1_seeds`**: Tack tips the bag at him. *Take some* (he has no idea how to do it standing next to a man who does; Tack: "Spit downwind, Catcher. That's the whole course." `tackSeeds:'took'`, `tack.bond` +1 clamp 20) / *"Abeyance cover seeds?"* ("Seeds is how you know you're on the porch." `tackSeeds:'asked'`, same +1) / *shake his head* (`tackSeeds:'no'`; Tack eats his share).
- Ten o'clock: the buses unload at the top of the street and it starts as a sound. Then they come, in packs, by color, each pack breaking toward its own lawn, envelopes in the air.
- Across and three houses up, Kappa Rho's lawn, cream and gold. Half of Zeta has walked over from next door and Reid Halloran is at the front of it with his arms already open, because he is the kind of person who can do that and have it be right.
- **She runs.** Cream jersey with gold letters over a white collar, hair down, the public laugh, the one that carries. He has heard it from a porch before and knows what it is for. She runs like someone who was taught to, and she runs into Reid, and he picks her up off the snow and turns once, and thirty girls scream as if this were the purpose of the day.
- **`e1c1_hands`** (the choice lands on the lift):

| Option | Tag | fx | Result |
|---|---|---|---|
| Both hands on the shovel. Finish the step. | Face | `porchHands:'shovel'` | He clears a step that is clear. Strand, not looking up: "The record will show the walk was maintained." Tack says nothing, which is approval. |
| Hands in his coat. Watch it like weather. | Face | `porchHands:'pockets'` | His left hand finds the laminated card where it lives. He does not take it out. He counts the turn: one. |
| Hands on the rail. Clap when the porch claps. | Face | `porchHands:'rail'` | Lambda Nu applauds everything, by policy and at length. He applauds. Drew: "Louder for the Kappa Rhos, they tip." It is easy, and that is the surprise. |

- On every road: his face stays still. The interior of ruling 4, once, plainly. Then Tack, not turning his head: "Watch check." "On."
- She is set down. She is passed from sister to sister. A blonde with a planner is handed a clipboard and takes it as if it were always hers (Whitney; unnamed here). A woman in a white wool coat stands on the top step and watches the lawn the way a person watches a kitchen (Mrs. Carrow; unnamed here; one sentence).
- **She does not look at the Lambda Nu porch. Not once.** Wes notes that she doesn't, and files it under sense.
- A pack in sky-blue shirts goes past the foot of the walk at a dead run, late, toward a bus at the corner for a house on Third Street; one of them, in a yellow scarf, shouts "Thank you!" at the driver as if he had done it personally. Gone. One sentence. (Ruling 8.)
- The street empties into houses. Doors close on singing. Thirty men are left holding shovels. Strand: "And that is the procession. The chair will entertain a motion to go inside." Wes cannot. He stays on the porch with the shovel and puts his phone face up on the rail, **which is the thing he does before he does anything else.**

`log`: "Bid Day. You watched from the porch." Flags: `porchHands`, `tackSeeds`.
**Audit hooks:** Reid's arms first; no eye contact, no wave, no look; "Watch check." / "On." verbatim; the laugh is the public one and is named as such; the white coat and the planner are unnamed; the scarf sentence appears once and is under 30 words; no thermometer; Tack never says "Big."

### `desk_open` — "10:52" — **TIER-1**
**Lambda Nu porch rail · Mon 10:52-11:10 AM · Wes · 1,400 words · phone**

**Beats.**
- The street quiet enough to hear a storm door. The phone on the rail buzzes against the paint. Thread: **CORRECTIONS DESK.**
- **10:52 AM, four messages, verbatim, in this order:**
  1. "The desk is open."
  2. "Correction. An item filed Friday reported two seconds. It was three. The desk was not looking. The desk is able to count without looking."
  3. "Re: Batesville. Received. The desk notes whose words they will be, and approves."
  4. "Re: one word, 11:59 PM, the sixth. The desk rang once. The desk considers the item answered and declines to say how."
- He reads them standing up with a shovel in the crook of his arm. The first laugh of the season is his, out loud, alone on a porch, at "declines to say how." Tack, from the far end: "That the bank?" "It's a correction." "Them too."
- Interior (ruling 4): *A friend back.* He reads the second one again and does not ask himself why that one.
- **`e1c2_three`** (phone):

| Option | Tag | fx / sms | Result |
|---|---|---|---|
| "Three." | Desk | `handCount:'three'` · sms "Three." | 10:58: "Entered. The desk thanks the source for standing corrected. No reply requested." |
| "The source did not count." | Desk | `handCount:'source'` · sms "The source did not count. The source estimated." | 10:58: "An estimate is a count by a coward. The desk says this with affection and will not say it twice." |
| Put the phone back on the rail. | Desk | `handCount:'none'` · noSend | Nothing is sent. At 11:04: "The desk notes the silence and enters it as agreement. Three." |

- No stat on any road (ruling 3). Each road ends on a line that makes him laugh or nearly.
- **`e1m2_didshe`** (phone, **nora**, 11:06): "did she get it" (no question mark; Nora knows which house and has never been told).

| Option | sms | Result |
|---|---|---|
| "she got it." | `noraBid:'yes'` | "ok." Then: "was it gross" / he may leave that. |
| "ask her yourself." | `noraBid:'ask'` | "i don't have a desk." A minute. "yet" |
| "who wants to know, the board?" | `noraBid:'board'` | "the board always wants to know." |

- Close: he pockets the phone and shovels the walk for real, the whole length, because someone has to have meant it.

`log`: "The desk is open." Flags: `deskReopen`, `handCount`, `noraBid`.
**Audit hooks:** four messages, timestamps all 10:52; desk vocabulary only (Correction / Received / Entered / No reply requested); no "Wes"; no stat; he does not text first.

### `cut_pin` — "The stairs" — **TIER-1** (cutaway, exterior, **under 300 words**)
**Kappa Rho, front hall and back stairs · Mon 10:35 and 11:32 AM · no POV character; camera only**

- Front hall, noise, cream carpet runner, a staircase with a banister polished by seventy years of hands. A woman of twenty-seven in winter white pins a gold lamb to a cream collar. Pleasant. Exact. "Your mother wore this pin. We are so glad, given everything, to have a Whitlock on these stairs again." The girl says thank you in the voice for it.
- Forty minutes on. The back stairs, by the kitchen, where the noise is a wall away. The same girl, alone, a BlackBerry at her ear, standing very straight. "I called the moment I could, Mother." A pause the length of someone else's sentence. "Yes. On the stairs."
- She lowers the phone. For one second the screen is toward us: **Sent Items. Three messages above one. 10:52 AM.** *(The engine shows four lines; the top line "The desk is open." makes four. Write the card as: a sent folder, the top entries all stamped 10:52, the outgoing call stamped 11:32.)* Then her thumb, and it is dark.

Flags: `motherSecond`. **[SEALED] Plant #13: "again."** One word added to "given everything." No one reacts to it.
**Audit hooks:** no interior; no first name for the woman; Caroline's name is not used (she is "the girl," "a Whitlock"); under 300 words; the times agree with `desk_open`; she does not smile at the phone, look out a window, or touch her wrist.

### `seminar_nine` — "Nine minutes"
**Ballantine, a seminar room · Mon 2:30-4:20 PM · Wes · 1,900 words**

- Lowell's spring seminar, first meeting, a long table and twelve people. (Course title and number as SERIES_CANON has them; if it has none, the door says only LOWELL.) The subject is 1812.
- Immy Daugherty across the table, a sophomore, twenty, from Madison on the river, in a sweater that has lost an argument with a cat. The library-bound Caulaincourt (*With Napoleon in Russia*, Morrow) she lent him in December is in front of **him**, her Madison bus transfer still marking page 412, where he stopped. She slides a note across on an index card: **THE 11TH STANDS.**
- Lowell asks the room whether the army should have stopped at Smolensk. Immy answers before he has finished, Wes answers her, and Lowell sits down and lets it run. **Nine minutes by the wall clock.** It is the most fun he has had in a classroom, and he knows it at the time. She fights dirty and cites pages. Two other students give up taking notes and watch.
- **Sides (writer: align with the S2 digest).** SERIES_CANON has Wes at p. 412 with "He should've stayed in Smolensk." If that line is his, he is arguing for stopping and she for going on, and the two option lines below are **flipped** accordingly (concede = "Then he marches and I'm wrong."; hold = "He stops. Marching on is losing faster."). The table is written for the other assignment; the flags and Lowell's lines do not change.
- **`e1c3_smolensk`** ◆ (minute eight):

| Option | Tag | fx | Result |
|---|---|---|---|
| Concede Smolensk. | Mind | `smolensk:'conceded'` | "Then he winters at Smolensk and I'm wrong." Immy, at once: "You're not wrong, you're early. Wrong is a different page." Lowell writes one word on his pad. |
| Hold. | Mind | `smolensk:'held'` | "He can't stop. Stopping is losing slower." Immy: "That is the most Midwestern thing anyone has said about Napoleon." Lowell: "Time. Mr. Kincaid has the floor and Ms. — has the footnotes. Next week reverse it." |

- No stat. (Read Jan 19 and by Lowell on Thursday: one line of his changes.)
- After, in the hall. **`e1m3_loan`**: he holds out the Caulaincourt; it is hers, on her card. She does not take it. "It's due the twenty-fifth. You are on 412. Returning a book at 412 is a confession." *Keep it* (`immyBook:true`; "Do not move the bookmark. The bookmark is load-bearing.") / *Put it in her hands* (`immyBook:false`; "Fine. I'll hold it hostage. You know where it lives.").
- She goes down the stairs two at a time. He has twenty-five minutes to be on a porch.

`log`: "Nine minutes on Smolensk." Flags: `smolensk`, `immyBook`.
**Audit hooks:** Immy's surname as canon has it or not at all; her note and her texts are all capitals; she is never described as a remedy for anything; nothing about Caroline in this scene; Lowell says nothing about a second major yet.

### `brick_porch` — "Monday" — ★
**Lambda Nu porch and walk · Mon 4:50-5:20 PM · Wes · 1,700 words**

- Dusk at ten to five, the street littered with ribbon and one crushed poster. Initiation week is on inside; the porch is where people come to breathe.
- Brick is already there. He has rehearsed and it shows. "You said you'd stand there." "I'm standing here."
- Colin comes out in shirtsleeves with a legal folder. Brick tells him: **2007**, what he passed across the street and to whom, since when, and when it stopped. Write it from `SERIES_CANON` (Brick is the mole and was turned; Drew's 2007 story; Wes knows it **without Reid's name**, and no one supplies the name here). Brick does not ask to be forgiven. Colin does not interrupt. Herman B leans on Brick's shin throughout.
- **`e1c4_stood`** ★ (Colin, finally, to Wes: "And you knew."):

| Option | Tag | fx | Result |
|---|---|---|---|
| Say nothing. Stand beside. | Loyalty | `brickStood:'beside'`, `brick2007Told:true` | He stays at Brick's shoulder and lets it be Brick's. Colin looks at the two of them. "All right." To Brick: "Then it's ours to say. Not his." To Wes, later, at the rail: "You were furniture. Thank you. He needed furniture." |
| "He told me in November. I held it. That part's mine." | Loyalty | `brickStood:'spoke'`, `brick2007Told:true`, `colin.bond` +1 (clamp 20) | Colin takes that in at the speed he takes in everything. "Six weeks." "About." "While you were in abeyance over a thing you wrote down." "Yes." A breath that is almost a laugh. "Then it's ours to say. Not his. And not yours, Kincaid. You've said enough things for one winter." Brick: "He didn't have to do that." Colin: "No. Write it down, both of you, that he didn't." |

- Both roads: Colin's sentence is verbatim and is the scene's spine. What "ours to say" costs Brick is not decided on this porch (E2 and E6). Colin takes the folder back inside. Brick sits down on the top step as if his strings were cut. "I thought it'd be louder." "It's Colin." "Yeah."
- **(canon line: beside.)** Neither road is rewarded by the prose.

`log` (beside): "Brick told Colin. You stood there." / (spoke): "Brick told Colin. You told him your part."
**Audit hooks:** Reid's name is not spoken; no date in 2007 beyond the year unless canon has one; Wes does not go indoors; Colin never raises his voice.

### `couch_rings` — "The last thing"
**Lambda Nu porch couch · Mon 5:20-5:50 PM · Wes · 1,000 words**

- The porch couch, a plaid casualty under the front window. Tanner Hollis is on it in a gray T-shirt and somebody's parka, no pin, a Zeta pledge on the wrong porch because Sully told him the couch was neutral ground. He has heard none of it and guesses most.
- He closes the envelope question without being asked: "I saw her do the rings. November second. That was the last thing I ever gave him." Write it exactly so and let Wes not fully parse it; Tanner is talking about Sully, a pharmacy counter, and the last time he was any use to a friend in the wrong direction. "So if anybody's still counting envelopes. That's the count." Wes: "Nobody's counting." "Naveen's counting." "Naveen's holding."
- **`e1m4_thumbs`**: a controller comes out of the parka (he carries it, like a rosary). *Take it* (`ctrlBack:'took'`; they have no console and no screen; Tanner narrates a match and Wes loses it anyway: "You threw a grenade and stood near it. In my head. You did it in my head.") / *"Keep it warm."* (`ctrlBack:'kept'`; "Mine. You're on mine. Standing offer.").
- **`e1m5_sentence`** (phone, **hannah**, 5:41 PM): "three people and a table. i made them say the sentence. 'no violation.' also your number this morning was 17 and i liked it."

| Option | sms | Result |
|---|---|---|
| "out loud? with their mouths?" | `hannahSentence:'mouths'` | "with their mouths. one of them had to clear his throat first. it was the best part." |
| "good. 8 am tomorrow?" | `hannahSentence:'emt'` | "8 am. dwayne is driving. dwayne brakes like it's a suggestion." |
| "no violation. congratulations, hannah." | `hannahSentence:'plain'` | "thank you. you can say it normal, i'm not fragile about it. tomorrow's number better be weird." |

- Set `hannahReview:'cleared'` on every road. No stat. She is a friend, a bit further back, and glad.

`log`: "No violation." Flags: `ctrlBack`, `hannahSentence`, `hannahReview`.
**Audit hooks:** Tanner's rings line verbatim; Hannah lower-case, no emoji; nothing flirtatious in either direction; the Carmel rule is not mentioned.

### `monday_night` — "Watching or looking"
**Briscoe 4N-12 and the hall · Mon 9:10-11:38 PM · Wes · 1,000 words**

- Wes enters Briscoe by the back (no count: `backWay` is only incremented where a scene dramatizes it). 4 North: two rice cookers, Lincoln's LINC stocking still on the door, four hundred Bid Day albums going up on the hall's one loud laptop. Maeve, tagged eleven times and typing in every one: **CARE'S A LAMB!!!** He sees one photograph, a lawn, a lift, a turn, from the other side of the street. He closes the laptop for its owner.
- **`e1m6_teddy`** (phone call, HOME, 9:20): Teddy's Sunday call, moved to Monday because Sunday had a Colts-related bedtime dispute. *Pick up* (`teddyMon:'took'`; six minutes; Teddy wants to know if girls really run and how fast; "Tell Isaiah two minutes is a lot" is still his position; Ellen in the background: "Is he eating." `fatherSon` 0) / *"Ten minutes, bud."* by text to Ellen (`teddyMon:'back'`; he calls at 9:31 exactly and Teddy says "That was eleven.").
- Isaiah, from the top bunk, ankle iced, not looking away from film on his own laptop. Wes has checked the phone twice in a minute. **`e1m7_looking`**: "You watching or you looking?"

| Option | fx | Result |
|---|---|---|
| "Watching." | `isaiahLook:'watching'` | "Watching's free. Carry on." |
| "Looking." | `isaiahLook:'looking'`, `isaiah.bond` +1 (clamp 20) | "Okay. Looking costs. Just know what you're paying." He goes back to his film. That is all he will ever say about it. |
| "Rebounding." | `isaiahLook:'rebounding'` | A real laugh from the top bunk, rare. "That's the first thing you've said all year I'd put on a shirt." |

- 11:38: the phone lights on the desk. Not a text. He is out the door with it before the second ring and Isaiah says "Mm" to the ceiling.

`log`: none. Flags: `teddyMon`, `isaiahLook`.
**Audit hooks:** Isaiah does not name her; the photograph is described in one sentence; no comment thread is read aloud.

### `first_call` — "Fourteen minutes" — **TIER-1**
**Briscoe north stairwell (his end) / Read Center, east stair (hers) · Mon 11:40-11:54 PM · Wes · 1,800 words**

**Beats.**
- He takes it in the stairwell between three and four, on the step with the penny. Her end has an echo: concrete, a fire door, a ventilator. She is speaking low and fast, the way a person speaks who has measured how far a voice goes down a stairwell and found it is farther than she likes.
- First line: **"The desk has fourteen minutes, a pin and a paddle. It is in a stairwell. Do not ask which."** He does not have to; a door bangs two floors above her and somebody says "Read's out of hot water again."
- She reports Bid Day **as a schedule**: 8:15 envelopes; 9:40 buses; 10:00 running, "which I am told I did well"; 10:35 a pin; 10:52, an interval; 11:32 a telephone call to Lake Forest; noon, chicken salad; 2:00 a handbook, sixty-one pages, "with a table of contents that does not match it"; 4:00 a paddle, unfinished, "to be sanded and presented to a junior named Bitsy, who is kind and will be my Big, a word I am required to say with a straight face." He laughs at the table of contents; she lets a beat go by so that he can.
- "The birdhouse is received. The desk has no correction to a birdhouse."
- **`e1c5_report`** ("And the source. Five days. In order of importance."):

| Option | Tag | fx | Result |
|---|---|---|---|
| Owen. | Desk | `firstReport:'owen'` | He gives her 3N standing up: the two conditions, and "You left out my mom reading it." She: "Nobody types him. Good. Whoever taught him that sentence should be thanked." "Nobody taught him." "Then thank him." |
| Purvis's three sentences. | Desk | `firstReport:'purvis'` | He gives her the three sentences and the twenty-fifth. She: "A man who needs three sentences to ask one question has been told to ask it. You'll answer the question and not the man." "That's Colin's line." "Then Colin and the desk have never met and agree. Enter that." |
| "How was it?" | Desk | `firstReport:'her'`, `wes.asks` +1 | A pause. "It was loud, and it was what it was supposed to be, and I was good at it. That is three answers. You may have one more." "Did you like it?" "…I liked eleven minutes of it. I'll let you guess which." He does not guess aloud. |

- Then, on every road, unprompted, at the same low speed as the schedule: **"One item for the record. The desk filed before it telephoned Lake Forest. I'd like that entered."**
- **`e1c6_entered`**:

| Option | Tag | fx | Result |
|---|---|---|---|
| "Entered." | Desk | `enteredHow:'plain'` | Silence on the line for exactly as long as it takes. "Thank you." |
| "Entered. Before Lake Forest." | Desk | `enteredHow:'twice'` | "The desk heard itself the first time." Then, lower: "It does not mind hearing it twice." |
| *What did the ring mean.* | — | **locked** · `cond:false` · `lockedHint`: "The desk declined to say how. Rule one: closed, not dead. Not tonight." | Displayed, greyed. |

- After either: `caroline.bond` +1 (clamp 15). This is the only Caroline award in the episode.
- Running out: a door, close, on her end; her voice drops to nearly nothing. "That is a girl with a clipboard. The desk has study hours, a pin and a paddle. It will call. It will not always be eleven." "Received." "Good night, Kincaid." "Good night, Whitlock." The clasp of something clicks; the line goes.
- He sits on the step a moment. Interior, ruling 4, two sentences and stop. `calls.count` +1 (→ 1). The call log reads 14:02.

`log`: "First call. Fourteen minutes. Entered." Flags: `firstReport`, `enteredHow`.
**Audit hooks:** one laugh at least; she never says "Wes," "Reid," "mother" (she says "Lake Forest"); he does not ask about the hand, Reid, or the lift; the locked option is visible on every road; the two verbatim sentences ("The desk filed before…" and "It will call. It will not always be eleven.") are exact; bond clamp written as `Math.min(15, …)`.

### `cut_count` — "Blue ink" (cutaway, exterior, **under 250 words**)
**Read Center, a double room · Mon 11:39 PM-12:01 AM · camera only**

- Two beds, one made like a hospital's. A cream jersey folded on a chair. A girl with a braid at the desk under a gooseneck lamp with an anatomy text. Her roommate takes a coat and a telephone and says "Twenty minutes, Ruth Ann," and goes. The clock on the desk reads 11:39.
- Ruth Ann Yoder does not look at the door. She reads a page. At 11:58 the door opens and the coat is hung up and nobody says anything, and one of them is very nearly smiling and it is not the one at the desk.
- When the lamp across the room is out, she opens the inside cover of the anatomy text and, in blue ink, makes one stroke.

Flags: none. `ruthann.bond` 0.
**Audit hooks:** Ruth Ann speaks no line (if a line is needed, no contractions); the roommate is not named in narration; no interior for either; this cutaway and `cut_pin` and `tag_meeting` are the episode's three exteriors (see bible note S3.E1-6 on the cap).

### `ballantine_walk` — "Under three" — **TIER-1**
**The walk past Ballantine Hall · Tue Jan 12, late morning passing period · Wes · 1,400 words**

**Beats.**
- Fifteen: Sully's, at 5:15, sent back. Then lecture. Then four hundred people on one path between bells, breath going up.
- She is beside him before he knows it, a yard to his left, eyes front, a gold lamb on a cream collar under a navy coat, books in the crook of her arm. **Daylight. The first time in the series.** She does not turn her head, and neither does he, and from ten feet nobody could say who is walking with whom.
- Her speech, verbatim, at walking pace, to the middle distance: **"The handbook permits conversation with fraternity men in daylight in groups under three. It forbids a new member to enter a men's chapter house except at a function her chapter has registered. I have read it more carefully than they have. You are one man on a public walk. I can be seen with you now, Kincaid, in a crowd, between bells. I intend to be. It will not be often: the desk has a paddle and four people keeping its hours."**
- **`e1c7_daylight`** ◆:

| Option | Tag | fx | Result |
|---|---|---|---|
| Talk. | Daylight | `dayWalk:'talk'` | "Whitlock. How's the table of contents." "Chapter four is listed twice and chapter six does not exist. I've written to them." "You wrote to them." "On their own stationery. It was in the packet." He laughs in the open air, on a public walk, and a girl ahead of them glances back at the laugh and not at them. They get ninety seconds of ordinary talk: his eight o'clock, her paddle, whether sandpaper has grades (it does; she has found out). |
| Let her set the distance. | Daylight | `dayWalk:'hers'` | He says "Received," and then nothing, and matches her step. They walk a hundred yards in a crowd without a word and it is the least lonely he has been since New Year's. At the steps: "You're a restful man to be seen with, Kincaid. I'll remember that." |

- No stat on either road. Both roads: the Ballantine steps. The bell tower begins the hour. **Her next class is the other way**; he knows her schedule well enough to know it, and the prose lets him notice and file it under *she had an errand*. She turns back at the steps exactly as the period ends, against the crowd, and is a navy coat among navy coats.
- Do not write who else is on the path. (The tag will.)

`log`: "Daylight. A yard apart." Flags: `dayWalk`.
**Audit hooks:** the speech is exact to the comma; a yard, never less; no touch, no "Wes"; a laugh on the talk road and a dry line on the other; she chose the path, the bell and the turn, and it shows only from outside; no number on the length of the passing period.

### `dani_tuesday` — "Like a regular person" — **TIER-1**
**Briscoe front desk · Tue 4:05-6:55 PM · Wes · 2,000 words**

**Beats.**
- Tuesday, four to eight, her shift. He comes to the front desk on purpose, from the lobby side, because that is what was offered: the desk. Dani on the stool with a highlighter behind her ear, a mock trial case packet gone soft at the corners, the binder, the red pen. "Hi, Carmel." Easy. Not a performance of easy.
- She has a package slip ready and it is funny (Lincoln has received, from Ellen Kincaid, a second box; the slip reads *L. ZHOU — your roommate's mom again — it rattles*).
- Then, capping the highlighter: **"Ask me how my break was. Like a regular person."**
- **`e1c8_regular`**:

| Option | Tag | fx | Result |
|---|---|---|---|
| "How was your break?" | Dani | `daniBreakTalk:'plain'`, `wes.asks` +1 | "See? Wasn't so hard. It was good, thanks for askin'." And she tells it. |
| "How was your break, like a regular person?" | Dani | `daniBreakTalk:'funny'`, `wes.asks` +1 | She points the highlighter at him. "You get one of those. That was it." And she tells it, and she is smiling at the binder. |
| "Start with the fish." | Dani | `daniBreakTalk:'fish'`, `wes.asks` +1 | "Nope. In order. You ask the regular question, you get the regular answer, the fish is in it." He asks the regular question. She tells it. |

- **The break, in her order** (this is the scene; about 900 words; she talks, he listens, residents interrupt for keys twice):
  - **The fish.** Christmas Eve in Merrillville, family only, Nonna in the good chair, seven fishes, and Ray made eight. She names all eight and who ate what. The eighth was smelt, fried, on its own plate at the end of the counter, and nobody was told who it was for, and at eleven Ray ate it himself standing up and said it was fine. "Seven's the number. He made eight. In case." She leaves it there. **She still does not say in case of what, Wes does not guess, and the prose does not either.**
  - **Sophia's pageant.** Sophia, who is seven, had a part (a shepherd with one line; she said it twice because the first one went so well; Gina filmed it on a phone held the wrong way).
  - **The bursar.** She sat on hold forty minutes on the fourth of January and got a fee taken off by being nicer than the person expected. "That's my whole trick. That's the trick."
  - What is hers this term: mock trial (a tournament in February, a witness she has to break and has not figured out how), the desk hours, the aid paperwork done early for once. She is thinking about her own spring and it is plain she likes thinking about it.
- Then: "Okay. Yours. The parts that go at a desk."
- **`e1c9_mine`**:

| Option | Tag | fx | Result |
|---|---|---|---|
| The plain facts. | Honest | `breakTold:'plain'` | He gives the desk parts and gives them straight: his dad and the garage, in one sentence, without the year; Sully and the numbers; the letter mailed certified; Teddy and the foam finger. She asks one follow-up (Sully) and nods. "That's a lot of break." "It was a long one." "Yeah." She does not ask about Chicago or about anybody's name, and he does not offer. What she asked for is what she gets. |
| Less. | Honest | `breakTold:'less'` | "It was fine. Family. Lot of snow." She looks at him for one second longer than the sentence needs. "Okay." She uncaps the highlighter. "That's a regular-person answer too, I guess." Not angry. She writes it down somewhere he cannot see. |

- `dani.trust` holds at 16 on both roads. `breakTold` is read on the dock, Jan 21.
- Out: a resident needs a lockout key; she is already up. "Tuesdays, Carmel." He goes into the lounge, not up the stairs: the television has been turned up.

`log`: "Tuesday at the desk. The fish." Flags: `daniBreakTalk`, `breakTold`, `fishTold`.
**Audit hooks:** her dialect as shipped (dropped g's, "ain't" sparingly); no line from the Jan 8 minute quoted; no touch; she never says she is fine and never has to; nothing about Caroline, Immy, Hannah, Bid Day; he is not let behind the desk; the fish has eight named dishes; "In case." stands alone.

### `lounge_seven` — "Port-au-Prince"
**Briscoe 4N lounge, then the lobby · Tue 6:58-7:25 PM · Wes · 700 words**

- The floor in the lounge in a way it never is on a Tuesday. Cable news: Port-au-Prince, a little after two hours old, a map, a telephone voice, no pictures yet that anyone can understand. A magnitude on the crawl. Nobody jokes.
- Lincoln standing, arms folded. Juice in the doorway. Naveen with the MacBook shut. Sully says "Jesus" and it is a prayer. Tanner asks where it is and Lincoln tells him, exactly, with the distance from Miami.
- Dani has come to the lobby doorway with the desk phone's cord stretched as far as it goes. She and Wes see each other see it. That is all.
- Lincoln: "There will be a number to send money to by morning. There is always a number. I will find it and write it large." He goes to find a marker.
- No choice. The scene is short on purpose.

`log`: "Port-au-Prince." Flags: none.
**Audit hooks:** no casualty figure (none was known that night); no network or anchor named; no text-to-give code yet; no music.

### `wells_three` — "Session" — **TIER-1**
**Wells Library, a fourth-floor table · Tue 9:00-9:50 PM · Wes · then a telephone, 11:52 PM · 1,500 words**

**Beats.**
- Three chairs. Lincoln in the middle one with a folder labeled SESSION 1 (SPRING). "The chaperone of record calls the session to order. I am the quorum. Present: Mr. Kincaid. Present: the Ambassador, newly a lamb. The chair notes the lamb."
- The pin on her collar, small, gold. He has seen it from across a street and from a yard away and now across a table. She sees him see it. "It is a sheep, Kincaid. Go on and say so." "It's a lamb." "The handbook is firm on that point also."
- Work, actually: her paddle is in a tote under the table and she is doing her Kelley reading with a sign-out sheet clipped inside the cover (*Wells — study group — 9:00 to 9:55*, initialed by somebody else). The laugh of the scene is the sheet: "I am signed out to you, Mr. Zhou. By name. You are on a form in that house." "I accept the responsibility. I do not accept the spelling."
- Haiti sits under it, once: Lincoln says the number will be on the lounge whiteboard by eight tomorrow and both of them say "Good" at the same time.
- **`e1m8_invoice`**: Lincoln slides a sheet of graph paper across: INVOICE. *Chaperone services, fall term, 11 sessions. Amount due: one (1) bag jasmine rice, 5 lb, or equivalent.* *Countersign it* (`lincInvoice:'signed'`, `lincoln.bond` +1 clamp 20; Caroline signs the witness line "C. Whitlock, lamb") / *Dispute the session count* (`lincInvoice:'disputed'`; Lincoln produces dates; there were eleven; +1 anyway, he enjoys an audit) / *"Bill the desk."* (`lincInvoice:'desk'`; Caroline: "The desk does not carry rice. The desk will see what its mother's grocer delivers.").
- 9:50: she caps her pen. "Curfew for the unshorn." Surnames at the elevator. She does not look back and Lincoln watches Wes not watch.
- **Later, a closing beat (TIER-1, 250 words):** 11:52 PM, his stairwell. Blower noise on her end: the Saab, parked, engine running. **"The desk has six minutes and a paddle. The paddle is on the passenger seat. It is watching me."** Six minutes: the television in the Kappa Rho front room at dinner, and thirty girls quiet; she says the name of the city correctly. Nothing about the walk; neither of them brings it up, and that is also a way of having had it. "Good night, Kincaid." `calls.count` +1 (→ 2).

`log`: "Wells. Three chairs." Flags: `lincInvoice`.
**Audit hooks:** Lincoln is not a brother and nobody says he is; no stat on Caroline; the Tuesday call is from a car, not her room; "paddle" opening-line runner present.

### `wax_dawn` — "Sixteen"
**Briscoe 4N · Wed Jan 13, 5:15 AM-5:30 PM · Wes · 1,700 words**

- 5:15: **"sixteen."** and back. At 6:05 Sully and Teo come up the stairs from Jordan Avenue in yesterday's clothes and ties, gray with no sleep, smelling of candle wax and a cold basement. Teo has a clipboard he will not put down. They are four days into a week they cannot talk about, and both of them are happy in a way that is hard to stand next to and impossible to resent.
- **`e1m9_wax`**: *"What do they have you doing?"* (`waxAsked:'asked'`, `wes.asks` +1; Sully: "Can't. You know I can't." "I know." "It's nothing bad, Carmel. It's just a lot of standing." Teo: "And reading." Sully: "So much reading.") / *"You smell like church."* (`waxAsked:'church'`; Sully: "Thirteen years of Catholic school and it took a fraternity to get me back in candles.") / *Hold the door and say nothing.* (`waxAsked:'door'`; Teo, passing: an inch of nod, which is a speech).
- Interior, light: Saturday they will be brothers and he will be on a porch. He is fine with it, he tells himself, and for once he is partly right.
- **`e1m10_number`** (phone, **hannah**, 7:40 AM, after her "yesterday was 250. explain." about Tuesday's): Wednesday's number.

| Option | sms | Result |
|---|---|---|
| "1812" | `numSent:'1812'` | "that's a year. years are cheating. accepted." |
| "2" | `numSent:'2'` | "small. i respect it. dwayne says hi, dwayne doesn't know who you are." |
| "90999" | `numSent:'90999'` | (available after `lounge_seven`; always) "i sent mine last night. good number." |
| "6" | — | **locked** · `lockedHint`: "Not six." |

- Day: the whiteboard is up in the lounge by eight as promised, in Lincoln's block capitals: **TEXT "HAITI" TO 90999 — $10 TO THE RED CROSS — GOES ON YOUR PHONE BILL**, and under it a tally column headed 4 NORTH. By noon it reads 14.
- **`e1m11_haiti`** (phone): *Send it* (`haitiText:'gave'`; the auto-reply asks him to confirm with YES; he does; Lincoln makes the fifteenth stroke without looking round) / *Not on his father's phone bill* (`haitiText:'passed'`; he puts a ten in Juice's shoe box instead if on FLOOR tonight, or nothing: no judgment in the prose either way, and Lincoln does not keep a column of who has not).
- 5:30: study hours across the street. He has the evening and nothing in it.

`log`: "Sixteen. The whiteboard." Flags: `waxAsked`, `numSent`, `haitiText`.
**Audit hooks:** no ritual content whatsoever; Sully's number lower-case with period; the 90999 wording stays generic and accurate (ten dollars, Red Cross, charged to the bill); Hannah never gets six.

### `four_minutes` — "Not always eleven" — **TIER-1**
**Briscoe north stairwell · Wed 6:55-6:59 PM · Wes · 600 words, then the fork**

- The phone at five to seven, which has never happened. **"The desk has four minutes and a paddle. It told you it would not always be eleven."** She is in a hallway outside a study room; someone is running a vacuum.
- Four minutes: the paddle now has a first coat ("cream, obviously; I asked for any other color and was shown the same color under two names"); a girl named Whitney has been elected president of the pledge class "by a margin, after the desk declined"; that is all she says about that. He tells her the tally on the whiteboard. "Fourteen at noon." "Then it's past twenty by now. Floors are competitive. Tell Mr. Zhou the desk gave from Lake Forest's telephone bill and enjoyed it."
- "That's time. Good night, Kincaid. Early." "Good night, Whitlock." `calls.count` +1 (→ 3). He was not asked what he is doing tonight and has, at 6:59, nothing to tell.
- 8:20 PM. Thread **IMMY (FOOTNOTES)**: **"KINCAID. PAGE 412 IS A LIE AND I CAN PROVE IT. COLLINS. I BOUGHT THE VAMPIRE WEEKEND YESTERDAY. BRING NOTHING."**
- From the lounge at the same moment, Lincoln's voice: "Twenty-two! Who is twenty-three!"
- **`e1c10_wednesday`** ★ (phone):

| Option | Tag | fx / sms | Result |
|---|---|---|---|
| "on my way. 412 is fine." | Want | `immyS3:1` · sms | "412 IS NOT FINE. SIDE DOOR. EIGHT MINUTES." → `collins_cousins` **(canon line)** |
| "can't tonight. floor's doing a thing for haiti. monday, bring the proof." | Want | `immyS3:0` · sms | "ACCEPTABLE. THAT IS A BETTER REASON THAN MOST. TEN DOLLARS FROM ME IN SPIRIT AND TEN IN FACT, I JUST SENT IT. MONDAY. 412 WILL KEEP. IT HAS KEPT SINCE 1935." → `floor_drive` |

`log` (set in the destination scene). Flags: `immyS3`.
**Audit hooks:** the call ends before the text exists; nothing in the call mentions Immy, Reid or the walk; her caps are total; neither option is framed as right; the decline is warm and costs nothing.

### `collins_cousins` — "A book club with one book" — **TIER-1** (IMMY road)
**Collins, her room · Wed 8:45 PM-Thu 5:20 AM · Wes · 2,000 words, of which the explicit passage is 900 at most**

**Beats.**
- Collins by the side door, limestone and ivy stalks, a hall that smells of someone's curry and oil paint. Her room: a single, books in stacks sorted by grudge, a string of chili-pepper lights, a CD case open on the desk with the cellophane still half on. *Contra*. She has it on already. "Cousins" comes up as he gets his coat off and she turns it up because it is the right speed for being wrong about Smolensk.
- The Caulaincourt (he has brought it, or it was already on her desk: `immyBook`, one line each way) is open to 412 and is reading the offending paragraph aloud, standing on the bed for emphasis, in socks.
- **It happens mid-argument and the argument does not stop.** She gets down off the bed to make a point with her finger on his chest and leaves the hand there, and says, "Hold that thought. No, actually, keep talking, I like it when you're wrong out loud," and kisses him in the middle of his sentence. Heat 4: explicit, quick, bright. Write the bodies plainly and the talk continuously: her sweater over her head with the footnote still going; her glasses put carefully on the Caulaincourt; her on top because she is winning; the bed is a twin and they laugh at it; a condom from the desk drawer handed over like a library card, without ceremony. What drives it is delight: two people who like each other's minds finding out, a second time, that the rest is good too. (Their first was Dec 17, in this room.) He is present for all of it, and that is worth one sentence because it is new. She comes first and says "*There.* Now. Smolensk," and he laughs so hard he has to stop, and then does not stop. No check-ins, no summary inside the passage, no comparison to anyone, no thought of any other person anywhere in the scene.
- After. The album has gone round to the start. Her head on his arm, her feet cold. She says it to the ceiling: **"This is a book club with one book. I'm fine with that. Are you?"**
- **`e1m12_club`**:

| Option | fx | Result |
|---|---|---|
| "I'm fine with that." | `bookClub:'fine'` | "Good. Meetings are irregular. Minutes are not kept." |
| "I like the book." | `bookClub:'book'` | "The book likes you. The book has notes. Later." |
| "Ask me on page 500." | `bookClub:'later'` | "There are 422 pages, Kincaid. That's your answer and you know it." She is not hurt; she is amused. "Fine is fine. I asked so I'd know." |

- He stays. She sleeps like a person falling off a shelf. At 5:15 his phone lights on her floor: **"seventeen."** He sends it back with one thumb, under her blanket, and she says "Tell him good" without waking.
- **Stinger (IMMY):** on the walk out he finds a Collins guest-pass stub in his coat pocket with the laminated card; she filled it out for him at the side door, under *Purpose of visit*: **RESEARCH.**

`log`: "Wednesday at Collins. Page 412." Flags: `immyS3:1` (set at the fork), `bookClub`.
**Audit hooks:** both adults, stated ages only if natural (she is a sophomore of twenty; he is a freshman of eighteen); nothing medicinal, no sadness being cured, no Caroline; "Cousins" and *Contra* only (released that week: §9); the explicit passage ≤ 900 words and is not summarized; the after-line is verbatim; no promise about Jan 19 is made by either.

### `floor_drive` — "Twenty-three" (FLOOR road)
**Briscoe 4N lounge · Wed 8:25-11:30 PM · Wes · 1,900 words**

- He sends the decline and walks into the lounge and is counted. "Twenty-three is Kincaid if he gave." (If `haitiText:'gave'`, he is already a stroke; Lincoln: "Then you are twenty-three in spirit and may hold the marker.") He holds the marker.
- The drive as a floor: Lincoln running the whiteboard like a trading desk; Naveen finally publishing to the floor group, one line, sourced ("4 North: 31 texts, 1 shoe box. Two sources."); Trevor sending up a sign from the front desk with a spelling error that is left alone; Isaiah giving from the top bunk by text and being announced; Kristen and two others down from five "to see what the noise is" and staying.
- **Juice's shoe box.** Nike, lid on, a slot cut in it. He is matching: for every text on the board he puts a dollar in, from a roll, and writes it on the lid. **`e1m14_shoebox`**: *Ask where the roll came from* (`shoeBox:'asked'`; Juice, level: "From before. It's the last of from before. I'd rather it went there." Nobody else asks; Sully looks at the floor and then does not) / *Put a ten through the slot and say nothing* (`shoeBox:'gave'`; Juice writes KINCAID 10 on the lid in ballpoint, the only name on it) / *Hold the lid while he counts* (`shoeBox:'held'`; "Appreciate it." It is the longest sentence Juice has said to him since November).
- Nine-thirty: Sully stands on the ottoman with a can of Vernors. "Okay. I got a toast and it's one word." He takes out his phone and reads his own text of that morning off the screen. **"Sixteen."** The floor does not all know what it means. Enough of it does. Cans go up. Juice's goes up. Sully drinks and sits down fast.
- Wes and Lincoln, later, wiping the tally to recount: forty-one strokes, the box at fifty-three dollars. `lincoln.bond` +1 (clamp 20) if not already awarded in `wells_three`; otherwise none.
- He is in his own bed by midnight with nothing to explain to anybody, and sleeps.
- **Stinger (FLOOR):** he photographs the whiteboard and sends it to HOME. Ellen, 11:48 PM: "Forty-two. I have asked your father to be forty-three and he says Hm, which is yes."

`log`: "Wednesday on the floor. Sixteen." Flags: `immyS3:0`, `shoeBox`.
**Audit hooks:** no music cue (cut); no figure for the earthquake's dead; Sully's toast is the number only; Juice is not redeemed by the prose, only allowed; Immy's reply stands as the last word of that thread tonight.

### `back_door` — "Front's open" (IMMY road only)
**Briscoe loading dock · Thu Jan 14, 6:50 AM · Wes · 800 words**

- Gray, the walk from Collins with his collar up, the guest-pass stub. He comes round Briscoe to the dock without deciding to: it is the way his feet go now. `backWay` +1 (→ 2).
- Kristen (Dani's neighbor on five, sweatshirt, wet hair) is on the dock with her floor's recycling bin, tipping cans. She looks at him, at the hour, at yesterday's shirt. Not unkind. **"Front's open, you know."**
- **`e1m13_front`**: *"I know."* (`kristenDock:'know'`; "Okay." She holds the dock door with her foot.) / *"Habit."* (`kristenDock:'habit'`; "That's a weird habit." "Yeah." "She's not even on till Tuesday." She says it as information.) / *Take the bin's other handle.* (`kristenDock:'bin'`; they carry it in together and she says "Thanks" and nothing else, and that is the kindest version.)
- Nobody says Dani's name except, on one road, as "she." He goes up the back stairs. Interior, one line: he is not hiding anything from anyone who has asked. He takes the stairs quietly anyway.

`log`: "The back way." Flags: `kristenDock`; `backWay` 2.
**Audit hooks:** Dani is not present and not on shift; Kristen does not know where he was; no shame language; `backWay` is incremented exactly once and only here.

### `lowell_form` — "Additional"
**Ballantine, a seventh-floor corridor · Thu 10:40 AM · Wes · 1,300 words**

- Opens with one road paragraph: **IMMY** (he has had three hours' sleep and a shower and has a guest-pass stub in his coat) / **FLOOR** (the photograph of the whiteboard has been printed and is on the board in the Kincaid kitchen by now; Ellen has told him so).
- Lowell's door, open, pipe-less, a radiator. He has a form on the corner of the desk, squared to the edge, and hands it over unrequested: ***Declaration of Additional Major.*** College of Arts and Sciences. History. One signature line is already signed, and it is his.
- Lowell: one line by `smolensk`. *conceded*: "You gave up Smolensk because she was right. Most people give things up because they're tired. I can work with the first kind." / *held*: "You were wrong about Smolensk for nine minutes without once getting louder. I can work with that." Then, either road: "You're in Kelley. I'm not asking you to leave it. I'm asking you to stop pretending this is a hobby."
- **`e1c11_form`**:

| Option | Tag | fx | Result |
|---|---|---|---|
| Fold it once and pocket it. | Want | `declForm:'pocket'`, `wes.want` +1 (7 → 8, clamp 12) | It goes in the coat with the card. "I didn't say yes." "You put it in a pocket. That's the yes that counts in January." |
| Hand it back. | Want | `declForm:'back'` | "Not yet." Lowell squares it to the desk edge again. "It lives there. It's not going anywhere and neither am I, more's the pity." |
| "Ask me in March." | Want | `declForm:'march'` | "March." He writes MARCH on the top margin in pencil and the form goes in a drawer. "I'll ask in February. I've met myself." |

- Out past the seminar room. A bus-transfer bookmark is on the floor under the table, or it is not (it is in the book; do not be cute). Ballantine's stairs, the steps where she turned.

`log`: "A form from Lowell." Flags: `declForm`.
**Audit hooks:** Jim is not mentioned by Lowell; the thing Wes has not told his father stays untold; no teaching talk ("You'd be a good teacher" belongs to someone else, later).

### `reid_jordan` — "Those girls are a blast"
**Jordan Avenue, the Lambda Nu walk · Thu 3:40 PM · Wes · 1,200 words**

- He is salting the walk for Saturday. Across the street Zeta's porch; next to it Kappa Rho with its curtains drawn for pledge meeting. Reid Halloran comes over the street in a quarter-zip and no coat, hands up like a man approaching a horse. He is glad to see Wes and it is not put on.
- Reid: on Bid Day ("Dude. Monday. Did you see her? She *ran.* Care doesn't run. I've known her since we were five, I've never seen her run for a bus."); on the pin; on being proud of her, simply. Wes's interior per ruling 4: this is her boyfriend being decent about his girlfriend, and Wes finds he likes him for it, and that is the uncomfortable part, and it is light.
- Reid, at the salt bucket: **"Exchange tomorrow? A-D-Tau. Those girls are a blast."** He knows Lambda Nu's calendar better than Lambda Nu does. "You carrying tables?" "I'm carrying tables." "Classic. Come by after. Ours goes late."
- **`e1c12_after`**:

| Option | Tag | fx | Result |
|---|---|---|---|
| "Yeah. Maybe." | Street | `reidExchange:'yes'` | "That's a yes. I'll tell the door." He means it; there will be a name at a door. |
| "I'm a pledge." | Street | `reidExchange:'pledge'` | "You're a pledge in abeyance, bro. I told you. That's basically alumni." "Tell Columbus." "I would. Who do I call?" |
| "Ask me when I'm not." | Street | `reidExchange:'later'` | Reid laughs, points at him. "Deal. Soon as they let you out of the penalty box. First beer's mine." |

- No stat (`reid.radar` holds at 7). Reid, going: "Hey. She said you guys still do the library thing. With the roommate. That's cool. She needs somebody making her do the reading." He jogs back across. Wes salts the last six feet.

`log`: "Reid, on Jordan." Flags: `reidExchange`.
**Audit hooks:** Reid is golden and generous and nothing he says is a trap; he says "Care"; he does not mention abeyance as a house under review, a clipboard, or Hutch; Wes does not cross to Zeta's side; `c.jealous` does not move.

### `saab_dreams` — "Eleven and a paddle" — **TIER-1**
**Briscoe north stairwell / a parked Saab · Thu 11:26-11:37 PM · Wes · 1,700 words**

**Beats.**
- Seventeen, this morning. The Michigan game came and went on the lounge set tonight (69-45, away; nobody stayed for the second half).
- The call. The Saab's blower, and under it a radio she has not turned off: Fleetwood Mac, "Dreams," coming in and out. **"The desk has eleven minutes and a paddle."** A beat. "The paddle is finished. It is the best paddle in a class of twenty-six and I take no pleasure in it. That's a lie. Enter that it was a lie."
- She had pledge meeting tonight. She reports it as a schedule (roll, dues, a song with hand motions "that the desk will go to its grave without describing") and stops one item short. There is a pause where an item would go. Then: "Kincaid." "Whitlock." "Nothing. The desk was checking the line." He lets it be nothing. (The player will know in three minutes what the item was. He will not, in E1. **Write the pause and no gesture: no wrist, no breath, no change of voice.**)
- **`e1c13_record`** ("Your day. One item. The desk is rationing."):

| Option | Tag | fx | Result |
|---|---|---|---|
| The form. | Desk | `thuRecord:'form'` | He tells her what Lowell handed him and, by `declForm`, where it is now. "A second major." "Additional." "The desk knew a man was reading footnotes for pleasure. It did not know anyone had caught him." Then, plainly: "Pocket, drawer or desk edge, it's a good piece of paper, Kincaid. People don't hand those out." |
| "Your boyfriend invited me to a party." | Desk | `thuRecord:'reid'` | A real laugh, short, startled, the private one. "He would. He collects people. It's his best quality and he has several." "He said you ran." "…He said that." "For a bus." "The desk declines to confirm the bus." |
| "You first. You've got eleven minutes." | Desk | `thuRecord:'hers'` | "That is not an item, that is a courtesy." But she takes it: three minutes on the paddle, on Bitsy crying at it, on a house mother named Dot who counted the towels in front of her "as a welcome." He laughs twice. "There. Now you owe the desk an item and it will collect." |

- No stat. The song goes through the part everybody knows while neither of them is talking, and neither remarks on it.
- "That's eleven." "It's ten and a half." "The desk rounds up. It always has. Good night, Kincaid." "Good night, Whitlock." `calls.count` +1 (→ 4).
- He goes back up. Four nights, four calls. Interior (ruling 4), the last of the episode: it is a good thing to have a friend back. He sets his alarm for five and puts the phone face up.

`log`: "Thursday. Eleven minutes." Flags: `thuRecord`.
**Audit hooks:** "Dreams" is on a radio, unnamed by either; he does not mention Immy and is not asked; she does not mention being told anything at meeting; the opening line is exact; a laugh on every road; no "Wes."

### `tag_meeting` — "You'll know the house" — **TIER-1** (tag; cutaway, exterior, **under 300 words**)
**Kappa Rho chapter room · Thu, earlier that evening, 7:10 PM · camera only**

- Twenty-six girls on a cream carpet in rows, pins on collars, handbooks open. A paddle rack along one wall, mostly empty. The woman in winter white at the front, standing, pleasant, with one index card she does not look at.
- Housekeeping, then, in the same voice: this term the chapter asks its new members to have **no association** with "members held in abeyance at a chapter under review. There is one. You'll know the house." She says it to twenty-six girls and, for the length of the last sentence, to one of them. A smile for all.
- In the third row a girl with a straight back writes the date at the top of a page and nothing else. Two seats along, a blonde with a planner turns to a page already begun and adds a line under one that reads ***1/12. Ballantine. Daylight. Under three.***
- The pen caps. Card: **END OF EPISODE ONE. Next: "Scoreboard."**

Flags: `whitney.interest` set 7 → 8 (by `set`, not by choice). **New fact for the room:** he has been named in that house. The secrecy has an author.
**Audit hooks:** no first name for Carrow; Wes's name is never spoken; Caroline does nothing that reads as a tell (no wrist; she writes a date); under 300 words; the END summary and the card say nothing about this scene's content. (E2's public title: confirm "Scoreboard" against `season3_shape_PUBLIC.md` row 2 when wiring the card; it was correct at the time of writing.)

**END summary (player-facing, spoiler-safe within the episode):** "Monday she ran. At 10:52 the desk reopened. Four nights, four calls, none of them long. A Tuesday at the front desk. A form from Lowell. A whiteboard with a number on it."

---

## 5. CARRY-FORWARD FOR E2

### 5.1 Flags out

| Flag | Values | Read by |
|---|---|---|
| `bidDay`, `deskReopen`, `motherSecond` | true | series |
| `porchHands` | shovel / pockets / rail | E2 (Strand, one line) |
| `handCount` | three / source / none | E3 Statement; the desk remembers |
| `noraBid` | yes / ask / board | E9 |
| `smolensk` ◆ | conceded / held | Jan 19; Lowell in Feb |
| `immyBook` | true (he keeps it) / false (she has it back) | Jan 19 (who has the book; due Jan 25) |
| `brickStood` ★, `brick2007Told` | beside / spoke | E2 (Colin's `q9Silence`), E6 `colin2007Disclosed` |
| `ctrlBack`, `hannahSentence`, `hannahReview:'cleared'` | — | E3 Hannah |
| `teddyMon`, `isaiahLook` | — | color; `isaiahLook:'looking'` is quoted back once in E5 |
| `firstReport`, `enteredHow` | owen·purvis·her / plain·twice | E3 Statement |
| `dayWalk` ◆ | talk / hers | E6 (her second daylight); Whitney's page exists on both |
| `daniBreakTalk`, `breakTold`, `fishTold` | plain·funny·fish / plain·less / true | E3 the dock (Jan 21) |
| `lincInvoice`, `waxAsked`, `numSent`, `haitiText` | — | E2 color; `haitiText` in E3's drive |
| `immyS3` ★ | 0 / 1 | Jan 19 (→ 1 / 2); the dock reads `backWay` |
| `bookClub` (IMMY), `kristenDock` (IMMY), `shoeBox` (FLOOR) | — | E3 |
| `declForm` | pocket / back / march | answered in February |
| `reidExchange` | yes / pledge / later | E2, Friday, the door at Zeta |
| `thuRecord` | form / reid / hers | E2's Friday call |

### 5.2 Stat line out (canon line: beside · IMMY · pocket)

`caroline` 15 / 16 / 15 / 9 · `calls.count` 4 · `backWay` 2 · `wes.want` 8 · `wes.belief` 3 · `wes.temper` 2 (floor 2) · `wes.asks` 22-24 · `dani.trust` 16, `dani.bond` 11, `dani.anger` 0 · `hannah` 14 / 13, `hannahCount` 4 · `ruthann.bond` 9 · `tack` 14 · `sully` 14 · `lincoln` 13 · `isaiah` 10-11 · `colin` 9-10 · `whitney.interest` 8 · all else as in.

### 5.3 Who knows what

- **Wes knows:** she filed to the desk before she telephoned home; the handbook's two rules as she recited them; that Whitney is pledge class president and that the desk declined; that Immy's arrangement has a name (IMMY); Tanner's "rings" (half-understood).
- **Wes does not know:** that he was named at pledge meeting; that Whitney has a page with Tuesday on it; the word "again"; who the woman in white is beyond "a national officer"; who was in the yellow scarf; that Ruth Ann is counting his calls.
- **Caroline knows:** all of the above about the meeting. She has said none of it.
- **Dani knows:** the desk parts of his break (or less). Nothing about Immy, on any road. Kristen saw him at the dock at 6:50 (IMMY) and drew no conclusion aloud.
- **Colin knows:** 2007, from Brick; and (spoke) that Wes held it six weeks.
- **Ruth Ann knows:** one stroke per night. Four by Thursday.

### 5.4 Dated promises

- **Fri Jan 15:** Lambda Nu's exchange with Alpha Delta Tau; he carries tables; flip cup. Reid's "come by after." The Question 9 deadline passes (answered; the green card has not come back yet: E2 or E3 may deliver it).
- **Sat Jan 16:** the class is initiated without him. Sully's number will be nineteen.
- **Sun Jan 17:** Minnesota at home. **Mon Jan 18:** no classes (MLK); Lowell's seminar does not meet, so "Monday, bring the proof" (FLOOR) resolves on **Tue Jan 19**, which is Immy's second declinable night on every road.
- **Thu Jan 21:** the dock, with Dani (`backWay`, `breakTold`). **Mon Jan 25:** the consultant; the Caulaincourt is due.
- **Standing:** the ask Cole is owed; "Ask me in March"; the nightly call; Tuesdays, four to eight.

### 5.5 Open

Whether the chapter acts on "no association" or only says it (E2 tag: Hutch's clipboard). What "ours to say" costs Brick. In case of what.

---

## 6. WORD TARGETS (29-31k written; about 28k on any one road)

| Scene | Words | | Scene | Words |
|---|---|---|---|---|
| cold_open | 1,100 | | dani_tuesday **T1** | 2,000 |
| jordan_ten **T1** | 2,500 | | lounge_seven | 700 |
| desk_open **T1** | 1,400 | | wells_three **T1** | 1,500 |
| cut_pin **T1** | <300 | | wax_dawn | 1,700 |
| seminar_nine | 1,900 | | four_minutes **T1** | 600 |
| brick_porch | 1,700 | | collins_cousins **T1** (IMMY) | 2,000 |
| couch_rings | 1,000 | | floor_drive (FLOOR) | 1,900 |
| monday_night | 1,000 | | back_door (IMMY) | 800 |
| first_call **T1** | 1,800 | | lowell_form | 1,300 |
| cut_count | <250 | | reid_jordan | 1,200 |
| ballantine_walk **T1** | 1,400 | | saab_dreams **T1** | 1,700 |
| | | | tag_meeting **T1** | <300 |

Total written about 30,300. The bible's three named sizes hold (Jordan Avenue 2.5k; first call 1.8k; Dani's Tuesday 2k).

## 7. ERA AND PHONE NOTES (January 2010)

- **Wes:** black iPhone 3GS, SMS, green bubbles, no read receipts, no group threads worth the name. Thread names as shipped: **CORRECTIONS DESK**, **SULLY**, **hannah**, **nora**, **IMMY (FOOTNOTES)**, **(847) 555-0142** (Reid, never saved), **HOME**.
- **Caroline:** BlackBerry (a sent folder with timestamps is native to it; BBM exists and she does not use it with him). **Reid:** BlackBerry. **Everyone else:** flip phones; texts cost; Sully's and Hannah's are lower-case.
- **Facebook, 2009 layout:** albums ("BID DAY 2010!!!"), tags, wall posts, no Timeline, no Instagram, no Snapchat, no Twitter in this cast. Maeve's comment is all capitals with three exclamation points.
- **Text-to-give:** "HAITI" to 90999, ten dollars to the Red Cross, charged to the phone bill, with a YES confirmation. Widely on air from the night of the 12th; the whiteboard goes up on the 13th.
- **Television:** a lounge set with cable. No network, anchor or casualty figure is named.
- **Study hours, sign-out sheets, paddles, pins, a house mother, a visiting national officer:** fictional Kappa Rho practice, consistent with the bible §6.3. The handbook's two rules are quoted only as she quotes them.
- No iPad (announced Jan 27), no "likes" on comments, no smartphone maps in anybody's hand but Wes's.

## 8. NEEDLE-DROPS (all released before the scene date)

| Scene | Track | Note |
|---|---|---|
| jordan_ten | Ke$ha, "Tik Tok" (single, Aug 2009; at the top of the chart that month) | six porches, a half-beat apart |
| collins_cousins | Vampire Weekend, "Cousins" (single, Nov 2009), from *Contra* (US release Tue Jan 12, 2010) | she bought it "yesterday" |
| saab_dreams | Fleetwood Mac, "Dreams" (1977) | a car radio, unnamed in dialogue |

Cut: "Lean on Me" (no verifiable broadcast that night). Titles and artists may appear in narration; no lyric is quoted anywhere.

## 9. VERIFIED CALENDAR

| Date | Fact | Confidence |
|---|---|---|
| Mon Jan 11, 2010 | IU Panhellenic Bid Day; buses; chapters greeting new members outside on Jordan Avenue; sub-freezing | **H** (campus paper's recruitment schedule that week: First Invite Thu-Fri, Second Sat, Preference Sun, Bid Day Mon; a dated photo set from the day) |
| Mon Jan 11 | First day of spring classes (term Jan 11-May 7) | **H** (registrar, in `research/`) |
| Sat Jan 9 | Illinois 66, Indiana 60, at Assembly Hall, after a first-half lead | **H** |
| Tue Jan 12 | Haiti earthquake, 4:53 PM Eastern; US cable coverage that evening | **H** |
| Wed Jan 13 on | Red Cross "HAITI" to 90999, $10 | **H** |
| Thu Jan 14 | Michigan 69, Indiana 45, at Ann Arbor | **H** (tip time unverified: say "tonight") |
| Sun Jan 17 | Indiana 81, Minnesota 78 (OT), home | **H** (E2's) |
| Mon Jan 18 | MLK Day, no classes | **H** |
| Jan 11-14 | Exact temperatures and any new snowfall in Bloomington | **Unverified**: off the page. Old snow on the ground is consistent with the 19°F high and half-inch of Jan 9 and with canon's first snow of Jan 7. |
| — | Number of women receiving bids in 2010 | **Unverified**: "eight hundred" is the bible's round figure and is said only as an impression ("it looked like eight hundred"), never as a count. |
| — | Length of the passing period | **Unverified**: no number. |
| — | The Colts | bye that week; divisional game Sat Jan 16. Teddy may mention the Colts; no opponent or score in E1. |

## 10. PLANTS **[SEALED]**

- **#13, "again"** (`cut_pin`): the one new word of the episode. Budget spent. No second plant.
- Not plants, and to be kept from becoming them: the yellow scarf (ruling 8); "In case." (Dani's, hers to pay or not); Whitney's page (a fact, not a mystery: the tag shows it plainly).
- **Do not add:** any wrist gesture, any reference to West 18th Street, the lavalier, a second ring, or the fifth of anything. The Fifth Paper is silent Jan 11-Mar 6.

## 11. AUDIT CHECKLIST

**Header and structure**
- [ ] Title "Bid Day"; subtitle "The desk is open."; `airDate` 2010-01-11; `previously` is the twelve lines of §0, each checked against the digests; no sealed noun.
- [ ] Caps comment present in the file header. Every `fx` clamps.
- [ ] 13 majors, two ★ forks, every option on every fork fully written; the canon-line mark is not in any player-facing string.
- [ ] Phone choices ≥ 3, inline ≥ 3, no run over 2,500 words without a decision.
- [ ] Choice ids are the §3 ids; none equals an S1E01 or S2E01 id.

**Caroline**
- [ ] Exactly one `caroline.bond` award, in `first_call`, clamped at 15. No other Caroline meter is touched in any scene.
- [ ] No kiss, confession, almost, or touch. A yard apart at Ballantine. Surnames throughout. She never says "Wes"; he never says "Caroline."
- [ ] 10:52 texts verbatim, four, in order. The Ballantine speech verbatim. "The desk filed before it telephoned Lake Forest. I'd like that entered." verbatim. "It will call. It will not always be eleven." verbatim.
- [ ] Every Wes/Caroline scene has a laugh.
- [ ] Wes's interior about her is sincere and uncorrected; no narrator irony; one behavior beside it per scene at most.
- [ ] Cutaways: exterior only, no interior, each under 300 words, no tell.
- [ ] `calls.count` ends at 4; the Wednesday call ends before 8:20 PM.

**The others**
- [ ] Dani: at the desk, Tuesday, 4-8; not angry; not told about anyone; no Jan 8 line quoted; `dani.trust` 16 out; "In case." unexplained.
- [ ] Immy: declinable; the decline is warm; if taken, explicit ≤ 900 words, bright, no check-ins, no third party in anyone's head; after-line verbatim; nothing promised about the 19th.
- [ ] Hannah: gets 17 on Monday; never six; "no violation" in her words; a friend.
- [ ] Sully: fourteen, fifteen, sixteen, seventeen; same back each day; no ritual detail from him or Teo.
- [ ] Brick: Reid's name unspoken; Colin's line verbatim on both roads.
- [ ] Reid: generous, no trap, `reid.radar` unchanged.
- [ ] Ruth Ann: no contractions if she speaks; one blue stroke.
- [ ] The scarf: one sentence; no flag; never mentioned again.
- [ ] Tack is not called his Big. Kelsey, Lindsay, Franklin do not appear.

**World**
- [ ] No temperature figure; no bid count as fact; no real player, anchor or network named; scores only as in §9.
- [ ] Songs only as in §8; no lyric quoted.
- [ ] Wes does not enter the Lambda Nu house, the Kappa Rho house, or Zeta.
- [ ] Sealed nouns absent: Carrow's first name, Frances/Frankie, Bird, the Library (sealed sense), "sister" in Caroline's mouth.

## 12. HAND-OFF

Writers' groups and reading order are in the structured return. Three instructions for everyone: (1) it is January and the show is allowed to be happy, so write the laughs first and the weather second; (2) nobody in this episode is punished for anything; (3) the last ninety seconds are the only cold thing in it, and they work only if the twenty-nine thousand words before them are warm.
