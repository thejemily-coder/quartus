# S3E04 — "In the Room" — BEAT SHEET [SEALED]

**Showrunner sheet. Writers' room only. Nothing in this file is player-facing except the strings marked verbatim.**
**Mon Jan 25 – Sun Jan 31, 2010 (the last call is entered at 12:10 AM, Mon Feb 1, as Sunday's). Written on the player's actual path (`save_after_s3e03.md`). Where this sheet and `season3_bible.md` §7 E4 differ, this sheet governs; every difference is listed in §1 and appended to the bible at §13 as "S3.E4 notes".**

**Rulings made on this sheet (short form; reasons in §1):**

1. **Title: "In the Room".** It matches the S3E03 end card (`game/episodes/s3e03.js`: *END OF EPISODE THREE. Next: "In the Room."*) and row 4 of `season3_shape_PUBLIC.md`. Nothing to reconcile. E4's end card reads: *END OF EPISODE FOUR. Next: "Worth It."* (public row 5).
2. **The exclusive night (Tue Jan 26) is EVERYTHING BUT, ORAL INCLUDED, BOTH WAYS** (DECISIONS, S3E04 round; supersedes the bible's "heat 4"). On the page her E3 sheet said "Mouths below the neck are a not yet." Tonight she changes the map herself and says so first, as promised ("When the map changes I'll tell you."). Sex stays a not yet, in her words, and **she is the one who holds the line, laughing, at the one moment it is close.** First time stays early February, somewhere planned.
3. **He already told her.** `stopTold:'said'`: at the dawn door he said "I'm not seeing anybody else." and she said "We'll do the rest of that sentence Tuesday. I want to be awake for it." So the bible's exchange ("I stopped a week ago." / "As of now.") is void. Tuesday she finishes the sentence: her half, the rule, the word. Her "…Before I asked? *Scoreboard.*" survives as a point she awards him.
4. **Tuesday's clock.** Dani's shift 4:20 PM; Teter 5:45-8:50 PM (Bree is at A-D-Tau pledge study tables† until ten); Kelsey walks him to Wells and comes up, 9:10 PM; she leaves at 9:25; Session 3 ends 10:25; **he sleeps at Briscoe**, and the desk rings at **12:50 AM from Read's east stair** (not the Saab: a weeknight curfew is midnight, per the E3 page). Kelsey does not yet know there are calls (`callsKnown` is E5's).
5. **The second match is WEDNESDAY Jan 27, 9:40 PM** (the E3 page fixed co-rec to Wednesdays; the bible's "Tuesday" is void). A loss. He walks Ruth Ann to Read, then sleeps at Teter (Bree in her own bed, by treaty).
6. **`breeCar` is a jump start, not a shovel.** Bloomington weather for Jan 25-31 could not be verified (§9), so no snow, squall, berm or ice is stated. Thu 6:30 AM, the Teter lot: Bree's Civic will not turn over; he walks to Briscoe, brings the Accord and Jim's cables, and does it by the card. He does not mention it. E5's line must read "jumped," not "shoveled" (§5.5).
7. **Dani meets Kelsey and is WARM AND KIND** (DECISIONS). Thursday, a covered shift. She gives Kelsey a peppermint out of her own drawer and the run of the building. **Wes gets nothing: not a look, and not "Carmel."** The bible's "looked at me like I owed her money" is retired; Kelsey's read of her is warm, and that warmth is what prompts the telling.
8. **He tells Kelsey about Dani on Thursday** (DECISIONS: this episode, the same week as Hannah): last semester's girl, it didn't work out. Three phrasings, all true, none with a reason. **No locked option, no hint, no narration that notices what is absent** (guardrail 11).
9. **"You thanked every door." is said to Kelsey's face** (the open item from E3 is ruled: yes). `everyDoor`, KL +1.
10. **The desk does not speak in front of Kelsey.** At Wells, while Kelsey is at the table, Caroline says "I" and Wes says "I"; neither says "the desk" or "the source." The register returns with her first sentence after Kelsey has gone. Nobody remarks on it. (Lincoln, who has the minutes, does not either.)
11. **He files the correction.** On the 12:50 call he amends the Statement of the 22nd himself ("A determination has been made.") before she says anything about Kelsey. Then: **"Statement. The desk likes her. The desk finds it would have been more convenient not to."**
12. **Caroline and Wes are not friends on Facebook** (the S2E06 page says so in as many words). The bible's 12:04 AM like stands, **routed through Kelsey**: Kelsey friended her on Tuesday; Caroline likes the item on Kelsey's wall. They stay un-friended all of S3.
13. **The study card cannot be Lincoln's** (E3 page: "The quorum is not eligible; he is a guest of the session."). The choice is W.K. as always, or handing Kelsey the pen (K.A.).
14. **Calls this episode are #15-#21.** `calls.count` 14 → **21**, every road. Three are scenes; four are one sentence each, gathered in `sunday_like`.
15. **Cole's pin is "three weeks" off**, not ten days (the bible's E8 has Zeta initiating Feb 19-21).
16. **Kelsey and "the pile".** She has known since E2 that he was "taken off the team for a thing I did," and that it is in the earn-it pile. Tuesday she asks about his Monday; he says it is a pile thing and that his house's national asked him one question about it. She lets the pile be the pile. The word "abeyance" is not said to her in E4.
17. **The teaching tell is not in this episode.** Isaiah (secondary ed) and Kelsey (elementary) talk fractions across a rice cooker while Wes holds a controller. `wes.want` +1. Recommendation stands: E6 or E8.
18. **Unverified and off the page:** all weather; the tip time and the arena name for Jan 30 (the page says "at Illinois" and nothing more); Lindsay's program name (she says "PT school applications"); co-rec league facts.
19. **Sully's numbers:** twenty-eight (Mon) through thirty-four (Sun). Wes sends the same back; not a choice. **Hannah gets one number, Monday** (`e4m2_first`), and nothing else all week.

---

## 0. HEADER

```js
CC.registerEpisode({
  id: 's3e04', season: 3, number: 4,
  title: 'In the Room',
  subtitle: 'Asked, and answered.',
  airDate: '2010-01-25',
  era: { phone: 'iphone3gs', social: 'fb2009',
         phones: { caroline:'blackberry', reid:'blackberry', dani:'razr', hannah:'razr',
                   sully:'razr', kelsey:'razr', nora:'razr', teddy:'razr', lincoln:'razr', lindsay:'razr' } },
  previously: [
    'Kelsey brought the Wednesday: a co-rec team called NOTORIOUS D.I.G., and you in number eight. You served overhand. A ball found your forehead. “That’s okay, bud! The floor needed that one!”',
    'In her loft she asked the second time what you want to be. “A historian. Or I’m kidding myself.” “Those aren’t the only two.” Then her whole sheet, said plainly: “I’m waiting till I’m sure. You’ll know because I’ll tell you.” You said: “I like that you said it.”',
    'At 6:25 in her doorway you told her: “I’m not seeing anybody else.” “We’ll do the rest of that sentence Tuesday. I want to be awake for it.”',
    'You did not go to Collins. You telephoned. “Are you happy?” “You’d like her.” “You *think.* Bring the book back when you know.” It is due on the twenty-fifth.',
    'Thursday at 6:50 Dani was waiting on the loading dock. Come in the front, she said; she is the desk. You told her in three plain sentences. “I’m gonna need a minute, Carmel. Don’t say nothin’ else right now. I’ll come find you.” You said nothing, and walked round to the front.',
    'At 12:05 that night you filed it in her form. “Received.” You said the source wanted the desk to hear it from the source. The next night it asked a name. “Arnett, Kelsey. Franklin. Thanks doors. The desk has what it requires and will not ask for more.”',
    'Reid, outside the SRSC: “Care says you’ve got a new one. *Accounting study group.* You sly dog.” You laughed, and let it lie.',
    'Hannah, in the Forest lobby, off her run. You started with “This is weird.” She closed her own rule out loud. “Then send me Mondays. Just Mondays. You’ve got somebody to count for now.”',
    'Sunday the Colts went to Miami and Teddy wrote KELSY? on his arm. Nora asked who. “she’s from franklin. don’t tell mom yet.” “i am a VAULT”'
  ],
  castIntro: ['lindsay'],
  start: 'cold_open',
  scenes: { /* §4 */ }
});
```

`previously` is nine lines, all S3E03, Wes's knowledge only, canon save only (`jerseyNum:'8'`, `firstServe:'over'`, `kAskedTwice:'historian'`, `kRules:'liked'`, `stopTold:'said'`, `immyLast:'phoned'`, `immySaid:'like'`, `dockWhy:'kinder'`, `daniTellHow:'plain'`, `herMinute:'kept'`, `stmtKelsey:'call'`, `stmtAfter:'source'`, `nameGiven:'once'`, `slyReply:'laugh'`, `hannahTold:'weird'`, `noraWhoK:'franklin'`). Nothing from E3's cutaways (the stair light, the tray, Ruth Ann's dot, the slip). **Writers: check every quoted string against `game/episodes/s3e03.js` before shipping; the shipped text wins by the comma** (curly quotes).

New dossier, unlocked at `lindsay_kitchen`: **Lindsay Arnett.** *Kelsey's sister. A senior, an A-D-Tau who lives out of the house. Owns scissors. Talks with her hands.* Kelsey's dossier gains at `teter_exclusive`: *Finishes sentences on the day she said she would.* Dani's is unchanged (nothing Wes learns).

### 0.1 Meter caps and stat envelope

Caps as E3 §0.1: romance meters 30 (S3 award stops `caroline.bond/tension/trust` 18, `ruthann.bond` 13); other 0-N meters 20; `wes.want` ±12 (clamp); `wes.belief` ±5 (S3 window 1-3; untouched here); `wes.temper` no award, no blow. **`kelsey.bond` stop for E4: 12. `kelsey.trust` stop: 11. `kelsey.family` stop: 2. `dani.anger` stop: 7.** The engine does not clamp: every `fx` is written with its clamp (`if (s[x] || 0) < N`).

| Stat | In (canon save) | E4 movement | Out (canon expectation) |
|---|---|---|---|
| kelsey.bond | 8 | +1 the word (fixed) · +2 the night (fixed) · +1 Lindsay's kitchen (fixed); clamp 12 | **12** |
| kelsey.trust | 7 | +3 "You should know about Hannah" (fixed) · +1 on `kStopWho:'named'` · +1 on `numbersTold:'now'`; clamp 11 | **11** (10 at the least) |
| kelsey.family | 0 | +1 `lindsayVet` (fixed) · +1 on `lindsayTrim:'yes'`; clamp 2 | **1-2** |
| kelsey.ledger | 1 | +1 `everyDoor` (fixed) · +1 on `studyCard:'wk'` | **3** (2 on `ka`) |
| caroline.bond | 15 | +1 at Wells (fixed; clamp 18) | **16** |
| caroline.trust / tension / jealous | 16 / 17 / 10 | none (the correction is owed, not a gift; jealous moves by cutaway only, and E4 has none) | 16 / 17 / 10 |
| calls.count | 14 | +7 | **21** |
| dani.anger | 4 | +1 the binder and the thank-you (fixed) · +2 "In a relationship" (`cut_lobby`, fixed); clamp 7 | **7** |
| dani.trust / bond | 16 / 11 | none | 16 / 11 |
| hannah.line / bond / count | 14 / 14 / 4 | none | same |
| cole.thaw | 7 | porch: +1 fixed · gym: +1 on `coleWait:'waited'` or `'church'`; clamp 9 | **8** |
| lambda.standing | 8 | +1 after the room (fixed) | **9** |
| lot.odds | 6 | +1 when the arrears are cured (fixed) | **7** |
| tack.bond | 14 | +1 on `room25:'watch'` · +1 on `last212:'jar'`; clamp 16 | 14-16 |
| colin.bond | 10 | +1 on `last212:'own'` | 10-11 |
| ruthann.bond | 10 | +1 the walk (fixed; clamp 13) | **11** |
| isaiah.bond | 10 | +1 "We're discussing it." (fixed) | **11** |
| brick.interest | 7 | +1 on `roomLook:'brick'` | 7-8 |
| wes.want | 8 | +1 fractions across a rice cooker (fixed; clamp 12) | **9** |
| wes.asks | 24 | none scripted | 24 |
| wes.exposure / belief / temper / temperFloor | 13 / 3 / 2 / 2 | none | same |
| reid.radar / whitney.interest / strickland.grudge | 7 / 8 / 13 | none (the tag is a fact, not a point) | same |

---

## 1. HOW THE SAVE BENDS THE BIBLE

1. **`stopTold:'said'`** (ruling 3). The exclusive talk is hers to finish. She has carried his sentence since Thursday the way she carried "Good."
2. **`immyLast:'phoned'`, `immyS3` 1.** Since he met Kelsey he has been with nobody. "Stopping" was one telephone call on Tue Jan 19. When Kelsey asks whether he had to tell somebody, the true answer is one person, by telephone, before the first match. (`e4c4_who`.)
3. **`immySaid:'like'`.** Monday across Lowell's table Immy opens with it: "Well? Would I like her?" The Caulaincourt is due; the transfer is on the flyleaf (E3 DON'T stinger).
4. **`hannahTold:'weird'`, Mondays.** One number goes out Monday at 5:20 AM and none after. On Sunday night hers is the first like. She does not text; it is not a Monday.
5. **`kAskedTwice:'historian'`.** Lindsay starts to ask what he's going to be; Kelsey stops her: "Don't. I asked twice. Third time he tells me." The tell is protected.
6. **`dockWhy:'kinder'`, `herMinute:'kept'`.** He has given Dani her minute whole. Tuesday and Thursday he goes on giving it. He says four words to her all week.
7. **`slyReply:'laugh'`.** Reid's picture is intact. Sunday he posts it on a wall. Wes may like the post or leave it; he may not build on it (CHEATING RULE; E5 tests it).
8. **`noraWhoK:'franklin'`.** Nora has kept it. Tuesday an envelope from her is in the package room: a darkroom print of Teddy's forearm. Sunday he tells Ellen himself before anything is on Facebook.
9. **`ruthShoes:'ride'`.** Ruth Ann, on the walk: "You asked once whether I needed a ride. I did not. I find I do not mind being walked."
10. **`jerseyNum:'8'`, `firstServe:'over'`.** Number eight; he serves overhand again and it is in. It does not help.
11. **Bible differences:** rulings 2-17. Also: the bible puts the Dani telling in his room; here it is on the walk back to Teter, after Dani has signed Kelsey out. The Ruth Ann estimation line is said Wednesday on the walk (the bible had it after Facebook). The bible's Wells major (bring her up / "It's boring") is a minor: Kelsey comes up on every road, because it is her idea and a user beat. Major 4 of the bible is replaced by `e4c3_word` and `e4c4_who`.

---

## 2. BRANCH MAP

```
cold_open → chapter_room (e4c1_room ★: plain / counsel / watch; three variants, one room)
→ porch_both (e4c8_where chosen here) → seminar_due → monday_call
→ dani_tuesday3 → teter_exclusive → wells_three → desk_likes
   └─ e4c8_where ★ ──┬─ gym ──→ cole_gym  (Wed 5:30 AM) ──┐   (canon expectation: gym)
                     └─ porch → cole_porch (Wed 12:05 PM) ─┤
lounge_union → wildermuth_second → ruth_walk → teter_lot
→ binder_thursday → floor_exchange → signout_walk → lindsay_kitchen
→ bank_saturday → bank_sunday → sunday_home → fb_official → cut_lobby → sunday_like → tag_scarf → end
```

- **Fork A (`e4c1_room`)**: one scene, three written answers, three written silences from Columbus; WATCH adds a stinger in `porch_both` and a variant in `monday_call`.
- **Fork B (`e4c8_where`)**: two scenes, one seen. **Porch:** `cole.thaw` 8 fixed, a boy in a parka writes it down [WDK], E5 has Cole unable to cross the street. **Gym:** nobody knows; whether he says "Twice." depends on what Wes does with the silence.
- Words on any one road: about 30.0k. Written total: about 31.3k (§6).

---

## 3. CHOICE INDEX

**Majors (13).** ★ = fork. ◆ = fixed consequence on every road. P = phone.

| # | id | Scene | Options (canon expectation first where one exists) | Flags / fx |
|---|---|---|---|---|
| 1 | `e4c1_room` ★ | chapter_room | PLAIN: "No, sir. And I'm the one who watches for it. I'd know first." **[canon expectation]** / COUNSEL: "I'd refer you to my letter of January fifth, sir. It says all I'm able to say." / THE WATCH: two sentences about a watch check | `room25:'plain'|'counsel'|'watch'`; `tack.bond` +1 on watch (clamp 16) |
| 2 | `e4c2_look` | chapter_room | While Colin tells 2007: look at Brick / look at the speakerphone | `roomLook:'brick'|'table'`; `brick.interest` +1 on brick; `colin2007Disclosed:true` ◆ |
| 3 | `e4c3_word` | teter_exclusive | "Girlfriend." / "You pick. You're the captain." / "Whatever comes after eight-nothing." | `kExclusive:true` ◆; `kWord:'girlfriend'|'captain'|'score'`; `kelsey.bond` +1 (fixed, clamp 12) |
| 4 | `e4c4_who` | teter_exclusive | "One person. I telephoned her that Tuesday." / "One person. Her name's Immy. She's in my Monday seminar. I telephoned her before the first match." | `kStopWho:'one'|'named'`; `kelsey.trust` +1 on named (clamp 11) |
| 5 | `e4c5_mondays` | teter_exclusive | Tell her about the numbers now / Leave the numbers for a day that isn't this one | `kKnowsHannah:true` ◆ (`kelsey.trust` +3, clamp 11); `numbersTold:'now'|'later'`; +1 trust on now (clamp 11) |
| 6 | `e4c6_witness` | wells_three | Sign it as always: W.K. / "Kelsey's the better witness." (K.A.) | `studyCard:'wk'|'ka'`; `kelsey.ledger` +1 on wk; `kMetCaroline:true`, `everyDoor:true` ◆ (`kelsey.ledger` +1 fixed; `caroline.bond` +1, clamp 18) |
| 7 | `e4c7_likes` | desk_likes | "Noted." / "So does the source." / 🔒 "Is that a problem?" | `deskLikes:'noted'|'source'`; `stmtCorrected:true` ◆ |
| 8 | `e4c8_where` ★ | porch_both | The SRSC, Wednesday, half past five, nobody there **[canon expectation]** / Zeta's walk, Wednesday noon, in front of his own house | `coleAskWhere:'gym'|'porch'`; porch: `cole.thaw` +1 (clamp 9) |
| 9 | `e4c9_silence` | cole_gym / cole_porch | Wait it out / "Owen's mother keeps a list. There's a column for who asked." / "You took my hand in a church." | `coleWait:'waited'|'column'|'church'`; gym: `cole.thaw` +1 on waited or church (clamp 9); `coleAsked:true` ◆; `coleSaid:'twice'|'once'` read from thaw ≥ 8 |
| 10 | `e4c10_binder` | binder_thursday | Stand beside her at the counter / Hang back by the mailboxes | `binderStood:'beside'|'back'`; `kSignedBinder:true`, `daniMetK:true`, `daniKnowsName:true` ◆; `dani.anger` +1 (clamp 7) |
| 11 | `e4c11_edit` ◆ | signout_walk | "That's Dani. We dated last semester. It didn't work out." / "That's Dani. She was my girlfriend, August to December. She ended it. We're friends, on her terms." / "Dani. We went out in the fall. It didn't work out, and she's been more than decent about it since." | `daniEdited:true`, `kKnowsDani:true` ◆; `daniEditHow:'short'|'terms'|'decent'` |
| 12 | `e4c12_tenth` | lindsay_kitchen | "Then I'd better keep up." / "I know. She told me the score." / "I'm not counting that one." | `lindsayVet:true` ◆ (`kelsey.family` +1, `kelsey.bond` +1, clamps 2 and 12); `lindsayLast:'keepup'|'score'|'nocount'` |
| 13 | `e4c13_212` | bank_sunday | His own: the last of the Chicago twenties and the cash machine in the Union / Pass Tack's seed jar / 🔒 Ask his father | `last212:'own'|'jar'`; `arrearsCured:true` ◆ (`lot.odds` +1); `colin.bond` +1 on own; `tack.bond` +1 on jar |

**Minors, inline and phone (12).**

| # | id | Scene | Options | Flag |
|---|---|---|---|---|
| m1 | `e4m1_shirt` | cold_open | The white one / The blue one his mother sent in August | `shirt25:'white'|'blue'` |
| m2 | `e4m2_first` P | cold_open | *"25"* / *"12"* / *"0"* | `numMon:'25'|'12'|'0'` |
| m3 | `e4m3_coat` | porch_both | "You stood there." / Hand Brick his coat and say nothing | `brickAfter:'said'|'coat'` |
| m4 | `e4m4_morrow` | seminar_due | Give it back: "I know." / "Renew me. I'm not done with it." | `morrowBack:'returned'|'renewed'` |
| m5 | `e4m5_caboose` P | wildermuth_second | *"hi captain."* / *"hi girlfriend."* / *"does the caboose get a vote"* | `kWordText:'captain'|'girlfriend'|'vote'` |
| m6 | `e4m6_upstairs` | wells_three | "Come up." / "It's three people and a ledger. You'll be bored in four minutes." | `wellsInvite:'up'|'warned'` (she comes up on both) |
| m7 | `e4m7_strong` | floor_exchange | Let Lincoln read the scorecard aloud / "Lincoln. Don't." | `lincScore:'read'|'spared'` |
| m8 | `e4m8_trim` | lindsay_kitchen | "Yes." / "Just the neck." | `lindsayTrim:'yes'|'neck'`; `kelsey.family` +1 on yes (clamp 2) |
| m9 | `e4m9_opener` | bank_saturday | "Sir, I'm a pledge at your chapter and I'm calling about the roof." / "Sir, do you remember what you owed the house in 1987?" / "Sir, I've got your name in a book." | `bankOpener:'roof'|'owed'|'book'` |
| m10 | `e4m10_status` P | fb_official | Change it himself / Wait for hers and confirm | `fbOfficialK:true`; `statusBy:'wes'|'kelsey'` |
| m11 | `e4m11_wall` P | fb_official | Like Reid's post / Leave it | `slyWall:'liked'|'left'` |
| m12 | `e4m12_kelsey` | sunday_home | "Her name's Kelsey." / "She's from Franklin. She's going to teach third grade." | `ellenKnowsK:true`; `ellenK:'name'|'room'` |

**Displayed and unavailable (2):** "Is that a problem?" (hint, bible: *She has told him what it is. A question would be asking her to say more than she can.*); "Ask his father." (hint: *He does not ask. That was settled in a garage.*). **No option is displayed, locked or otherwise, for the reason Dani ended it.**

**Budget check:** 13 majors (target 12-14) · 12 minors (target 9-12) · 2 forks (≥ 1) · 4 phone choices · 5 inline one-liners (m1, m3, m6, m7, m8). No stretch over 2,500 words without a decision. Ids `e4c1`…`e4c13`, `e4m1`…`e4m12`; every full id was checked against `s1e04.js` and `s2e04.js` (which already hold `e4c3_card`, `e4c4_immy`, `e4c9_numbers`, `e4m10_brick`, `e4m6_hannah` and others): none is reused.

---

## 4. SCENE BY SCENE

### `cold_open` — "A consultant's voice"
**Briscoe 4N-12 · Mon Jan 25, 6:55 AM · Wes, Isaiah · 1,100 words**

- In motion: Wes ironing a shirt on a towel on his desk with an iron borrowed from the fifth floor (Kristen's; it has a name on masking tape). Isaiah on his bed in practice gear, back from the SRSC, reading sample questions off an index card in a consultant's voice he has built from television. ("Mr. Kincaid. In your own words. Would you describe yourself as a *liability.*" "No." "Wrong. You say 'Not currently.' Makes 'em laugh.")
- **`e4m1_shirt`**: the white one / the blue one Ellen sent in August and he has never worn. Isaiah has a view either way. `shirt25`.
- Isaiah's clock radio is on, low: "Use Somebody."
- Then, without changing his voice at first: "Second item. We're discussing it." He has said "We'll discuss it." twice (Jan 18, Jan 19). He discusses it in five lines: Wes came in the front Friday and Saturday, so he told her. "Thursday." "How'd she take it." "She asked for a minute." Isaiah thinks. "Then give the girl her minute. Whole one. Don't narrate at her." He never says Dani's name. `isaiah.bond` +1.
- **sully**: *"twenty-eight."* Same back.
- **`e4m2_first` P**, 5:20 AM stamp shown as already sent, or sent now (writer's call; one thread only): the first Monday-only number to **hannah**. *"25"* (her: *"25. monday. see. it works."*) / *"12"* (her: *"12. of what. don't tell me. monday."*) / *"0"* (her: *"zero is a number. i checked. good luck with your monday."*). Never six; the six is not offered. `numMon`.
- He puts the form's coat on over the ironed shirt. The form is folded once, inside left, with the laminated card.
- Interior, one line, plain: twelve minutes, Colin had said. He had caught nine innings on less notice.

`log`: "A shirt, a number, a room at half past ten."
**Audit hooks:** Isaiah never names Dani; "Use Somebody" title once, no lyric; Hannah is lower-case and gets exactly one number this week; no weather.

### `chapter_room` — "In the Room" — **TIER-1 · set piece**
**The Lambda Nu chapter room · Mon Jan 25, 10:30 AM · Wes, Colin, Brick, Todd Fehr†, Dale Purvis (speakerphone), a woman from the insurer† (speakerphone, unnamed) · 2,600 words + about 500 of variant text**

- The room itself: he has never been in it with the lights on. It is a room: a long oak table, thirty-one chairs, one of them not put away since the sixteenth (Sully counted it). Nothing ritual is shown or described; the windows are just windows by day. Fehr is twenty-four, in a suit bought for this job, with a binder and a rental Impala's key on the table beside a gray conference telephone with three legs.
- Fehr shakes hands like a man who was taught how last summer. "Todd's fine." Wes says "Mr. Fehr" once anyway.
- Purvis on the speaker, as on Jan 8: "Mr. Kincaid." Level, not unkind, a man reading from a file he has read. He recites what they have: the member's letter of January fifth, signed for on the seventh; no reply, because the office does not reply until it rules. "This isn't a hearing. Nobody's under oath. I'm told you have twelve minutes and I intend to use nine."
- Three questions of form (name; class; does he confirm the letter is his: "Every word." "Including the last clause?" "Especially that one."). The last clause is the pin: *I will give you my pin back myself.* He has no pin. Nobody says so.
- **The one question, verbatim:** "Is there anything in the matter you've described that presents a current risk to your chapter's members or guests?"
- **`e4c1_room` ★**
  - **PLAIN [canon expectation]:** "No, sir. And I'm the one who watches for it. I'd know first." Purvis: "That's a confident answer." "It's a job, sir. I've had it since I was seventeen." A pen, somewhere in Ohio. `room25:'plain'`.
  - **COUNSEL:** "I'd refer you to my letter of January fifth, sir. It says all I'm able to say." Purvis: "It does. I've read it four times. I was hoping for a fifth sentence." "Most people need one." (Her line from Jan 4, in his mouth, unattributed.) `room25:'counsel'`.
  - **THE WATCH:** "There's a man in this house who asks me 'Watch check,' sir, most days. I say 'On.' If I ever can't say it, he'll know before you do, and so will I." Purvis is silent for four seconds; the page counts them. "…Thank you." `room25:'watch'`; `tack.bond` +1.
- The woman from the insurer does not speak. A keyboard does.
- Fehr, reading: "Mr. Kincaid may step out." Colin: "He was on the rail when I heard what comes next. He can be in a chair when you do." Purvis: "What comes next?" Brick comes in from the hall in a collared shirt and sits down beside Colin. He has been standing out there since ten.
- **Colin discloses 2007**, in his own order, as the chapter's to say (E1: "Then it's ours to say. Not his."). Facts, each from SERIES_CANON §5 #39 and no others: fall of 2007; a pledge stopped breathing at about two in the morning in this house's basement; a brother drove him to Bloomington Hospital and told the nurse the boy had been drinking alone; the boy recovered and lives in Fort Wayne; the brother is in this room and is the chapter's new member educator; from August until November eighth of this year a member of another chapter on this campus used his knowledge of that night to obtain this chapter's arrears, its roster and the national's letter. "I have the name and I have the telephone it was done on. I'll give you both in writing when you ask in writing." Reid's name is not in it. Strickland's name is not spoken aloud.
- **`e4c2_look`**: while Colin talks, look at Brick (his hands are flat on the oak; he looks back once, and it costs him) / look at the speakerphone (three legs, a red light; Ohio breathing). `roomLook`.
- Purvis: "Another organization." "Yes." "…Hm." Nothing more. (The page does not connect it to the email. The player may.)
- **The woman from the insurer speaks once, verbatim:** "Thank you. We don't usually get told."
- Fehr closes the binder. Nothing is decided. "You'll hear from Columbus. I don't know when. I'd tell you if I knew. I'm twenty-four." He takes the telephone's legs off and puts them in a case made for them.
- `lambda.standing` +1 (9). `colin2007Disclosed:true`.

`log`: "Twelve minutes. One question."
**Audit hooks:** no "Athletic Board," no hearing, no lawyer, no statement of Indiana law; no word from Q9's four sentences is altered; nothing sealed (no JRD, no June, no note); Strickland unnamed aloud; the insurer woman has one line; Wes's "since I was seventeen" names no event; the room is never described as a ritual space; "abeyance" may be said by Purvis once.

### `porch_both` — "It's usually both"
**The Lambda Nu porch and walk · Mon Jan 25, 11:05 AM · Wes, Colin, Brick, Tack; Fehr leaving · 900 words**

- Fehr puts the binder on the Impala's passenger seat and belts it. He drives away. Across Jordan a pledge in a parka on Zeta's porch has a clipboard on his knee; he writes for about as long as it takes to copy a licence plate. (Unnamed. One sentence. Nobody on this porch looks.)
- Brick, coat over his arm. **`e4m3_coat`**: "You stood there." (Brick: "I sat. He stood. I want that right.") / hand him the coat and say nothing (Brick puts it on like a man being let go home). `brickAfter`.
- Tack, on the step with seeds: "Watch check." "On." "They ask you anything hard?" On PLAIN/COUNSEL: "One thing." "You answer it?" "Yes." "Then that's the mornin'." **On WATCH (stinger):** Colin comes out with the back of his hand written on. "Purvis stayed on after you left. He asked who asks you." He looks at Tack. "I said a senior. A veteran. He said, 'Keep him.'" Tack spits a shell. "I ain't a pet."
- Wes, to Colin: "Was that good or bad?" Colin, the green receipt's man: **"It's usually both."**
- Then Colin, the next thing on the back of his hand: Julie Renner telephoned the house. Franklin Hall has Owen down for Wednesday the third. "He told his mother somebody gets asked first. She says that's yours. She wrote it in a column."
- **`e4c8_where` ★** (Wes decides where he will ask Cole): the SRSC, Wednesday, half past five, where Cole lifts before anyone is up **[canon expectation]** / Zeta's walk, Wednesday at noon, in front of his own house, "standing up" the loud way. `coleAskWhere`. (Tack, on porch: "That's a lot of windows." On gym: "That's a lot of nobody." He approves of neither out loud.)

`log`: "Fehr drove off. Cole gets asked Wednesday."
**Audit hooks:** the parka is not named (Hutch is unnamed on every page); Owen's condition from Jan 8 ("Cole gets asked first") is quoted right; Colin says nothing about the note or June.

### `seminar_due` — "The library is a woman from Madison"
**Ballantine, the seminar room · Mon Jan 25, 4:20 PM (after the session) · Wes, Immy, Lowell · 1,100 words**

- The seminar on its proper day: Vilna, the ice hill, the pay chests. Immy has done the reading alone and is insufferable about it, as promised, and good. Two minutes of it on the page, in summary and three lines.
- Lowell hands back nothing this week. Passing Wes's chair he looks at the coat, the left side, and says only, "Still folded." He goes.
- Immy, across the table, bag over her head like a bandolier: **"Well? Would I like her?"** "Yes." "Damn." Then: "It is the twenty-fifth. I am the library."
- **`e4m4_morrow`**: give it back, "I know." (She weighs it. "And unread." "Four hundred and thirty." "I said I would not take it unread. I am taking it. Note that the library may break its own rules; it is the only privilege of the office." She finds her bus transfer on the flyleaf. "You moved my bookmark." "It wasn't holding anything up." "…No. That's clean." `morrowBack:'returned'`) / "Renew me. I'm not done with it." ("With the book." "With the book." She pencils *FEB 22* under *JAN 25* on the DISCARD slip. "The library extends. The library does not approve." `morrowBack:'renewed'`).
- Her exit line, both roads: "The eleventh stands, Kincaid. It is a date. It is not an invitation." Boots, two at a time.

`log`: "The book was due."
**Audit hooks:** nothing flirtatious from him; she ends it herself; no mention of Kelsey's name (Immy does not have it); the 11th is not explained.

### `monday_call` — "Nine minutes and a silver service" — **TIER-1 (W/C)**
**Briscoe north stairs, the step with the penny · Read's east stair (heard) · Mon Jan 25, 11:20 PM · call #15, nine minutes · 800 words**

- Opening runner: "The desk has nine minutes and a silver service." (An alumnae tea on Thursday; she has been set to polish. "It is told it polishes well. You see the difficulty.")
- She has the date: "A man came from Columbus today with a binder. The desk is told he belted it into a car." "Who told the desk?" "A boy on a porch with a highlighter wrote down a rental. He writes down a great deal. I am shown it at dinner as though it were his needlepoint." (She knows of the clipboard; she does not know what else is on it.)
- He reports the room in the desk's form, by `room25`:
  - plain: "They asked if I was a risk. I said no, and that I'd know first." "Would you." "Yes." "Entered without amendment."
  - counsel: "I gave them the letter again." "Four sentences. And did they want a fifth?" "He said he'd hoped for one." "People do. Do not write it for them."
  - watch: "I told them about the watch." A beat he can hear. "To three strangers." "Two sentences." "The desk had it in rather more, and was not a stranger." Then, lightly: "It is checking whether it minds. It does not. Enter that it checked."
- "And the ruling?" "It's usually both." "That is Mr. Ambrose. He ought to be paid by the word; he would be very rich or very poor."
- Session Three stands for Tuesday, nine. He does not say Kelsey may come; he does not know it.
- "That is nine. Good night, Kincaid." / "Good night, Whitlock." The clasp. *8:51* on the card (she rounds up).

`log`: "Call fifteen."
**Audit hooks:** surnames; no touch possible; one laugh at least; she does not ask after Kelsey (the file has what it requires); `calls.count` +1 → 15.

### `dani_tuesday3` — "That's the whole job" — **TIER-1 (Dani)**
**Briscoe front desk · Tue Jan 26, 4:20 PM · Wes, Dani · 600 words**

- He comes in by the front. She is on the stool in the fleece with the binder squared and Pike's papers under the stapler. She does not look up. **"Hi, Carmel."** It is the old words at a new pitch: level, complete, closed.
- A pink package slip comes across the counter under two fingers, already filled in, already initialed *D.C.* He signs. She goes into the package room and comes back with a stiff envelope, Carmel postmark, Nora's capitals. She sets it on the counter and takes her hand away before his gets there.
- He says: "Thanks, Dani." She says: "Next." There is nobody behind him. She hears it, and lets it stand.
- He honors the minute. He does not ask about Ray's interview, the tooth, or regionals. The narration says plainly that he wants to and that wanting to is not the same as being asked.
- Upstairs, the envelope: a darkroom print, eight by ten, of Teddy's forearm: **30-17** and **KELSY?** in ballpoint, and on the back in purple marker: *tax: one fact. — N.K.* (He owes Nora a fact. He pays it Sunday.)

`log`: "Hi, Carmel. Next."
**Audit hooks:** four words from him; no Jan 8 line; no "sorry"; she does not ask the name and does not have it yet; Tuesdays four to eight (guardrail 14).

### `teter_exclusive` — "The rest of that sentence" — **TIER-1 (Kelsey) · romance**
**Teter, her room · Tue Jan 26, 5:45-8:50 PM · Wes, Kelsey · 2,700 words; explicit for no more than 900**

- The door. He has read the note this time: two orange Gatorades and a box of Cheez-Its from the C-store downstairs at Briscoe, in the bag, with the receipt. She looks at the bag longer than a bag deserves. **"You *got* me snacks."** The receipt goes in the shoebox marked STUBS. Bree, by text read aloud: *"tables till 10. room's yours. DO NOT TOUCH MY TAPE"*.
- She is cross-legged on the loft in the Grizzly Cubs T-shirt. "How was your Monday? You had a thing with a shirt." "It's a pile thing. My house's national asked me one question about it. I answered." "Did you answer good?" "I answered true." "That why Sully's got a pin and you've got a shovel?" "Yes." She looks at him the way she reads a rotation. "Okay. Pile. I don't ask twice on pile stuff. Pile's different."
- **The rest of the sentence.** "Okay. It's Tuesday. I'm awake." She has it ready and says it all at once: he said he's not seeing anybody else; she isn't either, she wasn't, and she would like that to be a rule and not a coincidence. "It's a rule." A slow grin comes up. **"And you told me before I asked. In a hallway. With a hair dryer going. *Scoreboard.*"** She gives him the point: "That's yours. Don't get used to it."
- "So what's the word. I like a word on a thing." **`e4c3_word`**: "Girlfriend." (she says it back to hear it: "Girlfriend. *Boyfriend.* Okay. That's so dumb. I love it.") / "You pick. You're the captain." ("Captain picks girlfriend. Unanimous. One abstention, and it was the sock.") / "Whatever comes after eight-nothing." ("*Nine*-nothing is what comes after, bud. But the other thing's girlfriend."). `kExclusive:true`; `kelsey.bond` +1.
- Her one question. "Did you have to, like, tell somebody? Or was it just a policy." **`e4c4_who`**: "One person. I telephoned her that Tuesday." / the same with a name and a place: Immy, his Monday seminar, a telephone call before the first match. On either: "Nothing after I met you." She nods once. On named: "You *called.* On a phone. With your voice." "Yes." "Nobody does that." `kelsey.trust` +1.
- **"You should know about Hannah." [U]** His own start; she has not asked. Fixed content, plain, in this order: his girlfriend through most of high school, three years; she ended it in July; over Christmas break at home they were seeing each other again, not together, and both knew it; it had stopped. "When'd it stop?" "January eighth." "A week before I beat you." "Yes." Her name is Hannah Reyes; she is in Forest; nursing; she is training to be an EMT. She had a rule that if either of them was seeing somebody it was off for good; "I told her about you Saturday. She closed it herself. Out loud." "She said it out loud?" "'Forever, no appeal.' She wrote the rule." It is nothing to worry about and he didn't want her finding it out sideways.
  - Kelsey: "Okay." A long look. **"Most guys would've let me find a hair tie. Thank you."** `kKnowsHannah:true`; `kelsey.trust` +3 (clamp 11).
  - **`e4c5_mondays`**: tell her the numbers now ("One more thing. I text her a number on Monday mornings. It means I'm okay. It used to be every day. She made it Mondays when I told her about you." Kelsey, slowly: "She did that for *me?* She doesn't know me." "She said mornings were yours." "…Okay, I like her. I'm a little mad about it." `numbersTold:'now'`, trust +1) / leave the numbers for a day that isn't this one (nothing is said; `numbersTold:'later'`; E5 owes it).
- **The map.** She pulls her knees up, the way she did for the rules. "So. Map update. I said I'd tell you when it changed. It changed." A finger: **"Mouths are a yes. All the way down. Mine and yours. Tonight, if you want."** A second: **"Sex is still a not yet. Still not a no. I'm closer, and I'm telling you I'm closer so you don't have to wonder."** A third: "And it's not a prize for the Hannah thing. I decided Sunday. In church, kind of. The Hannah thing just made me right."
- **The night** (heat 4; explicit, frank, funny; the light on because she wants it on; both 18; nobody steers past her sheet):
  - Everything comes off for the first time, and she is the one who notices: "Huh. That's all of us." The watch stays on; she says so.
  - "You first. I went first last time. There's a rotation." He goes down on her. She coaches for about a minute, exactly as she did with his hand ("Up. No, *my* up. There. *There,* you live there"), laughs once out loud when her knee finds the bruise on his forehead and apologizes to the bruise, and then the commentary gives out a word at a time. She comes with her heel dug into the quilt and both hands in his hair, astonished again, and thanks him, and is teased for it.
  - Hers. She says "Hi" to it, which is now a tradition. She is curious and competitive and entirely unembarrassed; she looks up at him once to check the call; he says her name. He warns her. She makes her own decision about that, and afterward gives an honest review ("Huh. Okay. Salty. I've had worse Gatorade."), and they are both laughing too hard to be graceful.
  - **Her line, held by her.** Later, lying along him with nothing between them, she moves, and he is hard again against her, and for about four seconds it is one decision away. She stops it herself, with her forehead on his, breathing. **"Not yet. Oh my *gosh.* I want to. Put that on the record, I *want* to. Not yet."** "Okay." "*Okay.* He says okay." Then, to the ceiling: "It's a great sheet. I hate her. Who wrote this." He does not ask, and does not test it; it is not in him to. They finish each other with their hands, easily, the way they already know how.
- After. Her head on his arm; she is counting. "That's, like, twenty-two–three." "Three?" "Snacks, the phone call, and before-I-asked. You're on the board, bud."
- She writes a third Post-it for the door, purple, dated 1/26: *MAP UPDATED.*
- Interior, one sentence, sincere, never corrected: *He thought it was the first time in his life he had been asked for a thing he had already done.*
- 8:40: she is pulling on jeans. "I'm walking you to your thing. I want to see the famous study group."
- `kelsey.bond` +2 (fixed, clamp 12).

`log`: "Exclusive, and a word for it. She knows about Hannah."
**Audit hooks:** both 18 and adult in body and speech; oral both ways, hands, no intercourse, no attempt at it by him; the line is drawn and held by her, in her words, with a laugh; no consent formula, no "are you sure"; **no reference by either to any experience before college**; no comparison to Hannah, Dani, Immy or Caroline in dialogue or interior; "exclusive" may be said once, by her, as a joke about coupons; faith is one clause ("in church, kind of"); `pastIt` not touched; Dani, the desk and the calls are not mentioned; the Hannah facts match SERIES_CANON (three years, July, Jan 8, Forest, the rule verbatim "forever, no appeal"); "bud"/"rookie" only.

### `wells_three` — "You thanked every door" — **TIER-1 (W/C; Kelsey present) · set piece**
**Herman B Wells Library, the fourth-floor table in bound periodicals; the west stair · Tue Jan 26, 9:10-10:25 PM · Wes, Kelsey, Caroline, Lincoln · 2,400 words**

- The foot of the west stair. **`e4m6_upstairs`**: "Come up." / "It's three people and a ledger. You'll be bored in four minutes." ("I've got four minutes.") She comes up on both. `wellsInvite`.
- The table: three chairs; the fourth still faces its wall; the ballast still hums (Lincoln has had a reply from the library and it is unsatisfactory). His folder: **SESSION 3 (SPRING) — TUESDAY, RESTORED.** She is there already: camel coat, the gold lamb on the cardigan collar an inch back from the point, a legal pad headed SESSION 3, grey under the eyes (stated once, as a fact of her face).
- "Kincaid." "Whitlock." Ten minutes late; she does not mention the ten.
- Lincoln rises. **"The quorum recognizes a guest."** Then, scrupulous: "The guest is also my captain. I declare the conflict." (On `warned`, Kelsey: "He said I'd be bored in four minutes. I'm timing it." Caroline: "Then we have four minutes. Mr. Zhou, strike the agenda.")
- **Caroline stands.** She does not stand for people. A real handshake, and then her other hand over it. "Caroline Whitlock." "Kelsey Arnett! Hi!" A half second in which Caroline looks at her the way she reads a page she already knows. Then, **verbatim: "You thanked every door."**
  - "…What?" "Recruitment. I was behind you at nineteen houses. On the way out, every time. The door had one to itself. I counted." **"You *saw* that?"** Kelsey is astonished, pink, delighted. "Oh my gosh. My sister says I do it to elevators." "Do you?" "…Yes."
  - Caroline's mouth: the laugh gets as far as it did over the forehead on Thursday, and this time some of it is let out. It is not the honk. It is a real, short, public laugh, and Wes has heard her give it to nobody but Bernie.
  - `kMetCaroline:true`, `everyDoor:true`; `kelsey.ledger` +1 ◆; `caroline.bond` +1 (clamp 18).
- **Three minutes, and they are funny together.** About his volleyball: Kelsey does the ball finding his forehead, with sound; Lincoln: "He lay down."; Caroline: "I was told there was a seam. I asked to have it kept out of the sun." About paddles: "We have to sand a sunflower. Mine looks like a hubcap." "Mine is a lamb. It looks like a lamb. I am told that is to my credit and I cannot see how." About the chain at Caroline's collar, which Kelsey spots as a pledge would: "Is that a lavalier? Whose?" "Zeta Chi. Reid Halloran." "Oh! Everybody knows him. He's, like, the mayor." "He would like that very much. I shan't tell him."
- **Ruling 10, on the page and unremarked:** in these three minutes Caroline says "I" and never "the desk"; Wes says "I" and never "the source." The narration notes only that he has now heard her say "I" five times at this table, which is five more than in January.
- Kelsey, who misses nothing small: "Wait. You guys call each other by your last names? Like cops?" Caroline: "Mr. Zhou keeps minutes. A surname is easier to minute." Lincoln: "It is true." "What am I in the minutes?" Lincoln reads: "Guest. Arnett, K. Strong audience."
- **The card.** Caroline takes the buff card out of the handbook early tonight. "If the guest will forgive a formality. My house wants my hours witnessed." **`e4c6_witness`**: sign as always (**W.K.**, in the box for the twenty-sixth, under the one for the twenty-first, with Kelsey leaning on his shoulder to watch: "That's so official. You're her *witness.*" `studyCard:'wk'`; `kelsey.ledger` +1) / "Kelsey's the better witness." (Caroline, after exactly the time it takes to weigh a comma: "Miss Arnett is eligible. She is a guest of the building, not of the session." Kelsey prints **K.A.** with a flourish she then regrets. Caroline reads the two letters for as long as two letters take, and the handbook shuts. `studyCard:'ka'`.)
- 9:25. Kelsey has a house thing: "We have a song. There's a *sunflower song.* Bye, study group! Thank you!" She thanks the table. She and Wes go out by the west stair, and on the way she thanks the fire door, quietly, out of habit, as it closes. At the table a pen has stopped, and starts again when the door has finished.
- **The west stair, third-floor landing.** Kelsey, verbatim spine: **"Oh, I *like* her. She's so tired, though. Is she okay? She's like a really nice clock."** "She's a pledge. They've got her polishing silver." "And you sign her hours. That's a nice thing. That's a nice thing to do for a person." She kisses him on the landing, once, properly, and goes down two at a time. "Don't be late for your own study group, boyfriend." (or the word the player chose.)
- Interior, one sentence, sincere (§4.4): *He was glad of it; a man's friend ought to like his girlfriend, and here was the proof that he had two good ones.*
- **Back at the table.** He sits. She does not look up. **"Twenty," she says, to the pad. "The desk has amended its count."** The register is back, and nobody says that it was gone.
- Then work, and it is real: Kelley, chapter four, a delivery van that Lincoln has now depreciated three ways; her songs ("There are eleven. The desk has four notes. It is told the notes are the right four."). She says nothing else about Kelsey at the table. At 10:25 the coat goes on, every button; "Mr. Zhou." "Ma'am." "Kincaid." "Whitlock." The east stair.
- Lincoln, on the west stair with the thermos: "I have scored it. Strong audience. Strong guest." Then: "You good?" "Yeah." "They good?" "Yeah." "Okay." He has made it plural and does not explain.

`log`: "Kelsey met the study group. Nineteen doors, and one more."
**Audit hooks:** a yard apart; no touch between Wes and Caroline; surnames; four in the room and then three; **no pause, look or line from Caroline that undercuts Kelsey** (guardrail 5): the stopped pen is fondness and is paid by "Twenty."; the laugh is not the honk; no desk register while Kelsey is present; Caroline never asks Kelsey a question about Wes; no mention of the calls, CORRECTIONS DESK, the Statement or the file in Kelsey's hearing; "grey under the eyes" is the only note on her fatigue and is not explained; the card has boxes and initials only, no times.

### `desk_likes` — "More convenient not to" — **TIER-1 (W/C)**
**Briscoe north stairs · Read's east stair (heard) · Wed Jan 27, 12:50 AM · call #16, six minutes · 700 words**

- Ten to one. Not an hour she has used. He is on the step with the penny before it rings, and does not ask himself why he came down early.
- "The desk has six minutes and no silver. It was relieved of the silver at midnight by a girl who wept on a fork."
- A laugh first: "Miss Arnett thanked the fourth-floor door. The desk then observed her, from the east window, thank a bus." "She does that." "It pulled away rather tenderly, I thought."
- **He files first (ruling 11).** "Correction. A statement filed on the twenty-second reported no determination as to status. A determination has been made. As of tonight." Three seconds. **"Received.** What is the term of art?" He gives the word the player chose (`kWord`): "Girlfriend." / "The captain picked 'girlfriend.'" / "It's what comes after eight-nothing. Girlfriend." "Entered. The desk had inferred as much from the manner in which Miss Arnett stood beside a chair." `stmtCorrected:true`.
- Then, on her own motion, level and quick, **verbatim: "Statement. The desk likes her. The desk finds it would have been more convenient not to."**
- **`e4c7_likes`**:
  - **"Noted."** → **"It is not noted. It is merely true. Good night, Kincaid."** (verbatim.) `deskLikes:'noted'`.
  - **"So does the source."** → "The desk had gathered. It was in the minutes. …It is merely true, Kincaid. Both halves. Good night." `deskLikes:'source'`.
  - 🔒 **"Is that a problem?"** Hint: *She has told him what it is. A question would be asking her to say more than she can.*
- As the line closes, under her window on the stair, a car goes by with its radio up: "Need You Now." Neither of them says anything about it; it is there and then it is not.
- He hears wit. Interior (§4.4), one sentence, at his own valuation: *It was the driest thing she had said all week, and he took it upstairs with him the way a man takes a good line home.*
- *5:47* on the card.

`log`: "Call sixteen. The desk likes her."
**Audit hooks:** the two Statement sentences and the reply are verbatim; no kiss, no confession, no "are you happy"; "Good night, Kincaid" is hers and last; the song is titled once, never quoted, never remarked on (it was an album out that day and a single since August); no narration explains "convenient"; `caroline.jealous` does not move; `calls.count` +1 → 16.

### `cole_gym` — "Standing up" (GYM road; canon expectation)
**SRSC, the free weights · Wed Jan 27, 5:30 AM · Wes, Cole; Isaiah at the far basket · 1,300 words**

- 5:15: Wes under the basket, rebounding for Isaiah, who is on form shooting and says "Don't narrate" before Wes has said anything. **sully**: *"thirty."* Same back.
- Cole Mahler is at the rack by the mirrors, alone, where he has been every morning since January so that nobody in his own house watches him lift. He sees Wes cross the floor and racks the bar and stands up before Wes gets there. That is how it is done: both of them on their feet.
- "Owen's going to the Dean. Franklin Hall, a week from today. He said you get asked first. I'm asking."
- A long look at the mirror, not at Wes. **"…What do you want me to say?"** **"I'm not going to tell you that."** (Fixed.)
- A silence. **`e4c9_silence`**: wait it out (he counts; he gets to nineteen; `coleWait:'waited'`, `cole.thaw` +1) / "Owen's mother keeps a list. There's a column on it for who asked." (Cole: "Jesus." It is the truth and it lands like a bill. `coleWait:'column'`) / "You took my hand in a church." (Cole: "In front of my mother." "Yes." `coleWait:'church'`, `cole.thaw` +1). Clamp 9.
- Then, read from `cole.thaw`: at 8, **"I said call. Twice."** At 7, **"I said call. Once that I'm sure of."** Wes: **"Then say that."** `coleSaid`.
- "They'll know it was me. My house." "Yes." "I get my pin in three weeks." "I know." Cole puts a plate back on the tree, carefully, the way his father would file something. **"I'll go."** Then, not looking: "Don't thank me. I didn't do it standing up the first time." `coleAsked:true`.
- Isaiah, when Wes comes back under the basket, has seen all of it and says a third: "That the brother's brother?" "Yes." "Hm. Rebound."

`log`: "Asked Cole at the SRSC. He'll go."
**Audit hooks:** Wes never tells him what to say; no mention of Grant by name from Wes; nobody else is in the room; Cole knows nothing of Nora or a photograph (sealed); "three weeks," not ten days.

### `cole_porch` — "Standing up" (PORCH road)
**Jordan Avenue, the walk in front of Zeta Chi · Wed Jan 27, 12:05 PM · Wes, Cole; pledges; a boy in a parka · 1,300 words**

- Noon. Zeta pledges are carrying folding chairs up the steps in a line. Wes stops at the foot of the walk and does not put a foot on it: a man in abeyance at another house's kerb. Cole sees him, sets his chairs down, and comes all the way out to the public sidewalk. He does not ask Wes up. Both standing, in daylight, under forty windows.
- The same exchange as `cole_gym` through **"I'm not going to tell you that."** and **`e4c9_silence`** (same three options; here `cole.thaw` +1 is fixed by the place, so every option reads 8).
- **"I said call. Twice."** He says it a little louder than he needs to. A pledge on the steps turns his head. **"Then say that."** "I get my pin in three weeks." "I know." **"I'll go."** `coleAsked:true`, `coleSaid:'twice'`.
- Cole picks up his chairs and goes back up his own walk at exactly the speed he came down it.
- **Stinger [WDK], camera only:** the boy in the parka on the porch rail turns a page of the clipboard and writes: ***Wed. K. at our walk w/ Mahler. 12:07. 4 min.*** Wes is already crossing Jordan.

`log`: "Asked Cole in front of his own house. He'll go."
**Audit hooks:** Wes does not step onto Zeta property; Strickland and Reid are not present; the parka is unnamed; the note is seen by the player only.

### `lounge_union` — "A tablet named like that"
**Briscoe 4 North lounge · Wed Jan 27, 9:00 PM · the floor · 800 words**

- The lounge television has the President coming down an aisle shaking hands. Lincoln has moved the Haiti can to the top of the set so that it is in the shot. Tanner wants the other channel.
- Naveen and Juice are not watching. They are arguing about the thing announced that afternoon in California: a tablet, with a name Juice cannot say without laughing and Naveen cannot defend without a slideshow. ("It's a big phone." "It's a laptop that quit." "It's the future." "It's a *pad,* Naveen. They named it a pad.") No prices, no quotes from the stage.
- Lincoln, to Wes, as the applause starts on the screen: "In my country this speech is shorter. I do not say better."
- One sentence, narration only: the desk had rung at ten past six, five minutes, between her dinner and a house full of women being marched in front of a television. (`calls.count` +1 → 17. No quoted speech; group A owns her words.)
- He is in number eight under his coat. He leaves at twenty past for a court.

`log`: none.
**Audit hooks:** the President is "the President," unnamed and unquoted; the product is described and may be named once by Juice; no political position is put in Wes's mouth (`wes.politics` untouched); no weather.

### `wildermuth_second` — "A close two-one" — **TIER-1 (Kelsey)**
**Wildermuth · Wed Jan 27, 3:15 PM (text) and 9:40-10:45 PM · NOTORIOUS D.I.G. · 1,700 words**

- 3:15 PM, **kelsey**: *"hi boyfriend. that's a word now. the caboose has a boyfriend. travis is gonna be SO weird"*. **`e4m5_caboose` P**: *"hi captain."* (*"that's CAPTAIN GIRLFRIEND"*) / *"hi girlfriend."* (*"ok i screamed. bree's mad"*) / *"does the caboose get a vote"* (*"the caboose IS the vote"*). `kWordText`.
- The gym. Sky-blue shirts. Before the first serve she calls it: "Team meeting. He's my boyfriend. That's the whole meeting. Hit at him harder." Bree: "Treaty's amended." Sully, in the brace, to Teo: "Thirty days and Carmel's got a girlfriend. Big week for the program." Teo writes it in the book under OTHER BUSINESS. Ruth Ann says, "I had noted it," and goes to the service line.
- The match: a loss, two games to one, to six people in matching headbands† who play as though it is owed them. Wes serves overhand and it is in, twice, and it does not matter. Ruth Ann's underhand run stops at seven when somebody finally reads it. Kelsey dives for a ball she cannot reach and reaches it and it still is not enough. She never blames anyone on the floor.
- **Then she is unbearable for exactly an hour** (it is on the gym clock): a recount of the third game point by point, a net cord she intends to write to someone about, the self-called lines, the headbands. Shayna: "She does this. It has a timer." At the hour she stops, looks at the scorebook, and says, "Okay. A *close* two-one." and is funny again, as if a switch had been thrown.
- She sends him off: "Walk my sixth home. Then come lose to me at something else."
- (Later, one paragraph, no scene: Teter, Bree in her own bed across the tape by treaty; he sleeps there, in a T-shirt; nothing is dramatized.)

`log`: "Lost the second match. She announced you."
**Audit hooks:** no league facts, bracket or fee; no blame from her; Ruth Ann without contractions; Sully's "thirty" matches his morning number; no opponent named (Pratt is E6's); no Caroline on the page.

### `ruth_walk` — "The way that does not keep accounts"
**Wildermuth to Read · Wed Jan 27, 10:55 PM · Wes, Ruth Ann · 700 words**

- She has Bernie's shoes by the laces. They walk at her pace, which is quicker than his.
- "You asked once whether I needed a ride. I did not. I find I do not mind being walked." A half second late: "That is not a contraction. That is a concession."
- About the loss: "I was read. It took them seven. I will serve differently next week and I will not tell you how."
- **Her line about Kelsey, verbatim:** **"She is kind in the way that does not keep accounts. I would be careful with a person like that. I do not mean careful the way you are with your hands."** He asks what she does mean. "I have said the amount I had. If there is more I will find you."
- Read's door. She does not say good night; she says, "Wednesday." and goes in. `ruthann.bond` +1 (11).

`log`: "Walked Ruth Ann to Read."
**Audit hooks:** no contractions, ever; never unkind; she does not say Caroline's name, the count, or the stair; no ice or snow on the path; nothing about "the amount" as a number (three is E8's).

### `teter_lot` — "By the card" — **TIER-1 (Kelsey group; `breeCar` plant)**
**The Teter lot; the Briscoe lot · Thu Jan 28, 6:30-7:10 AM · Wes, Bree · 700 words**

- He comes out the side door. Bree Novak is in her Civic with the hood of her coat up, turning the key. It clicks. She opens at a bakery counter† at seven, three mornings a week, and this is one. "Don't," she says, to the car.
- "Give me twenty minutes." He walks to Briscoe, quickly, comes back in the Accord, and takes the new cables out of the well. Jim's card is rubber-banded to them. He does it in the order the card says, and does not shut his own engine off (rule five on another card; the page does not say so).
- It turns over. Bree, through the window: "Does Kels know you can do this?" "It's a card. My dad wrote it." "I'm telling her." "You don't have to." "I'm telling her *everything.* It's in the treaty."
- He drives back, parks, and goes into Briscoe by the front. **sully**: *"thirty-one."* He does not mention the car to Kelsey that day or any day. `breeCar:true`.

`log`: none.
**Audit hooks:** no snow, ice, berm or plow; cold and breath allowed; the cables are the Jan 2 ones; no line of Jim's card is quoted; Kelsey is asleep and not on the page.

### `binder_thursday` — "Sign for it" — **TIER-1 (Dani)**
**Briscoe front desk · Thu Jan 28, 7:30 PM · Wes, Kelsey, Bree, Shayna, Dani; Lincoln as host of record · 1,300 words**

- Lincoln's motion has come due: **4 NORTH / EXCHANGE (INFORMAL)**. Three guests in sky blue come in out of the dark behind Wes, loud. Dani is on the stool. It is not her night. "Trevor's got a practical. Tuesdays is mine. This one's money." She says that to Lincoln, who has come down with a typed guest list.
- **`e4c10_binder`**: stand beside Kelsey at the counter / hang back by the mailboxes (Kelsey waves him over: "Host signs too, bud." Dani, to the binder: "Host signs."). `binderStood`.
- **Dani and Kelsey. She is warm, and it is real, and it costs her nothing she lets anyone see.** Spine, verbatim where quoted:
  - Kelsey: "Hi! Is this where I sign? I've never been in this one." Dani: **"Right there, hon. Guest prints. Host prints. Your ID goes on the nail till you're out. You get it back. I ain't lost one yet."**
  - Kelsey, signing: "I love your pen. Is the red one for mistakes?" **"It's for audits."** "That's a mistake pen with a job." Dani laughs. It is a real one, short, and she looks as if it got out past her.
  - Dani turns the binder round and reads it, as she reads every line: *Guest: K. Arnett. Host: W. Kincaid, 4N-12.* **"Arnett. Two T's. Okay."** She has the name now. Wes watches her have it. Nothing in her face does anything.
  - She opens the drawer on her side, takes out a peppermint, and puts it on the counter in front of Kelsey. **"For the stairs. Elevator's slow."** There is no bowl. There has never been a bowl. They are hers.
  - **"You need anything in this building, a vacuum, a light bulb, somebody bein' loud, you come down here and you ask for Dani."** Kelsey: **"Thank you, Dani!"** She means it with her whole face. Bree and Shayna get the same instructions and no peppermint.
- **Wes gets nothing.** She does not look at him. She does not say "Carmel"; she has not said it once since they came through the door, and he understands, a beat late, that she is not going to say it in front of this girl. The pen is turned toward him by its cap. He prints his name. He says nothing, because he was told not to, and because there is nothing he could say across this counter that would not be for himself.
- Kelsey thanks the inner door on the way through. Dani hears that too.
- `kSignedBinder:true`, `daniMetK:true`, `daniKnowsName:true`; `dani.anger` +1 (clamp 7).

`log`: "Kelsey signed Dani's book."
**Audit hooks:** Dani is kind to Kelsey in every line and never arch, never appraising aloud, never "so you're the one"; she asks Kelsey nothing about Wes; no Jan 8 line, no slip, no indictment, no "sorry"; **"Carmel" is not said in this scene**; Wes speaks no word to Dani; Dani's interior is not entered; a covered Thursday is said to be covered (guardrail 14); Kelsey does not learn who Dani is here.

### `floor_exchange` — "Strong audience"
**Briscoe 4 North: the lounge, 4N-12, Lincoln and Naveen's room · Thu Jan 28, 8:00-10:45 PM · the floor, Kelsey, Bree, Shayna · 1,500 words**

- Lincoln's agenda is taped to the lounge door. Item one: rice (both cookers; jasmine and a second kind he will not name until it is judged). Item two: Halo. Item three: OTHER.
- Halo: Tanner, of Kelsey, at once: "Mine. She's on mine." She has never held the controller and announces her own deaths in the third person ("Arnett has walked into a wall. Arnett is looking at the sky."). Tanner loses with her and has the best night he has had since October. Juice and Naveen resume the tablet. Sully keeps a count of Kelsey's deaths and stops at forty out of respect. Teo logs three guests HELD and, at the end, RETURNED.
- Kristen comes down from five for rice and looks Kelsey over like a notice board. To Wes, on her way out, with her bowl: "Front's open, I see." (The third meaning of that sentence. He says, "I know.")
- **Isaiah and Kelsey.** He asks what she's in school for. "Elementary ed." **"Elementary? Okay. Okay."** He is secondary, math. They are off: third grade is where fractions start, she says, and that's where you lose them or you don't. "That's where I got lost," Isaiah says. "Got found in seventh. A man with a overhead projector." "Mrs. Dunlap. Room nine." They talk for ten minutes across a rice cooker like two people in the same trade. Wes has a controller in his hands and has stopped playing. Isaiah looks at him once over her head, and does not say "We'll discuss it." `wes.want` +1 (clamp 12).
- Interior, one sentence: *He listened the way he used to listen to pitchers talk to each other, from behind the plate, with the mask down.*
- **`e4m7_strong`**: Lincoln's scorecard for the guest (categories: ARRIVAL, RICE, CONDUCT UNDER FIRE, GRATITUDE): let him read it aloud ("Gratitude: she thanked the cooker. Both of them. **Strong audience.**" Kelsey takes a bow) / "Lincoln. Don't." (he folds it once and gives it to her instead, as a certificate). `lincScore`.
- 10:45. She puts two dollars in the Haiti can and makes her own stroke.

`log`: "The floor met Kelsey. Strong audience."
**Audit hooks:** nobody on the floor says Dani's name, "desk girl" or anything about last semester in Kelsey's hearing (Kristen's line is to Wes and is opaque); Isaiah does not out the teaching want; "Teach." is neither said nor displayed; no drinking on the floor; nothing in 4N-12 shows the laminated card or the correction in his wallet.

### `signout_walk` — "Is it weird, me signing her book?" — **TIER-1 (Kelsey) · [U] the Dani telling**
**The Briscoe lobby, then the walk to Teter · Thu Jan 28, 10:50-11:25 PM · Wes, Kelsey; Dani at the desk · 1,200 words**

- The sign-out, brief. Dani takes Kelsey's ID off the nail and hands it across with the time already written. **"Get home safe, hon."** A second peppermint, for the road. To Bree and Shayna: "Night, ladies." To Wes: the binder, turned. He prints the time. That is all.
- Outside, Bree and Shayna go ahead on purpose. Kelsey has the peppermint in her cheek. "Okay, I *love* the desk girl. She gave me one out of her own drawer. I saw. There's no bowl." Then, because she reads a room faster than he does: "She didn't look at you once. Is that a you thing or a her thing?"
- **He tells her [U].** He has had it since last Thursday on a dock, when he was asked whether she knew. **`e4c11_edit` ◆**, three phrasings, each true, each complete as far as it goes:
  - "That's Dani. We dated last semester. It didn't work out." (`short`)
  - "That's Dani. She was my girlfriend, August to December. She ended it. We're friends, on her terms." (`terms`)
  - "Dani. We went out in the fall. It didn't work out, and she's been more than decent about it since." (`decent`)
  - `daniEdited:true`, `kKnowsDani:true`.
- Kelsey stops walking. "Oh." Then: "*Oh.* And she was that nice to me." "She would be." "Does she know I'm— does she know who I was, when I walked in?" "She knew there was somebody. I told her a week ago, before I'd told you about her. That's the wrong order. She read your name off the book tonight." Kelsey takes that in. "So I signed in at your ex-girlfriend's desk and told her I loved her pen." "It's a good pen."
- **"Is it weird, me signing her book?"** **"She'd tell you if it was."** **"Okay."**
- Then Kelsey decides something, visibly, the way she goes up for a ball: "I'm gonna be nice to her. Not weird nice. Regular nice." "Regular's right." "And I'm keeping the wrapper." It goes in her coat pocket for the shoebox.
- She takes his hand and they catch up to the others. She is on to the next thing inside ten steps: Friday, three o'clock, and whether he owns a shirt with a collar that is not the one from Monday.
- At the Teter door: "Linds is gonna text you. Do not be weird. She asks ten things and the tenth one's about me and nobody knows what it is."
- 11:20, walking back, a number he does not have: **verbatim, *"this is lindsay arnett. kelsey's sister. i'm a senior and i own scissors. friday at 3. she'll give you the address."***
- One sentence, narration only: the desk rang at a quarter past twelve, seven minutes. (`calls.count` +1 → 18.)

`log`: "Told Kelsey about Dani."
**Audit hooks:** **no reason is given, asked for, hinted, displayed or locked; the narration does not say that one is missing, does not say what she did not ask, and does not look ahead** (guardrail 11; DECISIONS "don't wink"); nothing he says is false ("It didn't work out" is the DECISIONS wording); Kelsey is not suspicious and is not written as incurious: she asks the questions a person who trusts him asks; Caroline is not mentioned or thought of; Dani says no word to Wes; `honesty.gap` gains `daniEdited` silently.

### `lindsay_kitchen` — "I talk with my hands" — **TIER-1 (Kelsey) · [U] the sister**
**A rented house south of Third Street† · Fri Jan 29, 3:00 PM · Wes, Kelsey, Lindsay · 2,000 words**

- Four seniors live here; three are out. A kitchen chair stands on a bedsheet on the linoleum. A mirror is propped against the toaster. Lindsay Arnett is twenty-two, as tall as her sister and louder in a lower register, in a sweatshirt with letters on it that have been washed nearly off. "I'm not licensed. I'm just good. Sit."
- She has cut half her house's hair for ten dollars a head since sophomore year. She is an A-D-Tau who lives out; she left the room in recruitment when her sister's name came up and has stayed out of her pledgeship since. "This is the one thing I'm not staying out of." She has PT school applications on the refrigerator under a magnet shaped like Indiana.
- The cape goes on. Kelsey is on the counter eating Lindsay's cereal out of the box.
- **Ten questions, with a comb in her teeth**, quick; his answers are his (plain, "ma'am" once and corrected: "I'm twenty-two. Say it again and I take an ear."):
  1. Where's he from. (Carmel. "Of course you are.")
  2. What's his dad do. (A surgeon. Bones. "And he lets you play volleyball?")
  3. How many of them. (Five. He's third. "A *middle.* Kels, you got a middle.")
  4. Why Lambda Nu. (**"They read." "God help us."**)
  5. What he's going to do with accounting. Kelsey, mouth full: **"Don't. I asked twice. Third time he tells me."** Lindsay looks at her sister, then at him in the mirror, and skips it. "Fine. Five's a pass."
  6. Does he go to church. (At Christmas, with his family. "That's an answer. That's a real answer.")
  7. What would his mother say about him. ("That I'm eating." "Are you?" "Yes.")
  8. Has he met the dog. (Peyton. Not yet. "The dog decides. I'm just the prelim.")
  9. What's he bad at. ("Volleyball." Kelsey: "He's *improving.*" "He took one off the face, Linds." "I heard. Mom heard. Mamaw heard.")
  10. The scissors stop. **"You know my sister has never once in her life been the one who liked somebody more."** It is not a question. Kelsey has gone still on the counter with the cereal box against her chest.
- **`e4c12_tenth`**: "Then I'd better keep up." / "I know. She told me the score." / "I'm not counting that one." `lindsayLast`. On each, Kelsey says nothing at all, which for her is a paragraph; on `nocount` she puts the box down.
- Lindsay looks at him in the mirror for about a second. **"Oh, he's cute. Kels. He's *cute.*"** **"I *know.*"**
- Then, scissors up: **"You need a trim. Hold still. I talk with my hands."** **`e4m8_trim`**: "Yes." (`lindsayTrim:'yes'`; `kelsey.family` +1; she talks with her hands; it is visibly uneven over the left ear and stays that way through E7) / "Just the neck." (she does the neck and looks at the rest with open regret).
- He tries to pay. "Ten dollars is for people I don't have opinions about."
- She has telephoned Franklin before he is down the porch steps; he hears it through the storm door: **"He says ma'am, he answers what you ask him, and he let me near his ears."** A pause. "No, Mom, a *Kincaid.* With a K."
- `lindsayVet:true`; `kelsey.family` +1; `kelsey.bond` +1 (clamps 2 and 12).

`log`: "Vetted in a kitchen chair."
**Audit hooks:** Lindsay likes him at once and says so; she does not raise abeyance, Dani, Hannah or Caroline; no speech about money or class; "exercise science" is not named as a program; no satire of Franklin or church; the brothers are named only by Kelsey and only in passing; the address is not given.

### `bank_saturday` — "A book from 1987"
**The Lambda Nu dining room and front room · Sat Jan 30 (no clock on the card) · Drew, Colin, Tack, Brick, Strand, Sully, Teo, brothers; Lincoln; Wes · 1,300 words**

- The arrears are $6,410 and the date is tomorrow. Drew has a 1987 alumni directory with a broken spine, a legal pad of who has already been called this decade, and eleven brothers and one non-brother on their own cell phones around the dining table. Lincoln runs the spreadsheet on a laptop for a fee payable in rice ("Net thirty"). Tack, to Wes, at the door: **"Abeyance don't cover dialin', Catcher. Sit."**
- Somebody's phone, on hold with a law office in Evansville, is playing "Bad Romance" as hold music. Nobody can explain it. Strand conducts.
- **`e4m9_opener`**: three ways to begin a cold call to a man who graduated before you were born (table above). `bankOpener`. Drew grades each.
- **Wes's fourth call is Fort Wayne.** A man who pledged in the fall of 1962†. He listens to the whole pitch and says, "Son, are the letters still up?" "Yes, sir. They were down for a week in November. They're back." "The N. Look at the N for me." Wes walks the phone out to the porch and looks up. "What am I looking for?" "It leans. About a degree. I carved it. I was the only one with a steady hand and I'd had two beers." It leans. He has passed under it since August. The man gives fifty dollars and asks to be telephoned when there is a class to initiate.
- The front room has the game on, at Illinois. IU has been down thirteen and has come all the way back; with a minute left they are down four, and tie it at the line at seventy. The dining room stops dialing. Four and a fraction seconds; a drive; a floater at the horn. **72-70.** Nobody says anything. Drew: "Phones." Nobody can talk about it, so they talk to alumni.
- Running total on Lincoln's screen at the end of the day: $4,905.
- One sentence: the desk rang near midnight from a house where forty men had gone quiet at once; six minutes. (`calls.count` +1 → 20, with Friday's below.)

`log`: "A phone bank. The N leans."
**Audit hooks:** 72-70, at Illinois, a last-second basket, IU back from thirteen down and tied at seventy: nothing else about the game; no player, coach or arena named; no tip time; "Bad Romance" titled once; the Fort Wayne man is unnamed; no one on the Lambda side says "June," "JRD" or "note"; Wes dials as a pledge and says so.

### `bank_sunday` — "The last two hundred and twelve"
**The Lambda Nu dining room · Sun Jan 31, 3:40-4:30 PM · the same · 1,200 words**

- **4:00 PM. $6,198.** The directory is finished; the legal pad is finished; Drew has telephoned a man in Tucson twice by accident. Two hundred and twelve dollars. Colin is standing with a certified-mail envelope already addressed.
- **`e4c13_212`**:
  - **His own.** The last four of the Chicago twenties out of the laminated card's pocket, and the rest from the cash machine in the Union, a ten-minute walk each way. He puts it on the table in front of Drew. Colin: "You're not initiated." "I can count." Colin writes him a receipt on the back of his own hand and then, thinking better of it, on paper. `last212:'own'`; `colin.bond` +1.
  - **Tack's seed jar.** Tack empties the sunflower seeds onto a plate and sends the jar round the table. Ones, a five, Lincoln's two quarters ("I am not a member. I am a creditor."). It comes back at two hundred. Tack puts in the twelve. `last212:'jar'`; `tack.bond` +1.
  - 🔒 **Ask his father.** *He does not ask. That was settled in a garage.*
- **Cured to the dollar.** Drew says the number aloud twice. Colin seals the envelope and walks it to the box himself. `arrearsCured:true`; `lot.odds` +1 (7).
- Brick, at the far end, has made forty-one calls and says so to nobody. Sully: "thirty-four" was this morning's; he has been here both days.
- Tack, on the porch after, looking up: "Leans, huh." "A degree." "Good. Means a man did it."

`log`: "Cured, to the dollar."
**Audit hooks:** 6,198 + 212 = 6,410; no reply from Columbus is implied; nothing sealed; the twenties are the Jan 2 ones.

### `sunday_home` — "A Kelsey?"
**Briscoe north stairs · HOME (landline) · Sun Jan 31, 7:00 PM · Wes; Teddy, Ellen; Jim in the room · 800 words**

- Teddy first, on the kitchen cord: he saw the floater and is not discussing it. "Tell Isaiah it wasn't his fault. He wasn't even in." Then, lower: "Is Kelsy with a Y or an E-Y."
- He pays Nora's tax through Teddy: one fact. "She announces herself in the third person." Nora, off the line: "ok." Then, nearer: "that's a good one."
- Ellen. He has decided to tell her before anything is on a wall. "Mom. I'm seeing somebody." A grading pen is put down. **"A Kelsey?"** (Teddy's arm has been in her kitchen for a week.) **`e4m12_kelsey`**: "Her name's Kelsey." / "She's from Franklin. She's going to teach third grade." On the second, a pause he can hear his mother have, as a teacher. "Is she." `ellenKnowsK:true`.
- Ellen: "Is she kind?" "She thanks doors." "Then bring her a Sunday. Not this one. I want notice." In the room behind her, Jim: "Hm." Teddy, shouting: "THAT'S FIVE."
- Ellen does not ask about Dani or Hannah. She says, "Eat something," and gives the telephone back to an eleven-year-old.

`log`: "Told Mom."
**Audit hooks:** Jim has one syllable; nothing about the form, History or teaching; "that spring" is not said; Ellen's "a Sunday" sets up Feb 28 without dating it.

### `fb_official` — "In a relationship"
**Briscoe 4N-12 · Sun Jan 31, 10:40 PM – Mon 12:05 AM · Wes; the phone layer · 1,000 words**

- **`e4m10_status` P**: change it himself (a request goes to her; she confirms in eleven seconds) / wait for hers (it arrives at 10:41 with *"CONFIRM IT COWARD"* by text). `fbOfficialK:true`; `statusBy`.
- `fb2009`: ***Wes Kincaid is in a relationship with Kelsey Arnett.*** Her profile picture is a girl in a yellow scarf, laughing at whoever is holding the camera.
- The likes come in an order, and the order is the scene: **Hannah Reyes**, first, inside a minute (no text; it is not a Monday); **Nora Kincaid**, comment: *"ok."*; Teo; **Sully**, comment: *"sixteen days. i counted for you"*; Bree Novak: *"TREATY AMENDED"*; **Lindsay Arnett**: *"he's cute. i checked."*; Maggie: *"!!! call me"*; Connor; and what looks like most of a pledge class in sky blue.
- On his wall, where everyone can read it, **Reid Halloran: *"you sly dog."*** **`e4m11_wall` P**: like it / leave it. `slyWall`. (Either way he writes nothing under it. Interior, one line: it was a friendly thing to write and it was about a picture he had not drawn.)
- **12:04 AM.** He is looking at her wall, not his. Under the same sentence on Kelsey's side: ***Caroline Whitlock and 52 others like this.*** He and Caroline Whitlock are not friends on Facebook, and are not now. **kelsey**, 12:05: *"CAROLINE LIKED IT. your study girl. i friended her tuesday, she took like a day. she's so formal i love her"*.
- He puts the phone face up on the desk and goes down to the stairs.

`log`: "Facebook official."
**Audit hooks:** no redesign depicted; Wes and Caroline remain un-friended (S2E06 page); Dani does not like, comment or appear here; Hannah does not text; Ellen is not on Facebook; no photograph of Wes and Kelsey together is posted; the like count is a number, not a list.

### `cut_lobby` — "Two short" — **TIER-1 (Dani) · cutaway · exterior only**
**Briscoe lobby · Sun Jan 31, 11:10 PM · Dani · 120 words at most**

- The lobby computer by the mailboxes, the one with the sticky space bar. Dani, in her coat, off shift, logged in. A blue page. One line of it.
- She reads it. She logs out properly, as she always does, and waits for the screen to say so.
- She goes behind the counter, opens her drawer, and counts the peppermints. She is two short. She shuts the drawer.
- The slip stays in her coat.
- `dani.anger` +2 (clamp 7). No face, no thought, no word.

**Audit hooks:** exterior only; the line on the screen is not quoted; she does not like it; nothing here says what she will do or when.

### `sunday_like` — "A public act" — **TIER-1 (W/C)**
**Briscoe north stairs · Read's east stair (heard) · Mon Feb 1, 12:10 AM (entered as Sunday's) · call #21, seven minutes · 700 words**

- One paragraph of retrospect, his, before it rings (this is where the week's other calls live): Wednesday at ten past six, five minutes, before a president; Thursday at a quarter past twelve, seven, with an alumnae tea still on her hands ("It is told it pours well. It poured."); Friday at half past eleven, eight, when he reported a haircut and she said, "Then the source has been vetted. The desk knows a vetting. They begin with tea and end with scissors."; Saturday near midnight, six, from a house where forty men had gone silent at once, "and the desk timed it: four seconds, which for that house is a retreat." (`calls.count` reaches 20 before this call.)
- It rings. "The desk has seven minutes and has put the duster down."
- **"Item. The desk has liked a thing in public. At four minutes past twelve, on Miss Arnett's wall, where it is a friend. It notes that it is not one on the source's, and that this is by design and not by oversight."** "Whose design?" "The desk's. The design has an expiry. The desk will say when."
- "Mr. Halloran has written on a wall. He was very pleased with the phrase. He has used it at two dinners."
- He reports the week's corrections: cured, to the dollar; an N that leans a degree; a mother who said "A Kelsey?" She takes each. On the N: "Then it has been wrong since 1962 and nobody has issued a correction. The desk admires the restraint."
- "The file on Arnett comma Kelsey has four lines. The desk mentions it so that the source need not wonder." "What are they?" "It is a file, Kincaid."
- "That is seven. Good night, Kincaid." / "Good night, Whitlock." The clasp. *6:55.*
- He sits a minute. The penny is heads up.

`log`: "Call twenty-one."
**Audit hooks:** she gives no reason that names her house's rule (he does not know it exists); nothing about Reid's "cover" reading is said by either; no birthday mentioned (Feb 3 is E5's); surnames; one laugh at least; `calls.count` = 21 exactly at the end on every road.

### `tag_scarf` — "A Friday" — tag · cutaway · exterior only
**Zeta Chi, the trophy room · Mon Feb 1, 12:40 AM · Garrett Strickland, alone · 250 words**

- A laptop on the long table under the cases. A blue page: a wall, and on it three words in lower case from his own social chair. Above that, a relationship line, and a thumbnail: a girl in a yellow scarf.
- He looks at it for as long as it takes. He is never loud; he does not smile.
- He pulls a clipboard across the table and turns back to a Friday. A line in a pledge's capitals: *Fri. LN exch. w/ ADT. K. on walk w/ blonde, yellow scarf. 12:02.* He uncaps a pen and writes two words beside it, small, in a different hand. The camera reads them: ***Arnett, Kelsey.***
- He caps the pen. He does not turn to Monday.
- **New fact: he has matched the scarf to a name.**
- Card: *END OF EPISODE FOUR. Next: "Worth It."*

**Audit hooks:** the clipboard line is verbatim from S3E02's tag; he does not read or reach *Mon. H's girl out 1:41* (E7); Reid is not in the room; no line of dialogue.

---

## 5. CARRY-FORWARD FOR E5 ("Worth It", Mon Feb 1 – Sun Feb 7)

### 5.1 Flags out

| Flag | Values | Set in | Read by |
|---|---|---|---|
| `shirt25` | white / blue | cold_open | colour only |
| `numMon` | 25 / 12 / 0 | cold_open | E5 Monday number text |
| `room25` | plain / counsel / watch | chapter_room | E5 (Dani's Tuesday reads how he answers when asked plainly), E8 ruling prose, finale |
| `roomLook` | brick / table | chapter_room | E6 Brick |
| `colin2007Disclosed` | true | chapter_room | E6, E8 (what Columbus knows; the leak's use) |
| `brickAfter` | said / coat | porch_both | E6 |
| `coleAskWhere` ★ | gym / porch | porch_both | E5 (porch: Cole cannot cross the street), E7 (the clipboard line exists only on porch) |
| `coleWait`, `coleSaid`, `coleAsked` | waited / column / church; twice / once; true | cole_* | E5 Franklin Hall, Thu Feb 4 |
| `morrowBack` | returned / renewed | seminar_due | E5 seminar; renewed is due Feb 22 |
| `kExclusive`, `kWord`, `kWordText` | true; girlfriend / captain / score; captain / girlfriend / vote | teter_exclusive, wildermuth_second | every Kelsey scene after |
| `kStopWho` | one / named | teter_exclusive | E5 (on `named`, Kelsey knows the name Immy and that she is in his Monday seminar) |
| `kKnowsHannah`, `numbersTold` | true; now / later | teter_exclusive | E5: on `later` the Monday numbers are owed and Monday Feb 1 is the first one sent as her boyfriend |
| `kMetCaroline`, `everyDoor`, `kFriendedC` | true | wells_three, fb_official | E5 birthday week, E7 |
| `studyCard` | wk / ka | wells_three | E7 (what the card shows); `kelsey.ledger` |
| `wellsInvite` | up / warned | wells_three | colour |
| `stmtCorrected`, `deskLikes` | true; noted / source | desk_likes | E5 calls |
| `breeCar` | true | teter_lot | E5 "worth it" line (a jump start) |
| `binderStood`, `kSignedBinder`, `daniMetK`, `daniKnowsName` | beside / back; true | binder_thursday | E5 Dani, Tue Feb 2 |
| `daniEdited`, `daniEditHow`, `kKnowsDani` | true; short / terms / decent | signout_walk | E5 (`honesty.gap`), E7, finale |
| `lincScore` | read / spared | floor_exchange | colour |
| `lindsayVet`, `lindsayLast`, `lindsayTrim` | true; keepup / score / nocount; yes / neck | lindsay_kitchen | E5 (the ear), E6 Franklin |
| `bankOpener`, `last212`, `arrearsCured` | roof / owed / book; own / jar; true | bank_* | E6, E8 |
| `ellenKnowsK`, `ellenK` | true; name / room | sunday_home | E7 home Sunday (Feb 28) |
| `fbOfficialK`, `statusBy`, `slyWall` | true; wes / kelsey; liked / left | fb_official | E5 Reid (the wrong-picture test) |
| `ruthAccounts` | true | ruth_walk | E8 |
| `scarfMatched` | true | tag_scarf | E7 |

**Collision statement.** Every flag name above was checked against the 655 names in the saves and against `game/episodes/*.js`: none exists. In particular the new status flag is **`fbOfficialK`**, because `fbOfficial:true` is still on the save from the Dani status of S2 and must not be reused or cleared. Choice ids do not reuse any `e4c*`/`e4m*` id from `s1e04.js` or `s2e04.js`. **Counters deliberately incremented, by name:** `calls.count` (+7, to 21); `kelsey.ledger` (+1 or +2); `wes.asks` is read but not incremented this episode. `honesty.gap` is a derived read of `daniEdited`, not a stored counter.

### 5.2 Stat line out (canon expectation: plain; named; now; wk; noted; gym, waited; beside; short; keepup; yes; own)

kelsey.bond 12 · kelsey.trust 11 · kelsey.family 2 · kelsey.ledger 3 · caroline.bond 16 · caroline.trust 16 · caroline.tension 17 · caroline.jealous 10 · calls.count 21 · dani.anger 7 · dani.trust 16 · hannah.line 14 · cole.thaw 8 · lambda.standing 9 · lot.odds 7 · tack.bond 14 · colin.bond 11 · ruthann.bond 11 · isaiah.bond 11 · brick.interest 7 · wes.want 9 · wes.asks 24 · wes.exposure 13 · wes.belief 3 · wes.temper 2 · reid.radar 7 · whitney.interest 8 · strickland.grudge 13.

### 5.3 Who knows what, after E4 (check every later page against this)

| Person | Now knows | Still does not know |
|---|---|---|
| **Kelsey** | Hannah (name, three years, July, break, Jan 8, Forest, the closed rule); on `now`, the Monday numbers; that he telephoned one person on Jan 19 (on `named`: Immy, Monday seminar); that Dani at the Briscoe desk was last semester's girlfriend and that it "didn't work out"; that Dani knew of her before she knew of Dani; Caroline as the study group, a K-Rho pledge lavaliered to Reid Halloran, who saw her thank doors; the W.K. card; "a pile thing" his national asked one question about | why Dani ended it; that there are calls, a desk, a Statement, a file; the stairs; the word "abeyance"; the event at seventeen; what he wants to be; Reid's picture of her as cover |
| **Dani** | the name Arnett (read off the binder), the face, the thanked door; the Facebook line; that Kelsey is kind | whether Kelsey knows who she is (she does, from 11 PM Thursday; Dani has not been told); anything about Caroline beyond S2 |
| **Caroline** | Kelsey in person; "girlfriend," filed by him; the haircut; the cure; the N | Hannah's Mondays; Immy; that he told Kelsey about Dani; anything of Tuesday at Teter |
| **Hannah** | the Facebook line (she liked it first) | the name's owner in person; nothing new by text |
| **Immy** | "Yes" (she would like her) | the name |
| **Ellen / Jim / Teddy / Nora** | a Kelsey, from Franklin (on `room`: third grade); Nora has one fact | Dani's ending; the room on Monday (he did not report it home) |
| **Lindsay / Pam Arnett** | him, in a chair; ma'am; the ears | abeyance; Dani; Hannah |
| **Reid** | "a new one" who is official; his own reading, posted | that the reading is wrong |
| **Strickland** | the scarf has a name | *Mon. H's girl out 1:41* as a line that matters (E7) |
| **Cole** | that Owen goes Feb 3 and he has said he will go Feb 4 | the photograph (sealed) |
| **Columbus (Purvis, Fehr, the insurer)** | his one answer; the 2007 matter and that another chapter used it | names, until asked in writing |
| **Wes** | everything above that he was in the room for | the K-Rho no-association rule; Ruth Ann's count; Hutch's notes (including, on porch, the one about him); what Dani did at the lobby computer; the tag |

### 5.4 Dated promises

- **Mon Feb 1**: a Monday number to Hannah; the seminar (on `renewed`, the book rides to Feb 22).
- **Tue Feb 2**: Dani's shift, four to eight. "I'll come find you" is still hers to spend; E5 is when she does.
- **Wed Feb 3**: Owen at Franklin Hall. Caroline's birthday (she turns nineteen; not mentioned in E4). Match three, 9:40 PM; Ruth Ann will serve differently.
- **Thu Feb 4**: Cole at Franklin Hall.
- **Thu Feb 11**: Immy's date, undisclosed ("It is a date. It is not an invitation.").
- "A Sunday" at home for Kelsey, with notice (Ellen). The dog decides (Lindsay).
- The Fort Wayne alumnus is to be telephoned when there is a class to initiate.
- "The design has an expiry. The desk will say when." (the un-friending; S4).

### 5.5 Open items for the room

1. **E5's "worth it" line must be adapted:** Bree tells Kelsey he *jumped* her car and never said so.
2. **`callsKnown`** is E5's: Kelsey learns there are nightly calls. The E4 page is built so that nothing he has said to her is contradicted by it; check the E5 telling against `signout_walk` and `wells_three`.
3. **`numbersTold:'later'`** must be paid in E5, before the first Monday number of February if possible.
4. **The teaching tell** remains open (E6 or E8). `floor_exchange` is its plant; Kelsey's "Third time he tells me." is on the page twice now.
5. **Reid's picture** (`slyWall`): E5 tests whether Wes lets the cover reading stand to Reid's face.
6. **Dani** has the name and seven on the meter. E5: she comes to find him. The reason he did not give Kelsey is not E5's to deliver unless the bible says so; do not move it.
7. **Weather** for any later week must be verified or left off, as here.

---

## 6. WORD TARGETS

Bible §10: 30-31k for E4; chapter room 2.5k, exclusive night 2.5k, Wells 2.2k.

| Scene | Words | Scene | Words |
|---|---|---|---|
| cold_open | 1,100 | teter_lot | 700 |
| chapter_room | 2,600 + 500 variants | binder_thursday | 1,300 |
| porch_both | 900 | floor_exchange | 1,500 |
| seminar_due | 1,100 | signout_walk | 1,200 |
| monday_call | 800 | lindsay_kitchen | 2,000 |
| dani_tuesday3 | 600 | bank_saturday | 1,300 |
| teter_exclusive | 2,700 | bank_sunday | 1,200 |
| wells_three | 2,400 | sunday_home | 800 |
| desk_likes | 700 | fb_official | 1,000 |
| cole_gym / cole_porch | 1,300 each | cut_lobby | 120 |
| lounge_union | 800 | sunday_like | 700 |
| wildermuth_second | 1,700 | tag_scarf | 250 |
| ruth_walk | 700 | | |

**Written: about 31,300. On one road: about 30,000.** The three set pieces run 100-200 over the bible's figures by design (the room carries three answers; the night carries the Hannah telling; Wells carries a fourth person). Explicit prose in `teter_exclusive`: 900 words at most.

---

## 7. ERA AND PHONE NOTES

- **January 2010.** Wes: iPhone 3GS (iMessage does not exist; green SMS). Caroline, Reid: BlackBerry. Everyone else in the header: flip phones; Kelsey's texts are lower case with capitals for volume; Lindsay punctuates; Nora and Hannah are lower case; Sully spells his numbers.
- **Calls** are voice, on the Briscoe north stairs, the step with the penny. Her end is Read's east stair with a motion-timer light. A card with elapsed time closes each call scene.
- **Facebook (`fb2009`)**: walls, "is in a relationship with," "likes this," a confirmation request for relationship status, friend requests that sit pending. No Timeline, no reactions, no tagging of a relationship in photographs, no Messenger app. The Briscoe lobby has a shared computer.
- **The State of the Union** is on a lounge television with a cable box; nobody streams it. **The tablet** announced that afternoon has no price, date or spec on the page.
- **The phone bank** is cell phones and a printed 1987 directory; a laptop spreadsheet; a certified-mail envelope; a cash machine, not an app.
- **The front desk**: a paper guest binder, ID on a nail, pink package slips, a red pen.
- No GPS directions, no rideshare, no smartphone camera moments from flip-phone owners; Nora's photograph is a darkroom print sent by post.
- Jumper cables and a card in Jim's hand; no roadside app.

---

## 8. NEEDLE-DROPS

| Scene (date) | Song | Released | Use |
|---|---|---|---|
| cold_open (Jan 25) | "Use Somebody" — Kings of Leon | 2008 (M) | Isaiah's clock radio; title once |
| desk_likes (Jan 27, 12:50 AM) | "Need You Now" — Lady Antebellum | single 2009; album Jan 26, 2010 (V) | a passing car under her stair window; title once; unremarked |
| bank_saturday (Jan 30) | "Bad Romance" — Lady Gaga | 2009 (M) | a law office's hold music; title once |

V = verified this round. M = from memory, safely before the scene date; confirm before ship or cut. No lyric is quoted anywhere. Kelsey's "sunflower song" is the house's own and has no words on the page.

---

## 9. VERIFIED CALENDAR

| Fact | Status | On the page |
|---|---|---|
| Jan 25, 2010 is a Monday; Jan 31 a Sunday; Feb 1 a Monday | V | all scene dates |
| State of the Union, Wed Jan 27, 2010, evening (9 PM Eastern) | V | `lounge_union`, "the President," unnamed, unquoted |
| A tablet computer announced Jan 27, 2010 | V | `lounge_union`, as an argument |
| Illinois 72, Indiana 70, Sat Jan 30, 2010, at Illinois; IU down thirteen, came back, tied at 70 on free throws in the last minute, lost on a basket at the horn after an inbound with about four seconds left | V | `bank_saturday`: those facts only; no names |
| Tip time and arena name, Jan 30 | **U** | not stated; the card for `bank_saturday` carries no clock |
| Bloomington weather, Jan 25-31, 2010 | **U** (the snow-data and athletics hosts could not be fetched: `www.nohrsc.noaa.gov`, `iuhoosiers.com` are not on this environment's allowed list) | **no weather anywhere**; "cold" and breath only |
| "Need You Now" album release Jan 26, 2010 | V | `desk_likes` |
| Super Bowl XLIV is Feb 7 (Colts) | carried from E3 | not on the page in E4 except Teddy's arm (30-17, already aired) |
| Dani's shift Tuesdays four to eight; Thursday is a covered shift | canon | said as covered on the page |
| Co-rec matches Wednesdays 9:40 PM | E3 page | `wildermuth_second` |
| K-Rho weeknight curfew midnight | E3 page | every call after midnight is from the east stair |
| Sully's count: 27 on Sun Jan 24 | canon | 28 Mon … 30 Wed, 31 Thu … 34 Sun |
| Arrears $6,410, due Jan 31 | canon | 4,905 Saturday; 6,198 at 4 PM Sunday; 212 |
| † invented, non-canon-bearing, free to change | — | Todd Fehr; the insurer's woman; Bree's bakery job and study tables; the headbands; Lindsay's house; the 1962 alumnus |

---

## 10. PLANTS [SEALED]

**No new sealed plants in E4** (bible §8). Maintenance of existing ones only:

- **The clipboard** (Hutch, unnamed): seen on Zeta's porch in `porch_both` (one sentence); on the PORCH road it gains a line about Wes and Mahler, camera only. In the tag Strickland annotates the Friday line and **does not turn to Monday.** *Mon. H's girl out 1:41* stays unread until E7.
- **`breeCar`**: planted silently; pays in E5.
- **The lean of the N**: planted; pays at initiation (finale), if there is one.
- **The study card**: W.K. or K.A. in the box for the 26th. E7 reads it.
- **"The design has an expiry."**: S4's public friendship. Not explained.
- **Ruth Ann's "amount"**: she has said the amount she had. Her count is not referred to.
- **The peppermints**: two short. E5 may use the drawer; it may not explain it.
- **Purvis's "Hm." at "another organization"**: the only link drawn to the leak. Nothing sealed about June, JRD or the note is touched.
- **Guardrail 11 holds in every scene:** no line anywhere in this episode points at the reason Dani ended it or at what the calls are.

---

## 11. AUDIT CHECKLIST

1. Title, end card and public shape agree: "In the Room"; next, "Worth It."
2. `previously` quotes match `s3e03.js` to the comma; nine lines; nothing from cutaways.
3. Canon path only: no line hedges for an E1-E3 choice the save did not make.
4. Budget: 13 majors, 12 minors, 2 forks, 4 phone, 2 displayed-locked. Every fork road written in full.
5. Every `fx` carries its clamp; stat line out matches §5.2 on the canon expectation.
6. `calls.count` is exactly 21 at the end on every road (15 Mon, 16 Wed 12:50 AM, 17 Wed evening, 18 Thu, 19 Fri, 20 Sat, 21 Sun).
7. ERA PACING: Wes and Caroline never touch; surnames; she is never inside Lambda Nu or Briscoe; no confession; no tell of jealousy; the honk is not heard in public.
8. Wells: no desk register while Kelsey is at the table; "You thanked every door." and "Twenty. The desk has amended its count." verbatim; the stairs line verbatim.
9. `desk_likes`: the Statement and its reply verbatim; the locked option's hint verbatim; the song unremarked.
10. `teter_exclusive`: 18+; oral both ways; no intercourse; her line, held by her; no consent formula; nothing before college; explicit ≤ 900 words; Hannah facts exact; one interior sentence.
11. Dani: warm to Kelsey in every line; nothing for Wes; "Carmel" appears on Tuesday and never on Thursday; her interior is never entered; anger 5 after Thursday, 7 after Sunday.
12. `signout_walk`: three phrasings, all true; no reason given, asked, hinted, displayed or locked; no narration about absence.
13. CHEATING RULE: nobody but Kelsey from Jan 19 on; Immy's scene is a book and a question.
14. WHO-KNOWS-WHAT (§5.3) holds on every page; Kelsey never hears "abeyance," the calls or the desk.
15. Chapter room: Q9 verbatim; the insurer's one line verbatim; Colin's facts match canon #39; nothing decided.
16. Cole: "I'm not going to tell you that." / "Then say that." verbatim; "three weeks"; thaw clamp 9.
17. Real world: only the facts in §9 marked V; no weather; no player, coach, arena, price, or quoted speech.
18. Ruth Ann has no contractions. Kelsey says "bud" and "rookie" and nothing else in that slot. Lincoln says "Strong audience."
19. No new sealed plant; the clipboard's Monday line is not read.
20. Flags: names as §5.1; `fbOfficialK`, not `fbOfficial`; choice ids unique against S1E04 and S2E04.

---

## 12. HAND-OFF

**Groups** (two on the stronger model, as allocated: the Wes/Caroline scenes and the Kelsey scenes; all others on the standing model, with a TIER-1 note where marked):

| Group | Scenes | Tier-1 | Notes |
|---|---|---|---|
| A — Wes/Caroline | `monday_call`, `wells_three`, `desk_likes`, `sunday_like` | yes | every word Caroline says in E4 lives here, including the four summarized calls |
| B — Kelsey | `teter_exclusive`, `wildermuth_second`, `teter_lot`, `signout_walk`, `lindsay_kitchen` | yes | owns Kelsey's voice everywhere; supplies her lines to A (Wells), C (binder) and F (floor) |
| C — Dani and the room | `dani_tuesday3`, `binder_thursday`, `cut_lobby`, `chapter_room`, `porch_both` | yes | owns Dani's verbatim lines, shared with B's sign-out |
| D — Cole and the house | `cole_gym`, `cole_porch`, `bank_saturday`, `bank_sunday`, `tag_scarf` | no | both fork roads; the cure; the tag |
| E — Monday and the floor by night | `cold_open`, `seminar_due`, `lounge_union`, `ruth_walk` | no | Isaiah, Immy, Lincoln, Ruth Ann |
| F — Thursday's floor and Sunday | `floor_exchange`, `sunday_home`, `fb_official` | no | the phone layer; the order of the likes |

**Seams.**
- **A ↔ B (`wells_three`)**: A writes the scene; B reads Kelsey's lines for voice before it ships. The stairs line and "You *saw* that?" are fixed.
- **B ↔ C (Thursday)**: C writes the sign-in, B the sign-out; Dani's "hon," the peppermint and "Get home safe, hon." are fixed in this sheet. Dani says nothing to Wes in either.
- **Calls outside A**: `lounge_union`, `signout_walk` and `bank_saturday` each state one call in one sentence (time, length) and quote nothing. A's retrospect paragraph in `sunday_like` must match those times: Wed 6:10 PM, five; Thu-night 12:15 AM, seven; Fri 11:30 PM, eight; Sat near midnight, six.
- **C ↔ D**: the WATCH stinger in `porch_both` and Tack's lines in the bank share a voice; `e4c8_where` is chosen in C's scene and played in D's.
- **E ↔ F**: Lincoln's "Strong audience." is first minuted at Wells (A), then scored on the floor (F); Kristen's "Front's open, I see." belongs to F.
- **B ↔ F**: Kelsey on the floor is F's to write from B's voice notes; the fractions talk must not be made into the tell.
- **Ruth Ann** (B's match, E's walk): no contractions in either.
- Sully's numbers by scene: 28 (`cold_open`), 30 (`cole_gym`), 31 (`teter_lot`), 34 (`bank_sunday`).

*End of sheet. Sealed.*
