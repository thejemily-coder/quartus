// S6E08 the_trim — "The Trim" — COLD OPEN (sc 1; Group C; target ~1,500). Fri Oct 15, 2010, 5:10-5:28 PM. Lambda Nu: the curb, the house, the yard.
// Tack's voice is SET here: "Catcher", never "Son". Verbatim (bible): "Y'all painted the trim." / "Drew." / "Huh. Drew." / "Well. That's correct."
// Pays the E7 call: "I'll ask you Friday. I'll be standin' in your yard." -> "How's livin' with it?" (c1). The jar *MRS. KINCAID.* (E7 stinger; Brandi's).
// The washed truck is noted in narration only (Brandi told Wes about the Mapco in August, S5E07). TACKETT still on the bunker door (Tack's own hand,
//   E7); KINCAID on the third-floor front door in Drew's capitals (S5E07). The good couch is in the chapter room (s6e7TackText couch).
// The porch chairs (KINCAID / WHITLOCK'S) are deliberately not shown: Tack does not see Caroline's name on Friday.
// c1 s6e08c1_living (better | costs | sunday) -> s6LivingWith. m1 s6e08m1_curb (jar | duffel) -> s6e8Curb. Fixed: s6TackHere. No stat.
// NEVER: Tack asks who the girl is or about Reid; "Son"; goodbye talk; "teach"; the jar opened.
PART('the_trim', {
  title: "The Trim",
  location: "Lambda Nu · the curb, the house, the yard",
  time: 'Fri Oct 15, 2010 · 5:10 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "At ten past five on Friday a Ford Ranger came down Jordan Avenue at the speed limit, which nobody on Jordan Avenue had ever done on purpose, and pulled in to the curb in front of Lambda Nu and stopped a hand’s width from it." },
    { t: 'p', text: "It had been washed. It had been washed all over, wheel wells and bumper and the step under the door, the way a man washes a truck at a Mapco a dollar of quarters at a time. Wes had been told about the Mapco on a sidewalk in Clarksville in August, and he did not say a word about it, then or later. He sat on the porch steps where he had been sitting since a quarter to five, under the bedsheet with two coats of latex on it, and watched the engine shut off." },
    { t: 'p', text: "Tack got out the way he got out of everything. One boot came down, and he looked at the ground it had come down on, and then the rest of him followed. He had the blue Kentucky cap on. He did not look at Wes. He shut the door with two fingers and stood at the curb and looked at the house." },
    { t: 'p', text: "He looked at it the way he had looked at it for three years from the same square of sidewalk, as a man looks at a ridge he has walked: roofline, gutters, the porch, the steps, the windows of the third floor one by one. It took a while. Wes let it take a while. Up and down the row the other houses had their bedsheets out, every one of them in the same capitals, and somewhere over toward Seventh a drum line was tuning, one drum at a time, like men clearing their throats." },
    { t: 'p', text: "Tack’s eyes came back down to the eave over the porch and stayed there." },
    { t: 'p', text: "“Y’all painted the trim.”" },
    { t: 'p', text: "“Drew.”" },
    { t: 'p', text: "Tack considered the trim. It was crimson, and new since May, and it had been put on over two Saturdays in September by the president of the chapter, from a ladder that three pledges held and one pledge narrated. At the corner of the eave there was a run in it, a single long tear of paint that had gone down the board and dried there, and Drew had looked at it from the lawn and decided to live with it." },
    { t: 'p', text: "Tack found the run. He looked at it for some time." },
    { t: 'p', text: "“Huh,” he said. “Drew.”" },
    { t: 'p', text: "Then he came around the front of the truck and stepped up over the curb and onto the grass, and stood on it with his boots apart, and looked at Wes for the first time." },
    { t: 'p', text: "“Said I’d be standin’ in your yard.”" },
    { t: 'p', text: "He was standing in it. Wes came down the steps and across the grass and Tack put out his hand, and they shook once, one pump, the way a man shuts a gate he means to come back through." },
    { t: 'set', fx: { flag: { s6TackHere: true } } },
    { t: 'p', text: "Tack went back to the passenger door and opened it. On the bench seat there was a duffel, zipped, and a pair of work boots standing upright on the floor in front of it. Beside the duffel, with the lap belt cinched across it and the shoulder strap run carefully over the top, there was a quart jar." },
    { t: 'p', text: "He unbuckled it shoulder strap first. He held it up so that Wes could read the lid. There was a square of red gingham under the ring, and across the gingham a strip of masking tape, and on the tape in carpenter’s pencil: ***MRS. KINCAID.***" },
    { t: 'p', text: "“That’s Brandi’s,” Tack said. “Like I told you Sunday. She wrote the lid herself. She used my pencil, she said it made it official.” He turned the jar a quarter turn, as though the other side of it might have something to add. “Don’t ask me what’s in it. I asked. I got told. It don’t get opened before.”" },
    { t: 'p', text: "“Before Thanksgiving.”" },
    { t: 'p', text: "“Before your mama. That’s the rule I was give.”" },
    { t: 'choice', id: 's6e08m1_curb', style: 'action', prompt: "A duffel and a jar on the seat of a washed truck.", options: [
      { tag: 'The jar', text: "You take the jar.",
        fx: { flag: { s6e8Curb: 'jar' }, log: "Fri Oct 15, the curb. Tack got here. I carried Brandi's jar in for him." },
        blocks: [
          { t: 'p', text: "Wes held out both hands. Tack looked at the hands for a second, as if checking them against a list. Then he set the jar in them, level, and kept his own hands under it a moment longer than he had to, and took them away." },
          { t: 'p', text: "Wes carried it up the walk in front of him. Tack came behind with the duffel over his shoulder." },
          { t: 'p', text: "“Don’t run,” Tack said." },
          { t: 'p', text: "Wes was not running. He did not say so. It was not that kind of remark." }
        ] },
      { tag: 'The duffel', text: "You take his duffel.",
        fx: { flag: { s6e8Curb: 'duffel' }, log: "Fri Oct 15, the curb. Tack got here. I carried his duffel in. He carried the jar himself." },
        blocks: [
          { t: 'p', text: "Wes reached past him and took the duffel off the seat and put it on his shoulder. Tack let him have it. He kept the jar, in the crook of his left arm, and came up the walk with it held against his chest, the way a man carries a level with the bubble in it." },
          { t: 'p', text: "“It weighs about nothin’,” he said. “I been drivin’ like it was nitro since Nashville.”" }
        ] }
    ] },
    { t: 'p', text: "He did not stop on the porch. He went through the front door and down the hall and into the kitchen as though he had a report to make there, and Teo Villarreal, who was at the stove in an apron with a dish towel over one shoulder, straightened up without meaning to." },
    { t: 'p', text: "“Tack.”" },
    { t: 'p', text: "“Teo.”" },
    { t: 'p', text: "Tack looked at the kitchen. It was Teo’s kitchen now, and it looked it: a grocery list on the refrigerator in two colors of ink, the knives on a magnetic strip that had not been there in May, the white mug with LINCOLN on it on the fourth hook where Tack had hung it himself. He crossed to the counter by the stove and opened one drawer, the second one down. He looked into it the way a man checks a thing that was once left in his charge. He shut it." },
    { t: 'p', text: "He did not say anything. Teo stood with the towel and waited to be told how he had done, and was not told, and understood after a moment that this was how he had done." },
    { t: 'p', text: "The basement stairs were still the color that Tack had painted them alone one January, a gray the can had called Oyster. At the bottom, past the furnace, there was the plywood door that somebody had once painted to look like oak. Across it at eye level was a strip of masking tape, and on the tape, in black marker, in Tack’s own square hand: ***TACKETT.***" },
    { t: 'p', text: "Nobody had taken it down. Nobody had been asked not to. It had outlasted the paint." },
    { t: 'p', text: "Tack stopped in front of it. He read his name. He did not touch it, and he did not try the door, and he did not say anything at all. After a moment he went on past it into the chapter room." },
    { t: 'if', cond: "f.s6e8Curb === 'duffel'", then: [
      { t: 'p', text: "At the foot of the stairs he had taken the duffel off Wes’s shoulder without asking for it, and Wes had let it go." }
    ] },
    { t: 'p', text: "The good couch was against the far wall, under the window wells, where it had always been. Tack set the duffel on the end of it by the lamp and stood his boots under the arm, side by side, laces tucked. Nobody had shown him which couch. Nobody had needed to. He had broken that one in." },
    { t: 'p', text: "Then they went up, three flights, Tack a step behind and reading the walls as he climbed. On the second-floor landing a pledge was asleep with a textbook open on his chest, and Tack stepped over him without breaking stride." },
    { t: 'p', text: "The third-floor front door had a strip of masking tape on it at eye level, and on the tape, in Drew Lindquist’s square capitals: KINCAID." },
    { t: 'p', text: "Tack read it. He read it the way he had read his own name in the basement, without moving his lips and without hurrying. Then he nodded once at the door." },
    { t: 'p', text: "“Well,” he said. “That’s correct.”" },
    { t: 'if', cond: "f.s6e8Curb === 'jar'", then: [
      { t: 'p', text: "Wes put the jar on the desk, under Nora’s print, next to the lamp. Tack watched him set it down and said nothing about where." }
    ], else: [
      { t: 'p', text: "Tack handed him the jar in the doorway. “That’s yours to keep level now,” he said, and Wes put it on the desk, under Nora’s print, next to the lamp." }
    ] },
    { t: 'card', kind: 'time', text: "5:25 PM · the yard" },
    { t: 'p', text: "Back out in the yard the light had gone long and yellow down Jordan, and it was getting cool enough for the jacket. The drums over toward Seventh had stopped tuning and started talking to each other." },
    { t: 'p', text: "Tack stood on the grass with his hands in his jacket pockets and looked at the street. He had a sunflower seed going. When he was done with it he put the shell in his jacket pocket, because it was not his yard anymore." },
    { t: 'p', text: "“How’s livin’ with it?” he said." },
    { t: 'p', text: "He did not turn his head to say it. He had said on the telephone on Sunday that he would ask in the yard, and he was in the yard, and he had asked. He did not ask who. He had not asked on Sunday or the Sunday before, and he was not going to start on a lawn." },
    { t: 'choice', id: 's6e08c1_living', style: 'dialogue', prompt: "You told a girl the truth two weeks ago. He promised to ask in your yard.", options: [
      { tag: 'Honest', text: "“Better than I thought.”",
        fx: { flag: { s6LivingWith: 'better' }, log: "Fri Oct 15, the yard. Tack asked how living with it was. I said better than I thought." },
        blocks: [
          { t: 'p', text: "“Better than I thought,” Wes said." },
          { t: 'p', text: "Tack nodded at the street, slowly, as if the street had said it." },
          { t: 'p', text: "“Then you told it right,” he said. “Mostly it’s the tellin’. Folks think it’s the hearin’.”" }
        ] },
      { tag: 'True', text: "“It costs more than not saying it.”",
        fx: { flag: { s6LivingWith: 'costs' }, log: "Fri Oct 15, the yard. Tack asked how living with it was. I said it costs more than not saying it." },
        blocks: [
          { t: 'p', text: "“It costs more than not saying it,” Wes said." },
          { t: 'p', text: "Tack worked the seed for a while." },
          { t: 'p', text: "“It does,” he said. “Still cheaper.”" },
          { t: 'p', text: "He did not explain what it was cheaper than. Wes did not need him to." }
        ] },
      { tag: 'Wait', text: "“Ask me Sunday. She answers Sunday.”",
        fx: { flag: { s6LivingWith: 'sunday' }, log: "Fri Oct 15, the yard. Tack asked how living with it was. I told him to ask me Sunday. She answers Sunday." },
        blocks: [
          { t: 'p', text: "“Ask me Sunday,” Wes said. “She answers Sunday.”" },
          { t: 'p', text: "Tack found another seed in his pocket and looked at it." },
          { t: 'p', text: "“Then I’m early,” he said. “I been early before. It ain’t killed me yet.”" }
        ] }
    ] },
    { t: 'p', text: "Down the walk the front door banged, and the house began to come out of it in jackets: Sully with the knee and a blanket, Dell with a camera, two pledges carrying a cooler between them that they had been told not to bring and had brought. Owen Renner came last with his tie tucked into his shirt so it would not blow." },
    { t: 'p', text: "Tack watched them come. Then he took his left hand out of his pocket and laid two fingers against the inside of his own wrist, where a watch would have been if he wore one." },
    { t: 'p', text: "“Watch check.”" },
    { t: 'p', text: "Wes pushed back his cuff. The Hamilton said five twenty-eight. The second hand was going." },
    { t: 'p', text: "“On.”" },
    { t: 'p', text: "Tack put the hand back in his pocket. Over toward Seventh the drums stopped talking to each other and all came in at once, a cadence, coming up the street." }
  ],
  next: 'the_parade'
});
