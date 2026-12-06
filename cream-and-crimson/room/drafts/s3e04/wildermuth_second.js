// S3E04 wildermuth_second — TIER-1 (Kelsey), heat 0. Canon path only (jerseyNum '8', firstServe 'over').
// e4m5_caboose (phone, 3:15 PM, shown as the afternoon's text): kWordText ('captain'|'girlfriend'|'vote').
// A loss, two games to one. No league facts, bracket, fee or opponent name; the other side is six people in headbands.
// She never blames anyone on her floor. Ruth Ann has no contractions. Sully's "Thirty" matches his morning number.
// No Caroline on the page. The night at Teter (Bree in her own bed, by treaty) is carried by teter_lot's first paragraph,
// because ruth_walk falls between.
PART('wildermuth_second', {
  title: "A Close Two-One",
  location: "Wildermuth · a late court",
  time: 'Wed Jan 27, 2010 · 9:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "It had come at a quarter past three, in the back row of an accounting lecture, while a man at the front depreciated a truck. He had read it under the desk. He had gone on reading it, off and on, for six hours." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
      { from: 'kelsey', text: "hi boyfriend. that's a word now. the caboose has a boyfriend. travis is gonna be SO weird", time: 'Wed 3:15 PM' }
    ] },
    { t: 'choice', id: 'e4m5_caboose', style: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', time: 'Wed 3:16 PM', prompt: "*A quarter past three. The truck had four years left in it.*", options: [
      { tag: 'Flirt', text: "“hi captain.”", sms: "hi captain.",
        fx: { flag: { kWordText: 'captain' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
            { from: 'kelsey', text: "that's CAPTAIN GIRLFRIEND", time: 'Wed 3:16 PM' }
          ] }
        ] },
      { tag: 'Plain', text: "“hi girlfriend.”", sms: "hi girlfriend.",
        fx: { flag: { kWordText: 'girlfriend' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
            { from: 'kelsey', text: "ok i screamed. bree's mad", time: 'Wed 3:17 PM' }
          ] }
        ] },
      { tag: 'Joke', text: "“does the caboose get a vote”", sms: "does the caboose get a vote",
        fx: { flag: { kWordText: 'vote' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
            { from: 'kelsey', text: "the caboose IS the vote", time: 'Wed 3:16 PM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "At twenty to ten he took his coat off in Wildermuth, and the 8 was under it. The stepladder stood at the post with nobody on it. The boy with the whistle had not come. The lines were to be called tonight by whoever stood nearest them, on their honor." },
    { t: 'p', text: "The other side were six people in headbands. The headbands were white, and they matched. Somebody had gone to a store and bought six. They warmed up without talking, and hit every ball as if the ball owed them something and had been dodging them." },
    { t: 'p', text: "Kelsey looked at them for a time with her hands on her hips." },
    { t: 'p', text: "“Okay,” she said. “Team meeting.”" },
    { t: 'p', text: "Sully came on the brace, and Teo with the book under his arm, since he had been given the book back on condition that he never write in it while a ball was up. Ruth Ann came last and stood where there was room, in the 4, with her cardigan over it." },
    { t: 'p', text: "“He’s my boyfriend.” She had a thumb out sideways at Wes, and did not look at him. Her ears had gone red. “That’s the whole meeting. Hit at him harder.”" },
    { t: 'p', text: "“Treaty’s amended,” said Bree. She had a yellow Post-it in the waistband of her shorts, with writing on it, and she had brought a pen to a volleyball match. He initialed it against Shayna’s back, with the dots." },
    { t: 'p', text: "Sully leaned over to Teo. He did not lower his voice, since he did not have a lower one. “Thirty days and Carmel’s got a girlfriend. Big week for the program.”" },
    { t: 'p', text: "Teo opened the book. There was a ruled heading at the foot of the page that said OTHER BUSINESS. He wrote under it." },
    { t: 'p', text: "“I had noted it,” said Ruth Ann. She took her cardigan off and folded it and went to the service line." },
    { t: 'p', text: "Kelsey watched her go. “She *noted* it. When did she note it? I only found out last night.” Then she clapped twice, and it was a volleyball match." },
    { t: 'card', kind: 'time', text: "9:44 PM" },
    { t: 'p', text: "The headbands took the first game, and it was not close. They had a boy on the right side who hit the ball straight down, and a girl in the back who could not be made to miss. She passed everything to the same spot, and stood there afterward looking bored." },
    { t: 'p', text: "Kelsey called it all. She said short, and deep, and line, and *yours Shayna,* and she was right, and it did not help, because the ball was down before the word was done. When Sully played one off his chin she said, “Great idea, wrong body part!” When Teo was aced twice running she said, “That’s on me, I had you a step in.” She had not had him a step in. Wes had been standing next to him." },
    { t: 'p', text: "In the second game the rotation brought the 8 round to serve." },
    { t: 'p', text: "“It’s a ball,” she said, from the net, without turning round. “You’ve met. You’ve *dated.*”" },
    { t: 'p', text: "He threw it up and hit it overhand, as he had last week, when it had shaken both posts. This one cleared the tape by a foot and came down inside the back line, flat and hard." },
    { t: 'p', text: "The bored girl passed it to the spot. The boy on the right hit it straight down." },
    { t: 'p', text: "“*In!*” Kelsey had both arms up anyway. “He served it *in!* Overhand! Did everybody see that? Write it down, Teo!”" },
    { t: 'p', text: "“The ball is up.”" },
    { t: 'p', text: "“The ball is *down,* Teo, we lost the point, write it down!”" },
    { t: 'p', text: "He got one more, later, and that was in as well, and they hit that one down too. It did not matter. A week ago he had sat down." },
    { t: 'p', text: "It was Ruth Ann who took the game. She went to the line at nine to twelve and looked over the net as she had looked last week, at a shelf. She swung once from the shoulder. The ball went to the back corner on the left, and nobody in a headband was there." },
    { t: 'p', text: "She did it seven times. Sully counted." },
    { t: 'p', text: "On the eighth the bored girl was standing in the corner before the ball was struck. She had worked it out for herself. She passed it to the spot, and looked across the net at Ruth Ann without any expression. Ruth Ann looked back at her in the same way. Then she pushed a pin into her hair and went to her place in the back row." },
    { t: 'p', text: "They held on to it, and had the second game by two. Kelsey wrote it on her wrist. She did not blow on it." },
    { t: 'p', text: "The third went point for point. He could not have told anyone afterward how they stayed in it, except that she would not let it get away. She hit from the left and from the right and once from so far behind the line that Bree said “*Kels*” in a warning voice while the ball was still in the air. It went down. She set Lincoln, who had never been set in his life, and Lincoln hit it into the bored girl’s corner and then stood looking at his hand." },
    { t: 'p', text: "At thirteen all a ball of theirs caught the top of the net. It ran along the tape for a foot or so, thinking, and dropped on the blue side, a hand’s breadth from the cloth. Nobody could have reached it. Shayna had not got as far as bending her knees." },
    { t: 'p', text: "“That’s nobody’s,” Kelsey said at once. “That’s the net’s. That’s between me and the net.”" },
    { t: 'p', text: "The last one was a ball that went off Sully’s forearms sideways, fast, toward the bench and the wall behind it. It was gone. Everybody on the court could see that. Kelsey went after it anyway, from the far side of the floor, in five steps and then no steps. She was in the air and flat when she got her fist under it, a yard from the wall, and the ball came back up over her own head into the court, and she went into the bench." },
    { t: 'p', text: "It came down in the middle of the blue side. Wes was nearest. He got his arms out and said “Mine,” and passed it, and it went over. The boy on the right hit it straight down." },
    { t: 'p', text: "That was the match. The headbands shook hands along the net in a line, like a wedding party. Kelsey shook every hand. She said “Good game” six times and meant about four of them." },
    { t: 'p', text: "She came back to the bench with a red mark on her hip the shape of its corner. “You said ‘mine,’” she said to Wes. “That’s the best pass you ever made. I’m not even kidding.” Then she sat down, and looked at the net, and it began." },
    { t: 'p', text: "Shayna checked the clock over the far door. She did it openly, as a nurse does when a thing starts. “She does this,” she said. “It has a timer.”" },
    { t: 'p', text: "“I’m not doing anything. I’m just saying. Point one, third game. Short serve, Bree’s got it, fine. Point two, the big kid goes line and it’s *out,* it’s out by a shoe, and who calls it? *She* calls it. With her own foot on it. That’s a self-called line, and I’d like to know where she went to school.”" },
    { t: 'p', text: "She went through the third game a point at a time. There were twenty-eight points in it. She had every one of them, in order. He had played in the game and could not have sworn to five. She did not put any of them on anybody in a blue shirt. When the ball in question had gone off Teo’s shoulder, it had been a hard ball. When it had gone off Wes’s knee, the serve had been rude. All the wrong in the world was on the other side of the net, and wore a headband." },
    { t: 'p', text: "“They *matched,* bud. Somebody had a meeting about that.”" },
    { t: 'p', text: "At twenty minutes she got to the net cord, and stayed there some time. She was going to write to someone. She did not know who you wrote to about a net, but there was a person, there was always a person, and Lincoln was going to find out who." },
    { t: 'p', text: "“I will find out,” Lincoln said. “I think it is not ideal to send it.”" },
    { t: 'p', text: "“I’m sending it.”" },
    { t: 'p', text: "A man came through with a dust mop four feet wide and did the court round them. Bree lay on the floor and lifted her legs for it. Sully ate the saltines out of the laundry bag. Ruth Ann sat at the end of the bench with her cardigan buttoned and a pair of court shoes on her knee, held by the laces, and listened to all of it with her back straight, as people sit through a long sermon by a preacher they like." },
    { t: 'p', text: "At forty minutes Kelsey did the headbands again. At fifty she showed Wes the corner of the bench in her hip, and blamed the bench." },
    { t: 'p', text: "Then the long hand came round to where Shayna had marked it. Kelsey stopped. She stopped in the middle of the word “tape.” She picked the book up off Teo’s knee and read the three scores in it, one after the other. She breathed out through her nose." },
    { t: 'p', text: "“Okay,” she said. “A *close* two-one.”" },
    { t: 'p', text: "Her whole face came back, as when a switch is thrown. She looked round at the six of them as if she had just walked in and was glad to find them there. “Who’s hungry? I’m starving. Sully, did you eat my saltines? Did you eat *all* of them? Wow. Okay. Good for you. Linc, you hit a ball! With your hand! Bree, get off the floor, a man just mopped that.”" },
    { t: 'p', text: "“Hour,” Shayna said to Wes. “On the nose. Her sister says their mom used to set the oven timer.”" },
    { t: 'p', text: "Kelsey had the laundry bag over her shoulder. She came and stood in front of him, a good deal closer than a captain needed to, and that was allowed now. There was purple on her wrist. She had written the third score under the other two." },
    { t: 'p', text: "“Sorry about the hour,” she said. “It’s not about you guys. It’s never about you guys. I just really, really like winning, and then I have to go put it somewhere.”" },
    { t: 'p', text: "“Where’d you put it?”" },
    { t: 'p', text: "“The net. The net can take it.” She kissed him once, quickly, on the mouth, in front of a man with a dust mop, and looked very pleased with herself about it. Then she turned him round by the shoulders to face the end of the bench." },
    { t: 'p', text: "“Walk my sixth home. Then come lose to me at something else.”" },
    { t: 'set', fx: { log: "Lost the second match. She announced you." } }
  ],
  next: 'ruth_walk'
});
