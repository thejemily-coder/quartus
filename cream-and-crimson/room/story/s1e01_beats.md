# S1E01 — "OFF THE RECORD" — PILOT BEAT SHEET

**SEALED. Writers' room only.** Built on `season1_bible.md` §7 (E1), `leads.md` §§1-4 and §10.7, `cast_bible.md`, `ENGINE_SPEC.md`. Passages marked **[SEALED]** touch leads §10 and must never surface in player-facing text, recaps, dossiers or hints.

---

## 0. EPISODE HEADER

```js
CC.registerEpisode({
  id: 's1e01', season: 1, number: 1,
  title: 'Off the Record', subtitle: 'Move-in day.',
  airDate: '2009-08-26',
  era: { phone: 'iphone3gs', social: 'fb2009' },
  previously: [],
  castIntro: ['wes','nora','ellen','jim','teddy','dani','isaiah','juice','teo','sully','tanner',
              'naveen','lincoln','caroline','ruthann','bernie','whitney','meredith','graham',
              'tack','colin','reid','strickland','hannah'],
  start: 'cold_open',
  scenes: { ... }
})
```

**Span.** One day and one night: **Wed Aug 26, 2009, 7:52 a.m. → Thu Aug 27, 3:10 a.m.** (The canon night-one texts put Dani's first desk shift and the Zeta party on move-in night. The party date is unverified but plausible; Welcome Week houses throw every night.)

**Shape.** Three acts, 19 scenes written, 15 on any one path. **Two forks** change the direction of the episode: ★1 picks which two-hour conversation Wes and Caroline have on the fire stairs (three full scenes); ★2 picks how the night ends (three full scenes). **Ten major choices**, five minor.

**Length.** About 27,000-28,500 words on any single path; about 35,500 words written across all branches (targets in §5).

**What the pilot must do.**
1. Make the player love a family, a floor and a loud girl on a loading dock before anything dark is in frame.
2. Deliver the first meeting: two people each seeing the other's seam inside ten minutes.
3. Make Reid Halloran easy to like.
4. Show the knuckle and the watch and explain neither.
5. Lay plants #1, #2, #4, #7, #8 (part one) as innocent texture.
6. End on a hard fact Wes doesn't have.

**Stats in play** (see bible §5): `wes.temper` (start 2), `wes.temperFloor` (2), `wes.politics` (0), `wes.rep`, `wes.want`, `wes.exposure` (1), `caroline.bond/tension/trust` (0), `caroline.ledger` (0), `dani.bond/trust` (0), `hannah.bond` (4), `nora.trust` (6), `reid.radar` (2), `isaiah.bond`, `lincoln.bond`, `fatherSon` (5), `otr.played`.

**Era notes.** Wes: iPhone 3GS, AT&T. Dani: hand-me-down Razr on prepaid, rationing texts, so hers are short. Hannah: LG enV3. Caroline: BlackBerry. Facebook is the 2009 layout: walls, statuses in the third person ("Wes Kincaid is…" is still the house style), photo tags, friend requests.

---

## 1. BRANCH MAP

```
cold_open ─ movein_dock ─ room_four ─ cut_odyssey ─ floor_crew ─ cut_read
   ─ desk_dusk ─ walk_jordan ─ zeta_party ─ fire_stairs_1
        ★1 (c06)  ┌─ stairs_politics ─┐
                  ├─ stairs_history  ─┼─ fire_stairs_2 ─ walk_home ─ cut_saab ─ briscoe_steps
                  └─ stairs_seam     ─┘
        ★2 (c10)  ┌─ end_dani    ─┐
                  ├─ end_hannah  ─┼─ room_night ─ tag_den ─ END
                  └─ end_neither ─┘
```

**Forks (change which scenes play):** `c06` (★1), `c10` (★2).
**Inline variations (same scene, different blocks):** every other choice. Conditional `if` blocks carry earlier choices forward (listed per scene).

---

## 2. CHOICE INDEX

| # | id | Scene | Kind | Gist |
|---|---|---|---|---|
| m1 | `c00_nora` | cold_open | minor | Who are you going to be down there? |
| 1 | `c01_dock` | movein_dock | **major** | The futon |
| m2 | `c01b_grip` | room_four | minor | "How's the grip?" |
| 2 | `c02_hand` | floor_crew | **major**, hidden | Lincoln asks about the hand |
| m3 | `c02b_fb` | floor_crew | minor, phone | Hannah's status |
| m4 | `c03b_slice` | desk_dusk | minor | The slice |
| 3 | `c03_wrist` | zeta_party | **major** | A hand on a freshman's wrist |
| 4 | `c06_guesses` | fire_stairs_1 | **major ★ FORK 1** | How he takes her three guesses |
| 5 | `c07_argument` | stairs_* | **major** | The argument inside the branch |
| 6 | `c08_deserved` | fire_stairs_2 | **major** | "I hope he deserved it." |
| 7 | `c09_herq` | fire_stairs_2 | **major** | Her off-the-record question |
| 8 | `c09b_hisq` | fire_stairs_2 | **major** | His off-the-record question |
| m5 | `c09c_reid` | fire_stairs_2 | minor | Reid's handshake |
| 9 | `c10_texts` | briscoe_steps | **major ★ FORK 2**, phone | Two texts |
| 10 | `c11_last` | end_* | **major** | The last beat of the night |

---

## 3. SCENE-BY-SCENE

### ACT ONE — ARRIVALS

---

#### `cold_open` — "State Road 37"
**Location:** Wes's Honda Accord, SR 37 southbound, north of Bloomington · **Time:** Wed Aug 26, 2009 · 7:52 AM · **POV:** wes · **Heat:** 0
**Writer type:** LEAD-FAMILY · **Target:** 1,300 words
**Purpose.** Wes in motion. The sister before the romance. The watch, the knuckle, the ringtone. A happy family with something under it that nobody names.

**Beats.**
1. Open on a right hand at two o'clock on a steering wheel: the little-finger knuckle sunk and flat. A steel field watch too old for the wrist it's on. Do not comment on either.
2. Nora (16) in the passenger seat, feet on the dash, has his phone. Deadpan, scorched, his own humor with the safety off. She is changing something in his settings and won't say what.
3. The radio is NPR: Senator Edward Kennedy died last night at seventy-seven. Wes turns it up half a notch. Nora: "You're the only eighteen-year-old in Indiana who turns *up* public radio."
4. In the mirror: the Odyssey, Ellen driving with a clipboard on the dash, Jim in the passenger seat, Teddy's face mashed against a back window.
5. Nora plays him what she's done: the opening riff of "Mr. Brightside." "So you have to think of me every time you don't pick up."
6. The question, light and not light. **Choice `c00_nora`.**
7. She says, looking out the window: "Maggie says nobody down there knows anything about anybody. She says that's the whole point of college." He says: "Okay." (Establish the word. This is the *I'm listening* okay.)
8. Bloomington exits. Limestone. The Briscoe towers over the stadium lot. Six boomboxes, one song.

**Key dialogue.** Nora: "You drive like a hearse." / Wes: "I drive like a person carrying a lamp Mom wrapped in four towels." / Nora on Kennedy: "Was he good?" Wes: "He was there a long time. People confuse those." (Seeds the stairs argument.)

**Choice `c00_nora` (minor, dialogue).** Prompt: *"So who are you going to be down there?"*
| Option | Tag | fx | Note |
|---|---|---|---|
| "Same guy." | Deflect | — | She: "Bummer for them." |
| "Somebody who majors in accounting." | Joke | `wes.want` −1 | She: "That's not a person, that's a punishment." |
| "Who are you going to be up there?" | Truth | `nora.trust` +1 | She looks at him. "Nobody's asked me that." Then covers it with a joke. No hint. |

**Phone.** None. **Needle-drop:** "Mr. Brightside" (ringtone, eight bars), then the boomboxes: "Party in the U.S.A."
**Card:** title card, CREAM & CRIMSON, over the stadium lot.

---

#### `movein_dock` — "Lift on Three" · **TIER-1**
**Location:** Briscoe Quad loading dock, then the north stairwell · **Time:** 8:41 AM · **POV:** wes · **Heat:** 0
**Writer type:** LEAD-ROMANCE (comic) · **Target:** 2,300 words
**Purpose.** The meet with Dani. She must arrive whole in four lines: Region, fast, funny, alone on purpose, not asking for help while clearly ordering it. This is the place she will end it in E8; write the dock so it can hold that.

**Beats.**
1. The Kincaid unload as choreography: Ellen with the clipboard, Jim with a toolkit he brought from home, Teddy already missing a shoe. A mother Wes has never met hands him her daughter's mini-fridge without asking. He takes it. (Canon: he reads as *safe*.)
2. The dock. A futon frame jammed diagonally in the roll-up door. A girl, five-two, dark curls, gold hoops, a Merrillville Pirates track shirt worn thin, chewing ice out of a gas-station cup, glaring at the frame like it owes her money. Nobody is with her. (Her father unloaded in eleven minutes and drove back for a 2 p.m. interview at the Lowe's in Hobart. She reports this later like weather. Not here.)
3. She reads his shirt (CARMEL BASEBALL, gray, old): "Carmel. *Carmel.* Come here, you look like a youth pastor, help me with this."
4. **Choice `c01_dock`.**
5. "Lift on three. Not your three. Mine." The elevator line is forty minutes. Five flights. Banter on every landing; she talks to everyone they pass at once. She clocks the mini-fridge: "Whose is that?" "I don't know. A woman handed it to me." "Of course she did. Look at you."
6. On the fourth-floor landing she stops to breathe and pretends she's stopping to insult him. First look that lasts a beat too long. She breaks it.
7. Her room on 5. A bolt is missing from the frame. Jim Kincaid appears in the doorway with a hex key and a washer from his own pocket and fixes it in ninety seconds without being asked. Ellen, behind him, loves this girl on sight and never says so; she says, "Do you have sheets, honey?" Dani: "I got sheets." She doesn't, quite. Ellen leaves a set on the desk when nobody's looking.
8. Dani, to Wes, when the parents are gone: "Your family's like a commercial." He says: "It's a long commercial." She files the tone.
9. She tells him she works the front desk tonight. "First shift. I'm gonna be drunk with power."

**Key dialogue.** "I don't do slow. Slow is for people with a backup plan." / "What's your name?" "Wes." "No." "…Wesley?" "Carmel. Keep up."

**Choice `c01_dock` (major, action).**
| Option | Tag | fx | Hint | Result |
|---|---|---|---|---|
| "Want a hand?" | Ask | `dani.bond` +2, `dani.trust` +1 | — | "No. Yes. Shut up. Get the other end." |
| Set the fridge down and take the heavy end without a word | Act | `dani.bond` +3 | "Dani will remember that." | "Oh, he's a *doer*. Okay, Carmel." |
| "Let me find you an RA." | Deflect | `wes.want` −1 | — (hidden) | "An RA. For a futon. What's he gonna do, counsel it?" She makes him lift anyway. |
All options continue inline to beat 5. `log`: "Carried Dani Castellano's futon up five flights."

**Needle-drop.** "Party in the U.S.A." from the lot, then "Boom Boom Pow" from an open door on 3.

---

#### `room_four` — "Reggie's Picture"
**Location:** Briscoe 4, Wes and Isaiah's room · **Time:** 10:20 AM · **POV:** wes · **Heat:** 0
**Writer type:** ENSEMBLE-FAMILY (Hart of Dixie warmth) · **Target:** 2,000 words
**Purpose.** The roommate. The goodbye. A mother's hand on the back of a son's neck, planted here so it means something in E9.

**Beats.**
1. Isaiah Booker is already there: six-two, slim, braces just off, an IU practice shirt he hasn't earned. The first thing he hangs, before a single piece of clothing, is a framed photo of a young man in an IU practice jersey, 1986. "My daddy." Reggie (44, IndyGo driver, deacon) is in the doorway being proud at full volume; Yvette is making the bed with hospital corners; sisters Imani (14) and Joy (10) are on the bunk.
2. Two mothers with two systems. Ellen and Yvette compare clipboards and are friends in forty seconds.
3. Teddy (11) sees the practice shirt. "Do you play for IU?" Isaiah: "Not yet." Teddy, who knows every roster back to 1976, begins. Isaiah crouches to his height and takes him seriously. (Teddy's worship starts here; it makes Isaiah a Kincaid.) "Crean went six-and-twenty-five last year. You know what that means? Means the man's desperate. Desperate is a door."
4. Jim looks at Wes's right hand, the way he does at every dinner. **Choice `c01b_grip`.**
5. Ellen's goodbye. She fixes his collar, which doesn't need it. "Accounting's a good major." "Accounting's fine. It's a language. I can learn a language." She puts her hand on the back of his neck, the way she has since he was small, and everything in him comes down a notch. She says: "Be good." Not "be careful." He hears the difference.
6. Nora's goodbye is a fist to the shoulder. "Pick up."
7. The door closes. Two boys, two families' worth of quiet. Isaiah: "Your mom brought a clipboard." "Yours brought hospital corners." "We're gonna be fine."
8. Isaiah mentions the plan: up at 5:15 to shoot at the SRSC. "You rebound?" Leave it open; `c11_last` on one path picks it up, and E2's cold open pays it.

**Choice `c01b_grip` (minor, dialogue).** Prompt: *Jim: "How's the grip?"*
| Option | Tag | fx |
|---|---|---|
| "Fine." | Deflect | — |
| Make a fist and open it for him, slowly, so he can watch | Truth | `fatherSon` +1 |
| "You can stop checking, Dad." | Push back | `fatherSon` −1, `wes.want` +1 |
Jim's answer on every option is a nod. He will ask again at Thanksgiving.

**Phone.** None. **Needle-drop:** Kirk Franklin from Isaiah's desk speakers, low.

---

#### `cut_odyssey` — "Northbound" (cutaway)
**Location:** The Kincaid Odyssey, SR 37 north · **Time:** 3:55 PM · **POV:** ensemble (the Kincaids) · **Heat:** 0
**Writer type:** CUTAWAY-FAMILY · **Target:** 650 words
**Purpose.** The family without him. Something is under the floorboards. Do not say what.

**Beats.** Ellen driving. Jim with the hex key still in his hand, turning it over. Teddy asleep with one shoe. Nora in the third row with headphones in and no music playing. Ellen: "He'll be fine." Jim: "The grip's fine." Ellen: "That's not what I said." A mile of nothing. Ellen: "That girl with the futon. Did you see how he—" Jim: "I saw." Ellen: "He laughed." From the back, without taking the headphones out, Nora: "You know I can hear you." Nobody turns around. Ellen turns on the radio: Kennedy. She turns it off.
**Rule.** No reference to April 2008, a parking lot, a lawyer, or why a mother would count her son's laughs. The player gets the weight and not the reason.

---

#### `floor_crew` — "American Roommate Questions"
**Location:** Briscoe 4 hallway and lounge · **Time:** 12:40 - 3:00 PM · **POV:** wes · **Heat:** 0
**Writer type:** COMEDY · **Target:** 2,200 words
**Purpose.** Six voices in six entrances. The floor as found family. The hand, asked about for the first time. Hannah, as a line on a screen.

**Beats (one entrance each, fast).**
1. **Sully** (19, Beverly, red buzzcut, Sox hat) is carrying a couch he found on the curb down the hall by himself. "Carmel! That's what she called you, right? That's your name now."
2. **Teo** (East Chicago, Derrick Rose jersey, crucifix) takes the other end of the couch from Sully and from the conversation. Calm. Counts exits the way Wes does, for a different reason.
3. **Juice** (Fishers, glasses, the best hair on the floor) is doing the math out loud about tonight: "If I drink tonight I lose Thursday, but classes don't start till Monday, so Thursday's free, which means the cost is zero, which means I've been lied to my entire life."
4. **Tanner** (Evansville, Southern Tide, pocket Constitution) shakes hands like a candidate and means it. Lounge TV: Kennedy retrospectives. Tanner: "I'm just saying, great senator, sure. Great for *who*. I'm just asking questions."
5. **Naveen** (townie, Threadless shirt, the floor's only MacBook) answers him without looking up, has already made the floor's Facebook group, and knows which houses are throwing tonight. "I don't spread rumors. I aggregate them."
6. **Lincoln** (Wenzhou, an Abercrombie moose, a Yankees cap) arrives with a contraband rice cooker and a notebook labeled AMERICAN ROOMMATE QUESTIONS. Scores the room's laughs under his breath. Asks Tanner what his father makes. Then looks at Wes's hand. "What happened to this?" **Choice `c02_hand`.**
7. Isaiah, from the doorway, has seen the hand and the non-answer and says nothing. (He is watching. He always will be.)
8. The plan forms: Isaiah's AAU friend **Desmond "Dez" Fuller†**, a Zeta sophomore from Lawrence North, can get them all in tonight. Naveen: "Zeta Chi. Old money, new cologne." Lincoln: "The boar house." It sticks.
9. Wes checks his phone on the lounge couch. **Phone beat and choice `c02b_fb`.**

**Choice `c02_hand` (major, hidden consequence; no hint on any option).**
| Option | Tag | fx | Result |
|---|---|---|---|
| "What happened to your English? It's better than mine." | Question back | `lincoln.bond` +1 | Canon tell: he answers a question with a more interesting question. Lincoln writes it down: "He did not answer. STRONG AUDIENCE." |
| "Car door." | Lie | `wes.exposure` +1, flag `carDoorLie` | The cover story is now on record at IU. Isaiah's eyes move. Pays E8/E10 (Isaiah: "That's yours. You keep it. But I'm asking."). |
| Say nothing. Hold his look until Lincoln laughs first | Silence | `lincoln.bond` −1, `wes.rep` +1 | Sully: "Jesus, Carmel. He asked about your hand, not your kills." |

**Phone beat (owner: wes, app: fb).** News Feed, 2009 skin.
- *Naveen Krishnamurthy added you to the group* **BRISCOE 4: MEN OF DISTINCTION (and Sully)**.
- *Hannah Reyes is in Forest and has already locked herself out. twice.* (11:02 AM, 6 comments.)
- A line of older feed for texture: *Kyle Brandt is IU BOUND BABY.*

**Choice `c02b_fb` (minor, phone).** Prompt: *Hannah's status.*
| Option | fx |
|---|---|
| Comment: "check the lanyard." | `hannah.bond` +1; she likes it in four minutes |
| Like it | — |
| Close the app | `wes.want` −1 (no hint) |
One sentence of prose after any option: they were together from sophomore fall until a dock in July, and this is the first time in three years her day is happening somewhere he can't see. Do not explain the dock.

**Needle-drop.** "Best I Ever Had" from Juice's room; the lounge TV under everything.

---

#### `cut_read` — "Something Nice" (cutaway)
**Location:** Read Center, Caroline and Ruth Ann's room and hallway · **Time:** 1:10 PM · **POV:** caroline · **Heat:** 0
**Writer type:** CUTAWAY-CAROLINE · **Target:** 1,800 words
**Purpose.** Meet her before he does. The mask, which is real, and the self under it. Her circle in three strokes. One thing the player will wish they could tell Wes; one thing they'll be glad he can't see.

**Beats.**
1. Meredith Whitlock (47) is directing two movers and a room. Every sentence is a kindness and an instruction. Graham (52) is in the hall doing voices for someone's little brother and slipping the mover a twenty.
2. Caroline, five-seven carried as five-ten, pearls, a Barbour over her arm in August. She remembers the RA's hometown and uses it. *Finished.*
3. The roommate: **Ruth Ann Yoder**, LaGrange County, in jeans for the first time in her life, hair pinned up, with her father Levi and a borrowed van. She picks up Caroline's flat iron. "I've never seen a hair straightener. Does it hurt? Is it a sin? I'm asking for me." Caroline nearly honks, swallows it, bites her cheek. Meredith sees the cheek and says nothing, which is a note.
4. Across the hall: **Bernie Travers**, Ferdinand, Forest Park hoodie, refusing a third offer of the Whitlocks' extra Target bags. "I'm good." "Are you sure?" "I'm Catholic. I'm keeping score for later."
5. Down the wing: **Whitney Blanton**, platinum, a monogrammed shower caddy. "Caroline. You look so rested. Is that a choice, or just genetic?" Two smiles, perfectly matched. Their mothers do not look at each other.
6. Meredith, alone with her for ninety seconds: hair tucked behind an ear. "Kelley. Or something nice. We agreed." "We did." "Dot is expecting you Sunday. And Reid's coming by at nine to take you to his house. He's so pleased you're here." Caroline: "He's very good to me." (Canon grammar.)
7. **The thing the player wishes they could tell Wes:** when the door shuts, Caroline unwraps a cashmere sweater from around a 1943 Royal typewriter, sets it on the desk where a mirror should go, and from her bag takes four newspapers, folded in a fixed order.
8. **The thing they're glad he can't see:** Ruth Ann asks what the black notebook is. "It's a planner." Said so smoothly it is almost not a lie. Ruth Ann, who cannot lie and so hears them: "It doesn't have any days in it." Caroline: "I haven't decided what to plan." (Plant #4, her side. Canon phrase: she never says "I don't know.")
9. Last image: on the campus map her mother left, one building has been circled by nobody. She looks at Ernie Pyle Hall on the map for exactly as long as it takes to fold it.

**[SEALED] Writer notes.** No sister is mentioned in this scene by anyone. Meredith's "we agreed" and the typewriter are the whole iceberg. Do not let Graham toast.

---

### ACT TWO — THE PARTY

---

#### `desk_dusk` — "For Security"
**Location:** Briscoe Center Desk · **Time:** 7:45 PM · **POV:** wes · **Heat:** 1
**Writer type:** LEAD-ROMANCE (comic) · **Target:** 1,200 words
**Purpose.** Dani in her kingdom. The binder, introduced as a comedy prop. His phone number changes hands.

**Beats.**
1. Dani behind the desk in a staff polo two sizes too big, a jar of peppermints, a package with his name on it (Ellen mailed sheets ahead; of course she did).
2. She makes him sign for it. Then sign again. Then a third time, "for security." The third form has a line for a phone number that the first two did not. He notices. He fills it in.
3. The binder: a fat three-ring guest log. She explains her power with relish: "After eleven, every guest gets signed in by a resident. Name, host, time in, time out, I see ID. I am basically the TSA. Nobody gets past me." She slaps the cover. (That is the whole plant. Play it as a bit. It is the season's MacGuffin and nobody knows.)
4. A peppermint slid across the desk like a bribe.
5. The floor comes through the lobby in a pack, heading out. Sully: "Carmel! Boar house!" Dani's eyes narrow. **Choice `c03b_slice`.**
6. She gets off at midnight. She tells him so as if it were a threat.

**Choice `c03b_slice` (minor, dialogue).** Prompt: *"If you're going to a frat party I'll kill you. …Okay, bring me back a slice, though."*
| Option | Tag | fx |
|---|---|---|
| "Pepperoni?" | Flirt | `dani.bond` +1, flag `sliceVow` |
| "Come with us." | Push | `dani.trust` −1; "Some of us are on the clock, Carmel." (The first class sting. She covers it in one beat.) flag `sliceVow` |
| "Yes, ma'am." | Joke | `dani.bond` +1; "Don't 'ma'am' me, I'm five months older than you. Probably." flag `sliceVow` |

**Needle-drop.** "Paparazzi" from the desk radio.

---

#### `walk_jordan` — "The Visigoths Are Across the Street"
**Location:** Fee Lane to North Jordan Avenue · **Time:** 9:50 PM · **POV:** wes · **Heat:** 0
**Writer type:** COMEDY / ENSEMBLE · **Target:** 900 words
**Purpose.** Geography of the series in one walk. The two houses facing each other. The porch, before it is his.

**Beats.** The pack in motion: Naveen narrating Bloomington like a documentary ("We are the Cutters. Respectfully, you are tourists."); Juice taking his glasses off and walking into a hedge; Lincoln scoring. They turn onto Jordan. On the left a 1911 brick giant with a two-story portico, floodlit, bass through the walls: Zeta Chi. Directly across, a limestone house with a deep porch and one light: Phi Lambda Nu. On that porch: a wiry man of twenty-four in a University of Kentucky cap, sober, eating sunflower seeds, watching the Zeta lawn like a perimeter (**Tack**). An elderly basset-lab mix asleep on the top step (**Herman B**). A senior in a tweed blazer over a T-shirt, reading by the porch light (**Colin Ambrose**), who raises a coffee mug: "Gentlemen. The Visigoths are across the street. Mind the gate." Wes, without deciding to, drops into a catcher's squat to scratch the dog's ears. Tack watches his knees, then his hands, then his face. Says nothing. Spits a shell. Wes follows the others across.
**Needle-drop.** "I Gotta Feeling," arriving across Jordan one bar at a time.

---

#### `zeta_party` — "Clockwise"
**Location:** Zeta Chi house: portico, main floor, the Den · **Time:** 10:15 PM · **POV:** wes · **Heat:** 1
**Writer type:** SET-PIECE / ENSEMBLE · **Target:** 2,400 words
**Purpose.** The set piece. Reid at his best. Caroline glimpsed, owned and bored. The first two tells of the quiet, light enough to miss. The reason he needs the exit.

**Beats.**
1. The door. **Dez Fuller** hugs Isaiah, waves the pack in. Hunter green and gold, a crowned boar over the mantel, framed pledge paddles, August heat with four hundred people in it.
2. **Reid Halloran** (20, six-two, sunburned across the nose) is working the room clockwise. Watch him do three people in thirty seconds: remembers Dez's girlfriend's name; calls a freshman's little brother "big man" on a phone call he's handed; refills a stranger's cup before she asks. The smile arrives half a second before he does. He does not meet Wes yet. The player should think: *oh, I like that guy.*
3. A man at the foot of the main staircase in a fleece with a flag pin, talking to two alumni types like a senator at a fish fry (**Strickland**). He is glimpsed. He is not introduced.
4. The floor scatters: Sully to the Den bar, Juice to a girl who is being nice to him, Tanner into a circle of Kelley juniors like a salmon going home, Teo to a wall with a sightline, Lincoln to Teo.
5. Across the room: a girl in pearls, dark blonde, a wax jacket over one arm, standing in the exact center of a group and not in it. Reid's arm comes around her waist as he passes and turns her ten degrees toward someone she should meet. "My girl." She delivers a laugh like silver. Wes clocks that the laugh does not reach her shoulders. He has no idea who she is. He looks away first.
6. With her: a strawberry-blonde girl in a high-school hoodie eating pretzels with the focus of a customs officer (Bernie), and a girl with her hair pinned up holding a cup of something pink as if it might go off (Ruth Ann).
7. **Plant #2 (seen, not understood).** Reid, to the girl in pearls, tilting his head at the staircase: "Come up for a sec, I want to show you what they did with the room." She: "I'll wait down here. Ruth Ann's never been out past ten." Her hand rests near the banister and does not touch it. Reid kisses her temple, easy, and goes up alone.
8. Ten minutes later. A Zeta in a visor has his hand around Ruth Ann's wrist, friendly, pulling, "tour of the house, come on, everybody gets the tour." Ruth Ann is saying something polite. Bernie has gone for more pretzels.
9. Wes **stops moving.** (Tell 1. Write the absence: the weight-shifting ends, the cup stops halfway.) **Choice `c03_wrist`.**
10. Resolution on every option: the hand comes off the wrist; nobody is hit; nobody raises a voice. Ruth Ann looks at Wes for one second with gratitude and something else, and says, "Thank you," very formally, and goes to find Bernie. (Her later line about him, "so careful," starts here. She is afraid of him and kind to him. Caroline's fearlessness stays unique.)
11. The girl in pearls, from the foot of the stairs, has watched all of it. He doesn't see her see it.
12. He needs air. He knows where the door is; he has known since he walked in. A fire door at the back of the main hall, propped with a brick.

**Choice `c03_wrist` (major, dialogue; trigger scene).**
| Option | Tag | fx | Hint | Inline result |
|---|---|---|---|---|
| "Hey, man. I think she's leaving. I think you're going to let her. I'd really like us both to have a good night." | Push back | `wes.temper` +1, `wes.rep` +1, flag `wristLine` | "Something in you has gone very quiet." | Canon line, verbatim. His voice drops; contractions thin (tell 2). Visor: "Relax, bro." (+1 more `wes.temper`.) The left hand opens and closes once, slowly (tell 4, the only time this episode). Visor lets go without knowing why. |
| Find Dez. "Your brother's got a freshman by the arm." | Deflect | `isaiah.bond` +1, `wes.want` −1 | — (hidden) | Dez handles it in four words. Wes watches from six feet with his hands in his pockets. It works. He feels worse. |
| "Ruth Ann? Bernie's looking for you. She said it's urgent." (He has overheard both names.) | Clever | `wes.temper` 0, `caroline.trust` +1, flag `wristJob` | — (hidden) | A job, given to her. Ruth Ann seizes it. Visor shrugs. The girl in pearls, watching, almost smiles: he used the door instead of the wall. |

**Needle-drops.** "I Love College" as they enter; "I Gotta Feeling" at the peak; "Boom Boom Pow" under the wrist; the fire door cuts it to a throb.

---

#### `fire_stairs_1` — "The Exits" · **TIER-1**
**Location:** Zeta Chi, the steel exterior fire stairs at the back, second landing · **Time:** 10:55 PM · **POV:** wes · **Heat:** 0 (charge: maximum)
**Writer type:** LEAD-BANTER · **Target:** 2,600 words
**Purpose.** The meeting. Three recognitions in ten minutes (leads §4.1): each sees the other's seam; they are the same kind of smart; he wants nothing from her and she can't frighten him. **If this scene has no laugh in it, it isn't finished. If it has no silence in it, it isn't either.**

**Staging.** A 1970s code retrofit: grated steel, a gravel lot below, crickets, the house thudding behind a brick wall. He comes out for the exit. She is already there, one landing up, sitting on the top step with her shoes beside her, a full cup she isn't drinking, and a small black notebook that closes when the door opens. It is the only place at the party nobody is watching her. They do not touch in this scene or the next. That is the charge.

**Beats.**
1. He thinks he's alone. He exhales like a man setting down a fridge. From above: "You've been looking at the exits since I got here. Either you're casing the place or you're planning to leave, and I haven't decided which would insult me more." (Canon, verbatim.)
2. He looks up. The girl in pearls. Barefoot. He says: "Which one's the insult?" "I said I haven't decided." (Canon: she never says "I don't know.")
3. Names, as a duel. "Caroline Whitlock." "Wes Kincaid." "Kincaid." She tries it like a wine. He: "Whitlock." Nobody has ever used her family name *on* her as a joke. She likes it far too much and hides it badly.
4. He doesn't ask who she's here with. He doesn't ask anything about her at all for a full minute. She notices the absence like a missing stair.
5. Seven people at his dinner table comes up (he's explaining why he talks in single sentences). She: "You're a middle. I can tell." He: "You?" She is already on the next thing. (**Plant #8, part one.**)
6. She comes down four steps, takes the beer out of his hand, drinks from it, and keeps it. (Canon physical beat. No comment from either.)
7. **Her three guesses,** delivered like a reporter reading back notes: (one) "Catcher. Was. Nobody else sits on a stair like it's a job." (two) "You didn't want to come tonight, and you'll be the last of your friends to leave, because you'll be carrying one of them." (three) "Business school. And you hate it. Or you will by October." All three are right.
8. **Choice `c06_guesses` (★ FORK 1).** His response text is the first paragraph of the branch scene.
9. *(Shared tail, written at the head of each branch so the honk plays on every path.)* **His one right thing.** He watches a second longer than is comfortable, because catchers watch hands. "You're not bored. Bored people don't count. You know exactly how many people have opened that door looking for you since you came out here." A beat. "…Three." "Four. Guy in a visor. Lost his nerve." And she **honks**: graceless, sudden, a goose in pearls. She claps a hand over her mouth, appalled. He says: "No. Do that again. That's the first thing you've done all night that wasn't for somebody." (Canon, verbatim.)
10. What he sees and does not say (narration only; canon: neither says so, both know): the notebook has no dates printed in it (**Plant #4**); the inside of her left cheek is working; she gave the time she came outside to the minute. What she sees and does not say: the watch; the knuckle; that he took the step nearest the rail.

**Choice `c06_guesses` (major ★ FORK 1, dialogue).** Prompt: *Three for three.*
| Option | Tag | fx | Hint | goto |
|---|---|---|---|---|
| "Two and a half. I don't hate it yet." (Concede, with grace.) | Concede | `caroline.bond` +1 | — | `stairs_politics` |
| "Citation needed." (Correct one.) | Push back | `caroline.tension` +2, flag `citationNeeded` | "Caroline will remember that." | `stairs_history` |
| "My turn." (Read her back.) | Truth | `caroline.tension` +3, `caroline.trust` −1 | "Caroline will remember that." | `stairs_seam` |
`log`: "Met Caroline Whitlock on the Zeta fire stairs."

**Needle-drop.** "Use Somebody," muffled through brick, for beats 1-6. Then crickets.

---

#### ★1 BRANCH A — `stairs_politics` — "Great or Lucky" · **TIER-1**
**Time:** 11:10 PM - 12:35 AM · **POV:** wes · **Target:** 1,950 words · **Writer type:** LEAD-BANTER
**Why this branch.** He conceded, so she leads. She runs **the interview**: questions three deep, with follow-ups, and for the first time in her life the subject notices he's being interviewed and starts answering in ways that make her work for it.
**Beats.**
1. Head: his concession line; then shared beat 9 (the count, the honk).
2. She starts with the easiest thing, the man on every TV today. Was Ted Kennedy a great senator or a lucky one? She has the delegate math of 1980 in her head. He has forty-seven years in one seat and what that does to anyone.
3. The August town halls. She saw clips of people screaming at congressmen about death panels; her father read about it in four newspapers and laughed; she did not. What does he think those people want?
4. **Choice `c07_argument` (politics version).**
5. She says, off his answer: "I'm not being mean. I'm being accurate. People confuse them because they so rarely encounter the second one." He says: "I'm not saying you're wrong. I'm saying if you were a primary source I'd want a second one." (Both canon sample lines; this is where they live.)
6. Montage paragraph (not summary of feeling, summary of topics): forces versus people gets ninety seconds here; he says forces; she says he only thinks so because he's afraid of what he'd do if it were people. He doesn't answer. She notes it.
7. Tail: it's 12:35. Neither has looked at a phone. → `fire_stairs_2`.

**`c07_argument` (politics).** Prompt: *"So what do they want? The ones screaming."*
| Option | Tag | fx |
|---|---|---|
| "To be asked. Before, not after." | Truth | `wes.politics` +1, `caroline.tension` +1 |
| "They're being played by people who want exactly this footage." | Push back | `wes.politics` −1, `caroline.tension` +1 |
| "Ask me in ten years. I'll tell you which ones were right." | Deflect (history) | `caroline.bond` +1, flag `historyBanter` |
She files which. No hint.

---

#### ★1 BRANCH B — `stairs_history` — "Forces or People" · **TIER-1**
**Time:** 11:10 PM - 12:35 AM · **POV:** wes · **Target:** 1,950 words · **Writer type:** LEAD-BANTER
**Why this branch.** He said "citation needed" and their private language is born on night one. This is the fencing match: two left-handers.
**Beats.**
1. Head: "Citation needed." She: "I beg your pardon?" "The business-school one. You've got no source. That's an inference from a shirt." She comes down two steps. Then shared beat 9 (the count, the honk).
2. He retaliates with history because a feeling got close: "This is very Treaty of Versailles of you. You've assigned me all the guilt and a major." She does not know the reference as well as he does and is furious to discover she wants to.
3. The real argument: is history made by people or by forces? Kennedy as the test case. Is a senator forty-seven years of one man, or a seat that would have had somebody in it?
4. **Choice `c07_argument` (history version).**
5. Whatever he picks, she lands the canon line: "You only think it's forces because you're afraid of what you'd do if it were people." It goes in too deep for a party. He does the thing he does: answers with a better question. She says, "That's a tell, Kincaid." He says: "Footnote: yes."
6. She narrates in headlines when delighted: "Area Man Has Opinion." "Local Girl Loses Argument; Film at Eleven." "I didn't lose." "Citation needed."
7. Montage paragraph: the town halls and the public option get ninety seconds here; she knows the bill; he's impressed and says so, which she cannot receive.
8. Tail: 12:35. → `fire_stairs_2`.

**`c07_argument` (history).** Prompt: *"Forces or people. Pick one and defend it."*
| Option | Tag | fx |
|---|---|---|
| "Forces." (Canon.) | Truth | `caroline.tension` +2, flag `saidForces` |
| "People." | Push back | `caroline.trust` +1, `wes.want` +1 |
| "Depends who's asking." | Deflect | `caroline.tension` +1; she: "I'm asking." |
On "People," she gets the line slightly rewritten: "Interesting. I'd have bet you were afraid of that answer."

---

#### ★1 BRANCH C — `stairs_seam` — "My Turn" · **TIER-1**
**Time:** 11:10 PM - 12:35 AM · **POV:** wes · **Target:** 1,950 words · **Writer type:** LEAD-BANTER
**Why this branch.** The riskiest version. He reads her back, and the conversation goes personal an hour early. Higher tension, lower trust. She retaliates.
**Beats.**
1. Head: "My turn." Shared beat 9 (the count, the honk) lands harder here because he follows it: "And the laugh in there, for the guy with his arm around you. That's not your laugh. That one is."
2. Silence. She goes more perfect: spine, chin. Then: "You're so brave to say that to someone you met four minutes ago." (The compliment with a hinge.)
3. She retaliates with the watch. "Nobody under forty wears a watch. So it's someone's." **Choice `c07_argument` (seam version).**
4. A beat where each has hit the other a little harder than a party allows. He's the one who finds the laugh: "This is going well. Very Congress of Vienna. Everybody's being polite and redrawing the map."
5. They back off into ideas, gratefully: Kennedy, great or lucky; forces or people (he says forces; she says the canon line, and here it is not banter, it is a diagnosis). Town halls get a paragraph.
6. She says, late, almost to herself: "People don't usually see me do that." "Do what?" "Count." He says: "Okay." (The *I'm listening* okay.) She hears that it's a different word than everyone else's.
7. Tail: 12:35. → `fire_stairs_2`.

**`c07_argument` (seam).** Prompt: *"Whose is it?"*
| Option | Tag | fx |
|---|---|---|
| "My grandfather's." | Truth | `caroline.trust` +2, flag `toldWatch` |
| "Whose are the pearls?" | Question back | `caroline.tension` +1; "My grandmother's. See how easy that was?" |
| "It keeps good time." | Deflect | `caroline.tension` +1, `caroline.trust` −1; she: "So do I. I notice you didn't answer." |

---

#### `fire_stairs_2` — "Off the Record" · **TIER-1**
**Location:** the same landing · **Time:** 12:35 - 12:58 AM · **POV:** wes · **Heat:** 0 (charge: maximum)
**Writer type:** LEAD-BANTER · **Target:** 3,000 words
**Purpose.** The hand. "Good." The invention of the game. Reid. Converges all three branches; open with one conditional paragraph per branch to carry its temperature (warm / sparring / raw).

**Beats.**
1. A lull, the good kind. She is sitting two steps above him now. He's turning his cup, which is her cup, because she has his. His right hand is in the light from the gravel lot.
2. She looks at the knuckle. A long moment. Lightly: **"I hope he deserved it."** (Plant #7.) **Choice `c08_deserved`.**
3. On the canon path: he says nothing. She says: **"Good."** Not *sorry*, not *what happened*. Good. It is the wrong thing to say and it is the first time in seventeen months anyone has looked at that hand without flinching or diagnosing. He doesn't know what to do with it. Neither does she.
4. He almost asks why "good." She sees it coming. **A half-beat, a breath she takes like someone stepping onto ice,** and then, as a dodge dressed as a game: **"Off the record."** (Plant #1. The half-beat is mandatory. Do not explain it. On the surface: a girl who likes newspapers inventing a flirty bit.)
5. **The rules, as she states them** (verbatim content, her cadence): "One question each. Per night. You answer true or you forfeit." "What's a forfeit cost?" "A correction. I write one about you. You sign it." "And the answers?" "Never happened. You can't quote me, I can't quote you. Not in a fight, not in daylight." He: "Is there going to be a fight?" She: "I haven't decided."
6. She goes first, so she never has to answer "why good." **Choice `c09_herq`.**
7. His turn. **Choice `c09b_hisq`.**
8. The quiet after two true things. She says: "That's one each. Game's over until tomorrow." "Is there a tomorrow?" "Obviously." (Used when something is not at all obvious and she needs it to be.)
9. The fire door bangs. **Reid** comes up the steel stairs two at a time with a cup in each hand and the smile out in front of him. "There she is. Care, you got kidnapped." He hands her a cup; sees she already has one; laughs at himself. To Wes, hand out: "Reid Halloran. You're keeping my girl company, I owe you a beer." **Choice `c09c_reid`.**
10. Reid likes him, instantly and for real: "Carmel? No kidding. You guys had that catcher, couple years back, the one everybody—" He means it as a compliment and has no idea. Wes: "That was a while ago." Reid: "You're rushing, right? Come see us in September. I mean it. Ask for me." His arm goes around her waist and turns her toward the door. "My girl."
11. She goes. At the door, in the public register, without looking back: "Kincaid." He says: "Whitlock." She takes his beer with her.
12. He stands on the landing with her full cup. On the step where she was sitting: nothing. (If `firstCorrection`: a torn Moleskine page in his pocket instead.)

**Choice `c08_deserved` (major, dialogue).** Prompt: *"I hope he deserved it."*
| Option | Tag | fx | Hint | Result |
|---|---|---|---|---|
| Say nothing. | Silence | `caroline.tension` +1, `caroline.trust` +1 | — | Canon. "Good." |
| "He did." | Truth | `caroline.trust` +2, `wes.exposure` +1, flag `saidHeDid` | "Caroline will remember that." | She goes very still, then: "Good." Quieter. He has said more than he has said to anyone in Bloomington, in two words. |
| "Citation needed." (`cond`: `citationNeeded`; hidden otherwise) | Deflect | `caroline.tension` +1 | — | Half a honk, and then: "Good." anyway. |
| "It was a car door." | Lie | flag `carDoorLie`, `caroline.trust` −1, `wes.exposure` +1 | — (hidden) | She looks at him for a full second. "No, it wasn't." And lets it go, which is worse. No "Good." on this option; the plant is carried by the look. |
**[SEALED] Note.** Her "Good" reads as banter, a guess. Write nothing that leans on why she wants it to be what it is.

**Choice `c09_herq` (major, dialogue).** Prompt: *"Off the record. What did you want to be, before somebody explained what was sensible?"*
| Option | Tag | fx | Result |
|---|---|---|---|
| "A history teacher. High school. I wanted to coach, too." | Truth | `wes.want` +1, `caroline.trust` +1, `otr.played` +1, flag `toldTeach` | First time he has said it to anyone at IU. She doesn't tease. "Area Man Wants Something," very gently. |
| "Forfeit." | Forfeit | `caroline.tension` +2, `otr.played` +1, flag `firstCorrection`, `otr.corrections` += c1 | She tears a page from the notebook and writes in a tiny fast slant: *"Correction: Mr. Kincaid has represented himself as a business major. The record does not support a major of any kind. We regret the error."* He signs it. He keeps it. |
| "What did *you* want to be?" | Question back | `caroline.tension` +1, `otr.played` +1, flag `firstCorrection` | "That's a forfeit, Kincaid. Answering a question with a question is a forfeit. I'm adding it." Same correction, with one added clause: *"…and answers questions with questions."* |

**Choice `c09b_hisq` (major, dialogue).** Prompt: *One question. Make it count.*
| Option | Tag | fx | Her answer |
|---|---|---|---|
| "Why are you actually out here?" | Truth | `caroline.bond` +1, `caroline.trust` +1 | "Because in there I'm a centerpiece. Out here I'm a person on some stairs." Cheek. She meant to say something lighter. |
| "What's in the planner?" | Push | `caroline.tension` +1, flag `askedPlanner` | "Notes." "On what?" "One question, Kincaid." True, curated, and she knows he knows. (Plant #4, his side: no dates.) |
| "Are you having a good time? Out here. Not in there." | Flirt | `caroline.bond` +2 | A pause long enough to hear the gravel. "…Yes." She sounds surprised, and then annoyed at being surprised. |

**Choice `c09c_reid` (minor, dialogue).** Prompt: *Reid's hand.*
| Option | Tag | fx |
|---|---|---|
| "Wes Kincaid. Good to meet you, sir." | Polite | `reid.radar` −1; Reid, delighted: "Sir! Care, he called me sir." |
| "Wes. She's been keeping me company, mostly." | Plain | — |
| "Wes. I think she's been interviewing me." | Joke | `reid.radar` +1, `caroline.tension` +1; Reid laughs; she doesn't quite |
Reid likes him on every option.

**Needle-drop.** None until the door opens; then "I Gotta Feeling" again, the song from two hours ago, like no time passed in there.

---

### ACT THREE — HOME

---

#### `walk_home` — "Twenty Minutes"
**Location:** North Jordan to Fee Lane · **Time:** 1:05 - 1:25 AM · **POV:** wes · **Heat:** 0
**Writer type:** ENSEMBLE / LEAD · **Target:** 900 words
**Purpose.** The floor's first night, ending. Two texts. The canon twenty minutes of not answering either.

**Beats.**
1. Her second guess comes true: he's the last one out, with Sully over one shoulder (the bad knee gave out on the Den stairs; Sully, cheerful: "I've been banned from two Applebee's and I'm proud of one of them"). Teo takes the other side. Juice is counting his drinks and getting a different total each time. Tanner is glowing: he met Reid Halloran. Lincoln: "Tonight: STRONG AUDIENCE." Isaiah, sober, walking backward, grinning at all of them. Naveen is already uploading.
2. If `sliceVow`: Wes is carrying one slice of party pizza on a paper plate, eight-tenths of a mile, like evidence.
3. Lambda Nu's porch is dark now except for one cigarette-less man and a dog. Tack lifts two fingers off the rail. Wes lifts two back.
4. A Jeep passes with the doors off (Rhett Strand, unidentified) and for six seconds the street is Phoenix.
5. **Phone beat (owner: wes, app: sms + fb).** He looks for the first time since ten.
   - **SMS, unknown 219 number, 11:52 PM:** "where r u?? i'm off at 12. if ur at a frat party i'll kill u. ok bring me back a slice tho" (canon, verbatim)
   - **FB notification, 12:09 AM:** *Desmond Fuller tagged you in a photo.* (Zeta's main floor; Wes at the edge of frame, looking at a door.)
   - **SMS, Hannah, 12:14 AM:** "saw on fb you're at a zeta thing?? be careful. text me when you're home. not in a weird way." (canon, verbatim)
6. He reads both. He puts the phone in his pocket. He walks the others to Briscoe and then keeps walking, around the stadium lot, twenty minutes, thinking about a girl who said "Good." (Canon. This happens on every path, before the choice.)

**Needle-drop.** "1901" from the Jeep.

---

#### `cut_saab` — "A Courtesy" (cutaway) · **TIER-1**
**Location:** Caroline's Saab 900 convertible, top up, the gravel lot behind Zeta, under the fire stairs · **Time:** 1:08 - 1:31 AM · **POV:** caroline · **Heat:** 3 (explicit)
**Writer type:** CUTAWAY-CAROLINE (explicit; sealed-aware) · **Target:** 1,800 words
**Purpose.** What she is doing during his twenty minutes. Who she is with Reid: fluent, kind, absent. Reid at his most likable in private. The first evidence that nobody has ever asked her what she wants. Both are adults (she is 18, he is 20); the scene is fully consensual and it is not for her.

**Beats.**
1. Reid walking her out, loose and happy, genuinely proud: he tells her what Dez said about her, what the alumni said. "Come up. Five minutes. You haven't even seen it since they painted." She: "Ruth Ann's first night. I should be back before she decides I've been murdered." It is 1:08; she says "1:08." (Over-precision. **Plant #2**, second touch: she has never once gone up those stairs, and tonight she has a reason again.)
2. He takes it easily, the way he takes everything that still says yes in some other form. The car, then. He holds the door.
3. **The scene** (literary-raw; plain words; the camera on her face and hands). She knows what this should look like and delivers it the way she delivers a toast. Her skirt, his belt, the logistics of a bucket seat; she is on top because it's quicker and because she can control the angle and the time. He is sweet: his hands are gentle on her hips, he says her name, he says "you good?" and does not wait for the answer because the answer has always been yes. She watches herself from slightly above. She makes the sounds at the right intervals. She is not bored and not unhappy; she is *hosting*. She checks, once, the green numbers of the dash clock over his shoulder. She fakes her orgasm with the timing of a person who has read the room for a living since she was fourteen, and thinks of it, as she always has, as a courtesy. He comes with his forehead against her collarbone and says, into her skin, "Best girl in the building." He means it. That is what makes it hard to hold against him.
4. After: he's tender, a little sleepy, already half back at the party in his head. "That kid on the stairs. Kincaid. Good guy. We should get him." He kisses her forehead and goes in to host.
5. Alone. She puts herself back together in the visor mirror: hair, pearls, the inside of her cheek. BlackBerry out, under the visor light: the *Times* obituary, "Edward M. Kennedy, Senate Stalwart, Is Dead at 77." She reads all of it. (The thing the player wishes they could tell Wes: she finished the argument without him and thought of two things she should have said.)
6. Then the notebook. The tiny slanted hand. The camera reads one entry, the newest on the page, and nothing above it: *12:58. W. Kincaid. Carmel. R. hand, old break. Watch (not his). Did not ask me one thing about R.* She looks at the last line. She underlines *one*. (The thing the player is glad he can't see: he's in the file.)
7. She remembers, in one sentence and without commentary, standing at the foot of the main stairs at 10:40 and watching a stranger's left hand open and close, once, slowly, and thinking with total clarity: *oh. There you are.* (Canon, leads §2.10. Give it no gloss.)
8. She starts the car. Above her, the fire stairs, empty.

**[SEALED] Writer notes.** Nothing in this scene explains the staircase, the phrase, or the "Good." Reid must be likable here. The notebook entry is the only one legible; the lines above it are out of focus.
**Needle-drop.** The party through the car's canvas top; then the heater fan; then nothing.

---

#### `briscoe_steps` — "Two Texts"
**Location:** Briscoe Quad, front steps · **Time:** 1:25 AM · **POV:** wes · **Heat:** 0
**Writer type:** LEAD · **Target:** 400 words
**Purpose.** The fork. Short. He sits on the steps with the phone and (if `sliceVow`) a cold slice.
**Beats.** Through the glass, the desk light is still on. Forest Quad is a mile south. The phone shows both threads. One paragraph on each girl as a *direction*, not a judgment: one is a door he hasn't opened; one is a house he knows by heart. Then the choice.

**Choice `c10_texts` (major ★ FORK 2, phone style).** Prompt: *1:25 AM.*
| Option | fx | Hint | goto |
|---|---|---|---|
| To the 219 number: "outside. i have a slice. it's seen some things." | `dani.bond` +2 | — | `end_dani` |
| To Hannah: "home. i'm fine." And then, before he can stop: "you eating?" | `hannah.bond` +2 | "Hannah will remember that." | `end_hannah` |
| Put the phone face-down on the step. | `wes.want` −1 | — (hidden) | `end_neither` |
`log` by option: "Answered Dani first." / "Answered Hannah first." / "Answered nobody."

---

#### ★2 BRANCH A — `end_dani` — "Think About It"
**Location:** Briscoe desk; the north stairwell between 4 and 5; her door · **Time:** 1:28 - 2:15 AM · **POV:** wes · **Heat:** 3 (explicit)
**Writer type:** LEAD-ROMANCE (explicit) · **Target:** 2,100 words
**Purpose.** Appetite without history, announced. The first person in a year and a half to want him without knowing anything. Both are 18.

**Beats.**
1. She's still at the desk at 1:28 because her relief showed up ninety minutes late with an Xbox under his arm. She is furious about it in a way that is mostly performance. (Seed: the overnight clerk does not look up from his screen. Do not underline it.)
2. The slice. She eats it cold, standing, in four bites, watching him. "This is disgusting. You carried this how far?" "Eight-tenths of a mile." "You *measured*." "I estimated." She makes him sign himself in, for security.
3. She walks him up. The stairwell between 4 and 5: cinderblock, a caged bulb, somebody's bass two floors down. She stops on the landing and turns around and she is exactly as tall as his sternum. "Okay, Carmel. Your lead. Try not to suck."
4. He kisses her. She kisses back like someone running a red light. She backs *him* into the wall, which is funny, and they both know it's funny, and she laughs into his mouth.
5. She takes his right hand off the wall, turns it to the light, looks at the knuckle for one beat, asks nothing, and puts the hand on her waist under the polo. (Canon: she never asks. The full knuckle beat, the kiss, is held for E2.)
6. **The scene** (literary-raw). His palm on her ribs, her skin hot from eight hours of a lobby with no air. He asks: "Is this okay?" She: "I put it there." His thumb at the edge of her bra; she pushes into it. Her hand flat on his chest, then down, over his jeans; he's hard and she says so, pleased, the way she'd announce a euchre hand. She gets the button and her hand around his cock for five or six slow strokes while he breathes against her hair with his eyes shut and his other hand open on the cinderblock like he's keeping the wall up. He gets a hand between her thighs over her shorts and she rocks against it once, twice, and makes a sound she didn't plan on. He is careful and she can feel him being careful. She doesn't know yet what that is. She thinks it's manners.
7. She stops. Forehead on his chest, laughing, out of breath. Takes her hand back. Buttons him up herself, briskly, like a nurse. **"Not tonight, Carmel. I want you to think about it."**
8. Her door on 5. **Choice `c11_last` (Dani version).**
9. He goes down one flight with his heart going like he's run the stadium. He is eighteen. He had forgotten.

**`c11_last` (Dani).** Prompt: *Her door.*
| Option | Tag | fx |
|---|---|---|
| "Okay." | Okay | `dani.bond` +1; she squints: "What kind of okay is that?" "The good kind." (The runner starts. "Don't you dare okay me" is weeks off.) |
| "I've only ever been with one person." | Truth | `dani.trust` +2, `dani.bond` +1; a beat; "Well. She did okay." And, softer: "Tomorrow." |
| Kiss her once more, and go. | Flirt | `dani.bond` +2; "Oh, he *learns*." |
All → `room_night`.
**Needle-drop.** "Paparazzi," tinny, from someone's room on 5.

---

#### ★2 BRANCH B — `end_hannah` — "You Eating?"
**Location:** Briscoe front steps (phone call); then the desk · **Time:** 1:27 - 2:05 AM · **POV:** wes · **Heat:** 1 (emotional 4)
**Writer type:** LEAD-ROMANCE (emotional, non-explicit) · **Target:** 2,100 words
**Purpose.** Fluency. The road not taken, in her own voice. Rest, against the weather he just stood in for two hours.

**Beats.**
1. She calls before he's put the phone down (`phone` block, app `call`). She is sitting on the counter of her floor's kitchenette in Forest in a Carmel cross-country hoodie with chewed cuffs; write that from her voice alone. "You eating? Not 'did you eat.' Are you *eating*."
2. Three years of shorthand in ninety seconds. She tells him about locking herself out twice. He tells her about a roommate who prays for him by name. Both laugh in the same place.
3. She asks about the party the way a nurse asks about pain: scale of one to ten. "Pretty good." "That's the understatement voice. That's a seven. What was the seven?" He answers with a more interesting question. She lets him, and he hears her let him.
4. She says "Okay" his way, flat, a complete sentence. He hears himself in her mouth and hates it a little.
5. The dock is in the call and is not mentioned. The closest they get: Hannah: "I'm having a really good week. I feel weird saying that to you." Wes: "Say it anyway."
6. **Choice `c11_last` (Hannah version).**
7. "Text me when you're in your room. Not in a weird way." "You said that already." "I'm going to keep saying it."
8. Inside. Dani at the desk, relief ninety minutes late (the Xbox seed, as in Branch A). If `sliceVow`, the slice; she eats it in four bites. "You were out there twenty-two minutes. On the phone. I'm not jealous. I'm *observant*. Different muscle." He doesn't lie about who it was. She weighs that. Then she comes around the desk, grabs his shirt, and kisses him once, quick and hard, at the elevator that doesn't work. "Tomorrow. My lead." (Heat 2 for the kiss. The stairwell scene does not play on this path; E2 opens the physical story.)

**`c11_last` (Hannah).** Prompt: *"Are you okay? Like, actually."*
| Option | Tag | fx |
|---|---|---|
| "I'm tired." | Truth (hers) | `hannah.bond` +1; she laughs: that's her line, the one she uses instead of "I'm fine." |
| "I met somebody weird tonight." | Truth | `hannah.bond` +2, flag `toldHannahEarly`; a pause the length of a dock. "Good weird?" "I haven't decided." He hears whose phrase that is a second after he says it. |
| "Yeah." | Deflect | `hannah.bond` −1; "Okay." His okay, handed back. |
All → `room_night`.
**Needle-drop.** None on the call. "Fearless," faint, from her end, when someone opens a door.

---

#### ★2 BRANCH C — `end_neither` — "The Long Way"
**Location:** Memorial Stadium lot; Briscoe lobby; Briscoe 4 · **Time:** 1:25 - 2:20 AM · **POV:** wes · **Heat:** 0
**Writer type:** LEAD / ENSEMBLE · **Target:** 1,900 words
**Purpose.** The middle-child fade as a choice. Usefulness instead of wanting. And the roommate, who doesn't let him disappear.

**Beats.**
1. He walks the long way, around the dark stadium. The gates are chained. He sits on the low wall by the Assembly Hall lot and does nothing with his hands for a while, which is rare. He thinks about "Good." He does not think about why he isn't answering two people who were kind enough to ask where he was.
2. 2:02, the lobby. A boy with an Xbox controller behind the desk who does not look up. In a lobby armchair, asleep in a staff polo, curls over her face, a peppermint wrapper in her fist: Dani. On his package, a Post-it: **U OWE ME A SLICE. — D (5th fl)**
3. He loves in logistics. If `sliceVow`: he sets the slice, plate and all, on the arm of her chair, and writes on the back of the Post-it: **Evidence. — C.** If not: he takes the fleece out of his package and puts it over her. Either way he does not wake her. (`dani.bond` +1.)
4. Up four flights. The hall is asleep except Lincoln, who is ironing an Abercrombie shirt at 2 a.m. and salutes with the iron.
5. Isaiah is awake, on his knees by the bed, finishing. Wes waits in the doorway out of manners he was raised with. Isaiah, eyes still closed: "I can hear you standing there. You can come in, it's your room."
6. Isaiah: "You good?" (Connor's question, from a stranger. It lands.) **Choice `c11_last` (Isaiah version).**
7. Hannah's text goes unanswered until morning; write one line where he looks at it and the screen goes dark on its own.

**`c11_last` (Isaiah).** Prompt: *"You good?"*
| Option | Tag | fx |
|---|---|---|
| "Yeah." | Deflect | — ; Isaiah: "Mm. Okay." He doesn't believe it and doesn't push. |
| "I talked to a girl for two hours and I don't know her major." | Truth | `isaiah.bond` +2; "Two hours. And you don't know her major. Wes. That's the best thing I ever heard." |
| "Can I come shoot with you? I'll rebound." | A job | `isaiah.bond` +2, flag `reboundsEarly`, `wes.temperFloor` −1 (outlet) | "Five-fifteen. I don't wait." |
All → `room_night`.
**Needle-drop.** Sprinklers on the stadium lawn; the hum of the vending machine in the lobby.

---

#### `room_night` — "Which Ain't His Fault"
**Location:** Briscoe 4, Wes and Isaiah's room · **Time:** 2:20 - 2:40 AM · **POV:** wes · **Heat:** 0
**Writer type:** ENSEMBLE · **Target:** 650 words
**Purpose.** Converge. The prayer. The watch comes off the only way it should.

**Beats.**
1. Lights out. Reggie's photo catching the hall light under the door.
2. Isaiah prays out loud, by name, for his mother, his sisters, his daddy's knees, Coach Crean's patience, and: "bless my roommate Wes, who's from Carmel, which ain't his fault." (On `end_neither`, he's already prayed; he adds this line as a postscript, "forgot one.")
3. Wes, in the dark: "Thank you." Isaiah: "Don't thank me, I didn't do it. I just put in the request."
4. Wes takes off the watch, deliberately, the way a person does at night, and sets it on the desk. Winds it. (The only watch-off the pilot gets. Write it as peace.)
5. Conditional `if` lines, one each, max: `firstCorrection` → he unfolds the torn page and reads it by phone light; `saidHeDid` → he says the two words again in his head and waits to feel sorry and doesn't; `toldTeach` → he tries the sentence once more, silently, to see if it's still true; `carDoorLie` → Isaiah, almost asleep: "Car door, huh." "Go to sleep." "I'm just saying. That's a strong door."
6. The phone lights once on the desk and goes dark. We don't see what it was. → `tag_den`.

---

#### `tag_den` — "The List" (cutaway; the cliff)
**Location:** Zeta Chi, the basement Den · **Time:** Thu Aug 27 · 3:05 AM · **POV:** ensemble (Reid) · **Heat:** 0
**Writer type:** CUTAWAY-THRILLER · **Target:** 900 words
**Purpose.** The hard fact Wes doesn't have. Three of them.

**Beats.**
1. The party's corpse: red cups, a pool table, framed paddles on the wall. Reid, sleeves rolled, stacking cups because somebody should. **Garrett Strickland** (22, the flag-pin fleece, a glass of Maker's) at the pool table with a legal pad: the early rush list. He talks like a man who has been to a lot of Lincoln Day dinners.
2. They go down the names like a draft board. Strickland on Juice: "Four-point-oh, pre-med, and he photographs well." On Tanner: "Evansville HVAC money. He'd pay *us*."
3. Reid: "Get the Carmel kid. Kincaid. I liked him. Care liked him, and she doesn't like anybody."
4. Strickland, not looking up: "We've got another Carmel kid on the list. Mahler. Doug Mahler's boy. His brother's the one who got his face caved in by some psycho in a parking lot, back in '08. Whole county knew. Nobody got charged." Reid: "Jesus." A beat. "Small world." Neither of them has any idea. (Strickland has the rumor and no name for the psycho. Do not let either connect it.)
5. Behind them, in frame for the first time, a whiteboard on an easel, half-turned to the wall. A header in block capitals: **THE SWINE LIST.** Numbers down the side. Strickland uncaps a marker and adds a line while he talks. The camera gets one entry: *"Read 3 — Whitlock's roommate (the Amish one)."*
6. Reid sees him write it. He doesn't laugh. He doesn't say anything either. He goes back to stacking cups. (Not asking is his central act; show it in miniature.)
7. Reid's phone: **DAD.** At 3 a.m. He takes it on the basement stairs. We hear only the Chicago end, a big warm voice with no warmth in it tonight: "You settled? Good. Listen. That porch across the street from you. The limestone one. Find out what they owe."
8. Reid: "…Sure. Why?" The line is already dead. He stands on the stairs with the phone, and the smile, for once, arrives late.

**End block.** `end` with summary: *Move-in day. Five flights with a futon. A roommate who prays for you. Two hours on a fire escape with someone else's girlfriend, and a game with rules.* (Player-safe: mentions nothing from `tag_den`, `cut_saab` or `cut_read` beyond what the player read. No plant is named.)

---

## 4. CARRY-FORWARD (what the pilot hands to E2 and beyond)

| Flag / stat | Set by | Pays |
|---|---|---|
| ★1 branch (`chose('c06_guesses')`) | fire_stairs_1 | E2: which argument they pick back up at the vending machine. E10: which question is truest |
| `citationNeeded`, `historyBanter` | ★1 / branch | The corrections and "citation needed" runners start one episode earlier; factual-question anchor eligibility in E9 |
| `saidHeDid` | c08 | E7: she is the one person who doesn't recalibrate when the rumor goes public, and he knows why |
| `toldTeach` | c09 | E2: she asks, off the record, why he was in a history lecture. E10: "To teach" lands as a second telling, not a first |
| `firstCorrection` | c09 | He keeps the page in his wallet. It falls out in front of Dani in E8 |
| `askedPlanner` | c09b | E6: the Moleskine glimpse reads as an answer |
| `carDoorLie` | c02 / c08 | `wes.exposure`; Isaiah in E8/E10; Hannah, who wrote that story, hears it repeated in E3 |
| `wristLine` / `wristJob` | c03 | Ruth Ann's "so careful" line in E2; how Strickland first hears about "a Briscoe kid" |
| ★2 branch (`chose('c10_texts')`) | briscoe_steps | E2 opening state with Dani (physical already begun, or "my lead," or a slice on a chair). `hannah.bond` for E5's 6 a.m. call, Halloween, Morse |
| `reboundsEarly` | c11 (Isaiah) | E2 cold open plays as day two, not day one |
| `reid.radar` | c09c | E2: how hard Reid recruits him |
| `nora.trust` | c00 | E2: length of Nora's first text |

---

## 5. WORD TARGETS

| Scene | Writer type | Tier | Words |
|---|---|---|---|
| `cold_open` | LEAD-FAMILY | | 1,300 |
| `movein_dock` | LEAD-ROMANCE (comic) | **TIER-1** | 2,300 |
| `room_four` | ENSEMBLE-FAMILY | | 2,000 |
| `cut_odyssey` | CUTAWAY-FAMILY | | 650 |
| `floor_crew` | COMEDY | | 2,200 |
| `cut_read` | CUTAWAY-CAROLINE | | 1,800 |
| `desk_dusk` | LEAD-ROMANCE (comic) | | 1,200 |
| `walk_jordan` | COMEDY / ENSEMBLE | | 900 |
| `zeta_party` | SET-PIECE / ENSEMBLE | | 2,400 |
| `fire_stairs_1` | LEAD-BANTER | **TIER-1** | 2,600 |
| `stairs_politics` / `stairs_history` / `stairs_seam` | LEAD-BANTER | **TIER-1** | 1,950 each (5,850 written) |
| `fire_stairs_2` | LEAD-BANTER | **TIER-1** | 3,000 |
| `walk_home` | ENSEMBLE / LEAD | | 900 |
| `cut_saab` | CUTAWAY-CAROLINE (explicit) | **TIER-1** | 1,800 |
| `briscoe_steps` | LEAD | | 400 |
| `end_dani` / `end_hannah` / `end_neither` | LEAD-ROMANCE / LEAD | | 2,100 / 2,100 / 1,900 (6,100 written) |
| `room_night` | ENSEMBLE | | 650 |
| `tag_den` | CUTAWAY-THRILLER | | 900 |
| **Single path** | | | **≈ 27,000-27,200** |
| **All branches written** | | | **≈ 35,500** (plus ~1,500 of inline option responses) |

**The three TIER-1 assignments** (hardest; senior writers; extra audit pass):
1. **The fire stairs** (`fire_stairs_1`, the three `stairs_*` branches, `fire_stairs_2`): one writer or one tightly paired team for all five, so the voices do not drift across the fork. Canon lines are verbatim. The honk plays on every path. They never touch.
2. **`movein_dock`**: Dani has to arrive whole, and the dock has to be able to hold the E8 breakup.
3. **`cut_saab`**: explicit, joyless without being cruel, Reid likable, and three sealed plants that must read as texture.

---

## 6. AUDIT CHECKLIST FOR THIS EPISODE

- [ ] The knuckle and the watch are shown in `cold_open` and never explained.
- [ ] Canon lines verbatim: the exits line; "No. Do that again…"; the drunk-Zeta line (if chosen); both night-one texts; Isaiah's prayer; "He's very good to me."
- [ ] The honk occurs on all three ★1 branches.
- [ ] Wes and Caroline do not touch. She drinks from his beer and leaves with it.
- [ ] Plants on every path: #1 (with the half-beat), #2 (twice), #4 (both sides), #7 ("Good." on the silence and "He did" options; adjusted on the deflect), #8 part one. No plant is explained. No sister is mentioned by anyone.
- [ ] Reid is likable in all three of his scenes.
- [ ] Ruth Ann is afraid of Wes and kind to him. Only Caroline is unafraid.
- [ ] Nobody at IU learns anything true about Carmel. Strickland has a rumor with no name on it.
- [ ] Every participant in sexual content is 18+ (Wes 18, Dani 18, Caroline 18, Reid 20). No minor (Nora 16, Teddy 11, Imani 14, Joy 10) appears in any sexual or sexualized framing.
- [ ] Real people appear only as news: Kennedy's death on the radio, a TV and a BlackBerry. No invented conduct.
- [ ] Six to ten major choices on any path (ten), two forks, most recent choice undoable, no timed choices.
- [ ] The end-of-episode recap contains nothing the player did not read and nothing from the sealed material.
