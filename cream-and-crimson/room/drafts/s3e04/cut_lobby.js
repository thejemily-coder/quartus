// S3E04 cut_lobby — TIER-1 (Dani) cutaway. Group C. Camera only, exterior: no face, no thought, no word. Under 120 words.
// The line on the screen is not quoted; she does not like it; nothing says what she will do or when.
// dani.anger +2 fixed, clamp 7 (5 -> 7). No flag. The two missing peppermints are not explained.
PART('cut_lobby', {
  title: "Two Short",
  location: "Briscoe Quad · the lobby",
  time: 'Sun Jan 31, 2010 · 11:10 PM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'p', text: "The lobby computer by the mailboxes, the one with the sticky space bar. Dani, in her coat, off shift, logged in." },
    { t: 'p', text: "A blue page. One line of it." },
    { t: 'p', text: "She read it. She logged out properly, as she always did, and waited until the screen said so." },
    { t: 'p', text: "Then she went behind the counter. The night clerk did not look up from his crossword. She opened the shallow drawer by the stool and counted the peppermints with one finger." },
    { t: 'p', text: "Two short." },
    { t: 'p', text: "She shut the drawer." },
    { t: 'p', text: "The slip stayed in her coat." },
    { t: 'if', cond: "(s['dani.anger'] || 0) <= 5", then: [
      { t: 'set', fx: { stat: { 'dani.anger': 2 } } }
    ], else: [
      { t: 'if', cond: "(s['dani.anger'] || 0) < 7", then: [
        { t: 'set', fx: { stat: { 'dani.anger': 1 } } }
      ] }
    ] }
  ],
  next: 'sunday_like'
});
