// S3E05 dani_tuesday — "Hi, Carmel". TIER-1 (Dani). Group C (Opus). heat 0. No meter moves.
// Three pitches of "Hi, Carmel." set by indict (took: a degree warmer, box before signature; argued: exactly last Tuesday's,
// signature first, then "Four to eight. Every week. I'm not hard to find."; asked: the low line before "Next.").
// Minor e5m6_carmel: tuesdayDesk ('hi'|'signed'); on 'hi' she gets the pen back handle first.
// Nothing of the morning is said aloud beyond the sheet's lines. No peppermint. The package: socks, Ellen's hand. Only a package.
// The pitch set here is the pitch for Feb 9, 16 and 23.
PART('dani_tuesday', {
  title: "Hi, Carmel",
  location: "Briscoe Quad · the front desk",
  time: 'Tue Feb 2, 2010 · 4:06 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Ten hours and fifty minutes. He had not meant to work it out, and he had worked it out on the stairs." },
    { t: 'p', text: "There had been a pink slip in his mailbox since noon, the carbon kind, *KINCAID 4N-12 — 1 BOX,* in somebody else’s capitals. He came in by the front, because that was the door, and crossed the lobby with the slip in his hand. Two girls from three were ahead of him with a pizza box and a question about the microwave, and he waited behind them on the rubber mat." },
    { t: 'p', text: "Dani was on the stool. Same gray fleece. Her hair was dry now and up in a clip, and the binder was squared to the counter’s edge, and the little television underneath showed the dumpster in black and white with nothing coming to it. The girls were told the microwave on three had been broke since Christmas and to use five. They went." },
    { t: 'p', text: "At ten to six that morning the two of them had been sitting on a court floor on either side of a red line. Nobody in this lobby knew it. Nothing on the counter knew it either: the stapler, the cup of pens, the log open at today. It was a Tuesday at the desk, and it looked like one." },
    { t: 'p', text: "She looked up." },
    { t: 'if', cond: "f.indict === 'argued'", then: [
      { t: 'p', text: "“Hi, Carmel.”" },
      { t: 'p', text: "Level. It was last Tuesday’s, exactly: the same two words at the same height, with nothing left over at the end. Not a degree either way. A thermostat somebody had set and taped." }
    ], else: [
      { t: 'if', cond: "f.indict === 'asked'", then: [
        { t: 'p', text: "“Hi, Carmel.”" },
        { t: 'p', text: "Level, the way it had been all week. But she looked at him while she said it, all the way, the way she looked at a slip she had already read once and was reading again to be sure." }
      ], else: [
        { t: 'p', text: "“Hi, Carmel.”" },
        { t: 'p', text: "Level. And then, under the level, one degree warmer than last Tuesday. Not more than one. The way a radiator is warmer when you put your hand on it than you had expected from across the room. Neither of them remarked on it. There was nothing to remark on. It was two words." }
      ] }
    ] },
    { t: 'choice', id: 'e5m6_carmel', style: 'dialogue', prompt: "*The old words, at the counter. His half is two words, or none.*", options: [
      { tag: 'Plain', text: "“Hi, Dani.”",
        fx: { flag: { tuesdayDesk: 'hi' } },
        blocks: [
          { t: 'p', text: "“Hi, Dani.”" },
          { t: 'p', text: "He put the slip on the counter. She took it with two fingers and read it, though she had written half the slips in that box herself." }
        ] },
      { tag: 'Quiet', text: "Sign the sheet and say nothing.",
        fx: { flag: { tuesdayDesk: 'signed' } },
        blocks: [
          { t: 'p', text: "He did not say anything. He put the slip on the counter and reached for the desk pen, the black one with the plastic spoon taped to it, and she let him, and that was a conversation too." }
        ] }
    ] },
    { t: 'if', cond: "f.indict === 'argued'", then: [
      { t: 'p', text: "She turned the binder to him and put a finger on the line. She did not get up. He signed, *W. Kincaid,* and the time, *4:07,* and only then did she go into the package room. He heard a box moved to get at a box behind it. She came back and set his on the counter, square to the edge, and took her hand away before his got there." }
    ], else: [
      { t: 'p', text: "She got up before he had signed anything and went into the package room. He heard a box moved to get at a box behind it. She came back and set his on the counter in front of him, and pushed it the last inch across, and only then turned the binder round and put a finger on the line. In her building paper walked first; paper always walked first. Today the box had. He signed, *W. Kincaid,* and the time, *4:07.*" }
    ] },
    { t: 'if', cond: "f.tuesdayDesk === 'hi'", then: [
      { t: 'p', text: "He held the pen out to her handle first, spoon and all, without thinking about it. She looked at it for half a second. Then she took it back that way, by the handle, and put it in the cup." }
    ] },
    { t: 'p', text: "It was a shoebox inside a grocery bag, taped by somebody who did not trust tape. The address was in his mother’s hand, the round, upright, thirty-one-years-of-blackboards hand, and the return address was Carmel, and through a split in the bag he could see the end of the box, which said what was in it, because his mother labeled things: *W. — SOCKS (WOOL). IT IS FEBRUARY.*" },
    { t: 'p', text: "It was only a package. It was only socks." },
    { t: 'if', cond: "f.indict === 'asked'", then: [
      { t: 'p', text: "A boy had come in behind him with a slip of his own and was waiting on the mat. Dani looked past Wes at the boy, and then back, and said it low, under the lobby, for the counter only." },
      { t: 'p', text: "“I thought about it all day. I still don’t got it.” She squared the binder. “I’ll keep thinkin’.”" },
      { t: 'p', text: "“Next.”" }
    ], else: [
      { t: 'p', text: "“Next.”" }
    ] },
    { t: 'if', cond: "f.indict === 'argued'", then: [
      { t: 'p', text: "He lifted the box. She was already writing in the log and did not look up from it." },
      { t: 'p', text: "“Four to eight,” she said, to the binder. “Every week. I ain’t hard to find.”" }
    ] },
    { t: 'p', text: "He went to the stairs with the socks under his arm. He did not look back to check, and she did not watch him go, and behind him the next slip went across the counter under two of her fingers, and the time went into the column for it." },
    { t: 'p', text: "On the landing between two and three he found he was carrying the box in both arms, close, the way you carry a thing that might weigh more than its label says. It did not. It was wool. He shifted it to one arm and went on up." },
    { t: 'set', fx: { log: "Tue Feb 2. Four-oh-six. ‘Hi, Carmel.’" } }
  ],
  next: 'wells_four'
});
