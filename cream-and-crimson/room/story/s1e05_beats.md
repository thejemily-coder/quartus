# S1E05 — "FORTY MINUTES" — BEAT SHEET (PLAYER'S PATH)

**SEALED. Writers' room only.** Built on `season1_bible.md` §2, §4, §5, §6, §7 (E5 and its E4/E6 neighbors), §8, §9, §10 (10.A-10.C and the new 10.D); `leads.md` §§1-4 and §10 (10.4, 10.7); `cast_bible.md`; the four canon digests; `save_after_s1e01-04.md`; `DECISIONS.md` (every showrunner section, newest first). Passages marked **[SEALED]** touch leads §10 and must never surface in player-facing text, recaps, dossiers, hints or `log` strings.

**Read before drafting:** `s1e04_canon_digest.md` §0, §3, §4, §5, §6. If this sheet and a digest disagree about what the player read, the digest wins.

**The shape, in one line.** Three days of the best week he has had at Indiana, written at full warmth. Then a body on a landing, written without a single joke that lets anyone off.

---

## 0. EPISODE HEADER

```js
CC.registerEpisode({
  id: 's1e05', season: 1, number: 5,
  title: 'Forty Minutes', subtitle: 'A quarter after one.',
  airDate: '2009-10-06',
  era: { phone: 'iphone3gs', social: 'fb2009' },
  previously: [
    'Move-in day. A futon up five flights. Dani Castellano called you Carmel before she knew your name.',
    'A fire escape behind Zeta Chi. Caroline Whitlock, three guesses, and a game with rules: off the record.',
    { cond: "has('saidHeDid')", text: '"I hope he deserved it." "He did." "Good."' },
    { cond: "has('toldTeach')", text: 'Off the record, you told her what you wanted to be before somebody explained what was sensible.' },
    { cond: "has('noraRingtoneKept')", text: '"Mr. Brightside," set by your sister. "It stays. It\'s a tax."' },
    { cond: "has('hasDesk')", text: 'A contact between your brother and your father: CORRECTIONS DESK. She says good night in the third person. "The desk is closed."' },
    { cond: "has('wesTexted')", text: 'You have texted that number twice. Nine words, then three. It wrote back: "Thank you."' },
    { cond: "has('knowsBlog')", text: 'The Fifth Paper. No byline. Nobody else on earth uses a semicolon like that.' },
    { cond: "f.daniDefined === 'yes'", text: '"Okay, boyfriend. I own your Saturdays."' },
    { cond: "f.e3cole === 'nod'", text: 'Dunn Meadow. A Carmel lanyard behind Zeta\'s table. "Kincaid." "Cole."' },
    { cond: "f.half === 'paid'", text: '"I hate it. I\'m good enough at it to know." A receipt came by text: one half, in full.' },
    { cond: "has('tackKnowsThing')", text: 'A parking garage in Indianapolis. "A sister. My family had a thing." Tack: "You don\'t owe me the rest. I\'ll know it when it walks in."' },
    { cond: "f.kaylee === 'stayed'", text: 'A four-year-old fell asleep on you for two hours and five minutes. Dani timed it.' },
    'Saturday, 9:41 p.m. Caroline Whitlock stood in the lounge doorway for two minutes and left without a sentence. It is in the binder in her handwriting.',
    { cond: "f.daniMahler === 'door'", text: '"Who\'s Mahler." "The worst thing I know about myself has that name on it. I\'m not ready to hand it to you." "You\'ll tell me. \'Cause you\'re gonna get tired carrying it up five flights."' },
    { cond: "f.daniMahler === 'history'", text: '"Who\'s Mahler." You gave her a date and a town and nothing else. She let you.' },
    { cond: "f.daniMahler === 'home'", text: '"Who\'s Mahler." "Somebody from home." She said okay. It was not the good okay.' },
    'Dani does the math every night, like a rosary. Some nights she is here in January.',
    { cond: "f['isaiah.heart'] === 'asked'", text: '"What do you want me to do?" "Let me try out first. Then I\'ll get the echo." You are on the stairs for all of them.' },
    { cond: "f['isaiah.heart'] === 'secret'", text: 'A hand locked on a stair rail at 5:14 a.m. You have told no one.' },
    { cond: "f['isaiah.heart'] === 'jim'", text: 'You called your father about your roommate\'s heart. Isaiah has not forgiven the phone.' },
    { cond: "f['isaiah.heart'] === 'trainer'", text: 'You told a trainer. "Do not make this about you doing it for me."' },
    { cond: "f.numbers === 'told' && f.lot === 'on'", text: 'A rail on North Jordan. You told her what a surveyor\'s clipboard said, and you chose: on the record. "Then it\'s mine."' },
    { cond: "f.numbers === 'told' && f.lot === 'off'", text: 'A rail on North Jordan. You told her what a surveyor\'s clipboard said, off the record. She can\'t use it. She can\'t un-know it.' },
    { cond: "f.e4q === 'wrong'", text: '"What did you get wrong?" "That you were leaving. You stay. It\'s extremely inconvenient."' },
    { cond: "f.lincoln === 'asked'", text: 'You asked the house to take Lincoln, no conditions. It failed by two. "I will still come to the porch. I will be the press."' },
    { cond: "has('lincolnPledged')", text: 'You made your bid conditional on Lincoln\'s. Brick has a word for that.' },
    { cond: "f.teo === 'plan'", text: 'Sixty-one dollars, a ten-key, and a box on a form that says emergency contact: W. Kincaid, Briscoe 4.' },
    { cond: "has('jimPaysTeo')", text: 'Your father paid Teo\'s dues. Teo does not know.' },
    'Bid night. Ten new men on a porch in the wrong color. Across Jordan, the freckled kid from the third floor in a white shirt, and Cole Mahler looking at one person.',
    '"Lineup. Six a.m. Tuesday. Bring a mouthguard."',
    'Somebody in your new house has been talking to the old one across the street.'
  ],
  castIntro: ['owen'],   // bio, player-safe: "Owen Renner. Batesville. Briscoe 3. Folds other people's laundry."
  start: 'cold_open',
  scenes: { /* §4 */ }
})
```
(Assembler: `isaiah.heart` is a dotted flag key; always read it as `f['isaiah.heart']`.)

`cold_open` begins with a silent `set`: clamp `caroline.bond/tension/trust` and `dani.bond/trust` to 10; `wes.temper` = `wes.temperFloor` (0 on this save); `flag.studyGroup` unset; `owen.trust` 0; `case.owen` 0.

---

## 1. HOW THIS SAVE BENDS THE BIBLE'S E5

| Save fact | What it changes here |
|---|---|
| `caroline.bond/tension/trust` all 10 (DECISIONS post-E4: follow the meters) | Five meetings and a thread. She makes the lie in her BlackBerry true (**"Acctg. study grp." becomes an actual study group, Tuesdays**). She tells him the hour her story runs. She sits at a table with his floor. The statement loophole becomes a second, daylight game. **Era-2 dailiness starts a month early; every milestone stays where the bible put it:** §4 row E5 holds (physical: none), no kiss, no word about wanting out, "Kincaid" and never "Wes," and the game itself is *suspended* by her on Friday because she wants it on the record |
| `numbers:'told'`, `lot:'on'` | **The Fifth Paper runs the lot story on Wed Oct 7 (moved up from E6; logged 10.D).** She verifies at the county recorder first, leaves a message for ZX's registered agent, and withholds the one name she has from a single source: her boyfriend's father's. Consequences on both sides of Jordan by Thursday |
| `wesTexted` | The channel is two-way: he answers direct questions, never initiates. ★2 at 6 a.m. is therefore the first time he could *call* that number. On the other roads she asks a direct question at 9:12 and he owes an answer |
| `isaiah.heart:'asked'`; tryout Mon Oct 12 (E4 `sunday_call`) | The tryout is **not** in E5. The bible's "resolved by the E4 choice" becomes a countdown of mornings (six, five, four) and a stairwell at 5:14 on Friday. "I'm on the stairs for all of them" is the promise ★1 puts a price on |
| `dani.trust` 10, `daniMahler:'door'`, `kaylee:'stayed'` | She can say the word she almost said Saturday: **stay.** The scene is the relationship at its happiest. Her only shadow is a phone call from Merrillville |
| `daniKnowsDoorway` | Dani says one kind thing to Caroline's face at the desk on Wednesday. What it costs depends on where Wes looks |
| `lincoln:'asked'` (no bid) | Lincoln is on the sidewalk at 6 a.m., "on the municipality," as the press. He bombs a second time on Wednesday with a table of both casts watching. On Friday he is the one person in the stairwell doorway with a camera, and he does not lift it |
| `teo:'plan'`, `teoPledged` | Teo is in the lineup and in the kitchen: steward, six hours a week. On Friday there are police on Briscoe 4 and Teo has his ID out before anyone asks |
| `tack:'food'`, `tackKnowsThing`, `tack.bond` 6 | Tack eats breakfast in a kitchen with people in it. Friday he arrives with a thermos and one question |
| `e4m10_brick` "Yes." (`brick.interest` 1) | Brick starts the lineup on Wes. "Watch check" enters the house as a joke about a pledge who will not take off his watch |
| `surveyorCard`, E4 `exec_numbers` | "A person present read the client's name off the clipboard." Everyone on the exec knows who that is |
| `wes.exposure` 4 | "Watch check" may be said aloud. Strickland hears "Kincaid" twice in forty-eight hours |
| `whitneyFriend`, `whitney.interest` 2 | Quiet seeding, step three: a tagged photo; a laundry room at 3 a.m.; and she is the last person to see Reid before he knocks. Nothing happens with Wes |
| `hannah.bond` 6 | His hands know what to do because of her. One of four people he can call |
| `otr.played` 4, `rule8:'no'` | Night five is **not** played. `otr.played` stays 4. Rule 8 stays armed |

**Changes to the bible's outline (logged in §10.D).**
- Span: Tue Oct 6, 5:12 a.m. to Fri Oct 9, 12:46 p.m.
- The cold open is the north stairs at 5:12, then Brick's whistle at 6:00: the collision the E4 digest flagged (§6.8) is the scene.
- Owen in the laundry room keeps its Tuesday. His bid card is in Reid's handwriting: *Tell Julie we've got him.*
- The Fifth Paper's lot story runs in E5, not E6.
- A second open-mic bomb for Lincoln (bible: "bombs twice") is Wed Oct 7 and seats both casts at one table.
- Pit Night: phones are collected in a shoebox at nine ("Rule one—" "nobody calls," as a joke). The camera stays on the second-floor hall. Strickland's half of the 2:20 call is never heard.
- Reid **walks** from Briscoe to Read and sits on the steps from about 3:35; Whitney passes him at 3:45; Ruth Ann opens the door at 4:10. He sleeps in the Saab's passenger seat until past noon.
- The Nobel argument is Friday at eleven in the Briscoe 4 lounge, not at Monday chapter (there is no Monday in the span), and it is played as what people do instead of saying the other thing.
- The tag is Friday 12:44 p.m.: he is still in the jeans.

---

## 2. BRANCH MAP

```
ACT ONE   cold_open ─ laundry_owen ─ cut_recorder ─ wells_group
ACT TWO   kitchen_post ─ cut_zeta_wed ─ desk_wed ─ open_mic
ACT THREE stairs_thu ─ dani_a ─ cut_pit_a ─ cut_kasia ─ dani_b
             ★1 (e5c5_stay)   ┌─ stay_five    (he stays; no alarm)        ─┐
                              └─ back_to_four (he goes; he hears a door)  ─┴─ cut_pit_b ─ cut_carry ─ cut_laundry ─ cut_saab
ACT FOUR  stairwell (two openings, one landing)
             ★2 (e5c7_call)   ┌─ six_am_hannah   (twelve minutes)   ─┐
                              ├─ six_am_caroline (the first call)   ├─ floor_morning ─ cut_mass ─ nobel_lounge ─ lot_record ─ tag_thanks ─ END
                              ├─ six_am_jim      (the surgeon voice)│
                              └─ six_am_nobody   (four minutes of water) ─┘
```
Reading order on the page puts `cut_pit_b` **after** the ★1 choice and its short branch scene, so the player chooses with "Need You Now" still in the room and learns what 1:40 was only afterward.

**Who else each fork moves (bible §6.1).**
- **★1:** *Isaiah* (finds Owen alone and climbs a flight to shout for help, with that heart, or finds him with his rebounder beside him); *Dani* (her bed is where he was, and RA Kristen counts one pair of boots at 5:21: `daniWrittenUp`, a mark on the desk girl a week before page 41; or she is clean and he "was where he said he'd be"); *Juice and Tanner* (on the go road Wes half-hears their doors at 3:08 and files it under Thursday).
- **★2:** *Hannah* (comes back into his week at a run; meets Dani; looks at Isaiah for two seconds too long: `hannahSawIsaiah`); *Caroline* (is the first phone call, or files that she wasn't; the plant is delivered live or four hours later); *Jim* (learns his son's hands did something right and says so; `fatherSon` +1); *nobody* (Dani and Isaiah each watch the fade start; `wes.temperFloor` +1).

---

## 3. CHOICE INDEX

| # | id | Scene | Kind | Gist |
|---|---|---|---|---|
| 1 | `e5c1_lineup` | cold_open | **major** | Brick's first lineup |
| 2 | `e5c2_owen` | laundry_owen | **major**, hidden ◆ | A kid who jokes about Thursday |
| m1 | `e5m1_statement` | wells_group | minor | The statement he volunteers |
| 3 | `e5c3_hour` | wells_group | **major**, hidden ◆ | "It runs at six." |
| 4 | `e5c4_colin` | kitchen_post | **major**, hidden ◆ | "A person present." |
| m2 | `e5m2_desk` | desk_wed | minor, hidden ◆ | Where he looks |
| m3 | `e5m3_tag` | open_mic | minor, phone, hidden ◆ | A tagged photograph |
| m4 | `e5m4_stairs` | stairs_thu | minor | "You staying up there tonight?" |
| m5 | `e5m5_want` | dani_a | minor | "Say it out loud." |
| 5 | `e5c5_stay` | dani_b | **major ★ FORK 1**, hidden ◆ | "Stay." |
| m6 | `e5m6_owen` | stairwell | minor | What he says to a boy who can't hear it |
| 6 | `e5c6_isaiah` | stairwell | **major** | A hand on a rail, after |
| 7 | `e5c7_call` | stairwell → six_am_* | **major ★ FORK 2** | Who he calls |
| m7 | `e5m7_tanner` | floor_morning | minor, hidden ◆ | A door at 6:30 |
| 8 | `e5c8_statement` | floor_morning | **major**, hidden ◆ | What goes in the statement |
| m8 | `e5m8_nobel` | nobel_lounge | minor | Premature / earned / ask in ten years |
| 9 | `e5c9_record` | lot_record | **major** | "I want it on the record." |

Nine majors, two forks, eight minors. No timed choices; one-step undo everywhere. **Calling 911 is never a choice.** `wes.temper` peaks at 2 (lineup, option 3) and takes +1 at noon when the story is told back to him; nothing is temper-locked. Tell 1 is written once (Friday, the lounge). **The watch stays on his wrist in every scene** and on Friday he reads a pulse off its second hand.

---

## 4. SCENE-BY-SCENE

### ACT ONE — LINEUP (Tue Oct 6)

#### `cold_open` — "Mouthguard"
**Location:** Briscoe north stairs; the SRSC; the Lambda Nu lawn · **Time:** Tue Oct 6 · 5:12 AM to 6:40 AM · **POV:** wes · **Target:** 1,400
**Purpose.** Wes in motion between two promises. Pledgeship as comedy, with one thing in it that is not funny. The watch gets a nickname.
**Beats.**
1. 5:12. The stairs. Breath showing. Isaiah, ball in the left hand, a tap per landing. "Six mornings." He says the number the way other people say grace. The third-floor landing is a landing: a fire door, a window over the lot, a radiator. **Give it three plain sentences and no weight.** The camera has to know this place before Friday.
2. SRSC, thirty-three minutes. Wes counts makes. At 5:45 he hands the ball back. "Go get yelled at, frat boy. I'll count my own." Isaiah, sunny: "You run like a catcher. Like you're carrying the gear."
3. He runs North Jordan. 5:58. Ten pledges on a wet lawn in whatever they slept in. **Sully** in shorts, the knee already taped. **Teo**, hands at his sides, standing exactly as tall as the man next to him and no taller. Two new men, named once each: **Gabe Ostrowski†** (South Bend, philosophy, asks whether the whistle is "a speech act") and **Dell Fairbanks†** (Linton, has never been yelled at and is thrilled). On the public sidewalk, eleven inches off the property line, **Lincoln**, notebook open: "I am on the municipality." Brick: "You're on my nerves." "This is also public."
4. **Tack** on the porch in his chair with the thermos, not part of it, watching the street. Herman B still in Jim Kincaid's tie.
5. **Brick.** Whistle, backward cap, a clipboard he does not need. He loves this; write that he loves it. The rules: a pledge is never late, never alone, never dry (he means the dishes). A mouthguard inspection that is a joke until Dell produces an actual mouthguard. "Phones in the bucket. Jewelry off." Nine boys comply. **Wes's hands do not go to his wrist.** He had not decided anything; the watch is simply on. "Kincaid. Jewelry." "It stays on, sir." Brick comes down the line to look at it: a steel Hamilton, hand-wound, older than both of them. "It *stays on.*" "Yes, sir." A pause in which Brick decides this is funnier than it is a problem. To the lawn, like a drill call: **"Watch check!"** The line laughs. Rhett, from an upstairs window, repeats it into a coffee cup. It is the house's newest joke by Wednesday. (Leads §1.9: the phrase exists by October. This is where it starts, and nobody on the lawn knows what it will come to mean. Tack does not laugh. He looks at the watch, and then at the cap in his own lap.)
6. Push-ups by the count. Sully's knee goes on nine and he keeps his face the same. Brick sees it and starts the count over "for the class," which means for Sully. **Choice `e5c1_lineup`.**
7. Out: 6:40, wet to the elbow, Brick's parting line: "Barn's in a month. Nobody's ready. That's the point of a barn." Lincoln, falling in beside the three from Briscoe: "I have written: *NO LAUGH (one exception: watch).* What is funny about the watch?" "Nothing." "This is what I wrote."
Title cards: CREAM & CRIMSON / Forty Minutes.

**Choice `e5c1_lineup` (major).** Prompt: *Brick has started the count over. Sully is on one arm.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Do the push-ups. All of them. Eyes on the grass. | Take it | `lambda.standing` +1, flag `e5lineup:'took'` | Brick, moving on: "There he is. Boring. I love boring." Sully finishes last and grins about it. Tack nods once at nobody |
| Go slow. Go so slow that the count has to wait for him, and Sully gets his breath behind it. | Cover | `sully.bond` +2, `brick.interest` +1, flag `e5lineup:'covered'` | Brick knows exactly what he is looking at. "You carrying him, Kincaid?" "I'm slow, sir." "You ran here." Sully, afterward, not joking for one second: "Don't do that again. ...Do it Thursday." |
| Stop. Come up to his knees. Pleasantly: "I'm sorry, could you say that again for me?" | Push back | `wes.temper` +2, `brick.interest` +2, `lambda.standing` −1, flag `e5lineup:'again'` | The lawn hears his voice go a fifth lower and lose its contractions. He has stopped moving. Brick looks at him for a long count and smiles the wrong smile. "There it is. I knew there was a floor under there." From the porch, Tack, not loud: **"Catcher. Count for him. Out loud."** A job. He counts. (Tells 1 and 2 only. Teo's hands go into his own pockets.) |
`log`: "Tuesday, six a.m. A lawn on North Jordan."
**Needle-drops.** Kirk Franklin, tinny, one earbud; then only the whistle.
**Audit hooks.** Brick is funny and means it; nothing here is injury. The watch never leaves his wrist. "Watch check" is said as a joke. Lincoln stays off the property. No one mentions Zeta.

---

#### `laundry_owen` — "Batesville" · **TIER-1** (plant #16; the boy before the landing)
**Location:** Briscoe basement laundry room · **Time:** Tue Oct 6 · 4:40 PM · **POV:** wes · **Target:** 1,300
**Purpose.** The player has to like Owen Renner in thirteen hundred words and has to hear the word *Library* as a joke. Humor, entirely. No dread in the prose. The dread is the player's job later.
**Beats.**
1. Wes with a week of lineup clothes. Every machine full. On the folding table a freckled kid in a white undershirt is folding a stranger's laundry out of a finished dryer, into squares, "so I can have the dryer and they can't be mad." He folds a bra with the gravity of a flag detail. "My mom works at the casket company. You learn to be respectful of what people leave."
2. Names. **Owen Renner**, Batesville, third floor, "the room with the whiteboard that says *QUARANTINE*": his roommate went home to Seymour on Sunday with the flu, per the university's stay-home rule, "so I've got a single till he stops being a biohazard." He knows Wes as "Juice's floor. The one who doesn't take the watch off. It's already across the street, sorry."
3. The house. He is pledging Zeta because his father did. He says it plainly, the way you say what your last name is. His father died when Owen was fourteen ("his heart; he was mowing"). In Owen's closet upstairs is the pledge paddle, and he is not sure whether you are supposed to bring a dead man's paddle to a house or leave it home. **The bid card,** out of his back pocket, soft from being carried since Monday: hunter-green ink, Reid's large hand. *Tell Julie we've got him.* "He looked up my mom's name. Who does that?" Wes has shaken that hand. He thinks: a good guy does that. (He is right. Leave it right.)
4. **Plant #16.** "They gave me my dad's number. Fourteen. That's a thing they do for legacies; I think it's nice. And Thursday we've got *Library hours.*" He does the air quotes with a sock on one hand. "Up to the Library, nine sharp. Wes. I have been in every room of that house. There is not one book. There's a *Maxim* in the upstairs bathroom and it's from March." He laughs at his own joke, a real one, high and unembarrassed. **Wes laughs too.** That is the laugh line; it lands; move on.
5. A beat of who he is: he asks Wes what Lambda Nu's lineup was like and listens to the answer. He asks whether it is true about the dog and the tie. He offers half a bag of dryer-warm socks to a girl who came down with wet hands. He says "yes ma'am" to her and she is nineteen.
6. Under the joke, once, lightly: "Juice says Thursday's just study table and then a thing. He says don't eat a lot. He said it like a doctor." He shrugs. "I figure everybody's dad did it." **Choice `e5c2_owen`.**
7. Out: Owen gets his dryer. He holds up the sock-hand: "Kincaid. If I come back with a library card I'm framing it."

**Choice `e5c2_owen` (major, hidden ◆).** Prompt: *He's eighteen and he thinks it's nice.*
| Option | Tag | fx | Result | Friday |
|---|---|---|---|---|
| "You know you can quit. Any day. It doesn't un-make him your dad." | Truth | `owen.trust` +1, flag `owen:'quit'` | Owen, kindly, as if Wes were the younger one: "I can't quit, man. It's the one thing of his I get to *do.*" He isn't offended. He folds another shirt | Wes hears his own sentence on the landing, and the answer |
| "Bring back the *Maxim.* That's a primary source." | Joke | `owen.trust` +1, flag `owen:'joke'` | The honest-to-God high laugh again. "Citation needed." (Everybody on Jordan has the phrase by now. Wes does not enjoy hearing it from someone else, and notes that he doesn't) | He remembers the laugh |
| Tear the top off the dryer-sheet box and write on it: *KINCAID, 4 North. If anything.* | Offer | `owen.trust` +2, flag `owen:'room'` | "If anything what?" "If you lock yourself out. If you need a ride. Anything." Owen reads it like a document and puts it in his back pocket with the card. "That's—okay. Thanks. Nobody's said that here yet." | **A paramedic turns out Owen's pockets for ID. A bid card. A square of cardboard in Wes's handwriting.** It was one floor up the whole time |
`log`: "Met a kid from Batesville in the laundry room."
**Audit hooks.** [SEALED] "The Library" is frat color, said once by Owen and never glossed; nobody reacts; the room is not described. Owen is 18 and is never drunk on the page in this scene. "Fourteen" is said aloud so that XIV reads on Friday. Batesville Casket is a real employer named neutrally. No foreshadowing sentence in the narration.

---

#### `cut_recorder` — "Instrument Number" (cutaway)
**Location:** Monroe County Recorder's office, the courthouse square · **Time:** Tue Oct 6 · 2:50 PM · **POV:** caroline · **Target:** 650
**Purpose.** Her first real reporting, and she is happy doing it. One thing the player wants to tell Wes; one thing they're glad he can't see.
**Beats.**
1. A counter, a ledger of instrument numbers, a clerk named **Mrs. Pruett†** who has been asked for mortgages by title men for thirty years and never by an eighteen-year-old in pearls. Caroline has a legal pad with two columns copied from Sunday: *SAW* and *WAS TOLD*. She is here to move things from the second column to the first, or to leave them out.
2. She finds it: a 2006 mortgage, ZX Housing Corp. of Indiana, $1,340,000, recorded, stamped. A dollar a page. She pays in quarters like a person feeding a meter and feels, to her alarm, **joy** (the wish-they-could-tell-him: nobody has ever seen her this unguarded, and it is over a photocopy).
3. On the pay phone outside, because a BlackBerry has a name on it: a message for ZX's registered agent, an attorney on the square. "This is a reporter with *The Fifth Paper.* I'm calling about the corporation's interest in a lot on North Jordan." She gives a Gmail address, not a number. (He will call a twenty-two-year-old in Noblesville fleece before five.)
4. The glad-he-can't-see: at the Scholars Inn bakery counter she writes the paragraph with the partner in it. **Halloran Development.** She looks at the name in her own handwriting for the length of a cup of coffee. One source, and he was told it. She strikes it and writes: *a development partner this paper could not confirm.* It is correct practice. She knows that is not the only reason, and she writes the minute in the margin (3:41), the way she does when she is lying.
5. Reid, by text: "where r u. dad still hasn't called." / "The courthouse. A class thing." / "nerd. dinner?" / "Thursday I'm with Kasia. Tonight I have study group." It is the first time the last sentence has been about to be true.
**Audit hooks.** [SEALED-aware] nothing about why this house; she is a reporter with a public record. She does not say sorry, need, or "I don't know." The registered agent is unnamed. No real attorney, firm or official.

---

#### `wells_group` — "Study Group" · **TIER-1** (Wes and Caroline, 1 of 5)
**Location:** Wells Library, a fourth-floor group study room with a whiteboard and a door that doesn't latch · **Time:** Tue Oct 6 · 8:30 PM to 11:05 PM · **POV:** wes · **Target:** 1,800
**Purpose.** The meters, followed. She has found an excuse and it is airtight: she has been telling her mother about a study group for five weeks, and she would like to stop lying, "not by telling her. By making it true." Two and a half hours at one table, shoulder room apart, doing actual accounting. The funniest scene in the episode.
**Beats.**
1. The text that summons him (4:58 PM, CORRECTIONS DESK): *"Correction: A study group previously reported to Lake Forest as meeting 'regularly' has never met. It will convene at 8:30, Wells, fourth floor. Attendance is not optional for its other member. Bring the 81."* It is a direct statement, not a question; he cannot answer it; he goes.
2. She is there first with five newspapers, the textbook, two pencils sharpened to the same length, and a room reserved under **"Kincaid, W."** ("I'm not putting my name on a clipboard in this building. You, on the other hand, are a matter of public record.") She is in the wax jacket again. The camel coat is not mentioned.
3. **They study.** She is brutally good at it and teaches the way she interviews, three questions deep. He is better than an 81 when someone makes him say why. Deferred revenue as "a promise you've been paid for." Him: "That's most of Carmel." The honk, and for the first time **she does not cover it.** It goes off in a study room like a goose in a cathedral; a boy in the next room knocks on the wall. She looks at her own hand, which stayed on the table. "Hm." (He files it: *she let that one out.*)
4. **Nobel week.** She follows it "like a bracket." Physics went this morning to the men who built the sensor in every digital camera: "Lincoln should send a card." Chemistry tomorrow, literature Thursday, "and Friday is Peace, which will go to a dissident nobody in this building can pronounce, and I will pretend I'd heard of her." He: "You'll have heard of her by 5:05." "Obviously."
5. **The second game.** He tries it, because it is night: "It's night." "It's a library. This building has a catalog, Kincaid; everything in it is on the record. You invoked that phrase in here once and I've regretted the precedent." So the game is not played. But rule four has a hole they both know about, and at 9:50 she uses it on purpose, looking at a balance sheet: **"Statement. My mother brought the coat. I didn't choose it."** He waits. That is all. **Choice `e5m1_statement`** (he pays one back). By the end there are terms, spoken as if drafting a treaty: one each, per sitting; a statement can't be answered, only received; **"and you don't get to look at me while I say mine."** "Why not?" "That's a question."
6. **Thursday.** She proposes the group meet Tuesdays and Thursdays. "Thursday's taken." "By?" "By Thursday." A half-second. Her cheek goes in. "Tuesdays, then. I'll inform Lake Forest." (She will spend Thursday with Kasia. He does not know she has just arranged that in her head.)
7. **The hour.** 10:50, packing up, in the tone of a weather report: "It runs tomorrow. Six a.m. I'm telling you the hour. I'm not telling you anything else, and I'm not asking." She has her eyes on the pencil case. He understands this is the most open thing she has done: nobody has ever been told when. **Choice `e5c3_hour`.**
8. Out. The door that doesn't latch. She knocks twice on the frame: "Kincaid." He knocks on the whiteboard: "Whitlock." They leave by different stairs, on her instruction, four minutes apart.
9. Text, 11:57 PM: *"Correction: This desk told a parent in September that Mr. Kincaid was 'weak on accruals.' He is, in fact, weak on nothing but confidence. The study group regrets the libel. The desk is closed."*

**Choice `e5m1_statement` (minor).** Prompt: *One each. She can't answer it.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "Statement. My dad looks at my hand at every dinner. He's never said a word about it." | The hand | `caroline.trust` +1 (cap), flag `stmt:'hand'` | She does not look up. The pencil does not move for four seconds. "Received." He has not broken his own rule; he has walked around it. She notices, and so does he |
| "Statement. I've been to one meeting of that seminar where I wasn't the first one there." | Want | `wes.want` +1, flag `stmt:'seminar'` | "That's the first thing you've told me that you were proud of. You said it like a confession." "You don't get to answer." "That wasn't an answer. That was a correction." |
| "Statement. There's a person upstairs from me who thinks I'm easy to know." | Dani | `caroline.tension` +1 (cap), flag `stmt:'dani'` | The cheek. Level: "Received." Then, to the textbook, a degree too crisp: "Chapter six. You're allocating overhead as if you'd never met any." (The leak, covered inside two seconds. He reads it. She'd deny it.) |

**Choice `e5c3_hour` (major, hidden ◆).** Prompt: *"It runs tomorrow. Six a.m."*
| Option | Tag | fx | Result |
|---|---|---|---|
| "Okay." | The I-heard-you one | `caroline.trust` +1 (cap), flag `e5hour:'okay'` | "Which okay is that?" "The one where it's yours." She closes the pencil case. "…I had a speech ready for the other ones." "I know. Save it." |
| "Can it wait a week? There are people in that house who'll pay for it." | Ask | `caroline.trust` −2, `lot.odds` 0, flag `e5hour:'hold'` | She is very polite. "You gave it to me on the record. You chose that, on a porch, and I read it back to you." Then, not politely, quietly: "Everyone I know asks me to hold things. I had you down as the exception." It runs at six |
| "Let me read it first." | Read | `caroline.trust` −1, flag `e5hour:'read'` | "No source reads copy, Kincaid. Not even a good one." A beat; she softens it by a quarter-inch: "You'll read it at 6:01 like the public. I'd like to know what the public thinks." |
`log`: "A study group met for the first time."
**Needle-drops.** None. The HVAC; a boy knocking on a wall.
**Audit hooks.** **No touch** (elbows on one table, a textbook between). No "off the record" is completed: `otr.played` stays 4. Statements are small: nothing about wanting out of anything, nothing about Reid's worth, no sister. "Kincaid" only. A real laugh; one uncovered honk. She initiates the text; he does not text first. Physics prize: announced Tue Oct 6 (CCD sensor and fiber optics; name no laureate).

---

### ACT TWO — THE ASSEMBLAGE (Wed Oct 7)

#### `kitchen_post` — "A Person Present"
**Location:** Lambda Nu kitchen · **Time:** Wed Oct 7 · 6:50 AM to 7:40 AM · **POV:** wes · **Target:** 1,300
**Purpose.** The floor crew's morning as a house. The story lands. Wes is asked nothing and has to decide whether to answer anyway.
**Beats.**
1. After lineup two (a paragraph: Brick teaches the class the house's one song, badly, and makes Gabe conduct). **Teo's first morning as kitchen steward.** He has re-shelved the walk-in by date and written a dish rota in block capitals with every brother's name spelled right. He runs a kitchen the way his mother runs one; do not say that; show a towel folded over the oven door at exactly the midpoint. **Sully** scrubbing the baptismal-font chili pot with his whole arm inside it. **Tack** at the counter eating eggs, standing, in front of five people. Nobody remarks on it. The radio over the sink says it is eight years today since the first strikes in Afghanistan; Tack reaches up without looking and finds Dwight Yoakam instead.
2. 7:02. **Rhett**, in a robe, carrying a laptop like a tray: "Gentlemen. We are *literature.*" The Fifth Paper, posted 6:00 a.m.: ***"Fraternity Covets Neighbor's Porch; Survey Says."*** He reads it aloud in a newsreel voice and stops doing the voice by paragraph two. What it has: ZX Housing Corp. of Indiana; a survey of this lot on Sep 17; "a person present read the client's name off the surveyor's clipboard"; a 2006 mortgage of $1,340,000, with the county's instrument number; "a development partner this paper could not confirm"; the registered agent "did not return a message." Last line: *"This paper has been told more than it can print. It prints what it can prove."*
3. The kitchen. Sully: "We're in the *paper.* Is that good? Carmel, is that good?" Teo, low: "They'd take a house?" **Drew**, in the doorway with a mug, reading over Rhett's shoulder with his lips moving on the instrument number: "That's the recorder. That's public; anyone could pull it. The survey isn't." **Brick** says nothing at all and rinses a clean cup. (He is the mole. Write only that he is quiet, and that for Brick quiet is new.)
4. **Colin** comes down the back stairs in a bicycle clip with the page already printed. He reads the clipboard sentence once, aloud, and does not look at anyone. "A person present. I count one person present who could read." He sets the page on the counter by Tack's plate. He does not ask. **Choice `e5c4_colin`.**
5. Tack, to his eggs, whichever way it goes: "Paper didn't get one thing wrong. I'd be more worried if it had."
6. Out: Naveen in the Briscoe 4 group, 7:31: *"the semicolon person is back and she has DEEDS."* Tanner: "who is this guy." Juice: "can't talk. study table tmrw. reid says bring nothing." Wes notices that he read the name it left out before he read anything else. (One sentence. She kept a name off a page, and it was not his to ask why.)

**Choice `e5c4_colin` (major, hidden ◆).** Prompt: *He hasn't asked.*
| Option | Tag | fx | Result |
|---|---|---|---|
| "It was me. On the record. I chose that." | Own it | `colin.bond` +1, `lambda.standing` −1, flag `colin:'owned'` | A long look. "Did the writer get anything wrong?" "No." "Then I am in the appalling position of a historian who has been accurately quoted." To the room: "Mr. Kincaid has a source's conscience. We'll discuss whether that's a virtue on Monday." Drew breathes out. Brick looks at Wes for the first time that morning |
| "She had the yard. I told her what I saw in the yard." | Curate | `colin.bond` −1, flag `colin:'yard'` | True, and less than true: the line about being *told more than it can print* is still on the counter. Colin: "You saw a clipboard. Somebody *told* this person the rest." His eyes go, without his meaning them to, to Drew. Wes watches a man get looked at for something Wes did |
| Say nothing. Dry the pot. | Silence | `wes.temperFloor` +1, flag `colin:'silent'`, flag `drewSuspected` | "I see. You give Brick one word and me none." Colin takes the page back upstairs. Rhett, to Drew, lightly, and it is not light: "Your dad still on that email list, Lindquist?" |
`log`: "A page on a kitchen counter."
**Carry.** On every option Brick knows by 7:40 that the freshman with the watch is the paper's source (`stricklandKnowsSource` is set silently in `cut_zeta_wed`).
**Audit hooks.** Nobody says who writes The Fifth Paper; Wes volunteers no name. The Lambda Nu arrears figure is **not** in the post (she never had it). Afghanistan anniversary: Oct 7, 2001. Teo's mother is not mentioned.

---

#### `cut_zeta_wed` — "Study Aids" (cutaway)
**Location:** Zeta Chi: the Den; the second-floor landing · **Time:** Wed Oct 7 · 4:10 PM · **POV:** juice · **Target:** 1,000
**Purpose.** The pledge class as people, the day before. Who is kind to whom. Why the president will be out on Thursday.
**Beats.**
1. Juice at the Den table with orgo flashcards and the clear-front pencil case. He does the math out loud: nine pledges, a "dry study table" until midnight, a chem exam Monday. **Reid** drops into the next chair like a man sitting down in a meeting he's late for: gray under the sunburn, hand on Juice's shoulder. "Jason. Thursday's a long one. Can you keep my guys awake? On the house, obviously; I'll square it." He asks the way he asks everything, as a favor between friends. Juice does the expected value and says yes. (Do not name what is in the case.)
2. **Owen and Cole.** Owen can't tie the hunter-green tie for Thursday; his father would have taught him. **Cole Mahler does it for him,** standing behind him at the trophy-case glass, efficient, unsmiling: "My brother taught me. Half-Windsor. Don't look down." Then, lower: "Eat something Thursday. Whatever Park told you. Eat." It is the first decent thing the player has seen Cole do and he does it like a chore.
3. **Tanner** asks Reid if the thing on the internet about the house is true. Reid: "It's a blog, big man. Some journalism dork with a library card." (His girlfriend. Leave the irony alone.)
4. **Strickland** on the landing with a printout, a man from the alumni board on his BlackBerry Bold, the flag pin. Juice hears halves: "…the agent called me at four-fifty yesterday, so somebody phoned him *before* it ran. …No, sir. Thursday's fine. Nick's, eight. I'll bring the file." He comes down and stops at Reid. "I'm out tomorrow night. Board wants to be walked through it in person. You've got Library hours. Numbers are on my door." A hand on Reid's shoulder, measuring. "Light touch. It's a study table." "Got it." Then, conversationally, to the room: "Does anyone know a Lambda Nu pledge named Kincaid?" Cole's pitcher stops. Tanner: "He's on my floor. He's a good dude." Strickland: "I'm sure he is."
5. **Jimmy Calloway** on the window seat with a novel, one finger in it. He has heard all of it. He looks at Owen's tie and then at Reid, and says the true thing as a joke: "Light touch. Like a piano mover."
6. Out: Juice writes *XIV?* in the margin of a flashcard, because he saw the list on the door, and does not know what the numbers are for. "Fourteen what," he says to nobody.
**Needle-drops.** Sinatra, "Summer Wind," through Strickland's open door: he is selling.
**Phone/social.** None.
**Audit hooks.** [SEALED] "Library hours" is said once, administratively. No one describes the room. The drug is unnamed. Reid is likable and tired. Strickland knows a name and nothing else. Jimmy's orientation is not touched. The camera goes no farther than the second-floor landing and does not look down the hall.

---

#### `desk_wed` — "Trevor" · **TIER-1** (Wes and Caroline, 2 of 5; Dani)
**Location:** Briscoe Center Desk · **Time:** Wed Oct 7 · 8:40 PM · **POV:** wes · **Target:** 900
**Purpose.** Dani at her happiest and funniest. The binder as a bit, again, with a new name in it. Two women who like each other and one sentence that is kind.
**Beats.**
1. Slice number five from the Union. Dani has an A-minus on a mock-trial cross and wants the minus explained to her by God personally. She is doing the midweek pre-audit because **Trevor†**, the overnight clerk, "copies names off IDs like he's being charged by the letter, plays Halo in the back from two to six, and has never once made a guest write their own name. Monday I fix Trevor's pages. I am Trevor's *editor.*" The elevator has an OUT OF ORDER sign in Trevor's handwriting, one R.
2. Thursday. She says it to the binder. "Jess is gone at four tomorrow. No Friday classes and a boyfriend in Valpo. I'm not saying a word that starts with S and ends in leepover. I'm saying Thursday. Wear the gray one."
3. **Caroline,** through the front doors with **Kasia** (hood up, a dead Sidekick in her fist like a stone) and **Ruth Ann** (who has never been to a comedy show and has dressed for church). They are collecting Lincoln and the floor for the open mic; Caroline is "the Ambassador's" guest and intends to be signed in correctly this time. She writes it herself, tiny, and adds the time before Dani can.
4. **Dani, looking at Saturday's line and then at the person who wrote it,** easily, with no knife in it at all: "Hey. You came up Saturday. You should've stayed. That kid would've lost her mind over your necklace." Half a second in which Caroline understands that she was discussed. Her eyes go to Wes. **Choice `e5m2_desk`.** Then the finished face, and something real under it: "She told me her whole name. I've been outranked by fewer syllables." Dani laughs. "You talk like a hostage video. I say that with love now." "I know you do. It's most alarming."
5. Kasia, to Dani, first words: "Is that a sign-in book? For a *dorm?*" "I don't care if you're the Pope." "I'm from Kokomo." "Then you sign twice." They are friends by the door.
6. Out: nine people in a loose herd down Fee Lane. Caroline at the front with Lincoln's arm formally offered and formally taken. Dani's hand in Wes's back pocket.

**Choice `e5m2_desk` (minor, hidden ◆).** Prompt: *She's looking at you. She knows you told.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Hold her eye. One small nod: *yes, I did.* | Own it | `caroline.trust` 0, flag `deskOwned` | She files it as an answer to a direct question. On the walk, sideways: "She asked you who it was." "She asked." "And you answer those." "I answer those." "…Noted." |
| Look at the binder. | Away | `caroline.trust` −1 | She covers before he has finished looking away. She does not bring it up on the walk, which is how he knows |
| "For the record, the kid outranks all of us." | Joke | `caroline.trust` −1, `dani.bond` 0 | Dani laughs. Caroline does the silver laugh, the social one. He has not heard that one aimed at him since August |
**Audit hooks.** Dani is not jealous and not strategic; it is a kindness. Caroline is not unkind to or about Dani. Neither Wes nor Caroline refers to 9:41 with each other. The overnight clerk's habits are comedy here and evidence later; **nobody says so.** The elevator is out from tonight.

---

#### `open_mic` — "No Laugh (Two Exceptions)" · **TIER-1** (Wes and Caroline, 3 of 5; both casts)
**Location:** an upstairs comedy room on Walnut, unnamed (brick wall, a stool, a two-item menu) · **Time:** Wed Oct 7 · 9:30 PM to 11:15 PM · **POV:** wes · **Target:** 1,500
**Purpose.** The episode's last uncomplicated room. His floor and her girls at one table. Lincoln's second bomb. One exchange at a rail about a name.
**Beats.**
1. The table: Wes, Dani (on his arm, feet on his chair rung), Teo, Sully, Naveen (Flip camera, "for the record"), Tanner (late from Zeta, tie in his pocket), Kasia, Ruth Ann, Caroline at the far corner with her chair turned to see the stage and, incidentally, the table. Isaiah has his nine o'clock. Juice has flashcards.
2. **Lincoln, fourth on the list.** New material: "I applied to join a club. The club voted. In America this is called *democracy.* In my country we have a different word, which is also *no.*" Nothing. He does the pause that killed for a four-year-old. Nothing. Then **Kasia** laughs, alone, in the wrong place, at the word "moose"; and four seconds after the closing line, **Ruth Ann** laughs, having worked it out. Two laughs, one table, both by accident. Lincoln, into the microphone: "Thank you. You have been an audience." He sits down and writes: *NO LAUGH (2 exceptions: investigate).* He is all right. He is also not all right, for the length of a Sprite; **Teo moves his chair six inches toward him and says nothing.** (That's the scene's heart: a boy who wasn't voted in, at a table that showed up.)
3. **Ruth Ann and Wes.** She is afraid of him and has decided to be polite about it. She asks the only kind of question she trusts: "Your watch. Is it wound by hand? My grandfather's is." "Twenty turns. Mornings." "His is at night." "Then his is right at breakfast and wrong at supper." She thinks about this and smiles for real. (`ruthann.bond` +1. A factual question, asked by a careful person. Remember it.)
4. **Dani and Kasia** discover they both say the thing. Kasia shows her the Sidekick's spinning screen: "It lost everybody. I'm keeping it charged. People online say don't let it die, there might be stuff still in it." Dani, the desk girl: "I got a binder. Paper. Nobody's ever lost my people." Kasia: "My grandmother's in this." Dani stops being funny. "Then you keep it plugged in and you don't let anybody tell you it's stupid."
5. **The rail.** Wes at the back getting waters; Caroline beside him with a dollar folded lengthwise, facing the stage. Public width. He: "You left a name out." "I left out what I couldn't stand behind with paper. I had one source for that name, and at the time he was a rushee." "He's a pledge." "The desk has corrected that." A comic is dying onstage; they both watch him with great attention. "Statement," he says. "I noticed which name." "Statement. I know you did." She takes her water. "That's two. We've overdrawn the sitting." **Nothing is asked. Nothing is explained.** It is the most honest exchange they have had and it has no content.
6. **The leak, small.** Back at the table Dani kisses him, quick, mid-sentence, because he said something that deserved it. Caroline is watching the stage with a thoroughness the stage has not earned. He reads it. She would deny it. (One. Do not underline it.)
7. Naveen's photo goes up from the table before they have paid: nine people, one flash, Caroline at the corner laughing at Kasia. Tagged. **Choice `e5m3_tag`.**
8. Out: Kirkwood, cold. Caroline peels off south with her two toward Read and Collins. At the corner, across the width of the sidewalk: "Kincaid." He knocks twice on a parking meter. "Whitlock." Dani, in his jacket pocket up to the wrist: "You two have a *knock?*" "It's a citation style." "…I'm gonna allow it. It's so stupid I'm gonna allow it."
9. Text, 11:58 PM: *"Correction: An entertainer was described this evening as having 'bombed.' He drew two laughs from a table of nine, a rate of 22 percent, which exceeds the U.S. Senate's. The desk is closed."*

**Choice `e5m3_tag` (minor, phone, hidden ◆).** Prompt: *Naveen Krishnamurthy tagged you in a photo.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Leave it. | Leave | `whitney.interest` +1 | By 1 a.m. it has a like from Whitney Blanton and, for eleven minutes, one from Reid Halloran |
| Untag himself. | Untag | `wes.want` −1, flag `untagged` | Dani notices by morning. "You untagged. From a picture of *me.*" "From a picture of nine people." "Uh-huh." (`dani.trust` −1.) Whitney notices who is missing from a photo he is plainly in |
| Comment: "22 percent. STRONG AUDIENCE." | Comment | `lincoln.bond` +1, `whitney.interest` +1 | Lincoln likes it within the minute. So, at 12:04, does CORRECTIONS DESK's owner, from an account he is not friends with, which is how he learns the photo's privacy settings |
**Needle-drops.** Phoenix, "Lisztomania," on the house speakers before the first comic.
**Audit hooks.** The club is unnamed and the night is unverified. No alcohol is served to the table. No touch between Wes and Caroline; she is at the far corner. Sidekick: by Oct 6 the company had admitted data was likely lost; "keep it charged" is forum lore (flagged §9). Whitney is not present. Wes and Caroline are still not Facebook friends.

---

### ACT THREE — LIBRARY HOURS (Thu Oct 8 – Fri Oct 9, 4:40 AM)

**The braid.** Seven scenes cross-cut two rooms the player loves and one hallway. **Rule of the act: the joy is not undercut from inside.** Nothing in the Dani scenes knows what is across campus. Nothing in the hallway scenes is exciting. The cutting does the work; the prose in each room stays loyal to that room. After 1:15 a.m. there is no music anywhere in the episode.

#### `stairs_thu` — "Four Mornings"
**Location:** north stairs; SRSC · **Time:** Thu Oct 8 · 5:12 AM · **POV:** wes · **Target:** 650
**Purpose.** Isaiah's scene. The promise restated the morning before it is priced.
**Beats.**
1. "Four mornings." The landing, the ball, the tap. Isaiah's color is good today and Wes hates that he knows what good looks like.
2. On the baseline, between racks: Reggie Booker called last night from the bus barn to say he has put in for Monday off, "to be by the phone. He don't know it's a list on a door. He thinks somebody *calls.*" Isaiah laughs, and then doesn't. "He told the whole number eight I'm trying out. He told *passengers.*" He makes eleven in a row and talks through all of them: Hysteria is a week from tomorrow; he has decided which sock goes on first.
3. The echo, his way: "Tuesday. I made the appointment. Tuesday at ten, the day after. I said I'd tell you the day." "You did." "Don't make a face. It's a picture of a heart. They do 'em for babies."
4. Leaving, bright as ever: "You staying up there tonight? Fifth floor? Thursday?" **Choice `e5m4_stairs`.**
**Choice `e5m4_stairs` (minor).**
| Option | Tag | fx | Result |
|---|---|---|---|
| "I'll be on the stairs at five-twelve." | Word | flag `saidStairs` | "I ain't your alarm clock, Wes. But all right." (He never says *promise*. Isaiah hears one anyway) |
| "I don't know yet." | Truth | — | "That's a yes with a tie on." |
| "Would it be all right if I wasn't, one time?" | Ask | `isaiah.bond` +1, `wes.asks` 0, flag `askedOff` | Isaiah thinks. "It'd be all right. I'd rather you were. Both of those." (On the stay road this softens `isaiah.bond` −1 to 0) |
**Audit hooks.** Tryout Mon Oct 12; echo Tue Oct 13, 10 a.m. (new, logged). No diagnosis. No real coach or staff named beyond "Coach."

---

#### `dani_a` — "The Gray One" · **TIER-1** (the romance scene, part one; heat 5)
**Location:** Briscoe 5, Dani's room · **Time:** Thu Oct 8 · 9:35 PM to 11:40 PM · **POV:** wes · **Target:** 1,500
**Function (bible §4.1).** Joy as dramatic irony. The most explicit scene yet, and the happiest. Forty-three days in, his carefulness has loosened to almost nothing with her; what's left of it is a habit she steps over. **Dramatized door to door; no summary as primary intimacy; plain anatomical words; no permission ritual; the watch stays on.** Ages on the page once (both eighteen; she has been since March, he since the spring before).
**Beats.**
1. **The shadow, from outside.** He comes up the stairs (elevator's out) and hears her through the door on the Razr with Gina: "He wore the tie? ...Twice? Okay. Okay. Tell Ma I said don't ask him at dinner. Tell Little Ray I said he's a rat." She opens the door already putting it away. "My dad drove to Warsaw again. In a tie. Nobody knows what he said." A breath. She sets the Razr face-down on the desk. "No clock. No Region. Get in here." (That is all of it. She reports it like weather and closes the window.)
2. **Jokes first, as always.** Jess's side of the room is stripped for the weekend; Dani has claimed the second pillow "by eminent domain." She has a list of grievances: the minus, Trevor, Sully calling him Carmel ("that's *mine*"). She's wearing the gray track shirt and his lanyard and makes him guess what else, and he guesses wrong on purpose.
3. **Undressing as conversation.** She takes his shirt off him like a job she likes. He lifts the lanyard over her head himself and hangs it on the bedpost: second time; it has a place now. She notices he didn't ask and didn't hesitate: "Look at you. No paperwork." "I filed ahead."
4. **First time tonight: hers.** She puts him on his back and takes what she wants at her own speed, which is fast, talking the whole time, laughing once when the bed hits the wall and Kristen's door opens somewhere down the hall and they both freeze like burglars. Write her body plainly and with delight: the curls in her mouth, the gold hoops she forgot, a knee that cracks. Write his hands as *sure*: on her hips, her breasts, between her legs when she tells him where. She comes first, loudly into his shoulder, swearing in two languages. He comes with her name in his mouth, and for once it is "Dani" and not a sound.
5. **After, the question.** Sweat cooling. Her chin on his sternum: "You're loud in there." (Kaylee's line; she heard it Saturday.) Then: "You never say what you want. You do what I say and you do it *great,* I'm not complaining. But I been steering for six weeks. Say one thing. Out loud. I wanna hear what your mouth does." **Choice `e5m5_want`.**
6. The choice pays on the page, fully written, as the scene's second movement (about 400 words): his mouth on her, or her hands held, or slow again, by option. This is where "being asked" (E3) turns into *asking.* It surprises him how easy the sentence is once it's said.
7. Out on a laugh: 11:40, both of them starving, a sleeve of saltines from her desk drawer eaten naked on a twin bed. "This is the best meal I've had at this institution."

**Choice `e5m5_want` (minor).** Prompt: *"Say one thing. Out loud."*
| Option | Tag | fx | Result |
|---|---|---|---|
| Tell her. Plainly: he wants his mouth on her, and he wants her to stop talking only if she can't help it. | Say it | `wes.want` +1, `dani.trust` (cap), flag `daniSaid` | "…Okay. *Okay,* Carmel." She can't help it inside two minutes. Written in full |
| "Hands over your head. You keep them there. I'll do the rest." | Take | `wes.want` +1 | The E3 wrists, turned around and without the fear in them. She keeps them there almost the whole time. "Almost counts." |
| "I want it slow again. And I want you to look at me this time." | Slow | `dani.bond` (cap) | She looks. It's harder for her than anything loud. No allergies tonight; she just looks |

**Needle-drops.** The Temper Trap, "Sweet Disposition," from her iPod dock, on repeat because the iPod is across the room and nobody is getting up.
**Audit hooks.** Both 18, stated. Explicit, emotion-led, funny. No verbal consent ritual; initiative is legible in every beat. The watch is on. Nothing about Caroline, Mahler, or the hand enters this room. Ray's Warsaw outcome stays unknown.

---

#### `cut_pit_a` — "Rule One" (cutaway) · **TIER-1**
**Location:** Zeta Chi: front door; the Den; the second-floor hall · **Time:** Thu Oct 8 · 8:55 PM to 11:50 PM · **POV:** juice · **Target:** 1,000
**Purpose.** How an ordinary Thursday is built. Nobody in this scene thinks anything bad is happening. Write it at room temperature.
**Camera rule (bible §2.3, §9).** The camera lives on the second-floor hall: a runner carpet, a radiator, a hall clock with a Zeta crest, a phone alcove, a closed door at the end. **It never enters the room behind that door, never describes it, and no character describes it.** Light under the door, sound through it. That is all, here and in `cut_pit_b`.
**Beats.**
1. 8:55. Nine pledges in white shirts and green ties on the front walk. "Down" is coming out of somebody's open window like any Thursday. Reid at the door with a shoebox: "Phones, gentlemen. Rule one—" and a senior behind him, bored, finishing it: "—nobody calls." A laugh. Tanner's Storm goes in the box, and Cole's iPhone, and Owen's, and Juice's Curve last, like a man handing over an organ.
2. The Den, nine to quarter of twelve: an actual study table. It is dry. Juice's pencil case goes round once at ten. Owen is doing calculus with his tongue between his teeth. Cole is not studying; he is watching the stairs. Strickland left at 7:40 in a blazer; his list is on his door.
3. 11:45. "Library hours." They go up one at a time, in order. On the landing an active with a Sharpie turns each right hand over and writes a Roman numeral in the palm from the list: Tanner IV, Juice VI, Cole XI. Juice does the conversion out loud and then understands what is being counted and stops doing math, which for him is like stopping breathing. **Owen, last: XIV.** "Your dad's number," the active says, reading it off the sheet, pleased to be passing on something nice. Owen looks at his palm like it's a gift.
4. Each goes through the door at the end of the hall and the door shuts. What comes back through it: a count, in unison; a clock being called; nothing else. The ones who are finished come out and sit against the hall wall under the radiator and are not allowed to leave. Tanner comes out gray and praying with his lips. Juice comes out and takes his glasses off because the hall is doing something.
5. **Reid** in and out of the door all night with a clipboard and a water pitcher he keeps refilling at the bathroom tap and making the finished ones drink. He is good at this. He has not slept. He touches his nose. "Light touch," he says to the hall, to himself, twice.
6. Out: 11:50. The hall clock. Cole is called. Before he goes in he looks down the row at Owen, who is last and grinning and holding his own wrist so the ink won't smudge.
**Needle-drops.** Jay Sean, "Down," from a window at the door. Then the house, which is not music.
**Audit hooks.** **No glamor:** no chanting written as fun, no drinking described from inside, no quantity made impressive. The mechanism is implied by numerals, a count and the word "chapters" (once). [SEALED] the room is not described or historied. The pencil case's contents are unnamed. Reid is still likable at 11:50; that is the horror and it is not pointed at.

---

#### `cut_kasia` — "Everybody" (cutaway) · **TIER-1** (plant #6)
**Location:** Collins LLC, Kasia's room · **Time:** Thu Oct 8 · 10:50 PM to 1:55 AM · **POV:** kasia · **Target:** 1,000
**Purpose.** Kasia's loss, taken seriously: a phone that held a dying woman's voice. And a friend who shows up and cannot say the one word.
**Beats.**
1. The Sidekick on its charger on the windowsill, screen swiveled open, the spinning thing. Kasia has not let it drop below two bars since Friday. Linocut tools, a lamb half-cut. On the laptop a forum thread forty pages long; Tuesday's statement from the company, which used the word *likely.* What was in it: every number she has; eleven photographs; and **four voice notes.** Babcia, Halina, in the good months, saying the rosary in Polish because Kasia asked her to say something long. Babcia laughing at being recorded. "Smile with the bottom teeth." Kasia can still say all four from memory and has started to notice she is saying them in her own voice.
2. **Caroline** arrived at 10:50 with tea and a legal pad and a plan: T-Mobile's executive office has an address; a letter; a list of what was lost with dates. Kasia lets her make the list for an hour because it is a kind of company. Caroline is very good at it and it is useless, and both of them know by midnight.
3. 11:57. Caroline's thumbs on the BlackBerry under the edge of the desk. "Who're you texting?" "A correction." "At midnight?" "Errors keep irregular hours." (Kasia reads over nobody's shoulder; she just sees the face Caroline makes sending it, and files that it is not the face she makes texting Reid.) The text, shown to the player: *"Correction: The desk is not closed. The desk is sitting up with a friend. It will close when she does."*
4. **Plant #6.** Around one. Kasia, flat on the floor: "You've been here three hours and you made a *spreadsheet.*" "A list." "You know you've never once said sorry? Not even now. People have been saying it to me all week. The RA said it. The T-Mobile guy said it eleven times. You didn't." Caroline, after a moment, carefully: "It's a word. People use it to make themselves feel better." "Yeah. It works, though. I felt better. Every time. Even from the T-Mobile guy." Caroline has nothing. She puts the pad down. She sits on the floor, back against the bed frame, shoulder to Kasia's shoulder, and stays there. It's an hour before either talks again.
5. 1:50. Kasia: "Go home. You look like a person." "That's the nicest thing you've said to me." At the door Caroline picks up, without asking, the overflowing laundry bag. "I'm taking this." "That's my *underwear.*" "Then I'll be discreet."
**Needle-drops.** Neko Case, "This Tornado Loves You," low, on a laptop.
**Audit hooks.** [SEALED] #6 is pride on first viewing: no flinch written, no interior, no sister. POV is Kasia's throughout. Kasia is 18; nothing sexual. Company statement of Oct 6 said data was "likely" lost; the "almost certainly" notice is Sat Oct 10 (E6). Do not resolve whether the notes come back (see 10.D).

---

#### `dani_b` — "A Quarter After One" · **TIER-1** (the romance scene, part two; heat 5) · ★ FORK 1 is chosen here
**Location:** Dani's room · **Time:** Fri Oct 9 · 12:35 AM to 1:28 AM · **POV:** wes · **Target:** 1,800
**Function.** The top of the relationship. The second time is the real one: nobody steering. Then a song as a joke, a true thing said lightly, and a word she has never said.
**Beats.**
1. 12:35. They have been talking in the dark for an hour: the stupidest thing each did at fourteen; whether Merrillville has a smell (it does; it's the mill and she misses it). She has his right hand and is turning it over. She kisses the sunk knuckle, the way she did the first night, and still doesn't ask. "I know there's a door. I'm not knocking. I'm just saying I know where it is now."
2. **The second time.** Starts from that hand. Slow to begin with because they're tired, and then not slow, and this time **nobody is in charge**: write it as two people who have learned each other's tells and are using all of them. He turns her over; she pulls him down by the back of the head; he gets his arm under her hips and she says a word that isn't a word. Plain language for all of it: cock, cunt, her fingers on herself and then his instead because she moves them there. **He is not careful.** Not rough: unguarded. He is making noise. He notices he is making noise and does not stop, and that is the event of the scene: for about four minutes Wes Kincaid is not watching himself. She watches him not do it. "*There* you are," she says, and comes, and takes him with her.
3. The laugh after. Hers first, helpless; then his, which she has heard maybe three times. The bed is a disaster. One hoop is gone and will be found in November.
4. **1:15.** She fishes for the Razr, flips it, sees the time, and her whole face lights with a terrible idea. "Carmel. It's a quarter after one." "No." "*Legally I gotta.*" Out of the Razr's speaker, like a song played through a tin can: Lady Antebellum. She sings the first line into a hairbrush, naked, flat, with total commitment, and makes him do the man's part. He does. He's worse. It's the happiest he has been in Indiana and he knows it while it's happening, which almost never happens to him.
5. She kills the song. Quiet. Against his neck, lightly, so it can be a joke if it has to be: **"If I'm at a Lowe's in January, I want it noted I had a Thursday."** "Noted." "Don't say it like her." A beat. She means the hostage-video girl; she's smiling; it is not a shadow, it's a tease. "Say it like you." "…I heard you." "Better."
6. **The word.** 1:24. He should go; Kristen counts shoes; the elevator is out; Isaiah is on the stairs at 5:12. She watches him think all of that. `kaylee:'stayed'`: "You held that kid two hours and didn't move. I wanna know if you do that asleep." Otherwise: "I wanna know what you look like at six." Then, plain, no joke to hide in, the thing she swallowed Saturday: **"Stay."** **Choice `e5c5_stay`.**

**Choice `e5c5_stay` (major ★ FORK 1, hidden ◆).** Prompt: *She has never asked him for anything.*
| Option | Tag | fx | goto |
|---|---|---|---|
| Stay. | Want | flag `stayedOver`, `wes.want` +1, `dani.bond` (cap 10), `isaiah.bond` −1 (0 if `askedOff`) | `stay_five` |
| "I told Isaiah the stairs. Five-twelve. Come down and yell at me at breakfast." Go. | Word | flag `wentBack`, `isaiah.bond` +1, `dani.bond` −1 | `back_to_four` |
No hint on either. `log`: "Thursday night, the fifth floor. A quarter after one."
**Needle-drops.** Lady Antebellum, "Need You Now," on a Razr, at a quarter after one. **It is the last music in the episode.**
**Audit hooks.** Explicit and joyful; no summary in place of the act. He is unguarded, never rough; nothing here anticipates the Era-3 Caroline register. The watch is on. "Noted… Don't say it like her" is affection, not jealousy (DECISIONS: no shadow from Caroline). She says "Stay" once.

---

#### ★1 BRANCH A — `stay_five` — "No Clock"
**Time:** 1:28 AM to 1:50 AM · **POV:** wes · **Target:** 400
He takes his boots back off. She is asleep in four minutes, mid-sentence, a hand in his collar that isn't there. He lies awake a while in a bed that's too small, learning what her breathing does. The Razr is face-down. **His phone is in his jeans on the floor and he does not set an alarm; he does not think about an alarm.** He thinks, with some surprise: *I wanted this and I took it and nothing happened.* The radiator. A door somewhere. He is asleep by ten of two, on the wall side, where he can't see the door, and for once doesn't mind.

#### ★1 BRANCH B — `back_to_four` — "Thursday"
**Time:** 1:28 AM to 3:10 AM · **POV:** wes · **Target:** 400
She doesn't finish the sentence she starts ("You could—"). Then: "Go be on your stairs. I'm gonna be annoyed about it in private." She kisses him at the door like she's signing something. The north stairs, five to four: empty, the window, the lot. The third-floor door is one flight below him and he has no reason to look down the well. Top bunk. Isaiah's breathing; the 5:10 alarm set. On his phone, from 11:57: the desk, sitting up with a friend. He reads it twice. Sleep. **At 3:08 something half-wakes him:** the stairwell door on four, feet that are trying to be quiet, a room door, a second room door. Thursday on a dorm floor. He thinks *Juice,* and *study table,* and turns over. (Flag `heardStairs`. One paragraph, no emphasis. He will find that paragraph again by himself.)

---

#### `cut_pit_b` — "Forty Minutes" (cutaway) · **TIER-1** (the hardest scene in the episode)
**Location:** Zeta Chi, the second-floor hall · **Time:** Fri Oct 9 · 1:36 AM to 2:24 AM · **POV:** juice; the camera never leaves the hall · **Target:** 1,300
**Purpose.** The title. Not the fall: the forty minutes after it, in which a likable person fails to decide. Written flat, in real time, with the clock.
**Beats.**
1. 1:36. Eight boys against a wall. Tanner asleep sitting up. Juice with his glasses off, counting his own pulse because it is something to count. Cole, three down, wide awake, has not taken his eyes off the door since he came out of it. Through the door: the count. It gets to nine. It gets to ten.
2. **1:40.** Fourteen is never said. What comes through the door is a sound with weight in it and stone under it. Then nothing. Then a different kind of quiet from the kind before. The hall clock, with the crest, says twenty to two.
3. **Cole is up before the door opens.** He goes in. **The camera stays with the wall.** Juice's face. Tanner waking. From the room, Cole's voice, level: "Get him on his side. *Now.* On his side." Then: **"Call 911."** A pause that is exactly as long as it takes a room to not do something. **"Call 911."** Not louder. The same.
4. Juice is a pre-med who has never touched a patient. He gets up. He goes to the door. **The prose does not follow him in:** stay on the hall, the clock, the shoebox of phones on the alcove shelf with its lid on, Tanner saying "what happened, what happened." Forty seconds. Juice comes back out into the hall light. There is something on his hands and on his cuff. "His pupils aren't—one's—" He does the math out loud because it's what he has: "He's not rousable. He hit something. That's a head and that's alcohol. That's a hospital. Reid. That's a *hospital.*" He has said it once. He will remember that it was once.
5. **Reid** in the doorway, backing out of it, the clipboard still in his hand. His face is doing the smile, a half second late, for nobody. "Okay. Okay. He's breathing. He's on his side. Everybody stay put." He goes to the alcove. He takes his own BlackBerry out of his own pocket; **his was never in the box.** He dials. It rings out. 1:44.
6. **The forty minutes.** Do not compress them. Reid in the alcove with his back to the hall. Calls again; voicemail; does not leave a message. Walks to the door, looks in, walks back. Refills the water pitcher. Sets it down full. **Cole's hands** come into the doorway once, asking for a towel: they are wet to the wrist and they are completely steady, and Juice gives him the tie off his own neck because it is what he has. 1:58: an active says, "Dude, he's breathing, he's snoring, it's fine, guys sleep it off." Reid says, "Yeah." 2:07: Juice, who has not sat down: "Reid." "I know, Jason." "No, you—" "I *know.* I'm getting Garrett." The shoebox is four feet from Tanner's knee. Nobody opens it. Write that as a fact about eight freshmen and a rule, without a sentence of judgment; the lid is enough.
7. **2:20.** The BlackBerry rings in Reid's hand. He turns to the wall. His half only: "Garrett. Yeah. He went down, he hit his— no, he's breathing. He's on his side. …Mahler says 911. …I know what it— …What blog? What does the *blog* have to do with— …" A long listen. Juice watches his shoulders come down an inch at a time, the way you watch a man be handed something heavy. "…Okay." The nine-year-old's voice from Copenhagen. "Okay." He hangs up. He stands there. He puts the smile on like a jacket.
8. **"Take him home."** To the hall, reasonable, warm: "Okay, guys. He's sleeping it off. We're going to get him back to his own bed. Tanner, you live there: go ahead of us, get the door. Cole, you're with me. Jimmy's bringing the car round back. Everybody else, phones are on the shelf, go to bed. Nothing happened here. It was a study table." He looks at Juice last. "You did great tonight, Jason. Seriously."
9. Out: 2:24. Headlights swing across the hall window from the back lot and stop. Juice takes his Curve out of the shoebox. It is in his hand. It has four bars. He stands holding it until the screen dims.
**Needle-drops.** None.
**Audit hooks.** **The camera never crosses the threshold;** no interior noun except what sound gives (stone). No vomit or injury described from inside the room; only hands and a cuff in the hall. **"Call 911" is said twice by Cole, once in substance by Juice.** Strickland's half is not heard; the only content is Reid's "What blog?" [SEALED] the room has no name here but "the door." Nobody is a monster. No narration tells the player what to think of Reid. Clock times exact: 1:40, 1:44, 1:58, 2:07, 2:20, 2:24.

---

#### `cut_carry` — "In 2:51" (cutaway) · **TIER-1**
**Location:** Briscoe: the lot, the Center Desk, the north stairs · **Time:** Fri Oct 9 · 2:44 AM to 3:35 AM · **POV:** tanner, then nobody · **Target:** 800
**Beats.**
1. A Grand Cherokee in the fire lane with its lights off and its engine on. **Jimmy** does not turn around in the driver's seat. He has both hands on the wheel at ten and two like a boy taking a test. He has not said one word since the back lot.
2. **Tanner**, sent ahead in the pajama pants he changed into "so it looks normal." The Center Desk. **Trevor** in the back office doorway with a controller, annoyed: Halo, paused. "Guests after two gotta be in the book." Tanner hands over two student IDs that were handed to him. Trevor copies them without looking up, like a man being charged by the letter: *R. Halloran. C. Mahler. Host T. HOLLIS, 4N. In 2:51.* He does not see who comes through the door behind Tanner, because there's a resident being walked home and residents don't sign. The elevator has a sign on it.
3. **The stairs.** Reid and Cole with Owen between them, his feet finding every third step. Reid is talking the whole way up, low and steady, the voice he uses on pledges' mothers: "Almost there, big man. Almost there." Third floor. The room with QUARANTINE on the whiteboard. Reid goes through Owen's pockets for a key: a bid card; (`owen:'room'`: a square of cardboard, which he doesn't read); no key. He tries the knob. He knocks, softly, on a door with nobody behind it.
4. The landing. **Cole** gets him down on his side, top knee bent, chin tipped: he does it exactly right and Reid watches him do it. Cole pulls his own sweatshirt off over his head, navy, inside out the way it came off, and puts it under Owen's head. "We can't leave him." "He's home, Cole. He's in his building. His floor's going to find him in four hours and he's going to have a headache." "Then I'll stay." Reid, gently, a hand between Cole's shoulder blades, steering: "You're signed out with me." Out: **3:04.** Trevor writes it. He has gone back to the game before the door shuts.
5. Outside. Cole walks north toward McNutt without a sweatshirt and without a word. Reid stands by the Jeep's passenger door and doesn't get in. "Go home, Jim." Jimmy looks at the building. Reid walks south, into campus, in a white oxford, forty-one degrees. **The Jeep stays in the fire lane with its engine running until 3:30.** Then it goes.
6. **The landing, alone.** The camera goes back up three flights and stays for five sentences. A boy on his side on linoleum with a sweatshirt under his head. A Roman numeral in a palm. The radiator ticking. The window, and in it the lot, and nobody.
**Audit hooks.** In 2:51, out 3:04, host T. HOLLIS, 4N, names copied by the clerk: **page 41, exact.** The page number is not shown. Owen is not logged. Nobody on four is awake except, on the go road, one paragraph of Wes. The sweatshirt is Cole's and is still there at 5:20.

---

#### `cut_laundry` — "Tired" (cutaway)
**Location:** Read Center basement laundry; the front steps · **Time:** Fri Oct 9 · 2:55 AM to 3:47 AM · **POV:** whitney · **Target:** 650
**Purpose.** Whitney's seeding, step three, and the bible's truce line. She files two things tonight and understands neither.
**Beats.**
1. Whitney can't sleep on the nights her mother calls. She comes down with a monogrammed bag and finds **Caroline Whitlock** at the folding table at three in the morning with her hair down, in glasses nobody knew about, folding a Misfits hoodie that is not hers. (An apology made as an act, an hour after being told she can't make one. Whitney doesn't know that. She sees a Whitlock doing a punk's laundry and can't find the angle.)
2. They are, for ten minutes, two eighteen-year-olds at a table. Whitney: "Your study group photographs well." The open-mic picture. "Kasia needed air." "And the accountant?" "He was seated." It's true and it's curated and Whitney, who lies the same way, enjoys the workmanship.
3. The line, and she means it: **"Do you ever get to be tired? Like, actually tired, where nobody's watching?"** Caroline looks at her for a real second. "I'm tired now." "No, you're *up.* It's different." "…Yes. It is." Neither says anything nice. It's the closest they have been.
4. 3:45, Whitney going up by the front stairs for air: **Reid Halloran is sitting on Read's front steps** in a shirt, no coat, elbows on his knees. "Reid? Honey. It's four in the morning." The smile, late. "Hey, Whit. Couldn't sleep." His hands are scrubbed pink. She does the kind thing in exactly the right words: "You want me to get her?" "No. I'll— in a minute. Don't wake her." "She's awake, sugar. She's downstairs folding." He nods as if that were information from very far away. Whitney goes in. On the landing she looks back once, the way you check a stove.
**Audit hooks.** She files; she does nothing. She does not flirt. Wes is "the accountant," one line. `whitney.interest` +1 (cap 4 this season before E7). Flag `whitneySaw345`.

---

#### `cut_saab` — "4:12" (cutaway) · **TIER-1** (Caroline POV; sealed-aware; heat 3)
**Location:** Read, a third-floor room; the Saab in the Read lot · **Time:** Fri Oct 9 · 4:10 AM to 5:08 AM · **POV:** caroline · **Target:** 1,200
**Function (bible §4.1).** The same car as the pilot. In August it was choreography delivered like a toast. Tonight he wants her the way a drowning man wants the side of the pool, and for the first time she is not performing for an audience: there isn't one. It is the closest to tender they have ever been. **She does not know what she is comforting him for.**
**Beats.**
1. 4:10. A knock, low on the door, the way you knock when you hope it won't be heard. **Ruth Ann** is up first; she is always up first. Reid in the hall. Ruth Ann, nursing student, sees what she'd see: he's shaking, he's cold to look at, his eyes are wrong. "You're freezing. Caroline. His hands." She looks at the clock radio because she looks at clocks. (Flag `ruthAnnSaw410`. She says nothing else and gets back into bed and does not sleep.)
2. Caroline takes her keys and the camel coat off the hook, the coat she didn't choose, and puts it on over what she slept in. She does not take him to the room. The lot. The Saab. She runs the heater.
3. **In the car.** He can't get warm. He doesn't steer her; his hands don't know where to go, which has never happened. He says "Care" four times and nothing after it. He smells of soap, too much of it, and under the soap, woodsmoke: someone at Zeta lit a fire. She thinks *Copenhagen,* *his father,* *whatever is in the envelope.* She asks, once: "What happened?" **"Just a long night, Care." "It's 4:12."** He laughs, and it breaks in the middle, and he puts his face in her neck.
4. **The sex** (heat 3; explicit, plain, the camera on her face). The passenger seat back as far as it goes. It is her doing: she gets across the console and onto him because it's the one thing she knows how to give that he can take. He holds on to the coat with both fists. He is not good at it tonight; he is not anything; he needs it and it's over in a few minutes and he says "thank you," which he has never said, and that word goes through her like cold water. **She does not come and does not pretend to.** She notices that she didn't pretend. He doesn't notice. Her hand is on the back of his head, in his hair, and she holds his skull the way you hold something that could spill. She feels: tenderness, real, for the first time, for this boy; and under it a clean small voice that keeps time. *4:31.*
5. After. He's asleep against the window in under a minute, like a child after crying. She sits in the driver's seat with the heater on and the coat buttoned wrong and looks at him. **The wish-they-could-tell-Wes:** she is kind, alone, at half past four, with nobody to see it. **The glad-he-can't-see:** how good she is at it; that part of her liked being needed and filed the feeling under *leverage* before she could stop herself; and that she then wrote the time on the heel of her hand with the pencil from the door pocket.
6. 4:58. The radio, low, a voice from London saying they will go live to Oslo at the top of the hour. She turns it off. It's Peace today; she had a bracket; she finds she can't remember who she picked. She leaves the keys in the ignition for the heat and the passenger door unlocked, tucks nothing around him, and goes up the stairs at 5:08 to lie on her bed in the coat with her eyes open.
**Audit hooks.** Reid 20, Caroline 18. Consensual, initiated by her, nothing against anyone's will; no force, no steering hand. **Her hand goes to the back of his head, in his hair: never the back of his neck** (reserved, E9). No "sorry," no "I love you," no "Wes," no thought of Wes by name. [SEALED] she knows nothing; the woodsmoke is weather on first viewing and is not a ledger plant (cut it if the room wants zero additions). He says nothing about the night. "Just a long night, Care." "It's 4:12." verbatim. Overnight radio programming is unverified: if it fails the check, the car is silent and she simply looks at the dashboard clock.

---

### ACT FOUR — FIVE-TWENTY (Fri Oct 9)

**Tone rule for the act (DECISIONS post-E4).** From here nobody jokes their way out. People may be dry; nobody is let off by it. No needle-drops. Short sentences. The comedy of the first half comes back only as objects: a sock, a bid card, a hairbrush he remembers.

#### `stairwell` — "The Third-Floor Landing" · **TIER-1** (the tentpole) · ★ FORK 2 is chosen at its end
**Location:** Briscoe north stairs, the landing at three; the dock · **Time:** Fri Oct 9 · 5:12 AM to 5:55 AM · **POV:** wes · **Target:** 2,000
**Two openings (about 300 words each), one scene.**
- **`wentBack`:** "Three mornings." The ball, the tap, the breath. Isaiah a half-flight ahead. He stops on the turn above three, and he does not say anything; he puts the ball down. A basketball rolling down six stairs is the sound Wes will have for it.
- **`stayedOver`:** He wakes to his name. Not loud. Coming up a stairwell through a fire door, in a voice he has never heard Isaiah use: **"WES."** Then again, and a hand slamming a door two floors down. He is out of her bed and in his jeans and through the door barefoot with his boots in his hand. Kristen's door opens as he passes it. He takes the flights the way he used to block the plate. Isaiah is on the landing at four, bent, a hand on the rail, pointing down: he came *up* a flight to shout, because his roommate wasn't on the stairs. "Three. He's on three. I didn't— I don't know how to—" Dani is behind Wes in his gray shirt before he reaches the turn.
**Beats (common).**
1. **5:20, by the watch.** Owen Renner on his side on the linoleum, a navy sweatshirt, inside out, folded under his head. Gray in the face. Lips the wrong color. Breathing that has a wet catch in it and long gaps. Dried blood in the hair above the ear, dark, hours old; vomit down the white shirt. A green tie with no knot left in it. **Somebody put him like this.** Wes sees that before he sees anything else: the top knee bent, the chin tipped. It is how you leave a person you intend to live.
2. **His hands know.** Hannah, on the Reyes basement carpet, sixteen, a Red Cross card on the line, bossing him: *airway, then count, then call, and you don't let go of the head.* Two fingers under the jaw. A pulse, fast and thin. He counts breaths against the second hand of his grandfather's watch: six in a minute, and one gap that goes to eleven seconds. He clears the mouth with a sleeve. He keeps the head. **The watch stays on; it is the instrument.**
3. **The call.** No choice; his thumb has done it. "Briscoe Quad, north tower, the stairwell, third-floor landing. Male, eighteen, unconscious, breathing, six a minute, he's vomited, there's a head wound and it's old. …I don't know. I found him. …Yes, ma'am. I'm not moving him. …Kincaid." The dispatcher is calm and female and he would do anything she said.
4. **Jobs, handed out** (he is good at this and it is the only thing holding him): Isaiah, do not run, go to four, wake Naveen; Naveen knows which door they'll come to. (Naveen, eighteen years a townie, is at the north dock in a Threadless shirt in ninety seconds to wave the ambulance off the front circle: "They always go to the wrong door at Briscoe.") `stayedOver`: Dani, the fire doors, all three floors, propped. She does it without a word, fast, the desk girl.
5. **The palm.** Owen's right hand is open on the floor. Black Sharpie, a little run: **XIV.** Fourteen. *That's a thing they do for legacies; I think it's nice.* **Choice `e5m6_owen`.**
6. **The lounge.** The third-floor lounge door is propped six feet away and the television in its cage is on to nobody, as it is on every floor all night. A woman's voice at a desk: *…the Norwegian Nobel Committee, in Oslo, in a decision that has stunned… to President Barack Obama, for what the committee called his extraordinary efforts…* The light from it goes blue, white, blue on the linoleum. Nobody is in the room. Wes hears it the way you hear a neighbor's radio. He will not know until eleven that he heard it.
7. **5:31.** Two paramedics, a stair chair. They are quick and unhurried. "How long's he been down?" "I don't know." "Who put him on his side?" **"He was like that."** One medic looks at the other. The blood: "That's not new." They turn out his pockets for a name: a student ID; a bid card gone soft, *Tell Julie we've got him*; (`owen:'room'`: a square of dryer-sheet cardboard. *KINCAID, 4 North. If anything.* The medic reads it and looks up at the name he was just given. Wes takes it back out of the man's hand and does not know where to put it.) They bag him. They carry him down three flights on the chair because there is a sign on the elevator.
8. **In the doorway on three:** Sully, back from nowhere in lineup shorts; Teo; and **Lincoln,** with the Nikon on its strap against his chest, both hands at his sides. He does not lift it. He says, to no one, later, and it isn't a bit: "I did not take a picture. I want this known."
9. **After.** The doors of the ambulance. The dock. The cold. Wes with a stranger's vomit on his thighs and a navy sweatshirt in his hands that he doesn't remember picking up. And then **Isaiah,** on the bottom step of the stairwell, who did not run (or who did, a flight, to shout): one hand on the rail. Gray at the mouth. The three-count, lips moving. *One. Two. Three.* He looks up and sees Wes see it. Not *don't,* this time. He just looks. **Choice `e5c6_isaiah`.**
10. The dock, 5:52. The phone in his hand. On it, from 11:57: a desk that was sitting up with a friend. Under it, Nora, 11:12 last night: "teddy says tell isaiah monday. he made a sign." Dani. Hannah. Dad. **Choice `e5c7_call`.**

**Choice `e5m6_owen` (minor).** Prompt: *He can't hear it.*
| Option | fx | Text |
|---|---|---|
| Say his name. Keep saying it. | `owen.trust` +1 | "Owen. Owen. It's Wes. From the laundry room. Owen." |
| Count out loud, so there's a voice. | — | "…four. Five. Come on. Six." |
| Tell him the truth. | `wes.asks` 0 | "They're coming. I called. I'm not letting go of your head." |

**Choice `e5c6_isaiah` (major).** Prompt: *Four mornings ago you asked him what he wanted.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Sit down next to him. Count it with him. Out loud. | Keep the deal | `isaiah.bond` +2, `wes.temperFloor` +1, flag `isaiahFri:'counted'` | "One. Two. Three." It passes. "Monday," Isaiah says, to the stairs. "Tuesday at ten," Wes says. "…Yeah." He does not go shoot. That is the first morning since September fourteenth |
| "Stop." The word they agreed on. Only that. | Stop | `isaiah.bond` 0, `wes.asks` +1, flag `isaiahFri:'stop'` | Isaiah shuts his eyes. "I heard it." A long breath. "I said I'd hear it. I'm hearing it. I ain't shooting today. That's what you get." It's enough; it's what was promised, and both of them know the word can be used once |
| Say nothing. Take the ball off the stairs and carry it up for him. | Carry | `isaiah.bond` −1, `wes.want` −1, flag `isaiahFri:'carried'` | "Don't do that. Don't *carry* it. You asked me Sunday. Ask me now." (The usefulness reflex, named by the person it was aimed at) |
`log`: "Friday, 5:20 a.m. The north stairs."

**Choice `e5c7_call` (major ★ FORK 2).** Prompt: *It's ten to six. His thumb is over a name.*
| Option | Tag | fx | goto |
|---|---|---|---|
| Hannah. | Fluency | `hannah.bond` +2, flag `sixAM:'hannah'` | `six_am_hannah` |
| CORRECTIONS DESK. Not a text. | First call | `caroline.trust` +2 (cap), flag `sixAM:'caroline'`, `firstCall:'wes'`, `carolineHeardLibrary` | `six_am_caroline` |
| Dad. | The surgeon | `fatherSon` +1, flag `sixAM:'jim'` | `six_am_jim` |
| Put the phone back in his pocket. | Alone | `wes.want` −2, `wes.temperFloor` +1, flag `sixAM:'nobody'` | `six_am_nobody` |
**Audit hooks.** 911 is not a choice. The watch stays on. No joke. The Nobel is heard, not watched, and nobody comments. The announcement was 11 a.m. Oslo, 5 a.m. Eastern; by 5:20 it is twenty minutes old. "He was like that" is said on every road. Owen is not logged, named in the binder, or seen by Dani before 5:20. Isaiah does not collapse. Lincoln takes no photograph. Sunrise is not until about 7:50: it is full dark throughout.

---

#### ★2 BRANCH A — `six_am_hannah` — "Twelve Minutes"
**Time:** 5:52 to 6:15 AM · **POV:** wes · **Target:** 650
She answers on the first ring: "Where." Not *what.* He says Briscoe, the dock. She is there in twelve minutes from Forest in running shoes and scrub pants, the ponytail, the Garmin, as the ambulance is still at the dock with its doors open. **She reads the medics, not the patient:** "They're working. They're not running. Working's good. If they were running I'd tell you." She takes Wes's wrist. "One-ten. Sit." She looks at his hands and says the only praise he can hear: "You kept the head." Then triage, ten seconds: her eyes leave him and land on **Isaiah** for two seconds too long. "How long's your roommate looked like that?" "He ran a flight." "Mm." (`hannahSawIsaiah`.) Dani, arriving (or already there): the two of them meet over his head. "I'm Hannah." "I know who you are. I'm Dani." "Make him eat by eight. He'll say he did." "He says 'a bad sandwich.'" "…Yeah. That counts." They have just agreed about him in front of him. Hannah leaves at a jog; she has clinic at seven.
**Audit.** Kind, clinical, no romance, no touch but the wrist. She does not mention Carmel. Dani is not threatened.

#### ★2 BRANCH B — `six_am_caroline` — "The First Call" · **TIER-1** (Wes and Caroline, 4 of 5 on this road)
**Time:** 5:52 to 6:04 AM · **POV:** wes · **Target:** 650
He has never heard it ring. Twice. Then her voice, with no sleep in it at all, which he will think about later: **"Kincaid."** A breath. "You don't call this number. It's ten to six." "I know what time it is." He tells it in order, the way he'd tell a catcher's count: the stairs, the landing, breathing, the call, the palm. She does not interrupt once. Then, because it is in him and has nowhere else to go: "He was funny. Tuesday. He said they were sending him up to the Library. He said the house doesn't own a book." **The line goes so quiet he checks the screen.** When she comes back her voice is exact and a little too slow: "Say that again. His words. *Up to,* or *in?*" "Up to. Up to the Library." "Thursday." "Thursday. Nine." A pencil; he can hear it. Then: "Kincaid. I'm going to want this on the record. All of it. Not now. You have people there and I'd be a reporter in that hallway. Eat something. I'll find you before noon." "Okay." "Which—" She stops herself. First time. "Never mind which." She does not say good-bye; she has never had to end a call with him. "I was awake," she says. "That's a statement." And the line closes.
**Audit.** [SEALED] the stillness reads as a reporter getting a detail right; grammar as armor. No "Wes." No "sorry." No "are you all right." She does not say why she was awake (rule four holds; it is a statement). He initiated: `firstCall:'wes'`.

#### ★2 BRANCH C — `six_am_jim` — "Dr. Kincaid"
**Time:** 5:52 to 6:06 AM · **POV:** wes · **Target:** 650
Jim is up; he operates Fridays. "Wes." Then, hearing it: the other voice, the one from the practice. "Tell me." Respirations? Color? Did they bag him or tube him? Was the blood wet? "Old blood and he was positioned. Somebody knew something. Good. And you held the cervical spine?" "I held his head." "That's what I asked." A pause on the line that has April 2008 in it and neither goes near. Then, the thing Jim has wanted to say about those hands for eighteen months and can only say sideways: **"You did it right. Start to finish. I'd have you on my table."** Wes can't answer. "How's the grip?" "It's fine, Dad." "I know it is." Then: "Isaiah found him? He all right?" Isaiah is ten feet away, gray, counting. Wes looks at him. "He's sitting down." "Good man. Tell him— no. Tell him nothing. Call your mother at seven. She'll have heard a siren in her sleep."
**Audit.** No diagnosis by phone for Owen. Jim does not learn about Isaiah's heart. `fatherSon` +1.

#### ★2 BRANCH D — `six_am_nobody` — "Four Minutes"
**Time:** 5:52 to 6:10 AM · **POV:** wes · **Target:** 650
He puts the phone away. Third-floor bathroom. He washes his hands for four minutes by the watch and they are clean after one. He looks at the knuckle. He thinks, in his mother's voice, *character is what you do with your worst day,* and then, in his own: *it wasn't my worst day. It was his.* He goes back to the landing and it has not been cleaned yet and he stands in it. Dani finds him there. "Who'd you call?" "Nobody." "…Carmel." She doesn't push. She files it the way Caroline files things, and he sees her do it. Isaiah, from the stairs: "That's the fade. I seen you do that at dinner. Don't do it in here."
**Audit.** No self-pity. Someone names the fade (bible §5.2). No joke.

---

#### `floor_morning` — "Just What You Saw"
**Location:** Briscoe 4 hallway; the third-floor RA office; the dock · **Time:** Fri Oct 9 · 6:25 AM to 8:10 AM · **POV:** wes · **Target:** 1,600
**Beats.**
1. **6:30. Tanner's door.** Shut. A line of light under it. **Choice `e5m7_tanner`.**
2. **Juice,** door open, on his bed, dressed, glasses on, flashcards fanned and unread. His cuff has been scrubbed and is still wet. He asks the wrong question first: "Was he breathing?" Nobody has told him who. He hears himself. "I mean. I heard. Somebody said." He takes the glasses off and puts them back on.
3. **Sully,** a cop's son, low, in the bathroom while Wes scrubs to the elbow: "They're gonna take a statement. My old man says: what you saw, in order, and not one thing you think. Guy who guesses in a statement owns the guess. But what you *saw,* you say all of it. Don't tidy." It is the most serious he has been since "I had a team once."
4. **IUPD.** Officer **R. Purcell†**, forty, kind, tired, a clipboard, the RA office with a fish tank. Time found; who was present; did he know him. (`owen:'room'`: "This your handwriting?") She says what she has been told already, by 6:50, by someone at the house who called it in themselves: a dry study table, he left about 11:30, sober. "Kids go back to the room and keep going alone. We see it." She isn't lying and she isn't stupid; it is the likeliest thing. **Choice `e5c8_statement`.**
5. **Teo,** in the hall, when Purcell comes up to four for Isaiah's statement: back to the wall, student ID already out in two fingers before she has looked at him, "yes, ma'am" twice to questions she didn't ask. Wes has never seen him small. Teo, after, not meeting it: "Don't." Wes doesn't. (His mother; unsaid; do not explain.)
6. **7:31.** The lounge TV has gone from Oslo to a live picture of the moon; NASA is about to fly a rocket into it to look for water. Naveen, to nobody: "They're bombing the moon. Today. Of course today." It is the nearest thing to a joke in the act and nobody takes it up.
7. **7:45. The dock.** Brick's truck, engine running. **Tack** out of the passenger side with the thermos. "Catcher. You get his airway?" "He was on his side. I kept him there." "That's all there is. That's the whole job." He pours the cap full. "Drink it like it owes you." He looks at the jeans, and at the watch, and doesn't say anything nice. **Brick** stays behind the wheel, window down. "Lineup's off today." Then, eyes on the windshield: "They take him to Bloomington Hospital?" "Yes." Brick nods like a man who knows which bench is by which door. "He was breathing when they got him." "Yes." "Then somebody did one thing right." He puts it in gear.
8. Hannah, by text, on every road but hers, 8:02: "you eating?" (No option. He looks at it.)

**Choice `e5m7_tanner` (minor, hidden ◆).**
| Option | fx | Result |
|---|---|---|
| Knock. | flag `tannerDoor:'knocked'`, `tanner.bond` 0 | The door opens four inches. Pajama pants. He has been crying or praying; with Tanner it's one face. Before Wes says a word: **"I didn't see anything, man."** Wes had not asked whether he'd seen anything. The door shuts gently. (E7: `tannerWavering` starts one step ahead) |
| Don't. | flag `tannerDoor:'passed'` | The light under the door goes out as he passes it |

**Choice `e5c8_statement` (major, hidden ◆).** Prompt: *"Anything else you noticed?"*
| Option | Tag | fx | Result |
|---|---|---|---|
| Time, breathing, the call. What she asked for. | The facts | flag `statement:'facts'` | "That's clean. Thank you, Wes." It is a true statement and it fits inside the story she already has |
| All of it. "There was a number on his palm. Fourteen, in Sharpie, Roman. He was on his side with a sweatshirt under his head before we got there, and it wasn't his. And the blood was dry." | What he saw | `case.owen` +2, `wes.exposure` +1, flag `statement:'palm'` | Her pen stops, starts. "On his side." "Yes, ma'am." "You're sure you didn't—" "I'm sure." She writes it. She says, carefully, "That's helpful." By afternoon a house on Jordan knows that the Lambda Nu pledge with the watch noticed a numeral. Wes still has the sweatshirt. He doesn't hand it over because nobody asks, and he doesn't know why he doesn't offer (flag `hasSweatshirt` on every road; ◆ E6-E8) |
`log`: "Gave a statement to IUPD."
**Audit hooks.** No real officer; IUPD by name only. Nobody says "hazing." Nobody says "Library" in this scene. LCROSS impact: Oct 9, 2009, about 7:31 a.m. Eastern (§9). Brick's question is a man asking; it is not explained.

---

#### `cut_mass` — "What Do You People Do" (cutaway)
**Location:** St. Paul Catholic Center, the steps, Seventeenth and Fee · **Time:** Fri Oct 9 · 7:38 AM · **POV:** bernie · **Target:** 600
Bernie, coming out of the short weekday Mass with her rule and her Kroger bag, finds **Tanner Hollis** on the steps in pajama pants and a hunter-green pledge shirt, forty degrees, a pocket Constitution in one hand like something he grabbed in a fire. "You're not Catholic." "I noticed the building." He asks her what Catholics do when they've done something. Not *if.* She hears the tense and doesn't say so. "We say it out loud, to somebody who can't repeat it." "We don't have that. We've got… you just tell God. In your head." "How's that going?" He laughs and it turns into something else and he gets it back. "Is it true he can't say? The priest. Even to the police." "Even to the Pope." "…Huh." He doesn't go in. He asks if she'll just sit there. She sits. She is to his right politically and a foot to his left on a cold step, and she doesn't ask him one question, which is the Catholic thing she is actually doing. When the hand that isn't holding the Constitution opens, there is the ghost of a IV in the palm, scrubbed raw.
**Audit hooks.** He confesses nothing. She learns nothing she could repeat. No priest appears. The faith and the body are his arc; this is its first weight. Flag `bernieSawTanner`.

---

#### `nobel_lounge` — "By Noon There Is a Story"
**Location:** Briscoe 4 lounge · **Time:** Fri Oct 9 · 10:55 AM to 11:35 AM · **POV:** wes · **Target:** 1,100
**Purpose.** A floor doing what people do instead: arguing about something else, very hard. And the cover story, arriving one status at a time.
**Beats.**
1. The caged TV. The Rose Garden, late morning: the President, hands on the lectern, saying he is surprised and humbled, that he does not view it as a recognition of his own accomplishments; that his daughter came in to say it was also the dog's birthday. The people's couch, full: nobody went to class.
2. **Tanner and Naveen, for the third time,** and it is too loud. Tanner has shaved and put on a collar and is a College Republican again from the neck up: nine months, two wars, a decision pending on forty thousand more troops, "a prize for a *speech.*" Naveen, who would normally enjoy this, is arguing like a man bailing a boat. Lincoln: "In my country, also, you can receive a prize before the work. It is called a *deposit.*" Nobody laughs; he did not mean it as a joke; he writes nothing down. Isaiah, the ball in his lap, not bouncing it: "Man got a prize for what he might do. I'm trying to make a team for what I might do. I ain't mad at him."
3. **Choice `e5m8_nobel`** (Tanner turns to him: "Kincaid. History guy. Come on.").
4. **The story, in pieces, off Naveen's MacBook** (he reads them out in the flat voice; this is the social-media beat):
   - Owen Renner's wall: "praying for u bro." "get well O." A girl from Batesville: "your mom is on her way, she said to tell you she's bringing the blue blanket."
   - Zeta Chi's page, 10:40: **"Scary night. Thinking of our pledge brother Owen and his family."** Forty likes.
   - The version on the floor by eleven, with no author: left the study table sober at half past eleven; kept going alone in his room; roommate home sick in Seymour; fell. Tanner says it too, in the same words as the status, and looks at the television while he does.
   - **Juice** has untagged himself from every Thursday photo he's in. All of them. Naveen sees the feed do it, eleven times in a row, "Jason Park removed a tag." He looks across the lounge at Juice. He doesn't say it. He aggregates.
5. **Wes.** He was on that landing. *Alone in his room.* The boy was on a stairwell floor with a stranger's sweatshirt under his head, laid out the way you lay someone out. **Tell 1:** he stops moving. The bottle cap in his pocket stops. Dani, beside him, feels the couch change and puts her hand flat on his knee and leaves it there like a paperweight. `wes.temper` +1. Nothing else. There's nobody to be angry at; that's the problem with it.
6. His phone. `sixAM != 'caroline'`: at 9:12 it had said: *"This is not a correction. Were you the one who found him? That is a direct question, and you answer those."* He had answered: "Yes." At 11:20, on every road: *"The Briscoe lot. Your car. Fifteen minutes. This is a request."* She has never used that word.

**Choice `e5m8_nobel` (minor).**
| Option | fx | Result |
|---|---|---|
| "It's premature. You don't hand out the medal at the first inning." | `wes.politics` +1, `tanner.bond` +1 | Tanner, too grateful: "*Thank* you." |
| "They gave it for changing the temperature. That's a real thing. Ask Europe." | `wes.politics` −1 | Naveen: "Citation needed." Nobody enjoys it |
| "Ask me in ten years. That's the only honest answer anyone's got." | `wes.want` +1, flag `nobel:'ten'` | Isaiah: "That's a teacher's answer." Lincoln: "That is the deposit." |
**Audit hooks.** Real people on a television only; the President's remarks paraphrased from the public Rose Garden statement (late morning, Oct 9). No mockery of the award carries the scene; the argument is displacement and reads as such. Nobody says "Library." Owen's mother is unnamed here ("your mom"); Julie is E6. Wes does not accuse anyone.

---

#### `lot_record` — "On the Record" · **TIER-1** (Wes and Caroline, 5 of 5)
**Location:** the Briscoe lot, the silver Accord · **Time:** Fri Oct 9 · 11:38 AM to 12:20 PM · **POV:** wes · **Target:** 1,600
**Purpose.** §4 row E5. The game is suspended by her. On every road she hears (or hears again, and takes down) the word. It is the closest they have stood, and nothing touches.
**Beats.**
1. She is at the car before him. **She has nothing in her hands.** No papers; it is the first day since August he has seen her without five. The camel coat, buttoned right now. Hair done. Pearls. *Finished,* a degree past, the way she was the Monday of the fifth; he knows that look for a siren now and does not know what it's a siren for.
2. She looks at the jeans. Her eyes go to them and stay there a full second and come up. "You haven't changed." "No." "Has anyone told you to?" "Three people." "Then I won't." They stand at the trunk with the width of the car's taillight between them, which is eighteen inches, which he notices is the rail.
3. **What is on the record already.** `sixAM:'caroline'`: "You called me." "I did." "You don't—" "I know what I don't." She nods; that's all; it is everything. Otherwise: "Statement. You called someone at ten to six, and it wasn't this desk. The desk has filed that. The desk isn't asking who." (`hannah`: he tells her anyway. "Reyes. …The flu clinics. *Hm.*" She has just connected a volunteer badge to a file from August and he watches her do it without knowing what he watched.)
4. **He tries the door she closed.** Because it is where true things go: "Off the record—" **"No."** Not sharp. "Not today, Kincaid. I'm suspending it. I don't want one true thing from you that I can't use. I want this on the record, all of it, with the clock on. You can say no to that. You can't say it off." (Bible: the game is suspended; she wants it on the record. `otr.played` stays 4.)
5. He tells it. On the non-call roads this is where the word comes out, the same way, sideways, because Owen was funny: "…up to the Library. In a house that doesn't own a book." **Her pencil stops.** She has taken the Moleskine out for this; he has never seen it opened in front of him. Everything about her that moves, stops. Then the grammar: "*Up to.* Not *in.* You're certain of the preposition." "He did air quotes. With a sock." She writes. It is the smallest he has ever seen her write. On the call road: she has him say it again, and it costs her exactly the same and she is better at hiding it the second time.
6. She asks eleven questions and they are all about Thursday and Friday. What time. Who said it. What he saw and what he was told: two columns. **She does not ask one question about any other year.** She does not say whose house it is, or whose signature is on the bid card, though he tells her what it says, and when he says *Tell Julie we've got him* her cheek goes in and stays in.
7. **Choice `e5c9_record`.**
8. **The statement.** Closing the notebook. She is looking at the lot, not at him; those are the terms. "Statement. I was awake at five-twenty this morning. I'd like you to know I was awake." He isn't allowed to answer it. He doesn't know what it means. He knows it's the truest thing she has given him and that it came with nothing attached. (On the call road she said it at six; here she adds: "I'm saying it twice. The desk doesn't repeat itself. Note the exception.")
9. **No knock.** She doesn't say "Kincaid" at the end and he doesn't knock on the roof. She gets as far as the first row of cars and turns: "Change your clothes." "Is that a correction?" "It's a request. I'm trying them out." She goes south, toward Read, eleven steps to the curb. He counts. He stays by the car another minute and then goes, not to change, but back in by the north stairs.

**Choice `e5c9_record` (major).** Prompt: *"On the record. All of it. You can say no."*
| Option | Tag | fx | Result |
|---|---|---|---|
| "On." | On | `caroline.trust` +1 (cap), `case.owen` +1, flag `fri:'on'` | "Then it's mine." The same three words as the porch. This time neither of them is pleased with them |
| "What I did is on. What he said to me in a laundry room is his. When he can talk, ask him." | Owen's | `caroline.trust` +1 (cap), `wes.asks` +1, flag `fri:'owens'` | A long look. "That's the right rule." Her jaw works. "It's extremely inconvenient that it's the right rule." She draws a bracket around one line in the Moleskine and writes a small *O.* beside it. **She has still heard the word.** She can't un-know it; she will not print it without him |
| "No. Not this. Not yet." | Off | `caroline.trust` −1, flag `fri:'no'` | "All right." She caps the pencil. "I can't un-know it." "I know." "I wasn't warning you. I was telling you what it's like." (Ledger untouched: he didn't pay, he declined) |
`log`: "Friday, the Briscoe lot. She wanted it on the record."
**Audit hooks.** **No touch.** No "Wes." No "sorry." No game. No laugh is required in this scene (the bible's every-scene rule yields to the DECISIONS tone note for the dark half): one dry exchange at most ("I'm trying them out"). [SEALED] the stillness is one beat, covered by a preposition; no interior for her; she asks about 2009 only; nothing gives the room a history; she does not mention 4:12, Reid, or the Saab (rule four; and she does not know enough to say). `carolineHeardLibrary` set on all roads.

---

#### `tag_thanks` — "Thanks, Man" (the cliff) · **TIER-1**
**Location:** the third-floor landing; the Read lot; a Read window · **Time:** Fri Oct 9 · 12:40 PM to 12:46 PM · **POV:** wes, then ensemble · **Target:** 550
1. The landing has been mopped. Bleach. The window, the lot, the radiator, the same three sentences from Tuesday's cold open, word for word, and then a fourth: there is a square on the linoleum that is cleaner than the rest. Wes sits on the top stair in the jeans. He still has the navy sweatshirt; it is folded on his knee, the way Owen folded strangers' clothes.
2. His phone. A number he doesn't have. 12:44 PM:
   **"heard you were the one who found him. thanks man. — Reid."**
   (`chicago:'reid'`: add a second bubble, "you're a good dude. always said so.") He reads it. A good guy does that. He thinks it again, the way you press on a tooth.
3. **Cut. The Read lot.** The Saab. The passenger door is open and has been since somebody opened it to be sick on the asphalt. Reid Halloran, half out of the seat, feet on the ground, in yesterday's white oxford with the cuffs scrubbed pink, typing with both thumbs. They are shaking badly enough that he has to do "found" three times. He hits send. He looks at it. The smile comes, late, for a phone.
4. **Cut. A third-floor window above the lot.** Caroline, in the camel coat, home four minutes, the Moleskine open against the glass. She is watching her boyfriend type. She looks at the heel of her hand, where the pencil hasn't washed off. She writes two things on one line, tiny, and the camera is not close enough to read them. Ruth Ann, behind her, on the bed, a nursing text shut on her finger: "Caroline. What time did he—" "I know what time."
5. Black. END card: *"Four days. A lawn, a laundry room, a study group that finally met, a Thursday, and a landing at twenty past five. He was already on his side when you got there."*
**Audit hooks.** The text is verbatim from the bible. Reid has Wes's number via Juice, off page; Wes now has Reid's (`reidNumber`). The END card is player-knowledge only: no names from the hall, no "Library," no times from the cutaways. [SEALED] nothing legible in the notebook.

---

## 5. CARRY-FORWARD (what E5 hands to E6 and beyond)

| Flag / stat | Set by | Pays |
|---|---|---|
| `watchCheck` (all roads) | `cold_open` | The phrase is a house joke about a watch that stays on. E7-E8: it turns. E8 barn: Tack takes the watch; the joke stops being one |
| `e5lineup` ∈ {took, covered, again}; `brick.interest`; `sully.bond` | `e5c1_lineup` | E8 barn: on `covered` Brick goes at Sully sooner and Sully knows why; on `again` Brick has already seen tells 1-2 and wants the rest |
| `owen` ∈ {quit, joke, room}; `owen.trust` (1-3) | `e5c2_owen`, `e5m6_owen` | **E6 ★ ICU visit:** `owen.trust` ≥ 2 means Julie Renner already knows his name ("the laundry-room boy" / the cardboard was in the personal-effects bag on `room`). E10 Ask-Owen needs ≥ 4 |
| `studyGroup`; `stmt` ∈ {hand, seminar, dani}; the statements game (one each per sitting; received, not answered; no looking) | `wells_group` | Every later episode: Tuesdays at Wells is a standing excuse. E6 jacket walk; E7 fight (a statement can be thrown: it was on the record); E10 porch |
| `e5hour` ∈ {okay, hold, read}; `caroline.trust` (7-10) | `e5c3_hour` ◆ | E7: on `hold`, "you asked me to hold it once" is her first exhibit when he asks her to stop; E10 choice 2 is a second offense |
| **The Fifth Paper lot post, Wed Oct 7** (`postRan`) | `kitchen_post` | E6: Zeta's paranoia has a target before the JAC tip; the IDS editor has read it; E8: her JRD search starts from her own clip |
| `colin` ∈ {owned, yard, silent}; `drewSuspected`; `lambda.standing` | `e5c4_colin` ◆ | E7 Drew accused: on `owned` the house can't pin the press leak on Drew and the accusation is about August only; on `yard`/`silent` it is about both, and Wes is "the person present" when it turns |
| `stricklandKnowsSource` (all roads); `strickland.grudge` 1 | `cut_zeta_wed` | E7 cold open: his line is addressed to a name he has heard three times. On `statement:'palm'` grudge +2 |
| `deskOwned`; `daniKnowsDoorway` paid | `e5m2_desk` ◆ | E7 porch fight: the doorway is still his to throw; she now knows Dani knows |
| `e5tag`; `untagged`; `whitney.interest` (3-4); Reid's eleven-minute like | `e5m3_tag` ◆ | E6 Whitney's album; Reid "likes, then unlikes" has a precedent |
| `saidStairs` / `askedOff` | `e5m4_stairs` | Weights ★1's cost |
| `daniSaid`; `wes.want` | `e5m5_want` | E8 last time: "say what he wants out loud" has been said once before, or never |
| **`stayedOver` / `wentBack`**; `heardStairs`; `daniWrittenUp` (stay only: Kristen logs an unsigned overnight in the desk clerk's own room) | `e5c5_stay` ★ ◆ | **Who carries it.** Stay: Wes (the stairs) and Dani (the bed; a write-up on file when page 41 puts her job on the table in E7). Go: Wes alone (3:08, a door, *Thursday*); in E6 he tells her or doesn't, and in E6 he realizes whose doors those were. E8 dock arithmetic: "the night you stayed" / "the night you went" |
| `isaiahFri` ∈ {counted, stop, carried}; `wes.asks` (2-3); echo **Tue Oct 13, 10 a.m.** | `e5c6_isaiah`, `stairs_thu` | E6: tryout Mon Oct 12; the echo; Hysteria (line or stands). On `stop` the word is spent |
| **`sixAM`** ∈ {hannah, caroline, jim, nobody}; `firstCall`; `hannahSawIsaiah`; `fatherSon`; `wes.temperFloor` | `e5c7_call` ★ | E6: Hannah at the ICU desk in a volunteer badge (hannah road: she walks him in); Jim at Hysteria already knows (jim); the jacket walk plays warmer on `caroline` (she has been called); E7 Halloween: Hannah's job for him echoes the landing; E9 4 a.m.: on `hannahSawIsaiah` she is watching Isaiah before he greys |
| `tannerDoor`; `bernieSawTanner` | `e5m7_tanner` ◆, `cut_mass` | E6 Tanner's Sunday service; E7 `tannerWavering` (one step ahead on `knocked`); Bernie is the person he almost tells |
| `statement` ∈ {facts, palm}; `case.owen` (0-3); `wes.exposure` (4-5); `hasSweatshirt` (all roads) | `e5c8_statement` ◆ | E6: IUPD closes it as self-inflicted on both; on `palm` the file has one sentence that doesn't fit and Purcell remembers it. **The sweatshirt is Cole Mahler's:** a Carmel Lacrosse crewneck† turned inside out. Wes finds the print in E6. It is how the two Carmel boys' hinge starts (E8), and the first physical object in the case |
| `nobel`; `wes.politics` | `e5m8_nobel` | Table talk, E6 and Nov 7 |
| `fri` ∈ {on, owens, no}; **`carolineHeardLibrary` (all roads)** | `lot_record` | E6: her IDS pitch has an on-record finder, or doesn't; on `owens` she waits for Owen and that is why she is at the ICU on her own account. [SEALED] bible §2.3 from here |
| "I was awake at five-twenty." | `lot_record` | A statement on the record that neither can explain to the other. E7: he may throw it. E10: she may finally say why, off |
| `reidNumber` (all roads) | `tag_thanks` | E6 cold open: an unanswered text from Reid Halloran. Stage 2 begins that week |
| `ruthAnnSaw410`; `whitneySaw345`; Jimmy until 3:30 | cutaways | Witnesses nobody has asked: Ruth Ann (E7, when Strickland's arm is around her; S2); Whitney (S2-S3, when she needs something of Reid's); Jimmy's JAC tip (E6) |
| Kasia's Sidekick: plugged in, four voice notes | `cut_kasia` | E6: the Oct 10 notice. Later October: the real partial recovery (10.D) |
| Ray: Warsaw twice, in a tie; outcome unknown | `dani_a` | E6-E8 per 10.B #34 |
| Trevor's page (`In 2:51 / Out 3:04`, host T. HOLLIS, names in the clerk's hand) | `cut_carry` | **E6 tag: page 41.** Dani audits Mon Oct 12 and fixes Trevor's pages, as she said she does |
| Plants #16, #6 | `laundry_owen`, `cut_kasia` | Log in leads §10.7 with scene ids when drafted |

**Stat envelope after E5 on this save.** `caroline.trust` 6-10, `bond` 10, `tension` 10; `dani.bond` 9-10, `dani.trust` 9-10; `wes.want` 3-9; `wes.asks` 2-3; `wes.exposure` 4-5; `wes.temperFloor` 0-2; `isaiah.bond` 5-10; `hannah.bond` 6-8; `case.owen` 0-4; `owen.trust` 1-3. `otr.played` 4.

---

## 6. WORD TARGETS

| Scene | Target | | Scene | Target |
|---|---|---|---|---|
| cold_open | 1,400 | | cut_pit_b | 1,300 |
| laundry_owen | 1,300 | | cut_carry | 800 |
| cut_recorder | 650 | | cut_laundry | 650 |
| wells_group | 1,800 | | cut_saab | 1,200 |
| kitchen_post | 1,300 | | stairwell | 2,000 |
| cut_zeta_wed | 1,000 | | six_am_* (one of four) | 650 |
| desk_wed | 900 | | floor_morning | 1,600 |
| open_mic | 1,500 | | cut_mass | 600 |
| stairs_thu | 650 | | nobel_lounge | 1,100 |
| dani_a | 1,500 | | lot_record | 1,600 |
| cut_pit_a | 1,000 | | tag_thanks | 550 |
| cut_kasia | 1,000 | | **Any single path** | **≈ 28,250** |
| dani_b | 1,800 | | Off-path written (3 six_am, 1 ★1) | ≈ 2,350 |
| stay_five / back_to_four (one) | 400 | | **Total to draft** | **≈ 30,600** |

Wes POV: 16 of 25 scenes, about 20,050 words (71%). Cutaways: 9, about 8,200 (29%). Wes/Caroline shared page time: about 6,450 words on the call road (5,800 otherwise). Wes/Dani intimacy, dramatized: 3,300. If a scene runs long, take it from `kitchen_post` or `nobel_lounge`, never from `cut_pit_b`, `stairwell` or the Dani scenes.

---

## 7. ERA AND PHONE NOTES (Oct 6 - 9, 2009)

- **Skins.** As E4: `iphone3gs` (Wes, Lincoln, Whitney, Jimmy; Cole 3G); `blackberry` (Caroline, Reid, Juice's Curve, Strickland's Bold, Tanner's Storm); `razr` (Dani, Tack, Bernie, Hannah, Sully; Ruth Ann's Tracfone falls back to it). **Open item carried from E4:** the header keeps Reid on `iphone3gs`; the tag never shows the device, only thumbs and an unknown number. Kasia's Sidekick LX is a lit object with a spinning screen: no thread.
- **CORRECTIONS DESK thread, in order:** Tue 4:58 PM (the summons) · Tue 11:57 PM · Wed 11:58 PM · **Thu 11:57 PM (sent from Kasia's floor; "the desk is not closed")** · Fri 9:12 AM, a direct question, lowercase rules off (non-call roads only; he answers "Yes.") · Fri 11:20 AM ("This is a request."). **No goodnight Friday inside the episode.** He initiates exactly once, by voice, on `sixAM:'caroline'`; never by text.
- **Calls.** One phone overlay with `app:'call'` at ★2 (four variants). 911 is prose, not an overlay.
- **The unknown number** at 12:44 PM renders as digits with an 847 area code, unsaved. (She is 847 too; do not comment on it.)
- **Facebook, fall 2009.** Wednesday: Naveen's tagged table photo; likes are visible by name; a like can be withdrawn and leaves no trace but the memory of having seen it. Friday: a wall filling with "praying for u"; a chapter page's status; "removed a tag" stories in the feed. No reactions, no hashtags, no "story," no group chat beyond the floor's SMS thread. **"In a relationship" is still not touched** (E6).
- **Blogspot.** The Fifth Paper: a default template, no byline, a Gmail contact. Posted 6:00 a.m. by schedule.
- **Phones in a shoebox.** Smartphones are rare enough among nine freshmen that the box holds two BlackBerrys, two iPhones and five flips.
- **Paper.** The guest binder; grade sheets; a county mortgage photocopied at a dollar a page; a legal pad with two columns; an index-card bid; Sharpie on skin; a dryer-sheet box top.
- **No** amnesty law (Indiana's Lifeline Law is 2012; nobody in a hallway in 2009 has a statute telling them a call is safe: do not have anyone cite one), AEDs on dorm floors, phone flashlights, read receipts, typing dots, emoji, GroupMe, Uber, "wellness check."
- **TV.** Lounge sets are cable in cages, left on overnight. Friday: breaking news at 5 a.m.; the moon at 7:31; the Rose Garden late morning.
- **Clothes and objects to track.** The watch: on in every scene; a joke Tuesday, an instrument Friday. The lanyard: off by his hand, onto the bedpost. Caroline: wax jacket Tue-Wed; **the camel coat from 4:10 a.m. Friday on**, first over nightclothes and buttoned wrong, then right; pearls on in every Wes scene; **no newspapers on Friday.** Reid: white oxford Thursday night through Friday noon. Cole's sweatshirt: under a head at 3:00, in Wes's hands by 5:55, on his knee at 12:40. Owen's tie: Cole's knot Wednesday, no knot Friday. The jeans: not changed inside the episode. The elevator: out from Wednesday night.

---

## 8. NEEDLE-DROPS (all released by the date used)

| Scene | Cue | Release | Note |
|---|---|---|---|
| cold_open | Kirk Franklin, "Looking for You" (one earbud) | 2005 | Isaiah's; carried from E4 |
| kitchen_post | Dwight Yoakam, "Guitars, Cadillacs" | 1986 | Tack changes the station to it |
| cut_zeta_wed | Frank Sinatra, "Summer Wind" | 1966 | Strickland's "selling" music |
| open_mic | Phoenix, "Lisztomania" | 2009 | House speakers; Naveen's taste |
| dani_a | The Temper Trap, "Sweet Disposition" | 2008 (U.S. 2009) | On repeat; nobody gets up |
| cut_pit_a | Jay Sean ft. Lil Wayne, "Down" | 2009 | From a window at the Zeta door, **before** the night turns (bible) |
| cut_kasia | Neko Case, "This Tornado Loves You" | Mar 2009 | Laptop, low |
| dani_b | Lady Antebellum, "Need You Now" | single Aug 2009 | A Razr speaker at a quarter after one (bible). **Last music in the episode.** Returns in E8 on the dock |
| After 1:15 a.m. | **Nothing.** A siren at 5:31 | | Bible: "then only sirens" |

---

## 9. REAL-WORLD CALENDAR

| Date | Fact | Use | Confidence |
|---|---|---|---|
| Fri Oct 2 on | T-Mobile Sidekick data outage begins | Kasia | Verified (search, this pass) |
| Tue Oct 6 | Microsoft says the fault "likely" lost contacts, photos and other data | `cut_kasia`, `open_mic` | Verified |
| Tue Oct 6 | Nobel Prize in Physics announced (fiber optics; the CCD sensor) | `wells_group` ("Lincoln should send a card") | High (recall); name no laureate |
| Wed Oct 7 | Eighth anniversary of the start of the war in Afghanistan (Oct 7, 2001); the troop-request debate is in the news | `kitchen_post` radio; `nobel_lounge` | High |
| Thu Oct 8 | Nobel Prize in Literature announced | One clause at most | High |
| **Fri Oct 9** | **Nobel Peace Prize announced in Oslo at 11:00 local, 5:00 a.m. Eastern.** Indiana has kept Eastern daylight time statewide since 2006, so Bloomington is on that clock. The White House woke the President a little before 6; an internal alert went out shortly after 5 | **Load-bearing: `stairwell`.** At 5:20 the news is twenty minutes old on an overnight cable set | Verified for the before-6 wake-up and the just-after-5 alert (search); the 11:00 Oslo hour is recall plus arithmetic and is consistent |
| Fri Oct 9 | Rose Garden statement, late morning ("surprised and deeply humbled"; not "a recognition of my own accomplishments"; his daughter and the dog's birthday) | `nobel_lounge`; paraphrase only | High on content; **clock time unverified:** write "late morning" |
| Fri Oct 9 | NASA's LCROSS impact on the Moon, about 7:31 a.m. Eastern | `floor_morning`, one line | Medium (recall): cut if it fails |
| Sat Oct 10 | T-Mobile notice: data "almost certainly has been lost" | **E6**, not here | Verified |
| Oct 15-18 | Microsoft says most or all data was recovered and begins restoring it | **10.D decision** | Verified |
| Sat Oct 10 | IU at Virginia (L 7-47) | Not in E5 | Factcheck H |
| — | No Indiana medical-amnesty law until 2012 | Never cited by a character | Factcheck |
| — | "Bloomington Hospital" is the period name | Brick, Tack | Bible list: still flagged |

**Unverified, used as texture (fallbacks written):** "keep it charged" as Sidekick forum advice during the first week (I recall it from the Oct 10 notice; the search did not confirm it; it is given to a forum, not the company); overnight BBC on the local public station (fallback: a silent car); the weekday Mass hour at St. Paul Catholic Center; a comedy room's Wednesday open mic (unnamed); the stay-home flu rule's wording; forty-one degrees at 3 a.m.; sunrise about 7:50; IUPD procedure and the hour a chapter would phone it in; the county recorder's copy fee; which Briscoe tower is "north."

Sources checked this pass: [Time, "This better be good."](https://content.time.com/time/nation/article/0,8599,1929540,00.html) · [PBS NewsHour, Oct 9 2009](https://www.pbs.org/newshour/politics/white_house-july-dec09-obamanobel_10-09) · [Wikipedia, 2009 Sidekick data loss](https://en.wikipedia.org/wiki/2009_Sidekick_data_loss) · [Microsoft statement, Oct 13 2009](https://news.microsoft.com/source/2009/10/13/microsoft-statement-on-platform-stability-issues-for-sidekick-customers/) · [Data Center Knowledge, Oct 10 2009](https://www.datacenterknowledge.com/archives/2009/10/10/t-mobile-microsoft-lost-all-the-sidekick-backups)

---

## 10. PLANTS [SEALED]

Budget (leads §10.7): at most two new per episode. **E5 lays exactly two.**

| # | Plant | Scene | On first viewing | Rule |
|---|---|---|---|---|
| 16 | **The Library.** "Up to the Library, nine sharp… There is not one book." | `laundry_owen` (Owen, as a joke; Wes laughs) | Frat color | Said by Owen once; administratively by Strickland once ("Library hours"); by an active once on a landing; then by Wes to Caroline on Friday. **The camera never enters it. Nobody describes it. Nothing gives it a year** |
| 6 | **She never says sorry.** "It's a word. People use it to make themselves feel better." | `cut_kasia` (Kasia's POV) | Pride | No flinch, no interior. She answers it with an act (the laundry) inside the hour |

**Recurrences, not new plants.** #2 (she will not go upstairs at Zeta): not touched; she is never in that house this episode. #11: not in span. **Her stillness at the word** (`six_am_caroline` / `lot_record`) is the first consequence of #16, plays as precision, and is never explained (bible §2.3). **Woodsmoke** on Reid in the Saab is weather and is cuttable. **"Rule one: nobody calls"** is the 2007 root surfacing as a joke; the player has no way to know that until E7-E8. **What she writes at the window** is not legible.
**Not here:** no composite, no sister, no "Bird," no 2005, no notebook page readable, no reason given for why this story is hers.

---

## 11. AUDIT CHECKLIST FOR THIS EPISODE

**Continuity with the save**
- [ ] Read at least once each: `isaiah.heart:'asked'` (mornings counted down; tryout Mon Oct 12 stays off page), `kaylee:'stayed'` (her reason for "stay"), `daniMahler:'door'` ("I know where the door is"), `lincoln:'asked'` (sidewalk; the set), `teo:'plan'`/`teoPledged` (lineup; steward), `numbers:'told'`+`lot:'on'` (the post), `wesTexted` (direct questions answered), `tackKnowsThing`, `daniKnowsDoorway`, `surveyorCard`, `knowsBlog`, `e4m10_brick`, `rule8:'no'` (armed, unpaid), `noraRingtoneKept` (one Nora text; the ringtone does not play).
- [ ] `caroline.*` and `dani.*` never exceed 10. `otr.played` stays 4.
- [ ] Wes never initiates a text to her. Reid has no number for Wes before 12:44 p.m. Friday and is never shown getting it.
- [ ] Dani's mother unnamed; roommate is "Jess†," one clause; Ray's outcome unknown.
- [ ] The third-floor landing is described in the cold open in three plain sentences that recur verbatim in the tag.

**Wes and Caroline**
- [ ] Five meetings (study room, desk, comedy room, phone or 9:12 text, lot) and a thread. **No touch in any.** Nothing physical beyond the bible's E5 row (none).
- [ ] More open, never further along: no kiss, no near-kiss, no "Wes," no "sorry," no word that she doesn't want Reid, no question about Reid or home, nothing asked about the hand. Statements only, one each per sitting, received and not answered.
- [ ] The game is not played. She suspends it aloud on Friday. No off-the-record content is quoted anywhere.
- [ ] Her jealousy: at most two leaks (the `stmt:'dani'` reply; the stage at the open mic), each covered inside seconds. She is never unkind to or about Dani; Dani is never strategic.
- [ ] Tue-Wed scenes each have a real laugh; one uncovered honk (Wells). Friday has none and needs none.
- [ ] Trust has four live ways to fall (hold −2, read −1, the desk −1, Friday "no" −1) and each is reachable.

**Intimacy**
- [ ] `dani_a`/`dani_b`: dramatized door to door, 3,300 words, heat 5, plain anatomical words, funny, no summary as primary intimacy, no permission ritual, both 18 on the page, watch on. He is unguarded, not rough. "Stay" once.
- [ ] `cut_saab`: heat 3; Reid 20, Caroline 18; she initiates; nothing against anyone's will; camera on her face; hand in his hair, **not on his neck**; she neither comes nor fakes; he says nothing about the night.
- [ ] No minor is in or near sexual framing (Kaylee is only quoted; Gina is a voice on a phone before the door opens).

**The hazing night**
- [ ] The camera never crosses the threshold in `cut_pit_a`/`cut_pit_b`; no sentence describes the room; no character describes it.
- [ ] Nothing about the drinking is fun, impressive or quantified beyond a numeral. No slang that makes it sport.
- [ ] Cole says "Call 911" twice; Juice says hospital once; Reid calls a number twice and waits; 1:40 to 2:20 is written without compression; "Take him home."
- [ ] Consequences are on the page by noon: a boy who may not live, a mother driving from Batesville, eight freshmen who each did nothing in a different way, a clean statement that fits a false story.
- [ ] Nobody is a cartoon. Reid is likable in every frame he is in, including the last one. The narration passes no verdict.
- [ ] 911 is never a player choice. No amnesty law is cited. Owen is 18; his body is described only as a patient's.
- [ ] Page 41's facts are exact and its number is not shown. Dani knows nothing yet.

**Ensemble**
- [ ] One real beat each, minimum: Isaiah (three scenes), Teo (kitchen; the ID), Sully (push-ups; the statement advice), Lincoln (sidewalk; the bomb; the camera he doesn't lift), Naveen (the dock; the untagging), Juice (the hall), Tanner (2:51; the door; the steps), Tack, Brick, Colin, Drew, Rhett; Kasia, Ruth Ann (the watch question; 4:10), Bernie (the steps), Whitney (the laundry room; 3:45).
- [ ] Whitney and Wes exchange no words.

**Sealed and player-facing text**
- [ ] `previously`, `log` strings, hints, the END card and the `owen` castIntro contain nothing from §2.2-2.3: no hall, no 1:40, no names of who carried, no "Library" as anything but Owen's joke, nothing about why Caroline stopped.
- [ ] Real people only on a television; remarks paraphrased; no invented conduct. Real companies (a casket maker, a phone carrier) named neutrally.
- [ ] After 1:15 a.m. no music cue appears in any block.
