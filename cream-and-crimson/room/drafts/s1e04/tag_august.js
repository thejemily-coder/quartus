PART('tag_august', {
  title: "Since August",
  location: "Briscoe 4 · a top bunk; then the basement of Phi Lambda Nu",
  time: "Mon Oct 5, 2009 · 11:58 PM",
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "Briscoe 4 · the top bunk · 11:58 PM" },
    { t: 'if', cond: "f['isaiah.heart'] === 'secret'", then: [
      { t: 'p', text: "Below him Isaiah slept the way he did everything, with his whole heart. He had said the prayer out loud at eleven, by name, and Wes had been in it." }
    ], else: [
      { t: 'if', cond: "f['isaiah.heart'] === 'jim'", then: [
        { t: 'p', text: "Below him Isaiah was not asleep. He was being civil in the dark. Wes had not known that a person could hear that." }
      ], else: [
        { t: 'if', cond: "f['isaiah.heart'] === 'trainer'", then: [
          { t: 'p', text: "Below him Isaiah lay with his face to the cinderblock. He was awake, and he was not available for conversation." }
        ], else: [
          { t: 'p', text: "Below him Isaiah was asleep already, with one earbud in and the alarm set for ten past five." }
        ] }
      ] }
    ] },
    { t: 'p', text: "He had been sent home at eleven with an index card in his wallet, a lawn, and a time. Six a.m. He was not asleep either." },
    { t: 'p', text: "The phone lit the ceiling." },
    { t: 'if', cond: "has('rule4Pushed')", then: [
      { t: 'if', cond: "has('teoPledged') && has('lincolnPledged')", then: [
        { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
          { from: 'CORRECTIONS DESK', text: "Correction: A pledge class was reported at eleven. This desk counted twelve. One of them wasn't counting back. The desk is closed.", time: 'Mon 11:58 PM' }
        ] }
      ], else: [
        { t: 'if', cond: "has('teoPledged') || has('lincolnPledged')", then: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "Correction: A pledge class was reported at ten. This desk counted eleven. One of them wasn't counting back. The desk is closed.", time: 'Mon 11:58 PM' }
          ] }
        ], else: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "Correction: A pledge class was reported at nine. This desk counted ten. One of them wasn't counting back. The desk is closed.", time: 'Mon 11:58 PM' }
          ] }
        ] }
      ] },
      { t: 'p', text: "He read it twice. It took him until the second time to work out who the extra one was. The extra one had been lying across the top step in Jim Kincaid’s tie." }
    ], else: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
        { from: 'CORRECTIONS DESK', text: "Correction: Mr. Kincaid was described this evening, from a distance, as 'a rushee.' He is, in fact, a pledge. The desk regrets the house, and the color. The desk is closed.", time: 'Mon 11:58 PM' }
      ] },
      { t: 'p', text: "He read it twice. *From a distance.* It had been four lanes." }
    ] },
    { t: 'p', text: "He wound the watch on his wrist, by feel, in the dark. Twenty turns." },
    { t: 'p', text: "On the sill, where an envelope had stood in September, his card was propped against the glass. He could not read it from the bunk. He knew what it said. *Footnote: bring the dog a tie.*" },
    { t: 'card', kind: 'time', text: "Phi Lambda Nu · the basement · 11:52 PM" },
    { t: 'p', text: "The party was upstairs. It came through the ceiling as feet and a bass line. At the card table Drew Lindquist had the printout unfolded, with its creases in it, and beside it the house’s own ledger, open to August. He had a ruler under one line of each. His beer had gone warm beside it an hour ago." },
    { t: 'p', text: "Colin sat on the bottom stair with the croquet mallet across his knees. He had come down for a bottle, and had not gone back up." },
    { t: 'p', text: "“It’s the same number,” Drew said. “To the dollar. Twenty-three thousand, four hundred and eleven, sixty. It isn’t rounded. It isn’t a guess. That’s the figure off the sheet I handed out at the first exec meeting of the year. Five copies.”" },
    { t: 'p', text: "There had been five officers at that table in August. There had been five at it on Saturday morning." },
    { t: 'p', text: "“Meaning.”" },
    { t: 'p', text: "“Meaning it didn’t come from the bank, and it didn’t come from the national.” He put the ruler down." },
    { t: 'beat', text: "“Somebody in this house has been giving Zeta our numbers since August.”" },
    { t: 'p', text: "Colin did not answer. Above them, through the floor, a whistle went, once, and forty men laughed." },
    { t: 'beat', text: "Black." },
    { t: 'end', summary: "Five days. A waiting room, a card read in Copenhagen, a child asleep on a couch, two minutes in a doorway, a rail on North Jordan, and a hallway of envelopes. Somebody in your new house has been talking to the old one across the street." }
  ]
});
