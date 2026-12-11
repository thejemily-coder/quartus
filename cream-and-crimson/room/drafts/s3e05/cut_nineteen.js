// S3E05 cut_nineteen — TIER-1 cutaway + desk text. Caroline cutaway 1 of 2: exterior, no interior, no tell, under 300 words on every road.
// Plant P27 verbatim ("Nineteen." / "Your sister was—" / "I know how old she was." / "Yes. You would."). The cheek is a laugh, not jealousy.
// Reads bday19 (print | book | call; print is the fallback). The ad text is ids_counter's, verbatim; the inch is quoted nowhere here.
// CALL receipt: the sheet's "with a correspondent" is rendered "with the source" (the word 'correspondent' must not appear before Friday).
// pov is 'ensemble' for the cutaway half; the 3:42 PM half is Wes's (one PART per scene id; assembler may restyle).
// Then Wes, 3:42 PM, the Ballantine steps: the receipt in three road variants, verbatim from the sheet. She never writes "thank you".
// Post-air patch: on courtToldCaroline 'told' only, one exterior detail (the toast gets eaten). Still under 300 words on every road.
// No fx but the log. No new flags. "Filed with nineteen" is not explained; he does not understand it.
PART('cut_nineteen', {
  title: "One Column Inch",
  location: "Read Center, the dining hall · then Ballantine Hall, the front steps",
  time: 'Wed Feb 3, 2010 · 8:10 AM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'p', text: "Read’s dining hall, ten past eight. A waffle iron with a line at it. At a table for four, two girls and a newspaper." },
    { t: 'p', text: "The one with the braid had the paper. The other had dry toast, tea, and a BlackBerry face down by the tray. It buzzed. She looked at the name and answered with her back straight." },
    { t: 'p', text: "“Good morning, Nonny.”" },
    { t: 'p', text: "The voice at the other end was small and exact, and carried." },
    { t: 'p', text: "“Nineteen,” it said. “Your sister was—”" },
    { t: 'p', text: "“I know how old she was.”" },
    { t: 'p', text: "“Yes. You would.”" },
    { t: 'p', text: "The girl with the braid turned a page." },
    { t: 'p', text: "“Thank you for the check. It came Monday. I’ll write.” She listened. “Yes. I will. Goodbye.”" },
    { t: 'p', text: "She hung up, and squared the telephone to the edge of the tray." },
    { t: 'if', cond: "f.courtToldCaroline === 'told'", then: [
      { t: 'p', text: "Then she ate the toast, both slices, crusts and all. The girl with the braid looked at the plate twice." }
    ] },
    { t: 'if', cond: "f.bday19 === 'book'", then: [
      { t: 'p', text: "Beside the tray lay a small handbook, closed. There was a rubber band around it, the wide kind, doubled. There had been no rubber band yesterday." },
      { t: 'p', text: "The girl with the braid looked at the rubber band over the top of the classifieds. She looked at it for about as long as a line of type. She asked nothing, and went back to the legal notices." }
    ], else: [
      { t: 'if', cond: "f.bday19 === 'call'", then: [
        { t: 'p', text: "There was nothing else on the tray. She drank some of the tea." },
        { t: 'p', text: "“Does newsprint yellow faster flat or folded?”" },
        { t: 'p', text: "“Folded. It goes first at the crease.” The paper came down an inch. “Why.”" },
        { t: 'p', text: "“No reason.”" },
        { t: 'p', text: "The girl with the braid looked at her for one second longer than the answer needed. She asked nothing more. The paper went back up." }
      ], else: [
        { t: 'p', text: "“Someone has purchased a correction of a thing that was not wrong,” said the girl with the braid. She turned the paper around." },
        { t: 'p', text: "***CORRECTION:** A birthday reported as Feb. 3 is accurate. The source regrets nothing. See also Feb. 3, 1984, p. 2.*" },
        { t: 'p', text: "The other girl read it. The inside of her left cheek went in and stayed in, which was what she did in a dining hall instead of laughing." },
        { t: 'p', text: "“May I borrow the page.”" },
        { t: 'p', text: "“You may keep the page. I have read it.”" },
        { t: 'p', text: "She folded it once. The girl with the braid watched her do it and asked nothing." },
        { t: 'card', kind: 'time', text: "1:50 PM" },
        { t: 'p', text: "The ground floor of Wells. A microfilm reader, lit. A camel coat on the chair back; a box marked in pencil, *1984.* Her back, and the light, and a reel going slowly, and then not going." }
      ] }
    ] },
    { t: 'card', kind: 'time', text: "3:42 PM" },
    { t: 'p', text: "Wes was on the front steps of Ballantine with eleven minutes between a lecture and a discussion section, eating a granola bar that had been in his coat since January. The sky was the color of the steps. The phone went in his pocket. One buzz. A text, in daylight, on a Wednesday. The desk did not text in daylight." },
    { t: 'if', cond: "f.bday19 === 'book'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
        { from: 'CORRECTIONS DESK', text: "The desk acknowledges receipt of one column inch, dated. Provenance unknown. Condition good. It was cut straight. It will remain where it was found. No reply requested.", time: '3:42 PM' }
      ] },
      { t: 'p', text: "He read it standing up, and then sat down on the cold step and read it again. *Provenance unknown.* She knew the provenance. She had known it since a silence on a stair, and she was not going to put it in writing on a telephone. So the desk had received an inch from nobody, and was keeping it, and had told nobody so, at 3:42 in the afternoon." },
      { t: 'p', text: "*It will remain where it was found.* Behind a card with his initials on it three times, on a page she opened most nights. He thought about that for a while, with the granola bar going soft in his hand. She had not said thank you. The desk did not. It said where a thing was kept." }
    ], else: [
      { t: 'if', cond: "f.bday19 === 'call'", then: [
        { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
          { from: 'CORRECTIONS DESK', text: "The desk confirms one column inch on deposit with the source. The desk has taken advice and is advised: flat, not folded, away from light. No reply requested.", time: '3:42 PM' }
        ] },
        { t: 'p', text: "He read it standing up, and then sat down on the cold step and read it again. She had gone and asked somebody. She had spent some part of her birthday finding out how you kept a piece of newspaper, on behalf of a piece of newspaper she had never seen, and then she had sent him the storage instructions like a bank. She had not said thank you. The desk did not. It said how a thing was to be kept, and by whom, and for how long was not on the form." },
        { t: 'p', text: "*On deposit.* It was hers, then. It was hers and he had it, and both of those were in writing. The inch was in the Morrow, on his desk, flat, in the dark. He had got all three without being told, and he was more pleased about that than a person ought to be about a book." }
      ], else: [
        { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
          { from: 'CORRECTIONS DESK', text: "The desk acknowledges one notice, twelve words and a citation, published this date. The citation has been checked against the film and found accurate. The notice has been cut out. It was cut straight. It is filed with nineteen. No reply requested.", time: '3:42 PM' }
        ] },
        { t: 'p', text: "He read it standing up, and then sat down on the cold step and read it again. *Checked against the film.* She had gone to Wells. She had spent some part of her birthday at a microfilm reader, turning 1984 past herself a day at a time until she got to a Friday, to see whether he had made it up. He had known she would. He had not known it would feel like that to be checked." },
        { t: 'p', text: "*It is filed with nineteen.* He did not know what that meant. Nineteen what; her age, a page, a folder with a number on it. He turned it over twice and it stayed shut. The desk had a filing system and he had never been shown it, and that was all right. It was filed. It was with something." }
      ] }
    ] },
    { t: 'p', text: "No reply requested. He had written that to her fifteen hours ago and she had called inside a minute. He put the phone in his coat and did not reply, because one of them ought to be able to follow an instruction." },
    { t: 'p', text: "The bell in the Student Building went a quarter to four. He went in." },
    { t: 'if', cond: "f.bday19 !== 'book' && f.bday19 !== 'call'", then: [
      { t: 'card', kind: 'time', text: "7:30 PM" },
      { t: 'p', text: "That evening he took the *Daily Student* he had carried around all day and laid it flat on the desk, and cut the twelve words out of it with Isaiah’s scissors, along the rules. He pinned it to the corkboard. The other one stayed flat at the back of the Morrow. Two boxes, twenty-six years apart, the same inch, one on a wall and one in a book. Isaiah looked at them from his bed, and at him, and decided against it." }
    ], else: [
      { t: 'p', text: "The corkboard over his desk got nothing new that night. There was a bus schedule on it, and a laundry card, and a volleyball roster with a sunflower drawn in the corner by somebody else." }
    ] },
    { t: 'set', fx: { log: "Wed Feb 3. Received. No reply requested." } }
  ],
  next: 'franklin_owen'
});
