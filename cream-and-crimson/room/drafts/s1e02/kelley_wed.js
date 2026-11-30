PART('kelley_wed', {
  title: "The Language of Business",
  location: "The business school, a forty-seat classroom · then Seventh Street",
  time: "Wed Sep 2, 2009 · 2:30 PM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'set', fx: { stat: { 'whitney.interest': 1 } } },
    { t: 'p', text: "The sensible section met in a forty-seat room at Tenth and Fee, with a whiteboard erased so many times it was the color of a cloudy day. Wes took the aisle, two rows from the back, the door in the corner of his eye. Lincoln took the seat on his left and unpacked as though for a long voyage: notebook, three pens, a calculator, a granola bar positioned with care. Tanner was two rows up, already shaking hands." },
    { t: 'p', text: "At 2:28 the seat on his right was taken by somebody who did not ask whether it was." },
    { t: 'p', text: "Whitney Blanton set down the monogrammed legal pad, a monogrammed pencil case and a sweating cup of sweet tea from somewhere that made it properly, crossed her ankles, and settled into the chair as though it had been engraved for her at birth." },
    { t: 'if', cond: "chose('e2m2_whitney', 1)", then: [
      { t: 'p', text: "“Kincaid,” she said. “Apparently.” She used it like a key she had cut herself. “Isn’t this nice.”" }
    ], else: [
      { t: 'if', cond: "chose('e2m2_whitney', 2)", then: [
        { t: 'p', text: "“Well, if it isn’t Who’s-She,” she said, and smiled at him as though they had a history. “Isn’t this nice.”" }
      ], else: [
        { t: 'p', text: "“Wes,” she said, like a key she had cut herself. “Isn’t this nice.”" }
      ] }
    ] },
    { t: 'p', text: "There was one other empty chair in the room. It was by the window, and nobody had sat in it, and she glanced at it once the way you glance at a clock." },
    { t: 'p', text: "“She’s not coming,” Whitney said. “She’s missed this one twice now. Monday and today.” A sip of tea. “You weren’t here Monday either. Two empty chairs. I notice chairs.” She tapped the legal pad, where the date was written at the top of a clean page in a hand like a wedding invitation. “I’m keeping her notes. I take notes on everything. You can tell her they’re excellent.”" },
    { t: 'p', text: "“I don’t have her number.”" },
    { t: 'p', text: "It was true, and it came out sounding exactly like that. She had a face ready for a lie, a sweet one, and she had to put it away unused, and what came up behind it was not disappointment. It was interest, the kind you can’t switch on." },
    { t: 'p', text: "“Well,” said Whitney Blanton. “Isn’t that tidy.”" },
    { t: 'p', text: "The instructor came in, a brisk young woman in a blazer who had worked in Chicago and would like that known, and the section began." },
    { t: 'p', text: "Lincoln was a very good person to sit next to in accounting: fast, exact, and funnier than the material, which he took personally. When the instructor put up a problem about a bicycle shop buying inventory on credit, Lincoln had it done before she finished reading it aloud, and then, while she was still at the whiteboard, he reached over and wrote out Wes’s T-accounts for him on Wes’s own page, upside down, from across the desk, without smudging a line." },
    { t: 'p', text: "“That’s a party trick,” Wes whispered." },
    { t: 'p', text: "“In Wenzhou I sat across the desk from my mother for ten years while she kept the factory books. I learned them upside down.” He finished with a flourish and a double underline. “In China I am a rich boy. In Indiana I am an international student.” He capped the pen. “It is the same money. It is a different boy.”" },
    { t: 'p', text: "He said it lightly, for the laugh. Wes didn’t laugh. He looked at the T-accounts, perfect, upside down, and then at Lincoln, who was already writing the next thing in AMERICAN BUSINESS QUESTIONS and did not look up, and Wes had the feeling of having been handed something heavy in a small box." },
    { t: 'p', text: "“Sundays,” Wes said. “The lounge. After Isaiah’s asleep.”" },
    { t: 'p', text: "Lincoln’s pen stopped. “You are asking me to study with you.”" },
    { t: 'p', text: "“I’m asking you to do my T-accounts right side up.”" },
    { t: 'p', text: "Lincoln wrote something down, slowly, and turned the notebook so Wes could see it. It said *STRONG AUDIENCE*, and under it, smaller, *study partner (American)*." },
    { t: 'set', fx: { stat: { 'lincoln.bond': 2 } } },
    { t: 'p', text: "At the board the instructor capped her marker. “The thing to remember,” she said, “is that accounting is the language of business. If you can read it, you can read anything a company tells you. And everything it doesn’t.”" },
    { t: 'p', text: "Whitney wrote it down in her wedding-invitation hand. Wes wrote it at the top of a fresh page, and then sat looking at it. The language of business. Somebody else’s sentence again, which had once been his, which had once been the thing he told his mother so that she could stop looking at him like that." },
    { t: 'p', text: "Under his chair his bag was open, and in the top of it, its spine cracked white, was a thin paperback with another man’s handwriting in the margins in three colors. He had brought it to give back. The seminar he had not taken let out of Ballantine at a quarter to four; if he walked fast he could be on the steps when Colin Ambrose came out, and hand it over, and say thanks, and that would be the end of it." },
    { t: 'p', text: "Whitney was looking at the book. She didn’t ask. She smiled at it, which was worse." },
    { t: 'card', kind: 'location', text: "Seventh Street" },
    { t: 'p', text: "He walked fast. He got as far as Seventh Street at ten to four, with Ballantine a block off and the book in his hand, and stopped at the curb for a bus and did not start again when it had gone." },
    { t: 'p', text: "Across the road, a tweed blazer on a Raleigh bicycle came coasting downhill in the bike lane, steering with one hand. The other held a coffee mug. It did not stop. As it went past it raised the mug at him, the way a man on a porch raises a glass at a car he knows." },
    { t: 'p', text: "“The door stays open, Kincaid,” Colin Ambrose called across two lanes. “Footnote: I mean that literally. The lock’s broken.”" },
    { t: 'p', text: "And he was gone around the corner toward Jordan with his blazer flapping. Wes stood on the curb with the book. Then he put it back in the bag." },
    { t: 'card', kind: 'time', text: "10:12 PM" },
    { t: 'p', text: "That night he did the accounting at his desk under his mother’s lamp, a bicycle shop and its inventory, neatly, on time. Isaiah lay on the bottom bunk with his hands behind his head and watched him do it for a long while." },
    { t: 'p', text: "He didn’t say anything about nine minutes. He had said he would bring it up in a month. It had been four days. He watched the way he had watched from the lounge doorway, like a man reading meters, and then he rolled over to face the wall and prayed out loud for his mother’s feet and Coach Crean’s patience and a spot at the end of the bench, and for his roommate Wes, who was from Carmel, which wasn’t his fault. He added nothing to it. Wes noticed." }
  ],
  next: 'cut_pyle'
});
