# S1E03 — "RUSH" — BEAT SHEET (PLAYER'S PATH)

**SEALED. Writers' room only.** Built on `season1_bible.md` §4, §5, §6, §7 (E3 and its neighbors), §8, §9, §10; `leads.md` §§1-4 and §10.7; `cast_bible.md`; `s1e01_canon_digest.md`, `s1e02_canon_digest.md`; `save_after_s1e01.md`, `save_after_s1e02.md`; `DECISIONS.md` (including every post-E2 showrunner section). Passages marked **[SEALED]** touch leads §10 and must never surface in player-facing text, recaps, dossiers or hints.

**Read before drafting:** E2 canon digest §0 (how the save resolves), §3 (open threads), §4 (facts not to contradict), §5 (runners), §6 (bugs). If this sheet and the digest disagree about what the player read, the digest wins.

---

## 0. EPISODE HEADER

```js
CC.registerEpisode({
  id: 's1e03', season: 1, number: 3,
  title: 'Rush', subtitle: 'Forty tables. One word.',
  airDate: '2009-09-10',
  era: { phone: 'iphone3gs', social: 'fb2009' },
  previously: [
    'Move-in day. A futon up five flights. Dani Castellano: "Not tonight, Carmel. I want you to think about it."',
    'A fire escape behind Zeta Chi. Caroline Whitlock, three guesses, and a game with rules: off the record.',
    { cond: "has('saidHeDid')",  text: '"I hope he deserved it." "He did." "Good."' },
    { cond: "has('toldTeach')",  text: 'Off the record, you told her what you wanted to be before somebody explained what was sensible.' },
    'Saturday night, the fifth floor. "Stop filing paperwork."',
    { cond: "has('noraRingtoneKept')", text: '"Is that your sister?" "It stays. It\'s a tax."' },
    { cond: "has('seminar')",    text: 'Lowell held out a pen. You took it. Nobody in Carmel knows.' },
    { cond: "!has('seminar')",   text: 'Lowell held out a pen. You went to the Kelley section.' },
    { cond: "f.pyle === 'door'", text: 'Outside Ernie Pyle Hall you offered to hold a door. "Not today. Ask me again in a week."' },
    { cond: "f.pyle !== 'door'", text: 'Outside Ernie Pyle Hall a girl looked at a way in like you look at ways out.' },
    { cond: "has('zetaVisit')",  text: 'Reid Halloran: "You\'re rushing. Come see us first." You said you\'d come by.' },
    { cond: "has('hotdog')",     text: 'You missed half a football game to walk a hot dog to the front desk. "Go us."' },
    { cond: "has('toldDaniHannah')", text: '"Who\'s Hannah?" "My ex. She\'s in Forest." "Good to know what I\'m up against."' },
    { cond: "f.youlie === 'sumner'", text: '"You lie!" You said the last one from South Carolina brought a cane.' },
    { cond: "f.rule4 === 'plain'", text: 'Rule four: no questions about Reid. No questions about home. "Agreed." She gave you one for free: none about your hand.' },
    { cond: "f.rule4 === 'hand'", text: 'Rule four: no questions about Reid, none about home. You added: none about my hand.' },
    { cond: "has('wesCorrection')", text: '"Why \'good\'?" "Forfeit." You wrote the correction. She signed it. It is in your wallet.' },
    { cond: "has('numbersSwapped')", text: 'A new contact, between your brother and your father: CORRECTIONS DESK. She texts. You don\'t.' },
    { cond: "has('numbersSwapped')", text: '2:16 a.m.: "It was, in fact, resting. We regret the error."' },
    { cond: "!has('numbersSwapped')", text: 'She left early. She left the bill on the roof of your car.' },
    'Dani, at the desk, about forty-six minutes in a parking lot: "I\'m not jealous. I\'m observant. Different muscle."',
    'In the Zeta basement, a legal pad: "Get the Carmel kid. Kincaid."'
  ],
  castIntro: ['tack','brick','drew','rhett','cole','kyle','ray','hannah','audra'],
  start: 'cold_open',
  scenes: { ... }
})
```

`previously` is player-knowledge only. It covers E1 and E2. Nothing from leads §10; no plant is named; the Swine List is not recapped; the blog is not recapped (the player read `tag_fifth`, Wes did not, and the line would tell the player what to watch for). Fix carried from digest §6.1: the Hannah line no longer says "three years."

**Span.** Thu Sep 10, 2009, 3:46 p.m. → Sun Sep 27, 5:16 a.m. Seventeen days. (The bible opens on Fri Sep 11. This path owes a dated promise from Sep 3, "Ask me again in a week," so the cold open is the Thursday. Logged in bible §10.B.)

**Shape.** Three acts, 27 scenes written, 25 on any one path. **Two forks:** ★1 the Warsaw offer (one branch scene of two); ★2 Tack's dinners (one branch scene of three). **Ten major choices, eleven minor.** Six cutaways (Whitney, Caroline ×2, Bernie, Kasia, and the tag's last image).

**Length.** About **28,400 words on any single path** plus about 900 of inline option responses; about 30,450 written across branches (targets in §6). Targets are ceilings; E2 ran 4% over.

**What this episode must do.**
1. Make rush feel like being wanted by strangers: forty tables, two porches, and one house where loving history is normal. Wes speaks for four minutes in a basement and forgets to be careful.
2. Put a Mahler in the frame. One word across a folding table. The Carmel rumor now has a face, a lanyard and a Facebook comment.
3. Give Wes and Caroline **five scenes** (a door, a lobby at night, a porch with Dani on it, a web page, a third night of the game). No touch at all this episode; the E2 shoulder is not repeated. **He reads her and knows it's her.**
4. Let Caroline's jealousy of Dani **leak, three times, and be denied three times**: a correction by text, one accurate cruel sentence, and a game she declines to play. Wes reads every one. One cutaway shows what it costs her.
5. Deliver Wes and Dani at heat 5, fully dramatized: the scene is about being **asked**, and about Wes finding out that being all the way in his body is not the quiet.
6. Give the floor and Isaiah real stories (Juice's arithmetic, Sully and a whistle, Teo's one question at every table, Tanner and Bernie, Lincoln bombing, Naveen's second masthead, Isaiah's two-a-days) and give Caroline's girls theirs (Bernie's dress, Kasia's song, Ruth Ann on the record, Whitney filing).
7. Lay plants **#3** and **#9**. Nothing else new from the sealed ledger.
8. End on a hand on a rail, and a form.

**Stats in play.** `wes.temper` (reset to floor: 0), `wes.temperFloor` (0), `wes.exposure` (2), `wes.want` (3), `wes.asks` (1), `wes.politics` (0), `wes.grades` (6), `wes.rep` (0); `caroline.bond/tension/trust` (3/9/9), `caroline.ledger` (0; untouched again); `dani.bond/trust` (10 after clamp / 4); `hannah.bond` (5); `nora.trust` (7); `fatherSon` (6); `reid.radar` (0); `isaiah.bond` (3), `lincoln.bond` (3), `teo.bond` (2), `sully.bond` (−1), `colin.bond` (3), `ruthann.bond` (2), `whitney.interest` (1); `otr.played` (2). **New this episode:** `cole.thaw` (−2), `tack.bond` (0), `brick.interest` (0), `lot.odds` (5), `lambda.standing` (5), `juice.bond` (0), `tanner.bond` (0), `bernie.bond` (0).

**Silent set at the top of `cold_open`:** `setStat: {'wes.temper': 0, 'dani.bond': 10, 'cole.thaw': -2, 'lot.odds': 5, 'lambda.standing': 5}` (temper to floor; clamp the E2 overflow, digest §6.6; engine team merges the stale `temperFloor` key into `wes.temperFloor`). **All caroline stats clamp at 10** for the rest of the season; with tension and trust at 9 most gains this episode are a single point, and several choices can *cost* trust. That is deliberate: at 9/9 the only interesting direction is down, or sideways.

---

## 1. HOW THIS SAVE BENDS THE BIBLE'S E3

| Save fact | What it changes here |
|---|---|
| `pyle: 'door'`; "Ask me again in a week" (Thu Sep 3) | The cold open is Thu Sep 10 on Seventh Street. He is there. She goes in on the fifth pass with the door held, and **the player chooses whether he follows her through it** |
| `numbersSwapped`, `rule4: 'plain'`; she texts, he doesn't | The channel is one-way for seventeen days. Her corrections arrive with time stamps; he cannot answer. **Her jealousy leaks into the one place he cannot reply.** The E3 "recognition" choice gets a loophole: a blog comment is not a text |
| `youlie: 'sumner'` | Her first post quoted his cane line. He does not need the semicolon to know. He finds **his own sentence with her punctuation on it**; the semicolon is the confirmation |
| `citationNeeded` unset | He has never said it to her. The comment option ("Citation needed. Footnote: you're good at this.") is the first time, so the pilot-era runner finally lands, in writing, anonymously, on her page |
| `wesCorrection` (his about her, in his wallet); `firstCorrection` unset | No correction about *him* exists. One may be written on night three if he answers her question with a question |
| `caroline.tension` 9, `caroline.trust` 9 | They are already the best conversation on campus. E3's pressure is not "will they connect" but **a third person in the frame**. She is brilliant and slightly off for seventeen days, and he can tell |
| `dani.bond` 10, `dani.trust` 4; `hotdog`; `toldDaniHannah` | Dani is a habit and a joy, and she knows some true things. Trust 4 means the scene where she **asks** him for more of himself is possible now, not in E5. It also means the Warsaw offer lands on something real |
| `zetaVisit` ("I'll come by") | Reid collects, warmly, in front of forty tables: "You said you'd come by. This is by." Wes walks to Zeta's table **on Reid's arm**, which is how he arrives in front of Cole Mahler |
| `seminar`, `wes.want` 3, `colin.bond` 3 | Colin is not recruiting a stranger. Lowell has read Colin the essay aloud. In the chapter room, **forces or people** is a question Wes has already been asked by a man in corduroy; for four minutes he forgets to be careful |
| `askedRuthAnn`, `ruthann.bond` 2 | Ruth Ann gives him "a current reading" on the Lambda Nu porch (still afraid; still kind). She is Caroline's first named source |
| `noraRingtoneKept` | Nora meets Dani in a lobby ("You're the tax"). On the 26th the ringtone goes off in front of the whole floor |
| `sully.bond` −1 | Sully is cool with him at the Meadow and is the one Brick's whistle finds first. The Tack fork's food option makes Sully his accomplice and repairs it |
| `wes.temperFloor` 0, `rebounds` | He comes into the Meadow as level as he will be all season. Cole costs him one point of temper on every road. Rebounding is why Wes is on the stairs at 5:14 in the tag |
| `reid.radar` 0 | Stage 1 Reid, at his most likable. He sends Caroline across Jordan to the Lambda Nu porch himself |

**Changes to the bible's outline (logged in bible §10.B).**
- The cold open is Thu Sep 10 (the door). Dunn Meadow becomes scene 2 and keeps "the floor like a platoon."
- Wes and Caroline get five scenes, not one. The §4 table's E3 row holds: nothing physical; he reads her and knows.
- The stopwatch scene is at **9:02 p.m.** on Fri Sep 18, during Isaiah's new evening session (two-a-days), not at 5:20 a.m.: on this save Wes is the rebounder at 5:15 and cannot be in bed. The 5:14 a.m. tag is unchanged and now has a cause the player can see (he doubled his workload).
- Reid's "come by" is paid at the Zeta table and, optionally, a Wednesday poker night that plays as a paragraph, not a scene.
- Brick's "look" follows the chapter speech (as the bible implies), not the porch.
- The tea is told from **Bernie's** and **Kasia's** points of view, never Caroline's. That gives two of her girls a scene each and keeps plants #3 and #9 outside her head.
- H1N1: in September the Health Center has seasonal shots and advice; the H1N1 vaccine is "coming in October." Caroline's brief is about the clinics adding hours, not about an H1N1 shot (unverified; kept generic).
- The comedy club is not named on the page (it may still have been operating as a Funny Bone in fall 2009; unverified).

---

## 2. BRANCH MAP

```
ACT ONE   cold_open ─ dunn_meadow ─ lobby_saturday ─ tailgate_kyle
             ★1 (e3c3)  ┌─ ray_dock  (said "Dad." / went to Ray himself) ─┐
                        └─ two_days  (stayed quiet)                       ─┴─ vmas_lounge
ACT TWO   cut_lecture ─ chem_pulse ─ pyle_night ─ porch_rounds ─ dani_stopwatch ─ cut_swing ─ porch_party
ACT THREE tea_one ─ chapter_one ─ tea_two ─ chapter_two
             ★2 (e3c8)  ┌─ bunker_fight (offered money) ─┐
                        ├─ bunker_shelf (left food)      ├─ open_mic ─ link_floor ─ cut_brief ─ michigan_wake ─ porch_three ─ tag_rail ─ END
                        └─ porch_wait   (waited)        ─┘
```

**Forks:** `e3c3_warsaw` (★1), `e3c8_tack` (★2). Everything else is an inline variation.
**Who else each fork moves (bible §6.1).** ★1: Ray leaves with or without having been seen; Dani is in the VMA lounge or silent for two days; Jim hears "Dad" from a son who has not corrected him since April 2008; Teo decides what Wes is. ★2: Tack eats, or fights, or is laughed at; Colin learns a brother is broke, or does not; Sully becomes an accomplice; Drew sees a waived house bill in October.

---

## 3. CHOICE INDEX

| # | id | Scene | Kind | Gist |
|---|---|---|---|---|
| 1 | `e3c1_door` | cold_open | **major**, hidden ◆ | "Hold the door, then." |
| m1 | `e3m1_poker` | dunn_meadow | minor | Reid's Wednesday |
| 2 | `e3c2_kincaid` | dunn_meadow | **major**, hidden ◆ | "Kincaid." |
| 3 | `e3c3_warsaw` | lobby_saturday | **major ★ FORK 1** | "I could make a call." |
| 4 | `e3c4_kyle` | tailgate_kyle | **major** | "Dude! Catcher!" |
| m2 | `e3m2_request` | vmas_lounge | minor, phone | Whitney's friend request |
| m3 | `e3m3_pulse` | chem_pulse | minor | Hannah has seen the photo |
| m4 | `e3m4_leak` | pyle_night | minor | The lanyard line |
| 5 | `e3c5_jackass` | pyle_night | **major**, hidden ◆ | Is anything off the record for a President? |
| m5 | `e3m5_surveyor` | porch_rounds | minor, hidden ◆ | A tripod in the side yard |
| m6 | `e3m6_asked` | dani_stopwatch | minor | "You're not gonna break me, Carmel." |
| 6 | `e3c6_whatarewe` | dani_stopwatch | **major** | "So what are we?" |
| m7 | `e3m7_withheld` | porch_party | minor | "I find I have nothing to ask you." |
| 7 | `e3c7_debate` | chapter_two | **major** | Forces or people |
| m8 | `e3m8_brick` | chapter_two | minor, hidden ◆ | "You got a look." |
| 8 | `e3c8_tack` | chapter_two tail | **major ★ FORK 2** | Tack has stopped eating dinner |
| m9 | `e3m9_lincoln` | open_mic | minor | After the bomb |
| 9 | `e3c9_semicolon` | link_floor | **major** | He knows whose page it is |
| m10 | `e3m10_nora` | michigan_wake | minor, phone | "Mr. Brightside," in front of everyone |
| m11 | `e3m11_rule8` | porch_three | minor | Her question |
| 10 | `e3c10_hisq` | porch_three | **major** | His question |

The engine's one-step undo applies everywhere. No timed choices. `wes.temper` never reaches 5 on any E3 road (max 0 +1 +1 +1 +1 = 4: Cole, "How is your brother?", the Facebook comment, Brick), so no option is temper-locked; the **tells** are still written in order where they fire.

---

## 4. SCENE-BY-SCENE

### ACT ONE — KICKOFF

---

#### `cold_open` — "The Fifth Time" · **TIER-1**
**Location:** Seventh Street; the steps of Ernie Pyle Hall · **Time:** Thu Sep 10, 2009 · 3:46 PM · **POV:** wes · **Heat:** 0 (charge: high)
**Writer type:** LEAD-BANTER · **Target:** 1,200 words
**Purpose.** A promise with a date on it, kept. Wes in motion toward a door that is not an exit. She crosses a threshold; whether he crosses it too is the first thing the player decides this season about what `caroline.trust` is for.

**Beats.**
1. Open on his feet: he is walking fast down Seventh from the registrar's window, where the drop/add slip has just been stamped. (One clause closes digest thread #8: the slip is a carbon in his back pocket and the seminar is true. Do not name the building the registrar is in; unverified.) He slept three hours; her text arrived at 2:16 and he did not answer it, per the terms. He has read it four times. He is not thinking about it. He is early.
2. He is at the bike rack at 3:46. "A week" was hers; he has chosen to hear it as an appointment. He does not know if she did. He sits on the low wall the way he sits on everything.
3. 3:49. She comes up Seventh with the Barbour over her arm and five newspapers, sees him, and her heel lands late (the E2 tell, once). "Kincaid." "Whitlock." "You found me." "You gave me a day and a sidewalk. That's not finding. That's a deposition schedule." "I gave you a *week*. A person could have meant Friday." "A person could have."
4. Thirty seconds of the surface, which is very good: she does not mention 2:16 a.m. and neither does he; the text sits between them like a third coat. He asks again, in the same words as last Thursday because he keeps his sentences: "They've got his things in a case in there, I think. I've been meaning to look. You could come hold the door." She: "You said that wrong. Last week *I* was holding it." "I've had a week to think about who should."
5. She looks at the handle, pale at hand height. The cheek. Then, for the first time in his hearing, something that is not a draft: "I have a sentence. I've had it since Monday. It has my name in it and I don't like the verb." He does not ask what the verb is. "Hold the door, then." **Choice `e3c1_door`.**
6. Through the glass, on every option: the worn treads, the corkboard, the open window on the newsroom. A woman in her twenties with a pencil behind her ear and a campus-desk editor's face (**Gretchen Pohl†**; fictional; no real IDS staff appear) looks up. Caroline says the sentence. We do not hear it; we see Voss point at a chair with the pencil. Nine people keep typing. **Nobody looks up.** That is the thing Caroline will try to describe on night three.
7. Tail. She is in there forty minutes. He has Finite at 4:30 with Teo and is late for it on two of the three options. One line: he realizes on the walk north that he has no way to ask her how it went and will not have one until she decides he does.
8. **Card:** CREAM & CRIMSON, then the episode title.

**Choice `e3c1_door` (major, hidden ◆; no hint on any option).** Prompt: *"Hold the door, then."*
| Option | Tag | fx | Result |
|---|---|---|---|
| Hold it. Stay on the sidewalk. | Hold | `caroline.trust` +1, flag `e3door:'held'` | He holds it with his foot, the way the boy with the camera bag did. She goes in without looking back, and at the corkboard she does look back, once, to see whether he followed. He hasn't. "You said hold it. You didn't say come in," he tells nobody. He lets the closer take the door. He is on time for Finite. (She files this. It is quoted back to him in `pyle_night`.) |
| Hold it, and walk in behind her. | Follow | `caroline.bond` +1, `caroline.tension` +1, flag `e3door:'followed'` | He is in the lobby when she says the sentence, eight feet behind, reading a case of a dead man's things with great attention. He hears his own heartbeat and one word of hers: "Whitlock," said the way other people say it. On her way to the chair she passes him: "You're in my shot, Kincaid." It is not a complaint. He leaves by the door he came in. |
| "What's the verb?" | Ask | `caroline.tension` +1, `caroline.trust` −1, flag `e3door:'asked'` | "*Want.* 'I want to write for you.' It's a child's verb." "It's the right one." "It's the accurate one. They're not always the same. Don't look at me while I say it." He holds the door and looks at Seventh Street. (He made her say it to him first. She will not thank him, and she uses the sentence unchanged.) |
`log`: "Held a door on Seventh Street."

**Phone.** None in scene. The 2:16 a.m. thread (CORRECTIONS DESK) is visible if the player opens the phone.
**Needle-drop.** "Fireflies" (Owl City) from a passing car, three seconds; then the door-closer's sigh.
**Era note.** She carries a BlackBerry and does not take it out. He has no number for her that he is allowed to use.

---

#### `dunn_meadow` — "Forty Tables" · **TIER-1** (the Mahler beat; temper tells)
**Location:** Dunn Meadow · **Time:** Fri Sep 11 · 2:00 PM · **POV:** wes · **Heat:** 0
**Writer type:** ENSEMBLE / GREEK · **Target:** 1,800 words
**Purpose.** The bible's cold open, now the first scene after the card. The floor arrives as a platoon and leaves as individuals. Lambda Nu in one tableau. Reid collects on "I'll come by." One word across a folding table.

**Staging.** Forty folding tables in a horseshoe, banners, a thousand freshmen in polos, IFC speakers. It is the eighth September 11 and a Friday; the flag by the Union is at half-staff; nobody at a table mentions it except the one man who has earned the right not to. The kickoff is mandatory for rushees, 2 to 5 (verified). Naveen is not rushing; he has come with a camera "for the record," which is his first lie of the episode.

**Beats.**
1. **The platoon.** Seven of them down the hill: Sully on point in shorts and a Sox hat, Tanner in a blazer, Juice with his glasses off (he takes them off for parties and has decided this is one), Teo, Lincoln with the Nikon and the notebook, Wes, and Naveen filming. Isaiah is at the SRSC ("No time, no money. Bring me back a brother."). Give each one line that is a want:
   - Teo asks the first table one question and will ask every table the same one: "What's it cost?" Nobody answers with a number.
   - Lincoln, to a Dex: "If I join, may I call all of you brother, or is it a subscription?" Writes: *no laugh.*
   - Juice does the expected-value of forty houses out loud and Tanner tells him to stop.
   - Sully is cool to Wes (`sully.bond` −1): "You gonna stay for this one, Carmel, or you got a hot dog somewhere?"
2. **Lambda Nu's table,** at the unfashionable end. Write it as a painting, left to right: **Colin** in tweed over the house T-shirt, a paperback in the pocket; **Drew** with a clipboard; **Rhett** with champagne in a Solo cup and a rhinestone phone; **Brick** with a whistle on a lanyard and a cauliflower ear; **Tack** in a Kentucky cap with a bag of sunflower seeds, sitting slightly apart with his back to the one tree; and under the table, asleep on a folded flag, **Herman B**.
   - Colin: "Kincaid. The chair recognizes the gentleman from Briscoe." Then, low: "Lowell read me your two pages aloud. He does that when he's annoyed that something's good. He says you write like a lawyer who wishes he were a historian. From him that's a B-plus and a dinner invitation." (Closes digest thread #11.)
   - The dog wakes. Wes drops into a squat to meet him. Tack, who has not looked up: "Catcher." Wes looks at him. "From the knees. Nobody else gets down like it's a job." (It is Caroline's guess from the fire stairs in another man's mouth; Wes notices and says nothing.) Tack offers the seeds. That is the whole introduction.
   - Drew, to Teo's question, is the first person all day to say a number: "Six-fifty a semester. Cheapest on the IFC. I'm told we're worth slightly less." Teo nods like a man writing it on his hand.
   - Rhett, on Lincoln: "Oh, I'm keeping him." Brick, on Sully, who has just shotgunned a Sprite on a dare: one short blast of the whistle. Sully grins. **Brick has found his favorite.** (Plant for E5-E8; play it as comedy.)
   - One line for the date. Tanner, sincerely, to Tack: "Thank you for your service, especially today." Tack spits a shell into a cup. "It's a Friday, bud." Not unkind. Tanner hears it.
3. **Reid.** The smile arrives half a second before he does. An arm lands across Wes's shoulders: generous, steering. "Kincaid! You said you'd come by. This is by." (If `!zetaVisit`: "You never came by. I'm not offended. I'm persistent.") To the Lambda Nu table, sunnily: "Gentlemen. Borrowing him." Colin: "He's not a library book." Reid: "No, those you guys return." Rhett's face does something the player should not be able to read yet. Reid's arm walks Wes across the meadow, working clockwise, and he introduces him at three tables on the way as "the honest man."
   - Reid, on the walk: "Care says you're in her accounting lecture. She says you take notes like a court reporter." (She has told Reid one true thing, chosen. Wes cannot ask about it. Rule four cuts both ways and this is the first time he feels it.)
   - **Choice `e3m1_poker`.**
4. **The Zeta table.** Hunter green, a tent nobody else thought to bring, "Chicken Fried" on good speakers. Strickland in a fleece with a flag pin, working an alumnus. Jimmy Calloway handing out water. Juice and Tanner are already here and already wanted. Behind the table, a freshman is restocking cups with his back turned: lacrosse shoulders, and around his neck a **Carmel Greyhounds lanyard**.
5. He turns around. **Cole Mahler.** He has his brother's build. The polite smile does not reach. He looks at Wes's right hand first, then his face. One word, clipped, no first name: **"Kincaid."**
   - **Tells (write in order, and stop at two).** Wes stops moving; the weight-shifting ends. His next sentence, whatever it is, has no contractions. That is all. The ears do not go. `wes.temper` +1 on every option (a Mahler in frame).
   - Reid, delighted, missing all of it: "You guys know each other? Carmel! Small world." Strickland, eight feet away, does not turn his head. He has stopped talking to the alumnus.
   - **Choice `e3c2_kincaid`.**
6. Out. Reid's arm lets him go with a clap. Wes walks back across the meadow alone; write the forty yards (it is the same distance as a Dairy Queen parking lot and the prose must not say so). Teo falls in beside him without being asked. "Who's that?" "Somebody from home." Teo looks at Wes's hands, as he did on Sep 9, and away. "Okay. Hands in your pockets, then." It is light. It is the first time anyone at IU has said it. Wes's hands are already in his pockets.
7. **Far sidewalk, last image.** Across Seventh, by the Union: Caroline, walking with a woman with a pencil behind her ear. In Caroline's hand is not the black notebook. It is a narrow spiral-top reporter's pad, new. She sees him see it. She raises it one inch, like a glass. He cannot text her. He nods. (Twelve words of prose; do not explain it.)

**Choice `e3m1_poker` (minor).** Prompt: *"Wednesday. Poker at the house. Low stakes, bad cigars. Say yes."*
| Option | Tag | fx | Result |
|---|---|---|---|
| "I'll be there." | Agree | `reid.radar` −1 (floor 0), flag `pokerNight` | "Honest man." Pays as one paragraph in `porch_rounds`: he went, lost eleven dollars, and Cole did not sit down all night. |
| "I'm looking pretty hard at the limestone place." | Truth | `reid.radar` +1, `colin.bond` +1, flag `saidLambda` | A half-beat. "The dog house? Seriously?" He laughs, and means it kindly, and files it. "Come anyway. See what you're passing up." |
| "What are the cigars?" | Joke | — | "Terrible. Jimmy buys them." He goes or he doesn't; the room treats it as not going. |
Reid does **not** ask for Wes's number and Wes does not offer one (bible §10.14). The invitation, if accepted, travels through Juice.

**Choice `e3c2_kincaid` (major, hidden ◆; no hints).** Prompt: *"Kincaid."*
| Option | Tag | fx | Result |
|---|---|---|---|
| Nod. "Cole." | Nod | flag `e3cole:'nod'` | One syllable each. Cole had braced for more and gets less; his jaw works. Strickland resumes his sentence to the alumnus. Nothing has happened, and three people know it didn't. |
| "How is your brother?" | Ask | `cole.thaw` −3, `wes.exposure` +1, `wes.temper` +1, flag `e3cole:'brother'` | He means it. That is what makes it unforgivable. Cole goes white to the lips. "He drives. Days." Reid: "You know his *brother*? Man, small state." Strickland turns his head now, all the way, and looks at Wes for the length of a breath, like a man checking a thing against a thing. (Pays E7: Strickland's line arrives with a detail in it.) |
| Say nothing. Thank Reid. Leave the tent. | Walk away | `wes.want` −1, flag `e3cole:'walked'` | "Appreciate it, Reid." He goes. It reads to Reid as shyness, to Cole as cowardice, and to Wes as the right thing. Tack, who watched forty yards of it from under a tree: "Catcher. You always leave by the side you came in?" |
`log`: "Dunn Meadow. One word across a table."

**Phone (owner: wes, sms, CORRECTIONS DESK, 6:41 PM).** "Correction: A man seen on Dunn Meadow this afternoon was described by witnesses as 'rushing.' He was, in fact, being carried, by at least two separate parties. We regret his friends." (No choice. He cannot answer. She saw Reid's arm. She does not mention the pad.)
**Needle-drops.** "I Gotta Feeling" (IFC speakers); "Chicken Fried" (Zeta's tent); "Run This Town" from somebody's table as he walks back.

---

#### `lobby_saturday` — "Warsaw" · **TIER-1** (fork; two families)
**Location:** Briscoe lobby and the Center Desk · **Time:** Sat Sep 12 · 10:15 AM · **POV:** wes · **Heat:** 0
**Writer type:** FAMILY / DANI · **Target:** 1,600 words
**Purpose.** Hart of Dixie warmth with a nail in it. The first Saturday the parents come down (do **not** call it Family Weekend; date unverified). A good man does a kind thing to another good man in front of his daughter. ★ Fork 1.

**Beats.**
1. The lobby is full of mothers. The Kincaids arrive in the Odyssey as a weather system: Ellen with a cooler and a second set of pillowcases, Jim with a toolkit he does not need, **Teddy** in an Eric Gordon jersey two sizes up reading the WMU depth chart aloud, **Nora** behind sunglasses with a camera bag, saying nothing, seeing everything. (Maggie and Connor are not here.) Nora's hug is quick and real. She looks at his face for the length of a shutter.
2. Jim: "How's the grip?" It is back. (`fatherSon` 6: he asks it gently, and looks at the hand while he asks.) Wes makes the fist and opens it. Jim nods the way he nods at an X-ray that is neither better nor worse.
3. **Dani,** on the 8-to-noon desk shift in the staff polo with his lanyard on, comes around the counter. She has been owing this for two weeks (digest thread #6): "Mrs. Kincaid. I got the sheets. The blue ones. I been sleeping on them like a person. So. Thank you. To your face." Ellen, who has taught for twenty-four years, knows exactly what a thank-you that size costs and receives it at exactly that size: "You're welcome, honey. Are they holding up?" Then Ellen sees the lanyard, and sees Wes see her see it, and says nothing, which in Ellen is a paragraph.
4. **Nora and Dani.** Nora takes the sunglasses off. "You're the one who heard the ringtone." "You're the tax." A pause in which two people decide. Nora: "He kept it?" (If `noraRingtoneKept`: Dani: "He said it stays. I tried." Nora looks at her brother for one second with an expression he has not seen since before. If not kept: Dani: "I changed it. Sorry. You're a marimba now." Nora: "Huh." No stat change; she paid that in E2.) Teddy, to Dani: "Do you know who Calbert Cheaney is?" "No." "*Wes.*" Dani asks Teddy to explain, and he does, and that is Ellen gone.
5. **The Castellanos.** A red F-150 with a cracked tail lens at the dock, and through the glass doors: **Ray Castellano**, forty-six, in a clean Carhartt and his good boots, carrying a foil pan of Nonna's lasagna like something that might spill, and **Little Ray** (12) carrying nothing. Denise is working; Gina has the baby sister. Dani did not ask them to come. Her whole body changes speed. "Dad. You didn't have to. It's gas." "I had gas."
6. Introductions. Ray's handshake is a steelworker's: brief, dry, and he looks at Wes's knuckle the way a man who has worked nineteen years around hands looks at a hand. He says nothing about it. "You're the one who carried the futon." "Yes, sir." "She said you were polite. She said it like a complaint."
7. The two fathers. It goes well for ninety seconds: Gary Works, South Bend tool-and-die, Jim's father's shop. Ray: "Nineteen years. January." He reports it like weather; that is where Dani gets it. And Jim, meaning well, a man who fixes things, in a lobby, with her standing there: **"I could make a call. There's a device plant up in Warsaw. I do a lot of work with their people. They're always after men who know metal."**
8. Hold the silence for a full paragraph. Ray's face does the thing a face does when it is being pitied by a man in a quarter-zip in front of his daughter and his son, and the pity is real, and the job might be real. Little Ray is looking at his father. Dani has stopped chewing ice. Ellen has seen it; Jim has not. Nora has. **Choice `e3c3_warsaw`.**
9. On every option Ray takes the card. "That's decent of you, Doc." He puts it in his shirt pocket and buttons the pocket. (The card is in play on every road; E8, "Ray's call.")
10. Out: Ellen, covering, to the room: "Is anybody feeding these children before this game?" Dani goes back behind the desk because she has an hour and forty minutes left and because it is a counter. She does not look at Wes. On the "Dad." road she looks at him once.

**Choice `e3c3_warsaw` (major ★ FORK 1).** Prompt: *"They're always after men who know metal."*
| Option | Tag | fx | Hint | Goes to |
|---|---|---|---|---|
| "Dad." | Push back | `dani.bond` +2 (cap 10), `dani.trust` +1, `fatherSon` −1, `wes.want` +1, flag `warsaw:'dad'`, `ray.respect` +2 | "Dani will remember that." | One word, level, the way Ellen says it. Jim stops. He looks at his son, then at Ray, and gets there. "I'm sorry. That was me being a surgeon in somebody's lobby." Ray: "It's all right, Doc." It isn't, and it is better than it was. → `tailgate_kyle` → **`ray_dock`** |
| Say nothing. Let the grown men handle it. | Stay quiet | `dani.bond` −2, `teo.bond` −1, flag `warsaw:'quiet'` | — | The fade. He is very good at it. Ray says thank you, twice, in a voice Dani has only heard on the phone with WorkOne. → `tailgate_kyle` → **`two_days`** |
| Say nothing here. Find Ray afterward, alone. | Later | `dani.trust` +2, `ray.respect` +3, flag `warsaw:'ray'` | — | He lets the lobby close over it and watches which door Ray uses. → `tailgate_kyle` → **`ray_dock`** (variant) |
`log`: "Two families in one lobby."

**Rule.** Jim is not a villain and the page must not make him one. He would be mortified if he saw it, and on one road he does. Ray is not a symbol; he is funny (one line: of the lasagna, "Your grandmother thinks they don't have food down here. She's seen the map.").
**Needle-drop.** "Glory Days" on the F-150's radio through the dock doors, cut when Ray kills the engine. (It is Dani's father's song; she hates it; E2.)

---

#### `tailgate_kyle` — "Catcher"
**Location:** The grass lots by Memorial Stadium · **Time:** Sat Sep 12 · 11:20 AM · **POV:** wes · **Heat:** 0
**Writer type:** FAMILY / CARMEL · **Target:** 1,100 words
**Purpose.** The Carmel diaspora arrives with a camera. The photograph that Caroline will see is taken here. `wes.exposure` gets its second door.

**Beats.**
1. The Odyssey's hatch as a buffet: Ellen's ham sandwiches in wax paper, the lasagna (Ray would not stay; Little Ray is here with a plate, on loan). The floor orbits: Sully teaching Teddy to hold a cornhole bag, Lincoln photographing a casserole, Isaiah and Teddy conducting a press conference. Jim and Teo discover they both know what a rotator cuff costs. Dani arrives at 12:04 off shift with the polo untucked and Ellen hands her a sandwich before she can say she ate.
2. Nora, alone with him for forty seconds at the bumper, photographing his hands on a cooler lid without asking. "Who are you down here?" (Her E2 question, out loud.) "Still working on it." "She's loud." "Yes." "I like her. Don't make it weird." She does not ask about anyone else and there is no one else to ask about; Caroline is not on this page or within a mile of it.
3. **Kyle Brandt.** From thirty yards, in a Carmel Baseball pullover, already two beers in: **"DUDE! CATCHER!"** A hug that lifts. He is cheerful, oblivious and loud. He is also the boy on whose phone Wes saw a photograph in April 2008, and he has never known what he was holding. Ellen's sandwich hand stops. Jim's does not; Jim is a surgeon.
4. Kyle wants a picture. He hands his Canon PowerShot to Juice. In the frame: Kyle, Wes, and Dani under Wes's arm in his lanyard, mid-laugh, because Kyle has pulled her in ("Is this the girlfriend? Get in here, girlfriend"); Ellen at the left edge, out of focus, looking at her son. Flash. (This is the photo. Describe it once, exactly; `cut_lecture` and `pyle_night` depend on it.)
5. Then, at the volume of a man in a parking lot: "Club tryouts are Monday, you should come catch, we need a— oh, dude, holy— you remember *Mahler?* He's *here.* I saw his little brother at the frat thing. Whatever happened with all that?" **Choice `e3c4_kyle`.**
   - Who is in earshot on every option: Ellen (her face); Jim (his stillness, which is Wes's stillness thirty-five years older); Dani, eight feet away with a sandwich (she hears a surname and files it; `dani.trust` 4 means she learns things by accident). **Nora is not in earshot**: Teddy has dragged her to see the Marching Hundred step off. That is the mercy, and Ellen arranged it with one sentence thirty seconds earlier ("Nora, take your brother to see the band").
6. Out on the drums. The game is a clause: IU 23, Western Michigan 19. Two and oh. Sully, in paint again, has an R this time; it is Lincoln.

**Choice `e3c4_kyle` (major).** Prompt: *"Whatever happened with all that?"*
| Option | Tag | fx | Hint | Result |
|---|---|---|---|---|
| Give him a job. "Kyle. Walk with me. Show me where club tryouts are." | Steer | `wes.exposure` +0, flag `e3kyle:'steered'` | — | The usefulness circuit, aimed at someone else. Kyle goes like a retriever. Out of earshot, level, no contractions: "I do not talk about that. You are a good guy. Do not make me ask twice." Kyle: "Dude. Yeah. Totally. My bad." He means it. He will also forget by Thursday. |
| "Good to see you, man. It's been a minute." Old times. | Old times | `wes.exposure` +2, flag `e3kyle:'oldtimes'`, flag `juiceHeardPsycho` ◆ | — | He lets Kyle be Kyle, because stopping him would be a scene. Kyle, to the tailgate at large: "This guy. Went full *psycho* on a kid junior year, never saw anything like it, and then, like, catches a two-hitter the next week—" He hadn't; he'd been off the team by then. Juice, holding the camera, takes his glasses out of his hoodie and puts them on. |
| Walk. "I'm going to get ice." | Walk away | `wes.want` −1, `fatherSon` +1, flag `e3kyle:'left'` | — | He leaves it in the grass. Jim steps into the space where his son was, with a surgeon's hand on Kyle's shoulder: "Kyle. How's your dad's knee?" It is the first time Wes has seen his father do it for him. He watches from the ice chest and does not know what to do with it. |
`log`: "IU 23, Western Michigan 19. A photograph."

**Phone (fb, 4:52 PM, on Wes's wall).** Kyle Brandt tagged a photo: **"CATCHER IS AT IU!!! (and has a GIRLFRIEND??)"** Tagged: Wes Kincaid, Dani Castellano. 31 likes by nine. Dani's comment: "objection. assumes facts not in evidence." Sully: "sustained." (The word *girlfriend* is on the record before either of them has said it. `dani_stopwatch` uses that.)
**Needle-drops.** "Party in the U.S.A." from a neighboring tailgate (the floor sings it, as in E2); the Marching Hundred.
**Real world.** Score and date only. Do not state a kickoff time (unverified).

---

#### ★1 BRANCH A — `ray_dock` — "Decent"
**Location:** The Briscoe loading dock · **Time:** Sat Sep 12 · 4:40 PM · **POV:** wes · **Heat:** 0
**Writer type:** FAMILY / DANI · **Target:** 700 words · **Plays if** `warsaw` is `'dad'` or `'ray'`
**Purpose.** A father and a boyfriend on the dock where the futon was. Ray gets to be a person with the last word.

**Beats.**
1. The F-150 idling. Ray has come back for Little Ray and is alone with the tailgate down, wiping the empty foil pan with a paper towel before he puts it in the truck, because it is Nonna's.
2. **If `warsaw:'dad'`:** Ray speaks first. "You said one word in there." "Yes, sir." "To your father. In front of people." "Yes, sir." Ray thinks about it. "My old man would've put me through a wall." A beat. "He'd have been wrong. I'm just telling you what it cost in my house." He holds out his hand. He looks at the knuckle again and this time says: "Take care of your hands, son. They're the only thing they can't lay off."
   **If `warsaw:'ray'`:** Wes speaks first, and it is the hardest sentence he says all episode because it is about his father: "Mr. Castellano. My dad meant it kindly. He shouldn't have done it in front of her. I should have said so in there and I didn't." Ray lets him stand in it. "Your dad's a good man. That's what makes it hard to take. A jagoff, I'd know what to do." Then: "You tell Dani you came out here?" "No, sir." "Don't." (He tells her himself, on the phone, Sunday. That is the trust.)
3. Both: Ray taps the buttoned pocket. "I might call. I might not. That's mine." "Yes, sir." "Warsaw's two hours from my kids." He says it to the truck.
4. Dani, in the dock door, off shift, has heard the last of it or all of it; do not say which. After the truck goes: on `'dad'` she hits him in the arm, hard. "Don't make it a thing." Then she gets under the arm she hit. On `'ray'` she says only: "What'd he say to you?" "That it's his." "Yeah. It is." She does not know yet what he said first.
5. Jim, at the Odyssey, before they leave (one exchange, `'dad'` only): "You were right. I heard it when you said it. I'd have heard it in the car, about Martinsville." "I know." "You sounded like your mother." "I know that too." (`fatherSon` returns the point in E4 if he keeps the seminar honest; not here.)

---

#### ★1 BRANCH B — `two_days` — "A Lamp"
**Location:** Briscoe 4; the stairs; the Center Desk · **Time:** Sat Sep 12, 9 PM → Mon Sep 14, 7:50 PM · **POV:** wes · **Heat:** 0
**Writer type:** FAMILY / DANI · **Target:** 800 words · **Plays if** `warsaw:'quiet'`
**Purpose.** What the fade costs when someone was counting on him not to. Dani's silence is not a punishment; it is her deciding.

**Beats.**
1. Saturday night her door on five does not open. Her Razr goes to voicemail, which is her saying "Dani. Talk." Sunday she is at the desk and slides the binder toward a stranger with her whole attention. He gets a peppermint pushed across the counter with one finger, like a chip she is folding.
2. Sunday, the stairs, **Teo**, who was raised in the same weather: "You know what you did?" "I didn't do anything." "Yeah. That." He sits a step above Wes, which he never does. "Her dad said thank you to your dad. Twice. You know what that sounds like in a house up there? My pops said thank you to a foreman once. I was nine. I still got it." A beat. "I'm not mad. I just thought you were the guy who moves the couch."
3. She is not in the lounge for the VMAs (`vmas_lounge` reads the flag). Wes watches Kanye take a microphone from a girl and does not find it as funny as the room does.
4. Monday, 7:50 PM, ten minutes before her shift ends. He waits at the end of the counter and does not lean on it. She finishes a sign-in. Then, to the binder: "He practiced it in the truck, you know that? The lasagna thing. Ninety miles, he practiced a joke." Now to him: "And your dad hands him a job like a twenty, and my little brother's standing there, and you. *You.* I told you I'm not a lamp. I didn't know I had to tell you not to be one."
5. He does not say he's sorry in a way that asks her to make it all right. Write one true sentence for him and stop: "I saw it happen and I let it." She looks at him a long time. "Yeah. Okay. That's the right answer and I'm still mad." She checks the clock. "I'm done being mad at eight. It's seven fifty-four. Stand there."
6. He stands there. At eight she takes the lanyard off, looks at it, and puts it back on.

**Carry.** `dani.bond` net −2 from the fork; `dani.trust` +1 here for the true sentence. On this road the photo of Saturday is the last happy image for two days, and that is the one Caroline sees.

---

#### `vmas_lounge` — "Imma Let You Finish"
**Location:** Briscoe 4 lounge · **Time:** Sun Sep 13 · 8:55 PM · **POV:** wes · **Heat:** 0
**Writer type:** FLOOR ENSEMBLE · **Target:** 1,100 words
**Purpose.** The floor as a family on a Sunday night, one real event on the caged TV, and four phones. The rush stories get their second beats. Two things arrive on Facebook that Wes cannot un-see.

**Beats.**
1. Sunday call first, compressed (they were all here yesterday): Teddy only, on speaker, to correct Lincoln's understanding of a "down" and to read Isaiah the box score. Ellen, in the background: "Tell him I liked her." Nobody says which her. There is one.
2. The couches. People's couch: Naveen, Isaiah, Teo, Sully. University's couch: Tanner, alone on it, still stung, with yesterday's march on Washington open on his laptop ("That's a hundred thousand people asking questions, Naveen." "That's a hundred thousand people and one question, and it's 'where's the birth certificate.'" "*Some* of them."). Juice on the floor with index cards and a new, even patience: quiz two was a ninety-one. "It's not cheating. It's punctuality." Nobody asks what he means. Wes knows; so does the player.
3. **Isaiah** has a manila packet on his knee and a pen, and he is filling it out during commercials: *Indiana University Athletics, Walk-On Candidate Information.* "Compliance wants it by the twenty-fifth." He has announced two-a-days: 5:15 and nine at night, "three weeks out." When Wes glances over, Isaiah turns the page face down on his knee, smiling, the way you cover a hand at euchre. (Plant for the tag. Do not show a question.)
4. **Dani** (if `warsaw` ≠ `'quiet'`): on the arm of the people's couch with a cup of ice, scoring the red carpet like a cross-examination. She has made mock trial ("I objected to a junior. *Sustained.* He looked at me like I keyed his car."). If `'quiet'`: her spot on the arm is empty and Sully looks at it and then at Wes and for once says nothing.
5. **The show** (real; on the TV only; what the public record shows). Taylor Swift wins Best Female Video for "You Belong With Me." Kanye West takes the microphone: "Yo, Taylor, I'm really happy for you, I'ma let you finish, but Beyoncé had one of the best videos of all time." The cutaway to Beyoncé's face. The lounge:
   - Sully stands up on the couch. Tanner, who has found a consensus at last: "*Thank* you. That's a man who wasn't raised."
   - Lincoln, writing fast: "He interrupted a small blonde woman at an award. This is the worst thing an American can do?" Naveen: "This week." "*Strong audience.*"
   - Isaiah, mild: "He's wrong and he's not wrong. Don't write that down."
   - Wes's line, one, dry (history as deflection; `historyBanter`): "Second time in five days somebody's stood up in the middle of a speech. At least this one let her keep the microphone eventually."
   - Later Beyoncé gives Taylor her moment back; the room quiets for it. Teo: "*That's* how you do it." Jay-Z and Alicia Keys close the show with a song nobody here has by heart yet.
6. **By midnight, the phones.** Statuses (fb overlay): "Imma let you finish" in eleven variations; Sully's is about the dining hall. Then two items for Wes alone:
   - Under Kyle's photo, a new comment, 11:26 PM: **Cole Mahler: small world.** Two words. Kyle has liked it. Wes reads it. Tell #1 only: he stops moving. `wes.temper` +1, `wes.exposure` +1 (silent set). He does not delete, untag or answer; there is no choice here, because there is no good one and the player should sit in that.
   - A friend request: **Whitney Blanton.** No message. Mutual friends: 3. **Choice `e3m2_request`.**
7. Out: Isaiah's prayer through the wall at lights-out, by name: Teddy, Dani, "and bless my roommate, who's got a look on him tonight like a man reading his own mail." Wes, in the top bunk: "I'm fine." "Didn't say you weren't. Said bless you."

**Choice `e3m2_request` (minor, phone).** Prompt: *Whitney Blanton wants to be your friend.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Confirm. | Accept | `whitney.interest` +1, flag `whitneyFriend` | She has his wall, his tags and his 317 friends. She says nothing, ever, on the wall. She "likes" Kyle's photo at 12:02 a.m. |
| Ignore. | Ignore | `whitney.interest` +1 | "Well," Whitney will say on Monday, to nobody, "*apparently.*" Being declined interests her more than being accepted would have. |
| Leave it sitting there. | Leave | — | It sits. In 2009 a pending request still shows her his network-visible photos. She has what she needs either way. |
(All three roads lead to `cut_lecture`: the photo is visible to the Indiana network by default. Do not let this choice feel like it could have prevented anything.)

**Phone (sms, CORRECTIONS DESK, 11:58 PM).** "Correction: This desk forecast at 9:00 p.m. that nothing newsworthy would occur on basic cable. The desk regrets the error, and the manners." (She watched it in Read. She has not seen the photo yet. This is the last easy one.)
**Needle-drops.** "You Belong With Me" (on the broadcast); "Single Ladies" (the nominee clip); "Empire State of Mind" (the closing performance, on the TV; first time anyone here hears it).
**Real world.** 2009 MTV VMAs, Sun Sep 13; quote Kanye West's line as broadcast and nothing else. No invented conduct for anyone on the screen.

---

### ACT TWO — ROUNDS

---

#### `cut_lecture` — "Apparently" (cutaway) · **TIER-1** (Whitney POV; seeding only)
**Location:** The accounting lecture hall, old Kelley building · **Time:** Mon Sep 14 · 9:02 AM · **POV:** whitney · **Heat:** 0
**Writer type:** CAROLINE'S GIRLS · **Target:** 550 words
**Purpose.** The first scene from inside Whitney Blanton. She is not a villain; she is a girl who was raised on a one-vote loss and who cannot afford to be wrong about where anyone's soft place is. She finds one where she did not expect it. **She does nothing with it.** (DECISIONS: quiet seeding; nothing happens with Wes in S1.)

**Beats.**
1. Her notes, in three colors, already headed and dated before the professor arrives. The monogrammed legal pad. She is good at this class and means it. One sentence of the thing under the floor: she checked her bank balance on the BlackBerry at 8:40 and has decided not to think about it until Thursday.
2. Two rows down and four seats over: Caroline Whitlock, Barbour on the seat back, four newspapers and a fifth. Three rows behind Caroline, on the aisle by the door: the boy with the surname. Whitney has watched Caroline not turn around to look at him for two weeks. It takes effort not to turn around. Whitney knows; she was raised by a woman who has not turned around since 1984.
3. Whitney has the photo up on her laptop. She found it at 12:02 a.m. (the request, the tag, the network). She does it lightly, as a kindness, leaning down over the seat back: "Caro. Isn't this your Kincaid? At the game. She's *darling.* Is that his mother?"
4. What Whitney records (this is the scene): Caroline looks for exactly one second. She does not look at the girl. **She looks at the mother at the edge of the frame**, and then at the lanyard. Her left cheek goes in. "He isn't my anything, Whitney. He's in my row." "He's three rows *behind* your row." "Then he's in my building." The silver voice, perfect. And then Caroline, who never asks Whitney for anything: "When was that posted?" "Saturday. Four fifty-two." "Hm."
5. Whitney sits back. She had expected to find it on the Zeta porch. She uncaps the green pen and, in the margin of *Debits and Credits*, writes one capital letter and a small check mark, and caps the pen. She does not keep a diary. Diaries get found.
6. The professor says accounting is the language of business. Behind them a boy in a Carmel Baseball shirt is looking at the back of Caroline's head like a man reading a sign from too far away. Whitney notes that too. She is not sure yet what any of it is for. She was taught you do not need to know what a thing is for in order to keep it.

**Rules.** No inner cruelty; no plan. Her mother is one clause. Never state what the letter is. Never use the words "soft spot." The player should close this scene liking her 10% more than they wanted to.
**Phone (sms, owner: wes, CORRECTIONS DESK, Mon 11:41 PM), shown as the scene's last block, over black.** "Correction: This desk's file on Mr. Kincaid listed his affiliations as 'none declared.' The file has been updated from a photograph. We regret the omission, which was his." (**Leak one.** He reads it in the top bunk. He cannot answer. He reads "which was his" three times. One line of his POV under the overlay is permitted: *He had not omitted anything. He had not been asked.* Then: *She had made the rule about asking.*)

---

#### `chem_pulse` — "Fifty-Eight"
**Location:** Outside the Chemistry Building, Third Street side · **Time:** Tue Sep 15 · 4:10 PM · **POV:** wes · **Heat:** 0
**Writer type:** FLOOR / CARMEL · **Target:** 1,000 words
**Purpose.** Hannah Reyes, in person, for the first time in the series. Juice falls in love in arithmetic. Fluency: she knows him the way you know a staircase in the dark, and it is restful, and that is the danger of it.

**Beats.**
1. Wes is here because Juice left his goggles on the floor's couch and has C117 lab at 1:25 and texted in a panic; Wes is late with them by three hours and Juice has already borrowed a pair. Usefulness, slightly failed.
2. Juice comes down the steps talking to himself in probabilities, and beside him, in running shoes and a nursing-school quarter-zip, laughing at something he did not mean as a joke, is **Hannah**. Juice has been her bench partner for two weeks and has not connected "Hannah from Carmel" with anything. He introduces her to Wes. "This is Hannah. She titrates like a *surgeon.*"
3. Hannah does not say hello. She takes Wes's left wrist, two fingers, and looks at the second hand of **his** watch, on his right. Fifteen seconds. Juice's face. "Fifty-eight. You're sleeping. Some." "Some." "Hi." "Hi." (She has done this since sophomore fall. Give it no gloss.)
4. Three minutes of the fluent thing. She has a flu-clinic shift at five at the Health Center. She runs at six. She is "really good," and it is true, and she watches him check whether it is true. She mentions, lightly, a junior who rides for a Little 500 team and thinks a bike is a lifestyle (**Marcus**; name him once). Juice, behind them, recalculates.
5. "I saw the picture." Not the Saturday one: the euchre one, in Forest, two weeks ago, and now the Saturday one too. "She's got your lanyard and your mother at the same tailgate. That's fast for you." **Choice `e3m3_pulse`.**
6. The thing she came down the steps to say, and says last, eyes on the street: "Cole's here. McNutt. You know that." "I know." (If `e3cole:'brother'`: "And you asked about Grant. In front of people. Carmel knew by dinner. Wes." Just his name, at normal volume: the thing that works on him. "I meant it." "I know you meant it. That's not the same as it being yours to ask.") She does not say more. She is the only person at IU who could, and she is choosing to be eighteen.
7. Her clinic partner: "There's a girl I work with. Ruth Ann. She asked me yesterday why somebody would be that careful all the time. I didn't know she meant you until she described how you sit." A small smile. "I told her it's because you're kind. That's true. I left it there."
8. She goes. Juice, watching her cross Third: "Probability she notices me: low. Probability I survive her noticing me: lower. Expected value—" He stops. "Wait. *Carmel* Hannah. *Your* Hannah." "She's not mine." "That makes it worse. That makes the math so much worse." He takes his glasses off, cleans them, puts them on. "I'm still doing it."

**Choice `e3m3_pulse` (minor).** Prompt: *"That's fast for you."*
| Option | Tag | fx | Result |
|---|---|---|---|
| "It is. I like it." | Truth | `hannah.bond` +1, `wes.want` +1 | "Good." She means it, and it costs her about four percent, and he sees the four percent. "Don't apologize with your face. I left *you*, remember." |
| "It's not like that." | Deflect | `hannah.bond` −1 | "Wes. I've met your face." |
| "What's she like, from the picture?" | Question back | — | "Loud. Happy. Like somebody who'd tell you to your face." A beat. "You answered a question with a question. You're hiding something from *her*, not me. I'm retired." |

**Needle-drop.** None. A bus. Juice humming "Down" without knowing it.
**Rule.** Hannah knows everything about April 2008 and says none of it. No one says "Nora." No one says what Grant did.

---

#### `pyle_night` — "Things in a Case" · **TIER-1**
**Location:** The lobby of Ernie Pyle Hall; then Seventh Street · **Time:** Tue Sep 15 · 9:20 PM · **POV:** wes · **Heat:** 0 (charge: high)
**Writer type:** LEAD-BANTER · **Target:** 2,000 words
**Purpose.** E3's hour-long argument (E2's was the public option). She has been inside a newsroom for five days and is lit from within; she has also seen a photograph. She summons him to her new world and, in the first minute, says one accurate, cruel thing about his. Then they fight about the only subject she holds sacred, and he gets to be a historian in front of a dead reporter's typewriter.

**Phone (sms, CORRECTIONS DESK, 8:47 PM).** "Correction: Mr. Kincaid stated on Sept. 3 that Ernie Pyle's effects were 'in a case in there, I think.' The case exists. The 'I think' was carrying a great deal. The building is open until ten." (An invitation with a time stamp. It is on the record. He goes.)

**Beats.**
1. He comes in by the door he held. (`e3door:'followed'`: "You've been here." "Eight feet of it." / `'held'`: "You never came in." "You said hold it. You didn't say come in." She stops. "No. I didn't. I noticed that at the corkboard." It is the nearest thing to thanks she has. / `'asked'`: "I used your verb." "It was yours." "It was mine until you made me say it out loud. Now it's on file.")
2. She is sitting on the lobby bench with the reporter's pad, in a sweater, **no pearls** (as in Wells). Through the glass behind her the newsroom is lit and half-empty and somebody's radio is on. She does not take him in there. That room is hers and it is nine days old.
3. **Leak two, inside ninety seconds.** She is not looking at him; she is squaring the pad to the bench edge. "I gather it was quite a weekend. Whitney gathers. I'm downstream." "It was a tailgate." "It was a *photograph* of a tailgate; I have no idea what the tailgate was." And then the hinge, light as anything: **"She wears your lanyard like a campaign medal. I do hope someone's told her what Kelley's placement rate is this year."**
   It is accurate. It is aimed at a girl on work-study. She hears it land and the cheek goes in hard enough to see. (Leads §9: every cruel line is accurate and costs her on camera inside the scene.) **Choice `e3m4_leak`.**
4. On every option she ends it the same way: "I'm not doing anything, Kincaid. I'm being accurate." And he sees her hear herself. She gets up and walks to the case so that her back is to him. That is the cost, paid standing up.
5. **The case.** Keep the contents generic and few (unverified; bible §10.22): a photograph of a small man in a knit cap; a typed column under glass; a portable typewriter. Wes gives her Pyle in four sentences and she lets him, because it is the first thing all night that is his: Dana, Indiana; edited the *Daily Student* and left IU a semester short; wrote about the men who carried the rifles instead of the men who moved the pins; killed by a machine gun on Ie Shima, April 18, 1945. "He wrote one about a dead captain. The men come up one at a time in the dark to say goodbye to him. There isn't an adjective in it." She is looking at the typewriter. "Mine's a Royal," she says, to the glass, and does not explain that she owns a typewriter. He keeps it. (He does not know it is on her desk where a mirror should be. The player does.)
6. **The argument.** She turns around with the BlackBerry already out. Yesterday afternoon, in off-the-record chatter before a network interview, the President called Kanye West a jackass. A reporter from another network put it on Twitter. The network has apologized. She is incandescent, and not at the President:
   - "He said *off the record.* They agreed. And somebody typed it with his thumbs because it was *fun.*" She cannot stand still. "Do you know what that does? Every person who was ever going to tell a reporter one true thing just watched that and closed the door."
   - Wes, who cannot leave a clean target alone: "He's the President. He called a man a jackass in a room full of microphones." "*After the terms were set.*" **Choice `e3c5_jackass`.**
   - Whatever he picks, the fight runs twenty minutes of story time and she makes him defend it until she is bored, which she is not. Key exchanges to use: her "A source isn't a person you like. It's a person you *promised.*" His "You're describing a priest." Her "I'm describing a profession. Priests have better hours." His history: the press corps that never photographed a wheelchair; "they kept bigger things than 'jackass' off the record, and you'd have written the editorial against it." Her, stopped for a full second: "That's a different argument and it's a better one and I'm not having it tonight." The headline, when he lands one: "Area Man Finds Loophole In Seventh Commandment." "That's adultery." "*I know what it is, Kincaid.*" (The honk, once, in a marble lobby, and her hand over her mouth, and a copy editor's head appearing in the newsroom window. First honk of the episode; spend it here.)
7. **[SEALED-adjacent; room only]** Do not let the narration explain why this subject is hers. Her ethic is public canon (leads §2.9). The scene must read as a girl nine days into a vocation. No pause before the phrase that the prose remarks on; no "something older than the argument." If a writer is tempted to add a look, cut it.
8. Ten o'clock; a custodian with keys. On Seventh Street, walking, the foot of air between a sleeve and an arm:
   - He asks the only thing he is allowed to: "Is it on the record that you went in?" "It's on *a* record. They've given me a brief. Flu clinics. Three paragraphs, no name on it." "No name." "Nobody gets a name on a brief, Kincaid. I checked. I was prepared to be offended." A beat. "Nobody looked up when I walked in. Nine people. I've never been in a room where nobody looked up." She does not say what that was like. (That is his question to ask or not on night three.)
   - He does not raise the Monday text. She does not raise it. It walks between them. At the news box she stops. "It's night." (His line.) "It is." "I haven't decided." "Okay." (The one that pulls up a chair.) She looks at the chair. "Not tonight. I've had a great many opinions and I'd ask something I'd have to pay for." "Is there a—" "Obviously."
9. "Kincaid." "Whitlock." She goes toward Read. He stands by the box. From a second-floor window in the next building, a song that came out today.

**Choice `e3m4_leak` (minor).** Prompt: *"…what Kelley's placement rate is this year."*
| Option | Tag | fx | Result |
|---|---|---|---|
| "That's the second time you've told me something about her. I've never said her name to you." | Name it | `caroline.tension` +1, flag `leak:'named'` | A full second. "Her name is on a tag in a photograph. I can read." "I know you can." "Then we're agreed that I can read." He lets her have it. They both know what he let her have. |
| "Okay." | Let it pass | `caroline.trust` +1, flag `leak:'passed'` | The surrender one, which she has not heard before. She looks up, sharply, as if he had raised his voice. "Don't do that." "Do what?" "Be *kind* about it." |
| "This is very Schleswig-Holstein of you." | History | `caroline.bond` +1, flag `leak:'history'` | "I beg your pardon?" "Only three people ever understood what the fight was about. One died, one went mad, and one forgot." The cheek lets go by a millimeter. "Which am I." "You're the one who remembers and says she forgot." "Palmerston. You're misquoting *Palmerston* at me in a public building." |

**Choice `e3c5_jackass` (major, hidden ◆; no hints).** Prompt: *"After the terms were set."*
| Option | Tag | fx | Result |
|---|---|---|---|
| "There's no off the record for a President. He works for the people in the room." | Push back | `caroline.tension` +1, `wes.politics` −1, flag `jackass:'public'` | The best fight. "So nobody with power may ever say a true thing quietly." "Not to a press pool." "Then they'll only say false ones loudly, and you'll have built that." She writes one word on the pad. He cannot read it upside down. |
| "A deal's a deal. Off means off. Doesn't matter who's talking." | Agree | `caroline.trust` +1, flag `jackass:'deal'` | She had her next three sentences loaded and has nowhere to put them. "Yes," she says. "It doesn't." Quieter: "People think it's a courtesy. It's the whole building." She looks at him as though he had handed her something across a table without being asked for it. |
| "They've kept bigger things than 'jackass.' A wheelchair, for twelve years. Was that right?" | History | `caroline.tension` +1, `caroline.bond` +1, flag `jackass:'history'`, `historyBanter` | The second-order fight: when does a promise to a source become a lie to a reader? She has no answer and says "I haven't decided" and for once it is literally true. She will still be arguing it in a post in October. |
Caroline notes which (◆): it sets the opening position of the E7 porch fight (whether he once said, in a marble lobby, that off means off).
`log`: "Argued about the record in a dead reporter's lobby."

**Needle-drop.** "Pursuit of Happiness" (Kid Cudi; *Man on the Moon* released Sep 15, 2009) from a window on Seventh.
**Real world.** The "jackass" remark (Mon Sep 14) and its publication on Twitter are public record; keep to the three facts in beat 6, name no journalist, invent nothing. Pyle's biography is public record. **Verify before drafting:** the day of the remark; that the lobby is open at 9 p.m.; what a 2009 visitor could see in the building.

---

#### `porch_rounds` — "Monroe Land Surveying"
**Location:** The Phi Lambda Nu house, porch and side yard · **Time:** Thu Sep 17 · 6:30 PM · **POV:** wes · **Heat:** 0
**Writer type:** GREEK / LAMBDA NU · **Target:** 1,300 words
**Purpose.** The house as a place: the porch, the radiators, the piano nobody can play, the dog. Rush as a series of dinners. A man with a tripod. A man who is not eating.

**Beats.**
1. (If `pokerNight`, open with one paragraph in the past tense: last night he crossed Jordan on Juice's relayed invitation, lost eleven dollars, was called "honest man" four times, used the first-floor bathroom, and noticed that Cole Mahler stood by the main stairs all night and never sat. Reid, on Zeta's porch, of the house across the street: "My dad keeps asking what they owe. Like I'd know. Do *you* know?" "No." It was true. If `!pokerNight`, open on the spaghetti.)
2. Lambda Nu's rush dinner is spaghetti from a pot the size of a font, on the porch, plates on knees. The rushees from the floor: Wes, Sully, Lincoln, Teo. (Juice and Tanner are across the street tonight; you can see Zeta's tent lights. Tanner waves. It is the last uncomplicated wave of the season.) Colin gives the tour as a lecture with footnotes: the knocking radiators ("Morse; we've never decoded it"), the grand piano, the 1994 Little 500 trophy, a composite wall with a pale rectangle where one was stolen in the nineties.
3. **Rhett** and **Lincoln**: Rhett has found out about the open mic. "Darling, I'm bringing the entire house. We'll be a *wall* of support. We'll be unbearable." Lincoln writes it down as a threat.
4. **Brick** and **Sully**: Brick has Sully carrying a keg up the porch steps "for form." Sully, loose and loud, a half-second slow on the top step in a way only Wes clocks (the bottle; say nothing). Brick, affectionate: "This one's gonna be my favorite. I can tell. You, I'm gonna love to death." Sully: "Coach." The whistle. Laughter.
5. **Drew** and **Teo**, at the rail, apart: Drew has a spreadsheet printed. "Six-fifty. There's a payment plan nobody uses because nobody asks. I'm telling you it exists." Teo: "Why are you telling me?" "Because you asked what it cost, and you were the only one all day who wanted the answer." Teo folds the sheet in four. (Sets E4's dues fork with dignity.)
6. **The surveyor.** In the side yard between the house and the lot line: a man in a hi-vis vest with a tripod and a rod, shooting toward Jordan. A truck at the curb: **MONROE LAND SURVEYING†**. Nobody ordered a survey. Colin goes very still for a pedant. Sully, who has been waiting his whole life for this, has the garden hose. **Choice `e3m5_surveyor`.**
7. **Tack.** The pot goes around twice. Tack is on the rail with a coffee. He does not take a plate. "Ate earlier." At the Meadow on Friday he had seeds. On the walk-through, Wes passed the bunker door: gray T-shirts folded into squares, a Razr with a taped battery, a hot plate, and on the shelf a single blue box of the pledges' Easy Mac with a name in Sharpie that was not his. Wes notices the way he notices coffee orders. He does not act tonight. (Plant for ★2; the choice is Monday.)
8. Tack, when the others go in, not looking at him: "You sat with your back to the post all through supper." "It's a good post." "Mm. Everybody in this house is scared of the wrong thing." He spits a shell. "Who was the boy in the green tent?" "Somebody from home." "That's twice you've said that to somebody today, I'd bet." It is twice. Wes says nothing. Tack nods as if that were an answer, which from Tack it is.
9. Out on the yellow bulb coming on, and across Jordan, Zeta's floodlights, which are on a timer.

**Choice `e3m5_surveyor` (minor, hidden ◆).** Prompt: *Sully has the hose.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Let Sully run him off. Help. | Chase | `sully.bond` +2, `tack.bond` +0 | Glorious. A grown man in a vest sprinting for a truck, a tripod abandoned and returned, with ceremony, by Lincoln. Brick laughs until he has to sit. Nobody learns anything. |
| Walk over first. "Evening. Who's the client?" Take his card. | Card | `lot.odds` +1, `colin.bond` +1, flag `surveyorCard` | The man is just a man named Dale† doing a job. The card is a card. The work order on his clipboard has a client line: **ZX Housing Corp. of Indiana†.** Wes reads it upside down, the way he read a correction in a parking lot. He gives the card to Colin. Colin puts it in the pocket with the paperback and says "Thank you," twice. *Then* Sully gets him with the hose. |
(Pays E4: Drew's numbers land on a house that either has the card or doesn't.)

**Needle-drops.** Dwight Yoakam, "Guitars, Cadillacs," from the bunker's clock radio; Springsteen's "Youngstown" from Colin's room upstairs.
**New †:** Monroe Land Surveying; Dale; ZX Housing Corp. of Indiana (Zeta's alumni housing corporation; not a Halloran entity; JRD Holdings does not exist until late October).

---

#### `dani_stopwatch` — "Fifty-Five Minutes" · **TIER-1** (the romance scene; heat 5)
**Location:** Wes and Isaiah's room, Briscoe 4 · **Time:** Fri Sep 18 · 9:02 PM · **POV:** wes · **Heat:** 5
**Writer type:** ROMANCE (literary-raw) · **Target:** 2,400 words
**Purpose (§4.1: "Being asked").** In E2 he was careful and she let him. Tonight she asks him not to be. He does not know what to do with being asked, and then he does. The discovery under the scene, which he does not put into words and the prose must not either: being entirely in his body, at her request, with her laughing, is **loud**. It is nothing like the quiet. He has believed for seventeen months they were the same room.

**Register (DECISIONS).** Plain anatomical words; no euphemism; no purple. **No verbal permission ritual.** Her wanting is in what she says and does and asks for; his is in what his hands do when he stops supervising them. Mess and comedy are welcome. **Fully dramatized, start to finish: there is no "for an hour they…" in this scene.** The only compression allowed is the first four minutes of kissing at the door, as a bridge. Both are eighteen and the page has said so (E2); one line re-anchors it (her FAFSA joke).
**The watch stays on his wrist the entire scene.** It must never come off in a bed. (Tell #6 is reserved.) She uses her Razr as the stopwatch.

**Beats.**
1. Isaiah, at the door with two basketballs: "Nine to ten. Fifty-five minutes with the walk. I am not going to knock when I come back. I am going to *announce.* From the stairs. Like a train." He passes Dani in the hall. "Counselor." "Deacon."
2. She comes in already talking, shuts the door with her back, and sets a timer on the Razr and stands it on his desk against the lamp. "Fifty-three. He took two saying goodbye." Fork-aware opening, one line each:
   - `warsaw:'dad'`: "You said *Dad* like a judge. I been thinking about it for six days. Come here."
   - `warsaw:'ray'`: "My father called me Sunday. You went out to the *truck?* You didn't tell me. Who does that. Come here."
   - `warsaw:'quiet'`: "I was mad at you until eight o'clock Monday. I checked, I'm still done. Come here."
   Then Kyle's caption: "Also I'm apparently your girlfriend on the internet. We're gonna talk about that. After."
3. **The room is the comedy.** His bed is the top bunk, twenty-eight inches under the ceiling tile. Isaiah's father, in a 1986 practice shirt, is on the wall at eye level. Dani looks at Reggie Booker. "Sir." She turns the desk lamp so the photo is in shadow, not the photo. They try the bunk: her head hits the tile; he gets a knee in the rail. She is laughing into his neck. He pulls the comforter and both pillows down onto the carpet squares with one arm, her on the other, and that is the first thing he has done tonight without thinking, and she notices.
4. Clothes. Hers come off the way she does everything, on her count. She gets his shirt over his head and leaves his arms in it for a second because she can. His hands, when they are free, do what they did on the 29th: they ask. Flat palms, open, slow, where he can see them. He is good at this. He is so careful it is almost a wall.
5. **The turn.** She is under him on the comforter with his mouth on her breast and his hand between her legs, and it is good, and she takes his wrist and stops it. Not unkind. Looking right at him. "Hey. Carmel. You're doing the thing." "What thing." "The thing where you're in here with a clipboard. You touch me like I'm somebody's grandmother's good plates." A breath. "I'm not asking you to be nice to me. Everybody's nice to me, I work a *desk.* I'm asking you to want something. Out loud. With your hands." And the line: **"You're not gonna break me, Carmel."** Then, because she is who she is, specifics, as a list, on her fingers: she wants his weight; she wants him to hold her wrists; she wants him to stop slowing down every time she makes a noise. "If I don't like something you'll know, 'cause I'll say *ow, jagoff.* That's the whole system. I got a FAFSA PIN and a job, I can run a system."
6. Give his reaction a full paragraph of body before any speech: the open left hand on the carpet; the thing in his chest that is not fear of her and is fear of *him*; and under it, appallingly, the fact that he is harder than he has been all night. **Choice `e3m6_asked`.**
7. **He does it.** All three options arrive here. Write it straight through, plainly, in order:
   - His hand closes around both her wrists above her head, on the comforter. One hand does it. She tests it, a real pull, and it holds, and the sound she makes is the one he used to slow down for. He doesn't.
   - He puts his weight on her. She wraps her legs around his back and says, "*There* he is."
   - The condom is from the box marked DANI - DON'T; she brought two in the pocket of the track shirt; he gets it on one-handed, badly, and she laughs at him and he lets her.
   - He is inside her and not careful. Say what his hips are doing. Say that her heels are on the backs of his thighs and that she is telling him *harder* and that he does that, and that the carpet squares are burning his knees and one of Isaiah's shoes is under his shin. She talks the whole time; he has gone quiet, and **she checks it**: "Hey. Still you?" "Still me." "Okay. *Don't stop.*" (That exchange is not a consent beat; it is her noticing his silence and him discovering he can answer from inside it.)
   - She gets a hand loose because he lets her and puts it between them and comes with her teeth in his shoulder, loud enough that somebody in the next room turns Drake up. He comes about ten seconds after, with his face in her hair and his hand still on her other wrist, and for those ten seconds there is nothing in him that is watching.
8. **After.** The Razr: 31:40. He rolls off and lies on the carpet looking at the underside of his own bunk. His hands are shaking, slightly; he puts them flat on his chest. She is wrecked and delighted and up on one elbow. "*There* you are. Where've you been?" He takes it as a real question. "Supervising." "Yeah. Fire that guy."
   - She sees the hands. She does not ask. She takes the right one and kisses the sunk knuckle (E2's gesture; it is hers now) and then bites it, lightly, which is new.
   - There are red marks on her wrists. He sees them and goes still (tell #1; nothing further). She follows his eyes. "Oh my God. *No.* Look at me. I asked. It's a hickey for my arms. I'm gonna show Kristen." "Please don't show Kristen." "I'm absolutely gonna show Kristen."
   - One line, his, interior, and no more: *It had been loud. He kept coming back to that. It had been so loud.*
9. Pillow talk on a floor, 22:00 on the clock. Mock trial (she is second chair on a fake murder; "I got a guy named Brantley for a partner, he says *whom*"). Her dad: on every road she says the buttoned pocket is still buttoned. Then she picks his phone up off the desk, looks at Kyle's caption, and puts it face-down on his sternum. **"So. Counselor wants it on the record. What are we?"** **Choice `e3c6_whatarewe`.**
10. 04:00. She dresses in the order she undressed. She does not do sleepovers and there is nowhere to sleep. She fixes the lamp so Reggie is in the light again. "Thanks for your patience, sir." From the stairwell, a voice like a conductor: "*BOOKER, ARRIVING, TRACK FOUR.*" She opens the door on him. "Deacon." "Counselor. I'm gonna need y'all to open a window."
11. Last beat: Isaiah, toweling his head, looks at the comforter on the floor and at Wes, and then sits down on the bottom bunk a little too carefully and waits a three-count that is a five-count before he bends to untie his shoes. Wes is looking at his own hands and misses it. (The player does not.)

**Choice `e3m6_asked` (minor).** Prompt: *"You're not gonna break me, Carmel."*
| Option | Tag | fx | Result |
|---|---|---|---|
| Take her wrists. | Do it | `dani.bond` +1 | He doesn't say anything. He does the first thing on her list. Her eyes go wide and then very pleased. |
| "I don't know how to do that." | Truth | `dani.trust` +2, flag `saidDontKnow` | "…Like, mechanically?" "Like I've never let myself." She looks at him for a second with no joke in it at all. "Okay. Then I'll teach you. It's not a deposition." She puts his hand around her wrists herself. |
| "Show me." | Follow | `dani.trust` +1, `dani.bond` +1 | "I *just* did a whole list." "Show me the first one." She does. He's a fast study. "Oh, you're a *catcher*-catcher," she says, about nothing baseball. |

**Choice `e3c6_whatarewe` (major).** Prompt: *"What are we?"*
| Option | Tag | fx | Hint | Result |
|---|---|---|---|---|
| "What do you want us to be?" | Ask | `wes.asks` +1, `dani.trust` +2, flag `daniDefined:'asked'` | "Dani will remember that." | She had a joke ready and it isn't needed. "…Huh. Nobody asks me that. They tell me, and then I argue." She thinks, honestly, chewing ice that isn't there. "I want you to be mine till it isn't fun. And I want to be told first. Not by a photo." "Okay." "That better be the good one." "It's the good one." (This is the first quiet link in the chain that ends on a loading dock: *you're the only person who ever asked me what I wanted.*) |
| "Kyle already told everybody. I'm fine with what he said." | Yes | `dani.bond` +1 (cap 10), flag `daniDefined:'yes'` | — | "*Fine with.* Wow. Sweep a girl off her feet." But she is grinning. "Okay, boyfriend. You're on the desk schedule now. I own your Saturdays." |
| "I don't know yet. I know I'm here." | Honest | `dani.trust` +1, flag `daniDefined:'honest'` | — | She studies him the way she studies a hand of euchre. "That's a real answer. I hate it a little." "I know." "No, it's—I'd rather have that than a nice one." She takes the phone back off his chest. "I'm leaving the caption up, though." |
| "Do we have to call it something?" | Deflect | `dani.trust` −2, `dani.bond` −1, flag `daniDefined:'unnamed'` | — | The weather-report voice. "No. We don't *have* to do anything. I'm eighteen, I'm on a floor, I got twenty-two minutes." A beat. "You know who talks like that? People with a backup plan." She does not know yet how right she is. Neither does he. |
`log`: "Friday night, the fourth floor. Fifty-five minutes."

**Needle-drops.** "Best I Ever Had" (Drake) through the wall, turned up at the worst moment; then nothing but the timer.
**Phone.** None during. After she goes: Hannah, 10:14 PM: "juice asked me what your favorite food is. he's doing reconnaissance. i told him ham sandwiches. you eating?" No choice; he answers "yes" and it is true.
**Audit hooks.** No summary as primary intimacy. Watch on. No permission ritual. Ages anchored. The marks are hers by request and she says so before he can make it about himself. The quiet is never named.

---

#### `cut_swing` — "The Lease" (cutaway) · **TIER-1** (Caroline POV; sealed-aware)
**Location:** The porch of Zeta Chi · **Time:** Sat Sep 19 · 10:40 PM · **POV:** caroline · **Heat:** 2
**Writer type:** CAROLINE CUTAWAY · **Target:** 1,000 words
**Purpose.** Caroline and Reid at stage 1: he is warm, proud of her, easy to like. She delivers a scene the way she delivers a toast. The engagement is not mentioned; a house on a lake is. Across the street there is a yellow bulb. (Explicitness, room's call: heat 2. Hands, mouths, what her face is doing. Nothing is against her will and none of it is for her.)

**Cutaway rule (leads §9).** One thing the player wishes they could tell Wes: she has been looking at his porch for forty minutes. One thing they're glad he can't see: how good she is at this.

**Beats.**
1. IU beat Akron this afternoon, away, 38-21; three and oh; the house is loud behind the door and "Chicken Fried" is on for the third time. The porch swing is Reid's when he wants it. He has his arm along the back and one foot keeping time. He smells like the grill and good soap.
2. He is telling her about a house. His father says the Geneva market is soft and will stay soft for five years, "which is exactly when we'd be looking." A place with a dock. He remembers that she likes the east shore because of the light, and he is right, she does, she told him once in July of last year and he kept it. He is good at this. "I taught you to drive stick a mile from there." "You were very patient about the clutch." "I was *terrified* about the clutch."
3. Her interior, spare, in her own grammar: she listens to the terms. It is a beautiful house. It has a date on it. She thinks the word *lease* and corrects herself, because nobody has asked her to sign anything, and then does not correct the correction.
4. He kisses her. Write it plainly and from her side of it: his mouth is warm and unhurried; his hand goes inside the Barbour to her waist and then up under the sweater to her breast, over the bra and then not; she turns toward him on the swing at the angle that reads as wanting and puts her hand flat on his chest, where it can set the tempo without appearing to. She makes the sound. It is the right sound. She knows where her face is; she has it tilted to the light from the door, eyes closed, mouth a little open. Across the street somebody laughs and she knows whose floor that laugh lives on (Sullivan) and her eyes open for half a second over Reid's shoulder and close again. Reid: "God, Care." He means it. That is the worst part of him and the best.
5. His arm changes jobs. It goes from around her to behind her, and the swing stops, and he is standing with her hand in his, and the arm is steering, very gently, toward the door and the hall and the main stairs. "Come up. Twenty minutes. Garrett's got the rush list all over my desk, I'll kick him out."
6. Her hand finds the porch rail. Not a grip. A resting. "I have Bernie at nine. Mass. I promised her in August and it's the nineteenth of September." (True. Curated. The date is the tell.) "And I need the ladies'." She uses the **first-floor** powder room off the hall, as she always has. In the mirror she fixes exactly one thing. On her way back through the hall she does not look at the stairs. (Plant #2, recurrence. Camera on her hand leaving the newel post untouched. No gloss.)
7. In the doorway behind the swing, as she comes back out: **Strickland**, and the freshman with the Carmel lanyard. The freshman is saying something low and Strickland is listening with his whole face. Then Strickland looks across Jordan at the yellow bulb. She cannot hear a word. She notes the time on the BlackBerry, 11:09, out of habit. (The player knows the Den tag. She has only a look and a minute.)
8. Reid is fine about the stairs. He is stage 1. He kisses her forehead. And then he does the thing that makes him hard to hate: "Go get your art friend before she joins something over there. Tell Kincaid he still owes us a Wednesday." (If `pokerNight`: "…he owes us a rematch.") He sends her across the street himself. **Jimmy Calloway**, on the steps with a bottle of water he was bringing her, watches her cross and does not call "Caro."
9. Last line, hers: Jordan Avenue is forty feet wide. She has counted. It takes her eleven steps and she is somebody else by the seventh.

**Needle-drops.** "Chicken Fried" (Zeta's speakers); from across the street, faint, MGMT's "Kids."
**[SEALED] guardrails.** Nothing explains the stairs. She has "an eight o'clock," a Mass, a ladies' room. No memory, no flinch the prose remarks on, no word for the upstairs. Reid knows nothing and suspects nothing.

---

#### `porch_party` — "Nobody's Watching" · **TIER-1**
**Location:** The Phi Lambda Nu porch · **Time:** Sat Sep 19 · 10:55 PM → 12:50 AM · **POV:** wes · **Heat:** 0 (charge: very high)
**Writer type:** LEAD-BANTER + DANI + ENSEMBLE · **Target:** 2,000 words
**Purpose.** Three people on one porch. Dani and Caroline, round two, and they like each other, which is worse. **Leak three:** the time to the minute, and a game she declines to play. Rhett sees it first. Ruth Ann's first drink.

**Staging.** Rhett's rush party: the only one on Jordan where nobody is checking a list. Christmas lights in September, a keg in a canoe, Herman B wearing a bow tie. Wes has been here since ten as a rushee. Dani comes up the walk at 11:12, off a desk shift, because it is Saturday and (`daniDefined`) she owns his Saturdays, or is leaving the caption up, or doesn't call it anything. She is in the track shirt and the lanyard. Long sleeves under it. (The wrists. One private look between her and Wes; nothing said.)

**Beats.**
1. Dani meets Lambda Nu and wins it in four minutes: beats Drew at flip cup, calls Colin "Professor," tells Brick his whistle is a cry for help. Tack, to Wes, watching her: "That one says what she means. You'll want to hang on to that sound." It is a compliment and a forecast.
2. Wes introduces her. Read `daniDefined`: `'yes'` → "This is Dani. My girlfriend." (First time aloud. She elbows him, pleased.) `'asked'` → "This is Dani." Dani: "I'm his till it isn't fun." `'honest'`/`'unnamed'` → "This is Dani." A half-beat in which she waits and nothing comes, and she fills it herself: "From the desk."
3. **Across the street** (this beat opens the scene, at 10:55, before Dani arrives; beats 1-2 follow it): from the porch rail he can see Zeta's swing. He sees an arm steer and a girl's hand find a rail. He looks away because he has made a rule about that, and because Sully is handing him a cup. (He saw it. He cannot ask. Rule four.)
4. 11:20. Caroline comes up the walk with **Kasia** (ring down, Docs, delighted to be somewhere without a song), **Bernie** (the hoodie; she is here for Kasia and will leave for Mass) and **Ruth Ann** (who has been handed a Mike's Hard Lemonade by a stranger and is holding it like a specimen). Rhett, from the top step, arms wide: "Lake Forest! You came to the only good house." Then he sees her look for someone on the porch, find him, and not go to him, and Rhett's eyebrows do the thing from the Meadow. He says nothing. He drinks. (He is the first person in the series to see it. He will say so in public in October.)
5. **Dani and Caroline.** They are the two quickest people on the porch and they find each other inside a minute, at the canoe.
   - Dani: "Hostage video." Caroline, real delight: "Miss Castellano. I've been using it. With attribution." "You better." "I say 'a source at the front desk.'" "I *am* the front desk."
   - Caroline asks three questions, three deep (the interview): Merrillville, mock trial, what a second chair does. Dani answers all three and then, because nobody interviews Dani: "You do that to everybody? The thing where I talk and you nod and I leave knowing nothing?" Caroline's cheek. "Most people don't notice until the car." "I work a desk. I watch people sign their names all day. You sign like you're checking in somewhere you own."
   - It is warm. It is the best conversation either has had with another woman this month. Caroline likes her and the prose should say so in one flat sentence. Then Dani hooks two fingers through Wes's belt loop without looking, the way you hold a cart at Kroger, and Caroline's eyes go to the fingers and to the lanyard and up, and she says, in the silver voice, "It's lovely to see you both," and it is the first sentence all night that sounds like a hostage video.
6. **Ruth Ann and Wes** (`askedRuthAnn`/`ruthann.bond`). She has taken one sip. "It tastes like a cleaning product that's lying to me." He takes it from her and gets her a Coke from Tack's cooler, and stands between her and the stairs to the lawn without making it a thing. She: "I'm still a little afraid of you. I thought you should have a current reading." "Thank you." "It's less than it was. You fetched a Coke." Tack, who has watched this: one nod at Wes. (`ruthann.bond` +1, `tack.bond` +1; silent set.)
7. **Kasia** has found the piano nobody can play and can play it: four bars of something Polish and sad, then "Paparazzi" as a polka. Rhett is in love. **Bernie**, on the rail, to Wes, deadpan: "I had a whole speech about your microwave. Then I remembered I'm scared of you. Then I remembered I'm more scared of the microwave on three." Sully's laugh is a half-beat late again.
8. **Forty seconds alone.** 12:31. Dani is inside destroying Drew a second time. Caroline is at the far end of the porch with Herman B's ears in her hands. He goes down the boards to her. Zeta's lights behind her.
   - "Whitlock." "Kincaid." "You came across the street." "I was sent. Reid says you owe him a Wednesday." (If `pokerNight`: "…a rematch.")
   - "She's very quick. I said so in a parking lot. I'd like it noted I said it first." "It's noted." "I barely saw her tonight." And then the tell, bright and exact: **"She arrived at eleven-twelve. She's had a hand on you since eleven-sixteen. I only mention it because I wasn't looking."**
   - He knows her tells now. The cheek; the minute. He looks at her and she watches him know.
   - He says the line that has ended every scene they've had: "It's night." And she, who invented it, who has never once not had a question: **"I find I have nothing to ask you."** The cheek, deep. **Choice `e3m7_withheld`.**
9. She leaves at 12:50 with Bernie and Ruth Ann. "Kincaid." He taps the porch post twice. "Whitlock." Dani comes out with a cup and a victory and watches the three of them go down the walk. "Your friend left." "Yeah." "She says goodbye to you like she's hanging up a phone." A long look at him. She does not say *observant.* She said it once. She puts her cup of ice in his hand and goes back in.
10. Whitney is not on this porch. On Zeta's, under the floodlight, there is a platinum head turned this way. Wes does not see it. One clause.

**Choice `e3m7_withheld` (minor).** Prompt: *"I find I have nothing to ask you."*
| Option | Tag | fx | Result |
|---|---|---|---|
| "You always have a question." | Call it | `caroline.tension` +1, `caroline.trust` −1, flag `withheld:'called'` | "Then I have one I'm not asking. That's allowed. I checked the rules. I wrote them." "Is that what happened to the file? It got updated?" Her chin comes up. "That was clerical." "It said *which was his.*" "…Clerical." |
| "Okay." | Surrender | `caroline.trust` +1, flag `withheld:'okay'` | The surrender one, again, twice in a week. Her face does something complicated. "Stop being *decent* at me, Kincaid, I'm trying to—" She stops. "Good night." |
| "Then I'll hold yours. You're owed one." | Bank it | `caroline.bond` +1, flag `withheld:'banked'`, `owedQuestion` | "That isn't in the rules." "You'd have left loopholes." (Her line from the lawn, returned.) She almost honks. She will not give him that tonight. "…One. Banked. It accrues nothing." |

**Needle-drops.** MGMT "Kids"; Phoenix "Lisztomania"; Kasia's "Paparazzi" polka; Robyn "With Every Heartbeat" as Caroline goes down the walk.
**Rules.** They do not touch. Dani is never the fool of this scene; she is the only one of the three telling the truth all night. Caroline is never unkind to Dani's face, and the one cruel line (Tuesday) is not repeated. Every Wes/Caroline exchange still has a laugh in it (the Wednesday; "clerical"; the dog).

---

### ACT THREE — THE TEA AND THE CHAIR

The set piece is a braid: two rooms on Jordan Avenue on the same Monday, each with a chair in it. Four short scenes, alternating, with time cards. The tea is **never** in Caroline's point of view.

---

#### `tea_one` — "The Good Room" (cutaway) · **TIER-1** (Bernie POV; sealed-aware)
**Location:** The Kappa Rho house, front hall and living room · **Time:** Mon Sep 21 · 4:00 PM · **POV:** bernie · **Heat:** 0
**Writer type:** CAROLINE'S GIRLS / K-RHO · **Target:** 850 words
**Purpose.** K-Rho's front rooms, seen for the first time, by the one girl in them who was not born to it. Bernie's story is the dress. Dot, Bitsy, the chair. Whitney's line.

**Beats.**
1. The invitation said *Legacy & Guest Tea†, Monday at four* ("Sunday is church and Saturday is football," Dot). Each legacy brings one guest. Caroline has brought Bernie. Kasia has brought Ruth Ann, "because I need one other anthropologist." Whitney has brought no one and has made that look like a decision.
2. **The dress.** A garment bag has been hanging on Bernie's door since Friday under a Post-it: *It's too long on me. — C.* It is navy, lined, and costs more than Bernie's mother's car payment; Bernie looked. She is wearing her own: the green one from her confirmation sponsor's wedding, let out once. Caroline saw it in the hall at 3:40, and said, "That's a very good green," and nothing else. Bernie, in her head, in the Dubois County deadpan: *That's three now. Heels, the fee, a dress. I took two. A person has to know where her no is, and it turns out mine is at the knee.* (The heels are on her feet. She notices the irony and lets it stand.)
3. The house: a Tudor that smells of lemon oil and cake. A front hall with a staircase and, up its wall, composites in frames, one per year. A living room in cream and gold that nobody may sit in, with the doors open so that you can see what you may not sit on. Ruth Ann asks why, plainly. Dot: "Because someone has to keep one room for best, dear, or you forget there is a best." Ruth Ann: "My grandmother has a room like that. It's for the dead." Dot looks at her with great interest. "Well. Not *only.*"
4. **Bitsy Hargrove** presides in the sunroom, where sitting is allowed: polish with a drill sergeant under it. The actives may not discuss recruitment with these four girls. They discuss everything else, pointedly, for an hour. Bernie counts how many times a senior says "your mother" to Caroline and stops at nine.
5. **The chair.** A wing chair by the sunroom window, cream, a little worn on the left arm. Bitsy, to Caroline, with thirty people listening: "Your mother sat in that exact chair. Every chapter meeting. Nineteen eighty-four." Dot, from the tea cart: "She sat forward in it. Like a girl waiting for a bus she intended to drive." Laughter. Caroline sits in it. She sits back. Bernie sees that she chose that, and that it cost something, and has no idea what. (Bernie's read: *her mother. Of course it's her mother.* Leave it there.)
6. **Whitney,** arriving at Caroline's elbow with a plate, sweet tea all the way down: **"You look so rested. Is that a choice, or just genetic?"** Caroline: "It's a regimen. I'll write it down for you." Bernie, who has a brother she doesn't talk about and can smell a real fight under a fake one, moves six inches closer to Caroline without deciding to. Whitney clocks the six inches. So does a girl by the door with a clipboard and a severe bun, who is not looking at Caroline at all. She is looking at Kasia's nose.
7. Out: Dot puts a slice of pound cake in Bernie's hand, unasked, wrapped in a napkin "for the road." "You're the Ferdinand girl. The Benedictines. I had an aunt." "Yes, ma'am." "That's a very good green." Bernie, who took nothing today, takes the cake.

**[SEALED]** Nothing here is a plant. The chair is Meredith's and only Meredith's. No one mentions another Whitlock. If a writer wants someone to say "both your—", cut it.

---

#### `chapter_one` — "The Chair Recognizes"
**Location:** The Lambda Nu chapter room (basement, fake-wood paneling) · **Time:** Mon Sep 21 · 9:04 PM · **POV:** wes · **Heat:** 0
**Writer type:** GREEK / LAMBDA NU · **Target:** 700 words
**Purpose.** Robert's Rules as comedy; a house where arguing about history is what Monday is for. Wes is a guest in a folding chair with his back to a wall.

**Beats.**
1. Thirty brothers and nine rushees under a drop ceiling. A radiator knocking in September. Colin with a gavel that is a croquet mallet. Minutes are read; Drew reports the treasury in a voice with no adjectives and Colin moves past it a half-second too fast (the player may notice; Wes notices that Tack notices).
2. The floor's four, each in character: Sully recognized as "the drunk gentleman from Beverly, briefly, and with regret"; Lincoln asking whether a guest may second a motion "as a trial"; Teo silent, the folded sheet from Drew in his back pocket; Wes at the wall. Brick against the opposite wall with the whistle. Tack on the steps, half out of the room.
3. The Monday debate. Rhett reads the resolution off a cocktail napkin: ***Resolved, that history is made by forces.*** First speaker for, a junior in a Wilco shirt (economics, railroads, weather). First against, Rhett himself, arch: "Darling, a *force* never threw a party." Laughter. Somebody cites Tolstoy. Somebody cites the 1994 Little 500.
4. Colin, scanning for a guest to embarrass, the mallet stopping on Wes: "The chair recognizes the gentleman from Carmel, who I'm told argues like a historian and has so far this evening argued like a coat rack." Thirty heads. Wes's hands are in his pockets. He was asked this in a room in Ballantine by a man in corduroy and told to defend it until somebody was bored. He stands up. **Cut.**

**Needle-drop.** The radiator.

---

#### `tea_two` — "A Song, for Walking" (cutaway) · **TIER-1** (Kasia POV; plants #3, #9)
**Location:** K-Rho, the sunroom, the kitchen, the front stairs · **Time:** Mon Sep 21 · 4:50 PM · **POV:** kasia · **Heat:** 0
**Writer type:** CAROLINE'S GIRLS / K-RHO · **Target:** 750 words
**Purpose.** Kasia's story: she is doing this for a dying woman and it keeps almost being funny. The standards chair. Two plants, laid by a girl who is looking for a different photograph.

**Beats.**
1. Her interior is Kokomo and unfiltered. The ring is flipped up; she can feel it. In her bag the Sidekick has a saved voice memo, Babcia, forty seconds, half in Polish, ending *smile with the bottom teeth.* She has listened to it twice in the powder room. (Seed for the October outage. Do not foreshadow.)
2. The actives line the stairs and the hall and sing the **welcome song†** as the four guests are walked from the sunroom to the front door and back, which is apparently a thing. (Invented lyrics; two lines at most on the page; lambs and gold.) Kasia, to Ruth Ann, not quietly enough: **"A song. For walking."** Ruth Ann: "We have those. Ours are slower." Dot, behind them: "So were ours, in 'sixty-two. Your grandmother dragged the tempo. On purpose." Kasia's throat does something she had not planned for.
3. **Audra Kessler†**, the girl with the clipboard: senior, standards chair, a bun you could set a watch by. She stops Kasia at the foot of the stairs. "I can see the ends of it, you know." "Are you going to report me?" "I'm standards. I'm deciding what the standard is." She looks a half-second longer than the job requires and writes nothing. Kasia, who always says the thing, says nothing, and notices that she said nothing. (Seed for E7. A look and a clipboard. No more.)
4. **The stairs.** Kasia goes up four steps to look for 1962 and Halina. The composites climb by year; 1984 is at the landing, where everyone stops, and Whitney has stopped there, alone, looking at a row of faces with an expression Kasia would call *doing math.* Kasia finds 1962 lower down: a girl with her own cheekbones, third row, squinting.
   **Plant #3.** Caroline comes up past her to collect her for the car. She does not stop at the landing. Passing a frame well above it, among the recent ones, the ones in color, she puts two fingers on the corner of the glass and takes them away, without looking, without slowing, the way you touch a doorframe in a house you grew up in. Kasia registers it as *her mom's house* and goes back to Halina. (No year in the narration. No name. No close-up. The frame above it is not described. **Never explained.**)
5. On the way down, Audra, to Caroline, as a pleasantry: "You have a dancer's back. Did you?" **Plant #9.** "I danced until I was fourteen." "Why'd you stop?" "I got tall." Kasia, a step behind, looks at the top of Caroline's head, which is level with her own chin in Docs, and thinks: *you're, like, five-seven.* She lets it go. It is a throwaway. It is written as one.
6. The kitchen door, Dot's back hall, the way out for people who came in the front. Kasia: "I hated that less than I wanted to." Caroline: "That's the house motto. It's in Latin over the fireplace." The honk does not come. Kasia notices that, too; it came easily a week ago.
7. Whitney is last down the stairs. Kasia sees her look at Caroline's BlackBerry, face-up on the hall table by the gloves, as it lights. Whitney does not touch it. She reads the top line of the screen the way you read a headline in someone else's newspaper on a train, and then she picks up her own gloves. (It is from Reid. It says "how was tea with the lambs." Whitney files that nothing in Caroline's face changed when she read it.)

**Ledger.** #3 → s1e03 `tea_two`; #9 → s1e03 `tea_two`. **That is the episode's entire budget.**

---

#### `chapter_two` — "Four Minutes"
**Location:** The chapter room; then the porch · **Time:** Mon Sep 21 · 9:20 PM · **POV:** wes · **Heat:** 0
**Writer type:** GREEK / LAMBDA NU · **Target:** 1,100 words
**Purpose.** For four minutes he forgets to be careful, and it has nothing to do with his hands. Colin's face. Brick's face, which is a different face. Then the thing he noticed on Thursday, and ★ Fork 2.

**Beats.**
1. **Choice `e3c7_debate`** opens the scene (he is on his feet). Then write the speech in full in his voice, about 300 words on any option: level, unhurried, one clean sentence at a time, an example, a joke at his own expense, and then a turn where he stops performing and is simply interested. The watch is on his wrist. His hands come out of his pockets around the ninety-second mark and he does not notice. He uses one thing from Lowell, one from the Sumner line, and one from a Dairy Queen he does not name ("…and sometimes it's a parking lot, and one person, and forty seconds, and nobody in it would call that a force").
2. He sits down. A beat of nothing. Then the room does what this room does: three people try to rebut him at once, and Colin lets them, and Wes rebuts the rebuttals from his chair, and it goes eleven minutes, and he is *happy*, visibly, in a basement. Lincoln, in the notebook, large: **STRONG AUDIENCE.**
3. **Colin's face:** a man who has found the thing he was told was there. He does not say "you should teach." He says: "The chair notes that the guest has gone four minutes without checking the door." Laughter. Wes had not known anyone was counting.
4. **Tack**, from the steps, to no one: "Huh." (Bernie's word, in Kentucky.) And then, lower, when Wes passes him going up: "That bit about the parking lot. You want to be careful who you hand that to, Catcher. I'm not asking. I'm saying I heard it."
5. **Brick's face.** He catches Wes at the top of the stairs with a hand flat on the doorframe, friendly, in the way. "Kincaid. You got a look. When you sat back down. Like you're waiting on something." The whistle swings. "I'm gonna find out what." **Choice `e3m8_brick`.**
6. The porch after. Easy Mac at eleven at night for the pledges-to-be, made by a sophomore; Tack takes none. Colin, passing, puts a hand on Tack's shoulder, and Tack lets it stay one second. Sully to Wes, sotto voce, the first unprompted thing he has said to him in two weeks: "He hasn't eaten at one of these. Not once. I count food, Carmel. I got four sisters."
7. Wes has sixty-one dollars in his wallet, a meal plan with guest swipes, and a father who would wire two hundred without a question. **Choice `e3c8_tack`.**

**Choice `e3c7_debate` (major).** Prompt: *Resolved, that history is made by forces.*
| Option | Tag | fx | Result |
|---|---|---|---|
| For. "Forces. People are how it shows up." | Forces | `colin.bond` +1, `wes.want` +0, flag `debate:'forces'` | The safe house he has lived in for seventeen months, argued well. Colin: "Competent. You don't believe a word of it." |
| Against. "People. Somebody always decides." | People | `colin.bond` +2, `wes.want` +1, flag `debate:'people'` | He hears himself say it. Tack's head comes up. This is the one where the parking-lot sentence is truest and he nearly doesn't get out of it. |
| "The resolution's wrong. Forces load it. A person pulls it. You don't get to pick." | Refuse the frame | `colin.bond` +2, `wes.want` +1, `lambda.standing` +1, flag `debate:'frame'` | Rhett: "He's moved to *amend.* As a guest. I'm aroused." Colin rules it out of order and writes it down. (E7: Lowell's midterm asks the same thing, and this flag picks his opening line.) |
`log`: "Stood up in a basement on North Jordan."

**Choice `e3m8_brick` (minor, hidden ◆).** Prompt: *"I'm gonna find out what."*
| Option | Tag | fx | Result |
|---|---|---|---|
| "Okay." | Okay | `brick.interest` +1 | The short one. Brick waits for more. There isn't more. That interests him. |
| "It's just my face." | Joke | `brick.interest` +0, `lambda.standing` +1 | Brick laughs. "That's what they all say right up until the barn." "The what?" "The *bond*, Kincaid. I said the bond." |
| "I'm sorry, could you say that again for me?" | Push back | `brick.interest` +2, `wes.temper` +1 | No contractions. Pleasant. Brick's smile stays where it is and his eyes change. Tack, on the stairs, has stopped chewing. (Too early to spend this sentence. He can. The room remembers who it was spent on.) |

**Choice `e3c8_tack` (major ★ FORK 2).** Prompt: *He hasn't eaten at one of these. Not once.*
| Option | Tag | fx | Hint | Goes to |
|---|---|---|---|---|
| Find him tomorrow. Offer him money, straight. | Money | `tack.bond` −1 (returns +3 in E4), flag `tack:'money'`, `colinKnowsTack` | — | **`bunker_fight`** |
| Say nothing. Put food on the shelf in the bunker. | Food | `tack.bond` +2, `sully.bond` +2, flag `tack:'food'`, `tack.food` | "Tack will remember that." | **`bunker_shelf`** |
| It's not his business. Wait. | Wait | `wes.want` −1, flag `tack:'wait'` | — | **`porch_wait`** |
`log`: "Noticed who wasn't eating."

---

#### ★2 BRANCH A — `bunker_fight` — "Service Project"
**Location:** The bunker (Tack's back room) · **Time:** Tue Sep 22 · 5:15 PM · **POV:** wes · **Target:** 800 words · **Plays if** `tack:'money'`
**Writer type:** GREEK / LAMBDA NU (Tack)
**Beats.**
1. The room: squares of gray T-shirt, the Ranger's dead transmission as a subject Tack will discuss at any length, a geology text, a photograph face-down on the shelf (a child's hand visible at one edge; do not turn it over; do not say "daughter").
2. Wes does it the way he does everything: plainly, once. Sixty dollars on the shelf. "I've got more than I need this month. It's not a loan." Tack looks at the money as if it had been set on fire. Soft Kentucky, very even: "Pick that up." "Tack—" "*Wesley.* Pick it up." He does.
3. The pride fight, which is not loud: "I'm not your service project, Catcher. I been hungrier than this in better company. I got a check coming from the United States government and when it comes I'll eat steak in front of you." "When's it coming?" "It's coming." "That's not a date." A long look. "No. It ain't."
4. Wes does not apologize for seeing it. That is the right instinct and the wrong hour. Tack: "You know what your trouble is? You think if you carry a thing for somebody you're square. With who, I don't know yet." He opens the door for him. It is the most courteous anyone has thrown Wes out of anywhere.
5. In the hall: Colin, with a paperback, who has heard enough through a hollow-core door. He says nothing to Wes. He goes to find Drew. (E4: Tack's house bill is quietly waived; Drew sees it in the books; Tack finds out.)

#### ★2 BRANCH B — `bunker_shelf` — "Inventory"
**Location:** Briscoe dining hall; the bunker · **Time:** Tue Sep 22 – Thu Sep 24 · **POV:** wes · **Target:** 650 words · **Plays if** `tack:'food'`
**Writer type:** GREEK / LAMBDA NU (Tack) + FLOOR (Sully)
**Beats.**
1. A heist in the Briscoe dining hall, played for joy: Wes with two guest swipes and a backpack, Sully as wheelman with cargo shorts that hold nine bananas and a sleeve of bagels, the card-swipe lady (whose name Wes knows; it is **Miss Arlene†**) looking at the ceiling. Sully, mid-heist, the thaw: "This is the R, Carmel. This is you being the R." "I know." "I'm just saying it for the record."
2. The bunker door is never locked. Nobody is home. He puts it on the shelf in a row, the way the T-shirts are folded: peanut butter, bread, bananas, four cans of soup from the Campus Store, a box of the good Easy Mac. He does not leave a note. He squares the cans to the shelf edge and hears whose habit that is.
3. Thursday: the row is gone and the shelf is wiped. On the folding chair where Wes sat at chapter, on the porch, a full unopened bag of sunflower seeds. Tack, on the rail, does not look at him. "Somebody's been in my room." "Yeah?" "Left it neater than they found it. That's how I know it wasn't a brother." He spits a shell. "Catcher." It is the whole thank-you and it is enormous.

#### ★2 BRANCH C — `porch_wait` — "Earlier"
**Location:** The Lambda Nu porch · **Time:** Thu Sep 24 · 7:10 PM · **POV:** wes · **Target:** 450 words · **Plays if** `tack:'wait'`
**Writer type:** GREEK / LAMBDA NU (Tack)
**Beats.**
1. A rush cookout. Burgers. Tack with coffee. Brick, meaning nothing by it, loud: "Tackett, you on a hunger strike? Sergeant's watching his figure." Laughter. Tack laughs too, a half-second after everyone, and Wes, who knows what a half-second late looks like, watches him do it.
2. Later, Tack in the kitchen alone, standing over the pledges' pot with a spoon, eating what is stuck to the bottom. He sees Wes see him through the pass-through. Neither moves. Tack puts the spoon in the sink and runs the water. "Ate earlier," he says, to the window. Wes says "Okay," and it is the worst one in the drawer.

---

#### `open_mic` — "No Laugh"
**Location:** A comedy club upstairs off Walnut Street (do not name it); the sidewalk after · **Time:** Wed Sep 23 · 8:40 PM · **POV:** wes · **Heat:** 0
**Writer type:** FLOOR ENSEMBLE · **Target:** 1,000 words
**Purpose.** Lincoln bombs in his second language in front of everyone he knows. Tanner and Bernie find each other. The floor as an audience that does not leave.

**Beats.**
1. The delegation: the whole floor (Isaiah between sessions, in sweats, with a banana), Dani (if `warsaw` ≠ `'quiet'` or after Monday on that road; she is here on every road by now), Rhett and four Lambda Nu men as "a wall of support," and from Read: Bernie and Ruth Ann, whom Lincoln invited as "the Ambassador's delegation." The Ambassador is not here. Ruth Ann: "She's writing. She said to tell no one, so I'm telling you she's busy." (She cannot lie. She has found the workaround.)
2. Three townies and a grad student go up. Then: "Please welcome… *Lincoln.*" He has five minutes and a notebook. The set is about American small talk ("In America, 'How are you' is not a question. I answered it for two weeks."), his name ("Michael is smart. Lincoln is the one somebody breaks into prison for. Nobody has broken into Briscoe."), and a bit about a roommate who footnotes his own sneezes.
3. It dies. Not cruelly: politely, which is worse. The rhythm is a half-beat off in every line, the way a translated poem is. Rhett's wall laughs too loud in the wrong places. Sully laughs at the setup. Lincoln, under the light, scores it in real time on his face. At 3:40 he abandons the notebook, looks at the floor's table, and says, "My friends are here. They are being very kind. I can hear it." That gets the only true laugh of the set, and he does not know why, and he writes that down first.
4. **Tanner and Bernie**, two seats apart at the back. A comic before Lincoln did four minutes on the President's speech. Bernie did not laugh. Tanner did not laugh. They look at each other like two people who have discovered the same exit. Tanner: "You're Ferdinand. You liked my status." "I liked one sentence of it." "Which one?" She tells him. It is the one he was least sure of. He turns all the way around in his chair. By the sidewalk they are arguing about the Hyde Amendment at full speed and she is winning. Tanner, delighted, wounded: **"You're the only person on this campus who's to my right and I can't stand it."** Bernie: "Huh." (It is the most she has smiled on the page.)
5. The sidewalk. Lincoln comes down last. Everyone has a face on. **Choice `e3m9_lincoln`.**
6. Isaiah has gone ahead ("Nine o'clock don't move"). Wes watches him jog north and thinks he is running a little flat-footed, and then Dani says something and he stops thinking it.
7. Walking back: Naveen, who filmed it, has not posted it. "I aggregate. I don't execute." He has something else on his laptop to show them when they get upstairs.

**Choice `e3m9_lincoln` (minor).** Prompt: *"Brother. Tell me. Laugh, or no laugh."*
| Option | Tag | fx | Result |
|---|---|---|---|
| "No laugh. Except the last one. Do the last one for five minutes." | Truth | `lincoln.bond` +2 | He writes for a long time. "The last one was not a joke." "I know. That's why." "*Hm.*" (This is the note that becomes the Halloween set.) |
| "Strong audience." | Kind lie | `lincoln.bond` +0 | Lincoln looks at him over the notebook. "That is my line. You are using it wrong. It is for when it is *true.*" He is not angry. He is disappointed, which he learned from his mother. |
| Say nothing. Buy him a slice. | Logistics | `lincoln.bond` +1 | Pizza X, two slices, the curb. Lincoln eats both. "In my family this is also how we do it. Nobody says. Somebody feeds." A beat. "I prefer if somebody says." |

**Real world / era.** The club is unnamed (the Bloomington club's 2009 name and open-mic night are unverified). No real comics.

---

#### `link_floor` — "Who Is This" · **TIER-1** (he reads her)
**Location:** Lincoln and Naveen's room; then the hall; then the top bunk · **Time:** Wed Sep 23 · 11:20 PM · **POV:** wes · **Heat:** 0 (charge: high)
**Writer type:** LEAD-BANTER (solo; her voice on a screen) · **Target:** 700 words
**Purpose.** The bible's E3 line for the love story: **he reads her and knows it's her.** He is the first person on earth to. What he does with it is the choice.

**Beats.**
1. Naveen's MacBook. Two tabs. The first is his: **Jordan Ave Confidential**, live since Monday, one post, *RUSH: A POWER RANKING NOBODY ASKED FOR* (Zeta first, "obviously"; Lambda Nu twenty-third of thirty, "the dog carried them"). Eleven comments. He is trying not to look proud.
2. The second tab came in as a tip: "some girl in a sorority forwarded it to a girl on five." A Blogspot, plain as a legal notice. **The Fifth Paper.** Two posts. The top one is from Monday night: ***Silence, Lightly Enforced; We Regret the Tea.*** A sourced, dry, merciless account of how Panhellenic's no-contact rule is observed on Jordan in September, built around "a legacy, unnamed here because she would only enjoy it," who was served cake by thirty women forbidden to speak to her. Naveen: "who IS this, lol. It's like if a subpoena was funny." Sully: "It's a dude. Chicks don't do semicolons." Dani, from the doorway, on her way up: "Sure they don't." She is not looking at Wes when she says it. (Do not decide whether Dani knows. She reads signatures for a living.)
3. Wes reads over Naveen's shoulder. He has it by the second paragraph: nobody else uses a semicolon like a door held open with a foot. He asks Naveen to scroll down. The first post, Sept 10, 2:14 a.m. He reads a sentence about the last gentleman from South Carolina to object on that floor, and a cane.
4. **He stops moving.** (Not the temper tell; the other stillness, the one from Lowell's room.) It is his sentence. He said it in a lounge on two couches. She has put a semicolon in front of it and published it at 2:14 in the morning and texted him two minutes later about the public option and never said. One line of interior: *She quoted him without his name on it. Of everybody he had ever met, she was the only one who would know exactly what that was worth.* Naveen: "You okay? You look like you found a typo." "Something like that."
5. The comment box under the post: *0 comments.* Comment as: *Anonymous.* In the hall he has his phone out with CORRECTIONS DESK on the screen and a rule against using it. **Choice `e3c9_semicolon`.**
6. Top bunk. Isaiah, eyes shut, back from nine o'clock, breathing like a man who ran farther than he meant to: "You smiling again?" "No." "Liar. It's quieter than last time, though. Last time it was a girl. This time it's a girl and a problem."

**Choice `e3c9_semicolon` (major).** Prompt: *0 comments.*
| Option | Tag | fx | Hint | Result |
|---|---|---|---|---|
| Leave one. Anonymous. "Citation needed. Footnote: you're good at this." | Loophole | `caroline.tension` +1 (cap 10), `caroline.bond` +1, flags `knowsBlog`, `blogComment`, `citationNeeded` | "She'll know." | A comment is not a text. He checked the rules; he did not write them; she left a loophole after all. He types it on Naveen's laptop when Naveen goes to brush his teeth, and clears the history like a man wiping a shelf. (It is the first time he has ever said "citation needed" to her. It took him twenty-eight days and he did it in writing.) |
| Tell her. To her face. First chance. | Tell | `caroline.trust` +1 (cap 10), flags `knowsBlog`, `toldHerHeKnows` | — | He puts the phone away. "If there's something I have to tell you, write it down and see if it's still true in the morning." He writes it on the back of the seminar carbon: *I read it.* It is still true in the morning. He carries it for three days. |
| Say nothing. Read it again. | Keep it | `caroline.trust` +1 (cap 10), `wes.want` −1, flags `knowsBlog`, `blogSilent` | — | It is hers. She did not hand it to him. He closes the tab himself and tells Naveen it's probably a grad student. It is the first lie of commission he has told at IU, and he tells it for her, and she will never know to count it. (She confronts him in E4.) |
`log`: "Read something at 11:20 p.m. and knew who wrote it."

---

#### `cut_brief` — "No Byline" (cutaway) · **TIER-1** (Caroline POV)
**Location:** Read 3, the room at the end; the IDS newsroom; Read again · **Time:** Sun Sep 20, 2:05 AM → Thu Sep 24, 1:12 AM · **POV:** caroline · **Heat:** 0
**Writer type:** CAROLINE CUTAWAY · **Target:** 1,300 words
**Purpose.** The hurt she hides (DECISIONS). The first thing she ever files. Ruth Ann on the record. And, on one road, a comment.

**Cutaway rule.** Wish we could tell him: what she wrote at 2:05 and did not send. Glad he can't see: what she did send, and why.

**Beats.**
1. **Sun Sep 20, 2:05 AM.** Read. Ruth Ann asleep with the Tracfone. Caroline, back from across Jordan, has taken off nothing but her shoes. She is immaculate. (The room treats that as a siren; say only that her hair is better than it was at eleven.) The BlackBerry, the K's, *Kincaid — Acctg. study grp.* She types, in house style, a correction about herself:
   *Correction: A member of this desk stated at 12:31 a.m. that she "wasn't looking." She arrived at 11:20; the time she cited was 11:12. The desk leaves the arithmetic to the reader.*
   She reads it. It is accurate. She deletes it one letter at a time, which on a BlackBerry takes a while and is the point. What she sends instead, at 2:11: "Correction: Mr. Kincaid's house has been described as 'the dog house.' The dog was, in fact, wearing a tie. We regret the snobbery." (He gets a charming one. The player knows what it replaced.)
2. Her interior, three sentences, in her grammar, and no more: she is not jealous; she has examined it and it is not that. She simply has a complete and accurate picture of his hand on a cooler and his mother at the edge of a frame, and she would like to stop having it. She notes that a person who is not jealous would not have checked what time the photograph was posted. She notes that, too, and writes none of it down.
3. **Mon Sep 21, late.** After the tea. The Royal as a paperweight. She writes post two, about the tea, in ninety minutes, and it is the cruelest thing she has ever written and every line of it is sourced and the legacy it skewers is herself. Posting it, she feels, for about a day, clean. (The craving/relief/shame rhythm of leads §2.10, aimed for once at herself. Do not name it.)
4. **Tue Sep 22.** The Health Center, a hallway of folding chairs and hand sanitizer. Her first interview with a notebook that says what it is. **Ruth Ann**, in volunteer scrubs, is the source: how many came, how long the line was, what people ask ("They ask if it will hurt. I tell them yes, a little. They like that better than no."). Seasonal shots now; the other vaccine "in October, they say." (Keep the facts this thin; unverified.)
   Caroline: "I can put 'a freshman nursing volunteer.'" Ruth Ann: "Why would you?" "So nobody—" "If I said it, it has my name. That's what a name is for." Caroline writes: *Ruth Ann Yoder, a freshman nursing student from LaGrange County.* Her first named source. She looks at it a long time.
   Then Ruth Ann is not in the hallway. Caroline finds her in a supply closet with her forehead against a shelf of gauze, crying without any sound. "A little boy was scared of the needle. He was three. I'm all right. I sat up with someone once. I'm all right." Caroline does not ask. She stands in the doorway with her back to the hall so no one else will see in, for four minutes. (She does not put it in the brief. Ruth Ann, after: "You didn't write that down." "It wasn't for the paper." "I know. I'm saying I saw you not.") A second girl in scrubs passes with a clipboard and asks Ruth Ann if she's all right, takes her pulse without asking, and says "You're fine. Drink something." **H. Reyes** on the badge. Caroline has that name in a file from August. She does not connect it tonight. She will.
5. **Wed Sep 23, the newsroom, 10:40 PM.** Gretchen Pohl reads the brief standing up, with the pencil. "This is clean. Who taught you ledes?" "My father reads four papers." "Lose the semicolon. We don't use them in briefs; they scare the engineers." Caroline watches a pencil go through it. It runs Thursday on page three, three paragraphs, **no byline**: *Health Center adds flu clinic hours.* She will buy six copies from a free box.
6. **Thu Sep 24, 1:12 AM.** Read. She opens The Fifth Paper to look at it, as one looks at a thing in a drawer.
   - **If `blogComment`:** *1 comment.* Anonymous. 11:31 PM. **"Citation needed. Footnote: you're good at this."** She is absolutely still for the length of time it takes to read fourteen words twice. Then the honk, the real one, into a pillow, so that Ruth Ann only turns over. Then terror: *who else.* Then the arithmetic: nobody else on earth says "footnote" out loud. She does not delete the comment. She gets up and takes the Royal off the stack of paper and puts it back, for no reason.
   - **Else:** *0 comments.* She had not expected any. She checked anyway. She checks the first post, too, the one with a sentence in it that is not hers, and thinks, not for the first time, that she ought to have asked. She notes that she has made it impossible for him to tell her whether she could have.
7. Last image: Thursday's IDS, page three, flat under the Royal. An unsigned brief and an unsigned blog, one on top of the other. Her initials are on exactly one piece of paper in Bloomington and it is in a wallet in Briscoe.

**[SEALED]** No reference to why exactness matters, why a name matters, or any sister. "I sat up with someone once" is Ruth Ann's (Samuel; cast bible) and is not explained. No 5th-of-the-month. No Nonny.
**New †:** Gretchen Pohl (fictional IDS campus editor).

---

#### `michigan_wake` — "Victorians"
**Location:** Briscoe 4 lounge · **Time:** Sat Sep 26 · 3:20 PM · **POV:** wes · **Heat:** 0
**Writer type:** FLOOR ENSEMBLE · **Target:** 900 words
**Purpose.** The floor in mourning, played as a Victorian drawing room. Nora calls. A last look at everybody before the night.

**Beats.**
1. Indiana 33, Michigan 36, in Ann Arbor. They led in the fourth quarter. (Score and date only; one reference to "the call" that nobody in the room can describe the same way twice. Do not narrate a play.) "Hail to the Victors" is coming out of the caged TV and Sully is lying on the carpet with a towel over his face like a man laid out. Teo sits at his head. Tanner has removed his blazer, which no one has seen him do. Lincoln: "We lost by three. Is this the amount for this level of grief?" Isaiah: "We were *three and oh*, Linc. We had a week of being a football school. Let the man lie in state."
2. Round the room, one beat each, where everyone is at the end of week two:
   - **Juice** did not watch; he has been at the desk in his room for nine hours and feels "incredible, statistically." Zeta has had him to dinner four times. He has learned Hannah's favorite food is not something she has.
   - **Tanner** has been to Zeta six times and has stopped waving across the street.
   - **Teo** has a payment-plan sheet folded in four and has not told anyone what he's decided. He asks Wes about Finite and nothing else.
   - **Sully** got a card under his door from Brick: a drawing of a whistle. He thinks it's hilarious. He is the loosest person in the room and it is 3 p.m.
   - **Naveen**: JAC has four hundred hits. He has learned that people will type anything into a box marked *Anonymous.* He says it like a discovery and it is one.
   - **Lincoln** has rewritten the set. The first line is now "My friends are here."
   - **Isaiah** has the manila envelope, sealed, addressed, on the windowsill. It went nowhere on the twenty-fifth; "Monday. They said Monday's fine." Two-a-days, day thirteen. He eats four bananas while they talk.
   - **Dani** (per road: on the arm of the couch, or coming off shift) has the weather report: her dad "took a drive Thursday. He didn't say where. Two hours each way." She says it to the TV.
3. **"Mr. Brightside."** (`noraRingtoneKept`.) Eight bars, at full volume, out of Wes's pocket, into a room of the bereaved. Sully, from under the towel: "*Coming out of my cage—*" The whole floor takes the second line. Wes lets it ring one bar longer than he needs to. Dani, to the room: "It's a tax." (If the ringtone was changed: a marimba, and nobody sings, and he answers on the first ring, and something small is missing from the scene. Do not point at it.) **Choice `e3m10_nora`.**
4. Nora, sixteen, from the darkroom at Carmel High on a Saturday: she developed the roll from the tailgate. "There's one of your hands on a cooler. It's good. I'm not sending it." "Okay." "There's one of Mom looking at you and that girl. I'm not sending that either." A pause. "A kid at school said a Mahler's at IU." It is not a question. She has never said the name to him on the phone.
5. Out: the lounge clock. Sully sits up. "There's a party on the porch tonight. Last one before they decide who's worth a damn. We're going to drink to the Wolverines' health and mean none of it."

**Choice `e3m10_nora` (minor, phone/call).** Prompt: *"A kid at school said a Mahler's at IU."*
| Option | Tag | fx | Result |
|---|---|---|---|
| "He's here. I saw him. Nothing happened." | Truth | `nora.trust` +1 | "Okay." (Hers is his.) "That's the first time you've told me a thing before I had to find it out." She hangs up first. |
| "Who said that?" | Question back | `nora.trust` −1 | "*Wes.* That's Mom's move." "…He's here." "I know he's here. I said so. I wanted to see what you'd do." |
| "Don't worry about it." | Handle | `nora.trust` −1, `wes.temperFloor` +1 | Silence on the line long enough to develop a print in. "Cool. Yep. I'll go not worry." Click. |

**Needle-drops.** "Hail to the Victors" (TV); "Mr. Brightside" (ringtone, eight bars, and a floor).

---

#### `porch_three` — "Night Three" · **TIER-1**
**Location:** The Phi Lambda Nu porch, the steps · **Time:** Sun Sep 27 · 1:05 AM (Saturday night) · **POV:** wes · **Heat:** 0 (charge: 5)
**Writer type:** LEAD-BANTER · **Target:** 2,200 words
**Purpose.** The third night of the game, eighteen days after the second. One question each. He knows what she writes; she may or may not know that he knows. They sit on the porch where the season will end, a dog between them, with her boyfriend's house lit up across the street, and they do not touch, and it should be the hardest scene in the episode to stop reading.

**Staging.** The last rush party before the final week. Inside, forty people are drinking to the Wolverines. Dani worked a double and went up at midnight ("Go be a brother. Bring me back a slice." The pilot's line, returned). On the steps: Wes, two stairs down from the top, back against the post. Herman B, asleep, with his chin on the top step. Zeta across Jordan, floodlit; its porch swing empty. From a window behind him, at 1:05, the first bars of **"Use Somebody,"** the song that was coming through a brick wall the night they met.

**Beats.**
1. She comes across Jordan alone. Eleven steps. No Barbour; a cream sweater; **the pearls are back.** She sits on the top step, on the far side of the dog. Thirty inches, with a basset-lab in them. "Kincaid." "Whitlock." "You're on a stair." "You're on a porch." "It's the first time I've seen you sit *above* an exit." "The dog was here first."
2. The surface, two minutes, with the laugh in it: Michigan ("I'm told there was a call." "There were several. I've heard nine versions and the ball is in a different place in each." "Area Men Unable To Agree On Location Of Ball."); her brief ("Page three. Below a furniture ad. It had a semicolon in it for six hours." "What happened to it?" "A woman with a pencil. I've decided to respect her."); the Baucus draft and the patient ("I see they didn't invite it." "It's still resting." "It's on a *ventilator,* Kincaid.").
   Her text from Wednesday is the reference (phone block below). He has not been able to say any of this for eleven days and it comes out of him like a held breath, and she hears that, and is quiet for a second.
3. **The page. Read the E3 flags; three openings:**
   - **`toldHerHeKnows`:** he takes the folded carbon out of his pocket and says it in daylight grammar, before anyone can say the phrase: "On the record. I read it." He watches it land. Every drop of color goes and comes back. "Who else." "Nobody. Naveen thinks it's a grad student. Sully thinks it's a man." "*Why* a man?" "Semicolons." A sound that is nearly the honk and is nearly something else. "The cane was mine." "Yes." "You didn't ask." "No." She looks at Zeta's lights. "I'll have to decide what that was." She does not say *I'm sorry.* She says, after a while: "That was a liberty." It is the most she has.
   - **`blogComment`:** she has a sheet of printer paper, folded in four, in her sleeve like a handkerchief. She unfolds it on her knee. It is a screenshot of fourteen words. "Area Man Leaves Fingerprints." "It's anonymous." "It says *footnote.*" "Lots of people say footnote." "Name one." He can't. "You broke my rule." "I read the rule. It says I don't text you. It doesn't say anything about the letters page." "…It doesn't." The cheek, and then, for the first time since the 14th, the real smile, the wide one, her father's mouth. "The cane was yours." "I noticed." "I should have asked." "You'd have had to give me your number a day early." "It was *two minutes* early. I've checked."
   - **`blogSilent`:** he says nothing about it. She says nothing about it. He knows what she did with his sentence, and she is sitting thirty inches away not knowing that he knows, talking about a pencil. Write his restraint as weight: twice he almost quotes her to herself and reroutes. She catches the second one. "What." "Nothing." "You were going to say something and you put it back." "Citation needed." (If this is the first time on this road, she blinks. "…That's rather good. Where did you get that?" "A vending machine." `citationNeeded`.)
4. 1:22. The song has ended; something else is on. She says it first, because she declined it last Saturday and they both know it: **"Off the record."** A beat. "I owe you a night." (If `owedQuestion`: "And a banked one. Which accrues nothing. I haven't forgotten.")
5. **Her question.** She looks at the dog while she asks it. "Those three words. Have you ever said them to anyone else?" "Which three?" "*Off the record,* Kincaid. Don't be Victorian." **Choice `e3m11_rule8`.**
   (Leads §4.4, unstated rule eight: *they don't play it with anyone else.* It is being asked into existence here, by her, about Dani, without Dani's name. This is as close as she comes all episode to saying the thing. He should understand exactly what he has been asked, and the prose should not explain it.)
6. **His question. Choice `e3c10_hisq`.**
7. After the answer, the quiet. Give it a full paragraph: the yellow bulb; the swing across the street moving a little in no wind; her hand on the dog's ear and his on the dog's back and the dog the only thing either of them is touching; nineteen inches of fur. **They do not touch.** He is aware of where her shoulder was on September 9 the way you are aware of a tooth.
8. Zeta's front door opens across the street; a silhouette on the porch, looking for someone, a phone lit in its hand. Hers buzzes against the step. She does not look at it. (Rule four. He does not ask. He looks at the dog.) "That's my car," she says, of nothing with wheels.
9. She stands. "Game's over until tomorrow." "Is there a—" "Don't make me say it on a porch." He waits. She is three steps down the walk. Without turning: "Obviously." Then she does turn, and the public voice is back on like a coat: "Kincaid." He taps the porch post twice. "Whitlock."
10. Eleven steps. He counts them. On the far curb the silhouette's arm goes around her waist and steers, and she lets it, and at the foot of Zeta's porch steps she stops to fix a shoe that does not need it, and goes in by the front door, and he sees through the lit hall that she turns left, toward the first-floor rooms, and not toward the stairs. He has now seen that three times. He has a rule about asking. He files it. (Plant #2, recurrence, from outside. No gloss.)
11. Tack, in the doorway behind him, who may have been there for one minute or twenty: "That the one from the green house?" "She's a friend." "Mm." A shell goes into the yard. "That girl's walking point, Catcher." He goes back in before Wes can ask what it means.

**Phone (sms, CORRECTIONS DESK, Wed Sep 16, 7:02 PM; shown in beat 2 as the thread he has been carrying).** "Correction: The public option, described by this desk on Sept. 10 as 'resting,' was not invited to Senator Baucus's draft. The desk is monitoring its breathing. We regret the prognosis."

**Choice `e3m11_rule8` (minor).** Prompt: *"Have you ever said them to anyone else?"*
| Option | Tag | fx | Result |
|---|---|---|---|
| "No." | Truth | `caroline.trust` +1 (cap 10), flag `rule8:'no'` | One word. She nods as if he had confirmed a spelling. Her hand, on the dog, stops moving, and starts again. "Noted." She does not take the notebook out. |
| "No. And I'm not going to." | More than asked | `caroline.tension` +1 (cap 10), `caroline.ledger` +0, flag `rule8:'vow'` | He doesn't say *I promise*; he never does. It lands like one anyway. "I didn't ask about the future." "I know what you asked." A long breath out through her nose. "That's off the record." "I know." |
| "Have you?" | Question back | `caroline.trust` −1, flags `rule8:'forfeit'`, `firstCorrection` | "That's a forfeit, Kincaid. You answered a question with a more interesting question. I've noticed you do that with the ones that matter." She tears a page from the reporter's pad, not the black one, and writes, and he signs: *Correction: Mr. Kincaid was asked a question at 1:23 a.m. and returned it unopened. The desk notes this is his practice with first-class mail. We regret the delay.* **He** keeps it; that makes two in his wallet. (And she has not answered. He notices that only on the walk home.) |

**Choice `e3c10_hisq` (major).** Prompt: *One question. It has to be answered true.*
| Option | Tag | cond | fx | Result |
|---|---|---|---|---|
| "Why doesn't it have your name on it?" | The paper | `toldHerHeKnows` or `blogComment`. Else locked: *She'd have to know that he's read it.* | `caroline.trust` +1, `caroline.bond` +1, flag `e3q:'name'` | She takes a long time, and it is not a draft when it comes. "Because the first thing I put my name on, I want to be unable to take back. And I haven't written anything yet I couldn't take back." "The tea one was pretty good." "The tea one was about *me.* That's not courage, Kincaid. That's a diary with footnotes." Then, to the street: "You're the first person who's read anything I wrote who knew it was me." "How is it?" "…Ask me that on a different night. You've had your one." |
| "What was Tuesday? In the lobby. The lanyard." | The leak | — | `caroline.tension` +1 (cap 10), flag `e3q:'leak'` | He watches her consider forfeiting, twice in two nights of play, and decide she won't be that. True, and exactly as small as she can make it: "I don't like learning things from Whitney Blanton." "That's it?" "That is a complete and accurate answer. It is also all you are getting." A beat. "It was unkind of me. What I said. She's the best thing in that building and I knew it when I said it." (Her formula. It admits everything except the reason.) |
| "What's it like in there? The newsroom." | The door | — | `caroline.bond` +2, `caroline.trust` +1 (cap 10), flag `e3q:'newsroom'` | Her whole body changes. She talks for four minutes without a subordinate clause: the corkboard, the fire extinguisher with a name, the phones, a boy who eats cereal out of a mug at ten at night, the pencil. "Nobody looked up. I walked into a room and I was *nobody,* and they handed me a pad. I've been *somebody* in every room since I could stand." She hears herself. "That's all. That's the answer." He says "Okay," and it is one he has not used before, and she looks at him as though she'd like to see it again. |
`log`: "Night three. A porch on North Jordan."

**Needle-drop.** "Use Somebody" (Kings of Leon), from the house, at 1:05 (callback: it was muffled through brick on the fire stairs in the pilot). Then nothing she'd notice.
**Rules.** Rule four holds (he does not ask about the buzz or the arm). Rule six holds absolutely. Nobody says what this is. At least three laughs. She says "Kincaid" throughout; never "Wes."

---

#### `tag_rail` — "No" (the cliff)
**Location:** The north stairs of Briscoe, between four and three · **Time:** Sun Sep 27 · 5:14 AM · **POV:** wes, then the camera alone · **Heat:** 0
**Writer type:** FLOOR ENSEMBLE (Isaiah) · **Target:** 500 words
**Purpose.** The new fact. The most honest hour of his day turns out to have a lie in it, and it isn't his.

**Beats.**
1. He slept three hours and ten minutes and the watch knows it. Isaiah's Samsung under a pillow. Two basketballs. Nobody talks; that is the arrangement. Day fourteen of two-a-days.
2. The stairs, cinderblock the color of a manila folder. Isaiah a half-flight ahead, as always. On the landing between four and three he stops.
3. Not the three-count. He is **gray to the lips.** One hand has locked on the rail hard enough that the tendons stand; the ball has gone out of the other and is bouncing down the stairs by itself, four, five, six steps, the only sound in the building. He is looking at the wall with great concentration, like a man reading something small.
4. Wes is moving before he has decided to. He caught for eleven years; he knows what a body looks like the instant before it goes down. Isaiah's free hand comes up, palm out, flat, without turning his head. **"Don't."**
   One word, level. It is the first thing Isaiah has ever said to him that was not warm. Wes stops with one foot on the landing. (He does not get a choice. On this stair, for once, the catcher is told to stay where he is.)
5. Eight seconds. Count them on the page. The color comes back from the mouth outward. Isaiah lets go of the rail one finger at a time. He rolls his neck. He goes down six steps and picks up the ball. He does not look back. "Slept wrong," he says, to the ball. And then the grin, almost all of it: "Come on, rebounder. Two hundred don't make themselves."
6. He goes to shoot. Wes follows him out into the dark, and rebounds, and nobody talks, and Isaiah makes two hundred.
7. **Cut.** The windowsill of their room, in first light. The manila envelope, sealed. The camera does what Wes can't: it is 9:40 on the night of the thirteenth, the lounge, a commercial, a pen. *Indiana University Athletics. Walk-On Candidate Medical History.* A column of boxes in Isaiah's square, careful hand. *Have you ever fainted or nearly fainted during or after exercise?* A box, and in it, pressed hard enough to dent the page:
   **NO.**
   ~ Black. ~

**`end` summary (player-facing).** "Seventeen days. Forty tables, one word, a card in a buttoned pocket, fifty-five minutes on a floor, four minutes in a basement, and a porch at one in the morning. Somebody on your floor is not telling you something."
**Silent set.** `isaiah.bond` +1; flag `sawRail`. `isaiah.heart` is **not** set (that is E4's choice).
**Needle-drop.** Kirk Franklin from one earbud; a basketball going down concrete stairs.
**Guardrail.** Isaiah's concealment is his own. No trainer, doctor or staff member is named or implicated. The form's wording is generic.

---

## 5. CARRY-FORWARD (what E3 hands to E4 and beyond)

| Flag / stat | Set by | Pays |
|---|---|---|
| `e3door` ∈ {held, followed, asked} | `e3c1_door` | `pyle_night` opening; E6 (the Moleskine in the concourse: whether he's a person who looks); E10 texture |
| `e3cole` ∈ {nod, brother, walked}; `cole.thaw` | `e3c2_kincaid` | E5 (Cole says "call" either way); E7 Strickland's line carries a detail if `'brother'`; E8 whether Cole comes to Wes (needs ≥ −3: on `'brother'` he starts at −5 and Wes must go to McNutt) |
| `pokerNight`, `saidLambda`, `reid.radar` | `e3m1_poker` | E4 Copenhagen text option; Reid's tone on bid night |
| `warsaw` ∈ {dad, quiet, ray}; `ray.respect` | `e3c3_warsaw` ★ | E4 (Dani and Kaylee); E8: Ray's call to Wes after the dock exists only at `ray.respect` ≥ 2; breakup warmth; `fatherSon` |
| Ray's card (all roads); "took a drive Thursday" | `lobby_saturday`, `michigan_wake` | E6-E8: Ray interviews in Warsaw; the FAFSA irony needs him still unemployed in November (he is offered second shift and can't take it; room to confirm) |
| `e3kyle` ∈ {steered, oldtimes, left}; `juiceHeardPsycho`; `wes.exposure` | `e3c4_kyle` | E7: Juice, drunk at Kilroy's, says the word if he heard it. `wes.exposure` on this save ends E3 at 3 to 6: **at 3 "watch check" may be said aloud in E5; at 5 Strickland's line sharpens** |
| Kyle's photo; Cole's "small world" | `tailgate_kyle`, `vmas_lounge` | E6 (Whitney's album); E7 (Naveen recognizes the commenter) |
| `whitneyFriend`, `whitney.interest` (2-3) | `e3m2_request` | E6 album tags; E8 branch availability |
| `leak` ∈ {named, passed, history}; `withheld` ∈ {called, okay, banked}; `owedQuestion` | `pyle_night`, `porch_party` | E4: her jealousy is established canon; E7 porch fight ammunition (on the record: Tuesday was daylight-rules, the porch was not) |
| `jackass` ∈ {public, deal, history} | `e3c5_jackass` ◆ | E7 porch fight opening; E10 "don't protect me" phrasing; a Fifth Paper post in October |
| `surveyorCard`, `lot.odds` | `e3m5_surveyor` ◆ | E4 Drew's numbers; E8 JRD trace is a step shorter with the card |
| `saidDontKnow`; `daniDefined` ∈ {asked, yes, honest, unnamed}; `dani.trust` (range 3-11 → clamp 10), `dani.bond` | `dani_stopwatch` | E4 (slow, and she can't stand slow); E6 "Facebook official"; E8 breakup timing and the dock line (`asked` + E7 `DANI` = the full canon line) |
| `debate` ∈ {forces, people, frame}; `colin.bond`; `lambda.standing` | `e3c7_debate` | E7 midterm; bid night |
| `brick.interest` | `e3m8_brick` ◆ | E5 lineup; E8 barn (how early Brick turns to Sully) |
| `tack` ∈ {money, food, wait}; `tack.food`; `tack.bond`; `colinKnowsTack` | `e3c8_tack` ★ | E4 cold open (who asks whom for the ride to the VA); E8 barn gate (`tack.bond` ≥ 4) |
| `knowsBlog` (all roads); `toldHerHeKnows` / `blogComment` / `blogSilent`; `citationNeeded` | `e3c9_semicolon` | E4: on `blogSilent` she confronts him; E4 choice 5 (Drew's numbers to Caroline) presumes he knows where they'd go; E10 no-number variants unused on this save |
| `floorHasLink` | `link_floor` | Zeta's E6 paranoia confuses the two sites; the floor does too |
| `rule8` ∈ {no, vow, forfeit}; `firstCorrection` (forfeit road) | `e3m11_rule8` | Leads §4.4: the tripwire is armed. E8: if Dani ever hears him say the phrase. Two pages in the wallet on the forfeit road |
| `e3q` ∈ {name, leak, newsroom} | `e3c10_hisq` | E10: which question is truest; `'name'` seeds her line about a first byline |
| `otr.played` 3 | `porch_three` | Count |
| `nora.trust` (6-8); Nora has said "Mahler" | `e3m10_nora` | E6 Hysteria; E8 "is this you."; `wes.asks` gate needs one more ask before E10 on most roads |
| `hannah.bond` (4-6) | `e3m3_pulse` | E5 6 a.m. call; Morse gate (≥ 6) |
| `sawRail`; the sealed envelope | `tag_rail` | **E4 `isaiah.heart` choice**; E9 4 a.m. scare if secret |
| Juice at 91%; Sully's half-beat; Teo's folded sheet; Tanner stops waving; Lincoln's rewritten first line; JAC live | ensemble | E4 bids; E5 pharmacy; E7 Halloween set and the JAC post |
| Bernie took the cake, not the dress; Kasia/Audra's look; Ruth Ann named in print; Whitney's letter and check mark | cutaways | E7 (plant closing, Audra); E8 (LaGrange); E6-E10 (Whitney's list) |
| Caroline has H. Reyes on a badge and in a file | `cut_brief` | E7 Halloween: she knows who is giving the orders before Wes says a word |
| "Collect the half in October"; Sat Sep 5 / plant #11 | E1, E2 | **E4**, both. Unspent here |

**Era gauge check (bible §5.4).** Best case after E3: bond 6-7, trust 10, tension 10. This save is running hot; S1's "no kiss on any road" is therefore a writing problem, not a stats problem, from here on. E4-E5 should give trust real ways to fall.

---

## 6. WORD TARGETS

| Scene | Target | On path |
|---|---|---|
| cold_open | 1,200 | ✓ |
| dunn_meadow | 1,800 | ✓ |
| lobby_saturday | 1,600 | ✓ |
| tailgate_kyle | 1,100 | ✓ |
| ray_dock / two_days | 700 / 800 | one |
| vmas_lounge | 1,100 | ✓ |
| cut_lecture | 550 | ✓ |
| chem_pulse | 1,000 | ✓ |
| pyle_night | 2,000 | ✓ |
| porch_rounds | 1,300 | ✓ |
| dani_stopwatch | 2,400 | ✓ |
| cut_swing | 1,000 | ✓ |
| porch_party | 2,000 | ✓ |
| tea_one | 850 | ✓ |
| chapter_one | 700 | ✓ |
| tea_two | 750 | ✓ |
| chapter_two | 1,100 | ✓ |
| bunker_fight / bunker_shelf / porch_wait | 800 / 650 / 450 | one |
| open_mic | 1,000 | ✓ |
| link_floor | 700 | ✓ |
| cut_brief | 1,300 | ✓ |
| michigan_wake | 900 | ✓ |
| porch_three | 2,200 | ✓ |
| tag_rail | 500 | ✓ |

**Fixed scenes:** 27,050. **Per path:** 28,200 (shortest: `ray_dock` + `porch_wait`) to 28,650 (longest: `two_days` + `bunker_fight`), plus about 900 words of inline option responses and conditional lines: **about 29,100 to 29,550.** Written across all branches: about 30,450 plus variants. **Wes/Caroline share:** five scenes, 8,100 words (29%), plus 2,850 of Caroline and Whitney cutaways. **Floor and Isaiah:** about 7,400. **Caroline's girls:** about 3,450 in their own POV, plus the porch. **Dani:** about 6,300 across five scenes.

---

## 7. ERA AND PHONE NOTES (Sep 10 - 27, 2009)

- **Skins.** `iphone3gs` (Wes, Lincoln, Rhett, Cole 3G); `blackberry` (Caroline, Whitney, Reid, Drew, Juice); `razr` (Dani, Tack, Bernie, Hannah, Sully; Ruth Ann's Tracfone falls back to it). Isaiah's Samsung is an alarm, not a thread.
- **SMS only.** 160 characters, no receipts, no typing dots. Caroline's corrections must each fit in one or two segments; the long ones here are two. **He never sends her a text in this episode on any road.** That is the terms, and the audit checks it.
- **CORRECTIONS DESK thread, in order:** Thu Sep 10, 2:16 AM (E2) · Fri Sep 11, 6:41 PM (carried) · Sun Sep 13, 11:58 PM (manners) · **Mon Sep 14, 11:41 PM (the file; leak one)** · Tue Sep 15, 8:47 PM (the case; invitation) · Wed Sep 16, 7:02 PM (Baucus) · Sun Sep 20, 2:11 AM (the dog's tie). Seven on the screen by the end, all hers. Add `from: 'CORRECTIONS DESK'` to every item (digest bug §6.7).
- **Facebook, fall 2009.** Wall, tags, comments, likes (no reactions, no hashtags). Photos are visible to your network by default; that is how Whitney sees Kyle's picture without being friends. Friend request options: **Confirm / Ignore** ("Not Now" arrived in 2010). "In a relationship" is **not** touched this episode (E6). Statuses are free-form; "Imma let you finish" is a status format by 11 p.m. on the 13th. **Wes and Caroline are not Facebook friends and neither sends a request.** She has never been in his feed; he has never been in hers.
- **Twitter** exists in this episode only as the place a network reporter put a President's off-the-record remark. Caroline reads about it on the BlackBerry browser. Naveen has an account; nobody else on the floor does.
- **Blogspot.** Anonymous commenting is a setting. She turned it on ("a paper takes letters"); one line in `cut_brief` if `blogComment`. No hit counter on her page; Naveen's has one.
- **Cameras.** Kyle's Canon PowerShot (tagged upload the same afternoon); Lincoln's Nikon D90; Nora's film camera and a school darkroom. **No picture messages:** AT&T turns MMS on for iPhones on Sep 25 (unverified to the day); do not use it.
- **Calls.** The Sunday call (Sep 13) and Nora's Saturday call (Sep 26). Voicemail is real. Dani's greeting is "Dani. Talk."
- **No:** iMessage, emoji, group chats as a hub (Naveen's floor *Facebook group*, yes), Instagram, "ghosting," "vibe," "toxic," read receipts, GroupMe, Spotify, Uber.
- **Clothes and objects.** Tanner's blazer; Rhett's rhinestone case; Tack's UK cap and taped Razr; Colin's Nokia; Brick's whistle; Ray's Carhartt and good boots; Teddy's jersey; Caroline's Barbour, then a cream sweater and the pearls (absent at Pyle, present on the porch: track it).

---

## 8. NEEDLE-DROPS (all released by the date used)

| Scene | Song | Released | Use |
|---|---|---|---|
| cold_open | "Fireflies," Owl City | single, July 2009 | A passing car, three seconds |
| dunn_meadow | "I Gotta Feeling" · "Chicken Fried" · "Run This Town" | June 2009 · 2008 · Aug 2009 | IFC speakers · Zeta's tent · the walk back |
| lobby_saturday | "Glory Days," Springsteen | 1984 | Ray's truck (Dani's father's song) |
| tailgate_kyle | "Party in the U.S.A." · the Marching Hundred | Aug 2009 | The floor sings; the band steps off |
| vmas_lounge | "You Belong With Me" · "Single Ladies" · "Empire State of Mind" (live on the broadcast) | 2009 · 2008 · album Sep 8, 2009 | The TV only |
| pyle_night | "Pursuit of Happiness," Kid Cudi | album Sep 15, 2009 (that day) | A window on Seventh |
| porch_rounds | "Guitars, Cadillacs," Dwight Yoakam · "Youngstown," Springsteen | 1986 · 1995 | The bunker · Colin's room |
| dani_stopwatch | "Best I Ever Had," Drake | 2009 | Through the wall, turned up |
| cut_swing | "Chicken Fried" · "Kids," MGMT (faint) | 2008 · 2008 | Zeta · across the street |
| porch_party | "Kids" · "Lisztomania," Phoenix · "Paparazzi" as a polka · "With Every Heartbeat," Robyn | 2008 · 2009 · 2009 · 2007 | Rhett's playlist; Kasia at the piano |
| tea_two | The K-Rho welcome song† | invented | Two lines at most |
| michigan_wake | "Hail to the Victors" · "Mr. Brightside" | 1898 · 2004 | TV · ringtone and chorus |
| porch_three | **"Use Somebody," Kings of Leon** | 2008 | 1:05 a.m.; the pilot's song, no longer muffled |
| tag_rail | Kirk Franklin (unspecified) | — | One earbud |

**Held for later, do not use:** "I and Love and You" (E4, E10), "Down" as a set piece (E5; Juice may hum it), "Need You Now" (E5, E8), "Bad Romance" (E7), "Skinny Love" (E6).

---

## 9. REAL-WORLD CALENDAR

| Date | Event | Status | Use |
|---|---|---|---|
| Thu Sep 10 | (No anchor.) Drop/add window, registrar location | **unverified** | A stamped carbon; no building named |
| Fri Sep 11 | IFC rush kickoff, Dunn Meadow, 2-5 p.m., mandatory for rushees, every chapter present | verified (`s1_factcheck`) | `dunn_meadow` |
| Fri Sep 11 | Eighth anniversary of Sept 11; flags at half-staff | public record | One paragraph; Tack's line |
| Sat Sep 12 | IU 23, Western Michigan 19 (home) | verified; **kickoff time unverified** | Score and date only. Do not name "Family Weekend" |
| Sat Sep 12 | The 9/12 march on Washington | public record; **crowd size disputed, state none as fact** | Tanner's laptop on the 13th; his number is his |
| Sun Sep 13 | MTV VMAs; Kanye West interrupts Taylor Swift ("I'ma let you finish"); Beyoncé gives her the moment back; Jay-Z and Alicia Keys close | public record | `vmas_lounge`, TV only, quoted as broadcast |
| Mon Sep 14 | The President's off-the-record "jackass" remark is published on Twitter by a network reporter; the network apologizes | public record; **verify day and wording before drafting** | `pyle_night`; no journalist named |
| Tue Sep 15 | Kid Cudi, *Man on the Moon: The End of Day* released | recall, high confidence | Needle-drop |
| Wed Sep 16 | Senate Finance chairman's draft released without a public option | public record; **verify date** | One text; one line on the porch |
| Sat Sep 19 | IU 38, Akron 21 (away); 3-0 | verified | A clause in `cut_swing` |
| Sep (unspecified) | Health Center seasonal flu clinics; H1N1 vaccine expected in October | **unverified locally** | `cut_brief`, kept generic |
| Wed Sep 23 | A comedy-club open mic | **unverified (club name, night)** | Club unnamed |
| Fri Sep 25 | AT&T enables MMS on iPhones | **unverified to the day** | Not used |
| Sat Sep 26 | Michigan 36, IU 33 (Ann Arbor) | verified; **kickoff time and late-game details unverified** | Score; "the call" without description |
| Sep 11 - Oct 11 | IFC recruitment period; bids early October | verified span; bid day unverified | Background |

**Real people.** On a television or in the news only: Kanye West, Taylor Swift, Beyoncé, Jay-Z, Alicia Keys (the broadcast); the President (one reported remark; one prior speech); Senator Baucus (a draft). Ernie Pyle (biography, public record). Palmerston and FDR (history, in dialogue). **No invented conduct, quotation or private fact for any of them.** No real IDS staff, IFC officers, coaches or players are characters; no football player is named.

---

## 10. PLANTS [SEALED]

| # | Plant | Scene | How it reads on the surface |
|---|---|---|---|
| **3** (new) | Two fingers on the corner of one composite frame, in passing, above the landing; no year, no name, no close-up | `tea_two` beat 4 (Kasia POV) | Her mother's house; a girl who grew up on these stairs in photographs |
| **9** (new) | "I danced until I was fourteen." "Why'd you stop?" "I got tall." | `tea_two` beat 5 (Kasia POV) | A throwaway; Kasia notes she is five-seven and lets it go |
| 2 (recurrence ×2) | The first-floor powder room; the porch rail; from across the street, she turns left in the hall | `cut_swing` 6; `porch_three` 10 | Propriety; an eight o'clock; a Mass |
| 4 (recurrence) | The black notebook is **not** the one in her hand on the Meadow; a reporter's pad is. The black one stays in the bag | `dunn_meadow` 7; `pyle_night` | She went into a building |
| 1 (use) | Night three. Rule eight asked into being | `porch_three` | The game gets a jealous question |
| 5 (echo, public) | Her fury at a broken off-the-record agreement | `pyle_night` | A girl nine days into a vocation. **Canon ethic (leads §2.9), not a new plant; nothing in the prose may make it one** |

**Budget check (leads §10.7, bible §8.3):** two new plants (#3, #9). Compliant.
**Not in this episode, on any path:** #6 (no one remarks that she doesn't apologize; "That was unkind of me" and "That was a liberty" appear and nobody notes the form), #10, **#11 (there is no 5th of the month between Sep 10 and Sep 27; she is on the page Sep 10-27 freely)**, #12-#20. Graham does not toast. Nonny does not call. No one says "Bird," "Frankie," "Mrs. Carrow," or "the Library." The chair is Meredith's. No second Whitlock is mentioned in K-Rho. Sean Halloran is not mentioned. Zeta's second floor is not described.
**Ledger entries to log in leads §10.7 when written:** #3 → s1e03 `tea_two`; #9 → s1e03 `tea_two`; #2 → s1e03 `cut_swing`, `porch_three`.
**Mystery clues delivered (bible §2.5, E3):** Cole: "Kincaid." ✓ · a surveyor in the side yard ✓ · Brick meets Sully ✓ · Isaiah's medical form ✓ · plus: Cole speaking to Strickland on Zeta's porch, seen and not heard.

---

## 11. AUDIT CHECKLIST FOR THIS EPISODE

**Continuity with the save**
- [ ] `seminar`, `rule4:'plain'`, `numbersSwapped`, `pyle:'door'`, `zetaVisit`, `hotdog`, `toldDaniHannah`, `askedRuthAnn`, `noraRingtoneKept`, `youlie:'sumner'`, `wesCorrection` are each read at least once. `citationNeeded` and `firstCorrection` are treated as **unset** at the top.
- [ ] Wes never texts Caroline. Every item in the CORRECTIONS DESK thread is from her and has a `from`.
- [ ] Hannah: "since sophomore fall." Nobody says "three years."
- [ ] `dani.bond` is clamped to 10 at the top and never exceeds it. Caroline stats never exceed 10.
- [ ] Caroline is never in a scene with Nora. Reid never gets Wes's number.
- [ ] Wes rebounds at 5:15 on every morning the page touches. The romance scene is at 9 p.m.

**Wes and Caroline**
- [ ] Five scenes. **No touch** in any of them, including sleeves. The dog is the only thing both of them touch.
- [ ] Every Wes/Caroline scene has at least one laugh. One honk in the whole episode from Wes's POV (`pyle_night`); a second into a pillow in `cut_brief` on the comment road only.
- [ ] Her jealousy leaks exactly three times (a text, a sentence, a withheld game) and she denies each. She is never unkind to Dani's face. The one cruel line is accurate and costs her on the page.
- [ ] She says "Kincaid." She never says "Wes." She never says "I'm sorry."
- [ ] Rule four is never broken. He sees Reid's arm twice and asks nothing.
- [ ] Off-the-record answers are not quoted in daylight by either of them, in this episode or in its `log` strings.

**Intimacy**
- [ ] `dani_stopwatch` is dramatized from the door to the timer; no summary stands in for the sex. Heat 5, plain words, emotion-first.
- [ ] No permission ritual. Her asking is the scene; "Still you?" is character.
- [ ] The watch stays on his wrist. The quiet is not named. The marks are by her request and she says so.
- [ ] Both are eighteen and a line says so. Nora (16), Teddy (11), Little Ray (12) are nowhere near any sexual framing.
- [ ] `cut_swing`: heat 2; consensual; the camera is on her face; nothing explains the stairs.

**Ensemble**
- [ ] Each of the floor seven and Isaiah has a want, a scene beat and a changed state by the 26th. Each of Bernie, Kasia, Ruth Ann and Whitney has a scene from inside or a decision of her own.
- [ ] Whitney notices and files. She does nothing. She and Wes exchange no words in this episode.
- [ ] Jim is not a villain. Ray has a joke and the last word. Tack's child is not named or shown.
- [ ] Sully's bottle is not discussed. Juice's pills are not discussed. Only the player and Wes can add them up.

**Sealed**
- [ ] Plants #3 and #9 appear once each, in Kasia's POV, unexplained. No other new plant. #11 is impossible in this date range and is not approximated.
- [ ] The tea is never in Caroline's head. `cut_swing` and `cut_brief` contain no memory, no sister, no reason.
- [ ] `previously`, hint toasts, `log` strings, the `end` summary and `castIntro` dossiers contain nothing from leads §10 and nothing the player did not read.

**Real world**
- [ ] Real people appear only on a screen or in a news item, doing what the record shows. One quoted broadcast line. No journalist named. No football player named, no play narrated, no kickoff time.
- [ ] The parents' Saturday is not called Family Weekend. The comedy club, the registrar's building and the surveyor's client are fictional or unnamed as specified.
- [ ] No song, phone feature or slang postdates its scene. No MMS.

**Engine**
- [ ] Ten majors, eleven minors; two forks; no timed choices; most recent choice undoable.
- [ ] ★1 converges at `vmas_lounge`; ★2 at `open_mic`. `pyle_night` reads `e3door`; `dani_stopwatch` and `porch_party` read `warsaw` and `daniDefined`; `cut_brief` and `porch_three` read the three blog flags; `e3c10_hisq` option 1 is locked with a hint on `blogSilent`.
- [ ] Single-path length lands between 27,000 and 30,000 words.
- [ ] New names marked † (Gretchen Pohl, Miss Arlene, Dale, Monroe Land Surveying, ZX Housing Corp. of Indiana, the Legacy & Guest Tea, the welcome song) are checked against cast bible Part 12. Audra Kessler is bible canon (§3).
