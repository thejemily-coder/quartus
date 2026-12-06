// S3E06 desk_tuesday — "Somebody's Checking". TIER-1 (Dani; Dani with Kelsey). Group C (Opus). heat 0. S3 caps: romance 30, others 20.
// Canon path only: indict 'asked' (the pitch: level, she looks at him all the way, one degree warm), tuesdayDesk 'hi', daniFightTold 'told',
// daniEditHow 'decent', kToldCleared (the donuts are ruling_noon's text, verbatim: "for the pledge class. all of him").
// e6m8_region (regionReply state|dont); e6c10_checking (daniAfterK cost|better|signed). Fixed: kThankedDani; dani.anger +1 (clamp 20) -> 6.
// Dani tells Kelsey NOTHING; "Carmel" never in front of Kelsey; Wes gets nothing while Kelsey is at the counter.
// No line, look or option leans on why Dani ended it; "I ain't takin' it twice" is hers and unexplained. The coat on the hook; no slip produced.
// The user's note (her first time; he means to deserve her) is present as resolve; the pew is not quoted (seam B -> C). No Caroline.
PART('desk_tuesday', {
  title: "Somebody’s Checking",
  location: "Briscoe Quad · the front desk",
  time: 'Tue Feb 9, 2010 · 4:08 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "4:08 PM" },
    { t: 'p', text: "It had snowed all night and had not finished. He came in by the front with it on his shoulders and stood on the rubber mat to let it go, because there was a sign about the mat in her handwriting." },
    { t: 'p', text: "Tuesday. Dani was on the stool in the gray fleece, with the binder squared to the counter’s edge and the little television under it showing the dumpster going white. Her long black coat was on the hook behind her, where it lived from four to eight. The spoon pen stood in the cup, spoon up." },
    { t: 'p', text: "She looked up." },
    { t: 'p', text: "“Hi, Carmel.”" },
    { t: 'p', text: "Level, the way it had been for a week. But she looked at him the whole time she said it, all the way, and at the end of the two words there was one degree in it that had not been there last Tuesday. Not two. He knew a thermostat when somebody had touched it." },
    { t: 'p', text: "She went back to the log. “Heard y’all lost a football game.”" },
    { t: 'choice', id: 'e6m8_region', style: 'dialogue', prompt: "*Sunday, in Franklin, a man went out on a porch in his shirtsleeves. She wants none of that. She wants a line.*", options: [
      { tag: 'Plain', text: "“The whole state.”",
        fx: { flag: { regionReply: 'state' } },
        blocks: [
          { t: 'p', text: "“The whole state.”" },
          { t: 'p', text: "“Not the whole state.” She did not look up. She wrote a time in a column." }
        ] },
      { tag: 'Deflect', text: "“Don’t.”",
        fx: { flag: { regionReply: 'dont' } },
        blocks: [
          { t: 'p', text: "“Don’t.”" },
          { t: 'p', text: "Her mouth did the thing it did instead of a laugh, at the binder, and stopped." }
        ] }
    ] },
    { t: 'p', text: "“I’m from the Region,” Dani said. “We got the Bears. I been sad longer.”" },
    { t: 'p', text: "He came to the counter without a slip and put his hands flat on it anyway, and she saw him do that and capped the red pen." },
    { t: 'p', text: "She had been there at the start of it, in the fall. It seemed to him she ought to have the end." },
    { t: 'p', text: "“Columbus ruled,” he said. “Today. It came to my mother’s house. I’m cleared.”" },
    { t: 'p', text: "She put the pen down, parallel to the binder, the way she did when the thing on the counter outranked the log." },
    { t: 'p', text: "“For real.”" },
    { t: 'p', text: "“Deemed.”" },
    { t: 'p', text: "“*Deemed.*” She said it like a word she meant to use on a witness some day. Then the plain thing, in her own voice: “Good. That’s good, Carmel. I’m glad.”" },
    { t: 'p', text: "She was. It was on her whole face for a second, and nothing she had said to him a week ago on a court floor was taken back by it. She could hold two things. That was the thing about her." },
    { t: 'p', text: "He opened his mouth." },
    { t: 'p', text: "“Still thinkin’,” she said, before he could. “Don’t look at me like that. It ain’t a quiz.”" },
    { t: 'p', text: "He had not been going to ask. A little. He signed for nothing and went up." },
    { t: 'card', kind: 'time', text: "7:20 PM" },
    { t: 'p', text: "Dinner at the house was over. He had been a pledge again for an hour and had passed the salt by order, and had come back through the snow for his books for Wells and the 8 for after. He was halfway across the lobby when the doors let the cold in behind him, and a voice came in with it." },
    { t: 'p', text: "“*Bud.*”" },
    { t: 'p', text: "Kelsey, in the yellow scarf, with snow in her hair and on her eyelashes, and in both arms, like a baby, a white paper bag gone see-through in spots with grease." },
    { t: 'p', text: "“Gas-station donuts. A dozen. Well, eleven, I had to test one, that’s the law.” She held the bag up. “For the pledge class. All of him.”" },
    { t: 'p', text: "She had to be signed in. She went to the counter with the bag in the crook of one arm, and Dani turned the binder round with one hand and set the spoon pen on it with the other, and Kelsey bent and began, in her round hand, the A taking more than its share of the box. *K. Arn—*" },
    { t: 'p', text: "“Two T’s,” Dani said, before she had got there." },
    { t: 'p', text: "Kelsey looked up and beamed. Being remembered did that to her. “You *remembered.*” She finished the T’s. The ID went on the nail. Dani turned the pen toward the host’s box and held it there by the cap, and Wes came to take it." },
    { t: 'p', text: "He did not get there. Kelsey had put both elbows on the counter." },
    { t: 'p', text: "She dropped her voice to the level she believed was private, which was the level of a drive-through, and said it straight across the binder." },
    { t: 'p', text: "“Hey. He told me. That you yelled at him.” She nodded, as if Dani might want it confirmed. “He said it was about whether he’s being as good to me as he ought to be.”" },
    { t: 'p', text: "A breath. She had planned this on the walk over; he could see her getting it right." },
    { t: 'p', text: "“And I don’t know you. I know you two went out, and it didn’t work out, and you’ve been more than decent about it. And you didn’t have to do that. For a girl you met one time over a binder.” She lifted one shoulder. “So. Thank you. I like that somebody’s checking.”" },
    { t: 'p', text: "Then she opened the bag across the counter, the way you open a bag to a kid. “Do you want a donut? There’s a blueberry.”" },
    { t: 'p', text: "Wes was standing a yard off with his hand out for a pen he had not been given, and there was nowhere at all to put himself." },
    { t: 'p', text: "*As good to me as he ought to be.* He had handed her those words himself, in the car on 46, with the sleet coming at the windshield. They had been true and they had been the part he could hand her. That was Friday afternoon. He had not known, Friday afternoon, what they would sound like coming back to him in her voice on the far side of Friday night." },
    { t: 'p', text: "She had told him she was waiting to be sure. She had told him plainly, more than once, the way she told him the score. And on Friday she had been sure, in a white house at the end of a lane, and it had been her first time with anybody, and the anybody had been him. *I waited for it to be worth it and it was.* He had been inside that for four days, happy, and had hardly stood outside it to look. He looked now. A girl who waits until she is sure, leaning on her elbows to thank a stranger for keeping an eye on how he treated her. She would thank a person for that. She would walk over in the snow to do it." },
    { t: 'p', text: "It did not make him feel guilty, exactly. It made him feel like setting his feet. He liked her more this week than last; he could have said so to anyone in this lobby. He wanted, very simply, to be what she thought she had. He wanted there to be nothing for anybody to check." },
    { t: 'p', text: "Dani’s face did one thing. It did it very fast, the way a hand comes off a stove, and then it was put away, and he would not have seen it if he had not spent a semester learning that face." },
    { t: 'p', text: "She looked at Kelsey. Not at him. She did not look at him at all." },
    { t: 'p', text: "“Somebody’s got to, hon,” she said. She reached into the bag and took the blueberry. “He bein’ good to you?”" },
    { t: 'p', text: "“He ironed a shirt for my mamaw.”" },
    { t: 'p', text: "“Did he.” Dani’s eyes did not move to him by so much as a degree. “Front *and* back?”" },
    { t: 'p', text: "“*Both sides.*”" },
    { t: 'p', text: "Lincoln had done the back. Wes did not feel this was the moment." },
    { t: 'p', text: "“Well.” Dani tore a napkin off the stack and set the donut on it, square to the edge of the counter, as if it had come in the mail and needed signing for. “Then I’ll keep checkin’.”" },
    { t: 'p', text: "The drawer by her knee came open. A peppermint, the soft white kind in the clear wrapper, came out of it and across the counter to Kelsey under two fingers." },
    { t: 'p', text: "“For the stairs.”" },
    { t: 'p', text: "“*Thank* you.” Kelsey put it in her coat pocket and kept her hand on it, as she had the last time. That was all. There was nothing else at that counter for her to find: not one look held too long, not one pause in the wrong place, not one word under a word. He had been watching for it with everything he had. Dani had said on a court floor that it was not hers to say, and she had meant it to the letter." },
    { t: 'p', text: "Kelsey was already going, the bag up against her chest. “I’m hiding these from Sully.” At the stair door she caught it on her palm as it swung back. “Thank you!” she told it, and went up." },
    { t: 'p', text: "The door sighed shut. The lobby was empty." },
    { t: 'p', text: "Ten seconds. He opened his mouth." },
    { t: 'p', text: "“Don’t,” Dani said, low, to the binder." },
    { t: 'p', text: "He shut it." },
    { t: 'p', text: "“She thanked me.” A breath through her nose, the long one. She squared the binder with both hands, though it was square. “I took that. I ain’t takin’ it twice.”" },
    { t: 'choice', id: 'e6c10_checking', style: 'dialogue', prompt: "*She took it. All of it, and kindly. Now there is the lobby, and him, and a line in her binder with nothing in the host’s box.*", options: [
      { tag: 'Truth', text: "“I know what that cost you.”",
        fx: { flag: { daniAfterK: 'cost' }, log: "Told Dani he knew what it cost her." },
        blocks: [
          { t: 'p', text: "“I know what that cost you.”" },
          { t: 'p', text: "“You don’t.” She picked up the red pen and capped it, though it was capped. Then, after a second, not unkindly, only accurately: “But okay. Mine.”" },
          { t: 'p', text: "She turned the binder back round to her side. “Host signs, Carmel.”" },
          { t: 'p', text: "He signed, *W. Kincaid,* and the time. She read it, left to right, and put *D.C.* at the end of the row." }
        ] },
      { tag: 'Resolve', text: "“I’m going to be better to her. I mean it.”",
        fx: { flag: { daniAfterK: 'better' }, log: "Told Dani he means to be better to her." },
        blocks: [
          { t: 'p', text: "“I’m going to be better to her. I mean it.”" },
          { t: 'p', text: "She looked at him then. It was the first time since the doors had let Kelsey in. It was a long look, the one from court four with the volume turned all the way down, and he stood in it and did not explain anything, because she had told him once that he started talking like a transcript when he did." },
          { t: 'p', text: "“You asked me what better looks like.”" },
          { t: 'p', text: "“I did.”" },
          { t: 'p', text: "“I got one piece.” She tipped her head at the stair door, and at the napkin, where the blueberry sat square to the edge. “That wasn’t it. Her thankin’ me. Whatever better is, it don’t have that in it.”" },
          { t: 'p', text: "He heard it. It went in and stayed, the way her things did." },
          { t: 'p', text: "“That’s all I got.” She pulled the binder back round to her side and turned the host’s box to him with one finger. “I’ll keep thinkin’. Sign. Go change.”" },
          { t: 'p', text: "He signed, *W. Kincaid,* and the time. She put *D.C.* at the end of the row." }
        ] },
      { tag: 'Quiet', text: "Say nothing. Sign his own name under Kelsey’s.",
        fx: { flag: { daniAfterK: 'signed' }, log: "Signed under Kelsey’s name and said nothing." },
        blocks: [
          { t: 'p', text: "He said nothing. He took the spoon pen out of the cup himself and turned the binder a quarter turn, and wrote in the host’s box, in the line under hers." },
          { t: 'p', text: "She watched him write it. *W. Kincaid, 7:26.* Under *K. Arnett,* with its two T’s." },
          { t: 'p', text: "“Yeah,” she said. “That’s the order. Remember it.”" },
          { t: 'p', text: "She took the binder back and put *D.C.* at the end of the row." }
        ] }
    ] },
    { t: 'set', fx: { flag: { kThankedDani: true } } },
    { t: 'if', cond: "(s['dani.anger'] || 0) < 20", then: [
      { t: 'set', fx: { stat: { 'dani.anger': 1 } } }
    ] },
    { t: 'p', text: "He put the pen back in the cup, spoon up, and went toward the stairs." },
    { t: 'p', text: "“Carmel.”" },
    { t: 'p', text: "He turned at the door. She had the blueberry in her hand and had taken a bite out of it, a big one, and she was looking at it with professional disappointment." },
    { t: 'p', text: "“Tell her it’s good,” she said, with her mouth full. “It ain’t. Tell her anyway.” She waved him off with the donut. “Go on. You’re lettin’ the heat out of my stairwell.”" },
    { t: 'p', text: "He went. Two flights up he could hear Kelsey telling somebody, at full volume, that the bag was not for him." },
    { t: 'set', fx: { log: "Tue Feb 9. Kelsey thanked her. Dani took it." } }
  ],
  next: 'wildermuth_four'
});
