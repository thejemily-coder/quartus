// S5E05 high_water — "High Water" — SET PIECE — TIER-1 (Wes/Caroline). VISIT #3. Sat Jul 24, 2010, 12:20 – ~4:30 AM CDT.
// A third-floor flat in Lakeview (a Kappa Rho sister's, unnamed, in Europe till August); no power; one candle. Heat 5, NON-SEXUAL.
// Caroline EXTERIOR ONLY. §4.1A #3, ALL FOUR, in its own version:
//   (c) TOUCH: T35 his arm round her; T36 her hand flat inside his shirt, over his heart; T37 noses touching. Touches out: 37.
//   (a) HER WORDS, 3 AM, verbatim: "I'm not asleep, and I'm not going to be, and it isn't the storm."
//   (b) HER BODY: she is shaking, a fine steady tremor, and the room is warm, and she says so herself.
//   (d) THE NEAR KISS, ~4 AM: noses touching; hers, barely voiced: "Not yet." THE ONE ON-PAGE USE IN S5. His smile, then hers. NO KISS.
// ENTRY THREE in the ledger of what counts, verbatim: "Under the mark the water reached." ("That doesn't count." is spent and absent;
//   "the short list" is spent and absent; Montrose is one, the ladder is two; neither is re-quoted.)
// His ONE "Caroline" of E5: at 3 AM. Her "Wes": 1 (the last word before she sleeps).
// PROVISIONAL E4 R14 (s5Wallpaper: hamilton | hole | porch | default): the phone's screen on the stair. ONE if-chain.
// PROVISIONAL E4 R3 (s5e4Finale: still | caroline | rule): her line as her hand goes inside his shirt. ONE if-chain.
// c9 ★ s5e05c9_heart (does | count | quiet) -> s5e5Heart; no stat fx on the option.
// THE TALK, till four, about everything except Reid (never named, never a pronoun): Kaylee; Teddy's form; the Decision; the sister and
//   the sweatshirt "in transit"; the woman on her train; his concrete ("You are the only person who has ever made me care how long a floor
//   takes to dry."); Lollapalooza, verbatim: "Friday I shall be accompanied. Saturday I shall not." / "Saturday, then."; the napkin
//   (*late July: the city.* now true; *August: ?* has its answer, to be written when there is light: seam to the_landing's matchbook);
//   the Fifth Paper: suspended through the fall; she will lift it "when it's worth it." He notes *when*; the narration notes it once.
// He does NOT bring her Tack's question (§13 Q5 assumed). Tack's sentence is not on the page.
// THE TIE-WIRE: on the watch, on the nightstand, by the candle. Nobody explains it.
// SEAM (the_landing): the Green Mill matchbook is pulp; it dries on the stove. SEAM (chatham): the morning is NOT staged here.
// fx (fixed, each guarded at its cap): caroline.bond +1, caroline.trust +1, caroline.tension +1, wes.want +1.
// NEVER: a kiss in any option; mouth on skin; under the covers; clothes off beyond what dries by the stove; names; Frank's watch story;
//   frame 31; "That doesn't count."; a second "Not yet."; the phrase echoed in narration.
// Flags: s5FloodNight, s5NotYetSaid, s5CountsLedger 3, s5e5Heart, s5Visits 3.
PART('high_water', {
  title: "High Water",
  location: "Chicago · Lakeview, a third-floor flat",
  time: 'Sat Jul 24, 2010 · 12:20 AM CDT',
  pov: 'wes',
  heat: 5,
  blocks: [
    // PROVISIONAL E4 — R14 (s5Wallpaper): what she sees on the lit screen, on the stair. One if-chain; all four options written.
    { t: 'if', cond: "f.s5Wallpaper === 'hamilton'", then: [
      { t: 'p', text: "The screen came up with the watch on it: the Hamilton on his mother’s windowsill, and the time across the top. She looked at the picture. Then she looked at his wrist, where the same watch was, running, with rain on the crystal." },
      { t: 'p', text: "“You carry it twice,” said Caroline. She did not make it a question. She went up ahead of the light." }
    ], else: [
      { t: 'if', cond: "f.s5Wallpaper === 'hole'", then: [
        { t: 'p', text: "The screen came up with the site on it, the dig at sunrise, and the time across the top. She looked at it." },
        { t: 'p', text: "“That is a hole,” said Caroline." },
        { t: 'p', text: "“It’s going to be a clinic.”" },
        { t: 'p', text: "“I do not doubt it. At present it is a hole, and you carry it about with you.” She went up ahead of the light." }
      ], else: [
        { t: 'if', cond: "f.s5Wallpaper === 'porch'", then: [
          { t: 'p', text: "The screen came up with the porch on it, the empty one off the chapter’s letter, and the time across the top. She looked at it for the space of two breaths. She knew that porch. She had stood at the top of its steps at first light in May. She did not say anything, and went up ahead of the light; and he understood that he had been told what she thought, and that it was a good deal." }
        ], else: [
          { t: 'p', text: "The screen came up with the picture it had been sold with, drops of water on gray glass, and the time across the top. She looked at it, and at the stair, where the real thing was coming down a step at a time." },
          { t: 'p', text: "“It came like that,” he said." },
          { t: 'p', text: "“Appropriate,” said Caroline, and went up ahead of the light." }
        ] }
      ] }
    ] },
    { t: 'p', text: "He held the telephone out over her shoulder, and they climbed three flights through the water with her shoes in her hand. The screen went dark every fifteen seconds. Each time he pushed the button again, and the stair came back a little higher up." },
    { t: 'p', text: "The flat was at the front. She got the door open by feel. Inside there was a long room with a great deal of pale furniture in it that belonged to somebody with money and no children: a white sofa, a glass table, a wall of books put up by color. A fig tree in a tub stood at the front window. It was taller than she was and had eleven leaves. The window behind it was running like a sheet of glass in a car wash, and the street light that should have been on the other side of it was not there." },
    { t: 'p', text: "She tried a switch. She did it out of manners; nothing happened." },
    { t: 'p', text: "“There will be a candle,” said Caroline. “She is the kind of girl who gives dinners.”" },
    { t: 'p', text: "There was one candle. It was in a kitchen drawer, under the takeout menus, a plain white one, about as long as his hand, that had been lit before. He got the matchbook out of his shirt pocket. It came out as green pulp, and the heads slid off on his thumb. She looked at it, and at him, and went back into the drawer, and found a book of matches from a restaurant neither of them had ever been to. The third one lit. She stood the candle in a water glass. Then the room had a middle, and the two of them were in it, with their shadows on a stranger’s books." },
    { t: 'p', text: "He laid the wet matchbook on the back of the stove, flat, to dry. He could not have said what for." },
    { t: 'p', text: "The stove was gas. She lit a burner off the candle and put a kettle on it, and then she lit the oven as well and let its door down. Blue light came out across the floor. “Your things go on that chair,” she said. “All of them that will come off. I am going to find what there is.” She took the candle and went down the hall with it, and left him the burner." },
    { t: 'p', text: "There was nothing in the place that would have fit him. She came back with a towel the size of a bedsheet. She stood facing the fig tree, with great ceremony, while he got out of the shirt and the jeans and hung them over the chair in front of the oven. She herself had gone into a man’s green sweatshirt that came down to her knuckles, and a pair of flannel trousers rolled twice at the ankle. Her hair was down, and wet, and she had put a comb through it. The blue dress hung on the bathroom door, dripping into the tub." },
    { t: 'p', text: "They drank the tea at the kitchen table. He sat in the towel and his undershirt with his boots upside down by the oven door. Neither of them said much. The rain went on at the windows, front and back, and under it was a deeper noise, steady, which was the street." },
    { t: 'p', text: "In half an hour the shirt and the jeans were no worse than damp. He put them on again. The undershirt was hopeless, and he left it on the chair." },
    { t: 'p', text: "She carried the candle down the hall in front of him." },
    { t: 'p', text: "There was one bedroom, and it had one bed in it, a wide one, with a white cover pulled tight. She set the glass on the nightstand. Then she unbuckled the small gold watch and laid it down beside the candle, face up. The twist of wire stood off the band, and it caught the light. She did not look at him while she did it, and he did not say anything. It lay there ticking, with its bit of black wire, the rest of the night." },
    { t: 'p', text: "“There is one bed,” said Caroline. “There is also a sofa. It is white, and it is five feet long, and I am not going to have a conversation about the sofa.” She was looking at the bed, the way she looked at a page before she marked it. “We shall both be on top of the covers. We shall both be dressed. And I shall not pretend that I am doing it for warmth.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“You may take the side by the wall. I shall want the candle.”" },
    { t: 'p', text: "He lay down. The cover was cold and very smooth under his back. He lay as he would have on a roof, flat, with a place left. The mattress moved, and she came down beside him on her side, facing him, with her knees drawn up a little and her wet hair across his arm. There was nowhere for the arm to go but round her. He put it round her. It fit, from her shoulder down to the small of her back, as if it had been measured for the job, and he felt her breath go out against his collar." },
    { t: 'p', text: "They lay like that perhaps a minute. The candle stood up straight in its glass." },
    { t: 'p', text: "Then her hand moved. It was the right one, the one that had held his for twelve blocks. It came up between them and found the front of his shirt, and undid one button, the third, with two fingers, as a person opens an envelope she has been waiting for." },
    // PROVISIONAL E4 — R3 (s5e4Finale): her line as her hand goes inside his shirt. One if-chain; all three options written.
    { t: 'if', cond: "f.s5e4Finale === 'still'", then: [
      { t: 'p', text: "“You kept your hand where it was, on the roof,” said Caroline. “I am returning the courtesy.”" }
    ], else: [
      { t: 'if', cond: "f.s5e4Finale === 'caroline'", then: [
        { t: 'p', text: "“You said my name on a roof,” said Caroline. “I have been deciding what to do with it.”" }
      ], else: [
        { t: 'p', text: "“You quoted a rule at me on a roof,” said Caroline. “I am going to break a smaller one.”" }
      ] }
    ] },
    { t: 'p', text: "She put her hand inside his shirt. She laid it flat on his chest, on the left side, on the skin. Her palm was warm, and her fingers were still cold at the ends. She spread them a little and then she kept still." },
    { t: 'p', text: "His heart was going. There was no question of hiding it. It was going hard and fast, right up against her hand, like a fist on the other side of a door. She had done this to him once already, the other way about, on his father’s roof. She knew exactly what she had her hand on. He lay there and let her have all of it." },
    { t: 'choice', id: 's5e05c9_heart', style: 'dialogue', prompt: "*Her hand is flat over his heart. She can feel everything it is doing.*", options: [
      { tag: 'Truth', text: "“It does that. Around you.”",
        fx: { flag: { s5e5Heart: 'does' }, log: "Sat Jul 24, after midnight, the flat in Lakeview. No power. She put her hand inside my shirt, over my heart. I told her it does that around her." },
        blocks: [
          { t: 'p', text: "“It does that,” he said. “Around you.”" },
          { t: 'p', text: "“I know that it does.” Her voice was low and quite steady, and her hand was not quite. “I have had it by telephone since December, as an inference. I wished to have it at first hand. I find that the inference was conservative.”" }
        ] },
      { tag: 'Offer', text: "“You can count it if you want.”",
        fx: { flag: { s5e5Heart: 'count' }, log: "Sat Jul 24, after midnight, the flat in Lakeview. No power. She put her hand inside my shirt, over my heart. I told her she could count it if she wanted." },
        blocks: [
          { t: 'p', text: "“You can count it if you want,” he said." },
          { t: 'p', text: "“I have been counting it. I began when I put my hand there.” Her voice was low and quite steady, and her hand was not quite. “I am not going to tell you the figure. You had mine on a roof, and you were not given a number either. One is simply told that it is fast, and that it is on one’s account.”" }
        ] },
      { tag: 'Still', text: "Say nothing. Put his hand over hers, through the shirt.",
        fx: { flag: { s5e5Heart: 'quiet' }, log: "Sat Jul 24, after midnight, the flat in Lakeview. No power. She put her hand inside my shirt, over my heart. I didn't say anything. I put my hand over hers." },
        blocks: [
          { t: 'p', text: "He did not say anything. He brought his free hand up and laid it over hers, on the outside of the shirt, with the cloth between, and held it there against himself." },
          { t: 'p', text: "Her fingers opened wider under his. “Yes,” said Caroline. Her voice was low and quite steady, and her hand was not quite. “Leave it there. I should like to be held to it.”" }
        ] }
    ] },
    { t: 'set', fx: { flag: { s5FloodNight: true, s5Visit3: true } } },
    { t: 'p', text: "After that they talked. It was what the two of them had always done instead, and they were good at it, and for once nobody had to hang up." },
    { t: 'p', text: "“Tell me about the child,” she said, into his shoulder. “The one you were holding on a sidewalk, the first time my mother ever saw you.”" },
    // E5 READ (s5e5Report, sunday_catcher m3): on 'kaylee' she has already had the dozer man and the terms by telephone (#119).
    { t: 'if', cond: "f.s5e5Report === 'kaylee'", then: [
      { t: 'p', text: "“You’ve had her. She asked was I the dozer man and gave me terms.”" },
      { t: 'p', text: "“I have had her terms. I should like the rest of her.”" },
      { t: 'p', text: "“I told her what I do. That the steel goes inside the concrete, and nobody sees it. She said that’s sad for the steel.”" }
    ], else: [
      { t: 'p', text: "“She’s four now. She came up the walk and looked me over and asked was I the dozer man. I said I tie steel. I said it goes inside the concrete, and nobody sees it. She said that’s sad for the steel.”" }
    ] },
    { t: 'p', text: "“It is sad for the steel,” said Caroline. He felt her smile against the shirt; and then he felt it stop. “She is four, and she has gone straight to the one thing about your work that I have never been able to say to you. I shall not get past it for a week. And counsel?”" },
    { t: 'p', text: "“He’s written the form. For the three mothers. It’s got a line for the date, and a line that says *in my opinion.* Nobody’s signed it.”" },
    { t: 'p', text: "“Nobody will, until he strikes *in my opinion.* A mother has no opinions. She has findings. Tell him that it comes from the audit.”" },
    { t: 'p', text: "The gutters roared, and slackened, and roared. She was quiet for a time, and when she spoke again it was to the ceiling." },
    { t: 'p', text: "“I have thought again about your basketball player. I was too easy on him. I said that he was entitled to go.”" },
    { t: 'p', text: "“He was.”" },
    { t: 'p', text: "“He was. But a person who is entitled to go ought to be able to say so in a room with the door shut, to one other person. If he cannot do that, he is not leaving. He is being carried out by an audience.”" },
    { t: 'p', text: "He let that one lie where she had put it. Her hand on his chest had not moved." },
    { t: 'p', text: "“Whose bed is this?” he said." },
    { t: 'p', text: "“A sister’s. She took her degree in May and was given Europe, as one is given luggage. She sends me a card from each country with the temperature on it and nothing else.”" },
    { t: 'p', text: "“Has she got a name?”" },
    { t: 'p', text: "“She has a fig tree, and a brother at Dartmouth, by the evidence of this sweatshirt, and she lent me a key without asking what I wanted it for. I am not going to tell you her name. I should like there to be one person in all this who asked nothing and was told nothing.” She plucked at the green sleeve. “Yours is in a drawer in Lake Forest. It is still in transit. I did not think to bring it to a jazz club.”" },
    { t: 'p', text: "“You’ve had it since March.”" },
    { t: 'p', text: "“Things in transit take as long as they take. Ask the post office.”" },
    { t: 'p', text: "She told him about a woman on her morning train. The woman sat in the same seat every day with the same book, and it was always open at the same place. Caroline had looked: page ninety, for six weeks. “In June I had her down as a fraud. Now I think that she has found the one page and sees no reason to go on. I envy her to a degree that I should not like looked into.”" },
    { t: 'p', text: "The candle was down a third. On the nightstand the watch said ten to two." },
    { t: 'p', text: "“How is the floor?” she said. “The one from the ninth. You told me that it came out from under its blankets.”" },
    { t: 'p', text: "“Fifteen days. It gets to strength at twenty-eight.”" },
    { t: 'p', text: "“It is not dry yet?”" },
    { t: 'p', text: "“It doesn’t dry. It cures. Drying’s the thing you’re trying to stop. You keep it wet so it goes slow. The slower it goes, the harder it gets.”" },
    { t: 'p', text: "“You keep it wet so that it will be strong.”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "She seemed to turn that over. Outside, half of Chicago was being kept wet. “You are the only person who has ever made me care how long a floor takes to dry.”" },
    { t: 'p', text: "“Cure.”" },
    { t: 'p', text: "“I heard you. I am leaving it wrong on purpose. You will want something to correct in August.”" },
    { t: 'p', text: "“What’s in August?”" },
    { t: 'p', text: "He felt her breathe in. Her hand stayed flat." },
    { t: 'p', text: "“There is a festival in the park, in a fortnight. Mr. Strand has put you on a floor for it, and Kasia has eleven exclamation points invested. I am going to tell you how it stands, once.” She said the next part evenly, with no weight on any word. “Friday I shall be accompanied. Saturday I shall not.”" },
    { t: 'p', text: "He did not ask by whom. It was the nearest that the room came, all night, to the one name that was not in it; and it went by like a truck on a far road, and neither of them turned a head." },
    { t: 'p', text: "“Saturday, then,” he said." },
    { t: 'p', text: "“Yes.” Her fingers pressed once, and eased. “Have you the napkin?”" },
    { t: 'p', text: "It was in his wallet, on the nightstand. He got it out one-handed. It was damp through, and soft as cloth, and the ink had spread a little at the edges of her small slanted letters. She took it from him and held it to the candle." },
    { t: 'p', text: "“*Late July: the city,*” she read. “That is now true. I had not supposed, when I wrote it, that it would be as true as this.” She turned it to the light. “*August,* and a question mark. It has its answer. I shall write it in when there is light, on something that will take ink. This would come apart under a pen.”" },
    { t: 'p', text: "She gave it back. He put it in the wallet, and the wallet on the nightstand, beside the watch." },
    { t: 'p', text: "“And the paper?” he said. “I looked on Monday. It still says suspended.”" },
    { t: 'p', text: "“Through the fall. It will go on saying so through the fall.” She was quiet a moment. “I shall lift it when it’s worth it.”" },
    { t: 'p', text: "He noted the word. She had been raised in a house that ran on *if* and *should* and *one might,* and she spoke all of it like a native. At ten past two in the morning, on a stranger’s bed, she had said *when.*" },
    { t: 'p', text: "There was a thing he had brought home from Tennessee. Tack had handed it to him on a porch, and he had carried it thirteen days. He had it with him now. It lay directly under her hand. Twice he felt it come up as far as his teeth, and twice he let it go back down. He told himself that it was the wrong night for it. He would have another name for that by the state line." },
    { t: 'card', kind: 'time', text: "ABOUT 3 AM" },
    { t: 'p', text: "The storm had gone off to the east. He had heard it go: the thunder had got slower, and farther apart, like a freight train clearing a town. The rain had stopped. The gutters were still running, and the candle had burned down past the rim of the glass, so that the light came up through the water marks on it." },
    { t: 'p', text: "She had not spoken for twenty minutes. Her breathing was slow and even. Her hand lay where it had lain since one o’clock, and her hair had dried in a tangle against his arm. He thought that she was asleep. He was working out how to lie for four more hours without moving the arm, and finding that he did not mind the arithmetic." },
    { t: 'p', text: "“I’m not asleep,” said Caroline, into his shirt, “and I’m not going to be, and it isn’t the storm.”" },
    { t: 'p', text: "It went into him at the collarbone. He lay still with it. He had been told a good many things by this girl in a year, on stairs and telephones and a roof. He had never been told anything so plainly, in so few words, in the dark." },
    { t: 'p', text: "“Caroline,” he said." },
    { t: 'p', text: "He said it once. It was all he said." },
    { t: 'p', text: "She was shaking. He had not felt it begin. It was a fine, steady tremor, very small, and it went all through her: through her shoulders under his arm, and down her back, and into the hand on his chest, so that he could feel each of her fingers separately against his skin. The oven had been on for three hours with its door down. The room was as warm as a kitchen." },
    { t: 'p', text: "“I am shaking,” said Caroline. “You will have noticed. It is not the cold. The room is perfectly warm, and so am I. I thought that I had better say so before you were kind about it and went to look for a blanket.”" },
    { t: 'p', text: "He did not say that she was cold. He did not move his arm. He tightened it a very little, to let her know that he had hold of her, and she let her forehead come down against his neck and went on shaking, and neither of them did anything whatever to make it stop." },
    { t: 'card', kind: 'time', text: "ABOUT 4 AM" },
    { t: 'p', text: "The candle was a finger high. The flame had got long and smoky, and it leaned over the lip of the glass." },
    { t: 'p', text: "She had lifted her head. She had done it to say something. He had felt her draw the breath for it, and she had got up on her elbow, over him, with her hair hanging down on one side and the light behind it. Then she had not said it." },
    { t: 'p', text: "She was looking at him, and he looked back. There was a place by her left eye where the lashes grew a little crooked. There was the mark his collar button had left in her cheek. Her eyes went over his face slowly, the forehead and the eyes and then the mouth, and stayed on the mouth, and she did not pretend that they were anywhere else." },
    { t: 'p', text: "He did not move. He could not have said which of them came the last inch. It was less than an inch. Her nose touched his, at the side, and lay there." },
    { t: 'p', text: "Nobody breathed. He could feel that she was not breathing. Her hand was still inside his shirt, and under it his heart was making a noise that he thought could be heard in the street. Her mouth was so near his that he could feel the warmth come off it. It was no farther from him than the thickness of the napkin. It would not have been a decision. It would have been a thing that happened, like the lights going out, and afterward nobody would have been able to say who did it." },
    { t: 'p', text: "The candle hissed in its glass." },
    { t: 'p', text: "“Not yet.”" },
    { t: 'p', text: "It was hers, and she barely voiced it. He got it on his lip, as breath, more than he heard it." },
    { t: 'p', text: "He knew those two words. She had given them to him three times in the first year, on a stair and on a telephone and on a step, and she had told him afterward that she had handed him an adverb and let him carry it for months without a noun. Each of those times he had heard a door, shut gently. He lay under her now with her nose against his, and they were the same two words, and there was no door in them. There was no doubt left what they were for. She had not said no. She had told him the tense." },
    { t: 'p', text: "He smiled. He could not have stopped it. It went across his whole face, an inch from hers, where she could not miss it." },
    { t: 'p', text: "She saw it. And then she smiled too, slowly, the wide one, the one that was her father’s and that she kept for nobody. Her nose was still on his. They lay there grinning at each other in the last of a candle, like two people who have got away with something." },
    { t: 'set', fx: { flag: { s5NotYetSaid: true } } },
    { t: 'p', text: "Then she put her head back down where it had been." },
    { t: 'p', text: "“That goes in,” said Caroline, to his collar." },
    { t: 'p', text: "“In what?”" },
    { t: 'p', text: "“The ledger of what counts. I am keeping one. I find that I have been keeping it since June.” Her voice had the desk in it again, a little; it was not at all steady. “Entry three. Under the mark the water reached.”" },
    { t: 'p', text: "“What are one and two filed under?”" },
    { t: 'p', text: "“You know what they are filed under. You were present at both.”" },
    { t: 'p', text: "He was. He lay and went over them, a car door and a ladder, and this. It was not a long ledger. He thought it was the best thing he owned." },
    { t: 'if', cond: "s['caroline.bond'] < 35", then: [ { t: 'set', fx: { stat: { 'caroline.bond': 1 } } } ] },
    { t: 'if', cond: "s['caroline.trust'] < 35", then: [ { t: 'set', fx: { stat: { 'caroline.trust': 1 } } } ] },
    { t: 'if', cond: "s['caroline.tension'] < 35", then: [ { t: 'set', fx: { stat: { 'caroline.tension': 1 } } } ] },
    { t: 'if', cond: "s['wes.want'] < 25", then: [ { t: 'set', fx: { stat: { 'wes.want': 1 } } } ] },
    { t: 'set', fx: { flag: { s5CountsLedger: 3 } } },
    { t: 'p', text: "The shaking had gone out of her. He did not know when. Her hand lay heavy on his chest now, and warm to the ends of the fingers." },
    { t: 'p', text: "“Wes,” she said. It was hardly a word. It was the one she ended telephone calls with, and she ended this with it." },
    { t: 'p', text: "The window went gray behind the fig tree. He could see the eleven leaves, one after another. On the nightstand the candle went under in its own wax and put itself out, and a thread of smoke stood up from the glass, and beside it the watch ticked on with its bit of wire. Down in the street somebody started a pump." },
    { t: 'p', text: "She was asleep at last. Her hand had not moved. He was not asleep, and he was not going to be, and he did not mind at all." }
  ],
  next: 'hm'
});
