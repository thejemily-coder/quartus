PART('fri_am', {
  title: "The Other Door",
  location: "Briscoe Quad · the lot and the north side; Ballantine Hall; 4N-12",
  time: 'Fri Dec 18, 2009 · 7:10 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'if', cond: "f.immy === 'yes'", then: [
      { t: 'p', text: "He came up across the lot from the south at ten past seven, in Thursday’s sweater, with a book under his arm that was not his. It was a better edition. It had her pencil in the margins, small and slanted and furious, and a bus transfer from Madison for a bookmark." },
      { t: 'p', text: "Forty yards off, the lobby glass had the morning in it, and behind the morning, a desk lamp. The stool. A navy polo. A pair of hoops that caught the lamp when the head under them turned to the hatch." },
      { t: 'p', text: "Friday opens were hers until eleven. He had known the grid since September. He had learned it in order to bring her ice." },
      { t: 'p', text: "He stopped at the bike racks, by the green Schwinn that was mostly a lock. He stood there about as long as a person stands at a crosswalk." },
      { t: 'p', text: "Then he went round the north side, past the loading dock with its roll-up door down, to the service entrance by the dumpsters. It was steel and had no handle on the outside. He waited with his hands in his pockets and the book under one elbow. A boy from two came out of it backward with a mini-fridge in his arms and a cord trailing, and Wes held the door for him, and the boy said thanks without seeing who had held it." },
      { t: 'p', text: "He went up the north stairs. On four the penny was where it was. He passed it." },
      { t: 'p', text: "He did not pass the desk." },
      { t: 'p', text: "In 4N-12 Isaiah was sitting up on the bottom bunk with a highlighter in his teeth and a play sheet on his knee. He looked at the sweater. He looked at the clock on Wes’s desk." },
      { t: 'p', text: "“Final’s at ten,” Isaiah said, round the highlighter, and went back to the play sheet." },
      { t: 'set', fx: { flag: { spared: true } } }
    ], else: [
      { t: 'p', text: "He woke at twenty to nine in his own bunk, with his glasses from the movie folded on the desk in their plastic sleeve and the radiator knocking. Out in the hall Lincoln was explaining bioluminescence to Naveen, who had asked, apparently, and could not now get out of it." },
      { t: 'p', text: "He took the stairs." }
    ] },
    { t: 'card', kind: 'time', text: "10:00 AM · Ballantine Hall" },
    { t: 'p', text: "The last final of the term was finite math, in a Ballantine room with the radiators on high and forty people peeling off sweaters by the second page. He knew the matrices, and he knew he knew them, and he was done at eleven thirty-five." },
    { t: 'p', text: "He went out and stood on the Ballantine steps with his coat open. People went by him on both sides with backpacks and the look of people who had a ride. He waited for something to happen. Nothing did. The term was over. That was new." },
    { t: 'card', kind: 'time', text: "1:30 PM · 4N-12" },
    { t: 'p', text: "The room was half packed, which meant it looked worse than empty. Lincoln sat at his desk with a rubber-banded stack of index cards, and drew one out from under the band without looking, the way a dealer does." },
    { t: 'p', text: "“Block capitals,” Lincoln said, handing it across. “In my country this is how one writes to a government.”" },
    { t: 'p', text: "Wes sat on the end of the bunk with the card on the accounting book and a black pen. He did it the way his father did the card that lived in the trunk with the jumper cables: every letter the same height, every stroke finished before the next one started, no hurry anywhere. The first card went wrong in the second line, where the letters began to lean and climb, like a man who had something to say. He threw it out. He got it right on the second card. Then he did two more, slower." },
    { t: 'p', text: "Lincoln did not read them. He banded his stack again and put it in his coat, and Wes put three cards in his." },
    { t: 'card', kind: 'time', text: "2:30 PM · the fourth-floor hall" },
    { t: 'p', text: "The floor left in pieces. Juice went first, with a duffel on each shoulder and a ledger in his teeth, collecting on the way to the stairs. Naveen’s parents came up together, carrying nothing, and stood in the doorway of his room looking at the bulletin board he had not taken down, and carried him off." },
    { t: 'p', text: "Teo was last. He had his bag on one shoulder and the clippers in his coat pocket, as a deterrent, and he stopped at 4N-12 with his hand on the frame." },
    { t: 'p', text: "“Switzerland is closed for the holidays,” he said. “Reopens the eighth.”" },
    { t: 'p', text: "He leaned in and kissed Wes once on the top of the head, the way a bus driver touches a seat back going down the aisle, counting. Then he went, and the stairwell door shut behind him on its arm." }
  ],
  next: 'read_lot'
});
