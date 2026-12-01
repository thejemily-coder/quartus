PART('porch_ask', {
  title: "You Got a Car",
  location: "The Phi Lambda Nu house · the porch",
  time: "Thu Oct 1, 2009 · 6:40 PM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The last dinner of rush was chili, because chili could be stretched, and Drew had been stretching it since noon. It came out of the baptismal-font pot in Styrofoam bowls, with a sleeve of saltines going around behind it like a collection plate. It was the first night you could see your breath on North Jordan." },
    { t: 'p', text: "Colin rang his water glass with a spoon until the porch gave up. Tweed over the T-shirt, the mallet under one arm like a field marshal’s baton." },
    { t: 'p', text: "“The chair thanks the gentlemen from Briscoe,” he said, “for three weeks of eating our food and improving our average. Bids go out Monday, by hand. We are not a house that owns stationery. The brothers vote Sunday night, and rushees are not welcome on the property during the vote, which is a rule the chair has just invented and will defend to the death.”" },
    { t: 'p', text: "Lincoln wrote that down. He had been to every event Lambda Nu had held since the eleventh of September and had taken notes at all of them, in a hand so neat it looked typed. Rhett adored him without reservation. Rhett had his feet in Lincoln’s lap again and was explaining the Kentucky Derby to him as a religious observance." },
    { t: 'p', text: "Brick was at the rail with Drew, a bowl in each hand because he had been handed a second one and had not felt it was his place to refuse. He said it low. He said it to Drew. He did not say it low enough." },
    { t: 'p', text: "“He’s a bit. You don’t pledge a bit.”" },
    { t: 'p', text: "Lincoln’s pen stopped. Then it went on. He did not look up, and Rhett, mid-sentence about mint juleps, did not notice anything, and Drew looked into his chili as if it had said it. Wes was on the top step, close enough to see the page. Under the line about the vote Lincoln had written two words, and underlined neither of them." },
    { t: 'p', text: "*NO LAUGH.*" },
    { t: 'p', text: "He closed the notebook on his finger and asked Rhett what a julep was made of, with real interest." },
    { t: 'p', text: "At the other end of the porch Teo had Drew’s payment sheet out. Wes had watched it move from one pair of jeans to another for two weeks, folded in four, and had never once seen it opened in front of a person. It was open now, against Teo’s knee. He did not look at it. He had it by heart." },
    { t: 'p', text: "“What’s it cost,” Teo said, “if you count everything?”" },
    { t: 'p', text: "Drew put his bowl down, which was a courtesy. “Six-fifty for the semester. A hundred and ten for the pledge fee, one time. The pin’s forty, and you don’t have to buy it till spring.” He did not round anything. “Two hundred down by Monday holds a place. The rest goes on the plan.”" },
    { t: 'p', text: "“Okay,” Teo said." },
    { t: 'p', text: "Wes knew most of the okays there were. This was not one of his. It was the one that meant a number had been looked at, and would be looked at again later, in the dark. Teo folded the sheet back along its creases and put it away." },
    { t: 'p', text: "Tack had the folding chair at the head of the porch, the one that had come up from the chapter room in September and never gone back down. He had a coffee can beside it for the shells, and a bowl of chili in both hands." },
    { t: 'if', cond: "f.tack === 'money'", then: [
      { t: 'p', text: "Halfway through, he took the bowl to the rail and finished it there, standing, with his back to the top step. It had been turned on Wes, more or less, since a night in September when Wes had said the word *money* in a room too small for it. He scraped the bowl." }
    ], else: [
      { t: 'if', cond: "f.tack === 'wait'", then: [
        { t: 'p', text: "Wes had been watching that chair for ten days, waiting for a better moment. It was the first bowl. Tack ate it slowly, like a man getting reacquainted with something, and Wes felt the ten days go out of him like air out of a tire." }
      ], else: [
        { t: 'p', text: "He was eating it, without hurry and without comment. Sully, two places down, counting the way he counted food, said nothing. He looked at Wes exactly once, over the top of his own bowl, and went back to explaining to Teo why the Cubs were a moral failing." }
      ] }
    ] },
    { t: 'p', text: "From the back of the house, through the bunker window, which was open an inch for the hot plate, Dwight Yoakam was singing “Guitars, Cadillacs” to nobody, low." },
    { t: 'p', text: "Tack set the bowl down on the boards and spat a shell into the can. He looked at the street." },
    { t: 'p', text: "“You got a car, Catcher.”" },
    { t: 'p', text: "It was not a question, so it took Wes a second." },
    { t: 'p', text: "“I’ve got an Accord.”" },
    { t: 'p', text: "“That’s a car. Ranger’s got no transmission.” Another shell. A pause about the length of a man deciding something he had already decided twice, in the dark, and was deciding again now in front of people. “VA’s handing out checks in Indianapolis tomorrow. Emergency ones. You stand in a line. I’d need to be in it by seven.”" },
    { t: 'if', cond: "f.tack === 'money'", then: [
      { t: 'p', text: "He did not look over. “You offered once.” Something was buried in it, under the gravel of the voice, and he did not dig it up, and Wes did not either. “This ain’t that. This is a ride.”" }
    ] },
    { t: 'p', text: "“I’ll be out front at six.”" },
    { t: 'p', text: "“I’ll put gas in it.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“I mean it about the gas.”" },
    { t: 'p', text: "“I know you do.”" },
    { t: 'p', text: "That was all of it. Tack did not say what the check was for, and Wes did not ask, and nobody on that porch, which had ears all down its length, said one word about what had just happened. Rhett went on about bourbon. Drew picked his bowl back up." },
    { t: 'p', text: "Sully had gone to the top of the steps to see what Zeta was grilling, with his weight on the good leg and a hip out. The whistle went, once, sharp, off the end of the porch." },
    { t: 'p', text: "“Sullivan. You’re standing like a question mark. Stand like a statement.”" },
    { t: 'p', text: "Sully stood like a statement. It cost him something in the knee. Nobody saw it but Wes, and Tack, who looked back at the street. In the bunker the song ran out, and Tack picked up his empty bowl and held it in both hands for the warmth." }
  ],
  next: 'lot_clip'
});
