// S3E01 jordan_ten — TIER-1. S3 caps: romance 30, others 20, wes.want -12..+12.
// No Caroline stat here (ruling 3). tack.bond +1 once (13 -> 14, clamp 20).
PART('jordan_ten', {
  title: "Jordan Avenue",
  location: "The Lambda Nu porch · North Jordan Avenue",
  time: 'Mon Jan 11, 2010 · 9:40 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "On Friday night every house on Jordan had turned out in order not to look. On Monday morning they had all turned out to look, and had brought furniture." },
    { t: 'p', text: "There were couches on lawns. There were bedsheets hung out of second-floor windows with WELCOME HOME on them in paint that had run before it froze. There were speakers in the windows, set on the sills facing out, and six porches were playing “Tik Tok,” and no two of them had started it at the same moment. It came down the street a half-beat behind itself, like a round being sung by people who had never met." },
    { t: 'p', text: "It was below freezing. Old snow lay along the curbs, gone gray at the edges, and on every lawn there were girls in T-shirts jumping up and down in it. Nobody on Jordan Avenue was in a coat who could help it. The ones who could not help it were men." },
    { t: 'p', text: "Wes was on the Lambda Nu porch in the good coat, with a shovel. He had been issued it. Drew had brought it out of the hall closet at nine with a number on the handle in marker, and had made him initial a sheet." },
    { t: 'p', text: "“Twenty-two,” Drew had said. “It’s inventoried. Don’t lose it to a sorority.”" },
    { t: 'p', text: "“How would I lose it to a sorority?”" },
    { t: 'p', text: "“Nineteen went somewhere in 2008. Nobody’s ever said.”" },
    { t: 'p', text: "The walk was clear. It had been clear since Friday, when it had been salted four times by a man with something on his mind. Thirty men stood along it now with thirty shovels, at intervals, like a guard that had been turned out for a head of state and told to look busy. Behind the storm door Herman B had his chin on the sill and was fogging the glass, one oval at a time." },
    { t: 'p', text: "The door was eight feet behind Wes. He had not been through it since December. He had worked out over the weekend exactly how much of the house a man in abeyance had, and it came to a porch, a walk and a couch, and this morning they had added a shovel." },
    { t: 'p', text: "“Abeyance don’t cover porches,” Tack said. He was at the far end, by the bunker door, on the rail, in the UK cap, with a bag of seeds. He looked at the shovel. “Covers shovels, apparently.”" },
    { t: 'p', text: "“I signed for it.”" },
    { t: 'p', text: "“Course you did.”" },
    { t: 'p', text: "Rhett Strand had the top step. He was in the camel overcoat that had been somebody’s grandfather’s, with the house scarf three times round, and he had the legal pad. He was reading from it to the street at large." },
    { t: 'p', text: "“Assembling at the head of the avenue,” Strand said, “four motor coaches, chartered. The chair notes that they are on time. The chair notes that nothing else on this street has been on time since the Eisenhower administration.”" },
    { t: 'p', text: "“Six,” Drew said. He was on the walk with a golf pencil and the back of an envelope. “Six coaches.”" },
    { t: 'p', text: "“The chair accepts the amendment.”" },
    { t: 'p', text: "“And it’s not a procession. They run.”" },
    { t: 'p', text: "“Andrew. A thing is a procession if someone stands still and describes it.”" },
    { t: 'p', text: "Dell Fairbanks, with shovel eleven, had announced that he would be scoring. Nobody had asked what. He had the look of a judge at a dive meet who has been told the pool is late." },
    { t: 'p', text: "The rail creaked. Tack had come down it a yard. He did not say anything. He tipped the open bag an inch toward Wes, and looked at the street while he did it." },
    { t: 'choice', id: 'e1m1_seeds', style: 'action', prompt: "*A bag of sunflower seeds, tipped an inch.*", options: [
      { tag: 'Take', text: "Take some.",
        fx: { stat: { 'tack.bond': 1 }, flag: { tackSeeds: 'took' } },
        blocks: [
          { t: 'p', text: "He took some. They were salted, and warm from the man’s pocket, and he had caught every summer of his life without learning how. He put three in his mouth. He stood beside a person who could shell one with his tongue and put the hull over a rail without moving his head, and he chewed them whole, like a horse." },
          { t: 'p', text: "Tack let him get all the way through it." },
          { t: 'p', text: "“Spit downwind, Catcher,” he said. “That’s the whole course.”" }
        ] },
      { tag: 'Ask', text: "“Abeyance cover seeds?”",
        fx: { stat: { 'tack.bond': 1 }, flag: { tackSeeds: 'asked' } },
        blocks: [
          { t: 'p', text: "“Abeyance cover seeds?”" },
          { t: 'p', text: "Tack looked into the bag, as though it might be printed in there." },
          { t: 'p', text: "“Seeds is how you know you’re on the porch,” he said, and shook a dozen into Wes’s glove without being asked a second time. They were salted, and warm from the pocket. Wes had nowhere to put a shovel while he ate them. He ate them with the shovel." }
        ] },
      { tag: 'Pass', text: "Shake his head.",
        fx: { flag: { tackSeeds: 'no' } },
        blocks: [
          { t: 'p', text: "He shook his head. Tack nodded, as at a fair decision, and ate Wes’s share. He did it one seed at a time, and each hull went over the rail and into the same square foot of snow. By ten o’clock there was a small dark place there, like something a careful animal had left." }
        ] }
    ] },
    { t: 'p', text: "At ten o’clock it started, and it started as a sound." },
    { t: 'p', text: "It was at the top of the street, where the buses were. It was high, and there were no words in it, and it did not stop for breath. He had heard it once before, at the Carmel pool, on the last day of school, when the gate was opened. Herman B took his chin off the sill." },
    { t: 'p', text: "“The doors,” said Strand, “are open.”" },
    { t: 'p', text: "Then they came." },
    { t: 'p', text: "They came down the middle of Jordan Avenue in packs, by color. Red first, forty of them, in a wedge, and then a green, and something lavender behind the green that was faster than both. Every pack had its envelopes over its head. Every pack was screaming the name of a house, and when it came level with the right lawn it broke for it all at once, like starlings, and the lawn screamed back and came out to meet it. It looked like eight hundred of them. Drew had stopped writing by the second bus." },
    { t: 'p', text: "A girl in red went over a snowbank without touching it and landed running." },
    { t: 'p', text: "“Nine-five,” said Dell. “She stuck it.”" },
    { t: 'p', text: "A girl in green lost a shoe in the road and kept going on one. Another girl in green picked it up without breaking stride and carried it behind her at arm’s length, like a baton." },
    { t: 'p', text: "“The record will show a shoe,” Strand said, writing." },
    { t: 'p', text: "The porch clapped. Lambda Nu clapped for everything. It was house policy, and older than the dog. They clapped for the red and the green and the shoe, and Gabe Ostrowski beat on the bottom step with a broom handle, and across the way a whole lawn of girls in lavender turned and curtsied at thirty men with shovels and turned back." },
    { t: 'p', text: "Across the street and three houses up was the Tudor. Its lawn was cream and gold from the walk to the ivy, a hundred girls deep, and they were not jumping. They were singing something with parts. Half of Zeta had walked over to stand along the front of it in their letters. At the head of them, a yard out on the snow by himself, stood Reid Halloran, bareheaded, in a quarter-zip, with his arms already open." },
    { t: 'p', text: "There was nothing coming yet for him to open them at. He had them open anyway, and was laughing at something over his shoulder, and it looked right. He was the kind of person who could stand in a road with his arms out and have it be right. Wes had tried more than once to hold that against him. It had never taken." },
    { t: 'p', text: "The cream pack came out from behind the lavender." },
    { t: 'p', text: "She was near the front of it. She had a cream jersey on, with gold letters across the chest and a white collar turned out over the neck of it, and her hair was down. He had not seen it down and running. She ran like someone who had been taught to, by a person with a stopwatch, on grass. The girls on either side of her were flailing. She was not." },
    { t: 'p', text: "She was laughing. It was the public one, the one that carried. He had heard it across this street from this porch before, and he knew what it was for. It was for a lawn. It got there ahead of her, and the lawn took it up." },
    { t: 'p', text: "She did not break for the lawn with the others. She came straight down the road, and she ran into Reid, and Reid picked her up off the snow as if she had been thrown to him and turned once with her, all the way round, with her feet out behind." },
    { t: 'p', text: "Thirty girls screamed as if that had been the purpose of the day." },
    { t: 'choice', id: 'e1c1_hands', style: 'action', prompt: "*The lift. One turn. Thirty men, and a shovel.*", options: [
      { tag: 'Face', text: "Both hands on the shovel. Finish the step.",
        fx: { flag: { porchHands: 'shovel' }, log: "Bid Day. You watched from the porch." },
        blocks: [
          { t: 'p', text: "He put both hands on the shovel and cleared the top step." },
          { t: 'p', text: "The top step was clear. It was painted boards with some salt on them. He took the blade along it from one end to the other, at the right angle, and put a tablespoon of salt over the side into the yews, and squared the shovel up when he was done." },
          { t: 'p', text: "“The record will show,” Strand said, not looking up from the pad, “that the walk was maintained.”" },
          { t: 'p', text: "Tack said nothing. From Tack that was approval." }
        ] },
      { tag: 'Face', text: "Hands in his coat. Watch it like weather.",
        fx: { flag: { porchHands: 'pockets' }, log: "Bid Day. You watched from the porch." },
        blocks: [
          { t: 'p', text: "He leaned the shovel on the rail and put his hands in the coat, and watched it as he would have watched weather come in over a field. It was not coming for him. A person could stand on a porch and say what kind it was." },
          { t: 'p', text: "His left hand lay against the lining. On the other side of the lining there was a stiff edge, where a laminated card lived. He did not take it out. He knew what was on it." },
          { t: 'p', text: "He counted the turn. It was one." }
        ] },
      { tag: 'Face', text: "Hands on the rail. Clap when the porch claps.",
        fx: { flag: { porchHands: 'rail' }, log: "Bid Day. You watched from the porch." },
        blocks: [
          { t: 'p', text: "He leaned the shovel on the post and put his hands on the rail. The porch clapped, and he took them off the rail and clapped with it." },
          { t: 'p', text: "Lambda Nu applauded the lift as it had applauded the shoe, at length and with whistling. He was one pair of gloves in thirty. Nobody across the street could have picked his out." },
          { t: 'p', text: "“Louder for the Kappa Rhos,” Drew said, up the walk. “They tip.”" },
          { t: 'p', text: "He clapped louder. It was easy. That was the surprise of it. He had expected to have to lift something." }
        ] }
    ] },
    { t: 'p', text: "His face had not done anything. He knew that without a mirror, as he had known it in a crouch with a runner on third. He had kept one for years for men who were trying to read it from ninety feet. It was the last piece of the equipment he still had, and it went on by itself." },
    { t: 'p', text: "She was Reid’s. She was his in the road, and in the letters, and in the eyes of a hundred girls who had just been shown it. That was the fact, and he was going to live in it. He had been living in it since August, and he knew where the furniture was. What he was waiting on today was smaller, and it was allowed. There was a desk that had been shut for five days. If it opened, he would have a friend back." },
    { t: 'p', text: "The rail creaked." },
    { t: 'p', text: "“Watch check,” Tack said. He did not turn his head." },
    { t: 'p', text: "“On.”" },
    { t: 'p', text: "Reid set her down. She did not get a second on her own feet. A girl had her by both hands, and then another had her round the neck, and she went back through the cream and gold from sister to sister, like a bucket going down a line to a fire. Her head went under. He lost her, and found the collar again further in, and lost it." },
    { t: 'p', text: "At the edge of the lawn a blonde girl in the same jersey was standing with a planner under her arm. A senior handed her a clipboard. She took it without looking down, as if it had been hers all along and somebody had only been holding it." },
    { t: 'p', text: "On the top step of the Tudor a woman in a white wool coat stood by herself and watched the lawn, as a person watches a kitchen she will have to answer for." },
    { t: 'p', text: "Caroline Whitlock did not look at the Lambda Nu porch. She did not look at it running, or in the air, or once in all the time she was being handed back toward the door. He noticed that she didn’t. He filed it under sense. There were a hundred girls on that lawn who would have seen where she looked, and a woman on the step." },
    { t: 'p', text: "There was a bus still at the corner, with its door open, for a house on Third Street." },
    { t: 'p', text: "A pack in sky-blue shirts went by the walk at a dead run, late, and one, in a yellow scarf, shouted “Thank you!” at a bus driver." },
    { t: 'p', text: "Gone." },
    { t: 'p', text: "Then the street went indoors. It went a lawn at a time. The red went in, and the green, and across the way the Tudor took its hundred up the steps by twos, still singing, and the door shut on the song in the middle of a word. The speakers were lifted in off the sills. Somebody upstairs at the lavender house was still playing “Tik Tok,” and now it could be heard that it was only the one song." },
    { t: 'p', text: "Reid went back over the snow with his hands in his pockets and half of Zeta round him. He looked like a man who had been asked to do one thing that morning and had done it well." },
    { t: 'p', text: "There were thirty men on a clean walk with shovels. In the road lay an envelope, and a hair ribbon, and a green shoe." },
    { t: 'p', text: "“Somebody return that,” Drew said. “Not you, Dell.”" },
    { t: 'p', text: "“And that,” said Strand, capping his pen, “is the procession. The chair will entertain a motion to go inside.”" },
    { t: 'p', text: "It was moved, and seconded, and carried by thirty men going up the steps at once. They went past Wes on both sides. Teo knocked a shoulder into his going by, which was Teo’s way of saying a paragraph. The storm door banged eleven times. Herman B was taken in by the collar, complaining." },
    { t: 'p', text: "Wes could not go in. He stayed where he was, on the boards, with shovel twenty-two." },
    { t: 'p', text: "Tack had not moved either. He was back at the far end, with the seeds, looking at the street as he looked at any street. He did not say why he was still out there. It was his porch." },
    { t: 'p', text: "Wes took off his right glove. He got the phone out of the coat and laid it on the porch rail, face up, where the paint was flat. He did that before he did anything else. Then he put the glove back on, and took hold of the shovel, and looked for something to do with it." }
  ],
  next: 'desk_open'
});
