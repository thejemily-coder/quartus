// S5E06 tag — exterior — cap 150. Group C. Shown last, after the stinger. Stamp: EARLIER. Mon Aug 9, 2010, 1:48 AM CDT. Rhett's garden unit
//   on Sheffield (pumped and bleached after the flood; no futon; Rhett on an air mattress "on principle"). Alone: the six have gone.
// Callback: S5E03 tag (Jun 12): a line to REID typed and deleted ("The correspondent has the story. The correspondent is going to sit on it.").
//   Rhett knows he said it; tonight's is its knowing reversal. New iPhone 4, his own money. Thread: ΛΝ SUMMER (the brothers).
// SEAM E->C: he types the gate line he said to Wes ("So the Desk's a summer thing now too."), takes off the front and the back, and sends the
//   words the beat sheet fixes: *the Desk's a summer thing.* (the gate line's own words). wes.exposure +1, guarded at cap 30. s5RhettNoticed is
//   set by the_gate (sc 22); not re-set here.
// END CARD: END OF EPISODE SIX. / Next: "Move-In."
PART('tag', {
  title: "Earlier",
  location: "Chicago · Sheffield Avenue",
  time: 'Mon Aug 9, 2010 · 1:48 AM CDT',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "EARLIER" },
    { t: 'p', text: "Rhett Strand lay on an air mattress on his own floor, on principle, in a bleached room that still smelled of six people. Somebody’s sock under the radiator. A paper cup of Sully’s lemonade on the sill, gone flat." },
    { t: 'p', text: "The phone was new and his own money. In June he had typed a line to one man and deleted it. Tonight the thread was the brothers’, and it was a quarter to two, and the brothers were asleep in five states." },
    { t: 'p', text: "He typed it the way he had said it at the gate." },
    { t: 'p', text: "*So the Desk’s a summer thing now too.*" },
    { t: 'p', text: "He looked at it for a while. Then he took off the front, and the back, the way you take the crusts off for a child." },
    { t: 'p', text: "*the Desk’s a summer thing.*" },
    { t: 'p', text: "“The correspondent,” he told the ceiling, “files.”" },
    { t: 'p', text: "He sent it." },
    { t: 'if', cond: "(s['wes.exposure'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'wes.exposure': 1 } } } ] },
    { t: 'card', kind: 'act', text: "END OF EPISODE SIX." },
    { t: 'card', kind: 'act', text: "Next: “Move-In.”" },
    { t: 'end', summary: "A website at midnight, and a man with buckets. A timing sheet in the mail. A black phone that sounds like a car going by, and old photographs in a den in Speedway. A pickup game where somebody sat first. A field in Anderson and a sentence a whistle took. A side door, and two flattened boxes against a wall. Three days in a park: a girl at a rail, a man delighted to see you, a hill at dusk where somebody asked you not to, and you didn’t. A floor with six people on it. A gate. A river in the dark, and a message you didn’t open until home." }
  ]
});
