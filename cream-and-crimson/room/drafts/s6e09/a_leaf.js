// S6E09 a_leaf — "A Leaf" (Group D). sc 14, target ~1,350 (REV-6: -150).
// FRI Oct 22, 2010, 6:20-9:10 PM. Lambda Nu: the kitchen and the long table; the TV room; the porch.
// The actual leaf (basement; a different color of wood). Piper at 6:30, front door, a store-bought apple pie (Nana Lou's sugar cream is Saturday's).
// TEO'S LAW enforced ONCE: Dell, "So when Whitlock--", the pot. Piper registers that a sentence was killed, not which; one flick (NOT the mid step; REV-5: she notices nothing about W&C).
// Piper at the table: a race call of Sully's second helping; a real question to Lincoln (the new fast train at home; no figures); she and Teo agree Rhett is wrong (chess pie). teo.bond +1 (< 30).
// POLITICS: the second Coats-Ellsworth debate, Fort Wayne, on the kitchen radio; Coats up "double digits" (no figure, no debate quote). m11 s6e09m11_senate (numbers | debate) -> s6e9Senate.
//   Lincoln (consistent with his ledger "weather" line, not repeating it): he cannot vote, so the argument is what he is given. Piper's arm-wrestling line; Drew: "Tuesdays."
// Teddy 7:15, Ellen's phone, verbatim: *Is PIPER the Witness. Clarify. —T.* / *No.* / *Noted. —T.* (Teddy's "Witness" = Caroline, per the ledger.) Wes shows no one.
// TV room: ALCS Game 6 starting (the Rangers one win from their first pennant; the game ends after this scene, so no score). Piper sits in the middle of the couch, not on the arm; Naveen looks at the arm.
// Porch: "Your house is nice to me in a way that's had a meeting." / "It had a meeting." / "About what?" / the true, incomplete answer / "Rookie hazing. In reverse." A kiss on the porch.
// Effects: s6LeafDinner; s6e9Senate; teo.bond +1. No poll figure. No friends joke completed in her hearing.
PART('a_leaf', {
  title: "A Leaf",
  location: "Lambda Nu · the long table, the TV room, the porch",
  time: 'Fri Oct 22, 2010 · 6:20 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Teo had found it in the basement, behind the Christmas boxes, back by the furnace, wrapped in a moving blanket and a 1997 *Indianapolis Star*. It was an actual leaf. It had been made for the table a long time ago, and the table had been left out in the light ever since and the leaf had not, so that it was a full shade darker than the rest of the wood, a long brown stripe down the middle like a part in somebody’s hair." },
    { t: 'p', text: "He and Sully pulled the table apart at twenty past six and dropped it in. It fit. Teo ran his palm down the seam both ways and said nothing, which from Teo was a speech." },
    { t: 'p', text: "Piper came in the front door at six-thirty with a pie in a plastic dome." },
    { t: 'p', text: "“Kroger,” she announced, before anybody could be polite about it. “Apple. My grandmother says you don’t walk into somebody’s house with nothing, and you don’t walk in with a lie in a pie tin.” She handed it to Teo. “So this is the truth. It cost six ninety-nine.”" },
    { t: 'p', text: "The house rose to her. That was the only way to describe it. Fourteen men found chairs and pledges found more chairs, and Lincoln took her jacket before she had decided to take it off, and she was put in the middle of the long side with her elbows on the dark stripe of the leaf." },
    { t: 'p', text: "The law held. It held through the potatoes and the first pass of the chicken, with the whole table minding its own mouth. Then Dell, reaching for the rolls, got comfortable." },
    { t: 'p', text: "“So when Whitlock—”" },
    { t: 'p', text: "Teo set the cast-iron pot down in front of him. He did it hard enough that the plates jumped." },
    { t: 'p', text: "“—sees this pot,” Dell went on, without a seam, looking at the pot, “she’s going to want to know where we got it. Because it’s a great pot. Is it new? It looks new.”" },
    { t: 'p', text: "“It’s older than you,” said Teo." },
    { t: 'p', text: "Piper’s eyes went from Dell to Teo and back, once, quick, the way they went to a scoring tower. She could tell a sentence had been killed. She could not tell which one, or what had been in it. Then she was looking at the pot too, and she said it was a very good pot, and asked whether it had a name, and Dell said it was called Darlene, and the table moved on." },
    { t: 'p', text: "She was good at a table. She was good at it in her own way, which was fast and loud and on the side of whoever was losing. When Sully stood up for a second helping she called it, under her breath at first and then not: “And Sullivan’s out of the pits, he’s on the cold tires, he’s got the line on the inside, he’s going for the drumstick—he’s gone *low*—oh, he takes the *thigh*, he takes the thigh, folks, nobody saw that coming—”" },
    { t: 'p', text: "Sully sat down with the thigh to applause, red to the ears and pleased." },
    { t: 'p', text: "She asked Lincoln what the fastest thing he had ever been in was, and meant it. He told her: a new train at home, which had opened after he left, and which his mother had ridden once and called him from to say she could not feel it moving. Piper listened to all of it with her chin on her hand. “Could you feel the corners?” she asked, and he said that he had never been on it, and she said, “Then that’s your first trip home,” and he looked at her as if she had given him a ruling." },
    { t: 'p', text: "Rhett, at the head of the table in a cardigan he called a smoking jacket, said that sugar cream pie was only a chess pie that had lost its nerve." },
    { t: 'p', text: "“No,” said Teo and Piper, at the same time." },
    { t: 'p', text: "“A chess pie’s got eggs,” Teo said. “Cornmeal, some of them.”" },
    { t: 'p', text: "“Sugar cream’s got nothing to hide behind,” said Piper. “That’s the whole point of it.”" },
    { t: 'p', text: "They looked at each other down the table. Teo nodded, slowly, the way a man nods at a second opinion that agrees with his own. Rhett raised his glass to the two of them and said that he had never been so happy to be outvoted by the kitchen." },
    { t: 'if', cond: "(s['teo.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'teo.bond': 1 } } } ] },
    { t: 'p', text: "Somebody had the radio on the windowsill going low. It was the Senate debate, the second one, up in Fort Wayne. Coats was ahead by double digits and sounded like a man who knew it, and Ellsworth sounded like a man who had been told and was not going to act like it." },
    { t: 'choice', id: 's6e09m11_senate', style: 'dialogue', prompt: "The debate, on the windowsill.", options: [
      { tag: 'The numbers', text: "“That far apart, it’s not a race.”",
        fx: { flag: { s6e9Senate: 'numbers' }, log: "Fri Oct 22, the long table. The Senate debate on the radio. I said a race that far apart isn't a race. Gabe disagreed." },
        blocks: [
          { t: 'p', text: "“That far apart, it’s not a race,” Wes said. “It’s a parade.”" },
          { t: 'p', text: "“That’s what people say,” said Gabe, “right before they don’t vote. Then it’s a parade because they said so. It’s a self-fulfilling speech act.” He seemed pleased to have found a use for the term." }
        ] },
      { tag: 'The debate', text: "“I want to hear him make the case anyway.”",
        fx: { flag: { s6e9Senate: 'debate' }, log: "Fri Oct 22, the long table. The Senate debate on the radio. I wanted to hear Ellsworth make the case anyway." },
        blocks: [
          { t: 'p', text: "“Turn it up,” Wes said. “I want to hear Ellsworth make the case anyway.”" },
          { t: 'p', text: "“Why?” said Juice. “He’s down.”" },
          { t: 'p', text: "“Because he’s down. Anybody can make it when they’re up.”" }
        ] }
    ] },
    { t: 'p', text: "Lincoln had been listening with his fork still. “I cannot vote in this country,” he said. “I find that I care more for the debates because of it. A man who cannot vote is only given the argument. So I should like it to be a good one.”" },
    { t: 'p', text: "The table was quiet a second over that." },
    { t: 'p', text: "Piper looked around at all of them. “Is this what you guys do? I thought it’d be more arm-wrestling.”" },
    { t: 'p', text: "“Tuesdays,” said Drew." },
    { t: 'card', kind: 'time', text: "7:15 PM" },
    { t: 'p', text: "His phone went in his pocket. Carmel. It was his mother’s phone, and it was not his mother." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
      { from: 'mom', text: "Is PIPER the Witness. Clarify. —T.", time: 'Fri 7:15 PM' },
      { from: 'wes', text: "No.", time: 'Fri 7:16 PM' },
      { from: 'mom', text: "Noted. —T.", time: 'Fri 7:16 PM' }
    ] },
    { t: 'p', text: "The Witness had been a name in Teddy’s mouth since the Fourth of July weekend, and it had only ever belonged to one person, and Wes typed the two letters with that person nowhere near this table. He put the phone face down. He did not show it to anybody." },
    { t: 'p', text: "Piper had not read it. She had seen the sign-off, because it sat on a line by itself. “Who’s T?”" },
    { t: 'p', text: "“My brother. He’s twelve. He keeps files.”" },
    { t: 'p', text: "“On who?”" },
    { t: 'p', text: "“Everyone,” Wes said. “You have one now.”" },
    { t: 'p', text: "She looked delighted. “What’s in it?”" },
    { t: 'p', text: "“A question. You passed.”" },
    { t: 'card', kind: 'time', text: "8:20 PM · the TV room" },
    { t: 'p', text: "After dinner Sully and Juice had the ball game on: Texas at New York, Game Six, the Rangers one win from the first pennant they had ever had. “Texas,” said Sully, with feeling. “In a World Series.” Juice said it was the second inning and Sully should calm down." },
    { t: 'p', text: "Piper came in with a slice of her own pie on a paper plate and sat on the couch. She sat in the middle of it, between Sully and the cushion with the broken spring, and put her feet up on the coffee table. Nobody had told her about the arm. She simply did not sit there." },
    { t: 'p', text: "Naveen saw that. He looked at the arm of the couch, and then at nobody, and then at the television." },
    { t: 'card', kind: 'time', text: "9:10 PM · the porch" },
    { t: 'p', text: "She was not staying. They were leaving at seven, and she wanted her own bed and her own alarm, and she said so on the porch with her keys already in her hand." },
    { t: 'p', text: "“Your house is nice to me,” she said, “in a way that’s had a meeting.”" },
    { t: 'p', text: "“It had a meeting.”" },
    { t: 'p', text: "“About what?”" },
    { t: 'p', text: "He did not lie to her. He had promised her that on a fire escape, and it was the one thing he had promised." },
    { t: 'p', text: "“About not making jokes about me in front of you,” he said." },
    { t: 'p', text: "It was true. It was not all of it. That was the whole question, this fall, and he stood on the porch inside it." },
    { t: 'p', text: "Piper took it as the whole of it, and laughed. “Rookie hazing,” she said. “In reverse. They’re hazing *themselves.*” She went up on her toes. “That’s very sweet. Tell them I said it was sweet. No, don’t, they’ll get worse.”" },
    { t: 'p', text: "She kissed him on the top step, under the porch light, in front of God and Dell, who was in the front window with the clicker and made no effort to look away. It was allowed. It was a thing the house could see. She went down the walk with the empty pie dome under her arm and the keys going, and he stood on the step and watched her to the curb." },
    { t: 'set', fx: { flag: { s6LeafDinner: true } } }
  ],
  next: 'the_garage'
});
