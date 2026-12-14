// S6E02 stinger — "Somebody Should Have to Know" — TIER-1 ★. Group C. sc 22, target 400, cap 450.
// Fri Sep 10, 2010, 11:30 PM. A porch on East Tenth; a different party. No Wes, no Caroline, no Courtney on the page.
// Rachel Abrams (Pi Theta; a year older than Courtney; clinician-in-training) tells it RIGHT. She quotes Courtney's line only (fixed on every E1 path); she does not quote Wes.
// What Rachel knows (annex; the_tally): he was careful, he shook; no note, no number, no breakfast; Courtney made his bed; the Runcible Spoon told on Sunday's walk;
//    "sorry" four times on the walk home. (The sheet's "he paid, walked her to her door" contradicts E1 and is not used.)
// No PROVISIONAL E1 dependency. End cards: END OF EPISODE TWO. / Next: “The Eleventh.” (season6_shape_PUBLIC.md row 3), then end summary.
// NEVER: Courtney's surname; Wes's name; Caroline; Rachel as a gossip (she is a witness); a moral in the narration; anything after the cut. Flag: s6RachelTells.
PART('stinger', {
  title: "Somebody Should Have to Know",
  location: "Bloomington · a porch on East Tenth",
  time: 'Fri Sep 10, 2010 · 11:30 PM',
  pov: 'rachel',
  heat: 0,
  blocks: [
    { t: 'p', text: "A porch swing, a string of white lights stapled along the gutter, a cooler with the lid off. Five people Rachel Abrams half knew: two Beta O’s, a Zeta’s girlfriend with her phone in her lap, a boy from her stats section. Rachel had one drink. She had had it since ten." },
    { t: 'p', text: "Somebody said “the Lambda.” Somebody said “which one,” and somebody said “the one who goes through girls,” and the Zeta’s girlfriend sat up, and it was going to be told again, wrong, with the parts moved round to make it better." },
    { t: 'p', text: "Rachel told it first." },
    { t: 'p', text: "She told it right. That her friend had asked him, out loud, and he had said yes. That he had been careful the whole time, her friend’s word. That he had been shaking, after, and her friend had thought it was nerves and been sweet about it. That afterward her friend had told him about the Runcible Spoon, the pancakes the size of the plate, the bathtub with the goldfish in it." },
    { t: 'p', text: "“And she goes, ‘Nobody ever takes me to breakfast. I’m not hinting.’” Rachel turned the cup. “And she *was* hinting. She was hinting so hard.”" },
    { t: 'p', text: "The porch laughed. It was the warm kind, at a boy, and it was over in a second. One of the Beta O’s said, “Oh, *no,*” happily." },
    { t: 'p', text: "Rachel did not laugh. She waited until it was done. Then she went on, in the same voice." },
    { t: 'p', text: "That there had been no note. That in the morning he had not been in his own room. That her friend had made his bed before she left, square, with the blanket folded down, because she was a person who made beds. That on Sunday night her friend had sat at a kitchen table on this street and heard herself called *some Pi Theta,* and laughed along so nobody would have to know it was her. That on the walk home she had said sorry four times. Rachel had counted. Sorry for what, nobody could have said." },
    { t: 'p', text: "The laughing had stopped somewhere in the middle of that, a piece at a time. The boy from stats looked at the cooler. The Zeta’s girlfriend had her phone up, her thumb over it; then she put it face down on her knee and left it there." },
    { t: 'p', text: "Nobody said anything for a while. The lights buzzed along the gutter. Down Tenth a car door shut, and somebody laughed at another party, about something else." },
    { t: 'p', text: "Rachel looked into the cup she had not drunk from." },
    { t: 'p', text: "“She’s the nicest person in my house,” she said, to no one. “Somebody should have to know that.”" },
    { t: 'set', fx: { flag: { s6RachelTells: true } } },
    { t: 'card', kind: 'act', text: "END OF EPISODE TWO." },
    { t: 'card', kind: 'act', text: "Next: “The Eleventh.”" },
    { t: 'end', summary: "Two coffees in a window seat, and a parking lot with the engine running. A lamp that went out in its own window. A desk on a Sunday, a tally at a kitchen table, a sentence and the salt at a sorority dinner. A column taken on a holiday, and a sixth that was not asked for. A fire escape on a Tuesday; a walk where the paving stopped; a door chosen for the men standing on it. A word in purple, crossed out. A program, a paper she is married to, a reason said aloud in a dark car. A girl asked for the bread. Season Six is two weeks old." }
  ]
});
