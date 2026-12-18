// S6E10 stinger — "The Box" (rides with Group A). sc 20, target ~200. ENDS THE EPISODE. EXTERIOR ONLY.
// SUN Oct 31, 2010, 11:50 PM. Kappa Rho, the front hall. Bible §7.10 stinger: the Daisy headband goes in the trash, not the costume box. Bernie: "Huh."
// Effects: s6Headband, s6BernieHuhTen (NOT s6BernieHuh, which is S6E01's). NEVER: interior; a line from Caroline; Kasia in the hall; any explanation.
// End cards: END OF EPISODE TEN. / Next: “Too Close to Call.” The `end` summary is the assembler's (placeholder below).
PART('stinger', {
  title: "The Box",
  location: "Kappa Rho · the front hall",
  time: 'Sun Oct 31, 2010 · 11:50 PM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'p', text: "The house costume box was open on the hall bench. It was a wardrobe box with *K-RHO HALLOWEEN* on the side in three generations of marker, and Bernie Travers was collecting for it with a list. She had two pairs of wings, a pirate hat, and a feather boa that she was holding away from herself." },
    { t: 'p', text: "The headband had been on the hall table since half past one that morning. Kasia had set it down there, beside the mail. It was a band of ivory silk with a row of glass beads along it, and it had lain all day under the lamp, in everyone’s way, without being moved." },
    { t: 'p', text: "Caroline Whitlock came in from the walk at ten to twelve with her coat buttoned to the collar." },
    { t: 'p', text: "Bernie checked the list. She held the box out. “Headbands go in the box.”" },
    { t: 'p', text: "Caroline picked it up off the table. She looked at it for as long as it takes to read a short word. Then she bent and put it in the wastebasket under the table. She did not put it in the box." },
    { t: 'set', fx: { flag: { s6Headband: true } } },
    { t: 'p', text: "Bernie looked at the wastebasket. She looked at the box in her arms. She looked at the stairs, where a camel coat was going up, without hurry, one hand on the rail." },
    { t: 'p', text: "“Huh,” Bernie said." },
    { t: 'set', fx: { flag: { s6BernieHuhTen: true } } },
    { t: 'card', kind: 'act', text: "END OF EPISODE TEN." },
    { t: 'card', kind: 'act', text: "Next: “Too Close to Call.”" },
    { t: 'end', summary: "Two kitchens and one new record. A sentence with a comma in it, read aloud by a roommate in Collins, and wrong on every fact by the time it reached the row. A fire escape in the wind, and the truth told first. A basement on a generator, three true things in order, a watch wound by flashlight, and the weather’s fault. A whiteboard, a vote, and the potatoes passed. Royalties. A pudding driven to Speedway on a Thursday. A borrowed fire suit and a checkered flag. Gatsby and Daisy, and a cup held out sideways. A back hall by the coats. A library with the door shut, and a sentence asked for in words. “That was once.” Front steps in daylight, and a second choice named plainly. A horse. A late walk, and three words. A headband in a wastebasket. Season Six is nine weeks old." }
  ]
});
