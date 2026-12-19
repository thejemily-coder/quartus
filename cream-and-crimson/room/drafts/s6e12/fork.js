// S6E12 fork — "The Fork" — TIER-1 cutaway inset (Group A). sc 16, target ~300. Wes ABSENT. EXTERIOR ONLY.
// SUN Nov 7, 2010, 6:30-6:52 PM. Kappa Rho, the dining room. Bible: Caroline sets down her fork; Kasia looks away.
// DECISIONS S6E12-4, -5, -B4: ONLY *That was careless of me.* is sent (no *Corrections.*). Caroline says nothing false, with no contractions.
// Kasia does not speak. Natalie learns nothing. Meghan connects nothing aloud (her post W7-4 went up at 6:26). Mrs. Pemberton says grace.
// The text is given as prose here; it lands on Wes's phone at the top of D's sunday_feed (one phone item, not two).
// Effects: s6Fork, s6CarelessText; kasia.guard +1 (< 30). D's sunday_feed opens on the text and does not answer it.
PART('fork', {
  title: "The Fork",
  location: "Kappa Rho · the dining room",
  time: 'Sun Nov 7, 2010 · 6:30 PM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'p', text: "Sunday dinner at Kappa Rho sat thirty-two at three tables. Mrs. Pemberton said the grace, as she had said it for twenty-seven years, and thirty-two napkins went into laps." },
    { t: 'p', text: "Meghan Doyle was two seats down from the head of the middle table. She had her phone under the cloth. She looked up from it, pleased, and spoke to the table in general." },
    { t: 'p', text: "“Piper Stroud told the whole row this afternoon nobody did anything wrong. In her own words. So that’s that.”" },
    { t: 'p', text: "Caroline Whitlock set down her fork." },
    { t: 'p', text: "She laid it on the plate with the tines down, and squared it with one finger against the edge of the roast. Three sentences were said at the table after that. One was about the Taus and one was about Panhel and one was about the potatoes. None of them was hers. She did not pick up the fork during any of them." },
    { t: 'set', fx: { flag: { s6Fork: true } } },
    { t: 'p', text: "Kasia Kowalczyk, across from her and one down, looked away. She looked at the window, where there was nothing but the dining room in the black glass. She had the ring in. She put one finger to it and turned it once. She did not look at Caroline again for the rest of the course, and she did not say a word." },
    { t: 'if', cond: "(s['kasia.guard'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'kasia.guard': 1 } } } ] },
    { t: 'p', text: "Natalie Weller sat opposite, with her pink BlackBerry beside her plate. “That’s really decent of her,” she said. She meant it. She looked at Caroline to see whether she agreed." },
    { t: 'p', text: "“It is the most decent thing I have heard this week,” Caroline said." },
    { t: 'p', text: "Natalie nodded and passed the rolls." },
    { t: 'p', text: "Under the tablecloth, in her lap, Caroline had the Torch. She typed with both thumbs and without looking down. The clock on the sideboard said 6:52." },
    { t: 'p', text: "***That was careless of me.***" },
    { t: 'p', text: "She pressed send." },
    { t: 'set', fx: { flag: { s6CarelessText: true } } },
    { t: 'p', text: "She put the phone face down beside the bread plate. She picked up the fork." }
  ],
  next: 'sunday_feed'
});
