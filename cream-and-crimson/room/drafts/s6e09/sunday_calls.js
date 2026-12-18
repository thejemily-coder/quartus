// S6E09 sunday_calls — "Sunday Calls" (sc 17; Group C; ~1,950 per REV-6/REV-7). Sun Oct 24, 2010, 10:20 AM – 8:30 PM.
// Beat 1 the car out of Speedway (pie on the floor, flat, on Nana Lou's mother's plate; c13 s6PiePlate washed|full|when read in one sentence each).
//   Geography kept honest: Speedway -> 465 -> Bloomington is south; Carmel is twenty minutes the other way. Piper proposes the stop ("Ten minutes.
//   I'm not coming in for a meal."). The Witness exchange in the car (Teddy's code: the Witness = Dani; Counsel never said to Piper).
// Beat 1b the driveway, ten minutes: Ellen comes down the steps; Teddy with a folder; ONE question ("Where did you meet him."); the plate noticed;
//   Ellen offers, Piper declines. Nora out with the Pentax; Jim at the hospital for the morning (the Noblesville clinic closed out Fri). No meal, nobody goes inside.
// Beat 2 the curb: "Seven. With room." Beat 3 the 2:10 call: Teddy 243 + the file entry; Ellen's verdict in person; Thanksgiving chairs by the tenth;
//   Nora on the extension, annoyed, warm toward Caroline ("With Caroline. At Kappa Rho. She offered." / "Caroline offered." / "Yes." / "Uh-huh.").
// Beat 4 Jim ~90 seconds: "the race car girl"; Mick; Noblesville closed out; "the kid who could read a level"; fatherSon +1 (< 35). Teach unsaid.
// Beat 5 Tack, a CALL at 6:05 (REV-7), his voice, no capitals; m14 s6e09m14_tack (plain | twice) -> s6e9Tack. "Yes." formal. No second question.
// Beat 6 the silence after. Beat 7 Sully, 254.
// Flags: s6CarmelStop, s6KincaidsKnow 'met', s6NoraTold, s6TackTold, s6e9Tack.
PART('sunday_calls', {
  title: "Sunday Calls",
  location: "I-465 · Carmel · Lambda Nu, the back porch",
  time: 'Sun Oct 24, 2010 · 10:20 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The pie rode on the floor of Piper’s car, flat, behind his heels, where it could not slide. Nana Lou had stood on the porch in her cardigan and watched it go in, and then watched him get in around it." },
    { t: 'if', cond: "f.s6PiePlate === 'washed'", then: [
      { t: 'p', text: "He had said *washed*. He meant to do it by hand, in the Lambda kitchen, with nobody else’s dishes in the sink." }
    ] },
    { t: 'if', cond: "f.s6PiePlate === 'full'", then: [
      { t: 'p', text: "He had said it would come back with something in it. He had no idea what yet. He had a month to find something that would not lose to a sugar cream pie." }
    ] },
    { t: 'if', cond: "f.s6PiePlate === 'when'", then: [
      { t: 'p', text: "Before the first of December, she had said. She would know if it was the second. He believed her." }
    ] },
    { t: 'p', text: "Piper drove with one hand and did the radio with the other. She had been extremely quiet for a mile, which for her was a speech. On the ramp to 465 she said, “Carmel’s up there, right? Twenty minutes the wrong way.”" },
    { t: 'p', text: "“About that.”" },
    { t: 'p', text: "“Your brother has a file on me.” She checked her mirror. “I want to see it. Ten minutes. I’m not coming in for a meal. I’m not meeting anybody’s furniture. I’m standing in a driveway and then I’m leaving, like a census.”" },
    { t: 'p', text: "He looked at her. She was not joking, or she was, all the way through, which with her came to the same thing. He called his mother from the ramp. Ellen said, “Ten minutes?” and then, “Well, I’m in my gardening pants,” and then, “Fine,” and hung up to go and do something about it." },
    { t: 'p', text: "“He thinks you might be the Witness,” Wes said, on the north side of the city. “He asked Friday. I said no.”" },
    { t: 'p', text: "“Who’s the Witness?”" },
    { t: 'p', text: "“Dani.”" },
    { t: 'p', text: "Piper thought about it and nodded at the windshield. “I like Dani.”" },
    { t: 'p', text: "“He does too.”" },
    { t: 'set', fx: { flag: { s6CarmelStop: true } } },
    { t: 'card', kind: 'time', text: "10:52 AM · the driveway, Carmel" },
    { t: 'p', text: "His mother came down the front steps. She did not wait at the top of them, as she would have for a salesman. She had changed her pants, and she had forgotten the green felt-tip behind her ear, and Wes decided not to tell her. Teddy came behind her in a sweatshirt, carrying a manila folder with a label on the tab in block capitals: ***STROUD***." },
    { t: 'p', text: "Piper got out of the car and shook his mother’s hand. She did it as Mick would have shaken it, once, and looked her in the eye. “Mrs. Kincaid. I’m Piper. I’m sorry about the pants, that’s on me.”" },
    { t: 'p', text: "“They were very bad pants,” Ellen said. “Thank you for warning me.”" },
    { t: 'p', text: "Teddy opened the folder against his forearm and uncapped a pen. There was one sheet in it, with his heading and Friday’s date and a line that said ***NOT THE WITNESS (per W.K.)***. Wes saw the line. Piper saw him see it and did not ask." },
    { t: 'p', text: "“I get one question,” Teddy said. “Mom said one.”" },
    { t: 'p', text: "“Shoot.”" },
    { t: 'p', text: "“Where did you meet him.”" },
    { t: 'p', text: "Piper gave him the real answer. She did not make it cute. “At a fountain, on campus. Two in the morning, in April. He was sitting on the edge of it, and I sat down too.” She watched him write. “That’s the true one. There’s a funnier one, but you didn’t ask for funny.”" },
    { t: 'p', text: "Teddy stopped writing and looked up at her, as at a person who knew the terms. “That’s a primary source,” he said, and wrote it down." },
    { t: 'p', text: "Ellen had gone around the car. She looked in through the back window at the floor, at the foil and the old glass under it. “That’s somebody’s mother’s plate,” she said." },
    { t: 'p', text: "“My great-grandmother’s,” Piper said. “My grandma sent it out with him. It comes back.”" },
    { t: 'p', text: "“Yes,” Ellen said, “it does,” and looked at her son over the roof of the car. It was a long look for his mother, and it was not about the plate." },
    { t: 'p', text: "She offered coffee, and a sandwich for the road, and the bathroom. Piper said no to all of it, nicely, as a person turns down a ride when her own car is running. “We’ve got a pie on the floor I’m responsible for. And I said ten.”" },
    { t: 'p', text: "Nora was out with her Pentax and a friend from photography, and would hear about it. His father was at the hospital for the morning. It was nine minutes on the dashboard when Piper started the car, and ten when she backed it out. Teddy stood at the end of the driveway with the folder under his arm until they turned the corner." },
    { t: 'set', fx: { flag: { s6KincaidsKnow: 'met' } } },
    { t: 'card', kind: 'time', text: "12:30 PM · the curb, East Third" },
    { t: 'p', text: "She stopped at the Lambda curb with the engine running and handed the pie up to him out of the footwell with both hands, level, as her grandmother had." },
    { t: 'p', text: "“Seven,” she said. “With room.” She was very pleased with it. She had been saving it since Indianapolis." },
    { t: 'card', kind: 'time', text: "2:10 PM · the back porch" },
    { t: 'p', text: "The Sunday call came on time. Teddy had the phone first, as he always did." },
    { t: 'p', text: "“Two forty-three,” Teddy said. “Also, I updated the file. *Fountain, two a.m., April. Firm handshake. Declined coffee.* I didn’t put the pants.”" },
    { t: 'p', text: "“That’s generous.”" },
    { t: 'p', text: "“It’s not relevant.” He handed the phone off without saying goodbye, which was how he said it." },
    { t: 'p', text: "His mother came on. “I liked her,” she said. She said it at once, so that he would not have to wait for it. “She looks at you when she talks. She didn’t come in. That’s manners, Wes, that’s somebody’s grandmother.” A pause, with the kitchen in it. “Thanksgiving. Bring her or don’t, either one is fine. But tell me by the tenth so I know about chairs.”" },
    { t: 'p', text: "“By the tenth,” he said. He did not say which way." },
    { t: 'p', text: "There was a click, and the extension in the upstairs hall came on with a breath that was plainly Nora’s." },
    { t: 'p', text: "“I was gone for *ten minutes*,” Nora said. “I was at the reservoir. I was shooting a *heron*. The one time.”" },
    { t: 'p', text: "“It was ten minutes. It was the whole thing.”" },
    { t: 'p', text: "“Teddy got a primary source. Teddy.” She let that sit as a grievance and then dropped it, because she had a better one. “So where am I sleeping.”" },
    { t: 'p', text: "“With Caroline,” Wes said. “At Kappa Rho. She offered.”" },
    { t: 'p', text: "The line did nothing for a second. It was a silence with a grin in it, and he could hear the grin." },
    { t: 'p', text: "“Caroline offered,” Nora said." },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“Uh-huh.” Then, warmer, plainly pleased, as for a person she already liked: “Okay. Good. That’s good. Tell her thank you. Tell her I’ll be a very good guest. I’ll bring my own pillow.”" },
    { t: 'p', text: "“It’s a sorority house,” Ellen said, from downstairs. “Is there a house mother?”" },
    { t: 'p', text: "“Yes. Bernadette.”" },
    { t: 'p', text: "“Then that’s fine,” his mother said. It had taken her about four seconds. “Your father wants the phone.”" },
    { t: 'set', fx: { flag: { s6NoraTold: true } } },
    { t: 'p', text: "Jim took it as he took a level off a hook. He did not say hello. He had never said hello on a telephone in his life." },
    { t: 'p', text: "“Your mother says the race car girl was in my driveway.”" },
    { t: 'p', text: "“For ten minutes.”" },
    { t: 'p', text: "“Stroud,” his father said. He had the name already. “What’s he do?”" },
    { t: 'p', text: "“Race cars. He builds them.”" },
    { t: 'p', text: "“With his hands.”" },
    { t: 'p', text: "“Yes sir.”" },
    { t: 'p', text: "“Good.” That was the whole file on Mick Stroud, and Wes understood that it was a good one." },
    { t: 'p', text: "Then his father kept the phone, which he did not do. He said the clinic in Noblesville had closed out on Friday. Punch list done, keys turned over, the doctor happy. Walt Ziegler had asked after him at the walk-through. “Asked where the kid was who could read a level.” A pause. “You were useful, this summer. I didn’t say it in August.”" },
    { t: 'p', text: "“Thanks, Dad.”" },
    { t: 'if', cond: "(s['fatherSon'] || 0) < 35", then: [
      { t: 'set', fx: { stat: { 'fatherSon': 1 } } }
    ] },
    { t: 'p', text: "There was a moment then, with the line open and his father not hanging up, when the other thing was right there. *I’m going to teach.* It was four words. He had said them to two women. Piper had heard them first, and Caroline second, and this week he had told Caroline who heard them first. He had not said them to either of the two men he would most have liked to say them to. One of them was breathing on the line, waiting to see whether there was anything else." },
    { t: 'p', text: "“That’s all,” Jim said, and was gone." },
    { t: 'card', kind: 'time', text: "6:05 PM · the back porch" },
    { t: 'p', text: "Tack had called at four, from somewhere with a lawnmower in it, and Wes had been in the shower. He called back at five past six. It rang four times. Then there was a screen door, and a porch, and a man sitting down on it." },
    { t: 'p', text: "“Watch check.”" },
    { t: 'p', text: "“On.”" },
    { t: 'p', text: "“Well. Go on, then.”" },
    { t: 'choice', id: 's6e09m14_tack', style: 'dialogue', prompt: "Tack, on a porch in Clarksville, waiting. He has never had to ask you twice.", options: [
      { tag: 'Plain', text: "“I have a girlfriend. Her name’s Piper. I met her dad yesterday.”",
        fx: { flag: { s6e9Tack: 'plain', s6TackTold: true }, log: "Sun Oct 24. Told Tack on the phone: I have a girlfriend, her name's Piper, I met her dad. He asked if I told her the truth. I said yes." },
        blocks: [
          { t: 'p', text: "“I have a girlfriend,” Wes said. “Her name’s Piper. I met her dad yesterday.”" }
        ] },
      { tag: 'Twice', text: "“I asked her twice, like you said. She said yes. Met her dad yesterday.”",
        fx: { flag: { s6e9Tack: 'twice', s6TackTold: true }, log: "Sun Oct 24. Told Tack on the phone: I asked her twice, like he said, and she said yes. He asked if I told her the truth. I said yes." },
        blocks: [
          { t: 'p', text: "“I asked her twice,” Wes said, “like you said. She said yes. Met her dad yesterday.”" }
        ] }
    ] },
    { t: 'p', text: "Somewhere in Clarksville a car went by. Tack let it go by." },
    { t: 'p', text: "“Girlfriend,” he said. “Huh.”" },
    { t: 'p', text: "Another while." },
    { t: 'p', text: "“You tell her the truth?”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "He said it as he had once said *On, sir* to a man with a whistle. It was one word, and he put a full stop after it, and the voice had a capital on it." },
    { t: 'p', text: "The line was quiet. It was not the quiet of a man looking for his next question. Wes knew Tack’s silences as well as he knew his catches, and this one was a man deciding not to ask. It went on long enough that Wes could hear the porch boards." },
    { t: 'p', text: "“Then okay, Catcher.”" },
    { t: 'p', text: "Kaylee needed a ride to a birthday at seven, with a present that was still in the bag from the Dollar General, and the bag was the wrapping. Tack said so. He said, “Sunday, Catcher,” and the line closed the way it always closed, with no goodbye in it, because there had never been one." },
    { t: 'p', text: "Wes sat on the back steps with the phone on his knee." },
    { t: 'p', text: "*Yes.* It was true. On the first of October he had told Piper that he was in love with someone he could not be with, and she had heard it, and she had said yes anyway, on Sunday, the second time. That was the truth Tack meant. Tack had stood at a tailgate eight days ago and seen one look go across it, and he knew there were two women. He had not asked which one had said yes. He had asked whether the one who had said yes knew about the other one. Wes had told him she did. Tack had let him have that, and had said okay, and had gone to find a bag for a birthday present." },
    { t: 'p', text: "The screen door banged. Sully came out with two cans of root beer and gave him one without asking, and sat down a step above him, and held up his phone so that Wes could read it." },
    { t: 'p', text: "***254.***" },
    { t: 'p', text: "“I’m not going to do every day now,” Sully said. “I’m going to do the ones that end in something.”" },
    { t: 'p', text: "Wes touched his can to Sully’s. It was a quarter past six and getting dark, and they sat there and drank root beer until it was dark." }
  ],
  next: 'stinger'
});
