PART('sunday_desk', {
  title: "SAT.",
  location: "Briscoe Quad · the Center Desk",
  time: 'Sun Dec 6, 2009 · 11:05 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "At five past eleven on Sunday the lobby television was on with the sound low. It had the Colts again. It was the same four plays, and a quarterback’s forehead, and a crawl going by underneath. *12–0.* Twenty-one straight in the regular season, the man said, which tied the record. He said it as if he had blocked for somebody." },
    { t: 'p', text: "The lobby had its Sunday look. There was a laundry cart that nobody had claimed. A boy was asleep on the couch with a chemistry book open on his chest, rising and falling. Wes had come down for no reason. He did that on Sundays. The fourth floor ran out of things to say at about eleven, and the desk was lit." },
    { t: 'p', text: "Dani had her chin on her fist and was talking to the screen." },
    { t: 'p', text: "“Good for them. I hope they’re very happy. I hope they all get a rash.”" },
    { t: 'p', text: "“They beat Tennessee.”" },
    { t: 'p', text: "“I know who they beat, Carmel. I had forty guys in blue come through this lobby since six o’clock to tell me.” She turned the desk monitor a few inches so he could see it. The desk computer was not supposed to have Facebook on it. It had the floor’s group up, and the wall." },
    { t: 'if', cond: "f.sullyWalk === 'waited'", then: [
      { t: 'p', text: "*Sully: 12-0. somebody tell the bears what that feels like.*" },
      { t: 'p', text: "“Your boy Sullivan,” she said. “Up and typing. He’s lucky he’s been sick, I’d go down there.”" }
    ], else: [
      { t: 'p', text: "*Teo: 12-0. somebody tell the bears what that feels like.*" },
      { t: 'p', text: "“Villarreal. From *East Chicago.* A traitor out of my own county.” Sully’s name was further down the wall, under Thursday, and nowhere since." }
    ] },
    { t: 'p', text: "She was in the fleece, with the lanyard on and the binder locked beside her. A paper for P155 lay open next to it, with most of a page crossed out. Her brother’s Carhartt hung on the chair back. His gloves were on the desk. They were hers now, and she had laid them one on top of the other, like a pair of hands." },
    { t: 'p', text: "He looked at the gloves. She saw him look." },
    { t: 'p', text: "“You want those back?”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Good. ’Cause no.”" },
    { t: 'p', text: "“Three minutes on a thing I’d change,” she said, about the paper. “I got eleven things. I got to cut eight.”" },
    { t: 'p', text: "“Which three are you keeping?”" },
    { t: 'p', text: "“The Bears, the bursar, and whoever decided a pop’s a dollar.”" },
    { t: 'p', text: "“What got cut?”" },
    { t: 'p', text: "“Quiet hours. The elevator. Kristen, by name. Trevor’s spelling.” She ticked them off on the highlighter. “I had a whole minute on Trevor’s spelling. It was the best minute. It ain’t a thing I’d *change,* though, I’d miss it.”" },
    { t: 'p', text: "She capped her highlighter and looked at him properly, the way she had on Monday, from the boots up. Then she did the week. She put a finger on the laminate for each item, like a girl laying down trump." },
    { t: 'p', text: "“You got stabbed by a cartoon pig. I got a dean.”" },
    { t: 'if', cond: "f.sullyWalk === 'waited'", then: [
      { t: 'p', text: "“Sullivan got a pamphlet.”" }
    ], else: [
      { t: 'p', text: "“Sullivan got a ride in a Corolla with Kentucky.”" }
    ] },
    { t: 'p', text: "“I fixed a treasurer’s chili. He wrote down what I did. He’s got it on a index card, in a box.”" },
    { t: 'p', text: "“Drew has a box for everything.”" },
    { t: 'p', text: "“I seen the box. I respect the box.” The finger moved over an inch." },
    { t: 'p', text: "“Your roommate sat on TV. Lincoln learned ‘situation.’ Fifteen hundred girls walked past your porch, and one of ’em wore the wrong coat.”" },
    { t: 'if', cond: "f.porchSat === 'told'", then: [
      { t: 'p', text: "“And you told me which one.” She took the finger off the laminate to point it at him. “Look at you.”" }
    ], else: [
      { t: 'if', cond: "f.porchSat === 'held'", then: [
        { t: 'p', text: "“And you got cold, apparently. In December. In *that* body.” She looked him up and down. “I had a furnace on me for a hour. I’m not complaining.”" }
      ], else: [
        { t: 'p', text: "She left that one where it lay for a second. She found a cube in the cup and ate it. Then she went on." }
      ] }
    ] },
    { t: 'p', text: "“And Friday come and went.”" },
    { t: 'p', text: "“It did.”" },
    { t: 'p', text: "“And?”" },
    { t: 'p', text: "“Nothing I saw.”" },
    { t: 'p', text: "She took that in. She was good with a sentence. She could hear which word in it was doing the work." },
    { t: 'p', text: "“That’s not the same as nothing.”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "She picked all her fingers up off the laminate at once, and the week was put away. On the couch the boy turned over under his chemistry and did not wake." },
    { t: 'p', text: "The Razr buzzed on the blotter and walked half an inch. She flipped it open and read it, and her whole face went to war with itself." },
    { t: 'p', text: "“My ma.” She held the phone against her chest. “She wants to know do you eat *smelt.* For the twenty-sixth.”" },
    { t: 'if', cond: "f.plans === 'all'", then: [
      { t: 'p', text: "“Tell her yes.”" },
      { t: 'p', text: "“You don’t know what a smelt is.”" },
      { t: 'p', text: "“Tell her yes anyway.”" },
      { t: 'p', text: "“I’m telling her you said ‘put me down.’ She’s gonna say it for a year. She’s gonna say it at the dentist, with her hands in a guy’s mouth.” She thumbed it in, one letter at a time, and spent the text. For her that was a declaration." }
    ], else: [
      { t: 'p', text: "“Tell her I’m seeing how finals go.”" },
      { t: 'p', text: "“I told her. Monday. She said finals ain’t a food.” The grin got out. She let it. “Offer’s open, Carmel. It’s a fish. It keeps.”" },
      { t: 'p', text: "She shut the phone without answering it. A text cost what it cost, and her mother could wait for the free minutes." }
    ] },
    { t: 'p', text: "Then she pulled the desk pen out to the end of its chain and took the cap off with her teeth." },
    { t: 'p', text: "She laid her left hand flat on the blotter. Under the knuckles a Wednesday’s *BUY ICE* had nearly washed off. She printed over the place, slowly, in block capitals. She wrote anything that was evidence that way." },
    { t: 'p', text: "***SAT.***" },
    { t: 'p', text: "And under it, smaller: **19.**" },
    { t: 'p', text: "She blew on it. Then she held the hand out to him across the desk, knuckles up, like a girl showing a ring." },
    { t: 'p', text: "“So I don’t forget. Your ma’s. Nine chairs.”" },
    { t: 'p', text: "“Ten.”" },
    { t: 'p', text: "“*Ten.*” She took the hand back and looked at it herself. She liked it there." },
    { t: 'choice', id: 'e1m5_sat', style: 'action', prompt: "*SAT. 19. On her hand, in ink, where everybody who signs for a package this week will read it.*", options: [
      { tag: 'Match', text: "Take the pen. Write it on your own hand.",
        fx: { flag: { satHand: 'matched' }, log: "Sunday. Twelve and oh. SAT. on the back of her hand." },
        blocks: [
          { t: 'p', text: "He took the pen out of her fingers. He printed it on the back of his left hand, below the watch. *SAT.* His capitals were an accountant’s." },
          { t: 'p', text: "“Look at that. He’s notarized.”" },
          { t: 'p', text: "She reached over and pressed the back of her hand to the back of his, ink to ink, and held them there a second to check that they agreed. They did. Hers had come off on him a little, backward." }
        ] },
      { tag: 'Dry', text: "“It’s two weeks out. It’ll wash off.”",
        fx: { flag: { satHand: 'dry' }, log: "Sunday. Twelve and oh. SAT. on the back of her hand." },
        blocks: [
          { t: 'p', text: "“It’s two weeks out. It’ll wash off.”" },
          { t: 'p', text: "“Then I’ll write it again. I got a pen. I got a whole *cup* of pens, Carmel, I work at a desk.”" },
          { t: 'p', text: "She wrote it again right then, over the first one, darker, pressing. She held it up to him a second time, in case he had anything further." }
        ] },
      { tag: 'Kiss', text: "Kiss the hand. Above the ink, not on it.",
        fx: { flag: { satHand: 'kissed' }, log: "Sunday. Twelve and oh. SAT. on the back of her hand." },
        blocks: [
          { t: 'p', text: "He took the hand back out of the air and kissed it, on the knuckles, above the ink and not on it." },
          { t: 'p', text: "She was on shift, at the desk, and she’d had a rule about that since September. She let him, exactly once. She kept her eyes on the lobby camera the whole time, like a girl holding still for a shot." },
          { t: 'p', text: "“That’s going in the incident log,” she said. “*Resident was fresh.*”" }
        ] }
    ] },
    { t: 'p', text: "A floor buffer started up somewhere behind the mailboxes. It was the same one, or its brother." },
    { t: 'p', text: "“Go to bed,” Dani said. She had the highlighter again. “You got the tilt-table kid to drive Tuesday, and Wells Tuesday night, and me Wednesday. That’s a full dance card.”" },
    { t: 'p', text: "“Kincaid, W. Plus two.”" },
    { t: 'p', text: "“Plus *me,*” she said, “on Wednesdays.”" },
    { t: 'p', text: "She slid a pink slip across the laminate, and the pen after it. He did not ask about a package. He signed. It was for security." },
    { t: 'p', text: "She read the signature, as she always did, in case he had turned into somebody else since Monday. She put the slip in the peppermint jar and went back to cutting eight things." },
    { t: 'p', text: "“Night, Carmel.”" },
    { t: 'p', text: "“Night.”" },
    { t: 'p', text: "He went up the stairs. Behind him the lobby television said *twelve and oh* once more, and she told it to shut up." },
    { t: 'card', kind: 'time', text: "FRIDAY" }
  ],
  next: 'cut_send'
});
