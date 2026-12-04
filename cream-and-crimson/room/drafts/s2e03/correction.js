PART('correction', {
  title: "The Second",
  location: "Briscoe Quad · the north stairs, above the fourth-floor landing",
  time: 'Tue Dec 15, 2009 · 11:50 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He was on the step. He had not decided to be. He had gone down the hall to fill a glass at the fountain, and the glass was beside him on the concrete, full." },
    { t: 'p', text: "It was the first stair above the landing. It had yellow paint on the nosing and a penny against the riser, and nothing else. He had looked at a quarter to five this morning, and he looked again now. On the block by his shoulder the two pens said what they said. *Sully was here. Prove it.*" },
    { t: 'p', text: "He had got through Tuesday. It had had a heart in it the size of a thumbnail, in two pieces, in front of four hundred people. It had had an elevator, and a sister’s three words, and three chairs. He had done all of it on his feet. Now it was nearly over, and he was sitting down." },
    { t: 'p', text: "Isaiah was asleep. Accounting was in eight hours. The building had gone quiet in the way of the night before, with a light under every third door and nobody in the halls." },
    { t: 'p', text: "One floor up there was a fire door. He did not look at it. On this floor there was another, with a placard, red on white. He knew what that one said now, down to the telephone number." },
    { t: 'p', text: "The watch was on. He had not taken it off since she told him not to. He noticed that he was not sure which *she* he meant. He stopped noticing." },
    { t: 'p', text: "The phone lay on the tread beside him, where a hand had been flat last night. Over his head the bulb went on going out. The radiator on the landing ticked, and heated nothing. Far down the well somebody let a door go, and it came up four floors as a breath." },
    { t: 'card', kind: 'time', text: "11:58 PM" },
    { t: 'if', cond: "f.yet === 'yet'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
        { from: 'CORRECTIONS DESK', text: "Correction: An item filed early Tuesday ran to two words; the desk stands by the second, and notes it was returned.", time: 'Tue 11:58 PM' }
      ] }
    ], else: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
        { from: 'CORRECTIONS DESK', text: "Correction: An item filed early Tuesday ran to two words; the desk stands by the second.", time: 'Tue 11:58 PM' }
      ] }
    ] },
    { t: 'p', text: "It was one sentence. It had no sign-off. Last Tuesday’s had ended by saying that the desk was closed. This one ended on a period." },
    { t: 'p', text: "He waited for a second one. The screen dimmed, and he touched it, and it dimmed again. He did that three times. There was not one." },
    { t: 'p', text: "He read it the way he had read the last line of a blue book, once for what it said and once for the date. *Filed.* *Stands by.* The second word of two. He did not work out which that was. He knew which that was." },
    { t: 'p', text: "He read it eleven times. He knew the number because he had been at it before, with another one of hers, on the trunk of a car in November. That one had come from Illinois, at three in the morning, and he had answered it none." },
    { t: 'set', fx: { stat: { 'wes.belief': 1 }, flag: { correction12_15: true } } },
    { t: 'choice', id: 'e3c9_reply', style: 'phone', prompt: "*The desk has filed. He has answered these three ways before.*", options: [
      { tag: 'Received', text: "“Received.”",
        fx: { flag: { corrReply: 'received' }, log: "Two minutes to midnight. One sentence. The desk stands by it." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'wes', text: "Received.", time: 'Wed 12:02 AM' }
          ] },
          { t: 'p', text: "It was the word he had sent last Tuesday, about a word in Old French. He had sent it then on his back in a bunk. Tonight it weighed something else, and it took him four minutes to type eight letters and a period." },
          { t: 'p', text: "It went. Nothing came back. Nothing was supposed to." }
        ] },
      { tag: 'Noted', text: "“Noted.”",
        fx: { flag: { corrReply: 'noted' }, log: "Two minutes to midnight. One sentence. The desk stands by it." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'wes', text: "Noted.", time: 'Wed 12:02 AM' }
          ] },
          { t: 'if', cond: "f.yet === 'dry'", then: [
            { t: 'p', text: "It was the same word twice in one day, to the same desk. He had been told the first time that it was not a filing. He could nearly hear a shoulder shake." }
          ], else: [
            { t: 'p', text: "It was the desk’s own word. It had been since September, when it was said over a black notebook, with a pencil. He gave it back to the desk, with a period, and nothing after the period." }
          ] },
          { t: 'p', text: "It went. Nothing came back." }
        ] },
      { tag: 'Again', text: "Don’t reply.",
        fx: { flag: { corrReply: 'none' }, log: "Two minutes to midnight. One sentence. The desk stands by it." },
        blocks: [
          { t: 'p', text: "In November he had not answered one. In December he had said he was sorry for that, across a table, and she had said, “Don’t.”" },
          { t: 'p', text: "So this time not answering was not an omission. It was the other half of a sentence. He put the phone in his pocket with the screen still lit." }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "12:10 AM" },
    { t: 'p', text: "He stayed where he was. He did not ask the desk anything. He had the sentence, and he left it as it had come." },
    { t: 'p', text: "The glass was beside him. He drank it, all of it, since he had been told to. The bulb dipped and held and came back." },
    { t: 'p', text: "Somewhere below, the pipes began." }
  ],
  next: 'cut_clipboard'
});
