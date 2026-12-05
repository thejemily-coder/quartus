PART('cut_carrow', {
  title: "A Very Quiet January",
  location: "The Kappa Rho house, North Jordan Avenue · the front hall and stairs",
  time: 'Fri Jan 8, 2010 · 9:40 PM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'p', text: "The Tudor on Jordan was cream and gold, and every lamp in it was lit. There was ivy to the eaves, with snow lying along each leaf. From the street the house looked like an invitation that had been engraved." },
    { t: 'p', text: "Inside the front door there was a table, and on the table a wicker basket. A girl with a clipboard stood over it. She had a list of names and a column of small squares, and every square had a check in it." },
    { t: 'p', text: "There were forty telephones in the basket. They lay face down, as they had been handed over, one on another, like dominoes turned down. Flips, sliders, a pink one with a charm on it. They had been counted in. They would be counted out." },
    { t: 'if', cond: "f.lastFiled === 'text'", then: [
      { t: 'p', text: "One of them lit." },
      { t: 'p', text: "It was a BlackBerry, low in the pile, and it lit once, from underneath: a line of blue along its edge, no wider than a thread. It was one of forty. The girl with the clipboard was looking at the stairs." },
      { t: 'p', text: "It went dark." }
    ], else: [
      { t: 'p', text: "The basket was dark. Nothing in it lit. The girl with the clipboard was looking at the stairs." }
    ] },
    { t: 'p', text: "The hall smelled of furniture polish, and of wet wool drying on a rack. From the back of the house, behind a shut door, came the smell of a pound cake that had been made for other people." },
    { t: 'p', text: "The legacies had the front stairs. They had been stood there in a line, one to a step, by height, and the shortest had the bottom. From the hall they made a slope, like the pipes of an organ. Somebody had arranged that. Nobody on the stairs asked who. The runner under them was cream, held down with brass rods, and the rods had been polished that morning by someone who would not be at the party." },
    { t: 'p', text: "Caroline had the top of it. She was in the navy. Her hands were at her sides, and her gloves were in a coat on the rack with a number pinned to it." },
    { t: 'p', text: "The line moved up one step, and then one more. It brought her to the landing. She took it without a hand on the rail." },
    { t: 'p', text: "The wall there was composites, in gold frames, to the height of the ceiling. Row on row of ovals, and in each oval a girl with her chin at the same angle. Every frame had its year along the bottom, in a script too fine to read from the hall." },
    { t: 'p', text: "Her eyes went to one frame. It hung low on the wall, and it had a brass plate under it." },
    { t: 'p', text: "They came away." },
    { t: 'p', text: "It was not her mother’s frame. That one hung higher, and she had not looked at it. The whole thing took less time than the stair did." },
    { t: 'p', text: "At the top stood a woman of twenty-seven in winter white. She wore a national officer’s pin where another woman would have worn a brooch. She did not wait for Caroline to reach her. She came down one step and took both of Caroline’s hands in both of hers." },
    { t: 'p', text: "“Caroline Whitlock. We have *so* looked forward to you. I’m Mrs. Carrow.”" },
    { t: 'p', text: "She had a smile like a closed door. It was a very good door. It was painted and it had a wreath on it." },
    { t: 'p', text: "“Your mother and I are agreed.” The hands were pressed, once. “A very quiet January.”" },
    { t: 'p', text: "“Yes, ma’am.”" },
    { t: 'p', text: "Mrs. Carrow did not let go at once. Her eyes went down from the face, and stopped, and approved of where they had stopped." },
    { t: 'p', text: "Zeta Chi’s letters at her throat." },
    { t: 'p', text: "Behind her, three steps down, Whitney Blanton was watching the back of her neck." },
    { t: 'beat', text: "Black." },
    { t: 'card', kind: 'act', text: "“Yet.”" },
    { t: 'end', summary: "Six days. Needles until Easter. A red light. {{f.nine2 === 'counsel' ? 'Two lines on good paper.' : (f.nine2 === 'withdraw' ? 'A pin, by mail, unopened.' : 'Four sentences. One comma.')}}{{f.jimTeach === 'said' ? ' One word in a garage.' : ''}} No corrections. Half a stride. Two counters. One stamp. A door. Three garment bags. Forty miles east. A schedule, regretted. One ring. First snow. An arm asleep. Two rice cookers. Eleven days. One page out of a notebook. Yes, twice conditioned. A book, signed. Carmel only. Three sentences from a stranger. One inch. Four steps, salted. Four. A minute, signed for. The lines. A hand. Watch check. Yet.\n\n**SEASON TWO.** Forty days. A red felt cap. A Sunday. A loading dock. Two words on a staircase. Smug. A tenth chair. A Camry. An orange. Three blows, thirty years old. A chain. Two states. An hour, twice. Two lions. A curb. {{f.nine2 === 'counsel' ? 'A letterhead.' : (f.nine2 === 'withdraw' ? 'A pin.' : 'A comma.')}} A book, signed. A minute, signed for. A hand on a neck. We regret the schedule.\n\n*End of Season Two. Next: “Bid Day.”*" }
  ]
});
