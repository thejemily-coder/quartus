// S5E06 cold_open — "Asked Nothing" — TIER-1 (Wes alone with her prose). Thu Jul 29, 2010, 11:52 PM (Wed) – 12:09 AM EDT.
// The Kincaid kitchen, dark; the stove clock; the 3GS. E. Reade #4 (the flood piece) posts at 12:01 AM. He reads it before the ritual.
// THE CLAUSE (fixed in every branch; sc 3's c1 must agree word for word): *a man carried buckets and asked nothing*
//   It sits in the middle of a sentence about who came. FIRST LINE of the piece (for sc 3's m1 *hat*): the church hat is in it.
//   The piece carries a rainfall figure (m1 *count*) and an ending (m1 *end*); neither is quoted here.
// E5 READ (P1; REAL = hose): s5e5Buckets (just | stairs | hose) -> ONE if-chain, the paragraph after her sentence: what his arms remember.
// The promise is FELT, not named: the word "Bloomington" does not appear. No text to her. The byline is printed, never said aloud.
// DEVIATION (arithmetic): the sheet calls the clause "nine words"; it is seven. The page says seven.
// Flags: none. fx: none.
PART('cold_open', {
  title: "Asked Nothing",
  location: "Carmel · the Kincaids’ kitchen",
  time: 'Thu Jul 29, 2010 · 12:01 AM EDT',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "The kitchen was dark, and the stove clock said 11:52 when he began. He stood at the counter in his socks and pulled the page down with his thumb and let it go. It gave him last week: futons, bands, a man who would haul anything. He pulled it down again." },
    { t: 'p', text: "He was not supposed to be doing this. The rule was that he read it to her, on Thursday night, aloud, without a voice. Nothing in the rule said that he could not have read it first, and he knew what she would make of that argument." },
    { t: 'p', text: "At 12:01 it turned over." },
    { t: 'phone', app: 'news', owner: 'wes', thread: 'The Lakefront Weekly', items: [
      { from: 'The Lakefront Weekly', text: "WHAT A BASEMENT KEEPS", time: 'Thu 12:01 AM' },
      { from: 'E. Reade', text: "On Saturday morning a woman in a church hat knelt beside her own house and bailed it out through a window with a soup pot.", time: 'Thu 12:01 AM' }
    ] },
    { t: 'p', text: "He read it standing up, by the light of the thing itself." },
    { t: 'p', text: "It was all there, and none of it was as he had seen it. He had seen a wet street. She had seen that the sofas were set out on the curbs facing the houses they had come from, and that somebody had put a recliner beside one, as if to sit up with it. She had the painted fences and the lawns the size of rugs. She gave the rain its figure once, early, the way a bill is put on a table, and after that she counted nothing but what had been on the shelves." },
    { t: 'p', text: "She had given the woman another name. It was a good one, with the right number of syllables for a church hat, and she had kept everything else: the towel folded under the knees, *the third time,* the husband who had passed, the year 1971. The woman in the piece did not cry and was not brave. She bailed. She was allowed to be annoyed at a ping-pong table." },
    { t: 'p', text: "Two thirds of the way down there was a sentence about who came." },
    { t: 'p', text: "*By noon there were others. Two boys crossed the street, because a mother on a porch had said* now*; a man carried buckets and asked nothing; and at three the water stood at a foot, and she fed them all.*" },
    // E5 READ (P1): s5e5Buckets. Canon = hose. One if-chain; all three options written. Her sentence is identical in all three.
    { t: 'if', cond: "f.s5e5Buckets === 'stairs'", then: [
      { t: 'p', text: "His arms had it before the rest of him did. They had the bottom of the stair, and the water over his knees, and each bucket going up at the full length of his reach to a pair of hands he could not see. They had the corner of the chest freezer coming round against his hip, over and over, like a boat that wanted in." }
    ], else: [
      { t: 'if', cond: "f.s5e5Buckets === 'hose'", then: [
        { t: 'p', text: "His arms had it before the rest of him did. They had the garden hose first, the cold weight of it filled, his thumb over the end, and the walk downhill to the curb before he let it go. It had run brown and steady into the gutter, the width of that thumb, and gone on running with nobody holding it. Then they had the buckets anyway, the wire bail across four fingers and the cellar stair, because it had been a small hose and a big cellar. She had left the hose out. He had been proud of the hose. She had looked at a whole afternoon and kept the part of it that was only carrying." }
      ], else: [
        { t: 'p', text: "His arms had it before the rest of him did. They had the wire bail of the bucket across four fingers, and the stair, and the walk to the gutter, and the pour, and the stair again. That was the whole of what he had done. He had picked up a bucket off a step." }
      ] }
    ] },
    { t: 'p', text: "*A man carried buckets and asked nothing.*" },
    { t: 'p', text: "There was no name. There was no *friend,* and none of the other words a person reaches for. It was one clause, between two semicolons, in the middle of somebody else’s afternoon. She had turned a notebook over against her chest so that he should not see it, and this was what had been on the other side." },
    { t: 'p', text: "He read it three times. It was the first thing she had ever written about him. It was seven words long, and it was the truest account of his summer that anybody had put on paper." },
    { t: 'p', text: "He had asked the woman nothing. He had not asked her name, and he had it now only as a different one. He had asked Caroline nothing either, all summer, about anything that mattered, and five nights ago he had lain beside one candle and told her so, and told her when that would stop. A day later she had sat down at a stranger’s computer and typed this. He did not know which of the two she had been writing about, the basement or the bed. He thought that she probably did not hold them apart." },
    { t: 'p', text: "It was a month off, the asking. He put the telephone face down on the counter. He did not write to her. That was for tonight, at the usual hour, when he would have to read her own sentence back to her in a level voice and get past the middle of it." },
    { t: 'p', text: "There were bare feet on the stair. Nora came down in a T-shirt to her knees with her hair on one side. She looked at the telephone lying lit at its edges on the counter, and then she looked at his face, for about as long as she would have looked through a viewfinder. She ran a glass of water. She went back up with it and said nothing, which from Nora was a remark." },
    { t: 'p', text: "The stove clock said 12:09." }
  ],
  next: 'timing_sheet'
});
