PART('hour_five', {
  title: "Pinned",
  location: "The gym · the first-aid corner · the east doors",
  time: 'Sat Nov 14, 2009 · 12:25 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Hour four and a half. The kids had gone home at ten, with their coats and their mothers, and Mia had taken her juice back and inspected the level. The floor was all students now. With nobody under twelve to be good for, the music had gone stupid and wonderful. Four hundred people who could not sit down were singing “Fireflies” at a banner, and almost none of them had the tune." },
    { t: 'p', text: "Wes had checked the watch eleven times since midnight. With his eyes. 12:25. He meant to leave at 12:50. He had not worked out what he would say to Dani at 12:49, and of the whole plan that was the part he liked least." },
    { t: 'p', text: "“Your friend’s pinned.”" },
    { t: 'p', text: "Hannah was at his elbow in a first-aid smock with a stopwatch around her neck. She had not raised her voice. She never did, for the things that mattered." },
    { t: 'p', text: "“What?”" },
    { t: 'p', text: "“His pupils. Like a period at the end of a sentence.” She was looking at the floor crew, not at him, the way you look at a field when you have lost a ball in it. “I walked him in on Monday. He looked me in the eye and said *taper.* Wes, that’s not a taper. That’s a refill.”" },
    { t: 'p', text: "The gym came around to the chorus again. Somebody had a tambourine." },
    { t: 'p', text: "“He was sick as a dog on Friday. He was *doing* it.”" },
    { t: 'p', text: "“I know he was. That’s why I’m mad.” She was not angry at Sully. She was angry in general, like a nurse. “Where is he? I want him sitting next to Booker where I can see him.”" },
    { t: 'p', text: "Booker was on his folding chair by the wall, eight minutes into his ten, with a towel on his head like a man who had played. The chair beside him had Juice’s coat on it, and Sully was nowhere near either one." },
    { t: 'p', text: "Dell Fairbanks came off the floor sweating through a shirt that said FTK across a place it had not been cut for." },
    { t: 'p', text: "“Sully? He left. Like ten minutes ago.” He was delighted, and getting more so. “He said he was getting our letters. He said it’s *for the kids.*”" },
    { t: 'p', text: "Dell thought it was the funniest thing he had ever been part of. He waited for Wes to think so too." },
    { t: 'p', text: "Wes was already going. Hannah said his name once behind him and let him go. She had seen his face." },
    { t: 'p', text: "Brick was at the east doors with his keys out and the LG open in his fist. He turned the screen around without being asked. One text, from **G**, 12:41 AM." },
    { t: 'p', text: "*wrong one showed up. he’s fun though. you coming or not*" },
    { t: 'p', text: "Brick’s face had done its two things, in order. Wes had seen them in a barn: fear first, then arithmetic." },
    { t: 'p', text: "“I didn’t tell him, Kincaid. Nobody told him.” He was not accusing anybody. It came out of him like a count that was one short. “*You* didn’t tell him.”" },
    { t: 'p', text: "That was all of it. He had told a truck, on Thursday, and nobody else. He had eaten chili beside Sully that night and passed him the crackers." },
    { t: 'choice', id: 'e9c4_sully', style: 'dialogue', prompt: "*He wanted you alone at one. He has Sully at twelve-forty. It is a trap, and now there is a friend in it.*", options: [
      { tag: 'Go now', text: "“Now. Brick, you’re with me. Back door.”",
        fx: { flag: { sullyRoad: 'now' }, log: "Hour five. The wrong one showed up." },
        blocks: [
          { t: 'p', text: "“Truck’s in the fire lane,” Brick said. He had parked it there at midnight. Part of him had been expecting this all along." },
          { t: 'p', text: "“How long has he been in there?”" },
          { t: 'p', text: "“Text’s four minutes old. He walked. Call it ten.” He was already holding the door with his back. “He’s *fun,* it says. That’s good. Means they’re still laughing with him.”" },
          { t: 'p', text: "He did not say what it meant when they stopped." }
        ] },
      { tag: 'Teo first', text: "“Two minutes.” Find Teo. Tell him all of it: the trap, the hour, the truck. “Go in the front. Get next to him. I’m behind you.”",
        fx: { stat: { 'wes.temper': -2, 'teo.bond': 2, 'wes.asks': 1 }, flag: { sullyRoad: 'teo', teoKnows: true }, log: "Hour five. The wrong one showed up." },
        blocks: [
          { t: 'p', text: "“Two minutes he ain’t got, Kincaid.”" },
          { t: 'p', text: "“Start the truck.”" },
          { t: 'p', text: "Teo was at the water table, refilling a jug nobody had asked him to refill. Wes took him by the sleeve behind a stack of gym mats and said it in forty seconds. The letters were bait. The bait was for Wes: one o’clock, tonight, the basement, alone. Brick was getting texts from over there and had shown him. He had known since Thursday and had told no one. Now Sully was down there instead, by himself, pinned and happy about it." },
          { t: 'p', text: "Teo listened to all forty seconds without blinking." },
          { t: 'p', text: "“You knew Thursday.”" },
          { t: 'p', text: "“Yes.”" },
          { t: 'p', text: "“We will talk about that on Sunday.” He was taking off his jacket. It was a gray Members Only that had been his uncle’s, and it had deep pockets. He held it out. “Hands in your pockets on the way over. I’m not asking.”" },
          { t: 'p', text: "“Go in the front. You’re a pledge who came for his letters. Get next to him. I’m behind you.”" },
          { t: 'p', text: "“I am always a pledge who came for something.” Teo straightened his collar. “What is the going rate for a wooden letter?”" },
          { t: 'p', text: "He did not wait to hear. He went out the south doors in his shirtsleeves at a walk, because a man who runs up to a fraternity house has already lost the negotiation." },
          { t: 'p', text: "The jacket was tight across the shoulders. It was the first thing about this that Wes had told anybody in the house. It had taken forty seconds, and he had spent forty-eight hours not saying it." }
        ] },
      { tag: 'Don’t take it', text: "“It’s me he wants. If I don’t walk in, there’s no show. Brick: go get him. Alone.”",
        fx: { stat: { 'wes.temper': 2, 'sully.bond': -2 }, flag: { sullyRoad: 'wait', sullyHurt: true }, log: "Hour five. The wrong one showed up." },
        blocks: [
          { t: 'p', text: "Brick stared at him." },
          { t: 'p', text: "“They built that room for me. You said so. I come down those stairs and it starts. I don’t, and it’s a drunk pledge and a prank and you walking him home.” It was reasonable. He could hear how reasonable it was. “You’re their guy. Go be their guy.”" },
          { t: 'p', text: "“And if it don’t go like that?”" },
          { t: 'p', text: "“Then you text me.”" },
          { t: 'p', text: "Brick did the arithmetic one more time and got the same answer he had. He went. The door swung to on its closer, and the cold that had come in stayed around Wes’s ankles." }
        ] }
    ] },
    { t: 'p', text: "Six feet off, Lincoln Zhou had the lens cap in his hand. He had heard *Zeta,* and he had heard *Sullivan,* and he had seen two men’s faces. In eleven weeks he had learned what Americans look like when a second act starts. He put the cap in his breast pocket, behind the necktie, and went off across the floor at the pace of a man carrying a message for a government. There was a table of orange slices at that end of the gym, and one person in the building whom Lincoln addressed by a title." },
    { t: 'p', text: "Wes did not look to see where he stopped." },
    { t: 'if', cond: "f.sullyRoad === 'wait'", then: [
      { t: 'p', text: "He stood at the east doors with his jacket on and his hands in it. The gym did the line dance at one minute to the hour because somebody had lost track, and then did it again on the hour. He stayed out of both. He checked the watch with his eyes. 12:46. 12:49. At 12:50 he would have been leaving." },
      { t: 'p', text: "Teo came and stood beside him at 12:51 with two cups of water, and gave him one." },
      { t: 'p', text: "“You are standing like a man waiting on a bus he does not want.”" },
      { t: 'p', text: "“Sully went to get the letters. Brick went to get Sully.”" },
      { t: 'p', text: "“And you are here.” Teo considered that the way he considered a receipt. “Why are you here?”" },
      { t: 'p', text: "Wes had an answer. It had been a good one fourteen minutes ago. He drank the water." },
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'Brick', items: [
        { from: 'brick', text: "they got his knee", time: 'Sat 12:57 AM' }
      ] },
      { t: 'p', text: "The cup was on the floor. He did not remember putting it there. Out on the dance floor a girl in a bandana had turned at the wrong moment and seen him with his shoulder already against the door. He held up one hand. *Back.* She held up both of hers and wiggled the fingers. *The hands.* It was a joke. It was the last one for a while." },
      { t: 'p', text: "He ran. Behind him somebody said his name, and then said something in Spanish, and then there were dress shoes on the pavement, a long way back and not gaining." }
    ], else: [
      { t: 'if', cond: "f.sullyRoad === 'teo'", then: [
        { t: 'p', text: "He had another man’s jacket on and his own over his arm. Out on the dance floor a girl in a bandana and somebody else’s glitter turned at the right moment, as she usually did, and saw him at the east doors." }
      ], else: [
        { t: 'p', text: "He had his jacket off the back of a bleacher and one arm in it. Out on the dance floor a girl in a bandana and somebody else’s glitter turned at the right moment, as she usually did, and saw him at the east doors with Brick." }
      ] },
      { t: 'p', text: "He held up one hand. *Back.*" },
      { t: 'p', text: "Dani held up both of hers, palms out, and wiggled the fingers. *The hands.* Bring them home the way you took them. It was a joke. It was the last one for a while." },
      { t: 'p', text: "It was a true signal, and it was not much of one. He owed her the rest by morning, and he knew to the word what the rest was." },
      { t: 'p', text: "The door let go behind him. The gym went on singing, and then the door shut on it, and it was thirty-four degrees and very quiet. Brick’s truck was in the fire lane, where it had been collecting a ticket since midnight." }
    ] }
  ],
  next: 'jordan'
});
