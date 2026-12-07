// S3E08 cold_open — "It Ain't Much". Group C (Opus). heat 0. No meter moves.
// Tue Feb 16, 3:15 PM, the Lambda Nu basement corridor. A dying tube; Wes on the stepladder, Tack holding it (one hand, a cup of seeds).
// Radio on the dryer: "Little Lion Man" (title once; no lyric). "Friday." "Friday." "You know what it is?" -> e8m1_ladder (ladderAns
// no|friday|test); the closing sentence "It ain't much. It's just true." fixed on every option. "Abeyance don't cover light bulbs."
// He does not let go until both feet are on concrete. CODA (ruling 4): that morning the tie came off Kelsey's lamp, the knot picked out
// with a fingernail; "You're untying *history.*" Tied badly since, to practise; a bad knot in his coat pocket now.
// Audit: no reveal (Tack not named Big; "Friday" not explained); no Caroline; the bunker door stays shut.
PART('cold_open', {
  title: "It Ain’t Much",
  location: "Phi Lambda Nu · the basement corridor",
  time: 'Tue Feb 16, 2010 · 3:15 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The fluorescent tube in the basement corridor had been dying since January, and it was taking its time about it. It went on, and off, and stuttered, and held, in a pattern Drew swore was Morse code. He had got as far as *E E T* and given up." },
    { t: 'p', text: "Wes was on the stepladder with his head up inside the fixture. Tack held the ladder. He held it with one hand flat on the rail, without looking, the way you keep a hand on a horse. In the other he had a paper cup of sunflower seeds. Now and then a shell went into a second cup on the floor, with a small dry click, like a man keeping score." },
    { t: 'p', text: "On the dryer at the end of the corridor somebody had left a radio going. It was a band with a banjo and a kick drum, and a man shouting the chorus at himself, at the top of his lungs, as if he had only just found out what he had done. The student-station DJ called it “Little Lion Man” coming out of it, and played something worse." },
    { t: 'p', text: "The old tube came out in Wes’s hands. It was gray at both ends, the color of a cigarette filter." },
    { t: 'p', text: "“Friday,” Tack said, to the shell cup." },
    { t: 'p', text: "“Friday.”" },
    { t: 'p', text: "Tack spat a shell. He looked up the ladder then, for the first time, past Wes’s knees, at the open fixture and the bare pins." },
    { t: 'p', text: "“You know what it is?”" },
    { t: 'choice', id: 'e8m1_ladder', style: 'dialogue', prompt: "*Up a ladder, with a dead light in your hands.*", options: [
      { tag: 'Plain', text: "“No.”",
        fx: { flag: { ladderAns: 'no' } },
        blocks: [
          { t: 'p', text: "“No.”" },
          { t: 'p', text: "Tack nodded, as though that were the right answer and he had been worried for a while that it would not be." },
          { t: 'p', text: "“Good. It ain’t much. It’s just true.”" }
        ] },
      { tag: 'Dry', text: "“A Friday.”",
        fx: { flag: { ladderAns: 'friday' } },
        blocks: [
          { t: 'p', text: "“A Friday.”" },
          { t: 'p', text: "“That’s what it is on a calendar.” A shell went into the cup. “Good. It ain’t much. It’s just true.”" }
        ] },
      { tag: 'Wary', text: "“Is it a test?”",
        fx: { flag: { ladderAns: 'test' } },
        blocks: [
          { t: 'p', text: "“Is it a test?”" },
          { t: 'p', text: "“Wednesday’s a test.” Tack seemed to find the question restful. “Friday ain’t. It ain’t much. It’s just true.”" }
        ] }
    ] },
    { t: 'p', text: "Wes handed the dead tube down. Tack took it with the seed hand, cup and all, and did not let go of the ladder." },
    { t: 'p', text: "The new one went in on the second try. The first time the pins would not seat and the tube only buzzed at him, considering it. The second time it caught: a flicker at each end, and a hesitation, and then the whole corridor went white at once, the whole length of it, down to the dryer and the bunker’s back door at the far end, shut. Every crack in the floor paint came up. They stood in it and blinked like men come up out of a mine." },
    { t: 'p', text: "Tack looked at the light the way he looked at anything fixed. He looked at it for some time." },
    { t: 'p', text: "“Abeyance don’t cover light bulbs,” he said." },
    { t: 'p', text: "Wes came down. Tack held the ladder the whole way, both rungs, one hand flat on the rail, and he did not take the hand off it until both of Wes’s feet were on the concrete. Then he went off along the corridor with the dead tube under his arm, and turned the radio off as he passed it, as a man shuts a gate." },
    { t: 'p', text: "That morning, at Teter, Wes had taken his tie down off Kelsey’s lamp. It had hung there knotted since Sunday night, and he had stood on the bottom rung of the ladder in his socks with the alarm still going and worked at the knot with a thumbnail, because it had been pulled tight by a weekend and would not come any other way. From the loft, under the quilt, without opening her eyes, in a voice that was mostly still asleep, Kelsey had said, “You’re untying *history.*” He had tied it four times since, all of them badly: on the walk to Wells, at the light on Tenth, once in a men’s room mirror in the business school with a stranger watching. Friday was coat and tie. It was in his coat pocket now, with the latest bad knot already in it, the size of a plum." }
  ],
  next: 'dani_tuesday'
});
