// S5E05 green_mill — "A Place Where They Will Not Let You Talk" — TIER-1 (Wes/Caroline). VISIT #3, Friday. Fri Jul 23, 2010.
// Sheffield Avenue 5:40 PM CDT; the corner under the L 6:40; Uptown, the Green Mill (4802 N. Broadway; V address; live music nightly V;
// a listening room: no dance floor; no band or tune named) 8:30–10:40 PM. Heat 3, non-sexual. Caroline EXTERIOR ONLY.
// CONTINUITY RULED IN TEXT: S5E03 printed Rhett's sublet as a third-floor walk-up; the sheet (ruling 11) needs it garden level. Rhett says
//   why he has come downstairs (the Northwestern boy took his room back on the first); same building. Ledger: update C28.
// E3 READ (REAL save: s5e3RhettTold = truth): one clause on why Rhett does not ask. One if-block (then only).
// Wes's bag stays in the Accord's trunk; the Accord is on the high end of the block (ruling 11).
// THE TIE-WIRE: on her watchband, left wrist. He sees it. He says nothing. She sees him see it. No dialogue. No one remarks.
// T33: her hand on his wrist when the set starts; it stays forty minutes; one finger keeps time. No touch above the wrist.
// SEAM (the_landing): he takes a Green Mill matchbook; it rides in his shirt pocket into the storm.
// c7 s5e05c7_dance (ask | listen | joke) -> s5e5Dance; no stat fx; NO DANCE in any option.
//   ask, verbatim: "There is no floor." / "There's a sidewalk." / "Ask me where there is a floor, and no one we know within a mile."
//   listen, verbatim: "You did not talk. I had prepared for you to talk."   joke: the real laugh (no count asserted: path-dependent on E4).
// Out, verbatim: "We should go while there are trains."
// NEVER: a band or tune named; dancing; Reid; Rhett learning anything new; his "Caroline"; her "Wes"; a hug.
// Flags: s5e5Dance. Touches: T33 (32 -> 33).
PART('green_mill', {
  title: "A Place Where They Will Not Let You Talk",
  location: "Chicago · Sheffield Avenue; then Uptown, the Green Mill",
  time: 'Fri Jul 23, 2010 · 5:40 PM CDT',
  pov: 'wes',
  heat: 3,
  blocks: [
    { t: 'p', text: "The only space on Sheffield was at the top of the block, where the street climbed a little toward the tracks. He took it, and left his bag in the trunk, and walked down." },
    { t: 'p', text: "Rhett Strand was not on the third floor any longer. He was at the bottom of four concrete steps, in a doorway below the sidewalk, with his tie in his hand. A window unit over his head was dripping into a saucepan on the top step." },
    { t: 'p', text: "“Strand has descended,” said Rhett. “The Northwestern boy came back for his room on the first of the month, with a lease, which Strand regards as cheating. The landlord had this. It is called a garden unit. There is no garden. There is a drain in the floor, and Strand has been told not to ask about the drain.” He held the door with his foot. Inside was the same futon, lower down. “Futon’s yours. Lolla’s the sixth. Floor’s booked solid and you’re on it, Kincaid.”" },
    { t: 'p', text: "“Thanks, Rhett.”" },
    { t: 'p', text: "“Do not thank Strand. Strand is leaving. Three interns from the fourteenth floor have found a bar with a patio, and they require a chaperone.” He put the key in Wes’s hand and went up the steps past the saucepan, two at a time. He did not ask who Wes was meeting." },
    // E3 READ (REAL save: s5e3RhettTold = truth).
    { t: 'if', cond: "f.s5e3RhettTold === 'truth'", then: [
      { t: 'p', text: "He had been told once, in June. Rhett Strand, in spite of everything he said, was a man who only needed telling once." }
    ] },
    { t: 'card', kind: 'time', text: "6:40 PM" },
    { t: 'p', text: "She was on the corner under the L, on the shady side, with a train going over. She had on a dress the color the sky was going to be in an hour, a blue with the light going out of it, and flat shoes. She had come straight from an office, and she did not look as if she had ever seen one." },
    { t: 'p', text: "The small gold watch was on her left wrist. There was a twist of black tie-wire through the band, with the bad place in it, the second twist." },
    { t: 'p', text: "He saw it. He did not say anything. She watched him see it, and did not turn her wrist either way. Then the train was gone and the street had its noise back." },
    { t: 'p', text: "“You have eaten nothing,” said Caroline." },
    { t: 'p', text: "“Nothing.”" },
    { t: 'p', text: "“Then come along.”" },
    { t: 'p', text: "It was a stand with a counter and no chairs. A man there put everything on a hot dog that would go on one and did not ask first. She ate hers standing up, over the paper, with great neatness, and looked at him over the top of it." },
    { t: 'p', text: "“It is not a good place,” she said. “And you like it.”" },
    { t: 'p', text: "“I like it.”" },
    { t: 'p', text: "“I knew that you would. I found it in June, on my own, and I have been four times since. I have told no one. I thought that I should like to see somebody be right about it.”" },
    { t: 'p', text: "They rode north on the Red Line with the windows open and the back porches going by at eye level, every one of them with a grill on it and a chair. She stood, though there were seats, and held the pole with two fingers. He stood because she did." },
    { t: 'p', text: "“I had meant to show you a room of paintings,” she said. “The museum keeps late hours on a Thursday and on no other night, and you are a Friday. So I have had to think again. I am not sorry. You would have been polite to the paintings.”" },
    { t: 'p', text: "“I’m polite to everything.”" },
    { t: 'p', text: "“It is your worst habit. Tonight you are not to be polite. You are to sit still and have something done to you.”" },
    { t: 'card', kind: 'location', text: "UPTOWN · THE GREEN MILL" },
    { t: 'p', text: "The sign was green neon with the bulbs running round it, and it hung out over Broadway. Under it stood a man on a stool. He took the cover out of her hand. He looked at her, and at the width of Wes’s shoulders, and at the collar, and he let them in. It was that kind of night. Or she was that kind of girl; Wes had seen doors do it for her before." },
    { t: 'p', text: "It was dark inside, and long, and older than anybody in it. There was a curved bar and a row of booths along the wall. On the bandstand at the back four men were getting ready without hurrying: a piano, a bass, a drum kit, a saxophone lying across a chair. There was a bowl of matchbooks by the register, green, with the name on them. He took one and put it in his shirt pocket." },
    { t: 'p', text: "She had a booth. He did not see how she had got it. She ordered for both of them without the menu, two ginger ales in the tall glasses, and told the waitress pleasantly that nobody need explain them to the table." },
    { t: 'p', text: "At the bar a party of four had come in laughing. A man two stools down turned his whole body round and looked at them. “Shh,” he said. He was not unkind about it. The four of them stopped as if a teacher had walked in." },
    { t: 'p', text: "“You see,” said Caroline, very low. “It is enforced.”" },
    { t: 'p', text: "“Who is he?”" },
    { t: 'p', text: "“Nobody. He is a man at a bar. That is the beauty of it.”" },
    { t: 'p', text: "“Walt would do well here. He wouldn’t even have to say the—”" },
    { t: 'p', text: "The drummer counted four with his sticks. Her hand came down on his wrist." },
    { t: 'p', text: "It came down flat, the left one, and shut over the bone like a hand shutting a book. It stopped the sentence where it stood. He did not finish it. The band came in all together, on something quick, and she kept her eyes on the bandstand. She did not take the hand away." },
    { t: 'p', text: "It stayed there for forty minutes." },
    { t: 'p', text: "He did not know a thing about what they were playing. He knew it was fast and then it was slow, and that the man on the bass had his eyes shut, and that nobody in the room spoke. He had never been in a room of eighty people where nobody spoke. It was like church, with the sermon taken out and the part you came for left in." },
    { t: 'p', text: "Mostly he watched her listen. He could do it openly; she had made the rule herself, and it kept her facing front. She sat as straight as she did anywhere, and her face had nothing arranged in it. It was the face from his sister’s camera. And on his wrist, under the table’s edge, one of her fingers was keeping time. It was the first finger. It tapped the beat against the inside of his wrist, lightly, a little behind the drummer and then with him. She did not know that she was doing it. He was as sure of that as he had ever been of anything, and he held his arm as still as a man holds a level." },
    { t: 'p', text: "The third tune was a slow one. The saxophone took it by itself for a long while, and the drummer put his sticks down and used brushes, and somewhere in the middle of it the finger stopped. The hand did not go. It closed a little on his wrist, and stayed closed until the tune was over, as if something in it had been said to her that she would have to answer later. When the next one started, quick again, the finger went back to work." },
    { t: 'p', text: "The waitress came by once and looked at the two glasses, and at the two of them, and went away again without asking. She had worked there long enough to know a table that did not want anything." },
    { t: 'p', text: "The wire on her watchband lay against the back of his hand the whole time, as it had once before." },
    { t: 'p', text: "When the set ended the room clapped, and she clapped with it, and so he got his wrist back. It felt as if he had taken off the watch." },
    { t: 'card', kind: 'time', text: "10:25 PM" },
    { t: 'p', text: "At the break half the room went out to the sidewalk to be allowed to talk. They stood under the sign, in the green light. The door was propped open with a chair. Inside, the band was tuning for the second set; the bass walked up four notes, stopped, and walked up them again." },
    { t: 'p', text: "It was hot, and there was no air at all. She stood with her back to the brick and her hands behind her. Through the door the piano joined the bass, not playing anything yet, only finding where it was." },
    { t: 'choice', id: 's5e05c7_dance', style: 'dialogue', prompt: "*Under the sign. The band is coming through the open door.*", options: [
      { tag: 'Ask', text: "“Dance with me.”",
        fx: { flag: { s5e5Dance: 'ask' }, log: "Fri Jul 23, outside the Green Mill. At the break, with the band coming through the door, I asked her to dance." },
        blocks: [
          { t: 'p', text: "“Dance with me,” he said." },
          { t: 'p', text: "She looked at him. She did not look surprised. She looked like a person checking a figure that she had expected to see." },
          { t: 'p', text: "“There is no floor.”" },
          { t: 'p', text: "“There’s a sidewalk.”" },
          { t: 'p', text: "“There is a sidewalk, with thirty people on it, and one of them is the man who says *shh.*” Her hands stayed behind her, against the brick. He could see that she was keeping them there. “Ask me where there is a floor, and no one we know within a mile.”" },
          { t: 'p', text: "“I’ll ask.”" },
          { t: 'p', text: "“Yes. I know that you will. That is why I have told you the terms.”" }
        ] },
      { tag: 'Still', text: "Say nothing. Listen to her listening.",
        fx: { flag: { s5e5Dance: 'listen' }, log: "Fri Jul 23, outside the Green Mill. At the break I didn't say anything. I stood there and listened with her." },
        blocks: [
          { t: 'p', text: "He did not say anything. He put his own back against the brick, a yard down from hers, and listened to the bass go up its four notes. She was listening to it too. He could tell by her chin." },
          { t: 'p', text: "It went on for some time. Around them thirty people were making up for forty minutes." },
          { t: 'p', text: "“You did not talk,” said Caroline at last. She said it to the street. “I had prepared for you to talk. I had a look ready for it, and I have carried it about all evening.” The corner of her mouth went. “I find that I do not mind the waste.”" }
        ] },
      { tag: 'Joke', text: "“I know one step. Catchers learn it.”",
        fx: { flag: { s5e5Dance: 'joke' }, log: "Fri Jul 23, outside the Green Mill. At the break I told her I know one dance step, the one catchers learn." },
        blocks: [
          { t: 'p', text: "“I know one step,” he said. “Catchers learn it.”" },
          { t: 'p', text: "“Do they.”" },
          { t: 'p', text: "“You’re down in the crouch. Runner goes. You come up and out, right foot first, and throw.” He did it, there on Broadway, without the crouch: the one hard step and the turn of the shoulders. A man with a cigarette moved his feet out of the way. “That’s it. That’s all the dancing I’ve got.”" },
          { t: 'p', text: "She laughed. It was the real one, the one that got away from her, and it went out across the sidewalk before she could put a hand over it. Two people turned round. The man who said *shh* was not among them, which was lucky." },
          { t: 'p', text: "“You are not to do that inside,” said Caroline, when she could. “You would be put out, and I should have to go with you, and I have paid for the second set.”" }
        ] }
    ] },
    { t: 'p', text: "“How is Mr. Strand housed?” she said, after a little. “I had him on a third floor.”" },
    { t: 'p', text: "“He’s in the basement now. Same building. He says it’s a garden unit and there’s a drain in the floor he’s not supposed to ask about.”" },
    { t: 'p', text: "“One should always ask about the drain,” said Caroline. “I have spent seven weeks on a floor of accountants, and it is the whole of what they have taught me.”" },
    { t: 'p', text: "Then the air changed." },
    { t: 'p', text: "It was nothing you could have pointed at. There was a breath of cold on the back of his neck, the first in a week, and the paper in the gutter turned over. He looked up. The sky over Broadway had gone the color of an old bruise, yellow-green at the edges, and it was nearer than a sky ought to be. Across the street a cab driver had got out and was standing with one hand on his open door, looking straight up." },
    { t: 'p', text: "The bass stopped in the middle of its four notes." },
    { t: 'p', text: "Caroline had come off the wall. She was looking where the cab driver was looking, and holding her elbows." },
    { t: 'p', text: "“We should go while there are trains,” she said." }
  ],
  next: 'green_sky'
});
