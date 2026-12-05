PART('stepladder', {
  title: "One Inch",
  location: "The Lambda Nu walk · across North Jordan, Zeta Chi’s portico",
  time: 'Fri Jan 8, 2010 · 5:05 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Tack came down off the porch with two shovels on his shoulders, the good ones from the bunker. Somebody had burned ***TACKETT*** into each handle a long time ago, in capitals. He stopped in front of Wes and held one out, handle first." },
    { t: 'if', cond: "f.nine2 === 'withdraw'", then: [
      { t: 'p', text: "By his own letter, sealed in a jacket on the other side of the storm door, Wes was not anybody’s pledge at the moment. Tack had taken that letter out of the mailbox with his own hand. He held the shovel out anyway, and did not lower it." }
    ] },
    { t: 'p', text: "“Abeyance don’t cover porches,” Tack said." },
    { t: 'set', fx: { stat: { 'tack.bond': 1 } } },
    { t: 'p', text: "Wes took it. The plow had thrown a berm of gray slush across the end of the walk, knee-high, and the city’s sidewalk beyond it had not been done by anybody. That was the part that needed doing. They did the berm first. Tack worked without hurry and without stopping, a short stroke and a turn of the wrist, and Wes found the rhythm off him in a minute, the way you find a pitcher’s." },
    { t: 'p', text: "Across the street it was Zeta’s work weekend. A dozen pledges in hunter-green beanies were doing things to the front of the house. Three were on the portico steps with a bucket of rock salt between them. One straightened up with the bucket on his hip to rest his back, and looked across Jordan, and saw who was shoveling." },
    { t: 'p', text: "It was Cole Mahler. He did nothing a man on Zeta’s steps could be asked about later. He lifted his chin an inch, and held it long enough that it was not something that had happened to his neck, and went back to the bucket." },
    { t: 'p', text: "*Then you know where he lives.* Wes did. Across the street." },
    { t: 'p', text: "Above Cole, on the top step, stood a pledge in a parka with the hood up and nothing in his hands but a clipboard. He was not salting anything. He looked at his watch. He wrote something down. He looked across at two men with shovels and wrote something else. In December Wes would have seen a kid with a clipboard. He knew what it was now. It had his Tuesdays on it." },
    { t: 'p', text: "He lifted the shovel an inch off the concrete toward the top step. Blade up. A salute." },
    { t: 'p', text: "“Don’t,” Tack said. He did not turn his head or stop shoveling." },
    { t: 'p', text: "“He’s got my Tuesdays.”" },
    { t: 'p', text: "“Then give him a Friday of you shoveling.” A stroke; a turn of the wrist. “That’s all he gets.”" },
    { t: 'p', text: "Wes put the blade down." },
    { t: 'p', text: "There was a stepladder against the portico by the big doors, and a man on it in a waxed jacket the color of a wet field, unhooking a string of white Christmas lights from the cornice one clip at a time. He did it neatly, as though somebody might be taking a picture for a mailer." },
    { t: 'p', text: "Garrett Strickland. In December, on a concourse, Wes had not been sure. He was sure now. It was the haircut, and the hand on the clip, and the nose, which from across a street in the last of the light was very nearly straight, and was not, quite, and Wes knew to the night why not." },
    { t: 'p', text: "Strickland looked down for the next length of string, and while he was looking down he looked across Jordan, and saw a pledge in abeyance on the city’s sidewalk with a snow shovel." },
    { t: 'p', text: "He did not smile. He inclined his head one inch, the way a man does across a room to someone who has settled an account with him. Then he went back to the clips." },
    { t: 'if', cond: "f.nine2 === 'own'", then: [
      { t: 'p', text: "Since this morning there had been an answer in Columbus, in four sentences, in ink. The man on the ladder did not know it yet. For now he was a man on a ladder who thought he had been paid." }
    ] },
    { t: 'p', text: "Under the ladder, holding it with both hands, was Reid Halloran, in a green beanie with a pompom and a face pink with cold and with being glad to see somebody. He let go of the ladder with one hand, which the ladder did not care for, and waved with his whole arm, the way you wave at a ballgame to a friend in a better section." },
    { t: 'p', text: "His mouth made *KINCAID!*, with all the capitals in it. A plow came down Jordan between them just then, orange light going round, and took the word with it. Reid did not seem to mind. He grinned at the plow as if it had been his idea." },
    { t: 'p', text: "Wes found that his left hand had stopped." },
    { t: 'p', text: "It was on the shaft of the shovel, just above the blade, where the weight went. It was not tight. It was only not moving, the way a catcher’s glove does not move when it already knows where the ball is going. Below it, on his wrist, the Hamilton sat on its own worn hole." },
    { t: 'if', cond: "(s['wes.temper'] || 0) < 3", then: [
      { t: 'set', fx: { stat: { 'wes.temper': 1 } } }
    ] },
    { t: 'p', text: "Beside him Tack’s shovel went on. Stroke. Turn. Tack did not look at the hand or at the ladder. He said nothing at all, which in Tack was a decision." },
    { t: 'p', text: "Wes shoveled. By the fifth stroke the hand was a hand again. They did the city’s sidewalk to the property line and then, because Tack did not stop at property lines, the next house’s. When Wes looked up, the lights were a coil in a pledge’s arms and the ladder was folded flat against the portico with nobody on it." },
    { t: 'set', fx: { flag: { strickSeen2: true, coleShovel: true } } }
  ],
  next: 'tenth'
});
