// S6E02 rule_three — "Rule Three" — TIER-1 · EXPLICIT (S6E02-3: Piper night 8, FULL; about how easy it is with her). Group B. sc 11, cap 2,500.
// Tue Sep 7, 2010, 11:10 PM – Wed 1:40 AM. The alley behind Sig Theta; the fire escape; Piper's room, second floor back.
// Adults: Wes 19; Piper 18 (ledger: "18 1/2" in April 2010, so 18 on Sep 7; no birthday in canon, so her age is NOT stated on the page).
//    A condom on the page (the PIT can). She asks NOTHING: rule one holds in both directions.
// S6E02-11 (user): one quick kiss in the Saab before Caroline's desk shift (nouns_work, after "customary"); he comes to Piper's with it still on
//    him. Played honestly and briefly in Wes's interior (two places: the first kiss; the lying-awake paragraph). Piper notices nothing, asks nothing.
// PROVISIONAL E1 block (one if-chain, every option written): P17 s6e1Piper (copy | when | late): her first line at the chain.
// c8 s6e02c8_piper (word | true | race) -> s6PiperWeek. piper.spark +1 fixed (guard < 30); piper.closer +1 on 'true' only (guard < 20).
// Fixed flags: s6PiperEight, s6WiuxWednesday (the Wednesday 10-to-1 overnight is why she is at no party tomorrow).
// Continuity: the fire escape and the roof ladder chained at the second landing (S5E07 tracks_open); 4-1-1, "Don't write it down." (the
//   Midway); the combination was NOT used on Aug 25, so tonight is its first use. The DOUG jacket: on Aug 25 (real save, m11 'doug') she
//   said Doug had stayed in Speedway on a hanger; the beat sheet puts the jacket on her chair, so one line has Nana Lou mail it down.
//   Roommate is "Jo" (at her boyfriend's); Renee is Piper's MOTHER. The checkered flag in a coffee mug on the sill (S5E07 c3 Flag, real).
//   Her hand over his mouth for a noise in the hall: second time (Aug 25 was Drew's masking tape); she counts it.
// Seam: nouns_work's last paragraph and the interior paragraph here are the same thought at two hours. He does not think "second".
// Needle-drop (optional per §8): Best Coast, *Crazy for You* (Jul 27, 2010), album named once, from her laptop.
// NEVER: Caroline's name or "her"; the warning or any piece of it; "what is this"; Piper sad, suspicious or asking; a mark on him;
//   Courtney's name; anything reading as a cope.
PART('rule_three', {
  title: "Rule Three",
  location: "Bloomington · the alley behind Sigma Theta Rho; the fire escape; the second floor back",
  time: 'Tue Sep 7, 2010 · 11:10 PM',
  pov: 'wes',
  heat: 4,
  blocks: [
    { t: 'p', text: "The alley behind the houses had been tidied for rush, and every fraternity on Jordan had put its cans out square. At the back fence of Sigma Theta Rho the fire escape came down black against the brick. He went up the iron on the outsides of the treads." },
    { t: 'p', text: "On the second landing the ladder to the roof was folded against the rail, with a chain through it. The padlock on the chain had three brass wheels. He had been given the number in August on a Ferris wheel and told not to write it down. He had not written it down. He turned the wheels with his thumb, by the light from the alley. Four. One. One. The shackle dropped open into his hand." },
    { t: 'p', text: "“And he’s got it,” somebody said, low. “From memory. In the dark. Mark it.”" },
    { t: 'p', text: "Piper was sitting in her own window at the end of the landing, with her bare feet on the grating. She had on gym shorts and a gray T-shirt that said WIUX across the front. Her hair was nearly white under the alley light, and it had grown out another half inch into nothing anybody had planned. She was grinning. He could see the chip in her front tooth from eight feet." },
    // PROVISIONAL E1 — P17 (s6e1Piper): Piper's first line, answering his Aug 31 text. One if-chain; every option of s6e01m6 written.
    { t: 'if', cond: "f.s6e1Piper === 'when'", then: [
      { t: 'p', text: "“You said say when,” Piper said. “When.”" }
    ], else: [
      { t: 'if', cond: "f.s6e1Piper === 'late'", then: [
        { t: 'p', text: "“You apologized in a text,” Piper said. “Don’t. That’s upkeep. Rule two.”" }
      ], else: [
        { t: 'p', text: "“Lambda copied,” Piper said. “Two days late. I’ve logged it.”" }
      ] }
    ] },
    { t: 'p', text: "He held up the padlock." },
    { t: 'p', text: "“Yeah, lock it back. I just wanted to see if you had it.” She drew her feet in. “House manager’s got a thing about the roof now. Somebody took a futon up there in work week. So roof’s a room this year. Stewards have ruled. Rules apply.”" },
    { t: 'p', text: "He locked it back and spun the wheels. He went in at her window after her, head first, and did it badly." },
    { t: 'p', text: "It was a room for two, at the back of the house. A twin bed stood under the window, unmade and hers. Against the other wall there was a second bed, made up so tightly that it could not have been slept in for a week." },
    { t: 'p', text: "“Jo’s at her boyfriend’s,” Piper said. “Jo’s at eighty percent.”" },
    { t: 'p', text: "A laptop on the desk was playing the Best Coast record, low. On the sill there was a coffee mug with a checkered flag in it, on a dowel. He had won that on a midway in August. And over the back of the desk chair hung a red letter jacket three sizes too big, with DOUG across the shoulders in felt script." },
    { t: 'p', text: "“He was in Speedway,” Wes said. “On a hanger.”" },
    { t: 'p', text: "“Nana Lou mailed him. Parcel post. In a box that said TOMATOES.” She touched the sleeve in passing, as one touches a dog. “He hates it here. He thinks the radio station’s amateur.”" },
    { t: 'p', text: "The radio station was on the wall. A printed grid was taped over the desk and worked over in three highlighters, pink and green and a yellow gone nearly brown. The Wednesday box, ten at night to one in the morning, had been circled twice in ballpoint." },
    { t: 'p', text: "“That’s me. Overnight. Tomorrow I’m talking to eleven people and a guy in Ellettsville. He calls. He wants Rush, every week, and I tell him no every week. It’s a relationship.” She tapped the circle. “So tomorrow I’m in a booth till one, and tonight’s the night. That’s why Tuesday.”" },
    { t: 'set', fx: { flag: { s6WiuxWednesday: true } } },
    { t: 'p', text: "He took his watch off and set it on the sill beside the mug, face up. He had wound it at ten. She had seen him do the same on a sill in Speedway." },
    { t: 'p', text: "Then she had him by the front of the shirt." },
    { t: 'p', text: "She kissed him standing, on her toes, with her mouth already open and laughing a little, and she tasted of toothpaste and of an orange soda that she was not going to admit to. Six hours ago somebody else had kissed him, once, quickly, in a car, and he had come up the iron with it still on him. He did not pretend, even to himself, that he had left it at the bottom of the stairs. There was nothing of it on him that Piper could have found, and she did not look, and her hands were at his buttons at once. She did them in the scanner voice, low, the way a man in a headset counts a crew over the wall." },
    { t: 'p', text: "“Car’s in the box. Top button, that’s off. Second’s off. Somebody *ironed* this, folks, we’re seeing that now on the replay, that’s a team that came to compete. Third. Fourth’s sticking. Fourth is, okay, fourth’s off. That’s an eleven-second stop, that’s not going to win you anything, but he’s—”" },
    { t: 'p', text: "He had got his hands up under the T-shirt, onto her bare back. She lost her place." },
    { t: 'p', text: "“He’s out,” she said, a good deal less steadily. “He’s out of the box.”" },
    { t: 'p', text: "She undressed him in the order that she wanted. The shirt went first. She put it on the chair, on top of Doug. She did his belt herself. Then she knelt on the floor and took off his shoes and his socks, one at a time. She drew his jeans and his shorts down together. He was hard already, and she sat back on her heels and looked at that too, frankly and with approval, as she would have looked at a car she liked up on a lift." },
    { t: 'p', text: "“Hi,” Piper said, not to him. She ran one finger up the underside of him, from the root to the head, and watched him jump. Then she pulled the WIUX shirt off over her head, and stood, and stepped out of the gym shorts. There was nothing under them. She was small and freckled, and pale in the places where a summer in Speedway had not reached. Her breasts were small and high. She stood with her hands on her hips and let him look, because she liked it when he looked." },
    { t: 'p', text: "He noticed something then, with his hands on her waist. He had not looked at the door once since he came in at the window, and he did not know whether it was locked. For a week he had known where every door and window was in every room he stood in. Here he had not thought of them. There was nobody to be careful of. In this room nobody had ever told his hands to stay on his knees." },
    { t: 'p', text: "She put him on his back on the twin bed and climbed over him. There was a round tin on the desk, an old one, red, with PIT stenciled on the lid. He had last seen it on a shelf over a garage. She reached across him for it without getting off." },
    { t: 'p', text: "“It travels,” Piper said." },
    { t: 'p', text: "She got the lid off and a condom out, and tore the packet with her teeth. She rolled it down him with both hands, with her tongue against the chipped tooth. Then she knelt up and took him in her fist and fitted him to her. She was wet enough that there was a small sound when she did it. She sank down onto him by inches, watching his face." },
    { t: 'p', text: "“And we are green,” she said, “we are green, *green,* and it’s Stroud on the inside, she’s—oh.” Her eyes went wide and then narrow. “She’s got a, there’s a lot of car under her tonight, folks, she’s going to, hang on.” She had all of him. She sat there, full, with her thighs spread over his hips and her hands flat on his chest. Then she began to laugh. He felt it all the way down, where he was inside her. “I can’t. I can’t call it. I’ve lost the feed.”" },
    { t: 'p', text: "“Lap one,” he said. “You’re leading.”" },
    { t: 'p', text: "“*Thank* you.”" },
    { t: 'p', text: "She rode him slowly. She was in no hurry. She leaned back with her hands on his thighs, so that he could see where he went into her, slick, and came out, and went in again. He put his thumb there, above it, where she was swollen. She said “Yep,” in her ordinary voice, and then, “Yep, that, don’t move that.” He did not move it. He kept it there and circled it, lightly, while she rose and sank. The flush came up her chest into her throat. Her breathing got loud. She came the first time like that, sitting upright, with her head back and her mouth open, grinding down hard on him in short strokes. She tightened round him so that he had to shut his eyes and think about depreciation." },
    { t: 'p', text: "“One,” Piper said, when she could. She fell forward onto his chest. “That’s one. I’m scoring it.”" },
    { t: 'p', text: "He rolled them over. The bed was a twin and there was no room for it, and he did it all the same, with one foot on the floor, still in her. She yelped. She hooked one leg round his waist to keep him. He went into her deep, and she pushed up to meet it, and put her heel into the small of his back and held him there like a spur." },
    { t: 'p', text: "They went at it properly then. The bed frame knocked against the sill, and the flag shook in its mug. She had her nails in his shoulders and her knees up high. She was talking again, without knowing it, in neither of her voices. It was *Lambda* and a short word and *Lambda* again. He had one hand under her, lifting her into each stroke. He could feel himself going." },
    { t: 'p', text: "A floorboard went, out in the hall." },
    { t: 'p', text: "It was right outside, a long, slow, considering creak, the sound of a girl in slippers stopping at a door. Piper’s hand came up and went flat over his mouth. He had stopped moving. She had not quite. She looked up at him over her own knuckles with her eyes huge and wet with laughing, and held up two fingers of the other hand. *Twice.* Once in his house and once in hers. He began to shake. So did she. He was as deep in her as he could go, and she was laughing silently all round him, and he very nearly finished there and then." },
    { t: 'p', text: "The slippers went on. A door shut, down the hall." },
    { t: 'p', text: "“You’re a hazard,” she breathed, behind her hand. She took it away. “Go. Go, go, go.”" },
    { t: 'p', text: "He went. He did not make it last. She had her arms round his neck and her ankles locked behind him, and she pulled his face down into the side of her neck and turned hers into his. He felt her come before he heard it, a long hard clench and then another. Her mouth was open against the skin under his ear." },
    { t: 'p', text: "“Okay,” Piper said. “*Okay.* Checkered.”" },
    { t: 'p', text: "He was laughing when he came. He came deep in her, in three or four long pulses, with her heel still in his back and her hand on the back of his head. Afterward he lay on her with all his weight, and she did not ask him to move." },
    { t: 'if', cond: "(s['piper.spark'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'piper.spark': 1 } } } ] },
    { t: 'set', fx: { flag: { s6PiperEight: true } } },
    { t: 'card', kind: 'time', text: "12:25 AM" },
    { t: 'p', text: "He had dealt with the condom and come back. She was asleep, wholly, on her face, with one arm hanging off the bed. He lay down along the wall. He looked at the Hamilton on the sill because it was there. She slept for four minutes exactly." },
    { t: 'p', text: "“—and that’s why you can’t pit under yellow at Mid-Ohio,” Piper said, into the pillow, and opened one eye. “Was I talking?”" },
    { t: 'p', text: "“You are now.”" },
    { t: 'p', text: "“Huh.” She turned over. Then she turned the wrong way round on the bed altogether, with her head by his knees, and put her feet up on the wall beside the shift schedule, one on each side of Thursday. She had not put anything on. The laptop had got to the end of the record and started it again. She looked at him down the length of herself." },
    { t: 'p', text: "“How’s the first week, Lambda. One word or all of it.” She yawned. “Rule one.”" },
    { t: 'choice', id: 's6e02c8_piper', style: 'dialogue', prompt: "“How’s the first week, Lambda. One word or all of it.”", options: [
      { tag: 'Word', text: "“Long.”",
        fx: { flag: { s6PiperWeek: 'word' }, log: "Tue Sep 7, Sig Theta. Night eight. She asked how the first week was, one word or all of it. I gave her one word." },
        blocks: [
          { t: 'p', text: "“Long,” he said." },
          { t: 'p', text: "“Copy. Mine was loud.” She flexed her toes against the wall. “Rush is loud. There’s a girl on this floor who does the chant in her *sleep.* I have it on tape. I’m saving it for her wedding.”" },
          { t: 'p', text: "That was all of it. She had offered him one word and he had paid one, and she closed the account. She did not look at him as if there were more." }
        ] },
      { tag: 'Truth', text: "“I did a thing Thursday I’m not proud of. That’s the true part. The rest is upkeep.”",
        fx: { flag: { s6PiperWeek: 'true' }, log: "Tue Sep 7, Sig Theta. Night eight. She asked how the first week was. I told her about Thursday, without a name. She hadn't asked." },
        blocks: [
          { t: 'p', text: "“I did a thing Thursday I’m not proud of,” he said. “That’s the true part. The rest is upkeep.”" },
          { t: 'p', text: "She did not turn her head. She put her tongue against the chipped tooth and kept it there, and waited, as she waited on a scanner for the second half of a call." },
          { t: 'p', text: "“There was a party at the house. There was a girl. It was fine, she was nice, it was her idea as much as mine.” He looked at the ceiling. “I was out of the room before it got light. I didn’t leave a note. I didn’t leave anything.”" },
          { t: 'p', text: "Piper thought about it. Her feet stayed on the wall." },
          { t: 'p', text: "“Okay,” she said. “You told me. I didn’t ask. That’s the good kind.” Then, after a moment, to the schedule: “Leave a note, Lambda. It’s four words. ‘Had a class. Thanks.’ You don’t have to mean it. It’s just, like, a receipt.”" },
          { t: 'p', text: "“Copy.”" },
          { t: 'p', text: "“That one you can copy.”" },
          { t: 'if', cond: "(s['piper.closer'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'piper.closer': 1 } } } ] }
        ] },
      { tag: 'Joke', text: "“Call it for me. You’re the one with a booth.”",
        fx: { flag: { s6PiperWeek: 'race' }, log: "Tue Sep 7, Sig Theta. Night eight. She asked how the first week was. I had her call it as a race she hadn't seen." },
        blocks: [
          { t: 'p', text: "“Call it for me,” he said. “You’re the one with a booth.”" },
          { t: 'p', text: "“I didn’t see it.”" },
          { t: 'p', text: "“When’s that stopped you.”" },
          { t: 'p', text: "She shut her eyes and put on the voice. “Okay. Lambda comes to the green Monday in a tie somebody else picked out. Clean start. He leads accounting for about nine laps, and nobody’s challenging, because nobody wants accounting. Wednesday’s single file. Thursday there’s a big one in turn three, cars everywhere, and he drives right through the smoke and comes out the far side with the paint on, and the booth has no idea how.” She opened one eye. “Friday he’s running a different line. I don’t know why. Something on the radio. Saturday’s a rain delay. That’s all I’ve got. How’d I do.”" },
          { t: 'p', text: "She had two of the corners right. He did not tell her which. “You’d have to see the tape,” he said." },
          { t: 'p', text: "“I never see the tape. That’s the whole *art.*”" }
        ] }
    ] },
    { t: 'p', text: "She asked him nothing else. She did not ask where he had been on Friday, or on any day. Rule one was hers, and she kept it in both directions as a matter of pride. She told him instead about the booth, where the chair was still wrong. At some point she got cold, and reached down without looking for his shirt and not her own, and put it on unbuttoned." },
    { t: 'p', text: "He lay in a twin bed that was not built for it and listened to her. He thought that with her nothing was owed and nothing was hidden. Nobody was keeping a list. She was not careful with him and did not want him careful with her. He would go down her fire escape lighter than he had come up it. He knew that already, at half past twelve, as a man knows that a column will foot. And at twenty past five that afternoon he had been kissed in a navy Saab, with his book bag on his knees and a fist on the knot of his tie, for about as long as it takes to say a word. It was still on him. It had been on him the whole way up the iron and the whole time since, and nothing in this room had touched it, and he had not wanted anything to. Both were the same Tuesday. He could not find the place where they met, and he noticed that he could not. It seemed to him a thing to look at properly some other week, and Piper was telling him about a guy in Ellettsville. He listened to that." },
    { t: 'card', kind: 'time', text: "1:35 AM" },
    { t: 'p', text: "“Socks,” Piper said. She had sat up all at once, as she did everything. She took his shirt off and threw it at him. “Go. Rule three. I’ve got a nine o’clock and a booth at ten, and Jo’s twenty percent is going to walk in here some night and I want it to be a night you’re not in it.”" },
    { t: 'p', text: "He dressed. He took the watch off the sill and buckled it on. She stood at the window in the WIUX shirt and nothing else, with her arms folded, and when he had one leg over the sill she kissed him, once, quickly, on the corner of the mouth, as a mechanic slaps a fender." },
    { t: 'p', text: "“Good lap,” she said." },
    { t: 'p', text: "He went down the iron. At the turn of the stair he looked up. She had come out onto the landing in her bare feet and had her hand on the chain of the roof ladder. She was saying something to it, low. It was what she had done in August. He did not hear the words this time either, and they were not for him. He went on down." },
    { t: 'p', text: "The alley was empty. He walked home behind the houses with his hands in his pockets. He was whistling before he knew it, and stopped. He was not sorry. He stopped only because it was a quarter to two." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "track’s closed. good lap.", time: 'Wed 1:44 AM' }
    ] }
  ],
  next: 'five_fifteen'
});
