// S3E01 cut_pin — TIER-1 cutaway. Camera only, no interior, under 300 words. No stat.
PART('cut_pin', {
  title: "The Stairs",
  location: "The Kappa Rho house, North Jordan Avenue · the front hall, then the back stairs",
  time: 'Mon Jan 11, 2010 · 10:35 AM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'set', fx: { flag: { motherSecond: true } } },
    { t: 'p', text: "The front hall held a hundred girls and one song. It had hand motions. A girl by the coat rack was doing the motions to a different song, with conviction." },
    { t: 'p', text: "A cream runner went up the stairs under brass rods. The banister had been polished by seventy years of hands." },
    { t: 'p', text: "On the fourth step a woman of twenty-seven in winter white was pinning a gold lamb to a cream collar. She did it pleasantly, and exactly, and the pin went in level the first time." },
    { t: 'p', text: "“Your mother wore this pin,” she said. “We are so glad, given everything, to have a Whitlock on these stairs again.”" },
    { t: 'p', text: "“Thank you,” the girl said, in the voice for it." },
    { t: 'card', kind: 'time', text: "11:32 AM" },
    { t: 'p', text: "The back stairs, by the kitchen. They were narrow, with rubber treads. The song was a wall away. Somebody was running a tap." },
    { t: 'p', text: "The same girl stood on the third step, alone, with a BlackBerry at her ear. She stood very straight." },
    { t: 'p', text: "“I called the moment I could, Mother.”" },
    { t: 'p', text: "There was a pause the length of someone else’s sentence." },
    { t: 'p', text: "“Yes. On the stairs.”" },
    { t: 'p', text: "She lowered the phone. For one second the screen was toward the stairwell." },
    { t: 'if', cond: "f.handCount === 'none'", then: [
      { t: 'beat', text: "*Sent Items. 10:52 AM. 10:52 AM. 10:52 AM. 10:52 AM.*" }
    ], else: [
      { t: 'beat', text: "*Sent Items. 10:58 AM. 10:52 AM. 10:52 AM. 10:52 AM. 10:52 AM.*" }
    ] },
    { t: 'beat', text: "*Under them, one outgoing call. 11:32 AM.*" },
    { t: 'p', text: "Then her thumb, and it was dark." }
  ],
  next: 'seminar_nine'
});
