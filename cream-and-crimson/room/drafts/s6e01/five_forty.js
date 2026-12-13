// S6E01 five_forty — sc 14 — TIER-1 (user decision S6E01-3: the sadness lands in the morning; 5:40, out of his own room; no note). Group B. Target 1,200, cap 1,300.
// Fri Sep 3, 2010, 5:15 to about 6:30 AM. His room; the stairs; the front steps or the house library.
// b1 5:15: SULLY *203.*; ISAIAH *gate's open. 5:15 means 5:15.*; he sends *can't. sorry* (the missed rebounds: a fair plant). b2 Courtney asleep; the yellow dress
//    folded over his desk chair; the Hamilton picked up and NOT wound. b3 5:40 c9 s6e01c9_morning (porch | library) -> s6CourtneyMorning.
// b4 "Bloodbuzz Ohio" from a brother's second-floor window, through a screen (no lyric). b5 NO NOTE (stated flat). b6 Rhett at six: "You're in the wrong room." /
//    "I know." No joke. b7 6:20, her leaving, per branch ("No, totally." is hers, on porch only). b8 the bed is made.
// Flags: s6CourtneyMorning, s6Courtney true, s6CourtneyNote false, s6DarkStretch true. No stats.
// NEVER: a note; a number exchanged; a lie told to her face; a name for him from the narration; self-pity past one sentence; Caroline's window; Rhett witty.
PART('five_forty', {
  title: "Five-Forty",
  location: "Bloomington · Lambda Nu, the third floor and down",
  time: 'Fri Sep 3, 2010 · 5:15 AM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "His phone lit on the desk at a quarter past five. He was awake to see it. He had been awake for most of what there was." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "203.", time: 'Fri 5:15 AM' }
    ] },
    { t: 'p', text: "Then it lit again." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Isaiah', items: [
      { from: 'isaiah', text: "gate's open. 5:15 means 5:15.", time: 'Fri 5:16 AM' }
    ] },
    { t: 'p', text: "Isaiah was at the SRSC with a ball under his arm and a taped jug of water on the baseline. He had a standing quarter past five and Wes was his rebounder. Wes had not missed one." },
    { t: 'p', text: "He got his arm out from under her an inch at a time and reached the phone. He sent Sully the number back, because that one was not his to skip. Then he looked at the other thread for some while." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Isaiah', items: [
      { from: 'wes', text: "can't. sorry", time: 'Fri 5:21 AM' }
    ] },
    { t: 'p', text: "Nothing came back. Isaiah would be shooting by now, and fetching his own." },
    { t: 'p', text: "Courtney was asleep on her stomach, with her face turned to the wall and one arm off the side of the bed, the fingers open. The sheet was at her waist. Her yellow dress was folded over the back of his desk chair, in half and in half again, with the straps tucked in. She had folded it. He had not seen her do it. At some hour of the night she had got up in a strange room and folded her dress, and come back." },
    { t: 'p', text: "He got out of the bed the way a man gets out from under a sleeping dog. He found his shorts on the floor and yesterday’s shirt. The Hamilton was face down on the desk where he had put it. He had not wound it at midnight. He picked it up and held it and did not wind it now, and he could not remember a day when he had not. He put it in his pocket. He went out and shut the door without letting the latch speak." },
    { t: 'card', kind: 'time', text: "5:40 AM" },
    { t: 'choice', id: 's6e01c9_morning', style: 'action', prompt: "He is out of his own room. The house is asleep.", options: [
      { tag: 'Porch', text: "The front steps.",
        fx: { flag: { s6CourtneyMorning: 'porch' }, log: "Fri Sep 3, 5:40 AM. I left her asleep in my room and went down to the front steps." },
        blocks: [
          { t: 'p', text: "He went all the way down and out the front. The boards of the porch were wet and cold under his bare feet. It was not quite light; the lamps on Jordan were still on and had begun to look unnecessary. The two chairs were against the wall behind him, the tape and the paint. He did not sit in either one. He sat on the top step with his elbows on his knees." },
          { t: 'p', text: "Somebody on the second floor had gone to sleep with iTunes running. It came down through a window screen over his head, thin, with the drums small and far back. It was the National, the one off the new record with Ohio in the title. He heard the whole of it once. There was a second of nothing. Then it began again from the start." }
        ] },
      { tag: 'Library', text: "The window seat in the house library.",
        fx: { flag: { s6CourtneyMorning: 'library' }, log: "Fri Sep 3, 5:40 AM. I left her asleep in my room and went down to the house library." },
        blocks: [
          { t: 'p', text: "He went down as far as the library and no farther. It was the front room on the ground floor, with composites on the walls back to the forties and a table nobody studied at. Naveen’s MacBook was still on it from Wednesday, with the lid shut. He got up into the window seat and sat with his knees drawn up, like a boy. The lamps on Jordan were still on and had begun to look unnecessary. He could see the porch rail from there, and the walk." },
          { t: 'p', text: "Somebody on the second floor had gone to sleep with iTunes running. It came down the front of the house and in at the library sash through two window screens, thin, with the drums small and far back. It was the National, the one off the new record with Ohio in the title. He heard the whole of it once. There was a second of nothing. Then it began again from the start." }
        ] }
    ] },
    { t: 'set', fx: { flag: { s6Courtney: true, s6CourtneyNote: false, s6DarkStretch: true } } },
    { t: 'p', text: "At ten to six a white van came down Jordan with its hazards on. A man got out at each house and dropped a bundle of the *Daily Student* on the walk, tied in yellow strapping, and got back in. The Lambda Nu bundle landed face up. Wes knew one person on that street who would have been through it by half past seven with a pencil. He left it where it lay." },
    { t: 'p', text: "He did nothing for fifty minutes. He thought about a note." },
    { t: 'p', text: "There was paper on his desk, three floors up, and a pen. He knew what a note would say. It would say *had to run. breakfast?* That was four words, and three of them were a lie. He had nowhere to run to, and the one place he was expected he had already begged off by text. And he was not going to take her to breakfast. She had told him about a bathtub with goldfish in it, and he was not going to go and see it with her." },
    { t: 'p', text: "He knew what the true one would say as well. He got as far as the first line of it in his head. It could not be put on paper and left on a desk beside a folded dress, for a girl who had done nothing all night but be kind to him, in her own words, at length." },
    { t: 'p', text: "So he left it. He did not write a note." },
    { t: 'p', text: "He was not proud of the fifty minutes, and that was as much as he allowed himself on the subject." },
    { t: 'p', text: "At six Rhett Strand came down for water. He had on a silk robe that had belonged to somebody’s grandfather, and his hair was flat on one side." },
    { t: 'if', cond: "f.s6CourtneyMorning === 'library'", then: [
      { t: 'p', text: "He passed the library door with an empty glass, and stopped, and came back to it. He looked at Wes in the window seat. Then he looked at the ceiling. He did it for a second, in the direction of the third floor." }
    ], else: [
      { t: 'p', text: "He came along the hall with an empty glass, saw the front door standing open, and stopped behind the screen. He looked at Wes on the step. Then he looked at the ceiling. He did it for a second, in the direction of the third floor." }
    ] },
    { t: 'p', text: "“You’re in the wrong room,” Rhett said." },
    { t: 'p', text: "“I know.”" },
    { t: 'p', text: "Rhett went on to the kitchen. The tap ran. He came back along the hall with the glass full, and went up the stairs with it, one hand on the rail. He had not said darling. He had not said Strand. He had not made anything of it at all, and Rhett made something of the mail. That was how Wes knew what it looked like." },
    { t: 'p', text: "The song went round again." },
    { t: 'card', kind: 'time', text: "6:20 AM" },
    { t: 'if', cond: "f.s6CourtneyMorning === 'library'", then: [
      { t: 'p', text: "He heard her on the stairs. She was coming down close to the wall, where the treads were quiet, as a person learns to do in her own house and tries in a strange one. She crossed the hall behind him. He did not turn round in the window seat, and the library door stood half shut between them. The front door opened and closed again with great care, by someone who had never worked that latch before." },
      { t: 'p', text: "Through the glass he saw her come down the steps in the yellow dress, with her sandals in her hand. She put them on at the bottom, on the walk, hopping, one hand out for a balance that was not there. Then she straightened and pushed her hair back and looked up at the house. She looked at the third-floor window, the front one, for about the time it takes to read a sign. She did not see him, one floor from the ground, six feet from her." },
      { t: 'p', text: "She went up Jordan with her purple phone in her hand. She did not open it." }
    ], else: [
      { t: 'p', text: "He heard her on the stairs. She was coming down close to the wall, where the treads were quiet, as a person learns to do in her own house and tries in a strange one. The screen door opened behind him. She came out onto the porch in the yellow dress with her sandals in her hand, and found him there." },
      { t: 'p', text: "There was a second. He watched her have it. She looked at him on the step, in yesterday’s shirt, with wet feet, and he saw her look for what this was and pick the kindest thing it could be." },
      { t: 'p', text: "“Oh,” Courtney said. “Hi. Sorry. I didn’t want to wake anybody.”" },
      { t: 'p', text: "“You didn’t.”" },
      { t: 'p', text: "“No, totally.” She smiled. It was most of the smile from the kitchen. She came past him down the steps, and as she went she touched his shoulder with two fingers, lightly, the way you touch a thing to say you were there. She put her sandals on at the bottom, on the walk, hopping, one hand out for a balance that was not there." },
      { t: 'p', text: "She looked back once from the sidewalk and lifted the purple phone an inch, for a wave. He lifted his hand. She went up Jordan. He had not told her one thing that was untrue. He had managed that by saying two words." }
    ] },
    { t: 'p', text: "He waited until she had turned the corner. Then he went back up through the house, past the second floor and the song, to the third." },
    { t: 'p', text: "The dress was gone from the chair. The window was as he had left it and the fan was going. The bed was made. The sheet was pulled square and the blanket was folded down a hand’s width at the top, and the pillow had been shaken and set straight in the middle." },
    { t: 'p', text: "She had made his bed." }
  ],
  next: 'breakfast'
});
