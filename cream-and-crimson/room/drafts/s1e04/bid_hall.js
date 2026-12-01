PART('bid_hall', {
  title: "By Hand",
  location: "Briscoe Quad · the fourth-floor hallway",
  time: "Mon Oct 5, 2009 · 5:35 PM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "From first knock to last envelope, the fourth floor of Briscoe split in six minutes, and Naveen got all of it on a Flip camera, walking backward like a man filming a wedding he did not approve of." },
    { t: 'p', text: "“For the record,” he said, to nobody, and pressed the red button." },
    { t: 'p', text: "“Party in the U.S.A.” was coming out of Sully’s room, because it was always coming out of Sully’s room." },
    { t: 'p', text: "Colin Ambrose came up the north stairs first, in the tweed, with a bicycle clip on one trouser leg. Brick had driven him; the Raleigh had a flat; he had worn the clip anyway, as a statement of intent. The envelopes were plainly the History Department’s, with Ballantine Hall struck out in ballpoint. He knocked on Wes’s door like a process server." },
    { t: 'p', text: "“Mr. Kincaid. The gentlemen of Phi Lambda Nu, having deliberated at tedious length, request the pleasure.”" },
    { t: 'p', text: "Inside the envelope was an index card in Colin’s hand. *Res angusta domi.* Under it, smaller: *Footnote: bring the dog a tie.*" },
    { t: 'p', text: "“Juvenal,” said Colin. “Look it up. It’s about us.”" },
    { t: 'p', text: "Wes held it by the edges. Most things he had been handed in his life had come with his father’s name already on them. This one he had argued for, in a basement, standing up. He had nothing to say, and Colin, who could see that, was already at the next door." },
    { t: 'p', text: "Sully opened his in a towel. He read the card. He didn’t make a joke. He sat down on the hall carpet, in the towel, with the bad leg out straight, and said “Oh,” and looked up at Wes with his whole face undone." },
    { t: 'p', text: "“I had a team once, Carmel.”" },
    { t: 'p', text: "Miley went on through the door behind him. Then the joke arrived, late, the way his laughs had arrived all month." },
    { t: 'p', text: "“Second time I been asked to join something in a towel. First one was an Applebee’s. Different kind of rush.”" },
    { t: 'p', text: "It was terrible. Everyone in the hall was grateful for it." },
    { t: 'p', text: "Reid Halloran was working the hall clockwise with the shoebox, at his very best. He had waited on the landing for five-thirty because five-thirty was the hour, and now he moved down the doors like a man hosting a party in somebody else’s house and making them glad of it. He stepped over Sully’s leg. “Sullivan, you magnificent disaster. Congratulations.” To Colin, passing: “Ambrose. You *walked?*” “I was driven. Under protest.” “Isn’t that your motto?” Even Colin smiled." },
    { t: 'p', text: "Juice took a hunter-green envelope with a gold boar on the flap and began, immediately, to do the expected value out loud. “Okay, so, rush is sunk cost, dues are a fixed cost, the network is a—”" },
    { t: 'p', text: "Reid put a hand on top of his head. Not the hair; above it, respectfully. “Jason. Yes or yes.”" },
    { t: 'p', text: "“…Yes.”" },
    { t: 'p', text: "Tanner was already in his doorway, behind Sully, in the blazer, as if he had known the hour to the minute. Reid gave him the envelope and then his hand." },
    { t: 'p', text: "“Welcome to the family, big man.”" },
    { t: 'p', text: "Tanner shook like a man at a Lincoln Day dinner: two pumps, eye contact, the elbow. Wes watched him not look down the hall at the rest of them. The hall was not long. It took some doing." },
    { t: 'p', text: "Juice came out holding the envelope like a test he had aced, and leaned in at Wes’s shoulder." },
    { t: 'p', text: "“Renner got one too. Third floor, the laundry kid. His dad was a Zeta. And Mahler, obviously.”" },
    { t: 'p', text: "He heard the name go out of his mouth. His eyes went, for no reason he could have given, to Wes’s hands." },
    { t: 'p', text: "“…Sorry,” he said. “I don’t know why sorry.” He went back inside to call his mother." },
    { t: 'if', cond: "f.teo === 'plan'", then: [
      { t: 'p', text: "Colin knocked on the same door a minute later, for the other bed. “Mr. Villarreal. The treasurer informs me you are the first man in a decade to read the fine print. The chair is alarmed and delighted.”" },
      { t: 'p', text: "Teo took the card like a summons and read all of it, both sides, and the envelope. Then he nodded once, as though the terms were acceptable." }
    ], else: [
      { t: 'if', cond: "f.teo === 'jim'", then: [
        { t: 'p', text: "Colin knocked on the same door a minute later, for the other bed, and handed Teo a card. He looked puzzled and pleased, a man who had found a twenty in a library book. “An alumnus has taken an interest in the pledge fund. Anonymously. One doesn’t ask. The chair has declined to remember your earlier remarks.”" },
        { t: 'p', text: "Teo read it. It was a long beat. “Huh,” he said." },
        { t: 'p', text: "He looked at Wes. Wes looked at the carpet as if there would be a quiz on it. Teo knew; Wes could feel him know. He decided to let it be a card." }
      ], else: [
        { t: 'p', text: "Colin knocked on the same door a minute later anyway, empty-handed. Teo opened it with a fork in his hand." },
        { t: 'p', text: "“I’ve come to say the porch is open,” said Colin. “That isn’t a card. It’s a fact.”" },
        { t: 'p', text: "“I know.”" },
        { t: 'p', text: "“Good.”" }
      ] }
    ] },
    { t: 'p', text: "Isaiah was in their own doorway with a ball on his hip, watching a floor become two houses and a few leftovers. He was sunny about it, and a little outside it, the way you are outside a thing you never had the money or the hours to want." },
    { t: 'p', text: "“Look at y’all,” he said. “Getting drafted.”" },
    { t: 'if', cond: "f['isaiah.heart'] === 'secret'", then: [
      { t: 'p', text: "He bumped Wes with the ball, on the arm. “Go on, then. Get the dog his tie. Five-fifteen don’t move.”" }
    ], else: [
      { t: 'if', cond: "f['isaiah.heart'] === 'jim'", then: [
        { t: 'p', text: "To Wes: “Congratulations, Wes,” with every letter in it, the way you say it to a man at church you have decided to be decent to. Wes would have taken loud." }
      ], else: [
        { t: 'if', cond: "f['isaiah.heart'] === 'trainer'", then: [
          { t: 'p', text: "He said it to the hall, not to Wes. He looked at the card in Wes’s hand as if it were the kind of note that ends things, and went back inside." }
        ], else: [
          { t: 'p', text: "He spun the ball on one finger. “Rebounder’s a frat boy. Five-fifteen still five-fifteen?” “Still.” “Then I don’t care what color.”" }
        ] }
      ] }
    ] },
    { t: 'p', text: "Naveen turned the camera toward the last door. It had a *Prison Break* poster on it. It was shut, and somebody behind it had been counting envelopes." },
    { t: 'if', cond: "f.lincoln === 'conditional'", then: [
      { t: 'goto', scene: 'bid_lincoln_in' }
    ] },
    { t: 'goto', scene: 'bid_lincoln_out' }
  ]
});
