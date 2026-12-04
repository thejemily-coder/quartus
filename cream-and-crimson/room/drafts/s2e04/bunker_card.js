PART('bunker_card', {
  title: "Pikeville",
  location: "Phi Lambda Nu · the bunker",
  time: 'Thu Dec 17, 2009 · 2:20 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He went by the house to give back a legal pad. It was a yellow one off the bunker shelf, and it had been doing Napoleon for him since Monday. That was the reason. The other reason was that the bunker was the one room on campus where nobody would ask him anything, and he had been asked nothing all day by people who were very visibly not asking, and it was tiring to be loved that carefully." },
    { t: 'p', text: "The front room was empty. Somebody had wiped the mirror at last, all but one corner, where *FUTON (Kincaid)* hung on in grease pencil because nobody could bring himself to. Herman B was asleep on the radiator grate and lifted one ear." },
    { t: 'p', text: "Tack’s door was shut. It was not locked." },
    { t: 'p', text: "The space heater was on and smelled of burnt dust. The rabbit ears had a new piece of foil. The wreath was still on the alternator, brown all over now and dropping leaves onto the bench, and the room still smelled faintly of a pot roast nobody had cooked. Nobody had moved it. Nobody was going to." },
    { t: 'p', text: "Tack was on the cot in his socks with a duffel open beside him, sorting socks into it in pairs. The duffel was half packed for nowhere. He was staying. An Ale-8 sweated on the floor by his foot." },
    { t: 'p', text: "Wes put the legal pad on the shelf where it lived. Then he saw the card." },
    { t: 'p', text: "It was on the milk crate by the cot, propped against the base of the lamp. A square envelope, cream, the heavy kind they sell in boxes of twelve at a drugstore in December. A Pikeville, Kentucky postmark, a flag stamp. *Mr. Lyle Tackett,* and the house’s address, in blue ballpoint, in a woman’s hand, careful, every letter made all the way to the end, the way people write who were taught it once, properly, and never let it slide." },
    { t: 'p', text: "It had not been opened. The flap was still down flat." },
    { t: 'p', text: "It had not been left there, either. A thing left on a crate lies down. This one had been stood up, squared to the lamp, facing the cot, where a man lying on that cot would have to look at it every time he opened his eyes. Next to it, on the bare wood, was an old ring the size of a can, dried pale. Something had stood there before, beside something else, for long enough to leave a mark." },
    { t: 'p', text: "Tack paired two gray socks and folded them into each other." },
    { t: 'p', text: "“You seen your reason this week?”" },
    { t: 'p', text: "He did not look up to say it. He said it to the socks." },
    { t: 'p', text: "“At a final,” Wes said. “Across a room.”" },
    { t: 'p', text: "“She see you?”" },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "“Huh.”" },
    { t: 'p', text: "Another pair. The heater ticked. Then Tack said, with no weight on it at all, the way a man mentions the weather to someone who has been out in it:" },
    { t: 'p', text: "“Colin’s friend’s good people. She fixed the porch light sophomore year. Got up on the rail with a screwdriver in her teeth. Nobody asked her.”" },
    { t: 'p', text: "That was all he said about it. He reached down for the Ale-8 and drank and put it back exactly in its own wet ring on the floor." },
    { t: 'p', text: "Wes stood by the shelf with his hands in his coat pockets. The card stood against the lamp." },
    { t: 'choice', id: 'e4c3_card', style: 'action', prompt: "*It has been stood up where a man would have to look at it.*", options: [
      { tag: 'Ask', text: "“Who’s in Pikeville?”",
        fx: { flag: { cardAsk: 'asked' }, stat: { 'wes.asks': 1 }, log: "Thursday. A postmark. A lamp." },
        blocks: [
          { t: 'p', text: "“Who’s in Pikeville?”" },
          { t: 'p', text: "Tack did not look at the card. He looked at the sock in his hand, which had a hole in the heel, and put his thumb through the hole, and considered it." },
          { t: 'p', text: "“A lady,” he said. “Sends one every year.”" },
          { t: 'p', text: "The heater ticked four times." },
          { t: 'p', text: "“Bobby’s mother.”" },
          { t: 'p', text: "He took his thumb out of the hole and folded the sock into its pair, holes and all, and put it in the duffel, and that took a while." },
          { t: 'p', text: "“That’s all the asking you get till Christmas.”" },
          { t: 'p', text: "“Okay.”" }
        ] },
      { tag: 'Leave it', text: "Look at it. Leave it.",
        fx: { flag: { cardAsk: 'left' }, log: "Thursday. A postmark. A lamp." },
        blocks: [
          { t: 'p', text: "He looked at it. He looked at it long enough to know he had, and then he looked at the wreath instead, and then at nothing." },
          { t: 'p', text: "Tack had seen him see it. Tack saw him leave it." },
          { t: 'p', text: "He reached over from the cot without getting up and turned the lamp a quarter inch on its base, so that the light went off the envelope and onto the bare crate." },
          { t: 'p', text: "“Appreciate it,” he said, about nothing." }
        ] }
    ] },
    { t: 'p', text: "Tack zipped the duffel halfway and stopped. He looked at Wes’s left wrist." },
    { t: 'p', text: "“Watch check.”" },
    { t: 'p', text: "Wes turned his wrist up. The buckle was on the worn hole. It had not moved since Monday." },
    { t: 'p', text: "“On.”" },
    { t: 'p', text: "Tack nodded at the wrist. He lay back on the cot with his hands behind his head and his eyes on the ceiling, where there was a water stain shaped like nothing in particular." },
    { t: 'p', text: "“Go on, then,” he said. “You got a paper or something.”" },
    { t: 'p', text: "“A box. At five.”" },
    { t: 'p', text: "“Then go put something in it.”" },
    { t: 'if', cond: "f.cardAsk === 'asked'", then: [
      { t: 'p', text: "Wes had the door half open, and the cold of the back hall coming in round it, when Tack spoke again, still to the ceiling." },
      { t: 'p', text: "“You can ask again Christmas.”" },
      { t: 'p', text: "Wes stood with his hand on the knob. Then he said, “Okay,” the way he had said it in that room before, and went out, and shut the door, and did not lock it, because it was not that kind of door." }
    ], else: [
      { t: 'p', text: "Wes went out and shut the door behind him. He did not lock it. It was not that kind of door. Behind it the lamp stayed where Tack had turned it, a quarter inch off true, and the card stood in the dark beside the light." }
    ] }
  ],
  next: 'lowell_box'
});
