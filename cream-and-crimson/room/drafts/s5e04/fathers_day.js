// S5E04 fathers_day — Group E — cap 1,800 (Kincaid breakfast max 500). Sun Jun 20, 2010 (Father's Day, V).
// 8:00 AM the Kincaid kitchen; nine o'clock Mass (Cole's nod); 11:40 AM the Greyhound, Illinois Street; 12:30-5:00 PM the Bookers' table,
// Warren Township; ~5:40 PM the Kincaid kitchen again. Seam: june_story ends Sat night in Speedway (not mentioned here); its Sunday coda
// (6:10 PM, the mower) falls after this scene's last beat; sunday_wire is 7:30 PM.
// Connor's first weekend home from Columbus (F-150, Purdue flag). Teddy's card with the Hm tally. Denny's call at eight, the garage door down
// (beat sheet said "as he does every Father's Day": NOT used, Denny was estranged until Dec 2009; the page says only that he called).
// Wes's present: a tin of mink oil, sticker on, seal unbroken, no card (answers Jim's May 21 tin; nobody says so). "Hm." Teddy marks it.
// E3 READ §1.5 #10 (ONE if-block): f.s5ConnorColumbus (up | curb | nora). Canon = nora (Wes stayed on the curb; Nora went up, shot four
//   frames, came down with one photograph and an opinion: a refrigerator with only a mustard in it, "like it's in a museum").
// Isaiah: "Step and a river." held; the map gets "Rocks." He asks nothing more. The vasovagal MANAGED: he sits before it gets him; Yvette
// moves the water and the pickle dish six inches with her eyes shut; nobody stops praying. "You sat." / "Yes, sir." / "That's the whole skill."
// Reggie (ledger: Reginald, "Wesley", the 8 for twenty years; cut 1986, which Isaiah knows and Reggie believes he does not: NOT touched).
// c6 s5e04c6_toast (eight | sit | pass) -> s5e4Toast; s5IsaiahTable. isaiah +1 on any (cap 25).
// Kanaan won at Iowa Sun Jun 20 (V); the garage radio, one clause. SPENT, not reused: "say something."; DNP; "I sit first now";
// "Ball comes back right"; "Incomplete"; "For the surgeon"; "Tell her it was good."
// NEVER: the faint itself; a hidden condition; Caroline's name; Simone; where Wes was last night.
// Flags: s5IsaiahTable, s5ConnorHome, s5DennyLine, s5ColeLine, s5e4Toast.
PART('fathers_day', {
  title: "Father’s Day",
  location: "Carmel · the Kincaid kitchen; then Indianapolis, the east side",
  time: 'Sun Jun 20, 2010 · 8:00 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "EARLIER · SUNDAY · 8:00 AM" },
    { t: 'p', text: "Connor’s F-150 was in the drive at eight with the Purdue flag still on its antenna and the bugs of I-65 on the windshield. It was his first weekend home from Columbus. He was folded over a bowl of cereal at the kitchen table, and he had already said “Sorry” to the pantry door." },
    // E3 READ (§1.5 #10): f.s5ConnorColumbus. Canon = 'nora'.
    { t: 'if', cond: "f.s5ConnorColumbus === 'up'", then: [
      { t: 'p', text: "“Mattress is still on the floor,” he told Wes, before Wes had asked anything. “I’ve decided it’s a design. You saw it. You’re my witness.” Wes had seen it: hospital corners, which were their mother’s. He said he would testify." }
    ], else: [
      { t: 'if', cond: "f.s5ConnorColumbus === 'nora'", then: [
        { t: 'p', text: "“It’s not a museum,” Connor said, before Wes had asked anything. “It’s a refrigerator. There’s a mustard in it because a mustard is what I’ve bought so far.” Wes had only seen the curb, so he got the rest across the toaster: two rooms, a drafting lamp clamped to a card table, a window that looked at another window, a mattress on the floor. “Hospital corners,” Connor said. Wes did not need to see them to know whose they were. “I’ve decided it’s a design.” Somewhere upstairs there was a photograph of the whole thing that neither of them had been shown." }
      ], else: [
        { t: 'p', text: "Since Wes had only seen the curb, Connor described the apartment to him across the toaster: two rooms, a drafting lamp clamped to a card table, a window that looked at another window, a mattress on the floor with hospital corners. “I’ve decided it’s a design,” he said." }
      ] }
    ] },
    { t: 'p', text: "Teddy had made their father a card out of a manila folder. The front said ***HAPPY FATHER’S DAY*** in orange marker. The inside was a tally in pencil, in gates of five, that ran off the right edge and went on round the back, and under it, ruled: ***HM’S. YEAR TO DATE. OFFICIAL.*** Jim read the front, the inside and the back, in that order, and set it against the sugar bowl where it would stand up. Ellen had made his eggs the way he liked them, which was a way nobody else in the house liked them, and she put the plate down in front of him without a word, which was the other half of the present." },
    { t: 'p', text: "Nora came down at ten past in the army jacket over a nightgown, took one frame of the card against the sugar bowl with the D40, looked at the screen, and went back up to bed with her coffee. Nobody asked her what she had got. You did not, with Nora, before noon." },
    { t: 'p', text: "At eight the phone on the wall rang, and it was Denny. Their father took it out through the laundry room, and a moment later the big garage door, which had been up since seven, came down. Nobody at the table said anything about it. Ellen poured Connor more coffee he had not asked for." },
    { t: 'set', fx: { flag: { s5ConnorHome: true, s5DennyLine: true } } },
    { t: 'p', text: "At the nine o’clock Mass, at the sign of peace, Cole Mahler was across the aisle in a navy blazer beside his father. At Christmas it had been a hand. This time Cole nodded once, and Wes nodded once, and that was June’s version, and both of them seemed to find it sufficient." },
    { t: 'set', fx: { flag: { s5ColeLine: true } } },
    { t: 'p', text: "After Mass Jim opened Wes’s present at the kitchen table. It was a tin of mink oil, the same brand, with the price sticker on it and the seal unbroken, and no card. Jim turned it over once in his hand, the way he had once turned over a pair of boots on a bumper." },
    { t: 'p', text: "“Hm,” he said." },
    { t: 'p', text: "Teddy uncapped the orange marker and made a mark on his own forearm without looking up, which was how you knew it counted." },
    { t: 'card', kind: 'location', text: "Indianapolis · the Greyhound, Illinois Street · 11:40 AM" },
    { t: 'p', text: "Isaiah came down off the Bloomington bus with a garment bag over his shoulder and his church shoes in a grocery sack. He had been at Banneker all week, nine to three, and he looked like a man who had spent five days explaining fractions to people who had not asked." },
    { t: 'p', text: "“Booker.”" },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "They were out on Washington Street before he said anything else. Then, to the windshield: “I got a step and a river. Anything new on the map?”" },
    { t: 'p', text: "Wes drove a block on it. “Rocks.”" },
    { t: 'p', text: "Isaiah nodded slowly, as if rocks were a reasonable thing for a map to have acquired in June, and asked nothing more. He told Wes instead about a girl at Banneker who had found a third of nine with a box of crayons and then refused, on principle, to say how." },
    { t: 'p', text: "“Ten years old. Arms folded. ‘I did it, Mr. Booker. That’s the part you grade.’” “I couldn’t argue with her. I wrote it on the board. Now I got thirty kids who won’t show work, and they all cite her.”" },
    { t: 'card', kind: 'location', text: "Warren Township · the Bookers’ dining room" },
    { t: 'p', text: "The dining room was warm in the way of rooms where the oven has been on since six. Deacon Reginald Booker stood at the head of the table in a white shirt with the folds still in it from the package, a man who had driven the 8 down Washington Street for twenty years and had the shoulders of every one of them. Mrs. Booker stood at the foot. There was an aunt in a hat she had not taken off, and Imani, and Joy, who was watching Wes as if he might be on a test. The table had a ham on it, and greens, and macaroni in a pan the size of a window, and a relish tray with a cut-glass pickle dish in the middle that had plainly been somebody’s grandmother’s." },
    { t: 'p', text: "The grace was said standing, and it was long. Reggie thanked God for the food and for the hands, and then went out from the table by stages, like a route: the farmers, the men at the plant, the women who drove the 19, the doctors." },
    { t: 'p', text: "Two minutes in, Wes felt Isaiah go still beside him. It was not prayer’s stillness, which is loose. It was held, like a man in a car listening for a noise. Isaiah put one hand on the back of his chair, drew it out an inch with his heel, and sat down in it. His eyes stayed shut. Across the table his mother moved his water glass and the pickle dish six inches toward his place without opening hers." },
    { t: 'p', text: "Nobody stopped. Reggie got to the doctors, and then to the Indiana Pacers, at some length, and to the boy on Thursday who would be picked tenth by the grace of God and the front office, and said amen." },
    { t: 'p', text: "Isaiah drank the water. By the green beans his color had come back. His father carved and did not look up." },
    { t: 'p', text: "“You sat.”" },
    { t: 'p', text: "“Yes, sir.”" },
    { t: 'p', text: "“That’s the whole skill.” And he put the end piece on Isaiah’s plate, which was, Wes understood from the aunt’s face, *the* piece." },
    { t: 'p', text: "Dinner went the way of a table that has done this before. Joy asked him what seven times eight was, very fast, and when he said fifty-six she looked at her brother as if Isaiah had coached him. Reggie asked what he did all summer, and Wes said he tied rebar on a slab in Noblesville." },
    { t: 'p', text: "“Steel,” said Reggie, and seemed pleased. “Steel’s honest. It’s there or it ain’t. You can’t talk steel into a building.” He pointed his knife at Isaiah. “That one could talk a bus into a garage. Gets it from his mother.” And Mrs. Booker said, “Reggie, what,” in the voice of a woman who had said it for twenty-five years and meant to say it for twenty-five more." },
    { t: 'p', text: "Over the sweet potato pie Reggie laid his fork down square. “Wesley. The guest gets a word at this table. That’s the rule. My father’s rule.” He waited. Everybody waited, Joy hardest." },
    { t: 'choice', id: 's5e04c6_toast', style: 'dialogue', prompt: "*The guest gets a word.*", options: [
      { tag: 'The eight', text: "“To twenty years on the eight.”",
        fx: { flag: { s5e4Toast: 'eight', s5IsaiahTable: true }, log: "Sun Jun 20, Father's Day at the Bookers'. Mr. Booker gave me the guest's word. I toasted his twenty years on the 8." },
        blocks: [
          { t: 'p', text: "Wes lifted his iced tea. “To twenty years on the eight. And everybody who got where they were going.”" },
          { t: 'p', text: "“Twenty years and three months,” Reggie said. “On time every day of it but one, and that one was snow, and I have the letter.” He drank. “Sit down, Wesley. You did fine.”" }
        ] },
      { tag: 'Sat', text: "“To the man who taught him to sit down before he falls.”",
        fx: { flag: { s5e4Toast: 'sit', s5IsaiahTable: true }, log: "Sun Jun 20, Father's Day at the Bookers'. I toasted the man who taught Isaiah to sit down before he falls. Mr. Booker corrected the record." },
        blocks: [
          { t: 'p', text: "Wes lifted his iced tea. “To the man who taught him to sit down before he falls.”" },
          { t: 'p', text: "Reggie looked down the table at his wife a long moment. “That was her,” he said. “I taught him to stand up. She taught him when.” Mrs. Booker did not say anything to that. She lifted her glass, and the aunt said amen to something." }
        ] },
      { tag: 'Pass', text: "Pass the word to Isaiah.",
        fx: { flag: { s5e4Toast: 'pass', s5IsaiahTable: true }, log: "Sun Jun 20, Father's Day at the Bookers'. I passed the guest's word to Isaiah. He used three of them." },
        blocks: [
          { t: 'p', text: "“It’s his day more than mine, sir,” Wes said. “I’d give it to Isaiah.”" },
          { t: 'p', text: "Isaiah did not stand. He lifted his water from where he sat, by the rule, and looked down the table. “To my daddy,” he said. “Who points.”" },
          { t: 'p', text: "Reggie did not say anything. He lifted one finger off the tablecloth and pointed it back at his son, and held it there, and Joy put her hand over her mouth." }
        ] }
    ] },
    { t: 'if', cond: "(s['isaiah.bond'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'isaiah.bond': 1 } } } ] },
    { t: 'p', text: "At five Mrs. Booker sent him off with a plate under foil and a strip of masking tape across it in her square hand: ***DR. KINCAID.*** “You tell him it’s from Yvette Booker,” she said, “and you tell him the beans are not from a can.” Isaiah walked him to the curb and shut the car door on him himself." },
    { t: 'p', text: "“Rocks,” he said through the window, and went back in." },
    { t: 'card', kind: 'location', text: "Carmel · the Kincaid kitchen · 5:40 PM" },
    { t: 'p', text: "The radio in the garage was still going over Iowa: Kanaan had won it with ten laps left. His father came in from it wiping his hands, and saw the plate, and read the tape." },
    { t: 'p', text: "“Isaiah’s mother,” Wes said. “The beans aren’t from a can. I was told to say that.”" },
    { t: 'p', text: "Jim took a fork out of the drawer and peeled the foil back and ate another man’s Father’s Day dinner standing at the counter, which was not a thing he did. He ate all of it. Then he rinsed the plate and dried it and set it on the counter by the door to go back, with the masking tape folded on top, so it would not get lost." },
    { t: 'p', text: "“It’s good,” he said." }
  ],
  next: 'sunday_wire'
});
