PART('after_dock', {
  title: "The Long Way Round",
  location: "Briscoe’s lot · Fee Lane · Jordan Avenue",
  time: 'Mon Dec 14, 2009 · 5:20 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'if', cond: "f.daniOkay === 'ask'", then: [
      { t: 'p', text: "He went the long way round the building, because she had asked him to." }
    ], else: [
      { t: 'p', text: "He went the long way round the building. The lobby had glass in it." }
    ] },
    { t: 'p', text: "The long way was the service road, past the dumpsters and the steam vent and the bike racks with a front wheel locked to one of them and nothing else left of the bike. It was the last of the light, the part when the streetlights have come on and are not doing anything yet. Last week’s ice lay along the curb in gray ridges, salted down to grit. He had the Tupperware under his arm like a football. Every few steps the lid clicked against the tub." },
    { t: 'p', text: "He did not look up at the fifth floor. He knew which window. He kept his eyes on the curb." },
    { t: 'p', text: "At the corner of the lot he found he had the phone out. He had not decided to get it out. His thumb had done it, the way it did the buckle, and now the screen was lit in his hand and showing him the list." },
    { t: 'p', text: "The top thread was the floor, forty-one messages deep, arguing about a golfer. Juice had an opinion. Naveen had a link. Below that was his mother, Sunday, about a foil pan. Below that, a thread he did not let his eyes rest on, because it was closed now until January and he had agreed to that out loud." },
    { t: 'p', text: "Below that: CORRECTIONS DESK. Tuesday. The last line in it was his own. *Received.* Above it, where he could not see it without opening the thread, was the line he had answered. *The desk is closed.*" },
    { t: 'p', text: "His thumb was over it. It stayed there. A car came through the lot with its high beams on and lit him up, and went on." },
    { t: 'p', text: "He knew what he would type. He could see it. He could see her reading it on the BlackBerry, at a desk, with a pencil in her other hand, and putting the pencil down. That was as far as he could let it go. Past that it was a thing he would be asking her to carry, and he had been handed enough tonight to know the weight of one." },
    { t: 'choice', id: 'e3m1_where', style: 'action', prompt: "*One person.*", options: [
      { tag: 'Her', text: "Text Whitlock.", cond: 'false', lockedHint: "Not tonight. Not as the second call. Not with this on him." },
      { tag: 'Jordan', text: "Go to the house.",
        fx: { flag: { monWhere: 'house' } },
        blocks: [
          { t: 'p', text: "He put the phone in the left pocket, in with the cap and the lanyard. It went down on top of them and the three of them sat there against his hip, a felt thing and a nylon thing and a thing that lit up." },
          { t: 'p', text: "He went in by the north door and up to four two flights at a time, and set the Tupperware on his desk on top of the accounting book, and his card beside it out of habit. He did not look at the landing between three and four. He did not stop. Then he walked." }
        ] },
      { tag: 'Four', text: "Go up to four first. Isaiah.",
        fx: { flag: { monWhere: 'four' } },
        blocks: [
          { t: 'p', text: "He went in by the north door and took the stairs, and did not look at the landing between three and four." },
          { t: 'p', text: "4N-12 was dark. On the whiteboard, in Isaiah’s block capitals: *FILM 5–7. THEN CHEM. EAT.* Down the hall Sully’s door was shut, with a strip of light under it and no sound behind it at all." },
          { t: 'p', text: "He set the Tupperware on his desk, on top of the accounting book. He emptied his jeans beside it the way he did every night, keys, card, a pen, and then looked at the little pile, because it was not night. He put the keys back." },
          { t: 'p', text: "Then he could not be in the building. She was in it. One floor up, with the door shut." },
          { t: 'p', text: "He went back down the stairs, and walked." }
        ] }
    ] },
    { t: 'p', text: "Fee Lane, then Tenth, then Jordan. Somebody on a bike rang a bell at him and he stepped aside for it a second late." },
    { t: 'p', text: "Jordan Avenue at twenty to six. The limestone house had every window lit and nobody on the porch. It was finals. Across the street Zeta’s side lot was full, a car to every line." },
    { t: 'p', text: "He did not look at it." },
    { t: 'p', text: "He looked at it. It was a lot full of cars. There was no Saab in it, no one yellow headlight. He noticed that he had checked. He went up the walk." }
  ],
  next: 'house'
});
