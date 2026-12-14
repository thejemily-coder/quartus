// S6E04 glee — "Upstage" — heat 4 (short, comic). Group D. sc 7, target 1,700.
// Tue Sep 21, 2010, 6:20 PM – Wed 12:40 AM. The Union (coffee line); Phi Lambda Nu, the TV room (Glee S2 premiere "Audition", Fox, 8 PM ET, V;
//   only "Billionaire" and "Telephone" named; the boy with the Mohawk not named); the back stair; his room (third floor front); East Tenth (her building).
// REV-11 / S6E04-11: Bailey comes to LAMBDA NU; Wes takes her up the BACK STAIRS so nobody sees. No apartment Glee watch. No doorway. He tells no one.
// Bailey Fischer: 19 on the page (b1) before the sex; sophomore, Cincinnati, theater minor, Zeta little sister. "So. You will not believe..." ONCE.
// c7 s6e04c7_bailey (believe | program | laugh) -> s6e4Bailey. s6Bailey true. wes.cover UNCHANGED (not cover; not said or thought as a plan).
// m7 s6e04m7_where (short | shorter) -> s6e4Where. Caroline 12:21: "Noted. Call me when you are on the pavement." (both).
// Call #147 Wed 12:26 AM (calls.count +1): cloture, the column's end she has not got; she does not ask; "You are out of breath." / "Stairs." / "Mm."; she says goodnight first.
// Hamilton MISSED at ten (Sep 21); wound 12:40 AM on the porch.
// NEVER: Bailey mocked; Wes telling anyone; a doorway; Caroline hurt, cold, or approving; "cover" said or thought as a plan.
PART('glee', {
  title: "Upstage",
  location: "Bloomington · the Union; Phi Lambda Nu, the TV room and the back stair",
  time: 'Tue Sep 21, 2010 · 6:20 PM',
  pov: 'wes',
  heat: 4,
  blocks: [
    { t: 'p', text: "The coffee line in the Union at twenty past six was nine people long, and the loudest of them was Bailey Fischer, who was nineteen and had been since March, and had told the whole line." },
    { t: 'p', text: "He knew her the way you knew people from Reid’s table: a laugh at the far end of it, a Zeta letters shirt under a cardigan, a sophomore from Cincinnati who was minoring in theater and said so in the first minute to anybody who held still. She had a great deal of brown hair, put up in a way that was clearly temporary, and eyebrows that did most of her talking when her mouth was busy." },
    { t: 'p', text: "“Brother K!” She came back down the line to him, which the line permitted, because it was Bailey. “You. Your house. Does it have a television?”" },
    { t: 'p', text: "“It’s got two.”" },
    { t: 'p', text: "“Is either of them,” she said, “*available at eight?*”" },
    { t: 'p', text: "It was the night *Glee* came back. The Zeta little sisters had watched every episode of the first season in the Zeta house TV room, on the big couch, as a body, and the Zeta house was suspended, its TV room included, which Bailey considered an injustice of the first order. Her roommate had the apartment set for something with no singing in it and a rule about the volume. “Five girls have scattered to the winds. I am alone. I have pizza rolls and nobody to throw them at.”" },
    { t: 'p', text: "“Dell’s putting it on in the TV room,” Wes said. Dell Fairbanks kept score at everything, and had announced at dinner that he would keep score at this, song by song, out of ten." },
    { t: 'p', text: "“Then I am coming,” said Bailey, “and I am bringing the rolls.”" },
    { t: 'p', text: "He said all right. He said it because it was funny, and because it was a television, and nobody was going to be standing on any steps to see him walk past them with it. He had given up doorways on Sunday night. Nobody had said anything about television." },
    { t: 'card', kind: 'time', text: "8:00 PM · Phi Lambda Nu, the TV room" },
    { t: 'p', text: "There were four of them and the dog. Dell had the legal pad and the good chair. Gabe Ostrowski had the floor, with a philosophy reader open on his knees that he did not read. Herman B lay across the doorway like a draft excluder. Bailey had the middle of the couch and the pizza rolls, and the whole room burned its mouth on the first one at the same moment, which Bailey said was a bonding experience." },
    { t: 'p', text: "She narrated all of it, in a running undertone, like a woman at a wedding who knows which side of the family is not speaking. There was a new boy with blond hair. There was a new girl, small, with a voice much bigger than she was, and the girl who always got the solos was frightened of her and showed it by being nice. They sang “Telephone” at each other in a girls’ bathroom, and Bailey stood up on the couch for the last chorus and Dell gave it a nine." },
    { t: 'p', text: "“When she sings it *at* her,” Gabe said from the floor, “is it a threat or a promise? It’s structured like a promise.”" },
    { t: 'p', text: "“It’s a threat, Gabe,” said Bailey, “in a cute top.”" },
    { t: 'p', text: "The boys sang “Billionaire,” with the boy with the Mohawk in the middle of it, and Bailey turned on the couch and looked at Wes as though he were a judge on a panel." },
    { t: 'p', text: "“Brother K. Your verdict on Mohawk.”" },
    { t: 'p', text: "Wes watched him for a while. “He’s a catcher,” he said. “Look how he stands. He’ll take a foul tip in the throat for one of those girls and never tell her he did it.”" },
    { t: 'p', text: "Bailey stared at him. Then she turned to the room. “Brother K has *notes*,” she said, with enormous respect, and Dell wrote something in the margin of the legal pad." },
    { t: 'card', kind: 'time', text: "9:01 PM" },
    { t: 'p', text: "At one minute past nine Dell totted up the pad and announced a figure and took Herman out for his walk. Gabe went upstairs to think about whether a song could be a speech act. The television went on to the news. Bailey lay back on the couch until she was upside down on it, with her head where her feet had been and her feet up the back cushions in striped socks, and her hair on the carpet, and she looked at Wes from there." },
    { t: 'p', text: "“So,” she said. “You will not believe what I am about to suggest.”" },
    { t: 'choice', id: 's6e04c7_bailey', style: 'dialogue', prompt: "“So. You will not believe what I am about to suggest.”", options: [
      { tag: 'Believe it', text: "“I believe it.”",
        fx: { flag: { s6e4Bailey: 'believe' }, log: "Tue Sep 21. A Zeta little sister came over to watch Glee. After, upside down on the couch, she said I wouldn't believe what she was about to suggest. I said I believed it." },
        blocks: [
          { t: 'p', text: "“I believe it,” Wes said." },
          { t: 'p', text: "“You’re no fun.” She pointed at him with a striped foot. “Act surprised. I wrote you surprised.”" },
          { t: 'p', text: "He acted surprised. He put a hand to his chest." },
          { t: 'p', text: "“Big,” she said critically. “Community theater. But you committed, and I respect that.”" }
        ] },
      { tag: 'Ask', text: "“Is there a program?”",
        fx: { flag: { s6e4Bailey: 'program' }, log: "Tue Sep 21. A Zeta little sister came over to watch Glee. After, upside down on the couch, she said I wouldn't believe what she was about to suggest. I asked if there was a program." },
        blocks: [
          { t: 'p', text: "“Is there a program?” Wes said." },
          { t: 'p', text: "“There is a *playbill*, Brother K.” She held up an invisible one, upside down, and pretended to read it. “Act one, a couch. Act two, I am told there are stairs. There is no intermission. Latecomers will not be seated.”" }
        ] },
      { tag: 'Laugh', text: "Laugh.",
        fx: { flag: { s6e4Bailey: 'laugh' }, log: "Tue Sep 21. A Zeta little sister came over to watch Glee. After, upside down on the couch, she said I wouldn't believe what she was about to suggest. I laughed." },
        blocks: [
          { t: 'p', text: "He laughed. He had not known he was going to. It came out of him the way it came out of him at Tanner’s, from somewhere under the week." },
          { t: 'p', text: "Bailey pointed at him from upside down. “*That*,” she said. “That is the correct review.”" }
        ] }
    ] },
    { t: 'set', fx: { flag: { s6Bailey: true } } },
    { t: 'p', text: "He stood up and held out a hand and pulled her the right way up. “Not the front stairs,” he said." },
    { t: 'p', text: "She did not ask why. She looked delighted. She thought it was staging. He took her through the dark kitchen, past the steel sink and the sign about the dishes, and up the back stair, which was narrow and turned twice and smelled of the trash cans at the bottom of it. Nobody was on it. On the third floor Sully’s door was shut and dark, because Sully got up at five. The front door, next to it, was his. Nobody saw them go up. He had not told anyone she was in the house, and he did not intend to tell anyone she had been." },
    { t: 'p', text: "She stood in the middle of his room and turned round once, slowly, and took it in, the desk and the shelf and the bed." },
    { t: 'p', text: "“Okay. Good set,” Bailey said. “Minimal. Very Off-Broadway.”" },
    { t: 'p', text: "Then she took her cardigan off like a woman taking a bow." },
    { t: 'p', text: "She directed. She had apparently always been going to. She pulled her shirt over her head and got her elbow stuck in it, and laughed into the inside of it, and he got her out. She pushed him down on the bed and climbed over him and then stopped and looked at the wall and said, “No. Wait. Upstage,” and turned him by the shoulders, so that the light from the window was on her and not on him, and said, “*Upstage*, Brother K, the audience is *that* way,” and there was no audience, and she knew it, and that was the joke." },
    { t: 'p', text: "She was soft and quick and warm, and she was entirely there. She kissed like somebody running lines she liked. When he got her jeans off and put his mouth on her stomach and then lower, she said “Oh. *Oh.* Okay, yes, that’s a choice, I support that choice,” and then stopped talking, for once, for a good while, with her hand in his hair and her heels on his back. She came with a squeak she was clearly embarrassed by, and laughed out loud at the squeak, and then clapped her own hand over her mouth and pointed at the wall, wide-eyed. Sully was on the other side of it. She mouthed *sorry* at the plaster." },
    { t: 'p', text: "He got a condom from the drawer. She took it from him and put it on him herself, with great concentration and her tongue between her teeth, as though it were a prop that had to be set right for the second act. Then she climbed on and sank down onto him slowly and said, “Hello,” to him, conversationally, as if they had just been introduced at a party." },
    { t: 'p', text: "She rode him with her hands flat on his chest and her hair coming down out of whatever had held it, and laughed in the middle, twice, at nothing, at the fact of it, and he laughed with her, and it was good. It was silly and warm and it was not about anything. He held her hips and moved with her and let her set the pace, which she did, loudly, and then remembered the wall and shushed herself, and then forgot it again. She came a second time with her head thrown back and her mouth open in a perfect round, like a soprano going for the note, and he went over a moment after her, holding on, grinning up at her in the dark." },
    { t: 'p', text: "She lay on him afterward, breathing, with her chin on her hands on his chest." },
    { t: 'p', text: "“I want to be clear,” she said, “so nobody gets ideas. This is a one-night engagement. Strictly limited. No tour.”" },
    { t: 'p', text: "“No tour,” he said." },
    { t: 'p', text: "“Good.” She patted his chest twice, like a director patting an actor who has hit his marks. “You were very professional.”" },
    { t: 'p', text: "Ten o’clock came and went while she was telling him what the new girl was going to do to the girl with the solos by Thanksgiving. He did not look at his wrist." },
    { t: 'card', kind: 'time', text: "12:15 AM · East Tenth Street" },
    { t: 'p', text: "She had a nine o’clock movement class and did not intend to do it on no sleep, as movement could tell. He took her down the back stair the way she had come up, and out the door by the trash cans, and up the alley to Tenth. She made him walk her. “Every exit needs an usher,” she said, and took his arm on the sidewalk, and talked the whole way about the blond boy. Her building was brick and dark, and the bulb on the stairwell was out, and he went up behind her to the second-floor landing while she dug in her bag for her keys, and found them, and let herself in on a slice of light and a roommate’s back in a chair with headphones on the size of earmuffs." },
    { t: 'p', text: "“Goodnight, Brother K,” Bailey said, and shut the door, and he heard her laugh once on the other side of it, at something, alone." },
    { t: 'p', text: "He stood on the dark landing and got out his phone." },
    { t: 'choice', id: 's6e04m7_where', style: 'phone', app: 'sms', thread: 'CORRECTIONS DESK', time: 'Wed 12:20 AM', prompt: "Where he is.", options: [
      { tag: 'Short', text: "*where i am: east tenth. home by one.*", sms: "where i am: east tenth. home by one.",
        fx: { flag: { s6e4Where: 'short' }, log: "Tue Sep 21, after midnight. I texted Caroline where I was. East Tenth. Home by one." },
        blocks: [
          { t: 'p', text: "It was the street, and the time, and nothing that was not true. He sent it." }
        ] },
      { tag: 'Shorter', text: "*where i am: out. home by one.*", sms: "where i am: out. home by one.",
        fx: { flag: { s6e4Where: 'shorter' }, log: "Tue Sep 21, after midnight. I texted Caroline where I was. Out. Home by one." },
        blocks: [
          { t: 'p', text: "Out was true. It was the least that was true. He sent it." }
        ] }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Noted. Call me when you are on the pavement.", time: 'Wed 12:21 AM' }
    ] },
    { t: 'p', text: "He went down the two flights in the dark two steps at a time, and out the street door, and was a block along Tenth before he dialed." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "CORRECTIONS DESK · outgoing call", time: 'Wed 12:26 AM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "She picked up on the first ring." },
    { t: 'p', text: "“I am home,” she said, “and on the stairs, and the house is asleep. The wire ran a list this evening of senators who would not say how they would have voted, had there been a vote. I asked the night editor whether that was a sentence. He said it was a living.”" },
    { t: 'p', text: "She talked about it for a block. She talked about the end of her column, which she did not have, and which she said was not hiding from her so much as declining to be introduced. She did not ask him where on Tenth. She did not ask him anything." },
    { t: 'p', text: "“You are out of breath,” she said, once, dry." },
    { t: 'p', text: "“Stairs.”" },
    { t: 'p', text: "“Mm.”" },
    { t: 'p', text: "She said goodnight first, as she nearly always did, and was gone." },
    { t: 'card', kind: 'time', text: "12:40 AM · the porch" },
    { t: 'p', text: "He was on the porch steps before he looked at the Hamilton and saw that he had let ten o’clock go by. It had been the twenty-first of September, and he had not wound it, and he had not noticed until now." },
    { t: 'p', text: "He sat down on the top step and wound it, twenty turns, under the porch light, with the street empty both ways. Up at the far end of Jordan a light was on on the second floor of Kappa Rho, at the front. He finished the twenty and went in by the front door, alone." }
  ],
  next: 'big_man'
})
