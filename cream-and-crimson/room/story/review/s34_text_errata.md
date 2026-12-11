# S3-S4 TEXT ERRATA: applied and discarded (writers-only; SEALED items tagged)

Source: section 4 of every `review/s3e*_fresh.md` and `review/s4e*_fresh.md`. Each erratum was checked against the earlier episode drafts, the ledger and DECISIONS. Confirmed ones got a minimal text change in `drafts/<ep>/<scene>.js` (no choice ids, option order, tags, fx, flags, gotos or scene ids changed; three fixes are split into `if` blocks on existing canon flags so the non-canon roads keep their own text). Each changed episode was re-checked (check_part), re-assembled and validated (ERRORS (0)).

Pre-step: two drafts had drifted from the shipped episode files (hand patches made to game/episodes only). They were synced to the shipped text before any errata work, so re-assembly keeps those patches: `s3e07/macaroni` 'Matteo' -> 'Mateo' (text and maitreName flag value, matching the shipped file); `s4e02/kelseys_day` Butler exchange ('He says he got it from you.' / 'He did. Wednesday. I have *witnesses.*' / 'He says he's citing his sources.').

Open items for the showrunner / ledger editors: (1) Briscoe north-stair geography (which flight and step is the call step, where the penny is): S3E10 TE-1 and S4E03 TE-3 left unfixed pending a ruling; (2) Teddy's birthday (S4E11 TE-3); (3) [SEALED] the lions postcard, posted vs held (S4E12 E5); (4) Drew's 'Third Street' (S4E11 TE-2); (5) S3E07 TE-4 'alone at this university'; (6) ledger-only corrections noted below (Whitney's notebook; 'As friends do.' date; the Lambda Nu cook; Caroline's hand is slanted, never upright).

## S3E01

### Applied

- **cold_open** - Every Sully text in the episode lands at 5:15 AM (fixed time, ledger); the number climbs, the clock does not.
  - OLD: `a little earlier each day as if the number were walking toward something and getting there sooner.`
  - NEW: `a number higher each day, as if it were walking toward something and getting there sooner.`
- **cut_pin** - On the canon path (e1c2 'The source did not count.') the desk replied at 10:58 AM, so her Sent Items at 11:32 must show it. Branch kept for 'Put the phone back'.
  - OLD: `{ t: 'beat', text: "*Sent Items. 10:52 AM. 10:52 AM. 10:52 AM. 10:52 AM.*" },`
  - NEW:

```
{ t: 'if', cond: "f.handCount === 'none'", then: [
      { t: 'beat', text: "*Sent Items. 10:52 AM. 10:52 AM. 10:52 AM. 10:52 AM.*" }
    ], else: [
      { t: 'beat', text: "*Sent Items. 10:58 AM. 10:52 AM. 10:52 AM. 10:52 AM. 10:52 AM.*" }
    ] },
```
- **lowell_form** - Canon KEEP IT (immyBook): Wes shut the Morrow on its transfer and took it from Collins at 6:30 AM, so 'Wherever the book was' was either-or residue of the hand-back branch. Split by flag.
  - OLD: `There was nothing under it but a pen cap. Wherever the book was this morning, the bus transfer was in it, at 412, where it belonged." },`
  - NEW:

```
There was nothing under it but a pen cap." },
    { t: 'if', cond: "f.immyBook", then: [
      { t: 'p', text: "He knew where the book was this morning. It was shut on its transfer, at 412, where it belonged." }
    ], else: [
      { t: 'p', text: "The book was on a desk in Collins this morning, open at 412, with the bus transfer in it where it belonged." }
    ] },
```
- **couch_rings** - Same Monday at 11:08 AM he put the phone 'on the side the card was on'; the laminated card lives in the inside-left pocket (ledger).
  - OLD: `At 5:41 the phone went in Wes’s coat, on the right.`
  - NEW: `At 5:41 the phone went in Wes’s coat, on the left.`

### Discarded

- E3 collins_cousins, Immy 'You built your whole Monday on that': Immy's argumentative framing (his Smolensk case rests on the sleigh paragraph's hindsight whether or not he cited p.412); Wes answers 'It's his own words.' Not a contradiction.
- E5 reid_jordan 'With the roommate': hearsay of a cover story; the narration flags it ('wrong in one particular and kind in all the others'). Intentional.

## S3E02

### Applied

- **late_minute** - Call began 12:31 and ran 21:48, so the line falls at about 12:52; 'a quarter to' also fights Wes's 'eight minutes'.
  - OLD: `“That will do. The desk has curfew at one and it is a quarter to.”`
  - NEW: `“That will do. The desk has curfew at one and it is nearly the hour.”`
- **late_minute** - 4N-12 is bunked: Wes has the top bunk, 28 inches to the tile (ledger L105); he cannot sit on its edge to take boots off.
  - OLD: `Wes got his boots off in the dark and sat on the edge of the bed with his coat still on.`
  - NEW: `Wes got his boots off in the dark on the desk chair and sat there a minute with his coat still on.`
- **dock_monday** - Bunk beds in 4N-12 (ledger L105).
  - OLD: `Isaiah was face down on the far bed with one arm hanging off it`
  - NEW: `Isaiah was face down on the bottom bunk with one arm hanging off it`
- **dock_monday** - Bunk beds in 4N-12 (ledger L105).
  - OLD: `He took his shoes off sitting on the edge of his own bed. It was made. It had been made since Sunday morning, and it looked at him as if it had waited up.`
  - NEW: `He took his shoes off sitting in the desk chair, under his own bunk. The bed above him was made. It had been made since Sunday morning, and it looked down at him as if it had waited up.`
- **floor_holiday** - Bunk beds in 4N-12 (ledger L105).
  - OLD: `in a room with the blind down and nobody in the other bed.`
  - NEW: `in a room with the blind down and nobody in the bunk below.`
- **exchange_stairs** - Biscuit is the hamster (the boy addresses it as Biscuit; ledger); the same paragraph had Biscuit tired, talking and at the dentist.
  - OLD: `Then Biscuit got tired a lot. Biscuit goes, ‘Can Miss Kelsey listen today? She won’t look.’ And then one day Biscuit was at the dentist.`
  - NEW: `Then the boy got tired a lot. He goes, ‘Can Miss Kelsey listen today? She won’t look.’ And then one day he was at the dentist.`
- **lambda_walk** - Wes-POV knowledge leak: he has not seen the list; the round hand and the missing tick belong to the tag_clipboard cutaway and Caroline's later call.
  - OLD: `There was a list at that door tonight with his name on it, in somebody’s round hand, and a man who had meant it when he put it there. He did not look over.`
  - NEW: `Reid had said there would be a list at that door tonight, with his name on it. He did not look over.`

## S3E03

### Applied

- **statement_call** - On the page Kelsey (elementary ed) did the thumb check; Ruth Ann (nursing) looked from the sideline ('I looked from here').
  - OLD: `“By a nursing student. On the court. She used her thumb.”`
  - NEW: `“By a nursing student, from the sideline. The captain used her thumb.”`
- **bunker_jets** - Wednesday's rule: 'The source has no page and needs none; he has a watch.'
  - OLD: `while he held the page and examined her on it.`
  - NEW: `while he held the watch and listened for holes.`
- **floor_telethon** - S3E02 floor_holiday (Mon Jan 18) describes the board, strokes and Teo's bracket with no can; it cannot date from the week before.
  - OLD: `since the week before, a coffee can`
  - NEW: `since Tuesday, a coffee can`

### Discarded

- 2 sly_dog 'The roommate's there': same cover story as S3E01 E5, repeated by Reid. Intentional.
- 4 sunday_staircase 'has one line in it': the entry 'Arnett, Kelsey. Franklin. Thanks doors.' is one line. Plausible.
- 5 front_door 'the second time that day': dawn entry (dock_minute, front doors) and 4:02 PM; the 12:05 mailroom trip starts indoors. Correct as written.
- 7 'Telephone' on Jan 20, 2010: album track on The Fame Monster (Nov 2009); the draft treats it as an album track. Not an anachronism.
- 8 Wells 2005 president: no contradiction (note stays [SEALED]-adjacent).

## S3E04

### Applied

- **bank_sunday** - The arrears were owed Sunday Jan 31 (bank_saturday 'it owed it tomorrow'); a Monday 9 AM postmark is Feb 1, and there is no Sunday counter.
  - OLD: `The post office on Kirkwood opened at nine. He meant to be on its step when it did, so that it would be postmarked the day it was owed.`
  - NEW: `The post office on Kirkwood had a machine in its lobby that dated a receipt at any hour. He meant to stand at it before midnight, so that it would be postmarked the day it was owed.`
- **sunday_home** - Same scene: 'seven mornings running'; Wes to Caroline: 'a week ago'.
  - OLD: `On my arm. For like four days.`
  - NEW: `On my arm. For like a week.`
- **cole_gym** - Isaiah has no source on Grant Mahler [SEALED: April 2008]; he can read the Carmel lacrosse shirt through the glass.
  - OLD: `“That the brother’s brother?”`
  - NEW: `“That somebody from home?”`
- **wells_three** - Lincoln coined 'On the card I am a chair' in S3E03 wells_two; made a visible callback instead of a repeat-as-new.
  - OLD: `“On the card he is two letters,” Lincoln said. “I am a chair.”`
  - NEW: `“On the card he is two letters,” Lincoln said. “I remain a chair.”`

### Discarded

- T3 seminar_due Immy 'Would I like her?': written deliberately off immySaid 'like' (part header); she is re-asking for confirmation after a week, and 'Damn.' lands on it. Not a forgotten bit.
- T5, T8-T12: recorded by the reader as no-change items.
- T7 wells_three 'Twenty': referent exists on the page (Caroline: 'I was behind you at nineteen houses... I counted.'; log 'Nineteen doors, and one more.'). Not an error.

## S3E05

### Applied

- **cut_nineteen** - At 11:20 PM Wed he is in the Teter loft (Kelsey 10:35 'Come up'; teter_calls 12:05 AM); the free window is the evening before the 9:40 match.
  - OLD:

```
{ t: 'card', kind: 'time', text: "11:20 PM" },
      { t: 'p', text: "That night he took
```
  - NEW:

```
{ t: 'card', kind: 'time', text: "7:30 PM" },
      { t: 'p', text: "That evening he took
```
- **cut_nineteen** - PRINT road: the 1984 inch stays flat in the back of the Morrow (house_box, ids_counter), not on the corkboard.
  - OLD: `He pinned it to the corkboard next to the other one. Two boxes, twenty-six years apart, the same inch.`
  - NEW: `He pinned it to the corkboard. The other one stayed flat at the back of the Morrow. Two boxes, twenty-six years apart, the same inch, one on a wall and one in a book.`
- **wells_four** - S3E04 wells_three: Kelsey sat as the fourth (Lincoln minuted 'Guest. Arnett, K.').
  - OLD: `There were four of them at the table, which had never happened, and the table did not know what to do about it.`
  - NEW: `There were four of them at the table, which had happened once before, with a guest, and the table did not know what to do about it.`
- **persimmon_night** - No Kelsey scene on Tue Feb 2; the precedent is Tue Jan 26 (teter_exclusive).
  - OLD: `And then your mouth, like Tuesday. I’ll drive.`
  - NEW: `And then your mouth, like that Tuesday. I’ll drive.`

### Discarded

- TE4 persimmon_night 'his name, twice': Kelsey says 'Wes' in S3E03-E06 (forest_lobby, arnett_game, union_bit); no rule makes the Feb 14 'Wes' her first. Not a contradiction.
- TE6 teter_calls 'nineteen and four minutes late': cryptic but no fact it contradicts; low confidence. Left.
- TE7-TE12: reader's no-change items.

## S3E06

### Applied

- **pledge_back** - S3E02 cold_open: Strand read 'Kincaid. Tables.' aloud once in January.
  - OLD: `and he had skipped the K every time, because the K was not his to read.`
  - NEW: `and he had skipped the K every time but once, in January, when it had got out of him and been entered as tables; the K was not his to read.`
- **teter_jersey** - In the pew (Sun 9 AM) he could only have thought of Friday, her first time; the second time is this scene.
  - OLD: `He had thought it in a pew, and here it was a fact about a body, hers, moving on his.`
  - NEW: `He had thought the first half of it in a pew, and here was the second, a fact about a body, hers, moving on his.`
- **union_nine** - Tuesday's match had two games ('Two-oh'); there was no fourth game.
  - OLD: `“Ruth Ann gave me last night’s fourth game point by point.`
  - NEW: `“Ruth Ann gave me last night’s match point by point.`

### Discarded

- 4 desk_tuesday 'one time over a binder': page is right; ledger wording only.
- 5, 7, 9, 12, 13: reader's no-change items.
- 6 ribbon_bus 'first night in four': Sun/Mon/Tue at Teter, Wed his own bed; Sat he was in his own bed (Kelsey slept in hers before church). 'First in four' holds.
- 8 'American Honey' (Feb 7, 2010): released to country radio January 2010; plausible. Noted for the S5 period pass only.
- 10 monday_floor 'That night's call... ten past twelve': a call after midnight is still 'that night'. Not an error.
- 11 'the 8': Wes's co-rec jersey number (Kelsey put him in number eight). Not a contradiction.

## S3E07

### Applied

- **cold_open** - Caroline (and Immy) punctuate every text; Lindsay's mark is lowercase texts with periods (ledger L625).
  - OLD: `Lindsay Arnett was the only person he knew under thirty who punctuated a text.`
  - NEW: `Lindsay Arnett was the only person he knew who put a period on a lowercase text.`
- **item_1157** - The snow has only just started (same scene; tag_rose); also removes an either-or construction.
  - OLD: `It was under an inch of snow by now, or it was not.`
  - NEW: `It had been under the wiper in the cold since twenty-five past six.`
- **sully_one** - The tally is wrong (Thursday's number was forty-five; texts began at 'ten' on Jan 7); dropped the count.
  - OLD: `Wes had taken forty-four of them,`
  - NEW: `Wes had taken every one of them,`

### Discarded

- TE4 desk_thursday 'alone at this university': whether Caroline knows that Dani/Hannah hold the outline is not established; cannot prove false. Showrunner to rule if wanted.
- TE5-TE9: reader's no-change items (TE6/TE8 are SERIES_CANON/ledger matters).

## S3E08

### Applied

- **desk_tuesday** - Kelsey's bed is the loft over the desk (SERIES_CANON; every other Teter scene).
  - OLD: `cross-legged on the bottom bunk, while Bree read the clues aloud from the top one`
  - NEW: `cross-legged up on the loft, while Bree read the clues aloud from her own bed`
- **porch_dawn** - brother_kincaid the night before: he lay down under somebody's fleece blanket.
  - OLD: `He had slept on the couch off the kitchen under his own coat and woken at six with the pin in his chest.`
  - NEW: `He had slept on the couch off the kitchen under somebody’s fleece blanket and woken at six with the pin still on the coat across the chair.`
- **examination** - On the canon path (e8m3 = plate) Brick has not risen yet; 'again' was canal-branch residue.
  - OLD: `Colin was about to put it when Brick stood up again, by the window, very straight.`
  - NEW: `Colin was about to put it when Brick stood up, by the window, very straight.`
- **wells_stair** - Her gloves were off on the step and nothing puts them back on.
  - OLD: `with the bag on her shoulder and one gloved hand on the rail,`
  - NEW: `with the bag on her shoulder and one bare hand on the rail,`
- **initiation** - Canon S3E02 (e2c7 Stay): Wes heard the January Latin from the far end of the porch rail by the bunker steps, through the bay window; the bunker, the chili and the game came after, at 8:10 PM. Split by initWatched so other roads keep their text.
  - OLD: `{ t: 'p', text: "Then the room sang. It sang in Latin, all of it at once out of the dark, low, thirty men who could not sing doing it anyway, and badly, and as one. He had heard it before. He had heard it in January, through a floor, from a bunker, with a bowl of chili on his knees and a football game with the sound down, while two other men went up the stairs he had just come up. He had sat outside it then. He stood inside it now and did not know the words, and nobody expected him to, and he found that it did not matter in the least." },`
  - NEW:

```
{ t: 'if', cond: "f.initWatched === 'stayed'", then: [
      { t: 'p', text: "Then the room sang. It sang in Latin, all of it at once out of the dark, low, thirty men who could not sing doing it anyway, and badly, and as one. He had heard it before. He had heard it in January, from the far end of the porch rail, in the cold, through the bay window, while two other men went up the stairs he had just come up. He had sat outside it then. He stood inside it now and did not know the words, and nobody expected him to, and he found that it did not matter in the least." }
    ], else: [
      { t: 'p', text: "Then the room sang. It sang in Latin, all of it at once out of the dark, low, thirty men who could not sing doing it anyway, and badly, and as one. He had heard it before. He had heard it in January, through a floor, from a bunker, with a bowl of chili on his knees and a football game with the sound down, while two other men went up the stairs he had just come up. He had sat outside it then. He stood inside it now and did not know the words, and nobody expected him to, and he found that it did not matter in the least." }
    ] },
```

### Discarded

- 5 motto ambiguity: speculative; no page contradiction.
- 7 tag_strickland 'singing': Strickland's view from across the street of a lit kitchen; nothing on the page rules out singing. Left.
- 8 'television nobody could get to work' vs the always-on TV room: can be two rooms. Low priority; left.

## S3E09

### Applied

- **south** - S3E04 'Leave the lamp. I'm going to want to see this.'; the lamp has been on many times.
  - OLD: `She turned it to low. It was the first time she had wanted the lamp, and it was for the plate. She wanted to see the plate go in right.`
  - NEW: `She turned it to low. She wanted to see the plate go in right.`
- **garage_level** - S2E05 garage_mon (True branch, canon): 'No. You know the daughter.' / 'From the study group.' / Wes repeated it. He never said he didn't know her.
  - OLD: `and in December Wes had said he didn’t.`
  - NEW: `and in December Wes had let his father answer it for him: *From the study group.*`
- **thursday_floor** - Present: Wes, Naveen, Lincoln, Trevor (Teo at the house, Sully asleep, Isaiah on TV).
  - OLD: `There were five of them in the lounge`
  - NEW: `There were four of them in the lounge`
- **gold_medal** - Lincoln is the team's manager (shirt #11); the question is about Kelsey, the captain.
  - OLD: `Report: did the quorum’s manager make a good impression.`
  - NEW: `Report: did the quorum’s captain make a good impression.`

### Discarded

- TE5 hall_43 'you're not from the Midwest': Wes's paraphrase of Bree; Caroline's reply ('The desk is from the Midwest...') depends on it. Plausible variation; changing it breaks her line.
- TE6 envelope 'in his coat': the coats are on Maggie's bed on the same floor. Not a contradiction.
- TE7 trousers vs jeans: different scenes, hours apart; he can have changed.

## S3E10

### Applied

- **hannah_tree** - The Morrow is the 1935 hardback, blue cloth gone gray (S2E04+); Wes's paperback stayed with Immy.
  - OLD: `a paperback came half out of the pocket, a library discard with a green spine and a bus transfer sticking out of it for a bookmark.`
  - NEW: `a book came half out of the pocket, a library discard in blue cloth gone gray, with a bus transfer sticking out of it for a bookmark.`

### Discarded

- TE-1 north-stair position (desk_open/midnight 'between three and four' vs cold_open 'between four and five'): S3E01-S3E09 consistently put the call step (the step with the penny) 'between three and four' (back_door, wells_three, dock_monday, rule_four), while the ledger C21 says 'third step of the flight toward five' and S4E03 uses the first step toward five. The geography itself is unsettled across the series; not fixed here. NEEDS A LEDGER RULING (which flight, which step, where the penny is) before any text pass.
- TE-3 desk_open 'Mr. Jenkins has no dignity left': Wes's wry relay five days after Hannah's account; plausible variation.
- TE-4 midnight bleed instruction: Caroline's 'The desk has been told it can be bled. The desk would like to know by whom.' already signals she was told (Thursday, unspoken); the repeated 'A quarter turn.' is confirmation, not a forgotten bit. Intentional subtext.
- TE-5 practicum 'room nine': possibly an intended echo of Miss Arnett, room nine; reader marks fix as optional. Left.
- TE-6 to TE-9: reader's no-change items.

## S4E01

### Applied

- **the_window** - krho_week: 'On Sunday afternoon somebody had painted it out.'
  - OLD: `It has been painted over since Saturday,`
  - NEW: `It has been painted over since Sunday,`
- **wednesday_table** - krho_week: a painted sign-out board with a grease pencil, not a book.
  - OLD: `where there was a book by the door with a column for the time back.`
  - NEW: `where there was a board by the door with a column for the time back.`
- **the_window** - The Wednesday Table with guests began Feb 10 (S3E06).
  - OLD: `every Wednesday since September.`
  - NEW: `every Wednesday since February.`
- **cold_open** - S3E10: the mug is on the fourth hook, beside the scarf, and was presented to Lincoln in front of the house.
  - OLD: `The mug that said LINCOLN was hung by its handle on the end one, where Tack had hung it last night for somebody to find.`
  - NEW: `The mug that said LINCOLN hung by its handle on the fourth one, where Tack had put it last night so Lincoln would see it coming in.`
- **krho_week** - Caroline's hand is small and slanted (S1E01 onward; S3E01; S4E01 whitney_read).
  - OLD: `small and upright and in no doubt about anything.`
  - NEW: `small and slanted and in no doubt about anything.`
- **krho_week** - Caroline's hand is small and slanted.
  - OLD: `at the last line, in the small upright hand,`
  - NEW: `at the last line, in the small slanted hand,`
- **goodbye_hug** - Teo's earlier apology is on the not-chosen Laugh/Defend branches (canon m9 Hand).
  - OLD: `Teo had apologized again for nothing,`
  - NEW: `Teo had apologized for nothing,`

### Discarded

- TE-5, TE-6, TE-10, TE-11: reader's no-change items.
- TE-8 whitney_read 'notebook' vs ledger 'legal pad': text is canon; ledger fix only (other editors).

## S4E02

### Applied

- **robbed** - cold_open: a truck stop after the 5:52 pull-out, Razr reading 5:58 Central; not a gas station at four-something.
  - OLD: `He remembered Kentucky, a gas station at four-something in the morning near Elizabethtown, Sully holding up his Razr in the dark,`
  - NEW: `He remembered Kentucky, a truck stop in the last of the dark, Sully holding up his Razr,`
- **alabama** - Canon aux = Sully's queue (Teo announced it as his); the song came at a quarter to five on every road.
  - OLD: `He picked Rhett’s playlist to keep the peace, so Rhett sang ‘Party in the U.S.A.’ at five in the morning outside Columbus, Indiana.`
  - NEW: `He said he picked the music, to keep the peace, and Rhett sang ‘Party in the U.S.A.’ at a quarter to five outside Columbus, Indiana.`
- **whos_that** - Kelsey learned and used 'the Desk' in S4E01 ('Bye, Desk! Girls' night!').
  - OLD: `“Is that what we’re *calling* her? Okay.”`
  - NEW: `“The *Desk!*”`
- **first_night** - the_condo 5:40 PM: 'a lime-green cover-up over the navy suit'; yellow is the later suit.
  - OLD: `The bikini was yellow. It had been yellow since four o’clock and he had been looking at it since four o’clock through a balcony door and across a kitchen and on a staircase in front of four brothers,`
  - NEW: `The bikini was navy. It had been navy since twenty to six, under a cover-up, on a staircase in front of four brothers, and he had been looking at the edge of the cover-up ever since,`
- **first_night** - Saturday night precedes any beach; only the Civic-window cheek is pink (the_condo). First sun is Sunday.
  - OLD: `The burn across her collarbones and the tops of her thighs, and the pale bikini shapes against it like something cut out of paper.`
  - NEW: `The pink along her left cheek where the Civic’s window had been, and the rest of her the pale of an Indiana March.`
- **first_night** - No sunburn yet on Saturday night.
  - OLD: `the white lines where the bikini had been and the red everywhere it hadn’t,`
  - NEW: `the pale of her back with the red marks of the bikini ties across it,`
- **st_patricks** - green: Wes got one small neat shamrock on his left cheek; the stripes were Teo's.
  - OLD: `the stripe on each cheekbone, the one across his forehead, the shamrock Callie had put on the side of his neck as a surprise.`
  - NEW: `the small neat shamrock on his left cheek, and the smudge along his jaw where he had wiped at his own face.`
- **corrections** - Teo wore stripes 'like a halfback' (green).
  - OLD: `with the shamrock still on his cheek, faded to a bruise,`
  - NEW: `with a stripe still on each cheekbone, faded to a bruise,`
- **corrections** - S3E10: the first page carries Caroline's inscription.
  - OLD: `He opened it to the first page, which was blank, as all of them were. He clicked the pen.`
  - NEW: `He opened it to the first page, which said *Vol. 1. For the record.* in her blue ink and nothing under it. He clicked the pen.`
- **corrections** - S3E10: the first page carries Caroline's inscription (non-canon branch kept consistent).
  - OLD: `He opened it to the first page, which was blank, as all of them were, and held the pen over it, clicked, for a while.`
  - NEW: `He opened it to the first page, which said *Vol. 1. For the record.* in her blue ink and nothing under it, and held the pen over it, clicked, for a while.`
- **first_night** - A top-spiral reporter's notebook has no spine (S3E10).
  - OLD: `beside his notebook with *Vol. 1.* on the spine.`
  - NEW: `beside his notebook, *Vol. 1.*`
- **the_pier** - No spine; Kelsey read the first page at the party (giftOpen 'there').
  - OLD: `the way it was written on the spine.`
  - NEW: `the way it was written on the first page.`

### Discarded

- E3 first_night 'That's Bree's line.': the page immediately explains that Bree warned of the lost hour at dinner; Wes is assigning the complaint to her before she makes it ('Bree can have it in the morning'). Intentional.
- E7 aloe 'an hour and forty': no departure time is on the page; the scene opens 2:30 PM with them gone, and 2:30 to 4:12 is 1:42. Consistent.
- E11 the_condo 'Of who?': reads as 'proud of whom?', Sully's deadpan, not ignorance of Isaiah. Left.
- E12 snow, Mass and skiing on flight day: an early Mass, an EGE afternoon and a dinner fit Wed Mar 17. Plausible.
- E13 save-log text: the draft's log string is already 'Nora said Kelsey was better than me on the album...'; only the old cloud-save string differs (not page text).

## S4E03

### Applied

- **under_the_clock** - The clock reads 12:19 at a true 12:15; by the clock he is late, which is what Wes's reply answers.
  - OLD: `“The correspondent is on time,” she said, “by the clock.”`
  - NEW: `“The correspondent is four minutes late,” she said, “by the clock.”`
- **girls_night** - S3E10 birthday_door: 'Lindsay got ninety seconds with her, at the cake.'
  - OLD: `Lindsay had seen Caroline before. She had seen her across the Lambda Nu living room on the ninth, in a camel coat, coming in by the front door, and had said things about the coat to Kelsey over a sheet cake.`
  - NEW: `Lindsay had met Caroline once, on the ninth, for about ninety seconds over a sheet cake, after watching her come in by the front door in a camel coat, and had said things about the coat to Kelsey afterward.`
- **vol_one** - Kelsey has no source for 12:40 (the drunk call #58, which she does not know about; ledger).
  - OLD: `“Twelve-forty is not a study question, bud.”`
  - NEW: `“Midnight is not a study question, bud.”`
- **the_glider** - S3E10: the beige phone is on the wall by the pantry; its cord stretched and hangs in a loop.
  - OLD: `the wall phone hung by the stove with its cord in a tangle that nobody had straightened since before break.`
  - NEW: `the wall phone hung by the pantry door with its cord in a long loop that had not gone back since before break.`

### Discarded

- TE-3 wednesday_call penny on the first step: same unsettled stair geography as S3E10 TE-1 (S2E03 put the penny on 'the first stair above the landing'). Needs the ledger ruling first; not fixed.
- TE-6 to TE-10: reader's no-change items (log the 'basically retired' gag as rested).

## S4E04

### Applied

- **after_porch** - Call #58 was 12:40 AM Thu Mar 18.
  - OLD: `a quarter to one in the morning, nine days ago,`
  - NEW: `twenty to one in the morning, nine days ago,`
- **after_porch** - S4E02 snow: the line is Wes's private thought at the rail; the next-morning exchange was texts and he did not say it.
  - OLD: `He had said that to her the next morning. It had been true.`
  - NEW: `He had told himself that on the balcony. It had been true.`

### Discarded

- TE3-TE7: reader's no-change items.

## S4E05

### Applied

- **smith_avenue_tuesday** - The PT letters stay unopened (S4E03-04, S4E07, S4E10; ledger).
  - OLD: `The three envelopes were open on the counter in fanned piles, with a highlighter and a cold mug of coffee, and the magnet shaped like Indiana held down the corner of a form.`
  - NEW: `The three envelopes were where they had been since March, flat and unopened under the magnet shaped like Indiana; on the counter were a highlighter, a cold mug of coffee and a form.`
- **smith_avenue_tuesday** - The yellow scarf's return is staged Wednesday (oven_mitts: not seen since before the steps).
  - OLD: `She had her yellow scarf wound twice and her book bag over one shoulder,`
  - NEW: `She had the hood of her sweatshirt up and her book bag over one shoulder,`
- **the_pew** - Wes-POV leak: he does not know when Lindsay was told (the Tuesday scene is an ensemble cutaway).
  - OLD: `The hand of the person who had been told his sentence on Tuesday and had said *okay* to it.`
  - NEW: `The hand of the person who had been told his sentence and had said *okay* to it.`
- **the_pew** - No earlier 'There he is.' exists on the page or in the ledger.
  - OLD: `Somebody else had said that to him a week ago on Jordan Avenue, and meant something else by it. He sang through it.`
  - NEW: `He sang through it.`

### Discarded

- T4 under_the_clock 'Zeta Chi informs me': part header says she learned it from Reid; a second message is implied, not contradicted. Left.
- T7 oven_mitts 'The cook': Lambda Nu has a house cook (S4E06 cold_open/tallent 'a cook at his own house'); Teo with the dish towel is someone else. Ledger should not assign the plates to Teo.
- T10, T11: reader's no-change items.

## S4E06

### Applied

- **cold_open** - Same episode: Read is down Jordan from Lambda Nu (wells_tuesday, one_am).
  - OLD: `going up Jordan under the streetlights.`
  - NEW: `going down Jordan under the streetlights.`
- **proper_channels** - Reid: 'Six-forty. Teter steps. I'll have Care already.' It must collect her first.
  - OLD: `The Range Rover was due at twenty to seven.`
  - NEW: `The Range Rover was due at half past six.`

### Discarded

- T1 seventy 'at six minutes past one ... was about to receive': it is 1:06 now and the email is coming (sent 1:12). Consistent.
- T2 tallent 'a month of Wednesdays': Caroline also eats at Lambda Nu on Wednesdays (S4E05 oven_mitts, the cook stops at her). Plausible.
- T5-T7: reader's no-change items.

## S4E07

### Applied

- **moms_weekend** - Isaiah is 6'2" (S1; ledger).
  - OLD: `And he was gone down the hall, six foot five of him, ducking the exit sign out of habit.`
  - NEW: `And he was gone down the hall, six foot two of him, the bag swinging.`
- **the_door** - Same scene, 8:47: the Buick is at the far curb, sixty yards off, and has not moved.
  - OLD: `A tan Buick stood at the curb outside the lobby doors with its engine running.`
  - NEW: `A tan Buick stood at the far curb of the lot, across from the lobby doors, with its engine running.`
- **that_one_is_mine** - She has just read the senders and two texts aloud.
  - OLD: `“The desk has not opened them. It can tell by the count.”`
  - NEW: `“The desk has read only the first lines. It can tell the rest by the count.”`

### Discarded

- 2 the cards: Pam went to the motel after the curb, but she could have done the cards there earlier in the afternoon; 'that afternoon' and 'I did the cards' at 4:35 both stand.
- 4 the_door 'I never touched her' / 'I was in a chair. I mean I was on the edge.': frantic dialogue that corrects itself on the page; 'touched' in its ordinary sense is true. Intentional.
- 6, 8: reader's no-change items (8 verified: s4e06 wells_tuesday has Caroline look through the window one second longer).
- 7 breakfast 'alarm ... since two-a-days': low confidence (a six-fifteen alarm specifically). Left.

## S4E08

### Applied

- **bad_coffee** - Kelsey Arnett has no letter i; her hand is 'the big round hand' (S4E07).
  - OLD: `nice handwriting, little circle over the i like a sixth grader.`
  - NEW: `nice handwriting, big round letters like a sixth grader.`
- **two_votes** - Oct 5 to Apr 13 is six months.
  - OLD: `Seven months later the house has turned over.`
  - NEW: `Six months later the house has turned over.`

### Discarded

- 2 i_tried 'coined it on this porch in March': Sully coined 'As friends do.' Sat Mar 27 (S4E04 lambda_nu_saturday). Page right; ledger KL 1487 wrong.
- 3 forest_steps 'before Linda Reyes does': Hannah naming her own mother by full name as a joke (call Ellen before my mother does). Intentional.
- 5 the_block 'the other bed' / 'across the room': this is Isaiah's (bottom) bunk; 'the other bed' is Wes's top bunk and Wes's desk can be across the room. Consistent with the bunks.
- 7 'sixteen hours': Lindsay 1:55 PM to his leaving at 6:28 AM is about sixteen and a half. Fine.
- 10 'two Zetas' on a Third Street balcony: Zetas can stand on another house's balcony. Plausible.
- 6, 8, 9, 11, 12, 13: reader's no-change items.

## S4E09

### Applied

- **cold_open** - Canon s4e8m11_tellimmy: Wes told Caroline Thu Apr 15, call #76.
  - OLD: `On Wednesday night this same girl had been told about the historian,`
  - NEW: `On Thursday night this same girl had been told about the historian,`
- **cabin_porch** - Told Thursday (#76).
  - OLD: `“You said good. On Wednesday.”`
  - NEW: `“You said good. On Thursday.”`
- **cabin_porch** - Thursday night to Saturday 1 AM.
  - OLD: `I was being gracious, and it lasted nearly two days.`
  - NEW: `I was being gracious, and it lasted barely a day.`
- **cabin_porch** - Told Thursday (#76).
  - OLD: `I’ve been minding it since Wednesday.`
  - NEW: `I’ve been minding it since Thursday.`
- **cold_open** - Feb 18 Wells stair was the tie; the collar was Mar 27 on the porch.
  - OLD: `Back in February, on a stair, she had turned down his collar herself,`
  - NEW: `Back in February, on a stair, she had retied his tie herself,`
- **i_told_you** - DEC. 13. — D.C. was written Sun Dec 13, 2009, not a week before March.
  - OLD: `She had written the other one and laid it face up on the counter in front of him a week before that, and told him`
  - NEW: `She had written the other one in December, the Sunday before she ended it, and laid it face up on the counter in front of him, and told him`
- **four_seventeen** - Started before 1:02; a 3:28 song on repeat has gone round far more than three times by 1:26.
  - OLD: `On the dresser the laptop had started “Paparazzi” for the third time.`
  - NEW: `On the dresser the laptop had started “Paparazzi” over again.`
- **carmel** - Unattributed question read as Wes's; the choice prompt gives it to Teddy.
  - OLD:

```
{ t: 'p', text: "“Is Kelsey coming to opening day?”" },
    { t: 'p', text: "Teddy had put the bowl down. He had the mask in his hand now, by the strap. “She said she would. I wrote her down.”
```
  - NEW: `{ t: 'p', text: "Teddy had put the bowl down. “Is Kelsey coming to opening day?” He had the mask in his hand now, by the strap. “She said she would. I wrote her down.”`

### Discarded

- 6-9: reader's no-change items.

## S4E10

### Applied

- **cold_open** - Canon s4e9c14 = 'Tell her what.'; 'Nine o'clock, Carmel' is only on the Go branch. Dani's shared line was 'Tomorrow. Mornin'.'
  - OLD: `Dani had said *that house* and *nine o’clock*,`
  - NEW: `Dani had said *that house* and *mornin’*,`
- **decided** - The Hallorans went back to Winnetka at four (two_drinks; Reid 'my folks till four').
  - OLD: `By five o’clock she had told the story of her own soaking to three tables,`
  - NEW: `By four o’clock she had told the story of her own soaking to three tables,`
- **the_plan** - Written at 2 AM after Tuesday's call; this scene is Thursday evening.
  - OLD: `Since last night it also had a twelfth section,`
  - NEW: `Since Wednesday morning it also had a twelfth section,`
- **session_fourteen** - Tue Apr 13 (S4E08) Wes was seated first.
  - OLD: `She was always first. His tray was beside hers with the fork laid across it, the way it had been at every lunch for two weeks,`
  - NEW: `She was nearly always first now. His tray was beside hers with the fork laid across it, the way it had been at most lunches that fortnight,`

### Discarded

- E5, E6, Q1-Q5: not contradictions (Q2 'table for twenty-six' unexplained but contradicts nothing; Q3 is [SEALED] Lindsay's seed).

## S4E11

### Applied

- **six_hundred** - On canon c9 (Almost) Caroline never predicted the cut to Wes; the prediction is only on the 'Her work' branch.
  - OLD: `She cut it to six hundred, as predicted.`
  - NEW: `She cut it to six hundred.`
- **item** - The plea was Mon Apr 19 (the_face); at 12:06 AM Wed Apr 28 'a week ago last night' reads Tue Apr 20.
  - OLD: `A week ago last night, on a dark path,`
  - NEW: `A week ago Monday night, on a dark path,`

### Discarded

- TE-2 delivered 'anybody on Third Street': the speech follows the Zeta ruling, but 'Third Street' (A-D-Tau) can be Drew's deliberate target (the house has been standing by friends since March); not provable either way. Showrunner to rule; SERIES_CANON quotes it as is.
- TE-3 the_knot 'a twelve-year-old': DECISIONS fixes Teddy at eleven in 2009 with no birthday given, so by Apr 2010 he may be twelve. DECISION NEEDED on Teddy's birthday; not changed.
- TE-4 second half 'It was today. Across the street.': said at 12:06 AM about Tuesday; ordinary speech. Left.
- TE-5 thermoses 'all green': no evidence the steel thermos was ever brought to a session.
- TE-6 pie plate: soft; Wes repeating Ellen's forecast is not a factual contradiction.

## S4E12

### Applied

- **hold** - Both headlamps white since Jan 6 (S2E08; S3E07 'Both headlamps were white'; S4E03 'two matched ones').
  - OLD: `The Saab went up Jordan with its top up and its one yellow headlight.`
  - NEW: `The Saab went up Jordan with its top up.`
- **the_step** - Both headlamps white since Jan 6.
  - OLD: `A car came up Jordan from the south with one yellow headlight. It did not turn in anywhere. It came to the far curb, straight across from him, and stopped. The headlight went out.`
  - NEW: `A car came up Jordan from the south, slowly, with its top up. It did not turn in anywhere. It came to the far curb, straight across from him, and stopped. The headlights went out.`
- **the_step** - Caroline's hand is small and slanted.
  - OLD: `She signed against her knee, under the porch light, in the upright hand.`
  - NEW: `She signed against her knee, under the porch light, in the small slanted hand.`
- **no_quorum** - Caroline's hand is small and slanted. (Handwriting only; the card's posted-vs-held question is left to the showrunner [SEALED].)
  - OLD: `It was addressed in her own upright hand,`
  - NEW: `It was addressed in her own slanted hand,`
- **this_much** - Ruth Ann left at 12:28, an eleven-minute walk plus the vestibule; she reaches her room at 12:58 (the_other_bed).
  - OLD: `He was on four north again by a quarter to one.`
  - NEW: `He was on four north again a little after one.`
- **the_other_bed** - She is in at 12:58 against a 12:30 margin.
  - OLD: `and it had been kept to within a quarter of an hour.`
  - NEW: `and it had been kept to within half an hour.`
- **the_bench** - The preceding sentence ends on Caroline, so 'She' misreads; Ruth Ann counted the winding Wed Apr 28 on every road (S4E11 m10).
  - OLD: `She had wound that watch on a Wednesday.`
  - NEW: `Ruth Ann had counted that watch to twenty on a Wednesday.`

### Discarded

- E2 the_step 'as promised on a sidewalk in April': the promise of the signature *Corrections* was made walking on Jordan Avenue, S4E10 session_fourteen ('I shall sign it *Corrections*'). Correct as written.
- E3 Pharm at eight vs nine: Hannah and Ruth Ann can sit different sections. Left.
- E5 [SEALED] the lions postcard, posted vs held: flagged to the showrunner, not changed (needs a decision against the sealed plan). Only the handwriting word in that sentence was corrected.
- E9 'I graduate tonight': ledger 40(e) already rules it a school ceremony.
- E11 'a week ago Wednesday': the Erie Canal argument was at the Whitlocks dinner, Wed Apr 28 (S4E11 whitlocks). Correct.
- E6-E8, E12-E14: reader's no-change items.
