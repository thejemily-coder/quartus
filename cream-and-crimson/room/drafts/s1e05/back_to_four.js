PART('back_to_four', {
  title: "Thursday",
  location: "Briscoe Quad · the fifth floor; the north stairs; Four North",
  time: "Fri Oct 9, 2009 · 1:28 AM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "“I told Isaiah the stairs,” he said. “Five-twelve. Come down and yell at me at breakfast.”" },
    { t: 'p', text: "“You could—” Dani said." },
    { t: 'p', text: "She didn’t finish it. He had heard her not finish that sentence once before, on Saturday, and that time it had been her doing." },
    { t: 'p', text: "Then she pulled the second pillow in against her chest and put the armor back on, quickly. It very nearly fit." },
    { t: 'p', text: "“Go be on your stairs. I’m gonna be annoyed about it in private.”" },
    { t: 'p', text: "“For how long?”" },
    { t: 'p', text: "“Till eggs. Get your own tray.”" },
    { t: 'p', text: "He got the other boot on. She came to the door in the Bears fleece and kissed him there once, hard, like she was signing something." },
    { t: 'p', text: "“Hey. Carmel.”" },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "“I still had a Thursday. That stands. You don’t get to take it with you.”" },
    { t: 'p', text: "“I wasn’t going to.”" },
    { t: 'p', text: "“Go.”" },
    { t: 'p', text: "Then the door was shut and he was in the fifth-floor hall, going past Kristen’s room on the sides of his feet." },
    { t: 'p', text: "The north stairs were empty from five to four. There was the window, and the lot under its lights, and the Accord in its space. The third-floor door was one flight below him, and he had no reason to look down the well." },
    { t: 'p', text: "He stopped on the landing a second, as he had on Saturday, with her hair on his shirt again. Three hours and forty minutes. He had caught doubleheaders on less." },
    { t: 'p', text: "The room was dark. He went up to the top bunk by feel. Under him Isaiah was breathing long and even, like a man asleep on purpose. The alarm was already set for 5:10." },
    { t: 'if', cond: "has('hasDesk')", then: [
      { t: 'p', text: "His phone had something on it, from an hour and a half ago. The desk had written, *sitting up with a friend.*" },
      { t: 'p', text: "He read it twice. It was not a question, so there was nothing he was permitted to do with it. He put the phone under the pillow, screen down, where it could wake him." }
    ] },
    { t: 'p', text: "He slept." },
    { t: 'p', text: "At 3:08 something half woke him: the stairwell door on four, feet that were trying to be quiet, a room door, a second room door. Thursday on a dorm floor. He thought *Juice,* and *study table,* and turned over." },
    { t: 'set', fx: { flag: { heardStairs: true } } }
  ],
  next: 'cut_pit_b'
});
