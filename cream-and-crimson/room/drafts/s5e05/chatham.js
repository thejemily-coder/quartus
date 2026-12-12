// S5E05 chatham — "Buckets" — TIER-1 (Wes/Caroline). VISIT #3, Saturday. Sat Jul 24, 2010, 10:30 AM – 3:30 PM CDT.
// Lakeview (the morning; power still out) -> Sheffield for the Accord (bag in the trunk: dry clothes; ruling 11) -> south on the Drive,
//   west on 79th -> a block of brick bungalows off 83rd, Chatham. The reporting day: her next E. Reade piece (the flood piece, E6 Jul 29).
// SEAM (high_water): the night is NOT restaged; "Not yet." is not used or echoed. Morning only: notebook at the window, pencil in her hair,
//   her fingers on his a second past the cup.
// RADIO (V, as the all-news station gives it; no character speaks a figure): more than seven inches in places; a July record at Midway;
//   the Eisenhower shut for hours; thousands of calls to 311; the Red Line not running south of 79th.
// Mrs. Ardelia Mabry (F; sixties; rubber boots, a church hat; on the block since 1971; third time). Wes asks her NOTHING in every option.
// c11 s5e05c11_buckets (just | stairs | hose) -> s5e5Buckets. No stat fx.
// Caroline writes one line and turns the notebook from him (E6 cold open: *a man carried buckets and asked nothing.*; not shown here).
// "That your husband?" / "That is the help." / "Mm-hm." The gold watch with the wire in it.
// NEVER: "hardest hit"; a rainfall figure for Chatham; her byline or name given; Wes reading the notebook; a child in distress.
// Flags: s5e5Buckets.
PART('chatham', {
  title: "Buckets",
  location: "Chicago · Lakeview, then Chatham, off 83rd Street",
  time: 'Sat Jul 24, 2010 · 10:30 AM CDT',
  pov: 'wes',
  heat: 3,
  blocks: [
    { t: 'p', text: "In the morning the power was still out, and she was at the front window with a reporter’s notebook." },
    { t: 'p', text: "She had her hair up and a pencil through it, and the sister’s green sweatshirt sleeves shoved to the elbow, and she was writing down the street: a man in waders towing a cooler, a Volvo with water to its door handles, a girl on a third-floor fire escape with a cup of coffee and a camera. She looked as if four o’clock had been filed and closed, and the desk was taking new business." },
    { t: 'p', text: "He made tea on the burner with a match, the way she had, and brought it to her. She took the cup. Her fingers stayed on his a second past the handle, a whole second, without her looking up from the page. Then she had the cup and he did not, and she went on writing." },
    { t: 'p', text: "So it had not been filed. He went and put his boots on." },
    { t: 'card', kind: 'time', text: "11:20 AM · Sheffield Avenue" },
    { t: 'p', text: "The Accord was where he had left it, at the top of the block, dry inside and smelling of hot vinyl. At the bottom of the block, at the bottom of Rhett’s four concrete steps, the water stood level with the second one. Rhett’s saucepan was floating in it, upright, turning a little, like something that had been asked to wait." },
    { t: 'p', text: "He changed his shirt in the back seat, out of the bag. She was in the passenger seat by then, in the sister’s yellow rain boots and a man’s Oxford shirt belted with one of the sister’s scarves, and the small gold watch, back on her wrist, with the wire in it. She had turned the radio on herself." },
    { t: 'p', text: "The all-news station gave the night in numbers, the way it gave traffic. More than seven inches in places. A July record at Midway. The Eisenhower shut for hours, cars left standing in it to the windows. The city’s complaint line had taken thousands of calls since midnight, the great majority of them about basements. The Red Line was not running south of Seventy-ninth Street." },
    { t: 'p', text: "“South,” said Caroline. “Take the Drive until it gives out. Then I shall tell you.”" },
    { t: 'p', text: "“Where are we going?”" },
    { t: 'p', text: "“Where the trains are not.” She turned to a clean page. “Every press card in this city is on the Eisenhower this morning, photographing a bus. I am interested in the people who are not in a photograph of anything.”" },
    { t: 'p', text: "The lake was on their left the whole way, flat and brown along its edge where the rivers had been pouring into it all night. Past the Point the Drive bent and narrowed and gave out, and she said, “Right,” and then, “Seventy-ninth,” and they went west under the tracks into neighborhoods he had never seen and could not have named. She named nothing. She watched the curbs." },
    { t: 'p', text: "Off Eighty-third she said, “Here.”" },
    { t: 'card', kind: 'time', text: "12:10 PM · Chatham" },
    { t: 'p', text: "It was a block of brick bungalows, low and square and kept, each with a lawn the size of a rug and a chain-link fence somebody had painted. On every curb there was a sofa. Here and there a recliner had been set out beside one, facing the street, as if somebody meant to come out later and sit and look at what had happened." },
    { t: 'p', text: "Halfway down, a woman in her sixties was bailing her basement out through a window well with a soup pot." },
    { t: 'p', text: "She wore black rubber boots to the knee and a housedress and a church hat, navy straw, with a white band, set straight. She knelt on a folded towel by the well and brought the pot up full and swung it out over her flower bed, and went down again. She had been at it, by the state of the bed, for some hours." },
    { t: 'p', text: "Caroline got out with the notebook and nothing else. He watched her go up the walk. She did not give a name. She did not say what she was. She said, “Good morning. That looks like a great deal of water,” and the woman said, “It is the third time,” and Caroline said, “The third,” and that was the first question." },
    { t: 'p', text: "There were two more. Since when had she lived on the block, and since 1971 she had, with Mr. Mabry, who had passed. What had been down there, and the answer to that was long. Then Caroline stopped asking. She stood on the walk in the yellow boots and listened, with the notebook open and the pencil not moving, and the woman went on telling it to the soup pot, which was how people told things." },
    { t: 'p', text: "He had learned that last night, in a room on Broadway where a man said *Shh* and was obeyed. He saw now that she had known it first, and had taken him there to show him." },
    { t: 'p', text: "There was a plastic bucket upside down on the steps. There was a second by the hose bib. The cellar door at the side of the house stood open on a stair that went down into brown water." },
    { t: 'choice', id: 's5e05c11_buckets', style: 'action', prompt: "*A basement in Chatham. Four feet of water and one soup pot.*", options: [
      { tag: 'Carry', text: "Pick up a bucket.",
        fx: { flag: { s5e5Buckets: 'just' }, log: "Sat Jul 24, a basement in Chatham. A woman was bailing it out with a soup pot. I picked up a bucket. I didn't ask her anything." },
        blocks: [
          { t: 'p', text: "He picked up the bucket off the steps. He did not ask. He went round to the cellar door and down the stair until the water was at his knees, and filled it, and came up, and walked it out to the curb gutter and poured it in, and went back down." },
          { t: 'p', text: "The woman watched him do it twice. The third time she got up off her towel and went and got the other bucket." }
        ] },
      { tag: 'Heavy end', text: "Take the stairs end. The heavy end.",
        fx: { flag: { s5e5Buckets: 'stairs' }, log: "Sat Jul 24, a basement in Chatham. A woman was bailing it out with a soup pot. I took the bottom of the stairs, the heavy end, and handed buckets up. I didn't ask her anything." },
        blocks: [
          { t: 'p', text: "He took both buckets and went down the cellar stair until the water was over his knees, and stood there, at the bottom, where it was heaviest. He filled one and lifted it up the stair at arm’s length. Somebody had better be there to take it." },
          { t: 'p', text: "The woman looked at the bucket held up out of her own cellar. Then she got off her towel and came and took it, and walked it out to the gutter, and came back, and the empty one came down the stair to him, and the full one went up." }
        ] },
      { tag: 'Rig it', text: "Rig a siphon out the window well with the garden hose.",
        fx: { flag: { s5e5Buckets: 'hose' }, log: "Sat Jul 24, a basement in Chatham. A woman was bailing it out with a soup pot. I rigged a siphon with her garden hose, then carried the rest. I didn't ask her anything." },
        blocks: [
          { t: 'p', text: "He unscrewed the garden hose from the bib, and fed one end down the window well into the water until it touched the floor, and filled the rest of it from the cellar side, thumb over the end, and walked it out across the lawn and downhill to the curb, and let go. Water came out of it. It came out brown and steady, the width of his thumb, into the gutter, and went on coming." },
          { t: 'p', text: "The woman watched the hose. “Well,” she said. It was a small hose, and it was a big cellar. He picked up a bucket anyway and went down the stair." }
        ] }
    ] },
    { t: 'p', text: "He did not ask her name. He did not ask what was down there. He went up and down." },
    { t: 'p', text: "It was four feet in the deepest corner and cold as a pond. A chest freezer had come loose from the wall and floated with its lid sealed, nudging the stair like a boat that wanted to be let in. There were Christmas boxes gone to paste, and a ping-pong table with its legs folded that had been somebody’s once. Halfway through the afternoon his hand found a shoebox on a high shelf, its bottom soft. It was photographs. He brought it up the stair flat on both palms, the way you carry a cake, and she took it from him at the top without a word, and held it to her chest, and went in the house with it. He went back down." },
    { t: 'p', text: "After an hour two boys from across the street were in the line, brothers in Bulls shorts, the bigger one maybe fifteen, the other younger, sent over by a mother on a porch who had said something that ended in *now.* The buckets went up and the buckets went down. Nobody talked much. The younger boy counted the buckets out loud until a hundred and then said he was quitting counting, and did not quit carrying." },
    { t: 'p', text: "Caroline stood at the top of the walk with the notebook. Twice he saw her go into the kitchen with the woman and come out again. Once he looked up out of the cellar and she was writing, fast, a single line, and she saw him see her, and she turned the notebook over against her chest the way the woman had held the shoebox, and met his eye, and did not apologize." },
    { t: 'p', text: "He did not ask what it said. He went down for another bucket." },
    { t: 'card', kind: 'time', text: "2:50 PM" },
    { t: 'p', text: "The water stood at a foot when the woman came out on the porch with a plate and said they would eat now, all of them, and that was not a question either." },
    { t: 'p', text: "It was white bread and cold fried chicken and a jar of pickles and a pitcher of tea with the ice gone out of it, since there was no power to make more. The boys ate standing and went home. Wes sat on the porch step in his wet jeans. Caroline sat on the glider with her yellow boots crossed at the ankle, and the woman sat in her chair in her church hat, and the three of them looked at the street full of sofas." },
    { t: 'p', text: "“That your husband?” the woman said to Caroline, with her chin at Wes." },
    { t: 'p', text: "Caroline did not pause. “That is the help.”" },
    { t: 'p', text: "The woman looked at him on her step, wet to the waist, with a drumstick. She looked at Caroline on the glider. Her eyes went down to the small gold watch on Caroline’s wrist with a twist of black wire through the band, and stayed there for about as long as it took to read it, and came up." },
    { t: 'p', text: "“Mm-hm,” said Mrs. Mabry." },
    { t: 'p', text: "Caroline turned her face to the street. The tips of her ears had gone pink. He had never seen that before, in daylight, in a year, and he looked at his chicken so as not to be caught seeing it now." },
    { t: 'p', text: "When they left, the woman walked them to the gate. She took Wes’s hand in both of hers, which were rough and cool and smelled of bleach, and held it, and did not say thank you, and let it go. She said to Caroline, “You write it down right.” Caroline said, “Yes, ma’am,” and nothing else, not a word of who she was or who she wrote for." },
    { t: 'p', text: "In the car she sat with the notebook shut on her knee, and her hand flat on its cover, all the way to the Drive." }
  ],
  next: 'the_landing'
});
