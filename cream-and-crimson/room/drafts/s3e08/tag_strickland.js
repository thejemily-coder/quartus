// S3E08 tag_strickland — "Arnett?" (Group D). Cutaway, the tag; the last thing in the episode. Sun Feb 21, 11:30 PM, Zeta Chi, the trophy
// room. pov strickland, EXTERIOR: camera only, no interior. Under 300 words. Nothing after 11:30 PM is referred to.
// The Dean's notice (account due March 8), a legal pad, the clipboard. Friday: a lit kitchen across the street, a house singing at eleven
// (what, nobody knows). Saturday dawn: his class out on the porch, Cole first; coleLook 'hand' -> a hand lifted across the street and
// two fingers off a cup; 'none' -> Cole looked and got nothing back. He writes the date, then two names: *Kincaid.* *Arnett?*
// The question mark is the new fact (he intends to meet her); no line states it. He does nothing tonight; *1:41* is not reread; the
// Library is not named; Reid is not in the scene. strickKelsey:true; strickland.grudge +1 (clamp 20) -> 15. End card: Next: "History."
PART('tag_strickland', {
  title: "Arnett?",
  location: "The Zeta Chi house, North Jordan Avenue · the trophy room",
  time: 'Sun Feb 21, 2010 · 11:30 PM',
  pov: 'strickland',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "SUNDAY, 11:30 PM. ZETA CHI." },
    { t: 'p', text: "Across the hall, in the chapter room, the new brothers were asleep on the floor in their blazers. Two nights in, and nobody had told them they could go home." },
    { t: 'p', text: "Garrett Strickland sat at the trophy-room desk with three things squared in front of him: the Dean’s notice on its own folds, a clean legal pad, and the clipboard. The notice wanted the chapter’s own account by the eighth of March. The pad had nothing on it yet." },
    { t: 'p', text: "On Friday night he had stood at this window with the lights off and watched a kitchen across North Jordan stay lit past eleven, full of men in ties, singing. He could not have said what. Nobody on this side of the street could." },
    { t: 'if', cond: "f.coleLook === 'hand'", then: [
      { t: 'p', text: "On Saturday at dawn he had watched his own class come out onto the porch, Cole Mahler first, with the new pin. Cole had looked across the street. A man on the other porch had lifted a hand. Cole had lifted two fingers off his coffee cup." }
    ], else: [
      { t: 'p', text: "On Saturday at dawn he had watched his own class come out onto the porch, Cole Mahler first, with the new pin. Cole had looked across the street, and got nothing back, and looked away first." }
    ] },
    { t: 'p', text: "Strickland uncapped a pen. At the top of the pad, in his good, even hand, he wrote the date." },
    { t: 'p', text: "Under it, for the first time, he wrote two names." },
    { t: 'beat', text: "*Kincaid.*" },
    { t: 'beat', text: "*Arnett?*" },
    { t: 'p', text: "He looked at the question mark for some time. He did not cross it out. He capped the pen and laid it across the pad, parallel to the top line, and turned off the lamp." },
    { t: 'set', fx: { flag: { strickKelsey: true } } },
    { t: 'if', cond: "(s['strickland.grudge'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'strickland.grudge': 1 } } } ] },
    { t: 'card', kind: 'act', text: "END OF EPISODE EIGHT. Next: “History.”" },
    { t: 'end', summary: "Tuesday a light bulb, a pickle somebody called fanned, and a peppermint on a binder. Wednesday ashes, forty questions, and a column in Batesville. Thursday a stairwell and a knot. Friday a pin. Saturday Franklin: a clinic, a barn, a porch. Sunday a T-shirt, the number three, and the dark." }
  ]
});
