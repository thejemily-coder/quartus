# S3E05 "Worth It" — BEAT SHEET [SEALED]

**Bible E5. Mon Feb 1 – Sat Feb 6, 2010 (the Saturday is the weekend tail), with a tag dated Fri Feb 5.** Written on the PLAYER'S CANON PATH only (save_after_s3e04.md). No scene hedges for a choice the player did not make in E1-E4. Choices made inside this episode are written on every road, in full, with the canon expectation marked.

**Public title check.** The S3E04 end card reads `END OF EPISODE FOUR. Next: “Worth It.”` and `season3_shape_PUBLIC.md` row 5 reads "Worth It". **The title agrees.** Two things in the public shape no longer agree with this sheet and are reported, not fixed here: (a) its place list says "Teter in the snow" (the night is now in Brown County, per DECISIONS); (b) its dates say "Feb 1-5" and E6 "Feb 6-10" (E5 now takes Sat Feb 6; E6 opens Sun Feb 7). Its one-liner ("Somebody comes to find him at 5:15 in the morning. Somebody turns nineteen. It snows.") is still true to the letter and is kept.

## Rulings made on this sheet

1. **The week runs six days.** Mon Feb 1 through Sat Feb 6. The first time is Friday night; the morning, the drive back and the Saturday-night call belong to this episode, because DECISIONS wants the first-time call exchange and the same-episode `cameBack`.
2. **Kelsey tells him on Monday.** "So. I'm sure." She said he would know because she would tell him; she tells him four days ahead, with a place and a day. Nobody is surprised into anything.
3. **The reservation was moved.** She booked the place about Jan 21 for the Saturday of Valentine's weekend and on Monday telephoned and moved it up eight days. That is how "booked weeks ahead" and "I told myself Valentine's Day" are both true. Why she moved it: Bree told her he **jumped** her car in January and never mentioned it. The word is *jumped*.
4. **The place is fictional.** The Persimmon House†, a three-room bed and breakfast off Van Buren Street in Nashville, Indiana; Mrs. Deckard†, innkeeper, who "takes her ears out at nine." They are the only guests. Winter rate, Kelsey's money, said once and not defended.
5. **The Dani fight is Tuesday at 5:15 AM in a racquetball court at the SRSC.** Door shut. The red slip stays in her coat; it is reserved for the sharper indictment later in the season. She quotes Jan 8 from memory.
6. **`indict` is redefined** as Wes's last word after the quiet ending (took / argued / asked). It sets the pitch of "Hi, Carmel" at the desk that same afternoon and on Feb 9, 16 and 23.
7. **Dani learns of the edit.** She asks if Kelsey knows who she is; he gives her the sentence he gave Kelsey (canon `daniEditHow:'decent'`). "You tell her why?" "No." Dani will not tell Kelsey ("It's yours to say."). `daniKnowsEdit`. Kelsey learns nothing new this episode.
8. **The birthday gift is one fixed object; `bday19` is how it reaches her.** A one-column-inch corrections box cut from the *Indiana Daily Student* of **Fri Feb 3, 1984**†, whose only content is that the correct date is Feb. 3. It touches no vote, no proxy, no Meredith, no fall of 1984. It is distinct from the March 9 gift.
9. **Caroline cutaways are held to two** (`cut_nineteen`, `cut_rover`), exterior, under 300 words each, no tell. Plant #11 (the post office in the sleet) is therefore **heard through the telephone** on call #26 and seen in Ruth Ann's column; it is not a third cutaway.
10. **`callsKnown` is Thursday 12:20 AM at Teter,** with the DECISIONS wording said before Kelsey sees the screen. The word "nightly" is never said; `callsNightly:true` is recorded and unsaid.
11. **The calls.** #22 Mon night (one sentence of narration), #23 Wed 12:01 AM (scene; entered as Tuesday's), #24 Thu 12:20 AM (scene), #25 Thu after the game (one sentence), #26 Fri 1:10 PM (scene, early), #27 Sat 11:50 PM (scene). **calls.count 21 → 27**, a deliberate increment of an existing counter.
12. **Hannah is one text.** The arena sighting in the bible is cut (DECISIONS: not this episode).
13. **Wes never uses Kelsey to manage Reid.** The option is displayed locked.
14. **A ledger erratum.** SERIES_CANON §Hannah dates the `numMon` text to Mon Feb 1; the shipped page sent it Mon Jan 25. This sheet sends a *new* number on Feb 1 (`numFeb1`). `hannah.count` is not touched here; the E6 showrunner should confirm what that counter counts before moving it.
15. **Purdue was No. 8,** not No. 7 as the bible has it. No player is named on the page.
16. **No weather amounts or clock times for the storm.** Rain and sleet by day, snow after dark, wind overnight, drifts in the morning. Nothing more specific is verified.

---

## §0 HEADER

```js
CC.registerEpisode({
  id: 's3e05', season: 3, number: 5,
  title: 'Worth It',
  subtitle: 'February 1 – 6, 2010',
  airDate: '2010-02-01',
  era: { phone: 'iphone3gs', social: 'fb2009',
         phones: { caroline:'blackberry', reid:'blackberry', dani:'razr', hannah:'razr', sully:'razr',
                   kelsey:'razr', nora:'razr', teddy:'razr', lincoln:'razr', lindsay:'razr' } },
  previously: [
    'Wes said three plain sentences to a room in Columbus. The room has not answered.',
    'Kelsey Arnett stopped being “a third party.” It is on Facebook. Hannah liked it inside a minute.',
    'He told Kelsey about Hannah, and the Monday numbers, and Dani. Of Dani: “It didn’t work out, and she’s been more than decent about it since.”',
    'Dani gave Kelsey a peppermint out of her own drawer. “Arnett. Two T’s. Okay.”',
    'Caroline, on the stairs at Read: “The desk likes her. The desk finds it would have been more convenient not to.”',
    'Cole Brennan said it twice. Owen has Wednesday at Franklin Hall. Cole has Thursday.',
    'Twenty-one calls. Kelsey does not know there is a count.',
    'Kelsey: “You’ll know because I’ll tell you.”'
  ],
  castIntro: ['wes','kelsey','caroline','dani','reid','sully','isaiah','colin','tack','owen','cole','julie','lincoln','ruthann','immy','bree'],
  start: 'cold_open'
});
```

### §0.1 Meter caps and stat envelope (the engine does not clamp; every fx below carries its clamp)

| Meter | In | Movement this episode | Out | Cap / stop |
|---|---|---|---|---|
| kelsey.bond | 12 | +1 `teter_sure`; +3 `persimmon_night` | **16** | 30; S3E5 stop 16 |
| kelsey.trust | 11 | +1 `teter_calls` (fixed); +1 on `callsHow:'lot'`; +1 on `daniFightTold:'told'` | **12-13** | stop 13 |
| kelsey.ledger | 3 | +2 `teter_calls` | **5** | 20 |
| kelsey.family | 2 | none | 2 | 20 |
| caroline.bond | 16 | +1 `midnight_nineteen` | **17** | 30; S3 stop 18 |
| caroline.trust | 16 | +1 `saturday_filed` | **17** | stop 18 |
| caroline.tension | 17 | none | 17 | stop 18 |
| caroline.jealous | 10 | +1 `saturday_filed` | **11** | 20 |
| calls.count | 21 | +6 | **27** | counter |
| dani.anger | 7 | −2 `court_four` (all roads) | **5** | floor 0 |
| dani.trust | 16 | +1 on `indict` took / asked | **16-17** | 20 |
| dani.bond | 11 | none | 11 | 20 |
| case.owen | 12 | +2 `franklin_owen`; +1 `franklin_cole` | **15** | 20 |
| owen.trust | 8 | +1 `franklin_owen` | **9** | 20 |
| cole.thaw | 8 | +1 `franklin_cole` | **9** | stop 9 |
| wes.want | 9 | +1 `house_box` (fixed) | **10** | ±12; at most +2 this ep |
| wes.belief | 3 | **none; nothing about Kelsey moves it** | 3 | window 1-3 |
| wes.temper | 2 | none; no award, no blow, though he is angry in `court_four` | 2 | — |
| ruthann | 11 | +1 `wildermuth_third` | **12** | stop 13 |
| colin | 11 | +1 `house_box` | **12** | 20 |
| reid.radar | 7 | none on any road | 7 | 20 |
| hannah.line / bond | 14 / 14 | none | 14 / 14 | 20 |
| julie.trust, tack, isaiah, lincoln, sully, lambda.standing, lot.odds, exposure, strickland.grudge, whitney.interest, otr.played, wes.asks | 2, 14, 11, 15, 15, 9, 7, 13, 13, 8, 6, 24 | none scripted | same | — |
| hidden: `pastIt` | 0 | +1 `persimmon_night` | 1 | counter |
| hidden: `cameBack` | 0 | +1 `saturday_filed` | 1 | counter |

---

## §1 HOW THE SAVE BENDS THE BIBLE

- **`daniEditHow:'decent'`** is the sentence Dani gets handed in the court, word for word, and it is the sentence she hates most: *more than decent about it.* (Rule 7.)
- **`numbersTold:'now'`**: nothing is owed. Kelsey knows Monday is Hannah's number day and says so, lightly, in `teter_sure` ("Did you send your number?").
- **`kWord:'captain'`**: Kelsey picks. She picked the day, the place and who drives. The episode pays that word.
- **`numMon:'0'`**: Hannah's last word was "good luck with your monday." The Feb 1 number is new.
- **`coleAskWhere:'gym'`, `coleSaid:'twice'`**: Cole's Thursday is one word, "Twice.", and a crossing of a street.
- **`morrowBack:'renewed'`**: the Morrow rides to FEB 22; Immy does not ask for it.
- **`lindsayTrim:'yes'`**: the hair is uneven over the left ear all week. Kelsey has an opinion about it on Friday.
- **`statusBy:'wes'`, `kStopWho:'named'`**: Reid has seen the status; Kelsey knows Immy's name.
- **`deskLikes:'noted'`**: he answered "Noted." to the desk liking her. The Saturday call is the next time the desk has to say anything about Kelsey at all.
- **`bankOpener:'roof'`, `last212:'own'`, `binderStood:'beside'`, `lincScore:'read'`, `studyCard:'wk'`**: carried as texture only (the W.K. card is where the BOOK road hides the inch).

## §2 BRANCH MAP

```
cold_open ─ house_box ★bday19 ─ reid_walk ─┬─ [print] ids_counter ─┐
                                           └─ [book|call] ─────────┴─ seminar_feb ─ teter_sure
 ─ court_four ★indict ─ dani_tuesday (3 pitches) ─ wells_four ([book]: the slip) ─ midnight_nineteen ([call]: he reads it)
 ─ cut_nineteen (3 variants) ─ franklin_owen ─ wildermuth_third ─ cut_rover ─ teter_calls
 ─ franklin_cole ─ purdue_hall ─ friday_road ─ persimmon_night ─ persimmon_morning ─ saturday_filed ─ tag_columbus
```

Two forks, both rejoining: **`bday19`** (one extra scene on PRINT; variant blocks in three later scenes) and **`indict`** (variant blocks in `dani_tuesday`; a line in `friday_road`). No road changes the scene order.

## §3 CHOICE INDEX

Ids were checked against `game/episodes/s1e05.js` and `s2e05.js` (which already hold `e5c1_envelope`, `e5c1_lineup`, `e5c2_bench`, `e5c2_owen`, `e5c2_table`, `e5c3_hour`, `e5c3_list`, `e5c4_close`, `e5c4_colin`, `e5c5_statement`, `e5c5_stay`, `e5c6_isaiah`, `e5c6_nothing`, `e5c7_call`, `e5c7_pushback`, `e5c8_line`, `e5c8_statement`, `e5c9_record`, `e5c9_reyes`, `e5c10_camry`, `e5c11_nora`, and minors `e5m1_statement`, `e5m1_sunday`, `e5m2_day`, `e5m2_desk`, `e5m3_desk`, `e5m3_tag`, `e5m4_hypo`, `e5m4_stairs`, `e5m5_immy`, `e5m5_want`, `e5m6_camera`, `e5m6_owen`, `e5m7_after`, `e5m7_tanner`, `e5m8_ellen`, `e5m8_nobel`, `e5m9_asleep`). None below repeats.

### Majors (13)

| # | id | Scene | Options (★ fork · 🔒 displayed locked · **bold** = canon expectation) | Sets |
|---|---|---|---|---|
| c1 | `e5c1_inch` ★ | house_box | **PRINT it** / put it in the BOOK / read it on the CALL | `bday19:'print'|'book'|'call'` |
| c2 | `e5c2_jordan` | reid_walk | **"Thanks, Reid."** / "The study group's a study group." / 🔒 "Yeah. It makes things simpler." (hint: *He does not use her for that.*) | `reidCongrats:'thanks'|'group'` |
| c3 | `e5c3_sure` | teter_sure | **"Okay. Friday."** / "I'm sure too." / say nothing and take her hand | `kSure:'friday'|'too'|'hand'` |
| c4 | `e5c4_crux` | court_four | **"I said you were right. I'm not taking it back."** / "It doesn't matter what's true if nothing is ever going to happen." / "What was I supposed to do, Dani. Sit there?" / 🔒 "I'm not in love with her." (hint: *He told her she was right. He does not take it back to win a morning.*) | `daniCrux:'stands'|'nothing'|'sit'` |
| c5 | `e5c5_lastword` ★ | court_four | **take it** ("Okay.") / argue it once more ("You're wrong about Kelsey.") / ask ("What would better look like?") | `indict:'took'|'argued'|'asked'`, `daniIndicted:true` |
| c6 | `e5c6_entered` | midnight_nineteen | **"Entered."** / "Happy birthday, Caroline." / "Happy birthday, Whitlock." | `bdayName:'entered'|'caroline'|'whitlock'` |
| c7 | `e5c7_typed` | franklin_owen | **"Who was in the room?"** / "You don't have to go back there." / say nothing; sit down on the step | `owenSteps:'room'|'back'|'sat'` |
| c8 | `e5c8_ring` | teter_calls | **take it in the hall** / take it here | `callsWhere:'hall'|'room'` |
| c9 | `e5c9_often` | teter_calls | **"She calls a lot. It's usually about that long."** / "Told you. Short." | `callsHow:'lot'|'short'` |
| c10 | `e5c10_court` | friday_road | **tell her Dani yelled at him** / keep Tuesday to himself | `daniFightTold:'told'|'kept'` |
| c11 | `e5c11_mister` | persimmon_night | **"I'm trying to be."** / "I am." / "Scoreboard." | `kRight:'trying'|'am'|'scoreboard'` |
| c12 | `e5c12_book` | persimmon_morning | **both names and the date** / "It snowed." / leave the guest book to her | `guestBook:'names'|'snowed'|'hers'` |
| c13 | `e5c13_good_night` | saturday_filed | **"He did."** / "The correspondent did." / the pause, then "Yes." | `firstFiled:'did'|'corr'|'yes'` |
| c14 | `e5c14_told` (post-air patch) | midnight_nineteen | **tell her about court four** / "I lifted. I went to class." (keep it) | `courtToldCaroline:'told'|'kept'`; told: `caroline.bond +1` (clamp 30; stop 18) → 18 |

### Minors, inline and phone (11)

| # | id | Scene | Options | Sets |
|---|---|---|---|---|
| m1 | `e5m1_number` P | cold_open | "19" / "1" / "0 again" (never six; six is not offered) | `numFeb1:'19'|'1'|'0'` |
| m2 | `e5m2_mailbox` | house_box | ask Colin what he is waiting for / say "It's the first" and leave it | `colinFirst:'asked'|'left'` |
| m3 | `e5m3_february` | seminar_feb | "Yes, sir." / "It is February." back to him | `lowellFeb:'sir'|'echo'` |
| m4 | `e5m4_eating` P | teter_sure | reply to Pam through Kelsey's phone: "Tell her yes." / "Tell her mostly." | `eatReply:'yes'|'mostly'` |
| m5 | `e5m5_voice` | court_four | drop the level voice when told to / keep it | `daniVoice:'dropped'|'kept'` |
| m6 | `e5m6_carmel` | dani_tuesday | "Hi, Dani." / sign the sheet and say nothing | `tuesdayDesk:'hi'|'signed'` |
| m7 | `e5m7_protocol` | wells_four | answer Lincoln: "The chapter observes it at dinner." / "Ask the pledge." | `bdayProtocol:'dinner'|'pledge'` |
| m8 | `e5m8_twice` | franklin_cole | "Twice." back / a nod | `coleTwice:'said'|'nod'` |
| m9 | `e5m9_gary` | purdue_hall | yell "Gary" with her / ask who Gary is | `refGary:'yelled'|'asked'` |
| m10 | `e5m10_range` P | friday_road | "The source will be on a road tonight." / "I won't be reachable tonight." | `fridayFiled:'road'|'plain'` |
| m11 | `e5m11_snow` P | persimmon_morning | send the snow photo to the floor thread / keep it | `snowPhoto:'sent'|'kept'` |

**Budget check.** 14 majors with the post-air c14 (budget 12-14). 11 minors (budget 9-12). Two forks (minimum one). Two locked displays. Every option on every choice is written; none is a dead button.

---

## §4 SCENE BY SCENE

### `cold_open` — "Thirty-Five"
Briscoe 2 North, then the SRSC · Mon Feb 1, 5:05-6:10 AM · Wes, Sully, Isaiah · 900 words

- Sully's number through the wall before the alarm: **"Thirty-five."** He does not say of what; nobody has asked since January.
- `e5m1_number` P, 5:20 AM, to **hannah**. *"19"* (her: *"19. somebody's nineteen. not asking. monday."*) / *"1"* (her: *"one. finally an honest number. monday."*) / *"0 again"* (her: *"you can't send the same zero twice. that's a streak. monday."*). No second text from either. Narration does not explain the number. On *"19"* the narration does not connect it to anything either; the player may.
- SRSC at 5:30, Isaiah on the next rack. Ordinary lifting talk; Isaiah mentions he will be here tomorrow too. **No Dani.** The scene exists so that Tuesday's 5:15 is a repeat of a place the player has already stood in.
- Wes's left ear: Isaiah, looking at the haircut: "Who did that to you." "A friend." "Keep the friend. Lose the scissors."
- Out on the walk back: the sky is the color of the sidewalk. February.
- `log`: "Mon Feb 1. A number sent. Thirty-five."
- **Audit hooks:** no weather claim beyond cold and gray; the number is never six; Dani does not appear on a Monday.

### `house_box` — "February 3" ★
Lambda Nu, the basement library · Mon Feb 1, 11:40 AM · Wes, Colin, Tack · 1,500 words

- Wes is still in abeyance and still does house hours. Tack has him moving the library's bottom shelf so a plumber can reach a valve: banker's boxes of loose newspapers nobody has opened, labeled in marker **IDS 83-85 / DO NOT TOSS (R.H.)**.
- He reads while he moves. Volleyball scores, a bookstore ad, a front page about a blizzard nobody remembers. Then page two of **Friday, February 3, 1984**, bottom of the left column, one inch tall, boxed:

  > **CORRECTION**
  > Because of an editing error, a date in Wednesday's campus calendar was incorrect. The correct date is Feb. 3. The IDS regrets the error.

- He reads it four times. Interior, sincere, short (§4.4): it is the only thing in the box that is about a date and nothing else; it is from the year her mother was in that house; and it is a correction. He does not think the word *gift* until he is asking Tack for scissors.
- Tack: "It's house property." Beat. "It's also been under a pipe since Reagan. Cut it straight." Wes cuts it straight. `wes.want +1 (clamp 12; this-episode ceiling +2)` → 10. Fixed, on every road.
- `e5m2_mailbox`: on the way up, **Colin** is standing at the front-hall mailbox at 11:55, which he has no reason to do. *Ask* → "It's the first. Things come on the first." He means Columbus; he is the one who signed for the hearing notice. "Nothing. Go to class." / *Leave it* → "It's the first." "It is." Either way `colin +1 (clamp 20)` → 12. Nothing has come.
- **`e5c1_inch` ★ — how the inch gets to her.** He stands in the front hall with it flat inside his copy of the Morrow book. Three things he can do, each in his own head for one paragraph, then he picks:
  - **PRINT [canon expectation].** He keeps the 1984 inch. He buys a classified in Wednesday's paper that says the same thing in her register and tells her where the real one is. Untraceable: cash, no name, and a thing anybody on campus can read and nobody can read. → `ids_counter`.
  - **BOOK.** He puts the inch itself where only she opens: behind the W.K. witness card in her pledge handbook, at page nineteen, tomorrow night at Wells, under Lincoln's nose. One object, no words. → pays in `wells_four`.
  - **CALL.** Nothing changes hands. He reads it to her at midnight and holds it for her. The no-association rule is a rule about being seen; an object is a thing that can be seen. → pays in `midnight_nineteen`.
- `log`: "Mon Feb 1. One column inch, Feb. 3, 1984. Cut straight."
- **Audit hooks:** the correction names no event, no person, no chapter; 1984 is the only link to her mother and it is not stated by the narration; Wes does not know page nineteen's secret and does not think of it; the box label's initials are not explained.

### `reid_walk` — "Good For You"
Jordan Avenue, between Zeta and Lambda Nu · Mon Feb 1, 12:20 PM · Wes, Reid · 900 words

- Reid crosses the street to him. He does not have to; he does. Coat open, no hat, the BlackBerry going into a pocket as he comes. Warm, and it is real warmth; play it straight.
- "Kincaid. I saw. Arnett, right? Volleyball?" "Intramural." "Still counts. Good for you, man. I mean it." He means it. He has decided what the picture is and he likes the picture, and the narration lets him.
- He volunteers the week: he is taking Caroline to dinner Wednesday for her birthday; he had to ask her roommate what day it was. "Don't tell her that." He laughs at himself. The 1984 inch is in the book under Wes's arm the whole time. Narration registers the book once and does not wink.
- **`e5c2_jordan`:**
  - **"Thanks, Reid."** Reid claps the shoulder. "Bring her by the house sometime. Not this month. You know." (Abeyance. He says it kindly.)
  - **"The study group's a study group."** Said because something in "good for you" asked for it. Reid, puzzled, easy: "I know it is. She says you're the only one who does the reading." He is not suspicious; he is slightly embarrassed for Wes. `reid.radar` holds.
  - 🔒 **"Yeah. It makes things simpler."** Displayed, locked. Hint: *He does not use her for that.*
- Reid, leaving, over his shoulder: "Wednesday. The third. I had it as the fourth." He recrosses Jordan.
- `reid.radar` holds at 7 on every road. No fx.
- `log`: "Mon Feb 1. Reid crossed the street to say it."
- **Audit hooks:** Wes offers nothing about Kelsey that Reid did not ask; Reid is never a fool on the page, only wrong; he calls her "Caroline," never "Care"; no line lets the player feel Wes scored.

### `ids_counter` — "Twelve Words" [PRINT road only]
Ernie Pyle Hall, the classified counter · Mon Feb 1, 1:15 PM · Wes, a counter clerk† · 600 words

- A student clerk, a carbon form, a cup of pens. Cash. "Name for the receipt?" "No." "It's a form." "Then W. K." (the card's initials; hers to recognize, nobody else's).
- The copy, exactly:

  > **CORRECTION:** A birthday reported as Feb. 3 is accurate. The source regrets nothing. See also Feb. 3, 1984, p. 2.

- Clerk, counting words: "This isn't a correction of anything." "No." "Corrections are free if we made the mistake." "You didn't." She charges him by the word. No price is stated on the page. "It'll run Wednesday."
- He leaves with the pink copy of the form. The 1984 inch stays with him. Interior, one line: the real one is on microfilm two floors under the table where they sit; she will know how to look.
- `log`: "Mon Feb 1. Twelve words and a page number, paid in cash."
- **Audit hooks:** no rate, no deadline hour (unverified); the building is Ernie Pyle Hall (verified home of the IDS in 2010); the ad never names a person or a house.

### `seminar_feb` — "It Is February"
Ballantine Hall, Lowell's seminar · Mon Feb 1, 4:20 PM · Wes, Immy, Lowell, the room · 800 words

- Brief. The Morrow sits on the table with FEB 22 stamped inside it; Immy sees the stamp and says nothing about the book. "The eleventh stands," is all she says, about her own Thursday next week.
- Lowell returns nothing. He stops at Wes's chair on the way out. In January he said he would ask in February. **"It is February, Mr. Kincaid."** `e5m3_february`: *"Yes, sir."* → "Then I have asked." / *"It is February."* → the corner of his mouth; "So we agree on the facts." Either way the paper in Wes's bag is **still folded** and Lowell does not ask to see it. He has asked; he will not ask twice.
- Immy, on the stairs: she has seen the Facebook status. "Is she nice?" "Yes." "Good. I was worried you'd pick someone interesting." Dry, fond, gone.
- `log`: "Mon Feb 1. Lowell asked. Still folded."
- **Audit hooks:** Immy does not mention Caroline; Lowell does not unfold anything; nobody in the seminar uses the word "girlfriend."

### `teter_sure` — "So" — TIER-1
Teter, Kelsey's room, then the stairwell · Mon Feb 1, 9:10 PM · Wes, Kelsey (Bree at the study tables) · 1,800 words

- He comes over to do reading. She is on the floor with flash cards for an ed-psych quiz and she is not looking at them. She lets him get his shoes off first. Then: "Did you send your number?" "At five-twenty." "What'd she say." He tells her. Kelsey laughs at Hannah's line and means it. (Canon `numbersTold:'now'`.)
- `e5m4_eating` P: her phone goes. It is **Pam**, relaying: *"mom says is the boy eating"*. Kelsey holds the phone up to him like a subpoena. *"Tell her yes."* / *"Tell her mostly."* → on *mostly*, a second text inside the minute: *"mom says sunday then"*. (The Arnetts, Sun Feb 7, is already on the calendar.)
- Then she puts the phone face down and sits up on her knees.
  - "So." A breath. "I'm sure."
  - She does not make him ask about what. She goes straight on, fast, because she rehearsed it and the rehearsal is leaving her: "Friday. I booked a place. It's in Brown County, it's a bed and breakfast, it's got a porch, it's cheap because it's February and nobody goes. I'm driving. You don't have to do anything except be in the car at four."
  - Then, slower, looking right at him: "I'm telling you now so it's not a surprise and so neither one of us spends all week wondering. I said you'd know because I'd tell you. I'm telling you."
- **`e5c3_sure`** (none of the three is a question; he does not ask if she is sure, she has just said so):
  - **"Okay. Friday."** She lets out the breath. "Okay. Friday. Good. Great. I'm going to be weird until Friday, bud, just so you know."
  - **"I'm sure too."** She goes pink to the collar. "Well. Good. That's both of us."
  - **(say nothing; take her hand)** She looks at the hand. "That's a yes. I'm entering that as a yes."
  - All: `kelsey.bond +1 (clamp 30; stop 16)` → 13.
- She will not let it get solemn. Rules, counted on her fingers: he is not to buy anything, plan anything, or get a haircut ("you've had one"). She has paid. "It's my Christmas money and it's mine to be dumb with." Said once; he does not argue the money.
- The two of them then actually do forty minutes of reading, badly, on opposite ends of the bed with their feet touching. Her quiz cards. He gets one wrong on purpose and she catches it.
- Stairwell, 10:50. She walks him down. At the door: "Four o'clock. Front circle. If you're late I'm leaving and having a very nice weekend by myself."
- One sentence of narration closes the day: **call #22** came at 11:40, seven minutes, the fourth and fifth chapters; he took it on the step with the penny and did not say the word Friday. `calls.count +1` → 22.
- `log`: "Mon Feb 1. She told me. Friday, four o'clock, the front circle."
- **Audit hooks:** no consent-formula dialogue; she announces, he answers; she does not yet say she moved the reservation or why (Friday); "bud" appears once; nothing about Caroline in the room; the 11:40 call is one sentence and carries no quoted dialogue.

### `court_four` — "Court Four" — TIER-1 ★ — SET PIECE
SRSC, the weight room, then racquetball court four · Tue Feb 2, 5:15-6:05 AM · Wes, Dani (Isaiah at the top) · 3,300 words

**Top (250).** The radio in the weight room is doing Groundhog Day. Isaiah, not turning his head: **"I got film."** Dani is in the doorway in her Briscoe desk fleece and a wet ponytail, 5:15, holding nothing. "Six more weeks, Carmel. You hear? Of me." Then, quieter, because Isaiah is there: "Not in here. I'm going to be loud." She walks. He follows. Isaiah goes back to his set.

**The room.** Court four, the last one on the hall. White walls, a red line, a door with a window the size of a paperback. She shuts it. Everything either of them says comes back off the front wall a quarter-second late. Use that: twice in the scene, a line of his comes back to him and he hears it.

**Movement 1: two things that are not why (500).**
- "First. I'm not mad that you have a girlfriend. Write that down. I am not the ex who's mad you have a girlfriend."
- "Second. I'm not mad that it's her. I met her. She said thank you to me for a peppermint like I'd given her a kidney. She's a doll."
- "So that's two things that aren't it." She waits. He knows what is it. He makes her say it, and the narration knows that he does.
- "It's that she's a sweet girl who thinks she's got all of you, and you are still in love with Caroline Whitlock, and you're letting her walk around not knowing. That's it. That's horrible, Wes. That's a horrible thing to do to somebody."

**Movement 2: he defends, with everything (900).** He is angry and it is real anger; he has been carrying each of these for three weeks and they come out in order, level, getting more formal as he gets angrier, no contractions by the end. Each argument is given its full weight; none is a straw man:
  1. They are friends. They study. There is a table and a third chair and a fourth.
  2. He would never do that to Kelsey. He has not touched Caroline. He has not said one thing to her he could not say in front of anyone.
  3. Caroline has a boyfriend. She is lavaliered to him. She is not available and has never said she wished to be.
  4. And what was he supposed to do: not move on? Sit in Briscoe until May? He likes Kelsey. He likes her more every week. That is not nothing and it is not a trick.
- `e5m5_voice`: Dani, in the middle of point three: **"Don't do the voice."** "What voice." "The deposition voice. I'm not opposing counsel. I'm me." *Drop it* → he sits down on the court floor with his back on the side wall and says point four from there, plainer, and it is worse for her to hear. / *Keep it* → he finishes standing; she lets him; "Okay. You done? That was very good. You should bill me."
- She answers each one and each time comes back to the same place. On one: "I didn't say you were sleeping with her." On two: "I know you haven't. That's not what I said either." On three: "She has a boyfriend. Great. So you'll have a girlfriend. Now it's even. Is that what this is?" (He goes white at that. It is the cruelest thing she says and she half-knows it is not fair. Do not let her take it back.) On four: "Move on. Yes. Please. *Move on.* That's what I'm asking you to do. You haven't. You got a second one."

**Movement 3: Jan 8, from memory (500).**
- She does not reach for her coat. She says it. "You stood in my doorway and you said, *You were right.* You said, *I'm not going to say about what.* You said you didn't know if anything was ever going to happen. You said it wouldn't have been fair to me to find out." Her voice goes, a little, on the next one, and she pushes through it: "You said I was right to protect myself."
- "So I'm right. You told me I was right. And three weeks later there's a girl with two T's in her name who does not get to protect herself, because nobody told her there's anything to protect herself from."
- **`e5c4_crux`.** She says: "You can't deny it. You already didn't."
  - **"I said you were right. I'm not taking it back."** The echo gives it back to him. Dani, very quietly: "Then what are you doing."
  - **"It doesn't matter what's true if nothing is ever going to happen."** "It matters to the girl it's not happening with, Wes."
  - **"What was I supposed to do, Dani. Sit there?"** "No. You were supposed to wait until you could look at her and it'd be all there is to look at."
  - 🔒 **"I'm not in love with her."** Displayed, locked. Hint: *He told her she was right. He does not take it back to win a morning.*
- **Ruling 7 beat.** "Does she even know who I am?" "She knows." "What'd you tell her." He tells her, in the words he used: that they went out in the fall, that it did not work out, and that she had been more than decent about it since. A long second. "*More than decent.*" "You were." "Did you tell her why it didn't work out." "...No." She nods as though something has been confirmed that she would rather it had not. "I'm not going to tell her. I want you to hear me say that. It's yours to say. But I'm at that desk every Tuesday and she's going to keep saying thank you to me." `daniKnowsEdit:true`.

**Movement 4: they run out (450).** It goes around once more, shorter. He says he is doing his best. She says she knows he is, that is what scares her. He says Kelsey is happy. She says, "Today." He says that is not fair. She says no, it is not. Somebody tries the door, sees two people not playing racquetball, and goes away. That breaks it. She sits down against the front wall. He is against the side wall or sits there now. Two people on a court floor at ten to six, breathing.

**Movement 5: the quiet end (450).**
- "I'm not telling you to break up with her." "What are you telling me." "I don't know. I'm not the one who has to know." A while. "You're a better guy than you're being. That's the whole thing. That's all I came to say and it took me forty minutes."
- "And I'm going to stay on your ass about it. Not every day. I've got a life. But I'm not going to stop."
- "We're still friends," he says. It is nearly a question and he does not let it be one. "Yeah, Carmel. Obviously. Who else is going to do this."
- **`e5c5_lastword` ★ — his last word.**
  - **took [canon expectation]:** "Okay." Only that. She looks at him for a moment, surprised that he did not fight for the last word. "Okay." `dani.trust +1 (clamp 20)` → 17.
  - **argued:** "You're wrong about Kelsey. Not the rest. About her. She's not a second one." Dani, getting up: "I hope so. I really do. I'll be at the desk at four." No trust change.
  - **asked:** "What would better look like?" She takes it seriously; she does not have an answer and says so. "I think you'd know it if you were doing it. I think you'd stop having to make the list." `dani.trust +1 (clamp 20)` → 17.
  - All roads: `dani.anger −2 (floor 0)` → 5; `indict` set; `daniIndicted:true`. No `wes.temper` movement. No `wes.belief` movement.
- She leaves first. The door, the window the size of a paperback. He stays one more minute on the floor. Interior, sincere, three sentences at most: he believes every argument he made. He also heard them come back off the wall. He does not yet know which of those two things is the fact.
- `log`: "Tue Feb 2. Court four. She said it took her forty minutes."
- **Audit hooks:** Wes never shouts and never lies; he never says he is not in love with Caroline and never says he is; the slip is not produced; Dani says "Carmel" at the top and the bottom and "Wes" in the middle; she never says "the desk" or anything from the Caroline register (she has never heard it); she does not know about the calls and nothing she says implies she does; the Jan 8 quotes match the shipped s2e08 text; Kelsey's knowledge is unchanged; no one touches anyone.

### `dani_tuesday` — "Hi, Carmel" — TIER-1 (Dani)
Briscoe front desk · Tue Feb 2, 4:06 PM · Wes, Dani · 600 words

- Ten hours later, her shift. He has a package slip. The pitch of two words carries the scene and is set by `indict`:
  - **took:** "Hi, Carmel." Level, and then a degree warmer than last Tuesday, which neither of them remarks on. She slides the package over before he signs. "Next."
  - **argued:** "Hi, Carmel." Level, exactly last Tuesday's. She waits for the signature first. "Next." And then, as he lifts the box, not looking up: "Four to eight. Every week. I'm not hard to find."
  - **asked:** "Hi, Carmel." Then, low, because there is a line behind him: "I thought about it all day. I still don't have it. I'll keep thinking." "Next."
- `e5m6_carmel`: *"Hi, Dani."* / *sign and say nothing*. On *hi* she gets the pen back from him handle first.
- The package is from Carmel, his mother's hand: socks. It is only a package.
- `log`: "Tue Feb 2. Four-oh-six. 'Hi, Carmel.'"
- **Audit hooks:** nothing of the morning is said aloud at the desk beyond the lines above; no peppermint (that was Kelsey's); the pitch chosen here is the pitch for Feb 9, 16 and 23.

### `wells_four` — "The Protocol" — TIER-1
Wells Library, the S4 table · Tue Feb 2, 9:00-10:40 PM · Wes, Caroline, Lincoln, Ruth Ann · 1,500 words

- The table as always: a yard between any two chairs, the fourth chair empty with coats on it. Chapter roll, founding dates, the Greek alphabet backward because Ruth Ann asked for it. Caroline is three hours from nineteen and is being exactly as she always is. The desk register throughout: "The desk would like the Epsilon chapters again."
- She has seen the status for nine days and says nothing about Kelsey. He says nothing about Friday. (Canon `deskLikes:'noted'`.)
- `e5m7_protocol`: **Lincoln**, who has found out the date, puts down his pen. "Procedural question. Is there a protocol for a pledge's birthday. I ask because I have a muffin and I do not want to commit an association." Ruth Ann: "A muffin is not an association. It is a muffin." Wes may answer: *"The chapter observes it at dinner."* (Caroline: "The chapter observes it with a card signed by forty people who spelled it with a K.") / *"Ask the pledge."* (Caroline: "The pledge has no position on muffins.") Lincoln slides the muffin to the middle of the table, equidistant. Nobody eats it for an hour. Then Ruth Ann cuts it into four.
- Ruth Ann speaks without contractions throughout. She watches Wes once when he is looking at his watch at 10:20 and writes one word in her own margin.
- **[BOOK road] The slip (300).** At 10:30 Caroline goes to the reference desk for a volume. Her handbook is open, face down, at the yard line. Lincoln is explaining to Ruth Ann why the muffin was not a bribe. Wes turns the handbook over to "check the page," finds page nineteen, finds the W.K. card standing in the gutter, and puts the inch behind it. Eleven seconds. Lincoln, without looking: "The witness is handling the exhibit." "The witness is checking a date." She comes back, closes the handbook without looking in it, and packs it. Narration: she will open it at midnight because she opens it every midnight.
- **[PRINT and CALL roads]** the same 300 words go to the quiz: she misses nothing; he asks her the chapter founded in February; she gets it and adds the day.
- They leave separately, as the rule requires: Caroline and Ruth Ann by the east doors, Lincoln by the west, Wes four minutes after. Nobody has said happy birthday. It is not her birthday yet.
- `log`: "Tue Feb 2. Wells. A muffin, divided in four."
- **Audit hooks:** a yard apart; no touch; no "Wes"; she never says "I" at the table tonight (the "I" was last Tuesday's and is not repeated cheaply); Lincoln is funny by being exact, never by being a clown; on BOOK the slip is seen by the reader and by nobody at the table.

### `midnight_nineteen` — "Entered" — TIER-1
Briscoe north stairs, the step with the penny / Read, the east stair · Wed Feb 3, 12:00-12:09 AM · Wes, Caroline (voice) · 1,600 words

- 11:58. He is on the step with the phone face up on his knee and the text already typed. He watches the clock on the lock screen turn. 12:00, sent, to **CORRECTIONS DESK**:

  > *Item. A birthday reported as February 3 is accurate. No reply requested.*

- 12:01. The phone rings. **Call #23**, entered by both of them as Tuesday's.
  - "Kincaid." "Whitlock." A breath on her end; a fire door somewhere below her.
  - **"The desk is nineteen. I'd like that entered."**
- **`e5c6_entered`:**
  - **"Entered." [canon expectation]** "At twelve-oh-one." "The desk had it at twelve even. The desk was reading an item." "The item was timely." "The item was early by the desk's watch. The desk is having its watch looked at."
  - **"Happy birthday, Caroline."** The third time he has used the name. A real pause, the kind with nothing arranged in it. Then, not in the register: "...Thank you, Wes." And at once back in it: "The desk will note the informality and take no action."
  - **"Happy birthday, Whitlock."** "The desk accepts. The desk notes that its correspondent's sources were sound as to the date, which is more than can be said for certain parties who had it as the fourth." (She knows Reid had to ask. She says it lightly and it is the only edge in the call.)
  - All: `caroline.bond +1 (clamp 30; stop 18)` → 17. `calls.count +1` → 23.
- The quiz, because it is a call: he gives her five presidents; she gets five. She asks what he did with his day. He says he lifted and went to class. Both are true. He does not say court four. Narration registers the omission in one clause and does not wink.
- **Road blocks:**
  - **[CALL] (350).** "The source has one further item and it is not his." He reads her the 1984 correction, all three sentences, with the dateline. Silence. "Where did the source obtain that." "A box under a pipe." "And where is it now." "With the source. Until the desk may be seen collecting things." Four seconds. "Then the desk has a thing on deposit." "It does." "The desk would like it kept flat." `inchHeld:true`.
  - **[BOOK] (250).** Paper on her end; the handbook. She has opened it to page nineteen as she does. He hears her stop. He hears nothing for six seconds, which on this line is a very long time. "The desk has found an insertion in its handbook." "Has it." "The desk did not make it." "No." "It is cut straight." She says nothing else about it tonight.
  - **[PRINT] (150).** Nothing. He knows what is on a loading dock at Ernie Pyle Hall. She does not. He nearly tells her and does not. "The source sounds pleased with himself." "The source is tired." "Both may be entered."
- 12:08. Curfew was midnight; she is on the stair in her socks past it and says so: "The desk is out of bounds by eight minutes on its own birthday." **"Good night, Kincaid." "Good night, Whitlock."** The card: **8:12.**
- He sits a minute. The penny. He goes up.
- `log`: "Wed Feb 3, 12:01 AM. The desk is nineteen. Entered."
- **Audit hooks:** no confession, no "I wish"; "Wes" from her only on the `caroline` option and only once; the Reid edge only on `whitlock`; nothing about Kelsey on the `kept` road (post-air c14 `told`: Kelsey named once, plainly; court four reported; "Received."; the desk returns to it before the good night; her own voice, then "Not yet." as the deliberate Dec 15 / Jan 6 echo; no "Wes" in that stretch; the word *correspondent* is not used, it is still Friday's); elapsed-time card shown; she does not mention her sister or March; she never thanks him for a gift in the plain register on any road.

### `cut_nineteen` — "One Column Inch" — TIER-1 (cutaway + desk text)
Read dining hall, 8:10 AM; then Wes's phone, 3:42 PM · Wed Feb 3 · Caroline, Ruth Ann, Nonny (voice, one side) / Wes · 280 + 350 words

**Cutaway (exterior, under 300 words, no tell).** Breakfast. Ruth Ann with the paper. Caroline's BlackBerry goes: Lake Forest. We hear Caroline's side and, faintly, the other.
- "Nineteen," Nonny says. "Your sister was—" "I know how old she was." "Yes. You would." Caroline says thank you for the check and that she will write. She hangs up and squares the phone to the edge of the tray. (Plant P27, verbatim.)
- Then, by road:
  - **[PRINT]** Ruth Ann, reading the classifieds because she reads everything: "Someone has purchased a correction of a thing that was not wrong." She turns the paper around. Caroline reads it. She bites the inside of her cheek, which is what she does instead of laughing in a dining hall. She asks to borrow the page. She folds it once. That afternoon she is at a microfilm reader on the ground floor of Wells with a 1984 reel; we see only her back and the light.
  - **[BOOK]** the handbook is beside her tray, closed, a rubber band around it that was not there yesterday.
  - **[CALL]** nothing on the tray. She asks Ruth Ann whether newsprint yellows faster flat or folded. "Folded. Why." "No reason."
- Ruth Ann sees all of it and asks nothing.

**The receipt (Wes, 350).** 3:42 PM, between classes, from **CORRECTIONS DESK**. By road:
- **[PRINT]** *"The desk acknowledges one notice, twelve words and a citation, published this date. The citation has been checked against the film and found accurate. The notice has been cut out. It was cut straight. It is filed with nineteen. No reply requested."* (He does not know what "filed with nineteen" means. The player who remembers frame 19 does.)
- **[BOOK]** *"The desk acknowledges receipt of one column inch, dated. Provenance unknown. Condition good. It was cut straight. It will remain where it was found. No reply requested."*
- **[CALL]** *"The desk confirms one column inch on deposit with a correspondent. The desk has asked a reliable source and is advised: flat, not folded, away from light. No reply requested."*
- He reads it on the Ballantine steps. He does not reply. On PRINT, that night, he cuts his own copy of the ad out of the paper and pins it to his corkboard beside the 1984 inch; on BOOK and CALL the corkboard gets nothing new.
- `log`: "Wed Feb 3. Received. No reply requested."
- **Audit hooks:** two Caroline cutaways this episode and this is one; the cheek is a laugh, not jealousy; Nonny's lines are verbatim; "the film" is the IDS microfilm at Wells (verified to exist); she does not write "thank you" on any road; no interior for Caroline.

### `franklin_owen` — "Nobody Typed Me"
Franklin Hall, the front steps, then Julie's LeSabre at the curb · Wed Feb 3, 2:00-2:50 PM · Wes, Owen, Julie · 1,400 words

- Owen comes out of the building at ten to three. Wes has been on the steps since two, because he said he would be. Julie's LeSabre is at the curb with the engine running; she does not get out.
- Owen sits down on the cold step. For a while he says nothing, and then: **"I said it. Nobody typed me."** He had expected a stenographer, a tape recorder, somebody writing. A woman listened to him for forty minutes with her hands folded and said thank you. He does not know if that is good.
- **`e5c7_typed`:**
  - **"Who was in the room?"** He tells it: her, a man from the dean's office who never spoke, a box of tissues placed where he could see it and which he did not use. Wes gets facts; Owen gets to say them in order. `case.owen +2 (clamp 20)` → 14.
  - **"You don't have to go back there."** "I haven't." It comes out before he decides to say it. `case.owen +2` → 14.
  - **(sit down on the step)** Three minutes of two people on a step. Then Owen tells the room anyway, unasked. `case.owen +2` → 14.
  - All: `owen.trust +1 (clamp 20)` → 9.
- **Shown plainly on every road:** Owen has quit going to Zeta. Not resigned; quit going. His letters are in a drawer. He ate at Wright Quad all week. Reid has texted him twice, friendly, "you good?", and he has not answered. `owenQuit:true`. Wes does not tell him what to do about it.
- Julie, through the rolled-down window, when Owen gets in: she has the spiral notebook with the **WHO ASKED** column on the dash. She writes. Wes can read it upside down: *Nobody. He went.* She looks at Wes over it. "Thursday's the other one." "I know." "Are you standing here Thursday." "Across the street." "Good. Not on the steps. He'll bolt." She drives.
- `log`: "Wed Feb 3. Owen said it. Nobody typed him. He went."
- **Audit hooks:** no office, title or procedure is named beyond "the dean's office" (unverified specifics stay off); Owen does not cry; Wes does not say "proud"; Reid's texts are friendly, not menacing; Caroline's birthday is not mentioned here.

### `wildermuth_third` — "Match Three"
Wildermuth Intramural Center · Wed Feb 3, 9:40-10:35 PM · Wes, Kelsey, Ruth Ann, Sully, Bree, the six · 1,000 words

- Co-rec volleyball, third match. Kelsey captains (canon `kWord:'captain'`) and is, as promised, being weird until Friday: she calls a rotation that does not exist, apologizes to the net.
- **Ruth Ann** is on the other side tonight, subbing for a Read floor team. She serves underhand and it is unreturnable. Between games she tells Wes, in complete sentences, that she observed him on Sunday night salting the Read steps for no one's benefit he could name, and that she has entered it. "I do not keep accounts. I keep a column." `ruthann +1 (clamp 20; stop 13)` → 12.
- Kelsey and Ruth Ann meet at the net for the handshake. Kelsey: "You're the roommate! Tell her happy birthday!" Ruth Ann: "I will tell her that you said it." She will. She looks at Wes exactly once.
- Sully keeps score aloud and wrong. **"Thirty-seven,"** he says at one point, to nobody, and it is not the score.
- They lose 2-1. Kelsey: "That's on the captain. The captain was thinking about other stuff." She says it in front of Bree, who looks at the ceiling.
- Walking to Teter: her hand in his coat pocket. "Come up. Bree's out till one."
- `log`: "Wed Feb 3. Lost 2-1. The captain was thinking about other stuff."
- **Audit hooks:** Ruth Ann uses no contractions; Kelsey's happy-birthday is Facebook knowledge (she friended Caroline; Wes and Caroline are not friends there); nobody explains Sully's number.

### `cut_rover` — "The Third" — TIER-1 (cutaway)
Behind Read, the service drive · Wed Feb 3, 11:52 PM · Caroline, Reid · under 300 words

- Exterior. Heat 2. The Range Rover idling behind Read, exhaust in the cold. Through the windshield: Reid talking, easy, a hand on the back of her neck; a small box on the dash, opened, ribbon beside it (we do not see what is in it). He kisses her; she kisses him back; it is a good kiss and the camera does not look for anything wrong with it.
- He says something that ends in "the house." She shakes her head and touches the clock on the dash. Curfew. He laughs, hands up: fine. (She did not go upstairs at Zeta tonight. The cutaway shows only that she is here at 11:52 and not there.)
- She gets out with the box. He waits until she is at the door. She lifts a hand. He goes.
- Inside the east stair door she stops on the first landing, puts the box on the sill, and takes out the BlackBerry. She looks at the time on it: 12:14 by then. She sits down on the stair. She dials.
- **Audit hooks:** no interior; no tell; Reid is good at this and is shown being good at it; under 300 words; this is the second and last Caroline cutaway of the episode.

### `teter_calls` — "Corrections Desk" — TIER-1
Teter, Kelsey's room and the hall outside it · Thu Feb 4, 12:05-12:50 AM · Wes, Kelsey, Caroline (voice) · 2,200 words

- After the match. They are on her bed in sweats with a bag of pretzels and her ed-psych cards, and she is beating him at her own quiz. His phone is on the desk, face up, because he has never once thought to turn it over in this room. Heat 1: her feet in his lap, a kiss that she interrupts to correct his answer.
- 12:20. It rings. **Before she can see the screen**, and before he reaches for it, he says it (DECISIONS wording; plain, unhurried, looking at her):
  - "That's Caroline. From the study group. She calls late sometimes. I've been quizzing her on chapter presidents for her pledge test. It's usually short." A beat. "Is it okay if I take it?"
- Kelsey, charmed, mouth full of pretzel: "Presidents of *what*?" "Sororities. Dead ones. A lot of Ethels." "Oh my gosh. Take it. Take the Ethels." Then she leans, because the phone is right there, and reads the screen: **CORRECTIONS DESK.** "Corrections desk?" "It's a study group joke. She corrects everybody." "I love that. I want a name." `deskNameSeen:true`, `callsKnown:true`, `callsNightly:true` (never said).
- Narration, one sentence, flat: every word he has said is true. It does not add a second sentence.
- **`e5c8_ring`:**
  - **hall [canon expectation].** He takes it past the door, in the cinderblock hall by the fire extinguisher, in the desk register. **Call #24.** "Kincaid." "Whitlock. The desk is nineteen and four minutes late." "The source is at Teter." A half-second. "Then the desk will be brief. Monmouth, 1870." Four presidents, fast. She is on the east stair with the box on the sill; he does not know that. "The desk was asked to convey a message tonight by a reliable roommate. A third party wished it a happy birthday across a net." "She did." "The desk was not sure what to do with it. The desk has decided to keep it." "Good night, Whitlock." "Good night, Kincaid." Card: **3:40.** Through the door Kelsey can hear a murmur and no words.
  - **room.** He answers on the bed. He cannot do the register in front of Kelsey and discovers that in the first second; he says "Hey. It's Wes," and both ends hear how strange that is. Caroline, after one beat, adjusts completely: "Hello. I have four presidents and then I'll let you go." Plain "I," plain names, polite as a dial tone. Kelsey shouts **"Happy birthday!"** at the phone. "Please tell her thank you. Twice now." Four presidents. "Good night." "Good night." Card: **2:55.** No "Kincaid," no "Whitlock"; the scene should make the player miss them.
  - Both: `calls.count +1` → 24.
- After. Kelsey, cards abandoned: "She sounds fancy." (hall: "You sound fancy. You do a voice.") "She's from Lake Forest." "Is that fancy?" "It's the most fancy." "Does she like the boyfriend? The Zeta one?" "They're lavaliered." "That's not what I asked, rookie." He says he thinks so; he says they went to dinner tonight for her birthday. True.
- **`e5c9_often`:**
  - **"She calls a lot. It's usually about that long." [canon expectation]** Kelsey shrugs it off the bed. "Then tell her the Ethels say hi. I mean it, I think it's sweet. You're like a little tutor." `kelsey.trust +1 (clamp 20; stop 13)`.
  - **"Told you. Short."** "You did tell me." She is already back in the cards.
  - Never offered, never said: *every night*.
- Fixed fx for the scene: `kelsey.trust +1 (clamp 20; stop 13)` (he told her before she saw); `kelsey.ledger +2 (clamp 20)` → 5 (what the sentence left out).
- She puts the pretzels on the floor. "Okay. One more thing and then you have to go because Bree's back at one and I'm being good until Friday." The one more thing is two minutes of kissing with her hands in his uneven hair. "Friday," she says into his mouth, like a threat. He goes.
- On the walk back to Briscoe: he counts. Twenty-four. Interior, sincere, two sentences: he told her. He is glad he told her. He does not get a third sentence.
- `log`: "Thu Feb 4, 12:20 AM. I told her about the calls. She said take the Ethels."
- **Audit hooks:** he speaks before she sees; he asks permission; the words "sometimes" and "a lot" are the only frequency words on the page; Kelsey is charmed, not suspicious, and is not made a fool (she asks the one sharp question about Reid); Caroline's jealousy is exterior only ("The desk has decided to keep it"); no wink in the narration; the card times show these calls are short.

### `franklin_cole` — "Twice"
Across from Franklin Hall · Thu Feb 4, 3:30-4:15 PM · Wes, Cole (Julie's LeSabre at a distance) · 600 words

- Wes is across the street on a bench, as told. The LeSabre is half a block down with nobody visible in it. Cole Brennan goes in at 3:30 in a Zeta jacket he has not zipped.
- He comes out at 4:10. He stands on the top step for a while. Then he does a thing he does not have to do: he crosses the street. He stops six feet from the bench. He looks like a man who has put down something heavy and does not yet trust his arms.
- **"Twice."** That is all. (Canon `coleSaid:'twice'`: he said it twice at the gym; he has now said it twice to people who count.)
- `e5m8_twice`: *"Twice."* back / *a nod*. On either, Cole nods once and walks north, not toward Jordan Avenue.
- `case.owen +1 (clamp 20)` → 15. `cole.thaw +1 (clamp 20; stop 9)` → 9.
- The LeSabre pulls out a minute later. No wave. In the phone layer that night, from **julie**: *"Two."* Nothing else.
- `log`: "Thu Feb 4. Cole crossed the street. 'Twice.'"
- **Audit hooks:** Cole says one word; no procedure named; he does not thank Wes; he does not walk toward the house.

### `purdue_hall` — "Gary"
Assembly Hall, the student section · Thu Feb 4, 6:30-9:20 PM · Wes, Kelsey, Sully, Isaiah, Tack, Colin, the floor · 1,500 words

- Purdue, ranked No. 8, in the building. The floor has a row. Tack and Colin are two rows down in house letters; Tack turns around once and gives Kelsey a look of formal assessment and then offers her his popcorn, which is the verdict.
- The fight song. Kelsey knows every word and the clap. She has been coming to this building since she was little, the fifth of five in the back of a car.
- `e5m9_gary`: she has named an official. "GARY. Gary, you saw that. You were *standing right there*, Gary." *Yell it with her* → the row takes it up; by the second half forty people are yelling Gary. / *Ask who Gary is* → "I don't know his name. He looks like a Gary. He's reffed like a Gary since I was in eighth grade."
- The game as it happened: Indiana ahead at the half, 47-43, and the building believing it. The second half going the other way an inch at a time. Down five with eleven seconds; a three goes in and it is 77-75 and nobody is sitting; a foul; one of two; 78-75; the last shot from too far, in the air a long time, off. **Purdue 78, Indiana 75.** No player is named.
- The quiet of seventeen thousand people. Sully: "Thirty-eight." Kelsey has both hands on top of her head. Then she drops them and takes Wes's hand in front of the whole row and Tack and God. "Okay. Okay. Tomorrow's still tomorrow."
- Isaiah, filing out, to Wes only, not unkindly: "She find you Tuesday?" "She found me." "You good?" "I don't know yet." "That's a real answer." He leaves it.
- One sentence of narration: **call #25** came at 11:50, five minutes; the desk had listened on a radio and had views on the officiating. `calls.count +1` → 25.
- `log`: "Thu Feb 4. Purdue 78, Indiana 75. Tomorrow's still tomorrow."
- **Audit hooks:** score, halftime score, the eleven seconds, 77-75, one of two, the last miss, the ranking (8) and the 7:00 tip are verified; no player or official is really named ("Gary" is hers); no attendance number on the page beyond "seventeen thousand" as the building's rough size (cut it if the writer cannot confirm); Tack does not mention abeyance in front of Kelsey.

### `friday_road` — "Out of Range" — TIER-1
The walk from Ballantine to Briscoe, 1:10 PM; then the Teter front circle and State Road 46 east, 4:00-5:20 PM · Fri Feb 5 · Wes, Caroline (voice); Wes, Kelsey · 800 + 1,500 words

**Part one: call #26, early (800).**
- Rain with ice in it. His phone rings at 1:10 in the afternoon, which is not its hour. "Kincaid." "Whitlock. The desk is calling at an irregular hour." She is outdoors and walking: wind in the mouthpiece, tires on wet pavement, her breath a little short. He asks where the desk is. "On foot. On an errand. The Saab does not go out in this." (Rule five: it does not get shut off, so it does not get started for six blocks.)
- A door on her end; warmth; a man's voice saying "Next." A counter. Paper. She says "One, please. Yes, the book of them," away from the phone, and then she is outside again. She does not say what the errand is. (**Plant #11**, sealed: Fourth Street, the post office, a letter, fifty minutes on foot in sleet. The page gives the sound and nothing else.)
- "The desk called early because its evening is committed." A chapter study hall. "Is the source's?"
- **`e5m10_range` P (spoken, not typed; it sits in the call):**
  - *"The source will be on a road tonight. Out of range."* "A road." "Forty-six. East." "Then the desk has called early to good purpose."
  - *"I won't be reachable tonight."* Plain. A half-second. "The desk will not attempt to reach." Then she puts the register back on for both of them: "It has called early to good purpose."
  - He does not say where the road goes or with whom. She does not ask. She knows who. The narration does not say that she knows.
- "It is going to snow, Kincaid. **Drive the way the card says.**" (Rule four: the limit; a witness is on file.) "I'm not driving." The smallest pause. "Then see that it is driven that way." "Good night, Whitlock," he says, at one in the afternoon. "Good afternoon, Kincaid. The desk will hear from its correspondent when he is back in range." Card: **4:05.** `calls.count +1` → 26.
- He notices *correspondent*. On Tuesday and Wednesday he was *the source.* He does not know when that changed.

**Part two: the drive (1,500).**
- Four o'clock, the front circle. Her car (the one he jumped; make and color per SERIES_CANON §Kelsey), heater roaring, a duffel and a grocery sack in the back. She has made a CD. It is in a jewel case labeled in marker: **DO NOT READ INTO THIS.** Track two is "Hey, Soul Sister" and she sings it wrong, confidently, a different wrong word each chorus.
- State Road 46 east out of town, the hills starting, the rain going to sleet and the sleet starting to stick on the fence posts. She drives with both hands, five under the limit, narrating her own driving like a flight attendant. It is twenty miles and it takes most of an hour.
- The haircut: at a red light she finally says it. "Who cut the left side." "Lindsay. On my floor." "With what." "Scissors." "Whose." She reaches over and smooths it flat over his ear and it does not stay.
- **`e5c10_court`.** Somewhere past the state park sign she asks how his week was, really, because he has been quiet since Tuesday.
  - **told [canon expectation]:** "Dani yelled at me Tuesday. At five in the morning. In a racquetball court." "Dani *peppermint* Dani? About what?" He picks the true thing he can hand her: "About whether I'm being as good to you as I ought to be." Kelsey drives for a while. "She's never even really met me." "She's decided on spec." "Huh." A while longer. "I like her. Is that weird? I like that somebody's checking." Then: "Are you? Being as good as you ought to be?" "I'm trying to be." "Okay. That's all I've got too." `kelsey.trust +1 (clamp 20; stop 13)`. By `indict`: on *argued* he adds, "I told her she was wrong about you," and Kelsey says, "About *me*? What'd I do?" and he says "Nothing. That was my point," which is true and is the nearest the episode comes to the edge.
  - **kept:** "Long. Good. The game was the worst part." She accepts it. "Gary," she says, darkly. No fx. Narration registers what he kept in one clause.
- Nashville. Van Buren Street with half its lights on and nobody on it, the shop windows dark, snow now and not sleet. She finds the turn on the second pass.
- **The Persimmon House†.** A porch, as promised. Mrs. Deckard† in a cardigan with the key on a wooden fob: breakfast at eight-thirty, the stairs creak on the left, "and I take my ears out at nine, so if the house is on fire, come and shake me." She looks at the two of them over her glasses with no opinion whatever. They are the only guests.
- On the stairs, on the left where it creaks, Kelsey whispers, delighted: "She takes her *ears* out."
- `log`: "Fri Feb 5. Forty-six east. She made a CD. Do not read into this."
- **Audit hooks:** Wes says no place name and no person to Caroline; Caroline asks no question about Kelsey; no confession of jealousy, only the register doing one small thing ("see that it is driven that way"); the post office is never named; weather is rain and sleet by day, snow by dark, no amounts; SR 46 and Van Buren Street are real, the inn and innkeeper are not; on `told` he reveals nothing of Caroline and tells no lie; "Hey, Soul Sister" was released in 2009.

### `persimmon_night` — "Worth It" — TIER-1 — SET PIECE
The Persimmon House†, the room at the top of the stairs · Fri Feb 5, 6:30 PM – past midnight · Wes, Kelsey · 2,800 words (explicit passage up to 1,400)

**Before (600).** The room: a quilt somebody made, a radiator that knocks, a window on the yard going white. The grocery sack is dinner, because nothing in Nashville is open: a rotisserie chicken, a bag of clementines, two forks from the Teter dining hall that she will return. They eat on the floor with their backs against the bed. She is talking fast and then, mid-sentence, is not. "Okay. I'm nervous. I'm not *un*sure. I'm nervous. Those are different." "I'm nervous too." "Good. Don't be good at this right away, it'll make me mad."
- Nine o'clock by the hall clock. They both listen. Nothing. "Ears are out," she says.
- Both are adults; both chose this on Monday and again in the car and again now. There is no check-in script. What there is: she tells him things, as she always does, and he listens.

**The first time (up to 1,400, maximally explicit, per DECISIONS).** Direction for the writer, not prose:
- **Playful.** She laughs twice at the wrong moments and is not sorry. His sweater gets stuck on his uneven hair. A clementine rolls off the bed and neither of them goes after it.
- **Loud.** She is not quiet and has no intention of being quiet; the empty house and the innkeeper's ears were chosen for exactly this. She says so: "I picked this place *on purpose*."
- **Unselfconscious.** She is an athlete and treats her body as a thing that works. She tells him what she wants in plain words and whole sentences, and when he gets it right she tells him that too, at volume. She watches him the whole time; she wants to see his face and says so.
- **Her first, and his with her; it is clumsy for a minute and then it is not.** One moment where it hurts a little and she says "Wait. Okay. Slower. Okay. Yes." in that order, and he goes at exactly that speed. Then the long middle, in which she finds out she likes being on top and announces it. Then him. Then, because she insists and directs it, her.
- **Wes's interior (§4.4, sincere, no irony, no Caroline).** He is entirely here. At the center of it, one paragraph, the thought he actually has: that this is the first hour since October in which there is nowhere else in him. He believes it is over, the other thing; he believes he is past it. He is happy and it is uncomplicated. **`pastIt +1`.** The narration does not correct him.
- Graphic and specific throughout; no fade, no metaphor doing the work of a verb.

**After (800).** The radiator. Snow against the window now with wind in it. She is on her back with one arm flung over her head and her hair everywhere, getting her breath.
- She starts to laugh. "I told myself Valentine's Day. I had it booked for the *thirteenth*. I had a whole plan, I was going to be so mature about it." "What happened to the thirteenth?" "I called her Monday and moved it."
- "Why?"
- "Because Bree told me you jumped my car. In January. When I was at practice. You jumped my car and you put the cables back in my trunk and you never said one word about it." She turns her head on the pillow. "Who does that? Who does a nice thing and doesn't even mention it? I thought: I'm not waiting for a holiday for that guy."
- She rolls onto her side and looks at him for a long moment, and all the funny goes out of her face and something much plainer is there. "It was worth it. I waited for it to be worth it and it was." Then the funny comes back, because she cannot hold a straight face over anything this big: **"So you'd better be right about me, mister."** And she slaps him, open hand, flat on the chest, hard enough to make a sound.
- **`e5c11_mister`:**
  - **"I'm trying to be." [canon expectation]** She studies him. "Okay. That's the right answer. That's annoying. That's the right answer."
  - **"I am."** "You'd better be." She slaps him again, lighter, and leaves the hand there.
  - **"Scoreboard."** A shriek. She hits him with a pillow. "You did NOT just—" and it becomes the second time, shorter and sillier than the first (implied; one paragraph; not a second explicit passage).
  - All: `kelsey.bond +3 (clamp 30; stop 16)` → 16. `kFirst:true`. `kWorthIt:true`.
- Last image: she is asleep first, instantly, like a switch, with one leg over him. The window is solid white. He is awake a little longer. His phone is in his coat on the chair, out of range, and for the first night since the middle of January nothing is going to ring. He notices that he noticed. Then he is asleep.
- `log`: "Fri Feb 5. Brown County. She said it was worth it. She said I'd better be right about her."
- **Audit hooks:** both 18 or over (Kelsey b. Jun 14, 1991); no consent-formula exchange; Kelsey's desire is hers, voiced, and specific; no Caroline thought inside the scene except the last noticing, which is about a phone and names nobody; the bible line is intact ("I told myself Valentine's Day," "worth it," "you'd better be right about me, mister," the slap); *jumped*, not shoveled; `wes.belief` does not move; explicit passage does not exceed 1,400 words; "rookie" may appear once, "bud" once.

### `persimmon_morning` — "The Guest Book" — TIER-1
The Persimmon House†, then SR 46 west, then Teter · Sat Feb 6, 8:00 AM – 1:30 PM · Wes, Kelsey, Mrs. Deckard† · 1,300 words

- The window: the porch rail under a loaf of snow, the car a rounded shape, drifts against the fence where the wind put them. Kelsey is already awake, on her stomach, chin on her fists, looking at him. "Hi." "Hi." "I'm so hungry I could cry."
- Morning heat, brief, heat 2: she is sore and pleased about it and says both; a shower built for one person in 1950 that they both get into anyway.
- Breakfast. Mrs. Deckard with her ears in, biscuits, sorghum, eggs. She asks if they slept. "Like *rocks*," Kelsey says, radiant, lying. Mrs. Deckard says the plow comes when it comes.
- **`e5c12_book`.** The guest book on the hall table, a ballpoint on a string. Kelsey holds the pen out to him: "You're the one with handwriting."
  - **both names and the date [canon expectation]:** *Wes Kincaid & Kelsey Arnett, Feb. 5-6, 2010.* She reads it upside down and goes quiet, and then adds underneath, in her round hand: *the biscuits!!*
  - **"It snowed."** She laughs. "That's the whole review?" She signs both their first names under it.
  - **leave it to her:** she writes for a full minute and will not let him see. "It's between me and the book."
- `e5m11_snow` P: he digs the car out with a dustpan from Mrs. Deckard's porch while Kelsey takes a picture of him doing it. Back in range by the highway, the phone finds itself. *Send the photo to the floor thread* → **sully**: *"39 & 40. where ARE you"* / **lindsay**: *"the left side looks great from far away"* / *keep it* → the photo sits in the camera roll; the thread has forty messages about a snowball war in the Briscoe lot.
- No missed call from the desk. No text. He looks, and the narration says only that he looks.
- The drive back, slow, behind a plow for six miles, the trees sugared, the CD on its second pass. She drives with her right hand on his knee when the road is straight. She talks about tomorrow: Franklin, church at ten-thirty, then her mother's kitchen, then the Super Bowl with two brothers who will test him on the Colts. "Just say Peyton and nod."
- Teter, 1:30. She kisses him in the front circle with the engine running and other people walking by, and does not care. "I have to go lie on Bree's floor and say nothing for an hour while she guesses. Then I'm sleeping till church." At the door she turns around. "Hey, mister." "What." "Nothing. Just checking you answer to it."
- `log`: "Sat Feb 6. Dug the car out with a dustpan. She checked I answer to it."
- **Audit hooks:** no snowfall amount; "drifts" and "the plow" only; the Colts are in Super Bowl XLIV on Feb 7 (verified ledger item); Kelsey sleeps in her own room Saturday (church); nothing in the scene foreshadows; Wes's happiness is played straight.

### `saturday_filed` — "A Good Night" — TIER-1
Briscoe north stairs, the step with the penny / Read, the east stair · Sat Feb 6, 11:50 PM – 12:02 AM · Wes, Caroline (voice) · 1,700 words

- He is on the step at 11:45 without having decided to be. The stairwell smells of wet boots. It rings at 11:50. **Call #27.**
- "Kincaid." "Whitlock." "The desk's correspondent is back in range." "Since about noon." "The desk did not wish to crowd the wire."
- *Correspondent* again. He asks. "A reclassification. A source is consulted. A correspondent files from the field. The desk reviewed its usage on Friday afternoon and found it had been imprecise for some time."
- Then he files, because that is what the word asks for, and because he will not have her find it out from a photo on a floor thread. Location only: "The correspondent was in Brown County. Nashville. With the third party. There was a good deal of snow. We came back behind a plow." He hears himself say *we.*
- A pause that is not long. Then, light, exact, every word placed:
  - **"The desk notes that its correspondent sounds as though he had a good night."**
- He hesitates. The stairwell. The penny. It is the first time on this line that he has not known what the next sentence is. The narration gives the hesitation its real length and nothing inside it.
- **`e5c13_good_night`:**
  - **"He did." [canon expectation]**
  - **"The correspondent did."**
  - **(the pause, a second longer; then) "Yes."**
- Then, on every road, he goes on, because the bare answer is not all of the truth and he will not leave half of it on the line. The substance is fixed; the writer has the wording:
  - He did not leave it out to hide it. He left it out because he has no desire, now or ever, to hear reports of that kind from the desk, and he assumed the desk felt the same about its correspondent's; so it seemed the only course was to file the county and the weather.
- And she laughs. Not the bitten cheek, not the breath through the nose: **a real laugh, surprised out of her**, short, in a concrete stairwell, with an echo on it. He has heard it perhaps twice in his life. She gets it back under her hand almost at once.
  - "That," she says, and has to start again. **"That is the only answer that would be both true and pleasing to the desk."** A breath. "The desk had not thought there was one. It had looked."
- `caroline.trust +1 (clamp 30; stop 18)` → 17. `caroline.jealous +1 (clamp 20)` → 11 (exterior only: *it had looked*). `cameBack +1`. `calls.count +1` → 27.
- Interior, sincere, short (§4.4): he is on the step, and he is glad to be on the step. He does not set this beside last night. He does not see that there is anything to set. The narration records the hour and where he is sitting and stops.
- Business, to get them both down from it: three presidents; she has all three. Tomorrow: "The source—the correspondent—is going to Franklin. Church, and then a family, and then the Super Bowl." "Then file from the field." "Out of Franklin?" "The desk has never had a Franklin dateline. It would like one."
- She says the storm kept Read in all day and Ruth Ann read the whole newspaper aloud, including the legal notices. She does not mention a wet coat or a stamp.
- "Good night, Kincaid." "Good night, Whitlock." Card: **11:48.** The longest of the week.
- He stays on the step. Upstairs Sully says "Forty" to somebody. He goes up.
- `log`: "Sat Feb 6, 11:50 PM. She laughed. An actual laugh."
- **Audit hooks:** location only, then the exchange exactly in the DECISIONS order (her remark; his hesitation; he did; why he had not said; the laugh; the line); no detail of the night; Kelsey's name is not spoken on this line ("the third party"); no confession; Caroline's jealousy lives in three words and no interior; the narration does not point at the distance between `pastIt` and `cameBack`; `wes.belief` does not move; this is the last Wes/Caroline contact of the episode.

### `tag_columbus` — "Two Copies"
Columbus, Ohio, a national office† · dated card: Fri Feb 5, 4:50 PM · Purvis, an assistant† · 350 words

- Card: **FRIDAY, 4:50 PM. COLUMBUS.** (The tag steps back a day; the card says so.) While a car is going east on 46.
- An office going dark at the end of a week; a parking lot through a blind with sleet ticking on it. Purvis reads one page, standing. He uncaps a pen. He signs. He turns the page over on a second copy and signs that.
- The assistant has two envelopes typed. The camera reads the addresses and not the letter: the chapter, on Jordan Avenue; and **Mr. Wesley J. Kincaid**, at a street in **Carmel, Indiana.** His parents' house. Not Briscoe.
- "These go Monday?" "They go tonight." She takes them. He caps the pen and looks at the lot.
- Cut to black. **END OF EPISODE FIVE.** Next-episode card per the public shape.
- `purvisSigned:true`.
- **Audit hooks:** the camera does not read the ruling; nothing in his face tells it; the Carmel address is the plant (the letter will reach his mother's mailbox before it reaches him); no real fraternity office is named.

---

## §5 CARRY-FORWARD FOR E6

### 5.1 Flags out

| Flag | Values | Set in | E6+ reads it for |
|---|---|---|---|
| `bday19` | print / book / call | house_box | E7: PRINT, the ad on his corkboard is read by Kelsey; BOOK, the inch is on the Saab's dash; CALL, `inchHeld`, quoted back in E9 |
| `inchHeld` | true (call road only) | midnight_nineteen | the first lawful hand-off |
| `reidCongrats` | thanks / group | reid_walk | Reid's ease with him; `group` he remembers as "touchy" |
| `kSure` | friday / too / hand | teter_sure | texture |
| `daniIndicted` | true | court_four | every Tuesday |
| `indict` | took / argued / asked | court_four | pitch of "Hi, Carmel" Feb 9, 16, 23; the later indictment opens from it |
| `daniCrux` | stands / nothing / sit | court_four | which sentence she throws back when the slip comes out |
| `daniKnowsEdit` | true | court_four | she knows Kelsey was told "it didn't work out" and not why |
| `daniVoice`, `tuesdayDesk` | dropped/kept; hi/signed | court_four, dani_tuesday | texture |
| `bdayName` | entered / caroline / whitlock | midnight_nineteen | on `caroline` she has said "Wes" once this season; count it |
| `bdayProtocol` | dinner / pledge | wells_four | Lincoln's running file |
| `owenSteps`, `owenQuit` | room/back/sat; true | franklin_owen | Owen is not at Zeta; Reid will notice by E6 |
| `coleTwice` | said / nod | franklin_cole | texture |
| `deskNameSeen`, `callsKnown`, `callsNightly` | true ×3 | teter_calls | Kelsey knows calls exist, the contact name, the pledge test; she does not know the count or the hour's regularity |
| `callsWhere` | hall / room | teter_calls | `room`: Caroline has been heard out of register by Kelsey, and has heard herself |
| `callsHow` | lot / short | teter_calls | what "a lot" will be measured against |
| `daniFightTold` | told / kept | friday_road | `told`: Kelsey likes Dani and may say so at the desk on a Tuesday |
| `fridayFiled`, `refGary`, `guestBook`, `snowPhoto`, `numFeb1`, `colinFirst`, `lowellFeb`, `eatReply` | see §3 | various | texture; `guestBook:'names'` is a dated document with both names in it, in Nashville |
| `kFirst`, `kWorthIt` | true | persimmon_night | everything |
| `kRight` | trying / am / scoreboard | persimmon_night | the sentence she will hold him to |
| `firstFiled` | did / corr / yes | saturday_filed | the desk's memory of how he said it |
| `purvisSigned` | true | tag_columbus | the letter reaches Carmel |
| `pastIt`, `cameBack` | counters, 1 and 1 | persimmon_night, saturday_filed | hidden; never displayed |

**Collision statement.** Every name above was checked against all `save_after_*.md` files, SERIES_CANON.md and `game/episodes/*.js`. `callsKnown` and `pastIt` appear there only as this episode's planned flags (bible §13 / ledger), never as set values. No other name exists anywhere. `calls.count`, `pastIt` and `cameBack` are counters and are deliberately incremented. No existing flag is overwritten.

### 5.2 Stat line out (canon road: print, thanks, friday, stands, took, entered, room-question, hall, lot, told, trying, names, did)

kelsey.bond 16 · kelsey.trust 13 · kelsey.ledger 5 · kelsey.family 2 · caroline.bond 17 · caroline.trust 17 · caroline.tension 17 · caroline.jealous 11 · calls.count 27 · dani.anger 5 · dani.trust 17 · dani.bond 11 · case.owen 15 · owen.trust 9 · cole.thaw 9 · wes.want 10 · wes.belief 3 · wes.temper 2 · ruthann 12 · colin 12 · reid.radar 7 · hannah.line 14 · all others as in.

### 5.3 Who knows what (checked against the page above)

| Person | Knows after E5 | Does not know |
|---|---|---|
| **Kelsey** | that Caroline telephones Wes late, often ("a lot" on canon), briefly, about chapter presidents; the contact name CORRECTIONS DESK and its stated reason; that it was Caroline's birthday; on `told`, that Dani yelled at him about whether he is good enough to her | that it is every night; the count; the register; anything Wes feels; why it ended with Dani; that Dani knows what she was told |
| **Caroline** | Brown County, Nashville, Friday night, with Kelsey; that he had a good night, from him; that Kelsey wished her happy birthday twice; who sent the inch (she has not said so and will not) | that Dani confronted him; anything of what was said in court four; that Reid crossed the street |
| **Dani** | Kelsey's name and face; what Wes told Kelsey about her; that he did not tell Kelsey why; that he did not deny it | the calls; the desk; the birthday; Friday |
| **Reid** | the Facebook status; that Wes is "the one who does the reading" | everything else. He does not know Owen went to Franklin Hall; he knows Owen is not answering |
| **Ruth Ann** | the wet hem and the stamp book on Friday; the ad or the rubber band or the question about newsprint; that Wes salted the steps; Kelsey's message | what the letter was |
| **Lincoln** | the date of the birthday; on BOOK, that "the witness handled the exhibit" | what was put in it |
| **Owen / Julie / Cole** | their own rooms; Julie has both | each other's words |
| **Hannah** | one number | Friday |
| **Isaiah** | that Dani found him and it was not small | the subject |
| **Sully, Lindsay, the floor** | on `sent`, a photo of snow and a dustpan | where |
| **Wes** | does not know: the post office; frame 19; the box on Reid's dash; that a letter is on its way to Carmel | |

### 5.4 Dated promises

- **Sun Feb 7:** Franklin. Church 10:30, the Arnetts, Super Bowl XLIV. "File from the field": the desk has asked for a Franklin dateline.
- **Tue Feb 9:** Dani, 4-8, at the pitch `indict` set. Wells S4, 9 PM.
- **Thu Feb 11:** Immy's date. "The eleventh stands."
- **Sat Feb 13:** the night Kelsey originally booked. She may remember it aloud.
- **Sun Feb 14:** Valentine's Day.
- **Mon Feb 22:** the Morrow is due.
- **The letter:** signed and mailed Fri Feb 5 from Columbus to the chapter and to Carmel.
- **Sully:** forty on Sat Feb 6.

### 5.5 Open items for the E6 showrunner

1. **E6 must be re-opened.** The bible's E6 cold open (Sat Feb 6, 8 AM, Teter) and its Sat 11:50 PM call are now this episode's `persimmon_morning` and `saturday_filed`. E6 begins Sun Feb 7.
2. **The public shape** needs a new place in row 5 and new dates in rows 5 and 6. Not changed here.
3. **`hannah.count`**: confirm what it counts before Feb 8's number.
4. **The Saab card line** assumes Wes knows rule four from having read the laminated card; the ledger supports it.
5. **Kelsey's car**: take make and color from the ledger; this sheet names neither.
6. **`callsWhere:'room'`** leaves a debt: the next call after it should open in register with one line acknowledging the lapse ("The desk was addressed by a first name on Thursday. It has recovered.").

---

## §6 WORD TARGETS

| Scene | Words | | Scene | Words |
|---|---|---|---|---|
| cold_open | 900 | | franklin_owen | 1,400 |
| house_box | 1,500 | | wildermuth_third | 1,000 |
| reid_walk | 900 | | cut_rover | 280 |
| ids_counter (print) | 600 | | teter_calls | 2,200 |
| seminar_feb | 800 | | franklin_cole | 600 |
| teter_sure | 1,800 | | purdue_hall | 1,500 |
| court_four | 3,300 | | friday_road | 2,300 |
| dani_tuesday | 600 | | persimmon_night | 2,800 |
| wells_four | 1,500 | | persimmon_morning | 1,300 |
| midnight_nineteen | 1,600 | | saturday_filed | 1,700 |
| cut_nineteen | 630 | | tag_columbus | 350 |

**One road, canon: about 29,560** plus about 600 of phone layer = **30,160** (bible §10 target 29-31k). Off the PRINT road subtract 600. Variant blocks for unchosen options add about 4,500 to the written file and are not counted against the road. The indictment is 3,300 (bible 3.2k). The first time is 2,800 (bible 2.8k), explicit passage capped at 1,400.

## §7 ERA AND PHONE NOTES

- **Wes:** iPhone 3GS. No lock-screen previews of sender in a way that matters: the phone is face up and unlocked-dark; an incoming call shows the contact name full-screen. That is what Kelsey reads.
- **Caroline, Reid:** BlackBerry. Her texts are typed in full sentences with periods. **Kelsey, Dani, Hannah, Sully, Julie, Lindsay:** flip phones, T9, lowercase; Pam's relayed text is lowercase with no punctuation.
- **Out of range** on Friday night is literal: a hollow in Brown County in 2010. No Wi-Fi at the inn. The phone is in his coat.
- **Facebook 2009:** the status has been up since Jan 31. Kelsey is friends with Caroline; Wes is not. A birthday shows in the right-hand column on the day; that is how Kelsey knows.
- **Photos:** his phone takes them; hers barely. The snow photo is his phone in her hand. Picture messages to flip phones arrive small.
- **A burned CD** with a marker label. A jewel case.
- **Microfilm** at Wells; a carbon classified form at the IDS; cash.
- **The elapsed-time card** closes every on-page call: 8:12, 3:40 (or 2:55), 4:05, 11:48.
- No GPS. She has directions printed and folded in the visor and still misses the turn.

## §8 NEEDLE-DROPS

| Cue | Where | Status |
|---|---|---|
| "I Got You Babe" (Sonny & Cher, 1965) | the weight-room radio's Groundhog Day bit, top of `court_four`; four bars, then the DJ | M (release from memory; safely decades before) |
| "Indiana, Our Indiana" (the fight song) | `purdue_hall` | M (traditional) |
| "Hey, Soul Sister" (Train, single Aug 11, 2009) | Kelsey's CD, `friday_road`; sung wrong by her; again on the drive back | **V** |
| silence | `persimmon_night` after nine; `saturday_filed` under the laugh | — |

No other song is named. The rest of the CD is not listed.

## §9 VERIFIED CALENDAR

| Item | Status |
|---|---|
| Feb 1, 2010 was a Monday; Feb 3 a Wednesday; Feb 5 a Friday; Feb 6 a Saturday | V (computed) |
| Feb 3, 1984 was a Friday | V (computed) |
| Groundhog Day, Tue Feb 2, 2010: shadow seen, six more weeks | V |
| Purdue 78, Indiana 75; Thu Feb 4, 2010; Assembly Hall; 7:00 PM; Purdue ranked No. 8; IU led 47-43 at half; down five with 11 seconds; a three to 77-75; one of two free throws; last shot missed | V |
| Fri Feb 5, 2010: a winter storm in central Indiana; rain and sleet by day with temperatures above freezing early, snow from evening, wind and drifting overnight into Saturday | V (general shape only) |
| Snow totals, hour of changeover, road closures in Monroe or Brown County | **U; off the page** |
| SR 46 runs Bloomington to Nashville, about twenty miles; Nashville's main street is Van Buren Street | V |
| The IDS was housed in Ernie Pyle Hall in 2010; IDS back issues on microfilm at Wells | V |
| IDS classified rates, deadlines, and whether a 1984 Feb 3 issue carried a correction | **U / fictional†; no rate or hour on the page** |
| The SRSC has racquetball courts | V; a 5:15 AM opening is series licence, established in S1 |
| Super Bowl XLIV, Sun Feb 7, 2010, the Colts playing | V (ledger) |
| "Hey, Soul Sister" released Aug 11, 2009 | V |
| The Persimmon House, Mrs. Deckard, the 1984 correction, the classified clerk, the Columbus office | fictional† |

## §10 PLANTS [SEALED]

| # | Plant | Where | State |
|---|---|---|---|
| P27 | Nonny: "Nineteen. Your sister was—" "I know how old she was." "Yes. You would." | cut_nineteen | **placed, verbatim** |
| #11 | Fri Feb 5: Caroline walks to the Fourth Street post office in sleet; a letter; a book of stamps; Ruth Ann sees the wet hem | friday_road (sound only); Ruth Ann's knowledge in §5.3 | **placed, unexplained**; the addressee is not on the page |
| frame 19 | "It is filed with nineteen." | cut_nineteen receipt, PRINT road only | **touched once**; Wes does not understand it |
| the letter | two copies; the second to Carmel | tag_columbus | **placed**; contents unread |
| the box label | IDS 83-85 / DO NOT TOSS (R.H.) | house_box | **new, small, optional**: initials only; the E7-E9 room may pay it or leave it. It must not be Meredith and must not touch the 1984 vote |
| "correspondent" | the reclassification | friday_road, saturday_filed | **new, in the open**: she changed the word on Friday afternoon, before he left |
| "You stood there." / the slip | not produced | court_four | **held** for the later indictment |
| page nineteen | the card stands in its gutter (BOOK) | wells_four | **touched**; nothing of 1984's minutes or 2005 is read |

No other sealed plant is advanced. The gift does not touch Layer 6.

## §11 AUDIT CHECKLIST

- [ ] Title on screen is "Worth It"; end card names the next episode per the public shape.
- [ ] Canon path only: no line hedges for an unmade E1-E4 choice.
- [ ] All 14 majors (c14 post-air) and 11 minors written on every option; locked options displayed with their hints.
- [ ] Both forks (`bday19`, `indict`) written in full on every road; canon expectations marked.
- [ ] Every fx carries a clamp; no meter leaves its envelope (§0.1); `wes.belief` and `wes.temper` do not move.
- [ ] calls.count ends at 27; four elapsed-time cards shown; #22 and #25 are single sentences with no dialogue.
- [ ] ERA PACING: no kiss, confession or touch between Wes and Caroline; a yard at Wells.
- [ ] CHEATING RULE: nothing Wes does or says with Caroline is a thing he could not say in front of Kelsey; the page never calls it cheating and never excuses it.
- [ ] `callsKnown`: he speaks before she sees; asks; "sometimes," then at most "a lot"; never "every night."
- [ ] Guardrail 11: the narration never winks, in `teter_calls`, `persimmon_night` or `saturday_filed`.
- [ ] Caroline: two cutaways, each under 300 words, exterior, no tell; "Wes" at most once (one option).
- [ ] Jealousy is exterior, light, and by accident: "The desk has decided to keep it." / "see that it is driven that way" / "It had looked."
- [ ] Dani: Tuesdays; "Carmel"; the slip stays in the coat; she does not know of the calls; still friends at the end.
- [ ] Kelsey: "bud" and "rookie" sparingly; never a fool; her desire is her own and voiced; she picked everything.
- [ ] Ruth Ann: no contractions anywhere.
- [ ] Reid: warm, oblivious, not stupid; Wes does not use Kelsey against him.
- [ ] Hannah: one text thread, one reply; never six.
- [ ] First time: both adults; explicit passage at or under 1,400 words; the bible line and the slap intact; *jumped*.
- [ ] First-time call: DECISIONS order exact; the surprised laugh; the line verbatim.
- [ ] Real world: only §9 V items on the page; no snow totals, no player names, no IDS rates.
- [ ] Fictional people and places marked † here are not presented as real businesses with addresses.
- [ ] The gift names no vote, no proxy, no Meredith, no fall of 1984.
- [ ] Who-knows-what (§5.3) holds on every line of the script.

## §12 HAND-OFF

| Group | Scenes | Tier-1 | Model | Note |
|---|---|---|---|---|
| A · The Desk | wells_four, midnight_nineteen, cut_nineteen, cut_rover, saturday_filed | yes | **Fable** | every Wes/Caroline contact but two (see B) and both cutaways |
| B · Kelsey | teter_sure, teter_calls, friday_road, persimmon_night, persimmon_morning | yes | **Fable** | includes calls #24 and #26, which sit inside Kelsey scenes |
| C · Court Four | cold_open, court_four, dani_tuesday | yes | Opus (tier-1 care) | the Dani fight and its desk echo |
| D · House and Street | house_box, reid_walk, ids_counter, seminar_feb | no | Opus | the inch, Reid, the counter, Lowell |
| E · The Case and the Floor | franklin_owen, wildermuth_third, franklin_cole, purdue_hall, tag_columbus | no | Opus | Owen, Cole, the match, the game, Columbus |

**Seams.**
- **D → A:** the inch's exact text and the ad's exact text are fixed in `house_box` and `ids_counter`; A quotes them and does not paraphrase.
- **C → B:** `indict` and `daniFightTold` meet in `friday_road`; B must use C's last-word lines as written.
- **E → B:** `wildermuth_third` ends with Kelsey's "Come up"; `teter_calls` opens in the room. Ruth Ann carries the birthday message; A's call #24 pays it.
- **A ↔ B:** `cut_rover` ends on Caroline dialing; `teter_calls` begins before the ring. The word *correspondent* first appears in B's `friday_road` and is explained in A's `saturday_filed`; neither group explains it early.
- **B → A:** `persimmon_morning` shows no missed call; `saturday_filed` has her say why ("did not wish to crowd the wire").
- **E:** `purdue_hall` carries Isaiah's follow-up to C's fight; keep it to four lines.

*End of the S3E05 beat sheet. Sealed.*
