// S6E03 the_l — "A Date Kept" — TIER-1. Group D. sc 14, target 1,000. [S] plant 1 of 2.
// Wed Sep 15, 2010, 4:10 to 4:55 PM. The Lambda Nu library. Door open (the dictionary). The public template: a brother passing every few minutes.
// CANON CORRECTION vs the sheet: the library is the one room where he is NOT permitted her name ("You are permitted the name. Not in that room.",
//    S6E02 careful). So: she says "Kincaid"; he says no name. (Sheet §8 sc 14 b1 had it reversed; green_door's c11 'name' line "Not in this room either" agrees with canon.)
// Not a pencil Wednesday (the column is every other Thursday: Sep 9 ran; next Sep 23, pencil Sep 22). She has come to check a date.
// b2 "The next one, for real." taken literally: the brown leather planner, ribbon, fountain pen; she turns it so he can read October with her.
// b3 ★ [S] the Sep 15 square: *IDS 5:30* struck through (traded); under it ***L.*** with the full stop. Written like a date kept. NOT glossed.
// b4 c5 s6e03c5_l (twice | once) -> s6LLooked; s6LSeen true on both. Her line on both: "October. The seventeenth is a Sunday and I am free of it."
//    He does not ask, on either path. Her system: Lincoln is *Wells*. He does not guess further. No speculation.
// b5 Oct 17 [I] (a Sunday, verified): she writes *Y.?* in the square; the cookout not promised beyond "a Sunday". Natalie at the open door (s6NatalieReply why):
//    "Okay, so, Caro. It's five of. Hi, Wes." She looks at him as at a thing described to her in advance, and at Caroline as if checking the description.
// b6 low, door open: "Are you walking tonight." / "I am." / "After eleven. The long way." Out by the front door in daylight past Rhett, who holds it. -> long_way (A opens outdoors).
// NEVER: Wes asking; Wes theorising; the L. glossed; anyone else seeing the page; a touch. Caroline: no contractions; "Kincaid" only; "Wes" x0.
PART('the_l', {
  title: "A Date Kept",
  location: "Phi Lambda Nu · the library",
  time: 'Wed Sep 15, 2010 · 4:10 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "She came in by the front door at ten past four, in daylight, with the bag on her shoulder, and said “Mr. Lindquist” to Drew in the hall, and Drew said “Whitlock.”" },
    { t: 'p', text: "The dictionary was already in the library doorway. She had put it there herself a week ago, and nobody had presumed to move it. It was the most public room the house had." },
    { t: 'p', text: "It was not a pencil Wednesday. The pencil Wednesdays came every other week, the night before her piece ran, and the next one was the twenty-second. Today she had no sheets. She sat at the end of the long table, not the window seat, and he sat at the corner, where anyone going by would see two people and a table." },
    { t: 'p', text: "It was also the one room in the house where he was not permitted her name. She had ruled on that in a car, at a red light, a week and a half ago. He kept to the ruling." },
    { t: 'p', text: "“I have come to check a date,” she said. “Kincaid.”" },
    { t: 'p', text: "She took out the planner. Brown leather gone soft at the corners, a green ribbon, a week to each spread, and every line in it in her fountain-pen hand, the blue-black slanting forward. She opened it flat and turned it a quarter turn, so that it lay between them and he could read it with her." },
    { t: 'p', text: "“‘The next one, for real,’” she said. “I wrote that to Yesenia on Saturday night. I meant it literally. I should like to give her a Sunday, and I should like it to be one I can keep.”" },
    { t: 'p', text: "“She pinned it to the fridge,” he said." },
    { t: 'p', text: "“Then I am obliged.”" },
    { t: 'p', text: "She began to turn the pages toward October. To get to October she had to pass this week." },
    { t: 'p', text: "The spread lay open for perhaps two seconds. Monday: *school bd. — 4th graf*. Tuesday: *Wells*, and *desk 2:00*, and *desk to 12*. Thursday: *faculty council, 20 in.* Today’s square, Wednesday the fifteenth, had *IDS 5:30* written in it and struck through with one clean line, as she struck through anything she had traded away." },
    { t: 'p', text: "Under it, by itself, there was a single capital letter." },
    { t: 'p', text: "***L.***" },
    { t: 'p', text: "With the full stop. Nothing after it. No time, no place. It was not written the way she wrote an appointment. It was written the way a person writes a thing already decided, that only needs to be kept." },
    { t: 'choice', id: 's6e03c5_l', style: 'action', prompt: "A single letter in today’s square, in her hand.", options: [
      { tag: 'Look again', text: "Look at it again.",
        fx: { flag: { s6LLooked: 'twice', s6LSeen: true }, log: "Wed Sep 15, the library. Caroline opened her planner to find a Sunday. I saw a letter in today's square and looked at it twice. I didn't ask." },
        blocks: [
          { t: 'p', text: "He looked at it again. He did not decide to. His eyes went back to it the way a tongue goes back to a chipped tooth." },
          { t: 'p', text: "She saw him do it. He knew that she had seen, because she did not hurry. She turned the page neither faster nor slower than she had turned the one before, with two fingers at the corner, and the week went over and lay down on the weeks behind it." }
        ] },
      { tag: 'Look away', text: "Look at the ribbon.",
        fx: { flag: { s6LLooked: 'once', s6LSeen: true }, log: "Wed Sep 15, the library. Caroline opened her planner to find a Sunday. I saw a letter in today's square and looked at the ribbon instead. I didn't ask." },
        blocks: [
          { t: 'p', text: "He looked at the ribbon instead. It lay across the gutter of the book, green, a little frayed at the end where she had cut it once to make it shorter." },
          { t: 'p', text: "She turned the page neither faster nor slower than she had turned the one before, with two fingers at the corner, and the week went over and lay down on the weeks behind it." }
        ] }
    ] },
    { t: 'p', text: "“October,” she said. “The seventeenth is a Sunday and I am free of it.”" },
    { t: 'p', text: "He did not ask. He knew her book a little, from a year of seeing it open on tables. She wrote people by what they were to her week. Lincoln was *Wells*. He knew the hand and he knew the system, and the letter belonged to neither, and that was as far as he let himself go. He put it down where he had found it and did not pick it up again." },
    { t: 'p', text: "“The seventeenth,” he said. “I’ll tell Teo.”" },
    { t: 'p', text: "She wrote *Y.?* in the square for Sunday the seventeenth of October, small, with the question mark, because it was not yet anyone’s answer but hers. A sophomore went by in the hall with a laundry basket, and looked in, and saw two people looking at a calendar, which was exactly what there was to see." },
    { t: 'p', text: "Then Natalie Weller put her head round the open door." },
    { t: 'p', text: "She had walked over with Caroline and waited on the porch, as a person waits outside a shop she has no business in. She had a pen on a string round her neck and a pink BlackBerry in her hand, face down out of habit." },
    { t: 'p', text: "“Okay, so, Caro. It’s five of.” She looked at him. “Hi, Wes.”" },
    { t: 'p', text: "“Hi.”" },
    { t: 'p', text: "She looked at him a moment longer, pleasantly, the way you look at a thing that has been described to you in advance by somebody whose descriptions you trust. Then she looked at Caroline, briefly, as if checking the description against the original. Then she was gone again, back up the hall toward the porch." },
    { t: 'p', text: "He had been told about Natalie. On Thursday, in a parked car, among worse things, he had been told that she would be put in his way, and why he was being told it in advance. Here she was, in his way, for one line. She had been nice. He suspected that was the whole difficulty." },
    { t: 'p', text: "Caroline closed the planner and wound the ribbon once round her finger and put it in the bag." },
    { t: 'p', text: "Then, low, with the door open and the hall empty for the length of a breath, without looking at him:" },
    { t: 'p', text: "“Are you walking tonight.”" },
    { t: 'p', text: "There was no question mark in it. There was hardly any voice." },
    { t: 'p', text: "“I am.”" },
    { t: 'p', text: "“After eleven. The long way.”" },
    { t: 'p', text: "She stood. She said “Kincaid” to the room in the tone of a person who has finished her business, and went out over the dictionary and down the hall, past the composite and the chore chart, to the front door. Rhett was coming in with a bag of ice. He set the ice down and held the door, and she went out into the full afternoon, down the steps in plain sight of Jordan Avenue and all its porches." },
    { t: 'p', text: "Rhett picked up his ice. He looked down the hall at the library door, and at Wes in it, about as long as it takes to hold a door for somebody, and went on to the kitchen." },
    { t: 'p', text: "Wes sat at the end of the long table. The planner was in her bag, going up the walk across the street. The letter was in it. He had seen it and he had not asked, and he was going to go on not asking, and he understood already, at ten to five on a Wednesday, that not asking was going to take most of what he had." }
  ],
  next: 'long_way'
})
