// S5E04 river_girl — TIER-1 (Hannah; non-sexual) — cap 500. A TELLING, NO NIGHT.
// Mon Jun 28, 2010, 6:25 PM. The Reyes side door, Noblesville. She goes in at seven. About forty-four hours after Madison; her next night is July.
// m11 s5e04m11_river (place | school | order) -> s5HannahToldImmy. VERBATIM: "Okay. River girl." (built on May 31's "Speedway girl."; Wes does not remark).
// She looks at him for the length of a pulse check, picks up her bag and goes to work. That is the scene.
// PROVISIONAL E3 READS: none.
// Flags: s5HannahToldImmy, s5HannahRiverGirl.
// NEVER: a night; a third question about anything; a grade; a joke about staffing (spent Jun 9); a name; Caroline; Piper.
PART('river_girl', {
  title: "River Girl",
  location: "Noblesville · the Reyes house, the side door",
  time: 'Mon Jun 28, 2010 · 6:25 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "It was ninety-one degrees at twenty-five past six, and the gravel gave it back. The Camry was nose out. Hannah sat on the side step in her uniform, lacing the second boot, with her bag beside her and her hair pinned up wet. She saw the Accord turn in, and saw what he was wearing, which was the site, and finished the knot." },
    { t: 'p', text: "“It’s not a Monday I’ve got,” she said. “So it’s the other thing.”" },
    { t: 'p', text: "“It’s the other thing.”" },
    { t: 'p', text: "She put her forearms on her knees and waited. He stood where he had stood two weeks before." },
    { t: 'choice', id: 's5e04m11_river', style: 'dialogue', prompt: "*Forty-four hours. She went in at seven.*", options: [
      { tag: 'Place and day', text: "The place and the day.",
        fx: { flag: { s5HannahToldImmy: 'place', s5HannahRiverGirl: true }, log: "Mon Jun 28, Hannah's side door. Told her inside two days: Saturday, Madison, on the river, somebody from school." },
        blocks: [
          { t: 'p', text: "“Saturday. Madison, down on the Ohio. I stayed over,” he said. “She’s somebody from school. It isn’t Speedway.”" }
        ] },
      { tag: 'Short', text: "“Madison. Saturday. Someone I knew at school.”",
        fx: { flag: { s5HannahToldImmy: 'school', s5HannahRiverGirl: true }, log: "Mon Jun 28, Hannah's side door. Told her inside two days, in three pieces: Madison. Saturday. Someone I knew at school." },
        blocks: [
          { t: 'p', text: "“Madison. Saturday. Someone I knew at school.”" },
          { t: 'p', text: "It was on the river, he added, since she would want the map. A different person from Speedway." }
        ] },
      { tag: 'In order', text: "In order, as before.",
        fx: { flag: { s5HannahToldImmy: 'order', s5HannahRiverGirl: true }, log: "Mon Jun 28, Hannah's side door. Told her inside two days, in order: drove to Madison Saturday, on the river; somebody from school; home Sunday." },
        blocks: [
          { t: 'p', text: "“Saturday I drove down to Madison. It’s on the river. I was with somebody from school, not the one in Speedway. I came home Sunday morning.”" }
        ] }
    ] },
    { t: 'p', text: "Hannah looked at him. It was the look she gave a wrist, steady and unhurried and entirely without opinion, and it went on for about as long as she would have needed to be sure of a count. He stood still for it. Whatever number she got, she kept." },
    { t: 'p', text: "“Okay,” she said. “River girl.”" },
    { t: 'p', text: "She picked up her bag and stood, and went past him to the car. The belt sang. She lifted two fingers off the wheel as she pulled out, the way she would have done to anybody on that road, and went to work." },
    { t: 'p', text: "He was back in the Accord by half past. The whole of it had taken less time than the boot. It was the third time that month he had stood on that gravel or that stair and said a place and a day, and it had not got heavier. He had expected it to." }
  ],
  next: 'the_statement'
});
