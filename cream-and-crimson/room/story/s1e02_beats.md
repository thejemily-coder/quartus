# S1E02 — "CITATION NEEDED" — BEAT SHEET (PLAYER'S PATH)

**SEALED. Writers' room only.** Built on `season1_bible.md` §4, §5, §6, §7 (E2), §8, §9; `leads.md` §§1-4 and §10.7; `cast_bible.md`; `s1e01_canon_digest.md`; `save_after_s1e01.md`; `DECISIONS.md` (including the post-pilot showrunner notes). Passages marked **[SEALED]** touch leads §10 and must never surface in player-facing text, recaps, dossiers or hints.

**Read before drafting:** the canon digest §0 (how the save resolves), §4 (facts not to contradict) and §5 (runners). If this sheet and the digest disagree about what the player read, the digest wins.

---

## 0. EPISODE HEADER

```js
CC.registerEpisode({
  id: 's1e02', season: 1, number: 2,
  title: 'Citation Needed', subtitle: 'Two weeks. One speech.',
  airDate: '2009-08-27',
  era: { phone: 'iphone3gs', social: 'fb2009' },
  previously: [
    'Move-in day. A futon up five flights, and Dani Castellano: "Not tonight, Carmel. I want you to think about it."',
    'A fire escape behind Zeta Chi. Caroline Whitlock, three guesses, and a game with rules: off the record.',
    { cond: "has('saidHeDid')",  text: '"I hope he deserved it." "He did." "Good."' },
    { cond: "has('toldTeach')",  text: 'Off the record, you told her what you wanted to be before somebody explained what was sensible.' },
    { cond: "has('wristJob')",   text: 'You got Ruth Ann out of a room with one sentence and somebody else\'s name.' },
    { cond: "has('wristLine')",  text: '"I\'d really like us both to have a good night."' },
    { cond: "has('firstCorrection')", text: 'She wrote a correction about you. You signed it. You kept it.' },
    { cond: "chose('c10_texts',0)", text: 'Two texts at 1:25 a.m. You answered the 219 number.' },
    { cond: "chose('c10_texts',1)", text: 'Two texts at 1:25 a.m. You answered Hannah.' },
    { cond: "chose('c10_texts',2)", text: 'Two texts at 1:25 a.m. You answered nobody.' },
    'Isaiah: "You rebound?" "I used to catch." "That\'s not a no."',
    '"Is there a tomorrow?" "Obviously."',
    'In the Zeta basement, a legal pad: "Get the Carmel kid. Kincaid."'
  ],
  castIntro: ['kasia','dot','bitsy','lowell','jimmy'],
  start: 'cold_open',
  scenes: { ... }
})
```

`previously` is player-knowledge only. The last line is from `tag_den`, which the player read. Nothing from leads §10, no plant is named, and the Swine List is **not** recapped (it is the player's to remember, not ours to underline).

**Span.** Thu Aug 27, 2009, 5:14 a.m. → Thu Sep 10, 2:31 a.m. Fourteen days. The episode is a calendar: Welcome Week, the first week of classes, Labor Day, one Wednesday night.

**Shape.** Three acts, 21 scenes written, 19 on any one path. **Two forks**: ★1 Lowell's seminar or the Kelley section (one branch scene each); ★2 Rule 4 (two versions of the last Wes/Caroline scene, two lengths of the desk scene after it, two versions of the tag). **Ten major choices, seven minor.**

**Length.** Pilot length: about **29,200 words on any single path** plus about 1,000 of inline option responses; about 32,100 written across branches (targets in §6). This is the showrunner's standing length for every episode.

**What this episode must do.**
1. Make the two weeks feel like college beginning: a floor becoming a family, a girl on five becoming a habit, a class he was not supposed to take.
2. Give Wes and Caroline **five more encounters** on top of the bible's one, so that by the vending machine the player feels a friendship that has been running in daylight on the surface and somewhere else underneath. Nobody says what it is. They do not touch, except two shoulders against a vending machine that neither of them moves.
3. Deliver the first time with Dani: explicit, funny, heat 4, and about being wanted without history.
4. Give the floor (Isaiah, Sully, Teo, Juice, Tanner, Naveen, Lincoln) and Caroline's girls (Bernie, Ruth Ann, Whitney, Kasia) storylines with their own beginnings and their own stakes, not reaction shots.
5. Earn the title on any path: "citation needed" enters the show through Naveen and Lowell, and the player may finally aim it at Caroline.
6. Complete plant #8 and lay plant #5. Nothing else new from the sealed ledger.
7. End on two anonymous mastheads born the same night, and one fact Wes does not have.

**Stats in play.** `wes.temper` (resets to floor: 2), `wes.temperFloor`, `wes.politics` (1), `wes.want` (0), `wes.asks` (0), `wes.grades` (6), `wes.rep`, `wes.exposure` (2); `caroline.bond/tension/trust` (2/1/5), `caroline.ledger` (0, untouched this episode); `dani.bond/trust` (8/0); `hannah.bond` (4); `nora.trust` (6); `reid.radar` (1); `isaiah.bond` (0), `lincoln.bond` (1); new this episode: `ruthann.bond`, `bernie.bond`, `teo.bond`, `sully.bond`, `tanner.bond`, `colin.bond`, `whitney.interest`; `otr.played` (1).

**Silent set at the top of `cold_open`:** `setStat: {'wes.temper': 2}` (reset to floor).

---

## 1. HOW THIS SAVE BENDS THE BIBLE'S E2

| Save fact | What it changes here |
|---|---|
| ★1 was `stairs_politics` ("To be asked. Before, not after.") | The vending-machine argument opens on **his own line turned against him**: a public option is the government asking. The interview register returns; she leads and he makes her work |
| `saidHeDid` | When he adds "no questions about my hand," she answers: "You've said two words about it. On the record, incidentally. I've checked the chronology. I have never repeated them." It is the first time he learns "He did" was said *before* the game began, and that she has been keeping it anyway |
| `toldTeach` | Her off-the-record question on night two is about the classroom (seminar path) or about the pen he put down (Kelley path). She is the only person in Indiana who can ask it |
| No `firstCorrection`, no `citationNeeded` | No correction has ever been written. The first one of the series is written in this episode (by him, or by her, or by text in the tag). "Citation needed" is new to them |
| `wristJob` | Ruth Ann cannot lie and so heard the lie she walked out on. She comes to say so. The episode's first major choice is whether he asks her what she would have wanted |
| Dani road, heavy petting on the stairs, `c11_last` Flirt (kissed her and walked off without a word), `dani.bond` 8, `dani.trust` 0 | Saturday is not a first move, it is a continuation, and she has been telling Kristen about the walk-off for two days. Trust at 0 means everything she learns about him this episode (a Hannah, a sister's ringtone, a hand he keeps off her) she learns by accident |
| Liked Hannah's status; never answered her text | Hannah's Thursday follow-up is dry, not hurt. "you eating?" arrives on Labor Day |
| `c02_hand` Question back, `lincoln.bond` 1 | Lincoln, denied an answer, runs the experiment: he asks everyone *else* what happened to the hand. Dani and Caroline give him the same answer on the same night |
| `reid.radar` 1 ("sir") | Reid recruits him hard and warmly, in front of Caroline |
| `c00_nora` Joke | The 2:20 a.m. phone glow at the end of the pilot was **Nora** (room decision). Her text ends "dont say accounting" |
| `c01b_grip` Truth, `fatherSon` 6 | Jim, on the Sunday call: one question that is not about the hand |
| `reboundsEarly` not set | The cold open is **day one** of rebounding, on two and a half hours of sleep |

**Changes to the bible's outline (logged in bible §10):** Reid's invitation moves from the Kelley steps to the EKU tailgate so Caroline can be standing there. Dani's first meeting with Caroline is a **Dani-POV cutaway**. The K-Rho "dirty rush" brunch is off-site; the house's front rooms and stairs are held for E3's legacy tea. Kasia enters the show here, through Dot Pemberton's kitchen. Wes and Caroline get a lawn, a lecture hall, a sidewalk, a tailgate and a library before the lounge. The game is deliberately **not played** between Aug 27 and Sep 9; the bible's "night two" is still Sep 9.

---

## 2. BRANCH MAP

```
ACT ONE  cold_open ─ lawn_debt ─ funeral_lounge ─ dani_first ─ cut_sunday
ACT TWO  a_language
            ★1 (e2c4)  ┌─ seminar_wed ─┐
                       └─ kelley_wed  ─┴─ cut_pyle ─ pyle_sidewalk ─ eku_night ─ labor_euchre ─ wells_night
ACT THREE cut_read_tues ─ cut_desk ─ joint_session ─ vending_machine
            ★2 (e2c9)  ┌─ lot_game  ─┐
                       └─ lot_early ─┴─ desk_close (short / long by flag) ─ tag_fifth (text / link by flag) ─ END
```

**Forks:** `e2c4_seminar` (★1), `e2c9_rule4` (★2). Every other choice is an inline variation.
**Who else each fork moves (bible §6.1).** ★1: Colin gets his recruit or keeps a door open; Isaiah is proved right or goes quiet about it; Whitney gets a seat next to Wes or does not; Caroline's off-the-record question changes. ★2: Caroline gives a phone number or leaves early; Dani gets a short night or a long one; Naveen's link reaches the floor or does not.

---

## 3. CHOICE INDEX

| # | id | Scene | Kind | Gist |
|---|---|---|---|---|
| m1 | `e2m1_nora` | cold_open | minor, phone | Nora's 2:19 a.m. text |
| 1 | `e2c1_ruthann` | lawn_debt | **major** | "It wasn't true, what you said." |
| 2 | `e2c2_first` | dani_first | **major** | How he comes to her bed |
| 3 | `e2c3_ring` | dani_first | **major**, hidden ◆ | "Mr. Brightside" |
| m2 | `e2m2_whitney` | a_language | minor | Whitney introduces herself |
| 4 | `e2c4_seminar` | a_language | **major ★ FORK 1** | Lowell's pen |
| 5 | `e2c5_pyle` | pyle_sidewalk | **major**, hidden ◆ | A girl looking at a door |
| m3 | `e2m3_reid` | eku_night | minor | "Come see us first." |
| 6 | `e2c6_eku` | eku_night | **major** | The R or the hot dog |
| m4 | `e2m4_hannah` | labor_euchre | minor | "Who's Hannah?" |
| m5 | `e2m5_eating` | wells_night | minor, phone | "you eating?" |
| m6 | `e2m6_wells` | wells_night | minor | Closing time |
| 7 | `e2c7_youlie` | joint_session | **major**, hidden ◆ | "You lie!" |
| 8 | `e2c8_option` | vending_machine | **major** | "It's dead." |
| 9 | `e2c9_rule4` | lot_game head | **major ★ FORK 2** | Rule 4 |
| m7 | `e2m7_herq` | lot_game | minor | Her question |
| 10 | `e2c10_hisq` | lot_game | **major** | His question |

On the `lot_early` path the player sees nine majors and six minors. The engine's one-step undo applies everywhere. No timed choices.

---

## 4. SCENE-BY-SCENE

### ACT ONE — WELCOME WEEK

---

#### `cold_open` — "Five-Fifteen"
**Location:** Briscoe 4, then the SRSC, court 6 · **Time:** Thu Aug 27, 2009 · 5:14 AM · **POV:** wes · **Heat:** 0
**Writer type:** LEAD / ROOMMATE · **Target:** 950 words
**Purpose.** Wes in motion on the first morning. The outlet is established and it is silent. Isaiah's want, said with a body. One seed for his heart that nobody can read yet.

**Beats.**
1. Open on the watch on the desk: 5:14. He slept two hours and thirty-four minutes and the watch knows it. Isaiah's Samsung goes off under a pillow. Isaiah, already tying a shoe, does not ask. He holds up a second basketball. Wes climbs down from the top bunk. (Do not write a conversation. "That's not a no" was yesterday.)
2. The walk in the dark: the stadium lot, the Accord under its light, sprinklers. The watch goes on his wrist and stays on. He rebounds wearing it.
3. The SRSC. (Do not state an opening hour; the pilot put Isaiah here at 5:15 and that is canon.) An empty court, one bank of lights. **Nobody talks.** Write it as rhythm: the shot, the net or the rim, Wes under it, the two-hand outlet into Isaiah's shooting pocket, the next shot. A catcher's job with the mask off. He knows where the miss is going from the release. Isaiah makes two hundred; he counts makes, not shots. Free throws last, and he prays before each one, lips only.
4. **Seed (do not underline):** around make one-seventy Isaiah stops with his hands on his knees for what he would call a three-count. Wes, who caught pitchers for eleven years, counts five. Isaiah straightens, grins, holds out his hands for the ball.
5. The only dialogue, at the door on the way out. Isaiah: "Same time tomorrow." Wes: "Okay." (The *agreement* okay. Short. Warm.) Isaiah: "You didn't say one word in there." "You didn't either." "I was working. What were you doing?" Wes thinks about it honestly. "Nothing." "Mm. Looked good on you."
6. Sun coming up over the stadium on the walk back. He looks at his phone for the first time since last night. **Phone beat and choice `e2m1_nora`.** Below Nora's thread, Hannah's from 12:14 a.m., still unanswered. One sentence: it is ten to six, which is Hannah's hour (she runs at six), and he knows that, and that is why he doesn't. 
7. **Card:** CREAM & CRIMSON, then the episode title.

**Silent `set`.** `wes.temperFloor` −1, `isaiah.bond` +2, flag `rebounds` (the outlet is on for the season unless broken).

**Phone (owner: wes, app: sms, thread: Nora).** 2:19 AM: "you up" / 2:19: "no" / 2:20: "ok. who are you down there actually" / 2:20: "dont say accounting". (This is the white square on the ceiling at the end of the pilot. Length is medium because `nora.trust` is 6; at ≤ 4 it would be the first two lines only.)

**Choice `e2m1_nora` (minor, phone).**
| Option | Tag | fx | Result |
|---|---|---|---|
| "a rebounder. as of an hour ago." | Truth | `nora.trust` +1 | Nora, at 6:02, from first period: "that's not a major either. better tho" |
| "go to sleep" | Deflect | — | "it's 6. i'm at school. you go to sleep" |
| "ask me sunday. i'll actually answer." | Promise-adjacent | flag `noraSunday` | "k." Then: "i'm going to." (He does not say *I promise*; he never does. Pays in `labor_euchre`.) |

**Needle-drop.** None. The ball. Kirk Franklin leaking from one of Isaiah's earbuds on the walk.

---

#### `lawn_debt` — "Signed For" · **TIER-1** (first daylight Wes/Caroline)
**Location:** The lawn by Showalter Fountain and the Auditorium, a Welcome Week food festival · **Time:** Thu Aug 27 · 4:20 PM · **POV:** wes · **Heat:** 0
**Writer type:** LEAD-BANTER + CAROLINE'S GIRLS · **Target:** 1,700 words
**Purpose.** The mess a rescue leaves. Ruth Ann and Bernie get Wes to themselves before Caroline does. The first daylight meeting: the game cannot be mentioned, so everything is surface, and the surface is very good. He learns she described him to someone.

**Staging.** Free food on paper plates, a DJ, eighty-eight degrees. (Call it "the Welcome Week thing on the Auditorium lawn"; do not name CultureFest, date unverified.) The floor is scattered across the grass: Sully flat on his back with a bag of ice on the knee, Lincoln photographing the fountain's fish with the Nikon, Juice reading a syllabus he printed early. Wes is on the low limestone wall at the edge, where he can see everybody.

**Beats.**
1. **Phone (sms, Hannah, 1:07 PM):** "you liked my status and didn't text back. that's a very specific kind of alive" / "dez's photos say you made it home. that's all i needed. go be eighteen." No choice. He reads it, and it is exactly kind enough to be hard. He types "home. fine. sorry" and sends it fourteen hours late. (This closes the pilot's unanswered text on every path where he didn't answer.)
2. Two girls cross the lawn toward him in a straight line, which nobody does at a festival. The one with her hair pinned up is in front. The one in the Forest Park hoodie stays six feet back, like a second at a duel, eating an egg roll.
3. **Ruth Ann.** She has rehearsed. She holds out a small bottle of hand sanitizer first ("The nursing school gave us forty. There's a flu.") and then her hand, and the handshake is the second time she has signed for something with him. She is frightened of him and it is all over the handshake and she does it anyway. "I came to thank you properly. And to tell you a thing. It wasn't true, what you said. Bernie wasn't looking for me. I knew when you said it. I went anyway. I've had a night to think about whether that makes it my lie too." **Choice `e2c1_ruthann`.**
4. **Bernie**, arriving at her own speed: "You used my name." "I did." "You'd never met me." "I heard it upstairs." A long Dubois County look. "Huh." Then: "I've decided it's fine. I'm Catholic. I'm keeping score for later." She does not come closer than she has to, and she doesn't pretend otherwise.
5. Ruth Ann, who volunteers what other people would trade: "Caroline said you'd be near a door. Or at the edge of something. I looked at the doors first." Wes: "Caroline said." "She described you, so I'd find you. It was a very good description. She left out that you were tall. She said I'd know by how you sat." He looks at how he is sitting.
6. **Caroline** arrives carrying three lemon ices in a paper tray, Barbour over her arm in August, at public width. She has heard Ruth Ann's last sentence and her left cheek has already dealt with it. "Kincaid." "Whitlock." Bernie watches the two words go by like a customs officer.
7. The daylight exchange (key lines; keep it under ninety seconds on the page):
   - Wes: "For the record. Your forecast came in. Sullivan, left shoulder, eight-tenths of a mile." She takes the notebook out in front of God and Bernie, writes four words, caps the pen. "Noted." Bernie: "Is that the planner?" "It's a planner."
   - Wes: "Is this tomorrow?" Caroline: "It is four twenty-six in the afternoon. I think you'll find the rules say *night*." "I didn't write them." "No. You'd have left loopholes." "So tonight." The cheek, half a second. "I haven't decided."
   - Caroline, of the lemon ice she has not offered him: "I only bought three. I didn't know you'd be here." Ruth Ann: "You said he'd be by a—" "Ruth Ann. Eat your ice."
   - Bernie, flat: "We're in Read. Third floor. She has a car. You're the one by the stadium?" "Briscoe. Four." Caroline did not ask and now has it. So does he.
8. She goes. Her exit line has a hinge in it: "It's lovely to see you in daylight, Kincaid. You're shorter." "I'm sitting down." "Are you? I'd have said crouching."
9. Ruth Ann, last, alone with him for six seconds: "You two talk like the bishop and his brother. Nobody else gets a turn." She says it kindly. Then she catches up to the others.
10. Tail (one paragraph): that night he does not go looking for a fire escape. He is at the Center Desk until midnight not helping Dani sort mail. He does not go looking twice. (The player learns in `cut_sunday` what she was doing.)

**Choice `e2c1_ruthann` (major, dialogue).** Prompt: *"I went anyway."*
| Option | Tag | fx | Hint | Result |
|---|---|---|---|---|
| "No. It wasn't true. Would you rather I'd left it alone?" | Ask | `wes.asks` +1, `ruthann.bond` +2, `caroline.trust` +1, flag `askedRuthAnn` | "Ruth Ann will remember that." | Nobody has asked her that about anything. She takes it seriously for a full breath. "No. I'd rather you had asked me first. But there wasn't time, and I know there wasn't. So I've decided it was a door and not a lie. I'm allowed to decide that." (Caroline, twenty feet off with the tray, hears the question. That is the trust.) |
| "It got you out of the room." | Plain | `ruthann.bond` +1 | — | "It did. I'm only telling you what it cost. It isn't much. I just don't like to owe a thing and not say it." |
| "Next time I'll use my own name." | Joke | `bernie.bond` +1 | — | Ruth Ann, puzzled: "Would that have worked?" Bernie, arriving: "Use a saint's. They don't check." |
`log`: "Ruth Ann Yoder came to say thank you, and something else."

**Rule.** Ruth Ann is afraid of him and kind to him. Bernie is a little afraid of him and says so in E2 (`joint_session`). Only Caroline is unafraid.
**Needle-drop.** "Good Girls Go Bad" (Cobra Starship) from the DJ tent, then the fountain.

---

#### `funeral_lounge` — "Nine Minutes"
**Location:** Briscoe 4 lounge · **Time:** Sat Aug 29 · 11:40 AM · **POV:** wes · **Heat:** 0
**Writer type:** FLOOR ENSEMBLE (comedy with a floor under it) · **Target:** 1,500 words
**Purpose.** The floor on day four, each with a thing started. Kennedy's funeral on the cage TV. The first person at IU to tell Wes what he is, and it is his roommate.

**Beats.**
1. The people's couch and the University's couch, both occupied. CNN: the Mass in Boston, the basilica, rain. **Tanner** has put on a collared shirt for it ("He was a United States senator. You dress.") and is being decent, which annoys **Naveen** more than indecency would.
2. **Naveen** debuts the pad: yellow Post-its, each hand-lettered **[citation needed]**. Tanner says Kennedy "basically invented the welfare state" and gets one on the forehead. Naveen: "It's a Wikipedia thing. It means I love you but prove it." By the end of the scene there are four on Tanner, one on the vending machine ("COLD DRINKS") and one on Sully. (The title's first appearance. It must be a floor joke before it is anything else.)
3. **Teo** comes in from the bookstore with a receipt he reads aloud like a charge sheet: five hundred and forty dollars. He bought two books. "The rest I'm gonna library." He and Wes are in the same Finite section. Wes offers the book. Teo: "I'm not borrowing it. We split it. I take Tuesdays and Thursdays. I pay you thirty." "You don't have to—" "Thirty, Kincaid." Wes: "Okay." (The *you're right* okay; Teo hears it. `teo.bond` +1. This is the E4 dues choice in miniature: write Teo's terms as dignity, not pride.)
4. **Juice**, on the floor with a chem syllabus and a highlighter, doing the math out loud: quiz one is Tuesday the eighth; if he sleeps six hours a night he is eleven hours short by then; if he sleeps five he is four short; "so the question is where a person *gets* four hours." Nobody answers. (The answer is `cut_read_tues`.)
5. **Sully** needs the knee wrap from his desk drawer and sends Wes, because Wes is the one you send. In the drawer, under the wrap: an orange pharmacy bottle. Wes is an orthopedic surgeon's son; he reads labels the way other people read cereal boxes. Oxycodone. Quantity sixty. No refills. Filled in February. It is nearly September and the bottle is more than half full. He puts the wrap on top of it and closes the drawer. (No choice. A thing he has seen. Do not let him do the arithmetic on the page.)
6. **Lincoln**, to the screen, pen out: "Why does America bury a senator like a king? You fired your king." And Wes answers. He means to give it one sentence. It runs: the three brothers, 1963, 1968, why Arlington, why that hill, who else is on it, what a country does with a family it could not protect. He does not notice the room go quiet. He does not notice he is standing. When he stops, the Mass is at the eulogies and **Isaiah** is in the doorway, back from the HPER, looking at his watchless wrist as if it had a watch. "Nine minutes."
7. On the TV, Ted Kennedy Jr. tells the story of the hill: twelve years old, a new artificial leg, ice, his father waiting at the top. The lounge watches it. **Sully**, whose knee ended the only thing he was ever going to be, is wrecked by it and furious about being wrecked. "I'm not crying. It's the pills." A beat too long before anyone laughs. Wes does not laugh.
8. **Isaiah**, sitting down next to him on the people's couch, low: "You know you just taught a class." "I answered a question." "For nine minutes. To a dude from China and a dude from eight minutes away. Nobody does that for money, Wes. You want to teach. Don't lie." Wes answers with a more interesting question ("How was the run?"). Isaiah lets him, and lets him know he was let. "Fine. Keep it. I'm gonna say it again in a month."
9. **Phone (sms, the 219 number; he has saved it as "Dani (5)"):** "8. my floor. dont eat garlic". Then, ninety seconds later, because she rations: "or do. idc. 8". Sully reads it over his shoulder and says nothing, with enormous effort.

**Real people.** Kennedy family members appear only on the television, doing what they publicly did on Aug 29, 2009. No invented words for any of them; paraphrase the hill story, do not quote at length.
**Needle-drop.** "Panis Angelicus" from the TV (the funeral Mass), under the Post-its.

---

#### `dani_first` — "Paperwork" · **TIER-1** (the romance scene)
**Location:** Briscoe 5, Dani's room · **Time:** Sat Aug 29 · 8:05 PM - 12:35 AM · **POV:** wes · **Heat:** 4 (explicit)
**Writer type:** LEAD-ROMANCE (explicit, comic, literary-raw) · **Target:** 2,700 words
**Purpose (bible §4.1).** *Being wanted without history.* The comic engine: his history keeps walking into the room as objects (his father's bolt, his mother's sheets, his sister's ringtone) and she keeps throwing it out. The one piece of history she touches, she touches without asking. Both are 18; say her age in passing early ("eighteen since March," or the FAFSA joke) so it is on the page.

**Showrunner's note on consent and carefulness (binding).** No verbal permission beats. No "is this okay." Her willingness is never in doubt for one line: she invited him, she starts it, she directs it, she says what she wants in the imperative. **His carefulness is character, not procedure**: a boy who is afraid of his own hands and is keeping them on a lead. Write it in the body: weight on his forearms, never on her; the right hand flat on the mattress or the wall instead of on her; a grip that stops a degree short of a grip; turning her on top so that he is the one underneath. She reads it as manners until she doesn't. She teases it ("stop filing paperwork"). She does not diagnose it. By the end of the scene it has loosened by one notch, and both of them noticed.

**Beats.**
1. Her door at 8:05. She opens it already talking. She has been on desk doubles since Thursday and has had two days to be annoyed at how Wednesday ended: "You walked off. Without a word. Like a guy in a movie. I was mad for an hour and then I told Kristen about it for two." The room has become hers in three days: the Bears fleece, a string of lights, a euchre deck, a milk crate of library books for a mock-trial callout she is going to on Tuesday. The futon is upright. The box labeled **DANI - DON'T** is on the wardrobe shelf.
2. **The sheets.** The bed is made with a set he recognizes, creased from the plastic. He says nothing. She says: "Don't. I know whose they are. Nobody else's mother buys a spare set for a stranger. I'm gonna say thank you to her face, and you're not gonna help." (Ellen comes down Sep 12; this is a promise for E3.)
3. She has an iPod in a dock with a cracked screen, her cousin's old one: "Paparazzi." Through the wall, someone else's speakers: "Electric Feel." The two songs do not go together. Neither of them turns anything down.
4. Talk first, for exactly as long as she can stand it, which is one peppermint. Then she takes the wrapper out of his hand. "So. Did you think about it?" "Yes." "For how long?" "Seventy hours." "You *counted*." "I estimated." She kisses him the way she did on the landing, like a red light.
5. **Choice `e2c2_first`.** (Three ways into the same scene. In all three she is the one who escalates.)
6. **The scene** (literary-raw; plain words; her directions in the imperative). Clothes: the polo he has only seen her in at the desk is gone and she is in a tank top and running shorts; she pulls his shirt over his head and looks at him like a hand of cards she likes. Her skin is hot; the room has no air. She is small and strong and completely unselfconscious. He is on his back on his mother's sheets because he put himself there, and she notices that he did. His mouth on her breasts; her hand on the back of his head, pushing. His hand between her legs, and she is wet and says so, pleased, and rides his fingers with her own hand over his, setting the pressure herself because his is a degree too light. "Harder. I'm not a lamp." He doesn't get it. "Your mom's lamp. The towels. You're holding me like something she wrapped." He laughs, a real one, into her collarbone, and something in his hands lets go a notch.
7. **The box.** She stands on the desk chair to reach DANI - DON'T. Inside, among other things he is not allowed to look at: about forty condoms. "The Health Center had a bowl. I'm a 21st Century Scholar, Carmel. I know a subsidy when I see one." She tears one open with her teeth and puts it on him herself, briskly, watching his face while she does it.
8. She sinks onto him and stops and breathes and laughs at the ceiling. Then she moves. Write what he feels plainly: the heat of her, her weight, which is nothing; her thighs; how loud she is, and how it is the first sound in seventeen months that asks him for nothing. His hands are on her hips and then, because he doesn't trust the grip, flat on the sheet. She takes the right one off the sheet and puts it back on her hip and holds it there with her own. "Stop filing paperwork. I'm not a claim." He holds on. The futon, six feet away, creaks in sympathy with nothing; Jim's bolt is in it and it holds, and Wes has one clear, terrible thought about his father's washer and gets rid of it.
9. She comes first, hard and surprised, with her face in his neck, swearing in Region. He follows a minute later with her hand flat on his sternum, and the sound he makes is the loudest thing he has done in Bloomington.
10. **The knock.** Three raps. The RA: "Castellano? It's Steph. It's after eleven and I can hear, like, *everything*." Dani claps her hand over **his** mouth, which is the wrong mouth, and shakes with laughter so hard the bed moves, which is the wrong direction. "Sorry, Steph! It's a *movie!*" "…Which movie?" Dani, eyes on Wes, hand still over his mouth: "It's foreign."
11. **The ringtone.** In the quiet after, both of them still catching breath and laughing, with her off him and the sheet pulled up: the opening riff of "Mr. Brightside" from his jeans on the floor. The screen says NORA. Dani reads it upside down. "Is that your *sister*?" The scene stops dead and becomes a different scene. He silences it. Dani: "Your dad's bolt. Your mom's sheets. Your sister's on the *phone*. Is there a grandma in the closet? Your whole family's in my room, Carmel." **Choice `e2c3_ring`.** (Guardrail: the call lands in a pause, with the bodies covered and the moment over. Nora is a name on a screen and a joke about interruption. Nothing about her is described.)
12. **The knuckle.** Later, the lights still on, "Paparazzi" having come around again. She has his right hand, turning it over like she did on the landing. She looks at the sunk knuckle. He waits for the question the way you wait for a pitch. She kisses it, once, without ceremony, and puts the hand on her stomach, and starts telling him about her Tuesday. *She never asks.* For the first time in a year and a half he does not feel like a patient. (Canon beat; one paragraph; do not explain it.)
13. She throws him out at 12:35. "I don't do sleepovers. Kristen counts shoes." At the door: "Hey. Wesley James." He turns. "Don't think about it for seventy hours this time." 
14. One flight down. Isaiah is awake. "Lord, bless my roommate Wes, who's from Carmel, which ain't his fault, and who smells like peppermint. Amen." "…Thank you." "I just put in the request."

**Choice `e2c2_first` (major, action).** Prompt: *Her bed. Her lead, mostly.*
| Option | Tag | fx | Hint | Inline result |
|---|---|---|---|---|
| Go slow. Keep his hands where he can see them. | Careful | `dani.bond` +1, `dani.trust` +1 | — | He is so deliberate she stops with her forehead on his: "Carmel. You're filing paperwork. In triplicate. I already signed." She takes over inside a minute, delighted. The carefulness is foregrounded; she teases it twice more in the scene |
| Follow her. Go where she puts him. | Let her lead | `dani.bond` +2 | "Dani will remember that." | "Oh, he takes *direction*." She runs it like a coxswain: "Pivot." He does. They both crack up |
| "I've only ever done this with one person. I'm new at new." | Truth | `dani.trust` +2, `dani.bond` +1, flag `newAtNew` | "Dani will remember that." | A beat where she could make it a joke and doesn't. "Well. She did okay." Softer: "I'm not grading." Then: "I'm grading a little." She now knows there was a one. She does not ask the name |
All continue to beat 6. `log`: "Saturday night, the fifth floor."

**Choice `e2c3_ring` (major, hidden ◆; no hint on any option).** Prompt: *"Change it. I'm not doing that with The Killers narrating."*
| Option | Tag | fx | Result |
|---|---|---|---|
| "It stays. It's a tax." | Keep | flag `noraRingtoneKept` | "A tax on what?" "On not picking up." She studies him. "Okay. That one I'm not touching." (She has just learned there is something there. `dani.trust` unchanged; she files it.) |
| Turn the phone face-down. Change nothing. | Keep, silently | flag `noraRingtoneKept`, `wes.want` −1 | He lets her think he'll do it later. She knows he won't. "Mm-hm." |
| Hand her the phone. "You pick." | Change | `dani.bond` +2, `nora.trust` −1 (silent) | She gives Nora the default marimba, "like everybody else's sister." He watches her do it and feels something small go out, like a pilot light. Pays E6, E9, E10 |
Pays: E9 (the ringtone as an anchor) and E10. In E3 Nora calls in front of someone and it either plays or doesn't.

**Phone.** One missed call, NORA, 11:47 PM. No voicemail. (He calls back Sunday; see `labor_euchre`.)
**Needle-drops.** "Paparazzi" (her dock); "Electric Feel" (through the wall); "Mr. Brightside" (eight bars).

---

#### `cut_sunday` — "Dirty Rush" (cutaway) · **TIER-1** (Caroline POV; sealed-aware)
**Location:** Read Center (Thursday night, in flashback); the back kitchen of Kappa Rho; the Runcible Spoon; the curb outside Zeta Chi · **Time:** Sun Aug 30 · 10:15 AM - 1:50 PM · **POV:** caroline · **Heat:** 0
**Writer type:** CUTAWAY-CAROLINE + HER GIRLS · **Target:** 1,600 words
**Purpose.** Her four days. The thing the player wishes they could tell Wes; the thing they're glad he can't see. Kasia enters. The legacy machine, played as comedy. The answer to the "K" on Meredith's map.

**Beats.**
1. **Thursday, backward (250 words).** She said *tomorrow*, and tomorrow was Thursday. At 9:40 Thursday night she stood in the Read lobby with the Barbour over her arm and her car keys in her hand. At 9:52 she went back upstairs. (She notes both times; let the reader notice that she is not lying to anyone and still gives them to the minute.) **The thing the player wishes they could tell Wes:** twelve minutes, with her keys out.
2. Upstairs that night, Ruth Ann on her bed with her hair down for the first time, braiding it for sleep. About him, plainly: "He frightens me. Not because he's unkind. Because he's so careful. My father's brother was careful like that." Caroline: "Careful how?" "Like a man carrying something hot through a room with children in it." Caroline does not write that down. She will be able to recite it in ten years.
3. **The thing the player is glad he can't see.** Her laptop, the IU network, his profile, which she does not friend (a friendship would post to a feed Reid reads). His wall: *Kyle Brandt: KINCAID. heard ur in briscoe?? club baseball tryouts the 14th. come catch.* His tagged photos: 61. She goes back to the spring of 2008 with a reporter's patience. A backyard, May: his right hand in a blue splint, his left held by a girl with a dark ponytail. The tag: **Hannah Reyes** (Indiana University). She looks at Hannah Reyes for four minutes. Then the notebook, the newest lines only: *Splint, R. hand, May '08 (photo). H. Reyes: IU. Forest.* She looks at what she has just done, which is open a file on a boy she talked to for two hours. She does not cross it out. (Her jealousy is about provenance, not sex: somebody was there for the part she has two words about.)
4. **Sunday. The "K."** The small neat K on her mother's map is a Tudor house on North Jordan with ivy to the eaves. She is not allowed inside until January and everyone is going to bend that for her. **Dot Pemberton** (67, house mother since 1982) meets her at the kitchen door and keeps her in the kitchen. "I can't have you in the front rooms till January, honey. Panhellenic would have my head. A kitchen's not a room. It's a utility." Pound cake in foil. Patsy Cline on a radio. "Your mother sat on that exact stool. She had better posture and worse judgment about shoes."
5. Already at the kitchen table, with a slab of cake and a septum ring flipped up out of sight: **Kasia Kowalczyk** (18, Kokomo, Docs, a grown-out bleach stripe). Dot, IU class of 1964, was a Lamb with Kasia's grandmother: "Halina† Kowalczyk taught me to smoke on the fire escape of this house in 1962. Don't tell the girls." Kasia is here because her Babcia made her promise. She takes out a T-mobile Sidekick, flips the screen, and plays a voicemail for Dot at the table: an old woman, in Polish and then English, "…and smile with the bottom teeth, Kasiu, that's where the truth is." Dot has to turn around and do something at the sink. (**Seed, load-bearing for E5:** the only recordings of Babcia's voice live on that phone.)
6. Kasia and Caroline, walking down the drive after: "Who taught you to smile like that?" "My mother. She was a sniper." Kasia laughs with her whole face. "Okay. I'm from Kokomo. We just say the thing. So: I'm doing this for a dying woman, I don't own a cardigan, and I think you're the only one in there who knows it's a costume." Caroline: "Ring up for them. Down for you." "Is that advice?" "It's a schedule." (The coaching starts. Caroline wants this girl's nerve like other people want a coat.)
7. **The Runcible Spoon, 11:30.** She is having brunch alone at a two-top. At the four-top eighteen inches away, by total coincidence, is **Bitsy Hargrove**, K-Rho president, and three seniors. Recruitment rules forbid them to speak to a potential new member before January. Bitsy, to her own pancakes: "We are not speaking. This is me, not speaking to you. Your mother is a legend, which is a lot to live up to. Or down to. Pass the syrup." Everyone not-talks to her for forty minutes: about her mother's composite, about where she is "planning to study" (Kelley, or something nice), about Reid. She is perfect. She is also counting how many times the word *mother* is said (eleven) and how many times anyone asks her a question that isn't a compliment (none).
8. At the counter, alone, facing the mirror behind the pie case: **Whitney Blanton**, who was not invited and has made it look like she declined. She lifts a coffee cup an inch in the mirror. Later, passing the two-top on her way out: "Eleven, by my count. Mama says a legacy is a gift. Mama is lying, and so am I, and isn't this fun."
9. **1:40, the curb outside Zeta Chi.** The Saab with the top down. Reid jogs out, sunburned, kisses her over the door. He has to run up for his wallet. "Come up, it's two minutes." "I'm double-parked." She is not. (**Plant #2, recurrence, light.** She waits in the car.) While he's gone, **Jimmy Calloway** comes down the walk in a cardigan nobody else would wear in August, hands her a bottle of water she didn't ask for, and looks at the empty passenger seat and then at the front door and says nothing at all. "Jimmy." "Caro." He is the only Zeta who has noticed she has never been above the first floor. He will not say so. (First on-page Jimmy; one beat.)
10. BlackBerry, as Reid comes back: **Mother.** "Dot says you were lovely. Who was the girl with the hair?" Caroline, typing with one thumb: "A legacy. 1961." Then, to Reid, in the silver voice: "Where are you taking me?"

**[SEALED] Writer notes.** No sister is mentioned by anyone. Dot says nothing about any year after 1985. Caroline does not enter the house's front hall, does not see a staircase and does not touch a composite (plant #3 belongs to E3). Do not let Meredith's text say anything but logistics. The Hannah photo is a reporter's reflex and reads that way.
**Phone.** BlackBerry skin for her threads. Facebook 2009 for the profile.
**Needle-drops.** "Walkin' After Midnight" (Dot's radio). Kenny Chesney from the Zeta porch.

---

### ACT TWO — CLASSES

---

#### `a_language` — "It's a Language"
**Location:** The business school lecture hall, Tenth and Fee; then Ballantine Hall, a seminar room on an upper floor · **Time:** Mon Aug 31 · 9:05 AM - 3:50 PM · **POV:** wes · **Heat:** 0
**Writer type:** LEAD / CAMPUS (with one Wes/Caroline beat, lines supplied) · **Target:** 2,100 words
**Purpose.** The first day of classes. What he is supposed to want, at 9:05, and what he wants, at 2:30. Colin Ambrose and Dr. Lowell. The first fork.

**Period note.** Do **not** call the building Hodge Hall in narration (it was not named until 2012; the pilot's one use is in Meredith's handwriting and stands). "The business school." "Tenth and Fee."

**Beats, part one (9:05, about 800 words).**
1. Three hundred seats, a projector, a professor who opens with a slide: **ACCOUNTING IS THE LANGUAGE OF BUSINESS.** Wes's private sentence, the one he gave his mother, is somebody's PowerPoint. He sits with it. **Lincoln** on his left (a new notebook: AMERICAN BUSINESS QUESTIONS); **Tanner** on his right, in his element, shaking hands across a row.
2. The second slide has a typo. Two rows behind him, a voice at the volume of a pencil: "*Its.* No apostrophe. He means *its.*" He does not turn around. He knows the voice. He looks at the exit instead, which tells her everything.
3. The aisle, afterward (**the Wes/Caroline beat; use these lines**). She is with **Whitney**. Public width.
   - "Kincaid." "Whitlock."
   - Lincoln, delighted: "You know the Ambassador?" (She corrected the spelling on his orientation name tag last week; he has adopted her.) Tanner, low, reverent: "That's Reid Halloran's girlfriend."
   - Caroline: "Lincoln tells me you're in accounting." Wes: "It's a language." "So is Latin. Nobody's happy in that one either."
   - Wes: "It's the thirty-first. You said October." "I said I'd *collect* in October. I'm allowed to look at the account."
   - Her BlackBerry buzzes. She reads it, and the conversation is over the way a light is off. "Gentlemen."
4. **Whitney**, staying one beat behind on purpose, platinum, a monogrammed legal pad: "You're the one she says a surname at. I'm Whitney. I collect those." **Choice `e2m2_whitney`.**

**Beats, part two (2:25, about 1,300 words).**
5. Ballantine. He is in the building for freshman comp, which let out early. A seminar-room door is open. Inside: a rumpled man in his fifties sitting on a table arguing with eleven students who are enjoying it. At the back, by the door, in a tweed blazer over a T-shirt, the porch reader from Wednesday night, who looks up from a paperback and recognizes a footnote. **Colin Ambrose**, quietly, patting the chair beside him: "Rome's problem. Sit. He stopped taking attendance in 1998."
6. **Dr. Adrian Lowell.** HIST-H seminar, "The Uses of the Past," honors section, capped at twelve. Today's question is the only question: "Forces or people. I don't care which you believe. I care which you can defend until I'm bored." He goes around. He gets to the back row. "You're not on my list." "No, sir." "Splendid. Neither was Thucydides. Forces or people, Mr.—" "Kincaid." 
7. Wes gives the answer he gave on the fire stairs: forces. Harvests, rail lines, the price of money. Lowell: "That's not an opinion, it's a mood. **Cite something.**" And Wes does: the harvest of 1788 and the price of bread in Paris the following July. He talks for two minutes and for two minutes forgets to be careful. He hears, under his own voice, a girl on a staircase: *you only think it's forces because you're afraid of what you'd do if it were people.* He finishes anyway. Lowell, to Colin: "Who is this?" Colin: "A walk-on."
8. The reading is one paperback: E. H. Carr, *What Is History?* Colin lends him his own copy, margins full. Lowell, when the room has emptied, holds out a drop/add slip and a pen. "It's an honors section. You're not honors. I can sign anything; it's the only power they've left me. But it meets Monday and Wednesday at two-thirty, and I'd guess a business freshman has something sensible in that slot." He does: a second Kelley section, the one in green highlighter on his mother's master list. (Keep the course vague; do not invent a number.)
9. **Choice `e2c4_seminar` (★ FORK 1).**
10. Colin, on the Ballantine steps, either way: "We have a porch. Rush opens on the eleventh, on Dunn Meadow. I'm not recruiting you. I'm telling you where the porch is."

**Choice `e2m2_whitney` (minor, dialogue).**
| Option | Tag | fx |
|---|---|---|
| "Wes." | Plain | — ; "Wes. See, that's so much friendlier. I wonder why she doesn't use it." |
| "Kincaid. Apparently." | Joke | `whitney.interest` +1; a laugh she switches on like a lamp, and then one she doesn't |
| "Who's 'she'?" | Deflect | `whitney.interest` +1, `caroline.trust` +1 (it gets back to her, accurately); "Oh, you're *good*." |

**Choice `e2c4_seminar` (major ★ FORK 1, action).** Prompt: *The pen.*
| Option | Tag | fx | Hint | goto |
|---|---|---|---|---|
| Take the pen. | Want | `wes.want` +2, `colin.bond` +2, flag `seminar` | "Something you wanted, in ink." | `seminar_wed` |
| "I can't. I've got a section in that slot." | Sensible | `wes.grades` +1, `wes.want` −1 | — (hidden) | `kelley_wed` |
`log`: "Added Lowell's seminar." / "Kept the Kelley section."
On the Sensible option Lowell is not disappointed, which is worse: "Keep the book. Ambrose has four." Wes keeps the book.

**Needle-drop.** None. A lecture hall's HVAC; Ballantine's stairwell.

---

#### ★1 BRANCH A — `seminar_wed` — "Cite Something"
**Location:** Ballantine, the seminar room; the Briscoe room · **Time:** Wed Sep 2 · 2:30 PM, then 10 PM · **POV:** wes · **Target:** 1,000 words · **Writer type:** LEAD / CAMPUS
**Beats.**
1. Twelve chairs and his is one of them. Lowell on Carr's first chapter: a fact is not a fish on a slab; the historian decides which facts get to speak. "Mr. Kincaid. Who decides what happened?" He answers about Caesar and the Rubicon and millions of other people who crossed it and didn't matter. He is aware, saying it, that he has a personal stake in who decides what happened, and that he is the only one in the room who knows.
2. First assignment, due Monday: two pages. One event, one cause, defended. "And none of you will write 'throughout history.' If I see 'throughout history' I will assume you were not present for it."
3. Lowell, at the door, about his answer, not his prose (the prose comes later in the season): "You *argue* like a historian. We'll find out Monday whether you write like one."
4. Colin walks him to Seventh Street. Lambda Nu in three sentences: brainy, broke, a dog, a porch, a senior who served in Iraq and whose truck has been dead in the drive since Friday. "Every institution worth belonging to is one bad semester from bankruptcy. That's what makes it worth belonging to."
5. That night. He is writing two pages longhand at the desk at ten, and it is the first homework in a year and a half he has not done as a punishment. **Isaiah**, from the bottom bunk: "That's not accounting. You don't smile at accounting." "I added a class." "A *history* class." "Don't tell my mom." "I pray out loud, Wes. God's going to know tonight. Your mama's a separate jurisdiction." (`isaiah.bond` +1.)
**fx on entry:** `colin.bond` +1.

#### ★1 BRANCH B — `kelley_wed` — "The Language of Business"
**Location:** The business school, a forty-seat classroom; Seventh Street · **Time:** Wed Sep 2 · 2:30 PM · **POV:** wes · **Target:** 1,000 words · **Writer type:** LEAD / CAMPUS
**Beats.**
1. The sensible section. **Whitney** takes the seat next to him as though it had her monogram on it. Lincoln on the other side. Tanner two rows up.
2. Whitney, sweet tea and a razor: Caroline is not here. "She's missed this one twice. I'm keeping her notes; I take notes on everything. You can tell her they're excellent." "I don't have her number." It is true and she can hear that it's true, and it interests her more than a lie would have. "Well. Isn't that tidy."
3. **Lincoln** as a study partner: fast, exact, funnier than the material. "In China I am a rich boy. In Indiana I am an international student. It is the same money. It is a different boy." He writes Wes's T-accounts for him, upside down, as a party trick. (`lincoln.bond` +2.)
4. The instructor says it again: the language of business. Wes writes it at the top of the page and looks at it. Carr's paperback is in his bag. He was going to return it to Colin today. He doesn't.
5. Out on Seventh Street, across the road, a tweed blazer on a Raleigh bicycle raises a coffee mug at him without stopping. "The door stays open, Kincaid. Footnote: I mean that literally. The lock's broken."
6. That night, one line: **Isaiah** watches him do the accounting and says nothing about nine minutes. He said he'd bring it up in a month. He will.
**fx on entry:** `whitney.interest` +1.

---

#### `cut_pyle` — "Four Times" (cutaway) · **TIER-1**
**Location:** Seventh Street, the sidewalk outside Ernie Pyle Hall · **Time:** Mon Aug 31 - Thu Sep 3 · **POV:** caroline · **Heat:** 0
**Writer type:** CUTAWAY-CAROLINE · **Target:** 500 words
**Purpose.** The locked room she rarely visits has an address. She keeps the appointment and does not go in.
**Beats.** Three passes, each given a time, each a little worse. **Monday, 11:22:** she walks past at the speed of a girl going to the Union. There is an *Indiana Daily Student* news box on the sidewalk; she takes one, which is not going in. **Tuesday, 1:05:** she slows. Through the glass, a staircase, a bulletin board, a boy with a camera bag who holds the door for her and she says "Oh, no, thank you," as if he had offered her a cigarette. **Thursday, 3:49:** she has skipped the Kelley section to be here (the second time; Whitney has the notes). She gets as far as the bottom step. She has four folded newspapers under her arm, and the *IDS* on top makes five. She is deciding what her hand is going to do. Then, from behind her, from the direction of Ballantine, at the volume of a library: "Whitlock."
**[SEALED] Note.** She has never said "I want to be a journalist" aloud. She does not think it here either. Write the building, not the wish.
**Rule.** The fourth pass is hers alone (Wed Sep 9, noon; one sentence in `tag_fifth`). She goes in on the fifth, in E3.

---

#### `pyle_sidewalk` — "A Door" · **TIER-1**
**Location:** The same sidewalk; Seventh Street toward the Union · **Time:** Thu Sep 3 · 3:50 PM · **POV:** wes · **Heat:** 0 (charge: medium-high)
**Writer type:** LEAD-BANTER · **Target:** 1,400 words
**Purpose.** He catches her looking at an entrance the way he looks at exits. Whether he asks is the choice. The episode's cleanest demonstration of what `caroline.trust` is.

**Head (by flag).** `seminar`: he is coming from Lowell's office hours in Ballantine with the signed slip to file. Otherwise: he is walking to the Union bookstore to return Carr, which he will not return.

**Beats.**
1. She turns and she is already finished: hair, pearls, the papers squared under her arm. "Kincaid. You're a long way from a spreadsheet." He sees what the player saw: a girl at the bottom of three steps with her weight on the back foot. A catcher knows a runner who hasn't decided.
2. She lies. "I'm meeting Bernie at the Union at four-ten." (To the minute. He noticed on the stairs that she does this and did not know what it meant. He does not know now. The player does.)
3. The building says ERNIE PYLE HALL over the door. He knows who that is. Of course he does. **Choice `e2c5_pyle`.**
4. Common middle, whatever he chose: they walk fifty yards of Seventh Street in daylight, side by side, not touching, with a foot of air between a Barbour sleeve and his arm, and it is the first time they have been in motion together. She reads him the *IDS* front page in her headline voice ("Area University Begins Semester; Parking Still Bad"). He tells her the football team opens tonight. "Against whom?" "Eastern Kentucky." "Is that a school or a direction?"
5. She: "You never did come find me. Thursday." He: "You said you hadn't decided." "I hadn't." "And?" "I'm still not sure I have. I'm noticing it's been a week." Neither says the name of the game. Daylight.
6. At the Union doors she stops. Bernie is not there, because Bernie was never coming. He does not look around for Bernie. She notices that he does not.
7. "Kincaid." "Whitlock." She goes in. He stands there with an entire building's worth of question and (on the trust road) the odd, clean feeling of having put it down.

**Choice `e2c5_pyle` (major, hidden ◆; no hint on any option).** Prompt: *She is looking at a door.*
| Option | Tag | fx | Inline result |
|---|---|---|---|
| Don't ask. "Then you've got twenty minutes. Walk?" | Let it stand | `caroline.trust` +2, `caroline.bond` +1, flag `pyle:'silent'` | She had the next lie ready and has nowhere to put it. A breath. "…Walk." Three steps on: "You're not going to ask." "No." "Why not?" "You'd tell me the time again." She stops walking. Starts again. Says nothing for a full block, which from her is a speech |
| "What's in the building?" | Ask | `caroline.tension` +2, `caroline.trust` −1, flag `pyle:'asked'` | "Journalists, presumably. It's named for one." "Ernie Pyle. Dana, Indiana. He dropped out of here a semester short." "I *know* who Ernie Pyle is, Kincaid." It comes out with real heat, and she hears it, and so does he. She recovers into fencing: who knows more about a dead reporter. He does not get an answer and both of them know he asked for one |
| Give her a door. "They've got his things in a case in there, I think. I've been meaning to look. You could come hold the door." | A job | `caroline.tension` +1, `caroline.trust` +1, `caroline.bond` +1, flag `pyle:'door'` | He has done for her what he did for Ruth Ann: a reason that isn't hers. She sees the move, because she watched him make it on a basement staircase. "That's very smooth. Does it always work?" "Twice so far." A long look at the door. "Not today." Then: "Ask me again in a week." "I don't have your number." "Then you'll have to find me." (His line from the fire stairs, handed back.) |
`log`: "Found Caroline Whitlock outside Ernie Pyle Hall."

**Unverified.** Whether the lobby had a Pyle display case in 2009; Wes says "I think," which covers it. Pyle's biography (Dana, Indiana; left IU in 1923 a semester short; killed on Ie Shima, April 1945) is public record.
**Needle-drop.** None. A bus. The bells from the Student Building on the quarter hour, if wanted.

---

#### `eku_night` — "HOOSIE" 
**Location:** Briscoe 4 bathroom; the stadium lot (the Zeta Chi tailgate); Memorial Stadium student section; the Center Desk · **Time:** Thu Sep 3 · 6:10 - 11:25 PM · **POV:** wes · **Heat:** 1
**Writer type:** SET-PIECE / ENSEMBLE (with one Wes/Caroline/Reid beat, lines supplied; T1 writer drafts or polishes it) · **Target:** 2,200 words
**Purpose.** The first game. The floor as a unit with a job. Reid recruiting, at his best, with Caroline standing beside him knowing the one thing about Wes that Reid is asking. Ruth Ann's first drink. A choice about where he spends a Thursday.

**Beats.**
1. **The paint (350 words).** The fourth-floor bathroom is a crime scene in crimson tempera. **Sully** is foreman, shirtless, brace over the paint. The plan is chests: H-O-O-S-I-E-R. They have Sully, Teo, Juice, Tanner, Lincoln and Naveen, who has agreed to be the I "ironically." That is six. Isaiah won't ("Body's my job, and Coach might be watching"). Seven letters. Sully holds up the brush at Wes. "We need an R, Carmel. Without the R we're a *question*." Wes says he'll think about it. He carries the towels.
2. **The lot (700 words).** The stadium lot outside their own window has become a small city. Zeta Chi's tailgate: a hunter-green tent, a grill, a flag with a boar on it. **Dez** waves the pack over. **Reid**, in an apron that says GRILL SERGEANT, sees Wes and lights up: "*Sir!* Care, it's Sir." He puts a burger in Wes's hand before he asks his name again, and remembers it without asking. He remembers Tanner's too, for the third time, and Tanner nearly levitates.
   - Glimpsed: **Strickland** in the fleece and the flag pin, working two alumni. He shakes Tanner's hand. He looks, for one second longer than a host would, at a girl with her hair pinned up. (The player knows why. Wes sees a look and files a look.)
   - **Ruth Ann's first drink.** **Hunter** (sophomore, the cooler chemist from the pilot; friendly as a Labrador) hands her a Mike's Hard Lemonade. She takes one swallow with scientific attention. "It tastes like a lemon that's been lied to." She hands it back. Then, because she asks the question everyone else is too polite to ask: "Why are you being kind to me? I'm asking so I'll know what I owe." Hunter has no answer. It is the best defense anyone will mount against that list all season, and she has no idea she mounted it.
   - **Whitney**, with a monogrammed tin of bourbon balls "from home," working Reid's side of the tent with a laugh that switches on. **Jimmy**, at the edge, in a cardigan, reading the back of a mustard bottle.
   - **Caroline**, in a cream sweater, exactly four feet to the left of the center of everything. "Kincaid." "Whitlock."
3. **Reid's invitation (the Wes/Caroline/Reid beat; use these lines).**
   - Reid: "You're rushing. Don't say you're not, you've got the shoulders for it. Come see us first. I already told Garrett you're a lock." **Choice `e2m3_reid`.**
   - Then, open and warm, turning a burger: "So what's the plan, Kelley-wise? What do you want to *do* with it?" Wes: "Accounting." "No, I mean do. Like, when you're a person." Caroline is standing eighteen inches away and knows the true answer, because he gave it to her and it never happened. Her face does nothing whatsoever, with considerable effort. Wes: "I'm working on it." Reid: "Honest man. Care, I like him."
   - Reid's phone: DAD. He hands Wes the spatula ("You're deputized") and steps away to take it.
   - Ninety seconds. Wes, turning a burger: "You could have told him." Caroline: "Told him what? Nothing happened." "…That's your line." "I'm aware. I wrote the rules. I'm pleased to see someone read them." A beat. "For the record, everything in daylight is *on* it. So I'd be careful what you say to me before dark." "It's seven-fifteen." "It's daylight saving time, Kincaid. Don't be clever."
   - Reid, back, looser in the jaw than when he left. To nobody: "My dad's got a thing with some property." To Wes, the smile arriving on schedule: "You know any of those guys across the street from us? The limestone place?" (He is running his father's errand and does not know it is an errand. Wes's answer depends on `e2m3_reid`; either way Reid learns nothing and is perfectly nice about it.)
   - **Reid does not take Wes's number and does not give his.** (Load-bearing for E5.)
4. **The game (500 words).** Eight o'clock under the lights, Eastern Kentucky, the Marching Hundred, a student section that mostly came for the tailgate. HOOSIE, in a row, in row 30, screaming. People ask who Hoosie is. Lincoln, the first E, has the rules of football explained to him by Naveen as a land war. Sully cannot jump and jumps. At the half it is close and ugly. (IU wins 19-13. Keep the football impressionistic: no invented plays or player names.)
5. **Halftime.** His phone. **Phone (sms, Dani (5)):** "desk is DEAD. everyones at ur stupid game. i can hear it thru the wall" / "who is winning. dont say us i dont know who us is". Sully is holding the brush. **Choice `e2c6_eku`.**
6. **After (by choice).** The Center Desk, 11:10. Dani on the stool with the radio on the game's postgame and a cup of ice.
   - `hoosier`: he walks in shirtless under a hoodie with a red R drying on his sternum and five other letters behind him. Dani looks at the whole word. "Huh. It's spelled right. Which one of yous can spell?" Sully: "*Naveen*." She makes Wes sign for a package that does not exist so she can look at the R. "You're getting it on my counter. For security."
   - `hotdog`: he left at the half with a foil hot dog and a Coke and watched the third quarter on her radio with his feet on the mail cart. When the floor comes back they are HOOSIE with a gap. Sully stops in the lobby and regards him like a priest regards a lapsed parishioner. "We were a *word*, Carmel." Dani, mouth full: "He was busy." "With WHAT." "With being a gentleman, Sullivan. You should try it. You'd hate it."
   - `courier`: Lincoln arrived at the desk at halftime, painted, holding a hot dog in both hands like a diplomatic gift. "From Wes. He is the R." Dani ate it. Dani, to Wes, at 11:10: "You sent a *courier*. A shirtless courier. He scored my reaction, Carmel. Out loud."
7. **Phone (fb).** *Naveen Krishnamurthy tagged you in a photo.* The row, from behind the end zone: HOOSIER or HOOSIE_. 41 likes by midnight.

**Choice `e2m3_reid` (minor, dialogue).** Prompt: *"Come see us first."*
| Option | Tag | fx | Result |
|---|---|---|---|
| "I'll come by." | Agree | `reid.radar` −1, flag `zetaVisit` | "That's all I'm asking. Ask for me." On the limestone question: "I don't know them." |
| "I'm looking at Lambda Nu, actually." | Truth | `reid.radar` +2, flag `saidLambda` | A half-second where the smile has to be sent for. Then, real: "Lambda Nu! Good guys. *Smart* guys. Come see us anyway, see the difference." On the limestone question he is suddenly, pleasantly curious: how many live in, are they full, "what do you hear." Wes has heard nothing and says so. Caroline watches Reid ask |
| "Does the boar come with the bid?" | Joke | `caroline.tension` +1 | Reid howls. "The boar is *earned*, Sir." She almost honks and turns it into a cough |
Reid likes him on every option.

**Choice `e2c6_eku` (major, action).** Prompt: *Halftime. A brush, and a text.*
| Option | Tag | fx | Hint |
|---|---|---|---|
| Take off the shirt. Be the R. | The floor | `sully.bond` +2, `teo.bond` +1, `lincoln.bond` +1, `wes.rep` +1, flag `hoosier` | "The floor will remember that." |
| Buy a hot dog and walk it to the desk. | Dani | `dani.bond` +2, `dani.trust` +1, `sully.bond` −1, flag `hotdog` | "Dani will remember that." |
| Be the R. Send Lincoln with the hot dog. | Both, badly | `sully.bond` +1, `lincoln.bond` +2, `dani.bond` −1, flags `hoosier`, `courier` | — (hidden) |
`log`: "IU 19, Eastern Kentucky 13."

**Needle-drops.** "Day 'n' Nite" from the Zeta tent; "Indiana, Our Indiana" (the Marching Hundred); "Kernkraft 400" in the stadium.

---

#### `labor_euchre` — "The Bowers"
**Location:** Briscoe 4 lounge · **Time:** Sun Sep 6 · 7:30 - 11:00 PM · **POV:** wes · **Heat:** 1
**Writer type:** FLOOR ENSEMBLE + FAMILY (Hart of Dixie warmth) · **Target:** 2,100 words
**Purpose.** The floor's best night so far: a phone call from Carmel, a card game, a crime. Dani inside the family for the first time. She learns there is a Hannah, from his mother, on speaker.

**Beats.**
1. **Teddy (450 words).** Sunday night. The iPhone on the arm of the people's couch, on speaker: Teddy Kincaid, eleven, reading the Eastern Kentucky box score as scripture. Isaiah answers every question as if being interviewed by ESPN. **Lincoln** has been told this is how Americans learn sports: "Teddy. Why is it called a *down* if they are trying to go forward?" Teddy has never been asked a better question in his life. (This is the first of the Sunday calls; `wes.temperFloor` −1 for answering it.)
2. The phone goes around the Kincaid kitchen. **Jim**, one question, and it is not the grip: "Your mother wants to know if you're eating. I want to know if you're sleeping." **Ellen**: are there vegetables; did the sheets come; "Be good." And then, because she asks it every Sunday and does not know the phone is on speaker in a room: "Have you seen Hannah?"
3. **Dani** has just come through the lounge door with a deck of cards and a cup of ice. She stops. She mouths it. Then, when the call is over, out loud: "Who's Hannah?" **Choice `e2m4_hannah`.**
4. If `noraSunday`: before the hang-up, Nora takes the phone off speaker for forty seconds. "It's Sunday." He tells her one true thing (by flag: `seminar` → "I added a history class. Don't tell Mom." / else → "I rebound for my roommate at five in the morning. It's the best part of the day."). Nora: "Okay." His, handed back, but warm. `nora.trust` +1. If not `noraSunday`, Ellen: "Your sister says she's not home." A voice behind her: "I'm not."
5. **Euchre (700 words).** Dani and **Teo** against **Sully** and Wes. The Region partnership is telepathic and merciless; they talk in a shorthand of exits and high schools nobody downstate has heard of. ("East Chicago." "Merrillville." "So, Indiana." "Rude.") Dani slaps cards. Sully, who learned in a Beverly basement and thinks that counts, loses four straight and accuses the deck. Stakes are announced after the fact, by Dani: Wes's Kelley lanyard. She puts it on over the track shirt. "It's mine now. It's a fiduciary thing."
   - She finally teaches him the third rule, in front of everyone, deadpan, dealing: "You earned the bowers Saturday." Sully: "What happened Saturday?" "He helped me move a futon." "*Again?*" Teo does not look up from his hand. "Sullivan. Play a card."
   - Sully calls him "Carmel" and Dani, without heat: "That's mine. Get your own." Sully tries "Indianapolis" for one hand. It doesn't take.
   - **Juice** is not at the table. He is in the doorway with headphones around his neck and index cards, awake in the way of a person borrowing against Tuesday. **Tanner** is at the far end taping up a sign-up sheet: COLLEGE REPUBLICANS — PRESIDENT'S ADDRESS — WED 8PM — THIS LOUNGE — ALL WELCOME (EVEN NAVEEN). **Naveen** has stuck a [citation needed] on ALL WELCOME.
6. **The inspection (450 words).** The RA, **Devin†** (a senior who owns one tie and is wearing it), comes around with a clipboard for the first health-and-safety check. In Lincoln and Naveen's room, on the desk, steaming, is a contraband rice cooker, and eight people have bowls. Teo, not moving his lips: "Nobody look at the RA. Nobody. Look. At. The RA." The cooker goes under the people's couch cushion with Sully sitting on it, in shorts. Devin sniffs. Dani, in the lanyard, who is technically staff: "It's a humidifier. There's a flu. It's for security." Devin writes something down and leaves. Sully stands up with a ring burned into his thigh and tears in his eyes. "Worth it."
7. **Lincoln (250 words).** Late. The two of them washing rice bowls in the bathroom sinks. Lincoln's grandmother's cooker; he says only that it was hers. Then: "Wes. Brother. Can I call you brother? I have never had one. I want to try it before I commit." Wes has two, and one of them hugs him a beat too carefully. "Okay." (The *I love you* okay; the room should hear a new one.) Lincoln writes it down. `lincoln.bond` +1.
8. **Phone (fb), last image:** *Naveen Krishnamurthy tagged Dani Castellano and you in a photo.* Dani in his Kelley lanyard, mid-slap, a jack of hearts in the air. (No "@" in statuses yet; this is a photo tag. Two people will see it by morning: one in Forest and one in Read.)

**Choice `e2m4_hannah` (minor, dialogue).** Prompt: *"Who's Hannah?"*
| Option | Tag | fx | Result |
|---|---|---|---|
| "My ex. Three years. She's in Forest." | Truth | `dani.trust` +2, flag `toldDaniHannah` | She takes it like weather. "Three *years*. And your mom still asks." "Every Sunday." "Okay. Good to know what I'm up against. It's your *mom*." If `newAtNew`: "So that's the one." |
| "A friend from home." | Curate | `dani.trust` −1, flag `hannahCurated` | True, and she can hear the edit. "Mm. Moms don't ask about friends in that voice, Carmel." She lets it go and wins the next four hands very hard. (She finds out in E3.) |
| "My mother's favorite child." | Joke | `dani.bond` +1 | She laughs. Then: "That's not an answer. I'll allow it. Once." |

**Needle-drops.** "Glory Days" from Dani's iPod (her father's Springsteen, which she pretends to hate); Sully's Razr going off with the White Sox organ.

---

#### `wells_night` — "Four Twenty-Five" · **TIER-1**
**Location:** Herman B Wells Library, an upper floor of the East Tower, in the J's and K's; then Tenth Street and Jordan Avenue · **Time:** Mon Sep 7 (Labor Day) · 9:40 PM - 12:50 AM · **POV:** wes · **Heat:** 0 (charge: high, and quiet)
**Writer type:** LEAD-BANTER (low volume) · **Target:** 1,800 words
**Purpose.** The conversation that mostly isn't one. Two people alone at night, the game available to either of them, and neither of them says it. This is where the friendship stops being an event and becomes a place. The player should feel how easy it is, and that easy is the problem.

**Beats.**
1. Labor Day. No classes; the building is nearly empty. He has an accounting quiz in the morning and a floor that is too loud to learn a language in. On the walk over: **Phone and choice `e2m5_eating`** (Hannah has seen the lanyard photo; the text is not about the photo and is entirely about the photo).
2. He is looking for a carrel. Between two ranges of shelves, on the floor, cross-legged, shoes off and lined up beside her: Caroline Whitlock, in a sweater, with four highlighters and a ream of paper in binder clips. No pearls. He has never seen her without the pearls. She looks up, and for one unguarded second she is simply glad, and then she is Whitlock. "Kincaid. Are you following me, or do you just have a nose for where the exits aren't?"
3. **The bill.** H.R. 3200, all 1,017 pages. She printed the first five hundred on the Read cluster printer on Tuesday and a girl filed a complaint. "The President is going to talk about this on Wednesday to a room of people who haven't read it. I'd like to be one person in the country who has." "Where are you?" "Four twenty-five." He remembers the number from the fire stairs: the monster. "And?" "It's a paragraph, Kincaid. It's quite a *kind* paragraph." She is quiet. "Nobody shakes like that over a paragraph." He had said that. She does not say she is quoting him. It was on the record.
4. He sits against the opposite shelf with his problem set. They are six feet apart with their backs to different centuries. **An hour and a half of mostly nothing.** Write it in small exact beats: her highlighter squeaking; his pencil; her bare foot a ruler's length from his sneaker and neither moving; the building's air. Twice she reads him a clause aloud in a flat voice. Once he asks her something:
   - "What's a debit?" "Left side." "I know where it goes. What does it *mean*?" "It doesn't mean anything. Debit's left, credit's right. Everyone wants it to mean something." He writes that down. "That's the first interesting thing anyone's said about accounting." "It's the last one. I'd lower your expectations."
   - She: "Section 246." "What's in 246?" "Nothing. I'm just noting where it is. People are going to lie about it." (She is setting up Wednesday, and so is the sheet.)
5. Her BlackBerry buzzes twice on the carpet. He can read the name upside down. She answers with her thumb, not hiding it: *Library. Reading.* It is true. He understands something about her by watching it: she does not lie to Reid. She curates. He does not ask. She watches him not ask.
6. Around midnight, the true thing, lightly, eyes on the page: "My roommate thinks I'm at something. Bernie thinks I'm with Reid. Reid thinks I'm reading for Kelley." "What are you doing?" "Reading." A beat. "You're the only one tonight who has the right answer, and it's because you walked into it."
7. It is night. Either of them could say three words. He thinks about what he would ask (*why good*) and knows she would have to answer or forfeit, and that either one would end this, the six feet and the highlighters. He does not know what she would ask. She is not turning pages.
8. 12:40. A work-study kid with a cart says the tower is closing. **Choice `e2m6_wells`.**
9. Common tail: outside, the Arboretum dark, Tenth Street empty. Wherever it ends, it ends: "Kincaid." "Whitlock."

**Choice `e2m5_eating` (minor, phone).** Hannah, 9:31 PM: "you eating?"
| Option | fx | Result |
|---|---|---|
| "not great. sleeping less. it's a good kind of bad. you?" | `hannah.bond` +1 | "that's the most words you've sent me since july. i'm good. i'm really good. eat a vegetable." |
| "yeah" | `hannah.bond` −1 | "ok." (His okay, on a screen.) |
| Leave it for tomorrow. | `wes.want` −1 | The thread sits. He answers at 7 a.m.: "yes. sorry." |

**Choice `e2m6_wells` (minor, dialogue).** Prompt: *Closing time.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "Off the record—" | Invoke | `caroline.tension` +2, flag `wesInvoked` | The first time he has ever said it. She stops with one shoe on. "No." Gently. "Not in a library. They keep records here; it's the whole premise." Then, not gently at all: "And not when I can see you deciding what to ask." |
| "I'll walk you to Read." | Logistics | `caroline.bond` +2 | He loves in logistics. A mile of Jordan Avenue at one a.m., a foot of air, her shoes in her hand for the first block. She talks about the delegate math of 2008 for the whole mile so that nothing else can be said. At the Read door she does not thank him. She says: "You went eleven minutes out of your way." "Twelve." "…Twelve." |
| "Go ahead. I've got ten more minutes of this." | Let her go | `caroline.trust` +1, `wes.grades` +1 | He does not make leaving into a thing. She stands there holding five hundred pages and discovers she wanted him to. "Area Man Prefers Ledger," she says, and goes, and looks back once from the stairwell, and he is actually doing the problem |

**Unverified.** Wells Library's Labor Day hours (writer's license; say "closing," not a time on a sign). Floor numbers (say "an upper floor").
**Needle-drop.** None. This scene has no music on purpose.

---

### ACT THREE — WEDNESDAY

---

#### `cut_read_tues` — "Firsts" (cutaway)
**Location:** Read Center: the third-floor lounge, the laundry room, Caroline and Ruth Ann's room · **Time:** Tue Sep 8 · 10:30 PM · **POV:** ensemble (Juice, then the girls) · **Heat:** 0
**Writer type:** CUTAWAY-ENSEMBLE (Caroline's girls) · **Target:** 1,000 words
**Purpose.** A hard fact from the mystery spine (bible §2.5: Juice's first buy), and the four girls in one room, each with her own thing in her hands.

**Beats.**
1. **Juice (300 words).** He has never been inside Read. His first chem quiz was this morning and he is sure he failed it in a way that can be expressed as a percentage. A sophomore in a quarter-zip, **Davis Engel†**, Dex pledge class of '08, lives on Read 3 and has a reputation and a pencil case. Five dollars a pill. Juice does the math out loud because he cannot not: cost per hour gained, hours per grade point, grade points per mother. "So it's actually *cheap*." Davis: "It's a study aid, man. I'm basically a tutor." Juice buys four. He takes his glasses off to do it, as if for a party.
2. **Whitney (200 words).** Through the wire-glass window of the laundry-room door, folding: Whitney Blanton, who sees the pencil case, the bills and the boy from the business-school lecture, and puts all three somewhere she can find them. On the folding table, the monogrammed tin. She is refilling it from a gas-station box of bourbon balls with an I-65 price sticker. She presses each one into a paper cup so it looks like it was made by a woman named for a spice. (The player learns the Blantons are performing money. She never says a number.)
3. **The room (500 words).** Down the hall, the door propped with the box fan.
   - **Ruth Ann** has bought a prepaid Tracfone at the Walmart, her first telephone of any kind. **Bernie** is teaching her to text. Caroline's BlackBerry buzzes on the desk: *THIS IS RUTH ANN YODER.* Then: *I AM IN THE ROOM WITH YOU.* The honk. The real one. Bernie: "Huh. So that's what that sounds like."
   - **Bernie** has found a shoebox outside her door: heels, barely worn, a Post-it in a tiny slant: *They pinch me. — C.* They do not pinch her. Also this week, someone paid Bernie's Panhellenic recruitment registration before she had decided to register. Bernie has not thanked her for either and has not given either back. She is sitting on Ruth Ann's bed in the heels and the Forest Park hoodie, looking at her feet. "I'm keeping score, Caroline." "I know you are." "It's getting to be a long card."
   - **Kasia** in the doorway with a flat paper bag, "for the kitchen." A linocut, still smelling of ink: a lamb, heraldic, with a ring through its nose. Bernie laughs her verdict. Caroline looks at it for a long time, and tapes it inside her wardrobe door, where a mother would not see it and she will, every morning.
   - **Caroline** is feeding the back half of the bill through the floor printer. She has been invited, she reports, by a boy in her business lecture who is named after a television convict, to watch the President's address with the College Republicans in a dormitory by the stadium. Bernie: "I'm coming." "You don't have to—" "I'm coming for the Republicans." Ruth Ann: "I've never seen a president." Kasia: "I've got crit. Tell me who cries."
   - Last line of the scene belongs to Ruth Ann, to Caroline, when the other two have gone: "The careful one lives there." "Does he." "You know he does. You said *by the stadium* like it was a street you grew up on."

**Names.** Davis Engel is new (†); check against cast bible Part 12 before use.
**Needle-drops.** Taylor Swift, "Fifteen," on Bernie's clock radio (Ruth Ann has stopped breathing to listen). Babcia is not heard in this scene.

---

#### `cut_desk` — "Checking In" (cutaway)
**Location:** Briscoe Center Desk · **Time:** Wed Sep 9 · 7:41 PM · **POV:** dani · **Heat:** 0
**Writer type:** CUTAWAY-DANI · **Target:** 650 words
**Purpose.** Dani meets Caroline with Wes nowhere in the frame. Canon exchange. The binder gets a signature that will mean nothing until October.

**Beats.**
1. Dani's kingdom at shift change: the peppermints, the ice, the radio, the GUEST LOG. Her interior voice is a weather report with a rap sheet. Through the glass: Lincoln, holding the door like a maître d', and three girls.
2. She sorts them in one look. The strawberry-blonde in the high-school hoodie: *works.* (Bernie and Dani clock each other across a class line they are on the same side of. One nod. It is the warmest moment in the scene.) The one with her hair pinned up: *lost, and not scared about it.* And the third.
3. The third is carrying a wax jacket in September and a thousand pages in binder clips. She says, to a work-study freshman on a stool: "Good evening. I'm Lincoln's guest; I believe there's a book." Guests don't sign before eleven. Dani has never in her life wanted so badly to see somebody's handwriting. "There is. For security."
4. She signs **like she is checking into the Ritz**: *Caroline E. Whitlock. Guest of L. Zhou. 7:41 PM.* And under ID, in a slant like grass in wind: *Illinois. You've seen it.* Dani looks at that for a second. Two weeks ago a boy wrote *you know who I am* in the same box. "Funny. That's two."
5. Canon: Dani: "You talk like a hostage video." Caroline, genuinely delighted, which is not what Dani was going for: "That's *very* good. Can I use that?" "It's a free country. I heard the President's gonna say so."
6. **Lincoln**, helpfully, pen out: "Dani. This is the Ambassador. She is Wes's friend from the boar house." A small silence with a peppermint in it. Dani: "Is she." Caroline, with the first unedited look of the scene, at the staff polo, the name tag, the lanyard that says KELLEY around this girl's neck. Each of them has just learned the other exists. Neither says so.
7. Lincoln, since he has them both: "I am collecting. What happened to Wes's hand?" Dani: "I never asked." Caroline: "Nor did I." Both true. They look at each other for the length of the answer. Lincoln writes: *Nobody asks. Two for two.*
8. They go up. Dani slides the peppermint onto the signature like a paperweight. She has four hours and twenty minutes left on the clock and a lobby with nobody in it.

**Rule.** Dani does not know about the fire stairs and the scene does not tell her. She knows a girl in pearls said Wes's name like a street she grew up on. "I'm not jealous. I'm *observant*" is held for `desk_close`.

---

#### `joint_session` — "Two Couches" · **TIER-1** (set piece)
**Location:** Briscoe 4 lounge · **Time:** Wed Sep 9 · 7:50 - 9:05 PM · **POV:** wes · **Heat:** 0
**Writer type:** SET-PIECE / ENSEMBLE (politics as character) · **Target:** 2,300 words
**Purpose.** Two Americas on one dying couch. Every member of the floor and all three visitors get a line that is theirs alone. Nobody wins. Plant #5. The first time the tells flicker in E2, for somebody else's sake, and get re-routed into a job.

**Staging.** The people's couch (orange-brown plaid; Naveen, Isaiah, Teo, Sully, Lincoln, the visitors) and the University's couch (Tanner and five College Republicans in actual blazers, a Chick-fil-A nugget tray, a small flag). The cage TV. Dani is four floors down. Wes is on the arm of the people's couch nearest the door. Caroline, when she comes in, takes the windowsill, alone, with the bill on her knee, at the exact midpoint between the couches: the reporter's seat.

**Beats.**
1. **Before.** A third faction from the fifth floor wants the TV at nine for a show about a high-school choir; they lose a vote and leave singing. In the vacuum, somebody's laptop: "Party in the U.S.A." For forty seconds both couches sing it, all of it, Tanner with his hand on his heart at the bridge. It is the last thing the room agrees on. The Sergeant at Arms announces the President.
2. **Arrivals.** Lincoln presents "the Ambassador." "Kincaid." "Whitlock." Isaiah: "Caroline, sit down, you're making everybody nervous standing like that." She sits. She likes him at once, because he is immune. Ruth Ann shakes six hands with sanitizer. Bernie asks where the microwave is and is told the good one is in Wes and Isaiah's room. Bernie, to Ruth Ann, not quite out of earshot: "He scares me a little. I'm going to his room anyway. He has the good microwave." She comes back with popcorn and sits, to everyone's confusion, on the arm of the **University's** couch.
3. **The speech** (public record; paraphrase, quote only short phrases). Obama on the bill. Naveen live-posting. Tanner taking notes on a legal pad like Strickland. Lincoln scoring the President's applause lines: "Laugh. No laugh. *Strong audience.*" Caroline is turning pages to keep up with him; she is the only person in the building checking a president against the text.
4. **"Death panels… a lie, plain and simple."** Cheers on one couch, groans on the other, two people start shouting. **Ruth Ann**, in the gap, to both couches, not loudly: "Has either of you sat with someone at the end? I'm asking for me." Four seconds in which nobody on either couch has anything. Then the television goes on. (She has. Do not say with whom.)
5. **Plant #5.** Tanner, working the room, to his blazers: "Even Caroline was saying the bill's unreadable—" "**No.**" It is not loud. It is so much sharper than the moment that the room turns. "If you're going to repeat me, repeat me. I said it is a thousand and seventeen pages and nobody in this room has read it, including the people defending it. That is a different sentence." Tanner blinks. Lincoln, very quietly: "No laugh." Wes sees her right hand go to the notebook's cover, as if to check that it's shut. She smiles then, and it is the silver one, and it is a second late. (Never explained. Do not let anyone ask.)
6. **8:3x p.m. "The reforms I'm proposing would not apply to those who are here illegally."** From the television, a man's voice out of the chamber: **"You lie!"** (Rep. Joe Wilson of South Carolina. The President: "It's not true." The Speaker's face.) The lounge detonates.
   - **Tanner**, half up: "He *did* lie. I mean. I don't think you should *yell* it. But." (Canon.)
   - **Isaiah** is on his feet and has not raised his voice once. "That's the President of the United States. In the *House*. In front of his wife." It is personal and he does not hide that it is. "Y'all know what that is. Don't act like you don't know what that is."
   - **Naveen**: "Citation: *needed.* Section 246. It's in the bill." **Caroline**, from the windowsill, without looking up: "Page one forty-three." She had marked it Monday.
   - A College Republican in a blazer, to nobody: "They're illegals. That's what the word means."
   - **Teo** goes still. Not angry-still: invisible-still, the stillness of a boy who has practiced not being in rooms. He looks at the floor between his shoes. Wes sees it, because he owns the other kind.
   - **Sully**, who does not know why his friend has gone quiet and does not need to, is up, bad knee and all, pointing. "Say it again. Say it to *him*."
7. Wes has **stopped moving** (tell 1, for the first time this episode; write the absence). His voice, when it comes, has no contractions in it (tell 2). But the thing it says is a job: "Brendan." (The full first name.) "I need you to help me move this couch." "*What?*" "It is in the wrong place. Now, please." He has a hand flat on Sully's chest, the left one. Sully, baffled, takes an end of the people's couch. They move it eighteen inches for no reason on earth. The blazer has sat back down. It is over. Teo lifts his eyes as far as Wes's hands and then away. (`teo.bond` +1. He administered his own antidote to somebody else. Teo saw exactly what it was. Caroline saw all of it from the sill and her pen has not moved.)
8. Now the room turns to him. Naveen: "Carmel. You're Switzerland. Say something." **Choice `e2c7_youlie`.**
9. **The letter.** The President reads from Kennedy's, written in May to be delivered after his death: *the character of our country.* The lounge, both couches, is quiet for it. Wes looks, once, at the windowsill. She has stopped turning pages. Her face is turned to the glass and the stadium lights.
10. **Bernie's thing.** The President says no federal dollars will be used to fund abortions. Bernie, on the wrong couch's arm, goes very still in a different way: listening the way you listen for your own name. She says nothing in front of the North Shore. In the hall afterward, to Tanner, one sentence, low: "He said that. I'm going to want to see the page." Tanner looks at her as if she had spoken in his native language in a foreign airport. (The E3 line, "You're the only person on this campus who's to my right," is **not** said tonight.)
11. **After.** It ends. The couches empty in opposite directions: blazers to Tanner's room, Naveen's people to his laptop. Isaiah and Tanner, at the door, the friendship the country is losing: "We good?" "We're good. You're wrong." "*You're* wrong." "Okay." "Okay." Isaiah steers Lincoln out by the shoulders. The lounge is a TV, two couches eighteen inches closer together than they were, a vending machine, and two people.

**Choice `e2c7_youlie` (major, hidden ◆; no hint; Caroline notes which).** Prompt: *"You're Switzerland. Say something."*
| Option | Tag | fx | Result |
|---|---|---|---|
| "You don't shout that at a president in that room. Any president. That's all I've got." | Decorum | `isaiah.bond` +2, `tanner.bond` −1, flag `youlie:'decorum'` | Isaiah nods once. Tanner: "That's a dodge, man." "It's a rule. I like rules." |
| "Forget the shouting. Was he right? It's page one forty-three. Read it out loud." | Substance | `wes.politics` +1, `tanner.bond` +1, `isaiah.bond` −1, `caroline.trust` +1, flag `youlie:'substance'` | Caroline hands the page across the room without a word. Naveen reads it. It says what it says. Tanner: "It says it. It doesn't *check* it." Naveen: "…That's actually a real point and I hate it." |
| "South Carolina's done worse on that floor. 1856. Preston Brooks beat a senator half to death with a cane. Tonight they just used their words." | History | `caroline.tension` +1, `lincoln.bond` +1, flags `youlie:'sumner'`, `historyBanter` | A second of silence and then both couches laugh, which neither wanted to. Lincoln: "STRONG AUDIENCE." From the sill, a pen moving |
| "I'm moving a couch." | Stay out | `wes.want` −1, `teo.bond` +1, flag `youlie:'out'` | Naveen: "Coward." Teo, barely audible: "Leave him alone." |
`log`: "Watched the President's address in the Briscoe 4 lounge."

**Phone (fb), within the hour:** *Tanner Hollis: YOU LIE. somebody had to say it.* Thirty comments by midnight: Naveen with a page number; Isaiah, once ("you're my boy but no."); a blazer; Tanner's aunt; **Bernadette Travers** liking exactly one comment, and it is not one of Naveen's. No choice; a wall the player reads.
**Real people.** Obama, Wilson, Pelosi and Biden appear only on the television, doing and saying what they publicly did and said on Sep 9, 2009. Nothing is invented for any of them. (Fact: Wilson issued an apology that night. A character may hear that by the tag.)
**Unverified.** That Fox carried other programming at 8 and the choir show's premiere at 9 (say "a show about a high-school choir"; do not name the network). The page number of Section 246 in the printed House bill (143 in the widely circulated PDF; verify, or have Caroline say "one forty-three in my printing").
**Needle-drop.** "Party in the U.S.A." (the lounge, a cappella over a laptop).

---

#### `vending_machine` — "Citation Needed" · **TIER-1**
**Location:** Briscoe 4 lounge, the vending machine by the windows · **Time:** Wed Sep 9 · 9:10 - 10:55 PM · **POV:** wes · **Heat:** 0 (charge: high)
**Writer type:** LEAD-BANTER · **Target:** 2,300 words
**Purpose.** The second real conversation, and it is better than the first (bible §4). An argument with a spine. The title. Shoulders. Plant #8 completes, and the player watches a rule get built over it in the next scene.

**Staging.** She has come down off the sill. He is at the machine with a laundry quarter because doing something with his hands is how he stays in a room. The muted TV runs pundits. They begin standing and end sitting on the floor with their backs against the machine's warm side panel, facing the windows and the lit stadium lot, **shoulder to shoulder**. The contact happens when she sits, because the panel is thirty inches wide. Neither comments. Neither moves away. It lasts fifty minutes. (That is the whole of the physical story this episode. Rule 6 bends; it does not break.)

**Beats.**
1. **The machine.** She has no coins; she has never needed to carry any. "I have a twenty and a card." "It's seventy-five cents." "I'm aware of what it is. I'm telling you what I have." He buys her a Diet Coke with two laundry quarters and a dime. It hangs on the spiral. He hits the machine once, with the heel of his **left** hand, exactly where it needs to be hit, and the can drops. "Area Man Strikes Appliance." "I asked it nicely first."
2. **She opens the interview** with his own line (the politics road pays here). "Two weeks ago you told me those people in the gymnasiums wanted to be asked. Before, not after. I wrote it down. So. A public option is the government *asking*. Here's a plan; take it or don't. You should love it. Do you?" He has to actually think, and she watches him do it with open greed.
3. The argument, in her order: who pays; whether a choice you can't refuse is a choice; her father's four newspapers and which of them is lying about this by omission; Indiana, which went blue by 28,000 votes and has one senator who is going to matter; whether a thing can be right and still be done to people rather than with them. He is good at this. He did not know he was. She is better, and is not letting him feel it, which he feels.
4. **"It's dead."** Her verdict on the public option, off the President's own hedge tonight ("only a means to that end"). "You heard it. He put it on the table in order to be seen taking it off. It's dead. He's simply too polite to tell it." **Choice `e2c8_option`.**
5. **The sitting down.** Around 9:50, mid-sentence, she folds down onto the floor against the machine because she has been standing in those shoes since noon. He sits because it would be strange to argue down at her. The panel is thirty inches wide. Her shoulder comes to rest against his arm, and the machine hums through both of them. She keeps talking, half a beat too fast. He looks at the stadium lot. Out there, under a light, is an Accord, and four spaces down from it a Saab he has only ever seen from above.
6. **Lincoln's experiment, reported.** She: "Your friend with the notebook asked me what happened to your hand. In the lobby. In front of the girl at the desk." His whole right side is against her and she cannot have missed what it did. "What did you say?" "That I'd never asked. Which is true." A beat. "She said the same. I noticed that." (She has noticed Dani. She says nothing more about Dani. It is in the room like the hum.)
7. **Plant #8 completes.** The argument has come around to who gets asked in a family. He tells her how the Kincaids decide things: a whiteboard, a vote that isn't one, his mother's voice. "Seven of us." "I remember. You're a middle." "And you never said. I asked on the stairs; you gave me a time." She could give him another time. The muted television shows 10:52 in the corner of the screen. "A sister. Older." The inside of her left cheek. "We're not close." And then: "It's ten fifty-two. I've been in this building three hours and eleven minutes." He has now heard the over-precision three times, and the player, by now, knows what it is for. He says: "Okay." The one that pulls up a chair. She does not sit in it.
8. She stands, finding her shoes. "Walk me to my car, Kincaid. I have a constitutional matter to raise, and I'm not doing it under fluorescent light."

**Choice `e2c8_option` (major, dialogue).** Prompt: *"It's dead."*
| Option | Tag | fx | Hint | Result |
|---|---|---|---|---|
| "Dying. I'll give you dying." | Concede | `caroline.bond` +1, `caroline.trust` +1 | — | "You concede too fast. I've said so. It's in my notes." "Then you've got a second source." She has to look at the machine |
| "It's not dead. He left the door open on purpose. You heard a eulogy. I heard a negotiation." | Push back | `caroline.tension` +2, `wes.politics` −1 | "Caroline will remember that." | Nobody argues with her verdicts; they admire them. She turns all the way toward him. "Go on, then. Defend it until I'm bored." (He heard that exact sentence in Ballantine nine days ago and nearly laughs.) |
| "Citation needed." | Citation | `caroline.tension` +2, `caroline.bond` +1, flag `citationNeeded` | "Caroline will remember that." | "I beg your pardon?" "Dead. You've got no source. That's an inference from a tone of voice." He peels Naveen's Post-it off the machine and holds it up. She takes it out of his hand, reads it, and puts it in the notebook. "I'm keeping this. As evidence of the insult." From here to the end of the series, it is his counter |
All three leave "dead" on the record with her name on it. The tag corrects it.

**[SEALED] Writer notes.** "A sister. Older. We're not close." is said once, flat, and never glossed. No name. No follow-up from him; "Okay" is the whole response. The cheek and the minute are the only tells. Do not have her look at the notebook here.
**Needle-drops.** The machine's compressor. From down the hall, somebody's door: Drake, "Forever."

---

#### ★2 BRANCH A — `lot_game` — "Rule Four" · **TIER-1**
**Location:** The stadium lot, on either side of her Saab · **Time:** Wed Sep 9 · 11:05 - 11:50 PM · **POV:** wes · **Heat:** 0 (charge: maximum)
**Writer type:** LEAD-BANTER · **Target:** 2,200 words
**Purpose.** Night two of the game (bible §4.4). Rule 4. The numbers. Reached when the player accepts the rule, with or without his own addition.

**Staging.** The Saab 900, top up, nose-in under a light. She is on the driver's side with the door open and her keys in her hand; he is on the passenger side with his forearms on the canvas roof. **The car is between them for the entire scene.** He does not get in. (His first time inside that car is E9, and it has to be.) Past her shoulder, four spaces down, his Accord. Past his, the Briscoe lobby and one lit desk.

**Head (the fork lives here; both branches open with these beats).**
1. The walk down four flights and across the lobby. Dani at the desk watches the wax jacket go by. Caroline signs herself out: 11:04. Dani, to the binder: "To the minute."
2. The lot. September has come while they were inside; it is the first cool night. She puts the bill on the roof of the car like a brief.
3. "It's night." "It's been night for a while." "Fourteen of them, Kincaid. You never said it." "Neither did you." "I *invented* it. I'm not going to be the only one who uses it. It would look needy." "Off the record." It is the first time he says it (or the second, if `wesInvoked`: "There it is again. Better venue.").
4. She holds up one finger. "Before we start. An amendment." "You can amend it?" "It's a monarchy with a masthead. **Rule four. No questions about Reid. No questions about home.**" "Yours or mine?" "Either. Home is home."
5. Narration, one paragraph: he had been in the lounge when the rule got built. He had asked about a family and been handed a sister and a time, and here was the wall going up over the place. And the wall, by accident, was also around Carmel. It was the first rule anyone had ever made that protected him without knowing it was doing so.
6. **Choice `e2c9_rule4` (★ FORK 2).**

**Choice `e2c9_rule4` (major ★ FORK 2, dialogue).** Prompt: *"Rule four."*
| Option | Tag | fx | Hint | goto |
|---|---|---|---|---|
| "Agreed. And one of mine. No questions about my hand." | Canon | `caroline.trust` +1, flags `rule4:'hand'`, `numbersSwapped` | "Caroline will remember that." | `lot_game` (continues) |
| "Agreed." | Accept | flags `rule4:'plain'`, `numbersSwapped` | — | `lot_game` (continues; she adds the hand for him, see beat 7) |
| "The sister. Does she count as home?" | Push | `caroline.tension` +2, `caroline.trust` −2, flag `rule4:'pushed'` | — (hidden) | `lot_early` |

**Beats (continuing, accepted).**
7. **The hand.**
   - `rule4:'hand'` and `saidHeDid`: she looks at the hand on the roof of her car. "You've said two words about it. On the record, incidentally; I've checked the chronology. I said the phrase about forty seconds *after*." He had not known that. He has spent two weeks believing "He did" was sealed. "I've never repeated them. I'd like that noted." "Noted." "Then it's in. No hand."
   - `rule4:'hand'`, other saves: "Granted. It's the only thing I'd have asked."
   - `rule4:'plain'`: he doesn't add it, so she does, without looking at it: "And I'll give you one free. No questions about your hand. You didn't ask. I'm noticing you didn't ask." (`caroline.trust` 0: a gift is not the same as a boundary he drew.)
8. **Her question. Choice `e2m7_herq`.**
9. **His question. Choice `e2c10_hisq`.**
10. **The numbers.** Two true things on a car roof. She holds her hand out over the canvas, palm up. "Phone." He gives it to her. She types with both thumbs, fast, and hands it back. The new contact is not her name. **CORRECTIONS DESK.** An 847 number. "In case anyone reads over your shoulder." "Who'd read over my shoulder?" "I met her at seven forty-one." A beat. "She's very quick. I liked her. Don't tell her that." 
11. The terms: "You don't text me. I text you. Anything with a time stamp is on the record, so it will read like the record. Do you understand?" "No." "You will." She has put his number into her BlackBerry while he was reading; the player will see under what name in the tag.
12. She gets in. The engine turns over on the second try. Through the glass, at public width, to a windshield: "Kincaid." He taps the roof twice with two fingers. "Whitlock." She backs out. She does not take anything of his with her this time. He stands in the lot at 11:50 with an 847 number, and the watch on, and the light.

**Choice `e2m7_herq` (minor, dialogue).** Prompt (by flag):
- `seminar` and `toldTeach`: *"Off the record. Last Monday you walked into a room you weren't enrolled in, and you stayed. What did it feel like?"* (She knows because she saw him come out of Ballantine with a slip in his hand, and because she is the only one who knows what he wanted.)
- `toldTeach`, no seminar: *"Off the record. You told me what you wanted. It's been two weeks. Why haven't you gone to look at it?"*
- No `toldTeach` (other saves): *"Off the record. When was the last time you did something because you wanted to, and not because it was useful?"*
| Option | Tag | fx | Result |
|---|---|---|---|
| Answer true. (`seminar`: "Like catching. Like I knew where everything was going before it got there." / else: "Because if I look at it I'll want it." / other saves: "Two weeks ago. A fire escape. I didn't carry anything.") | Truth | `caroline.trust` +1, `wes.want` +1, `otr.played` +1 (third variant also `caroline.tension` +2) | She takes it in without a headline. Then one anyway, soft: "Area Man Admits It." |
| "Forfeit." | Forfeit | `caroline.tension` +2, `otr.played` +1, flag `firstCorrection`, `otr.corrections` += c1 | She tears a page out against the roof of the car. *"Correction: Mr. Kincaid has represented accounting as 'a language.' It is, in fact, a hiding place. We regret the error."* He signs it on the canvas. He keeps it |
| "What did you think of the speech?" | Question back | `caroline.tension` +1, `otr.played` +1, flag `firstCorrection` | "Answering a question with a question is a forfeit. I'd have thought two weeks was long enough to learn the bylaws." Same correction, one added clause: *"…and answers questions with questions."* |

**Choice `e2c10_hisq` (major, dialogue).** Prompt: *One question. Not Reid. Not home. (Not the hand.)*
| Option | Tag | cond | fx | Her answer |
|---|---|---|---|---|
| "Why 'good'?" | The real one | — | `caroline.tension` +2, `caroline.trust` +1, flag `wesCorrection` | She had known for two weeks that it was coming and it still gets her: a full second of nothing. Then, fast and light, the way you fold a hand you could have played: "Forfeit." "You can do that?" "I wrote the rule. Write it." She tears out the page herself and gives him the pen. **He writes the series' first correction about her**, slowly, in block capitals, on the roof of her car: *"Correction: Ms. Whitlock has described a remark made at 12:41 a.m. on August 27 as 'idle.' The record does not support 'idle.' We regret the error."* She reads it upside down. She signs: *C.E.W.* He keeps it. Hint: "Caroline will remember that." |
| "Where were you going, on Seventh Street?" | The door | hidden if `pyle:'asked'` (lockedHint: *You spent that one in daylight.*) | `caroline.trust` +2, `caroline.bond` +1, flag `knowsBuilding` | Not asking on the sidewalk bought this. "A building I haven't gone into yet." "Which—" "One question, Kincaid." But she is nearly smiling. True, curated, and the first thing she has ever told anyone about it |
| "Did you like the speech? You. Not the room." | Soft | — | `caroline.bond` +2 | "I cried at the letter. Kennedy's. I was on a windowsill next to a boy scoring the President's applause, and I cried. If you ever repeat that—" "It never happened." "…No. It didn't." |
`log`: "Night two. Rule four."

**[SEALED] Writer notes.** On "Why 'good'?" she forfeits and that is all. No hint of a reason, no look at the house across campus, no word about anyone deserving anything. The player gets a girl who never loses choosing to lose. Rule 4 reads, on the surface, as a girl with a boyfriend and a mother. The half-beat before "Off the record" is **his** tonight (he is new at saying it); she does not hesitate on the phrase in this scene.
**Needle-drop.** None. A freight train a long way off. The Saab's starter.

---

#### ★2 BRANCH B — `lot_early` — "Home Is Home" · **TIER-1**
**Location:** The stadium lot · **Time:** Wed Sep 9 · 11:10 - 11:20 PM · **POV:** wes · **Target:** 1,000 words · **Writer type:** LEAD-BANTER
**Why this branch.** He pushed on the one place she had just walled. No questions are played. No numbers change hands. E3 and E4 route through the blog.
**Beats.**
1. Entered from the choice in `lot_game` (beats 1-5 have already played there; do not repeat them). Opens on his line: "The sister. Does she count as home?"
2. She does not flinch. She goes more perfect: the spine, the chin, the keys moved from one hand to the other. "I gave you that upstairs. As a courtesy. It's the only thing I've given anyone about her since I got here, and you've had it for eleven minutes and you're already spending it." "I'm asking what the rule covers." "You're asking what's behind it. Those are different questions, and you know which one you asked, because you're not stupid. It's the main thing I liked."
3. He does not apologize by reflex. Let him stand in it. He says the true thing: "You're right. I wanted to know." "I know you did." A breath. "That's a compliment, Kincaid. Wanting to know. I'd be a hypocrite to mind it." Her cheek. "I do, though."
4. She gets in the car. No game tonight: "Rule four stands. You don't get a vote; it's a monarchy." Through the open door, not looking at him: "There's a tomorrow. I want that understood. I haven't decided when it is."
5. She does not ask for his phone. The Saab backs out. She forgot the bill: a thousand and seventeen pages in binder clips, still on the roof, and it slides off onto the asphalt as she turns. He picks it up. Her highlighter is in four colors and her handwriting is in every margin, tiny, slanted. He reads one note without meaning to, beside Section 246: *They will lie about this. Check Wednesday.* He squares the pages. He has something of hers and no way to return it. (It pays in E3: the bill is how he gets back to her, and its margins are how he recognizes the blog.)
6. → `desk_close` (long).
**fx on entry:** flag `hasBill`.

---

#### `desk_close` — "Different Muscle"
**Location:** Briscoe Center Desk · **Time:** Wed Sep 9 · 11:22 or 11:52 PM · **POV:** wes · **Heat:** 1
**Writer type:** LEAD-ROMANCE (comic, with an edge) · **Target:** 350 words (`numbersSwapped`) / 1,200 words (`rule4:'pushed'`)
**Purpose.** Dani gets the last word of his night. The first time the two halves of his life are eight minutes apart.

**Short version (`numbersSwapped`).** He comes in at 11:52. She is counting peppermints for the drawer log. "Lincoln's guest signed out at eleven-oh-four. Then stood in my parking lot for forty-six minutes." "You timed it." "I *estimated*." His line, handed back; she doesn't smile. "She your friend?" He opens his mouth and what comes out is: "I haven't decided." He hears whose sentence that is a second after he says it. So does Dani, who has heard it exactly once, at 7:41. "That's not how you talk, Carmel." A beat. Then she lets him off, because she is off in eight minutes and she has decided to be eighteen about it: "I'm not jealous. I'm *observant*. Different muscle. Walk me up."

**Long version (`rule4:'pushed'`).** He comes in at 11:22 carrying a thousand pages that are not his. Dani looks at the stack, then at the lot through the glass, where there is no longer a Saab. Same opening lines through "That's not how you talk." Then she has thirty-eight minutes of shift left and he has nowhere to be, so he stays, on the wrong side of the counter, and she works: sorts the late mail, logs the drawer. She makes him read her the first page of the bill in his normal voice. She tells him about mock trial: she went to the callout Tuesday and cross-examined a junior until he asked for water. "You know what you do on cross? You only ask questions you already know the answer to. That girl upstairs asks the other kind. I watched her for ninety seconds and I could tell. Those people are dangerous, Carmel. I like 'em. But they're dangerous." She does not ask what happened in the lot. She says: "I'm not jealous. I'm *observant*. Different muscle." And then, very plainly, the only vulnerable thing she says all episode: "I know what I look like next to that. I'm not stupid either. I just got here first." He says the right thing or nothing; write him saying: "You got here with a futon." She laughs in spite of herself. "Walk me up."

**fx.** Short: none. Long: `dani.trust` +1, `dani.bond` +1.

---

#### `tag_fifth` — "We Regret the Error" (cutaway; the cliff) · **TIER-1** (sealed-aware)
**Location:** Read Center, Caroline's desk; then Briscoe 4, Naveen's desk; then Wes's room · **Time:** Thu Sep 10 · 2:14 - 2:33 AM · **POV:** ensemble · **Heat:** 0
**Writer type:** CUTAWAY-CAROLINE / THRILLER · **Target:** 850 words
**Purpose.** Two anonymous mastheads are born nineteen minutes apart in two dorm rooms. Wes has a fact he can't read yet, or doesn't have it at all.

**Beats.**
1. **2:14, Read.** Ruth Ann asleep with the Tracfone in her hand. The desk where a mirror should go: the 1943 Royal, used tonight as a paperweight on five hundred pages; a laptop; four newspapers and the *IDS*. On the screen, a new Blogspot in the plainest template there is. The title field: **The Fifth Paper.** (After her father's four. Do not explain it; the stack is in the shot.) No author name. An "About" line she types and deletes twice and leaves blank.
2. She writes the first post in forty minutes, the way other people exhale. The headline: ***The Gentleman From South Carolina Has Interrupted; We Regret the Error.*** We read three sentences of it: plain, sourced, funny, a page number in the second line, and a semicolon used the way nobody else on earth uses one. (By flag, one more sentence: `youlie:'sumner'` → "The last gentleman from that state to object on that floor brought a cane; we note the improvement." / `youlie:'substance'` → "Section 246 is on page 143; readers are encouraged to do what the chamber did not." / `youlie:'decorum'` → "There are rooms where you do not shout. This was one. The question of who was right is on page 143." / `'out'` → none.) She took the line from a lounge; it was said on the record.
3. One sentence for the day behind her: at noon she walked past a building on Seventh Street for the fourth time. Then her cursor on **Publish**. The inside of her cheek. She clicks it. Nothing happens to the room. She has done one true thing with nobody's name on it.
4. She picks up the BlackBerry. Contacts. **The thing the player is glad he can't see:** he is saved as *Kincaid — Acctg. study grp.* A lie by curation, filed under K, between *Kappa Rho (Dot)* and *Kitty H.* (`numbersSwapped` only.)
5. **2:16, Briscoe (`numbersSwapped`).** His phone lights on the desk beside the watch, a white square on the ceiling, the same as two weeks ago. **Phone (sms, CORRECTIONS DESK):** *"Correction: An earlier version of this evening described the public option as 'dead.' It was, in fact, resting. We regret the error."* He climbs down this time. He reads it twice. He does not reply; those are the terms. On the bottom bunk Isaiah, not asleep: "That's a lot of smiling for two in the morning." "It's a correction." "Mm. Somebody's wrong and you're happy about it. That's a girl." (Flag `firstCorrectionText`.)
   **2:16, Briscoe (`rule4:'pushed'`).** His phone does not light. He is awake anyway, on the top bunk, with a thousand and seventeen pages on his chest, reading her margins by the light of the lot.
6. **2:31, across the hall.** Naveen, alone, lit by the MacBook, a casserole dish from his mother's kitchen on the desk with a fork in it. A browser tab: a domain registrar's receipt. **jordanaveconfidential.com.** $9.99. *Registered 09/10/2009.* He looks at it the way you look at something you could still return.
   - (`rule4:'pushed'`) Then the other tab: the comments under the *IDS*'s story on the address, where someone signing as "a fifth paper" has left one link. He reads the post. He laughs out loud, once, alone. He pastes the link into **BRISCOE 4: MEN OF DISTINCTION (and Sully)**: "who IS this lol". (Flag `floorHasLink`. Wes's phone lights on the desk after all. He does not climb down.)
   - (`numbersSwapped`) He does not find the blog tonight. He closes the receipt and opens a blank page and types a name for a site and nothing under it.
7. Last image, both versions: two blank pages in two rooms, two cursors. Black.

**End block.** `end` with summary: *Two weeks. A rebound at five in the morning, a fifth-floor Saturday, a class you weren't supposed to take, a speech, a vending machine, and a rule you didn't write.* (Player-safe. Names nothing from the cutaways and no plant.)

**[SEALED] Writer notes.** The blog's title is never glossed. The Royal is a paperweight; she does not type on it. She does not think about why she needs to publish a thing with no name on it. No reference to any other notebook, any file, or any person in Chicago.

---

## 5. CARRY-FORWARD (what E2 hands to E3 and beyond)

| Flag / stat | Set by | Pays |
|---|---|---|
| `rebounds` | cold_open (always) | 5:30 every morning; E3's tag (the rail) happens on this route; `wes.temperFloor` |
| `noraSunday`, `nora.trust` | e2m1 | E3: whether Nora calls or texts when the Kincaids come down Sep 12. E6: how fast she takes to Caroline |
| `askedRuthAnn`, `wes.asks` | e2c1 | First tick on the season's moral meter (bible §5.2: ≥ 2 unlocks the real question to Nora in E10). E7: Ruth Ann looks for Wes, not Caroline, when Strickland's arm is around her |
| `newAtNew` | e2c2 | Dani's E3 "So what are we?" is asked knowing she is his second anything. `dani.trust` |
| `noraRingtoneKept` | e2c3 ◆ | E3 (plays in front of Dani's father or doesn't); **E9 anchor**; E10 |
| `seminar` / not | e2c4 ★ | Lowell scenes all season; E3 chapter debate (`colin.bond`); **E7 midterm**; E10 "I'm taking a history seminar" and the Want gate (+3). Not taken: Whitney's seat, Lincoln as study partner, Carr unreturned in his bag until E7 |
| `whitney.interest` | e2m2, kelley_wed | E3: the friend request with no message. E8: `whitneyNight` availability |
| `pyle` ∈ {silent, asked, door} | e2c5 ◆ | E3: when he recognizes the semicolon, `silent` unlocks "say nothing" at Cr +2 instead of +1; `asked` makes her assume he has already guessed; `door` → she asks *him* to hold the door on the fifth pass (E3 variant). `knowsBuilding` if he spent his question on it |
| `zetaVisit` / `saidLambda`, `reid.radar` | e2m3 | E3 Dunn Meadow: how Reid's arm steers him. `saidLambda` means Big Tom has heard the name Kincaid in the same sentence as the limestone porch |
| `hoosier` / `hotdog` / `courier` | e2c6 | The tagged photo all season (Whitney's album, E6). `sully.bond` for the barn (E8). Dani's "you sent a courier" becomes a runner |
| `toldDaniHannah` / `hannahCurated` | e2m4 | E3: Hannah takes his pulse in Chem C117 in front of Juice; Dani hears about it either as old news or as a lie she already caught |
| `hannah.bond` | e2m5 | E5's 6 a.m. call; Halloween; Morse (≥ 6) |
| `wesInvoked` | e2m6 | He said it first. E4: she lets him be the one to restart the game after Copenhagen |
| `youlie` ∈ {decorum, substance, sumner, out} ◆ | e2c7 | The sentence in her first post; `historyBanter` (factual-question anchor eligibility, E9); `tanner.bond` and `isaiah.bond` for E5's Nobel argument and E7's "You lie" coming back for Tanner |
| `citationNeeded` | e2c8 | His counter for the series. E3's anonymous comment ("Citation needed. Footnote: you're good at this.") needs it or falls back to a plainer line |
| `rule4` ∈ {hand, plain, pushed} ★ | e2c9 | **`numbersSwapped`** routes E3-E4 through texts; `pushed` routes through the blog and the bill (`hasBill`). Era-two payoff: Rule 4 breaks first, on the hand |
| `firstCorrection` (hers about him) | e2m7 | The page in his wallet; falls out in front of Dani in E8 |
| `wesCorrection` (his about her) | e2c10 | She signed something she can't take back. E6's jacket correction quotes its form. E10: "Why aren't you afraid of me?" lands as his second run at the same wall |
| `firstCorrectionText` / `floorHasLink` | tag | E3: corrections by text become the form, or Naveen's link is how the floor (and Wes) read her first |
| `caroline.ledger` | untouched | Stays 0 through E2; first tick is E4 or E6 |
| Seeds with no flag | — | Isaiah's hands on his knees (E3 tag). Sully's February bottle (E8 barn; S2). Juice's four pills (E4 "pharmacy with a waitlist"). Babcia's voice on the Sidekick (E5). Whitney's tin (E7-E8). Teo's stillness at one word (E4 dues; his mother). Tack's dead Ranger (E3 dinners; E4 the Accord north). Reid asking about the limestone house (E4). Kyle Brandt's wall post, "tryouts the 14th" (E3). Caroline's lines on Hannah Reyes (E7 doorway). Bernie's long score card (E8). Davis Engel on Read 3 (E9 franchise fee). Naveen's domain (E6-E7). Dani and the mock-trial callout (E6, the page: "you only ask questions you know the answer to") |

**Expected stat ranges leaving E2 on this save (for E3's writers).** `caroline.bond` 5-9, `caroline.tension` 4-10, `caroline.trust` 5-11 (cap at 10), `dani.bond` 9-10 (cap), `dani.trust` 1-7, `wes.want` −3 to +4, `wes.asks` 0-1, `reid.radar` 0-3, `hannah.bond` 3-5, `nora.trust` 5-8, `wes.temperFloor` 0 (two outlets taken: rebounds, Teddy's call), `wes.temper` 2.

---

## 6. WORD TARGETS

| Scene | Writer type | Tier | Words |
|---|---|---|---|
| `cold_open` | LEAD / ROOMMATE | | 950 |
| `lawn_debt` | LEAD-BANTER + GIRLS | **TIER-1** | 1,700 |
| `funeral_lounge` | FLOOR ENSEMBLE | | 1,500 |
| `dani_first` | LEAD-ROMANCE (explicit) | **TIER-1** | 2,700 |
| `cut_sunday` | CUTAWAY-CAROLINE + GIRLS | **TIER-1** | 1,600 |
| `a_language` | LEAD / CAMPUS | | 2,100 |
| `seminar_wed` / `kelley_wed` | LEAD / CAMPUS | | 1,000 each (2,000 written) |
| `cut_pyle` | CUTAWAY-CAROLINE | **TIER-1** | 500 |
| `pyle_sidewalk` | LEAD-BANTER | **TIER-1** | 1,400 |
| `eku_night` | SET-PIECE / ENSEMBLE | (W/C beat T1) | 2,200 |
| `labor_euchre` | FLOOR ENSEMBLE + FAMILY | | 2,100 |
| `wells_night` | LEAD-BANTER | **TIER-1** | 1,800 |
| `cut_read_tues` | CUTAWAY-ENSEMBLE (girls) | | 1,000 |
| `cut_desk` | CUTAWAY-DANI | | 650 |
| `joint_session` | SET-PIECE / ENSEMBLE | **TIER-1** | 2,300 |
| `vending_machine` | LEAD-BANTER | **TIER-1** | 2,300 |
| `lot_game` / `lot_early` | LEAD-BANTER | **TIER-1** | 2,200 (of which the shared head, beats 1-6, is about 500) / 1,000 (3,200 written) |
| `desk_close` | LEAD-ROMANCE | | 350 / 1,200 |
| `tag_fifth` | CUTAWAY / THRILLER | **TIER-1** | 850 |
| **Single path (numbers swapped)** | | | **≈ 29,200** |
| **Single path (pushed)** | | | **≈ 29,350** (head of `lot_game` + `lot_early` + long `desk_close`) |
| **All branches written** | | | **≈ 32,100** (plus ~1,000 of inline option responses) |

Wes and Caroline share the page for roughly 10,500 of those words (pilot: about 9,500), with another 2,950 in her point of view.

**Tier-1 assignments.**
1. **The nights** (`wells_night`, `vending_machine`, `lot_game`, `lot_early`): one writer. The voices must not drift between a library floor, a machine and a car roof. Canon lines verbatim. One shoulder.
2. **The daylight** (`lawn_debt`, `cut_pyle`, `pyle_sidewalk`, and the supplied beats inside `a_language` and `eku_night`): one writer, or the nights writer's polish pass on the supplied lines. In daylight the game does not exist and neither of them names it.
3. **`dani_first`**: explicit, funny, and governed by the consent-and-carefulness note. The bolt, the sheets, the ringtone, then the knuckle.
4. **`joint_session`**: thirteen speaking parts, real public record on the TV, a plant, and a temper beat that turns into furniture.
5. **`cut_sunday` and `tag_fifth`**: sealed-aware; three innocent textures and nothing explained.

---

## 7. ERA AND PHONE NOTES (Aug 27 - Sep 10, 2009)

- **Wes:** iPhone 3GS on AT&T. **No picture messages**: MMS does not reach AT&T iPhones until Sep 25, 2009. Dani's Razr can send a photo and he cannot receive it; she will complain. Contacts this episode: "Dani (5)", "CORRECTIONS DESK" (by flag).
- **Dani:** hand-me-down Razr V3 on Virgin Mobile prepaid; she pays per text, so hers are short, lowercase and rare. She would rather walk down a flight.
- **Caroline:** BlackBerry; BBM with Reid (D and R receipts exist; do not make a point of them yet). She initiates every text to Wes and every one is a correction.
- **Ruth Ann:** a prepaid Tracfone flip from the Bloomington Walmart, her first phone. All caps until Bernie shows her the shift key in E3.
- **Kasia:** T-Mobile Sidekick LX. The voicemails matter (E5).
- **Others:** Hannah LG enV3; Isaiah Samsung Instinct; Teo Boost push-to-talk (the chirp); Sully cracked Razr2; Juice BlackBerry Curve; Tanner BlackBerry Storm, which he defends; Lincoln white iPhone 3GS, and QQ with Wenzhou at 7 a.m.; Naveen jailbroken iPhone 3G and the only Twitter account on the floor.
- **Facebook, September 2009:** walls, statuses, photo tags, likes (new this year), networks (a profile is visible to the IU network without a friendship, which is how she reads his). **No "@" tagging in statuses** until Sep 10. "X is now friends with Y" posts to feeds, which is why she doesn't add him.
- **Blogspot** is exactly right for a first anonymous blog in 2009. "[citation needed]" is peak Wikipedia-tag humor. A domain costs about ten dollars.
- **Do not use:** "ghosted," "vibe," "toxic," "DM," emoji, Instagram, Snapchat, Venmo, iMessage.

---

## 8. NEEDLE-DROPS (all released by the date used)

| Scene | Cue |
|---|---|
| cold_open | Kirk Franklin, leaking from an earbud |
| lawn_debt | Cobra Starship, "Good Girls Go Bad" |
| funeral_lounge | "Panis Angelicus" (the funeral Mass, on CNN) |
| dani_first | Lady Gaga, "Paparazzi"; MGMT, "Electric Feel" (through the wall); The Killers, "Mr. Brightside" (ringtone) |
| cut_sunday | Patsy Cline, "Walkin' After Midnight"; Kenny Chesney from a porch |
| eku_night | Kid Cudi, "Day 'n' Nite"; "Indiana, Our Indiana"; "Kernkraft 400" |
| labor_euchre | Springsteen, "Glory Days" |
| cut_read_tues | Taylor Swift, "Fifteen" |
| joint_session | Miley Cyrus, "Party in the U.S.A." (sung) |
| vending_machine | Drake, "Forever" (released Aug 27, 2009), down a hall |
| wells_night, lot_game, tag_fifth | **None.** The three quietest scenes have no music |

Held for later per the bible and not used here: "Chicken Fried," "You Belong With Me," "Use Somebody" (E3); "Run This Town," "Fireflies" (E4); "Down," "Need You Now" (E5); "Empire State of Mind" (E9).

---

## 9. REAL-WORLD CALENDAR

| Date | Event | In the episode | Confidence |
|---|---|---|---|
| Thu Aug 27 | Welcome Week continues | `cold_open`, `lawn_debt` | H (week); festival name and day unverified, so unnamed |
| Sat Aug 29 | Edward Kennedy's funeral Mass, Boston; President Obama's eulogy; Ted Kennedy Jr.'s remarks; burial at Arlington that evening | `funeral_lounge` (TV) | H |
| Mon Aug 31 | IU classes begin | `a_language` | H (factcheck) |
| Thu Sep 3 | IU vs Eastern Kentucky, 8 p.m., Memorial Stadium, **W 19-13** | `eku_night` | H (factcheck) |
| Sat Sep 5 | — | **Caroline appears in no scene and is not accounted for on this date.** (The 5th is reserved; see §10.) | — |
| Mon Sep 7 | Labor Day; no classes | `wells_night` | H |
| Tue Sep 8 | First chem quiz (fiction); mock-trial callout (fiction) | `cut_read_tues`; reported | — |
| Wed Sep 9 | President Obama's address to a joint session on health care, 8 p.m. ET; Rep. Joe Wilson, "You lie!"; the Kennedy letter; Wilson's apology that night | `joint_session`, `vending_machine`, `tag_fifth` | H |
| Thu Sep 10 | Facebook adds status tagging | not used (era note) | H |
| Fri Sep 11 | IFC rush kickoff, Dunn Meadow, 2-5 p.m. | named by Colin; it is E3's cold open | H (factcheck) |

**Indiana is on Eastern time; Merrillville and the Region are on Central** ("I'm an hour behind you").

**Verify before publishing, or keep the wording hedged as written:** the Welcome Week lawn festival's name and day; the SRSC's opening hour; Wells Library's Labor Day hours and floor numbers; the page number of Section 246 in the printed House bill; the broadcast-network programming on Sep 9; whether Ernie Pyle Hall's lobby had a display case in 2009; that the EKU game was on the Big Ten Network (the sheet does not rely on it); the business school's 2009 course numbers (none are stated).

---

## 10. PLANTS [SEALED]

**Budget (leads §10.7; bible §8.3): E2 completes #8 and lays #5. Nothing else new.**

| # | Plant | Scene | How it reads on the surface |
|---|---|---|---|
| **8** (completes) | "A sister. Older." Cheek. "We're not close." Then the time to the minute | `vending_machine` beat 7 | A girl deflecting a personal question from a boy she is sitting too close to |
| **5** (new) | "No. If you're going to repeat me, repeat me." Too sharp for the moment | `joint_session` beat 5 | A control freak; a future reporter |
| 2 (recurrence) | "I'm double-parked." She waits in the car | `cut_sunday` beat 9 | Sunday, a quick stop |
| 4 (recurrence) | The notebook, written in front of Bernie; "It's a planner." | `lawn_debt`; `cut_sunday` | A running bit |
| 1 (use) | The game; Rule 4 | `lot_game` | The game gets a rule about her boyfriend |
| 7 (echo) | "Why 'good'?" → "Forfeit." | `lot_game`, option | She'd rather lose than explain a flirtation |

**Not in this episode, on any path:** #3 (the composite; she never enters K-Rho's hall), #6 (nobody remarks that she doesn't apologize; in `lot_early` she does not apologize and neither does he, and no one notes it), #9, #10, **#11 (she is absent from the page on Sat Sep 5 and nobody notices)**, #12-#20. Graham does not toast. Nonny does not call. No one says "Bird," "Frankie," "Mrs. Carrow" or "the Library."

**Ledger entries to log in leads §10.7 when written:** #5 → s1e02 `joint_session`; #8 (complete) → s1e02 `vending_machine`; #2 → s1e02 `cut_sunday`.

---

## 11. AUDIT CHECKLIST FOR THIS EPISODE

**Continuity with the save**
- [ ] Nothing contradicts digest §4. In particular: Dani's room has no number; Wes and Isaiah's room has no number; the visor from the pilot is never named; no correction existed before this episode; "citation needed" was never said between Wes and Caroline before `vending_machine`.
- [ ] Dani does not know about the fire stairs, about Carmel, or what happened to the hand. She learns there is a Hannah only through `e2m4_hannah`, and that there was "one person" only through `newAtNew`.
- [ ] Nobody at IU learns anything true about April 2008. Caroline's lines on the splint photo are a date and a name; she draws no conclusion on the page.
- [ ] Reid is likable in both of his scenes. He never has Wes's number in hand on the page and never gives his own.
- [ ] Tack does not speak (his first word to Wes is E3). Cole Mahler does not appear.

**Wes and Caroline**
- [ ] Every Wes/Caroline scene has a laugh in it and a silence in it.
- [ ] They touch once: shoulders against a vending machine. Nobody comments. No hand, no hair, no jacket. He never gets into the Saab.
- [ ] The game is not named or played between Aug 27 and the lot on Sep 9. In daylight neither says "off the record."
- [ ] "He did" is treated as **on** the record (it preceded the phrase), and she has never repeated it. "A history teacher" is **off** it and is never quoted, by her or by the narration in her mouth.
- [ ] She never says "I don't know," "I'm sorry," "I need" or "I want to be a journalist." She says "I haven't decided." Over-precise times appear only when she is lying or walling something off.
- [ ] Names: "Kincaid"/"Whitlock" only. Never "Wes" from her. Never "Caro" or "Care" from him.
- [ ] Each cutaway shows one thing the player wishes they could tell Wes and one thing they're glad he can't see.

**The romance scene**
- [ ] Wes and Dani are both stated or shown to be 18. No minor appears in any sexual or sexualized framing; Nora (16) is a name on a phone screen after the moment has ended, and a joke about interruption.
- [ ] No verbal permission beats. Her willingness is carried by her initiative, her imperatives and the momentum. His carefulness is in his body, is teased ("stop filing paperwork"), is never diagnosed, and loosens by one notch.
- [ ] Plain anatomical words; no euphemism; no purple. The scene's function is on the page: being wanted without history.
- [ ] She kisses the knuckle and asks nothing, on every option.
- [ ] He does not sleep over (that is E5's fork).

**Ensemble**
- [ ] Each of Isaiah, Sully, Teo, Juice, Tanner, Naveen, Lincoln has at least one beat that is about his own want, not Wes's. Each of Bernie, Ruth Ann, Whitney, Kasia likewise.
- [ ] Ruth Ann is afraid of Wes and kind to him. Bernie is a little afraid of him and says so. Only Caroline is unafraid.
- [ ] Teo's stillness in the lounge is never explained. Nobody says anything about his mother.
- [ ] Sully's bottle is seen and not discussed. Juice's purchase is seen only in the cutaway.
- [ ] The politics has no winner. Tanner and Isaiah end the night friends.

**Sealed**
- [ ] Plants #5 and #8 appear exactly once each and are explained by no one. No plant outside the §10 table appears. Caroline is on no page on Sat Sep 5.
- [ ] "A sister. Older. We're not close." No name, no follow-up, no gloss.
- [ ] The blog's title, the Royal, and the forfeit on "Why 'good'?" are not explained.
- [ ] The `previously` lines, the hint toasts, the `log` strings and the end summary contain nothing from leads §10 and nothing the player did not read.

**Real world**
- [ ] Real people appear only on a television, doing and saying what the public record shows for that date. No invented conduct. Pyle's biography is public record.
- [ ] No music, phone feature or slang postdates its scene (§7, §8). The building is not called Hodge Hall.
- [ ] Football: the score and the date only.

**Engine**
- [ ] Ten major choices on the swapped path, nine on the pushed path; two forks; no timed choices; most recent choice undoable.
- [ ] Both ★1 branches and both ★2 branches converge on the scenes shown in §2. `desk_close` and `tag_fifth` read `numbersSwapped` / `rule4`.
- [ ] Single-path length lands between 27,000 and 30,000 words.
- [ ] New names marked † (Davis Engel, RA Devin, RA Steph, Halina) are checked against cast bible Part 12 before use.
