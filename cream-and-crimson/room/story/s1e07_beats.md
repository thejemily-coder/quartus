# S1E07 — "THRILLER" — BEAT SHEET (PLAYER'S PATH)

**SEALED. Writers' room only.** Built on `season1_bible.md` §2, §4, §5, §6, §7 (E7 and its neighbors E6, E8-E10), §8, §9, §10 (10.A-10.E and the new 10.F); `leads.md` §§1-4 and §10 (10.4, 10.7); `cast_bible.md`; the six canon digests; `save_after_s1e01-06.md`; `DECISIONS.md` (every showrunner section, newest first). Passages marked **[SEALED]** touch leads §10 and must never surface in player-facing text, recaps, dossiers, hints or `log` strings.

**Read before drafting:** `s1e06_canon_digest.md` in full. If this sheet and a digest disagree about what the player read, the digest wins.

**STANDING RULE (DECISIONS, after E5).** Written for the canon save only. No conditionals for E1-E6 choices the player did not make. Recaps, bios and callbacks assume the save exactly. The only branches are the ones opened by choices inside this episode, and those are written in full.

**The shape, in one line.** Thirteen days in which a piece of paper changes hands, two people who are not allowed to be seen together have their first fight under a parking-lot light, and Bloomington puts on a costume and has the hour between one and two o'clock twice.

**The five rulings this episode is built on (DECISIONS, post-E6).**
1. *Rules that say more than they literally say.* Keep doing it. This episode's are: "One of us has to have a name on it, and it can't be mine until January." / "The room has been released." / "The desk is open."
2. *The friendship is private.* She never sets foot on Lambda Nu property. In public: "Kincaid." "Whitlock." The bible's porch fight is restaged in **the Briscoe lot at 10:55 on a Sunday night**, which is the first time she comes to him, and is a *breach* both of them pay for. Nobody hears a word of it. Three people see it from a distance, and each keeps one silent picture.
3. *The fight.* Whatever it is ostensibly about (a document with no provenance; a source he will not name), the Dani-shaped anger is underneath. She reaches the edge of it, hears what the next word would confess, and swallows it. **She never says it. Narration never explains it.** The cost shows in her body and in six nights of silence.
4. *Dani's first real moment.* She sees the fight through a windshield's worth of distance with two gyros in her hands and no sound. One thing lands. She does not say it. The player can tell it is filed. **The bible's line "You don't look at me like that" is NOT spoken in E7** (held for the breakup; see 10.F).
5. *Halloween: big fun, sharp late turn.* Lighter than E5. The turn is Hannah's call. *Ruth Ann and Whitney* each add two pieces and neither acts.

**Wes does nothing wrong with Caroline while he is with Dani.** No menu in this episode offers a flirtation, a lie to Dani, or a hidden meeting. The one thing he keeps from Dani is who writes The Fifth Paper, which is a source's name and not his to give; the sheet treats it as an omission Dani will eventually count.

---

## 0. EPISODE HEADER

```js
CC.registerEpisode({
  id: 's1e07', season: 1, number: 7,
  title: 'Thriller', subtitle: 'The second one-forty.',
  airDate: '2009-10-19',
  era: { phone: 'iphone3gs', social: 'fb2009' },   // as E6; add hannah:'razr' (LG enV3 falls back), marcus:'razr', audra:'blackberry'
  previously: [
    'Dani Castellano is your girlfriend, on the internet, in writing. She got written up for the night you stayed. One more and she is off the desk.',
    'Friday the ninth, 5:20 by your watch. Owen Renner on the third-floor landing, already on his side, a sweatshirt that wasn\'t his under his head, XIV on his palm.',
    'You told his mother all of it, in order. "Thank you for not making it nice." At the glass he asked: "If I ask you. Later. Will you tell me?" You said yes.',
    'IUPD closed the file. Accidental. Alcohol. Self-administered. You gave Officer Purcell the sweatshirt. It said CARMEL LACROSSE. She gave you a receipt.',
    'Caroline Whitlock is CORRECTIONS DESK. Tuesdays, Wells, a room under your name. "There is a list. The column is where you\'ve been seen. Mine is empty. I need it empty until January."',
    'She has everything you saw, on the record. "I haven\'t done anything with what you gave me. That isn\'t because I\'ve stopped." The game is suspended until she has.',
    'Her notebook fell open. You closed it without looking. "It\'s a planner." "Okay." "Which—" "The one where it\'s yours."',
    'Hoosier Hysteria. You asked your father what a cardiology voicemail meant. Isaiah sat in row twelve with a stomach thing and called the layup lines for his own father.',
    'Your sister met Caroline Whitlock at the condiment island. You introduced them properly. "As a tax," said both Kincaids. Nora has a number now.',
    'Homecoming. "His daughter\'s the smartest person in my class, Dad." Your father put Graham Whitlock\'s card behind his own.',
    'One step onto Zeta\'s grass. "Hands in your pockets. I\'m not asking." "Not for me." A very big man in an overcoat looked at you like a parcel.',
    '"Napoleon lost four hundred thousand men because nobody packed for October. Take the coat." On the Read steps Reid Halloran folded it in thirds and handed it back. "Kincaid\'s going to start thinking he\'s useful."',
    '"The desk will dress for the weather from now on, and asks Mr. Kincaid not to carry a spare."',
    'Across the hall, Tanner can\'t look at your door. Across the street, Brick said: "Ask Lindquist\'s daddy about landlords," and the house looked at Drew.',
    'Monday night, the fifth floor. A photocopy on your chest. Guests: R. Halloran, C. Mahler. Host: T. HOLLIS. In 2:51. Out 3:04. "So. What are we gonna do?"'
  ],
  castIntro: ['marcus', 'audra', 'paige'],
  // marcus: "Marcus Hale. Junior. Rides for a Little 500 team with no house behind it. Talks about gear ratios."
  // audra:  "Audra Kessler. Kappa Rho, Standards. Decides which boys are the wrong boys."
  // paige:  "Paige Lindner. Forest Quad, Hannah's floor. Eighteen. A bee."
  start: 'cold_open',
  scenes: { /* §4 */ }
})
```

`cold_open` begins with a silent `set`: `wes.temper` = `wes.temperFloor` (1); `caroline.bond/tension` held at 10, `caroline.trust` 9 (cap 10); `dani.bond/trust` 10 (cap); `nora.trust` clamped to 10; `wes.exposure` 8 (**capped at 9 for this episode**; see 10.F #110); flags `page.road`, `toldCarolineNames`, `fifthRanOwen`, `lotFight`, `daniSawLot`, `deskOpen` unset. `otr.played` stays 4 all episode.

---

## 1. HOW THIS SAVE BENDS THE BIBLE'S E7

| Save fact | What it changes here |
|---|---|
| `dani.trust` 10, `daniWrittenUp`, `daniHasCopy`, "What are **we** gonna do?" | The cold open is his answer, on her bed, with the paper still on his chest. Every option moves her: her job, her say, or her "we" |
| `visitedOwen`, `icu:'alone'`, `owenPromise`, `owen.trust` 8, `julieNumber`, `julie:'all'` | **Ask-Owen is open and it is a kept word**, not a gambit: he said yes at the glass. Julie has already asked the Dean's office in writing for the IUPD file (Oct 21), and Strickland knows who gave her the questions |
| `sweatshirt:'iupd'` | Purcell asked "one person one question" on Oct 15. Cole knows somebody handed it in. He does not speak to Wes in E7; he is seen twice, in a pig nose, and looks at Wes like a man doing arithmetic. (E8 ★) |
| `fri:'on'`, `lot:'on'`, `postRan`, `idsAsk:'asked'` | She has held his account eleven days. **The Fifth Paper runs it Wed Oct 21 with his name in it and without hers.** She tells him first, on Tuesday, as a rule. `caroline.ledger` +1 on every road: he visibly pays |
| `notebook:'closed'` | In the fight he has no list to throw. What he has is a guest binder: **C. WHITLOCK. In 9:41. Out 9:43.** (Oct 3; he told Dani the truth about it; he has never asked Caroline). It is on the menu at last |
| `stmt2:'dani'` ("a person she's right about"), `jacketCorrection`, `daniSmelledCoat`, `fbOfficial` | The jealousy has a date on it now (Thu Oct 15, 6:04 PM). In the lot the sentence she does not finish begins with "her" |
| `stricklandKnowsStudyGroup`, `stricklandKnowsSource`, `strickland.grudge` 6, `joke:'stepped'`, `wes.exposure` 8 | Strickland's cold-open line arrives at full strength and with the risk form attached ("question nine," which Drew said aloud on Oct 12). He has said "Kincaid" six times. Big Tom has asked who the kid is |
| `reidDoor:'side'`, `reidReply:'sent'`, `reidStage2`, `reid.radar` 2 | Reid's jokes are stage 2 and public and smiling. He likes Dani and says so. He is the one who, without meaning anything, tells Caroline there is a book at the Briscoe desk |
| `voicemail:'jim'`, `jimKnowsHeart`, `isaiahRestricted`; no appointment date on the page | Isaiah's follow-up is **Thu Oct 22**. No diagnosis. He leaves wearing a monitor. Jim calls Wes and asks nothing, at length |
| `tannerDoor:'knocked'`, `tannerFirst`, `bernieSawTanner` 2 | Tanner told a girl "I signed a guy in." By Sat Oct 24 he has told Strickland the desk keeps a book. That afternoon he looks Wes in the eye and lies |
| `colin:'yard'`, `drewSuspected`, `commons:'against'`, `surveyorCard` | The house accuses Drew on Mon Oct 26, and Wes is the reason the house knows what Drew knew. ★2 |
| `teo.bond` 6, `teoContactWes`; `tack.bond` 6, "a two-way thing"; `sullyBottle` | Teo is at Wes's elbow on Kirkwood. Tack's number is in Wes's phone when a car backfires. Sully's laugh is half a second late in a balloon costume |
| `lincoln:'asked'` (no bid), `lincoln.bond` 7, STRONG AUDIENCE | Lincoln kills on Wed Oct 28 with ten minutes on a gentle giant who calls everyone "sir," then comes to Halloween as the other Lincoln |
| `hannah.bond` 6; she has not met Dani; "then i'm glad i was bossy at sixteen" | Hannah is on the page three times: a clinic table, a Waldo shirt, and a bathroom floor. She meets Dani for four seconds and gives her a job |
| `nora.trust` 11 (clamped 10), `noraHasNumber` | Nora reads a blog with her brother's whole name in it and texts once |
| `ruthAnnSaw410`, `ruthAnnWalk`; `whitneyPhoto44`, `whitney.interest` 5 | Two pieces each. Ruth Ann: "fine," four times, at midnight; a doorway on Dunn Street. Whitney: 41-40 in a minute book; a Saab that came back at 11:41 on a Sunday |

**Changes to the bible's outline (logged in 10.F).**
- Span: **Mon Oct 19, 10:58 PM to Sun Nov 1, about 5:00 AM.** Daylight saving time ends at 2:00 AM on Nov 1: the hour from one to two happens twice. Hannah's call is at **1:40 the second time.**
- The cold open is Dani's bed (the answer). Strickland's line is Tuesday morning on Jordan.
- **The porch fight is the lot fight** (Sun Oct 25, 10:55 PM, Briscoe lot, under the one working light). No audience. Rhett's "Oh, good, they've started" is said from a moving Jeep to a bulldog. Whitney takes no photograph and tags nothing; there is no untag war.
- Dani does not say "You don't look at me like that." The bible's choice 6 is removed from E7.
- **Plant #12 (Duke lacrosse) moves** from Lambda Nu chapter to the accounting lecture hall (Thu Oct 22), where she is allowed to be.
- The Fifth Paper runs Owen's story on Wed Oct 21 (the bible left it open).
- Lincoln's set is Wed Oct 28 (the canon open-mic night), not Halloween.
- Tanner's lie is in the Briscoe 4 hall after the Northwestern game; the game is watched at Lambda Nu and in the lounge, not at Kilroy's (they are eighteen).
- Halloween: Lambda Nu's party (Caroline absent by rule), then Kirkwood. Rosie the Riveter is Dani; the historically illiterate Indiana Jones is Wes.
- The JAC rumor post publishes itself from a queue Naveen stopped moderating. Hannah's status and its comment war move to E8's first scene (it is posted Sunday afternoon).
- ★2 is new: Drew accused (defend him / ask Brick) picks which of two scenes plays.

---

## 2. BRANCH MAP

```
ACT ONE   cold_open ─ jordan_tue ─ wells_three
             ★1 (e7c1_page, chosen in cold_open)
                 ┌─ page_dani   (DANI: "It's yours.")                      ─┐
                 ├─ page_dean   (DEAN: together, Thursday)                 ─┤
                 ├─ page_press  (PRESS: handed across a table Tuesday)     ─┼─ midterm_wed ─ cut_fifth
                 ├─ page_owen   (OWEN: Batesville; plays Sat, see below)   ─┤
                 └─ page_keep   (LEVERAGE: a book on a shelf)              ─┘
ACT TWO   lecture_thu ─ echo_follow ─ cut_minutes ─ cut_bernie ─ collapse_sat ─ cut_brunch
          ─ lot_fight ─ cut_gyros ─ gyro_desk ─ cut_midnight
          (on OWEN, page_owen plays Sat morning before collapse_sat; the game is on the Accord's radio)
ACT THREE chapter_drew
             ★2 (e7c6_drew)  ┌─ drew_2007   (defended: what Drew saw)     ─┐
                             └─ brick_truck (asked Brick: he overplays it) ─┴─ wells_empty ─ clinic_wed ─ lincoln_kills
ACT FOUR  dani_rosie ─ party_nu ─ kirkwood ─ cut_dorothy ─ backfire ─ cut_kasia ─ cut_hannah
          ─ dunn_street ─ cut_stairs ─ desk_open ─ tag_queue ─ END
```

**Who else each fork moves (bible §6.1).**
- **★1:** *Dani* (her job, and whether she was asked, told, or gone around); *Caroline* (whether she is holding a page with "R. Halloran" on it by Tuesday night, and what the lot fight is ostensibly about); *Owen and Julie* (whether the boy it happened to is asked before anyone else decides); *Tanner and Strickland* (how early Zeta learns the nature of the evidence; on every road the original is torn out the weekend of Oct 31-Nov 1, which E8's cold open finds).
- **★2:** *Drew* (says, for the first time in two years, what he saw in 2007, or is left alone in the treasurer's chair); *Brick* (hears Wes ask him for the truth and overplays, or watches Wes stand next to the man he is framing); *Colin* (has to rule from the chair either way).

---

## 3. CHOICE INDEX

| # | id | Scene | Kind | Gist |
|---|---|---|---|---|
| 1 | `e7c1_page` | cold_open | **major ★ FORK 1** | "So. What are we gonna do?" |
| 2 | `e7c2_strickland` | jordan_tue | **major** | "Some temper looks great on a police report." |
| m1 | `e7m1_byline` | wells_three | minor | "It can't be mine until January." |
| 3 | `e7c3_names` | wells_three | **major** | Whose names are on it |
| m2 | `e7m2_midterm` | midterm_wed | minor | Forces, or people. Ninety minutes, one blue book |
| m3 | `e7m3_where` | lecture_thu (desk coda) | minor, hidden ◆ | Dani: "Where's *their* name?" |
| m4 | `e7m4_jim` | echo_follow | minor | A father asking nothing, at length |
| 4 | `e7c4_tanner` | collapse_sat | **major** | He looks you in the eye |
| m5 | `e7m5_rule4` | lot_fight | minor, hidden ◆ | The sentence with Reid in it |
| 5 | `e7c5_fight` | lot_fight | **major** | What you say when she says "careful" |
| m6 | `e7m6_gyro` | gyro_desk | minor | What you tell Dani, unasked |
| 6 | `e7c6_drew` | chapter_drew | **major ★ FORK 2** | The house looks at the treasurer |
| m7 | `e7m7_pulse` | clinic_wed | minor | "Who are you fighting with?" |
| m8 | `e7m8_else` | dani_rosie | minor | "You were somewhere else." |
| m9 | `e7m9_draper` | kirkwood | minor | Reid, in a gray suit, with a joke |
| 7 | `e7c7_tack` | backfire | **major**, hidden ◆ | A man behind a Civic |
| 8 | `e7c8_hannah` | dunn_street | **major** | "Hold her head. This angle. Don't move." |
| 9 | `e7c9_statement` | dunn_street | **major** | An officer with a ticket book |

Nine majors, two forks, nine minors. No timed choices; one-step undo everywhere. **The watch stays on his wrist in every scene** (tell #6 is still reserved; the sex scene keeps it on; the fall-back hour makes it wrong for the first time, which is not the same as off). `wes.temper` starts at 1; it can reach 4-5 at `e7c2` ("say that again"), and reaches 5-6 on every road at the top of `dunn_street` (tells 1-3 written), where Hannah's job takes it down. Nobody is touched by Wes in anger in this episode.
