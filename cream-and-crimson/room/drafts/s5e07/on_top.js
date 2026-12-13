// S5E07 on_top — "On Top" — TIER-1 · [S] · EXTERIOR CUTAWAY (Q6: the only one of her side). Group B. sc 25, cap 700.
// Fri Aug 27, 2010, 8:14 PM CDT (= 9:14 PM EDT, the minute Kasia comments in open_for_business). Lake Forest, Green Bay Road, her room.
// CAMERA ONLY: she does not speak; no thought, wish, feeling or decision is narrated; nothing she "knows" is stated.
// b2 [S] THE HOLD DRAFT: a document window, title bar HOLD; one long scroll, nothing readable; closed without a keystroke. (The Fifth Paper, touched once.)
// b3 News Feed (laptop: no Places on a BlackBerry): the check-in quoted EXACTLY from open_for_business: "Rhett Strand is at Phi Lambda Nu" /
//    "the Desk's porch. open for business." / Drew Lindquist: "reserved seating" / Kasia Kowalczyk: "THE DESK??" / Bernadette Travers: "Kasia. Call me."
//    (9:16 EDT = 8:16 CDT: it arrives while she is looking). ONE if-block on s5PlacesTagged (E7's own c13, not E6): tagged -> "with Wes Kincaid" in
//    the line; untagged -> his name is not in it. They are NOT Facebook friends; Rhett is a stranger to her feed; the story reaches her through Kasia. No girl in it.
// b5 the gray LAMBDA NU sweatshirt ("in transit" since spring) out of the drawer; the old Bold under it, left; folded once; last open box; ON TOP.
// b6 tape; the tie-wire on her watchband; light off. fx caroline.jealous +1 (guarded at 30; her side only).
// DEVIATION (flagged in the hand-back): the sheet's "a word she has never been told is hers" is NOT written. She has been "the Desk" to her face
//    since March (s4e03: Wes "Morning, Desk."; Rhett "Desk. Where's Kincaid tonight?"). The camera shows the word, public, on a map; it says nothing of what she had or had not been told.
// NEVER: her thoughts; a decision; Meredith; Reid; the matchbook; the drive.
// Flags: s5CaroSawPlaces, s5HoldOpened.
PART('on_top', {
  title: "On Top",
  location: "Lake Forest, Illinois · Green Bay Road",
  time: 'Fri Aug 27, 2010 · 8:14 PM CDT',
  pov: 'ensemble',
  heat: 1,
  blocks: [
    { t: 'card', kind: 'location', text: "LAKE FOREST" },
    { t: 'p', text: "The room was three-quarters gone. The canopy was still up over the bed, where it had been since she was nine. Under it stood eleven boxes. Ten were taped. The shelves had pale places on them the shapes of books." },
    { t: 'p', text: "On the desk were a roll of tape, a single key on a leather fob, the new black telephone face down, and the laptop, open, under a lamp with a green shade. The window behind it still had some evening in it." },
    { t: 'p', text: "There was a document on the screen. The bar across the top of the window gave its name in four capitals: *HOLD.*" },
    { t: 'p', text: "Caroline Whitlock sat in front of it with her hands in her lap. Then she put two fingers on the trackpad and drew them down, and the document went up the screen. It went for a long time. It was close-typed and it went too fast to read a line of, gray and steady, like a wall seen from a train. It was long. When it stopped at the bottom she looked at the last of it for a moment. Her hands did not go to the keys. She closed the window, and it asked her nothing, because nothing in it had been changed." },
    { t: 'set', fx: { flag: { s5HoldOpened: true } } },
    { t: 'p', text: "Behind it was the blue bar, and News Feed." },
    { t: 'p', text: "At the top was a story that had no business there. It belonged to a man who was not her friend. It had come to her through somebody who was: a small square photograph of Kasia Kowalczyk, grinning, beside two words in capitals." },
    // The check-in as it stands on her screen. Keyed to E7's own c13 (s5PlacesTagged), not to E6.
    { t: 'if', cond: "f.s5PlacesTagged", then: [
      { t: 'if', cond: "chose('s5e07c13_untag', 'Joke')", then: [
        { t: 'phone', app: 'fb', owner: 'caroline', thread: 'News Feed', items: [
          { from: 'Rhett Strand', text: "Rhett Strand is at Phi Lambda Nu, with Wes Kincaid.", time: 'Fri 8:02 PM' },
          { from: 'Rhett Strand', text: "the Desk’s porch. open for business.", time: 'Fri 8:02 PM' },
          { from: 'Drew Lindquist', text: "reserved seating", time: 'Fri 8:04 PM' },
          { from: 'Kasia Kowalczyk', text: "THE DESK??", time: 'Fri 8:14 PM' },
          { from: 'Wes Kincaid', text: "it’s a chair", time: 'Fri 8:15 PM' }
        ] }
      ], else: [
        { t: 'phone', app: 'fb', owner: 'caroline', thread: 'News Feed', items: [
          { from: 'Rhett Strand', text: "Rhett Strand is at Phi Lambda Nu, with Wes Kincaid.", time: 'Fri 8:02 PM' },
          { from: 'Rhett Strand', text: "the Desk’s porch. open for business.", time: 'Fri 8:02 PM' },
          { from: 'Drew Lindquist', text: "reserved seating", time: 'Fri 8:04 PM' },
          { from: 'Kasia Kowalczyk', text: "THE DESK??", time: 'Fri 8:14 PM' }
        ] }
      ] },
      { t: 'p', text: "A map the size of a postage stamp, with a pin in a street. A house. A man’s name after the word *with,* in blue, so that it could be clicked. A caption with a word in it that had a capital letter." }
    ], else: [
      { t: 'phone', app: 'fb', owner: 'caroline', thread: 'News Feed', items: [
        { from: 'Rhett Strand', text: "Rhett Strand is at Phi Lambda Nu.", time: 'Fri 8:02 PM' },
        { from: 'Rhett Strand', text: "the Desk’s porch. open for business.", time: 'Fri 8:02 PM' },
        { from: 'Drew Lindquist', text: "reserved seating", time: 'Fri 8:04 PM' },
        { from: 'Kasia Kowalczyk', text: "THE DESK??", time: 'Fri 8:14 PM' }
      ] },
      { t: 'p', text: "A map the size of a postage stamp, with a pin in a street. A house. Two names, and then, while she watched, one; the second went out of the line and left nothing where it had been. A caption with a word in it that had a capital letter." }
    ] },
    { t: 'p', text: "There was no photograph. There was no girl in it anywhere. There was only a porch, and what the porch was called." },
    { t: 'p', text: "She did not click on anything. She did not type. While she sat there the story grew by a line." },
    { t: 'phone', app: 'fb', owner: 'caroline', thread: 'News Feed', items: [
      { from: 'Bernadette Travers', text: "Kasia. Call me.", time: 'Fri 8:16 PM' }
    ] },
    { t: 'p', text: "She looked at the whole of it. She looked for as long as it took the screen to dim. Then she touched the trackpad, and it came up bright again, and she looked at it a second time, for about as long." },
    { t: 'p', text: "She closed the laptop with two fingers." },
    { t: 'set', fx: { flag: { s5CaroSawPlaces: true } } },
    { t: 'if', cond: "(s['caroline.jealous'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'caroline.jealous': 1 } } } ] },
    { t: 'p', text: "She got up and went to the dresser and opened the bottom drawer. It was empty except for two things. One was a gray sweatshirt, laundered, folded in thirds, with LAMBDA NU across the chest in letters that had begun to crack. Under it was the old telephone, the one with the keys worn pale, switched off since the twelfth." },
    { t: 'p', text: "She lifted the sweatshirt out. She looked at the telephone lying in the drawer. She left it there and shut the drawer on it." },
    { t: 'p', text: "The sweatshirt she folded once more, in half, over her forearm, the way a waiter carries a cloth. There was one box still open, at the foot of the bed. It was full to an inch of the top: a lamp base in a towel, a dictionary, a tin of pencils. She laid the sweatshirt across all of it, flat, and smoothed it once from the middle out to the edges with the side of her hand." },
    { t: 'p', text: "It was the last thing in." },
    { t: 'p', text: "She brought the flaps down over it and ran the tape across, and back. When she pressed the seam her wrist turned under the lamp. There was a small gold watch on it, and through the band a twist of black wire with a bad place in the second turn." },
    { t: 'p', text: "She took the key off the desk and put it on top of the box. Then she turned off the lamp. The room had eleven boxes in it, and what was left of the evening in the window, and she went out." }
  ],
  next: 'the_crossing'
});
