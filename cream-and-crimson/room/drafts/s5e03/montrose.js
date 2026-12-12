// S5E03 montrose — "That Doesn't Count" — TIER-1 (Wes/Caroline). Sun Jun 13, 2010, 5:20–7:05 AM CDT. Montrose Harbor, the rocks; the lot.
// Visit #1's peak (bible 4.1A #1). Heat 4, non-sexual. Caroline EXTERIOR ONLY.
// USER BEAT (Q7): REID'S DINNER, OWNED. Three short openings keyed on s5e3Rounds (reid | plate | pause); then fixed: she does not
// apologize for Reid; "a couple of girls" was worse than she expected; she has no right to say so; she says so anyway. HIS ANSWER
// (user): he was trying to avoid exactly that; a number so Reid would not ask the next four questions; her rule, used in front of her.
// No apology for the girls; no names; she does not ask. The rule stands (trust +1; s5RocksOwned).
// "Say the middle part again." (S5E01 c6, canon 'middle') returned once; then HERS, VERBATIM: "I want to. You ought to know it isn't
// only you." c12 s5e03c12_after ("I know." | nothing | "Caroline."). She moves to his block: shoulder, her hand over his (touch 22; one
// line keyed on c8); he pushes her hair out of her mouth (touch 23), her breath stops, she laughs. No kiss; nobody says why not.
// THE BYLINE, to the face: The Lakefront Weekly; Marisol Tran; a P.O. box in the Loop; $150; Friday's crowd, filed Monday, runs
// Thursday; E. READE (E for Eleanor; "a woman who lived in Read"). Nobody else knows. The car: her mouth at the corner of his jaw
// (touch 24). "That doesn't count." / "Doesn't count." "Wes" once, at the car, her last word to him in person this episode.
// NEVER: a kiss on the mouth; "Not yet."; an apology for Reid; names; her interior; a promise; "I love you"; a hug; the forehead.
// Flags: s5RocksOwned, s5MiddlePart, s5ReadeKnown, s5DoesntCount, s5e3After. fx: caroline.trust +1, bond +1, tension +1; wes.want +1.
PART('montrose', {
  title: "That Doesn’t Count",
  location: "Chicago · Montrose Harbor, the rocks",
  time: 'Sun Jun 13, 2010 · 5:20 AM CDT',
  pov: 'wes',
  heat: 4,
  blocks: [
    { t: 'p', text: "The Saab was already in the harbor lot, three spaces down from where he put the Accord. Its hood was warm. He had his bag in the trunk and two coffees from a gas station on Irving Park, and he carried them out past the boats, across the grass, to where the land stopped." },
    { t: 'p', text: "The rocks went down to the lake in steps, big squared blocks of limestone, pale, each one the size of a kitchen table. The sky was gray going to pink along the water, and the sun was a bright place in it that had not quite come clear. The wind was straight off the lake and it was cold. Away to the south the whole skyline stood up out of the haze with its lights still on, and nobody in it awake." },
    { t: 'p', text: "She was there first. She sat on a block two steps down, in a cardigan, with her back as straight as it had been against a restaurant wall eight hours ago, and her shoes set side by side on the stone next to her. There was nobody else but a man with a fishing rod, a long way up, and a woman throwing something for a dog." },
    { t: 'p', text: "He came down and sat on the next block over, and reached across the gap, and put a coffee by her shoes. She looked at it. She did not look at him yet." },
    { t: 'if', cond: "f.s5e3Rounds === 'reid'", then: [
      { t: 'p', text: "“You said it to him very easily,” said Caroline." }
    ], else: [
      { t: 'if', cond: "f.s5e3Rounds === 'plate'", then: [
        { t: 'p', text: "“You said it to your dinner,” said Caroline." }
      ], else: [
        { t: 'p', text: "“You took a long time over it,” said Caroline. “I counted.”" }
      ] }
    ] },
    { t: 'p', text: "There was no good morning. She had driven forty minutes in the dark to say this, and she began where it began." },
    { t: 'p', text: "“I am not going to apologize for Reid. I want that understood before anything else. He was himself last night. He was kind to you, and he meant every word of it, and I will not sit on a rock and be sorry that a man was kind.”" },
    { t: 'p', text: "“I wouldn’t want you to.”" },
    { t: 'p', text: "“No. I know that you would not.” She took up the coffee and held it in both hands without drinking it. “‘A couple of girls’ was worse than I had expected.”" },
    { t: 'p', text: "She said it as she would have read him a figure. The wind was taking pieces of her hair out of the pins, one at a time." },
    { t: 'p', text: "“I had expected a fact. I have had the fact since May. I asked not to be given its particulars, and I have not been; you have been scrupulous. What I was given last night was a number. It came at a table, between the fish and the coffee, out of your mouth, and then again out of his, with laughter in it. I found that a number has a good deal in it after all. It has *a couple.*”" },
    { t: 'p', text: "He kept still." },
    { t: 'p', text: "“I have no right to say so. I told you on a bridge that I had not the standing to ask you anything, and no stomach to hear the answer. I have not acquired either since. I am the one who went home in his car.” Her voice was perfectly level. It was the cup that was not; the lid ticked against the rim. “I am saying so anyway. It appears that a person can be entirely without standing and still have a great deal to say. I thought you had better have it from me, in daylight, than hear it for a week in how I said good night.”" },
    { t: 'p', text: "The sun came clear. It laid one long red line across the water, straight at them." },
    { t: 'p', text: "“I was trying to keep that from happening,” Wes said. “That exact thing.”" },
    { t: 'p', text: "She turned her head." },
    { t: 'p', text: "“If I’d told him there was a girl. One. He’d have had four questions out before the plates were cleared. What’s her name. Where’s she from. How’d I meet her. What’s she like. And he’d have wanted a picture. He’d have got every answer out of me, because he’s good at it and he likes me, and you’d have been sitting there getting all of it.” He looked at his hands. There were wire marks on both wrists. “So I gave him a number. I figured a number didn’t have anybody in it. He couldn’t ask a number where it went to high school.”" },
    { t: 'p', text: "“No,” said Caroline, after a moment. “He could not.”" },
    { t: 'p', text: "“It was your rule. I used it right in front of you. And I heard what it sounded like while it was still coming out.” He did not say he was sorry about the girls. He was not, and she had not asked him to be, and they both would have known it for a lie. “That’s all of it. I’m not going to tell you anything else about it.”" },
    { t: 'p', text: "“I am not going to ask.”" },
    { t: 'p', text: "She drank some of the coffee at last, and looked at the cup as if it had been rude to her." },
    { t: 'p', text: "“Then the rule did precisely what it was built to do,” she said. “It kept every particular from me, at the one table in Illinois where I could not have got up and left. I have learned what it costs. That is not the same as wishing it gone.” She set the cup on the stone. “I should like it to stand.”" },
    { t: 'p', text: "“It stands.”" },
    { t: 'p', text: "“Thank you.” Something went out of her shoulders that had been in them since the fish. “That was a very good answer. I had a great many replies ready, and not one for that.”" },
    { t: 'set', fx: { stat: { 'caroline.trust': 1 }, flag: { s5RocksOwned: true } } },
    { t: 'p', text: "They sat with it. The fisherman cast. Out past the harbor mouth a sailboat was going by under an engine, with nobody on deck. He had four hours of road ahead of him and he did not want one mile of it." },
    { t: 'p', text: "“Say the middle part again,” he said." },
    { t: 'p', text: "He had said it once before, on a picnic table by a river, and she had told him then she would say it as often as he liked. He had not asked since. She did not pretend not to know which part." },
    { t: 'p', text: "“I want to be with you.” It came as promptly as a thing kept by the door. “It has not altered. You are very frugal; that is twice in a month.” She pulled the cardigan across her. “There is a part that I left out of it in May. It did not seem a thing to say to a man in his good shoes.”" },
    { t: 'p', text: "He waited. The wind had her hair nearly all the way down." },
    { t: 'p', text: "“On Friday you put your hand at my back on a staircase, and at the top you did not take it away as soon as you might have. I noticed when it went. I had my fingers in your hair for four seconds over a hat, and I know that it was four. I know quite well what you want, on a stair, and at a bar, and across a dinner table from him. You have not once hidden it from me and you have not once pressed it.” She breathed in. She was looking at the red line on the water and not at him. “I want to. You ought to know it isn’t only you.”" },
    { t: 'set', fx: { flag: { s5MiddlePart: true } } },
    { t: 'choice', id: 's5e03c12_after', style: 'dialogue', prompt: "*“I want to. You ought to know it isn’t only you.”*", options: [
      { tag: 'Plain', text: "“I know.”",
        fx: { stat: { 'wes.want': 1, 'caroline.bond': 1 }, flag: { s5e3After: 'know' }, log: "Sun Jun 13, dawn, the Montrose rocks. She told me she wants to, and that it isn’t only me. I said I know." },
        blocks: [
          { t: 'p', text: "“I know,” he said." },
          { t: 'p', text: "“You know now. A minute ago you hoped. I watched you hope it for two days, across a great many people.” The corner of her mouth moved. “It was very well done. I should not have liked to be made to say it to a man who was sure.”" }
        ] },
      { tag: 'Still', text: "Say nothing. Stay exactly where he is.",
        fx: { stat: { 'wes.want': 1, 'caroline.bond': 1 }, flag: { s5e3After: 'still' }, log: "Sun Jun 13, dawn, the Montrose rocks. She told me she wants to, and that it isn’t only me. I didn’t say anything. I didn’t move." },
        blocks: [
          { t: 'p', text: "He said nothing. He did not move toward her and he did not move off. He stayed exactly where he was, on his own block of stone, with both hands where she could see them, and let it be true out loud for as long as it wanted." },
          { t: 'p', text: "She looked round to see whether he had heard. He had. She looked a moment longer than that required." },
          { t: 'p', text: "“Yes,” said Caroline. “That is what I thought you would do with it.”" }
        ] },
      { tag: 'Her name', text: "“Caroline.”",
        fx: { stat: { 'wes.want': 1, 'caroline.bond': 1 }, flag: { s5e3After: 'caroline' }, log: "Sun Jun 13, dawn, the Montrose rocks. She told me she wants to, and that it isn’t only me. I said her name." },
        blocks: [
          { t: 'p', text: "“Caroline,” he said." },
          { t: 'p', text: "It was all he had, and it was not much above the wind. She shut her eyes for about the length of it." },
          { t: 'p', text: "“You say that so seldom,” she said. “I think that I could count them. You are not to say it again for a little. I have the drive to Lake Forest to get through.”" }
        ] }
    ] },
    { t: 'p', text: "Then she got up, in her bare feet, with the coffee, and stepped across the gap, and sat down on his block." },
    { t: 'p', text: "There was room on it for four people. She sat so that her shoulder was against his arm, all the way down to the elbow, and stayed there. She put her free hand flat on the stone beside his. The limestone was cold and gritty and had been there a hundred years. After a moment her hand moved the two inches and lay over the back of his, cold fingers, and the whole of his arm knew about it." },
    { t: 'if', cond: "f.s5e3Surge === 'hand'", then: [
      { t: 'p', text: "It was the hand he had gone and got on Washington Street. This time it had come over by itself." }
    ], else: [
      { t: 'if', cond: "f.s5e3Surge === 'arm'", then: [
        { t: 'p', text: "On Friday he had made eight inches of room for her in a crowd. Here there was half a mile of empty stone, and she had come and sat in the same eight inches." }
      ], else: [
        { t: 'p', text: "She had found him twice on Friday through other people. This time there had been nobody to come through, and she had come anyway." }
      ] }
    ] },
    { t: 'p', text: "Neither of them said anything. The wind came across them both. It took the last of her hair down and put a piece of it straight across her mouth, and she had a cup in one hand, and the other hand was on his." },
    { t: 'p', text: "He reached over with his right hand and moved it. Two fingers. He put them at the corner of her mouth and drew the hair back across her cheek, slowly, so as not to pull, and tucked it behind her ear, where it would not stay." },
    { t: 'p', text: "Her breath stopped." },
    { t: 'p', text: "He heard it stop. He was that close. It caught on the way in and simply was not there, for one second, two; her lips had come a little apart, where his fingers had been. Her eyes were on his mouth, and then they were not." },
    { t: 'p', text: "Then she laughed. It was one short breath of a laugh, at herself, with her eyes shut." },
    { t: 'p', text: "“Well,” said Caroline. “There it is. I could not have told you more plainly with a diagram.”" },
    { t: 'p', text: "She did not move away. Her face was a hand’s width from his and she left it there. He could feel her breathing now, a little quicker than the cold accounted for, and see where the sun had got into her eyelashes. They stayed that way a long time, long enough for the sailboat to go out of sight. It had everything in it that a kiss has. Neither of them said why it was not one. They both knew, and for once it did not need to be gone over." },
    { t: 'set', fx: { stat: { 'caroline.tension': 1 } } },
    { t: 'p', text: "After a while she put her head back and looked at the sky, which had gone blue while they were not attending to it." },
    { t: 'p', text: "“What shall you tell them? On Monday. The man with the reel, and the one who says *Son.*”" },
    { t: 'p', text: "“That I saw a bus.”" },
    { t: 'p', text: "“You saw a great deal more than a bus. You saw a street, and a draw, and four Brians’ worth of dinner.” Her shoulder moved against his arm; she was laughing again, without any noise. “Tell them you were found. I should like that to get about in Hamilton County.”" },
    { t: 'p', text: "“Three weeks,” he said. “The napkin says Carmel.”" },
    { t: 'p', text: "“I have been practicing. I am told that one sits on things that are low to the ground.” She patted the limestone with the hand that was not on his. “This is the nearest I have come. I think that I show promise.”" },
    { t: 'p', text: "“You’re a natural.”" },
    { t: 'p', text: "“I am nothing of the kind. But I mean to be good at it by the Fourth.”" },
    { t: 'p', text: "At half past six she picked up her shoes." },
    { t: 'p', text: "They walked back along the top of the rocks, with the lake on the left. She carried the shoes in one hand, by the heels. She had not put her hair up again." },
    { t: 'p', text: "“I owe you a thing to the face,” she said. “I said so, and this is the face. You saw a notebook on Friday.”" },
    { t: 'p', text: "“I saw you had one.”" },
    { t: 'p', text: "“There is a newspaper. It is called *The Lakefront Weekly,* and it is given away free in doorways, and I do not suppose you have ever seen it. It has an editor named Marisol Tran. She has never met me. She sends a check to a post-office box in the Loop. The check is for a hundred and fifty dollars.” She stepped over a crack. “The first piece is the crowd on Friday. I wrote it on Friday night. I file it tomorrow and it runs on Thursday.”" },
    { t: 'p', text: "“The crowd. Not the buses.”" },
    { t: 'p', text: "“Nobody needs to be told about the buses.”" },
    { t: 'p', text: "“Does she know how old you are?”" },
    { t: 'p', text: "“She knows that I am punctual and that I can spell. I have not troubled her with the rest.”" },
    { t: 'p', text: "He thought of a man in a Hossa sweater with his mouth open, and three friends looking the other way. “Whose name’s on it?”" },
    { t: 'p', text: "“E. Reade. With an *e* on the end.” She spelled it. “The E is for Eleanor. They will think it is a woman named Reade. It is a woman who lived in Read.”" },
    { t: 'p', text: "He stopped walking. She went on two steps and stopped too, and turned round, with the shoes." },
    { t: 'p', text: "“Nobody else knows. Not Reid. Not my mother. Not Ruth Ann. Not Pohl, who would be insufferable. There is an editor who has a box number, and there is you.” The wind blew her hair across her face again, and this time she dealt with it herself. “It is the first money I have ever had that nobody arranged. I should like you to keep it for me.”" },
    { t: 'p', text: "“I’ll keep it.”" },
    { t: 'p', text: "“Yes,” said Caroline. “I know. That is why it is you.”" },
    { t: 'set', fx: { flag: { s5ReadeKnown: true } } },
    { t: 'p', text: "The lot had six cars in it now. He opened the driver’s door of the Accord, and she came and stood inside the angle of it with him, between the door and the seat, where there was not room for two people to stand any way but close." },
    { t: 'p', text: "She had her shoes on. It made her taller by an inch. She looked at the hat on the passenger seat, and at his shirt, and up." },
    { t: 'p', text: "Her face came up toward his. He saw what it meant to do. It was going to his cheek, as a person’s does in a parking lot at seven in the morning, in front of a woman with a dog. He turned his head a little to meet it. So it did not land where it had been sent. Her mouth came down at the corner of his jaw, under the ear, and stayed there for one second, warm, in all that wind." },
    { t: 'p', text: "Then she stepped back the half step the door allowed. She was very level. There was color in her face up to the eyes." },
    { t: 'p', text: "“That doesn’t count,” said Caroline." },
    { t: 'p', text: "“Doesn’t count.”" },
    { t: 'p', text: "She was smiling. She had not arranged it; it had got out. He found that he was too, and that neither of them was going to do a thing about it. She had said in May that they were finished pretending in private. He had not known that it would look like this, two people grinning at each other over a car door about something that had not happened." },
    { t: 'set', fx: { flag: { s5DoesntCount: true } } },
    { t: 'p', text: "“Drive carefully,” she said. “Wear the hat. You are still pink on the one side.” She put her hand on the top of the door, and took it off again. “Wes.”" },
    { t: 'p', text: "That was all of it. She did not hug him. She walked the three spaces to the Saab with her hair down her back, and stood beside it, and did not get in." },
    { t: 'p', text: "He started the car. He put the hat on. She was still standing in the lot in his mirror when he turned out onto the drive, getting smaller, with one hand up to keep the hair out of her eyes. The place under his ear was warm as far as Indiana." }
  ],
  next: 'remington'
});
