// S4E11 legal_pad — [ext] EXTERIOR — [SEALED PLANT 2 of 2] — "On the Record". A coffee house porch on East Sixth (unnamed).
// Thu Apr 29, 4:10–4:14 PM. Camera only, from the sidewalk through a porch rail. Caroline with a legal pad (not the planner) and a
// pencil; a woman of about twenty-six (grad student's bag, bicycle helmet, mug held and not drunk). Nothing audible but ONE line,
// on the steps: "You're the first one who asked me what the room was called." The top sheet torn off, folded once, into the back of
// the planner. NEVER: a name; a man named; "Zeta"; "Halloran"; "the Library"; "sister"; the Fifth Paper; Wes; any interior.
// Flags: gradStudent [S].
PART('legal_pad', {
  title: "On the Record",
  location: "East Sixth Street · a coffee house porch",
  time: 'Thu Apr 29, 2010 · 4:10 PM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'p', text: "A porch on East Sixth Street, a step up from the sidewalk, behind a white rail with two balusters missing. Four small tables." },
    { t: 'p', text: "At the table in the far corner, two women." },
    { t: 'p', text: "Caroline Whitlock sat with her back to the clapboard and a yellow legal pad square in front of her. Not the planner. The planner was shut at her elbow, under her hand, the way some people keep a hand on a dog. A pencil lay across the top of the pad, sharpened, untouched." },
    { t: 'p', text: "The other woman was older by some years. A canvas messenger bag, a graduate student’s, gone soft at the corners. A bicycle helmet on the chair beside her, its strap hanging. She held a mug in both hands, close, and did not drink from it." },
    { t: 'p', text: "Through the rail nothing carried. A bus went by on Sixth and took whatever there was." },
    { t: 'p', text: "The woman talked for a long time. Caroline did not write. She watched the woman’s face, and when the woman looked at the mug, she watched the mug." },
    { t: 'p', text: "Then Caroline picked up the pencil and wrote four lines. She turned the pad round on the table and slid it across." },
    { t: 'p', text: "The woman read them. She nodded. She put the mug down, for the first time, and took the pencil, and crossed out one word and wrote another above it, and pushed the pad back." },
    { t: 'p', text: "Caroline’s face was not the composed one. It was the one from a copy desk at two in the morning: entirely attentive, and very young." },
    { t: 'set', fx: { flag: { gradStudent: true } } },
    { t: 'p', text: "The woman stood and took the helmet by its strap. On the steps, passing the rail, she said it back over her shoulder, not unkindly." },
    { t: 'p', text: "“You’re the first one who asked me what the room was called.”" },
    { t: 'p', text: "She unlocked a blue bicycle from a meter and rode west." },
    { t: 'p', text: "Caroline sat with the pad. The mug stood where it had been put down, full. After a while she tore the top sheet away along the gum and folded it once, and opened the planner at the back and put it there, and closed it." }
  ],
  next: 'jordan_eleven'
});
