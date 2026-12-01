PART('chapter_commons', {
  title: "The Chair Recognizes the Pasture",
  location: "Phi Lambda Nu · the basement chapter room",
  time: "Mon Oct 12, 2009 · 9:00 PM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Colin played “Youngstown” on the basement boom box before every chapter, and nobody talked over the part about the furnaces. Tonight he let it run to the last chord and stood in the quiet after, tweed over the house T-shirt, holding the mallet as if it weighed more than it did." },
    { t: 'p', text: "Forty men on folding chairs against the fake-wood paneling. The ten pledges stood at the back by the slop sink, where the dinner pots came down during chapter, because a pledge was never dry. Wes had a pot and a towel. Tack had the back wall too, by choice." },
    { t: 'p', text: "Colin brought the mallet down once." },
    { t: 'p', text: "“Old business. The chair notes that on Friday a pledge of the house across the street was taken to Bloomington Hospital, and that the newspaper of record gave it three inches.” “The chair notes that this house has a pledge educator, a lawn, and a barn. Mr. Brickman.”" },
    { t: 'p', text: "Brick was on his feet before his name was finished. “We’re not them. Nobody in my program touches a handle. It’s push-ups and dishes.”" },
    { t: 'p', text: "From the back wall, not loud, Tack said, “Barn’s a handle with hay on it.”" },
    { t: 'p', text: "Forty men looked at the floor." },
    { t: 'p', text: "“The chair has three rulings,” said Colin, from an index card. “They are not up for debate. “One. No pledge activity between midnight and six in the morning. Two. No pledge is ever alone. Three. Every pledge carries the number of one brother who is not Mr. Brickman. Tonight. In his phone. Before he leaves this room.”" },
    { t: 'p', text: "He went down the wall. Kincaid: Tackett. Villarreal: the chair himself. Sullivan: Mr. Strand, “God help him.” Ostrowski: Lindquist. Dell Fairbanks raised his hand to say that his mom already had all of their numbers, and it turned out to be true." },
    { t: 'p', text: "Brick took it standing, nodding at each name as if he had asked for it. Then he came back to the slop sink and rinsed a cup. It was already clean. Wes had dried it himself. Brick ran it under the tap for a long time, turning it, and set it in the rack very gently." },
    { t: 'p', text: "“For the record,” said Drew, from the treasurer’s chair, dry as a receipt, “the national’s risk form asks. Question nine. Every year.”" },
    { t: 'p', text: "Nobody asked what question nine was." },
    { t: 'p', text: "Dell reported, with the delight of a boy who had never once been in trouble, that his mother had read the IDS in Linton and had called Colin twice. “She’s coming Saturday. With a casserole. She wants to meet the one with the whistle.”" },
    { t: 'p', text: "Gabe Ostrowski wanted to know whether a push-up could be said to be consented to if the alternative was social death." },
    { t: 'p', text: "“It’s love, Ostrowski,” said Brick, from the sink. “It just doesn’t have a good publicist.”" },
    { t: 'p', text: "Colin brought the mallet down again, and something in his face came unlatched. “*New* business.”" },
    { t: 'p', text: "He had not been this happy since Juvenal. This morning, he told them, a professor at this university, Professor Ostrom, had won the Nobel in economics, the first woman ever to win it, for showing that people who share a pasture or a fishery can keep it without a landlord or a cop, if they make the rules themselves. She had told the press she was flabbergasted. “So is the chair. Resolved: that a commons needs no landlord.” He looked up at the ceiling, at the water stain shaped like Ohio. “The chair observes that this house is a commons with a mortgage.”" },
    { t: 'p', text: "Rhett Strand, in a ski hat and with no voice left, had come back at four this morning from marching past the White House with a sign. “I walked with two hundred thousand people yesterday,” he croaked, “and came home to a house arguing about *grass.*”" },
    { t: 'p', text: "“Against,” said Drew. “A commons needs a treasurer.”" },
    { t: 'p', text: "Gabe was for, at length." },
    { t: 'choice', id: 'e6m5_commons', style: 'dialogue', prompt: "*The chair recognizes the pledge with the pot.*", options: [
      { tag: 'For', text: "“The people who use a thing make better rules for it than the people who own it.”",
        fx: { stat: { 'wes.politics': -1 }, flag: { commons: 'for' }, log: "Monday chapter. A pasture, and three new rules." },
        blocks: [
          { t: 'p', text: "He said it with the pot still in his hands. “The people who use a thing make better rules for it than the people who own it.”" },
          { t: 'p', text: "Colin pointed the mallet at him, delighted. “Seconded by Stockholm.”" }
        ] },
      { tag: 'History', text: "“Somebody always ends up owning the pasture. Ask the Cherokee. Ask anybody in 1830.”",
        fx: { stat: { 'wes.politics': 1, 'colin.bond': 1 }, flag: { commons: 'against' }, log: "Monday chapter. A pasture, and three new rules." },
        blocks: [
          { t: 'p', text: "“Somebody always ends up owning the pasture,” Wes said. “Ask the Cherokee. Ask anybody in 1830.”" },
          { t: 'p', text: "Colin took off the glasses he did not need. “The gentleman cites the Removal Act against his own porch. The chair is moved and unpersuaded.”" }
        ] },
      { tag: 'Ask', text: "“Strike ‘needs no landlord.’ Insert ‘needs to be asked.’”",
        fx: { stat: { 'colin.bond': 1, 'tack.bond': 1 }, flag: { commons: 'asked' }, log: "Monday chapter. A pasture, and three new rules." },
        blocks: [
          { t: 'p', text: "“Amendment,” Wes said. “Strike ‘needs no landlord.’ Insert ‘needs to be asked.’”" },
          { t: 'p', text: "A pause, the length of a pot going once around in a towel. Then Tack, from the wall: “That’s the only version I’d vote for.”" },
          { t: 'p', text: "It was tabled, on a voice vote nobody could hear over Gabe. “That’s how you know it’s a commons,” said Colin, and wrote it on his card." }
        ] }
    ] },
    { t: 'p', text: "Drew had the floor again, on what happened to a pasture when nobody paid the tax on it. Under him, low, Brick said to the man in the next chair, “Ask Lindquist’s daddy about landlords.”" },
    { t: 'p', text: "It was not loud. It was loud enough. A few heads turned toward the treasurer’s chair, the way heads had turned in the kitchen last Wednesday, and Drew kept talking in exactly the same voice, which was its own kind of answer." },
    { t: 'p', text: "Wes was holding a pot. He had told a newspaper what a surveyor’s clipboard said, on the record, and he had chosen that. And a man who had done nothing was being looked at for it, again, in front of forty people. The towel kept going around the pot." },
    { t: 'set', fx: { flag: { drewSuspected: true } } },
    { t: 'p', text: "On the stairs after, Tack fell in beside him." },
    { t: 'p', text: "“You got my number now, Catcher. That’s a two-way thing.”" },
    { t: 'p', text: "“Yes, sir.”" },
    { t: 'p', text: "“Don’t sir me.” He spat a shell into his palm. “I work for a living.”" }
  ],
  next: 'echo_tue'
});
