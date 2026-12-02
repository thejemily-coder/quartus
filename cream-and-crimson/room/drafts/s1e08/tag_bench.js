PART('tag_bench', {
  title: "Sticky Note",
  location: "The alley behind Kilroy’s on Kirkwood · then Zeta Chi, the second-floor hall",
  time: 'Sun Nov 8, 2009 · 11:58 PM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'p', text: "The box truck was long gone. The empties stood by the back door in a silver row. Brick sat on the step above them in his hoodie, with the LG open against his good ear. His breath showed under the alley light." },
    { t: 'p', text: "It had rung four times. He had counted. He counted everything twice." },
    { t: 'if', cond: "f.brick === 'told'", then: [
      { t: 'p', text: "“He knows.”" },
      { t: 'p', text: "A beat. Somewhere on Kirkwood a car door shut." },
      { t: 'p', text: "“They all do. I told them myself.”" }
    ], else: [
      { t: 'if', cond: "f.brick === 'used'", then: [
        { t: 'p', text: "“He knows—”" },
        { t: 'p', text: "A beat. Somewhere on Kirkwood a car door shut. Then he said exactly what he had been told to say." },
        { t: 'p', text: "“—nothing. Six hours. I had a sick kid in a tank and he carried bales. There’s nothing there.”" }
      ], else: [
        { t: 'p', text: "“He knows.”" },
        { t: 'p', text: "A beat. Somewhere on Kirkwood a car door shut." },
        { t: 'p', text: "“I’m out. Don’t call this phone.”" }
      ] }
    ] },
    { t: 'p', text: "The voice on the other end took its time. It was pleasant. It had all night." },
    { t: 'p', text: "“Then Saturday’s going to be fun.”" },
    { t: 'p', text: "The line closed. Brick stayed on the step with the phone open in his hand, lighting his knee." },
    { t: 'card', kind: 'location', text: "North Jordan Avenue · a second-floor hall" },
    { t: 'p', text: "A green runner down the middle, and closed doors on both sides. A clock with a crowned boar where the twelve should have been said two minutes to midnight." },
    { t: 'p', text: "On the radiator there were ten composition books in a stack, with a name on each cover in a different boy’s hand. The top one lay open to Wednesday. *4:15 to 5:30. McNutt. Room. Studied.* Somebody had gone down the page in blue ink and ticked each line. That line had no tick. It had been underlined, once, with a straightedge." },
    { t: 'p', text: "A navy sleeve came into the lamp. A hand capped a pen and put it in a pocket, behind a small enamel flag." },
    { t: 'p', text: "The hand peeled one yellow note off a pad. It carried the note to the end of the hall, to the last door, which was shut, and pressed it to the wood at eye level with a thumb." },
    { t: 'p', text: "**MAHLER.**" },
    { t: 'p', text: "The thumb straightened it. Then the shoes went away down the runner, and down the main stairs, and a light went off below." },
    { t: 'p', text: "The door stayed shut. Nothing came through it, and nobody went in. There was the radiator, and the clock, and a boy’s name on a yellow square." },
    { t: 'beat', text: "Black." },
    { t: 'card', kind: 'act', text: "“It’s legal.”" },
    { t: 'if', cond: "s['wes.temperFloor'] === 0 && s['wes.temper'] !== 0", then: [ { t: 'set', fx: { setStat: { 'wes.temper': 0 } } } ] },
    { t: 'if', cond: "s['wes.temperFloor'] === 1 && s['wes.temper'] !== 1", then: [ { t: 'set', fx: { setStat: { 'wes.temper': 1 } } } ] },
    { t: 'if', cond: "s['wes.temperFloor'] === 2 && s['wes.temper'] !== 2", then: [ { t: 'set', fx: { setStat: { 'wes.temper': 2 } } } ] },
    { t: 'if', cond: "s['wes.temperFloor'] === 3 && s['wes.temper'] !== 3", then: [ { t: 'set', fx: { setStat: { 'wes.temper': 3 } } } ] },
    { t: 'if', cond: "s['wes.temperFloor'] === 4 && s['wes.temper'] !== 4", then: [ { t: 'set', fx: { setStat: { 'wes.temper': 4 } } } ] },
    { t: 'if', cond: "s['wes.temperFloor'] === 5 && s['wes.temper'] !== 5", then: [ { t: 'set', fx: { setStat: { 'wes.temper': 5 } } } ] },
    { t: 'end', summary: "Seven days. Page forty and page forty-two. For the money. A Mahler at the desk. A cap on the arm of a couch. The blinds up. Legal until 11:41. An hour and twenty-nine minutes. The word is “safe.” Same bench." }
  ]
});
