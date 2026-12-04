# S2E01 — "NINETEEN" (public title: "Back") — BEAT SHEET (PLAYER'S PATH) — SEASON TWO PREMIERE

**SEALED. Writers' room only.** Built on `DECISIONS.md` (every section, newest first; especially the STANDING RULE, PRIVACY RULE CLARIFIED, WHEN THE FRIENDSHIP GOES PUBLIC, the CHEATING RULE, ERA PACING, the SEASON 2 PLAN, RUTH ANN AND WES refined, and SEASON 2 NON-STANDARD SCALES); `season2_bible.md` §0, §3-§7 (E1, with E2-E3 as neighbors), §10-§13; `save_after_s1e10.md`; `s1e10_canon_digest.md` and the nine before it; `leads.md` §§1-4 and §10; `cast_bible.md`; `research/`; `ENGINE_SPEC.md` ("Meter caps by season"). Passages marked **[SEALED]** touch leads §10 and must never surface in player-facing text, recaps, dossiers, hints or `log` strings.

**Read before drafting:** `s1e10_canon_digest.md` in full. If this sheet and a digest disagree about what the player read, the digest wins.

**STANDING RULE.** Written for the canon save only. No conditionals for S1 choices the player did not make. Recaps, bios and callbacks assume the save exactly. The only branches are the ones opened by choices inside this episode, and those are written in full.

**The shape, in one line.** The last ordinary week, with a clock in it. A boy drives back to school with a Saturday in Merrillville behind him and a correction he never answered; a girl at a front desk books him for two more Saturdays; a president sends thirty thousand on a bunker television; a study group meets at nine instead of eight-thirty and settles a three-in-the-morning text in six words; a golden boy jogs across a set of gym steps carrying a sentence he does not understand ("It's still good through Friday"); fifteen hundred women in black coats walk nineteen houses in two days; and Friday ends. The player finds out last what Friday was.

**The ten rulings this episode is built on.**
1. **NOTHING ENDS IN E1.** Wes and Dani are at their best, with both families now inside it. She invites him to Merrillville for the 26th. She does not break up, and **no line of narration, no image and no option knows December.** Her two small beats (a count that stops one short; a look on a porch) are character, never forecast. The breakup is E3 (finals week).
2. **WES DOES NOTHING WRONG WITH CAROLINE.** He is with Dani. He never contacts the desk first. Nothing is enacted between them: no touch, no "Wes," no game, three chairs, a propped door. **The charge is structural:** a rule, a schedule, a mark of a pencil, a coat he does not look at. The audit line is "nothing charged passes between Wes and Caroline before Dec 15" and the room should not try.
3. **PRIVACY CANON.** "Kincaid." / "Whitlock." in every space with a third person. She is never inside Lambda Nu and is not on its porch this week (Reid gives her no reason to be on that block that isn't a bus). They are not a pair anyone could name.
4. **THE COLD WAR GETS A CLOCK AND ONE SHOT.** "Through Friday" arrives Thursday by way of Reid. Every answer leads to 11:52 PM Friday. **Exactly one weapon is used (an email). Its text and its destination are not shown.** No scene, word or eyeline between Wes and Strickland exists in E1 (his two wordless appearances in the flesh are E2 and E8).
5. **REID DOES NOT KNOW WHAT HE IS CARRYING,** on every road, at the end as at the start. `secondNo` must not become a Wes/Strickland scene by proxy.
6. **CAROLINE/REID IS 300 WORDS.** A hotel after the formal. She performs, he is tender, nothing is against her will, and the alarm is set for 5:50.
7. **RUTH ANN: ONE UNASKED ACT, AUDITED OUT LOUD.** One sentence at a clinic table. "I had it. But I noticed." Nobody says she likes him. No scene is alone-by-arrangement.
8. **HANNAH IS SINGLE ON THE PAGE, BY HER OWN CLEAN BREAK,** and nothing else happens with Hannah (no relapse before break; he is with Dani).
9. **WHITNEY ASKS NOBODY ANYTHING.** One cutaway. No word to Wes.
10. **[SEALED] SURFACES ONLY.** Two recurrences (#11, #3), one echo (#2). No new plant. No sister, no name, no "Library," no 773, no "Bird."

**Rules that say more than they literally say (keep doing exactly this).** This episode's: *"Sign here. And here. And here, for security."* / *"Family only. Which you ain't, yet."* / *"The desk notes an item went unanswered." "It didn't need one." "No."* / *"It's still good through Friday."* / *"Residents don't sign. Guests sign."* / *"I had it. But I noticed."* / *"Formals don't count, boyfriends don't count, it's not January yet."*

**Voice note (still live from S1E07).** Trim "watched," "squared," and lines said to an object instead of a person. One per scene at most. This is a premiere: do not re-explain the show. The recap does that. Nobody in the episode knows it is the last ordinary week.

---

## 0. EPISODE HEADER

```js
CC.registerEpisode({
  id: 's2e01', season: 2, number: 1,
  title: 'Back', subtitle: 'Season premiere. Through Friday.',   // "Nineteen" is the sealed working title (bible S2.25); it may be shown on the END card only
  airDate: '2009-11-30',
  seasonPremiere: true,
  era: { phone: 'iphone3gs', social: 'fb2009',
         phones: { /* as s1e10_header.js, unchanged: caroline, reid, strickland, juice, tanner, drew, jim, maggie, bitsy, audra: 'blackberry';
                      dani, tack, bernie, hannah, sully, isaiah, teo, ruthann, kasia, nora, connor, ellen: 'razr';
                      whitney, lincoln, naveen, rhett, cole, jimmy: 'iphone3gs' */ } },
  previously: [
    'August. A loading dock, a futon frame, a girl from the Region: "Lift on three. Not your three. Mine." Dani Castellano has called you Carmel ever since. It has been official since October 15.',
    'The same night, on a set of fire stairs, Reid Halloran\'s girlfriend invented a game. One question each, off the record. In your phone Caroline Whitlock is CORRECTIONS DESK. In public she is "Whitlock" and you are "Kincaid."',
    'October 9, 5:20 in the morning. Owen Renner on the third-floor landing, not waking up. You called it in. Page 41 of the Briscoe guest binder is gone; one photocopy lives in chapter eight of your accounting book, under a strip of blue tape marked D.C.',
    'Phi Lambda Nu: a porch, a dog named Herman B, a note that can be called at Christmas. JRD Holdings is a suite at Halloran Development. You are a pledge. On question nine of the national\'s form you ticked No, with your mother breathing on the line.',
    'Tack Tackett, twenty-four, Pikeville, 101st Airborne: "Watch check." "On." Your grandfather\'s watch comes off before your hands do anything. He has held it for you once.',
    'November 14. A staircase across the street. Garrett Strickland had Cole Mahler by the neck. One: the nose. There was going to be a two. Then her hand, flat on the back of your neck. "Kincaid. You\'re going to walk me to my car."',
    'You told Dani all of it by dawn. "Mine. That\'s my okay."',
    'A trophy room, a fire already lit. Burn the page and every copy, and the report stays unsigned, the national hears nothing, the note waits until June. You said: "No." He said: "Nothing happens tomorrow, and the mail goes."',
    'Owen, on the landing: "You said no. For me. You didn\'t ask me." And then: "Ask me in January. *Ask* me."',
    'Tack knows what Brick did in 2007. He is holding it until January. Colin does not know. Brick: "I\'m just a guy he\'s got a file on."',
    'Tuesday before Thanksgiving, an empty fifth floor. Dani did up the buckle one hole tighter. "Tenure reinstated."',
    'One in the morning, an emptied street, a dead Saab, your father\'s jumper-cable card. Twenty minutes on the steps with a dog between you. You: "I\'m paying for something. I don\'t know how you find out when it\'s paid." Her: "I\'m not happy. That\'s the whole item. Please don\'t ask me the next one." At the car door she said your name. "What\'s it like?" "Short."',
    'Carmel. Nine chairs. The sweet potato won. Your mother wrote it on the whiteboard in the hall: 19 — DANI.',
    'Your father, at the sink: your grandfather used to set that watch on a windowsill. Before. "Nobody ever held his."',
    'Your sister, under a red light: "Not at Thanksgiving. Ask again. Put it on a calendar. Your own."',
    'Across a state line, a man with a healing nose texted Reid Halloran: "you want to know about kincaid? the real version." Reid typed four letters and took them back out.',
    'Friday, 3:00 a.m., from Illinois: "Correction: Tuesday\'s answer was given off the record. It was also accurate. The desk has checked. We regret nothing." You did not answer it. You did the buckle up yourself, on the hole the strap wore.',
    'Saturday, Merrillville, exit 253. A Mary in the yard, a deer head nobody discusses, euchre in the basement. Her nonna\'s whole review: "He eats."'
  ],
  castIntro: ['immy'],
  // immy: "Immy Daugherty. Sophomore. Madison, Indiana. She read your footnotes and has notes."
  // Unlocked by `set` in scene, not castIntro: priya (clinic), nakamura (cut_dean)
  start: 'cold_open',
  scenes: { /* §4 */ }
})
```

**The last `previously` line is the only thing the player has not read** (Nov 28 fell between seasons). It carries no outcome; `dani_back` dramatizes the rest in teasing. Nothing in the recap is sealed: no voicemail, no 773, no draft, no "which stairs," no Mrs. Carrow.

### 0.1 SEASON 2 METER CAPS (METER REVIEW; repeated here by order of the bible §5 and DECISIONS)

| Group | S1 cap | **S2 cap** | Stats |
|---|---|---|---|
| Romance meters | 10 | **20** | `caroline.bond`, `caroline.tension`, `caroline.trust`; `dani.bond`, `dani.trust`; `hannah.bond`, `hannah.line` |
| All other 0-N meters | 10 | **15** | `wes.temper` (never above 5 in S2; 11-15 is undescribed), every `<char>.bond`, `nora.trust`, `fatherSon`, `owen.trust`, `case.owen`, `cole.thaw`, `strickland.grudge`, `wes.exposure`, `wes.rep`, `wes.grades`, `lot.odds`, `lambda.standing`, `reid.radar` (S2 ceiling 8), `whitney.interest`, `brick.interest`, `caroline.ledger`, `caroline.seen`, `caroline.jealous`, `julie.trust`, `ray.respect` |
| **`wes.want`** | −5…+5 | **−8…+8** (DECISIONS, SEASON 2 NON-STANDARD SCALES; overrides bible §5.1) | value carries unchanged (**4**) |
| Unchanged scales | — | — | `wes.temperFloor` 0-5; `wes.politics` −10…+10; counts (`wes.asks`, `otr.played`, `caroline.paid`); `wes.belief` −5…+5 with an S2 floor of −1 |

**Values carry unchanged.** A 10 on Nov 30 means exactly what it meant on Nov 27; the headroom is territory the story has not shown. The engine does not clamp; scenes clamp in place. **`wes.want` re-band (×1.6, rounded):** any S1 gate "≥ 3" reads "≥ 5" this season, "≥ 4" reads "≥ 6", "≤ −3" reads "≤ −5". No E1 scene gates on `wes.want`; it only moves (±1 at `mailman`).

**Opening `set` (silent, top of `cold_open`).** `wes.temper` ← `wes.temperFloor` (**2**). New S2 stats initialized: `wes.belief` **0**; `caroline.paid` **1**; `caroline.jealous` **3**; `hannah.line` **10** (bible §5.2 and S2.30; the "12" in the §5.4 table is a typo). Nothing else is touched. **E1's stat envelope on the canon line (audit against this):** `caroline.trust` 10-11; `caroline.bond` 10; `caroline.tension` 10; `wes.belief` 0; `dani.trust` 9-11; `dani.bond` 10; `hannah.bond` 10-11; `ruthann.bond` 5-6; `tack.bond` 9-10; `sully.bond` 9-10; `colin.bond` 7-8; `reid.radar` 5-6; `wes.want` 3-5; `wes.grades` 6-7; `lambda.standing` 6-7; `strickland.grudge` **11** (set at the tag); `wes.exposure` 10 (it moves in E2); `wes.temper` 2 at the end, never above 3.

---

## 1. HOW THIS SAVE BENDS THE BIBLE'S E1

### 1.1 Save facts and what they change

| Save fact | What E1 does with it |
|---|---|
| `offer:'no'`; Strickland pocketed the sheet; "Nothing happens tomorrow, and the mail goes" | The cold war is on. "Through Friday" is the same offer held open ten more days. Reid carries it without the terms. Wes knows exactly what is "still good." The player knows; Reid does not |
| `tack10:'brick'`, `brickDouble`, `tackKnowsBrick`; Colin not told | Tack and Brick are in the scene when Brick reports what G has asked him since ("do your nationals read what they get"). Colin is told **only the June term** this week, by Wes, because it was the house's and he spent it (`e1c2_june`). 2007 stays Brick's, for January |
| `watchEnd:'own'`, `movedHole`; Dani did the buckle on Nov 24 | She saw it on Saturday and said "Tenure's a process" (between seasons; quoted, not replayed). On Monday she taps the crystal once and says nothing new. On Tuesday Caroline looks at his wrist once and her pencil makes a mark; nobody says "hole" |
| The 3:00 a.m. correction, unanswered (`unanswered` is still to be characterized) | Wells #8 handles it in six words. `e1c4_unanswered` decides which six |
| `porch:'debt'`, `ask10:'afraid'`, `notHappy`, `saidWes` | Not referred to aloud by either of them in E1. Rule two holds: she is not happy and neither may say so in daylight. She does not say "Wes." He does not say "Caroline" |
| `daniTold9:'all'`, `hour:'told'`, "I'm telling you because I tell you" | He tells Dani things by habit. That is why `e1c10_porch`'s silent option costs: it is the first thing he has not told her |
| `daniCanStay` (a letter he does not know about); `daniWrittenUp`; Okafor's memo | `cut_dean`: she is superb and knows it. The letter is in her coat in the scene and the camera does not open it |
| `thanksgiving:'carmel'`; *19 — DANI*; `ray.respect` 2 | The calendar fills from both ends: the 19th (Ellen's) and the 26th (hers). She writes **SAT.** on the back of her hand on Sunday night. Ray "practiced" saying hi to Jim and it went fine; that is all Merrillville owes the Warsaw wound |
| `hannah10:'asked'`; diversion; EMT in January | She is at the next clinic table and tells him about Marcus like a chart |
| `sully:'hannah'`, `sullyHelp`, `sullyBottle`; a no-show at Student Health on Nov 16 | He is out again, gray. ★ `e1c5_sully`. Juice is in the hallway and will not look up |
| `ruthann.bond` 4; `ruthAnnWalk`; "less afraid… not none"; "You offered it right" | The clinic sentence is his third act toward her and the first that is entirely unasked. She audits it aloud |
| `kelley:'seminar'`, `historyBanter`, `jacket:'napoleon'`, `leak:'history'` | Lowell's last full session. Immy Daugherty takes the Smorgoni argument apart; the `cited` option is a `historyBanter` callback |
| `nikon:'jim'`; the receipt in his wallet | Lincoln keeps the D90 and photographs the Wells clipboard. "Forty dollars a month from January" is said once |
| `reidThanks:'owe'`; `reid.radar` 5; "Get in line, pal" | Reid is warm, a little wry about Kincaid, and exactly as oblivious as before. On SENT the radar goes to 6 |
| `whitneyFriend` (accepted in September) | The bible's "Whitney's friend request still unanswered in his phone" is void on this save. Whitney is a Facebook friend who posts nothing at him and likes nothing of his |
| `seenEntry:'11/14'`, `caroline.seen` 1; "I'd like the one to be lonely" | She stays off Jordan's east side all week. On Saturday she walks it in a line of fifteen hundred and does not turn her head |

### 1.2 Changes to the bible's E1 outline (logged in bible §13 as S2.E1 notes)

1. **19 Party's weekend is verified** (IDS, Dec 4 and Dec 6, 2009, by search summary): Sat-Sun **Dec 5-6**, more than 1,500 women, 19 chapters, each woman visits all 19, first of four rounds. The bible's "set" becomes "is."
2. **Lowell's seminar meets Wednesdays at 2:30** (S1E07 canon), so the last full session is **Wed Dec 2**, after the clinic and before Dani's room. The mailman is **Thu Dec 3, 6:35 AM**, on the SRSC steps after the 5:15 session.
3. **The president speaks at eight on Tuesday,** so the Tuesday quorum meets at **nine**, by her order, written on the clipboard. Indiana loses to Maryland at Assembly Hall the same night (68-80).
4. **The clinic is real and by reservation** (IU's H1N1 reservation clinics: Dec 2, then Dec 7-9). Wes has his own 1:20 reservation, made by Dani, so the clinic scene exists on both `sullyWalk` roads; on `waited` he is there for two hours.
5. **Colin has to be told about June.** S1 never showed it. `e1c2_june` (new major) puts it in Wes's mouth on Monday so that Colin's bible line is earned.
6. **Brick's steering is put on the page** (`brickSteer`): what G asked him on Nov 24 and what he answered. It is the only preparation E2's "Columbus. That's on me" gets.
7. **The tag plays last and out of order,** under a card (**FRIDAY, 11:52 PM**). `cut_formal` shows Strickland leave the ballroom at a quarter to twelve, so the tag fills a hole the player has already noticed. Every other scene runs forward in time.
8. **Wes does not see Strickland this week.** The Tahoe is gone from Zeta's lot before the buses load (audit: two appearances in the flesh, E2 and E8).
9. **Zeta's winter formal is the Boar's Head Ball** (cast bible).
10. **Sunday ends on the desk,** with **SAT.** written on the back of her hand (for the nineteenth). E2's tag ("where *SAT.* was: ***MON.***") now has something to replace.
11. **New minor choices** for texture (`e1m1`-`e1m5`), and a Dani award at `e1c10_porch` (+1 / 0 / −1) so the Saturday beat reaches E8's `daniJan` arithmetic.

---

## 2. BRANCH MAP

```
ACT ONE    cold_open ─ dani_back ─ chapter_thirteen ─ west_point ─ wells_eight
ACT TWO    sully_wed
              ★1 (e1c5_sully: waited / house)
                 inline: `clinic` runs long (waited) or short (house); `lowell_last` opens late or on time
           ─ clinic ─ lowell_last ─ dani_wed ─ mailman
              ★2 (e1c9_secondno: sent / mailman / silent)
                 inline: three written results; read again in tack_thu, porch_fri, cut_formal
           ─ cut_dean ─ tack_thu ─ shore
ACT THREE  cut_zip ─ porch_fri ─ cut_formal ─ cut_lines ─ porch_sat ─ cut_whitney ─ cut_flats ─ sunday_desk
TAG        cut_send (card: FRIDAY, 11:52 PM) ─ END
```
Twenty-two scenes on a path; twenty-two to draft. Both forks are inline: every scene is on every road, and the fork halves are written in full.

**Who else each fork moves (bible §6.1 of S1, kept as practice).**
- **★1 Sully** (`sullyWalk`): *Sully* (who sat with him; who gets the New Year's Eve call in E7); *Ruth Ann* (she watches him wait, or does not); *Juice* (in the hall on both roads; "paid through Sunday"; no envelope is shown); *Tack and Colin* (the house's way, and its standing); *Lowell and Immy* (he walks in at the break, or is there to be taken apart from the start).
- **★2 The second no** (`secondNo`): *Reid* (carries an answer, is told to stop carrying, or carries nothing); *Strickland* (looks at the messenger, or reads a silence); *Tack* (the Thursday line); *Caroline* (sees it at a bar, hears it as an anecdote, or sees a president check a clock); Reid's E3 text and E4 line at the lecture-hall doors.

---

## 3. CHOICE INDEX

| # | id | Scene | Kind | Gist |
|---|---|---|---|---|
| 1 | `e1c1_plans` | dani_back | **major**, hidden ◆ | Two Saturdays, offered at once |
| m1 | `e1m1_album` | dani_back | minor (phone) | "who taught him" |
| 2 | `e1c2_june` | chapter_thirteen | **major** | What Colin is owed about June |
| m2 | `e1m2_resolved` | chapter_thirteen | minor, hidden ◆ | "Resolved: a thing you won't say is a lie" |
| 3 | `e1c3_speech` | west_point | **major** | A man with his cap off |
| 4 | `e1c4_unanswered` | wells_eight | **major** | Six words about three in the morning |
| 5 | `e1c5_sully` | sully_wed | **major ★ FORK 1** | Two hours in a plastic chair, or the house's way |
| 6 | `e1c6_clinic` | clinic | **major** (tone; every option +1) | One sentence, unasked |
| 7 | `e1c7_hannah` | clinic | **major** | "Don't make a face" |
| 8 | `e1c8_immy` | lowell_last | **major**, hidden ◆ | Your witness was in the sleigh |
| m3 | `e1m3_count` | dani_wed | minor | She stops counting one short |
| 9 | `e1c9_secondno` | mailman | **major ★ FORK 2** | "It's still good through Friday" |
| m4 | `e1m4_shore` | shore | minor | "Why is he called this?" |
| 10 | `e1c10_porch` | porch_sat | **major** | She saw you looking at the one coat that was not black |
| m5 | `e1m5_sat` | sunday_desk | minor | What goes on the back of a hand |
| x | — | — | no locked option in E1 | Nothing is asked of Caroline that needs locking; the first lock of S2 is E3's "Text Whitlock" |

Ten majors, two forks, five minors. No timed choices; one-step undo everywhere. `wes.temper`: 2 at the cold open; 3 for one paragraph on the SRSC steps (tell one, the jaw, and he puts it down himself); 2 at the end. **Nobody is struck. Nobody raises a voice except a lounge at a television.**

*(Numbering note: the bible lists nine E1 choices. This sheet keeps all nine, renumbers them in reading order, and adds `e1c2_june`. The bible's "9. the second no" is `e1c9_secondno`; its "7. the porch" is `e1c10_porch`.)*

---
## 4. SCENE-BY-SCENE

### ACT ONE — BACK (Mon Nov 30 – Tue Dec 1)

#### `cold_open` — "Thirty-Seven South"
**Location:** State Road 37, southbound, Morgan County into Monroe · **Time:** Mon Nov 30, 2009 · 6:40 AM · **POV:** wes · **Target:** 900
**Purpose.** Stamp the date, hand the player the three objects the season starts with (the watch on his own hole; a phone with one unanswered message; a Saturday behind him), and do it with a boy in motion and a friend asleep.
**Beats.**
1. Silent `set` (§0.1). Dark road, the Accord, the heater ticking. Isaiah asleep against the passenger window with his hood up; behind him, across the whole back seat, the BOOKER sign from the thirteenth, because Reggie would not let it ride in a trunk.
2. The radio, low: the weekend's news from Florida, the third day of it. A golfer, a hydrant, a tree, a neighbor's 911 call; a tournament he will not be playing this week. The host says "a private matter" twice. (Narration says "the golfer." The floor may say "Tiger" later; nobody speculates past what was public on Nov 30.)
3. He drives with his left wrist on the wheel. The watch is on the hole the strap wore. He looks at it once, the way you check a mirror.
4. The phone in the cup holder, face up, dark. In it, from Friday at three in the morning, from Illinois, one message. He has read it eleven times and has not answered it. The page quotes it once, whole, because a new player needs it: ***Correction: Tuesday's answer was given off the record. It was also accurate. The desk has checked. We regret nothing.*** He does not pick the phone up now. He is driving. That is the reason he gives himself, and the prose lets him have it.
5. Saturday, in three sentences of memory and no more (the desk scene does the rest): exit 253, a foil pan handed back full, a woman in the back bedroom who looked at his plate and gave her verdict in two words.
6. Isaiah, eyes shut, at the Martinsville light: "You're doing the speed limit. Exactly. I can feel it. It feels like church." "Go back to sleep." "Tilt table's a week from tomorrow. I'm resting my heart. Coach said rest it." A beat. "Maryland's tomorrow. I'm in a sweatsuit on the end. Tell your brother I'm resting it on television."
7. The Bloomington exit, first gray light. Card: the title.
**Needle-drops.** None. Talk radio, then the blower.
**Audit hooks.** No Caroline interior of his beyond "he has not answered it." No narration explains why. The golfer is a news item (public record of Nov 27-30 only: a crash, a hydrant, a tree, a withdrawn appearance). Isaiah's test date is Tue Dec 8 (E2). No weather beyond "cold" and "dark."

---

#### `dani_back` — "The Review" · **TIER-1** (Dani; the season's first image of them)
**Location:** Briscoe Quad, the loading dock, then the Center Desk · **Time:** Mon Nov 30 · 8:20 AM · **POV:** wes · **Target:** 1,800
**Purpose.** Merrillville, told entirely in what they tease each other about. The calendar fills from both ends. She is loud, on shift, and at home in him. The scene should be the happiest thing in the episode before Wednesday night.
**Beats.**
1. The dock where a futon frame stuck in August. He comes in by it out of habit, duffel on the left shoulder. On the third-floor landing, a ten-speed, and Owen Renner coming down with a backpack: "Kincaid." "Owen." "It's not January." "It's not January." Owen nods as if a form had been stamped and goes to class like a person.
2. The desk. Dani on the opening shift in the Bears fleece, his Kelley lanyard, a cup of ice, the binder shut and locked beside her. She does not say hello. **"Sign here. And here. And here, for security."** She has three pink package slips ready. There is no package. He signs all three. "My nonna says you eat. That's the review. That's all of it. She don't do stars."
3. **Merrillville, in teasing, fast** (the room writes this as a rally; these are the facts available and nothing else is invented): the Mary in the yard, which he did not mention and looked at four times; the deer head in the garage ("My dad saw you see it. He's decided you're discreet"); Ray in the cartoon apron, who had practiced "say hi to your dad" and delivered it like a toast; the store pie ("My ma knew in the bag. She said, 'He lies polite.' That's high"); euchre in the basement, where Wes held his hand like a man holding a hymnal and Sophia, seven, cheated in front of everyone and was praised; Gina, fifteen, who asked him if Carmel had sidewalks; Little Ray, who wanted to see the hand. The Region accent he came back with: he said "da basement" to Isaiah in the car and she has been told.
4. She leans over the desk and taps his watch crystal once with a chipped red nail. On Saturday she saw it back on his own hole and said only **"Tenure's a process."** She does not say it again. "Still on. Good."
5. **The calendar.** "So. The nineteenth, your ma's. I'm not asking, she said, so I'm not asking either, I'm coming." Then hers, and she has rehearsed this less than she wants him to think: **"And the twenty-sixth, mine. Day after Christmas. Christmas Eve's the fish, seven kinds, and that's family only. Which you ain't, yet."** She hears the last word after she has said it and eats a piece of ice. "So the twenty-sixth. There's leftovers. My dad does a thing with the baccalà." **Choice `e1c1_plans`.**
6. Her phone, the Razr, rationed: she has put the album up from the lobby computer. **Phone block (fb):** *Daniela Castellano added 14 photos to the album "he eats."* He is tagged in one, holding a euchre hand wrong. First comment, 7:58 AM, **Nora Kincaid: "who taught him"**. **Choice `e1m1_album`.**
7. Out: "Dean's office Thursday. Ten. Okafor's coming. I ironed something." "Do you want—" "I want you to go to class, Carmel. I got it. I been having it." She slides one of the three pink slips back across the desk. On the back, in pen: *1:20 WED. FLU SHOT. YOU. I SIGNED YOU UP. D.C.* "They got a list. You're on the list. Don't be a baby."

**Choice `e1c1_plans` (major, hidden ◆).** Prompt: *Two Saturdays. One is your mother's idea. One is hers.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "Yes. Both. Put me down for the baccalà." | All of it | flag `plans:'all'` | "*Put me down.* Listen to him. Like it's a tee time." She writes **26** on the back of a pink slip, signs it, and makes him sign it. "For security." She is pleased all the way to her ears and furious at being seen pleased |
| "Yes to the nineteenth. Let's see how finals go, then the twenty-sixth." | Paced | flag `plans:'paced'` | "Finals. Sure. Look at you, pacing yourself. Like a marathon guy." No sting in it. "It's leftovers, it ain't a summit. Offer's open." She puts the slip in the peppermint jar "so it's on file" |
`log`: "Monday. Three signatures. Two Saturdays."
*Both are innocent and the prose treats both as innocent.* ◆ It changes one paragraph on the dock in E3 (whether she has to un-invite him from a thing he said yes to, or from a thing he left open).

**Choice `e1m1_album` (minor, phone).** Prompt: *Your sister is on the internet.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "nobody. clearly." | Joke | flag `album:'joke'` | Nora likes it. Dani, reading upside down: "She's funny. She's funnier than you" |
| "a seven year old. she cheats." | Truth | flag `album:'truth'` | **Dani Castellano:** "SOPHIA DOES NOT CHEAT she INTERPRETS" (11 likes by lunch; one is Hannah Reyes) |
| Like it and say nothing. | Quiet | flag `album:'like'` | Dani: "Coward." Fondly |
**Needle-drops.** None. A floor buffer somewhere behind the desk.
**Audit hooks.** **No "last," no elegy, no narrator who knows December.** "Which you ain't, yet" is a joke that lands as an invitation; nobody glosses "yet." She does not mention Caroline, a porch or a coat. He does not offer to come to the Dean's office twice. No kiss across the desk on shift (her rule since September); the heat is Wednesday. Owen is thirty words and is not asked anything.

---

#### `chapter_thirteen` — "Resolved"
**Location:** Lambda Nu: Colin's room, the basement chapter room, the back steps · **Time:** Mon Nov 30 · 8:30 PM; 9:00 PM; 10:10 PM · **POV:** wes · **Target:** 2,000
**Purpose.** Set the house's clocks (Christmas; a president's speech tomorrow; a formal across the street Friday). Close the door S1 left ajar: Colin learns that June was offered and refused. Put Brick's steering on the page. Let the Monday debate rhyme with question nine without anyone in the room knowing it does.
**Beats.**
1. **Colin's room, before chapter.** Tweed over the house T-shirt, a desk blotter calendar with the days crossed in pencil, Oct 26 circled and a line of ticks marching to Dec 25. A wallet card of an Indianapolis lawyer propped on the lamp. Wes asked for five minutes. He has decided on the drive that this one was never his to keep. **Choice `e1c2_june`.**
2. Colin's answer on every road, after a long look at the blotter (the bible's line, kept whole): **"The June thing was his to give, and you turned it down for all of us. I'd have turned it down too. So it's Christmas."** He adds a tick to the calendar, because it is Monday. "Twenty-five days. The chair notes that a lender's sixty days and the birth of Christ fall on the same morning, and declines to draw a conclusion." He does not ask what else was on the list unless Wes has told him there was a list (see the table). **He says nothing about a letter in his drawer.** His hand rests on the drawer for the length of one sentence.
3. **Chapter Thirteen, in six lines.** Minutes. Drew: the heating bill, with a number. Strand moves that the house observe Saturnalia "as it has every December since 1963," Friday the eleventh; seconded by everyone. Colin: the Boar's Head Ball loads across the street Friday at five-thirty; "we will watch, as is traditional, and we will not comment, as is not." Dog duty. Sully is in his chair tonight, too bright, doing Brick's whistle; Tack's eyes go to him twice and stay the second time.
4. **The debate** (Lambda Nu closes chapter with one; Strand keeps a tally on the paneling): ***Resolved: a thing you won't say is a lie.*** Dell for the affirmative ("My girlfriend thinks so"). Gabe Ostrowski for the negative ("Then the Fifth Amendment is perjury"). Colin, delighted, calls on the pledge class. **Choice `e1m2_resolved`.** The house votes; it fails 14-13 on every road; Strand: "The chair's dog abstains."
5. **The back steps, after.** Brick on the empty keg, hood down, the LG in his fist. Tack against the rail with a bag of seeds. Brick, to Wes, low: "He's been quiet since the Friday before break. Then the Tuesday you all left, this." He turns the phone. **G, Nov 24, 3:12 PM: *your nationals. do they read what they get?*** And his own answer, sent after an hour: ***nobody's read a question nine since they wrote it. waste of a stamp.*** "Is that true?" "I got no idea, Kincaid. It's what I'd want to hear if I was him and lazy." Tack: "You're steering him." "I'm a guy he's got a file on. I'm steering what I can reach." Tack spits a hull over the rail. "Then you better be right about Ohio." (`brickSteer`.)
6. Tack, to Wes, last: "West Point's tomorrow at eight. I'll be in the back. Door'll be shut. It ain't locked."

**Choice `e1c2_june` (major).** Prompt: *In November a man offered your house six more months, and you answered for thirty brothers in eleven minutes.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "He offered June on the note. The price was paper that isn't mine. I said no. I should have told you before I said it, not after." | Owned | `colin.bond` +1; `wes.asks` +0; flag `june:'owned'`, `colinKnowsJune` | Colin takes his glasses off, which he does not need, and puts them on again. "You're apologizing for the order of operations. Noted. Accepted." Then the line in beat 2 |
| "June was on the table. So were two other things I can't give you, because they aren't mine. I said no to all of it." | Terms | `colin.bond` +1; flag `june:'terms'`, `colinKnowsJune`, `colinKnowsList` | "Two other things." "Yes." "And you can't." "No." Colin, slowly: "I am the president of this house and I have just been told there's a list I'm not on. I'm going to take that as a compliment to somebody." Then the line. (E2's room opens with "You said there were two other things") |
| "For a day there was a way to get to June. There isn't now. That's on me." | Bare | flag `june:'bare'`, `colinKnowsJune` | Colin waits for the rest and it does not come. "That's a headline, Kincaid. I teach people to distrust those." He gives the line anyway, and means it a little less warmly |
`log`: "Monday night. A desk blotter. So it's Christmas."

**Choice `e1m2_resolved` (minor, hidden ◆).** Prompt: *"The chair recognizes the pledge from Carmel, who has opinions and hides them."*
| Option | Tag | fx | Result |
|---|---|---|---|
| "Negative. A thing you won't say is a door you haven't opened. A lie is a door you painted shut." | Negative | flag `resolved:'neg'` | Strand writes *DOOR (Kincaid)* on the paneling. Tack, from the back wall, does not look at him, which is its own remark |
| "Affirmative. If you're keeping it because of what it would change, you already know it's doing a lie's work." | Affirmative | flag `resolved:'aff'` | A silence a half-second longer than the room meant. Brick studies his whistle. Colin: "The pledge has argued against interest. The chair is moved" |
| "It depends whose it is." | Whose | flag `resolved:'whose'`; `wes.asks` +0 | Gabe: "That's not a side." Colin: "It is the only side. Sit down, Ostrowski" |
◆ Colin quotes whichever it was back to him across a desk on Dec 7 (E2, "Is there anything to know?").
**Needle-drops.** Wilco, "Jesus, Etc." (2002), from Colin's laptop, low, in beat 1.
**Audit hooks.** **Colin is not told about Brick's 2007, question nine, or the unsigned report.** On `terms` Wes says "two other things" and no more. The January letter stays in the drawer and unnamed. Nobody says "Columbus" except by way of "your nationals" on a telephone screen; **Wes does not conclude aloud what the weapon will be.** Saturnalia's date is set (Fri Dec 11). Strickland is a letter G on a screen.

---

#### `west_point` — "Thirty Thousand" · **TIER-1** (Tack)
**Location:** Lambda Nu, the bunker · **Time:** Tue Dec 1 · 7:55 PM to 8:40 PM · **POV:** wes · **Target:** 1,300
**Purpose.** The season's first real-world anchor, watched by the one man in the house it is about. Tack takes his cap off for a television. The scene is about who is in the room when a number is read out, and it is the first time Wes gets to be the one who stays.
**Beats.**
1. The bunker: gray T-shirts folded square, the Ranger's alternator on newspaper, the clock radio, a thirteen-inch television on a milk crate with foil on one ear of the antenna. Upstairs the house has the Maryland game on the big set and is losing it loudly. Tack has the door shut. Wes knocks. "It ain't locked. I said."
2. Eight o'clock. A hall full of cadets in gray, row on row, very young, very still. The president at a lectern. Tack takes the Kentucky cap off and sets it on his knee. He has not had it off indoors in this house since September. He does not explain and Wes does not look at the cap.
3. The speech, in fragments the page may use (public record; no quotation longer than a phrase): thirty thousand more; a date eighteen months out when they begin to come home; the camera finding one cadet's face and holding it. Tack does not move for thirty-three minutes. Twice his jaw works on a seed that is not in his mouth. Once, at the number, his thumb goes to the cap's brim.
4. **Choice `e1c3_speech`** (at about the twenty-minute mark, when the number has been said and the room has had it for a while).
5. **The sentence** (after the speech on `sat`; in answer on `asked`; at the door, later, on `left`). One sentence, about who goes: **"Them kids in the gray ain't the thirty thousand, Catcher. The thirty thousand's in a dayroom at Campbell right now watching this on a set about that size, and half of 'em ain't old enough to buy the beer they're gonna want after."** He puts the cap back on. "I was eighteen. Bobby was nineteen. That's all I got."
6. Upstairs the house groans: Maryland has gone on a run. Tack: "Your roommate's in a sweatsuit on national television. Go tell your brother." At the door: "You got Wells." "At nine. She moved it. For this." Tack looks at the dead screen. "She watched it?" "She's a reporter." "Huh." It is not approval yet. It is a note.

**Choice `e1c3_speech` (major).** Prompt: *He took his cap off. He has not said a word in twenty minutes.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Ask him. "What do you think? Not the speech. Them." | Ask | `tack.bond` +1; `wes.asks` +1; flag `speech:'asked'` | A long time. "That's the right half to ask about." Then the sentence. He says it to the screen, not to Wes |
| Sit there. Say nothing. Stay to the end. | Stay | `tack.bond` +1; flag `speech:'sat'` | Nothing happens for thirteen more minutes, which is the point. When it is over Tack turns the set off by hand and gives him the sentence unasked, like a man paying for a seat that was kept |
| Leave him to it. Close the door quietly. | Leave | flag `speech:'left'` | He goes up to a lost basketball game. At ten to nine Tack comes up for coffee, stops beside him in the kitchen and says the sentence to the coffee maker. "You could've stayed. I'd have let you." |
`log`: "Tuesday. A bunker. Thirty thousand."
**Needle-drops.** None during. After the set goes dark, the clock radio: Ralph Stanley, "O Death" (2000 recording), eight bars, and he turns that off too.
**Audit hooks.** Real figure on a screen only, plausible to the public record: a lectern, a number, a date. No invented line for the president; no editorial from narration (`wes.politics` does not move; nobody asks Wes what he thinks of the policy). Tack does not say what he did there. Bobby is a name and an age and nothing more (the card is E4/E6). Brandi and Kaylee are not mentioned. **One "said to an object" line is used here on purpose (the coffee maker, `left` only); it is the scene's allowance.**

---

#### `wells_eight` — "Three Chairs" · **TIER-1** (Wes and Caroline, 1 of 2)
**Location:** Wells Library, 4th floor, the room with the door propped · **Time:** Tue Dec 1 · 9:00 PM to 10:25 PM · **POV:** wes · **Target:** 2,300
**Purpose.** The first room they have shared since twenty minutes on a step. Three chairs, Lincoln in the third, and everything said so that a third person could hear it. The unanswered correction is acknowledged and not discussed. She tells him what she is afraid of in the form of a schedule. **Nothing is enacted. The laugh is real.**
**Beats.**
1. The clipboard on the door: *Kincaid, W. (+2).* and under the time, in her hand, the 8:30 struck through and ***9:00*** written beside it, with a small footnote mark and no footnote. The 1987 *Accounting Review* holding the door. Lincoln in the necktie, photographing the clipboard with the D90 ("For the archive. She has amended a time. This has never happened").
2. "Kincaid." "Whitlock." "Zhou." The camel coat is on the back of her chair tonight. She has a new legal pad, the same pencil. She looks once at his left wrist. The watch is on, on the hole the strap wore. **Her pencil makes one small mark in the margin and moves on.** Nobody says "hole." (On the porch it was "the wrong hole." It is not, now. That is the whole exchange and it is silent.)
3. **Chapter thirteen: current liabilities and contingencies.** (She told him in November that everything was in chapter thirteen.) Her line for the laugh: **"A loss you can't measure yet is a contingency. If it's probable, you book it. If it's reasonably possible, you write a footnote. And if it's remote, the profession permits you to say nothing whatever. There is an entire standard, Mr. Zhou, about what one is allowed not to say."** Lincoln: "In my family this standard is called dinner." **She laughs, the real one, short, the goose,** and her wrist is halfway to her mouth before she lets it happen. The door is open. Nobody is in the hall. She checks anyway.
4. Lincoln's business, quickly: the residence halls close on the nineteenth; he has filled in the form to remain; "It asks for a reason. I have written: China is far." Forty dollars a month from January. He says it to Wes like a man confirming a flight.
5. **The item.** She does it at the top of problem 13-4, eyes on the page, in the building voice, as if reading a line from an errata sheet: **"The desk notes an item went unanswered."** Lincoln looks up. Nobody helps him. **Choice `e1c4_unanswered`.**
6. **Statements, at ten** (three people; everything is a fact). His first; the room should let him be plainly happy about it: **"Statement. On Saturday I was in Merrillville. There is a Mary in the yard. I was told not to say anything about the Mary."** "Received." A half-beat, and then, in the other voice, the one she corrected herself into on a step: "Good." Lincoln: "I do not know what a Mary in a yard is and I am not going to ask. I am growing."
7. **Hers. The schedule.** She recites it like a train timetable, pencil laid parallel to the pad: **"Statement. Saturday: ten houses. Sunday: nine. Twenty-five minutes each. One is permitted flats between houses, in a tote; one is not permitted to be seen changing into them. One is asked nineteen times what one is studying and one answers nineteen times."** A beat. **"I have been preparing for this since I was a fetus. I find I would rather have a tooth out."** That is all she says about being afraid, and it is the whole of it. He does not tell her it will be fine. (The room: **he says "Received." and nothing else,** and she looks at him for one second as you look at a person who has not handed you something you were braced to refuse.)
8. Lincoln: "Nineteen houses. In my country we would call this a provincial examination." "It is exactly that, Mr. Zhou. With finger sandwiches."
9. She packs in her order. At the door, for a hallway with a custodian's cart in it: "Dead week Tuesday. The eighth. Through fourteen." "Kincaid." "Whitlock." She takes the stairs. He takes the elevator with Lincoln, who says: "She laughed. I have it in writing. Also in a photograph of a clipboard."
10. **11:57 PM, CORRECTIONS DESK (phone block).** ***Correction: In tonight's session the desk stated a preference for dental surgery. The desk has since counted. It has thirty-two teeth and nineteen appointments. The preference stands. The desk is closed.*** He reads it on the top bunk. He replies as he always has, one word, and the page shows it: *Received.* Then he puts the phone face down and goes to sleep, and the last line of the scene is about Isaiah's breathing, not about her.

**Choice `e1c4_unanswered` (major).** Prompt: *Friday, 3:00 a.m. Eleven readings. She is asking in front of a witness, which means she is not really asking.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "It didn't need one." | Say why | `caroline.trust` +1 (11); flag `unanswered:'why'` | Her pencil stops. **"No."** She agrees with the paper, not with him: it didn't. Then: "Thirteen-four. A warranty. Mr. Zhou, you're the manufacturer." Six words, and the thing is closed with its edges intact. He understands he has been thanked |
| "That's mine. I should have. I'm sorry." | Apologize | flag `unanswered:'sorry'` | "Don't. The item wasn't a question, and the desk doesn't take those." (*Those* is apologies; Lincoln thinks it is questions.) No heat. She turns the page a little early |
| "Which item?" | Make her say it | flag `unanswered:'first'` | A half-second in which she could. "The desk does not repeat items, Kincaid. It files them." Lincoln: "There was an item?" "There was a correction, Mr. Zhou. It was to the record. The record has it." She is not hurt. She is a degree more formal for the rest of the hour, and he can count the degree |
`log`: "Tuesday. Nine o'clock, amended. An item, and six words."
**Needle-drops.** None.
**Audit hooks.** **Three people; the door is propped; nothing is said that Lincoln could not repeat.** No "Wes." No "Caroline." No "safe." No game, no "off the record," no touch, no shared object, nothing passed hand to hand. **She does not mention Reid, the formal by name, her mother, Mrs. Carrow, Kappa Rho by name, or what "it" was accurate about.** He does not mention a trophy room, Friday (it has not been said yet), or Dani beyond Merrillville. He does not text first; the 11:57 is hers; "Received." is the routine reply and carries no flirtation. One laugh (contingencies). The watch beat is a pencil mark. **[SEALED] awareness for the writer:** "I would rather have a tooth out" has a basement (a staircase in a Tudor; a frame on a landing) and the scene must not go down to it; she is funny about it, and that is all the page knows.

---

### ACT TWO — THE WEEK (Wed Dec 2 – Thu Dec 3)

#### `sully_wed` — "The Walk" · ★ FORK 1
**Location:** Briscoe 4N, Sully and Tanner's room; the hall · **Time:** Wed Dec 2 · 12:35 PM · **POV:** wes · **Target:** 900
**Purpose.** Sully is out again and gray. The house has a way of handling this and the floor has another. The fork is small on the day and pays on New Year's Eve.
**Beats.**
1. The door is open two inches. Sully on the bottom bunk in shorts and the Sox hat, a wastebasket placed with care, the White Sox ringtone going unanswered on the desk (his sister Colleen, third call). He is the color of the wall. "Carmel. Don't sit by me. I'm contagious. It's the swine thing. Everybody's got it." He does not have a fever. Wes knows what a fever looks like from the other side of a nurse's daughter.
2. Tanner's half of the room: made bed, pocket Constitution, a ring he turns with his thumb. Tanner is not here. A Southern Tide quarter-zip is over the chair, still warm from a body.
3. In the hall, at the fountain, **Juice,** glasses on, not looking up from a BlackBerry: "He's paid through Sunday. That's all I'm saying. I'm not saying anything. Probability I'm saying anything: zero." He goes into his room. The lock turns.
4. Sully: "I missed the Monday thing. At the health place. Reyes signed me in and I didn't go. So now I got to go and it's got to be a person that walks me, she said, it can't be me walking me." A grin with nothing behind it. "You got your history thing. Two-thirty. I know your whole schedule, I'm in love with you." **Choice `e1c5_sully`.**

**Choice `e1c5_sully` (major ★ FORK 1).** Prompt: *Lowell's last full session is at 2:30. Your own flu shot is at 1:20 in the same building he needs walking to.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Walk him over yourself. Wait as long as it takes. | Waited | `sully.bond` +1 (10); `wes.grades` −1 (6); flag `sullyWalk:'waited'` | "You'll miss the Russians." "They'll still be retreating at four." He gets Sully's shoes on him. On the stairs Sully holds the rail with both hands and narrates it like a horse race. → `clinic`, long version |
| Call the house. Tack and Colin walk their own. | The house | `lambda.standing` +1 (7); flag `sullyWalk:'house'` | He calls the bunker landline. Two rings. **"I got him."** Tack is at the dock in eleven minutes in Colin's borrowed Corolla with the heat on. Sully, getting in: "This is an intervention with a Kentucky hat." Tack: "It's a ride, Sullivan. Seat belt." → `clinic`, short version |
`log`: "Wednesday. A wastebasket. Somebody walked him."
**Needle-drops.** None. The ringtone ("Go Go White Sox," tinny).
**Audit hooks.** **Nobody names a drug.** "This ain't flu" is Tack's line and it belongs to E2. Juice sells nothing on the page; an envelope is not shown. Hannah is "Reyes" in Sully's mouth. Tanner is an absence and a warm sweater (his E2 confession is not anticipated by narration). Neither option is the wrong one; the house's way is real and the prose respects it.

---

#### `clinic` — "Reservations" · **TIER-1** (the Ruth Ann build; Hannah's news)
**Location:** IU Health Center, the lobby, the vending alcove · **Time:** Wed Dec 2 · 1:10 PM to 3:25 PM (`waited`) / to 1:50 PM (`house`) · **POV:** wes · **Target:** 1,700 (`waited`) / 1,200 (`house`)
**Purpose.** His first act toward Ruth Ann that nobody asked for, audited by her on the spot. Hannah, single, reporting it like a chart. On `waited`, the thing Ruth Ann says about how he waits.
**Beats.**
1. The lobby has been divided with stanchions for the day: at the far end two folding tables under a laser-printed sign, *H1N1 — RESERVATIONS ONLY*, and a line of students holding printouts. At the first table, with a clipboard and a highlighter, in the cream cardigan with her hair pinned up, **Ruth Ann Yoder,** checking names against a list with one finger. At the second, forms and a box of pens, **Hannah Reyes,** ponytail, the Garmin, chapped hands. Running both, a second-year in navy scrubs with a lanyard full of pins: **†Priya** ("Priya. Second-year. I'm the adult. Barely").
2. (`waited`) Sully is taken through a door by a nurse practitioner who says "Mr. Sullivan. We've met on paper." He salutes. The door closes. Wes takes a plastic chair with a view of it. (`house`) Tack brings Sully in as Wes reaches the head of the line; Tack lifts two fingers, takes the plastic chair himself, opens a geology text across his knee and is still there when Wes leaves.
3. **The junior.** Ahead of Wes: Kelley fleece, loafers, a BlackBerry, no printout. Ruth Ann: "I do not have you on today's list. The list is by reservation. The next reservations open Friday morning." He says it is a mistake. She checks again, with the finger, aloud. He says, slower and louder, as people do to someone they have decided is foreign or simple: "Is there somebody else I can talk to. Somebody who *works* here." She says, level: "I work here until four. I do not have you on today's list." It is the second time, and his voice has an edge on it the lobby can hear. Her eyes have not come up from the clipboard. Her ears have not changed color. **Choice `e1c6_clinic`.**
4. **Every road:** the junior looks round and up, and takes in the size of the person and the stillness of him, and **finds his manners.** "Friday. Fine. Thanks." He goes. Wes has not moved his hands. (The prose may say once, plainly, that the sentence would not have worked from a smaller boy, and that Wes knows it, and does not like knowing it.) `wes.temper` does not move.
5. Ruth Ann draws a line through nothing, because he was never on the list. **Not looking up: "I had it."** A half-second. **"But I noticed."** She holds out her hand for his printout. "Kincaid, Wesley. One-twenty. You are on the list. Someone has written your name twice." "That's for security." She does not know what that means and enters it anyway.
6. **Priya laughs,** a big easy laugh, at "I had it. But I noticed," and says, "Yoder, that's the most romantic thing I've ever heard you say to a clipboard." **Ruth Ann's ears go red. At the laugh; not at him.** She looks at Priya's lanyard and then at the list and says, a half-second late, "The clipboard and I are not courting." Priya laughs again. (One line. The room does not return to it in S2.)
7. His shot, at a screened station, by a nurse he does not know (ten seconds; a Band-Aid with a cartoon pig on it; "Somebody ordered those as a joke and now we have four thousand").
8. **The vending alcove. Hannah,** on her ten, feeding quarters into the machine, a packet of crackers already in her other hand for whoever needs it. She looks at him the way she does, which is a triage. "You eating?" "Yes." "Who walked Sullivan?" (`waited`: "Me." "Good. Stay till he's out. He leaves if nobody's in the chair." / `house`: "Tackett." "Okay. He'll stay. He's a stayer.") "How's Dani?" "Loud." "Good." Then, like a chart: **"Marcus and I are done. Don't make a face. It was a clean break; he's a clean-break person."** When: the Sunday of break, on the phone, eleven minutes. Why, in her words and no one else's: "He took four days to text me after court. I counted the four days. Then I noticed I wasn't mad, and that was the answer." **Choice `e1c7_hannah`.**
9. (`waited` only) **3:10.** The line is gone; the tables are being wiped. Sully is still behind the door. Wes has been in the plastic chair for two hours with Caulaincourt shut on his knee. Ruth Ann, stacking clipboards, crosses the lobby to drop a box of pens beside him, which she did not need to cross the lobby to do. She regards the chair, the door, the book. **"You wait like someone who's done it before."** "Hospitals. My dad's." It is true and it is not the whole of it. She nods as if he had given an amount. "It is a skill. Most people wait at a thing. You wait for it." She goes back to her table. That is the entire exchange.
10. (`waited`) **Road stinger.** 3:25. Sully comes out with a paper bag and a tri-fold. **"They gave me a *pamphlet*, Wesley."** He reads the cover aloud: *Sleep and Stress During Finals.* "I've been diagnosed with December." His hands are not quite steady on the paper. Hannah, across the lobby, has seen the hands. She does not come over. She holds up the crackers; Wes takes them. (`house`: the stinger is Tack's "I got him," already paid; at the lobby door Tack, not looking up from the book: "Go to class, Catcher. I been waiting on things since before you could drive.")

**Choice `e1c6_clinic` (major; tone; none is a threat).** Prompt: *She has said it twice. She has not looked up. Nobody asked you.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "She told you twice. It's the same list both times." | Quiet | `ruthann.bond` +1 (5; 6 with `waited` at beat 9); flag `clinicLine:'quiet'` | Said to the junior's shoulder, at library volume |
| "Sir. Friday morning. She said when. I'd write it down." | Sir | `ruthann.bond` +1; flag `clinicLine:'sir'` | "Sir" to a twenty-year-old in loafers; Hannah, at the next table, bites the inside of her cheek. (Lincoln has a bit about this) |
| "The line's behind me. It's shorter than this conversation." | Dry | `ruthann.bond` +1; flag `clinicLine:'dry'` | Two people in the line laugh. Ruth Ann does not; she is counting |
*`ruthann.bond` +1 is awarded at beat 5 on every option; the second +1 is awarded at beat 9 on `sullyWalk:'waited'` only.* `clinicLine` is quoted, verbatim, by Ruth Ann in `cut_zip`.

**Choice `e1c7_hannah` (major).** Prompt: *She told you not to make a face.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "Are you okay?" | Ask | `hannah.bond` +1 (11); `wes.asks` +1; flag `hannahNews:'asked'`, `hannahSingle` | She actually checks before she answers. "I'm tired. That's the honest one. I'm not sad. I looked for sad and it wasn't in there." She hands him the crackers. "Thanks for asking it like a question" |
| "Okay." | His way | flag `hannahNews:'okay'`, `hannahSingle` | She hears it: his word, flat, the one she learned from him. "Yep. That's the one I do. It sounds worse coming back." Not unkind. She goes back to her table a little sooner |
| "Did he at least return the wheel?" | Joke | flag `hannahNews:'joke'`, `hannahSingle` | The gross clinical laugh. "He returned a *hoodie.* Folded. With a note that said 'ride safe.' I don't ride." Then, checking his face: "You're allowed to be glad. Just don't be glad at me" |
`log`: "Wednesday. A list. A sentence nobody asked for. A clean break."
**Needle-drops.** None. A wall television on mute, closed-captioned: a statement on a golfer's website, the word *transgressions* crawling by. Hannah: "That's a word you only use if a lawyer picked it."
**Audit hooks.** **None of the three sentences is a threat, a step forward, a touch or a raised voice.** He does not look at Ruth Ann while he says it. She does not thank him ("I had it" comes first, always). **Nobody says she likes him; Priya's joke is about a clipboard.** The amount is not mentioned (E2). No scene is arranged: two tables, a lobby, forty people. Hannah: **no flirtation, no lingering, no "you eating?" played as tenderness beyond her habit;** he is with Dani and she asks about Dani first. Hannah and Ruth Ann are nursing freshmen checking names and handing out forms; **neither gives an injection** (the shot is a staff nurse's). The clinic's room is an invention inside a verified date (§9): do not name a floor or a room number. Marcus is not on the page. Ruth Ann's reason for volunteering (Samuel) is not spoken.

---

#### `lowell_last` — "Smorgoni"
**Location:** Ballantine Hall, a third-floor seminar room · **Time:** Wed Dec 2 · 2:30 PM (`house`) or 3:40 PM (`waited`) to 5:00 PM · **POV:** wes · **Target:** 1,500
**Purpose.** Put †Immy Daugherty on the page, as a mind, across a table, a month before she could matter. Let Wes be good at the thing he wants and get taken apart in it and enjoy that. It is the only room in the episode where nobody knows anything about him.
**Beats.**
1. (`waited`) He comes in at the break with a cartoon pig on his arm; Lowell, corduroy, chalk to the elbow: "Mr. Kincaid. We have been retreating without you. You've missed Krasnoi and most of a river." (`house`) He is there from the start, in his chair by the radiator, and gets to say the first thing.
2. "The Uses of the Past," last full session; papers go in the box on Lowell's door by five on the seventeenth. Twelve people, a long table. The question on the board: ***Smorgoni, 5 December 1812. He leaves. Forces or people?*** Lowell: "Saturday is the anniversary. One hundred ninety-seven years. I mention it because nobody else will."
3. Wes's argument (the one he gave nine chairs at Thanksgiving, grown up): the emperor leaves the army because Paris is the front that matters now; a conspiracy in October proved the regime was one rumor deep; the departure is a force wearing a man's coat. And his source is the best one: Caulaincourt, in the sleigh, under the same fur, who does not say I told you and writes it down.
4. **†Immy Daugherty.** Sophomore, twenty, from Madison, on the river; a thermos, a cardigan gone at one elbow, hair she cuts herself, a pencil behind the ear she forgets is there and goes looking for. She has read his midterm; Lowell handed it round. She waits until he has finished, courteously, like someone letting a man finish building a thing she intends to walk through. **"That's lovely. Your witness is in the sleigh."** A beat for it to arrive. "Everything you know about why he left, you know from the one person who left with him. Caulaincourt isn't a source for Smorgoni. He's an alibi with good prose. Find me a man who was still standing in the snow on the sixth and tell me if *he* thought it was forces." She is grinning. She is enjoying herself completely, and so, he discovers, is he. **Choice `e1c8_immy`.**
5. Lowell, on every road, to the room: "Miss Daugherty has asked the only question. Who is left in the snow to write it down. Mr. Kincaid has until the seventeenth to find him."
6. Out, in the hallway nobody wants to leave: she is winding a scarf. "Daugherty. Immy. It's Imogen; my mother read one play." "Kincaid." "I know. You're the footnotes." She nods at his chest, where a Kelley lanyard would be if a girl on the fifth floor were not wearing it. "You're a business major who writes like that. Somebody should tell your business." She goes down the stairs two at a time, still arguing with someone else.

**Choice `e1c8_immy` (major, hidden ◆).** Prompt: *She has taken the keystone out and is waiting to see what you do with your hands.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Fight back. "The Twenty-Ninth Bulletin went out on the third. He told Paris the army was dead before he left it. That's not an alibi, that's a schedule." | Fight | flag `immyRead:'fights'` | "*Oh,* good." She has the next one ready before he has finished. They go four exchanges and Lowell lets them. She wins on the fifth, narrowly, and both know the margin |
| Concede it. "The witness is in the sleigh. That's fair. That might be the paper." | Concede | `wes.grades` +1 on `sullyWalk:'waited'` only (back to 7; no change on `house`, where it is already 7); flag `immyRead:'concedes'` | She blinks. People do not usually. "…Yes. It might." A beat. "You're no fun. No, that's a lie. That was the fun one." Lowell writes *the passenger problem* on the board and underlines it |
| Cite something. "Ségur was still in the snow. He says the men cursed him at Smorgoni and then defended him by Vilna. Footnote available on request." | Cite | flag `immyRead:'cites'` | "Ségur wrote it twelve years later and was sued over it." "Dueled, actually." "*Dueled.*" She puts her pencil down in open delight. "Who are you?" (A `historyBanter` callback; Lowell: "That's not an opinion, it's a citation. I'll allow it") |
`log`: "Wednesday. Ballantine. The passenger problem."
◆ Sets her read of him in E4 (what "You argue like you're rehearsing" is built from): on `fights`, a boy who needs to win; on `concedes`, a boy who gives ground and means it; on `cites`, a boy hiding in the library.
**Needle-drops.** None. A radiator.
**Audit hooks.** **This is not a flirtation from his side and the prose does not make it one from hers.** He notices that she is quick and that he is happy; he does not notice anything else. She never touches him. Nobody says "Dani" and he does not need to. Historical facts used: Smorgoni Dec 5, 1812; the 29th Bulletin dated Dec 3; the October conspiracy in Paris; Caulaincourt in the sleigh; Ségur's history (1824) and the duel it caused. Keep to those. `wes.grades` never exceeds 7 here. Colin got him into this seminar; nobody mentions it.

---

#### `dani_wed` — "One Dishwasher That Works" · **TIER-1** (the Wes/Dani scene; heat 5; fully dramatized; happy)
**Location:** Briscoe Quad, the fifth floor, Dani's room · **Time:** Wed Dec 2 · 9:35 PM to 11:10 PM · **POV:** wes · **Heat:** 5 · **Target:** 2,700
**Purpose.** The romantic scene of the episode, dramatized door to door, literary-raw. It is the first time since each has seen where the other comes from, and what that does to two people in a bed is the subject: she is at home in him. It is funny and loud and filthy. **It is not a last anything.**
**Register.** Plain anatomical language; no euphemism, no purple. No consent check-ins: willingness lives in the bodies, the jokes and the momentum. His carefulness is character and she has teased it nearly out of him; it shows once, briefly, and she handles it by laughing at it. No duration phrasing about anyone's history. Both are eighteen.
**Beats.**
1. Her room: the cinder block, the index cards in rubber bands (mock trial; the Dean tomorrow), the iPod with the cracked screen, an ironed blouse on a hanger on the closet door like a third person. Jess is at an organic chemistry review until eleven: "We got till eleven. That's a hard out. She knocks, she don't care what she sees, she's from Valpo."
2. She opens with the accent. He said "da basement." He said "pop" to her nonna. He told Ray the Bears "had a shot." She does him doing the Region, in his Carmel voice, word by careful word, like a youth pastor reading a menu in Italian, and he laughs with his whole chest, and that is how it starts: she climbs him mid-sentence to shut him up and does not stop the impression until her mouth is busy.
3. Clothes, quickly and badly; her fleece stuck on a hoop earring, his hands working the earring free with a surgeon's son's patience while she swears at him to hurry. The right hand: the scab on the middle knuckle is a pale new dime. She kisses it in passing, as she always has, without asking it anything.
4. **The first knock.** She is on top, astride him, his hands on her hips, and she is talking the whole time, a running commentary in his ear on what he is doing right and how surprised Carmel would be; she comes laughing, which he has learned is how she comes when she is happiest, loud, one hand flat on the cinder block. **Two raps on the wall from the RA's side. Kristen.** Dani, not stopping, at full volume: "It's *nine-fifty,* Kristen! Quiet hours is *eleven!* I read the *binder!*"
5. **His carefulness, once.** He turns them over and for a second his weight is all on his forearms, held off her, the old arithmetic about his own size. She looks up at the ceiling he has made of himself. "There he is. Mr. Load-Bearing." She pulls him down onto her by the back of the neck with both hands (hers; the gesture is hers, plain and greedy, and nothing in the prose rhymes it with anyone else's). "I ain't a porch, Carmel. Put it down." He does. The rest is not careful: it is two people who have been in each other's kitchens. Explicit, in her room's vocabulary: his mouth on her, at her instruction, until her heels are on his back; then inside her again, slower, her ankle hooked behind his knee; what she says when she is close, which is his town's name, twice, as an order.
6. **The second knock,** at the worst possible moment. They both stop. They look at each other. She puts her hand over his mouth, because he is the one about to laugh, and they finish like that, shaking, silent, his face in her neck and her palm sealing his mouth, and it is the best it has been. Afterward she lifts the hand and he is still laughing. "Shh. *Shh.* She's writing it down. She's got a log."
7. **After.** The narrow bed, his back against the block, her head on the sunk knuckle side. Ice from the cup, shared. She counts things about his house, out loud, on her fingers, for no reason except that she likes having them: **"Nine chairs. One dishwasher that works; I checked, I opened it, your ma saw me open it and didn't say nothing. A ma who *looked* at me. Like, looked. Like I was a person who might be around."** She has three fingers up. The fourth comes up halfway. She looks at it. She folds the hand and puts it under the pillow. **She stops counting one short.** **Choice `e1m3_count`.**
8. On every road, the close: "Dean's at ten. I'm gonna be so good, Carmel. I'm gonna be *short.*" "You're always short." "I'm gonna kill you with this pillow." At eleven, to the second, Jess's key. He is dressed. Jess: "Hi, Wes. Don't tell me anything." On the stairs down he can hear Dani through the fire door, telling Jess all of it.

**Choice `e1m3_count` (minor).** Prompt: *Three fingers. Then a fourth, halfway. Then nothing.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "What's the fourth?" | Ask | `wes.asks` +1; flag `count:'asked'` | "The fourth's mine. I'm still counting it." She says it to the ceiling, lightly, and bites his shoulder to end the subject. He lets it be ended |
| "You forgot the bats." | Joke | flag `count:'bats'` | "The *bats.* Your ma said bats like other people say 'the neighbors.'" She is off again, and the hand stays under the pillow |
| Say nothing. Take the hand out from under the pillow and hold it. | Hold | flag `count:'held'` | She lets him have it. After a while: "Your hands are always warm. It's like dating a toaster." |
**Needle-drops.** Vampire Weekend, "Horchata" (Oct 2009), from the cracked iPod when he comes in; it runs out and nobody restarts it.
**Audit hooks.** **Heat 5, dramatized: no fade, no summary carrying the intimacy** (a line of bridging summary is allowed only between beats 5 and 6 and only into more scene). No consent check-in beats. No duration phrasing. **No "last," no "later he would," no narrator who knows December; the stopped count is not explained by anyone, including the option that asks.** The hand on the back of his neck in beat 5 is Dani's and is not commented on. Nobody mentions Caroline, a porch, a coat or a correction; the scene has no shadow in it. Kristen is two knocks and a log. Jess is a key.

---

#### `mailman` — "Through Friday" · **TIER-1** · ★ FORK 2 (the episode's engine)
**Location:** the SRSC, a side court; then the front steps · **Time:** Thu Dec 3 · 5:15 AM; 6:35 AM · **POV:** wes · **Target:** 1,600 (300 on the court; 1,300 on the steps, of which each road's result is about 450)
**Purpose.** The clock arrives, carried by the one person on Jordan Avenue who does not know what it is. Whatever Wes does, Friday comes; the choice is what he makes of Reid Halloran on the way.
**Beats.**
1. **5:15, the court.** Rebounding for Isaiah, who is in a sweatsuit under orders and shooting anyway, flat-footed, "resting it." From the weight room's speakers, through a wall: a song with a title that means splitting the difference. Isaiah: "Maryland by twelve. I had a good seat. You know what I learned? Number twenty-one talks to himself in Spanish at the line. I'm going to start talking to myself." "In what?" "Scripture. Shorter." Fifty free throws. He makes forty-four and counts the six.
2. **6:35, the steps.** Gray light, breath showing. Isaiah has gone ahead to the dining hall. **Reid Halloran** comes up the walk at an easy jog in a Zeta quarter-zip and gloves, pink in the face, and slows when he sees who it is, and comes straight over, cheerful and a little embarrassed. "Kincaid. Up with the walk-ons. I respect it. I'm only out here because there's a cummerbund tomorrow and it's from sophomore year."
3. He stretches a calf on the bottom step. He is easy company; he always is. "Hey. So. G asked me to tell you something, and I'm telling you up front I don't know what it means." He does the voice, a little, the senator's son's vowels. **"'It's still good through Friday.' That's it. That's the whole message."** He straightens up, grinning, hands spread. **"Is it a bet?"**
4. The page gives Wes one paragraph. Tell one: the jaw, set, and he feels it set and lets it go himself. `wes.temper` 3, then 2 by the end of the paragraph. He knows exactly what is still good: an unsigned form; a quiet national; June. He said no to it in a room with a fire. This is the same room, held open ten days, and sent by courier. And the courier is a boy with a cummerbund who called him "pal" from a sidewalk. **Choice `e1c9_secondno`.**
5. On every road Reid leaves the same way he came, jogging, turning once to run backward: "Buses are at five-thirty tomorrow if you guys want to boo. It's traditional!" He does not know. That has to be true at the last word of the scene.

**Choice `e1c9_secondno` (major ★ FORK 2).** Prompt: *He has no idea what he just handed you. Friday is tomorrow.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "Tell him it was no in November and it's no in December." | **SENT** | `reid.radar` +1 (6); `wes.want` +1 (5); flag `secondNo:'sent'` | Reid's grin holds a second too long and then adjusts. "…Okay. That sounded like more than a bet." "It's not a bet." "No in November, no in December." He says it back carefully, like a phone number. "I'll tell him. I'm going to be honest, man, I feel like I just carried something through customs." He laughs. Wes does not, and Reid notes that he does not. **Wes has put his answer in Reid Halloran's mouth and made him part of it.** The prose says so once, in Wes's own terms: he has used the mailman |
| "Don't carry things for him, Reid. I mean that as a favor." | **MAILMAN** | flag `secondNo:'mailman'`, `reidDeclined1` | Reid laughs. Then he doesn't. "You guys are so weird about each other." He looks back toward Jordan, then at Wes. "He's my president. He asked me to say a sentence." "I know. I'm asking you not to say the next one." A beat in which Reid could ask what the next one would be, and he is too well brought up, and too comfortable, to ask. "Yeah. Okay. No, that's fair. I'm not his pager." **It is the first of two times he declines the real version without knowing that is what he is doing.** Nothing goes back across the street |
| Shrug. "Thanks for telling me." Let Friday come. | **SILENT** | `wes.want` −1 (3); flag `secondNo:'silent'` | "That's it? No message back? He's going to ask me what your face did." "What did my face do?" Reid considers him with real interest. "Nothing. Honestly. It never does. Care says that's the—" He stops, not because he has caught himself but because he has lost the end of the sentence. "Anyway. Delivered." He jogs. Wes stands on the steps and does not know what Care says |
`log` (by road): "Thursday. A mailman. No in December." / "Thursday. A mailman. You told him to quit the route." / "Thursday. A mailman. You let Friday come."
**Needle-drops.** The Black Eyed Peas, "Meet Me Halfway" (Sept 2009), through the weight-room wall at 5:15 only.
**Audit hooks.** **Reid never learns a term.** He does not say "form," "national," "note," "June," "Carmel" or "juvenile," and neither does Wes. He says "Care" at most once (SILENT only, an unfinished sentence; **the page never finishes it and neither does any later scene in E1**). Reid does not mention the text he was sent on Nov 27, or "the real version"; he never answered it. No threat from Wes on any road; "as a favor" is meant. **Strickland is "G" and is not present.** Wes does not text the desk about this. He tells Dani that night, in one line, on every road (shown in `shore`). `reid.radar` never exceeds 6. Stage 2 holds.

---

#### `cut_dean` — "Preliminary" (cutaway) · **TIER-1** (Dani)
**Location:** Franklin Hall, an associate dean's office; the hallway fountain · **Time:** Thu Dec 3 · 10:00 AM · **POV:** dani · **Target:** 1,200
**Purpose.** Dani at the top of her game in a room that could cost her a job. The process the spring will run on is opened, slowly and plausibly. And one sentence about a binder that the player will remember on Dec 15.
**Beats.**
1. Franklin Hall, a wood-panelled office with a radiator that knocks. Dani in the ironed blouse, the gold hoops, no fleece; Mrs. Okafor beside her with a folder on her knee and her coat still on, which is a statement. Across the desk **†Associate Dean Nakamura,** sixties, careful, a man who has learned to say everything in the passive voice.
2. He has her page and a half and Okafor's memo. He asks her to say what she found. She says it in the order it happened, as she would for a jury: the weekly audit; the ring binder; a stub where page 41 should be; three paper reinforcement collars loose in the rings; the hour she reported it. "I didn't see nobody take it. I'm not gonna tell you who took it. I'm telling you a record's got a hole in it and I can tell you the size of the hole."
3. He asks what the page would have shown. "Who signed who in. That's what every page shows. That's what it's for." He asks whether she can speak to who signed whom on the night of October eighth. **"Not that's mine to give you, sir."** Okafor does not look at her. The radiator knocks.
4. He asks, because he has to, whether she has a personal relationship with any member of a fraternity. She has been waiting for it. "My boyfriend's a pledge at Lambda Nu. He lives on four. He's not in my binder." "Because—" **"Residents don't sign. Guests sign. That's the whole design. If you live there you're not a guest."** She says it like a rule of evidence. He writes it down.
5. The finding, in his voice: the office is opening **"a preliminary inquiry into a discrepancy in a residence-hall record."** Any organization named in the course of it will receive notice **after the term begins.** Nothing will happen before finals. She is not the subject of it. Her employment is not in question; he would like that noted. Okafor: "I would like it noted in writing."
6. Dani, standing: "Can I ask one?" "Of course." "The boy. The one it happened to. What happens for him?" "Mr. Renner has not filed anything with this office." "I didn't ask did he file." A pause in which a careful man is reminded what the building is for. "…I don't know yet, Ms. Castellano." "Okay. That's an answer. Thank you."
7. The hallway. Okafor, buttoning the coat she never took off: **"That was a good length."** At the fountain Dani runs cold water over her wrists and looks at the back of her left hand, which is clean. She dries it on the ironed blouse. In her coat pocket, folded in four, a letter from the Office of Student Financial Assistance that she has carried for a month; her hand goes to it, finds it there, and comes out again with a peppermint. She buys herself a pop from the machine and drinks it standing up, and chews the ice.
**Needle-drops.** None.
**Audit hooks.** **Process only, slow and vague: no hearing, no finding, no statute, no deadline with a date.** Zeta is not named aloud by the dean; "any organization." Dani does not name Tanner, Reid, Cole or Hollis's signature. The envelope with the collars is "three collars" in her account and its location is not given. **The letter is not opened and narration does not say what it means for January.** Nothing in her interior looks ahead at Wes. "Residents don't sign. Guests sign" is said once and not underlined. †Nakamura is new (check cast bible Part 12 before a first name is given; none is needed).

---

#### `tack_thu` — "The Route"
**Location:** Lambda Nu, the kitchen, pledge dinner duty · **Time:** Thu Dec 3 · 5:40 PM · **POV:** wes · **Target:** 400
**Purpose.** The road stinger for `secondNo`, in Tack's mouth, with a dish towel. Short.
**Beats.**
1. Thirty plates, a pot of Drew's chili, Teo at the sink in an apron that says KISS THE TREASURER. Herman B under the table on principle. Wes tells Tack what came across the steps this morning and what he did with it. Tack dries one pot for the length of the telling.
2. **By `secondNo`:**
   - **SENT:** "You put it in the boyfriend's mouth." "Yes." "He know what he's carrying?" "No." Tack hangs the towel. "Then you done to him what the other one done to him. Only yours was true." He does not say whether that makes it better. "He'll carry it. Golden retrievers do."
   - **MAILMAN:** "You told the mailman to quit the route." "Yes." "That's decent. Don't mistake it for an answer. Letter's still coming, Catcher; you just sent the boy home." A beat. "I'd have done the same. Then I'd have laid awake."
   - **SILENT:** the bible's line, whole: **"Man gives you a deadline, you answer it or you tell him it ain't one. You don't just stand there."** He hands Wes the towel. "You stood there in a trophy room and said no. I know you can do it. So what was this morning?" Wes does not have it, and says so.
3. Every road: Brick, passing with a stack of bowls, the LG silent in his back pocket: "Nothing all week. I don't like nothing." Teo, from the sink, entirely on his own account: "Whatever it is, eat first."
**Needle-drops.** Dwight Yoakam, "Guitars, Cadillacs" (1986), from the kitchen radio.
**Audit hooks.** Colin is not in the kitchen. Nobody says what Friday is the deadline *for*. Tack does not learn anything about Caroline here.

---

#### `shore` — "The Situation"
**Location:** Briscoe 4N, the lounge · **Time:** Thu Dec 3 · 9:55 PM to 11:10 PM · **POV:** wes (ensemble) · **Target:** 1,300
**Purpose.** The floor, whole, for the first time this season, in front of a television that is about to change the way a decade talks. Found family, loud. Wes tells Dani about the steps in one line. Tanner stands in a doorway.
**Beats.**
1. Ten o'clock, a channel the lounge has never agreed on before. The couch: **Juice** (glasses off, transfixed from the first shot of a duck-shaped telephone: "This is it. This is the American college movie. They moved it to a beach and removed the college"), **Teo** (arms folded, appalled, a crucifix and a Derrick Rose jersey: "Somebody's mother is watching this"), **Naveen** (MacBook open, typing: "I'm not blogging it. I'm aggregating my reactions"), **Isaiah** (on the floor with an ice pack on nothing, resting his heart), **Lincoln** (with the AMERICAN ROOMMATE QUESTIONS notebook open to a clean page). Sully's spot on the arm of the couch: on `waited`, Sully is in it, pale, under the Bears blanket, with the pamphlet folded into a fan; on `house`, the spot is empty and Teo has put the blanket there to hold it.
2. **Lincoln, taking notes:** "What is the situation?" "That's his name." "It is not a name. It is a condition. **Why is he called this?**" Nobody can explain it. **Choice `e1m4_shore`.**
3. **Dani,** off shift at ten, comes down the north stairs with a cup of ice and sits on the floor between Wes's knees without asking the room. She watches four minutes in silence, which the floor has never seen her do. Then: "That ain't Italians. That's Staten Island with a tan. My nonna would hose them off the porch." A beat. "…Turn it up."
4. The golfer: Naveen reads the afternoon's statement off his screen in a newscaster voice until he gets to *transgressions,* and Lincoln writes the word down and asks how many it takes. **Phone block (the floor's Facebook group, "4N: A HOLDING COMPANY"), Mon to Thu:** Juice: *probability it was just a hydrant: 4%*; Sully (Mon): *you dont hit a tree at 2am going out for MILK*; Teo: *Leave the man alone he's got kids*; Lincoln: *In China this would be handled by one phone call and a new golfer*; Naveen: *statement's up. he says "transgressions." plural.*; Isaiah: *Praying for his wife. And his short game.*
5. **The line.** During a commercial, low, to the top of her head, because he tells her: "Halloran found me at the gym this morning. With a message from across the street. 'Still good through Friday.'" She goes still against his shin. "What'd you do." (By `secondNo`, one sentence: "Sent one back. No in November, no in December." / "Told him to stop carrying things." / "Nothing. I let it sit.") Her answer, by road: "Good. Say it twice, he's a slow reader." / "Huh. You were nice to the boyfriend." Nothing on her face that the prose reads. "That's like you." / "…Okay. Mine." A piece of ice. "Friday's tomorrow, Carmel." "I know." "Okay. Dean was fine. I was short. Okafor said 'good length' again, I think it's all she's got." She turns the volume up herself.
6. **Tanner Hollis** in the lounge doorway with a laundry basket, thumb around his ring, a Zeta pledge pin on a quarter-zip. He stands there for the length of a fight on the screen. Wes looks up. Tanner's mouth opens. Sully (`waited`), or Isaiah (`house`): "In or out, Evansville, you're letting the heat out." "…Night, y'all." He goes. The basket is empty.
7. Out on a laugh: the lounge, eleven strong now with the fifth floor leaking down, shouting a nickname at a television for the first time in the history of the world.

**Choice `e1m4_shore` (minor).** Prompt: *Lincoln's pen is waiting. The floor is looking at you, because you are the one who explains America to him.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "It's his abs. The abs are the situation." | Literal | `lincoln.bond` +0; flag `shore:'abs'` | Lincoln writes it down. "So it is a title. Like 'Ambassador.'" "Exactly like that." "LAUGH," Lincoln says, scoring himself |
| "Nobody knows. That's the situation." | Dry | flag `shore:'dry'` | Teo laughs against his will. Lincoln: "STRONG AUDIENCE. I will use this structure" |
| "Ask Dani. They're her people." | Hand it off | flag `shore:'dani'` | Dani, without turning: "They are not my people. My people have *jobs.* My people got *laid off* from jobs. Different thing." The lounge applauds |
**Needle-drops.** The show's own theme, untitled on the page. From Kristen's floor through the ceiling, faintly: Lady Gaga, "Bad Romance" (Oct 2009).
**Audit hooks.** Real show, real premiere (Thu Dec 3, 10 PM, two episodes back to back): describe what is on screen only in generalities (a house, a hot tub, a duck phone, a nickname); **no cast member's legal name; no invented scene.** The golfer: only the Dec 2 statement's existence and the word "transgressions"; no woman named; no speculation by narration. Dani's "Mine." is her okay; **nothing in the prose reads her face on the MAILMAN road** (he was kind to Caroline's boyfriend; the room knows why that might land and must not say). Tanner does not speak his piece (it is Thu Dec 10, E2). Juice sells nothing on the page. No one says "viral."

---
### ACT THREE — NINETEEN (Fri Dec 4 – Sun Dec 6)

#### `cut_zip` — "The Zipper" (cutaway)
**Location:** Read Hall, Caroline and Ruth Ann's room · **Time:** Fri Dec 4 · 5:05 PM · **POV:** ruthann · **Target:** 650
**Purpose.** The two roommates, one dress. Ruth Ann audits Wednesday aloud to the only person she audits aloud to. Caroline hears a sentence of his quoted by someone who has no idea what it costs to hear.
**Beats.**
1. Ruth Ann's side: the quilt, the list on the wall, the envelope box. Caroline's side: a garment bag unzipped on the bed like a thing that has been dissected; a dress the color of a wine nobody in Shipshewana drinks; the tin on the desk, shut; flats in a tote by the door already, for tomorrow.
2. Ruth Ann has ironed the collar of her own blouse twice this afternoon although she is going nowhere. She notices that she has. She does not know why and enters it as unexplained.
3. "Would you." Caroline, back turned, hair held up off her neck in one fist. Ruth Ann does the zipper as she does everything, without hurry, and the hook and eye at the top, which takes two tries because the eye is the size of a comma. "They make these for people with a second person." "They make them for people with a mother, Yoder. I am improvising."
4. Ruth Ann, to the back of the dress, because she has had it since Wednesday and it is still on the list: "A man was short with me at the clinic. Twice. Wesley Kincaid was next in the line." Caroline's fist tightens in her own hair by a degree a roommate would see and this one does. "He said—" and she quotes `clinicLine` **verbatim** (by flag: *"She told you twice. It's the same list both times."* / *"Sir. Friday morning. She said when. I'd write it down."* / *"The line's behind me. It's shorter than this conversation."*). "He did not raise his voice. He did not look at me. Then the man was polite." "And what did you say." "I said I had it." A half-second. "I did have it. I also said I noticed."
5. Caroline lets her hair down. In the mirror, her face is doing nothing. "That sounds like him." It is four words and she has said it as you say a thing about weather. Ruth Ann considers the four words and the mirror. **"You say that as if you had a list."** "I have a study group, Ruth Ann." "Yes. That is what I said."
6. Out the window, four floors down, at the curb in the last light: Reid Halloran in a tuxedo, hands in his pockets, looking up at the wrong window and waving at it. Caroline picks up the camel coat. She does not put it on over the dress; she carries it. "Don't wait up." "I am never up. I will hear you anyway." At the door Caroline stops, and says, to the door: "Thank you for the eye." It is the hook and eye. Ruth Ann knows that. She irons nothing else that night.
**Needle-drops.** Ruth Ann hums four bars of Taylor Swift, "Love Story" (2008), off the hall radio, and stops when she notices.
**Audit hooks.** **Ruth Ann does not know she likes him and narration does not tell the player; the collar is the only tell and it is "unexplained."** She has not connected the porch she saw on Nov 20 to anything she will say; she does not mention it. Caroline says nothing of Wells, a desk, a correction, a step. No mention of the amount. No mention of a staircase or a mother beyond "people with a mother" (which is a joke and stays one). Reid is a tuxedo at a curb. POV discipline: Ruth Ann's interior is inventory, not insight.

---

#### `porch_fri` — "Buses"
**Location:** Lambda Nu, the porch · **Time:** Fri Dec 4 · 5:35 PM to 5:55 PM · **POV:** wes · **Target:** 900
**Purpose.** Friday arrives and nothing happens, which is the scene. The whole street in black tie on one side and a porch with a dog on the other. The deadline passes in daylight without its owner in the frame.
**Beats.**
1. The porch in its winter arrangement: the Christmas lights that are up all year now technically in season; Herman B in a pledge-class scarf; Strand with a thermos; Dell holding up a scorecard (a paper plate, "7.5"); Colin in the tweed with a legal pad, "observing, as is traditional." Tack on the rail with seeds. Sully is not here on any road.
2. Across Jordan: two chartered buses idling at the Zeta walk, exhaust standing straight up in the cold. Forty men in tuxedos and forty dates being handed up steps in heels. From an open window on the second floor of the white house, a song about a city nobody over there is from. Dell scores a cummerbund. Strand: "The Boar's Head Ball. In Indianapolis. In a hotel. There is no boar." Colin: "There has never been a boar. There's a ham. I've seen the invoice."
3. **The lot.** Brick, coming up the steps with his hood up, says it to Tack and lets Wes hear: "Tahoe's been gone since four. He drove himself. Him and the treasurer." So the man whose Friday it is is not on the street. Wes looks at the columns anyway. The lamp in the second-floor corner window is off.
4. **Reid,** at the door of the first bus, a hand at the small of a back in a camel coat. The coat goes up the steps and does not turn. The page gives her one clause: the coat, carried all the way over and put on at the curb, and the back of her head. **By `secondNo`:**
   - **SENT:** Reid sees the porch, and does not do the big wave. He lifts two fingers off the bus rail, level, sober, the way a man acknowledges somebody he has done a piece of business with. He delivered it. Wes can tell by the two fingers.
   - **MAILMAN:** the big wave, both arms, and a shout across four lanes: "Kincaid! Not a pager!" He is delighted with himself. Dell gives it a nine.
   - **SILENT:** the ordinary wave, the one he gives everybody. "Boo us! It's tradition!" The porch boos. Wes does not; he is looking at the lot.
5. The buses pull out. The street is suddenly only a street. Colin crosses a day off a calendar he has brought out in his head: "Twenty-one." Tack, to Wes, low, by road: (SENT/MAILMAN) "Well. It's Friday." / (SILENT) "It's Friday, Catcher. You gonna stand there for this one too?" Wes: "What happens at midnight?" Tack spits a hull over the rail. **"Nothing you'll see."** Herman B barks once at the place the buses were.
6. His phone, in the pocket. Dani: ***desk til 11. theres a girl down here w a FERRET. come sign for it. for security.*** He goes.
**Needle-drops.** Jay-Z and Alicia Keys, "Empire State of Mind" (Oct 2009), from the Zeta window.
**Audit hooks.** **Strickland is not seen; Wes's two in-the-flesh sightings this season are E2 and E8.** Caroline is a coat and the back of a head; **she does not look at the porch and the prose does not say whether that is on purpose** (Saturday's look-away is the one that is said to be). No brother says what the Friday deadline was for. "Nothing you'll see" is as close as the porch comes to the tag. No Hollis. No weather beyond cold and breath.

---

#### `cut_formal` — "Boar's Head" (cutaway) · **TIER-1** (Caroline POV; the Caroline/Reid scene)
**Location:** a hotel ballroom in downtown Indianapolis; a lobby; an elevator; a room · **Time:** Fri Dec 4 · 11:20 PM to Sat Dec 5 · 1:40 AM · **POV:** caroline · **Heat (C/R):** 3, short · **Target:** 800
**Purpose.** The night she is supposed to enjoy and nearly does. How the second no reached the man it was for, seen by the only person in the ballroom who reads rooms for a living. An exit she clocks and files. Then the life she has, lived competently, with an alarm set.
**Beats.**
1. The ballroom: a band doing Motown in cummerbunds of their own, a ham on a silver board, a plaster boar's head on the bar that someone's grandfather bought. She has danced five and is good at it and Reid is better; that is not nothing and the prose does not pretend it is. Her feet. Tomorrow at 8:30. She has had one glass and is carrying the second for cover.
2. **At the bar, by `secondNo`:**
   - **SENT:** Reid, loosened, cheerful, to Graham across a tray of champagne: "Oh, hey. Your thing. Kincaid said to tell you—" and he gets it right, like a phone number: "'It was no in November and it's no in December.'" He laughs. "I don't know what the bet is but I think you lost it." **She watches Graham.** He does not look at the message. **He looks at the messenger,** for one second longer than he has ever looked at Reid Halloran, with real attention, the kind he gives a balance sheet. Then the smile: "Then I owe him a drink." She has been engaged to this fraternity's manners her whole life and she knows what that second was. She does not know what it was *about.*
   - **MAILMAN:** Reid tells it as a story against himself: "So I'm stretching, and I give him your line, and he goes, *'Don't carry things for him, Reid, I mean that as a favor.'* Like a guidance counselor. I said I'm not your pager." Graham laughs, exactly the right amount. "No. You're not." He pats Reid's shoulder twice. **She says nothing.** She has heard a boy she is not permitted to know be decent to the boy she is with, in the boy's own delighted retelling, and there is nowhere in a ballroom to put that. She puts it nowhere. She finishes the second glass, which she had not meant to.
   - **SILENT:** Reid: "Told him. He said thanks. That was it. The man is a wall." Graham nods, and his eyes go, once, to the clock over the ballroom doors. It is 11:38. She sees him read it the way you read a meter.
3. **Every road: 11:45.** Graham touches his treasurer's elbow, says a word, and walks out of his own formal through the ballroom doors toward the lobby, alone, unhurried, a hand going to his inside pocket as he goes. He is gone a quarter of an hour. **She clocks the time because she clocks everything** and enters it under *unexplained,* and a girl in a wine-colored dress beside her says something about the ham, and she answers it.
4. **The lobby, 12:50.** Coats. Through a glass door beside the concierge desk, a small room with two computers and a chair pushed back and not pushed in. Graham is at the valet stand with a mint. He holds the elevator for them. In the elevator he does not stand too close; he takes her in as one checks a column, top to bottom, once, and says, pleasantly, to Reid: **"She's got a long day tomorrow. Get her to bed, Halloran."** Reid laughs. The doors open on nine. She gets out first. (The #2 echo: an elevator, a look, a sentence addressed to the man beside her. **Nothing more happens and nothing more is said about it.**)
5. **The room. (≤300 words, in scene, hers.)** Reid with his tie undone and his shoes off, happy, a little drunk, kind; he asks about the zipper as a man asks about a door he has been through before and he is careful with the hook and eye, which takes him one try. She wants a warm person tonight and he is one; she kisses him first and means that much of it. It is easy and it is brief and he is generous in it, as he is in everything; she is present for most of it and for part of it she is counting houses, ten, then nine, and comes back, and he does not know she was gone. Plain language; heat 3; no cruelty in the prose toward him and none toward her. After, he is asleep in four minutes with one arm across her as you leave an arm across a seat. She lifts the arm. She sets the hotel alarm and the telephone alarm, both, for 5:50. She lies on her side of a large bed and does the nineteen houses in order in the dark, like a rosary in a language she was raised in and does not believe.
6. Last line is hers and it is practical: the flats are in the tote; the tote is by the door.
**Needle-drops.** The band: "Ain't Too Proud to Beg" (1966), then, at 11:45, "My Girl" (1964), which Graham walks out on.
**Audit hooks.** **C/R ≤300 words; nothing against her will; she initiates; no "duty" phrasing, no gritted teeth, no contempt.** Reid is unknowing and good. **Caroline does not know what "it" is on any road** and does not guess aloud; she does not think of a trophy room (she has never been told of one). She does not text the desk. **The business center is a room with a chair pushed back; she does not see a screen, a sent message, or what was in his pocket.** No Strickland touch. No "Library." No drink beyond two glasses. Hollis, if seen, is a first-year in a rented tux carrying coats, one clause. The 11:45 exit must agree to the minute with `cut_send` (11:52 on the lobby clock when he sits down).

---

#### `cut_lines` — "Lines" (cutaway) · **TIER-1** (Caroline POV; her side of the Saturday)
**Location:** the Kappa Rho lawn, North Jordan and Third; the sidewalks between houses · **Time:** Sat Dec 5 · 8:30 AM to about 1:10 PM (groups go out by number; waiting between houses) · **POV:** caroline · **Target:** 1,400
**Purpose.** The 19 Party from the inside of a black coat. The rule, said out loud by a girl with a clipboard, a month before it applies in earnest and already applying. Three roommates-of-the-hall and one who is perfect. A look not given.
**Beats.**
1. 8:30, on four hours of sleep. A lawn of fifteen hundred women in dark coats sorted into groups by letter, breath going up; she is in **Group 14.** Their recruitment counselor, a junior who has given up her own letters until January and wears a plain navy fleece to prove it: **†Meg,** clipboard, lanyard, a voice that has run a swim team. She reads the rules off a laminated card. No phones in houses. No gifts. No promises asked or given. And, looking up, because she says this one from memory: **"And no frat houses *this weekend,* ladies. Not the porch, not the lawn, not 'my cousin lives there.' Formals don't count. Boyfriends don't count. It's not January yet, but this weekend it is. Clear?"** Forty voices: clear. Caroline hears her own among them, on pitch.
2. **Group 14:** **Bernadette Okonkwo-Hale,** Louisville, cello calluses, a black dress she altered herself last night with a hem that has already let go at the back; she is holding it shut with a safety pin and narrating: "If I sit, I die. I've decided to stand in all nineteen." **Kasia Wolanski,** Hammond, a dark wool coat that is good and a dress under it that she has ironed into submission, the place in her left nostril where a ring was until 7:40 this morning; she touches it once and puts her hand in her pocket. "Yeah, no. It's fine. It's a hole. It'll be there." And **Whitney Aldridge-Thorne,** Winnetka, immaculate, in a coat that cost what the other two cost together, who has known since she was eleven which houses to smile in and is doing the arithmetic on everyone in the group with her eyes. She calls her "Caro." She has a name tag already straight.
3. The mechanism, in montage with one line each (do not name real chapters; **only Kappa Rho is named, and it is ours**): a front walk; a door opening on a wall of sound, sixty women singing in a foyer; a hand on her elbow, a name, a sofa; *what are you studying; where are you from; Lake Forest, oh my gosh do you know—*; twenty-five minutes on a watch she is not wearing; a bell; a sidewalk. Then the next. She is extremely good at this. The prose should let her be good at it and let it cost her nothing visible. By the third house she has told three different women the same true sentence about journalism and has stopped hearing it.
4. Between the fourth and fifth, on the walk, Bernie's pin goes. Caroline has a second in her coat pocket; she has had it since Thursday; she does the hem at a crouch on a public sidewalk in forty seconds with her gloves in her teeth, **the first time anyone in Group 14 has seen her do anything fast.** Whitney, watching: "You sew." "My mother's dressmaker sews. I watch." Kasia: "That was the nicest thing I've seen all day and it was a safety pin."
5. **North Jordan, the long block.** The group goes up it in a column, and across the street is a brick house with Christmas lights and a dog on the porch, and people on the porch. She knows who is on the porch without counting them: she knows the height. **She looks at the sidewalk on purpose,** the whole length of the house, eleven squares of it; she counts them. Meg is two girls ahead with a clipboard. Whitney is one girl behind. A camel coat in a black column is the only thing on the block that is not black, and she chose it this morning knowing that, and she does not examine having chosen it.
6. Whitney, behind her, lightly, at the eleventh square: "You're not even *curious.* Everyone looks at that house. It's like a zoo with a porch." "I've seen a porch, Whit." "Mm." Whitney says nothing else for the length of one house. Then, as lightly: "It's the fifth today." "It is the fifth of December, yes." "I only mean it's a funny day to have it on." Caroline does not ask what is funny about it. **Whitney is making a note and Caroline can hear the pencil.**
7. Fifth house. A door, a wall of sound. Somewhere in it a song everybody in the foyer knows the hand motions to. She goes in smiling. It is a very good smile; it was fitted.
**Needle-drops.** Miley Cyrus, "Party in the U.S.A." (Aug 2009), from a chapter-house foyer, sung by sixty people.
**Audit hooks.** **Verified frame (§9): Sat-Sun Dec 5-6, 2009; more than 1,500 women; nineteen chapters; every woman visits every house; first of four rounds; recruitment counselors.** Minutes per house, group numbers and the split (ten Saturday, nine Sunday) are ours and stay in her mouth or Meg's. No real chapter named, no real house described identifiably. **The rule is Meg's, casual, and nobody remarks that it will matter.** Caroline's interior: **no thought of him by name;** "she knows the height" is the whole of it. No thought of Reid's room beyond "four hours of sleep." Whitney speaks no word to Wes, here or anywhere. Kappa Rho itself is Sunday for Group 14 (`cut_whitney`), so the Tudor is not entered here. †Meg is new.

---

#### `porch_sat` — "Weather" · **TIER-1** (Wes and Caroline, 2 of 2: a look across a street; Dani)
**Location:** Lambda Nu, the porch · **Time:** Sat Dec 5 · 12:20 PM to 2:15 PM · **POV:** wes · **Target:** 1,900
**Purpose.** The episode's image and its title: nineteen houses, and a boy on a porch who is in none of them. Dani beside him with a cup of ice, on a porch where another girl once sat for twenty minutes. He is given the chance to say that he is looking, and at what. It is the innocent version of a choice he will be given again when it is not.
**Beats.**
1. Pledge porch duty: Wes, Gabe Ostrowski, Lincoln (who is not a pledge and has come for the anthropology, with the D90). Herman B. Tack inside the screen door with a geology text. The street: **black coats in columns,** forty at a time, a clipboard at the head of each, going up one side of North Jordan and down the other, turning in at walks, vanishing into foyers that roar and coming out twenty-five minutes later with the same faces. Gabe: "It's a draft." Lincoln: "It is a provincial examination. I was told this by an authority." He photographs it. "Fifteen hundred people in the same coat. In my country we would need a permit."
2. The Zeta house across the way is shut and curtained, sleeping off Indianapolis. The Tahoe is back in the lot. Nobody is on that porch. (He looks. That is all the page gives the white house today.)
3. **12:40. Dani** comes up the walk from the bus stop in the Bears fleece under her brother's Carhartt, a Big Gulp of ice, her hand already out for his gloves. "I'm on at four. I come to see the rich girls get graded." She takes the top step, which is the one beside his, without knowing anything about the step. She sits where she sits. The prose notes the step once, in his head, as a fact about wood, and moves on; **she is not sitting in anybody's place and he does not think she is.**
4. She watches the columns for a while with a professional's interest. "They all got the same shoes." "They change into flats between houses. In a tote." It is out before he has thought about where he knows it from. She looks at him sideways. "Who told you that?" "Study group." "Huh. She's doing this?" "This weekend." "Good for her. She'll be good at it. She's got the face." No edge. She eats ice.
5. **1:05. Group 14.** A column of forty, and in it, the eleventh or twelfth back, **one camel coat** among the black. He would have known the walk without the coat. She goes the length of the house with her eyes on the sidewalk. Not once up. It is so exact that it can only be on purpose, and he understands that it is on purpose, and that it is a rule and not a verdict, and the understanding does nothing to how it feels, which the page gives one plain sentence and no more. Behind her a girl with a perfect name tag is looking straight at the porch, at him, at Dani, at the step, with the frank attention of someone reading a seating chart. (He does not know her name on the page beyond "the one from the photographs." She says nothing to him. She never will.)
6. Lincoln lowers the camera. "That is Ms. Whitlock." "Yes." "She did not wave. On Tuesdays she says 'Kincaid.'" "It's not Tuesday." "I see. It is weather." Lincoln writes it down. "On Saturdays she is weather."
7. **Dani has followed his eyes.** Not suspiciously: she follows everything. She has seen the one coat that is not black. She does not ask. She shakes the ice in the cup. **Choice `e1c10_porch`.**
8. Every road ends in the same place: she watches the column turn in at a walk three houses up and disappear into a roar. **"That's a lot of pearls."** Then she pulls his gloves off his hands, one and then the other, and puts them on; they come to her forearms. "These are mine now. Tenure." She bumps his shoulder with her head. Tack, through the screen, without looking up: "Castellano. There's chili." "Is it the treasurer's chili?" "It's Drew's." "I'll eat Drew's."
9. **2:10.** The lunch hour: the columns have been gone forty minutes and come back, re-sorted, from the Third Street end this time, so the second pass goes down the far sidewalk. The camel coat again, smaller, across four lanes, with a tote on its shoulder now. Still not looking. He is alone on the step; Dani is inside getting loud with Drew about cumin. He watches the coat go the whole block. Then he stops, on his own, and picks up the dog's bowl and takes it in to fill it. The last line of the scene is water running.

**Choice `e1c10_porch` (major).** Prompt: *She saw you looking. She has not asked. There is nothing to confess; there is only whether you say what is true out loud.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "That's Whitlock. Camel coat. They're not allowed to look at us this weekend. I was checking whether she'd follow the rule." | Tell her | `dani.trust` +1 (cap 15); flag `porchSat:'told'` | "Did she?" "To the square." "Course she did." Dani watches the coat a second longer than he did. "That's a hard way to walk. I'd have looked. I'd have *waved.* I'd have got kicked out by the second house." She is easy. He told her before she had to wonder. The prose says so once: it cost nothing, and it was the right size |
| Say nothing. Watch the column go. | Keep it | `dani.trust` −1; flag `porchSat:'quiet'` | She waits the length of four girls passing. Nothing comes. "Okay," she says, to the street, his word, and drinks melted ice. It is a small thing. She has had bigger ones off him and filed them. She files this. The prose does not tell the player it mattered; the number does |
| "Come here." Arm round her; pull her in against the cold. | Hold her | flag `porchSat:'held'` | She comes, glad of the heat, the Carhartt under his arm like a sack of feed. "You're a furnace." It is true and warm and it is also instead of a sentence, and for half a second, with her cheek on his coat, she is looking at the camel one. Then she isn't. `dani.trust` unchanged |
`log`: "Saturday. A porch. One coat that wasn't black."
**Needle-drops.** None. From up the block, forty times, a door opening on sixty voices and closing.
**Audit hooks.** **No contact between Wes and Caroline of any kind: no look returned, no nod, no text that day** (the desk is silent all weekend; do not add a correction). **Nothing charged: his one sentence is about how a rule feels from across a street.** No narration compares the two girls, on the step or anywhere. Dani is not threatened, not diminished, not "sensing" anything the prose names. Whitney is unnamed in his POV ("the one from the photographs") and silent. The Tahoe is a car in a lot. No snow. `dani.trust` cannot exceed 15. The step is mentioned once.

---

#### `cut_whitney` — "Twelve-Five" (cutaway) · **TIER-1** · **[SEALED]**
**Location:** Kappa Rho, the Tudor on Third: the foyer, the stairs, the landing · **Time:** Sun Dec 6 · 2:15 PM · **POV:** whitney · **Target:** 650
**Purpose.** The one recurrence of plant #11 this episode, and a third entry on a pad. Whitney is not a villain: she is a girl who was taught to keep accounts and has found one that does not balance.
**Beats.**
1. Group 14's seventeenth house, and the only one that matters to four generations of two families. Whitney has been in this foyer since she was nine in a smocked dress. She knows which stair creaks. The singing is very good. She smiles with the correct number of teeth.
2. **Audra Kessling,** president, cream cable-knit, a handshake like a signature, works the line. She takes Caroline's hand in both of hers: "Caroline. We've heard so much from Mrs. Carrow." She takes Whitney's: "And Whitney. Of course." Then her eyes arrive at Kasia Wolanski, at the good coat and the ironed dress and the small mark in the nostril, **and pass through her to Bernadette** as light goes through a window. "Bernadette! The cellist." Kasia's hand is still slightly out. She puts it in her pocket. "Yeah, no," she says, to nobody, pleasantly.
3. Whitney saw it. She notes that Caroline saw it too, and that Caroline's face did what it does, which is nothing, and that Caroline's hand then moved eight inches and took Kasia's elbow, briefly, the way you steady somebody on ice. Whitney would not have done that. She files that she would not have.
4. The tour. The stairs. The landing, where the composites hang in their years: oval faces under glass, row on row. Whitney's mother is in **1984**, in big hair, and so is Caroline's, two rows apart; Whitney has been shown that frame since she was nine and finds it without looking. She expects Caroline to do what a legacy does on these stairs, which is to find her mother. Caroline does not. **For the length of one step her eyes go to a different frame:** lower on the wall, newer, in color, the kind with a photographer's logo in the corner. One step. Then they come away and she is asking the tour guide about the banister. **It is not the 1984 one.** Whitney looks where she looked. She does not yet know what she is looking for, and so she sees sixty faces and a brass plate she is carried past before she has read it. Nerves, probably. She files that it was not 1984.
5. The upstairs bathroom, a door with a hook. Out of the clutch: a pad from a hotel in Indianapolis, three inches square, taken from a nightstand on Friday. In her handwriting, already, copied from the back of her planner: ***10/5*** and under it ***11/5.*** Two fifths of two months on which Caroline Whitlock could not be found for an hour and came back with her hair perfect. She writes the third, neatly, under the others: ***12/5.*** And beside it, because yesterday she had a watch on and a head count to compare it to: ***55 min. Between five and six. Back immaculate.*** She looks at the three dates in a column. A hair appointment does not fall on a Saturday of recruitment. She does not write that down. She learned from her own mother, about her own father, that you write the dates and let them do the talking.
6. She caps the pen. In the mirror she fixes nothing, because nothing is out of place. Downstairs they have started the song again. She goes down to it. **She says no word to anyone about any of it, and will not for five weeks.**
**Needle-drops.** None. A chapter song, unnamed, through a floor.
**Audit hooks.** **[SEALED] Plant #11, third recurrence: the pad, *12/5* under *10/5* and *11/5*, seen only from Whitney's point of view; surface reading "she fixed her hair." Plant #3, one recurrence: her eyes go to one frame; it is not 1984.** The landing beat is **not** a new plant and must not be written as one: Whitney sees faces and files "not 1984"; **she does not read a plate, a name, find a face she knows, or think the word "sister."** The year of the frame is not printed and no row of it is described. No mention of 773, a Bird, a staircase story, Lake Forest gossip, or Mrs. Whitlock. **The page never says where Caroline went, here or in any scene of E1,** and no scene in her POV covers the fifty-five minutes (`cut_lines` ends at about 1:10, at the fifth walk; `cut_flats` gives only her spoken answer). Audra's look is #3's social half and is not the plant itself. Whitney speaks to no Lambda Nu and names none. `whitney.interest` +1 (to 6) is set here; flag `pad125`.

---

#### `cut_flats` — "Flats" (cutaway)
**Location:** Read Hall, the fourth-floor hall, then the room · **Time:** Sun Dec 6 · 6:30 PM · **POV:** caroline · **Target:** 800
**Purpose.** Nineteen done. Three girls on a hall floor with their feet in a basin, and a fourth with her own. The friendship the season will need, started over blisters. Kasia, funny, hours after being looked through.
**Beats.**
1. The hall carpet outside 412. Bernie flat on her back with her legs up the wall: "I stood in nineteen houses. I am a statue now. Put me in a park." Kasia against the opposite wall, shoes off, the ring back in, turning it. Caroline on the floor, which nobody on the hall has seen her do, in the dress and stocking feet with the camel coat folded under her as a cushion; that is a thing she would not have done to it in October.
2. **Ruth Ann** comes out of the room with the enamel basin from under her bed, warm water, and a box of Epsom salts she bought Friday when she understood what the weekend was. She sets it down between them like a casserole. "Fifteen minutes. Then the other foot." She has a towel over her arm. She has costed the salts; nobody is told.
3. The debrief, fast, overlapping: the house with the harp; the house where a girl asked Bernie if cello was "like a big violin" ("I said it's like a violin that eats"); the one that smelled of soup; twenty-five minutes, nineteen times, "what are you studying." Kasia: "Nursing. I said nursing nineteen times. One girl goes, 'Oh, so you *want* to work.'" A beat. "Yeah, no. I do. Sorry."
4. Nobody says "Kappa Rho" for a while. Then Bernie does, to the ceiling: "The Tudor was beautiful." "It is," Caroline says. Kasia turns the ring. "She looked at me like I was the coat check." Nobody rushes in. Ruth Ann, wringing the towel: "She looked past you. I was not there, but I know the look. People do it to the plain dress at the bank." Caroline, after a moment, in the building voice, and then not in it: "It was rude. She is not a rude person, which makes it worse. It means it was a decision." Kasia looks at her. "You grabbed my arm." "You were on ice." "I was on a rug." "Then I misread the surface." It is the nearest thing to a joke Caroline has made to her, and Kasia laughs, properly, the first time all day.
5. Bernie: "Where'd you go at lunch yesterday? Meg did a head count. Whitney told her you were fixing your hair." "Then I was fixing my hair." "For fifty-five minutes?" "It is a great deal of hair, Bernadette." Bernie laughs and lets it go, because Caroline came back looking like a girl who had fixed her hair. **The page gives the answer she gives and nothing under it.** Ruth Ann, wringing the towel, does not look up; she was not there, and she does not enter things she did not see.
6. Ruth Ann changes the water. Caroline's feet: a blister on each heel, exact, symmetrical. Ruth Ann, kneeling with the towel, not looking up: "You had the flats." "I had the flats in the tote, Yoder. I never once put them on. One is not permitted to be seen changing." "That is a foolish rule." "It is *my* foolish rule. Nobody else was keeping it." A silence in which that is heard. Ruth Ann dries the left foot and sets it on the towel like a thing being put away.
7. Lights. Bernie is carried off by Kasia. In the room, Caroline at the desk, the tin, the phone. She opens CORRECTIONS DESK. She looks at Tuesday's *Received.* She types nothing. She closes it. **The desk is closed; she said so.** She sets an alarm for Wells on Tuesday out of habit, although it is two days off and she has never needed one.
**Needle-drops.** From Bernie's laptop down the hall: Kesha, "Tik Tok" (Aug 2009). Bernie: "This song is about my feet."
**Audit hooks.** **No text to the desk; none received.** Caroline does not think his name; the phone beat is an app opened and shut. Ruth Ann does not mention the clinic again (once was the allotment). Hannah is not here (different hall; she is single and elsewhere, and the scene does not gesture at her). No one says "bid," "January" beyond Meg's rule already spent, or "legacy" (Whitney's word, and she is not on this floor). Kasia's hurt is one line and a ring. **The fifty-five minutes are not accounted for by narration.** Caroline's interior does not go there, does not confirm the hair, and does not think of a post office, a stamp or a card.

---

#### `sunday_desk` — "SAT." · **TIER-1** (Dani; the episode's close on the main line)
**Location:** Briscoe Quad, the Center Desk · **Time:** Sun Dec 6 · 11:05 PM to 11:30 PM · **POV:** wes · **Target:** 1,200
**Purpose.** End where Monday began, with her on shift and a pen. The week's ledger read back between two people who are fine. The image the player is left holding is her handwriting on her own skin, pointing at the nineteenth. **Written as a Sunday, not as an ending.**
**Beats.**
1. The lobby television, sound low: the Colts' highlights, a quarterback's forehead, a crawl. **12-0. Twenty-one straight in the regular season; they have tied the record.** Teo and Sully's corner of the internet is on her monitor: the floor group, *SULLY: 12-0. somebody tell the bears what that feels like.* (`house`: the post is Teo's, and Sully's last one is Thursday.) Dani, to the television: "Good for them. I hope they're very happy. I hope they all get a rash."
2. She is in the fleece with the lanyard, the binder locked, a paper due for P155 open beside it ("Three minutes on a thing I'd change. I got eleven things. I got to cut eight"). The Carhartt on the chair back. His gloves on the desk, hers now, one on top of the other like hands.
3. The week, rallied, each line a thing that happened: "You got stabbed by a cartoon pig. I got a dean. Sullivan got a pamphlet" (`waited`) / "Sullivan got a ride in a Corolla with Kentucky" (`house`). "Your roommate sat on TV. Lincoln learned 'situation.' Fifteen hundred girls walked past your porch and one of 'em wore the wrong coat." (By `porchSat`: `told`: "And you told me which one. Look at you." / `quiet`: she leaves that one a beat and goes on / `held`: "And you got cold, apparently. In December. In that body.") "And Friday come and went." "It did." "And?" "Nothing I saw." She takes that in. "That's not the same as nothing." "No." "Okay."
4. Her phone buzzes on the blotter. She reads it and her whole face goes to war with itself. "My ma. She wants to know do you eat *smelt.* For the twenty-sixth." (`plans:'all'`: "Tell her yes." "I'm telling her you said 'put me down.' She's gonna say it for a year." / `plans:'paced'`: "Tell her I'm seeing how finals go." "I told her. She said finals ain't a food." A grin. "Offer's open, Carmel. It's a fish. It keeps.")
5. **The hand.** She uncaps the desk pen with her teeth. On the back of her left hand, under the knuckles, where a Wednesday's *BUY ICE* has nearly washed off, she prints it, careful, block capitals, the way she writes anything that is evidence: **SAT.** And under it, smaller: **19.** She holds the hand out across the desk for him to inspect, like a ring. "So I don't forget. Your ma's. Nine chairs." "Ten." "*Ten.*" She looks at the hand. She likes it there. **Choice `e1m5_sat`.**
6. "Go to bed. You got the tilt-table kid to drive Tuesday and Wells Tuesday night and me Wednesday. That's a full dance card." "Kincaid, W. Plus two." "Plus *one,*" she says, "on Wednesdays." She slides a pink slip across. He signs it. For security. He goes up the stairs. Behind him the lobby television says *twelve and oh* once more and she tells it to shut up.
7. Card: `FRIDAY`. → `cut_send`.

**Choice `e1m5_sat` (minor).** Prompt: *SAT. 19. On her hand, in ink, where everybody who signs for a package this week will read it.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Take the pen. Write it on your own hand. | Match | flag `satHand:'matched'` | He prints *SAT.* on the back of his left, below the watch. His capitals are an accountant's. "Look at that. He's notarized." She presses the back of her hand to the back of his, ink to ink, to check they agree |
| "It's two weeks out. It'll wash off." | Dry | flag `satHand:'dry'` | "Then I'll write it again. I got a pen. I got a whole *cup* of pens, Carmel, I work at a desk." She writes it again right then, over the first, darker |
| Kiss the hand. Above the ink, not on it. | Kiss | flag `satHand:'kissed'` | On shift, at the desk, which she has a rule about. She lets him, exactly once, looking at the lobby camera the whole time. "That's going in the incident log. *Resident was fresh.*" |
`log`: "Sunday. Twelve and oh. SAT. on the back of her hand."
**Needle-drops.** None. The television. A floor buffer.
**Audit hooks.** **No elegy. No "he would remember." No lingering shot that knows.** Nothing in her dialogue doubts the nineteenth. She does not mention the unopened letter, January, or money. He does not mention a correction, a tooth, or a camel coat unless she does (she does, once, as a joke about a coat). The `SAT.` is ink on a hand and the prose treats it as a reminder she is pleased with. Colts: 27-17 over Tennessee that afternoon; 12-0; twenty-one straight regular-season wins, tying the record (§9); **no player named.** `e1m5_sat` carries no stat.

---

### TAG

#### `cut_send` — "Business Center" (cutaway; the tag) · **[SEALED-adjacent]**
**Location:** a hotel in downtown Indianapolis, the lobby business center · **Time:** card: **FRIDAY, 11:52 PM** (Dec 4; shown out of order, after Sunday) · **POV:** close third, no interior (camera) · **Target:** 300
**Purpose.** What happened at midnight on the deadline, shown last. The Cold War begins with one finger and a key. The player sees the act and not a word of it.
**Beats.**
1. Card. A glass door beside a concierge desk. Inside: two beige computers, a printer with a paper tray ajar, a rolling chair. From the ballroom down the corridor, a band in the second verse of a song about sunshine on a cloudy day.
2. A man in a tuxedo sits. Sandy hair, parted. Across the bridge of his nose a strip of tape, three weeks old now and gone yellow at the edges; he has kept it on a week longer than a doctor would. He does not take off the jacket. From the inside pocket, a folded sheet of legal paper, one side written, which he opens flat beside the keyboard and does not look at again.
3. The lobby clock through the glass: 11:52. He types without hurry, with all his fingers, like a boy who was sent to a class for it. **Three sentences.** The camera is behind the monitor; it has his face in the screen's light and the tape and the clock, and **it does not read the screen.** He reads it over once. He changes one word. He looks at the clock: 11:58. He waits. He is in no hurry at all. At 11:59 his right hand moves and one key goes down.
4. He folds the legal sheet in four and puts it back. He takes a mint from the dish on the concierge desk on his way past, and says "Thank you" to a night clerk who has not done anything. He walks back toward the band. He does not push the chair in.
5. `set`: `emailSent` true; `strickland.grudge` 11. End card: **CREAM & CRIMSON** · *Next: "Dead Week."*
**Needle-drops.** The Temptations, "My Girl" (1964), a hotel band's version, through a wall.
**Audit hooks.** **Not one word of the message, its subject line, its recipient, its address, the word "Columbus," "nationals," "nine" or "Burkhart" appears: on screen, in narration, or implied by a readable reflection.** He is not named in the scene (the tape names him). No interior. No smile. The time must agree with `cut_formal` (out of the ballroom 11:45; gone a quarter of an hour). "Three sentences" is the only count given. The chair left out is the one Caroline sees through the glass at 12:50. The sealed bible's E8 owns the text; **do not draft it, even in a comment.**

---
## 5. CARRY-FORWARD TABLE FOR S2E02 ("Dead Week," Mon Dec 7 – Sun Dec 13)

### 5.1 Flags set in E1

| Flag | Values | Set in | Read next |
|---|---|---|---|
| `plans` | `'all'` / `'paced'` | dani_back | E3 dock (what she has to take back); `sunday_desk` (in-episode) |
| `album` | `'joke'` / `'truth'` / `'like'` | dani_back | Texture; Nora quotes it on Dec 19 (E4) |
| `june` | `'owned'` / `'terms'` / `'bare'` | chapter_thirteen | E2 Colin's room, Dec 7 ("Is there anything to know?") |
| `colinKnowsJune` | true (every road) | chapter_thirteen | E2, E8 |
| `colinKnowsList` | true on `terms` only | chapter_thirteen | E2 opens on "You said there were two other things" |
| `resolved` | `'neg'` / `'aff'` / `'whose'` | chapter_thirteen | ◆ Colin quotes it back, Dec 7 |
| `brickSteer` | true | chapter_thirteen | E2 ("Columbus. That's on me") |
| `speech` | `'asked'` / `'sat'` / `'left'` | west_point | E4 (the card); E6 (who he says Bobby's name to) |
| `unanswered` | `'why'` / `'sorry'` / `'first'` | wells_eight | E2 Wells #9 (her first line); E3 (how she words "which stairs") |
| `sullyWalk` | `'waited'` / `'house'` | sully_wed ★ | E2 (who Tack tells "this ain't flu"); E7 (who Sully calls at 11:40 on New Year's Eve; bible S2.32) |
| `clinicLine` | `'quiet'` / `'sir'` / `'dry'` | clinic | `cut_zip` (in-episode, verbatim); E5 (Ruth Ann's ledger, the *ease* column) |
| `hannahNews` | `'asked'` / `'okay'` / `'joke'` | clinic | E3 (the bench outside Read, Dec 18); `hannah.line` reads it on Dec 26 |
| `hannahSingle` | true (every road) | clinic | Season-long. **No scene treats it as an opening before Dec 18** |
| `immyRead` | `'fights'` / `'concedes'` / `'cites'` | lowell_last | ◆ E4 ("You argue like you're rehearsing"); the `gwen`/`immy` choice in E6 |
| `count` | `'asked'` / `'bats'` / `'held'` | dani_wed | E3 dock, one line ("the fourth") |
| `secondNo` | `'sent'` / `'mailman'` / `'silent'` | mailman ★ | E2 (Tack; the concourse sighting); E3 (Reid's text); E4 (Reid at the lecture-hall doors); E8 (Purvis: "was any offer made to you") |
| `reidDeclined1` | true on `mailman` only | mailman | E4 (the second time he declines the real version) |
| `shore` | `'abs'` / `'dry'` / `'dani'` | shore | Lincoln's notebook, read aloud in Carmel (E5) |
| `porchSat` | `'told'` / `'quiet'` / `'held'` | porch_sat | E3 dock (her list of what he did and did not tell her); E8 `daniJan` arithmetic |
| `satHand` | `'matched'` / `'dry'` / `'kissed'` | sunday_desk | E3 (what is still on whose hand on Dec 18) |
| `pad125` | true | cut_whitney | E8 (Jan 5; the fourth date) |
| `emailSent` | true | cut_send | E2 (nothing visible); E8 (read aloud). **Sealed from every Lambda Nu until Jan 8** |
| `deanOpened` | true | cut_dean | E6 (notice "after the term begins") |

### 5.2 Stat changes in E1 (start → end, canon line)

| Stat | In | Moves | Out |
|---|---|---|---|
| `wes.temper` | 2 (set from floor) | 3 for one paragraph at `mailman` | **2** |
| `wes.want` | 4 | +1 SENT / 0 MAILMAN / −1 SILENT | 3-5 |
| `wes.asks` | carried | +1 `speech:'asked'`; +1 `hannahNews:'asked'`; +1 `count:'asked'` | +0 to +3 |
| `wes.grades` | 7 | −1 `waited`; +1 `concedes` (on `waited` only) | 6-7 |
| `caroline.trust` | 10 | +1 on `unanswered:'why'` | 10-11 |
| `caroline.bond` / `.tension` | 10 / 10 | none (nothing charged before Dec 15) | 10 / 10 |
| `caroline.jealous` | 3 | none in E1 (she sees a porch from a sidewalk and does not look; the first move is E2) | 3 |
| `dani.trust` | 10 | +1 `told` / 0 `held` / −1 `quiet` | 9-11 |
| `dani.bond` | 10 | none | 10 |
| `hannah.bond` | 10 | +1 on `asked` | 10-11 |
| `hannah.line` | 10 | none | 10 |
| `ruthann.bond` | 4 | +1 (any `clinicLine`); +1 at the chair (`waited`) | 5-6 |
| `tack.bond` | 9 | +1 on `asked` or `sat` | 9-10 |
| `sully.bond` | 9 | +1 on `waited` | 9-10 |
| `colin.bond` | 7 | +1 on `owned` or `terms` | 7-8 |
| `lambda.standing` | 6 | +1 on `house` | 6-7 |
| `reid.radar` | 5 | +1 on SENT | 5-6 |
| `whitney.interest` | 5 | +1 (`cut_whitney`) | 6 |
| `strickland.grudge` | 10 | set **11** at the tag | 11 |
| `wes.exposure` | 10 | none (moves in E2) | 10 |
| `wes.belief`, `wes.politics`, `wes.temperFloor`, `caroline.paid` | 0 / carried / 2 / 1 | none | unchanged |

### 5.3 What each person carries out of the week

| Who | Carries into Dec 7 |
|---|---|
| **Wes** | The watch on his own hole. A no said twice (or once and a silence). A Friday that passed with "nothing you'll see." A sentence said for Ruth Ann that he would rather not have needed his size for. An argument with a sophomore he lost and liked losing. Two Saturdays on a calendar. He does **not** know: that anything was sent; what the weapon is; what "Care says" ended in; that a pad exists |
| **Dani** | A good week. A dean handled. A count stopped one short. `SAT. 19` on her hand. The letter in her coat, folded in four, unopened. **She is not planning anything and no line says she is** |
| **Caroline** | Nineteen houses done; two blisters; flats never worn. A correction about a tooth. A quarter-hour of a president's absence filed under *unexplained*; by road, a look at a messenger or an anecdote she has nowhere to put. One elbow taken on a rug. An app opened and closed |
| **Reid** | Unknowing on every road. By road: a sentence he delivered and did not understand; a favor he accepted; or nothing. "Get her to bed, Halloran," which he heard as a joke |
| **Strickland** | Sent. Grudge 11. Has now looked at Reid Halloran with attention once (SENT) |
| **Whitney** | Three dates on a pad; a frame on a landing that was not 1984 |
| **Ruth Ann** | "I had it. But I noticed." A collar ironed twice, unexplained. On `waited`, an entry about how he waits. One remark to her roommate, and her roommate's four words |
| **Hannah** | Single, tired, not sad. Saw Sullivan's hands |
| **Sully** | A pamphlet (or a Corolla). Paid through Sunday. Sunday is over |
| **Tack** | Cap off once. Bobby said aloud once. Knows about the steps and what Wes did there |
| **Colin** | Knows June was offered and refused. Twenty days on the blotter by Dec 7. The January letter, unmentioned |
| **Brick** | Steered a man toward a stamp. Does not know it worked |
| **Tanner** | Stood in a doorway. Said "Night, y'all" |
| **Isaiah** | Resting it. Tilt table Tue Dec 8, Wes driving |
| **Immy** | Has his name and a read on how he takes a hit |
| **Lincoln** | Staying over break on a form that says *China is far*. Knows she is weather on Saturdays |

### 5.4 Dated promises live at the end of E1

Tue Dec 8: the tilt table (Wes drives); Wells #9, dead-week session, "through fourteen." · Wed Dec 9: Dani. · Thu Dec 10: Tanner (bible). · Fri Dec 11: Saturnalia. · Mon Dec 14 – Fri Dec 18: finals. · Thu Dec 17, 5 PM: Lowell's box. · **Sat Dec 19: Carmel, ten chairs. Sat Dec 26: Merrillville** (firm or open by `plans`). · Dec 25: the note. · "After the term begins": the dean's notice.

### 5.5 Armory (unchanged by E1 unless noted)

Brick's 2007 and the unsigned report: Wes, Tack, Brick; Colin told there is "a list" on `terms` only. The LG: one new exchange (Nov 24), shown to Wes and Tack. Page 41: gone; three collars; a dean's inquiry open (`deanOpened`). Owen: not asked; "Not January." The Offer: refused twice or refused once and left; nobody at Lambda Nu knows it has been answered with anything but silence.

---

## 6. WORD TARGETS

| Scene | Target | Notes |
|---|---|---|
| cold_open | 900 | |
| dani_back | 1,800 | TIER-1 |
| chapter_thirteen | 2,000 | three movements; `june` results ~200 each |
| west_point | 1,300 | TIER-1; road variants ~150 each |
| wells_eight | 2,300 | TIER-1; choice results ~200 each |
| sully_wed | 900 | fork halves ~200 each |
| clinic | 1,700 / 1,200 | TIER-1; on-path average 1,450 |
| lowell_last | 1,500 | results ~250 each |
| dani_wed | 2,700 | TIER-1; heat 5; **do not cut for length** |
| mailman | 1,600 | TIER-1; road results ~450 each, one on path |
| cut_dean | 1,200 | TIER-1 |
| tack_thu | 400 | one of three on path |
| shore | 1,300 | |
| cut_zip | 650 | |
| porch_fri | 900 | |
| cut_formal | 800 | TIER-1; C/R ≤300 |
| cut_lines | 1,400 | TIER-1 |
| porch_sat | 1,900 | TIER-1 |
| cut_whitney | 650 | TIER-1; sealed |
| cut_flats | 800 | |
| sunday_desk | 1,200 | TIER-1 |
| cut_send | 300 | |
| **On a path** | **≈ 28,200** (28,450 on `waited`, 27,950 on `house`) | band 27-30k |
| **To draft** (all variants) | ≈ 32,500 | |

Romance share on the path: `dani_back`, `dani_wed`, `shore` (part), `porch_sat`, `sunday_desk`, `wells_eight`, `cut_formal`, `cut_lines` ≈ 12,500 (44%). Hall/floor/house ≈ 9,500. The cold war ≈ 4,500. Cutaways not otherwise counted ≈ 1,700.

---

## 7. ERA AND PHONE NOTES (December 2009)

- **Phones.** Wes: a slider with a keypad; texts cost; he has a plan with a count. Dani: the Razr, texts rationed, Facebook from the lobby computer only. Caroline: a BlackBerry (CORRECTIONS DESK is a contact name, not an app; `cut_flats` "opens" the thread). Reid, Juice, the Kelley junior: BlackBerrys. Brick: the LG, a flip. Naveen: the floor's only iPhone (3GS) and a MacBook. Lincoln: a Nokia and the D90. **No one has a smartphone camera worth using; nothing is "posted" from a phone except by Naveen.**
- **Facebook, Dec 2009.** Albums, tags, "likes" (since Feb 2009), wall posts, groups with a wall. No Timeline, no Messenger app, no reactions, no Stories. Status lines no longer need "is." Photos are uploaded from a computer. The floor group is a Group with a wall.
- **Not yet:** Instagram, Snapchat, Venmo, Uber, "selfie," "viral" as a compliment, "ghosted," "red flag," streaming anything. Twitter exists and nobody on the floor but Naveen has one. Television is watched when it airs, in a lounge, with commercials.
- **Business center.** A hotel in 2009 has one: two desktops, a printer, webmail in a browser. That is why the tag is there and not on a phone.
- **H1N1.** Said as "swine flu," "the swine thing," "H1N1" on the sign. Hand-sanitizer pumps at every desk since October. The vaccine is scarce enough to need a list.
- **Money.** A pop from a machine is a dollar. Lincoln's rent is $40 a month from January (canon).
- **Language.** Dani's Region grammar per cast bible ("don't" for "doesn't," "pop," "da"). Ruth Ann uses no contractions. Lincoln scores his own jokes aloud. Tack: "ain't," "them kids," "Catcher." Caroline: "one" for "I" when frightened.
- **Greek calendar, said correctly.** In 2009 the women's first round (the 19 Party) is in early December; the remaining rounds and Bid Day are in January. Hence Meg: "It's not January yet, but this weekend it is."

---

## 8. NEEDLE-DROPS (title and artist only; no lyric is quoted anywhere)

| Scene | Track | Released | Source in scene |
|---|---|---|---|
| chapter_thirteen | Wilco, "Jesus, Etc." | 2002 | Colin's laptop |
| west_point | Ralph Stanley, "O Death" | 2000 | clock radio, eight bars |
| dani_wed | Vampire Weekend, "Horchata" | Oct 2009 | cracked iPod |
| mailman | The Black Eyed Peas, "Meet Me Halfway" | Sept 2009 | through a weight-room wall |
| tack_thu | Dwight Yoakam, "Guitars, Cadillacs" | 1986 | kitchen radio |
| shore | Lady Gaga, "Bad Romance" | Oct 2009 | through the ceiling |
| cut_zip | Taylor Swift, "Love Story" | 2008 | hummed, four bars |
| porch_fri | Jay-Z and Alicia Keys, "Empire State of Mind" | Oct 2009 | a Zeta window |
| cut_formal / cut_send | The Temptations, "Ain't Too Proud to Beg"; "My Girl" | 1966; 1964 | a hotel band |
| cut_lines | Miley Cyrus, "Party in the U.S.A." | Aug 2009 | sixty voices in a foyer |
| cut_flats | Kesha, "Tik Tok" | Aug 2009 | Bernie's laptop |

Every track predates its scene. No drop sits under Wells, the porch on Saturday, the clinic, the dean, or the desk on Sunday: those rooms are quiet on purpose.

---

## 9. REAL-WORLD CALENDAR (verified this pass; confidence H/M/L)

| Date | Fact | Conf. | Used in |
|---|---|---|---|
| Mon Nov 30, 2009 | IU classes resume after Thanksgiving recess | M | cold_open, dani_back |
| Nov 27-30 | A golfer's early-morning single-car crash outside his Florida home (hydrant, tree); he withdraws from his own tournament that week | H | cold_open (radio) |
| Tue Dec 1 | The president's address at West Point, prime time (8 PM Eastern); 30,000 additional troops; a drawdown beginning in eighteen months | H (hour M) | west_point |
| Tue Dec 1 | Indiana 68, Maryland 80, Assembly Hall (ACC/Big Ten Challenge); tied in the second half before a Maryland run | H | west_point, mailman |
| Wed Dec 2 | The golfer's website statement; the word "transgressions" | H | clinic (muted TV), shore |
| Wed Dec 2 | IU Bloomington H1N1 vaccine by reservation; distribution began Dec 2 from a shipment of about 8,900 doses; further clinics Dec 7-9 at Assembly Hall; eligible through age 24 | H dates / **L venue** | clinic (**the lobby staging is invented; no floor or room is named**) |
| Thu Dec 3 | *Jersey Shore* premieres, 10 PM, two episodes | H | shore |
| Fri Dec 4 | (invented) †Boar's Head Ball, Zeta Alpha Chi, Indianapolis | fiction | porch_fri, cut_formal, cut_send |
| Sat-Sun Dec 5-6 | IU Panhellenic "19 Party": first of four rounds; more than 1,500 women; all nineteen chapters visited; recruitment counselors | H (student-paper reporting, Dec 4 and Dec 6) | cut_lines, porch_sat, cut_whitney, cut_flats |
| — | Minutes per house; group numbering; the ten/nine split | **L (ours)** | in Caroline's and Meg's mouths only |
| Sat Dec 5 | 197th anniversary of Smorgoni (Dec 5, 1812); 29th Bulletin dated Dec 3, 1812 | H | lowell_last |
| Sun Dec 6 | Colts 27, Titans 17; 12-0; 21st straight regular-season win, tying the record | H | sunday_desk |
| Dec 14-18 | Finals week | M | dated promises |
| Dec 1-6 | Bloomington weather | **unverified** | **"cold," "breath," "dark" only. No snow, no rain, no temperature** |

**Host note.** Two primary sources could not be fetched from this environment (the student newspaper's site and the university news archive are not on the network allowlist); the rows above rest on search summaries of them. If the room needs the Dec 2 clinic venue or the exact minutes per house, those two hosts have to be allowed, or someone has to read the Dec 4 and Dec 6, 2009 stories directly. Until then the L rows stay invented and unnamed.

---

## 10. PLANTS [SEALED]

**Budget for E1 (bible §6.4): #11 one recurrence; #3 one recurrence; #2 one echo. No new plant. This sheet spends exactly that.**

| Plant | Where | What is on the page | What must not be |
|---|---|---|---|
| **#11** (the fifth of the month; here, the pad) | `cut_whitney` beat 5 | A hotel pad; `10/5`, `11/5` already written; `12/5` added, with "55 min. Between five and six. Back immaculate." `whitney.interest` 6; flag `pad125`. Surface reading: she fixed her hair | No fourth line. No name on the pad. No theory. Whitney tells no one |
| **#3** (the landing) | `cut_whitney` beat 4 | Her eyes go to one frame on the landing for one step; Whitney checks, and it is not the 1984 one where both mothers are; she files "not 1984." Surface reading: nerves | No plate read. No name. No face recognized. No "sister," no Bird, no 773, no story of a staircase. The frame's year is not printed |
| **#2 echo** | `cut_formal` beat 4 | An elevator; a look, top to bottom; "Get her to bed, Halloran" | No touch. No second line. No reference back to September by anyone |
| *Shadow only* | `wells_eight` beat 7 | "since I was a fetus… rather have a tooth out" | The scene does not go under the joke |
| *Shadow only* | `cut_zip` beat 3 | "for people with a mother… I am improvising" | A joke; no gloss |

**Not planted, deliberately:** "Care says that's the—" (SILENT road) is **not** a plant and is never completed; `brickSteer` is plot, not a sealed item; the unopened letter is carried, not planted (it was planted in S1); the stopped count is character.

**Use-log instruction (leads.md §10.7).** After drafting, the room logs: #11 used ×1 (S2E01 `cut_whitney`), #3 used ×1 (same), #2 echo ×1 (S2E01 `cut_formal`). The tag is logged against the bible's E8 withholding rule, not against a plant number.

**The tag's seal.** The message's words, subject, recipient and destination exist only in bible §7 E8. No draft of E1, no comment in a `.js` file, and no `log` line may contain them or a paraphrase.

---

## 11. AUDIT CHECKLIST (run on every draft of E1)

**Canon path and standing rule**
- [ ] No line hedges for an un-taken S1 choice. The Offer was refused; the watch is on his own hole; the 3 a.m. correction went unanswered; Merrillville happened; the house knows nothing of question nine but Wes, Tack, Brick.
- [ ] Every in-episode option has its full result written; both forks are complete on every road.

**Wes and Caroline (Tier 1)**
- [ ] Exactly two shared scenes: `wells_eight` (three people, door propped) and `porch_sat` (a street between them, no look returned).
- [ ] No touch, no kiss, no object passed, no "Wes," no "Caroline," no "safe," no game, no "off the record."
- [ ] Nothing charged. Nothing either says could not be repeated by Lincoln.
- [ ] He does not text first. One correction (Tue 11:57 PM), hers; one "Received."; the desk is silent Dec 2-6.
- [ ] **No public friendship.** She looks at the sidewalk for eleven squares. (Public friendship needs Dani's breakup **and** January recruitment; neither has happened.)
- [ ] One laugh (contingencies).

**Dani**
- [ ] She does not break up, consider it, or foreshadow it; **no line by anyone presumes it.** No elegy; no "last"; no narrator from the future.
- [ ] `dani_wed` is fully dramatized, heat 5, literary-raw, no fade, no check-in beats, no duration phrasing.
- [ ] The letter stays unopened and unexplained. The count stops one short and is not explained.
- [ ] `dani.trust` ends 9-11.

**Caroline and Reid**
- [ ] ≤300 words; heat 3; she initiates; nothing against her will; Reid is kind and unknowing; no contempt in the prose.

**The cold war**
- [ ] Strickland is never in Wes's eyeline. He appears in Caroline's POV (`cut_formal`) and the camera's (`cut_send`) only.
- [ ] The tag shows no word, subject, recipient or destination. "Three sentences" is the only count.
- [ ] 11:45 out of the ballroom; 11:52 seated; 11:59 sent; 12:50 the chair still out.
- [ ] Reid learns no term on any road. Colin learns of June and (on `terms`) of "two other things," nothing else.
- [ ] Nobody at Lambda Nu says or guesses "email."

**Others**
- [ ] Ruth Ann: one unasked act by Wes; "I had it. But I noticed."; ears red at Priya's laugh, not at him; she does not know and narration does not say.
- [ ] Hannah: single on the page; clean break; no relapse, no flirtation; asks about Dani first.
- [ ] Whitney: no word to Wes; three dates on a pad.
- [ ] Sully: no drug named; "this ain't flu" is not said (E2).
- [ ] Tanner: a doorway; no confession.
- [ ] Immy: a mind across a table; no flirtation written from either side.
- [ ] `wes.temper` ≤ 3; nobody struck; no raised voice from Wes.

**Sealed**
- [ ] #11 ×1, #3 ×1, #2 echo ×1; no new plant; no "Library"; no sister's name; no Bird; no 773; the landing frame's year unprinted; **the fifty-five minutes on Dec 5 are never explained by narration** (no post office, no stamp, no card).

**Era and record**
- [ ] Every song predates its scene; titles only.
- [ ] Real events at their verified dates and hours; real people appear only as public figures on screens; no real chapter named.
- [ ] No weather beyond cold.
- [ ] Phones and Facebook per §7.

**Engine**
- [ ] Ids match §3; flags match §5.1; stats stay inside the §0.1 envelope; clamps written in place; `cut_*` scenes carry no choices; the opening `set` is silent.
- [ ] `previously` contains nothing sealed.

---

## 12. RUNWAY TO E2

E2 opens Mon Dec 7 in Colin's room with a question ("Is there anything to know?") and whichever debate line Wes gave him. It inherits: a sent thing nobody has seen; Brick's steering, which he will own; Sully's Sunday, which has run out; Tanner, who has rehearsed a sentence in a doorway; Tuesday, with a heart test in the morning and Wells "through fourteen" at night; and Caroline's first week of knowing what nineteen foyers want from her. The rule Meg said on a lawn goes quiet until January. The first thing that is charged between two people in a library is still eight days off, and E1 leaves it there.

*End of S2E01 beat sheet. SEALED.*
