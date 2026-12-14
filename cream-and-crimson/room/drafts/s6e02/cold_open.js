// S6E02 cold_open — "Not Here" — TIER-1 ★ (DECISIONS S6E02-1: the window seat, two coffees, "Not here."). Group A. sc 1, target 750, cap 800.
// Sat Sep 4, 2010, 9:00 AM. The Lambda Nu library; the front hall; the porch; the corner of Tenth. The house asleep.
// m1 s6e02m1_nothere (up | where | coffee) -> s6e2NotHere. No fx. "Not here." is fixed on every option.
// E1 READ P1: ONE if-block on s6CourtneyMorning (porch | library): what the window seat is to him.
// NEVER: a touch; a kiss; "last night"; her saying why she came; any brother awake; the word "careful" in prose (the title card only).
// Caroline exterior only. Ends on a time card and the title.
PART('cold_open', {
  title: "Not Here",
  location: "Phi Lambda Nu · the library",
  time: 'Sat Sep 4, 2010 · 9:00 AM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "He came down at nine. He had not slept past five in a week, and there was nothing on the third floor but a made bed and a fan." },
    { t: 'p', text: "The house had had a Friday. There was one shoe on the stairs, a loafer, lying on its side on the landing as if it had been shot. The speaker was still in the front-room window with its back to the room. Somebody had left the hall light on and the sun had come in over it and made it pointless. It was a day and a half since the pong table. Nothing in the house looked as though it remembered." },
    { t: 'p', text: "He had not seen her since the corner of Tenth, eleven hours before. He had not been told that he would." },
    { t: 'p', text: "The library door stood open." },
    { t: 'p', text: "It was the front room on the ground floor, and at that hour it had the only clean light in the house. The sun came in flat across the long table, where nobody had ever studied, and showed the rings on it. The room smelled of old paper and a little of Friday’s beer, which had come under the door in the dark, as it always did, and would be gone by noon." },
    { t: 'p', text: "She was in the window seat. She sat with her back against the frame and her knees up, and her shoes were on the floor under her, side by side. There were two paper cups on the sill. The front door was never locked, and she had come in by it while thirty men slept, and had sat down in the one room that could be seen from the walk. She had the look of a person who had decided to be seen doing nothing." },
    // E1 READ P1 — s6CourtneyMorning (porch | library): the seat's history. One block; both values written.
    { t: 'if', cond: "f.s6CourtneyMorning === 'library'", then: [
      { t: 'p', text: "He knew the seat. He had sat in it himself at twenty to six on Friday morning, with his knees drawn up, as hers were now, and had listened to his own front door being shut with great care. That was twenty-seven hours ago. She had her back against the same piece of wood. She could not know it. He stood in the doorway and knew it for both of them." }
    ], else: [
      { t: 'p', text: "The house had a name for that seat. Drew had typed *reserved seating* under a picture of the porch in August, and the words had come indoors and settled there, on the one cushion nobody else used. Wes had never sat in it. He had no history with it at all. It was only the place where she was." }
    ] },
    { t: 'p', text: "She wore the gray skirt and the white shirt, and the gold watch. Her hair was in order. He looked for the gate anywhere on her, the road or the stone or the eleven minutes after, and he found it in one place only. She did not say good morning. On every morning that he had known her she had said it first, and had generally had a second sentence ready behind it." },
    { t: 'p', text: "He came in as far as the long table and sat down on the edge of it. The composites looked down from the walls, forty years of boys in ties." },
    { t: 'p', text: "She took one cup from the sill and held it out to him at the full length of her arm. It kept the distance between them a cup long." },
    { t: 'choice', id: 's6e02m1_nothere', style: 'action', prompt: "She is holding out a coffee. The house is asleep over both of you.", options: [
      { tag: 'Quiet', text: "Get up. Say nothing.",
        fx: { flag: { s6e2NotHere: 'up' }, log: "Sat Sep 4. She was in the library window at nine with two coffees. I got up and said nothing." },
        blocks: [
          { t: 'p', text: "He got up off the table. He had not reached the cup when she spoke." },
          { t: 'p', text: "“Not here.”" },
          { t: 'p', text: "It was two words, said low. She looked at the ceiling as she said them. He took the cup by the rim, above her fingers, and said nothing at all." }
        ] },
      { tag: 'Plain', text: "“Where.”",
        fx: { flag: { s6e2NotHere: 'where' }, log: "Sat Sep 4. She was in the library window at nine with two coffees. I asked her where." },
        blocks: [
          { t: 'p', text: "“Not here,” she said." },
          { t: 'p', text: "It was two words, said low. She looked at the ceiling as she said them." },
          { t: 'p', text: "“Where.”" },
          { t: 'p', text: "She did not answer that. She held the cup where it was until he came and got it, by the rim, above her fingers." }
        ] },
      { tag: 'Wait', text: "Take the coffee first.",
        fx: { flag: { s6e2NotHere: 'coffee' }, log: "Sat Sep 4. She was in the library window at nine with two coffees. I took mine before either of us spoke." },
        blocks: [
          { t: 'p', text: "He got up and took the cup, by the rim, above her fingers. It was hot. She had not been there long." },
          { t: 'p', text: "“Not here,” she said." },
          { t: 'p', text: "It was two words, said low. She looked at the ceiling as she said them. He drank some of the coffee, since it was the one thing he had been given to do." }
        ] }
    ] },
    { t: 'p', text: "Over the ceiling there were thirty men asleep, and one of them was the president, and one of them wrote things down." },
    { t: 'p', text: "She put her feet to the floor and put her shoes on, the left and then the right. She took her own cup from the sill. She went past him and out through the front hall, and she did not hurry, and she did not look to see whether he came." },
    { t: 'p', text: "He followed her out of his own house at nine in the morning. Sully’s door was shut. Through the kitchen arch he could see the chart on the refrigerator, under its crooked magnet, with yesterday’s number on it and not yet today’s." },
    { t: 'p', text: "The two chairs stood on the porch against the wall, the one with the tape and the one with the paint. Neither of them looked at the chairs." },
    { t: 'p', text: "The Saab was not at the curb. He looked up the street and down it, and then he understood, and followed her to the corner. It was round on Tenth, where she had let him out the night before, and the top was up. Last night it had been down all the way to the gate. He had seen that top up perhaps twice since he had known the car." },
    { t: 'p', text: "It was the first precaution. Nobody had yet given it a name." },
    { t: 'card', kind: 'time', text: "SATURDAY, SEPTEMBER 4 · 9:14 AM" },
    { t: 'card', kind: 'act', text: "CAREFUL" }
  ],
  next: 'careful'
});
