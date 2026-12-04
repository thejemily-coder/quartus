PART('tack_thu', {
  title: "The Route",
  location: "Phi Lambda Nu · the kitchen",
  time: 'Thu Dec 3, 2009 · 5:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Thursday was pledge dinner duty: thirty plates, thirty spoons, and a pot of Drew’s chili the size of a kettledrum, which Drew made every first Thursday of the month from a recipe he described as “a fixed-income instrument.” Teo was at the sink in an apron that said KISS THE TREASURER. Nobody had. Herman B lay under the table on principle, in case of beans." },
    { t: 'p', text: "The kitchen radio was on the country station. Dwight Yoakam was doing “Guitars, Cadillacs” at the speed of a man leaving town." },
    { t: 'p', text: "Tack had come in for coffee and stayed to dry. He took the big pot off the rack, the one they had boiled the brats in for the Bucket, and a dish towel, and began on it. Wes told him, low, at the stove, with his back to the sink. The SRSC steps at six-thirty. Halloran, jogging, pink in the face, a cummerbund tomorrow. *G asked me to tell you something.* Then the sentence, in the senator’s son’s vowels, the way Reid had done it. *It’s still good through Friday.* And what Wes had done with it." },
    { t: 'p', text: "Tack dried the same pot the whole time. He was thorough with it. By the end there was nothing left on it to dry." },
    { t: 'if', cond: "f.secondNo === 'sent'", then: [
      { t: 'p', text: "“You put it in the boyfriend’s mouth,” Tack said." },
      { t: 'p', text: "“Yes.”" },
      { t: 'p', text: "“He know what he’s carrying?”" },
      { t: 'p', text: "“No.”" },
      { t: 'p', text: "Tack hung the towel on the oven door and lined up the corners of it, slowly, which he did when he was choosing a sentence." },
      { t: 'p', text: "“Then you done to him what the other one done to him. Only yours was true.”" },
      { t: 'p', text: "He did not say whether that made it better. He picked up the next pot instead. “He’ll carry it,” he said. “Golden retrievers do.”" }
    ] },
    { t: 'if', cond: "f.secondNo === 'mailman'", then: [
      { t: 'p', text: "“You told the mailman to quit the route,” Tack said." },
      { t: 'p', text: "“Yes.”" },
      { t: 'p', text: "Tack set the pot on the rack, upside down, and looked at it." },
      { t: 'p', text: "“That’s decent. Don’t mistake it for an answer. Letter’s still coming, Catcher. You just sent the boy home.”" },
      { t: 'p', text: "Yoakam got to the part about the town and kept going. Tack flicked the towel over his shoulder." },
      { t: 'p', text: "“I’d have done the same,” he said. “Then I’d have laid awake.”" }
    ] },
    { t: 'if', cond: "f.secondNo === 'silent'", then: [
      { t: 'p', text: "Tack set the pot down on the counter, not on the rack, which meant he was not done with it." },
      { t: 'p', text: "“Man gives you a deadline, you answer it or you tell him it ain’t one. You don’t just stand there.”" },
      { t: 'p', text: "He held the towel out. Wes took it." },
      { t: 'p', text: "“You stood in a trophy room and said no,” Tack said. “I know you can do it. So what was this morning?”" },
      { t: 'p', text: "Wes looked at the towel. He had had eleven hours since the steps to find the answer, in two lectures and a lab and the walk to this kitchen, and he had not found it." },
      { t: 'p', text: "“I don’t know,” he said. “I don’t have it.”" },
      { t: 'p', text: "“Well,” said Tack. “Find it by tomorrow.” He picked the pot up again." }
    ] },
    { t: 'p', text: "Brick came through from the dining room with a stack of bowls to his chin, the LG a square in his back pocket, silent. He set the bowls down by the chili and did not leave." },
    { t: 'p', text: "“Nothing all week,” he said, to the chili. “Not a word off him since Tuesday before break.” He tapped the pocket once, as if the phone might have changed its mind. “I don’t like nothing.”" },
    { t: 'p', text: "Nobody did. Nobody said so. At the sink Teo turned off the water and dried his hands on KISS THE TREASURER. He had not been listening. He had his own reasons for everything, and this was one of them." },
    { t: 'p', text: "“Whatever it is,” Teo said, “eat first.”" }
  ],
  next: 'shore'
});
