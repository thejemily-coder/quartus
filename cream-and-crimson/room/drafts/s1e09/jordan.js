PART('jordan', {
  title: "Crossing",
  location: "North Jordan Avenue · Lambda Nu’s porch · Zeta’s back lot",
  time: 'Sat Nov 14, 2009 · 1:04 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'if', cond: "f.sullyRoad === 'wait'", then: [
      { t: 'p', text: "He would not be able to say afterward how he got up Jordan. He would have pieces. His own breath. A car going the other way, slow, with its windows down and a piano coming out of it, the song everybody had had on for a month, about a city that was not this one. His shoes, loud, on a street with nobody on it, because four thousand people were somewhere else and he had been standing with them." },
      { t: 'p', text: "A porch on his left with no letters over it. Three paler shapes on the brick where they had hung for forty-seven years. A man on the top step in a Kentucky cap, with a coffee, and an old dog’s head on his boot, because somebody has to keep a house." },
      { t: 'p', text: "Tack saw one pledge come up the middle of the avenue at a dead run and not turn in at his own walk. He saw which way the boy went instead." },
      { t: 'p', text: "Wes did not look at the porch. He had it on the back of his neck anyway, like weather. If he had looked he would have had to say something, and it would have been the first true thing he had told that man in a week. *Can’t yet,* he had said, on a limestone wall. He had thought *yet* meant Sunday." }
    ], else: [
      { t: 'p', text: "Brick put the Ram against the curb on their own side and killed the lights. The engine ticked. Jordan was empty the way a street is only when four thousand people are somewhere else: no porches lit, no music, a red cup rolling in the gutter with nobody to have dropped it." },
      { t: 'p', text: "A car went by slow with its windows down, and the song everybody had had on for a month came out of it and went up the street. A piano, and a woman singing about a city that was not this one." },
      { t: 'p', text: "Lambda Nu’s porch had no letters over it. There were three paler shapes on the brick where they had hung for forty-seven years. Tack was on the top step in the Kentucky cap with a coffee, and Herman B’s head was on his boot, because somebody has to keep a house. He saw two men get out of a truck and not come up the walk. He saw which way they went instead." },
      { t: 'if', cond: "f.sullyRoad === 'teo'", then: [
        { t: 'p', text: "Wes had his hands in the pockets of a jacket that was not his. He had been told to, and he was finding that it helped, the way a seatbelt does: you only notice it when you move." }
      ] },
      { t: 'p', text: "He did not look at the porch. If he looked he would have to say something, and anything he said would be the first true thing he had told that man in a week. *Can’t yet,* he had said, on a limestone wall on Wednesday. He felt the look on the back of his neck like weather." }
    ] },
    { t: 'set', fx: { stat: { 'wes.temper': -1 } } },
    { t: 'p', text: "Behind him a coffee cup was set down on a porch rail. He heard how exactly it was set down. There was a can of pop on that rail already, unopened, with a note under it in a girl’s capitals that Tack had been meaning to read all week." },
    { t: 'p', text: "On Wednesday night he had planted four yard signs from the sidewalk, and kept eleven inches of concrete between his shoes and that lawn, because somebody had asked him to stay on this side of that street. He stepped off the curb now. It was only a curb. He did not feel anything until he was on the other one." },
    { t: 'if', cond: "f.sullyRoad === 'wait'", then: [
      { t: 'p', text: "There was no Brick in the back lot. There was a steel door with no handle on the outside, propped open with half a paving brick, and a rectangle of bad light. He went through it without stopping and took the stairs down two at a time." }
    ], else: [
      { t: 'p', text: "Zeta’s back lot held nine cars and a dumpster with a boar stenciled on it. There was a steel door with no handle on the outside. Somebody had propped it with half a paving brick. Brick looked at the brick. He had looked at it every Tuesday since August, and he had never once seen the joke." },
      { t: 'p', text: "“Tuesdays and Saturdays,” he said. His voice had gone low and flat. It was a voice for this lot. “You stay behind me till we’re down. I’m the bench. You’re what I brought.”" },
      { t: 'p', text: "“And after we’re down?”" },
      { t: 'p', text: "“After we’re down I don’t know you real well.” He put his hand flat on the door. “Don’t take that personal.”" }
    ] },
    { t: 'p', text: "From below: a bass line coming through a floor, and men laughing." }
  ],
  next: 'den'
});
