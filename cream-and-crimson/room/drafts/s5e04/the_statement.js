// S5E04 the_statement — "The Statement" — [S] — Tue Jun 29, 2010, 8:40 PM. Jim's den: the green glass lamp; page two of Wes's fall schedule on the desk,
// squared to the edge, where it has been since Mother's Day. Group D. Cap 1,400.
// This month's envelope from Whitlock, Pruitt & Co. (a statement as of May 31 with one new line; discrepancy 9: nobody says "quarter").
// Wes has read these twice before (December, the garage; Easter, the bench). Neither earlier line is requoted.
// Jim turns it round on the blotter, a finger under the new line. VERBATIM: "Read me that line, accounting student."
// ALMOST-TELL #1. Jim has put the word *accounting* on the table next to a page that says History. Wes opens his mouth; what is in it, interior
// italic only: *I'm not, really. I want to teach.* fatherSon 21 (>=16): Jim waits longer than he waits for anything. Never said aloud ("teach" aloud NEVER).
// c5 ★ s5e04c5_line (exact | ask | yet) -> s5e4Line; s5JimAlmost 1; fatherSon +1 on any (clamped). No hint (hidden; ◆ S6: the sentence Jim quotes back).
// The line read aloud: real property, Monroe County, Indiana, one parcel, "held for development," and a figure NOT printed on the page. [S] PLANT:
// seen, never explained. Jim: "Hm." Writes nothing. To the lamp: what a firm on LaSalle Street wants with a field in Monroe County.
// DEVIATION (ledger): the beat sheet says "a firm in Lake Forest"; Whitlock, Pruitt & Co. is on LaSalle Street (Graham LIVES in Lake Forest). Jim
// names the firm's street. Wes does not know. Whose daughter is coming Saturday: both know, neither says.
// Ellen in the doorway with a dish towel; she saw the mouth open; Wes sees her see it. "Supper plates are in the rack." She goes. Exterior only.
// SPENT, not reused: "That's a good deal of reading for an accountant."; "You know the daughter."; "Maybe don't put it all in one place.";
// "It reads fine. That's what bothers me."; "Not yet." (absent from every mouth).
// NEVER: "teach" aloud; Kelsey (Jim does not ask in E4); the bill; the parcel explained; survey stakes; Graham's name; Ellen speaking of it later.
// PROVISIONAL E3 READS: none.
// Flags: s5JimAlmost (1), s5ParcelLine [S], s5EllenSawAlmost, s5e4Line.
PART('the_statement', {
  title: "The Statement",
  location: "Carmel · the den",
  time: 'Tue Jun 29, 2010 · 8:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "“Wes,” his father said from the den, at twenty to nine, in the voice that wanted a man in a room and did not say why." },
    { t: 'p', text: "The green glass lamp was on and nothing else. His father sat at the desk with his reading glasses pushed up into his hair and the month’s envelope from Whitlock, Pruitt & Co. slit along the top, its pages laid flat on the blotter in order. At his elbow, under the lamp, squared to the edge of the desk, was the second page of Wes’s fall schedule. It had been there since Mother’s Day. Nobody had moved it. Nobody had mentioned it. From the doorway Wes could read the word ***HISTORY*** on it upside down." },
    { t: 'p', text: "He had read these statements twice before: once in the garage in December, by the pull-chain bulb, and once at the bench at Easter. Both times his father had said one sentence about it and put it in the deep drawer. Wes came and stood by the desk. Through the window the Hendersons’ yard was going blue, and somewhere on the cul-de-sac a boy was hitting a tennis ball against a garage door, over and over, the way you do in the last of the light." },
    { t: 'p', text: "His father turned the top page round on the blotter so that it faced Wes, and put one finger under a line near the bottom. It was a line that had not been there at Easter. Wes would have remembered it. He remembered everything on those pages; that was what he was for, in this room." },
    { t: 'p', text: "“Read me that line,” his father said, “accounting student.”" },
    { t: 'p', text: "The finger did not move. Six inches from it, under the lamp, the page that said ***HISTORY*** did not move either." },
    { t: 'p', text: "His father did not put words on a table by accident. He was a man who had been choosing which word to cut with for thirty years. He had said *accounting,* and he had said it next to that page, and now he was waiting." },
    { t: 'p', text: "Wes opened his mouth." },
    { t: 'p', text: "What was in it was seven words long and had been in there since May. *I’m not, really. I want to teach.* It was right there. It was behind his teeth. He could feel the shape of it, the way you feel a stair in the dark before your foot comes down." },
    { t: 'p', text: "He had meant to say it at a table, in the light, the way his father liked things said: in order, not decorated. He had meant to say it after the summer had said something first. Six weeks of wire. Walt telling his father he was early. A tin of mink oil on a bench with no note. He had wanted to come to this desk with all of that already on it, so that the sentence would be the last thing set down and not the first. It was not August. It was a Tuesday in June, and if he said it now it would be said sideways, to a statement from Chicago, because he had been handed one word he could not stand to answer to." },
    { t: 'p', text: "His father waited. He took the glasses down out of his hair and folded them and set them on the blotter beside his own hand, without looking at them, and waited some more. He did not prompt. He did not look at the page with the history on it. He looked at his son, and the tennis ball went against the garage door down the street, and against it, and against it, and he waited longer than Wes had ever seen him wait for anything that was not an X-ray coming up on a screen." },
    { t: 'choice', id: 's5e04c5_line', style: 'dialogue', prompt: "*It did not come out. Something else did.*", options: [
      { tag: 'As printed', text: "Read the line exactly as printed.",
        fx: { flag: { s5e4Line: 'exact', s5JimAlmost: 1 }, log: "Tue Jun 29. Dad asked me to read a line on the Whitlock statement. I read it exactly as printed." },
        blocks: [
          { t: 'p', text: "He shut his mouth, and opened it again, and read." },
          { t: 'p', text: "“Real property,” he said. “Monroe County, Indiana. One parcel. Held for development.” Then the figure beside it, all of it, to the cent, in the voice he used to read back a cut list to Walt, so that nothing in it could be heard as anything but a number." },
          { t: 'p', text: "It was read exactly as printed. It was a good reading. It was not what had been in his mouth." }
        ] },
      { tag: 'Ask', text: "Read it, and ask what “held for development” means.",
        fx: { flag: { s5e4Line: 'ask', s5JimAlmost: 1 }, log: "Tue Jun 29. Dad asked me to read a line on the Whitlock statement. I read it, and asked what 'held for development' means." },
        blocks: [
          { t: 'p', text: "He shut his mouth, and opened it again, and read." },
          { t: 'p', text: "“Real property. Monroe County, Indiana. One parcel. Held for development.” And the figure beside it, to the cent. Then, because a question was a place to put his voice that was not the other place: “What does that mean? *Held for development.*”" },
          { t: 'p', text: "“It means nobody’s built on it,” his father said. He looked at the line, not at Wes. “And somebody means to.”" }
        ] },
      { tag: 'Not much of one', text: "Read it, and say, “I’m not much of one yet.”",
        fx: { flag: { s5e4Line: 'yet', s5JimAlmost: 1 }, log: "Tue Jun 29. Dad asked me to read a line on the Whitlock statement. I read it, and told him I'm not much of an accounting student yet." },
        blocks: [
          { t: 'p', text: "“I’m not much of one yet,” Wes said." },
          { t: 'p', text: "It was the closest he could get to the door without opening it. He heard how close it was as it went out of him. His father heard it too. He did not move, except that one finger lifted off the page a quarter of an inch and came down again on the line." },
          { t: 'p', text: "So Wes read it. “Real property. Monroe County, Indiana. One parcel. Held for development.” And the figure beside it, to the cent." },
          { t: 'p', text: "“You read it right,” his father said." }
        ] }
    ] },
    { t: 'if', cond: "(s['fatherSon'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'fatherSon': 1 } } } ] },
    { t: 'set', fx: { flag: { s5ParcelLine: true } } },
    { t: 'p', text: "“Hm,” said his father." },
    { t: 'p', text: "He did not write anything down. The mechanical pencil stayed in his shirt pocket. No index card came out of the drawer. He turned the page back round to face himself and squared the stack against the blotter, and then he sat back in the chair, and said to the lamp, not to Wes, in the voice he used for a film he had not finished reading:" },
    { t: 'p', text: "“I’d like to know what a firm on LaSalle Street wants with a field in Monroe County.”" },
    { t: 'p', text: "Wes did not know. Monroe County was where he went to school. He had lived in it for a year and never once thought of it as a place somebody could buy a piece of from two hundred miles off, and hold, and wait." },
    { t: 'p', text: "There was a thing on the desk between them that neither of them picked up. On Saturday, the daughter of the man whose name was on that envelope was driving down from Lake Forest to sleep in Maggie’s old room. Both of them knew it. Neither of them said it. It sat there under the lamp with page two." },
    { t: 'p', text: "He turned, then, because something in the room had changed, the way the air changes when a door is opened somewhere in a house." },
    { t: 'p', text: "His mother was in the doorway of the den with a dish towel in her hands. The towel was dry. She was holding it the way you hold a thing you have stopped using some time ago. She had been there long enough. He did not know how long. Long enough to have seen his mouth open, and seen what came out of it instead." },
    { t: 'p', text: "He saw her see it. She saw him see her. Neither of them did anything about either." },
    { t: 'p', text: "“Supper plates are in the rack,” his mother said." },
    { t: 'p', text: "She went back down the hall toward the kitchen. Her feet made no sound on the runner. They never did; it was his father the house reported on." },
    { t: 'set', fx: { flag: { s5EllenSawAlmost: true } } },
    { t: 'p', text: "Wes went and put the plates away. They were dry. They had been dry for an hour. He put them up one at a time on the second shelf, the way she liked them, edges toward the front, and through the kitchen doorway and down the hall he could see the green of the lamp in the den, still on, and the shape of his father not moving under it." }
  ],
  next: 'last_of_june'
});
