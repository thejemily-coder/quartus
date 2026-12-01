PART('gyro_desk', {
  title: "Cold",
  location: "Briscoe Quad · 4 North, his room",
  time: 'Sun Oct 25, 2009 · 11:35 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He came up the north stairs slowly. Isaiah was in the lounge, standing still with a ball, which was what the doctors had left him of an evening session. The door to their room was open." },
    { t: 'p', text: "Dani was up on his bunk with her back against the cinderblock and her feet hanging over the rail, in her shoes. She never had her shoes on in a bed. She had strong views on it. On his desk, squared to the corner, sat a gyro in its foil." },
    { t: 'p', text: "“Yours is cold,” she said. “It was hot when I bought it. Eat it anyway, I paid for it.”" },
    { t: 'p', text: "He sat down in the desk chair. It was forty-three minutes since the phone had gone in the lounge, and eleven since a Saab had left the lot. She had a napkin in her fist and was looking down at him pleasantly, the way she looked at a resident who had lost a key and was about to explain how. Somebody had been under the tree. He had not asked himself for how long." },
    { t: 'choice', id: 'e7m6_gyro', style: 'dialogue', prompt: "*She hasn’t asked.*", options: [
      { tag: 'Tell her', text: "All of it you can give. “That was Caroline Whitlock. Zeta knows there’s a book at the desk; a pledge told them last night. She wanted me to give her your name. I didn’t.”",
        fx: { stat: { 'dani.trust': 1 }, flag: { gyro: 'told', daniKnowsZetaKnows: true }, log: "Sunday, 11:35 PM. Dani, a cold gyro, and all of it you could give." },
        blocks: [
          { t: 'p', text: "“That was Caroline Whitlock,” he said. “Zeta knows there’s a book at the desk. A pledge told them last night. She wanted me to give her your name. I didn’t.”" },
          { t: 'p', text: "“They know about the book.”" },
          { t: 'p', text: "She did the job first. She always would. He watched her go down to the lobby in her head and stand at the binder." },
          { t: 'if', cond: "f.daniOffDesk", then: [
            { t: 'p', text: "“Okay. Okay. Then the page ain’t safe in it.” She chewed the inside of her lip. “And it ain’t mine to touch no more. It’s sitting there with a church kid’s name on it like a tip jar, and I’m upstairs.”" }
          ], else: [
            { t: 'p', text: "“Okay. Okay. Then the page ain’t safe in it.” She chewed the inside of her lip. “And I can’t move it. I move it, I’m the girl who took a page out. I leave it, it’s sitting there with a church kid’s name on it like a tip jar.”" }
          ] },
          { t: 'p', text: "“I know.”" },
          { t: 'p', text: "“I ain’t even gonna ask what she wants my name for. I got a list of what I’m not asking. It’s laminated.” She folded the napkin in half. “And she came here. To the lot. At eleven.”" },
          { t: 'p', text: "“Yes.”" },
          { t: 'p', text: "“Huh,” said Dani." }
        ] },
      { tag: 'Short', text: "The short true version. “Study group. We had a fight. About the story.”",
        fx: { flag: { gyro: 'short' }, log: "Sunday, 11:35 PM. Dani, a cold gyro, and the short true version." },
        blocks: [
          { t: 'p', text: "“Study group,” he said. “We had a fight. About the story.”" },
          { t: 'p', text: "“I saw.”" },
          { t: 'p', text: "She let that sit for one count. He had told her inside the hour, unasked, and it had still got there second." },
          { t: 'p', text: "“I didn’t hear nothing. I was by the tree.” She folded the napkin in half, and then in half again. “I’m telling you what I got, so you know. I got no sound. I got a picture.”" },
          { t: 'p', text: "“Okay.”" },
          { t: 'p', text: "“Don’t okay me, I ain’t mad. I’m giving you an inventory.”" },
          { t: 'p', text: "He waited for her to tell him what was in the picture. She didn’t. She put the napkin in her pocket, as she would have put away a receipt." }
        ] },
      { tag: 'Wait', text: "Wait for her to ask.",
        fx: { stat: { 'dani.trust': -1 }, flag: { gyro: 'waited' }, log: "Sunday, 11:35 PM. Dani, a cold gyro, and nothing said." },
        blocks: [
          { t: 'p', text: "He unwrapped the foil and waited for her to ask." },
          { t: 'p', text: "She didn’t ask. She watched him wait. It took her about as long as it took to read a guest’s name upside down, and then she put the napkin in her pocket and crossed her ankles." },
          { t: 'p', text: "He had the sentence ready. It had a name in it, and a book, and it was all true. He was holding it the way he held a door, for her to go through first. She looked at the door and at him, and stayed where she was." }
        ] }
    ] },
    { t: 'if', cond: "s['dani.trust'] > 10", then: [ { t: 'set', fx: { setStat: { 'dani.trust': 10 } } } ] },
    { t: 'p', text: "Then she was funny. She did it on purpose, and she was good at it, and it lasted five minutes. He knew what it was. She was holding the room up by herself so that he would not have to, and she did not intend to be thanked." },
    { t: 'p', text: "“So mock trial hands out the new case. I got the defense again. My guy wore a wire to his own wedding. *His own wedding,* Carmel. I gotta stand up Saturday in a blazer and say that’s a man who values documentation.”" },
    { t: 'p', text: "“What’d he record?”" },
    { t: 'p', text: "“The *vows.* He says for accuracy. The bride’s the plaintiff. I love him. I’m gonna get him off and then I’m gonna tell him never to call me.”" },
    { t: 'p', text: "He ate. It was cold, and it was very good." },
    { t: 'p', text: "“And Trevor. Trevor learned *elevator.* It cost him *Tuesday.* There’s a sign on the desk right now says CLOSED TUSEDAY. His head’s a dorm fridge. One thing goes in, one thing’s gotta come out.”" },
    { t: 'p', text: "He laughed with his mouth full. It was the extra sauce. He stopped chewing for a second, and she watched him notice." },
    { t: 'p', text: "“I always get you the extra. You never ask. You want me to stop?”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Then *ask* once. Just so I hear what it sounds like.”" },
    { t: 'p', text: "“Can I have the extra sauce.”" },
    { t: 'p', text: "“Wow. No. That was terrible. Work on it.”" },
    { t: 'p', text: "She dropped off the bunk, landed like a gymnast who did not care about the judges, and kissed him, onion and all, with one hand on the side of his face. She held it a second longer than a good-night. Then she took the foil out of his hand, balled it and banked it off Isaiah’s closet into the trash." },
    { t: 'if', cond: "f.gyro === 'waited'", then: [
      { t: 'p', text: "At the door she stopped. “You told me about a coat inside an hour.”" },
      { t: 'p', text: "She left it there, on the floor between them, where he could trip on it. She did not sound angry. She sounded like a person reading him his own record." }
    ] },
    { t: 'p', text: "She stood in the doorway with her back to him and one hand on the frame. She was looking down the hall toward the stairs." },
    { t: 'p', text: "“Carmel. You ever fight with me, I want the hands.”" },
    { t: 'p', text: "“What?”" },
    { t: 'p', text: "“Nothing. Go to bed.”" },
    { t: 'p', text: "He heard her go up to five, two at a time, as she went everywhere. He sat with his hands on his knees and looked at them." }
  ],
  next: 'cut_midnight'
});
