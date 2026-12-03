PART('driveway', {
  title: "3:00",
  location: "The Kincaid driveway, under the hoop · Carmel",
  time: 'Fri Nov 27, 2009 · 2:52 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'if', cond: "s['wes.asks'] > 10", then: [ { t: 'set', fx: { setStat: { 'wes.asks': 10 } } } ] },
    { t: 'p', text: "He could not sleep. At ten to three he gave it up and went down the back stairs with his shoes in his hand, on the outside edge of each tread, the way all five of them had learned to." },
    { t: 'p', text: "He sat on the trunk of the Accord in his coat, under the hoop. There was frost on the rim, and the net hung stiff with it. On the back seat behind him were his father’s cables, coiled thumb to elbow, with the card on top. They had ridden there since Tuesday night." },
    { t: 'p', text: "The house had all its windows dark, and he could name who was behind each. Teddy, over the garage. His parents, at the front. Connor’s room, with a walk-on in it, his feet off the end of the bed. Nora’s, with Maggie in it. And Maggie’s, at the end of the hall: a girl from the Region, asleep, by his sister’s report, like a small, confident dog. Connor was on the couch, building character. Nine chairs. In the front hall the whiteboard had a nine on it, over an eight, underlined twice. Eight of them were in there, and the ninth was on a trunk." },
    { t: 'p', text: "One window was not dark. It was the basement’s, level with the grass, and it was still red." },
    { t: 'p', text: "The watch was on. He had had his right hand around his left wrist since the kitchen. He had not decided to. It was how you hold a wrist to take a pulse. He let go of it now, and turned it to the garage light, and read it. Eight minutes to three." },
    { t: 'p', text: "He knew what it was now. For five years it had been a nice old man’s watch, with birdhouses in it. This month it had become a thing his hand went to. Tonight his father had dried his own hands on a dish towel and told him about a sill on Sample Street, and a boy of nine or ten who could hear a strap go down on a painted board from the yard. It was the same watch. It had the same crystal the old man had been so careful of." },
    { t: 'p', text: "He had known that at the sink. He knew it more out here, with the thing running against the bone." },
    { t: 'p', text: "Nobody had ever held his grandfather’s. His father had said so with a hand flat on the counter. Somebody had held this one for thirty hours, and wound it, and set it down on a folding table for him to pick up. He had not understood, on that Sunday, what he was being handed back." },
    { t: 'card', kind: 'time', text: "3:00 AM" },
    { t: 'p', text: "The phone went once, in his coat." },
    { t: 'if', cond: "f.porch === 'forfeit'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
        { from: 'CORRECTIONS DESK', text: "Correction: Tuesday’s forfeit was signed off the record. What it declined to say would also have been accurate. The desk has checked. We regret nothing.", time: 'Fri 3:00 AM' }
      ] },
      { t: 'p', text: "He read it twice." },
      { t: 'p', text: "*What it declined to say.* He had not said it. He had signed for not saying it, on his knee, and she had folded the page in four and put it inside her coat. She did not know what it was. She could not. And the desk had checked it, and called it accurate." },
    ], else: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
        { from: 'CORRECTIONS DESK', text: "Correction: Tuesday’s answer was given off the record. It was also accurate. The desk has checked. We regret nothing.", time: 'Fri 3:00 AM' }
      ] },
      { t: 'p', text: "He read it twice." },
      { t: 'p', text: "There had been two answers on that step, and the sentence did not say which. She did not write sentences that did not say. She had written this one." }
    ] },
    { t: 'p', text: "*We.* The desk said *we* when it regretted an error. He counted who had been on that step. It came to two, and a dog." },
    { t: 'p', text: "And it had come from Illinois. On Monday she had told a room with a necktie in it that the desk did not correct from there. Then she had sat up until three, in a house he had never seen, and done it." },
    { t: 'p', text: "He did not reply." },
    { t: 'p', text: "He had not written to that desk first since October. A reply was not first. He still did not. At the end of the upstairs hall a girl was asleep who had done this buckle with a chipped red nail. Yesterday afternoon she had heard about twenty minutes on a step while he carried her mother’s turkey up the walk behind her, and she had said *Mine.*" },
    { t: 'p', text: "He put the phone back in his coat with the screen still lit. It showed through the wool for a while." },
    { t: 'p', text: "That left the watch. It was two minutes past three by it, and it was on the wrong hole." },
    { t: 'choice', id: 'e10c11_watch', style: 'action', prompt: "*It is your grandfather’s. You know what that means now.*", options: [
      { tag: 'On', text: "Leave it on. As it is.",
        fx: { flag: { watchEnd: 'on' }, log: "Three a.m. A driveway. A correction. You did not answer." },
        blocks: [
          { t: 'p', text: "He put his hands in his coat pockets, one each side, and left it alone." },
          { t: 'p', text: "It stayed where she had put it, a hole tight, a little high on the bone. It was running. He was wearing it, and he knew what it was, and he was wearing it. He had thought the one would push the other out. They sat on the same wrist." }
        ] },
      { tag: 'His own hole', text: "Undo the buckle. Do it up again yourself, on the hole the strap wore.",
        fx: { flag: { watchEnd: 'own', movedHole: true }, log: "Three a.m. A driveway. A correction. You did not answer." },
        blocks: [
          { t: 'p', text: "It was the first buckle he had done since the stairs. The right hand could manage it. It needed two tries at the pin, in the cold, by a garage light." },
          { t: 'p', text: "The pin went where it had gone since he was thirteen. The strap had a crease there to meet it. The watch slid down a quarter inch and sat where it had always sat, on the flat of the wrist. It was a strap, and it was his wrist." },
          { t: 'p', text: "He did not look at the window at the end of the upstairs hall. Then he did. It was dark, like the others." }
        ] },
      { tag: 'Pocket', text: "Take it off. Your own hand, knowing whose hand. Put it in your pocket.",
        fx: { flag: { watchEnd: 'pocket' }, log: "Three a.m. A driveway. A correction. You did not answer." },
        blocks: [
          { t: 'p', text: "He did it slowly, on purpose, to feel every part of it. The pin came back out of the hole. The strap came through the keeper. The weight left the wrist, and the cold came in where it had been, in a band." },
          { t: 'p', text: "Nobody was in front of him. Nobody was in danger. Nothing was counting. It was a man taking care of a watch." },
          { t: 'p', text: "It went into his right front pocket, and ticked against his leg." }
        ] },
      { tag: 'The sill', text: "Go inside. Set it on the sill over the kitchen sink.",
        fx: { flag: { watchEnd: 'sill' }, log: "Three a.m. A driveway. A correction. You did not answer." },
        blocks: [
          { t: 'p', text: "The back door. The kitchen in the dark, and the dishwasher done. The jar of bacon grease was on the sill, and the plant his mother was failing to kill." },
          { t: 'p', text: "He undid the buckle, standing where his father had stood. He set the watch down on the painted board between the jar and the plant, face up, with the strap flat." },
          { t: 'p', text: "He heard it. His father had said that you could not." },
          { t: 'p', text: "He left it there. He went back out to the car, since that was where he had left himself, and sat down on the trunk again with a cold band around his left wrist." }
        ] }
    ] },
    { t: 'p', text: "Down at the level of the grass the red window went dark. His sister had gone to bed." },
    { t: 'p', text: "He stayed where he was. In his coat the screen had gone out by itself, unanswered. He sat in his parents’ driveway in the cold a while longer, under a hoop with frost on it, and the net did not move." }
  ],
  next: 'cut_bird'
});
