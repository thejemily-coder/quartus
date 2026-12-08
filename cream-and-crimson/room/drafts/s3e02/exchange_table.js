// S3E02 exchange_table — TIER-1. S3 caps: romance 30, others 20, wes.want -12..+12.
// kelsey.bond 0 / kelsey.trust 5 / kelsey.ledger 0 / kelsey.family 0 initialized at her entrance.
// kelsey.bond +1 at "Oh, bud." (every road), +1 on kRematch:'catch' only; each behind a clamp at 4. No other stat moves.
// The scarf is yellow once and unexplained; kScarfClocked is not set. She never says "Kincaid" or "Carmel."
PART('exchange_table', {
  title: "Seven to Nothing",
  location: "Phi Lambda Nu, North Jordan Avenue · the front room",
  time: 'Fri Jan 15, 2010 · 9:05 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "At five past nine a chartered bus stopped at the foot of the walk and let out forty-one freshmen in sky blue. They came up toward the house in a column, and the column lasted about as far as the second square. They had been in a sorority for four days. They were loud about it, as people are loud about a new car." },
    { t: 'p', text: "Wes had the storm door. Nobody had assigned it to him. He had carried eleven tables and then found that he was standing next to a door, and he was the kind who held one." },
    { t: 'p', text: "A junior with a clipboard stood on the top step and counted them through by touching the air over each head. “Thirty-eight. Thirty-nine. Shayna, that’s not your coat. Forty.” Every one of them said the same thing as she crossed the sill, which was “Oh my God, it’s *colder.*” It was. The furnace in that house had opinions, and tonight it had gone to bed early. Half of them kept their coats on. The other half gave them to Gabe Ostrowski, who stood in the hall with his arms out like a man being fitted for a suit." },
    { t: 'p', text: "The forty-first had a scarf on over the sky blue, yellow, wound twice, and she did not take it off. She was tall. She said “Thank you!” to Gabe for taking her coat, with her whole face, as though he had pulled her out of a river. Then she said it to the door, for being held. Wes was attached to the door at the time, and got some of it. Then she looked past Gabe, down the hall to the front room and the long table there, and said, to nobody, “Is that the table? Is there a game? Who’s their best?”" },
    { t: 'set', fx: { setStat: { 'kelsey.bond': 0, 'kelsey.trust': 5, 'kelsey.ledger': 0, 'kelsey.family': 0 } } },
    { t: 'p', text: "Ten minutes later she went back down the hall and thanked Gabe again, for returning it." },
    { t: 'p', text: "Across Jordan the Kappa Rho porch light was on, and under it a girl in a parka was smoking with her hood up. Kasia. She looked at the bus, and at the last of the sky blue going in, and at Wes with a storm door in his hand. She gave him two fingers off the eyebrow. He gave her two back. Next door to her, Zeta’s windows were already loud, and every one of them was lit." },
    { t: 'p', text: "He let the door go and went in." },
    { t: 'p', text: "Drew’s speakers were on the mantel, where a book usually lived, and they played “Party in the U.S.A.” twice in the first half hour, because the first time had gone so well. The room found its level. Colin was by the hall with the junior, whose name was Tori, being correct to her about the fire exits; she was writing it down, and he looked as if nobody had ever written him down before. Strand had three girls against the bookcase and was explaining the julep. None of them had asked. One of them had started nodding in advance. Herman B worked the room in his tie, low and steady, accepting hands." },
    { t: 'p', text: "The long table was in the front room. Reid had been right about that. By half past nine it had cups down both sides of it, a third full each, and it had been decided that it would be pledges against pledges, six a side." },
    { t: 'p', text: "Lambda Nu sent Teo first, because he had read about it. Sully went fifth, with a can of Vernors poured out into his cup and the fastest hands at the table. Wes went last. He was the tallest, and that had been the entire discussion." },
    { t: 'p', text: "Teo had printed the rules. There were not really any rules. He had found some anyway, and he took his place at the head of the line holding the sheet in his free hand, with his tie knotted." },
    { t: 'p', text: "The Taus put a girl named Bree Novak third and a girl named Shayna Briggs fifth. At the end of their line, opposite him, with one knee already bent like somebody waiting on a serve, was the scarf." },
    { t: 'p', text: "She was five-nine and quick, and she was grinning before there was anything to grin about. She was also talking. She had started before the first cup was down, in a voice that came from somewhere behind her nose and belonged to a man in a booth with a headset on." },
    { t: 'p', text: "“Novak is through. Briggs is *through.* Arnett steps to the line. The crowd is nervous.” She looked straight across the table at him. “The crowd is *him.*”" },
    { t: 'p', text: "She looked down the Lambda Nu line once while she said it, from the boy with the sheet of paper to the tall one parked at the far end, and he watched her do a sum. It did not take her long. Dell Fairbanks had pulled a chair to the window and announced that he would be scoring, and she had the score before he had sat down." },
    { t: 'p', text: "Sully came down the line with the sleeve of cups held out like a quiver. “Pick, Carmel. I’m telling you, the one with the split lip is lucky. I can’t prove it.”" },
    { t: 'choice', id: 'e2m2_cup', style: 'action', prompt: "*A sleeve of cups. One of them has a split in the rim.*", options: [
      { tag: 'Cup', text: "The top one.",
        fx: { flag: { whichCup: 'top' } },
        blocks: [
          { t: 'p', text: "He took the top one. It was a cup. Sully looked at it sadly, like a man watching somebody order the chicken." }
        ] },
      { tag: 'Cup', text: "The lucky one.",
        fx: { flag: { whichCup: 'split' } },
        blocks: [
          { t: 'p', text: "He dug down for the split one. It had a crack in the rim the length of a thumbnail, and somebody had drawn a small star next to it in ballpoint, long ago." },
          { t: 'p', text: "“*There* he is,” Sully said." }
        ] },
      { tag: 'Cup', text: "“Whichever.”",
        fx: { flag: { whichCup: 'whichever' } },
        blocks: [
          { t: 'p', text: "“Whichever.”" },
          { t: 'p', text: "“Whichever. He says whichever. To a *sleeve.*” Sully picked one for him, with care, and would not say which it was." }
        ] }
    ] },
    { t: 'p', text: "Game one. He had never done it, and everyone at the table found that out at the same moment. You drank, you set the cup on the edge, and you flipped it with one finger so that it landed on its mouth. His landed on its side four times. On the fifth it stood up, out of something like pity. The sky-blue end had been finished for so long by then that two of them had gone to pet the dog." },
    { t: 'p', text: "Game two. He got it on the second flip, and looked up, pleased. She had got hers on the first. She was holding it to the light, checking it for flaws." },
    { t: 'p', text: "“Arnett in one,” she told the ceiling. “The rookie in two. The rookie is *thrilled* with two. Somebody tell him.”" },
    { t: 'p', text: "Game three. Sully’s hands gave him a full cup’s lead; he had drunk and set before she had so much as picked hers up. She drank. She set. She flipped it once, and it sat down on the wood like a hat on a hook. When his landed she was leaning on the table with her chin on her fist, watching him work." },
    { t: 'if', cond: "f.whichCup === 'split'", then: [
      { t: 'p', text: "“No, take your time,” she said. “That’s the rookie’s cup. It’s got a *star* on it.”" }
    ], else: [
      { t: 'p', text: "“No, take your time,” she said. “The rookie’s got a process.”" }
    ] },
    { t: 'p', text: "Game four. “Left hand,” she told the room, and held the right one up empty, like a magician. It made no difference to anybody but her. “Arnett’s going lefty. She has been advised against it. She did not take the advice.” At the window Dell quit holding up fingers for Lambda Nu, to save his arm." },
    { t: 'p', text: "Before game five she pointed at him across the table." },
    { t: 'p', text: "“You’re flipping off a busted finger. The little one. It rolls. Switch hands.”" },
    { t: 'p', text: "He looked at his right hand. The fifth knuckle sat a quarter inch below the others, where it had sat since he was seventeen. He had not known it rolled. He switched. He lost faster. The cup left his left hand, crossed the table, and came to rest against her wrist." },
    { t: 'p', text: "She laughed. It was loud, and she did it with her whole back, bent over the table with both hands flat on it. She did not ask about the finger. She had seen it from eight feet, in a bad light, in four games, and she had used it once and put it down. She handed him his cup." },
    { t: 'p', text: "Game six. Sully got him two cups of lead and then came and stood at his shoulder to see it home. “Carmel,” he said, low, like a tower talking down a plane. “*Carmel.*” Wes understood every word. The plane went into the corn." },
    { t: 'p', text: "Game seven. Herman B put both front paws up on the bench at the Lambda Nu end, tie and all, and looked down the table. The room began to chant for the dog. Both houses did it, in two syllables, with clapping. Wes flipped under the noise. The cup went off the end of the table, and the dog took it away to the hall." },
    { t: 'p', text: "“The dog has the cup,” she said, in the voice. “The dog is their best player.”" },
    { t: 'p', text: "Then she quit the voice. She set her own cup upside down on the table in front of her and laid one finger on top of it. She looked at him." },
    { t: 'p', text: "“Scoreboard.”" },
    { t: 'p', text: "“Best of fifteen.”" },
    { t: 'p', text: "He heard himself say it. It was out before he had seen it coming." },
    { t: 'p', text: "The table roared. Sully put his forehead down on the wood. She tipped her head to one side and looked at him for a moment as you look at a puppy that has walked into a glass door and is backing up to try it again." },
    { t: 'p', text: "“Oh, *bud.*”" },
    { t: 'set', fx: { flag: { kMet: true, kGame: 'flipcup' } } },
    { t: 'if', cond: "(s['kelsey.bond'] || 0) < 4", then: [
      { t: 'set', fx: { stat: { 'kelsey.bond': 1 } } }
    ] },
    { t: 'p', text: "*Bud* was what he called Teddy." },
    { t: 'p', text: "He was charmed, and it was all over his face. He knew that, and he could not get it off. He had been beaten seven times running at a game for children by a girl in a scarf, and he was standing in a cold room grinning like somebody who had won something. At the wall Tack had a cup of something he was not drinking. He saw Wes’s face do it. Then he took an interest in his own boots." },
    { t: 'p', text: "Teo was already pouring. She needed eight." },
    { t: 'choice', id: 'e2c1_eighth', style: 'action', prompt: "*Seven to nothing. The cups are poured. She is waiting, with one finger on hers.*", options: [
      { tag: 'Game', text: "Play the eighth.",
        fx: { flag: { kRematch: 'played' }, log: "Seven to nothing. “Scoreboard.”" },
        blocks: [
          { t: 'p', text: "He played the eighth. The line went down both sides and came to the end, and he drank and set the cup on the edge and put one finger under it, the left. It went over once and sat down on its mouth, clean, and stayed there. It was the only time all night." },
          { t: 'p', text: "He looked up. Hers was already down." },
          { t: 'p', text: "“That’s eight. That’s the series.” She was a little out of breath. “You got *better,* though. I’m putting that in the write-up. ‘Showed improvement.’”" },
          { t: 'p', text: "She put her hand across the table and shook his once, hard, like a coach at the line after a game." },
          { t: 'p', text: "“Good game, rookie.”" },
          { t: 'p', text: "She meant it. He could tell, because she had quit grinning to say it. He had shaken a great many hands at a great many plates, win and lose, and most of them had been looking at the next kid in the line. She was looking at him." },
          { t: 'p', text: "“Eight-nothing,” he said." },
          { t: 'p', text: "“Eight-nothing. But a *close* eight-nothing. Seven goes on the trophy, though. The eighth was a courtesy, and I don’t put courtesies in writing.”" }
        ] },
      { tag: 'Game', text: "Concede, with a bow.",
        fx: { flag: { kRematch: 'conceded' }, log: "Seven to nothing. “Scoreboard.”" },
        blocks: [
          { t: 'p', text: "He picked up his cup, drank what was in it, and turned it over on the table, empty. Then he stepped back from the edge and bowed from the waist to the sky-blue end." },
          { t: 'p', text: "“The pledge class concedes.”" },
          { t: 'p', text: "“The chair,” said Strand, from the bookcase, “did not recognize a concession.”" },
          { t: 'p', text: "“The chair lost seven-nothing.”" },
          { t: 'p', text: "“The chair was not *playing,* Mr. Kincaid.”" },
          { t: 'p', text: "“Then the chair’s undefeated. Congratulations.”" },
          { t: 'p', text: "She curtsied. She did it in a ski jacket and a scarf, with two fingers holding out the hem of the jacket, and she went all the way down." },
          { t: 'p', text: "“I accept your surrender,” she said. “I’d have accepted it at four.”" },
          { t: 'p', text: "“I didn’t know at four.”" },
          { t: 'p', text: "“*Everybody* knew at four. The dog knew at four. That’s why he came over.”" }
        ] },
      { tag: 'Game', text: "“Pick something I’m good at.”",
        fx: { flag: { kRematch: 'catch' }, log: "Seven to nothing. “Scoreboard.”" },
        blocks: [
          { t: 'p', text: "“Pick something I’m good at.”" },
          { t: 'p', text: "“What’re you good at?”" },
          { t: 'p', text: "“I catch.”" },
          { t: 'p', text: "“Catch what?”" },
          { t: 'p', text: "“Anything you can throw.”" },
          { t: 'p', text: "She looked at him for a second with real interest. Then she took a ping-pong ball out of a cup on the mantel and threw it at his chest from six feet, hard, with no windup. He had it. She went to the bar and came back with a lime and threw that at his head. He had that. She backed up through the doorway into the hall, past Gabe and past the coats, and pulled off a glove and balled it and sent it over three heads on a flat line." },
          { t: 'p', text: "He had not moved his feet. He took the glove bare-handed, an inch behind Bree Novak’s ear. She felt it go by and put her hand up to her earring." },
          { t: 'p', text: "The room went quiet for it. It was a small quiet, about two seconds long, and all of it was for him." },
          { t: 'p', text: "She came back down the hall slowly, with one glove on." },
          { t: 'p', text: "“…Okay. *Okay.* That’s one. Seven-one.”" },
          { t: 'p', text: "“That wasn’t on the board.”" },
          { t: 'p', text: "“I’m the board, bud. Seven-one.” She held out her bare hand, and he put the glove in it." },
          { t: 'if', cond: "(s['kelsey.bond'] || 0) < 4", then: [
            { t: 'set', fx: { stat: { 'kelsey.bond': 1 } } }
          ] }
        ] }
    ] },
    { t: 'p', text: "The table broke up around them into people looking for their cups. She put her hand out to him again, and this time she did it like a person." },
    { t: 'p', text: "“Kelsey.”" },
    { t: 'p', text: "Her hand was cold, and there was a ridge of callus across it at the root of the fingers. It was a hand that had hit something ten thousand times, on purpose." },
    { t: 'p', text: "“Wes.”" },
    { t: 'p', text: "“I know. I asked your guy. He’s been yelling a town at you all night.”" },
    { t: 'p', text: "She looked down the table. Sully was stacking cups with a can of ginger ale at his elbow, in its green can. She looked at the can and came back." },
    { t: 'p', text: "“Your guy’s drinking ginger ale.”" },
    { t: 'p', text: "“He is.”" },
    { t: 'p', text: "“Cool.”" },
    { t: 'p', text: "That was all she said about it. He saw that she had seen. She had put it where it went, and it had taken her about as long as the fourth game." },
    { t: 'p', text: "On the mantel the speakers found “You Belong with Me.” Forty pledges took it badly and all together, with gestures. There was pointing at the chest. There was a section about bleachers, with a move for it. Strand quit talking about juleps for the first time since nine and watched, with his hands behind his back, like a man at a zoo." },
    { t: 'p', text: "She did not join in. She was up on her toes, looking over heads for somewhere to sit that was not under a speaker." },
    { t: 'p', text: "“Is there anywhere in this house it’s quiet?” she said, close to his ear, over the bridge. “Or warm? I’ll take either.”" },
    { t: 'p', text: "“There’s one radiator that works. It’s under the stairs.”" },
    { t: 'p', text: "“Is it quiet?”" },
    { t: 'p', text: "“It’s under the stairs.”" },
    { t: 'p', text: "“Sold. Show me. Thank you.”" }
  ],
  next: 'exchange_stairs'
});
