// S6E03 saab — "Five Days" — TIER-1 ★ (DECISIONS S6E03-4b: Tuesday after Wells 3, the Saab, a kiss with Thursday still in it). Group A. sc 12, target 1,100.
// Tue Sep 14, 2010, 11:08 to 11:31 AM. The navy Saab, top up, the top deck of the garage on Fee Lane [I], nose to a concrete wall.
// m8 s6e03m8_after (first | her). Sets s6SaabTuesday on both. No stat effects. K10: ONE kiss, hers; she bites his lower lip at the end.
// "You kissed me back." is assigned to THIS scene (s6AngryKiss = back, real path). She does not say Reid's name in this car today.
// Habit: "I am on the desk tonight until midnight. If I call late, I shall be in the stairwell." (pays in reach, call at 12:22 AM).
// NEVER: a second kiss; her explaining the anger away; "cover", "Kendra", "Reid"; tears; music (she plays nothing).
PART('saab', {
  title: "Five Days",
  location: "Bloomington · the navy Saab, the top deck of the garage on Fee Lane",
  time: 'Tue Sep 14, 2010 · 11:08 AM',
  pov: 'wes',
  heat: 3,
  blocks: [
    { t: 'p', text: "She did not go past Tenth. She went through the light with both hands on the wheel, and he watched his corner go by on the right. She said nothing about it." },
    { t: 'p', text: "In the seminar room she had said to the whole table that she was going past Tenth. She had called him Kincaid four times in two and a half hours. She had looked at his hands once. Now she drove, and the radio was off, as it had been off in that car for ten days." },
    { t: 'p', text: "She turned in at the parking garage on Fee Lane and took the ramp. It went up three levels. The tires cried on the turns, and the daylight came and went through the slots in the wall. Then they were out on the top deck. There were four cars on it. The sun came straight down. She drove to the far end and put the Saab nose to a concrete wall with a yellow *4* stenciled on it. There was dust on the hood. Nobody in town had washed a car in a month." },
    { t: 'p', text: "It was not the service drive of the week before. He had half expected the service drive. She did not use a place twice." },
    { t: 'p', text: "She turned off the engine. Her hands stayed on the wheel afterward, at ten and two. She had on the gray sweater that he had seen for the first time at half past eight that morning, across a seminar table. The sleeves were pushed up." },
    { t: 'p', text: "“Five days,” she said. “I counted because I thought it would be less by now. It is not less.”" },
    { t: 'p', text: "She was looking at the wall." },
    { t: 'p', text: "“I’m not waiting for it to be,” he said." },
    { t: 'p', text: "She seemed not to have heard that. She let a moment pass." },
    { t: 'p', text: "“You kissed me back. On Thursday. I have been angry about that as well, and I cannot work out why, because I wanted you to.”" },
    { t: 'p', text: "She said it to the number on the wall. It was the voice she had used an hour before, at the table, on a paragraph that she thought was badly argued. She had given the paragraph more warmth." },
    { t: 'p', text: "He did not answer it. There was no question in it. She had found two things in herself that would not add up, and she had driven him up three ramps to show him the sum." },
    { t: 'p', text: "Then she turned in the seat. She put her hand flat on his chest first, the whole palm, with her arm straight. It looked like a hand holding somebody off. He stayed where he was." },
    { t: 'p', text: "The arm bent." },
    { t: 'p', text: "She came across the gearshift and kissed him. It was one kiss, and it was long. She did not break it to breathe; she breathed in it, through her nose, against his cheek. Her hand went from his chest up to his collar and closed there. He put his hand to her face. He put it round to the back of her neck, under her hair, where the gray wool stopped and her skin began, and he kept it there. That was everything his hands did. The handbrake was in his hip. The engine ticked as it cooled." },
    { t: 'p', text: "There was Thursday in it. She was not making anything up to him, and she was not being made up to. At the end she took his lower lip between her teeth and bit. She was not playing. It hurt, and she meant it to hurt, and then she let go." },
    { t: 'p', text: "She put her forehead against his jaw. It stayed there for one breath of hers, in and out. He felt the breath on his neck. Then she sat back in her own seat and put her hands on the wheel again." },
    { t: 'choice', id: 's6e03m8_after', style: 'dialogue', prompt: "The top deck. One kiss, and it is over. His lip is bleeding a little on the inside.", options: [
      { tag: 'Speak', text: "“I’m sorry it’s five days.”",
        fx: { flag: { s6SaabTuesday: true }, log: "Tue Sep 14. On the top deck of a parking garage she kissed me once and bit me. I said I was sorry it was five days." },
        blocks: [
          { t: 'p', text: "“I’m sorry it’s five days,” he said." },
          { t: 'p', text: "“I did not ask you to be sorry. I asked you to be here, and you are.”" },
          { t: 'p', text: "She said it to the windshield. It was not kind, and it was not meant to be. It was accurate, and he took it for what it was." }
        ] },
      { tag: 'Wait', text: "Say nothing. Let her have the next word.",
        fx: { flag: { s6SaabTuesday: true }, log: "Tue Sep 14. On the top deck of a parking garage she kissed me once and bit me. I waited for her to speak." },
        blocks: [
          { t: 'p', text: "He said nothing. He tasted a little blood, and he waited." },
          { t: 'p', text: "“I should like to stop,” she said to the windshield. “I do not seem to be able to do it by deciding.”" },
          { t: 'p', text: "He did not ask her which thing she meant. She had not put a noun in it. He thought that she had left it out on purpose, and that she knew he would notice." }
        ] }
    ] },
    { t: 'p', text: "They sat. The door of the stair tower opened, and a man came out with a briefcase. He found his car, and got into it, and drove it down the ramp. He did not look at the Saab. She watched him in the mirror the whole way. It was the first time she had looked in the mirror since she parked. On the service drive a week ago she had looked before she touched him. Today she had not looked at all. He did not know which of the two days to worry about." },
    { t: 'p', text: "She started the car. She backed out in one turn and went down the ramp as she had come up it, at the posted speed, out of the sun and into the slots of shade. On the second level she spoke in her ordinary voice." },
    { t: 'p', text: "“I am on the desk tonight until midnight. If I call late, I shall be in the stairwell.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "She was telling him where she would be. She had done it angry on Saturday, and she did it angry now, at twelve miles an hour, with her eyes on a painted arrow. Nothing she felt about him this week had kept her from telling him." },
    { t: 'p', text: "She let him out at Tenth and Fee, on the curb side, as anybody lets off a person who has been given a lift. There were people on the sidewalk with backpacks. She leaned an inch toward the open door." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "The door shut like a good suitcase. The Saab went up Tenth with its top up and its dust on, and it did not hurry." },
    { t: 'p', text: "He stood at the corner and found the place on the inside of his lip with his tongue. It was the same place as Saturday. He had been up since five. He had run with Isaiah, and sat through two and a half hours of seminar with her shoe against his for a page of it, and been bitten on the roof of a parking garage. It was not yet noon." }
  ],
  next: 'reach'
});
