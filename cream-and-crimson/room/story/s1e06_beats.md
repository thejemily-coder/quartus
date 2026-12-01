# S1E06 — "HYSTERIA" — BEAT SHEET (PLAYER'S PATH)

**SEALED. Writers' room only.** Built on `season1_bible.md` §2, §4, §5, §6, §7 (E6 and its E5/E7 neighbors), §8, §9, §10 (10.A-10.D and the new 10.E); `leads.md` §§1-4 and §10 (10.4, 10.7); `cast_bible.md`; the five canon digests; `save_after_s1e01-05.md`; `DECISIONS.md` (every showrunner section, newest first). Passages marked **[SEALED]** touch leads §10 and must never surface in player-facing text, recaps, dossiers, hints or `log` strings.

**Read before drafting:** `s1e05_canon_digest.md` in full (§1 scenes 19-25, §3, §4, §6). If this sheet and a digest disagree about what the player read, the digest wins.

**STANDING RULE (DECISIONS, after E5).** This sheet is written for the canon save only. There are no conditionals for E1-E5 choices the player did not make. Recaps, bios and callbacks assume the save exactly. The only branches are the ones opened by choices inside this episode, and those are written in full.

**The shape, in one line.** Ten days in which Bloomington gets loud again (a Nobel, a balloon, candy stripes, the one good Saturday) and every scene has a clean square of linoleum somewhere in it.

**The two rulings this episode is built on (DECISIONS, post-E5 and E6 prep).**
1. *Aftermath is a shadow under the fun.* The laughs come back at full size. Nobody is who they were on Thursday Oct 8. Each scene's audit hook names where the fallout is.
2. *The friendship is private.* Caroline and Wes are closer than they have ever been and nobody is allowed to see it. In public they are two people from an accounting lecture. She does not come to Lambda Nu. The very public, constant, codependent version waits for **both** Dani's breakup **and** January recruitment. In E6 the closeness lives in a phone, a study room with an alibi, and one walk that has a chaperone. **Wes does nothing wrong with Caroline while he is with Dani**: no option on any menu is a flirtation, a lie to Dani, or a hidden meeting. A handful of close watchers (Nora, Dani, Whitney, Ruth Ann, Jimmy, Strickland) each register exactly one detail, and each keeps it.

---

## 0. EPISODE HEADER

```js
CC.registerEpisode({
  id: 's1e06', season: 1, number: 6,
  title: 'Hysteria', subtitle: 'Cleaner than the rest.',
  airDate: '2009-10-10',
  era: { phone: 'iphone3gs', social: 'fb2009' },   // phones map as E5; add nora: 'razr' (LG enV2 falls back), julie: 'razr', reggie: 'razr'
  previously: [
    'Move-in day: a futon up five flights for Dani Castellano, who calls you "Carmel." She is your girlfriend. Kyle told everybody, and you were fine with what he said.',
    'The Zeta Chi fire stairs: Caroline Whitlock, Reid Halloran\'s girlfriend, and a game with rules she wrote. She is in your phone as CORRECTIONS DESK. She says good night in the third person.',
    'A study group that was a lie to Lake Forest until she made it true. Tuesdays, Wells, fourth floor. One statement each. "Received."',
    'A rail on North Jordan. You told her what a surveyor\'s clipboard said, on the record. Her paper ran it and left one name out. In the kitchen, Colin looked at Drew.',
    'The laundry room. Owen Renner, Batesville, folding a stranger\'s clothes. "Up to the Library, nine sharp. There is not one book." You wrote on a dryer-sheet box: KINCAID, 4 North. If anything.',
    '"Stay." You stayed. That morning you had told Isaiah you would be on the stairs at five-twelve.',
    'Friday, 5:20 by your watch. The third-floor landing. He was already on his side, a sweatshirt that wasn\'t his folded under his head, XIV on his palm.',
    'You sat on the bottom stair and counted it with Isaiah, out loud. "Monday." "Tuesday at ten."',
    'Your first call was to her. "Up to, or in?" "Up to." By noon she wanted all of it on the record. "On." "Then it\'s mine. Don\'t ask."',
    '"I was awake at five-twenty this morning. That\'s a statement." She said it twice. You parted without the knock.',
    'You knocked on Tanner\'s door. "I didn\'t see anything, man." You hadn\'t asked.',
    'You told IUPD what you saw: the numeral, the side he was lying on, the blood already dry. By noon the story was that he went home alone.',
    'Dani knows there is a door with the name Mahler on it. "I\'m not knocking. I\'m just saying I know where it is now."',
    '12:44 p.m., an unsaved number: "heard you were the one who found him. thanks man. — Reid."',
    'Hoosier Hysteria is Friday. Teddy made a sign.'
  ],
  castIntro: ['julie', 'reggie', 'sean'],
  // julie:  "Julie Renner. Batesville. Takes the Friday calls at the casket company. Writes down who sent what."
  // reggie: "Reggie Booker. Twenty years on the number eight bus. A deacon. A 1986 practice shirt."
  // sean:   "Sean Halloran. Reid's older brother. Indiana '05. Loud."
  start: 'cold_open',
  scenes: { /* §4 */ }
})
```

`cold_open` begins with a silent `set`: `wes.temper` = `wes.temperFloor` (1); `caroline.bond/tension/trust` and `dani.bond/trust` held at 10 (every `+` on them this episode is written "(cap)"); `reid.radar` 0; `julie.trust` 0; flags `iupdClosed`, `jacTip`, `visitedOwen` unset. `wes.want` is 9 on this save, above the bible's range; treat the Thanksgiving gate (≥ 3) as open and stop awarding it for small things.

---

## 1. HOW THIS SAVE BENDS THE BIBLE'S E6

| Save fact | What it changes here |
|---|---|
| `caroline.bond/tension/trust` 10/10/10; `sixAM:'caroline'`, `firstCall:'wes'`; `fri:'on'` | She is the person he called. So the phone is open in one direction it has never gone: **she calls him** (once, after midnight Sunday, with a question she will not put in writing). She fights for his statement in a newsroom and loses. She tells him, as a statement, why nobody can see any of this until January. **The §4 row for E6 holds exactly:** the only physical new thing is his coat on her shoulders, and no skin touches. No kiss, no "Wes," no "sorry," no word about wanting out, no off-the-record night (`otr.played` stays 4; the game is still suspended "until I've done something with what you gave me") |
| CANON "When the friendship goes public" | The bible's jacket walk had her beside him for a mile in front of a stadium crowd. Here it has two legs: eight minutes in a crowd of forty thousand at public width, then fifteen on Jordan Avenue **with Ruth Ann six paces ahead**, because Ruth Ann asked him to walk them. The bible's concourse Moleskine moves to the Wells study room, where nobody is looking. In the concourse it is **Nora** who supplies the cover ("somebody from his accounting class") before either of them can. Nobody knocks in public |
| `stayedOver`, `saidStairs`, `isaiahFri:'counted'`, `isaiah.heart:'asked'` | The cold open is Wes on the fourth-floor landing seven minutes early. Isaiah keeps every word he gave: tryout Monday, the echo Tuesday at ten, and he tells Wes the day the phone rings. Bedtime prayer keeps an honest ledger: "who wasn't on the stairs Friday and was Saturday" |
| `owen:'room'`, `owen.trust` 3, `e5m6` Name, `statement:'palm'`, `case.owen` 3 | Julie Renner knows his name before he walks in: an officer told her whose handwriting was in her son's pocket. Officer Purcell closes the file in person, because of three lines that do not fit the box she has to check |
| `hasSweatshirt` | Dani turns it right side out in the laundry room on Saturday. **CARMEL LACROSSE.** He knows whose it is a week before the page. What he does with it is a major choice |
| `daniMahler:'door'`, `daniWrittenUp`, `dani.trust` 10 | Dani has a write-up in her file when she finds page 41 on Monday Oct 12, and one of the two names on the page is the name on his door. She holds it a week for three reasons, not one. Her "we" on the last page is earned by all three |
| `daniDefined:'yes'` | "Facebook official" is paperwork, and she wants the paperwork: "If I'm gonna have a file I want the other file too" |
| `warsaw:'dad'` | Ray used Jim's card himself. Warsaw offered second shift from December. Nobody in Merrillville knows who to be mad at |
| `tannerDoor:'knocked'`, `bernieSawTanner` | Tanner cannot look at Wes's door. His Saturday night and his Sunday morning are a cutaway. Bernie is the person he slows the truck for and does not stop |
| `teo:'plan'`, `teoPledged`, `teo.bond` 4 | Teo runs the kitchen and the Hysteria canned-food ledger. A university robocall to East Chicago gives Wes a way to be his emergency contact in fact (`teo.bond` 5), which is what makes "Hands in your pockets. I'm not asking." land on Saturday |
| `lincoln:'asked'` (no bid) | Lincoln builds the homecoming lawn display from the sidewalk. The display is Herman B Wells dunking on Abraham Lincoln. "You are dunking on me." |
| `tackKnowsThing` ("I'll know it when it walks in") | It walks in on Saturday, sixteen, with a film camera. Tack looks once. "That her." "That's her." "Okay." |
| `e5lineup:'covered'`; Sully's "Do it Thursday" | Thursday comes, in record cold. Colin has banned pledge activity before six; Brick starts at 6:00:00 by Wes's watch |
| `colin:'yard'` (`drewSuspected`), `postRan`, `stricklandKnowsSource`, `strickland.grudge` 3 | At chapter the house looks at Drew again while Wes dries a pot. Across the street the JAC tip and The Fifth Paper are assumed to be one author, and "Kincaid" is the name Strickland has now heard four times |
| `reidNumber`; Reid radar 0 | Reid comes to the door in person. He is at the ICU every day with a phone charger for Julie. He is likable in every frame until 11:20 p.m. Saturday, when he folds a coat |
| `whitneyFriend`, `whitney.interest` 4, `whitneySaw345` | Quiet seeding, step four: an album, a list in a sorority kitchen, and one photograph she declines to explain. She and Wes exchange no words |
| `ruthAnnSaw410`, `ruthann.bond` 4 | She asks Wes for a job (walk us home). She is the chaperone. She keeps what she sees |
| `grahamKnowsJim`; the E5 "libel" correction | Graham crosses Jordan to tell Jim Kincaid that his wife "received an erratum" about his son. Then he pitches |
| `nora.trust` 8, `noraRingtoneKept`, `wes.asks` 2 | Nora comes to Bloomington knowing her brother told police all of what he saw. She has an opinion about that. She meets Caroline and takes one photograph |
| `hannah.bond` 6 | One exchange by text, answered at last. She is held for E7 |

**Changes to the bible's outline (logged in §10.E).**
- Span: Sat Oct 10, 5:05 a.m. to Mon Oct 19, 10:58 p.m.
- The ★ ICU visit is Sunday Oct 11. Owen leaves the ICU Monday and goes home to Batesville on Friday Oct 16, five hours before Hysteria.
- Isaiah's tryout result is Monday Oct 12; the echo is Tuesday Oct 13; a cardiology voicemail lands Friday at 3:40. **A second ★** is what Wes does with it, and it decides whether Isaiah is in the walk-on line or in the stands.
- Monday Oct 12 is also the day an IU professor wins the Nobel in economics. It carries the chapter debate the bible parked on "the Nobel."
- Caroline's IDS pitch fails for a reason the bible did not give her: the editor asks a direct question and she does not fabricate.
- The Moleskine glimpse moves from the concourse to Wells. Nora's number stays in the concourse.
- The jacket walk gets a chaperone and two legs. Reid reaches the Read steps by car (Jimmy at the wheel, engine running).
- "If `jimPaysTeo`, Teo finds out" does not exist on this save.
- Sean Halloran is seen only on the Zeta lawn, in a cutaway, and as a voice a hundred yards ahead. He and Wes never exchange a word. Nora is never on the same side of Jordan as he is.
- The tag's second image is Monday evening before formal chapter, not a brunch.

---

## 2. BRANCH MAP

```
ACT ONE   cold_open ─ laundry_print
             ★1 (e6c2_icu)   ┌─ icu_alone    (he goes; Julie)                  ─┐
                             ├─ icu_isaiah   (the two who found him)           ─┼─ sunday_call ─ cut_ids ─ call_desk
                             └─ porch_sunday (he doesn't; "he's got people")   ─┘
          (cut_kasia plays between laundry_print and the branch scene)
ACT TWO   cut_audit ─ floor_monday ─ chapter_commons ─ echo_tue ─ wells_two ─ cut_naveen ─ cut_zeta ─ purcell_wed
ACT THREE cold_lineup ─ balloon ─ julie_friday
             ★2 (e6c8_voicemail, chosen at the top of the Hysteria scene)
                             ┌─ hysteria_line   (in the line; or in the line and still)  ─┐
                             └─ hysteria_stands (in the stands, next to his father)       ─┴─ concourse ─ cut_nora
ACT FOUR  porch_fathers ─ cut_tailgate ─ jordan_joke ─ jacket_walk ─ cut_tanner ─ sunday_correction ─ cut_list
ACT FIVE  dani_monday ─ tag_tie ─ END
```

**Who else each fork moves (bible §6.1).**
- **★1:** *Julie Renner* (gets the truth, the kind version, or the questions she chooses, from the one witness who was there; or gets none of it until Friday and has drawn her own conclusions by then); *Owen* (`owen.trust`; whether "Will you tell me if I ask?" has been promised); *Isaiah* (on his road he is thanked by the mother of the boy he found and then watches a heart on a monitor forty-six hours before his own echo); *Caroline* (she saw Julie's visitor list on Saturday; whether his name is on it by Sunday night is the first thing she calls about).
- **★2:** *Isaiah* (runs under the lights with a voicemail he has not returned; or stands in the line and rebounds; or sits); *Reggie Booker* (his son in candy stripes, or his son beside him in a polo with a story about a stomach bug); *Jim* (asked nothing and observing; or asked a hypothetical he sees through in one second: `jimKnowsHeart`); *Teddy* (the sign goes up for a man in the line or for a man in row twelve, and he holds it up anyway).

---

## 3. CHOICE INDEX

| # | id | Scene | Kind | Gist |
|---|---|---|---|---|
| m1 | `e6m1_reid` | cold_open | minor, phone | A thank-you from an unsaved number |
| m2 | `e6m2_print` | laundry_print | minor, hidden ◆ | "Whose is it, Carmel?" |
| 1 | `e6c2_icu` | laundry_print → icu_* | **major ★ FORK 1** | Owen is awake |
| 2 | `e6c3_julie` | icu_alone / icu_isaiah | **major** | What you tell a mother |
| m3 | `e6m3_ellen` | sunday_call | minor | "Did you talk to the police, Wesley?" |
| m4 | `e6m4_reid` | floor_monday | minor, hidden ◆ | Reid at the door |
| m5 | `e6m5_commons` | chapter_commons | minor | The motion |
| m6 | `e6m6_echo` | echo_tue | minor | "You coming in or holding the door?" |
| m7 | `e6m7_ids` | wells_two | minor, hidden ◆ | Page three, face down |
| m8 | `e6m8_statement` | wells_two | minor | One each |
| 3 | `e6c5_notebook` | wells_two | **major**, hidden ◆ | It falls open |
| 4 | `e6c6_sweatshirt` | purcell_wed | **major**, hidden ◆ | A town on a sweatshirt |
| m9 | `e6m9_thursday` | cold_lineup | minor | "Do it Thursday." |
| 5 | `e6c7_official` | balloon | **major** | The other paperwork |
| 6 | `e6c8_voicemail` | hysteria (top) | **major ★ FORK 2** | 3:40 p.m., a cardiology office |
| 7 | `e6c9_nora` | concourse | **major** | Two dry people at a pretzel stand |
| 8 | `e6c10_graham` | porch_fathers | **major**, hidden ◆ | "A little conversation about the portfolio" |
| 9 | `e6c11_joke` | jordan_joke | **major** | "Walk-on." |
| 10 | `e6c12_jacket` | jacket_walk | **major** | She is shaking |
| m10 | `e6m10_walk` | jacket_walk | minor | A voice a hundred yards ahead |

Ten majors, two forks, ten minors. (Ids are not renumbered: there is no `e6c1` or `e6c4`; those slots became `e6m2` and `e6m4`.) No timed choices; one-step undo everywhere. **The tag has no choice:** Dani's question is E7's first one. `wes.temper` starts at 1 and peaks at 6-7 only on `e6c11_joke` "Step forward" (tells 1-3 written; nobody is touched). Tell 1 is written twice with no choice attached: at the dryer (the print) and on Dani's bed (the page). **The watch stays on his wrist in every scene.**

---

## 4. SCENE-BY-SCENE

### ACT ONE — THE CLEAN SQUARE (Sat Oct 10 – Mon Oct 12, 12:40 AM)

#### `cold_open` — "Two Mornings"
**Location:** Briscoe north stairs; the SRSC; Memorial Stadium, the west stands · **Time:** Sat Oct 10 · 5:05 AM to 7:55 AM · **POV:** wes · **Target:** 1,000
**Purpose.** The morning after. A promise kept one day late, and the bible's image: Wes running the stadium steps alone at dawn. Three unanswered texts.
**Beats.**
1. 5:05. Wes is sitting on the fourth-floor landing with his shoes tied, seven minutes early. He has slept four hours in his own bunk. Isaiah comes through the fire door at 5:12 with the ball. He looks at Wes for one count. "You're early." "I'm on the stairs." "You're on the stairs *Saturday.*" Not cruel; a man reading a box score. Then, starting down: "Two mornings."
2. **The third-floor landing.** Repeat the three plain sentences from E5's `cold_open` (fire door, window over the lot, radiator), verbatim from the draft, and add one: *There was a square of linoleum under the window that was cleaner than the rest.* Isaiah does not look at it, very thoroughly. He taps the ball there twice instead of once. Neither says anything.
3. SRSC. Isaiah shoots eighty, not a hundred and forty. Hands to knees once, at sixty; the three-count; Wes counts it in his head and holds the ball until three. "Feed me." At 5:50: "Go on. I'll count my own." "You'll count generous." "That's between me and the Lord and the box score."
4. He does not go back. He walks to the stadium, finds a gate the band has left unlocked, and runs the west stands. Bottom to top, down, the next aisle. The catcher's run, like he is carrying the gear. The sky goes from black to slate. His breath is showing; the aluminum is furred white on the top rows. (Record cold is five days out. Plant the cold; do not announce it.)
5. Top row, 7:45, sun not up. He sits and takes out the phone. Three threads with nothing sent in them since yesterday. **Nora** (Fri 5:44 AM): *teddy says tell isaiah monday. he made a sign.* **Hannah** (Fri 8:02 AM): *you eating?* **(847) 555-0142** (Fri 12:44 PM): *heard you were the one who found him. thanks man. — Reid.* And one thread that has nothing new in it: CORRECTIONS DESK, last entry Friday 11:20 AM. There was no goodnight last night. He notices that he checked that one first.
6. He answers Nora: *tell him i'll tell him. what's the sign say.* / *ISAIAH. TWO A'S. he's very proud. why are you up at 7 on a saturday. who died* / He looks at that for a while. *nobody. it was close. a kid on my floor.* / A full minute. *call sunday. don't do the careful voice.* He answers Hannah: *ate. found a kid friday morning. held his head like you said.* / *i heard. forest heard by noon. you kept the angle?* / *yes.* / *then i'm glad i was bossy at sixteen. eat again.* **Choice `e6m1_reid`.**
7. Sunrise over the east stands. From here he can see Briscoe's north tower and count up three windows. He counts them. Title cards: CREAM & CRIMSON / Hysteria.

**Choice `e6m1_reid` (minor, phone).** Prompt: *An unsaved number with an 847 area code. He signed it.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Reply: "anybody would have." | Polite | flag `reidReply:'sent'` | *Delivered.* No answer comes. He saves the number under *Reid Halloran* because it would be strange not to |
| Save it as *Reid Halloran.* Send nothing. | Hold | flag `reidReply:'saved'` | The thread sits there with a name on it now. *A good guy does that,* he thinks, and presses on it, and it still aches |
| Delete the thread. | Walk away | `wes.temperFloor` +0, flag `reidReply:'deleted'` | It is gone in one swipe. The number is still in his head. It is one digit pattern off another one he knows |
`log`: "Saturday, dawn. The west stands."
**Needle-drops.** Kirk Franklin, one earbud, on the stairs; then wind and aluminum.
**Audit hooks.** *Fallout:* the clean square; eighty shots; no goodnight. Isaiah is warm and does not let him off. Wes does not text the desk. Hannah is two exchanges and out. Nora's "who died" is hers and is not softened. The stadium being open at dawn is license (flagged §9).

---

#### `laundry_print` — "Right Side Out" · **TIER-1** (Dani; the first object) · ★ FORK 1 is chosen at its end
**Location:** Briscoe basement laundry room · **Time:** Sat Oct 10 · 11:10 AM · **POV:** wes · **Target:** 1,100
**Purpose.** Dani gets him out of Friday's jeans, and the sweatshirt gets a town on it. Warm, domestic, funny, in the room where he met Owen. Tell 1, no choice.
**Beats.**
1. Dani has marched him down here with a pillowcase of his own clothes. "Three people told you to change. I'm the fourth and I got a key to this building." He is in gym shorts and her Bears fleece. The jeans go in on hot with a look on her face like she is disposing of a witness. Chipped red nails, a cup of ice from the dining hall, the lanyard.
2. The folding table. Nobody has folded a stranger's laundry on it this morning. Somebody's cupcake pajama pants are in a wad on top of a dryer. Dani looks at them, looks at him, and folds them, badly, without a word. (That is the whole eulogy. Do not add to it.)
3. Ray. Reported like weather while she sorts: "He got it. Warsaw. Second shift, starts December when some guy retires. He used your dad's card himself. Called the number like he was calling a bookie." Two hours each way, or a room over a bait shop four nights a week. "Ma's doing the math out loud at people. Gina wants his parking spot. I told your dad not to, and you told your dad not to, and my dad did it anyway, and it worked. I don't know who I'm supposed to be mad at, Carmel. I'm real mixed." He asks what it does to January. "Don't. I do that math at night. It's daytime."
4. **The sweatshirt.** It is at the bottom of his pillowcase where he put it Friday so he would stop looking at it. Navy, inside out, folded in a square. Dani shakes it out. "This yours? It's a medium." She turns it right side out to check the pockets, the way you do. White block letters across the chest, cracked from the dryer: **CARMEL LACROSSE.** And under it, small: *'09.*
5. **Tell 1.** He stops moving. All of it: the hand that was reaching for the detergent, the weight shifting off his bad knee. Dani has seen him still before, for two hours under a sleeping four-year-old. This is a different still, and she knows it in under a second. She does not say his name. She holds the sweatshirt exactly where it is, at arm's length, like something that might go off. *He knew one person at Indiana who had played lacrosse for Carmel in the class of 2009. He had known it since the letters came around. The sweatshirt had been under that boy's head, folded, with care.* The dryer buzzes. He breathes.
6. "Whose is it, Carmel?" **Choice `e6m2_print`.**
7. She washes it. On cold, by itself, "like evidence." While it runs, Naveen comes down the stairs with the MacBook open on his forearm: Julie Renner has posted on Owen's wall at 6:15 this morning. *He opened his eyes. He asked for his socks. Thank you all for the prayers. — Julie (his mom).* Forty-one likes. Naveen: "Waiting room takes non-family. Juice went at nine. He was back by nine-forty and he's been in the shower since." Dani: "Go. Or don't. But decide it, don't just stand there getting older." **Choice `e6c2_icu` (★).**

**Choice `e6m2_print` (minor, hidden ◆).** Prompt: *She is holding it at arm's length.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "It's the door. That's the name on it. I still can't hand it to you." | The door | `dani.trust` +1 (cap), flag `print:'door'`, `daniKnowsPrint` | She looks at the letters, then at him. "So the door plays lacrosse." A breath. "Okay. I'm still not knocking. But it's laundry now, Carmel. It's in my building." She folds it herself. (Monday she reads *C. Mahler* in a binder and already has the first name's town) |
| "A kid from home. He's across the street." | Home | flag `print:'home'`, `daniKnowsPrint` | "Across the street like Zeta across the street." "Yes." "And his sweatshirt was under that kid." "Yes." She does not ask the third question. He watches her not ask it. "You people and your one town," she says, and puts it in the machine |
| "I don't know. It was just there." | Lie | `dani.trust` −1, `wes.temperFloor` +1, flag `print:'lie'` | "Mm." It is not the good one. She saw him stop. She has now watched him lie about why, which he has never done to her, and she files it the way she files Trevor's pages: to be fixed Monday |

**Choice `e6c2_icu` (major ★ FORK 1).** Prompt: *He opened his eyes. He asked for his socks.*
| Option | Tag | fx | Goes to |
|---|---|---|---|
| Go. Tomorrow, when they'll let somebody in. Alone. | Go | `owen.trust` +3, flag `icu:'alone'`, `visitedOwen` | `icu_alone` |
| Ask Isaiah. "You found him. You want to see him found?" | Together | `owen.trust` +2, `isaiah.bond` +1, `wes.asks` +1, flag `icu:'isaiah'`, `visitedOwen` | `icu_isaiah` |
| "He's got people. He doesn't need a guy from the laundry room." | Don't | `wes.want` −1, flag `icu:'no'` | `porch_sunday` |
`log`: "Saturday, the laundry room. A sweatshirt, right side out."
**Needle-drops.** Dani humming Rihanna's "Disturbia" over a dryer; a buzzer.
**Audit hooks.** *Fallout:* the pajama pants; the jeans; the print. **He does not say "Mahler," "Cole," or what happened in Carmel on any option.** Dani is never strategic and never jealous here; there is no Caroline in this room. Tell 1 only; the watch stays on; nothing is thrown or gripped. Ray's offer leaves his 2009 income untouched (10.B #34). The sweatshirt is not named as Cole's in narration: Wes knows, the player works it out, and the sentence stops at "that boy."

---

#### `cut_kasia` — "Almost Certainly" (cutaway)
**Location:** Collins LLC, Kasia's room; a hall pay phone · **Time:** Sat Oct 10 · 2:20 PM · **POV:** kasia · **Target:** 650
**Purpose.** Caroline's girls, story one. The day the company says the word. Kasia answers it with her hands.
**Beats.**
1. The Sidekick is plugged in on the sill with its screen spun open. On Kasia's laptop, the notice, which she has read enough times to do in the company's voice: personal information that is no longer on your device "almost certainly has been lost." She says it to the ceiling. "Almost certainly. Like a *weatherman.*"
2. She is not crying. She is cutting a linoleum block: Babcia's mouth, from memory, the bottom teeth, the way it looks when she is being recorded and hates it. If the voice is gone she will have the mouth. Curls of gray lino on the floor like nail parings. The Virginia game is on somebody's TV down the hall and going badly (it ends 47-7); she can tell from the quality of the groans.
3. Caroline arrives with two teas, a stamped envelope, and a copy of the letter to Bellevue with a typed inventory: four voice recordings, by date and approximate length, "the last of which contains instructions." She has sent the original certified. "They'll have to sign for it. I like a company to have to sign for something." Kasia: "You know what Babcia said when I told her? She said, *I'm not in the telephone, I'm in Kokomo.*" The honk, uncovered; Kasia is one of three people who get it uncovered now.
4. Kasia dials Kokomo from the hall pay phone, because the Sidekick will not hold a call and she will not ask. Babcia Halina, very small in the receiver, breathless: she wants to know whether Kasia has a dress for the January thing. Kasia holds the receiver out so Caroline can hear her say, in English, with enormous dignity: "*Smile with the bottom teeth.*" Caroline writes it down. She writes the time next to it. Kasia sees her do it and for once does not ask what the notebook is.
5. One line of where Caroline has just been: "Reid wanted company at the hospital. I was company." Kasia: "How's the kid?" "Awake. His mother keeps a list of everyone who comes. It's the most organized thing in the building." She does not say what she asked the mother. (The player hears it from Julie tomorrow.)
**Audit hooks.** *Fallout:* she spent the morning in an ICU waiting room on her boyfriend's arm, taking notes. No "sorry" from Caroline (plant #6 holds as behavior). The notice is paraphrased, one phrase quoted. Babcia is alive and funny. No Audra yet. [SEALED-aware] nothing about why Caroline was taking down a time.

---

#### ★1 BRANCH A — `icu_alone` — "Who Sent What" · **TIER-1**
**Location:** Bloomington Hospital, the ICU waiting room, second floor · **Time:** Sun Oct 11 · 1:30 PM · **POV:** wes · **Target:** 1,400
**Purpose.** Julie Renner. The player must love her inside four hundred words and then be asked what they owe her. The season's spine in a vinyl chair: *do you decide what she can take, or do you ask her?*
**Beats.**
1. A room with a TV bolted too high (the Colts, muted), a coffee machine with a handwritten *out of order* that makes him think of Trevor, and a woman in a Batesville High Bulldogs sweatshirt asleep sitting up with a legal pad on her knee. At her feet a canvas tote with a casket company's logo on it, and out of the top of the tote the corner of a blue moving blanket.
2. She is awake before he sits. Forty-four, freckles gone to a tan, reading glasses on a cord. "You're Kincaid. Fourth floor." "Yes, ma'am." "The policewoman said. She said there was a piece of cardboard in his pocket with your name on it and *if anything.*" She looks at him over the glasses. "What was 'anything,' honey?" "I didn't know yet." "No. Well. It showed up."
3. **The list.** She turns the legal pad around so he can read it, because she wants a witness to how many people have been kind. It is how you do it at work, she says: you write down who sent what, for the thank-yous. *Reid Halloran: phone charger; Owen's phone (left at the house); a fruit thing; here Fri, Sat, Sun. Mr. Strickland: a card, signed by sixty-one. Chaplain. A Korean boy with beautiful hair, cried in the hall, nine minutes, wouldn't sit. Reid's girl (pearls): nothing; asked what time they called me. Nobody's asked me that.* And at the bottom, in different ink: *Boy by the elevators, Sat night, an hour. T-shirt. 40 degrees out. Left when I stood up.* Wes reads the last line twice. He knows who walks around in a T-shirt in forty degrees because his sweatshirt is somewhere else.
4. **The version.** She gives it to him the way it was given to her, and she is fair to the people who gave it. "That Reid is a nice boy. He wrote my name on Owen's card. He's the one told me: study table, Owen left about eleven-thirty, by himself." She takes the glasses off. "Owen has never left a thing early in his life. He stayed to the end of his own father's visitation and helped the men fold the chairs. He was fourteen. He *stays,* is what I'm telling you. So I'm sitting here with a nice story from nice boys and a son it doesn't sound like." A beat. "You were there. You're the only one who's come in here that was actually there." **Choice `e6c3_julie`.**
5. **Two minutes.** She walks him to the glass. Owen is propped up, cannula, freckles very dark on a face with no color, a bandage above the ear, one arm taped to a board. The tube came out last night and his voice is sandpaper. "Kincaid." "Hey." "They said you said my name. A lot." "I did." "I don't remember it. Mom says you thank people for the ones you were asleep for. So." He lifts the taped hand an inch. The palm has been scrubbed by a nurse; there is nothing on it, and he looks at it anyway. "I remember the cookie. I remember *nine.* Reid says I went home. I don't—" He frowns like a kid at a math problem. "Did somebody get my socks out of the dryer?" Wes says he'll check. Then, hoarse, serious: "If I ask you. Later. Will you tell me?" "Yes." (flag `owenPromise`. He has been asked. It is not a choice; it is the kind of thing Wes says yes to.)
6. Out. Julie writes on the pad while he watches: *W. Kincaid, 4 North: came.* And then, depending, another line. In the elevator he realizes the nine-minute boy was Juice.

**Choice `e6c3_julie` (major).** Prompt: *"You're the only one who was actually there."*
| Option | Tag | fx | Result |
|---|---|---|---|
| All of it, in order. He was on his side already. A sweatshirt under his head that wasn't his. A number on his palm. The blood was dry. | Don't tidy | `case.owen` +2, `owen.trust` +1, `julie.trust` +2, `wes.exposure` +1, `strickland.grudge` +1, flag `julie:'all'` | She goes gray and then she goes steady; it takes about four seconds and he watches all four. She writes it down under a new heading. "Then somebody was with him. And then somebody wasn't." She caps the pen. "Thank you for not making it nice. I sell caskets, honey. People think we want it soft. We want it *right.*" ◆ She will repeat it, innocently, to Reid on Monday and to the Dean's office on Wednesday: *the Kincaid boy says he was already on his side* |
| The kind one. "He was breathing. I had his head the whole time. He wasn't alone after five-twenty." | Curate | `wes.want` −1, `julie.trust` +0, flag `julie:'soft'` | It is all true. "That's the nice one," she says, not unkindly. "I've had the nice one from four people now." She pats his hand, the right one, and feels the knuckle, and does not ask. He has done to her what was done to him, with the best intentions in Indiana. He knows it on the elevator |
| "What do you want to know? Ask me. I'll answer whatever you ask, and I won't pick for you." | Ask | `wes.asks` +1, `owen.trust` +2, `case.owen` +1, `julie.trust` +3, flag `julie:'asked'` | Nobody has offered her that either. She thinks. She asks exactly three things. *Was he cold?* ("His hands were. He had a sweatshirt under his head.") *Was it his?* ("No, ma'am.") *Did somebody put him there?* ("Somebody put him on his side. The way you're supposed to. I didn't see who.") She writes all three answers. "That's enough for today. I'll have more. I know where you live; it's on cardboard." |
`log`: "Sunday. A waiting room, and a list of who sent what."
**Needle-drops.** None. A monitor through glass; a muted game.
**Audit hooks.** *Fallout:* all of it. Julie is funny and is never a saint or a victim; she is fair to Reid. **Reid is a good guy in her account and nothing in narration contradicts her.** Owen is 18, described only as a patient; he remembers nothing after "nine" and is told nothing. [SEALED] "the Library" is **not** said in this scene by anyone. "Reid's girl (pearls)" is all there is of Caroline. The company is named neutrally, once. Wes does not volunteer whose sweatshirt it is. No hospital staff are characters.

#### ★1 BRANCH B — `icu_isaiah` — "The Two Who Found Him" · **TIER-1**
**Target:** 1,400. Same room, same list, same choice `e6c3_julie`, same two minutes at the glass. Differences, all written:
- Isaiah in the IU practice shirt he has not earned, hat in his hands like church. Julie gets up for him. "You're the first one. You're the one who was on those stairs at 5:14 in the morning for no reason." "I was going to shoot, ma'am." "Then thank God for basketball." She hugs him. He takes the thanks like a man handed something heavy and told not to set it down.
- "Were you scared?" "Yes, ma'am." "Good. Stay that way a while. It keeps you useful."
- At the glass Isaiah does not look at Owen first. He looks at the monitor: a green line, a number, a small sound. He watches it for a count Wes can read off his lips. *One. Two. Three.*
- Owen, sandpaper: "You're the roommate. You pray out loud. Juice told me." "Every night." "Was I in it?" "Friday you were all of it."
- Elevator. Isaiah, to the doors: "That's what it looks like. From outside. A line." Then: "I was going Tuesday anyway. Now I'm *going.* That's different. Don't make a thing of it."
- `log`: "Sunday. The two who found him, and his mother."

#### ★1 BRANCH C — `porch_sunday` — "People"
**Location:** the Lambda Nu porch and side yard · **Time:** Sun Oct 11 · 1:30 PM · **POV:** wes · **Target:** 650
- He goes to the house instead. The pledges are stapling chicken wire to a two-by-four frame for the homecoming display. It is honest work and he is good at it and he knows what he is doing with his hands.
- Tack, in the chair, seeds: "You go see that boy?" "He's got people." "Everybody's got people, Catcher. Ain't the same as a visitor." He lets it lie. He is not a man who says a thing twice.
- Sully, low, holding the staple gun: "I'd have gone with you. I'm just saying. I'm good in a hospital. I've been in a ton."
- 6:00 PM, Naveen's forward to the floor thread: Julie's second post. *He's asking who folded his socks. If that was one of you, he says thank you.* Wes reads it standing in a kitchen with a wire cutter in his hand.
- No `e6c3_julie` on this road; `julie.trust` stays 0; `owen.trust` stays 3. He meets her Friday in `julie_friday`, and she has had five days of the nice story.
- `log`: "Sunday. He stayed on the porch."
**Audit hooks (all three).** Exactly one of the three plays. Nobody tells Wes he chose wrong on C; Tack's line is the whole verdict.

---

#### `sunday_call` — "Two A's"
**Location:** Briscoe 4, the room · **Time:** Sun Oct 11 · 7:30 PM · **POV:** wes · **Target:** 800
**Purpose.** The Kincaids learn that their son found a boy and gave the police a statement. Every one of them hears April 2008 in it and nobody says a year.
**Beats.**
1. Speakerphone, because Teddy requires it. Lincoln in the doorway with the notebook: he has come to learn what a walk-on *does* before Friday. Isaiah on the bottom bunk, re-taping a finger, tryout in twenty hours. Teddy: the sign is poster board, "ISAIAH" in crimson marker with the two A's in a different color "so people learn." He wants to know Isaiah's number. "Don't have one yet, little man. Got to have a name on a list first." "When's the list?" "Tomorrow." "I'm going to throw up." "Me first."
2. Teddy explains Hoosier Hysteria to Lincoln as "practice, but they turn the lights off, and everyone screams, and it costs a can." Lincoln writes: *admission = one can. America will let you watch basketball for soup.* "No laugh," says Teddy. "Laugh inside," says a voice on the upstairs extension. Nora.
3. Wes tells them. He does it plainly, to Jim, because Jim is the one who will ask the right first question. "I found a kid on the stairs Friday morning. He'd been drinking. He wasn't breathing right." "Airway?" "He was on his side. I kept him there and kept his head." "Good." A pause in which a surgeon files a film. "Good, Wes." Isaiah, from the bunk, to the phone: "Your son did the whole thing, Dr. Kincaid. I just hollered." Teddy: "Is he dead?" "No. He asked for his socks." "*Good.*"
4. **Ellen.** She has not said anything. When she does it is the classroom voice with nothing in it. "Did you talk to the police, Wesley?" **Choice `e6m3_ellen`.**
5. Nora, after, upstairs extension, when the kitchen has moved on to who is driving Friday: "so you told them all of it." "What I saw." "huh." A click that is her thumbnail on the receiver. "must be nice." And then, before he can do the careful voice: "that wasn't a shot. okay it was a little bit a shot. i'm coming friday. dad says we're staying over. mom's not. mom doesn't do bloomington on weekends, too many carmel plates." Click.
6. Lights out. Isaiah, by name: "…and bless my roommate Wes, who's from Carmel, which ain't his fault, and who wasn't on the stairs Friday and was Saturday and was today. I ain't keeping count, Lord. You are."

**Choice `e6m3_ellen` (minor).** Prompt: *"Did you talk to the police, Wesley?"*
| Option | Tag | fx | Result |
|---|---|---|---|
| "I gave a statement. Everything I saw." | Truth | `nora.trust` +1, flag `ellen:'all'` | A silence the exact shape of a kitchen in Carmel eighteen months ago. "Just what you saw," Ellen says. It is almost a question. "All of what I saw." Jim, quietly, to someone who is not on the phone: "That's right. That's how you do it." |
| "It's handled, Mom." | Deflect | `nora.trust` −1, `fatherSon` −1, flag `ellen:'handled'` | He hears the word come out of his own mouth. So does the upstairs extension. Nobody speaks for three seconds, and then Teddy asks whether Crean is going to be good |
| "Yes. I'm fine. He's going to be fine." | Reassure | flag `ellen:'fine'` | "That's not a feeling, that's a forecast," says the extension. Ellen: "Nora." "I'm quoting myself. It's allowed." |
`log`: "Sunday night. Told Carmel."
**Audit hooks.** *Fallout:* a family hearing "police" and "statement." **April 2008 is never named, dated or described;** Nora's "must be nice" is the outer limit. Nora is 16 and is a voice. Ellen's absence Friday is explained by Nora, obliquely, and by nobody else. Jim does not ask about Isaiah's heart on this call; he asked last week and was lied to, and Isaiah is in the room.

---

#### `cut_ids` — "Monday" (cutaway)
**Location:** Ernie Pyle Hall, the IDS newsroom · **Time:** Sun Oct 11 · 9:05 PM · **POV:** caroline · **Target:** 600
**Purpose.** What a paper does. She brings his statement to the only editor she has, and loses it for a reason that is her own. One thing the player wants to tell Wes; one thing they're glad he can't see.
**Beats.**
1. Sunday night production: pizza boxes, a police scanner, a sports desk mourning Charlottesville. **Gretchen Pohl**, campus editor, a senior with a red pen behind her ear, reading a brief on a screen: *Freshman hospitalized after fall in Briscoe.* Three inches. "IUPD said." "The chapter said."
2. Caroline has what a reporter has: a named student who found him and will go on the record; contemporaneous notes with times; a signed police statement that exists; a numeral on a palm; a position; a sweatshirt. She lays it out the way she lays out a balance sheet. (**The wish-they-could-tell-him:** she is superb, and she is doing it for a sentence he gave her in a parking lot.)
3. Gretchen is good at her job. "A numeral's a detail. It's not a fact pattern. Who was in the house?" "No one who'll say." "Then I've got a kid who fell and a kid who found him. That's this." She taps the three inches. "It's wrong." "It's *attributed.* That isn't wrong, Whitlock, that's Monday."
4. Then the question, because a good editor asks it. "Why do you have this? You do flu clinics for me." "I know the student who found him." "And the house? You know anybody in the house?" The cheek. Caroline Whitlock lies by what she leaves out. She has never in her life answered a direct question with a false sentence, and she does not start in a newsroom. "I'm seeing their social chair." Gretchen puts the pen down. "Then you're not a reporter on this. You're a source who won't talk. Go home."
5. **The glad-he-can't-see.** The lobby, the dead reporter's case, the door Wes held for her in September. She stands there with the black notebook and writes two lines: *Sources on record: 1. Conflicts: 1.* And under them the time, 9:31, which is what she does when she is lying, and she looks at it, and for once cannot find the lie. There is another paper. It has no editor. Nobody will ask it that question.
**Audit hooks.** *Fallout:* the brief runs Monday, page three. No real IDS staff. Gretchen is right and is not a villain. Caroline does not say "sorry," "need," or anything about why this story. [SEALED-aware] her interest reads as ambition and conscience. She does not decide tonight what The Fifth Paper will do.

---

#### `call_desk` — "It Rings" · **TIER-1** (Wes and Caroline, 1 of 5)
**Location:** Briscoe 4, the top bunk; the hall · **Time:** Mon Oct 12 · 12:20 AM · **POV:** wes · **Target:** 600
**Purpose.** She calls him. It has never happened. It is four minutes long, it is about work, and it is the most private thing in the episode.
**Beats.**
1. The goodnight came at 11:58, the first since Thursday: *"Correction: This desk was reported closed on Friday. It was not closed. It was reading. The desk is closed."* He is asleep by ten past. At 12:20 the phone on his chest lights with a name he has never seen on an incoming call. He takes it into the hall in his socks so Isaiah can sleep before the biggest day of his life.
2. "Kincaid." "…You call now." "The desk has a telephone. It was established on Friday that it rings. I'm using the precedent once." Her voice is low; somebody is asleep on her end too. He can hear a radiator and, once, a page.
3. **The question she would not put in writing.** "I was at the hospital on Saturday. In another capacity. Mrs. Renner keeps a list." Then, by road:
   - `julie:'all'`: "You're on it. With a paragraph under you. On the record: is the paragraph what you told me?" "Yes. All of it." A silence. "Then she had it before my editor did. …Good. That's the right order. I hadn't thought about the order."
   - `julie:'soft'`: "You're on it. *Came.* That's all it says." "I told her he wasn't alone after five-twenty." "That's true." "Yes." "It's not what you told me." "She's his mother." "Yes. That's who it's for." Then, quieter, and it costs her: "People curate for mothers. I'd know." (`caroline.trust` −1.)
   - `julie:'asked'`: "You're on it. With three questions in her handwriting and three answers in yours—no. In hers. She took you down verbatim." "I told her to ask what she wanted." A long silence, with a shape. "…Nobody does that." "It's her kid." "Statement—no. It's night. I don't get statements at night; I've just made that rule up." He can hear her breathing. "Good night, Kincaid." But she doesn't go yet.
   - `icu:'no'`: "You're not on it." "No." "…Hm. I had you down as going." "You've had me misfiled before." "Yes. In the other direction." (`caroline.trust` −1.)
4. He does not ask what she is doing with Friday. He promised. He lets the silence where the question goes be a silence, and she hears him not ask, and says, to the radiator: "The newspaper is running three inches in the morning. I didn't write them. I'd like that noted somewhere, and this is the only place I have."
5. Thirty seconds of nothing that is work. "Economics is in six hours." "The Nobel." "It's the one I can't handicap. I never have a pick. It always goes to a man from Chicago who has proved that people are selfish." "Maybe this year it's somebody who proved they're not." "Citation needed." He can hear the smile; it is the wide one; nobody is there to see it. "The desk is closed." The line stays open four seconds. Then it doesn't.
**Audit hooks.** *Fallout:* the entire call is about a boy's mother. **She initiates; he never has by text and does not start now.** No "off the record" (it is suspended). No statement is completed. "Kincaid" only. Nothing about Reid beyond "another capacity." It ends when the question ends, plus thirty seconds: bible E8's "a call that doesn't end when the questions do" is untouched. Isaiah is asleep; nobody on either hall hears a name.

---

### ACT TWO — NAMES ON A LIST (Mon Oct 12 – Wed Oct 14)

#### `cut_audit` — "Trevor's Pages" (cutaway) · **TIER-1**
**Location:** Briscoe Center Desk and its back office · **Time:** Mon Oct 12 · 7:10 AM to 8:25 AM · **POV:** dani · **Target:** 800
**Purpose.** The page, a week before Wes sees it. The player knows every word on it already; the scene is Dani reading it. Then the three reasons she closes the binder.
**Beats.**
1. Her Monday. A ruler, a red pen, a cup of ice, the three-inch binder. She audits the week backward, like a deposition: every guest has a host, every in has an out. Trevor's overnights are the worst of it and she does them last, as penance. *PIZZA GUY.* A guest named "Mike" with no surname. His handwriting "like he's being charged by the letter."
2. Page 41, Thursday into Friday. She has the ruler under the line before she has read it. *R. Halloran. C. Mahler. Host: T. HOLLIS, 4N. In 2:51. Out 3:04.* She knows the first name; she watched that hand sign this book a week ago Monday, delivering cards, and thought *a nice boy.* She knows the host; he is on Wes's floor and says ma'am to her. She does not know—
3. Yes she does. *Mahler.* She has said that name out loud once, in the dark, as a question, and been told it was a door. And on Saturday she held a sweatshirt with a town on it. She sits there with the ruler. Thirteen minutes. Two guests, one host, and no resident on the page, because residents don't sign. *Three hours after the nice boy told that kid's mother he walked home by himself.*
4. She does what she does. She walks it to the back-office Xerox, because paper walks, and makes one copy, and puts the copy in her mock-trial folder between a case packet and a rules summary, and puts the binder back on its shelf with page 41 in it.
5. 8:00. Her supervisor, **Mrs. Okafor†** from Residential Programs, forty, kind, with a manila folder. RA Kristen's incident log, read aloud: an unregistered overnight guest of the opposite sex, in the room of *a desk clerk,* Thursday the eighth into Friday the ninth. "You're the person who enforces the book, Daniela." It is a written warning. A second one this semester takes her off the desk, and the desk is work-study, and work-study is the number that makes the other numbers work. Dani signs for it. She initials the date, the eighth into the ninth, three inches above where her backpack is leaning against the chair.
6. Three reasons, and she counts them on the walk to class, like the rosary of January: the job that just got put on notice; a name that is Wes's and not hers to open; and the plain fact that she does not know yet what a person is supposed to do. *She knew what the rule was. The rule was that the book was the book.* She gets a peppermint out of the jar. She does not text him.
**Audit hooks.** *Fallout:* the page; the write-up for the night he stayed. Page 41's facts are exact and match `cut_carry`. Dani is never calculating: she is frightened, practical and eighteen. Her mother is not named. She does not tell Teo, Wes or anyone. Mrs. Okafor† is fictional and decent.

---

#### `floor_monday` — "Three Names"
**Location:** Briscoe 4, the hall and the room · **Time:** Mon Oct 12 · 5:30 PM to 6:40 PM · **POV:** wes · **Target:** 1,200
**Purpose.** Two visitors to one doorway, an hour apart. Reid Halloran, who is a hard man not to like. Then Isaiah, with a list.
**Beats.**
1. The floor has a seam in it now. Juice's door is shut with a towel under it. Tanner comes out of the bathroom, sees Wes, and discovers something on his phone. Naveen, from his doorway: the IDS ran it on three, "three inches, which in column terms is a shrug." Teo is at the house until eleven every night this week. Nobody has said why.
2. **Reid.** Hunter-green quarter-zip, a bag of Jimmy John's for "my guys," a knock on Juice's door ("Jason. Sandwich. Open up, it's medicinal") and one on Tanner's. Then he is in Wes's doorway, and the smile gets there about when he does. He looks like a man who has slept in a chair for three nights, because he has. "Kincaid. You are a hard man to thank." He got the number from Juice: "Don't be mad at him. I asked nice." He has been at the hospital every day. "Julie's a rock. She brought *me* a sandwich. I'm supposed to be—" He doesn't finish it. He touches his nose.
3. He asks the thing he came to ask, lightly, looking at the bunk beds. "Did he say anything? When you were with him. Before the ambulance." "No." Something goes out of Reid's shoulders. It could be grief. Wes cannot tell, and the narration does not either. **Choice `e6m4_reid`.**
4. On the way out, the cover, from the one mouth it is safest in: "Care says you're the only reason she's passing accounting. Don't tell her I told you she said it. She'd issue a statement." He laughs at his own joke. It is a good joke. He has no idea.
5. **Isaiah, 6:15.** He comes in with no expression at all, sits on the bottom bunk, and unlaces one shoe. Wes has learned not to ask a man a question he is carrying up four flights. "Forty guys. One door." The other shoe. "They don't post it. They read it. A manager with a clipboard, in the tunnel. Three names." He looks up. "Third one was *Booker.* He said it like it was a word."
6. He calls Warren Township on speaker, the Samsung flat on his palm. Reggie Booker took the day off to be by the phone and answers before the ring is done. "Daddy." "Say it." "They read it." Nothing. Then a sound a deacon makes that is not a word, and then it is a prayer, and behind it Yvette shouting to the back of the house and two girls screaming. Isaiah holds the phone out at arm's length and laughs with his whole face, and his other hand is flat on his own sternum, and stays there.
7. After. The room quiet. "Tomorrow at ten." "I know." "I said I'd tell you the day and I told you. I'm not telling you twice." "I'm driving." "…Yeah. You're driving."

**Choice `e6m4_reid` (minor, hidden ◆).** Prompt: *"You are a hard man to thank."*
| Option | Tag | fx | Result |
|---|---|---|---|
| "Anybody would've." | Deflect | flag `reidDoor:'anybody'` | "No," Reid says. "They wouldn't. That's the—" He stops, and for one second there is a person in the doorway who is about to say a true thing. Then: "No. They wouldn't. You're a good dude, Kincaid." He means it. That is the part Wes cannot get around |
| "He was already on his side when I got there. Somebody knew what they were doing." | What he saw | `reid.radar` +2, `case.owen` +1, flag `reidDoor:'side'` | The smile is a half second late. "Huh." The nose. "Lucky." He looks at Wes a moment longer than the sentence needs. "That's lucky, man." ◆ By Wednesday that sentence has been said in a trophy room |
| "How's his mom doing?" | Kind | flag `reidDoor:'mom'` | Reid lights up, and it is real. He tells the sandwich story in full. He says Julie is teaching him euchre in the waiting room and that he is terrible. Wes likes him. Standing there he actually likes him, and files that he does ◆ |
`log`: "Monday. Two people came to the door."
**Needle-drops.** Through Juice's wall, Kid Cudi's "Day 'n' Nite," on a loop, low.
**Audit hooks.** *Fallout:* the seam in the floor; Reid's three nights in a chair. **Reid is likable in every line and the narration passes no verdict.** He says "Care," never her full name. Wes does not mention the sweatshirt to him on any option. No real coach, manager or player is named; the list is read by "a manager." Isaiah's hand on his sternum is seen and not remarked on. His father's legend is untouched.

---

#### `chapter_commons` — "The Chair Recognizes the Pasture"
**Location:** Lambda Nu basement · **Time:** Mon Oct 12 · 9:00 PM · **POV:** wes · **Target:** 800
**Purpose.** The pledge class and the house, changed. Colin makes rules because of a boy across the street. Then the house does what it does with fear, which is hold a debate.
**Beats.**
1. Old business. Colin, tweed over the T-shirt, mallet: "The chair notes that on Friday a pledge of the house across the street was taken to Bloomington Hospital, and that the newspaper of record gave it three inches. The chair notes that this house has a pledge educator, a lawn, and a barn. Mr. Brickman." Brick, on his feet: "We're not them. Nobody in my program touches a handle. It's push-ups and dishes." Tack, from the back wall, not loud: "Barn's a handle with hay on it." Forty men look at the floor.
2. **The rulings.** No pledge activity between midnight and six. No pledge alone. Every pledge carries the number of one brother who is not Mr. Brickman. (Wes: Tack. Teo: Colin. Sully: Rhett, God help him. Gabe: Drew. Dell: "my mom already has all your numbers.") Brick takes it. At the slop sink he rinses a cup that is already clean. Drew, dry: "For the record, the national's risk form asks. Question nine. Every year." Nobody asks what question nine is. (It is in E7.)
3. Dell Fairbanks's mother read the IDS in Linton and has called Colin twice. Dell reports this with the delight of a boy who has never been in trouble: "She's coming Saturday. With a casserole. She wants to meet the one with the whistle." Gabe wants to know whether a push-up is consented to if the alternative is social death. Brick: "It's love, Ostrowski. It just doesn't have a good publicist."
4. **New business.** A woman across Dunn Meadow won the Nobel Prize in economics at half past six this morning for showing that people who share a pasture can keep it without a landlord or a cop. Colin has not been this happy since Juvenal. "Resolved: that a commons needs no landlord. The chair observes that this house is a commons with a mortgage." Rhett, hoarse, back at four this morning from marching past the White House with a sign: "I walked with two hundred thousand people yesterday and came home to a house arguing about grass." Drew, against: "A commons needs a treasurer." Gabe, for, at length. **Choice `e6m5_commons`.**
5. Under it, once. Brick, low, to the man beside him, while Drew is talking: "Ask Lindquist's daddy about landlords." A few heads turn toward Drew. Wes is on dish duty with a pot in his hands. He told a reporter what a surveyor's clipboard said, on the record, and he chose that; and a man who did nothing is being looked at for it, again, and the towel keeps going around the pot.
6. Out. Tack on the stairs: "You got my number now, Catcher. That's a two-way thing." "Yes, sir." "Don't sir me. I work for a living."

**Choice `e6m5_commons` (minor).** Prompt: *The chair recognizes the pledge with the pot.*
| Option | Tag | fx | Result |
|---|---|---|---|
| For. "The people who use a thing make better rules for it than the people who own it." | For | `wes.politics` −1, flag `commons:'for'` | Colin, delighted: "Seconded by Stockholm." |
| Against. "Somebody always ends up owning the pasture. Ask the Cherokee. Ask anybody in 1830." | History | `wes.politics` +1, `colin.bond` +1, flag `commons:'against'` | "The gentleman cites the Removal Act against his own porch. The chair is moved and unpersuaded." |
| Amend. "Strike 'needs no landlord.' Insert 'needs to be asked.'" | Ask | `colin.bond` +1, `tack.bond` +1, flag `commons:'asked'` | A pause. Tack, from the wall: "That's the only version I'd vote for." It is tabled. "That's how you know it's a commons," says Colin |
`log`: "Monday chapter. A pasture, and three new rules."
**Needle-drops.** Springsteen's "Youngstown" on the basement boom box before the mallet.
**Audit hooks.** *Fallout:* three rules that exist because of Owen; Brick's cup. The laureate is not named in dialogue beyond "a woman across the meadow"/"Professor Ostrom" once; her work is characterized as the Nobel committee did; nothing private is invented. The march is one line. **Caroline is not at this chapter and is not mentioned.** Drew is innocent and is looked at. Brick's 2007 is not explained.

---

#### `echo_tue` — "A Picture of a Heart"
**Location:** the Accord; Bloomington Hospital, outpatient cardiology, first floor · **Time:** Tue Oct 13 · 9:35 AM to 10:50 AM · **POV:** wes · **Target:** 850
**Purpose.** Isaiah keeps his word. The scene is forty minutes of a man being brave about lying down.
**Beats.**
1. The Accord, Second Street. Isaiah made a team yesterday and is going to a hospital today, in that order, like he said. He has dressed for it: the collared shirt. "You dress up for a picture." He has the appointment card in his teeth while he fixes the collar in the visor mirror. He prays at the red light, eyes open, lips only.
2. The same building as Sunday, a different door. The waiting room has a fish tank too. "Everybody in this town with bad news has got a fish tank," Isaiah says, sunny. The clipboard: *Have you ever fainted or nearly fainted during exercise?* He holds the pen over it. He looks at Wes. He checks **yes.** It takes him about as long as a free throw.
3. A name is called. **Choice `e6m6_echo`.**
4. *(In.)* A dim room, a table, a tech in a cardigan who has done nine of these today and is gentle about the cold gel. The screen is turned half away. What Wes can see is gray weather with a valve in it, opening and closing like a hand. The sound, when she turns it on, is a washing machine heard through a wall. Isaiah, flat on his left side, exactly the position, top knee bent, looking at the ceiling: "That's me?" "That's you, hon." "It's loud in there." Wes thinks of a four-year-old with her ear on his breastbone. The tech stops the image twice and measures something with a cursor. Her face is a professional's face. Wes has been reading his father's across a dinner table for eighteen years and gets nothing.
   *(Door.)* Forty minutes with a fish tank and a *Sports Illustrated* from August. Through the wall, faintly, a washing-machine sound. Isaiah comes out buttoning the collar. "It's a picture. I told you. She put jelly on me like a biscuit."
5. "The doctor reads it. They call." "When?" "She said a week, about. She said it like weather." He stops at the automatic doors. "You notice she didn't say *looks fine.*" "They're not allowed to." "I know they're not allowed to. I'm saying I noticed."
6. Upstairs, on the fourth floor now, is a boy from Batesville who is off the monitors. They both know it. On the visit roads Isaiah says, "Tell him I said he owes me a morning." On the other road nobody says anything and the elevator is right there.

**Choice `e6m6_echo` (minor).** Prompt: *"You coming in, or you holding the door?"*
| Option | Tag | fx | Result |
|---|---|---|---|
| "Which do you want?" | Ask | `wes.asks` +1, `isaiah.bond` +1, flag `echoRoom:'asked'` | "…In. Don't narrate." He plays the *(In.)* beat |
| Go in. | In | `isaiah.bond` +1, flag `echoRoom:'in'` | "All right. You already seen me gray." *(In.)* |
| "I've got the door." | Door | flag `echoRoom:'out'` | "That's yours. You keep it." Not unkind. *(Door.)* |
`log`: "Tuesday at ten. He told me the day."
**Needle-drops.** Kings of Leon's "Use Somebody" on the tech's radio, very low.
**Audit hooks.** *Fallout:* the same hospital; the position he lies in. **No diagnosis, no finding, no number.** No physician is a character. The tech says nothing clinical. Isaiah checking "yes" on a hospital form is not the team's form; that concealment stands and implicates no staff. Nobody tells Jim.

---

#### `wells_two` — "The Empty Column" · **TIER-1** (Wes and Caroline, 2 of 5)
**Location:** Wells Library, the fourth-floor study room with the door that doesn't latch · **Time:** Tue Oct 13 · 8:30 PM to 10:55 PM · **POV:** wes · **Target:** 1,800
**Purpose.** The study group meets for the second time. It is the funniest scene in the episode until a newspaper is turned over. She tells him why nobody can see this. Then a notebook falls open on a table and he has four seconds alone with it.
**Beats.**
1. The room is reserved under *Kincaid, W.* She is there first. Five newspapers, two pencils the same length, the wax jacket on the chair. Before he has his bag off she raps twice on the doorframe. "Kincaid." It has been four days since they parted without it. He knocks on the whiteboard. "Whitlock." "Friday we didn't." "Friday I had a notebook in my hands." "You had nothing in your hands." Her pencil stops. "…You noticed that."
2. **They study.** Bank reconciliations: two records of the same money that do not agree. "You don't pick the one you like. You find what's in transit. Outstanding checks. Deposits not yet recorded. Then the two books say the same thing, and it's the truth." "And if one of the books is lying?" "Then it isn't a reconciliation, Kincaid. It's an audit. Different chapter. Different fee." He writes *audit* in the margin, picturesquely. She lets him.
3. **The Senate.** The Finance Committee voted this afternoon, fourteen to nine, with one Republican. She loves the Republican's sentence: "*When history calls, history calls.* It's a tautology in pearls." There is no public option in it. "Eulogy, one. Negotiation, nil." "It's a committee. The floor's different. Reid has to merge it with—" They both hear it. A beat like a dropped fork. "*Senator* Reid." "Obviously." "The Majority Leader." "I didn't ask." "It isn't a question about—" "It isn't a question at all. It's a civics fact with an unfortunate surname." The honk goes off, whole, uncovered, and the wall gets knocked on from the other side. She doesn't even look at her hand this time.
4. **Good and local.** She was at the back of a university press conference yesterday. "A political scientist who has spent forty years asking fishermen how they share a lake. In *this town.* She said she was flabbergasted. I have never been in a room where the news was good and local at the same time, Kincaid. I didn't know what to do with my face." He can see what she did with it. She is doing it now.
5. **Page three.** The IDS is on the table, folded so the brief is face down. He has read it; everyone has. **Choice `e6m7_ids`.**
6. **Statements.** 9:50. She says hers to a column of outstanding checks. **"Statement. There is a list. A senior with a pink BlackBerry keeps it. Every legacy's name is on it with a column beside the name, and the column is where you've been seen. Mine is empty. I need it empty until January."** He doesn't look at her; those are the terms. He understands the porch, the daylight, the two staircases and the four minutes. "Received." She adds, and it is not a second statement, because she says it to the pencil: "That isn't a statement about you." "You don't get to gloss it." "…No." **Choice `e6m8_statement`.**
7. "Is it still suspended." It is a question, and a legal one: not Reid, not home, not the hand. "Until I've done something with what you gave me. I don't play for stakes I'm holding." "That could be a while." "Yes. I'm finding that out."
8. **The notebook.** 10:40. She takes the problem set to the copier at the end of the stacks: ninety seconds, he has timed it before without meaning to. He moves the textbook to make room and the black notebook, which was on top of it, goes off the edge of the stack and lands on the table open, face up, the elastic slack. **Choice `e6c5_notebook`.**
9. Out. East stairs, west stairs, four minutes. On the roads where it was closed or kept, 11:57 PM: *"Correction: A senator was described this evening as 'Reid.' The desk has reviewed the tape. Mr. Kincaid meant the one from Nevada. The study group regrets the pause. The desk is closed."* On `notebook:'told'` no text comes at 11:57. It comes at 2:10 AM and is five words: *"The desk was late closing."*

**Choice `e6m7_ids` (minor, hidden ◆).** Prompt: *Page three, face down, between you.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Say nothing about it. Slide it an inch toward her side of the table, still face down. | Don't ask | `caroline.trust` +1 (cap), flag `idsAsk:'none'` | She sees the inch. "Thank you," she says to the textbook. He has now heard those two words from her three times and could tell you the dates |
| "You said you'd do what a paper does." | Push back | `caroline.trust` −1, flag `idsAsk:'said'` | "A paper did." Very level. "It wasn't mine." She squares the pencils. It takes her a full minute to come back to the room |
| "What are you doing with it?" | Ask | `caroline.trust` −2, flag `idsAsk:'asked'` | "You said okay. In a parking lot. I wrote it down; I can give you the minute." Then, quietly, which is worse: "I am doing everything I know how to do, and I can't tell you what that is, and you agreed not to make me say so." |

**Choice `e6m8_statement` (minor).** Prompt: *One each. She can't answer it.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "Statement. Somebody asked me to stay, and I stayed. I'd like to keep being a person she's right about." | Dani | `caroline.tension` +1 (cap), `caroline.trust` +1 (cap), flag `stmt2:'dani'` | The cheek goes in. "Received." Four seconds. Then, to chapter seven, a degree too crisp: "She is right about you. That isn't an answer. It's a footnote." (The leak, covered inside a sentence. He reads it. She would deny it under oath.) |
| "Statement. I know whose sweatshirt it is. I'm not saying yet." | Withheld | flag `stmt2:'sweatshirt'`, `toldHerWithheld` | "Received." The pencil taps once. "That's the first time you've told me you weren't telling me something. Usually you just stay in the room and don't." "Is that a complaint?" "That's a question. …No." |
| "Statement. I drove somebody to a hospital this morning and I can't tell you why. It's his." | Isaiah | `caroline.trust` +1 (cap), flag `stmt2:'isaiah'` | "Received." She does not write it down, and lets him see that she is not writing it down. "Then it's his," she says, which is not an answer either, and they both let it stand |

**Choice `e6c5_notebook` (major, hidden ◆).** Prompt: *It is open. She is ninety seconds away. It has never been open.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Close it. Eyes on the door the whole time. Put it back squared to the edge. | Unread | `caroline.trust` +2 (cap), flag `notebook:'closed'` | She comes back and stops, because she squares things, and it is a quarter inch off. "It moved." "It fell. I closed it." "Did you—" "No." She looks at him the way she looked at his jeans on Friday, a full second. She can read him; that is the whole trouble with him. "No," she agrees. And then, not for the room: "…It's a planner." "Okay." "Which—" "The one where it's yours." |
| Look. | Read | `wes.temperFloor` +1, flag `notebook:'looked'`, `sawPage` | **[SEALED: plant #4, the glimpse.]** The handwriting is too small to read at a glance, so it is not a glance. A column of first names. Women's names. A year beside each. *Lauren '99. Megan '02. Priya '04. Beth '07.* More above; he does not turn the page. At the bottom, in ink that has not finished drying dark: ***Owen '09.*** He closes it. She comes back. He says nothing, and she notices nothing, and he carries a list he does not understand down the west stairs ◆ |
| Look. And when she comes back, tell her. "It fell open. I saw a page. Names and years. Owen's on it." | Read, and say so | `caroline.tension` +1 (cap), flag `notebook:'told'`, `sawPage`, `toldSawPage` | She goes completely still: the stillness from the telephone, in person, at four feet. "Which page." "I told you what I saw." "…On, or off." "It's a library." Her own rule. Her eyes close for one second. "Then on. You saw a list. You don't know what it's a list of. Say that back." "I saw a list. I don't know what it's a list of." "Good. That's all you have. Don't add to it." She puts the elastic on with both hands. They leave by the two staircases. She does not knock |
`log`: "The study group met for the second time."
**Needle-drops.** None. The HVAC; a knock on a wall.
**Audit hooks.** *Fallout:* page three; a list with a boy's name on it. **No touch.** "Kincaid" only; no "Wes," no "sorry." `otr.played` stays 4; no off-the-record content is quoted. Her statement is about a list and a month, **not** about wanting out, not about Reid's worth, not about a sister. Jealousy: at most one leak (the footnote), covered. **[SEALED]** the names are not Frankie, no year is 2005, nothing glosses the list, and Caroline's "It's a planner" is said once and left. Snowe is quoted in six words; the vote count is the record. The laureate's "flabbergasted" is the public quote. He never texts first.

---

#### `cut_naveen` — "Aggregate" (cutaway)
**Location:** Briscoe 4, Lincoln and Naveen's room · **Time:** Tue Oct 13 · 11:41 PM to Wed 12:02 AM · **POV:** naveen · **Target:** 400
**Purpose.** The player learns who runs the site everybody reads. A tip arrives. He is eight feet from the person it is about.
**Beats.**
1. The MacBook, lid at forty-five degrees. Lincoln asleep with the D90's strap around his wrist. On the screen, the admin page of **Jordan Ave Confidential**: a submission form he built in August, a queue, a counter. He does not spread rumors. He aggregates them. That has been true for seven weeks.
2. 11:41, a new one. No name. One sentence. ***Ask a Zeta pledge what "Library hours" means.*** He can see where it came from, because he built the thing: a campus lab, the business school. That narrows it to four thousand people.
3. He knows two Zeta pledges. One of them is across the hall deleting photographs of a Thursday; he watched him do it and closed the lid. The other one shaved for a police officer. He thinks about a mediator and a casserole, and about how you can live in a town eighteen years and still have to choose whether you are from it.
4. 11:58. He posts it. The counter goes to 40 before he has taken his hand off the trackpad. Across the hall a door opens, and a boy with very good hair walks to the bathroom and is in there a long time.
**Audit hooks.** *Fallout:* Juice in the bathroom. The sender is **not** identified, to Naveen or in narration (the player may infer; see `cut_zeta`). [SEALED] "Library hours" in print, said once, unglossed. Naveen does not tell Wes he runs the site in this episode.

---

#### `cut_zeta` — "Internal Review" (cutaway)
**Location:** Zeta Chi, the trophy room and the first-floor hall · **Time:** Wed Oct 14 · 4:10 PM · **POV:** juice · **Target:** 800
**Purpose.** Inside the other house, six days on. Juice's math has stopped working. Strickland decides who the problem is.
**Beats.**
1. Eight pledges and an empty chair. White shirts, no ties this week ("optics"). The phones came back out of the shoebox on Saturday; Owen's went to his mother in Reid's hand. Juice has sold every pill he owns to seven boys who cannot sleep, and is not sleeping himself, and has been named Pledge of the Week for his chemistry grade. He holds the certificate like a summons.
2. **Strickland**, fleece, flag pin, Bold. Sinatra off; this is not selling. "IUPD has closed its file. Accidental. Alcohol. Self-administered. The Dean of Students wants an internal review from the chapter. Gentlemen, you're looking at it." A few laughs, the kind that check each other first. Then he reads a sentence off the phone, the one with the quotation marks in it, and nobody laughs. "Somebody on this campus has a library card."
3. He does not shout. He goes around the room and says each name like a man reading a guest list. Tanner, who answers "No, sir" to a question that was not asked. Park. "…Mahler. You've been quiet." "Yes." "Keep it up." Cole has a pitcher. He has not poured from it.
4. **Same site.** Strickland has decided the blog with the mortgage and the page with the tip are one person, "the same semicolon." Reid, on the arm of a couch, hollowed, charming: "It's one sentence, Garrett. It hasn't got a semicolon." "Then the same person on a short day. A person present at a survey. A person present on a landing. A person who told a policewoman about a *palm.*" He lets the room do the arithmetic. "Kincaid."
5. **The detail.** Reid, defending without knowing he is defending: "He's all right. Care's in a study group with him. Accounting. She says he's hopeless." Strickland turns his head about an inch. "Your girlfriend is in a study group with the person present." "It's *accounting.*" "I'm sure it is." He writes nothing down. He has it.
6. **Jimmy Calloway**, in the window seat with a paperback (*The Remains of the Day*), not looking up: "Maybe nobody talked. Maybe somebody can just read a calendar." Strickland looks at him one beat longer than he looks at anybody. "Light touch, James." Jimmy turns a page.
7. Homecoming. Forty alumni Saturday; Mr. Halloran's father on this lawn; Sean. "Nothing happened here. It was a study table. Smile like you've got a trust fund." In the hall after, Cole, low, to Juice, not looking at him: "Did they find a sweatshirt?" "What sweatshirt?" Cole goes up the stairs. It is forty-one degrees and he is in a T-shirt.
**Audit hooks.** *Fallout:* the empty chair; eight boys who each did nothing in a different way. Reid is still likable and still does not ask. **The camera does not go to the second floor.** Strickland's one registered detail is the study group; he keeps it for E7. Jimmy is not confirmed as the tipster. Cole does not say "I said call" (E8). Nothing Strickland says is a crime invented for a real person; he is fictional.

---

#### `purcell_wed` — "The Box I Check"
**Location:** Briscoe 3, the RA office with the fish tank · **Time:** Wed Oct 14 · 5:30 PM · **POV:** wes · **Target:** 750
**Purpose.** IUPD closes it as self-inflicted, in person, to the one witness whose statement does not fit. He has an object in his room that would matter. What he does with it is the hidden hinge of the Cole road.
**Beats.**
1. Officer R. Purcell, same chair, same fish. She asked the RA to find him; she could have mailed a form. "I'm closing it. Accidental. Alcohol. Self-administered. Hospital's number was point three one." "Point three one." "You know what that is?" "My dad's a surgeon." "Then you know he didn't get there on what's in a freshman's mini-fridge." She lets that sit, and then: "I didn't say that. I wrote down what I can write down."
2. "Your three lines are in the file. They don't change the box I check. They're why I'm telling you to your face." The Dean of Students gets a copy and will call it *reviewed.* The chapter is writing its own report. She has a card; she puts it on the desk. *If anything,* she nearly says, and they both hear her not say it.
3. She is standing up. In his room, one floor above, on a shelf, there is a navy sweatshirt that has been through the wash. On Friday she looked at it on his knee and took it for his. **Choice `e6c6_sweatshirt`.**
4. The hall. Teo, back to the wall by the stairwell door, ID already in his hand, though nobody has asked for it since Friday. "She done?" "She's done. It's closed." "Closed how?" "He did it to himself." Teo looks at the fire door for a while. "My ma called. Somebody from the university left a message on the house phone, *your son's residence hall.* A recording. She don't call back numbers she don't know. She thought it was—never mind what she thought." It was the parent-notification line, the same robocall every Briscoe parent got. Wes: "Change the number on your form. Put mine. I'm already your emergency contact; make it the only one they've got." Teo thinks about what that costs and what it buys. "…Yeah. Okay. That's—yeah." (`teo.bond` +1, to 5. Not a choice: it is what he would do.) Then: "Kincaid. Whatever you just did in there. I don't want to know which."

**Choice `e6c6_sweatshirt` (major, hidden ◆).** Prompt: *She took it for yours. It has a town on it.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Keep it. It is the only thing in this that came to you. | Hold | `wes.temperFloor` +1, flag `sweatshirt:'kept'` | He picks up her card and says thank you. Upstairs it is on the shelf, folded in a square, right side out now. He turns it inside out again before he goes to bed. He could not tell you why ◆ |
| "The sweatshirt under his head. It wasn't mine. It's upstairs. It says Carmel Lacrosse." | Hand it over | `case.owen` +2, `wes.exposure` +1, `strickland.grudge` +1, `cole.thaw` −1, flag `sweatshirt:'iupd'` | She sits back down. She does not reopen anything; she says so. She takes it in a paper bag and writes a property receipt. "I can ask one person one question. That's what this buys." ◆ Thursday a patrol car is outside McNutt for eleven minutes, and by Friday a boy from Carmel knows exactly who sent it |
| *(only if `visitedOwen`)* Say nothing here. Take it to Julie Renner. "This was under his head. It isn't his." | Hers | `wes.asks` +1, `julie.trust` +1, `cole.thaw` +1, flag `sweatshirt:'julie'` | He drives it to the fourth floor that night. She holds it like a thing at work, by the shoulders. "Then somebody was kind to my son." She will wash it again, because that is who she is. "You find out who, you tell him Julie Renner has his sweatshirt and wants to say thank you to his face." ◆ There is a boy who sat by the elevators Saturday in a T-shirt |
`log`: "Wednesday. A file was closed."
**Needle-drops.** None. An aquarium pump.
**Audit hooks.** *Fallout:* the word "closed." Purcell is decent, constrained and specific; no real officer, no invented procedure beyond a property receipt. Nobody says "Mahler" or "Cole." **The dryer-sheet cardboard is in Wes's desk drawer** (E5 digest bug #1 is settled by fiat: he has the original; the file has a photocopy) and does not appear. Teo's reason is never stated; "official phones" is the outer limit. `teo.bond` reaches 5 here on every road.

---

### ACT THREE — RECORD COLD (Thu Oct 15 – Fri Oct 16)

#### `cold_lineup` — "Do It Thursday"
**Location:** the Lambda Nu lawn and kitchen · **Time:** Thu Oct 15 · 5:58 AM to 7:10 AM · **POV:** wes · **Target:** 900
**Purpose.** The pledge class, in frost, under new rules. Sully's debt comes due. The coat arrives.
**Beats.**
1. Thirty-one degrees and the grass is white. Ten pledges; Lincoln on the municipality in a Yankees cap and a moose scarf. **The Carhartt**: brown duck, blanket-lined, corduroy collar gone pale at the fold, Connor's before it was his. It comes out of the closet today for the first time since August. Brick: "Kincaid came dressed as a union." Sully, shorts, knee taped in a figure eight: "He looks like my uncle at a wake."
2. Colin's rule says nothing before six. Brick stands on the top step with the whistle in his teeth and waits. "Watch check!" "On, sir." "What's it say?" Wes looks. "Six, sir." "Then it's *legal.*" Whistle. Rhett, from the upstairs window, in the silk robe and a ski hat, applauds.
3. Brick is different and the same. No one is told to take anything off. He counts every pledge twice, out loud, at the start and the end, like a man who has been told to. And then he is Brick: push-ups on frozen ground, by the count, and Sully's knee goes on six this time, not nine. Brick sees it. Everyone sees it. **Choice `e6m9_thursday`.**
4. **The display.** Seven o'clock, the side yard, where a surveyor's pink-ribboned stakes are still in the ground. The frame from Sunday is now a twelve-foot chicken-wire Herman B Wells in candy-striped warm-ups, mid-dunk, over a much smaller figure in a stovepipe hat. Illinois: the Land of Lincoln. The pledges stuff tissue paper into the wire, square by square, with fingers that do not work. Lincoln, from the sidewalk, studies it. "You are dunking on me." "Different Lincoln." "This is what they said at the bid." It is the first time anyone has laughed at that, and it is him who made them.
5. The kitchen. Teo has a ledger for Hysteria: admission is one canned good, and forty brothers have discovered his walk-in. "One can each. You sign. Nobody takes the chickpeas, the chickpeas are *spoken for.*" Sully signs for creamed corn and, with his back to the room, takes something from an amber bottle with a Chicago pharmacy's label. Wes sees the label and the fold of a refill slip, and Sully's hand closing. "Knee," Sully says, not turning around. "It's for the knee." Nobody asked.

**Choice `e6m9_thursday` (minor).** Prompt: *He said "Do it Thursday." It is Thursday.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Slow down. Again. Make the count wait. | Cover | `sully.bond` +1, `brick.interest` +1, flag `e6thursday:'covered'` | "Second time's a habit, Kincaid. I collect habits." Sully, after: "We're square." "We were square." "Now we're square with *interest.*" |
| Catch Sully's eye first. Wait for him to say. | Ask | `wes.asks` +1, `sully.bond` +2, flag `e6thursday:'asked'` | Sully gives the smallest shake of the head. He does all of them, last, on one and a half legs, grinning like it is a bit. It costs him and it is his. (It is why the bottle comes out an hour later.) |
| "His knee's gone, sir. I'll take his." | Say it | `lambda.standing` +1, `sully.bond` −1, `brick.interest` +1, flag `e6thursday:'said'` | Brick: "Honest. I like honest." He gives Wes twenty. Sully, in the kitchen, not joking: "I didn't ask you to say it out *loud,* Carmel." |
`log`: "Thursday, six sharp. Thirty-one degrees."
**Needle-drops.** Kid Rock's "All Summer Long" from Brick's Ram, as a joke about the weather.
**Audit hooks.** *Fallout:* Brick counting heads; the stakes. Nothing here is injury; no alcohol. The watch is a joke about legality and stays on. The mascot is not used; the display is Lincoln the president. The pill bottle is one image; "Oxy" is not said. The Carhartt must be established here for Saturday.

---

#### `balloon` — "Nobody Was In It"
**Location:** Briscoe 4 lounge; the north stairs, fourth-floor landing; the Center Desk · **Time:** Thu Oct 15 · 2:25 PM to 9:40 PM · **POV:** wes · **Target:** 1,300
**Purpose.** The floor crew together and loud for the first time since Thursday night, watching a country lose its mind over a silver balloon. The comedy is real. So is what the story is about. Then Dani asks for the other paperwork.
**Beats.**
1. It did not get above forty-five today and the radiators have not been turned on. The whole floor is in the lounge in blankets because the caged TV is warm. On it, live from Colorado, a homemade helium balloon shaped like a Jiffy Pop pan, drifting, with a six-year-old boy supposedly inside.
2. Phone, 2:31 PM, CORRECTIONS DESK: ***are you watching this??*** No capitals. Thumbs. He is allowed to answer a direct question. *Yes. Lounge. Juice says it can't lift a kid.* / *Bernie is praying. Kasia is rooting for the balloon.* / *Kasia's telephone company says today it has found most of what it lost. She won't let anyone say "most."* Lincoln, over his shoulder: "Brother. The Ambassador texts you in complete sentences." "It's a study group." "I have written this down." He puts the phone away. That is the whole thread, and it happens before Dani gets back from class at three.
3. **The floor.** Juice, glasses on, out of his room for the first time in daylight this week, doing the math on a napkin: volume of the envelope, lift of helium at that altitude, mass of a six-year-old. "He's not in it. Nobody's in it. It physically can't." Sully: "Let the man have his balloon, Juice." Tanner, collar up, arguing it is the parents' fault and also possibly the government's. Naveen has four tabs open and is the only one who knows the father was on a reality show. Lincoln: "In China this child would be found by now. In America you must first watch." Isaiah, feet up, three days from candy stripes: "I'm praying for the child *and* the balloon. Covers it." Teo calls it at 2:50: "He's hiding. I got two little cousins. That's a hiding kid."
4. Dani arrives with ice and climbs in under Wes's blanket. She and Teo, in Region, under the noise, while the balloon comes down in a field: "Hypothetically." "No." "Hypothetically, you see a thing at work. It's not yours. Your job says it's nobody's business." "Hypothetically I ain't heard this." "T." A beat. "Who's it land on?" "Me." "Then it ain't somebody else's, Castellano." Wes hears "hypothetically" and files it under mock trial.
5. 3:40. The balloon comes down in a field, and it is empty. The room makes one sound. Juice does not make it. He looks at his napkin. Then two hours of a country searching a field for a boy who fell out.
6. **The other paperwork.** 5:30, before her six-to-ten, the fourth-floor landing (one up from the clean one; she will not sit on three). Dani has her knees up and his lanyard on. "I got written up. For you. Kristen put it in a log and my boss read it to me out loud like a bedtime story. I signed it." It is the first he has heard. "If I'm gonna have a file, Carmel, I want the other file too. Make me official. On the internet. Like a person." **Choice `e6c7_official`.**
7. About ten past six, back in the lounge: he is in his own garage attic, in a box, and had been the whole time. Bedlam; Sully is on a chair. Juice does not get up. He says it to the napkin, and only Wes and Naveen hear: "Nobody was in it the whole time. And everybody watched anyway." He folds the napkin in half and in half again and goes back to his room.
8. Wes's phone, in the stairwell, 6:20, not a question, so nothing to answer: *"Correction: A boy reported for two hours to be in a balloon was at no time in the balloon. Every network had the wrong address. The desk is thinking about that."* He knows what else the desk is thinking about. So is he: a boy who was said to be alone in his room and was not in his room.
9. Late, 9:30, at the desk, a hot dog in foil (the `hotdog` callback; it is their thing). The lobby TV has the family on a cable show. The boy, asked why he hid, says to his father, on live television: *you guys said we did this for the show.* Dani stops chewing. "Oh, kid. *Never* say the true thing on camera." She looks at the binder on its shelf for about one second. He sees her do it. He thinks she is thinking about Trevor.

**Choice `e6c7_official` (major).** Prompt: *"Make me official. Like a person."*
| Option | Tag | fx | Result |
|---|---|---|---|
| "Yes. Right now. Give me Naveen's laptop." | Yes | `dani.bond` +1 (cap), `wes.want` +1, flag `official:'yes'`, `fbOfficial`; `fb`: *"Wes Kincaid is in a relationship with Dani Castellano."* | She confirms it from the desk computer at 6:04 with both fists in the air. Nineteen likes by nine. Kyle Brandt: "CATCHER GOT A GIRL." Nora: "finally. she's the loud one." Hannah Reyes likes it without a comment. Whitney Blanton likes it inside a minute. At 11:57: *"Correction: This desk has learned from a third party that Mr. Kincaid is 'in a relationship.' The desk had that in September. The internet regrets the delay. The desk is closed."* (Half a degree too crisp. It's a joke. It's also not) |
| "Let's not make it a thing." | Deflect | `dani.trust` −2, flag `official:'no'` | "It's a *thing,* Carmel. I got it in writing from Residential Programs." She gets up. She is not crying; she is doing January math in her head with one more column in it. She works her shift. He brings the hot dog anyway and she eats it and says "thanks" like a court reporter |
| "It's yours. You decide." | Hers | `wes.asks` +1, flag `official:'hers'` | She looks at him a long time. "I'm asking *you.*" Then: "No. Okay. I decide. Yes." She does it herself at the desk. Nineteen likes. But on the landing she had said, lower: "I wanted you to want it. I didn't want to be asked what I want. I wanted to get *wanted.*" He hears it. It is the first time being asked was the wrong thing, and he does not know yet what to do with that |
`log`: "Thursday. A balloon came down empty."
**Needle-drops.** None. Cable news, all afternoon.
**Audit hooks.** *Fallout:* Juice's sentence; the binder; a write-up. **The thread with the desk is three texts, she opens it, and Dani is not in the room.** Dani does not learn the contact name. He hides nothing from Dani: Lincoln says "the Ambassador" aloud and it is unremarkable. The family on TV is seen only on TV; the child's line is the public one, paraphrased closely; no judgment of real people beyond what the floor says in the moment. The Sidekick "most" is the Oct 15 record. On `yes`/`hers` the relationship status changes; on `no` it does not.

---

#### `julie_friday` — "Host: O. Renner" · **TIER-1**
**Location:** Briscoe Center Desk; the north stairs; the third floor; the fire lane · **Time:** Fri Oct 16 · 1:30 PM · **POV:** wes · **Target:** 950
**Purpose.** Owen goes home, five hours before Hysteria. His mother carries his things past the landing. This is the shadow the whole evening stands in.
**Beats.**
1. A Buick LeSabre in the fire lane with a boy in the passenger seat under a blue moving blanket. Julie at the desk with the canvas tote and two flattened boxes. The elevator has been fixed since Wednesday; Trevor's new sign says ELEVATER FIXED. She will take the stairs. "I want to see them."
2. Dani is on the desk. It is before seven; guests do not sign. Julie asks for the book anyway. "I sign for things. It's a habit of the industry." Dani opens the binder to today and turns it around. *J. RENNER. Host: O. RENNER, 3N. In 1:34.* Julie writes it in a clear slanted hand, three pages past a page Dani knows by heart. Wes watches Dani's face do something and takes it for sympathy. Dani initials it. Her hand is steady because she makes it be.
3. The stairs. On the visit roads Julie asked the desk to call up for him by name. On `icu:'no'` she looks at him on the first landing and says, "You're the cardboard. I've been wondering what you looked like," and there is five days of the nice story in how she says it, and no reproach, which is worse.
4. **The landing.** She stops. A fire door, a window over the lot, a radiator. "Here?" "Here." She stands on the square. "It's cleaner than the rest." "Yes, ma'am." "They do that at work, too. You can always tell where." She stays a moment longer than he can stand, and he stands it.
5. The room with the whiteboard. The roommate is back from Seymour, recovered, mortified, and has made Owen's bed. The whiteboard still says QUARANTINE with a biohazard symbol Owen drew. Julie leaves it. Clothes, folded already, every one. From the closet: **a pledge paddle**, oak, hunter green, the letters and a crowned boar and, burned in under a name, *R. RENNER · XIV · 1981.* Wes carries it. He does not look at the numeral twice.
6. "I'm taking this home. Whether it comes back is his business. Whether *he* comes back is his business." The Dean's office told her on the telephone that their inquiry was a formality. "To *me* they said that. I know what a formality is, honey. It's for the comfort of the family." By road: on `julie:'all'` or `'asked'` she has her legal pad and a second list started, titled *What I Know*; on `'soft'`/`'no'` she has only the first. On `sweatshirt:'julie'` it is in the tote, washed twice, folded.
7. The car. Owen, gray and upright, a hospital band, the window down four inches. "Kincaid. Hysteria's tonight." "Yeah." "Tell your roommate—" He coughs for a while. "Tell him he was first. Tell him I said go get his name called." Julie tears the bottom off the visitor list and writes on it: *Julie Renner. (812) 555-0163. If anything.* She puts it in Wes's hand and closes his fingers on it, the right hand, the knuckle. "Now we both have one."
8. The Buick goes. He walks back in past the desk. Dani has the binder shut and both hands flat on it. "You okay?" he says. "I'm at work, Carmel," she says, which is not an answer, and they both let it be one.
**No choice.** `fx` on every road: flag `julieNumber`; `owen.trust` +1.
`log`: "Friday. Owen went home."
**Needle-drops.** None.
**Audit hooks.** *Fallout:* this is the fallout. The landing sentences match the cold open. Julie is not broken and is not a saint. Owen is a patient; he does not ask today. The numeral on the paddle is seen, not explained. **Dani says nothing about any page**; the player carries it. Nobody says "Library."

---

#### ★2 — `hysteria_line` / `hysteria_stands` — "One Canned Good" · **TIER-1** (the set piece)
**Location:** Briscoe 4, the room; the Assembly Hall south lobby; section F · **Time:** Fri Oct 16 · 4:05 PM to 8:10 PM · **POV:** wes · **Target:** 1,900
**Purpose.** The bible's Assembly Hall: dark, candy stripes, a coach at a microphone, an eleven-year-old on his brother's shoulders. All of it, at full joy. And a voicemail.

**Top (both branches), 4:05 PM.** Isaiah is ironing a pair of candy-striped warm-up pants on a towel on the desk, with a travel iron of Yvette's, as if they were vestments. His Samsung is face up beside the towel. A missed call, 3:40, an 812 number, a voicemail. He plays it on speaker without looking up, because he said he would tell Wes the day. A woman's voice from a cardiology office: the doctor has reviewed his study and would like to see him in the office. Please call to schedule. If he has any fainting, chest pain or shortness of breath before then, go to the emergency department. The office closes at 4:30. The iron hisses. "She didn't say bad." "She didn't say fine." "I'm going to call Monday. Tonight my daddy's in section F with a disposable camera." He turns the pants over. "Go ahead, Wes. You got a face on." **Choice `e6c8_voicemail`.**

**Choice `e6c8_voicemail` (major ★ FORK 2).** Prompt: *It is 4:08. The office closes at 4:30. Your father will be in this building in two hours.*
| Option | Tag | fx | Goes to |
|---|---|---|---|
| "It's yours. Monday." | His | `wes.asks` +0, `isaiah.bond` +1, `wes.temperFloor` +1, flag `voicemail:'yours'`, `hysteria:'line'` | `hysteria_line` (variant A). He runs. Wes counts every breath from row twelve |
| "Call now. I'll sit right here. Then it's still yours, but you'll know what it is." | Ask him to know | `wes.asks` +1, flag `voicemail:'call'`, `hysteria:'still'`, `isaiahRestricted` | `hysteria_line` (variant B). He calls at 4:14. A nurse reads from a chart: *no competitive exertion pending follow-up.* Tuesday the twentieth, 2:15. He hangs up. He sits a full minute. "Okay. I'll be in the line. I won't run it." He doesn't. Nobody but Wes knows why a walk-on is standing under the basket catching |
| "My dad's going to be forty feet from you tonight. Let me ask him what that message means. No name." | Jim | `isaiah.bond` −2, `fatherSon` +1, flag `voicemail:'jim'`, `hysteria:'stands'`, `jimKnowsHeart`, `isaiahRestricted` | `hysteria_stands`. In the lot at 5:40 Jim hears the hypothetical out and takes his glasses off. "The young man with that voicemail does not run tonight. Is that clear enough for a hypothetical?" Wes carries the sentence back. Isaiah looks at him for a long time. "Do not make this about you doing it for me." Then he tells a manager he has a stomach bug |

**`hysteria_line` — beats (variants A/B inline).**
1. **The line outside.** Forty degrees and a quarter mile of students holding cans. Teo, in charge of Lambda Nu's forty, checking them off. Lincoln has brought water chestnuts: "Chinese-American. Like me, in four years." Dani has cranberry sauce: "Nobody's ever been mad at cranberry." Sully is trying to trade creamed corn for anything. Bernie Travers, two groups ahead, in a Forest Park Rangers hoodie, vibrating: this is the first church she has been to all week that she is excited about. Ruth Ann beside her with a can of green beans held in both hands like an offering. Kasia in the Misfits hoodie. And one wax jacket, pearls, and a can of something imported, at public distance. He lifts two fingers off his own can. She inclines her head one degree. That is all, and it is plenty.
2. **The families.** The Kincaids at the south doors: Jim in the device-rep fleece vest with a can of soup in each pocket ("for the children"); **Teddy** carrying the sign like the Ark; **Nora** in an army jacket with a Pentax around her neck and her face arranged as if she were being held here. She looks at Wes for one second, top to bottom, checking. "You changed your clothes." "A week ago." "I'm just noting it." The Bookers arrive from the bus lot: **Reggie** in an IndyGo jacket open over a gray shirt that says INDIANA BASKETBALL in letters twenty-three years faded; **Yvette** with a foil pan she is not allowed to bring in and brings in; **Imani**, fourteen, mortified; **Joy**, ten, who sees Teddy's sign and says, "That's my *brother,*" and Teddy says, "I know. I spelled him." They are friends for life.
3. Two fathers. "You're the doctor." "You're the number eight. Twenty years in March." Reggie is stopped by that; nobody outside his church knows the month. Jim: "My son told me. Your son told him." They shake. Jim's eyes go to the shirt, and stay polite. Teddy, who knows every roster since 1976, looks at the shirt too. "What number were you?" Reggie laughs the big laugh. "They ran out before they got to me, son." Teddy opens his mouth. The lights go down. (Seed only. The reveal is E8's.)
4. **The dark.** Thirteen thousand people in a building built like two halves of a clam. Five banners. A spotlight; the pep band; "Indiana, Our Indiana"; and then the arena mix, and a whole student section doing every word of a song about a party in the U.S.A., including Sully, who denies it. Dani on Wes's left, screaming. Teddy climbs him without asking; he is eleven and nearly too heavy, and they both know this is one of the last times, and neither says it. The sign goes up over everybody's head.
5. **The coach** at a microphone at center court, in a headset, relentless and sunny, thanking the students for standing in the cold with cans. He says there are three things he can guarantee them this year, and counts them off on his fingers, and the building believes all three. (A line or two. Keep it to the count unless the writer has the tape.)
6. **The introductions.** The freshmen get the roar; the kid from Bloomington South gets the biggest, and Naveen, whose father teaches at North, sits on his hands. Then the walk-ons, last, quickly. "*A freshman, from Indianapolis, Warren Central High School—*" Reggie Booker is on his feet before the name. Isaiah comes out of the tunnel at a jog in the candy stripes, points once at section F, and takes his place at the end of the line. Yvette is crying into the foil. Reggie has the disposable camera up and is not pressing the button. His mouth is moving. Teddy is screaming two A's.
7. **Layup lines.** *Variant A (`yours`):* he runs them. He is good; he is light; he makes four and misses one and laughs at the miss. Wes counts breaths at forty feet. The color at the mouth, which is not a number. At the end of the second line Isaiah's hands go to his knees. One. Two. Three. He comes up. Jim Kincaid, beside Wes, quietly, as if about the weather: "He always put his hands down that early?" Wes says nothing. Jim lets him say nothing, and looks at his son's face instead of his hand, for once, and files that too. *Variant B (`call`):* he stands under the basket and rebounds for the scholarship players, every ball, both hands, and feeds them back on the count. From section F it looks like humility. Reggie: "That's how you start. You make yourself useful." Isaiah finds Wes in the stands and holds up the ball: *this is your job. It's harder than it looks.*
8. A dunk contest. A scrimmage he does not play in. A free throw in warm-ups: he says something quiet first, whatever he would want somebody to hear. It goes in. Nora, who has not screamed once, takes a photograph of it. Dani, pointing up into the green-shirted block behind the far basket, where a boy with very good hair is sitting two seats away from anyone, not standing for anything: "Juice looks like a hostage video. And I'd know." Tanner is beside an empty seat, hands in his lap. Reid is not there.
9. A break before the scrimmage's second half. Nora, flat: "I'm getting a Diet Coke. Nobody come." Wes gives it a ten count. → `concourse`.

**`hysteria_stands` — beats that differ.**
- Beats 1-5 as above, except that Isaiah meets them at the south doors in a collared shirt and says "stomach thing" to his father's face, and Reggie's face falls and then rebuilds itself in the time it takes to shake Jim's hand.
- Beat 6: the walk-ons are introduced. There is no Booker. Reggie Booker claps for every one of them, hard, with his jaw set. Teddy holds the sign up anyway, the whole time, with both arms shaking, and Joy helps him.
- Beat 7: Isaiah sits between his father and Wes and narrates the layup lines like a color man: who is light on the left hand, who is going to be good. He is sunny for ninety straight minutes. It is the best acting Wes has ever seen. Jim sits on Wes's other side and does not look down the row once. Reggie, at one point, to nobody: "Next year you'll be out there." "This year, Daddy. It's a stomach." "I know. I know it is."
- At the break Isaiah says, without turning his head: "Don't sit there feeling righteous. You were right. Those ain't the same."
- `fx`: `nora.trust` +0; Nora watches all of it and takes one photograph of two fathers.

`log`: "Hoosier Hysteria. Admission: one can."
**Needle-drops.** The pep band, "Indiana, Our Indiana"; the arena mix: the Black Eyed Peas' "I Gotta Feeling," Jay-Z's "Run This Town," Miley Cyrus's "Party in the U.S.A."
**Audit hooks.** *Fallout:* a voicemail; Juice two seats from anyone; Owen's message delivered to Isaiah before they leave the room ("he said you were first"). **Real people:** the coach is at a microphone, upbeat, a line or two, three guarantees counted and not invented; no real player, walk-on or staff member is named or given conduct; "a manager" is unnamed. Isaiah's concealment is his and implicates nobody. No diagnosis. Nora (16), Teddy (11), Imani (14), Joy (10) are family in a crowd. Caroline and Wes exchange a nod at public distance and nothing else in this scene. Reggie's legend is seeded, not broken.

---

#### `concourse` — "Yours" · **TIER-1** (Wes and Caroline, 3 of 5; plant #19)
**Location:** Assembly Hall, the south concourse, a pretzel stand and a row of canned-food bins · **Time:** Fri Oct 16 · 8:12 PM · **POV:** wes · **Target:** 1,400
**Purpose.** Nora meets Caroline. They like each other on sight, and it alarms him. In public the two of them are people from an accounting lecture, and his sixteen-year-old sister sees the cover and supplies it herself.
**Beats.**
1. He finds Nora at the condiment island with a Diet Coke, not alone. She is standing next to a girl in a wax jacket and pearls who is reading the sign on a food bin as though it were a masthead. They are not looking at each other. They are both looking at the arena doors, from which a muffled song is coming, and they are having this conversation:
   "They told me it was a game." "It's a pep rally with a budget. I'm told one screams." "At what?" "Unclear. I've been screaming at the concept." "Is it working?" "No. But I've been seen doing it, which was the assignment." Nora's mouth does the thing it does instead of smiling.
2. He stops six feet off. He knows what he is looking at. It is two people who have each found the only other person in the building. **Choice `e6c9_nora`.**
3. Whatever he did, it happens. Caroline looks at the camera. "What do you shoot?" "People who don't know I'm there." "That's the only honest kind." "That's what I think." "Film." "Tri-X." "You print them yourself." "At school. There's a darkroom nobody else uses." "Then nobody edits you." Nora looks at her for the first time, directly, for a full second. "…No. Nobody does."
4. One beat of pure pleasure, for the player: they discover the movie. Nora wants to see *Where the Wild Things Are*, which opened today, for the song in the trailer. Caroline: "The book is three hundred and thirty-eight words. I counted them when I was six. I've been waiting twelve years to see what they did with the other ninety minutes." Nora: "You *counted.*" "I count." "He does that." A thumb at Wes. "He counts steps." "I'm aware," says Caroline Whitlock, and then her cheek goes in, because that was a tenth of a degree too much, in a concourse.
5. **[SEALED: plant #19.]** She tears a corner off the one-page roster they hand out at the doors and writes on it in pencil, in the tiny hand. A number with an 847 area code. She holds it out to a girl she met four minutes ago. "That's a real one. It's on at night." And then, unprompted, lightly, to the paper more than to Nora: **"If you ever want to say something and have it be yours, call me. I'm good at that."**
6. Nora's face does nothing, in the specific way it does nothing when something has landed. Wes has seen it across a dinner table. "That's a weird thing to say to a stranger." "Yes. I'm told I do that." Nora takes the paper. She reads the handwriting. "It's so small." "It saves paper." She types the number into the enV2 with her thumbs, and keeps the paper too, folded, in the film pocket of the jacket.
7. He cannot ask either of them anything. He is standing in a hallway that smells of nacho cheese, being frightened by two people being kind to each other.
8. Dani and Teddy arrive at a run, Teddy on her back, both with nachos. "Carmel! Your brother knows the whole 1976—" She sees Caroline. "Hostage video! You came to a *basketball thing.*" "Under protest, and under Bernie." "This is Nora. She's the best one." "We've met." Teddy, mouth full: "Who's *that?*" And Nora, before either of them can open their mouths, flat as a weather report: **"Somebody from his accounting class."** She has known the girl in pearls for six minutes. She has already worked out that there is a story about her, and has decided to be the one who tells it. Caroline's eyes go to Nora and stay there one beat. *You, too,* is what it looks like. On `official:'yes'/'hers'`: Caroline, to Dani, flawless: "I understand the internet has caught up. Congratulations." "I got it in *writing,*" says Dani.
9. The PA. Bernie, from the portal, bellowing "WHITLOCK" like a JV coach. They part at public width. "Kincaid." "Whitlock." **She does not knock.** There is a steel food bin right there that would ring like a bell. She looks at it, and at his sister, and at his girlfriend, and nods instead. He understands that not knocking, in front of people, is something she can do on purpose now. He understands it is for him.

**Choice `e6c9_nora` (major).** Prompt: *Two dry people at a pretzel stand.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Get Nora out of there. "Nora. Dad's looking for you." | Steer | `nora.trust` +0, `caroline.tension` +1 (cap), flag `nora:'steered'` | "Dad knows where I am. He's a surgeon. He keeps track of where he puts things." Nora does not move. She looks from him to the pearls and back, and clocks all of it: that he came fast, that he lied badly, that this one matters. Caroline, to him, public voice: "Kincaid. You have a sister. You led me to believe you'd been assembled." The beats play anyway |
| Stay where you are. Six feet. Let it be theirs. | Let it | `nora.trust` +1, `caroline.trust` +1 (cap), flag `nora:'let'` | He leans on a bin and is a person waiting for a Diet Coke. Nora finds him with her eyes at beat 3 and does not signal for rescue. Afterward, in the portal: "you just stood there." "It was yours." "…yeah. okay." It is the good okay. She got it from him |
| Walk up and do it properly. "Nora, this is Caroline Whitlock. She's in my accounting lecture, and she's the best argument I've had in Indiana. Whitlock: my sister. She set my ringtone." | Introduce | `nora.trust` +2, `caroline.bond` +1 (cap), flag `nora:'introduced'` | "Which ringtone?" "'Mr. Brightside.'" "As a joke?" "As a tax," say both Kincaids. The honk gets as far as her teeth and is turned into a cough, in a concourse, in front of a food bin. Nora watches that happen with great interest. The public cover is in his own sentence: *my accounting lecture.* He put it first |
`log`: "My sister met Caroline Whitlock."
**Needle-drops.** "Party in the U.S.A.," through a wall, as a grievance.
**Audit hooks.** *Fallout:* Nora came to Bloomington knowing what he told the police; "nobody edits you" lands on that and nobody says so. **[SEALED]** the #19 line is verbatim, unprompted, unexplained; Caroline has no interior; nothing about a sister, hers or anyone's; no "Bird." **Public rule:** "Kincaid"/"Whitlock," public width, no knock, no touch, the cover is spoken by Nora. Dani is warm to Caroline and Caroline is flawless to Dani: one tenth of a degree of leak at "I'm aware," covered. Nora is 16: no romance framing anywhere near her; April 2008 is not referenced. The word count of the book is the commonly cited figure (flag §9).

---

#### `cut_nora` — "Frame Nineteen" (cutaway)
**Location:** Jim's Audi, the lot north of Assembly Hall; then a motel room on the bypass · **Time:** Fri Oct 16 · 9:50 PM · **POV:** nora · **Target:** 400
**Purpose.** The one detail Nora registers, and keeps.
**Beats.**
1. Back seat. Teddy asleep against the door with the sign across his knees. One earbud: Arcade Fire. Jim driving the half mile to a motel he booked in August, glasses pushed up in his hair.
2. She advances the film with her thumb, feeling the frames go by. She knows what is on every one; that is the point of film. Seventeen is a deacon not pressing a shutter. Eighteen is a free throw. **Nineteen** she took from the hip, at a condiment island, without lifting the camera: a girl in pearls looking at her brother, and her brother looking at Teddy. It is the only frame on the roll where somebody did not know she was there, and it is the one she would least like to explain.
3. She has known her brother's face for sixteen years. For the last eighteen months it has had a careful voice that comes with it. Tonight, for about six minutes, at a pretzel stand, it did not. She noticed. She is not going to say so. She has a great deal of practice at not saying.
4. The enV2. She opens a new contact and types the number off the corner of the roster. For the name she tries *Caroline,* and deletes it. She tries *accounting,* and almost laughs. She saves it under one letter, **Y**, and closes the phone.
5. Jim, eyes in the mirror: "Who was the young lady by the food bins?" "Somebody from his accounting class." "Mm." A block of silence. "He's not going to be an accountant, Dad." "No," says Jim Kincaid. "I'm not worried. I'm observing."
**Audit hooks.** *Fallout:* eighteen months of a careful voice. Nora is a minor: a girl in a car with a camera, no romantic framing. She tells no one. "Y" is not explained (*yours*). Jim's line is canon voice. Nothing about April 2008 beyond "eighteen months."

---

### ACT FOUR — HOMECOMING (Sat Oct 17 – Sun Oct 18)

#### `porch_fathers` — "A Little Conversation"
**Location:** the Lambda Nu lawn, porch and side yard · **Time:** Sat Oct 17 · 3:30 PM · **POV:** wes · **Target:** 1,250
**Purpose.** The tailgate. Four fathers, one of them dead, on one block of North Jordan. The house on show. A man prices the lot and waves. Another man sells.
**Beats.**
1. Forty-eight degrees and bright. The display is finished: twelve feet of tissue-paper Herman B Wells in candy stripes, hanging on the rim over a very small president. Brats on a grill made from half an oil drum. Teo running the kitchen window like a line cook. Mrs. Fairbanks of Linton with a casserole in a quilted carrier, looking at Brick the way a 4-H judge looks at a hog. Brick calls her ma'am eleven times.
2. **Jim** on the porch steps with a brat on a paper towel. He sees the bulldog. "That's my tie." "It's the dog's now, sir," says Colin. "It's a better knot than I tie." Colin, enchanted, explains the commons to him for four minutes. Jim: "So the finding is that people behave when someone's watching and it's them." "…The chair will be stealing that." **Teddy** is on Sully's shoulders learning rule one. **Nora** is on the sidewalk with Lincoln, on the municipality, the two of them scoring the street: "No laugh." "I laughed inside. It's a darkroom thing." "This is not admissible."
3. **Tack**, in the chair, cap, thermos, seeds. He and Jim have looked at each other's hands and knees and each knows what the other does for a living. "Your boy kept an airway Friday before last." "He told me." "He tell you he sat there twenty minutes holding a head and never moved it?" "…No." "Well." That is the most anyone has told Jim Kincaid about his son in a year and a half. Then Tack's eyes go past him to the sidewalk, to a sixteen-year-old with a film camera, and stay one second. He looks at Wes. "That her." "That's her." "Okay." He spits a shell into the cup. (`tackKnowsThing`, paid. He said he'd know it when it walked in.)
4. **The lot.** Three men come up the side yard from the alley, walking the line of pink-ribboned stakes like a fairway. A very big one in an overcoat, hands behind his back, pricing dirt. Reid half a step behind, in a blazer, smile on. Strickland with a folder. They stop where the survey says the porch stops being the porch. The big man looks up, sees forty people looking at him, and lifts an arm like a neighbor. "*Beautiful* porch, fellas!" Colin, not loud: "The chair does not recognize the gentleman." Drew, counting something. Tack: "That man's measuring us for a suit." Reid's wave comes a half second after his father's. Strickland does not wave. He looks at the porch until he finds one face, and nods to it, once, pleasantly, the way you nod at a name you have heard four times. Jim: "Who's the young man who knows you?" "He's the president across the street." "He looked at your hand." "…Everybody does, Dad."
5. **Graham Whitlock** crosses Jordan against the traffic with a plastic cup, alone, delighted to be anywhere. "Is this the house with the newspaper? No, it's the house *in* the newspaper; I had it backwards. Dr. Kincaid! Graham Whitlock. We met on a sidewalk." He turns the whole of it on Jim. "Your son and my daughter are in an accounting class together. Do you know my wife received an *erratum* about him? In writing. Caroline had told her mother he was weak on—something, accruals—and two weeks ago a correction arrives. Formally. 'Weak on nothing but confidence.' I've been married twenty-six years and I have never seen that woman receive a correction." Jim: "A correction." "She framed it. I'm lying. She filed it." Jim looks at his son with the surgeon's face, the one that has already seen the film. Wes studies a brat.
6. **The pitch.** A card: *Whitlock, Pruitt & Co., LaSalle Street.* "Meredith's chairing a thing; I'm down on my own, I'm unsupervised. I look after a few families. Small. Boring. That's the whole pitch, Jim: boring. In this market boring is the new brilliant. A little conversation about the portfolio, sometime. No pressure. I never apply pressure; I haven't the upper body." He is completely charming. He does a three-second Harry Caray for Teddy. Jim holds the card by its edges. He looks at Wes. He does that: he asks his children about the people they know. **Choice `e6c10_graham`.**
7. The cooler, the two of them. Jim hands him a Coke. "How's the grip?" He asks it at every dinner and it is never about the grip. Today, after it, he goes on. "Your mother said you gave them all of it." "Yes." "Good. That's—last time we—" He stops. He takes the glasses out of his hair, looks at them, puts them back. "How's the grip." "It's fine, Dad." "Good." It is four more words than he has ever said. (`fatherSon` +1.)

**Choice `e6c10_graham` (major, hidden ◆).** Prompt: *Your father is holding a card by the edges, and looking at you.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "His daughter's the smartest person in my class, Dad." | Vouch | flag `graham:'vouch'`, `kincaidInvests` | It is true and it is not what he was asked. Jim puts the card in his breast pocket, behind his own. "Then the apple fell near something." Graham beams. ◆ (S2-S3) |
| Say nothing. It's his money and his Saturday. | Neutral | flag `graham:'neutral'` | The card goes in the fleece vest with the device reps'. "I'll think about a conversation." "That's all a conversation is," says Graham ◆ |
| Quietly, when Graham turns to Teddy: "Dad. Don't." | Don't | `fatherSon` +1, flag `graham:'dont'` | "On what basis?" "I don't have one. Everybody on this street is selling something this week." Jim considers that the way he considers a film. "I operate on pictures, not feelings. But I've noted the feeling." The card goes in his wallet, behind the insurance card, where things go to be left alone ◆ |
`log`: "Homecoming. Four fathers on one street."
**Needle-drops.** Mellencamp's "Pink Houses" from the porch speaker (Jim hums it); Toby Keith from across the street.
**Audit hooks.** *Fallout:* "kept an airway"; the stakes; Strickland's nod; a man selling safety who has none. **Caroline is not on this lawn and never crosses the street.** Graham's story is her alibi working exactly as designed. Big Tom is unnamed in Wes's POV ("the big man"; Colin may say "Halloran"). **Sean is not in this scene.** Nora and Teddy stay on the Lambda Nu side of Jordan all day. Ellen's absence is not remarked on again. Jim never says what he saw in a set of films. Graham's insolvency is not hinted beyond "unsupervised."

---

#### `cut_tailgate` — "The Little Sister" (cutaway) · **TIER-1** (plant #10; sealed-aware)
**Location:** the Zeta Chi front lawn; then a women's room under the west stands · **Time:** Sat Oct 17 · 4:40 PM and 6:35 PM · **POV:** whitney, then bernie · **Target:** 900
**Purpose.** The bible's plant, laid as texture. Whitney reads it wrong. Bernie holds a door.
**Beats (Whitney, the lawn).**
1. A tent, a caterer, a banner: WELCOME HOME BOARS. Forty alumni in quarter-zips. Whitney Blanton in houndstooth is working it like a Derby box, because she can do this in her sleep and because nobody here knows the distributorship's name is on a lawsuit. She has been kind to Reid all week. He looks like a man holding a door shut with his back.
2. **Sean Halloran** arrives the way weather does. Twenty-six, big, going soft at the jaw, a visor, a red cooler he mixed himself and calls tradition ("Hairy Bears. Don't ask what's in it; I ran this house and I don't know"). Pearl Jam out of somebody's Tahoe. He calls his brother Little Man and gets him in a headlock in front of the board. He is loud, generous, and ordinary, and the lawn loves him.
3. He sees Caroline. Arms out. "**There** she is. *The little sister!*" He hugs her like family, lifts her an inch off the grass, sets her down, hands her a red cup. "Future sister. I'm rounding up."
4. Whitney watches Caroline Whitlock be perfect. It is the best she has ever seen her: the lamp-laugh, a question about his golf, the name of his boss's wife, a hand on Reid's sleeve at the right second. Whitney has learned, in a laundry room, the difference between tired and *up.* This is neither. This is a degree past finished. And Caroline does one thing Whitney has never once seen her do: she lets a man finish her sentences. Four of them.
5. Whitney files it, and files it wrong. *She wants the ring. She wants it so badly she'll stand there and be agreed with.* She notes one more thing because she notes everything: the red cup goes to Caroline's mouth nine times in an hour and the level in it does not change.
**Beats (Bernie, the stadium).**
6. Ten minutes to kickoff. Bernie Travers has lost her in the crush under the west stands and finds her by her shoes: brown loafers, toes down, under a stall door. The sound is not a sound a person makes from one drink.
7. Bernie puts her back against the stall door and her foot against the one beside it, and holds the line against a row of girls in face paint. "Occupied. Both. Go *up.*" She has six siblings. She knows how to hold a bathroom.
8. The door opens. Caroline's lipstick is gone and nothing else is. "Hairy Bear," she says. "Two at 4:40. One at 5:15." Bernie watched her carry one cup for two hours. She says, "Huh."
9. Ninety seconds at the sink: water, a mint, the lipstick, the pearls turned so the clasp is at the back. She is finished again. In the mirror: "Tell no one I was a cliché." "I'm not judging. I'm Catholic. I'm keeping score for later." Caroline almost laughs. Her hands, drying, are shaking a little, and it is cold in there, and Bernie decides that is what it is.
**Audit hooks.** *Fallout:* Reid holding a door shut with his back; the board on the lawn eight days after. **[SEALED]** Sean is loud and friendly and nothing else; the phrase is said once; "future sister" is the surface reading and is supplied by Sean himself. **No interior for Caroline. No explanation, no flashback, no look that means anything, nothing from Reid.** Whitney's wrong reading and Bernie's "Huh" are the only commentary. Caroline never enters the house; the camera is on the lawn. She is 18 and is given a cup by an alum: do not dwell on it. The time-to-the-minute is the tell the player already knows; do not underline it. Sean is never near Wes, Nora or the Lambda Nu side.

---

#### `jordan_joke` — "Not for Me"
**Location:** the east sidewalk of North Jordan, walking north to the stadium · **Time:** Sat Oct 17 · 6:05 PM · **POV:** wes · **Target:** 800
**Purpose.** The temper, in daylight, with an anchor that was earned on Wednesday. And who it is not for.
**Beats.**
1. The walk to the game. Wes, Teo, Isaiah (on `hysteria:'line'`: in last night's glow, a team backpack he keeps touching; on `'stands'`: in a plain coat, sunny as a man can be on purpose), Sully limping, Lincoln with the camera. Jim has taken Nora and Teddy ahead to find the seats.
2. They pass the Zeta lawn. The tent, the banner. Across the grass, **Cole Mahler** carrying a tub of ice in a T-shirt in the cold. He sees Wes and does not stop. *A Mahler in frame.* On `sweatshirt:'iupd'` he does stop, for one second, and it is not a look Wes has had from him before; it is past hatred into something tired. On `'kept'`: Wes has the thing folded on a shelf and the boy's arms are red. On `'julie'`: he thinks of a mother with a tote bag.
3. A Zeta sophomore at the curb with a red cup and a backward visor, the one from August, sunburned even in October. He knows Isaiah's face from the introductions, or from their absence. "Yo, *walk-on.* Walk on over here and grab me a beer." Laughter from four alumni. *Hysteria `'stands'`:* "Where were you last night, walk-on? Walk *off?*" Dez Fuller, on the lawn in a green tie, looks at his shoes.
4. **Tells, scripted before the choice.** Wes stops moving. That is one. "I am sorry," he says, pleasantly, "I did not catch that." No contractions. That is two. He has not decided anything. Across the lawn a man in a fleece with a flag pin has turned his head, and beside him a very big man in an overcoat has stopped talking. **Choice `e6c11_joke`.**
5. Out. They keep walking. Isaiah, eyes front, to whoever needs it: "That's four hundred dollars of visor on a two-dollar head. I got a *locker.*" Teo's hands come out of his own pockets about a block later.

**Choice `e6c11_joke` (major).** Prompt: *He has not decided anything. His hands are at his sides.*
| Option | Tag | fx | Result |
|---|---|---|---|
| One step onto the grass. | Step forward | `wes.temper` +3, `wes.exposure` +1, `strickland.grudge` +1, `isaiah.bond` −1, `teo.bond` +1, `nora.trust` −0, flag `joke:'stepped'` | His ears go red and his face does not. That is three. The visor stops laughing first. **Teo**, at his shoulder, flat: "Hands in your pockets. I'm not asking." And they go in his pockets, because of a robocall on Wednesday. Isaiah steps between, smiling, and says it to Wes and not to the visor: **"Not for me. Do not make this about you doing it for me."** Across the lawn Strickland says something to the big man without moving his lips, and the big man looks at Wes Kincaid for the first time, with interest, like a parcel |
| Don't move. Let Teo. | Teo | `wes.temper` +1, `teo.bond` +1, flag `joke:'teo'` | Teo says it first, low, to Wes: "Hands in your pockets. I'm not asking." Then, to the curb, friendly as a cop at a parade: "He's got a locker in Assembly Hall, chief. You got a visor." The alumni laugh at their own guy. It is over. Teo's ID hand is shaking a little; Wes sees it; neither says so |
| Look at Isaiah. It's his. | Isaiah | `wes.temper` −1, `isaiah.bond` +1, `wes.asks` +1, flag `joke:'isaiah'` | Isaiah turns on the sunlight. "Brother, I *love* that for you. You pay eight hundred a semester to stand in a yard. They gave me shoes." He points at the visor's cup. "Stay hydrated." Dez laughs out loud and then looks at Strickland. Walking on, quietly: "You looked at me first." "Yeah." "That's twice now." |
`log`: "North Jordan. A joke from a lawn."
**Needle-drops.** The Marching Hundred, far off, stepping off: drums first.
**Audit hooks.** *Fallout:* Cole's bare arms; Strickland watching; Isaiah's backpack or its absence. **Nobody is touched. The left hand does not open; the watch stays on.** The joke is class contempt and is not given a slur. Teo's line is canon and is earned (`teo.bond` 5). Isaiah's line is canon. Nora and Teddy are not present: a threat near them is a different scene and is not this one. Sean is not on the curb.

---

#### `jacket_walk` — "Fine" · **TIER-1** (Wes and Caroline, 4 of 5; the romance scene: 1 physical, 4 charge)
**Location:** Memorial Stadium; Seventeenth Street; North Jordan; Jordan Avenue south to Read; the Briscoe desk · **Time:** Sat Oct 17 · 9:55 PM to 11:55 PM · **POV:** wes · **Target:** 2,300
**Purpose.** The bible's tentpole, on this road. Rule six bends for the first time: cloth, not skin. A mile, in two legs, one in a crowd and one with a chaperone. Then a man folds a coat.
**Beats.**
1. **The one good Saturday (300 words, fast).** Forty-five at kickoff and dropping. The student section stays for once. A field goal; Illinois scores; then the junior quarterback finds a receiver from twenty-nine before the half and from forty-four after it and the place comes apart. Sully is hugging a stranger. Lincoln is shouting "STRONG AUDIENCE." Isaiah knows every lyric of the fight song already. Teddy and Nora left with Jim at the half, Teddy asleep on his feet. 27-14. For three hours nobody on Briscoe 4 thinks about a stairwell, and then the gun goes and the cold comes back in.
2. **Leg one. Seventeenth Street, forty thousand people going east.** The pledges are due at the house for cleanup: never dry. A hundred yards ahead, over the crowd, a voice like a tailgate that never ended, and a blazer beside it. The Zeta party is strung out behind them. At its back edge, slowing down to let Ruth Ann and a still-arguing Bernie and Tanner catch up, a wax jacket with its arms crossed and its hands in its armpits.
3. He ends up beside her the way you do in a crowd. It takes about what it takes to be a coincidence. Public width. Eyes front. "Kincaid." "Whitlock." "You won." "We won. You're enrolled." "I'm informed there was a forward pass." She is shaking. It is not shivering. It is in her jaw and her shoulders, a fine steady tremor, and the Barbour is a coat for rain in a country that does not get cold. He has seen her finished and a degree past finished. He has not seen this. **Choice `e6c12_jacket`.**
4. She puts it on. He does not help; he holds it out by the collar and she takes it by the collar and their hands are eight inches apart on corduroy. It comes to the middle of her thighs. The sleeves cover her hands. Brown duck over waxed cotton over pearls. She looks like a girl in a boy's coat, which no one has ever been allowed to see Caroline Whitlock look like. Forty seconds. The shaking slows. "It's fine," she says. "It's a coat." "I said it's fine, Kincaid. That's a review."
5. Nobody in forty thousand people looks twice. One person does: thirty feet back, a cardigan under a peacoat, walking alone. Jimmy Calloway sees a brown coat on the wrong shoulders and looks at his shoes. (He keeps it. He keeps everything.)
6. **North Jordan.** The Marching Hundred, far behind them now, packing up: a cadence, a rimshot, a case latch. At the Zeta walk the voice and the blazer turn in. The blazer looks back, hand up to his eyes against the porch lights. "Care! You coming?" She has turned, before he called, so that what faces the house is Ruth Ann. "I'm taking Ruth Ann home. Go be a brother." A thumbs-up. The voice: "*Night, little sister!*" Her smile goes out across the lawn like a flare. Inside the right sleeve of his coat, where nobody can see it, he watches the cuff close into a fist.
7. Across the street is his own walk, his own porch, a bucket and a mop with his name on it. Ruth Ann Yoder is looking at him. She is afraid of him and has told people so, politely. "Wes. Would you walk us? It's dark past Tenth Street and Bernie's gone ahead to win." It is a job. From the porch Tack takes it in: a nursing student, a coat, whose coat. "Go on, Catcher. Brick. He's on a detail." That is all Tack says. He looks at the coat a second longer and goes back to his thermos.
8. **Leg two. Jordan Avenue, south, three of them.** Ruth Ann walks six paces ahead. "I walk fast when I'm cold," she says, which is true, and is not why. At Tenth a car goes by slowly with its windows down in forty degrees and a man singing falsetto over one guitar, and then it is gone.
9. **What she says about a stranger.** "Your sister texted me. This morning." He stops walking for half a step. "One line. It's hers. I'm telling you that it exists because I don't hide things that have a time on them. I'm not telling you what it says." "Okay." "Which—" "The one where it's hers." A breath out, visible. "…You're getting insufferably good at that."
10. **The voice.** He has spent a mile behind it. **Choice `e6m10_walk`.**
11. **One each.** It is night, but the game is suspended and they are on a public sidewalk, so they are statements. Hers, to the back of Ruth Ann's head: "Statement. I haven't done anything with what you gave me. That isn't because I've stopped." "Received." His, by road, to the same place: `visitedOwen`: "Statement. His mother wrote down my phone number on the back of a list and I gave her mine in August without knowing it." / `icu:'no'`: "Statement. I didn't go to the hospital. I carried his father's paddle down three flights instead." "Received," she says, and her voice does a thing on the first syllable.
12. **The building voice.** The lights of Read. "In about three hundred yards I'm going to say *thank you for walking us, Kincaid* in a voice you won't care for. It's for the building." "I know what it's for." "I'd like it noted that I told you first." "Noted." "You note things now."
13. **The Read steps.** A Grand Cherokee at the curb with its engine running and a man at ten and two who does not get out. On the steps, a blazer, a can of ginger ale, and a smile that arrives half a second before the rest of him. "Sean said you went green on him. I brought you a ginger ale." He did. He is that person. Then he sees what she is wearing.
14. He comes down two steps. He lifts the coat off her shoulders from behind, the way a man takes a coat at a restaurant, and she lets her arms come out of it. He folds it in thirds, collar in, with care. He holds it out to Wes across the width of a step. **"Careful, Care. Your buddy Kincaid's going to start thinking he's useful."** The smile. The nose. Then, to Wes, warm: "Kidding. Thanks for walking them, man. That's twice I owe you." And: "You never did write me back." (`reidReply:'sent'`: "*Anybody would have.* I've been thinking about that all week.") His nails are bitten to the quick. His eyes do not have the smile in them, and it is the first time Wes has seen that from the front.
15. "Thank you for walking us, Kincaid," says Caroline Whitlock, in the voice. "Thank you, Wes," says Ruth Ann, who is the only one of them who uses his name, and who has seen that man's hands at ten past four in the morning, and looks at them now. In the Cherokee, Jimmy Calloway nods at Wes once, exactly.
16. **North, alone.** The coat is over his arm for four blocks. Then he puts it on. It is warm, and not from him. The collar smells like a department store.
17. **The desk, 11:52 (250 words).** A text from 10:31 that he is reading for the first time at 11:20: *desk is dead. bring me something fried & tell me who won.* He brings a slice from the place on Tenth; it has seen some things. "You're fifty minutes late on a text, Carmel." "I walked Ruth Ann and Caroline to Read. Caroline was freezing. I gave her my coat." Dani looks at the coat. "You get it back?" "Her boyfriend handed it to me. Folded." "*Folded.*" She laughs till she has to put the slice down. "Rich people." She pulls him across the counter by the corduroy collar and kisses him, and stops for half a second with her nose at the collar. "…You smell like a Macy's." "It's the coat." "I *know* it's the coat." She lets go. She eats the slice. She does not say anything else about it, then or on Monday. (`daniSmelledCoat`. She keeps it.)

**Choice `e6c12_jacket` (major).** Prompt: *She is shaking. You are wearing the only warm thing on Seventeenth Street.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Take it off. Hold it out by the collar. Say nothing. | Silent | `caroline.bond` +1 (cap), `caroline.ledger` +1, flag `jacket:'silent'` | She looks at it, and at the crowd, and at the hundred yards between here and a blazer. She does the arithmetic of who can see. Then she takes it. Neither of them says a word for forty seconds. It is the longest they have ever gone |
| "Take it, Whitlock." | Plain | `caroline.trust` +1 (cap), `caroline.ledger` +1, flag `jacket:'whitlock'` | "I don't require—" "It's not a question." "…That's my line." "I've read it more carefully than you have." She takes it. Her mouth is doing something she will not let it finish |
| "Napoleon lost four hundred thousand men because nobody packed for October. Take the coat." | History | `caroline.tension` +2 (cap), `caroline.ledger` +1, flag `jacket:'napoleon'` | The honk, in a crowd, caught in both hands and half of it gets out anyway. Two girls ahead turn around. "He left Moscow on the nineteenth," she says, into the collar. "You're two days early." "Citation needed." "Caulaincourt. I'll send it." She won't. She might |

**Choice `e6m10_walk` (minor).** Prompt: *A voice, a hundred yards ahead, for a mile.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Don't ask. | Don't ask | `caroline.trust` +2 (cap), flag `sean:'not'` | He does not ask. She answers anyway, to the sidewalk, a thing nobody put to her: "Two Hairy Bears at 4:40. One at 5:15. That's the whole of why I'm cold." He had not asked what time. "Okay." "Which one is—" "The one where I heard you." Not *the one where I believe you.* She walks eleven steps. "…Yes. That's the right one." |
| "Who's the loud one?" | Ask | `caroline.trust` −1, flag `sean:'asked'` | It is a question about Reid's house, and they both know what number that rule is. She lets it through, which is worse. "Reid's brother. Sean. He ran that house in his day. He's very popular." Each sentence is true and finished. "Two Hairy Bears at 4:40, one at 5:15, if you're writing it down." "I'm not." "No. That's my job." |
| "Statement. Nobody asked you what time." *(replaces his statement in beat 11)* | Noted | `caroline.tension` +1 (cap), flag `sean:'noted'` | She had just said it, the cups and the minutes, to nobody. Now she stops. One full second, on a sidewalk, in his coat. "…No," says Caroline Whitlock. "Nobody did." She starts walking again. "That's the second most dangerous thing you've found, Kincaid." He does not ask what the first was. He was there |
`log`: "Homecoming. Indiana 27, Illinois 14. A coat."
**Needle-drops.** "Indiana, Our Indiana," the whole student section; the Marching Hundred packing up, distant (bible); Bon Iver's "Skinny Love" from a passing car at Tenth and Jordan (bible); then footsteps.
**Audit hooks.** *Fallout:* the cuff closing; Reid's nails; "that's twice I owe you"; Ruth Ann looking at his hands. **Rule six bends and does not break: no skin touches skin at any point. He does not put the coat on her. Their hands are never closer than eight inches.** No "Wes" from her; no "sorry"; nothing about wanting out; no question from her about Dani. **Public rule:** leg one is public width in a crowd; leg two has a chaperone who asked for him; the goodbye is in the building voice; nobody at Lambda Nu says a word about her. Exactly one statement each. `otr.played` stays 4. **[SEALED]** "little sister" is heard once more as a shout; she is flawless; the fist is inside a sleeve; the minutes are the only tell; nobody explains. Reid's line is verbatim (bible) and is a joke with a smile: **stage 2 begins here and nowhere earlier.** Sean is a voice at a hundred yards and never closer. Wes tells Dani the plain truth inside the hour, unprompted. Real players are a position and a result, no names needed. Napoleon left Moscow on Oct 19, 1812.

---

#### `cut_tanner` — "True Love Waits" (cutaway) · **TIER-1** (heat 4; faith and the body)
**Location:** the Zeta Chi Den; an apartment on East Tenth; a church parking lot; Third Street · **Time:** Sat Oct 17 · 11:50 PM to Sun Oct 18 · 10:40 AM · **POV:** tanner · **Target:** 1,100
**Purpose.** A boy who signed two names into a book tries to get out of his conscience by way of his body. It works for about eleven minutes. Both adults: Tanner is 18; **Mallory Keene†**, a junior, is 20.
**Beats.**
1. The Den, the dry weekend declared over at the final gun. A song about going down, baby, down. Tanner Hollis has a Bud Light he is holding and not drinking and has been standing next to the framed paddles for an hour because they are the one wall with no door in it. On his right hand is a silver band he has worn since a ceremony when he was fourteen. For nine days he has been turning it.
2. **Mallory Keene†**: Fort Wayne, elementary ed, a house on Third Street that is not Kappa Rho or O-Chi, a laugh like she has decided to have a good time out of spite. Her ex is across the room with a sophomore. She picks Tanner the way you pick the one clean glass. "You look like you've never been late to anything in your life." "No, ma'am." "Oh my God. *Ma'am.* Get your coat."
3. Her apartment; a roommate's door with Taylor Swift behind it; a cat who disapproves. She kisses him against the refrigerator and he kisses back like a man answering a question correctly. She takes his hand to put it where she wants it and feels the ring. "Is that what I think it is?" "It's a ring." "Do you want to take it off?" "No." She considers him. "Okay. Leave it on. I've had worse chaperones."
4. **The scene, dramatized (heat 4, about 500 words, plain language).** Her bed, her lamp, her doing the steering and being funny about it. His shirt, her jeans, the practical business of a condom from her nightstand that he has never held and she puts on him herself, briskly, a kindness. He is hard and shaking and so careful with his weight that she says, "I'm not a casserole, Evansville." When he is inside her he goes completely still, eyes shut, a boy at an altar call, and she laughs, not at him, and moves for both of them. It is over fast. He says, "I'm sorry," and she says, "Don't be sorry. Be useful," and puts his hand between her legs and then his mouth, and shows him, with two words and a grip in his hair, and he is a quick, serious study. "Is this—" "Tanner. Stop asking questions." It is the first time anyone has told him that and meant something good by it. When she comes she swears, cheerfully, at the ceiling. For eleven minutes there has been nothing in his head but a body. It is the first time since a Thursday.
5. After. "Thank you," he says, and hears how it sounds, and so does she. "You're welcome. You're very polite. Is that first-time polite or regular polite?" "…Both." "I figured." She is kind about it, and asleep in four minutes, with the cat on her feet.
6. He lies there. Her ceiling has a water stain shaped like Kentucky. His right hand is on his chest. A week ago there was an I and a V on that palm in Sharpie, and he had gone down four flights in pajama pants and written *T. HOLLIS* on a line and watched two men carry a third up the stairs. He says, to the ceiling, quietly, "I signed a guy in." "Mm?" "Nothing. A thing at my dorm." She is asleep.
7. **Sunday.** 9:30 service, a big room, a band, a screen with the words on it. He knows all of them. The song is the one about how great. Around him four hundred people have their hands up. His mouth is open and nothing comes out of it; it is like the dream where you cannot run. He turns the ring. He gets as far as the second chorus and walks out past an usher who says, "God bless you, brother," and means it.
8. The Tahoe, Third Street, 10:35. Mass is letting out at St. Paul's and on the steps, in the green dress and the heels, is a girl from Ferdinand who once sat with him and asked nothing. He slows. The truck slows; she sees it slow; she sees who is driving. He does not stop. In the mirror she has her hand up, not waving. Just up.
**Audit hooks.** *Fallout:* the entire scene. **Both are adults and the text says so (18, 20).** She initiates and steers; desire is in the momentum; no permission ritual beyond the ring exchange, which is character. Plain anatomical words, no euphemism, no purple; funny and kind; Mallory is a person with her own reasons and is not punished or mocked. Primary intimacy is on the page, not summarized. He does not tell her. The church and its people are sincere and are not mocked; it is unnamed and fictional. No Library, no second floor. Bernie's hand is `bernieSawTanner`, step two.

---

#### `sunday_correction` — "In Fact" · (Wes and Caroline, 5 of 5)
**Location:** Briscoe 4; the Lambda Nu kitchen · **Time:** Sun Oct 18 · 9:20 AM to 1:15 PM · **POV:** wes · **Target:** 400
**Beats.**
1. 9:20 AM, CORRECTIONS DESK. He is on the top bunk with the coat hanging on the bedpost where he can see it. ***"Correction: Mr. Kincaid's jacket was described last night as 'fine.' It was, in fact, warm. We regret the error."*** He reads it four times. *We.* She has never said *we.*
2. 9:22, a second one, and this is the rule, in her voice, so that he has it in writing: *"The desk notes that outerwear is a matter of public record. It was seen. The desk will dress for the weather from now on, and asks Mr. Kincaid not to carry a spare. This is a request."* He understands it exactly. He is not hurt by it. He finds that he is something else, and that he does not have a word for it that he is allowed.
3. Isaiah, below, lacing: "You smiling at a phone, Wes." "It's a correction." "I bet it is."
4. Noon, the kitchen laptop, a red flag on Facebook: Whitney Blanton has added 61 photos to the album **Fall '09 :)**. He is not tagged. Photo 44 is Jordan Avenue last night: Bernie and Tanner in the foreground, mid-argument, tagged. Behind them, out of focus, a girl in a brown coat with the sleeves over her hands, and the left third of a tall person cut off by the frame. Nobody is tagged in the background. Under it: *Reid Halloran likes this.* He looks at something else. When he looks back, eleven minutes later by the watch, nobody likes it.
`fx`: flag `jacketCorrection`, `whitneyPhoto44`. `log`: "A correction, Sunday morning."
**Audit hooks.** *Fallout:* a like that was there. The first text is verbatim (bible §7). **The second text is the CANON public rule enforced by her, on herself.** He does not reply; neither is a question. He does not untag, comment or like.

---

#### `cut_list` — "Precedent" (cutaway)
**Location:** Kappa Rho, Dot Pemberton's back kitchen · **Time:** Sun Oct 18 · 2:10 PM · **POV:** whitney · **Target:** 500
**Purpose.** Why Caroline's column has to stay empty, shown from inside. Whitney's step four: she is handed the chance, and keeps it.
**Beats.**
1. Pound cake on a stand. The back kitchen is where the house bends the no-contact rule for the right freshmen: Whitney is here to "help with homecoming thank-yous." **Bitsy Hargrove**, pink BlackBerry, a legal pad, a laptop open to *Fall '09 :)*. **Audra Kessler**, Standards, with tea, deciding what the standard is.
2. The pad. Names down the left: every legacy coming through in January. Columns: *Mother. GPA. Seen.* Whitney reads upside down as well as anyone raised in Louisville. *Travers: Ferdinand, scholarship. Seen: T. Hollis (ZX pledge). Fine.* *Kowalczyk: septum. Collins. Dot's.* Her own line: *Seen* is blank; she has seen to that. And *Whitlock, C.: Meredith '84.* GPA: a number Whitney does not look at. *Seen:* nothing. A clean column. Nobody's column is that clean unless somebody is keeping it clean on purpose, every day.
3. Bitsy scrolls. Stops on 44. "Who's this? Behind Bernadette." A brown coat. Sleeves over the hands. A set of shoulders Whitney would know in the dark, and a pair of loafers.
4. She could say it. One sentence and the column has something in it for the first time, in ink, in October. Her mother would call that taking it back. Whitney thinks about a laundry room at three in the morning and a girl in glasses who answered a real question with a real answer. She thinks about what a thing is worth once you've told it. A thing you've told is a thing you've spent.
5. "That's a Carhartt," says Whitney Blanton. "I'd guess a townie. She's with Ruth Ann Yoder." "The roommate." "Nursing." Bitsy scrolls on. "I don't do favors," she says to the laptop, to no one. "I do *precedent.*" Audra, looking at Whitney over the cup a moment longer than at the screen: "It's never about boys, you know. It's about *which* boys."
6. Dot, at the sink, back to the room, drying one plate for a long time: "Whitney, honey. Take a second slice. It's offered."
**Audit hooks.** *Fallout:* none of them mentions a pledge in a hospital; that is the fallout. Whitney **does nothing** and says nothing to Wes all episode (`whitney.interest` 5). She lies to Bitsy by curation, cheerfully. The weight board is not shown. [SEALED] Dot's back stays turned; she is not given knowledge. No sister, no composite, no 1984 minutes (E7).

---

### ACT FIVE — WE (Mon Oct 19)

#### `dani_monday` — "What Are We Gonna Do" · **TIER-1** (the Wes/Dani scene, heat 3, dramatized; then the tag)
**Location:** Briscoe 5, Dani's room · **Time:** Mon Oct 19 · 9:35 PM to 10:58 PM · **POV:** wes · **Target:** 2,100
**Purpose.** Week eight. They are easy with each other in a way neither has been with anyone. She has had a page in a folder for seven days, and tonight, for the first time, she is the careful one. Then she stops being careful. Then she reaches for her backpack. (Bible: restraint; guilt; evidence in the bed.)
**Beats.**
1. **The clock.** Jess has a chem lab till eleven. "We got eighty-five minutes and I'm not using a stopwatch, I've matured." The string lights. The lanyard goes on the bedpost, a third time; it lives there. Her backpack is on Jess's desk chair, zipped. Her iPod on the dock: something loud and filthy by a band from Nashville comes on and she skips it. "No. Too on the nose." The next one is her father's Springsteen, the slow one about a fire, and she lets it play, and dares him with a look to say a word.
2. Grievances first, because that is foreplay in the Region. Trevor has learned to spell *elevator* and is insufferable. Mock trial gave her the defense. Her mother wants to know what a person wears to visit a husband over a bait shop. He tells her about a twelve-foot university president and a dog in his father's tie. She laughs with her head back. She has her feet in his lap, and her hand has been flat on his chest for five minutes as if she were keeping him from blowing off the bed.
3. **She is careful.** He notices it the way you notice a clock that has stopped. She undoes his shirt one button at a time, top to bottom, watching her own fingers. She kisses him like someone reading a document before signing. She has never once in eight weeks been slow on purpose. "Hey," he says. "You're filing paperwork." It is her line; she gave it to him in August, in this bed, and he hands it back as gently as he knows how. Her eyes come up. For one second there is something in them he cannot read, and then it is gone, or she puts it away. "Shut up, Carmel," says Dani Castellano, and pulls her shirt off over her head, and there she is.
4. **The scene (heat 3; about 900 words on the page, door to door; plain words).** It is the comfort that is new. He knows how she likes his mouth on her breasts, and that she will talk through all of it, and that she goes quiet in the last half minute, which is how he knows. She knows he will try to hold his weight off her and that she can stop that with one heel in the small of his back. She gets on top because she likes to see his face, rides him slowly and then not slowly, with her hands braced on his chest and one gold hoop swinging (the other has been somewhere in this bed since the eighth). The bed is twenty-eight inches from the cinderblock and announces everything. Kristen's room is on the other side of the wall. Dani starts to laugh, helplessly, at the noise; and then she takes his right hand off her hip, the bad one, and puts it over her own mouth. He goes still. It is the hand. It is the first time anyone has put it anywhere on purpose. "*Don't* stop," she says into his palm, muffled, annoyed, and bites the heel of it, and he doesn't, and he finds he is not watching himself at all. When she comes he feels it in his palm, her whole face, and then her forehead is on his collarbone and she is laughing again, wet-eyed. "Kristen's gonna write me up in *iambs.*" He turns them over. She wraps both legs around him and says his name, the real one, once, the second time ever; and when he comes it is with his face in her neck and her hand on the back of his head, saying, "Yeah. Okay. Yeah."
5. **After.** They are laughing. That is the bible's word and it is the right one. About the bed. About Kristen. About the fact that he has a watch on and nothing else, "like a guy in a heist." She traces the sunk knuckle. She is on her stomach with her chin on her fists, and she is happier than he has ever seen her, and he is watching it happen. 10:40. Eighteen minutes of Jess.
6. She goes quiet. Not the good quiet. She is looking at Jess's desk chair.
7. "I gotta show you something. And I need you to not be a gentleman about it." She gets up, naked, unembarrassed, and unzips the backpack, and takes out the mock-trial folder, and from between a case packet and a rules summary she takes out one sheet of copier paper. She gets back in the bed and pulls the Bears fleece over both of them. She lays the page on his chest, face up, so that he has to lift his head to read it.
8. **The page.** A photocopy, slightly crooked, of a ruled sheet. Label tape across the top: GUEST LOG — CENTER DESK. A page number in a corner: **41.** Thursday the eighth into Friday the ninth. A hand that prints as if it were being charged by the letter. *Guest: R. Halloran. Guest: C. Mahler. Host: T. HOLLIS, 4N. In 2:51. Out 3:04.* Under it, a ruled red line, hers.
9. **Tell 1.** He stops moving. All of it. She can feel it; she is lying on him. *Thirteen minutes. Two guests and a host and nobody else on the page, because a resident doesn't sign. A man who wrote a mother's name on a card. A boy who walked to McNutt in the cold without a sweatshirt. A door on his own floor, four inches open: I didn't see anything, man.* The paper moves with his breathing.
10. Dani, low, fast, the weather voice with a crack in it: **"That's three hours after they said he came home alone, Carmel. I've had it a week."** A beat. "I found it last Monday. Before my boss read me that write-up. Same morning. I made a copy 'cause paper walks." A beat. "And one of 'em's your door. I can read. I had a whole week to not ask you about it, and I didn't, and I'm still not asking. I'm *showing* you. That's different." (On `print:'lie'`: "And you lied to me about a sweatshirt. So I had that too.")
11. He does not say anything. He cannot find the first word.
12. She puts her hand flat on the page, on his chest, as if to keep both from blowing away. **"So. What are we gonna do?"**
13. *She had said* we. *He heard it. He would hear it for a long time.* Hold on her face. No choice. Cut.

`fx` (all roads): flag `page41Shown`, `daniHasCopy`; `dani.bond`, `dani.trust` (cap). `log`: "Monday night, the fifth floor. A page."
**Needle-drops.** Kings of Leon's "Sex on Fire," skipped at four seconds; Springsteen's "I'm on Fire"; then the radiator.
**Audit hooks.** *Fallout:* the page is in the bed. **Intimacy:** dramatized door to door, not summarized; heat 3 (warm, funny, specific, shorter than E5); both 18 on the page; plain words; no permission ritual; **the watch stays on**; "Wes" from her once; his hand over her mouth is hers to place and is the scene's one new thing (his fear of his hands, loosening); nothing rough. No duration phrasing reaching back before 18 for either of them. **No Caroline in this room:** not the coat, not the collar, not a name. Dani is not strategic: she tells him on the first night she can do it without Jess, a write-up or a hallway. Page 41's facts match `cut_carry` to the minute. He does not say "Mahler," "Cole," or what the door is. **There is no choice after "we."**

---

#### `tag_tie` — "Half-Windsor" (the cliff) · **TIER-1**
**Location:** Read Center, third floor, Caroline and Ruth Ann's room · **Time:** Mon Oct 19 · card: *Earlier that evening. 6:40 PM.* · **POV:** ensemble · **Target:** 300
**Beats.**
1. Monday is formal chapter across the street from Lambda Nu: coat and tie, the first since. Reid Halloran is standing in the middle of a dorm room in a white shirt with a hunter-green tie hanging open around his neck, chin up, like a boy being dressed for a wedding. "Fix me, Care. My hands are being stupid."
2. She does it facing him. Wide end over, around, up through, down. A half-Windsor. Her fingers at his collar, sure and quick, an inch from his throat. She does not look at his face. She looks at the knot. He looks over her head at nothing. "Garrett wants me to say a few words. About the review." "What will you say?" "That we take care of our own." He touches his nose.
3. Ruth Ann, on her bed with a nursing text, is looking at his hands, hanging at his sides. They are steadier than they were. The nails are gone.
4. Caroline snugs the knot to the button and lays the collar down over it with two fingers. On the desk behind her the black notebook is closed, squared to the edge, with the elastic on. "There," she says. "You're finished."
5. Black. End card: *"Ten days. A clean square on a landing. A list of who sent what. A heart on a screen, a balloon with nobody in it, a name called in the dark. A coat, folded in thirds. One page. She said 'we.'"*
**Audit hooks.** The card makes the time unambiguous. **[SEALED-aware]** no interior for her; the tie is the bible's image with a reason attached. Reid is 20, tired and still easy to like. Ruth Ann says nothing. The name on Dani's photocopy is at the collar under Caroline's fingers, and the edit says so by cutting there; the prose does not.

---

## 5. CARRY-FORWARD (what E6 hands to E7 and beyond)

| Flag / stat | Set by | Pays |
|---|---|---|
| **`page41Shown`, `daniHasCopy`** (all roads); "What are we gonna do?" | `dani_monday` | **E7 ★ `page.road`.** The original is still in the binder; the copy is in her mock-trial folder. She said *we* |
| `daniWrittenUp` (carried), the written warning (one more takes her off the desk) | `cut_audit` | E7: DEAN costs her job outright; DANI ("It's yours") is the only road where she picks the day. E8 FAFSA irony |
| `print` ∈ {door, home, lie}; `daniKnowsPrint` | `e6m2_print` ◆ | E7 porch ("You've never looked at anything like that") and E8 dock: on `lie` her arithmetic has a first entry dated Oct 10 |
| `icu` ∈ {alone, isaiah, no}; `visitedOwen`; `owenPromise`; `owen.trust` (3-8) | `e6c2_icu` ★ | **Ask-Owen** (`page.road:'OWEN'`) needs `visitedOwen`; `owen.trust` ≥ 4 opens it. On `no` the road needs Cole (E8) |
| `julie` ∈ {all, soft, asked}; `julie.trust` (0-4); `julieNumber` (all roads) | `e6c3_julie`, `julie_friday` | E7: on `all`/`asked` Julie has asked the Dean for the IUPD file by Oct 21 and Strickland knows who armed her (`strickland.grudge`). E10: who Owen and Julie call at Thanksgiving. On `soft` she finds out in E8 and tells him so |
| `ellen` ∈ {all, handled, fine}; `nora.trust` (7-11) | `e6m3_ellen` | E8 "is this you."; E10's real question to Nora (`wes.asks` ≥ 2, long since met) |
| `reidReply`; `reidDoor` ∈ {anybody, side, mom}; `reid.radar` (0-3) | `e6m1_reid`, `e6m4_reid` ◆ | E7: on `side` Reid's stage-2 jokes have an edge from the cold open; on `mom` Wes has to hold "I liked him" against a photocopy |
| **`reidStage2`** (all roads) | `jacket_walk` | Bible §3: stage 2 from E6. Jokes about usefulness, in front of people, with a smile |
| `commons`; the three rulings (nothing before six; no pledge alone; a brother's number) | `chapter_commons` | E8 barn: Brick is breaking a rule the chair made in October, and Tack has Wes's number and Wes has his |
| `drewSuspected` (carried), Brick's "ask Lindquist's daddy" | `chapter_commons` | E7 Drew accused; Wes is "the person present" when it turns |
| `echoRoom`; `voicemail` ∈ {yours, call, jim}; `hysteria` ∈ {line, still, stands}; `isaiahRestricted`; `jimKnowsHeart`; **appointment Tue Oct 20, 2:15 PM** (all roads by Mon Oct 19) | `echo_tue`, `e6c8_voicemail` ★ | E7: the follow-up; whether he practices on a restriction. E8 Teddy's call lands on a man who was, or was not, introduced. E9 4 a.m. scare. On `jim`, Jim calls Wes in E7 and asks nothing, at length |
| `stmt2` ∈ {dani, sweatshirt, isaiah}; `idsAsk` ∈ {none, said, asked}; "There is a list. I need it empty until January." | `wells_two` | **Season rule on the page.** E7 porch fight happens on a porch she should not be on, and she knows what it costs her column. On `idsAsk:'asked'` that is her first exhibit |
| **`notebook` ∈ {closed, looked, told}; `sawPage`; `toldSawPage`** | `e6c5_notebook` ◆ | E7 fight ("why is it *your* story"): on `looked` he knows it is not a planner and cannot say how; on `told` she knows he knows; on `closed` "It's a planner" was believed out of courtesy. S4 [SEALED] |
| `jacTip`, `iupdClosed` (all roads); `stricklandKnowsStudyGroup` (all roads) | `cut_naveen`, `purcell_wed`, `cut_zeta` | E7 cold open: Strickland's line is said to a name he has heard five times, about a girl who is in a study group. E7 tag: Naveen's second tip has a sender |
| **`sweatshirt` ∈ {kept, iupd, julie}**; `cole.thaw` (−3 to −1) | `e6c6_sweatshirt` ◆ | **E8 ★ Cole.** `kept`: Wes hands it back himself and that is how the scene opens. `iupd`: Cole was asked one question by a patrol officer on Oct 15 and comes to Wes angry (still ≥ −3, so he comes). `julie`: Cole has already been thanked by a woman from Batesville and cannot stand it |
| `teo.bond` 5 (all roads); Wes's number on Teo's university form | `purcell_wed` | The anchor is live from here (bible §5.3). E9 Den |
| `e6thursday`; Sully's bottle (seen) | `cold_lineup` | E8 barn: Sully in withdrawal, and Wes has seen the label |
| `official` ∈ {yes, no, hers}; `fbOfficial` | `e6c7_official` | E8: "Dani Castellano is no longer listed as in a relationship" (needs `fbOfficial`). On `hers`: the first half of "You're the only person who ever asked me what I wanted to do. That's how I know you're not mine" |
| `nora` ∈ {steered, let, introduced}; **`noraHasNumber`, `noraFrame19`** (all roads); she texted that number once on Oct 17 | `concourse`, `cut_nora` | E9 "Nora to Caroline"; E10 the darkroom print (handed over or left in an envelope, by `nora.trust`); S5 [SEALED] |
| `graham` ∈ {vouch, neutral, dont}; `kincaidInvests` | `e6c10_graham` ◆ | S2-S3 (bible). E8: on `dont`, Graham's "Kiddo, I'll take care of it" reaches Wes with a different weight |
| `tackSawNora` (all roads) | `porch_fathers` | E8: Tack takes the watch for a boy whose sister he has seen |
| `joke` ∈ {stepped, teo, isaiah}; `wes.exposure` (5-7); `strickland.grudge` (3-7) | `e6c11_joke` | E7 cold open: on `stepped` Big Tom has asked "who's the Kincaid kid" and Strickland has an answer. At `wes.exposure` 7 the risk-form threat arrives an episode early |
| **`jacket` ∈ {silent, whitlock, napoleon}; `caroline.ledger` 1; `jacketCorrection`** | `jacket_walk`, `sunday_correction` | The correction can be quoted back (it has a clock). **"The desk will dress for the weather": she does not wear anything of his again until Era 2.** S2 Era-1.5 state: the Carhartt in her closet |
| `sean` ∈ {not, asked, noted} | `e6m10_walk` | E7 fight: on `noted` he has told her he can hear the minutes. S3 [SEALED] |
| `daniSmelledCoat`, `whitneyPhoto44`, `ruthAnnWalk`, `jimmySawCoat` (all roads) | `jacket_walk`, `cut_list` | **One detail each, kept.** Dani: E7 sidewalk, E8 dock. Whitney: E7 porch photograph (this time she tags it). Ruth Ann: E8 LaGrange. Jimmy: S2 |
| `whitney.interest` 5; Bitsy's list exists; Audra has looked at Whitney | `cut_list` | E7 P21; January. **Nothing with Wes in S1** |
| `tannerFirst`; `bernieSawTanner` step two | `cut_tanner` | E7 `tannerWavering`; "You lie" |
| Kasia: "most" recovered; voice notes unresolved | `cut_kasia`, `balloon` | E7: contacts and photographs return; the four voice notes do not (10.D #74, adopted in 10.E) |
| Ray: Warsaw, second shift, December | `laundry_print` | E8 FAFSA (2009 income unchanged) |
| The Fifth Paper has not run Owen. The IDS ran three inches. Gretchen knows Caroline is "seeing their social chair" | `cut_ids` | E7: what she publishes, where, and whether she tells him first. Her conflict is on record with one editor |
| Plants #10, #19; #4 glimpse | `cut_tailgate`, `concourse`, `wells_two` | Log in leads §10.7 with scene ids when drafted |

**Stat envelope after E6 on this save.** `caroline.bond` 10, `tension` 10, `trust` 6-10 (falls: `idsAsk` −1/−2, `julie:'soft'` or `icu:'no'` −1, `sean:'asked'` −1); `caroline.ledger` 1; `dani.bond` 10, `dani.trust` 7-10; `wes.asks` 2-8; `wes.exposure` 5-8; `wes.temperFloor` 1-4; `wes.temper` returns to floor; `isaiah.bond` 5-10; `teo.bond` 5-6; `tack.bond` 6-7; `nora.trust` 7-11; `fatherSon` 4-7; `owen.trust` 4-8; `julie.trust` 0-4; `case.owen` 3-8; `strickland.grudge` 3-7; `reid.radar` 0-3; `cole.thaw` −3 to −1; `whitney.interest` 5. `otr.played` 4.

---

## 6. WORD TARGETS

| Scene | Target | | Scene | Target |
|---|---|---|---|---|
| cold_open | 1,000 | | cold_lineup | 900 |
| laundry_print | 1,100 | | balloon | 1,300 |
| cut_kasia | 650 | | julie_friday | 950 |
| icu_alone / icu_isaiah (one) | 1,400 | | hysteria_line / hysteria_stands (one) | 1,900 |
| *(or porch_sunday)* | *650* | | concourse | 1,400 |
| sunday_call | 800 | | cut_nora | 400 |
| cut_ids | 600 | | porch_fathers | 1,250 |
| call_desk | 600 | | cut_tailgate | 900 |
| cut_audit | 800 | | jordan_joke | 800 |
| floor_monday | 1,200 | | jacket_walk | 2,300 |
| chapter_commons | 800 | | cut_tanner | 1,100 |
| echo_tue | 850 | | sunday_correction | 400 |
| wells_two | 1,800 | | cut_list | 500 |
| cut_naveen | 400 | | dani_monday | 2,100 |
| cut_zeta | 800 | | tag_tie | 300 |
| purcell_wed | 750 | | **Any single path (visit roads)** | **≈ 30,050** |
| | | | Path on `icu:'no'` | ≈ 29,300 |
| | | | Off-path written (icu ×1 variant, porch_sunday, hysteria ×1) | ≈ 3,950, about 45% shared text |
| | | | **Total to draft** | **≈ 34,000** |

Thirty scenes on a path. Wes POV: 20 scenes, about 23,600 words (79%). Cutaways: 10, about 6,450 (21%): Kasia, Caroline, Dani, Naveen, Juice, Nora, Whitney/Bernie, Tanner, Whitney, and the tag. Wes and Caroline, shared page time: about 6,450 words in five scenes and a thread, **none of it in front of anyone who is not keeping a detail.** Wes/Dani intimacy, dramatized: about 900 inside a 2,100-word scene. Tanner/Mallory, dramatized: about 500 inside 1,100. If a scene runs long, take it from `chapter_commons`, `porch_fathers` or `balloon` beat 3, never from `icu_*`, `julie_friday`, `wells_two`, `jacket_walk` or `dani_monday`.

---

## 7. ERA AND PHONE NOTES (Oct 10 - 19, 2009)

- **Skins.** As E5. New: Nora's LG enV2 (a side-flip QWERTY; renders on `razr`; she types lowercase with thumbs and keeps the scrap of paper anyway); Julie Renner's and Reggie Booker's flips; Isaiah's Samsung Instinct plays a voicemail on speaker (prose, not an overlay). Reid is on the `blackberry` skin per the E5 header map; the pilot's iPhone stays an open item for the header only.
- **CORRECTIONS DESK thread, in order.** *No goodnight Fri Oct 9 or Sat Oct 10* (he notices both) · Sun 11:58 PM ("It was reading") · **Mon 12:20 AM: an incoming call, the first ever** (`app:'call'`, from CORRECTIONS DESK) · Mon 11:57 PM, routine goodnight, writer's choice (Stockholm) · Tue 11:57 PM (the senator from Nevada), or Wed 2:10 AM on `notebook:'told'` · Wed, none (the JAC tip is twelve hours old; she is working) · **Thu 2:31 PM "are you watching this??"** and two more; he answers the first, which is a direct question · Thu 6:20 PM (the balloon; not a question) · Thu 11:57 PM (on `official` yes/hers: "in a relationship") · Fri, none before midnight; 12:10 AM: *"Correction: The desk met a photographer this evening. The desk is closed."* · Sat, none · **Sun 9:20 AM and 9:22 AM** (the jacket; the request) · Sun and Mon nights: closed, routine. **He initiates nothing, by text or voice, in this episode.**
- **Other threads.** Nora (Sat AM; and she is silent after Hysteria, which is its own message). Hannah (Sat AM, two exchanges). (847) 555-0142: his one optional reply. Dani: Sat 10:31 PM, read at 11:20. The Briscoe 4 SMS thread: Julie's wall post forwarded; the IDS brief; the JAC line on Wednesday with nobody replying for nine minutes.
- **Facebook, fall 2009.** Wall posts on a hospitalized friend's wall by a parent using the son's account or her own ("— Julie (his mom)"). A relationship status is a request and a confirmation and then a feed story with a heart; likes are by name. A photo album post says "added 61 photos"; tags are by hand; untagged people in a background are just there; **a like can be withdrawn and leaves nothing.** No reactions, no hashtags, no stories, no group chats, no "seen."
- **Jordan Ave Confidential.** A homemade gossip site with a submission form, a queue and a hit counter, in the JuicyCampus mold (that site closed in February 2009; nobody needs to say so). One-line tips, posted by an admin. It is named on the page for the first time in `cut_naveen`; from Wednesday the floor calls it "JAC."
- **Paper this week.** A legal pad of who sent what. A hospital clipboard with a box checked yes. A newspaper folded brief-down. A black notebook with an elastic. A corner of a one-page roster with a phone number in pencil. A business card held by the edges. A photocopy of a ruled page with a red line under one entry. The original is still in the binder.
- **TV.** Thursday: one story on every channel for four hours, then a cable interview show in the evening with a guest host. Lounge sets are in cages; the lobby has one over the mailboxes.
- **Cold.** Radiators in Briscoe are not on until the week after. Breath shows on the stairs every morning. Thursday does not reach forty-five. Saturday is forty-five at seven and falling.
- **No** medical-amnesty statute to cite, AEDs on dorm floors, phone flashlights, read receipts on SMS, typing dots, emoji, Instagram, Venmo, Uber, or a university text-alert that anyone trusts.
- **Clothes and objects to track.** *The Carhartt:* closet until Thu 5:58 AM; on him Thu-Sat; on her from Seventeenth Street to the Read steps; folded in thirds in Reid's hands; over Wes's arm for four blocks; on the bedpost Sunday; **not in Dani's room Monday.** *Caroline:* wax jacket all week (the camel coat does not appear; it was Friday's); pearls in every scene; the black notebook from Friday on, with the elastic; **newspapers are back** (five at Wells); loafers. *Cole's sweatshirt:* pillowcase, then right side out, washed cold Sat; shelf; then by `sweatshirt` (shelf, inside out again / a paper bag / Julie's tote). *Cole:* a T-shirt in every frame. *The dryer-sheet cardboard:* Wes's desk drawer. *The watch:* on, always; a punch line at 6:00:00 Thursday. *Reid:* quarter-zip Mon; blazer Sat; white shirt and green tie Mon Oct 19. *Isaiah:* the unearned practice shirt until Monday; the collared shirt Tuesday; candy stripes Friday (line roads). *Teddy's sign:* ISAIAH, the A's in a second color. *Nora's Pentax:* one roll, twenty-four frames, nineteen is the one. *Julie's tote* and the blue moving blanket. *The paddle:* R. RENNER · XIV · 1981. *The binder:* on its shelf; page 41 is in it through the end of the episode.

---

## 8. NEEDLE-DROPS (all released by the date used)

| Scene | Cue | Release | Note |
|---|---|---|---|
| cold_open | Kirk Franklin, "Looking for You" (one earbud) | 2005 | Isaiah's; then wind |
| laundry_print | Rihanna, "Disturbia" (hummed) | 2008 | Dani, over a dryer |
| cut_kasia | PJ Harvey, "The Desperate Kingdom of Love" | 2004 | Laptop, low |
| floor_monday | Kid Cudi, "Day 'n' Nite" | 2008 (U.S. 2009) | Through Juice's wall, on a loop |
| chapter_commons | Bruce Springsteen, "Youngstown" | 1995 | Colin's, before the mallet |
| echo_tue | Kings of Leon, "Use Somebody" | 2008 | The tech's radio |
| cold_lineup | Kid Rock, "All Summer Long" | 2008 | Brick's truck, thirty-one degrees |
| hysteria_* | Pep band, "Indiana, Our Indiana"; Black Eyed Peas, "I Gotta Feeling"; Jay-Z, "Run This Town"; Miley Cyrus, "Party in the U.S.A." | trad.; Jun 2009; Jul 2009; Aug 2009 | The arena mix (bible). The last one bleeds into `concourse` |
| cut_nora | Arcade Fire, "Wake Up" | 2004 | One earbud; it is also the trailer she wants the movie for |
| porch_fathers | John Mellencamp, "Pink Houses"; Toby Keith from across the street | 1983 | Jim hums the first |
| cut_tailgate | Pearl Jam, "The Fixer" | Aug 2009 | From a Tahoe on the Zeta lawn. [SEALED-aware: it is only a single off a new record] |
| jacket_walk | Student section, "Indiana, Our Indiana"; **the Marching Hundred, distant, packing up**; **Bon Iver, "Skinny Love,"** from a passing car | trad.; 2008 | Both per bible |
| cut_tanner | **Jay Sean ft. Lil Wayne, "Down"** in the Den (bible: "at the after-party"); Taylor Swift, "You Belong with Me" through a roommate's door; Chris Tomlin, "How Great Is Our God" | 2009; 2008-09; 2004 | He cannot sing the third |
| cut_list | Taylor Swift, "Fifteen" | single Aug 2009 | Bitsy's laptop, quietly |
| dani_monday | Kings of Leon, "Sex on Fire" (four seconds, skipped); **Bruce Springsteen, "I'm on Fire"** | 2008; 1985 | Her father's. **Last music in the episode** |
| tag_tie | Nothing | | |

---

## 9. REAL-WORLD CALENDAR

| Date | Fact | Use | Confidence |
|---|---|---|---|
| Sat Oct 10 | IU at Virginia, 3:30 PM, L 7-47 | `cut_kasia` (a TV down a hall); the sports desk in `cut_ids` | Factcheck H |
| Sat Oct 10 | T-Mobile/Microsoft notice: Sidekick data "almost certainly has been lost" | `cut_kasia` | Verified (E5 pass) |
| Sun Oct 11 | National Equality March, Washington | One line of Rhett's in `chapter_commons` ("two hundred thousand" is his number, not the narration's) | High (recall); cut if it fails |
| **Mon Oct 12** | **Elinor Ostrom of Indiana University awarded the Nobel in economics** (shared; first woman to win it; field studies of how communities manage shared resources). IU held a news conference with her and the university president that day; she called herself "flabbergasted" | `call_desk` (six hours before), `chapter_commons`, `wells_two` | **Verified this pass** (IU news release; Nobel site). Announcement hour "about half past six" Eastern is recall: write "this morning" where exactness is not needed |
| Tue Oct 13 | Senate Finance Committee approves its health bill 14-9; Sen. Snowe the lone Republican: "When history calls, history calls" | `wells_two` | **Verified this pass.** "This afternoon" (clock time unverified) |
| Wed Oct 14 | Dow closes above 10,000 for the first time in a year | Not used on the page; available to Drew or Tanner | Research doc; unverified this pass |
| **Thu Oct 15** | Record-low daily high of 45°F at Bloomington | `cold_lineup`, `balloon` | Factcheck M |
| **Thu Oct 15** | "Balloon Boy," Fort Collins, Colorado: balloon aloft from about 1 PM Eastern for roughly ninety minutes to two hours; landed empty; the boy found hiding at home late afternoon Mountain time; that evening on a cable interview program the child says "you guys said that we did this for the show" | `balloon` | Verified in outline this pass (police-report launch time; flight length varies by source; the quote). **Eastern clock times for the landing and the finding are approximate: the scene uses "ten past six" for the finding and may loosen it** |
| **Fri Oct 16** | **Hoosier Hysteria**, Assembly Hall, 6:30 PM; **admission one canned food item** for the Hoosier Hills Food Bank; announced crowd 13,321; the coach told the crowd "there are three things we can guarantee you this year"; a dunk contest was held | `hysteria_*`, `concourse` | **Verified this pass** (IU Athletics releases; IDS listing for 6:30). The three guarantees are **not** sourced: do not invent them. Name no player, walk-on or contest winner |
| Fri Oct 16 | *Where the Wild Things Are* opens (the trailer used Arcade Fire's "Wake Up") | `concourse`, `cut_nora` | High (recall). The book's "338 words" is the commonly cited count: flag |
| **Sat Oct 17** | **Homecoming: Illinois at Indiana, 7 PM, W 27-14.** IU's quarterback 23 of 38, 333 yards, three touchdowns (29, 44, 13 yards); a field goal first; 45°F at kickoff (one source); attendance 42,358 | `porch_fathers`, `jordan_joke`, `jacket_walk` | Verified this pass (IU and Illinois game notes; box-score aggregator for temperature). Homecoming designation and BTN per factcheck. A homecoming parade and its hour are **unverified and not used** |
| Oct 19, 1812 | Napoleon leaves Moscow | `jacket_walk` (History option) | High |
| Mon Oct 19 | Nothing national needed | | |

**Unverified, used as texture (fallbacks written):** a stadium gate open at dawn (fallback: the steps of the north parking structure); sunrise about 7:50; the ICU waiting room's visiting practice and floor; "Bloomington Hospital" as the period name (carried flag); an outpatient echo scheduled in four days for a self-referred student (license); how a walk-on list is announced (a manager reads it; no real procedure claimed); Kristen's incident log and a written warning (Residential Programs procedure invented, plausibly); IUPD "one question" follow-up; the parent-notification robocall; fraternity lawn displays stuffed with tissue paper as IU homecoming practice in 2009; the Hairy Bear as something an alumnus would mix in a cooler (the drink belongs to a real Third Street bar; here it is only a name on a cooler); formal chapter on Monday nights; a motel on the bypass booked in August; St. Paul's late Sunday Mass letting out about 10:35; radiators not yet on.

**Hosts.** insidethehall.com could not be reached from this session (not in the allowed network domains); the Hysteria details above come from search-result summaries of IU Athletics and IDS pages. A deeper pass needs that host, iuhoosiers.com and idsnews.com allowed.

Sources checked this pass: [IU Athletics, Hoosier Hysteria tips off](https://iuhoosiers.com/news/2009/10/17/Hoosier_Hysteria_Presented_By_Smithville_Tips_Off_IU_Basketball_Seasons) · [IU Athletics, Hoosier Hysteria is Friday](https://iuhoosiers.com/news/2009/10/15/Hoosier_Hysteria_Is_Friday) · [IU Athletics, women's basketball at Hysteria (canned food)](https://iuhoosiers.com/news/2009/10/5/Join_Indiana_Women_s_Basketball_at_Hoosier_Hysteria_Oct_16) · [IDS, homecoming schedule of events](https://www.idsnews.com/article/2009/10/around-campus-homecoming-schedule-of-events) · [IU news release, Ostrom](https://newsinfo.iu.edu/web/page/normal/12194.html) · [NobelPrize.org, Ostrom facts](https://www.nobelprize.org/prizes/economic-sciences/2009/ostrom/facts/) · [IU Athletics, postgame notes vs. Illinois](https://iuhoosiers.com/news/2009/10/17/Indiana_Postgame_Notes_vs_Illinois) · [Illinois Athletics, game story](https://fightingillini.com/news/2009/10/17/Return_of_Juice_Not_Enough) · [IDS, IU defeats Illinois 27-14](https://www.idsnews.com/article/2009/10/iu-defeats-illinois-27-14) · [NPR, Senate panel passes health bill](https://www.npr.org/2009/10/13/113743803/senate-panel-passes-democratic-health-bill) · [Wikipedia, Balloon boy hoax](https://en.wikipedia.org/wiki/Balloon_boy_hoax) · [NPR, balloon chase ends with boy hiding at home](https://www.npr.org/2009/10/15/113837640/balloon-chase-ends-with-boy-hiding-at-home)

---

## 10. PLANTS [SEALED]

Budget (leads §10.7): at most two new per episode. **E6 lays exactly two**, per bible §8.3.

| # | Plant | Scene | On first viewing | Rule |
|---|---|---|---|---|
| 19 | **She is drawn to Nora on sight** and gives her a real number: "If you ever want to say something and have it be yours, call me. I'm good at that." | `concourse` (Wes's POV) | Sweet; a reporter being a reporter | Verbatim, unprompted, said to the paper more than the girl. No interior. No sister. Nora calls it weird, and the scene agrees and moves on. `cut_nora` saves the number under "Y" and explains nothing |
| 10 | **Sean Halloran at a tailgate.** "The little sister!" She is flawless. She throws up under the west stands and blames the Hairy Bear | `cut_tailgate` (Whitney, then Bernie) | Too much to drink; a girl who wants the ring | Said once on the lawn, once as a shout on the walk. Sean supplies the surface reading himself ("future sister"). Whitney reads ambition. Bernie says "Huh." Nothing else. He is never given a second scene, a private moment or a look |

**Recurrences, not new plants.**
- **#4 (the Moleskine), glimpse** (`wells_two`, `notebook:'looked'/'told'` only): a column of women's first names with years, and "Owen '09" in fresh ink. No name is Frankie; no year is 2005; the page is not turned; "It's a planner" is said once. On `closed` the glimpse is not laid this episode (it remains available "E5-6" per the ledger; the room may re-offer it in E7).
- **#16 (the Library), in print:** "Library hours," once, in a one-line anonymous tip. Read aloud once by Strickland. Not said by Wes, Caroline, Owen or Julie in this episode. The camera does not go upstairs at Zeta.
- **#2 (she won't go upstairs at Zeta):** honored by staging. She is on the lawn, and on the walk she is the one who does not turn in.
- **#6 (never "sorry"):** behavior only (`cut_kasia`, `call_desk`, the building voice).
- **The time-to-the-minute tell** ("4:40," "5:15," "9:31"): the player learned it in E5. It is used three times here and underlined by nobody except, on one road, Wes.
- **Her stillness** at a page seen (`notebook:'told'`) is the same stillness as the telephone on Oct 9, and is not explained.
- **"The Fixer"** on the Zeta lawn is a 2009 radio single.

**Not here:** no composite, no "Bird," no 2005, no Frankie, no Mrs. Carrow, no Duke lacrosse (E7), no 1984 minutes (E7), no reason given for why Owen's story is hers, no reason given for the list.

---

## 11. AUDIT CHECKLIST FOR THIS EPISODE

**The standing rule**
- [ ] No `if`/`cond` in any scene tests an E1-E5 flag. Every callback is written as fact: Owen's cardboard, the Name on the landing, the count on the bottom stair, the first call, "On.," the palm in the statement, Tanner's four inches of door, "Stay.," the Mahler door, Colin's glance at Drew, "It's a tax," the hot dog, Teo's sixty-one dollars, Lincoln outside the house, Tack's "I'll know it when it walks in."
- [ ] The only conditionals are on flags set inside E6: `icu`, `julie`, `print`, `reidReply`, `reidDoor`, `echoRoom`, `idsAsk`, `stmt2`, `notebook`, `sweatshirt`, `e6thursday`, `official`, `voicemail`/`hysteria`, `nora`, `graham`, `joke`, `jacket`, `sean`.
- [ ] `previously` is fifteen unconditional lines from the player's knowledge only: no cutaway undertext (no 2:51, no 4:12, no "Take him home").

**The friendship is private (CANON)**
- [ ] Caroline is never on Lambda Nu property, in any scene, in any POV. No brother refers to her as Wes's anything. Tack's look at the coat is a look.
- [ ] Every public meeting is at public width, "Kincaid"/"Whitlock," with a cover that would survive Bitsy's legal pad: a class, a crowd, a roommate who asked for an escort.
- [ ] No knock in front of anyone. The knock returns once, in a study room.
- [ ] She states the reason once, in her own voice, as a statement ("a list… empty until January"), and enforces it on herself once, by text ("the desk will dress for the weather").
- [ ] Watchers, one detail each, each kept: Nora (frame nineteen), Dani (the collar), Whitney (photo 44), Ruth Ann (the walk), Jimmy (the coat in a crowd), Strickland (the study group). **Reid** is not a watcher; he is the boyfriend, and his joke is the tentpole. Nobody else notices anything. Nobody says anything to Wes or to Caroline.
- [ ] **Wes does nothing wrong.** No menu option flirts, lies to Dani about Caroline, hides a meeting or a message, or initiates contact. He tells Dani about the walk and the coat within the hour. The Dani statement at Wells is available and is the honest one.

**Wes and Caroline**
- [ ] Five scenes and a thread: a phone call she places, a study room, a concourse, a walk, two texts on a Sunday; three texts on a Thursday.
- [ ] Bible §4 row E6 exactly: Nora; the jacket; his jacket on her shoulders, stadium to Read; "It was, in fact, warm." **No skin touches.** No kiss, no near-kiss, no "Wes," no "sorry," no word that she does not want Reid, no question from either about Reid, home or the hand (one option brushes rule four and costs trust).
- [ ] The game is not played. `otr.played` stays 4. Statements: one each per sitting, received, not answered, not looked at; exactly two sittings (Wells, Jordan Avenue).
- [ ] Her jealousy of Dani: at most two leaks (the footnote; "I'm aware"), each covered inside a sentence; she is flawless to Dani's face.
- [ ] Every scene with both of them has a real laugh. Honks: one uncovered (Wells, the senator), one strangled (the coat, History option), one turned into a cough (the concourse, Introduce option).
- [ ] Trust has five live ways to fall (the IDS question, the IDS accusation, the kind version to Julie, not going, asking about the voice ahead) and each is reachable.
- [ ] He never asks what she is doing with his statement unless the player chooses to break the promise.

**Aftermath in every scene**
- [ ] Each scene's audit hook names its fallout, and the draft has it on the page. No scene is exempt, including the funny ones (the balloon, the display, the can ledger).
- [ ] Changed people, visibly: Isaiah shoots eighty and checks "yes"; Juice does not stand for anything; Tanner cannot sing; Teo will not be on the floor at night; Brick counts heads twice; Colin makes rules; Dani has a page; Reid has no fingernails; Caroline has a notebook with the elastic on.
- [ ] Nobody jokes about Owen. Nobody is absolved. Nobody is a cartoon. Reid is likable until 11:20 PM on the seventeenth, and still mostly likable after.

**The case**
- [ ] IUPD closes it as accidental and self-administered; the Dean's inquiry is "a formality" in Julie's mouth; the chapter writes its own review. No reopening on any road.
- [ ] The JAC tip is one sentence, anonymous, from a business-school lab; Jimmy is never confirmed.
- [ ] Page 41: exact, in Trevor's hand, found Mon Oct 12, copied once, **the original still in the binder at the end of the episode**. Wes sees it Mon Oct 19. Dani tells nobody in between.
- [ ] The sweatshirt is never named as Cole's in narration or dialogue. "Mahler" appears only on the photocopy and in Dani's "your door."
- [ ] Cole does not speak to Wes. Strickland does not speak to Wes (his line is E7's cold open).
- [ ] Owen remembers nothing after "nine" and is told nothing in this episode beyond a promise.

**Intimacy and minors**
- [ ] `dani_monday`: dramatized, heat 3, both 18, plain words, watch on, no summary as primary intimacy, no permission ritual, no duration phrasing reaching before 18.
- [ ] `cut_tanner`: dramatized, heat 4, Tanner 18 and Mallory 20 stated, she leads, kind and funny, nobody punished.
- [ ] The jacket walk is the romance scene of record: 1 physical, 4 charge.
- [ ] Nora (16), Teddy (11), Imani (14), Joy (10): family in public. No romantic or sexual framing near any of them. April 2008 is never named, dated or described. Sean Halloran is never on the same side of the street as Nora.

**Real people and places**
- [ ] The coach: a microphone, a headset, sunny, three guarantees counted and not specified. No real player, walk-on, manager, trainer, physician, officer, editor or clerk is a character or is given conduct.
- [ ] The laureate: public facts and one public word. The senator: six public words. The family in Colorado: what was on television.
- [ ] Businesses named neutrally: the casket company (as an employer, once per scene at most), a sandwich chain, a department store as a smell. The Hairy Bear is a name on a cooler.
- [ ] All Greek organizations, the IDS editor, Mrs. Okafor, Officer Purcell, Mallory Keene and her house, and Tanner's church are fictional.

**Plants [SEALED]**
- [ ] Exactly two new (#19, #10). #4 only as a road-dependent glimpse. Nothing explained in the episode. No sealed term in any `log`, `previously`, `castIntro` bio, hint or end card. Sean's bio is "Reid's older brother. Indiana '05. Loud."

**Mechanics**
- [ ] Ten majors, two ★, ten minors; the tag has none. Each ★ moves at least two people who are not Wes.
- [ ] `caroline.*` and `dani.*` never exceed 10. `teo.bond` is 5 before `jordan_joke`. `wes.temper` begins at 1 and is back at floor by `jacket_walk`.
- [ ] The landing's three sentences match E5's cold open and tag verbatim, plus one.
- [ ] Clothing continuity per §7, especially the Carhartt (established Thursday; absent Monday) and the camel coat (absent all episode).
