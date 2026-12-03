# S1E10 — "THE BUCKET" — BEAT SHEET (PLAYER'S PATH) — SEASON ONE FINALE

**SEALED. Writers' room only.** Built on `season1_bible.md` §2, §4, §5, §6, §7 (E10), §8, §9, §10 (10.A-10.H, esp. **#145-149** and the new **10.I**); `leads.md` §§1-4 and §10 (10.4, 10.7, 10.8); `cast_bible.md`; the nine canon digests; `save_after_s1e01-09.md`; `DECISIONS.md` (every section, newest first, including **"Showrunner notes after S1E09"**, **"S1 FINALE HOOK"**, the privacy canon, the CHEATING RULE, the SERIES DIRECTION block and the METER REVIEW). Passages marked **[SEALED]** touch leads §10 and must never surface in player-facing text, recaps, dossiers, hints or `log` strings.

**Read before drafting:** `s1e09_canon_digest.md` in full. If this sheet and a digest disagree about what the player read, the digest wins.

**STANDING RULE (DECISIONS, after E5).** Written for the canon save only. No conditionals for E1-E9 choices the player did not make. Recaps, bios and callbacks assume the save exactly. The only branches are the ones opened by choices inside this episode, and those are written in full.

**The shape, in one line.** Twelve days in which nothing is allowed to happen and everything does anyway: three wooden letters go back over a porch; a boy who almost died is told how; a man with a splint on his nose offers the Kincaid bargain of April 2008 with the roles reversed, and is refused; a rivalry game is lost on schedule; a girl from the Region buckles a watch one hole tighter and says "See you Thursday"; and on an emptied street at one in the morning a dead Saab buys two people twenty minutes on a set of steps with a dog between them. Then nine chairs in Carmel, the best day of his fall, a thing his father says at a kitchen sink, and a text at three.

**The eight rulings this episode is built on (DECISIONS, post-E9 and "S1 FINALE HOOK"; bible 10.G #145-149).**
1. **COLD WAR. NOTHING DETONATES.** Wes refuses the Offer on every road. By the last frame there is **no hearing, no signed report, no email sent, no published piece.** Both sides keep every weapon: the unsigned report, Brick's 2007, question nine (now in the mail); page 41's three survivals, Cole, Owen, Lincoln's card. The Offer scene must make the standoff *logical*: each side's weapon sets off the other's. The threat hangs over December.
2. **EVERY ROAD OF THE OFFER ENDS COLD.** The choice is *how* he refuses: flat, with a counter-lever, or by taking it to the person it belongs to. "Take it" is displayed and locked.
3. **THE PORCH IS CLOSEST WITHOUT CROSSING.** Each tells the other one completely true thing. Hers: **she is not happy**, with no reason and no Reid. His: something about himself nobody else holds. **A first lands: "Wes."** No confession. **No touch** (the one crisis touch was spent on a staircase). **"You." is displayed and locked.**
4. **WES DOES NOTHING WRONG WITH CAROLINE WHILE HE IS WITH DANI.** He never contacts the Corrections Desk first. Her car dies; the street is empty; the rules hold. Dani knows about the porch by Thursday because he tells her (it is the save: he told her all of it).
5. **DANI: HEAT 5, HAPPY, AND NOTHING ENDS.** Tuesday afternoon is dramatized door to door and is not a last time. She invites him to Merrillville for Saturday. She comes to Carmel on Thursday. Ellen asks her back for a Saturday in December. **E10 adds no filing; it builds the thing she will not be able to walk into.** No narration knows December.
6. **CARMEL IS WARM WITH AN UNDERTOW.** The best day Wes has had all fall, played straight, at length. **One** family thing surfaces (the past, by way of Jim), and he carries it out to a driveway.
7. **CAROLINE/REID STAYS SHORT.** One cutaway, 350 words, she initiates, nothing against her will, no interiority that explains her.
8. **THE HOOK IS SEALED.** The bible's sequence is kept and re-fitted to this save (§1.3): a text Reid does not answer; a correction at 3:00; a voicemail at 3:01. The last image of the season is plant #18.

**Rules that say more than they literally say (keep doing exactly this).** This episode's: *"The Tuesday quorum meets Monday. The desk has noted the irregularity and approved it."* / *"The report's unsigned because I haven't seen who it was. Yet."* / *"It's on the wrong hole." "It's on." "Noted."* / *"There is nobody left on this street to keep a column."* / *"The instructions say twenty minutes."* / *"See you Thursday. Then Saturday. I got you booked."* / *"Nine. I'll take nine."*

**Voice note (still live).** Trim "watched," "squared," and lines said to an object instead of a person. One per scene at most. This is a finale: resist the urge to sum up. Nobody in it knows it is the end of anything.

---

## 0. EPISODE HEADER

```js
CC.registerEpisode({
  id: 's1e10', season: 1, number: 10,
  title: 'The Bucket', subtitle: 'Season finale. Twenty minutes.',
  airDate: '2009-11-16',
  era: { phone: 'iphone3gs', social: 'fb2009' },   // as E9. caroline, juice, reid, strickland, jim, maggie:'blackberry'; dani, tack, bernie, hannah, sully:'razr'; brick's and connor's LG enV are prose; ellen's Motorola flip is prose
  previously: [
    'Question nine. You asked your mother what to put. "When a form asks, the answer is no. That is what it\'s for, Wesley." You ticked No with her breathing on the line.',
    'JRD Holdings is a suite at Halloran Development. You said it out loud in a library. Colin went to sit and be very calm for a while.',
    'A limestone wall on Veterans Day. "What did it smell like?" "Diesel. Burnt trash. And bread." Then Tack, to you: "Don\'t do that again without asking me. I ain\'t a landmark."',
    'Brick\'s truck. "Tell him Kincaid. Saturday. One o\'clock. Alone." You told nobody. Tack has asked twice how you knew. "Wednesday you said can\'t yet. It\'s yet."',
    'The Den. A wooden letter across the back of Sully\'s neck. "You may keep the hat."',
    'Sixteen stairs. Cole Mahler by the neck. The watch went into your pocket and you knew whose hand it was. One: the nose. There was going to be a two.',
    'Her hand, flat on the back of your neck. Four seconds. "Kincaid. I\'m parked on Jordan. You\'re going to walk me to my car."',
    'A causeway. Two forty-one to three-oh-six. "Off the record—" "Don\'t. Not tonight. I\'d answer." She called it rule nine. She slept eleven minutes holding your grandfather\'s watch.',
    'A stairwell at dawn. You told Dani all of it, the car too. "Mine. That\'s my okay." And: "I ain\'t asking for \'em back yet. They know where I live."',
    'Your sister: is this new. You: yes. new. last night. one time. somebody stopped me. nobody you love is hurt.',
    'An emergency room. A man with his nose packed, to an officer: "I didn\'t see who it was." And, looking at Reid Halloran: "Yet."',
    '$1,520,418.21. Across a folding table: "You left this in a car, Kincaid." Somebody had wound it. Ten feet away, Dani nodded once.',
    'Thirty-one frames from Zeta\'s lawn. The card is in a rice cooker. "No American has ever looked in here."',
    'Owen Renner comes back Monday. He asked his mother to ask if you\'d be around. In October he said: "Will you tell me?" You said yes.',
    'Eight chairs in Carmel on Thursday. Isaiah: "You come get me at my daddy\'s. He\'s gonna want to shake a surgeon\'s hand. Let him."'
  ],
  castIntro: ['owen', 'connor', 'reggie'],
  // owen:   "Owen Renner. Batesville. Third floor. He remembers up to nine."
  // connor: "Connor Kincaid. Purdue. Six-four. Apologizes to furniture."      (skip if unlocked at move-in)
  // reggie: "Reggie Booker. Warren Township. He has a story. Some of it happened."
  // Unlocked by `set` in scene, not castIntro: maggie (carmel), denise + ray (cut_tables), kitty + sean + bigtom (cut_greenbay)
  start: 'cold_open',
  scenes: { /* §4 */ }
})
```

**Opening `set` (silent, top of `cold_open`).** `wes.temper` ← `wes.temperFloor` (**2**; the digest's end value of 3 is not carried). Clamp `caroline.bond/trust/tension` and `dani.bond/trust` at 10 (S1 caps; pinned; this episode awards nothing above the cap and moves them only on losses). `wes.exposure` stays 10.

---

## 1. HOW THIS SAVE BENDS THE BIBLE'S E10

### 1.1 Save facts and what they change

| Save fact | What E10 does with it |
|---|---|
| `incident.tier:'B'`, `strickHurt:'nose'`, `handHurt:'cut'` | Strickland takes the meeting with a splint taped across his nose and both eyes gone from plum to yellow. No wired jaw; he can talk, and does. Wes's knuckle was left open at Student Health ("you don't close a mouth") and is on ten days of antibiotics; by Tue Nov 24 it can almost do a buckle. The bible's option (d), "Do what you want to me," is Tier C only and does not exist |
| The report is **unsigned**; "I didn't see who it was. Yet." | The Offer's first term. On this save it is also Strickland's problem: a signed report is a statement about a staircase, and Cole walked down it on his own feet |
| `nikonCard:'safe'` | A weapon Strickland does not know exists. Wes may show it (`offer:'card'`) or keep it dark. The camera body is a separate question (`e10c3_nikon`); whatever happens to the body, the card stays in the rice cooker in S1 |
| `brick:'used'`, `brickDouble`, `coleCover:'lie'` | The 2007 term of the Offer exists. Brick is burned with Strickland (Loomis said "Bench" in front of Wes; "nothing there" was a lie) and still covered in his own house. Wes is blind across the street from Monday. **Tack is owed the answer** (`e10c1_tack`). Colin is not told in S1 on any road: if he were, he would write the national himself and a weapon would be spent |
| `nine:'no'`, `nineEllen` | "A pledge with a juvenile record who answered no" is the Offer's third term. Colin mails the forms Fri Nov 20 (`cut_mail`). After that the No is in writing with his initials and his mother's breath on it |
| `page.road:'PRESS'`, `pressGaveBack`, `toldCarolineNames`, `fifthRanOwen` | Caroline holds the entry in her own handwriting and a finished draft. **She does not run it in S1** on any road (`cut_draft`): the person it happened to has not said yes. The reason is hers; the cold war gets it for free |
| `causeway:'answer'` ("I'd answer"), rule nine | The porch is built on it. She has a question she was not allowed to ask and does not ask it. She says so |
| `daniTold9:'all'`, `daniSawWatch`, `hour:'told'` | He tells Dani the Offer the night it is made, her envelope included. He tells her about the porch on Thursday in Carmel, in one line, before she can hear it from a jumper cable on a back seat. She has three filings and gets no fourth |
| `thanksgiving:'carmel'`, `isaiahYes`; "My ma says— turkey." | **Nine chairs.** Isaiah from Reggie's on Thursday morning. Dani eats at one in Merrillville, drives her mother's Buick down, and eats again at five. She sleeps in Maggie's room. Merrillville is Saturday the 28th, between seasons. Closes E9 digest risk #14 |
| `nora9:'truth'`, `nora.trust` 8, `wes.asks` 7, `noraHasNumber` | The darkroom print is handed over, with words. The fourth option ("Not the family version") is open. "Huh" arrives in Nora's mouth in Bernie's vowel and Wes does not know where it has been |
| `sat:'steps'` (no Denny, no Hartsock) | Wes knows *that* he takes the watch off (Tack, Sunday breakfast) and does not know **whose habit it is.** That is Thursday night's undertow, and it comes from Jim |
| `owen.trust` 8, `owenPromise`, `visitedOwen`, `julie:'all'` | Ask-Owen is open. The kept word (telling him) happens on every road before the Offer |
| `cole.thaw` 5; "for me," unsent | Cole does not offer Reid anything. On this save the text Reid does not answer comes from Strickland (§1.3) |
| `reid.radar` 4 (< 6) | Reid types "yeah" and deletes it |
| `caroline.seen` 1; Whitney's "Seen: 1. K." | One Bitsy beat and one Whitney beat (`cut_candle`). Whitney does not speak to Wes in S1 |
| `tannerWavering`, `tannerDoor:'knocked'` | He comes to the door and cannot say it (`nikon`, last beat) |
| `kincaidInvests`, `graham:'vouch'` | Jim's money is with Graham Whitlock. Two men go into a study on Green Bay Road and shut the door. **Nobody connects it and no scene tries** |
| `wes.want` 5 | "I don't want to be in Kelley" is open at the table |
| `watchReturned`; the buckle | In his pocket through Tue Nov 24, 3:40 PM. Then on, one hole tighter, by Dani's hands |

### 1.2 Changes to the bible's outline (logged in 10.I)

1. **The cold open** is not a couch. It is the three white-oak letters going back up (closes E9 bug #1). The couch moves to Saturday, where it belongs.
2. **The Offer cannot be taken, and Owen cannot say yes.** The bible's (a) is displayed and locked; (d) does not exist on Tier B; (c)'s "Yes: the page goes to the Dean" is replaced by **"Not yet. Ask me in January."** Every road ends in the same room temperature.
3. **Caroline's decision is one decision.** She holds the draft on every road; `e10c6_tell` changes what she says about it and what it costs him.
4. **The Tuesday quorum meets twice:** Tue Nov 17 as usual and **Mon Nov 23** as a make-up, so that Tuesday the 24th is empty of her until her car dies.
5. **Dani is at the Carmel table** (DECISIONS post-E9; E9 sheet §5). 10.G #146's "See you Saturday" becomes "See you Thursday. Then Saturday."
6. **The darkroom is in the Kincaid basement** and the scene is Thursday night: a public high school is locked on the Friday after Thanksgiving, and the episode ends at 3:01 that morning.
7. **Friday's choices move to Thursday:** Hannah's "you eating?" arrives during the Lions game; the Saturday plan is confirmed on a staircase.
8. **The Tiger Woods crash (about 2:25 AM, Fri Nov 27) is not on the page.** The episode ends thirty-six minutes after it, and nobody in it knows. S2 may open on the alert.
9. **Ruth Ann's E10 pieces** (10.G #137) are one scene, the morning after the porch, in the Accord.
10. **The 3 a.m. correction is Friday's**, in the Kincaid driveway, with nine people asleep in the house behind him.

### 1.3 The final sequence on this save [SEALED]

The bible's three beats, kept in order, with one substitution and one addition.
- **The sender is Strickland, not Cole.** Cole watched Wes do it "for me" and is at a table in Carmel next to a brother with a blind spot; he is not selling anything. Strickland left the trophy room with a refusal and a weapon he cannot fire without firing on himself. So he goes around: he offers the Carmel story to Reid. *"you want to know about kincaid?"* It is the cold war finding a third party, and it is leads §10.4's road beginning (Reid's eventual hold on Wes's record) without a single fact changing hands.
- **Reid types "yeah" and deletes it** (`reid.radar` 4). He does not ask what the family handled for Sean either. It is who he is. The phone goes face down.
- **3:00, the Kincaid driveway.** *Correction: Tuesday's answer was given off the record. It was also accurate. The desk has checked. We regret nothing.* He does not reply. The last choice of the season is what he does with the watch.
- **3:01, Green Bay Road.** Her thumb is still on "send." A red blink. A 773 number. A woman's voice, warm: **"Bird—"** Deleted before the second word. Black.
- **Road stinger** (the last Wes beat before the sequence, in `darkroom`'s tail, by `offer`): see §4.

---

## 2. BRANCH MAP

```
ACT ONE    cold_open ─ chapter_eleven ─ owen_mon ─ wells_six ─ nikon
ACT TWO    cut_court ─ trophy
              ★1 (e10c4_offer: no / card / owen; "Take it" locked)
                 ┌─ owen_ask   (offer:'owen': the question, on the landing)        ─┐
                 └─ owen_told  (offer:'no' or 'card': he hears it was decided)      ─┴─ dani_desk ─ cut_mail
ACT THREE  tailgate ─ bucket ─ cut_candle ─ cut_okafor2 ─ wells_seven ─ cut_draft
ACT FOUR   dani_tue ─ closing ─ porch
              ★2 (e10c7_true: debt / during / forfeit; "You." locked)
                 the second half of `porch` is written twice in full; the 3:00 text and S2's opening state key on it
           ─ bus_wed
ACT FIVE   reggie ─ cut_tables ─ carmel ─ cut_greenbay ─ sink ─ darkroom ─ cut_winnetka
           ─ cut_yeah ─ driveway ─ cut_bird ─ END
```
Thirty scenes on a path; thirty-one to draft. All roads run forward in time.

**Who else each fork moves (bible §6.1).**
- **★1 the Offer:** *Owen* (asked, or decided for); *Strickland* (what he believes Wes is holding); *Lincoln* (on `card`, his photographs were spent without asking him); *Caroline* (what "has Mr. Renner been asked" gets for an answer); *Dani* (how much of her envelope she is told is in play); *Colin and the house* (June or Christmas).
- **★2 the porch answer:** *Caroline* (whether she now knows there is a debt, or knows the during); the wording of the 3:00 correction; *Nora* (on `debt`, S2 lets Caroline ask Nora nothing and understand more); `era.gauge`.

---

## 3. CHOICE INDEX

| # | id | Scene | Kind | Gist |
|---|---|---|---|---|
| m1 | `e10m1_reid` | cold_open | minor | A golden boy at the foot of a ladder, saying thanks |
| 1 | `e10c1_tack` | chapter_eleven | **major** | "It's yet." |
| 2 | `e10c2_owen` | owen_mon | **major** | A kept word, and how much of it |
| m2 | `e10m2_invite` | wells_six | minor | A trophy room, said as a statement or not said |
| 3 | `e10c3_nikon` | nikon | **major**, hidden ◆ | A camera on a bulletin board |
| 4 | `e10c4_offer` | trophy | **major ★ FORK 1** | A fireplace, already lit |
| m3 | `e10m3_envelope` | dani_desk | minor | Three paper collars with two sets of initials |
| 5 | `e10c5_connor` | bucket | **major** | "You good?" The second time |
| 6 | `e10c6_tell` | wells_seven | **major**, hidden ◆ | Problem 10-C |
| m4 | `e10m4_dock` | dani_tue | minor | Four o'clock, the loading dock |
| 7 | `e10c7_true` | porch | **major ★ FORK 2** | One true thing nobody is holding |
| 8 | `e10c8_ask` | porch | **major** | Your one question |
| x | `e10x_you` | porch | **locked option (not a choice)** | "You." |
| 9 | `e10c9_jim` | carmel | **major** | "How's accounting?" |
| m5 | `e10m5_hannah` | carmel | minor (phone) | "you eating?" |
| m6 | `e10m6_hold` | sink | minor | "Do you take it off?" |
| 10 | `e10c10_nora` | darkroom | **major** | A print on a line |
| 11 | `e10c11_watch` | driveway | **major**, hidden ◆ | Three a.m., and a strap |

Eleven majors, two forks, six minors, one locked option on the porch and one on the Offer. No timed choices; one-step undo everywhere. `wes.temper`: 2 at the cold open; 4 in the trophy room at its worst (tell four, once, and he comes back on his own); 2 at the end. **Nobody is struck in E10.**

---

## 4. SCENE-BY-SCENE

### ACT ONE — THE HATCHET (Mon Nov 16 – Wed Nov 18)

#### `cold_open` — "Forty-Seven Years"
**Location:** Lambda Nu, the front porch · **Time:** Mon Nov 16, 2009 · 4:10 PM · **POV:** wes · **Target:** 1,300
**Purpose.** Put the house back together in one image and let the golden boy walk across the street to thank him. Closes E9 bug #1 (the letters). Delivers the invitation. Reid's reading of the staircase is the one the witnesses were given, and he is proud of it.
**Beats.**
1. Silent `set` (header). A stepladder. Teo on it with a level in his teeth; Wes at the foot holding the Λ flat against his chest with his left forearm, because the right hand is in fresh gauze and has been told to stay above his heart (Student Health, eight this morning: left open, irrigated, a pill "the size of a domino," ten days). **How the letters got home, in two lines:** Brick came out of the Den's back door at 1:20 that Saturday with Sully under one arm and three letters under the other, "like a man carrying groceries and a drunk," and they have been in Tack's bunker under a poncho since. Forty-seven years on that wall, eight days off it.
2. Dell wants them an inch higher "for dominance." Colin, from the door: "They go in the holes they came out of. That is the whole of my politics." The Φ is up. The N is up. The paler shapes on the clapboard are exact.
3. **Reid Halloran crosses Jordan.** No coat, a quarter-zip, hands visible, the smile at half power out of respect. He stops on the walk, not the step: he has manners about property. "Kincaid. You got a second, or are you load-bearing?"
4. He means every word. **"Garrett wants to bury the hatchet. Trophy room, Thursday, four. Just the two of you. I told him you're a reasonable guy."** He does not know what he is carrying. Then, lower, and this is the part he walked over for: **"And, hey. Thanks for walking Care out of there. Hutch said she handled it. Walked right up and walked you right out."** A grin with real pride in it. "That's my girl. She'd handle a house fire." **Choice `e10m1_reid`.**
5. Reid, leaving, to Teo on the ladder: "That middle one's crooked, boss." It is not. Teo checks anyway, and hates that he checked.
6. Wes hands up the Λ. **"The third letter was in use."** Teo sets the lag. The porch says its own name again. Across the street a curtain on Zeta's second floor is already back in place.
7. Card: **THE BUCKET.**

**Choice `e10m1_reid` (minor).** Prompt: *He is thanking you for something that did not happen the way he was told.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "She handled it." | True, his way | `reid.radar` +0; flag `reidThanks:'handled'` | It is true in every word. Reid: "Told you." He claps the newel post instead of a shoulder and goes |
| "Tell Garrett four o'clock." | Deflect | flag `reidThanks:'four'` | "That's the spirit. He's a pussycat, honestly. A pussycat with a deviated septum." He laughs at his own joke alone |
| "I owe her one." | Honest | `reid.radar` +1 (5); flag `reidThanks:'owe'` | A half-beat. Then the smile comes back. "Get in line, pal." It is a joke. He walks back across the street a little slower than he came |
`log`: "Monday. Three letters. An invitation he didn't understand."
**Needle-drops.** None. A leaf blower two houses down.
**Audit hooks.** Reid is charming and sincere; nothing in the scene knows what he did in a hallway in October except the reader. He says "Care." He never mentions Kit, a watch or a car. **Caroline is not present.** No option flirts by proxy; "I owe her one" is a debt, stated to her boyfriend's face. Colin does not ask Wes about Saturday here.

---

#### `chapter_eleven` — "Friday's Mail"
**Location:** Lambda Nu basement, then Tack's bunker · **Time:** Mon Nov 16 · 9:00 PM; 10:05 PM · **POV:** wes · **Target:** 1,500
**Purpose.** Set the clocks (forms Friday; the Bucket Saturday; the house closes Tuesday at ten). Pay the debt Tack has called twice. Establish that Wes is blind across the street.
**Beats.**
1. Chapter in four lines. Colin: the insurance forms go to the national **Friday** by certified mail; "I'd like every man in this room to notice he signed something." Drew's pencil. Rhett moves that Lambda Nu host "the tailgate of record" for the Bucket; Strand will require a couch on the lawn. Colin: the house locks Tuesday at ten for break; the last pledge out feeds the dog. That pledge is Kincaid.
2. Sully is not at chapter. Fairbanks says he's "resting his knee." Tack looks at the empty chair the way he looked at Sully's eyes a week ago. Nobody says the word.
3. Brick, on the way out, two fingers. Then, low, not stopping: **"He texted Sunday. 'You're done, Bench. Keep the phone. I'll want to reach you.' So I ain't your eyes no more, Kincaid. I'm just a guy he's got a file on."** He goes up the stairs. Wes had a source for eight days. It felt like a level floor.
4. **The bunker.** Tack's room off the furnace: the poncho folded square where three letters were. A pop on the desk, unopened, with an index card under it in capitals. Tack does not sit. **"Watch check."** "Pocket. I can't do the buckle." "Then it ain't off. It's on leave." A beat. **"It's yet, Catcher."** **Choice `e10c1_tack`.**
5. After, on every road: Tack on the trophy room. Wes tells him Thursday at four. "Alone." "He said alone." "Uh-huh. And where's the watch gonna be?" "My pocket." **"Then you're walking in there already at six. Know it."** He writes his number on the back of the index card, though Wes has had it since September. "I'll be on that wall behind Geology. It's a good wall."

**Choice `e10c1_tack` (major).** Prompt: *He has asked twice. He is not going to ask a fourth time.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "It's Brick. All of it. And I'm going to tell him I told you." | Truth | `tack.bond` +1; `brick.interest` −1; flag `tack10:'told'`, `tackKnowsBrick` | He tells it in order: the ER bench in '07, August, the arrears, "try somebody he likes," Kilroy's, the false report he dictated, Thursday's truck. Tack listens like a man being read coordinates. **"So you ran a source. In my house. For eight days. And when it went loud you took the source in with you."** "Yes." "That's the only smart part." Then: "I held a watch. I can hold this. But a thing I'm holding ain't a thing that's fixed. Colin hears it from Brickman in January or he hears it from me." |
| "Ask Brick. I'll stand next to him while you do." | His to tell | `tack.bond` +0; `brick.interest` +1; `wes.asks` +1; flag `tack10:'brick'`, `tackKnowsBrick` | Tack looks at him a while. "That's the first time you done that the right way round." Ten minutes later, the back steps: Brick, a keg for a chair, tells it himself in forty seconds flat, to the concrete. Tack: "Same bench." Brick's head comes up. "Who told you that." "You did. Just now." Tack holds it to January on the same terms |
| "I can't. Not won't. Can't." | Hold | `tack.bond` −2; `wes.temperFloor` +1; flag `tack10:'cant'` | Three is the number. Tack nods slowly, as you nod at a man who has declined a hand up. **"Then I can't neither. Whatever you need Thursday, need it from somebody else."** He still writes the number on the card. He does not say which wall |
`log`: "Monday night. The bunker. It was yet."
**Needle-drops.** Dwight Yoakam, "A Thousand Miles from Nowhere" (1993), from Tack's clock radio, low.
**Audit hooks.** **Colin is not told on any road** (ruling 1). Tack sets January himself; no writer moves it up. On `told`, Wes says aloud that he will tell Brick, and does (one line in `closing`). Dani's Dew card is on the desk and nobody reads it aloud again. Sully's absence is one beat, not a scene; Hannah carries it in `cut_court`.

---

#### `owen_mon` — "Up to Nine" · **TIER-1** (the spine; a kept word)
**Location:** Briscoe 3, Owen Renner's room · **Time:** Tue Nov 17 · 4:05 PM · **POV:** wes · **Target:** 1,700
**Purpose.** In October a boy with a tube in his arm said "Will you tell me?" and Wes said yes. This is the yes. It has to happen before anybody offers Wes a price for it. Owen is not a symbol: he is eighteen, freckled, funny in a small-town way, and back.
**Beats.**
1. The third-floor landing first, because Wes has to cross it. He has used the south stairs for five weeks. The linoleum is linoleum. Somebody has left a bike on it.
2. Owen's door has a paper turkey from his RA and, under it, in his mother's hand on a recipe card: *KNOCK. HE IS FINE. — J.R.* Owen, opening: "She laminated the first one. I made her go to paper." He is thinner. He has a haircut that shows the place above the ear. "You're Kincaid. I've seen your shoes."
3. The room: a Batesville Bulldogs pennant; a get-well card signed by a chapter in forty hands; a phone charger still in its packaging. On the dresser, face down, a pledge pin on a square of felt. He sees Wes see it. "I haven't given it back. I haven't put it on. It was my dad's house. I don't know what you do with that."
4. What he has: study table at nine. Then a ceiling with a sprinkler head, three days later. "My mom's got a list of who sent what. I've got a list of what I remember. Hers is longer." He holds out his right palm, clean. "She says there was a number."
5. **"You said you'd tell me."** **Choice `e10c2_owen`.**
6. Tail, every road. Owen asks the question nobody has been able to answer for him: **"Did I look scared?"** "You looked asleep. You were on your side. Somebody had put a sweatshirt under your head." Owen takes that in for a long time. "Somebody did that." "Yes." "Huh." (His own, Batesville's; not the other one.) Then: "I'm going home Wednesday. I'm coming back after. I decided that part." At the door: "Will you be around?" "Yes." It is the second time Wes has said yes to this boy and he notices he means it the same way.

**Choice `e10c2_owen` (major).** Prompt: *You have it in order, from the boy who was in the room. Two of the names are in his pledge class.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "There are names in it. Do you want the names, or the order first?" | Ask | `wes.asks` +1; flag `owenTold:'asked'` | Owen thinks. "The order. Then I'll ask you for one name." Wes gives it without names: nine o'clock, a shoebox of phones, numbers on palms, fourteen, the hearth, somebody who said call. Forty minutes. A car. Two people on the stairs. Five-twenty. Owen: **"Who said call?"** "Cole Mahler. Twice." Owen writes it on the recipe card under his mother's line. He does not ask the other name. "Not today." |
| All of it, in order, with every name. | All of it | flag `owenTold:'all'` | The same order, and Halloran said take him home, and Mahler and Halloran carried, and Hollis signed. Owen does not move. Then he picks up the phone charger in its packaging, reads the brand, and puts it in the wastebasket very gently. "He came three days in a row." "Yes." "He brought fruit." |
| "I'll tell you what I saw. The rest came from somebody else and it's his." | What I saw | `owen.trust` −1; flag `owenTold:'saw'` | The landing, the color of him, the dry blood, the count of his breathing, Isaiah's voice. It is true and it is a fraction. Owen: "You said you'd tell me." "That's what's mine." "Okay." It is not okay; he is too polite to say so, and Wes hears his own mother's voice in his own mouth |
`log`: "Tuesday. Third floor. A kept word."
**Needle-drops.** None. A hall phone ringing, unanswered.
**Audit hooks.** **No room is named, described or given a history** (bible §2.3): "upstairs," "a hearth." The word "Library" does not appear. Jimmy is "a car." Owen's father is dead and is not made a speech. Wes does not mention Strickland's invitation: it has not happened yet, and when it does it must not have been pre-sold to Owen. Julie Renner is a recipe card.

---

#### `wells_six` — "Kokomo" · **TIER-1** (Wes and Caroline, 1 of 4)
**Location:** Wells Library, 4th floor, the room with the door propped · **Time:** Tue Nov 17 · 8:30 PM to 10:10 PM · **POV:** wes · **Target:** 1,100
**Purpose.** The first time they have been in a room since a folding table. Three chairs. Establish what the week has done to her (a funeral drive, a column, a card) in statements, and get the invitation in front of her without his ever contacting the desk.
**Beats.**
1. Clipboard: *Kincaid, W. (+2).* The 1987 *Accounting Review* in the door. Lincoln in the necktie. "Kincaid." "Whitlock." "Zhou." She has a new legal pad and the same pencil. She looks once at his right hand, in gauze, and once at his left wrist, which is bare, and enters neither.
2. Chapter eleven: stockholders' equity. Her line for the laugh: **"Treasury stock is a company buying itself back. It isn't an asset. You can't own yourself as an investment, Mr. Zhou, though I'm told people try."** Lincoln: "In my country this is called the one-child policy." She laughs before she can stop it, and looks at the door as if it had heard.
3. Lincoln's wire: stopped. "It is no longer a mixup. It has become a decision." The D90 is on the Union board at six hundred. Caroline's pencil stops and starts.
4. Statements at ten, three people, so everything is said as fact. Hers: **"The desk drove to Kokomo and back on Sunday. A woman was buried standing up, by her own account. The desk was given a pierogi by a person who had been awake for fifty hours and told it was too thin."** His turn. **Choice `e10m2_invite`.**
5. She packs in her order. At the door, building voice, for a hallway with two people in it: "There's a quiz Thursday. Through eleven." "Kincaid." "Whitlock."
6. 11:57 PM, CORRECTIONS DESK: ***Correction: In tonight's session the desk implied a person cannot hold herself as an investment. The desk has since reviewed its own balance sheet. The statement stands, with a footnote. The desk is closed.***

**Choice `e10m2_invite` (minor).** Prompt: *It is a statement if you make it one.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "Statement. I've been invited to a trophy room. Thursday, four. The invitation was carried by Reid Halloran." | Statement | flag `invite:'said'` | Nothing happens to her face. "Received." Then, to the legal pad: "The desk has never been in that room. It's told there is a fireplace, and that it draws badly." Lincoln: "This is a very specific genre." |
| Say nothing. It hasn't happened yet. | Hold | flag `invite:'held'` | His statement is about Owen's haircut. She says "Received" to that too, and means it more |
**Needle-drops.** None.
**Audit hooks.** Three people; the door is open; nothing is said that a third person could not hear. **No "Wes." No "safe." No touch; the watch is not on the table.** She does not ask about the hand. She does not mention a column, a cuff or forty dollars. One laugh (treasury stock). He does not text first; the 11:57 is hers.

---

#### `nikon` — "Six Hundred, Firm"
**Location:** Briscoe 4 North lounge · **Time:** Wed Nov 18 · 9:15 PM · **POV:** wes · **Target:** 1,200
**Purpose.** The floor, before it scatters. Lincoln's money. The camera body as a question separate from the card. Juice, Sully and Tanner each get one true beat.
**Beats.**
1. *Left 4 Dead 2* on Naveen's Xbox, a day old. Four players, a couch, Isaiah ruled out of the fourth controller by acclamation ("He keeps reviving the zombies." "They look tired."). Isaiah is not in San Juan: walk-ons did not travel. "I'm guarding the building. Coach said somebody's got to."
2. Teo's ledger: the $139 is due Friday; he has $140 and is annoyed about the dollar. Naveen is quieter than a boy winning should be.
3. Juice comes in from the Dex with his coat still zipped. He paid Sunday's fee. He does not say what with. Sully is on the floor against the couch, loud, warm, pinned; he calls the game like a Bruins broadcast. Juice will not look at him. Hannah's line from Thursday is in the room and only Juice can hear it.
4. Lincoln, formal: a boy from the Dex has offered six hundred cash for the D90, tomorrow, no lens cap. "A camera is a tool. I have used the tool. In my country we do not marry tools." His hand is flat on the bag. The rice cooker is on his desk through the open door, plugged in, making rice, with a card under the inner pot in a sandwich bag. **Choice `e10c3_nikon`.**
5. **Tanner.** Eleven-forty, the hall. He is in the doorway of 4N with a pocket Constitution in one hand, which is how he carries his hands. "Kincaid. You got a—" Wes waits. Tanner looks at the gauze. He looks toward the stairs to three. The ring goes around. **"Have a good Thanksgiving, man."** "It's Wednesday." "I know what day it is." The door across the hall opens four inches for him and closes.

**Choice `e10c3_nikon` (major, hidden ◆).** Prompt: *The card is safe wherever the camera goes. The camera is his.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "Don't sell it tomorrow. Give the floor till Friday." | The floor | `lincoln.bond` +2; `teo.bond` +1; flag `nikon:'floor'` | Teo opens a new page: **D90 (L. ZHOU), A LOAN, NOT A GIFT.** Dani runs it from the desk like a strike fund ("Sign for a package. The package is his dignity."). By Friday: $412, of which forty is Sully's and nobody asks where it came from. Lincoln keeps the camera and owes fourteen people, which he says is the first time he has felt American |
| "I can cover it. My dad sends more than I use." | Jim's money | `lincoln.bond` −1; `wes.want` −1; flag `nikon:'jim'` | Lincoln is very polite. "You are generous. In Wenzhou we would now be related, and I would resent you for forty years." He takes it. He writes a receipt in two languages. It is the Warsaw offer again and Wes hears it one sentence too late |
| "It's yours to sell." | His call | `lincoln.bond` +0; flag `nikon:'sold'` | He sells it Thursday at noon on the Union steps to a sophomore in a peacoat's errand boy. Six hundred, counted twice. He comes back lighter by a strap. "Now I am a photographer with no camera. This is called a critic." The card stays where it is. The camera goes up a staircase at the Dex ◆ (S2) |
`log`: "Wednesday. A camera, and who it belongs to."
**Needle-drops.** Kid Cudi, "Pursuit of Happiness" (Sept 2009), Juice's laptop.
**Audit hooks.** **The card does not move on any road** (`nikonCard:'safe'` to the end of S1). No one on the floor but Wes and Lincoln knows what is on it. Naveen says nothing about a website. Tanner cannot say it; no writer lets him. Sully is funny and it is not played for laughs.

### ACT TWO — THE OFFER (Thu Nov 19 – Fri Nov 20)

#### `cut_court` — "Ten O'Clock" (cutaway)
**Location:** a hallway outside a courtroom, Bloomington · **Time:** Thu Nov 19 · 9:50 AM · **POV:** hannah · **Target:** 450
**Purpose.** The same day as the Offer, the season's other person who made a call pays for it in a hallway. No medical amnesty in Indiana in 2009: she called 911 on Halloween and was cited. It is the opposite of rule one, and it has a docket number.
**Beats.**
1. A bench, a paper number, her nursing quarter-zip under a blazer that is her mother's. Marcus is not there; he texted "gl" at eight. Her phone shows one from last night, 11:02: *i know the time. i'm not coming because you said. good luck.* She had told Wes not to come so that he would know the time.
2. A public defender with four files: a diversion agreement, a fee, an alcohol class, a clean record in a year if nothing else happens. "It's a good outcome." "It's a bill for calling an ambulance." "Yes." He has heard it before and does not argue.
3. She signs. Her program's letter is in her bag; it says "professional conduct review, January." She reads the fee twice. Then she takes out her EMT course flyer, which has been folded in four since the first of the month, and unfolds it on her knee.
4. On the way out, the vending machine: Juice Park is not in this building, but she buys the crackers anyway and eats them standing. Sully did not come to Student Health on Monday. She writes *S. — Mon — no show* in the margin of the flyer, as you chart a thing.
**Needle-drops.** None.
**Audit hooks.** No named judge, clerk or real statute number; the outcome is "a diversion agreement and a fee." Hannah is nobody's medicine here and nobody's ex: she is a person in a hallway. **Wes is a text she already has.** She does not know about four o'clock.

---

#### `trophy` — "The Offer" · **TIER-1** · ★ FORK 1
**Location:** Zeta Chi, the trophy room (first floor, off the front hall) · **Time:** Thu Nov 19 · 4:00 PM to 4:31 PM · **POV:** wes · **Target:** 2,600 on a path (three endings of about 450 each, drafted in full)
**Purpose.** The season's bargain, played as a deposition. **It is April 2008 with the roles reversed: one boy's freedom for another person's silence**, and this time Wes holds the pen. Strickland is never louder than a man ordering lunch. The scene has to leave both of them armed and neither of them able to fire, and the reader has to understand why from the dialogue alone.
**Beats.**
1. The front door, for the first time by invitation. Hutch on the porch with a clipboard, as if for a tour. The main staircase is to the left; a spindle on the eleventh stair is new wood, unpainted. Wes does not look at the fourteenth.
2. The room: glass cases, intramural plaques back to 1958, composites, a crowned boar in bronze the size of a house cat, a leather sofa, a legal pad squared on a card table, **a fire already lit.** It is forty-six degrees out. The flue draws badly; the room smells of it.
3. **Strickland's face.** A white splint taped across the bridge. Both eyes five days old: yellow at the edges, plum at the centers. He breathes through his mouth between sentences and has built that into his timing. The quarter-zip is new. The flag pin is the same one. "Wesley. Sit. I'd offer you a drink, but one of us is on antibiotics and I'm told it's you."
4. **The watch.** He looks at Wes's left wrist before anything else. **"Where is it?"** "In my pocket." "Already?" A small, real smile. "Should I be flattered?" "I can't do the buckle." "Because of the hand." "Yes." "Because of my face." He writes one word on the legal pad and turns it face down. He has learned the countdown from a doorway full of people saying it aloud. Tell one arrives without being called: Wes has stopped moving.
5. **Why it is unsigned.** Strickland lays it out the way you would brief a donor. A hospital called an officer. The officer has a form. "I told him I didn't see who it was. That's still true on paper. You understand why." Wes does. "Say it, so we both know you can." **"Because the day you sign it, somebody asks you what you were doing on the twelfth stair."** "And Mahler walked down on his own feet, and I'm told he can count." He is pleased with Wes, the way a teacher is. "So. Two gentlemen with their hands in their pockets."
6. **The terms.** He counts them on the legal pad, turned back over.
   - *What goes in the fire.* "Page forty-one, and every copy. I'll be specific, because I'd hate to be thought vague. A photocopy in a textbook. A page in a notebook, in a very nice hand. And an envelope with three little paper rings in it that the desk girl swept up and dated, bless her." He knows all three. The contractions go out of Wes.
   - *What he gets.* The form stays unsigned. No email goes to Lambda Nu's national, "about a night in 2007 and a triage nurse, or about a pledge with a juvenile matter who answered *no* on question nine. That one mails tomorrow, I believe. After tomorrow it's in the post with your initials on it, Wesley. Your mother teaches, doesn't she." And: "JRD Holdings forbears on your house's note until June. Your president keeps his porch through Little Five."
   - *The courtesy.* "The desk girl hands something to the Dean on Monday. It would be kind if it were short. People with one more write-up coming should write short."
7. **Tell four.** At "desk girl," the second time: **the left hand opens and closes once, slowly.** `wes.temper` +2 (4). Strickland sees it, and looks at the pocket, and waits to see whether the right hand will go there to finish the job it has already half done. He has Hutch on the porch and a form with no signature. He would like nothing better.
8. **Wes comes back on his own.** No hand, no voice, no ringtone. He gives himself a question with a date in it (the Treaty of Ghent; December 24, 1814; signed before the last battle was fought, which nobody at the battle knew). He gives himself a job: count what is being asked for, and whose each thing is. A photocopy: Dani made it. A page: Caroline wrote it. An envelope: two sets of initials. A night: Owen's. The house: Colin's. **None of it is his.** `wes.temper` −2. The ears are still red. It is the first time in the series he has walked back from four without anybody's hand, and nobody is there to see it but the man who wanted the other thing.
9. **Choice `e10c4_offer`.**
10. **The ending that is on every road.** Strickland stands first. He does not offer a hand; he has learned something. He puts another split of oak on the fire himself, because it is lit and it would be a waste. **"Then nothing happens. I want you to hear how expensive that is. Nothing happens tomorrow, and the mail goes. Nothing happens at Christmas, and a lender is within his rights. Nothing happens all winter, and one morning in the spring I remember a face. I've got two years on that form, Wesley. You've got a sister who reads the internet."** A breath through the mouth. "Happy Thanksgiving. Give my best to your study group."
11. Out the front door at 4:31. On the walk his right hand goes to his left wrist and finds skin, and then finds his pocket, and the watch is there, running. Across Jordan, on a limestone wall he cannot see from here, a man is or is not sitting (`tack10`).

**Choice `e10c4_offer` (major ★ FORK 1).** Prompt: *The fire is already lit.*
| Option | Tag | fx | Result |
|---|---|---|---|
| **"It isn't mine to trade. I'll bring you an answer from the person it happened to."** | Ask Owen | `wes.asks` +1; flag `offer:'owen'`; goto `owen_ask` after beat 10 | Strickland is, for one second, lost. "Renner? Renner's a pledge of this house." "Ask him what he is." A long breath through the mouth. "You have until the street empties. Tuesday." He writes *Tues.* and underlines it. **"You know what your trouble is? You think asking is a kind of innocence."** It is the best thing he says all year and Wes does not have an answer to it |
| **"No."** | Refuse | `lot.odds` −2 (6); flag `offer:'no'`; goto `owen_told` after beat 10 | "No to which part." "All of it. None of it's mine to burn." "And you decided that in—" he looks at the mantel clock, "eleven minutes." "I decided it in October." Strickland nods as at a bid he expected and did not want. Beat 10. Wes has refused on behalf of four people without asking one of them, and it will be an hour before he hears it |
| **"Before you decide what to remember: there's a photograph of the twelfth stair. Your hand. His neck. Every face."** | Counter | `strickland.grudge` stays 10; `lot.odds` −1 (7); flag `offer:'card'`, `cardShown`; goto `owen_told` after beat 10 | It is the first time Strickland has been still without choosing to be. "Whose camera." **"I would like you to wonder."** He recovers in the time it takes to breathe once through his mouth. "Then we each have a picture, and I look worse in both. All right." He writes one word and this time does not turn the pad over: *lawn.* He will have a name by December |
| **Take it.** | — | **locked** | lockedHint: *A photocopy of Dani's. A page of Caroline's. An envelope with two sets of initials. A night of Owen's. Count what's yours.* |
`log` (by road): "Thursday. A trophy room. You said you'd ask the person it happened to." / "Thursday. A trophy room. You said no." / "Thursday. A trophy room. You told him there was a photograph."
**Needle-drops.** None. A mantel clock. The fire.
**Audit hooks.** **Nothing burns.** No paper is produced by either man; the form is described, never shown. **Nothing is signed, sent or filed on any road** (ruling 1). Strickland makes no threat he could be quoted on: every sentence is advice or a calendar. He says "desk girl," never Dani's name, and "your study group," never Caroline's. **He does not know about the card unless told, and never learns where it is or whose.** He knows "the Carmel rumor" and no more: "a juvenile matter," never a name, never a girl. Tells one through four appear in order and stop at four; **the right hand does not move.** No violence. No wit from Wes at the expense of the nose. The room has no upstairs in this scene. Reid is not in the house.

---

#### `owen_ask` — "The Landing" · **TIER-1** (on `offer:'owen'`) · the scene of the season
**Location:** Briscoe 3, the north landing · **Time:** Thu Nov 19 · 9:10 PM · **POV:** wes · **Target:** 1,700
**Purpose.** Bible: "Both are right. Neither is free." Wes asks the person it happened to, on the square of linoleum where he found him. On this save the answer is neither yes nor no. It is a date, and it is Owen's.
**Beats.**
1. Wes knocks under the recipe card. Owen has a duffel half packed. "Can we do this on the landing?" Wes asks. Owen looks at him. "You want to do it there." "I think it's where it goes." "…Okay. Let me get shoes."
2. The landing. The bike is gone. Owen stands on it with his arms crossed, and looks at the floor, and then at the fire door, and then sits down on the top step with his back to the place. "I thought it'd be bigger."
3. Wes tells him the Offer, flat, all the terms. What would burn. What it would buy: no police for Wes, no letter about Wes, a house that keeps its porch until June. He says the last part plainly: **"It's good for me. I want you to know that before you answer. If you say burn it, I come out fine."** Owen: "And if I say don't?" "Then a guy with a broken nose decides when to remember my face."
4. Owen asks what "it" is, exactly: a page with two names and two times on it. Depending on `owenTold`, he already has the names (`all`), asks now for the second one and is given it (`asked`), or says **"So that's what was his"** and Wes says yes (`saw`: `owen.trust` returns the −1; the fraction is made whole here).
5. **The answer, in his words, slowly.** "If I say yes, give it to the Dean. My mom has a lawyer by Monday. I know her. She'd be right. And then I'm the kid from the thing till I graduate. I walk into a class and I'm the thing." He turns his palm up and looks at it. **"I just want to be a person who didn't almost die. For one semester. Can I just be that?"** A beat. "And if I say burn it, then it didn't happen, and I *know* it happened, I've got a haircut that says it happened."
6. **"So it's not yes and it's not no. It's not yet. I'm going to go home and eat. I'm going to take two finals. Ask me in January."** He looks at Wes to see whether that is allowed.
7. Wes has to say it, because it is true: "He gave me till Tuesday." "Then on Tuesday you tell him I said not yet." "He'll hear that as no." **"That's his problem. I been everybody's problem since October. He can have one."** It is the first joke Owen has made about it. He is surprised it came out.
8. The cost, said by the person entitled to say it. Owen: "You could've just told him no. You didn't have to come ask me." "It wasn't mine." **"No. But you'd have been fine. Now you're not fine till January, and it's on account of me."** "It's on account of him." "Okay." His, Batesville's. "Thanks for asking. Nobody's asked me anything since the ambulance. They just tell me how I am."
9. Owen goes back up the hall. Wes stays on the landing a minute, on the square, on purpose. Through the fire door, faintly, a television in a lounge: a basketball game from somewhere with palm trees, going badly.
`set`: `owen.trust` +1 (clamp 8, or restores `saw`); flag `owen10:'notyet'`, `owenJanuary`. `log`: "The landing. Not yes. Not no. January."
**Needle-drops.** None.
**Audit hooks.** **Owen does not say yes.** No statement is written, no call to Julie is made on the page. He is not noble and not broken; he is eighteen and wants a semester. Wes does not argue him toward either answer, and **does not say what he would do in Owen's place even if asked** (Owen does not ask). The television is IU at Ole Miss in San Juan, 89-71, unnamed and unscored on the page.

---

#### `owen_told` — "Decided" · **TIER-1** (on `offer:'no'` or `'card'`)
**Location:** Briscoe 3, Owen's doorway, then the north landing · **Time:** Thu Nov 19 · 9:10 PM · **POV:** wes · **Target:** 1,300
**Purpose.** The other road to the same January. Wes refused for four people without asking any of them. He comes to tell Owen what was offered and what he said, and hears his mother's four hours in his own voice.
**Beats.**
1. The door, the recipe card, the duffel. Wes: "Somebody offered me a deal today about your night. I said no. I thought you should hear it from me." Owen, mildly: "Who offered?" "The president of your house." "It's not my—" He stops. "Okay. What was the deal?"
2. The terms, flat, in the hall, and then Owen is the one who walks them to the landing, because he does not want his RA to hear. He stands on the square without noticing that he is. On `offer:'card'`, Wes adds the photograph, and that he told Strickland it exists. Owen: "A photograph of me?" "Of the stairs. Last week. Not you." "Whose?" "A friend's." **"Did you ask your friend?"** Wes did not. Owen lets that sit and is kind enough not to pick it up.
3. **"You said no."** "Yes." "For me." "It wasn't mine to—" **"But you said it. You didn't ask me. You came down here to tell me how it went."** No heat in it at all. He is a boy describing a thing accurately. "My mom does that. She's usually right. It's still—you know."
4. Wes knows. He says so: "I should have asked. I'm asking now. What do you want done with it?" (`wes.asks` +1, late.) Owen sits down on the top step.
5. The answer is the same answer, arrived at harder: the lawyer by Monday, "the kid from the thing," the palm. **"I just want to be a person who didn't almost die. Can I just be that?"** And then, because he was not asked first, one thing more: "If I'd wanted to burn it, would you have gone back and told him yes?" Wes does not know. He says he does not know. Owen nods. **"Okay. Not yet, then. Ask me in January. *Ask* me."**
6. Wes on the landing, after. The television through the fire door. He has now decided for another man three times in eight days: a wall behind Geology, a truck on Thursday, a trophy room. One of them told him he was not a landmark. This one thanked him.
`set`: `owen.trust` −2 (6); on `card` also flag `lincolnNotAsked`; flag `owen10:'notyet'`, `owenJanuary`. `log`: "The landing. You had already said it for him."
**Audit hooks.** Same guardrails as `owen_ask`. Owen is not angry and the scene must not write him angry: the cost is that he is gracious. **The outcome converges: January.** On `card`, Lincoln is told by Wes himself on Friday (one line, in `tailgate`): "You spent my photograph." "I did." "In my country one asks the photographer. Also in yours."

---

#### `dani_desk` — "Turkey or Ham" · **TIER-1** (Dani)
**Location:** Briscoe Center Desk, then the loading dock · **Time:** Thu Nov 19 · 11:40 PM to 12:25 AM · **POV:** wes · **Target:** 1,600
**Purpose.** He tells her the day it happens, because that is who he has been to her since October. Her envelope is on a man's legal pad and she finds out from Wes, not from a hallway. Then, off the back of the worst news of the week, she asks him home. **This is the Merrillville invitation, and it is joyful.**
**Beats.**
1. The desk at close. The binder is in the back office behind a lock; the clerk writes every entry now, in small capitals. Jess and Kristen went by at 11:15 in matching shirts for a midnight movie about vampires. Dani, counting the peppermint jar: "They asked me to go. I said I got a real boyfriend, he's just real pale."
2. She makes him sign for a package. There is no package. "It's for security." Three times. Then she looks at his face and stops counting. "You went. How bad?"
3. He tells it in order: the fire, the splint, the form, the terms. He gets to the three things that burn. **Choice `e10m3_envelope`.**
4. Her read, on every road, chewing ice: **"He ain't mad at you. He's scared of a staircase. That's why he's buying. You don't make an offer when you're holding the cards, Carmel. You make an offer when you're holding *a* card."** And about Monday: "I already wrote it. I wrote it a week ago. It's what I saw and when. It's a page and a half. It was always gonna be short. He don't get to think that was him."
5. She locks the cash drawer. The loading dock, because it is theirs: the roll-up door, the cold, the place a futon frame got stuck in August. She has been carrying something since a Thursday night two weeks ago, when she said "My ma says—" and then said "turkey."
6. **The invitation.** "Okay. So. My ma says. Saturday. After. You come up." She says it to the dumpster and then makes herself say it to him. **"Ray's gonna wear the apron. He's got one, it says something stupid, my sister bought it. There's euchre in the basement and you're gonna get beat by a seven-year-old, she cheats, we let her. My nonna's gonna look at your hand and say something in Sicilian and I ain't translating."** A breath. "It's a bi-level. There's a Mary in the yard. You don't gotta say anything about the Mary."
7. He says yes. He means it, and she can tell he means it, and for one second her whole face is unguarded. Then: "Don't bring nothing. No. Bring a pie from a store and say your ma made it. My ma'll know. She'll like you for lying."
8. And his: he has already called. Ellen said, before he finished: "Is it the girl from the hot dogs? I liked her. Tell her I liked her. No, don't, I'll tell her." **"Thursday. Carmel. You eat at yours at one and you drive down and eat again. That's nine chairs."** Dani: "Two turkeys in one day." "Yes." **"I'm from the Region. I can eat for a living."** She kisses him against the roll-up door, which booms.
9. 12:25. She goes up to five. On the back of her left hand, in pen, *11/23*, gone over twice.

**Choice `e10m3_envelope` (minor).** Prompt: *Her envelope is on his list. She dated it. You both initialed it.*
| Option | Tag | fx | Result |
|---|---|---|---|
| All three, by name, and that he knows about her envelope. | All of it | flag `daniOffer:'all'` | "He wants my *collars.*" The laugh like a dropped tray. "Tell him they're in my bra. Tell him come get 'em." Then, not laughing: "How's he know about the envelope." Neither of them knows. She adds it to a list she keeps |
| The three things, and ask her where she wants hers kept. | Ask | `wes.asks` +1; flag `daniOffer:'asked'` | "Where it is. Where I put it. I ain't telling you where, and that's not about you, that's so you can't be asked." She is a 21st Century Scholar and has thought about discovery. "Good question, though. Keep asking me stuff. It's hot" |
`log`: "Thursday, midnight. The loading dock. Saturday, after."
**Needle-drops.** None; the dock door, and far off a car with "Empire State of Mind" (Oct 2009) going by on Fee Lane.
**Audit hooks.** **Joy.** She is funny in every beat and in love in most of them. She invites him because she wants him in her basement, and for no other reason the page knows. **No "last," no elegy, no narration that knows December.** She does not say Caroline's name; when he gets to "a page in a notebook, in a very nice hand," she says "Yeah, I know whose," and keeps going. He does not think about a porch that has not happened. The grant letter is not mentioned. Ray is not humiliated in advance: the Warsaw wound is not reopened. **No option withholds the Offer from her** (it is the save).

---

#### `cut_mail` — "Certified" (cutaway)
**Location:** the Bloomington post office counter; then a truck behind Kilroy's · **Time:** Fri Nov 20 · 3:50 PM; 4:20 PM · **POV:** ensemble (Colin; Brick) · **Target:** 400
**Purpose.** The No leaves the building. One weapon changes state without anybody firing it: after this, question nine is a written statement to a national organization.
**Beats.**
1. Colin Ambrose in line with a manila envelope and a green certified-mail card. Thirty-one acknowledgments, alphabetical. He has read none of them: "The form needs an answer. I don't." He has also, since a Wednesday in a library, been very calm. He prints the national's address from memory. The clerk stamps it. He keeps the receipt in his wallet behind a card from a law firm that represents nobody called JRD.
2. On the steps he does the arithmetic he does every day now. Sixty days from October 26 is Christmas. He has not told the house about January.
3. Brick's truck, the lot behind Kilroy's, his Sunday job on a Friday. The LG on the dash. **G**, 4:19: ***forms go today, right? tell your retriever december's long.*** Brick reads it and does not answer it, because he was told to keep the phone, not to use it. He sets a keg down very carefully, which is how he does everything that is not hazing.
**Audit hooks.** Colin does not know what Wes ticked or that there is anything to know. **Brick's text is received, not sent; nothing is forwarded to Wes on the page** (he is blind). No real postal detail beyond a green card and a stamp.

### ACT THREE — THE BUCKET (Sat Nov 21 – Mon Nov 23)

#### `tailgate` — "Lift on Three"
**Location:** Lambda Nu's front lawn, North Jordan · **Time:** Sat Nov 21 · 11:30 AM to 2:45 PM · **POV:** wes · **Target:** 1,500
**Purpose.** The annual set piece, at full ensemble, played for joy with a street running through it. Connor sets foot on Wes's ground for the first time since a parking lot. Two tailgates forty feet apart, and nobody crosses.
**Beats.**
1. **The couch.** Strand has decreed it: the chapter-room sofa, on the lawn, facing the street, "as a statement of values." Wes has one end, left-handed, the right riding on top like a passenger. Dani has the other end, in a Bears fleece and his Kelley lanyard. **"Lift on three. Not your three. Mine."** It is the first thing she ever said to him, on a loading dock in August, and she knows it, and does not make it a thing. On the porch steps: "You carry a couch like a guy dancing."
2. The lawn: a grill made from half a drum; Herman B in a crimson bandana and a tie; Dell's cornhole boards painted with JRD in a circle with a line through it; Teo in his referee stripes working a cash box for the D90 fund (on `nikon:'floor'`); Isaiah, eating standing up, being asked by three brothers whether Crean knows his name ("He knows my number. It's a start"). Sully arrives at one, bright as a struck match, and is gone by two. Tack watches him go.
3. On `offer:'card'`: Lincoln, at the grill, in the necktie. "You spent my photograph." "I did." **"In my country one asks the photographer. Also in yours."** He hands Wes a hot dog anyway. `lincoln.bond` −1.
4. **Connor.** A white F-150 with a Purdue flag on the antenna and three engineers in gold in the bed. He unfolds out of the cab, six-four, and apologizes to the mailbox for the mirror. He is holding a child's plastic sand bucket with an oak-grain contact-paper label. **"Bucket's coming home with me. You can visit it at Thanksgiving."** Then he sees the hand. The hug is a beat too careful, the way it has been for nineteen months, and today there is a reason for it and he does not know yet that there is.
5. Connor and Dani, which takes four seconds. "You're the one from the hot dogs." "You're the one who apologizes to furniture. Your sister texts my boyfriend about you." "Which sister." "The scary one." "…Nora." "I *like* her." Connor looks at Wes over her head with an expression Wes has not seen on him since they were kids: plain, uncomplicated approval.
6. **Across the street.** Zeta's lawn is catered. A tent. A banner. A man in a barn coat with a senator's handshake working the alumni, and beside him his son in aviators with a strip of white tape under the bridge, laughing with his mouth open because that is how he breathes this week. Reid at the bar in a blazer. One step down from Reid, in the camel coat, with a paper cup she is not drinking from: Caroline. **She does not look across the street. It is how he knows where she is.**
7. Connor, who misses very little for a man that size, follows nothing, because Wes's eyes have not gone anywhere. He says only: "That's the house." "That's the house." "Huh." He turns his back to it and asks Dell how the boards are weighted.
8. On `nikon:'sold'`: on the Dex lawn two houses up, a sophomore with a D90 on a new strap is photographing a keg stand. Lincoln looks at it the way you look at an ex at a wedding. "He has the white balance wrong."
9. The Marching Hundred goes by on Seventeenth, three blocks off, all drumline and brass. Dani, at his shoulder, chewing ice: "Saturday. Don't forget. I told my ma. She's cleaning the *garage.*" 2:45. Everybody walks.
**Needle-drops.** Ke$ha, "TiK ToK" (Aug 2009), the Lambda Nu porch speakers; Kenny Chesney from the tent across the street; "Indiana, Our Indiana," the Marching Hundred, at a distance.
**Audit hooks.** **Wes and Caroline do not speak, wave, nod or look.** The privacy canon is the scene's spine: two lawns. Strickland does not cross; neither does Reid. The senator is fictional, unnamed on the page beyond "a state senator," and says nothing. Dani and Connor liking each other is unshadowed. No real player or coach is named.

---

#### `bucket` — "Thirty-Eight, Twenty-One"
**Location:** Memorial Stadium, a men's room under the west stands · **Time:** Sat Nov 21 · about 6:35 PM, the fourth quarter · **POV:** wes · **Target:** 1,500
**Purpose.** Bible: the brothers "have their whole relationship in a stadium bathroom without mentioning the one thing." Connor pulled him off a boy in a parking lot and nearly got hit for it, and has never said so. He will not say so here. What he can do is ask twice.
**Beats.**
1. The game in six lines, from the concourse. Purdue's senior quarterback has thrown four touchdowns. Indiana got it to ten with a long one in the fourth and the student section stood up for the last time this year; then Purdue went thirty-one yards with two minutes and change left, and that was that. 38-21. Four and eight. The visitors' corner is singing.
2. The men's room: a trough, a line of sinks, cinder block, the sound of fifty thousand people giving up overhead. Connor has followed him in. He has the plastic bucket under his arm. He checks under the stalls, which is a thing he does not know he learned from television.
3. The safe channel first. "You scored twenty-one. On us. I want that noted." "We're a basketball school." "You're oh-and-two in Puerto Rico." "I room with a guy who didn't make the plane. I've heard."
4. Connor runs water he does not need. He looks at the gauze in the mirror, not at Wes. **"You good?"** "Yeah." The water runs. Connor shuts it off, and dries his hands, one finger at a time, like their father.
5. He turns around. He is very large and he makes himself smaller to do this; he has done it all his life. **"You good?"** **Choice `e10c5_connor`.**
6. Tail. Overhead the band plays the visitors out. Connor sets the plastic bucket on the sink, and it slides, and he catches it, and says "sorry" to it. At the door: "Mom's doing nine chairs. She called me about chairs." "I know." "She's happy, Wes. I haven't heard that in her since—" He does not finish; the family does not finish that sentence. "Bring the girl. She's good."

**Choice `e10c5_connor` (major).** Prompt: *He asks it twice. The second time he means it.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "No. I did it again. Last Saturday. One. Somebody stopped me." | Truth | `fatherSon` +0; flag `connor:'truth'`, `connorKnows14` | Connor sits down on the edge of the sink. It holds; he would not have bet on it. "One." "One." "Who stopped you." "A girl. She put her hand on the back of my neck." Connor's face does something Wes cannot read, because he was not there to see his brother do the same thing in a parking lot with all of his size. "…Dani?" "No." "Does Dani know?" "All of it. That day." A long breath. **"Okay. Who's the girl."** "Reid Halloran's girlfriend." Connor looks at the wall, in the direction of a street. "Huh." Then the hug, and it is a beat less careful than it has been since April of oh-eight. Not none. Less |
| "I'm good." | The fade | `wes.want` −1; flag `connor:'good'` | Connor nods. He has asked. That is the arrangement. "Bucket's coming home with me." The hug is exactly as careful as it was at the truck. In the mirror, leaving, he looks at the gauze one more time and files it where he files things |
| "Are you? You've asked me that twice a visit for a year and a half. Nobody asks you." | Ask him | `wes.asks` +1; flag `connor:'asked'` | Connor laughs, once, startled. "I'm an engineer. I'm load-rated." Wes waits. The band overhead. **"…No. Not always."** He does not say why and Wes does not push; it is the size of a half-second and both of them know which one. "Thanks for asking." "You good?" Wes says, and Connor, for the first time, gets to hear it. "Ask me at Thanksgiving." |
`log`: "The Bucket. Thirty-eight, twenty-one. A men's room. He asked twice."
**Needle-drops.** "Hail Purdue," through concrete.
**Audit hooks.** **Nobody says "Grant," "Mahler," "the lot," "Nora" or "that spring."** Connor never mentions the half-second (cast bible). On `truth`, Wes names Caroline by her public description and nothing in the prose leans on it; Connor's "Huh" is his own. Score and season record are the only stated facts (H); the long touchdown and the thirty-one-yarder are unattributed. No real name.

---

#### `cut_candle` — "Next Year" (cutaway) · **TIER-1** (Caroline; Whitney step seven; sealed-aware)
**Location:** Kappa Rho, the front hall and stairs · **Time:** Sun Nov 22 · 9:00 PM · **POV:** caroline · **Target:** 550
**Purpose.** What January costs, shown in candle wax. The cost of a hand on a neck, eight days on. Whitney adds one line to a pad and does nothing.
**Beats.**
1. The chapter's dessert before break; legacies-in-waiting are asked for the last half hour, in dresses, and stand along the wall. Dot Pemberton's pound cake. The lights go down. A candle goes hand to hand around the circle of sisters, once for friendship, twice for a pin, three times for a ring. It goes three times. A senior blows it out and the hall screams.
2. Caroline claps at the correct volume. On the staircase behind her the composites climb by year. She is standing so that she faces away from them, and she chose the spot before the lights went down.
3. Bitsy Hargrove, across the circle, looks at her over the smoke. It is a warm look. It says *next year,* and it says *one entry,* and it says both with the same eyes. Later, at the cake, in a voice for two: "I had your column clean to January, Caroline. I'd like the one to be lonely." "It will be." "I know it will. That's why I'm telling you instead of your mother."
4. Bernie, in the good cardigan, hands her an envelope with nothing written on it. Forty dollars. "November." "Bernadette." "Don't. It's a receipt." Kasia, beside them, in black that is not a costume this week, takes a second piece of cake "for a woman who is standing up."
5. **Whitney**, at the foot of the stairs, has been watching none of it and all of it. When the candle passed in front of the wall of legacies, every girl looked at the flame. One looked, for less than a second, at the face of a small gold watch she does not usually wear. Whitney opens the monogrammed pad in the coat closet. Under ***Seen: 1. K.*** she writes one item for January, and underlines nothing: ***"Just friends."*** With the quotation marks. She is flying to Louisville on Wednesday. It will keep.
**Needle-drops.** The chapter's candlelight song, unquoted; then somebody's iPod, Taylor Swift, "Fifteen" (2009).
**Audit hooks.** [SEALED] The composite is behind her and is not looked at; **no year, no gap, no name** (plant #3 is S2's). No Carrow yet (that is Thursday). Caroline wears her own watch tonight and the page does not say why. Whitney acts on nothing and speaks to no one. Bitsy is not a villain: she is doing Caroline a favor and it is terrible.

---

#### `cut_okafor2` — "Short" (cutaway) · **TIER-1** (Dani)
**Location:** Briscoe, Mrs. Okafor's office · **Time:** Mon Nov 23 · 9:05 AM · **POV:** dani · **Target:** 450
**Purpose.** The 11/23 on her hand comes due. She turns in what she saw and when, and nothing else, and it is exactly as long as it was always going to be.
**Beats.**
1. The spider plant. Glasses on a chain. Dani puts down a page and a half, typed in the library, signed with the whole *Daniela.* Okafor reads it at the speed of a woman who taught civics. "This is short." "It's what I saw and when. You said don't write what I think."
2. "Is there anything else about that page that the Dean should have, Miss Castellano?" **"Not that's mine to give you, ma'am."** "That is the same careful sentence." "It's still true." Okafor looks at her over the glasses for some time, and then decides something.
3. She turns a second sheet around on the blotter. "I wrote one as well. It says a clerk on work-study found a discrepancy in a weekly audit and reported a missing page to her supervisor before nine the next morning. It says that is what the procedure asks for. I have signed it." A beat. "The Dean's office will want to speak with you in December. You'll have me in the room."
4. Dani does not say "I need help" and has not been made to. She says "Yes ma'am," and takes a butterscotch from a dish that is not there; it is peppermints here. She takes two.
5. The lobby drinking fountain. She scrubs *11/23* off the back of her hand with her thumb. It takes a while; it had been gone over. Then she uncaps the pen with her teeth and writes, smaller, in the same place: ***SAT.***
**Audit hooks.** She leaves the copy out and puts nothing false in (E9 `cut_okafor`). **"December" is a meeting, not a hearing; no date, no charge, no panel.** Strickland's "write short" is not in her head: she said Thursday it was always going to be short and the scene keeps her word. The grant is not mentioned. No shadow.

---

#### `wells_seven` — "Problem 10-C" · **TIER-1** (Wes and Caroline, 2 of 4)
**Location:** Wells Library, 4th floor · **Time:** Mon Nov 23 · 8:30 PM to 10:15 PM · **POV:** wes · **Target:** 1,900
**Purpose.** She has a draft with her boyfriend's name in it and the person it happened to has not said yes. He has an offer that would burn a page of her handwriting. Neither can say any of that in front of a third chair, so it is an accounting problem. **This is where the bible's "Tell Caroline about the Offer" lives on this save, and where her decision is made in front of him without being announced.**
**Beats.**
1. The clipboard has been altered in pencil: *Kincaid, W. (+2). MON.* She, sitting: **"The Tuesday quorum meets Monday. The desk has noted the irregularity and approved it."** Lincoln: "I was told Tuesday. I came Monday. I am the only one here who followed instructions."
2. Why Monday: tomorrow everyone goes. Lincoln is going to East Chicago with Teo ("a homestay. I will be shown a steel mill and a grandmother"). She is driving north Wednesday morning. She does not say where Wes is going and does not ask.
3. The supplement has a new page. Chapter twelve, contingencies revisited. **10-A** and **10-B** are real problems and she makes them do them. Lincoln gets 10-B wrong on purpose to see whether she will be unkind. She is not. "Mr. Zhou has been reclassified. He's a long-term investment." "I accept."
4. The watch. On `invite:'said'` she opens here; otherwise at the statements. Not a question: **"Statement. On the fifteenth the desk wound an instrument and returned it. It has not seen it worn."** "It's a buckle problem." "Received." She does not offer. Her hands stay on her side of the table, around a pencil. Lincoln looks at both of them and, with great tact, at the ceiling.
5. **10-C is his.** He has to bring it; she will not ask. **Choice `e10c6_tell`.**
6. **Her ruling, on every road, said as accounting.** "Working papers don't belong to the firm. They belong to the engagement. A firm that burns them to get easier terms from a lender hasn't reduced a liability, it's created one and booked it to somebody else." The pencil. **"And June is a term. A term has a counterparty and a signature. A term can be sourced."** She writes *June* on the legal pad, small, and draws a box around it.
7. Then the question that is the whole scene, in the building voice, as if asking about a footnote: **"Has the client been consulted? The original client. The one the engagement is about."** By `offer`:
   - `owen`: "He was asked. He said not yet. January." Her pencil stops. It is a full two seconds. "…Then that's the disclosure date. It's his. The firm is only borrowing it." She does not look up. Something has been settled for her that he will not see until a cutaway.
   - `no` / `card`: "No. I answered for him. Then I told him." "And?" "He said not yet. And he said *ask* me." **"Then that's the next problem, Kincaid. It isn't in the supplement."** A beat, lighter, to let him up: "It's in chapter thirteen. Everything's in chapter thirteen."
8. The laugh. Lincoln, who has been very quiet: "I have a question about 10-C. Is the lender handsome?" Caroline, without a pause: **"The lender has a splint."** Then she hears herself, and so does Wes, and Lincoln says "Ah," and all three of them look at the open door.
9. Statements at ten. Hers: **"The desk leaves Wednesday morning for Illinois. It returns Sunday. The desk does not correct from Illinois; the reception is poor and so is the company."** His: by `tell`. Then: "There's no quiz. There's a holiday." "Kincaid." "Whitlock." "Zhou," says Lincoln, to nobody.

**Choice `e10c6_tell` (major, hidden ◆).** Prompt: *A third chair. An open door. A page of hers is on a man's list.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Give it to her as a problem. All the terms. Ask for a ruling. | The problem | flag `tell:'problem'` | "10-C. A small firm's note is held by a related party. The related party offers to forbear until June if the firm destroys its working papers. Three sets. One of them is in the auditor's own hand." She writes it down as he says it, word for word, because that is what she does. Beat 6. At 11:57: ***Correction: Problem 10-C was presented as hypothetical. The desk has ruled on it as though it were not. The desk is closed.*** |
| The terms. Then: "I'm not asking you to protect me." | Don't protect me | flag `tell:'dont'` | Her eyes come up, once, the whole way. **"The desk had not offered."** A beat. **"The desk notes that it was about to."** Beat 6, and the question in beat 7 lands harder for it: he has taken himself off the scale and she still will not move without the client. 11:57: ***Correction: Mr. Kincaid has released this desk from an obligation it did not have. There is another, and it is not to him. The desk is closed.*** |
| The terms. Then ask her to hold what she has. | Ask her | `caroline.trust` −3 (7); flag `tell:'kill'`, `askedToKill` | He says it as accounting and it is still what it is. She puts the pencil down. "You're asking the auditor to sit on a finding because of what it would cost you." "Because of what it'd cost him." "You said *hold.* He didn't." She picks the pencil up. Beat 6, cooler. 11:57: ***Correction: Mr. Kincaid has asked this desk not to publish. The desk had already decided. It would have preferred not to be asked.*** He has done the Kincaid thing by proxy and been told so in forty words |
| Don't bring it. It's hers to ask. | Hold it | `caroline.trust` −1 (9); flag `tell:'none'` | 10-C goes undone. At the statements she supplies it herself: **"The desk is aware that a meeting took place on Thursday. It was told so by a person who thought it was funny. The desk has not been told the agenda and is not asking."** Then she gives beat 6 anyway, as a general principle, to Lincoln, and beat 7 is cut. She will hold the draft for her own reasons and he will not know there was a draft |
`log`: "Monday. Three chairs. Problem 10-C."
**Needle-drops.** None.
**Audit hooks.** **Three people, an open door, nothing said that the hallway could not hear.** No "Wes." No touch; **she does not buckle the watch and does not offer to** (ruling 3). She never says "Owen," "Reid," "Garrett" or "draft": "the client," "the lender," "a finding." **No option makes her publish** and none makes her promise not to. One laugh (the splint). He does not text first. On `kill`, the trust loss is the season's only one and `era.gauge` takes the bible's −4.

---

#### `cut_draft` — "Held" (cutaway) · **TIER-1** (Caroline; sealed-aware)
**Location:** Read Center, the room at the end · **Time:** Mon Nov 23 · 11:20 PM to 11:57 PM · **POV:** caroline · **Target:** 450
**Purpose.** Bible: "the most journalistic thing she is capable of." She has the story and does not run it. The player sees the cursor.
**Beats.**
1. Ruth Ann asleep with her hair down, a Greyhound schedule under her alarm clock with one departure circled. The laptop. *The Fifth Paper,* the editor's window, an unpublished post: fourteen hundred words, a headline in capitals the camera does not hold on, a paragraph that begins with a time, **2:51 a.m.,** and a name that appears in it four times. It is her boyfriend's.
2. Her BlackBerry, an hour old, from that name: ***garrett had ur buddy kincaid in for a chat thurs. said he was v polite. lol. u packed?*** She has answered: *Nearly.* A **D**, then an **R**.
3. The cursor is over *Publish.* It has been there before. She reads the post from the top the way she reads everything, for one wrong word. There is none. That is the trouble with it.
4. She does not press it. She opens the post's title and types, in front of the headline, four characters and a date: ***HOLD — JAN.*** (On `tell:'none'` or where `offer` gave her no January: ***HOLD.*** and nothing after it.) She saves. The window closes on a list of drafts, of which this is now the only one with a label.
5. The black notebook. She writes one line under the day's date, and the camera is on her face, not the page. Then the phone, 11:57, and the correction for his road (see `wells_seven`). **Send.** She puts the phone face down on the notebook, which is face down on the steno pad.
**Audit hooks.** [SEALED] **Why this story, of all stories, is not seen.** The headline is not read. The word "Library" is not on the screen. Nothing says she has another file. She does not delete the draft on any road (the bible's "deletes" is superseded: it is held). Reid's text is stage two: fond, incurious, a joke about a newspaper he has not read.

### ACT FOUR — THE STREET EMPTIES (Tue Nov 24 – Wed Nov 25)

#### `dani_tue` — "See You Thursday" · **TIER-1** (the Wes/Dani scene; heat 5; fully dramatized; happy)
**Location:** Dani's room, Briscoe 5; then the loading dock · **Time:** Tue Nov 24 · 1:15 PM to 4:00 PM · **POV:** wes · **Target:** 2,500
**Purpose.** DECISIONS: a romantic scene in every episode, never summarized; 10.G #146: **heat 5, dramatized, happy, not framed as a last time.** The direction this time is *nobody to be quiet for* and *the hands come home.* After the stairs they hung at his sides for ten days and she stood there and did not ask. Today he brings them. It is the easiest they have ever been with each other, in daylight, in an empty building, with a duffel open on the floor. **Nothing in it knows what month comes next.**
**Beats.**
1. The fifth floor at one o'clock on the last day: doors propped, a vacuum abandoned mid-hall, the RA's door shut with a checklist taped to it and a marker line through her own name. Jess left Monday. Kristen is the ride north, at four, from the dock. Every room on the hall is a held breath.
2. Her door is open. A Merrillville Pirates duffel on the floor, half packed; the iPod on its dock; a cup of ice sweating on the desk on a stack of index cards. She has her back to him and is folding a shirt badly. **He does not knock on the frame.** He crosses the room and his hands go where they used to go without being sent, one at her waist and one flat on her stomach under the fleece, and she goes still, the shirt in the air.
3. **"There they are."** She does not turn around yet. She puts her own hand over his right one, over the gauze-less knuckle with its ten-day scab, and presses it in harder. "I wasn't gonna say nothing. I had a whole plan about not saying nothing." "I know." "I was gonna be so *cool.*" She turns around. She is not cool. She kicks the door shut with her heel and it slams the length of an empty hall, and she laughs at the size of the noise.
4. **The scene (heat 5, on the page, literary-raw; about 1,300 words).** Plain words for all of it. Clothes go where they go; the lanyard is the last thing off her and she hangs it on the bedpost like a referee's whistle. The blinds are up; the fourth window; a gray afternoon.
   - **What is new, and it is the scene's whole direction: he does not ask.** Not once. No checking, no paperwork, no "is this." He has been careful with her since August in a way she teased and let stand. Today his hands simply know their business, and his mouth, and he moves her on the narrow bed the way you move something that is yours to move and that will tell you loudly if you get it wrong. She notices in the first minute. She says nothing about it. She says, instead, a great many other things.
   - **And she is loud.** She has spent thirteen weeks with her hand over his mouth and her face in a pillow because of a cinder-block wall and an RA. There is no wall today. The first time she hears herself she stops, eyes wide: "Oh, that's what I sound like." Then she does it on purpose. "Make a noise, Carmel. For once in your life. Nobody's home." He does. It surprises him more than it does her.
   - He laughs during it. It is the first time on the page. She has said something filthy and exact about his accounting professor, mid-stroke, and he loses the rhythm entirely and has to put his forehead on her collarbone, shaking, and she holds his head there with both hands and laughs into his hair until it turns back into the other thing.
   - She comes the first time under his mouth with her heels on his shoulder blades and one hand flat against the cinder block over her head as if holding the building up. The second time on top, because she likes the leverage and says so every time, with his hands on her hips and her eyes on his, open, as they have been since a Friday in November. He comes with her name in his mouth, the short one. She keeps him inside her after and does not let him apologize for the weight.
5. After. She is on his chest, heavy, eating ice out of the cup and putting the cold of her mouth on his neck to make him jump. The iPod, on shuffle, finds something of her father's, a harmonica and a screen door. "Skip it." He reaches. "No. Leave it. It's Ray's. He'd know."
6. **Thursday and Saturday, as logistics, on his sternum.** What does she call his father. ("Jim." "I'm gonna call him Doctor. He's gonna hate it. It's gonna be great.") Does his mother hug. ("Like a customs inspection.") Her side: the exit off 65, the Mary, the apron. **"My dad said to say hi to your dad. He practiced it. Don't make it weird."** It is the nearest anyone has come to closing a thing from September, and it comes from Ray, by way of his daughter, in a bed. Wes says he won't make it weird. "You will. It's fine. He will too."
7. 3:20. She packs for real, naked but for the fleece, narrating. He finds the tape. It was promised a week and a half ago on a gym floor: a strip of blue painter's tape, **D.C.** in marker. She takes his accounting book off her desk, where it has been since he came in, opens the back cover and presses the strip down inside it with her thumb. The book falls open, as it always does now, at chapter eight. A photocopy. She looks at it. She closes the book on it. **"Paper walks. That one better sit."**
8. **The buckle.** 3:40. The Hamilton is on her index cards; he took it out of his pocket with his keys. She picks it up by the strap. "You been carrying this around like a hamster." She takes his left wrist, turns it up, and does the buckle herself, quick, like a girl who has dressed three younger kids for school. She puts the pin through the hole inside the worn one. "You lost weight. Your ma's gonna blame the school." She turns the wrist over and taps the crystal twice with a chipped red nail. **"Tenure reinstated."**
9. The dock. Kristen's Cavalier, hazards on, a laundry basket in the back seat. Cold. It is the roll-up door where a futon frame got stuck. **Choice `e10m4_dock`.** She gets in. Through the glass she holds up two fingers, then one, then the two again: *Thursday. Saturday.* Then she is rummaging for ice. The car goes up Fee Lane with its hazards still on.
10. He looks at his wrist. It is on. It sits a little higher on the bone than it did.

**Choice `e10m4_dock` (minor).** Prompt: *Four o'clock. Her ride is running.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "See you Thursday." | Plain | flag `dock:'thursday'` | **"See you Thursday. Then Saturday. I got you booked."** She kisses him once, hard, like stamping a form |
| "Tell Ray I'm bringing a pie my mother didn't make." | Joke | flag `dock:'pie'` | The dropped-tray laugh. "He's gonna *love* you. He's gonna pretend he don't for an hour. Time him." Then the line above |
| "Thanks for doing the buckle." | Thanks | flag `dock:'buckle'` | She looks at the wrist, and at him. "It ain't a favor. It's a watch. It goes on a guy." A beat, softer, real: "I like it on you. I like you with it on." Then the line above |
`log`: "Tuesday afternoon. Nobody home. Tenure reinstated."
**Needle-drops.** Lady Gaga, "Bad Romance" (Oct 2009), the iPod when he comes in; Bruce Springsteen, "Thunder Road" (1975), after. Titles only.
**Audit hooks.** **Dramatized door to door; no summary bridge standing in for the intimacy; no consent check-in beats (DECISIONS), and here their absence is the point and must read as ease, never as force:** she is audibly, verbally, physically delighted throughout and runs half of it. Not rough: that is another woman and another year. No duration phrasing; both are eighteen. **No elegy, no "last," no "for now," no narration that knows December. "See you Thursday" is a plan, and they keep it.** She does not say Caroline's name; he does not think it. The tighter hole is hers and is not explained. "You don't look at me like that" stays held. The grant stays hers. He has not been to a porch yet and nothing in the scene anticipates one.

---

#### `closing` — "Last Man on Jordan"
**Location:** Lambda Nu, the house and the front steps · **Time:** Tue Nov 24 · 9:30 PM to Wed Nov 25 · 12:58 AM · **POV:** wes · **Target:** 900
**Purpose.** Empty the street on the page, one car at a time, so that when a girl says there is nobody left on it the player has counted too. Deliver Tuesday's answer on the Owen road. End on a starter motor.
**Beats.**
1. Colin's checklist on the front door in fountain pen: thermostat, taps, the Den lights, *dog fed 6 a.m. (he will claim otherwise)*. Mrs. Fairbanks comes for Herman B at seven. Until then: one pledge, one bulldog, twenty-six rooms.
2. **Tack**, 9:40, a duffel over one shoulder, truck running. He stops on the walk. **"Watch check."** Wes turns his wrist. **"On."** Tack looks at it longer than at a watch. "Who done the buckle." "Dani." "Good hands." He looks across the street, and back. "You square with him?" By `offer`: "He gets an answer tonight" / "I said no" / "He knows there's a picture." Tack, on all three: "Then it's a long winter. I been in those. You eat, you sleep, you don't go looking." On `tack10:'cant'` he says only "Watch check," hears "On," and goes.
3. **Brick**, 10:15, last brother out, the kegs returned. On `tack10:'told'`, Wes says it: "I told Tack. All of it." Brick takes that standing up. "Figured. He's been looking at me like a guy reading a gauge." Two fingers. "Keep your head down over break, Carmel. Eat your ma's food." He does not mention a text. He was told to keep the phone, not to use it.
4. **The Tahoe.** 10:40.
   - `offer:'owen'`: it stops at the curb with the window down. Strickland, coat on, a strip of tape where the splint was. He does not get out; it is not his lawn. "Well?" Wes, from his own top step: **"He says not yet. So it's no."** "Not yet is a yes with a calendar on it." "Then you'll have to wait for the calendar." A breath through the mouth; a real smile. "Happy Thanksgiving, Wesley." The window goes up.
   - otherwise: it goes by at twenty with its brights on and does not slow. A hand does not lift from the wheel.
5. By midnight Jordan is a street of dark porches. Zeta's are lit, on a timer, for nobody. Wes on the top step in his coat with six pages of Caulaincourt and a dog's head on his boot. The porch light is on, because the dog likes it.
6. 12:51. A car comes down Jordan from the north with one headlight a little yellow: a Saab. It parks where everybody who visits Zeta parks, in front of Lambda Nu, because Zeta's own curb is painted. A figure in a camel coat gets out and crosses. She goes up Zeta's walk, up three steps, to the porch swing. A garment bag has been left across it with a note pinned to the hanger. She does not try the door. She comes back down with the bag over her arm, crosses, lays it flat on her back seat, and gets in.
7. The starter turns over and does not catch. Again. A third time, slower. Then one click, and the yellow headlight goes brown, and out.
**Needle-drops.** None.
**Audit hooks.** **She has not seen him yet, or has and has not shown it; he does not call out.** She does not enter Zeta. Strickland stays in his vehicle on a public street; he says nothing actionable. Nobody else is on Jordan after 10:40 and the prose can prove it.

---

#### `porch` — "Twenty Minutes" · **TIER-1** (Wes and Caroline, 3 of 4) · ★ FORK 2 · **THE S1 END-STATE**
**Location:** Lambda Nu's curb, walk and front steps · **Time:** Wed Nov 25 · 1:02 AM to 1:31 AM · **POV:** wes · **Heat:** 0 physical, 5 charge · **Target:** 4,000
**Purpose.** DECISIONS, "S1 FINALE HOOK": **closest without crossing.** One question each, off the record, alone, for the first time on his ground. She tells him one completely true thing: she is not happy. He tells her one that nobody holds. Then a first: his name. **No confession. No touch. No reason given for anything.** It should be the quietest scene of the season and the one the player reads twice.
**Beats.**
1. **The curb.** She gets out. She stands with her hand on the roof of a dead car, and looks north up Jordan, the whole length, and south, the whole length: a person checking a figure. Then at the one lit porch. He has not moved.
   "Kincaid." "Whitlock." Across forty feet of lawn, at one in the morning, in the voice for hallways.
   "My car won't start." "I heard it not."
   **"I've looked up and down this street. I should like it noted that I looked."** "Noted."
2. He gets the Accord from the gravel lot and brings it nose to nose. In the trunk, under a blanket, where his father put them in August: jumper cables in a zip bag, with **a laminated card in Jim Kincaid's block capitals.** He reads it to her by the dome light because that is what the card is for. *RED TO DEAD. RED TO DONOR. BLACK TO DONOR. BLACK TO BARE METAL, NOT THE BATTERY. START DONOR. WAIT. START DEAD.* She, from her own bumper, hands in her coat pockets: **"Your father writes like a ransom note."** "He's a surgeon." "That isn't a defense. That's a second count." **The laugh:** both of them, short, in a street with no one on it, and it carries.
3. He does all four clamps himself. She does not hold the light, pass a clamp or lift the hood prop. She gets in and waits with both hands on the wheel, ten and two. "Now." It catches. The tape deck comes on with the engine, as it always does: a bass line between two notes, a woman's voice, four bars in. On a causeway eleven days ago she turned it off. **She turns it down. Not off.**
4. He takes the cables off in the card's order and reads the last line. *RUN 20 MIN BEFORE DRIVING. DO NOT SHUT OFF.* "The instructions say twenty minutes." She looks at the card, upside down, at arm's length, not taking it. "Then the desk is open for twenty minutes." He looks at his wrist to mark it. One-oh-nine.
5. **The watch.** She has seen it before he finishes looking. **"It's on."** "It's on." A beat. She held that watch for thirty hours and wound it and knows where the strap has worn. **"It's on the wrong hole."** "Somebody did the buckle." **"Noted."** It is her receipt, and she gives it at the usual price.
6. **The property line.** She is at the edge of the walk, on the public concrete. He goes up and sits on the top step, left side. The dog is in the middle. She says it standing where she is: **"I've never set foot on this property. You'll have noticed. There's a column, and I'm in it once. I have until January to be in it once."** She looks at Zeta's timer lights. **"There is nobody left on this street to keep a column."** And she walks up the walk, and up three steps, and sits on the top step, right side, with a bulldog between them. Herman B, who gets up for nobody, lifts his head and puts it down on her shoe.
7. A hand of his on the dog's shoulders. A hand of hers, after a while, on the dog's haunch. **A bulldog apart. At no point does either hand move toward the middle.** Across the street a house is lit for nobody. At the curb one car is running and one is not, nose to nose.
8. The small talk of people with eighteen minutes. The garment bag: "It's a blazer. It's been pressed by someone, and I'm told it wasn't him." Where the desk goes tomorrow: "Illinois." She does not ask where he goes. He says it anyway, because it is the save: "Carmel. Nine chairs. My roommate. And Dani." **"Good."** In the building voice. They both hear which voice it was. She closes her eyes for one second. **"That was the wrong voice. There's no one here to use it on."** A breath. **"Good. I mean it in this one as well."** It is the most generous thing she says all season and it costs her visibly, and the page does not say what.
9. **"Off the record."** Hers first; it is her game. "I have a question I was not permitted to ask on the fourteenth. Rule nine has it. **I am not asking that one, and I'd like it noted that I'm not.**" "Noted." "This one is smaller. It is also not Carmel; rule four stands, and I've never once leaned on it." Her eyes are on the street. **"Tell me one true thing about you that nobody is holding. Not Dani. Not Mr. Tackett. Not your sister. Not me. One thing that's in no one's hands."** **Choice `e10c7_true` (★).**
10. **His turn.** One question. It has to be answered true or she forfeits. **Choice `e10c8_ask`.** Every option arrives, by its own road, at the same four words, and at no fifth: **she is not happy.** She does not say why. He does not ask why. Rule four is standing right there with them on the step.
11. After it, nothing, for a long time. The Saab idles. The tape has run out to hiss. A hand of each on a dog. He is aware of exactly how far it is from his left hand to her right, and that it is the width of an animal that weighs fifty pounds and is asleep. **Neither moves. It is unbearable and they bear it.**
12. One twenty-nine by the Hamilton. He says the time. She stands; the dog complains. She goes down the steps and down the walk. He stays on the step. It is his property and her car, and on a staircase eleven days ago she told him to walk her to it, in front of nine people, and tonight there are none: **"I can find it, Kincaid. I've been walked to it once."**
13. **The first.** She has the car door open. The dome light is on her coat. Forty feet. Not raised; at normal volume, a woman's voice saying his name:
   **"Wes."**
   He is standing. He did not decide to. She has never said it. He has heard "Kincaid" in every voice she owns and "Mr. Kincaid" in print for three months, and never that.
   "That's all. I wanted to find out what it was like."
   "…What's it like."
   **"Short."** A beat. "That's off the record."
   "I know."
14. "Goodnight, Caroline." Three syllables, the way he has said it since a fire stair in August. She cannot say goodnight; she could not on the telephone either. She gets in. She adjusts nothing. The Saab pulls out, a little yellow in one eye, and goes north.
15. 1:30. Across the street Zeta's porch lights go off all at once, on their timer. He coils his father's cables the way his father would and puts them on the back seat of the Accord with the card on top. Then he sits back down beside a dog, in the dark, with a watch on the wrong hole.

**Choice `e10c7_true` (major ★ FORK 2).** Prompt: *One true thing nobody is holding. She has ruled out Carmel herself.*
| Option | Tag | fx | Result (written in full, about 550 words each) |
|---|---|---|---|
| **"I'm paying for something. I've been paying a long time. I don't know how you find out when it's paid."** | The debt | flag `porch:'debt'`, `carolineKnowsDebt`; `otr.played` 6 | She does not turn her head. Her hand on the dog has stopped. "Is anyone keeping the account?" "That's a second question." **"It is. Withdrawn."** A long breath. Then, to the street, in a voice with no desk in it: **"I know something about instalments."** He looks at her. She does not explain it and he, who has rule four on his side too, does not ask. "Okay," she says. His word, his way. *It is the most dangerous answer to the series: now she knows there is a debt* |
| **"On the stairs. Between one and two. I wasn't sorry. I'm sorry before and I'm sorry after, and everybody gets the after. You got it, in your car. Nobody has the during. In the during I'm not sorry at all."** | The during | flag `porch:'during'`, `carolineKnowsDuring`; `otr.played` 6 | He says it to the dog. He waits for the step to get wider. It does not. She has not moved an inch away and she has not moved an inch toward. **"Thank you."** "For what." **"For not making it nicer than it is."** Then, exact, like a person reading back a figure: **"The word stands. I'd like that noted. I checked it against what you just said, while you were saying it. It stands."** She does not say the word. She has said it once, in print, and does not repeat herself |
| "…I forfeit." | Forfeit | flag `porch:'forfeit'`; `otr.played` 6; `wes.want` −1 | "That's your right." She takes out the black notebook, and the pencil, and writes on a back page by the porch light, and tears it out along the stitching, which she has never done. ***Correction: Mr. Kincaid was asked for one thing that nobody holds. He has represented that there is no such thing. This is inaccurate by at least one item. We regret the error.*** He signs it on his knee, right-handed, badly. She reads the signature. "It's getting better. The hand." She folds the page in four and keeps it. He was supposed to keep it. He notices that and says nothing |
| **"You."** | — | **locked** (`e10x_you`) | lockedHint: *Not his to say. Not while somebody's holding his Saturdays.* |

**Choice `e10c8_ask` (major).** Prompt: *One question. She answers true, or she forfeits.*
| Option | Tag | fx | Result |
|---|---|---|---|
| **"Are you happy?"** | Ask it | flag `ask10:'happy'`, `notHappy`, `saidWes` | She looks at the house across the street. Not at any window. At the whole of it. **"No."** That is the entire answer. It is not sad and it is not brave; it is accurate. After a while: "You aren't going to ask the next one." "It's one each." "It is." "And it'd be on the list." **"It would be on the list several times."** |
| **"Why aren't you afraid of me?"** | Ask it | flag `ask10:'afraid'`, `notHappy`, `saidWes` | "Because I know what you'd never do." A beat. **"You're the only person here who thinks that's a secret."** He takes that. Then she, unasked: "That was an answer. It wasn't the arrangement. Each of us was to give one true thing, and that one was about you." Her eyes on the street. **"I'm not happy. That's the whole item. Please don't ask me the next one."** "I won't." "I know. That's why I can say it here." |
| "What's in the notebook?" | Ask it | flag `ask10:'notebook'`, `notHappy`, `saidWes`, `herForfeit` | Her hand goes flat on her coat pocket. **"I forfeit."** She has never forfeited. He writes hers on the back of his father's laminated card with her pencil: ***Correction: Ms. Whitlock is not a planner.*** She signs under it, small, exact. Then: "A forfeit buys a correction. It doesn't buy the other thing; I still owe a true one." To the street. **"I'm not happy. There. Now we're square, and I'd rather you didn't ask why."** He keeps the card. It goes back in the bag with the cables |
`log` (assembled): "One a.m. A dead Saab. Twenty minutes by your father's instructions. She said your name."
**Needle-drops.** Fleetwood Mac, "Dreams" (1977): the Saab's tape deck, turned down, not off, until the side runs out. Nothing else. No car passes.
**Audit hooks.**
- **NO TOUCH.** Search the draft for: clamps, card, pencil, notebook page, dog, step, coat, car door. **Their hands never meet and never occupy the same object at the same instant** except the bulldog, and there never within reach. She does not take the laminated card from his hand: on `notebook` he writes, sets the card on the step, and she signs it there.
- **NO CONFESSION.** Nobody says want, feel, miss, wish, or anything in that family. "You." cannot be chosen. **Her "No" has no reason attached: no Reid, no Lake Forest, no family, no "it's complicated."** If a writer explains it, cut the explanation.
- **Rule nine is named and not spent.** The causeway question stays unasked on every road. It is the season's held thing.
- **Wes does nothing wrong.** She came to him; a car would not start; he read an instruction card. He tells her Dani will be at his table before she can wonder. He says nothing he could not repeat to Dani on Thursday, and he does repeat it (`carmel`).
- **Privacy canon:** the street is proven empty in `closing`. This is the only time in S1 she is on Lambda Nu property, and she says why it is allowed.
- **"Wes." once.** Not in the body of the scene, not in the question, not as punctuation. At the car door, at normal volume, at the end. She does not say "safe." She does not say "sorry."
- **Plants [SEALED]:** #7 echo only on `afraid` ("what you'd never do"), unexplained. "Instalments" (on `debt`) is not a plant and is never glossed. The notebook's contents are not seen. #2: she did not go into Zeta, and the page does not remark on it.
- One laugh (the ransom note). The scene ends on an image.

---

#### `bus_wed` — "The Amount"
**Location:** the Accord; Read Center's curb; the bus station on the south side · **Time:** Wed Nov 25 · 6:50 AM to 8:10 AM · **POV:** wes · **Target:** 900
**Purpose.** 10.G #137: before spring, Ruth Ann's three columns each need one more entry. The morning after the porch she collects on an offer he made on the fifth of November and did not make a favor. She cannot lie and nobody is going to ask.
**Beats.**
1. How it was arranged: a note left at the Briscoe desk on Monday, in a hand like a telegram. *I would like the ride that was offered on Nov. 5. To the bus. Wed., 6:50 a.m. R. A. Yoder.* Dani signed for it. ("Your nurse writes like she's being charged by the word. I like her.")
2. He has slept two hours. He fed a dog at six; the dog claimed otherwise. Ruth Ann is on the curb outside Read at 6:48 in the cream cardigan that is too small, with a canvas bag and a pie box tied with string. She puts the bag on her own knees. She looks, once, at the back seat: a zip bag of jumper cables, a laminated card on top (on `ask10:'notebook'` there is pencil on the back of it, and a small exact signature). She looks at the road.
3. **What she has seen.** A mile of nothing. Then: "Your car would not start." "Somebody else's." "Hm." Another half mile. **"She came in at twenty to three and sat on her bed in her coat. I did not count how long. Then she slept until I woke her at six. She does not, usually. She sleeps like someone listening."** She folds her hands on the bag. **"I am not telling you anything. I'm saying what I saw. It's how I was taught, and it's a different thing."** He says he knows it is. She had the watch on a shelf and the wrist with the pale band, and now she has a morning. She puts them where she keeps things.
4. **Her estimation.** At a light. "On the fourteenth I said I was still afraid of you." "You did." **"I am less afraid than I was. I thought you should have the amount. It is not none."** "Thank you for the amount." "You don't have to thank me for arithmetic." It is nearly a joke. She is learning them from a girl from Kokomo.
5. Where she is going: north, a bus and then a cousin's truck, a kitchen that will have her this year. The pie is for that kitchen. She made it in the Read basement and it is not a peace offering; "it's a pie."
6. **Protectiveness, not made a favor.** The station: a low building, a board that says her bus is forty minutes late. She will not be walked in and will not have the bag carried. "Thank you for the ride. You offered it right." She goes in. He does not leave. He parks across the lot where she would have to look for him to see him, and reads six pages of a French general in a cold car until a bus pulls in and a girl in a cream cardigan gets on it. From her window she can see an old Accord. She had not looked for it. She sees it anyway.
7. Then he drives north himself, toward Carmel, with a watch on the wrong hole and a set of cables on the back seat.
**Needle-drops.** None; the heater fan.
**Audit hooks.** **Nothing here is a talking stage.** No flirtation in any line; that story is spring, between his girlfriends, and is hers to stop. She does not say Caroline's name, and neither does he. She states no conclusion. **Wes does not ask her a single question about her roommate.** The cardigan is Kasia's gift (E7). Her family arrangements stay general.

### ACT FIVE — TWO THANKSGIVINGS (Thu Nov 26 – Fri Nov 27, 3:01 AM)

#### `reggie` — "A Surgeon's Hand"
**Location:** a porch in Warren Township, east side of Indianapolis; then I-465 north · **Time:** Thu Nov 26 · 9:30 AM · **POV:** wes · **Target:** 800
**Purpose.** The promised pickup. A father with a legend his son has carried politely since he was twelve, and an eleven-year-old in Carmel who took it apart with a box score. Reggie takes it back himself, to the one person who can deliver the message. Warm, short, a hinge into the best day.
**Beats.**
1. A brick ranch, a storm door, the porch light on at nine-thirty in the morning. Isaiah in the doorway in the shoes he can run in, a foil-covered pie on his forearm like a football. "My mama dropped it at seven. She said tell your mama it's sweet potato and it's gonna win."
2. **Reggie Booker.** The 1986 photograph, twenty-three years older; arms that have been folded for most of that time, unfolding. He wants the handshake Isaiah promised him, and gets it left-handed, and looks at the right. A ten-day scab over the third knuckle. "Door?" "Door." **"Uh-huh. I had a door like that once."** He lets it go at exactly that.
3. Isaiah carries the pie to the Accord and takes a long time buckling it in. Reggie, to Wes, at the rail, looking at the yard: "He tell you I played down there." "He told me you could play." **"I could play. I never said I wore it. People heard me say it. I let 'em hear it. Twenty years I let 'em."** A breath. "Your little brother read him a box score." "He's eleven. He reads everybody a box score." "He was right, though."
4. **"My boy sat that bench on the thirteenth. Last seat. I stood up fourteen rows back and pointed at him. That's the truest thing I ever did in that building. You tell the box-score man he got it right. Tell him from me."** He does not look toward the car. In the car Isaiah has the window down an inch and is studying the foil.
5. On the porch step, a paper plate under plastic wrap: Reggie's own contribution, deviled eggs, for a house he will never see. "For the surgeon."
6. 465. Isaiah, after four exits: "He tell you?" "He told me." "Okay." Another exit. "He practiced that. I heard him in the bathroom." "It was good." **"He likes a door,"** Isaiah says, and looks at the hand, and they both laugh, and Carmel is twenty minutes off.
**Needle-drops.** Frankie Beverly and Maze, "Before I Let Go" (1981), a kitchen radio through a storm door.
**Audit hooks.** Reggie is not humiliated and is not made a lesson; he chooses it. Isaiah's mother is a pie and a line. No heart talk here (Jim has that beat). No real IU player is named.

---

#### `cut_tables` — "Thankful For" (cutaway montage)
**Location:** Merrillville; Batesville; Carmel, a different street; Kokomo; Noblesville · **Time:** Thu Nov 26 · 1:00 PM to 2:50 PM · **POV:** ensemble · **Target:** 800
**Purpose.** The bible's "in brief," as five tables of about 150 words. Everyone the season has cost something, eating.
**Beats.**
1. **Merrillville, 1:00.** A bi-level off Broadway, a Mary in the yard, a Bears flag. **Ray Castellano in an apron** his middle daughter bought: it has a cartoon steak on it. He is carving with total concentration, a man with one job today and equal to it. Nonna at the head. Gina, Little Ray, Sophia, who is seven and cheats at everything. Denise, to Dani: "Take the Buick. Fill it. Call from his mother's so I know it's a real house." On a hook by the door, in the pocket of Dani's coat, a folded letter from a financial aid office that she has had for three weeks and has told nobody. Ray: "The surgeon's kid. Saturday." "Dad." **"I'm gonna be nice. I practiced."** She is out the door at 1:50 with a foil pan on the passenger seat, "in case their turkey's dry."
2. **Batesville, 1:30.** Julie Renner's refrigerator: a legal-pad page under a magnet from a casket company, *who sent what,* with a new column she has headed *who asked.* By `offer`: one name in it, or none yet. Owen at the kitchen computer on dial-up speeds. He types a status, deletes it, types it again: **thankful to be here. really here.**
3. **Carmel, 2:10.** A larger house on a street Wes knows the name of. A long table; a father who carves like a closing argument. **Cole** next to a brother who is nineteen and handsome on the right side and whom the family has learned, without ever discussing it, to hand things to from the right. The gravy boat comes around on the left. Cole has moved it before he knows he has. Under the table, a phone: the thread GRANT, a draft that says *for me,* eleven days old. He does not send it. He looks at the side of his brother's face, the good side, and says, about nothing: **"One."** "One what?" "Nothing. Pass the rolls." Later, in a bathroom, he finds a status from a kid in his pledge class and types one word under it: ***same.***
4. **Kokomo, 2:30.** The Kowalczyks. A chair pulled out from the table with nobody in it and a plate set anyway. Kasia's mother: "She is standing up. Leave it." Kasia leaves it.
5. **Noblesville, 2:50.** The Reyes dock on Morse, the boat already out of the water. Hannah in a nursing quarter-zip with a diversion agreement folded in the back pocket of her jeans and a plate on her knee she is not eating from. She opens a thread she has had since she was fifteen. Three words, no capital. Send.
**Needle-drops.** A Lions game on four televisions in three counties.
**Audit hooks.** [WRITERS ONLY] Grant Mahler is seen from one side, says three words and is not characterized; **nothing about April 2008 is stated.** Douglas Mahler does not speak. Dani's letter is not opened. Minors (Gina, Little Ray, Sophia) are texture. Whitney and Tanner are not in the montage (cut for length; Whitney's beat was Sunday).

---

#### `carmel` — "Nine Chairs" · **TIER-1** (Dani and the Kincaids; the best day)
**Location:** the Kincaid house, a cul-de-sac off 116th Street, Carmel · **Time:** Thu Nov 26 · 2:40 PM to 7:45 PM · **POV:** wes · **Target:** 3,000
**Purpose.** DECISIONS: **the best day Wes has had all fall.** Play it at length and without irony: a loud, funny, loving family being exactly that, with two guests who fit as if measured. The undertow is not in this scene. Trust the warmth; it is what makes the sink and December cost what they cost.
**Beats.**
1. **The door.** The whiteboard calendar in the front hall, Ellen's hand: *THURS — 8,* the eight struck through, a **9** over it, underlined twice. Teddy is on the porch before the car stops, holding poster board in good markers: **BOOKER,** a number, two A's nowhere near it, and underneath, **DNP = DID NOT PANIC.** Isaiah reads it for a long time. "Can I keep that." "I made it *for* you." "Then I'm keeping it."
2. Wes delivers the message, crouching, exactly: "A man in Indianapolis says to tell the box-score man he got it right." Teddy, grave: "I usually do." Then he looks at Isaiah, and understands something about a father, and does a thing eleven-year-olds can do: he changes the subject to the 1987 bench.
3. **Ellen.** "This is Ellen Kincaid," to Isaiah's face, out of habit, and then a hug like a customs inspection. "Do you eat pork?" **"Ma'am, I eat whatever's between me and the door."** "Good. I didn't find out." **Jim** takes the deviled eggs with both hands as if they were an instrument tray. He shakes Isaiah's hand and holds it one second over. "December for the tilt table?" "Yes sir." "Good. Then today you run."
4. **The game.** Jim's "shoes he can run in" was not a joke. The cul-de-sac, two-hand touch, the Kincaid Turkey Bowl, in its nineteenth year by Teddy's records. Jim is all-time quarterback with a surgeon's release and no mobility. Connor blocks and apologizes to the people he blocks. Maggie is on call until four and is represented by a lawn chair. Nora shoots it on a Pentax from the curb and will not say what she is getting. Isaiah, the only college athlete on the street, plays at quarter speed and still catches everything; Teddy keeps his stats on his arm. Wes plays one-handed with a watch on.
5. **2:52. The phone.** Half-time is a Lions score from the open garage. His LG: a thread he has had since he was fifteen. ***you eating?*** **Choice `e10m5_hannah`.**
6. **3:40. The Buick.** A LeSabre with a Region plate noses into the cul-de-sac and stops the game. Dani gets out in the Bears fleece over a dress, with a store pie in a bag and a foil pan held level. To the whole street: "Who's winning." Teddy: "Dad." "Dad's the quarterback for both teams." "That's why."
   **"Doctor."** "Jim." **"Doctor."** Jim looks at Wes. Wes was warned. Jim, after a second, with the joke that takes strangers a full minute: "Is that a foil pan of turkey you've brought to a Thanksgiving." "In case." "In case of what." "In case of yours." Ellen, from the door, has already decided everything, and comes down the walk with her arms out.
   **Nora,** from the curb, camera down: "Hot dog girl." "Scary one." They shake hands like heads of state. "I *checked,*" Dani says. "I know. He told me you checked."
7. **The line he owes her.** Carrying the pan up the walk, two steps behind everyone, he says it, because it is who he has been to her: **"Tuesday night, late, her car died on Jordan. I jumped it. We sat on the steps twenty minutes while it charged, and we played the question game. I'm telling you because I tell you."** Dani keeps walking. "What'd she ask." "It's off the record." "'Course it is." Three more steps. "Twenty minutes." "By my dad's instructions. There's a card." **"…Okay. Mine."** She looks at his wrist, which is on, on her hole. "Carry that level. If you spill my ma's turkey I'm leaving you for the tall one."
8. **The table, five o'clock.** Nine chairs: Jim, Ellen, Maggie (in scrubs, at 4:55, with her pager face down by her fork: "If anyone here is dying, text"), Connor, Wes, Nora, Teddy, Isaiah, Dani. The plastic bucket is the centerpiece; Connor put it there and Ellen let him. **Grace is Ellen's.** She does not do the short one. She gives thanks for the food and for hands, "all of them, in whatever condition," and then, in the voice she uses for the last line of a poem: **"And for the eighth chair, and the ninth, and the seven I was only just getting used to."** Amen. Maggie, quietly, to her plate: "You were not getting used to it." Ellen hears. It is the only seam in the scene and it closes in a second.
9. The meal as it is in that house: everyone at once. Teddy reads the box scores nobody asked for (three losses in four days on an island; Isaiah: "I guarded Bloomington. Bloomington went undefeated"). Dani and Connor on the Bears, at volume. Ellen reads eight lines of something aloud between the turkey and the pie because she always does, and Dani, who has never been at a table where that happens, puts down her fork to listen, and Ellen sees her do it. Nora is watching her brother like weather, and for once the forecast is fine.
10. **Three pies, judged blind.** Ellen's pecan, the store's pumpkin, Isaiah's mother's sweet potato. Jim tastes as a clinician, with notes. The sweet potato wins, unanimously. Isaiah borrows the hall phone to tell his mother and can be heard saying "No ma'am, the *doctor* said."
11. **Jim.** Over coffee, mildly, the way he asks about a grip: **"How's accounting?"** **Choice `e10c9_jim`.**
12. **Ellen and Dani, at the sink, drying.** Not private; said across a dish towel in front of God and Nora. **"We do the tree late. Jim's on call till the eighteenth. You'll come up the Saturday after your exams. The nineteenth. I'm not asking."** "Yes ma'am." Dani is grinning at a gravy boat. Ellen writes it on the whiteboard on her way past, under December, with a nine-year-old marker that barely works: *19 — DANI.*
13. **Dusk. The feed (phone, `fb`).** On the family computer in the den, Teddy has Wes logged in to show Isaiah the sign's photo. The top of the page: **Owen Renner** — *thankful to be here. really here.* Twenty-two likes. One comment, **Cole Mahler:** *same.* Wes reads the one word. He is in his parents' den, and that name is on that screen, in this house. He closes the window before anyone over twenty looks.
14. **House rules,** announced by Ellen at 7:40 with a dish towel over her shoulder: "Dani is in Maggie's room. Maggie is with Nora. Isaiah is in Connor's. Connor is on the couch; it builds character. Wesley is in his own bed, alone, and I have the ears of a bat." Dani, to Wes, low: "Your ma's a warden. I'm obsessed with her."

**Choice `e10m5_hannah` (minor, phone).** Prompt: *She has asked you this at every holiday since you were sixteen.*
| Option | Tag | fx | Result |
|---|---|---|---|
| *yes. nine people. dani's coming at 4. you?* | Honest | flag `hannah10:'honest'` | ***good. eat the green thing. court was fine. it was a bill.*** then: ***tell teddy luis says he's still a better catcher.*** |
| *about to. how was thursday* | Ask | `wes.asks` +1; flag `hannah10:'asked'` | ***a bill and a class. i start emt in january anyway. i decided in a hallway.*** then: ***eat.*** |
| Answer after dinner. | Later | flag `hannah10:'later'` | At 8:15 he sends *yes. sorry. loud house.* She sends back one letter: ***k.*** It is not unkind. It is a person who ate alone on a dock |

**Choice `e10c9_jim` (major).** Prompt: *He has paid for Kelley. He is asking how it is.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "I took Lowell's seminar. The history one. I've checked that grade more than all the others put together." | The seminar | flag `kelley:'seminar'` | "What's it on." "The retreat from Moscow." **"Tell me the retreat."** And he does: the grip of it, Caulaincourt in the sleigh, what the Emperor said about the cold. His hands come out of his lap. The table goes quiet in the good way. Ellen has the face she has at graduations. Dani, chin on her fist: "Look at him *go.*" Jim, at the end: "That's a clear presentation." It is the highest thing he says about anyone |
| "I don't want to be in Kelley." | Say it | flag `kelley:'said'`, `kelleyTold` | Jim sets his fork down, squared to the plate. Before it can become anything, Ellen: "Not over pie. January." Jim, level: **"Finish the term. In January you bring me a transcript and a plan, and I'll read both the way I read films: all the way through, twice, before I say a word."** "Okay." "That isn't a no, Wes." Under the table Dani puts her foot on top of his and leaves it there. Nora: "Huh." |
| "It's a language. I can speak it." | Halfway | `wes.want` −1; flag `kelley:'language'` | "Most people's work is a second language. That's why it's called work." Connor: "I'm fluent in torque." The table moves on. Nora looks at him a half-second longer than the others. He has faded, at his own table, on his best day, and one person saw it |
`log`: "Carmel. Nine chairs. The sweet potato won."
**Needle-drops.** John Mellencamp, "Small Town" (1985), the garage radio; Carole King, "So Far Away" (1971), Ellen's kitchen CD.
**Audit hooks.** **Warm. No shadow is permitted into this scene** beyond Maggie's one line and a name on a screen. **Dani is happy and it is real;** she gets no filing beat. When he explains history with his hands on `seminar`, the prose does not recall another night she saw those hands. He tells her about the porch (`fact`, not content: rule two holds) and she takes it as "Mine." **Ellen's December 19 is on the whiteboard.** Jim does not ask about the hand at the table: he looks at it once and waits. Nobody says "that spring." Teddy knows nothing. No sex in this house. Real scores (M) are not stated as numbers on the page except "three losses in four days."

---

#### `cut_greenbay` — "Dessert" (cutaway) · **TIER-1** (Caroline; sealed-aware; plant #13)
**Location:** the Whitlock house, Green Bay Road, Lake Forest · **Time:** Thu Nov 26 · 8:10 PM to 9:40 PM · **POV:** caroline · **Target:** 1,300
**Purpose.** The other Thanksgiving. Nobody raises a voice; things are handled. The Hallorans come for dessert. Reid tells the staircase as a party piece, exactly as the witnesses were told it. One sentence of her mother's is the season's second-to-last plant.
**Beats.**
1. Lilies. Floor wax. A dining room that seats twelve, set for four at one end: Graham, Meredith, Nonny, Caroline. The ice-maker in the butler's pantry drops a tray every eleven minutes; she has timed it since she was nine. Dinner was at seven-thirty. Nonny, over sherry, to Caroline only: "You look as though you've been up." "I've been driving." "That isn't what I said."
2. **Graham**, delightful: four newspapers squared on the sideboard in their order, a voice for the turkey, a twenty folded into her palm in the hall with a wink. "For gas, kiddo. The card thing's all sorted. I took care of it." She says thank you. She has the twenty and a card she has not tried since the twelfth.
3. **Eight o'clock. The Hallorans,** all at once, like weather through a door. **Big Tom** in an overcoat that fills the hall, handing Graham a bottle and saying "Counselor" though Graham is not one. **Kitty**, soft, a glass already in her hand from the car: **"Caroline, you're so thin. Is Reid feeding you, or just looking at you?"** **Maeve**, sixteen, in a dress she texted about, attaching herself to Caroline's arm: "CARE. You have to tell me everything about the dance thing. Reid says you danced for a day and a half." **Reid**, a blazer from a garment bag, pressed by someone; he kisses her mother's cheek, then hers, in that order, which is the correct order.
4. **Sean.** Twenty-six, a VP, a Miller Lite in a house with a wine cellar. He goes straight to the Steinway, as he does every year, and plays the left hand of something that was Chopin when Meredith played it this afternoon. Over his shoulder: **"There she is. The little sister."** Caroline: "Sean." Warm, correct, at the right pitch. She asks about the firm. She laughs in the right place. **She is flawless.** Then she goes to see about the coffee, and stands in the butler's pantry with her palm flat on the cold marble until a tray of ice drops, and comes back with the coffee.
5. **The study.** Big Tom's hand on Graham's shoulder. "Give us ten minutes, ladies. Shop." The door closes. It is a heavy door. Through it: one voice, big, level; then for a long time the other, light, doing an anecdote; then the big one, shorter. Meredith does not look at the door. Kitty does. "Tom will be fine," Kitty says, to her glass. "Tom is always fine."
6. **Reid's story,** at the table, over pie, to both families, generous with it: **"You should have seen her. There's a thing at the house, a guy from across the street gets into it with Garrett on the stairs, and Care walks right up and walks him out. Like a Labrador. Hutch says the whole house just stopped."** He is proud. He squeezes the back of her neck. **"She's got a buddy at Lambda Nu now. She's his bodyguard."** Maeve: "CARE." Sean, from the piano: "Whose nose?" "Garrett's." "Ha!"
7. **Meredith.** Unhurried. She has set down her fork. **"Which stairs, darling?"** "The front ones, Mother." A moment that is the length of a breath and has no visible content. **Meredith touches her ring.** "Well. I'm sure it was very brisk of you."
8. Then, the next thing, as if it were the next thing: **"I spoke to Mrs. Carrow on Tuesday. She's handling your recs personally, which is very generous, given everything."** A sip of Sancerre. "So we'll want January to be very quiet." "It will be." "I know it will." It is, word for word, what Bitsy Hargrove said on Sunday.
9. The study door opens. Graham comes out first, mid-anecdote, a little bright. Big Tom comes out second and goes to the sideboard and looks at the four newspapers and squares one that was already square.
10. At the door, coats. Reid, low: "Come back to the house for a bit? Everybody'll be asleep." She looks at the hall, the lilies, the twelve chairs. "Yes." It is she who says "I'll follow you." Nonny, from the stairs, watches her granddaughter go out to a Saab with one yellow headlight, and says to nobody: "Lavinia would have taken the train."
**Needle-drops.** Chopin on the Green Bay Road Steinway, then Sean's left hand; the ice-maker.
**Audit hooks.** [SEALED] **Plant #13 is laid: "Mrs. Carrow… given everything." Nobody explains "everything."** #2 recurs once ("Which stairs?") and #14's ring once; neither is glossed, and Caroline's interior does not react in words. **No sister is named, toasted, or counted in the place settings:** "set for four" is the whole of it. The Library is not mentioned. Sean is ordinary, loud and friendly; **he does not touch her and is never alone with her.** Graham's "took care of it" is not tested. What is said in the study is not heard. Kitty always "Kitty." Maeve is a minor: texture only.

---

#### `sink` — "The Windowsill" · **TIER-1** (the undertow)
**Location:** the Kincaid kitchen · **Time:** Thu Nov 26 · 9:40 PM · **POV:** wes · **Target:** 1,400
**Purpose.** DECISIONS: **one family thing surfaces, and he carries it.** On this save Wes knows he takes the watch off. He does not know it is an inheritance. Jim, who fixes things instead of saying things, says one. It is said kindly, at a sink, with a dish towel, and it changes the object on his son's wrist.
**Beats.**
1. The house going quiet in layers. Teddy asleep on Isaiah's sign. Dani and Nora audible through the ceiling, laughing, which is a sound Wes has not heard out of that room in a year and a half. Jim is washing the roasting pan by hand, because it does not go in the machine. Reading glasses in his hair.
2. **"Let me see it."** Not a question. Under the light over the sink he takes the right hand in both of his, palm, then back, the way he takes anyone's. He presses beside the scab. He bends the finger. **"Third MCP. Twelve days. That's a tooth."** "Yes." "Who left it open." "Student Health." "Good. You never close a mouth. Augmentin?" "Two more days." "Finish them." He turns the hand over. **"How's the grip?"** He has asked it at every dinner for nineteen months and it has never once been about the grip. Tonight it is. Wes makes a fist. "It's fine." "It is fine. You were lucky in the tooth."
3. He does not ask whose tooth. He does not ask where or why. He asks, drying his hands: **"Did you stop?"** **"I was stopped."** Jim nods slowly. "That's an honest verb."
4. Then he sees the watch. He has seen it all day. He has waited. He takes Wes's left wrist now, and looks at the strap: the worn hole, empty; the pin through the one inside it. He does not ask about that either. He looks at the window over the sink. It has a sill. There is a jar of bacon grease on it and a plant Ellen is failing to kill.
5. **The thing.** In the voice he uses for a consult, soft and exact. **"Your grandfather had a sill like this. Sample Street. Over the sink. He'd take that off and set it there. Before."** A beat. "Every time. He was careful with it; he didn't want to break the crystal. That's all it was. A man taking care of a watch." Wes has stopped moving. "I was nine, ten. I could be in the yard. A watch doesn't make a sound going down on a painted board, Wes. I heard it anyway. We all did. Your uncle would be out the back door before the strap was flat."
6. "He was nice to me," Wes says. It is what he told a girl on a twin bed in September. **"He was. To you. He was dry twenty-three years by the end, and you were what he did with them. You were the birdhouses."** Jim hangs the towel on the oven door, squared. **"I gave it to you because I thought the watch had retired, too."**
7. **Choice `e10m6_hold`.** Jim has turned around. **"Do you take it off?"**
8. On every road he ends in the same place, a hand flat on the counter. **"Nobody ever held his. I want you to know that. There wasn't anyone in that house who could have walked up to him."** He looks at the wrist once more. "Somebody did your buckle." "Yes." "Hm. It's a hole tight." He turns out the light over the sink. "Go to bed. Your mother has the ears of a bat."
9. He goes up. Wes is alone in the kitchen with the sill. He undoes nothing. He stands there with his left wrist in his right hand, and understands what it was that a girl kept under a towel on a steel shelf, and wound, and handed back across a folding table as if it were asleep.

**Choice `e10m6_hold` (minor).** Prompt: *He is asking as a doctor. He is also asking as a son.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "Yes. I found out this month. I didn't know I did it." | Truth | `fatherSon` +1; flag `sill:'yes'` | Jim closes his eyes for one second. "Neither did he. I asked him once, after he was dry. He said, 'Take what off?'" |
| "Somebody holds it for me. Twice now." | Who holds it | `fatherSon` +1; flag `sill:'held'` | "Who." "A friend at the house. And a—another friend." Jim hears the dash. He lets it go by. "Then you're ahead of every man in this family, and I include myself" |
| Say nothing. Look at the sill. | — | flag `sill:'quiet'` | Jim waits the length of a pulse check. "All right." He has taken a history from the silence, as he does |
`log`: "The kitchen. A sill on Sample Street."
**Needle-drops.** None. Water. A dishwasher on its dry cycle.
**Audit hooks.** **One thing surfaces: Frank and the watch.** Not the films (Jim never says what he saw in them). Not 1979. Not Denny's name: "your uncle." **Nobody says Grant, Mahler, Nora, or "that spring."** Jim does not learn about the stairs, Strickland, Cole or a police form; he reads a tooth and stops. **He does not forbid the watch or ask for it back.** New canon †: Sample Street, South Bend; the sill over the sink. This pays 10.G #133 on the `steps` road, where it was never told. **Do not let Wes say Caroline's name or think the word "safe."** The last beat is an image and must stay one.

---

#### `darkroom` — "Proof"
**Location:** the Kincaid basement: a half-bath Jim plumbed as a darkroom; then the basement stairs · **Time:** Thu Nov 26 · 11:10 PM · **POV:** wes · **Target:** 1,300
**Purpose.** Nora. On this save she was told the truth in her own language twelve days ago and has trust to spend. She has made one photograph of her brother since April 2008. She gives it to him. And he may, at last, ask her the right question, and be told when.
**Beats.**
1. A towel along the bottom of a door; a red line under it. He knocks the family knock. "It's safe. Come in fast." Red light. A tray, tongs, a clothesline over the tub with six prints pegged on it. Arcade Fire, low, from a paint-spattered boom box. She is sixteen and in a Carmel Diving sweatshirt she has not been entitled to for a year and wears anyway.
2. "Dani snores," Nora reports. "Like a small, confident dog. I've been exiled by my own sister for laughing." "You like her." "I *like* her. Don't make it weird. You make things weird by being grateful."
3. She unpegs one print and holds it out by the corners. **Hoosier Hysteria, October.** Wes, mid-laugh, entirely unguarded, his head back; Teddy on his shoulders with both fists in the air. It is very good. It is the kind of picture a family frames.
4. **"First one since."** She does not say since what. **"I've been looking for a year and a half. Every time I got you, you were doing the face. The fine face. Then that."** She shrugs with one shoulder. **"I wanted proof. So I'd have it. In case."** He does not ask in case of what. Today's roll is in the tank; she will not say what is on it.
5. On the line, at the far end, **one print is pegged with its face to the tile.** On the contact sheet on the toilet lid, one frame has a grease-pencil circle. Frame nineteen. Under a safelight it is a gray thumbnail of a person in a pale coat. He looks. She sees him look. "That one's not for you. I met a photographer." "The desk met a photographer," he says, before he thinks. Nora's head comes up. "…Who's the desk?" "Nobody. A joke." **"Huh,"** says his sister, in a vowel that is not Carmel's and not hers, and that he has heard in exactly one other mouth, and he stands in the red light and does not know where his sister got it.
6. **Choice `e10c10_nora`.**
7. **The road stinger (the last plot beat before the sequence).** His LG, in his pocket, at 11:31. By `offer`:
   - `owen`: a number he has had since an ICU. ***He told me you asked him. Nobody has asked him anything since October. I have a list. You are on it twice now. Happy Thanksgiving. J. Renner***
   - `no`: the same number. ***He told me you said no to someone for him. I'd have said the same. He would like to have been asked. So would I. Happy Thanksgiving anyway. J. Renner***
   - `card`: Lincoln, from East Chicago. ***A man telephoned the Briscoe desk today. He asked which resident of four north owns a camera. The clerk did not know. In my country we would now move the rice cooker. I have moved the rice cooker. This is a strange holiday.***
8. **The stairs.** Dani at the top of the basement steps in a T-shirt of Maggie's that says IU SCHOOL OF MEDICINE and comes to her knees, hair up, a glass of ice. She has come down for ice. She comes down four steps and no further, because of bats. **"Saturday. One o'clock. Exit two fifty-three. Don't be early, my ma's not done with the garage."** "One o'clock." "Bring the pie." She kisses him once, quickly, with a cold mouth. "Night, Carmel. Good house." She goes up. The ceiling creaks in a line, as far as Maggie's room, and stops.

**Choice `e10c10_nora` (major).** Prompt: *She is holding out a photograph of you laughing.*
| Option | Tag | fx | Result |
|---|---|---|---|
| **"Are you okay? Not the family version."** | Ask her | `wes.asks` +1; `nora.trust` +1 (9); flag `nora10:'asked'`, `noraAskAgain` | The timer on the enlarger ticks. She puts the tongs down. **"That's the first time you've asked that."** "I know." "Like, ever. You ask if I'm okay. You never ask *that.*" A long time. She is deciding something and it is not about him. **"Not at Thanksgiving."** "Okay." "Don't okay me. I mean it's a real answer. I have one. It's not for tonight." She pegs the print back up so that he has to take it down himself. **"Ask again. Put it on a calendar. I'm serious."** |
| "What are you working on? The one in the tank." | Hers | `nora.trust` +1 (9); flag `nora10:'work'` | She tells him: the yearbook won't run what she wants to shoot, so she is shooting it anyway. Hands. People's hands doing things. "Dad washing a pan. Isaiah holding a sign. Yours, today, catching a ball wrong." "Mine." "You've got a new one. I got it before and after." She does not say before and after what |
| "Thank you." | Thanks | flag `nora10:'thanks'` | "Don't. It's not a present. It's evidence." A half-smile. "You can keep it, though. I made two." She does not say who the second is for |
| "You didn't have to." | Careful | `nora.trust` −1 (7); flag `nora10:'careful'` | "Careful voice. That's a strike." She takes the print back out of his hand, looks at it, and gives it to him again, harder. "I know I didn't have to. That's what makes it a thing I did" |
`log`: "The basement. Red light. First one since."
**Needle-drops.** Arcade Fire, "Neighborhood #1 (Tunnels)" (2004), a boom box.
**Audit hooks.** Nora is a minor: nothing sexual, no sentiment at her expense, and **she is not made to tell it** (leads: the scene the show exists to reach is not this one). "Since" is never glossed. **"Huh" is paid: Wes hears it and cannot trace it; the page does not trace it for him.** He does not learn that Nora and Caroline text. Frame nineteen is not identified in words. The stinger on `card` keeps the card safe and changes only where it is (`cardMoved`). **Dani's goodnight is light and has a Saturday in it; no last looks.**

---

#### `cut_winnetka` — "Choreography" (cutaway; Caroline/Reid, short) · **TIER-1** (safety; sealed-aware)
**Location:** the Halloran house, Winnetka: Reid's room over the garage · **Time:** Thu Nov 26 · 11:25 PM · **POV:** caroline · **Heat:** 4 · **Target:** 350 (a ceiling, not a floor)
**Purpose.** DECISIONS: keep these short; dutiful. Bible: **she initiates it, to prove something to herself; the choreography holds; for the first time, holding it costs her effort.** Two nights ago she said one word on a porch. This is her checking it against the facts.
**Beats.**
1. His room: a Loyola pennant, a made bed, a watch already on the dresser. He is easy and a little drunk and glad of her. **She is the one who shuts the door and the one who starts it,** standing, her hands at his collar, exact about it.
2. The scene, plainly, in about 150 words. He is good at this the way he is good at a toast. She knows every step: where her hand goes, when to make the sound, the angle of her head. She has never had to think about any of it. Tonight she is counting. She can hear herself do it. She gets the sound right a half-second late and he does not notice; he says "God, Care," into her hair, and means it.
3. After. He is asleep in four minutes with an arm across her. She lifts it by the wrist and sets it down. In the bathroom, with the fan on, she takes the black notebook out of her bag and writes four lines in the tiny hand. **The camera is on her face.** It is a correction; it has the shape of one. We do not read it. She signs it herself, which is not how the game works.
4. She dresses. On the dresser, his BlackBerry, dark. She drives ten minutes north with one yellow headlight.
**Needle-drops.** None.
**Audit hooks.** **Nothing happens against her will, and nothing reads as if it might:** she initiates, she is in control throughout, she leaves when she chooses. Explicit in two or three plain sentences, no more; no duration phrasing; she is eighteen. **No interior sentence explains why she stays with him, names Wes, or uses the word "happy."** Reid is tender and oblivious, not sinister. No Sean in this scene or this wing of the house. 350 words.

---

#### `cut_yeah` — "Yeah" (cutaway; the hook, beat one) [SEALED]
**Location:** a den in Noblesville; then Winnetka · **Time:** Fri Nov 27 · 12:36 AM; 12:40 AM · **POV:** ensemble (Strickland; Reid) · **Target:** 500
**Purpose.** The cold war finds a third party. Nothing is sent that can be called a weapon. A boy who has never asked what his family handled declines, once more, to know something.
**Beats.**
1. **Noblesville.** A paneled den, a mounted bass, a wall of handshakes. Garrett Strickland at his father's desk with the tape off; the bridge of his nose is a different shape than in the photographs behind him. Earlier tonight a state senator looked at it across a turkey and asked what happened. **"A door." "What kind of door." "A car door."** "Hm," said the senator. "See that it stays a door through May."
2. In his wallet, behind a voter-registration card: an officer's business card with a report number on the back in pencil. He takes it out. He looks at it. He puts it back. It is worth more unsigned. He has known that since the trophy room and it is the first thing a boy from across the street has ever taught him.
3. So: around. The BlackBerry. A thread with a Rambler from Winnetka who thinks his girl handled it. He types, lower case, friendly, the way you offer a man a cigar: ***you want to know about kincaid? the real version. it's a good story.*** Send. 12:38.
4. **Winnetka.** The room over the garage. The bed, half made by someone leaving it. Reid awake, on his back, with the particular wakefulness of a boy whose prescription is not his. The phone lights the ceiling. He reads it.
5. He types ***yeah***. Four letters. His thumb is over the trackball. Downstairs, his brother has found the piano in this house too. In the driveway under the window, his father is on the Nextel in the cold, saying a number, then a smaller number.
6. He looks at the door she went out of. He thinks, as far as the camera can tell, about nothing. **He deletes it. One letter at a time.** He puts the phone face down on a watch.
7. He does not want to not know. He has just always been able to wait.
**Audit hooks.** **Nothing is told. No fact about Carmel crosses.** Strickland knows only the rumor and offers only a story. No draft email is shown and none exists on this tier. The senator is fictional and unnamed. Reid's pills are "a prescription that is not his," no more. Big Tom's numbers are not heard as figures. `reid.radar` 4 or 5 (from `e10m1_reid`): deleted on both; the sent version (radar 6) is unreachable on this save. No sympathetic backstory for anyone in either house.

---

#### `driveway` — "3:00" · **TIER-1** (Wes and Caroline, 4 of 4; by telephone)
**Location:** the Kincaid driveway, under the hoop · **Time:** Fri Nov 27 · 2:52 AM to 3:00 AM · **POV:** wes · **Target:** 900
**Purpose.** DECISIONS: the porch and the 3 a.m. text are the peak. A correction that says more than it says, from a desk that said it did not correct from Illinois. He does not reply. The season's last choice is a strap.
**Beats.**
1. He could not sleep. He is in his coat on the trunk of the Accord with the cables on the seat behind him and frost on the hoop. The house, all its windows dark, and he can name who is behind each: Teddy. His parents. Connor's room, with a walk-on in it. Nora's, with two sisters. Maggie's, at the end: a girl from the Region, asleep like a small, confident dog. Nine. The basement window is still red.
2. The watch is on. He has had his right hand around his left wrist since a kitchen. He turns it in the cold and reads it by the garage light: eight minutes to three. He knows what the thing is now. He knew what it was at a sink and he knows it more out here.
3. Three o'clock. The LG, in his coat, once. The screen: **CORRECTIONS DESK.**
   - `porch:'debt'` or `'during'`: ***Correction: Tuesday's answer was given off the record. It was also accurate. The desk has checked. We regret nothing.***
   - `porch:'forfeit'`: ***Correction: Tuesday's forfeit was signed off the record. What it declined to say would also have been accurate. The desk has checked. We regret nothing.***
4. He reads it twice. **Which answer.** There were two on that step. The sentence does not say. *We.* She has never used the plural for anything but the desk and its errors. And it has been sent from Illinois, at three in the morning, by a person who told a room on Monday that she did not correct from there.
5. He does not reply. He has never once written to that desk first, and a reply is not first, and he still does not. There is a girl asleep at the end of the upstairs hall who buckled this watch and said "Mine" to twenty minutes on a step. He puts the phone in his coat with the screen still lit.
6. **Choice `e10c11_watch`.**
7. The basement window goes dark. His sister has gone to bed. He sits in his parents' driveway in the cold a while longer, and the page leaves him there.

**Choice `e10c11_watch` (major, hidden ◆; the last choice of Season One).** Prompt: *It is your grandfather's. You know what that means now.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Leave it on. As it is. | On | flag `watchEnd:'on'` | He lets go of his wrist. It stays where she put it, a hole tight, a little high on the bone. It is running. He is wearing it and knows what it is and is wearing it |
| Undo the buckle. Do it up again yourself, on the hole the strap wore. | His own hole | flag `watchEnd:'own'`, `movedHole` | It is the first buckle he has done since the stairs. The right hand can manage it. The pin goes where it has gone since he was thirteen. It sits where it always sat. He does not look at the upstairs window, and then he does ◆ (Saturday, Merrillville, between seasons: somebody will notice in under a minute) |
| Take it off. Your own hand, knowing whose hand. Put it in your pocket. | Pocket | flag `watchEnd:'pocket'` | He does it slowly, on purpose, to feel every part of it: the pin, the strap, the weight leaving. Nobody is in front of him. Nobody is in danger. It is not six. It is a man taking care of a watch. It goes in his right front pocket and ticks against his leg |
| Go inside. Set it on the sill over the kitchen sink. | The sill | flag `watchEnd:'sill'` | The back door. The kitchen in the dark. The jar, the plant. He sets it down on a painted board and hears it, which his father said you could not. He leaves it there. Ellen will find it at six, and stand a long time, and not move it, and Jim will come down at seven ◆ (S2) |
`log`: "Three a.m. A driveway. A correction. You did not answer."
**Needle-drops.** None. Not Nora's ringtone: it is not her number.
**Audit hooks.** **He does not reply. There is no option to.** No "safe," no "Wes," no "Caroline" in the text; it is in the desk's voice entire. **The prose does not decide which answer she means.** Dani is asleep upstairs and the page says so once and does not lean on it. Every `watchEnd` is legitimate; none is flagged as right. `own` is not narrated as a betrayal: it is a strap, and the consequence is S2's. **Nobody in the episode knows that, at this hour, in another state, a famous man has put a car into a hydrant** (§9): it is not on the page.

---

#### `cut_bird` — "Bird" (cutaway; the last image) · **TIER-1** [SEALED: plant #18]
**Location:** Caroline's bedroom, Green Bay Road · **Time:** Fri Nov 27 · 3:01 AM · **POV:** caroline · **Target:** 300
**Purpose.** leads §10.7 #18: *the season's last image before the cut to black.* Surface reading: who is that? True reading: not for anyone outside TIER-1.
**Beats.**
1. A girl's room that has been kept as a girl's room: a bookshelf in an order, a 1943 Royal on the desk with a sheet in it, a camel coat over a chair. One lamp. She is sitting on the edge of the bed, dressed, with the BlackBerry in both hands. **Her thumb is still on the key.** The screen says *Message sent.* She has not moved since it said so.
2. The red light at the top of the phone is blinking. It has been blinking for some time; she was typing. One missed call, 2:47. One voicemail. A **773** number. Not saved. She knows the area code the way you know a street you do not walk down.
3. She presses the key. The system voice: one new message. Then **a woman's voice. Warm. A little rough, a kitchen behind it, a pan put down. Not old. One word, said the way you say a name you have been saying since before the other person could talk:**
   **"Bird—"**
4. Her thumb. **Message deleted.** Before the second word. The room is exactly as it was. Down the hall, in a butler's pantry, a tray of ice lets go.
5. Black.
**`end`.** `summary`: "Twelve days. Three letters. A kept word. A fire already lit. Thirty-eight, twenty-one. Problem 10-C. Tenure reinstated. A dead Saab. Twenty minutes. One true thing each. Nine chairs. A windowsill. First one since. Three a.m. We regret nothing." End card: **“Wes.”**
**Audit hooks.** [SEALED] **One word. No second syllable of a second word. No name, no relation, no reaction shot that explains.** She does not cry, say "sorry," or look at a photograph. There is no photograph. The caller is not identified in any dossier, recap, `log` or S2 "previously" until S2 pays it. Nothing follows this scene.

---

## 5. S2 CARRY-FORWARD TABLE (THE S1 END-STATE)

### 5.1 Flags and stats written in E10

| Flag / stat | Values | Set in | Read by (S2 and after) |
|---|---|---|---|
| `offer` | **owen** / no / card | `trophy` | Everything in December. The bible's `taken`, `owen_yes`, `self` do not exist on this save |
| `owen10`, `owenJanuary` | notyet; true (all roads) | `owen_ask` / `owen_told` | January: Owen's answer is the season's first clock. `owen.trust` 8 (asked) or 6 (told) sets how he gives it |
| `owenTold` | asked / all / saw | `owen_mon` | What Owen already knows about Reid and Cole when he walks back into a pledge class, or does not |
| `cardShown`, `cardMoved`, `lincolnNotAsked` | on `offer:'card'` | `trophy`, `darkroom` | Strickland is looking for a photographer who was on a lawn with a lanyard. Lincoln has moved the rice cooker and is owed an apology he half got |
| `nikonCard` | **safe** (every road) | — | Still the one thing Strickland cannot price |
| `nikon` | floor / jim / sold | `nikon` | Whether Lincoln shoots in S2; on `sold`, a D90 is in the Dex, which is Trip's house |
| `tack10`, `tackKnowsBrick` | told / brick / cant | `chapter_eleven` | **January: Colin hears about 2007 from Brick, or from Tack.** On `cant`, Tack is cool into S2 and `wes.temperFloor` is 3 |
| `tell`, `askedToKill` | problem / dont / kill / none | `wells_seven` | `era.gauge`; her first December correction; on `kill`, a repair she makes him earn |
| *The Fifth Paper* draft | **HOLD — JAN.** (or HOLD.) | `cut_draft` | Unpublished on every road. It has her boyfriend's name in it four times |
| `porch` | debt / during / forfeit | `porch` | What she knows about him that nobody else does. `debt`: she knows there is an account. `during`: she knows the inside of it and kept the word |
| `ask10`, `notHappy`, `saidWes`, `herForfeit` | happy / afraid / notebook; true; true; on `notebook` | `porch` | **S2 begins with both of them knowing she is not happy and neither allowed to say so in daylight (rule two).** "Wes" has been said once, in private. It is not yet a habit |
| `otr.played` | 6 | `porch` | Rule nine's question is still unasked |
| `watchEnd`, `movedHole` | on / own / pocket / sill | `driveway` | Merrillville, Sat Nov 28: on `own`, Dani sees it. On `sill`, Jim has the watch at breakfast. On `pocket`, Tack's first "Watch check" of December gets "Pocket. On purpose." |
| `dock`, `daniOffer` | texture | `dani_tue`, `dani_desk` | S2E1 |
| `connor`, `connorKnows14` | truth / good / asked | `bucket` | Winter break in Carmel; on `truth`, a second Kincaid knows who stopped him |
| `kelley`, `kelleyTold` | seminar / said / language | `carmel` | January: a transcript and a plan, read twice |
| `sill` | yes / held / quiet | `sink` | Jim, winter break; the films stay unsaid |
| `nora10`, `noraAskAgain` | asked / work / thanks / careful | `darkroom` | With `wes.asks` ≥ 8 the Nora scene comes forward into winter break. Frame nineteen is face to the tile |
| `hannah10` | honest / asked / later | `carmel` | Winter break (the relapse is after December; this sets its temperature) |
| `reidThanks`; `reid.radar` | 4 or 5 | `cold_open` | Stage two holds. He deleted "yeah" |
| `invite` | said / held | `wells_six` | texture |
| `wes.temper` / `temperFloor` | 2 / 2 (3 on `tack10:'cant'`) | end | S2 cold open |
| `wes.exposure`, `strickland.grudge` | 10, 10 | — | pinned; the form is unsigned |
| `lot.odds` | 8 (owen) / 7 (card) / 6 (no) | `trophy` | JRD's sixty days run out at Christmas; no June |
| `caroline.*`, `dani.*` | 10 (trust 7 on `kill`, 9 on `none`) | — | **METER REVIEW: S2 raises the caps before December; values carry unchanged** |
| `caroline.seen` | 1 | — | "I'd like the one to be lonely." Recruitment is January |
| `era.gauge` (bond + trust + wes.want) | 25 (canon); 24 on `none`; 18 on `kill` | computed at `end` | ≥ 22: Era 1.5 **in private only**; the public friendship still waits on December and January (privacy canon) |
| `season1.lane` | **WITNESS** | computed at `end` | Lambda Nu enters S2 with a lender at the door and its weapons intact |

### 5.2 The armory at the end of Season One (nothing fired)

| Held by Wes's side | State | Held by Strickland's side | State |
|---|---|---|---|
| The photocopy of page 41 | chapter eight, his accounting book, under a strip of blue tape | The assault report | exists; **unsigned**; a number in pencil in a wallet |
| The entry in Caroline's hand | her notebook; and a draft marked HOLD | Brick's 2007 | unsent; Brick is burned and still has the phone |
| Three paper collars, dated, initialed twice | where Dani put it; she will not say | Question nine: "No" | **mailed Fri Nov 20**, certified |
| Cole Mahler | "One. It was one." Unsent: *for me* | JRD Holdings' note | callable; sixty days from Oct 26 |
| Owen Renner | "Not yet. Ask me in January." | The Carmel rumor | offered to Reid; not taken |
| Thirty-one frames | a rice cooker (moved, on `card`) | A JAC tip with a sender | still up; Naveen has the log and has told no one |
| Dani's statement; Okafor's | filed Mon Nov 23; short | Three Zeta officers | named Kincaid to Bitsy; nothing more |

### 5.3 Dated promises S2 inherits

Sat Nov 28: Merrillville, one o'clock, exit 253, a pie from a store (between seasons; S2 opens after it). Early December: the Dean's office speaks with Dani, with Okafor in the room. December: Isaiah's tilt table; finals; **Dani's breakup (S2E1, per DECISIONS: his having done nothing wrong, on purpose).** **Sat Dec 19: "19 — DANI" on the Kincaid whiteboard.** Dec 25: sixty days. January: Owen's answer; Brick to Colin; a transcript and a plan; Hannah's EMT course and conduct review; recruitment under Mrs. Carrow; "Ask again. Put it on a calendar." May: a senator's door.

### 5.4 What each of them carries out

- **Wes:** a correction he did not answer; a name he was called once; a watch he now knows the history of; a Saturday.
- **Dani:** three filings and no fourth; a boy who told her about twenty minutes on a step before she could wonder; a letter in a coat pocket; a date on someone else's whiteboard. She was happy in that house and it was real.
- **Caroline:** one entry; a held draft; "which stairs, darling"; an answer she gave and then confirmed in writing at three in the morning; and a voice she deleted on its first word.
- **Reid:** a story about a Labrador. Four letters, removed.
- **Strickland:** a nose; a form; the knowledge that the boy across the street can come back from four by himself.

---

## 6. WORD TARGETS

On-path scenes (30): **38,850** on `offer:'owen'`; **38,450** on `no` / `card`. `owen_ask` and `owen_told` are both drafted in full; so are all three results of `e10c7_true` (about 550 each, one on a path) and all three endings of `trophy`. Targets are floors for TIER-1 scenes and ceilings for cutaways. If the episode runs long, cut from `nikon`, `tailgate` and `cut_tables`, never from `porch`, `dani_tue`, `trophy`, `carmel` or `sink`.

| Act | Scenes | Words |
|---|---|---|
| One (Mon–Wed) | cold_open 1,300 · chapter_eleven 1,500 · owen_mon 1,700 · wells_six 1,100 · nikon 1,200 | 6,800 |
| Two (Thu–Fri) | cut_court 450 · trophy 2,600 · owen_ask 1,700 (owen_told 1,300) · dani_desk 1,600 · cut_mail 400 | 6,750 |
| Three (Sat–Mon) | tailgate 1,500 · bucket 1,500 · cut_candle 550 · cut_okafor2 450 · wells_seven 1,900 · cut_draft 450 | 6,350 |
| Four (Tue–Wed) | dani_tue 2,500 · closing 900 · porch 4,000 · bus_wed 900 | 8,300 |
| Five (Thu–Fri 3:01 AM) | reggie 800 · cut_tables 800 · carmel 3,000 · cut_greenbay 1,300 · sink 1,400 · darkroom 1,300 · cut_winnetka 350 · cut_yeah 500 · driveway 900 · cut_bird 300 | 10,650 |

## 7. ERA AND PHONE NOTES

- **Phones as carried:** Wes, an LG flip (T9); Caroline, Reid, Strickland, Jim, Maggie, a BlackBerry each (BBM shows **D** then **R**; a text to an LG shows neither); Dani, a Razr on prepaid, rationing; Connor and Brick, an LG enV; Ellen, a Motorola flip, one finger; Big Tom, a Nextel push-to-talk in a driveway. The Kincaids have a hall phone, a kitchen cordless and one family computer in the den.
- **The 3:00 text** arrives as a thread named CORRECTIONS DESK (the numbers were swapped in September). **The voicemail** is a red LED, a 773 area code (Chicago proper; hers is 847), a system voice, one key to delete.
- **Facebook 2009:** a free-form status with a like count and comments under it. "thankful for…" is the day's genre. No reactions, no tags that notify a room.
- **Jumper cables,** a laminated card, a dome light. A 1980s Saab with a tape deck that starts with the engine. Nobody calls a service; at one in the morning before a holiday in 2009 you find a person with a car.
- **Money:** six hundred dollars for a used D90 body is fair; forty a month is real; a twenty folded into a palm is how a father handles a declined card.
- **Courts and police:** a diversion agreement and a fee, no statute cited; an officer's business card with a number in pencil. No procedure is shown past paper.
- **Travel:** a certified-mail green card; a regional bus forty minutes late; I-65 exit 253; a Buick with a Lake County plate.
- **No:** group chats, Instagram, Venmo, Uber, AAA apps, streaming, "ghosting," "toxic," "situationship," "red flag." Nobody films a porch.
- **Texts** are lowercase for Reid, Strickland, Hannah, Nora; punctuated for the desk, Julie Renner and Lincoln.

## 8. NEEDLE-DROPS (all released on or before the scene date; titles only, never a lyric)

| Scene | Song | Released | Use |
|---|---|---|---|
| `chapter_eleven` | Dwight Yoakam, "A Thousand Miles from Nowhere" | 1993 | Tack's clock radio |
| `nikon` | Kid Cudi, "Pursuit of Happiness" | Sept 2009 | Juice's laptop |
| `dani_desk` | Jay-Z and Alicia Keys, "Empire State of Mind" | Oct 2009 | a car on Fee Lane, then nothing |
| `tailgate` | Ke$ha, "TiK ToK"; Kenny Chesney (any 2009 single) across the street; "Indiana, Our Indiana" | Aug 2009; 2009; trad. | two lawns; the Marching Hundred |
| `bucket` | "Hail Purdue" | trad. | through concrete |
| `cut_candle` | Taylor Swift, "Fifteen" | 2008 album; 2009 single | somebody's iPod, after |
| `dani_tue` | Lady Gaga, "Bad Romance"; Bruce Springsteen, "Thunder Road" | Oct 2009; 1975 | the dock when he comes in; Ray's, after |
| `porch` | Fleetwood Mac, "Dreams" | 1977 | **turned down, not off** |
| `reggie` | Frankie Beverly and Maze, "Before I Let Go" | 1981 | a kitchen radio |
| `carmel` | John Mellencamp, "Small Town"; Carole King, "So Far Away" | 1985; 1971 | the garage; the kitchen |
| `cut_greenbay` | Chopin (a nocturne, unnamed); then one hand of it | — | the Steinway; Sean |
| `darkroom` | Arcade Fire, "Neighborhood #1 (Tunnels)" | 2004 | a boom box |
| `trophy`, `owen_*`, `sink`, `driveway`, `cut_bird` | none | — | a clock; a television through a door; water; frost; ice |
Cut from the bible: "I and Love and You" in the Reyes basement (the scene is cut).

## 9. REAL-WORLD CALENDAR (confidence: H high, M medium, L low)

| Date | Fact | Conf. | Use |
|---|---|---|---|
| Tue Nov 17, 2009 | *Left 4 Dead 2* released | M | `nikon`, "a day old" |
| Thu Nov 19 | Indiana 71, Ole Miss 89, Puerto Rico Tip-Off, San Juan | H (searched this pass) | a lounge television, unscored |
| Fri Nov 20 | Indiana 67, Boston University 71 | H | "oh-and-two" on Saturday |
| Sun Nov 22 | Indiana 66, George Mason 69; IU finishes last, 0-3 | H | "three losses in four days" |
| Fri Nov 20 | *The Twilight Saga: New Moon* opens (midnight shows Thursday) | H | Jess and Kristen |
| **Sat Nov 21** | **Old Oaken Bucket, Memorial Stadium, Bloomington: Purdue 38, Indiana 21.** Purdue's senior quarterback, four touchdown passes; an IU 28-yard touchdown made it 31-21 in the fourth; a 31-yard Purdue score with 2:14 left; IU finishes 4-8 | H (searched this pass) | `tailgate`, `bucket` |
| Sat Nov 21 | kickoff 3:30 PM ET | M (one source lists 8:30) | scene clock only; never said aloud |
| Sat Nov 21 | attendance 48,607 | L | **not stated;** "fifty thousand" as an impression |
| Mon Nov 23 | Okafor statements due | invented | `cut_okafor2` |
| Tue Nov 24 | last classes before Thanksgiving recess (2008 pattern) | M | "the last day" |
| **Thu Nov 26** | Thanksgiving | H | Act Five |
| Thu Nov 26 | Detroit lost at home to Green Bay (34-12) | M | "a Lions score," no number |
| **Fri Nov 27, about 2:25 AM** | Tiger Woods crashes an SUV into a hydrant and a tree outside his home in Windermere, Florida; the story breaks later that day | H (searched this pass) | **Not on the page.** The episode ends at 3:01 AM and no character knows. Available to S2's first scene |
| Sat Nov 28 | Merrillville | invented | between seasons |
| Dec 14-18 | IU finals (term ends Dec 18 per registrar) | H / M | "the nineteenth" |
**Avoid (unverified):** weather beyond "cold" and "frost"; any game-day gate, section or concourse name; whether residence halls stayed open over the recess (nobody says; Ruth Ann and Lincoln both leave town); the bus line by name; a courtroom number, judge or statute; the Colts. **No real person is named in the episode:** no player, coach, senator or golfer. Strickland's father is a fictional state senator and is not named on the page.

## 10. PLANTS [SEALED: ROOM ONLY]

| # | Plant | Where | Budget spent | Rule |
|---|---|---|---|---|
| **#13** | "Mrs. Carrow… very generous, given everything." | `cut_greenbay` beat 8 | one sentence | nobody asks what "everything" is; Caroline answers only "It will be" |
| **#18** | "Bird—" | `cut_bird` | **one word; the season's last image** | deleted before a second word; no identification anywhere, including S2's "previously" |
| #2 (recurrence) | "Which stairs, darling?" / she waits on a porch for a garment bag | `cut_greenbay` beat 7; `closing` beat 6 | one line; one image | no reason given by anyone; Meredith touches her ring and changes the subject to January |
| #14 (the ring) | a tell, not a new plant | `cut_greenbay` | once | — |
| #10 (recurrence) | "The little sister." | `cut_greenbay` beat 4 | one line; forty seconds with a palm on marble | she does not get sick; nobody follows her |
| #7 (echo) | "Because I know what you'd never do." | `porch`, `ask10:'afraid'` only | one line | unexplained |
| "set for four" | the dining room | `cut_greenbay` beat 1 | three words | no fifth chair is looked at |
| "instalments" | `porch`, `porch:'debt'` only | one line | not a plant; **never glossed, never repeated** |
| the composites | behind her | `cut_candle` | she faces away | #3 stays S2's |
| "huh" | Bernie → Caroline → Nora → Wes's ear | `darkroom` | **paid** | he cannot trace it; the page does not |
| frame nineteen | face to the tile | `darkroom` | one print, one grease-pencil circle | not for him |
| the Library | — | — | 0 | **the word does not appear in E10** |
Two new plants (#13, #18): the budget is exact (leads §10.7: no more than two per episode; #18 last). Writers who are not on a TIER-1 group do not get this section.

## 11. AUDIT CHECKLIST

- [ ] **Cold war.** At `end`: no hearing, no signed report, no email sent, no post published, no paper burned, on every road. §5.2's table is true on every road.
- [ ] **The Offer is refused on all three live options;** "Take it" is locked with its hint and writes nothing. The standoff is explained in dialogue (`trophy` beat 5), not narration.
- [ ] **Owen says "not yet" on both roads.** He is never made to decide in S1 and is never argued with.
- [ ] Colin is not told about Brick. Brick's text from G is not forwarded on the page.
- [ ] **The porch: no touch.** Search `porch`, `wells_six`, `wells_seven` for any contact, shared object or passed item between them. The dog is the only thing both hands are on, and never within reach.
- [ ] **The porch: no confession.** "You." is locked. Her "No" carries no reason. No Reid in any sentence of hers on those steps.
- [ ] **"Wes." exactly once in the episode from Caroline,** at the car door. Never "safe," never "sorry."
- [ ] **Wes does nothing wrong.** He never texts the desk first; he does not answer the 3:00 text; he tells Dani the Offer on the day and the porch on Thursday; no option hides either.
- [ ] **Privacy canon.** "Kincaid" / "Whitlock" at Wells and at the curb; two lawns at the tailgate with no look; her first step on Lambda Nu property is justified aloud by an empty street that `closing` has proven.
- [ ] **Dani:** heat 5 in `dani_tue`, dramatized door to door, happy; no consent check-in beats; no duration phrasing; **no "last," no elegy, no narrator who knows December, in any Dani scene.** The Merrillville invitation is made and accepted. She is at the Carmel table. Ellen's Dec 19 is on the whiteboard. She gets no filing beat.
- [ ] Carmel is the best day: `carmel` has no undertow in it. **One** family thing surfaces (`sink`), and it is Frank and the watch. The films, 1979 and "that spring" are unsaid.
- [ ] Caroline/Reid: `cut_winnetka` only; 350 words; she initiates; nothing against her will; no explaining interior.
- [ ] Sean is ordinary, never alone with her, never touches her. No one is named at the unset end of the table.
- [ ] Minors (Nora 16, Teddy 11, Maeve 16, Gina, Little Ray, Sophia): nothing sexual in their scenes; no sex under the Kincaid roof.
- [ ] Tells one to four in `trophy`, in order; **the right hand never moves;** he comes back with a date and a count. Nobody is struck in E10.
- [ ] No Hannah scene is physical or romantic (the relapse is winter break). No Whitney word to Wes. No Ruth Ann flirtation.
- [ ] Sealed: §10 budgets exactly; no Library; no sister named; "Bird—" is the last image and nothing follows it.
- [ ] Real world: only §9's H facts stated as fact; no real person named; songs by title and released by the scene date; **no Tiger Woods.**
- [ ] Era: no phone, word or app after November 2009.
- [ ] Every choice writes a flag in §5.1. Caps: no stat is written above 10; `caroline.*` and `dani.*` move only down.
- [ ] Each Wes and Caroline scene has one laugh (treasury stock; the splint; the ransom note; none in `driveway`, by design). Every scene ends on an image or a line, not a summary.
- [ ] Voice tics: "watched," "squared," and lines said to objects, one per scene at most.
- [ ] `previously` and `castIntro` assume the canon save exactly and leak nothing from §10.

## 12. RUNWAY: S1 → S2

- **S2 opens in December** with a boy who has a Saturday in Merrillville behind him and a text in his pocket he did not answer. The first page may be Friday's news from Florida on a lounge television, if the S2 showrunner wants the date stamped.
- **The cold war has four clocks:** Christmas (the note), January (Owen; Brick and Colin; the national's own deadline, which Colin still has not told the house), the Dean's conversation with Dani, and a senator's "May."
- **Dani ends it in finals week,** per DECISIONS in full. E10 has given her what she cannot walk into: a basement in Merrillville he has now been in, and a whiteboard in Carmel with her name on a Saturday. The line she has held since October is still held. Nothing in S1 has told the player.
- **Caroline:** Era 1.5 in private (the gauge is 25), nothing in public until both conditions are met. She has said "No" and "Wes" and put neither on the record. Somebody in Chicago has her number.
- **METER REVIEW:** raise the caps before the first December scene; 10 means what it meant.

*End of S1E10 beat sheet. End of Season One. SEALED.*
