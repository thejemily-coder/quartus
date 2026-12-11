// S4E11 usual — "Its Hour" — TIER-1 (Wes/Caroline). CALL #91. The Lambda Nu porch, empty. Sun May 2, 12:05–12:11 AM.
// The desk, at its hour. "Kincaid. Report the lake." He does; she receives it well. m13 s4e11m13_roofcall (mention the roof | don't):
// she receives it pleasantly and asks NOTHING on the first; no name is said on either. "Seven. Correct." (her roll-call register).
// Seven nights, every one correct; no "Wes" since Sunday, no call run long since Tuesday's eighteen minutes. Q12: step 5, settles; voiced only in the_knot; the line held open 2-3 seconds. "Not no hours, Kincaid."
// NEVER: "Wes"; a question from her; the phrase; the Sunday word; "Good."; him naming the difference; a call back; Ruth Ann discussed;
// the roof girl's name. Flags: sevenCorrect, s4e11RoofCall. Stats: calls.count +1 (-> 91).
PART('usual', {
  title: "Its Hour",
  location: "North Jordan Avenue · the Lambda Nu porch",
  time: 'Sun May 2, 2010 · 12:05 AM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "He had sat down on the top step of Lambda Nu’s porch, beside the folding chair with the tape across its back. It was a block and a half back the way he had come, and he was not ready to be indoors. The house behind him was dark and mostly out. His nose was red from a day of wind on the lake. His hands still smelled of a gutter." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Sun 12:05 AM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, flag: { sevenCorrect: true } } },
    { t: 'p', text: "“Kincaid. Report the lake.”" },
    { t: 'p', text: "He reported it. He gave her a dock and a cooler, and an uncle who had never worn a watch teaching a knot to Tack, slowly, twice. He gave her Tack with a rope in both hands and nowhere to put it. There had been a horse on a rail on a television in the rain, and Denny laughing at it with his whole chest." },
    { t: 'p', text: "“I should like to have seen Mr. Tackett outranked by a cleat,” she said. She meant it. It was a good sentence and she gave it to him at the right moment." },
    { t: 'choice', id: 's4e11m13_roofcall', style: 'dialogue', prompt: "*There was also a roof.*", options: [
      { tag: 'Tell', text: "Mention the roof.",
        fx: { flag: { s4e11RoofCall: 'told' }, log: "Sun May 2, call #91. I told her I went up on a roof after a gutter. She said of course I did, and asked nothing." },
        blocks: [
          { t: 'p', text: "“And on the way home there was a roof,” he said. “Sig Theta. They had a water-balloon launcher tied to a gutter, and the gutter was coming off. There was a girl standing in it. I went up.”" },
          { t: 'p', text: "“Of course you did.”" },
          { t: 'p', text: "She said it pleasantly, and nothing came after it. A week ago she would have had the girl’s name out of him in four questions and enjoyed every one. Tonight she did not ask which girl. In his shirt pocket there was a telephone with a new name in it, between *Dad* and *Drew*, and she did not know it was there." }
        ] },
      { tag: 'Leave it', text: "Leave the roof out.",
        fx: { flag: { s4e11RoofCall: 'not' }, log: "Sun May 2, call #91. I reported the lake and left the roof out. She asked nothing." },
        blocks: [
          { t: 'p', text: "He left the roof where it was. It would have needed a girl’s name to explain, or the lack of one. She did not ask what else the day had had in it. A week ago she would have. In his shirt pocket there was a telephone with a new name in it, between *Dad* and *Drew*, and she did not know it was there." }
        ] }
    ] },
    { t: 'p', text: "“That’s seven for seven this week,” he said. He had not known he was going to say it." },
    { t: 'p', text: "“Seven. Correct.”" },
    { t: 'p', text: "She said it as she would have confirmed a figure in a column. He had counted them on the step before it rang, and this one made seven: every one of them hers to place, and she had not missed one. She called them *correct,* and he let it stand, though Tuesday’s had run eighteen minutes and Thursday’s had held a breath." },
    { t: 'p', text: "And she had not said *Wes* since Sunday. Not once since Tuesday’s eighteen minutes had she let a call run on until one of them forgot the hour." },
    { t: 'p', text: "“Finals begin Monday,” she said. “The desk will keep shorter hours.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“Not no hours, Kincaid.”" },
    { t: 'p', text: "It was the nearest thing to the old voice since a minute and a half on Friday. It was over before he could answer it." },
    { t: 'p', text: "“Good night.”" },
    { t: 'p', text: "“Good night,” he said." },
    { t: 'p', text: "The line did not close. For two or three seconds he could hear the room at Read around her, and her in it. He waited. Nothing came. Then it closed." },
    { t: 'p', text: "Six minutes. He put the phone away and stayed where he was, under her name on a strip of tape. Across the street a suspended house had every light on." },
    { t: 'p', text: "By any count he knew how to keep, it had been a good week." },
    { t: 'p', text: "He had said it aloud once, on the dock, to the one man who would not repeat it. Tack had called it a quiet, and said he was reading it. He read it again from the step, and it came out the same. Thursday stood: he had seen across a tray that she was upset, and he did not unsee it. A woman like that did not come apart over a thing. She decided, and then she was gracious about it. None of it took anything off the bench at Read; that was a good thing, and it was still his. And tomorrow, a little after midnight, he would be wherever the telephone was. But she had made up her mind. He was to go and have his good week, and the weeks after it, with a girl she had no corrections for, and the desk would keep its hours so that nobody could say it had dropped him. He did not know that. He knew what it looked like. It hurt in a place he had not planned for." }
  ],
  next: 'pencil'
});
