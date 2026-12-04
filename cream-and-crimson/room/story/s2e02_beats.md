# S2E02 — "SATURNALIA" (public title: "Dead Week") — BEAT SHEET (PLAYER'S PATH)

**SEALED. Writers' room only.** Built on `DECISIONS.md` (every section, newest first; above all "Showrunner notes after S2E01 (for E2, dead week)", the STANDING RULE, PRIVACY RULE CLARIFIED, WHEN THE FRIENDSHIP GOES PUBLIC, the CHEATING RULE, ERA PACING, the SEASON 2 PLAN, RUTH ANN AND WES refined, SEASON 2 NON-STANDARD SCALES, GIRLFRIEND #2 and its seeding notes); `season2_bible.md` §0, §3-§7 (E2, with E1 and E3 as neighbors), §10-§13; `save_after_s2e01.md`; `s2e01_canon_digest.md` and the ten S1 digests; `s2e01_beats.md` §5 (carry-forward); `leads.md` §§1-4 and §10; `cast_bible.md`; `research/`; `ENGINE_SPEC.md` ("Meter caps by season"). Passages marked **[SEALED]** touch leads §10 or the ignition and must never surface in player-facing text, recaps, dossiers, hints or `log` strings.

**Read before drafting:** `s2e01_canon_digest.md` in full. If this sheet and a digest disagree about what the player read, the digest wins.

**STANDING RULE.** Written for the canon save only (`plans:'all'`, `album:'truth'`, `june:'owned'`, `resolved:'neg'`, `speech:'asked'`, `unanswered:'sorry'`, `sullyWalk:'waited'`, `clinicLine:'quiet'`, `hannahNews:'asked'`, `immyRead:'fights'`, `count:'asked'`, `secondNo:'sent'`, `shore:'abs'`, `porchSat:'told'`, `satHand:'kissed'`, and every S1 flag in `save_after_s1e10.md`). No conditionals for choices the player did not make. Recaps, bios and callbacks assume the save exactly. The only branches are the ones opened inside this episode, and those are written in full.

**The shape, in one line.** Dead week. A phone call from Ohio puts a Latin word on a boy; he decides whether thirty men hear it from him or about him; a heart is tilted on a table and holds; a study group meets for the last time this year and a girl offers to burn down her own side of the street as if she were offering a ride; a nursing student is walked home on ice; a boy from Evansville says half of something; a house that might lose its porch turns itself upside down for one night and crowns the wrong girl, or the right one, and across the street somebody stands still for the length of a song; a family drives down for a basketball game and sets a place for her without being asked; and on Sunday, in a room on the fifth floor, two people take the whole afternoon.

**The twelve rulings this episode is built on.**
1. **DANI DOES NOT BREAK UP IN E2, AND NOTHING KNOWS THAT SHE WILL.** Her tells are **felt, never said.** Wes is happy and sees none of them. No line of narration, no image, no option, no `log`, no recap line knows more than Wes does, including the tag. Nothing is framed as a last time. (This overrides bible §7 E2's tag and §4.1's "the tag after it tells the player." See §1.2.)
2. **THE IGNITION [SEALED]** is one thing Dani hears and sees on Friday night from the Lambda Nu porch, by a cooler, with her back to it (§1.3). Wes is indoors in a felt cap. Caroline does nothing wrong on purpose and does not know she was observed. The player gets it only as two halves in two scenes that never name each other.
3. **ONE SMALL CHARGED BEAT** between Wes and Caroline, and exactly one: a full elevator in Wells, a second button, a hand that comes up an inch and goes back to a bag strap (§1.4). No touch. Deniable to everyone in the car, including Lincoln. Everything else between them this week is **warm, and warmer than last week**, and structural.
4. **WES DOES NOTHING WRONG.** He is with Dani and tells her things by habit. He never contacts the desk first. The game is not played. "Wes" is not said by Caroline. The cheating rule is not approached.
5. **PRIVACY CANON.** "Kincaid." / "Whitlock." with any third person present. She is never inside Lambda Nu, is not a guest of Saturnalia, and does not cross Jordan this week. She stands on Zeta's porch because Reid is inside getting his keys.
6. **THE COLD WAR: A WORD, HALF A CONFESSION, ONE SIGHTING, ONE TEXT.** Abeyance by telephone (Mon). Tanner's half (Thu). Strickland in the flesh, wordless, in Wes's uncertain eyeline (Sat; the first of two this season). The burner (Sat night). **No scene, word or confirmed look between Wes and Strickland.** Nobody at Lambda Nu learns that an email exists, what it said, or who sent it.
7. **THE KINCAIDS AT KENTUCKY ARE A SET PIECE**, three scenes, about 5,100 words: Jim, Nora, Teddy, and Dani fully one of them for an afternoon. Nothing in it is a trap. It is the best day of the week, and it is the thing she would lose.
8. **SUNDAY IS THE LONGEST AND MOST TENDER WES/DANI SCENE THE SHOW HAS WRITTEN** (4,300 words; heat 5; literary-raw; fully dramatized; no summary bridge carries it). She is slower than she has ever let herself be. He thinks: finals.
9. **RUTH ANN: ONE WALK ON ICE, AUDITED OUT LOUD.** Practical, unarranged, hers to accept. Nobody says she likes him.
10. **CAROLINE/REID IS UNDER 200 WORDS** this week: a scarf, the top of her head, a word on a television. Nothing sexual on the page; nothing against her will.
11. **WHITNEY IS OFF THE PAGE.** No cutaway, no word. (`whitney.interest` holds at 6.)
12. **[SEALED] SURFACES ONLY.** One recurrence (#6), one name-only shadow (#13), no new plant. No sister, no name, no "Library," no 773, no "Bird."

**Rules that say more than they literally say (keep doing exactly this).** This episode's: *"They might have a sentence. They might have a file."* / *"It means gaping. A mouth held open. I would not have chosen it for you."* / *"I'm not. I don't do that. I was offering."* / *"Tonight I would rather be walked."* / *"It isn't me now."* / *"Nothing said tonight may be held against a man until the Kalends."* / *"Family only."* (Teddy's, about oranges) / *"She's being normal about it, so."*

**Voice note (still live).** One "watched," one "squared," one line said to an object, per scene at most. Dani's tells are things she does with her hands and her attention; if a sentence explains one, cut the sentence and keep the hand.

---

## 0. EPISODE HEADER

```js
CC.registerEpisode({
  id: 's2e02', season: 2, number: 2,
  title: 'Dead Week', subtitle: 'In abeyance.',     // "Saturnalia" is the sealed working title; END card only
  airDate: '2009-12-07',
  era: { phone: 'iphone3gs', social: 'fb2009', phones: { /* as s2e01 header, unchanged */ } },
  previously: [
    'Monday. A front desk. "Sign here. And here. And here, for security." Two Saturdays went on the calendar: the nineteenth at your mother\'s, the twenty-sixth in Merrillville. "Family only. Which you ain\'t, yet." You said: "Put me down for the baccalà."',
    'Colin Ambrose keeps a bank blotter with October 26 circled and a pencil tick for every day since. You told him June had been offered and what it cost. "So it\'s Christmas."',
    'Chapter Thirteen. Resolved: a thing you won\'t say is a lie. You argued the negative. "A lie is a door you painted shut." It failed, fourteen to thirteen.',
    'Behind the house, Brick showed you a text from across the street: "your nationals. do they read what they get?" He had answered: "nobody\'s read a question nine since they wrote it. waste of a stamp."',
    'In September you ticked No on question nine of the national\'s form, with your mother breathing on the line.',
    'Tack took his cap off for a president. "I was eighteen. Bobby was nineteen. That\'s all I got."',
    'Wells, nine o\'clock, three chairs. "The desk notes an item went unanswered." You said you were sorry. She said: "Don\'t."',
    'You walked Sully to Student Health and waited two hours in a plastic chair. They gave him a pamphlet. At the next table a man was short with Ruth Ann Yoder, twice. You said one sentence. "I had it," she said. "But I noticed."',
    'Hannah Reyes, on her ten: "Marcus and I are done. Don\'t make a face."',
    'Dani, afterward, counting your mother\'s house on her fingers: nine chairs, one dishwasher that works, a ma who looked at her. A fourth finger came halfway up. "The fourth\'s mine. I\'m still counting it."',
    'Thursday, the gym steps. Reid Halloran, jogging: "G says it\'s still good through Friday. Is it a bet?" You sent one back by him. "It was no in November and it\'s no in December."',
    'Dani told a dean the size of the hole in her binder. A preliminary inquiry is open.',
    'Saturday. Fifteen hundred women in black coats walked nineteen houses. One coat was camel. It went the whole length of your porch with its eyes on the concrete. You told Dani which one, and why you were looking. "\'Course she did. I\'d have waved."',
    'Friday came and went. "Nothing I saw." "That\'s not the same as nothing." "No."',
    'Sunday night, on the back of her hand, in pen: SAT. 19. Your mother\'s. "Nine chairs." "Ten."',
    'Somewhere you were not, at one minute to midnight on Friday, a man in a tuxedo pressed one key.'
  ],
  castIntro: [],
  // Unlocked by `set` in scene: purvis (colin_room: "Dale Purvis. Director of Risk Management, Phi Lambda Nu National. A voice on a speakerphone. Very nice about it.")
  start: 'cold_open',
  scenes: { /* §4 */ }
})
```

The recap is S2E01 except lines 5 and 6-half (question nine is S1E09 and was never restated in E1; the player needs it on Monday morning). The last line is what the player saw and Wes did not; it names nobody and nothing sent. Nothing in the recap is sealed.

### 0.1 SEASON 2 METER CAPS (repeated by order of bible §5 and DECISIONS)

Romance meters (`caroline.bond/tension/trust`, `dani.bond/trust`, `hannah.bond/line`) cap at **20**. All other 0-N meters cap at **15** (`wes.temper` never above 5 in S2; `reid.radar` S2 ceiling 8). **`wes.want` runs −8…+8.** `wes.temperFloor` 0-5, `wes.politics` −10…+10, `wes.belief` −5…+5 with an S2 floor of −1. Values carry unchanged; the engine does not clamp; scenes clamp in place.

**Opening `set` (silent, top of `cold_open`).** `wes.temper` ← `wes.temperFloor` (**2**). Nothing else.

**E2's stat envelope on the canon line (audit against this).**

| Stat | In | Moves in E2 | Out |
|---|---|---|---|
| `caroline.trust` | 10 | +1 on `draft2:'owen'` | 10-11 |
| `caroline.bond` / `.tension` | 10 / 10 | **none** (bible §5.2: above 10 needs the first phone call / a sustained touch; neither happens) | 10 / 10 |
| `caroline.jealous` | 3 | +1 (`cut_song`: a kiss through a window, a hand on a rail) | 4 |
| `caroline.paid`, `.ledger`, `.seen` | 1 / 2 / 1 | none | unchanged |
| `wes.belief` | 0 | none | 0 |
| `dani.trust` | 11 | `counsel` +1 / 0 / −1; `truth:'futon'` +1; `sunday:'his'` +1 | 10-14 |
| `dani.bond` | 10 | +1 on `sunday:'said'` | 10-11 |
| `ruthann.bond` | 6 | +1 (the ice walk, any offer) | 7 |
| `colin.bond` | 8 | +1 on `colinAsk:'sealed'` | 8-9 |
| `tack.bond` | 10 | +1 on `chapter:'said'` | 10-11 |
| `sully.bond` | 10 | +1 (`sully_down`, fixed) | 11 |
| `isaiah.bond` | 7 | +1 (`tilt`, fixed) | 8 |
| `owen.trust` | 6 | +1 on `oslo:'sat'` | 6-7 |
| `tanner.bond` | 1 | `heard` +2 / `used` +1 / `cut` 0 | 1-3 |
| `case.owen` | 10 | +1 on `tanner:'used'` | 10-11 |
| `lambda.standing` | 6 | **set** 8 (`said`) / 5 (`handled`) | 8 / 5 |
| `wes.exposure` | 10 | **set** 12 (`said`) / 11 (`handled`) | 12 / 11 |
| `wes.want` | 5 | +1 `said` / −1 `handled`; +1 `truth:'seminar'`; −1 `tanner:'used'` | 3-7 |
| `fatherSon` | 9 | +1 on `letterJim:'told'` | 9-10 |
| `strickland.grudge` | 11 | **set 13** at `burner` (bible §5.3: he learns his source steered him wrong) | 13 |
| `wes.temper` | 2 | 3 on `tanner:'cut'` until `dani_sun` resets to floor | 2, never above 3 |
| `reid.radar`, `whitney.interest`, `hannah.*`, `nora.trust`, `lot.odds`, `cole.thaw`, `brick.interest` | carried | none | unchanged |

Nothing reaches a cap. Nobody is struck. Nobody raises a voice except Assembly Hall and a house singing "Must Be Santa."

---

## 1. HOW THIS SAVE AND THE USER'S NOTES BEND THE BIBLE'S E2

### 1.1 Save facts and what they change

| Save fact | What E2 does with it |
|---|---|
| `secondNo:'sent'` (his no went back through Reid; Strickland looked at the messenger; "Then I owe him a drink") | Tack, Monday: he can count from Thursday's steps to Monday's phone call and says so. Nobody can prove the count. On the concourse the man in the topcoat is holding a paper cup, and as he turns away the cup tips an inch, at nobody. Wes is not sure it was him and less sure about the cup |
| `resolved:'neg'` ("A lie is a door you painted shut"; Strand wrote *DOOR (Kincaid)*) | Colin quotes it across his desk before he asks: "You argued last week that there's a difference between a door you haven't opened and one you've painted shut. I'm asking which I'm looking at." |
| `june:'owned'`, `colinKnowsJune`; Colin does **not** know there was a list | Colin's question is clean. He has no idea question nine was one of the Offer's terms. Wes may let him find the shape of it or not; nobody says "list" |
| `brickSteer` (Brick told G nobody reads a question nine) | Brick's Monday face, and Friday's "Columbus. That's on me." Saturday's burner makes it Strickland's knowledge too |
| `unanswered:'sorry'` (she said "Don't") | Her first line at Wells #9 picks the apology up with tongs, and the scene's #6 recurrence (she does not do "sorry") lands on a floor E1 laid |
| `sullyWalk:'waited'`; "diagnosed with December"; "paid through Sunday" | When Sully goes down behind the bar, Tack says "This ain't flu" **to Wes**, because Wes is the one who sat in the chair. The pamphlet is on the bunker's milk crate by one a.m. |
| `clinicLine:'quiet'`; `ruthann.bond` 6 ("she asks him for something" band) | On the ice she asks. "Tonight I would rather be walked." It is the first thing she has asked him for |
| `count:'asked'` ("The fourth's mine. I'm still counting it") | Sunday, a minor: he may ask again. On every option she has finished counting and does not say the number |
| `plans:'all'` (both Saturdays are firm; *26* on a signed pink slip) | The nineteenth is discussed as logistics all week (what she brings; Ellen's Tupperware; Teddy's oranges). **Nobody un-invites anybody in E2** |
| `porchSat:'told'` (he pointed out the camel coat and said what he was checking) | **Fuel for the ignition.** She can pick one coat out of a dark street at forty yards because he taught her which one. His honesty is the instrument |
| `satHand:'kissed'`; *SAT. 19* in ink | The ink is a week of handwashing old by Sunday: a gray ghost. The tag writes above it, and does not write over it |
| `speech:'asked'` ("Bobby was nineteen"); `tack.bond` 10 | Tack is the one who puts Sully on his side and knows how. One line about a dayroom is available and should not be forced |
| `hannahNews:'asked'`; `hannahSingle` | Hannah is one "like" on an album. **No scene.** No relapse before break |
| `immyRead:'fights'` | Immy is off the page (the seminar is over; papers are due the 17th). One line: he still has not found the man in the snow |
| `isaiah.heart:'asked'`, `jimKnowsHeart`; tilt table Tue Dec 8, Wes driving | `tilt` is on the page. Jim's one sentence about the result belongs to Saturday |
| `nora10:'asked'`; `noraFrame19`; "Put it on a calendar. Your own." | Nora is sixteen, deadpan, and likes Dani more than she lets on. She says one sentence about the mail and declines the careful voice in advance |
| `nine:'no'`, `nineEllen`, `ellen:'all'` | Ellen signed for a green sticker and has not opened it. On Saturday she is an hour north, being normal |
| `daniMahler:'door'`; nobody at IU knows April 2008 | When he tells Dani what Columbus wants, he tells her what he told Colin and no more. She does not ask for the thing. She asks for the paper |
| `teoPledged`; Lincoln is a guest | Teo is a master on Friday and wears the cap like a bishop. Lincoln is the house's photographer by acclamation |
| `whitneyFriend` | Whitney is a Facebook friend who likes nothing. She does not like the Saturnalia album |

### 1.2 Changes to the bible's E2 outline (logged in bible §13 as S2.E2 notes)

1. **The tag no longer tells the player.** Bible: Dani on the lobby phone, "Ma. I'm not bringing him on the twenty-sixth… He didn't do nothing." DECISIONS (after S2E01): *felt, never said; only she knows; it reads as goodbye only on a replay.* The tag (`cut_mon`) keeps the desk, the phone, the ice and the pen, is written **from outside** (no interior), and every line in it has an innocent reading. She writes ***MON. 4*** above the ghost of *SAT. 19* and does not cross anything out. The player may feel the temperature drop. The page does not say why.
2. **"Nothing charged before Dec 15" is overridden once.** The elevator stops being "Lincoln between them" for two floors (§1.4).
3. **Saturnalia's view from across the street gets a point of view and a consequence.** The bible's one sentence ("a girl watches a party she may not enter, for one whole song") becomes `cut_song`, in Caroline's POV, and is the unseen half of the ignition.
4. **Kentucky is three scenes** (`kincaids_am`, `kentucky`, `after_game`), not a paragraph. Tip is at noon (verified). Dani has Isaiah's player-guest seat; the single seat rotates so that she spends most of a half between Jim and Nora.
5. **Sunday is 4,300 words**, not 3,000, and carries a major, hidden choice (`e2c11_three`): whether he says three words that nobody has yet said on the page of this show.
6. **The burner is a scene** (`burner`, Sat night), not a phone footnote, because `brickDouble` being blown is this episode's cold-war fact and Brick has to be stopped from walking into Colin's room.
7. **The tilt table is on the page** (`tilt`, Tue morning) and "vasovagal" is said there; "cleared to dress" arrives Thursday by text.
8. **The Nobel lecture was delivered at about one in the afternoon in Oslo** (morning in Indiana; hour unverified). The lounge has it on a cable replay in the early afternoon.
9. **Chapter Fourteen's road stingers move inside the scene.** E8 still pays the fork on the porch.
10. **New choices:** `e2c4_counsel` (Dani offers to read whatever Columbus sends), `e2c10_letter` gains a real second road (Jim is told in a parking lot and will not carry it home for him), `e2c11_three`. Minors `e2m1`-`e2m6`.
11. **Girlfriend #2 is named once [SEALED-adjacent]**, in Bernie's mouth, inside a Caroline cutaway: †Abby Rinehart, "from our group." She is also, unnamed, a girl in a yellow scarf holding an elevator's door-open button. Neither registers the other. Nothing links the two mentions but the scarf (§10).

### 1.3 THE IGNITION [SEALED]

**What it is.** Friday, Dec 11, about 10:52 PM. Dani, crowned, happy, goes out to the Lambda Nu porch for ice (the cooler lives outside because the kitchen freezer is full of Drew's chili). Across Jordan, under Zeta's porch light, forty yards off, is the one coat on that street that is not black. She knows the coat because **he told her which one.** Last Saturday that coat walked the length of this house with its eyes on the concrete, on a day it was not allowed to look. Tonight there is no rule. The girl in it is alone, looking at one lit window, and in the window is Wes in a red felt cap being handed a plate by a rugby player in an apron. In the gap where the porch speakers drop to one guitar, **the girl laughs.** Out loud, by herself, a sound like a goose, and claps her wrist over her mouth, and checks the street.

Dani has her back to her. She does not turn round. The cooler lid stays up for the length of a chorus and the scoop does not move.

**Why this one.** Everything Dani has filed since October has been about **him**: his hands in a parking lot, ninety minutes on a phone, who wound the watch, a coat he did not look at. All of that could be lived next to, because the other half of it was a girl with a boyfriend, a face for nineteen houses, and a rule she kept "to the square." Tonight Dani learns the other half. She has now heard what that girl sounds like when nobody is making her be anything, and it was at him, through a window, across a street, in a hat. It is not that he looks. It is that **she looks back the first night she is allowed to.** The collected observations stop being a list and become a clock: not *whether,* *when.* And the next afternoon a surgeon asks her where she is thinking of for law school and an eleven-year-old invites her to the oranges, and she finds out exactly how much deeper there is to get.

**Whose fault.** Nobody's. Wes is inside telling the truth about a futon. Caroline is waiting for her boyfriend's keys and laughed at a hat. She steps back out of the porch light on instinct, decides that hiding from a girl getting ice would be absurd, and steps forward again. She believes the girl did not hear (the speakers; the distance; the girl did not turn). Caroline, who reads everyone, misreads the one person on the street, because tonight she is the one exposed.

**How it is on the page.** Two halves that never name each other.
- `saturnalia` (Wes's POV): Dani says "I'm getting ice, don't let nobody take my chair," is gone for most of a song, and comes back with a full cup, cold cheeks and the wreath pushed back. She walks straight to him, takes his face in both hands and kisses him in front of thirty men, which she has never done in public. The house roars. Strand minutes it. **Wes thinks the wreath has gone to her head.** That is all Wes has.
- `cut_song` (Caroline's POV, the same four minutes): the window, the cap, the laugh, the wrist, the street, a small figure at a cooler who does not turn. *The lid stayed up.* Then, through the window, the kiss; a hand on a rail; Reid with a scarf.

**Rules.** No line in either scene connects them. Dani's POV is not entered anywhere in E2. No narration says "heard." No `log`, hint or recap line refers to it. The hidden flag is `heardGoose` (set silently at the end of `cut_song`); its name appears in no player-facing string. **E3's dock may spend it in her mouth** (a suggestion for that room, not a mandate: *"I went out for ice Friday. You know what I heard? I heard her laugh. Across a whole street, by herself, at you in a hat. That ain't a girl with a boyfriend, Carmel. That's a girl with a window."*). Until then it does not exist.

### 1.4 THE CHARGED BEAT

**Where.** The Wells elevator, Tue Dec 8, about 11:04 PM, fourth floor to first. Semi-private in the way a crowd is: eleven people facing a door.

**What.** At three, a cart of bound periodicals comes in sideways and rearranges everyone. Lincoln, who was between them narrating Pittsburgh's zone, is carried to the back wall, still narrating. She is turned by the cart to face Wes, eight inches off, with nowhere to put her eyes. They go to his collar. Quietly, without the building voice: **"Your second button's undone."** "It's hot in here." "It is." Her right hand comes up about an inch off the strap of her bag, in the direction of the button. It stops. It goes back to the strap and takes hold of it. Neither says anything for a floor and a half. From the back wall: "Pittsburgh is in a two-three. This is a mistake." At one the doors open, the cart goes first, and she is three people ahead of him in a lobby. **"Kincaid." "Whitlock."**

**Why this.** The second button is his: he does it up when he puts the temper down (`mailman`, E1; the player watched him). She has noticed the habit without being told what it is, and tonight it is open because he has spent two hours being all right about a word. She is a person who fixes hems on a curb with a pin. She does not fix this. **It pays in E7,** on Michigan Avenue, when she fixes his scarf from four inches away and both of them know what her hands did not do in a library.

**What it is not.** A touch. A look held on purpose. Anything he does. Anything anyone in the elevator could report. Anything she refers to later (the 11:57 correction that night is about a word, not a button). No stat moves; a silent flag `button` marks it for E7. He does not "keep" it from Dani, because there is nothing in it he could say: an elevator was full.

---

## 2. BRANCH MAP

```
ACT ONE    cold_open ─ colin_room ─ chapter_fourteen
ABEYANCE      ★1 (e2c2_chapter: said / handled)   inline: two written chapter meetings; read again in
(Mon-Tue)        wells_nine (one line), saturnalia (Brick, Drew), burner; paid in E8 on the porch
           ─ tilt ─ wells_nine (ends in the elevator and an 11:57 correction)
ACT TWO    dani_wed ─ ice_walk ─ oslo_tanner
THE WEEK      ★2 (e2c6_tanner: heard / used / cut) inline: three written results; read again in saturnalia
(Wed-Thu)        (who is on Zeta's porch steps), dani_sun (one line); paid in E8
           ─ cut_quiet
ACT THREE  saturnalia ─ cut_song ─ sully_down ─ kincaids_am ─ kentucky ─ after_game ─ burner ─ dani_sun
SATURNALIA
(Fri-Sun)
TAG        cut_mon ─ END
```
Eighteen scenes on a path; eighteen to draft. Both forks are inline: every scene is on every road, and the fork halves are written in full.

**Who else each fork moves.**
- **★1 Chapter** (`chapter`): *Colin* (is spared a lie, or tells one kindly); *Drew* (counts votes aloud, or is handed a phrase he does not believe); *Tack* (bond, and one look); *Brick* (hears a pledge own something in a room where he owns nothing); *Strand* (the minutes); *the pledge class* (knows why, or does not, on a porch in January); Wes's `season2.lane` (SAID / HANDLED).
- **★2 Tanner** (`tanner`): *Tanner* (the floor's couch, a second set of eyes, or a pin back on a collar); *Sully* (his roommate; who is in the room when he comes home); *Owen* (`case.owen`); *Caroline*, in January, on `used` only (a copied line with her car in it); Wes, one step nearer the thing he is fighting on `used`.

---

## 3. CHOICE INDEX

| # | id | Scene | Kind | Gist |
|---|---|---|---|---|
| m1 | `e2m1_line` | cold_open | minor | What you say to a man shooting free throws at a diagnosis |
| 1 | `e2c1_colin` | colin_room | **major** | "Is there anything to know?" |
| 2 | `e2c2_chapter` | chapter_fourteen | **major ★ FORK 1** | Thirty men hear it from you, or about you |
| m2 | `e2m2_table` | tilt | minor | Minute fourteen |
| 3 | `e2c3_draft` | wells_nine | **major** | She offers to run it |
| 4 | `e2c4_counsel` | dani_wed | **major**, hidden ◆ | Who reads the letter first |
| m3 | `e2m3_ice` | ice_walk | minor (every option +1) | How to offer a walk to someone who cannot be lied to |
| 5 | `e2c5_oslo` | oslo_tanner | **major** (quiet) | A couch, a prize, a boy you are not allowed to ask until January |
| 6 | `e2c6_tanner` | oslo_tanner | **major ★ FORK 2** | "It isn't me now." |
| 7 | `e2c7_brick` | saturnalia | **major** | "Columbus. That's on me." |
| 8 | `e2c8_truth` | saturnalia | **major** | The Lord of Misrule's one command |
| m4 | `e2m4_roster` | kincaids_am | minor | Teddy does Kentucky by height |
| 9 | `e2c9_nora` | after_game | **major**, hidden ◆ | "Don't mess that up." |
| 10 | `e2c10_letter` | after_game | **major** | A green sticker, a parking lot, your father |
| m5 | `e2m5_january` | burner | minor | What you tell a man who wants to confess tonight |
| m6 | `e2m6_fourth` | dani_sun | minor | The fourth finger, again |
| 11 | `e2c11_three` | dani_sun | **major**, hidden ◆ | Three words nobody has said yet |
| x | — | wells_nine | no locked option | Nothing is asked of Caroline that needs locking. The first lock of S2 is still E3's "Text Whitlock" |

Eleven majors, two forks, six minors. No timed choices; one-step undo everywhere. *(Numbering: the bible lists eight E2 choices. All eight are here, renumbered in reading order; `e2c4_counsel`, `e2c5_oslo` and `e2c11_three` are added. The bible's "7. Nora" is `e2c9_nora`; its "8. the letter" is `e2c10_letter`, moved from the concourse to the parking lot so that it follows Nora's news.)*

---

## 4. SCENE-BY-SCENE

### ACT ONE — ABEYANCE (Mon Dec 7 – Tue Dec 8)

#### `cold_open` — "Forty-Four of Fifty"
**Location:** SRSC, the upstairs courts · **Time:** Mon Dec 7, 2009 · 5:15 AM · **POV:** wes · **Target:** 800
**Purpose.** Wes in motion (a rebounder's motion: three steps, a catch, a chest pass), the week's first clock (tilt table tomorrow at seven), and a phone on a baseline.
**Beats.**
1. Silent `set` (§0.1). The gym at 5:15: one row of lights, a floor fan, the ball. Isaiah in the hooded sweatsuit at the line. He is shooting free throws like a man trying to bank them against a diagnosis: fast, no routine, angry at the rim. Wes rebounds. Nobody talks. That has been the deal since September.
2. Isaiah breaks it. "Tomorrow they strap me to a board and stand me up till I fall down. That's the whole test. I asked. That's it. They wait." A make. "My daddy wants to come. I told him he's got a route." A miss, his first in eleven. "If I go down on that table I'm a guy who goes down. If I don't, I'm a guy who lied on a form for no reason." (Wes hears "a form" and catches the ball a half-second late. The prose does not explain the half-second.) **Choice `e2m1_line`.**
3. Fifty. He made forty-four last Thursday; the writers pick today's number and it is lower. Isaiah, toweling: "Number twenty-one's in New York tomorrow night. I'm on a board." He means the team flies to Madison Square Garden without him. "Tell your brother I'm resting it at altitude. Hospital's on a hill."
4. The phone on the baseline, face up on Wes's folded hoodie, lights at 5:58. **Phone block (sms), from Colin Ambrose** (he texts like a telegram): *"my room, 8. before class. bring nothing."* Wes reads "bring nothing" twice. Card: the title.

**Choice `e2m1_line` (minor).** Prompt: *He has never said "lied" about it before.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "You asked. You're going. That's the opposite of the form." | Straight | flag `line:'straight'` | "Yeah." A make. "Say it again tomorrow in the car. Slower." |
| "Shoot." | His way | flag `line:'shoot'` | Isaiah laughs through his nose. "That's it? That's the sermon?" He shoots. It goes in |
| "What do you say in Scripture at the line? You said you'd start." | Ask | flag `line:'scripture'`; `wes.asks` +1 | "'Be still.'" "That's two words." "It's the only two I can get out in ten seconds." |
**Needle-drops.** None. A fan, a ball.
**Audit hooks.** Wes's own form (question nine) is not named by narration here; the recap named it. No weather. The team's travel is said only as "New York tomorrow night."

---

#### `colin_room` — "Bring Nothing" · **TIER-1** (the cold war arrives)
**Location:** Lambda Nu, Colin's room · **Time:** Mon Dec 7 · 8:00 AM · **POV:** wes · **Target:** 1,800
**Purpose.** The word. A president who has written a phone call down verbatim because he is a historian and it was the only thing he could do. A question asked with real gentleness, and an answer that cannot be the truth because the truth is not only Wes's.
**Beats.**
1. The room as E1 left it (Hobsbawm under the sash, the lawyer's card on the lamp, the blotter with eighteen clean squares to Christmas). New: a legal pad, two pages in Colin's small hand, with times in the margin. A mug that is coffee this early. Tack is not in the room. The door is not shut.
2. Colin reads it aloud, because he will not paraphrase a source. Friday is not mentioned by anyone; he was called this morning at 7:20 by **†Dale Purvis, Director of Risk Management, Phi Lambda Nu National, Columbus.** Verbatim, from the pad: *"Information has come to this office concerning a new member's response to Question 9 of the Member Risk Acknowledgment."* The new member was named. The status: **"held in abeyance pending clarification."** A letter will follow to the chapter and to the member's permanent address. Colin asked what information, from whom, and how much. "He declined. Three times. He was extremely nice about declining. He said 'I'm sure you understand' and I said I was sure I didn't."
3. **"They might have a sentence, Wes. They might have a file. He wouldn't tell me which, and he was very nice about not telling me."** Then the fact the S1 page never showed: "Your form went with everybody's, the Friday before break. It's been in a drawer in Ohio for two weeks. Somebody just told them which drawer."
4. He takes his glasses off (the ones he does not need). The save's callback: "You argued last week that a thing you won't say is a door you haven't opened, and a lie is one you've painted shut. I voted with you. I'm asking which one I'm looking at." Then, plainly, across the desk: **"Is there anything to know?" Choice `e2c1_colin`.**
5. Colin, whatever he was given: **"Then here is mine."** He opens the top drawer (the one his hand has rested on since November) and puts a letter on the blotter, national letterhead, dated in October. **The January letter:** the chapter has until January 31† to cure its arrears to Columbus and show a roster above the minimum, or the national reviews the charter. He has carried it alone for six weeks. "I was going to tell the house after finals. It appears we're telling the house things now." He is not angry. He is tired in the way of a man who has just been given permission.
6. What abeyance means, as far as the telephone said: not initiated in January with his class; no ritual; no vote. "You may eat here. You may sleep on our couch. You may shovel. I asked specifically about shoveling." And the question the scene hands to tonight: "Chapter's at nine. I can tell the executive board there's an administrative hold on one new member's paperwork, and that will be true, and nobody will ask. Or." He does not finish the *or.* (That is `e2c2_chapter`; it is not chosen here.)
7. **Tack in the doorway.** He has been there since "drawer." Cap on. On this save (`secondNo:'sent'`): "Thursday you mailed a no across the street by golden retriever. Monday, Ohio's on the phone. I ain't a detective. I can count to four days." Colin: "We don't know that." Tack: "No. We don't *know* nothing. That's what the man called to tell you." To Wes, going: "Watch check." "On." "Keep it on. Ain't nobody in Ohio to hit."

**Choice `e2c1_colin` (major).** Prompt: *None of these is the whole truth. The whole truth has somebody else in it.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "There was a juvenile matter. It's sealed. I answered the way I was told the law lets me. I can't say more, and it isn't only mine." | Open it a crack | flag `colinAsk:'sealed'`; `colin.bond` +1 | Colin writes nothing down. "Thank you. That is more than I asked for and exactly as much as I need." A moment. "'It isn't only mine.' I'm going to leave that sentence alone, and I want you to notice me leaving it." |
| "I answered correctly." | The record | flag `colinAsk:'correct'` | "I believe you. I'd like it noted that 'correctly' is a lawyer's adverb and you're nineteen." "Eighteen." "Worse." He lets it stand |
| Say nothing. Look at the pad. | Silence | flag `colinAsk:'silent'` | Colin reads it accurately and says so: "That's a yes with the sound off. All right." He turns the pad face down, which is the kindest thing in the scene |
`log`: "Monday. A legal pad. A word in Latin."
**Needle-drops.** None. Colin's laptop is shut for the first time.
**Audit hooks.** The **email is not known to exist** by anyone in this room: "information has come" is all Columbus said, and nobody says "email," "anonymous," "Friday," "hotel" or "Strickland wrote." Tack infers and Colin stops him. No statement of Indiana law beyond Wes's own "the way I was told the law lets me." `purvis` dossier unlock by `set`. `abeyance` true; `colinToldJanuary` true (told to Wes here; to the house tonight). Colin still does not know the Offer had a list.

---

#### `chapter_fourteen` — "In Abeyance" · ★ FORK 1
**Location:** Lambda Nu: the back stairs, the basement chapter room, the front hall · **Time:** Mon Dec 7 · 8:50 PM – 10:20 PM · **POV:** wes · **Target:** 2,200 on a road
**Purpose.** The Kincaid sin in miniature, offered kindly by a good man: let it be *handled.* Or stand up. Both are written in full; neither is sneered at.
**Beats (common).**
1. The back stairs, ten to nine. Colin, tweed over the letters, the legal pad under his arm: "Last call. I can say 'paperwork.' It's a real word." **Choice `e2c2_chapter`.**
2. The chapter room: thirty men, folding chairs, Herman B on the flag, Strand with the minutes and the grease pencil, Drew with the box. Old business is the heating bill and Saturnalia (Friday; pledges are masters; the Lord of Misrule is elected at the door; the hymn this year is the chair's selection and the chair has selected a record that came out in October). Sully is in the Sox hat, upright, too bright again.
3. **On both roads Colin tells the house about January,** because he now has to. He reads the October letter. The room does what rooms do: Dell says "the thirty-first of *next month?*"; Drew already has a number and says it; Brick looks at the floor between his boots and keeps looking. Colin: "Every institution worth belonging to is one bad semester from bankruptcy. I have said that for two years as a joke. The chair withdraws the joke."

**★ ROAD `said`.** Colin: "New business. The chair yields to a new member, who has asked for the floor, and who is not required to do this." Wes stands. He has no notes (*bring nothing*). **What he says, in his own words, plainly, about ninety seconds on the page:** the national has a question about one answer on his form; there is a sealed matter from before he got here; he answered the way he was told he could; he is going to answer Columbus himself, in writing, when they write; he will not be initiated in January with the men he pledged with; **and anyone who wants him gone should say so now, in the room, because he would rather hear it here than read it in the minutes.** Nobody does. The silence is long enough for the dog to sigh. **Drew moves the question** ("I move the house note it and move on. I'd like a second before anyone gets poetic"). Tack seconds without looking up from a sunflower seed. **Strand:** "For the minutes: the pledge is in abeyance and the house is in arrears. I move we drink." It carries. Sully, loud: "Carmel's got a *record?* I been the criminal on this floor since August, I want that in the minutes too." It is the right joke; the room exhales through it. *After,* on the stairs, **Drew:** "I'd have voted to keep you if it came to a vote. I counted while you were talking. It wouldn't have been close." A half-second. "Twenty-six to four. I'm not telling you the four." Brick passes them both on the stairs and says nothing at all, with his whole back.
fx: flag `chapter:'said'`; `lambda.standing` **set 8**; `wes.exposure` **set 12**; `wes.want` +1; `tack.bond` +1. (Bible gives T −1; he is at his floor, so nothing moves and the prose says it in his hands: *they were open, and he had not had to tell them.*) `log`: "Monday night. Thirty men. You stood up."

**★ ROAD `handled`.** Colin, under New Business, in the voice he uses for the heating bill: "The executive board should know that the national has placed an administrative hold on one new member's paperwork. It will be resolved after the new year. It does not affect dues." Strand: "Which new member?" Colin: "The chair will tell the board when the chair has paper." Nobody asks again; men who cannot pay a gas bill do not chase a clerical hold. **And Wes lets him.** He sits in a folding chair with his hands on his knees and lets a good man say a true sentence that is built to keep people from looking. The prose gives him the word once, not as a verdict: *It was handled. He knew the word. He had grown up in a house that ran on it.* **Tack looks at him for one second too long** and goes back to the seeds. *After,* in the kitchen, **Tack:** "Colin's a good man. He just did you a favor you'll be paying on." "I didn't ask him to." "No. You let him. That's the installment plan." Drew, who was handed a phrase he does not believe, squares a stack of receipts that is already square.
fx: flag `chapter:'handled'`; `lambda.standing` **set 5**; `wes.exposure` **set 11**; `wes.want` −1. `log`: "Monday night. A hold on some paperwork."

4. (Common.) The front hall, 10:15. He tells Dani within the hour, as he does: **phone block (sms),** Wes to *Dani (5)*: on `said`, *"national has a question about a form. i can't be initiated in january. told the whole house myself. tell you all of it wed"*; on `handled`, *"…colin's handling it with the board. tell you all of it wed."* Hers, rationed, one text: *"ok. did u eat. WED. dont let them make u sign nothing. only I make u sign things"*
**Needle-drops.** Bruce Springsteen, "Youngstown" (1995), from Colin's laptop as the room empties.
**Audit hooks.** On `said` he does not say "juvenile," "Carmel," "April," a name, or what happened; "a sealed matter from before I got here" is the ceiling. Nobody in the room connects it aloud to Zeta; if a writer wants Strand to guess, he guesses about a fake ID. On `handled` nobody lies: every sentence Colin says is true. No vote is taken on Wes on either road. `colinToldJanuary` true on both.

---

#### `tilt` — "Minute Fourteen"
**Location:** the hospital on West Second Street, a cardiology procedure room and its hallway · **Time:** Tue Dec 8 · 7:10 AM – 9:00 AM · **POV:** wes · **Target:** 700
**Purpose.** Pay E1's dated promise. One boy's form gets answered by his body, the morning after another boy's form caught up with him.
**Beats.**
1. The Accord in the dark; Isaiah not eating (he was told not to) and narrating the breakfast he is not having. In the car Wes says whatever he said at the line yesterday, slower, if the player chose `straight`.
2. The room, seen through a door's wire-glass window and then from a chair inside it, because Isaiah asked the tech if his roommate could sit and the tech said people usually bring a mother. A padded table with a footboard, two straps, a blood-pressure cuff, leads. It tilts him to nearly upright and then nothing happens, for a long time, on purpose. Isaiah, strapped to a board at seventy degrees, to the ceiling: "This is the worst ride at the fair."
3. Minute fourteen. He goes gray, says "Oh, that's—" and the monitor does a thing, and the tech has him flat in three seconds. He is out for less time than it takes Wes to stand up. **Choice `e2m2_table`** (what Wes does in those seconds: stays in the chair as told / is on his feet / says his name once). He comes back annoyed. "Did I go?" "You went." "*Good.*" He means: now it has a name.
4. A cardiologist, kind, fast: the common faint. **"Vasovagal."** A pressure drop, not a structure problem; this is the test saying why (writers: check the S1E04-E06 digests for what workup Isaiah has already had, and refer only to that). Fluids, salt, don't lock your knees, sit down when you feel it. The team physician signs off; "I'd expect that this week." Isaiah repeats the word in the hallway like a pardon. "Vasovagal. Vaso. Vagal. That's a *reason.* A reason ain't a lie." He calls Reggie from the hall phone because his cell is dead. Wes hears one side: "No, Daddy. It's the *regular* kind."
fx: `isaiah.bond` +1; flag `table` per the minor.
**Needle-drops.** None.
**Audit hooks.** Non-instructional and brief; no numbers on the monitor; no real physician named; the hospital is "the hospital on Second Street" only. "Cleared to dress" is **not** said here (Thursday).

---

#### `wells_nine` — "Problem 12-A" · **TIER-1** (Wes and Caroline, 1 of 2: the last quorum of the year; the charged beat)
**Location:** Herman B Wells Library, a fourth-floor group study room; then the elevator; then 4 North · **Time:** Tue Dec 8 · 8:30 PM – 10:10 PM; 11:57 PM · **POV:** wes · **Target:** 2,800
**Purpose.** Warm, and warmer. She has made the last session of the term into an occasion and would deny it. He brings her a word. She rules on the word first and the person second, then offers to pay for him and does not call it that. Then an elevator.
**Beats.**
1. The clipboard: *Kincaid, W. (+2)*, 8:30, and under it in her hand, ***Final session of the calendar year. Minutes will be kept.*** The door wedged. Three chairs. On the table at each place, a typed, brass-fastened packet: **Supplement, Finals Edition. Not for Distribution.** And three coffees from the lobby cart, which has never happened; she has put Lincoln's in front of Lincoln and set the other two down in the middle as if she had not decided whose they were. The camel coat is on her chair.
2. Lincoln's laptop, muted, turned so all three can see it: Indiana and Pittsburgh at Madison Square Garden, second half. He has learned "zone." Caroline: "Mr. Zhou, the quorum does not ordinarily admit a television." "It is not a television. It is a contingency."
3. Her first line to Wes, reading `unanswered:'sorry'`: **"The desk has reviewed last week's minutes. An apology was tendered and declined. The desk would like it understood that it declined the apology and not the—"** She stops. The pencil goes to the packet. "Chapter fourteen. Bonds." (He hears where the sentence was going. So does the player. Lincoln writes down "bonds.")
4. Work, fast and funny, for a page: bonds issued at a discount ("the lender telling you what he thinks of you," his line from November; she quotes it back with attribution: "Kincaid, 11/10"); Lincoln on why anyone would buy a promise for less than it says ("In my family this is called an engagement"; the goose, in the open, and she does not check the hall this time).
5. **He gives it to her as a problem,** because that is the only way the room allows. "Problem 12-A. A firm has a new member. A regulator notifies the firm that the member's status is held 'in abeyance,' pending clarification of one answer on one form. The regulator won't say what it has. How does the firm carry him?" On `chapter:'said'` he adds: "The member disclosed it to the partners himself, last night." (She looks up at "himself." That is the only reaction, and it is enough.) On `handled`: "The managing partner has described it to the board as paperwork." (Her pencil makes one small mark.)
6. **She rules on the word first.** "Abeyance. From the Old French. It means *gaping.* A mouth held open, waiting to be fed. In law, a title with no present owner." A pause in which she is not being funny. **"I would not have chosen it for you."** Then the ruling, as accounting: disclose; do not recognize; "a member in abeyance is carried at cost. He is not written down. Nobody has shown an impairment. Somebody has asked a question." Lincoln: "He is a prepaid expense again." "He was never a prepaid expense, Mr. Zhou. That was a clerical position I took in November."
7. **The offer.** Lincoln goes to refill his water bottle (the fountain is forty feet away; the door is open; this is ninety seconds). She puts her hand flat on the black notebook. As a statement, the way she'd offer a ride: **"Statement. There is a draft. It concerns a fraternity president who hazed a boy into intensive care. If it ran, an anonymous note to a national office would look like precisely what it is."** She knows what that would do on her side of the street, in January, to her. She does not mention that part. **Choice `e2c3_draft`.**
8. **[SEALED] #6, recurrence** (on every option, in the result): he says some form of "You don't have to—" or "You'd be—" and she cuts across it. On the option where he says he's sorry she would even have to think about it: **"You don't have to be sorry." "I'm not. I don't do that. I was offering."** Flat, almost bored. Then, because she is warm tonight: "It was a good offer. I'd like that in the minutes."
9. Lincoln back. On the laptop the clock runs out: **seventy-four to sixty-four.** He stands up. "INDIANA WINS. In New York." The crawl says it is the coach's two hundredth. Caroline, to the screen, sincerely: "Good for him." It is the first time either of them has heard her care about a game.
10. Other business, as she caps the pen: "The quorum does not meet again until January. The desk would like that entered as a loss." Lincoln: "A contingent loss?" "A realized one, Mr. Zhou." She does not look at Wes when she says it. She gives Lincoln the third coffee's lid, unused, "for the archive."
11. **The elevator (§1.4), in full.** Eleven people. A study group in Kelley fleeces; a girl in a yellow scarf with her thumb on the door-open button saying "Sorry! Sorry, going down?" to a library aide and his cart; Lincoln between them with the laptop open like a hymnal. At three the cart comes in sideways. The button. The hand. A floor and a half. "Pittsburgh is in a two-three. This is a mistake." Lobby. "Kincaid." "Whitlock." Lincoln, on the steps, in the cold: "The elevator was very full." "It was." "I was on the wall. I could not see the game." A half-second. "LAUGH?" "Sure, Lincoln."
12. **11:57 PM, 4 North. Phone block (sms), CORRECTIONS DESK:** ***"Correction: The desk stated this evening that it would not have chosen a certain word for a certain member. The desk did not say what it would have chosen. It is still looking. The desk is closed."*** He reads it on his back in the dark with Isaiah asleep across the room saying a word in his sleep that is probably "vagal." **Wes, 11:58:** ***"Received."*** (Fixed; not a choice. It is what he has always sent.)

**Choice `e2c3_draft` (major).** Prompt: *She said it like a ride. It would cost her the street she lives on.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "It's Owen's. He said ask him in January. So it's January." | Whose it is | flag `draftOffered`; `draft2:'owen'`; `caroline.trust` +1 | She takes her hand off the notebook. "Yes. It is his." She sounds, for one word, relieved, and he can tell it is not for herself. "January, then. The desk can count to January." Then #6: "I'm sorry you'd even have to—" "You don't have to be sorry." "I'm not. I don't do that. I was offering." |
| "Don't. Not for me." | Protect | flag `draftOffered`; `draft2:'dont'` | She hears *protect* and her mouth goes thin. "I did not say for you. I said if it ran." "You said it to me." "…Yes. That was imprecise." #6: "You don't have to—" "I'm not. I don't do that. I was offering." The warmth takes four minutes to come back, and does |
| "That's yours to decide. I'm not going to put a thumb on it." | Hers | flag `draftOffered`; `draft2:'hers'` | "No thumb. Noted." She draws the notebook an inch toward herself. "Then it holds." She is not displeased. She is also not relieved. #6: "You'd be—" "I know what I'd be. I was offering." |
`log`: "Tuesday. Bonds. A word in Old French. An offer."
**Needle-drops.** None. The room is quiet on purpose; the game is muted.
**Audit hooks.** **Privacy:** a study room with a clipboard alibi and a third chair; the building voice at every threshold. **No touch.** The game ("off the record") is not invoked. She does not say "Wes." He does not say "Caroline." The one charged beat is beats 11's button and nothing else: no second look in the lobby, no reference in the correction. `button` set silently. **[SEALED]** #6 is said flat and is not noticed aloud by anyone; nobody says "you've never once said sorry." The draft is hers and marked HOLD (`draft:'stood'`); she does not say what running it would cost her house, and narration does not either. The girl in the yellow scarf has no name here, no description beyond scarf and "Sorry!", and neither she nor Wes registers the other (§10). Pitt: final 74-64 and the coach's 200th win only; no player lines; tip time not stated.

---

### ACT TWO — THE WEEK (Wed Dec 9 – Thu Dec 10)

#### `dani_wed` — "Plus Me" · **TIER-1** (Dani; her Wednesday; the last scene before she knows anything)
**Location:** Briscoe 5, Dani's room · **Time:** Wed Dec 9 · 5:40 PM – 8:50 PM · **POV:** wes · **Target:** 1,700
**Purpose.** Them at ease, on her night, with rain on the window. He tells her everything, as he does. She is a lawyer about Ohio and a girlfriend about dinner. She is happy. **Nothing has happened yet and the scene must be written as if nothing will.** (Romance beat, clothed: heat 2. Sunday is the explicit scene.)
**Beats.**
1. Rain since morning, the kind that has a cold front behind it. Her room: flash cards on the bed in suits, like a hand of euchre; the ironed blouse back on its hanger; his gloves on her desk, one on the other. Dinner is a pizza box she has made him carry up five flights "for the ceremony." Jess is at the library until eleven.
2. **He tells her all of it** (the save: he tells her because he tells her). The phone call, the word, what he did or let be done at chapter. What he told Colin, and no more than that: a sealed thing from home, not only his. She does not ask what the thing is. She has never asked about the knuckle either. **"I don't need the thing, Carmel. I need the paper. What'd they send?"** "Nothing yet. A letter. To my parents' house." "Certified?" "Probably." "Okay. So somebody signs. So there's a date." She is already writing on the back of a pink slip.
3. **Counsel.** Three lines in her print, numbered, which she reads out like a cross: *1. Who told you. 2. What exactly did they tell you. 3. What are you asking me, in a sentence, with a question mark on it.* "They ain't said you lied. They said they got 'information.' You don't answer 'information.' You make 'em ask a question, and then you answer the question they asked and you shut up. Residents don't sign. Guests sign." On `chapter:'said'`: "And you stood up and told thirty guys. *Good.* Now nobody can tell 'em first." On `handled`: "Colin said 'paperwork'? …Okay. It ain't a lie." She eats a piece of ice. "It's a nice coat on one, though." **Then the offer: "When it comes, I read it before you answer it. I ain't your ma. I'm just good at this." Choice `e2c4_counsel`.**
4. **Tuesday, reported.** He tells her about Wells because he tells her about Wells: the last session; Pitt; the coffees; and **the draft.** "She offered to run her story. The one about Zeta. It'd make their letter look like what it is." Dani stops chewing. Not for long. **"She'd torch her own boyfriend's house for you." "For Owen." "Sure, Carmel. For Owen."** No edge on it; she says it the way she says the Bears are bad. "What'd you say?" (By `draft2`.) "Good. …Tell her the desk says thanks. The *real* desk." And she goes back to the flash cards, and the scene lets her. (This is a filing. The prose does not say so, does not count it, and does not slow down.)
5. **The nineteenth, as logistics.** She has been thinking about what a person brings to a doctor's house. "I ain't walking in there with a store pie. I learned from the master." Her ma is sending the foil pan back *full* ("It's a war now. Your ma started it. She don't know she started it."). She wants to know if Ellen has a thing about shoes in the house. She has a list. It has "DON'T OPEN THE DISHWASHER AGAIN" on it, underlined. "Ten chairs. Who's the tenth?" "Lincoln." "'Course it is."
6. **The turn toward each other.** Flash cards go on the floor in their suits. It is an hour of two people on a narrow bed with their clothes mostly on and the rain going: her head on his chest quizzing him on *her* cards (P155; she makes him give the three-minute speech about the pop machine); her hand flat under his shirt for warmth, "furnace"; a long kiss that she ends because she has the desk at nine and "I ain't going down there looking like a crime scene." She does up his second button for him, wrong, one hole off, on purpose, and leaves it. (Writers: this is an innocent echo of Tuesday that Wes does not connect and narration must not. If it reads as pointed, cut it.)
7. Out: 8:50, she takes the lanyard off the bedpost. "You got Wells?" "Just me. Accounting." "Plus nobody." "Plus nobody." "Good. Go be boring." At the stairwell door: "Hey. Kincaid, W." "What." "Plus me. Wednesdays." He already said that on Sunday; she is saying it back.

**Choice `e2c4_counsel` (major, hidden ◆).** Prompt: *She is offering to stand between you and Ohio with a pink slip.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "Yes. You first. Before my mom." | You first | flag `counsel:'first'`; `dani.trust` +1 | She goes still, which she never does. "Before your *ma.*" "Before anybody." "…Okay. Don't say stuff like that when I got a shift." She writes *D.C. — FIRST* on the slip and tapes it inside his accounting book with the blue tape |
| "My mom's going to want it in her hands before it's out of the envelope." | The truth | flag `counsel:'mom'` | "Then I'm second. I can be second to a ma. I been second to a ma my whole life, I got three siblings." She means it. "Second's still before you answer it." |
| "I don't want Ohio on you. You've got a dean already." | Shield | flag `counsel:'shield'`; `dani.trust` −1 | "There he is. Mr. Load-Bearing." Not laughing this time. "I didn't ask could you carry it. I asked could I read it." She lets it go inside a minute; the pink slip goes in her own pocket, not his |
`log`: "Wednesday. Rain. Three questions on a pink slip."
◆ `counsel:'first'` gives E3's dock one sentence (she has to hand that back too).
**Needle-drops.** Rihanna, "Russian Roulette" (Oct 2009), from her cracked iPod, low, and she turns it off halfway: "Too much. It's a Wednesday."
**Audit hooks.** **No shadow.** She does not look at him strangely, count on her fingers, or go quiet for longer than a piece of ice. Caroline is "she" and "the study group"; her name is not said in this room. He does not mention the elevator; there is nothing to mention. April 2008 is not told (canon: nobody at IU knows). No explicit sex; no summary of sex. The aid letter stays in her coat on the door and the camera does not look at the coat.

---

#### `ice_walk` — "Railing" · **TIER-1** (the Ruth Ann build)
**Location:** Tenth Street, then Jordan south to Read · **Time:** Wed Dec 9 · 11:55 PM – 12:25 AM · **POV:** wes · **Target:** 1,000
**Purpose.** *Protectiveness (his):* practical, unarranged, offered right. *Estimation (hers):* she tells him the new amount without being asked. *Ease:* one joke, a half-second late. *Two things he notices and files under nothing.*
**Beats.**
1. He comes out of Wells at five to midnight. The rain stopped an hour ago and the wind has turned; everything that was wet has a skin on it. A boy ahead of him goes down on the library steps like a dropped tray and gets up bowing.
2. Under the light outside the building where the nursing students have their night skills lab (not named), **Ruth Ann,** in the long gray coat, standing very still at the top of four iced steps with a prepaid flip phone open in her hand, looking at it the way you look at a clock that has stopped. "Wesley Kincaid." "Ruth Ann." "My telephone has no more minutes in it. I was going to ask my roommate to come with the car. My roommate is not answering, because my telephone is not asking." A half-second. "That was a joke. It is also the situation."
3. **Choice `e2m3_ice`** (how he offers). Whatever he says: she looks at the sidewalk, which is a mile of glass to Third Street, and then at him, and audits it. **"I have walked on worse. I have walked on worse carrying milk. Tonight I would rather be walked."** She comes down the four steps sideways, one hand on the rail.
4. The walk. Read is south; Briscoe is north; he does not mention this and she does: "This is not your direction. I am noting it. I am not arguing with it." On the worst stretch, the dip by the bus stop, **she takes his arm above the elbow, impersonally, the way you take a railing,** and lets go the moment the concrete is salted. He notices, and the prose gives him exactly this much and no gloss: *She was taller than he had her filed. And one pin had come out of her hair, on the left; a piece of it was down against the coat collar, lighter than he would have guessed. He put both facts where he put the weather.*
5. Talk, small: she passed a skills check on a rubber arm ("His name is Arnold. He has excellent veins. I do not expect that of the living"). She asks whether Sullivan read his pamphlet. She does not ask about her roommate's study group and he does not bring up her roommate.
6. **The amount.** Unasked, at the corner of Third, looking straight ahead: "In November I told you I was afraid of you and that the amount was less than it had been. It is less again. I thought you should have the figure while it was accurate." "What's the figure?" "It is not a number yet. It is *smaller than a walk on ice.*" A half-second. "That is the first time I have had a unit for it."
7. Read's door. Formally: "Thank you. You offered it right." (Her November line; she knows she has said it before.) "I will buy minutes tomorrow. I am told there is a card." "There's a card." "Then I will not need walking Thursday." She goes in. He walks back north on the salt the trucks have started to lay, a mile out of his way, and the only thing he thinks about the pin is that somebody should tell her, and that it won't be him.
fx: `ruthann.bond` +1; flags `ruthIce`, `iceOffer`.

**Choice `e2m3_ice` (minor; every option +1).** Prompt: *She cannot lie. She can tell when other people do.*
| Option | Tag | Result |
|---|---|---|
| "I'm going that way." | Kind lie | "You are not. Briscoe is north. But you said it kindly, and I am going to let it be a courtesy and not a lie." |
| "Can I walk you home?" | Plain | "You may. You asked it as a question. People generally tell me." |
| Come up the four steps and stand a step below her. Wait. | His way | "You wait like that too. I had forgotten you did." Then her line |
**Needle-drops.** None. Salt trucks.
**Audit hooks.** **Risk #17.** Not arranged, not a date, nobody names anything; his act is practical (ice), and she audits it aloud. The arm is hers to take and is above the elbow, through two coats. Nobody says she likes him; nobody says anything about Caroline. The minutes card he will buy her is **E7's** unasked act: he does **not** offer to buy minutes here. Weather: "rain, then wind, then ice," no figure (§9: M/L). Dani is told on Thursday in one line at the desk ("Walked Yoder home on the ice." "Good. She weighs like nine pounds, she'd blow to Kentucky.").

---

#### `oslo_tanner` — "Half" · ★ FORK 2
**Location:** Briscoe: the third-floor lounge; then the door of 4N-12† · **Time:** Thu Dec 10 · 1:40 PM; 9:50 PM · **POV:** wes · **Target:** 1,800 on a road
**Purpose.** Two boys Wes is not in charge of. One is watching a man accept a peace prize and is not to be asked anything until January. The other has been rehearsing a sentence in doorways for a month, says it tonight on his own feet, and it is half of what Wes hoped for, because half is what he has.
**Beats.**
1. **The lounge, 1:40.** A cable channel is replaying this morning's ceremony from Oslo: a gold hall, a lectern, a president saying that he is the commander-in-chief of a nation in the midst of two wars (paraphrase only; no quotation beyond a phrase or two that was on every chyron: "just war"). Nine days ago the same man sent thirty thousand; the lounge has noticed, and Naveen has said the obvious thing and been told to shut up by Teo. **Owen Renner** is on the couch with a backpack on his knees, watching it like a lab. He does not look round. "He says you can believe in peace and still do the other thing. He's been saying it for twenty minutes. I can't tell if it's true or if he's just good." **Choice `e2c5_oslo`.**
2. Owen, on whatever road, at the commercial: "It's not January." "It's not January." "I know. I'm just keeping track of when it isn't." He leaves for a two-thirty. (Thirty-five words of Owen, as in E1. He is a person at school.)
3. **Phone block (sms), 4:12 PM, Isaiah:** *"CLEARED TO DRESS. sat. kentucky. candy stripes. tell teddy. tell him DNP now means DRESSED NOT PLAYING and its a PROMOTION"* Wes's reply is the writers'. Then one to the Kincaid kitchen, and Teddy's answer through Ellen's one-finger texting: *"THEODORE SAYS HE KNOWS, HE HAS A NEW SIGN. MOM"*
4. **The door, 9:50.** Sully is at the house (dog duty swap). Isaiah is at the training room being taped for a practice he may finally stand in. Wes is alone with Caulaincourt and no man in the snow. A knock that is two knuckles and then, after a second, a third. **Tanner Hollis:** the Southern Tide quarter-zip, the pocket Constitution making a rectangle in it, **no pledge pin on the collar** (two small holes where it goes). He does not come in. "Can I say a thing standing up? If I sit down I'll make it nice."
5. **He says it.** Unprompted, in order, like a boy giving testimony at church: he signed the binder on October ninth. He tore the page on November first because he was told to, and he wants it understood that nobody held his hand. After that he was asked to keep his eyes open on four. **"The envelope. I saw her sweep the rings into a desk envelope on the second, the little paper collars, and I said so across the street. And your accounting book. Blue tape. Your door was propped and I looked. Those two are mine. I stopped on November fourth. I didn't make a speech about it, I just quit answering."** His voice goes on the next part. **"It isn't me now. Somebody's still writing things down. The notebook thing, the page in the nice handwriting, that was never me. I never been on Wells four in my life. I don't know who. I'd tell you. I swear to God I would tell you, and I don't swear."**
6. What he does not have: who; how; what was sent to Ohio (he has not heard of Ohio; if Wes says "Columbus" Tanner honestly thinks of Indiana). What he wants: "I'm not asking you to say it's okay. I just can't keep walking past your door like a guy who doesn't know what he did." **Choice `e2c6_tanner` ★.**
7. (Common tail.) Sully comes up the stairs at ten-thirty and stops when he sees who is in the hall. By road, he says one thing (below). Wes shuts his door and writes one line on the back of Dani's pink slip, under her three questions: *4. Who is on Wells 4.* `leakKnown` ← `'half'`.

**Choice `e2c5_oslo` (major, quiet).** Prompt: *You said no for him once without asking. He told you when to ask. It isn't then.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Sit down at the other end of the couch. Watch it with him. Ask nothing. | Sit | flag `oslo:'sat'`; `owen.trust` +1 | Twelve minutes of a speech. At one point Owen says "huh" and Wes says "yeah" and that is the conversation. Leaving, Owen: "You're good at not asking. It's kind of loud, but you're good at it." |
| "I think it's true and he's also good. Both." | Answer him | flag `oslo:'answered'` | "That's what I was afraid of." He almost smiles. "That's the worst one." (History major's answer; Owen files it as that) |
| Stand in the door a minute, then go. Leave him the room. | Leave it | flag `oslo:'left'` | Owen doesn't turn, and raises two fingers off the backpack as Wes goes: seen, thanks, not today |

**Choice `e2c6_tanner` (major ★ FORK 2).** Prompt: *He came on his own feet. He brought half.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "I heard it. All of it. Now stop carrying things for people, Tanner. Me included." | Heard | flag `tanner:'heard'`; `tanner.bond` +2 | He breathes out like a man set down. "Yes sir. I mean. Yeah." He looks at the lounge down the hall, the couch, the television. "They still do the show on Thursdays?" "Ten o'clock." "I might could sit in the back." Sully, on the stairs: "In or out, Evansville." And then, a beat later, not turning round: "…*In,* then. Shut the door, you're letting the heat out." |
| "Then find out who. You're still over there. Keep your eyes open one more time. For Owen." | Used | flag `tanner:'used'`; `wes.want` −1; `case.owen` +1; `tanner.bond` +1 | Tanner's face does two things. "…For Owen." "For Owen." "Okay." He takes the pledge pin out of his pocket and looks at it and puts it back on, there in the hall, with his thumb. "I thought I was done." "I know." (The prose gives Wes one plain sentence and no verdict: *He had asked a boy who wanted out to go back in. It was for a good reason. Strickland had had a good reason too.*) Sully, on the stairs, looks from the pin to Wes and says nothing, which for Sully is a paragraph |
| "Get out." | Cut | flag `tanner:'cut'`; `wes.temper` +1 (3) | Tell one: the jaw. He hears his own two words and does up the second button. Tanner nods as if he'd been told the time. "That's fair. I'd have said it too." He goes down the stairs, not up to his own room. Sully, arriving: "What'd Evansville want?" "Nothing." "He looked like nothing." |
`log` (by road): "Thursday. He said half. You let him put it down." / "Thursday. He said half. You sent him back for the rest." / "Thursday. He said half. Two words."
**Needle-drops.** None at the door. Under the lounge: the television.
**Audit hooks.** The president appears only on a screen, saying what he publicly said, in paraphrase; no lounge character predicts anything. (Save: `nobel:'ten'` exists from Oct 9; read the S1E06 digest before writing any Nobel callback, and write none if unsure.) **Tanner's confession is partial because his knowledge is** (bible §6.2): he owns the envelope and the textbook; he does not know about the notebook page or who sits on Wells 4; **"Hutch" and "clipboard" are not said by anyone** (E3's tag is the player's; E7 is Wes's). No raised voice on any road; on `cut` the temper is tell one only and he puts it down himself. Nothing here tells Wes what Columbus received. On `used` nobody says "spy," "source" or "double."

---

#### `cut_quiet` — "Quiet" (cutaway)
**Location:** Read Center, Caroline and Ruth Ann's room · **Time:** Thu Dec 10 · 8:15 PM · **POV:** caroline · **Target:** 700
**Purpose.** Her week from the inside: a mother with a list, a word ("quiet") with a price, a roommate who asks what the price is. One girl named in passing.
**Beats.**
1. The BlackBerry on speaker on the desk because both her hands are full of index cards. **Meredith,** from Lake Forest, with a garment-bag list organized by round: First Invite (two days; "the navy and the gray, not the green, the green reads as *trying*"), Second Invite, Preference ("the cream. You know which cream"). Caroline says "Yes, Mother" at the correct intervals; the camera stays on what she does with the cards, which is nothing.
2. **[SEALED] #13, name only:** "And Mrs. Carrow would like January to be very quiet. Her word. I think it's a sensible word." "Quiet." "No surprises, darling. No bylines, no… enthusiasms. You've been *seen* once this term and once is charming." A pause on an expensive line. "Is there anything I should know about?" "No, Mother." It is true by the letter. She thinks of a hand that came up an inch on Tuesday and went back, and files it under *nothing occurred*, which is also true by the letter.
3. Off the phone. **Ruth Ann,** on her bed with a pharmacology card and a new minutes card still in its blister pack, has heard all of it and does not pretend otherwise. "What does *quiet* cost?" "I beg your pardon?" "At home when a thing was to be kept quiet, somebody paid for it. Usually the person asked." Caroline, after a moment: "It hasn't been invoiced yet." "Then I would ask for the bill before January." A half-second. "I walked home on ice last night. Wesley Kincaid walked on the street side. I am telling you because I tell you things, and because you will hear it from the boy on the steps who fell down." Caroline: "That sounds like him." It is the second time she has said those four words to this roommate in a week, and Ruth Ann, who counts, lets the count show on her face and says nothing.
4. **Bernie,** in the doorway with a legal pad, on her way to the study lounge and furious at economics: "Abby Rinehart from our group has had the big table since six. She's got a *color-coded chart.* She offered me a highlighter like it was communion. I took it. I'm not proud." "Which one is Abby?" "Greenwood. Yellow scarf. Thanked every single door at 19 Party, out loud, *to the door.*" Caroline, mildly: "That's rather sweet." "It's deranged. I like her." She goes. (That is the whole of it.)
5. Alone at the desk. She opens CORRECTIONS DESK, reads Tuesday's *Received.*, and this time types four words, *The desk has a*, looks at them, and deletes them one letter at a time. Tomorrow is Friday; Reid has asked her to come by the house "for like ten minutes" before they go to dinner. She sets no alarm for next Tuesday. There is no next Tuesday.
**Needle-drops.** Taylor Swift, "You Belong with Me" (2008-09), hummed by Ruth Ann, three bars, unexplained, stopped when she notices.
**Audit hooks.** Meredith says nothing sealed: no sister, no "given everything," no composite. Mrs. Carrow is a name with no first name. Ruth Ann reports the walk plainly and attaches nothing to it; Caroline shows nothing but four words (the first visible beat of anything about Ruth Ann and Wes is **E7's letters**, not this). **Abby Rinehart [SEALED-adjacent]:** named once, by Bernie, as a nuisance with a highlighter; no house, no description but the scarf, no reaction from Caroline beyond "rather sweet," **no line that points at Wes.** The deleted four words are never completed anywhere.

---

### ACT THREE — SATURNALIA (Fri Dec 11 – Sun Dec 13)

#### `saturnalia` — "Io" · **TIER-1** (the set piece; Dani; the house; half of the ignition)
**Location:** Lambda Nu: the front room and its bay window, the bar, the porch · **Time:** Fri Dec 11 · 8:00 PM – 11:40 PM · **POV:** wes · **Target:** 4,300
**Purpose.** The funniest, warmest night the house has had on the page. Thirty broke men turn their own order upside down and it turns out they are better at it that way. A pledge in abeyance is ruled eligible for joy. A girl from the Region is crowned, and the house treats a girl as *his* for the first time. The player should love it, and should feel, without being told, whose place that will be. In the middle of it she goes out for ice.
**The custom (†; every December since 1963).** For one night the pledges are masters and the actives serve. Pledges wear the **pilleus,** a red felt cap (Strand, a glue gun, forty dollars of craft felt; Herman B has one with ear holes). Actives wear aprons and may not sit. A **Lord of Misrule** is elected at the door by acclamation and has **one command per man.** Gifts are *sigillaria:* a figurine costing under two dollars, per the bylaws. The response to anything is **"Io Saturnalia!"** The hymn is the chair's selection. And the law, recited by the president with his hand on a library-sale Macrobius: **"Nothing said tonight may be held against a man until the Kalends."**
**Movement one, the inversion (8:00 – 9:30; ~1,300).**
1. The door. Colin in an apron that says *PROPERTY OF THE WELLS LIBRARY* over tweed, holding the Macrobius. He stops Wes on the mat, for the room: "A question of order. The gentleman is, by a letter from Ohio, a member held in abeyance. May a member in abeyance attend a rite of this chapter?" He turns a page that has nothing on it. "The chair finds that Saturnalia predates the national by nineteen hundred years, and is therefore a religious observance, over which Columbus has no jurisdiction. *Io.*" Thirty men: "IO SATURNALIA." He puts the red cap on Wes himself. It is too small. That is traditional.
2. The election. Sully, in the cap and the Sox hat over the cap, is carried in on a folding chair by Dell and Teo and acclaimed before he can be nominated. His first command, to Brick: "Whistle. You. *You* whistle, and then you bring me a pop." Brick, in **KISS THE TREASURER,** whistles. The room loses its mind.
3. Dinner, served by the actives to the pledges and guests at one long table made of three: Drew's chili, promoted to "the feast"; Tack in a plain white apron pouring water like a man who has waited tables for money, which he has. Strand keeps the minutes in grease pencil on the bar mirror: *SATURNALIA MMIX. Present: everyone. Sober: the dog.* Lincoln, photographer by acclamation, in a cap, with the D90: "In my country the servants do not become the masters for one night. It takes longer and is worse." "LAUGH," says the table, for him. He scores it.
4. **Dani** arrives at half past eight off a short shift, in the Carhartt, with a Big Gulp cup, and is seated at Wes's right by Colin with a napkin over his arm ("Miss Castellano. The house is yours until the Kalends, at which point it reverts to a lender"). She takes his gloves out of her pocket and puts them on the table like a visiting dignitary's credentials. Within ten minutes she has corrected the chili again, beaten Dell at a hand of euchre dealt between courses, and told Tack his apron is the only one tied right.
5. **Brick serves Wes.** A plate, set down with both hands. Low, under the noise, not looking at him: **"Columbus. That's on me."** He means: *I told him nobody reads those. He took it as a dare.* **Choice `e2c7_brick`.**
6. The gifts. Each active gives one pledge a figurine. Tack gives Wes a two-inch plastic catcher, crouched, painted badly, from a bag of fifty. "They only had the one position." Sully is given a tiny horse by Strand and calls the next four minutes of dinner as a race.
**Movement two, the queen (9:30 – 10:50; ~1,500).**
7. The hymn. Colin drops a needle (a laptop, but he says needle): **"Must Be Santa,"** the accordion one, and thirty men who do not know the words learn them by the second verse, because it is a list and they are a house that likes lists. Tack does not sing. Tack keeps time on the bar with two fingers.
8. **The coronation.** The Lord of Misrule discovers that he has no consort and that this is unconstitutional. Strand produces a **wreath** he made at four this afternoon: two jars of Kroger bay leaves, florist wire, a stapler. Sully, standing on his chair: "By the power vested in me by, I wanna say, *nobody,* I crown the only person in this house who's ever beat me at cards. Castellano. Get up here." She says "No" twice and is on the bar by the third. The wreath goes on over the curls and sits crooked and she leaves it crooked.
9. **Her speech** (ninety seconds; the writers write all of it; Strand takes it down on the mirror and the page shows fragments of his transcription, with his spellings). In full Region, at the volume of a girl who has run a front desk since August. The matter of it: she has reviewed this house; her findings are that the porch is good, the chili was a cry for help, the dog is the only one with a job, and the president talks like a man who swallowed a library; that where she comes from a house is a thing the bank lets you visit; that they should not let nobody take this one, "not a bank, not nobody across the street, not *Ohio*"; and that the tall one on the end in the hat that don't fit carried half a futon up five flights for a girl he didn't know, and has been signing for packages that don't exist ever since, *for security,* and that is the whole reason she is standing on their bar. "That's the review. I don't do stars." **"IO SATURNALIA."** Strand, writing: *The Queen has spoken. It is so ordered. (da Region.)*
10. Colin, quietly, to Wes, both of them looking at her on the bar: "Marry that or apprentice to it." It is a joke. It is said under the Kalends rule. Wes laughs. (No narration follows the line anywhere.)
11. **The command.** The Lord of Misrule gets to Wes. He has been saving it; you can see him decide not to waste it on a dare. He is very bright in the eyes, and for a second not funny at all. "Kincaid. Carmel. You don't ever say nothing. Everybody in this house knows what I think about everything. So. One command." He points with the plastic horse. **"Tell the truth about something. Out loud. Small's fine. It's gotta be true."** The room goes "ohhhh" and then, because it is this house, quiet. **Choice `e2c8_truth`.**
12. **The ice.** A little before eleven. The porch speakers (Strand's, pointed at the street on purpose) have got to **"Sweet Disposition."** Dani tips her cup at him: empty. "I'm getting ice. Don't let nobody take my chair. I'm the *queen,* I'll have 'em killed." The cooler lives on the porch, by the far rail, because the freezer is full of chili. She goes out in the wreath, without the Carhartt. The bay window is at Wes's back, with the porch light in it. He does not look; Brick is handing him a second plate and Tack has just said something about the cap that makes him laugh with his head back.
13. She is gone most of a song. (The page gives the house those minutes, not the porch: Lincoln photographing the mirror; Teo explaining the Kalends to Dell as "like a statute of limitations"; Sully sitting down, for once, with the horse on his knee.)
14. **She comes back in** with the cup full to the brim, her cheeks cold, the wreath pushed back off her forehead. She does not go to her chair. She comes straight down the length of the table to him, takes his face in both hands, cold from the scoop, and **kisses him,** properly, in front of thirty men, which she has never done in front of anyone; she does not kiss across the desk on shift and she does not kiss in lobbies. The house roars. Strand, on the mirror: *The Queen has kissed a pledge. So noted. Nothing may be held against her.* She lets go, sits down in her chair, puts a piece of ice in her mouth and says, "What. It's a holiday." **He thinks the wreath has gone to her head. He thinks: I should take her to more of these.** She has hold of two of his fingers under the table and does not let go of them for the rest of the scene. "Your street's loud," she says, to nobody, and that is the only thing she says about outside.
**Movement three, toward midnight (10:55 – 11:40; ~900).**
15. The house winds up, not down: a conga line that is mostly aprons; Herman B's cap coming off and being put back by four different men; Drew, two beers in, telling Dani the exact chili index card she is on ("Number fourteen. It's laminated now"). On `chapter:'said'` Dell and two others make a point of sitting on Wes's side of the table; nobody says why. On `handled`, Strand, friendly: "So what's the paperwork, Kincaid, did you spell your own name wrong?" and Colin says "Kalends" and changes the subject, and Dani looks at Colin, and then at her ice.
16. Tack, drying a pot that is dry, to Wes, about Sully: "Count his pops." "What?" "He's had one. He's lit like he's had nine. Count 'em." Wes counts. One. Sully is calling a race between two bay leaves. It is ten to midnight.

**Choice `e2c7_brick` (major).** Prompt: *He told a man across the street that nobody reads those. He was trying to steer him off you.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "It's on him. You tried to wave him off." | On him | flag `brickOwn:'him'` | Brick's hands stay on the plate a second. "I don't want off the hook." "I'm not letting you off. I'm telling you who sent it." "…We don't know he sent nothing." "No." "Eat your chili, pledge. *Master.* Shit." |
| "It's on both of you. He did it. You handed him the idea." | Both | flag `brickOwn:'both'` | "Yeah." Almost relieved. "That's the size I had it." He straightens the fork. "January. Tack says January, standing next to me." "I'll be standing there." "I know you will. That's what's wrong with you." |
| Say nothing. Pick up the fork. | Nothing | flag `brickOwn:'quiet'` | Brick waits for it, doesn't get it, nods as if that were also an answer, and goes for the water pitcher. Tack, across the room, has seen the whole exchange and seen that it had no words on one side |

**Choice `e2c8_truth` (major).** Prompt: *One true thing, in front of thirty men, a dog and a girl in a wreath. It can't be held against you until January.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "I'm in Kelley because it's my dad's road. If I could do anything I'd be in Ballantine for the rest of my life. I'd teach it." | The seminar | flag `truth:'seminar'`; `wes.want` +1 | Nobody laughs. Colin puts the Macrobius down. Tack: "Well, hell, Catcher. Everybody knew that but you." Sully: "That's *it?* That's not a secret, you explained the Bucket to me for a *hour.*" Dani, from the bar, not teasing: "Say 'teach' again." He does. "Yeah. Okay. That one fits your mouth." |
| "The best thing I did this semester was carry half a futon up five flights of stairs." | The futon | flag `truth:'futon'`; `dani.trust` +1 | The house makes the noise it makes for a walk-off. Dani, over it: "It was *my* half that was heavy!" and then she can't keep the face, and puts her hand over her own mouth. Strand writes *FUTON (Kincaid)* under *DOOR (Kincaid).* Sully: "Accepted. Gross. Accepted." |
| "I don't know what Ohio has. I told you all I wasn't worried. I'm scared of it." | Ohio | flag `truth:'ohio'`; `colin.bond` +1 | A different quiet. Colin: "So is the chair. The chair has been scared since October and has found it survivable." Teo: "Okay. So we're scared. Eat first." Brick does not look up. Dani gets down off the bar, which nobody asked her to do, and stands next to him with her shoulder against his arm until the room starts again |
`log` (by option): "Friday. A red cap. You said 'teach.'" / "Friday. A red cap. Half a futon." / "Friday. A red cap. You said you were scared."
**Needle-drops.** Bob Dylan, "Must Be Santa" (2009; the house's hymn); The Temper Trap, "Sweet Disposition" (2008-09; porch speakers, pointed at the street); Dropkick Murphys, "I'm Shipping Up to Boston" (2005; Sully's entrance).
**Audit hooks.** **Caroline is not seen by Wes** in this scene, is not mentioned, and is not looked for. **Nothing in beats 12-14 is explained:** no "something in her face," no "he would remember," no narration that knows what she saw. The kiss reads as a happy girl on a holiday. Dani's speech does not mention Caroline, coats or study groups; "nobody across the street" is about a note and a porch. **Colin's "Marry that" line gets no narratorial echo.** The house's treatment of her as his is in what men do (seat her, crown her, minute her), not in anyone saying "your girl." Isaiah is not here (Kentucky is at noon; he does not drink). Tanner: on `heard`, nothing; on `used`, Lincoln, at the window with the camera, mentions "the church boy" sitting on Zeta's porch steps with his pin on; on `cut`, the same, and Wes does not look. Strickland is not seen (his Tahoe is not in Zeta's lot tonight). `wes.temper` 2. Drinking is beer and is unremarked for Wes.

---

#### `cut_song` — "One Whole Song" (cutaway) · **TIER-1** (Wes and Caroline, 2 of 2: a window; the other half of the ignition) · **[SEALED]**
**Location:** Zeta Chi, the front porch · **Time:** Fri Dec 11 · 10:51 PM – 10:56 PM · **POV:** caroline · **Target:** 700 (of which Reid ≤ 200)
**Purpose.** The view from across the street. What a person does on the first night there is no rule against looking. She does nothing wrong on purpose. She is jealous for four seconds and puts it away. She does not know she was heard.
**Beats.**
1. Reid has gone back in for his keys ("Two minutes, Care. Don't freeze") and has been four. She is on Zeta's porch, in the camel coat, under the porch light, because she waits on the porch; she always has. She has "until January to be in the column once" and standing on her boyfriend's porch is not a column item.
2. Across Jordan the limestone house is lit like a ship. Speakers on its porch are pointed at her, which she takes personally and then doesn't. A song she knows from Bernie's laptop starts. She tells herself she will look for as long as the song lasts, since there is no rule tonight, since it is not January, since *formals don't count, boyfriends don't count.* She notices that she has made a rule in order to have one.
3. The bay window. Men in aprons. A dog in a hat. And at the end of a long table, in a red felt cone a size too small, being handed a plate with great ceremony by a very large person in an apron with writing on it: Kincaid. He says something to the man beside him. He puts his head back and laughs.
4. **She laughs.** It is out before she has anything to do with it: the real one, the one with the goose in it, alone, on a porch, at eleven at night. The song has dropped to one guitar and the sound goes across the street like a thing thrown. Her wrist is already at her mouth. She checks the street, north, south.
5. One person. On the opposite porch, at the dark end by the rail, a small figure bent over a cooler with the lid up: a girl, no coat, something green on her head. The desk girl. (Caroline signed her book in October like a mortgage; she knows the height of her.) Caroline steps back out of the porch light without deciding to. Then it strikes her as absurd, to hide from a girl getting ice, and she steps forward again and stands where she was. The girl has not turned. The speakers are loud. Caroline lets a breath go.
6. *The lid stayed up.* For the length of a chorus the girl stood with one hand on the cooler and the scoop did not move. Then it moved, and the lid dropped, and she went in by the front door without looking at the street. Caroline filed it: *The girl did not turn.* She is rarely wrong about what people have noticed.
7. Through the window, half a minute later: the girl with the green on her head walks the length of the table, takes his face in both her hands and kisses him, and thirty men come up out of their chairs. A man in an apron writes on a mirror. **Caroline finds that her hand is on Zeta's porch rail, and that it is holding it. It is a rail. She takes the hand back and puts it in her pocket with the other one.** She thinks, clearly, in a complete sentence: *Good. That is how it should look.* The sentence is correct. She checks it twice. `caroline.jealous` +1.
8. **Reid** (≤ 200 words). Keys, and her scarf, which she did not ask for. He winds it on her himself, badly, and kisses the top of her head. "You're an icicle. Come in for five, G's got the news on, there's a whole thing in Copenhagen—" He hears the word leave his mouth and flinches, a real flinch, a whole October in it (his father's city lost a vote there), and laughs at himself. "The *climate* thing. Different Copenhagen. Same Copenhagen. God." "I know which Copenhagen, Reid." "You always do." He looks across the street at the noise, pleasantly. "What is that, a toga thing?" "I believe it's Roman." "Nerds," says Reid Halloran, with complete goodwill, and holds the door. She goes in. The song across the street is not quite over. She had said one song.
fx (silent): `caroline.jealous` +1; flag `heardGoose` true.
**Needle-drops.** The Temper Trap, "Sweet Disposition," from forty yards, the same play as in `saturnalia`.
**Audit hooks.** **[SEALED]** `heardGoose` appears in no player-facing string. Beat 6 is the entire signal: do not add a turned head, a look through the window afterward, or a second thought of Caroline's. **Caroline is wrong, and the page does not correct her.** She does not cross the street, wave, text, or open the desk. She is never on Lambda Nu property. No interior about "Wes"; he is "Kincaid" in her head here, on purpose. Reid is kind, oblivious and stage 2; the flinch is the joke the bible asked for and nobody on the porch knows why it is funny except him. Nothing sexual; nothing against her will. **#2 shadow** only in "she waits on the porch; she always has" (no gloss). Jimmy is not in this scene.

---

#### `sully_down` — "It Ain't Flu"
**Location:** Lambda Nu: behind the bar; the bunker · **Time:** Sat Dec 12 · 12:02 AM – 1:10 AM · **POV:** wes · **Target:** 600
**Purpose.** The comedy turns over. The Lord of Misrule abdicates by gravity.
**Beats.**
1. Midnight. Colin closes the Macrobius: "The Kalends are twenty days off. Until then: *io.*" Sully, behind the bar, pouring himself a pop with enormous care, says "Io," and his knees go, slowly, like a man sitting down on a chair that was there a second ago. He is not out. He is asleep. He is asleep on his feet and then on the rubber mat, with the horse in his fist.
2. Dani is over the bar before Wes is round it: "Hey. *Hey.* Sullivan. You owe me a rematch." His eyes come half open. "Castellano. I'm resting my eyes." "Rest 'em sitting up."
3. **Tack** does it the way he was taught: on his side, knee up, hand under the cheek, a count of his breathing against the clock radio through the bunker door. No drama; the party beyond the bar does not even know. He looks at Sully's pupils with the flashlight off his key ring and his mouth goes flat.
4. The bunker. The thirteen-inch TV dark; the Sox hat on the alternator. Tack and Wes get him onto the cot on his side. On the milk crate, where Sully must have put it himself some earlier night, the pamphlet: *Sleep and Stress During Finals.* **Tack, to Wes, because Wes is the one who sat in the chair: "This ain't flu, Catcher. I been knowing it ain't flu. One pop. Pinpoints. He's got a knee and a bottle with a pharmacy's name on it, and somebody on your floor he pays on Sundays."** "Juice." "I didn't say a name. I said Sundays." He pulls the Army blanket up. "I'll sit. I got the practice. You take the queen home, she's got ice on her dress."
5. Dani, in the doorway, wreath in her hand now, has heard "Sundays." She says, to Tack, level: "I threw a guy off my floor in September for selling out of a mint tin. Same guy?" Tack: "Ask me after finals." "I'm asking the binder." She puts the wreath on the alternator next to the hat.
fx: `sully.bond` +1; flag `sullyDown`.
**Audit hooks.** Non-instructional (position and watching only; no dosages, no drug named beyond "a bottle with a pharmacy's name on it"; OxyContin is not said on the page in S2). Nobody calls anyone tonight: he is breathing, rousable and watched by a medic's friend; if a draft makes it look like an emergency, Tack calls, and the scene is longer. Juice is not named by Tack. Nothing is resolved; his spring is S3's. Dani is fully herself here; no tell.

---

#### `kincaids_am` — "Guests Sign" (the Kentucky set piece, 1 of 3)
**Location:** Briscoe, the Center Desk and the lot; the walk down Fee Lane to Assembly Hall · **Time:** Sat Dec 12 · 9:20 AM – 11:30 AM · **POV:** wes · **Target:** 1,100
**Purpose.** His family walks into her building. She makes his father sign for him.
**Beats.**
1. The Audi in the fifteen-minute spot. Cold, bright, hard; the week's ice is salt and gray ridges. **Teddy** is out before it stops, in a candy-stripe scarf, carrying a sign under a trash bag. **Nora** gets out the other side in a parka with a camera strap across it and looks at Briscoe the way she looks at everything, as if it had been described to her inaccurately. **Jim,** fleece vest under a topcoat, reading glasses in his hair, with a Tupperware in each hand and a third balanced on those.
2. The desk. Dani has traded for the morning so she can be off by eleven. She does not come round. She stays behind it, in the fleece and the lanyard, and when the surgeon reaches the laminate she turns the binder to face him and holds out the pen. **"Doctor. Guests sign."** Jim Kincaid looks at the binder. He looks at her. The joke that takes strangers a full minute takes him no time at all. "Who's my host?" "Him. Four North. He's good for you." "Is he." He signs: *J. Kincaid, M.D.* She makes him initial the time. Then Nora ("Nora Kincaid. Sixteen. Press."), then Teddy, who prints THEODORE and adds *#1 FAN OF BOOKER* in the comments column, which is not a column. "That's a legal document, bud." "I know. That's why I put it." Dani initials it.
3. **Ellen's Tupperware.** Three, masking-taped, in Ellen's hand: *ISAIAH (protein). FLOOR (do not let Sullivan count these).* And the third: ***DANI — return on the 19th.*** Buckeyes†, her own mother's recipe. Dani reads the tape. She reads it again. "She wants it *back.*" "She wants a reason," says Nora, flat. "That's how she does it. She lends you a dish." Dani puts it under the desk, in the drawer with the peppermints, and locks the drawer. (She locks the drawer. That is all.)
4. Upstairs for ten minutes, because Teddy has to see the room where a man who dresses for Indiana sleeps. He stands at Isaiah's made bed like a pilgrim. The new sign, unwrapped: **BOOKER #00† — DNP = DRESSED. NOW PLAYING: SOON.** Lincoln from next door, formally, to Jim: "Doctor Kincaid. I owe you for a camera at forty dollars a month from January. I am saying it in front of a witness." "Which witness?" "All of them." Nora and Lincoln, two photographers, look at each other's cameras before each other.
5. **The walk** down Fee Lane with the whole north side of campus going the same way in red and white, and a shocking amount of blue in it. **Choice `e2m4_roster`:** Teddy does Kentucky by height. Dani and Teddy walk ahead; she is asking him real questions (who guards the tall one, why a freshman can start) and he is answering like a man who has waited eleven years to be asked. Nora, falling in next to Wes, hands in pockets: "She makes Dad sign things. I've decided I'm fine with her." "You decided that in November." "I'm renewing it."
6. Jim, on Wes's other side, one sentence, eyes on the back of Teddy's head: "Isaiah. Vasovagal?" "Vasovagal." "Good. That's the one you want." A few steps. "How's the grip?" "It's fine, Dad." "Mm." He does not ask about the mail. He does not know there is any; Ellen signed for it yesterday at four and he was in the OR until eight.

**Choice `e2m4_roster` (minor).** Prompt: *Your brother is about to recite a team you are supposed to hate.*
| Option | Tag | Result |
|---|---|---|
| "Do the bench guys." | Feed him | He does the bench guys. Dani: "Kid, you're a menace. Who's got *your* bench?" "Isaiah." "Damn right." |
| "You know you're doing the enemy's roster." | Tease | "You have to know them to *fear* them, Wes." Nora: "He got that off a poster." |
| Let Dani ask. Stay back with Nora. | Hang back | The beat with Nora runs two lines longer; she says "weather" about him, to herself, and doesn't explain |
**Needle-drops.** Owl City, "Fireflies" (2009), sung by Teddy on the stairs with two wrong words in every line.
**Audit hooks.** Dani is **loud and at home.** The locked drawer is the only thing in the scene with a second reading, and it has a first one (she locks that drawer every shift). Jim does not know about the letter here. Kentucky's roster is recited by **names in height order only**; no heights or numbers on the page unless verified (§9). Minors (Nora, Teddy) in nothing but a family morning. Reggie is not here (he drives Saturdays).

---

#### `kentucky` — "Seventeen Thousand" · **TIER-1** (the Kentucky set piece, 2 of 3)
**Location:** Assembly Hall: the seats, the south concourse · **Time:** Sat Dec 12 · 11:40 AM – 2:10 PM · **POV:** wes · **Target:** 2,800
**Purpose.** A full game. A loss by seventeen that is the happiest two hours the family has had in the building, because for one half it was not a loss, and because of who was sitting where. Dani, between his father and his sister, wholly one of them. A man in a topcoat, for one second.
**Seats.** Jim has four together in the east stands from a partner who is skiing†. Isaiah's **player-guest seat** is single and is eight rows up behind the home bench. Five people; the single seat rotates. Teddy takes it for warm-ups (he must see Isaiah come out); **Wes takes it for the first half; Dani sits in his seat, between Jim and Nora, with Teddy on Jim's far side.** At the half they come back together and it rotates again. (This is the engine of the scene: most of what Wes sees of Dani with his family, he sees from eight rows down and across an aisle, turning round.)
**Beats.**
1. The Hall filling: **a sellout, seventeen thousand three hundred and some,** the balconies going straight up on both sides, and a wedge of blue in the south end making noise out of proportion. Kentucky is ranked fourth and has not lost. Indiana is four and four and beat Pittsburgh in New York on Tuesday and the building has decided, on that evidence, to believe. The pep band; the flags.
2. **Warm-ups.** Number double-zero† comes out last in the layup line in the **candy-striped pants,** first time, and does not look at the stands, on purpose, exactly as he has practiced not looking. Teddy, in the player-guest seat, holds the sign over his head with both arms and does not make a sound, because Isaiah told him signs are silent. Reggie Booker is on a bus route in Indianapolis with a radio. The Zetas have a section in the student end; a block of quarter-zips; Reid stands up and points both hands at the layup line, "BOOK-ER," and thirty of them take it up, and Isaiah's ears move.
3. **First half, from the single seat.** The game is real. A freshman guard for Indiana cannot miss (he will finish with thirty-one, the most by an Indiana freshman against this team); Kentucky's freshmen are as advertised; it is tied, then not, then tied. Wes turns round at every whistle. What he sees, in pieces, eight rows up: **Dani teaching Jim the thing she does with ice** (he is holding the cup for her like a retractor); **Dani on her feet at a foul call with a finger pointed at an official and Nora, beside her, raising a camera not at the court but at Dani;** Jim saying something with his eyes on the floor and Dani answering it at length with both hands, and Jim *listening,* the way he listens to a patient who knows something he doesn't. Teddy climbing over all three of them to tell her a statistic. She fits in the row like a thing that was measured for it.
4. **Halftime: forty-two to forty-one, Kentucky.** The building is drunk on it. They rotate; everyone goes to the concourse.
5. **The concourse.** A line for pretzels forty people deep. Jim takes Teddy into it with a twenty ("One each. Mustard is a condiment, not a soup"). Dani and Nora are at a pillar, Nora showing her the back of the camera. Wes hears the end of what Jim asked in the seats, because Nora repeats it: "He asked you the law school thing. He only asks that if he's already decided you're going." Dani: "I told him somewhere I can afford to stay." "What'd he say?" "He said, 'Staying's underrated.' Like a fortune cookie. Is he always like that?" "No," says Nora. "That was a lot, for him."
6. **Teddy, back with a pretzel, to Dani,** mouth full, as a matter of scheduling: **"Are you coming for the oranges?"** "The what?" "Christmas Eve. Everybody gets an orange and you have to say one thing you did that was worth an orange. You could say the dean." A second. "It's family only. But Mom said the nineteenth so I think you count by then." Wes watches her take that. **"I got fish on Christmas Eve, bud. Seven kinds. My nonna'd put a hit out."** "After the fish." "After the fish it's midnight Mass and I'm asleep in a pew." Teddy accepts this as a real conflict. "Okay. I'll say yours for you. I'll say the dean." "…Yeah. You do that. Say it good." She takes a piece of his pretzel without asking, the way a sibling would, and he lets her.
7. **Three sections along,** by the Gate† doors, in the light from the glass: a tall young man in a dark topcoat standing beside an older one with a state senator's haircut, both holding paper cups. The young one is not watching the crowd. **He is watching a surgeon in a fleece vest hand an eleven-year-old a pretzel and tear the paper down for him,** and he watches it one second longer than a stranger would. Then he turns away, and as he turns the cup in his hand tips an inch, the way you'd lift a glass to no one. (On this save: *Then I owe him a drink.* The prose does not quote it. The player has it.) **Wes is not sure.** A topcoat. The height. He never saw a nose. By the time he has decided to be sure there is a blue sweatshirt in the way, and then a door. Jim, arriving with napkins: "Someone you know?" "I don't think so." It is the exact truth. `strickSeen1`. **Tell check:** the left hand; he looks at it; it is around a pretzel. Nothing.
8. **Second half, all five in a row** (Teddy has traded the single seat to a Booker cousin† who turned up; the writers may simply leave it empty). Dani is between Wes and Nora now. For six minutes it is still a game. Then Kentucky scores **eighteen in a row** and the Hall learns what fourth in the country is. At the under-eight timeout the band plays the William Tell and the flags run and seventeen thousand people who are losing by fifteen stand up and clap in time anyway, and Dani, who has never seen it, grabs Wes's sleeve: "What is *this?*" "This is the best timeout in college basketball." "You're down *fifteen.*" "It's not related." She looks at the whole building on its feet. "…I like your thing," she says. "I like this whole thing you got." She is looking at the flags when she says it. (No gloss. He hears a girl liking a timeout.)
9. Garbage time. The bench empties from the end, and number double-zero stays on it, in the stripes, towel on his knee, leaning forward exactly as he has all game. **DNP.** Teddy holds the sign up anyway. With thirty seconds left Isaiah finally looks at the stands, finds a trash-bag-colored sign, and puts two fingers to his chest. **Ninety to seventy-three.**
10. Going up the steps in the crush, Jim's hand comes down on the back of Wes's neck for one step, the way it did when he was nine, and comes off. "Good building," Jim says. "Good seat."

**No choice in this scene.** It is a game. The two Saturday majors are in `after_game`.
**Needle-drops.** The pep band: "Indiana, Our Indiana"; the William Tell Overture (finale), at the under-eight; "Fireflies," Teddy, during a free throw, shushed by Nora.
**Audit hooks.** **Real people on a court only:** two coaches on benches, players by position, class and the public line ("a freshman guard," "thirty-one," "eighteen in a row," "a point down at the half," "ninety to seventy-three," "sold out"). No invented play is attributed to a named real player; no dialogue for any of them. Isaiah's jersey number is †ours; **check S1E06/E09 digests for a number already given and use that.** **Strickland:** one paragraph, wordless, unconfirmed; Wes does not approach, name him aloud, or tell Jim; Jim does not see him at all; the senator is "an older man with a state senator's haircut" and is not identified. No eye contact is established ("he was not looking at Wes" is the safe sentence). **Dani:** every beat with the family is joy. The two with a second reading ("somewhere I can afford to stay"; "I got fish") are true and funny on their face. **Nobody narrates her looking at anything a second too long.** "I like this whole thing you got" is about flags. Teddy's "family only… I think you count by then" is an eleven-year-old doing arithmetic.

---

#### `after_game` — "Green Sticker" (the Kentucky set piece, 3 of 3)
**Location:** the Assembly Hall lot; a booth at Mother Bear's on Third; the Briscoe curb · **Time:** Sat Dec 12 · 2:40 PM – 5:15 PM · **POV:** wes · **Target:** 1,200
**Purpose.** Pizza, a sister's verdict, and the cold war walking into the family by way of a sixteen-year-old who will not do the careful voice.
**Beats.**
1. The booth. Isaiah arrives last, showered, in team sweats, and the table of six stands up for him, which mortifies him, which is the point. Teddy presents the sign; Isaiah signs it, "like a contract." Jim, to Isaiah, one sentence: "Don't lock your knees on that bench." "No sir. They told me." "They told you because I told them to tell you." Dani and Isaiah do four minutes on the officiating. Jim pays before anyone sees the check, as he does; Dani sees, and this time (Family Weekend was October) says, "Thank you, Doctor," plainly, and he says, "Jim," and she says, "I'm working up to it."
2. Nora has the camera on the table. She has shot the whole day. She turns the back of it to Wes: frame after frame is the row, not the court. Dani pointing at an official. Dani and Jim and a cup of ice. Dani with a bite of Teddy's pretzel. "I'm printing these," Nora says. "She's good in black and white. She's got edges."
3. **The lot, by the Audi,** while Jim loads Teddy and Dani is across the row saying something to Isaiah that makes him fold in half laughing. Nora, hands in the parka, looking at Dani and not at Wes: **"Don't mess that up." Choice `e2c9_nora`.** Then, same voice, no gear change: **"You've got mail at home, by the way. Green sticker. Mom signed for it. Return address is Ohio. She hasn't opened it. She's being normal about it, so."** "…Normal how?" "She alphabetized the spices." A second. "I'm not doing the careful voice, and I'm not asking what it is. I'm telling you it's on the hall table, under the board. Under the *nineteen.*" She gets in the car.
4. **Choice `e2c10_letter`.** Jim shuts the trunk. Teddy is belted in, re-reading the sign's autograph. There are ninety seconds in which his father is standing in a parking lot with his keys in his hand and does not know.
   - **`told`:** he says it there, by the bumper, in three sentences (the national, a question about a form, a sealed matter; "It's about April, Dad. It's a form that asks about April"). Jim does not move. The glasses come down out of his hair and he does not put them on. "A fraternity." "A national office." "And it's at the house." "On the hall table." A long breath through the nose. "Does your mother know what's in it?" "She knows the sticker." "Then she knows." He looks at the car, where his youngest is. **"I'm not going to carry this up 37 for you. You'll tell her yourself, on the nineteenth, at the table. I'll have known for a week and I'll say so when you do."** A beat. "Thank you for not letting me drive home ignorant." His hand comes up as if for the grip, and goes instead, briefly, to Wes's shoulder. fx: flag `letterJim:'told'`, `jimKnowsLetter`; `fatherSon` +1.
   - **`held`:** he lets the trunk shut. *The nineteenth. At the table. With her there.* (He means Dani; he is planning it with her in the tenth chair, and the prose lets him plan.) Jim: "How's the—" "It's fine, Dad." "I was going to say the car. How's the blower." "Dying." "I'll look at it on the nineteenth." fx: flag `letterJim:'held'`.
5. Goodbyes at the Briscoe curb. Teddy hugs Dani round the middle without warning; she says "Oof. Okay. Okay, bud," and holds the back of his head for a second. Nora does not hug; she lifts the camera an inch, a salute. Jim: "The nineteenth, Dani." "I got it on my hand, Doctor." She shows him the back of it: *SAT. 19,* gray from a week of soap. "It's wearing off." "I can see that." "I'll go over it." Jim nods. The Audi goes north.
6. On the curb, the two of them, cold. "Your dad asked me where for law school." "I heard." "Nobody ever asked me *where.* They ask *if.*" She bumps her forehead against his arm, once, hard, like knocking on a door. "I got the desk at six. Tomorrow's mine. All day. I traded." "All day?" "Jess goes home at noon to do laundry at her ma's. All. Day. Bring the watch." (That is an ordinary thing she says: tenure.)
7. **Phone block (call), 5:10 PM, DAD (cell), from the car on 37:** Teddy, early, because Sunday is too far: the whole game again in ninety seconds, then: "Dani took my pretzel." "I saw." "It's fine. She can. Dad says don't lock your knees. Okay bye."

**Choice `e2c9_nora` (major, hidden ◆).** Prompt: *She watches you like weather.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "I'm not going to." | Promise | flag `noraMess:'wont'` | "Okay." She believes him, and it shows for a quarter-second, which is long for her |
| "I know." | His way | flag `noraMess:'know'` | "You say that like it's an answer." "It's an answer." "It's a receipt." |
| "Why would I?" | Honest question | flag `noraMess:'why'`; `wes.asks` +1 | She actually turns and looks at him. "I don't know. You wouldn't on purpose." She does not say what a person does not on purpose. She is sixteen, and she watches him like weather |
`log`: "Saturday. Ninety to seventy-three. A green sticker."
◆ She quotes his answer back in E5.
**Needle-drops.** John Mellencamp, "Check It Out" (1987), Jim's car stereo, as the door opens.
**Audit hooks.** Nora is a minor: this is a parking lot and a camera. She knows a sticker and a return address, **nothing about question nine**, and says so by not asking. Nobody opens anything. On `told`, Jim says "April" only as an echo of Wes's word and nothing else about it; **no films, no half-second, no Mahler.** He will not handle it; that is the point of the road. The `held` road is innocent and the prose treats it so. **Dani's "I'll go over it"** is a girl with a pen. "Tomorrow's mine. All day" is a girl who traded a shift. Mother Bear's is real and on Third; say "the pizza place on Third" if a writer is unsure of a detail.

---

#### `burner` — "Columbus Cares"
**Location:** Lambda Nu, the bunker · **Time:** Sat Dec 12 · 9:30 PM · **POV:** wes · **Target:** 600
**Purpose.** The week's last cold-war fact: the man across the street knows he was steered. A weapon stays in its drawer on both sides of Jordan.
**Beats.**
1. Sully is on the cot, sitting up, eating Ellen's buckeyes out of the FLOOR Tupperware and being told how many he has had (Tack is counting them aloud). "I fell asleep at a party. I'm *nineteen.* It's a medical marvel." Nobody answers that. He has the plastic horse on the blanket. Tack sends him up to the couch with the dog.
2. **Brick,** who has been standing in the door with the LG in his fist since before Wes came in. He turns it round. **Phone block (sms), the burner, 6:41 PM, G:** ***"you said they wouldn't care. columbus cares. we'll talk about 2007 in the new year."*** Brick: "So he sent something. So Ohio jumped. So now he knows I was lying to his face for a month." He is not scared, and that is worse; he is clear. "I'm going upstairs. I'm telling Colin. All of it, the hospital, '07, the texts. Tonight. Before *he* does."
3. **Tack,** not getting up: "Sit down." "Tack—" "Colin found out Monday the national's got a file open on one pledge and a clock on the charter. Friday he put a hat on your head and called it religion. You want to hand him a covered-up hospital run the week of finals, so you can sleep?" "So he hears it from *me.*" "He's going to. January. First Monday back. Standing up, with this one standing next to you. That's what was said in November. A man don't move a date 'cause he got a scary text." **Choice `e2m5_january`.**
4. Brick sits on the alternator crate. He reads the text again. "'In the new year.' He's giving *me* till January too." Tack: "Then everybody's got the same deadline. That's almost Christian." The clock radio is on low. Nobody has anything else.
5. Wes, going: Tack, eyes on the dark television. "You see him today? At the game?" "I don't know. Maybe. A coat." "He see your people?" Wes thinks about a pretzel. "…I don't know." "Mm. Find out which, before the nineteenth."
fx (silent): `strickland.grudge` **set 13**; flags `brickBlown`, `burnerSeen`.

**Choice `e2m5_january` (minor).** Prompt: *It is Brick's to tell. That was the deal you made in November.*
| Option | Tag | Result |
|---|---|---|
| "January. I'll be standing there. I said so." | Hold the date | Brick: "Yeah. You said." He puts the phone in the alternator box and shuts the lid on it, like a man putting a gun up |
| "If you need it to be tonight, I'll walk up with you tonight." | His call | Brick looks at him a long time. "…No. Kentucky's right. I just wanted somebody to offer." Tack: "There. He offered. Sit." |
| Say nothing. Look at Tack. | Defer | Tack: "Don't look at me, Catcher. You got a vote." "January." "There it is." |
**Needle-drops.** Drive-By Truckers, "Outfit" (2003), clock radio, low.
**Audit hooks.** The text is quoted exactly as bible §6.2 (it is the only place "Columbus" and "2007" meet in writing). **Nobody says "email."** They infer "he sent something"; nobody knows what, when or from where (`emailSent` stays sealed from every Lambda Nu until Jan 8). 2007 is not narrated; "a covered-up hospital run" is the ceiling. Colin is not told. Tack's question about the game closes `strickSeen1` without confirming it.

---

#### `dani_sun` — "All Day" · **TIER-1** (the Wes/Dani scene; heat 5; the longest and most tender of its kind the show has written; fully dramatized)
**Location:** Briscoe 5, Dani's room; at the very end, the stairwell and the Center Desk · **Time:** Sun Dec 13 · 2:15 PM – 10:55 PM · **POV:** wes · **Target:** 4,300 (**do not cut for length; do not bridge by summary**)
**Purpose.** The romantic scene of the episode. A whole afternoon and evening that she has cleared, the day before finals. She is slower than she has ever let herself be, and her eyes are open. He is loved, thoroughly, by someone paying complete attention, and he reads it as a girl who is glad the term is over and has him for a day. **No line of narration knows more than he does. Nothing is a last anything.** If it is written right, a first reader finishes it warm, and a second reader cannot get through it.
**Register.** Literary-raw: plain, frank, anatomical, unhurried; no euphemism, no purple; humor allowed and present; no consent check-ins (willingness is in bodies and momentum). Both are eighteen and the text has said so all year. The difference from every earlier scene of theirs is **tempo and attention.** Wednesday of last week she climbed him laughing. Today she does not hurry anything, including the jokes.
**Structure (five movements; times are the room's light, not a clock on the page).**
**I. The door (≈450).**
1. A quarter past two. `set`: `wes.temper` ← floor. He knocks the knock (the S1 knock; take its count from the S1E06 digest). She opens it already looking at him. Not the fleece: the thin Merrillville Pirates track shirt, bare legs, hair down and wet from the hall shower, no hoops. The room is clean in a way it has never been: the flash cards are gone, the desk is clear, Jess's bed is stripped for laundry. The window is gray and the radiator is on. On Jess's laptop, left open on the desk, Facebook: **phone block (fb),** *Rhett Strand added 62 photos to the album "IO (MMIX)."* The one of her on the bar in the wreath has **41 likes.** He scrolls them because she tells him to: *Teo, Isaiah, Sully, Lincoln Zhou, Nora Kincaid, Gina Castellano, Hannah Reyes…* "Your ex likes my wreath." "She likes you." "I know she does. It's annoying. I wanted to hate her and she's just a person." She shuts the laptop. That is the last screen in the scene.
2. "You brought the watch." "You said bring it." "I say a lot of stuff." **She takes his left wrist in both hands and undoes the buckle herself,** slowly, looking at the worn hole, and instead of setting the watch on the desk she **puts it on her own wrist.** It hangs like a bracelet; she has to push it halfway up her forearm to make it stay. "There. Now I got tenure." He laughs. She does not, quite. She looks at it on her arm for a second and then at him. "C'mere."
**II. Slow (≈1,100).**
3. Standing, by the door, for a long time. She kisses him as if she had been told there was no clock in the building. When his hands go where they always go she takes them, both, and puts them back on her waist, and holds them there. "Nuh-uh. I'm driving." "You always drive." "I drive *fast.* This is different. Shut up and let me look."
4. **She undresses him like someone taking inventory.** Shirt: over his head, and then she stands with her palms flat on his chest, not moving, eyes going over him the way they went over him in August from the boots up, except that then it was a joke. Today she goes from the top. **The place under his ear,** on the left, that she found in September and has used since as a way of winning arguments: she puts her mouth on it and stays, and he feels her breathe in, through her nose, at his hairline, the way you would smell a coat. **The sunk knuckle:** she turns his right hand over, finds it with her thumb, and kisses it once, eyes open, and for the first time since August she seems about to ask and then, visibly, decides not to, and the decision looks like tenderness. **The buckle,** which is on her own arm: she touches it there.
5. He says, because it is strange to be looked at this long: "What." "Nothing. You got a freckle I didn't know about. It's been there the whole time. I'm mad." "Where?" "I ain't telling. It's mine." (The writers pick where. She does not tell him. It is the fourth thing; nobody says so.)
6. The bed. The shirt comes off her over the wet hair. He has seen her a hundred times and it lands as it always does, like weather coming in, and he says so, badly, and she says, "Yeah, yeah, you're a poet," and it is the last quick thing she says for a while. **His carefulness arrives on schedule** (the hands going light, the breath held, Mr. Load-Bearing). For three months she has teased it off him. **Today she doesn't.** She lets him be careful. She watches him do it, her hand on the side of his face, and says, very low, "I know. I know you are." He takes it for patience. He is grateful, and then, slowly, without being pushed, the carefulness goes on its own, because nobody was fighting it.
**III. The afternoon (≈1,300; the explicit center; dramatized beat by beat, no ellipsis).**
7. Her on top first, as always, and not as always: she takes him in and then does not move. She sits there on him with her knees at his ribs and his watch sliding down her forearm and looks at his face, and he watches the muscle in her jaw. When she moves it is so slow that he can feel each separate inch of it and has to shut his eyes. **"Open 'em." "Dani—" "Open 'em, Carmel. I'm right here."** He opens them. She keeps hers open the whole time, which she never does; she is a girl who screws her eyes shut and laughs. It is nearly unbearable to be looked at like that and he does not look away, and he does not know why it feels like being trusted with something.
8. No hand over his mouth today. When he gets loud she lets him. Kristen's wall stays quiet; from the other side of it, faint, a piano loop and falsetto, a song going round and round. (She clocks it. "She's playing the sad Brooklyn guys again." That is the needle-drop; it runs under the rest.)
9. He turns them over, and she lets him do that too, and under him she is small and strong and entirely present, heel in the back of his thigh, her fingers in his hair, not pulling. She comes the first time quietly, with a kind of surprise, her eyes going wide instead of shut, and says a word that is not his nickname. **"Wes."** It is out and gone. She hears it. He hears it. In four months she has called him that once. **She covers it at once, eyes wet from the coming, grinning:** "Who's *Wes.* Never met him. I got a boyfriend from *Carmel,* he's very tall, he'd kill you." He laughs into her neck. He says, "Say it again," and she says, "No. You get one. It's a Sunday."
10. The rest of it, unhurried and specific: her mouth on him, and her looking up the length of him while she does it, which she has always been too impatient to do; his mouth on her, her hand flat on the top of his head, the watch cold against his ear; the cinderblock; the sheet; a cramp in her calf that makes them both laugh and that he works out with his thumbs while she tells him he should have been a doctor like his dad, and then, quieter, "No. You shouldn't've. You know what you should be." He finishes with his face in the place under *her* ear and her arms locked round his back, and she does not let go afterward, for a long time, longer than is comfortable in a twin bed. He lies there with his full weight on her because every time he shifts to take it off she pulls him back down. "I ain't a porch," she says, into his shoulder. "I can hold you. Lay there."
**IV. The light going (≈900).**
11. Four-thirty and the window is going blue. They are sideways on the bed under the Bears blanket. She has his right hand and is going over it with one finger, knuckle by knuckle, like reading.
12. **Choice `e2m6_fourth`** (he may ask about the fourth finger; on every option, she has finished counting and does not say the number).
13. Talk, the easy kind, the kind that is most of what they are: whether Sully is okay ("No. He ain't. I'm gonna say something to Okafor after finals and he's gonna hate me and I don't care"); Teddy and the oranges ("He said he'd say mine *for* me. Who raised that kid?" "My mom." "…Yeah. That tracks"); his father asking *where*; her first final (**"I got a thing Monday, four o'clock,"** in the same breath as P155 at nine; the prose does not separate them); his blue book for Lowell at two; the man in the snow he has not found. She asks him to tell her the retreat from Moscow, all of it, start to finish, "like you're teaching it," and he does, on his back, with his hands, for ten minutes, and she listens to the entire thing with her chin on his sternum and her eyes on his face, and at the end says, "Yeah. Do that. Whatever else. Do that." He says, "You fell asleep at the Berezina." "I did not. I was *looking* at you. It's different."
14. She gets ice from the cup on the sill, puts a piece in his mouth with her fingers and one in her own. The second time is here, in the near dark, and is the gentlest thing on the page of this show so far: side by side, facing, barely moving, her leg over his hip, her forehead against his, both of them breathing each other's air and neither of them saying anything at all. She cries a little when she comes, two tears, into the pillow, and wipes them with the heel of her hand and says, annoyed, "That's a *thing* that *happens.* Don't make it a federal case," and he says, "I wasn't," and she says, "Good," and holds his face.
15. **Choice `e2c11_three`.** After. Dark now; the hall light under the door; the song through the wall has started over. Her head on his arm. He is happier than he knows what to do with, and it is rising in him as a sentence.
**V. Eleven (≈550).**
16. Ten-thirty. She has the desk at eleven: she traded for all of today and the price was the graveyard. She gets dressed with her back to him and then, dressed, sits on the edge of the bed and **takes the watch off her own arm and puts it back on his.** She does the buckle. She gets the hole right the first time, his hole, the worn one, without looking for it. She holds his wrist a second after it's done, thumb on the crystal. "Still on. Good."
17. The stairs, five flights down, her in front. On the fourth-floor landing she stops and turns round, one step below him, which makes her very small. "Hey. Tomorrow. Four o'clock. The dock." "The dock? It's twenty degrees." "I know what it is. I got something for Saturday I ain't doing in a bed, and I ain't doing it at a desk. Four. After your blue book." "Okay. Four." "Okay." She looks at him. "*That's* your okay?" "That's mine." "Yeah. I know it is."
18. **The desk.** She relieves the evening clerk, clips the lanyard, unlocks the binder with the brass key, squares it. He waits at the laminate, as he has every night he has walked her down, for the pink pad and the pen. **She does not slide it over.** He stands there one second too long. "No package?" "Hm?" She looks at the pad. It is by her left hand, where it always is. "I'm outta pink." "It's right there." "That's the *good* pink. I'm saving it." She leans across the desk, on shift, under the lobby camera, and kisses him, short. "Go to bed, Carmel. You got Napoleon in the morning." "Afternoon." "Whatever. He loses." He goes up. **He thinks: she kissed me on shift. He thinks: finals. He sleeps.**

**Choice `e2m6_fourth` (minor).** Prompt: *She stopped counting one short, eleven days ago.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "Did you ever finish counting? The fourth one." | Ask | flag `fourth2:'asked'`; `wes.asks` +1 | "Yeah." "And?" "And I finished." She folds his fourth finger down into his palm and closes her hand around the fist. "It's a good one. It's still mine." |
| Hold up four fingers. Say nothing. | His way | flag `fourth2:'shown'` | She looks at the fingers. She pushes the fourth one down with her own. "Three. You get three. I'm keeping it." And kisses the knuckle of the one she pushed down |
| Leave it. It's hers. | Leave it | flag `fourth2:'left'` | A while later, unprompted, to the ceiling: "You never asked again. About the fourth." "You said it was yours." "…Yeah." She turns her face into his arm. "It is." |

**Choice `e2c11_three` (major, hidden ◆).** Prompt: *Nobody has said it. Not in this room, not in four months.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "I love you." | Say it | flag `sunday:'said'`; `dani.bond` +1 | She does not move. He feels her stop breathing and start again. Her hand comes up and lies flat over his mouth, gently, **after** he has said it, as if to keep it from getting out of the room. "I know you do." Her voice is not right. She clears it. "I know you do, Carmel. I know *exactly* how much." She takes the hand away and kisses where it was. **She does not say it back in those words.** She says, into his collarbone, "You're the best thing I ever picked up off a dock." He thinks that is her way of saying it. |
| "I'm happy. Right now. I know it while it's happening." | His way | flag `sunday:'his'`; `dani.trust` +1 | "Look at you. A whole feeling. Out loud." She gets up on an elbow to see his face. "Say it's 'cause of me." "It's because of you." "Yeah it is." She lies back down, harder than she needed to, with her ear on his heart. "Me too. For the record. I want that in the record." |
| Don't say it yet. Say it on the nineteenth, in your mother's kitchen, by the dishwasher she opened. | Hold it | flag `sunday:'held'` | He decides. It is a good decision; he is pleased with it: the kitchen, the ten chairs, the dishwasher, her face. He kisses the top of her head instead. "What," she says. "Nothing. Saturday." "What's Saturday?" "You'll see." She is quiet a second. "…Okay, Carmel." She finds his hand under the blanket and holds on to it with both of hers |
`log` (by option): "Sunday. All day. Three words." / "Sunday. All day. You knew it while it was happening." / "Sunday. All day. You're saving something for Saturday."
◆ E3's dock reads `sunday` (one paragraph each way).
fx (silent, end of scene): flags `lastTime` true (bible §5.5; **writers-only name; appears in no string**), `monFour` true.
**Needle-drops.** Grizzly Bear, "Two Weeks" (May 2009), through Kristen's wall, on repeat: named once by Dani as "the sad Brooklyn guys," never titled on the page, no lyric. Nothing else.
**Audit hooks.** **THE RULE:** search the draft for *last, final, never again, would remember, later he, for the rest of, didn't know yet, goodbye, memoriz-*. None may appear in narration. (She memorizes; the prose shows a girl looking.) No interior of Dani's. No sentence explains why her eyes are open, why she doesn't hurry, why the watch, why no pink slip. Wes's reading of each (**finals; a holiday mood; a cleared day; a traded shift**) is given once and is plausible. **She does not mention Caroline, Friday, a porch, ice, a laugh or a coat.** She does not un-invite, hedge the nineteenth, or say "whatever happens." "I got a thing Monday at four" and the landing line are logistics for E3's cold open and must read as being about Saturday. **"Wes."** is said once and covered with a joke; he may not get a second. Nobody says "I love you" unless the player does, and she never says the words. **Heat 5, dramatized:** movements II-IV are on the page beat by beat; no "for an hour they…" carries intimacy (DECISIONS: a summary is a bridge only). No duration phrasing reaching before eighteen (none is needed; they met in August). His carefulness is character; she lets it be, and it fades. Tears are hers twice at most (beat 14; and wet eyes at "Wes."), each with a physical cover; he sees them and accepts the cover. Kristen does not knock. `wes.temper` 2.

---

### TAG

#### `cut_mon` — "MON." (cutaway; the tag) · **TIER-1** · **[SEALED-adjacent]**
**Location:** Briscoe Quad, the Center Desk · **Time:** Sun Dec 13 · 11:10 PM · **POV:** ensemble (**exterior only: the lobby camera's distance; no interior of anyone's**) · **Target:** 400
**Purpose.** The desk at night with nobody at it but her. Every line has an innocent reading. The episode ends on a girl, a phone, a cup of ice and a pen.
**Beats.**
1. The dead lobby. The television is off. The binder is open to tomorrow's page, which she has dated already. The pink pad is by her left hand.
2. She picks up the desk phone, the university's line, and dials eleven digits from memory. It rings in a kitchen two and a half hours north; the page gives only her side. **"Ma. …No, nothing. I'm on the desk. …'Cause it's free from here, that's why. …Is Nonna up? No, don't. Don't wake her."** A while of listening. She has a piece of ice in her cheek. **"Ma. Don't buy the smelt yet. …'Cause it's two weeks, it's *fish,* it don't keep. …I said *yet.* …He's fine. He's upstairs. He's got Napoleon. …No. He didn't do nothing. Why's it gotta be he did something. …I'm tired, Ma. It's finals."** Listening. Her free hand has found the peppermint drawer; she unlocks it, looks in at a Tupperware with a strip of masking tape on it, and locks it again. **"Yeah. Love you. Tell Pop I said don't touch the baccalà till I'm home."** She hangs up with one finger, the way you close a book.
3. She chews the ice until it is gone. The camera can hear it across the lobby.
4. The pen. On the back of her left hand a week of soap has left *SAT. 19* a gray ghost. She does not go over it. Above it, small, in fresh black, she prints: ***MON. 4.*** She looks at the two lines, one under the other. She caps the pen.
5. A boy comes in from the cold with a laundry bag and holds up his card. "Don't show me that. I know you. Go." He goes. She squares the binder. `end`.
**END card (summary):** *Seven days. One word in Old French. Thirty men. Minute fourteen. Seventy-four to sixty-four. One button. Three questions on a pink slip. Four blocks of ice. Half. A red cap. A wreath. One whole song. Ninety to seventy-three. A green sticker. All day. MON.* *Next: "Finals."*
**Audit hooks.** **Exterior only.** No sentence enters her head; no verb of knowing, deciding, meaning. Every line of the call survives a literal reading: fish does not keep; a mother assumes; it is finals. "He didn't do nothing" is the bible's line, kept, and **defused by the two sentences after it;** if a draft drops "Why's it gotta be he did something" or "It's finals," the tag tells, and that is off-canon (DECISIONS). She does **not** say "the twenty-sixth," "I'm not bringing him," "it's over," "I gotta do something," or anybody's name. *MON. 4* is a time on a hand in finals week. *SAT. 19* is not crossed out. The Tupperware is looked at and locked up; nothing is said about it. The END card's "One whole song" and "MON." name nothing. No `log` for this scene.

---

## 5. CARRY-FORWARD TABLE FROM S2E02 (for E3, "Not Yet," Mon Dec 14, 4:05 PM – Wed Dec 16, 12:10 AM)

### 5.1 Flags set in E2

| Flag | Values | Set in | Read next |
|---|---|---|---|
| `line` | `'straight'` / `'shoot'` / `'scripture'` | cold_open | `tilt` (in-episode); E6 (Bryant: what Isaiah says at the scorer's table) |
| `abeyance` | true | colin_room | Season-long. E4 (the Kincaid table), E5 (the envelope), E8 |
| `colinAsk` | `'sealed'` / `'correct'` / `'silent'` | colin_room | E8 (what Colin already knows when Purvis reads three sentences aloud) |
| `colinToldJanuary` | true (every road) | colin_room, chapter_fourteen | E4 (the porch; Gwen is Colin's friend); E8 |
| `chapter` ★ | `'said'` / `'handled'` | chapter_fourteen | `saturnalia` (in-episode); E3 (who in the house knows why he is drinking sitting down, and who assumes it is Ohio); **E8, the porch** (bible S2.32); `season2.lane` |
| `table` | `'chair'` / `'feet'` / `'name'` | tilt | Texture; E6 |
| `draftOffered` | true | wells_nine | E3 (she does not mention it on the stairs); E8 (Owen's yes makes it live) |
| `draft2` | `'owen'` / `'dont'` / `'hers'` | wells_nine | E4 (the Read lot: what "I was offering" has turned into) |
| `button` | true (silent) | wells_nine | **E7, Michigan Avenue** (the scarf). Never referred to by either of them before then |
| `counsel` ◆ | `'first'` / `'mom'` / `'shield'` | dani_wed | **E3, the dock** (on `first`, one sentence: she hands that back too); E5 (who reads the letter, and the gap where she would have been) |
| `ruthIce`, `iceOffer` | true; `'lie'` / `'plain'` / `'wait'` | ice_walk | E4 (the ride: "You offered it right," third time); E7 (the letter: she has a unit now) |
| `oslo` | `'sat'` / `'answered'` / `'left'` | oslo_tanner | E7 ("it's january."); E8 (the landing) |
| `tanner` ★ | `'heard'` / `'used'` / `'cut'` | oslo_tanner | E3 (who is on the lounge couch Tuesday; on `used`, nothing yet); **E8** (the couch / the copied page and `warn` / the pin) |
| `leakKnown` | `'half'` | oslo_tanner | E3 tag is the player's alone; E7 (Cole names Hutch) |
| `isaiahCleared` | true | oslo_tanner | E4 (N.C. Central), E6 (Bryant: two minutes) |
| `brickOwn` | `'him'` / `'both'` / `'quiet'` | saturnalia | E3 (the bottle Brick puts on the bar and walks away from: what he says, or doesn't, doing it); S3 (Monday Jan 11) |
| `saturnalia`, `daniCrowned` | true | saturnalia | E3 ("Must Be Santa" still on the house stereo; the wreath is on the alternator in the bunker where Wes drinks sitting down; Strand's "Plenty of fish" is said by the man who wrote her into the minutes). **Later seasons: the minutes are read aloud** (bible §8) |
| `truth` | `'seminar'` / `'futon'` / `'ohio'` | saturnalia | E3 (on `futon`, the dock is that dock, and she says so); E5 (Jim and the garage, on `seminar`) |
| `heardGoose` **[SEALED]** | true (silent) | cut_song | **E3, the dock** (hers to spend, in her words, or to keep; the E3 room decides; if spent it is the last item she empties from her pockets). No player-facing string, ever |
| `sullyDown` | true | sully_down | E3 (he is not on the porch); E7 (the call, by `sullyWalk:'waited'`: to Wes) |
| `strickSeen1` | true | kentucky | E6 (the lunch tag: how he picked Mahler); E8 (the stepladder is the second) |
| `noraMess` ◆ | `'wont'` / `'know'` / `'why'` | after_game | E3 (her three words, *she was good.*, land on it); **E5** (she quotes it back) |
| `letterJim` | `'told'` / `'held'` | after_game | **E4** (the dinner: on `told`, Jim says "I've known for a week" in the same minute, and Ellen looks at him, not at Wes); E5; `fatherSon` gate for E6 |
| `jimKnowsLetter` | true on `told` | after_game | E4, E5 (Ellen's laundry-room call is unchanged: she is working from what Wes says at dinner on either road) |
| `greenSticker` | true | after_game | E4 (the hall table, under the board) |
| `brickBlown`, `burnerSeen` | true | burner | E3 (Brick's face); S3 |
| `fourth2` | `'asked'` / `'shown'` / `'left'` | dani_sun | E3 dock, one line ("the fourth"), with `count:'asked'` |
| `sunday` ◆ | `'said'` / `'his'` / `'held'` | dani_sun | **E3, the dock** (on `said`: "You said it yesterday. I believed you. That's the part I can't stand," folds into `daniName`; on `his`: "You were happy. I seen it. I'm leaving you happy, that's the point"; on `held`: he never gets to say it in the kitchen, and the thing he was saving is the thing in his mouth when the motion light times out) |
| `lastTime` **[SEALED]** | true (silent) | dani_sun | Bible §5.5. Writers-only. Read by nothing the player sees |
| `monFour` | true | dani_sun | E3 cold open (he runs from Ballantine because she said four, the dock, and he thinks it is about Saturday) |

### 5.2 Stat changes in E2

See §0.1 (the envelope is the table). In one line for E3: `caroline` 10 / 10 / 10-11, `caroline.jealous` 4, `wes.belief` 0, `dani.bond` 10-11, `dani.trust` 10-14, `wes.temper` 2 (3 for three days on `tanner:'cut'`, reset at Sunday), `wes.exposure` 12 or 11, `lambda.standing` 8 or 5, `strickland.grudge` 13, `ruthann.bond` 7, `tack.bond` 10-11, `sully.bond` 11, `fatherSon` 9-10, `wes.want` 3-7.

### 5.3 What each person carries out of the week

| Who | Carries into Mon Dec 14 |
|---|---|
| **Wes** | A word. A red cap in his coat pocket. Half a leak closed and one open with no name (*4. Who is on Wells 4*). A topcoat he is not sure about. A green sticker he has not seen. A correction about a word still being looked for. The best Sunday of his life, a watch on his own hole, done up by her, and four o'clock at a dock, which he thinks is about what to bring to his mother's. He does **not** know: that anything was heard on Friday; that an email exists; that a clipboard exists; that a button was nearly done up on purpose |
| **Dani** | **[SEALED]** A laugh. A coat she could pick out because he taught her to. A surgeon who asked *where.* A Tupperware she is supposed to return on the nineteenth. A boy's weight. His name, said once. *MON. 4* above *SAT. 19.* The letter in her coat, still folded in four. **No page says what she is going to do with any of it** |
| **Caroline** | A draft offered and (by road) declined for the right reason, resented for four minutes, or left with her. A hand that went back to a bag strap. Four words typed and deleted. One whole song, and a sentence she checked twice. "Quiet," not yet invoiced. She does **not** know she was heard |
| **Reid** | Unknowing. A scarf. "Nerds." A flinch at a city |
| **Strickland** | Columbus moved inside three days, so Brick lied. One Saturday of watching an orthopedic surgeon be a father. A cup tipped at nobody |
| **Brick** | Blown, and held to January by two men, one of them in abeyance |
| **Tack** | Sat up with a nineteen-year-old who is not sick with flu. Knows "Sundays" |
| **Colin** | Twelve clean squares on the blotter. A house that knows about January. By road, a lie he did not have to tell, or one he told kindly |
| **Tanner** | By road: a place at the back of a lounge; a pin back on his collar for a reason he can live with for now; or a staircase going down |
| **Sully** | A plastic horse. Eleven buckeyes. The knowledge that Tack counted |
| **Isaiah** | "Vasovagal." Stripes. A signed sign. DNP |
| **Ruth Ann** | A unit ("smaller than a walk on ice"). A minutes card bought with her own money. "That sounds like him," twice, counted |
| **Jim** | By road: a week of knowing, by his son's choice, and the first time in two years he has been asked to *not* handle something; or nothing, and a blower to look at |
| **Nora** | Thirty-six frames of a girl in a row of Kincaids. A sentence she said in a parking lot |
| **Teddy** | A signed sign. A plan to say the dean for her |
| **Owen** | It isn't January |
| **Bernie / Abby Rinehart** | A borrowed highlighter. (The second name means nothing to anybody yet) |

### 5.4 Dated promises live at the end of E2

**Mon Dec 14:** P155 final, 9 AM (hers); Lowell's blue book, 2 PM, Ballantine (his); **4:00 PM, the dock.** · Mon-Fri: finals. · Thu Dec 17, 5 PM: Lowell's box; the man in the snow. · Fri Dec 18: the binder's weekly audit. · **Sat Dec 19: Carmel, ten chairs; a Tupperware to return; on `letterJim:'told'`, "you'll tell her yourself, at the table."** · Dec 25: the note. · **Sat Dec 26: Merrillville; smelt not yet bought.** · Jan 1 (the Kalends): everything said on Dec 11 may be held against a man. · "The new year": G and Brick. · First Monday back: Brick to Colin. · Jan 15: the reply to Columbus (not yet known on the page; the letter is unopened). · Jan 31†: the charter.

### 5.5 Armory

Unchanged: the unsigned report; 2007 (unsent; now a stated threat to Brick in writing); page 41 and the dean's inquiry; Owen (not asked); the note (uncalled; twelve days). **Spent by the other side:** one weapon, content unknown to every Lambda Nu. **New on Wes's side:** Tanner's half (and, on `used`, Tanner). **New on the other side:** the knowledge that Brick steered; a Saturday's look at the Kincaids. **Hers:** a draft, offered.

---

## 6. WORD TARGETS

| Scene | Target | Notes |
|---|---|---|
| cold_open | 800 | |
| colin_room | 1,800 | TIER-1; results ~150 each |
| chapter_fourteen | 2,200 | ★; each road ~1,300 of its own, one on path |
| tilt | 700 | |
| wells_nine | 2,800 | TIER-1; elevator ~450; results ~200 each |
| dani_wed | 1,700 | TIER-1 |
| ice_walk | 1,000 | TIER-1 |
| oslo_tanner | 1,800 | ★; lounge ~550; road results ~300 each, one on path |
| cut_quiet | 700 | |
| saturnalia | 4,300 | TIER-1; three movements (1,300 / 1,500 / 900) plus choices; **do not cut the speech** |
| cut_song | 700 | TIER-1; sealed; Reid ≤ 200 |
| sully_down | 600 | |
| kincaids_am | 1,100 | set piece 1/3 |
| kentucky | 2,800 | TIER-1; set piece 2/3 |
| after_game | 1,200 | set piece 3/3; `letter` roads ~250 / ~100 |
| burner | 600 | |
| dani_sun | 4,300 | TIER-1; heat 5; **do not cut; do not summarize** |
| cut_mon | 400 | TIER-1; tag |
| **On a path** | **≈ 29,500** | band 27-30k |
| **To draft** (all variants) | ≈ 33,500 | |

Romance share on the path (`dani_wed`, `dani_sun`, `cut_mon`, the Dani beats of `saturnalia` and the Kentucky set piece, `wells_nine`, `cut_song`, `cut_quiet`) ≈ 15,000 (51%). House and cold war ≈ 7,200. Floor and family ≈ 7,300.

---

## 7. ERA AND PHONE NOTES (dead week, December 2009)

- **Phones.** As E1. Wes: a slider with a keypad and a text count. Dani: the Razr, rationed (one text Monday; none after Wednesday). Caroline: a BlackBerry; CORRECTIONS DESK is a contact. Colin: a Nokia candybar, "texts like telegrams," lowercase, no punctuation he can avoid. Ruth Ann: a prepaid Tracfone flip that runs out of **minutes** and is refilled with a **card bought at a counter.** Brick: the LG burner. Jim: a hospital BlackBerry (Teddy's call from the car is made on it). Ellen: one finger, all capitals. Isaiah: all caps when happy. **The desk phone** is a university landline; long distance from it is free to the person dialing and logged by nobody she is afraid of.
- **Speakerphone.** Purvis is a voice Colin heard on a landline and wrote down. The player hears him only as Colin's transcript.
- **Facebook, Dec 2009.** Albums uploaded from a computer the next day (Strand's, from Lincoln's card: "IO (MMIX)," 62 photos). Likes exist; a like-count is a plot instrument (41; one Hannah Reyes; no Whitney Blanton; Caroline is not her friend and cannot see it). Events, walls. No Timeline, no Messenger app, no Stories, no "posting from the party."
- **Television.** A game is watched where it airs: a laptop stream in a library is a small miracle and Lincoln treats it as one (ESPN360-era; do not name the service). The Nobel ceremony is a cable replay in a lounge. Zeta has "the news on" Friday night: the climate summit in Copenhagen.
- **Certified mail.** A green sticker and a green return card; someone signs; there is a date. Dani and Nora both know this for different reasons.
- **Money.** A pop is a dollar. A pretzel at Assembly Hall is paid for with a twenty and change comes back. Craft felt for thirty caps is forty dollars and Drew has the receipt.
- **Not yet:** "ghosted," "red flag," "situationship," "gaslight," streaming, Venmo, Uber, a phone camera worth using (Nora shoots film and a DSLR; Lincoln the D90), the word "abeyance" in anyone's mouth before Monday.
- **Language.** Dani: Region grammar, "ma," "pop," "ain't," "nothing" for "anything," "da" sparingly. Ruth Ann: no contractions, a half-second-late joke, units. Tack: "I been knowing," "Catcher," "Kentucky" as Brick's name for him. Colin: "the chair." Caroline: "the desk"; "one" for "I" when frightened (not used this week: she is not frightened, she is warm). Teddy: box scores. Nora: receipts.

---

## 8. NEEDLE-DROPS (title and artist only; no lyric is quoted anywhere)

| Scene | Track | Released | Source in scene |
|---|---|---|---|
| chapter_fourteen | Bruce Springsteen, "Youngstown" | 1995 | Colin's laptop, as the room empties |
| dani_wed | Rihanna, "Russian Roulette" | Oct 2009 | her iPod; turned off halfway |
| cut_quiet | Taylor Swift, "You Belong with Me" | Nov 2008 (single Apr 2009) | hummed by Ruth Ann, three bars |
| saturnalia | Dropkick Murphys, "I'm Shipping Up to Boston" | 2005 | Sully's entrance |
| saturnalia | Bob Dylan, "Must Be Santa" | album Oct 13, 2009 (verified) | the house's hymn |
| saturnalia / cut_song | The Temper Trap, "Sweet Disposition" | 2008 (US 2009) | porch speakers, pointed at the street; heard from both sides of Jordan |
| kincaids_am / kentucky | Owl City, "Fireflies" | July 2009 | Teddy, wrong |
| kentucky | "Indiana, Our Indiana"; Rossini, William Tell Overture (finale) | — | the pep band; the under-eight timeout |
| after_game | John Mellencamp, "Check It Out" | 1987 | Jim's car |
| burner | Drive-By Truckers, "Outfit" | 2003 | clock radio |
| dani_sun | Grizzly Bear, "Two Weeks" | May 2009 | through Kristen's wall, on repeat; never titled on the page |

No drop sits under Colin's room, Wells, the ice, Tanner's door, or the tag. "Sweet Disposition" is the only track heard in two scenes, and that is the point of it. ("Two Weeks" is chosen with open eyes: the title is never printed in the episode. It goes on the END screen's music credits only if the engine shows them; if it does, the room accepts that a replaying player will read it.)

---

## 9. REAL-WORLD CALENDAR (verified this pass; confidence H/M/L)

| Date | Fact | Conf. | Used in |
|---|---|---|---|
| Mon Dec 7 – Sun Dec 13, 2009 | The week before finals at IU Bloomington; finals Dec 14-18; term ends Dec 18. Registrar policy: the week before exams is free of major or final exams (the page found is undated; 2009 dates rest on S1's registrar range and the 2008 pattern) | **M** | whole episode. Say "dead week" in characters' mouths; nobody cites a policy |
| Dec 7-9 | IU's further H1N1 reservation clinics, at Assembly Hall (E1's verification) | H | not staged; one sign on the concourse is permitted |
| Dec 7-18 | COP15, the UN climate summit, Copenhagen | H | `cut_song` (Zeta's television; Reid's flinch) |
| Tue Dec 8 | **Indiana 74, Pittsburgh 64,** Jimmy V Classic, Madison Square Garden; the coach's 200th career win; Indiana 4-4 afterward | **H** (IU and Pitt athletics; wire recap) | `wells_nine` (muted laptop) |
| Tue Dec 8 | Tip time and broadcast of that game | **L** (not found) | **not stated.** 9:00 PM ET tip (Pitt game notes); Lincoln arrives at ten with the second half; elevator 11:04 PM |
| Dec 8-10 | A major winter storm across the upper Midwest (heavy snow in northern Illinois Dec 8-9, strong wind Dec 9-10); Bloomington, Indiana recorded measurable precipitation on Dec 9 (about half an inch, form not given) | **H** regional / **M** local | `dani_wed` ("rain since morning"), `ice_walk` ("the wind turned; everything wet had a skin on it"). **No snowfall, temperature or wind figure on the page.** The refreeze is an inference: keep it to "ice" |
| Thu Dec 10 | Nobel Peace Prize ceremony and lecture, Oslo City Hall; the "just war" passage; commander-in-chief of a nation in two wars | **H** date and content / **L** hour | `oslo_tanner`: a cable replay, early afternoon. Paraphrase; at most a chyron phrase |
| Fri Dec 11 | (invented) †Saturnalia, Phi Lambda Nu, "every December since 1963" | fiction | `saturnalia` |
| Sat Dec 12 | **Kentucky 90, Indiana 73,** Assembly Hall; Kentucky ranked No. 4 and unbeaten (10-0 after); **sold out, 17,316**; **Kentucky 42-41 at the half** (ESPN play-by-play; line score 42+48 / 41+32; corrected from 41-41); an **18-0 Kentucky run** in the second half; an Indiana freshman guard scored a career-high **31** with five threes (first Indiana freshman to score more than 30 against Kentucky); Kentucky's leaders 23 and 19 (with 11 rebounds) | **H** (IU athletics recap and notes; wire recap) | `kentucky` |
| Sat Dec 12 | Tip at **noon Eastern** (IU's preview; one aggregator lists a different time) | **M** | `kincaids_am`, `kentucky`. If corrected later, only clock times in three scene headers move |
| Sat Dec 12 | The William Tell timeout at the under-eight in the second half is a standing Assembly Hall tradition | H tradition / M that day | `kentucky` beat 8 |
| Sat Dec 12 | Kentucky's roster in height order; Isaiah's jersey number; seat locations; gate names | **L / ours** | names only, no heights or numbers; †#00 pending a digest check; no gate named |
| Sun Dec 13 | Nothing real is used | — | `dani_sun`, `cut_mon` |
| Dec 11-13 | Bloomington weather | **unverified** | "cold," "bright," "salt," "twenty degrees" in a character's mouth only as an expectation for Monday |
| — | Mother Bear's (pizza, East Third Street) exists in 2009 | M | `after_game`; "the pizza place on Third" is the fallback |
| — | "The hospital on West Second Street" (Bloomington's hospital was there in 2009) | M | `tilt`; unnamed |

**Host note.** Search summaries only, as in E1. The athletics department's recap pages carried the Pitt and Kentucky facts; the student paper's own game stories exist and were not fetched. Nothing in this episode depends on an unverified fact: every L row is either unnamed, in a character's mouth as his own, or movable without touching story.

---

## 10. PLANTS [SEALED]

**Budget for E2 (bible §6.4): #6, one recurrence. No new plant. This sheet spends exactly that, plus two shadows the bible's own E2 text already contains.**

| Plant | Where | What is on the page | What must not be |
|---|---|---|---|
| **#6** (she never apologizes in words) | `wells_nine` beat 8 | "You don't have to be sorry." "I'm not. I don't do that. I was offering." Flat. Followed by warmth ("It was a good offer") | Nobody remarks on it. No "you've never once said sorry" (that noticing is leads §10.7's later beat and is **not** spent here). No reason given |
| *Shadow* **#13** (Mrs. Carrow) | `cut_quiet` beat 2 | "Mrs. Carrow would like January to be very quiet." Surname only | No first name. No "given everything." No link to a frame, a landing, a year |
| *Shadow* **#2** | `cut_song` beat 1 | "She waits on the porch; she always has." | No stairs, no room, no reason, no reference to September |
| *Not a §10 plant:* **the ignition** | `saturnalia` 12-14; `cut_song` 4-6 | §1.3 | §1.3's rules. Logged here because it is sealed from the player in the same way |
| *Not a §10 plant:* **girlfriend #2's seed** | `wells_nine` beat 11; `cut_quiet` beat 4 | A girl in a yellow scarf holds an elevator door and says "Sorry!" Two days later Bernie names "Abby Rinehart from our group," Greenwood, yellow scarf, color-coded chart, thanked every door | **No POV of hers. No look between her and Wes. No house. No line that makes her anyone's future.** Caroline's "That's rather sweet" is the only reaction and is sincere (DECISIONS: Caroline genuinely likes her, later). The scarf is the only thread, and it is for S3's room, not for the player |

**Stays hidden, as all season:** the sister, her name, her face, her voice; the Library (the word is absent); Sean; the trust; the file; the dead girl; "Bird"; the 773 number; what the fifth of the month is. Nobody calls Caroline anything but "Care," "Whitlock," "Caroline," "darling" or "my roommate."

**Use-log instruction (leads.md §10.7).** After drafting: #6 used ×1 (S2E02 `wells_nine`); #13 shadow ×1 (S2E02 `cut_quiet`); #2 shadow ×1 (S2E02 `cut_song`). Log the girlfriend-#2 seed in the S3 hand-off notes, not in §10.7.

---

## 11. AUDIT CHECKLIST (run on every draft of E2)

**Canon path and standing rule**
- [ ] No line hedges for an un-taken choice in S1 or S2E01. The no went back **through Reid**; Wes **told Dani which coat**; he **waited** with Sully; he said **"I'm sorry"** at Wells; both Saturdays are **firm**.
- [ ] Recap, dossier lines and callbacks match the save exactly; nothing in them is sealed.
- [ ] The S2 caps are respected; every stat lands inside §0.1's envelope; `wes.temper` ≤ 3; nobody is struck; Wes does not raise his voice.

**Dani (the user's notes; the most important block)**
- [ ] **She does not break up. No line presumes it.** Not the tag, not the END card, not a `log`.
- [ ] **No narration knows more than Wes does.** Banned from narration in every Dani scene: *last, final, never again, for the last time, goodbye, would remember, didn't know yet, later he would, memoriz-*.
- [ ] No Dani interior anywhere in E2. `cut_mon` is exterior only.
- [ ] Her tells are things she does (a kiss in front of the house; a locked drawer; "I got fish"; a watch on her own arm; open eyes; "Wes," covered; the buckle done up right the first time; no pink slip) and **none is explained.** Wes has an innocent reading for each and the prose gives it once.
- [ ] She is loud, funny and herself in `dani_wed`, `saturnalia` (through beat 12), `sully_down`, `kincaids_am`, `kentucky`. The Kentucky afternoon is joy.
- [ ] She never mentions Friday's porch, ice, a laugh, a coat or Caroline after `dani_wed`. In `dani_wed` Caroline is "she" / "the study group."
- [ ] Both Saturdays stay on the calendar. Nobody un-invites anybody. "Don't buy the smelt *yet*" is followed by "it's fish, it don't keep."
- [ ] `dani_sun` is ≥ 4,000 words, heat 5, dramatized in five movements; no summary carries intimacy; no consent check-ins; no duration phrasing; "Wes" once; "I love you" only if the player chose it, and never from her in those words.

**The ignition [SEALED]**
- [ ] It is in two scenes that never name each other. `saturnalia` does not show the porch. `cut_song` does not say "heard."
- [ ] Wes does not notice. Caroline does nothing wrong on purpose and believes she was not heard. The page does not correct her.
- [ ] `heardGoose` appears in no player-facing string.

**Wes and Caroline**
- [ ] No kiss, no confession, no touch. **Exactly one charged beat** (the button), in a full elevator; the hand stops; nobody refers to it again, including the 11:57 correction.
- [ ] Everything else between them is warm: three coffees, a brass-fastened packet, "entered as a loss," "I would not have chosen it for you," "still looking."
- [ ] "Kincaid." / "Whitlock." at every threshold. No "Wes." No game. She is never on Lambda Nu property. Wes never texts the desk first.
- [ ] `caroline.tension` and `.bond` do not move.
- [ ] Caroline/Reid ≤ 200 words; a scarf and a kiss on the head; nothing sexual; nothing against her will.

**Cold war**
- [ ] Nobody at Lambda Nu says or knows "email," its text, its sender for certain, or its date. Columbus "will not say what it received."
- [ ] Tanner confesses the envelope and the textbook only; "It isn't me now"; he does not know who. **"Hutch" and "clipboard" are absent.**
- [ ] Strickland: one wordless, unconfirmed sighting; no eye contact established; no scene; no word. The senator is not named.
- [ ] The burner text matches bible §6.2 verbatim. 2007 is not narrated. Colin is not told. The report is unsigned; the note is uncalled.
- [ ] No statement of Indiana juvenile-records law beyond Wes's "the way I was told the law lets me."
- [ ] April 2008 is told to nobody at IU. On `letterJim:'told'`, "April" is the only word, and Jim does not handle it.

**Ensemble**
- [ ] Ruth Ann: one walk, unarranged, audited aloud; she takes the arm, above the elbow, and lets go; the pin and her height are noticed and not filed; nobody says she likes him; he does not offer to buy minutes.
- [ ] Whitney: absent. Hannah: one like. Immy: one line. Jimmy: absent.
- [ ] Sully: non-instructional; no drug named; nothing resolved.
- [ ] Minors (Nora, Teddy) appear only in the family set piece and a phone call.
- [ ] Girlfriend #2: named once, by Bernie; no POV; no contact with Wes; no hint.

**Sealed**
- [ ] #6 ×1, #13 shadow ×1, #2 shadow ×1; no new plant; no "Library," no sister, no Bird, no 773.

**Era and record**
- [ ] Every song predates its scene; titles only; "Two Weeks" is not titled on the page.
- [ ] Real events at verified dates; scores exact (74-64; 42-41 at the half; 90-73; 17,316 as "seventeen thousand three hundred and some"); no tip time for Pitt; noon for Kentucky; real people only on screens and courts, no dialogue, no invented acts.
- [ ] Weather: rain, wind, ice on Wednesday; cold and bright on Saturday; no figures.
- [ ] Phones and Facebook per §7.

**Engine**
- [ ] Ids match §3; flags match §5.1; clamps written in place; `cut_*` scenes carry no choices and no `log`; the opening `set` is silent; `set` values (not increments) for `lambda.standing`, `wes.exposure`, `strickland.grudge`.
- [ ] Voice-tic pass: watched / squared / said-to-an-object, one per scene at most.

---

## 12. RUNWAY TO E3

E3 opens Monday, December 14, in Ballantine, on the last line of a blue book about a retreat. He hands it in and runs, because she said four o'clock, the dock. He is carrying: a watch she did up; a red felt cap; by road, three words he said yesterday, a sentence about being happy, or something he is saving for a kitchen; and no idea. She is carrying everything in §5.3's second row. The E3 room inherits one sealed instrument (`heardGoose`) and one honest boy who told her which coat. Across the street a girl who said one song is in the last week of a term in which she has been seen once. The first thing that is *enacted* between two people on a staircase is thirty-four hours off, and E2 leaves it there.

*End of S2E02 beat sheet. SEALED.*
