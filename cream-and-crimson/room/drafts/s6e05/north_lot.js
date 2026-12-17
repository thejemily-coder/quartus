// S6E05 north_lot — "The North Lot" — TIER-1 ★ COLD OPEN (DECISIONS S6E05-1, S6E05-2, LOLLA TEMPLATE, S6E04-1). Group C. sc 1, target 2,400.
// Sat Sep 25, 2010, 3:40-5:30 PM. The lots north of Memorial Stadium before a NIGHT game (IU 35, Akron 20; kickoff after dark).
// Caroline's twelve minutes in the Lolla template (no kiss; Reid forty yards north at his own tent); m1 the cup.
// Cam Raskin: "There goes the ice queen of Jordan. Halloran's gonna need a blowtorch." c1 = the pure reaction (all about her);
// hands come up and STOP (words only); he sees it will be carried, like Sep 2; the FIXED switch line; Rhett between; Hayes coins
// "Whitlock's dog"; Jimmy Calloway does not laugh (exterior only); c2. Rhett never says "dog". Wes never says the phrase.
// KNOWLEDGE FIXES vs the sheet: Sep 2 was the Lambda Nu patio (Bennett Shaw, Beta Omicron), where Wes said "Reid is my friend."
//   and Sully stepped between; not "the Sig Chi yard". Colin is in Madison: the risk binder with the GAME DAYS tab is in Wes's
//   keeping as risk manager. Tanner and Juice are Zetas (drifting between the tents), not Lambdas. The cold-open image uses the nail
//   (on his desk at the house), not a loose strip of tape.
// NEVER: a shove, grab, chest bump; Caroline or Reid within earshot; Wes saying anything about himself and her; Raskin apologizing;
//   Jimmy speaking; narration explaining why the switch works.
PART('north_lot', {
  title: "The North Lot",
  location: "Bloomington · the lots north of Memorial Stadium",
  time: 'Sat Sep 25, 2010 · 3:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Teo lit the grill off the open gate of a brother’s pickup at twenty to four, and Wes went for his pocket with his thumb. He was looking for a nail. It was on his desk at the house, standing on its head in a jar lid with its turn of blue tape still on the shank, and he knew that, and his thumb went looking anyway." },
    { t: 'p', text: "He had had about three hours of sleep in two nights. He had walked out of Forest Quad at ten past six that morning past men already putting up a tent to the north, and he had come here, more or less, by way of a shower. The afternoon was warm and bright. The lots around the stadium had been filling since noon, and the light on them was going gold early, as it does at the end of September, so that every windshield in the place had a sun in it." },
    { t: 'p', text: "It was a night game. That gave a tailgate a long time to be a tailgate." },
    { t: 'p', text: "Lambda Nu had a row by the fence. Teo had the grill and the tongs and the opinions. Sully was on a cooler with his bad knee out in front of him and his phone face down on the lid; whatever the number was today, it was his, and he was not saying it. Rhett ran the cornhole boards as a judge runs a docket, in a seersucker jacket nobody had asked him to wear, and he had already fined two sophomores for a foot fault and a third for contempt. Drew had the playlist clicker for tonight in his shirt pocket, six hours early, because a president plans." },
    { t: 'p', text: "Colin’s binder was on the seat of the truck. It lived with Wes now, with the office. Colin had left a green tab in it in May that said *GAME DAYS* in his square capitals, and under the tab, in the same hand: *Wristbands at the door. Count the door. An open door means you count the door.* Wes had read it twice in the cab and put it back, which was more than he had done with most of the books he was paying for." },
    { t: 'p', text: "From a truck two rows over somebody’s little brother from Pittsburgh was playing “Black and Yellow” for the fourth time. The song was eleven days old and the boy loved it with the whole of his body. Teo pointed the tongs at the noise. “Every time,” he said. “Every single time. We are not even the Steelers.”" },
    { t: 'p', text: "“We are not even the Steelers,” Rhett agreed from the boards, and fined somebody for laughing." },
    { t: 'p', text: "Forty yards north, at the end of the next row, Kappa Rho and the Zetas had pooled their tents under one stretch of white canvas. The Zeta house was dark and suspended through the fall, but the men were not, and a tailgate was not a house. Reid had his cooler going in the middle of it. It was the one from the row, the one that plugged into the car; he had solved it, as he had promised the Union he would, and he had solved it with an inverter, and he had shown the inverter to everybody who came under the canvas, including two girls who had only come for ice." },
    { t: 'p', text: "Caroline was up there in crimson, with Kasia on one side of her and Bernie on the other. Wes did not look for her. He knew where she was the way a man knows where the sun is without facing it. Zetas drifted between the two tents with cups: Hayes Albright, Pauly in his backward visor, Dez Fuller, Hunter, and a sophomore Wes knew by sight and not by much else, Cam Raskin, who had a laugh that went up at the end like a question. Tanner and Juice came down the row together with a bag of ice apiece, because there was no Zeta house this fall to haul anything to, and handed them to Teo as a matter of course." },
    { t: 'p', text: "“Three and oh,” Tanner said, to the grill. “Calling it.”" },
    { t: 'p', text: "“It’s four o’clock,” Teo said. “Nobody is three and oh at four o’clock. Put the ice in the thing.”" },
    { t: 'card', kind: 'time', text: "4:50 PM" },
    { t: 'p', text: "At ten to five she walked down the row by herself." },
    { t: 'p', text: "She did not hurry and she did not go around by the fence. She came straight down the gravel between the trucks with the canvas behind her and forty Zetas under it, and she walked into the Lambda Nu tailgate as if she had been expected at it, and stopped inside his arm’s length. Then she took one more half step, so that her shoulder was against his." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "Rhett had a bag in the air. He threw it. It went in off the back of the board, and he raised both arms." },
    { t: 'p', text: "“That is a foot fault,” Caroline said. “You were a full shoe over the line, Mr. Strand. I do not make the rules. I merely enjoy them.”" },
    { t: 'p', text: "“The Desk,” said Rhett to the lot, with great dignity, “has no jurisdiction over cornhole.”" },
    { t: 'p', text: "“The Desk has jurisdiction over arithmetic.” She looked at the plastic cup in Wes’s hand. Then she held out her own hand for it, palm up, without asking, the way she held it out for a pen." },
    { t: 'choice', id: 's6e05m1_cup', style: 'action', prompt: "Her hand, palm up, for the cup. Forty yards of gravel and a tent full of Zetas behind her.", options: [
      { tag: 'Give', text: "Let her have it.",
        fx: { flag: { s6e5Cup: 'give' }, log: "Sat Sep 25, the tailgate. Caroline held out her hand for my cup. I gave it to her." },
        blocks: [
          { t: 'p', text: "He put it in her hand. She drank from it, a real swallow, and looked at what was left in it as though it had been entered into evidence." },
          { t: 'p', text: "“It is warm,” she said. “And it is Natural Light. Two separate offenses.” She gave it back. Her fingers were cold from her own cup up the row, and they stayed on his for the length of the handoff and not a second past it." }
        ] },
      { tag: 'Hold', text: "Hold it while she drinks.",
        fx: { flag: { s6e5Cup: 'hold' }, log: "Sat Sep 25, the tailgate. Caroline held out her hand for my cup. I held it for her while she drank." },
        blocks: [
          { t: 'p', text: "He did not let go of it. He tipped it for her, an inch, and she put two fingers on the bottom of it to steer and drank from his hand in front of the whole lot, as unhurried as a woman at a water fountain." },
          { t: 'p', text: "“It is warm,” she said, when she had finished. “And it is Natural Light. Two separate offenses.” She took her fingers off the cup last." }
        ] }
    ] },
    { t: 'p', text: "She stayed twelve minutes. He knew because he looked at the watch when she came and did not look at it again until she went. She stood with her shoulder against his and her arm through his for most of it, and she told Teo that his onions were a war crime and ate three of them off the grate with her fingers. She told Sully that she had seen him on the cooler from forty yards and that it had looked like a throne. Sully said it was a throne. She asked Drew what was on the clicker, and Drew, who never told anybody, told her." },
    { t: 'p', text: "Near the end of it she reached up without a word and fixed his collar, which had turned under on one side since six that morning. Two fingers, along the fold and back. Then she smoothed it flat with the side of her thumb, and that was the whole of it." },
    { t: 'p', text: "Nobody on the row said anything. They had stopped saying things weeks ago. Teo turned a sausage that did not need turning. Rhett called the next frame. Under the canvas forty yards north there were men with cups who had watched her walk down, and who were watching now, and he could feel it on the side of his face like weather. She knew it too. She did not move an inch." },
    { t: 'p', text: "“I am expected,” she said at last, to his shoulder." },
    { t: 'p', text: "She took her arm back as if it had finished a sentence and went up the row the way she had come, straight down the middle of the gravel, and went in under the canvas to the left of Reid. Reid put a cup in her hand without looking and went on explaining the inverter." },
    { t: 'card', kind: 'time', text: "5:06 PM" },
    { t: 'p', text: "Cam Raskin had watched her come and go. He was standing at the end of the Lambda row with Pauly and a cup, close enough to the Lambda Nu truck to be a guest of it and far enough not to have to say thank you. Wes had not noticed him until he spoke. He said it to nobody, which meant to everybody, at a pitch that would carry to the next truck." },
    { t: 'p', text: "“There goes the ice queen of Jordan. Halloran’s gonna need a blowtorch.”" },
    { t: 'p', text: "Pauly laughed. Two of the Lambda sophomores laughed, the way you laugh at a thing a guest says before you have decided what you think of it." },
    { t: 'p', text: "Wes was across four yards of gravel before he had decided to be." },
    { t: 'choice', id: 's6e05c1_icequeen', style: 'dialogue', prompt: "Raskin’s face, a foot away. Your first words, and they are loud.", options: [
      { tag: 'Push back', text: "“Say it again.”",
        fx: { flag: { s6IceQueen: 'again' }, log: "Sat Sep 25, the tailgate. A Zeta sophomore called Caroline the ice queen of Jordan. I was in his face before I'd thought about it. I told him to say it again." },
        blocks: [
          { t: 'p', text: "“Say it again,” he said. It came out at job-site volume, the voice for a man two roofs over. “Go on. Say it again, to me, slower.”" },
          { t: 'p', text: "Raskin did not say it again. His mouth opened on the start of something and stayed open." }
        ] },
      { tag: 'Truth', text: "“You don’t know one thing about her.”",
        fx: { flag: { s6IceQueen: 'know' }, log: "Sat Sep 25, the tailgate. A Zeta sophomore called Caroline the ice queen of Jordan. I was in his face before I'd thought about it. I told him he didn't know one thing about her." },
        blocks: [
          { t: 'p', text: "“You don’t know one thing about her,” he said. It came out at job-site volume, the voice for a man two roofs over. “Not one. You’ve never been in a room with her long enough to find out.”" },
          { t: 'p', text: "Raskin’s mouth opened on the start of something and stayed open." }
        ] },
      { tag: 'Correct', text: "“She’s got a name.”",
        fx: { flag: { s6IceQueen: 'name' }, log: "Sat Sep 25, the tailgate. A Zeta sophomore called Caroline the ice queen of Jordan. I was in his face before I'd thought about it. I told him she had a name." },
        blocks: [
          { t: 'p', text: "“She’s got a name,” he said. It came out at job-site volume, the voice for a man two roofs over. “It’s on the door of a house up that hill. You can read it off the mailbox if you can’t say it.”" },
          { t: 'p', text: "Raskin’s mouth opened on the start of something and stayed open." }
        ] }
    ] },
    { t: 'p', text: "He did not stop. It kept coming, and none of it was about him." },
    { t: 'p', text: "“She’s read every word anybody on this row ever sent her, and answered it, and corrected the spelling while she was at it. She’s never once said a thing she couldn’t stand behind, and she’d say it to your face, and the only reason she hasn’t said it to yours is that it hasn’t come up. She’s the only person on this whole street who’d tell you what she thinks of you. You should be grateful she doesn’t think about you at all.”" },
    { t: 'p', text: "His hands had come up. He found them there, open, at the height of Raskin’s chest, about six inches off the polo shirt. He did not remember sending them." },
    { t: 'p', text: "Then he saw it." },
    { t: 'p', text: "He saw it the way he had seen it on the second of September on his own patio, with Bennett Shaw’s visor a foot from his face and a sawhorse behind Bennett Shaw’s heel. Forty faces turned this way along two rows of trucks. Three phones out, and one of them held up at chest height by a girl he did not know, as if it might be needed. Hayes Albright, under the canvas, smiling the slow pleased smile of a man who has just been handed the afternoon. And forty yards north, the back of Reid’s head, explaining the inverter, and beside it a crimson shoulder that had not turned around." },
    { t: 'p', text: "Every word of this was going to go up Jordan by dark. He knew it as plainly as he knew the weight of a bundle of shingles. What went up Jordan would not be what he had said. It would be what it looked like: a Lambda who had gone across a parking lot, in front of everybody, for Reid Halloran’s girlfriend, with his hands up." },
    { t: 'p', text: "His hands stopped. They did not touch anybody. He let them come down to his sides, open, and kept them there." },
    { t: 'p', text: "“That’s your brother’s girlfriend,” he said. Quieter. Not much, but enough to change what it was. “You don’t talk about your brother’s girlfriend like that.”" },
    { t: 'p', text: "It was the first thing he had said that Raskin could agree with, and Wes watched him find that out. Something in the boy’s face let go. It was a sentence about Reid, and loyalty, and the house, and a sophomore knew what to do with a sentence like that: you stood there and took it, and later you told it as the time a Lambda had stood up for a Zeta. It was the smart sentence. Wes had known it would be when he said it. He would have liked it back." },
    { t: 'p', text: "By then Rhett was between them." },
    { t: 'p', text: "Wes had not seen him leave the boards. He was simply there, in the seersucker, with a hand laid flat on the middle of Wes’s chest, the palm open, the touch of a man resting a hand on a banister. He did not push. He was looking at Wes and not at Raskin, and his face was pleasant, and his voice was conversational, and pitched for the two of them." },
    { t: 'p', text: "“Counselor’s sidebar,” Rhett said. “Walk with me.”" },
    { t: 'p', text: "Behind him, at the grill, Teo had put the tongs down." },
    { t: 'p', text: "Under the canvas Hayes Albright lifted his cup. He said it to the Zeta tent, pleasantly, at the pitch of a man reading the last line of a good story to people who had been there for the start of it." },
    { t: 'p', text: "“Easy. Whitlock’s dog’s off the leash.”" },
    { t: 'p', text: "The tent laughed. It was a good laugh, a full one, the laugh of thirty people who had all been waiting for somebody to say a thing and were grateful it had been said well." },
    { t: 'p', text: "Jimmy Calloway did not laugh. He was sitting on the open tailgate of a Tahoe at the edge of the canvas with a paperback closed over one finger to keep his place. He was not looking at Wes. He was looking at Cam Raskin, without any expression at all, for about as long as the laugh lasted. Then he opened the book again." },
    { t: 'choice', id: 's6e05c2_hayes', style: 'dialogue', prompt: "“Easy. Whitlock’s dog’s off the leash.” The tent is laughing. Rhett’s hand is on your chest. Hayes is waiting to see what you do with it.", options: [
      { tag: 'Laugh it off', text: "Laugh. Once.",
        fx: { flag: { s6Dog: 'laugh' }, log: "Sat Sep 25, the tailgate. Hayes Albright called me Whitlock's dog. I laughed it off, once, badly." },
        blocks: [
          { t: 'p', text: "He laughed. It came out once, and short, and it was not a good laugh. It was the noise a man makes when a ladder shifts under him and holds." },
          { t: 'p', text: "It was enough. Hayes lifted his cup another inch, a toast to a good sport, and the tent turned back to itself. It was over. It would be said again by seven o’clock, on the walk in, by men who had not been here, and they would say it better." }
        ] },
      { tag: 'Silent', text: "Look at Hayes. Say nothing.",
        fx: { flag: { s6Dog: 'silent' }, log: "Sat Sep 25, the tailgate. Hayes Albright called me Whitlock's dog. I looked at him and said nothing until he looked at his cup." },
        blocks: [
          { t: 'p', text: "He did not say anything. He looked at Hayes Albright across forty yards of gravel and two rows of trucks, past Rhett’s shoulder, and he kept looking." },
          { t: 'p', text: "Hayes held it for a while. He was good at holding things. Then he found something interesting in his cup, and examined it, and the tent went back to itself around him. Rhett took his hand off Wes’s chest and put it on his shoulder instead and turned him, as you turn a man at a dance, toward the truck." }
        ] },
      { tag: 'Answer', text: "“Come hold it, Albright.”",
        fx: { flag: { s6Dog: 'answer' }, log: "Sat Sep 25, the tailgate. Hayes Albright called me Whitlock's dog. I told him to come hold the leash himself." },
        blocks: [
          { t: 'p', text: "“Come hold it, Albright,” he said, across the gravel." },
          { t: 'p', text: "Hayes did not even have to think. “I’m good, thanks,” he called back, sunny as a weatherman. “I’ve seen the teeth.”" },
          { t: 'p', text: "The tent liked that better than the first one. They liked it so much that somebody under the canvas barked, twice, and was shushed, and laughed through the shushing. Rhett took his hand off Wes’s chest and put it on his shoulder instead and turned him, as you turn a man at a dance, toward the truck." }
        ] }
    ] },
    { t: 'if', cond: "(s['wes.temper'] || 0) < 15", then: [ { t: 'set', fx: { stat: { 'wes.temper': 1 } } } ] },
    { t: 'p', text: "Raskin had gone back to Pauly. He had not said sorry and he was not going to; he looked, if anything, a little flattered, as a man looks who has been yelled at by somebody who turned out to be on his side." },
    { t: 'p', text: "At the truck Rhett reached into the cooler on the gate and came up with a bottle of water and put it in Wes’s hand. Not a beer. He had looked at the beer first and decided." },
    { t: 'p', text: "“Next time,” Rhett said, “bring a brief.”" },
    { t: 'p', text: "That was all he said. He did not say what he had seen, and he did not say whose name had come out of Wes’s mouth first, and he did not say the word they were all going to be saying by dark. He went back to the boards and called the frame. He had seen the second of September from his own porch steps. He knew what this had been, and what it had been turned into, and he would carry both to his grave in a silk robe." },
    { t: 'p', text: "Wes drank half the water standing up. His hands were steady on the bottle. That was the strange part. They had been six inches off a man’s chest a minute ago, and now they were just hands." },
    { t: 'p', text: "Sully had not moved from the cooler. “For the record,” he said, “I was getting up.”" },
    { t: 'p', text: "“You were not,” said Teo, and picked up the tongs." },
    { t: 'p', text: "“I was considering it. On the second, I got up. I’m saying the knee was preparing a motion.”" },
    { t: 'p', text: "“Your knee was asleep.”" },
    { t: 'p', text: "“My knee was *deliberating*.” Sully looked at Wes from under his cap, a short look, the look of a man checking a gauge. Then he looked back at his phone, face down on the lid, and left it face down. “Eat something, Carmel. You’ve got four hours till they let us in.”" },
    { t: 'p', text: "Teo put a sausage in a bun and handed it over without a word and with the extra onions on it that she had called a war crime. If anybody under the canvas forty yards north was still looking down the row, Wes did not turn around to find out." },
    { t: 'if', cond: "(s['teo.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'teo.bond': 1 } } } ] }
  ],
  next: 'brothers_girlfriend'
});
