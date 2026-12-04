PART('shore', {
  title: "The Situation",
  location: "Briscoe Quad · the 4 North lounge",
  time: 'Thu Dec 3, 2009 · 10:04 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "At four minutes past ten on Thursday the lounge television was on MTV. That had taken a vote. The lounge had never before agreed on a channel that was not a game, and it had agreed on this one because Naveen had read the floor a press release in a newscaster voice, and because it was dead week in four days and nobody could face a book." },
    { t: 'p', text: "The show was about a house at a beach in New Jersey. Eight strangers were being moved into it. One of them did not appear to own a shirt that stayed down." },
    { t: 'p', text: "The couch had Juice, Teo and Naveen on it, in that order. Juice had his glasses off, which he did for parties. He had been transfixed since the first shot of the telephone, which was shaped like a duck." },
    { t: 'p', text: "“This is it,” Juice said. “This is the American college movie. They moved it to a beach and removed the college.”" },
    { t: 'p', text: "Teo had his arms folded over Derrick Rose and the crucifix. He was appalled, and he was not going anywhere. “Somebody’s mother is watching this,” he said. “Right now. Somebody’s mother is sitting in a kitchen.”" },
    { t: 'p', text: "Naveen had the MacBook open on his knees and was typing without looking down. “I’m not blogging it. I’m aggregating my reactions.”" },
    { t: 'p', text: "Isaiah lay on the carpet in a sweatsuit with an ice pack on his chest. Nothing under it was sore. He was resting his heart under orders, and the ice pack was so he would remember. Wes had the armchair. Lincoln had a folding chair, a necktie, and the notebook that said AMERICAN ROOMMATE QUESTIONS, open to a clean page." },
    { t: 'if', cond: "f.sullyWalk === 'waited'", then: [
      { t: 'p', text: "Sully was in his spot on the arm of the couch, under the Bears blanket, pale, upright, and there. He had folded the pamphlet into a fan. He fanned Teo with it whenever the hot tub came on." }
    ], else: [
      { t: 'p', text: "Sully’s spot was the arm of the couch, and it was empty. Teo had put the Bears blanket on it, folded, to hold it. Nobody had sat on the blanket. Nobody had mentioned the blanket." }
    ] },
    { t: 'p', text: "On the screen the one without the shirt introduced himself. He did it by nickname. He explained that the nickname was also his stomach." },
    { t: 'p', text: "Lincoln’s pen stopped." },
    { t: 'p', text: "“What is the situation?”" },
    { t: 'p', text: "“That’s his name,” said Juice." },
    { t: 'p', text: "“It is not a name. It is a condition.” Lincoln looked along the couch and found no help on it. He turned to the armchair. “Wes. Brother. Why is he called this?”" },
    { t: 'choice', id: 'e1m4_shore', style: 'dialogue', prompt: "*Lincoln’s pen is waiting. The floor is looking at you, because you are the one who explains America to him.*", options: [
      { tag: 'Literal', text: "“It’s his abs. The abs are the situation.”",
        fx: { flag: { shore: 'abs' }, log: "Explained a nickname to Lincoln." },
        blocks: [
          { t: 'p', text: "“It’s his abs,” Wes said. “The abs are the situation.”" },
          { t: 'p', text: "Lincoln wrote it down. He underlined *abs.* “So it is a title. Like ‘Ambassador.’”" },
          { t: 'p', text: "“Exactly like that.”" },
          { t: 'p', text: "“LAUGH,” Lincoln said, scoring himself, and nobody argued, because Isaiah was laughing with the ice pack sliding off him." }
        ] },
      { tag: 'Dry', text: "“Nobody knows. That’s the situation.”",
        fx: { flag: { shore: 'dry' }, log: "Explained a nickname to Lincoln." },
        blocks: [
          { t: 'p', text: "“Nobody knows,” Wes said. “That’s the situation.”" },
          { t: 'p', text: "Teo laughed. It was against his will, through his nose, and he looked annoyed about it afterward." },
          { t: 'p', text: "“STRONG AUDIENCE,” said Lincoln, and wrote the sentence out in full, with a box around it. “I will use this structure.”" }
        ] },
      { tag: 'Hand it off', text: "“Ask Dani. They’re her people.”",
        fx: { flag: { shore: 'dani' }, log: "Explained a nickname to Lincoln." },
        blocks: [
          { t: 'p', text: "“Ask Dani,” Wes said. “They’re her people.”" },
          { t: 'p', text: "The stairwell door had banged a second before. She was off at ten. She was in the lounge doorway in the fleece, with a cup of ice, in time for all of it." },
          { t: 'p', text: "“They are not my people.” She did not break stride. “My people have *jobs.* My people got *laid off* from jobs. Different thing.”" },
          { t: 'p', text: "The lounge applauded. Lincoln wrote down *laid off* and put a question mark after it, for later." }
        ] }
    ] },
    { t: 'if', cond: "f.shore === 'dani'", then: [
      { t: 'p', text: "She sat down on the floor between Wes’s knees without asking the room, and leaned back against the chair, and put the cup of ice on his boot." }
    ], else: [
      { t: 'p', text: "Dani was off at ten. At four minutes past, the stairwell door banged, and she came in wearing the fleece and carrying a cup of ice. She sat down on the floor between Wes’s knees without asking the room, and leaned back against the chair, and put the cup on his boot." }
    ] },
    { t: 'p', text: "She watched for four minutes and said nothing. The floor had never seen her do that. Teo looked at Wes over her head, *is she sick,* and Wes shrugged." },
    { t: 'p', text: "“That ain’t Italians,” Dani said at last. “That’s Staten Island with a tan. My nonna would hose them off the porch.”" },
    { t: 'p', text: "On the screen the hot tub came on again. Sunglasses were worn in it, at night." },
    { t: 'p', text: "“…Turn it up.”" },
    { t: 'p', text: "Juice turned it up. “Probability I’d last a weekend in that house: zero,” he said. “Probability I’d apply: not zero. That’s what scares me.”" },
    { t: 'p', text: "“Who pays for the house?” said Lincoln. “The government?”" },
    { t: 'p', text: "“The channel.”" },
    { t: 'p', text: "“The channel pays them to live in it and do this.” He wrote for some time. “My father must never learn that this is a job.”" },
    { t: 'p', text: "“Castellano,” said Teo. “That one looks like your cousin.”" },
    { t: 'p', text: "“Which cousin.”" },
    { t: 'p', text: "“With the Camaro.”" },
    { t: 'p', text: "“They *all* got a Camaro, Villarreal. That’s how you know they’re my cousins.” She pointed at the screen with the cup. “And none of mine would wear that to a *beach.* Maybe to a baptism.”" },
    { t: 'p', text: "“My mother would turn this off,” said Isaiah, from the carpet, “and then she would pray for the television.”" },
    { t: 'p', text: "At the first commercial Naveen did the golfer. He had yesterday’s statement up from the man’s own website, and he read it aloud in the newscaster voice, evenly, until he got to one word, and gave the word some room." },
    { t: 'p', text: "“*Transgressions.*”" },
    { t: 'p', text: "Lincoln wrote it down. “How many does it take? For the plural.”" },
    { t: 'p', text: "“Two,” said Juice." },
    { t: 'p', text: "“He didn’t hire a lawyer for two,” said Teo." },
    { t: 'p', text: "Naveen turned the MacBook around. It was the floor’s group, and the week’s wall." },
    { t: 'phone', app: 'fb', owner: 'wes', items: [
      { kind: 'post', from: 'juice', to: '4N: A HOLDING COMPANY', text: "probability it was just a hydrant: 4%", time: 'Mon at 9:12am' },
      { kind: 'post', from: 'sully', to: '4N: A HOLDING COMPANY', text: "you dont hit a tree at 2am going out for MILK", time: 'Mon at 11:40am' },
      { kind: 'post', from: 'teo', to: '4N: A HOLDING COMPANY', text: "Leave the man alone he’s got kids", time: 'Mon at 12:05pm' },
      { kind: 'post', from: 'lincoln', to: '4N: A HOLDING COMPANY', text: "In China this would be handled by one phone call and a new golfer", time: 'Tue at 8:30am' },
      { kind: 'post', from: 'naveen', to: '4N: A HOLDING COMPANY', text: "statement’s up. he says “transgressions.” plural.", time: 'Wed at 11:21am' },
      { kind: 'post', from: 'isaiah', to: '4N: A HOLDING COMPANY', text: "Praying for his wife. And his short game.", time: 'Wed at 9:02pm' }
    ] },
    { t: 'p', text: "“I stand by it,” said Isaiah." },
    { t: 'p', text: "The second commercial was for a phone. Wes bent down. He said it low, to the top of her head, because he told her things. It was how the two of them were built." },
    { t: 'p', text: "“Halloran found me at the gym this morning. With a message from across the street. ‘Still good through Friday.’”" },
    { t: 'p', text: "She went still against his shin." },
    { t: 'p', text: "“What’d you do.”" },
    { t: 'if', cond: "f.secondNo === 'sent'", then: [
      { t: 'p', text: "“Sent one back. No in November, no in December.”" },
      { t: 'p', text: "“Good.” It came at once. “Say it twice. He’s a slow reader.”" }
    ] },
    { t: 'if', cond: "f.secondNo === 'mailman'", then: [
      { t: 'p', text: "“Told him to stop carrying things.”" },
      { t: 'p', text: "“Huh.” She fished in the cup. “You were nice to the boyfriend.”" },
      { t: 'p', text: "He had the top of her head, and the hoops, and the television going blue and orange on the cinder block. That was all he had." },
      { t: 'p', text: "“That’s like you,” she said." }
    ] },
    { t: 'if', cond: "f.secondNo === 'silent'", then: [
      { t: 'p', text: "“Nothing. I let it sit.”" },
      { t: 'p', text: "She did not answer right away. On the screen a car was selling itself to a mountain." },
      { t: 'p', text: "“…Okay,” she said. “Mine.”" }
    ] },
    { t: 'p', text: "She found a piece of ice and bit it in half." },
    { t: 'p', text: "“Friday’s tomorrow, Carmel.”" },
    { t: 'p', text: "“I know.”" },
    { t: 'p', text: "“Okay. Dean was fine. I was short. Okafor said ‘good length’ again. I think it’s all she’s got.”" },
    { t: 'p', text: "The show came back. She reached up over her shoulder for the remote, took it out of Juice’s hand, and turned the volume up herself." },
    { t: 'p', text: "Near eleven there was a fight on the screen. Wes looked up from it, and Tanner Hollis was in the lounge doorway." },
    { t: 'p', text: "He had a laundry basket on his hip. He was in the quarter-zip, with a Zeta pledge pin on it, and his thumb was going round and round the ring on his other hand. He stood there for the whole of the fight. He was not watching it." },
    { t: 'p', text: "He looked at Wes, and his mouth opened." },
    { t: 'if', cond: "f.sullyWalk === 'waited'", then: [
      { t: 'p', text: "“In or out, Evansville,” Sully said, not turning around, in most of his old voice. “You’re letting the heat out.”" }
    ], else: [
      { t: 'p', text: "“In or out, Evansville,” Isaiah said from the floor, mildly, with his eyes shut. “You’re letting the heat out.”" }
    ] },
    { t: 'p', text: "Tanner’s mouth closed. He found a smile for it, a good one. He had a lot of them." },
    { t: 'p', text: "“…Night, y’all.”" },
    { t: 'p', text: "He went back up the hall, toward his room and not toward the laundry. The basket was empty." },
    { t: 'p', text: "Wes might have got up. But there was a girl leaning on his legs, and the fifth floor had started leaking down the stairs in pajama pants. By ten past eleven the lounge had eleven people in it, and two on the radiator. Through the ceiling, faintly, from the RA’s end of five, somebody was playing “Bad Romance.” Kristen had given up." },
    { t: 'p', text: "The one without the shirt came back on." },
    { t: 'p', text: "Nobody planned it. Eleven freshmen shouted his nickname at a television, all together, like a thing they had been doing for years. Lincoln was a half-second late and twice as loud. Then he gave the whole room a score." },
    { t: 'p', text: "“STRONG AUDIENCE.”" }
  ],
  next: 'cut_zip'
});
