// S6E02 five_fifteen — "Five Fifteen" — standard. Group D. sc 12, target 850, cap 900.
// Wed Sep 8, 2010, 5:13-6:20 AM. The SRSC, the far court. Isaiah, Simone (scorer's table, chemistry, coffee), Darius (baseline, a ball under each arm).
// b1 three hours and a half of sleep (down Piper's fire escape at 1:40); there at 5:13 because he was not there Friday (*can't. sorry*).
// b2 the shoes from the Briscoe desk are on Isaiah's feet.
// b3 ★ m12 s6e02m12_missed (own | work | sorry) -> s6e2Missed; sets s6IsaiahSaidIt; isaiah.bond +1 any (<30). Isaiah does not ask where he was. Simone looks up at "Friday".
// b4 the work; the walk-on tryout date unknown: "They'll post it. They post it when they post it." [I]
// b5 Simone, at the fountain, to Wes only: "You look like a man who's been in two places." / a library / "Mm." (a read of his face; she knows nothing.)
// b6 Darius: is it true about the pong table. "It's true about the table." First time asked by someone with no house.
// b7 6:20: "Friday." / "Friday." (s6FiveFifteenBack). No E1 read in this scene.
// NEVER: Isaiah on girls; Simone knowing anything; the tryout date; Caroline's name.
PART('five_fifteen', {
  title: "Five Fifteen",
  location: "Bloomington · the SRSC, the far court",
  time: 'Wed Sep 8, 2010 · 5:13 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He had come down a fire escape at twenty to two. He had slept three hours and a half, on his back, with the box fan going and the window full of the street lamp. At five he was up and in shorts, and at thirteen minutes past he was coming through the doors of the SRSC in the dark, past a desk worker asleep with his chin on his fist." },
    { t: 'p', text: "He was early because he had not been there on Friday. On Friday at a quarter past five there had been a text on his phone that said *gate’s open. 5:15 means 5:15.*, and he had sent back two words, and one of them had been *sorry*." },
    { t: 'p', text: "The far court had its lights on and nobody on the other five. Isaiah Booker was already shooting. He shot the way he did everything at that hour, without hurry and without a wasted motion, from the left elbow, the ball going up and coming down through the net with a sound like a page turning. He had the shoes on. They were the shoes from the box that had gone down Jordan by mistake with a mini-fridge, and been carried up Fee Lane, and set behind a desk, and smelled out." },
    { t: 'p', text: "Simone was at the scorer’s table with a chemistry text open flat and a coffee in a paper cup, as she had been all spring. Darius Pryce stood on the baseline with a ball under each arm, six foot five of elbows in a Fort Wayne Snider shirt with the sleeves cut off, waiting to be told what the balls were for." },
    { t: 'p', text: "Wes went under the basket. Isaiah made the next one. The ball came down and Wes took it off the floor and put it back out to him, chest-high, without being told, which was the job." },
    { t: 'p', text: "Isaiah shot it. It went in. He did not turn round." },
    { t: 'p', text: "“You missed Friday,” he said." },
    { t: 'p', text: "That was all of it. At the scorer’s table Simone looked up at *Friday*, and then down again at her chemistry." },
    { t: 'choice', id: 's6e02m12_missed', style: 'dialogue', prompt: "“You missed Friday.”", options: [
      { tag: 'Own it', text: "“I did. I’ve got no reason I’d say out loud.”",
        fx: { flag: { s6e2Missed: 'own', s6IsaiahSaidIt: true }, log: "Wed Sep 8, the 5:15. Isaiah said I missed Friday. I said I did, and I had no reason I'd say out loud." },
        blocks: [
          { t: 'p', text: "“I did,” Wes said. “I’ve got no reason I’d say out loud.”" },
          { t: 'p', text: "Isaiah turned then and looked at him, once, for about the length of a free throw. “Okay,” he said. The next ball came at Wes chest-high and hard, and he caught it, and that was the whole of the conversation." }
        ] },
      { tag: 'Work', text: "Rebound harder and say nothing.",
        fx: { flag: { s6e2Missed: 'work', s6IsaiahSaidIt: true }, log: "Wed Sep 8, the 5:15. Isaiah said I missed Friday. I didn't answer; I rebounded." },
        blocks: [
          { t: 'p', text: "Wes said nothing. He went and got the next one, and the one after that. He got them off the rim and off the floor and once off the wall behind the basket, and put every one of them back out chest-high. Forty of them. He counted, because Isaiah was counting." },
          { t: 'p', text: "After the fortieth Isaiah held the ball a second before he shot it. “Okay,” he said." }
        ] },
      { tag: 'Sorry', text: "“Sorry.”",
        fx: { flag: { s6e2Missed: 'sorry', s6IsaiahSaidIt: true }, log: "Wed Sep 8, the 5:15. Isaiah said I missed Friday. I said sorry." },
        blocks: [
          { t: 'p', text: "“Sorry,” Wes said." },
          { t: 'p', text: "“Don’t be sorry.” Isaiah shot. It went in. “Be here.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['isaiah.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'isaiah.bond': 1 } } } ] },
    { t: 'p', text: "He did not ask where Wes had been. He never had. He shot, and Wes rebounded, and Darius ran the outlet to the other end and back, and Isaiah called the count under his breath in sets of ten, the way his father had once called hymn numbers." },
    { t: 'p', text: "The walk-on tryout was still a rumour with no date on it. Wes asked." },
    { t: 'p', text: "“They’ll post it,” Isaiah said. “They post it when they post it.” He made one from the corner. “I’ll be ready when they post it. That’s the only part I get.”" },
    { t: 'p', text: "At ten to six Wes went to the fountain on the wall. Simone came over with her coffee, as if she had been going that way anyway, and stood and watched him drink with the expression she used on a problem set that had nearly come out." },
    { t: 'p', text: "“You look like a man who’s been in two places,” she said." },
    { t: 'p', text: "He straightened up. “I’ve been in a library.”" },
    { t: 'p', text: "“Mm,” said Simone." },
    { t: 'p', text: "She went back to her chemistry. It had been a read of his face and nothing else, and she did not follow it anywhere. She did not need to. She had said it out loud, and now it was in the gym with them." },
    { t: 'p', text: "Darius came off the baseline at six with both balls under one arm, shining with sweat, and stood in front of Wes and looked down at him, which very few people could do." },
    { t: 'p', text: "“Can I ask you something, sir?”" },
    { t: 'p', text: "“Don’t call me sir.”" },
    { t: 'p', text: "“Is it true about the pong table?”" },
    { t: 'p', text: "“Darius,” said Isaiah, from the elbow." },
    { t: 'p', text: "“I’m asking if it’s *true.*” Darius was wounded on behalf of the question. “I’m not asking anything else. I’m just asking that.”" },
    { t: 'p', text: "Wes thought about it. Everybody had asked him about the table, in one way or another, for six days. The house had asked. The row had asked. A desk on a Sunday had told it back to him. Every one of them had had a porch or a house or a stake in it. This was the first time anybody had asked him who had no house at all, just a ball under each arm and a room on Fee Lane." },
    { t: 'p', text: "“It’s true about the table,” he said." },
    { t: 'p', text: "Darius nodded slowly, satisfied, as if a fact had been checked against a fact. He did not ask the next thing. He was from Fort Wayne. He went and put the balls in the rack." },
    { t: 'p', text: "At twenty past six the light was coming up gray over the fieldhouse in the high windows, and Isaiah picked up the jug off the baseline and screwed the cap on." },
    { t: 'p', text: "“Friday,” he said." },
    { t: 'p', text: "“Friday,” Wes said." },
    { t: 'set', fx: { flag: { s6FiveFifteenBack: true } } }
  ],
  next: 'the_draft'
})
