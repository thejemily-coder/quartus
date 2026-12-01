PART('nobel_lounge', {
  title: "By Noon There Is a Story",
  location: "Briscoe Quad · the fourth-floor lounge",
  time: 'Fri Oct 9, 2009 · 10:55 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "By five to eleven nobody on Briscoe 4 had gone to class. Nobody had announced it. Nine o’clock had gone by, and then ten, and the people’s couch was full." },
    { t: 'p', text: "The television in its cage had the Rose Garden on it. The President stood in the sun with both hands on a lectern. He said he was surprised, and he said he was humbled. He said he did not take it as a recognition of his own accomplishments. His daughter had come in that morning to tell him he had won, he said, and to tell him it was also the dog’s birthday. The reporters on the lawn laughed. On the couch nobody did." },
    { t: 'p', text: "“Nine months,” Tanner said." },
    { t: 'p', text: "He had shaved. He had put on a collar, and combed his hair wet, and from the neck up he was a College Republican again. He was the only one standing. He kept his right hand in his pocket." },
    { t: 'p', text: "“Nine months in the job. Two wars. A general’s asked him for forty thousand more troops and he hasn’t answered the man. And they hand him the *peace* prize. For a *speech.*”" },
    { t: 'p', text: "“For several speeches,” Naveen said. “Cairo was a speech. Prague was a speech. That’s what the job is made of. Nobody has ever given a president a prize for typing.”" },
    { t: 'p', text: "It was the third time since breakfast. Each time it had come out louder. Naveen would ordinarily have enjoyed it. He was arguing now like a man bailing a boat, fast, with his eyes down, not checking whether any of it went over the side. Tanner was too loud for the room and did not seem to know how to get quieter. Nobody asked either of them to stop. The alternative was the television, or the hall." },
    { t: 'p', text: "“They *said* it’s for what they hope he does. They said that. It’s a medal for a hope.”" },
    { t: 'p', text: "“In my country, also,” Lincoln said, “you can receive a prize before the work. It is called a deposit.”" },
    { t: 'p', text: "Nobody laughed. He had not meant it as a joke. The notebook was on his knee, shut, and he wrote nothing in it." },
    { t: 'p', text: "Isaiah had the armchair, and the ball in his lap. He was not bouncing it. “Man got a prize for what he might do,” he said. “I’m trying to make a team for what I might do. I ain’t mad at him.”" },
    { t: 'p', text: "Tanner turned around. He needed somebody." },
    { t: 'p', text: "“Kincaid. History guy. Come on.”" },
    { t: 'p', text: "Wes was on the couch between Dani and Naveen. He was in the jeans. A navy sweatshirt was folded on his left knee. He had not said anything since ten." },
    { t: 'choice', id: 'e5m8_nobel', style: 'dialogue', prompt: "*“History guy. Come on.”*", options: [
      { text: "“It’s premature. You don’t hand out the medal at the first inning.”",
        fx: { stat: { 'wes.politics': 1, 'tanner.bond': 1 }, flag: { nobel: 'premature' } },
        blocks: [
          { t: 'p', text: "“It’s premature,” Wes said. “You don’t hand out the medal at the first inning.”" },
          { t: 'p', text: "“*Thank* you.”" },
          { t: 'p', text: "Tanner said it with his whole chest. It was too grateful. It was the gratitude of a man who has been handed a rope, and it had nothing to do with Oslo. Wes heard that, and so did Naveen, who let the point go." }
        ] },
      { text: "“They gave it for changing the temperature. That’s a real thing. Ask Europe.”",
        fx: { stat: { 'wes.politics': -1 }, flag: { nobel: 'temperature' } },
        blocks: [
          { t: 'p', text: "“They gave it for changing the temperature,” Wes said. “That’s a real thing. Ask Europe.”" },
          { t: 'p', text: "“Citation needed,” Naveen said." },
          { t: 'p', text: "He said it because it was the next line. Nobody enjoyed it, and he enjoyed it least. Tanner looked at Wes as if a door had been shut on him, mildly, by a friend." }
        ] },
      { text: "“Ask me in ten years. That’s the only honest answer anyone’s got.”",
        fx: { stat: { 'wes.want': 1 }, flag: { nobel: 'ten' } },
        blocks: [
          { t: 'p', text: "“Ask me in ten years,” Wes said. “That’s the only honest answer anyone’s got.”" },
          { t: 'p', text: "“That’s a teacher’s answer,” Isaiah said, to the ball." },
          { t: 'p', text: "“That is the deposit,” said Lincoln." },
          { t: 'p', text: "Tanner had wanted a side. He stood there with nothing to push against, and he looked back at the television, where a man was thanking people." }
        ] }
    ] },
    { t: 'p', text: "Naveen had the MacBook open on his knees. He had been reading from it since ten, between rounds, in the flat voice, as a man reads out scores from other cities." },
    { t: 'p', text: "“Renner’s wall,” he said. “‘Praying for u bro.’ The letter u. ‘Get well O.’ ‘Praying.’ ‘Praying.’ A girl from Batesville.” He stopped for a moment. “‘Your mom is on her way. She said to tell you she’s bringing the blue blanket.’”" },
    { t: 'p', text: "Nobody said anything about the blue blanket. Dani looked at the ceiling tiles. Teo, on the floor with his back against the couch, turned the euchre deck over in his hand and did not deal it." },
    { t: 'p', text: "“And the house.” Naveen turned the screen a few degrees, so that the couch could see it." },
    { t: 'phone', app: 'fb', owner: 'wes', items: [
      { kind: 'status', from: 'Zeta Chi', text: "Scary night. Thinking of our pledge brother Owen and his family.", time: 'Today at 10:40am' }
    ] },
    { t: 'p', text: "“Forty people like that,” Naveen said." },
    { t: 'p', text: "By eleven there was a version. It had no author. It was in the hall and in the bathroom, and a guy from the second floor had brought it up the stairs with him like a cold. Renner left the study table sober, about half past eleven. He kept going alone, in his room. His roommate was home sick in Seymour. He fell." },
    { t: 'p', text: "Tanner said it too." },
    { t: 'p', text: "“It was a scary night,” he said. “He left around eleven-thirty. He was sober. I guess he kept going on his own.” He said it to the television, where there were roses. He had not been asked." },
    { t: 'p', text: "They were the status’s words. They were also an officer’s words, from a quarter past seven, off a clipboard, in the same order." },
    { t: 'p', text: "Naveen had stopped reading aloud. Wes was beside him, and saw why." },
    { t: 'p', text: "Naveen had Juice’s profile open in another tab. *Photos of Jason* said twenty-three. He refreshed it, and it said twenty-one. Then nineteen. Each one was a photograph from Thursday: white shirts, green ties, a front door on Jordan, a flash going off in a hall. Wes counted, because he counted things. Eleven." },
    { t: 'p', text: "Juice was in the chair by the window with his own laptop. His glasses were on. His hair was perfect. He was not typing. He was clicking, and he had not looked at the television in some time." },
    { t: 'p', text: "Naveen looked across the lounge at him. He looked for two or three seconds. He did not say it. He did not spread rumors; he aggregated them. He brought the lid of the MacBook halfway down, and kept his hand on it." },
    { t: 'p', text: "*Alone, in his room.*" },
    { t: 'p', text: "Wes had been on that landing. The boy had not been in his room. He had been on a stairwell floor, on his side, with the top knee bent and the chin tipped and a stranger’s sweatshirt under his head. Someone had laid him out with care. There was no someone in the version. It had one person in it." },
    { t: 'p', text: "His thumb had been turning a bottle cap over in his pocket since ten o’clock. It stopped. So did the rest of him." },
    { t: 'p', text: "Dani felt the couch change. She did not look at him, and she did not say his name. She put her hand flat on his knee, on the jeans and on what was on them, and she left it there like a paperweight." },
    { t: 'set', fx: { stat: { 'wes.temper': 1 } } },
    { t: 'p', text: "Nothing else happened. There was nobody in the room to be angry at. That was the trouble with it." },
    { t: 'if', cond: "f.sixAM !== 'caroline'", then: [
      { t: 'p', text: "There had been one thing on his phone since 9:12. It had not begun with the word *Correction.* He had answered it; those were the terms." },
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
        { from: 'CORRECTIONS DESK', text: "This is not a correction. Were you the one who found him? That is a direct question, and you answer those.", time: 'Fri 9:12 AM' },
        { from: 'wes', text: "Yes.", time: 'Fri 9:13 AM' }
      ] },
      { t: 'p', text: "Nothing had come back. At 11:20 the phone went against his leg, under Dani’s hand." }
    ], else: [
      { t: 'p', text: "*I’ll find you before noon,* she had said, at six, and nothing since. At 11:20 the phone went against his leg, under Dani’s hand." }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "The Briscoe lot. Your car. Fifteen minutes. This is a request.", time: 'Fri 11:20 AM' }
    ] }
  ],
  next: 'lot_record'
});
