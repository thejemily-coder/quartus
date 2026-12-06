// S3E04 porch_both — Group C. S3 caps: romance 30, others 20.
// e4m3_coat: brickAfter ('said'|'coat'). e4c8_where ★: coleAskWhere ('gym' canon expectation | 'porch'); porch: cole.thaw +1, clamp 9.
//   The fork is chosen here and played in group D (cole_gym / cole_porch, routed from desk_likes). This scene exits to seminar_due.
// WATCH stinger (room25 'watch'): Purvis kept Colin on after the others left (chapter_room end). "Keep him." / "I ain't a pet."
// The parka (Hutch) is unnamed and gets one sentence; nobody on the porch looks. Owen's Jan 8 condition quoted right.
// Colin says nothing about the note, JRD or June. "It's usually both." verbatim.
PART('porch_both', {
  title: "It’s Usually Both",
  location: "The Lambda Nu porch · North Jordan Avenue",
  time: 'Mon Jan 25, 2010 · 11:05 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Fehr came out of the house at five past eleven with the binder under one arm and the black case in the other hand, and went down the walk to a silver Impala with a rental sticker on the bumper. He opened the passenger door and put the binder on the seat, and then, after a second, reached across and belted it in. He got in on his own side and signaled to pull out onto an empty street, and went." },
    { t: 'p', text: "Across Jordan, on Zeta’s porch, a pledge in a parka sat with a clipboard on his knee and wrote for about as long as it takes to copy a license plate. Nobody on the Lambda Nu porch looked." },
    { t: 'p', text: "Brick was at the rail in his collared shirt with his Carhartt over his arm. His breath went up. He did not seem to know he had a coat. He was looking at the street where the Impala had been, the way he had looked at the walk two weeks ago, as if it owed him an answer and might yet pay." },
    { t: 'choice', id: 'e4m3_coat', style: 'action', prompt: "*Brick, at the rail, with his coat over his arm.*", options: [
      { tag: 'Plain', text: "“You stood there.”",
        fx: { flag: { brickAfter: 'said' } },
        blocks: [
          { t: 'p', text: "“You stood there,” Wes said." },
          { t: 'p', text: "Brick shook his head without looking round." },
          { t: 'p', text: "“I sat. He stood.” He turned the coat right side out and put one arm in it, and then the other. “I want that right.”" }
        ] },
      { tag: 'Quiet', text: "Hand him his coat and say nothing.",
        fx: { flag: { brickAfter: 'coat' } },
        blocks: [
          { t: 'p', text: "Wes took the Carhartt off his arm and held it open by the shoulders, the way you hold a coat for an old man at church." },
          { t: 'p', text: "Brick looked at it. Then he turned round and put his arms back into it, one and then the other, and let Wes settle it on him, and stood there in it with his shoulders down like a man who has been told he can go home now and is not sure yet that he believes it." }
        ] }
    ] },
    { t: 'p', text: "Tack was on the top step, at the far end by the bunker door, with the coffee can of sunflower seeds between his boots. He did not look round." },
    { t: 'p', text: "“Watch check.”" },
    { t: 'p', text: "“On.”" },
    { t: 'p', text: "“They ask you anything hard?”" },
    { t: 'if', cond: "f.room25 === 'watch'", then: [
      { t: 'p', text: "Before Wes could answer him the storm door wheezed and Colin came out onto the porch in his tweed, without a coat, holding his left hand a little away from his body as if the ink were still wet. It was written on from the knuckles to the wrist." },
      { t: 'p', text: "“Purvis stayed on after you left,” he said. “He asked who asks you.”" },
      { t: 'p', text: "He looked down the porch at Tack. Tack spat a shell over the rail." },
      { t: 'p', text: "“I said a senior. A veteran.” Colin read the next line off his hand to be sure he had it exactly. “He said, ‘Keep him.’”" },
      { t: 'p', text: "Tack considered the street for a while." },
      { t: 'p', text: "“I ain’t a pet,” he said, and put another seed in his cheek, and did not look at either of them for some time, which on that porch was how a man said he had heard a thing and would be keeping it." }
    ], else: [
      { t: 'p', text: "“One thing.”" },
      { t: 'p', text: "“You answer it?”" },
      { t: 'p', text: "“Yes.”" },
      { t: 'p', text: "Tack split a seed with his front teeth and spat the shell over the rail into the hedge, where there were a winter’s worth of them." },
      { t: 'p', text: "“Then that’s the mornin’.”" },
      { t: 'p', text: "The storm door wheezed. Colin came out in his tweed with no coat, holding his left hand a little away from himself as if the ink were still wet. It was written on from the knuckles to the wrist." }
    ] },
    { t: 'p', text: "Wes looked at him." },
    { t: 'p', text: "“Was that good or bad?”" },
    { t: 'p', text: "Colin took his glasses off and put them in his breast pocket. He had stood at a mailbox ten days ago with a green receipt and nothing else, and he had not changed his answer since." },
    { t: 'p', text: "“It’s usually both.”" },
    { t: 'p', text: "Then he turned his hand over and found the next thing on it." },
    { t: 'p', text: "“Julie Renner telephoned the house this morning. Before Fehr. She’s got Owen down at Franklin Hall for Wednesday the third.” He read on, down toward the wrist. “He told his mother somebody gets asked first. She says that’s yours. She wrote it in a column.”" },
    { t: 'p', text: "Wes knew the column. Julie Renner’s list had three, and the third was headed WHO ASKED. He knew what Owen had said on the eighth, on the third-floor landing, folding his conditions into his palm one finger at a time: *I say it. Me.* And: *Cole gets asked first.*" },
    { t: 'p', text: "It was Monday. Owen went in nine days. That left this week, and it left the asking, and the asking was his." },
    { t: 'p', text: "It mattered where. Owen had thanked him once for doing a thing standing up, and there was more than one way to stand." },
    { t: 'choice', id: 'e4c8_where', style: 'action', prompt: "*Cole gets asked first. Where?*", options: [
      { tag: 'Quiet', text: "The SRSC, Wednesday, half past five. Where Cole lifts before anybody’s up.",
        fx: { flag: { coleAskWhere: 'gym' }, log: "Fehr drove off. Cole gets asked Wednesday." },
        blocks: [
          { t: 'p', text: "He had seen Cole there on the mornings he rebounded for Isaiah: the far rack by the mirrors, half past five, a Zeta pledge in a gray hood lifting alone before the building had woken up. Nobody there. No porch, no windows, no clipboard." },
          { t: 'p', text: "“Wednesday,” Wes said. “Gym. Half past five.”" },
          { t: 'p', text: "Tack looked at the street." },
          { t: 'p', text: "“That’s a lot of nobody,” he said." },
          { t: 'p', text: "It was not a yes and it was not a no. Tack did not hand out either before lunch." }
        ] },
      { tag: 'Bold', text: "Zeta’s walk, Wednesday at noon. In front of his own house.",
        fx: { flag: { coleAskWhere: 'porch' }, log: "Fehr drove off. Cole gets asked Wednesday." },
        blocks: [
          { t: 'p', text: "Across the street the parka was gone from Zeta’s porch. The portico stood there in the late-morning light with its pillars and its letters and its long front walk, and its windows, all of them, looking down Jordan like a jury box." },
          { t: 'p', text: "Owen had said standing up. There was a loud way to do that, too. You walked across the street at noon and stood on a man’s own walk in front of his own house and asked him, in daylight, where anybody could see that he had been asked." },
          { t: 'p', text: "“Wednesday,” Wes said. “Noon. Their walk.”" },
          { t: 'p', text: "Tack looked at the portico, and all of its glass." },
          { t: 'p', text: "“That’s a lot of windows,” he said." },
          { t: 'p', text: "It was not a yes and it was not a no. Tack did not hand out either before lunch." },
          { t: 'if', cond: "(s['cole.thaw'] || 0) < 9", then: [
            { t: 'set', fx: { stat: { 'cole.thaw': 1 } } }
          ] }
        ] }
    ] },
    { t: 'p', text: "Colin nodded, as if he had been told the date of an exam, and went back inside with his hand held out in front of him. Brick went down the steps and up the street toward his truck in his coat. Tack shook the can to see how many seeds were left, and from the sound of it there were enough." }
  ],
  next: 'seminar_due'
});
