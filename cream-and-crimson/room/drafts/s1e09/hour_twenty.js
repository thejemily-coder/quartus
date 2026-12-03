PART('hour_twenty', {
  title: "A TV Nobody Is Watching",
  location: "The HPER · the gym and its lobby",
  time: 'Sat Nov 14, 2009 · 12:00 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Noon. Hour sixteen. There was a television on a bracket in the lobby with the football game on it, for nobody. Indiana was playing in Pennsylvania. People went past it all afternoon with cups of water and did not look up." },
    { t: 'p', text: "Teo went past it once, at a quarter to one, and did not look up either. “They will lose,” he said, to no one, and kept walking." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'teddy', items: [
      { from: 'teddy', text: "10-0!!!!", time: '12:38 PM' }
    ] },
    { t: 'p', text: "The gym had been playing “Down” every forty minutes since breakfast, as if somebody had lost a bet. Two thousand people sang it anyway. They were twenty hours past caring." },
    { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
      { t: 'p', text: "The floor crew knew. Nobody said what they knew. Juice did arithmetic out loud on how many people had been in that foyer, and how many had phones, and how many of the phones had cameras, until Teo put a hand over his mouth and kept it there." }
    ], else: [
      { t: 'p', text: "The floor crew knew. Nobody said the word. Juice did arithmetic out loud on jail time, in months, with a range, until Teo put a hand over his mouth and kept it there." }
    ] },
    { t: 'p', text: "Lincoln had not taken the lens cap off since one o’clock in the morning. He kept the camera bag on the floor between his feet, with one foot through the strap. Naveen had been standing against the same wall for an hour with his phone in his hand. He was very still. Nobody asked him anything." },
    { t: 'p', text: "Juice turned his BlackBerry around without being asked. It was the site the floor read in the bathroom. It had gone up at 11:40." },
    { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
      { t: 'p', text: "*Which North Shore legacy walked a Lambda Nu pledge out of Zeta by the scruff?*" },
      { t: 'p', text: "There was nothing about Carmel in it. He read it twice to make sure, and did not know what to do with being relieved. The counter under the box said 2,300 by two." }
    ], else: [
      { t: 'p', text: "*Which Carmel boy did it AGAIN, on a staircase on Jordan, 1 a.m.? And which North Shore legacy called him off like a dog? Ask a Zeta pledge. Ask anybody.*" },
      { t: 'p', text: "The counter under the box said 1,600. By two it said 2,300." },
      { t: 'if', cond: "f['incident.tier'] === 'C'", then: [
        { t: 'p', text: "He read it holding the BlackBerry in his left hand. The right one was in an aluminum splint from the first-aid corner, two fingers buddy-taped, the whole of it the color of something left in a car. He could not have held a phone in it. He had tried, at ten, and Hannah had taken it away from him." }
      ], else: [
        { t: 'p', text: "He read it holding the BlackBerry in his left hand. The right one was taped across the knuckles, the white gone gray at the edges already, and it had a pulse of its own that had nothing to do with his." }
      ] },
      { t: 'p', text: "*Again.* Somebody across the street knew enough to write *again.*" }
    ] },
    { t: 'if', cond: "f.daniTold9 === 'facts'", then: [
      { t: 'set', fx: { stat: { 'dani.trust': -2 } } },
      { t: 'card', kind: 'time', text: "1:50 PM" },
      { t: 'p', text: "Dani came and found him at the water table. She had glitter in her eyebrow and no voice, and she was not smiling. She did not take his hands. She stood a foot off, which with her was a foot too far, and did a thing with her own hand at the back of her neck. It was very exact. Somebody had shown it to her." },
      { t: 'p', text: "“You left a thing out.”" },
      { t: 'p', text: "He did not say *what thing.* That was the only part he got right." },
      { t: 'p', text: "“I got it from a Theta with a ponytail. In the bathroom line. She did it like *this.*” The hand again. “I don’t ever want to get you from a Theta, Carmel.”" },
      { t: 'p', text: "“I know.”" },
      { t: 'p', text: "“November fourteenth.” She said it like a girl at a desk entering a time in a binder. “That’s all. I’m just saying the date.” Then she went back out onto the floor and did the two o’clock line dance with every count in the right place, ten feet off, and on the clap she did not look over." }
    ] },
    { t: 'if', cond: "f['incident.tier'] !== 'A'", then: [
      { t: 'p', text: "He had started three texts to his sister since six in the morning and deleted all three. Each one had been in the careful voice. He could hear it, even typed." },
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
        { from: 'nora', text: "is this new.", time: '2:14 PM' },
        { from: 'nora', text: "don't use the careful voice.", time: '2:14 PM' }
      ] },
      { t: 'p', text: "She was sixteen, at a kitchen table in Carmel, with a website from Bloomington open on the family computer and their mother in the next room. She had not asked if it was true. She had asked if it was new." },
      { t: 'choice', id: 'e9m5_nora', style: 'dialogue', prompt: "*She found it on a website before you found a way to tell her.*", options: [
        { tag: 'Truth', text: "The truth, in her words. New. Last night. Somebody stopped you. Nobody she loves is hurt.",
          fx: { stat: { 'nora.trust': 1 }, flag: { nora9: 'truth' }, log: "Saturday afternoon. Your sister asked if it was new." },
          blocks: [
            { t: 'if', cond: "f['incident.tier'] === 'C'", then: [
              { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
                { from: 'wes', text: "yes. new. last night. more than once. somebody stopped me. nobody you love is hurt.", time: '2:19 PM' }
              ] }
            ], else: [
              { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
                { from: 'wes', text: "yes. new. last night. one time. somebody stopped me. nobody you love is hurt.", time: '2:19 PM' }
              ] }
            ] },
            { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
              { from: 'nora', text: "ok.", time: '2:20 PM' },
              { from: 'nora', text: "that's not my ok. that's just ok.", time: '2:20 PM' },
              { from: 'nora', text: "was it for somebody", time: '2:21 PM' },
              { from: 'wes', text: "yes.", time: '2:21 PM' },
              { from: 'nora', text: "a girl", time: '2:21 PM' },
              { from: 'wes', text: "no. two guys.", time: '2:22 PM' },
              { from: 'nora', text: "huh.", time: '2:23 PM' }
            ] },
            { t: 'p', text: "He did not know where she had got *huh.* It was not a Kincaid word. Kincaids said *okay,* and meant six things by it. This meant one thing, and he could not tell which." }
          ] },
        { tag: 'Careful', text: "“i’m ok. i’ll call sunday.”",
          fx: { stat: { 'nora.trust': -1 }, flag: { nora9: 'careful' }, log: "Saturday afternoon. Your sister asked if it was new." },
          blocks: [
            { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
              { from: 'wes', text: "i'm ok. i'll call sunday.", time: '2:19 PM' },
              { from: 'nora', text: "that's the voice.", time: '2:20 PM' }
            ] },
            { t: 'p', text: "Nothing came after it. He looked at the screen until it went dark on its own. Four words, and he had picked every one of them for how it would sound in a kitchen, and she had heard the picking." }
          ] },
        { tag: 'Call', text: "Call her.",
          fx: { stat: { 'nora.trust': 1 }, flag: { nora9: 'call' }, log: "Saturday afternoon. Your sister asked if it was new." },
          blocks: [
            { t: 'p', text: "He went out to the lobby, under the television, and called. It rang until it stopped." },
            { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
              { from: 'nora', text: "not on the phone.", time: '2:17 PM' },
              { from: 'nora', text: "type it.", time: '2:17 PM' }
            ] },
            { t: 'p', text: "He typed it with his left thumb, one letter at a time, because the voice could not get into it that way." },
            { t: 'if', cond: "f['incident.tier'] === 'C'", then: [
              { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
                { from: 'wes', text: "yes. new. last night. more than once. somebody stopped me. nobody you love is hurt.", time: '2:22 PM' }
              ] }
            ], else: [
              { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
                { from: 'wes', text: "yes. new. last night. one time. somebody stopped me. nobody you love is hurt.", time: '2:22 PM' }
              ] }
            ] },
            { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
              { from: 'nora', text: "ok.", time: '2:23 PM' },
              { from: 'nora', text: "that's not my ok. that's just ok.", time: '2:23 PM' },
              { from: 'nora', text: "was it for somebody", time: '2:24 PM' },
              { from: 'wes', text: "yes.", time: '2:24 PM' },
              { from: 'nora', text: "a girl", time: '2:24 PM' },
              { from: 'wes', text: "no. two guys.", time: '2:25 PM' },
              { from: 'nora', text: "huh.", time: '2:26 PM' }
            ] },
            { t: 'p', text: "He did not know where she had got *huh.* It was not a Kincaid word. Kincaids said *okay,* and meant six things by it. This meant one thing, and he could not tell which." }
          ] }
      ] }
    ] },
    { t: 'p', text: "On the lobby television a man in the other team’s colors caught a ball that had been meant for somebody in crimson and ran it all the way back the other way. Nobody in the lobby looked up." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'teddy', items: [
      { from: 'teddy', text: "never mind", time: '2:55 PM' }
    ] },
    { t: 'card', kind: 'time', text: "3:00 PM" },
    { t: 'p', text: "Tack came to the side door at three with two coffees and no hat. Wes had seen him without the cap once before, on a Thursday, in front of a television. His hair was flattened in a ring where it went." },
    { t: 'if', cond: "f.sullyHurt", then: [
      { t: 'p', text: "He had put Sully to bed at the house with the knee up on two pillows and a bag of frozen corn on it, and Herman B lying across the doorway. He said so first, as a report, before anything else." }
    ], else: [
      { t: 'p', text: "He had put Sully to bed at the house, on his side, with a trash can by his head and Herman B lying across the doorway. He said so first, as a report, before anything else." }
    ] },
    { t: 'p', text: "He did not come in, and he did not sit. He held out one of the coffees." },
    { t: 'p', text: "“I ain’t here about what you did. That’s between you and whatever you got. I’m here about one thing.” He did not lower his voice; he never did. “You walked in there knowing. I seen your face crossing that street. That wasn’t a man surprised. How’d you know?”" },
    { t: 'if', cond: "f.teoKnows", then: [
      { t: 'p', text: "“Villarreal says you told him at the doors. Forty seconds. He timed it.” Tack nodded, once. “So you knew before the doors.”" }
    ] },
    { t: 'p', text: "Wes held the coffee. There was a man behind Kilroy’s with a phone in his fist and an ear like a cauliflower, and a sentence that only worked if nobody was told. He could not say it. He could feel himself not saying it, the exact shape of it, like a tooth he was keeping his tongue off." },
    { t: 'p', text: "Tack looked at him for a long time." },
    { t: 'p', text: "“That’s twice. Wednesday you said *can’t yet.*” He let that sit. “It’s yet.”" },
    { t: 'p', text: "He turned to go, and stopped on the step." },
    { t: 'p', text: "“The pop was good, by the way. Tell your girl.” Something nearly moved in his face. “She signs her notes like a deposition.”" },
    { t: 'p', text: "He set the second coffee on the bar of the side door, where Wes would have to pick it up, and went. He did not say *watch check.* There was nothing to check." },
    { t: 'p', text: "Isaiah was in his chair against the wall, on minute six of Hannah’s ten, with the stopwatch on his knee. He had heard; everybody had. He did not ask what happened." },
    { t: 'p', text: "“You still coming to get me Thursday?”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“Then that’s what I need to know.” He looked at the stopwatch, not at Wes." },
    { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
      { t: 'p', text: "“I’m gonna tell my daddy you danced. He ain’t gonna believe it. Nobody in my family ever believed a white boy danced.”" }
    ], else: [
      { t: 'p', text: "“I’m gonna tell my daddy you got that hand in a door.” A beat. “He likes a door.”" }
    ] },
    { t: 'card', kind: 'time', text: "4:00 PM" },
    { t: 'p', text: "Mia came back at four with her mother and the hat with ears. She came straight to him across the floor, the way you go to your own locker." },
    { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
      { t: 'p', text: "She looked at his left wrist, where a pale band of skin was, and then at his face. She did not ask yet. She put a juice box into his hand instead, and went back to her mother to see how he did with it." }
    ], else: [
      { t: 'p', text: "She looked at the tape. She looked at it for a while, with her head on one side. She did not ask yet. She put a juice box in his left hand instead, because she had noticed which one worked, and went back to her mother to see how he did with it." }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Julie Renner', items: [
      { from: 'julie', text: "Owen's coming back Monday the 16th. He asked me to ask if you'd be around. No pressure honey.", time: '4:20 PM' }
    ] },
    { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
      { t: 'p', text: "He read it standing up, in a gym, with a juice box in one hand and the phone in the other and nothing on his wrist. He read it twice. He did not know yet what he would be around as." }
    ], else: [
      { t: 'p', text: "He read it standing up in a gym, with a juice box in one hand and a hand he could not close at the end of the other. He read it twice. He did not know yet what he would be around as." }
    ] },
    { t: 'p', text: "At five Mia went home to sleep, and came for the juice box first, and held it up to the light to check the level. He had not drunk any. She told him so, as a finding. It was the only thing all day he had done exactly right." }
  ],
  next: 'cut_money'
});
