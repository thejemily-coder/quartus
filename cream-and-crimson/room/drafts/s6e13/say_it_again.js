// S6E13 say_it_again — "Say It Again" — TIER-1 (Group A). sc 8, target ~3,600 on any path. HOLD on the heat ladder: NOT a rung; steps stay 7.
// TUE Nov 9, 2010, 11:40 PM - WED Nov 10, 12:55 AM. Ernie Pyle Hall, the IDS basement: the back hall, the bound volumes.
// DECISIONS S6E13-5 (SHE raises Saturday FIRST, SOBER; remembers every word; meant all of it), S6E12-12 / S6E13-12 (the vow said again because
//   she asks; her joy the most visible the page has given her; ONE long sober kiss, hers, K48; SHE stops, smiling: "Not here. Not yet." ONCE).
// Q-8 (his) and DISCLOSURE RUNG 4 (EXACT, no contractions): "My sister cooks. In Chicago. I have never eaten anything she has made."
// Caroline EXTERIOR ONLY, NO CONTRACTIONS. No hand under clothing, below the waist, or on bare skin beyond face, neck and hands. She does NOT
//   see the mark (REV-1 of the E12 sheet is paid through the cloth). No "love"; no definition of "dating"; no date for the first night; Q-7 not
//   re-asked; no name, neighborhood or restaurant for the sister; "postcard" never in her mouth; Reid's name is not said in the basement; she
//   never endorses the cover and Piper's name is said by neither.
// c3 s6e13c3_sober (heard | thank | hand) -> s6SoberSaid; c4 s6e13c4_again (three [needs s6CallBlame list] | plain | slow) -> s6SayItAgain;
// c5 s6e13c5_nothere (okay | smiling | sober) -> s6NotHere; c6 s6e13c6_rung (okay | table | still) -> s6Rung4. Reads s6WorthTheWait.
// Effects: s6SaidSober, s6SaidTwice, s6CarolineJoy, s6BasementKiss48, s6Q8, s6RungFour; wantQ +1 (< 8); wes.belief +1 (< 10).
PART('say_it_again', {
  title: "Say It Again",
  location: "Ernie Pyle Hall · the IDS basement, the back hall",
  time: 'Tue Nov 9, 2010 · 11:40 PM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "The back hall had its one bulb, in a wire cage, and the bulb was on. The generator that had run it through the windstorm had been quiet for two weeks, and the diesel smell had gone with it. The hall smelled of paper again, and of floor wax. Along the wall the bound volumes stood in their red cloth, with the months in gold." },
    { t: 'p', text: "She was standing in front of the Octobers. She had no bound volume. Her hands were empty, and they hung at her sides. She did not usually let them. She kept them on a pen, or a proof, or a cup." },
    { t: 'p', text: "He had stood at this shelf with her twice. The first time had been in the dark, and they had blamed the weather. The second had been on election night, and she had talked, and he had listened. He could not tell from her back which kind of night this was." },
    { t: 'p', text: "He had his sentence. He had carried it the length of the hall with his jacket over his arm. It was still not a good sentence. He stopped three feet from her and opened his mouth to say it anyway." },
    { t: 'p', text: "She turned around, and her hand came up, flat, with the palm toward him. It was the hand that she used on a reporter who had begun a sentence that she already had." },
    { t: 'p', text: "“Before you say whatever it is you have been carrying since Sunday,” Caroline said." },
    { t: 'p', text: "There was no Desk in it. It was not the low voice from Sunday’s telephone, either. It was level and careful, and entirely awake. She had read figures back to a county clerk in that voice." },
    { t: 'p', text: "“I remember Saturday. All of it. Every word I said to you.”" },
    { t: 'p', text: "He shut his mouth." },
    { t: 'p', text: "“I have been through them since, one at a time, with nothing in me but coffee, as one checks a quotation.” Her hand came down. On election night she had told the hard part to the spines of the books. Tonight she did not look at the shelf at all. She looked at him. “I would not strike any of them.”" },
    { t: 'p', text: "The bulb hummed in its cage." },
    { t: 'p', text: "“I told you that night I should not manage it sober. That was the one inaccurate thing I said.” Something moved at the corner of her mouth, and she put it back. “It was not the drink that wanted it. I had thought about it before Saturday, for some time. The drink only declined to keep quiet.”" },
    { t: 'p', text: "He had lain on his back last night and worked that much out from her grammar, like a man reading a will. Now she had told him, to his face, in a hallway. *For some time.* He felt it land somewhere below his ribs, and stay." },
    { t: 'p', text: "“I want our first time sober. I said so. I am saying it again with a clear head, so that you need never wonder which of us was speaking.”" },
    { t: 'p', text: "She took one breath. Her chin came up half an inch. It did that when she reached the part that she meant to be held to." },
    { t: 'p', text: "“And I am worth the wait. That was not a boast, Wes. It was a promise, and I keep the ones I make to you.”" },
    { t: 'p', text: "She had said his name. She did not say it in the newsroom, or on Jordan, or at any table. She had put it in the middle of that sentence on purpose, as a person signs a thing." },
    { t: 'p', text: "She stopped. She had said it in order, and she stood behind it with her hands open. There was color high on her face, and she was doing nothing to hide it." },
    { t: 'set', fx: { flag: { s6SaidSober: true } } },
    { t: 'p', text: "The question that he had come down the hall with was gone. He looked for it, and there was nothing where it had been. She had answered it before he asked it. She had answered the parts of it that he had not thought to ask." },
    { t: 'choice', id: 's6e13c3_sober', style: 'dialogue', prompt: "She has said Saturday again, sober, every sentence of it, to your face. Her hands are open.", options: [
      { tag: 'Truth', text: "“I’ve had every word of it since Saturday. I didn’t need it twice. I wanted it twice.”",
        fx: { flag: { s6SoberSaid: 'heard' }, log: "Tue Nov 9, the IDS basement. Before I could ask, she said Saturday again, sober, and said she meant every word. I told her I didn't need it twice. I wanted it twice." },
        blocks: [
          { t: 'p', text: "“I’ve had every word of it since Saturday,” he said. “I went through it last night. One at a time, same as you.” His voice was not as steady as he had expected it to be. “I didn’t need it twice. I wanted it twice.”" },
          { t: 'p', text: "“Then we have each been checking the same quotation.” She breathed out, and it shook a little on the way. “I am relieved to find that the two copies agree.”" }
        ] },
      { tag: 'Thank her', text: "“Thank you for saying it with nothing in you but coffee.”",
        fx: { flag: { s6SoberSaid: 'thank' }, log: "Tue Nov 9, the IDS basement. Before I could ask, she said Saturday again, sober, and said she meant every word. I thanked her for saying it with nothing in her but coffee." },
        blocks: [
          { t: 'p', text: "“Thank you,” he said. “For saying it with nothing in you but coffee.”" },
          { t: 'p', text: "“It was a good deal of coffee.” She breathed out, and it shook a little on the way. “I should not like you to think that it was easy. I should like you to think that it was accurate.”" },
          { t: 'p', text: "“It was both.”" },
          { t: 'p', text: "“It was not. But I shall let that stand as well.”" }
        ] },
      { tag: 'No words', text: "There is no sentence. Take her hand in both of yours.",
        fx: { flag: { s6SoberSaid: 'hand' }, log: "Tue Nov 9, the IDS basement. Before I could ask, she said Saturday again, sober, and said she meant every word. I couldn't find a sentence. I took her hand in both of mine." },
        blocks: [
          { t: 'p', text: "He could not find a sentence. He tried two, and neither one was the right size. He closed the three feet instead, and took her right hand in both of his, and held it." },
          { t: 'p', text: "Her fingers were cold from the hall. She looked down at the three hands. Then she looked up." },
          { t: 'p', text: "“I had an answer prepared for each thing that you might say,” Caroline said. “I had nothing prepared for that.” She did not take the hand back. She turned it over inside his, and held on." }
        ] }
    ] },
    { t: 'p', text: "“I was going to ask you,” he said. “I came back here with it. Whether any of it was the drink.”" },
    { t: 'p', text: "“I know you were. You have had the look since eleven.”" },
    { t: 'p', text: "He did not ask her what the look was. He would rather not know that he had one." },
    { t: 'if', cond: "f.s6WorthTheWait === 'wait'", then: [
      { t: 'p', text: "“You told me that you were not good at waiting,” she said. One eyebrow went up. “I have decided to find that reassuring. I should not care to be waited for by someone who found it easy.”" }
    ], else: [
      { t: 'if', cond: "f.s6WorthTheWait === 'grin'", then: [
        { t: 'p', text: "“You said nothing at all on Saturday,” she said. One eyebrow went up. “You made a face. I accepted the face, and I have kept it. I should like to know what was in it, at some point. Not tonight.”" }
      ], else: [
        { t: 'p', text: "“You told me that you knew before I did,” she said. One eyebrow went up. “I should like to know how, at some point. Not tonight.”" }
      ] }
    ] },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "She put her hands together in front of her. Then she separated them, as though she had caught them at something." },
    { t: 'p', text: "“On Sunday I asked you not to say it twice. I wished to have it once and keep it.”" },
    { t: 'p', text: "“I remember.”" },
    { t: 'p', text: "She breathed in. He watched her do it." },
    { t: 'p', text: "“It is Tuesday,” Caroline said. “Say it again.”" },
    { t: 'choice', id: 's6e13c4_again', style: 'dialogue', prompt: "She had it once, by telephone, and kept it for two days. Now she is asking for it to her face.", options: [
      { tag: 'The list', text: "“Three. I’m done dating other people.”",
        cond: "f.s6CallBlame === 'list'", lockedHint: "You did not number it on Sunday.",
        fx: { flag: { s6SayItAgain: 'three' }, log: "Tue Nov 9, the IDS basement. She asked me to say it again. I gave her the number with it: three, I'm done dating other people." },
        blocks: [
          { t: 'p', text: "“Three,” he said. “I’m done dating other people.”" },
          { t: 'p', text: "He had not used the list voice. He only said the number, quietly, the way a man gives the page before he reads from it. She knew what the first two had been." }
        ] },
      { tag: 'Plain', text: "“I’m done dating other people. I was done Sunday. I’m done tonight.”",
        fx: { flag: { s6SayItAgain: 'plain' }, log: "Tue Nov 9, the IDS basement. She asked me to say it again. I said I'm done dating other people, that I was done Sunday and I'm done tonight." },
        blocks: [
          { t: 'p', text: "“I’m done dating other people,” he said. “I was done Sunday. I’m done tonight.”" },
          { t: 'p', text: "It came out as it had come out on the telephone, in one piece, with nothing done to it. He had had two days to dress it, and he had left it alone." }
        ] },
      { tag: 'Slow', text: "Say it slowly, looking at her. One word at a time.",
        fx: { flag: { s6SayItAgain: 'slow' }, log: "Tue Nov 9, the IDS basement. She asked me to say it again. I said it slowly, looking at her: I'm done dating other people." },
        blocks: [
          { t: 'p', text: "He said it slowly. He looked at her while he did it, and he gave every word its own room." },
          { t: 'p', text: "“I’m done dating other people.”" },
          { t: 'p', text: "She watched his mouth for the whole of it. Her lips moved once, on *done,* without any sound." }
        ] }
    ] },
    { t: 'p', text: "She laughed." },
    { t: 'p', text: "It was out of her before her hands could get there. They came up over her mouth, one on top of the other, and the laugh got out around them anyway. It was not the one that she used at dinners. It was the real one. It was a size too big for her, and it broke at the top, and she had spent a year keeping it out of rooms. It went down the back hall of the *Indiana Daily Student* at a quarter to midnight and came back off the far wall." },
    { t: 'p', text: "She did not apologize for it. She stood there with both hands over her mouth and her shoulders shaking. Her eyes were wet above her fingers. She let him see that they were." },
    { t: 'p', text: "He had seen her pleased. He had seen her win, and he had seen her grin on Saturday with a drink in her. He had not seen this. She looked like a person who had just been handed something that she had decided, a long time ago and for good reasons, never to put on a list." },
    { t: 'p', text: "“Say it again,” she said, through her fingers." },
    { t: 'p', text: "“I’m done dating other people.”" },
    { t: 'p', text: "The laugh came again. It was smaller, and helpless. She bent a little at the waist with it, and one hand left her mouth and took hold of the edge of the shelf." },
    { t: 'set', fx: { flag: { s6SaidTwice: true, s6CarolineJoy: true } } },
    { t: 'p', text: "“That is three, counting Sunday,” Caroline said, when she could. “I asked for two. I find that I do not intend to give the third one back.”" },
    { t: 'p', text: "She took her other hand down. Her whole face was in the smile. It was wet, and her nose had gone pink, and she did not fix any of it." },
    { t: 'p', text: "She tried to get her face back. He watched her try. She pressed her lips together and looked up at the bulb, and breathed in through her nose, as she did before a hard telephone call. It held for about two seconds. Then it broke again." },
    { t: 'p', text: "“I had a face prepared,” she said. “It was dignified. I rehearsed it at lunch. I do not know where it has gone.”" },
    { t: 'p', text: "“I like this one.”" },
    { t: 'p', text: "“You would. You have no standards at all. It is one of the things that I am counting on.” She pressed the back of her wrist to her mouth, and took it away, and the smile was still there. “I am going to be insufferable about this for some days. You should be warned.”" },
    { t: 'p', text: "“I’ve been warned.”" },
    { t: 'p', text: "“Good.” She wiped under one eye with the side of her finger, exactly, as she would have taken a stray mark off a proof. When she spoke again the laugh had gone out of her voice. She said it plainly. He knew before she finished that she had never said it to anyone." },
    { t: 'p', text: "“I did not ask you for it. I want that understood between us. I would not have asked.” She looked straight at him. “That is why I can be this glad.”" },
    { t: 'p', text: "He took that in. It was the same size as what he had given her, and he had one of his own to put beside it." },
    { t: 'p', text: "“I didn’t do it to be thanked,” he said. “I want that understood too. Sunday morning I watched somebody decent pay for my arithmetic. She paid all of it, and she did it right.” He kept his eyes on hers. “I’m finished making other people pay. That’s the reason. There isn’t a nicer one.”" },
    { t: 'p', text: "She nodded, once, slowly. He had seen her nod like that at a figure that had been read back to her and was right. She did not say the name, and neither did he. She did not tell him that it was a good reason or a bad one. She let it be a reason." },
    { t: 'p', text: "Then she crossed the three feet." },
    { t: 'p', text: "Her hands went to his collar first. She took one point of it in each hand and looked at it." },
    { t: 'p', text: "“You wore the collar.”" },
    { t: 'p', text: "“You told me to.”" },
    { t: 'p', text: "“I did. For Monday. I notice that you have extended it.”" },
    { t: 'p', text: "“Monday’s is in a sink.”" },
    { t: 'p', text: "“So I am told.”" },
    { t: 'p', text: "She did not let go of the collar. She used it. She drew him down by it, and kissed him." },
    { t: 'p', text: "It was slow from the start. There was no bourbon in it, and no hour that a clock had given back. She tasted of tea, and under the tea was the mint that she carried. She had not kissed him sober since before Saturday. She kissed him now as if she wanted him to notice that she was." },
    { t: 'p', text: "She walked him backward while she did it, one step and then another, until the shelf was behind him. The edge of it lay across his shoulder blades. Somebody’s Octobers shifted at his back and held. She stood against him the whole length of her, and there was no air between them from his collarbone to his knees." },
    { t: 'p', text: "He put his hands on her back, flat, over the cardigan. One was high, between her shoulder blades, and one was at the small of her back. He kept them there. Through the wool he could feel her ribs opening and closing, and how warm she was. He did not move his hands an inch. It was the hardest work that he had done all week, and he would not have given the job to anybody else." },
    { t: 'p', text: "She breathed against his cheek, through her nose, and not evenly. Her fingers left the collar. They went up the back of his neck and into his hair, and closed. She made one low sound into his mouth, a short one, and she did not stop to be embarrassed by it." },
    { t: 'p', text: "She stayed. He kept thinking that she had finished, and she had not. She would draw back by a quarter of an inch and look at his mouth, and then come back to it, as if she had left something there. Nothing was being proven. Nobody was late for anything. Almost every time that he had kissed her, it had been against a clock. This one had all the time that she cared to give it, and she was giving it all." },
    { t: 'p', text: "He did not know how long it was. At some point she lifted her mouth away. She put her hand on his left shoulder and turned him, a quarter turn, toward the shelf. She did it as she would have turned a page proof. He let himself be turned. He knew where she was going before she got there, and his breath stopped." },
    { t: 'p', text: "She put her mouth to the back of his left shoulder, once, through the oxford cloth. It was not hard. It was closed, and warm through the cotton, and she held it there for about two seconds, exactly over the place. She had never seen the place. He had told her where it was on Sunday, in a parked car, and she had kept her eyes on the windshield." },
    { t: 'p', text: "“There,” Caroline said, against his shirt. “Now that is Tuesday’s.”" },
    { t: 'p', text: "She did not ask to see what was under it. She turned him back around by the same shoulder." },
    { t: 'p', text: "She came back to his mouth, and this time it was not slow. Her mouth opened under his. Her hips were against him, and she had a fist in his hair. His right hand went down her back without asking him. It found the hem of the cardigan, the ribbed edge of it, at the top of her hip, and it closed there. It had hold of wool. It had not gone under. He was hanging on to a sweater as a man hangs on to a rail." },
    { t: 'p', text: "She was the one who stopped." },
    { t: 'p', text: "She did it by degrees. Her mouth slowed, and rested on his, and lifted. She put her forehead against his forehead. She was breathing hard. He felt the smile before he saw it. It was in her cheek, against his nose. Then he opened his eyes, and it was there, four inches away, too close to get all of it in focus." },
    { t: 'p', text: "“Not here,” Caroline said. “Not yet.”" },
    { t: 'p', text: "The last time that she had said those two words to him she had said them at a lake, like a door being shut gently. Tonight she said them like a date that she had already circled." },
    { t: 'set', fx: { flag: { s6BasementKiss48: true } } },
    { t: 'choice', id: 's6e13c5_nothere', style: 'dialogue', prompt: "Her forehead is on yours. She stopped it, and she is smiling. *Not here. Not yet.*", options: [
      { tag: 'Okay', text: "“Okay.”",
        fx: { flag: { s6NotHere: 'okay' }, log: "Tue Nov 9, the IDS basement. She kissed me, a long time, sober. She stopped it, smiling. I said okay." },
        blocks: [
          { t: 'p', text: "“Okay,” he said." },
          { t: 'p', text: "It was his own, the plain one. She shut her eyes for a second when she heard it." },
          { t: 'p', text: "“Yes. That one.” Her thumb moved once along his jaw. “I have become attached to it.”" }
        ] },
      { tag: 'Name it', text: "“You’re smiling.”",
        fx: { flag: { s6NotHere: 'smiling' }, log: "Tue Nov 9, the IDS basement. She kissed me, a long time, sober. She stopped it, smiling. I told her she was smiling." },
        blocks: [
          { t: 'p', text: "“You’re smiling,” he said." },
          { t: 'p', text: "“I am. I have tried twice to stop, and it will not be told.” It got wider while she said it. “You may look at it. You may not mention it upstairs.”" }
        ] },
      { tag: 'Truth', text: "“You said sober. I heard the rest of the sentence too.”",
        fx: { flag: { s6NotHere: 'sober' }, log: "Tue Nov 9, the IDS basement. She kissed me, a long time, sober. She stopped it, smiling. I told her I'd heard the rest of her sentence too." },
        blocks: [
          { t: 'p', text: "“You said sober,” he said. “I heard the rest of the sentence too.”" },
          { t: 'p', text: "“I hoped that you had.” The smile got wider, an inch from his mouth. “The rest of it was the point.”" }
        ] }
    ] },
    { t: 'p', text: "His hand let go of the cardigan. It took a moment. He had to tell it. She smoothed the hem flat with her own palm, and looked at the place where his fist had been, and seemed satisfied with the evidence." },
    { t: 'p', text: "They sat down where they were. They sat on the linoleum with their backs against the bound Octobers. She took her shoes off and set them side by side, with the toes even. He put his jacket over her knees. She put her head on his shoulder. It was the right one." },
    { t: 'p', text: "For ten minutes neither of them said anything. The bulb hummed. Down the hall the newsroom lights went off in sections, and a door closed, and Pohl’s keys went away up the front stairs. Nobody came down the back hall. He could feel her pulse where her wrist lay against his arm. It took most of the ten minutes to come down." },
    { t: 'p', text: "“I have not been kissed in a basement by an unattached man before,” Caroline said, to the wall across from them. “I find that it agrees with me.”" },
    { t: 'p', text: "It was dry, and it was true. It was the only joke that she made about it. He laughed, and his shoulder moved under her head." },
    { t: 'p', text: "“Hold still. I am using that.”" },
    { t: 'p', text: "He held still." },
    { t: 'p', text: "After a while he said the thing that he had been carrying since Monday afternoon. It was not a question." },
    { t: 'p', text: "“I’ve been in a good mood for three days,” he said. “I can’t put it away. Dani read it off me in four seconds. Tanner said I looked okay and then said he was going to stop looking. I’m supposed to be a guy who got dumped.”" },
    { t: 'p', text: "“Yes. I have the same difficulty.” She said it comfortably, to the wall. “A girl in my house asked me at breakfast whether I had won something. I told her that I had slept. I have now told four people that I have slept. I shall be thought to have been ill.” Her head moved on his shoulder. “We shall have to be very dull in daylight, you and I. I had not anticipated that being happy would be the part that was hard to hide. I have had so little practice at hiding that one.”" },
    { t: 'p', text: "He did not have anything to say to that which was as good as it was. He turned his head so that his cheek was against her hair, and left it there, and she let him." },
    { t: 'p', text: "He had asked her seven questions of one kind since August. She had never once handed him a pleasantry for any of them. He had been carrying the eighth for a while. He had been waiting for a night when she was not braced for anything." },
    { t: 'p', text: "“What would you do with a year where nobody was watching?”" },
    { t: 'p', text: "She did not answer at once. Her head stayed where it was, and her breathing changed. She took longer over it than she had taken over any of the other seven. When she began, she said it to the opposite wall, slowly. She put things into it one at a time, as a person furnishes a room." },
    { t: 'p', text: "“Chicago,” Caroline said. “Not Lake Forest. The city, where a person can be bad at something for a year and nobody telephones her mother.”" },
    { t: 'p', text: "He waited." },
    { t: 'p', text: "“The column, every week, under whatever name I pleased, and I should not have to check who was in the room before I said I had written it.”" },
    { t: 'p', text: "She wrote one now, for a paper in that city, under a name that was not hers. Very few people knew that, and she kept the list." },
    { t: 'p', text: "“A kitchen. A small one. I should like to learn to cook in it. I can make four things and two of them are toast.”" },
    { t: 'p', text: "“What are the other two?”" },
    { t: 'p', text: "“Eggs. And a second kind of eggs. Do not interrupt the year.”" },
    { t: 'p', text: "He did not interrupt it. She was quiet for a little. When she went on her voice was lower. She said the next thing as though it followed from the kitchen, and belonged on the same list." },
    { t: 'p', text: "“My sister cooks. In Chicago. I have never eaten anything she has made.”" },
    { t: 'set', fx: { flag: { s6Q8: true, s6RungFour: true } } },
    { t: 'if', cond: "(s.wantQ || 0) < 8", then: [ { t: 'set', fx: { stat: { wantQ: 1 } } } ] },
    { t: 'p', text: "The bulb hummed. He did not move the shoulder." },
    { t: 'p', text: "She let it stand for the length of one breath. Then she lifted her head an inch and set it down again, a little closer in." },
    { t: 'p', text: "“You may assume that you are in the year,” Caroline said. “I am not furnishing it around a vacancy.”" },
    { t: 'p', text: "He had three things now. There was a card that went into a blue box on the fifth of every month. There was a sister who did not write back. And there was a kitchen, in the same city as the year, where somebody cooked. He put the third thing next to the other two, as he would have set a jar on a shelf beside two others. He did not push them together to see whether they touched. She had counted out what she was able to give. It was not his to add up." },
    { t: 'choice', id: 's6e13c6_rung', style: 'dialogue', prompt: "*I have never eaten anything she has made.* There are five questions you could ask. You are not going to ask any of them.", options: [
      { tag: 'Okay', text: "“Okay.” And nothing after it.",
        fx: { flag: { s6Rung4: 'okay' }, log: "Wed Nov 10, after midnight, the IDS basement. I asked what she'd do with a year where nobody was watching. She told me, and told me one thing about her sister. I said okay, and asked nothing." },
        blocks: [
          { t: 'p', text: "“Okay,” he said." },
          { t: 'p', text: "He put nothing after it. She waited to see whether he would. He did not. Then the rest of her weight came onto his shoulder, and he understood that she had been holding some of it back." }
        ] },
      { tag: 'Offer', text: "“Then that’s where the year starts. At her table.”",
        fx: { flag: { s6Rung4: 'table' }, log: "Wed Nov 10, after midnight, the IDS basement. I asked what she'd do with a year where nobody was watching. She told me, and told me one thing about her sister. I said that's where the year starts: at her table." },
        blocks: [
          { t: 'p', text: "“Then that’s where the year starts,” he said. “At her table.”" },
          { t: 'p', text: "She did not say anything for a long time. He did not ask whether there was a table, or whether anyone had ever offered her a chair at it." },
          { t: 'p', text: "“I should like that,” Caroline said, very low. It was all she said. Her hand came out from under the jacket and took hold of his sleeve at the wrist, above the watch, and stayed." }
        ] },
      { tag: 'Say nothing', text: "Say nothing. Move your shoulder so her head fits better.",
        fx: { flag: { s6Rung4: 'still' }, log: "Wed Nov 10, after midnight, the IDS basement. I asked what she'd do with a year where nobody was watching. She told me, and told me one thing about her sister. I said nothing. I moved my shoulder so her head fit better." },
        blocks: [
          { t: 'p', text: "He said nothing. He moved his shoulder down and a little forward, so that her head fit better." },
          { t: 'p', text: "She fitted it. A minute went by, and most of another." },
          { t: 'p', text: "“Thank you,” Caroline said. He understood that it was for the nothing." }
        ] }
    ] },
    { t: 'if', cond: "(s['wes.belief'] || 0) < 10", then: [ { t: 'set', fx: { stat: { 'wes.belief': 1 } } } ] },
    { t: 'p', text: "At ten minutes to one she sat up and put her shoes on. She handed him his jacket, folded. He stood and gave her a hand up, and she took it, and kept it for two steps longer than she needed to." },
    { t: 'p', text: "At the foot of the stairs she stopped and turned to him. She put his collar right. She had bent the left point, and she turned it down flat and pressed it with her thumb." },
    { t: 'p', text: "“Go home the long way,” Caroline said. “I am driving, and I do not trust myself to offer.”" },
    { t: 'p', text: "She went up first. At the turn of the stairs she looked back down. She was still smiling. She had not been able to put it away. She looked like a girl leaving a building with something under her coat." },
    { t: 'p', text: "He stood under the one bulb and looked at the Hamilton and counted sixty. He lost his place at about forty, because he was grinning at a wall of newspapers, and he had to start again." }
  ],
  next: 'annex'
});
