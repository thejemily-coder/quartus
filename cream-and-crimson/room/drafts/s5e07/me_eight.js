// S5E07 me_eight — "Me: 8." — TIER-1 ★ (Hannah). Tue Aug 17, 2010, 6:10 to 6:50 AM. sc 9 of 26. Group C. Cap 1,300.
// The basement; the side door; her car. USER BEAT (DECISIONS S5E07 Q3): "me: 6." was HOW SHE WAS: her own 1-10 check, taken the way she takes
//   a patient's; written in March (ruling 6), still true in May when he asked; not hurting, not well, guarding against falling for him again
//   (ties to "any number but six" and to Mar 1, "Six." said aloud and accepted). The May 25 "not six either", the Jun 1 "mine's 7" and the
//   Jul 13 "not six" are hers and she owns them as trying the number on. She writes *me: 8.* on the back: the fear is gone. Not about Caroline.
// Verbatim: "Speedway's going to be more than Sundays by October. You don't see it yet. I'm not grading it. I'm just the one who said it first."
//   and "Carmel only. Bloomington isn't Carmel." The after-pulse: 94.
// c6 s5e07c6_six (sign | ask | pulse) -> s5e7Six; sets s5HannahCard, s5HannahEight. hannah +1 guarded (cap 25).
// E6 read (§1.5 #10; real save: s5e6Map 'truck'): the packed-car line per s5e6Map (same | truck | quiet). truck pays E6's
//   "It was the right question. It wasn't the question." in his interior only (she does not re-say it).
// c7 s5e07c7_goodbye (door | car | short) -> s5HannahGoodbye. Her hand flat on his sternum in all; no kiss that tries to be a scene.
// NEVER: "the north" explained; Caroline; a promise about Bloomington; the S6 break of the Carmel rule foreshadowed in words.
// Flags: s5e7Six, s5HannahCard, s5HannahEight, s5HannahGoodbye.
PART('me_eight', {
  title: "Me: 8.",
  location: "Noblesville · the Reyes basement, then the drive",
  time: 'Tue Aug 17, 2010 · 6:10 AM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "She was up first. She was always up first. When he opened his eyes the light was coming in gray through the window wells, and she was sitting on the end of the treadmill in his crew shirt from the truck, the one that never quite came clean, with her bare feet on the belt and two mugs of coffee on the carpet beside her that did not match. One said *NOBLESVILLE MILLERS*. The other had a cartoon of a tooth on it, from her father’s pharmacy." },
    { t: 'p', text: "The card was out of the mirror. She had it on her knee, and a pen." },
    { t: 'p', text: "“Ninety-four,” Hannah said. “After. Last night. You’re paid up.”" },
    { t: 'p', text: "He sat up on the sectional. She handed him the tooth mug across the gap and kept the Millers for herself." },
    { t: 'p', text: "“Okay,” she said. “It’s August.”" },
    { t: 'p', text: "She turned the card round so that he could read it, though he had been reading it from across rooms all summer. *me: 6.*" },
    { t: 'p', text: "“It was never about you,” she said. “You thought it was a grade. It wasn’t a grade for you. It was my number. I take one on myself sometimes, the way I take one on a patient. One to ten, how are you. Not how you look. How you are.” She tapped the six with the pen. “I wrote it in March. It was still true in May, when you asked.”" },
    { t: 'p', text: "He did not say anything. He held the mug." },
    { t: 'p', text: "“A six isn’t hurting. I want that clear. A six is up, and dressed, and running at six, and fine at work. A six is also not well.” She looked at the card and not at him. “A six was a girl who liked a boy she’d already lost once, and was watching her own hands so she wouldn’t do it again. Every day. Like you watch a patient who says he’s fine.” She turned the pen over. “That’s why any number but six was fine to send me in the morning. You could send me a zero. You could send me a one, you sent me a lot of ones. But a six from you would have meant you were where I was. And I didn’t want company in it.”" },
    { t: 'p', text: "“You said six to me once. On a bench.”" },
    { t: 'p', text: "“In March. And I took it, because I was one too, and I wasn’t going to tell you on a bench.” She almost smiled. “The morning after you asked, I told you mine wasn’t six either. That was me trying it on. A week later I said seven and told you don’t ask. I was still trying it on. I wasn’t sure it’d hold.”" },
    { t: 'p', text: "She turned the card over and wrote on the back of it, with the card flat on her knee, in her small blue ballpoint, not fast. Then she got up and put it back in the corner of the mirror, face out, at her own eye height, where she would see it every time she ran." },
    { t: 'p', text: "*me: 8.*" },
    { t: 'p', text: "“The eight is: I’m not afraid of it anymore,” Hannah said. “That’s all an eight is.”" },
    { t: 'choice', id: 's5e07c6_six', style: 'dialogue', prompt: "*She has told him what the six was, and written the eight.*", options: [
      { tag: 'Sign', text: "“Countersigned.”",
        fx: { flag: { s5e7Six: 'sign', s5HannahCard: true, s5HannahEight: true }, log: "Tue Aug 17, the morning after the last Carmel Monday. Hannah told me what the six was and wrote an eight. I countersigned it." },
        blocks: [
          { t: 'p', text: "“Countersigned,” Wes said." },
          { t: 'p', text: "She turned round from the mirror. It was her word. He had never once said it back to her, and he did not say it now as a joke. She looked at him the way she had looked at him over a lot of filed things this summer, and then she nodded, once, as if a second signature had gone where it belonged on a form. “Okay,” Hannah said. “That’s the only time you get to use that.”" }
        ] },
      { tag: 'Ask', text: "“What’s the eight made of?”",
        fx: { flag: { s5e7Six: 'ask', s5HannahCard: true, s5HannahEight: true }, log: "Tue Aug 17, the morning after the last Carmel Monday. Hannah told me what the six was and wrote an eight. I asked what the eight was made of." },
        blocks: [
          { t: 'p', text: "“What’s the eight made of?”" },
          { t: 'p', text: "She thought about it properly. “A summer,” she said. “Every Monday since May I watched my hands, and they were fine. A rig. Eleven times somebody called me kid, and then a cake. You, telling me everything, every time, before I had to ask.” She shrugged. “You can’t be afraid of a thing you get told the whole of. It turns out. That’s most of it. The other two points I’m keeping.”" }
        ] },
      { tag: 'Pulse', text: "Take her wrist and count.",
        fx: { flag: { s5e7Six: 'pulse', s5HannahCard: true, s5HannahEight: true }, log: "Tue Aug 17, the morning after the last Carmel Monday. Hannah told me what the six was and wrote an eight. I took her pulse." },
        blocks: [
          { t: 'p', text: "He put the mug down and held out his hand, palm up, the way she always did. She looked at it. Then she came and put her wrist in it." },
          { t: 'p', text: "He found the place with two fingers and watched the Hamilton for fifteen seconds and did the arithmetic. “Sixty-two.”" },
          { t: 'p', text: "“Fifty-eight. You’re four high. You’re always four high, you count the one you start on.” She did not take her wrist back right away. “But it’s the right kind of number. I’ll take it.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['hannah.bond'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'hannah.bond': 1 } } } ] },
    { t: 'p', text: "She sat back down on the treadmill and picked up her coffee, and blew on it, though it was not hot any more. Then she said the other thing, in the same voice, as if it were the next line on the same chart." },
    { t: 'p', text: "“Speedway’s going to be more than Sundays by October. You don’t see it yet. I’m not grading it. I’m just the one who said it first.”" },
    { t: 'p', text: "He started to answer and found he did not have anything to answer with. She had not asked him a question. She drank her coffee and let him not have anything." },
    { t: 'p', text: "He tried to see it. He went back to Saturday, to the fence and the gravel and a girl rattling the ice in a paper cup, to a thumb held up by itself, to a wheel going all the way round before one word. He looked at all of it as hard as he could and what he saw was a good day at a fair, and a rule he had meant, and a roof. That was all he could find. Hannah had been handed the same things across a basement in his own words, and she had found October in them. He did not think she was wrong. He had known her since he was fifteen, and he had not once known her to call a number she had not taken herself." },
    { t: 'p', text: "“Carmel only,” Hannah said. “Bloomington isn’t Carmel.”" },
    { t: 'p', text: "She said it kindly. She did not explain it, and he did not need it explained. It was the rule she had made in January and made again on his front step in May, with a town in it, and now it had a date in it as well. She was not taking anything away. She was reading him the map." },
    // E6 read (§1.5 #10): her line about the packed car, per s5e6Map (same | truck | quiet).
    { t: 'if', cond: "f.s5e6Map === 'truck'", then: [
      { t: 'p', text: "She looked at the one flat box still against the wall. “I didn’t need the truck,” she said. “My dad’s carrying a box down a hall Saturday. He’s been practicing on the stairs.”" },
      { t: 'p', text: "Two weeks ago, with her feet in his lap, she had told him it was the right question and it was not the question. He had not asked her then which one was. He thought he had just been given the answer to it anyway, off a map, in four words, and that she had waited until he could hear it without his having to ask." }
    ], else: [
      { t: 'if', cond: "f.s5e6Map === 'quiet'", then: [
        { t: 'p', text: "She did not say anything about the car. She got up and took the tape gun off the stairs, and built the last flat box on the carpet in four strokes, the tape shrieking off the roll, and set it by the door." }
      ], else: [
        { t: 'p', text: "She looked at the one flat box still against the wall. “Same weekend, you said,” she said. “You’re a day behind. I go Saturday. You go Sunday. I’ll have the good dryer by the time you’ve found your sheets.”" }
      ] }
    ] },
    { t: 'p', text: "At twenty to seven she said “Pour,” and he got dressed. She watched him lace his boots, as she always had, with great interest." },
    { t: 'choice', id: 's5e07c7_goodbye', style: 'action', prompt: "*The side door. Tuesday, 6:50 AM.*", options: [
      { tag: 'Door', text: "Say it at the door.",
        fx: { flag: { s5HannahGoodbye: 'door' }, log: "Tue Aug 17. Hannah's side door, the last Carmel morning. I said it at the door." },
        blocks: [
          { t: 'p', text: "At the side door he stopped with the box that propped it against his heel and turned round. The lake was gray and flat beyond the yard. “Hannah.”" },
          { t: 'p', text: "“Wes.”" },
          { t: 'p', text: "“Thanks for the summer.”" },
          { t: 'p', text: "“You’re welcome for the summer.” She put her hand flat on his sternum, for one second, the way she checked that a monitor lead had taken, and took it away. “Go pour something.”" }
        ] },
      { tag: 'The boxes', text: "Carry the boxes out to her car and say it there.",
        fx: { flag: { s5HannahGoodbye: 'car' }, log: "Tue Aug 17. Hannah's last Carmel morning. I carried her boxes out to the Camry and said it there." },
        blocks: [
          { t: 'p', text: "He picked up *BOOKS — HEAVY* without asking and carried it up the side steps and across the gravel to the Camry, and she came after him barefoot in his shirt with the trunk key and did not tell him to lift with his legs. He put it in the trunk. It went in square." },
          { t: 'p', text: "“Thanks for the summer,” he said, over the open trunk." },
          { t: 'p', text: "“You’re welcome for the summer.” She put her hand flat on his sternum, for one second, the way she checked that a monitor lead had taken, and took it away. “Go pour something.” She shut the trunk." }
        ] },
      { tag: 'Short', text: "“See you, Reyes.” And go to work.",
        fx: { flag: { s5HannahGoodbye: 'short' }, log: "Tue Aug 17. Hannah's last Carmel morning. I said See you, Reyes, and went to work." },
        blocks: [
          { t: 'p', text: "At the side door he turned round. “See you, Reyes.”" },
          { t: 'p', text: "“See you, Reyes,” she said back, which made no sense, and it made her laugh. She put her hand flat on his sternum, for one second, the way she checked that a monitor lead had taken, and took it away. “Go pour something.”" }
        ] }
    ] },
    { t: 'p', text: "Nobody said goodbye. It was not the word for it. He backed the Accord out past the Camry, whose trunk was already open for Saturday, and in the mirror she was standing in the side door in his shirt with her coffee, not waving, the way you stand in a door when you will be in the same town in a week." },
    { t: 'p', text: "He was at the slab by quarter past seven, with the sun just over the trees, and Beto said “Doc,” and handed him a float, and did not ask him anything." }
  ],
  next: 'one_count'
});
