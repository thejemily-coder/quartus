PART('cut_cuff', {
  title: "Cold, Not Hot",
  location: "The HPER · a women’s locker room · the sinks",
  time: 'Sat Nov 14, 2009 · 5:15 AM',
  pov: 'ruthann',
  heat: 0,
  blocks: [
    { t: 'p', text: "Ruth Ann Yoder had ten minutes off the first-aid corner, and she meant to spend one of them on her face. At a quarter past five in the morning the locker room had the bass in its pipes and nobody in it." },
    { t: 'p', text: "Nearly nobody. Her roommate was at the last sink." },
    { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
      { t: 'p', text: "She was in the white shirt and the pearls. The camel coat was folded over the next basin, and both cuffs of the shirt were turned back, the left one twice. She was washing her hands. The soap was long gone. She went on, palm over palm, under water that steamed, like a person who has been given a number to count to and has lost her place." },
      { t: 'p', text: "On the steel shelf above the sink was a man’s wristwatch. It was old, and the leather strap had gone dark at one hole. It had been set down as you would set down a sleeping bird." },
      { t: 'p', text: "“You’ve washed those,” Ruth Ann said." },
      { t: 'p', text: "Caroline looked at her in the mirror." },
      { t: 'p', text: "“Have I.”" },
      { t: 'p', text: "She turned off the tap. She did not say what she had been washing off. There was nothing on them, and there had been nothing on them for some time." }
    ], else: [
      { t: 'p', text: "She was in the white shirt and the pearls. The camel coat was off, and she had its left cuff under a running tap. She was working at it with a paper towel, in small circles, like someone rubbing out a word. Her own shirt cuff was folded back twice to keep it out of the way." },
      { t: 'p', text: "On the steel shelf above the sink was a man’s wristwatch. It was old, and the leather strap had gone dark at one hole. It had been set down as you would set down a sleeping bird." },
      { t: 'p', text: "The water was steaming." },
      { t: 'p', text: "“Cold,” Ruth Ann said. “Not hot. Hot sets it.”" },
      { t: 'p', text: "Caroline looked at her in the mirror. Then she turned the tap, all the way over." },
      { t: 'p', text: "“Thank you.”" },
      { t: 'p', text: "She did not say what it was. Ruth Ann had done the wash for eight people since she was nine. She knew what came out in cold and stayed in hot. It was a short list." }
    ] },
    { t: 'p', text: "Caroline pulled a fresh towel from the box and laid it over the watch. She did not do it quickly. She did it like covering a dish." },
    { t: 'p', text: "Ruth Ann had already read the hour off it. It was keeping good time." },
    { t: 'p', text: "She washed her face in the cold and dried it, and went back up to her corner." },
    { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
      { t: 'p', text: "Twenty minutes later a boy sat down in her folding chair. She had the gauze out before she saw there was nothing to put it on. His hands smelled of nothing at all. His left wrist had a pale band on it, the width of a strap." }
    ], else: [
      { t: 'p', text: "Twenty minutes later a boy held out a right hand for her to wrap. It smelled of juniper. His left wrist had a pale band on it, the width of a strap." }
    ] },
    { t: 'p', text: "She put the two things side by side in her mind, like jars on a shelf, and shut the cupboard." },
    { t: 'p', text: "She would say nothing. She could not lie, and nobody was going to ask." }
  ],
  next: 'dawn_hands'
});
