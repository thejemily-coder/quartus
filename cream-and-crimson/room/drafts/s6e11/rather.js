// S6E11 rather — "Rather" — TIER-1; RUNG 7 (Group A). sc 6, target ~3,400. [X: her mouth on him, the first time; steps 6 -> 7]
// MON Nov 1, 2010. Call #159 (3:15 PM, HERS, forty seconds; recounted at the head of the scene); 6:15-8:40 PM the lot behind Ernie Pyle, the Saab,
//   Griffy Lake (the gravel pull-off of S6E05; the sheet's "upper lot"). DECISIONS S6E11-3, -3a, -9, -B1.
// Both are 19. Caroline EXTERIOR ONLY, NO CONTRACTIONS, never the cover, nothing about Piper from her. The Saab is SILENT (no music).
// "It was stupid" (school; law; exposure) -> c4 -> "I rather liked it" (near-verbatim, user) -> she asks three times what he would have done (the list
//   comes back; his contractions leave) -> "There. That one. I wanted to see it with no one holding you." -> RUNG 7, moved by HER in a sentence; every
//   escalation asked for by her in words; nothing done for her ("No. Tonight was that. I shall collect.").
// NO MARK and NO LINE ABOUT MARKS (nothing near his throat; the absence is not commented on). "Not yet." unspoken; Q-7 not re-asked; no "I love you".
// THE CHEATING SENTENCE: once, plain, his (Piper). Kisses by the E7 convention: K44 (hers, before), K45 (his, after; she permits it).
// SEED (exterior): "I was not afraid of you. Not up the street, and not just now. I looked for it, to be thorough. It is not there." on every c5 option.
// Beat 9: Reid telephoned her at two (matches for_my_girl beat 7).
// c4 s6e11c4_stupid (know | again | review) -> s6StupidAnswer. c5 s6e11c5_after (noted | safe | coat) -> s6GriffyAfter. Register only.
// Effects: s6Call159, calls.count +1 (-> 159); s6RatherLiked; s6GriffyRung7 (NOT s6Griffy, E5's); s6NotAfraid; caroline.steps +1 (guard < 7).
PART('rather', {
  title: "Rather",
  location: "The navy Saab · Griffy Lake, the upper lot",
  time: 'Mon Nov 1, 2010 · 6:15 PM',
  pov: 'wes',
  heat: 5,
  blocks: [
    { t: 'p', text: "She had called at a quarter past three. It was the hundred and fifty-ninth call, and it was hers, and it had lasted forty seconds." },
    { t: 'p', text: "“I am not discussing it on a telephone,” Caroline had said. She had not said hello. “The lot behind Ernie Pyle. A quarter past six. You are driving nowhere. I am.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“Are your hands intact.”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“Then that is one,” she had said, and hung up." },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, flag: { s6Call159: true } } },
    { t: 'p', text: "Usually she typed it. *Where I am:* and then a place. Today she had said the place aloud, in the same form, and he had spent three hours hearing it. Rhett had talked to him in that time, and Reid had, and most of the house. Nobody else had asked about his hands." },
    { t: 'p', text: "The Saab was in the lot at 6:15 with the top up and the engine running. He got in. He had his jacket on this time. At lunch he had gone up North Jordan in his shirt." },
    { t: 'p', text: "She was in the camel coat, buttoned. She looked at his right hand on his knee, and then at his left, and then she put the car in gear." },
    { t: 'p', text: "She did not speak. She went north, and she drove as she always drove, with both hands on the wheel and her foot off the gas before every bend. The stereo was off. He did not reach for it. They went past the stadium lots and under the bypass, and the houses stopped, and then the streetlights did. The road dropped into trees." },
    { t: 'p', text: "He knew the road. It bent twice on the way down. Near the bottom there was a half circle of gravel on the left with a log laid along the edge of it. She turned in and stopped with the nose of the car to the log, and switched off the engine." },
    { t: 'p', text: "It was the upper lot at Griffy Lake. There was no other car. The sun was down behind the ridge and the sky was still light, and below them, through the bare trunks, the lake had kept some of it. The leaves were off since the storm. In September he had not been able to see the water from here." },
    { t: 'p', text: "He did not say anything about September. Neither did she. She kept her hands on the wheel after the engine was off." },
    { t: 'p', text: "“It was stupid,” Caroline said." },
    { t: 'p', text: "She said it to the windshield. Her voice was level, and she had plainly had it ready since three." },
    { t: 'p', text: "“I shall give you all of it, in order, and then I shall be finished with it. The school. The Dean of Students keeps a file, and yours already has a November in it. A second entry is read differently from a first.” She moved one finger on the wheel. “The law. A prosecutor declined you once. He was not obliged to. A man who has been declined once and then arrives at a stranger’s door in a temper is a second envelope on the same desk, and somebody would notice the name.”" },
    { t: 'p', text: "“I didn’t get to the door.”" },
    { t: 'p', text: "“No. You were prevented. I have seen the photograph. That is my third item, and I have put it last because it is the one I mind.” She turned her head then and looked at him. “Forty people watched you walk the length of the row over my name. Two more had to hold you. We have been careful since September, Wes. I have counted the doors. You were not careful for six minutes, and you did it on my street.”" },
    { t: 'p', text: "The engine ticked. A leaf came down on the hood and stayed there." },
    { t: 'choice', id: 's6e11c4_stupid', style: 'dialogue', prompt: "She has given you the school, the law, and her street. She is waiting to see what you do with it.", options: [
      { tag: 'Own it', text: "“I know it was.”",
        fx: { flag: { s6StupidAnswer: 'know' }, log: "Mon Nov 1, the Saab at Griffy Lake. She told me it was stupid, in three parts. I told her I knew it was." },
        blocks: [
          { t: 'p', text: "“I know it was,” he said." },
          { t: 'p', text: "“Yes. I thought that you would.” She did not sound relieved. “It is tiresome to scold a person who has already done the arithmetic. I have done it anyway. I wished it said by me, and not only by Rhett Strand.”" }
        ] },
      { tag: 'Push back', text: "“I’d do it again. I’m not going to tell you I wouldn’t.”",
        fx: { flag: { s6StupidAnswer: 'again' }, log: "Mon Nov 1, the Saab at Griffy Lake. She told me it was stupid, in three parts. I told her I'd do it again." },
        blocks: [
          { t: 'p', text: "“I’d do it again,” he said. “I’m not going to tell you I wouldn’t.”" },
          { t: 'p', text: "She was quiet. Her eyes went over his face once, slowly, from the forehead down." },
          { t: 'p', text: "“No,” Caroline said. “I did not suppose that you would tell me that. You do not, as a rule, tell me the convenient thing.” She breathed in. “Then you will want to hear the rest.”" }
        ] },
      { tag: 'Dry', text: "“Is that the whole review?”",
        fx: { flag: { s6StupidAnswer: 'review' }, log: "Mon Nov 1, the Saab at Griffy Lake. She told me it was stupid, in three parts. I asked if that was the whole review." },
        blocks: [
          { t: 'p', text: "“Is that the whole review?” he said." },
          { t: 'p', text: "“It is the first half.” One corner of her mouth went in and came out again. “I put the stupid half first, so that you could not say afterward that I had buried it.”" }
        ] }
    ] },
    { t: 'p', text: "She took her hands off the wheel. She folded them in her lap, on the camel coat, one over the other." },
    { t: 'p', text: "“It was stupid,” she said. “I have said so and I shall not take it back. And I find that I rather liked it, in spite of its stupidity.” She did not hurry the next part or lower her voice for it. “So I am not going to tell you not to do it again. I should be lying, and I have a rule.”" },
    { t: 'set', fx: { flag: { s6RatherLiked: true } } },
    { t: 'p', text: "He had been told not to do it again all afternoon. Rhett had said it kindly. Reid had said it at the top of his voice, with love. He had driven out here braced to hear it once more, and for hers to be the one that counted." },
    { t: 'p', text: "He found that he had no idea what to do with his face." },
    { t: 'p', text: "“You liked it,” he said." },
    { t: 'p', text: "“Rather. I chose the adverb with some care, and I am not going to improve on it.” She turned in her seat so that her shoulder was against her own door and all of her was toward him. “I should like to know what you would have done when you reached the porch.”" },
    { t: 'p', text: "“It doesn’t matter. I didn’t reach it.”" },
    { t: 'p', text: "“That is not what I asked.”" },
    { t: 'p', text: "“You don’t want that one.”" },
    { t: 'p', text: "“I have now asked for it twice.” She did not raise her voice. If anything it went lower. “What would you have done?”" },
    { t: 'p', text: "He looked at the lake. It had gone the color of a nickel. His right hand had closed over his left wrist, over the watch, and he made it let go." },
    { t: 'p', text: "“Wes,” Caroline said. “What would you have done.”" },
    { t: 'p', text: "It was the name that did it. He heard his own voice come out flat and slow, with every word whole." },
    { t: 'p', text: "“One. I would have gone up his steps and knocked. I would not have gone in. It is his house.” He was not looking at the lake now. He was looking at her. “Two. I would have asked for him by his whole name. Derek Lundgren. He used yours. Three. When he came to the door I would have hit him in the mouth, because that is where it came from, and I would not have said anything first.”" },
    { t: 'p', text: "“And then?”" },
    { t: 'p', text: "“I do not have a four. I do not know how many times. That is not a number I had with me.”" },
    { t: 'p', text: "The car was very quiet. He could hear himself breathing. It was the voice with the list in it. At lunch there had been no list in him at all, and that had been worse. She was a foot away from it, in a parked car, with nobody for a mile." },
    { t: 'p', text: "She had not moved back. She had moved the other way. Her shoulder had come off the door, and her lips were a little apart, and the color had come up in her throat above the top button of the coat. Her eyes were on his mouth. She looked like someone who had ordered a thing from a catalog and found, on opening the box, that it was exactly as described." },
    { t: 'p', text: "“There,” Caroline said. “That one. I wanted to see it with no one holding you.”" },
    { t: 'p', text: "“You did that on purpose.”" },
    { t: 'p', text: "“Three times. You counted them.” She began to unbutton the camel coat, from the top, without looking down at it. “I am going to tell you something in a sentence now, because that is how I have done each of these, and I do not propose to stop tonight because you are angry.” The coat came off her shoulders. She folded it once and put it over the back of her seat. She had the gray sweater on under it. “I am going to put my mouth on you. It is the first time. Your temper is the occasion for it. It is not the author. I am.”" },
    { t: 'p', text: "He did not say anything. There was nothing in him that could have made a word." },
    { t: 'p', text: "She came across the gearshift and kissed him. It was hers, and it was not a kiss from any other night. It was hard and open, and it went on, and her hand came down flat in the middle of his chest and pushed. He went back. His shoulders met the door and the cold of the window came through his jacket." },
    { t: 'p', text: "“Stay there,” she said against his mouth. “Turn toward me. I shall want the room.”" },
    { t: 'p', text: "He turned. She reached across his legs and found the lever under his seat without looking for it, and ran the seat all the way back. She had found it once before. Then she knelt up on her own seat with one knee, and her hand left his chest and went down the front of him to his belt." },
    { t: 'p', text: "She undid it herself. She did the button with her thumb. She had done that much before, on this gravel, and her hand knew the way, and it closed around him. He was already hard. He had been since the list. He suspected that she knew that too, and that it had been part of what she was looking at." },
    { t: 'p', text: "“Lift,” Caroline said." },
    { t: 'p', text: "He lifted his hips. She took the jeans and what was under them down to his thighs in two pulls, with no ceremony. Then she looked at him. She had only ever had him in the dark, by feel. There was still a gray light in the car. She looked as long as she liked, with her hand moving on him slowly, and then she put her hair behind her ear and bent." },
    { t: 'p', text: "Her mouth was hot. That was the first thing he knew. The second was that she was not tentative. She took the head of him against her tongue and closed her lips under it and stayed there, and breathed out through her nose, and he felt the breath on his stomach. Then she went down, slowly, as far as she could go, and came up again as slowly, and her fist followed her mouth." },
    { t: 'p', text: "His hands were flat on the seat. He had put them there without being told." },
    { t: 'p', text: "She lifted her head an inch. Her mouth was wet. “You may put your hand in my hair.”" },
    { t: 'p', text: "He put his right hand in her hair. He held it lightly, at the back of her head, the way a person holds something that belongs to someone else." },
    { t: 'p', text: "She went back down. She did it again, the whole length, and then faster, and then she stopped with him in her mouth and made a sound that he felt more than he heard. It was not a pleased sound. She let him go." },
    { t: 'p', text: "“You are being careful,” she said. “Stop it. I did not drive to a lake for careful. Tighter. You may.”" },
    { t: 'p', text: "He closed his hand. Her hair was cool and heavy, and it filled his fist. He felt her breath go in sharply through her nose when it pulled, and her free hand opened on his thigh and then gripped it." },
    { t: 'p', text: "“Yes,” Caroline said. “That.” And she took him back into her mouth." },
    { t: 'p', text: "It was not gentle after that, and it was hers that it was not. She set the pace and it was quick and exact. Her fist turned on him at the bottom of each stroke. Her tongue went flat along the underside and then pointed, at the top, in the one place, and she had found that place inside a minute and kept returning to it like an editor to a weak paragraph. He could hear it. It was a wet, close, rude sound in a silent car, and it was Caroline making it, with her pearls swinging forward against his leg." },
    { t: 'p', text: "His hips came up. He had not decided to do it. She took her mouth off him at once and put her palm on his hipbone and pressed him down into the seat." },
    { t: 'p', text: "“No. I shall do it. You are to hold my hair and take what you are given.” Her voice was rough at the edge and perfectly sure. She looked up the length of him. Her mouth was swollen and her eyes were dark and steady, and there was nothing in them that was afraid of anything in the car. “Harder than that, please. I shall tell you if it is too much. It is not going to be.”" },
    { t: 'p', text: "He wound her hair once around his fist and held on." },
    { t: 'p', text: "She made the sound again, and this time it was pleased. She went down on him further than before, until he felt the back of her throat, and held there, and came up with her eyes shut. Then she worked. He stopped being able to follow what she was doing. There was the heat of her mouth and the pull of her fist and her hair tight in his hand, and the window cold against the back of his skull, and his own breath, which was loud. He said her name. He said it a second time as a warning." },
    { t: 'p', text: "“Caroline. I’m going to—”" },
    { t: 'p', text: "She did not lift her head. She looked up at him once, level, with him in her mouth, and it was the look of a person who had read the sentence already and was declining the edit. Her hand tightened on his thigh." },
    { t: 'p', text: "He came. It went through him from the base of his spine and he heard himself, a low torn sound, and his fist closed in her hair harder than he would ever have chosen to. She took it. She swallowed, and he felt her do it, twice, and she kept her mouth on him, slow and soft now, through every pulse, until there were no more and he was shaking." },
    { t: 'p', text: "He opened his hand. It took an effort, as if the fingers were someone else’s." },
    { t: 'p', text: "She stayed where she was. She laid her cheek on his bare hip with her eyes closed and her breath going fast, and her hand lay open on his stomach under his shirt. He could feel her pulse in her temple. It went on for a moment. Nobody in the car said anything." },
    { t: 'if', cond: "(s['caroline.steps'] || 0) < 7", then: [ { t: 'set', fx: { stat: { 'caroline.steps': 1 } } } ] },
    { t: 'set', fx: { flag: { s6GriffyRung7: true } } },
    { t: 'p', text: "Then she sat up. She put her hair back with both hands, behind both ears, and ran her thumb once along her lower lip. She was flushed to the hairline. The gray sweater had not been touched." },
    { t: 'p', text: "He reached for her. He had his hand on her waist and had begun to turn her toward him." },
    { t: 'p', text: "“No,” Caroline said. She took the hand off her waist and held it in both of hers. “Tonight was that. I shall collect.” Then, more quietly: “You may kiss me, however. I find that I should like to be kissed.”" },
    { t: 'p', text: "He kissed her. He did it slowly, and she let it be slow for exactly as long as it lasted. She tasted of him. She did not seem to mind that he knew." },
    { t: 'p', text: "He got his jeans up and his belt done. His hands were not steady. Outside the glass the light had gone, and the lake with it, and the windows had fogged from the bottom." },
    { t: 'p', text: "Piper was in a production lab on Seventh Street with a cut due. This was cheating on her, and the word did not get any smaller because the day had been loud." },
    { t: 'p', text: "Caroline had drawn her knees up onto the seat. She sat sideways with her back against her door and looked at him across the dark. She had not put the coat back on, and it was cold in the car now with the engine off." },
    { t: 'choice', id: 's6e11c5_after', style: 'dialogue', prompt: "The windows have gone gray. She is watching you, and she is not in a hurry.", options: [
      { tag: 'Dry', text: "“Noted. Both things.”",
        fx: { flag: { s6GriffyAfter: 'noted' }, log: "Mon Nov 1, Griffy Lake, after. Stupid, and she rather liked it. I told her: noted, both things." },
        blocks: [
          { t: 'p', text: "“Noted,” he said. “Both things.”" },
          { t: 'p', text: "“Both. In the order given.” Her mouth moved. “You have my vocabulary now. I shall want it back.”" },
          { t: 'p', text: "She pulled the coat off the seat behind her and put it around her own shoulders. She was quiet for a little. Then she said the next thing plainly, in the tone that she kept for a correction that mattered." },
          { t: 'p', text: "“I was not afraid of you. Not up the street, and not just now. I looked for it, to be thorough. It is not there.”" }
        ] },
      { tag: 'Ask', text: "“You weren’t scared of me. Up there. At all.”",
        fx: { flag: { s6GriffyAfter: 'safe' }, log: "Mon Nov 1, Griffy Lake, after. I said she hadn't been scared of me at all. She said she had looked for it, and it wasn't there." },
        blocks: [
          { t: 'p', text: "“You weren’t scared of me,” he said. “Up there. At all.”" },
          { t: 'p', text: "He had meant the street, and the car, and the voice that he had used in it. He had not sorted out which. She seemed to understand that he had not." },
          { t: 'p', text: "“No,” Caroline said. She pulled the coat off the seat behind her and put it around her own shoulders. “I was not afraid of you. Not up the street, and not just now. I looked for it, to be thorough. It is not there.”" },
          { t: 'p', text: "“People are. Sometimes.”" },
          { t: 'p', text: "“I am aware of what people are. I have been afraid of a number of quite ordinary things, and I know it when I meet it.” She held the coat closed at her throat with one hand. “I am telling you what I found. I am not paying you a compliment.”" }
        ] },
      { tag: 'Say nothing', text: "Say nothing. Put her coat around her.",
        fx: { flag: { s6GriffyAfter: 'coat' }, log: "Mon Nov 1, Griffy Lake, after. I didn't say anything. I put her coat around her. She told me she had not been afraid of me." },
        blocks: [
          { t: 'p', text: "He did not say anything. He reached past her shoulder and got the camel coat off the back of her seat, and shook it out, and put it around her. He drew it closed in front. His knuckles touched her collarbone through the sweater." },
          { t: 'p', text: "She let him do it. She watched his hands the entire time, the right one especially, and she did not flinch from it or make a remark about it." },
          { t: 'p', text: "“Thank you,” Caroline said. And then, plainly: “I was not afraid of you. Not up the street, and not just now. I looked for it, to be thorough. It is not there.”" }
        ] }
    ] },
    { t: 'set', fx: { flag: { s6NotAfraid: true } } },
    { t: 'p', text: "He took that in. It went a long way down. He had seen people step back from him since he was seventeen, and some of them had loved him, and he had learned to read the half step before they knew that they had taken it. He had been watching her for it for six hours. She had driven him to an empty lot instead and asked to see the thing three times." },
    { t: 'p', text: "There was a joke available. He left it where it was." },
    { t: 'p', text: "“Okay,” he said." },
    { t: 'p', text: "She nodded. She turned around in her seat and put her feet on the floor and her hands on the wheel. She did not start the car." },
    { t: 'p', text: "“There is one thing more, and nobody has asked me for it,” Caroline said to the fogged glass. “Reid telephoned me at two. He wished me to know that you had defended my honor. Those were his words. He was very proud of you.” She was silent for a second. “I thanked him on your behalf. I should like you to know that I heard myself do it.”" },
    { t: 'p', text: "He did not have anything to give her for that. He had been thanked by the same man an hour before she was. He put his hand flat on the seat between them, palm down, where she could see it, and left it there." },
    { t: 'p', text: "She looked at it. She did not take it. After a moment she laid two fingers across the back of it, briefly, and then she turned the key." },
    { t: 'p', text: "The heater came on and began to clear the glass from the bottom. She backed away from the log and took the road up through the trees, both bends, with her foot off the gas before each. The streetlights started again. The stereo stayed off the whole way. It was not an unhappy silence. He sat in it with his jacket on and his hands open on his knees, and could not have said what he was." },
    { t: 'p', text: "She let him out in the alley behind Lambda Nu at twenty to nine. She did not turn off the engine." },
    { t: 'p', text: "“Go and watch your baseball, Kincaid,” she said. “I am told that it may be the last one.”" },
    { t: 'p', text: "The Saab went down the alley with both headlights white. He stood at the back door with his hand on it. Inside, the television was already going, and thirty men were shouting at Texas." }
  ],
  next: 'regression'
});
