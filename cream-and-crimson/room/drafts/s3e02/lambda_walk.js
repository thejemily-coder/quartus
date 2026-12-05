// S3E02 lambda_walk — TIER-1. S3 caps: romance 30, others 20, wes.want -12..+12.
// kelsey.bond +1 at the kiss on every road, behind a clamp at 4. Flags: walkCatch, kKiss. No other stat.
// Ruling 3: "Careful." on Jan 8 is placed by nobody; kScarfClocked is NOT set; no log or hint touches it.
// The kiss is hers on every road. Three thank-yous: the porch, Herman B, the driver. She waves the bus on.
PART('lambda_walk', {
  title: "The Square",
  location: "The Lambda Nu walk · North Jordan Avenue",
  time: 'Fri Jan 15, 2010 · 11:52 PM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "The bus stood at the curb with its door open and its lights on, and the driver had a newspaper up. Sky blue went down the walk toward it in pairs, holding on to one another, and at the bottom Tori counted them back in by touching the air." },
    { t: 'p', text: "The porch was behind them. Drew was on it with a trash bag and a golf pencil, counting cups into the one and writing on the other. Herman B had the top step, with his tie round under his ear, seeing off his guests." },
    { t: 'p', text: "Wes had his coat on. He had not decided to walk her to the bus. She had started down, talking, and he had gone along to hear the end of the sentence." },
    { t: 'p', text: "“—so the driver’s name is Gary, and Gary’s got a daughter at Ball State, and Gary does not care for this street. He told me. I asked.”" },
    { t: 'p', text: "“When did you ask?”" },
    { t: 'p', text: "“On the way here. I sat up front. I always sit up front, you find stuff out.” Bree Novak went by them on somebody’s arm, looked at Wes, looked at Kelsey, and held up seven fingers without a word. “*Thank* you, Bree. And he says the heater only works on the left side, so if you—”" },
    { t: 'p', text: "Four squares from the curb there was one that never held salt. He had salted it himself on Thursday, twice, from a coffee can. The square did not care. Her boot went out from under her on it, sideways, all at once." },
    { t: 'p', text: "He had her elbow before her knee got there. It was a catcher’s reflex. It was done before either of them had thought anything, and then she was standing on one foot with his hand under her arm, and the other boot was coming back to her across the ice." },
    { t: 'choice', id: 'e2c3_catch', style: 'dialogue', prompt: "*He has her elbow. She has not gone down.*", options: [
      { tag: 'Easy', text: "“That’s one.”",
        fx: { flag: { walkCatch: 'joke' }, log: "The walk. One square." },
        blocks: [
          { t: 'if', cond: "f.kRematch === 'catch'", then: [
            { t: 'p', text: "“That’s one. Seven-two.”" }
          ], else: [
            { t: 'if', cond: "f.kRematch === 'played'", then: [
              { t: 'p', text: "“That’s one. Eight-one.”" }
            ], else: [
              { t: 'p', text: "“That’s one. Seven-one.”" }
            ] }
          ] },
          { t: 'p', text: "“That doesn’t count, I threw *myself.*” She got the boot back under her and looked down at what she was standing on. Her voice changed. “…I’ve fallen here before.”" }
        ] },
      { tag: 'Easy', text: "“Careful.”",
        fx: { flag: { walkCatch: 'careful' }, log: "The walk. One square." },
        blocks: [
          { t: 'p', text: "“Careful.”" },
          { t: 'p', text: "She looked up at him quickly." },
          { t: 'p', text: "“…Somebody said that to me. Right here.” She studied him for a second, as she had studied the Lambda Nu line. “It wasn’t you. You’d have been taller.” She looked down at what she was standing on. “I’ve fallen here before.”" }
        ] }
    ] },
    { t: 'p', text: "“When?”" },
    { t: 'p', text: "“Last week. Friday. We were all in a line and I went down on a knee, and some guy on the porch said ‘Careful.’”" },
    { t: 'p', text: "She looked at the porch. Drew was holding a cup up to the light to see whether it counted. She looked at Wes. He watched her get right up to the edge of working something out, and decide not to. It meant nothing to him. On ice, half that house said “Careful.” It was most of what they said to each other from December to March." },
    { t: 'p', text: "“This is a really bad sidewalk, bud.”" },
    { t: 'p', text: "“It’s one square.”" },
    { t: 'p', text: "“It’s *my* square, apparently.”" },
    { t: 'p', text: "He had not let go of her elbow. She noticed that before he did. He saw her notice, and then he noticed, and by then there was not much point in taking the hand away." },
    { t: 'p', text: "She kissed him. It was her idea. She came up on her toes on the bad square, with one hand shut in the front of his coat to hold herself there, and put her mouth on his. Her nose was cold and so was his. Her mouth was not. He had a second to think that he was standing on ice with a girl balanced on him, and that if either of them went they would both go, and then he quit thinking it and kissed her back." },
    { t: 'p', text: "She laughed in the middle of it. It went straight into his mouth. The bus had seen. Forty girls were hammering on the windows with the flats of their hands, and the whole side of it boomed like a drum, and somebody inside was screaming her last name in two notes." },
    { t: 'set', fx: { flag: { kKiss: true } } },
    { t: 'if', cond: "(s['kelsey.bond'] || 0) < 4", then: [
      { t: 'set', fx: { stat: { 'kelsey.bond': 1 } } }
    ] },
    { t: 'p', text: "She turned round. She did not let go of the coat." },
    { t: 'p', text: "“Thank you!” she called, to the porch. Drew raised the pencil." },
    { t: 'p', text: "“Thank you!” to Herman B. He thumped his tail on the top step, once." },
    { t: 'p', text: "Then she went down the last four squares to the open door, towing Wes by the lapel, and leaned in under the driver’s newspaper." },
    { t: 'p', text: "“Thank you! I’m walking! I live at Teter, it’s *that* way!”" },
    { t: 'p', text: "“With *who?*” said Tori, from the step." },
    { t: 'p', text: "“With the guy I beat!”" },
    { t: 'p', text: "The bus approved. It took some time about it. The driver looked at Wes over the top of the paper, without malice, like a man checking a tire. Then the door folded shut, and forty faces went by at the windows, and the street was quiet." },
    { t: 'p', text: "It had been Saturday for a minute or two. Neither of them had seen it change. She still had his lapel. She looked at her own hand on it with some surprise, and smoothed the place flat, and let go." },
    { t: 'p', text: "“Walk me. It’s on your way.”" },
    { t: 'p', text: "“It’s not on my way.”" },
    { t: 'p', text: "“Walk me anyway. I won seven times.”" },
    { t: 'p', text: "Across the street Zeta was lit to the roof. There was a list at that door tonight with his name on it, in somebody’s round hand, and a man who had meant it when he put it there. He did not look over." },
    { t: 'p', text: "They went down Jordan the other way." }
  ],
  next: 'teter_door'
});
