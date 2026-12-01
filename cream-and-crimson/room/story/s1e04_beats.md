# S1E04 — "COPENHAGEN" — BEAT SHEET (PLAYER'S PATH)

**SEALED. Writers' room only.** Built on `season1_bible.md` §4, §5, §6, §7 (E4 and its neighbors), §8, §9, §10 (10.A, 10.B, and the new 10.C); `leads.md` §§1-4 and §10.7; `cast_bible.md`; the three canon digests; `save_after_s1e01/02/03.md`; `DECISIONS.md` (every showrunner section, newest first). Passages marked **[SEALED]** touch leads §10 and must never surface in player-facing text, recaps, dossiers or hints.

**Read before drafting:** `s1e03_canon_digest.md` §0 (how the save resolves), §3 (open threads), §4 (facts not to contradict), §5 (runners), §6 (bugs). If this sheet and a digest disagree about what the player read, the digest wins.

---

## 0. EPISODE HEADER

```js
CC.registerEpisode({
  id: 's1e04', season: 1, number: 4,
  title: 'Copenhagen', subtitle: 'Eighteen votes. Two minutes.',
  airDate: '2009-10-01',
  era: { phone: 'iphone3gs', social: 'fb2009' },
  previously: [
    'Move-in day. A futon up five flights. Dani Castellano called you Carmel before she knew your name.',
    'A fire escape behind Zeta Chi. Caroline Whitlock, three guesses, and a game with rules: off the record.',
    { cond: "chose('c06_guesses',0) || has('concededHalf')", text: '"Two and a half. I don\'t hate it yet." "That isn\'t a rebuttal, that\'s a payment plan. I\'ll collect the half in October."' },
    { cond: "has('saidHeDid')", text: '"I hope he deserved it." "He did." "Good."' },
    { cond: "has('toldTeach')", text: 'Off the record, you told her what you wanted to be before somebody explained what was sensible.' },
    { cond: "has('noraRingtoneKept')", text: '"Mr. Brightside," set by your sister. "It stays. It\'s a tax."' },
    { cond: "has('seminar')", text: 'Lowell held out a pen. You took it. The State of Indiana has it in writing. Carmel does not.' },
    { cond: "has('numbersSwapped')", text: 'A contact between your brother and your father: CORRECTIONS DESK. She texts. You don\'t.' },
    { cond: "!has('numbersSwapped')", text: 'You never gave her your number. It was on a sheet taped beside a vending machine, and she is a reporter. CORRECTIONS DESK. She texts. You don\'t.' },
    { cond: "f.pyle === 'door'", text: 'On the fifth pass she went into Ernie Pyle Hall. You held the door.' },
    { cond: "f.e3cole === 'nod'", text: 'Dunn Meadow. A Carmel lanyard behind Zeta\'s table. "Kincaid." "Cole."' },
    { cond: "f.e3cole === 'brother'", text: 'Dunn Meadow. "Kincaid." "How is your brother?" Three people heard it.' },
    { cond: "f.e3cole === 'walked'", text: 'Dunn Meadow. "Kincaid." You walked.' },
    { cond: "f.warsaw === 'dad'", text: 'Your father reached for a business card in a lobby. You said one word. Ray Castellano buttoned the card into his shirt pocket himself.' },
    { cond: "f.warsaw === 'quiet'", text: 'Your father offered her father a job in a lobby. You said nothing. She didn\'t speak to you for two days.' },
    { cond: "f.warsaw === 'ray'", text: 'Your father offered her father a job in a lobby. Afterward you walked out to the truck yourself.' },
    'Kyle Brandt\'s photograph: CATCHER IS AT IU!!! (and has a GIRLFRIEND??) Under it, from Cole Mahler: "small world."',
    { cond: "f.leak === 'history'", text: '"She wears your lanyard like a campaign medal." "This is very Schleswig-Holstein of you."' },
    { cond: "f.leak !== 'history'", text: 'In a dead reporter\'s lobby she said one sentence about a lanyard that was not like her.' },
    { cond: "f.daniDefined === 'yes'", text: '"What are we?" "Kyle already told everybody. I\'m fine with what he said." "Okay, boyfriend. I own your Saturdays."' },
    { cond: "f.daniDefined === 'asked'", text: '"What are we?" "What do you want us to be?" "Mine till it isn\'t fun. And I want to be told first."' },
    { cond: "f.daniDefined === 'honest'", text: '"What are we?" "I don\'t know yet. I know I\'m here." "I\'d rather have that than a nice one."' },
    { cond: "f.daniDefined === 'unnamed'", text: '"Do we have to call it something?" "You know who talks like that? People with a backup plan."' },
    { cond: "f.debate === 'forces'", text: 'A basement on North Jordan. "Sometimes it\'s a parking lot, and one person, and forty seconds. I\'d go looking for the hail."' },
    { cond: "has('surveyorCard')", text: 'A surveyor in the side yard. You read his clipboard upside down: ZX Housing Corp. of Indiana.' },
    { cond: "f.tack === 'food'", text: 'Tack had stopped eating dinner. You put four cans of soup on his shelf and left no note. He left you a bag of seeds.' },
    { cond: "f.tack === 'money'", text: 'Tack had stopped eating dinner. You offered him money. It was your first fight.' },
    { cond: "f.tack === 'wait'", text: 'Tack had stopped eating dinner. You waited for a better moment.' },
    { cond: "has('blogComment')", text: 'The Fifth Paper. No author. Seven words, anonymous: "Citation needed. Footnote: you\'re good at this." She kept the screenshot.' },
    { cond: "has('toldHerHeKnows')", text: 'The Fifth Paper. No author. You told her you knew.' },
    { cond: "f.rule8 === 'no'", text: 'Night three. "Those three words. Have you ever said them to anyone else?" "No."' },
    { cond: "f.e3q === 'leak'", text: '"What was Tuesday? The lanyard." "It was unkind of me. She\'s the best thing in that building, and I knew it when I said it."' },
    { cond: "has('sawRail')", text: '5:14 a.m., the north stairs. Isaiah, gray to the lips, one hand on the rail, the other up at you: "Don\'t."' }
  ],
  castIntro: ['brandi','kaylee','trip','graham','meredith','bigtom'],   // confirm against earlier manifests
  start: 'cold_open',
  scenes: { ... }
})
```

`previously` is player-knowledge only: nothing from leads §10, no plant named, nothing from cutaways Wes could not know except what the player read. The Isaiah line stays last. `concededHalf` does not exist as a flag; key the "half" line on E1 choice history (`c06_guesses` option Concede) and fall back to omitting it.

**Span.** Thu Oct 1, 2009, 5:14 a.m. → Mon Oct 5, 11:58 p.m. Five days. (The bible opens on SR 37 on Friday. This path opens a day early for two debts: "I'll collect the half in October" and the 5:14 stairs. Logged in bible §10.C.)

**Shape.** Four acts, 31 scenes written, 28 on any one path. **Two forks:** ★1 Lincoln's bid (one branch scene of two), ★2 Teo's dues (one branch scene of three). **Ten major choices, ten minor.** Six cutaways (ensemble triptych, Caroline, Bernie, Ruth Ann, Reid, and the tag).

**Length.** Fixed scenes 27,700 words; **28,600 to 28,850 on any path** with branch scenes, plus about 900 of inline option responses: **about 29,500 to 29,750.** Ceilings, not floors.

**What this episode must do.**
1. Take Wes off campus with Tack, and let a federal waiting room be where two men who do not talk tell each other one thing each. A four-year-old arrives on Saturday and the whole floor reorganizes around her.
2. Put Copenhagen on Reid Halloran's face. The player must still like him at midnight on Friday, and be uneasy about why.
3. Give Wes and Caroline **five meetings and a text thread**: a posted grade sheet (she collects the half), a parking lot at eleven (a newspaper), a sidewalk with her parents on it, **a doorway for two minutes**, and night four with her feet on the Lambda Nu rail beside his. Corrections become how they say goodnight; on Saturday there is no correction.
4. **The one leak.** She walks into the Briscoe 4 lounge at 9:41 on Saturday night, sees a child asleep on his chest and Dani against his side, and leaves at 9:43 without a sentence. Caroline Whitlock has never left a room without the right sentence. It is in the guest binder in her own handwriting, with the times. She cannot deny it; he saw; she saw him see. **He does not call it out, on any road** (the option is shown locked). She is never unkind to Dani, to her face or otherwise, anywhere in the episode.
5. Wes and Dani at heat 4, fully dramatized: slow, by her request, and she cannot stand slow. The walls come down, hers first. **It scares Dani.** The jokes stop for about four minutes in the middle of the scene and come back as armor. "Don't be nice to me like that. I'll start expecting it."
6. Isaiah's heart: one choice with four answers, each wrong in a different way.
7. Split the floor. Bids on Monday: who gets a card, who pays for it, who watches from a window.
8. Lay plants **#14** and **#11**. Nothing else new from the sealed ledger.
9. End on two porches in two colors, a hand on Cole Mahler's shoulder, and a sentence in a basement: "since August."

**Stats in play (from the save).** `wes.temper` 0 (reset to floor), `wes.temperFloor` 0, `wes.exposure` 3, `wes.want` 5, `wes.asks` 1, `wes.politics` 0, `wes.grades` 6; `caroline.bond/tension/trust` 7/10/9, `caroline.ledger` 0; `dani.bond/trust` 10/5; `hannah.bond` 6; `nora.trust` 8; `fatherSon` 5; `reid.radar` 0; `isaiah.bond` 4; `lincoln.bond` 5; `teo.bond` 2; `sully.bond` 1; `tack.bond` 3; `colin.bond` 5; `ruthann.bond` 3; `whitney.interest` 2; `cole.thaw` −2; `lot.odds` 6; `lambda.standing` 6; `ray.respect` 2; `otr.played` 3. **New this episode:** `brandi.read` (0), `juice.bond` (0), `brick.interest` (0 if unset).

**Silent set at the top of `cold_open`:** `setStat: {'wes.temper': 0}`; clamp `caroline.*` and `dani.*` to 10 (the engine does not clamp; write `setStat` guards on any random save above 10); `flag: { hasDesk: true }`; and `if !has('numbersSwapped')` → `flag: { deskSource: 'roster' }` (bible §10.C #41). **From E4 on, writers key "she can text him" on `hasDesk`, which is true on every road.** `numbersSwapped` is flavor only.

**Trust can fall here (bible §10.B #38).** At 10/9 the interesting direction is down. Real routes this episode: lie about the half (−1); leave Tack's line for her text and let her find out (−1, and the first `caroline.ledger` point); push on rule four on the porch (−2, and night four is not played); lie inside the game (−2); hand the lot to the floor's gossip page instead of to her (−1, deferred to E6); tell Dani what the binder means (−1, deferred, if Dani ever says it to Caroline). Floor on this save: trust 4. No stat gates a kiss; none is written.

---

## 1. HOW THIS SAVE BENDS THE BIBLE'S E4

| Save fact | What it changes here |
|---|---|
| E1 `c06_guesses` Concede ("Two and a half. I don't hate it yet.") | "I'll collect the half in October." It is October 1. She collects at a grade sheet in the old Kelley hallway, in daylight, which by her own rule is on the record |
| `numbersSwapped`, she texts and he doesn't | "are you watching this??" arrives in a federal waiting room: lowercase, two question marks, **the first thing she has ever sent him that is not a correction.** The bible's choice becomes whether he answers at all, and what he leaves to do it |
| `tack:'food'`, `tack.bond` 3 | He never offered money, so Tack can ask for a ride without it being charity. **Tack asks.** "You got a car, Catcher." One point short of the E8 barn gate; this episode can earn it or lose it |
| `warsaw:'dad'`, `ray.respect` 2 | Wes has already learned what an offer costs in front of people. It is why he does not offer Dani anything when she tells him about January, and it is the sentence Jim says back to him if he asks Jim to pay Teo's dues ("That's Warsaw with the lights off") |
| `daniDefined:'yes'`; "I own your Saturdays" | Saturday is hers by contract. A four-year-old is signed into her binder as his guest, and Dani spends a football game on a couch watching what he is like with a child |
| Dani heard "Mahler" on Sep 12 and "put it somewhere" (digest §6.4) | Three weeks. She takes it out on Saturday night, when she needs to stop being the one who is exposed: "Who's Mahler." |
| `surveyorCard` | He is the only person who read the clipboard. Drew pulls a rushee into an exec meeting as a witness. That is how Wes hears the numbers |
| `blogComment`, `knowsBlog` | He knows where a fact would go if he handed it to her. On the porch she makes him choose: on the record or off. Her night-four question is about the comment |
| `rule4:'plain'`; `e3q:'leak'`; `withheld:'called'` | Rule four bars questions. It says nothing about statements. She uses the gap first without noticing (Thursday: "between two parents and a Halloran"); he names it Sunday. Her jealousy is already established and already half-confessed off the record, which is why the Saturday doorway cannot be explained away |
| `rule8:'no'` | Armed, not paid here. Nobody says "off the record" to a third party in E4. Audit it |
| `sawRail`, `rebounds`, `isaiah.bond` 4 | He has rebounded four mornings since the landing and counted every one. The envelope went in Mon Sep 28. `isaiah.heart` is chosen Sunday night with Jim Kincaid's voice still warm on the phone |
| `whitneyFriend`, `whitney.interest` 2 | Quiet seeding, step two. She speaks to him once (a grade). She sees which way Caroline walks at halftime. She is kind to Reid on Monday in exactly the right words. **Nothing happens with Wes** |
| `pokerNight`, `reid.radar` 0 | "Honest man." Reid's warmth to Wes is unchanged on Saturday and on Monday, and the player has seen Friday |
| `debate:'forces'`, `colin.bond` 5, `lambda.standing` 6 | Colin can spend capital on Lincoln if Wes makes him. Brick has a second reason to look at Wes |
| `caroline.tension` 10, `trust` 9 | See "Trust can fall here." |

**Changes to the bible's outline (logged in §10.C).**
- Cold open is Thu 5:14 a.m. on the north stairs, not SR 37; the drive opens Act Two with the Avett Brothers intact.
- The VA line is Friday morning; Chicago goes out a little before noon Eastern while Tack is eleven people from the window.
- **Reid never has Wes's number** (10.A #14), so the bible's "text Reid" option becomes "send word through Juice."
- Wes and Caroline get five meetings. The §4 row holds: her feet on the rail beside his, nothing touches; he volunteers a fact about Reid's father's company and she notices the distinction; corrections become goodnight.
- The Tudor Room brunch is told from **Ruth Ann's** point of view; the 5th is told from **Reid's**. Both plants stay outside Caroline's head.
- Caroline/Reid, Copenhagen night, is in a **first-floor guest room** at Zeta† (plant #2 holds: she does not go upstairs).
- Kaylee is signed into the Briscoe guest binder; the **weekly binder audit is Monday** and is seen on the page one week before it matters; **Reid Halloran signs that binder on Oct 5** delivering bids, and Jimmy Calloway's Grand Cherokee idles at the curb.
- Lambda Nu votes Sunday night; cards are walked to the dorms Monday at 5:30; the porches are Monday night. ("Bid day" is unverified; the page never names an IFC ceremony.)
- A scripted temper beat on Jordan (tells 1-2, then **a job**): the first rung of the bible's ladder (a job, then Tack takes the watch, then her hand).

---

## 2. BRANCH MAP

```
ACT ONE   cold_open ─ grade_sheet ─ porch_ask ─ lot_clip
ACT TWO   va_line ─ cut_copenhagen ─ va_lot ─ floor_friday ─ cut_night
ACT THREE exec_numbers ─ brandi_curb ─ jordan_sidewalk ─ lounge_kaylee ─ cut_halftime ─ dani_slow
ACT FOUR  cut_brunch ─ sunday_curb ─ teo_stairs
             ★2 (e4c7)  ┌─ teo_jim  (Jim pays, quietly)     ─┐
                        ├─ teo_drew (a plan, with Drew)      ├─ sunday_call ─ porch_rail ─ cut_fifth ─ desk_audit ─ bid_hall
                        └─ teo_no   (his no, respected)     ─┘
             ★1 (e4c6, chosen in sunday_curb, paid Monday)
                        ┌─ bid_lincoln_in  (conditional)           ─┐
                        └─ bid_lincoln_out (asked plainly / silent) ─┴─ bid_night ─ tag_august ─ END
```

**Who else each fork moves (bible §6.1).** ★1: Lincoln (a brother or the small permanent scar); Colin (spends his own capital on a floor vote, or doesn't have to); Brick (learns Wes will use leverage, and hates it); Naveen (keeps or loses his test audience on Monday nights); Rhett (gets his "wall"). ★2: Teo (pledges in debt to a man he has met once, pledges on a plan with his name on it, or stays on the floor as the outside witness); Jim (is asked for money by a son who told him "Dad." three weeks ago); Drew (opens the books to a freshman the day after telling the exec what's in them); Dani (Region sibling; she will have a view in E6).

---

## 3. CHOICE INDEX

| # | id | Scene | Kind | Gist |
|---|---|---|---|---|
| m1 | `e4m1_landing` | cold_open | minor | The landing where it happened |
| 1 | `e4c1_half` | grade_sheet | **major** | "It's October." |
| m2 | `e4m2_clip` | lot_clip | minor | What he does with page five |
| 2 | `e4c2_line` | va_line | **major**, hidden ◆ | "are you watching this??" |
| 3 | `e4c3_sister` | va_lot | **major** | Kaylee |
| m3 | `e4m3_chicago` | floor_friday | minor, phone | "Sorry about Chicago" |
| m4 | `e4m4_graham` | jordan_sidewalk | minor, hidden ◆ | "And what does your father do?" |
| m5 | `e4m5_survey` | lounge_kaylee | minor, hidden ◆ | Naveen asks what the tripod was |
| 4 | `e4c4_kaylee` | lounge_kaylee | **major** | A child asleep on him |
| m6 | `e4m6_slow` | dani_slow | minor | She asked for slow. She can't stand slow |
| 5 | `e4c5_mahler` | dani_slow | **major** | "Who's Mahler." |
| 6 | `e4c6_lincoln` | sunday_curb | **major ★ FORK 1** | Lincoln's bid |
| 7 | `e4c7_teo` | teo_stairs | **major ★ FORK 2** | Teo's dues |
| 8 | `e4c8_isaiah` | sunday_call | **major** | Isaiah's heart |
| 9 | `e4c9_numbers` | porch_rail | **major**, hidden ◆ | Drew's numbers |
| m7 | `e4m7_record` | porch_rail | minor (only if he volunteers) | "On or off. Pick." |
| m8 | `e4m8_herq` | porch_rail | minor | Her question |
| 10 | `e4c10_hisq` | porch_rail | **major** | His question (one option locked on every road) |
| m9 | `e4m9_audit` | desk_audit | minor, hidden ◆ | "Who visits for two minutes?" |
| m10 | `e4m10_brick` | bid_night | minor, hidden ◆ | "Leverage." |

No timed choices; one-step undo everywhere. `wes.temper` peaks at 2 on Jordan (scripted) and 3 if he answers Brick badly; no option is temper-locked in E4. **Tells 1 and 2 are written, in order, on the sidewalk.** The watch stays on his wrist in every scene.

---

## 4. SCENE-BY-SCENE

### ACT ONE — THE HALF (Thu Oct 1)

#### `cold_open` — "Day Eighteen"
**Location:** Briscoe north stairs, then the SRSC · **Time:** Thu Oct 1 · 5:14 AM · **POV:** wes · **Target:** 600
**Purpose.** Wes in motion, and the cliff re-armed without a word about it. Four mornings since the landing. He has become a man who counts another man's breathing.
**Beats.**
1. First cold morning; breath on the stairs. Day eighteen of two-a-days. Isaiah takes the stairs at the same pace he always has, which Wes now understands is a decision.
2. The landing between four and three. Wes has rebounded Monday, Tuesday, Wednesday; he knows the number of steps to it. Isaiah does not look at the rail. **Choice `e4m1_landing`.**
3. The SRSC. Two hundred makes. Isaiah, at 140, hands on knees for a three-count; Wes holds the ball one second longer than a rebounder should. Isaiah: "Feed me." The envelope went in Monday. "They said the twelfth, maybe. They'll post it." (Tryout date unverified: never more exact than "a week from Monday, maybe.")
4. Isaiah, walking back in the first light, unprompted and sunny: "You been counting. I can hear you counting. Count the makes." Nothing else. Title cards: CREAM & CRIMSON / Copenhagen.

**Choice `e4m1_landing` (minor).**
| Option | Tag | fx | Result |
|---|---|---|---|
| Stop on the landing and retie a shoe that doesn't need it. | Cover | `isaiah.bond` +1 | Isaiah waits, one hand nowhere near the rail. "You tie like a catcher. Double knot." He knows what it was. He lets it be a shoe. |
| "You good?" | Ask | flag `askedOnStairs` | "Slept right." A smile with the whole face in it. It closes the subject like a door on a spring. |
| Say nothing. Take the landing at his pace. | Silence | — | Twelve steps. He counts all twelve. |

#### `grade_sheet` — "The Half" · **TIER-1**
**Location:** the old Kelley building, second-floor hallway outside the lecture hall · **Time:** Thu Oct 1 · 4:15 PM · **POV:** wes · **Target:** 1,200
**Purpose.** She collects a debt from the pilot, in daylight, with a witness. E4's first laugh and its first on-the-record fact. Whitney speaks to Wes for the first time since E2 and learns one thing.
**Beats.**
1. Exam one, posted by the last four digits of the student ID on a sheet taped beside the door (period-true). Thirty people reading a wall like a casualty list. Wes finds his line: **81**. He had studied for it between a porch and a stairwell and feels nothing at all, which he notes.
2. **Whitney Blanton** at his elbow, green pen capped, having already found hers (the high score; she does not say the number, somebody else does: "ninety-eight, who *is* that"). "Kincaid. Apparently." (His own E2 line, returned with interest.) "Did we survive?" He says a number or doesn't; she is pleasant, exact, and gone in four sentences. What she takes with her: Caroline, arriving, does not look at the sheet first.
3. Caroline, wax jacket, five newspapers under her arm becoming four as she bins the sports section. She does not check her own score ("Ninety-four. Regrettably. I'd hoped to be bad at it; it would have simplified things"). Then, to the sheet: **"It's October."** "It's the first." "I said October. I didn't say I'd be gracious about which day." The debt, verbatim from August: two and a half; the third guess was that he hates business school; he said *yet*. "I'm here for the yet." **Choice `e4c1_half`.**
4. Her terms for a paid debt: a receipt. She writes nothing down (the black notebook stays in the bag; the reporter's pad is the one in her hand, and it stays shut). "Receipts are issued by text. Office hours are irregular."
5. The daylight rule, stated by him this time and getting it slightly wrong so she can fix it: "This is on the record." "Everything with a clock on it is on the record, Kincaid. It's four-nineteen. I'd say you've been warned, but I prefer it when you haven't."
6. She does not mention Dani. Not once. The absence is clean; this is her cover working perfectly, so that Saturday means something. Out: "Whitlock." Two taps on the wall beside the sheet. "Kincaid."

**Choice `e4c1_half` (major).** Prompt: *"I'm here for the yet."*
| Option | Tag | fx | Hint | Result |
|---|---|---|---|---|
| "I hate it. I'm good enough at it to know." | Pay | `wes.want` +1, flag `half:'paid'` | — | "Three for three." She does not gloat; she looks, briefly, like someone who was hoping to be wrong for his sake. "What are you going to do about it?" "I haven't decided." Her own phrase. Her cheek goes in to stop the smile. |
| "I got an eighty-one in a language nobody speaks at my house. That isn't hate." | Hold | `wes.want` −1, flag `half:'owed'` | — | "Then I'll collect in November. There's interest." "What's the rate?" "Usurious." She means it kindly and it lands as a verdict anyway. |
| "It's fine. It's a language. I can learn a language." | The Carmel answer | `caroline.trust` −1, `wes.want` −1, flag `half:'lied'` | "Caroline heard that." | The line he gives his mother. She has never heard it and knows it at once for something recited. "That was for someone else. I'll wait for mine." She leaves the debt open and the temperature drops two degrees. |
| *(cond `seminar`)* "I hate it less than I like the other thing. There's a history seminar. Since September. Carmel doesn't know." | On the record | `wes.want` +1, `caroline.bond` +1, flag `half:'paid'`, flag `seminarOnRecord` | "That is on the record." | A beat. "You've just told a reporter something your parents don't have. In a hallway. At four-nineteen." "I know what time it is." "…Then I'll take very good care of it." (If E2 already put the seminar in her hearing, she says instead: "I wondered when you'd say it where it counted.") **She now holds an on-the-record fact about him that his family does not.** Pays E10 (Jim; "I don't want to be in Kelley"). |
`log`: "October first. A debt from August, in a hallway."

**Phone.** 4:31 PM, CORRECTIONS DESK (variant by `half`): paid: *"Receipt: Rec'd of W. Kincaid, one half (1/2), in full, 4:17 p.m. The desk's forecast of Aug. 26 stands. We regret nothing."* / owed: *"Notice: Balance outstanding, one half. Terms: November. The desk is patient. It is not that patient."* / lied: no text until 11:58.
**Needle-drops.** None; a floor polisher somewhere.
**Audit hooks.** No touch. One laugh minimum (the sports section; "regrettably"). No Dani. Whitney: four sentences, nothing flirtatious, nothing filed aloud.

#### `porch_ask` — "You Got a Car"
**Location:** the Lambda Nu porch · **Time:** Thu Oct 1 · 6:40 PM · **POV:** wes · **Target:** 850
**Purpose.** The last supper of rush. Tack asks for something, which the player has never seen him do. Lincoln's and Teo's problems are put on the table before Sunday.
**Beats.**
1. Chili night, the last rush dinner. Colin's benediction ("The chair thanks the gentlemen from Briscoe for three weeks of eating our food and improving our average"). Bids are "Monday, by hand; we are not a house that owns stationery." The vote is Sunday night and rushees are not welcome on the property during it, "a rule the chair has just invented."
2. **Lincoln** has been to every event and has taken notes at all of them. Rhett adores him; Brick, low, to Drew, not low enough: "He's a bit. You don't pledge a bit." Lincoln hears. He writes something down. Wes sees what he wrote: *NO LAUGH.*
3. **Teo** has Drew's payment sheet, still folded in four, and has not unfolded it in front of anyone. "What's it cost if you count everything?" Drew, honest: six-fifty, a hundred-ten pledge fee, a pin. "Two hundred down by Monday holds a place." Teo: "Okay." It is not Wes's okay. It is the one that means a number has been looked at.
4. **Tack**, on the folding chair, a full bowl in his hands that he is actually eating (fork-aware: on `tack:'food'` he eats it without comment and Sully, counting, says nothing and looks at Wes exactly once; on `money`, he eats at the rail with his back to Wes; on `wait`, the bowl is the first one). Then, to the street: **"You got a car, Catcher."** "I've got an Accord." "That's a car. Ranger's got no transmission." A pause the length of a man deciding. "VA's handing out checks in Indianapolis tomorrow. Emergency. You stand in a line. I'd need to be in it by seven." "I'll be out front at six." "I'll put gas in it." "Okay." "I mean it about the gas." (On `money`: the ask comes harder and has an apology buried in it he does not dig up: "You offered once. This ain't that. This is a ride.")
5. He does not say what the check is for. A photograph that was face-down in September is not mentioned. Brick's whistle, once, at Sully, for standing wrong.

**Needle-drops.** "Guitars, Cadillacs" from the bunker window.
**Audit hooks.** Kaylee is not named. The Easy Mac name stays unsaid. Tack's ask is the scene; nobody remarks on it.

#### `lot_clip` — "Page Five" · **TIER-1**
**Location:** the Briscoe lot, at the Accord · **Time:** Thu Oct 1 · 10:50 PM · **POV:** wes · **Target:** 1,100
**Purpose.** The lot from night two, with nothing to argue about, which is new. She brings him a thing she made. She uses the gap in rule four before either of them knows it is there. She books Saturday. The first goodnight.
**Beats.**
1. He is clearing the passenger seat for a man who folds his shirts into squares: Dani's hair ties, Teddy's clipped box scores, a parking stub from August. The dome light. She comes across the lot from the wrong direction for Read. "Area Man Expects Company." "A brother. Six a.m. Indianapolis." She does not ask which brother or why. He notices her not asking and it costs her nothing visible.
2. **The paper.** Today's IDS, folded to page five, no byline: a brief on when the Health Center expects the new vaccine (generic: "the university expects its first doses of the H1N1 vaccine this month"; no date, no number). "I had a spare." She has never once had a spare. "There's no semicolon." "She took it out again. I've decided to keep respecting her." She does not watch him read it. She reads the parking stub instead, with great attention (his move, in the Pyle lobby; let the player catch it). **Choice `e4m2_clip`.**
3. `!numbersSwapped` only, one paragraph: *She had never been given this number. She had taken it off a floor roster taped beside a vending machine on the ninth of September, and called that reporting, and he had never been able to work out a way to object that didn't begin with thanking her.*
4. "It's night." "I'm aware." "You owe me one." "I owe you one, and I have one, and it wants a porch and more than ten minutes. Saturday." "There's a game Saturday." "I know. I'll be between two parents and a Halloran until the half. I'll find a door." (She has just volunteered home and Reid. He did not ask. Neither of them remarks on it. **This is the gap; Sunday he names it.**)
5. The car. She looks at the cleared seat. "You've made it very neat for him." "He'd notice." "You'd notice him noticing." Beat. "That isn't a criticism. I'm told I do it."
6. No game. She goes the way she came. Three steps: "Kincaid." Two taps on the Accord's roof (where, on another road, a bill once sat). "Whitlock."
7. **11:58 PM, the first goodnight:** *"Correction: A brief in today's paper ran on page five. This desk had said three. The desk regrets its vanity and is closed until morning."* He reads it on the top bunk and understands that "is closed" is a word she has not used before and intends to use again.

**Choice `e4m2_clip` (minor).**
| Option | Tag | fx | Result |
|---|---|---|---|
| Read it, twice, under the dome light, and say one true thing. "I know when to show up now." | Read | `caroline.bond` +1 | "That's what it's for." It was her line on the porch; hearing it back, she touches the pearls once and takes her hand away. |
| Fold it in four and put it in his wallet, behind the other one. | Keep | `caroline.tension` (cap), flag `clipKept` | (cond `wesCorrection`) "Is that where you keep things?" "It's where I keep things you signed." "I didn't sign that." "No." A long moment in a parking lot. "…Obviously," she says, about nothing. |
| "Who's the source?" | Shop talk | `caroline.trust` +1 (cap 10) | "A nurse practitioner who would like her name spelled correctly more than she would like it printed." She is delighted to be asked a professional question and hides it badly. |

**Audit hooks.** No touch (she taps the car, not him). A laugh. No game played: `otr.played` stays 3. She says "Halloran," not "Reid," and he asks nothing. The black notebook does not appear.

---

### ACT TWO — COPENHAGEN (Fri Oct 2)

#### `va_line` — "Take a Number"
**Location:** SR 37 north; then the VA Regional Office, downtown Indianapolis · **Time:** Fri Oct 2 · 5:55 AM to 11:50 AM · **POV:** wes · **Target:** 1,900
**Purpose.** The bible's cold open and Act I, as one movement: a drive, a line, and a text that is not a correction.
**Beats.**
1. **SR 37.** Tack out front at 5:50 with a manila folder squared to his knee, the Kentucky cap, a thermos, a bag of ranch seeds and a paper cup to spit the shells in. Twenty dollars on the dash before the car is in gear. "Gas." Wes leaves it there; it is not a thing to argue. Dwight Yoakam is not available; the CD in the player is the one Wes bought Tuesday. **"I and Love and You."** Tack listens to one whole song the way he listens to people. "That boy's from North Carolina." "Yes." "Sounds like he's sorry about it." It stays on.
2. What's in the folder, by its edges only: a DD-214, a certificate of eligibility letter, a class schedule printed at Wells, a photo ID. "They changed the bill in August. New one's better. New one's got a housing check in it. New one's got about forty thousand people in front of me." No complaint in it; a weather report.
3. **The line.** The federal building's sidewalk at 7:10 and the line is already around the corner: a couple hundred men and women with backpacks and folders, a few in pieces of uniform, mostly looking like students, which they are. (First or second day of the emergency checks; the page says "the first Friday.") Nobody is angry. Everybody has done lines. Tack: "This ain't a line. A line's got a sergeant." A woman behind them with a toddler on her hip and an anatomy textbook; a kid from IUPUI in a Colts hoodie who was a medic and tells Tack where, and Tack tells him where, and that is the entire conversation and both of them stand differently after it. Wes hears "Tikrit" and does not ask.
4. Inside by 9:30: a waiting room, a number, a television bolted high in a corner with the sound low. The jobs number crawls under a morning show: **9.8 percent** (September's rate, released that morning; verify). Then Copenhagen: a hall, flags, a man at a lectern. Half the room is from the Region or Chicago and watches it like a ball game. Tack doesn't. "I got number two-fourteen. That's the only vote I'm watching."
5. Four hours is long enough for Tack to say three things. (a) "You didn't ask what it's for." "No." "Most would've by Martinsville." (b) On Wes's posture in the plastic chair, back to the wall, door in view: "There you go again." (c) Nothing about his daughter. Not yet. That is the lot.
6. A little before noon (**the minute is unverified; never state it**): the man at the lectern reads a card, and the Chicago half of the room makes one sound and then none. Out in the first round. Somebody says "eighteen" like a score. A clerk calls 203.
7. Wes's phone, against his leg. **CORRECTIONS DESK: "are you watching this??"** He reads it and then reads its form: no "Correction," no desk, no period, two question marks. Thirty-one days of house style and this. *She had typed it with her thumbs like a person.* He does not know why a city losing a vote would do that to her, and he has agreed to a rule about asking. **Choice `e4c2_line`.**
8. 214. Tack at the window with the folder open and every paper already turned to face the clerk.

**Choice `e4c2_line` (major, hidden ◆).** Prompt: *She has never texted him a question before. Tack is eleven numbers from the window.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Put the phone back in his pocket. Stay in the chair. | Stay | `tack.bond` +1, flag `line:'stayed'` | He is there when 214 is called and walks up with him as far as the tape on the floor. Tack does not look back to see if he's there, which is how Wes knows he knew. She gets no answer. (In `cut_night`: she checks once.) |
| Answer from the chair. One line. "In a federal building. The TV's on. I saw." | Answer | `caroline.bond` +1, flag `line:'answered'`, flag `wesTexted` | **The first text he has ever sent her.** It takes him four minutes and Tack watches him write it and says nothing and spits a shell. Her reply, forty seconds: "Correction: Mr. Kincaid does not text this desk. Noted. Thank you." Then: "The TV in mine is on mute. Nobody here has said a word in six minutes." He doesn't know where "mine" is. He is still in the chair at 214. |
| Walk out to the Accord for the radio, and write back properly. | Go | `caroline.bond` +1, `caroline.ledger` +1, `tack.bond` −1, flags `line:'left'`, `wesTexted` | Twenty minutes in a parking garage with WIBC and his thumbs. Three texts from her that are not corrections; the last: "I shouldn't be asking you. I'm asking you." He comes back in at 11:52. Tack is at the window alone, every paper already turned around. He sees Wes come in and goes back to the clerk. **Tack will not mention it. Sunday night, she will ask where he was standing when he answered, and he will tell her, and she will not like it** (`caroline.trust` −1 there: "You left a man in a line for a radio. For me. Don't do that. I'd have to start counting."). |
`log`: "A waiting room in Indianapolis. Number 214."

**Needle-drops.** "A Thousand Miles from Nowhere" (Yoakam, 1993) for ten seconds from Tack's own humming; **"I and Love and You"** (Avett Brothers; album released Tue Sep 29, 2009).
**Real world.** VA emergency advances up to $3,000 at regional offices, authorized late Sep 2009, available from Oct 1 or Oct 2 (sources differ; "the first Friday" is safe); photo ID and class schedule. The September jobs report (Oct 2). The IOC session. No VA employee is characterized beyond "a clerk." Jacques Rogge is a man at a lectern on a television, unnamed in Wes's POV.
**Audit hooks.** Wes asks Tack nothing about the money. Rule four: he does not ask her why. If `wesTexted`, log it: every later scene must know whether the channel is still one-way.

#### `cut_copenhagen` — "Eighteen Votes" (cutaway) · **TIER-1**
**Location:** the Zeta Chi TV room / a fenced parcel on Chicago's South Side / Delta Eta Xi, East Third · **Time:** Fri Oct 2 · 11:20 AM to 1:05 PM (Eastern) · **POV:** ensemble (panel one through Juice) · **Target:** 1,100
**Purpose.** The bible's triptych. The camera on Reid's face. A man who says nothing into a telephone. A house with a trading floor. The player must come out of this liking Reid and worried for him.
**Beats.**
1. **Panel one, the TV room (Juice).** Reid has made it a party: a sheet cake with five rings in frosting, somebody's laptop playing "Sweet Home Chicago," the Winnetka and Hinsdale kids in the good seats, rushees along the wall (Juice, Tanner, Cole Mahler with a pitcher he is not drinking from, Dez Fuller on the arm of a couch, a freckled Briscoe kid Juice knows from the third-floor laundry line). Juice is doing the math out loud about first-round eliminations and is told, kindly, by Reid, to stop: "Juice. Buddy. We've got the President." Strickland stands at the back not watching the screen.
2. The card. "The city of Chicago, having obtained the least number of votes, will not participate in the next round." (Quote exactly this and nothing more.) The room groans the way it groans at a third-down sack. Somebody throws a napkin. Somebody shuts the laptop mid-chorus. **Tanner**, who had a line ready about the President flying to Denmark on the taxpayer's dime, has half of it out of his mouth when he sees Reid, and swallows the rest, and that is the first thing Tanner Hollis learns in college.
3. **Reid's face**, through Juice, who reads faces like lab results: the smile does not go. That is the thing. It stays exactly where it was, and everything behind it leaves, "like a house with the lights on and the family moved out." Then Reid laughs, claps a pledge on the neck, says "Well, boys, Rio's got better beaches," and cuts the cake. Juice counts it: four seconds. Strickland counted it too. Cole Mahler is looking at the door.
4. **Panel two, the South Side.** A chain-link parcel, a trailer, a sign with a rendering on it of something with flags. A big man in a camel coat with a Nextel in one hand and a BlackBerry in the other, and a radio on in a pickup. He listens to the card being read. He looks at the parcel for as long as it takes to price it again. He thumbs a number.
5. **Panel one again.** Reid's phone: DAD. He takes it into the trophy hall with the smile on. "Hey. Yeah, I saw, I—" Nothing. Breathing, a truck radio, a long way off. Eleven seconds. The line goes dead. Reid says "Okay" to the phone, in a voice nobody in that house has heard, and puts it in his pocket, and stands in front of a case of his brother's trophies.
6. **Strickland**, at his elbow, advice-shaped: "Your dad all right?" "He's great. He's always great." "Good. Then you're great." A hand on the shoulder that is also a measurement.
7. **Panel three, the Dex.** East Third, brick and glass, the "trading floor": six flat screens, CNBC on four of them, Rio on one. "Run This Town" from somewhere. **Trip Vandermeer**, soft-spoken, two phones face-down on a glass table, a Ron Paul sticker on a laptop. He is courteous. He asks after Reid's father by name. Reid makes a joke about buying the dip. Trip: "I don't sell anything. I provide liquidity." He does not show the player a product. He slides a hotel-size envelope across glass, and the scene cuts on Reid's hand already on it, and the smile, arriving half a second before he does.

**Needle-drops.** "Sweet Home Chicago" (shut off mid-chorus); "Run This Town" (Jay-Z, 2009).
**Real world.** The vote: Chicago out in round one with 18 (Madrid 28, Rio 26, Tokyo 22); Rio wins. The announcement is quoted in the one sentence above. No other real person speaks. **Halloran Development, the parcel and the rendering are fictional;** no real Chicago site is named.
**Audit hooks.** No drug is named or shown used on the page; the envelope is the scene. Big Tom does not speak. Nothing explains what the family had riding on it beyond a sign and a face. The freckled kid is not named here. Caroline is not in this scene.

#### `va_lot` — "Kaylee"
**Location:** a parking garage off Pennsylvania Street; then SR 37 south · **Time:** Fri Oct 2 · 12:25 PM · **POV:** wes · **Target:** 1,000
**Purpose.** The check, and what it is for. Tack learns that Wes talks about his sister the way soldiers talk about home.
**Beats.**
1. Tack comes out with a Treasury check in the folder and does not look at it again. "Three thousand. They'll take it back out of the first real one." He sits in the Accord with the door open and one boot on the concrete and does arithmetic with his lips. Then he takes a photograph out of the folder, the one that was face-down in September, and puts it on the dash where the twenty is.
2. **Kaylee.** Four. A gap in the front teeth, a Kentucky cheerleader outfit two sizes up, squinting. "That's mine. That's Kaylee. She's in Clarksville with her mama. Twenty-one hundred of that is hers and it's two months late and her mama's been real decent about it, which is worse." He never married Brandi. He says so before Wes can wonder. "They're coming up tomorrow. For the game. I got Brandi two tickets off a boy in my lab." A breath. "I ain't told the house. I'm telling you 'cause you put soup on a shelf and didn't sign it." (`tack:'money'`: "…'cause you're the only one who's already seen me broke." `wait`: "…'cause you drove.")
3. `line:'left'` only: he says all of that looking at the photograph and not at Wes, and adds, level: "You had somewhere to be this morning. Around two-fourteen. That's yours. I'm just telling you I can count." Nothing more, ever.
4. He looks at Wes's face looking at the picture. "You got a little one at home." It is not a guess. **Choice `e4c3_sister`.**
5. Whatever Wes says, Tack's answer is the bible's observation, in his mouth: "You say her name like it's a place. Boys over there said their towns like that." He leaves it.
6. The drive home. Rio on the radio at ten to one, a crowd on a beach. Tack turns it off and puts the Avetts back on himself. Martinsville. He eats a gas-station sandwich in the car, in front of a person, all of it.
7. **Phone,** stopped for gas: Hannah, 1:15 PM: "juice says you drove a soldier to indy. say thank you from me. you eating?" He answers "yes. a bad sandwich." "that counts." (No choice.)

**Choice `e4c3_sister` (major).** Prompt: *"You got a little one at home."*
| Option | Tag | fx | Result |
|---|---|---|---|
| "I have a sister. Nora. She's sixteen. She set my ringtone so I'd have to think about her in public." | Truth | `tack.bond` +1, flag `tackNora` | He tells him about the ringtone and the darkroom and nothing else, and it takes four minutes, and he hears himself. Tack: "Mm." Then the line in beat 5. |
| Hand the photograph back carefully, by the edges. "She looks like she gives orders." | Deflect | — | "She does." Tack takes the picture and waits a three-count for the rest and it doesn't come. "That's all right. You drove." |
| "A sister. My family had a thing. With her. I was part of how it got handled." | The edge of it | `tack.bond` +3, `wes.exposure` +1, flag `tackKnowsThing` | More than he has said to a man in Bloomington. Tack does not ask what thing. "Handled." He turns the word over like a rock he might know the name of. "I wrote a letter once, to a boy's mama. Everybody said I handled it real well." A long quiet. "You don't owe me the rest. I'll know it when it walks in." (Pays E8: the barn gate; and Tack is the one man in the house who is not surprised by "watch check.") |
`log`: "A photograph on a dashboard."

**Needle-drops.** "I and Love and You" again, by Tack's hand.
**Audit hooks.** Kaylee is four and is a photograph. Bobby Ratliff is "a boy" and is not named. Wes does not say what the thing was on any option; the hand is not discussed.

#### `floor_friday` — "Rule One"
**Location:** College Mall cinema lobby; the walk; the Briscoe 4 hall · **Time:** Fri Oct 2 · 9:10 PM to 12:20 AM · **POV:** wes · **Target:** 950
**Purpose.** The floor's last Friday as one platoon. Juice's waitlist. Teo's arithmetic. A phone choice at the top.
**Beats.**
1. **6:40 PM, phone (before the card):** Juice, back from Zeta, in the doorway doing the play-by-play of a face: "Four seconds, Wes. I timed it. Then cake." Facebook is a wall of Chicago kids' statuses ("Rio??? RIO???"; "well. there goes my dad's weekend"). **Choice `e4m3_chicago`.**
2. *Zombieland*, opening night, eight of them in a row (Dani between Wes and Teo, a large Coke that is ninety percent ice). The lobby before: **Juice** selling out of a zippered pencil case (Davis Engel's own model) to two guys from Briscoe 3 and one from his lab, in a multiplex, with his glasses on. "It's not dealing. It's a pharmacy with a waitlist." His BlackBerry buzzes with D's and R's. Dani, at volume, when he offers: "Jason. I am *on scholarship.* I will take that case and I will put it in the *Icee machine.*" He likes her enormously for it and sells one to the usher.
3. The movie is a list of rules. By the walk home the floor is speaking in them. Sully: "Rule one: cardio." (He is half a step slow on the curb and makes the joke about himself before anyone can not make it.) Lincoln, notebook: "Rule thirty-two. Enjoy the little things. This is not a joke. Why did they laugh?" Naveen: "Because it's true." "STRONG AUDIENCE." Isaiah left at 8:40 for the nine o'clock and isn't here; Tanner is quiet about noon and says only, to Wes, "I almost said a thing today. In a room. I'm glad I'm slow."
4. **Teo**, dropping back beside Wes on Tenth Street, the folded sheet in his fist. "Two hundred by Monday. I got sixty-one." (The exact number Wes had in his own wallet on Sep 21; he hears it.) "I'm not asking you. I'm saying it out loud to see what it sounds like." "What's it sound like?" "Like a door, Kincaid. I just don't know which side I'm on." Dani, ahead, without turning: "I can hear you two. Region ears." Teo: "Then hear this: mind your own." "Never."
5. Briscoe, 12:20. Dani at the stairwell door: "Saturday. You're mine at eight. Wear the gray one." "There's a kid coming." "What kid?" "A brother's. She's four." "…A four-year-old. On *four.* With Sullivan." A beat of pure joy. "I'm signing her in *myself.*"

**Choice `e4m3_chicago` (minor, phone).**
| Option | Tag | fx | Result |
|---|---|---|---|
| To CORRECTIONS DESK: "Sorry about Chicago." | Her | `caroline.bond` +1 (cap), flag `wesTexted`, flag `chicago:'her'` | Nine minutes. "Correction: Chicago is fine. Chicago has been losing since 1871 and has had practice." Then, a second bubble, and it is not house style: "Thank you." |
| "Juice. If you see Reid, tell him I said sorry about Chicago." | Him | `reid.radar` −1 (floor 0), flag `chicago:'reid'` | Juice writes it on his hand. Saturday, Reid collects: "Kincaid! My man sent condolences. Who died? It's a *track meet.*" He is touched, and it shows, and he would like it not to. |
| Nothing. It isn't his city. | — | flag `chicago:'none'` | He closes the laptop on forty statuses. |

**Needle-drops.** "For Whom the Bell Tolls" (the film's opening, from the lobby doors); "Whatcha Say" from a car on Tenth.
**Real world.** *Zombieland* opened Oct 2, 2009. The theater is "the mall." Statuses are invented students.
**Audit hooks.** Juice's selling is shown as commerce, not use. Dani refuses on scholarship grounds (cast canon). Sully's step: still unexplained.

#### `cut_night` — "Rio" (cutaway) · **TIER-1** (Caroline POV; sealed-aware)
**Location:** Zeta Chi, a first-floor guest room off the trophy hall† · **Time:** Fri Oct 2 · 11:40 PM · **POV:** caroline · **Heat:** 4 · **Target:** 1,200
**Purpose (§4.1: his need total, his attention absent).** The steering arm becomes a hand at the back of her head. Nothing happens against her will, and none of it is for her. Reid is high in front of her for the first time and she knows what it is. One thing the player wishes they could tell Wes; one thing they are glad he cannot see.
**Register.** Literary-raw, plain words. **The camera is on what she is doing with her face and her mind.** Not titillating; frank. She chooses every act and could stop any of them, and knows it, and the prose knows it. He is not rough. He is elsewhere.
**Beats.**
1. She has been in Read all afternoon with a muted television and a draft. (`line:'answered'`/`'left'`: his texts are in the BlackBerry under *Kincaid — Acctg. study grp.*, and she has read them more than once. `'stayed'`: at 3:10 she looked to see whether the question had been answered. It had not. She found she respected that and resented the respecting.) The draft was for the Fifth Paper: *A City Regrets.* She deleted it a letter at a time at four o'clock. *She was too close to the desk.* (Do not say closer to what.)
2. Reid at the Zeta door at 11:15: brilliant. Too warm, too fast, generous with everyone in the hall, two sentences ahead of himself, a new brightness around the eyes, and a habit, three times in ten minutes, of touching his nose with the back of a knuckle. She has seen him on his prescription since Loyola. This is not that. She gives it its name in her head, once, exactly, as a noun, and files it with the time.
3. His arm, and the main stairs. "Come up. Care. Come on. I've had a day." "Down here." She says it like a preference about restaurants. Tonight he doesn't argue or even notice that he's been steered; the alumni guest room off the trophy hall has a hunter-green bedspread, a framed photo of a golf outing, and an ice machine humming through the wall.
4. He talks while he undresses her: Rio, his father ("He didn't say one word, Care. He called me to not say it"), the cake, how great he feels, "that's the insane thing." He kisses her like a man signing things. She undoes his belt because it is next.
5. **The scene's act.** He sits on the edge of the bed and his hand goes to the back of her head, not hard; it rests there and then it asks. She goes down on her knees on a hunter-green rug because she has decided to. Say it plainly: his cock in her mouth, his hand in her hair keeping a rhythm that is his, his eyes on the ceiling. He says her name, the short one, several times, to the ceiling. She is good at this the way she is good at a toast. She counts. She composes a headline and discards it. She notices that the golf photograph is from 2004 and reads the names under it, left to right, because reading is a place to stand, **and stops at the end of the first row and looks at the rug instead** (no name given; no reason given; half a line). When he comes she swallows because the alternative is a conversation, and rinses her mouth with the water glass on the nightstand, and fixes her hair in the dark window by touch.
6. He pulls her up beside him and is asleep-adjacent and awake at once, heart going like something caged. Nothing is offered to her and she would not have known what to ask for. **He apologizes beautifully, for nothing specific:** "I'm sorry, Care. I'm sorry. You're so good to me. I'm going to make it so good for you, all of it, the lake, I swear to God." "You've nothing to be sorry for." It is accurate. It is also the cheek.
7. She leaves at 12:25 by the front door. Jimmy Calloway, in the hall in a cardigan with a novel, looks at her and then toward the guest room and says, "I've got him." It is the kindest thing anyone says to her all day and she cannot afford to notice.
8. **12:41 AM, the second goodnight** (the player sees her write it, standing on Jordan under Zeta's floodlight, looking at a dark porch across the street): *"Correction: A man on network television last night read his own correction before anyone could run it. The desk notes that it can be done. The desk is closed."* (The Letterman broadcast of Thu Oct 1; **verify date and substance before drafting; if unverified, use:** *"Correction: This desk said at noon that nothing would be decided today. A great deal was. The desk is closed."*)

**Needle-drops.** None. An ice machine.
**[SEALED] Writer notes.** Plant #2 recurs (first floor; "Down here"). The golf photograph is texture; she stops reading names and the prose moves on. No Library, no upstairs described, no history for any room. Do not name what she knows about that house. Do not let her think the word "sister."
**Audit hooks.** Reid is 20, Caroline 18; one line anchors each. Consensual and joyless by design; nothing against her will; no force. The drug is not named. She does not say "sorry." She is not shown thinking about Wes during the act. The Saab is not used (E1, E5 own it).

---

### ACT THREE — SCARLET (Sat Oct 3)

#### `exec_numbers` — "A Lifeboat"
**Location:** the Lambda Nu basement chapter room · **Time:** Sat Oct 3 · 10:30 AM · **POV:** wes · **Target:** 900
**Purpose.** Drew's numbers. Colin's deadline. Wes hears it because he is the only one who read a clipboard.
**Beats.**
1. Five officers (Colin, Drew, Rhett in sunglasses, Brick, and Tack as house manager†, in the stairwell again) and one rushee, summoned by Drew by text at nine: "need you to say what the clipboard said. in front of people." Colin: "The chair notes the presence of a guest. The chair notes that the guest is our only primary source."
2. Wes says it: Dale and Monroe; client, ZX Housing Corp. of Indiana. Drew puts a printout on the table. His father, Zeta '79, is still on the alumni housing board's email list and has never taken his son off the family forward. **Friday, 4:02 p.m.:** the board chair to the board, re: "the Jordan Ave assemblage," asking to "expedite in light of today's news," noting that "our development partner needs a closing he can show by year-end," and quoting **Lambda Nu's house-corporation arrears, to the dollar, as of August 31.**
3. Drew: "I know exactly what Zeta owes its own bank. I'm saying it out loud for the first time right now." (He does; a number; it is large.) "They're under water and their partner's under water and yesterday somebody pulled the plug on his bathtub. That's not a land deal. **That's a lifeboat with our porch on it.**"
4. Brick: "So they want the lot. They've wanted the lot since my dad was here." Drew: "They've never had a date before." Rhett, taking the sunglasses off for the first time: "Who's the partner?" Drew looks at the table. "Halloran Development." Rhett looks across the street through a basement wall. Wes says nothing and feels a rule he agreed to in a parking lot close over a second subject.
5. Tack, from the stair: "What do *we* owe, Colin. Not them. Us." **Colin, cornered, puts the mallet down** (digest: he brought it down early on Sep 21). The national sent a letter in July. The house corporation cures the note by January or the national "reviews the charter." He has had it in a drawer for ten weeks. "I thought I could fix it before anyone had to carry it." Tack: "That's what officers always think." It is not unkind. It is not kind.
6. Nobody says the other thing on the page (that a number from August had to come from this room). Drew is looking at it. He folds the printout in four. Colin, to Wes, at the foot of the stairs: "You understand you were not here." "I understand I was a primary source." "God help us. He's learned to footnote."

**Audit hooks.** JRD Holdings does not exist yet. Big Tom is "the partner"/"Halloran Development." No one says "mole." Brick is unremarkable in this scene: loyal, loud, wrong about nothing. Wes takes no paper out of the room.

#### `brandi_curb` — "Tennessee Plates"
**Location:** the curb in front of Lambda Nu · **Time:** Sat Oct 3 · 1:10 PM · **POV:** wes · **Target:** 800
**Purpose.** Hart of Dixie on North Jordan. Brandi and Kaylee arrive; a house finds out one of its seniors is a father; nobody makes it a thing, which is how the house loves people.
**Beats.**
1. A white Cavalier† with Montgomery County, Tennessee plates and a booster seat. **Brandi**†: twenty-four, tired in the specific way of a five-hour drive with a four-year-old, a Kroger bakery fleece† over her arm, not dressed for anyone. She and Tack do not touch. "Lyle." "Brandi." He hands her an envelope before she is all the way out of the car; she puts it in her purse without opening it and says, to the porch at large, since it is staring: "He ain't a deadbeat. He's a man with a pride problem and a mailbox problem. I'm just saying it before one of y'all thinks it."
2. **Kaylee** out of the back like a cork. She looks at Tack for a full second the way a child looks at someone she knows mostly by telephone, and then hits him at the knees. His cap comes off. It is the first time the house has seen the top of his head. Rhett, on the steps, puts down the champagne.
3. Introductions on her terms: she wants the names of all the dogs (one) and all the boys (many). Herman B submits. **Sully**, crouching with a knee that argues: "Four sisters. I can braid. Don't make it weird." She inspects his eyebrow scar. "Did it hurt?" "Not as much as the Applebee's." He is on the porch steps doing a French braid inside ninety seconds and she holds still for it like a queen. "Rule one, kid: never trust a guy in a Cubs hat." "What's rule two?" "Double tap." "Sullivan." "…Wash your hands."
4. To Wes she says: "Daddy says you're the catcher." "Yes, ma'am." "Do you got a mask?" "At home." "Why's it at home?" He has no answer a four-year-old would accept, and she waits for one, and Brandi, watching him not lie to a child, revises something.
5. The plan: Tack and Brandi have the two tickets and four hours of things to say. The rushees have the kid. Brandi hands Wes a backpack shaped like a ladybug and a typed half-page (bedtime 8:30 "which is a lie, 9"; no red dye; she will ask for "the lightning bug song"; she will fall asleep on whoever is warmest). "You're the one drove him yesterday." "Yes, ma'am." "Then you're the one I'm handing her to." Tack, low: "Wesley." The serious name, the first time. That's all of it.

**Needle-drops.** "Hang On Sloopy" from a scarlet tailgate down the block; Kaylee knows "Party in the U.S.A." entire.
**Audit hooks.** Kaylee is four; nothing but warmth near her, ever. Brandi is nobody's villain. No brother asks a question. † = new invention, logged in §10.C.

#### `jordan_sidewalk` — "Four Papers" · **TIER-1**
**Location:** North Jordan Avenue, between the two houses · **Time:** Sat Oct 3 · 4:40 PM · **POV:** wes · **Target:** 1,000
**Purpose.** The first rung of the temper ladder: **a job holds him.** Then her parents. Rule four with its subjects standing on a sidewalk.
**Beats.**
1. Scarlet everywhere: Ohio plates, O-H / I-O across four lanes, the smell of somebody else's charcoal. The walk to Briscoe: Sully with Kaylee on his shoulders (she has a braid and a foam finger for the wrong team), Wes with the ladybug, Tack and Brandi a few steps back, not together, not apart.
2. **The trigger.** A big man in a scarlet pullover, forty, six beers in, walking backward to shout at friends, puts his whole back into Sully. The knee goes sideways; Kaylee lurches and gets two fists of red hair. The man laughs. "Watch it, Red." And shoves him, flat-handed, for being there. (`wes.temper` +2, scripted.)
3. **Tells, in order.** Wes stops moving: the bag strap stops swinging against his leg. His voice, lower, and the contractions are gone: "Sir. There is a little girl up there." His hands are at his sides and he has not noticed they came out of his pockets. (Tell 1, tell 2. **No further.** No ears, no left hand, no smile. The watch is on his wrist.)
4. **The job.** Tack is suddenly there without having hurried. He lifts his daughter off Sully's shoulders and puts her against Wes's chest, and Wes's arms close because they are arms. "Catcher. Hold my daughter." Kaylee, to Wes's collarbone, conversationally: "That man is loud." "Yes, ma'am, he is." (`wes.temper` −2.) Tack turns around and looks at the man in the scarlet pullover with nothing on his face at all, for about two seconds, and the man discovers he is late for something. Tack, to nobody: "I got a geology midterm." Sully, testing the knee: "I had him." "You had a child on your head, Brendan."
5. A voice with a refill in it: "Well. That's the politest riot I've ever seen. Caroline, do you know these gentlemen?" **Graham Whitlock**, tweed, a Tribune folded lengthwise under his arm like a swagger stick; **Meredith**, camel, still, three paces off the curb as though the curb had asked permission; Caroline between them in the Barbour and the pearls, more perfect than he has ever seen her. She saw all of it. Her face says she saw a man get handed a child and that it is the least surprising thing that has happened to her this week.
6. "Kincaid. He's in my accounting lecture." "An accountant! God help you, son." A real handshake, warm; he gives Kaylee a folded dollar "for the tooth fairy's legal fees" and asks Tack, having read the cap and the haircut in one pass, where he served, and listens to the answer. He is delightful. It takes Wes most of a minute to notice that nothing he has said has had any weight in it.
7. Meredith looks at the right hand. Then the watch. Then the child, and how he is holding her. "Kincaid. That's a Carmel family?" "Yes, ma'am." Verdict as question: "How fortunate for Caroline, to have someone to study with." Caroline: "He got an eighty-one, Mother. I'm the fortunate one for *him.*" The laugh is Graham's. Meredith's eyes do not move off Wes. **Choice `e4m4_graham`** (Graham: "And what does your father do, when he isn't raising accountants?").
8. Across the street on Zeta's portico: Reid in a white oxford, sunny, a hand up ("Honest man!"; variant by `chicago`), and beside him a big man in a camel coat who does not wave and is not looking at Wes. He is looking at Lambda Nu's side yard the way Jim Kincaid looks at an X-ray.
9. Caroline, last, formally, with her mother's hand already at her elbow: "Mr. Tackett. Mr. Sullivan." And, to the person on Wes's chest: "And you are?" "Kaylee Marie." "Caroline Eleanor. That's a very good braid." She does not say goodbye to Wes. She says it to the child. He can't ask her one thing about any of them; that is the rule, and for the first time he feels its exact dimensions.

**Choice `e4m4_graham` (minor, hidden ◆).**
| Option | Tag | fx | Result |
|---|---|---|---|
| "He's an orthopedic surgeon, sir. In Indianapolis." | Plain | flag `grahamKnowsJim` | "A surgeon! Meredith, a surgeon." Something behind Graham's eyes does a small sum. "You tell him Graham Whitlock says a man who fixes knees should be thinking about his own retirement." It is a joke. (E6: it was not a joke. He arrives at Homecoming already knowing the name of the practice.) |
| "He puts bones back, sir." | Understate | — | "A carpenter! Excellent. Honest work." Caroline, to the pavement: "He's a surgeon, Daddy." She knows; Wes never told her what kind. (E6: Graham has to work for it, and does.) |
| "Mostly he asks about my grip." | Joke | `caroline.bond` +1 (cap) | Graham laughs. Meredith looks at the hand again, longer. Caroline bites her cheek at the wrong moment and her mother sees the cheek. |

**Needle-drops.** "Hang On Sloopy," distant and relentless.
**Audit hooks.** Tells 1-2 only; no violence; no one is touched in anger by Wes. No touch between Wes and Caroline. He asks nothing about her parents or the man on the portico. Meredith does not touch her ring here (that is Sunday). Big Tom is not named in Wes's POV. A laugh: "legal fees"; "for *him.*"

#### `lounge_kaylee` — "Guest of W. Kincaid" · **TIER-1** (the doorway)
**Location:** the Briscoe Center Desk; then the Briscoe 4 lounge · **Time:** Sat Oct 3 · 7:05 PM to 11:15 PM · **POV:** wes · **Target:** 1,900
**Purpose.** The set piece's warm half: a four-year-old in a boys' dorm. Every member of the floor gets one beat with her. Then 9:41.
**Beats.**
1. **The desk.** Dani, last hour of a four-to-eight, the binder open. She makes a four-year-old sign in. "Name." "Kaylee Marie Tackett." "Host." Kaylee points. Dani prints it: *K. TACKETT (age 4) / host W. KINCAID, 4N / in 7:06.* "You gotta sign too, Carmel. Three times. For security." A peppermint for the guest. "Every single person who comes in this building after seven goes in this book. I don't care if it's the Pope. Monday I count 'em." (The audit, as a bit. Say it lightly.)
2. **The lounge.** Ohio State on the caged TV, sound low, and nobody caring by the second quarter (33-14 final; scarlet in the stands; no plays, no players). Kaylee on the people's couch like a visiting head of state.
   - **Lincoln** does his set for her. She laughs at the first line, the second, the pause. He has never been laughed at on a pause. He writes nothing down for a whole minute. Then: **STRONG AUDIENCE.** Underlined twice. "She is four." "She is *correct.*"
   - **Naveen** plays "Fireflies" off the MacBook: the lightning bug song. Six times. On the seventh the floor knows the words. Kaylee conducts.
   - **Teo** gets down on the carpet and lets her win at something with cards that is not euchre, straight-faced, the way a man does who has done it before for somebody. "You're a shark." "I'm four."
   - **Isaiah**, before the nine o'clock, teaches her to say something before a free throw, into a trash can with a Nerf ball. "What do I say?" "Whatever you'd want somebody to hear." She whispers it. She makes it. He looks at the ball in the can a second longer than the shot deserves, and goes to shoot his own.
   - **Tanner** reads her the preamble out of the pocket Constitution because it is the only book on the floor, and does the voices. **Juice** is at Zeta "for study table," and texts a juice-box emoji that is just the words "juice box."
   - **Sully**, braiding again because she took it out to see if he could do it twice. His laugh comes half a beat late at Lincoln's joke; Kaylee, four, looks at him. "You laughed after." "I was saving it." She accepts this.
3. **Dani** at 8:04, off shift, in the gray track shirt, the lanyard. She gets down to Kaylee's height in one move. "I'm Dani. I run this building." "Daddy says a sergeant runs things." "Your daddy's right. I'm the sergeant." They are allies in under a minute. She takes the end of the people's couch, feet under her, shoulder against Wes.
4. **Naveen**, not looking up: "What'd the tripod guy want? In the Lambda Nu yard. Sully says you got his card." **Choice `e4m5_survey`.**
5. 8:50. The backpack's instructions prove out: Kaylee climbs the warmest person in the room, which is Wes, puts her ear on his sternum, says "you're loud in there," and is asleep by 9:05 with a fist in his collar. **Choice `e4c4_kaylee`.**
6. **9:41. The doorway.** (Write this on both `e4c4` roads; what she sees differs by a degree, and the two minutes do not.) The elevator. Lincoln, coming back from the desk, delighted: "Brother. I have signed in the Ambassador." And beside him in the lounge doorway, **Caroline Whitlock**: the Barbour, the pearls, cold coming off her, a ticket stub still in her hand. She had a sentence ready. He can see that she had one, the way you can see a person holding a full glass.
   She sees: the caged television; the people's couch; a child asleep on his chest (`stayed`) / asleep across Sully's lap with her feet on Wes's knee (`handed`); and Dani, eyes shut, cheek on his shoulder, her hand flat on his ribs just under the child's shoe, breathing like somebody who lives there.
   **Caroline does not say the sentence.** Her face does not do anything large. It does one small thing: it stops, entirely, the way a face stops in a photograph. Her eyes come up from Dani's hand to his. **He sees it. She sees him see it.** One second; perhaps a second and a half. Then she looks, with real attention, at the vending machine, as if it had been the purpose of the trip, and turns, and is gone, wax jacket, hallway, the elevator's one tired bell.
   **Nobody has ever seen her leave a room without a line.** Lincoln, at the door, troubled: "She said to me at the elevator, 'I've made an error in the hour.' Is this an idiom?" "No." "I thought no." He goes down to sign her out, because a host signs his guest out. *In 9:41. Out 9:43.* Her handwriting, tiny and slanted, in Dani's binder.
   Dani does not open her eyes. "Who was that?" (`stayed`: he cannot shrug.) "Lincoln's guest." "Mm." The player does not know yet whether she saw a wax jacket through her lashes. Neither does Wes.
7. Wes, with a sleeping child on him and his girlfriend against him, and what he has just seen. **Interior, three sentences, no more:** he had asked her on a porch what Tuesday was, and she had told him it was Whitney Blanton, and then she had told him it was unkind. Neither of those had been this. *This did not have a sentence on it at all.* He knew that if he ever said so she would have to answer, and he found he was not willing to do that to her.
8. 11:10. Tack and Brandi in the doorway, not touching, and something between them settled or at least folded. Tack looks at his daughter (on Wes / on Sully), and at who is holding her. `stayed`: "How long she been out?" Dani, eyes still shut: "Two hours and five minutes. He hasn't moved. I been timing it." Brandi, taking her up, to Wes, very quietly: "She don't do that with just anybody. She don't do it with *him* yet." Tack hears. He nods as if it were a fair thing to have said. `handed`: Sully hands her up like a trophy he's sorry to give back; Brandi says the line to Sully, and Sully, for once, has nothing.
9. **No text arrives tonight.** (Paid in `dani_slow` and `cut_brunch`; do not mark it here.)

**Choice `e4m5_survey` (minor, hidden ◆).**
| Option | Tag | fx | Result |
|---|---|---|---|
| "A property line. Boring." | Keep | — | "Nothing on Jordan is boring. But okay." He lets it go, and notes that he was told to. |
| Tell the couch what Drew said: Zeta's board, the lot, a partner in Chicago. | The floor | `lot.odds` −1, flag `floorKnowsLot` | Tanner goes very still. Teo: "They'd take a *house?*" Naveen types nothing and remembers everything. **By Tuesday, Jordan Ave Confidential has an item with no names in it and Zeta knows Lambda Nu knows.** (E6: she reads it there. `caroline.trust` −1: "You gave it to a rumor page. You know where I work.") (E7: when Drew is accused, somebody remembers who told the floor.) |

**Choice `e4c4_kaylee` (major).** Prompt: *She is asleep on him. His arm is already going.*
| Option | Tag | fx | Hint | Result |
|---|---|---|---|---|
| Stay exactly where he is. | Still | `dani.bond` +2 (cap 10), flag `kaylee:'stayed'`, `brandi.read` +2 | "Dani is watching." | Two hours and five minutes. His left arm dies at the second quarter and he lets it. He breathes on her count. It is what he does: he was a catcher; you hold the position. Dani, against him, goes quiet in a way that is not sleep. **This is what scares her.** |
| Ease her over to Sully, who has four sisters and the knee up on the table. | Hand off | `sully.bond` +2, flag `kaylee:'handed'` | — | Sully receives her like something from a museum. "I got her. I *got* her, Carmel, go be a boyfriend." Wes gets his arm back and Dani gets his arm. She says, "You're allowed to hold a kid, you know," and he says, "He's better at it," and she looks at him a beat too long. |
`log`: "Saturday night, the fourth floor. A guest, age four."

**Needle-drops.** "Fireflies" (Owl City), seven times; the Marching Hundred through the window from the stadium next door.
**Phone/social.** Brandi's photo, uploaded Sunday: Kaylee on Sully's shoulders on Jordan (taken before the shove), Wes tagged at the edge with a ladybug backpack.
**Audit hooks.** **The leak is one, wordless, two minutes, and is not explained by anyone.** She is not unkind to Dani; she does not speak. No touch. Wes does not follow her. Kaylee's presence is warmth only. IU 14, Ohio State 33; kickoff 7 p.m.; nothing else about the game. Caroline's sign-in is as **Lincoln's** guest, never Wes's.

#### `cut_halftime` — "North" (cutaway)
**Location:** Read Center, the second-floor lounge · **Time:** Sat Oct 3 · 8:52 PM to 10:20 PM · **POV:** bernie · **Target:** 750
**Purpose.** Three of her girls in one room, each with a thing of her own. What the leak cost, seen by the one friend who keeps score. Whitney's second filing.
**Beats.**
1. Bernie, hoodie, the game on, a poli-sci reader. She declined the Whitlocks' tickets and tomorrow's brunch in one sentence on Thursday ("I have Mass. I also have a rule") and Caroline said "That's a very good rule," and Bernie has been turning that over since.
2. **Kasia**, cross-legged on the floor, thumbing a **Sidekick** that has shown the same spinning thing since yesterday. "It won't load my people. It's got my pictures on the internet somewhere and the internet's shut." She says it like weather. She wanted to play somebody the voicemail with the bottom teeth in it. "It'll come back. It's a phone." She puts it face-down on a linocut she is cutting on a cafeteria tray. (She believes it will come back. **Do not let the prose know better.**)
3. **Ruth Ann**, in terror of tomorrow: Mrs. Whitlock has invited "Caroline's roommate" to the Tudor Room. "How many forks is it?" Kasia: "It's a buffet. It's one fork and your dignity." "Is it a sin to go back twice?" "It's a sin *not* to." Bernie: "Count what she says more than once. That's the part she means." Ruth Ann writes this on her hand.
4. 9:50. **Whitney**, in from the cold in a camel coat that is not hers to be cold in, with her mother's tin. She sat four rows behind the Whitlocks. "Has anyone seen Caroline? She left at the half. I assumed she'd come here." Bernie: "She's not here." "No." Whitney takes off one glove. "She went out the north gate. I only noticed because everything she'd want is south." She offers the tin. Nobody takes a bourbon ball. She sits, for eleven minutes, the way a person sits who has nowhere better and would die before saying so, and Bernie, who has six siblings, recognizes it and passes her the Doritos. Whitney eats one, with a napkin. It is the nearest thing to a truce on the page and neither of them would call it that.
5. **10:20.** Caroline. Immaculate: the hair has been redone somewhere with a mirror; the lipstick is fresh. "I walked. It's a lovely night." "From the stadium," Bernie says. "I left at eight fifty-two and I walked." (The time, to the minute. Bernie has known her five weeks and has learned what the minute means.) Whitney, sweetly: "North?" "Around." The left cheek goes in.
6. Caroline sits down on the floor next to Kasia, which she has never done in that jacket, and picks up the dead Sidekick and looks at it. "What's wrong with it?" "It lost everybody." "Hm," says Caroline Whitlock, and holds on to it for a while.
7. Bernie, last line, interior: *She had the look of somebody who had gone to return a thing and found the store closed. Bernie did not know what the thing was. She wrote down the time anyway; she was Catholic; she kept score for later.*

**Audit hooks.** Bernie POV only; nobody says Briscoe. The Sidekick outage began Fri Oct 2 (verified); the loss is not known yet. Whitney files a direction and does nothing. One laugh (forks). She does not text Wes.

#### `dani_slow` — "No Clock" · **TIER-1** (the romance scene; heat 4)
**Location:** Dani's room, Briscoe 5 · **Time:** Sat Oct 3 · 11:40 PM to Sun 1:50 AM · **POV:** wes · **Heat:** 4 · **Writer type:** ROMANCE (literary-raw) · **Target:** 2,500
**Purpose (§4.1: "Tenderness as threat; first fear").** In E2 he was careful. In E3 she asked him not to be and he found out his body was loud and safe. Tonight she asks for the one thing she has no defense against: slow. She cannot stand it and gets it anyway, and for about four minutes in the middle of the scene Dani Castellano stops talking, which has never happened, and hears herself not talking. **Walls come down, hers first, and it scares her** (DECISIONS, post-E3). The jokes bracket the scene and return afterward as armor (DECISIONS: jokes stay). Then she goes on offense, because she has just been seen and wants company.
**Register (DECISIONS).** Plain anatomical words, no euphemism, no purple. **No verbal permission ritual;** wanting is in what they do and say. **Fully dramatized from the door to the door: no "for an hour they…"** The only compression allowed is the stairs. Both are eighteen; one line anchors it (her birthday is in March and she has "been a legal adult for seven months and a tired one for six"). **The watch stays on his wrist** (bible §10.B #29), and tonight that is a beat.
**Beats.**
1. The stairs to five. She is quiet on them. On `kaylee:'stayed'`: "Two hours. You didn't move. Your arm had to be dead." "By the second quarter." "You didn't *move.*" She says it like an accusation and does not know of what. On `'handed'`: "You handed that kid off like a casserole. So you could sit by me. I noticed. Don't think I didn't notice." Kristen's door opens two inches; "Go to bed, Kristen."
2. Her room, which the player has only ever seen in a hurry: cinderblock, the Bears fleece, mock-trial binders, a roommate's half that is made and empty (she goes home to Valparaiso every weekend†; one clause). Dani turns the Razr **face-down** on the desk. "No clock." "Isaiah—" "It's midnight, Carmel. Nobody's announcing a train."
3. **The ask.** Standing, his hands already at the hem of the track shirt. "Wait. I want—" She has never not finished a sentence. "Do it slow. All of it. I wanna see if I can stand it." "You don't do slow." "I *know* what I don't do. I'm telling you I wanna see."
4. He undresses her like he was told to. The lanyard over her head, last, hung on the bedpost. He kisses the inside of her wrist where the marks were two weeks ago and are not now. She makes the first joke ("You gonna narrate, or—") and he doesn't answer it, and she lets it fall, and that is the first small silence.
5. On the bed, a real bed, with a headboard and a wall. His mouth on her throat, her breasts, her stomach, taking the time she asked for. She tries to hurry it the way she hurries everything: a heel behind his back, a hand in his hair pushing. He goes down on her and keeps it slow, his hands on her hips not to hold her down but to keep the count his. Say what his tongue is doing and that he doesn't speed up when she lifts into it. She says, "Okay—okay, I can't, come *on*, Wes—" and hears what she called him. **She has never called him Wes.** It is Carmel, or Wesley James when she's handing down a sentence. She puts her forearm over her eyes. **Choice `e4m6_slow`.**
6. **The four minutes.** He is inside her, face to face, her knees up along his ribs, moving so slowly that there is nothing to brace against. No one is holding anyone's wrists. She has stopped talking. He realizes it the way you realize a refrigerator has shut off. Her eyes are open and on his, and she is not doing a bit, and she doesn't know where to put her hands so they end up flat on his back, not pulling. The cinderblock, Kristen's bass through it, the desk lamp. He doesn't look away and he doesn't hurry. It is the most present he has been in a bed, and it is not loud this time; it is the other thing, and it isn't the quiet either. (One interior line, his: *There turned out to be a third room.*)
7. She comes without a sound: a long shudder, her mouth open against his jaw, and then **for one second she is crying**: two tears, sideways into her hair, and a breath that catches. He stops. "Don't *stop,* you jagoff, I'm *fine*—" He doesn't stop. He comes maybe a minute later with his forehead on the pillow beside her ear and her hand, now, at the back of his head, holding it there.
8. **After.** He rolls to the wall side and she is against him with her back to him so he can't see her face. "That was allergies." "To what." "To you. Shut up." Then, to the cinderblock, in the weather-report voice, which is how she says the worst things: **"Don't be nice to me like that. I'll start expecting it."** "You could." "*Don't.*"
9. **Her wall.** "Nine point eight. They said it on the radio yesterday like a temperature." Her father's checks have an end date and she knows it to the week (extended benefits; "December, if they don't vote more, and they're not gonna vote more for a guy in Merrillville"). The call-back from the place two hours away, and the fact that he hasn't said what he's going to do. "I do the math every night. Like a rosary. Some nights I'm here in January and some nights I'm at the Merrillville Lowe's in a vest. I been doing it since August. I was doing it on the loading dock when you showed up with a refrigerator." Beat. "I didn't tell Teo. I didn't tell my mother I do it. I'm telling you 'cause you didn't move for two hours and I got *stupid.*" (`handed`: "'cause you went slow when I said and I got *stupid.*")
   **He does not offer anything.** (`warsaw:'dad'`: *He had learned in a lobby what an offer costs.* `quiet`: *He had learned what silence cost, in the same lobby; this was a different silence and he hoped she could tell.* `ray`: *He had walked out to a truck once. There was no truck to walk to.*) "What do you want me to do with it?" "Nothing. I want you to know it and not do one single thing." "Okay." "Which one's that?" "The I-heard-you one." "…I'll take it."
10. **The watch.** He winds it, lying there: twenty turns, by feel. She has watched him do it before from doorways. "You never take that off." "No." "Not once. Not in here. Not in the *shower,* I bet." "In the shower." "Whose was it?" He has not said it to anyone in Bloomington. **"My grandfather's."** "He alive?" "No." "He nice?" The longest pause in the scene. "He was nice to me." She hears the preposition. She kisses his wrist just above the band and doesn't ask the next one.
11. **Offense.** She turns over, up on an elbow, hair everywhere, and the armor is back on and visibly bolted: "Okay. My turn's over. I said a true thing, you said a true thing, mine was bigger. So. At the tailgate. Your idiot friend with the camera said a name and you took him for a walk." Three weeks she has had this. **"Who's Mahler."** **Choice `e4c5_mahler`.**
12. 1:50. He dresses. "I don't do sleepovers" has been a rule since August. Tonight she gets as far as "You could—" and the rest doesn't come out. "Kristen counts shoes." "I know." At the door: "Hey. Carmel." "Yeah." "Nothing. Go." He goes. **Last image, hers, through the closing door:** sitting up in the Bears fleece, counting something on her fingers, and stopping at four.
13. The stairs down. His phone: nothing from the desk. It is the first night since Thursday, and he had only just learned to expect it. He stands on the landing between five and four with a dark screen and a girl's hair on his shirt and does not put a word to either.

**Choice `e4m6_slow` (minor).** Prompt: *She asked for slow. She is asking for the other thing now.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Keep it slow. She asked first. | Hold | `dani.trust` +1 | "You said slow." "I *know* what I said—" He stays where he is. Her head goes back. "Oh, I hate you. I hate you so much. Don't you dare stop." |
| Give her what she's asking for now. | Give | `dani.bond` +1 (cap) | He does, and she comes fast and laughing and swearing, and then says, getting her breath, "Okay. Now do it the way I *said.* I chickened out. Don't let me do that." So he does. |
| "Which one of you am I listening to?" | Ask | `dani.trust` +2 | She takes the arm off her eyes. Nobody has ever asked her that. "…The first one. The one who said slow. The second one's a liar, she just talks loud." |

**Choice `e4c5_mahler` (major).** Prompt: *"Who's Mahler."*
| Option | Tag | fx | Hint | Result |
|---|---|---|---|---|
| "The worst thing I know about myself has that name on it. I'm not ready to hand it to you. That isn't about you." | The door, shut honestly | `dani.trust` +3, flag `daniMahler:'door'` | "Dani will remember that." | She had a cross-examination ready and there's no witness to break. "…Okay. That's—okay. That's an actual answer." She lies back down. "You'll tell me. Not 'cause I'm asking. 'Cause you're gonna get tired carrying it up five flights." She puts it back where she was keeping it, and this time he knows where that is. (E7: when the post goes up, she is not ambushed; she says "That the thing?" and waits.) |
| "This is very Thirty Years' War of you. It went on forever, nobody remembers how it started." | History | `dani.trust` −1, flag `daniMahler:'history'` | — | "Nope. Uh-uh. You do that with *her,* I've heard you through a porch. I'm not the History Channel, Carmel. I asked you a question in my own bed." She lets him off. She notes that she let him off. |
| "Somebody from home." | The third time | `dani.trust` −2, `dani.bond` −1, flag `daniMahler:'home'` | — | A man on a porch already counted two. She makes three without knowing it. "*Somebody from home.* I'm from home. Everybody's from home." She gets up and puts the track shirt on, which ends something for the night. "I told you about my father's checks. I'm just saying what the score is." |
`log`: "Saturday night, the fifth floor. No clock."

**Needle-drops.** Kristen's wall: "Whatcha Say" earlier, then bass only. Dani, afterward, hums four bars of **"Tougher Than the Rest"** (Springsteen, 1987) without knowing she is; it is her father's; he recognizes the singer and not the song and says nothing.
**Phone.** None. The absence at 1:55 is the beat.
**Audit hooks.** No summary as primary intimacy. Heat 4: explicit, slower and plainer than E3. No permission ritual ("Which one of you" is character, and optional). Ages anchored. Watch on; "grandfather's" is earned here and only here (no surname, no South Bend, no Korea, nothing about what kind of man). **He does not tell her he wants to teach** (Caroline is still the only one he has told). He does not say what the Mahler thing is on any option; the hand is not explained. She cries for one second and denies it. She says "Wes" once and it is not remarked on by the narrator after the forearm. No Caroline in his head until the landing, and there only as a dark screen.

---

### ACT FOUR — THE FIFTH (Sun Oct 4 – Mon Oct 5)

#### `cut_brunch` — "To My Girl" (cutaway) · **TIER-1** (Ruth Ann POV; plant #14)
**Location:** the Tudor Room, Indiana Memorial Union · **Time:** Sun Oct 4 · 11:15 AM · **POV:** ruthann · **Target:** 850
**Purpose.** A family that performs, seen by a girl who was raised not to. Plant #14, outside Caroline's head. Meredith has met Wes and has filed him.
**Beats.**
1. Linen, dark wood, a pianist doing "Autumn Leaves," a buffet. Ruth Ann in her one good skirt with a word on her hand she has mostly washed off. At the table: Mr. Whitlock, Mrs. Whitlock, Caroline, and Reid Halloran in a blazer, very clean, very gray under the sunburn, drinking ice water like it's a job. (Mr. Halloran "had to get back"; Reid says it twice, the same way.)
2. She counts, as instructed. Caroline says "lovely" five times and "fine" four ("That's three more than a person needs" stays in her head; she is a guest). Mr. Whitlock does a voice for the waiter and the waiter loves him. Mrs. Whitlock asks Ruth Ann eleven questions, each one a room with one door: LaGrange County; nursing; "and your people are farmers"; "and was it difficult, leaving." Ruth Ann, who cannot lie, answers every one, and understands halfway through that she is being weighed for something and has no idea what the scale is for.
3. Mrs. Whitlock, on Saturday: "We met a study partner of Caroline's on the street. A surgeon's son. Lovely manners. He was holding a baby." "She was four," says Caroline. "Was she." A pause exactly long enough. "One does wonder about the hand." Caroline cuts a strawberry into four. Ruth Ann, who knows whose hand, and has a current reading on it, eats a roll.
4. Reid, charming on a quarter-tank: he asks Ruth Ann whether the Amish have football, means it kindly, listens to the answer (they have volleyball; she has a serve), and laughs in the right place. He is nice. She has decided this before; she decides it again. His knee is going under the table like a sewing machine and Caroline's hand rests on it once, lightly, and it stops, and she takes her hand back.
5. **The toast.** Mr. Whitlock, orange juice in a wine glass, standing a little because he is a man who stands: "To the Hoosiers, who tried. To Ohio, who are ghastly. And **to my girls.**" A half-beat. He doesn't stumble; he is too good for that; he simply says the next thing as though it had been the thing: "**To my girl.**" He tips the glass at Caroline. **Mrs. Whitlock touches her wedding ring,** turns it a quarter-turn, lets it go.
6. Ruth Ann counts it. *It was the only thing Mr. Whitlock said all morning that he said twice.* She has been told that is the part a person means. She looks at Caroline, whose face has not changed in any respect and whose left cheek has gone in, and she does not ask the question, because she is a guest, and because not asking is the one piece of Lake Forest manners she already had.
7. On the walk back to Read, Ruth Ann: "Your father is very funny." "He is." "Your mother asked me eleven things." "She liked you. She asks twelve of people she doesn't." "Caroline. You said 'fine' four times." Caroline stops on the path. Then the honk, small, the first in days, and her hand over it. "Don't count me, Ruth Ann." "I'm not counting *you.* I'm counting 'fine.'"
8. One line: there has been no message on the BlackBerry outbox since Friday at 12:41. Ruth Ann wouldn't know to notice. The page does.

**[SEALED] Writer notes.** Plant #14: a slip and a ring. **Nothing explains it in this episode, and Ruth Ann does not theorize.** No one at the table says a second daughter's name, or "your sister," or "Frances." The player already has "A sister. Older. We're not close" (E2); the toast needs no help. Do not let Ruth Ann's own loss (Samuel) surface as recognition: she counts, and stops.
**Audit hooks.** Plant #14 logged. Meredith's ring only here. Reid is likable. Big Tom absent. Kitty absent and unmentioned. Graham says nothing about money. Bernie absent by her own rule.

#### `sunday_curb` — "Conditions" · ★ FORK 1 is chosen here
**Location:** the Lambda Nu curb and porch · **Time:** Sun Oct 4 · 1:20 PM · **POV:** wes · **Target:** 800
**Purpose.** The Cavalier leaves. Colin tells Wes how tonight will go. **Lincoln's bid.**
**Beats.**
1. Brandi loading the ladybug. Kaylee makes every brother on the porch promise something different (Rhett: a tiara; Brick, appalled at himself: a whistle; Sully: rule three). To Wes: "You keep your mask at home." "Yes, ma'am." "That's dumb." Tack buckles the booster seat himself, checks it twice, and stands in the street after the car has turned onto Seventeenth, cap in his hand, until there is nothing to stand for. Brandi's last word to him, through the window, heard by Wes: "You came through, Lyle. Late. But through." He puts the cap back on. To Wes, not turning: "Don't say anything nice." "I wasn't going to." "Good man."
2. **Colin**, on the steps with a legal pad, tweed over the T-shirt. Tonight's arithmetic, told to a rushee who should not be hearing it "because the chair has decided he is a historian and historians get the documents." Wes is a yes. Sully is a yes "by acclamation and against judgment." Teo is a yes if Teo wants it. **Lincoln:** "There will be a no. There may be three. Nobody will say why, because the why is that he is foreign and funny and they cannot tell which one they are laughing at, and nobody in this house is brave enough to hear himself say that. Brick will say 'bit.' It takes two to sink him."
3. "You could carry him. I'd rather you didn't know that, but you would have worked it out." **Choice `e4c6_lincoln`.**
4. Whatever he chooses, Colin's coda: "For the record, Kincaid, I'm not sure which of those I'd have done at eighteen. I know which one I'd have told people I did."

**Choice `e4c6_lincoln` (major ★ FORK 1).** Prompt: *"It takes two to sink him."*
| Option | Tag | fx | Hint | Result |
|---|---|---|---|---|
| "Then tell them I'm not coming without him." | Condition | flags `lincoln:'conditional'`, `lincolnPledged`; `lambda.standing` −1; `lincoln.bond` +3; `brick.interest` +1; `colin.bond` +1 | "The house will remember that." | Colin takes his glasses off. "That is leverage." "Yes." "Brick despises leverage. He considers it unsporting, which from Brick is rich." He writes it down. "I'll carry it in. I'll say it's mine. They'll know it's yours by the second sentence." → Monday: `bid_lincoln_in`. |
| "Will you ask them for me? No conditions. Just ask." | Ask | flag `lincoln:'asked'`; `lincoln.bond` +1; `colin.bond` +1 | — | "I'll ask. I'll ask well." He does. Rhett speaks for eight minutes. It goes down by two. → Monday: `bid_lincoln_out` (Lincoln learns that someone asked). |
| Say nothing. It's their house. | — | flag `lincoln:'silent'`; `lincoln.bond` −1; `wes.want` −1 | — | Colin waits the length of a held breath, and nods, and does not write anything. "It is their house," he agrees, and the agreement has a small sound in it like a drawer closing. → Monday: `bid_lincoln_out` (the scar: he never knows there was a question). |
`log`: "Sunday, a porch. What a bid costs."

**Needle-drops.** "Youngstown" from Colin's window, low.
**Audit hooks.** Colin does not mention the January letter to Wes again. No one says "mole." Kaylee leaves the episode here.

#### `teo_stairs` — "What It Sounds Like" · ★ FORK 2 is chosen here
**Location:** the Briscoe north stairwell, the landing above four · **Time:** Sun Oct 4 · 5:05 PM · **POV:** wes · **Target:** 600
**Purpose.** Teo's dues. A proud eighteen-year-old with sixty-one dollars and a reason he will not give for not signing things.
**Beats.**
1. Teo on the landing with the sheet unfolded for the first time, flattened on his knee. He has done it four ways. "Six-fifty and a hundred-ten and a pin. Drew's plan's two hundred down and ninety a month. I send forty home. I got the dining job at twelve hours. It doesn't go." No self-pity; an invoice read aloud.
2. What he wants, said once: "I liked it. The basement. I liked that they argue and nobody leaves. My house, somebody argues, somebody leaves for a year." (His brother, unnamed here; do not explain.) And what stops him besides the number: "And they want a form. Emergency contact, home address, a parent's signature for the housing corp. I don't put my mother's name on things, Kincaid. That's not a money thing. Don't ask." Wes does not ask.
3. "So I'm gonna tell Colin thank you, no. I wanted to say it to you first so you don't do a thing." He looks at Wes's hands. "You look like you're about to do a thing." **Choice `e4c7_teo`.**

**Choice `e4c7_teo` (major ★ FORK 2).** Prompt: *"So you don't do a thing."*
| Option | Tag | fx | Hint | Goes to |
|---|---|---|---|---|
| Call his father tonight. Teo never has to know. | Jim pays | flags `teo:'jim'`, `jimPaysTeo`, `teoPledged`; `fatherSon` +1; `wes.want` −1 | — (hidden ◆) | `teo_jim` |
| "Give me one hour and Drew's ledger. Not money. Arithmetic." | A plan | flags `teo:'plan'`, `teoPledged`; `teo.bond` +2; `wes.asks` +0 | "Teo will remember that." | `teo_drew` |
| "Okay. Then it's no. I heard you." | His no | flag `teo:'no'`; `teo.bond` +1 | — | `teo_no` |
`log`: "Sunday, the stairs. Sixty-one dollars."

#### ★2 BRANCH A — `teo_jim` — "Lights Off"
**Location:** the Briscoe lot, in the Accord · **Time:** Sun 5:50 PM · **POV:** wes · **Target:** 650
1. He calls the cell, not the house. Jim, in the garage, a ballgame on. Wes says it in four sentences: a friend, East Chicago, the best person on the floor, eight hundred dollars he doesn't have.
2. Jim does not say yes first. "Does he know you're calling?" "No, sir." "Will he?" "No, sir." A long surgeon's pause. (`warsaw:'dad'`: "Three weeks ago you stopped me in a lobby. With one word." "Yes, sir." "This is that. **This is Warsaw with the lights off.**" `quiet`/`ray`: "I offered a man a job in front of his daughter and you let me. Or you fixed it after. Now you want me to do it where he can't see. Tell me the difference." "…He won't be standing there." "That's not a difference, son. That's an anesthetic.")
3. "I'll do it. I'll call your Mr. Lindquist in the morning and it will say 'anonymous alumnus' and it will be a lie on a ledger. I want you to hear what I called it. And I want you to be the one who tells him, one day, before somebody else does. That's my price. It isn't the eight hundred." "Yes, sir." "How's the grip?" "It's fine, Dad." "Mm." The mm that looks at a hand through sixty miles of telephone.
4. Wes sits in the car. He has gotten what he wanted and it feels like the afternoon his mother stopped crying. (One sentence; do not gloss.) **Pays E6: Teo finds out.**

#### ★2 BRANCH B — `teo_drew` — "The Plan Nobody Uses"
**Location:** Drew's room, Lambda Nu, second floor · **Time:** Sun 6:10 PM (before the house clears for the vote) · **POV:** wes · **Target:** 600
1. Drew's desk: two monitors, a ten-key, a Sam Adams. He is not surprised to see them. "I said there was a plan nobody uses because nobody asks." Teo: "I'm asking what it costs to ask." "Nothing. That's why nobody believes it."
2. Arithmetic, on the page, real numbers: the house has a **kitchen steward** line† (the brother who runs dish crew and the Sunday order draws a credit against dues; it has been vacant since a senior quit in the spring, which is one reason kitchen is over). Six hours a week. It zeroes the monthly. The two hundred down becomes sixty-one tonight and the rest by Thanksgiving.
3. The form. Teo's hand stops over "parent/guardian." Drew, who de-pledged a house once and does not explain himself either, looks at the hand, takes the form back, and draws a line through the box. "House corp needs an emergency contact. It doesn't say related." He writes *W. Kincaid, Briscoe 4.* "That work?" Teo looks at it for a long time. "…Yeah. That works."
4. Teo signs. He folds his copy in four. On the stairs down: "You didn't pay for nothing." "No." "You just stood there." "Yes." "Hands in your pockets the whole time." "You told me to once." Teo laughs, the first full one of the episode.

#### ★2 BRANCH C — `teo_no` — "Outside"
**Location:** the same landing · **Time:** Sun 5:15 PM · **POV:** wes · **Target:** 450
1. "Okay. Then it's no." Teo had braced for an argument and has to put the brace down somewhere. "…That's it?" "You said it to me first so I wouldn't do a thing. I'm not doing a thing." "Huh." (Not Bernie's; his own, shorter.)
2. He refolds the sheet. "I'll still come to the porch. They can't dues me for a porch." "Colin'd say the porch is open." "Colin says a lot." A beat. "Somebody ought to be on the outside anyway. You're all gonna be in a basement swearing oaths. Somebody's gotta be the guy who says what it looks like from the sidewalk."
3. Last: "Kincaid. It cost you something to not fix that. I saw it. I'm just saying I saw it."

#### `sunday_call` — "Box Scores" · **TIER-1** (Isaiah's heart)
**Location:** Wes and Isaiah's room, Briscoe 4 · **Time:** Sun Oct 4 · 7:30 PM · **POV:** wes · **Target:** 1,500
**Purpose.** The season's first choice where every answer is wrong in a different way. A sports-medicine surgeon is on speakerphone talking to the boy with the form.
**Beats.**
1. The Sunday call, on speaker, because Teddy insists. Box scores: Ohio State 33, Indiana 14, read as a tragedy in three acts; then the real business, the 1981 roster, for Isaiah. Isaiah on the bottom bunk with a towel on his neck, back from an early session ("They got the gym at nine tonight for intramurals"), giving a press conference. Reggie Booker on the wall in crimson, arms folded.
2. Ellen: "Who is the child in the photograph?" (Brandi's upload; Wes at the edge with a ladybug.) "A friend's daughter." "You were holding her bag like it was evidence." "It was a nice bag." "Mm-hm." Nora, on the extension: "is the loud one still loud." "Yes." "good."
3. **Jim**, taking the phone: "Isaiah. When's the tryout?" "Week from tomorrow, they think, sir." "You conditioning twice a day?" "Yes, sir." "Hydrating? Sleeping?" "Yes, sir." And then, because he is who he is and has done three hundred of these physicals: "They do a cardiac screen on walk-ons down there, or just the questionnaire?" **Isaiah, without a breath's delay, warm as ever: "Just the paper, sir. I'm healthy as a horse."** "Good man." Jim believes him. There is no reason not to. Wes is looking at the sill where an envelope was.
4. (`teo:'jim'` only: Jim, before he hangs up, to Wes alone, off speaker: "I'll make that call in the morning." Nothing else.)
5. The call ends. The room. Isaiah unlaces a shoe. He doesn't look up. "Go ahead." "Go ahead what." "You been carrying a question down three flights of stairs every morning for a week, Wes. You're gonna drop it on my foot. Go ahead."
6. What Wes knows, and only this: a landing, a rail, a gray mouth, "Don't," eight seconds. A sit-down on Sep 18 he half-saw. A form he never read. **He does not have a diagnosis and the prose must not give him one.** What he has is a father who would know what to ask. **Choice `e4c8_isaiah`.**
7. On every road the scene ends with the bedtime prayer, by name, out loud, as always, and tonight Wes is in it differently (per option).

**Choice `e4c8_isaiah` (major).** Prompt: *"Go ahead."*
| Option | Tag | fx | Hint | Result |
|---|---|---|---|---|
| "No question. I rebound. That's the job." | Keep it | flag `isaiah.heart:'secret'`; `isaiah.bond` +1; `wes.temperFloor` +1 | — (hidden ◆) | Isaiah looks up. He had the speech ready and doesn't need it, and his whole face thanks Wes, which is the worst part. "That's my rebounder." **Wes has just agreed to be the only other person who knows.** The prayer: "…and bless my roommate, who knows how to mind a man's business." (E9: the 4 a.m. scare is armed, and Wes is across the street when it comes.) |
| Wait until he's at the nine o'clock. Call his father back. | Call Jim | flag `isaiah.heart:'jim'`; `isaiah.bond` −3; `fatherSon` +1 | "Isaiah will find out." | 9:20 PM, the stairwell. He tells Jim what he saw, and only that. Jim's voice changes rooms. He asks five questions, each one worse. "That is not 'slept wrong.' You listen to me. That boy does not run a tryout until somebody has put an echo on him. I can have him seen at Methodist Thursday. I'll call his father myself if I have to." "Dad—" "No. Not this one. You called me because you knew what I'd say." Isaiah comes back at 10:15, looks at Wes's face, and knows before the phone rings Monday. "You went around me." He says it like a man reading a score. The prayer tonight is silent. First time. (+4 by E10; he is alive to be angry.) |
| "I'm going to say something to the trainers. Tomorrow. I wanted you to hear it from me first." | The trainer | flag `isaiah.heart:'trainer'`; `isaiah.bond` −4 | "Isaiah will remember that." | The warmth goes out of the room like a tide. He stands up. "You tell them, I'm done. Not benched. *Done.* There's forty guys for one spot and one of 'em's got a note." "I know." "You don't know. You're from Carmel, you got a second thing. I got *this.*" And then, the canon line, quiet and exact: **"Do not make this about you doing it for me."** He takes the nine o'clock anyway. The prayer is said, by name, through his teeth: "…and my roommate. Who I'm working on." (It saves him. It ends Hysteria. No real staff member is ever named or shown.) |
| "What do you want me to do?" | Ask him | flag `isaiah.heart:'asked'`; `wes.asks` +1; `isaiah.bond` +2 | "Isaiah will remember that." | Nobody has asked. He had four speeches for the other three questions. He sits back down on the bunk. A long time. "…I want to try out. I want one time where they read my name off a list or they don't, and it's about basketball." "And after." "After, I'll get the echo. I'll get it if I make it and I'll get it if I don't. I'll tell you the day." "That's a week of mornings." "I know what it is." "I'm on the stairs for all of them." "I know that too." Then, the Deacon, getting his feet under him: "That's the first time anybody asked me instead of telling me. My daddy tells. Coach tells. That doctor told. You asked." The prayer: "…and bless my roommate Wes, who's from Carmel, which ain't his fault, and who asked." **It is still wrong:** it is a week of two-a-days on a heart nobody has looked at, and Wes has agreed to it. (E5: the tryout; E6: the echo, kept.) |
`log`: "Sunday night. A question on the stairs."

**Needle-drops.** Kirk Franklin, one earbud, when he leaves.
**Real people / institutions.** No coach, trainer, doctor or compliance officer is named, quoted or shown. Isaiah's concealment is his own. "Methodist" is a hospital name Jim says; no physician is characterized.
**Audit hooks.** Wes never states a diagnosis. Jim asks the screening question innocently. The July blackout stays unspoken by Isaiah on three roads; on `'asked'` he may say "that doctor told" and nothing more. Nora is on the phone only; lowercase is her register.

#### `porch_rail` — "Night Four" · **TIER-1**
**Location:** the Lambda Nu porch · **Time:** Sun Oct 4 · 10:50 PM to Mon 12:15 AM · **POV:** wes · **Target:** 2,300
**Purpose (§4 row E4).** He volunteers something about Reid's father's company; she notices the distinction. Her feet go up on the rail next to his. A correction becomes goodnight. Under all of it: Saturday, which neither of them says, and which the player is shown as a locked door.
**Staging.** The house is in the basement voting; the mallet comes up through the porch boards now and then like something in the plumbing. Rushees are banned from the property. Wes is on the porch anyway, in the chapter-room folding chair, boots on the rail, with Herman B, because Tack said on his way down: "Somebody ought to watch the street while they argue about you. Don't touch my chair." (He is in the other one.)
**Beats.**
1. She crosses Jordan at 10:50. Eleven steps; he counts them now too. **Immaculate.** Hair, pearls, a camel coat he hasn't seen, lipstick at eleven at night. Every surface finished. (The room knows what that means; Wes only knows he has not seen her this perfect and that it makes him want to check her for a fever.) She does not sit on the top step. She looks at Tack's chair, reads something on it he can't see, and takes the wicker thing by the canoe instead, and drags it, herself, to the rail. Thirty inches. The dog between.
2. Banter, and she is very good tonight, half a degree too good. The tie: "He's out of uniform again." "They're voting. He's recused." "On what grounds?" "He knows all the candidates." The mallet, below. "Is that you?" "That's a croquet mallet." "I meant are they voting on you." "Among others." "Area Man Awaits Verdict On Porch Of Own Trial."
3. Her parents, by statement only: "My father enjoyed you. He enjoys everyone; it's a condition. My mother asked about your hand at brunch." He says nothing. "I told her you were holding a four-year-old. That's all I said. I'd like it noted that I answered a question about you with a fact about a child." "Noted." "You note things now."
4. **Neither of them says Saturday.** Let there be one silence in the scene with exactly that shape, about ten seconds long, during which she straightens a pearl that is straight and he looks at Zeta's floodlights. Then the dog sighs and she says, "Well," to the dog.
5. `line:'left'` only: "Friday. When you answered. Where were you standing?" (A daylight-rules question; it had a time stamp.) He tells her: a parking garage; a man at a window alone. She is quiet. "Don't do that." "You asked me a question." "I asked whether you were *watching.* I didn't ask you to leave a soldier in a line. I can't have people paying for me, Kincaid. **I'd have to start counting.**" (`caroline.trust` −1. She means it as a warning about herself. He hears it as a rebuke. Both are right.)
6. **The fact.** He has had it since Saturday morning and it has been sitting on his chest where a child was. **Choice `e4c9_numbers`.**
7. **The gap, named** (on the volunteer road, after `e4m7_record`): "You've noticed it's not a question." "I noticed on Thursday. You said you'd be between two parents and a Halloran. I hadn't asked." She goes back through Thursday in her head; he watches her find it. "…I *did* say that." "Rule four says no questions about. It doesn't say anything about statements." "I wrote that rule." "I know. I've read it more carefully than you have." The honk, strangled at birth; a hand to her mouth; the first real thing on her face all night. "That's a very dangerous thing to have found." "I'm not going to use it much." "No," she says. "I don't suppose you are. That's what's dangerous about it."
8. **The rail.** She has been sitting like a woman at a board meeting. She looks at his boots on the rail. She looks at Zeta's porch, which is dark; at Lambda Nu's bulb; at the dog. Then she slides down eight inches in a wicker chair, in a camel coat, and puts her feet up: brown loafers, crossed at the ankle, on the rail, **eighteen inches from his.** Nothing touches. The rail takes the weight of both and creaks once, like a pew. He has seen her hand go to a porch rail twice, across the street, and both times he looked away. This is a different rail and a different end of her. Neither of them looks at their feet. "Don't," she says, pleasantly. "I didn't say anything." "You were about to say something about the nineteenth century." "I was going to say the rail's rated for it." "Citation needed." (If `citationNeeded` came from his comment, she is quoting his seven words to his face for the first time, and knows it.)
9. **"It's night."** "It is." "I owe you one." **Her question (`e4m8_herq`)**, on `blogComment`: "Why a comment? You had a porch. You had my name. You left seven words where anyone on earth could have, and no one on earth would have." (`toldHerHeKnows`: "When you told me you knew. Were you pleased with yourself, or frightened for me?" `blogSilent`: "You knew for eleven days and said nothing. Was that tact or cowardice? I can't tell with you, and I can always tell.")
10. **His question (`e4c10_hisq`).** The menu shows three; one is locked on every road.
11. After. The mallet, three times, final. Somewhere under them a house has decided about four boys. She takes her feet down, one, then the other, and is finished again in a single motion, coat, pearls, spine. "Game's over until tomorrow." "Is there a—" "Don't." Softer than last time. Three steps down the walk. "Kincaid." Two taps on the post. "Whitlock."
12. **Rhett**, up from the basement for a bottle, in the doorway, in time to have seen two pairs of feet come off one rail. He opens his mouth. For the first and only time in the series to date, he shuts it. To Herman B: "Don't tell me. I want to guess." He goes back down.
13. **12:19 AM, goodnight** (variant by road; all end with the desk closing):
    - volunteered, off the record: *"Correction: Nothing was said on a porch tonight. This desk has checked. The desk is closed."*
    - volunteered, on the record: *"Correction: A source was described this evening as 'a rushee.' He is, as of 11:40, a source. The desk regrets the promotion and is closed."*
    - kept: *"Correction: Mr. Kincaid was reported to have 'nothing to volunteer.' He had his feet up. The desk is closed."*
    - pushed (no game): *"Correction: Rule four was described on Sept. 9 as 'agreed.' It was. The desk regrets the reminder. The desk is closed."*

**Choice `e4c9_numbers` (major, hidden ◆).** Prompt: *He knows a thing about the house across the street. He knows where she'd put it.*
| Option | Tag | fx | Result |
|---|---|---|---|
| Volunteer it. "I'm going to say a thing. It isn't a question." | Volunteer | flag `numbers:'told'` → then **`e4m7_record`** | He says it flat: Zeta's alumni board, a housing corporation, a survey, a development partner in Chicago who "needs a closing by year-end," an email sent four hours after a vote in Copenhagen. He does not say Reid. He does not say *your.* She goes still at "partner" and stays still through the rest. Then: **"Stop. Before you say one more word. On or off. Pick."** |
| Keep it. | Keep | flag `numbers:'kept'` | She watches him not say it. She is a professional watcher of that. "You have a question you're not asking." "I have a fact I'm not volunteering." "…That's a different thing." "I know." "I know you know. I'm working out whether I'm grateful." She never says whether she is. (E8: she finds JRD herself, and knows he had the first half in October.) |
| "What does Reid's father want with our lot?" | Ask | `caroline.trust` −2, flag `numbers:'asked'`, flag `rule4Pushed` | It is out before he has weighed it, and it is a question, and it has two forbidden nouns in it. She takes her feet off the rail (if they were on it; else she never puts them up). Stands. Very level, the grammar going to armor: "That is a question about Reid, and it is a question about home, and you agreed, in a parking lot, at eleven-fourteen at night." "I know." "Then I'll assume you were tired." She is not angry. It is worse; she is *disappointed in the copy.* **Night four is not played** (`otr.played` stays 3; skip `e4m8`, `e4c10`); beats 8-10 do not occur; go to 11 with no "Is there a—", then 12 (Rhett sees one pair of feet and a girl walking), then the "pushed" goodnight. |

**Choice `e4m7_record` (minor; only if `numbers:'told'`).** Prompt: *"On or off. Pick."* She explains it once, and it is the most she has ever said to him about her work: "If it's off, I can't use it, I can't confirm it with anyone, I can't act as though I know, and I can't un-know it. It just sits. If it's on, it's mine, and I'll do with it what a paper does. I won't tell you what. That's the entire difference and I need you to choose it and not me."
| Option | Tag | fx | Result |
|---|---|---|---|
| "Off the record." | Off | `caroline.trust` +1 (cap 10), flag `lot:'off'`, `otr` note: this is a **statement**, not his question | "Then it never happened." She looks at the house across the street where she spends her Saturdays. "You've just made me carry something I can't put down. I want you to know I know you did that on purpose, and that it was the kinder one." (E8: she runs the business search anyway, from the public side, and finds the same thing without him. She never uses a word he said.) |
| "On the record." | On | `caroline.trust` +1 (cap 10), `caroline.bond` +1 (cap), flag `lot:'on'`, `lambda.standing` −1 (deferred, E7) | "Then say it again, slowly, and tell me what you saw and what you were told. Those are different columns." She takes out the spiral pad. Not the black one. He watches her become someone else for four minutes: no charm, no hinge, a pencil. He says "a brother told me" and will not say which. "Good. Don't." At the end she reads one sentence back to him, exactly. "That's what you said?" "That's what I said." "Then it's yours and I can't change a word of it." (E6-E8: a Fifth Paper post about a lot, sourced to "a person present." The house reads it. Drew looks at Wes.) |

**Choice `e4m8_herq` (minor).** Prompt (blogComment road): *"Why a comment?"*
| Option | Tag | fx | Result |
|---|---|---|---|
| "The page didn't have your name on it. I figured that was yours to put there." | Truth | `caroline.trust` +1 (cap 10) | She doesn't move. "You let me stay anonymous to you." "You were anonymous to everybody. I didn't want to be the exception you hadn't chosen." "…Noted," she says, with no pad, and her voice does something on the first syllable. |
| "I wanted you to get one piece of mail from somebody who didn't know your mother." | Truth | `caroline.bond` +1 (cap) | That one goes in. "You know my mother now." "I've met her." "That's what I said." A breath. "She'd have known it was you too. From 'footnote.' She'd have thought less of you for the colon." |
| "Historically, the anonymous letter has a distinguished—" | Deflect | flag `firstCorrection`, forfeits | "Forfeit." She writes it on the back of a brunch receipt and he signs: *"Correction: Mr. Kincaid has described his comment as 'anonymous.' It was signed in every word. We regret his penmanship."* Two pages in a wallet now, one in each hand. |

**Choice `e4c10_hisq` (major).** Prompt: *"Yours. Not Reid. Not home. Not the hand."*
| Option | Tag | cond | fx | Result |
|---|---|---|---|---|
| "What are you not writing?" | The work | — | `caroline.trust` +1 (cap 10), flag `e4q:'spike'` | She could forfeit. She looks at her loafers on the rail. "On Friday I wrote nine hundred words about a city that lost something. It was good. I deleted it at four o'clock, one letter at a time." "Why?" "That's a second question." Then, because she finds she wants to: "Because I was standing too close to it to see it, and I'd have had to say so in the first paragraph, and I couldn't work out how to say so." She has just told him she has a conflict, and what it is shaped like, and rule four stands between him and its name. |
| "August. Three guesses. What did you get wrong?" | Her | — | `caroline.bond` +1 (cap), flag `e4q:'wrong'` | "I didn't get anything wrong. You conceded two and a half." "The one you didn't say out loud." A long look at the side of his face. "…That you were leaving. I had you as a person on his way out of every room he was in. I'd have put money on September." "And?" "And you stay. You stay through the whole thing. It's extremely inconvenient." She says it to the street. It is the nearest she can come to Saturday from this side, and both of them know which room he stayed in. |
| "Saturday. Nine forty-one." | — | **locked on every road** (`cond: 'false'`) | — | lockedHint: *Not yet. She would have to answer, and then it would be true.* |
| "I find I have nothing to ask you." | Withhold | — | `caroline.trust` +1 (cap 10), flag `e4q:'withheld'` | Her own sentence from a porch in September. She knows precisely which question he isn't asking; there is only one. "You always have a question." "Then I've got one I'm not asking. That's allowed. I checked the rules." "…Somebody wrote those." "Somebody did." She doesn't thank him. She leaves her feet on the rail four minutes longer than she'd meant to. |
`log`: "Night four. A rail on North Jordan." (Never log the content of an off-the-record answer.)

**Needle-drops.** None. The mallet; a radiator in Morse.
**[SEALED] Writer notes.** "Immaculate" is a siren (leads §2.7) and nothing on the page says so. The "city that lost" answer must not name a company, a family or a loan; she says "too close" and stops. No "sorry." No "Wes."
**Audit hooks.** **No touch:** eighteen inches of rail; the dog is the only thing both touch. Saturday is unspoken by both; the option is visibly locked. One honk, strangled. She never mentions Dani. Rule four is broken only on the "Ask" option and she ends the night. Off-the-record content is not quoted in the goodnight texts (the "off" correction says nothing was said). `otr.played` → 4 except on "Ask."

#### `cut_fifth` — "An Hour" (cutaway) · **TIER-1** (Reid POV; plant #11)
**Location:** Zeta's portico; the Read Center steps; Jordan Avenue · **Time:** Mon Oct 5 · 2:05 PM to 3:10 PM · **POV:** reid · **Target:** 750
**Purpose.** The first time inside Reid, three days after. The player must like him here. Plant #11, noticed by the one person who will file it under the wrong heading. Whitney's first move toward him, which is not a move.
**Beats.**
1. Monday on a quarter of a tank. He has slept eleven hours in three days, taken what he has taken since Loyola, and written forty-one bid cards by hand because the house deserves a hand. He is good at this part: he knows every rushee's mother's name. His father has not called since Friday at noon. He has called his father twice and gotten the Nextel's chirp.
2. He wants her. Not for anything. He wants to stand next to her for ten minutes because next to her he is the person the cards are from. He texts at 2:05 ("lunch? i'm buying. i'm always buying"). 2:20 ("care?"). He calls at 2:31: four rings, the voice he could listen to read a lease. He does not leave a message; he has never once had to.
3. The Read steps. **Whitney Blanton**, coming out, monogram, sunglasses pushed up. She does not flirt. She says the single correct thing: "Reid. I'm sorry about Friday. My daddy says the IOC wouldn't know a good parcel if you deeded it to them." Nobody has said *sorry* to him about it; everybody has said *Rio.* He is, for a second, undefended. "Your dad's in real estate?" "Daddy's in bourbon. He just has opinions about dirt." She hasn't seen Caroline. "She had that look this morning like she had an appointment. You know the one." He doesn't. He says he does.
4. He waits. He is not a man who waits and he does it badly: two laps of Jordan in the Tahoe he borrowed from Garrett, the radio on Chesney.
5. **3:08.** She comes up Jordan from the south on foot with nothing in her hands. And she is perfect. Not her ordinary perfect; a degree past it. Her hair has been done since breakfast. "Where'd you go, Care?" "My hair." It is true about her hair. It is beautiful. "For an hour?" "It was a difficult hour." The silver laugh. She fixes his collar, two fingers, and he feels himself become the person the cards are from.
6. *He noticed it. He noticed it the way you notice a stair that's a quarter-inch off, with your foot and not your head.* A full hour with the phone dark. He had the thought that it was the first Monday of the month, and that he did not know why he'd had it, and he let it go, **which was a thing he was good at.**
7. He kisses her temple. "Come deliver bids with me. Jimmy's driving. You can sit in the car and judge." "I'd love to judge." He is fine. He is great. He is always great.

**[SEALED] Writer notes.** Plant #11: an hour, immaculate, "my hair." **Do not show where she went. Do not show a mailbox, a stamp, a card, the Union post office, or her hands doing anything.** Reid's "first Monday" is his own wrong heading; the card reads *Mon Oct 5* and that is all the page does. He does not think about Sean, 2005, or what was handled. He is not suspicious of Wes; Wes is not in this scene.
**Audit hooks.** Reid is sympathetic and stage 1. No drug named. Whitney is kind, exact and brief; nothing happens. Caroline says the time of nothing (no minute-tell: the hair is true).

#### `desk_audit` — "Monday I Count 'Em"
**Location:** the Briscoe Center Desk · **Time:** Mon Oct 5 · 4:30 PM to 5:25 PM · **POV:** wes · **Target:** 800
**Purpose.** The slice. The audit, on the page, a week early. What Dani does with two minutes. Reid Halloran's signature goes into the binder.
**Beats.**
1. He brings her a slice from the Union (pepperoni; the vow from August, kept for the fourth time). She is doing the week: a ruler under each line, checking every *in* has an *out*, initialing the page corner, **D.C.** "Residential Programs wants 'em Monday by six or I get a email with the word *reminder* in it."
2. Saturday's page. *K. TACKETT (age 4).* She grins. Three lines down, the ruler stops. *C. WHITLOCK / host L. ZHOU, 4N / in 9:41 / out 9:43.* She reads it twice. "Carmel. Who visits for two minutes?" She was right there. She had her eyes shut. She looks up, and it is not the jealous look; it is the second-chair look. "Did she come in?" **Choice `e4m9_audit`.**
3. Her read, on every road, delivered as weather: "She's got a boyfriend who looks like a catalog, and she's doing drive-bys on a freshman lounge on a Saturday night. Rich people, Carmel. I swear to God." A beat. "I'm not jealous. I'm observant. Different muscle." And then, because she is fair and it annoys her: "I like her. That's what's weird. I keep liking her." **She has read Caroline. She has not read Wes.** That is E7.
4. 5:18. The front doors. **Reid Halloran**, a shoebox of envelopes under his arm, here to hand two bids to the fourth floor in person. Through the glass behind him, at the curb in the fire lane with the engine running, **a Jeep Grand Cherokee** and a cardigan at the wheel that does not get out. In the passenger seat, a camel coat and a perfect head of hair, looking straight ahead.
5. Dani: "Sign in." "I'm just running up to—" "Sign in. Name, host, time. I don't care if you're the Pope." He laughs, for real, and signs: *R. Halloran / host J. Park, 4N / 5:19.* "And again. For security." He does it. He is charmed and so, against her will, is she. "You're the boyfriend." "I'm *a* boyfriend." "You're *the* boyfriend. She signs like she owns the place. You sign like you're buying it." He loves that. He writes it on his hand, like Juice. "Honest man!" to Wes. "You're going to be very happy tonight, I hear. Wrong color. I forgive you." (He never asks for a number. He never gives one.)
6. "Tell your driver the fire lane's a fire lane." "He won't come in. He never comes in. He's shy." Reid goes up the stairs two at a time. Dani watches the signature dry. "That's a real nice guy," she says, and frowns, the small frown, the one girls get about Wes, and doesn't know what she's frowning at.

**Choice `e4m9_audit` (minor, hidden ◆).** Prompt: *"Did she come in?"*
| Option | Tag | fx | Result |
|---|---|---|---|
| "To the door. She saw the couch and left." | Truth | `dani.trust` +2, flag `daniKnowsDoorway` | "Saw the *couch.*" She plays it back. "Saw *us.* With a kid. And turned around." She whistles through her teeth. "Oh, that's—huh. Okay." She initials the page. She is kinder about it than he expected, and it makes him feel worse. (E5-E6 ◆: Dani is nice to Caroline about it, once, to her face, sincerely. Caroline learns who told her. `caroline.trust` −1 then.) |
| "Lincoln signed her in. Ask Lincoln." | Redirect | `dani.trust` −1 | "I'm asking *you.* You were the one with your eyes open." She waits. He's answered a question with a different question's answer and she has him on the stand and lets him step down. "Okay. I'll ask Lincoln." She will. |
| "I didn't see." | Lie | `dani.trust` −2 | He lies rarely and badly. "You didn't see. A girl in pearls in a doorway eight feet from your face." She looks at the binder, not at him. "The book says nine forty-one. The book doesn't got a reason to lie." She initials the corner hard enough to dent it. |

**Audit hooks.** **The binder is a bit with a ruler, not a clue;** nobody says why it will matter. Reid's signature is logged for E6. Jimmy does not come in. Caroline does not get out of the car. Reid still has no number for Wes. Dani is not unkind about Caroline on any option.

#### `bid_hall` — "By Hand"
**Location:** the Briscoe 4 hallway · **Time:** Mon Oct 5 · 5:35 PM · **POV:** wes · **Target:** 850
**Purpose.** The floor splits, door by door, in six minutes. Naveen films it. Isaiah watches from a doorway with a ball on his hip.
**Beats.**
1. **Colin Ambrose on the fourth floor of a dormitory,** bicycle clip still on his trouser leg, with envelopes that are plainly reused Lowell-department stationery. He knocks like a process server. "Mr. Kincaid. The gentlemen of Phi Lambda Nu, having deliberated at tedious length, request the pleasure." Inside: an index card in Colin's hand, a Latin tag, and under it, smaller: *Footnote: bring the dog a tie.*
2. **Sully's door.** He opens it in a towel. He reads the card. He doesn't make a joke. He sits down on the hall carpet in a towel with a card in his hand and says "Oh," and then, to Wes, wrecked: "I had a team once, Carmel." Then the joke arrives, late, as always, and it is terrible, and everyone is grateful.
3. **Reid, working the hall clockwise.** Juice's door: hunter-green envelope, gold boar. Juice does the expected value out loud until Reid puts a hand on his head. "Jason. Yes or yes." Tanner's door: Tanner in the blazer, as if he had known the hour. Reid: "Welcome to the family, big man." (**The line he will say again tonight.**) Tanner's handshake is a Lincoln Day handshake. Wes sees him not look down the hall at the rest of them.
4. Juice, giddy, to Wes: "Renner got one too. Third floor, the laundry kid. His dad was a Zeta. And Mahler, obviously." He hears the name leave his mouth and looks at Wes's hands. "…Sorry. I don't know why sorry." (`juiceHeardPsycho` unset on this save; he knows only that there's a thing.)
5. **Teo** (by ★2): `jim`/`plan`: Colin knocks, card in hand; `plan`: "Mr. Villarreal. The treasurer informs me you are the first man in a decade to read the fine print. The chair is alarmed and delighted." Teo takes it like a summons and reads all of it. `jim`: same card; Colin adds, puzzled and pleased, "An alumnus has taken an interest in the pledge fund. Anonymously. One doesn't ask," and Teo says "Huh," and Wes looks at the carpet. `no`: Colin knocks anyway, hatless: "I've come to say the porch is open. That isn't a card. It's a fact." "I know." "Good."
6. **Lincoln's door** → branch.
7. **Naveen**, Flip camera, walking backward: "For the record." **Isaiah**, in his doorway, ball on his hip, watching a floor become two houses and a few leftovers, sunny about it, a little outside it: "Look at y'all. Getting drafted." To Wes (variant by `isaiah.heart`: warm / civil / cold / easy).

**Needle-drops.** "Party in the U.S.A." from Sully's room, because it is always on in Sully's room.
**Audit hooks.** No IFC ceremony named. Reid is at his best. Owen is "Renner," unseen. Cole is a surname in Juice's mouth.

#### ★1 BRANCH A — `bid_lincoln_in` — "A Document"
**Location:** Lincoln and Naveen's door · **Time:** Mon 5:44 PM · **POV:** wes · **Target:** 450
1. Colin, to the door with the *Prison Break* poster: "Mr. Zhou." Lincoln opens it holding the notebook. He looks at the envelope the way he looks at mail from an embassy. "This is a document." "It is." "Does it expire?" "Only if you do." He reads the card three times. He does not write a score for it.
2. "I was told there would be a no." Colin: "There were two. There needed to be three." He doesn't say how. Lincoln looks past him, down the hall, at Wes. He is the most observant person on the floor and has a notebook titled AMERICAN ROOMMATE QUESTIONS; he knows in one look. He doesn't thank him. "Wes. Brother." A pause. "I have committed."
3. Naveen, behind him, camera down for once: "I'm losing my Monday nights, aren't I." "You may come. You may sit outside. Like the press."
4. **Brick**, who drove Colin over and is at the stairwell door, arms folded, whistle on his chest. He has been looking at Wes since the card changed hands. Not angry. Interested. "Leverage," he says, to nobody. Paid in `bid_night`.

#### ★1 BRANCH B — `bid_lincoln_out` — "Democracy"
**Location:** the same door · **Time:** Mon 5:44 PM · **POV:** wes · **Target:** 500
1. Colin passes the door with the poster. He slows; he does not stop. That is all it takes. Lincoln has it open already. He watched four envelopes go down a hall and counted doors.
2. `lincoln:'asked'`: Colin, stopping after all, because he is not a coward on his good days: "Mr. Zhou. I asked. It was asked for. It failed by two. I wanted you to have it from the chair and not from a hallway." Lincoln: "Who asked for it to be asked?" Colin doesn't look at Wes. Lincoln does. "Ah." He nods, slowly. "This is good information. A club that votes is a club that can vote no. This is a STRONG AUDIENCE for democracy." He writes it down. His hand is not quite steady. "I will still come to the porch. I will be the press."
   `lincoln:'silent'`: Nobody stops. Lincoln says, to Naveen, lightly, in a voice pitched to carry: "In China, when the list goes up and you are not on it, at least there is a list." He shuts the door without a sound. A second later, through it, the first line of his set, rehearsed to an empty room: "My friends are here." Wes stands in the hall with a card in his hand. (**The small permanent scar.** Lincoln never raises it. In E9 he is not behind Wes with a camera.)
3. Naveen comes out, shuts the door behind him, and for once turns the Flip off. "He'd have been good at it," he says. "He takes notes at *lunch.*"
4. Isaiah, down the hall, to Wes, low: "That one's gonna sit on you a while." Not a rebuke. A weather report from a man who is carrying his own.

#### `bid_night` — "Two Colors"
**Location:** the Lambda Nu porch; Zeta Chi across the street · **Time:** Mon Oct 5 · 9:30 PM · **POV:** wes · **Target:** 1,100
**Purpose.** The bible's tag picture, played as a scene: two porches in two colors. Brick names a barn and a morning. A last look across a street. A goodnight.
**Beats.**
1. The porch at capacity. Eleven new men on Lambda Nu's steps (the count flexes with the forks; Wes, Sully, and Teo and Lincoln as earned), a keg in the canoe, Herman B in the tie (Wes brought one: Jim's, a regimental stripe, borrowed in August for a banquet that never came). Colin with a mug: "Gentlemen. You have joined an institution one bad semester from bankruptcy. That is what makes it worth joining." Only five men on the porch know how literal that is, and Wes is the only freshman among them.
2. **Tack**, folding chair, seeds. He doesn't make a speech. He looks at the row of freshmen like a man counting heads at a gate. To Wes: "Catcher." Then, the other one, low: "Wesley. You hold a kid right." It is the whole review. (`tackKnowsThing`: he adds, after a shell: "That thing you didn't finish telling me. Don't finish it in a barn.")
3. **Brick**, whistle, a clipboard he made himself. "Lineup. Six a.m. Tuesday. This lawn. Bring a mouthguard." Laughter. "That's a joke. Bring a mouthguard." Then, at Wes's shoulder: `lincoln:'conditional'`: "You made a president carry your water into my vote, Kincaid. Day one. That's leverage. I don't like leverage." Else: "You sat on that porch last night while we voted. On *property.* I saw the chair moved." **Choice `e4m10_brick`.**
4. **Across Jordan.** The same picture in hunter green: floodlights (on a timer), "Chicken Fried," forty actives on the portico steps and their new class in a row along the walk in white shirts. Juice, glasses off, vibrating. Tanner, blazer, shaking a hand. A freckled kid who keeps looking up at the house like it might be a mistake. And at the end of the row, **Cole Mahler**, not looking at the house at all. Looking across the street. At a porch. At one person on it.
5. Wes holds it. One second, two. (Tell 1 only: he stops shifting his cup.) **Teo**, wherever the forks have put him (on the steps as a pledge; or at the rail, outside, hands in his own hoodie): "Hands in your pockets." "They're in my pockets." "Then keep 'em there."
6. **Reid** comes down the green row, sunny, the smile half a second ahead of him, and puts his hand on Cole's shoulder, and turns him, gently, back toward his own house. Wes can't hear it across four lanes. He can read it. **"Welcome to the family, big man."** Strickland, on the top step in the fleece, is not watching his pledges. He is watching where Cole was looking.
7. On Zeta's porch, by a column, a camel coat and a perfect head of hair: Caroline, exactly where she is meant to be, a red cup she isn't drinking. She has been there all night. She does not look across the street. He knows the exact number of minutes she has not looked, because he has not looked either, and it is a ridiculous thing for two people to be this good at.
   Then Reid's arm comes around her, the steering one, toward the door. Her hand goes out, without her eyes, and **rests on the porch rail.** Not a grip. A resting. Third time. He has a rule about looking and he breaks it for one second, and in that second she turns her head, across four lanes of Jordan Avenue, and finds him at once, like a word on a page she has read before. Nothing on her face. One inch of a red cup, raised, like a glass. Then the door, and she goes **left.**
8. Sully, drunk on one beer and a card: "We're *brothers,* Carmel." "Not yet. There's a barn." "What's in the barn?" "Nobody'll say." "That's the best part."

**Choice `e4m10_brick` (minor, hidden ◆).**
| Option | Tag | fx | Result |
|---|---|---|---|
| "Yes." | Own it | `brick.interest` +1, `lambda.standing` +1 | Brick had the next line loaded and has to chew it. "…Huh. Most guys lie." He taps the whistle on Wes's chest, once, not hard. "Six a.m. I'm gonna find out what you got instead of a temper." |
| "It's just my face." | The runner | `brick.interest` +1 | "You said that last time." "It's been my face the whole time." Rhett, passing: "It's a *wonderful* face, Kurt, leave it alone." |
| "I'm sorry, could you say that again for me?" | The sentence | `wes.temper` +1, `brick.interest` +2, flag `brickHeardIt` | Polite. Level. No contraction in it. Tack's head comes up from across the porch before Brick has finished blinking. Brick, who knows nothing, knows enough to grin. "*There* it is." (E5: the lineup starts on Wes.) |

**Needle-drops.** "Lisztomania" on Rhett's speakers; "Chicken Fried" across the street; they do not blend.
**Phone/social.** Bid-night profile pictures by eleven: Sully's is the letters; Juice's is the boar; Tanner's is himself in front of the boar; Lincoln's (`lincolnPledged`) is the index card, photographed like a passport.
**Audit hooks.** No touch; four lanes between them. Plant #2 recurs (the rail; left). She never looks at Dani because Dani isn't there (desk shift; one clause). Cole says nothing. Strickland watches and is not shown concluding. Owen is unnamed in Wes's POV ("a freckled kid").

#### `tag_august` — "Since August" (the cliff)
**Location:** the Lambda Nu basement; a top bunk in Briscoe · **Time:** Mon Oct 5 · 11:52 PM · **POV:** ensemble, then wes · **Target:** 400
**Beats.**
1. **Wes's last beat first.** The top bunk. Isaiah asleep, or not (by `isaiah.heart`). 11:58 PM, CORRECTIONS DESK: *"Correction: Mr. Kincaid was described this evening, from a distance, as 'a rushee.' He is, in fact, a pledge. The desk regrets the house, and the color. The desk is closed."* (`rule4Pushed`: *"Correction: A pledge class was reported at eleven. This desk counted twelve. One of them wasn't counting back. The desk is closed."*) He reads it twice. He winds the watch. Twenty turns.
2. **Card: the basement, 11:52.** The party is upstairs through the ceiling. Drew at the table with the printout unfolded, and beside it the house's own August ledger, and a ruler under one line of each (Dani's gesture, in another building, with another book). Colin on the bottom stair with the mallet across his knees.
3. Drew: "It's the same number. To the dollar. Twenty-three thousand, four hundred and eleven, sixty." (†; any exact figure, the same on both pages.) "Not rounded. Not a guess. That's the figure off the sheet I handed out at the first exec meeting of the year. Five copies." "Meaning." "Meaning it didn't come from the bank and it didn't come from the national." He puts the ruler down. **"Somebody in this house has been giving Zeta our numbers since August."**
4. Colin doesn't answer. Above them, through the floor, a whistle, once, and forty men laughing.
5. END. Summary line (player-facing): *"Five days. A waiting room, a card read in Copenhagen, a child asleep on a couch, two minutes in a doorway, a rail on North Jordan, and a hallway of envelopes. Somebody in your new house has been talking to the old one across the street."*

**Audit hooks.** The whistle is ambient; **do not point at Brick.** Drew is the one who knows Zeta's numbers; let that sit for E7. No name is offered. The end summary names no plant and nothing Wes could not know except the last sentence, which the player read.

---

## 5. CARRY-FORWARD (what E4 hands to E5 and beyond)

| Flag / stat | Set by | Pays |
|---|---|---|
| `hasDesk` (all roads); `deskSource:'roster'` (Push road only) | silent set | Every later episode: she can text him on every road. `numbersSwapped` is flavor only. E10's "Fifth Paper post titled Correction" variant is retired |
| `half` ∈ {paid, owed, lied}; `seminarOnRecord`; `wes.want` | `e4c1_half` | E7 midterm; E10 (Jim; "I don't want to be in Kelley" needs Want ≥ 3: this save is at 5 and can end E4 at 4-7); on `seminarOnRecord` she may quote it in daylight, once, in the E7 fight |
| `clipKept` | `e4m2_clip` | E6 (the Moleskine in the concourse: what he keeps); E10 wallet inventory |
| `line` ∈ {stayed, answered, left}; `wesTexted`; `caroline.ledger` (0-1) | `e4c2_line` ◆ | E5: who he calls at 6 a.m. (he has texted her before, or never has); E8 barn gate via `tack.bond`; S2 ledger pacing. **If `wesTexted`, the channel is two-way from here: he may answer a direct question; he still does not initiate** |
| `tackNora` / `tackKnowsThing`; `tack.bond` (2-8); `wes.exposure` (3-4) | `e4c3_sister` | E7 backfire; **E8: Tack takes the watch needs `tack.bond` ≥ 4** (this save: reachable on every road except left-line + deflect); E9 Veterans Day |
| `chicago` ∈ {her, reid, none}; `reid.radar` | `e4m3_chicago` | E5 tag: Reid's thank-you text reads warmer on `'reid'`; E6 stage-2 opening |
| `grahamKnowsJim` | `e4m4_graham` ◆ | E6: Graham's pitch to Jim at Homecoming arrives pre-researched; `kincaidInvests` |
| `floorKnowsLot`; `lot.odds` | `e4m5_survey` ◆ | E6: a JAC item; Zeta's paranoia; `caroline.trust` −1 when she reads it there; E7: who told the floor, when Drew is accused |
| `kaylee` ∈ {stayed, handed}; `brandi.read`; `sully.bond` | `e4c4_kaylee` | E5 (Dani says stay: her reason differs); E8 dock ("You held that kid for two hours" is in her breakup arithmetic on `'stayed'`); long game: "Uncle Wes" |
| **The doorway: C. Whitlock, in 9:41, out 9:43, host L. Zhou** | `lounge_kaylee` | **Canon on every road. Neither of them has said it.** E5-E6: she covers flawlessly; E7 porch fight: it is the one thing he can throw and the one thing she cannot deny (daylight rules: it has a time stamp and her signature). Leads §2.7: she lies by curation, never fabrication, so she can only not mention it |
| `daniKnowsDoorway`; `dani.trust` (1-12 → clamp 10) | `e4m9_audit` ◆ | E5/E6: Dani says one kind thing to Caroline's face; `caroline.trust` −1; E7: Dani on the sidewalk already has half of it |
| `daniMahler` ∈ {door, history, home}; "my grandfather's" (said to Dani) | `e4c5_mahler`; `dani_slow` | E7 JAC post: on `'door'` she isn't ambushed and waits for him; on `'home'` she reads it before he can say anything. The watch's provenance is now on the page: one person at IU knows; Caroline deduced "(not his)" and has never been told |
| Dani's January arithmetic; Ray's call-back, undecided | `dani_slow` | E6-E8: Warsaw's offer (second shift, two hours away, can't take it: still the room's proposal); FAFSA; the dock. **She has told Wes and nobody else** |
| `lincoln` ∈ {conditional, asked, silent}; `lincolnPledged`; `lambda.standing`; `brick.interest` | `e4c6_lincoln` ★ | E5 lineup; E9 (the Nikon behind Wes, or not); E10 (the Nikon's sale; Thanksgiving invitation) |
| `teo` ∈ {jim, plan, no}; `jimPaysTeo`; `teoPledged`; `fatherSon` | `e4c7_teo` ★ | E6 (Teo finds out, on `'jim'`; Jim's price: Wes tells him first or doesn't); E8 barn (Teo's voice if pledged); E9 (Teo in the Den, or on the sidewalk as the outside witness) |
| `isaiah.heart` ∈ {secret, jim, trainer, asked}; `wes.asks` (1-2); `wes.temperFloor` | `e4c8_isaiah` | E5 tryouts, resolved by this; E6 Hysteria (line or stands); E9 4 a.m. scare (armed on `'secret'`; on `'asked'` only if he broke his word about the echo, which he does not); E10 Nora's fourth option needs `wes.asks` ≥ 2 |
| `numbers` ∈ {told, kept, asked}; `lot` ∈ {off, on}; `rule4Pushed`; `caroline.trust` | `e4c9_numbers` ◆, `e4m7_record` | E6: a Fifth Paper post on `'on'`; E7: Drew accused (and on `'on'` Wes is the "person present"); E8: her JRD search (she starts from his fact, from nothing, or from a grudge); E7 fight ("Rule 4 nearly breaks" is a second offense on `rule4Pushed`) |
| `firstCorrection`; `e4q` ∈ {spike, wrong, withheld}; `otr.played` (3 or 4) | `porch_rail` | E10: which question is truest. "A city that lost" is off the record and is never quoted |
| `brickHeardIt` | `e4m10_brick` ◆ | E5: the lineup starts on Wes; E8: Brick turns to Sully sooner |
| R. Halloran in the Briscoe binder, Oct 5, 5:19 PM, host J. Park; the Monday audit; Jimmy's Jeep at the curb | `desk_audit` | **E6: page 41.** Dani knows the hand. She has seen a Grand Cherokee idle in that fire lane before |
| "Since August"; five copies of the August sheet | `tag_august` | E7 (Drew accused); E8 (Brick) |
| Kasia's Sidekick is dark | `cut_halftime` | E5: the loss |
| Whitney: north gate; "an appointment" look; kind to Reid | `cut_halftime`, `cut_fifth` | E6 album; E7 archive; S2. `whitney.interest` 3 |
| Plants #14, #11; #2 ×2 | cutaways | leads §10.7 ledger |
| Strickland watched Reid for four seconds, and Cole watching a porch | `cut_copenhagen`, `bid_night` | E5 (who he leaves in charge on Thursday); E7 (his line) |
| Juice's waitlist; Tanner swallowed a sentence; Sully said "I had a team once"; Naveen's footage | ensemble | E5 pharmacy; Pit Night; E7 |

**Era gauge check (bible §5.4).** After E4 this save can sit anywhere from bond 7 / trust 4 / tension 10 to bond 10 / trust 10 / tension 10. The season still carries "no kiss" in the writing.

---

## 6. WORD TARGETS

| Scene | Target | On path |
|---|---|---|
| cold_open | 600 | ✓ |
| grade_sheet | 1,200 | ✓ |
| porch_ask | 850 | ✓ |
| lot_clip | 1,100 | ✓ |
| va_line | 1,900 | ✓ |
| cut_copenhagen | 1,100 | ✓ |
| va_lot | 1,000 | ✓ |
| floor_friday | 950 | ✓ |
| cut_night | 1,200 | ✓ |
| exec_numbers | 900 | ✓ |
| brandi_curb | 800 | ✓ |
| jordan_sidewalk | 1,000 | ✓ |
| lounge_kaylee | 1,900 | ✓ |
| cut_halftime | 750 | ✓ |
| dani_slow | 2,500 | ✓ |
| cut_brunch | 850 | ✓ |
| sunday_curb | 800 | ✓ |
| teo_stairs | 600 | ✓ |
| teo_jim / teo_drew / teo_no | 650 / 600 / 450 | one |
| sunday_call | 1,500 | ✓ |
| porch_rail | 2,300 | ✓ |
| cut_fifth | 750 | ✓ |
| desk_audit | 800 | ✓ |
| bid_hall | 850 | ✓ |
| bid_lincoln_in / bid_lincoln_out | 450 / 500 | one |
| bid_night | 1,100 | ✓ |
| tag_august | 400 | ✓ |

**Fixed scenes:** 27,700. **Per path:** 28,600 (`teo_no` + `bid_lincoln_in`) to 28,850 (`teo_jim` + `bid_lincoln_out`), plus about 900 of inline option responses and conditional lines: **about 29,500 to 29,750.** Written across all branches: about 30,350 plus variants. On the "Ask" road `porch_rail` runs about 500 short; that is the cost of the choice and is not padded.
**Shares.** Wes/Caroline on the page: `grade_sheet`, `lot_clip`, `jordan_sidewalk`, the doorway, `porch_rail`, the look in `bid_night`, and the text thread: about 6,700 words (23%), plus about 3,900 of cutaways that carry her (`cut_night`, `cut_halftime`, `cut_brunch`, `cut_fifth`). Dani: about 4,900 across five scenes. Tack, Brandi and Kaylee: about 6,200. Floor and Isaiah: about 6,900. Caroline's girls in their own POV or decisions: about 2,400. The house and the lot: about 3,300.

---

## 7. ERA AND PHONE NOTES (Oct 1 - 5, 2009)

- **Skins.** `iphone3gs` (Wes, Lincoln, Rhett, Whitney, Jimmy; Cole 3G); `blackberry` (Caroline, Reid, Drew, Juice, Graham, Meredith, Big Tom plus a Nextel push-to-talk); `razr` (Dani, Tack, Bernie, Hannah, Sully, Brandi's flip; Ruth Ann's Tracfone falls back to it). Kasia's **Sidekick LX** is a dead object this episode: write the spinning screen, not a thread.
- **SMS only.** 160 characters; no receipts, no typing dots. **CORRECTIONS DESK thread this episode, in order:** Thu 4:31 PM (receipt/notice; none on `half:'lied'`) · Thu 11:58 PM (first goodnight) · **Fri ~11:50 AM "are you watching this??"** (plus her replies on `answered`/`left`) · Fri evening (only if `chicago:'her'`) · Sat 12:41 AM (second goodnight) · **Saturday night: nothing** · Mon 12:19 AM (porch) · Mon 11:58 PM. Every item carries `from`. **Wes initiates only via `e4m3_chicago` option one;** otherwise he answers a direct question or sends nothing.
- **BBM** exists only on Juice's Curve (D and R on his customers). Nobody uses it with Wes.
- **Facebook, fall 2009.** Statuses still read as "[Name] is…" by habit; walls, tags, likes, comments; no reactions, no hashtags. Friday: a wall of Chicago statuses. Sunday: Brandi's album (a point-and-shoot, uploaded from a motel business center†). Monday night: profile pictures change. **"In a relationship" is not touched** (E6). Wes and Caroline are still not Facebook friends.
- **The guest binder.** Paper, ruled, pen on a string: name, host, room, in, out. Hosts sign guests in and out at the desk. Weekly audit Mondays (Dani). It is a bit this week. Nobody takes a photo of a page.
- **Grades** posted on paper by the last four of a student ID. **Bids** are index cards in envelopes, walked over.
- **Twitter** does not appear. **No** iMessage, emoji (Juice types the words "juice box"), GroupMe, Instagram, Venmo ("I'll put gas in it" is a twenty on a dashboard), GPS on a phone (Tack reads a MapQuest printout), Uber, "ghosted," "vibe," "toxic."
- **Radio/TV.** WIBC in a parking garage; a waiting-room television; the caged lounge TV; a truck radio in Chicago. Rio is announced a little before 1 p.m. Eastern.
- **Clothes and objects.** Tack's cap comes off twice (Kaylee; the curb): track it. Caroline: wax jacket Thu-Sat; **a camel coat Sunday and Monday** (new; her mother brought it; one clause in `cut_brunch`); pearls on in every scene this episode. Dani: the lanyard comes off once, by his hand, and goes on a bedpost. Herman B's tie is Jim's on Monday. Reid: white oxford Saturday, blazer Sunday. The watch: on, always; wound twice on the page.

---

## 8. NEEDLE-DROPS (all released by the date used)

| Scene | Song | Released | Use |
|---|---|---|---|
| porch_ask | "Guitars, Cadillacs," Dwight Yoakam | 1986 | The bunker window |
| va_line, va_lot | **"I and Love and You," The Avett Brothers** | album Sep 29, 2009 | SR 37, both directions; Tack puts it back on himself |
| va_line | "A Thousand Miles from Nowhere," Dwight Yoakam | 1993 | Ten seconds, hummed |
| cut_copenhagen | "Sweet Home Chicago" · "Run This Town," Jay-Z | standard (Blues Brothers, 1980) · 2009 | A joke shut off mid-chorus · the Dex |
| floor_friday | "For Whom the Bell Tolls," Metallica · "Whatcha Say," Jason Derulo | 1984 (in the film) · 2009 | Lobby doors · a car |
| brandi_curb, jordan_sidewalk | "Hang On Sloopy" · "Party in the U.S.A." | 1965 · Aug 2009 | Scarlet tailgates · Kaylee knows it entire |
| lounge_kaylee | **"Fireflies," Owl City** | single, July 2009 | Seven times; the lightning bug song |
| dani_slow | "Whatcha Say" (wall) · "Tougher Than the Rest," Springsteen | 2009 · 1987 | Kristen's bass · four bars, hummed |
| cut_brunch | "Autumn Leaves" | standard | A hotel pianist |
| sunday_curb | "Youngstown," Springsteen | 1995 | Colin's window |
| cut_fifth | Kenny Chesney (unspecified) | — | A borrowed Tahoe |
| bid_hall | "Party in the U.S.A." | 2009 | Sully's room |
| bid_night | "Lisztomania," Phoenix · "Chicken Fried," Zac Brown Band | 2009 · 2008 | Two porches that do not blend |
| cut_night, porch_rail, tag_august | none | — | An ice machine; a mallet; a watch |

**Held, do not use:** "Down" as a set piece (E5), "Need You Now" (E5, E8), "Skinny Love" (E6), "Bad Romance" (E7), "Empire State of Mind" as a street song (E9, E10), "Use Somebody" (spent in E3; not on this porch).

---

## 9. REAL-WORLD CALENDAR

| Date | Event | Status | Use |
|---|---|---|---|
| Thu Oct 1 | First hard-cold morning of the fall | plausible (a CoCoRaHS first-frost note; station uncertain) | "First cold morning"; never "frost" |
| Thu Oct 1 | A late-night host's on-air statement about an extortion attempt | **recall only; verify date and substance** | One text, with a fallback written. He is never named on the page |
| Thu Oct 1 or Fri Oct 2 | VA begins on-the-spot emergency advances, up to $3,000, at its 57 regional offices; photo ID and class schedule; later recouped from benefits | verified (VA, Army, Air Force, MPR releases); **start day differs by source** | `va_line`: "the first Friday." No staff characterized |
| Fri Oct 2 | September jobs report: unemployment 9.8% | recall, high confidence; **verify figure** | A TV crawl; Dani's line |
| Fri Oct 2 | IOC session, Copenhagen: Chicago out in round one with 18 votes (Madrid 28, Rio 26, Tokyo 22); Rio beats Madrid 66-32. The President and First Lady had flown in to present | verified (`s1_factcheck`; ABC7, CBS, NBC, NPR) ; **clock time of the elimination unverified** ("a little before noon Eastern") | `va_line`, `cut_copenhagen`. One sentence of the announcement quoted |
| Fri Oct 2 | *Zombieland* opens | verified (research) | `floor_friday`; "the mall" |
| Fri Oct 2 | T-Mobile Sidekick data outage begins; loss announced about Oct 10 | verified | `cut_halftime`: dark screen only |
| Sat Oct 3 | Ohio State 33, IU 14, Memorial Stadium, 7 p.m.; **not Homecoming** | verified (`s1_factcheck`) | Score, kickoff, scarlet. No plays, no players |
| Sun Oct 4 | (No anchor.) Tudor Room Sunday brunch at the IMU | plausible; **2009 service unverified** | `cut_brunch` |
| Mon Oct 5 | Fraternity bids go out | **unverified** (recruitment ran Sep 11 to about Oct 11) | By hand; no IFC event named |
| Early Oct | H1N1 vaccine "expected this month" | **unverified locally** | One brief, generic |
| ~Oct 12 | Walk-on tryouts | **unverified** | "A week from Monday, maybe" |

**Real people.** On a television only: the IOC president (unnamed in POV; one sentence quoted); the President (present in Copenhagen; no words). Indirectly: a late-night host (unnamed, one text, verify or cut). **No invented conduct for any of them.** No VA employee, IU coach, trainer, physician, IFC officer or football player is a character or is named. Halloran Development, ZX Housing Corp., the South Side parcel, Whitlock, Pruitt & Co. and Ashford-Blanton are fictional; no real site or firm is implied.

---

## 10. PLANTS [SEALED]

| # | Plant | Scene | How it reads on the surface |
|---|---|---|---|
| **14** (new) | "To my girls." Then, smoothly: "To my girl." Meredith turns her ring a quarter-turn | `cut_brunch` beat 5 (Ruth Ann POV) | A charming man misspeaks; a wife fidgets. The player has "A sister. Older. We're not close" |
| **11** (new) | Mon Oct 5: unreachable for an hour; back immaculate; "My hair." | `cut_fifth` (Reid POV) | A hair appointment. Reid files it under "first Monday" |
| 2 (recurrence ×3) | "Down here." A first-floor guest room. The rail on Monday; she goes left | `cut_night` 3; `bid_night` 7 | A preference; propriety |
| 4 (non-use) | The black notebook stays in the bag in every scene; the spiral pad comes out once, for work | `grade_sheet`, `porch_rail` | A reporter |
| 1 (use) | Night four | `porch_rail` | The game, with her feet up |
| (texture) | She stops reading names under a 2004 golf photograph | `cut_night` 5 | Her mind wandering during sex. **Not a ledger plant; no name, no reason, half a line. If any draft makes it legible, cut it** |

**Budget (leads §10.7, bible §8.3):** two new plants (#14, #11). Compliant.
**Not in this episode, on any path:** #6 (nobody remarks that she never apologizes; "That was unkind of me" does not recur and "You've nothing to be sorry for" is said by her to Reid, about him), #10 (Sean is not in town and is not mentioned by anyone; the trophy case is "his brother's" in Reid's POV once, no name), #12, #13, #15-#20. No one says "Bird," "Frankie," "Frances," "Mrs. Carrow," or "the Library." Zeta's second floor is not described. The 5th is not called the 5th by any character. Sat Sep 5 is not referred to.
**Ledger entries to log in leads §10.7 when written:** #14 → s1e04 `cut_brunch`; #11 → s1e04 `cut_fifth`; #2 → s1e04 `cut_night`, `bid_night`.
**Mystery clues delivered (bible §2.5, E4):** Copenhagen on Reid's face ✓ · Drew's numbers ✓ · "since August" ✓ · plus: the weekly audit; Reid's hand in the binder; a Grand Cherokee idling at Briscoe with a driver who won't come in; Trip and the Dex; "Renner"; Strickland watching Cole watch a porch.

---

## 11. AUDIT CHECKLIST FOR THIS EPISODE

**Continuity with the save**
- [ ] Read at least once each: `tack:'food'`, `warsaw:'dad'`, `daniDefined:'yes'`, `surveyorCard`, `blogComment`/`knowsBlog`, `rule4:'plain'`, `rule8:'no'` (armed, unpaid), `sawRail`, `rebounds`, `seminar`, `noraRingtoneKept`, `wesCorrection`, `whitneyFriend`, `pokerNight`, the E1 Concede.
- [ ] `hasDesk` set on every road; the Push-road paragraph in `lot_clip` and its `previously` line exist and nothing else in E4 depends on `numbersSwapped`.
- [ ] Wes initiates a text to her only through `e4m3_chicago`. Reid never gets Wes's number and never gives his.
- [ ] `caroline.*` and `dani.*` never exceed 10; `otr.played` is 4, or 3 on the "Ask" road.
- [ ] Dani's mother is not named (cast bible says Denise; the E3 digest's "Gina" is the sister). Dani's roommate is a clause. Hannah is "since sophomore fall" if dated at all.
- [ ] Kyle's club-baseball thread and Ray's card are left where they were; Ray's call-back is reported and undecided.

**Wes and Caroline**
- [ ] Five meetings and a thread. **No touch** in any, sleeves included. Feet share a rail at eighteen inches.
- [ ] **Exactly one leak:** the doorway, 9:41 to 9:43, wordless. She cannot deny it (binder, signature, times). He does not call it out on any road; the option is present and locked with its hint. She covers perfectly in every other scene and does not mention Dani once in the episode.
- [ ] She is never unkind to or about Dani.
- [ ] Every Wes/Caroline scene has a laugh. One honk from his POV (`porch_rail`, strangled); one in `cut_brunch`.
- [ ] "Kincaid," never "Wes." No "sorry." "Obviously" at most once.
- [ ] Rule four: broken only on the "Ask" option, and it ends the night. Statements are not questions; she uses the gap Thursday, he names it Sunday.
- [ ] Goodnight corrections Thu, Fri, Sun, Mon; **none Saturday.** No off-the-record content is quoted in a text, a `log` string or daylight dialogue.
- [ ] Trust has at least four live ways to fall and each is reachable.

**Intimacy**
- [ ] `dani_slow`: dramatized door to door; heat 4; plain words; no summary as primary intimacy; no permission ritual; ages anchored; watch on; she cries one second and denies it; "Don't be nice to me like that. I'll start expecting it."; jokes before and after, four silent minutes between. It scares **her.**
- [ ] He does not explain the hand or the Mahler thing; he does not tell her he wants to teach; "my grandfather's" and nothing more.
- [ ] `cut_night`: heat 4; Reid 20, Caroline 18; consensual, joyless, nothing against her will, no force; the camera on her; the drug unnamed; nothing explains the first floor.
- [ ] Kaylee (4), Nora (16), Teddy (11) are nowhere near any sexual framing; Kaylee leaves the building an hour before `dani_slow`.

**Temper**
- [ ] Tells 1 and 2 on the sidewalk, in order, and a job stops it. Tell 1 on bid night. No violence. Watch on in every scene.

**Ensemble**
- [ ] Tack asks, waits, tells, eats in front of people, and loses his cap twice. Brandi is fair. Kaylee gets a beat with every floor member present.
- [ ] Isaiah's four roads each end on the prayer and each is wrong differently. Wes never has a diagnosis.
- [ ] Juice, Tanner, Sully, Teo, Lincoln, Naveen each have a want, a beat and a changed state by Monday night. Bernie, Kasia, Ruth Ann and Whitney each have a scene from inside or a decision of her own. Whitney and Wes: one exchange about a grade; nothing else.
- [ ] Reid is likable in every scene he is in, Friday included.

**Sealed and safety**
- [ ] Two new plants only; neither explained; ledger updated. Nothing from leads §10 in `previously`, hints, logs, dossiers or the end summary.
- [ ] No real person does or says anything beyond the public record; unverified items are either confirmed or written around as flagged in §9.
- [ ] `validate_ep.js`: 0 errors, 0 warnings, canon-save path and every fork combination (2 × 3 = 6, times the "Ask" short road).
