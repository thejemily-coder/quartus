PART('stairs_a', {
  title: "The Line Holds",
  location: "Zeta Chi · the main staircase · the doorway at its top",
  time: 'Sat Nov 14, 2009 · 1:13 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Three men were taking a fourth up the main staircase. They had him by both arms and by the back of his belt, and he was letting them." },
    { t: 'p', text: "It was Cole Mahler, in pledge khakis and a blue oxford with the tail out. A Greyhounds lanyard swung from his hip pocket. His feet found each stair half a second late. He was not fighting. That was the thing. Ten days ago he had stood on a landing in Briscoe and said he would still put Wes in jail if he could. Now he had the look of someone who has already been told what happens." },
    { t: 'p', text: "Garrett Strickland came behind in a gray quarter-zip with the flag pin on it. He had one hand flat on the back of Cole’s neck and was steering with it, the way you would walk a child through a crowd. Hutch had the left arm and Pruitt the right. They had stalled on the twelfth stair of sixteen, because Cole’s legs had stopped." },
    { t: 'p', text: "“Open late tonight, Mahler,” Hutch said, to the ceiling." },
    { t: 'p', text: "Strickland looked over his shoulder, and his face opened as if they had met at a wedding. “Kincaid! You got your letters. Good. This is house business. Remedial reading. He’s behind. You know how it is with Mahlers. Somebody always has to explain things to them twice.”" },
    { t: 'p', text: "Behind Wes, Teo had Sully under the arms and was walking him at the door. Teo’s jacket was on Wes’s back, tight across the shoulders. His hands were in its pockets. They had been there since the curb on Jordan. He had not been asked." },
    { t: 'p', text: "The front doors stood open to the cold, and there was a voice in them he would have known anywhere. He did not turn toward it. He went up the stairs on the banister side, one at a time, with his hands in another man’s pockets. Nobody stopped him. They had been told not to." },
    { t: 'if', cond: "f.coleCover === 'warn'", then: [
      { t: 'p', text: "He passed within a foot of Cole Mahler. Cole’s eyes were on him already. They had been since the foyer. He had been looking for the one who sent the napkin." }
    ], else: [
      { t: 'p', text: "He passed within a foot of Cole Mahler, and Cole’s eyes came up, and stayed." }
    ] },
    { t: 'p', text: "At the top he turned around in the doorway, with his body between the four of them and the hall. He had seen the hall once, turning. A runner. Closed doors. A radiator with composition books stacked on it. On the last door, a square of yellow." },
    { t: 'p', text: "He stopped. It did not drop on him. It came on the way a room cools." },
    { t: 'p', text: "“Garrett. I would like you to let go of him.”" },
    { t: 'p', text: "The contractions had gone. He heard them go. Strickland said something pleasant to Hutch about the hour, and Hutch laughed, and nothing happened for a while. The Den’s stereo came up through the floor." },
    { t: 'p', text: "His ears went red. It took its time. Strickland came up two stairs to see them, and brought the boy one stair with him at the end of his arm." },
    { t: 'p', text: "“Look at that. *There* he is.”" },
    { t: 'p', text: "In the left pocket of a jacket that was not his, his hand opened and closed. Once. Nobody saw it. He felt the lining move over his knuckles." },
    { t: 'p', text: "“Relax, Kincaid.”" },
    { t: 'p', text: "He waited for the smile. He knew the order now; a man had named that face to him over eggs. It did not come." },
    { t: 'p', text: "Somebody had started up from the foyer on the wall side. A camel coat. He did not look at it." },
    { t: 'p', text: "His right hand came out of Teo’s pocket and crossed his body. And this time he felt it go. He stood inside his own arm and felt the thumb find the buckle, and the strap come back through the keeper, and the weight leave the wrist. In the barn another man’s fingers had been there first. Nobody’s were there now. He knew whose hand it was. He could have stopped it. The Hamilton went into his own front pocket. His wrist was cold." },
    { t: 'p', text: "Under the floor somebody turned the stereo off." },
    { t: 'p', text: "“Watch check.” It came from the front door, past a boy’s shoulder, at an ordinary volume." },
    { t: 'p', text: "“It is off.”" },
    { t: 'p', text: "Nobody on the stairs took it for a joke." },
    { t: 'choice', id: 'e9c6_stairs', style: 'action', prompt: "*The watch is in your pocket. You are between them and the hall.*", options: [
      { tag: 'Between', text: "Get between them and the stairs. Say nothing yet.",
        fx: { flag: { stairsSaid: 'between' }, log: "Zeta’s main stairs. The watch was off. Nobody was hit." },
        blocks: [
          { t: 'p', text: "He said nothing. He had asked once, and he had the answer. He looked at the two stairs between Strickland and the door the way he used to look at a baseline with a runner on third." }
        ] },
      { tag: 'Cole', text: "“Cole. Look at me.”",
        fx: { stat: { 'cole.thaw': 1 }, flag: { stairsSaid: 'cole' }, log: "Zeta’s main stairs. The watch was off. Nobody was hit." },
        blocks: [
          { t: 'p', text: "“Cole. Look at me.”" },
          { t: 'p', text: "He had never said the first name to him. Cole looked. Nobody else on that staircase had said a word to him, only about him." },
          { t: 'p', text: "“You do not have to go up there.”" },
          { t: 'p', text: "“Yeah I do,” Cole said, very quietly." },
          { t: 'p', text: "“Not tonight you do not.”" }
        ] },
      { tag: 'The watch', text: "Take it out of your pocket. Put it back on. In front of all of them.",
        fx: { stat: { 'wes.temperFloor': -1 }, flag: { stairsSaid: 'watch', watchBackOn: true }, log: "Zeta’s main stairs. The watch was off. Nobody was hit." },
        blocks: [
          { t: 'p', text: "He took it out of his pocket." },
          { t: 'p', text: "It took eight seconds, and they were long. The strap went around the wrist. The tongue went through the buckle. His fingers were stupid, and the pin missed the worn hole and found it. The end went through the keeper. Four men and a boy stood on a staircase and looked on. They had no idea what they were seeing." },
          { t: 'p', text: "From the front door Tack made a sound that was not a word." },
          { t: 'p', text: "It was the first time a Kincaid man had ever put it back on." }
        ] }
    ] },
    { t: 'if', cond: "s['wes.temperFloor'] < 0", then: [ { t: 'set', fx: { setStat: { 'wes.temperFloor': 0 } } } ] },
    { t: 'set', fx: { stat: { 'wes.exposure': 1, 'cole.thaw': 5, 'strickland.grudge': 3, 'caroline.seen': 1 }, flag: { 'incident.tier': 'A' } } },
    { t: 'if', cond: "s['wes.exposure'] > 10", then: [ { t: 'set', fx: { setStat: { 'wes.exposure': 10 } } } ] },
    { t: 'if', cond: "s['strickland.grudge'] > 10", then: [ { t: 'set', fx: { setStat: { 'strickland.grudge': 10 } } } ] },
    { t: 'p', text: "Strickland used the hand he already had. He closed it on the back of the boy’s neck and bent him at the waist, toward the edge of the stair, the way you push a dog’s nose at a mess." },
    { t: 'p', text: "“Bow to the man, Mahler. Go on. His family’s done so much for yours.”" },
    { t: 'p', text: "Cole’s hands came up too late. He made no sound at all." },
    { t: 'p', text: "Wes did what a catcher does with a runner coming home. He did not go to the man. He took the space. One step down, into the eighteen inches between Strickland’s chest and the top of the stairs, so that the next stair up, for anybody, went through him. He put his hands back in Teo’s pockets. He was near enough to smell the bourbon." },
    { t: 'p', text: "“I think he’s done reading,” he said. “I’d really like us all to have a good night.”" },
    { t: 'p', text: "There were two contractions in it. Down in the foyer somebody breathed out." },
    { t: 'if', cond: "f.watchBackOn", then: [
      { t: 'p', text: "Strickland looked at him for a long count. He had come for a police report. He was being offered a pleasantry by a man who had just buckled a wristwatch at him." }
    ], else: [
      { t: 'p', text: "Strickland looked at him for a long count. He had come for a police report. He was being offered a pleasantry by a man with a bare wrist." }
    ] },
    { t: 'p', text: "It was a long count. Wes could smell him, and see where he had missed a place shaving, under the jaw. He could feel the Hamilton going, a small quick thing, against his own body. Nobody on the staircase moved. A count like that can go either way, and everyone on it knew which way this one had been built to go. Wes kept his hands where they were. He kept his eyes on the hand on the neck and not on the face. He had been taught to look at hands." },
    { t: 'p', text: "She had come up the wall side while Strickland was deciding. He had not taken his eyes off a hand to see who. She was in the doorway now, above him and behind him, where there had never been anybody." },
    { t: 'p', text: "She put her hand on the back of his neck." },
    { t: 'set', fx: { flag: { firstTouch: true, seenColumn: true } } },
    { t: 'p', text: "She did it without thinking. It lay flat, and cool, above the collar and under the hair, with no grip in it. The count was still going, and the hand was in it." },
    { t: 'p', text: "They both went still. So did the house. Teo in the front door with a friend’s weight on him. Tack beyond, on the porch boards. Jimmy Calloway in the foyer with a book shut on one finger. Out on the lawn something clicked." },
    { t: 'p', text: "Four seconds. He did not turn around. He had not seen who it was, and he knew who it was. Nobody else in that house had a hand that cold, or that steady. He could feel her pulse in the heel of it. It was not fast." },
    { t: 'p', text: "Strickland was looking past him now, up into the doorway. Whatever he had built the count for, it had not been this. He took his hand off Cole’s neck one finger at a time." },
    { t: 'p', text: "She took the hand back and looked at her palm once, like a person checking a figure. The hall was behind her. She did not look at that." },
    { t: 'p', text: "“Psycho,” he said, going down. He did not say it loudly, and he said it to his own actives, like a diagnosis he was sorry not to have confirmed. “Put him to bed. He can read tomorrow.”" },
    { t: 'p', text: "Hutch and Pruitt let go and went after him. Cole Mahler stood on the thirteenth stair under his own power with nobody holding him. He looked at Wes’s wrist. He looked at the pocket." },
    { t: 'if', cond: "f.watchBackOn", then: [
      { t: 'p', text: "“You took it off.”" },
      { t: 'p', text: "“Yes.”" },
      { t: 'p', text: "“And then you put it back.”" },
      { t: 'p', text: "“Yes.”" }
    ], else: [
      { t: 'p', text: "“You took it off.”" },
      { t: 'p', text: "“Yes.”" },
      { t: 'p', text: "“And then you didn’t.”" },
      { t: 'p', text: "“No.”" }
    ] },
    { t: 'p', text: "Cole had a brother. “…Huh,” he said. It was the most frightened he had been all night, and it was not of Wes. He went down the stairs by himself, holding the banister like an old man." },
    { t: 'p', text: "Wes stayed where he was. His legs wanted a minute. Nothing had happened, and his heart was going as if all of it had." },
    { t: 'p', text: "At the foot of the stairs something went across Strickland’s face. It was not disappointment. He had not got his police report. He had got something to tell Reid Halloran at breakfast, and he had four witnesses for it." },
    { t: 'p', text: "“Kincaid.” It was the voice for buildings, at an ordinary volume, and it was for the room. “I’m parked on Jordan. You’re going to walk me to my car.”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'set', fx: { setStat: { 'wes.temper': 2 } } },
    { t: 'p', text: "She came past him to go down first, and he saw her face. He looked for it there. He had looked for it in every face since he was seventeen, and he had always found it. It was not there. Her left cheek was drawn in, as if she had hold of it from the inside. That was all." },
    { t: 'p', text: "She went down with one hand on the banister, and he went a stair behind. The Hamilton was going, where it was. He could feel that it was going. In the foyer she did not slow." },
    { t: 'p', text: "“James. Find Reid.”" },
    { t: 'p', text: "At the door Tanner Hollis got out of the way of both of them. Tack had his hands open at his sides." },
    { t: 'p', text: "“Ma’am. Whatever you did.”" },
    { t: 'p', text: "“I did nothing, Mr. Tackett. I arrived.”" },
    { t: 'p', text: "He looked at the back of Wes’s neck, and then at her hand. He had been wrong about one thing since Wednesday, and he was a man who wrote that down. Then he looked at Wes." },
    { t: 'p', text: "“Watch check.”" },
    { t: 'if', cond: "f.watchBackOn", then: [
      { t: 'p', text: "“…On.”" },
      { t: 'p', text: "Tack nodded. He went on nodding a little after he had meant to stop." }
    ], else: [
      { t: 'p', text: "“…Pocket.”" },
      { t: 'p', text: "“Put it on when you can do the buckle. Not before.”" }
    ] },
    { t: 'p', text: "There was a Saab at the curb. She was already on the walk. She did not look back to see that he was behind her." }
  ],
  next: 'causeway'
});
