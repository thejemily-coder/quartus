// S5E02 cold_open — "Real Ones" — Mon May 17, 6:40–6:58 AM, the Kincaid mudroom, then 146th Street east to the Noblesville site.
// The boots on the bench, laced; the note REAL ONES. "Yes, sir" to an empty room; Ellen hears it. The lunch she did not pack; Connor's cooler.
// The Hamilton onto the sill. m1 s5e02m1_note (wallet | bench | board). Teddy: "Don't die." The site at 6:58.
// NEVER: Jim in the scene; a speech in the note; the tan boots mocked by anyone but the narration; "Not yet."; the river's content.
// Flags: s5e2Note.
PART('cold_open', {
  title: "Real Ones",
  location: "Carmel · the Kincaid mudroom",
  time: 'Mon May 17, 2010 · 6:40 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The house before seven had a sound that the house after seven did not. The refrigerator, thinking. A bird on the gutter over the garage, working at something. Upstairs, behind three doors, the long even breathing of people who had twenty more minutes coming to them and meant to collect every one." },
    { t: 'p', text: "The boots were on the mudroom bench." },
    { t: 'p', text: "They were brown, and new, and they had steel in the toes. He could see where it was: a hard shoulder under the leather where a foot would end and something else would begin. *11* on the tag inside the tongue. They stood side by side with their heels squared to the back of the bench, and they were laced. Somebody had laced them all the way to the top and tied them, double knots, the loops even, the tails the same length. Nobody had ever done that to the tan ones in his closet upstairs. The tan ones were a ten and a half. They had been bought for a look and worn to a bonfire and walked across a good many quads with the laces dragging behind them like an excuse, and that had been the whole of their career." },
    { t: 'p', text: "On the left toe there was a yellow sticky note. It was in block capitals, in black, pressed hard, by a man who wrote on prescription pads and tax forms and index cards and nothing else in this world." },
    { t: 'p', text: "***REAL ONES.***" },
    { t: 'p', text: "That was the note. He turned it over, because he was his mother’s son as well and she wrote on the backs of things. The back was yellow." },
    { t: 'p', text: "The Audi had gone at a quarter to six. He had heard it go in his sleep: the garage door, the long reverse, the small lift of the engine at the end of the circle. Rounds at six. His father was already in a hallway downtown with a coffee in one hand and a chart in the other, saying *Hm* to somebody’s knee." },
    { t: 'p', text: "Wes stood in the mudroom in his socks and looked at the boots." },
    { t: 'p', text: "“Yes, sir,” he said, to the bench." },
    { t: 'p', text: "“He can’t hear you.”" },
    { t: 'p', text: "His mother was in the kitchen doorway in her robe, with a green felt-tip behind one ear and the *Star* under her arm, still in its sleeve. She looked at the boots and not at him." },
    { t: 'p', text: "“He bought them Friday,” Ellen Kincaid said. “At the place on Keystone with the man who measures your foot like he’s going to sue it. He came home and laced them at the kitchen table, and then he put them there, and he’s been walking past them ever since. Twice a day. He walks past and he doesn’t look. I’ve been married to that man twenty-seven years. I know what it looks like when he doesn’t look.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“I didn’t make you a lunch,” she said. “You’re nineteen.”" },
    { t: 'p', text: "There was a brown paper sack on the dryer, folded twice at the top, with a *W.* on it in green felt-tip. Beside it stood a red-and-white cooler with a white lid gone gray at the hinges and CONNOR across the top in marker, from the summer Connor was eighteen and stood in the road outside Westfield with a sign that said SLOW on one side and STOP on the other. Two bottles of water had been frozen solid and laid in the bottom of it like a pair of bricks." },
    { t: 'p', text: "“That’s not a lunch,” his mother said. “That’s on the dryer.”" },
    { t: 'p', text: "“Thanks, Mom.”" },
    { t: 'p', text: "“For what.” She went back into the kitchen. He heard the paper come out of its sleeve and the chair go back. She would read the front page to the end of every story and then turn to the jump, and she would not come out again until he had gone, because she was a woman who did not watch people leave for things. She had watched him leave on Saturday. He thought she had probably used it up." },
    { t: 'p', text: "He sat on the bench beside the boots and untied his father’s knots. It took a while. They were surgeon’s knots, or something like them; the laces had been pulled down hard and then tied as though somebody might come along later and test them. He had to work each one loose with a thumbnail. Then he put his feet in, and the boots took his feet, and that was the first surprise of the day: they fit. Not close. Fit. Eleven, his father had asked, across a kitchen, nine days ago, and Wes had said it, and the man had gone and bought an eleven and then asked a stranger on Keystone to be sure." },
    { t: 'p', text: "He laced them himself. They were not as good as his father’s. He double-knotted them anyway." },
    { t: 'p', text: "The river was two days old, and he had slept both nights since, and he was wearing it still, somewhere under the T-shirt, where the bootlace was." },
    { t: 'p', text: "He took *Vol. 1.* off the shelf over the coat hooks, where he had put it last night, and checked the pocket inside the back cover without opening the book all the way. The receipt card was there, *3 OF 15*, in his father’s capitals. The napkin was there behind it, folded once. He did not take it out. He did not need to read it. He put the book in the cooler’s lid pocket, which had been made for a sandwich, and zipped it." },
    { t: 'p', text: "Then he unbuckled the Hamilton." },
    { t: 'p', text: "He stood there a second with it in his hand. He was going to a hole in the ground in Noblesville to do whatever he was told, and he was not wearing his grandfather’s watch to do it. He went into the kitchen past his mother and set it on the sill over the sink, face up, on the painted board. It was where his father left his own on the mornings he operated. Nobody in that house had ever said why, and Wes did not now. His mother turned a page. She did not look up. She had seen it go down; he knew it the way you know a pitch is a strike before the umpire does." },
    { t: 'p', text: "His wrist felt like a word left out of a sentence. It would feel that way all day." },
    { t: 'p', text: "He went back to the mudroom and picked up the note." },
    { t: 'choice', id: 's5e02m1_note', style: 'action', prompt: "*REAL ONES.*", options: [
      { tag: 'Keep it', text: "Fold it once and put it in his wallet.",
        fx: { flag: { s5e2Note: 'wallet' }, log: "Mon May 17, 6:50 AM, the mudroom. Dad left boots on the bench with a note on the toe: REAL ONES. I put the note in my wallet." },
        blocks: [
          { t: 'p', text: "He folded it once, sticky side in, so that it held itself shut, and put it in his wallet behind Lincoln’s card. *SUN. 9:00 PM EDT. FROM 6/6. NOTES.* It was getting to be a wallet full of other people’s capitals. He did not mind. He put the wallet back in his pocket and felt it there, a little thicker than yesterday, which was nothing, and was not nothing." }
        ] },
      { tag: 'Leave it', text: "Stick it back on the bench, where the boots had been.",
        fx: { flag: { s5e2Note: 'bench' }, log: "Mon May 17, 6:50 AM, the mudroom. Dad left boots on the bench with a note on the toe: REAL ONES. I left the note on the bench where the boots had been." },
        blocks: [
          { t: 'p', text: "He pressed it down on the bench in the clean square where the boots had stood all weekend, in the middle of it, squared to the edge. His father would come in from the garage tonight and see the note on the bench and the boots gone off it, and would know which way the thing had gone without anybody having to say it. That was how you answered a man who wrote two words. You did not write three." }
        ] },
      { tag: 'Post it', text: "Put it on the hall board, under his father’s line.",
        fx: { flag: { s5e2Note: 'board' }, log: "Mon May 17, 6:50 AM, the mudroom. Dad left boots on the bench with a note on the toe: REAL ONES. I stuck it on the hall board under his line about the boots." },
        blocks: [
          { t: 'p', text: "He carried it through to the front hall. The board said what it had said since Saturday night, in black marker, in the same hand: ***MON 7:00. NOBLESVILLE. BOOTS.*** He stuck the note underneath it, square, so that the board read down like an order and its receipt." },
          { t: 'p', text: "***REAL ONES.***" },
          { t: 'p', text: "From the kitchen his mother said, to the newspaper, “Hm.” She did it better than his father. She always had." }
        ] }
    ] },
    { t: 'p', text: "He picked up the cooler and the sack. The sack was heavier than a sack should be, and it was warm on one side, which meant she had made something at five in the morning and then let it cool on the counter so as to be able to say she hadn’t." },
    { t: 'p', text: "“Wes.”" },
    { t: 'p', text: "Teddy was at the top of the stairs. He was in pajama shorts and a Colts T-shirt that came to his knees and his catcher’s shin guards, both of them, buckled, over bare legs, at ten minutes to seven on a school day, for no reason that he offered or that anybody in the family would have thought to ask. His hair stood up on one side like a cockatoo’s." },
    { t: 'p', text: "He looked down at his brother, and at the boots, and gave it some thought." },
    { t: 'p', text: "“Don’t die,” Teddy said." },
    { t: 'p', text: "“I’ll try.”" },
    { t: 'p', text: "Teddy nodded, as though that were a reasonable offer and he would hold Wes to it, and went back down the hall, clanking. Nora’s door was shut. The basement door was shut too, with the towel still along the bottom of it from last night, where somebody had been printing in the dark until whatever hour Nora printed until." },
    { t: 'p', text: "The Accord started on the second try, which was its morning number. He backed out past the Odyssey and the empty half of the garage and went round the circle with the windows down. The Hendersons’ lawn was wet. A man in a robe on the next street was standing at the end of his driveway with a newspaper, looking at nothing, and lifted it an inch as Wes went by, because in Carmel you lifted something." },
    { t: 'p', text: "He went north and then east on 146th Street with the sun straight in the windshield, low and orange and enormous, so that he drove the first mile with one hand up flat against it like a man taking an oath. The radio was on the country station. It had been there since the last tank of gas, when he had pushed a button by mistake at a pump in Lebanon and not pushed another, and he did not push another now. A man sang about a truck. The fields started where the subdivisions stopped, and the subdivisions had not stopped for long; every half mile there was a sign on two posts with a drawing of a house nobody had built yet." },
    { t: 'p', text: "At 6:58 he came over a rise outside Noblesville, and there it was." },
    { t: 'p', text: "A chain-link fence with a green screen zip-tied along it. A gate standing open. A white trailer up on blocks with a wooden stair and a rail, and three pickups nosed in beside it, and a portable toilet the blue of a swimming pool. And in the middle of the lot, where on Mother’s Day his father had said there was only a hole, there was no longer a hole. There were footings, gray and squared off in the dirt like the outline of a building somebody had traced. There was a slab, half of it poured and pale and the other half still a bed of gravel. And out of the gravel, in rows, in the low sun, steel stood up out of the ground, hundreds of bars, rust-colored, every one the same height, like a crop that had come up overnight and was waiting to be told what it was." },
    { t: 'p', text: "He parked by the fence and turned the engine off. The radio went with it. Somewhere on the slab a man was laughing at something, and somewhere else a generator caught and settled into a drone, and it was seven o’clock." }
  ],
  next: 'the_pile'
});
