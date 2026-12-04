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
| `nine:'no'`, `nineEllen`, `ellen:'all'` | Ellen signed for a green sticker and has not opened it. On Saturday she is forty miles north, being normal |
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
10. **New choices:** `e2c4_counsel` (Dani offers to read whatever Columbus sends), `e2c10_letter` gains a real second road (Jim is told on a concourse and will not carry it home for him), `e2c11_three`. Minors `e2m1`-`e2m6`.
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

**Where.** The Wells elevator, Tue Dec 8, about 10:07 PM, fourth floor to first. Semi-private in the way a crowd is: eleven people facing a door.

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
| 9 | `e2c9_letter` | kentucky | **major** | A green sticker, a concourse, your father |
| 10 | `e2c10_nora` | after_game | **major**, hidden ◆ | "Don't mess that up." |
| m5 | `e2m5_january` | burner | minor | What you tell a man who wants to confess tonight |
| m6 | `e2m6_fourth` | dani_sun | minor | The fourth finger, again |
| 11 | `e2c11_three` | dani_sun | **major**, hidden ◆ | Three words nobody has said yet |
| x | — | wells_nine | no locked option | Nothing is asked of Caroline that needs locking. The first lock of S2 is still E3's "Text Whitlock" |

Eleven majors, two forks, six minors. No timed choices; one-step undo everywhere. *(Numbering: the bible lists eight E2 choices. All eight are here, renumbered in reading order; `e2c4_counsel`, `e2c5_oslo` and `e2c11_three` are added. The bible's "8. the letter" is `e2c9_letter`; its "7. Nora" is `e2c10_nora`.)*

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
4. A cardiology fellow, kind, fast: the common faint. **"Vasovagal."** A pressure drop, not a structure problem; the echo in October was clean; this is the test saying why. Fluids, salt, don't lock your knees, sit down when you feel it. The team physician signs off; "I'd expect that this week." Isaiah repeats the word in the hallway like a pardon. "Vasovagal. Vaso. Vagal. That's a *reason.* A reason ain't a lie." He calls Reggie from the hall phone because his cell is dead. Wes hears one side: "No, Daddy. It's the *regular* kind."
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
