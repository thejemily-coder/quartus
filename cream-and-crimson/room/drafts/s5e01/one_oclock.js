// S5E01 one_oclock — [ext] "Set for Four" — TIER-1 (Caroline exterior; Wes absent) — pov caroline.
// Sun May 9, 2010: first light on State Road 37, then Green Bay Road, Lake Forest (CDT, said once), to 9:40 PM CDT.
// Score (not source): The National, "Fake Empire"; the deck keeps its unplayed tape. The sweatshirt belted into the passenger seat.
// Lunch at one, set for four at a table that seats six: Graham, Meredith, Nonny, Caroline.
// [S] PLANT 2 (one tableau): the fifth chair against the wall, squared by Meredith; a small parcel in brown paper with no card,
// moved to a drawer unopened; against them, Reid's flowers by van with a card readable from the door.
// Nonny: "You look *fed.* Who has been feeding you." / "The state of Indiana, Nonny." / "Hm. It agrees with you."
// [S] PLANT 1: the study door not quite shut; a large easy voice on the handset: "June."; Graham's long silence; she does not slow.
// Upstairs: the camel coat on its hook; the door shut; the sweatshirt on. 9:40 PM CDT, the garage, the Saab, engine off: she dials.
// NEVER: her interior; any explanation; a name for the chair, the parcel or the voice; Reid in person; the gig; the HOLD.
// Flags: s5FifthChair [S], s5JuneHeard [S]. No stat fx.
PART('one_oclock', {
  title: "Set for Four",
  location: "State Road 37 · northbound",
  time: 'Sun May 9, 2010 · 6:10 AM',
  pov: 'caroline',
  heat: 0,
  blocks: [
    { t: 'p', text: "The Saab went north out of Bloomington at first light with its top up and its two white lamps still on. She had slept the last night in a friend’s spare room, because Read had shut at noon. There was nothing else on 37. She drove with both hands on the wheel, at the limit, with the pearls on and the window down an inch." },
    { t: 'beat', text: "*The National, “Fake Empire.”*" },
    { t: 'p', text: "It did not come from the car. The deck still had its cassette in it, pushed home and never started, and she drove beside it for four and a half hours without putting a finger to the button. The piano belonged to the road, and to whoever was watching her go up it." },
    { t: 'p', text: "The gray sweatshirt lay on the passenger seat, folded in thirds, letters up. She had drawn the seat belt across it and buckled it. At a stoplight in Martinsville she looked over at it, once, as one checks on a passenger who has fallen asleep." },
    { t: 'card', kind: 'location', text: "Green Bay Road, Lake Forest, Illinois · 1:00 PM Central" },
    { t: 'p', text: "The house ran an hour behind Indiana and had never thought of it in those terms. Lunch was at one. It was laid in the morning room, at the round table that seated six, and it was laid for four: her father, her mother, her grandmother from the coach house, and Caroline. There were lilies. There was the good silver, and a card at her mother’s place in Caroline’s own hand, which had come by post on Thursday." },
    { t: 'p', text: "A fifth chair stood against the wall under the window. It was one of the set. There was nothing on it, not a coat or a newspaper or a cushion. Meredith Whitlock came past it with the water pitcher and put two fingers to its top rail and squared it to the wall. It had not been out of square. She did it without looking at it, as one touches a light switch in one’s own house." },
    { t: 'p', text: "The sideboard held the four Sunday papers in their order, and the cards, and the florist’s paper folded for keeping. Among the cards sat a small parcel in brown paper, tied with string. There was no card on it and none tucked under the string. Meredith gathered it up with the envelopes she was straightening. When she put the envelopes down again the parcel was not among them, and a drawer of the sideboard was sliding shut. She had not opened it. She turned her ring a quarter turn and asked whether anyone would take the Sancerre." },
    { t: 'set', fx: { flag: { s5FifthChair: true } } },
    { t: 'p', text: "At ten past one a florist’s van came up the gravel. A boy carried in peonies, a great many of them, pink, in a glass cylinder as long as his forearm. The card stood up among them on a plastic stake. It was written in blue ballpoint, in a large and friendly slope that could be read from the door of the room. *Happy Mother’s Day, Mrs. W! — Reid.*" },
    { t: 'p', text: "“How dear,” said Meredith, and had them put on the hall table, where the front door would find them first." },
    { t: 'p', text: "Caroline said that they were lovely. She said it at once, and it was correct, and she unfolded her napkin." },
    { t: 'p', text: "Her father carved. He did the first slice in the voice of a man calling a ball game, as he did every year, and her grandmother told him every year that the lamb could not hear him. Nonny was eighty-one. She had a pencil in the pocket of her cardigan and had looked at Caroline through the whole of the soup." },
    { t: 'p', text: "“You look *fed,*” she said, across the asparagus. “Who has been feeding you.”" },
    { t: 'p', text: "“The state of Indiana, Nonny.”" },
    { t: 'p', text: "“Hm.” The old woman went on looking for the length of time it took to butter a roll. “It agrees with you.”" },
    { t: 'p', text: "Caroline cut her asparagus into three. Her mother asked about the drive, and was told that it had been four and a half hours, and uneventful. Her mother asked whether the room at Read had been left as it was found, and was told that it had." },
    { t: 'p', text: "Coffee was in the library. The telephone in the study rang in the middle of it. Graham Whitlock said “Ah,” pleasantly, to nobody, and went along the hall with his cup, and did not quite shut the door." },
    { t: 'p', text: "Caroline was in the hall a minute later with the tray. The study door stood open the width of a hand. Her father had his back to it. He was on his feet beside the desk with the receiver at his ear, and from the receiver, across the room and through the gap, came a man’s voice. It was a large voice and an easy one. It had never needed to be raised. It said a good deal that did not carry, comfortably, and then one word that did." },
    { t: 'p', text: "“*June.*”" },
    { t: 'p', text: "And then it stopped, and waited." },
    { t: 'p', text: "Graham said nothing. His free hand went out to the edge of the desk and took hold of it. He stood with the receiver at his ear and his hand on the wood, and he said nothing for a long time." },
    { t: 'p', text: "Caroline did not slow down. She went past the door at the pace she had been going. Not one of the cups moved on the tray. She put her shoulder to the swing door at the end of the hall and went through into the kitchen." },
    { t: 'set', fx: { flag: { s5JuneHeard: true } } },
    { t: 'p', text: "Her room was on the third floor. It had kept its wallpaper. She hung the camel coat on the hook behind the door, in May, with the shore bright enough to sit beside. She shut the door and stood a moment with her hand flat against it." },
    { t: 'p', text: "Then she took the sweatshirt out of her bag and shook it out and put it on. She freed her hair from the collar. She pushed the sleeves up, the left and then the right. There was a long glass on the closet door. She did not go to it. She sat down on the edge of her own bed, in three letters that were not her house’s, and folded her hands." },
    { t: 'card', kind: 'time', text: "9:40 PM Central" },
    { t: 'p', text: "The garage had been built for carriages. The Saab stood in the end bay with its top up and its engine off. She sat in the driver’s seat in the dark, in the gray sweatshirt, with the door shut and the BlackBerry alight in her hand." },
    { t: 'p', text: "She dialed. She did not look the number up. She put the telephone to her ear and shut her eyes." },
    { t: 'beat', text: "It rang once." }
  ],
  next: 'two_closings'
});
