// S6E02 rail_bed — "Where the Paving Stops" — TIER-1 ★ (DECISIONS S6E02-4: the dark on the B-Line walk; kissing only; S6E02-3: her evening first). Group A.
//    sc 14, target 1,600, cap 1,700.
// Wed Sep 8, 2010, 8:45 to 9:35 PM. The B-Line Trail south from the Third Street bridge, to where the paving stops. New moon. No phase or mileage named; the unbuilt section past the paving shows construction (Phase 2 under way 2010).
// m8 s6e02m8_dark (stop | wait) -> s6e2Dark; sets s6BLine. No fx. (s6BeSeen is RETIRED: there is no such instruction.)
// K7 (she checks nothing; a signal box at her back; both her hands in his shirt) and K8 (waist, ribs over the shirt; her mouth at his jaw; his at her throat
//    above the collar). C2 ceiling: clothes as they are, no hand under anything, nobody lies down. SHE stops it.
// FIXED: "That is all. That is all, and it is a great deal, and you are to stand still while I stop wanting to hit you."
// HARD RULE (DECISIONS: CAROLINE NEVER ENDORSES THE COVER): "Go and be seen at it." is CUT. HE mentions the party; she states one fact (half her house is
//    dressing for it) and gives no instruction of any kind. Her last line is about the hour and a comma. Seam 14 -> 15: the_doorway quotes nothing of hers.
// NEVER: "not yet"; "careful"; Reid; a promise; "I love you"; any line of hers about what he should do at the party. An evening walk: NOT a late walk, no *Eight.*
// Budgets: her "Wes" x1; his "Caroline" x1. Caroline exterior only; no contractions. No E1 dependency in this scene.
PART('rail_bed', {
  title: "Where the Paving Stops",
  location: "The B-Line Trail · south of the Third Street bridge",
  time: 'Wed Sep 8, 2010 · 8:45 PM',
  pov: 'wes',
  heat: 3,
  blocks: [
    { t: 'p', text: "He came down the ramp at fourteen minutes to nine. She was on the bridge. She stood with both hands on the rail and looked down at the traffic on Third, as a person does who is waiting for nobody." },
    { t: 'p', text: "She did not turn round. When he was level with her she took her hands off the rail and began to walk, south, and he walked with her. There was a yard between them. They were two people who happened to walk at the same pace." },
    { t: 'p', text: "The trail was new. It ran where the railroad had run, straight through the back of the town, between the rear walls of things: a warehouse, a bank’s parking structure, a row of dumpsters behind a restaurant that smelled of garlic. There were lamps at intervals, on black poles, each with its own circle on the pavement. A runner came toward them with a light on his arm and went by. A man stood under one of the lamps while a small white dog decided about a post." },
    { t: 'p', text: "“I went back to the mower,” she said. “This afternoon. I wished to see whether he was there on a Wednesday.”" },
    { t: 'p', text: "“Was he?”" },
    { t: 'p', text: "“He was. I asked him his name, and he said, ‘Parks.’ I do not know whether it is his name or his department. I did not like to ask twice.”" },
    { t: 'p', text: "“It’s his department.”" },
    { t: 'p', text: "“It was sewn on the shirt.”" },
    { t: 'p', text: "“Then it’s his department.”" },
    { t: 'p', text: "“You are very sure of yourself for a man whose name was written on a chair with tape.”" },
    { t: 'p', text: "They passed out of one circle and into the next. There was no moon at all. Between the lamps he could see her collar and her hands and not much else." },
    { t: 'p', text: "“What’s downstate?” he said. “Is that a place?”" },
    { t: 'p', text: "“It is what Chicago calls everything it does not intend to visit. It begins at about Joliet. I have been living in it for a year, and I am told that the people are very kind.” She walked a few steps. “My mother would say the column was a hobby. She would say it very kindly.”" },
    { t: 'p', text: "He did not answer that. She had not asked him to. She had set it down sideways on the path between them, as she set down most things about that house, and they both walked past it." },
    { t: 'p', text: "It was the ordinary talk. They had always been good at it. It went along at its own rate, and there was nothing in it about a parking lot, or the stacks of a library, or a row of white vans, or a word she had given him on Saturday." },
    { t: 'p', text: "The lamps stopped." },
    { t: 'p', text: "The paving stopped with them. There was a last pole, and a last circle, and beyond it an orange construction fence stood across the way on two concrete feet, with a gap at one side where people had walked round. Past that the trail had not been built yet. There was a graded cut, and a yellow machine asleep under a tarp, and then only the old rail bed, gravel, running on dead level into the dark. There was sumac on both sides of it, grown up as high as a man. It was sixty yards to anything. The town was behind them, lit, and none of the light came this far." },
    { t: 'p', text: "She went round the end of the panel without slowing. He went after her. The gravel was loud under them." },
    { t: 'choice', id: 's6e02m8_dark', style: 'action', prompt: "Where the paving stops. No lamp for sixty yards.", options: [
      { tag: 'Stop', text: "Stop walking. Let her find out why.",
        fx: { flag: { s6e2Dark: 'stop', s6BLine: true }, log: "Wed Sep 8. On the old rail bed past the last lamp, I stopped walking." },
        blocks: [
          { t: 'p', text: "He stopped." },
          { t: 'p', text: "She took two more steps on the gravel before she heard that she was alone on it. She turned. He could see only the shirt. It stood still for the time it took her to understand, and then it came back toward him." },
          { t: 'p', text: "“Wes,” she said, quite low." }
        ] },
      { tag: 'Wait', text: "Keep walking until she stops you.",
        fx: { flag: { s6e2Dark: 'wait', s6BLine: true }, log: "Wed Sep 8. On the old rail bed past the last lamp, I kept walking until she stopped me." },
        blocks: [
          { t: 'p', text: "He kept walking. He went ten yards into it, and twenty, and he did not let himself slow down. He had been told what he was to be, and he was being it." },
          { t: 'p', text: "Her hand closed on his sleeve above the elbow. It was not gentle. It turned him half round." },
          { t: 'p', text: "“Wes,” she said, quite low. “You have made your point. It is a very tiresome one.”" }
        ] }
    ] },
    { t: 'p', text: "There was a signal box beside the bed, a steel cabinet on a post, as tall as she was, left behind when the track was taken up. She put her back against it. She took his shirt in both hands, at the chest, and pulled him in by it, and kissed him." },
    { t: 'p', text: "She had not looked up the path first, or behind her. In the lot she had looked, and in the library, and in his house that evening she had kept a yard between them for two hours with her eyes on the open door. Here there was nothing to look at. She did not check anything at all." },
    { t: 'p', text: "It was not quick. It was not being got in before a cart crossed a floor. She kissed him slowly and all the way, as though she had found a room with no clock in it and meant to see how long she could stay there. Her fists were tight in his shirt. He put his hands flat on the steel on either side of her head. It still had the day’s heat in it. He kissed her until he had no clear notion of how long it had been." },
    { t: 'p', text: "It went on until she ended it, an inch, to breathe. He felt her mouth on his, open, undecided. Then she took his shirt in her fists again, and it began again, longer." },
    { t: 'p', text: "She let go of the shirt with one hand, and then with the other, and put them both up under his collar at the back. Her fingers were cool on his neck. They went up into his hair and closed there. He took his hands off the steel. He put them at her waist, where they had been on Monday, and this time they did not stay. They went up her sides, over the shirt, to her ribs. He could feel each one. He could feel how fast she was breathing, and that she was not managing it." },
    { t: 'p', text: "“Caroline,” he said, into her mouth." },
    { t: 'p', text: "She made the sound. It was the one from the gate, low and short, from under the place where his hands were. She turned her head and put her mouth against his jaw, at the hinge of it, once, open, and he felt her teeth." },
    { t: 'p', text: "He went down to her throat. There was an inch of it above the collar of the white shirt, at the side, under the ear, and he put his mouth there and left it. Her skin was warmer than her hands. It tasted faintly of salt and of the soap she used. Her pulse went against his lips. She let him stay. She let him stay for the length of one breath, and she did not get that breath in evenly; it caught halfway, and shook, and went on. Her hands pulled in his hair." },
    { t: 'p', text: "Nothing was undone. Her shirt was buttoned to the collar and tucked in, and his hands were on the outside of it, and they stayed on the outside. Neither of them said that they should." },
    { t: 'p', text: "Then she stopped it." },
    { t: 'p', text: "She took her hands out of his hair. She put both palms flat against his chest and pushed, not hard, until there was a hand’s width of air between them, and she dropped her forehead onto his breastbone and stood there with her eyes on the gravel." },
    { t: 'p', text: "“That is all,” she said. Her voice was thick. “That is all, and it is a great deal, and you are to stand still while I stop wanting to hit you.”" },
    { t: 'p', text: "He stood still." },
    { t: 'p', text: "She laughed. It was not steady. It went into his shirt, twice, and he felt it there more than he heard it. Her palms stayed where they were, flat, with his heart going under them like something shut in a box." },
    { t: 'p', text: "He was nineteen years old, and taking his hands off her ribs was the hardest thing he had done all week. He did it. He put them back on the steel on either side of her, where they could do nothing. He would have done it every night for a year." },
    { t: 'p', text: "The crickets were going in the sumac. After a while she lifted her head." },
    { t: 'p', text: "“There,” she said. “I do not want to hit you now. It has gone off.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“It was never a very good reason.”" },
    { t: 'p', text: "She came off the signal box and went back up the rail bed toward the lamps, and he went with her. She put herself in order as she walked. She did it without stopping and without a mirror. She set the collar, both points. She put both hands to her hair, and whatever they found there they dealt with. She turned the gold watch the right way round on her wrist, with the face up and the wire underneath. She tucked the shirt in at the back, where it had come out an inch against the steel." },
    { t: 'p', text: "By the orange fence she was nearly done. By the first lamp she was a girl on a walk. There was a yard between them again. He did not know what he looked like himself. She looked him over once, in the light, briefly, and reached across the yard and turned his collar down on the left side, and took her hand back." },
    { t: 'p', text: "“I file at ten,” she said. “It is four words under, and I intend to spend them.”" },
    { t: 'p', text: "“I’ve got a thing at ten too. There’s a party on Third.”" },
    { t: 'p', text: "“Half my house is dressing for it.” She said it flatly, as a fact. She said nothing else about it." },
    { t: 'p', text: "They had come to the foot of the ramp. The traffic went over the bridge above them, and its lights went along the rail. She looked up at it, and then at him." },
    { t: 'p', text: "“It is twenty-five to ten,” she said. “I have a comma in the last paragraph that I no longer trust. I hold you responsible for the comma. Goodnight, Kincaid.”" },
    { t: 'p', text: "She went up first. He gave her four minutes by the Hamilton, standing beside a trash can with a city seal on it. Then he climbed. From the bridge he saw the Saab below him on Third, navy, with the top up, pulling out from a meter into a gap. It went east and did not hurry." },
    { t: 'p', text: "He stood on the bridge with his hands on the rail where hers had been. He had her throat on his mouth still, and a party at ten, and twenty minutes’ walk between the one and the other. She had given him no word to take to it." }
  ],
  next: 'the_doorway'
});
