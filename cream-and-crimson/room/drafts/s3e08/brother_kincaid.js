// S3E08 brother_kincaid — "Misinformed" — TIER-1 (Group A, the desk). Fri Feb 19, 11:58 PM (the kitchen, two brothers and the pan);
// Sat Feb 20, 1:40 AM (the back step). Opens where initiation ends (the kitchen by 11:50). Caroline: one text, then voice.
// The 11:58 text VERBATIM (bible). Major e8c8_glad (phone; gladReply received|twice|none): received -> "Entered."; twice [canon] ->
// "The record so shows. Good night, Brother Kincaid." (the first use of the title); none -> no reply sent, nothing comes back.
// Call #40 at 1:40 AM, NINETY SECONDS (card 1:30): "The desk said it would not call. The desk was misinformed about itself." One sentence
// about the hour, nothing about the pin; "Good night, Brother Kincaid." No "Wes"; nothing on the tie, the stairwell or the timer;
// "more to say" not paid. Placed by her; the narration does not enter her. Wes's interior: one clause, that he was glad (NOT a cameBack
// award). calls.count +1 -> 40. keyRing (mitt|accord) read for one clause, true on both roads.
PART('brother_kincaid', {
  title: "Misinformed",
  location: "Lambda Nu · the kitchen, then the back step",
  time: 'Fri Feb 19, 2010 · 11:58 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "By two minutes to twelve the kitchen was down to two brothers and the pan." },
    { t: 'p', text: "The pan was the cast-iron one, on the back burner with the gas off, black and shining with what thirty men had eaten out of it. Nobody washed it. It was the one rule in the house that had never been voted on. The brothers were Wes, at the table in his shirtsleeves with the coat over the next chair, and Brick, at the end of the table, asleep sitting up with his arms folded and his chin on his chest, like a man who had been posted at a door and meant to be found at it. The good knot was still at Wes’s throat. He had stopped crying at about ten. He had then denied it for an hour, and the denying had tired him out more than the crying." },
    { t: 'p', text: "The phone moved on the table." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "The desk is informed there is a new initiate on Jordan Avenue. The desk was not present and is not permitted to know what was said. It would like the record to show that it is glad.", time: 'Fri 11:58 PM' }
    ] },
    { t: 'p', text: "It had come whole, as hers did, every period in its place. It had said on Thursday that it would not call, and it had not called. It had written instead, which under the desk’s rules was a different thing." },
    { t: 'choice', id: 'e8c8_glad', style: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', time: '11:59 PM', prompt: "*It would like the record to show that it is glad.*", options: [
      { tag: 'Receive', text: "“Received. The initiate is glad the desk is glad.”",
        sms: "Received. The initiate is glad the desk is glad.",
        fx: { flag: { gladReply: 'received' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "Entered.", time: 'Fri 11:59 PM' }
          ] },
          { t: 'p', text: "One word. It was the word for a thing that had gone into the record and would stay there." }
        ] },
      { tag: 'Twice', text: "“Brother Kincaid would like the record to show he read it twice.”",
        sms: "Brother Kincaid would like the record to show he read it twice.",
        fx: { flag: { gladReply: 'twice' }, log: "Fri Feb 19, 11:59 PM. Told the desk I read it twice." },
        blocks: [
          { t: 'p', text: "He typed the title himself, slowly, with his thumb, to see how it looked in a sentence. It looked like somebody else’s. Then it looked like his." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "The record so shows. Good night, Brother Kincaid.", time: '12:00 AM' }
          ] },
          { t: 'p', text: "Midnight on the stove clock. She had got it in under the wire, on the Friday, as if that had been the point." }
        ] },
      { tag: 'Let it stand', text: "Let it stand. No reply.",
        noSend: true,
        fx: { flag: { gladReply: 'none' } },
        blocks: [
          { t: 'p', text: "He read it again and did not answer it. It did not ask for an answer. It stood in the thread on its own, complete, and nothing came after it." }
        ] }
    ] },
    { t: 'p', text: "Brick woke at twenty past, looked at the pan, said “Brother,” to it with great dignity, and went up to bed by the back stairs, one hand on the wall." },
    { t: 'p', text: "Wes took the couch off the kitchen, in the little room with the television nobody could get to work and the radiator that knocked. He took the tie off over his head, without undoing it, and hung it on the lamp by the loop, and lay down in his shirt under somebody’s fleece blanket with the new key in his hand. Herman B came in from wherever Herman B went at night, looked at him, decided he was furniture, and lay down against the couch with a sigh like a set of bagpipes going empty." },
    { t: 'p', text: "He slept, or he did something near it." },
    { t: 'card', kind: 'time', text: "SATURDAY, 1:40 AM" },
    { t: 'p', text: "The phone, on the floor, against the dog. He had it before the second ring and was through the kitchen in his socks before the third, and out the back door onto the step, where the cold came up through the concrete into the soles of his feet like news." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: '1:40 AM' }
    ] },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "There was a short silence, of the kind she did not usually allow." },
    { t: 'p', text: "“**The desk said it would not call. The desk was misinformed about itself.**”" },
    { t: 'p', text: "He stood on the step in his shirt. The lot behind the house was white and empty, the Accord a shape under a skin of frost at the end of it, and above the garage roof the sky had the orange in it that a town puts there at night." },
    { t: 'p', text: "“It is twenty minutes to two on a Saturday,” she said. “The desk was told about Fridays only. It was not told about this.”" },
    { t: 'p', text: "He did not say anything. Neither did she, for a while. He could hear that she was somewhere with a door shut, and not on a stair, and that she was not writing anything down." },
    { t: 'p', text: "“**Good night, Brother Kincaid.**”" },
    { t: 'p', text: "“Good night, Whitlock.”" },
    { t: 'beat', text: "*1:30*" },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, log: "Sat Feb 20, 1:40 AM. Call forty. Ninety seconds." } },
    { t: 'p', text: "Ninety seconds." },
    { t: 'p', text: "He stayed out on the step a little longer than the cold made sensible, glad, with the phone in one hand and the new key in the other." },
    { t: 'if', cond: "f.keyRing === 'accord'", then: [
      { t: 'p', text: "It was on the Accord’s ring now, next to the ignition key, as if the house were a thing he might drive somewhere. He had been holding it since he lay down, hard enough to print the teeth in his palm." }
    ], else: [
      { t: 'p', text: "It was on the catcher’s-mitt ring now, the little leather glove turned in toward his palm. He had been holding it since he lay down, hard enough to print the teeth in his hand." }
    ] },
    { t: 'p', text: "Then he went back in, and stepped over the dog, and lay down on the couch, and was asleep before the radiator had finished what it was saying." }
  ],
  next: 'porch_dawn'
});
