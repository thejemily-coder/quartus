// S6E01 breakfast — "Breakfast" — TIER-1 ★ · CAROLINE EXTERIOR CUTAWAY (Planning Q5: the grapevine first). Group C. sc 15, cap 1,000, target 950.
// Fri Sep 3, 2010, 7:30 AM. The Kappa Rho dining room. Wes is not in the scene.
// CAMERA ONLY: no thought, feeling, decision or wish of hers is narrated. No flinch, pallor, tear or set jaw. The only sign: the pencil going over
//   a mark it has already made; the cup stopping and completing its trip; the cup left two-thirds full.
// Meghan Doyle† (a junior; first mention full name; BlackBerry) tells it: the pong, the Evansville kid, "the backup boyfriend" at full volume, Kincaid
//   going off, the twist quoted per s6TwistName (full | first | last; all three written), then the Pi Theta: "Courtney something. Yellow dress. Third floor."
//   REV (DECISIONS, the function after the blow-up): Meghan's story includes that Caroline went back on his arm and stayed there; Meghan gives the house's own
//   reading aloud; Caroline takes it with one dry line (exterior; the logic is not explained by the narration).
//   Caroline hears the first name once and never says it. Whitney: one look at the cup, no words. Kasia: does not look at her, says nothing.
// The errand: "an errand", nothing more (Group A owns the lamp). Not linked to the news by the narration.
// DEVIATION: the sheet's "She got in from Zeta at two" is not stated (the house locks at one, right_porch); the page says only that nobody knew when.
// fx caroline.jealous +1 (guarded 40, her side). Flag s6CaroKnowsCourtney.
PART('breakfast', {
  title: "Breakfast",
  location: "Bloomington · the Kappa Rho house, the dining room",
  time: 'Fri Sep 3, 2010 · 7:30 AM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'location', text: "KAPPA RHO" },
    { t: 'p', text: "The dining room ran the depth of the house, and at half past seven on a Friday it was mostly a queue. There was a coffee urn on the sideboard with eleven girls waiting at it in a line that bent round a chair. There were long tables with white cloths, and a bowl of zinnias in the middle of each, and scrambled eggs in a chafing dish, and a tray of bacon going limp under a lamp. Some of the girls were in what they had slept in. Some were dressed for an eight o’clock. One was asleep sitting up, holding a spoon." },
    { t: 'p', text: "Caroline Whitlock sat at the end of the second table, dressed. White shirt, the small gold watch. She had the *Daily Student* folded open to page five beside her plate, and a pencil, and a cup of coffee in a saucer. There was toast on the plate, and she had eaten one corner of it. Nobody at the table knew what time she had come in the night before, and nobody asked." },
    { t: 'p', text: "Meghan Doyle sat down across from her and one seat over, with a plate and a story. Meghan was a junior from Columbus with a laugh that carried and a BlackBerry she set face up beside her fork, so that it could join in. She had been at Lambda Nu last night with a Beta Omicron." },
    { t: 'p', text: "“Okay, so,” said Meghan, to the table." },
    { t: 'p', text: "She told it well. She told it in order. The beer pong in the back. The Beta Omicron kid from Evansville, who was a friend of her date’s and kind of a lot. What the kid had said, which Meghan gave at full volume, because it was the whole point and the point should be heard: “*Whitlock brought the backup boyfriend. Where’s the starter?*”" },
    { t: 'p', text: "Two girls at the next table turned round. Meghan acknowledged them with her fork." },
    { t: 'if', cond: "f.s6Defense === 'again'", then: [
      { t: 'p', text: "“And Kincaid goes, ‘*Say it again. Say it to me.*’ And nobody said it again. Nobody.” Down the table Caroline’s pencil stopped on page five, and went on." }
    ], else: [
      { t: 'p', text: "“And Kincaid goes, ‘*Say her name right.*’ Like he was correcting a roll call.” Down the table Caroline’s pencil stopped on page five, and went on." }
    ] },
    { t: 'p', text: "“And he just *goes off.* Like, I have never seen him say five words, and he’s in this kid’s face, like this close, and everybody’s just—” She made a face of a crowd going still. “And then he’s like—”" },
    { t: 'if', cond: "f.s6TwistName === 'first'", then: [
      { t: 'p', text: "She put her hand flat on the cloth. “‘*Reid is my friend.*’ Just like that. Just Reid. Like you’d say it about your brother.”" }
    ] },
    { t: 'if', cond: "f.s6TwistName === 'last'", then: [
      { t: 'p', text: "She put her hand flat on the cloth. “‘*Halloran’s my friend.*’ Like that. Last name. Like they were in a war together.”" }
    ] },
    { t: 'if', cond: "f.s6TwistName !== 'first' && f.s6TwistName !== 'last'", then: [
      { t: 'p', text: "She put her hand flat on the cloth. “‘*Reid Halloran is my friend.*’ The whole name. Like he was swearing it in.”" }
    ] },
    { t: 'p', text: "“And *Caroline.*” Meghan aimed the fork down the table, as at an exhibit. “Goes right back on his arm. Stays there, like, the whole rest of the night. Which, thank you. Because you walk off right then, and that kid was right.”" },
    { t: 'p', text: "The table made the sound a table makes when a story has done its job. Somebody said *stop.* Somebody said that was so sweet. Somebody at the far end said Reid was lucky, and somebody next to her said so was Caroline, and two or three heads turned down the table toward the end of it." },
    { t: 'p', text: "“I was there,” said Caroline, pleasantly. “It was louder in person. And it is a perfectly good arm. I saw no reason to give it up on the say-so of Evansville.”" },
    { t: 'p', text: "They laughed. It was the laugh of a house that has been told it was right." },
    { t: 'p', text: "She turned a page. Then she turned it back to five." },
    { t: 'p', text: "Meghan was not finished. Meghan had been saving the best part, and she leaned in to deliver it, and lowered her voice in the way that makes a whole table lean in after it." },
    { t: 'p', text: "“And *then.* Like an hour later. He takes this Pi Theta up the stairs. In front of everybody. Like, everybody. I was on the landing. Courtney something. Yellow dress.” She held up three fingers. “Third floor.”" },
    { t: 'p', text: "Caroline’s cup was halfway to her mouth." },
    { t: 'p', text: "It stopped there. It stopped for about as long as it takes to read a short word. Then it completed the trip. She drank. She set the cup back down in its saucer and it made no sound at all, which in that room, with that china, took some doing. Her eyes had not left page five." },
    { t: 'p', text: "The pencil made a mark in the margin, beside the third column. Then it made a second mark, in the same place, on top of the first." },
    { t: 'if', cond: "(s['caroline.jealous'] || 0) < 40", then: [ { t: 'set', fx: { stat: { 'caroline.jealous': 1 } } } ] },
    { t: 'set', fx: { flag: { s6CaroKnowsCourtney: true } } },
    { t: 'p', text: "“Defends the family,” said Meghan, sitting back, satisfied, “and then closes.”" },
    { t: 'p', text: "At the far end of the table Whitney Blanton was eating a grapefruit with a serrated spoon. She lifted her eyes from it. They went to Caroline’s cup in its saucer, and rested there, and came back to the grapefruit. She said nothing. She added nothing. She went on with the grapefruit, section by section, as she did everything, in order." },
    { t: 'p', text: "Kasia Kowalczyk was two seats down from Caroline, with a bowl of cereal and her camera strap round her wrist. She did not look at Caroline at all. She looked at her cereal with great attention, the whole time, as she had once looked at an empty sky." },
    { t: 'p', text: "“I mean,” said Meghan, “good for him?”" },
    { t: 'p', text: "“I should think so,” said Caroline. Her voice was level. It was the voice in which she ordered from a menu. “Is there more of the bacon?”" },
    { t: 'p', text: "There was more of the bacon. Somebody passed the tray down the table to her, hand to hand, and it arrived at her elbow, and she looked at it and did not take any, and somebody took it away again." },
    { t: 'p', text: "Meghan had moved on to her date, who had a boat." },
    { t: 'p', text: "Caroline folded the paper along its creases with the pencil inside it. She stood and pushed her chair in square to the table, and said to the room in general, in a carrying voice that did not interrupt anybody, that if anyone needed the Saab moved off the street for the weekend they should say so before tonight, because she had an errand." },
    { t: 'p', text: "Nobody needed it moved. She went out of the dining room and up the front stairs, not quickly, with the paper under her arm." },
    { t: 'p', text: "Her cup stayed on the table in its saucer. It was two-thirds full. Whitney looked at it once more on her way past to the urn, and did not move it either." }
  ],
  next: 'annex'
});
