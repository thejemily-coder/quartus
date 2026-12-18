// S6E10 mine — "Mine" — COLD OPEN (sc 1; Group C; target ~1,100).
// MON Oct 25, 2010, 7:35 - 8:40 AM. Cutaway: Kappa Rho, the kitchen (exterior; Caroline no contractions; NO LYRIC; Caroline never disdains Natalie;
//   Bernie does not say "Huh." (held for the stinger)). Then Lambda Nu, the kitchen: Speak Now from Gabe's laptop; Sully 255 (m1 s6e10m1_sully say | slide
//   -> s6e10Sully); Lincoln's ranking (pledge, pouring); c1 s6e10c1_speaknow (bridge | never | numbers) -> s6SpeakNow; Lincoln writes it in the pledge book
//   with a footnote on every option. Teo: the pie plate ("A plate that came with something in it goes back with something in it."; s6PiePlate = washed:
//   "You washed it. Good. Now it's a kitchen problem."); he decides what by Wednesday (REV-2: unchanged). Button: the Hamilton at twenty to nine; Gabe's
//   radar tab (the storm Tuesday); nobody has heard anything about Collins; neither has he.
// Speak Now released Mon Oct 25, 2010 (14 tracks standard; "Mine" track 1, "Sparks Fly" track 2). No sales figure on the page.
PART('mine', {
  title: "Mine",
  location: "Kappa Rho · the kitchen; Lambda Nu · the kitchen",
  time: 'Mon Oct 25, 2010 · 7:35 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "CUTAWAY · 7:35 AM · Kappa Rho, the kitchen" },
    { t: 'p', text: "The album had come out at midnight, and by half past seven in the morning three women in the Kappa Rho kitchen knew all of it." },
    { t: 'p', text: "Natalie Weller had her pink BlackBerry flat on the counter beside the toaster, playing the first song through its own small speaker, which made it sound like a song being sung in the next room by somebody very sure of herself. Natalie was singing along. So were two sophomores in house sweatpants. They had the words, and they had gestures for the words, and when the song turned a corner all three of them turned it together, with a hand out toward the toaster as though the toaster had done something to them that they had decided to forgive." },
    { t: 'p', text: "The toaster sent up two pieces of rye. One of the sophomores caught them, mid-line, without missing a word." },
    { t: 'p', text: "Caroline Whitlock sat at the end of the counter with the *Indiana Daily Student* folded to the second section and half a grapefruit in a bowl. She was dressed for the day, which at this hour in this house made her a kind of weather. She ate the grapefruit with a spoon that had teeth on it, one section at a time, and turned a page." },
    { t: 'p', text: "Kasia Kowalczyk leaned in the doorway to the back hall with a mug in both hands and her ring in. She had come down for coffee and stayed for the toaster. She watched the three of them the way a person watches a fountain in a mall: without judgment, and without moving closer." },
    { t: 'p', text: "Bernie Travers was at the table reading the back of a cereal box. She read the entire panel, the nutrition facts and a word search for children, with her lips pressed together. She said nothing about any of it." },
    { t: 'p', text: "The song ended. Natalie hit the button for the next one and then didn’t. She looked down the counter, kindly, the way a person checks on someone at a party who is standing near the wall." },
    { t: 'p', text: "“You don’t know it,” she said. It was not an accusation. It was nearly sympathy." },
    { t: 'p', text: "Caroline turned the page back over and folded it flat. “I know that it is about a boy,” she said. “I am inferring the rest.”" },
    { t: 'p', text: "Natalie laughed, surprised, and pointed at her with a piece of rye as if to say *exactly*, and hit play." },
    { t: 'p', text: "Caroline went back to the grapefruit. She did not hum. Her foot, under the counter, did not keep time with anything. When the chorus came around the second time, Kasia looked from the toaster to the end of the counter and back, and drank her coffee." },
    { t: 'card', kind: 'time', text: "8:02 AM · Lambda Nu, the kitchen" },
    { t: 'p', text: "It was the same album. It was coming out of Gabe’s laptop on the counter, at a volume Gabe considered academic, between the coffee maker and the bread. Gabe was reading a review of it on the other half of the screen and nodding, as if the review had raised a point." },
    { t: 'p', text: "Teo was at the stove. He had not put on music in that kitchen since August, and he had not taken any off, and he let it play the way he let a radiator knock." },
    { t: 'p', text: "Sully came down the back stairs in Tack’s blue cap and slid the Razr across the table before he sat. ***255.***" },
    { t: 'choice', id: 's6e10m1_sully', style: 'action', prompt: "The Razr, face up, on the table between the salt and your eggs.", options: [
      { tag: 'Say it', text: "Say the number back.",
        fx: { flag: { s6e10Sully: 'say' }, log: "Mon Oct 25, breakfast. Sully slid his phone over: 255. I said it back to him." },
        blocks: [
          { t: 'p', text: "“Two fifty-five,” Wes said." },
          { t: 'p', text: "“Two fifty-five, Carmel.” Sully took the phone back and took a piece of his toast, which by now was simply the rate." }
        ] },
      { tag: 'Slide it', text: "Slide it back with your thumb on the number.",
        fx: { flag: { s6e10Sully: 'slide' }, log: "Mon Oct 25, breakfast. Sully slid his phone over: 255. I slid it back with my thumb on the number." },
        blocks: [
          { t: 'p', text: "Wes put his thumb on the screen, square on the number, and slid it back across the table the way it had come, without lifting it, so that it arrived with the thumb still there. Sully looked at the thumb for a second. Then he picked up the phone and put it in his shirt pocket and buttoned the pocket, which was not a thing Sully did." }
        ] }
    ] },
    { t: 'p', text: "Lincoln came down the table with the coffee pot, because it was Monday and the pledges poured. He filled Wes’s mug to a quarter inch from the rim, which was his standard, and then did not move on." },
    { t: 'p', text: "“I have listened to all fourteen tracks,” he said, “since midnight. For sampling purposes.”" },
    { t: 'p', text: "“You slept?”" },
    { t: 'p', text: "“Between eleven and twelve. It was a strong sample.” He set the pot down on a folded towel and took a folded sheet of paper out of his shirt pocket. On it was a ranked list, one to fourteen, in pencil, with two erasures. “I have a ranking. I am collecting opinions from the house in order to see whether my ranking is a ranking or only a preference. I do not have yours.”" },
    { t: 'p', text: "Down the table Dell said, without looking up, “Put me down for track eleven, and don’t ask me why, it’s personal.” Lincoln wrote it down." },
    { t: 'choice', id: 's6e10c1_speaknow', style: 'dialogue', prompt: "Lincoln, pencil up, waiting for a data point. *Speak Now* came out eight hours ago.", options: [
      { tag: 'Sincere', text: "“The bridge on track two is the best thing on it.”",
        fx: { flag: { s6SpeakNow: 'bridge' }, log: "Mon Oct 25, breakfast. Speak Now came out. Lincoln wanted my opinion. I told him the bridge on track two is the best thing on it." },
        blocks: [
          { t: 'p', text: "“The bridge on track two,” Wes said. “It’s the best thing on it.”" },
          { t: 'p', text: "The table turned to look at him. Juice put his fork down." },
          { t: 'p', text: "“It came on while I was on the stairs,” Wes said. “Second flight. It’s a good bridge.” He drank his coffee. That was all he had, and he did not pretend it was more." },
          { t: 'p', text: "Lincoln wrote it down with care. Then he wrote something below it, smaller. Wes could read it upside down. ***¹ The informant heard one track, on a staircase. Weighted accordingly.***" }
        ] },
      { tag: 'Dry', text: "“I haven’t heard it and I already know every word.”",
        fx: { flag: { s6SpeakNow: 'never' }, log: "Mon Oct 25, breakfast. Speak Now came out. Lincoln wanted my opinion. I told him I haven't heard it and I already know every word." },
        blocks: [
          { t: 'p', text: "“I haven’t heard it,” Wes said, “and I already know every word.”" },
          { t: 'p', text: "Gabe, at the laptop, without turning: “That’s the whole marketing strategy. You just described it.”" },
          { t: 'p', text: "Lincoln wrote it down. Then he wrote a footnote under it, smaller. Wes could read it upside down. ***¹ Not a ranking. Admissible as a finding.***" }
        ] },
      { tag: 'Numbers', text: "“Ask me what it sold. That I’ll have an opinion on.”",
        fx: { flag: { s6SpeakNow: 'numbers' }, log: "Mon Oct 25, breakfast. Speak Now came out. Lincoln wanted my opinion. I told him to ask me what it sold." },
        blocks: [
          { t: 'p', text: "“Ask me what it sold,” Wes said. “That I’ll have an opinion on.”" },
          { t: 'p', text: "Lincoln’s face did something he would not have admitted to. “The figures are not in until next week,” he said. “I will bring them to you. I will have a projection by Wednesday.” He wrote it down, and then a footnote, smaller, upside down from where Wes sat: ***¹ Abstained from music. Voted on the market.***" }
        ] }
    ] },
    { t: 'p', text: "Lincoln refolded the list along its original creases and put it back in his shirt pocket behind the pencil, and took the pot on down the table." },
    { t: 'p', text: "Teo put eggs in front of Wes and did not leave." },
    { t: 'p', text: "“The plate,” he said." },
    { t: 'p', text: "Wes knew which plate. It had been on his desk upstairs since last night, beside the Sheaffer: heavy glass, older than either of them, the color of water in a bathtub. Nana Lou’s mother’s plate. It had come down 37 on the floor of Piper’s car, under a sugar cream pie that had not lasted the evening." },
    { t: 'p', text: "“It’s been on your desk since you walked in with it,” Teo said. “A plate that came with something in it goes back with something in it.”" },
    { t: 'if', cond: "f.s6PiePlate === 'washed'", then: [
      { t: 'p', text: "“I washed it,” Wes said. “By hand. I told her I would.”" },
      { t: 'p', text: "“You washed it. Good.” Teo wiped the fork on the towel over his shoulder. “Now it’s a kitchen problem.”" }
    ], else: [
      { t: 'p', text: "“I know,” Wes said. “I said so. I just don’t know what goes in it.”" },
      { t: 'p', text: "“That’s why you tell me.” Teo wiped the fork on the towel over his shoulder. “It’s a kitchen problem.”" }
    ] },
    { t: 'p', text: "“It was a sugar cream pie, Teo. From a woman in Speedway. On her mother’s plate.”" },
    { t: 'p', text: "“I know what it was. I had a piece. I had two pieces.” Teo looked at the middle distance, where the pie was. “You don’t send back a better pie. That’s an insult. You don’t send back a worse pie. That’s also an insult. You send back something else.” He turned back to the stove. “I’ll know by Wednesday.”" },
    { t: 'p', text: "Gabe had the radar open in another tab, because Gabe had the radar open every morning in another tab, and he flicked over to it while the next song loaded. There was a long green and yellow band of something out west of the state, with a red edge on it like a cut. “Tuesday,” Gabe said. “Wind. It says high wind. I don’t know what it means by high.” He flicked back to the review." },
    { t: 'p', text: "The Hamilton said twenty to nine. Wes ate his eggs. There were two parties on the week, one Friday and one Saturday, and a show on Wednesday, and a Thursday, and a girlfriend who had a production cut due, and a plate on his desk." },
    { t: 'p', text: "Nobody in the kitchen had heard anything about Collins. Neither had he." }
  ],
  next: 'either'
});
