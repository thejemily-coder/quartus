// S4E10 the_bleachers — "A Lap" — TIER-1 (Wes/Caroline). The women's race. Bill Armstrong Stadium, the east bleachers.
// Fri Apr 23, ~4:00–5:25 PM. Wes, Caroline, Ruth Ann. Sully 5:15 AM: 70. Ruth Ann's nurse's eye ("I do not enjoy being right about
// knees."). Caroline between them in sunglasses with a program; Reid at Zeta "building a tent as though for a coronation."
// THE KNEE: touch #13, her knee against his for a whole lap; she talks to Ruth Ann about the scoring tower; then gone. Warm "Kincaid"
// in public, to hand him the program. Call #83 stated here (short; Reid's parents' dinner): calls.count +1. Race in summary (no real
// rider; the tangle six laps out among the chasers, as first_since has it; the yellow; Teter wins, first since 2005).
// m10 s4e10m10_teter (sat | fence): he does not cross on either; both end with him at the east fence, the two girls behind him in
// the bleachers (first_since's last image). AFTERMATH (assigned): the shouting; shame, not argument; he cannot go and apologize
// because going over would be for him. NEVER: Kelsey seeing him (first_since owns it); a real rider's name; Friday's weather; a "Wes".
// Flags: teterWon, bleacherKnee, s4e10Teter. Stats: calls.count +1 (83).
// SECOND PASS: Ruth Ann's cushion, brought for him ('I was raised on benches.'; 'He was told.'); after the plan lines: 'Bring the half-sheet.'
// and one sentence of his anticipation. Plan lines and calls.count untouched.
PART('the_bleachers', {
  title: "A Lap",
  location: "Bill Armstrong Stadium · the east bleachers",
  time: 'Fri Apr 23, 2010 · 4:00 PM',
  pov: 'wes',
  heat: 3,
  blocks: [
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "70.", time: 'Fri 5:15 AM' },
      { from: 'wes', text: "70.", time: 'Fri 7:31 AM' }
    ] },
    { t: 'p', text: "The women went off at four o’clock with a sound he had not expected, a long soft tearing, like a zipper the size of a stadium. Thirty-three bikes came round the first turn in a pack, close enough to touch wheels, and the cinders went up behind them in a low red haze and hung there. The pits ran down the front stretch, thirty-three of them, each with its crew crouched at the line. The east bleachers were aluminum and full, and every time the pack came by the whole row felt it in the seat." },
    { t: 'p', text: "He was sitting on the flat blue cushion. Ruth Ann had carried it from Read under her arm, and had held it out to him across Caroline before he could sit down." },
    { t: 'p', text: "“Caroline said that you would bring nothing,” she had said. “I do not need it. I was raised on benches.”" },
    { t: 'p', text: "“He was told,” Caroline had said, to the program." },
    { t: 'p', text: "He had taken it. Lincoln had ruled the cushion a member, Ruth Ann said, and a member could be lent." },
    { t: 'p', text: "Ruth Ann had never seen a race of any kind. She had told them so at the gate, as she might have told them her blood type. She sat on the far side of Caroline with her hands folded on her knees and watched it with total attention, as if she expected to be examined on it." },
    { t: 'p', text: "By lap twenty she had worked out the exchanges. By lap thirty she was watching nothing else." },
    { t: 'p', text: "“That one,” she said, and lifted one finger, as rider after rider came off a bike in the pits and another went on. “The girl in green. She has hurt her knee and she is not telling them.”" },
    { t: 'p', text: "“How do you know?”" },
    { t: 'p', text: "“She got on with the other leg first.”" },
    { t: 'p', text: "Next time round, the girl in green came into her pit and got off and went three steps toward the wall, and on the third step her right leg would not hold her, and two of her crew caught her under the arms." },
    { t: 'p', text: "Ruth Ann watched them sit her down. “I do not enjoy being right about knees,” she said." },
    { t: 'p', text: "Caroline sat between them in sunglasses, with a program open on her lap and a pencil. She was annotating it. There was a tick beside every exchange she approved of and a small cross beside the rest. Reid was at Zeta. “They are building a tent,” she had said at the gate, “as though for a coronation. I have been asked to admire it on Saturday and have agreed to.”" },
    { t: 'p', text: "She was warm. She had been warm all week, and today it was simply the climate she lived in. She had been first up the steps, and had saved three seats with her coat, her bag and a look." },
    { t: 'p', text: "Then the row filled." },
    { t: 'p', text: "A big kid in a Foster shirt came up the steps with two friends and a tray of nachos and sat down hard on Ruth Ann’s far side, and the whole row shifted a foot toward Wes. Ruth Ann moved over. Caroline moved over. Her knee came against his." },
    { t: 'p', text: "It stayed." },
    { t: 'p', text: "She did not move it. She was talking to Ruth Ann about the scoring tower, a white box on stilts at the far end of the straight, and about whether the men inside it were counting laps by hand, and if so, what they did when they lost count. She was entirely occupied with it. Her knee lay against the side of his, through her jeans and his, warm and quite still, as if it had been put there on purpose and left." },
    { t: 'p', text: "He did not look down, and neither did she." },
    { t: 'p', text: "He counted it. He did not mean to. Teter’s rider was out in front of the pack, and he watched her go down the back straight and into turn three, round the far end, and down the front stretch under them with the whole row feeling it in the seat. Then back up the other side, into the turn. Then round again. One lap." },
    { t: 'p', text: "“—which would mean,” Caroline said to Ruth Ann, “that the entire outcome rests with a man in a box with a pencil, which I have no objection to.”" },
    { t: 'p', text: "Then the kid with the nachos stood up to yell at something and the row shifted back, and it was gone." },
    { t: 'set', fx: { flag: { bleacherKnee: true } } },
    { t: 'p', text: "She went on talking. She turned a page of the program. Then she held it out to him, open, with her pencil on the place." },
    { t: 'p', text: "“Kincaid. Lap sixty. Tell me whether I’m right about that exchange or whether I’m being unkind.”" },
    { t: 'p', text: "She said it in front of a hundred people, and she said it like a first name." },
    { t: 'p', text: "He told her she was right and a little unkind. She said that was the best kind of right, and took the program back." },
    { t: 'p', text: "Around lap seventy she said, not looking at him, that tonight’s call would be short. Reid’s parents had driven down for the race and there was a dinner, and she would be late, and tired, and she would ring anyway, but briefly." },
    { t: 'p', text: "“That’s fine,” he said." },
    { t: 'p', text: "It was nearly true. She nodded as if it had been entirely true, and made a tick in the margin." },
    { t: 'p', text: "“Tomorrow is another matter,” she said, to the program. “Zeta will want me until the tent has been sufficiently admired. After that I am crossing the street, Kincaid. To your yard. I should like a chair, and I should like it to be a good one.”" },
    { t: 'p', text: "“I’ll hold one.”" },
    { t: 'p', text: "“See that you do. I shall be late, and I shall not be sorry, and you will be pleased to see me regardless.” She made another tick, though nothing on the track had earned it." },
    { t: 'p', text: "“Bring the half-sheet,” she said. “I owe a signature, and I pay in a good chair.”" },
    { t: 'p', text: "The pack went round twice after that and he did not see it. He was a day ahead, in a back yard, going through the chairs in his house for one that was good enough." },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "Teter stayed out front for most of the afternoon. With six laps left there was a tangle behind the leader, two bikes down in the far turn among the teams chasing her and a third going over them, and the yellow flag came out, and the whole stadium made one sound and then held still. Both girls got up. Then it was the last lap, and Teter came round under the checkered flag in front, for the first time since 2005, and Teter’s corner of the stands came apart." },
    { t: 'set', fx: { flag: { teterWon: true } } },
    { t: 'p', text: "He knew where she was before he looked." },
    { t: 'p', text: "He had known since the first lap. There was a bedsheet banner hung between two poles on the infield side of the turn-three fence, sky blue and yellow. Twenty yards down from it, on the bottom rail, there was a girl in a Teter T-shirt two sizes too big. A yard behind her stood somebody in a gray quarter-zip with her arms folded. Teter was her dorm. Half that team ate in her dining hall." },
    { t: 'p', text: "Now she was hanging on the fence by both arms with her head down between them. From the east bleachers he could not tell if she was laughing or crying. He thought it was both. He thought he knew which one came second." },
    { t: 'choice', id: 's4e10m10_teter', style: 'action', prompt: "*Teter has won. She is on the fence at turn three.*", options: [
      { tag: 'Stay', text: "Stay sitting.",
        fx: { flag: { s4e10Teter: 'sat' }, log: "Fri Apr 23, the women's race. Teter won. I stayed in my seat and didn't go over." },
        blocks: [
          { t: 'p', text: "He stayed where he was. The row stood up around him to cheer and he sat in it with his hands on his knees, and watched." },
          { t: 'p', text: "When it began to thin he got up to let the nacho kid and his friends out past him, and went down the steps ahead of them to clear the way, and ended at the bottom with nowhere to go but the rail. He stood at it. There was nothing in his hands." }
        ] },
      { tag: 'Fence', text: "Go down to the fence.",
        fx: { flag: { s4e10Teter: 'fence' }, log: "Fri Apr 23, the women's race. Teter won. I went down to the fence. I didn't cross." },
        blocks: [
          { t: 'p', text: "He got up and went down the bleacher steps to the fence. He did not decide to. He was simply at the bottom, an arm’s length from the chain link, with the whole infield in front of him and her on the other side of it." },
          { t: 'p', text: "There was a gate fifty feet down, open, with a man in an orange vest beside it letting people through. He looked at the gate. He did not go toward it." }
        ] }
    ] },
    { t: 'p', text: "Behind him, a few rows up, Caroline had stopped writing. She had seen where he was looking. She looked at the track." },
    { t: 'p', text: "He did not go over." },
    { t: 'p', text: "He had shouted at her. On Monday, on the steps of her building, with people going by, he had raised his voice in anger at a girl for the first time in his life, and he had heard it come back off the stone. He had not said he was sorry. He wanted to say it so badly that he could feel the shape of it in his mouth." },
    { t: 'p', text: "And that was the trouble with it. If he crossed the infield now, on her best day, and stood in front of her with her face wet and her sister watching, it would not be for her. It would be so that he could have said it. She would have to stand there and receive it, on the day her dorm won, so that he could walk back across the cinders lighter than he came." },
    { t: 'p', text: "So he stood at the east fence with his hands at his sides and looked across the whole width of the infield, and did not go, and it was the only clean thing he could find to do, and it felt like nothing." }
  ],
  next: 'first_since'
});
