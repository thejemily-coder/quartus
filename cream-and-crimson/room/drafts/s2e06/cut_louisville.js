PART('cut_louisville', {
  title: "Collared",
  location: "A bedroom in Louisville, Kentucky",
  time: 'Sat Dec 26, 2009 · 12:40 PM',
  pov: 'whitney',
  heat: 0,
  blocks: [
    { t: 'p', text: "Whitney Blanton sat on a made bed in her mother’s house, in an IU sweatshirt. The laptop was on a pillow. The pad lay open beside it. It was the pad that had *10/5* and *11/5* and *12/5* on an earlier page." },
    { t: 'p', text: "On the screen there was a photograph of a throat. Somebody’s little sister had taken it from four inches and captioned it in capitals. There was a chain, and there were two letters." },
    { t: 'p', text: "She looked at it the way an editor looks at someone else’s lede." },
    { t: 'p', text: "She was pleased. It was a clean fact. It had a date, and it closed a column. She uncapped the pen and wrote, in the small upright hand:" },
    { t: 'beat', text: "***12/25. Collared.***" },
    { t: 'p', text: "She looked at the word. It was the right word for a headline, and she did not like it." },
    { t: 'p', text: "She did not cross it out. She had never crossed out a true thing on that pad." },
    { t: 'p', text: "The furnace came on under the floor, and went off again. After a time she wrote something under it, smaller." },
    { t: 'beat', text: "*chin up — whose hand?*" },
    { t: 'set', fx: { stat: { 'whitney.interest': 1 }, flag: { whitneyCollared: true } } },
    { t: 'p', text: "Then she turned the pad face down. She lay back and looked at the ceiling of the room she had grown up in." },
    { t: 'if', cond: "f.xmasNight === 'stay'", then: [
      { t: 'goto', scene: 'boat_ramp' }
    ], else: [
      { t: 'goto', scene: 'monon_sat' }
    ] }
  ]
});
