// S6E03 charcoal — "Charcoal" — TIER-1 · EXPLICIT (S6E03-8: Piper night 9, Sun after the cookout; "fun, easy, and it works"). Group C. sc 8, target 1,000.
// Sun Sep 12, 2010, 8:00 – 10:20 PM. Sigma Theta Rho, second floor back; the fire escape landing.
// Adults: Wes 19; Piper a college student (18; age not stated on the page, per S6E02 rule_three).
// S6E03-11: ONE dry remark about the fountain pen, no name asked. "Somebody who can't come to cookouts." / "Okay." Then she leaves it.
// Closer (S6E03-8): "Nobody explained me. That was nice." Sets up Richmond on the DVR ("Bring nothing.") and "terrible" (paid in richmond, reach).
// Callbacks (hers, §9): "Jo's at ninety percent" (up from eighty); 4-1-1; PIT tin; "Checkered." (the joke about it is richmond's); "Lambda".
//   NOT reused: "Leave a note", "Was I talking?", the scanner voice at his buttons, the floorboard, "Hi,". Different positions from night 8.
// piper.spark +1, piper.closer +1 (guarded). Sets s6PiperNine. No call tonight (her bus is back after midnight). Doug 10:41 PM.
// NEVER: Caroline's or Kendra's name; Piper jealous; a promise; Piper asking anything about the note beyond the one line.
PART('charcoal', {
  title: "Charcoal",
  location: "Bloomington · Sigma Theta Rho, the second floor back",
  time: 'Sun Sep 12, 2010 · 8:00 PM',
  pov: 'wes',
  heat: 4,
  blocks: [
    { t: 'p', text: "He went up the iron behind her in the last of the light with the plate of plantains held level, like a man carrying a cake, and she noticed, and said nothing about that either. On the second landing she spun the brass wheels without looking. Four. One. One. The roof ladder stayed chained; the roof was a room this year. She went in at her window feet first, and he went in after her head first, and did it a little better than Tuesday." },
    { t: 'p', text: "“Jo’s at her boyfriend’s,” Piper said. “Jo’s at ninety percent.”" },
    { t: 'p', text: "The PIT tin was on the sill by the checkered flag in its mug. She put the plantains on the desk. They both smelled of charcoal, of lighter fluid and smoke and the cousin’s husband’s cigar, and the smudge was still along her jaw. He put his thumb to it." },
    { t: 'p', text: "“What.”" },
    { t: 'p', text: "“You’ve got the grill on you.”" },
    { t: 'p', text: "“I *won* the grill,” Piper said, and she was already laughing when she pulled his shirt off over his head." },
    { t: 'p', text: "It was easy. It was the easiest thing that had happened to him in four days, and he knew it while it was happening. She kicked off the Chucks and got out of her shorts standing on one foot and nearly fell, and he caught her, and she said “Saved it” in her own voice, not the booth’s, and kissed him with her hands on his face. Her mouth tasted of lime and Teo’s rice. She undid his belt and shoved his jeans down and sat him on the edge of her bed, and climbed into his lap in her T-shirt and nothing else, a knee on either side of him." },
    { t: 'p', text: "He got the shirt off her. She was warm all over from a day in the sun, pink across the shoulders and freckled, and her nipples were hard against his chest. He licked the charcoal off her jaw. “You taste like a grill.”" },
    { t: 'p', text: "“Lump,” she said. “Not briquette. Know the difference.” She reached behind her to the sill for the tin without looking, and found it, and got a condom out, and put it on him herself with quick, practical fingers. She was talking the whole time, about nothing, about the man in the Bears cap and his face when she took the tongs, and she lost the sentence halfway when she lifted up on her knees and took him in her hand and sank down onto him." },
    { t: 'p', text: "“Oh, okay,” Piper said. “Okay. There he is.”" },
    { t: 'p', text: "She rode him like that, sitting up in his lap, face to face, with her arms locked round his neck and her forehead against his. It was quick and close and a little clumsy, the bed creaking under them, the window open to the landing and the dark coming down over the backs of the houses. She was wet and tight and she moved in short hard rolls of her hips, and she kept laughing into his mouth, at nothing, at the bed. He had her by the hips. Then he had one hand between them, where she wanted it, and she said, “Yep. Yep. That one. Keep on that one,” and he kept on it." },
    { t: 'p', text: "She came first, fast, with her face in his neck and her teeth not quite in his shoulder, clenching round him in long pulls that nearly took him with her. He held on. He turned them over onto the bed, still in her, and she hooked her ankles behind his back and pulled him down, and said, low, by his ear, “Go on. You’re on the last lap. Go.” He went. He came hard and deep in her, with her hands spread on his back and her heels in him, and she said into his ear, with great satisfaction, “Checkered.”" },
    { t: 'p', text: "He lay with his face in her pillow, breathing. He was here. It was the first time since Saturday afternoon that he had been all the way in the room he was in, and he noticed it, and did not have to do anything about it." },
    { t: 'if', cond: "(s['piper.spark'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'piper.spark': 1 } } } ] },
    { t: 'set', fx: { flag: { s6PiperNine: true } } },
    { t: 'card', kind: 'time', text: "9:30 PM · the landing" },
    { t: 'p', text: "Afterward they sat out on the iron in the window, her in his shirt and him in his jeans, with their feet on the grating and the plantains between them on the sill. The alley below smelled of somebody else’s grill going out. Somewhere down Jordan a house was doing a chant for rush, badly, with a drum." },
    { t: 'p', text: "Piper ate a plantain with her fingers. She looked at the backs of the houses for a while." },
    { t: 'p', text: "“Nice hand on that fridge,” she said. “Fountain pen. Who owns a fountain pen.”" },
    { t: 'p', text: "“Somebody who can’t come to cookouts.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "She ate another plantain. That was all of it. She left it exactly there, on the iron, between the plate and the alley, and did not pick it up again, and he understood that she had decided not to. Nobody said anything up here they would have to maintain. It was her rule, and she had just kept it for both of them." },
    { t: 'p', text: "Then she said a thing that was not upkeep at all, with her chin on her knees, to the alley." },
    { t: 'p', text: "“You said *a friend.* To her. At the gate.” She licked salt off her thumb. “You didn’t explain me. Usually people explain me. *This is Piper, she does radio, she’s* — whatever. Nobody explained me today. That was nice.”" },
    { t: 'p', text: "He did not know what to say to that, so he said nothing, and she seemed to find that correct too." },
    { t: 'if', cond: "(s['piper.closer'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'piper.closer': 1 } } } ] },
    { t: 'p', text: "“Okay. Business.” She sat up. “Race is on the DVR. Richmond. Last night, under the lights, last one before the Chase. Nobody tell me who won. I have been in a sorority house for twenty-four hours with my fingers in my ears. Tomorrow. Bring nothing.”" },
    { t: 'p', text: "“Tuesday I can’t. Tuesday’s a video game. The guys from my freshman floor.” He considered it honestly. “I’m going to be terrible.”" },
    { t: 'p', text: "Piper looked at him sideways and filed it. He watched her file it. “Booth’s got it,” she said." },
    { t: 'p', text: "At twenty past ten she threw his shirt at him from inside the window and said, “Socks,” the way she said it now, and he went. There was no call tonight; the bus from the lake would not be in until after midnight. He walked home behind the houses with the smell of smoke still in his hair." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "track’s closed. good lap.", time: 'Sun 10:41 PM' }
    ] }
  ],
  next: 'richmond'
});
