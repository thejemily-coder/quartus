PART('eku_night', {
  title: "HOOSIE",
  location: "Briscoe 4 · the stadium lot · Memorial Stadium · the Center Desk",
  time: "Thu Sep 3, 2009 · 6:10 PM",
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "The fourth-floor bathroom looked as if something had been killed in it by an art teacher. Crimson tempera in three sinks. A handprint on the paper-towel dispenser. Sully Sullivan stood in the middle of it as foreman, shirtless, the knee brace strapped on over a red shin, with an H two feet tall on his chest and a house-painting brush in his fist." },
    { t: 'p', text: "“I got a gallon,” he said. “It was basically the same price as a quart. You don’t walk away from that.”" },
    { t: 'p', text: "The plan was chests. Teo and Juice were the O’s; Juice had taken his glasses off for it and could not check his own work. “Is it round? Is it a *zero*? I don’t want to be a zero.” “You’re an O. Hold still.” Tanner, the S, had asked for his to be done tastefully. Naveen stood with his arms folded over a chest like a xylophone and wished it noted that he was the I ironically." },
    { t: 'p', text: "“Paint doesn’t do ironic,” Sully told him. “Paint does crimson.”" },
    { t: 'p', text: "Lincoln was the E, and was photographing himself in the mirror. “E is the most common letter in English. I am essential.”" },
    { t: 'p', text: "Isaiah leaned in the doorway, fully dressed, eating a banana. “Body’s my job. And Coach might be watching.”" },
    { t: 'p', text: "“Coach is watching *football*?”" },
    { t: 'p', text: "“Coach is watching everything.”" },
    { t: 'p', text: "Sully counted down the row with the brush. “H. O. O. S. I. E.” He got to the end and kept pointing, at the air where a person should have been. “That’s six. That’s HOOSIE. What’s a Hoosie?” The brush came around to Wes and dripped once on the tile. “We need an R, Carmel. Without the R we’re a *question*.”" },
    { t: 'p', text: "“I’ll think about it.”" },
    { t: 'p', text: "“He’ll think about it. Guy owns nine shirts and he’s attached to every one.”" },
    { t: 'p', text: "Wes carried the towels. Somebody had to. It had been him since about 1996." },
    { t: 'card', kind: 'location', text: "The stadium lot" },
    { t: 'p', text: "The lot outside their own window had become a small city since noon: tents, generators, cornhole boards, a motor home from Fort Wayne flying two flags and parked across the nose of his Accord like a verdict. Smoke lay over all of it at head height. Zeta Chi had the best corner, a hunter-green tent with a boar on a flag and a grill the size of a casket, and Kid Cudi coming out of somebody’s tailgate. “Day ’n’ Nite.”" },
    { t: 'p', text: "Dez Fuller saw six painted chests and waved them over with both arms. “Briscoe! What happened to y’all?”" },
    { t: 'p', text: "“*Sir!*” Reid Halloran was at the grill in an apron that said GRILL SERGEANT, sunburned to the hairline, and he lit up as if Wes had brought the mail. “Care, it’s Sir.” There was a burger on a bun in Wes’s hand before anybody had asked his name, and then nobody had to. “Wes Kincaid. Carmel. And Tanner Hollis, Evansville, my *man*,” for the third time in eight days, and Tanner very nearly left the ground." },
    { t: 'p', text: "Wes ate the burger and looked at who was there, because that was what he did with his face while he ate." },
    { t: 'p', text: "The man in the fleece from last week, flag pin, a glass and not a cup, was working two alumni with his palm up. He broke off to shake Tanner’s hand. Then, over Tanner’s shoulder, his eyes rested for one second longer than a host’s would on a girl with her hair pinned up, standing by the cooler. It was not a warm look or a cold one. It was the look of someone checking a thing against a thing. Wes saw a look, and filed a look." },
    { t: 'p', text: "The girl was Ruth Ann Yoder. A big, sandy, friendly sophomore had just fished a bottle out of the ice for her. “Mike’s Hard. It’s basically juice. I’m Hunter.” She read the label, front and back. She took one swallow with scientific attention." },
    { t: 'p', text: "“It tastes like a lemon that’s been lied to,” she said, and handed it back." },
    { t: 'p', text: "Hunter laughed. She did not. She was looking up at him with real interest. “Why are you being kind to me? I’m asking so I’ll know what I owe.”" },
    { t: 'p', text: "Hunter’s mouth opened. He was a friendly person; friendliness had been his whole answer to everything for twenty years, and nobody had ever asked him what it was for. He looked at the bottle. He looked at the cooler. “I’ll find you a water,” he said at last, and went, and did not come back with one. Bernie Travers, at Ruth Ann’s elbow with a Busch Light she had brought in her own hoodie pocket, said, “Huh.”" },
    { t: 'p', text: "On Reid’s side of the tent a platinum girl was circulating a monogrammed tin. “Bourbon balls. From home,” said Whitney Blanton, with a laugh she switched on like a lamp. At the tent’s edge a good-looking guy in a cardigan was reading the back of a mustard bottle like a man who would have settled for reading anything." },
    { t: 'p', text: "And exactly four feet to the left of the center of all of it, in a cream sweater, holding a Diet Coke she was not drinking:" },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "Three hours ago he had walked fifty yards of Seventh Street beside her. She gave no sign of ever having been on Seventh Street in her life." },
    { t: 'p', text: "“You’re rushing,” Reid said, and aimed the spatula at him. “Don’t say you’re not, you’ve got the shoulders for it. Come see us first. I already told Garrett you’re a lock.”" },
    { t: 'choice', id: 'e2m3_reid', style: 'dialogue', prompt: "“Come see us first.”", options: [
      { tag: 'Agree', text: "“I’ll come by.”",
        fx: { stat: { 'reid.radar': -1 }, flag: { zetaVisit: true }, log: "Told Reid Halloran he would come by Zeta Chi." },
        blocks: [
          { t: 'p', text: "“That’s all I’m asking.” Reid looked as pleased as if Wes had agreed to be his best man. “Ask for me. Anybody at the door. Just say Reid.”" }
        ] },
      { tag: 'Truth', text: "“I’m looking at Lambda Nu, actually.”",
        fx: { stat: { 'reid.radar': 2 }, flag: { saidLambda: true }, log: "Told Reid Halloran he was looking at Lambda Nu." },
        blocks: [
          { t: 'p', text: "There was a half second in which the smile had to be sent for. Then it came, and it was a real one. “Lambda Nu! Good guys. *Smart* guys.” He flipped a burger for punctuation. “Come see us anyway. See the difference.”" }
        ] },
      { tag: 'Joke', text: "“Does the boar come with the bid?”",
        fx: { stat: { 'caroline.tension': 1 }, log: "Asked Reid Halloran about the boar." },
        blocks: [
          { t: 'p', text: "Reid howled. He bent at the waist with it. “The boar is *earned*, Sir.” Eighteen inches away, Caroline Whitlock was having a sudden and serious difficulty with a sip of Diet Coke." }
        ] }
    ] },
    { t: 'p', text: "He turned a row of burgers one after another, easy, a man who liked feeding people. “So what’s the plan, Kelley-wise? What do you want to *do* with it?”" },
    { t: 'p', text: "“Accounting.”" },
    { t: 'p', text: "“No, I mean *do*. Like, when you’re a person.”" },
    { t: 'p', text: "It was a good question. That was the trouble with Reid Halloran: they were all good questions, asked with his whole face, by somebody who would have been delighted with any answer you had." },
    { t: 'p', text: "Eighteen inches to Wes’s left stood the person who knew the answer. He had said it to her himself, on a steel stair, and it had stood there on its own four legs, and then by rule it had never been said at all. She was watching the grill. Her face did nothing whatsoever, with considerable effort. He knew what the effort looked like now. It looked like nothing. That was how you could tell." },
    { t: 'p', text: "“I’m working on it,” Wes said." },
    { t: 'p', text: "“Honest man.” The spatula again. “Care, I like him.”" },
    { t: 'p', text: "“You’ve mentioned,” she said, silver, to the grill." },
    { t: 'p', text: "Reid’s pocket buzzed. He looked at the screen, and the smile stayed exactly where it was while something behind it stood up straight. DAD. He put the spatula in Wes’s hand. “You’re deputized,” he said, and walked off between two pickups with the phone at his ear and his free hand already explaining." },
    { t: 'p', text: "Ninety seconds. Dez was down at the cooler. Nobody else was in earshot of a grill." },
    { t: 'p', text: "Wes turned a burger that did not need turning. “You could have told him.”" },
    { t: 'p', text: "“Told him what? Nothing happened.”" },
    { t: 'p', text: "“…That’s your line.”" },
    { t: 'p', text: "“I’m aware. I wrote the rules. I’m pleased to see someone read them.” She took a bun off the stack and opened it, so that from thirty feet she was a girl helping. Neither of them said anything for the length of a chorus. Then, to the bun: “For the record, everything in daylight is *on* it. So I’d be careful what you say to me before dark.”" },
    { t: 'p', text: "He looked at the sky. The sun was a hand above the west stands. He looked at his watch." },
    { t: 'p', text: "“It’s seven-fifteen.”" },
    { t: 'p', text: "“It’s daylight saving time, Kincaid. Don’t be clever.”" },
    { t: 'p', text: "He put a burger on the bun, since she was holding it. She regarded it as though she had been served with papers. Then she gave it to a passing pledge, with a smile that made his week." },
    { t: 'p', text: "Reid came back looser in the jaw than he had left. “My dad’s got a thing with some property,” he said, to nobody. Then the smile arrived, on schedule, and he took his spatula back. “Hey. You know any of those guys across the street from us? The limestone place?”" },
    { t: 'if', cond: "has('saidLambda')", then: [
      { t: 'p', text: "“Not well.”" },
      { t: 'p', text: "“But you’re looking.” Reid was suddenly, pleasantly curious, the way you are about a neighbor’s boat. How many of them lived in? Was the house full? Were they doing all right over there, did he think; “I mean, what do you hear?”" },
      { t: 'p', text: "“I haven’t heard anything,” Wes said, which was true. “They’ve got a dog.”" },
      { t: 'p', text: "“The dog! Great dog.” He let it go without a mark on him. Caroline had watched him ask, all three questions, with the attention she had given two strangers crossing a gravel lot. She had not known he was going to. Wes would have put money on that." }
    ], else: [
      { t: 'p', text: "“Not well. I’ve met the dog.”" },
      { t: 'p', text: "“The dog! Great dog.” Reid shook his head at a burger. “Forty feet away for two years and I couldn’t tell you one guy’s name. Isn’t that weird?” He seemed honestly to think it was, and he let it go without a mark on him." }
    ] },
    { t: 'p', text: "“Seriously. Come by the house.” A hand on Wes’s shoulder, square, brief. He did not ask for a number and did not offer one. Reid Halloran had never in his life needed to know how to reach somebody. People turned up." },
    { t: 'card', kind: 'location', text: "Memorial Stadium · Row 30" },
    { t: 'p', text: "Eight o’clock, under the lights. The Marching Hundred came down the field playing “Indiana, Our Indiana,” and a student section that had mostly come for the parking lot stood up and discovered it knew about half the words. Across the way was Eastern Kentucky, in maroon, which from row 30 was hard to tell from crimson and led to some confused cheering." },
    { t: 'p', text: "HOOSIE stood in a row and screamed. Wes was on the end in a shirt, holding six other shirts and the towels. Isaiah sat one row back with his elbows on his knees, like a chaperone." },
    { t: 'p', text: "“Who’s Hoosie?” a girl asked, in the first quarter." },
    { t: 'p', text: "“He’s a walk-on,” said Sully." },
    { t: 'p', text: "Naveen was explaining the game to Lincoln as a land war. “You get four attempts to take ten yards of territory. Fail, and you surrender the ball. It’s the Western Front with commercials.”" },
    { t: 'p', text: "“And the kicking?”" },
    { t: 'p', text: "“Artillery.”" },
    { t: 'p', text: "“Who is winning the war?”" },
    { t: 'p', text: "“Nobody. It’s Indiana.”" },
    { t: 'p', text: "The speakers played “Kernkraft 400” and thirty-seven thousand people sang a synthesizer. Sully could not jump, and jumped, and came down on the good leg, swearing happily. At the half it was close and ugly, and nobody in row 30 could have told you how." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
      { from: 'dani', text: "desk is DEAD. everyones at ur stupid game. i can hear it thru the wall", time: '9:21 PM' },
      { from: 'dani', text: "who is winning. dont say us i dont know who us is", time: '9:22 PM' }
    ] },
    { t: 'p', text: "Two texts. From her that was a long letter; she paid for them one at a time. When he looked up, Sully was holding the brush. He had gotten it through the gate inside the knee brace, along with a Gatorade bottle of tempera. “Nobody checks a brace, Carmel. It’s the last free place in America.” He held the brush out, handle first. He didn’t say anything else. From Sully that was a long letter too." },
    { t: 'choice', id: 'e2c6_eku', style: 'action', prompt: "Halftime. A brush, and a text.", options: [
      { tag: 'The floor', text: "Take off the shirt. Be the R.",
        fx: { stat: { 'sully.bond': 2, 'teo.bond': 1, 'lincoln.bond': 1, 'wes.rep': 1 }, flag: { hoosier: true }, log: "IU 19, Eastern Kentucky 13." },
        hint: "The floor will remember that.",
        blocks: [
          { t: 'p', text: "He texted her *the ones in red. barely.* Then he pulled the shirt over his head and added it to the pile." },
          { t: 'p', text: "The paint was cold. Sully worked like a man signing a mortgage: a stem, a bowl, one leg kicked out. “Don’t breathe. You’re breathing the R.” Teo held Wes’s shoulders square from behind and said nothing, approvingly. Lincoln shot it from four angles. Then there were seven of them in row 30, and the word was a word, and a section and a half of strangers stood up and cheered a spelling." },
          { t: 'p', text: "Somewhere in the third quarter he found out that he was yelling. It was a first down, or it wasn’t. He had not raised his voice in a very long time, on purpose, and here it was out of him at full size, and nobody took a half step back. Nobody looked. It turned out there was a kind you could do in a row. Indiana won, 19 to 13." },
          { t: 'card', kind: 'location', text: "The Center Desk · 11:10 PM" },
          { t: 'p', text: "Dani was on the stool with the radio doing the postgame and a cup of ice. He came in with a hoodie unzipped over a red R drying on his sternum, and the rest of the word came in behind him. She looked at all seven of them, left to right, lips moving." },
          { t: 'p', text: "“Huh. It’s spelled right. Which one of yous can spell?”" },
          { t: 'p', text: "“*Naveen*,” said Sully, wounded." },
          { t: 'p', text: "She found a package slip. There was no package. She made him sign for it anyway, leaning on the counter, and looked at the R the whole time he wrote his name." },
          { t: 'p', text: "“You’re getting it on my counter,” she said. “For security.”" }
        ] },
      { tag: 'Dani', text: "Buy a hot dog and walk it to the desk.",
        fx: { stat: { 'dani.bond': 2, 'dani.trust': 1, 'sully.bond': -1 }, flag: { hotdog: true }, log: "IU 19, Eastern Kentucky 13." },
        hint: "Dani will remember that.",
        blocks: [
          { t: 'p', text: "He handed Sully the six shirts and the towels. Sully took them the way you take a folded flag." },
          { t: 'p', text: "The concession line was eleven minutes. The walk was four: out a gate, across his own parking lot, in through the glass. She was on the stool with the radio on and her chin in her hand, and she did not look up. “Desk’s dead, babe, whatever it is, it—” Then she saw the foil. “Is that for me, or are you just gonna eat at me?”" },
          { t: 'p', text: "“It’s for security.”" },
          { t: 'p', text: "“Shut up.” She was already unwrapping it. “Get back here. Not on the stool, the stool’s mine.”" },
          { t: 'p', text: "He watched the third quarter on a clock radio with his feet on the mail cart. She ate the hot dog in five bites and drank his Coke without asking. He explained downs. She explained that it was a stupid game and turned it up. Around the fourth quarter she said, “So who’s us,” and he said, “We are. You go here,” and she said “Huh,” and then, to the radio, experimentally, “Go us.” Indiana won, 19 to 13." },
          { t: 'card', kind: 'location', text: "The Center Desk · 11:10 PM" },
          { t: 'p', text: "The floor came back through the lobby still spelling HOOSIE, with a gap at the end where a person went. Sully stopped. He regarded Wes the way a priest regards a parishioner he has seen at the dog track." },
          { t: 'p', text: "“We were one letter from a *word*, Carmel.”" },
          { t: 'p', text: "“He was busy,” said Dani, around a mouthful of ice." },
          { t: 'p', text: "“With WHAT.”" },
          { t: 'p', text: "“With being a gentleman, Sullivan. You should try it. You’d hate it.”" }
        ] },
      { tag: 'Both, badly', text: "Be the R. Send Lincoln with the hot dog.",
        fx: { stat: { 'sully.bond': 1, 'lincoln.bond': 2, 'dani.bond': -1 }, flag: { hoosier: true, courier: true }, log: "IU 19, Eastern Kentucky 13." },
        blocks: [
          { t: 'p', text: "He gave Lincoln a five and a mission. Lincoln received both with gravity. “I will describe everything,” he said, and went up the steps two at a time with an E on his chest." },
          { t: 'p', text: "The paint was cold. Sully worked like a man signing a mortgage: a stem, a bowl, one leg kicked out. “Don’t breathe. You’re breathing the R.” For twenty minutes they were HOOSI R, which was worse, and then Lincoln came back at a run and the word was a word, and a section and a half of strangers stood up and cheered a spelling. Indiana won, 19 to 13. Wes yelled for most of it, and nobody took a half step back." },
          { t: 'card', kind: 'location', text: "The Center Desk · 11:10 PM" },
          { t: 'p', text: "Dani was on the stool with a cup of ice and a ball of foil in front of her like an exhibit." },
          { t: 'p', text: "“You sent a *courier*,” she said. “A shirtless courier. He held it out in both hands like it was from the Pope. ‘From Wes. He is the R.’”" },
          { t: 'p', text: "“That is what I said,” Lincoln confirmed." },
          { t: 'p', text: "“He scored my reaction, Carmel. Out loud. I got a ‘no laugh.’”" },
          { t: 'p', text: "“Then she ate it,” said Lincoln. “Strong audience.”" },
          { t: 'p', text: "She was not mad. She would have told you so. She looked at the R for one second and then at the binder. “It’s two hundred yards,” she said. “Next time walk it yourself.”" }
        ] }
    ] },
    { t: 'phone', app: 'fb', owner: 'wes', items: [
      { kind: 'news', from: 'naveen', text: 'tagged you in a photo.', time: 'Today at 11:31pm' }
    ] },
    { t: 'if', cond: "has('hoosier')", then: [
      { t: 'p', text: "The row, from behind the end zone, under the lights: seven backs, fourteen arms up, and when he thumbed to the next one, seven chests. HOOSIER. He was on the end with his mouth open. He looked like someone he had known a couple of years ago. Forty-one likes by midnight." }
    ], else: [
      { t: 'p', text: "The row, from in front, under the lights: six chests and a space. HOOSIE_. Naveen had tagged the space. *Wes Kincaid*, said the little box, over three feet of empty aluminum bleacher. Forty-one likes by midnight." }
    ] }
  ],
  next: 'labor_euchre'
});
