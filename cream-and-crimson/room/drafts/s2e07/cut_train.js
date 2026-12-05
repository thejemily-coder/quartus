PART('cut_train', {
  title: "North of Evanston",
  location: "A commuter train, the North Shore line, northbound",
  time: 'Sat Jan 2, 2010 · Dusk, Central',
  pov: 'caroline',
  heat: 0,
  blocks: [
    { t: 'p', text: "She took a window seat on the lake side, on the lower level, facing the way the train was going. She kept her coat buttoned and her gloves on and her hands on her knees." },
    { t: 'p', text: "The car was a third full. There was a man asleep under a Bears hat, and a woman with three shopping bags. Neither of them knew her. The conductor came through and punched the ticket and said, “Lake Forest,” to nobody, and she said, “Thank you,” in the voice for conductors." },
    { t: 'p', text: "The city went by on the other side. On hers there were back porches, and then, between buildings, a gray that was the lake. She did not open anything. She sat through three stations in Evanston with her hands where they were." },
    { t: 'if', cond: "f.noraChicago === 'truth'", then: [
      { t: 'p', text: "North of Evanston she undid two buttons and took out a manila envelope." },
      { t: 'p', text: "It had been taped in a way. The tape went across the flap and down both sides and under, in one piece. She looked at how it had been done. Then she slit it along the fold with her thumbnail, in one pass, and did not tear the paper." },
      { t: 'p', text: "It was a photograph. It was eight by ten, black and white, on heavy paper, and it had been printed with care, by hand. One corner was a little dark, where a thumb had held it in the tray." },
      { t: 'p', text: "A concourse, in October, by the food bins. There were a great many people in it, and nearly all of them were blurred. A girl in pearls was not. She had been caught from the hip, from below, and she did not know it. She was looking at a boy." },
      { t: 'p', text: "The boy did not know it either. He was not looking at her. He was looking down and to one side, at a much smaller boy, who was explaining something with both hands. And the camera had what the older one’s face was doing while he listened. There was nothing careful in it anywhere." },
      { t: 'p', text: "She turned it over. On the back, in grease pencil:" },
      { t: 'beat', text: "*19. — N.K. (tax)*" },
      { t: 'p', text: "She turned it face up again, and held it by the edges, on her knees." },
      { t: 'p', text: "The train stopped at Wilmette. It stopped at Kenilworth." },
      { t: 'p', text: "At Winnetka the doors opened on a lit platform. There was a shelter on it, and a bench, and a road going off under bare trees toward the houses. The cold came in along the floor. The doors stood open for as long as they do." },
      { t: 'p', text: "She did not look up." },
      { t: 'p', text: "The doors closed. The platform slid off the glass, and after it there was only the window, with a girl in it, looking down." },
      { t: 'p', text: "She had it in front of her from Wilmette to Lake Forest. When the conductor called the stop she opened the black notebook, which was not a planner, from the back. There was a postcard there already: two bronze lions in wreaths. She laid the photograph in on top of it and ran the elastic round." },
      { t: 'p', text: "Two fingers of her right glove went up to her scarf. They rested there, on the wool, over what was under it." },
      { t: 'p', text: "They came away." }
    ], else: [
      { t: 'p', text: "North of Evanston she unbuttoned the flap of her right-hand pocket." },
      { t: 'p', text: "She took out a cardboard sleeve from an auto-parts store, with a 3x5 card held to it by a rubber band. Under it in the pocket there was a clementine. She took that out as well." },
      { t: 'p', text: "She read the card. She had read it already, in a car, at a meter. It was four words in block capitals." },
      { t: 'beat', text: "**FOR THE YELLOW ONE.**" },
      { t: 'p', text: "She read it once, the way she read everything." },
      { t: 'p', text: "Then she read it again. It was four words. It did not take long either time." },
      { t: 'p', text: "She peeled the clementine in one piece and laid the peel on her knee. She ate it a section at a time, with her glove off, looking at the card, through Wilmette and Kenilworth." },
      { t: 'p', text: "At Winnetka the doors opened on a lit platform, with a bench on it and a road going off under bare trees toward the houses. The cold came in along the floor." },
      { t: 'p', text: "She did not look up." },
      { t: 'p', text: "When the doors had closed she opened the black notebook, which was not a planner, from the back. There was a postcard there already, of two bronze lions in wreaths. She slid the cardboard sleeve in under the elastic, against the back cover, where it made a ridge. She pressed the ridge flat with her thumb. It did not go flat." },
      { t: 'p', text: "She put the peel in her pocket, and her glove on, and her hands on her knees." }
    ] }
  ],
  next: 'south'
});
