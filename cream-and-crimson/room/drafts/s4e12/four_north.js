// S4E12 four_north — "The Wednesday Table, on a Thursday". Thu May 6, 10:20–11:45 PM. Briscoe, the 4N lounge. The last Briscoe night.
// LINCOLN: both rice cookers; the Table convened on a Thursday "by special order, the calendar having failed"; minuting. TEO returns
// everything he has ever held for anyone. JUICE and TANNER (each with a Dean's letter in a drawer; neither mentions Zeta): Halo, one
// round; "Mine. You're on mine." (Tanner's own line, knowingly, last use of the year). NAVEEN films eleven seconds; the board thread is
// parked, not closed: "one source and a door." DERBY (the_knot: Lincoln's book owes Wes four dollars on Super Saver): m11
// s4e12m11_derby (take | installment four). Lincoln on the fall: "The item remains in the fall drawer. I have not opened the drawer.
// I have noted where it is." Unminuted: "I would attend a house that asked twice." (Wes's E11 canon: "I want you in the house. Not on
// a mug."). Lincoln's summer whereabouts: NOT stated (not in the ledger). Wes eats, because Lincoln puts a bowl in front of him and
// enters it. Nobody asks what is wrong.
// NEVER: Ruth Ann discussed; Zeta's suspension argued; Sully (at the house); a speech; "Entered without inference."
// Flags: lastBriscoeNight, derbyPaid, s4e12Derby, lincolnFall. Stats: lincoln.bond +1, teo.bond +1, tanner.bond +1.
PART('four_north', {
  title: "The Wednesday Table, on a Thursday",
  location: "Briscoe Quad · the 4 North lounge",
  time: 'Thu May 6, 2010 · 10:20 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Both rice cookers were going on the vending-machine table when he came in, side by side, Lincoln’s grandmother’s and his mother’s, their little orange lights on like a pair of eyes. The lounge smelled of steam and of the cardboard that had taken over every hall in the building. The whiteboard by the door had been wiped for the last time that year by somebody conscientious, and Lincoln had written on it, in his upright print, *THE WEDNESDAY TABLE. CONVENED THURSDAY BY SPECIAL ORDER, THE CALENDAR HAVING FAILED.*" },
    { t: 'p', text: "He was at the head of the low table in the orange chair with the green ledger open on his knee and a pencil. He did not look up when Wes came in. He made a mark." },
    { t: 'p', text: "“Present: Counsel,” Lincoln said. “Ten twenty-one. The Kappa delegation is excused by reason of boxes. The table is otherwise complete.”" },
    { t: 'set', fx: { flag: { lastBriscoeNight: true } } },
    { t: 'p', text: "It was. Juice and Tanner were on the couch with the controllers, Juice with his glasses pushed up into his hair, Tanner in a gray T-shirt that had once had letters on it and had been washed until it did not. Each of them had a letter from a Dean in a drawer somewhere in this building, and neither of them had said the name of the house across Jordan all week, and nobody was going to make them start tonight. Naveen was cross-legged on the ottoman with the MacBook open and the Flip in his other hand. Teo stood by the window with a cardboard box, and was taking things out of it one at a time and handing them to people." },
    { t: 'p', text: "Teo had held things for people all year. It was a gift he had not asked for. You left a thing at the house, or in his room, or on the counter of the kitchen he ran, and it went into his keeping, and it did not come out again until he judged that you were ready for it. Tonight he had judged that everybody was ready." },
    { t: 'p', text: "“Juice. Calculator. You left it in the Sienna in March. It’s been under the seat. It still works, I checked it, I did your taxes on it.” Juice took it without looking up from the screen. “Naveen. This.” A small black plastic thing, dusty. Naveen stared at it." },
    { t: 'p', text: "“That’s my volume key.”" },
    { t: 'p', text: "“It was in the vent. Like you said. I had maintenance take the grate off.” Teo moved on. “Lincoln. Your paddle. The rice one.” Lincoln accepted it and laid it beside the ledger with care. “Kincaid.”" },
    { t: 'p', text: "It was a Pyrex dish, the square one, with a strip of masking tape on the lid that said *KINCAID* in his mother’s green felt-tip. It had come down full of something at Easter and gone into the Lambda Nu kitchen and never come back out." },
    { t: 'p', text: "“Your mom’s,” Teo said. “Washed. Tell her it was good. Tell her I said the thing about the cinnamon.” He did not say what the thing about the cinnamon was, and Wes would not have been able to tell her, and Teo knew that and did not care; it was the telling that mattered to him, not the content. He looked at Wes for about one second longer than he had looked at the calculator. Then he went back to the box." },
    { t: 'p', text: "“The book,” Lincoln said, “has an outstanding item.”" },
    { t: 'p', text: "He turned the ledger round on his knee. On the page, in pencil, under the heading *KENTUCKY DERBY (REGIONAL)*: *Counsel — SUPER SAVER — paid 4.00 — not yet collected.* Below that, in a different pencil, a line ruled under it, waiting." },
    { t: 'p', text: "“You chose a horse named for a discount,” Lincoln said. “The discount won. The book owes one member four dollars. The book does not carry debts over the summer. It is not a bank.” He took four dollar bills out of the back of the ledger, flat and new, as if he had gone to an ATM that dispensed only singles for the purpose, and held them out." },
    { t: 'choice', id: 's4e12m11_derby', style: 'dialogue', prompt: "*Four dollars, and the respect of the chair.*", options: [
      { tag: 'Take it', text: "Take the four dollars.",
        fx: { flag: { s4e12Derby: 'take' }, log: "Thu May 6, the 4N lounge. Lincoln paid out the Derby. I took my four dollars." },
        blocks: [
          { t: 'p', text: "He took them. Lincoln watched the bills go into his wallet and then ruled the line under the item, once, with the edge of the rice paddle." },
          { t: 'p', text: "“Paid. The book is closed for the season. It made no money. That was not its purpose.”" }
        ] },
      { tag: 'Credit', text: "“Put it on installment four.”",
        fx: { flag: { s4e12Derby: 'installment' }, log: "Thu May 6, the 4N lounge. Lincoln paid out the Derby. I told him to put it on installment four." },
        blocks: [
          { t: 'p', text: "“Put it on installment four.”" },
          { t: 'p', text: "Lincoln held the bills where they were. “That is irregular,” he said. “The courier proposes to pay the creditor part of the debtor’s note out of the debtor’s own losses.” He thought about it. Everybody on the couch had paused the game to watch him think about it. “I have no column for it. I will make one.” He put the four dollars back in the ledger, wrote something very small in the margin and drew a box round it. “Installment four of fifteen. Due the first of June. Thirty-six dollars and a footnote. Dr. Kincaid will be informed of the footnote. I want him to know where it came from.”" }
        ] }
    ] },
    { t: 'set', fx: { stat: { 'lincoln.bond': 1 }, flag: { derbyPaid: true } } },
    { t: 'p', text: "Then Lincoln got up, went to the rice cookers, lifted both lids and looked into them with the expression of a man reading two thermometers, and filled a bowl. Rice, and an egg broken over it while it was hot, and green onion cut with scissors, and a thread of soy sauce. He came back and put it on the low table in front of Wes, with a spoon across the rim, and sat down again and picked up the pencil." },
    { t: 'p', text: "“Counsel,” he said, writing. “One bowl.”" },
    { t: 'p', text: "He did not look up to see whether it was eaten. That was the point of writing it down: it had been entered, and what happened to it now was the member’s business. Wes picked up the spoon. He had not been hungry for two days and he was not hungry now, but the bowl was hot in his hand and it had been put there by somebody who would not ask, and he ate it, all of it, slowly, while the room went on round him." },
    { t: 'p', text: "Tanner held out the second controller without turning his head." },
    { t: 'p', text: "Wes took it. It was a single round, on the map with the bridge, and Juice set it up with the speed of a man who was going to have a 4.0 in organic chemistry regardless. Tanner pulled Wes onto his side with one thumb." },
    { t: 'p', text: "“Mine,” Tanner said. “You’re on mine.” He said it the way he had said it in December, too fast, the first night Wes had picked up the fourth controller, and then he heard himself and grinned at the screen. “Last time this year. I’m retiring it. It’s had a good run.”" },
    { t: 'set', fx: { stat: { 'tanner.bond': 1, 'teo.bond': 1 } } },
    { t: 'p', text: "They lost. Juice was very good and very calm about being very good. Somewhere in the middle of it Naveen held the Flip up and filmed them, the three of them on the couch in the blue light of the screen and Lincoln writing at the head of the table and Teo by the window with his empty box, for eleven seconds exactly; Wes could see him counting under his breath. Then he lowered it." },
    { t: 'p', text: "“Archive,” Naveen said. Then, to the laptop, to nobody in particular: “The thread’s parked, by the way. Not closed. Parked. I’ve got one source and a door. I’ve had one source and a door since September. I’ll have one source and a door in August.” He shut the lid. “Doors are patient. I’m learning from them.”" },
    { t: 'p', text: "Nobody asked him what thread. Nobody asked anybody anything. That was the Wednesday Table on its last Thursday: five people and Wes in a dormitory lounge with two rice cookers ticking as they cooled, saying almost nothing, which in this company was the same as saying a great deal." },
    { t: 'p', text: "Near eleven-thirty Lincoln closed the ledger on the pencil to keep the place." },
    { t: 'p', text: "“One item,” he said, not to the room. To Wes. “The tabled item. The item remains in the fall drawer. I have not opened the drawer. I have noted where it is.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "Lincoln put the pencil down. He set it on top of the ledger, square, and took his hand off it, so that it would be quite clear that nothing he said next was being written down." },
    { t: 'p', text: "“I would attend a house that asked twice,” he said." },
    { t: 'set', fx: { flag: { lincolnFall: true } } },
    { t: 'p', text: "He picked the pencil up again at once, as though it had got cold. “Time. Eleven thirty-four. The Table stands adjourned for the summer. In good order. With all members.” He looked round the lounge, at all of them, one at a time, with his small precise nod, and at Wes last, at the bowl, which was empty. “The bowl is noted.”" },
    { t: 'p', text: "Teo picked the bowl up and took it away to wash it, because nobody was going to be holding anything of anybody’s over the summer if he could help it." }
  ],
  next: 'shorter_hours'
});
