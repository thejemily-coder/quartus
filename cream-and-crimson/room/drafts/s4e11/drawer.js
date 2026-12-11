// S4E11 drawer — [ext] EXTERIOR — "A Box". Zeta Chi, the trophy room. Sat May 1 (time moved to 6:12–6:15 PM so the Derby crowd's
// singing in the rain is accurate: "My Old Kentucky Home" precedes the 6:24 PM post). Camera only; Strickland alone, shirtsleeves.
// The drawer emptied unsorted: flag-pin dish, legal pad, a business card with a report number (to his shirt pocket), a photo face down.
// The clipboard last: "Mon. H's girl out 1:41." / "Arnett?" Laid in writing up; flaps folded; GARAGE. The drawer left open.
// NEVER: a line of dialogue; Reid; Jimmy; a tear, a rage or a smile; anything destroyed. Flags: strickDrawer.
PART('drawer', {
  title: "A Box",
  location: "Zeta Chi · the trophy room",
  time: 'Sat May 1, 2010 · 6:12 PM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'p', text: "The glass cases, lit from inside. Paddles on the walls in rows, the old ones dark as church pews. On the mantel the clock with the crowned bronze boar on top of it, ticking for nobody." },
    { t: 'p', text: "On the card table, a liquor-store carton, Jim Beam on two sides, flaps open." },
    { t: 'p', text: "The house was quiet in the way of a house that has been told. No music upstairs. Somewhere a door shut carefully." },
    { t: 'p', text: "Garrett Strickland came in alone, in shirtsleeves, cuffs turned back twice. He unlocked the top drawer of the desk and pulled it out to its stop and emptied it into the carton without sorting anything." },
    { t: 'p', text: "The little dish of flag pins, which rang once against the cardboard. A legal pad, half used. A business card with a number written across the back of it in ballpoint. That one he turned over and looked at, and put in his shirt pocket instead. A photograph, printed, face down. He left it face down." },
    { t: 'p', text: "Last, the clipboard." },
    { t: 'p', text: "He held it a moment. The sheet on top was in a pledge’s round hand." },
    { t: 'p', text: "***Mon. H’s girl out 1:41.***" },
    { t: 'p', text: "Under the clip, in his own small capitals: ***Arnett?***" },
    { t: 'p', text: "He did not tear anything off. He laid the clipboard in the carton, writing up, and folded the flaps over it one at a time, and took a marker from his pocket and wrote on the top flap." },
    { t: 'p', text: "***GARAGE.***" },
    { t: 'set', fx: { flag: { strickDrawer: true } } },
    { t: 'p', text: "He looked round the room once, as a man checks a hotel room before he gives back the key. In the next room a television was on with nobody in front of it, and a crowd was singing in the rain in Kentucky. He did not go and look." },
    { t: 'p', text: "He picked up the carton and carried it out." },
    { t: 'p', text: "The drawer stayed open." }
  ],
  next: 'the_gutter'
});
