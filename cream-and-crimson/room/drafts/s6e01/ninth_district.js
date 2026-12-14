// S6E01 ninth_district — "The Ninth District" — TIER-1. Group C. sc 8, cap 1,700, target 1,600.
// Wed Sep 1, 2010, 12:10 PM. The Indiana Memorial Union (a table under a television); then downtown, about 3:10 PM (from a bus stop).
// m8 s6e01m8_ninth (hill | young | abstain) -> s6e1Ninth. fx wes.politics -1 / +1 / 0 (guarded within ±10).
// [S] installment seven: the manila envelope, typewritten address turned inward; "I have a standing appointment."; the post office downtown
//   (no street); Wes files it under Lincoln. Sets s6InstallmentSeven [S]. No explanation of "standing"; no addressee.
// Politics: a Coats spot and an Ellsworth spot, generic, sound off, captions on; no ad content, no poll number. IN-9: Baron Hill (D) vs Todd Young (R).
// Thread maintenance: Wells (Lincoln; "customary" HELD: the quarter-inch shake, "Quite."); Caroline's IDS (page five, three pencil corrections; her
//   reporter in Bedford); the column (five days to Labor Day; unasked; the pepper); the stake she holds (seeds election night).
// Address: Lincoln calls her "Ambassador" and Wes "Counsel"; she calls him "Mr. Zhou" (ledger). Caroline exterior only; no contractions.
// The shoe under the table: the page does not say she meant it.
PART('ninth_district', {
  title: "The Ninth District",
  location: "Bloomington · the Indiana Memorial Union; downtown",
  time: 'Wed Sep 1, 2010 · 12:10 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "There was a table in the Union under a television, and nobody wanted it because of the television, and so it was free at ten past twelve on the third day of classes. Wes took it with a tray: a turkey sandwich, a bag of chips, a coffee he did not need. The television was bolted high on the wall in a steel cradle, angled down at the table like a lamp in an interrogation, with the sound off and the captions on." },
    { t: 'p', text: "Caroline came through the room at twelve fourteen with the day’s *Daily Student* folded under her arm. She was in a navy skirt and a cardigan in spite of the heat, and she had a coffee of her own, and she sat down across from him, not beside him. It was daylight, and it was a public room, and there were two hundred people in it eating." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "She had been on the desk until two in the morning. You could see it in nothing but the way she held the coffee: with both hands, as if it were a small animal that had been out in the cold. Otherwise she was entirely put together, and he would have bet the sandwich she had been in Ernie Pyle by nine." },
    { t: 'p', text: "Lincoln Zhou arrived third, uninvited and expected. He had a tray with a roll on it, and a pat of butter, and a cup of hot water with a lemon in it, and nothing else, as though lunch were a formality he observed for the sake of the institution. He set it down at the head of the table, which the table did not have until he sat at it." },
    { t: 'p', text: "“Counsel. Ambassador.”" },
    { t: 'p', text: "“Mr. Zhou,” said Caroline. “I am told I am excused with prejudice.”" },
    { t: 'p', text: "“Against the desk.” Lincoln unwrapped the butter. “Not against the member. The member is held in the highest regard. It is the desk that has been found to be in the wrong.”" },
    { t: 'p', text: "“I shall tell the desk.”" },
    { t: 'p', text: "“Tell it the chair has no hard feelings. The chair has only a long memory.”" },
    { t: 'p', text: "On the television a man in a barn coat walked along a fence with his sleeves rolled, and the captions said a number of things about Washington, all of them unfavorable. Then the barn and the fence went, and a different man in a different shirt stood in front of a different flag and said the same things about the same city. *Paid for by Coats for Indiana.* *Paid for by Ellsworth for Senate.* They had been running back to back all week, as though the two campaigns had agreed to share a television and hated each other for it." },
    { t: 'p', text: "“The Senate seat,” said Lincoln, buttering, “which I have had for Mr. Coats by nine since August and see no reason to revisit, is not of interest. Mr. Ellsworth is a decent man running into a wind. One does not forecast wind. One records it.”" },
    { t: 'p', text: "“Nobody in the newsroom is interested in the Senate,” said Caroline. “It is decided, and they know it, and they have the courtesy to be bored. We have a reporter in Bedford this week on the ninth district.”" },
    { t: 'p', text: "“Hill,” said Lincoln." },
    { t: 'p', text: "“Mr. Hill and Mr. Young. It is the only race in southern Indiana where the copy might be better than the result.” She turned her cup a quarter turn on the table. “Mr. Hill voted for the health care bill in a district that did not. He has spent the summer explaining it at county fairs to men who had made up their minds in March. Mr. Young has to do nothing and look awake. He does both very well.”" },
    { t: 'p', text: "“You like Young,” said Wes." },
    { t: 'p', text: "“I like the story. I have no candidates. I have a reporter in Bedford whose car does not have air conditioning and who telephoned at eleven to say so.”" },
    { t: 'p', text: "Lincoln laid down his knife. “I should like a number from Counsel. The ninth district. A forecast, on the record.”" },
    { t: 'choice', id: 's6e01m8_ninth', style: 'dialogue', prompt: "Lincoln wants a number for the ninth district.", options: [
      { tag: 'Hill', text: "Hill holds. Barely.",
        fx: { flag: { s6e1Ninth: 'hill' }, log: "Wed Sep 1. Lincoln wanted a forecast for the ninth district. I said Hill holds, barely." },
        blocks: [
          { t: 'if', cond: "(s['wes.politics'] || 0) > -10", then: [ { t: 'set', fx: { stat: { 'wes.politics': -1 } } } ] },
          { t: 'p', text: "“Hill holds,” said Wes. “Barely. He’s won it before when it was close. Bloomington votes, and Bloomington’s his.”" },
          { t: 'p', text: "“Bloomington is one county of a great many,” said Lincoln. “Young, by five. I take the other side, as a matter of form and also of conviction.”" }
        ] },
      { tag: 'Young', text: "Young, by four.",
        fx: { flag: { s6e1Ninth: 'young' }, log: "Wed Sep 1. Lincoln wanted a forecast for the ninth district. I said Young by four." },
        blocks: [
          { t: 'if', cond: "(s['wes.politics'] || 0) < 10", then: [ { t: 'set', fx: { stat: { 'wes.politics': 1 } } } ] },
          { t: 'p', text: "“Young,” said Wes. “By four. It’s that kind of year. Nobody’s mad at the guy who hasn’t voted on anything.”" },
          { t: 'p', text: "“Then I take the incumbent,” said Lincoln, “as a matter of form. Somebody at this table must stand up for a man explaining himself at a county fair.”" }
        ] },
      { tag: 'Abstain', text: "“I’m in Kelley. We don’t forecast.”",
        fx: { flag: { s6e1Ninth: 'abstain' }, log: "Wed Sep 1. Lincoln wanted a forecast for the ninth district. I said Kelley doesn't forecast." },
        blocks: [
          { t: 'p', text: "“I’m in Kelley,” said Wes. “We don’t forecast. We report what already happened and charge for it.”" },
          { t: 'p', text: "“An abstention is a position.” Lincoln did not look up from the roll. “I shall record it, as all abstentions are recorded in practice, as a vote for the incumbent. I take Young, by five. You are on the other side of me whether you like it or not.”" }
        ] }
    ] },
    { t: 'p', text: "“A stake,” said Lincoln. “The loser reads aloud, in November, from the winner’s choice of county returns. Every township. Standing.”" },
    { t: 'p', text: "“That’s a punishment.”" },
    { t: 'p', text: "“It is a civic education. Accepted?”" },
    { t: 'p', text: "“Accepted.”" },
    { t: 'p', text: "“I shall hold the stakes,” said Caroline. “I am the only one here with a newspaper.”" },
    { t: 'p', text: "She had unfolded it while they argued. She had it open to page five on the table beside her coffee, and a pencil out of nowhere, and she was reading her own paper as if somebody else had written it and she had been sent to find out who. She made a mark in a margin. A comma that should not have been there. She made another. A street named wrong; she wrote the right one, small, in capitals. A third, and that one she underlined. Lincoln was still buttering the second half of his roll. He was not a fast butterer. In the time it took him she had found three things wrong with page five and corrected all of them in a paper that had already been printed and could not be helped." },
    { t: 'p', text: "Wes watched her do it. He could have watched her do it for an hour. There was nothing in the world she did with more of herself than that, a pencil and a page that was wrong, and she did it at a lunch table, in public, without looking up, and it was the most private thing he had seen her do in a week." },
    { t: 'p', text: "Lincoln watched Wes watch. He did it over the roll, without moving his head, and he did not make a note of it, which was how Wes knew he had." },
    { t: 'p', text: "The column was at the table too. Nobody had invited it. On Saturday night under a sprinkler she had said nine days, and it was Wednesday, and that made five. He did not ask. He did not look at her as though he were not asking. He ate a chip. She knew he was not asking; she turned a page, and without looking up she reached across the table and set the pepper down beside his tray. He had not asked for that either." },
    { t: 'p', text: "There was another thing at the table that nobody had invited. It was a word, and it was in his pocket. *Customary.* It had been there since Tuesday morning, since a fourth-floor room in Wells with a roster on the table. Lincoln knew it was there. He looked at Wes once, across the roll, with his eyebrows a sixteenth of an inch higher than they had been." },
    { t: 'p', text: "Wes shook his head a quarter of an inch. *Not here.*" },
    { t: 'p', text: "“Quite,” said Lincoln, and drank his hot water." },
    { t: 'p', text: "At twenty to one she folded the paper along its old creases with the corrections inside. “I have a two o’clock in Ernie Pyle that will run until four, and a man who wishes to discuss the font.” She stood. “Kincaid. Mr. Zhou.”" },
    { t: 'p', text: "Her hand, picking up the paper, was nowhere near his. Under the table, for as long as it took her to stand, the side of her shoe rested against the side of his. It was there while her chair went back. It was there while she put the paper under her arm. Then it was not. He did not move his foot. He did not look down. She went away across the room with her coffee, and did not look back, and he could not have said whether she knew where her foot had been." },
    { t: 'p', text: "Lincoln walked out with him as far as the doors. He had a manila envelope under his arm that Wes had not seen him come in with. It was the big kind, the kind that holds a document flat, and the address on it had been typed, on a typewriter, with the face of it turned in against his coat. Outside the doors he turned left." },
    { t: 'p', text: "“Library’s that way.”" },
    { t: 'p', text: "“I am aware of the library,” said Lincoln. “I have a standing appointment.”" },
    { t: 'p', text: "He went. He walked as he always walked, as if the sidewalk had been laid for the purpose and he was inspecting it." },
    { t: 'set', fx: { flag: { s6InstallmentSeven: true } } },
    { t: 'p', text: "At ten past three Wes was at a bus stop downtown, with a deposit slip from Walt’s envelope in his wallet and twenty minutes to get back up the hill to Ballantine, and across the street Lincoln came down the steps of the post office, empty-handed, and stopped on the bottom step to check his watch against the courthouse clock. It was the first of the month. Lincoln had a date for everything. Wes filed it under Lincoln, and the bus came." }
  ],
  next: 'the_case'
});
