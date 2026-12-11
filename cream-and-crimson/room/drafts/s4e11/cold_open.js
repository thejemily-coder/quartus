// S4E11 cold_open — "Morning." — TIER-1 (Ruth Ann; Caroline passing) — the bench.
// The Read Center, the bench by the bike racks. Sun Apr 25, 11:10–11:40 AM. Wes, Ruth Ann; Caroline, Reid.
// Ten hours after the kiss. She is on the bench already ("I brought a book for either."). m1 s4e11m1_seat (a hand's width | the far
// end: "There is room. I measured."). No kiss in public: "I do not kiss on benches. A bench is a public office." She names it:
// *talking* ("a different amount"; "I would like to continue."). Q1: the relief named ONCE in his interior. THE FIRST OF FOUR (Q3):
// c1 s4e11c1_bench (plain | hand | before); "Will you tell them what you told me?" / "Yes." / order; "A thing that is never asked
// about goes on being the size it was." Caroline and Reid up the walk: "Brother K! *Yoder!*"; "Morning." / "Morning."; "You were
// sleeping very decidedly."; the strap straightened where it was straight. "Both were correct." Anticoagulants.
// NEVER: a kiss; a held hand; girlfriend/date/together; Ruth Ann retreating; Caroline cool or cutting; Reid's aside; "Noted.";
// "not yet"; a comparison of the two women; the rain. Interiors of Ruth Ann and Caroline never.
// Flags: raBench, raToldIupd, morningMorning, s4e11Bench. Stats: ruthann.bond +1 (18).
PART('cold_open', {
  title: "Morning.",
  location: "The Read Center · the bench by the bike racks",
  time: 'Sun Apr 25, 2010 · 11:10 AM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "He had slept. That was the first thing he noticed about Sunday. He had gone back up Jordan at a quarter past one with the taste of honey in his mouth, and taken a phone call, and put his head down, and the next thing had been ten o’clock and Isaiah’s empty bed and a bar of sun on the floor." },
    { t: 'p', text: "The campus was sleeping it off. There was a bicycle wheel in a hedge on Tenth with no bicycle on it. A boy in a race T-shirt sat on a curb outside Teter with his elbows on his knees and looked at a bagel as though it had asked him a question. Somebody’s banner hung by one corner from a second-floor window and said only *GO.*" },
    { t: 'p', text: "Nobody had said anything about a next time. She had said *good night, Wesley,* and sat down on a bench to think, and he had gone home. He had been awake an hour before he understood that he was going to walk over there and see about it. He did not have a reason ready. He found he did not need one. He wanted there to be a next time, and Read was six minutes away." },
    { t: 'p', text: "She was on the bench already." },
    { t: 'p', text: "It was the same bench, under the same lamp, which was off now and looked smaller. She sat upright in the middle of it in a gray dress and the cream cardigan, with her knees together and her hair pinned, and a thick book shut on her knee with her hand flat on the cover. In the daylight he could read the spine. *Pharmacology for Nursing Care.* There was a folded sheet of his own drawing paper sticking out of it at the top, an inch, for a bookmark." },
    { t: 'p', text: "She watched him come all the way up the walk. She did not wave or get up. She waited until he was near enough to be spoken to in an ordinary voice." },
    { t: 'p', text: "“Good morning, Wesley,” Ruth Ann said. “I thought that you would come by, or that you would not. I brought a book for either.”" },
    { t: 'p', text: "“How long have you been out here?”" },
    { t: 'p', text: "“Since ten. It is a good bench. I had not sat on it in daylight.” She looked at the length of it, left and right. It was a six-foot bench. She was in the middle of it. She did not move over, and she did not tell him where to sit." },
    { t: 'choice', id: 's4e11m1_seat', style: 'action', options: [
      { tag: 'Near', text: "Sit a hand’s width from her.",
        fx: { flag: { s4e11Seat: 'near' }, log: "Sun Apr 25, the bench at Read. I sat down next to Ruth Ann, a hand’s width off." },
        blocks: [
          { t: 'p', text: "He sat down beside her and left a hand’s width of green slats between his leg and her skirt. It was what you would leave on a bus." },
          { t: 'p', text: "Ruth Ann looked down at the gap, and then at him." },
          { t: 'p', text: "“Yes,” she said. “That is what I would have chosen. I did not wish to choose it for you.”" }
        ] },
      { tag: 'Room', text: "Take the far end of the bench.",
        fx: { flag: { s4e11Seat: 'far' }, log: "Sun Apr 25, the bench at Read. I took the far end. Ruth Ann had measured." },
        blocks: [
          { t: 'p', text: "He sat down at the far end, against the iron arm, with two feet of green slats between them. There were people on the walk. It seemed like the careful thing to do." },
          { t: 'p', text: "Ruth Ann looked at the two feet of slats for some time." },
          { t: 'p', text: "“There is room,” she said. “I measured.” She laid her free hand on the bench beside her, palm down, and then took it away again. It left one hand’s width. “That much. I do not think a hand is more than the walk can bear.”" },
          { t: 'p', text: "He moved down. He left the hand’s width exactly, and she inspected it, and seemed to find it in order." }
        ] }
    ] },
    { t: 'set', fx: { flag: { raBench: true } } },
    { t: 'p', text: "Two girls with a laundry basket went by on the walk. A man was chaining up a bicycle at the far rack, slowly, with a hangover. Up close she smelled of soap. He looked at her mouth for about a second, because he was a person, and she caught him at it, and she did not look away." },
    { t: 'p', text: "“I do not kiss on benches,” Ruth Ann said. “A bench is a public office.”" },
    { t: 'p', text: "A half second." },
    { t: 'p', text: "“I have thought of little else since one o’clock. I wished you to know that the two facts are not in conflict.”" },
    { t: 'p', text: "He laughed. He had not meant to, and it came out of him whole. She looked pleased, in the small exact way she looked pleased, as at a column that had come out even." },
    { t: 'p', text: "“I’ve thought about it some too,” he said." },
    { t: 'p', text: "“I had hoped so. It would have been a great deal to think about alone.” She turned the book a quarter on her knee. “I asked at breakfast what this is called. Caroline’s friends have a word. They say that two people are *talking.* I said that we have talked since September. They said it was a different amount.”" },
    { t: 'p', text: "“It’s a different amount.”" },
    { t: 'p', text: "“So I gather.” She considered it, looking out over the bike racks. “I do not know what comes after it. I am told that something does, or that nothing does, and that one finds out by continuing.” She looked at him. “I would like to continue.”" },
    { t: 'p', text: "“So would I.”" },
    { t: 'p', text: "“Then that is the whole agenda. I thought it would take longer.”" },
    { t: 'p', text: "He sat back against the slats. The sun was on his knees. He liked her. He had liked her since she asked him whether his watch was wound by hand, and now he liked her with his mouth as well, and neither thing had cancelled the other. And he was not doing the arithmetic. He had done it beside every girl since October: how long before the phone rang, and what her face would do when it did, and which true sentence he would hand her about it. There was none to do here. Ruth Ann knew whose name it was. He had said it to her under that lamp, and she had said she had decided anyway. He could not remember the last time he had sat on a bench with nothing to manage. It was a year, probably. He noticed that he was noticing it, and let that go too." },
    { t: 'p', text: "That was why he told her the next thing. She was sitting there. If he walked into a police station tomorrow and she heard it afterward from a hallway, she would be somebody he kept things from. He did not want her to be that." },
    { t: 'choice', id: 's4e11c1_bench', style: 'dialogue', options: [
      { tag: 'Plain', text: "“I have to go talk to the police tomorrow.”",
        fx: { flag: { raToldIupd: true, s4e11Bench: 'plain' }, log: "Sun Apr 25, the bench. I told Ruth Ann about Monday’s interview before I told anyone else. I said it flat." },
        blocks: [
          { t: 'p', text: "“I have to go talk to the police tomorrow.”" },
          { t: 'p', text: "She did not start. She took her hand off the book and folded it with the other in her lap, as she did when she was listening to a thing she meant to keep." },
          { t: 'p', text: "“About November,” she said." },
          { t: 'p', text: "“About November. The campus police. The station up on Seventeenth, ten o’clock. A detective’s going back through the fall, and I’m in it. I hit a man on a staircase.”" },
          { t: 'p', text: "“I remember the hand,” said Ruth Ann." }
        ] },
      { tag: 'The hand', text: "“You wrapped my hand in November. Somebody’s finally asking about it.”",
        fx: { flag: { raToldIupd: true, s4e11Bench: 'hand' }, log: "Sun Apr 25, the bench. I told Ruth Ann about Monday’s interview before I told anyone else. I started with the hand she wrapped." },
        blocks: [
          { t: 'p', text: "“You wrapped my hand in November,” he said. “Somebody’s finally asking about it.”" },
          { t: 'p', text: "She looked at his right hand. It was on his knee. She looked at the third knuckle, where there was still a small white line, and then at the fifth, which had been flat long before she met him." },
          { t: 'p', text: "“Who is asking?”" },
          { t: 'p', text: "“The campus police. A detective. The station up on Seventeenth, tomorrow at ten. He’s going back through the fall, and I’m in it.”" },
          { t: 'p', text: "“It healed well,” said Ruth Ann. “I would like that on the record also. I was a first-semester student.”" }
        ] },
      { tag: 'Before', text: "“There’s a thing you should know before this goes any further.”",
        fx: { flag: { raToldIupd: true, s4e11Bench: 'before' }, log: "Sun Apr 25, the bench. I told Ruth Ann about Monday’s interview before I told anyone else. I told her she should know it first." },
        blocks: [
          { t: 'p', text: "“There’s a thing you should know before this goes any further.”" },
          { t: 'p', text: "“Is it Caroline? I have that one.”" },
          { t: 'p', text: "“It’s not Caroline. It’s the police.” He said it to the bike racks and then made himself say the rest to her. “The campus police. I’ve got an interview tomorrow at ten, at the station up on Seventeenth. A detective’s going back through the fall. November. The night you wrapped my hand.”" },
          { t: 'p', text: "She folded her hands in her lap." },
          { t: 'p', text: "“Thank you,” said Ruth Ann. “That is a thing I would have wished to know before, and you have told me before. I notice the order.”" }
        ] }
    ] },
    { t: 'p', text: "She had been the one to wrap it. At dawn in a locker room, with gauze out of a nursing kit she had owned for ten weeks, and four questions, and no opinion. He waited for her to give him one of the four back. She did not. She asked a new one." },
    { t: 'p', text: "“Will you tell them what you told me?”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“Then it is only a matter of saying it in order. You are good at order. I have seen your drawing.” She touched the corner of the paper sticking out of the book." },
    { t: 'p', text: "A half second." },
    { t: 'p', text: "“I was afraid of you that morning. I would like it known that I am glad it is being asked about. A thing that is never asked about goes on being the size it was.”" },
    { t: 'p', text: "He had not told Tack yet, or his father, or the one other person. He had told her first because she was the one on the bench. It did not feel like an accident, now that it was done." },
    { t: 'set', fx: { stat: { 'ruthann.bond': 1 } } },
    { t: 'p', text: "A car door shut in the lot. Then a second one." },
    { t: 'p', text: "They came up the walk from the lot together, with the Range Rover ticking behind them. Reid had his arm along her shoulders and a paper bag from a breakfast place swinging from his other hand, and he was in sunglasses and a quarter-zip and looked like a man who had been asleep by two. Caroline was in last night’s good shoes and a clean cardigan, with her bag on her shoulder and her hair up." },
    { t: 'p', text: "She saw the bench a full second before he did. Wes watched her see it. Her eyes went across it once, level, without hurry, left to right, and took in the two of them, and the hand’s width of green slats, and the book. She did not slow. Her face did not do anything it had not already been doing." },
    { t: 'p', text: "Then Reid saw it." },
    { t: 'p', text: "“Brother K!” It carried to the far rack. The man with the bicycle winced. “*Yoder!* Look at this. Look at *this.*”" },
    { t: 'p', text: "That was all he said. He pushed the sunglasses up into his hair so that his eyebrows could do the rest, and they did." },
    { t: 'p', text: "“Morning,” Caroline said." },
    { t: 'p', text: "She said it to both of them, pleasantly, with the smile she had for a hallway. It was a good smile. It had arrived exactly on time." },
    { t: 'p', text: "“Morning,” Wes said." },
    { t: 'set', fx: { flag: { morningMorning: true } } },
    { t: 'p', text: "“Good morning, Caroline,” said Ruth Ann. “You left before I woke.”" },
    { t: 'p', text: "“I did. You were sleeping very decidedly.”" },
    { t: 'p', text: "It was a good line. Reid barked at it. It was perfectly friendly, every word, and she did not stop walking to deliver it. Her free hand went up to the strap of her bag and straightened it on her shoulder, where it had been straight already. Then Reid had the door, and she went in on his arm, and the door came shut behind them on its slow arm." },
    { t: 'p', text: "Wes looked at the bike racks. The man with the hangover had finally got his chain through." },
    { t: 'p', text: "Ruth Ann was looking at the door. She looked at it for as long as it took two people to cross a lobby and reach the foot of a stair. Then she turned back, and her hands were where they had been." },
    { t: 'p', text: "“She said ‘Good’ last night,” Ruth Ann said. “I told her upstairs, at once. She has now said ‘Morning.’ Both were correct.”" },
    { t: 'p', text: "He did not have anything to say to that, and she did not seem to need him to. She opened the book on her knee, at the drawing, and moved the drawing to the back." },
    { t: 'p', text: "“I am going to read about anticoagulants,” she said. “You may sit. I would like that.”" },
    { t: 'p', text: "He sat. The sun moved up from his knees to his chest. She read with one finger under the line, and twice she said a drug’s name aloud under her breath, to hear whether she had it, and once she said *no* to a paragraph, quite firmly, and went on. He stayed half an hour. She turned eleven pages in it. He counted, and then he was amused to find that he had counted." }
  ],
  next: 'watch_check'
});
