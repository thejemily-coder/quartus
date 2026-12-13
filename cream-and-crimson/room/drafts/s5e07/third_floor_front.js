// S5E07 third_floor_front — "Third Floor Front" — standard (b5 TIER-1). Group F. sc 18, cap 1,400.
// Sun Aug 22, 2010, ~2:30 PM – 11:00 PM EDT. The Lambda Nu house, North Jordan. CALL #136 (10:10 PM EDT / 9:10 PM CDT; calls.count +1).
// b1 who is back: Drew Lindquist (president, clipboard), Rhett (two days, bored), Teo with the L.N. TREASURY ledger, an unnamed sophomore.
//    Naveen is a GUEST (Bloomington townie, not a brother: SERIES_CANON; matches open_for_business). Cole Mahler is ZETA CHI (suspended);
//    he is at the kitchen screen door to borrow the hand truck (matches the_crossing: Cole and Naveen still arguing Saturday). Sully back
//    Thursday. Kelsey / Lindsay not seen.
// b2 the tarp off the glider; Drew's work chart; the bunker smelling like May. Rhett: "Strand notes the Desk's chair has been uncovered."
//    Nobody picks it up. Wes does not answer. (No "reserved seating" aloud: s5DrewReserved stays open_for_business's.)
// b3 kitchen politics: Coats / Ellsworth, wrong in both directions (Naveen's number too high, Cole's too low; no invented facts); it drifts
//    to Illinois; Wes corrects one fact with what she told him on Tuesday (one_count #134: the family bank "failed in April") and does not
//    say where he got it.
// b4 unpacking: Nora's print keyed on m8 s5NoraPrint (wall | box | ask; written in the_twenty_first); the Sheaffer and the Skrip; the
//    binder on the shelf, unopened (on s5ColinInk 'ink' Colin already shelved it Friday); the Hamilton on the sill.
// b5 CALL #136: the first from this room. Where the window faces; she asks for the street; he gives it kerb to kerb (the near kerb and
//    the Accord; the walk; Zeta Chi and its paper; the maple; the far kerb with the lamp over it and nothing under it: the seam for
//    discreetly b6, thursday, the_crossing). "I know that street." The trustees piece runs in the morning under her own name; she is not
//    nervous and says so twice. Jim: the kerb in two sentences; she does not ask what the sentence would have been. NO "Wes" from her.
// b6 (Q10) the house goes to bed by eleven against Drew's eight o'clock chart; he goes down and unlocks the back stair door; no thought
//    (seam: Whitney's text; discreetly opens the SAME NIGHT at 11:35 PM; next is now 'discreetly', then her_own_name Mon 5:00 AM).
// NEVER: Whitney's name in the house; tonight told to Caroline; a party; the column; the promise; Reid.
// Flags: none new.
PART('third_floor_front', {
  title: "Third Floor Front",
  location: "Bloomington · the Lambda Nu house",
  time: 'Sun Aug 22, 2010 · 2:30 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "By the middle of the afternoon the house had started to come back, a few men at a time, the way a town comes back after a flood: the ones with trucks first." },
    { t: 'p', text: "Drew Lindquist had a clipboard and a work chart in three colors and the face of a man who had been president for four months and had spent all four of them thinking about August. Teo Villarreal was at the dining-room table with the green ledger that said *L.N. TREASURY* on the spine, entering a new shower curtain to the cent and saying the figure aloud like a rosary. A sophomore was carrying a mattress up the front stairs by himself, to be seen doing it. Sully was not back until Thursday. He had texted so from Chicago, at five that morning, with a number." },
    { t: 'p', text: "Rhett Strand had been back for two days and was already bored with all of it. He was on the porch in seersucker, supervising the removal of the tarp from the glider by not touching it." },
    { t: 'p', text: "The tarp came off. The glider was there underneath, as it had been since May, with both its cushions and the dip in the left one. Rhett regarded it for a moment over the top of his sunglasses." },
    { t: 'p', text: "“Strand notes,” he said, to the porch at large, “that the Desk’s chair has been uncovered.”" },
    { t: 'p', text: "Nobody picked it up. Drew wrote something on the chart. The sophomore came out for another mattress. Wes folded the tarp in half, and in half again, and carried it down to the bunker, which still smelled of May: concrete, Army canvas, a coffee can of sunflower hulls Tack had left on the shelf, as if he might be back for them. Wes did not answer Rhett. Rhett had not expected him to. He had said it for the porch." },
    { t: 'card', kind: 'time', text: "6:40 PM · the kitchen" },
    { t: 'p', text: "Naveen Krishnamurthy was not a brother and had never let that keep him out of a kitchen. He had come by to see what had changed, for the page, and had stayed for the free pizza from Drew’s petty cash. Cole Mahler was standing on the far side of the screen door with his hands in his pockets. He had come across Jordan to ask whether he might borrow the hand truck, because the house he belonged to was no longer allowed the use of anything it owned. He and Wes had nodded at each other twice that summer. They nodded a third time. Then Naveen said the word *Ellsworth* and Cole could not leave." },
    { t: 'p', text: "They were wrong in both directions. Naveen had the sheriff by five and was prepared to explain it with a map of Indiana drawn in Parmesan on the counter. Cole had Coats by twenty, on the grounds that his father had Coats by twenty. Neither of them had a source. Both of them had a great deal of feeling." },
    { t: 'p', text: "“At least it’s not Illinois,” said Cole, through the screen. “Their guy’s family bank went under last year.”" },
    { t: 'p', text: "“April,” said Wes, from the refrigerator. “This April.”" },
    { t: 'p', text: "They both looked at him. Naveen looked at him with the face he kept for the page. Wes got a Coke out and shut the refrigerator and did not say where he had got April. He had got it on Tuesday, on a slab north of Indianapolis, from somebody standing on a courthouse plaza who had her own state’s Senate race by heart." },
    { t: 'p', text: "Cole got the hand truck. Naveen redrew Indiana." },
    { t: 'card', kind: 'time', text: "9:30 PM · the third floor front" },
    { t: 'p', text: "He unpacked by the light of one lamp, with the box fan going in the window, pulling Jordan in through the screen." },
    { t: 'if', cond: "f.s5NoraPrint === 'wall'", then: [
      { t: 'p', text: "Nora’s print went up first, on the wall over the desk, with two pushpins he had taken off Drew’s work chart: the back porch at six in the morning, his boots on the step, nobody in them. It looked like a window onto a different morning." }
    ], else: [
      { t: 'if', cond: "f.s5NoraPrint === 'box'", then: [
        { t: 'p', text: "Nora’s print stayed where he had put it, flat in the top of the box, under its sheet of tissue: the back porch at six in the morning, his boots on the step, nobody in them. He looked at it and put the lid back on and slid the box under the bed, where it would keep." }
      ], else: [
        { t: 'p', text: "Nora’s print went on the desk, propped against the wall: the back porch at six in the morning, his boots on the step, nobody in them. *Because nobody’s in it and you can tell who.* He moved it an inch to the left, so that it was not in the lamp’s glare." }
      ] }
    ] },
    { t: 'p', text: "The Sheaffer went on the desk, and the second bottle of Skrip beside it, with its seal unbroken. The Hamilton went on the sill, face up, by the fan." },
    { t: 'if', cond: "f.s5ColinInk === 'ink'", then: [
      { t: 'p', text: "The binder was already on the shelf, where Colin had put it on Friday, squared to the edge. He left it there, shut." }
    ], else: [
      { t: 'p', text: "The binder went on the shelf, squared to the edge, the way Colin would have put it. He did not open it." }
    ] },
    { t: 'p', text: "At ten past ten the phone went." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Sun 10:10 PM' }
    ] },
    { t: 'p', text: "“Corrections,” said Caroline. “You are there. I can hear a different fan.”" },
    { t: 'p', text: "“It’s a box fan.”" },
    { t: 'p', text: "“It was a box fan in Carmel. This one is in a larger room and does not care for you yet. Where does the window face?”" },
    { t: 'p', text: "“Jordan. The front.”" },
    { t: 'p', text: "There was a pause, the length of a person taking that down. “Then tell me the street. From your side across. Leave nothing out; I shall know.”" },
    { t: 'p', text: "He got up and stood at the window, with the fan blowing his shirt against him, and gave it to her kerb to kerb. Under him, the near kerb, with the Accord backed into it, nose to the lane, and a wet patch on the concrete where a bag of ice had been. The walk, and the untrimmed hedge. Then Jordan itself, empty, two lanes and a yellow line, a pizza box somebody had dropped on the crown of the road and every car since had politely gone round. Then the far side: the Zeta Chi steps, and the paper on the door going gray under the porch light, and the big maple in their yard that dropped its seed-wings on both houses alike. And the far kerb, with a streetlamp over it, and nothing parked under the lamp. There were moths in it already." },
    { t: 'p', text: "She was quiet for the whole of it. When he stopped she let the line be open for a moment." },
    { t: 'p', text: "“I know that street,” she said." },
    { t: 'p', text: "That was all she said about it. He heard a drawer in Lake Forest open and shut." },
    { t: 'p', text: "“The trustees run in the morning,” she said. “Page one, Pohl says, if nobody is arrested overnight. Under my own name. I am not nervous.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“Six hundred and twelve words, and every one of them is accurate, and I have read it eleven times, and there is one comma in the fourth paragraph I should still like back.” A breath. “I am not nervous. I said that already. I am saying it twice so that it will be on the record twice, which is how a thing becomes true at the *Daily Student*.”" },
    { t: 'p', text: "He did not tell her she sounded nervous. She knew how she sounded. She had been listening to herself for nineteen years." },
    { t: 'p', text: "“And the move,” she said." },
    { t: 'p', text: "He told her about his father at the kerb in two sentences, because two were all there were. “He started to say something at the car, with the engine running. He didn’t finish it, and then he told me to call my mother on Sundays and gave me a bag of ice.”" },
    { t: 'p', text: "There was a silence on the line. She was holding the first sentence by the edges, so as not to leave marks on it. She did not ask what the sentence would have been. She did not ask anything." },
    { t: 'p', text: "“A bag of ice,” she said at last, “is a perfectly good sentence. My father has never once given me ice.”" },
    { t: 'p', text: "They talked for half an hour more, about nothing that would ever be printed: the comma, the fan, a goose on the lawn in Lake Forest that appeared to have taken a lease. At a quarter to eleven she said good night, and he said it back, and the line closed." },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "By eleven the house had gone to bed. It was the first night of a work week, and Drew’s chart began at eight in three colors, and Drew had read the first line of it aloud at supper twice. Teo’s light went out under his door. Rhett had retired at ten, announcing from the landing that Strand did not lift furniture on fewer than nine hours. The sophomore had been asleep since the second mattress. Above the second floor there was nobody but Wes; the room next to his was Sully’s, and Sully was in Chicago until Thursday." },
    { t: 'p', text: "He went down the back stair in his socks, in the dark, and turned the bolt on the door at the bottom so that it was open, and went back up, and did not think very hard about it." }
  ],
  next: 'discreetly'
})
