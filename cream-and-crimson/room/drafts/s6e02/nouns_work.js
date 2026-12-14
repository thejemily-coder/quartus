// S6E02 nouns_work — "A Noun's Work" — TIER-1 ★ (R4: "customary" passed on without a name; "Lincoln."). Group B. sc 9, cap 1,400.
// Tue Sep 7, 2010, noon (the house mail) and 4:50 – 5:25 PM. The Lambda Nu front hall; the Saab, in daylight, top up, from the Kelley
//   side of campus to the kerb outside Ernie Pyle Hall. Nothing touches on the street. REVISION (S6E02-11): after "customary" is passed on she turns into a
//   service drive behind a building (unnamed), checks both ways, and gives him ONE QUICK KISS (K6; hers; her fist under the knot of his tie; about a second).
//   Then the kerb, and two fingers on the Hamilton's strap. He goes to Piper's that night with it still on him (rule_three plays that in his interior).
// PROVISIONAL E1 blocks (three, each one if-chain, every option written):
//   P13 s6e1Maggie (yes | today | dodge): the second line of Ellen's card.
//   P14 s6e1Teddy (ruling | mom | chief): the card's P.S.
//   P11 s6e1Customary (hold | argue): whether he has already tried a defense of the word (9.3). Must agree with session_two's P11 (8.4).
// c4 ★ s6e02c4_customary (verbatim | paraphrase) -> s6CustomaryPassed. No name on it on either option. Sets s6LincolnGuessed (fixed).
// In-episode read: s6CustomaryPassed selects her "Lincoln." follow-up line (both written).
// Seams: session_two (the word a week in his pocket) -> here; here -> open_house (5:42 call; 6:30) -> rule_three (11:10). The last
//   paragraph here and rule_three's interior paragraph are the same thought at two hours.
// Her Thursday email (400 words, to Lincoln, copied to Counsel) is promised here and paid in the_program.
// NEVER: a kiss on the street or at the kerb; more than the one quick kiss; Lincoln named by Wes; Caroline learning it was held a week; the column; Piper named.
// Caroline: exterior only; no contractions.
PART('nouns_work', {
  title: "A Noun’s Work",
  location: "Bloomington · the Lambda Nu front hall; then the Saab, Tenth Street to Ernie Pyle Hall",
  time: 'Tue Sep 7, 2010 · 12:05 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "There had been no mail on Monday, because the post office knew it was a holiday even if the university did not, and so Tuesday’s came in a double handful. Drew had sorted it across the hall table by floor. On the third-floor pile, under a bank statement of Sully’s, there was a small square envelope addressed in green felt-tip." },
    { t: 'p', text: "He knew the pen. She kept it behind her ear and graded with it. He opened the envelope standing up, with his tie on, beside a man looking for his other shoe. It was a plain white card. His mother did not buy cards with things printed in them. She held that the people who wrote those did not know her children." },
    { t: 'beat', text: "*Eat something.*" },
    // PROVISIONAL E1 — P13 (s6e1Maggie): the card's second line. One if-chain; every option of s6e01c10 written.
    { t: 'if', cond: "f.s6e1Maggie === 'today'", then: [
      { t: 'p', text: "Under it, smaller: *Maggie says to ask you tomorrow. It has been four tomorrows.*" }
    ], else: [
      { t: 'if', cond: "f.s6e1Maggie === 'dodge'", then: [
        { t: 'p', text: "Under it, smaller: *Maggie says you asked after the hospital. Nobody asks after the hospital.*" }
      ], else: [
        { t: 'p', text: "Under it, smaller: *Maggie says you said yes. I had it first.*" }
      ] }
    ] },
    // PROVISIONAL E1 — P14 (s6e1Teddy): the card's P.S. One if-chain; every option of s6e01m7 written.
    { t: 'if', cond: "f.s6e1Teddy === 'mom'", then: [
      { t: 'p', text: "And along the bottom edge, where she had run out of card and turned it: *P.S. The bailiff sends her regards.*" }
    ], else: [
      { t: 'if', cond: "f.s6e1Teddy === 'chief'", then: [
        { t: 'p', text: "And along the bottom edge, where she had run out of card and turned it: *P.S. He is still wearing the shirt.*" }
      ], else: [
        { t: 'p', text: "And along the bottom edge, where she had run out of card and turned it: *P.S. He has looked up “venue”.*" }
      ] }
    ] },
    { t: 'p', text: "It was not signed. She had never seen the need. He read it once more and put it in his shirt pocket. There was an index card in there already, in a different hand, small and slanted, that said *16 across the bottom. 11 high. Spider fitter.* He put his mother behind it. Then he went down the hall to the kitchen and ate a turkey sandwich standing at the counter. It counted." },
    { t: 'card', kind: 'time', text: "4:50 PM" },
    { t: 'p', text: "She was at the kerb when he came out of his last class. The top was up and the engine was running, and she had both hands on the wheel. She was on the desk at half past five, and until midnight, and she had offered him the four blocks between. He got in with his book bag on his knees." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "Her bag stood on the seat between them, the brown one, zipped along its whole length, upright as a chaperone. She pulled out into a street full of people going home from accounting. It was broad day. There was a bus ahead of them and bicycles on both sides, and at every crossing forty undergraduates looked into the car because it was a car. Anybody on that street could have said who was in the navy Saab and how they were sitting. They were sitting like two people in a driver’s-education film." },
    { t: 'p', text: "Nothing touched. On Saturday morning, in a parking lot, a good deal had. On Monday night, between two shelves, it had again. The eighteen inches between the seats had a temperature now that it had not had in August. He looked at her mouth once. He did not mean to. He knew some things about it that he had not known last Tuesday." },
    { t: 'p', text: "“No,” Caroline said. She said it to the rear-view mirror, pleasantly, as she might have declined a second cup. She did not look round, and the car did not slow." },
    { t: 'p', text: "“I didn’t say anything.”" },
    { t: 'p', text: "“You were about to look at me again. I am driving past the School of Education. Have something to say to me instead.”" },
    { t: 'p', text: "He did have something. He had had it for a week, since a Tuesday morning in a seminar room, and in that week there had been no minute when it would not have been absurd. This was the minute. Both her hands were occupied, and she had asked." },
    { t: 'choice', id: 's6e02c4_customary', style: 'dialogue', prompt: "A word that has been in his pocket for a week.", options: [
      { tag: 'Verbatim', text: "Give it in the objector’s own words: “doing a noun’s work.”",
        fx: { flag: { s6CustomaryPassed: 'verbatim', s6LincolnGuessed: true }, log: "Tue Sep 7, the Saab. Passed on the objection to 'customary' in the objector's own words. No name on it." },
        blocks: [
          { t: 'p', text: "“Someone I’d trust on a sentence,” he said, “says ‘customary,’ fourth paragraph, the trustees piece—”" },
          { t: 'p', text: "Her eyes came off the bus and went back to it." },
          { t: 'p', text: "“—is doing a noun’s work. That it’s standing where a fact should be, wearing the fact’s coat.”" }
        ] },
      { tag: 'Paraphrase', text: "Put it in his own: “standing where a fact should be.”",
        fx: { flag: { s6CustomaryPassed: 'paraphrase', s6LincolnGuessed: true }, log: "Tue Sep 7, the Saab. Passed on the objection to 'customary' in my own words. No name on it." },
        blocks: [
          { t: 'p', text: "“Someone I’d trust on a sentence,” he said, “says ‘customary,’ fourth paragraph, the trustees piece—”" },
          { t: 'p', text: "Her eyes came off the bus and went back to it." },
          { t: 'p', text: "“—I think it’s standing in for something you could have just said. A fact. A number of years.”" }
        ] }
    ] },
    // PROVISIONAL E1 — P11 (s6e1Customary), beat 9.3: whether he has already tried a defense. One if-block; both options of s6e01c3 written.
    { t: 'if', cond: "f.s6e1Customary === 'argue'", then: [
      { t: 'p', text: "“I argued it for you,” he said. “For the record. I said it was the trustees’ own word. I lost with it. There aren’t any quotation marks.”" },
      { t: 'p', text: "“Then I shall not lead with that,” said Caroline. It was all she said. To the objection itself she gave no answer whatever." }
    ], else: [
      { t: 'p', text: "He had no defense of the word to offer her, and he offered none. He had promised to carry it, and he had carried it. He set it down and took his hands off it." },
      { t: 'p', text: "She gave it no answer whatever." }
    ] },
    { t: 'p', text: "There was a red light at the corner. She stopped for it, and unzipped the bag eight inches without looking, and took out a newspaper folded in four. It was the *Daily Student* from August, gone soft at the creases. She carried it. He had not known that she carried it. She laid it against the wheel and read her own fourth paragraph through. Her lips did not move, and her thumb moved down the column at the speed she read copy for other people." },
    { t: 'p', text: "The light changed. She put the paper back in the bag and drew the zipper shut, and drove on half a block." },
    { t: 'p', text: "“Lincoln,” she said." },
    { t: 'p', text: "It was not a question. He looked out of his own window. There was a girl out there on a bicycle with a cello on her back, and he gave her his whole attention." },
    { t: 'if', cond: "f.s6CustomaryPassed === 'paraphrase'", then: [
      { t: 'p', text: "“You have translated him. I can hear the original under it, like a hymn.” She changed up. “You need not confirm it. You have a face like a returned check.”" }
    ], else: [
      { t: 'p', text: "“‘Wearing the fact’s coat.’ Nobody else in Indiana would dress an adjective.” She changed up. “You need not confirm it. You have a face like a returned check.”" }
    ] },
    { t: 'p', text: "He said nothing to the cello." },
    { t: 'p', text: "“You may tell your source that I have received it,” Caroline said. “You may not tell him that I enjoyed it.”" },
    { t: 'p', text: "She had, though. Her shoulders went down. Her chin went up a quarter of an inch, as it did when a section editor brought her something worth being rude about. Since Saturday every sentence that she had said to him had had to be weighed first. This one was about an adjective, and anybody on the street might have heard it." },
    { t: 'p', text: "She argued it for four blocks. She argued it to the windshield." },
    { t: 'p', text: "“The review is held every August. It was held last August and the August before that. A thing done every year in the same month by the same nine people is a custom, and the adjective for a custom is not in dispute. That is one. Two. It is what the trustees themselves call it. The word reports a claim, and he will say that a claim wants quotation marks, and he will be wrong. One does not put quotation marks on a habit. One puts them on a remark.” She took a corner. “Three. If I had written ‘the review the trustees hold each August when nobody is in town to attend it,’ I should have been editorializing in a news story in the fourth paragraph. A desk would have taken it out. I *am* the desk. The adjective is carrying all of that, quite legally, in six letters fewer than he would like.”" },
    { t: 'p', text: "“Nine letters,” he said. “Customary.”" },
    { t: 'p', text: "“Fewer than *his* version, Kincaid. Do keep up.” She was very nearly smiling at a stop sign. “I shall put it in writing. He will want it in writing. He will want it numbered.”" },
    { t: 'p', text: "“He’d want a copy sent to counsel.”" },
    { t: 'p', text: "“Counsel will be copied. Counsel will find that he has nothing to add.”" },
    { t: 'p', text: "She did not take the turn for Ernie Pyle. She went a block past it and turned in behind a building that he could not have named, down a service drive, between a loading dock with its door rolled shut and a line of white university vans parked nose to tail. She stopped beside the last van. She left the engine running." },
    { t: 'p', text: "She looked in the mirror. She looked along the drive ahead, and then behind, over her shoulder, as she had looked along a cross-aisle on Monday. It took her about two seconds." },
    { t: 'p', text: "“I have eleven minutes,” she said, “and I have used ten of them on an adjective.”" },
    { t: 'p', text: "She took his tie in her hand, just under the knot, and kissed him." },
    { t: 'p', text: "It was quick. It was over nearly before he had turned his head for it. Her mouth was warm and a little dry from arguing. She had the knot of his tie in her fist, and her belt was still across her. Then it was done. She had kissed him as she might have initialed a proof." },
    { t: 'p', text: "She let go of the tie and set the knot straight with one finger. She looked at his mouth to see whether she had left anything on it. She had not. She put the car in gear." },
    { t: 'p', text: "“You may not tell your source about that either,” she said." },
    { t: 'card', kind: 'time', text: "5:22 PM" },
    { t: 'p', text: "The kerb outside Ernie Pyle was thick with people. A class had let out, and two reporters whom he knew by sight sat on the low wall with one cigarette between them. She put the Saab against the kerb and took up the bag by both handles." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "They got out on their two sides. He came round with his book bag. She was standing in the open door with her back to the street, as if she had forgotten something on the seat. For one second the door and her own shoulder made a place that the kerb could not see into. She put two fingers on his wrist. They lay on the strap of the Hamilton, just below the buckle. It lasted as long as it takes to check the time." },
    { t: 'p', text: "Then she shut the door and went up the walk at a newspaper’s pace, and one of the two on the wall said, “Whitlock, the school board sent *forty inches,*” and the building had her until midnight." },
    { t: 'p', text: "He stood on the kerb. He had an open house at half past six, with a tie already on for it. And under everything else in his phone there was a text from last Tuesday that said *Tuesday.* He knew where he would be at eleven o’clock tonight. He had just got out of her car, and he had her on his mouth. It was one dry second behind a row of vans, and it had not gone anywhere. Both of those were true of the same Tuesday. He stood there a moment longer, and did not make it mean anything yet." }
  ],
  next: 'open_house'
});
