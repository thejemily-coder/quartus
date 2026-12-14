// S6E02 good_story — "Good Story" — TIER-1 · KENDRA CUTAWAY (S6E02-2: the planner; *good story* in purple, *good* crossed out). Group B. sc 17, cap 700.
// Thu Sep 9, 2010, 7:40 AM. Kendra's kitchen on East Tenth. Her side; close on her; Wes absent.
// In-episode read: s6KendraThree (go | stay), one paragraph each: what he left behind him.
// She worked out that he picked the exit and that she was standing near it. She does NOT know who it was for. She is not wounded.
//   She is accurate. Purple is for things that have happened (set up in the_doorway).
// Seam out: the Zeta's text at 7:44 AM -> Hayes Albright's group text at the Zeta house (the_program, Group C).
// Fixed flag: s6KendraPlanner. No PROVISIONAL E1 dependency.
// NEVER: tears; a speech; Kendra knowing who it was for; Wes's name written in the planner; Caroline.
PART('good_story', {
  title: "Good Story",
  location: "Bloomington · an apartment on East Tenth, the kitchen",
  time: 'Thu Sep 9, 2010 · 7:40 AM',
  pov: 'kendra',
  heat: 0,
  blocks: [
    { t: 'p', text: "Kendra Pryor had an eight o’clock, and she was dressed for it by seven-forty. She wore a navy blazer over a T-shirt, because there was a group meeting after and the group needed to believe that somebody in it owned a blazer. She stood at the counter with her coffee. The whiteboard was on the wall at her shoulder. The planner lay open in front of her at Wednesday, September 8." },
    { t: 'if', cond: "f.s6KendraThree === 'stay'", then: [
      { t: 'p', text: "His cup was on the rack. He had rinsed it and stood it upside down, without being asked. At the door he had wanted to know whether the lock stuck. She had turned that over once while she looked for her keys. It was a strange thing to ask in a place he was not coming back to." }
    ], else: [
      { t: 'p', text: "She had checked the door when she got up. It was locked from the outside, as she had asked. He had turned the lamp off. And he had pulled the top sheet straight on his side and folded it back, square. Nobody did that. She had stood and looked at it with her toothbrush in her mouth." }
    ] },
    { t: 'p', text: "She did Thursday first, because Thursday was still ahead of her. She wrote *QUIZ, ch. 2* in green, since a quiz was a grade and a grade was money. She wrote *group, 9:30* in blue, and under it, smaller, *be nice to Trevor.* She capped the blue." },
    { t: 'p', text: "Then she took out the purple one." },
    { t: 'p', text: "Purple was for things that had happened. She had kept that rule since high school. A purple line was meant to be a pleasure to write. The space under Wednesday had been empty since she drew the week. She wrote in it, in her small upright capitals:" },
    { t: 'beat', text: "*good story*" },
    { t: 'p', text: "She looked at it." },
    { t: 'p', text: "It had been good. She was not a person who rounded down. He had done what she asked him, the first time, at the pressure she asked for, and she could not have said that of two years of blue pen. He was funny. He had laughed about the woman on Meridian as if he liked her for telling it. And he had listened. He had listened to every word she said all night, like a man taking a deposition." },
    { t: 'p', text: "She thought about the front steps." },
    { t: 'p', text: "She had seen the alley door. So had he. She had watched him see it. Then he had turned her round and walked her forty feet through a party to the other door, the one with the light over it and three Zetas underneath. He had not been showing her off. She would have known that, and she would not have minded it much. It was something else. She was a marketing major, and she knew a placement when she had been one. Somebody had been meant to see a girl in that doorway. She had been standing nearest." },
    { t: 'p', text: "She did not know who it was for. She found that she did not much care. It was not her account." },
    { t: 'p', text: "There was one more thing. Twice in the night he had looked at her ceiling, as a man looks for a clock on a wall where there has always been one. There was no clock on her ceiling. He had looked all the same, twice, and both times he had come back very politely." },
    { t: 'p', text: "She uncapped the purple pen and drew one line through *good.* It was a straight line. She did not write anything in its place." },
    { t: 'beat', text: "*story*" },
    { t: 'p', text: "That would stand. It was true, and it had happened, and it could stay in purple." },
    { t: 'set', fx: { flag: { s6KendraPlanner: true } } },
    { t: 'p', text: "Her phone went on the counter. It was 7:44, and the text was from a Zeta she had sat next to in business law all last spring. He had never texted her before eight in his life." },
    { t: 'beat', text: "*heard u had a night lol*" },
    { t: 'p', text: "She read it. So it had taken seven hours, and it had gone by way of the top step. She had told the boy that she liked an audience. She had not said that she liked a distribution list." },
    { t: 'p', text: "She did not answer it. She put the phone in her bag, and capped the pen, and put the pen in the spiral with the others, in its order. She was not hurt. She checked that, as she would have checked a total, and it held. She had been used for something, by somebody she had liked, and she had the size of it right. She picked up her keys and went to class." }
  ],
  next: 'the_program'
});
