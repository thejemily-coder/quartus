// S6E01 the_true_part — sc 12 — TIER-1 ★ (user beat: "I liked the true part."). Group B. Target 1,400, cap 1,500.
// Thu Sep 2, 2010, ~11:50 PM to 12:35 AM (Fri). The patio; then the Lambda Nu front porch rail.
// b1 she stays forty minutes (exterior only). b2 Wes on his second and third; "Halloran's boy". b3 12:28, her bag; Kasia at the gate, arms folded; Caroline goes
//    THROUGH the house; he follows as far as the porch. b4 the rail; her hand on his forearm where the door cannot see it (touch); the line, verbatim, quietly.
// b5 ★ c8 s6e01c8_truepart (which | okay | other) -> s6TruePart. caroline.bond +1 fixed (guarded 45). Her one "Wes" is on *which* only.
//    *okay* plants "the right size for it" (returned in sc 22 on the matching paths only).
// b6 Friday's voice: she is going to Zeta. No goodnight. b7 down the steps; Kasia falls in; the Zeta door opens before she knocks. b8 one interior sentence; he goes in.
// NEVER: a kiss; "Goodnight, Wes."; her naming which part; an "I'm sorry" from her; him following her down the steps; Kasia speaking; her interior.
PART('the_true_part', {
  title: "The True Part",
  location: "Bloomington · Lambda Nu, the patio and the front porch",
  time: 'Thu Sep 2, 2010 · 11:50 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "She stayed forty minutes." },
    { t: 'p', text: "He knew it was forty because he had the Hamilton on and nothing better to do with his eyes. She did not leave. Leaving would have said something, and she said nothing of the kind. She finished the game. Drew put the cap back on his Sharpie and stepped up as her partner without being asked, and the two of them took the last four cups off the table without a wasted throw. Drew said, “Whitlock,” and she said, “Lindquist,” and they shook hands across a puddle." },
    { t: 'p', text: "After that she let a Pi Theta tell her about a class. It was a long account, with a professor in it and a grading curve, and Caroline stood through it with her head a little on one side and asked two questions that made the girl talk faster. She accepted one beer, in a red cup, and it lasted her the forty minutes. She stood a minute with Bernie by the cooler. She was civil to a Beta Omicron. She laughed, once, in the right place." },
    { t: 'p', text: "She did not come near him. In forty minutes she was never closer to him than the length of the plywood. And she never once looked as though she were keeping away. He watched for it, and it was not there to find. It was simply how the patio happened to fall, all night, with her on one side of it and him on the other." },
    { t: 'p', text: "He was on his second beer by then, and after that he was on his third. People kept hitting him on the shoulder. A Lambda Nu senior did it in passing, with the flat of his hand, the way you slap the side of a truck you approve of. Two sophomores did it one after the other. A Beta Omicron in a pink polo came over on purpose to say that Shaw was a clown, that Shaw had always been a clown, and that the house was sorry, and he held out his hand and Wes shook it." },
    { t: 'p', text: "“Halloran’s boy,” somebody said behind him, to somebody else. “That’s Halloran’s boy.” It was said warmly. It was the best thing they could think of to call him." },
    { t: 'p', text: "He drank some of the third beer. In ten minutes he had become a better friend to Reid Halloran than he had ever been in his life, and there were forty witnesses to it. He could not think of one of them he could ask to take it back." },
    { t: 'p', text: "Sully brought him the water in the end. He carried it over from the kitchen in a pint glass and set it on the low wall at Wes’s elbow and said nothing about it, and it stood there sweating. At a quarter past twelve he said, “Two-oh-three in five hours, Carmel. I’m going up.” He took his own can with him to the bin by the door, and went." },
    { t: 'p', text: "At twenty-eight past twelve she had her bag on her shoulder. Kasia was at the side gate already, with her arms folded and the camera put away, waiting like a girl who has been ready to go for some time and is prepared to go on being ready. Caroline did not go to the gate. She said something to Drew, and something to the tall Pi Theta, and then she went up the back step and into the kitchen. She was going out through the house." },
    { t: 'p', text: "He went after her. It was his house. He followed her through the kitchen, where Rhett stood aside from the door with a small bow and looked at neither of them, and down the hall past the foot of the stairs, and out the front door onto the porch. He meant to stop there, and he did." },
    { t: 'p', text: "It was quiet in front. The noise was all at the back and came over the roof thinned out, like a party at somebody else’s house. The two chairs stood behind them against the wall, the one with the strip of tape on its back and the one with the paint. She did not sit. She went to the rail and put her bag down on the boards, and stood looking at the street." },
    { t: 'p', text: "North Jordan was empty. The minivans had been gone since Sunday. Across the street and a little way down, the Zeta Chi house had its notice on the door, pale in the dark, and lights on along the second floor." },
    { t: 'p', text: "He came and stood at the rail beside her. He put his hands on it. He could smell the beer on himself and he supposed that she could." },
    { t: 'p', text: "He had three or four things to say, and every one of them was the wrong length. He had been loud enough for one night. He looked at the lights across the street and waited, and found that he did not know what he was waiting to be told." },
    { t: 'p', text: "She did not look at him. She put her hand on his forearm, where it lay along the rail. She put it on the far side, below the level of the rail, where the door behind them could not have seen it if the door had been full of people. Her palm was cool. She left it there." },
    { t: 'p', text: "“I liked the true part,” she said." },
    { t: 'p', text: "She said it quietly, to the street. It was not her dinner-table voice or the one she used in the Union. It was a good deal smaller than either. He had heard it before only on a telephone." },
    { t: 'choice', id: 's6e01c8_truepart', style: 'dialogue', prompt: "“I liked the true part.”", options: [
      { tag: 'Ask', text: "“Which part was that.”",
        fx: { flag: { s6TruePart: 'which' }, log: "Thu Sep 2, the porch rail. She said she liked the true part. I asked her which part that was." },
        blocks: [
          { t: 'p', text: "“Which part was that.”" },
          { t: 'p', text: "He knew which. He wanted it from her, in words, with his name near it. That was the beer. It was also not the beer." },
          { t: 'p', text: "“Wes,” she said." },
          { t: 'p', text: "That was all. It was his name, said low, and it was a reprimand, the kind you give a man who has asked you to read him a headline he is holding. It was also the answer. He understood, a second late, that she had given him both in one syllable and did not mean to give him another. Her hand stayed on his arm a second longer than it needed to. Then she took it back." }
        ] },
      { tag: 'Okay', text: "“Okay.”",
        fx: { flag: { s6TruePart: 'okay' }, log: "Thu Sep 2, the porch rail. She said she liked the true part. I said okay." },
        blocks: [
          { t: 'p', text: "“Okay,” he said." },
          { t: 'p', text: "It was not much. It was what he had. Anything longer would have had the patio in it." },
          { t: 'p', text: "“Yes,” she said. “That is the right size for it.”" },
          { t: 'p', text: "Her thumb moved once on his sleeve, an inch along the seam and an inch back. He did not look down at it. He stood and looked at the Zeta house with her and felt her thumb finish. Then she took her hand back." }
        ] },
      { tag: 'Sorry', text: "“I’m sorry about the other part.”",
        fx: { flag: { s6TruePart: 'other' }, log: "Thu Sep 2, the porch rail. She said she liked the true part. I said I was sorry about the other part." },
        blocks: [
          { t: 'p', text: "“I’m sorry about the other part.”" },
          { t: 'p', text: "“Do not be.” She said it at once, still to the street. “The other part was competent. I have been competent for four years. I know what it costs.”" },
          { t: 'p', text: "She took her hand back first, before he could decide what to do about it. He stood with his arm on the rail where she had left it. It was a word she used about herself, on bad days. He had never before heard it sound like a thing she was sorry to have taught him." }
        ] }
    ] },
    { t: 'if', cond: "(s['caroline.bond'] || 0) < 45", then: [ { t: 'set', fx: { stat: { 'caroline.bond': 1 } } } ] },
    { t: 'p', text: "She picked up her bag. When she spoke again it was in the other voice, level and finished, the one that went with a pressed shirt and a table for six. He had heard Rhett call it Friday. Her eyes were on the lit windows across the street." },
    { t: 'p', text: "“I am going to Zeta. He will have heard it by now, and he will have heard it wrong, and I should like to be there when he tells it to me.”" },
    { t: 'p', text: "She did not ask him to come. That was not a thing the two of them did. She did not say goodnight, either. She put the strap on her shoulder and went down the steps in the good shoes, one hand on the post at the bottom and then off it." },
    { t: 'p', text: "He stayed at the rail. Kasia came round the side of the house from the gate and fell in beside her at the walk without a word, and the two of them crossed Jordan on the slant, not hurrying. The Docs were louder than the good shoes. Neither of them looked back at the porch. He watched them up the Zeta walk, to the top step and the notice." },
    { t: 'p', text: "The door opened before she knocked. There was yellow light, and somebody’s arm, and a noise of men being glad. Then it shut." },
    { t: 'p', text: "He was alone on his own porch with a beer he did not want and the good opinion of forty people. She had liked the true part. She was going to spend what was left of the night in a lit room across the street, hearing the other part praised by the man it had been built for, and she would do it very well." },
    { t: 'p', text: "He finished the beer anyway. Then he went back through the house toward the noise." }
  ],
  next: 'no_totally'
});
