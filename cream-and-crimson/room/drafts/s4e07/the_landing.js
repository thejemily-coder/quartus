// S4E07 the_landing — [ext] EXTERIOR — [SEALED PLANT] (Group C). Sat Apr 10, 2010, 6:38 – 6:44 PM. Zeta Chi: the dining room, the
// front stair, the second-floor landing, the back stair, the kitchen's swing door. ~200 words. WORDLESS: no line of dialogue, no name
// spoken, no interior, no explanation, no description of her face. Jimmy squares place cards; one reads *Mr. S. Halloran '05.* A
// closed door on the landing; a man's laugh; her hand on the banister does not move; she goes down the back stair and through the
// kitchen door (she comes OUT of the kitchen door to the lot at 7:05 in six_forty_eight). Jimmy watches the door swing shut, puts the
// card down, goes to find Reid. Reid is not seen. landingSeen:true (player-only).
PART('the_landing', {
  title: "The Landing",
  location: "Zeta Chi · North Jordan Avenue",
  time: 'Sat Apr 10, 2010 · 6:38 PM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'p', text: "A long table set for sixty: white cloths, hunter-green napkins folded into points, a candle every four places, not yet lit. Jimmy Calloway went down the near side of it in his blazer with a cardigan under it, squaring the place cards with one finger as he passed, the way a man straightens pictures in somebody else’s house." },
    { t: 'p', text: "One was crooked. He set it right." },
    { t: 'p', text: "***Mr. S. Halloran ’05***" },
    { t: 'p', text: "He moved on." },
    { t: 'p', text: "The front stair, its wall of composites going up in years, black and white and then color. The second-floor landing. A door on it, shut, with a small brass plate the light did not reach." },
    { t: 'p', text: "Caroline stood on the landing in a black dress and pearls with one hand on the banister." },
    { t: 'p', text: "Behind the door, a man laughed: easy, unhurried, pleased with itself." },
    { t: 'p', text: "Her hand did not move on the rail." },
    { t: 'p', text: "Then she went. Not down the front stair. Along the landing to the narrow one at the back, and down it, and through the swing door into the kitchen, past a boy in whites with a tray, without looking at him." },
    { t: 'p', text: "At the dining-room door, Jimmy had a card in his hand. He watched the kitchen door swing, and swing back, and settle." },
    { t: 'p', text: "He put the card down on the nearest plate. He went to find Reid." },
    { t: 'set', fx: { flag: { landingSeen: true } } }
  ],
  next: 'six_forty_eight'
});
