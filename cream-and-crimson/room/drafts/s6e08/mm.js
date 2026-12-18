// S6E08 mm — "Mm." — TIER-1 (DECISIONS S6E08-1, S6E08-B2 / REV-2). Group A. sc 6, target ~500.
// Sat Oct 16, 2010, 3:55-4:10 AM. Lambda Nu, the basement stairs; Tack asleep on the good couch in the chapter room.
// The Hamilton (Frank's) is wound at 4:02 AM, six hours late: the SECOND late wind of the fall (first: Thu Oct 7, in the Saab, with her).
// Tack says ONE word, "Mm.", and nothing more on any branch. He does not ask where Wes was. Wes does not explain. No name for Friday's girl.
// c4 s6e08c4_mm (sleep | late | sit) -> s6MmReply (read by the_roof). Effects: s6LateWind true. No stat.
PART('mm', {
  title: "Mm.",
  location: "Lambda Nu · the basement stairs",
  time: 'Sat Oct 16, 2010 · 3:55 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The house had been put to bed by people who knew how. The wristbands were in a coffee can on the hall table, with Colin’s binder squared beside it. Somebody had mopped. The front room smelled of beer and floor cleaner, and a pledge was asleep sitting up on the bench by the door with a list still in his hand." },
    { t: 'p', text: "Wes stood at the foot of the front stairs with his jacket on. His room was three floors up. He did not go up. He went back through the kitchen and opened the basement door, and he went down." },
    { t: 'p', text: "He did not turn on a light. There was enough from the window wells to see the chapter room by, and the good couch against the far wall, and the shape on it. The shape was about the size of a county. There was a blanket over it that did not reach both ends. A pair of boots stood upright on the floor at the near arm, side by side, with the laces tucked in." },
    { t: 'p', text: "He sat down on the third step from the bottom. The wood was cold through his jeans. He could hear breathing from the couch, slow and even, and under that the house ticking as it cooled." },
    { t: 'p', text: "He pushed back his cuff. The Hamilton said two minutes past four." },
    { t: 'p', text: "It was six hours late. He had let ten o’clock go by more than once this fall, back in September. The last time had been nine days ago, in the passenger seat of a Saab, an hour and twenty minutes past ten, and he had been late then because he was with her and had not wanted the time. He was late tonight because he had been in a room in a dormitory with somebody whose last name he did not know." },
    { t: 'p', text: "He found the crown with his thumb and first finger and wound it. Twenty turns. He had never noticed that it made a sound. In a kitchen at ten, or on a porch, it made none. In a basement at four in the morning each turn was a small dry ratchet, like a man counting out change, and there were twenty of them, and he did not hurry them, because it would only have been louder." },
    { t: 'set', fx: { flag: { s6LateWind: true } } },
    { t: 'p', text: "The breathing on the couch did not change. Nothing on the couch moved." },
    { t: 'p', text: "“Mm,” Tack said." },
    { t: 'p', text: "It was not a question. It was not awake enough to be one, and it was a good deal too awake to be anything else." },
    { t: 'choice', id: 's6e08c4_mm', style: 'dialogue', prompt: "Four in the morning, a watch wound six hours late, and one syllable from a couch in the dark.", options: [
      { tag: 'Deflect', text: "“Go back to sleep.”",
        fx: { flag: { s6MmReply: 'sleep' }, log: "Sat Oct 16, 4 AM, the basement stairs. I wound the watch six hours late. Tack heard it. I told him to go back to sleep." },
        blocks: [
          { t: 'p', text: "“Go back to sleep,” Wes said." },
          { t: 'p', text: "There was no answer. The blanket rose and fell. He had given an order to a man the house had once called Sergeant, in that man’s old house, from the stairs, and it lay on the floor of the chapter room where he had dropped it." }
        ] },
      { tag: 'Truth', text: "“I’m late on it.”",
        fx: { flag: { s6MmReply: 'late' }, log: "Sat Oct 16, 4 AM, the basement stairs. I wound the watch six hours late. Tack heard it. I told him I was late on it." },
        blocks: [
          { t: 'p', text: "“I’m late on it,” Wes said." },
          { t: 'p', text: "There was no answer. He had not expected one. It was the only true thing that he had said aloud since eleven o’clock, and he had said it to a man who already had it from the watch." }
        ] },
      { tag: 'Silence', text: "Say nothing. Sit on the step.",
        fx: { flag: { s6MmReply: 'sit' }, log: "Sat Oct 16, 4 AM, the basement stairs. I wound the watch six hours late. Tack heard it. I sat on the step and said nothing." },
        blocks: [
          { t: 'p', text: "He said nothing. He pulled his cuff down over the watch and sat with his forearms on his knees." },
          { t: 'p', text: "Nothing more came from the couch. He had been heard, and he had been answered, and the answer had been one syllable long. He found that he could not get up from under it yet." }
        ] }
    ] },
    { t: 'p', text: "Behind the wall the furnace came on. It caught with a thump, and then the long breath of it went up through the house, toward three floors of sleeping men." },
    { t: 'p', text: "He stayed where he was, on the third step, with the watch running." }
  ],
  next: 'the_look'
});
