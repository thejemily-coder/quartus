// S4E07 the_door — "Thirteen Days" — TIER-1 (Group B: Kelsey) — BREAKUP 2 (short, exact). Sun Apr 11, 2010, 8:38 – 9:12 AM.
// [ext] the Briscoe desk: the tan Buick idling, Lindsay at the wheel; Kelsey at the binder in jeans and his sweatshirt (garment 3:
// the one she borrowed in February; NEVER confused with the gray quarter-zip, garment 2, which is on the bed). The binder line,
// identical to group A's: C. WHITLOCK — 11:52 PM — host W. KINCAID 4N-12 — OUT blank. She reads it twice, finishes her own line,
// goes up anyway. Kl +1. 8:41 the door: the room exactly as A left it at 7:00. Kl +1 (24). c12 s4e7c12_door (all three true;
// she leaves quietly on every road). "We're done, Wes. For good." at the volume of a library. THE FOLD onto Isaiah's bed. She
// pulls the door to and does not thank it. Kb -4. THE CHASE (Q9): in socks, the stairs, the lobby, the lot; she never raises her
// voice and never stops walking; he gets loud; windows. c13 s4e7c13_lot ("I love you" on every road, too loud; again, quieter).
// KELSEY'S ONE LINE (Q6, FIXED): "You said if you wanted to be with her like that, you would be. And I said, you'd *be* there."
// A step. "You were there, Wes." kelseyKnowsLie; Kt -5. He keeps going to the car. Lindsay: both hands on the wheel, does not
// get out, does not roll the window down, does not speak; one hard flat look (he reads anger and nothing else). Back in past the
// desk in socks. *Thirteen days.* ONCE, at the fourth-floor landing. Kelsey's interior never written; nothing of why she came.
// NEVER here: Kelsey loud; Kelsey crying; "I believe you."; Lindsay speaking; Caroline at the door or in the lot.
PART('the_door', {
  title: "Thirteen Days",
  location: "Briscoe Quad · the front desk · 4N-12 · the lot",
  time: 'Sun Apr 11, 2010 · 8:38 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'location', text: "THE FRONT DESK · 8:38 AM" },
    { t: 'p', text: "A tan Buick stood at the far curb of the lot, across from the lobby doors, with its engine running. Lindsay Arnett was at the wheel. She had both hands on it." },
    { t: 'p', text: "Inside, Kelsey Arnett stood at the desk in jeans and a sweatshirt that was not hers. It was Wes Kincaid’s, the one she had borrowed in March and had not given back, with the sleeves pushed up to the elbow. Her hair was wet from the shower and combed straight. Trevor was behind the counter at the far end of a night shift with a paperback open on his knee; he knew her, and had been waving her up without a host since January; he lifted the pen on its string and waved it at the page without getting up." },
    { t: 'p', text: "She pulled the binder round. She wrote, in the next empty line, in the big round hand: *K. ARNETT — 8:40 AM —*" },
    { t: 'p', text: "Her pen stopped." },
    { t: 'p', text: "The line above hers was in a small slanted hand. *C. WHITLOCK — 11:52 PM — host W. KINCAID 4N-12 W.K. — OUT:* And after *OUT,* nothing. The box was empty." },
    { t: 'p', text: "Kelsey looked at it for as long as it takes to read a line twice." },
    { t: 'p', text: "Then she finished writing her own. *host W. KINCAID 4N-12.* She put the pen down on its string, squared to the edge of the page. She went to the stairs and went up." },
    { t: 'if', cond: "(s['kelsey.ledger'] || 0) <= 24", then: [ { t: 'set', fx: { stat: { 'kelsey.ledger': 1 } } } ] },
    { t: 'card', kind: 'location', text: "4N-12 · 8:41 AM" },
    { t: 'p', text: "He was standing at the desk with his phone in his hand." },
    { t: 'p', text: "He had been standing there a while. He had taken his shoes off sometime after four, and he was in his socks on the linoleum, in yesterday’s white shirt with the sleeves turned back, looking at two letters. *ok.* Nothing had come from her since. He had started a message under it eleven times since the window went gray, and there was nothing in the box now." },
    { t: 'p', text: "The door was not latched. He had gone down the hall at eight and pulled it to behind him when he came back, softly, so as not to wake her, and it had not caught." },
    { t: 'p', text: "Somebody knocked on it. Twice. Bright, quick, knuckles: a knock he would have known in the dark. The door swung in six inches under it, and then a hand pushed it the rest of the way." },
    { t: 'p', text: "Kelsey stood in the doorway." },
    { t: 'p', text: "He watched her see the room. She saw it in order, left to right, the way anybody would. Isaiah’s bed, made square, empty. Him, standing, in his socks, in a dress shirt at twenty to nine on a Sunday morning. And his bed." },
    { t: 'p', text: "Caroline Whitlock was asleep on top of the covers. She lay on her side with her face to the wall and her knees drawn up, in a black dress, with his gray Lambda Nu quarter-zip on over it, the cuffs down over her hands. Isaiah’s blanket was across her feet. Her shoes were on the floor beside the bed, black heels, set side by side with the toes even, as she set everything." },
    { t: 'if', cond: "(s['kelsey.ledger'] || 0) <= 24", then: [ { t: 'set', fx: { stat: { 'kelsey.ledger': 1 } } } ] },
    { t: 'p', text: "Kelsey did not make a sound." },
    { t: 'p', text: "He had never been in a room with her when she did not make a sound. She looked at the bed. She looked at the shoes longer than at the bed. Then she looked at him." },
    { t: 'choice', id: 's4e7c12_door', style: 'dialogue', prompt: "Kelsey in the doorway. Caroline asleep. All of it true.", options: [
      { tag: 'Truth', text: "“Nothing happened.”",
        fx: { flag: { s4e7Door: 'nothing_happened' }, log: "Sun Apr 11, 8:41 AM, my door. I told Kelsey nothing happened." },
        blocks: [
          { t: 'p', text: "“Nothing happened,” he said." },
          { t: 'p', text: "It was true. It was the truest thing he had; he had stayed awake all night on the edge of a mattress to keep it true. He said it low, so as not to wake the bed, and heard that too." },
          { t: 'p', text: "“I know,” Kelsey said." },
          { t: 'p', text: "She said it at once, without any weight on it. She was not arguing. She had looked at a girl asleep in a dress and a pullover with her shoes lined up, and at him in his socks, and she did not need the answer. It did not help him at all. He understood, standing there, that it was the worst of the things she could have said." }
        ] },
      { tag: 'Explain', text: "“It’s not what it looks like.”",
        fx: { flag: { s4e7Door: 'not_what' }, log: "Sun Apr 11, 8:41 AM, my door. I told Kelsey it wasn't what it looked like." },
        blocks: [
          { t: 'p', text: "“It’s not what it looks like,” he said." },
          { t: 'p', text: "He said it low, so as not to wake the bed, and heard that too. Kelsey looked at the bed again. She took her time. Then she looked at him." },
          { t: 'p', text: "“It looks like you weren’t at dinner,” she said." }
        ] },
      { tag: 'Nothing', text: "Say nothing.",
        fx: { flag: { s4e7Door: 'silent' }, log: "Sun Apr 11, 8:41 AM, my door. I didn't say anything to Kelsey." },
        blocks: [
          { t: 'p', text: "He did not say anything. He had the phone in his hand and every sentence he owned, and he looked at her, and none of them was any good, and he let them go." },
          { t: 'p', text: "She waited for it. Then she nodded, once, a small nod, as if he had finally said the accurate thing." }
        ] }
    ] },
    { t: 'p', text: "“Okay,” Kelsey said." },
    { t: 'p', text: "She said it quietly. That was the thing he would not be able to get past, afterward, for a long time: how quiet. This was a girl who talked to buses. He had heard her from the far end of a gymnasium, and across a lake, and on the steps of her own house two weeks ago with sixty people on the lawn; and she stood in his doorway now with her wet hair and spoke at the volume of a library, so that the person asleep six feet away would not be disturbed." },
    { t: 'p', text: "“We’re done, Wes.” Not *bud.* The other one, the one she kept. “For good. I’m not doing the part where I yell. I did that one already.”" },
    { t: 'p', text: "“Kels—”" },
    { t: 'p', text: "She was not listening for it. She did not ask him what had happened. She asked things twice; it was a rule of hers, she had told it to him in January as a thing he ought to know going in. She did not ask twice. She did not ask once." },
    { t: 'p', text: "She crossed her arms in front of her and took hold of the hem of the sweatshirt and pulled it off over her head." },
    { t: 'p', text: "There was a T-shirt under it, a gray one, *FRANKLIN VOLLEYBALL CAMP 2004,* and her hair came out of the collar in wet strings and she did not fix it. She held his sweatshirt up by the shoulders. She shook it once. Then she folded it, there in the doorway, against her own chest: one sleeve in, and the other, flat across the back; then in thirds, from the bottom, each fold run down with the side of her hand. She did it the way she did it to everything, to index cards and place mats and the shirts in a quilt. When it was a square she stepped into the room, two steps, no more, and set it down on Isaiah’s bed, because that was the bed that was empty, and moved it an inch so that its edge was true with the edge of the blanket." },
    { t: 'p', text: "It was not thrown. It was his, and she was giving it back." },
    { t: 'p', text: "She looked at it there for a second. She did not look at him again, or at the other bed. She stepped back out into the hall." },
    { t: 'p', text: "She pulled the door to behind her and did not thank it." },
    { t: 'if', cond: "(s['kelsey.bond'] || 0) >= 4", then: [ { t: 'set', fx: { stat: { 'kelsey.bond': -4 }, flag: { sweatshirtReturned: true } } } ], else: [ { t: 'set', fx: { setStat: { 'kelsey.bond': 0 }, flag: { sweatshirtReturned: true } } } ] },
    { t: 'p', text: "The latch clicked this time. On his bed nothing had moved. He did not look to see whether it would." },
    { t: 'p', text: "He stood there for perhaps two seconds, which was two seconds longer than he ever forgave himself for. Then he put the phone down on the desk beside a string of pearls and went out the door after her in his socks." },
    { t: 'card', kind: 'location', text: "THE STAIRS" },
    { t: 'p', text: "She was already at the end of the hall. The stairwell door was swinging shut on its arm. He ran the length of four north past eleven closed doors and hit the bar with both hands." },
    { t: 'p', text: "“Kelsey.”" },
    { t: 'p', text: "She was a flight below him, on the landing, turning. She was not running. She went down the stairs at the pace of a person going to get the mail, with one hand on the rail, and that was worse than running; you can catch somebody who runs. He went down after her two at a time and his socks slid on the edges of the steps and he caught the rail and kept going." },
    { t: 'p', text: "“Kels. Wait. Wait, let me— just wait a second. Please.”" },
    { t: 'p', text: "Third floor. The gray T-shirt, a flight down, turning. She had not looked up." },
    { t: 'p', text: "“She called me. Last night. I was on Kirkwood, I was a block from you, I could *see* it—Kels, *please.* She was in trouble. I don’t even know what kind. I drove her around and she fell asleep. That’s all of it. That’s the whole night, I’ll tell you every minute of it, just stop and let me—”" },
    { t: 'p', text: "Second floor. First. His voice was coming back at him off the cinder block, too large, a stranger’s. Hers did not come at all. The door at the bottom opened and let in the lobby, and she went through it, and it began to close, and he hit it with his shoulder." },
    { t: 'card', kind: 'location', text: "THE LOBBY" },
    { t: 'p', text: "The lobby was full of Sunday. The sun came in flat through the front glass and lay across the tile in long bars. Two girls with a laundry basket between them had stopped at the foot of the other stairs to let Kelsey by, and they had not started again. Trevor was on his feet behind the desk with the paperback shut on his thumb." },
    { t: 'p', text: "Wes came out of the stairwell in his socks and a dress shirt and was not quiet." },
    { t: 'p', text: "“Kelsey! *Kelsey.* Don’t—you can’t just walk out. You have to let me say it. One time. Sixty seconds. Kels, *please*—”" },
    { t: 'p', text: "She went past the desk. She did not look at the binder. She did not look at Trevor, who was looking at her, and then at him, and then down at the page between them as though it had gone off in his hand. The tile was cold and gritty under Wes’s feet. One of the laundry girls said, “Oh my God,” very softly, to the other." },
    { t: 'p', text: "Kelsey put her palm on the glass of the front door and pushed it open. She did not thank that one either." },
    { t: 'card', kind: 'location', text: "THE LOT · 8:47 AM" },
    { t: 'p', text: "It was a beautiful morning. It was warm already, the sky a clean pale blue, the maples along the lot in new leaf; and from somewhere across Fee Lane, church bells, a lot of them, going about their business." },
    { t: 'p', text: "The Buick was at the far curb, sixty yards off, on the other side of two rows of parked cars. She walked toward it. She walked straight, down the middle of the lane, with her arms at her sides and her wet hair darkening the shoulders of her T-shirt, and she did not hurry and she did not slow." },
    { t: 'p', text: "He ran and got in front of her." },
    { t: 'p', text: "He turned round and walked backward, with his hands up and open, on asphalt, in his socks, so that she would have to look at him; and she did not look at him. She looked at a place about a foot to the left of his shoulder, where the car was. When he was in her way she went round him, the way you go round a cone, without touching him and without breaking step, and he had to run again to get back in front." },
    { t: 'p', text: "“Nothing happened. Kels. *Nothing.* I never touched her. She fell asleep in the middle of a sentence and I sat on the edge of that bed until it got light. Ask her. Go back up there and wake her up and ask her. Ask *Trevor,* ask him what time, it’s in the book, I *signed* the book—” She went round him. He ran. “I was *coming.* I was there. I parked at twenty to seven, I was twelve minutes early, I saw the awning. I saw the *window,* I saw the blue in it—”" },
    { t: 'p', text: "He was shouting. He knew it and could not find the thing that turned it down. It went out across the lot and hit the face of the building and came back. Up the wall of Briscoe a blind went up on the third floor, and one on the second, where a boy stood in the window in his shorts with a toothbrush sticking out of his mouth and did not brush. Another on the fourth. A girl leaned out. On the fifth floor there was a window where the blind had been up already, before any of it, and somebody stood in it holding a mug in both hands, not moving." },
    { t: 'p', text: "He did not see any of them. He was looking at her face, which did not change." },
    { t: 'p', text: "There was a wet place on the asphalt where a car had dripped, and he went through it backward, and felt it come up cold through one sock. A piece of gravel. He did not stop. On Third Street, two weeks ago, she had screamed at him to leave her alone and he had stopped as if she had put a hand on his chest. She did not tell him anything now. She gave him nothing to obey. So he did not stop; he went on getting in front of her and being walked round, with forty windows over him and the bells going, and thirty yards left, and then twenty-five." },
    { t: 'choice', id: 's4e7c13_lot', style: 'dialogue', prompt: "Twenty-five yards to the car. She has not said a word.", options: [
      { tag: 'Plead', text: "“Kelsey, I love you. Please. Stop. I love you.”",
        fx: { flag: { s4e7Lot: 'stop', saidLoveLot: true }, log: "Sun Apr 11, the Briscoe lot. Told Kelsey I love her, loud, and asked her to stop." },
        blocks: [
          { t: 'p', text: "“Kelsey, I love you!”" },
          { t: 'p', text: "It tore out of him. It was the loudest thing he had said to anyone since he was seventeen. “*Please.* Stop. Just *stop*—I love you!”" }
        ] },
      { tag: 'Promise', text: "“Ask me anything. I’ll answer it straight. I love you.”",
        fx: { flag: { s4e7Lot: 'straight', saidLoveLot: true }, log: "Sun Apr 11, the Briscoe lot. Told Kelsey to ask me anything, that I'd answer it straight, and that I love her. Loud." },
        blocks: [
          { t: 'p', text: "“Ask me anything!” It tore out of him. It was the loudest thing he had said to anyone since he was seventeen. “Anything you want. I’ll answer it straight. I *love* you!”" },
          { t: 'p', text: "He heard where it was from while it was still in the air. He had said it to her on her own rug, on a Monday, with a yellow sheet of her questions lying between them: *so ask me. I’ll answer them straight.* She had asked. He was standing in a parking lot in his socks, quoting his own promise at the person he had broken it to." }
        ] },
      { tag: 'Bargain', text: "“Don’t do this in a parking lot. I love you. Give me ten minutes.”",
        fx: { flag: { s4e7Lot: 'ten', saidLoveLot: true }, log: "Sun Apr 11, the Briscoe lot. Told Kelsey not to end it in a parking lot, that I love her, and asked for ten minutes. Loud." },
        blocks: [
          { t: 'p', text: "“Don’t do this in a *parking lot!*” It tore out of him. It was the loudest thing he had said to anyone since he was seventeen. “Kelsey. I love you! Ten minutes. Give me ten minutes, anywhere, you pick—”" },
          { t: 'p', text: "He was the one doing it in a parking lot. He knew that. She was only walking to a car." }
        ] }
    ] },
    { t: 'p', text: "It went up the side of the building, all five floors of it, and over the roof. *I love you.* The girl leaning out of the fourth-floor window put her hand over her mouth. The bells went on." },
    { t: 'p', text: "It was true. He had said it yesterday afternoon in the sun and watched her whole face go, and it had been true then, and it was not one grain less true this morning. And it did nothing. It did not touch her. She walked through it as she would have walked through a sprinkler." },
    { t: 'p', text: "“I love you,” he said again. Not shouting. His voice had cracked on the last one and this came out low and ruined, to her, from a yard away, walking backward. “Kels. I love you.”" },
    { t: 'p', text: "That did nothing either." },
    { t: 'p', text: "Fifteen yards. He could see Lindsay’s hands on the wheel. And then, for the only time, Kelsey spoke." },
    { t: 'p', text: "She did not stop to do it. She did not turn her head. She said it to the place a foot to the left of his shoulder, quietly, in her ordinary voice, the one for telling you what time a thing started." },
    { t: 'p', text: "“You said if you wanted to be with her like that, you would be. And I said, you’d *be* there.”" },
    { t: 'p', text: "A step." },
    { t: 'p', text: "“You were there, Wes.”" },
    { t: 'if', cond: "(s['kelsey.trust'] || 0) >= 5", then: [ { t: 'set', fx: { stat: { 'kelsey.trust': -5 }, flag: { kelseyKnowsLie: true } } } ], else: [ { t: 'set', fx: { setStat: { 'kelsey.trust': 0 }, flag: { kelseyKnowsLie: true } } } ] },
    { t: 'p', text: "He stopped walking. He did not decide to. His feet stopped, and she went by him on the right." },
    { t: 'p', text: "It was his sentence. She had it nearly word for word, from a Monday on her rug: the plain one, the level one, the one he had said looking straight at her. And she had her own answer to it, too, the one she had given him then with her eyes dry, *you’d be there, you wouldn’t be sitting on my floor;* she had kept them both, as she kept everything, and she had laid one on top of the other and squared the edges." },
    { t: 'p', text: "He had no answer. She was right about the sentence and wrong about the night, and he could not tell her which part was which without telling her what had been under the sentence, which he had not said to anyone." },
    { t: 'p', text: "So he went after her anyway." },
    { t: 'p', text: "He caught up to her at her shoulder and stayed there, half a step back, the whole way down the lane to the car, and he did not stop talking, and none of it was any good. “That’s not— Kels, that isn’t what— I didn’t *go* there. She came— I went and got her, that’s different, it’s not the same thing as— I was in a *chair.* I mean I was on the edge. I mean *listen* to me. Please. Please just look at me one time. Kelsey. *Please.*” It had stopped being sentences. He could hear that it had. He went on making the noise because the car was ten feet away, and then five, and as long as he was still making it the thing was not over." },
    { t: 'p', text: "Lindsay was behind the glass of the driver’s window. She had both hands on the wheel, at ten and two, and she was looking out through the windshield at the bike rack. She did not get out. She did not put the window down. She did not turn her head when her sister came round the front of the car." },
    { t: 'p', text: "Kelsey opened the passenger door." },
    { t: 'p', text: "“*Kels*—”" },
    { t: 'p', text: "She got in. She did not look up at him from the seat. And as she reached for the handle, Lindsay looked at him at last, once, across her sister and through the glass: a hard, flat look, with the chin in it, that he had never had from her. She had cut his hair with those eyes six inches from his face. She had danced with him on Friday. It was anger. He could read that much, and he read it, and it was all there was time for." },
    { t: 'p', text: "Kelsey pulled the door shut herself. It was not slammed. It closed with the sound a car door makes." },
    { t: 'p', text: "He had his hand on the roof. He did not know when he had put it there. He stood in his socks beside a tan Buick with his palm flat on the warm metal over her head, as though he could hold the car where it was; and Lindsay put it in gear, and it pulled out from under his hand." },
    { t: 'p', text: "It went up the lane without hurrying. It signaled at the end. It turned." },
    { t: 'p', text: "He stood in the lot." },
    { t: 'p', text: "The bells had stopped at some point. A blind went down on the third floor. The boy with the toothbrush was gone. He stood there with his hands open at his sides and his shirt out and one wet sock, and after a while he said her name once more, at an ordinary volume, the way he would have said it across a table. There was nobody to hear it." },
    { t: 'p', text: "“Kelsey.”" },
    { t: 'card', kind: 'time', text: "9:10 AM" },
    { t: 'p', text: "He walked back in." },
    { t: 'p', text: "The glass door. The lobby, with the bars of sun on the tile, and his own gray footprint on it from one sock, coming the other way. The laundry girls had gone. Trevor was sitting down again. He had the binder open in front of him and he was looking at it, at the two lines one above the other, with great attention, as if he had been asked to proofread it; and he went on looking at it until Wes was past the desk." },
    { t: 'p', text: "The stairwell. It was very quiet in there now. He went up slowly, with his hand on the rail where hers had been." },
    { t: 'p', text: "First floor. Second. Third. On the fourth-floor landing he stopped with his hand on the bar of the door, because his mind, which counted things when it had nothing else it could do, had gone back to a Monday afternoon on a braided rug, and a finger held up in a doorway, and come forward again to this morning, and handed him the sum. *Thirteen days.*" },
    { t: 'set', fx: { flag: { breakup2: 'apr11' } } },
    { t: 'p', text: "He pushed the bar and went down the hall to his room." }
  ],
  next: 'that_one_is_mine'
});
