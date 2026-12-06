// S3E06 union_bit — TIER-1 (Kelsey), heat 0. Kelsey's one mistake; the season's one real fight. It begins two minutes after
// Caroline has left the building: she is not in the scene, nobody mentions her, and the fight is NOT about her.
// The bit replays Tuesday's net from wildermuth_four as drafted: number nine, three serves at Ruth Ann, "Shayna, switch with me",
// four straight, he sits down; then Wes's jaw, the right fist, the hand clapped on the wrist. Ruth Ann does not laugh and takes no
// side aloud (no contractions if she speaks; she does not speak). Kelsey is never the fool and never cruel: she was trying to make
// Ruth Ann laugh. Wes is wrong too: on the canon road his careful comes out FORMAL ("like a principal"), which is this week's
// resolve misfiring. He never raises his voice. No "temper", no Range Line Road, no April; he does not explain the hand.
// Ninety seconds on the steps. Neither texts. NO repair (the bench is Thursday's, E7, and hers). Nothing foreshadows.
// e6c14_bit (bitHow said|later|left), all three written in full. Fixed: kFight; kelsey.bond -1 (said, later) or -2 (left), floor 0;
// kelsey.trust does not move. DEVIATION (reported): the log line is road-specific on later/left, since "I said it like a
// principal" is only true on said. No "bud", no "Scoreboard".
PART('union_bit', {
  title: "Kincaid. Is. Displeased.",
  location: "Indiana Memorial Union · the Commons, then the south steps",
  time: 'Wed Feb 10, 2010 · 12:18 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The table had closed up over the three empty places. Lincoln had returned a chair to the people it belonged to and had entered that. The donut bag was down to the plain ones. It was eighteen minutes past twelve, and outside the long windows the snow was coming down fine and straight." },
    { t: 'p', text: "Owen Renner had a jelly donut left. He turned it round on its napkin. He had been at the table sixteen minutes and had said perhaps six things, and he got the seventh ready with some care." },
    { t: 'p', text: "“So what happened last night? I heard it was a Zeta six.” He did not look up at the word. “I heard there was a thing at the net.”" },
    { t: 'p', text: "“Oh my gosh,” Kelsey said. “Okay. *Okay.* No. You have to see it.”" },
    { t: 'p', text: "She stood up to tell it properly. She pushed her chair in, to have the room." },
    { t: 'p', text: "It was good. It was very good. She had number nine first: the walk back to the line, and the look across the net, and the toss. She did the serve three times. Each time she turned round and was Ruth Ann receiving it, with her forearms out and her feet together, and on her face no expression but a grave attention, like a woman reading the hymn board. Bree had her forehead on the table by the second one. Then Kelsey was herself. She made the T. She said, “Shayna, switch with me,” out of the side of her mouth. She put four through him in the air above the donuts, two down the line, and one off the top, and one in the belly, and on the fourth she was number nine again and sat straight down on the floor of the Commons with her legs out in front of her." },
    { t: 'p', text: "The table was hers. Teo was writing none of it down; he could not see to. At the next table three people had turned their chairs round." },
    { t: 'p', text: "She got up off the floor. She was flushed, and happy, and she looked down the table at Ruth Ann, who had watched every bit of it with her hands in her lap, and had not laughed. Her mouth had not moved at all. Kelsey saw that. She had the whole table, and she wanted the one more." },
    { t: 'p', text: "“And *this* one.” She pointed at Wes without looking at him. She was looking at Ruth Ann. “This one didn’t do one single thing. You know what he did? He did *this.*”" },
    { t: 'p', text: "She put her jaw out. She let her right arm hang and shut the fist at her side. Then she clapped her other hand onto her own wrist, hard, and held it, and dropped her voice into her shoes." },
    { t: 'p', text: "“**Kincaid. Is. DISPLEASED.**”" },
    { t: 'p', text: "The table loved it. Teo was crying. Owen was laughing with his mouth open and jelly on his thumb. The three at the next table had it too, and they did not even know who Kincaid was." },
    { t: 'p', text: "Ruth Ann did not laugh. She looked at her tray." },
    { t: 'p', text: "It was accurate. That was the trouble with it. She had the jaw, and she had the hand. She had got the hand exactly, in a gym, in one look, and now it was up in front of two tables of people with a voice on it. Under the edge of the table his own right hand had started across his lap. He stopped it, and laid it flat on his knee." },
    { t: 'choice', id: 'e6c14_bit', style: 'dialogue', prompt: "*Nine people. She is still holding her wrist, and she looks at you, grinning, to check.*", options: [
      { tag: 'Say it', text: "“I would rather you did not do that one.”",
        fx: { flag: { bitHow: 'said', kFight: true } },
        blocks: [
          { t: 'p', text: "“I would rather you did not do that one.”" },
          { t: 'p', text: "He said it levelly, and not loudly. There was not a contraction in it." },
          { t: 'p', text: "He had meant it to be gentle. Since Sunday he had been trying, on purpose, to be careful with her, and he had reached for careful now. It was the gentlest way he owned of saying stop. And it came out of him in a collar and tie, across a tray, in front of nine people." },
          { t: 'p', text: "Kelsey was still grinning. She was still in the voice. “Ooh, he’s *doing* it—”" },
          { t: 'p', text: "Then she saw his face, and she stopped. It was a second too late. Everybody at both tables had heard the second." },
          { t: 'p', text: "The grin went. She was embarrassed. Then she was angry at being embarrassed. It went in that order, and both showed, because nothing had ever happened in her that did not show. She let go of her wrist. She pulled her chair out and sat down in it, and looked at the donut bag." },
          { t: 'p', text: "Nobody laughed. Teo had stopped with the heel of his hand in one eye. The next table turned its chairs back, one at a time." },
          { t: 'p', text: "“The table will recess,” Lincoln said, carefully. He did not write it down." },
          { t: 'p', text: "She had her tray and her coat before anyone else had moved. Wes went out behind her. On the south steps there was snow on the limestone, trodden to gray in the middle, and people were going up and down round them with their heads lowered. She got as far as the second landing and turned round." },
          { t: 'p', text: "“It was a *joke,* Wes. You could’ve just *said.*”" },
          { t: 'p', text: "“I did say.”" },
          { t: 'p', text: "“**You said it like a principal.**”" },
          { t: 'p', text: "He could have told her why. It was right there. He could have told her what the hand was, and where it came from, and it would have taken two sentences. He did not. What he had instead was more of the same, and he heard it as it came out." },
          { t: 'p', text: "“I would have preferred that you—”" },
          { t: 'p', text: "“*Stop* talking like that!” A boy on the steps looked round and went on. She brought it down; she did not want it loud either. “I don’t want polite. I got polite. My mom’s *office* is polite. I want you to be *mad* at me. Like a person.”" }
        ] },
      { tag: 'Laugh', text: "Laugh along, and say it later, alone.",
        fx: { flag: { bitHow: 'later', kFight: true } },
        blocks: [
          { t: 'p', text: "He laughed." },
          { t: 'p', text: "It was not a good laugh. It was the right length and there was nothing in it. Ruth Ann heard that. She looked up from her tray at him, once, and down again." },
          { t: 'p', text: "Kelsey had been looking straight at him, to check, and she had seen him laugh. So she kept going. She did it again, with a walk. She did him ordering at the grill, with the fist, and she did him being handed a casserole. The next table clapped. She took a bow with her hand still on her wrist, and sat down against his shoulder, warm and out of breath, and ate the last of his cruller." },
          { t: 'p', text: "He said it at half past, on the south steps, when the others had gone on ahead. There was snow on the limestone, trodden to gray in the middle. She was winding the scarf." },
          { t: 'p', text: "“I’d rather you didn’t do that one. The hand.”" },
          { t: 'p', text: "Her hands stopped on the scarf. He watched her go back over the last twelve minutes. He saw her get to the place." },
          { t: 'p', text: "“You *laughed.*”" },
          { t: 'p', text: "“I know.”" },
          { t: 'p', text: "“I looked right at you. To *check.* That’s why I looked. And you laughed, so I kept going, in front of everybody, for like another minute. I did the *casserole.*” Her voice went up and she pulled it down. “You let me.”" },
          { t: 'p', text: "“It was a joke. I didn’t want to stop you in front of the table.”" },
          { t: 'p', text: "“It *was* a joke! You could’ve just *said!*”" },
          { t: 'p', text: "“I’m saying.”" },
          { t: 'p', text: "“You’re saying it out here. After.” She had the scarf in both fists. “You sat there and you were *nice* at me. I don’t want nice. I don’t want polite. I got polite, my mom’s *office* is polite. I want you to be *mad* at me. Like a person. When it’s happening.”" }
        ] },
      { tag: 'Walk away', text: "Get up and leave the table.",
        fx: { flag: { bitHow: 'left', kFight: true } },
        blocks: [
          { t: 'p', text: "He stood up. He took his tray in both hands, and his coat off the chair, and went. He did not say anything. He did not trust what he had, and so he took it out of the room." },
          { t: 'p', text: "Behind him a chair went back, quietly. Ruth Ann had risen. She took up her own tray and came after him, at her usual pace, down the aisle between the tables. She did not look at anybody. That left Kelsey Arnett standing at the head of two tables with her hand on her own wrist, in front of nine people, and the laugh dying a face at a time." },
          { t: 'p', text: "Ruth Ann put her tray on the belt beside his. She looked at him once. Then she went out by the east doors toward Read, and said nothing to him at all." },
          { t: 'p', text: "He was on the south steps when Kelsey came out. There was snow on the limestone, trodden to gray in the middle. She came fast, with her coat open and the scarf in her hand, and she was crying already, and furious at that." },
          { t: 'p', text: "“You *walked out* on me. With *Ruth Ann.*”" },
          { t: 'p', text: "“I didn’t ask her to get up.”" },
          { t: 'p', text: "“She got *up,* Wes! Everybody saw her get up!” She wiped her face with the scarf. “It was a *joke.* You could’ve just *said.*”" },
          { t: 'p', text: "“I did not think I could say it well.”" },
          { t: 'p', text: "“You didn’t say anything. You took your *tray.*” A boy on the steps looked round and went on. She brought it down. “I don’t want *well.* I don’t want polite. My mom’s *office* is polite. I want you to be *mad* at me. Like a person. To my *face.*”" }
        ] }
    ] },
    { t: 'p', text: "She took a breath. It shook. When she spoke again it was smaller, and she said it to the snow on the step between them." },
    { t: 'p', text: "“I was trying to make her laugh. Ruth Ann. She took three in the arms, and she didn’t say anything, and I wanted her to laugh.”" },
    { t: 'p', text: "“She didn’t.”" },
    { t: 'p', text: "“I *know* she didn’t.”" },
    { t: 'p', text: "Her eyes were full. She was furious about that too. She looked away from him, up over the trees, at the clock on the tower of the Student Building, and she looked at it as if it had done this." },
    { t: 'p', text: "“I have ed psych,” she said." },
    { t: 'p', text: "She went down the steps. She did not run, and she did not look back. Her hands were in her coat pockets, both of them, and the scarf trailed out of one. It came to him that she had come out of the Union without thanking the door. He had never seen her do that with a door before." },
    { t: 'if', cond: "f.bitHow === 'said'", then: [
      { t: 'p', text: "He stood where he was. He was wrong too, and he could see where. He had gone formal when he ought to have gone plain. He had meant to be good to her and had been correct at her instead, in front of her friends, and then again on the steps. He saw it when she was about forty yards off, by the bus shelter. It was too far to say anything across without raising his voice, and he did not raise his voice." }
    ], else: [
      { t: 'if', cond: "f.bitHow === 'later'", then: [
        { t: 'p', text: "He stood where he was. He was wrong too, and he could see where. He had meant to be good to her, and what he had done was sit and be agreeable while she went on, and hand her the bill afterward. He saw it when she was about forty yards off, by the bus shelter. It was too far to say anything across without raising his voice, and he did not raise his voice." }
      ], else: [
        { t: 'p', text: "He stood where he was. He was wrong too, and he could see where. He had meant not to say a thing badly, and so he had said nothing, and left her standing there with her hand on her wrist. He saw it when she was about forty yards off, by the bus shelter. It was too far to say anything across without raising his voice, and he did not raise his voice." }
      ] }
    ] },
    { t: 'p', text: "His phone was in his coat. He did not take it out. At the corner she had her own hands still in her pockets, and she turned north with the crowd and was gone behind a plow." },
    { t: 'if', cond: "f.bitHow === 'left'", then: [
      { t: 'if', cond: "(s['kelsey.bond'] || 0) >= 2", then: [
        { t: 'set', fx: { stat: { 'kelsey.bond': -2 } } }
      ], else: [
        { t: 'if', cond: "(s['kelsey.bond'] || 0) >= 1", then: [
          { t: 'set', fx: { stat: { 'kelsey.bond': -1 } } }
        ] }
      ] },
      { t: 'set', fx: { log: "Wed Feb 10. I took my tray and left the table." } }
    ], else: [
      { t: 'if', cond: "(s['kelsey.bond'] || 0) >= 1", then: [
        { t: 'set', fx: { stat: { 'kelsey.bond': -1 } } }
      ] },
      { t: 'if', cond: "f.bitHow === 'said'", then: [
        { t: 'set', fx: { log: "Wed Feb 10. I said it like a principal." } }
      ], else: [
        { t: 'set', fx: { log: "Wed Feb 10. I laughed, and said it after." } }
      ] }
    ] }
  ],
  next: 'ribbon_bus'
});
