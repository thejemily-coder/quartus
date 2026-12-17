// S6E07 not_watching — "Not Watching" — TIER-1 ★ COLD OPEN. Group A. sc 1, target ~1,300 on the canon path.
// Sat Oct 9, 2010, 2:40-4:35 PM. Lambda Nu: the TV room doorway, his room, the back stair.
// IU at Ohio State (noon ET kickoff; final 38-10; fourth quarter on the set). Wes is not watching.
// c1 s6e07c1_ask (paying | hers | plain) -> s6DanceAsk. Pays July 23: "Ask me where there is a floor, and no one we know within a mile." / "I'll ask."
//   Her reply the same in substance on every option: "Is there anyone we know within a mile of it." / "No." / "Then I'll wear something I can dance in." (the one
//   contraction is the sheet's canon line, kept verbatim) / "I shall drive. Four forty-five. The corner, not the curb."
// m1 s6e07m1_wear (jacket | shirt | tie) -> s6e7Wear. The jacket = the charcoal suit's (his one suit, ledger). The tie = his only tie; Ruth Ann tied it in April.
// NEVER: attendance/network; the hotel named to anyone; a brother seeing the Saab; "I'll ask" re-said aloud; Reid mentioned by the house; a "friends" joke.
PART('not_watching', {
  title: "Not Watching",
  location: "Lambda Nu · the TV room doorway",
  time: 'Sat Oct 9, 2010 · 2:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "On the big set it was a bright afternoon in Columbus, in a stadium the color of a fire engine. Everybody in it wore red, and they were all having a very nice time." },
    { t: 'p', text: "It was the fourth quarter. Indiana had been thirty-one down before it scored at all, and it was going to end thirty-eight to ten. The room had quit groaning somewhere in the second quarter. By now it was talking over the announcers, about lunch, and about Homecoming, and about whose turn it was to go and get more ice." },
    { t: 'p', text: "“Last week we got second place,” Sully said from the recliner. He had a bowl of pretzels balanced on his chest and he did not raise his head to say it. “This week we got a participation ribbon. They’ll mail it.”" },
    { t: 'p', text: "Lincoln Zhou sat on the arm of the couch in his pledge pin with the scorecard on his knee. He ruled one fresh every Saturday. There were eleven columns on it, and he had stopped filling them in." },
    { t: 'p', text: "“I have retired the column for passing yards allowed,” he said. “It was distressing the pencil.”" },
    { t: 'p', text: "“Retire the rest,” Dell said." },
    { t: 'p', text: "“The rest are merely sad. I can keep a sad column.”" },
    { t: 'p', text: "Owen Renner, on the floor with his back against the couch, had a stack of flash cards face down on his knee and was pretending that he did not. The pledge test was tomorrow night. Gabe was explaining to Juice, with his hands, how a bedsheet could be made into a Homecoming banner by Friday, and Juice was explaining back that it could not. Nobody was angry at the television. It was only on, as a window is open." },
    { t: 'p', text: "Wes was not watching. He stood in the doorway with his shoulder against the frame and the 3GS in his hand, and he had been standing there since halftime because a man in a doorway on a Saturday did not have to explain himself." },
    { t: 'p', text: "She had told him last night that she was free from four o’clock. She had mentioned it as a fact. In July, on a sidewalk outside a club in Uptown, with her back against the brick and her hands behind her, she had told him exactly where to ask her and on what terms. He had said two words back. He had carried them eleven weeks." },
    { t: 'p', text: "There was a photograph of a dome in a browser tab. He had looked at it enough." },
    { t: 'p', text: "He opened the thread. It had the name on it that he had given her in his phone last winter, and he had never changed it." },
    { t: 'choice', id: 's6e07c1_ask', style: 'phone', app: 'sms', thread: 'CORRECTIONS DESK', time: 'Sat 2:44 PM', prompt: "In July she told you where to ask. You said you would. The house is watching Ohio State win. Type it.", options: [
      { tag: 'Paying', text: "*I’m asking. There’s a floor sixty miles south. Six o’clock.*", sms: "I'm asking. There's a floor sixty miles south. Six o'clock.",
        fx: { flag: { s6DanceAsk: 'paying' }, log: "Sat Oct 9. I asked her. A floor, sixty miles south, six o'clock." },
        blocks: [
          { t: 'p', text: "He put the capitals in. He did not use them with anybody else. It seemed to him that a debt ought to be paid in the currency it was written in." }
        ] },
      { tag: 'Her words', text: "*there is a floor. no one we know within a mile. i checked the mile.*", sms: "there is a floor. no one we know within a mile. i checked the mile.",
        fx: { flag: { s6DanceAsk: 'hers' }, log: "Sat Oct 9. I asked her in her own terms: a floor, and no one we know within a mile." },
        blocks: [
          { t: 'p', text: "They were her terms. He gave them back to her in order, as he would have read a contract back to the party who had drafted it." }
        ] },
      { tag: 'Plain', text: "*i said i’d ask. i’m asking. tonight.*", sms: "i said i'd ask. i'm asking. tonight.",
        fx: { flag: { s6DanceAsk: 'plain' }, log: "Sat Oct 9. I asked her, plainly. I had said that I would." },
        blocks: [
          { t: 'p', text: "He looked at it for a while before he sent it. It was eight words long, and they were all of them true." }
        ] }
    ] },
    { t: 'p', text: "He sent it. Nothing came back." },
    { t: 'p', text: "A BlackBerry did not show him that she was typing. There were no dots on that thread and there never had been. There was only the message he had sent, sitting at the bottom of the screen, and the wait. On the set Ohio State ran the ball up the middle for four yards and the room did not look up. He stood in the doorway and held the phone and was nineteen for what felt like most of the quarter." },
    { t: 'p', text: "He thought, with great clearness, of the several ways in which a person could decline. She might have a deadline that she had forgotten. She might have thought better of July. She had said it on a sidewalk in another city, eleven weeks ago, and a person was allowed to let a thing like that lapse. He had the answer to each of them ready, and every answer was *okay.*" },
    { t: 'p', text: "“Kincaid,” Dell said, without turning around. “You’re blocking the hall light.”" },
    { t: 'p', text: "He moved six inches. It buzzed in his hand." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Is there anyone we know within a mile of it.", time: 'Sat 2:51 PM' },
      { from: 'wes', text: "No.", time: 'Sat 2:51 PM' },
      { from: 'CORRECTIONS DESK', text: "Then I'll wear something I can dance in.", time: 'Sat 2:52 PM' }
    ] },
    { t: 'if', cond: "f.s6DanceAsk === 'hers'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
        { from: 'CORRECTIONS DESK', text: "You checked the mile.", time: 'Sat 2:52 PM' },
        { from: 'wes', text: "i checked two.", time: 'Sat 2:53 PM' }
      ] }
    ] },
    { t: 'if', cond: "f.s6DanceAsk === 'plain'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
        { from: 'CORRECTIONS DESK', text: "You did say. I had it written down.", time: 'Sat 2:52 PM' }
      ] }
    ] },
    { t: 'p', text: "He read the line about the dress three times. She had not asked him where. She had asked the one thing that she had made a condition in July, and when it was met she had said yes without using the word." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "I shall drive. Four forty-five. The corner, not the curb.", time: 'Sat 2:54 PM' }
    ] },
    { t: 'p', text: "The corner was Seventeenth, at the top of the row, where the hedge cut off the view from every porch on Jordan. Nobody in the room had looked at him. Sully ate a pretzel. On the set the red side of the stadium had begun, kindly, to leave." },
    { t: 'p', text: "Wes put the phone in his pocket and went up the stairs two at a time." },
    { t: 'card', kind: 'time', text: "3:40 PM · the third floor" },
    { t: 'p', text: "The trouble was the closet. He was nineteen, and he owned what a nineteen-year-old owned. There were four button-down shirts and one pair of pants that had been to a funeral. There was the charcoal suit, which his mother had bought for him two Aprils ago with room in the shoulders, and one tie. None of it had ever been asked to walk into a hotel with a dome on it." },
    { t: 'p', text: "He spread a bath towel on the desk and plugged in the iron that the house kept under the second-floor sink. He did the white shirt first, the collar and then the cuffs, as his mother did, and scorched nothing." },
    { t: 'choice', id: 's6e07m1_wear', style: 'action', prompt: "What goes sixty miles south with you.", options: [
      { tag: 'The jacket', text: "The charcoal jacket off the suit, and no tie.",
        fx: { flag: { s6e7Wear: 'jacket' }, log: "Sat Oct 9. I wore the jacket off my one suit, and no tie." },
        blocks: [
          { t: 'p', text: "He took the jacket off the suit’s hanger and left the pants where they were. The jacket fit him in the shoulders now. It had not when it was bought. He left the collar open and looked in the mirror on the closet door, and saw somebody about two years older than he had expected." }
        ] },
      { tag: 'The shirt', text: "The white shirt, pressed. Sleeves down. No tie.",
        fx: { flag: { s6e7Wear: 'shirt' }, log: "Sat Oct 9. I wore a pressed white shirt and no tie." },
        blocks: [
          { t: 'p', text: "He left the suit in the closet. A suit was for a wedding that had invited him. He buttoned the white shirt to the second button and did the cuffs, and looked in the mirror on the closet door. He looked like himself with the creases taken out, which was what he had been after." }
        ] },
      { tag: 'The tie', text: "The tie. Do it the way Ruth Ann did it.",
        fx: { flag: { s6e7Wear: 'tie' }, log: "Sat Oct 9. I wore my one tie, and tied it myself in three tries." },
        blocks: [
          { t: 'p', text: "He had one tie. In April Ruth Ann Yoder had tied it for him on the night of her formal, standing very close, with her tongue between her teeth. He had watched her hands do it and he did it now from memory. It took him three tries. The third came out level, and he looked in the mirror on the closet door and left it alone before he could make it worse." }
        ] }
    ] },
    { t: 'p', text: "He put the Hamilton on over the cuff and then under it. He put the laminated card in his inside pocket, where it always went, and his wallet, and forty-one dollars, which was what he had." },
    { t: 'p', text: "At 4:35 he went down the back stair, because the front one ended at the TV room." },
    { t: 'p', text: "Teo was on the second-floor landing with a case of paper towels on his shoulder. He stopped. He looked at the shirt, and then at Wes’s shoes, which had been wiped, and then at Wes." },
    { t: 'p', text: "“Somebody die?”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Somebody getting married?”" },
    { t: 'p', text: "“Somebody is. I don’t know them.”" },
    { t: 'p', text: "Teo turned that over for about a second. It was plain that he had a question and that he had decided where to keep it. He shifted the case on his shoulder and stood against the wall to let Wes by." },
    { t: 'p', text: "“Final’s thirty-eight ten,” he said. “In case anybody asks you where you were.”" },
    { t: 'p', text: "Wes went out through the kitchen and across the back lot, and up the alley toward Seventeenth with his hands in his pockets. Behind him somebody in the house put the stereo on, now that there was nothing left to listen for. He was at the corner four minutes early. He stood behind the hedge, in a pressed shirt, in the sun, and waited to be collected." }
  ],
  next: 'the_floor'
});
