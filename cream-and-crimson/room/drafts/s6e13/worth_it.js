// S6E13 worth_it — "Worth It" — TIER-1 (Group A; DECISIONS S6E13-1). sc 5, target ~900 on the canon path.
// TUE Nov 9, 2010, 12:50-1:40 AM. Lambda Nu, third floor front. Wes alone; the scene where he has room.
// Every quotation of hers is EXACT from the S6E12 page (too_pleased); he does not improve them, and he uses no word of hers he did not hear.
// No fantasy of the first night; no "love"; no number of days; Reid's bed not named; no self-pity. One honest sentence on the cost.
// Reads s6WorthTheWait (know | wait | grin): a separate paragraph per answer (canon: know). Effect: s6TurnsItOver.
PART('worth_it', {
  title: "Worth It",
  location: "Lambda Nu · third floor front",
  time: 'Tue Nov 9, 2010 · 12:50 AM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "By ten to one the house had been at war for half an hour. It came up the stairwell from the TV room: gunfire, a helicopter, and Juice explaining to Naveen exactly where he had been standing. Wes had shut his door on it. The door had helped a little." },
    { t: 'p', text: "He lay on his back in the dark, on top of the blanket, in his clothes. The Hamilton was wound. The phone was face down on the desk. Nobody was owed anything until morning." },
    { t: 'p', text: "He had not had room before tonight. Saturday had gone straight into Sunday, and Sunday had been Piper with two coffees, and a parked Saab, and Reid on the phone from the road, and then the call. Monday had been a coffee down his shirt and a sidewalk at a mall. What Caroline had said on this bed had been under all of it, like a letter in an inside pocket. He had known that it was there. He had not taken it out." },
    { t: 'p', text: "He took it out now. He went through it in the order that she had said it, slowly, and he did not let himself fix a word." },
    { t: 'p', text: "“I should very much like for both of us to be naked.”" },
    { t: 'p', text: "She had been sitting on his thighs with both hands flat on his chest and the lamp behind her. He had mostly heard that one with his body. He heard the grammar now. *Should like* was what she said about things that she had already decided. She had not said that she would not mind, or that it might happen. She had wanted a thing, and looked at it, and reported it to his face in the conditional." },
    { t: 'p', text: "“And I know perfectly well that I would not stop anything tonight. Not one thing.”" },
    { t: 'p', text: "A person did not know that about herself by accident. She had looked down the whole length of the night, to where it went, and had seen herself there, not stopping. She had seen it clearly enough to do arithmetic on it. That meant that she had thought about where it went. He lay still and let that be as large as it was." },
    { t: 'p', text: "“I want our first time sober, Wes. I want to remember all of it, and I want you to.”" },
    { t: 'p', text: "*Our first time.* She had not said *if.* The sentence had nothing in it about whether. It was about when and how, and about remembering, which meant that she expected it to be worth the trouble of remembering. She had plans for it. They were in a head that he had never once been let inside, and they had him in them." },
    { t: 'p', text: "Downstairs somebody threw a grenade, and four men groaned." },
    { t: 'p', text: "“I promise you I am worth the wait.”" },
    { t: 'if', cond: "f.s6WorthTheWait === 'wait'", then: [
      { t: 'p', text: "He had told her that he would wait, and that he was not good at it. She had brought up the line at the Union. He turned his answer over too. It had been true in both halves, and she had laughed until she had to put her forehead on his chest. He would have said it again." }
    ], else: [
      { t: 'if', cond: "f.s6WorthTheWait === 'grin'", then: [
        { t: 'p', text: "He had not been able to say anything to that. He had grinned at her like an idiot, and she had said that she would accept the face. He turned that over too. It had been the truest answer that he had. He was making the same face now, at a ceiling, in the dark." }
      ], else: [
        { t: 'p', text: "He had told her that he knew. He had told her that he knew before she did. He turned that over too. It was true. It was also the only time in fourteen months that he had out-talked her, and he had done it flat on his back, and she had let it stand. She had said that it would be unsporting not to. He did not think that she let many things stand." }
      ] }
    ] },
    { t: 'p', text: "He found that he was not going to count. He had no number to count toward, and he did not want one. She had not given him a date, and he would not have taken one that he had worked out for himself." },
    { t: 'p', text: "He was not going to build it, either. His mind went up to the door of that night, as it would, and he stopped it there, deliberately, with a hand on the frame. She had asked for it sober. She wanted to remember all of it. He found that he wanted to get there with nothing rehearsed, so that whatever happened in that room would be happening for the first time to both of them." },
    { t: 'p', text: "There was a cost, and he looked at it once. There were nights between here and there that she would spend somewhere else. He knew already what he was like on those nights. A good mood did not cancel that. The two of them were going to sit side by side for a while, and he had better learn to carry both." },
    { t: 'p', text: "The gunfire stopped. Somebody had paused it to argue about a map." },
    { t: 'p', text: "There was one more thing that she had said, afterward, on her back, with her head on his arm and no grin left." },
    { t: 'p', text: "“I have not been this happy in a room in a long time. I am telling you while I am drunk because I shall not manage it sober.”" },
    { t: 'p', text: "He had heard the first half of that for two days. Tonight he heard the second half. *While I am drunk.* She had said so herself." },
    { t: 'p', text: "He wondered, for the length of one gunfight downstairs, how much of it had been the drink. He did not mean the wanting. He had been in the room for the wanting. He meant the sentences. *Our. Sober. Worth the wait.* He wondered whether a girl who weighed every word that she used in daylight would want those three back." },
    { t: 'p', text: "He did not think that she would. But he would ask her. She had said that she had something to say to him tomorrow, not on a telephone, and when she had said it he would ask her this. He began to work out how. He needed a way to put it that did not sound like a man asking for his receipt." },
    { t: 'set', fx: { flag: { s6TurnsItOver: true } } },
    { t: 'p', text: "He was asleep before he had the first word of it. Downstairs the war went on without him until four." }
  ],
  next: 'brutus'
});
