// S4E01 whitney_read — "Second Floor" — cutaway, EXTERIOR (Group D). Fri Mar 12, 12:06-12:20 AM. Read Center, a second-floor lounge
// window over Jordan Avenue; then Whitney's room. DECISIONS (writers' call): Whitney is sitting on the porch hug she saw. Camera only; no
// interior, no motive, no contractions in the narration. Two people come to Read's Jordan door; she knows both. She watches the door; she
// watches him walk back up Jordan alone, the short way. In her room: the notebook open to *3/9.* and the nothing after it. She writes
// nothing. She closes it. whitney.interest +0 (no fx). Nothing she can hear: the Read-door lines are not repeated.
// ★ s4e1c9 stinger, if-block on s4e1LongWay. DEVIATION (to match A's drafted walks): both long_way scenes bring them east along Third
// to Jordan, so Whitney sees them turn up from Third on both roads. The branch difference is carried by what she can see: MEADOW 12:06,
// talking as they come (A's index-card exchange); KIRKWOOD 12:10, a block of silence (A's last beat), Kirkwood's glow behind them.
// Real world: the muted lounge TV shows only §9's verified score (Northwestern 73, Indiana 58), no names, no clock.
PART('whitney_read', {
  title: "Second Floor",
  location: "Read Center · a second-floor lounge over Jordan Avenue",
  time: 'Fri Mar 12, 2010 · 12:06 AM',
  pov: 'whitney',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "READ CENTER. SECOND FLOOR. AFTER MIDNIGHT." },
    { t: 'p', text: "The lounge on the second floor had a television bolted high in one corner, on mute, running the day’s scores along the bottom of the screen for nobody. NORTHWESTERN 73, INDIANA 58 went by, and then went by again. A boy was asleep on the couch under his own hoodie with one shoe on." },
    { t: 'p', text: "Whitney Blanton sat in the armchair by the window with her feet tucked under her, in a quilted robe with her initials on the pocket, and an accounting textbook open on her knees in a cover she had had monogrammed too. The highlighter in her hand had been uncapped for some time. The page under it was white." },
    { t: 'p', text: "The window looked down on Jordan Avenue: the Jordan door below and to the left, lit, with nobody at it, and the street running north under its lamps, evenly spaced, toward the houses." },
    { t: 'if', cond: "f.s4e1LongWay === 'kirkwood'", then: [
      { t: 'p', text: "At ten past twelve two people came round the corner from Third Street. Behind them, over the roofs to the west, Kirkwood was a low orange glow with a bar’s bass somewhere inside it. They were not talking. They came the length of the block without saying anything, at the pace of people who were not in a hurry to get anywhere, the girl with her coat over her arm because the night was warm for March." }
    ], else: [
      { t: 'p', text: "At six past twelve two people came round the corner from Third Street, from the west, where the campus went dark under its trees. They were talking. The girl was saying something with her free hand, small precise movements, the way a person lays out cards on a table, and the boy was laughing at it with his head down. She had her coat over her arm, because the night was warm for March." }
    ] },
    { t: 'p', text: "Whitney knew both of them." },
    { t: 'p', text: "She did not move. The highlighter stayed where it was." },
    { t: 'p', text: "They stopped at the Jordan door. The girl went up one step and turned round on it, so that she stood a little above him, nearly level, and said something. He did not answer it, or not so that it showed. She said something else. He said something short. She swiped her card, and the door let her in, and swung shut behind her, and she did not come back out of the light." },
    { t: 'p', text: "He stood on the walk a moment, looking at the lobby with nobody in it." },
    { t: 'p', text: "Then he walked back up Jordan Avenue alone. He went north, the short way, under one lamp and then the next, with his hands in his pockets, not fast and not slow. Whitney watched him from lamp to lamp until the street took him: up toward the houses, the Lambda Nu porch light somewhere up there among the others." },
    { t: 'p', text: "On the television the scores went round again. The boy on the couch turned over and the hoodie slid off him onto the floor." },
    { t: 'p', text: "Whitney capped the highlighter. She closed the textbook on nothing and went down the hall to her own wing." },
    { t: 'card', kind: 'time', text: "12:20 AM." },
    { t: 'p', text: "In her room she turned on the desk lamp and sat down in the robe. She took the notebook out of the top drawer, where it lived under a box of monogrammed correspondence cards, and opened it." },
    { t: 'p', text: "It fell open where it had been opened last. Above, the older lines, a column of dates in her small slanted hand, each with a few words after it. At the bottom of them, alone on its line:" },
    { t: 'p', text: "***3/9.***" },
    { t: 'p', text: "Then nothing. The rest of the page, ruled and empty." },
    { t: 'p', text: "She looked at it. She took a pen out of the cup on the desk, and held it, and did not take the cap off." },
    { t: 'p', text: "She wrote nothing." },
    { t: 'p', text: "She put the pen back in the cup. She closed the notebook, and put it back in the drawer under the cards, and shut the drawer, and turned off the lamp." }
  ],
  next: 'sienna'
});
