// S6E03 wells_three — "Seventeen Minutes" — TIER-1. Group D. sc 11, target 1,300.
// Tue Sep 14, 2010, 8:30 to 10:58 AM. The Wells Library, fourth floor, the seminar room, west windows. Wells study group, fall session 3.
// b1 8:30 and no Lincoln, for the first time in the history of the group. Ruth Ann (cushion, lanyard) sets her wristwatch face up: "I am timing it..."
//    Caroline, second chair from the end, window side: "Kincaid." / "Whitlock." Gray sweater he has not seen. Looks at his face a second, his hands a second (ONCE).
//    Roster reconciliation: she is *WHITLOCK, C. (EXCUSED, FALL)* on the page since E1 (the desk took her Tuesday mornings for its meetings);
//    today the desk meets at two [I]; Lincoln, arriving, pencils *(present)* beside the line.
// b2 the folder SESSION 3 (FALL) — TUESDAY left on the table the night before; Ruth Ann chairs by default, and well.
// b3 m7 s6e03m7_paper (asleep | suspended) -> s6e3Paper: Ruth Ann asks after the Fifth Paper as after a relative. Caroline at the table, exterior only.
// b4 8:47 Lincoln, from a rush breakfast that ran over (Quentin Dunphy, eleven questions on endowment). Ruth Ann: "Seventeen minutes. I will not say it again, but it is in my watch."
//    Lincoln: "The chair is in contempt of himself and so moves." Paper: "Suspended." lincoln +1 (<35), ruthann +1 (<30).
// b5 Federalist No. 70 (verified lines: "Energy in the Executive is a leading character in the definition of good government." / plurality "tends to conceal faults and destroy responsibility").
//    Two of her four best remarks go at Wes's argument, not at Wes. Her shoe against his for a page; above the table nothing.
// b6 IDS: BlackBerry face up; city editor: faculty council Thursday, twenty inches, hers; into the planner (he does not see the page).
// b7 Owen's text to Lincoln, read aloud for the minutes; Lincoln does not look at Wes.
// b8 10:55: "I have the car. Kincaid, I am going past Tenth." Lincoln writes nothing down. -> saab (group A opens with the car moving).
// Caroline: "Kincaid" x4 exactly (saab counts four); "Wes" x0; no contractions. Ruth Ann: no contractions. Lincoln: "Quite." not used here (used in sc 1 on m1 'in').
// NEVER: Lincoln guessing aloud; Ruth Ann noticing the shoe; Caroline cool to the others or warm to him.
PART('wells_three', {
  title: "Seventeen Minutes",
  location: "Bloomington · the Wells Library, fourth floor, west windows",
  time: 'Tue Sep 14, 2010 · 8:30 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "At half past eight there was no Lincoln." },
    { t: 'p', text: "There was the table, which he had laid the night before against exactly this. The green thermos at the head, empty. Three pencils of one length. The roster squared to the edge of the oak. A folder labeled by machine, *SESSION 3 (FALL) — TUESDAY*. The chair at the head was pushed in. In the whole history of the group Wes had never once seen it pushed in at half past eight." },
    { t: 'p', text: "Ruth Ann Yoder sat at the foot of the table on the green cushion, in the purple lanyard, with her hands folded on a library copy of the reading. As Wes sat down she unbuckled her wristwatch, a man’s Timex on a cracked brown strap, and laid it on the oak in front of her, face up." },
    { t: 'p', text: "“I am timing it,” she said. “I do not expect to enjoy it, but I think someone should have the figure.”" },
    { t: 'p', text: "And in the chair second from the end, on the window side, pulled out six inches, sat Caroline." },
    { t: 'p', text: "On the roster her line still said *WHITLOCK, C. (EXCUSED, FALL)*. The desk had taken her Tuesday mornings for its meetings in August. This week, for reasons that had to do with Thursday, the desk was meeting at two, and she had come to the table she had been excused from with her reading done and a pen uncapped, as though she had never been excused from anything." },
    { t: 'p', text: "“Kincaid,” she said." },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "Level, both ways. She was in a gray sweater he had not seen before, with the sleeves pushed to the elbow. She looked at his face for about a second. Then she looked at his hands on the table for about a second more, and then she opened the reading." },
    { t: 'p', text: "Three days since a door with wired glass in it. Ten hours since eleven minutes on the telephone about a school board, in which she had been exact about everything." },
    { t: 'p', text: "Ruth Ann looked at the empty chair at the head, and at the folder, and at her watch." },
    { t: 'p', text: "“We will begin,” she said. “Mr. Zhou would want to find the reading open, so that he could see we had not been idle.”" },
    { t: 'p', text: "Nobody had made her chair. She chaired, without hurry, and the room accepted it as a horse accepts a person who knows what she is doing." },
    { t: 'p', text: "Before they had got past the first paragraph she looked up again, at Wes, with the expression of a woman asking after somebody’s aunt." },
    { t: 'p', text: "“How is the paper?” she said. “The one Mr. Zhou would not discuss.”" },
    { t: 'p', text: "Across the table Caroline turned a page of the reading that she had not finished." },
    { t: 'choice', id: 's6e03m7_paper', style: 'dialogue', prompt: "“How is the paper? The one Mr. Zhou would not discuss.”", options: [
      { tag: 'Asleep', text: "“It’s asleep.”",
        fx: { flag: { s6e3Paper: 'asleep' }, log: "Tue Sep 14, Wells. Ruth Ann asked after the suspended paper. I said it was asleep." },
        blocks: [
          { t: 'p', text: "“It’s asleep,” Wes said." },
          { t: 'p', text: "He had used the word once before, to one other person, in his own library, the Wednesday before. The other person did not look up. Her pen moved in the margin and stopped." },
          { t: 'p', text: "“Then it should be let sleep,” said Ruth Ann, satisfied." }
        ] },
      { tag: 'Suspended', text: "“Suspended. Through fall.”",
        fx: { flag: { s6e3Paper: 'suspended' }, log: "Tue Sep 14, Wells. Ruth Ann asked after the suspended paper. I said suspended, through fall." },
        blocks: [
          { t: 'p', text: "“Suspended,” Wes said. “Through fall.”" },
          { t: 'p', text: "Across the table nobody looked up." },
          { t: 'p', text: "“That is a hanging word,” said Ruth Ann, and considered it. “A thing that is suspended is still there. It is only not touching anything.”" }
        ] }
    ] },
    { t: 'p', text: "At eight forty-seven the door opened and Lincoln Zhou came in at a speed Wes had never seen him use indoors." },
    { t: 'p', text: "His tie was perfect. He had a rush card in his breast pocket and a paper napkin in his hand, and the high, set color of a man who has been mortified for a mile and a half." },
    { t: 'p', text: "“I was detained,” he said, “at a breakfast. A rush breakfast, at a house on Third Street, which ran over. A freshman named Quentin Dunphy asked the chapter eleven questions about its endowment. I counted them. By the eleventh the chapter had begun to suspect that it did not have an endowment.” He put the napkin in his pocket. “One does not leave during a man’s eleventh question. It would be read as a position.”" },
    { t: 'p', text: "Ruth Ann looked at the Timex." },
    { t: 'p', text: "“Seventeen minutes,” she said. “I will not say it again, but it is in my watch.”" },
    { t: 'p', text: "Lincoln took this in silence, standing. Then he sat down at the head of the table, drew the roster to him, and made a mark beside the date." },
    { t: 'p', text: "“The chair is in contempt of himself,” he said, “and so moves.”" },
    { t: 'p', text: "He found Caroline on the roster then, and Caroline at the table, and looked from the one to the other. He took up a pencil and wrote a single word beside *EXCUSED, FALL*, small, in brackets. Upside down Wes could read it: *(present).*" },
    { t: 'p', text: "He had heard the end of the paper from the door. “Suspended,” he said, uncapping the thermos. One word, as he had said it over the reader’s comment, and that was the end of the paper." },
    { t: 'if', cond: "(s['lincoln.bond'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'lincoln.bond': 1 } } } ] },
    { t: 'if', cond: "(s['ruthann.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'ruthann.bond': 1 } } } ] },
    { t: 'set', fx: { flag: { s6Wells3: true } } },
    { t: 'p', text: "The reading was the Federalist Number Seventy, Hamilton on the executive, and Wes read it, and Lincoln stopped him. *Energy in the Executive is a leading character in the definition of good government.* Lincoln liked it and distrusted himself for liking it." },
    { t: 'p', text: "Wes took the other side, because somebody had to. One man in the chair was easier to blame, he said, sure. He was also easier to explain. You gave a man the whole office and he came back with the whole story, every reason in its place, and you couldn’t get under it." },
    { t: 'p', text: "Caroline answered the argument. She did not answer him. She addressed the paragraph he had made as if a stranger had left it on the table." },
    { t: 'p', text: "“Hamilton does not say that one man is good,” she said. “He says that one man can be found. Kincaid’s executive has a great many reasons. Hamilton would observe that reasons are not the same thing as responsibility. A council is worse because it, and here I quote, ‘tends to conceal faults and destroy responsibility.’ A man alone has nowhere to put his.”" },
    { t: 'p', text: "Lincoln wrote it down." },
    { t: 'p', text: "Wes said that was a lot to put on one man. She said that Kincaid had not been listening, since that was the point, and went on to the next paragraph without waiting to see whether he had been hurt." },
    { t: 'p', text: "Ruth Ann said the best thing, to her folded hands. “My father says a wagon with two drivers goes in the ditch, and each of them says the horses chose it.”" },
    { t: 'p', text: "Lincoln wrote that down too, under *N.V.*" },
    { t: 'p', text: "Somewhere in paragraph nine, under the table, the toe of a shoe came to rest against the side of his. It did not move. It was there for a page, the whole of a page, while she read aloud in her ordinary voice about the advantages of unity, and then it was gone. Above the table nothing had happened. Ruth Ann nodded. Lincoln wrote." },
    { t: 'p', text: "At ten her BlackBerry lay face up beside the reading, as it had all morning, for the desk. It lit. She read it without picking it up. From where he sat Wes could read the top of it: the city editor, about Thursday. *Faculty council agenda. Twenty inches. Yours.* She took a brown leather planner out of the bag, opened it to a page he could not see, wrote one line in fountain pen, and shut it." },
    { t: 'p', text: "At twenty past ten Lincoln’s phone buzzed on the oak. He looked at it, and then he read it aloud, for the minutes, in the voice he used for correspondence." },
    { t: 'p', text: "“From Mr. Renner, Saturday’s second house having been visited and a third added on Monday. ‘Went to a third one. Liked none of them more than yours.’” He set the phone down. “The chair notes the possessive, and declines it, not being a member of the house in question.”" },
    { t: 'p', text: "He did not look at Wes while he read it. He looked at the phone, and then at the roster, and then at Hamilton. It was how Lincoln looked at a thing he had decided not to see." },
    { t: 'p', text: "At five to eleven Lincoln squared the roster to the edge of the table and stacked the folder on top of it. Ruth Ann buckled the Timex on and stood with the cushion under her arm; she had the hospital at noon." },
    { t: 'p', text: "Caroline put the reading in the brown bag and the planner after it, and stood, and spoke to the table generally, as a person announces where the car is parked." },
    { t: 'p', text: "“I have the car,” she said. “Kincaid, I am going past Tenth.”" },
    { t: 'p', text: "To the room it was a lift. Ruth Ann said that was kind. Lincoln capped the thermos and wrote nothing down." }
  ],
  next: 'saab'
})
