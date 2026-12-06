// S3E04 cole_gym — "Standing Up" (GYM road; canon expectation). Group D (Opus). heat 0.
// e4c9_silence: coleWait ('waited'|'column'|'church'); cole.thaw +1 on waited or church (clamp 9). coleAsked ◆.
// coleSaid read from cole.thaw after the choice: >= 8 "Twice." / else "Once that I'm sure of." Verbatim: "I'm not going to tell you that." / "Then say that."
// "Three weeks" to the pin, never ten days. Wes never tells him what to say; Wes never names Grant; nobody else in the weight room.
// Cole knows nothing of Nora or a photograph (sealed). Sully: thirty. Isaiah's three lines at the end are the beat's. No weather.
PART('cole_gym', {
  title: "Standing Up",
  location: "The SRSC · the far court, then the free weights",
  time: 'Wed Jan 27, 2010 · 5:30 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "5:15 AM" },
    { t: 'p', text: "He had slept four hours, and the four had been on the wrong side of a telephone call that ended at ten to one. It did not matter. Catchers slept in buses. He put his shoulder into the left door of the SRSC and it gave with its cooler-lid sound, and the rubber smell came out to meet him like a dog that had waited up." },
    { t: 'p', text: "Isaiah had the court with the dead light. He was on form shooting, ten minutes of it, elbow in, the doctor’s restriction kept like a route, and he did not look round when Wes went under the basket." },
    { t: 'p', text: "“Don’t narrate,” Isaiah said." },
    { t: 'p', text: "“I haven’t said anything.”" },
    { t: 'p', text: "“You came in fixing to.” Up, and in. “Rebound.”" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "thirty.", time: 'Wed 5:15 AM' },
      { from: 'wes', text: "thirty.", time: 'Wed 5:15 AM' }
    ] },
    { t: 'p', text: "Thirty. A month, near enough, of a man in Beverly sitting on the edge of a bed in the dark and typing a word with great care. Wes sent it back and set the phone on his folded sweatshirt and fed Isaiah the ball at the elbow." },
    { t: 'p', text: "Through the glass at the end of the court the weight room was lit and nearly empty. The woman in the Purdue sweatshirt was on her rower. The man in knee socks was wiping a machine he had not used yet. And at the far rack, by the mirrors, with his back to the room, was Cole Mahler." },
    { t: 'p', text: "He had been there every morning since the first week of January. Wes had worked it out without trying, the way you work out a pitcher’s habits from the dugout: a Zeta pledge, at this hour, in this building, across campus from his own house, so that nobody in his own house would ever watch him lift. Wes had not once crossed the glass. It had not been his to cross." },
    { t: 'p', text: "Today it was." },
    { t: 'p', text: "He had asked Owen Renner on a third-floor landing on the eighth of January, with the cost said first, and Owen had added the one cost he left out, and then said yes, twice conditioned, and then: *Thanks for doing it standing up.* The second condition had a name in it. Wes had carried the name since, the way you carry a ball you have not decided where to throw. There was no throwing this one. You walked it over and put it in the man’s hand." },
    { t: 'p', text: "He gave Isaiah one more ball and then did not go back under the basket. Isaiah caught it and held it on his hip and did not ask." },
    { t: 'card', kind: 'time', text: "5:30 AM" },
    { t: 'p', text: "Cole saw him in the mirror before he was through the door. Wes watched him see it: the bar halfway up, the eyes going to the glass, a decision made between one rep and the next. Cole did not finish the set. He racked the bar, carefully, both hooks, and sat up, and stood. He was on his feet before Wes had crossed the rubber." },
    { t: 'p', text: "That was how it was done. Nobody had to say so. Both of them standing." },
    { t: 'p', text: "Cole had the Greyhounds lanyard round his neck with a key on it, and a Carmel lacrosse shirt worn thin at the collar, and his brother’s shoulders. He looked at Wes the way he had looked at him in September on Jordan, and then, which was new, the way he had looked at him over a pew in December: as though there were a bill between them and neither knew who had the pen." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Owen’s going to the Dean,” Wes said. “Franklin Hall, a week from today. He said you get asked first. I’m asking.”" },
    { t: 'p', text: "Cole did not answer him. He looked past him, at the mirror, at the two of them in it. A long look. The man in knee socks finished wiping his machine and went on to the next." },
    { t: 'p', text: "“…What do you want me to say?”" },
    { t: 'p', text: "There it was. Wes had known it would come; he had known since Monday on the porch, when Colin read Julie Renner off the back of his hand. It was the only question in the building. It would have been easy to answer. It would have been easy to be kind, or useful, or to put one word in another man’s mouth and call it help. He had once written a word on a form because somebody who loved him had chosen it for him at a kitchen table. He knew what that cost, and when the bill came." },
    { t: 'p', text: "“I’m not going to tell you that.”" },
    { t: 'p', text: "Cole’s jaw moved. He looked at the bar on the hooks as if it had said something." },
    { t: 'choice', id: 'e4c9_silence', style: 'dialogue', prompt: "*He has asked. Cole has not answered. The silence is Cole’s.*", options: [
      { tag: 'Wait', text: "Wait it out.",
        fx: { flag: { coleWait: 'waited' }, log: "Asked Cole at the SRSC. He'll go." },
        blocks: [
          { t: 'if', cond: "(s['cole.thaw'] || 0) < 9", then: [
            { t: 'set', fx: { stat: { 'cole.thaw': 1 } } }
          ] },
          { t: 'p', text: "He said nothing else. He stood with his hands at his sides and let it be Cole’s." },
          { t: 'p', text: "He counted, because he was a catcher and that was what you did with a silence: you counted it, so it could not count you. Four. The rower went on. Nine. On the court behind the glass a ball went through a net, once, and was not followed by another. Fourteen. Cole breathed out through his nose. Seventeen. Nineteen." },
          { t: 'p', text: "At nineteen Cole looked away from the mirror and at him." }
        ] },
      { tag: 'Truth', text: "“Owen’s mother keeps a list. There’s a column on it for who asked.”",
        fx: { flag: { coleWait: 'column' }, log: "Asked Cole at the SRSC. He'll go." },
        blocks: [
          { t: 'p', text: "“Owen’s mother keeps a list,” Wes said. “There’s a column on it for who asked.”" },
          { t: 'p', text: "“Jesus.”" },
          { t: 'p', text: "It was true, and it landed like a bill under a windshield wiper. Cole put a hand flat on the upright and kept it there. Wes did not know whether he had ever met Julie Renner. He did not need to have met her. A column was enough." },
          { t: 'p', text: "“A column,” he said." },
          { t: 'p', text: "“Yes.”" }
        ] },
      { tag: 'Remind', text: "“You took my hand in a church.”",
        fx: { flag: { coleWait: 'church' }, log: "Asked Cole at the SRSC. He'll go." },
        blocks: [
          { t: 'if', cond: "(s['cole.thaw'] || 0) < 9", then: [
            { t: 'set', fx: { stat: { 'cole.thaw': 1 } } }
          ] },
          { t: 'p', text: "“You took my hand in a church.”" },
          { t: 'p', text: "Cole’s eyes came off the mirror." },
          { t: 'p', text: "“In front of my mother.”" },
          { t: 'p', text: "“Yes.”" },
          { t: 'p', text: "Christmas, the vigil, a hand held out over a stranger’s shoulder until somebody took it. Cole had told him on a deck not to make it a thing, and he had not made it a thing, and here it was anyway, between the dumbbells, being a thing." }
        ] }
    ] },
    { t: 'if', cond: "(s['cole.thaw'] || 0) >= 8", then: [
      { t: 'set', fx: { flag: { coleSaid: 'twice' } } },
      { t: 'p', text: "Cole said it to Wes, not to the mirror." },
      { t: 'p', text: "“I said call. Twice.”" }
    ], else: [
      { t: 'set', fx: { flag: { coleSaid: 'once' } } },
      { t: 'p', text: "Cole said it to the mirror." },
      { t: 'p', text: "“I said call. Once that I’m sure of.”" }
    ] },
    { t: 'p', text: "“Then say that.”" },
    { t: 'p', text: "Cole looked at him as if that were not an answer he had been told was available. Then he nodded, very slightly, the way a man nods at a price." },
    { t: 'p', text: "“They’ll know it was me. My house.”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“I get my pin in three weeks.”" },
    { t: 'p', text: "“I know.”" },
    { t: 'p', text: "There was a forty-five on the floor by the bench, out of place. Cole bent and picked it up and put it back on the tree, on its own peg, square, and turned it until the lettering faced out. He did it the way Wes imagined his father filed something: as though there would be a hearing about it later and he meant the record to be clean." },
    { t: 'p', text: "“I’ll go,” he said. “Not the same day as him. The day after. Thursday.”" },
    { t: 'p', text: "“I’ll tell him.”" },
    { t: 'p', text: "Wes had his hand halfway to saying the next thing. Cole saw it coming and stopped it without looking up from the plates." },
    { t: 'p', text: "“Don’t thank me. I didn’t do it standing up the first time.”" },
    { t: 'p', text: "He picked up his towel and his key and went out the far door, to the locker room, at an ordinary walk. He did not look back through the glass. Nobody had seen any of it but the mirror." },
    { t: 'p', text: "Wes stood where he had stood for another moment. The forty-five faced out on its peg. On the rower the woman in the Purdue sweatshirt pulled, and slid, and pulled, and the radio in the ceiling started its ninth song of eleven, and nothing about the room said that anything had happened in it." },
    { t: 'set', fx: { flag: { coleAsked: true } } },
    { t: 'p', text: "Wes went back through to the court. The ball was where he had left it, on Isaiah’s hip. Isaiah had been watching through the glass the whole time and had made no effort to look as if he had not." },
    { t: 'p', text: "“That the brother’s brother?”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "Isaiah considered the glass, and the empty rack beyond it, for about as long as it took to decide not to discuss it." },
    { t: 'p', text: "“Hm.” He put the ball up. “Rebound.”" },
    { t: 'p', text: "It went in. Wes was under it." }
  ],
  next: 'lounge_union'
});
