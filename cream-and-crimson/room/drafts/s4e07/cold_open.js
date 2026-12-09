// S4E07 cold_open — "This One" — TIER-1 (Group B: Kelsey). Fri Apr 9, 2010, 5:00 – 5:22 PM. Teter Quad, Kelsey and Bree's room.
// m1 s4e7m1_dani (recalled, 4:38 PM, Briscoe lobby): Dani's only words in the episode. c1 s4e7c1_tie STAND STILL / START IT:
// "I'm doing this one." on BOTH roads (ledger #4 paid sweetly; nobody says whose knot the last one was). The yellow dress is
// Lindsay's, taken in by Pam at Easter. The tie is new, sky blue, tag still on. The hands: both palms flat on his chest a second
// longer than the knot needs; narration gives the hands and the clock. Bree through the door (no "Hi, Wes."). Out at 5:22; she
// thanks the door. NEVER here: Caroline's name; the breakfast; a deliberate "I love you"; anything that knows about Sunday.
PART('cold_open', {
  title: "This One",
  location: "Teter Quad · Kelsey and Bree’s room",
  time: 'Fri Apr 9, 2010 · 5:00 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "At 4:38 he had come down through the Briscoe lobby in the charcoal suit with his collar open and no tie, and Dani had looked up from the binder. She had the red pen in her hand. She looked at the suit, top to bottom, the way she would check a guest’s ID against the guest." },
    { t: 'p', text: "“Whose formal,” Dani had said." },
    { t: 'choice', id: 's4e7m1_dani', style: 'dialogue', prompt: "*“Whose formal.”*", options: [
      { tag: 'Plain', text: "“Hers.”",
        fx: { flag: { s4e7Dani: 'hers' }, log: "Fri Apr 9, the Briscoe desk. Dani asked whose formal. I said hers." },
        blocks: [
          { t: 'p', text: "“Hers,” he had said." },
          { t: 'p', text: "“Don’t spill on it, Carmel.” And the pen had gone back down to the page." }
        ] },
      { tag: 'Name her', text: "“Kelsey’s.”",
        fx: { flag: { s4e7Dani: 'kelsey' }, log: "Fri Apr 9, the Briscoe desk. Dani asked whose formal. I said Kelsey's." },
        blocks: [
          { t: 'p', text: "“Kelsey’s,” he had said." },
          { t: 'p', text: "“Don’t spill on it, Carmel.” And the pen had gone back down to the page." }
        ] }
    ] },
    { t: 'p', text: "That had been all of it. He had walked to Teter with his jacket over his arm, and now it was five o’clock, and he was standing on a braided rug in his socks, because Kelsey had made him take his shoes off at the door so that he would not be taller than the mirror." },
    { t: 'p', text: "The room looked as if it had been searched. It was formal week on both sides of it. Bree’s curling iron lay on Bree’s desk on a folded towel, ticking as it cooled. There were bobby pins in the dish and on the desk and one, somehow, on the windowsill. The closet door stood open with the long mirror on the inside of it, and round the mirror the Post-its had been coming all week in her big round hand, and the newest ones had lost patience with lowercase: *FORMAL FRI!!! BUS 5:30.* And under it, in pink: *THAT’S TODAY.*" },
    { t: 'p', text: "Kelsey stood in front of the mirror with her back to him and her hair up, holding the dress shut behind her with one hand." },
    { t: 'p', text: "It was yellow. It was the yellow of the scarf, exactly, as if somebody had taken the scarf to a store and held it up to things; and it went all the way to the floor. He had never seen her in anything that went all the way to the floor. It changed how she stood. She looked like somebody about to be handed something on a stage." },
    { t: 'p', text: "“It’s Linds’s,” she said, to him in the mirror. “From her junior formal. Mom did the sides at Easter, on the machine, I stood on a kitchen chair for an *hour.* Linds is *longer* than me, in the middle, she’s like a *hallway.*” She turned her shoulder to show him the seam, which he could not have found with a flashlight. “It’s got *history,* bud. This dress has been to a formal before. It *knows* things. Zip me.”" },
    { t: 'p', text: "He zipped her. It went up in one pull, over the freckles, to the place between her shoulder blades where they stopped." },
    { t: 'p', text: "“*Thank* you,” Kelsey said. Not to him. Then, to him: “You too.”" },
    { t: 'p', text: "She turned round. She took a flat paper bag off her desk and shook something out of it into her hand, and held it up between them by one end, and let it drop to its length." },
    { t: 'p', text: "A tie. Sky blue, the house’s blue, a blue with no gray in it at all. It still had the tag on: a square of cardboard on a loop of clear plastic, swinging, with a price on the back that she covered at once with her thumb." },
    { t: 'p', text: "“Don’t look at that. It was on *sale.* It was not on sale.” She put the loop between her back teeth and bit it through, and took the tag out of her mouth, and looked at it, and set it on the shelf beside the shoebox. Then she turned his collar up for him, both sides, like a mother at a bus stop, and hung the tie round his neck." },
    { t: 'choice', id: 's4e7c1_tie', style: 'action', prompt: "The blue tie, hanging. The mirror. Her hands still up.", options: [
      { tag: 'Let her', text: "Stand still.",
        fx: { flag: { s4e7Tie: 'still', tieHers: true }, log: "Fri Apr 9, Teter. Stood still. Kelsey tied the tie." },
        blocks: [
          { t: 'p', text: "He stood still. He put his hands down at his sides and lifted his chin a quarter inch, as he had been taught to at about seven, and waited." },
          { t: 'p', text: "Her eyes came up from the tie to his face, quick, pleased, and went back down." },
          { t: 'p', text: "“I’m doing this one,” Kelsey said." }
        ] },
      { tag: 'Habit', text: "Start the knot yourself.",
        fx: { flag: { s4e7Tie: 'start', tieHers: true }, log: "Fri Apr 9, Teter. Started the knot myself. Kelsey took it out of my hands and tied it." },
        blocks: [
          { t: 'p', text: "His hands went up on their own. They had been doing this since the eighth grade; they found the wide end and the narrow end and crossed one over the other and began the first turn, with his chin up, looking past her shoulder at the mirror." },
          { t: 'p', text: "Her hands closed over his. Both of them, warm, the callus at the root of each finger. She took the tie out of his grip the way you would take scissors from a kid, firmly, with affection, and undid his half-turn, and pulled both ends straight." },
          { t: 'p', text: "“Nope,” Kelsey said. “I’m doing this one.”" },
          { t: 'p', text: "He put his hands down." }
        ] }
    ] },
    { t: 'p', text: "She did not say it as though it meant anything. She said it the way she said *captain drives.* And she did not look at him when she said it; she was already measuring the ends against each other, the wide one long, down to his belt, with her bottom lip caught in her teeth." },
    { t: 'p', text: "The last time someone had tied a tie on him it had been February, in a stairwell, and it had not been her. He had told her so himself, the next day, because she asked. Neither of them said anything about that now. There was no need. She had bought a tie." },
    { t: 'p', text: "“I learned on three brothers and a dad,” she said, working. Over. Round. Her knuckles brushed his throat. “Church, weddings, and one court date. Cody’s. He was the *plaintiff.* A guy backed into his truck at the Marathon. I did him a *great* knot. The judge said something about it.” Up through. “He didn’t. But he *looked* like he wanted to.”" },
    { t: 'p', text: "It was a four-in-hand. She drew it down slowly with one hand and pushed the knot up with the other, and stopped, and checked it against his top button, leaning back from the waist to see it straight on. She moved it a sixteenth of an inch to the left. She put his collar down over it, one side and then the other, and smoothed each point with her thumb." },
    { t: 'p', text: "“*Thank* you,” she said to the knot." },
    { t: 'p', text: "Then she looked up at him, with her whole face, in the yellow dress. “This one’s not going to *happen* to you,” Kelsey said. “This one, somebody did on *purpose.*”" },
    { t: 'p', text: "“It’s a good knot.”" },
    { t: 'p', text: "“It’s a *great* knot. Don’t touch it. Don’t *breathe* on it. If you have to scratch your neck tonight you come find me and I’ll do it.”" },
    { t: 'p', text: "She had finished. The knot was done, and the collar was down, and there was nothing left up there for her hands to do. They did not come away. They slid down off the tie and went flat on his chest, both palms, one on each side of the blue, over his shirt, and stayed. She was not looking at them. She was looking at the knot. He could feel the heat of each hand through the cotton, and under the left one his own heart, going along." },
    { t: 'p', text: "Bree’s clock radio, on Bree’s desk, said 5:14. It went on saying it." },
    { t: 'p', text: "Then it said 5:15, and her hands patted him twice, briskly, and came away." },
    { t: 'p', text: "“Shoes,” she said. “Jacket. Do I have lipstick on my teeth? I can feel it. I can feel that I do.”" },
    { t: 'p', text: "“You don’t.”" },
    { t: 'p', text: "“I’m going to. By the *salad.*”" },
    { t: 'p', text: "Somebody knocked on the door from the outside, twice, flat-handed, and did not open it." },
    { t: 'p', text: "“Bus is in *eight minutes,* Kels,” Bree said, through the wood. It was not unfriendly. It was a setter’s voice, giving the count. Her heels went away down the hall." },
    { t: 'p', text: "“*Eight minutes!*” Kelsey said to him, thrilled, as if it were a score. She found her shoes under the desk and did not put them on; she hooked them over two fingers. She found the little bag. She stood on the rug and turned once all the way round with the skirt in her fist, checking the room for whatever she was forgetting, and her eyes went over the loft and the rooster and the shoebox and the lamp and came back to him and stopped there, as though he were the thing." },
    { t: 'p', text: "He had his shoes on by then, and the jacket. She looked at the tie one more time. She did not touch it." },
    { t: 'p', text: "“Okay,” Kelsey said. “Arnett is *ready.* Arnett has a *date.*”" },
    { t: 'p', text: "It was 5:22. She went out ahead of him, barefoot, holding the yellow skirt up off the hall carpet in one hand and her shoes in the other, and he pulled the door shut behind them until it caught." },
    { t: 'p', text: "“*Thank* you,” she told it, over her shoulder, already walking." }
  ],
  next: 'breakfast'
});
