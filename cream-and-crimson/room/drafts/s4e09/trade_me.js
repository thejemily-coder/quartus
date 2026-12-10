// S4E09 trade_me — "Three of Everything" — TIER-1 (Group A). SET PIECE. THE ONE DANCE (Q3). Sat Apr 17, ~11:15–11:21 PM, the
// Columbia Club, the tenth-floor ballroom. The band's waltz: "Moon River" (title only; no lyrics). The swap: "Trade me, Caroline."
// (Whitney); Reid: "You heard the lady. Go easy on him, Care, he's got a fountain injury." c7 s4e9c7_trade (may | order | hand): all
// are the dance. TOUCH #10: a proper frame with air in it. FIRST HALF EASY (the banter; she counts for him); THE HINGE (his feet find
// the three; she stops counting); SECOND HALF TOO QUIET (not one word; four inches become three; no face); the song ends a beat too
// soon for both; "Thank you, Kincaid." a half-second late. Whitney: "Well, *that* was educational." Reid kisses the top of her head.
// caroline.tension +1 (cap 30); wes.want +0 (written). NEVER: a word in the second half, a jealousy line, "Wes", her head on his
// shoulder, a hand that moves, "Dreams"/Kilroy's aloud (one line of his thought), lyrics, the drunk call, a kiss. Her interior is
// never written. Flags: oneDance, s4e9Trade.
PART('trade_me', {
  title: "Three of Everything",
  location: "The Columbia Club · the tenth-floor ballroom",
  time: 'Sat Apr 17, 2010 · 11:15 PM',
  pov: 'wes',
  heat: 3,
  blocks: [
    { t: 'p', text: "The band had been saving the slow ones. All night it had played what a hundred and ten girls could jump to, and given way to the DJ twice, and come back. At a quarter past eleven the man at the piano said something to the drummer, and the drummer put down his sticks and picked up the brushes." },
    { t: 'p', text: "It was “Moon River.” The first bars cleared half the floor. The couples who stayed were the ones who had come to stay: seniors with their dates, an alumna in pearls with a husband who knew how, and a pledge class adviser dancing with her own sister." },
    { t: 'p', text: "“Oh, good,” Whitney said. “A real one.” She turned him by the elbow to face her and put his hand where she wanted it. “This is a waltz, sugar. You’re going to hate it.”" },
    { t: 'p', text: "He hated it for sixteen bars. She steered him with two fingers and told him a true story over his shoulder, about the alumna in pearls. He had just begun to find where the floor was when a dark green dress and a gray suit came round the turn beside them. Reid was dancing as he did everything, easily, with a hand spread on her back, and talking the whole time." },
    { t: 'p', text: "Whitney had already let go of him." },
    { t: 'p', text: "“Trade me, Caroline,” she said, bright as a bell." },
    { t: 'p', text: "The four of them stopped. Other couples went round them. Caroline looked at Whitney. Her face was arranged for a ballroom, and it showed only good manners." },
    { t: 'p', text: "“You heard the lady,” Reid said. He was delighted. He had lifted his hand off Caroline’s back and was holding it out to Whitney as a man offers his arm at a wedding. “Go easy on him, Care. He’s got a fountain injury.”" },
    { t: 'p', text: "Whitney took the hand and went, talking before she had got both feet turned. She did not look where she was going. She looked back past Reid’s shoulder, at the two of them, and she kept looking." },
    { t: 'p', text: "That left him standing a yard from Caroline on a dance floor, with half of Kappa Rho at the tables and the music going on without them." },
    { t: 'choice', id: 's4e9c7_trade', style: 'dialogue', prompt: "*Her house ordered them to be seen. It did not say doing what.*", options: [
      { tag: 'Ask', text: "“May I.”",
        fx: { flag: { s4e9Trade: 'may', oneDance: true }, log: "Sat Apr 17, the Columbia Club. Whitney traded partners on the waltz. I asked Caroline: may I." },
        blocks: [
          { t: 'p', text: "“May I,” he said." },
          { t: 'p', text: "“You may, Kincaid.” She said it for anyone listening. Then she gave him her hand, and that was not for them." }
        ] },
      { tag: 'Joke', text: "“I’m told it’s an order.”",
        fx: { flag: { s4e9Trade: 'order', oneDance: true }, log: "Sat Apr 17, the Columbia Club. Whitney traded partners on the waltz. I told Caroline I'd been told it was an order." },
        blocks: [
          { t: 'p', text: "“I’m told it’s an order,” he said." },
          { t: 'p', text: "“So I understand.” The corner of her mouth went, and came back. “One would hate to be found in breach.” She gave him her hand." }
        ] },
      { tag: 'Silence', text: "Hold out his hand.",
        fx: { flag: { s4e9Trade: 'hand', oneDance: true }, log: "Sat Apr 17, the Columbia Club. Whitney traded partners on the waltz. I held out my hand and Caroline took it." },
        blocks: [
          { t: 'p', text: "He did not say anything. He held out his left hand, palm up, and let it stay there." },
          { t: 'p', text: "She looked at it for about a second. “Well,” she said. “Since it’s there.” She put her hand in it." }
        ] }
    ] },
    { t: 'p', text: "Her right hand was in his left. It was cool and dry and smaller than he had expected, though he had known its size for months. She reached round, took his other wrist, and set his hand on her back herself, at a height she chose, just under the shoulder blade. The green was some heavy silk, and it was warm from her. She laid her left hand on his shoulder, on the navy." },
    { t: 'p', text: "It was a proper frame. There were four inches of air in it, and anyone in the room could have passed a dinner plate between them. Half the ballroom could see. Two houses had asked for exactly this." },
    { t: 'p', text: "“I don’t waltz,” he said." },
    { t: 'p', text: "“It’s a waltz, Kincaid. It has three of everything.”" },
    { t: 'p', text: "“Three of what.”" },
    { t: 'p', text: "“Beats. Steps. Chances to stand on me.” She moved, and he was moving with her before he had decided to. “You’ve used one.”" },
    { t: 'p', text: "“That was your foot?”" },
    { t: 'p', text: "“It was. It has been entered.” Her voice had dropped under the music, to where only he could get it, and it was the one from the telephone. “One, two, three. The correspondent is early. One, two, three. The correspondent is now late, which is at least a change.”" },
    { t: 'p', text: "“I’m under orders to be seen doing this.”" },
    { t: 'p', text: "“You’re under orders to be seen. Nobody ordered you to do it well. One, two—no. The other left.”" },
    { t: 'p', text: "“I’ve got two lefts?”" },
    { t: 'p', text: "“You have several. I’m trying to establish which is in charge.”" },
    { t: 'p', text: "“It’s the injury.”" },
    { t: 'p', text: "“Is the injury real?”" },
    { t: 'p', text: "“It’s a bruise. On my hip.”" },
    { t: 'p', text: "“Then it has no bearing on your feet, and I withdraw my sympathy. One, two, three.”" },
    { t: 'p', text: "He was laughing. He tried to do it with his mouth shut, on account of the room, and it came out through his nose. They went round the end of the floor under the long windows. The monument stood outside at eye level, lit white from below, and for one turn it was right behind her head." },
    { t: 'p', text: "“Your knot leans,” she said." },
    { t: 'p', text: "“It’s been leaning since six.”" },
    { t: 'p', text: "“I know. I saw it from the door.” She said it lightly, and went straight on. “To the left. It gives you the look of a man listening for something. One, two, three. Don’t touch it; you’ll make it worse, and you’ve no hand free.”" },
    { t: 'p', text: "“Lake Forest must’ve had a class for this,” he said." },
    { t: 'p', text: "“Lake Forest had a *woman.* With a clicker. Thursdays, in white gloves. One was clicked at.” She steered him out of the path of the alumna’s husband with a pressure of two fingers on his shoulder. “I’ve never before been grateful to her. One, two, three. Better. One, two, three. That was nearly a waltz.”" },
    { t: 'p', text: "“Nearly.”" },
    { t: 'p', text: "“Nearly is generous. I’m in a generous mood; I can’t think why.”" },
    { t: 'p', text: "She was laughing too. It was the small real one, with her lips shut and her eyes gone narrow, the one she let out at a library table when she could not afford the other. He felt it go through her back under his hand. It was easy. It was the easiest thing he had done in eight days, easier than talking to her on a stair with the whole week on him. He was only turning round a floor with a girl who was counting at him." },
    { t: 'p', text: "Somewhere in the second strain he got it." },
    { t: 'p', text: "He could not have said how. The three was just there, in his knees, where a moment ago there had been arithmetic. He stepped and it was the right foot, and he stepped again and it was right again, and the floor came up to meet him where he had put his weight. She felt it. He knew because her fingers eased on his shoulder." },
    { t: 'p', text: "“One, two,” she said, and did not say three." },
    { t: 'p', text: "She had stopped counting. There was nothing left to correct." },
    { t: 'p', text: "And then there was nothing to say." },
    { t: 'p', text: "He waited for the next one. There was always a next one. In seven months, on seventy-eight telephone calls and at a hundred lunches, it had never once run out; one of them had always had the next line ready before the other finished. He looked for his and it was not there. He could see her looking for hers. Her lips parted and closed again." },
    { t: 'p', text: "They went on turning. The brushes went round on the snare. Her hand was in his, and at some point it had stopped being cool. The four inches of air had become three. He had not done it. He did not think she had. It had happened by itself, a little on each turn." },
    { t: 'p', text: "Her eyes were at the level of the knot of his tie. He had tied it himself. She looked at it for a full turn of the floor, as she might have looked at a line of type. Then she was not looking at the knot." },
    { t: 'p', text: "He could feel her breathe. It came through the silk into his palm, in and out, a little quicker than the music. He kept his hand exactly where she had put it. He did not move it a quarter of an inch in any direction. He had never worked so hard to keep a hand still." },
    { t: 'p', text: "He noticed small things, one at a time, because there was no talk to cover them. A pin above her ear had worked a quarter-inch loose from her hair. There were two faint dents on either side of her nose where her glasses sat on other nights. She smelled of soap. Her pulse was going in her wrist against the heel of his hand, and he was nearly sure that his was going against hers, and that she could count it." },
    { t: 'p', text: "The alumna and her husband went by, very close, and the husband nodded at him as one man who could waltz nods at another. He did not nod back. He had not seen it in time." },
    { t: 'p', text: "He did not look for Reid. He did not look at the tables or the windows. He knew that somewhere on the floor Whitney was watching over a gray shoulder, and he found he did not care. She did not look at the room either." },
    { t: 'p', text: "She was not wearing the face she kept for buildings. She was not wearing any face. He had seen this once before, on a stair, from a step below her, with a light behind her shoulder. Now it was level with him and a hand’s width off, under a chandelier, in front of a hundred people. Not one of them could have said what they were looking at. It was only a girl dancing with her friend. Neither of them was saying anything." },
    { t: 'p', text: "He thought once of a bar in March and a different song, and of her laughing through all of it. She was not laughing now." },
    { t: 'p', text: "He knew the tune. Everyone did; his mother played the record at Christmas. He knew about how much of it was left, and he felt each phrase go by. Her eyes stayed where they were. Once her lashes came down, slowly, and went up again, and that was all the moving either of them did that was not the waltz." },
    { t: 'p', text: "He would have given a great deal for the band to play it twice." },
    { t: 'p', text: "It was a short song. The piano came down the last phrase and stopped, and the brushes made one more circle on the snare and lifted." },
    { t: 'p', text: "They were still standing in the frame. Her hand was still in his. For the length of one more bar, which the band did not play, neither of them let go. He felt her fingers close a little, as if on the next step. There was no next step, and they stopped." },
    { t: 'p', text: "Then her hand was her own again. She took the other off his shoulder. People were clapping for the band, politely, with their fingertips." },
    { t: 'p', text: "“Thank you, Kincaid,” Caroline said." },
    { t: 'p', text: "It was the silver voice, the one for the building. It had come back a half-second late. They both heard that it was late." },
    { t: 'if', cond: "(s['caroline.tension'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'caroline.tension': 1 } } } ] },
    { t: 'p', text: "“Well,” Whitney said. She was at his elbow, with Reid’s hand in hers, and she handed it back to its owner like a library book. “*That* was educational.”" },
    { t: 'p', text: "“She makes everybody look good, doesn’t she?” Reid was flushed and happy, and he had his arm round Caroline’s shoulders already. “It’s unfair. I’ve been saying it for years. Brother K, you looked like you knew what you were doing out there for a second.”" },
    { t: 'p', text: "“For a second,” Wes said." },
    { t: 'p', text: "Reid laughed and kissed the top of Caroline’s head. Caroline stood under it. She was looking at the floor, at the bare parquet a yard away where the two of them had been standing when the music stopped." },
    { t: 'p', text: "Whitney took Wes’s arm and looked up at him from under her lashes. She did not say anything else, and she did not need to. She had the look of a girl who had bet on a horse and watched it come in." },
    { t: 'p', text: "He tested it, on the way back to the table, as he had got in the habit of testing things. He did not want her any more than he had on Thursday. There was no more room for it. What had changed was that he had now held the thing he wanted, at arm’s length, for two minutes and a half, in public and by permission, and had given it back when the music stopped." }
  ],
  next: 'dont_wait_up'
});
