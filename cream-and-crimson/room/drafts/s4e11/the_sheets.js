// S4E11 the_sheets — [ext] EXTERIOR — "C." — TIER-1 (Caroline, Ruth Ann; Wes absent).
// The Read Center, their room. Thu Apr 29, 12:52–1:09 AM. Camera only. One desk lamp; the laptop shut, a printed page face down on
// it; the BlackBerry on its charger across the room. Caroline in a nightshirt and the cardigan, barefoot, by Ruth Ann's made bed:
// she pulls the sheets straight where nothing wants straightening, then sits on the edge of her own bed, facing it, as in a waiting
// room. The door open four inches: Ruth Ann in it, coat on, one pin wrong; she has seen the hand on her sheet. "I am back." /
// "So you are." (the smile, on time). Lamp out; Caroline to the wall. The book light; the anatomy text's back endpaper; the tally
// (no stroke for tonight); a new heading, ***C. — noticing.***, and one stroke.
// NEVER: a line about Wes; "Good."; a question; tears; Caroline flustered; Ruth Ann's conclusion spoken; a thought.
// Flags: sheetsStraight, cNoticing. Stats: caroline.jealous +1 (20).
PART('the_sheets', {
  title: "C.",
  location: "The Read Center · their room",
  time: 'Thu Apr 29, 2010 · 12:52 AM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'p', text: "One lamp, the one on Caroline’s desk. The laptop under it was shut, and a printed page lay on the lid, face down. Across the room, on the windowsill, the BlackBerry sat on its charger, as far from her bed as the cord would reach." },
    { t: 'p', text: "Her own bed was rumpled. The blanket was turned back and the pillow was dented." },
    { t: 'p', text: "Caroline Whitlock stood in a nightshirt and a cardigan, barefoot, on the other side of the room, beside Ruth Ann’s bed." },
    { t: 'p', text: "It was made. It was always made, with corners a hospital would have passed. Nobody had been in it tonight." },
    { t: 'p', text: "She bent and took the top sheet by its fold, in both hands, and drew it an inch toward the head. There was nothing to straighten. She smoothed the fold flat with the side of her hand, from the wall to the edge. She squared the pillow to the wall. Then she smoothed the fold a second time, the same way, more slowly." },
    { t: 'set', fx: { flag: { sheetsStraight: true } } },
    { t: 'p', text: "It took some time." },
    { t: 'p', text: "She went back across the room and sat on the edge of her own bed. She sat with her knees together and her hands in her lap and her back straight, facing the other bed, as a person sits in a waiting room." },
    { t: 'p', text: "The door had been open four inches the whole time." },
    { t: 'p', text: "Ruth Ann Yoder stood in the gap, in the long gray coat, with her card still in her hand. One loop of hair stood out from the knot, low on the left. She had been there long enough to see a hand on her sheet. For the length of a breath she did not come in." },
    { t: 'p', text: "Then she pushed the door with two fingers and came in." },
    { t: 'p', text: "“I am back,” she said." },
    { t: 'p', text: "Caroline looked up. The smile was there, and it was on time." },
    { t: 'p', text: "“So you are.”" },
    { t: 'p', text: "That was all of it. She asked nothing. She drew her feet up and lay down, and reached over and put out the desk lamp, and turned to the wall." },
    { t: 'p', text: "Ruth Ann undressed in the dark. Shoes were set down, one and then the other. Pins went onto the desk. She got into the bed that had been straightened for her." },
    { t: 'p', text: "After a while a small light came on under her blanket and made a tent of it." },
    { t: 'p', text: "Inside the tent was the anatomy text, open at the back endpaper. Blue ballpoint strokes ran down it in fives, row under row. They were the telephone calls she had heard across a room. The pen went to the end of the last row and stopped above the paper. It made no stroke. Tonight there had been no call at the hour to hear." },
    { t: 'p', text: "It moved down an inch, to clean paper. It wrote a heading, upright, as on a slate." },
    { t: 'p', text: "***C. — noticing.***" },
    { t: 'p', text: "Under the heading it made one stroke." },
    { t: 'set', fx: { flag: { cNoticing: true }, stat: { 'caroline.jealous': 1 } } },
    { t: 'beat', text: "The book light went out." }
  ],
  next: 'second_tray'
});
