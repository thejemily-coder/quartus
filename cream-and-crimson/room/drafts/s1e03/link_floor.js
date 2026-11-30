PART('link_floor', {
  title: "Who Is This",
  location: "Briscoe Quad · Lincoln and Naveen’s room; the hall; the top bunk",
  time: "Wed Sep 23, 2009 · 11:20 PM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Naveen had two tabs open and was trying to look like a man with one." },
    { t: 'p', text: "The first was his. **Jordan Ave Confidential**, live since Monday, one post: *RUSH: A POWER RANKING NOBODY ASKED FOR.* Zeta Chi was first (“obviously”). Phi Lambda Nu was twenty-third of thirty (“the dog carried them”). There were eleven comments. He scrolled past them slowly enough for the room to count." },
    { t: 'p', text: "“And this came in as a tip,” he said, and clicked the other one. “Some girl in a sorority forwarded it to a girl on five. Who IS this, lol.” He said *lol* out loud, as a word. “It’s like if a subpoena was funny.”" },
    { t: 'p', text: "A Blogspot, white, a gray rule, a serif; plain as a legal notice. **The Fifth Paper.** No author. Two posts. The top one was from Monday night." },
    { t: 'beat', text: "***Silence, Lightly Enforced; We Regret the Tea***" },
    { t: 'p', text: "*Panhellenic’s rule on contact between sorority members and freshman women is admirably short: there is to be none before January. On North Jordan Avenue this is understood to mean none that anybody has written down; this paper has now written some of it down. On Monday a legacy, unnamed here because she would only enjoy it, was served cake by thirty women forbidden to speak to her. They managed.*" },
    { t: 'p', text: "“It’s a dude,” Sully said, from Lincoln’s bed. “Chicks don’t do semicolons.”" },
    { t: 'p', text: "“Sure they don’t,” said Dani. She was in the doorway on her way up to five, with her keys in her fist, and she was not looking at Wes when she said it. Then she was gone down the hall. She read signatures for a living." },
    { t: 'p', text: "Wes read over Naveen’s shoulder. He had it by the second paragraph. Nobody else used a semicolon like that: like a door held open with a foot. He had held one for her thirteen days ago. He knew the posture." },
    { t: 'p', text: "“Scroll down.”" },
    { t: 'p', text: "The first post. *Thursday, September 10, 2009. 2:14 AM.* A gentleman from South Carolina, a two-word correction, page 143. And then:" },
    { t: 'if', cond: "f.youlie === 'sumner'", then: [
      { t: 'p', text: "*The last gentleman from that state to object on that floor brought a cane; we note the improvement.*" },
      { t: 'p', text: "He stopped moving. It was not the bad kind. It was the other stillness, the one from Lowell’s room, when a thing arrives where he has already set up for it." },
      { t: 'p', text: "It was his. He had said it on the people’s couch with nine guys talking, 1856 and all, and she had been on a windowsill pretending to read a bill. She had pressed it and hung a semicolon off the end and published it at 2:14 in the morning. At 2:16 she had texted him about the public option. She had never said." }
    ], else: [
      { t: 'p', text: "*This paper has read page 143; the gentleman, on the evidence, has not.*" },
      { t: 'p', text: "He stopped moving. It was not the bad kind. It was the other stillness, when a thing arrives where he has already set up for it. He had heard that argument made out loud, by one voice, in this building, on the ninth of September. She had published it at 2:14 in the morning, and she had never said." }
    ] },
    { t: 'p', text: "“You okay?” Naveen said. “You look like you found a typo.”" },
    { t: 'p', text: "“Something like that.”" },
    { t: 'p', text: "Under the post: *0 comments.* A box. *Comment as: Anonymous.*" },
    { t: 'set', fx: { flag: { floorHasLink: true } } },
    { t: 'p', text: "He went out into the hall and stood by the fire door with his phone in his hand. CORRECTIONS DESK, seven messages long, every one of them hers. There was a field at the bottom for typing in and a rule against it." },
    { t: 'choice', id: 'e3c9_semicolon', style: 'action', prompt: "0 comments.", options: [
      { tag: 'Loophole', text: "Leave one. Anonymous. “Citation needed. Footnote: you’re good at this.”",
        hint: "She’ll know.",
        fx: { stat: { 'caroline.tension': 1, 'caroline.bond': 1 }, flag: { knowsBlog: true, blogComment: true, citationNeeded: true }, log: "Read something at 11:20 p.m. and knew who wrote it." },
        blocks: [
          { t: 'p', text: "A comment was not a text. He checked the rules. He had not written them; she had, at speed, on the roof of a car, and she had left a loophole after all." },
          { t: 'p', text: "At 11:31 Naveen went to brush his teeth. Wes sat down at the MacBook and typed with two fingers." },
          { t: 'beat', text: "*Citation needed. Footnote: you’re good at this.*" },
          { t: 'p', text: "He hit Publish, cleared the history like a man wiping down a shelf, and was on Lincoln’s desk chair looking at the rice cooker when Naveen came back. He had never said *citation needed* to her. It had taken him twenty-eight days, and he had done it in writing, unsigned, on her own page." }
        ] },
      { tag: 'Tell', text: "Tell her. To her face. First chance.",
        fx: { stat: { 'caroline.trust': 1 }, flag: { knowsBlog: true, toldHerHeKnows: true }, log: "Read something at 11:20 p.m. and knew who wrote it." },
        blocks: [
          { t: 'p', text: "He put the phone away. *If there’s something you have to tell me, write it down and see if it’s still true in the morning.* Those were the terms." },
          { t: 'p', text: "He took {{ f.seminar ? 'the seminar carbon' : 'a dryer receipt' }} out of his wallet, turned it over, and wrote on the back of it against the cinderblock: *I read it.*" },
          { t: 'p', text: "It was still true in the morning. It was still true Friday. He carried it for three days." }
        ] },
      { tag: 'Keep it', text: "Say nothing. Read it again.",
        fx: { stat: { 'caroline.trust': 1, 'wes.want': -1 }, flag: { knowsBlog: true, blogSilent: true }, log: "Read something at 11:20 p.m. and knew who wrote it." },
        blocks: [
          { t: 'p', text: "It was hers. She had not handed it to him. He put the phone away, went back in, read both posts again over Naveen’s shoulder, and then reached past him and closed the tab himself." },
          { t: 'p', text: "“Probably a grad student,” he said. “Journalism. They’ve got a building.”" },
          { t: 'p', text: "It was the first lie he had ever told for her, and she would never know to count it." }
        ] }
    ] },
    { t: 'if', cond: "s['caroline.tension'] > 10", then: [ { t: 'set', fx: { setStat: { 'caroline.tension': 10 } } } ] },
    { t: 'if', cond: "s['caroline.trust'] > 10", then: [ { t: 'set', fx: { setStat: { 'caroline.trust': 10 } } } ] },
    { t: 'p', text: "The top bunk. Below him Isaiah was back from nine o’clock, flat on his back with his eyes shut, breathing like a man who had run farther than he’d meant to." },
    { t: 'p', text: "“You smiling again?”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Liar. It’s quieter than last time, though.” The mattress shifted. “Last time it was a girl. This time it’s a girl and a problem.”" }
  ],
  next: 'cut_brief'
});
