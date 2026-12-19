// S6E13 one_sixty_one — "One Sixty-One" — TIER-1 (Group A). sc 3, target ~700 on any path.
// MON Nov 8, 2010, 9:10-9:24 PM. Lambda Nu, third floor front. CALL #161 (hers; fourteen minutes).
// Caroline EXTERIOR ONLY (a voice on a telephone), NO CONTRACTIONS. The vow is NOT repeated (she has not asked yet); Saturday is not mentioned by
//   either; what she intends to say is not said; one word from Sunday's text is not used. One plain true sentence, hers, unprompted (beat 4).
// m3 s6e13m3_desk (iced | earned) -> s6e13Desk. Effects: s6Call161, s6CarolineKnowsDani, calls.count +1 (-> 161).
PART('one_sixty_one', {
  title: "One Sixty-One",
  location: "Lambda Nu · third floor front",
  time: 'Mon Nov 8, 2010 · 9:10 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He was in dry jeans. The wet pair was over the radiator, and had gone stiff there, and the room smelled like the inside of a Starbucks. The oxford was down the hall in the bathroom sink, under cold water. Dani had told him cold water, tonight, before it set, and not in with towels." },
    { t: 'p', text: "On the way up he had passed Dell’s board on its nail outside the kitchen. ***DAYS SINCE KINCAID LEFT THE HOUSE AT SPEED: 7***. He had left Kirkwood at a walk, dripping, and the streak stood." },
    { t: 'p', text: "The Hamilton was not due for fifty minutes. Brutus was on the desk under a ruler, where he had been since Friday. Wes was on the bed, looking at him from there, when the phone went." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'caroline', text: "CORRECTIONS DESK · incoming call", time: 'Mon 9:10 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, flag: { s6Call161: true } } },
    { t: 'p', text: "It was the hundred and sixty-first. He could hear a stairwell around her, the hard close sound of one, and a door shutting somewhere below it." },
    { t: 'p', text: "“The Desk has a report,” Caroline said. It was the Desk’s voice, at its usual height. There was something under it that had not been there last week. He thought that it sounded like a person who was trying not to hum. “The collar was observed on Jordan at a quarter past eleven and found adequate. I am told that it did not survive the afternoon.”" },
    { t: 'p', text: "“Who told you?”" },
    { t: 'p', text: "“Reid. He had it from a Zeta who was in the line. It reached him inside the hour, and he brought it to dinner like a man carrying a cake.”" },
    { t: 'p', text: "“Dani poured a coffee on me.”" },
    { t: 'p', text: "“Was it hot?”" },
    { t: 'choice', id: 's6e13m3_desk', style: 'dialogue', prompt: "The Desk wants one fact. It has asked for the right one.", options: [
      { tag: 'Dry', text: "“Iced. She planned it.”",
        fx: { flag: { s6e13Desk: 'iced' }, log: "Mon Nov 8, call #161. She asked whether Dani's coffee was hot. I said iced, and that Dani had planned it." },
        blocks: [
          { t: 'p', text: "“Iced,” he said. “She planned it. She bought it somewhere else and carried it in.”" },
          { t: 'p', text: "“She brought her own.” He heard her set that down and look at it. “That is a person who did not wish to be kept waiting at a counter.”" }
        ] },
      { tag: 'Own it', text: "“Iced. I had it coming.”",
        fx: { flag: { s6e13Desk: 'earned' }, log: "Mon Nov 8, call #161. She asked whether Dani's coffee was hot. I said iced, and that I had it coming." },
        blocks: [
          { t: 'p', text: "“Iced,” he said. “I had it coming.”" },
          { t: 'p', text: "“I did not ask what you had coming. I asked the temperature.” But she had heard the other part. He could tell, because she let a second go by before she went on." }
        ] }
    ] },
    { t: 'p', text: "“Then she is fond of you,” Caroline said. “I have always thought so.”" },
    { t: 'p', text: "He sat up and put his feet on the floor. They had a way of doing this part now. He gave it to her in order, and he did not dress any of it." },
    { t: 'p', text: "“She didn’t buy the friendly story,” he said. “She didn’t need the story. She looked at my face for about four seconds. She said I got dumped yesterday and I look fed. She said there’s one person who puts that look on me.” He rubbed his knee, which was still cold. “I didn’t confirm anything. She didn’t ask me to. She said she wasn’t asking. She said she was telling me she’s not stupid.”" },
    { t: 'p', text: "The stairwell was quiet for a moment." },
    { t: 'p', text: "“Miss Castellano could always count,” Caroline said. The Desk had mostly gone out of it. “I should not like her to be made to carry anything. Did you hand her anything to carry?”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Good.”" },
    { t: 'set', fx: { flag: { s6CarolineKnowsDani: true } } },
    { t: 'p', text: "He thought that was the end of the item. It was not. She breathed in, and what she said next he had not asked for." },
    { t: 'p', text: "“I have been in a better temper today than this house has seen from me since August,” Caroline said, “and two people remarked on it at lunch. I mention it so that you know yours is not the only face giving evidence.”" },
    { t: 'p', text: "He grinned at the radiator. There was nobody to see it, and it was a relief not to have to do anything about it." },
    { t: 'p', text: "“What did you tell them?”" },
    { t: 'p', text: "“That I had slept. It is true. It is simply not the reason.” A page turned on her end, or she wanted him to think that one had. “Tomorrow I am on the desk until the paper is put to bed. Mr. Zhou has applied to be furniture again. I should like you to be furniture as well.”" },
    { t: 'p', text: "“I can be furniture.”" },
    { t: 'p', text: "She did not answer that at once. The pause went on, and it was not the Desk’s. The Desk did not pause. The Desk had its next sentence before it finished the one it was on." },
    { t: 'p', text: "“There is something that I intend to say to you,” Caroline said, “and I am not saying it on a telephone.”" },
    { t: 'p', text: "A week ago that sentence would have sent him down two flights and out the front door. He waited for his stomach to go, and it did not. Her voice had no trouble in it. It sounded like a person holding a thing behind her back." },
    { t: 'p', text: "“Okay,” he said." },
    { t: 'p', text: "“Wind your watch, Kincaid.”" },
    { t: 'p', text: "She hung up first. The screen said fourteen minutes. He stayed where he was, with the phone in his hand and the grin still on, until Juice shouted up the stairwell that Tanner was leaving for the mall with or without him." }
  ],
  next: 'dry_jeans'
});
