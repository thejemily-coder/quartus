// S3E01 tag_meeting — TIER-1 tag. Camera only, exterior, under 300 words. The episode's one cold beat.
// whitney.interest 7 -> 8 by set (cap 20). No other stat. END summary and card say nothing of this scene.
PART('tag_meeting', {
  title: "You’ll Know the House",
  location: "The Kappa Rho house, North Jordan Avenue · the chapter room",
  time: 'Thu Jan 14, 2010 · 7:26 PM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "Four hours earlier" },
    { t: 'p', text: "Twenty-six girls sat on a cream carpet in rows, ankles to one side, with pins on their collars and handbooks open on their knees. A paddle rack ran along one wall. The curtains were drawn." },
    { t: 'p', text: "A woman of twenty-seven in winter white stood at the front. She had one index card, and she did not look at it." },
    { t: 'p', text: "“Composite proofs are Tuesday. Wear the cream. And I’m told every check has cleared, which is a first for this house, so thank your mothers.”" },
    { t: 'p', text: "A laugh went along the rows. It was the right size." },
    { t: 'p', text: "“One thing more.” It was the same voice, and it was pleasant. “This term the chapter asks its new members to have no association with members held in abeyance at a chapter under review. There is one. You’ll know the house.”" },
    { t: 'p', text: "She said it to twenty-six girls. For the length of the last sentence she said it to one of them. Then she smiled at them all." },
    { t: 'p', text: "In the third row a girl with a straight back uncapped a pen. She wrote the date at the top of a clean page, *January 14,* and nothing under it. She looked at the front of the room, as everyone did." },
    { t: 'p', text: "Two seats along, a blonde with a planner had turned to a page already begun. The last line on it read:" },
    { t: 'beat', text: "*1/12. Ballantine. Daylight. Under three.*" },
    { t: 'p', text: "She wrote a line under it, small and level." },
    { t: 'p', text: "The pen capped." },
    { t: 'if', cond: "(s['whitney.interest'] || 0) < 8", then: [
      { t: 'set', fx: { setStat: { 'whitney.interest': 8 } } }
    ] },
    { t: 'card', kind: 'act', text: "END OF EPISODE ONE. Next: “Scoreboard.”" },
    { t: 'end', summary: "Monday she ran. At 10:52 the desk reopened. Four nights, four calls, none of them long. A Tuesday at the front desk. A form from Lowell. A whiteboard with a number on it." }
  ]
});
