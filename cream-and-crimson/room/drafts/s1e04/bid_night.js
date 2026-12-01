PART('bid_night', {
  title: "Two Colors",
  location: "Phi Lambda Nu · the porch; Zeta Chi, across North Jordan Avenue",
  time: "Mon Oct 5, 2009 · 9:30 PM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'if', cond: "has('teoPledged') && has('lincolnPledged')", then: [
      { t: 'p', text: "By half past nine the porch was past capacity. Eleven new men sat on Phi Lambda Nu’s front steps in a row, like something that had been delivered. Wes was one. Sully was the one beside him, holding an index card in both hands; he had been holding it since 5:40." }
    ], else: [
      { t: 'if', cond: "has('teoPledged') || has('lincolnPledged')", then: [
        { t: 'p', text: "By half past nine the porch was past capacity. Ten new men sat on Phi Lambda Nu’s front steps in a row, like something that had been delivered. Wes was one. Sully was the one beside him, holding an index card in both hands; he had been holding it since 5:40." }
      ], else: [
        { t: 'p', text: "By half past nine the porch was past capacity. Nine new men sat on Phi Lambda Nu’s front steps in a row, like something that had been delivered. Wes was one. Sully was the one beside him, holding an index card in both hands; he had been holding it since 5:40." }
      ] }
    ] },
    { t: 'if', cond: "has('teoPledged')", then: [
      { t: 'p', text: "Teo had the bottom step. He was reading the back of his card, in case there were terms." }
    ], else: [
      { t: 'p', text: "Teo was at the rail, outside the row, with his hands in his own hoodie. The porch was open to him. Colin had said so, and had called it a fact and not a card." }
    ] },
    { t: 'if', cond: "has('lincolnPledged')", then: [
      { t: 'p', text: "Lincoln sat very straight, with the notebook shut on his knee. He had committed." }
    ], else: [
      { t: 'if', cond: "f.lincoln === 'asked'", then: [
        { t: 'p', text: "Lincoln stood by the piano window with the notebook open. He was the press. He had announced it, and nobody had argued." }
      ], else: [
        { t: 'p', text: "Lincoln was not on the porch. Nobody had told him he couldn’t come. That was the trouble with it." }
      ] }
    ] },
    { t: 'p', text: "There was a keg in the canoe. Rhett’s speakers were in the front windows, playing “Lisztomania.” Herman B lay across the top step in a necktie. It was Jim Kincaid’s, a regimental stripe, borrowed in August for a banquet that had never come. Colin’s card had said to bring the dog a tie, and it was the only one Wes owned. The dog wore it like a bishop. Dani had the desk until midnight, and had sent him across the street with orders to come back a pledge." },
    { t: 'p', text: "Colin stood up on the piano bench with a mug. “Gentlemen. You have joined an institution one bad semester from bankruptcy. That is what makes it worth joining.”" },
    { t: 'p', text: "They cheered. Six men on that porch knew how literal it was. Five of them were officers. The sixth sat on the steps and cheered with everybody else." },
    { t: 'p', text: "Tack had his folding chair at the head of the porch, and a bag of seeds. He made no speech. He looked down the row of freshmen like a man counting heads at a gate. He got to the end of it and came back to one." },
    { t: 'p', text: "“Catcher.” Then the other name, lower. “Wesley. You hold a kid right.”" },
    { t: 'p', text: "It was the whole review. Wes found that he had nowhere to put it." },
    { t: 'if', cond: "has('tackKnowsThing')", then: [
      { t: 'p', text: "A shell went over the rail. “That thing you didn’t finish telling me,” Tack said. “Don’t finish it in a barn.”" }
    ] },
    { t: 'p', text: "Brick came down the row with the whistle on and a clipboard he had made himself. “Lineup. Six a.m. Tuesday. This lawn. Bring a mouthguard.” They laughed. “That’s a joke.” He waited. “Bring a mouthguard.”" },
    { t: 'p', text: "Then he was at Wes’s shoulder, and it was for Wes only." },
    { t: 'if', cond: "f.lincoln === 'conditional'", then: [
      { t: 'p', text: "“You made a president carry your water into my vote, Kincaid. Day one. That’s leverage. I don’t like leverage.” The whistle swung on its lanyard. “And there’s that look again.”" }
    ], else: [
      { t: 'p', text: "“You sat on this porch last night while we voted, Kincaid. On *property.* I saw the chair moved.” The whistle swung on its lanyard. “And there’s that look again.”" },
      { t: 'p', text: "The wicker chair was still at the rail. Nobody had dragged it back. Wes did not look at it." }
    ] },
    { t: 'choice', id: 'e4m10_brick', style: 'dialogue', prompt: "“And there’s that look again.”", options: [
      { tag: 'Own it', text: "“Yes.”",
        fx: { stat: { 'brick.interest': 1, 'lambda.standing': 1 }, log: "Gave Brick one word on bid night." },
        blocks: [
          { t: 'p', text: "“Yes.”" },
          { t: 'p', text: "Brick had the next line loaded, and now he had to chew it. “…Huh. Most guys lie.” He tapped the whistle on Wes’s chest, once, not hard. “Six a.m. I’m gonna find out what you got behind that look.”" }
        ] },
      { tag: 'The runner', text: "“It’s just my face.”",
        fx: { stat: { 'brick.interest': 1 }, log: "Told Brick it was just his face." },
        blocks: [
          { t: 'p', text: "“It’s just my face.”" },
          { t: 'if', cond: "chose('e3m8_brick', 1)", then: [
            { t: 'p', text: "“You said that last time.”" },
            { t: 'p', text: "“It’s been my face the whole time.”" }
          ], else: [
            { t: 'p', text: "“I didn’t ask about your face.”" },
            { t: 'p', text: "“It’s the part you keep looking at.”" }
          ] },
          { t: 'p', text: "Rhett went by with champagne in a Solo cup. “It’s a *wonderful* face, Kurt. Leave it alone.”" }
        ] },
      { tag: 'The sentence', text: "“I’m sorry, could you say that again for me?”",
        fx: { stat: { 'wes.temper': 1, 'brick.interest': 2 }, flag: { brickHeardIt: true }, log: "Asked Brick to say it again." },
        blocks: [
          { t: 'p', text: "“I am sorry. Could you say that again for me?”" },
          { t: 'p', text: "It was polite. It was level. There was not a contraction in it. Across the porch Tack’s head came up out of the seeds before Brick had finished blinking." },
          { t: 'p', text: "Brick knew nothing. He knew enough to grin. “*There* it is.” He went off down the row, pleased, like a man who has knocked along a wall and found the stud." }
        ] }
    ] },
    { t: 'p', text: "Across Jordan it was the same picture in the other color. The floodlights had come on with their timer. “Chicken Fried” was going on the good speakers. It met “Lisztomania” somewhere over the center line, and the two did not blend. Forty actives stood on the portico steps in hunter green. Their new class was lined up along the front walk in white shirts, like a fence somebody had just painted." },
    { t: 'p', text: "He could pick them out from here. Juice had his glasses off and was vibrating. Tanner, in the blazer, was shaking a hand, with his other hand on the man’s elbow. There was a freckled kid who kept looking up at the house as though it might be a mistake. And at the end of the row stood Cole Mahler, who was not looking at the house at all. He was looking across the street, at a porch, at one person on it." },
    { t: 'p', text: "Wes held it. One second. Two. All night he had been turning a bottle cap over in his pocket with his thumb. It had stopped. So had the rest of him." },
    { t: 'if', cond: "has('teoPledged')", then: [
      { t: 'p', text: "“Hands in your pockets.” Teo, on the bottom step, had not turned around." }
    ], else: [
      { t: 'p', text: "“Hands in your pockets.” Teo, at the rail, had not turned his head." }
    ] },
    { t: 'p', text: "“They’re in my pockets.”" },
    { t: 'p', text: "“Then keep ’em there.”" },
    { t: 'p', text: "Reid Halloran came down the green row, sunny, with the smile half a second ahead of him. He put a hand on Cole’s shoulder. He turned him, gently, the way you turn a lamp, back toward his own house. He said something. Four lanes was too far to hear it, and not too far to read. Wes had heard him say it that afternoon, at a door on the fourth floor, and it made the same shape in a mouth." },
    { t: 'beat', text: "*Welcome to the family, big man.*" },
    { t: 'p', text: "Cole had not said a word. On the top step of the portico Garrett Strickland stood in the fleece. He was not watching his pledges. He was watching the place where Cole had been looking." },
    { t: 'p', text: "By a column on that porch stood a camel coat and a perfect head of hair. Caroline Whitlock was exactly where she was meant to be, with a red cup she was not drinking from. She had been there all night. Wes had not looked. He had known where the coat was since half past nine, the way you know where the stairs are in the dark. She had not looked across the street either. He knew to the minute how long she hadn’t, because it was exactly as long as he hadn’t. It was a ridiculous thing for two people to be this good at." },
    { t: 'p', text: "Reid went back up the steps, and his arm came around her. It was the steering arm. Wes had worn it himself once, on Dunn Meadow. It turned her toward the door." },
    { t: 'p', text: "Her hand went out. Her eyes did not go with it. It came to rest on the porch rail. It was not a grip. It was a resting. He had seen it twice before, and both times he had looked away." },
    { t: 'p', text: "He had a rule about looking. He broke it, for one second." },
    { t: 'p', text: "In that second she turned her head. There were four lanes between them, and two songs, and a fence of white shirts. She found him at once, without hunting, like a word on a page she had read before." },
    { t: 'p', text: "There was nothing on her face. It was the finished one. Then the red cup came up one inch, the way you lift a glass to somebody across a dinner you can’t leave. It could have meant *congratulations.* It could have meant *wrong house.* He kept his hands in his pockets." },
    { t: 'if', cond: "has('rule4Pushed')", then: [
      { t: 'p', text: "After Sunday he had not been sure he would be given even that." }
    ] },
    { t: 'p', text: "He had no glass to lift back. He gave her the only thing he had on him, which was that he did not look away first." },
    { t: 'p', text: "Then the arm, and the door. Inside it she went left." },
    { t: 'p', text: "He noticed which way. The door shut on “Chicken Fried,” and the bottle cap started over again under his thumb." },
    { t: 'p', text: "Sully fell against his shoulder. He was drunk on one beer and an index card. “We’re *brothers,* Carmel.”" },
    { t: 'p', text: "“Not yet. There’s a barn.”" },
    { t: 'p', text: "“What’s in the barn?”" },
    { t: 'p', text: "“Nobody’ll say.”" },
    { t: 'p', text: "“That’s the *best part.*”" },
    { t: 'if', cond: "has('lincolnPledged')", then: [
      { t: 'p', text: "By eleven the profile pictures had changed all over the fourth floor. Sully’s was the letters. Juice’s was the boar. Tanner’s was Tanner, in front of the boar. Lincoln’s was the index card, shot straight on against a white wall, like a passport." }
    ], else: [
      { t: 'p', text: "By eleven the profile pictures had changed all over the fourth floor. Sully’s was the letters. Juice’s was the boar. Tanner’s was Tanner, in front of the boar." }
    ] }
  ],
  next: 'tag_august'
});
