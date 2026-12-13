// S5E05 capped — "Capped" — TIER-1 (Wes/Caroline, by phone). CALLS #120 (Tue Jul 13, 11:50 PM; max 300 words) and #121 (Thu Jul 15, 9:55 PM EDT).
// The Kincaids' back step. (#119, Sun Jul 11, is sunday_catcher's.)
// #120: small. Her internship's supply closet; his pour cured without a crack; she hates the second sentence of the Pilsen draft; he tells her
//   that is the one doing the work.
// Thu Jul 15: V the well is capped (first time no oil since April); the kitchen radio; Jim "Hm."; Teddy's question nobody can answer.
// E. READE'S PILSEN PIECE: REFERENCED ONLY (paraphrase; an unnamed street; no building, no address, nothing of the sealed file; the one
//   printed sentence is the second sentence from #120). THE RITUAL, THIRD TIME: he reads; "Your one note."; one note; s5ReadeRitual 3.
// E4 READ R16 (s5e4Note: paragraph | word | name; REAL = word; verified vs s5e04.js: Jun 17 "rather", Jul 1 the second "gentleman"; her
//   "I begin to suspect you of a policy." was said Jul 1 and is referred to here as said, not re-coined): her line before the note, ONE if-block: she expects a cut.
// m7 s5e05m7_note (keep | verb | last) -> s5e5Note; no stat fx.
// IDS thread: Pohl's six hundred on the trustees (240 on Jun 23; 310 now); one sentence read. Knowing callback (hers): "cross the street to read".
// Ruling 18: "Sunday's out. Tuesday." / the half second / "Tuesday, then." She asks nothing. Friday week is eight days off; nobody says the number.
// NEVER: where he will be Sunday; the piece's sealed interest; "three weeks" re-quoted; the Fifth Paper (the candle's); his "Caroline"; her "Wes".
// Flags: s5e5Note, s5ReadeRitual 3. fx: calls.count +2 (-> 121). Touches: none.
PART('capped', {
  title: "Capped",
  location: "Carmel · the Kincaids’ back step",
  time: 'Tue Jul 13, 2010 · 11:50 PM EDT',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "Tuesday’s call was a small one, and he had come to like the small ones best. She had learned that day that her firm kept its supply closet locked and its client files out on a credenza. When she remarked on it, a man had told her that pens walked. “I have been four days a week on that floor since June,” said Caroline, “and tonight I know what it is afraid of.”" },
    { t: 'p', text: "He told her that Friday’s slab had come out from under its blankets without a crack in it. Walt had walked the length of it and found nothing to say, and had said so." },
    { t: 'p', text: "“I have gone back to the Pilsen one,” she said. “It is filed and cannot be helped. I hate the second sentence.”" },
    { t: 'p', text: "“Read it.”" },
    { t: 'p', text: "“You are not to have it before Thursday. Those are the rules.”" },
    { t: 'p', text: "“You brought it up.”" },
    { t: 'p', text: "There was a breath. Then she said it fast, like someone showing a cut finger: *“It is not a street that has been discovered, and it keeps a close eye on the people who think that they have.”*" },
    { t: 'p', text: "“That’s the one doing the work.”" },
    { t: 'p', text: "“It has an opinion in it.”" },
    { t: 'p', text: "“It’s got the whole thing in it. The rest of them are standing on it.”" },
    { t: 'p', text: "“You have not read the rest of them.”" },
    { t: 'p', text: "“I will Thursday.”" },
    { t: 'p', text: "“Then I shall go on hating it until Thursday,” said Caroline, “and we shall see which of us is right. Good night, Kincaid.”" },
    { t: 'card', kind: 'time', text: "THURSDAY, JULY 15" },
    { t: 'p', text: "On Thursday the well was capped. It came over the kitchen radio at supper, between the weather and the ball scores: for the first time since April there was no oil going into the Gulf of Mexico. His father said, “Hm,” and salted his corn. Teddy asked how you put a cap on a hole in the bottom of an ocean. There was a surgeon at the table, and a woman who had taught English for twenty-four years, and a man who tied steel, and not one of them could tell him." },
    { t: 'p', text: "At twenty to ten he was on the step with the laptop on his knees. The piece had been up since a minute past midnight. He had read it on Garland’s tailgate at lunch, and he read it again now under the small capitals, ***E. READE.***" },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Thu 9:55 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, flag: { s5ReadeRitual3: true } } },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“It’s up.”" },
    { t: 'p', text: "“It has been up for twenty-two hours. I have not looked. Read.”" },
    { t: 'p', text: "He read. It was a street in Pilsen on a Saturday morning, and it did not say which street. A woman sold tamales out of a blue cooler at a corner, and presided there; she knew what school every child went to, and asked after grades. A man on a ladder was putting the blue back into a mural, the same blue, from the same can. Two young men in good shoes were measuring a storefront with a tape, and the whole block watched them do it without anybody turning a head." },
    { t: 'p', text: "He knew the street. He had walked down it beside her in June, in a red hat, the day after the parade. He read the second sentence exactly as she had given it to him on Tuesday, and it held up everything after it, as he had said it would. He read to the end, which was the tape measure going back into its case." },
    { t: 'p', text: "“Your one note,” said Caroline." },
    // E4 READ R16 (s5e4Note): her line before the note; she expects a cut. One if-block; all three options written.
    { t: 'if', cond: "f.s5e4Note === 'paragraph'", then: [
      { t: 'p', text: "“I am ready for it. In June you had a paragraph off me, and two weeks ago a word. I have been through this one with a pencil to see what you would want next, and I have it down to three places.”" }
    ], else: [
      { t: 'if', cond: "f.s5e4Note === 'word'", then: [
        { t: 'p', text: "“I am ready for it. You have asked me for a single word twice running: a *rather* in June, and my second *gentleman.* I said then that I suspected you of a policy, and I have prepared against one. I have been through this with a pencil to see which word you would want next, and I have it down to three.”" }
      ], else: [
        { t: 'p', text: "“I am ready for it. In June you gave me a wish, and I sent it back, and since then you have asked for one word at a time. I have been through this one with a pencil, and I have it down to three places.”" }
      ] }
    ] },
    { t: 'choice', id: 's5e05m7_note', style: 'dialogue', prompt: "*“Your one note.” She has a pencil on three places.*", options: [
      { tag: 'Keep', text: "“The second sentence. Keep it.”",
        fx: { flag: { s5e5Note: 'keep' }, log: "Thu Jul 15, the back step. I read her the Pilsen piece. My one note was to keep the second sentence." },
        blocks: [
          { t: 'p', text: "“The second sentence,” he said. “Keep it.”" },
          { t: 'p', text: "“It is printed. It is kept.”" },
          { t: 'p', text: "“Keep it anyway. That’s the note.”" },
          { t: 'p', text: "The signal ticked. “A note takes something out, Kincaid. That is what a note is for.”" },
          { t: 'p', text: "“You said I got one. You never said which direction.”" },
          { t: 'p', text: "“No. I did not.” He heard the pencil go down on a table. “It was not one of my three places. Then it is the first note of yours that I have ever obeyed, and I obeyed it on Monday, before it was given. I shall not make a practice of that.”" }
        ] },
      { tag: 'Exact', text: "“She’s not ‘presiding.’ She’s selling tamales.”",
        fx: { flag: { s5e5Note: 'verb' }, log: "Thu Jul 15, the back step. I read her the Pilsen piece. My one note was the verb she gave the tamale woman." },
        blocks: [
          { t: 'p', text: "“The woman with the cooler,” he said. “You’ve got her *presiding.* She’s not presiding. She’s selling tamales.”" },
          { t: 'p', text: "“She is doing both. I stood at that corner for forty minutes and was asked about my grades.” He heard the pencil go down on a table. “It was the first of my three places, and it is a fair note. The word stays. I should like it on the record that you found it.”" }
        ] },
      { tag: 'Plain', text: "“Don’t end on the tape measure. End on her.”",
        fx: { flag: { s5e5Note: 'last' }, log: "Thu Jul 15, the back step. I read her the Pilsen piece. My one note was to end on the tamale woman, not the tape measure." },
        blocks: [
          { t: 'p', text: "“The last line,” he said. “You end on the two guys and the tape measure. End on her. She’s the street.”" },
          { t: 'p', text: "“She is the street, and they are the ending. That is the whole of what I went there to say, and I should be a coward to move it.” He heard the pencil go down on a table. “It was the third of my three places. It stays. You are getting harder to ignore, which I had not budgeted for.”" }
        ] }
    ] },
    { t: 'p', text: "“There is other copy,” she said. “Pohl has written. She would like her six hundred words on the trustees by the first of August, and she has asked in a subject line how many exist. Three hundred and ten exist. I am going to read you one sentence of them. You are to give me nothing for it; you have had your one.”" },
    { t: 'p', text: "He waited. She read it in the other voice, the one with her own name on it." },
    { t: 'p', text: "*“The trustees meet four times a year, and at three of the meetings nothing is decided, which is how a reporter learns to attend the fourth.”*" },
    { t: 'p', text: "“That’s a real one.”" },
    { t: 'p', text: "“I told you in June that there was not a sentence in the lot I should cross the street to read. There is now one. I am told the others will follow it if I am patient.” A page turned over. He knew which book it was." },
    { t: 'p', text: "“Sunday’s out,” he said. “Tuesday.”" },
    { t: 'p', text: "There was half a second with nothing in it. He had learned the lengths of her silences on this step, one summer night after another, and that one was not a length he knew." },
    { t: 'p', text: "“Tuesday, then,” said Caroline." },
    { t: 'p', text: "She did not ask him anything. It was her own rule, and she kept it as she kept all of them, without leaning on it. The Friday after this one was eight days off. He knew the number and so did the planner, and neither of them said it." },
    { t: 'p', text: "“Go to bed. You read the tape measure very well; you slowed down for the wrong men, and it was right.” The line went quiet." }
  ],
  next: 'the_top'
});
