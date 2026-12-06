// S3E03 dock_minute — TIER-1. S3 caps: romance 30, others 20. dani.anger +4 silently on EVERY road (set to 0 at cold_open; 0 -> 4).
// dani.trust -1 ONLY on e3c9 "Dani." (16 -> 15). Flags: dockWhy, kToldDani, daniTellHow, daniNeedsMinute, herMinute, frontDoor.
// The count reads backWay exactly: 4 (DON'T: "two since break, and this one ... I got four") / 5 (GO: "three since break, and
// this one ... I got five. Two in a row"). The sheet's printed numbers ("three ... five" at 4) were one high; corrected to match.
// Hard rules: no sentence of Jan 8 quoted or paraphrased; no indictment, no tears, no raised voice; "I'm sorry." displayed and
// locked; she never learns or asks the name; the Thursday "thing" stays unexplained (it is Ray Sr.'s interview, S3E02).
// The tooth is Sophia's, mailed (S3E02 canon), signed for Wednesday. The three verbatim lines are verbatim.
PART('dock_minute', {
  title: "I’m Gonna Need a Minute, Carmel",
  location: "Briscoe Quad · the loading dock",
  time: 'Thu Jan 21, 2010 · 6:50 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The drive went down along the side of the building between a hedge and a row of dumpsters, and turned, and there was the dock: a slab of concrete at the height of a truck bed, three steps up at the near end, a steel door, a light in a cage over the door. The recycling bin was not holding the door this morning. The door was shut." },
    { t: 'p', text: "Somebody was sitting on the edge of the dock with her legs hanging over." },
    { t: 'p', text: "She had her coat on, the long black one, zipped to the chin, and the hood down. The shift binder was shut on her knee with both hands flat on top of it. Beside her on the concrete, square to the edge, was a small metal box with a hinged lid, the old red-and-white kind from the back of somebody’s mother’s cabinet. Her breath went up in front of her and did not go anywhere. It looked as if it had been going up from that spot for a while." },
    { t: 'p', text: "*Thursday I’m openin’. Six-thirty.* She had said it on Tuesday, over a vacuum. He had heard it and put it somewhere, and here it was." },
    { t: 'p', text: "Dani did not get up. She watched him come the last twenty feet in his coat and his gym shorts and his one sock, and she let him get all the way to the foot of the steps before she said anything." },
    { t: 'p', text: "“Hi, Carmel. Sit. I know what dock this is. I ain’t here for that. I’m here ’cause it’s the only place I knew you’d come.”" },
    { t: 'p', text: "He went up the three steps. He sat down on the edge, a yard off, with his legs over the side like hers. The concrete was cold through the shorts in a way that made its whole argument at once. He did not move." },
    { t: 'p', text: "The desk was not empty. He knew that without asking. She would not have left it empty to sit on a dock any more than she would have left her own door open on five. Somebody was on the stool in there with the binder turned round and the lamp on, so that this could happen out here." },
    { t: 'p', text: "She looked at him. She took her time and she went in order, the way she read a page: the legs, the sock, the shirt under the coat with a number on it, and up to his forehead." },
    { t: 'p', text: "“What happened to your head?”" },
    { t: 'p', text: "“Volleyball.”" },
    { t: 'p', text: "“Volleyball.”" },
    { t: 'p', text: "“It came at me.”" },
    { t: 'p', text: "“That’s how the game goes, Carmel. That’s the whole game. It comes at you.” She looked at his feet. “And one sock.”" },
    { t: 'p', text: "“The other one’s being held.”" },
    { t: 'p', text: "“I ain’t askin’.” She looked at the shorts again. “It’s January, Carmel. You’re gonna freeze your whole career off.”" },
    { t: 'p', text: "“It was indoors.”" },
    { t: 'p', text: "“The dock ain’t.”" },
    { t: 'p', text: "She put her hand on the metal box, flat, the way she had kept her hands on the binder." },
    { t: 'p', text: "“Come yesterday. I went down on my day off and signed for it myself, at my own desk, with my own pen.” She did not open it. “Sophia’s tooth. Front one. And two quarters taped to the bottom of the lid, ’cause she says I’m up here with no money, and she ain’t wrong.”" },
    { t: 'if', cond: "f.toothBox === 'rate'", then: [
      { t: 'p', text: "“Fifty cents,” he said." },
      { t: 'p', text: "“Same as nineteen ninety-eight. She paid me the goin’ rate for my own tooth fairy. She’s gonna run a business.”" }
    ], else: [
      { t: 'p', text: "“The metal kind.”" },
      { t: 'p', text: "“The metal kind. My ma took the Band-Aids out and put ’em in a Ziploc in the cabinet so I could have the box. That’s how you know it’s serious in my house. The Band-Aids are in a Ziploc.”" }
    ] },
    { t: 'p', text: "“Why’s it out here?”" },
    { t: 'p', text: "“My dad’s got his thing this mornin’.” She said it to the lot. “Sophia got on the house phone last night and told me herself. Carry it today. In my pocket. All day. She don’t know why today. Nobody told her nothin’. She’s seven. Seven-year-olds just know a day.” She moved the box a quarter inch, square to the edge again. “So I’m carryin’ it. I’m callin’ the house at eight. He’ll be gone by eight. I’m callin’ anyway.”" },
    { t: 'p', text: "He knew which Thursday it was. She had given it to him on Monday at the counter, with two fingers up, and had told him he was nobody, so he could have it. A shirt had gone to the cleaners. He did not know what it was for, and she did not, and neither of them said a word about what it was. He looked at the box with her and let it be a tooth." },
    { t: 'p', text: "Across the lot a dining-hall truck was backing up to the next building over, beeping, a long way off. She waited for it to finish." },
    { t: 'p', text: "Then she gave him the count. She did not do it like an accusation. She did it like a clerk reading back an inventory before she signed the bottom of it." },
    { t: 'if', cond: "(s.backWay || 0) >= 5", then: [
      { t: 'p', text: "“That’s three since break, and this one. And December. I ain’t even tryin’ to count and I got five. Two in a row, Carmel.”" }
    ], else: [
      { t: 'p', text: "“That’s two since break, and this one. And December. I ain’t even tryin’ to count and I got four.”" }
    ] },
    { t: 'p', text: "She did not ask where from. She did not look as if she wanted to be told. She had the number, and the number was what she had come down for." },
    { t: 'p', text: "“Kristen told you front’s open.”" },
    { t: 'p', text: "“She did.”" },
    { t: 'p', text: "“She told you twice.”" },
    { t: 'p', text: "“Once.”" },
    { t: 'p', text: "“She told *me* twice.” Dani looked up at the building, at the row of windows over the steel door, the fifth floor where it sat on top of this stair. “Kristen’s door’s the first one off that stair. Kristen hears a fire door like a dog hears a can opener. So.” She looked back at him. “Why you comin’ in the back of my buildin’ like you owe it money?”" },
    { t: 'choice', id: 'e3c7_backway', style: 'dialogue', prompt: "*She has asked it plainly. She is waiting for it plainly.*", options: [
      { tag: 'Honest', text: "“I didn’t want to rub it in.”",
        fx: { flag: { dockWhy: 'rub' } },
        blocks: [
          { t: 'p', text: "“I didn’t want to rub it in.”" },
          { t: 'p', text: "“Rub what in.” She turned her head. “Say what.”" },
          { t: 'p', text: "He opened his mouth for it, and there was a word in it that he had been calling *somewhere* for four mornings, and it would not come out as anything better than that. He shut his mouth again." },
          { t: 'p', text: "“Mm-hm,” Dani said." }
        ] },
      { tag: 'Honest', text: "“It seemed kinder.”",
        fx: { flag: { dockWhy: 'kinder' } },
        blocks: [
          { t: 'p', text: "“It seemed kinder.”" },
          { t: 'p', text: "“To who, though.”" },
          { t: 'p', text: "She let it sit. She let it sit long enough for the truck across the lot to finish backing and the driver to get out and slam the door and go in with a clipboard. He did not have an answer that would stand up under that much sitting, and she did not seem to need one. She seemed to want him to hear the question by itself, without anything in front of it." }
        ] },
      { tag: 'Plain', text: "“Okay. Front.”",
        fx: { flag: { dockWhy: 'front' } },
        blocks: [
          { t: 'p', text: "“Okay. Front.”" },
          { t: 'p', text: "“That ain’t a why. That’s a where.” She almost smiled. It got as far as one side. “I’ll take it, but that ain’t a why.”" }
        ] }
    ] },
    { t: 'p', text: "She turned a little on the concrete so she was facing him more than the lot. She set the binder down on the other side of her, out of the way, and folded her hands in her lap where it had been, which was what she did at the desk when somebody needed a policy explained to them and was going to need it explained all the way through." },
    { t: 'p', text: "“Here’s what the back door does. It don’t hide you. I got a camera on it.” She tipped her head at the cage light. Under it, in the corner of the overhang, there was a small gray box with a lens that he had walked under four times and never once seen. “I got a little TV under the counter. It’s black and white, it’s about this big, it’s mostly a dumpster. And then every so often it’s you.”" },
    { t: 'p', text: "He looked up at the camera. It looked back at nothing." },
    { t: 'p', text: "“It just tells me every mornin’ that you got somethin’ you think I can’t stand to look at. And then I got to sit at that desk and wonder what size it is.” She said it without heat. She said it the way she had told him the seven fishes, with each one set down where it went. “I’d rather look. I been lookin’ at things since I was nine.”" },
    { t: 'p', text: "There was a crack in the concrete between them, running out to the edge. She put one finger on it and followed it to the drop." },
    { t: 'p', text: "“And you sneakin’ round me, that’s you sayin’ every mornin’ we both still care. Out loud. On camera. That’s a dangerous thing to keep sayin’, Carmel, and it’s worse than me seein’ you walk in with your hair wet. I can do your hair wet. I can’t do the other thing every day before my coffee.”" },
    { t: 'p', text: "She looked at him straight, then, and it was all in it: the whole of her, nothing held back, and nothing thrown either. It was her whole trick, the one she had told him about over a binder: nicer than he had got ready for. It was the voice that had told a girl with a vacuum it was policy, and also her." },
    { t: 'p', text: "“You come in the front. You say ‘mornin’, Dani.’ I say ‘mornin’, Carmel.’ That’s the whole job. I ain’t your girlfriend and I ain’t your mama and I ain’t a wall you got to sneak round. I’m the desk.”" },
    { t: 'p', text: "He had thought the dock was a courtesy. He had thought it carefully, more than once, on the drive in the dark with yesterday’s clothes on, and it had seemed to him the decent thing to do with a hard fact: keep it out of the way of the person it might land on. She was not telling him he had been wrong to think so. She was telling him how her building worked, from the inside, where she sat. He had only ever seen it from the drive." },
    { t: 'p', text: "“Okay,” he said. And then, to try it out: “Morning, Dani.”" },
    { t: 'p', text: "“Nope.” She pointed at the steel door without looking at it. “Not here. That’s a front-door word. You gotta walk round for it.”" },
    { t: 'p', text: "He laughed. It got out before he had decided anything about it, and she let it go by, and for about a second, on the cold edge of a loading dock with a tooth between them, it was nearly the old thing. It was nearly the two of them on the fire stairs in August with nothing yet in the way." },
    { t: 'p', text: "Then she looked at his shirt. She had already looked at it once, in order, with everything else. She looked at it again now, and at the number on it, and at the color, which was the color of a team that had a captain." },
    { t: 'p', text: "She had the cups. She had had them since Monday, seven straight, and the dog in the bow tie. She had not asked a name then and she did not ask one now. She did not need to. She went straight to it, the way she went to the last page of an affidavit, so he would not have to find his own way in." },
    { t: 'p', text: "“That the cup girl?”" },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "She nodded. She waited. She had made a space on the dock for whatever came next, and she sat beside it with her hands in her lap." },
    { t: 'choice', id: 'e3c8_telldani', style: 'dialogue', prompt: "*She has made the space. It is his to fill.*", options: [
      { tag: 'Honest', text: "Three plain sentences.",
        fx: { flag: { kToldDani: true, daniTellHow: 'plain' } },
        blocks: [
          { t: 'p', text: "“I’ve been seeing someone.”" },
          { t: 'p', text: "She nodded, once, the way she nodded at a box when the name on it matched the slip." },
          { t: 'p', text: "“Since Friday.”" },
          { t: 'p', text: "Once more. Received." },
          { t: 'p', text: "“I was at hers last night.”" },
          { t: 'p', text: "Once more. She did not write any of it down. She did not have to. There was not a word of it she would lose." }
        ] },
      { tag: 'Deflect', text: "“It might be something.”",
        fx: { flag: { kToldDani: true, daniTellHow: 'might' } },
        blocks: [
          { t: 'p', text: "“It might be something.”" },
          { t: 'if', cond: "(s.backWay || 0) >= 5", then: [
            { t: 'p', text: "“Might.” She looked at the steel door. “Okay. You come in the back five times for a might?”" }
          ], else: [
            { t: 'p', text: "“Might.” She looked at the steel door. “Okay. You come in the back four times for a might?”" }
          ] },
          { t: 'p', text: "It was a fair question and it had the count in it. He had nowhere to go but the plain thing, so he went there, a beat late." },
          { t: 'p', text: "“I’ve been seeing someone. Since Friday. I was at hers last night.”" },
          { t: 'p', text: "She nodded at each one as it came, the way she nodded at a box when the name on it matched the slip. Received, and received, and received." }
        ] },
      { tag: 'Sorry', text: "“I’m sorry.”", cond: 'false',
        lockedHint: "She has not asked him for that, and he was told once what it is for." }
    ] },
    { t: 'set', fx: { stat: { 'dani.anger': 4 } } },
    { t: 'p', text: "She got it at once. He watched her get it. He had come in by this door every one of those mornings and had never once told her a thing about a night; he had not told her about a night since the night they stopped having them. Nights were not news. Nights went round the back. This he had walked up three steps and sat down and said out loud, in order, in sentences, and she had heard the difference before he had finished the second one." },
    { t: 'p', text: "Her eyes narrowed. It was not much. It was the look she gave a witness who had said a thing on page three that he had not said on page one." },
    { t: 'p', text: "Then it was gone, and she asked one question, and it was not the name." },
    { t: 'p', text: "“She know about me?”" },
    { t: 'p', text: "“She knows there was somebody. Not who.”" },
    { t: 'p', text: "“Mm.”" },
    { t: 'p', text: "She picked up the box. She thumbed the lid open on its hinge. The tooth was in there on a fold of tissue, small and white and ridged along the bottom like the edge of a stamp, with the two quarters taped to the inside of the lid above it. She looked at it for a while. Then she shut the lid, and it made the small flat click that tin makes, and she held the box in her lap with both hands round it." },
    { t: 'p', text: "She looked out across the lot. There was nothing out there. A hedge, the dumpsters, the backs of two buildings, a parking lot salted gray and a sky over it the same color. She looked at it as if it were a long way off and she was waiting for something to come up the road." },
    { t: 'p', text: "Her jaw worked, once. He saw something come up in her, from a long way down, and he saw her see it coming. She looked at it. She weighed it the way she weighed everything, in her hand, before she said whether it was what the slip said it was. Then she set it down again, wherever she kept the things she had not decided about yet, and did not say it here." },
    { t: 'p', text: "“I’m gonna need a minute, Carmel. Don’t say nothin’ else right now. I’ll come find you.”" },
    { t: 'p', text: "It was not loud. It was nearly gentle. It was exactly as long as it needed to be and not one word longer, and there was nowhere in it to stand and argue, and he did not want to. He knew what a minute was. He had asked for one at her desk two weeks ago, and she had given it to him whole, without making him earn it. It was hers to ask for now. He found that he wanted, very much, to give it to her the right way." },
    { t: 'choice', id: 'e3c9_herminute', style: 'action', prompt: "*She is looking at the lot. She has asked for a minute.*", options: [
      { tag: 'Quiet', text: "Say nothing. Go round to the front.",
        fx: { flag: { daniNeedsMinute: true, herMinute: 'kept' }, log: "Told Dani on the dock. She needs a minute." },
        blocks: [
          { t: 'p', text: "He did not say anything. He got up off the edge of the dock, which took longer than it should have with his legs gone stiff in the cold, and went down the three steps." },
          { t: 'p', text: "She did not watch him go. She was looking at the lot with the box in her lap. He did not look back to check, because checking was a kind of saying something." }
        ] },
      { tag: 'Dani', text: "“Dani.”",
        fx: { flag: { daniNeedsMinute: true, herMinute: 'spoke' }, stat: { 'dani.trust': -1 }, log: "Told Dani on the dock. She needs a minute." },
        blocks: [
          { t: 'p', text: "“Dani.”" },
          { t: 'p', text: "One finger came up off the lid of the box. Only the one, the first finger of her right hand, straight up, a quarter inch. She did not look at him. She did not need to. It was the finger she held up at the desk when the house phone was ringing and somebody at the counter had begun a sentence." },
          { t: 'p', text: "He stopped. Whatever came after her name was still in his mouth, and he left it there." },
          { t: 'p', text: "Then he got up off the edge of the dock and went down the three steps. The finger did not come down until he was at the bottom of them. He knew because he looked back, and then he wished he had not, because looking was a kind of saying something too." }
        ] }
    ] },
    { t: 'p', text: "He went back up the drive between the hedge and the dumpsters, and round the corner of the building, and along the long side of it under the windows. He counted it, because he counted things. It was two hundred steps from the foot of the dock to the front doors of Briscoe, a little more with the patch by the bike racks where the salt had not taken. He had never walked it before. In August he had not needed to, and since December he had been going the other way." },
    { t: 'p', text: "He did not hurry it. Hurrying it would have been a way of getting to the end of something, and he did not think he had been given an end. He had been given a minute, and the minute was hers, and the least he could do with the walk was walk it." },
    { t: 'p', text: "He thought about Kelsey, which he had been doing at most corners since Friday, and found that this morning he could think about her and about the dock at the same time and neither one got any smaller. There was a girl at Teter with his sock on a nail, who had told him her rules in plain words and expected him to keep them, and who would have said, if anybody asked her, that you tell people things. There was a girl on a dock with a tooth in a tin, who had sat in the cold since half past six so that he could be told how her building worked. He had told the second one about the first because she was owed it before she had to read it off a little black-and-white television. That was all it was. He did not think it was owed to anybody to feel worse than that, and he did not think Dani would have thanked him for it." },
    { t: 'p', text: "The front doors were unlocked under the big lamp. The lobby was lit and warm and smelled of the radiators and the floor, and there was a boy asleep on the bench under the bulletin board, and the slow clock said four minutes past seven." },
    { t: 'p', text: "Kristen was on the stool. She had a hall sweatshirt on and her hair in a clip, and Dani’s binder turned round in front of her, and the little black-and-white television under the counter was on with the sound off. She looked up when the door went." },
    { t: 'p', text: "“Morning,” he said. It was the wrong person. He heard it go to the wrong person as it left him." },
    { t: 'p', text: "“She’s out back,” Kristen said." },
    { t: 'p', text: "“I know.”" },
    { t: 'p', text: "Kristen looked at him a second longer, and then went back to the binder, and turned a page in it that did not need turning." },
    { t: 'p', text: "He stood inside the doors with his coat on. Through the lobby glass he could see the lot, and the bike racks, and the long side of the building he had just walked, running away from him toward the corner." },
    { t: 'p', text: "The dock was not visible from here." },
    { t: 'set', fx: { flag: { frontDoor: true } } }
  ],
  next: 'front_door'
});
