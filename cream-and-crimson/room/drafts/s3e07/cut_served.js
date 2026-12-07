// S3E07 cut_served — "A Borrowed Pen". Group C (Opus). Cutaway · exterior, camera only, no interior. heat 0. Sealed track.
// Dated card: FRIDAY, 2:20 PM. ZETA CHI. A campus courier† with the Dean of Students' envelope; Strickland signs with a borrowed pen,
// thanks the man by the name on his badge, returns the pen cap-first. The trophy room: two pages; the camera reads the letterhead,
// "conduct", "written account" and March 8 only (the chapter's account; the unsigned Nov 14 report is not in this scene).
// Then the whole clipboard, front to back; *Mon. H's girl out 1:41.* read twice. He writes nothing, tears nothing, does not use it.
// "Keep keeping it." Never loud. Reid is not in the room and is not told. The boy in the gold T-shirt (Hutch) stays unnamed.
// Across the street: a man on a porch with a toothbrush and a set of oak letters. zetaServed:true (NOT zetaNoticed, which exists in
// s1e07.js). strickland.grudge +1 (clamp 20) -> 14.
PART('cut_served', {
  title: "A Borrowed Pen",
  location: "The Zeta Chi house, North Jordan Avenue · the porch and the trophy room",
  time: 'Fri Feb 12, 2010 · 2:20 PM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "FRIDAY, 2:20 PM. ZETA CHI." },
    { t: 'p', text: "A courier in a university parka stood on the top step of the Zeta Chi porch with an envelope from the Office of the Dean of Students and a clipboard of his own. It had to be signed for by an officer of the chapter." },
    { t: 'p', text: "Garrett Strickland came to the door himself, in a fleece with a flag pin on it. He patted the fleece. He had no pen." },
    { t: 'p', text: "“May I?”" },
    { t: 'p', text: "The courier gave him his. Strickland signed *G. Strickland, President,* in a good, even hand, and dated it, and gave the pen back cap-first." },
    { t: 'p', text: "“Thank you, Marvin,” he said, off the badge, as if they had known each other for years." },
    { t: 'p', text: "The trophy room was cold in the afternoon. Strickland read the notice standing, by the window, two pages. Over his shoulder there was the letterhead, and the word *conduct,* and the words *written account,* and a date: *March 8.* The rest stayed his. He read it once, at an ordinary speed, and folded it on its own folds." },
    { t: 'p', text: "Then he went to the door and said, not loudly, “The clipboard.”" },
    { t: 'p', text: "A boy in a gold T-shirt brought it down the stairs in under a minute and held it out with both hands." },
    { t: 'p', text: "Strickland read it from the front. Every line, the way a man reads a contract after it has been signed. Tuesdays, in a column. A library. A parka’s notes on a rental plate. *Fri. LN exch. w/ ADT. K. on walk w/ blonde, yellow scarf. 12:02.* and beside it, in his own hand, *Arnett, Kelsey.*" },
    { t: 'p', text: "And on a page from December, in the boy’s square print, on a line by itself:" },
    { t: 'beat', text: "*Mon. H’s girl out 1:41.*" },
    { t: 'p', text: "He read it twice." },
    { t: 'p', text: "He did not write anything beside it. He did not tear it out. He turned the pages back to the front, one at a time, and squared the clip, and handed the board to the boy." },
    { t: 'p', text: "“Keep keeping it,” he said." },
    { t: 'p', text: "The boy went. Strickland stood by the window with the envelope against his leg. Through the glass behind him, small, across the snow on North Jordan, a man on the Lambda Nu porch was crouched with a toothbrush, doing something patient to a set of oak letters." },
    { t: 'set', fx: { flag: { zetaServed: true } } },
    { t: 'if', cond: "(s['strickland.grudge'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'strickland.grudge': 1 } } } ] }
  ],
  next: 'olympic_lounge'
});
