PART('accord', {
  title: "The Horse Has Opinions",
  location: "The Accord · State Road 37 north, Bloomington to Carmel",
  time: 'Sat Dec 19, 2009 · 11:00 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "It was seventy miles, and they had until four to drive them. His mother had said four and meant not before. So the Accord went north up 37 at the speed limit exactly, through cut limestone and bare woods and fields the color of a paper bag, with nobody in it in a hurry for the first time all week." },
    { t: 'p', text: "Sully’s horse rode on the dashboard, where Wes had stood it that morning so it would not get lost in a box. It was an inch and a half of brown plastic with one leg up. It faced the road." },
    { t: 'p', text: "Ruth Ann unrolled the top of the paper sack. In it were three apples and a pint jar with a gingham square under the ring. She gave one apple back over the seat to Lincoln, and held one out to Wes until he took it, and kept the third. The jar she did not offer anyone." },
    { t: 'p', text: "“That is for your mother,” she said. “It is apple butter. My mother puts it up. It is not a payment. It is what one brings.”" },
    { t: 'p', text: "“She’ll like it.”" },
    { t: 'p', text: "“She will be polite about it. That is different. I will know which.” She rolled the sack shut again." },
    { t: 'if', cond: "f.denny === 'invited' || f.denny === 'visited'", then: [
      { t: 'p', text: "They were past the last of the Bloomington exits before she said anything about the lake. She said it to the windshield, the way she would have read off a chart." },
      { t: 'p', text: "“You asked that man something. He did not answer right away. Then he looked at the water.”" },
      { t: 'p', text: "“Yeah.”" },
      { t: 'if', cond: "f.denny === 'invited'", then: [
        { t: 'p', text: "“My father does that with a bid,” she said. “When a man asks him to build a thing he has not built before. He looks at a field. It is usually a yes he is not ready to be seen saying.”" }
      ], else: [
        { t: 'p', text: "“My father does that,” she said, “when somebody has told him a thing he did not know he wanted to hear. He goes out and looks at a field. He comes back in for supper and says nothing about it for a year.”" }
      ] },
      { t: 'p', text: "She did not ask who the man was. She ate a piece of her apple. A mile went by." },
      { t: 'p', text: "“He has your hands,” she said." },
      { t: 'p', text: "“My dad’s.”" },
      { t: 'p', text: "“I will see, then.”" }
    ] },
    { t: 'p', text: "He reached for the radio somewhere past the Morgan County line, out of habit. Her eyes went to his hand. They did not stay there long. His hand came back to the wheel on its own." },
    { t: 'p', text: "It did not matter. There was a radio in the back seat, and it had a rice cooker on its lap, and it had been briefed." },
    { t: 'p', text: "She interviewed him instead. She did it about nothing, and thoroughly, as if there would be a test on it. How many chairs were at his mother’s table. (Eight in the leaves, ten with the folding ones; nine at Thanksgiving.) Whether the dishwasher was the one that worked. (It worked. You were not to open it. Nobody could say why.) Whether his younger brother would ask her height. (He would. He asked everybody. It went in a table.) Lincoln, from the back, said that he had given Teddy his height four times by telephone and that Teddy had entered it each time as provisional. What the board in the hall was for, in a house, when everybody in the house could talk." },
    { t: 'p', text: "“My mom writes who’s coming,” he said. “And what day.”" },
    { t: 'p', text: "He heard himself say it, and then he drove for a while." },
    { t: 'p', text: "“It is a parliamentary system,” Lincoln said, from the back. “I have been briefed. The mother is the prime minister. The father is the queen. He signs what is put in front of him. Teddy is the opposition. Nora is the press.”" },
    { t: 'p', text: "“What’s Wes?”" },
    { t: 'p', text: "“Wes is the weather,” Lincoln said. “Everybody watches the weather. Nobody votes on it.”" },
    { t: 'p', text: "Ruth Ann wrote nothing down, because she had nothing to write on. He could see her keep it anyway." },
    { t: 'p', text: "Then Lincoln leaned forward, with the rice cooker between his knees and his chin between the front seats, and asked the thing he had evidently been waiting since Bloomington to ask, with real seriousness, as a man asks about a culture." },
    { t: 'p', text: "“Ms. Yoder. A buggy. Does it have a horn?”" },
    { t: 'p', text: "“It has a horse.”" },
    { t: 'p', text: "There was half a second in the car. On the dashboard Sully’s horse went on facing the road, one leg up." },
    { t: 'p', text: "“The horse has opinions,” she said." },
    { t: 'p', text: "Wes laughed." },
    { t: 'p', text: "It was not one he had chosen. It came up from somewhere under the seat belt and went out of him with his head back against the rest, loud, the real one, with nothing held back in it. His hands went with it. The Accord drifted a foot to the right in its lane, onto the rumble strip, and buzzed, and he brought it back. It surprised all three of them. It surprised him most." },
    { t: 'p', text: "Ruth Ann did not turn her head. She looked straight out through the windshield at State Road 37, with her apple in her lap, and noted it, the way she noted everything." },
    { t: 'p', text: "“That is the first I have heard from you in December,” she said. “I was keeping track.”" },
    { t: 'p', text: "“You were keeping track.”" },
    { t: 'p', text: "“Somebody should.”" },
    { t: 'p', text: "From the back seat, loud, delighted, in the voice the whole floor did: “LAUGH. I am marking it for the floor.” And then, more quietly, to the rice cooker: “Strong audience.”" },
    { t: 'set', fx: { stat: { 'ruthann.bond': 1, 'lincoln.bond': 1 } } },
    { t: 'p', text: "He wiped his eye with the side of his wrist, the watch side. He did not know when he had last laughed hard enough to move a car. He found he was not going to work it out. It was a good thing to have done in front of these two, and he left it there." },
    { t: 'card', kind: 'location', text: "Martinsville" },
    { t: 'p', text: "Lincoln had read about the breaded pork tenderloin. He had read that it was larger than the bun, by law, and he wished to see it with his own eyes before he would believe a thing like that about a sandwich. So they stopped in Martinsville at a diner with a pie case and a counter and a waitress who called all three of them hon, Ruth Ann included, which Ruth Ann allowed." },
    { t: 'if', cond: "f.denny === 'no'", then: [
      { t: 'p', text: "They had time to spend and they spent it there. The tenderloin came out on a plate the size of a hubcap with the bun sitting on top of it like a hat on a man too big for it, and Lincoln stood up to photograph it, and the waitress said she would bring him another one to take home if he would sit down. He ate all of it. He explained, between bites, that in Wenzhou a pig was respected and here a pig was hammered flat and then respected, and that he did not yet know which was the higher honor." },
      { t: 'p', text: "Ruth Ann had soup, and asked the waitress how the soup was made, and was told, and nodded as if she would check. Wes had the tenderloin too, and coffee, and the waitress filled the coffee four times, and nobody looked at a clock. Lincoln photographed the pie case. Ruth Ann paid for her own soup out of a pencil pouch and would not discuss it." },
      { t: 'p', text: "When they came out it was past one and the sky was the same gray it had been at nine. Nobody had asked about the light at the bypass. Nobody did, all afternoon." }
    ], else: [
      { t: 'p', text: "It was a short one. The tenderloin came out on a plate the size of a hubcap with the bun on top of it like a hat on a man too big for it. Lincoln photographed it and then ate all of it, and explained, between bites, that in Wenzhou a pig was respected and here a pig was hammered flat and then respected, and that he did not yet know which was the higher honor. Ruth Ann had soup and paid for it out of a pencil pouch and would not discuss it." }
    ] },
    { t: 'p', text: "North of Martinsville the road went flat and straight, and the car got quiet. Lincoln was asleep in the back, or doing a good job of it, with his cap over his eyes and both arms round the rice cooker. Ruth Ann had her hands folded on the paper sack. The heater ran. The horse faced north." },
    { t: 'p', text: "It was the kind of mile you could say something into. He had known since Thursday at the bus shelter that there would be one, somewhere on this road, and he had not decided what he would do with it." },
    { t: 'choice', id: 'e4m5_opening', style: 'dialogue', prompt: "*A quiet mile. Lincoln is asleep, or very nearly.*", options: [
      { tag: 'Sideways', text: "“You were up early Tuesday.”",
        fx: { flag: { opening: 'early' }, log: "Saturday. A quiet mile. She told you nothing." },
        blocks: [
          { t: 'p', text: "“You were up early Tuesday,” he said. He said it to the road." }
        ] },
      { tag: 'Ask', text: "“Is she all right?”",
        fx: { flag: { opening: 'allright' }, log: "Saturday. A quiet mile. She told you nothing." },
        blocks: [
          { t: 'p', text: "“Is she all right?”" },
          { t: 'p', text: "He did not say who. There was nobody else it could have been, and they both knew it." },
          { t: 'p', text: "“That is hers to say,” Ruth Ann said. “You may ask her.”" }
        ] },
      { tag: 'Look', text: "Say nothing. Look at her once.",
        fx: { flag: { opening: 'look' }, log: "Saturday. A quiet mile. She told you nothing." },
        blocks: [
          { t: 'p', text: "He said nothing. He took his eyes off the road for as long as it was safe to, which was not long, and looked at her once, and put them back." },
          { t: 'p', text: "She had felt it. She did not turn her head." }
        ] }
    ] },
    { t: 'p', text: "She was still for a moment. Her hands stayed folded on the sack. A semi went by them in the left lane with a long sigh of air, and the Accord rocked a little in its wake, and settled." },
    { t: 'p', text: "“In November I told you what I saw,” Ruth Ann said. “On a curb, at a bus. I am not going to, this time.” She looked at the road ahead of them, the whole straight gray length of it. “I am telling you nothing.”" },
    { t: 'p', text: "He drove. A mile went under them, marked off by its little green sign." },
    { t: 'p', text: "“That is also arithmetic,” she said." },
    { t: 'p', text: "He thought about that for a mile, and found that it was." },
    { t: 'p', text: "“Okay,” he said." },
    { t: 'p', text: "“Yes,” said Ruth Ann. “That one.”" },
    { t: 'p', text: "In the back seat Lincoln did not move at all, so carefully that it was nearly a sound." },
    { t: 'p', text: "Somewhere before Indianapolis she unfolded her hands. She had one thing more, and she said it in the voice for things that were hers." },
    { t: 'p', text: "“My father will want to shake your father’s hand,” she said. “He will do it for a long time. It is not a contest. He is thanking him for a thing he has no other way to say. Tell your father, so that he does not let go first.”" },
    { t: 'p', text: "“I’ll tell him.”" },
    { t: 'p', text: "“He will think it is a contest anyway. They always do. Tell him.”" },
    { t: 'p', text: "They were going to be early. His mother had said not before four, and she had meant it. South of Indianapolis he pulled off and filled a tank that did not need filling, and then sat in a supermarket lot with the engine running while Lincoln went in for batteries. Lincoln came out forty minutes later with batteries, a poinsettia, and a great deal to say about the size of the store. Ruth Ann held the poinsettia on her knees the rest of the way." },
    { t: 'p', text: "Indianapolis came up out of the flat and went round them on 465, a city taking no notice. Then Meridian, and the Christmas lights on the strip malls going on in the middle of the afternoon because they were on timers and did not know any better. Then 116th Street, and the Monon crossing it, a trail with a man on it running in shorts in December, which Lincoln sat up for, precisely, and photographed." },
    { t: 'p', text: "Then the turn, and the street he could have driven asleep, and at the end of it the cul-de-sac." },
    { t: 'p', text: "There was a truck already at the curb in front of his mother’s house. It had lettering on its door that he could not read yet, and a man standing beside it with his hat already in his hand." },
    { t: 'p', text: "The clock on the dash said 3:55. Ruth Ann looked at it, and at the truck, and buttoned the top button of her coat, which was already buttoned." }
  ],
  next: 'cul_de_sac'
});
