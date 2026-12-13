// S5E06 untagged — "Untagged" — TIER-1 (Wes/Caroline). VISIT #4, Saturday. Sat Aug 7, 2010, 9:20 AM – 6:30 PM CDT. Sheffield; the gate; the park. Hot.
// b1 Kasia's album LOLLA DAY 1 (41 frames; tagged Wes, Rhett, Teo, Sully; frame 19: a shoulder, a wrist, a gold watch, a glint of wire,
//    UNTAGGED; frame 22: Wes and a girl with a pen, he tagged, she not). Bernie: *huh.* wes.exposure +1. Still not Facebook friends.
// b2 12:15, the gate. "She is to be sworn at two." (V: Kagan took the oath Sat Aug 7, 2:00 PM EDT = 1:00 PM CDT); "Sworn." a little after one, to the phone. T40: she takes his hand through the gate crowd and keeps it.
//    "Good morning, Wes." (her "Wes" #2 of the visit.)
// b3 the group registers it (Kasia / Teo, to Kasia: "So we could have just said it last night... helpful for the school year." (user addition) / Sully / Yesenia "*friends* friends" / Rhett "two editions" / "the abridged").
// b4 the day; Kirk–Giannoulias in a food line ("He has been to our house. He admired a lamp."). Wes puts no question to her all day.
// b5 THE WHOLE SET (an unnamed band, the north field): T41, her back against his chest, his arms round her, fifty minutes, in plain view.
//    E5 READ (P10; REAL = ask): s5e5Dance (ask | listen | joke) -> ONE if-chain, all three written.
//    "I am going to remember what this weighs."
// b6 Kasia never raises the camera; Rhett puts two pictures side by side.  b7 the scatter; "The fountain side." is HERS, said HERE for the
//    first time (ROUND 2 Q1: nothing was arranged on Friday; she picked the place out on her own); she walks him to it; they have just sat
//    down when the phone rings (-> before, 7:05 PM, "from the grass with her shoes in her lap").
// Touches: T40, T41 (-> 41). No kiss on the cheek. "Kincaid" from her: once, as a joke ("Mr. Kincaid of Indiana"). Reid: never named ("I am unaccompanied.").
// fx: wes.exposure +1 (guarded at 30). Flags: s5KasiaAlbum, s5Visit4 (s5Visits dropped: collision).
PART('untagged', {
  title: "Untagged",
  location: "Chicago · Sheffield Avenue, then Grant Park",
  time: 'Sat Aug 7, 2010 · 9:20 AM CDT',
  pov: 'wes',
  heat: 4,
  blocks: [
    { t: 'p', text: "In the morning Rhett had the laptop open on an ironing board, which was the only furniture the flood had left him, and was drinking coffee in front of it in the silk robe." },
    { t: 'p', text: "“Kokomo has published,” he said. “From Logan Square, at one in the morning. Come and be immortal, darling.”" },
    { t: 'phone', app: 'fb', owner: 'wes', thread: 'Kasia Kowalczyk · Photos', items: [
      { from: 'Kasia Kowalczyk', text: "LOLLA DAY 1 (41 photos)", time: 'Sat 1:04 AM' },
      { from: 'In this album', text: "Wes Kincaid · Rhett Strand · Teo Villarreal · Brendan Sullivan", time: 'Sat 1:04 AM' },
      { from: 'Bernadette Travers', text: "huh.", time: 'Sat 8:51 AM' }
    ] },
    { t: 'p', text: "There were forty-one. Rhett went through them at the pace of a man reading his own notices. The fountain through legs. Sully and a lemonade. Teo holding up the schedule like a referee’s card. In the twenty-second Wes was at the blanket with a girl who had a pen, and both of them were laughing at something to the left of the frame. Kasia had put his name on him. She had put nothing on the girl." },
    { t: 'p', text: "The nineteenth was five people on a gray blanket. At its left edge, cut by the frame, were a shoulder in a pale dress and a wrist. The wrist had a small gold watch on it. If you knew where to look there was a glint on the band, the size of a comma." },
    { t: 'p', text: "Nobody’s name came up when the arrow went over it. She was in forty-one pictures of an afternoon exactly once, by the edge, and to anybody who had not tied that wire she was not there at all." },
    { t: 'p', text: "Rhett looked at the nineteenth a little longer than he had looked at the others. Under the album one person had written one word. He read that too. Then he closed the lid." },
    { t: 'p', text: "“Sunscreen,” said Rhett. “Strand has seen what it does to a Halloran.”" },
    { t: 'if', cond: "s['wes.exposure'] < 30", then: [ { t: 'set', fx: { stat: { 'wes.exposure': 1 } } } ] },
    { t: 'set', fx: { flag: { s5KasiaAlbum: true } } },
    { t: 'card', kind: 'time', text: "12:15 PM · the Congress Parkway gate" },
    { t: 'p', text: "They were all at the gate by noon: Rhett, Teo and Yesenia, Sully with a hundred and seventy-six and a fresh lemonade, Kasia with the camera round her neck. It was hot again. The crowd came up the steps from the trains in hundreds, and went in past them like water round a post." },
    { t: 'p', text: "She came up the steps by herself." },
    { t: 'p', text: "There was no hat. Her hair was down, and she had flat shoes on, and a blue cotton dress he had never seen. The watch was the same watch. From ten yards off she held up the black telephone over the heads of the people between them, as one holds up a newspaper." },
    { t: 'p', text: "“Two o’clock,” Caroline called. “She is to be sworn at two. On a Saturday. The desk has views.”" },
    { t: 'p', text: "Then she walked straight up to him. She did it in front of four Lambda Nu brothers and a nurse from Hammond and her own friend, in the middle of the day, and she did not go round anybody. She took his hand, the right one. It was to get through the gate; the crowd was thick there, and a person might have needed one. They went through. On the far side there was room for forty people to walk abreast, and she did not give it back. She walked him on up the path with it, out in front of all of them, as if the five behind were a procession she had arranged." },
    { t: 'p', text: "“Good morning, Wes.”" },
    { t: 'p', text: "“Morning.”" },
    { t: 'set', fx: { flag: { s5Visit4: true } } },
    { t: 'p', text: "The others took it each in his own way. Kasia looked at the sky, which was empty, and went on looking at it with great attention. Teo looked at Kasia looking at the sky. He had spent the whole of Friday night with a sentence in his mouth that he could not say in front of her, and so had Rhett, and so had Sully, and they had said things about a girl from DePaul instead. He considered Kasia now the way he considered a receipt that did not add up. “So we could have just said it last night,” said Teo, to Kasia and nobody else. “Good to know. That’s helpful for the school year.” Kasia did not take her eyes off the sky. Sully grinned at his shoes. Yesenia put her mouth to Teo’s ear, very pleased, and did not get it quiet enough. “Oh. They’re *friends* friends.”" },
    { t: 'p', text: "Rhett had stopped walking. He stood with his coffee held a little out to the side." },
    { t: 'p', text: "“Miss Whitlock. Strand had not understood that you came in two editions.”" },
    { t: 'p', text: "“Mr. Strand. Yesterday’s was the abridged.”" },
    { t: 'p', text: "“And today’s?”" },
    { t: 'p', text: "“Today I am unaccompanied,” said Caroline, “and you may print that.” Her hand was dry and cool in the heat, and it stayed where it was." },
    { t: 'card', kind: 'time', text: "THE AFTERNOON" },
    { t: 'p', text: "It was a day in a park. Later he could not have put it in order." },
    { t: 'p', text: "She watched him put on Rhett’s sunscreen, and told him, from a foot off, pointing with the tube, that he had missed a place behind each ear every day of his life. They split a frozen lemonade three ways with Sully, who held that he ought to get the whole of it on seniority. She and Sully found out that they both hated the same band on principle, without having heard it, and would not name it, so as not to encourage it; they shook hands. She challenged Teo on the laminated schedule, stage by stage, and lost on the third question, and asked to see the lamination." },
    { t: 'p', text: "The marker on the back of his left hand had begun to go at the edges. She had seen it at the gate, when she took the other one. She saw it again over the lemonade, and a third time when he reached for the schedule, and each time her eyes went to it and came away and she said nothing at all. Each time he knew that she had looked. He found that he did not mind being looked at." },
    { t: 'p', text: "A little after one she looked at the black telephone, said, “Sworn,” to it and to nobody, and put it away. “Four have sat on it now,” she told Yesenia, who had asked what had happened at two. “Three of them since I was born, and from October three at once. I mean to go on saying so until somebody is bored.” Yesenia said that she was not bored. “Then I have found my audience. Mr. Villarreal, you are a lucky man, and you may keep your schedule.”" },
    { t: 'p', text: "She had not looked at him on Friday. Today she looked at him whenever she liked. When they walked she put her hand through the crook of his arm and left it. It was the old talk, the talk off the telephone and the porch. He had not had it in front of the house since May." },
    { t: 'p', text: "In a line for food it was the Senate. “You’ve got Kirk and the bank guy,” he said. “Strand says pick a lane.”" },
    { t: 'p', text: "“I am not required to pick one. I vote in Lake Forest, where one is issued Mr. Kirk at birth, like a spoon. He has been to our house. He admired a lamp.”" },
    { t: 'p', text: "“So you’ll stick up for him.”" },
    { t: 'p', text: "“I decline to. A man was given a perfectly good record and felt that it wanted improving. I can forgive vanity. I cannot forgive bad editing.” She moved them up one place. “And the other gentleman’s bank fell down. I am offered an embellishment or a receivership. Do not say ‘Illinois’ to me in that tone, Mr. Kincaid of Indiana; your own senator has announced that he is leaving in a temper, and the seat is out on the porch for whoever wants it.”" },
    { t: 'p', text: "“I didn’t say anything.”" },
    { t: 'p', text: "“You were about to. I have your arm. I felt you draw the breath.”" },
    { t: 'card', kind: 'time', text: "6:00 PM · the north field" },
    { t: 'p', text: "Toward evening there was a band on the north field that none of them had come for, and they stayed for all of it. The crowd closed in from behind as it filled. It took the room away a foot at a time, until there was none." },
    { t: 'p', text: "She let go of his arm. She turned her back to him, facing the stage, and leaned." },
    { t: 'p', text: "It was her whole weight. Her shoulders came against his chest and the back of her head under his jaw, and her hair was hot from the sun. His arms were out at his sides with nothing to do. There was one place for them. He put them round her, in front, and she took hold of his wrists with both hands and drew them in, and then the two of them were one thing standing in a field. They stood that way for fifty minutes, in plain view of anyone who cared to turn round." },
    // E5 READ (P10): s5e5Dance (the break at the Green Mill). Canon = ask. One if-chain; all three options written.
    { t: 'if', cond: "f.s5e5Dance === 'listen'", then: [
      { t: 'p', text: "He did not say anything. He had not said anything outside the Green Mill either, at the break, with his back against the brick a yard from hers. “You are not talking again,” she said, to the stage. “I am beginning to rely on it.”" }
    ], else: [
      { t: 'if', cond: "f.s5e5Dance === 'joke'", then: [
        { t: 'p', text: "“Show me the one step,” she said, to the stage. He had done it for her once on a sidewalk on Broadway, up out of the crouch and right foot first, and frightened a man with a cigarette. There was no room for that here. He shifted his weight from the left foot to the right, and she moved with it, all of a piece. “That was it?” said Caroline. “That was it.” “It is a good deal better than was reported.”" }
      ], else: [
        { t: 'p', text: "“This is not a floor,” she said, to the stage, “and everyone we know is within forty yards. I am aware that you did not ask.” She had named her terms to him in July, against a brick wall: a floor, and nobody they knew within a mile. He had asked, in the rain, under an iron stair, and been told where. He had not asked today. She had backed into him in a field instead, and was holding his wrists." }
      ] }
    ] },
    { t: 'p', text: "The band was loud and young and had a great deal of low end. When the bass came in he felt it in the ground first, and then he felt her breathing change against his ribs. It went shorter. She did not do anything about it. Her thumbs lay on the insides of his wrists, where anybody could have taken his pulse and where she was, he thought, doing so." },
    { t: 'p', text: "Near the end she spoke again. She still faced the stage, and it was in a voice that went no farther than his collar." },
    { t: 'p', text: "“I am going to remember what this weighs.”" },
    { t: 'p', text: "He tightened his arms by about the width of a hand. That was his answer. He felt her take it." },
    { t: 'p', text: "Kasia stood ten feet off with the camera hanging on its strap. She did not raise it once in fifty minutes. She watched the band as though she were being paid to." },
    { t: 'p', text: "Rhett Strand did not watch the band. He was six feet away with his arms folded, and he looked at the two of them for some time, openly, as he looked at a room he was about to seat. He had seen a girl choose the far side of a blanket three times running. That was one picture. Here was the other. Wes saw him lay them side by side. It was done without any expression at all, and it took as long as a man takes to read both sides of a card. Then Rhett unfolded his arms and applauded the band, which had finished." },
    { t: 'p', text: "The light had begun to go yellow along the tops of the buildings. They broke up by appetite. Rhett wanted Green Day and the south stage, and took Kasia with him. Teo and Yesenia were for Phoenix at the north, with the schedule. Sully said that he was going to get food, and went off toward the tents with his hands in his pockets." },
    { t: 'p', text: "She had her shoes in her hand already. “The fountain side,” said Caroline." },
    { t: 'p', text: "It was the first he had heard of it. She did not say what was on the fountain side, and he did not ask. She put her free hand through his arm and walked him there, against a crowd that was all going to one stage or the other, like a woman who had been over the property once already and had made up her mind about it. He thought of a gray blanket on Friday, and of how much of that hour she had spent looking at the fountain." },
    { t: 'p', text: "It was a rise of grass with a great many people on it already, and room for two more. She had just sat down, with the shoes in her lap, when his telephone began to ring." }
  ],
  next: 'before'
});
