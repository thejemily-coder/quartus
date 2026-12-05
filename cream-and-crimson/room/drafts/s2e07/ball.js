PART('ball', {
  title: "That One Was Free",
  location: "The Brandts’ basement · Carmel",
  time: 'Thu Dec 31, 2009 · 11:57 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "He had brought the cooler back down himself at half past, which nobody had asked him to do, and set it by the bar, and Hannah had sat on it." },
    { t: 'p', text: "Now somebody had found the projector’s remote and the sound was up, and the far wall was a crowd twelve feet wide in a city none of them was in, all looking at the same pole. Seventy people in fourteen sweatshirts had turned to face it, like a congregation. Kyle was on the pool table in his paper crown, conducting." },
    { t: 'p', text: "Hannah was beside him with a plastic cup she had not drunk out of since nine. Her shoulder was against his arm. It was not doing anything there. It was there." },
    { t: 'p', text: "“*TEN!*”" },
    { t: 'p', text: "Cole Mahler had not left. He was by the front stairs, one step up, with his hands in the navy jacket, watching the wall the way he had watched the yard. His mouth did not move. Everybody else’s did." },
    { t: 'p', text: "“*NINE! EIGHT!*”" },
    { t: 'p', text: "The phone was in Wes’s coat with the ringer up. Midnight here was eleven in Illinois. The desk called at eleven. It had been late once, on Tuesday, on purpose." },
    { t: 'p', text: "“*THREE!*”" },
    { t: 'p', text: "Hannah turned her head and looked up at him. Not a question. She did not do questions at a countdown; she did vitals." },
    { t: 'p', text: "“*TWO!*”" },
    { t: 'choice', id: 'e7c6_twelve', style: 'action', prompt: "*Two. Hannah, with a cup in her hand, waiting to see which.*", options: [
      { tag: 'Honest', text: "Kiss her.",
        fx: { flag: { nyeHannah: 'kiss' }, log: "Midnight, Eastern. A basement in Carmel." },
        blocks: [
          { t: 'p', text: "He kissed her on *one,* and the room went off around them." },
          { t: 'p', text: "It was a good one. It was brief and fluent, and neither of them had to look for anything in it. She tasted of cold air and cherry Chapstick and nothing out of the cup. Around them seventy people were kissing whoever was nearest and shouting, and a flash went off, and then a second one, from somebody who was going to put them in an album and draw the wrong conclusion in the caption." },
          { t: 'p', text: "She stepped back. Her eyes were bright and entirely awake." },
          { t: 'p', text: "“Happy New Year, Wes. That one was free.”" },
          { t: 'p', text: "She patted his chest twice, flat-handed, the way you pat the hood of a car you like, and turned round into the arms of somebody named Becca, who screamed." }
        ] },
      { tag: 'Friends first', text: "A hug that lasts.",
        fx: { flag: { nyeHannah: 'hug' }, log: "Midnight, Eastern. A basement in Carmel." },
        blocks: [
          { t: 'p', text: "He put his arms round her on *one,* and the room went off around them, and somebody’s flash caught it, and he did not let go when the room did." },
          { t: 'p', text: "Her chin found his shoulder. She smelled of the cold off the deck. For a while they stood like that in the middle of seventy people kissing whoever was nearest, and nobody looked at them, because a hug is not news." },
          { t: 'p', text: "“You’re thinking so loud I can hear Illinois,” she said into his coat." },
          { t: 'p', text: "“It’s eleven there.”" },
          { t: 'p', text: "She leaned back far enough to look at him." },
          { t: 'p', text: "“Then you’ve got an hour, genius. Go use it.”" }
        ] },
      { text: "Step outside.",
        fx: { flag: { nyeHannah: 'outside' }, log: "Midnight, Eastern. A basement in Carmel." },
        blocks: [
          { t: 'p', text: "He was at the back stairs before he had decided to be, and on them at *one,* with his hand on the rail and a flash going off somewhere behind him in a room that was about to put him in the corner of a photograph." },
          { t: 'p', text: "He looked back. Across forty heads Hannah found his eye, the way she found anybody in any room. She lifted the cup an inch." },
          { t: 'p', text: "*Go,* she mouthed." },
          { t: 'p', text: "He went up through the dark kitchen and out the slider and shut it behind him, and the room went off under his feet, the whole basement at once, up through the boards of the deck and through the glass, a new year heard through a floor." }
        ] }
    ] },
    { t: 'p', text: "The phone in his coat had not rung." },
    { t: 'p', text: "It was eleven o’clock in Illinois, on the dot. He went to find his car." }
  ],
  next: 'its_january'
});
