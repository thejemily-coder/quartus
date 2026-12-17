// S6E07 the_floor — "The Floor" — TIER-1 ★ (the owed dance; DECISIONS S6E07-10 / REV-1). Group A. sc 2, target ~3,600 on the canon path.
// Sat Oct 9, 2010, 4:45-9:25 PM. The Saab south (37 to Paoli, then west); West Baden Springs Hotel, the atrium.
// "Dance with me." is PAID with a hand, never re-said. The song: "Someone to Watch Over Me" (Gershwin, 1926). Pianist unnamed; no dimensions; no program.
// REV-1: at the end of the first song HE kisses her (K30) and she lets him: the first time anywhere anyone could see. Several more through the evening:
//   K31 hers (second song), K32 hers (the table), K33 his (under the rim of the dome, leaving). Overlook kisses therefore renumber K34-K36 (sheet said K31-K33).
// c2 s6e07c2_firstsong (nothing | owed | warn) -> s6FirstSong. c3 s6e07c3_dance = Q-5 (plain | led | who) -> s6DanceQ; wantQ +1 (< 5).
// Flags: s6Dance 'paid'; s6FloorKiss true. Carry: s6ThirdLetter 'verb' ("set down", used by her on purpose); s6e7Wear (one line at the corner).
// Her dress: dark wine, not on the page before (navy = race night; green and black both spent). Nonny's pearls. Flat shoes.
// Her "Wes": ZERO here. No contractions from her. Nonny PRESENT TENSE. No photograph taken of them. Reid's texts not read on the floor. The word "date" never.
PART('the_floor', {
  title: "The Floor",
  location: "The navy Saab, south · West Baden Springs Hotel, the atrium",
  time: 'Sat Oct 9, 2010 · 4:45 PM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "The Saab came around the corner of Seventeenth at 4:44 with its top up. She leaned across the seat and pulled up the lock on his side, because the car was older than either of them and had to be let into by hand." },
    { t: 'p', text: "She was in the camel coat, buttoned to the neck. He could not see what was under it. He understood from the way she kept her eyes on the mirror that this had been arranged." },
    { t: 'if', cond: "f.s6e7Wear === 'jacket'", then: [
      { t: 'p', text: "She looked at the jacket once, from the collar to the cuff. “You own a jacket,” she said. “I had it down as a rumor.”" }
    ] },
    { t: 'if', cond: "f.s6e7Wear === 'shirt'", then: [
      { t: 'p', text: "She looked at the shirt once, from the collar to the cuff. “You have ironed,” she said. “I can see where you stopped to think.”" }
    ] },
    { t: 'if', cond: "f.s6e7Wear === 'tie'", then: [
      { t: 'p', text: "She looked at the tie once. Her right hand came off the gearshift an inch, as if to fix it, and went back. “It is level,” she said. “I am astonished, and I am leaving it alone.”" }
    ] },
    { t: 'p', text: "“Where am I going, Kincaid?”" },
    { t: 'p', text: "“South. Thirty-seven to Paoli, and then west. About an hour and a quarter.”" },
    { t: 'p', text: "“And what is at the end of it?”" },
    { t: 'p', text: "“A floor.”" },
    { t: 'p', text: "“You are going to make me drive sixty miles on a noun.” She put the car in gear. She did not sound as though she minded." },
    { t: 'p', text: "It was an hour and a quarter of October. The fall had been dry, and the corn stood in the fields the color of paper bags, where it had not been cut. South of Bedford the land began to fold. The road went down through limestone cuts and came up again beside barns, and the sun was low on her side of the car and lit the fine hairs at her temple. She drove as she did everything, a little faster than was asked of her, with both hands when it counted." },
    { t: 'p', text: "They talked the whole way, and it was easy, and it was fast. He had wondered whether it would be. They had had one sort of night on Wednesday and another on Thursday, and he had half expected to find a third person in the car who had to be introduced. There was only Whitlock, and she had opinions." },
    { t: 'p', text: "“The faculty council sits again on the nineteenth,” she said. “I owe the desk a preview by tomorrow evening. I have told Reid that I am working all weekend. I intend to make it true on Sunday.”" },
    { t: 'p', text: "“How long’s the preview?”" },
    { t: 'p', text: "“Eighteen inches, on an agenda that has been amended twice by people who did not attend. I shall be done by four, and I shall resent it until six.”" },
    { t: 'p', text: "She gave him the Senate race in the time it took to pass a grain truck. Coats, who had held the seat once and gone off to be a lobbyist and come home to ask for it back. Ellsworth, the sheriff, who had been handed the nomination by a committee in a room. They were to debate in the coming week. “I shall watch it with a pencil,” she said. “One of them will say ‘Hoosier values’ before the first question has ended, and I shall put a mark in the margin for each time, and at the close I shall know nothing about either man except his stamina.”" },
    { t: 'p', text: "“You’ll have a favorite by the end.”" },
    { t: 'p', text: "“I shall have a least disliked. It is the most that the form allows. Do not try to recruit me, Kincaid.”" },
    { t: 'if', cond: "f.s6ThirdLetter === 'verb'", then: [
      { t: 'p', text: "A while after Mitchell she was telling him about a dean who would not be quoted. “He talked for half an hour,” she said, “and at the end of it he said that none of it was for attribution. So I closed the notebook, and I set down the pencil, and I asked him the same question again.”" },
      { t: 'p', text: "She let a quarter of a mile go by. She was looking straight ahead." },
      { t: 'p', text: "“You’re using my verb,” he said." },
      { t: 'p', text: "“I am using a verb. You may have suggested it.” The corner of her mouth moved. “I wished to see whether you would hear it. You are very quick about your own property.”" }
    ] },
    { t: 'p', text: "Paoli had a courthouse in the middle of a square, with white columns, and a clock on it. She went around three sides of it and out the other end, west. The road narrowed. There were hills on both sides now with the leaves turned on them, and the light had gone long and yellow." },
    { t: 'p', text: "She was quiet for a mile. Then she said, to the windshield, “He lands things on me from Chicago all evening. Photographs. I shall answer them. I should like you not to watch me do it.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“Thank you.” That was all that either of them said about it, and she shifted down for the last turn." },
    { t: 'p', text: "The road came over a rise and the dome was simply there." },
    { t: 'p', text: "It stood at the end of a long drive between brick gateposts, cream-colored, with red on it, and it was far too big for the town. It was too big for the county. It looked as though it had been set down in the valley for the night by somebody who meant to come back for it. Under the dome the hotel went around in a ring, floor upon floor of windows, with towers at the corners." },
    { t: 'p', text: "She said nothing for the whole length of the drive. She took it at ten miles an hour, under the trees, with her chin a little forward over the wheel." },
    { t: 'p', text: "“You found a floor,” she said finally, “with a roof on it.”" },
    { t: 'p', text: "“I looked at a picture.”" },
    { t: 'p', text: "“You looked at a great many pictures. I know what it costs you to choose.” She parked between two sedans with ribbons on their antennas, and turned the key, and sat for a second with her hands in her lap. “Very well. Take me in.”" },
    { t: 'p', text: "There was a clerk at a desk in the lobby, who smiled at them and did not ask what they wanted. There was a short dark passage. Then it opened." },
    { t: 'p', text: "The room was round, and he could not have thrown a baseball across it. The floor was laid in small tile, in patterns, and it went away from them like a field. All around it the hotel rose in six rings of windows that looked inward, with a little balcony at every one. People had left lamps on in some of the rooms. Over all of it was the dome, ribbed like the inside of an umbrella, with the last of the daylight coming gray and gold through the glass. There were palms in pots. On the far side there was a fireplace that a man could have stood up in, and near it a grand piano with nobody at it yet." },
    { t: 'p', text: "He had seen the photograph load a line at a time on a telephone. It had not told him anything." },
    { t: 'p', text: "Caroline stood beside him with her head tipped back. Her mouth was a little open. She looked for a long time, all the way around, as she would have read a page she expected to be asked about." },
    { t: 'p', text: "“Nobody,” she said quietly. “Not one soul.” She brought her eyes down to him. “I have checked the mile, as well. I am satisfied.”" },
    { t: 'p', text: "Then she undid the coat." },
    { t: 'p', text: "She did it from the top button down, without hurry, and gave it to him to hold. The dress was a dark red, the color of wine in a bottle, and nearly black where it folded. He had not seen it before. It had sleeves to the elbow and a plain neck, and it was cut close to the waist and then let go, so that the skirt moved a half second after she did. Her grandmother’s pearls lay along her collarbone. She wore flat black shoes with a strap. Her hair was down." },
    { t: 'p', text: "He did not get a line. He stood there with her coat over his arm like a man at a cloakroom, and he looked, and he had nothing whatever to say. In thirteen months that had happened to him with her perhaps four times." },
    { t: 'p', text: "She watched him not get one. She gave it its full time. She was pink along the cheekbones, and she was enjoying herself a great deal." },
    { t: 'p', text: "“That will do, Kincaid,” she said. “I shall take it as read.”" },
    { t: 'card', kind: 'time', text: "6:10 PM · a table at the rim" },
    { t: 'p', text: "There were café tables at the edge of the floor, under the first ring of balconies. They took one. A girl in a black apron brought menus, and Caroline ordered for the table without opening hers, which she had done to him in four restaurants and would do in the next." },
    { t: 'p', text: "It was one plate between them at first. It was a chicken sandwich that had been cut in four, with a hill of fries. She ate her half and then, absently, in the middle of a sentence about the copy desk, a good part of his. She looked down and found the plate empty and seemed mildly surprised by it." },
    { t: 'p', text: "“I shall want another,” she said to the girl. “The same. And he will want one that I do not touch.”" },
    { t: 'p', text: "He noticed the plate. He had been told to. He did not say so, and he found that he did not want to be a man who was keeping score of what she ate for somebody else. He let it go. She finished most of the second one too." },
    { t: 'p', text: "A wedding was going on somewhere off the round room. A pair of tall doors on the far side would open, and a band would come out of them, brass and a drum kit, playing something from a movie. Then the doors would swing shut and take it away again. People from the wedding had begun to drift out onto the tile in ones and twos. The men had their jackets hooked on a finger and the women were carrying their shoes. It was cooler out here, and there was a great deal of room." },
    { t: 'p', text: "At about seven a man in a dark suit crossed the floor with a glass of water, set it on the piano, and sat down. He was sixty or so. He did not have any music with him. He played a few bars of nothing, to hear the room, and then he began on the old songs, one after the other, with no talk between them. They were the songs that everybody’s grandparents had courted to. Most of the room did not listen. The sound went up into the dome and came down again softer." },
    { t: 'p', text: "Three or four of the wedding’s couples had begun to dance. They were a long way from one another on the tile, and none of them was any good at it, and they were perfectly happy. A groomsman was dancing with a very small flower girl who stood on his shoes." },
    { t: 'p', text: "Caroline had turned her chair a little toward the piano. She had her chin on her hand. Her first finger was moving on her cheek, keeping the time. She did not know that it was. He had watched that finger keep time on the inside of his wrist for forty minutes in July, in a club in Uptown, and he knew what it meant when it slowed." },
    { t: 'p', text: "The man at the piano ended a song. He took a drink of his water." },
    { t: 'p', text: "Wes stood up. His chair made a noise on the tile. She looked around at it, and then up at him, and he saw her understand, and saw her go still. He had said three words to her on that sidewalk, and she had told him the price of them. He did not say them again. He held out his hand." },
    { t: 'choice', id: 's6e07c2_firstsong', style: 'dialogue', prompt: "Your hand is out, over a café table, in a lit room, in front of strangers. The man at the piano is about to start again.", options: [
      { tag: 'Nothing', text: "Say nothing. Hold out your hand.",
        fx: { flag: { s6FirstSong: 'nothing', s6Dance: 'paid' }, log: "Sat Oct 9, West Baden. I held out my hand and said nothing. She took it." },
        blocks: [
          { t: 'p', text: "He said nothing at all. He kept his hand where it was." },
          { t: 'p', text: "She looked at the hand for about a second, as she would have looked at a sentence that had come in correct. Then she laid her own in it, and stood." }
        ] },
      { tag: 'Owed', text: "“I owe you this from a sidewalk.”",
        fx: { flag: { s6FirstSong: 'owed', s6Dance: 'paid' }, log: "Sat Oct 9, West Baden. I held out my hand and told her I owed her this from a sidewalk." },
        blocks: [
          { t: 'p', text: "“I owe you this from a sidewalk,” he said." },
          { t: 'p', text: "“From a sidewalk, with interest,” she said. “I have kept the account.” She laid her hand in his, and stood." }
        ] },
      { tag: 'Warn her', text: "“I should tell you I’ve done this twice, and once was a wedding.”",
        fx: { flag: { s6FirstSong: 'warn', s6Dance: 'paid' }, log: "Sat Oct 9, West Baden. I held out my hand and warned her I'd done this twice." },
        blocks: [
          { t: 'p', text: "“I should tell you I’ve done this twice,” he said, “and once was a wedding.”" },
          { t: 'p', text: "“Then you are overdue for a third,” she said. She laid her hand in his, and stood. “Stand up straight.”" }
        ] }
    ] },
    { t: 'p', text: "He walked her out onto the tile. It was farther than it had looked. They went past the last of the palms and out from under the balconies, and the dome opened over them, and there was nothing around them at all but floor." },
    { t: 'p', text: "The man at the piano began again. It was four bars, slow, with the left hand walking down under them." },
    { t: 'p', text: "Something happened to her face. It was not anything that she had arranged. Her eyes went to the piano and stayed there, and her lips came apart, and for the length of those four bars she was a good deal younger than nineteen. He did not know why. He knew the song as everyone did, by its tune and by its name. It was “Someone to Watch Over Me.”" },
    { t: 'p', text: "Then she stepped in." },
    { t: 'p', text: "She put her left hand on his shoulder and her right in his, and stood closer than the wedding’s couples were standing. And she led. There was no mistaking it. She took him back a step and around, on the beat, with a small pressure of her hand, as she might have steered a shopping cart she was fond of. He let her. He had no vanity about it. For sixteen bars he went where he was put, and watched her count, and found that if he did not think about his feet they would do it." },
    { t: 'p', text: "At the turn of the tune she looked up at him. She had made up her mind about something. Her hand on his shoulder eased. Her weight came back off her toes. She waited, in the middle of a step, for him to take it." },
    { t: 'p', text: "He took it. He set his hand flat against her back, under the shoulder blade, and brought her around himself. She came. She had given it to him as she gave over a draft that she was finished defending. He thought that it was the most trusting thing she had ever done in his sight, and all that she had done was stop steering." },
    { t: 'p', text: "Her left hand slid from his shoulder to the back of his neck. It settled just above the collar, with the thumb behind his ear. She had put it there once before, on a staircase in the Zeta house, the fall that they were freshmen, and he had felt it for a week. He felt it now down to his heels." },
    { t: 'p', text: "They went around slowly. Six rings of windows turned over her head. A bridesmaid went by them toward the lobby in her stocking feet, with her shoes swinging from two fingers, and she smiled at them. It was the smile that anybody would give a couple on a dance floor. She did not look twice. Nobody there had any reason to." },
    { t: 'p', text: "He put his mouth down near her ear, in her hair." },
    { t: 'choice', id: 's6e07c3_dance', style: 'dialogue', prompt: "One question, low, where only she can hear it.", options: [
      { tag: 'Plain', text: "“Where did you learn to dance like that?”",
        fx: { flag: { s6DanceQ: 'plain' }, log: "Sat Oct 9, West Baden. On the floor I asked her where she learned to dance like that." },
        blocks: [
          { t: 'p', text: "“Where did you learn to dance like that?”" }
        ] },
      { tag: 'Led', text: "“You were leading. Where did you learn to do that?”",
        fx: { flag: { s6DanceQ: 'led' }, log: "Sat Oct 9, West Baden. On the floor I told her she had been leading, and asked where she learned it." },
        blocks: [
          { t: 'p', text: "“You were leading,” he said. “Where did you learn to do that?”" },
          { t: 'p', text: "“You noticed. Most men do not, until it is pointed out to them by a third party.”" }
        ] },
      { tag: 'Who', text: "“Who taught you this?”",
        fx: { flag: { s6DanceQ: 'who' }, log: "Sat Oct 9, West Baden. On the floor I asked her who taught her to dance." },
        blocks: [
          { t: 'p', text: "“Who taught you this?”" }
        ] }
    ] },
    { t: 'if', cond: "(s.wantQ || 0) < 5", then: [ { t: 'set', fx: { stat: { wantQ: 1 } } } ] },
    { t: 'p', text: "She did not answer at once. They went a quarter of the way around." },
    { t: 'p', text: "“My grandmother,” she said. “Nonny. In the coach house, to a record. She led. She says that a girl ought to learn to lead, so that she will know when she is being led badly.”" },
    { t: 'p', text: "He waited. Her thumb moved once behind his ear." },
    { t: 'p', text: "“You are not leading badly,” she said." },
    { t: 'p', text: "The song went through its middle part and came home. The man at the piano let the last chord ring, with his foot down, and it rose into the dome and thinned out and was gone. Somebody at the tables clapped, twice. The other couples came apart and stood laughing." },
    { t: 'p', text: "She did not step back." },
    { t: 'p', text: "She stood where the song had left her, with her hand on his neck and her other hand in his. He looked over her head at all of it. There were the six floors of windows, and the wedding’s people, and a waiter with a tray, and the man at the piano turning over nothing on an empty music stand. There were forty strangers in a lit room. None of them was looking, and any of them could have." },
    { t: 'p', text: "He had kissed her in a parked car, and in the basement of a newspaper, and on gravel above a lake in the dark. Every one of those places had been chosen because nobody could see into it." },
    { t: 'p', text: "He bent his head and kissed her." },
    { t: 'p', text: "She let him. She saw it coming with her eyes open, the whole way down, and she did not look to either side. Her chin came up. It was not a brief kiss, and it was not hidden behind anything. Her mouth was warm and tasted faintly of salt. Her fingers tightened at the back of his neck and held him there for a breath longer than he would have dared to stay." },
    { t: 'p', text: "Nobody did anything. The waiter went on with the tray. The flower girl was being carried off to bed over a shoulder. The roof did not come down. That was the whole of it. A boy had kissed a girl on a dance floor in Indiana on a Saturday night, and it had been of no interest to anyone." },
    { t: 'set', fx: { flag: { s6FloorKiss: true } } },
    { t: 'p', text: "She opened her eyes. She looked a little dazed, and very young, and then she looked like herself." },
    { t: 'p', text: "“There,” she said. “Now it has happened somewhere.”" },
    { t: 'p', text: "The man at the piano started something slower. Neither of them knew it. They stayed on the floor for it anyway. She put her head down against his collarbone, which she had never done standing up, and he held her and moved as little as would still count as dancing. Halfway through she lifted her face and kissed him herself. It was quick and certain, and it landed a little to one side. She did it as a person does who has found a light switch in a strange house and tries it a second time to be sure." },
    { t: 'p', text: "“I wished to see whether it would work twice,” she said." },
    { t: 'p', text: "“And?”" },
    { t: 'p', text: "“It appears to be reliable.”" },
    { t: 'p', text: "He was happy. It was nothing complicated, and it was not the kind that he would have to pay for later in a parking lot. He was happy in an ordinary way, in public, and the room took the two of them for exactly what they were and thought no more about it. He had not known how much he had wanted to be taken for it. He knew, too, why the room was sixty miles from Bloomington. He let himself not think about that for the length of a song, and it was easier than it should have been." },
    { t: 'p', text: "They danced four in all. In between they sat, and she drank coffee out of a hotel cup with a gold line on it, and they made up the wedding. She decided that the bride’s mother was the one in green, who kept counting the centerpieces through the open doors. He thought that the best man had lost the ring at some point that day and found it again. She had her foot hooked around his ankle under the table. In the middle of his theory about the ring she leaned across the corner of the table and kissed him, for no reason, with her hand flat on the cloth. Then she sat back and picked up the cup." },
    { t: 'p', text: "“Go on,” she said. “He had lost the ring.”" },
    { t: 'p', text: "“You can’t do that in the middle of a sentence.”" },
    { t: 'p', text: "“I find that I can. I have never once been able to do it in a room with the lights on, Kincaid. I mean to do it for no reason at all while the opportunity lasts.” She looked at him over the rim. Her eyes were very bright. “The ring. Proceed.”" },
    { t: 'p', text: "It was a quarter past nine before either of them looked at a clock. The dome had gone black over them, and the rings of windows were lit, and the wedding’s doors had been propped open for good. Her BlackBerry lay on the table beside the saucer. It had lit up three times since they sat down. Each time she had let it finish. Now it lit a fourth time, and she put out one finger and turned it over on its face without reading it." },
    { t: 'p', text: "“In the car,” she said to it. She did not say it unkindly." },
    { t: 'p', text: "He paid. It came to thirty-four dollars of the forty-one, with the tip. She watched him count it out and for once made no offer to divide it. He held the coat for her and she put her arms into it and left it open." },
    { t: 'p', text: "At the edge of the tile, where the balconies began, he stopped her with a hand on her sleeve. She turned around. He kissed her once more, under the rim of the dome, with a porter going by them pushing a cart of folded chairs. She kissed him back and took her time over it." },
    { t: 'p', text: "“That is four,” she said, when she had her breath. “In front of witnesses. I have been counting, and I am not in the least ashamed of myself.” She took his arm, and they went out through the dark passage and the lobby to the car." }
  ],
  next: 'road_north'
});
