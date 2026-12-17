// S6E06 river_bench — "The Bench" — TIER-1 ★ (S6E06-13 / REV-6). Group A. sc 5, target 1,700. Late walk #10; K24.
// Sun Oct 3, 2010, 10:41-11:50 PM. Dunn Meadow, the bench by the Jordan River; the footbridge; the corner of the row.
// Opens on her 10:41 text (the Hamilton already wound at ten). The "amid" headline; the Pledge (21 pages) and the Ninth District (Young / Hill, names only).
// m7 s6e06m7_bench (true | thin) -> s6RiverBench. She is not checking. Plant: Wednesday, Reid's table ("one person at that table I can look at").
// K24 at the footbridge, out of the path lights; her hand flat inside his jacket; shoes back on with a hand on his shoulder. Corner of the row, no farther.
// NEVER: Piper / Saturday night / the warning from him (no near-tell); Bailey; "cover"; "Not yet."; a step; her sister; her "Wes" (zero here); his "Caroline" (zero here).
PART('river_bench', {
  title: "The Bench",
  location: "Dunn Meadow · the bench by the Jordan River",
  time: 'Sun Oct 3, 2010 · 10:41 PM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "He had wound the watch at ten. At nineteen to eleven the phone lit up on the desk beside it." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Dunn Meadow. The bench. I have twenty minutes and a grievance about a headline.", time: 'Sun 10:41 PM' }
    ] },
    { t: 'p', text: "He took the jacket off the back of the chair and went down the back stairs." },
    { t: 'p', text: "It was warm for October. The meadow was dark and wide and empty, with the Union lit up on the far side of it like a ship. The path lamps ran along the edge in a line. The creek was low at this time of year, and it was loud, as it got when it was low and had to go over every stone." },
    { t: 'p', text: "There were several benches. He knew which one she meant when he saw her on it. It was the one nearest the water, under a sycamore, a little outside the reach of the closest lamp." },
    { t: 'p', text: "She had her shoes off. They were on the ground, side by side with the toes even, and she was sitting with her feet tucked under her and the camel coat pulled around her knees. There was a sheet of newsprint folded lengthwise in the coat pocket. She did not get up." },
    { t: 'p', text: "“Kincaid. Sit. You are on the clock.”" },
    { t: 'p', text: "He sat. She took the proof out of the pocket and unfolded it once and held it toward the lamp. She did not hand it to him. He was to look at it, as a jury looks at a photograph." },
    { t: 'p', text: "“Page three. Tomorrow. Top of the page, ‘Trustees weigh fee increase amid budget shortfall.’ Bottom of the page, the same page, Kincaid, four inches of gray type lower, ‘Students rally amid cuts.’”" },
    { t: 'p', text: "“Amid,” he said." },
    { t: 'p', text: "“Twice. On one page. It is not a word. It is a noise that a headline makes when nobody can be found who knows what happened. Nobody has ever said it aloud. Nobody has ever been amid anything. I asked the copy desk what the trustees were doing amid the shortfall, physically, and whether they had brought boots.”" },
    { t: 'p', text: "“What did the copy desk say?”" },
    { t: 'p', text: "“That it fit the count. Which is true. That is what is so depressing about it. It fits every count. It will be on my headstone. ‘Whitlock dies amid circumstances.’”" },
    { t: 'p', text: "He laughed. She let him, and went on. There was more of it. She had a second example from September, and a theory about a sophomore on the desk who had learned the word over the summer and had not been the same since. She gave him all of it, in order, with the proof in her hand. He did not interrupt her. It was eleven at night and she was barefoot on a bench, prosecuting a preposition, and he would have sat through an hour of it." },
    { t: 'p', text: "When she had finished she folded the proof on its crease and put it back in the pocket." },
    { t: 'p', text: "“That is the grievance. I feel better. You may speak.”" },
    { t: 'p', text: "“How’s Thursday?”" },
    { t: 'p', text: "“Thursday is half built, and you may not see it.” She settled her shoulder against the back of the bench, and so against his arm, which was along it. “Twenty-one pages. I have read all twenty-one. I am now the only person in Monroe County who can say so, including the man who is running on it.”" },
    { t: 'p', text: "“Who’s that?”" },
    { t: 'p', text: "She turned her head and looked at him." },
    { t: 'p', text: "“You live in it, Kincaid. The Ninth District. Mr. Todd Young, who would like the seat, against Mr. Baron Hill, who has it. Mr. Young is running on a document that was unveiled at a lumber company in Virginia. I do not think that he has been past page six. I do not blame him. Page six is where the verbs give out.”" },
    { t: 'p', text: "“And Hill’s read it?”" },
    { t: 'p', text: "“Mr. Hill has not read it either. But he is not obliged to. He is only obliged to be against it, and one can do that from the cover.” She said it without heat. She liked both of them about equally, which was not much, and she liked the race a good deal. “That is the column. It is better than that when it is written down. Do not tell me that your side has the better pamphlet. I have read the pamphlet.”" },
    { t: 'p', text: "“I was going to say we have the better lumber.”" },
    { t: 'p', text: "“You have the only lumber. It is not a contest.”" },
    { t: 'p', text: "The creek went on. Somebody crossed the far end of the meadow on a bicycle with no light, and they heard the chain and nothing else. She did not move away from his arm." },
    { t: 'p', text: "“And what did you do with your Saturday, Kincaid,” she said, “besides lose to Michigan?”" },
    { t: 'choice', id: 's6e06m7_bench', style: 'dialogue', prompt: "She asks it lightly, to the water. What did you do with your Saturday?", options: [
      { tag: 'True', text: "“Watched the late game with the house.”",
        fx: { flag: { s6RiverBench: 'true' }, log: "Sun Oct 3, the bench by the creek. She asked what I did with my Saturday. I told her I watched the late game with the house." },
        blocks: [
          { t: 'p', text: "“Watched the late game with the house,” he said. “Oregon and Stanford.”" },
          { t: 'p', text: "It was true. He heard how thin it was as it left him. It would have covered a postage stamp." },
          { t: 'p', text: "“Who won?”" },
          { t: 'p', text: "“Oregon. Going away.”" },
          { t: 'p', text: "“Then somebody in your house was pleased, and somebody owes somebody five dollars.” She said it comfortably. She was looking at the creek." }
        ] },
      { tag: 'Thin', text: "“Not much.”",
        fx: { flag: { s6RiverBench: 'thin' }, log: "Sun Oct 3, the bench by the creek. She asked what I did with my Saturday. I said not much." },
        blocks: [
          { t: 'p', text: "“Not much,” he said." },
          { t: 'p', text: "“That is what one does, after Michigan,” she said comfortably. “I am told that the correct period of mourning is a day and a half. You are nearly out of it.” She was looking at the creek." }
        ] }
    ] },
    { t: 'p', text: "She was not checking. She had asked a question on a bench, and she had taken the answer and put it down. He sat beside her with his arm along the wood and looked at the water as well." },
    { t: 'p', text: "After a minute she said, in the voice that she used for a calendar, “Reid wants me at the Union on Wednesday. His table. He says that I have been avoiding his friends, which is accurate, and that it is noticed, which is worse.”" },
    { t: 'p', text: "“I’ll be there. I’m always there Wednesdays. He kicks a chair out.”" },
    { t: 'p', text: "“I know. I am told about the chair.” She pulled the coat a little closer around her knees. “I should like one person at that table I can look at.”" },
    { t: 'p', text: "“You’ll have one.”" },
    { t: 'p', text: "“Good. I shall hold you to it.”" },
    { t: 'p', text: "She reached over and turned his wrist to the lamp and read the Hamilton." },
    { t: 'p', text: "“That is seventeen minutes. I have used fourteen of them on a preposition. Come.”" },
    { t: 'p', text: "She stood up on the grass in her stocking feet and picked the shoes up by their heels in two fingers. She did not put them on. She went along the bank, away from the lamps, with the coat open and the shoes swinging, and he went with her. Thirty yards down there was a footbridge over the creek, a short one of stone, with trees on both sides that met over it. The path lights did not get in under there." },
    { t: 'p', text: "She stopped at the near end of it and turned around, and stood waiting with the shoes in her hand." },
    { t: 'p', text: "He kissed her. There was no hurry in it on either side. She tasted of the coffee that she had had at the desk an hour ago. Her free hand went in under his jacket and lay flat against his shirt over his ribs, and stayed there, warm, and did not go anywhere. He had one hand at the back of her neck under her hair. His other hand was at her waist, inside the coat. He could hear the creek going under the bridge, and he could feel her breathing, slowly, under his palm. It lasted a good while and nothing came of it. It was a kiss in the dark beside some water, with nobody anywhere, on a warm night. It was the easiest hour that they had had all fall." },
    { t: 'p', text: "She took her mouth away and stayed where she was a moment, with her forehead near his chin." },
    { t: 'p', text: "“Hold still,” she said." },
    { t: 'p', text: "She put her hand on his shoulder and leaned on it, and stood on one foot and then on the other, and put her shoes on. She was not graceful about it. She hopped once. Her fingers gripped the jacket hard to keep her upright, and he stood as he had been told and was a post for her." },
    { t: 'p', text: "“Thank you. You are very steady. It is your chief use.”" },
    { t: 'p', text: "“I’ve got a couple others.”" },
    { t: 'p', text: "“I am aware of them. I listed the chief one.”" },
    { t: 'p', text: "They went up out of the meadow and along Seventh and north. She walked with her hands in the coat pockets and her arm against his when the sidewalk narrowed, and it narrowed often. She told him that Pohl had killed a story at four and brought it back at six with a new top, and that this was the most that anyone could ask of an editor. He told her that Isaiah was in the gym at a quarter past five in the morning and at the clinic at nine." },
    { t: 'p', text: "“Then you will call me from the curb,” she said, “whichever way it goes. I shall keep the phone on the desk and not in the drawer.”" },
    { t: 'p', text: "“I’ll call.”" },
    { t: 'p', text: "At the corner of the row he stopped, because that was where he stopped. The porch light was on at Kappa Rho, four houses up, and there was a lamp in a window on the second floor." },
    { t: 'p', text: "“Goodnight, Kincaid.”" },
    { t: 'p', text: "“Night, Whitlock.”" },
    { t: 'p', text: "She went up the sidewalk and up the steps and in. She did not turn around. She never had. He waited until the door shut. It was the tenth time he had walked her somewhere late and stopped short of it. He went back down the hill. He still had the heat of her hand on his ribs. What he had told her about his Saturday would have fit on the back of a ticket stub." },
    { t: 'set', fx: { flag: { s6WalkTen: true } } }
  ],
  next: 'cleared'
});
