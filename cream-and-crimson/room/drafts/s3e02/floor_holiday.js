// S3E02 floor_holiday. S3 caps: romance 30, others 20. lincoln.bond +1 on 'second' only (13 -> 14; cap 20). Flag: lincExchange.
// The holiday is "no classes" and nothing else. Lincoln is not a brother and nobody says he is. Juice guesses; he knows nothing.
// No clipboard, no porch, no Hutch. The whiteboard count is strokes, not dollars. No player named.
PART('floor_holiday', {
  title: "A Motion",
  location: "Briscoe Quad · 4 North, the lounge",
  time: 'Mon Jan 18, 2010 · 11:20 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He slept four hours and woke up hungry, in a room with the blind down and nobody in the other bed. There was noise down the hall. It was the noise a floor makes when nobody on it has anywhere to be." },
    { t: 'p', text: "The lounge had everybody in it. That did not happen on a Monday. Naveen was on the arm of the couch with the MacBook open on his knees. Juice was asleep in the orange chair with his mouth open and a Zeta pledge pin on his sweatshirt, a little crooked, as if he had pinned it on in a car. The Jimmy Buffett door had sent both its men, in Colts jerseys, and they were arguing about a defense with a boy from the south hall who agreed with them." },
    { t: 'p', text: "Sully was on the ottoman. He was asleep sitting up, with his back against nothing, like a man on a train. He had his one good white shirt on, and a pin on the pocket of it. That was twenty-one days and one pin. Nobody was going near him." },
    { t: 'p', text: "Teo stood at the vending machine in the far doorway with his clipboard. The machine had kept a dollar of his on Thursday and given him nothing for it, and he was writing that down. HELD, the column said. He had not yet had cause to use the other column." },
    { t: 'p', text: "Tanner was on the floor in front of the set with the cracked black controller. He held a second one up over his shoulder without turning round." },
    { t: 'p', text: "“Mine. You’re on mine.”" },
    { t: 'p', text: "Wes took it and sat down on the carpet. He was shot at once, from behind, by a child in Ohio." },
    { t: 'p', text: "“Mr. Kincaid.”" },
    { t: 'p', text: "Lincoln was standing over him in a necktie. There were no classes and he had on a necktie. He held two sheets of paper, stapled at the corner, squared to his chest." },
    { t: 'p', text: "“I have spent the weekend on a question,” Lincoln said. “I have three sources. Mr. Villarreal, who attended one. The internet, which is not reliable. And first principles.”" },
    { t: 'p', text: "“What’s the question?”" },
    { t: 'p', text: "“What is an exchange.”" },
    { t: 'p', text: "He turned the top sheet round. It was typed. Across the head of it, in capitals, with a line ruled under them, it said **MOTION: THAT 4 NORTH HOLD AN EXCHANGE.**" },
    { t: 'p', text: "Wes put the controller down. On the screen somebody stood on his body and was rude about it." },
    { t: 'p', text: "“Section one. Definitions.” Lincoln read from it, though he plainly had it by heart. “‘An Exchange: a regulated encounter between two residential bodies of comparable standing, with snacks.’ ‘A residential body: a floor, a house, or a wing, having a door and a name.’ ‘Snacks: food that is not a meal and does not claim to be.’”" },
    { t: 'p', text: "“That’s pretty good.”" },
    { t: 'p', text: "“It is very good. Section two is the budget.” He turned the page. There was a table on it, with ruled columns. “It is in rice. Two cups, dry, for each ten persons attending. One cooker in service. One held in reserve. I have two. This is the first time it has been an advantage.”" },
    { t: 'p', text: "“Who are we exchanging with?”" },
    { t: 'p', text: "“The counterpart floor is to be determined in committee.”" },
    { t: 'p', text: "“Who’s on the committee?”" },
    { t: 'p', text: "“I am the committee.” He said it without vanity, as a matter of staffing. “In my country this would require a ministry. Here I am told it requires a table and a dog. We have a table.”" },
    { t: 'p', text: "They both looked at the table. It was the lounge’s only one. It had a pizza box on it from some earlier administration, and one leg was shorter than the others and stood on a folded *Indiana Daily Student.*" },
    { t: 'p', text: "“Mr. Villarreal’s account was thorough,” Lincoln said. “I am informed that there was a game with cups, and that the home side lost it seven times consecutively. I have not budgeted for that. I am told it was one man.”" },
    { t: 'p', text: "At the vending machine Teo wrote something down, and did not look round." },
    { t: 'p', text: "“It was one man,” Wes said." },
    { t: 'p', text: "“Then he should not sit on the committee.” Lincoln turned to the bottom of the second page and held it out, with a pen laid across it. Under his own signature there was a ruled line, and under the line, in small capitals, **SECONDED BY.** “It goes before the floor on Thursday the twenty-eighth. A motion without a second is a letter to oneself. I have written enough of those.”" },
    { t: 'choice', id: 'e2m11_motion', style: 'dialogue', prompt: "*A line for a second. He has left room for a middle initial.*", options: [
      { tag: 'Loyal', text: "Second it.",
        fx: { stat: { 'lincoln.bond': 1 }, flag: { lincExchange: 'second' }, log: "Seconded the motion." },
        blocks: [
          { t: 'p', text: "He took the pen and signed on the line. *W. J. Kincaid.* He had last signed anything of Lincoln’s as a debtor, on Tuesday, for rice. This was a promotion." },
          { t: 'p', text: "“Seconded.”" },
          { t: 'p', text: "Lincoln took the page back and looked at the signature for some time. Then he looked round the lounge, at a boy asleep in a chair, and a boy asleep on an ottoman, and two men in jerseys who had not heard a word." },
          { t: 'p', text: "“The motion carries,” he said. “I am the quorum.”" },
          { t: 'p', text: "He blew on the ink." }
        ] },
      { tag: 'Dry', text: "“Move to amend. Strike ‘regulated.’”",
        fx: { flag: { lincExchange: 'amend' }, log: "Amended the motion." },
        blocks: [
          { t: 'p', text: "“Move to amend. Strike ‘regulated.’”" },
          { t: 'p', text: "Lincoln drew the page back an inch toward his necktie." },
          { t: 'p', text: "“It is the best word in it.”" },
          { t: 'p', text: "“Strike it.”" },
          { t: 'p', text: "“An encounter that is not regulated is a hallway, Mr. Kincaid. We have a hallway. I did not need two pages for a hallway.”" },
          { t: 'p', text: "“Strike it anyway.”" },
          { t: 'p', text: "Lincoln looked at the word. He uncapped the pen and laid a ruler under the line, and put one stroke through it, very straight. He initialed the margin. He looked ten years older." },
          { t: 'p', text: "“…It is struck. Under protest.” He wrote for a moment on the back of the page. “The protest is in the minutes.”" }
        ] },
      { tag: 'Plain', text: "“Table it.”",
        fx: { flag: { lincExchange: 'table' }, log: "Tabled the motion." },
        blocks: [
          { t: 'p', text: "“Table it. Till there’s a floor to ask.”" },
          { t: 'p', text: "Lincoln did not take the page back at once. He considered the procedure. Wes could see him finding it sound, and disliking that." },
          { t: 'p', text: "“Tabled is not dead,” Lincoln said." },
          { t: 'p', text: "“No.”" },
          { t: 'p', text: "“I have read that somewhere.”" },
          { t: 'p', text: "He had. It was on a laminated card, and the card was in the inside pocket of a coat down the hall, and the word on it was a different one. Neither of them brought that up. Lincoln squared the two sheets and laid them on the table, on top of the pizza box, face up, where a tabled thing went." }
        ] }
    ] },
    { t: 'p', text: "In the orange chair Juice had got one eye open. It took him a while to find Wes with it." },
    { t: 'p', text: "“Dude.” He did not lift his head. “Your name was on our door Friday. Like *on the list.* Under Halloran’s people.”" },
    { t: 'p', text: "“I heard.”" },
    { t: 'p', text: "“You didn’t come.”" },
    { t: 'p', text: "“I was busy.”" },
    { t: 'p', text: "Juice looked at him with the one eye. He looked at the hair, which had been slept on twice, and at the general condition of a man on a carpet at noon." },
    { t: 'p', text: "“…Yeah, you were.”" },
    { t: 'p', text: "He did not know anything. He was guessing. He had sold things to this floor since August and it had made him a fair hand at faces. He shut the eye and went back to sleep with the pin crooked on his chest." },
    { t: 'p', text: "On the arm of the couch Naveen typed one line. He read it over. Then he closed the laptop and put both hands on the lid." },
    { t: 'card', kind: 'time', text: "12:40 PM" },
    { t: 'p', text: "Isaiah came in at twenty to one in slides and a gray practice shirt, carrying a training-room bag of ice. He sat down at the end of the couch and put his right foot up on the short-legged table, and the ice on the foot, and the table took it." },
    { t: 'if', cond: "f.secondDate === 'rink'", then: [
      { t: 'p', text: "“Overtime. We won. I sat. Closely.” He counted them off on one hand and had a finger over. He looked at it, and then at Wes. “Skating.”" },
      { t: 'p', text: "It was not a question. It was a verdict, and he had slept on it, and it had not changed." },
      { t: 'p', text: "“I fell down,” Wes said. “If that helps.”" },
      { t: 'p', text: "“It helps some.”" }
    ], else: [
      { t: 'p', text: "“You were sitting next to a girl who was coaching,” Isaiah said. “Yesterday. I could hear her from the *bench.* There’s eleven men and a trainer between me and the floor and I could hear her.”" },
      { t: 'p', text: "“She plays church league.”" },
      { t: 'p', text: "“I didn’t ask where she plays.” He moved the ice a quarter turn. He was speaking as a professional now, and a professional was fair. “She was right about the charge.”" },
      { t: 'p', text: "“I’ll tell her.”" },
      { t: 'p', text: "“Don’t tell her. She knows.”" }
    ] },
    { t: 'p', text: "The Colts were in the room all afternoon. Nobody had invited them. The state had made up its mind on Saturday night, twenty to three, and now a floor of boys who had never agreed on a pizza agreed on this. The jerseys held the couch. A flag had gone up in a window on the south hall, and somebody’s mother had mailed blue-and-white cookies, which were going round in a shirt box." },
    { t: 'p', text: "The whiteboard was still Lincoln’s. The number stood across the top in his capitals, and under it the column headed **4 NORTH** had thirty-one strokes in it. Nobody had wiped one. Below the column, where there was room, Teo had ruled a bracket in green with a yardstick. It had four teams on the outside and two lines in the middle. He had filled in one of the lines already. It said INDIANAPOLIS, and there was nothing provisional about the handwriting." },
    { t: 'p', text: "“The Jets are on Sunday,” one of the jerseys said." },
    { t: 'p', text: "“I know when the Jets are,” Teo said. “I left them a line.”" },
    { t: 'p', text: "Wes ate two of the cookies and played badly for Tanner. He was shot from behind by the same child, several times. Tanner said he had never seen a man so happy to be dead." },
    { t: 'p', text: "A little before half past one, Sully woke. He did not open his eyes. His right hand came up off his knee and went to the pocket of the shirt, and found the pin there with two fingers. It stayed on it a moment." },
    { t: 'p', text: "Then the hand went back to the knee, and he was asleep again, sitting up." },
    { t: 'set', fx: { log: "A motion for an exchange." } }
  ],
  next: 'dani_monday'
});
