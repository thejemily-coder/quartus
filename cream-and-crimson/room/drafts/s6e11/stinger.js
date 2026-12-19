// S6E11 stinger — "The List" (rides with Group A). sc 17, target ~350. ENDS THE EPISODE.
// THU Nov 4, 2010, 10:55-11:02 PM. Kappa Rho, Caroline's room (EXTERIOR ONLY; described only as far as the desk); then Wes's 3GS.
// DECISIONS S6E11-13: Caroline at her desk finishing a typed list for Nora's visit; then Nora's text. "Late is not a time" is Ellen's (rigged).
// FAMILY CONTEXT ONLY (Nora is 17): a sister's school visit. NO line of dialogue from Caroline; no list item touching Wes, Piper, the row or anything
//   sealed. The eleventh line typed, read twice, deleted, replaced. The postcard is E12's and is NOT here. Nora's "ok. that's MY ok." is HELD (Friday).
// m14 s6e11m14_nora (two | film) -> s6e11Nora. Effects: s6CarolineList, s6NoraCamera; nora.trust +1 (< 35).
// End cards: END OF EPISODE ELEVEN. / Next: “Official Visit.” The `end` summary is the assembler's (placeholder below).
PART('stinger', {
  title: "The List",
  location: "Kappa Rho · Caroline’s desk",
  time: 'Thu Nov 4, 2010 · 10:55 PM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'p', text: "The lamp on Caroline Whitlock’s desk was on, and the laptop was open under it. Nonny’s pearls were off. They lay coiled beside the planner. The planner was open to the week, and Friday’s square had ***9:00*** in it, in ink. Her coat hung on the back of the chair. There was a cup of tea at her elbow that had been made some time ago and not drunk." },
    { t: 'p', text: "She was typing, quickly, with her back straight. The document had a heading in capitals, ***NORA: FRIDAY / SATURDAY,*** and a numbered list under it. The screen showed some of it." },
    { t: 'p', text: "***1. Guest sign-in: done.***" },
    { t: 'p', text: "***4. Hot chocolate, not coffee. Confirm.***" },
    { t: 'p', text: "***7. The darkroom is hers. Do not hover.***" },
    { t: 'p', text: "***9. Towels (two).***" },
    { t: 'p', text: "She reached ten and finished it. She read down the whole column once, from the top, and moved a comma in the sixth. She pressed return. She typed an eleventh line." },
    { t: 'p', text: "***11. Do not ask her about her brother.***" },
    { t: 'p', text: "Her hands came off the keys. She looked at the line for as long as it takes to read a thing twice. Then she held down one key until the line was gone, and typed again." },
    { t: 'p', text: "***11. Ask her about the cameras.***" },
    { t: 'p', text: "She pressed print. Down the hall a printer woke and began to pull paper. She squared the planner against the edge of the desk and sat with her hands in her lap, listening to it." },
    { t: 'set', fx: { flag: { s6CarolineList: true } } },
    { t: 'card', kind: 'time', text: "11:01 PM · Lambda Nu, third floor front" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
      { from: 'nora', text: "packing a camera. is that weird.", time: 'Thu 11:01 PM' }
    ] },
    { t: 'choice', id: 's6e11m14_nora', style: 'phone', app: 'sms', thread: 'nora', time: 'Thu 11:01 PM', prompt: "*is that weird.* Nora, seventeen, packing for a campus visit in the morning.", options: [
      { tag: 'Plain', text: "*bring two.*", sms: "bring two.",
        fx: { flag: { s6e11Nora: 'two', s6NoraCamera: true }, log: "Thu Nov 4. Nora asked if packing a camera for her visit was weird. I told her to bring two." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'wes', text: "bring two.", time: 'Thu 11:01 PM' },
            { from: 'nora', text: "k. dont be late. late is not a time apparently.", time: 'Thu 11:02 PM' }
          ] }
        ] },
      { tag: 'Add one', text: "*bring two.* / *and film.*", sms: "bring two.",
        fx: { flag: { s6e11Nora: 'film', s6NoraCamera: true }, log: "Thu Nov 4. Nora asked if packing a camera for her visit was weird. I told her to bring two, and film." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'wes', text: "bring two.", time: 'Thu 11:01 PM' },
            { from: 'wes', text: "and film.", time: 'Thu 11:01 PM' },
            { from: 'nora', text: "k. dont be late. late is not a time apparently.", time: 'Thu 11:02 PM' }
          ] }
        ] }
    ] },
    { t: 'if', cond: "(s['nora.trust'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'nora.trust': 1 } } } ] },
    { t: 'p', text: "He set the phone face down on the desk. His mother had said that sentence to him at half past twelve. It had reached his sister by eleven. The admissions office was at nine." },
    { t: 'card', kind: 'act', text: "END OF EPISODE ELEVEN." },
    { t: 'card', kind: 'act', text: "Next: “Official Visit.”" },
    { t: 'end', summary: "A second wave of hashtags at breakfast, and one answer in words. A man’s name beside a word, a walk up North Jordan with no jacket, two brothers and a curb, and a whole street watching. “For my girl?” Four true sentences over an apple. A lake road after dark: stupid, and she rather liked it. A title in Texas. Federalist 53 at half past eight, and a bet. Election night at the back table: eleven inches, two words said twice outside the glass, and a bad year. A slow kiss by the bound Octobers, and a race nobody could call. An email in Arial. A second headset, night nineteen, “until two,” and the smallest thing anyone asked for all week. A door left open, six instructions, and a hamburger. A typed list with eleven lines, and a camera packed." }
  ]
});
