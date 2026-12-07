// S3E07 tag_rose — "Thirty-Five" — TIER-1 cutaway, the tag (Group A, the desk). Ruth Ann's pov, EXTERIOR: no line from her, no thought
// of hers on the page, and no contractions anywhere in the narration. The card steps back a night and says so.
// THE SEASON'S LAST PERMITTED UNGUARDED MOMENT: one rose out, looked at, put back; the next one moved a quarter-inch. What Caroline does,
// never what she feels. No card is read (there are none); Reid's name is not said. Her one line is verbatim.
// POST-SHEET ADDITION (Wes's Valentine): the timer from item_1157 is on the desk in the same words ("a white wind-up kitchen timer with
// a dial that went to sixty"), set apart, squared to the edge, not wound. Placement only: she does not touch it or look at it, Ruth Ann
// does not know whose it is, and the page does not say. It is not a second tell.
// Fixed fx: caroline.jealous +1 (clamp 20) -> 12; roseSeen:true. The count (35) agrees with calls.count as of the 12:20 call (#35).
PART('tag_rose', {
  title: "Thirty-Five",
  location: "Read Center · their room",
  time: 'Sun Feb 14, 2010 · 11:40 PM',
  pov: 'ruthann',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "THE NIGHT BEFORE. SUNDAY, 11:40 PM. READ CENTER." },
    { t: 'p', text: "Ruth Ann Yoder stood in the doorway with the kettle, come from the hall kitchen. She did not go in yet." },
    { t: 'p', text: "On her roommate’s desk stood a glass pitcher from the dining hall with twelve roses in it, and none of the cards. Beside the pitcher, set apart from the roses and squared to the desk’s edge, sat a white wind-up kitchen timer with a dial that went to sixty. The cream sweater hung over the chair. The camel coat lay on the bed with a telephone on top of it." },
    { t: 'p', text: "Her roommate was standing at the desk with her back to the door." },
    { t: 'p', text: "She took one rose out of the pitcher. One. She held it by the stem, below the lowest thorn, and looked at it. It was not long. It was long enough that the kettle ticked twice as it cooled." },
    { t: 'p', text: "She put it back among the others, where it had been. Then she moved the next one a quarter-inch, so that the place did not show." },
    { t: 'p', text: "She picked up the coat, and the telephone, and turned, and saw Ruth Ann." },
    { t: 'p', text: "“Don’t wait up,” Caroline said, in exactly her usual voice. “It will be ten minutes.”" },
    { t: 'p', text: "It was never ten minutes. Ruth Ann stepped aside." },
    { t: 'p', text: "Out the window, in the lot light, it had begun to snow." },
    { t: 'p', text: "Ruth Ann set the kettle down. She opened the anatomy text to the back endpaper, where there was a column in blue ink, in fives. She added a stroke. She counted the column with the cap of the pen, without moving her lips." },
    { t: 'beat', text: "Thirty-five." },
    { t: 'p', text: "She capped the pen." },
    { t: 'if', cond: "(s['caroline.jealous'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'caroline.jealous': 1 } } } ] },
    { t: 'set', fx: { flag: { roseSeen: true } } },
    { t: 'card', kind: 'act', text: "END OF EPISODE SEVEN. Next: “Brother.”" },
    { t: 'end', summary: "Thursday four coffees on a bench, forty minutes in a parked car, five minutes on a chair, and a haircut. Friday a wall with nothing coming through it. Saturday one, said out loud, and two clipboards. Sunday nineteen dozen roses on one side of Jordan Avenue and a pickle on the other, a trophy on a shelf, and one item at three minutes to twelve. Monday snow, a hill behind the stadium, and a collarbone." }
  ]
});
