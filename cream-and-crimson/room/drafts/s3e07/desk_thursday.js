// S3E07 desk_thursday — "Was the Source Plain" — TIER-1 (Group A, the desk). Call #32, Thu Feb 11, 11:50 PM; card 8:40. calls.count 31 -> 32.
// Beat-reporter register. Kelsey's finding quoted verbatim ("Aw, good, she needs it."); the desk is obliged to her, plainly.
// Major e7c4_plain (repairFiled kept|shape|word). 'shape' is hidden on kRepair 'joke' (nothing true was said on that bench, so there is
// no shape to file); on 'joke' the first option's text drops "Plain." so that what he files is true on every road.
// On kRepair 'road' ONLY, the fixed block: he tells her Kelsey has the Range Line outline, and that Kelsey knows Caroline has it. Her
// "sole subscriber" remark is the one small dry jealousy line (MUTUAL JEALOUSY): about the desk's own vanity, caught and enjoyed by him,
// closed at once by her own second finding. Never a word or a pause against Kelsey. No meter. On plain/joke nothing stands in for it.
// No "Wes"; no tell; "more to say" not paid or alluded to; nothing about Sunday, Reid or roses; wes.belief does not move.
// National presidents per S3E05 (Winship 1911/1919, Day 1926, Frye 1933, Tolliver 1947).
PART('desk_thursday', {
  title: "Was the Source Plain",
  location: "Teter Quad, the second-floor hall · the lot behind Read (heard)",
  time: 'Thu Feb 11, 2010 · 11:50 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "“Five minutes,” he had said at the door, with the phone already lit in his hand, and Kelsey had waved a toothbrush at him without turning round. It was a blue toothbrush. She was brushing her teeth to a song and had reached the bridge." },
    { t: 'p', text: "The second-floor hall of Teter had every third light on. He stood by the fire extinguisher in his socks, which was where he stood. Behind one of the doors somebody was reciting the Greek alphabet to a roommate, and the roommate was correcting it." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: '11:50 PM' }
    ] },
    { t: 'p', text: "Ten to twelve. One ring." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "She was in the car. He could hear the blower, and the small tick the Saab made when it sat with its lights on, and under both the quiet of a lot after the plows have been through." },
    { t: 'p', text: "“The desk has nine minutes and no paddle. The paddle is finished. It is the best paddle in the room and the desk is not permitted to say so.”" },
    { t: 'p', text: "“You just said so.”" },
    { t: 'p', text: "“To a correspondent, in a parking lot. It does not count as saying.” A page went over. “The desk slept forty minutes today and three hours since. It is a new woman. It wishes that noted and not remarked upon.”" },
    { t: 'p', text: "“Noted.”" },
    { t: 'p', text: "“You are remarking. The desk can hear it.”" },
    { t: 'p', text: "“One item,” he said. “The third party has been told the desk napped.”" },
    { t: 'p', text: "There was a beat. He heard her leave it empty." },
    { t: 'p', text: "“Her finding was, ‘Aw, *good,* she needs it.’”" },
    { t: 'p', text: "“…The third party is correct. **The desk is obliged to her. Enter that it is obliged.**”" },
    { t: 'p', text: "“Entered.”" },
    { t: 'p', text: "“Good. Then the desk has business of its own.” Her voice took on the briskness of somebody opening a notebook to a marked page. “It issued an instruction on Wednesday and has had no report of compliance. It follows this story closely. It has followed it since a scarf and nineteen doors, and it would like to know how it came out.”" },
    { t: 'p', text: "“You want to know if the source was plain.”" },
    { t: 'p', text: "“The desk wants to know whether it is still in the advice business. It was a new line for it.”" },
    { t: 'choice', id: 'e7c4_plain', style: 'dialogue', prompt: "*She gave the instruction. She is owed the result. How much of the bench goes with it?*", options: [
      { tag: 'Keep it hers', text: "“{{f.kRepair === 'joke' ? 'Mended.' : 'Plain. Mended.'}} What she said on the bench is hers; the correspondent is not filing it.”",
        fx: { flag: { repairFiled: 'kept' } },
        blocks: [
          { t: 'if', cond: "f.kRepair === 'joke'", then: [
            { t: 'p', text: "“Mended. What she said on the bench is hers; the correspondent is not filing it.”" }
          ], else: [
            { t: 'p', text: "“Plain. Mended. What she said on the bench is hers; the correspondent is not filing it.”" }
          ] },
          { t: 'p', text: "“Good.” It came at once. “The desk withdraws the half of its question that was not its business, and thinks better of the correspondent for making it withdraw.”" },
          { t: 'p', text: "“It was a good bench. That part I can file.”" },
          { t: 'p', text: "“A bench. In February.” A pencil made a mark. “The desk will run that much and no more.”" },
          { t: 'p', text: "“What’s the head on it?”" },
          { t: 'p', text: "“‘Parties Reconciled; Bench Unharmed.’ Page six. The desk does not put good news on the front. It only encourages people.”" }
        ] },
      { tag: 'File the shape', text: "Give her two sentences: what the voice is for, and what he said about the hand.",
        cond: "f.kRepair !== 'joke'",
        fx: { flag: { repairFiled: 'shape' } },
        blocks: [
          { t: 'p', text: "“Two sentences,” he said. “She does the voice at whatever scares her. And the correspondent told her the hand is the thing he likes least about himself.”" },
          { t: 'p', text: "“Received. Then two people said a true thing before nine in the morning. The desk has known marriages that never managed it.”" },
          { t: 'p', text: "A breath." },
          { t: 'p', text: "“The correspondent will want to consider whether the first of those sentences was his to file. The desk has it now and will not use it. It is only noting whose it was.”" },
          { t: 'p', text: "He stood in the hall with that. She was right, and she had said it in one sentence instead of a column. That was what she had asked of him on Wednesday." },
          { t: 'p', text: "“Noted,” he said. “Hers.”" },
          { t: 'p', text: "“Hers. The second sentence was yours, and the desk is glad it was said to the right person first.”" }
        ] },
      { tag: 'One word', text: "“Mended.”",
        fx: { flag: { repairFiled: 'word' } },
        blocks: [
          { t: 'p', text: "“Mended.”" },
          { t: 'p', text: "“One word.” The pencil stopped. “The desk asked for a paragraph and has been given a headline. It will run the headline.”" },
          { t: 'p', text: "“It’s a good headline.”" },
          { t: 'p', text: "“It is the best kind. It leaves the desk nothing to correct.”" }
        ] }
    ] },
    { t: 'if', cond: "f.kRepair === 'road'", then: [
      { t: 'p', text: "There was one more thing, and it was hers to know. She had told him to be plain. And she had been holding it since November without being told who else was." },
      { t: 'p', text: "“I told her about Range Line Road,” he said. “In outline. What you have.”" },
      { t: 'p', text: "There was a silence. It was exactly as long as it takes to turn a page, and at the end of it a page turned." },
      { t: 'p', text: "When she spoke it was dry, and he could hear her choosing the register." },
      { t: 'p', text: "“**The desk has held that outline alone at this university since the twenty-fifth of November. It was under the impression that it was the sole subscriber. It finds that it is not.**”" },
      { t: 'p', text: "A breath." },
      { t: 'p', text: "“**It finds, further, that she was the right person to tell, and that it was the right morning. It would like both findings entered, in that order, and it would like the correspondent not to look so pleased.**”" },
      { t: 'p', text: "“You can’t see me.”" },
      { t: 'p', text: "“The desk does not need to.”" },
      { t: 'p', text: "He was pleased. He was standing by a fire extinguisher at midnight with his whole face doing it, and he let it. The sole subscriber had filed a complaint about its circulation, a small one, in the driest voice it owned, and had then issued its own correction before he could. It was the best-edited thing he had heard all week." },
      { t: 'p', text: "“Entered,” he said. “In that order.” And then, because it was true: “She asked who else knew. I told her you did.”" },
      { t: 'p', text: "“…Then she has the masthead as well. Good.” The dryness had gone out of it. “One dislikes being a secret a nice person is keeping without knowing it.”" },
      { t: 'p', text: "She meant that plainly. He let it stand, and did not add to it." }
    ] },
    { t: 'p', text: "“The desk has two minutes and a list. National. Two, for form.”" },
    { t: 'p', text: "“Nineteen twenty-six.”" },
    { t: 'p', text: "“Ethel Corrigan Day. No relation.”" },
    { t: 'p', text: "“Nineteen thirty-three.”" },
    { t: 'p', text: "“Lucile Abbott Frye, who ended the Ethels, briefly.” The page shut. “Two for two. The desk is going in. It intends to be asleep before the correspondent has found his other sock.”" },
    { t: 'p', text: "He looked down. He was wearing both. He did not report it." },
    { t: 'p', text: "“Good night, Kincaid.”" },
    { t: 'p', text: "“Good night, Whitlock.”" },
    { t: 'beat', text: "*8:40*" },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, log: "Thu Feb 11. Call thirty-two. The desk asked how the bench came out." } },
    { t: 'p', text: "He went back in. The song had finished some time ago. Kelsey was asleep on top of the quilt with one sock on and the lamp still burning on the rail, and the toothbrush was standing in a mug on the desk with its head up." },
    { t: 'p', text: "He climbed the ladder and turned the lamp off." }
  ],
  next: 'no_number'
});
