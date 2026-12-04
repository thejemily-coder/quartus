PART('cut_log', {
  title: "L",
  location: "A third-floor bedroom · Green Bay Road, Lake Forest",
  time: 'Thu Dec 24, 2009 · 12:40 AM Central',
  pov: 'caroline',
  heat: 0,
  blocks: [
    { t: 'p', text: "The floor. A radiator, ticking as it cooled. A girl lay asleep on the carpet with her heels up on it and a BlackBerry on her breastbone. The screen was dark." },
    { t: 'p', text: "She woke. There was a crease down one cheek, from the pile of the carpet. She lifted the phone and looked at it as at a clock that had let her down. The call was long over." },
    { t: 'p', text: "She thumbed it awake and went to the call log." },
    { t: 'p', text: "The top line was tonight, with a duration. The line under it was last night. The line under that was the night before. It was the same entry four nights running, and each had its figure beside it. She did not add them. Her thumb went past." },
    { t: 'p', text: "She kept scrolling. December went by under the glass: a mother, a boy who signed with an *x,* a recruitment counselor, a coach house, the mother again. The radiator ticked. She came into November, and there her thumb slowed." },
    { t: 'beat', text: "*Nov 27. 2:47 AM. 773—*" },
    { t: 'p', text: "There was no name on it. There was a small arrow, bent back on itself, for a call that had not been answered." },
    { t: 'p', text: "She did not call it. She held the line of type under her thumb for some seconds. Then she pressed the menu key." },
    { t: 'beat', text: "***Add to Contacts***" },
    { t: 'p', text: "A blank field, and a cursor going on and off in it. She typed one letter." },
    { t: 'beat', text: "**L**" },
    { t: 'p', text: "She looked at it. The cursor went on and off after it. She added nothing." },
    { t: 'beat', text: "*Save.*" },
    { t: 'p', text: "The log came back. Where there had been a number there was now a letter, with the same date beside it, and the same hour." },
    { t: 'set', fx: { flag: { numberKept: true } } },
    { t: 'p', text: "She set the phone face down on the carpet, squared to the edge of the rug. She lay back. Somewhere under her, two floors down, the ice-maker dropped its ice." },
    { t: 'p', text: "She looked at the ceiling of the house she had grown up in, with her eyes open." },
    { t: 'beat', text: "Next: “Christmas.”" },
    { t: 'if', cond: "f.letterOpened === 'garage'", then: [
      { t: 'end', summary: "Four days. A stride, short. A parliamentary system. A green sticker. A letter held up to a bulb. January third, in purple. A Maytag, verified. Steady as a metronome. Weather. The wrong song on. A question with two verbs. Sixty-four. A statement with a name in it. A note on a door, signed. Blue ink. A film canister. A Camry in the driveway. Five miles, three hours. An open line." }
    ], else: [
      { t: 'end', summary: "Four days. A stride, short. A parliamentary system. A green sticker. A plate, carried downstairs. January third, in purple. A Maytag, verified. Steady as a metronome. Weather. The wrong song on. A question with two verbs. Sixty-four. A statement with a name in it. A note on a door, signed. Blue ink. A film canister. A Camry in the driveway. Five miles, three hours. An open line." }
    ] }
  ]
});
