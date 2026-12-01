PART('balloon', {
  title: "Nobody Was In It",
  location: "Briscoe 4 lounge · the north stairs · the Center Desk",
  time: "Thu Oct 15, 2009 · 2:25 PM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Thursday never got above forty-five, and nobody had turned the radiators on. By half past two all of Briscoe 4 was in the lounge under blankets, because the television in the cage gave off heat." },
    { t: 'p', text: "On it, live from Colorado, a silver balloon the shape of a Jiffy Pop pan slid across a hard blue sky. A six-year-old boy was said to be inside it. Every channel had the same balloon. Naveen had checked." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "are you watching this??", time: 'Thu 2:31 PM' }
    ] },
    { t: 'p', text: "There were no capitals in it, and no *Correction.* She had typed it with her thumbs, like a person. It was also a direct question, and he was allowed those." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "Yes. Lounge. Juice says it can't lift a kid.", time: 'Thu 2:32 PM' },
      { from: 'CORRECTIONS DESK', text: "Bernie is praying. Kasia is rooting for the balloon. Kasia's telephone company says today it has found most of what it lost. She won't let anyone say \"most.\"", time: 'Thu 2:34 PM' }
    ] },
    { t: 'p', text: "“Brother.” Lincoln had read it over his shoulder. Lincoln read everything over his shoulder. “The Ambassador texts you in complete sentences.”" },
    { t: 'p', text: "“It’s a study group.”" },
    { t: 'p', text: "“I have written this down.” He had. Nobody on either couch looked around." },
    { t: 'p', text: "Wes put the phone away. It had come to three texts. Dani was in a lecture hall until three." },
    { t: 'p', text: "Juice had come out of his room. Nobody had seen him in daylight all week. He had his glasses on and a napkin flat on one knee, and he was working out the lift in pencil." },
    { t: 'p', text: "“Twenty feet across, five deep. Call it a gram of lift a liter, less at that altitude. Minus the Mylar. Minus forty pounds of kid.” He underlined something twice. “He’s not in it. Nobody’s in it. It physically can’t.”" },
    { t: 'p', text: "“Let the man have his balloon, Juice,” said Sully." },
    { t: 'p', text: "Tanner had his collar up and a place at the far end of the University’s couch. “Who lets a six-year-old near an aircraft? And where’s the FAA? Somebody *licensed* that sky. I’m just asking.”" },
    { t: 'p', text: "“The dad was on *Wife Swap,*” said Naveen, who had four tabs open. “Twice. I don’t spread it. I aggregate it.”" },
    { t: 'p', text: "“In China this child would be found by now,” Lincoln said. “In America you must first watch.”" },
    { t: 'p', text: "Isaiah had his feet up, and his name on a list. “I’m praying for the child *and* the balloon. Covers it.”" },
    { t: 'p', text: "At ten to three Teo called it from the doorway, in his coat. He was due at the house. “He’s hiding. I got two little cousins. That’s a hiding kid.”" },
    { t: 'p', text: "Dani came in at three with a cup of ice from the dining hall. She got in under Wes’s blanket and put two frozen feet on his shin. On the screen the balloon had begun to sink." },
    { t: 'p', text: "“Hypothetically,” she said. It was not to him. It went past him to the doorway, low, and Teo had stopped buttoning." },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Hypothetically, you see a thing at work. It’s not yours. Your job says it’s nobody’s business.”" },
    { t: 'p', text: "“Hypothetically I ain’t heard this.”" },
    { t: 'p', text: "“T.”" },
    { t: 'p', text: "Teo looked at the television for a while. “Who’s it land on?”" },
    { t: 'p', text: "“Me.”" },
    { t: 'p', text: "“Then it ain’t somebody else’s, Castellano.” He did the last button and went." },
    { t: 'p', text: "It was Region, and it went by at Region speed. Wes caught *hypothetically* and filed it under mock trial." },
    { t: 'p', text: "At 3:40 the balloon settled into a plowed field. Men ran at it and took hold of it and turned it over. It was empty." },
    { t: 'p', text: "The lounge made one sound. Juice did not make it. He looked at his napkin." },
    { t: 'p', text: "Then for two hours a country walked a field in a line, looking for a boy who had fallen out." },
    { t: 'card', kind: 'time', text: "5:30 PM" },
    { t: 'p', text: "She had the desk from six to ten. At half past five she was on the fourth-floor landing of the north stairs with her knees up and his lanyard on. Four was one flight above the clean one. She would not sit on three." },
    { t: 'p', text: "“I got written up,” Dani said. “For you. Kristen put it in a log, and Monday my boss read it to me out loud like a bedtime story. I signed it.”" },
    { t: 'p', text: "It was the first he had heard of it. She had carried it since Monday, through three dinners and a euchre game, and he had not seen it on her." },
    { t: 'p', text: "“Dani—”" },
    { t: 'p', text: "“Don’t do the face. I’d do it again, I’d just do it quieter.” She pulled the lanyard straight. “But if I’m gonna have a file, Carmel, I want the other file too. Make me official. On the internet. Like a person.”" },
    { t: 'choice', id: 'e6c7_official', style: 'dialogue', prompt: "*“Make me official. Like a person.”*", options: [
      { tag: 'Yes', text: "“Yes. Right now. Give me Naveen’s laptop.”",
        fx: { stat: { 'dani.bond': 1, 'wes.want': 1 }, flag: { official: 'yes', fbOfficial: true }, fb: { status: "Wes Kincaid is in a relationship with Dani Castellano." }, log: "Thursday. A balloon came down empty." },
        blocks: [
          { t: 'p', text: "“Yes,” he said. “Right now. Give me Naveen’s laptop.”" },
          { t: 'p', text: "“*Right* now.”" },
          { t: 'p', text: "“You’ve got a shift. I want it done before you can think of something better.”" },
          { t: 'p', text: "She looked at him as she had looked at a futon on a loading dock, once she saw it was going to fit. “Oh, he *wants* things,” she said, and went through the fire door ahead of him, yelling for Naveen." },
          { t: 'p', text: "Naveen gave up the MacBook like a man handing over a child. Wes found the box and chose her name from a list of one. It asked him if he was sure. Nothing else in Bloomington had asked him that all week." },
          { t: 'p', text: "She confirmed it downstairs, from the desk computer, at 6:04. He stood on the wrong side of the counter and watched her do it, with both fists in the air." },
          { t: 'phone', app: 'fb', owner: 'wes', items: [
            { kind: 'news', from: 'wes', text: "is in a relationship with **Dani Castellano**.", time: 'Today at 6:04pm' }
          ] }
        ] },
      { tag: 'Deflect', text: "“Let’s not make it a thing.”",
        fx: { stat: { 'dani.trust': -2 }, flag: { official: 'no' }, log: "Thursday. A balloon came down empty." },
        blocks: [
          { t: 'p', text: "“Let’s not make it a thing,” he said." },
          { t: 'p', text: "He heard it leave. It was a Carmel sentence. It had a lawn." },
          { t: 'p', text: "“It’s a *thing,* Carmel. I got it in writing from Residential Programs.”" },
          { t: 'p', text: "She got up. She was not crying. He knew the look: it was the one she wore doing January, the tuition and the Lowe’s hours and the bus. She was running it now with one more column in it." },
          { t: 'p', text: "“I gotta go to work,” she said. She took the stairs down, and at three she went through the fire door and round by the elevators. He sat on the landing with a sentence he would have liked back. It was not available." }
        ] },
      { tag: 'Hers', text: "“It’s yours. You decide.”",
        fx: { stat: { 'wes.asks': 1 }, flag: { official: 'hers', fbOfficial: true }, fb: { status: "Wes Kincaid is in a relationship with Dani Castellano." }, log: "Thursday. A balloon came down empty." },
        blocks: [
          { t: 'p', text: "“It’s yours,” he said. “You decide.”" },
          { t: 'p', text: "She looked at him for a long time. A door went, two floors down." },
          { t: 'p', text: "“I’m asking *you.*”" },
          { t: 'p', text: "“I know. I’m saying whatever you—”" },
          { t: 'p', text: "“No. Okay. I decide.” She nodded, as you nod at a ruling. “Yes.”" },
          { t: 'p', text: "Then, lower, to her own knees: “I wanted you to want it. I didn’t want to be asked what I want. I wanted to get *wanted.*”" },
          { t: 'p', text: "He heard it. For a year and a half he had been learning to ask, and until this minute it had never been the wrong thing. He did not know yet what to do about that." },
          { t: 'p', text: "She sent it herself, from the desk computer, at 6:03. He said yes to it on Naveen’s laptop a minute after, and it was the easiest yes of the day, and worth the least." },
          { t: 'phone', app: 'fb', owner: 'wes', items: [
            { kind: 'news', from: 'wes', text: "is in a relationship with **Dani Castellano**.", time: 'Today at 6:04pm' }
          ] }
        ] }
    ] },
    { t: 'if', cond: "s['dani.bond'] > 10", then: [ { t: 'set', fx: { setStat: { 'dani.bond': 10 } } } ] },
    { t: 'p', text: "About ten past six they found him. He was at home, in a box in the attic over the garage, and he had been there the whole time." },
    { t: 'p', text: "The lounge went up. Sully got onto a chair. Isaiah thanked the Lord by name, and Tanner demanded to know who was paying for the helicopters." },
    { t: 'p', text: "Juice stayed where he was. He said it to the napkin, and only Wes and Naveen were near enough to hear." },
    { t: 'p', text: "“Nobody was in it the whole time. And everybody watched anyway.”" },
    { t: 'p', text: "He folded the napkin in half, and in half again. Then he went back to his room and shut the door." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Correction: A boy reported for two hours to be in a balloon was at no time in the balloon. Every network had the wrong address. The desk is thinking about that.", time: 'Thu 6:20 PM' }
    ] },
    { t: 'p', text: "He read it in the stairwell. There was no question in it, so there was nothing to send back. He knew what else the desk was thinking about, and he was thinking about it too. A boy had been reported alone in his room, and he had not been in his room." },
    { t: 'card', kind: 'time', text: "9:30 PM" },
    { t: 'p', text: "He took a hot dog down to the desk in foil. He had brought her one in September, and that made it a custom." },
    { t: 'if', cond: "f.official === 'no'", then: [
      { t: 'p', text: "She ate it, all of it, in five bites. “Thanks,” she said, like a court reporter. He stayed anyway, on the mail cart, with his feet where they always went. Nobody threw him out. It was a good deal worse than being thrown out." }
    ], else: [
      { t: 'p', text: "“Is that for me, or are you just gonna eat at me?”" },
      { t: 'p', text: "“It’s for security.”" },
      { t: 'p', text: "“Nineteen likes, Carmel. *Nineteen.*” She turned the monitor to face him." },
      { t: 'phone', app: 'fb', owner: 'wes', items: [
        { kind: 'news', from: 'wes', text: "is in a relationship with **Dani Castellano**.", time: 'Today at 6:04pm',
          likes: ['whitney', 'hannah', 'kyle', 'nora', 'sully', 'isaiah', 'lincoln', 'naveen', 'teo', 'k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'k7', 'k8', 'k9', 'k10'],
          comments: [
            { from: 'kyle', text: "CATCHER GOT A GIRL", time: '6:31pm' },
            { from: 'nora', text: "finally. she's the loud one.", time: '7:12pm' }
          ] }
      ] },
      { t: 'p', text: "Hannah Reyes had liked it and written nothing. Whitney Blanton had liked it inside a minute. He could not have said what Whitney Blanton was doing on his wall at all." }
    ] },
    { t: 'p', text: "The lobby television hung over the mailboxes, and the family was on it now, on a cable show, in a row on a couch. Somebody asked the boy why he hadn’t come out when they called him. He turned to his father, live, in front of the whole country. *You guys said we did this for the show.*" },
    { t: 'p', text: "Dani stopped chewing." },
    { t: 'p', text: "“Oh, kid,” she said. “*Never* say the true thing on camera.”" },
    { t: 'p', text: "She looked at the binder on its shelf. It took about a second. He saw her do it, and thought she was thinking about Trevor." },
    { t: 'if', cond: "f.official === 'yes' || f.official === 'hers'", then: [
      { t: 'card', kind: 'time', text: "11:57 PM" },
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
        { from: 'CORRECTIONS DESK', text: "Correction: This desk has learned from a third party that Mr. Kincaid is 'in a relationship.' The desk had that in September. The internet regrets the delay. The desk is closed.", time: 'Thu 11:57 PM' }
      ] },
      { t: 'p', text: "It was a joke, and a good one. It was also half a degree too crisp. He lay on the top bunk and heard both, and nothing in it wanted an answer." }
    ] }
  ],
  next: 'julie_friday'
});
