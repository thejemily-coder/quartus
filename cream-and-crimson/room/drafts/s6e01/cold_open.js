// S6E01 cold_open — "The Far Curb" — TIER-1 ★ (c1 s6Crossing). Group A. sc 1, cap 1,700. SEASON 6 PREMIERE: first scene.
// Sat Aug 28, 2010, 5:52 PM: the same second as the S5 final image. The Lambda Nu front steps, North Jordan.
// E7 reads: s5Final (hand | still); s5e7Porch (house | sully | glider; real save 'house'); s5PlacesTagged (true | false; real save true).
// c1 ★ s6e01c1_steps (hey | name | nothing) -> s6Crossing. fx drew.bond +1 (guarded 30).
// HARD RULES: no touch; no "Desk"/"Corrections" aloud; no Reid; nothing states why she crossed or what she decided; Caroline exterior only, no contractions.
// Room note: Naveen Krishnamurthy is a townie, not a brother (SERIES_CANON); he is on the porch as the twelfth man, so the count of eleven brothers holds
//   (Wes + Drew + seven who go in + Rhett + Sully).
PART('cold_open', {
  title: "The Far Curb",
  location: "Bloomington · the Lambda Nu front steps, North Jordan",
  time: 'Sat Aug 28, 2010 · 5:52 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "She had stepped off the curb, and now she was in the street." },
    { t: 'p', text: "The car stayed where she had left it, at the far curb under the lamp, with the top down and the boxes roped in the back. It stood in front of no door. She came away from it over the crown of the road in the white shirt with the sleeves rolled, and the dark glasses were folded in her left hand. She had not put them back on." },
    { t: 'p', text: "A station wagon came down Jordan from the north with a mattress tied to its roof. It had to stop for her. She did not hurry for it, and she did not lift a hand to it, and the man at the wheel sat with his blinker going as if that had been the arrangement." },
    // E7 read: s5Final. hand | still.
    { t: 'if', cond: "f.s5Final === 'still'", then: [
      { t: 'p', text: "His hands were where he had left them, down at his sides, open. He had not moved them when she looked across the street. He did not move them now that she was coming over it." }
    ], else: [
      { t: 'p', text: "His right hand was still up. He had lifted it when she was forty feet off and standing still, and it had made sense then. Now she was walking toward it. He did not know what a man did with a hand like that, and for the moment he did nothing, and it stayed at his shoulder, open." }
    ] },
    // E7 read: s5e7Porch. Where he is standing. house | sully | glider.
    { t: 'if', cond: "f.s5e7Porch === 'sully'", then: [
      { t: 'p', text: "He was at the rail, on his feet, beside Sully and the box of trophies." }
    ], else: [
      { t: 'if', cond: "f.s5e7Porch === 'glider'", then: [
        { t: 'p', text: "He was at the top of the steps, on his feet, with the glider behind him and nobody on either half of it." }
      ], else: [
        { t: 'p', text: "He was on the steps, on his feet, a step below Rhett and one above Drew." }
      ] }
    ] },
    { t: 'p', text: "There were eleven brothers on those steps and that porch, and one townie. Naveen Krishnamurthy had come over from the Zeta walk when the couch argument gave out, and sat against the end post with a laptop open on his knees. The box fan stood on the boards by the door with its blades still. Nobody spoke. Eleven men who had been talking since noon had all found, in the same second, that the street was worth looking at." },
    { t: 'p', text: "She reached the near curb and came up the walk. Her shoes were flat and brown and made no noise on the concrete. She stopped at the bottom step." },
    { t: 'if', cond: "f.s5e7Porch === 'sully'", then: [
      { t: 'p', text: "That put her six feet below him and a little to the right, with a rail between. Sully took his heels off the lower bar and sat up straight, like a boy when the priest comes in." }
    ], else: [
      { t: 'if', cond: "f.s5e7Porch === 'glider'", then: [
        { t: 'p', text: "That put her five steps below him, with Drew and Rhett sitting on two of them. Drew looked at her shoes, and then at the chart on his knee." }
      ], else: [
        { t: 'p', text: "That put her one step below Drew and two below him. Drew looked at her shoes, and then at the chart on his knee." }
      ] }
    ] },
    { t: 'p', text: "She looked at the porch first. She looked at all of it, the glider and the rail and the door and the boxes, as a person checks a room against a description she has been given. The chair with *WHITLOCK’S* painted across its back stood at the end of the rail. Her eyes went by it at the same pace as they went by everything else. It was done a shade too evenly." },
    // E7 read: s5PlacesTagged. One clause of interior.
    { t: 'if', cond: "f.s5PlacesTagged", then: [
      { t: 'p', text: "He knew what had gone up on a map last night with this porch’s name on it and his own name beside it. He knew who had put it there. That man was on the top step with his telephone in his hand." }
    ], else: [
      { t: 'p', text: "He knew what had gone up on a map last night with this porch’s name on it, and who had put it there. He had taken his own name off it inside the hour. That had not taken the porch off the map." }
    ] },
    { t: 'p', text: "Then she looked at him." },
    { t: 'p', text: "He had thought about seeing her in this town on a good many nights since Chicago. In every version of it the two of them had been somewhere with a door. He had not once thought of a porch with the house on it. She had driven three hundred miles to the one place where neither of them could say a thing, and she stood in it as though she had been asked to tea." },
    { t: 'p', text: "It was the first time in twenty days that he had seen her nearer than a street. There was a gray bar of road dust across the white shirt, from the shoulder down, where the belt had been. The gold watch was on her wrist. Her hair had not been put right. She was near enough now to be spoken to in an ordinary voice, and there were eleven men waiting to hear what an ordinary voice would say." },
    { t: 'choice', id: 's6e01c1_steps', style: 'dialogue', prompt: "She has reached the bottom step. Eleven brothers.", options: [
      { tag: 'Plain', text: "“Hey.”",
        fx: { flag: { s6Crossing: 'hey' }, log: "Sat Aug 28. She crossed Jordan to our front steps in front of the house. I said hey." },
        blocks: [
          { t: 'if', cond: "f.s5Final === 'still'", then: [
            { t: 'p', text: "“Hey,” he said." }
          ], else: [
            { t: 'p', text: "He brought the hand down. “Hey,” he said." }
          ] },
          { t: 'p', text: "It was not much. He had had three months of telephone in which to get a better word ready, and that was the one that came." },
          { t: 'p', text: "“Kincaid,” said Caroline." },
          { t: 'p', text: "She let a moment go by. Her eyes went up the steps and along the porch, over all eleven of them, and came back." },
          { t: 'p', text: "“You have a great many roommates.”" },
          { t: 'p', text: "Somebody behind him let his breath out through his nose. It was the first sound the porch had made since she left the far curb." }
        ] },
      { tag: 'Truth', text: "“Caroline.”",
        fx: { flag: { s6Crossing: 'name' }, log: "Sat Aug 28. She crossed Jordan to our front steps in front of the house. I said her name." },
        blocks: [
          { t: 'if', cond: "f.s5Final === 'still'", then: [
            { t: 'p', text: "“Caroline,” he said." }
          ], else: [
            { t: 'p', text: "He brought the hand down. “Caroline,” he said." }
          ] },
          { t: 'p', text: "Eleven men heard him use it. On that porch she was Whitlock and he was Kincaid. They had kept it so in front of the house for a year, as people keep their coats on in a cold hall. He had used the whole of her name, in daylight, with the house sitting round him." },
          { t: 'p', text: "“Wes,” said Caroline." },
          { t: 'p', text: "She said it level, as a return of fire, and if it cost her anything the price did not show. Then she looked past him at the boards and the rail and the door." },
          { t: 'p', text: "“I see the porch is real.”" },
          { t: 'p', text: "Somebody behind him let his breath out through his nose. It was the first sound the porch had made since she left the far curb." }
        ] },
      { tag: 'Wait', text: "Say nothing. Let her have the first word.",
        fx: { flag: { s6Crossing: 'nothing' }, log: "Sat Aug 28. She crossed Jordan to our front steps in front of the house. I let her speak first." },
        blocks: [
          { t: 'p', text: "He said nothing. He had talked to her on a hundred and thirty-eight nights, and he found that he wanted, this once, to hear what she would open with when nobody had fed her the line." },
          { t: 'p', text: "She waited. She waited exactly long enough to learn whether it was a lapse or a decision, and she saw which it was." },
          { t: 'if', cond: "f.s5Final === 'still'", then: [
            { t: 'p', text: "“Good,” said Caroline. “Neither of us is going to do this properly. That is a relief.”" },
            { t: 'p', text: "Somebody behind him let his breath out through his nose. It was the first sound the porch had made since she left the far curb." }
          ], else: [
            { t: 'p', text: "“You may put the hand down,” said Caroline. “I have seen it.”" },
            { t: 'p', text: "He put it down. Somebody behind him let his breath out through his nose. It was the first sound the porch had made since she left the far curb." }
          ] }
        ] }
    ] },
    { t: 'p', text: "Rhett Strand stood up on the top step. He did it like a man rising in a box at the theatre." },
    { t: 'p', text: "“Miss Whitlock,” he said, to her and to a fair amount of the street. “Welcome to the property.”" },
    { t: 'p', text: "“Strand.”" },
    { t: 'p', text: "She gave him the surname and one look. The look began at his loafers and ended at the telephone in his hand, and it rested on the telephone for about the length of a comma. He took the two together as a review. From his face it was a mixed one. He sat down again, and he did not say anything about a map." },
    { t: 'p', text: "Drew Lindquist got up. He reached inside the door and pulled the orange cord out of the wall. He wound it round his hand in four turns, and picked the box fan up by its handle, and carried it into the house. He did not say a word. The screen door shut behind him on its spring." },
    { t: 'if', cond: "(s['drew.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'drew.bond': 1 } } } ] },
    { t: 'p', text: "That did it. One at a time, and on no signal that anybody could have pointed to, seven more of them remembered things. A sophomore had left a box on the second-floor landing. Teo had a ledger to enter and wanted a table to enter it at. Two men went in for a beer, and a third went in because they had. The screen door kept going. Inside of two minutes the porch held Rhett, who would not have left it for money, and Sully on the rail with a lime, and Naveen. Naveen had not once looked up from the laptop, and was for that reason the only honest man there." },
    { t: 'p', text: "“I live up the street,” said Caroline. She pointed north with the folded glasses, once. “The Kappa Rho house. The second floor, at the front. I have nine boxes to carry up to it, and there is a house dinner at seven which I am informed is not optional.”" },
    { t: 'p', text: "She gave it as a schedule is read out. It was all that she offered, and nobody on that porch was going to ask her for the rest." },
    { t: 'p', text: "“I can carry boxes,” he said." },
    { t: 'p', text: "“You may not. I should like the house to meet me before it meets my porter.”" },
    { t: 'p', text: "Sully looked at his lime with great attention." },
    { t: 'p', text: "She turned her wrist over and read the watch. Then she looked up at him and spoke at a volume the rail could hear, and was meant to." },
    { t: 'p', text: "“I shall be on the right porch at half past eleven.”" },
    { t: 'p', text: "She did not explain *right*. She turned and went down the walk, and back across Jordan to the car. She had not touched him. He had not gone down to her. The height of the steps had been between them the whole time, and it was still there when she reached the far curb and opened the door, this time looking at it." },
    { t: 'p', text: "The engine caught. The Saab drew out and went up the hill in second gear, past four houses and a row of minivans, and stopped again two hundred yards off, in front of a brick house with a hedge. They could all see it stop. A girl came down that walk with a clipboard, and then two more without one." },
    { t: 'p', text: "Rhett let a decent interval go by. He turned the telephone over on his knee, face down." },
    { t: 'p', text: "“So that’s a thing that happened on our steps,” he said, to nobody." },
    { t: 'p', text: "“I counted eleven guys,” said Sully. “I want that in the minutes.”" },
    { t: 'p', text: "Nobody was keeping any. Naveen typed. Up the street a box came out of the back seat of a navy car in the arms of a girl in letters, and a second girl took the other end of it for no reason, and they went up the walk in step." },
    { t: 'p', text: "“Half past eleven,” said Rhett. He considered the hour. “Strand will be elsewhere. Strand will see to it that a number of people are elsewhere. He would like that entered as a sacrifice, since we are entering things.”" },
    { t: 'p', text: "“Carmel,” said Sully. “You good?”" },
    { t: 'p', text: "“I’m good.”" },
    { t: 'p', text: "“You’re standing weird.”" },
    { t: 'p', text: "He was. He had his weight on both feet and his hands open, like a man who has been handed something and has not been told where to set it down. He sat down. The boards were warm. Where the box fan had stood there was a square of porch a little cleaner than the rest." },
    { t: 'p', text: "He looked at the Hamilton. It had been wound twenty turns at midnight and it was right. It said four minutes to six." },
    { t: 'card', kind: 'time', text: "SATURDAY, AUGUST 28 · 5:56 PM" },
    { t: 'card', kind: 'act', text: "THE ERRAND" }
  ],
  next: 'right_porch'
});
