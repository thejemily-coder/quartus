// S4E09 tag_planner — [ext] EXTERIOR — TAG. The Columbia Club, the fourth floor. Card: SUNDAY, 10:02 AM. SIXTEEN HOURS EARLIER.
// Camera only; Whitney alone; wordless. The planner open to the back; the gold pen; ***3/9. 3/25. 4/11.*** and she writes ***4/17.***
// A period; nothing after it. The facing page's older column is glimpsed and NOT read [S]. She closes it. End card (E10's public
// title confirmed against season4_shape_PUBLIC.md row 10: "Little Five."). NEVER: dialogue; the second column read; a phone call;
// Whitney pleased or sorry. Flags: tagPlanner.
PART('tag_planner', {
  title: "Tag",
  location: "The Columbia Club · the fourth floor",
  time: 'Sun Apr 18, 2010 · 10:02 AM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "SUNDAY, 10:02 AM. SIXTEEN HOURS EARLIER." },
    { t: 'p', text: "A narrow room with a high bed, made. Somebody had pulled the white spread up square and turned down nothing. A garment bag hung zipped on the wardrobe door, on the wooden hanger where something else had hung the night before." },
    { t: 'p', text: "Morning came in gray off the stone wall outside the window. On the dresser was a tray: a silver pot of coffee, one cup, a folded *Star* nobody had opened. The white laptop was shut." },
    { t: 'p', text: "Whitney Blanton sat at the little writing desk in the club’s white robe, with her hair down and her feet bare and the leather planner open in front of her, turned to the back." },
    { t: 'p', text: "There was a column down the page in gold ink. Each entry was a few characters long. The first had been copied across from somewhere older." },
    { t: 'p', text: "***3/9.***" },
    { t: 'p', text: "***3/25.***" },
    { t: 'p', text: "***4/11.***" },
    { t: 'p', text: "She uncapped the gold pen and wrote the fourth under them, in the same small slanted hand, without hurrying." },
    { t: 'p', text: "***4/17.***" },
    { t: 'p', text: "A period. Nothing after it." },
    { t: 'p', text: "On the facing page there was another column, older, in the same gold, going back a long way. Nobody went near enough to read it." },
    { t: 'p', text: "She capped the pen. She looked at the four of them for a moment, down the page, the way you look at a hand of cards you are in no hurry at all to play." },
    { t: 'p', text: "She closed it." },
    { t: 'set', fx: { flag: { tagPlanner: true } } },
    { t: 'card', kind: 'act', text: "END OF EPISODE NINE. Next: “Little Five.”" },
    { t: 'end', summary: "Friday a breakfast that turned, mid-word, into two late calls; a bus, a professor, a cabin, and a porch in the cold. Saturday half a chapter room’s hands, a ballroom, one waltz that ended too soon, a room on four, and a marble staircase on the telephone. Sunday frost in Carmel, an election, and a front desk that finally said it, on a Sunday. Then an order: go tell her." }
  ]
});
