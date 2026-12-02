# S1E08 — "WATCH CHECK" — BEAT SHEET (PLAYER'S PATH)

**SEALED. Writers' room only.** Built on `season1_bible.md` §2, §4, §5, §6, §7 (E8 and its neighbors E7, E9, E10), §8, §9, §10 (10.A-10.F and the new **10.G**); `leads.md` §§1-4 and §10 (10.4, 10.7); `cast_bible.md`; the seven canon digests; `save_after_s1e01-07.md`; `DECISIONS.md` (every showrunner section, newest first, including "Showrunner notes after S1E07" and "S1 FINALE HOOK"). Passages marked **[SEALED]** touch leads §10 and must never surface in player-facing text, recaps, dossiers, hints or `log` strings.

**Read before drafting:** `s1e07_canon_digest.md` in full. If this sheet and a digest disagree about what the player read, the digest wins.

**STANDING RULE (DECISIONS, after E5).** Written for the canon save only. No conditionals for E1-E7 choices the player did not make. Recaps, bios and callbacks assume the save exactly. The only branches are the ones opened by choices inside this episode, and those are written in full.

**The shape, in one line.** Seven days in which every door Wes has kept shut is leaned on at once (a page torn out of a binder, a sentence on a gossip site, a Mahler at the front desk, a mass shooting on a television, a barn that is legal until midnight), a friend takes his grandfather's watch off his wrist before he knows his own hand is going for it, and the two people who can reach him pull opposite ways: one wants him out of the fight and in the room, and the other calls at three in the morning and gives him a word.

**The six rulings this episode is built on (DECISIONS, post-E7).**
1. **Dani does not end it in E8.** The bible's Nov 3 dock breakup, "nice thing before the real thing," "Don't you dare okay me" and the "last time" framing are all **void here**. They migrate to December (S2, finals week). E8's Wes/Dani scene is fully dramatized, in daylight, with her eyes open, and it is not the last time. What E8 does instead: **she sees more, unsaid.** E7 gave her *the hands*. E8 gives her *the hour* (see `desk_hour`).
2. **The Whitney branch is cut.** Whitney and Wes exchange no words in E8. She adds two pieces to a legal pad and acts on neither.
3. **No physical intimacy with anyone but Dani.** Hannah is a friend on the Forest steps with two fingers where a watch should be. Nothing else touches him but Tack's hand on a watch strap.
4. **Ruth Ann's first kiss is not Wes.** It is a boy from home on a back step in LaGrange County, seen through a kitchen window, and she finds it "very informative." Her storyline with Wes is spring. In E8 he offers her the Accord and she declines it kindly: build, not event.
5. **The 3 a.m. call is canon** (not a branch): private, words only, placed by her, from a guest room four hours north. First game since Oct 4 (`otr.played` 5). It does not end when the questions do. He does not initiate it, and the sheet gives him the choice of telling Dani about it the same day.
6. **WES UNDER PRESSURE.** The spine is the fraternity (Monday's risk form, Brick, Sully, the Owen County barn, "Same bench") and the temper (a rumor in print, a Mahler in frame, the first locked menu of the series, tell #6 pre-empted by Tack). **Dani and Caroline are the two anchors and they pull in different directions.** Dani pulls him *out* of it: toward the room, the body, the ordinary, "come back the same guy," a list of things she is not asking. Caroline pulls him *into* it: toward the record, the exact account, the page, the house across the street, and a name for what he is. Neither is wrong. The episode never says which he needs.

**Rules that say more than they literally say (keep doing exactly this).** This episode's are: *"The study group has been re-reserved, with a quorum."* / *"It's legal."* / *"I'm somebody's number."* / *"I'm not going to be the one who says goodnight."* / *"The word is 'safe.' The desk has checked."*

**Wes does nothing wrong with Caroline while he is with Dani.** No menu in this episode offers a flirtation, a hidden meeting, or a lie that protects a feeling. The Tuesday room has a third person in it because Caroline put one there. The call is hers. The only things he can keep from Dani are the call (one option, and it costs) and where the watch is (one option, and it costs).

**Voice note from the E7 edit (DECISIONS).** Trim the episode-wide tics: "watched," "squared," and lines said to an object instead of a person. One of each per scene at most; none in consecutive scenes.

---

## 0. EPISODE HEADER

```js
CC.registerEpisode({
  id: 's1e08', season: 1, number: 8,
  title: 'Watch Check', subtitle: 'Home by 11:59.',
  airDate: '2009-11-02',
  era: { phone: 'iphone3gs', social: 'fb2009' },   // as E7. caroline:'blackberry'; dani, tack, bernie, hannah, sully:'razr'; denny (fork): prose only
  previously: [
    'Page 41 of the Briscoe guest binder. Guests: R. Halloran, C. Mahler. Host: T. HOLLIS. In 2:51. Out 3:04. The original stayed in the binder. The one photocopy is in chapter eight of your accounting book.',
    'You put it in front of a reporter. Caroline Whitlock copied the entry by hand and gave the paper back. "I don\'t hold other people\'s paper. Bring me where it lives."',
    'The Fifth Paper ran what you saw, with your name in it and without hers. "One of us has to have a name on it. It can\'t be mine until January."',
    'A man with a flag pin used your first name in a crosswalk. "Some temper looks great on a résumé. Some looks great on a police report." You laughed. Tack: "He\'ll bill you for it."',
    'Tanner Hollis told Zeta that the Briscoe desk keeps a book. Then he looked you in the eye. "I hope you\'re okay, man." "Don\'t do that."',
    'The lot, a Sunday, a car\'s width. She wanted your source\'s name. "I\'m not being careful with you. I\'m being careful with her." "She\'s lucky." "I didn\'t hear anything." "Good." The room was released. Seven nights without a goodnight.',
    'Dani had two gyros and a tree to stand under. You told her all of it you could. "I got a list of what I\'m not asking. It\'s laminated." And at the door: "You ever fight with me, I want the hands."',
    'Monday chapter. The house\'s note was sold to JRD Holdings LLC, sixty days. Brick pointed at Drew. You stood up: "The person present in that blog is me."',
    'Drew, drying a stockpot: fall of 2007, a Zeta mixer, a wrist pointing the wrong way, a shoebox of phones, and a friendly kid in the door of the phone alcove. "Rule one, nobody calls." "He\'s their social chair now."',
    'Halloween. Rosie the Riveter in her father\'s work shirt. "You were somewhere else." "Yeah. For a second. I came back." "I felt the draft."',
    'A truck backfired on Kirkwood. You gave Tack a job. "You ran my play on me." And then: "That\'s what yours looks like. From out here. \'Cept yours walks toward."',
    'One-forty, the second time. Hannah Reyes called 911 and then called you. "Hold her head. This angle. Don\'t move." "Stay boring." She got a ticket for it. You gave half a statement and no answer to the question.',
    'Caroline Whitlock stood in a door on Dunn Street and looked at your hands. On the stairs Hannah told her: "He goes quiet when it matters. Don\'t take it personally. Take it seriously."',
    '4:51 AM. "Correction: this desk described Mr. Kincaid as \'careful.\' It was the wrong word. The right one is being checked." Then: "The desk is open."',
    'While you slept against your own door, Jordan Ave Confidential ran a tip for five hours. Which front-desk girl is dating Carmel for the money. Which Carmel boy put a kid in the hospital. Six hundred and twenty reads.'
  ],
  castIntro: ['levi', 'nonny'],
  // levi:   "Levi Yoder. Ruth Ann's father. Builds pallets. Takes a full minute to say thank you."
  // nonny:  "Eleanor Whitlock. Caroline's grandmother. Calls from a landline. Asks the second question."
  // Fork-only dossiers, unlocked by `set` in the scene, not by castIntro:
  // denny (sat_denny):    "Denny Kincaid. Your father's brother. A marina on Lake Monroe, twenty minutes away. You have always known exactly where he is."
  // hartsock (sat_hartsock): "Dr. Paul Hartsock. Fishers. You still have his card."
  start: 'cold_open',
  scenes: { /* §4 */ }
})
```

`cold_open` begins with a silent `set`: `wes.temper` = `wes.temperFloor` (1); `caroline.bond/tension/trust` held at 10 (**S1 cap stays 10**, DECISIONS: METER REVIEW; nothing in this episode awards above it, and three options can take trust down); `dani.bond/trust` 10 (cap); `nora.trust` 10 (cap); `wes.exposure` 9 (**capped at 9 through E8**, 10.F #110); `wes.want` 10 (above range; awards stopped, deductions live); `hannah.bond`, `tack.bond` cap 10; flags `pageGone`, `barn`, `sat`, `brick`, `watchHeld`, `calledAtThree`, `daniKnowsHour` unset. `otr.played` 4 → 5 in `call_three`.

**Room ruling carried into this sheet (closes E7 digest bug #1).** One photocopy of page 41 exists: the one Dani made on Oct 12, which has been in Wes's accounting book since Oct 19. `daniHasCopy` means "Dani made the copy," not "Dani holds a second one." After the cold open the complete inventory of page 41 is: Wes's photocopy; the entry in Caroline's handwriting in her notebook; three paper collars left on the binder's rings.

---

## 1. HOW THIS SAVE BENDS THE BIBLE'S E8

| Save fact | What it changes here |
|---|---|
| `page.road:'PRESS'`, `pressGaveBack`, `wesHasCopy`, `toldCarolineNames` | The original is gone and "where it lives" is now nowhere. Caroline holds two names in her own hand and no document. The only paper is in a freshman's accounting book, made by a clerk with a written warning. Tuesday's scene is how he tells her, and the choice is whether he asks Dani first |
| `gyro:'told'`, `daniKnowsZetaKnows`, `daniWrittenUp`, "I can't move it. I move it, I'm the girl who took a page out" | **The cold open is Dani's, not his.** She spent the weekend deciding to be that girl after all, came down at 7:00 in her interview blouse to pull the page and walk it to Okafor herself, and it was already gone. She knows to the hour why |
| `where:'deal'`, `else:'owned'`, `fight:'her'`, `dani.trust` 10 | He has never lied to her. So the pressure on Dani in E8 is not a lie; it is arithmetic. Each true thing he tells her is one more thing she can count. The sheet gives him two places to stop telling her the truth and makes both cost |
| `jacRumor`, `naveenKnowsSender`, `wes.exposure` 9; Dani knows "Mahler is a door" (`daniMahler:'door'`), CARMEL LACROSSE (`daniKnowsPrint`) | Monday: the floor has read it. "For the money" lands on the scholarship girl; "put a kid in the hospital" lands on the list she laminated. She does not ask. Nora texts. Isaiah asks, kindly, once |
| `strick:'laughed'`, `strickland.grudge` 8, "He'll bill you for it" | Strickland is not on the page until the tag. **The bill is the barn.** He wants to know what the temper costs to produce, and he has a man in Lambda Nu to price it for him |
| `drew:'defended'`, `drewTold2007`, `knowsRuleOne`, `houseKnowsSource`, `brick.interest` 5 | Wes already has the Zeta half of 2007 (the alcove, the wrist "was set"). E8 gives him the other half of the same night: who drove the kid with the wrist, and who was already on the ER bench. Brick knows the pledge who cleared Drew is the paper's source, and has been told to find out what moves him |
| `sweatshirt:'iupd'`, `cole.thaw` −3, `e3cole:'nod'` | **Cole comes to Wes** (the bible's gate is met exactly), angry, as a guest at Dani's desk, and signs his real name in the same binder. The first thing he says on the landing is about a sweatshirt and a police officer's one question |
| `backfire:'job'`, `tack.bond` 9, `tackKnowsThing`, Colin's ruling "Kincaid: Tackett" | Tack is in the barn because he is somebody's number. He takes the watch with: "You ran my play on me once." |
| `sullyBottle`, `sully.bond` 4, `e6thursday:'covered'` ("Second time's a habit, Kincaid. I collect habits") | Sully ran out on Tuesday. Brick thinks it is the flu, then is told it doesn't matter what it is. A third cover is on the menu and Brick has a line waiting for it |
| `teoPledged`, `teo.bond` 6; `lincoln:'asked'` (no bid) | Teo is in the barn and gets Sully up. Lincoln is not a pledge; he is the third chair at the study table and the floor's wire service |
| `isaiah.heart:'asked'`, `jimKnowsHeart`, treadmill **Thu Nov 5** | The same afternoon as Fort Hood. Wes drives. The result is "most likely benign" and one more test in December; still no diagnosis. Sunday: Teddy takes Reggie's legend apart on speakerphone |
| `hannah.bond` 10, `dunn:'exact'`, `stmtDunn:'half'`; she was cited, he was not | Monday opens on her status and its forty-one comments. Saturday she finds a bare wrist where she takes his pulse, and she is the one person in Bloomington who knows what that means |
| `nora.trust` 10, `noraHasNumber`, the "careful voice" ban | Nora's text is not three words. At this trust she writes what she is afraid of |
| `kincaidInvests`, `graham:'vouch'`, `grahamKnowsJim` | Jim's money is with Graham Whitlock. The audience watches Caroline's card decline at a Kroger on the same weekend Wes learns what handling costs. Nobody in either family has connected it |
| `ruthAnnWalk`, `askedRuthAnn`, `ruthann.bond` 4; `whitney.interest` 5, `whitneyPhoto1984` | Ruth Ann: tells Caroline about Samuel and hears, through a farmhouse wall, what Caroline had to give and to whom. Whitney: the fifth of the month, twice |
| `caroline.ledger` 2, `deskOpen`, `publicOptionRight`, `rule4:'gap'` | She owes him a word and a correction. He is owed "I heard a negotiation." Both are paid this episode, in her order |

**Changes to the bible's outline (logged in 10.G).**
- Span: **Mon Nov 2, 7:04 AM to Sun Nov 8, 11:52 PM.**
- **No breakup, no "last time," no dock goodbye.** The dock scene stays and becomes the JAC fallout ("for the money").
- Wes/Dani moves from Monday night to **Friday afternoon, in daylight, three hours before the truck leaves for Owen County**: "Come back the same guy." The watch she says has tenure is off his wrist nine hours later.
- **Whitney branch struck. Hannah is non-physical. The 3 a.m. call is canon.** Ruth Ann's kiss is Mervin Bontrager†, not Wes.
- The Tuesday study group resumes **with a third chair** (Lincoln), by her rule. The page's disappearance is told to her as an accounting problem.
- **Cole is a major, not a fork.** He comes to the Briscoe desk, Dani signs him in, and they talk on the third-floor landing. Whatever Wes chooses, Cole's name is in the binder again and Strickland has the pledges writing diaries.
- **Isaiah's treadmill test and Fort Hood share Thu Nov 5**, as does Caroline's hour (plant #11 recurs, seen by Whitney).
- **The barn runs 6:30 to 11:59 PM** because Colin ruled nothing happens between midnight and six. Brick is proud of the loophole. Phones go in a feed bucket; Tack's stays in his pocket.
- **Tack takes the watch on every road** (tentpole). The player's barn choice sets *when*, and whether Brick sees the smile. For the first time the menu collapses (§5.3) and Tack's hand arrives before the "—" resolves. Tack keeps the watch until Sunday breakfast.
- **★1 is Saturday** (the bible's inline variant is promoted): Lake Monroe and Denny / the card in his wallet / the stadium steps alone. **★2 is Brick** on Sunday: told / buried / used. The barn itself is a major with inline roads.
- How Wes gets to Brick: the truck (Brick walked out to the Ram twice and came back a different man the second time; Tack has the minute), plus Cole's "the bench" on the `listened` road or Drew's "fact with a date on it" on the others.
- LaGrange is two Caroline cutaways and a Ruth Ann cutaway around the call. Plant #15 (Nonny) is laid on the drive home. The Kroger and the Secretary of State search are Sunday.
- The relationship-status change is **not** in this episode. Nora's text is longer than three words.
- The tag keeps its two lines and its sticky note.

---

## 2. BRANCH MAP

```
ACT ONE    cold_open ─ post_mon ─ dock_mon ─ chapter_nine ─ lights_mon ─ cut_fafsa ─ wells_four
ACT TWO    desk_mahler ─ landing_cole ─ cut_bernie ─ treadmill ─ fort_hood ─ cut_hour5
ACT THREE  dani_day ─ truck_out ─ barn ─ truck_back
              ★1 (e8c6_saturday, chosen at the end of truck_back)
ACT FOUR         ┌─ sat_denny    (Lake Monroe; a pontoon; whose watch it was first)   ─┐
                 ├─ sat_hartsock (a voicemail box in Fishers; a call back from a garage) ─┼─ cut_lagrange ─ forest_steps
                 └─ sat_steps    (Memorial Stadium at dawn, alone)                     ─┘
           ─ dani_quiet ─ cut_sink ─ cut_vote ─ call_three ─ cut_wall ─ watch_back ─ kilroys
              ★2 (e8c8_brick)
                 ┌─ brick_told   (Colin's room; two secrets come out together)        ─┐
                 ├─ brick_buried (a dish towel; the first lie to Drew)                 ─┼─ cut_nonny ─ desk_hour ─ teddy_sun
                 └─ brick_used   (a dictated text message)                             ─┘
           ─ cut_jrd ─ tag_bench ─ END
```

**Who else each fork moves (bible §6.1).**
- **★1 Saturday:** *Denny* (meets his nephew as a man for the first time, or goes on not being visited); *Hartsock* (is told, by a voicemail, that the thing he was hired to prevent nearly happened in a barn, or is not); *Hannah* (reads a different pulse at 5:30); *Tack* (on `denny`, Wes arrives at Sunday breakfast already knowing what Tack is about to tell him); *Dani* (how much of him there is to hold on Saturday night); and E9's tier arithmetic (`denny` −2).
- **★2 Brick:** *Brick* (confesses to his president, is let go quietly, or is turned); *Colin* (on `told` he gives up the January deadline in return and the house finally knows what it is fighting); *Drew* (is handed his fact, or is lied to by the pledge who stood up for him "for the record"); *Tack* (on `told` he inherits the pledge class); *Strickland* (what he hears on the phone at 11:50 is true, false, or a resignation); *Cole* (on every road his name goes on a door; the road sets how sure Strickland is).

---

## 3. CHOICE INDEX

| # | id | Scene | Kind | Gist |
|---|---|---|---|---|
| m1 | `e8m1_okafor` | cold_open | minor | Whether she walks into Okafor's office alone |
| m2 | `e8m2_nora` | post_mon | minor (phone) | "is it new." |
| 1 | `e8c1_post` | dock_mon | **major** | What you give Dani about a sentence she hasn't asked about |
| m3 | `e8m3_watchcheck` | chapter_nine | minor | A drill call that has become a joke about you |
| m4 | `e8m4_isaiah` | lights_mon | minor | "That's yours. You keep it. But I'm asking." |
| 2 | `e8c2_ledger` | wells_four | **major**, hidden ◆ | A record has been removed from the books. What is the entry? |
| m5 | `e8m5_false` | wells_four | minor | "If any of it is false, this desk will say so in print tonight." |
| 3 | `e8c3_cole` | landing_cole | **major** | A Mahler on the third-floor landing |
| 4 | `e8c4_tack` | fort_hood | **major** | A man walks out without his cap |
| m6 | `e8m6_eyes` | dani_day | minor | Daylight, and she won't let you look away |
| 5 | `e8c5_barn` | barn | **major** | Sully in the hay, and a whistle |
| x | `e8x_quiet` | barn | **locked menu (not a choice)** | The first "—" of the series, pre-empted |
| m7 | `e8m7_sully` | truck_back | minor | "It ain't the swine, Carmel." |
| 6 | `e8c6_saturday` | truck_back | **major ★ FORK 1** | A day with no watch on it |
| m8 | `e8m8_wrist` | dani_quiet | minor, hidden ◆ | She has seen the wrist |
| 7 | `e8c7_inside` | call_three | **major** | "What is it like. From inside." |
| m9 | `e8m9_question` | call_three | minor | Your one question |
| 8 | `e8c8_brick` | kilroys | **major ★ FORK 2** | "They own us too, Kincaid. Same bench." |
| 9 | `e8c9_hour` | desk_hour | **major**, hidden ◆ | Whether Dani hears about the call from you |
| m10 | `e8m10_thanksgiving` | teddy_sun | minor | A legend, a box score, a roommate who heard |

Nine majors, two forks, ten minors, one display-only locked menu. No timed choices; one-step undo everywhere (the locked menu is not a choice, so undo returns to `e8c5_barn`). **The watch comes off Wes's wrist once in this episode, in another man's hand.** It is the first time it has been off at IU. He does not take it off himself; tell #6 has still never completed on the page. No one is touched by Wes in anger. `wes.temper` starts at 1; reaches 3-4 on the landing; is scripted to 7 in the barn (the first time the player sees calm options lock); returns to floor after Tack.

---

## 4. SCENE-BY-SCENE

### ACT ONE — WHERE IT LIVES (Mon Nov 2 – Tue Nov 3)

#### `cold_open` — "Forty, Forty-Two" · **TIER-1** (Dani)
**Location:** Briscoe north stairs, then the Center Desk · **Time:** Mon Nov 2 · 7:04 AM · **POV:** wes · **Target:** 1,000
**Purpose.** Wes in motion (the bible's stairs). The season's one paper witness is gone, and the person who finds that out is the girl who had finally decided what to do with it.
**Beats.**
1. 6:58, Dani: *desk. now. dont run.* He takes the north stairs two at a time because she told him not to run. He goes past the third-floor landing without looking at the clean square of linoleum, and knows he didn't look.
2. The lobby at seven: floor wax, Miss Arlene's cart, Trevor's sign (ELEVATER FIXED, still up). Dani behind the desk in **the interview blouse**, the one from Family Weekend, hair pinned. The binder open flat. Left page: 40. Right page: 42. On each of the three rings, a small torn collar of paper.
3. Verbatim: **"The original's gone. Somebody tore it out. Somebody who knew which page."** Then the thing she is angrier about: "I came down here to take it out myself. I got *dressed* for it. I was gonna walk it up to Okafor at nine and say here, I'm the girl with the write-up, this is a page, you do something. I had a whole speech. I had a *close.*" She was going to be the girl who took a page out. Somebody beat her to it by a day.
4. Her arithmetic, fast: it was there at six on Friday ("I look every shift now"). Saturday night and Sunday till noon were Trevor. "Halloween. He'd have signed in a guy dressed as a door." A pledge told Zeta there was a book on the 24th. "They waited a week. They waited for Trevor and a holiday. That's not a kid panicking, Carmel. That's somebody with a calendar."
5. She does the job: tweezes the three collars off the rings into a desk envelope, dates it, initials it, makes him initial it. "Chain of custody. Shut up. It's a real thing." What exists now: the paper in his accounting book. "That one. That's the only one on God's earth, for real this time."
6. Tanner Hollis crosses the lobby with a laundry basket, sees two people and an open binder, and takes the long way around the couches. Neither of them says his name. Dani watches him go the way she watches a resident who has not yet reported a lost key.
7. What she will do at nine: report a missing page. Not the copy. "I report the copy, that's write-up number two and I'm folding towels at the SRSC by Thanksgiving. So I got a hole I can talk about and a paper I can't. That's spoliation with extra steps." **Choice `e8m1_okafor`.**

**Choice `e8m1_okafor` (minor).** Prompt: *Nine o'clock. A supervisor with a file that has one page in it.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "What do you need me to do?" | Ask | `wes.asks` +1, flag `okafor:'asked'` | "Keep that book shut and keep it on you. Don't put it down in a lounge. Don't lend nobody your accounting." A beat. "And be at the dock at five-thirty. I'm gonna need to yell and I don't want to do it at Kristen." |
| "I'll come with you." | Together | flag `okafor:'offered'` | "No. You walk in there, it's the girl with the write-up and her boyfriend. Stand in the hall if you want to stand someplace." He stands in the hall. She comes out at 9:22 and says only: "Dock. Five-thirty." |
| "You could give her the copy. Say I made it." | Take it | `dani.trust` −1, flag `okafor:'copy'` | "On their Xerox? With my code?" She isn't angry; she is tired. "Don't jump on a grenade that ain't even out of my pocket, Carmel. It's rude." |
`log`: "Monday, 7:04 AM. Page forty. Page forty-two."
**Audit hooks.** Page 41's text is not re-quoted; the absence is the image. Nobody says who tore it; **Tanner is seen and not accused.** No Zeta name spoken. The collars are real evidence and stay in Dani's envelope (E10: "every copy"). No breakup shadow: she is furious, funny and on his side.

---

#### `post_mon` — "Six Hundred and Twenty" · **TIER-1** (Wes and Caroline, 1 of 3: the brush)
**Location:** Briscoe dining, then the Kelley lecture hall · **Time:** Mon Nov 2 · 8:40 AM to 10:10 AM · **POV:** wes · **Target:** 900
**Purpose.** He reads the sentence. The campus has had it for a day. The pressure arrives as three screens and one voice that says nothing.
**Beats.**
1. Breakfast. Naveen eats facing the wall, which Naveen has never done. Lincoln turns his laptop around with two fingers: "Brother. There is another newspaper. This one is not a newspaper." The tip, verbatim (E7 tag). The counter says 1,140. Wes reads it once. Tell 1 only: the fork stops. Lincoln: "In my country, we would now say nothing and bring you soup. I do not have soup." Juice, from the end of the table, not looking up: "Was it bad? The kid." Nobody answers him, and he does not ask again.
2. `phone` sms, the pledge-class thread: Dell Fairbanks, *WATCH CHECK lol* and the link. Gabe Ostrowski: *is a hyperlink a speech act.* Teo: *Delete it. Both of you.* Dell: *wait what does it mean.*
3. `phone` fb: **Hannah Reyes**, Sunday 3:12 PM: *made a call last night. would make it again.* Forty-one comments. Brody: *cool. kev's off the team.* A girl from Forest: *narc.* Another: *she was BREATHING.* **Linda Reyes:** *That's my girl. Call your mother.* **Maggie Kincaid:** *Good.* **Ruth Ann Yoder:** *Thank you.* (her first comment on anything). A woman named Lindner: *She's home. Thank you.* **Marcus Hale has not commented.** Wes likes it. That is all a witness can do.
4. `phone` sms, NORA, 10:02 AM (Carmel High, between periods): *is this you.* / *i know it's you. i mean is it NEW.* / *tell me it's the old thing and not a new thing. not the careful voice.* **Choice `e8m2_nora`.**
5. The lecture hall, 9:20 (place before or after the texts as the draft needs). The second Monday of being read. A row turns and turns back. Caroline four rows down on the aisle: newspapers, pencil, the back of her head. She does not turn for the whole fifty minutes, which is the rule, and he has never been so glad of a rule. Whitney, two seats from her, legal pad up.
6. The aisle, jammed. The building voice, bright, for the building: **"Kincaid." "Whitlock." "There's a quiz Thursday. Through nine."** That is the entire exchange. He hears her not say anything else. It takes about as long to not say as it would have taken to say.

**Choice `e8m2_nora` (minor, phone).**
| Option | Tag | fx | Result |
|---|---|---|---|
| "old thing. nothing new happened. i'm ok. are you?" | Truth, and ask | `wes.asks` +1, flag `nora8:'asked'` | *ok.* / *(that's MY ok. not yours.)* / *i'm fine. real one.* / *who's the front desk girl. is that hot dog girl* / *tell her i said it's not for the money, you don't have any* |
| "old. not new." | Truth, short | flag `nora8:'short'` | *ok.* / *you could have used more words. i'd have read them* |
| Call her | Call | flag `nora8:'called'` | It rings out. Then: *DON'T CALL ME i'm in spanish* / *señora took my phone for one minute. she read "is this you" out loud. everyone thinks i have a stalker* / *old or new* → he types "old." → *ok* |
`log`: "Monday. You read it. Your sister asked if it was new."
**Audit hooks.** The tip is verbatim and no bigger than the rumor. **Nobody says Mahler, a year, or a place.** Nora's texts never name what "the old thing" is. Caroline's public line contains nothing private and no joke this week; the absence of the joke is the beat. Whitney and Wes exchange no words. Wes does not learn who sent the tip.

---

#### `dock_mon` — "For the Money" · **TIER-1** (Dani)
**Location:** the Briscoe loading dock · **Time:** Mon Nov 2 · 5:30 PM · **POV:** wes · **Target:** 1,100
**Purpose.** The bible's dock, repurposed. Nobody ends anything here. A scholarship girl reads that she is dating a boy for his money, and then does not ask him about the other half of the sentence. First anchor, first pull: *away from it.*
**Beats.**
1. Dusk at 5:30 now that the clocks have changed. Dani on the dock lip in the Bears fleece, a cup of ice, the interview blouse still on under it. An idling car in the fire lane with its radio up (needle-drop).
2. Okafor, reported like weather: the binder now lives in the locked back office and comes out for signatures; there is an "incident note" with *D. Castellano, reporting* on it; Trevor was interviewed. "He said, and I'm quoting the man, 'Nobody came in. I mean people came in. It was Halloween.'"
3. Then the post. Kristen forwarded it at eleven with three question marks. Start funny: "For the *money.* I bought the gyros. I bought *both* gyros." "They said 'front-desk girl.' There's four of us. Trevor's gonna think it's about him." Then not funny, in the weather-report voice she uses for her father: "Six hundred people. I got a Pell Grant and a work-study and a twenty-dollar phone, and some jagoff types I'm shopping." And the part she can't get around: "It ain't even that it's a lie. It's that you *got* it. Your dad fixed my futon with a washer out of his pocket. I can't stand up and say that boy's broke."
4. She says nothing about the second sentence. She looks at his right hand, once, the way she looked at it in September before she kissed it, and looks away at the car. **Choice `e8c1_post`.**
5. After, on every option, the job: "It says ask a Zeta pledge. So it's the church kid, or it's your door." She gets there in one move. "I got a missing page and a website on the same weekend. In mock trial that's a pattern. At a desk job that's Monday."
6. What she wants, said plainly, and it is the first statement of her pull: **"I want you to stay on this side of that street. I ain't asking you to drop it. I'm saying they went in my book, Carmel. They'll go in you. I'd like you boring. Hannah had it right. Stay boring."**
7. She does not mention that she has an appointment on Tuesday at 2:15.

**Choice `e8c1_post` (major).** Prompt: *She hasn't asked. It's on the list.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "Some of the second part is true. I can't tell you which part. It's not because of you. It isn't mine." | True, his half | flag `post:'door'`; `dani.trust` held at cap | "I know there's a door. I been leaning on it since October. I ain't gonna knock 'cause a website did." Then, the one she allows herself: "Is it gonna come here? That's the only one I'm asking." "I don't know." "Okay. That's real. I hate it." She takes the ice out of her mouth for the second time in the series |
| "It's a gossip site. Your half's a lie, and that's the half that matters." | Deflect | `dani.trust` −2, flag `post:'deflect'` | "I didn't ask which half." She looks at him pleasantly. "You just did it. You got polite. I seen it from a tree, I know what it looks like up close now." She lets it go. She counts it |
| Say nothing. Put the hand with the knuckle palm up on the concrete between you. | The hand | flag `post:'hand'`; `dani.bond` held at cap | She looks at it. "That ain't an answer." "No." "It's a hand, though." She puts hers in it. "I asked for these. I'll take 'em how they come." |
`log`: "Monday, the dock. For the money. She didn't ask about the rest."
**Needle-drops.** Lady Antebellum, "Need You Now," from the idling car (the song from E5's Thursday, at half past five this time). It drives off mid-chorus.
**Audit hooks.** **No breakup language anywhere in the scene**; do not echo the bible's dock lines. Wes confirms no fact on any option (canon: no one at IU learns the truth in S1); "some of it is true" is the ceiling. Dani never says "hospital." She does not know who sent the tip and Wes does not either. FAFSA is not mentioned. She is warm at the end: she steals his cup.

---

#### `chapter_nine` — "Question Nine"
**Location:** Lambda Nu basement chapter room · **Time:** Mon Nov 2 · 9:00 PM · **POV:** wes · **Target:** 900
**Purpose.** The fraternity's three pressures in one room: a form with a question on it, a drill call that has become a joke about him, and Friday.
**Beats.**
1. Colin's record before the gavel: Wilco, "Jesus, Etc." Drew distributes the national's **Member Risk Acknowledgment†**, two pages, due **Monday the ninth**. "Read it. Don't have a friend read it for you." He does not look at Wes when he says it, which is how Wes knows he is being looked after.
2. Wes reads question nine for the first time: ***9. Have you ever been arrested, charged, adjudicated, or placed under court supervision for any offense other than a minor traffic violation, as an adult or as a juvenile? If yes, attach a statement.*** One sentence with the word *juvenile* in it. He folds the form into chapter eight of the accounting book, against the photocopy. The book is becoming the most dangerous object on the fourth floor.
3. "Watch check." Dell Fairbanks, who has never been yelled at and loves everyone, says it to Wes as a hello, meaning the website, not knowing what he means. A junior on the back radiator laughs. **Choice `e8m3_watchcheck`.**
4. Colin, from the chair: "The chair does not read anonymous publications. The chair has, however, been read to." A look at Rhett. "The house has no business before it that concerns a pledge's life before he was one."
5. **Brick has the floor.** Friday. "Trucks at five. Owen County. You are home by eleven fifty-nine. Chair's ruling, midnight to six. So it's *legal.*" He is delighted with himself. Colin: "The chair notes that the pledge educator has read the ruling. The chair wishes he had read it less closely." Tack, from the wall: "Kincaid carries my number. I'll ride out." Brick: "Sergeant's auditing." **"I did a pledge period. It was called Basic. I'd like to see how yours compares."**
6. Sully, gray, in a hoodie in a warm basement, hands in the pouch, has not said one funny thing. Brick grips the back of his neck fondly: "Sullivan's got the swine." Sully: "I got the swine." His laugh does not come at all.
7. Brick's eyes end on Wes like a man reading a label. Canon line, at last and at strength: **"Kincaid, you got a look. Like you're waiting on something. I'm gonna find out what."**
8. On the stairs, Colin alone, the chair voice dropped: "I don't need the answer. The form needs an answer by the ninth. Those are different creditors."

**Choice `e8m3_watchcheck` (minor).**
| Option | Tag | fx | Result |
|---|---|---|---|
| "On, sir." | Deadpan | `wes.rep` +1, flag `wc:'on'` | The room laughs *with* him, which is a different sound. Dell beams. Tack does not laugh |
| Say nothing | Silence | `wes.temper` +1, flag `wc:'silent'` | Tack: "Fairbanks. Find a different joke." "It's not a—what's it mean?" "It means go sit down." |
| "What do you think it means, Dell?" | Factual question | `wes.temper` −1 (floor), flag `wc:'asked'` | "…Being on time?" Gabe: "It's a performative. He's *doing* something by saying it." "What's he doing?" "That's what I'm asking." Nobody in the room can say what it means, including the man it is about |
**Audit hooks.** The form is fictional (†) and asks only what leads §1.9 item 7 says such forms ask. **He does not answer it in E8** (E9, Monday the 9th; see 10.G). Brick knows what the website said and nothing else. No brother mentions Caroline. Sully's condition reads as flu to everyone but Wes, who has seen an amber bottle and does not see it tonight.

---

#### `lights_mon` — "General"
**Location:** Briscoe 4 North, their room · **Time:** Mon Nov 2 · 11:40 PM · **POV:** wes · **Target:** 500
**Purpose.** The cast bible's promise: Isaiah works out it is Wes and asks, kindly, once. Then the desk closes with a policy.
**Beats.**
1. Lights out. Isaiah on his back by habit though the wires are gone. "Lincoln read me the thing. He read it like the weather." A while. "I heard a story my junior year. Conference stuff. A catcher up in Carmel." A while. Verbatim: **"That's yours. You keep it. But I'm asking."** **Choice `e8m4_isaiah`.**
2. His prayer tonight has one new clause, by option.
3. `phone` sms, CORRECTIONS DESK, **11:57 PM:** *Correction: A publication on Jordan Avenue ran a sentence about Mr. Kincaid on Sunday without a source. This desk does not run those, and wishes it noted that it has not asked.* **11:58 PM:** *The Tuesday room has been re-reserved, with a quorum. Mr. Kincaid will bring one (1) classmate. The desk suggests the one who writes everything down. The desk is closed.* He reads "has not asked" twice. He does not reply. He winds the watch. Twenty turns.

**Choice `e8m4_isaiah` (minor).**
| Option | Tag | fx | Result |
|---|---|---|---|
| "It happened. Before here. I can't say the rest." | True, his half | `isaiah.bond` +1, flag `isaiahAsked:'happened'` | "Okay. Then I know what to pray. I been praying general." |
| "Pray for the other kid too." | The other one | `isaiah.bond` +1, flag `isaiahAsked:'other'` | A long quiet. "I been. Since Lincoln read it. Didn't have his name. Lord's got it." |
| "Not tonight." | Not yet | flag `isaiahAsked:'later'` | "Then I'll ask again in a while. I ain't in a hurry. I'm four feet from you." |
**Audit hooks.** Isaiah has the rumor only (cast bible Part 11) and gets no fact beyond "it happened." He never says "Mahler." The desk's text is a policy, not sympathy; **"has not asked" is rule four, kept, and announced.**

---

#### `cut_fafsa` — "Special Circumstances" (cutaway) · **TIER-1** (Dani)
**Location:** the financial-aid office (a counter, a candy dish, unnamed building) · **Time:** Tue Nov 3 · 2:15 PM · **POV:** dani · **Target:** 500
**Purpose.** The bible's irony, kept and turned: she can stay because her father failed. She tells no one. From here on she is fighting to stay at a school where she has begun to see what she is standing next to.
**Beats.**
1. A man with a lanyard and a form: *Special Circumstances: Loss of Income.* Her 2009-10 aid was figured on 2008, when Ray had nineteen years in and overtime. The form wants proof that 2009 is not 2008: the January separation letter, and the notice that came last week saying his benefits are exhausted.
2. She calls Merrillville on rationed minutes. Ray, *Judge Judy* under him: "They want it in writing I got nothing?" "They want it in writing, Dad." A long time. "Top drawer. Under the union card. Your mother'll fax it from the dentist's." He does not ask what it is for. He knows.
3. The man does the arithmetic out loud because he thinks it is good news. The scholarship covers tuition. With an income of nearly zero, the grant goes to the maximum. Half of it lands in January. "That's your room and board through May, more or less." "So I can stay." "You can stay."
4. "Because he—" She does not finish it. It is the second sentence the player has seen her leave unfinished. She signs the form the way she once said another girl signed a guest book: like closing on a house.
5. Outside she counts on her fingers by threes, the way she does. A page. A website. This. It is the first good news since a futon came through a roll-up door, and she can't tell a soul, because the sentence has her father in it. She buys a cup of ice with the last dollar on her card and goes to work.

**Audit hooks.** Aid mechanics stay general (a special-circumstances review on current-year income is real practice; no dollar figure on the page beyond "the maximum"). **She tells no one in E8-E10** (cast bible: "She never tells him; he finds out"). No thought of Caroline in this scene; the shadow here is Ray. Do not let narration say what staying means for her and Wes.

---

#### `wells_four` — "A Quorum" · **TIER-1** (Wes and Caroline, 2 of 3)
**Location:** Wells Library, the fourth-floor study room · **Time:** Tue Nov 3 · 8:30 PM to 10:50 PM · **POV:** wes · **Target:** 1,800
**Purpose.** The room is back and there are three chairs in it. The rule says more than it says. In front of a third person they have to invent a third channel, and it is accounting. She pays one debt and confirms, without a question, the one thing about him she has always wanted to be true.
**Beats.**
1. The clipboard: *Kincaid, W. (+2). 8:30-11:00.* in her hand. The door that doesn't latch is propped wide open with her bag. Five newspapers. Two pencils. The notebook, elastic on. **Lincoln** at the head of the table with a legal pad: "I am the quorum. I was told there would be a quorum and it is me." Two knocks on the frame; two on the whiteboard; "Kincaid." "Whitlock." Lincoln: "Zhou." Nobody had asked.
2. Chapter nine is liabilities. She runs it as she runs everything: "A liability is a promise with a number on it. A *contingent* liability is a promise you're hoping nobody reads." Probable and measurable, you book it. Possible, you disclose it. Remote, you say nothing and pray. Lincoln writes all of it down. Lincoln on the barn: "On Friday he goes to a barn. In my country this is how a person disappears." "Which county?" (building voice.) "Owen." "That's south." "West." "The desk will check."
3. Lincoln's memo for Ms. Garrity. She fixes it in four minutes in pencil. "You've written *utilize* three times. No one has ever utilized anything." Lincoln: "My application essay had no *utilize.* My application was much better than me." A laugh line. She laughs. (It is not a laugh line. [SEALED-adjacent: S2 dilemma; innocent here.])
4. Problem six. **Choice `e8c2_ledger`.** He can tell her, in front of a witness who will write it down as accounting, that the original is gone.
5. Lincoln goes to fight the vending machine ("It takes my dollar and gives me nothing. In my country this is called a bank"). Six minutes. The private voice comes back by degrees. He says: "A quorum." She says: **"Three is a study group. Two was beginning to be described as something else, by a man in a pinstripe suit, to my roommate. I've read enough descriptions this week."** That is the stated reason. She does not give another. She does not look at the ceiling, where the fifth floor would be if this were Briscoe.
6. The word. He does not ask. She says: "It isn't ready. I don't run a word until it's been checked from more than one side." "How many sides has it got?" "That's what's taking the time."
7. **Statement, hers:** "If any part of that sentence on Jordan Avenue is false, this desk will say so in print tonight. Under a headline. With a time on it." It is not a question. It is an offer with a door in it. **Choice `e8m5_false`.** On every option she ends having learned what she learned, and the beat is what her body does with it: nothing. She does not move her chair back. He realizes he had been waiting to see whether she would. She looks at his right hand once, like a person checking a figure she entered in August. **No gloss.**
8. The debt. He says: "Statement. On the ninth of September you heard a eulogy and I heard a negotiation. On the twenty-sixth of October the majority leader agreed with me." "Received—" She stops. "No. That isn't a statement. That's a correction, and you've been owed it for eight days and you *sat* on it." "Nine." "You count." "I had the time. The desk was closed." **The honk**, short, into her fist. She turns the problem set over and writes it out and signs it: ***Correction: On Sept. 9 Ms. Whitlock described the public option as dead. It was a negotiation. Mr. Kincaid was right for forty-seven days and said nothing for nine more, which is a separate error. C.E.W.*** It goes in the accounting book. "That book is getting crowded." "It's the only one nobody opens."
9. Election night on a muted lobby TV, seen on the way out: two governors' races. "Neither one is a referendum. Everyone will say both are." Lincoln, returned with nothing: "What is funny? Accounting is not funny."
10. 10:50. In the doorway, to Lincoln, in the building voice: "Mr. Zhou. Same time next week. Bring the supplement." Nothing to Wes. `phone` 11:57 PM: *Correction: Mr. Zhou's memo contained "utilize" three times, not four. Owen County is west. The desk is closed.*

**Choice `e8c2_ledger` (major, hidden ◆).** Prompt: *Problem six is about a firm and its records. You could make it about a binder.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "Say a firm keeps one original record. Over a weekend somebody removes it from the books. One photocopy exists, held off the premises. What's the entry?" | In code | flag `ledger:'code'`, `carolineKnowsGone`; `dani.trust` −1 ◆ (pays in `desk_mahler`: he told her before he asked Dani) | Her pencil stops. "When was the removal discovered." "Monday. Seven. By the bookkeeper." "And the bookkeeper has reported the loss." "The loss. Not the copy." "Then the firm has a loss it can document and an asset it can't book." Lincoln: "This is not problem six." "It's six-A, Mr. Zhou. It's in the supplement." "I do not have the supplement." "No one does. That's what makes it a supplement." Then, to the page: **"Disclose, don't recognize. A photocopy with no original is a contingency. It is worth exactly what the person who made it is willing to say out loud."** And: "The firm should stop keeping its only copy in a textbook." |
| "I've got something for problem six. I have to ask somebody before I can say it." | Ask first | `wes.asks` +1, flag `ledger:'asked'` | "Then ask." A beat. "I'll hold the problem open. I'm good at holding a problem open." In `desk_mahler` Dani answers ("Tell her. Tell her they left the holes"); he tells Caroline on the call, as a statement |
| Do the problem as written | Hold | flag `ledger:'held'`; `caroline.trust` −1 (applied in `cut_jrd`) | She learns it on Sunday when a records request she filed in October comes back *no such page.* She does the arithmetic on who knew since Monday |
`log`: "Tuesday. Three chairs. Problem six."

**Choice `e8m5_false` (minor).** Prompt: *It wasn't a question. It has a door in it.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Let it stand. Say nothing | Silence | flag `false:'stood'` | "Received." She says it to his silence, which is not how the game works, and both of them let it be how the game works |
| "Don't print anything." | Ask | flag `false:'asked'` | "I wasn't offering to print the truth. I was offering to print the lie's obituary. I see there isn't a body." A beat. "Then there's nothing to run. This desk has not asked. It's still not asking." |
| "It's a rumor." | Deflect | `caroline.trust` −2, flag `false:'genre'` | "That isn't a denial, Kincaid. That's a genre." She caps her pencil. It is the one cold minute in the scene, and it is his |
**Audit hooks.** **Privacy canon:** the door is open, a third person is present, and the third person is her doing. Lincoln sees an argument about accounting and one laugh; he tells the floor she fixed his memo. Nobody treats her as Wes's. **No touch; a table's width.** She never asks a question about home or the hand (rule four holds; the statement is the gap he taught her on Oct 25). **Beat 7 is plant #7's echo and is never explained:** she is not shocked, not thrilled, not afraid; she is confirmed. No "Wes." No "sorry." No Dani by name; "the bookkeeper" is as close as anyone comes. No Reid. The honk happens once. The word is not given.

---

### ACT TWO — A MAHLER AT THE DESK (Wed Nov 4 – Thu Nov 5)

#### `desk_mahler` — "Host" · **TIER-1** (Dani)
**Location:** Briscoe Center Desk · **Time:** Wed Nov 4 · 4:20 PM · **POV:** wes · **Target:** 700
**Purpose.** The door she was told about walks up to her desk and asks for her boyfriend by name. She does the job. She sees the tell.
**Beats.**
1. The hall phone on 4 North. Dani, desk voice: **"Carmel. I got a Mahler at my desk. He says you're his host. He's being real polite about it. You want him signed in or you want him gone? Say which. I got the pen."** "I'll come down."
2. The lobby. Cole Mahler in pledge khakis and a Greyhounds lanyard, hands at his sides. Wes stops at the foot of the stairs and does not come the rest of the way for a moment (tell 1). Dani, without turning: "You're doing the bus-stop thing."
3. She brings the binder out of the back office. Cole reaches for the pen. "Clerk writes it. House rule since Monday." She prints it herself, because nothing in that book is going to be in Trevor's hand again: ***Guest: C. Mahler. Host: W. KINCAID, 4N. In 4:26.*** The straightedge. The red line.
4. Cole, mildly: **"I signed my real name last time too."** Her pen stops. She looks at him the way she looks at a hostile witness who has just volunteered. She does not ask. To Wes: "He's yours till he's out. That's what *host* means."
5. Tanner comes through with a backpack, sees a Mahler and a Kincaid at the desk and a girl ruling a line under them, stops, and leaves by the other door. (He does not report it. It is the first thing he has kept from Strickland. Not stated.)
6. "Stairs," Wes says. Dani: "I can see the lot from here. I can't see the landing. So keep your hands where you'd want 'em on the record. Both of yous."
7. **Coda, after `landing_cole` (written here, plays at the end of that scene's `next`):** she signs him out with the minute and can subtract. "Thank you, ma'am," Cole says, and means it. When the door has shut: "Your ears went red and your face didn't. I never seen a guy blush from the sides." "What'd he want?" On `listened`/`rumor`: "He was there that night. He's the one who put Owen on his side." "*He's* the sweatshirt." "Yeah." "And he's your door." "His family is." **"Jesus, Carmel. Your door's got a conscience. That's inconvenient."** On `closed`: "Nothing I could use." "…Okay." (She files the *use.*)
   - If `ledger:'code'`: he tells her now that he told the study group the page is gone. "Before you asked me." "Yes." "Huh." (`dani.trust` −1 lands.) "No, it's fine. It's a fact. She'd have got it. I just like to be asked. You're usually good at that."
   - If `ledger:'asked'`: he asks now. "Tell her. Tell her they left the holes." (`dani.trust` +1, cap.)

**Audit hooks.** A guest entry with a host and two times now exists for **C. Mahler, Wed Nov 4** on every road; it is this episode's piece of paper that walks (E9; the tag). Dani reads tell 3 without a name for it. She asks nothing about April 2008. Cole is courteous to her throughout.

---

#### `landing_cole` — "Twice" · **TIER-1** (temper; the hinge between the two Carmel boys)
**Location:** Briscoe north stairs, the third-floor landing · **Time:** Wed Nov 4 · 4:30 PM · **POV:** wes · **Target:** 1,400
**Purpose.** The boy who hates him is the boy who said "call." The temper storyline's other face: not a threat to someone smaller, but the brother of the person he hurt, with a legitimate grievance, on the square of linoleum where Wes was the good one. Wes cannot say why. The reason is not his.
**Beats.**
1. Cole stops on the landing on his own. He stands at the edge of the cleaner square and does not put a foot on it. "This is where." "Yes."
2. The grievance he came with: **"A police officer came to McNutt on the fifteenth with a bag. She asked me one question. *Is this yours.* I said I lost it at a party. Garrett had me rewrite Thursday three times after that. Three."** "You handed it to a cop." "I did." "You knew whose it was." "I knew what town." "It's got one town on it."
3. What is under the grievance: "I put it under his head. I turned him. I checked his mouth. I said *call.* I said it twice. And the one thing I did right that whole night, you put in an evidence bag." And: "That blog. *It knows that somebody was.* That was me. Somebody was *me.*"
4. Then, because he is a Mahler and it is always there, the canon line, flat: **"My brother can't see a car coming on his left."** "He turns his whole head now. Like an old man. He's nineteen."
5. Wes: tell 1 (he has not shifted his weight since the landing). Tell 2 arrives only on the `closed` option. This is not the quiet. It is the other thing: being owed nothing and owing all of it, to someone who has half the story. **Choice `e8c3_cole`.**
6. On every road Cole goes down the stairs first, and at the turn: "I'd still put you in jail if I could." And, without the name, as ever: "Kincaid."

**Choice `e8c3_cole` (major).** Prompt: *He has never once said your first name.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Don't defend yourself. "Tell me what you said. That night. In order." | Listen | `cole.thaw` +4 (→ +1), `case.owen` +1 (cap 10), `wes.temper` −1, flags `cole:'listened'`, `coleAccount`, `benchTip` | The account, in order, with no room in it (see below). Then, unasked: **"And your guy. The pledge guy with the ear. He comes in our back door on Tuesdays. Garrett calls him *the bench.* I don't know what it means. I carry dry cleaning. I hear everything."** "I'm not doing this for you." "I know." |
| "Did you give him the sentence? The one on the website." | Ask | `cole.thaw` +1 (→ −2), `wes.temper` +1, flag `cole:'rumor'` | "I gave Garrett one sentence in September. He asked who you were. I didn't write that thing. I never said a word about your girlfriend. I don't know your girlfriend. She made me sign." Then: **"Which part's wrong, Kincaid? I'll wait."** He waits. Wes has nothing he is allowed to say. "That's what I thought." He gives only: "I said call. Twice. That's what you get." |
| "You should go. I will walk you down." | Close it | `cole.thaw` −2 (floor −5), `wes.temper` +1, `wes.temperFloor` +1, flag `cole:'closed'` | No contractions; Cole hears it. "There it is. Grant said you got real polite right before." He goes ahead. "I came here to tell you something. Remember I came." |
| "Tell him why." | (locked; always shown, never available) | — | `lockedHint`: *It isn't yours. It was never yours to tell.* |
`log`: "Wednesday, the landing. He said call. He said it twice."

**Cole's account (on `listened`; fixed text for the room).** Study table at nine. Phones in a shoebox at 8:55, "rule one" as a joke. Numbers on palms on the second-floor landing; Owen's was fourteen, "your dad's number." Sent upstairs one at a time. **He says "upstairs" and never a room's name.** Owen went down at 1:40: "I know because I looked at the hall clock and thought, remember this." "He hit his head. On stone." "I turned him. I said call 911. Halloran had his phone in his hand; his was never in the box. I said it again. Park said *hospital.*" Forty minutes. "He called Garrett. Twice. Garrett called back at two-twenty. I heard half of it. I heard Halloran say *okay* three times. Then he said to us: *Take him home.*" "A guy brought a car around. I'm not giving you him. He never came in." "Hollis went ahead to sign us in. Halloran and I carried. Your elevator was out. We couldn't find his key. Halloran said the landing, on his side, *that's what you do.* He said it like he'd read it somewhere." "I walked back to McNutt and sat on my bed with my shoes on until it was light."
**Audit hooks.** **Nora is never named, pictured or implied. No photograph, no "what your brother did," no year.** Cole believes the fight was over "a girl Grant was seeing" and does not say even that. The locked option's text is two words and its hint names nothing. **[SEALED]** No description of the room; the word "Library" is not spoken; the driver is not named (bible §2.5: what Jimmy did is held past S1). The 2:20 call's content beyond "okay" stays sealed (10.D #64 is **not** told to Wes). The watch stays on. Nobody touches anybody. Reid is "Halloran" in Cole's mouth and is reported, not judged.

---

#### `cut_bernie` — "Board Member" (cutaway)
**Location:** Read Center lobby · **Time:** Wed Nov 4 · 9:10 PM · **POV:** bernie · **Target:** 450
**Purpose.** Bible C. The first shot of the money fight (E9 has the war). The audience knows the envelope is empty.
**Beats.**
1. World Series, Game 6, on the lobby TV; Tanner alone in front of it in a blazer, pulling for nobody. A Yankee drives in two.
2. Caroline, standing, coat on, with the solution to a problem nobody gave her: January's room and board and "the registration for the thing with the dresses" can be taken care of. "It's nothing. It's a rounding error." (Whitney's phrase, borrowed without noticing.)
3. Bernie, verbatim: **"Stop looking at me like I'm a charity you're on the board of."** "I'm not—" "You are. That's the gala face. I've seen it on your mother in a photograph." "It's only money, Bernie." "That is a sentence one kind of person can say."
4. Caroline does not apologize. "Noted." "Don't *note* me." She stands there with nothing in her hands. Kasia, passing with a laundry bag: "Babcia told the priest a joke today. He didn't get it. She says that's how she knows she's still got it."
5. Tanner has heard all of it. He does not turn around. When Caroline has gone up, he says to the television: "For what it's worth, she meant it nice." "I know she meant it nice. That's what I can't stand about it."

**Audit hooks.** Short. Caroline's offer is sincere and is made with money the audience suspects is gone (do not confirm here; the Kroger is Sunday). No "sorry" (plant #6 texture, no gloss). Yankees 7, Phillies 3 is final later that night; do not give the final in-scene.

---

#### `treadmill` — "Minute Nine"
**Location:** Bloomington Hospital, outpatient cardiology waiting area · **Time:** Thu Nov 5 · 1:30 PM to 3:10 PM · **POV:** wes · **Target:** 750
**Purpose.** Isaiah's dated test. A piece of the Ruth Ann build (his protectiveness; her estimation). Then a television.
**Beats.**
1. The Accord. The ironed shirt, running shoes in a grocery bag. "Don't narrate." "I wasn't." "You were loading it."
2. The waiting area. **Ruth Ann** in a volunteer smock at the end of the row, hands folded, not working. Her mother's mother died Wednesday night. The funeral is Saturday, up home. "They've said my mother may sit with the family. That's new. It took a death." She has no way to get there; there is no bus that goes where she is from.
3. He offers the Accord before he has thought about Friday or Saturday or anything. "I can drive you." She looks at his hands, then at him. **"That's kind. You didn't make it a favor. I noticed that."** Then: "I've asked Caroline. She said she had to look at her planner. Then she said yes before she looked. I think it will be good for her." And: "You have somewhere to be on Friday. Lincoln said. A barn." "Everybody talks to Lincoln." "He's the only one who writes it down in front of you. I find that honest."
4. Isaiah comes out at 2:50 with a towel on his neck. "Nine minutes. Nobody died. The lady said *most likely benign.* Then she said *tilt table.* Then she said *December.* Everybody still real committed to later." He can practice. He can't scrimmage. He can sit when the gray comes. "I got it in writing. I'm gonna frame it."
5. 3:05. The waiting-room TV. A banner: a shooting at Fort Hood, Texas. A nurse turns the sound up. Ruth Ann: "Is that near?" "It's an Army post. In Texas." Isaiah says one word: "Tack." Wes is already standing.

**Audit hooks.** **No diagnosis** (10.E #88, 10.F #116); the tilt-table test is S2's. No named or real medical staff. Ruth Ann is polite, direct and still a little afraid of him; he does not notice which. He is told no and takes it. The TV gives only what early afternoon coverage could: a shooting, a post, numbers not yet fixed. No shooter is named or described.

---

#### `fort_hood` — "Readiness"
**Location:** Lambda Nu TV room, then by option · **Time:** Thu Nov 5 · 4:00 PM to 5:40 PM · **POV:** wes · **Target:** 1,100
**Purpose.** Bible Act II. The house is silent. Tack walks out without his cap. What Wes does for a man who once took a job from him on a curb. And Brick, the day before the barn, is a person.
**Beats.**
1. Eight men and a dog and nobody on the rug. The crawl changes its number twice in ten minutes. A phrase on the screen: *Soldier Readiness Processing Center.* Sully under a blanket, shaking in a warm room. Rhett mutes it and unmutes it. Colin has a book shut on his finger.
2. Tack behind the couch with coffee. Quiet, to nobody: **"That's the room where they check your teeth and your will."** Brick: "Sergeant—" "Don't."
3. He sets the coffee on the piano. He takes the Kentucky cap off and puts it on the arm of the couch, like a man leaving his keys so that he will have to come back. He walks out the front door into the last of the light without it. Herman B goes as far as the top step. **Choice `e8c4_tack`.**
4. On every road Wes is back in the TV room by 5:40 and it is empty except for **Brick**, in front of the muted crawl with the whistle shut in his fist. "My cousin's at Hood. He's fine. He texted. I didn't say, 'cause then it's about me." A while. "Trucks at five tomorrow, Kincaid." He means it kindly. He is a man who loves the pledges.
5. `phone` 11:57 PM: *The desk has nothing to correct tonight. The desk is closed.*

**Choice `e8c4_tack` (major).** Prompt: *The cap is on the arm of the couch.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Take the cap. Go after him. Don't catch up. | Follow | `tack.bond` +1 (cap 10), flag `fortHood:'followed'` | North on Jordan at Tack's pace, Wes a half-step back on the curb side, which is Tack's side. Six blocks, nothing. Then: "Give me the cap." He puts it on. "I wasn't at Hood. I was Campbell. Don't matter. It's the same room on every post. Folding tables. A guy with a clipboard asks who gets your stuff." A factual question is the only thing Wes has: "Who'd you put?" "My mamaw. Then Kaylee, after." A block. **"Bobby put his mom."** He does not say who Bobby is, and Wes does not ask, and that is the whole exchange |
| Hang the cap on the bunker doorknob. Do the dishes. | Space | flag `fortHood:'space'` | Nine o'clock, Dwight Yoakam through the bunker door. The cap is gone from the knob. In the morning there is coffee made for two and one cup already used |
| Call Maggie. | Family | flag `fortHood:'maggie'`; (no `fatherSon`; this is the sibling line) | She is in a hospital lounge in Indianapolis watching the same crawl. "Is he alone?" "He walked out." "Did he take anything?" "He left his hat." "Then he's coming back. Don't fix him, Wes. You get *useful* at people. Bring him the hat and shut up." A beat. "Are you okay? You're doing the voice." "Nora's been talking to you." "Nora talks to everybody. She's the only one of us who does." He brings the hat. Tack takes it at the stakes in the side yard and says, "Appreciate it," and nothing else |
`log`: "Thursday. Fort Hood, on a television. A cap on the arm of a couch."
**Needle-drops.** None in the TV room. Dwight Yoakam, "A Thousand Miles from Nowhere," through the bunker door (`space`).
**Audit hooks.** **A mass shooting on a television, written from inside the room and never as spectacle** (bible §9). No real person named; no motive, no description of the shooter; numbers are "changing." Tack served at Fort Campbell, not Fort Hood. "Bobby" is said once, on one road, unexplained. **The bible's rain is cut** (weather unverified); it is dusk and cold. Tack will not have slept by Friday; do not say so here.

---

#### `cut_hour5` — "The Fifth" (cutaway; Whitney, piece one) · **TIER-1** (sealed-aware; plant #11 recurs)
**Location:** Read Center, the second-floor lounge · **Time:** Thu Nov 5 · 4:10 PM to 5:20 PM · **POV:** whitney · **Target:** 450
**Purpose.** Plant #11, second sighting, from the one person who keeps a pad. Caroline/Reid, kept short. Whitney files and does nothing.
**Beats.**
1. Six girls and a television that has been on since three. Bernie with a rosary in her sleeve. The hall phone: it is Reid, charming, looking for Caroline, who isn't answering. "Is she up there, Whit?" "She's out, honey." "It's a hair thing, right? She does this." "It's the fifth," Whitney says, and hears herself say it.
2. The legal pad, an unheaded page. Above: *Mon 10/5: "appointment," 4 to 5.* She writes: *Thu 11/5: out 4:10.* She looks at the two lines for a while, the way she looked at a vote count in a minute book.
3. 5:14. Caroline comes in exactly as she left: coat, hair, pearls, nothing in her hands. On the day everyone else has spent on a couch looking at a screen, she looks like a person who has not seen one. Then she sees it. She stops in the door. "How many." Bernie: "They keep changing it." Caroline sits down next to Bernie, who has not spoken to her since last night, and Bernie lets her.
4. Whitney writes: *in 5:14. No bag. Ink, right hand, second finger.* She underlines *5th* twice. She does nothing else.
5. `phone` bbm (owner: caroline), marked D since 4:12, R at 5:21. Reid: *where r u care. crazy day* / *tailgate sat. dads bank guys are coming down. need u there* Caroline: *I'm driving Ruth Ann home for a funeral on Saturday. I'll miss Wisconsin.* Reid: *the amish one?? send her on a bus babe* Caroline: *There isn't a bus.* Reid: *ok ok. ur a saint. love u* Caroline: *You too.* Two words. She puts the phone face down and watches a number change.

**Audit hooks.** **[SEALED] #11 is not explained.** Surface reading: a standing appointment and a girl who writes with a fountain pen. No post office, no card, no sister. Whitney draws no conclusion on the page. Caroline/Reid is five messages and dutiful. Whitney is kind to Reid on the phone and that is all. Fort Hood stays a number on a screen.

---

### ACT THREE — LEGAL (Fri Nov 6)

#### `dani_day` — "Tenure" · **TIER-1** (the Wes/Dani scene; heat 5; fully dramatized; NOT the last time)
**Location:** Dani's room, Briscoe 5 · **Time:** Fri Nov 6 · 2:10 PM to 4:40 PM · **POV:** wes · **Target:** 1,700 (about 1,100 of it the sex, door to door, no summary)
**Purpose.** The bible's "eyes open, won't let him look away," moved to daylight and stripped of its goodbye. Direction for §4.1: *being seen on purpose.* A week after a website said what she was with him for, she wants a witness. She checks for the draft she felt on Halloween and it isn't there, and the sheet does not say what she makes of that. She tells him to come back the same guy. He will come back with a bare wrist.
**Beats.**
1. Jess left for Valparaiso at noon. Kristen has lab on Fridays: for the first time there is no wall. He comes up with a duffel for the barn (the Carhartt, old boots). She locks the door and does not go to the blinds. "Blinds." "Leave 'em. It's the fifth floor. Who's gonna see, a pigeon?" Gray November light on cinderblock. They have never done this in daylight.
2. The reversal: every other time she has undressed him "like taking inventory." Today she takes her own clothes off first, without a joke for almost a minute, which he has never seen, and stands in the window light. "Look." He looks. "No. *Look.* Whoever typed that thing never saw me. I want it on the record that somebody did."
3. The sex, plainly and in full. She has steered since September; today she pulls him down over her and wants his weight, face to face. She sets his hand flat on her sternum and keeps hers over it. He is inside her and slow, and it is she, who cannot stand slow, holding him to it. When his eyes close: **"Open."** When they close again: "Carmel. *Open.*" She is watching for something. He is entirely there; nothing in him has stepped out to take a call. She sees that it is true. Her eyes fill and she is furious about it: "Don't. It's allergies. It's November. Shut up." **Choice `e8m6_eyes`** falls here, mid-scene, as E7's did.
4. She comes with her eyes open on his and will not let him put his face in her neck: "Stay. There. Look at who it is." He says her name. He follows, and she holds his jaw so that he does it looking at her. The watch, which stays on, is cold against her shoulder blade: "Your grandpa's freezing."
5. After. Daylight makes them shy, which is new and funny. His T-shirt on her; ice; the lanyard and the dotted bandana on the bedpost. She taps the crystal: **"This stays. Whatever they got out there. It's got tenure."** "It's a barn." "It's a guy with a whistle and a daddy issue." Then: **"Come back the same guy." "Which guy's that?" "The one who came back."**
6. Logistics as love: she traded her desk shift. "They're gonna take your phone, Teo says. When you get it out of the bucket or whatever, you text me you're alive. One word. Don't make it *okay.*"
7. 4:40. He crosses the lot with the duffel. The blinds on the fourth window from the end on five are still up. She is in it. She does not wave. She has one hand up at her side and is doing something with the fingers.

**Choice `e8m6_eyes` (minor).** Prompt: *She is looking for something. Her eyes haven't left yours.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Let her run it. Go where she puts you. | Follow | flag `eyes:'followed'` | After: "You're real good at being steered, Carmel. Someday somebody's gonna want you to drive, and I hope you remember where the wheel is." She says it to be funny. It is funny |
| Say what you want, out loud. "Stay like that. I want to see you." | Want | flag `eyes:'said'` (no `wes.want` award; it is past the top of its range) | "Oh, he *wants* things. In the *daytime.*" She gives it to him. It is the longest she has ever held still for anyone |
| "Where'd you go?" (Her eyes went past him to the window, two seconds.) | Ask | `wes.asks` +1, flag `eyes:'asked'`, `askedDrawer` | "Nowhere. Merrillville." "What's in Merrillville?" "A drawer." She almost says the rest. He can see the sentence come up and get sent back. **"Ask me at Thanksgiving."** |
`log`: "Friday, daylight. The blinds up. This stays."
**Needle-drops.** None. The absence of Kristen's wall is the sound. (If the draft wants one cue: Springsteen, "Tougher Than the Rest," Ray's, low, and she lets it play this time.)
**Audit hooks.** Both are eighteen and the text has already made that unambiguous; no duration phrasing of any kind. **No consent check-in beats** (DECISIONS); her initiative carries it. **The watch stays on** (10.B #29). His carefulness is nearly gone with her and she does not have to press his hands to make him hold on. **No elegy.** Nothing in narration may suggest an ending, a last time, or that she "knows." She is looking; what she finds is not stated; the reader gets her wet eyes, her joke about allergies, and her fingers at the window. No Caroline shadow in the room, by name or image. Plain anatomical language; no euphemism; humor allowed.

---

#### `truck_out` — "Mile Markers" (cutaway)
**Location:** Brick's Dodge Ram, State Road 46 west · **Time:** Fri Nov 6 · 5:05 PM · **POV:** sully · **Target:** 550
**Purpose.** The withdrawal from inside, so that the barn is not spectacle. The player now knows what nobody in the truck has been told.
**Beats.**
1. Loading on Jordan: ten pledges, three vehicles. Across the street Reid Halloran on Zeta's steps in a quarter-zip, a hand up, sunny: "Have fun at camp, Kincaid!" Sully likes that guy's face and hates that he does.
2. Inside his own skin: he ran out Tuesday. The doctor's office in Beverly said, kindly, that fourteen months is a long time for a knee. He is not going to Juice's guy. His old man is a sergeant. He has heard at the dinner table where that road goes, and he is already on it.
3. What it is like: legs that will not stay where he puts them. Yawns that crack the jaw. Skin like a plucked chicken under a hoodie. Every mile marker counted. A stomach like a fist. He has told everyone it's the swine. Carmel, beside him with his hands flat on his knees and that watch, has not said the word *swine* back once.
4. The cab. Brick singing along to Kid Rock, happy, a man driving his favorite people to his favorite place. Teo in the middle with a spiral notebook, writing down who is in which truck. Up front, Tack with a coffee and no seeds, looking at the tree line. The news at the top of the hour: unemployment at 10.2 percent; thirteen dead in Texas.
5. He works out that there are three men in this truck holding still on purpose and he is one of them. He decides to say one funny thing before the barn, for the record. He opens his mouth. Nothing is in it. Spencer, eleven miles.

**Needle-drops.** Kid Rock, "All Summer Long" (2008), Brick's radio.
**Audit hooks.** The drug is a prescription painkiller from a knee surgery; **name it once at most** ("the Oxy") or not at all. No dealing, no Dex, no Juice transaction. Sully is funny even here, in what he notices. Reid is friendly and that is all. Wes's knowledge is one remembered amber bottle.

---

#### `barn` — "Legal" · **TIER-1** (the temper set piece)
**Location:** a barn on an alumnus's family land outside Spencer, Owen County† · **Time:** Fri Nov 6 · 6:30 PM to 11:41 PM · **POV:** wes · **Target:** 2,400
**Purpose.** The bible's barn. Insults never worked on Wes, so a sick friend is used instead. The tells arrive in order, all the way to the fifth, and for the first time in the series the menu collapses. Tack's hand reaches the watch before Wes's does. **Nobody is hit. The watch comes off in another man's hand.** The scene must be frightening for what does not happen.
**The pledge class, named at last (closes the E6 open item; † check against cast-bible Part 12):** Kincaid, Sullivan, Villarreal, Ostrowski, Fairbanks, **Andy Nguyen†, Carl "Moose" Halvorsen†, Jamal Whitfield†, Ben Adler†, Scotty Pike†.** Brick counts all ten by name, twice, at the start and at the end. He has never lost one.
**Beats.**
1. Thirty-eight degrees and dark by six. A gambrel barn, a pole light, a stock tank by the door with a skin of ice broken off it. Brick, radiant: "Gentlemen. No handle has ever crossed this threshold. This is the cleanest pledge program in the Big Ten and I will not have it slandered." Two juniors as his hands. Tack carries a lawn chair in from the truck bed, sets it by the door, and sits in it with his coffee, cap on.
2. **The bucket.** Phones go into a feed bucket. "Rule one in my barn. Nobody calls." Wes has heard that sentence exactly once, in a kitchen, from a man drying a stockpot, about another house. He puts his phone in the bucket. Tack does not move. "Mine stays in my pocket, Brickman. I'm somebody's number." Brick, pleasantly: "Chair's rule." "Chair's rule." So there is one phone in the barn, and Brick's, which was never in the bucket either. Wes notices both.
3. Six-thirty to nine: the program. It is physical, tedious, sincere and almost funny. Two hundred bales from the floor to the loft by ladder and back. The creed recited with a bale overhead; one drop restarts everybody. Wall-sits on the posts. Gabe asks whether a recitation under duress is a speech act. Dell is having the time of his life. Teo carries his bales and Sully's last three without anyone seeing how. Brick walks the line telling each of them one true, fond thing about himself. To Wes: "Kincaid. You'd carry this barn if I asked. That's not a compliment. I can't find the bottom of you."
4. **8:05.** Brick walks out to the Ram. Four minutes. He comes back the same man.
5. Sully is going. Sweat in the cold. Cramps that fold him. The knee. He is sick behind a stall and comes back saying "the swine" like a password. At 8:40 Brick puts a horse blanket on him himself and says, low, "Sit one out, Sullivan. I got you." That is who Brick is.
6. **9:28.** Brick walks out to the truck again. Seven minutes. Tack looks at his own wrist when he goes and when he comes back. The man who comes back has had his face rearranged. He takes the blanket off Sully.
7. "Sullivan. On your feet. You're the count." Sully holds a bale overhead while nine men recite. Every time his arms go, everybody starts over. Brick is building it so that nine tired people will hate the tenth. It begins to work on Moose and Pike. Brick uses Sully's own joke on him: **"Come on, fourth quarter. Big. Shiny. Nobody in it."** The barn does not laugh. Then: "Say it, Sullivan. One word and you can lie down. People quit in the truck. I'll make an exception. Say *quit.*" He is not looking at Sully when he says it. He is looking at Wes.
8. **Choice `e8c5_barn`.**
9. Whatever was chosen, it arrives here: Brick orders somebody to the tank who is in no state for a tank (Sully on `took` and `watch`; Teo, in Sully's place, on `quit`). **The tells, in order, each given its own short paragraph so the player can count them.** 1: he has stopped moving. 2: "Brick. He is sick. I would like you to stop." No contractions. 3: the ears, in pole-light. 4: the left hand opens and closes, once. Brick: **"Relax, Kincaid."** 5 (on `quit` and `watch`; on `took` Tack arrives between 4 and 5): the smile, small, apologetic, real.
10. **Locked menu `e8x_quiet`.** The UI shows a choice. Three options are dark: *Walk away.* (hint: *His hands are already out of his pockets.*) / *Say Brick's name.* (hint: *He has stopped using names.*) / *Look at Tack.* (hint: *He isn't looking at anyone.*) One is lit: **"—"**.
11. On "—": the prose goes cold and courteous for exactly two sentences. His right hand crosses his body to his left wrist. He does not know it is doing that. **It finds another hand already there.** Tack, up out of the lawn chair without anyone having seen him rise, two fingers under the strap. Normal voice: **"I got it, Catcher. I'll hold it."** He undoes the buckle the way you take a splinter out of a child. **"You ran my play on me once."** The watch goes into the breast pocket of the field jacket. He buttons the pocket. "Go sit with Sullivan. Get him warm. That's the job."
12. It works. It works because it is a job, and because the last thing in the sequence has been done and somebody else did it. Wes hears himself: **"That is my grandfather's watch."** "I know whose it is. Listen to how you just said that." He listens. He goes and sits in the hay with Sully. His wrist is the coldest part of him.
13. Brick blows the whistle. "Time. That's time. It's—" He looks at his own phone. "Eleven forty-one. Load up." Eighteen minutes early. He counts ten names twice and his voice is not right on the second pass. His face does two things, in order (the E7 construction, earned again): he is frightened; then he has the look of a man who was sent to find out what something costs, and has the number.
14. Tack, folding the lawn chair, to Brick, low enough that only Wes and Teo hear: "You went out to that truck twice. Second time, you come back somebody else." "I was checking a score." "It's Friday, Brickman. They play tomorrow."

**Choice `e8c5_barn` (major).** Prompt: *Sully's arms are going. Brick wants one word out of him, and he is looking at you.*
| Option | Tag | fx | Road through beats 9-12 |
|---|---|---|---|
| "Give me his. All of it. I will take his count." | Take it | flag `barn:'took'`; `sully.bond` +3; `brick.interest` +1; `brickSawSmile:false` | Brick, softly: **"Third time, Kincaid. I told you I collect them."** He allows it: forty bales, the ladder, alone, the class watching. It takes twenty-five minutes and splits both hands on the twine, and it is the best Wes feels all night, because it is a job. Then: "Beautiful. Sullivan still owes me a word. Tank." The tells resume at 3; the menu collapses at 4. **Tack's hand is there before the smile comes.** Brick never sees it. Sully does not go in the water |
| "We are done. Sully. Up. We are going to the truck." | Quit | flag `barn:'quit'`; `sully.bond` +2; `lambda.standing` −1; `brickSawSmile:false`, `teoSawSmile` | Canon line: **"Nobody quits in the barn. People quit in the truck on the way home. That's allowed."** Brick steps out of the way; he does not touch him. Wes gets Sully as far as the door. Behind him, the whistle: "Villarreal. You're Sullivan now. Tank." He stops in the doorway with his back to the barn. Tells 3, 4 and 5 happen facing the dark. Only Tack, by the door, and Teo, at the tank's edge, see the smile. Tack's hand is there at 6. Teo, from the water's edge, not loud: "Hands in your pockets." It is the second anchor and it is not needed, and he says it anyway |
| Keep stacking. Say nothing. Let it come to you. | Hold | flag `barn:'watch'`; `wes.temper` +1; `brickSawSmile:true` | He does the work in front of him for nine more minutes, which is the longest nine minutes in the episode. Sully says "I ain't quitting," twice, to nobody. Brick walks him to the tank and puts him in to the waist. Tell 1: the bale goes down. Then all of them, in order, in the open, under the pole light, with Brick four feet away. **Brick sees the smile.** He takes one step back from a pledge for the first time in three years of running that barn. Tack at 6 |
`log`: "Friday. Owen County. It was legal until 11:41."
Engine: before beat 9, `setStat` `wes.temper` to 7 on every road, which is the hot band: self-generated calm options lock (§5.3). After beat 11, `setStat` `wes.temper` 3; flag `watchHeld: true`. **The "—" is not a choice** and writes no history row; undo returns to `e8c5_barn`.
**Needle-drops.** None inside. Wind, a pole light, a whistle.
**Audit hooks.**
- **Nobody is struck. Wes touches no one in anger.** No alcohol is present (Brick's pride; Colin's ruling; it is also why this is "legal"). The hazing is exertion, cold and humiliation, written from inside the bodies, never as a montage and never as comedy after 9:28.
- **Tells 1 to 5 in order; tell 6 begins and is completed by Tack's hand.** Wes never takes the watch off himself. Narration must not say he "would have" done anything.
- Brick is not a villain and not unmasked. The two trips to the truck are observed, timed by Tack, and unexplained. **Nobody in the barn says Strickland or Zeta.**
- "Rule one. Nobody calls" is one line and Wes draws no conclusion on the page.
- Tack's intervention is quiet, exact and unheroic. He does not explain the watch to anyone. Nobody says "watch check" in the barn.
- Sully's cause is not named aloud by anyone.
- Teo's line is said only on `quit`.
- Aftermath rule: no violence occurred, so E9 is not bound by "withholds sex"; the silence that follows is Saturday.

---

#### `truck_back` — "Allowed" · ★ FORK 1 chosen here
**Location:** the Ram, SR 46 east; then the Lambda Nu porch · **Time:** Sat Nov 7 · 12:01 AM to 12:45 AM · **POV:** wes · **Target:** 750
**Purpose.** People quit in the truck on the way home. Nobody does. A secret is handed over in the back seat, a watch is not handed back on a porch, and a day opens with nothing on its wrist.
**Beats.**
1. 11:59, the bucket handed round. `phone` sms, DANI, 9:14 / 10:40 / 11:30 PM: *u alive* / *carmel* / *ok im going to bed. be alive.* `phone` sms, CORRECTIONS DESK, **11:57 PM:** *Correction: The desk has reviewed the matter and finds that "legal" is not a synonym for "home by 11:59." The desk is closed.* She had the curfew. She sent it to a phone in a bucket.
2. He texts Dani one word. It cannot be *okay.* He sends: **alive.** 12:03: *good. doors open if u want. or dont. alive is good.* He does not go up. He does not answer the desk. He never has.
3. The back seat. Sully under Tack's field jacket (the watch is in its pocket, an inch from Sully's collarbone, and Wes knows exactly where). Low, under the radio: **"It ain't the swine, Carmel. I ran out Tuesday. The knee stuff. I ain't getting more. That's all that is. Don't tell Strand."** **Choice `e8m7_sully`.**
4. Brick drives with both hands and no music. On `quit`, he says the allowed thing, to the windshield, almost shyly: "You can still say it, Kincaid. In the truck. That's the rule." Wes says nothing. Brick nods like a man who has been forgiven and knows he hasn't.
5. The porch, 12:40. Everyone gone in. Wes holds his hand out. Tack looks at it. **"No."** A beat. "Not tonight. Not tomorrow. Sunday, breakfast. I want one whole day of you without it. I want you to feel where it ain't." "You do not get to—" "I'm your number. Chair said. **Go to bed, Wesley.**" The serious name. Wes goes. He does not say good night to him. He will not say anything to him for a day.
6. On `barn:'quit'`: Colin is on the stairs in a bathrobe with a paperback, having heard the trucks early. "The chair has been informed that a pledge attempted to tender a resignation in a barn." "Yes." **"The chair does not accept resignations tendered in barns, trucks, or the month of November. You're a pledge until I say otherwise. Go to bed."** (Flag `quitRefused`; he is still a pledge on every road.)
7. Briscoe, 1:10. He lies down with his left arm outside the blanket. **Choice `e8c6_saturday`.**

**Choice `e8m7_sully` (minor).**
| Option | Tag | fx | Result |
|---|---|---|---|
| "Can I tell one person? Somebody who'd know what to do." | Ask | `wes.asks` +1, `sully.bond` +1, flag `sully:'hannah'` | A long mile. "…The nurse. The one who bossed you on Halloween. Yeah. Her. Nobody in the house." |
| "Okay." | Keep it | `sully.bond` +1, `wes.temperFloor` +1, flag `sully:'kept'` | "That's the one where it's mine?" "That's the one." "Good. I like that one." He is asleep before Ellettsville |
| "You have to tell Colin." | Push | `sully.bond` −1, flag `sully:'push'` | "I'll tell Colin when I'm dead. He can footnote it." He turns his face to the window |

**Choice `e8c6_saturday` (major ★ FORK 1).** Prompt: *Saturday. No watch. Nobody is owed anything until Sunday.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Lake Monroe. Twenty minutes. He has always known exactly where the marina is. | Denny | flag `sat:'denny'`, `denny:true`; `wes.temperFloor` −2 (min 0) | → `sat_denny` |
| The card in his wallet. A number in Fishers. | Hartsock | flag `sat:'hartsock'`; `wes.temperFloor` −1 (min 0) | → `sat_hartsock` |
| The stadium steps, before anyone is up. Alone. | Steps | flag `sat:'steps'`; `wes.want` −2; `isaiah.bond` −1 | → `sat_steps` |
`log`: "Saturday. A day with no watch on it."
**Audit hooks.** Tack keeps the watch on every road and Wes is angry-polite about it; contractions drop for one line and Tack names it. No one in the truck names what happened in the barn. **Dani is told he is alive, truthfully, within two minutes of his having a phone.**

---

### ACT FOUR — WHERE YOU GONNA PUT YOURS (Sat Nov 7 – Sun Nov 8)

#### ★1 BRANCH — `sat_denny` — "Winterize"
**Location:** a marina on Lake Monroe (unnamed) · **Time:** Sat Nov 7 · 9:30 AM to 2:00 PM · **POV:** wes · **Target:** 1,300
**Purpose.** The cast bible's held card, played. The only living person who knows what life is on the far side of not stopping. **And the discovery: the watch coming off is inherited, and nobody ever held it for the last man who did it.**
**Beats.**
1. Boats in white shrink-wrap like a field of furniture under sheets. A 1996 S-10 with a hitch. A man of forty-nine on his knees at the stern of a pontoon with fogging oil and a jug of pink antifreeze. Bob Seger on a shop radio. He does not look up. "You're Jim's third." "Wes." "I know which one you are. You got Dad's wrists."
2. He looks at the wrist. The pale band. "Where's it at?" "A guy's holding it." "He take it, or you give it?" "He took it." "Before or after?" "Before." Denny sets the wrench down. **"Then that's a friend."**
3. The lineage: **"Dad took his off too. You know that? Every time. Set it on the bar. On the dash. On your grandma's kitchen table, once. Nobody ever held it for him."** "I take it off?" "You didn't know." "No." "Huh. I don't think he did either." He holds up a bare left wrist of his own. "I quit wearing one. I figured that was the fix. It ain't."
4. Canon, verbatim: **"I know what you're carrying. I don't know the details. I don't need 'em."** How he knew: "Your mother writes four lines in a Christmas card. Every year. Kids, weather, your dad's knee, God bless. Year before last it said *Merry Christmas from all of us.* I thought, well. Somebody hit somebody."
5. A job: Wes holds the muffs on the lower unit and watches for pink. "You can't fix an engine by being mad at it. Believe me, I tested that."
6. Canon, verbatim: **"Your dad put his in an operating room. I put mine in a bar in Mishawaka. Where you gonna put yours?"** Wes's answer is his own and short. (Draft it as the true one on this save: "A classroom. Maybe." Denny: "That'd be a first. Nobody in this family ever put it anywhere that did anybody any good.")
7. Noon: the radio goes over to the game. Denny does not root. Wisconsin by a touchdown at the half. "They took my vote for a while. I got out of the habit of having an opinion."
8. Leaving: "Come back. Bring the one that took it. I'd like to shake that hand." He does not say anything about Jim, and it is the loudest thing he does not say.

**fx.** `denny:true`, `knowsTell6:'denny'`, `wes.temperFloor` −2 (min 0), `fatherSon` 0 (Jim is not told).
**Needle-drops.** Bob Seger, "Against the Wind" (1980), a shop radio; then the IU radio call.
**Audit hooks.** **Denny knows nothing of April 2008 but that something happened** (cast bible Part 11: "~"). He says no name, no year past the card. Mishawaka, 1987 and Pendleton may be said by him about himself; the other man's eye is one clause, his. Wes confirms nothing in words. Jim and Ellen are not told he came.

#### ★1 BRANCH — `sat_hartsock` — "Maintenance"
**Location:** the Accord, the far row of the Briscoe lot; a phone · **Time:** Sat Nov 7 · 10:10 AM to 12:20 PM · **POV:** wes · **Target:** 1,300
**Purpose.** The call he almost made all season. The first time he says the sequence out loud, in order, and finds out there is a sixth step he has never seen.
**Beats.**
1. The same spot the Saab was nosed into on the 25th. The card from his wallet, soft as cloth. A Fishers number. A voicemail box, a kind recorded voice. He leaves a message, badly, the first true thing he has said about it in Bloomington, to a machine: "It's Wes Kincaid. It's not an emergency. Nothing happened. Something almost happened, last night, and somebody stopped it, and I didn't know I was—" The beep cuts him off. He sits with the sentence unfinished.
2. Forty minutes. A 317 number. A garage door in the background, a dog. Canon: **"Calling me isn't failing, Wes. It's maintenance."**
3. Canon: **"What did your body do right before? Not your head. Your body."** He says them. Stopped moving. The voice. He didn't know about the ears; Hartsock tells him he wouldn't. The hand. "And I think I smiled." "You've told me that before." "And then my hand went to my watch. I didn't know. Someone got there first." A silence on the line that is a man writing something down. "Wes. You've never told me that one. I don't think you had it."
4. "Somebody at school knows your sequence." "He doesn't know why." "He doesn't need why to hold a watch."
5. The question he won't like: "Who was it for, last night?" "A friend. He was sick." "And in April." Nothing. Canon: **"You don't have to like the question. You just have to stay in the room with it."** "It's the same answer." "Notice that it's the same answer. That's all the homework there is."
6. He offers the first Saturday of every month, ten o'clock, no charge, "as maintenance." The game comes on the Accord's radio at noon. He stays for a quarter of it with the engine off.

**fx.** `knowsTell6:'self'`, `wes.temperFloor` −1 (min 0), flag `hartsockStanding`.
**Audit hooks.** Hartsock is bound by confidentiality and volunteers no fact; "April" is as much as either says. **No name, no place, no Nora.** He is gentle and a little corny on purpose. Wes is not fixed.

#### ★1 BRANCH — `sat_steps` — "Section Nine"
**Location:** Memorial Stadium · **Time:** Sat Nov 7 · 5:50 AM to 7:20 AM; then 4 North at noon · **POV:** wes · **Target:** 1,300
**Purpose.** The fade. Penance without a witness. He tells no one and learns nothing, and the body pays for what it almost did.
**Beats.**
1. 5:12, the room. Isaiah awake by habit, on his back. "I can't run. I can count." "No." A beat. "…Okay." It is Isaiah's okay, not Wes's, and Wes hears the difference and goes anyway.
2. The gate that is open at dawn. Chalk crews on the field for a noon kickoff. Thirty-four degrees. He runs the lower bowl, up and down, section by section, and keeps looking at a wrist for a time that isn't on it. He does not count. Nobody is counting.
3. He is sick behind section nine. He goes back to it. A groundskeeper on a cart: "Son, we open at ten." "Yes, sir." "You all right?" "Yes, sir." "You don't look it." "No, sir."
4. High in the south end as it gets light. Briscoe across the lots. The fourth window from the end on five is dark. Forest is the other way. The house on Jordan is behind him. He has four places he could walk to and he sits.
5. Noon, his bunk. The stadium is four hundred yards from his window. He hears the game as weather: a roar, a long groan, a roar. He does not turn on anything. Isaiah, coming in with a box score in his head, takes one look and tells it to nobody.

**fx.** `wes.want` −2; `isaiah.bond` −1; `knowsTell6` unset (Tack tells him on Sunday); `wes.temperFloor` unchanged.
**Audit hooks.** No voiceover of insight. Do not let the scene be noble. The bible's phrase is the note: the middle-child fade.

---

#### `cut_lagrange` — "Plain" (cutaway) · **TIER-1** (Caroline; Ruth Ann, piece one)
**Location:** the Yoder kitchen, LaGrange County · **Time:** Sat Nov 7 · 3:10 PM · **POV:** caroline · **Target:** 800
**Purpose.** Hart of Dixie register. The first day of her life with no plan in it. A kitchen where nobody performs, a father's thank-you, a kiss on a back step that is not Wes's, and a sentence about fear she has no answer for.
**Beats.**
1. What is already behind her, in three lines: she left Bloomington at five in the dark and wrote it down nowhere. Buggies on State Road 5 with orange triangles and a horse's breath in the headlights. A three-hour service in a barn in a language she does not have, on a backless bench with the other English, in pearls, and for the first time in her life no one in a room looked at her at all.
2. Now: a kitchen with electric light and no television. Four hundred plates. Somebody hands her a dish towel and no one asks what her father does. Ruth Ann's mother, Miriam, stands at the stove among her own sisters, who have not had her in a room for four years; nobody says a word about that; one of them hands her a bowl.
3. **Levi Yoder**, pallet-maker, hat in his hands. The sentence takes a full minute and she has never been made to wait for a sentence before: "You drove. … Four hours. … She would not have asked us. … She asked you. … That tells me a thing about you. … And a thing about us. … Thank you." "It was no trouble." She hears, as it leaves her, that this is the wrong coin.
4. The window over the sink. The back step. Ruth Ann and a boy of nineteen in a black hat, **Mervin Bontrager†**, who has been understood to be hers since she was twelve by everyone but her. He kisses her. It lasts about three seconds. She thanks him.
5. Ruth Ann comes in and picks up a towel. "Mervin Bontrager kissed me on the step." "I saw. How was it?" **"Very informative."** "What did it inform you of?" "That I'm not going to marry Mervin Bontrager. I'd wondered. It's good to know a thing." **The honk**, in a Mennonite kitchen. Six women turn. One of the aunts smiles into a pot.
6. Drying, plainly, as she says everything: **"Bernie showed me the thing on the computer. About him. I was already afraid of him, so it didn't change anything. That's a strange thing to learn about yourself."** "I'm not." "I know you're not. I've been wondering about that." Caroline dries one plate for a long time.

**Audit hooks.** Amish and Mennonite practice is drawn with respect and in general terms (a home service, benches, a meal; no invented doctrine). **Ruth Ann's kiss is with a boy from home and settles nothing but itself; her own secret (cast bible) is not stated.** "Him" is never named in beat 6. Caroline does not explain why she is not afraid; narration does not either. Reid is not thought of.

---

#### `forest_steps` — "Where a Watch Goes"
**Location:** the front steps of Forest Quad · **Time:** Sat Nov 7 · 5:30 PM · **POV:** wes · **Target:** 700
**Purpose.** The Hannah option, non-physical (DECISIONS). The one person in Bloomington who knows what a bare wrist means finds one. The bible's line, kept.
**Beats.**
1. Hannah on the top step in the nursing quarter-zip with a pink citation and a letter from her program about "a conversation regarding professional conduct." Court is the nineteenth. "Paige's mom sent a fruit basket. With a pineapple. I'm the only girl on four with a pineapple and no friends." Marcus: "He texted *proud of you* on Wednesday. It took him four days to find the word, and I think he had to borrow it."
2. She reaches for his wrist the way she always has and stops with her fingers in the air. The pale band. Her face. "Wes. Where is it." "A friend's holding it. A senior. He took it." She shuts her eyes. "Before." "Before." "Okay. Okay." She breathes. **"So there's one person down here who knows what it means when it comes off."** "He doesn't know why." "He doesn't have to."
3. Two fingers on the bare place. The number, by road: `denny` **"Fifty-eight. Huh. Where've you been?"** / `hartsock` "Sixty-two. You talked to somebody." / `steps` "Seventy-four. You ran. You punish like a Catholic and you're not even one."
4. If `sully:'hannah'`: he asks her. "That's not flu. That's somebody coming off something by himself, which is the dumbest way to do it. Monday, Student Health. I'll walk him. Tell him the nurse is bossy." (`sullyHelp`.)
5. The line, verbatim, with a slice of pineapple: **"If somebody's finally making you need something, I hope she's careful with it."** He thinks he knows who she means. "She is." "Good." She has met two girls in one week and does not say which.
6. Wisconsin 31, Indiana 28, from somebody's window. "We had it." "We always have it."

**Audit hooks.** **Two fingers on a wrist and nothing else**; he keeps his own hands to himself. No history is recited; "before" carries it. Hannah does not name Caroline or Dani. The word *careful* is hers here and must not be commented on. No relapse energy; she is tired and funny and a friend.

---

#### `dani_quiet` — "No Drawer" · **TIER-1** (Dani; the first anchor at full pull)
**Location:** Dani's room, Briscoe 5 · **Time:** Sat Nov 7 · 9:15 PM to 11:05 PM · **POV:** wes · **Target:** 900
**Purpose.** She asked for the hands. He brings them and nothing to say with them. She gives him the thing she has to give, which is a room where nothing is required. It is real and it is not enough to get a word out of him, and she can tell.
**Beats.**
1. String lights, a euchre deck, two-handed. He plays like a man reading a menu. She sees the wrist on the first trick. She deals the next hand before she says anything. **"You lost your tenure."** **Choice `e8m8_wrist`.**
2. His hands (twine-cut on `took`). **"I want the hands."** He gives them to her across the cards. She turns them over like something that came in the mail. "They're here. You ain't." "I'm here." "You're in the room. That's different. I looked it up."
3. She does not push and does not make it a test. She puts his head in her lap and lays out solitaire on his back, narrating the cards in the desk voice ("Red seven's looking for a black eight. Black eight's not picking up. Typical"). It is tender and it is funny and he almost sleeps.
4. What she says to the back of his head, once, in the weather voice: "My dad went quiet in January. Nine months I been living with a guy who's in the room. I know what it sounds like. I ain't scared of it. I just know I can't get in there with a crowbar." A card. "So I'm not gonna try. I'm gonna sit here till you come out. That's what I got."
5. 11:05: "Go sleep in your own bed. You're thinking so loud Kristen's gonna knock." At the door: "Text me a word in the morning. Not that one."
6. He goes down one flight. He does not look at his wrist on the stairs. He is in his own bed by 11:20.

**Choice `e8m8_wrist` (minor, hidden ◆).**
| Option | Tag | fx | Result |
|---|---|---|---|
| "Tack has it. He took it off me last night. Before I did something." | Truth | flag `wrist:'told'`; `dani.trust` held at cap | "Something like the website." "…Like that." "Did you?" "No." "'Cause of him." "Yeah." She nods for a long time. "I'm gonna buy that hillbilly a pop." Then: **"I said come back the same guy. You came back with a piece off and a guy holding it. I ain't mad. I just don't have a drawer for it."** |
| "Can I not say tonight?" | The wall, honestly | flag `wrist:'later'` | "Okay." Exactly his, pitch and all. "See? I can do it too. Real restful word. I get why you like it." |
| "It's getting fixed." | Lie | `dani.trust` −3, flag `wrist:'lie'`, `daniLiedTo` | "On a Friday night. In a barn." She turns a card over. "Okay." She knows. It is the first lie he has told her, and it now has a date on it |
**Audit hooks.** **No sex; none is attempted or refused.** No Caroline anywhere in the room. **No breakup language**; "I ain't mad" is true. She is not diminished: beat 4 is strength. The scene must leave him in his own bed, alone, before midnight (the call). Do not let narration compare this quiet to anyone else's.

---

#### `cut_sink` — "Receipt" (cutaway) · **TIER-1** (Caroline; Ruth Ann, piece one completes)
**Location:** the Yoder kitchen · **Time:** Sat Nov 7 · 10:05 PM · **POV:** caroline · **Target:** 550
**Purpose.** Bible B: Ruth Ann tells her about Samuel. Caroline gives nothing back and knows it. This is why a phone is in her hand five hours later.
**Beats.**
1. One lamp. The last of four hundred plates. A wall clock that ticks out loud. Ruth Ann with her hands in water that has gone cold, not taking them out.
2. "I had a brother. Samuel. He was three." A fever on a Tuesday. The way of the district was to wait and pray and use what they had. She sat up with him. She felt it climb. Thursday, a hospital in Fort Wayne. "It has a name. There is a shot for it. There was a shot for it then." "The sheet," Caroline says. "The sheet. I've read it forty times."
3. "There was a telephone at the neighbor's. Half a mile. I was fourteen and I could run." "Fourteen," Caroline says. It is not a question. "Fourteen."
4. **"Thank you for telling me."** She hears it arrive on the counter between them like a receipt. Ruth Ann waits, kindly, in the way of a person who has handed over the largest thing she owns and would accept nearly anything back. A small thing. Caroline, who can produce a sentence for any room in America, looks for one in the right denomination and does not have it.
5. "You don't have to give me one. It isn't a trade." "I know." "You don't, quite. But you drove." She dries her hands and goes up.
6. 10:40. Caroline alone with a clock. Her BlackBerry on the oilcloth, face up, no bars. She carries it to the window. One bar.

**Audit hooks.** **[SEALED] "Fourteen" is said twice and never glossed. No sister, no year, no notebook, no hatbox, nothing she "could have said."** The surface reading is a rich girl out of her depth. Samuel's death follows the cast bible exactly (Hib meningitis may be named by Ruth Ann, a nursing student; no blame is assigned to faith in narration). No "sorry" (plant #6 texture). Ends before the call; the call is Wes's scene.

---

#### `cut_vote` — "Two Twenty to Two Fifteen" (cutaway)
**Location:** Read Center lobby · **Time:** Sat Nov 7 · 11:20 PM · **POV:** ensemble (Kasia's eye) · **Target:** 350
**Purpose.** Bible Act III: the House passes health care and Tanner and Bernie scream about it. Their Sept 9 argument, two months on, six inches apart.
**Beats.** The roll call on the lobby TV. It passes, 220 to 215. Bernie, whose father's plant closes in six weeks, wanted it with the abortion amendment and got both; Tanner wanted neither. "It passed by *five.*" "It passed by *three people sneezing.*" They are standing closer than anyone stands to argue. Neither has noticed. Tanner starts a sentence about what it will cost men like her father and hears where it is going. "I'm sorry." **"Don't be sorry. Be *right.*"** Kasia, on the stairs with her Sidekick: "Get a room. Get a *confessional.*" Tanner goes red from the collar up. Bernie has been keeping score since a radiator; she adds a column.
**Audit hooks.** The vote and margin are real; keep the clock vague ("late"). No real member is characterized beyond the tally. Tanner does not mention Briscoe, a page or a desk.

---

#### `call_three` — "Decorative" · **TIER-1** (Wes and Caroline, 3 of 3: the call)
**Location:** the Briscoe north stairwell, the step above the fourth-floor landing; and a guest room in LaGrange County, by ear · **Time:** Sun Nov 8 · 3:02 AM to 4:33 AM · **POV:** wes · **Target:** 2,200
**Purpose.** §4's E8 row: a 3 a.m. call that doesn't end when the questions do. First game since Oct 4. Second anchor, second pull: *into it.* She asks the one question nobody has asked him, and then she gives him a word with a time on it. **Words only. No confession. Nothing said about Dani, Reid, or what this is.**
**Beats.**
1. 3:02. The phone on his chest. **CORRECTIONS DESK** is calling (`app:'call'`, incoming). It has called once before, for four minutes, about a mother's list. Isaiah is asleep. He takes it into the north stairwell and sits on the stair above four, one flight over the clean square. A stairwell carries; he talks low.
2. "Kincaid." A whisper. "Whitlock. Why are you whispering?" "There's a quilt on the wall. I believe the wall is listening through it." She is standing at a window in her coat because it is the only place in the house with a bar. "The desk is open. I'm establishing that. The desk has never placed a call at this hour and wants it noted." "Noted."
3. **"Off the record."** There is the half-beat before it that there has always been. Thirty-five days since either of them said it.
4. **Her question (fixed).** "I stood in a door on Dunn Street and watched you be still. I've been checking a word for a week and I can't finish checking it from outside. **What is it like. From inside.**" It is not about home. It is not about his hand. **Choice `e8c7_inside`.**
5. **His question. Choice `e8m9_question`.**
6. "That's one each." "Yes." Neither hangs up. "There's no reason to still be on this telephone." "No." "It's long distance." "It's a cell phone, Whitlock. It's all the same distance." "That has not been my experience."
7. **The hour that isn't the game.** Draft it as talk, not summary: the dark ("There's no light out here, Kincaid. None. I have never seen dark that wasn't decorative"). The service ("Four hundred people and nobody performed. I looked. I'm a professional"). The titles on the guest-room shelf, read aloud. A horse somewhere. His end: the stairwell hum; which stair. Lincoln's supplement. He does not say what is one flight below him and she does not ask what stairwell.
8. **A statement, his, unprompted (every road):** "Statement. A friend took my watch off my wrist on Friday night. He's still got it." Silence on the line. "The Hamilton." (She wrote *(not his)* in a notebook in August and was never told whose.) "Why would—" She stops. "That was going to be a question." "I know." "Statement, then. I have never seen you without it. I'd have said it doesn't come off." "It doesn't." "But it did." "Somebody else's hand." A long breath. **"Then I should like to meet the hand."**
   - If `ledger:'asked'`: his second statement, here: the original page is gone; one photocopy; the bookkeeper says to tell her they left the holes. "Received." Then, low: "She said to tell me." "She did." "…Received."
9. The barn, sideways. "Is the desk permitted to ask whether you're in one piece? It isn't about home. It isn't about your hand." "It's close to both." "It is very close to both." "One piece." **"Good."** (The word from the fire stairs. Do not underline it.)
10. **3:40. The honk.** He gets it out of her with the quilt, or the shelf. It is the loud one, the Thanksgiving one, in a house full of sleeping Mennonites. She claps a hand over it. "Oh my God. I've woken a *county.*"
11. 4:28. A light under her door; boots on a stair. "Someone's *up.* It's half past four. Is that legal?" "Midnight to six. No." "I have to go." She does not go. **"Statement. I have typed 'the desk is closed' some thirty times. I find I can't say it. I'm not going to be the one who says goodnight. You'll have to hang up on me."** He doesn't. "Kincaid." "I'm counting to three." "Whose three?" He gets to two. She steps away from the window. *Call ended. 4:31 AM. 1:29:04.* Nobody said goodnight.
12. `phone` sms, CORRECTIONS DESK, **4:33 AM:** ***Correction: On Oct. 25 this desk described Mr. Kincaid as "careful." The word is "safe." The desk has checked. The desk is closed.***
13. He reads it on a stair with nothing on his left wrist, forty-eight hours after a barn, one week after a website. He reads it twice. He does not reply. He has never replied to a goodnight.

**Choice `e8c7_inside` (major).** Prompt: *"What is it like. From inside."*
| Option | Tag | fx | Result |
|---|---|---|---|
| "Clear. It gets very clear. Everything turns into a list. It's the best my head ever works. That's the part I don't like." | The truest | flag `inside:'clear'`; `wes.temperFloor` −1 (min 0; an OTR truth); `caroline.trust` held at cap | A silence. Then the dodge she owes herself: "That's the best description of a deadline I've ever heard." Then not a dodge: "I asked because I was told to take it seriously. I do. I wanted to know what I was taking." **(Seeds E10: the "during.")** |
| "Like holding a door shut. With your whole back." | True, the effort | flag `inside:'door'` | "From the door I stood in, it didn't look like effort. It looked like the opposite." "It's supposed to." "Then it's very well made." |
| Forfeit. | Forfeit | flag `inside:'forfeit'`; `caroline.tension` held | "Then I write one and you sign it." She dictates, and he can hear her enjoying the commas: *Correction: Mr. Kincaid has been described as "still." He is, in fact, loud. It is merely on a frequency this desk does not yet receive.* "Signed?" "Signed." "*Yet* is doing a great deal of work in that sentence." "I know what it's doing." |
`log`: "Sunday, 3:02 AM. A stairwell. The desk called."

**Choice `e8m9_question` (minor).** Prompt: *One question. Not Reid. Not home.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "Why did you call?" | Why | flag `q8:'why'` | "Because a person told me the truest thing I have been told in a kitchen, tonight, and I gave her a receipt. And I stood at a window and thought: there is one person I've ever paid in full. I wanted to find out whether the line still worked." |
| "What did you see today? In order." | The record | flag `q8:'saw'` | She gives it in order, because he asked in her own form: the benches, the hats on pegs, a coffin a nephew built, no flowers. "I was the only person in the building wearing something that was for other people to look at. I've never been so comfortable. I'd like to know what that says about me and I'm not going to ask you." |
| "What's the word?" | The word | flag `q8:'word'` | "That's a question about the desk's unpublished work." "It's allowed." "It is. It's checked. I'm not going to say it. I'm going to *send* it. I want it to have a time on it." |
**Engine.** `otr.played` +1 (5). Flags `calledAtThree: true`, `wordSafe: true`. The call is `app:'call'` with a duration line; the 4:33 text appends to the CORRECTIONS DESK thread.
**Needle-drops.** None. A stairwell hum; a wall clock on her end, if anything.
**Audit hooks.**
- **She places the call.** He initiates nothing and sends nothing after. Rule four holds on both sides; the two near-questions are caught aloud by the person asking.
- **No touch is possible; no "Wes"; no "sorry"; no "I miss" or "I wish"; no Dani by name; no Reid.** Samuel is not told to him (it is Ruth Ann's). She says "a person."
- **"Safe" is a word about him, on the record, with a time on it. It is not a statement about her feelings and nobody in the scene treats it as one.** Narration does not weigh it. The beat is a bare wrist and a second reading.
- [SEALED] plant #1's half-beat before "off the record" is texture and unexplained. "Good" is plant #7's word and is not flagged.
- "I should like to meet the hand" is the seed of Caroline and Tack (E9, the bunker). She does not ask why the watch came off.
- The call is long because neither ends it; **do not summarize the middle** (DECISIONS: primary intimacy is dramatized). About a third of the scene is beat 7.
- He is alone in a stairwell. He left Dani's room at 11:05 at her word. Nothing in the staging has him leave a bed to take this.

---

#### `cut_wall` — "Informative" (cutaway) · **TIER-1** (Ruth Ann, piece two)
**Location:** the Yoder house, the room next to the guest room · **Time:** Sun Nov 8 · 4:34 AM · **POV:** ruthann · **Target:** 350
**Purpose.** DECISIONS: Ruth Ann notices more of Wes and Caroline. She has just learned what her roommate could not give her. Through a wall she hears it given.
**Beats.**
1. She has not slept; grief does not let you. She is in the bed she had at fourteen, with a sister breathing in the other one.
2. Through the wall, since the clock struck three: a voice. Low, then not low. Her roommate's, in a register she has not heard in ten weeks of sharing eleven feet of floor with her. Not the one for the building. Not the one for the telephone on Sundays. A third.
3. At twenty to four, **the laugh.** The whole of it. She had heard a piece of it in a kitchen that afternoon and thought that was the size. It wasn't.
4. The clock strikes the half after four as it stops. She counts things. It is an hour and a half.
5. She had stood at a sink and thought the girl had nothing in her to hand back. She lies and understands that the girl had it, and where it is kept. She is not hurt by this. She turns it over the way she would a fact about anatomy.
6. Her father's boots on the stair. She gets up to help with breakfast. She will say nothing in the car. She cannot lie, and nobody is going to ask.

**Audit hooks.** She hears a voice and a laugh, **no words and no name.** She does not know who is on the telephone; she has a guess and narration does not state it. She does not act (DECISIONS: neither acts in S1). This is the piece that, months from now, is why she keeps a talking stage a friendship; **do not foreshadow that.**

---

#### `watch_back` — "Watch Check"
**Location:** Lambda Nu kitchen · **Time:** Sun Nov 8 · 8:40 AM · **POV:** wes · **Target:** 800
**Purpose.** The title. Tack hands the watch back and, as the cast bible promises, tells him the truth afterward. "Okay," the *you're right* one. The phrase the house has been using as a joke is said once by a friend and means what it means.
**Beats.**
1. Teo's kitchen: the rota, the date-shelved walk-in, eggs. Coffee made for two. Wes has not spoken to Tack since a porch at 12:40 on Saturday morning and does not speak now. `phone`, to Dani, 8:31: **here.** / *there he is.*
2. Tack sets a folded dish towel on the table and the Hamilton on the towel. "I wound it. Twenty. I counted you once."
3. The truth, plainly. **"You were reaching for it. Right hand. You know you do that?"**
   - `knowsTell6:'denny'`: "I found out yesterday." "Who told you?" "My uncle. My grandfather did it." Tack takes that in. "Runs in a line, then. So does mine. Good. Then I ain't got to be the one."
   - `knowsTell6:'self'`: "I worked it out on the phone yesterday. With somebody." "Good. Then I ain't got to be the one."
   - unset (`steps`): "No." "Well. Now you do."
4. Canon, verbatim: **"You weren't angry. You were happy. I know that face. Don't lie to me in my own house."** Then the part that makes it bearable: "It ain't a bad man's face. It's a man who found the one room in his head where everything's simple. I got one. Mine's got sand in it."
5. What Tack saw and timed: "Brickman went to that truck at 8:05 and 9:28. First time he come back and put a blanket on the boy. Second time he come back and took it off. I don't know who's on the other end of that phone. Somebody is."
6. Wes buckles it. It is warm from a breast pocket. **"Okay."** "Which one's that?" "The one where you're right." "I'll take it. I don't get many."
7. **"Watch check."** Tack, quietly, not as a drill and not as a joke. **"On."**
8. Drew comes in with the clipboard and his fact, because the chair asked for one with a date on it: the arrears figure Zeta quoted "to the dollar" in August matches a draft that existed in exactly one email, sent **Fri Aug 14** to the executive board. Four recipients: the chair, the treasurer, the house manager, the pledge educator. "I'm one. I'd bet the clipboard it isn't Colin. And Tack can't open an attachment." "I can't," Tack says.
   - On `cole:'listened'` this is the second source for something Wes already has ("the bench"). He thinks *two sources* in somebody else's voice.
   - Otherwise it is the first, and the truck makes it two.
9. Wes asks where Brick is on a Sunday. Drew: "Unloading the truck behind Kilroy's. He does it for an alum. Why?"

**Audit hooks.** The watch is back on by 8:50 AM Sunday and stays on. "Happy" is Tack's word, said once. Nobody in the kitchen knows any history. Drew's fact is a date and a recipient list, not an accusation; **Wes goes alone.**

---

#### `kilroys` — "Same Bench" · ★ FORK 2
**Location:** the alley behind Kilroy's on Kirkwood · **Time:** Sun Nov 8 · 1:30 PM · **POV:** wes · **Target:** 1,200
**Purpose.** The mole is Brick. Wes's house is not clean. And the question the whole season asks, in miniature, is put in the hands of an eighteen-year-old: what do you do with a thing once you can handle it?
**Beats.**
1. A box truck, a dolly, kegs. The Colts on every screen through the propped back door. Brick in a hoodie with the whistle tucked inside it. He sees who it is and keeps working for one more keg.
2. A factual question, because that is what Wes has: **"Who was on the phone at nine twenty-eight?"** "My cousin. At Hood." "Your cousin texted Thursday. You told me." Brick lets the dolly down and sits on a keg.
3. **2007.** His own pledge class, the basement on Jordan, a pledge brother who stopped breathing right. Brick, eighteen, drove him to Bloomington Hospital at three in the morning and told the triage nurse the boy had been drinking alone in his room and he'd found him. "I lied to a nurse to keep our letters on the wall. He lived. He sells insurance in Fort Wayne. He sends a card."
4. The bench. "Four o'clock. I'm sitting there. Guy sits down next to me with a kid holding his wrist. Zeta sophomore. He'd heard me at the window. He says, *Rough night.* I say yeah. He says, **'Same bench, huh.'** That's all he said to me for two years."
   - With `drewTold2007`, Wes completes it himself: "Who drove the kid with the wrist?" "Garrett did. Four in the morning. He's the only one in that whole house did the right thing that night, and he's eaten off it ever since."
5. August. A text. The arrears. Then the roster. Then the national's letter, read off the chair's desk. "Then you. He wanted to know what it takes. I told him for a month: nothing. Kid's a golden retriever. Thursday he says, *not him. Try somebody he likes.*" "I put a blanket on Sullivan at 8:40 and I took it off at 9:35 because a guy sent me three words."
6. "And then I saw your face, Kincaid." (On `brickSawSmile:false`: "And then Tackett's got your watch in his fist and you're looking at me like I'm furniture.") "Eleven years of rugby. I never backed up from anybody."
7. The line, verbatim: **"They own us too, Kincaid. Same bench."** Who *too* is: "Their own. Your church kid. Halloran, that guy's owned six ways and smiles about it. And me. And I'm in your house."
8. He is exhausted and almost relieved. "I'll tell Colin. I'll pack tonight. Or you tell me what you want. I'm asking you. I can't find the bottom of this either." **Choice `e8c8_brick`.**

**Choice `e8c8_brick` (major ★ FORK 2).** Prompt: *He's asking you. Nobody has ever handed you one of these before.*
| Option | Tag | fx | → |
|---|---|---|---|
| "You tell him. Today. I'll stand there while you do." | The house | flag `brick:'told'`; `lambda.standing` −2 (bible: +3 by E10); `lot.odds` −1; `colin.bond` +1; `drew.bond` +1 | `brick_told` |
| "It stops. Now. You tell him you're done, and nobody in the house ever hears it." | Bury it | flag `brick:'buried'`; `wes.want` −2; `wes.temperFloor` +1; `lot.odds` +1; `drew.bond` −1 ◆ | `brick_buried` |
| "Keep answering him. You say what I tell you to say." | Use it | flag `brick:'used'`; `wes.want` −1; `wes.temperFloor` +1; `lot.odds` +2; `nora.trust` −1 ◆ | `brick_used` |
`log`: "Sunday, behind Kilroy's. Same bench."
**Audit hooks.** Brick confesses because he is asked a question he cannot answer and because he has been waiting to be asked. He is not excused. **Strickland is named here for the first time in the episode**, by Brick, as "Garrett." Brick still knows nothing of April 2008 beyond what a website said. On `buried` and `used`, **narration must not name Ellen, a kitchen in Carmel, or 2008**; the rhyme is in the furniture of the sentence, as in E7's LEVERAGE option. The 2007 pledge brother is unnamed and alive.

#### ★2 BRANCH — `brick_told` — "The Chair"
**Location:** Colin's room, Lambda Nu · **Time:** Sun Nov 8 · 4:00 PM · **POV:** wes · **Target:** 800
**Beats.** Colin, Drew, Brick standing, Wes by the door as promised. Brick says all of it himself, in order; it takes four minutes. Colin takes off the reading glasses he does not need. "The chair—" He stops. **"No. Kurt. Sit down."** Drew: "So the fact had a date on it. August fourteenth." Brick mentions the national's letter, and now the chair owes one: **"The national has given this house until January to cure its arrears or surrender its charter. I've known since August. I told myself I was protecting you. I was protecting the chair."** Two secrets come out in one room and the room is lighter and poorer. Rulings: Brick is relieved as pledge educator and stays a brother ("You will be in this house when it stands or when it falls. That's the sentence"). **Tack has the pledge class.** ("I did a pledge period." "We know, Sergeant.") And: "The 2007 matter is the house's to answer for. I'll write the national myself. Before somebody across the street writes it for us." Drew, at the door, to Wes: "Generous I'd have to pay back. That wasn't generous either, was it." "No." "Good."
**fx.** `houseKnowsBrick`, `colinToldJanuary`, `tackPledgeEd`. Guts Strickland's 2007 lever (E10 Offer loses a term).

#### ★2 BRANCH — `brick_buried` — "Handled"
**Location:** the alley; then the Lambda Nu kitchen · **Time:** Sun Nov 8 · 1:50 PM; 4:00 PM · **POV:** wes · **Target:** 800
**Beats.** Brick types it on the LG with his thumbs and shows the screen before he sends: *im done. dont text this phone.* "He'll burn the charter." "Then he burns it. Not with our help." "I owe you." "You do not owe me anything. You owe Sullivan." In the kitchen Drew is drying. "Find your fact?" **"No."** It is the first lie Wes has told Drew, who told him about 2007 because he stood up "for the record." Drew: "Okay." It isn't Wes's okay. Wes rinses a pot that is already clean, for too long, the way he watched another man rinse a cup in October. It is handled. He knows the furniture of the word.
**fx.** `brickSecret` (kept alone); Strickland's 2007 lever is intact and Brick is exposed to it (E10).

#### ★2 BRANCH — `brick_used` — "Ours"
**Location:** the alley; the cab of the Ram · **Time:** Sun Nov 8 · 1:50 PM · **POV:** wes · **Target:** 800
**Beats.** He dictates. "Tell him the barn was nothing. Six hours, a sick kid in a tank, and I carried bales. Tell him there's nothing there." "That's a lie." "Yes." "He'll buy it. It's what I told him for a month." Thumbs on the LG. Then Brick, not looking up: "What am I now?" "You're the bench. You're just ours." **"That's worse, Kincaid. You know that's worse."** "Yes." Nobody else is told: not Colin, not Drew, not Tack. Wes walks back up Kirkwood running a source, and it does not feel like journalism.
**fx.** `brickDouble`; Strickland's read of Wes is deliberately wrong (E9: tier modifier −1; he baits a man he has been told has no trigger).

---

#### `cut_nonny` — "Mailed" (cutaway) · **TIER-1** (sealed-aware; plant #15)
**Location:** the Saab, southbound; then the Kroger on Third · **Time:** Sun Nov 8 · 4:20 PM; 6:15 PM · **POV:** caroline · **Target:** 750
**Purpose.** Plant #15. A declined card. The girl who said "it's only money" on Wednesday.
**Beats.**
1. Dust on the Saab to the windows. Ruth Ann in the passenger seat with her eyes shut and her hands folded, which is not the same as asleep. A radio station out of somewhere small (needle-drop).
2. The BlackBerry: **NONNY**, the coach-house landline, Sunday at the usual hour. Crisp, amused, eighty-one: "Your mother tells me you've been driving farm girls about the countryside." "One. She's asleep." "Good for you. Lavinia drove an ambulance."
3. Verbatim, no gloss: **"And have you written to your sister?" "Every month." "I didn't ask if you'd *mailed* something, Caroline."** The inside of her left cheek. "It's four twenty-two, Nonny, and I'm on a state road." "So you are. Drive, then. Pearls go with everything."
4. Ruth Ann's eyes stay shut. Caroline drives exactly the limit for eleven miles.
5. The Kroger, 6:15. A basket for the room: $41.17. The card is declined. She smiles at the cashier like a hostess whose caterer is late and hands it over again. Declined. Her face is pleasant over it. Ruth Ann unzips a pouch of twenties ("for the gasoline. He wouldn't let me say no") and pays. "I'll—" "You drove."
6. `phone` sms (owner: caroline), DAD, 6:31 PM: *Kiddo, small mixup at the bank. I'll take care of it. Use the other card till Tuesday. Love, Dad.* She reads *I'll take care of it.* She has heard him say it at the head of a table for eighteen years. She had said, four days ago, in a lobby, *It's only money.* She puts the phone away and carries the bag.

**Needle-drops.** John Mellencamp, "Small Town" (1985), a small station, the road home.
**Audit hooks.** **[SEALED] #15 is verbatim, unexplained, and never referred to again in E8.** Surface reading: a grandmother who nags. No name for the sister. Ruth Ann hears one half ("Every month") and it is not marked as a piece. The store name is unverified (bible §10 item 4): "the Kroger on Third" or "the grocery on Third." No narration about where the money went; no Halloran, no trust, no Jim Kincaid.

---

#### `desk_hour` — "Two" · **TIER-1** (Dani; what she sees in E8)
**Location:** Briscoe Center Desk · **Time:** Sun Nov 8 · 6:45 PM · **POV:** wes · **Target:** 900
**Purpose.** DECISIONS: Dani keeps seeing it, unsaid, with more each episode. E7 gave her the hands. **E8 gives her the hour:** the night he had eleven words for her, he had ninety minutes for a telephone. She learns it because he tells her, and he tells her because that is who he has been with her since a gyro went cold. She counts it. She does not say what she is counting.
**Beats.**
1. Sunday desk. Peppermints. The binder locked in the back office now; the space where it sat is a cleaner rectangle on the laminate. "There it is. Tenure reinstated." She taps the crystal.
2. Small real things first. Okafor wants her Tuesday at ten "about the incident note." Trevor has a new sign (BINDER IN BACK ASK CLERCK). And: "My ma wants to know are you a turkey person or a ham person. Don't read into it. She asks the mailman." "Ham." "Wrong." (First mention of a holiday and a family table. It is a joke. It is also the first plank of December.)
3. **Choice `e8c9_hour`.**
4. On `told`: the peppermint stops against her teeth. "An hour and a half." "Yeah." "About what." "A funeral. How dark it is up there. Accounting." All true; the rest is not his to quote. "You picked up at three." "Yeah." "You sleep like a dead guy. I called you at two once in September and your *roommate* answered." A beat. **"And last night you had about eleven words for me. I counted. I ain't proud of it."** "Dani—" **"No. Hey. No. You told me. You always tell me. That's the deal, and you keep it, and I'm not gonna punish a guy for keeping the deal."** Below the edge of the desk, where he cannot see, her hand does something. **"That's two."** "Two what?" "Nothing. Sign for a package." "I don't have a package." "Sign anyway. Three times. For security." He signs. She is smiling. It is a real smile and it has arithmetic in it.
5. She gives him a peppermint and sends him to eat. When he is on the stairs she opens the back office, takes out the binder, and reads one line in her own printing: *Guest: C. Mahler. Host: W. KINCAID.* Then she turns back three weeks to a line in someone else's hand, very small: *C. WHITLOCK. In 9:41. Out 9:43.* She shuts it. (This last beat is the only sentence of the scene outside Wes's sight; write it as a `beat` block in the scene's final lines, or cut it if POV discipline wants it gone.)

**Choice `e8c9_hour` (major, hidden ◆).** Prompt: *She asked for a word this morning and got one. There was something else this morning.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "Caroline Whitlock called me. Three in the morning, from her roommate's family's place. We talked till four-thirty." | Tell her | flags `hour:'told'`, `daniKnowsHour`; `dani.trust` held at cap | Beat 4 in full. Nothing is taken from him for it. Something is added to a count |
| Say nothing about it tonight. | Not yet | flag `hour:'held'`, `hourOwed` ◆ | The scene is warm and short. In E9 she borrows his phone to save her minutes, and a call log is a kind of binder (`dani.trust` −2 there, and the date is hers) |
| "She called late. It was about the page." | Half | `dani.trust` −2, flag `hour:'half'` | "At three." "Late." "…Okay." She does not believe the *about.* On `ledger:'asked'` it is half true, which is the worst kind |
`log`: "Sunday, the desk. You signed for a package three times."
**Audit hooks.** **No breakup language. No accusation. She does not say Caroline's name back.** She does not say what "two" is; the reader has `cut_gyros` and can count. "The game" and "off the record" are never mentioned to Dani (rule eight; it is also not his to explain). He has done nothing wrong and the scene must not make him grovel. The holiday line is light. **The line "You don't look at me like that" is still held** (10.F #108).

---

#### `teddy_sun` — "Box Score"
**Location:** Briscoe 4 North, their room · **Time:** Sun Nov 8 · 7:30 PM · **POV:** wes · **Target:** 650
**Purpose.** Bible C. An eleven-year-old's innocence takes a father's legend apart on speakerphone, and the son hears.
**Beats.**
1. Speaker, because Teddy requires it. Wisconsin in three acts ("We scored last and they just *kept the ball,* Wes. They didn't even try to score. That should be illegal"). Then: "I looked up Isaiah's dad. For my sign for the Bucket. **There's no Booker on the '87 team. I checked the whole roster. There's no Booker on any team.** Is it a different Booker?"
2. Isaiah, four feet away with a box score of his own, hears every word. Ellen takes the phone: "Teddy, go set the table." Then to Wes, evenly: "Are you eating?" Jim: "How's the grip?" Nobody on the call mentions a website. Nobody on the call mentions a barn. "We'll see you the twenty-fifth."
3. After. Isaiah, to the ceiling: "Warren Central, 1987. State runner-up. He's been saying IU so long I think it's true in there." A while. "I've known since I was twelve. I been saving him the trip." **Choice `e8m10_thanksgiving`.**

**Choice `e8m10_thanksgiving` (minor).**
| Option | Tag | fx | Result |
|---|---|---|---|
| "You want me to drive you home for Thanksgiving?" | Drive | `isaiah.bond` +1, flag `thanksgiving:'drive'` | "Wednesday. Yeah. Then you're gonna meet him, and he's gonna tell you about the '87 team, and you're gonna say *yes, sir.*" "Yes, sir." "See, you're a natural." |
| "Come to Carmel." | Invite | `isaiah.bond` +1, flag `thanksgiving:'carmel'` | "I seen four of y'all at once. It was a weather system. …Ask your mama first. Then ask me again." |
| Say nothing. Sit with it. | Sit | flag `thanksgiving:'none'` | Isaiah prays for his father by his whole name, and for Teddy, "who checked." |
**Audit hooks.** Ellen and Jim do not say anything about the rumor on a speakerphone with Teddy in the room; **Teddy knows nothing** (cast bible). No real 1987 player or staff is named or implied. Reggie is not mocked.

---

#### `cut_jrd` — "Principal Office" (cutaway) · **TIER-1** (Caroline; Whitney, piece two)
**Location:** Read Center, the second-floor lounge · **Time:** Sun Nov 8 · 10:40 PM to 11:57 PM · **POV:** caroline · **Target:** 550
**Purpose.** Bible B: she traces JRD Holdings to an address she knows by heart. The third thing in three weeks she has run back to one family. And a goodnight sent with that on the screen.
**Beats.**
1. The lounge TV: the season finale of the show about advertising men that she and Reid dressed as eight days ago. She is not watching it. Whitney is, from the good end of the couch.
2. The Indiana Secretary of State's business search. *JRD HOLDINGS LLC.* Formed October 2009. A registered agent on the courthouse square whom she has never heard of. Then the line under it: **principal office address.** A suite number on a street in Winnetka, Illinois. She does not need to read to the end of it. She has written that address on cream envelopes with a fountain pen every December since she was twelve, from her mother's list, under a name.
3. She copies it into the notebook under two names she copied on a Tuesday in October. A page. A lot. A note. One family.
   - If `ledger:'held'`: her inbox, a reply to a records request she filed in October: *no responsive record located (guest log, Oct. 8-9, p. 41).* She works out who has known since Monday. (`caroline.trust` −1.)
4. Whitney, during a commercial, sees a girl write an address without looking at a screen. On the legal pad, later, upstairs: *Sun 11/8. Saab in 4:05 w/ roommate. Dust to the windows. Not Chicago. Not Zeta. (Sat tailgate: R. alone, with his father's bank.)* She was at that tailgate. She was kind to Reid at it. That is all she did.
5. **11:57 PM.** With the address on the screen she types four words and sends them: *The desk is closed.*

**Audit hooks.** She tells no one, and **Wes is not told in E8** (E9). An Indiana LLC needs an in-state registered agent, so the address she recognizes is the *principal office*, not the agent's (logged in 10.G). Halloran is not named in narration; "under a name" is enough, and the audience has it. The show on the TV is not quoted. Whitney and Wes exchange no words, in E8 or in S1.

---

#### `tag_bench` — "Sticky Note" (the cliff)
**Location:** behind Kilroy's; then the Zeta Chi second-floor hall · **Time:** Sun Nov 8 · 11:50 PM · **POV:** ensemble · **Target:** 350
**Purpose.** The bible's tag, with the first line fitted to the fork.
**Beats.**
1. Brick on the back step with the LG at his ear, his breath showing.
   - `told`: **"He knows."** A beat. "They all do. I told them myself."
   - `buried`: **"He knows."** A beat. "I'm out. Don't call this phone."
   - `used`: **"He knows—"** A beat, and then exactly what he was told to say: "—nothing. Six hours. I had a sick kid in a tank and he carried bales. There's nothing there."
2. The other end, pleasant, unhurried, on every road: **"Then Saturday's going to be fun."**
3. Cut. A second-floor hallway with a runner carpet and a row of closed doors. A radiator with ten composition books stacked on it: the pledge diaries. One is open to Wednesday. Strickland in a quarter-zip, capping a pen. (How he got here is not explained in E8: Reid, sunny, mentioned at dinner that he saw Mahler coming out of Briscoe on Wednesday, "visiting the church kid, probably." The diary says he was at McNutt.)
4. He peels one sticky note off a pad and presses it to a closed door at the end of the hall with his thumb. **MAHLER.** He straightens it. He goes downstairs. The camera stays on the door and does not go through it.

`end` summary: *Seven days. Page forty and page forty-two. For the money. A Mahler at the desk. A cap on the arm of a couch. The blinds up. Legal until 11:41. An hour and twenty-nine minutes. The word is "safe." Same bench.*
End card: ***"It's legal."***
**Audit hooks.** **[SEALED] The door is not named, numbered or opened. The word "Library" does not appear.** Strickland's "Saturday" is unexplained (it is IUDM's Saturday). Reid supplies a fact without knowing it is one; he is stage 2 and no further. Tanner told Strickland nothing this week.

---

## 5. CARRY-FORWARD (what E8 hands to E9, E10 and December)

| Flag / stat | Set by | Pays |
|---|---|---|
| **`pageGone`**; three paper collars in Dani's dated envelope; the complete inventory is Wes's photocopy, Caroline's handwriting, the collars | `cold_open` | E10 Offer: "page 41 and every copy." E9: Okafor, Tue Nov 10. Dani has reported a loss and concealed a copy: her job is now tied to what Wes does with the paper |
| `okafor` ∈ {asked, offered, copy}; `post` ∈ {door, deflect, hand} | `cold_open`, `dock_mon` | December: what she can say he never did. On `deflect`, "you got polite" is the first item she lists |
| `nora8` ∈ {asked, short, called}; Nora knows it is in print and "old" | `post_mon` | E10 darkroom; E9 Nora's text to Caroline |
| Question nine, unread no longer; **the form is due Mon Nov 9** | `chapter_nine` | **E9 cold open or Act I: he answers it** (10.G). E10 Offer: "answered no" |
| `wc` ∈ {on, silent, asked}; "watch check" said by Tack and answered "On" | `chapter_nine`, `watch_back` | E9: the phrase is said once more, on a staircase, by someone who means it |
| `isaiahAsked`; treadmill "most likely benign," **tilt-table in December**; `thanksgiving` ∈ {drive, carmel, none} | `lights_mon`, `treadmill`, `teddy_sun` | E9 (he is on the dance floor under instructions; no 4 a.m. scare). E10 Wednesday: Warren Township, or an eighth chair in Carmel. S2: the test |
| **Dani can stay** (the grant; Ray's letter); she has told no one; `askedDrawer` ("Ask me at Thanksgiving") | `cut_fafsa`, `dani_day` | E10: the letter in her coat pocket; on `askedDrawer` he asks and she tells him she is back in January, not why. **December:** she is not leaving school, so ending it means seeing him every day; that is the cost she chooses |
| `ledger` ∈ {code, asked, held}; `carolineKnowsGone`; `false` ∈ {stood, asked, genre}; the signed correction (public option) in his book | `wells_four` | E9: what her draft can stand on. E10: "every copy" includes her notebook page. `genre` and `held` are the only places `caroline.trust` falls this episode |
| **The quorum**: Tuesdays are three chairs, by her rule | `lights_mon`, `wells_four` | E9 Tue Nov 10; holds until January. Lincoln as wire service (he reports memos, not people) |
| `cole` ∈ {listened, rumor, closed}; `coleAccount`, `benchTip`; **Guest: C. Mahler. Host: W. KINCAID. Wed Nov 4** in the binder; `cole.thaw` −5 to +1 | `desk_mahler`, `landing_cole` | **E9: MAHLER on a door; Cole hauled up a staircase.** On `listened`, Wes knows exactly what is being done to the one Zeta whose conscience worked, and that a binder entry with his own name as host helped. E10: Cole as go-between to Owen (needs thaw ≥ 3 after E9) |
| Tanner saw and did not report | `desk_mahler` | E10 C: he comes to Wes's door |
| `fortHood` ∈ {followed, space, maggie}; "Bobby" said once (followed) | `fort_hood` | E9 Veterans Day, Wed Nov 11: go / stay / the bunker. Caroline's "What did it smell like?" |
| Whitney's pad: *10/5, 11/5*; ink on a finger; *Sat tailgate: R. alone*; an address written without looking | `cut_hour5`, `cut_jrd` | [SEALED] S2+. E10: her one-item list. **Nothing with Wes in S1** |
| Bernie refused; Caroline's card declined; "I'll take care of it" | `cut_bernie`, `cut_nonny` | **E9: the money fight** (Bernie does not know the card declined; Caroline cannot say it) |
| `eyes` ∈ {followed, said, asked}; "This stays. It's got tenure." "Come back the same guy." | `dani_day` | E9: the watch is off again, and she sees who hands it back (10.G). December: "the same guy" |
| **`barn` ∈ {took, quit, watch}; `watchHeld`; `brickSawSmile`; `teoSawSmile`; `quitRefused`** | `barn`, `truck_back` | **E9 tier:** `brickSawSmile` +1 to T at the trigger (Strickland knows what to bait and how far it goes); `took` −0; Tack on the porch has done this once and follows across Jordan (−1, bible). E9: Tack's hand is not there the second time |
| `sully` ∈ {hannah, kept, push}; `sullyHelp` | `truck_back`, `forest_steps` | E9: Sully is using again by IUDM on every road (Juice's franchise). On `hannah` she is the one who notices first, on the medical team |
| **`sat` ∈ {denny, hartsock, steps}; `denny`; `knowsTell6` ∈ {denny, self, unset→tack}; `hartsockStanding`** | ★1 | E9: `denny` −2 to T (bible); choice 5 "Put it somewhere." `hartsock` −1. `steps`: `wes.want` 8; the fade is named by Isaiah in E9. Long game: Denny wants to shake Tack's hand |
| `wrist` ∈ {told, later, lie}; `daniLiedTo` | `dani_quiet` | December: on `lie`, the breakup has one dated lie in it (Sat Nov 7) and she says the date; on `told`, "I don't have a drawer for it" comes back |
| **`calledAtThree`; `otr.played` 5; `inside` ∈ {clear, door, forfeit}; `q8`; `wordSafe`; "I should like to meet the hand"** | `call_three` | **E9: she has said "safe" before she has seen the quiet. The staircase is where the word is tested, and she keeps it.** E10 porch: his true thing ("the during") grows from `inside:'clear'`; the 3 a.m. correction can quote "The desk has checked." |
| Ruth Ann: Samuel told; a receipt; **an hour and a half through a wall, and the laugh**; "I was already afraid of him" | `cut_lagrange`, `cut_sink`, `cut_wall` | S3-S4: why she keeps it a friendship. E9-E10: one piece each, no action |
| **`brick` ∈ {told, buried, used}**; `knowsBrick`, `knows2007Bench`; `houseKnowsBrick`, `colinToldJanuary`, `tackPledgeEd` / `brickSecret` / `brickDouble` | ★2 | E9: Brick tells them where Sully went (`told`), says nothing (`buried`), or walks across Jordan with Wes (`used`). **E10 Offer:** the 2007 term is dead on `told`, live on `buried`, and on `used` Strickland has been lied to about the temper since Nov 8 |
| **`hour` ∈ {told, held, half}; `daniKnowsHour`; "That's two."** | `desk_hour` | **The road to December.** Filed: a coat collar (Oct 17); the hands (Oct 25); a draft (Oct 31); two syllables on Kirkwood; **an hour and a half at three in the morning (Nov 8).** On `held`, E9's call log |
| "Turkey or ham" | `desk_hour` | E10: the Saturday after Thanksgiving in Merrillville; a December date in Carmel |
| Plant #15 laid; #11 recurred | `cut_nonny`, `cut_hour5` | [SEALED] S2 |
| JRD Holdings' principal office is an address Caroline has written on Christmas envelopes | `cut_jrd` | E9: whether and how she tells Wes (a statement). E10 Offer: "JRD forbears until June" is a term she can now source |
| **MAHLER** on a door; "Then Saturday's going to be fun." | `tag_bench` | E9 Act III |

**Stat envelope after E8 on this save.** `caroline.bond` 10; `tension` 10; `trust` 7-10; `ledger` 2; `dani.bond` 10; `dani.trust` 4-10 (the `lie`, `deflect`, `half`, `copy`, `code` deductions can stack); `wes.exposure` 9 (cap); `wes.temper` returns to floor; **`wes.temperFloor` 0-4** (`closed` +1, `kept` +1, `buried`/`used` +1; `denny` −2, `hartsock` −1, `clear` −1); `wes.want` 6-10; `wes.asks` 3-8; `hannah.bond` 10; `tack.bond` 9-10; `teo.bond` 6; `sully.bond` 3-8; `isaiah.bond` 5-8; `colin.bond` 7-8; `drew.bond` 2-4; `brick.interest` 5-6; `cole.thaw` −5 to +1; `case.owen` 9-10; `strickland.grudge` 8; `reid.radar` 3; `lambda.standing` 3-6; `lot.odds` 6-9; `nora.trust` 9-10; `otr.played` 5.

---

## 6. WORD TARGETS

| Scene | Target | | Scene | Target |
|---|---|---|---|---|
| cold_open | 1,000 | | sat_* (one) | 1,300 |
| post_mon | 900 | | cut_lagrange | 800 |
| dock_mon | 1,100 | | forest_steps | 700 |
| chapter_nine | 900 | | dani_quiet | 900 |
| lights_mon | 500 | | cut_sink | 550 |
| cut_fafsa | 500 | | cut_vote | 350 |
| wells_four | 1,800 | | call_three | 2,200 |
| desk_mahler | 700 | | cut_wall | 350 |
| landing_cole | 1,400 | | watch_back | 800 |
| cut_bernie | 450 | | kilroys | 1,200 |
| treadmill | 750 | | brick_* (one) | 800 |
| fort_hood | 1,100 | | cut_nonny | 750 |
| cut_hour5 | 450 | | desk_hour | 900 |
| dani_day | 1,700 | | teddy_sun | 650 |
| truck_out | 550 | | cut_jrd | 550 |
| barn | 2,400 | | tag_bench | 350 |
| truck_back | 750 | | **Any single path** | **≈ 29,750** |
| | | | Off-path written (2 Saturday branches, 2 Brick branches) | ≈ 4,200 |
| | | | **Total to draft** | **≈ 33,950** |

Thirty-three scenes on a path; thirty-seven to draft. Wes POV: 23 scenes, about 24,000 words (81%). Cutaways: 10, about 5,650 (19%): Dani, Bernie, Whitney, Sully, Caroline ×4, the Read lobby, Ruth Ann; plus the tag. **Wes and Caroline, shared page time: about 4,900 words** in a brush (`post_mon`), a table with a third chair (`wells_four`) and a telephone (`call_three`), plus four cutaways to her (2,650). None of it is seen by anyone who hears a private word. **Wes and Dani: about 6,900 words** in six scenes, plus her cutaway. Dramatized intimacy: Wes/Dani about 1,100 inside 1,700. Ruth Ann's kiss, 100 words at heat 1. Caroline/Reid: five BBM messages. If a scene runs long, take it from `chapter_nine`, `treadmill` and `teddy_sun` first; never from `barn`, `call_three`, `dani_day` or `desk_hour`.

---

## 7. ERA AND PHONE NOTES (Nov 2 - Nov 8, 2009)

- **Skins.** As E7. Sully's Razr2 and Brick's LG enV are prose. Denny's Nokia is prose (and uncharged). Nonny is a landline: render her call as `app:'call'` with the contact name NONNY, or as prose.
- **CORRECTIONS DESK thread, in order.** Mon Nov 2, 11:57 PM (the policy; "has not asked") and 11:58 PM (the quorum) · Tue Nov 3, 11:57 PM ("utilize"; Owen County is west) · Wed Nov 4, 11:57 PM, routine (writer's choice; the Series is fair game) · Thu Nov 5, 11:57 PM ("nothing to correct tonight") · **Fri Nov 6, 11:57 PM** ("legal" is not a synonym), sent to a phone in a bucket · Sat Nov 7: **no 11:57** (she is in a kitchen) · **Sun Nov 8, 3:02 AM: an incoming call, 1:29:04** · **4:33 AM: "The word is 'safe.'"** · Sun Nov 8, 11:57 PM: four words. **He sends nothing all episode.** The count of earlier "desk is closed" texts in her beat-11 line should be checked against the stored thread; if unsure, "thirty-some times."
- **Other threads.** Dani: Mon 6:58 AM (*desk. now. dont run*); Fri 9:14 / 10:40 / 11:30 PM; Sat 12:01 AM ("alive"); Sun 8:31 AM ("here."). Nora: Mon 10:02 AM, three texts and a reply. Pledge-class thread: Mon 8:45 AM, "WATCH CHECK lol." BBM (Caroline's phone): Thu, D since 4:12, R at 5:21. Caroline's SMS from DAD: Sun 6:31 PM.
- **Facebook.** Hannah's status (Sun Nov 1, 3:12 PM) and forty-one comments is the episode's one wall. Costume albums are up; nobody is tagged with anyone they shouldn't be. **No relationship-status change this episode.** No photograph of the barn exists: the phones were in a bucket.
- **Jordan Ave Confidential.** The tip stays up all week (Naveen has not deleted it; he does not appear in a scene of his own; he eats facing a wall). Counter: 1,140 on Monday morning. Wes does not learn who runs the site or who sent the tip.
- **Paper this episode.** Three collars of paper in a dated envelope. A risk form with a ninth question. A special-circumstances form and a faxed letter. A problem set with a signed correction on the back. A guest-binder line in Dani's printing. An incident note. A pink citation and a program letter. Ten composition books on a radiator. A sticky note.
- **Clothes and objects to track.** *The watch:* on through Fri 11:40 PM; **in Tack's breast pocket from then until Sun 8:50 AM**; a pale band on the left wrist in every Saturday scene and during the call. *The Carhartt:* in the duffel Friday, on him in the barn. *The fedora:* Teo has had it since Halloween; he returns it without comment in `watch_back` (on the back of Wes's chair), or holds it for E9 if the scene is full. *Dani:* the interview blouse Monday; his T-shirt Friday; the lanyard and the bandana on the bedpost. *Caroline:* pearls at a funeral; a dish towel; a coat at a window; dust on the Saab. *Tack:* the cap leaves his head once (Thursday). *The accounting book:* now holds the photocopy, six pages of Caulaincourt, the risk form, and a signed correction.
- **No** phone flashlight, read receipts on SMS, typing dots, emoji, Instagram, rideshare, or "googling" a person. A state business search is a web form with a results table. A fax is how a letter gets from a dentist's office to a university. The Droid went on sale Friday; Naveen wants one and nobody has seen one.

---

## 8. NEEDLE-DROPS (all released by the scene date)

| Scene | Cue | Release | Note |
|---|---|---|---|
| dock_mon | Lady Antebellum, "Need You Now" | Aug 2009 | an idling car; the song from E5; it leaves mid-chorus |
| chapter_nine | Wilco, "Jesus, Etc." | 2002 | Colin's record before the gavel |
| fort_hood (`space`) | Dwight Yoakam, "A Thousand Miles from Nowhere" | 1993 | through the bunker door |
| dani_day | none (optional: Bruce Springsteen, "Tougher Than the Rest") | 1987 | Ray's; she lets it play |
| truck_out | Kid Rock, "All Summer Long" | 2008 | Brick's radio |
| sat_denny | Bob Seger, "Against the Wind" | 1980 | a shop radio, then the game |
| cut_nonny | John Mellencamp, "Small Town" | 1985 | a small station on the road home |
| cut_jrd | the finale of a period drama, unquoted | aired Nov 8, 2009 | on a lounge TV; not a song |
| post_mon, wells_four, landing_cole, barn, dani_quiet, call_three, cut_wall, kilroys, tag_bench | **none** | — | a lecture hall; a study room; a stairwell; a pole light; a clock |

---

## 9. REAL-WORLD CALENDAR

| Date | Fact | Use | Confidence |
|---|---|---|---|
| Mon Nov 2, 2009 | A Monday; first weekday after the clocks changed; dusk about 5:40 PM Eastern in Bloomington | `dock_mon` | H (calendar) / M (sunset) |
| Tue Nov 3 | Off-year elections; governors' races in New Jersey and Virginia | a muted lobby TV | H (research file) |
| Wed Nov 4 | **World Series Game 6: Yankees 7, Phillies 3**; New York wins the Series; one batter drives in six | `cut_bernie` (in progress; no final in-scene) | **H (verified this pass: MLB, AP via search)** |
| Thu Nov 5 | **Fort Hood shooting; 13 killed**; the site a Soldier Readiness Processing Center; early-afternoon Central time, so mid-afternoon Eastern on television | `treadmill`, `fort_hood`, `cut_hour5` | **H for date and toll (verified: Pew, Congressional Record via search)**; M for the clock (general record; keep "a little after three") |
| Fri Nov 6 | October jobs report: unemployment 10.2 percent; a new Verizon smartphone goes on sale | `truck_out`; one Naveen line | M-H (general record; not confirmed by this pass's search) |
| Sat Nov 7 | **Wisconsin 31, Indiana 28** at Memorial Stadium; attendance 36,611; Wisconsin ran out the clock with three first downs on its last drive; a Wisconsin back ran for 134 yards | radios, a window, Teddy | **H for score and details (verified: IU and UW postgame notes via search)**; **kickoff noon Eastern is M** (sources conflict; play-by-play stamps support noon) |
| Sat Nov 7 | **The House passes its health-care bill, 220-215**, late Saturday night, with an abortion-funding amendment adopted the same evening | `cut_vote` | **H for date and margin (verified: House records, CNN via search)**; clock time not confirmed: keep "late" |
| Sun Nov 8 | A period drama about advertising men airs its third-season finale; the Colts play at home at one | `cut_jrd`; `kilroys` | M-H (research file) / M (do not give a score) |
| Fall 2009 | Bloomington's hospital is "Bloomington Hospital" | `treadmill` | H |
| 2009-10 | A financial-aid office can re-figure aid on current-year income after a job loss | `cut_fafsa` | H (general practice; no figure on the page) |
| 2009 | An Indiana LLC must name a registered agent with an Indiana address; filings list a principal office | `cut_jrd` | M-H |

**Unverified, added (keep vague or cut):** Bloomington weather for Nov 5-7 (the bible's rain is cut; "cold," "dusk," "thirty-eight degrees" are safe for the first week of November but unconfirmed); the building and counter of the financial-aid office; the form's title; a stadium gate open at dawn on a game day (series precedent, E6); a marina's name on Lake Monroe (unnamed); Kilroy's Sunday deliveries and a twenty-year-old unloading them; the Kroger on Third (bible §10 item 4); the online availability and layout of the Secretary of State's business search in 2009; Amish funeral customs in LaGrange County beyond the general (home or barn service, benches, a meal); cell coverage in rural LaGrange County; the wording of any national fraternity risk form (fictional). **Host note:** this pass used search summaries only; no direct page reads.

---

## 10. PLANTS [SEALED]

Budget: at most two new plants per episode (leads §10.7). **E8 lays one: #15.** #11 recurs. Log both in the leads §10.7 use log with scene ids when drafted.

| # | Plant | Scene | Surface reading | Hard limits |
|---|---|---|---|---|
| **15** | Nonny: "And have you written to your sister?" "Every month." "I didn't ask if you'd *mailed* something, Caroline." | `cut_nonny` | A sharp grandmother; a granddaughter who is bad at letters | Verbatim. No name. One cheek-bite and one over-precise time. Ruth Ann's eyes stay shut. Never referred to again in E8 |
| **11** (recurs) | The fifth of the month: out an hour, back immaculate | `cut_hour5` | A standing appointment | Seen only by Whitney, who writes two dates and underlines a number. Ink on one finger is the whole clue. No destination |
| (texture) #1 | The half-beat before "off the record" | `call_three` b.3 | Thirty-five days out of practice | No gloss |
| (texture) #7 | She has the rumor confirmed by a silence and does not move her chair; "Good," on the phone | `wells_four` b.7; `call_three` b.9 | She is hard to shock; she is glad he is in one piece | **Do not explain her calm. Do not let her say she hoped it was true** |
| (texture) #6 | "Noted." "Thank you for telling me." No "sorry" in three places it would go | `cut_bernie`, `cut_sink` | Pride; awkwardness | No one remarks on it in E8 |
| (texture, new behavior) | "Fourteen." Said twice in a kitchen | `cut_sink` | She is repeating a number to be sure of it | **Not a plant. Not explained. Not repeated.** |
| (texture) #2 | The tag's hallway is upstairs and she is nowhere near it | `tag_bench` | — | The camera does not cross the threshold; the door has no name |
| (held) #4 | The notebook: elastic on at Wells; written in, unread, in the lounge | `wells_four`, `cut_jrd` | A reporter's notes | No column, no first names, no years |

**Not in E8:** #13, #18, #20, P21 (Whitney does not open her photographs). Sean Halloran is not in Bloomington and is not named. **The word "Library" appears in E8 only as Wells.** Cole says "upstairs." Nobody says "2005."

---

## 11. AUDIT CHECKLIST FOR THIS EPISODE

**Standing rule and canon save**
- [ ] No conditional prose for any E1-E7 choice. `previously` lines are unconditional and match the save: PRESS, the page given back; "laughed"; "I hope you're okay, man"; "careful with her" / "She's lucky"; the gyro told; Drew defended and 2007 told; "Yeah. For a second. I came back"; the job for Tack; "exactly" and half a statement.
- [ ] **One photocopy exists** (Wes's). Nothing implies Dani holds a second.
- [ ] Wes was **not cited** on Halloween; Hannah was. No pink slip of his appears.
- [ ] Isaiah has no diagnosis. Thu Nov 5 is the treadmill; December is new.
- [ ] Kristen is the wall-neighbor, not the RA. Jess is the roommate (Valparaiso on weekends).
- [ ] Voice tics trimmed (watched / squared / said-to-an-object).

**Canon conflicts removed from the bible's E8 (DECISIONS, post-E7)**
- [ ] **No breakup. No "nice thing before the real thing." No "Don't you dare okay me" as a parting line. No "last time."** The dock scene is the JAC fallout.
- [ ] **No Whitney night.** Whitney and Wes exchange no words.
- [ ] **Hannah is two fingers on a wrist.** No kiss, no hand on a shoulder, no relapse energy.
- [ ] **Ruth Ann's kiss is Mervin Bontrager.** Nothing between her and Wes but an offered car, declined.
- [ ] **No physical intimacy with anyone but Dani.**
- [ ] No relationship-status change. Nora's text is not three words.

**The friendship is private (DECISIONS; 10.E #81)**
- [ ] Caroline is never on Lambda Nu property and no brother mentions her.
- [ ] In public: "Kincaid." "Whitlock." A quiz. Nothing else.
- [ ] The Tuesday room: door open, third chair, her rule. Lincoln sees accounting and one laugh.
- [ ] The call is from a guest room to a stairwell. Ruth Ann hears a voice and a laugh and no name.
- [ ] She wears nothing of his. Nothing of hers is in his possession but paper.

**Wes does nothing wrong**
- [ ] He never texts or calls the Corrections Desk first. She places the 3 a.m. call.
- [ ] No flirtation option anywhere. No option hides a meeting.
- [ ] He leaves Dani's room at her word before midnight; he does not leave a bed to take a call.
- [ ] The honest option to tell Dani about the call exists the same day and costs him nothing but her arithmetic. The two places he can deceive her (`wrist:'lie'`, `hour:'half'`) are marked as lies and are paid in December.
- [ ] The call contains no confession, no "Wes," no word about Reid, Dani or what this is. "Safe" is a word about him.

**Dani**
- [ ] In love, funny, on his side in every scene. **No breakup shadow in narration.**
- [ ] What she sees in E8 is **the hour**. She says "That's two" and does not say what one was.
- [ ] She never says Caroline's name back to him. "You don't look at me like that" is **not** spoken or thought.
- [ ] The sex scene is dramatized door to door, in daylight, with the watch on, no consent check-ins, no duration phrasing, no elegy.
- [ ] She tells no one about the grant.
- [ ] Her pull is stated once, on the dock: "Stay on this side of that street." It is love, and it is not contempt for the case.

**The temper**
- [ ] `wes.temper` begins at 1. Tells on the landing: 1 (and 2 only on `closed`). In the barn: 1 through 5 in order, each legible; tell 6 begun and completed by Tack's hand.
- [ ] **The watch is never taken off by Wes.** It is off his wrist from Fri 11:40 PM to Sun 8:50 AM and tracked in every scene between.
- [ ] The locked menu shows three dark options with prose-voice hints and one "—". It writes no history row.
- [ ] **No one is struck in E8.** No vomiting-after-violence beat (there was no violence); the cost is Saturday's silence and, on `steps`, a body punished by its owner.
- [ ] Never on any menu: harm to a woman, a child, family, anyone he loves.
- [ ] Nobody at IU learns the truth. Dani: "some of it is true," at most. Isaiah: "it happened," at most. Caroline: a silence. Cole: nothing new. Denny and Hartsock already carry what they carry. **Nora is never named in connection with it by anyone.**
- [ ] The locked "Tell him why" option names nothing.

**The fraternity**
- [ ] The barn is dry, legal by Colin's clock, and over at 11:41. Phones in a bucket; Tack's and Brick's are not.
- [ ] Brick loves the pledges on the page before 9:28 (the blanket) and on Thursday (his cousin). He is the mole and is not a cartoon.
- [ ] Sully's withdrawal is written from inside once (`truck_out`) and from outside after. Nobody names the drug in the barn.
- [ ] On `quit`, Colin refuses the resignation that night. **Wes is a pledge at the end of E8 on every road.**
- [ ] "Same bench" is verbatim. The 2007 pledge brother is unnamed and alive. Strickland drove the Zeta boy; that completes Drew's story and contradicts nothing in `drew_2007`.
- [ ] On `buried` / `used`, no narration names the Kincaid bargain.

**The case**
- [ ] The original page is gone; nobody is shown taking it; Tanner is seen twice and accused by no one.
- [ ] Cole's account matches bible §2.2 and 10.D #68-69 to the minute and **contains no interior of the room, no room name, and no driver's name.** The 2:20 call is "okay," three times.
- [ ] JRD Holdings: Caroline finds a *principal office* address she knows. She tells no one in E8.
- [ ] The JAC post stays up; Wes does not learn its sender; Naveen has no scene.
- [ ] Strickland appears only as a voice and a thumb.

**Real world**
- [ ] Fort Hood: a television, numbers changing, no shooter named or described, no speculation. Tack was at Fort Campbell.
- [ ] Wisconsin 31-28; the House 220-215, "late"; Game 6 in progress; no real person given a line.
- [ ] No rain claimed on Thursday.

**Sealed**
- [ ] #15 verbatim and unexplained; #11 seen and not solved. No third new plant.
- [ ] No sister by name, no 2005, no upstairs for Caroline, no reason the story is hers. "Fourteen" is not glossed.
- [ ] Nothing in `previously`, `castIntro`, `log` strings, the end summary or hint toasts touches §10, the mole before `kilroys`, the tag, or December.

---

## 12. THE RUNWAY: E8 → E9 → E10 → DECEMBER (summary; full text and rulings in bible §10.G #127, #142-149)

**Dani's ledger, as the player has it.** Oct 17 a coat collar · Oct 25 **the hands** · Oct 31 a draft, and two syllables on Kirkwood · **Nov 8 the hour** ("That's two"). She has said none of it. Held for December: "You don't look at me like that. You've never looked at anything like that," and "I don't want to be just a good thing before the real thing."

| Ep | What she sees | What is built toward December | What stays locked |
|---|---|---|---|
| **E8** | The hour (told by him, same day) | She can stay in January and has told no one. "Turkey or ham." "Ask me at Thanksgiving." "Come back the same guy" | No breakup language; no accusation; Caroline's name is not said back |
| **E9** | **Who hands the watch back.** At the IUDM reveal, in the building voice: "You left this in a car, Kincaid." Dani nods once | Wes/Dani on Thu Nov 12 with the roles turned: *she* is somewhere else, and comes back | No shoulder on a public bleacher; no foreheads on the causeway; the near-miss is a sentence he stops ("Don't. Not tonight. I'd answer"), and he tells her that day |
| **E10** | Nothing new. She has enough | **Merrillville, Sat Nov 28. A December Saturday in Carmel.** Wes/Dani on Tue Nov 24, happy, "See you Saturday." The calendar fills with each other's families | "You." is locked: *Not his to say. Not while somebody's holding his Saturdays.* No Reyes basement. No line that presumes an ending |
| **S2E1** | — | Finals week: she ends it over the plans, teary, on purpose while he has done nothing wrong; no contact until January; he drinks at the house and does not go to Caroline; Caroline sees him; **the big crack**; no kiss | — |

**Caroline's line through the finale.** E8: "safe," said before she has seen the quiet. E9: the staircase tests the word and she keeps it (the hand on the neck; a first entry in a column she needed empty). E10 porch, 1 a.m. Wed Nov 25, closest without crossing: "Are you happy?" **"No."** (nothing about Reid); **"Wes."**; his one true thing nobody else knows (the *during*, grown from `inside:'clear'` and Tack's "you were happy," with no Carmel fact in it); no touch; a 3 a.m. correction that quotes "The desk has checked"; then "Bird—".

**The temper's line through the finale.** E8: tells 1-5 on the page, the watch taken for him, and he learns that he reaches for it. E9: he feels his own hand go, on a staircase that has been set as bait by a man who paid for the price list in a barn; the tier is the player's. E10: the Offer is April 2008 with Wes holding the pen, and E8's Brick choice was the rehearsal.
