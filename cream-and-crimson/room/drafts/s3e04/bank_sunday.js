// S3E04 bank_sunday — "The Last Two Hundred and Twelve". Group D (Opus). heat 0.
// e4c13_212: last212 ('own'|'jar'); colin.bond +1 on own (clamp 11); tack.bond +1 on jar (clamp 16); "Ask his father." displayed
// and locked (hint verbatim). arrearsCured ◆; lot.odds +1 (clamp 7). Arithmetic: 6,198 + 212 = 6,410.
// "The last of the Chicago twenties": canon (s2e07) has Jim's two twenties for gas; one is left, behind the laminated card.
// He counts out his father's $20 + nine $20s from a $200 withdrawal + $12 from his wallet = $212; one machine twenty goes back. No reply from Columbus is implied; nothing sealed; no "June,"
// "JRD" or "note." Sully: thirty-four. Brick: forty-one calls, said to nobody. Tack's last three lines are the beat's. No weather.
PART('bank_sunday', {
  title: "The Last Two Hundred and Twelve",
  location: "The Lambda Nu house · the dining room, then the porch",
  time: 'Sun Jan 31, 2010 · 3:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "thirty-four.", time: 'Sun 5:15 AM' },
      { from: 'wes', text: "thirty-four.", time: 'Sun 5:15 AM' }
    ] },
    { t: 'p', text: "Sully had sent it at a quarter past five and then come to the house at nine and dialed for seven hours with his phone plugged into the wall behind the sideboard, because it would not hold a charge and neither, he said, would he. He had been here both days. So had everybody. The dining room had the look of a place where people had been living on purpose: pizza boxes stacked by size on the radiator, a coffee urn borrowed from a church in Ellettsville, a sock on the chandelier that nobody would admit to." },
    { t: 'p', text: "The directory was finished. Drew had gone through it to the Z’s and then, out of thoroughness, to the inside back cover, where somebody in 1987 had written a telephone number and the word *KAREN.* He had not called Karen. The legal pad was finished too, every name on it crossed or circled. In the course of the afternoon Drew had telephoned a man in Tucson twice by accident, and the man in Tucson had given money both times, the second time out of what Drew described as pity." },
    { t: 'card', kind: 'time', text: "4:00 PM" },
    { t: 'p', text: "Lincoln turned the laptop round." },
    { t: 'p', text: "$6,198." },
    { t: 'p', text: "Nobody said anything for a moment. Drew wrote it on the poster board under the big number, and drew a line under it, and subtracted, the way they had taught him in the second grade, borrowing from the hundreds." },
    { t: 'p', text: "Two hundred and twelve dollars." },
    { t: 'p', text: "Colin was standing. He had been standing since about half past three, by the sideboard, with a certified-mail envelope already addressed in his own hand and the green card already filled in, holding it the way you hold a hymnal when you know the hymn. He did not say anything. He did not have to. Everybody at the table could see the envelope, and everybody at the table had already given what they had." },
    { t: 'p', text: "“That’s everybody,” Drew said. He meant the directory. “That’s everybody who ever lived here and picked up a phone.”" },
    { t: 'p', text: "At the far end of the table Brick put his phone down on the oak, screen down." },
    { t: 'p', text: "“Forty-one,” he said." },
    { t: 'p', text: "He was not saying it to anyone. Nobody answered him. Teo, without looking up, made a mark on the clipboard beside a name that did not belong to an alumnus." },
    { t: 'choice', id: 'e4c13_212', style: 'action', prompt: "*Two hundred and twelve dollars, and the envelope is addressed.*", options: [
      { tag: 'Own it', text: "Put in the last of it himself.",
        fx: { flag: { last212: 'own' } },
        blocks: [
          { t: 'if', cond: "(s['colin.bond'] || 0) < 11", then: [
            { t: 'set', fx: { stat: { 'colin.bond': 1 } } }
          ] },
          { t: 'p', text: "He stood up and put his coat on." },
          { t: 'p', text: "Inside the left side, behind the laminated card, was the last of the Chicago twenties: one of the two his father had handed him at the Accord with the hood up, for a full tank both ways. He had not needed it. He had not spent it either. He took it out and looked at it and put it in his shirt pocket." },
          { t: 'p', text: "“Twenty minutes,” he said, to Drew." },
          { t: 'p', text: "It was ten minutes to the Union at a walk, and he walked it fast. The cash machine was just inside the doors, with nobody at it on a Sunday. He took out two hundred dollars, which was more than he had taken out at one time in his life, and stood a second with the slip in his hand, reading the balance as if it were a box score. Then he walked back." },
          { t: 'p', text: "He counted it out on the table in front of Drew. Nine twenties from the machine, and his father’s on top, and from his wallet a ten and two singles. Two hundred and twelve. The tenth twenty went back in his pocket." },
          { t: 'p', text: "Colin looked at the money. Then he looked at Wes." },
          { t: 'p', text: "“You’re not initiated.”" },
          { t: 'p', text: "“I can count.”" },
          { t: 'p', text: "Something happened to Colin’s face that he took care of quickly. He uncapped a pen and wrote on the back of his own left hand, where he wrote everything he meant to remember, *K. — 212 — 1/31,* and looked at it, and seemed to decide that it was not good enough. He tore a sheet off Drew’s legal pad and wrote it again, properly, with the house’s name and the date and his own signature under it, and folded it once and gave it to Wes." },
          { t: 'p', text: "“Receipt,” he said. “The chapter does not take money it can’t account for. It has done enough of that.”" }
        ] },
      { tag: 'Pass it', text: "Pass Tack’s seed jar.",
        fx: { flag: { last212: 'jar' } },
        blocks: [
          { t: 'if', cond: "(s['tack.bond'] || 0) < 16", then: [
            { t: 'set', fx: { stat: { 'tack.bond': 1 } } }
          ] },
          { t: 'p', text: "Tack’s sunflower seeds lived in a peanut-butter jar with the label soaked off. It was on the table by his elbow, where it always was. Wes reached over and picked it up and looked at Tack." },
          { t: 'p', text: "Tack looked back at him for a second. Then he took the jar out of his hand, unscrewed it, and poured every seed in it out onto a paper plate, a slow gray hill, and screwed nothing back on, and handed the empty jar to Sully." },
          { t: 'p', text: "“Pass it,” he said." },
          { t: 'p', text: "It went round. It went round the way a plate goes round in church, except that everybody watched everybody else. Ones, mostly. Crumpled ones that had been through the wash. A five from Strand, with a flourish. Teo put in four dollars and wrote it down. Sully turned out both pockets of his shorts and found eleven dollars and a bottle cap, and put in the eleven and, after thought, the cap." },
          { t: 'p', text: "Lincoln, at the sideboard, took two quarters out of his pocket and dropped them in, one after the other, so they rang." },
          { t: 'p', text: "“I am not a member,” he said. “I am a creditor.”" },
          { t: 'p', text: "The jar came back to Tack. Drew counted it out on the oak with his pencil, in piles. It came to two hundred dollars and fifty cents and a bottle cap." },
          { t: 'p', text: "Tack reached into his shirt pocket, behind where the seeds usually were, and took out a ten and two ones and put them on the pile without looking at them. He took the fifty cents back out and gave it to Lincoln." },
          { t: 'p', text: "“Keep your quarters, Linc. You’re a guest.”" },
          { t: 'p', text: "“A creditor.”" },
          { t: 'p', text: "“A guest with a laptop.” He put the bottle cap in his own pocket. He did not explain that either." }
        ] },
      { tag: 'Ask', text: "Ask his father.", cond: "false",
        lockedHint: "He does not ask. That was settled in a garage." }
    ] },
    { t: 'p', text: "Drew wrote it on the poster board. Six thousand one hundred and ninety-eight, and under it two hundred and twelve, and a line. He added it the way he had subtracted it, carrying the one, out loud." },
    { t: 'p', text: "“Six thousand four hundred and ten,” he said. Then he looked at it a while, and said it again, as if checking that it held weight. “Six thousand four hundred and ten.”" },
    { t: 'p', text: "Cured. To the dollar." },
    { t: 'p', text: "Nobody cheered. Sully opened his mouth to and Tack looked at him and he shut it. It was not that kind of number. It was the kind you check." },
    { t: 'p', text: "Drew wrote the check on the house account, in ink, and tore it out along the perforation as if it might bruise. Colin put it in the envelope, and licked the flap, and pressed it shut along its whole length with the side of his thumb. He put on his coat. He did not give the envelope to a pledge to carry. He put it in the inside pocket and buttoned the coat over it, and walked out of the dining room and through the front room and out the front door and down the walk himself, as far as the street, and stood there a minute with his hand flat on the coat; and the whole house stood at the front windows and watched him, eleven men and a contractor, as if he were carrying something across a river. The post office on Kirkwood had a machine in its lobby that dated a receipt at any hour. He meant to stand at it before midnight, so that it would be postmarked the day it was owed." },
    { t: 'set', fx: { flag: { arrearsCured: true }, log: "Cured, to the dollar." } },
    { t: 'if', cond: "(s['lot.odds'] || 0) < 7", then: [
      { t: 'set', fx: { stat: { 'lot.odds': 1 } } }
    ] },
    { t: 'card', kind: 'location', text: "The porch" },
    { t: 'p', text: "Afterward Wes went out on the porch, because he could, and Tack came out after him with the seeds and stood beside him at the top of the steps. The light was going. Across Jordan, Zeta’s windows were coming on one at a time." },
    { t: 'p', text: "They looked up at the letters together. Tack had heard about it at supper the night before, along with the rest of the house; it had been the only good news of a bad Saturday." },
    { t: 'p', text: "“Leans, huh.”" },
    { t: 'p', text: "“A degree.”" },
    { t: 'p', text: "Tack considered it for a while, spitting the shells off the side of the steps into the hedge." },
    { t: 'p', text: "“Good,” he said. “Means a man did it.”" }
  ],
  next: 'sunday_home'
});
