// S4E01 tag_blackberry — "Sat-Tue" — the tag; Caroline, EXTERIOR (Group D). Fri Mar 12, 11:00 PM. Read Center, Caroline's room.
// Hands and screen only; no interior, no Sean, no name; no contractions in the narration. The BlackBerry on the desk beside the Royal
// (no paper in it); one lamp; Ruth Ann asleep. On the screen, with NO GLOSS: ***ORD → EGE. Wed Mar 17.*** and a calendar line
// ***Sat-Tue home.*** EGE is not explained; the Hallorans are not named. She scrolls up to her sent "Item. Tuesdays and Thursdays..."
// (Wed 11:52 PM, verbatim from one_text) and his "Received." (if s4e1WedText 'received'; nothing under it on 'none'). She does not reread
// it. Phone face down. DEVIATION (minor): the sheet says "Thursday's sent folder"; the text was sent Wednesday at 11:52 (one_text), so
// the thread shows Wednesday. Flag s4e1Tag. End card: END OF EPISODE ONE. Next: “Panhandle.”
PART('tag_blackberry', {
  title: "Sat-Tue",
  location: "Read Center · Caroline and Ruth Ann’s room",
  time: 'Fri Mar 12, 2010 · 11:00 PM',
  pov: 'caroline',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "FRIDAY, 11:00 PM. READ CENTER." },
    { t: 'p', text: "One lamp, on the desk, with its shade turned to the wall. On the far side of the room, in the dark, Ruth Ann Yoder breathing the long even breaths of a person who went to sleep at the time she had decided on." },
    { t: 'p', text: "On the desk, the Royal, black, with its cover off and no paper in it, the carriage run all the way to the left. Beside it, squared to the edge of the blotter, the BlackBerry." },
    { t: 'p', text: "A hand picked it up. The nails were short and bare. Its thumb woke the screen, and at the top of it, beside the bars, was a battery charged all the way full, and the thumb went down the trackball, and stopped on an email from an airline, and opened it." },
    { t: 'beat', text: "***ORD → EGE. Wed Mar 17.***" },
    { t: 'p', text: "Below it, a seat number, a confirmation code, a time in the morning. The thumb went out of the email and into the calendar, to the week, and the week had one line across the top of it, entered in advance, the way everything in that calendar was entered." },
    { t: 'beat', text: "***Sat-Tue home.***" },
    { t: 'p', text: "The screen sat there. The lamp hummed. Across the room Ruth Ann turned over once and was still." },
    { t: 'p', text: "The thumb went out of the calendar and into the messages, and down the list, and opened a thread, and rolled it up to Wednesday night." },
    { t: 'if', cond: "f.s4e1WedText === 'received'", then: [
      { t: 'phone', app: 'sms', owner: 'caroline', thread: 'wes', items: [
        { from: 'caroline', text: "Item. Tuesdays and Thursdays, 12:15, the table under the clock. The desk has written it in ink. No reply requested.", time: 'Wed 11:52 PM' },
        { from: 'wes', text: "Received.", time: 'Wed 11:54 PM' }
      ] }
    ], else: [
      { t: 'phone', app: 'sms', owner: 'caroline', thread: 'wes', items: [
        { from: 'caroline', text: "Item. Tuesdays and Thursdays, 12:15, the table under the clock. The desk has written it in ink. No reply requested.", time: 'Wed 11:52 PM' }
      ] },
      { t: 'p', text: "Under it, nothing. As requested." }
    ] },
    { t: 'p', text: "The thumb stopped there. It did not open anything. It did not scroll on." },
    { t: 'p', text: "Then the hand turned the phone over and laid it face down on the desk beside the Royal, squared to the edge of the blotter, and the light of the screen went out against the wood." },
    { t: 'p', text: "The lamp stayed on. Across the room Ruth Ann slept on, and on the desk the Royal sat with its carriage run to the left and nothing in it, waiting for a page." },
    { t: 'set', fx: { flag: { s4e1Tag: true } } },
    { t: 'card', kind: 'act', text: "END OF EPISODE ONE. Next: “Panhandle.”" },
    { t: 'end', summary: "Wednesday a scarf off a hook, a charter amended, a board with one box left empty, an afternoon with nowhere to be, a candle lit, and one text. Thursday a table under a clock, a name given on a porch, and the long way home. Friday a laminated card, a cookout, a girlfriend with a capital G, two hugs on a lawn, and an alarm set for 3:15." }
  ]
});
