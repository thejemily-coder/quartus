// S5E04 frame_thirty_one — ROAD STINGER — Tue Jul 6, 2010, 6:50 AM. The Kincaid kitchen table. Group F. Cap 250.
// A NEW contact sheet: the Pentax roll of the Fourth (film; black and white; Nora printed it at Merriman's on Monday's holiday hours),
// still smelling of fixer, under the salt. Frame 31 circled in red grease pencil. NO NOTE. It matches two_on_the_roof exactly: the
// garage roof under one burst, two shapes, one with her head down on the other (her head on his chest, left side).
// Echo (discrepancy 10): S5E01's frame 31 was the empty chair at Connor's graduation dinner, neither circled nor crossed out. One
// clause: thirty-one again. He does not pick it up. Walt at the gate at seven.
// NEVER: Nora in the scene; a caption; anyone else at the table; what he feels, named. Flag: s5Frame31.
PART('frame_thirty_one', {
  title: "Frame Thirty-One",
  location: "Carmel · the kitchen",
  time: 'Tue Jul 6, 2010 · 6:50 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "His boots were on and laced. The kitchen was gray, the coffeemaker ticking, the house above him asleep in the particular way of a house the morning after a holiday." },
    { t: 'p', text: "On the table, under the salt, there was a contact sheet. It had not been there at eleven. It still smelled faintly of fixer, a sour, clean smell that lived in Nora’s sleeves. Thirty-six small rectangles in black and white, in six rows: his family in the dark. The Hendersons’ driveway with a man bent over a fuse. Teddy’s face lit from below by a sparkler. His father at the foot of a ladder, looking at the sky. Lawn chairs. Smoke." },
    { t: 'p', text: "One frame had a circle round it in red grease pencil, drawn once, not neatly. There was no note." },
    { t: 'p', text: "The garage roof, under one burst gone white on the film. Two shapes lying on the shingles, small as type. One of them had its head down on the other." },
    { t: 'p', text: "He had seen a frame thirty-one before, in May, on another sheet: a long table with candles and one chair empty, its napkin folded on the plate, neither circled nor crossed out. Thirty-one again." },
    { t: 'p', text: "He did not pick it up. He put the salt back where it had been, on the corner, and took his keys off the hook. Walt would be at the gate at seven." },
    { t: 'set', fx: { flag: { s5Frame31: true } } }
  ],
  next: 'tag'
});
