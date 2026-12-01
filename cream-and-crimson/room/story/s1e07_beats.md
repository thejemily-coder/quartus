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

---

## 4. SCENE-BY-SCENE

### ACT ONE — PAPER WALKS (Mon Oct 19 – Wed Oct 21)

#### `cold_open` — "We" · **TIER-1** (Dani) · ★ FORK 1
**Location:** Dani's room, Briscoe 5 · **Time:** Mon Oct 19 · 10:58 PM · **POV:** wes · **Target:** 1,300
**Purpose.** Wes in motion for one paragraph (his hand, coming off hers on the page, to pick the page up). Then the first answer of the episode. She said *we*; the choice is what he does with a pronoun.
**Beats.**
1. Where E6 stopped: the photocopy on his chest, her hand under his. A watch and nothing else. He picks the page up and reads it properly: Trevor's handwriting, the red ruled line, the hole-punch shadows. *Guest: R. Halloran. Guest: C. Mahler. Host: T. HOLLIS, 4N. In 2:51. Out 3:04.* Thirteen minutes. He can subtract too.
2. He does the three names out loud, because she asked him not to be a gentleman. Hollis: across the hall, "I didn't see anything, man," and he hadn't asked. Halloran: brought sandwiches. Mahler. "Your door," she says. "My door." "You gonna open it?" "Not tonight." "I wasn't asking tonight. I was asking is it the same door." "It's the same family." "Okay. That's a hinge. I'll take a hinge."
3. Her arithmetic, fast, ice in a cup: the original is in the binder, page forty-one, where it lives. This is the only copy. Okafor said one more. A copy of a residence record in a mock-trial folder is one more. "I'm not scared of them, I told you. I'm scared of what you do." "What do you think I do?" "I think you get real polite. I seen it once. On a lawn." (She was not on the lawn. Teo told her. She lets him know she has sources.)
4. Kristen's wall: a single knock. "Go to bed, Kristen."
5. **Choice `e7c1_page`.** After the result, on every road, the paper ends the night folded once in his Kelley accounting book, because that is the one book nobody on the fourth floor will ever open.

**Choice `e7c1_page` (major ★, FORK 1).** Prompt: *"So. What are we gonna do?"*
| Option | Tag | fx | Result |
|---|---|---|---|
| "It's yours. You found it. What do you want to do?" | Hers (DANI) | `page.road:'DANI'`, `wes.asks` +1, `dani.trust` +3 (cap), flag `askedDani` | She stares at him. "Nobody ever—" and stops, and it is the first unfinished sentence he has heard from her. "I want to do it right and I want to do it once. I got my ethics midterm Thursday. Which, shut up." She will copy it again in the morning and give him the copy: "Paper walks. I want one walking with you." She will take the original to the Dean herself, on a day she picks. "Don't you dare okay me." "I wasn't going to." "You were loading it." → `page_dani` |
| "The Dean's office. Both of us. This week, with your name and mine." | Together (DEAN) | `page.road:'DEAN'`, `case.owen` +3 (cap 10), `wes.exposure` +1 (cap 9), `dani.trust` +1 (cap) | "Both of us. So when Okafor asks who made a copy, it's the girl with the write-up and her boyfriend." A beat. "…Yeah. Okay. Both of us. I'd rather get fired standing next to somebody." Thursday, after her midterm. → `page_dean` |
| "There's somebody who does this for a living. Or is going to. I can put it in front of her tomorrow night." | A reporter (PRESS) | `page.road:'PRESS'`, `caroline.trust` +1 (cap) now, `reid.radar` +1, `dani.trust` −2, flag `toldCarolineNames` | "Her. The study group." Not a question. She takes the ice out of her mouth to say it. "You're gonna hand my paper to a girl whose boyfriend is line one." "She's the only person I know who'd print it anyway." "That's either the best thing about her or the worst, Carmel, and you don't know which." She lets him. She does not say *we* again tonight. → `page_press` |
| "It's got his night on it. I told him I'd tell him if he asked. I think I ask him first." | Owen (OWEN) | `page.road:'OWEN'`, `wes.asks` +1, `owen.trust` +1 (cap 10), `dani.trust` +1 (cap) | "The kid." She thinks about a boy who folds his shirts in thirds. "He's in Batesville." "His mother gave me a number. *If anything.*" "This is anything." "Yeah." "Then I'm coming. I drive worse than you but I talk better to moms." Saturday. → `page_owen` |
| "Nothing. Not yet. It stays in a book until I know what it's worth." | Hold it (LEVERAGE) | `page.road:'LEVERAGE'`, `lot.odds` +2, `wes.want` −2, `nora.trust` −1 ◆, `dani.trust` −1, `wes.temperFloor` +1 | "Worth." She says the word back like she is checking it for a wire. "I showed you 'cause I couldn't hold it by myself no more, and your plan is you hold it by yourself." "For now." "That's what my dad said about the card." She gets up and puts his shirt on to have something to do. He has done, in one sentence, a thing he watched get done in a kitchen in Carmel, and some part of him recognizes the furniture. → `page_keep` |
`log`: "Monday night, the fifth floor. A photocopy, and a pronoun."
**Needle-drops.** Springsteen, her father's, very low on the clock radio ("Atlantic City"); it ends and she does not start it again.
**Audit hooks.** Continues E6's last frame exactly (he is under the page; no clothes but the watch; her question already asked). No option is noble for free: each costs Dani something or costs him something she can see. "Mahler" is a door; **nothing about April 2008 is said.** Nobody says "Cole." No consent beat; no sex in this scene (it happened in E6). The LEVERAGE option's prose may rhyme with Ellen's decision but **must not name it**.

---

#### `jordan_tue` — "Résumé"
**Location:** North Jordan Avenue, the crosswalk between the two houses · **Time:** Tue Oct 20 · 8:50 AM · **POV:** wes · **Target:** 800
**Purpose.** The bible's cold open. Strickland speaks to Wes for the first time in the series. The threat is phrased as advice and has a form number in it.
**Beats.**
1. Kitchen-steward run with Teo's ledger done; Wes crossing Jordan toward the bus with the accounting book under his arm. Forty-four degrees, leaves in the gutter, the surveyor's stakes still in the side yard with frost on the ribbon.
2. A fleece with a flag pin falls into step. He has never been this close. Expensive haircut, a handshake offered at a walk, which is a skill. "Garrett Strickland. We haven't done this properly. You've met my whole house except me." He knows the walk-on's name. He knows the kitchen job. He knows Wes's father is a surgeon, "which is a wonderful thing for a family to have, somebody who puts people back together."
3. Julie: "Mrs. Renner wrote the Dean of Students a very organized letter. Numbered. Somebody's been helping her with her list." A smile. "I think that's admirable. I'd want my mother to have a friend."
4. **The line, verbatim, at strength:** "Your little Briscoe friends should be careful, Wes. Some temper looks great on a résumé. Some looks great on a police report." And then the new half: "Your national has a risk form. Every pledge signs one in November. Question nine. I'd read it before you sign it. I'd read it before somebody signs it for you."
5. He has used the first name. Nobody at IU who dislikes him has used it before. Tell 1 (he stops moving, in a crosswalk, and a Civic waits for him). **Choice `e7c2_strickland`.**
6. Across the street on the Zeta steps: Cole Mahler, carrying somebody's dry cleaning, not looking away. From the Lambda Nu porch behind: Tack, a mug, the cap. He doesn't call out. He just becomes visible.

**Choice `e7c2_strickland` (major).** Prompt: *He said your first name. The light has changed twice.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Walk. Finish crossing. Say "Have a good one" to the air. | Walk | `wes.temper` 1, flag `strick:'walked'` | Strickland lets him get four steps. "Good talk." Pleasantly. It is worse being let go than being followed. On the far curb his left hand has opened and closed once and he did not feel it do it |
| "I am sorry. Could you say that again for me?" | The sentence | `wes.temper` +3, `strickland.grudge` +1, `brick.interest` +1, flag `strick:'again'`, `wes.exposure` +1 (cap 9) | No contractions. Ears. Strickland looks at the ears the way a man looks at a gauge and is *pleased*: he has been told about this and now he has seen it. "There it is. No, I think you heard me." From the porch, at normal volume: "Catcher. Trash goes out Tuesdays." A job. He goes |
| Laugh. One breath of it. "Question nine. You read our forms. That's a lot of interest in a house you say isn't worth the dirt." | Laugh | `strickland.grudge` +2, `lot.odds` +1, flag `strick:'laughed'` | The warmth goes out of the politician's face for exactly one frame, and comes back. "I never said that about the dirt. The dirt's lovely." He has told Wes something and knows it. Tack, later: "You made him say a true thing. He'll bill you for it" |
`log`: "Tuesday. A man with a flag pin used your first name."
**Audit hooks.** Strickland knows **only the rumor** ("some temper"); he never says Mahler, Carmel, hospital or a year. Julie's letter is "organized," nothing invented beyond that. Cole and Wes exchange no words. The watch stays on. If `strick:'again'`, tells 1-3 in order and **Tack's job** ends it (rung one, reused; the watch is not touched).

---

#### `wells_three` — "In Transit" · **TIER-1** (Wes and Caroline, 1 of 5)
**Location:** Wells Library, the fourth-floor study room · **Time:** Tue Oct 20 · 8:30 PM to 10:50 PM · **POV:** wes · **Target:** 1,800 (+500 on PRESS)
**Purpose.** The third study group. She tells him her paper runs tomorrow with his name in it and without hers, and why. The accounting book with page 41 in it is on the table between them the whole time. The funniest ten minutes of the episode come first.
**Beats.**
1. The knock (doorframe; whiteboard). Five newspapers. She has brought him a photocopy, six pages, French on the left and English on the right: **Caulaincourt.** "The citation you needed. He leaves Moscow on the nineteenth of October. You were two days early, I was correct, and the Emperor blames the weather for forty pages. It's the most male document I've ever read." He is holding the first thing she has ever handed him. She notices him noticing. "It's a photocopy, Kincaid. They're ten cents."
2. **They study.** Inventory: FIFO and LIFO. "First in, first out. The oldest thing leaves the shelf first." "And LIFO?" "The newest thing leaves and the old thing just sits there getting older on the books at a price nobody would pay now." A beat. "Don't be picturesque." "I didn't say anything." "You were about to footnote."
3. **The rule.** She squares the papers. Not a statement; this is business, and it is on the record because there is a clock on the wall. "It runs tomorrow night. Eleven. What you gave me, in order, and the box the police checked, side by side. I've left out the mother. I've left out the roommate. I can't leave out you." Why: "An anonymous paper with an anonymous source is a rumor with paragraphs. One of us has to have a name on it. It can't be mine until January." She hears it. So does he. "That is the ugliest sentence I've ever said in this room." "Say the other one." "Which." "The one where you'd put yours if you could." She doesn't. The cheek goes in. **Choice `e7m1_byline`.**
4. `caroline.ledger` +1 (hidden) on every option. She writes the time in the notebook, elastic on, and lets him see that she is writing down the minute he agreed.
5. **The book on the table.** His accounting text has not been opened tonight; he has done FIFO from memory. She reads him the way she reads a lede. "You've answered three questions with questions since nine o'clock. You do that when you're holding something. I had it in a note by the second week of September." **Choice `e7c3_names`** (on `page.road:'PRESS'` there is no choice: he opens the book. See the PRESS variant).
6. The game: "Wednesday night I will have done something with what you gave me." "So Thursday it's—" "Thursday we'll see what Thursday is." (It will not be played in this episode. Neither knows that.)
7. East stairs, west stairs, four minutes. 11:57: *"Correction: The Emperor was described this evening as 'male.' The desk stands by it. The desk is closed."*

**Choice `e7m1_byline` (minor).** Prompt: *"I can't leave out you."*
| Option | Tag | fx | Result |
|---|---|---|---|
| "On. I said on. That's what on is." | Plain | `caroline.trust` +1 (cap), flag `byline:'on'` | "Yes." Then, to the papers: "You could make me feel worse about it. You have the material." "I know." "Thank you for not using it." Second *thank you* this month |
| "Spell it right. Two A's are for Isaiah. I get one I." | Joke | `caroline.tension` +1 (cap), flag `byline:'joke'` | The honk, half, into a fist. "W-E-S. I've been practicing." She has said it. She spelled it; it does not count; they both know it does not count and both mark the minute anyway |
| "Statement. My sister reads the internet." | Nora | `caroline.trust` +1 (cap), flag `byline:'nora'` | "Received." A long beat. "I know she does. I'll have it right. If I have one word wrong she is the person I'd least like to have caught it." (She does not say how she knows what Nora reads) |

**Choice `e7c3_names` (major).** Prompt: *She knows you're holding something. It is eight inches from her left hand.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "Statement. There's a record of who came into my building at 2:51 that morning. Two guests. One of them is Reid." | Tell her (statement) | `toldCarolineNames`, `caroline.trust` +3 (cap), `caroline.tension` +1 (cap), `reid.radar` +1 | He used the gap: a statement, not a question. She goes still: the telephone stillness, at four feet. "Received." Six seconds. "And the other." "Cole Mahler. A pledge." "You've seen this record." "Yes." "You have it." He doesn't answer; a statement can't be asked to. "…No. Don't. I have to get it from where it lives or it isn't anything." She does not ask who showed him. **She already knows who keeps a book in that building.** The pencil is very straight |
| "I'm holding something. It isn't mine to hand you yet. When it is, you're first." | Not yet | `caroline.trust` +1 (cap), flag `names:'notyet'` | "That's the first time you've told me you weren't telling me." "Second." "Don't correct me, I'm being gracious." She squares the papers. "First is a promise. You don't make those." "It's a schedule." "…Fine. I can work with a schedule" |
| A more interesting question. "What's the oldest thing on your shelf?" | Never | `caroline.trust` −2, flag `names:'never'` | She looks at him for a full second. "That's four." She closes the textbook. The study group ends twelve minutes early for the first time. No 11:57 text; it comes at 12:40 and says only *"The desk is closed."* (She learns the names in E8, from someone else, and he will know she did) |

**PRESS variant (`page.road:'PRESS'`).** At beat 5 he opens the book and turns the page to face her. She does not touch it. She reads it the way she read a casket-company legal pad: once, completely. *R. Halloran.* Her eyes do not stop on it; that is how he knows. "Whose hand is this." "The overnight clerk. He copies them off IDs." "So it isn't a signature. It's a clerk's entry." "Yes." "Good. That's better. A man can say he didn't sign." She asks for the provenance like an editor: where is the original, who made this, who else has seen it. He gives her everything except a name. "A copy of a record from a person you won't name. Gretchen would hand it back." "You're not Gretchen." "No. I'm worse. I have a reason to want it to be false and a reason to want it to be true and I'd have to print it with both." She takes down the entry in her own hand, word for word, with the time, and **gives the photocopy back.** "I don't hold other people's paper. Bring me where it lives." Sets `toldCarolineNames`; `caroline.trust` +2 (cap).
`log`: "The study group met for the third time. Your name goes in tomorrow."
**Needle-drops.** None. HVAC; a cart with one bad wheel.
**Audit hooks.** **No touch** (the Caulaincourt pages pass across the table, not hand to hand). "Kincaid" throughout; "W-E-S" spelled is the only form of the name and is not the name. No "sorry." Nothing about wanting out. Her sentence is about a byline and a month. **Jealousy: none visible in this scene**; Dani is not mentioned by either (the absence is the leak, and it is saved for Sunday). `otr.played` 4. **[SEALED]** nothing glosses why this story is hers; "a reason to want it to be true" is read as *her boyfriend's house*, never anything else. Caulaincourt's memoir and the Oct 19 departure are real; quote no more than a clause.

---

#### ★1 BRANCH — `page_dani` — "One Walking With You" (DANI)
**Location:** Briscoe Center Desk, back office · **Time:** Wed Oct 21 · 7:05 AM · **POV:** wes · **Target:** 1,000
**Beats.** Trevor asleep on the Halo couch with the controller on his chest. Dani runs the Xerox twice: "One for the folder, one walking with you." She red-lines both. She puts the binder back with the rings checked. Her plan, which she made at four in the morning and has the handwriting to prove it: ethics midterm Thursday; mock trial Saturday; she calls the Dean of Students' office Monday and asks for "whoever takes a thing from a student employee," and she goes in **Monday Nov 2** with the binder page number, not the page. "I ain't stealing it. I'm telling them where it lives. They can come get it with a letter." He: "That's twelve days." "It's been in there eleven and nobody's looked. Nobody looks at a binder, Carmel. That's the whole point of a binder." (The audience may feel twelve days as a mistake. It is hers.) At the desk window, both hands flat on the cover: "You asked me. You know that? I been somebody's something my whole life and you just—asked." She hates how that came out. "Go. I got a lobby."
**fx.** `dani.bond` +1 (cap); flags `daniPlan:'nov2'`, `wesHasCopy`.
**Audit hooks.** She is the author of the delay. Do not let Wes fix the plan. No one says "the real thing"; her line stops at "asked."

#### ★1 BRANCH — `page_dean` — "Whoever Takes a Thing" (DEAN)
**Location:** the Dean of Students' office suite, a waiting area with a ficus · **Time:** Thu Oct 22 · 3:40 PM · **POV:** wes · **Target:** 1,000
**Beats.** After her midterm; she is in her mock-trial blazer. An assistant dean, **Ms. Abernathy†**, kind, forty, a legal pad of her own. Dani presents it like an exhibit: date, shift, clerk, page number, how she found it, that she made one copy, that she has a written warning and is telling them about the copy before they ask. Abernathy does not touch the paper for a full minute. "Where is the original?" "In the binder. Where it lives." "Good. Leave it there. I'll request it from Residential Programs in writing." "How long's in writing?" "Days. There's a process." "There's a boy," Dani says, and Wes puts nothing on top of it. Abernathy is honest: the chapter is entitled to notice of "the nature of any new information," and that notice goes out with the request. Dani, in the hall: "So they tell the people on the page that there's a page." "Yes." "Before they got the page." "…Yes." "I'm gonna be a great lawyer, Carmel, 'cause I already hate it." Mrs. Okafor calls her at 5:10: she is off the desk "pending review," not fired, with pay through the fifteenth.
**fx.** `daniOffDesk`; `strickland.grudge` +1; flags `deanHasCopy`, `zetaNoticed` (the notice is dated Fri Oct 30).
**Audit hooks.** No real office-holder; no claimed procedure beyond "a process" and "notice." Abernathy is not a villain.

#### ★1 BRANCH — `page_press` — "Line One" (PRESS)
**Location:** the Briscoe loading dock · **Time:** Wed Oct 21 · 5:30 PM · **POV:** wes · **Target:** 700
**Beats.** He tells Dani what happened in Wells: she read it, copied the entry in her own hand, and gave the paper back. "She gave it *back*?" Dani had the fight loaded for a different outcome. "She wants where it lives." "She wants my binder." "She didn't say binder. She didn't say you." "She don't have to say me, Carmel, there's one of me." Ice. "Is she gonna run her own boyfriend?" "I don't know." "Do *you* want her to?" He answers that honestly, and the honest answer is that he doesn't know that either. She looks at him a beat longer than the answer needs.
**fx.** flags `pressGaveBack`, `wesHasCopy`.

#### ★1 BRANCH — `page_owen` — "Nine" (OWEN; plays Sat Oct 24 morning, before `collapse_sat`)
**Location:** State Road 46 east; a ranch house in Batesville with a ramp left over from a grandfather · **Time:** Sat Oct 24 · 9:10 AM to 1:30 PM · **POV:** wes · **Target:** 1,300
**Beats.** He called the number Thursday. Julie: "Is this *anything*?" "Yes, ma'am." "Then come Saturday. He's better in the mornings." Dani in the Accord's passenger seat with her feet on the dash, reading him mock-trial objections. Julie's kitchen: a sheet cake from the company, uneaten; the legal pad; *What I Know* is two pages now. Owen in a recliner in thirds-folded sweatpants, color back, cough not. Wes does not hand him the page. He says there is a paper with times on it, and names on it, about the part after *nine*, and that Owen said if he asked. "Are you asking?" Owen looks at his palm. He asks his mother to leave the room and she does, which costs her. He asks. He reads it. "Reid." A long time. "He said I went home." "You did go home." "Who's Mahler?" "A pledge. From my town." "Was he the—somebody put a thing under my head." "I think so." Owen's answer is the scene: **"Don't give it to anybody yet. I want to walk back in there first. I want to see who looks at me."** He is coming back the week of Nov 9. Julie, at the car, has not been told and knows she has not: "He asked me to leave my own kitchen. That's the first thing he's wanted in two weeks. I'm writing it down under good news." On the radio home, Indiana is up twenty-five.
**fx.** `owenKnowsPage`, `owen.trust` +2 (cap 10), `julie.trust` +1, `case.owen` −1 (slow), `dani.bond` +1 (cap); flag `owenReturn:'nov9'`.
**Audit hooks.** Owen decides; nobody improves his decision. He remembers nothing after nine and the scene adds no memory. Julie is not told the names by Wes.

#### ★1 BRANCH — `page_keep` — "What It's Worth" (LEVERAGE)
**Location:** Lambda Nu, the bunker · **Time:** Wed Oct 21 · 6:50 AM · **POV:** wes · **Target:** 700
**Beats.** He puts the page inside Colin's lent Carr, *What Is History?*, between "facts are like fish" and the margin where Colin argued with himself in green. Tack, folding a gray T-shirt into a square, has watched him put a book on a shelf like a man setting a charge. "You're holding something." "Yes." "For the house?" "Maybe." "Hold it or use it, Catcher. Don't *carry* it. Carrying's the one that gets people." He does not ask what it is. Drew, in the kitchen, is redoing the arrears on a legal pad; the house could use anything at all.
**fx.** flags `pageInCarr`, `tackKnowsHolding`.
**Audit hooks.** The road is not villainous. It is quiet and it feels responsible, which is the danger.

---

#### `midterm_wed` — "Until I'm Bored"
**Location:** Ballantine Hall, Lowell's seminar room · **Time:** Wed Oct 21 · 2:30 PM · **POV:** wes · **Target:** 700
**Purpose.** The seminar road pays. One question on the board, one blue book, ninety minutes. He writes about bread and is thinking about a ruled page.
**Beats.** Lowell sits on the table. The question, in chalk: *Forces or people. Pick one and defend it until I'm bored. You may not use the French Revolution, Mr. Kincaid.* Pruitt: "Bread guy's been disarmed." Wes looks at the blue book. He stood up in a basement in September and said forces. Since then: a boy on a landing; a clerk who copied two names because copying names was his job; a girl with a ruler who looked. **Choice `e7m2_midterm`.** He writes for eighty-eight minutes and does not look at the door once. Lowell, taking the book: "You wrote in pen." "Yes, sir." "Reckless. Good."

**Choice `e7m2_midterm` (minor).** Prompt: *One blue book. No France.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Forces. The record cold, the midnight-to-six rule, a house's mortgage, a law that doesn't exist yet. | Forces | `wes.grades` +1, flag `midterm:'forces'` | He can defend it. He believes about two-thirds of it. He notices the third |
| People. Somebody rolled him on his side. Somebody said take him home. Somebody copied the names. | People | `wes.want` +0 (capped high), `colin.bond` +1, flag `midterm:'people'` | He changes sides in ink, on the record, for a grade. Her line from the fire stairs is in the room: *you only think it's forces because you're afraid of what you'd do if it were people* |
| Refuse the frame: whoever writes it down. A binder is a force until somebody opens it; then it's a person. | The record | `wes.grades` +1, `wes.want` +0, flag `midterm:'record'` | Lowell will write in the margin, next week: *Partial credit is a force. But this isn't partial.* |
**Audit hooks.** The blue-book examples are his own life with the names off; **no "Mahler," no "Owen" in the exam.** Lowell has no secrets.

---

#### `cut_fifth` — "A Sweatshirt That Wasn't His" (cutaway) · **TIER-1** (sealed-aware)
**Location:** Read Center, Caroline and Ruth Ann's room · **Time:** Wed Oct 21 · 10:40 PM to 11:02 PM · **POV:** caroline (close; read-only) · **Target:** 600
**Purpose.** She publishes. One thing the player wishes they could tell Wes; one thing they're glad he can't see.
**Beats.**
1. Ruth Ann asleep, hair down for once. The Royal as a paperweight. The laptop. The post, in her prose: the box IUPD checked, and under it, numbered, what the person who found him saw. *He was already on his side. A sweatshirt that was not his was folded under his head. The numeral XIV was written on his right palm. The blood above his ear was dry.* The headline is the fourth fact. The last line: *This paper does not know who was with Owen Renner between half past eleven and twenty past five. It knows that somebody was.*
2. *The thing the player wishes they could tell him:* the draft has his name in the second paragraph, and she has typed and deleted her own at the bottom four times. Not as a byline. Just to see it there. She gives the time to the minute of each deletion, to nobody.
3. *The thing they're glad he can't see:* her BlackBerry, face up, a BBM from Reid at 10:51: *garrett says theres some blog. u seen it? lol.* She types *Which blog?* It is a question, and questions are not lies. She watches the D turn to R.
4. 11:00. Publish. She does not text the Corrections Desk goodnight until 11:57, routine, as if nothing happened at eleven: *"The desk is closed."* Nothing else.
5. **[SEALED]** Her notebook is open to the column. She adds nothing. She looks at the newest line a long time and puts the elastic on with both hands. The camera does not read the page.
**Audit hooks.** The post names Wes, not Isaiah, Julie, Dani, Reid, Cole or any house member; it does not say "Library." No fabrication to Reid: a question only. **[SEALED]** no name or year from the column appears; nothing explains why she typed her name. She does not say or think "sorry." Keep it short: this is the brutal-enough Reid beat too (he is a text on a table).

---

### ACT TWO — A NAME ON IT (Thu Oct 22 – Sun Oct 25)

#### `lecture_thu` — "One Case" · **TIER-1** (Wes and Caroline, 2 of 5; plant #12)
**Location:** the Kelley lecture hall before accounting; then the Briscoe desk · **Time:** Thu Oct 22 · 9:20 AM; coda 12:15 PM · **POV:** wes · **Target:** 1,000
**Purpose.** The morning after. In public they are two people from a lecture, and the whole room is talking about a blog with his name in it. Plant #12 is laid in the one room she is allowed to be in. Then Dani reads it.
**Beats.**
1. Three hundred seats. The post has been read in every row; Naveen forwarded it to the floor at 11:06 with no comment, which for Naveen is a comment. People look at Wes the way people look at a kid whose name was on the announcements. `wes.rep` +2.
2. She is four rows down on the aisle in the wax jacket with four newspapers. She does not turn around. That is the rule and he watches her keep it for nine minutes. Whitney is two seats from her, monogram, legal pad.
3. Two rows ahead of Wes: **Tanner**, blazer, purity ring on the wrong hand, talking to a College Republican and not to the room, and too loudly for either. The blog is anonymous, that is the whole problem with it, an anonymous person convicts sixty guys of something no police officer found. "It's Duke lacrosse. That's exactly what it is. The press decided, and then it turned out there wasn't anything, and nobody gave those guys their year back." He has not looked at Wes. He is saying it for Wes.
4. Half the row turns to Caroline, because she has an opinion on everything and has had one in this hall on the Senate, the Fed and the quiz. She says, to her newspaper: **"That's one case."** Then, to the girl beside her, bright: "Is the quiz through chapter eight or does it include eight?" The subject is changed. It is the first time Wes has ever heard her leave an argument on the table. Whitney's pen moves once.
5. The professor. Inventory. On the way out, the aisle jams and for four seconds they are a foot apart in a crowd. "Kincaid." "Whitlock." "Your name's in the paper." "I heard." "They spelled it correctly," she says, in the voice for the building, and is gone. It is the only joke they get this week and nobody near them knows it was one.
6. **Coda, the desk, 12:15.** Dani has the post printed on the back-office printer, because she does not trust a screen. She has read it with a pen. "This is real good. This is *real* good, whoever this is can write." Then the pen taps paragraph two. **Choice `e7m3_where`.**
7. Phone, 12:40. **Nora:** *"you're in a blog. with your whole name. mom doesn't know what a blog is yet. it's good. whoever wrote it didn't make it nice."* Then: *"don't answer in the careful voice. i can hear it in type."*

**Choice `e7m3_where` (minor, hidden ◆).** Prompt: *"They got your whole name in here, Carmel. Where's theirs?"*
| Option | Tag | fx | Result |
|---|---|---|---|
| "I said they could use it. That was the deal. Mine, not theirs." | Truth, his half | flag `where:'deal'`, `dani.trust` +0 | "You made a deal with a person and you ain't gonna tell me the person." "It's not mine to tell." "…Okay. That's a real answer. I hate it, but it's real." She files the shape of what he did not say. She is good at shapes |
| "I don't know." | Lie | `dani.trust` −3, `wes.temperFloor` +1, flag `where:'lie'` ◆ | He is bad at it. She watches him be bad at it. "Huh," she says, like Bernie, and goes back to the binder. It is the first lie he has told her and she will be able to date it |
| "Somebody with more to lose than me. That's all I can say." | Protect | `dani.trust` −1, flag `where:'more'` ◆ | "More to lose than *you.*" She looks at his hand; she can't help it. "Who's got more to lose than you and writes like a lawyer's daughter?" He says nothing. "I'm just asking the room." The room, in her head, starts a list |
`log`: "Thursday. Your name was in the paper. Somebody said 'that's one case.'"
**Needle-drops.** None in the hall. At the desk: the lobby TV, a morning show on a new operating system released today, muted.
**Audit hooks.** **[SEALED] Plant #12: verbatim "That's one case," then a changed subject; nothing explains it; Wes registers only that it is unlike her.** Tanner cites the case as media malpractice and says nothing about any real individual. Public register: "Kincaid"/"Whitlock," the building voice, no knock, no lingering. Whitney notes the pass (a piece she cannot use yet; it is the plant's cover, not one of her two). The `lie` option exists and costs; it is the only lie to Dani on any menu and it is about a source, not about wanting anyone.

---

#### `echo_follow` — "Twenty-Four Hours"
**Location:** the Accord, Second Street; Briscoe 4 North · **Time:** Thu Oct 22 · 3:10 PM; 8:40 PM · **POV:** wes · **Target:** 900
**Purpose.** Isaiah's follow-up. No diagnosis. A machine under a shirt. Then a father who asks nothing for eleven minutes.
**Beats.**
1. He comes out of the outpatient door with a small gray box clipped to his belt and five wires going up under the ironed shirt. He holds his arms a little away from himself, like a man in a rented suit. "Don't narrate." In the car: "They want to listen to it for a day and a night. Then they want me on a treadmill with a lady watching. Then they'll *say.* Everybody's real committed to saying later." He is still held out. "I can shoot. Standing still. I asked. She looked at me like I asked could I shoot a *person.*"
2. The box has a button. "If I feel a thing I'm supposed to press it and write down what I was doing." He looks at the diary card. "What I'm doing is riding in a Honda with a man from Carmel."
3. "You gonna tell your daddy?" "He's going to call. I'll tell him you went." "That's fine. That's a fact. Give him the fact."
4. **8:40.** The hall phone voice: Jim. The Colts. The Carhartt, which was Connor's, and whether the zipper still sticks. A partner's retirement dinner. Whether the dining hall is giving them vegetables. Eleven minutes of a man standing on a porch he has decided not to cross. **Choice `e7m4_jim`.**
5. Lights out. Isaiah presses the button once in the dark. Wes hears the click. "What'd you feel?" "Nothing. I wanted to know did it work." The prayer, by name, includes the box: "…and bless this machine, Lord, which is listening same as You, and has got a cord."

**Choice `e7m4_jim` (minor).** Prompt: *He hasn't asked. He's asked everything but.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "He went, Dad. Today. They put a monitor on him." | The fact | `fatherSon` +1, `isaiah.bond` +1, flag `jimCall:'fact'` | A breath through the nose. "Good. That's the right order of operations." Then, off the script entirely: "You didn't have to tell me that." "He said I could." "Did he." His father is quiet for a second in the way that means something has been revised upward |
| Let him not ask. Answer the vegetables. | Leave it | flag `jimCall:'left'` | They finish on the zipper. "Tell your roommate the offer of a ride stands. Any hospital." It is the nearest he comes |
| "You can just ask me, Dad." | Name it | `fatherSon` +1, `wes.want` +0, flag `jimCall:'named'` | "…I've found that I can't, actually. Not you. I've been meaning to look at why." A click of glasses coming off. "How's the grip." "Dad." "I know. I heard it too" |
**Audit hooks.** No diagnosis; no condition named; "a day and a night," "a treadmill," nothing more clinical. No team staff. Jim's "last time we—" from E6 is not finished here either.

---

#### `cut_minutes` — "Forty-One to Forty" (cutaway; Whitney, piece one) · sealed-aware
**Location:** the Kappa Rho house, the archive closet off Mrs. Pemberton's back kitchen · **Time:** Fri Oct 23 · 3:30 PM · **POV:** whitney · **Target:** 650
**Purpose.** P21. Whitney finds her mother's fairy tale in a minute book and reads it wrong, plausibly.
**Beats.** She has volunteered to scan composites for the 125th-anniversary slideshow, which gets a freshman legacy a key and forty minutes. Dot is making pound cake and can see the door. Banker's boxes by decade. *Minutes, 1984-85*, a green ledger, a secretary's round hand. Elections, November. *President: M. Aldrich 41, V. Ashford 40.* Her mother's maiden name, one vote under. She has heard the number her whole life and has never seen it written by somebody who did not care. Then the line under it: *One aye recorded by proxy (soph., withdrew from the University, Nov. 1984). Proxy ruled in order by the Chair.* She reads it three times. A girl who was not in the room, who was not in the *school*, voted, and the vote was the one. She photographs the page with the iPhone, monogram case, flash off. *Mama says one vote is a rounding error.* She puts the ledger back spine-out, exactly, the way a certain other girl would. Dot: "Find what you needed, honey?" "I found the fall of '84." "That was a hard fall," Dot says to the batter, and Whitney, who is busy being pleased, does not hear it.
**Audit hooks.** **[SEALED] P21: the surface reading is procedure/fraud. Nothing names the sophomore, says why she withdrew, or connects it to any house. Dot's line is the only shadow and it goes unheard.** Whitney does nothing with it in S1. No real person.

---

#### `cut_bernie` — "Notice" (cutaway)
**Location:** the Read lobby, the pay-phone alcove · **Time:** Sat Oct 24 · 11:20 AM · **POV:** bernie · **Target:** 400
**Beats.** Her mother on the cracked Razr: the plant put the paper on the break-room board Friday at shift change. Sixty days. Her father read it standing up and then ate his sandwich. "He ate his *sandwich,* Mom?" "It was lunch, Bernadette." Tuition is the scholarship; January is the room and board and the registration fee for the thing with the dresses, which somebody already paid and Bernie has not let herself ask who. Tanner comes through the lobby in a suit for a noon watch party he does not want to go to, sees her face, and stops this time. "Travers." "Hollis." "You okay?" "My dad's plant." He sits on the radiator. He is, for four minutes, the boy he was in September. "You want me to pray or leave?" "Sit there and be a Protestant quietly." He does. When he gets up he says: "I gotta go watch us lose." "We're favored?" "No. I just know."
**Audit hooks.** Caroline is not in the scene; the money fight is E9's. The plant is unnamed and fictional. Tanner is kind here on purpose: he lies to Wes five hours later.

---

#### `collapse_sat` — "Twenty-Five Points"
**Location:** Lambda Nu TV room; then Briscoe 4 North · **Time:** Sat Oct 24 · noon to 6:10 PM · **POV:** wes · **Target:** 1,200
**Purpose.** The Northwestern collapse as a floor-and-house comedy that goes sour by degrees, then a boy across the hall who lies with his eyes open.
**Beats.**
1. **Noon, the TV room.** A kickoff return to make it twenty-eight to three before halftime. Sully, on the carpet: "I'd like it noted that I'm happy. Somebody write down the time." Drew writes down the time. Rhett: "Don't. Don't be happy *at* it. It can hear you." Colin reading Carr through the second quarter "to keep it from getting cocky." Brick counts heads at the half out of habit. Tack: "I seen leads like that. Mostly from the other side."
2. The third quarter is a slow leak. A blocked punt that should be a touchdown and is a safety, somehow against them. Lincoln, on the porch rail, taking notes: "Explain how we score and it is bad." Nobody can. Twenty-eight to nineteen. A fifty-one-yard pass. Three interceptions *for* them that turn into nothing. Sully stops narrating. His laugh comes half a second late and then does not come.
3. Twenty-one seconds left: a nineteen-yard field goal. Twenty-nine, twenty-eight. Twenty-six unanswered. The room is very quiet. Herman B gets up and leaves. Colin closes the book: "The gentleman from Evanston has the floor." Tack: "That's a house that had it and didn't know what it had." He is looking out the window at the stakes when he says it.
4. **Briscoe, 5:30.** The lounge is a wake. Juice is on the couch with a two-liter that is not all pop and is drinking it the way he drank Thursday the eighth: steadily, to a count, looking at nothing. Teo takes the bottle, pours half in the sink, hands it back. Juice does not argue. "It physically can't," Juice says, to no one, about a lead.
5. **The hall.** Tanner, back from the Zeta watch party, tie pulled down, key in his door. He has avoided this hall for two weeks. Today he turns around and looks straight at Wes, and it is worse. "Hey. I read the thing. The blog." "Okay." "I just want to say it to your face, because I respect you. I was asleep. Thursday. That whole night. I didn't see anybody, I didn't sign anybody, I don't know what that kid did after he left." *Sign.* Nobody has said *sign* to him. He hears it leave his own mouth. His eyes do not move. **Choice `e7c4_tanner`.**
6. Tanner's door closes. Through it, in a minute, the click of a BlackBerry Storm. (He is telling someone there is a book at the desk. The player will know by Sunday. Wes will not.)

**Choice `e7c4_tanner` (major).** Prompt: *He said "sign." You hadn't.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Quietly, the two words from September. "You lie." | Say it | `tanner.bond` −3, `wes.temper` +1, flag `tanner:'youlie'` | It lands like a slap from his own hand; he posted those words with his whole chest once. "That's—don't quote me to me." "Somebody had to say it." His face does a thing a face does in church. He goes in. He is not wavering. He is cornered, and he reports the corner |
| Get Teo. Say it with a witness: "Say that again with Villarreal standing here." | With Teo | `tanner.bond` −2, `teo.bond` +1, flag `tanner:'teo'` | Teo comes out with a dish towel. Tanner says it again, shorter: no *sign* this time. Teo: "First time you said one more word, Hollis. I heard it through a wall." Tanner looks at the two of them like a jury and goes inside. Teo: "He's gonna tell somebody we know. You know that." "Yes" |
| "I hope you're okay, man." And mean it. | Leave a door | `tanner.bond` +1, flag `tannerWavering` | It is the one thing he had no defense built for. His eyes fill and he is furious about it. "Don't *do* that." "I'm not doing anything." "I know. That's—" The door. Twenty minutes later it opens four inches, and closes. He still makes the call. He makes it later, and he hates it |
`log`: "Northwestern 29, Indiana 28. Then Tanner, in the hall."
**Needle-drops.** "Boom Boom Pow" from a stereo two floors down, at a wake, somebody having missed the result.
**Audit hooks.** Game facts per §9 only (28-3; safety to 28-19; the 51-yard pass; 19-yard field goal, :21; 26 unanswered). No Kilroy's interior. Juice's bottle is not named. Tanner's slip is "sign," once; **Wes does not reveal that he knows about a page.** On every road Tanner tells Strickland about the desk book this weekend.

---

#### `cut_brunch` — "Diaries" (cutaway; Caroline/Reid, kept short)
**Location:** the Saab, the Read lot · **Time:** Sun Oct 25 · 1:40 PM · **POV:** caroline (close) · **Target:** 450
**Purpose.** The trigger. Reid, meaning nothing, tells her there is a book. Dutiful, uninterested, brief.
**Beats.** Back from the Tudor Room with his fraternity big's parents. He is driving her car, which he does. He parks and does not get out; his hand is on her knee and then it is her neck, and she tilts her head the correct eleven degrees and looks at the dashboard clock. She lets it go on for the length of a song she is not listening to. "You're a million miles away, Care." "I'm right here." (True. That is the trouble.) He talks, happy, with his thumb on her collarbone: Garrett has the whole pledge class writing diaries, where they were, minute by minute, like a deposition, it's insane, it's for the Dean. "And Hollis, the church kid, he comes up to Garrett last night white as a sheet. Says Briscoe keeps a guest book. At the desk. Some girl rules it off with an actual ruler." He laughs. "Kincaid's girl, right? The loud one from the internet. I like her. She made me sign in to drop off a *card.*" The cheek. "When did Tanner tell him this?" "I don't know, last night. Ten? Why?" "No reason. I like a timeline." He kisses her. She gives it back at the weight it arrived. "Your buddy's famous, by the way. Garrett had the blog up at dinner." "He isn't my buddy. He's in my study group." "That's what I said." He touches his nose.
**Audit hooks.** Short; nothing against her will; none of it for her; the camera stays on what she does with her face. She asks one question and it is about a time. **She does not ask about Thursday the eighth** (she asks only what a girlfriend with a tidy mind could ask). "Kincaid's girl" is in Reid's mouth, fondly. Stage 2: "buddy," "famous."

---

#### `lot_fight` — "Careful" · **TIER-1** (Wes and Caroline, 3 of 5; the fight)
**Location:** the Briscoe parking lot, the far row, under the one light that works · **Time:** Sun Oct 25 · 10:52 PM to 11:24 PM · **POV:** wes · **Target:** 2,400
**Purpose.** Their first real fight. It is about a document and a source. It is about something else, and she gets to the edge of it, and sees what the next word would admit, and does not say it. The cost of not saying it shows. Rule four holds, barely. It is the first time she has ever come to him, and it is a breach of her own rule, and they both pay for it starting tonight.
**Staging rules (hard).** The far row; the Saab nosed in next to the Accord, where it was parked in E2, E4 and E5. Nobody within sixty yards. **No line of this scene is audible to anyone but the two of them.** They stand a car's width apart the whole time: the distance is the point (§4 row: physical, none). She never raises her voice; she gets more precise. He gets quieter and cleaner, and for the first time in the series it is not the temper: **tells are not used in this scene**; `wes.temper` does not move. He talks with his hands, which he does not do. There is one laugh, early, and one at the end that neither of them is glad of.
**Beats.**
1. **The summons.** 10:52. He is in the lounge. Dani texted at 10:20: *getting food. u want. say yes* and he said yes. The phone: CORRECTIONS DESK, with no *Correction:* and no third person. *"The lot. Now, please."* The *please* is how he knows it is bad. He goes down the north stairs and out the dock door.
2. **The laugh.** She is standing against the Saab's fender in the wax jacket with her arms crossed and no newspaper, no notebook: nothing in her hands. "You've parked in the same spot since September." "I'm a creature of habit." "You're a creature of exits. It's the spot nearest the road." "Area Woman Notices." "Don't do me to me." It is almost a knock. It is the last easy thing.
3. **The ostensible subject.** "There is a book." She gives him the timeline the way she would give it to an editor: a pledge told his president at about ten last night that the Briscoe desk keeps a guest book that is ruled off by hand. She heard it at 1:52 this afternoon. "I'm telling you the minute so you know I'm not guessing."
   - *If `toldCarolineNames` (statement road or PRESS):* "You gave me two names on Tuesday, and I said I had to get it from where it lives. I have spent five days working out how to ask a university for a page without saying which page. And the house across from yours has known since last night exactly where it lives. So I am behind the people on it. I have never in my life been behind the people on it."
   - *If `names:'notyet'`:* "You said *when it's mine to hand you, you're first.* I'm not first, Kincaid. I'm after Tanner Hollis. I'm after Garrett Strickland. I found out what you were holding from the one person I can't ask a follow-up."
   - *If `names:'never'`:* "You asked me what the oldest thing on my shelf was. I went home and thought about that for an hour. It was a very good question. It was also a door you shut on my hand."
4. **What she wants.** The source. Not the name in print: the name to *her*, so that she can go to the person and ask for the page properly. "A document I can't trace is a rumor with a ruled line under it." He says no. He says it plainly and once: the source has a job, the job has a written warning on it, and the source did not show it to a newspaper. "She showed it to me."
5. *She.* He has said it. It is not news to either of them and it changes the air anyway. "I didn't say she." "No. I did." "You don't know who—" "I know who keeps a book at a desk with a ruler, I've signed it. In very small writing." (She has brought up the binder herself, glancingly, without the date. She does not know she has handed him something.)
6. **His case.** This is where he is articulate and it frightens him a little how much. Her paper has his name on it and not hers, and he agreed to that and would again; so he gets to say this: she is asking him to spend somebody else. "You want me to give you a person so your story can have a page. I gave you me. I don't have another one to give you that's mine." And: "You'd never burn a source. You told me that on a fire escape before I knew your last name. I'm not going to do it for you."
7. That hits something he cannot see the bottom of. **[SEALED: she has heard, in his mouth, the one rule she broke at fourteen. Nothing on the page says so.]** She goes white and then very exact. "That was unkind." "It was accurate." "Don't use my line." "You left it lying around."
8. **Why is it yours?** (bible: the question she will not answer.) He asks it as a statement, because it is night and it is suspended and he is still, even now, playing inside her rules: "Statement. Your editor told you you're a source and not a reporter. You run it anyway, alone, with nobody over you, about a house you're in every weekend. I don't know why it's yours. I think you do." "Received." Nothing else. Seven seconds. He has never seen her not have the next sentence. **Choice `e7m5_rule4`** lives here: the sentence with Reid in it.
9. **The edge.** She comes back from the silence on the attack, because that is how she comes back from anything. This is the speech; draft it clean and do not decorate it:
   > "You're being careful with me. That's what this is. You've been careful with me since Tuesday. I have watched you be careful with a vending machine, Kincaid, I know what it looks like. You answer a question with a question and you stand a car away and you're so *reasonable.* I didn't agree to careful. I agreed to someone who'd tell me I was wrong to my face in a library. And now there's a—you go upstairs and you make it official on the internet and since then you're careful, and it's all for—"
   She stops. Not a trailing-off: a stop, like a hand closed on a wire. Her mouth is still in the shape of the next word. Her eyes go to the fifth-floor windows and come back, fast, and she knows he saw them go. The cheek goes in hard enough that he can see it from a car away.
   What she says next, level, a half-second late, to the asphalt: **"—for things that break. You save it for things that break. I'm not one. That's all I meant."**
10. He has half of it. He knows which word she swallowed. He does not know what it would have cost her to say it, only that it would have cost something, because he has never seen her pay to keep a sentence in before. **Choice `e7c5_fight`.**
11. **The end.** However it goes, it ends the same way. She uncrosses her arms and for a second has nothing to do with her hands, and puts them in the wax jacket's pockets, which is his move, and she hears herself make it. "The study group will not meet on Tuesday." "Whitlock." "The room has been released. I released it this afternoon. Before I came." So she had decided before she got here; she came anyway. "This was a mistake. Not the—coming *here* was a mistake. I have a column. I stood in a parking lot under a light." "Nobody's out here." "You don't know that. I don't know that. That's what a column is." The second laugh, one breath, not glad: "I've never had a fight before. Is it always this *stupid*?" "I don't know. I don't have them either." She gets in the Saab. It turns over on the second try. She does not knock on anything. She does not say good night. **There is no 11:57.**
12. He stands there. At the far edge of the lot, by the sidewalk, somebody small is standing very still under a tree, holding something in both hands. By the time he has made sure, she is walking toward the dock door, not fast. (He sees Dani. He does not know how long she has been there.) A Jeep with the doors off goes down Fee Lane behind him with a bulldog in the passenger seat; he does not turn around for it. (In the Jeep, Rhett Strand, who has seen two shapes a car's width apart under a light and recognized the posture of both, says to Herman B: "Oh, good. They've started." The dog does not answer. Nobody else is in the Jeep. This is the whole of the bible's line.)

**Choice `e7m5_rule4` (minor, hidden ◆).** Prompt: *There is a sentence with Reid in it. It is a question.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Don't. Rule four. | Hold | `caroline.trust` +1 (cap), flag `rule4:'held'` | He lets the seven seconds be seven seconds. She notices what was not asked. She always does. Later it will be the one thing from tonight she is able to write down without her hand shaking |
| Make it a statement. "Statement. Somebody told you there was a book, at a table, and didn't know what he was telling you." | The gap | `caroline.tension` +1 (cap), flag `rule4:'gap'` | "Received." Then, very low: "You've gotten good at that." "You invented it." "I invented it for *me*" |
| Ask it. "Does Reid know what you do at eleven o'clock on a Wednesday?" | Break it | `caroline.trust` −2, flag `rule4Pushed`, `rule4:'broke'` | "Rule four." Flat. "That's a forfeit, and there's no game to forfeit in, so it's just a thing you did." The speech at beat 9 still comes, shorter and colder, and stops at the same word. Rule four has now been broken once, by him, and they will both date it |

**Choice `e7c5_fight` (major).** Prompt: *"That's all I meant."*
| Option | Tag | fx | Result |
|---|---|---|---|
| Let her have it. "Okay." The *I heard you* one. | Don't press | `caroline.trust` +2 (cap), `caroline.ledger` +1, flag `fight:'okay'` | "Which—" she starts, on reflex, and shuts her eyes. "No. Don't tell me which." He doesn't. He has paid to let a lie-by-curation stand, in front of the only person who knows it is one, and she watches him pay. It is the option she will be least able to forgive him for, because it was kind |
| The binder. "In nine-forty-one. Out nine-forty-three. October third. I never asked you. I'm not asking now. I'm telling you I can read small writing." | The exhibit | `caroline.tension` +1 (cap), `caroline.trust` −1, flag `fight:'binder'`, `usedBinder` | Still as a photograph. "That's a public record." "Posted is public. You said that." "I made an error in the hour." "For two minutes." "Yes." "What did you come up there to say?" She will not fabricate. "I'm not going to tell you." "On or off?" "It's night, it's suspended, and I'm standing in a parking lot. Pick whichever is worse." He has used a thing with a clock on it, which is legal. It is the first time he has ever fought her to win a point. She looks at him like a locked door that has just spoken |
| Say the true thing about himself instead. "I'm not being careful with you. I'm being careful with her. Those aren't the same and I'm not sorry about either." | Dani, plainly | `caroline.trust` +1 (cap), `caroline.tension` +1 (cap), `dani.trust` +1 (cap, hidden), flag `fight:'her'` | He said the word she wouldn't. He said it without any heat in it at all, as a fact about a person he owes. She takes it like a correction she has to sign. "…No. They aren't the same." A breath. "She's lucky." It is out before the editor gets to it; it is accurate; and it is as close as she comes in this episode. "That isn't a statement. Don't receive it." "I didn't hear anything." "*Good*" |
`log`: "Sunday night. The Briscoe lot. The room has been released."
**Needle-drops.** None. A lot light that buzzes. The Saab failing once to turn over.
**Audit hooks.** **Private:** far row, no audience in earshot; three distant watchers (Dani on the sidewalk, Rhett passing, and, by absence, Whitney at Read) who get a picture and no sound. **She never names Dani. She never says "your girlfriend," "her" as a completed clause, "jealous," or anything narration could not deny.** The stop at beat 9 is physical (mouth, eyes to the fifth floor, cheek) and **narration does not interpret it**; Wes's read is limited to "which word," never why. No "Wes." No "sorry" ("That was unkind" is the ceiling). No touch; a car's width throughout. **Temper: none.** This is the man who can be angry at her and have nothing happen; do not write tells. Rule four: Reid's name is not spoken by Wes except on `rule4:'broke'`. **[SEALED]** beat 7's whiteness is unexplained; beat 8's question is not answered; nothing about a sister, 2005, or why she is "in that house every weekend." The laugh requirement is met twice. She breaches her column and names the breach herself. `otr.played` 4; nothing off the record is quoted (the fire-escape line he cites is "I don't burn sources," which she said in daylight terms; if the drafter cannot source it to an on-the-record moment, cut the attribution and keep "You'd never burn a source").

---

#### `cut_gyros` — "Two" (cutaway) · **TIER-1** (Dani's first real moment)
**Location:** the sidewalk on the east edge of the Briscoe lot · **Time:** Sun Oct 25 · 11:09 PM to 11:23 PM · **POV:** dani · **Target:** 600
**Purpose.** She sees it. One thing lands. She does not say it, to him or to herself in words. The player can tell it is filed.
**Beats.**
1. Two gyros in foil from Kirkwood, extra sauce on one because he never asks for it and always wants it. Cold hands. She cuts through the lot because it is shorter.
2. She sees the Accord first, because she knows it. Then him. Then a girl by a little foreign car, arms crossed, the jacket from the food bins. No sound at this distance; the light buzzes louder than they do. She stops under the tree because walking up on somebody's study-group fight is rude, and she was raised right.
3. What she sees, as facts, in order, no adjectives: He is not standing how he stands. He is not on his heels with his hands put away. **His hands are out of his pockets. He is talking with them.** The right one, the one with the knuckle, is open in the air between him and that girl, palm up, like a man explaining a play. She has been with him sixty days. She has had those hands on every part of her. She did not know they did that.
4. The girl says something long. The girl stops in the middle of it. Even from here you can see it is the middle. The girl looks *up*, at the building, at about the fifth floor, about the fourth window, and Dani, who lives behind the fourth window, takes one step back under the tree before she has decided to.
5. He answers. Whatever he says, his whole body says it. She has seen him be polite, and still, and kind, and funny on a delay. She has seen him want her. She is trying to think of one time she has seen him *argue.*
6. She looks at the two gyros. She had one job, which was two sandwiches. She unwraps hers and eats it standing up under the tree, all of it, watching, the way you watch the end of a game when you already know the score. The other one goes cold in her other hand.
7. The foreign car leaves. She walks to the dock door at a regular speed. She counts something on her fingers: not three things this time. One. She closes the finger back into her fist and keeps it there.
**Audit hooks.** **No sentence states a conclusion.** No "she knew," no "like that," no comparison between how he looks at the two of them; **the bible's line is not said or thought.** Dani does not know about the column, the blog or the game. She likes Caroline and nothing here is contempt. The filed thing is one image: his hands.

---

#### `gyro_desk` — "Cold" · **TIER-1** (Dani)
**Location:** Briscoe 4 North, his room; Isaiah at the evening session's replacement (the lounge, standing still, with a ball) · **Time:** Sun Oct 25 · 11:35 PM · **POV:** wes · **Target:** 700
**Purpose.** He tells her the truth within the half hour, as he did with the coat. She already has it. She gives him a sandwich.
**Beats.** She is on his bed with her shoes on, which she never does, and the gyro on his desk in its foil. "Yours is cold. It was hot when I bought it. Eat it anyway, I paid for it." **Choice `e7m6_gyro`.** Then she is funny, on purpose, for five minutes: mock trial drew her a client who "wore a wire to his own wedding"; Trevor has learned *elevator* and forgotten *Tuesday.* He eats. The sauce is the extra one. She watches him notice it. "I always get you the extra. You never ask. You want me to stop?" "No." "Then *ask* once. Just so I hear what it sounds like." "Can I have the extra sauce." "Wow. No. That was terrible. Work on it." She kisses him, onion and all, and goes up to five. In the doorway, not turning around: "Carmel. You ever fight with me, I want the hands." "What?" "Nothing. Go to bed."

**Choice `e7m6_gyro` (minor).** Prompt: *She hasn't asked.*
| Option | Tag | fx | Result |
|---|---|---|---|
| All of it he can give. "That was Caroline Whitlock. Zeta knows there's a book at the desk; a pledge told them last night. She wanted me to give her your name. I didn't." | Tell her | `dani.trust` +1 (cap), flag `gyro:'told'`, `daniKnowsZetaKnows` | "They know about the book." She does the job first: that is who she is. "Okay. Okay. Then the page ain't safe in it." (She is right. On every road it is already too late or she is not permitted to move it; see §5.) Then: "And she came here. To the lot. At eleven." "Yes." "Huh" |
| The short true version. "Study group. We had a fight. About the story." | Short | flag `gyro:'short'` | "I saw." A beat. "I didn't hear nothing. I was by the tree." She lets him know exactly how much she has, which is no sound and one picture |
| Wait for her to ask. | Wait | `dani.trust` −1, flag `gyro:'waited'` | She doesn't ask. She tells him about the wedding wire. At the door: "You'd have told me about a coat inside an hour." She leaves it there, where he can trip on it |
**Audit hooks.** He does not out The Fifth Paper's author on any option. "I want the hands" is the only sign of what she filed, and **she does not explain it.** No breakup language anywhere. They are warm; that is what makes it land.

---

#### `cut_midnight` — "Fine, Four Times" (cutaway; Ruth Ann, piece one; Whitney, piece two)
**Location:** Read Center, the room; the hall bathroom · **Time:** Sun Oct 25 · 11:41 PM to Mon 12:30 AM · **POV:** ruthann · **Target:** 550
**Purpose.** The hurt she hides. Ruth Ann counts. Whitney writes down a time.
**Beats.** Caroline comes in at 11:41 by the clock radio (Ruth Ann looks at clocks now; she started on a certain morning at 4:10). "How was the library?" "Fine." She hangs the wax jacket on its hanger, not the chair. She sets up the ironing board. At a quarter to midnight on a Sunday she irons a blouse that is already ironed: collar, yoke, cuffs, the order her mother taught her. "Are you well?" "I'm fine." She takes her hair down and puts it back up, better. She writes a thank-you note to the fraternity big's mother for brunch, stamps it, squares it. "Did something happen?" "Nothing happened. It's fine." Ruth Ann cannot lie and so has a sense for the grain of it: these are not lies. They are the word *fine* being used as a door. The fourth is to the mirror. On the desk the BlackBerry is face down and has not lit. Caroline looks at it at 11:57, exactly, and Ruth Ann sees her look, and sees it not light, and sees her not send whatever she sends at that minute every night. Ruth Ann, to her pillow: "That's four." "Four what?" "Nothing. I count things. It's how I was raised." In the hall bathroom Whitney Blanton is doing a face mask and watches Caroline wash hands that are clean. "Late library." "It closes at midnight." "On Sundays it closes at *two,* honey." Caroline does not answer, because any answer would have a minute in it. Whitney, back in her room, opens her legal pad to a page with no heading and writes: *Sun 10/25. Saab out by 10:45. In 11:41.* She does not write a name. She does not need one yet.
**Audit hooks.** An immaculate Caroline is a siren (leads 2.7) and nobody says so. Ruth Ann's piece: four *fines* and an unsent 11:57. Whitney's piece: a car and two times. **Neither acts.** No one connects the Saab to Briscoe on the page. Wells' Sunday hours are a guess: keep Whitney's line as her claim, not narration's.

---

### ACT THREE — SIX NIGHTS (Mon Oct 26 – Thu Oct 29)

#### `chapter_drew` — "Question Nine" · ★ FORK 2
**Location:** Lambda Nu, the basement chapter room (the Ohio stain, the knocking radiator) · **Time:** Mon Oct 26 · 9:00 PM · **POV:** wes · **Target:** 1,000
**Purpose.** The house accuses its treasurer. Wes is the reason the house knows what Drew knew. The day's news hands him a private joke he has nobody to make it to.
**Beats.**
1. Pledges on the back wall. Colin with the croquet mallet. He opens with the mail: a letter on a law firm's paper, hand-delivered. **The house corporation's note has been sold.** The new holder is a company none of them has heard of, **JRD Holdings LLC**, and the note is callable on sixty days' notice. Colin reads it in his seminar voice and his hand is not quite steady on the mallet. "For the pledges: we now owe the same money to a stranger."
2. Brick does not stand up; he doesn't need to. "Somebody's been walking our numbers across the street since August. Lindquist said so himself, on bid night. Funny thing for the fella to say." He lays it out like a play: Drew pledged Zeta in '07 and quit. Drew's daddy is Zeta '79 and gets the housing board's emails. Drew knew the arrears to the dollar before the survey. "And three weeks back a blog prints our mortgage." Heads turn. Not to Wes. To the chair with the clipboard.
3. Drew does not defend himself. That is the terrible thing. He caps his pen. "I've kept this house's books for two years. They're right. That's all I've got." Rhett: "Darling, say *something.*" Tack is watching Brick, not Drew.
4. Wes is on the wall with a dish towel. He is the one who told a newspaper, on the record, what a surveyor's clipboard said. Nobody in this room knows that except Colin, who looked at Drew in a kitchen and let it lie. A pledge does not speak at chapter unless recognized. Colin's eyes come to the back wall and stay a half second. **Choice `e7c6_drew`.**
5. Colin rules from the chair: no vote tonight; the books go to him; Drew keeps the clipboard "until someone shows me a fact, and I mean a fact with a date on it." Mallet.
6. Out, on the stairs, Teo has a radio on in the kitchen for the dishes and it is the news: the Senate majority leader has announced that the merged bill will carry a public option, with a door in it for states that want out. Wes stops on the stair. *It's not dead. He left the door open on purpose. You heard a eulogy. I heard a negotiation.* September ninth, a vending machine. He has been right about one thing for forty-seven days and there is exactly one person he could say it to, and it is 9:50 on a Monday and nobody is going to text anybody at 11:57. He goes and dries the pot.

**Choice `e7c6_drew` (major ★, FORK 2).** Prompt: *The chair is looking at the back wall.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Step off the wall. "Permission to speak. The mortgage in the blog came from me. I said it to a reporter, on the record, in October. Drew didn't walk anything anywhere." | Defend him | `drew.bond` +3, `lambda.standing` −1 now, `brick.interest` +2, `colin.bond` +1, `wes.want` +0, flag `drew:'defended'`, `houseKnowsSource` | The radiator knocks into the silence. Brick's face does two things in order. Colin: "The pledge is recognized, belatedly. The chair notes that it knew, and sat on it, and that the treasurer has taken three weeks of looks on the chair's behalf." It is the first time anyone has seen Colin be ashamed in public. Drew does not look grateful. He looks like a man doing a sum. → `drew_2007` |
| Stay on the wall. Afterward, go to the man who made the case. "Brick. Sir. How do you know what Drew's dad gets in his email?" | Ask Brick | `brick.interest` +2, `lambda.standing` +1, flag `drew:'askedBrick'`, `moleClue` ◆ | He keeps the rule and breaks the peace by another door. → `brick_truck` |
`log`: "Monday chapter. A letter from a stranger, and a chair with a clipboard."
**Needle-drops.** Colin plays the room in with Springsteen's "Atlantic City" again (*debts no honest man can pay*); it is the second time the player has heard it this episode, and the first was in a girl's room.
**Audit hooks.** JRD Holdings is a name on a letter; **nobody connects it to any family in E7** (E8, Caroline, the Secretary of State search). Drew is innocent and the scene must make him plausible. Brick is persuasive and loves the house. No option reveals Caroline as the reporter: "a reporter" only. The public-option beat is the day's real news (Oct 26) and is the scene's ache: **he does not text her; he has never initiated.**

#### ★2 BRANCH A — `drew_2007` — "Rule One"
**Location:** the Lambda Nu kitchen, after chapter · **Time:** Mon Oct 26 · 10:20 PM · **POV:** wes · **Target:** 900
**Beats.** Drew dries; Wes washes; it is the only way Drew can talk. "You didn't have to do that." "I did, actually." "No. I mean it was true, so it wasn't generous. I prefer that." Then, to a pot: why he left Zeta. Fall of his freshman year, a mixer, a pledge went down the Den stairs and his wrist was pointing the wrong way. The actives said morning. "And there was a kid in my class standing in the door of the phone alcove. Smiling. Real friendly. He'd been told to stand there and he was doing a good job. He said, *Rule one, nobody calls,* like it was a bit." A beat. "They still say it. I'd bet money. They said it to that boy from Batesville's whole class, with a shoebox." "Who was the kid in the door?" Drew hangs the towel on the oven handle, squared. "He's their social chair now. He's a nice guy. That's the thing I can't get anybody to understand about it. He was *nice* about it." Somebody drove the kid in at four. Drew doesn't know who. Drew went home at Thanksgiving and told his father he was done, and his father has not asked why in two years, "which in my family is a kind of love."
**fx.** `drewTold2007`, `case.owen` +1 (cap), `reid.radar` +0; flag `knowsRuleOne`.
**Audit hooks.** Drew does not know about Strickland's drive, the bench, or Brick. He names Reid only as "their social chair." No amnesty-law talk. Wes now holds: a page with a name on it, and a man who saw the same name in a doorway two years ago. He tells no one tonight.

#### ★2 BRANCH B — `brick_truck` — "Publicist"
**Location:** the gravel behind Lambda Nu; Brick's Ram, engine on · **Time:** Mon Oct 26 · 10:20 PM · **POV:** wes · **Target:** 900
**Beats.** Brick with the window down, Kid Rock low. "Kincaid. You got a question, you ask it at lineup." "It's not a lineup question, sir." Brick answers too fast and too much: everybody knows about Lindquist's old man, it's on the alumni listserv, a guy he knows over there forwards him stuff, there's no secret. "A guy you know over there." "I been around four years, pledge. I know guys in every house on this street." He counts off houses on his fingers. He gets to Zeta and skips it, and then goes back and says it, which is worse. Then the turn he always makes, to love: he has put more hours into this porch than anybody living, he'd take a bullet for Sullivan, for *Ostrowski.* It is all true. His left hand is on the wheel at twelve o'clock the whole time and the knuckles are the wrong color. "You got a look, Kincaid. I told you that in September." "Yes, sir." "It's worse now." Wes: "Yes, sir." Driving off, Brick does not use his signal. Tack is on the back step in the dark with sunflower seeds. "He tell you about all the guys he knows?" "Yes." "Mm." Spits a shell. "Fella talks that long, he's talking to somebody else."
**fx.** `moleClue` ◆, `tack.bond` +1; Drew stays under the cloud (`drew.bond` −1; he tells nobody anything until S2).
**Audit hooks.** Brick is not unmasked. Nothing says "bench," "2007," "Strickland." The clue is rhythm: too fast, too much, the skipped house.

---

#### `wells_empty` — "Released" · **TIER-1** (Wes and Caroline, 4 of 5: the absence)
**Location:** Wells Library, fourth floor · **Time:** Tue Oct 27 · 8:28 PM · **POV:** wes · **Target:** 500
**Purpose.** He goes anyway. The cost of Sunday, in a clipboard.
**Beats.** The room. The door that doesn't latch, open four inches for nobody. On the clipboard the line for 8:30 has *Kincaid, W.* in the librarian's hand and a pencil stroke through it, and in the margin, in very small slanted writing: *released, 10/25, 4:10 p.m.* She gave the time to the minute. (He knows what that means about a sentence and so does the player; she released it and told herself a reason.) Two sophomores are in there doing organic chemistry on the whiteboard where a T-account was. He stands in the stacks a full minute with FIFO in his bag. He does the problem set at a carrel by himself and gets the LIFO question wrong and knows who would have enjoyed that. On the way out he knocks twice on the end of a shelf, to nobody, and is embarrassed. 11:57 comes and goes on the walk home. He has checked his phone at that minute for six weeks without knowing he did. He knows now. Third night.
**Audit hooks.** She is not in the scene. He does not text. The pencil note is the only Caroline on the page, and "4:10" is before she drove to the lot. One knock, self-aware; no self-pity in the prose.

---

#### `clinic_wed` — "Fifty-Eight Again"
**Location:** a flu-shot clinic in the Indiana Memorial Union, folding tables, a line · **Time:** Wed Oct 28 · 3:20 PM · **POV:** wes · **Target:** 900
**Purpose.** Hannah, held since E5. Ruth Ann and Wes, the friendship's second thread. Marcus. An invitation to Dunn Street.
**Beats.**
1. Naveen has made the floor go: the President declared a national emergency over the weekend and Naveen has been saying "national emergency" at breakfast since. The new vaccine is "a week out, maybe two"; this is the regular one. Sully: "So it's a practice shot."
2. Station four: **Ruth Ann Yoder**, hair pinned, gloves, doing the paperwork for a second-year who does the needle. She sees him and is plainly glad, and plainly tired around the eyes. A factual question, because that is what she asks: "Your watch. Does it change itself for the time this weekend, or do you have to tell it?" "You have to tell it." "Good. I like a thing you have to tell." She has slept badly since Sunday; her roommate irons at night. She does not say this. She says: "Did you know there's a vaccine now for the thing that—there are some fevers a child doesn't have to have anymore. I hand out the sheet. I've read it forty times." He doesn't know what he has been told. He says, "That sounds like a good sheet." It is the right size of answer.
3. **Hannah** at the end of the tables in the nursing quarter-zip, Garmin, chapped hands. Two fingers inside his left wrist before hello. She reads his watch against hers. "Sixty-six." "Is that bad?" "It's not fifty-eight. Who are you fighting with?" **Choice `e7m7_pulse`.**
4. A bike wheel comes through the door ahead of the person carrying it: **Marcus Hale**, grease to the elbow, a CUTTERS T-shirt that is not a costume yet. "It's not a bike, it's a lifestyle with a chain." He shakes Wes's hand with his clean wrist. He is easy; he likes Hannah out loud; he calls her "Reyes" and she lets him. There is no test in him. Wes likes him and it costs nothing, which is new.
5. Hannah: "His team's got a walk-up off Dunn. Halloween. Come by. Bring her, I want to meet the one who makes you sleep less." "You'll like her." "I already like her. She's on Facebook holding a hot dog like a trophy."
6. Juice, who has been in the line behind them the whole time and has not said one word to her, gets his shot from a stranger and leaves by the other door.

**Choice `e7m7_pulse` (minor).** Prompt: *Two fingers on your wrist. She was there the last time it mattered.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "A friend. It's dumb. It's about a newspaper." | True, small | `hannah.bond` +1, flag `pulse:'friend'` | "It's sixty-six about a newspaper." She lets go. "Okay." His *okay,* flat, a complete sentence. He hears himself in it and hates it a little |
| "Nobody." | Close it | flag `pulse:'nobody'` | "That's a person." She does not push. She has really good endurance and has decided not to use it on him anymore |
| "You eating?" | Turn it | `hannah.bond` +1, flag `pulse:'turned'` | She laughs: he got her with her own line. "I'm *eating.* I'm happy, Wes. It's embarrassing. I keep waiting for the bill" |
`log`: "Wednesday. A flu shot. Hannah counted."
**Audit hooks.** Ruth Ann's line is about a sheet of paper; **Samuel is not named**; Wes does not understand it and the prose doesn't either (E8, LaGrange). She is still a little afraid of him and is kind anyway. Hannah knows April 2008 and no one says so. Marcus is likable. The clinic's vaccine specifics are vague on purpose (unverified). Juice says nothing.

---

#### `lincoln_kills` — "Sir"
**Location:** the comedy room on Walnut (unnamed), open-mic night · **Time:** Wed Oct 28 · 9:40 PM · **POV:** wes · **Target:** 800
**Purpose.** A full room laughing, three days after a parking lot. Lincoln finally kills, and the ten minutes are about Wes. Then a small cold letter.
**Beats.**
1. The floor in a row: Dani with her hand in his back pocket, Teo, Sully, Naveen with the camcorder, Isaiah (no monitor now; it went back Friday; "the treadmill lady's the fifth"), Kasia at the bar with a girl's cardigan over her arm that is not her cardigan. Ruth Ann, brought by Kasia, a Coke.
2. Lincoln, notebook open to a page headed LAUGH (4). He does the last one for ten minutes, as he was told in September. The bit: he has a friend. "He is very large. He was built to hurt people and nobody told him. He calls everyone *sir.* He called the pizza man sir. He called a *dog* sir. I asked him, why do you say sir. He said, *it's polite.* I said, in my country, when a man this size is this polite, we check for the exits." The room goes. "He holds every door. I have not touched a door since August. I am not sure I still can." "I told him a joke. He said, *Okay.* I waited. That was the review." Dani is crying laughing, pounding Wes's knee. "Last week his name was in the newspaper. I said, brother, you are famous. He said: *It's not ideal.*"
3. It is him. Every line. He is laughing, really, the shoulders, and under it something is noting that a friend on a stage with a notebook has seen the exits, and the size, and has drawn exactly the right conclusion and made it funny, which is the kindest possible thing to do with it. Ruth Ann laughs on the fourth beat of every joke, late and startled. On "built to hurt people" she does not laugh. She looks at Wes's hands on the table and then at her Coke.
4. After: STRONG AUDIENCE. Lincoln, shaking: "They laughed in the *middle.*" "They did, sir," says Wes, and Lincoln points at him: "This. This is the act."
5. On the sidewalk Lincoln opens an email on Naveen's laptop bag, printed, because he prints things: his business-writing instructor, **Ms. Garrity†**, would like to "chat about your file" before the drop deadline. "What is *my file*?" "Your application, probably. Essays." Lincoln folds it very small. "I see. Yes. My essays." He does not say anything funny for the rest of the walk.
**Audit hooks.** The club is unnamed; no real comic. The set never says Carmel, temper, or a hand. Ruth Ann's non-laugh is her one beat here (it is not one of her two Caroline pieces; it is the friendship thread). Lincoln's file: nothing explained (agency-written application; E9-E10, S2). Kasia's borrowed cardigan is Audra's and nobody remarks on it.

---

### ACT FOUR — THRILLER (Sat Oct 31 – Sun Nov 1)

*Iowa beat Indiana 42-24 at noon, after Indiana led by fourteen in the second half and gave up twenty-eight in the fourth quarter. It is the second Saturday in a row. Nobody on the floor mentions it after three o'clock; that is the joke, and it is made once, by Sully, dressed as a balloon.*

#### `dani_rosie` — "We Can Do It" · **TIER-1** (the Wes/Dani scene; heat 5; fully dramatized)
**Location:** Dani's room, Briscoe 5 · **Time:** Sat Oct 31 · 6:40 PM to 7:50 PM · **POV:** wes · **Target:** 1,700 (about 1,100 of it the sex, on the page, door to door)
**Purpose.** The episode's romance scene. Fierce and good. Direction (§4.1): *absence inside presence.* She is more present than she has ever been, on purpose; he is with her and, for a stretch, not; she says so in four words and does not say where.
**Beats.**
1. Costumes on the bed. Hers: a blue work shirt of Ray's with the name patch still on it (RAY), a red bandana with white dots, her hair up in it, the sleeve rolled to make the muscle. "Rosie. The Riveter. My nonna did it for real, in East Chicago, they made *tank* parts. I ain't even in costume, I'm in a family business." His: a fedora that was his grandfather's good hat, a brown jacket (not the Carhartt; a thrift-store leather from the Opportunity House that smells like someone's garage), a length of clothesline for a whip. "Indiana Jones." "Indiana Jones is a grave robber with tenure. He doesn't publish. He's never once cited a source." "Carmel. You're dressed as him." "I contain multitudes." "You contain a *hat.*"
2. She puts the hat on him and looks, and the look goes on. Jess is in Valparaiso. Kristen's music is on next door, loud, getting ready ("Bad Romance," the song that came out Monday and has been through that wall eleven times). Dani locks the door and leaves the bandana on.
3. **The scene (draft it in full; literary-raw; plain words; no summary).** She starts it and she does not let it be slow. There is something she is doing tonight that she has not done before: she is keeping him *here.* Her hands on his face when he kisses her, turning it back to her when it drifts. She undresses him like she is taking inventory, the jacket, the shirt, the belt with a pull that makes him laugh into her mouth, and stops at the watch and taps the crystal twice with a fingernail, "this stays, I know, it's got *tenure,*" and he laughs again. Ray's work shirt stays on her, open, the name patch against his chest. She gets on top because she wants to see. She takes him in her hand and then inside her without ceremony and says "there" like setting something down where it goes. She moves hard. She tells him what she wants in the short imperative she uses for euchre: *harder, no, your hands, give me your hands,* and puts them on her hips and presses down on them until he is holding her as hard as she wants to be held, which is harder than he has ever let himself, and nothing bad happens, and she grins at him like she won a bet. The carefulness is almost gone with her now; the scene should show it nearly gone. He turns them over. She says "*yes,* okay, *there* you are." It is good. It is the best it has been. The bed narrates; Kristen's wall narrates back.
4. And somewhere in the middle of it he goes. Not far. A parking lot; a girl's mouth stopped on a word; *for things that break.* He is inside one woman who has never once treated him like he would break anything, with his hands exactly where she put them, and for six or eight seconds he is turning a sentence over to find what was on the other side of it. His body does not stop. She feels it anyway, the way you feel a room when someone has stepped out to take a call. Her heel comes down on the back of his thigh. "Hey." He comes back. She holds his eyes after that, deliberately, to the end. She comes with her teeth in the side of her own hand, and then he does, his forehead on Ray's name patch, and she keeps her hand on the back of his head, not his neck, for a while.
5. After. The bandana is over one eye. She fixes it in the mirror with her back to him and says it to the mirror, light, no charge on it at all: **"You were somewhere else."** **Choice `e7m8_else`.**
6. She ties his clothesline whip into a bow on his belt loop. "Come on, Doctor Jones. I want to see a white boy do 'Thriller' on a public street." At the door she looks back at the bed for a second like a person checking they have got everything.

**Choice `e7m8_else` (minor).** Prompt: *She said it to the mirror.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "Yeah. For a second. I came back." | Own it | `dani.trust` +1 (cap), flag `else:'owned'` | "I know you came back. I'm the one who got you." She tugs the bandana straight. "I ain't asking where. I'm saying I felt the draft." She is smiling. It is a real smile and it has something set down behind it |
| "The page. Tanner. All of it." | The true, easier thing | flag `else:'page'` | It is true; he has been there all week too. She takes it. "Sure. That." She lets him have it the way you let somebody have the last fry, having noticed which one he reached for |
| "I'm right here." | Deny | `dani.trust` −1, `dani.bond` −1, flag `else:'denied'` | "You're here *now.*" Mildly. "Don't tell me I didn't feel what I felt, Carmel. I got a body, it's very good, it knows things." She kisses him so he will stop talking. It works |
`log`: "Halloween, the fifth floor. Rosie the Riveter and a hat."
**Needle-drops.** "Bad Romance" through Kristen's wall (released the Monday before); then, as they leave, somebody's door on four playing "Thriller," and somebody else's, and somebody else's.
**Audit hooks.** **Dramatized, not summarized: the primary intimacy is on the page from the lock to the mirror.** Both are 18; say nothing that reaches before it; **no duration phrasing of any kind about anyone's sexual history.** No verbal consent beats; desire is in initiative and momentum. **The watch stays on** and is touched as a joke. His carefulness is nearly gone with Dani (her hands on his, pressing). The absence is six or eight seconds and **Caroline is not named in narration**: "a parking lot; a girl's mouth stopped on a word" is the limit, and it is a sentence he is puzzling at, not a fantasy; nothing sexual attaches to it. Hand on the back of his *head,* not his neck (the neck is reserved for E9). Dani does not say where, or who, or "like that." She is not sad in this scene. She is paying attention.

---

#### `party_nu` — "Different Lincoln"
**Location:** Lambda Nu, the porch and front rooms · **Time:** Sat Oct 31 · 8:30 PM to 10:30 PM · **POV:** wes · **Target:** 1,300
**Purpose.** Big fun. The whole ensemble in costume, minus the one person who is not allowed on this porch, whose absence nobody but Wes has any reason to feel. Pledges work the door until 10:30 under the no-pledge-alone rule.
**Beats (a costume roll; give each one a line and keep it moving).**
- **Rhett** as the singer from the VMAs in red lace to the crown, on the porch rail, champagne in a Solo cup. On Wednesday the President signed the hate-crimes bill; Rhett has been toasting it for three days. "Darling, I'm federally protected. Touch the veil and it's a felony."
- **Lincoln** as Abraham Lincoln: stovepipe, chin beard in eyebrow pencil, beside the chicken-wire Herman B from homecoming, which is still up. "Tonight I am the correct Lincoln. I have freed no one. Ask me about the bank." He is not a brother and nobody on this porch has noticed since September.
- **Sully** as the balloon: a silver trash-bag dome on a hula hoop. "I'm not in it. Nobody's in it." His laugh is on time tonight; Wes clocks that it is on time and what that probably means.
- **Teo**, referee stripes and a real whistle, working the door with a clicker. "Capacity's a hundred forty. You're a hundred forty-one. Wait for a guy to leave." "It's a *house.*" "It's a house with a mortgage."
- **Naveen**, a sandwich board: **[citation needed]**. People keep standing next to him for photos while making claims.
- **Isaiah**, red leather-look jacket from the Goodwill on the west side, one glove. He will not dance; he is under instructions. He will do the head. He does the head, once, on the count, and forty people scream.
- **Juice** in his own green scrubs and a stethoscope. "I'm a doctor." "You're pre-med." "It's a costume of the future." He has a cup and is drinking it to a count. Teo watches the cup.
- **Colin**: tweed, a name tag: HELLO MY NAME IS *A FACT.* "I'm only a fact if a historian picks me up. So far, no takers."
- **Brick**: a coach's polo, a whistle, a clipboard. It is what he wore Thursday. "I'm a pledge educator." "That's not a costume, sir." "Scariest thing here, Kincaid."
- **Tack** on the top step: gray T-shirt, UK cap, coffee. "I'm a Kentucky fan in Bloomington. Ain't nothing on this street scarier." He is not drinking; he does not on crowd nights. He is watching Jordan Avenue like a perimeter.
- **Drew** (on `drew:'defended'`: at the keg, lighter than anyone has seen him, an accountant's green eyeshade, "I came as myself with a hat"; on `askedBrick`: upstairs with the books and the door shut).
- **Kasia**, braids, black dress, white collar, dead-eyed, at the unplayable grand: "Thriller" as a funeral march. And beside the piano, in a leather flying cap and goggles pushed up, a white scarf, a senior Wes has seen once across a tea he was not at: **Audra Kessler**, K-Rho Standards, who is here to see which boys her freshmen are standing near, and has been standing near the piano for forty minutes.
- **Dani** takes one look at the door clicker and is running the porch inside ten minutes. Rhett: "Who is *that.*" "My girlfriend." "She's management. Marry it."
- Zeta's party across the street: a Gatsby tent, a hired DJ, pledges at the curb in pig noses holding a rope line. One of them, at the end, is Cole Mahler. He looks across Jordan at a fedora for the length of a song. Wes looks back. Neither nods. It is not hate tonight. It is two people who each know what the other one handed in.
- Through all of it there is a chair on this porch nobody sits in, by the rail, where the light does not reach. Wes notices he has noticed it. Herman B is in it.
- 10:30: Brick releases the pledges in pairs. "Nobody alone. Kincaid, you're with Villarreal and the Riveter. Sullivan, you're with Strand, God help him."
**Audit hooks.** **Caroline is not on the property and is not mentioned by anyone.** The empty chair is one sentence; do not underline it. Rhett's reference is to a real law signed Oct 28; no real person is impersonated beyond a costume. Isaiah does not exert. Sully's on-time laugh reads as "he took something" only to a player who remembers the bottle. Cole and Wes: no words. Audra and Kasia: proximity only.

---

#### `kirkwood` — "Historically Illiterate" · **TIER-1** (Wes and Caroline, 5 of 5: the brush)
**Location:** Kirkwood Avenue from Indiana to Dunn; the sidewalk outside Nick's · **Time:** Sat Oct 31 · 10:50 PM to 11:45 PM · **POV:** wes · **Target:** 1,500
**Purpose.** The set piece's public face. A thousand costumes, a flash mob, and thirty seconds in which four people stand in a square and two of them have not exchanged a word in six days.
**Beats.**
1. Kirkwood is closed to nothing and impassable anyway. Costume census, fast: nine balloon boys; a man in a tinfoil dome with a sign, I'M IN THE ATTIC; four Kanyes each interrupting a different Taylor; a dozen sequined gloves; a couple as a bank and a bailout; a swine-flu pig in a surgical mask. Every bar TV has the World Series on. Naveen is being photographed.
2. Dani is delighted by all of it. She has never seen this much money spent on a joke. She makes him ask a stranger dressed as a Founding Father what year the thing he is holding was signed; the stranger does not know; "*See?* Nobody cites."
3. **"Thriller."** Outside Nick's a speaker in an upstairs window, and forty zombies who have rehearsed. The movie opened Wednesday; he has been dead four months; half the street knows the arms. Isaiah does the head, standing still, and a ring forms around a man doing one move perfectly. Lincoln, in the stovepipe, attempts the shoulders: "I am doing a *very old* man's version." Dani does all of it, in Ray's work shirt, flawless, and looks at Wes while she does the claw.
4. **The square.** The song ends; the crowd reshuffles; and there, six feet off, coming out of the crush from the Indiana Avenue end: a gray suit with a white pocket square and a cigarette he is not smoking, and on his arm a blonde in a full-skirted pale blue dress, white gloves to the wrist, hair set, pearls. A couple from a television show about advertising men. It is the best costume on the street because it is barely one. Reid, delighted: "*Indiana Jones!* Kincaid! And—" he actually snaps his fingers, "the Riveter. Dani. You made me sign your book." "It ain't my book, it's the university's, I just rule it." "She's great," Reid says to Wes. "She's *great.*"
5. Caroline, in the building voice, the hostess: "Dani. That shirt is real, isn't it? It's got a name on it." "It's my dad's." "Then it's the only honest thing on this street." A compliment with no hinge in it at all. Dani hears that there's no hinge. "Who are you supposed to be? You look like my mom's good china." "A housewife. He's a man with a secret. It's a period piece." "Which one's the costume?" Dani says, meaning the dress or the suit; and Caroline's smile holds exactly, and something behind it sits down.
6. **Choice `e7m9_draper`.** Reid, to Wes, a hand on his shoulder, to the whole square: "Careful with that whip, buddy. Somebody's going to think you're useful."
7. Then the two words. She has not looked directly at him yet; she does now, for the time it takes. "Kincaid." It is the building voice. It is, also, the first sound she has made at him since a parking lot. "Whitlock." There is nothing to knock on. Her gloved hand moves an inch toward the parking meter beside her and stops, and goes back to Reid's arm. Nobody sees it but the person it was for. And Dani, who was not looking at Caroline. She was looking at Wes, to see what his face would do with those two syllables. She has a place to put it now.
8. They part. Reid: "We're at the house till late, then Care's taking her roommate to see the street. The Amish one's never seen a Halloween. Can you imagine?" Gone.
9. Dani, walking, the bandana, ice from somewhere: "She's real nice to me." "She is." "Every time. She's never once not been." A step. "I like her. That's the thing." She does not say what thing. She hooks two fingers in his belt loop by the clothesline bow. "Buy me a slice, Doctor Jones. You made a vow in August."

**Choice `e7m9_draper` (minor).** Prompt: *"Somebody's going to think you're useful."*
| Option | Tag | fx | Result |
|---|---|---|---|
| "It's clothesline. It holds up laundry." | Flat | `reid.radar` +0, flag `draper:'flat'` | Reid laughs, really. "See, that's why I like this guy." He does. That is still true, and it is getting harder to hold next to a ruled page |
| "Nice suit. Who's the secret?" | Edge | `reid.radar` +1, `caroline.tension` +1 (cap), flag `draper:'edge'` | Half a second late, the smile. "That's the show, man. You never find out." His hand comes off Wes's shoulder. Caroline looks at the pavement like a woman reading something written there in small type |
| Say nothing. Tip the hat to her. | The hat | `caroline.bond` +0 (cap), flag `draper:'hat'` | A fedora, tipped, to a woman in a 1960 dress. It is a joke about a period. It is the only thing he has done all week that she would have corrected, and she can't. The honk gets as far as her collarbone and is put down there |
`log`: "Kirkwood. A zombie dance, and a couple from a television show."
**Needle-drops.** "Thriller" (the whole street); "Party in the U.S.A." from a bar door; "Empire State of Mind" (out eleven days) from a passing car with the World Series on its radio underneath.
**Audit hooks.** **Public register, exactly:** "Kincaid"/"Whitlock," no knock (an inch toward a meter, stopped), no private reference, thirty seconds. She is kind to Dani with no hinge; it is true and Dani knows it is true. Reid is stage 2 and likable. Dani's "Which one's the costume?" is innocent in her mouth. Dani watches Wes's face; **she concludes nothing aloud.** The costume is a real 2009 show, named only as "a television show about advertising men." Isaiah does not exert. The movie and the death are public facts; no jokes at the dead man's expense.

---

#### `cut_dorothy` — "A Compliment with a Hinge" (cutaway; Ruth Ann, piece two begins) · **TIER-1**
**Location:** the Zeta Chi first floor and porch · **Time:** Sat Oct 31 · 11:50 PM to 12:40 AM · **POV:** ruthann · **Target:** 800
**Purpose.** Strickland with his arm around "the Amish one." Caroline removes her with one sentence. Strickland files it. Ruth Ann sees more than she is meant to.
**Beats.**
1. Gingham, braids, a basket; red shoes Kasia painted with nail polish. She chose it because it was the only costume she understood: a girl from a farm in a strange loud place who would like to go home and also would not. Her first Mike's Hard Lemonade is in the basket, a third gone. She hates it.
2. The first floor is a 1920s party with a hired bartender. Reid in the gray suit is pouring and working the room clockwise. His hands are steady tonight. She looks at them as a nurse looks. Steady is not the same as well: his nose is pink at the edge and he has been to the first-floor bathroom three times in an hour. She does not know what that is. She knows it is a pattern.
3. An arm comes around her shoulders, warm, heavy, friendly. The president, in a pinstripe with a carnation. "Dorothy. You are a long way from home. LaGrange County, isn't it? I've been through. Beautiful country. Lot of buggies." He knows where she is from. She did not tell him. "You're Caroline's roommate. You must see everything. I bet nothing gets past you." His thumb is on the bone of her shoulder. "I'd love to hear what it's like, living with a girl like that. Does she study a lot? Our friend Reid says she's always in the library. Some study group." He is not looking at her chest. That would be easier. He is looking at her face like a man reading a gauge.
4. She cannot lie. So she goes silent, which is what she does, and the silence is itself an answer, and he sees that it is.
5. **Caroline**, white gloves, arriving at her elbow like a hostess with a tray. "Garrett. That carnation is so *brave.* I'd never have thought of it with pinstripe." (The hinge.) "I'm stealing her. I've lost an earring in the powder room, and Ruth Ann is the only person in this house sober enough to find a pearl on a white floor." Both earrings are in her ears. Ruth Ann looks at them. Caroline looks at her looking, and does the thing with her cheek. Strickland takes his arm back with a small bow. "Of course. Nothing gets lost in this house for long." He watches them go. He has learned two things: the roommate goes quiet about the library, and Caroline Whitlock crossed a room in eleven seconds to stop a conversation.
6. The powder room. Caroline shuts the door and stands with her back to it. Her gloves are shaking. "You have both earrings," Ruth Ann says. "Yes." "You said you lost one." "I said it to *him.*" "Is that different?" A long breath. "No. It's the first time in—it's not something I do. I curate. I don't invent." She says it like a person reporting a symptom. "What did he ask you." "About the library." "What did you say." "Nothing. I can't." "I know you can't. That's why he asked you." She takes off one glove and puts her bare hand flat on the cold sink. "Do you want to see Kirkwood? Now. I'd like to be on a street."
7. On the porch, Jimmy Calloway, a cardigan under a tuxedo jacket, hands Ruth Ann her basket, which she left. "He does that," Jimmy says, to the basket. "The arm. It's never about the girl." Then, to Caroline, lower: "Go the long way."
**Audit hooks.** Strickland does nothing chargeable; it is a hand, a shoulder, and questions, and it is predatory in its patience. He never says "Kincaid" here. **[SEALED]** Caroline stays on the first floor; nothing is said about upstairs. Her fabrication ("lost an earring") is the first of the series and **she flags it herself**; it costs her on camera. Ruth Ann's piece: the shaking gloves, and that the lie was told to protect *the library.* Reid's drug is not named. Jimmy's orientation stays open.

---

#### `backfire` — "Civic"
**Location:** Kirkwood at Grant, a row of parked cars · **Time:** Sun Nov 1 by the calendar, Halloween by everything else · 12:20 AM · **POV:** wes · **Target:** 900
**Purpose.** Tack's version of the quiet, which is fear. Wes on the other side of it for once.
**Beats.**
1. Tack has walked down "to count heads" with Rhett's half of the pledges. He is on the curb side of the sidewalk, always, a half step out, reading rooftops without knowing he is.
2. A pickup at the light, a glasspack muffler, and it backfires twice. On a street full of costume guns it is still the wrong sound. **Tack is not there.** He is behind the front wheel of a parked Civic, on one knee, small, his hands flat over his ears and his mouth open like a man equalizing pressure, eyes on nothing on this street. The cap is on the asphalt. It took less than a second and nobody saw it but Wes, Teo and a girl dressed as a crayon.
3. Wes knows exactly what he is looking at, because he has been on the inside of something with that shape. He has always wondered what it looks like from out here. It looks like a person who is somewhere else and very busy. **Choice `e7c7_tack`.**
4. After, on every road: Tack stands, picks up the cap, checks the brim, puts it on. His hands are shaking and he looks at them with open dislike. "Nobody saw that." "No." "Catcher." "Nobody saw it." He spits a seed he does not have. "That's what yours looks like. From out here. 'Cept yours walks *toward.*" It is the first time anyone at IU has said it to him in plain words. Teo pretends to be very interested in the crayon.
5. Dani comes back with two slices on one paper plate, pepperoni, sees three men standing oddly by a Civic. "What'd I miss?" "A truck," says Tack. "It was loud." "This whole town's loud. Eat."

**Choice `e7c7_tack` (major, hidden ◆).** Prompt: *He is behind a wheel with his hands over his ears. People are starting to look.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Get between him and the street. Stand there, back to him, big, a wall with a hat on. Say nothing. | Shield | `tack.bond` +1, flag `backfire:'shield'` | It is what he would want done for Nora. It is what gets done *to* him. Tack comes up in fifteen seconds behind a broad back and is not grateful. "I ain't a thing you stand in front of." "No." "…'Preciate the shade, though" |
| Crouch, catcher's squat, eye level. Normal voice. "Tack. I can't find Sullivan. I need you to find Sully for me." | A job | `tack.bond` +3, `wes.temper` −1, flag `backfire:'job'` ◆ | His own trick, and Tack knows it by the second word, and it works anyway, because that is what it is for. The eyes come back to Kirkwood. "…He's with Strand. By the bank." "Okay." "Don't you *okay* me, you little—" A breath. "That was mine. You ran my play on me." "It's a good play." He will remember it in a barn |
| Pick up the cap. Hold it out. Wait. | Wait | `tack.bond` +2, flag `backfire:'cap'` | He holds a Kentucky hat out to a man on one knee and does not say a word, for as long as it takes, which is forty seconds. Tack takes it. "You'd have made a decent medic. They don't say much either" |
`log`: "A truck backfired on Kirkwood."
**Audit hooks.** Fear, written from outside and without spectacle; no combat flashback imagery, no named place. Tack says the true thing after (cast bible: not a de-escalator; he tells Wes the truth). "Walks toward" is the only description of the quiet in the episode. The slice pays the August vow as a runner; it is the plate in Dani's hand at 1:40.

---

#### `cut_kasia` — "Standards" (cutaway) · **TIER-1** (heat 5; queer, grief-raw; fully dramatized)
**Location:** the back stairwell up to a bar on Kirkwood; then a second-floor apartment on East Second · **Time:** Sun Nov 1 · 12:35 AM to 1:50 AM (the first one) · **POV:** kasia · **Target:** 1,200 (about 700 of it the sex)
**Purpose.** Desire as risk. The girl who always says the thing has to choose not to. Babcia's voice is the third person in the room.
**Beats.**
1. Wednesday her Sidekick came back to life: four hundred contacts, eleven hundred photographs, all of it, like a flood going back down the drain in reverse. She scrolled to the four voice notes. Four gray lines, four zeros. *They were recorded in a thing that didn't back up.* Everybody back but the voice. She has not told anyone but Caroline, who wrote the second letter that night.
2. The stairwell: a fire door, a Pabst sign, the bass from upstairs. Audra Kessler has taken the flying cap off and her hair is flat from it. Twenty-one, Standards, the girl who decides which boys. She has had two gin-and-somethings and is very precise. "You played a funeral march at a costume party." "It's a song about dead people. I was being accurate." "I've been watching you since a tea in September." "I know. You said you could see the ends of it." "I can." Audra touches the bleach stripe where it comes out of the braid. "I don't mean your hair."
3. Kasia kisses her, because someone has to say the thing, and tonight the thing is not a sentence. Audra kisses back like a person who has been standing at attention for three years and has been told at-ease. Then, against her mouth: "Not here. I *police* this stairwell."
4. **The apartment (dramatize; literary-raw).** A senior's place: one lamp, a composite on the wall turned to face it, which Kasia notices and says nothing about, which is new for her. Audra undresses neatly and folds the scarf. Kasia does not fold anything. Audra is certain with her hands and uncertain with her face; she has done this and has never done it with someone she would have to see at a chapter meeting. Kasia's mouth on her throat, her breasts, the soft inside of her arm; Audra's breath going. Audra's fingers inside her, and her thumb, and Kasia, who narrates everything, has no words at all and hears herself make a sound she associates with crying, and it is not crying, and then it is. It keeps being both. Audra stops. "Are you—" "Don't stop. It's not you. My grandmother's dying and my phone ate her and this is the first thing in a month that I can *feel,* don't you dare stop." Audra does not stop. Kasia comes with her face wet and her hand fisted in a K-Rho T-shirt. Then she turns the older girl over and takes her time, with her mouth, with the whole flat of her tongue, and learns that the Standards chair says *please* when she is close, quietly, like a word she was raised to use.
5. After. A clock radio; the bar music gone. Audra, on her back, to the ceiling: **"You can't tell anyone."** Not cruel. A fact about January. "If it's known, I can't be in the room when your name comes up. And if I'm not in the room, you don't get in. That isn't a threat. That's how the room works." Kasia, who says the thing. Who told a house mother it was a costume. Who has a ring she flips up. She looks at the composite facing the wall. *Smile with the bottom teeth; that's where the truth is.* She opens her mouth, and for the first time in her life she chooses.
6. "Okay." Bernie's word, Caroline's word, the Carmel boy's word. It tastes like a cardigan. Audra exhales. On the nightstand the Sidekick lights: the clock on it reads 1:52, and then, while she watches, 1:00.
**Audit hooks.** Kasia 18, Audra 21; both adult, stated by context. **Dramatized.** No consent check-in by default; Audra's "Are you—" is there only because Kasia is crying and the scene would otherwise read wrong, and Kasia answers it herself. Grief and desire are the same act; do not tidy them apart. Audra is not a predator and not a villain: she is closeted inside an institution and tells the truth about how it works. The composite turned to the wall is Audra's own year and is not explained. No real bar is named (they are on a back stair; Kasia never goes in). The Sidekick outcome follows 10.E #99. The clock falling back is the handoff to the next scene.

---

#### `cut_hannah` — "The Car" (cutaway) · **TIER-1**
**Location:** a second-floor walk-up off Dunn Street; the apartment next door · **Time:** Sun Nov 1 · 12:50 AM, then 1:00 AM again, to 1:40 AM the second time · **POV:** hannah · **Target:** 1,100
**Purpose.** Hannah/Marcus, sweet and uncomplicated (2), an hour before everything. Then a bathroom. *She did not get out of the car in 2008. Tonight she gets out of the car.* Her decision is hers and is made before Wes is in the building.
**Beats.**
1. Red-and-white stripes, a bobble hat, round glasses with no lenses. Where's Waldo. "Because nobody ever looks for me. It's a joke. Marcus didn't get it." Marcus got it; he is wearing a T-shirt that says FOUND HIM with an arrow. His team's place is three bikes in a living room and a keg in a bathtub; the party is in the bigger apartment next door, his teammates', and the wall between is thin.
2. The fire escape, two of them, a blanket. He is explaining gear ratios with his hands and she is letting him. "You're not listening." "I'm listening. I'm just also happy. I can do both, I'm a nursing major." He kisses her like a person with all the time in the world, and she kisses back, and nothing in it is a test. His hand is on her knee over the blanket. Her Garmin says her heart rate is seventy-two and she takes a mental note that this is what seventy-two feels like when it is *for* something. She has half a light beer. She will not finish it. "It's one o'clock," he says, and her watch says 2:00, and then they both watch it think, and say 1:00. "We get it twice," she says. "What do you want to do with the second one?" "This."
3. **1:31, the second time.** She goes next door for the bathroom because Marcus's has a keg in it. The party: a couple of his teammates, their girlfriends, some freshmen from her building who followed her here because she is the one who knows upperclassmen. A bee, a cat, a referee. The bathroom door is shut. No light under it. She knocks. She knows a quiet from a quiet.
4. **Paige Lindner,** Forest 4, three doors down from her, a bee: yellow tights, wings bent under her. On the tile on her back. Lips the wrong color. Vomit. Breaths with gaps. Hannah's hands have her on her side before Hannah has decided anything; knee bent, chin tipped. She counts. She looks at the Garmin because it is a watch. *I taught this to a boy in a kitchen when I was sixteen so I would never be the one who needed it.*
5. A teammate in the doorway, big, **Brody†**, a rider, nice all night: "Oh—no. No no. Reyes. She's just out. She does this. Let her sleep it off." "She's breathing six times a minute." "If you call, they come *in.* Everybody in here gets a ticket. Kev's on probation with the team. They'll pull our housing. Hannah. *Hannah.* Just give it twenty minutes." Behind him somebody says, "Don't call, don't call, we'll drive her." Somebody says, "In what?"
6. *Twenty minutes.* She has no way to know that a boy on a landing got forty. She knows what she is: the girl in the Camry, engine running, hands at ten and two, watching through the glass and not opening the door. She thinks of her mother: *everybody's brave at the end. It's the middle part people are bad at.* This is the middle part.
7. She takes out the enV3. It is 1:40 by the phone. She dials three numbers with her thumb and with her other hand keeps the head. "My name is Hannah Reyes. I need an ambulance." She gives the address twice. Brody says a word. The living room starts to empty, fast, down the back stairs, a bee wing left on the carpet. Through the wall she hears Marcus's voice say her name like a question, and then not come.
8. She needs hands. Hers are on the airway and cannot also be at the door, on the stairs, at the curb. She knows one person within four blocks who she has personally trained, and who she knows for a fact kept the angle. She calls him.
**Audit hooks.** Hannah and Marcus: heat 2, kissing, a hand on a knee; sweet; no shadow in it. First aid is non-instructional and the call comes **first, before Wes** (the E5 doctrine). **Indiana has no medical-amnesty law in 2009: nobody says "amnesty" or "Lifeline";** the fear is tickets, team probation and housing, in their words. Brody is not a monster; he is a scared twenty-year-old doing the 2007 rule without knowing it has a history. Marcus not coming through the wall is his whole S1 failure and is one line. Hannah's April 2008 is "a Camry, a windshield" and **nothing more: no lot, no name, no hand.** Paige is 18, a bee, not sexualized.

---

#### `dunn_street` — "This Angle" · **TIER-1** (the sharp turn)
**Location:** the walk-up off Dunn: stairs, a hallway, a bathroom · **Time:** Sun Nov 1 · 1:42 AM (second) to 2:25 AM · **POV:** wes · **Target:** 1,800
**Purpose.** The turn. Wes runs toward a siren for the second time in three weeks, and this time someone who knows him is already in charge. A job holds him. Caroline sees it from a doorway.
**Beats.**
1. Kirkwood at Dunn. A slice folded in his hand, Dani's ice. The phone: HANNAH, a call, not a text, and he knows before he answers because she does not call. "Wes. Dunn Street, the yellow house, upstairs. I need your hands. Run." No question mark anywhere. His watch says 2:42. He does not look at it again tonight.
2. He runs. Dani runs behind him in Ray's shirt. Teo behind her. The fedora comes off at the corner and he lets it. People are coming *down* the outside stairs as he goes up, fast, costumes, not looking at him.
3. The hall. A big kid in a CUTTERS shirt is in the bathroom doorway with his back to the hall and his voice up: "—just hang *up,* tell them it was a mistake, you're gonna wreck six people over a girl who's *breathing*—" and past his shoulder Hannah on a tile floor with a bee's head in her hands and a phone under her jaw, not looking up. He has a hand on the doorframe over her. He is not touching her. He is over her. He is twice her size and he is saying *relax.* "Reyes, *relax.*"
4. **Tells, in order, written:** Wes stops moving at the head of the stairs (1). "Excuse me. I need to get by you." No contractions; courteous (2). The ears (3). The left hand opens and closes, once (4, begun). Teo, behind him, sees the back of his neck go a color and says, low, "Kincaid—"
5. **Hannah does not look up.** Normal volume. The voice she used on him in a kitchen at sixteen. "Wes. Come here. Kneel on her other side." He is already moving; the big kid is simply no longer the thing in the doorway. He goes past him like furniture. **"Hold her head. This angle. Don't move."** She puts his hands where hers were, one at a time, the right one under the jaw, the knuckle against a stranger's ear. `wes.temper` −2. **Choice `e7c8_hannah`.**
6. Hannah, free, is all triage: she counts breaths against the Garmin; she talks to the dispatcher; she says to the doorway, "Brody, go downstairs and stand at the curb and wave. That's your job. *Go.*" He goes; a job works on him too. She sees a girl in a red bandana at the end of the hall. Four seconds. "You're Dani." "Yeah." "Hi. They'll go to the wrong door. Get to the corner and make them see you." "On it." Dani is gone down the stairs. She has met the ex. It took four seconds and she was given something to do, and it was the right thing.
7. He holds a head. The tile is cold through his knees. A bee's wing is bent under her shoulder and he does not fix it, because he was told not to move. There is vomit on his sleeve, the thrift-store leather. He has done this before, on linoleum, under a window, with his name on a dryer-sheet box in the boy's pocket. *On his side.* This one is a stranger and he does not know her name and he says "You're okay, you're doing great" anyway, in Hannah's cadence, and hears whose it is.
8. **The doorway.** Sirens, the right door. In the hall, people who came up behind the noise. He looks up once, because Hannah told him not to move his hands and said nothing about his eyes. A girl in gingham with a basket, pushing through: "I'm a nursing student, I'm in her cohort—Hannah?" "Yoder. Good. Gloves in my bag." And behind Ruth Ann, in the frame of the hall door, not coming in: a pale blue dress, white gloves, pearls. She is not a hostess right now. She has both gloved hands at her sides and she is looking at his hands. At a girl he has known since he was fifteen, saying a thing to him at normal volume, and him doing it. At his neck, which has gone back to its own color. He has never seen that face on her. It is the face from the telephone on the ninth, in person: completely still. She is taking something down and there is no notebook.
9. Their eyes meet for about as long as it takes to read a headline. She does not say "Kincaid." There is no voice for this building.
10. Medics. They take the head from him with the words they use. Paige Lindner makes a sound on the way down the stairs, an ugly one, the best sound in the building. From a car going by on Dunn with its windows down, that song about the ten thousand lightning bugs.
11. **A Bloomington police officer** with a citation book. The apartment has four people left in it: Hannah, Wes, Ruth Ann, and a bee's roommate crying on a couch. He is not unkind. He is tired; it is the second 1:40 of his shift. "Who made the call?" "I did. Hannah Reyes." "You been drinking tonight, Hannah?" "Half a beer." She cannot not say it. He writes. She watches him write her a ticket for calling an ambulance and her face does not change at all. "And you, Indiana Jones?" **Choice `e7c9_statement`.**
12. On the stairs down: Marcus, at the bottom, FOUND HIM, hands in his pockets, with three teammates behind him who will not look at her. "You could've come and got me first, Reyes." "There wasn't a first." He does not come up the last three steps. Wes, coming down behind her, has a hand that wants to be on her shoulder and puts it in his pocket, because she did not ask for one.

**Choice `e7c8_hannah` (major).** Prompt: *"Hold her head. This angle. Don't move."*
| Option | Tag | fx | Result |
|---|---|---|---|
| Do exactly that. Nothing else. Be a pair of hands. | Exactly | `hannah.bond` +3, `wes.temper` −2 (additional), flag `dunn:'exact'` | For eleven minutes he is a thing somebody competent is using. It is the calmest he has been since a Thursday. Hannah, between counts, without looking: "Good. That's it. Stay boring." It is the highest praise she has |
| Hold it, and ask. "What'd she take? How long's she been down? Is she—" | Questions | `hannah.bond` +0, flag `dunn:'asked'` | "Wes." Flat. "I've got the questions. You've got the head." He shuts up. She is right; he was asking in order to be doing more than he was asked. She lets him know she knows |
| Hold it, and get his own phone out with the other hand. "I'm calling it in too, in case—" | Take over | `hannah.bond` −1, `wes.temper` +1, flag `dunn:'took'` | "I *called.* I called before I called you." It is the only sharp thing she says all night. "Both hands. I didn't get out of the—just, both hands, Wes." She does not finish the sentence. He puts the phone down and does not know which sentence it was |

**Choice `e7c9_statement` (major).** Prompt: *"You been drinking tonight?" Two beers, since nine. You're eighteen.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Stay. Tell him what he saw, and answer the question. "Two beers, sir. She called before I got here. She had the girl on her side already. There was a guy in the door telling her to hang up." | All of it | `hannah.bond` +2, `wes.exposure` +1 (cap 9), `wes.rep` +1, flags `stmtDunn:'all'`, `citedHalloween` | He writes Wes a ticket too. Illegal consumption; a court date in November on pink paper. "For the record, son, that's the right answer and I still have to." "Yes, sir." His name is now in a second police file in three weeks, and this one has a charge on it. Hannah looks at the two pink slips. "We match." Marcus's teammates have heard a stranger describe one of them to a cop. They will remember the hat |
| Stay. Back her account. Decline the question. "I'd rather not answer that one, sir. I can tell you what I saw." | Half | `hannah.bond` +1, flag `stmtDunn:'half'` | The officer looks at him a moment: polite, sober-seeming, a vomit stain. He lets it go, and writes the name down as a witness. It is not a lie. Hannah, on the stairs: "That was smart." "It didn't feel like much." "It wasn't supposed to feel like anything. You're allowed to be smart" |
| Go, when the medics go. She has it. | Slip out | `hannah.bond` −1, `wes.want` −1, flag `stmtDunn:'left'` | He is on the sidewalk when she comes down alone with a pink slip. She is not angry. "You came when I called. That was the ask." It is exactly what she asked and it sits wrong anyway. Dani, at the corner, having waved in an ambulance: "You left her up there with the cop?" |
`log`: "One-forty, the second time. A walk-up off Dunn Street."
**Needle-drops.** "Fireflies" from a passing car as they carry her down (it reaches number one in the next chart). Before that, nothing but a dispatcher's voice from a phone on a tile floor.
**Audit hooks.** **Hannah has already called; Wes rescues nobody; he is given a job and it holds him** (temper ladder: a job, used by the person who has the standing to use it: `hannah.bond` 6 ≥ 5). Tells 1-4 at most, in order; **no smile, no watch;** Brody is never touched. First aid stays non-instructional (side, head, "this angle"). **Caroline is a bystander in a doorway behind her roommate, in a crowd, and says nothing: deniable.** Narration reports her stillness and what she looks at, and **does not say what she feels.** No "Wes" from her; no knock. Dani's meeting with Hannah is four seconds and a job. The officer is fictional, BPD, decent; the citation is the cost of no amnesty and is stated without a statute lecture. Paige lives. No one is absolved: the party ran.

---

#### `cut_stairs` — "Seriously" (cutaway) · **TIER-1** (Caroline; Ruth Ann's piece two completes)
**Location:** the outside stairs of the walk-up, then Dunn Street · **Time:** Sun Nov 1 · 2:28 AM (second) · **POV:** caroline (close) · **Target:** 450
**Purpose.** Hannah's line, said to the right person. One thing the player wishes they could tell Wes; one they are glad he can't see.
**Beats.** She is on the landing because Ruth Ann is still inside helping a girl on a couch breathe into a paper bag. The gloves are off; they are in one fist. The girl in the striped shirt comes out for air with a pink paper folded in four, sits on the top step like she sits on counters, and looks up, and within ten seconds has found the person on these stairs who is not okay. "You're the study group." "I'm Caroline." "Hannah. I know. You came to the hospital with the nice one, the boyfriend. You asked a mother what time they called her." A beat. "That was a good question." Caroline's interview is right there, three deep, loaded: *how long, since when, what was he like at sixteen.* She asks one. "You taught him that. The angle." "In my parents' kitchen. On my little brother." "Why?" Hannah thinks about it honestly, which nobody does for Caroline. "Because I figured if one of us was going to need it, I wanted it to be me who knew and him who did it. He's better at doing. I'm better at knowing when." She stands. She has to pass her on the stairs; it is narrow; she does it sideways, kindly. **"He goes quiet when it matters. Don't take it personally. Take it seriously."** And goes down to where a boy in a T-shirt is not coming up.
*The thing the player wishes they could tell him:* Caroline stays on the landing and says the sentence over once, moving her lips, exactly, to have it right. Verbatim. Then she takes the pencil from her bag and writes on the heel of her bare hand, because the notebook is at Read: one line, and the time, the second one.
*The thing they're glad he can't see:* Ruth Ann, in the door behind her with her basket, has watched the whole of it: the stairs, the lips moving, the pencil. Ruth Ann saw her face in the hall, too, when a boy knelt down for another girl's voice. Ruth Ann, who cannot lie and so does not ask questions whose answers a person would have to lie about, says only: "Are you fine?" And Caroline, who has said it four times on a Sunday, opens her mouth and for once does not have the word. "I haven't decided." They walk home the long way.
**Audit hooks.** Hannah's line is verbatim from the cast bible. Hannah says nothing about 2008, a hand, or why they ended. Caroline's jealousy is about provenance and is shown only as one question asked instead of twelve, and a sentence copied exactly. **No interior statement of what she wants.** "I haven't decided" is her *I don't know* (leads 2.2). **[SEALED]** her care for exact quotation is texture; nothing glosses it. Ruth Ann acts on nothing.

---

#### `desk_open` — "Open" · **TIER-1** (the thread)
**Location:** Briscoe 4 North, the hall floor outside his own door · **Time:** Sun Nov 1 · 4:51 AM · **POV:** wes · **Target:** 400
**Purpose.** Six nights of silence end. A rule that says more than it says.
**Beats.** He walked Hannah to Forest and she let him and neither said much; at her door she took his pulse, out of habit, and said "eighty, go to bed" and did not ask who. Dani is asleep upstairs with a bandana on a bedpost over a lanyard; she said, going up, "You did good. She's good. She told me where to stand and I *went,* Carmel, I never do that," and kissed him by the collar and did not say Macy's. Isaiah is asleep. He is on the hall floor with his back to the door because the jacket smells and he cannot take it in. His watch says 5:51. He does not take it off. He pulls the crown and turns the hands back one hour, on his wrist, by the hall light, which takes a while with a sunk knuckle, and pushes the crown in. *You have to tell it.*
The phone. CORRECTIONS DESK. 4:51 AM. It has been six nights.
*"Correction: On Sunday this desk described Mr. Kincaid as 'careful.' It was the wrong word. The right one is being checked."*
A minute. Then a second text, and it is four words, and it is not the four words it has been every night since September:
*"The desk is open."*
He reads it twice. He does not reply; he never has, to a goodnight. He understands that it was not a goodnight.
**Audit hooks.** **Not an apology in words; no "sorry," no "Wes," no reference to Dani, the lot's location, or tonight.** "Open" un-suspends the game (she did something with what he gave her on Oct 21) without playing it: `otr.played` stays 4; flag `deskOpen`. The watch is *reset on the wrist* and never comes off. Dani knows nothing of April 2008 and nothing here implies it. He does not text first.

---

#### `tag_queue` — "Queue" (the cliff)
**Location:** Briscoe 4 North, Naveen's room · **Time:** Sun Nov 1 · 4:58 AM · **POV:** naveen (read-only) · **Target:** 400
**Beats.** The sandwich board on the floor: [citation needed]. The MacBook. He stopped approving tips by hand on the fourteenth, after the one about the Library, because every one he approved had felt like a thing he did; he set the queue to publish on its own at midnight and told himself that made it a pipe and not a person. He has not looked at it since Thursday. He looks now, because he cannot sleep, because he waved an ambulance to the right door tonight and his hands are still doing it.
One tip came in at 11:58 PM. It went up at midnight. The first midnight; the site got confused by the second one and posted it again. It has been live for five hours and has been read 611 times.
***"Which Briscoe front-desk girl is dating Carmel for the money? And which Carmel boy put a kid in the hospital in high school? Ask a Zeta pledge."***
In the admin panel, for the tips nobody is meant to see, there is a column for the sender. The form does not ask for one. This sender typed it from a browser that was logged in to university mail, and the form kept the address. For one frame it is on the screen: **gstrickl@** and the rest. Naveen has seen that name on a card signed by sixty-one.
The cursor is over *Delete.* Six hundred and fourteen. He thinks about a pipe. He thinks about his parents and a mediator and a casserole, and how everybody in that house had also set things up so that nobody decided.
Six hundred and twenty. He does not click.
Across the hall a boy is asleep on the floor against his own door with a stranger's vomit on his sleeve and his phone face up on his chest, lit, with four words on it.
Black.
**End card:** *"Some temper looks great on a résumé."*
**Audit hooks.** The post is verbatim from the bible. It names nobody. "A kid in the hospital in high school" is **the rumor's size and no bigger**; nothing about why, who, a sister, a photograph. Wes does not see it in E7. The player now knows the sender; Wes does not; Naveen has not decided. The address is a fragment of a fictional account. `wes.exposure` +1 (to cap 9), `jacRumor`, `naveenKnowsSender`.

---

## 5. CARRY-FORWARD (what E7 hands to E8-E10 and to the breakup)

| Flag / stat | Set by | Pays |
|---|---|---|
| **`page.road` ∈ {DANI, DEAN, PRESS, OWEN, LEVERAGE}**; `wesHasCopy` (all but DEAN, where the Dean has it) | `e7c1_page` ★ | **E8 cold open: the original is gone on every road** (Tanner, for Strickland, the weekend of Oct 31-Nov 1, while the desk is on Trevor's Halloween shift). DANI: her Monday appointment is now an appointment about a missing page, and her copy and his are all there is. DEAN: the Dean's copy exists and the notice dated Oct 30 is how Zeta knew the day; Dani is off the desk. PRESS: Caroline has the entry in her own hand and no document. OWEN: Owen has seen it and said "not yet"; he is back Nov 9. LEVERAGE: the copy in Colin's Carr is the only one outside a folder, and Tack knows he is carrying. E10 Offer: "page 41 and every copy" |
| `askedDani` / `daniOffDesk` / `pressGaveBack` / `owenKnowsPage`, `owenReturn` / `pageInCarr` | branch scenes | E8 FAFSA and desk status; E10 Ask-Owen is on a kept word on every road, and on OWEN it is already half-asked |
| `strick` ∈ {walked, again, laughed}; `strickland.grudge` 6-9; "question nine" | `jordan_tue` | E8 "watch check" said where he can hear; E9 tier modifiers; E10 the risk-form email. On `again`, Strickland has *seen* tells 1-3 and describes them to Reid |
| `byline`; **his name in The Fifth Paper, hers not**; `caroline.ledger` 2 (3 on `fight:'okay'`); `fifthRanOwen` | `wells_three`, `cut_fifth` | S2 cost-testing pace. E8: Zeta treats "Kincaid" as the paper's face. "It can't be mine until January" is quotable (it had a clock) |
| `toldCarolineNames` / `names` ∈ {notyet, never} | `e7c3_names` | E8: on `never` she learns the names from Reid's mouth by accident and Wes can tell; on `notyet` he owes her a schedule; on told/PRESS her Sunday-night JRD search (E8) is the second document she has traced to one family in a week |
| `midterm` ∈ {forces, people, record} | `e7m2_midterm` | E10 Jim: "I'm taking a history seminar"; Lowell's margin note returns in E8 |
| `where` ∈ {deal, lie, more} ◆ | `e7m3_where` | **Dani's arithmetic.** On `lie`, the breakup has a dated lie in it and she names the date. On `more`, she has guessed the author by E9 |
| `jimCall`; Isaiah: monitor returned, **treadmill test Thu Nov 5**; no diagnosis | `echo_follow` | E8 (Teddy's call; Nov 5 is also Fort Hood); E9 4 a.m. is disarmed on this save (`isaiah.heart:'asked'`): he is on the dance floor under instructions |
| P21 (Whitney has a photograph of the 1984 minutes); *Sun 10/25: Saab out 10:45, in 11:41* | `cut_minutes`, `cut_midnight` | S6+ [SEALED]. E10: her one-item list. **Nothing with Wes in S1** |
| Bernie's sixty-day notice; Tanner sat with her | `cut_bernie` | E8-E9 the money fight; Tanner/Bernie |
| `tanner` ∈ {youlie, teo}; `tannerWavering`; Tanner told Strickland about the desk book (all roads) | `collapse_sat` | E8 cold open; E10 C: on `tannerWavering` he comes to Wes's door |
| **`lotFight`; `fight` ∈ {okay, binder, her}; `usedBinder`; `rule4` ∈ {held, gap, broke}, `rule4Pushed`** | `lot_fight` | E8's 3 a.m. call opens on whichever of these happened. On `binder`, her forfeit in E10 has a history. On `her`, "She's lucky" was said and un-received: E10 "You." gate texture. On `broke`, rule four has been broken once, by him (leads 4.4 has it going in era two, by her: note 10.F #112) |
| **`daniSawLot`** (all roads): one picture, his hands; "I want the hands"; `gyro` ∈ {told, short, waited}; `else` ∈ {owned, page, denied}; she watched his face at "Kincaid" | `cut_gyros`, `gyro_desk`, `dani_rosie`, `kirkwood` | **The road to the breakup (10.F #108).** Filed so far: a coat that smelled like a Macy's (Oct 17); the hands (Oct 25); a draft (Oct 31); two syllables on Kirkwood. E9 hour 30 is the fifth and the nod. **The line "You don't look at me like that. You've never looked at anything like that" is held for the breakup scene** |
| `daniKnowsZetaKnows` (on `gyro:'told'`) | `gyro_desk` | E8: she went to move the page Monday morning and it was already gone, and she knows to the hour why |
| `drew` ∈ {defended, askedBrick}; `drewTold2007`, `knowsRuleOne` / `moleClue`; `houseKnowsSource`; **JRD Holdings named on a letter** | `chapter_drew` ★ | E8: "Same bench." On `defended`, Wes already has "rule one, nobody calls" and a nice kid in a doorway, and Brick knows the pledge who exonerated Drew is the paper's source. On `askedBrick`, Brick has been asked the question once and the barn has a motive |
| "It's not dead… I heard a negotiation" was right on Oct 26 and nobody was told | `chapter_drew` | E8's call, or the reopened Tuesday: a correction he is owed. `wesCorrection` material |
| `pulse`; Hannah has met Dani; Marcus; Hannah **cited** | `clinic_wed`, `dunn_street` | E8 opens on her status: "made a call last night. would make it again," 41 comments. Marcus silent two weeks. S2 EMT path; 2012 |
| Lincoln's ten minutes; "chat about your file" | `lincoln_kills` | E9-E10 (the Nikon, the wires); S2 Caroline's dilemma |
| `backfire` ∈ {shield, job, cap} ◆; "'Cept yours walks toward" | `backfire` | **E8 barn:** on `job`, Tack takes the watch saying "You ran my play on me once"; E8 Fort Hood; E9 Veterans Day |
| Kasia/Audra: "You can't tell anyone." "Okay."; voice notes gone for good | `cut_kasia` | January (Audra in the room); E9 Babcia; the cardigan |
| Strickland: the roommate goes quiet about the library; Caroline crossed a room in eleven seconds. **Caroline invented an earring** | `cut_dorothy` | E8-E9: he works on Ruth Ann again or decides she is the lever; Caroline's first fabrication is on her own books |
| Ruth Ann: four *fines*, an unsent 11:57, shaking gloves, a doorway, a sentence written on a hand | `cut_midnight`, `cut_dorothy`, `cut_stairs` | **E8 LaGrange:** she tells Caroline about Samuel and gets nothing back, having seen all this. She never acts in S1 |
| `dunn` ∈ {exact, asked, took}; `stmtDunn` ∈ {all, half, left}; **`citedHalloween`** (on `all`): a November court date, illegal consumption | `dunn_street` | E8: the pink slip on the desk when Nora texts "is this you." E9: a second police file with a charge in it is what makes Tier B/C reportable in a way he can feel. S2 opener (the 812 voicemail) has a prior. On `all`, pretrial diversion is offered in E10 and requires a signature that asks about priors |
| Caroline saw him go quiet and be held by a job; Hannah's sentence, verbatim, on her hand | `dunn_street`, `cut_stairs` | **E9: she is the one who is not afraid, and she was told how to read it.** The hand on the neck is hers to find; Hannah gave her the grammar, not the move |
| **`deskOpen`**: "The desk is open." The right word "is being checked" | `desk_open` | E8: the game resumes by phone (the 3 a.m. call; `otr.played` 5). She owes him a word. **E10's correction can quote this one** |
| `jacRumor`, `naveenKnowsSender`; `wes.exposure` 9 | `tag_queue` | E8 Act I: the post spreads; "dating Carmel for the money" reaches Merrillville. E10 C: Naveen, the take-down, and whether Wes ever looks at who runs the site |
| Cole: saw Wes twice, said nothing; knows the sweatshirt was handed in | `jordan_tue`, `party_nu` | **E8 ★ Cole** (`cole.thaw` −3: he comes to Wes, angry) |

**Stat envelope after E7 on this save.** `caroline.bond` 10; `tension` 10; `trust` 6-10; `ledger` 2-3; `dani.bond` 9-10; `dani.trust` 4-10 (the `lie` and `PRESS` and `denied` roads stack); `wes.exposure` 9 (cap); `wes.temper` returns to floor (1-3); `wes.asks` 3-4; `hannah.bond` 5-10; `tack.bond` 7-10; `teo.bond` 6-7; `isaiah.bond` 5-6; `strickland.grudge` 6-10; `reid.radar` 2-5 (S1 cap 6); `owen.trust` 8-10; `case.owen` 7-10; `lambda.standing` 6-8; `lot.odds` 6-9; `tanner.bond` −3 to +1; `fatherSon` 7-8; `nora.trust` 9-10; `otr.played` 4.

---

## 6. WORD TARGETS

| Scene | Target | | Scene | Target |
|---|---|---|---|---|
| cold_open | 1,300 | | chapter_drew | 1,000 |
| jordan_tue | 800 | | drew_2007 / brick_truck (one) | 900 |
| wells_three | 1,800 | | wells_empty | 500 |
| page_* (one; 700-1,300) | 1,000 | | clinic_wed | 900 |
| midterm_wed | 700 | | lincoln_kills | 800 |
| cut_fifth | 600 | | dani_rosie | 1,700 |
| lecture_thu | 1,000 | | party_nu | 1,200 |
| echo_follow | 850 | | kirkwood | 1,450 |
| cut_minutes | 650 | | cut_dorothy | 800 |
| cut_bernie | 400 | | backfire | 900 |
| collapse_sat | 1,100 | | cut_kasia | 1,200 |
| cut_brunch | 450 | | cut_hannah | 1,100 |
| lot_fight | 2,400 | | dunn_street | 1,800 |
| cut_gyros | 600 | | cut_stairs | 450 |
| gyro_desk | 700 | | desk_open | 400 |
| cut_midnight | 550 | | tag_queue | 400 |
| | | | **Any single path** | **≈ 29,600-30,400** (by ★1 branch; PRESS adds 500 to wells_three and plays the 700 branch) |
| | | | Off-path written (4 page branches, 1 drew branch) | ≈ 4,600 |
| | | | **Total to draft** | **≈ 34,800** |

Thirty-two scenes on a path. Wes POV: 21 scenes, about 23,100 words (77%). Cutaways: 11, about 7,000 (23%): Caroline ×3, Whitney, Bernie, Dani, Ruth Ann ×2, Kasia, Hannah, Naveen. Wes and Caroline, shared page time: about 5,700 words in three scenes (`wells_three`, `lecture_thu`, `lot_fight`), one brush (`kirkwood`), one absence (`wells_empty`), a doorway and a text; **none of it in front of anyone who hears a word.** Dramatized intimacy: Wes/Dani about 1,100 inside 1,700; Kasia/Audra about 700 inside 1,200; Hannah/Marcus about 250 (heat 2). Caroline/Reid: 450, clothed, a hand and a kiss. If a scene runs long, take it from `party_nu` and `collapse_sat` first; never from `lot_fight`, `cut_gyros` or `dunn_street`.

---

## 7. ERA AND PHONE NOTES (Oct 19 - Nov 1, 2009)

- **Skins.** As E6. New: Hannah's LG enV3 and Marcus's flip render on `razr`; Audra on `blackberry`; Ruth Ann's Tracfone flip is prose only. Kasia's Sidekick LX is prose (it is alive again from Wed Oct 28).
- **CORRECTIONS DESK thread, in order.** Tue Oct 20, 11:57 PM (the Emperor) · Wed Oct 21, 11:57 PM, four words, as if nothing ran at eleven · Thu Oct 22, 11:57 PM, routine (writer's choice: Windows; "The desk is closed") · Fri-Sat, routine · **Sun Oct 25, 10:52 PM: "The lot. Now, please."** (no *Correction*, no third person: the only such text in the series so far) · **no 11:57 on Oct 25, 26, 27, 28, 29, 30** (six nights; he counts three of them on the page) · **Sun Nov 1, 4:51 AM:** the correction, then **"The desk is open."** He sends nothing all episode. On `names:'never'`, Tue Oct 20 is 12:40 AM and four words.
- **Other threads.** Nora (Thu, two texts). Dani (Sun 10:20 PM: *getting food. u want. say yes*; "yes"). Hannah: **a call** at 1:40 (`app:'call'`, incoming, HANNAH); it is the second incoming call of the series from a woman who does not call. The Briscoe 4 SMS thread: the Fifth Paper link Wed 11:06 PM with no comment; Sully's "NOBODY SAY IOWA" Sat 3:02 PM.
- **The Fifth Paper.** A Blogspot page, serif headline, a hit counter she does not look at. The Owen post is the third post the player has seen. No comments on it (she closed them after September). No byline; "This paper."
- **Jordan Ave Confidential.** Auto-publishing queue since Oct 14. An admin panel with a sender column the public form does not show. A site clock that mishandles the repeated hour.
- **Facebook.** Costume albums go up Sunday afternoon (E8). In E7: Naveen's sandwich board is photographed forty times and tagged zero. **No photograph of the lot exists.** No tag, no untag war.
- **The fall-back hour.** At 2:00 AM on Sun Nov 1 clocks return to 1:00. Phones and Hannah's Garmin change themselves; Wes's Hamilton does not ("you have to tell it"). Scene headers from 1:00 on say "the first" or "the second." Bars and the officer's shift get the hour twice. **Use it three times and no more:** the fire escape, the call, the watch reset.
- **Paper this episode.** A photocopy with a red line (folded once, in an accounting text). Six pages of Caulaincourt. A blue book in pen. A printed blog post with pen marks. A law firm's letter. A library clipboard with a pencil stroke. A minute book. A sixty-day notice on a break-room board (heard about). A holter diary card. A printed email about a file. Two pink citations. A line of pencil on the heel of a hand.
- **Clothes and objects to track.** *The Carhartt:* on him Oct 20-29 in the cold; **not worn Halloween** (the thrift-store leather is, and is ruined). *The fedora:* his grandfather's good hat; lost at Kirkwood and Dunn at 1:42; Teo picks it up (he has it in E8). *Caroline:* wax jacket all week, nothing in her hands in the lot; pale blue dress, white gloves, pearls on Halloween; gloves off on the landing. *Dani:* Ray's work shirt with the name patch; red dotted bandana (on the bedpost over the lanyard by morning). *The page:* in the accounting book from Mon night; per road after. *Isaiah's monitor:* Thu Oct 22 to Fri Oct 23 only. *The watch:* on, always; one hour fast from 2:00 to 4:51.
- **No** amnesty statute, phone flashlight, read receipt on SMS (BBM has D/R), typing dots, emoji, Instagram, Uber, or rideshare of any kind; nobody "googles" a person's record. A fake ID is a laminated card and a prayer.

---

## 8. NEEDLE-DROPS (all released by the scene date)

| Scene | Cue | Release | Note |
|---|---|---|---|
| cold_open | Bruce Springsteen, "Atlantic City" | 1982 | Ray's; ends and is not restarted |
| chapter_drew | "Atlantic City" again, Colin's stereo | 1982 | the same song in two rooms |
| collapse_sat | Black Eyed Peas, "Boom Boom Pow" | Mar 2009 | two floors down, wrong mood |
| brick_truck | Kid Rock (any pre-2009 single) | — | low, in the Ram |
| dani_rosie | Lady Gaga, "Bad Romance" | Oct 26, 2009 | through Kristen's wall, five days old |
| dani_rosie → party_nu | Michael Jackson, "Thriller" | 1982/84 | door after door on four |
| party_nu | "Thriller" as a funeral march, on a grand piano | — | Kasia |
| kirkwood | "Thriller" (street); Miley Cyrus, "Party in the U.S.A." (bar door); Jay-Z and Alicia Keys, "Empire State of Mind" (car) | 1982; Aug 2009; Oct 20, 2009 | the Series under it on the radio |
| cut_kasia | Tegan and Sara, *Sainthood* (a track low on Audra's laptop) | Oct 27, 2009 | four days old; **verify date before use; fall back to silence** |
| cut_hannah | nothing; a party through a wall | — | |
| dunn_street | Owl City, "Fireflies" | July 2009; No. 1 the chart week ending Nov 7 | from a passing car as the medics come down |
| lot_fight, cut_gyros, wells_empty, desk_open, tag_queue | **none** | — | a lot light; a clipboard; a phone |

---

## 9. REAL-WORLD CALENDAR

| Date | Fact | Use | Confidence |
|---|---|---|---|
| Tue Oct 20 | "Empire State of Mind" released as a single | car radio on the 31st | M |
| Thu Oct 22 | A new Windows version goes on sale | a muted lobby TV | H |
| Sat Oct 24 | **Northwestern 29, Indiana 28** at Evanston (NU's homecoming). IU led 28-3 on a 93-yard kickoff return with 7:32 left in the second quarter; a blocked punt became a safety (28-19); a 51-yard touchdown pass early in the fourth; NU's quarterback threw three second-half interceptions; a 19-yard field goal with 21 seconds left; 26 unanswered; the largest comeback in NU history | `collapse_sat` | **H (verified this pass: NU and IU postgame notes, IDS)**; kickoff "noon" Eastern is M |
| Sat Oct 24 | The President declares H1N1 a national emergency (signed Oct 23, announced Oct 24) | Naveen at breakfast; `clinic_wed` | M-H (not confirmed in this pass's search; general record) |
| Mon Oct 26 | **The Senate majority leader announces the merged bill will include a public option with a state opt-out** | `chapter_drew` (a kitchen radio) | **H (verified: PBS NewsHour, Roll Call, NPR)** |
| Mon Oct 26 | "Bad Romance" released | Kristen's wall | M-H |
| Tue Oct 27 | Tegan and Sara, *Sainthood* | `cut_kasia` | M (verify) |
| Wed Oct 28 | *This Is It* opens; the hate-crimes act is signed | Kirkwood; Rhett | H / H |
| Sat Oct 31 | **Iowa 42, Indiana 24** at Iowa City, noon Eastern. IU led by 14 in the second half; Iowa scored 28 unanswered in the fourth; Iowa's quarterback threw five interceptions and won | the Act Four card; one joke | **H (verified: Iowa and IU releases, ESPN)** |
| Sat Oct 31 | Halloween on a Saturday; no home game; World Series Game 3 that night | Kirkwood TVs | H / M |
| Sun Nov 1 | **Daylight saving time ends, 2:00 AM** | the second 1:40 | H (first Sunday of November under the 2007 rule; not confirmed in this pass's search) |
| Nov 7 chart | "Fireflies" reaches No. 1 | the car on Dunn | H (verified) |
| 2009 | **Indiana has no medical-amnesty statute** (Lifeline Law, 2012) | `cut_hannah`, `dunn_street` | H (research file) |

**Unverified, added (keep vague or cut):** IU flu-clinic sites and dates and when the H1N1 vaccine reached campus; whether Wells closes at midnight or two on Sundays (Whitney's claim, not narration's); the Dean of Students' office location and intake procedure (unnamed, "a process"); BPD citation practice and the wording "illegal consumption"; a rehearsed "Thriller" crowd on Kirkwood in 2009 (plausible given earlier zombie walks; invented here); a gyro shop open at 11 on a Sunday (unnamed); the thrift store's name (cut if unsure); Wednesday open mic (series canon since E3); Lambda Nu's and Zeta's Halloween parties under 2009 IFC rules; the World Series game being on at the hours used; Kirkwood traffic control. **Host note:** direct fetches were not attempted this pass; results are from search summaries.

---

## 10. PLANTS [SEALED]

Budget: at most two new plants per episode (leads §10.7). E7 lays **#12** and **P21**. Log both in the leads §10.7 ledger with scene ids when drafted.

| # | Plant | Scene | Surface reading | Hard limits |
|---|---|---|---|---|
| **12** | Duke lacrosse: "That's one case," and a changed subject | `lecture_thu` | An uncharacteristic pass; she is being careful in public the morning after her own post | Verbatim. Said to a newspaper, not to Tanner. No reaction shot beyond Wes noticing it is unlike her and Whitney's pen. Never referred to again in E7 |
| **P21** | The 1984 minutes: 41-40, one aye by proxy from a sophomore who "withdrew from the University, Nov. 1984" | `cut_minutes` | Whitney's mother was robbed on a technicality | No name for the sophomore. No reason. Dot's "That was a hard fall" goes unheard. Whitney does nothing |
| (texture, already laid) #1 | "You'd never burn a source" lands on her harder than it should | `lot_fight` b.7 | He used her own rule against her | **Nothing explains the whiteness.** Do not let her answer with anything but "That was unkind" |
| (texture) #2 | She stays on Zeta's first floor on Halloween | `cut_dorothy` | It is where the party is | Do not mention stairs |
| (texture) #5 | She repeats Hannah's sentence to get it exact | `cut_stairs` | A reporter's habit | No gloss |
| (texture) #4 | The notebook, elastic on, the column not read | `cut_fifth` | A reporter's notes | No name, no year |
| new behavior | Her first fabrication ("I've lost an earring") | `cut_dorothy` | A white lie to rescue a friend | She flags it herself as unlike her. It is not a plant; it is cost. Do not repeat it in S1 |

**Not in E7:** #11 (the 5th; next is Thu Nov 5), #13, #15, #18, #20. Sean Halloran is not in Bloomington and is not mentioned by name. The word "Library" appears only as *Wells* and as "the one about the Library" in Naveen's memory of a tip.

---

## 11. AUDIT CHECKLIST FOR THIS EPISODE

**Standing rule and canon save**
- [ ] No conditional prose for any E1-E6 choice. `previously` lines are unconditional and match the save: Owen visited alone; Julie told all of it; the sweatshirt handed to Purcell; Jim asked about the voicemail; Nora introduced properly; Graham vouched for; one step onto the grass; the Napoleon coat; "Who's the loud one?" is reflected only in Reid's "the loud one" (Dani) and never as Sean; Facebook official with Dani; the notebook closed unread; the IDS question asked.
- [ ] Isaiah never "ran the layup lines." No follow-up date from an unplayed E6 branch is used; Thu Oct 22 is new.
- [ ] RA naming: Kristen is Dani's wall-neighbor on five; do not call her the RA.
- [ ] The cardboard, the property receipt, and the sweatshirt are with IUPD; Wes holds a receipt and nothing else of Cole's.

**The friendship is private (DECISIONS; 10.E #81)**
- [ ] Caroline is never on Lambda Nu property and nobody there mentions her. No brother treats her as his.
- [ ] In public she says "Kincaid" in the building voice and nothing private: `lecture_thu` (one joke, four seconds), `kirkwood` (two words), `dunn_street` (no words).
- [ ] The lot fight: far row; no audible witness; three distant watchers with pictures and no sound; **no photograph, no tag.** She names the breach herself and pays (room released; six nights).
- [ ] Rhett's "Oh, good, they've started" (if kept at all) is one line from a Jeep to a bulldog, unheard. Cut it sooner than let anyone answer it.
- [ ] She wears nothing of his. He carries no spare.

**The fight (DECISIONS, E7 notes)**
- [ ] Ostensible subject: a document's provenance and a source's name. Underneath: Dani. **Caroline never names Dani, never says "girlfriend," "jealous," "official" as an accusation that completes, or "her" as the end of a clause.**
- [ ] The stop at the edge is a physical event (mouth, eyes to the fifth floor, cheek) followed by a pivot a half-second late: "for things that break." **Narration does not explain what the missing word was or why she stopped.** Wes half-reads it (which word), not what it would have confessed.
- [ ] The cost shows: nothing in her hands; his move with the pockets; the room released before she came; no 11:57; `cut_midnight`.
- [ ] No tells, no temper: he is angry and articulate and nothing happens. He never raises his voice. She never raises hers.
- [ ] Two laughs. No touch; a car's width. No "Wes," no "sorry," no word about wanting out, nothing about Reid's worth. Rule four holds unless the player breaks it, and then it is his breach and is called one.
- [ ] On `fight:'her'`, "She's lucky" is the ceiling, is immediately disowned, and is the only such line in the episode.

**Dani**
- [ ] One thing lands: his hands, in the lot. `cut_gyros` states no conclusion. The bible's sidewalk line is **not** spoken or thought.
- [ ] She does not say it. "I want the hands," "You were somewhere else," "She's real nice to me… that's the thing": each stops short of a referent.
- [ ] She is warm, funny and in love in every scene. No breakup language. She meets Hannah and likes her.
- [ ] Wes tells her the truth about the lot within the hour (on two of three options unasked). The only available lie to her is about who writes a blog, and it costs.

**Wes does nothing wrong**
- [ ] No flirtation option with Caroline or anyone. No hidden meeting: the lot is a summons he answers and reports. Whitney and Wes exchange no words (she is in one lecture hall and one bathroom). Hannah is a friend with two fingers on a wrist.
- [ ] He never texts the Corrections Desk first, including on Oct 26 when he is right about the Senate.

**Intimacy**
- [ ] `dani_rosie`: dramatized from lock to mirror; heat 5; adults; the watch on; no consent check-ins; **no duration phrasing about any character's sexual history;** Caroline not named in narration; the absence is a sentence he is puzzling at.
- [ ] `cut_kasia`: dramatized; heat 5; adults (18, 21); grief and desire together; one clarifying beat only because she is crying; "You can't tell anyone" is institutional, not cruel.
- [ ] `cut_hannah`: heat 2, sweet, uncomplicated.
- [ ] Caroline/Reid: `cut_brunch` only, 450 words, clothed, dutiful, camera on her face. Not lengthened.
- [ ] No minor in any sexual frame. Nora is two texts. Paige is 18 and is never sexualized.

**Halloween**
- [ ] Big fun first: costume roll, "Thriller," Lincoln as Lincoln, the slice. The turn is at 1:31 the second time and nobody jokes after it.
- [ ] The repeated hour is used three times only.
- [ ] Hannah calls 911 **before** she calls Wes; her decision is complete without him. First aid is non-instructional.
- [ ] A job holds him (tells 1-4 at most; nobody touched; watch on). Brody is frightened, not evil.
- [ ] No amnesty law is cited or implied; Hannah is ticketed for half a beer; Wes is ticketed only if he answers.
- [ ] Tack's fear is written from outside; he tells Wes the truth after.
- [ ] Strickland with Ruth Ann: a hand, a shoulder, questions. Caroline's removal has a hinge and costs her (an invented earring).
- [ ] Isaiah does not exert on any night.

**The case**
- [ ] Page 41's text is exact wherever shown. The original is in the binder through the end of the episode **on every road** (its removal is E8's first image). Wes never shows the copy to anyone but, by road, Caroline, Owen or an assistant dean.
- [ ] The Fifth Paper post names Wes only; no "Library," no house member.
- [ ] Strickland knows the rumor only. Cole says nothing to Wes. "Mahler" is on a photocopy and in Dani's "your door."
- [ ] JRD Holdings is a name on a letter; nobody traces it.
- [ ] Drew is innocent and plausible; Brick is not unmasked.
- [ ] The JAC post is verbatim and no bigger than the rumor. Wes does not read it in E7.

**Sealed**
- [ ] #12 and P21 laid as innocent texture, unexplained. No third new plant.
- [ ] No sister, no 2005, no upstairs, no reason the story is hers. Beat 7 of the fight is unexplained.
- [ ] Nothing in `previously`, `castIntro`, `log` strings or hint toasts touches §10, the page's fate, the tag's sender, or the breakup.

**Real people and facts**
- [ ] Public figures appear only as news on a radio or a costume: a majority leader's announcement; a President's declaration; a dead singer's song. No invented conduct.
- [ ] Game facts match §9. No real officer, dean, bar employee or student is a character.
- [ ] Every † invention is checked against cast-bible Part 12 before drafting: Ms. Abernathy, Paige Lindner, Brody, Ms. Garrity, the BPD officer (unnamed), the 125th-anniversary slideshow, the gyro shop (unnamed).
