# S3E03 — "Statement" — BEAT SHEET [SEALED]

**Showrunner sheet. Writers' room only. Nothing in this file is player-facing except the strings marked verbatim.**
**Tue Jan 19 – Sun Jan 24, 2010. Written on the player's actual path (`save_after_s3e02.md`). Where this sheet and `season3_bible.md` §7 E3 differ, this sheet governs; every difference is listed in §1 and appended to the bible at §13 as "S3.E3 notes".**

**Rulings made on this sheet (short form; reasons in §1):**

1. **Title: "Statement".** It matches the S3E02 end card (`game/episodes/s3e02.js`: *END OF EPISODE TWO. Next: "Statement."*) and row 3 of `season3_shape_PUBLIC.md`. Nothing to reconcile. E3's end card reads: *END OF EPISODE THREE. Next: "In the Room."*
2. **Kelsey's third night (Wed Jan 20) is HANDS BELOW THE WAIST**, per the DECISIONS S3E03 round, which supersedes the bible's "heat 3-4" for E3. Her rules are said plainly and in her own words. Explicit, short of sex, both adults, dramatized and funny. First time stays early February.
3. **Lowell's seminar meets Mondays; Jan 18 was the holiday.** The bible's "Tuesday seminar" stands as a **make-up session, Tue Jan 19, 2:30 PM**† (Lowell's ruling, one line on the page).
4. **Wells is Tuesdays at nine. This week the desk moves SESSION 2 to Thursday Jan 21, 9 PM** (Kappa Rho has a song practice Tuesday†). She says so on Tuesday's call. That gives the bible's `stmtKelsey:'wells'` road a real room on the right night, and puts every road in Wells three hours before the Statement.
5. **Calls this episode are #9-#14** (Tue, Wed, Fri 12:05 AM, Sat 12:10 AM, Sat night, Sun). `calls.count` 8 → **14**, every road. Thursday has no call before midnight; the Statement call is entered as Friday's.
6. **Immy's Tuesday is a real fork.** On DON'T GO he telephones her (he does not text it). The canon-expectation road is DON'T GO; both roads are written in full.
7. **Hannah goes to MONDAYS ONLY** on every road, in person, Saturday, with the line from DECISIONS verbatim. It is a courtesy.
8. **The teaching tell is not in this episode.** The form stays in his coat. Kelsey asks her second time (`kAskedTwice`) and takes any answer; the locked "Teach." is displayed and unavailable. Where the tell lands is an open item for E4+ (§5.5).
9. **Dani does not indict.** No sentence of Jan 8 is quoted. She asks for a minute and he gives it or nearly does not. `dani.anger` is not in the save or in any shipped episode: **E3 sets it to 0 at `cold_open` and adds 4 on the dock.**
10. **Unverified and therefore off the page:** Bloomington weather Jan 19-24 (no temperature, snow or rain is stated; "cold" and breath are allowed); co-rec volleyball as a fact of IU's spring 2010 intramural calendar (the league is the story's; nobody says "IU's spring league" as fact, no bracket, no fee, no official name beyond "co-rec").
11. **Sully's numbers:** twenty-two (Tue), twenty-three (Wed), twenty-four (Thu), twenty-five (Fri), twenty-six (Sat), twenty-seven (Sun). Wes sends the same back; not a choice.
12. **His numbers to Hannah:** Tue **40**, Wed the minor (`e3m6_number`), Thu **1**, Fri **11**, Sat none (he is going there). She never gets six. After Saturday: Mondays.

---

## 0. HEADER

```js
CC.registerEpisode({
  id: 's3e03', season: 3, number: 3,
  title: 'Statement',
  subtitle: 'No determination at this time.',
  airDate: '2010-01-19',
  era: { phone: 'iphone3gs', social: 'fb2009',
         phones: { caroline:'blackberry', reid:'blackberry', dani:'razr', hannah:'razr',
                   sully:'razr', kelsey:'razr', nora:'razr', teddy:'razr', lincoln:'razr' } },
  previously: [
    'A-D-Tau came to Lambda Nu and you carried the tables. She beat you at flip cup until you stopped counting. "Scoreboard." You asked for best of fifteen. "Oh, bud."',
    'On the stairs you told her about the form in your coat. She did not tell you what to do with it. "I\'ll ask you again. I ask stuff twice."',
    'You walked her to the bus. One kiss, on the walk, where anybody could see. "That\'s one."',
    'At 12:31 the desk rang twice. You told it why you were late: a score, and a walk. "The desk approves of her. Enter the score in full and the walk as a courtesy."',
    'Saturday at dusk you stayed on the porch rail. Sully came out and you put out a hand. He said "nineteen," not as a number.',
    'Sunday at the Hall, then her door at Teter. "I\'m fun. I\'m not fast." You said: "Good." "*Good?* Bud. You\'re supposed to at least look sad."',
    'Hannah, Monday: "22. you sound different. it\'s a number, i know. still." You told her there was a thing to tell. "saturday. i run at 9."',
    'Dani worked an extra shift and heard about the tables, the dog and the cups. She did not ask a name. "Somebody\'s havin\' a good semester," she said, to Mr. Pike.',
    'Monday at 7:05 you came into Briscoe by the loading dock. That was the third morning.'
  ],
  castIntro: [],
  start: 'cold_open',
  scenes: { /* §4 */ }
});
```

`previously` is nine lines, all S3E02, Wes's knowledge only, canon save only (`kRematch:'played'`, `kAskedBe:'form'`, `walkCatch:'joke'`, `minuteWhy:'said'`, `saidBrother:'hand'`, `kPace:'good'`, `hannahDifferent:'saturday'`, `daniExchange:'function'`). Nothing from E2's cutaways, page nineteen's contents, or the tag. **Writers: check every quoted string against `game/episodes/s3e02.js` before shipping; the shipped text wins by the comma** (the file uses curly quotes). No new dossier this episode. Ruth Ann's existing dossier gains one line at `wildermuth_first`: *Serves underhand. Did warn them.*

### 0.1 Meter caps and stat envelope

Caps as in S3E02 §0.1: romance meters 30 (S3 award stops `caroline.bond/tension/trust` 18, `ruthann.bond` 13); every other 0-N meter 20; `wes.want` ±12; `wes.belief` ±5 (S3 window 1-3); `wes.temper` no award above 6, no blow. **`kelsey.bond` stop for E3: 8.** The engine does not clamp: every `fx` is written with its clamp.

| Stat | In (canon save) | E3 movement | Out (canon expectation) |
|---|---|---|---|
| kelsey.bond | 3 | +1 clipboard (fixed) · +1 Wildermuth (fixed) · +2 the third night (fixed) · +1 on `e3c5_rules` any road but "Okay." said flat; clamp 8 | **8** |
| kelsey.trust | 5 | +1 the rules, heard (fixed) · +1 only on `stopTold:'said'` | **6** (7 if he says it at dawn) |
| kelsey.ledger | 0 | +1 at `name_call` (the nineteen doors), every road | **1** |
| kelsey.family | 0 | none | 0 |
| caroline.bond | 15 | none | 15 |
| caroline.trust | 15 | +1 at the Statement, every filing road (fixed; clamp 18) | **16** |
| caroline.tension | 16 | +1 at the Statement (fixed; clamp 18) | **17** |
| caroline.jealous | 9 | +1 by `cut_stairlight` (cutaway; fixed) | **10** |
| calls.count | 8 | +6 | **14** |
| backWay | 3 | +1 Thu 6:50 AM every road · +1 Wed dawn on GO only | **4** (5 on GO); then closed |
| dani.anger | (unset) | set 0 at `cold_open`; +4 at `dock_minute` | **4** |
| dani.trust | 16 | 0; −1 only on `herMinute:'spoke'` | **16** (15) |
| dani.bond | 11 | none | 11 |
| hannah.line | 13 | +1 Saturday (fixed) | **14** |
| hannah.bond | 14 | +1 only on `hannahTold:'plain'` (E3 award stop 15) | **14-15** |
| hannahCount | 4 | none | 4 |
| ruthann.bond | 9 | +1 only on `digServer:'asked'` (clamp 13) | **10** (canon expectation) |
| immyS3 | 1 | +1 on GO (a counter, deliberately incremented) | **1** (2 on GO) |
| reid.radar | 7 | none (he has drawn the wrong conclusion and is pleased with it) | 7 |
| whitney.interest | 8 | none on the page; `cut_tray` is a note in a book, not a meter | 8 |
| wes.asks | 24 | +1 per plain question (`e3c5` "What's 'sure' look like?"; `e3c7` none; `e3m4` none) | 24-25 |
| wes.want / belief / temper / temperFloor | 8 / 3 / 2 / 2 | none | same |
| sully, teo, lincoln, tack, isaiah | 15, 8, 14, 14, 10 | +1 `isaiah.bond` on `isaiahDiscuss:'ask'` (clamp 20); +1 `lincoln.bond` at Wells (fixed, clamp 20) | 15, 8, 15, 14, 10-11 |

---

## 1. HOW THE SAVE BENDS THE BIBLE

1. **`minuteWhy:'said'`.** The desk already knows a score and a walk. So the Statement is not news of a girl; it is news of a pattern. The reply acknowledges exactly that: *"The desk had a walk entered on the fifteenth as a courtesy. It notes that the courtesy has recurred."* On the `held` road (not canon) the line is absent.
2. **`kAskedBe:'form'` + `kKnowsForm`.** Kelsey knows there is a form. Wednesday she asks twice, as promised. He still does not say the word.
3. **`kPace:'good'`.** Her rules open from his own word: "You said 'Good.' Sunday. I've been carrying that around like a mint."
4. **`daniExchange:'function'`.** Dani has the cups and the dog already. On the dock she gets there first: "That the cup girl?" He does not have to introduce the subject; he has to stand in it.
5. **`hannahDifferent:'saturday'`.** Hannah opens with "So. The thing." and is sweaty and honest, as promised.
6. **`monRecord:'lincoln'`.** The Statement call opens from Lincoln (he was the record on Monday; tonight he was the quorum).
7. **`kAfter:'sunday'`.** "I'll bring the Sunday. You bring you." She brings the Wednesday. She says so.
8. **`bankGuy:'told'`.** Pike's affidavit has a question boxed in red. Tuesday at the desk he has a second sheet; nothing more. (The bank is E4+.)
9. **Bible differences:** rulings 2, 3, 4, 5, 6, 8, 9 above. Also: the bible has the desk ask the name "the next night"; here it is Sat 12:10 AM (call #12), which is the next night. The bible's ONE SMALL TELL is the stair light; it is an exterior, it has no face and no interior, and it is followed by a Ruth Ann panel of under ninety words.
10. **E2's locked hint** said the desk "will have it first." It does not: Dani has it Thursday at 6:50 AM, seventeen hours before the Statement. This is not papered over. `e3c11_after` carries an option in which the source corrects the record on that point himself.

---

## 2. BRANCH MAP

```
cold_open → seminar_makeup → teter_clipboard → read_steps → dani_tuesday2 → tuesday_stair
   └─ e3c2_smolensk ★ ──┬─ GO ──→ collins_last ──┐
                        └─ DON'T → immy_call ────┤  (canon expectation: DON'T)
wednesday_early → wildermuth_first → teter_third → dawn_decision → dock_minute → front_door
   └─ e3c10_filing ★ ── call (canon) / text / wells   (same scenes, three variants each)
wells_two → statement_call → cut_stairlight → sly_dog → cut_tray → floor_telethon
→ name_call → forest_lobby → bunker_jets → sunday_staircase → tag_slip → end
```

- **Fork A (`e3c2_smolensk`)**: two scenes, one seen. GO: `immyLast:'went'`, `immyS3` 2, `backWay` 5 by Thursday, Dani's count on the dock changes by a word. DON'T: `immyLast:'phoned'`, `immyS3` 1.
- **Fork B (`e3c10_filing`)**: no scene is skipped; `wells_two`, `statement_call` and `cut_stairlight` each have three written variants. Call: the full Statement by voice at 12:05. Text: he files it by thumb at 11:58 PM; she answers "Received." and telephones for four minutes. Wells: he says it across the table at 9:50 with Lincoln gone for coffee; she gives the reply on the call.
- Words on any one road: about 28.9k (GO) / 27.9k (DON'T). Written total: about 30.9k.

---

## 3. CHOICE INDEX

**Majors (14).** ★ = fork. ◆ = fixed consequence on every road. P = phone.

| # | id | Scene | Options (canon expectation first where one exists) | Flags / fx |
|---|---|---|---|---|
| 1 | `e3c1_server` | teter_clipboard | Ask Ruth Ann himself **[canon expectation]** / Let the flyer do it | `digServer:'asked'|'flyer'`; `ruthann.bond` +1 on asked (clamp 13) |
| 2 | `e3c2_smolensk` ★ P | tuesday_stair | DON'T GO: telephone her **[canon expectation]** / GO | `immyLast:'phoned'|'went'`; on GO `immyS3` +1, `backWay` +1 Wed dawn |
| 3 | `e3c3_immy` | collins_last / immy_call | GO: "I think I am." / "Is that the argument?" / say nothing and kiss her shoulder · DON'T: "I think so." / "I'm sorry." / "You'd like her." | `immySaid:'think'|'argue'|'quiet'|'sorry'|'like'` |
| 4 | `e3c4_twice` | teter_third | "I don't know yet." / "Something with a room in it." / "A historian. Or I'm kidding myself." / 🔒 "Teach." | `kAskedTwice:'dontknow'|'room'|'historian'`; `tell` flags untouched |
| 5 | `e3c5_rules` | teter_third | "Okay." / "I like that you said it." / "What's 'sure' look like?" | `kRules:'okay'|'liked'|'asked'`; `kelsey.bond` +1 on liked/asked (clamp 8); `wes.asks` +1 on asked |
| 6 | `e3c6_dawn` ◆ | dawn_decision | Tell her now, in the doorway: "I'm not seeing anybody else." / Hold it for a better hour | `stoppedOthers:true` (every road); `stopTold:'said'|'held'`; `kelsey.trust` +1 on said (clamp 7) |
| 7 | `e3c7_backway` | dock_minute | "I didn't want to rub it in." / "It seemed kinder." / "Okay. Front." | `dockWhy:'rub'|'kinder'|'front'`; `frontDoor:true` every road |
| 8 | `e3c8_telldani` | dock_minute | Three plain sentences / "It might be something." / 🔒 "I'm sorry." | `kToldDani:true`; `daniTellHow:'plain'|'might'` |
| 9 | `e3c9_herminute` | dock_minute | Say nothing. Go round to the front. / "Dani." | `daniNeedsMinute:true`; `herMinute:'kept'|'spoke'`; `dani.trust` −1 on spoke; `dani.anger` +4 every road |
| 10 | `e3c10_filing` ★ | front_door | By telephone, when she calls **[canon expectation]** / By text, before she calls / Across the table at Wells | `stmtKelsey:'call'|'text'|'wells'` |
| 11 | `e3c11_after` | statement_call | "That's all." / "The source wanted the desk to hear it from the source." / "Correction. The desk is second. A front desk had it first." | `stmtAfter:'all'|'source'|'second'` |
| 12 | `e3c12_slydog` | sly_dog | Laugh and let it lie / "It's not cover." / "Three's high." | `slyDog:true`; `slyReply:'laugh'|'notcover'|'three'` |
| 13 | `e3c13_file` | name_call | Give the name when asked / Make her ask twice | `deskAskedName:true`; `nameGiven:'once'|'twice'`; `kelsey.ledger` +1 every road |
| 14 | `e3c14_saturday` | forest_lobby | Say it plain / "This is weird." | `kToldHannah:true`; `hannahTold:'plain'|'weird'`; `hannahNumbers:'mondays'`; `hannah.line` +1 every road; `hannah.bond` +1 on plain (clamp 15) |

**Minors, inline and phone (12).**

| # | id | Scene | Options | Flag |
|---|---|---|---|---|
| m1 | `e3m1_discuss` | cold_open | "Discuss what?" / Rack the bar and wait | `isaiahDiscuss:'ask'|'wait'` |
| m2 | `e3m2_ballot` | teter_clipboard | Vote NOTORIOUS D.I.G. / Vote SETS ON THE BEACH / Abstain ("I'm a pledge. I don't vote.") | `digVote` |
| m3 | `e3m3_jersey` | teter_clipboard | 22 / 8 / "Whatever's left." | `jerseyNum` |
| m4 | `e3m4_shoes` | read_steps | "Do you own shoes for it?" / "Do you need a ride?" | `ruthShoes:'shoes'|'ride'` |
| m5 | `e3m5_tooth` | dani_tuesday2 | "What's it go in?" / "How much does a tooth get now?" | `toothBox:'box'|'rate'` |
| m6 | `e3m6_number` P | wednesday_early | *"12"* / *"2"* / 🔒 *"6"* | `numWed:'12'|'2'` |
| m7 | `e3m7_engagement` | wednesday_early | Give the roster / "The source declines to field a lineup." | `teamReport:'roster'|'declined'` |
| m8 | `e3m8_serve` | wildermuth_first | Serve overhand / Serve underhand | `firstServe:'over'|'under'` |
| m9 | `e3m9_morning` P | dawn_decision | *"morning. scoreboard."* / *"morning. i owe you a wall."* / leave it till noon | `kMorning:'score'|'wall'|'noon'` |
| m10 | `e3m10_board` | floor_telethon | Add a stroke to the whiteboard (two dollars, in the jar) / Add Trevor's stroke for him | `haitiBoard:'own'|'trevor'` |
| m11 | `e3m11_miami` P | bunker_jets | *"tell your dad furnaces are allowed to cry"* / *"MIAMI."* / *"where are you watching the next one"* | `kSuperText:'dad'|'miami'|'next'` |
| m12 | `e3m12_nora` P | bunker_jets | *"a person."* / *"she's from franklin. don't tell mom yet."* / *"ask teddy, he's got it on his arm"* | `noraWhoK:'person'|'franklin'|'arm'` |

**Displayed and unavailable (3):** "Teach." (hint: *The form is still folded once.*); "I'm sorry." (hint, bible: *She has not asked him for that, and he was told once what it is for.*); *"6"* (hint: *Not that one. Not to her.*).

**Budget check:** 14 majors (target 12-14) · 12 minors (target 9-12) · 2 forks (≥1) · 5 phone choices.

---

## 4. SCENE BY SCENE

### `cold_open` — "The floor needed that one"
**Wildermuth, a volleyball court, Wed Jan 20, 9:41 PM (ninety seconds) · then SRSC weight room, Tue Jan 19, 5:15 AM · Wes · 1,000 words**

- In motion, no setup: a white ball getting larger. He has time for one thought, which is that it is rotating. It takes him on the forehead and goes straight up.
- From somewhere to his left, at the top of her lungs and delighted: **"That's okay, bud! The floor needed that one!"** A whistle. Somebody laughing who sounds like Sully.
- Card: **THIRTY-NINE HOURS EARLIER.**
- Tue 5:15 AM. The weight room. **sully**: *"twenty-two."* He sends *"twenty-two."* **hannah**: he sends *"40"*. Her reply comes while he is under the bar: *"40. that's a lot of a thing. saturday."*
- Isaiah spotting, two fingers under the bar and no more. Between sets he says, about nothing: "You've been coming in the back at Briscoe." Wes: how does he know. "I lift at five. I walk past a dock at seven. I've got eyes." Then: **"We'll discuss it."** He does not discuss it.
- **`e3m1_discuss`**: "Discuss what?" (Isaiah: "Thursday's a good day for a front door. That's the discussion." `isaiah.bond` +1, clamp 20) / rack the bar and wait (Isaiah, after a full minute: "Good. Keep doing that with people.").
- `set dani.anger 0` here, silently.

`log`: "A ball. Then Tuesday." Flags: `isaiahDiscuss`.
**Audit hooks:** the flash is under ninety seconds on the page and names nobody; Kelsey's line is verbatim and recurs verbatim in `wildermuth_first`; no weather; Isaiah does not say Dani's name.

### `seminar_makeup` — "Smolensk, reversed"
**Ballantine, the seminar room · Tue Jan 19, 2:30-4:20 PM · Wes, Immy, Lowell · 1,000 words**

- Lowell at the door with the sheet: "Monday was a holiday and I do not give those back. This is Monday." Nine of eleven have come.
- The retreat from Moscow, taken from the wrong end: Lowell has them argue it from the commissariat's ledgers, Smolensk first and backward. Immy has the ledgers and Wes has the letters, and for forty minutes they are good at each other in public, which is new, and which three people notice.
- Lowell, to Wes, handing back the précis: a tick, and in the margin *"See me about the other form when it is not folded."* Nothing said aloud.
- Immy, packing up, green sweater, steel thermos: "You have had my Caulaincourt since December and you have been on page four-twelve since the eleventh. The bookmark is load-bearing. The reader is not." "I'm past Smolensk." "You are *at* Smolensk. Everybody is at Smolensk. It is due on the twenty-fifth and I am the library."
- He leaves by the stairs. She watches the coat pocket where the form is and says nothing about it.

`log`: "A make-up Monday on a Tuesday." No flags.
**Audit hooks:** Lowell does not say "teach"; Immy does not touch him in the building; the book is the Morrow Caulaincourt, hers, lent in December, with her Madison bus transfer at page 412 (canon); it is in his bag, not hers; no historian is quoted at more than a clause.

### `teter_clipboard` — "I brought the Wednesday" — **TIER-1 (Kelsey)**
**Teter lobby · Tue Jan 19, 4:45-5:30 PM · Wes, Kelsey, Bree, Shayna† · 1,500 words**

- She is at the lobby table with a clipboard, a tin of markers and a sign-up sheet she has ruled herself. She does not get up. "Bud. Sit. You said I bring the Sunday. I brought the Sunday. This," turning the clipboard, "is me bringing the Wednesday."
- Co-rec volleyball, Wednesdays, late court. Four and three or three and three; she has read the rule sheet and he has not. Her roster, in purple: **Kelsey (C), Bree, Shayna, ______, Wes, Teo, Sully, Lincoln.** "I put your friends down. They don't know yet. That's your job."
- She was a setter in Franklin for four years and is five foot four and says both facts as one fact. Bree, from the couch, not looking up: "She made regionals. She'll tell you in a minute." "I was *going* to let him ask."
- The blank. "I need one more girl or we forfeit before we start. Everybody in A-D-Tau's on a house team already. You know any girls, rookie?" She says it with no weight on it at all. He knows two she should not meet this week and one who is not kind at the net (he does not know that yet).
- **`e3c1_server`**: he says he might know somebody and will ask her himself **[canon expectation]** (Kelsey: "Ask nice. Tell her I've got a shirt for her.") / he takes a flyer from the stack to pin on the board at Read (Kelsey: "Coward's way. I respect it."). `digServer`.
- The name, by ballot, three folded slips: **`e3m2_ballot`** NOTORIOUS D.I.G. (wins every road, two to one or three to nothing) / SETS ON THE BEACH (Bree's; Bree: "It was funnier at eleven.") / abstain ("I'm a pledge." Kelsey: "Not on my court you're not."). `digVote`.
- **`e3m3_jersey`**: 22 (she writes it without asking why; he does not say it is on a shovel) / 8 (she looks up: "That's my number of losses to you. Zero. I'll take eight.") / "Whatever's left." (she gives him 1: "Because that's how many you've got."). `jerseyNum`.
- The score, in passing, is hers to keep: she holds that the kiss does not count toward a flip-cup series and that it is eight to nothing. He holds that it is eight to one. Neither gives.
- She caps the marker. "Wednesday, nine-forty. Wear shorts you can fall down in." At the door, not louder: "And after, if you want. Bree's at Shayna's on Wednesdays." He says he wants. "Okay. Good." She says his word back at him and goes red and laughs at herself for it.
- `kelsey.bond` +1 (fixed, clamp 8).

`log`: "She brought the Wednesday." Flags: `digServer`, `digVote`, `jerseyNum`.
**Audit hooks:** she calls him "bud" and "rookie," never his surname or his town; nobody says the league is IU's or names a fee or a bracket; the roster order is as written; she does not ask who the girl he knows is; no touch in the lobby beyond the clipboard changing hands.

### `read_steps` — "Not kind at the net"
**The steps of Read · Tue Jan 19, about 5:40 PM · Wes, Ruth Ann · 900 words**

- **On `digServer:'asked'`:** he waits on the steps of Read at the hour she comes back from clinical lab, in daylight, where anyone may see him ask. "Ruth Ann." "Wesley." He asks it badly: a team, a Wednesday, a need. She hears him out with her books held in front of her like a tray.
  - "I have played." A pause in which she decides to be accurate. **"I should tell you that I am not kind at the net."** "It's intramural." "That is what the others said."
  - She asks who the captain is. He says a friend. She does not ask what kind. She asks what colour the shirts are. Sky blue. Something goes across her face and is put away. "I shall need to borrow shoes. Mine are in LaGrange County, and they are not for courts."
  - **`e3m4_shoes`**: "Do you own shoes for it?" (she: "I own a pair. They are three hours north. I will ask Bernie; she has feet.") / "Do you need a ride?" (she: "I walk. I have no car and I arrive in a better temper for it."). `ruthShoes`.
  - `ruthann.bond` +1 (clamp 13).
- **On `digServer:'flyer'`:** he is pinning it to the board by the Read mailboxes (he knows one girl in that building he can ask and one he cannot, and he is asking neither) when she comes down behind him and reads it over his shoulder, top to bottom. "Is this yours?" "A friend's." "It says 'one more girl.'" "It does." **"I have played. I should tell you that I am not kind at the net."** She takes the flyer down, folds it, and keeps it. "There. It has been answered." No `ruthann.bond`. The shoes exchange runs the same.
- Either road: she does not mention the desk, the stair, or Wednesday's telephone. She says "Good evening, Wesley" and goes up. (She played at youth gatherings at home from the age of nine, on grass, against cousins; she says only "I have played.")

`log`: "A sixth. She did warn him." Flags: `ruthShoes`.
**Audit hooks:** Ruth Ann is not Greek and the surname rule does not bind her; she uses no contractions; she never says Caroline's name here; LaGrange County is her canon home; she has no car; "I am not kind at the net" is verbatim on both roads.

### `dani_tuesday2` — "An ordinary Tuesday" — **TIER-1**
**Briscoe front desk · Tue Jan 19, 6:20-7:05 PM · Wes, Dani, Mr. Pike† (by sheet), Kristen passing · 1,300 words**

- He comes in the front, because it is Tuesday and the desk is the one thing he was given. ("You get the desk. You don't get my room, and you don't get that dock." Not quoted; observed.)
- She is doing package slips two-handed. "Carmel." "Dani." The terms hold. She asks how his break is still going, as a joke on the regular-person rule; he says it ended. She says hers never started.
- Mr. Pike's second sheet is under the stapler: the red box around Wes's question is still there, and under it, in Dani's block capitals, three more questions of her own. He sees them upside down and she turns the sheet over without hurry.
- Ray's tooth. Her brother has one hanging by a thread and has been showing it to a bus. "It's comin' out tomorrow if Mama has to tie it to the oven door." **`e3m5_tooth`**: "What's it go in?" (a Band-Aid box, the metal kind; "We don't do pillows. Pillows lose things.") / "How much does a tooth get now?" ("Fifty cents and a talkin'-to about flossin'. Same as nineteen ninety-eight."). `toothBox`.
- He does not tell her. He has it ready twice. A resident wants a vacuum; a resident wants the vacuum's cord. Kristen goes through with a laundry basket and looks at him, and at the front door he came in by, and says nothing, which is the first time.
- Dani, signing the vacuum out, to the clipboard: "You all right? You got a face on like you swallowed a quarter." "I'm all right." "Mm." She lets it be Tuesday. "Thursday I'm openin'. Six-thirty. Don't let me catch you bein' early."
- He goes up the front stairs. Interior, one sentence, sincere and uncorrected: he had a good reason for not saying it at a desk with a line.

`log`: "Tuesday at the desk. Not told." Flags: `toothBox`.
**Audit hooks:** nothing of Jan 8; no "sorry"; she says "Carmel"; Pike is never seen; the bank is not named; Kristen says nothing; his interior is not undercut by the narration.

### `tuesday_stair` — "The desk has moved a Tuesday" — **TIER-1 (W/C)**
**4N stairwell, the step with the penny · Tue Jan 19, 8:10 PM (call #9, five minutes) · then 9:20 PM · 700 words**

- She calls from the Kappa Rho back stair with forty girls singing through a wall. "Kincaid. Notice. Tuesday's session is vacated; the house has a song practice and the desk has been conscripted as an alto. Session Two will sit Thursday at nine. Bring the quorum." "The quorum has a name." "The quorum has a function. Thursday."
- He reports one item: a make-up seminar, Smolensk from the ledgers. She: "From the wrong end. Good. Most things are clearer from the wrong end." A door opens behind her; she says "Coming" to someone in her other voice, and to him, in the first: "Five minutes. Entered." She is gone. `calls.count` 9. `wellsMoved:true`.
- 9:20 PM, **immy**: *"SMOLENSK. MY ROOM. BRING THE MORROW."* Then: *"THAT IS AN INVITATION NOT A SUMMONS. I CAN DO VILNA ALONE. I WOULD RATHER NOT."*
- He is on the stairs with the book. It is Tuesday night; Wednesday has a court in it and a door after.
- **`e3c2_smolensk` ★**: **DON'T GO: telephone her [canon expectation]** → `immy_call`, `immyLast:'phoned'` / **GO** → `collins_last`, `immyLast:'went'`, `immyS3` +1, sets up `backWay` +1 at Wednesday dawn. Option text is neutral: *Call her.* / *Go, and bring the Morrow.* No hint which is kinder.

`log`: "Session Two moves to Thursday." Flags: `wellsMoved`, `immyLast`.
**Audit hooks:** the call is five minutes and says so; she says "Kincaid"; no name of any other house member; Immy's texts are verbatim and all capitals (canon); neither option is tagged.

### `collins_last` — "Go be happy at somebody" (GO road)
**Collins, Immy's single · Tue Jan 19, 9:55 PM – Wed Jan 20, 6:10 AM · Wes, Immy · 1,900 words; heat 4, explicit for no more than 900**

- Declinable and declined on the other road. Here he went. Never medicinal: nobody in this room is being comforted, and the narration does not say so either.
- The reading first, properly: twenty minutes on the floor with the ledgers. She wins a point about bread. Then she takes the Morrow out of his hands, shuts it on her bus transfer where it has been since the eleventh, and says, "Right. That's the seminar."
- The sex is written plainly and with affection: two people who know how this goes with each other, who talk during, who laugh once. Adult, explicit, unhurried, hers as much as his. No comparison to anyone, by either of them, in dialogue or interior.
- After, her chin on his sternum, studying him like a source. "You're different." "Different how." "You keep almost smiling at my ceiling." She waits. He tells her the size of it and not the name: there is someone; it is new; it has rules.
- **`e3c3_immy`**: "I think I am." (happy) / "Is that the argument?" / say nothing and kiss her shoulder. `immySaid:'think'|'argue'|'quiet'`.
- Her answer on every option, with a different first clause: **"You're happy. It's worse for the argument. Go be happy at somebody."** She means it and it costs her a little and she does not let him pay for that. "This was the second one and the last one, then. I'd have liked to know it was the last one while it was happening. I'd have paid more attention to your ears."
- He sleeps there. He has not before.
- Wed, 6:10 AM. The walk home, and Briscoe by the loading dock, because it is dawn and he has been somewhere. `backWay` +1 (to 4). Interior, sincere: it seemed the considerate door. Trevor's sign is not up yet.
- Stinger, her room, while he is finding his shoes: the Morrow is on her desk. She takes the bus transfer out of page 412, writes on the back of it in pencil, *For when you finish.*, and puts it inside the back cover. She hands him the book at the door. He does not open it. (He finds it in E4.)

`log`: "Collins. The last one, and she said so." Flags: `immySaid`.
**Audit hooks:** both adults; consent is spoken and easy; nothing about Kelsey's name or house; nothing about the desk; Immy's line is verbatim; the stinger is exterior and under sixty words; `immyS3` is incremented once.

### `immy_call` — "Bring the book back when you know" (DON'T GO road; canon expectation)
**4N stairwell · Tue Jan 19, 9:30 PM (not a desk call; not counted) · Wes, Immy by voice · 900 words**

- He telephones. She answers on the fourth ring: "You've never rung me. Is someone dead?" "No." "Then you're not coming." She has it before he has started, and is brisk to spare them both.
- He says it straight: he is not coming tonight, and he does not think he is coming again like that, and it is not about her. "It never is. Go on."
- There is someone. It is new. "Are you happy?" **`e3c3_immy`**: "I think so." / "I'm sorry." (she: "Don't. I had a nice autumn.") / "You'd like her." (she: "I expect I would. That's rather the trouble with you."). `immySaid:'think'|'sorry'|'like'`.
- On "I think so," and worked in on the others: **"You *think.* Bring the book back when you know."** Then, lighter: "And finish it first. It is due the twenty-fifth. I will take it late. I will not take it unread."
- A silence that is hers. "Monday's reading is Vilna. I'll do it alone and be insufferable about it in the room." "Okay." "Good night, Kincaid. The eleventh stands." She hangs up first.
- Stinger, her room: the index card on her wall, **THE 11TH STANDS.** She takes it down, looks at the back, which is blank, and pins it up again the same way round.

`log`: "He telephoned Collins instead." Flags: `immySaid`.
**Audit hooks:** this call does not touch `calls.count`; she is not humiliated and does not plead; no name given; "Bring the book back when you know." verbatim; stinger exterior, under fifty words.

### `wednesday_early` — "The desk has been given a Wednesday" — **TIER-1 (W/C)**
**4N; the Jordan Avenue kerb by voice · Wed Jan 20, 5:15 AM and 6:40 PM (call #10, nine minutes) · 800 words**

- 5:15. **sully**: *"twenty-three."* Same back. **hannah**: **`e3m6_number`** *"12"* (her: *"12. ok. eat something."*) / *"2"* (her: *"2?? is that out of 2"* / his: *"it's a count"* / her: *"of what"* / nothing) / 🔒 *"6"*. `numWed`.
- On GO only, one line before this: he has been asleep forty minutes.
- 6:40 PM. CORRECTIONS DESK rings. She is in the Saab with the heater on and the radio off. **"The desk has been given a Wednesday. It is using it now, as the source appears to have a sporting engagement."** He asks how the desk knows. "The desk's roommate has borrowed a pair of court shoes from across the hall and used the word 'forfeit' at breakfast. The desk reads a file."
- **`e3m7_engagement`**: he gives the roster by position and surname, captain unnamed ("a setter from Johnson County") (she: "Seven, and a setter. Then you are the weakness. Stand where you can do the least harm.") / "The source declines to field a lineup." (she: "Declined. Then the desk will have it from the shoes."). `teamReport`.
- Nine minutes: her staircase examination is Sunday; she recites March of an unnamed year to him and he times the pause. She asks nothing about a walk. He offers nothing. It is the last call on which that is true.
- "Do not be struck in the face, Kincaid." "The source will try." "The source will fail. Entered." `calls.count` 10.

`log`: "Nine minutes, in a parked car." Flags: `numWed`, `teamReport`.
**Audit hooks:** opening line verbatim; she says "the desk's roommate," never the name, on the telephone; no captain's name on either road; the examination's contents are not transcribed; no year is spoken.

### `wildermuth_first` — "Notorious D.I.G." — **TIER-1 (Kelsey)**
**Wildermuth, a late court · Wed Jan 20, 9:25-10:40 PM · Wes, Kelsey, Bree, Shayna, Ruth Ann, Teo, Sully, Lincoln · 2,400 words**

- The gym: ten courts under one roof, the old running track hung above them, nets on half. Sky-blue shirts out of a laundry bag, numbers ironed on by Kelsey with a hair straightener. "Whatcha Say" out of somebody's speaker during warm-ups; Bree knows every word and is not proud of it.
- Lincoln can play, quietly, which nobody expected, least of all Sully, who cannot and is having the best night of his life. Teo has a clipboard. Kelsey takes the clipboard away. "You're a middle. Middles don't hold things."
- Ruth Ann arrives walking, in Bernie's shoes a half size large, with her hair pinned as for church. Kelsey, hand out, enormous smile: "You're my sixth! I'm Kelsey. I've got a shirt for you." "Ruth Ann Yoder. Thank you. I should tell you that I am not kind at the net." "Oh, I love you already."
- First point. The ball, the forehead (the cold open, from inside it this time, at full length). **"That's okay, bud! The floor needed that one!"** She jogs over, checks his eyes with a thumb like a nurse, pronounces him fine, and resets the rotation before he has stood up.
- Kelsey as a captain is the scene: she talks the whole time, she calls every ball, she never once blames, and she sets him a ball in the second game so exactly that he cannot miss it and doesn't. She is the best athlete on four courts and the shortest person on this one.
- **`e3m8_serve`**: his first serve. Overhand (into the net; she: "Loved the idea!") / underhand, like Ruth Ann will (in; she: "See, he *learns.*"). `firstServe`.
- Ruth Ann serves. Underhand, flat, to the same back corner, eleven straight. She does not celebrate. On the fourth the other captain moves a man; on the fifth she serves the corner he left. At eleven the game is over. To no one, retrieving her cardigan: **"I did warn them."**
- They win, two games to none. Sully tries to chest-bump Lincoln and Lincoln lets him. Kelsey writes the score on her wrist in purple.
- At the fountain, Ruth Ann and Wes. "Your captain thanks the ball." "She thanks most things." Ruth Ann looks at Kelsey across the gym for the length of one breath. "I find that honest," she says. She does not say what else she finds. She goes to give the shoes back.
- Kelsey, shouldering the bag: "Walk me?" It is not a question about walking.
- `kelsey.bond` +1 (fixed, clamp 8).

`log`: "Two games to none. He was hit once." Flags: `firstServe`.
**Audit hooks:** the building is "Wildermuth"; no official league name, standings, referee name or opponent house; "Whatcha Say" is on a speaker, title once, no lyric; the forehead line and "I did warn them." verbatim; Ruth Ann's one look across the gym is the only weight in the scene and nobody picks it up; Kelsey and Wes do not kiss in the gym.

### `teter_third` — "You'll know because I'll tell you" — **TIER-1 (Kelsey)**
**Teter, her room · Wed Jan 20, 11:20 PM – Thu 1:10 AM · Wes, Kelsey · 2,600 words; explicit for no more than 900**

- The door. Sunday's Post-it (*FUN. NOT FAST.* in purple) is still on the inside of it; under it she has added, tonight, before she went to the gym: *(BRING SNACKS)*. He has brought nothing. She has brought two Gatorades and a sleeve of crackers and considers this a win on the scoreboard.
- The room: Bree's half and hers, a line of washi tape on the floor between that Bree put there and Kelsey decorated. Five school pictures of the same face at different ages along the mirror (her brothers and sister; she is the fifth). A small wooden cross on a nail by the light switch that she does not point at.
- She sits on the bed cross-legged with an ice pack and puts it on his forehead herself. "So. I'm asking again. I said I would. What do you want to be, bud? Not the form. You."
- **`e3c4_twice`**: "I don't know yet." (she: "That's allowed. That's allowed till, like, junior year.") / "Something with a room in it." (she tilts her head: "A room with what in it?" "I don't know. People." "Huh." She files it.) / "A historian. Or I'm kidding myself." (she: "Those aren't the only two.") / 🔒 "Teach." `kAskedTwice`. On every road she ends it the same way: "Okay. I'm not asking a third time. Third time you just tell me."
- Then, because she has decided to, and with her knees pulled up: **"You said 'Good.' Sunday. I've been carrying that around like a mint."** Her rules, plainly, all at once, pleasant as a rule sheet:
  - "So here's the map, and it changed, so listen. Hands are a yes. Mine and yours. Tonight, if you want. Everything under clothes that's hands is a yes."
  - "Mouths are a not yet. Sex is a not yet. Not a no. I'm not waiting for a ring, I'm not that girl and I'm not judging that girl. **I'm waiting till I'm sure. You'll know because I'll tell you.** You won't have to guess and you won't have to ask every time, I'll say."
  - "And if I say stop it's stop and I'm not mad, and if you say stop it's stop and I'm not hurt. That's it. That's the whole sheet." A breath. "I go to church. It's part of it and it's not all of it and I don't need you to have an opinion tonight."
- **`e3c5_rules`**: "Okay." (she: "*Okay.* He says okay. Like I asked him to pass the salt." Fond. No extra bond.) / "I like that you said it." (she goes pink to the collar: "I practised in the shower. Don't tell Bree.") / "What's 'sure' look like?" (she thinks, honestly: "Like I'm not checking. Right now I'm checking. I check on you like an oven." `wes.asks` +1). `kRules`. `kelsey.trust` +1 (fixed).
- The night, written explicitly and warmly within her sheet: the light left on because she wants it on; shirts, then not; she narrates ("Okay, that's, yes, write that down") and laughs when the ice pack slides into the bed. Her hand first, on her own decision, watching his face with open interest; then his, with her hand over it showing him, patient and specific and entirely unembarrassed. Both finish. Nothing beyond hands is tried and nobody steers toward it. Adult, frank, funny, never coy and never clinical.
- During: Bree's speakers across the tape are still on from before the gym, low, a playlist that has got to "Telephone." His phone lights on her desk, face up. He does not look at it. She does: "Your phone's doing a thing." "It can wait." It is **sully**, about the chest bump. The narration says who it was; the scene lets the half second stand.
- After. She has her head on his arm and is counting something on the ceiling. "That's, like, fourteen-one." "It isn't a series." "Everything's a series, rookie."
- Interior, one sentence, sincere, never corrected: *He thought that he had not, in five months, been anywhere a person had told him the rules before he could break them.*
- He stays. She sleeps with her back against him and one foot outside the blanket.
- `kelsey.bond` +2 (fixed, clamp 8).

`log`: "She told him the whole sheet." Flags: `kAskedTwice`, `kRules`.
**Audit hooks:** both are 18+ and the page has said so in S3E02; hands only, both directions, nothing oral, no intercourse, no negotiation past her sheet; her rules are in her words and include "You'll know because I'll tell you." verbatim; faith is worn lightly and is two sentences; no comparison to Caroline, Dani or Immy in dialogue or interior; "Telephone" is an album track on a speaker, title once, no lyric; the lit phone is Sully's, and the desk does not telephone on Wednesday night; `pastIt` is not touched; the locked "Teach." carries its hint.

### `dawn_decision` — "Front or back" — **TIER-1 (Kelsey)**
**Teter, her doorway; the walk to Briscoe · Thu Jan 21, 6:25-6:48 AM · Wes, Kelsey · 800 words**

- Her alarm is a rooster. She apologises to it. She walks him to the door in his own sweatshirt, which she has put on without discussion.
- He has decided something in the dark and the narration states it as fact, with no speech attached: he is done with Collins, and with anything like Collins. `stoppedOthers:true`, every road. (On GO: decided as of this morning, a day late and he knows the arithmetic. On DON'T: already true since Tuesday's telephone; this is him noticing.)
- **`e3c6_dawn` ◆**: say it now, in the doorway: "I'm not seeing anybody else. I wasn't sure you'd want to know. I wanted you to know." (She, very still, then: "Okay. I wasn't going to ask till, like, next week. I had it on a list." She does not say it back as a question. "We'll do the rest of that sentence Tuesday." `stopTold:'said'`, `kelsey.trust` +1, clamp 7) / hold it for a better hour than 6:25 in a hallway (she kisses him on the bruise and says, "Go. You've got a face like you're doing long division." `stopTold:'held'`).
- The walk. 6:40, **kelsey**: *"good morning from 40 feet away. you left a sock. it's mine now"*. **`e3m9_morning`**: *"morning. scoreboard."* (her: *"SAY IT BACK"* / *"...scoreboard"*) / *"morning. i owe you a wall."* (her: *"you owe me a SERVE"*) / leave it till noon (he answers at twelve; she has sent a photograph of the sock on the cross's nail: *"hostage"*). `kMorning`.
- **sully**: *"twenty-four."* Same back. **hannah**: he sends *"1"*. No reply yet; she is running.
- Briscoe. The front doors and their lit lobby. The drive round to the dock. He takes the drive. Interior, sincere, not corrected: there is a desk in the front, and whoever is opening it should not have to be the first person to see him in yesterday's shorts. `backWay` +1 (4; 5 on GO).

`log`: "The fourth morning." Flags: `stoppedOthers`, `stopTold`, `kMorning`.
**Audit hooks:** "exclusive" is not said by either of them (that is Tue Jan 26); her texts are lower-case with one shouted phrase; no weather; he does not know who is opening (he was told Tuesday and has forgotten; the page does not remind him).

### `dock_minute` — "I'm gonna need a minute, Carmel" — **TIER-1**
**Briscoe loading dock · Thu Jan 21, 6:50-7:10 AM · Wes, Dani · 2,800 words**

- She is on the dock. Sitting on the edge of it with her legs hanging, in her coat, the shift binder shut on her knee and a metal Band-Aid box beside her. She has been there since half past six and the desk is covered. She does not stand.
- **"Hi, Carmel. Sit. I know what dock this is. I ain't here for that. I'm here 'cause it's the only place I knew you'd come."**
- He sits, a yard off. The Band-Aid box: Ray's tooth, out last night, oven door not required. She is carrying it because Ray has "a thing this morning" at a school across town and wanted the tooth to go; she is driving him at eight. She does not say what the thing is and the page does not either.
- The count, flat, a clerk's count, from `backWay`: **at 4:** "That's three since break, and this one. And December. I ain't even tryin' to count and I got five." **At 5 (GO):** "That's four since break, and this one. And December. I ain't even tryin' to count and I got six. Two in a row, Carmel." She does not ask where from.
- "Kristen told you front's open." "She did." "She told you twice." "Once." "She told *me* twice. Why you comin' in the back of my buildin' like you owe it money?"
- **`e3c7_backway`**: "I didn't want to rub it in." ("Rub what in. Say what." He can't yet. "Mm-hm.") / "It seemed kinder." ("To who, though." She lets that sit a long time.) / "Okay. Front." ("That ain't a why. That's a where. I'll take it, but that ain't a why.") `dockWhy`.
- The front-door talk, hers, the middle of the scene, and it is not anger, it is housekeeping with her whole chest in it: "Here's what the back door does. It don't hide you. I got a camera on it. It just tells me every mornin' that you got somethin' you think I can't stand to look at. And then I got to sit at that desk and wonder what size it is. I'd rather look. I been lookin' at things since I was nine. **You come in the front. You say 'mornin', Dani.' I say 'mornin', Carmel.' That's the whole job.** I ain't your girlfriend and I ain't your mama and I ain't a wall you got to sneak round. I'm the desk."
- Then, because she has it already: **"That the cup girl?"** (`daniExchange:'function'`.) He says yes.
- **`e3c8_telldani`**: three plain sentences: "I've been seeing someone. Since Friday. I was at hers last night." (She nods at each one like items received.) / "It might be something." (She: "Might. Okay. You come in the back four times for a might?" He says it plain after all, and the three sentences are said, a beat late.) / 🔒 "I'm sorry." `kToldDani:true`, `daniTellHow`.
- She asks one question, and it is not the name: "She know about me?" "Not yet. It's been a week." (corrected after airing: on the page Wes had told Kelsey nothing about anyone before; Hannah is told in E4, Dani later) "Mm." She opens the Band-Aid box, looks at the tooth, shuts it.
- A long look across the lot at nothing. Her jaw works once. Whatever is coming up in her, she sees it coming and decides against saying it here. **"I'm gonna need a minute, Carmel. Don't say nothin' else right now. I'll come find you."**
- **`e3c9_herminute`**: say nothing; get up; go round to the front (`herMinute:'kept'`) / "Dani." (one finger comes up, not looking at him; he stops; then goes. `herMinute:'spoke'`, `dani.trust` −1.) `daniNeedsMinute:true`. `dani.anger` +4, silently, every road.
- He walks round the building. It is two hundred steps. He comes in by the front doors, where Kristen is on the desk, covering. "Morning," he says, to the wrong person, and Kristen says, "She's out back," and he says, "I know."
- Last image, from the lobby glass: the dock is not visible from here. That is the image.
- `frontDoor:true`.

`log`: "Told Dani on the dock. She needs a minute." Flags: `dockWhy`, `kToldDani`, `daniTellHow`, `daniNeedsMinute`, `herMinute`, `frontDoor`.
**Audit hooks:** **no sentence from Jan 8 is quoted or paraphrased by either of them**; she does not indict, cry, raise her voice or say what she is angry about; she says "Carmel"; "I'm sorry" is displayed and locked; the three verbatim lines are verbatim; Ray's "thing" is not explained (no school named, no test named); she never asks Kelsey's name and he does not offer it; no weather beyond breath; his interior does not judge himself for her; the count matches `backWay` exactly.

### `front_door` — "A fire dor"
**Briscoe, 4N and the lobby · Thu Jan 21, 7:15 AM – 8:35 PM · Wes, Trevor, Kristen, Sully, Tanner · 800 words**

- 7:31, **hannah**: *"1. one what."* He sends: *"door."* Her: *"saturday better be good."*
- By noon there is a sign on the inside of the dock door, in Trevor's hand, laminated with packing tape: **BACK DOOR IS A FIRE DOR.** Trevor did it for his own reasons (somebody propped it and the alarm went). Nobody fixes the spelling all year.
- Kristen, at four, passing him in the lobby, where he is coming in the front for the second time today: "Front's open, you know." It is a different sentence now. "I know."
- The floor: Sully has told 4N about the eleven serves and it is already nineteen. Tanner wants to know if the nursing student is single. Sully, loyally, of Wes's forehead: "It's a good bruise. It's got a seam in it."
- The lounge television at seven: the Hoosiers at Penn State on the big set, the sound up. It will be 67-61 and their first win on the road in a long while; Wes sees the first half and takes the result from a shout through a floor. No coach and no player is named.
- 8:35. Coat on, the walk to Wells in front of him, and in his thumb the knowledge that she will telephone after curfew. He has had a sentence since about four o'clock. It has the word *Statement* at the front of it.
- **`e3c10_filing` ★**: **by telephone, when she calls [canon expectation]** / by text, now, so it is on the record before he sits down across from her / across the table tonight, out loud. `stmtKelsey:'call'|'text'|'wells'`. Option text gives the *how* only.
  - On `text`, he does not send it now after all; the scene ends with it typed and unsent. It goes at 11:58.

`log`: "In by the front. Twice." Flags: `stmtKelsey`.
**Audit hooks:** the sign's spelling is exact; the score is 67-61, away, with no names; Kristen's line is word for word the E1 line; no option is tagged or hinted.

### `wells_two` — "Session Two" — **TIER-1 (W/C)**
**Wells Library, the fourth-floor table · Thu Jan 21, 9:00-10:25 PM · Wes, Caroline, Lincoln · 1,500 words · three variants at the marked beat**

- The table. Her legal pad is headed **SESSION 2** and ruled. Lincoln, the quorum, has brought his own lamp bulb opinion and a thermos. She is in the camel coat until the room warms, then not. "Kincaid." "Whitlock." "Mr. Lincoln." He says, "Ma'am," and she allows it.
- Work, real work, for forty minutes: her staircase names against his Vilna. She tests him on a retreat and he tests her on a decade of presidents by initial only. She is letter-perfect and furious about one. They are a yard apart and it is the best room either has all week, and each knows it of themselves and not of the other.
- She looks at his forehead once. "The desk gave an instruction." "The source failed." "As forecast." Lincoln, not looking up: "He took it well. He lay down." She almost laughs. She writes something on the pad and it is not a word.
- The card. Pledges log study hours on a card a witness must initial†. She slides hers over without comment, two-fingered. "The quorum is not eligible; he is a guest of the session. Initials. The house reads initials, not names." He writes **W.K.** in the box. It is the first time his initials have gone on anything of hers. She takes the card back and looks at it one second longer than it takes to read two letters.
- 9:50. Lincoln goes for coffee and takes his time about it, because he is Lincoln. `lincoln.bond` +1 (fixed, clamp 20).
- **Variant `call` (canon expectation):** he does not say it. He has it and he keeps it for the telephone. She says, to her pad, "You have the look of a man holding a paragraph." "The source has a filing. For the desk's hours." A pause exactly as long as the one on the card. "Then the desk will be open at five past twelve." Lincoln comes back.
- **Variant `text`:** the same exchange, but: "It's written." "Then send it and the desk will read it where it reads things." She does not ask what it is.
- **Variant `wells`:** he says it here, low, across the table, in the form: **"Statement. The source has been seeing someone. The source has at this time made no determination as to the status of the source and the third party, but can provide corrections as frequently or infrequently as the desk prefers."** Her pen stops. She does not look up for the length of one line of writing. "Received." Then, looking up, level, in a library voice: "The desk does not reply to filings in a reading room. It will telephone." Lincoln comes back with three coffees and reads the table and sits down very carefully.
- 10:25. She leaves first, by the east stair; he and Lincoln by the west. Lincoln, on the stair: "You good?" "Yeah." "She good?" "I don't know." "Okay." That is all Lincoln asks, on every road.

`log`: "Session Two. W.K. on her card." Flags: none new (`stmtKelsey` read).
**Audit hooks:** three in the room at all times except 9:50-10:05; they do not touch; she says "Kincaid," he says "Whitlock"; the Statement, where spoken, is verbatim and is the user's form; "Received." is one word; no name of the third party; the handbook names are initials only and no year is matched to a name.

### `statement_call` — "Received" — **TIER-1 (W/C)**
**4N stairwell, the step with the penny; Read's east stair by voice · Fri Jan 22, 12:05-12:16 AM (call #11, eleven minutes) · 2,200 words · three variants**

- **Variant `call` (canon expectation).** The step. The penny, heads up. 12:05, one ring.
  - She opens from Monday (`monRecord:'lincoln'`): "The desk notes that Mr. Lincoln has now been a record and a quorum in one week and has asked for nothing. The desk distrusts that in a man and finds it cannot in him." Two minutes of nothing: her alto part, his bruise, a card with two letters on it that she does not mention.
  - Then she leaves him the silence she left at the table. "The source had a filing."
  - He says it. Standing, as it turns out. **"Statement. The source has been seeing someone. The source has at this time made no determination as to the status of the source and the third party, but can provide corrections as frequently or infrequently as the desk prefers."**
  - The line stays open. He can hear a radiator on her end and, far off, a door. He counts without meaning to and gets to nine.
  - **"Received."**
  - Another gap, shorter. Then, in the desk's voice, every word placed: **"The desk will take corrections at whatever frequency the source judges newsworthy. The desk observes that it has at present eleven minutes, a paddle to sand, and no standing. It is not asking a name."**
  - And (on `minuteWhy:'said'`, canon): **"The desk had a walk entered on the fifteenth as a courtesy. It notes that the courtesy has recurred."** Dry. It is the nearest thing to a joke she can find and she hands it to him so that he will have something to hold.
  - **`e3c11_after`**: "That's all." (she: "It is a good deal for 'all.' Entered.") / "The source wanted the desk to hear it from the source." (a breath: "The desk has heard it from the source. That is noted separately." It is the only warm thing she says and she says it fastest.) / "Correction. The desk is second. A front desk had it first, this morning." (a longer pause than the first: "…Then the source has been thorough. The desk prefers second to never. It will not prefer third.") `stmtAfter`.
  - She goes back to business with care, like a person walking on a floor she has just washed: Sunday's examination is at eight, on the staircase, by candle; she will report. "Eleven minutes, Kincaid." It is eleven minutes. She has made it be eleven minutes. "Good night." "Good night, Whitlock." The line closes on her side, gently, the way one sets down a receiver in a building where people are asleep.
- **Variant `text`.** He sent it at 11:58 PM, verbatim, as one message. At 12:01, **CORRECTIONS DESK**: *"Received."* At 12:05 she telephones. "The desk has read a filing. It observes that the source chose to be read rather than heard, and makes nothing of that." The reply, verbatim as above, by voice. The call is four minutes of the eleven on the Statement and seven on a retreat from Moscow, which she asks about in detail. `e3c11_after` runs. Same close.
- **Variant `wells`.** She opens with it: "The desk undertook to reply to a filing made in a reading room." The reply, verbatim. Then, once: "The desk would observe that the source filed with a witness due back at any moment. It has not decided what that was." `e3c11_after` runs. Same close.
- Every road: `caroline.trust` +1 (clamp 18), `caroline.tension` +1 (clamp 18). `calls.count` 11.
- After. He sits on the step. Interior, two sentences, sincere, never corrected: *He had told her the truth in her own grammar and she had taken it without a mark. He thought that was what it was to be past something.* (`pastIt` is **not** set; the count begins in E5.)

`log`: "Statement filed. Received." Flags: `stmtAfter`.
**Audit hooks:** the Statement is the user's text to the letter (DECISIONS form; the bible's three-sentence version is superseded); "Received." stands alone; the reply's three items are eleven minutes, a paddle to sand, no standing, in that order; **no kiss, no confession, no "are you happy," no question about the girl, no name**; she does not cry, sigh or go quiet "meaningfully" in the narration (the pause is counted, not described); Dani is "a front desk" and nothing more; his interior is not winked at; eleven minutes exactly.

### `cut_stairlight` — "Forty seconds" — **TIER-1 (W/C) · cutaway · exterior only**
**Read, the east stair · Fri Jan 22, 12:16-12:31 AM · no POV · 300 words, of which the Ruth Ann panel is under 90**

- Exterior. No face, no thought, no adjective of feeling. A figure on the landing of the east stair with a telephone, and the telephone being put in a coat pocket.
- The stair light is on a motion timer. It goes out. The figure does not move to bring it back. Forty seconds by the red of the exit sign (the page counts them in a clause).
- Then a hand goes to the collar of a camel coat and squares it, both sides, and the light comes on because of that, and the figure goes up.
- Card: **12:31.** (No comment on the number.)
- **Panel, under ninety words:** the room at the top of that stair, one bed still made. Ruth Ann at her desk in a cardigan over a nightgown, a pair of borrowed court shoes by the door with a note on them for Bernie. A page with her name at the top and a row of upright blue strokes under it. She adds one. She looks at it. She adds a dot after it, which she has not done before, and turns the page face down as the door opens.
- On `stmtKelsey:'text'`: the telephone is looked at once more before it goes in the pocket. On `'wells'`: the forty seconds are fifty.
- `tell1:true`. `caroline.jealous` +1 (clamp 20).

**Audit hooks:** this is the season's ONE SMALL TELL and it shows nothing but a light and a collar; no name appears in it, including "Caroline"; Ruth Ann's strokes are not explained or counted on the page (she has been keeping them since Jan 11; the dot is new); no interiority for either woman; under 300 words.

### `sly_dog` — "Accounting study group"
**Outside the SRSC · Fri Jan 22, about 3:30 PM · Wes, Reid · 1,000 words**

- Reid coming out as he is going in, gym bag, wet hair, a protein shake he is not enjoying. Genuinely glad. "Kincaid! My man. Look at the head on you. Did somebody finally hit you?"
- Volleyball, explained. Reid is delighted by co-rec as a concept. Then, dropping his voice like a man doing a kindness: **"Care says you've got a new one. That's, what, three since desk girl? *Accounting study group.* You sly dog. I should've thought of that."**
- It lands in three places and the narration lets each land without naming them: that she told him; what she told him it was; and what he thinks Thursday nights are. He believes the study sessions are the cover for Wes's nights out. He is admiring.
- **`e3c12_slydog`**: laugh and let it lie (Reid claps his shoulder; "Say no more. I say no more. I'm a vault.") / "It's not cover." (Reid, winking, enormous: "*Course* it isn't.") / "Three's high." (Reid counts on his fingers, wrong, includes someone who was never anything, and arrives at four.) `slyDog:true`, `slyReply`.
- Reid, going: "Bring her by the house sometime. Jordan. Care'll be nice, she's nice to everybody." He means it. He is, as ever, the easiest person in the episode to like, and he has the whole thing upside down.
- `reid.radar` unchanged. Interior, one line: Wes notes that "Care says" means there was a conversation, on Friday, by daylight, in which he was a topic, and that the desk had it in order by lunch.

`log`: "Reid thinks Wells is cover." Flags: `slyDog`, `slyReply`.
**Audit hooks:** Reid's line verbatim; Reid is not a fool and not a villain; he says "desk girl," never Dani's name; Kelsey's name is not said; `reid.radar` does not move (he has an explanation he likes); CHEATING RULE: nothing Wes does here is cover and he does not use it as such.

### `cut_tray` — "Traded up for down" — **cutaway · exterior only · [SEALED plant #2]**
**Zeta Alpha Chi, the pledge dinner · Fri Jan 22, about 7:40 PM · no POV · under 250 words**

- A joint pledge dinner, Zeta and Kappa Rho. Pledges serve. The seniors' tables are upstairs, on the gallery.
- A tray of water glasses is handed to a pledge in a camel coat's wearer's posture (no name on the page; she is "the Kappa Rho pledge with the tray"). She looks at the stair. She turns to the pledge beside her, who has the kitchen run, and says something short. The trays change hands. She goes through the swing door to the kitchen and is, for the rest of the dinner, very good at plates.
- Whitney, at the foot of the stair with a seating chart, watches the trade. She turns the chart over and writes on the back: ***1/22. Traded up for down.***
- Surface reading, and the only one available: a girl who dislikes serving a room of seniors.

**Audit hooks:** under 250 words; no sealed noun of any kind (nothing about why, no year, no other name, no room upstairs described); Whitney's note is verbatim; nobody speaks an audible line; it is not referred to again in E3.

### `floor_telethon` — "Thirty-one strokes"
**4N lounge · Fri Jan 22, 8:00-11:45 PM · Wes, Sully, Teo, Trevor, Tanner, Isaiah, Lincoln · 1,000 words**

- **sully**, that morning: *"twenty-five."* **hannah**, that morning: he sent *"11"*; her: *"11. tomorrow, lobby, 10. bring the thing."*
- The lounge television has the telethon on every channel Trevor tries; he stops trying. The floor watches it the way a floor does, talking through the songs and going quiet at the telephones.
- The whiteboard: since the fourteenth, a stroke for every two dollars in the coffee can. Thirty-one strokes. **`e3m10_board`**: put two dollars in and add his own stroke / put two in for Trevor, who is short until the first, and add Trevor's (Trevor: "I'll get you." "You won't." "I'll *mean* to."). `haitiBoard`.
- Isaiah comes through, reads the board, puts in a ten, and adds one stroke. Teo: "That's five strokes." "It's one. I only did it once."
- Lincoln, on the arm of the couch, gives Wes one look that asks about last night and gets one that answers, and that is the conversation.
- 11:35. Somebody finds the other channel: a tall red-haired man is saying goodbye to a desk he had for seven months, and asking the people watching not to be cynical. Tanner says it's sad. Sully says he's getting forty million dollars. Teo says both. The floor goes quiet for the last minute anyway.
- 11:45. Wes takes his phone to the stairs. He has not been told she will call. He goes.

`log`: "A can, a board, a goodbye on television." Flags: `haitiBoard`.
**Audit hooks:** the telethon is 8-10 PM and is not named by its title more than once; no performer is named; the host's "cynical" is paraphrased, not quoted; the whiteboard is strokes, not a dollar total; no weather.

### `name_call` — "A different sort of file" — **TIER-1 (W/C)**
**4N stairwell · Sat Jan 23, 12:10-12:19 AM (call #12, nine minutes) · 1,000 words**

- She rings at ten past, which is not an hour she has used. (The scarf Kelsey wears is yellow and her own; "sky blue" below is the house. Caroline has the colours in the order she saw them.) No preamble. **"Statement. A name is how one starts a file. The desk declined two in December. It finds that this is a different sort of file."**
- She is asking. She said last night she was not. She knows that he knows that, and has decided to be seen changing her mind, once, formally.
- **`e3c13_file`**: give it when asked ("Kelsey." `nameGiven:'once'`) / make her ask twice ("The desk said it wasn't asking." "The desk has amended. It is asking." "Kelsey." `nameGiven:'twice'`; she does not thank him for the second road and respects it). `deskAskedName:true`.
- "Kelsey what." "Arnett." "From." "Franklin."
- Nothing. Then a sound that is her sitting down on a stair. **"…Sky blue. A scarf."** "Yeah." "Alpha Delta Tau. A pledge." "Yes."
- "You know her?" **"I stood behind her at nineteen doors. She thanked every one. It was the only sincere thing said on this street that week. I counted."**
- He does not know what to do with that and the scene does not help him. `kelsey.ledger` +1.
- She closes the file aloud: "Arnett, Kelsey. Franklin. Thanks doors. The desk has what it requires and will not ask for more." Then, already going: "You were struck in the face on her account." "On the floor's." "Mm. Good night, Kincaid."
- Nine minutes. `calls.count` 12.

`log`: "The desk asked a name." Flags: `deskAskedName`, `nameGiven`.
**Audit hooks:** the opening and the nineteen doors are verbatim; she does not disparage Kelsey by a syllable and the narration does not suggest she wishes to; she does not ask if he is happy, how far it has gone, or anything a file does not need; nobody explains what the doors were (recruitment, in January; he was on a porch with a shovel).

### `forest_lobby` — "Just Mondays" — **TIER-1**
**Forest Quad, the lobby · Sat Jan 23, 10:10-10:50 AM · Wes, Hannah · 1,600 words**

- She comes in off her run red to the hairline with her gloves in her teeth, signs him in by pointing, and drops onto the lobby bench. Gross and honest, as advertised. "Okay. So. The thing." She looks at him. **"Why's your face doing that?"** "Doing what." "That. It's got corners." Then she sees the bruise and laughs for some time.
- She makes him wait while she drinks a whole bottle of water. She dated him three years and left him and is his friend, and is good at all three. She gets a number from him at 5:15 most mornings and has the right to read it.
- Bible lines, kept, on either road once it is out: "We're not anything. I don't know why I'm reporting." **"Because I asked you to be honest once and you took it as a job. I like that about you."**
- **`e3c14_saturday`**: say it plain: "I'm seeing somebody. It started last Friday. I didn't want you to get it from a number." (`hannahTold:'plain'`, `hannah.bond` +1 clamp 15) / "This is weird." (her: "It's *you.* Weird's the floor. Go." He gets there in three tries; `hannahTold:'weird'`.) `kToldHannah:true`.
- She takes it with her whole face, which is glad, and under the gladness, briefly, something that checks a door and finds it properly shut, and is fine. "Is she nice?" **"She thanks doors."** "She what." He explains it badly. Hannah decides that is the best thing she has ever heard about a person.
- She asks who knows, in what order. He tells her: Dani, Thursday morning, on a loading dock. "And then?" A pause she recognises. **"…Illinois."** Thursday, midnight, by telephone. "And then me." "And then you." She does the arithmetic of where she came in the list, and who came second, and nods. **"Okay. Thank you."** It is what she said the last time he gave her that word, and she means the same by it: for being told at all.
- The Carmel rule, hers to close, and she closes it herself before he has to: "So that's Carmel off. Forever, no appeal. I wrote it, I know what it says." Light. "It was a good rule. It did what it was for."
- Her fingers on her own wrist, the old habit; she counts fifteen seconds and multiplies. "A hundred and eight. That's the run. That's not you."
- Then the ruling, hers, kindly, already decided before she finished the water: **"Then send me Mondays. Just Mondays. You've got somebody to count for now."** He starts to say that isn't what the number is. "I know what the number is. It's still hers to get first. Mondays. I'll be mad if you skip one."
- She stands, creaking. "Does she know about the numbers?" "No." "Tell her. Not today. Before it's weird." She punches his arm on the way to the stairs, which is the only time she touches him. `hannah.line` +1 (fixed, clamp 30). `hannahNumbers:'mondays'`.

`log`: "Told Hannah. Mondays now." Flags: `kToldHannah`, `hannahTold`, `hannahNumbers`.
**Audit hooks:** "You've got somebody to count for now." verbatim, and it reads as a courtesy to Kelsey, not a withdrawal; nothing flirtatious from her; she never gets six; Caroline is "Illinois" and never named; Immy is not mentioned; the Carmel rule is quoted as canon has it ("forever, no appeal"); the pulse is her own; `hannahCount` does not move.

### `bunker_jets` — "My dad doesn't cry, he does furnaces"
**Lambda Nu, the basement ("the bunker") · Sun Jan 24, 2:40-6:30 PM · Wes, Sully, Teo, Tack, Colin, Lincoln; Teddy and Nora by phone · 1,700 words**

- **sully**: *"twenty-seven."* (Saturday's was twenty-six, at the lobby door.) The television is on two sawhorses. Tack has banned one song from the house for the afternoon ("I hear that New York thing once, the stereo goes in the yard") and is enforcing it by standing near the stereo.
- Saturday night, recalled in one paragraph while the anthem plays: she telephoned at ten to twelve (call #13), six minutes, all of it March of a year she would not name and the order of a staircase. He examined; she did not miss. Neither said "Statement." It was, he thought, a normal call. `calls.count` 13.
- The game. The visitors go up 17-13 at the half and the basement is a funeral with chips. Tack, grimly, of the week's news from the east: "A Republican just took Kennedy's seat in Massachusetts. Nothin's safe. Watch the second half." Colin: "That is not how elections relate to football." "It's how *this* week does."
- **teddy** calls at the half, not texts: he is on the kitchen phone in Carmel with the cord stretched, and he wants Wes on the line for the third quarter "for luck, like the Hall." Wes stays on. Teddy screams at each score. In the middle of the go-ahead drive Wes says, to the room, "Kelsey's dad's going to lose his mind," and Teddy, eleven and never missing anything: "Who's Kelsey."
- 30-17. The basement comes apart. Sully is on Lincoln's back. Tack turns the banned song on himself, once, loud, as a trophy.
- **kelsey**: *"WE'RE GOING TO THE SUPER BOWL. my dad cried. my dad doesn't cry he does furnaces"*. **`e3m11_miami`**: *"tell your dad furnaces are allowed to cry"* / *"MIAMI."* / *"where are you watching the next one"* (her: *"that's two weeks away rookie. ask me tuesday"*). `kSuperText`.
- **nora**, eleven minutes later: *"who's kelsey. teddy says you said kelsey."* **`e3m12_nora`**: *"a person."* (her: *"wow. a person. alert the media"*) / *"she's from franklin. don't tell mom yet."* (her: *"i am a VAULT"* / *"mom's reading over my shoulder"* / *"kidding"* / *"mostly"*) / *"ask teddy, he's got it on his arm"* (a photograph follows: Teddy's forearm, **30-17** and under it **KELSY?**). `noraWhoK`.
- Upstairs at six the Hoosiers tip against Iowa at the Hall; it is on in the front room with the sound off and nobody carries the television down. It will be 58-43 the wrong way. Colin watches four minutes of it standing and says, "No," and goes to do the dishes.
- He walks home at half past six by the front of everything.

`log`: "Colts 30, Jets 17. Teddy heard a name." Flags: `kSuperText`, `noraWhoK`.
**Audit hooks:** 17-13 at the half and 30-17 final, kickoff three o'clock, Indianapolis; no player or coach named for either team; the song is never named by title on the page (Tack calls it "that New York thing"); the election is one line, no candidate named; IU-Iowa is 58-43, a six o'clock tip, a loss; Teddy is eleven; Ellen does not appear; Sunday's call is Teddy's by treaty and this was it; no ritual detail in the house.

### `sunday_staircase` — "By candle" — **TIER-1 (W/C)**
**4N stairwell · Sun Jan 24, 11:15-11:22 PM (call #14, seven minutes) · 700 words**

- She rings at a quarter past with the examination behind her. "Report. The desk stood on a staircase by candle for forty minutes and was asked for forty years. It gave forty. One examiner tried a trick with a hyphen. The desk had the hyphen."
- He says congratulations in the form. She accepts it in the form. He can hear that she is tired and that she will not be saying so.
- She asks, formally, for the week's corrections. He has one: the team won, he was struck once, it was in the report. "The desk has it from the shoes. Eleven serves. It is told the server did not smile." "She said she warned them." "She did warn them. She is generally to be believed, which is tiresome in a roommate."
- Then, on her own motion, lightly, a clerk checking a drawer: "The file on Arnett comma Kelsey has one line in it. The desk has not added to it. It mentions this so that the source need not wonder." "The source wasn't wondering." "The source ought to. It is a file."
- "Tuesday. Session Three. Back on its proper day." "Tuesday." "Good night, Kincaid." Seven minutes. `calls.count` 14.
- He sits a minute. The penny. Interior, one sentence, sincere: it had been a week in which he had told the truth to everyone who was owed it, in order, and he was tired the way one is after carrying tables.

`log`: "Forty for forty." No new flags.
**Audit hooks:** no name from the handbook, no year; she does not ask about Kelsey beyond the file's one line; he does not say anything he could not say in front of Kelsey (CHEATING RULE); seven minutes.

### `tag_slip` — "Something she carries" — tag
**Briscoe, the back office behind the desk · Sun Jan 24, 9:40 PM · no POV (Dani, exterior) · under 250 words**

- (Set earlier in the evening than the last scene; played last.) Dani is covering forty minutes for Kristen. The lobby is empty. Mr. Pike's sheets are squared under the stapler.
- She unlocks the bottom drawer, the one with the lost keys. Under the key envelopes there is a pink WHILE YOU WERE OUT slip with three lines drawn across it in red pen. The page does not show what is under the red.
- She reads it once, standing. She does not put it back. She folds it along its old fold and puts it in the inside pocket of her coat, where the Band-Aid box was on Thursday, and locks the drawer.
- A resident wants a vacuum. "Mornin'," she says, and hears herself, at twenty to ten at night, and signs it out.
- Card: **END OF EPISODE THREE. Next: "In the Room."**

**Audit hooks:** the slip's text is not shown and not paraphrased; the new fact is only that she has taken it out of the drawer and is carrying it; no face-reading; under 250 words; the end card is exact.

---

## 5. CARRY-FORWARD (for E4, "In the Room")

### 5.1 Flags out

| Flag | Values (canon expectation first) | First read |
|---|---|---|
| `stmtKelsey` | call / text / wells | E4 Wells, Tue Jan 26 ("the quorum recognizes a guest"); E5 |
| `stmtAfter` | all / source / second | E4 call; on `second` the desk refers once to "a front desk" |
| `deskAskedName`, `nameGiven` | true; once / twice | E4 ("You thanked every door," said to Kelsey's face or not: E4's ruling) |
| `tell1` | true | S3 finale ledger; never read in dialogue |
| `stoppedOthers` | true | E4 Tue Jan 26, the exclusive ask |
| `stopTold` | said / held | E4: on `said` Kelsey finishes "the rest of that sentence"; on `held` he starts it |
| `kRules` | okay / liked / asked | E4, E6 (early February); her "I'll tell you" is paid in E6 |
| `kAskedTwice` | dontknow / room / historian | wherever the teaching tell lands (she does not ask a third time) |
| `kToldDani`, `daniTellHow` | true; plain / might | E4 Tue Jan 26 desk shift; E5 |
| `daniNeedsMinute`, `herMinute` | true; kept / spoke | E4 (she is inside the minute Tuesday; Thu Jan 28 the binder); E5 she comes to find him |
| `dockWhy` | rub / kinder / front | E5, quoted back |
| `frontDoor` | true | every Briscoe entrance from here on; `backWay` is closed and does not increment again |
| `kToldHannah`, `hannahTold`, `hannahNumbers` | true; plain / weird; mondays | E4 Mon Jan 25 (the first Monday-only number) |
| `immyLast`, `immySaid` | phoned / went; … | E4 Mon Jan 25 seminar: the Caulaincourt is due; on `went` the transfer is inside the back cover with her pencil on it |
| `digServer` | asked / flyer | E4 Wed Jan 27 match; Ruth Ann's standing on the team |
| `slyDog`, `slyReply` | true; laugh / notcover / three | E4 Facebook ("you sly dog" on a wall); E5 Reid |
| `noraWhoK`, `kSuperText` | … | E4 Sunday call (Ellen: "A Kelsey?"); Super Bowl plans, Feb 7 |
| `wellsMoved` | true | none (housekeeping) |
| `isaiahDiscuss`, `digVote`, `jerseyNum`, `ruthShoes`, `toothBox`, `numWed`, `teamReport`, `firstServe`, `kMorning`, `haitiBoard` | colour | callbacks at writers' discretion; `jerseyNum` is on a shirt all season |

**Collision check:** every name above was grepped against `save_after_*.md`, `SERIES_CANON.md`, all shipped `game/episodes/*.js` and every earlier beat sheet. None exists as a set flag. `kRules` and `stoppedOthers` appear only in `s3e02_beats.md` as names reserved for this episode. **Deliberately incremented counters:** `immyS3` (GO only), `backWay` (+1, or +2 on GO), `calls.count` (+6), `kelsey.ledger` (+1), `wes.asks`.

### 5.2 Stat line out (canon expectation: DON'T GO, asked Ruth Ann, call)

kelsey bond **8** / trust **6** (7 on said) / ledger **1** / family 0 · caroline bond 15 / tension **17** / trust **16** / jealous **10** · calls.count **14** · backWay **4**, closed · dani trust 16 / bond 11 / anger **4** · hannah bond 14-15 / line **14** · ruthann **10** · lincoln 15 · immyS3 1 · reid.radar 7 · whitney.interest 8 · wes.want 8 / belief 3 / temper 2.

### 5.3 Who knows what, as of Sun Jan 24, midnight

| Person | Knows | Does not know |
|---|---|---|
| Kelsey | There was "somebody" before; a form in his coat; (on `said`) that he is seeing no one else | Dani's name, Immy, the desk, the calls, the numbers to Hannah, Jan 8 |
| Caroline | A score, two walks, "seeing someone," the name, Franklin, the scarf; that a front desk heard first (only on `stmtAfter:'second'`) | How far; the rules; Immy; that he stopped others |
| Dani | The cup girl; since Friday; that he was at hers Wednesday | The name; the house; the Statement; anything of Caroline since December |
| Hannah | Seeing somebody since Friday; "thanks doors"; the order of tellings (Dani, "Illinois," her); the Carmel rule is off | Kelsey's name; Immy; the Statement's wording |
| Immy | There is someone, new, with rules (GO) / there is someone (DON'T) | Name, house; Caroline |
| Reid | "A new one"; believes Wells is cover; believes it is his third | Everything true |
| Ruth Ann | The captain by sight and name; the shirt colour; that the telephone on the east stair ran long Thursday (her stroke has a dot) | What was said |
| Lincoln | Everything he was in the room for, and has asked nothing | — |
| Teddy, Nora | The word "Kelsey" (Nora more on `franklin`) | — |
| Ellen, Jim | Nothing yet | — |
| Whitney | That a pledge traded a tray | (sealed) |

### 5.4 Dated promises

- **Mon Jan 25:** the first Monday-only number to Hannah; Lowell's seminar on its proper day, and the Caulaincourt, due; the consultant's date carried from E2's table.
- **Tue Jan 26:** Kelsey, "the rest of that sentence" / "ask me Tuesday"; Dani's desk shift, inside the minute; Wells SESSION 3, back on Tuesday.
- **Wed Jan 27:** second match.
- **Thu Jan 28:** the floor exchange and the binder (bible E4).
- **Fri Jan 29:** Lindsay (bible E4). **Sun Jan 31:** the $6,410 line (bible). **Sun Feb 7:** the Super Bowl, Miami; where he watches it is a choice E5/E6 owns.
- Open-ended: "I'll come find you." (Dani; E5.) "You'll know because I'll tell you." (Kelsey; E6.) "Bring the book back when you know." / "For when you finish." (Immy.) "The desk prefers second to never. It will not prefer third." (only on `second`.)

### 5.5 Open items for the room

1. **Where the teaching tell lands.** DECISIONS: this season, room picks. Bible has Kelsey's accidental "You'd be a good teacher" at the Feb 28 table. Recommendation: he tells her himself before that (E6 or E8, Franklin), so that her line at the table is a callback and not the discovery. Not decided here.
2. **"You thanked every door."** Whether Caroline ever says it to Kelsey. E4's sheet rules.
3. **The numbers.** Hannah has told him to tell Kelsey about them "before it's weird." E4 or E5 owes that beat.
4. **Reid's wrong picture.** It is stable and convenient and Wes did not build it. Per the CHEATING RULE he may not start using it. E5 should test that.
5. **Co-rec as fact.** If a later sheet wants standings or a playoff, somebody verifies the 2010 intramural calendar first.

---

## 6. WORD TARGETS (about 30.9k written; 27.9-28.9k on any one road)

| Scene | Words | Tier |
|---|---|---|
| cold_open | 1,000 | |
| seminar_makeup | 1,000 | |
| teter_clipboard | 1,500 | TIER-1 |
| read_steps | 900 (one of two variants read) | |
| dani_tuesday2 | 1,300 | TIER-1 |
| tuesday_stair | 700 | TIER-1 |
| collins_last (GO) | 1,900 | |
| immy_call (DON'T) | 900 | |
| wednesday_early | 800 | TIER-1 |
| wildermuth_first | 2,400 | TIER-1 |
| teter_third | 2,600 | TIER-1 |
| dawn_decision | 800 | TIER-1 |
| dock_minute | **2,800** (bible) | TIER-1 |
| front_door | 800 | |
| wells_two | 1,500 (+ about 300 of variant text) | TIER-1 |
| statement_call | **2,200** (bible) (+ about 600 of variant text) | TIER-1 |
| cut_stairlight | 300 | TIER-1 |
| sly_dog | 1,000 | |
| cut_tray | 250 | |
| floor_telethon | 1,000 | |
| name_call | 1,000 | TIER-1 |
| forest_lobby | **1,600** (bible) | TIER-1 |
| bunker_jets | 1,700 | |
| sunday_staircase | 700 | TIER-1 |
| tag_slip | 250 | |
| **Total written** | **about 30,900** (bible §10: 30-31k) | |

---

## 7. ERA AND PHONE NOTES

- January 2010. Wes: iPhone 3GS, no group threads, no read receipts, no emoji keyboard. Kelsey, Hannah, Sully, Nora, Dani, Lincoln: flip phones, T9, 160 characters; Kelsey shouts in capitals and never punctuates the end. Caroline and Reid: BlackBerry; the desk's texts are fully punctuated.
- Teddy has no phone; he uses the kitchen landline with the cord.
- Thread names: **CORRECTIONS DESK**, **KELSEY (SCOREBOARD)** (her own entry; unchanged), **hannah**, **sully**, **immy**, **nora**. Reid's number is still unsaved.
- Facebook is `fb2009`: nothing is posted this episode. No relationship status, no wall post, no photograph of the team (PRIVACY rule; the "sly dog" wall post is E4's).
- Nobody "streams" anything. The game is on a television; the telethon is on every network at once; the song in Kelsey's room comes from Bree's computer speakers.
- The stair light in Read is on a motion timer; the dock door at Briscoe has a camera Dani mentions and nobody sees footage from.
- Intramural details stay generic: a late court, sky-blue shirts, self-called lines. The building is Wildermuth.

## 8. NEEDLE-DROPS (all released by the scene date; title at most once, no lyric quoted)

| Scene | Date | Track | Status |
|---|---|---|---|
| wildermuth_first | Jan 20, 2010 | "Whatcha Say" (2009 single) | on a gym speaker, warm-ups |
| teter_third | Jan 20, 2010 | "Telephone" (album track, Nov 2009; not yet a single) | Bree's speakers, low; plays as his phone lights |
| bunker_jets | Jan 24, 2010 | the 2009 New York anthem | **never titled on the page**; banned, then played once |
| floor_telethon | Jan 22, 2010 | none named | the telethon's songs are not identified |

## 9. VERIFIED CALENDAR

| Date | Fact | Use |
|---|---|---|
| Tue Jan 19, 2010 | A Tuesday. Massachusetts special election: a Republican won the late senator's seat | Tack, one line, Sunday |
| Wed Jan 20 | A Wednesday | court, door |
| Thu Jan 21 | IU 67, Penn State 61, away, 7 PM ET | lounge television, no names |
| Fri Jan 22 | Haiti telethon, 8-10 PM ET, all major networks; a late-night host's final show the same night | `floor_telethon` |
| Sun Jan 24 | AFC Championship, Indianapolis, 3:00 PM ET: Colts 30, Jets 17; Jets led 17-13 at the half; the Super Bowl is in Miami, Feb 7 | `bunker_jets` |
| Sun Jan 24 | Iowa 58, IU 43, Assembly Hall, 6:00 PM ET | `bunker_jets`, sound off |
| Mon Jan 18 | MLK Day, no classes (hence the make-up seminar) | ruling 3 |

**Not verified, not used:** weather on any day; the intramural calendar; any Kappa Rho, Zeta or A-D-Tau event (all invented houses and events†). Wildermuth as a building with ten courts is real and was so named in 2010.

† = invention of this sheet or of the series: the make-up session, the Tuesday song practice, the witnessed study-hours card, Shayna, Mr. Pike, NOTORIOUS D.I.G., Trevor's sign, the Zeta–Kappa Rho pledge dinner.

## 10. PLANTS [SEALED — never player-facing as such]

- **Plant #2, recurrence (`cut_tray`).** She will not go upstairs at Zeta. Fri Jan 22: she trades the gallery tray for the kitchen. Whitney: *1/22. Traded up for down.* Surface: dislikes serving seniors. No sealed noun on the page. Budget: one plant this episode, as allotted.
- **Not numbered:** Ruth Ann's dot after the eleventh stroke. It is the tell's receipt. It is not explained in S3.
- **Not numbered:** the pink slip leaves the drawer. E5 owns what is under the red.
- Ray's "thing this morning" is unexplained on purpose (bible §6; later).

## 11. AUDIT CHECKLIST

- [ ] Title "Statement"; end card *Next: "In the Room."*; `previously` nine lines, each quote checked against `s3e02.js`.
- [ ] STANDING RULE: nothing assumes a non-canon E2 road except inside a marked `if`. The `minuteWhy:'held'` variant of the reply simply omits one sentence.
- [ ] Both forks fully written; the canon-expectation road is marked and neither is hinted in option text.
- [ ] 14 majors, 12 minors, 3 displayed-locked options, 5 phone choices. Ids `e3c1`…`e3c14`, `e3m1`…`e3m12`; none collides with S1E03 or S2E03 slugs (checked: all slugs are new).
- [ ] Every `fx` clamps. `kelsey.bond` never above 8; `caroline.*` never above 18; `ruthann.bond` never above 13; `dani.anger` set before it is added to.
- [ ] `calls.count` reaches exactly 14 on every road; Immy's call is not counted.
- [ ] `backWay` is 4 (DON'T) or 5 (GO) at the dock and Dani's count matches; it never increments after `frontDoor`.
- [ ] Wes/Caroline at the S3 ceiling: no kiss, no confession, no touch, no first names on the telephone beyond "Whitlock"/"Kincaid", a yard apart at Wells, three in the room.
- [ ] The Statement is verbatim wherever it appears (call, text, Wells). "Received." is one word.
- [ ] The stair-light cutaway is exterior: no face, no thought, no name.
- [ ] Kelsey: "bud" and "rookie" only; her rules include the two verbatim sentences; hands only; both adults; no medicinal framing anywhere; funny.
- [ ] Immy's night (GO) is explicit, mutual, never medicinal, and she ends it herself.
- [ ] Dani: no Jan 8 quotation or paraphrase; no "sorry"; the three verbatim lines; she does not learn the name.
- [ ] Hannah: the DECISIONS line verbatim; never six; nothing flirtatious.
- [ ] CHEATING RULE: at no point does Wes conceal Kelsey from anyone who asks or is owed; Reid's misreading is Reid's.
- [ ] PRIVACY: surnames in public between houses; nothing on Facebook.
- [ ] §4.4: his interior is sincere and the narration never corrects or winks; `pastIt` untouched.
- [ ] Facts: 30-17 (17-13 half), 67-61 away, 58-43 home loss, telethon Friday eight to ten; no athlete, coach, performer or candidate named.
- [ ] No weather. No league facts. No sealed noun.
- [ ] Sully's numbers twenty-two to twenty-seven, spelled out, lower-case, with a period.
- [ ] Trevor's sign is spelled DOR.
- [ ] No em-dash pile-ups in dialogue for the desk; she speaks in full stops.

## 12. HAND-OFF

Five groups. **Fable (two groups only):** (A) every Wes/Caroline scene: `tuesday_stair`, `wednesday_early`, `wells_two`, `statement_call`, `cut_stairlight`, `name_call`, `sunday_staircase`, with `cut_tray` attached as her cutaway; (B) the Kelsey scenes: `teter_clipboard`, `wildermuth_first`, `teter_third`, `dawn_decision`. Group A runs over the usual five because the allocation rule puts every call, desk text and cutaway of her in one hand; that is the right trade. **Opus:** (C) Dani: `dani_tuesday2`, `dock_minute`, `tag_slip` (TIER-1); (D) Hannah, Immy, Reid and the seminar: `seminar_makeup`, `collins_last`, `immy_call`, `forest_lobby` (TIER-1 for the lobby), `sly_dog`; (E) the floor and the house: `cold_open`, `read_steps`, `front_door`, `floor_telethon`, `bunker_jets`.

Seams to mind: the forehead line (E writes the flash, B the full scene: verbatim both times); Ruth Ann across E (`read_steps`), B (gym) and A (the dot): one voice, no contractions, and she is never unkind; the Statement text is fixed in three scenes (A only); Lincoln's two looks (A at Wells, E in the lounge); Kristen's line (C does not write it; E does, twice-meant); Dani's Band-Aid box (C sets it Tuesday, C pays it Thursday and Sunday).

*End of S3E03 beats. Sealed.*
