PART('tag_thanks', {
  title: "Thanks, Man",
  location: "Briscoe north stairs · the third-floor landing",
  time: "Fri Oct 9, 2009 · 12:40 PM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The landing had been mopped. It smelled of bleach." },
    // ASSEMBLER: the next three sentences must match cold_open's description of this landing word for word. Reconcile with cold_open.js.
    { t: 'p', text: "The third-floor landing had a fire door with a wire-glass panel. It had a window over the lot. Under the window there was a radiator." },
    { t: 'p', text: "There was a square on the linoleum that was cleaner than the rest." },
    { t: 'p', text: "He sat on the top stair, in the jeans. He had gone up to four for the sweatshirt and come back down with it. The navy sweatshirt was on his knee. He had folded it into a square without deciding to, the way a kid from Batesville folded strangers’ clothes." },
    { t: 'p', text: "Six feet away the door of the third-floor lounge was propped open. The television in its cage was on, to nobody." },
    { t: 'p', text: "The radiator ticked. His phone went, once, against his leg." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: '(847) 555-0142', items: [
      { from: '(847) 555-0142', text: "heard you were the one who found him. thanks man. — Reid.", time: '12:44 PM' }
    ] },
    { t: 'if', cond: "f.chicago === 'reid'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: '(847) 555-0142', items: [
        { from: '(847) 555-0142', text: "you're a good dude. always said so.", time: '12:44 PM' }
      ] }
    ] },
    { t: 'set', fx: { flag: { reidNumber: true } } },
    { t: 'p', text: "It was a number he did not have. He had not given his to anyone across the street." },
    { t: 'p', text: "It was lowercase, and it was signed, like a note left under a wiper. Somebody had heard a thing, and had taken the trouble to find ten digits and say so. There was nothing in it to object to. He went over it for something to object to." },
    { t: 'p', text: "He read it. *A good guy does that.* He had thought it on Tuesday, over a card in green ink. He thought it again now. He kept thinking it, the way you press on a tooth." },
    { t: 'card', kind: 'location', text: "The Read lot · 12:44 PM" },
    { t: 'p', text: "The Saab was in the second row. Its passenger door stood open. It had been open since somebody had pushed it out to be sick on the asphalt. The keys were in the ignition. They were not his keys." },
    { t: 'p', text: "Reid Halloran sat half out of the seat, with his feet on the ground. He was in yesterday’s white oxford. The cuffs had been scrubbed until they were pink. He had a phone in both hands and he was typing with his thumbs. They were shaking. It took him three tries to get *found.*" },
    { t: 'p', text: "He hit send. He looked at what he had sent. A girl went by with a laundry basket and said hey, Reid, and he lifted two fingers off the phone to her without looking up, as he would have on any Friday." },
    { t: 'p', text: "The smile came. It was late, and it was for a telephone." },
    { t: 'card', kind: 'location', text: "Read Center · a third-floor window" },
    { t: 'p', text: "Caroline had been home four minutes. She was still in the camel coat. She stood at the window above the lot with the black notebook open against the glass, and watched her boyfriend type. She could not see what. She could see his thumbs." },
    { t: 'p', text: "She looked at the heel of her left hand. There was pencil on it. It had not washed off." },
    { t: 'p', text: "She wrote two things on one line. They were very small. From across a room they could not be read." },
    { t: 'p', text: "Behind her, Ruth Ann sat on the bed with a nursing textbook shut on one finger." },
    { t: 'p', text: "“Caroline. What time did he—”" },
    { t: 'p', text: "“I know what time.”" },
    { t: 'beat', text: "Black." },
    { t: 'if', cond: "s['wes.temperFloor'] > 2", then: [ { t: 'set', fx: { setStat: { 'wes.temperFloor': 2 } } } ] },
    { t: 'end', summary: "Four days. A lawn, a laundry room, a study group that finally met, a Thursday, and a landing at twenty past five. He was already on his side when you got there." }
  ]
});
