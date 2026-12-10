// S4E08 east_stair — "Half Mine" — TIER-1 (Group A). SET PIECE. Mon Apr 12, 1:58–6:31 AM. Read, the east stair, the landing between
// two and three under the EXIT sign (the place he named on the S4E02 call; recognized ONCE in narration, never spoken). She keeps
// "Like before." by being there. c1 s4e8c1_first (went | right | sat): all arrive at "I went." He tells Lindsay's verdict nearly whole,
// in order; stops on "doesn't think I lied"; "The space is still held." (spaceStillHeld). "Then the choices were half mine." (not a
// confession, not an explanation; "That isn't the item."). His "Caroline." ONCE; "Yes." Her hand once in his hair ~4 AM, "Wes." (S4 #10);
// c2 s4e8c2_hand (lean | still); c3 s4e8c3_look (up: "Not—" | down: "Thank you."); tension +1 both; NOTHING HAPPENS. After: wall side
// of the step; the wire guard, the second-floor door, her grandmother's rule; Sully 59; "Heartless" from a car on Jordan; 6:28 "Go on.
// Wes." (S4 #11). bond +1; want +0 (written). NEVER: a kiss, a hand on a face, the call named or quoted, "Not yet.", "more to say",
// Saturday's cause, the sister, "I told you so", love to her. Her interior is never written.
// Flags: stairNight, halfMine, verdictTold, spaceStillHeld, s4e8First, s4e8Hand, s4e8Look.
PART('east_stair', {
  title: "Half Mine",
  location: "Read Center · the east stair",
  time: 'Mon Apr 12, 2010 · 1:58 AM',
  pov: 'wes',
  heat: 3,
  blocks: [
    { t: 'p', text: "It was warm for two in the morning. It had been warm and dry for a week, and at that hour the campus looked like a place left running with nobody in it: the walk lights on, a sprinkler ticking round on the lawn below Read, a bicycle locked to a sign. He had come without a jacket. He had been dressed since midnight." },
    { t: 'p', text: "The east door was at the foot of the fire stair, on the side of the building away from the street. It stood an inch open. A copy of the *Daily Student,* folded in four with the edges brought true, had been set in the latch. There was no desk on this side, and no binder, and no pen on a string. He let himself in and left the paper where it was." },
    { t: 'p', text: "It was a stair like any on that campus. Poured concrete, a steel rail worn gray where hands went, one light to a landing inside a wire guard. The first light buzzed. He went up past the second-floor door, which stood open on a closer that had quit years ago, and round the turn." },
    { t: 'p', text: "She was on the landing between two and three. She was sitting on its top step with her feet on the step below and her knees together, in a navy cardigan buttoned over a white T-shirt, and plaid pajama trousers, and her glasses. Two mugs stood on the concrete beside her. One had a saucer laid over the top of it. The other was two-thirds full and had gone cold enough to have a skin. Above her head, on the cinder block, the sign said EXIT in red, with an arrow that pointed down the way he had come." },
    { t: 'p', text: "He knew the landing. He had never stood on it. He had described it once, into a telephone, in March, from a walkway over the Gulf, with her on the other end of the line in the snow: this stair, this turn of it, the sign. He had said what he would do here. It might be that she had chosen it for that. It might only be that it was the stair in her own building, at the turn farthest from any door. Her face was not going to tell him which. He looked at the sign once, and did not look at it again." },
    { t: 'p', text: "“Kincaid,” she said." },
    { t: 'p', text: "She moved the mug with the saucer six inches along the concrete, toward the place where a person would sit." },
    { t: 'p', text: "“That one is yours.”" },
    { t: 'choice', id: 's4e8c1_first', style: 'dialogue', prompt: "*She has been here a while. The cold mug says so.*", options: [
      { tag: 'Truth', text: "“I went.”",
        fx: { flag: { s4e8First: 'went' }, log: "Mon Apr 12, 2 AM, the Read east stair. The first thing I told her was that I went to Third Street." },
        blocks: [
          { t: 'p', text: "“I went,” he said." },
          { t: 'p', text: "He was still standing, two steps below her, with one hand on the rail. He had not planned to open with it. It was just the first thing in the line, and it would not let anything else by." },
          { t: 'p', text: "She did not answer. She looked at the place beside the mug. He came up the two steps and sat, not on her step but on the one under it, a foot to the side, with his shoulder against the uprights of the rail. That put his head a little lower than hers. He took the saucer off. It was tea, a degree or two warmer than the air." },
          { t: 'p', text: "“To the house,” he said. “Third Street. I told you not today, and I sat in that room about three hours, and then I went.”" }
        ] },
      { tag: 'Concede', text: "“You were right.”",
        fx: { flag: { s4e8First: 'right' }, log: "Mon Apr 12, 2 AM, the Read east stair. The first thing I told her was that she'd been right." },
        blocks: [
          { t: 'p', text: "“You were right,” he said." },
          { t: 'p', text: "“About what.”" },
          { t: 'p', text: "There was no edge on it. She was asking which thing, so that it could be entered against the correct line." },
          { t: 'p', text: "“Yesterday morning. Days, not hours.” He came up the last two steps and sat, not on her step but on the one under it, a foot to the side, with his shoulder against the uprights of the rail. That put his head a little lower than hers. He took the saucer off the mug. It was tea, a degree or two warmer than the air. “I went anyway. To Third Street. I told you not today, and I sat in that room about three hours, and then I went.”" }
        ] },
      { tag: 'Silence', text: "Sit down. Say nothing yet.",
        fx: { flag: { s4e8First: 'sat' }, log: "Mon Apr 12, 2 AM, the Read east stair. I sat down and didn't say anything for a while. Then I told her I went." },
        blocks: [
          { t: 'p', text: "He came up the last two steps and sat, not on her step but on the one under it, a foot to the side, with his shoulder against the uprights of the rail. That put his head a little lower than hers. He took the saucer off the mug. It was tea, a degree or two warmer than the air. He drank some of it." },
          { t: 'p', text: "She let him. She did not ask how he was, and after a minute it was plain that she was not going to ask anything. She had come to sit on a stair and she sat on it, with her hands round her knees, looking at the opposite wall. The light buzzed. Down the well a pipe ticked as it cooled." },
          { t: 'p', text: "He got most of the way down the mug before it came out, and when it did he said it to the tea." },
          { t: 'p', text: "“I went. To Third Street. I told you not today, and I sat in that room about three hours, and then I went.”" }
        ] }
    ] },
    { t: 'p', text: "“I know,” Caroline said. “It was on the row by four.”" },
    { t: 'p', text: "He waited for the rest of it. It would have been fair. She had the wording ready, and it was her own, from nine yesterday morning, and he had nodded at it. It did not come. She took one hand off her knee and squared the saucer on the concrete where he had set it down." },
    { t: 'p', text: "“Tell me what was said.”" },
    { t: 'p', text: "That was the desk’s voice, the one it used for taking down a statement. He understood that it was meant as a kindness. It asked for the thing in order, and it would hold still while he gave it." },
    { t: 'p', text: "“There were nine of them on the porch,” he said. “I counted. Nobody would say a word to me. Then her sister came out. Lindsay.” He had both hands round the mug. “She came down the steps and stopped about ten feet off, with her car keys in her hand, and she said, ‘Go home, Wes.’ And I was going to. I’d started to turn around. Then she said the rest.”" },
    { t: 'p', text: "“In order, if you can.”" },
    { t: 'p', text: "“She said she’s in the minority. In that house. She said she doesn’t think I cheated.” He got that far easily. “She said she doesn’t think I lied.”" },
    { t: 'p', text: "He stopped." },
    { t: 'p', text: "He had not meant to. There was a hole in that sentence, and he had walked into it. Kelsey thought he had lied. She had stood in a parking lot yesterday morning and told him which sentence it was. It was the one from a Monday night two weeks back, when she had asked him straight, and he had told her that if he had wanted to be with Caroline like that, he would be. He owed that sentence to the girl sitting above him. He had told her so on the telephone, the same week, and said *not today.* He had told her on a meadow at one in the morning that it was about the two of them, and still had not said what it was. It was Monday again. He looked into the tea and did not pay it." },
    { t: 'p', text: "She saw him stop. He knew that she had; she went still in the particular way she did when a sentence broke off in front of her. She did not ask what was on the far side of it." },
    { t: 'p', text: "“The space is still held,” she said." },
    { t: 'set', fx: { flag: { spaceStillHeld: true } } },
    { t: 'p', text: "That was all. She had said it to him once before, in those words, and she said it tonight without any deadline in it. He nodded at the mug. Then he went on, because the rest was not his to keep back." },
    { t: 'p', text: "“She said none of that makes me a good guy.” His voice had gone flat, and he let it. Flat was the only way it was going to come out whole. “She said she’d been wrong about that. I don’t know what she’d said before, or who to. She said it like she was taking something back.”" },
    { t: 'p', text: "“Go on.”" },
    { t: 'p', text: "“She said I chose. Again and again. And it wasn’t Kelsey.”" },
    { t: 'p', text: "The light buzzed in its cage. Caroline did not move at all." },
    { t: 'p', text: "“She said the rest of them don’t, the porch doesn’t, but she does believe me. That I love her.” It was the only time that word was going to be said on this stair, and it was about a girl on Third Street. He kept going. “And she said it’s a shitty way to love somebody. That was the word. She said I’m so kind, and so considerate, and I’ve made it clear every single chance I got that she wasn’t my priority.”" },
    { t: 'p', text: "His head went down on the last word. He had not decided to put it down. It went by its own weight." },
    { t: 'p', text: "“She said it’s almost worse. She said girls can deal with scumbags. ‘We always have.’” He said it to his knees. “And then she said, to get told flat out that you matter less, by the person you think the world of—” He breathed. “She didn’t finish that one. She said, ‘Goodbye, Wes.’ And she went in. They all went in.”" },
    { t: 'p', text: "“And what did you say?”" },
    { t: 'p', text: "“Nothing. I didn’t say anything. I walked back down Third Street with everybody looking.” He lifted his head an inch. “I’m not telling you so you’ll say she’s wrong. I don’t want it argued with. I just wasn’t going to sit here and have you not know what it was.”" },
    { t: 'set', fx: { flag: { verdictTold: true } } },
    { t: 'p', text: "She did not argue with it." },
    { t: 'p', text: "She did not say anything for a long time. It was long enough that he heard the light again, the thin electric sound it made, and under that a toilet running somewhere on three, and under that his own pulse in the ear nearest the rail. He did not look up. He thought she might be deciding whether to go." },
    { t: 'p', text: "“Then the choices were half mine,” Caroline said." },
    { t: 'p', text: "She said it to the wall across from her, about at the height of the arrow. It was not the desk’s voice, and it was not the small one either. It was the one she kept for a correction that had to run whether or not anyone liked it." },
    { t: 'p', text: "“I telephoned,” she said. “Most nights, for the better part of a year. I have the count, and so do you. When you telephoned, I answered. On Saturday I asked you to come and get me, on a night when I knew precisely where you were expected, and at what hour, and in whose pen. I knew it at breakfast, and I knew it on Tuesday.” Her hands had not moved from her knees. “And I have kept a desk open past hours since the first of October, for one subscriber, and I never once asked what it cost him to read it.”" },
    { t: 'p', text: "She turned her head then, and looked down at him." },
    { t: 'p', text: "“If Miss Arnett’s sister has drawn up an indictment, it is short a name. I’d like mine added.”" },
    { t: 'set', fx: { flag: { halfMine: true } } },
    { t: 'p', text: "He looked at her. There were three or four things in it that he could have taken hold of, and the nearest was Saturday: a kitchen step behind a house on Jordan, and a voice on the telephone that had not been the desk’s." },
    { t: 'p', text: "“Why did you—” he said." },
    { t: 'p', text: "“That isn’t the item.”" },
    { t: 'p', text: "It was not sharp. It was a door being held at the width she meant it, with her hand flat against it. He let it go. He had been let off one sentence already tonight and could do the same for her." },
    { t: 'p', text: "But he did not have anything else to give her for it. She had not said she was to blame, exactly, and she had not said why she had done any of it, and she had asked for nothing back. She had only reached over and written a second name on the thing in her own small slanted hand. He could not tell her she was wrong, because she would know he was only being kind. He could not thank her for it either." },
    { t: 'p', text: "“Caroline,” he said." },
    { t: 'p', text: "Nothing came after it. He had not had a plan for the rest of the sentence. He had wanted to say the name on the bill once, out loud, since she had asked that it be there." },
    { t: 'p', text: "“Yes,” she said, as if she had been called on." },
    { t: 'p', text: "Neither of them added to it. He sat with what he had been handed. It was not forgiveness; she had no standing to forgive him for Kelsey, and had not pretended to any. It was not comfort either, or not the kind that tells you a thing is smaller than it is. She had left it exactly its size. She had only come and stood under one end of it." },
    { t: 'p', text: "After a while she asked whether he had eaten." },
    { t: 'p', text: "“Isaiah’s mother sent half a chicken.”" },
    { t: 'p', text: "“That is not what I asked.”" },
    { t: 'p', text: "“Some of it.”" },
    { t: 'p', text: "She nodded, and moved the mug a little nearer his hand. That was as close as she came to telling him to finish it. He finished it." },
    { t: 'p', text: "“She blocked me,” he said, later. “On everything. I looked for her name and it isn’t anywhere. The phone doesn’t ring. It goes straight to her voice.”" },
    { t: 'p', text: "“How many times did you try it?”" },
    { t: 'p', text: "“Twice.”" },
    { t: 'p', text: "“And not a third.”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Good,” Caroline said. It was her word for clean copy, and she used it quietly and did not say why it was good. She did not have to. He had gone to Third Street against her advice once already that day, and she was marking the place where he had stopped." },
    { t: 'p', text: "For the better part of an hour that was all there was. He noticed, somewhere in it, that she had not made a joke. She had not made even a small one, about the tea or the hour or the building. He had never sat sixty minutes with her before without one going by. Tonight she had left them all in her room." },
    { t: 'card', kind: 'time', text: "2:50 AM" },
    { t: 'p', text: "A little before three she told him what the day was going to bring. She gave it to him as she might have read him the weather." },
    { t: 'p', text: "“By noon the houses will have a line. Mine was informed of it tonight, on a bed, and will meet properly tomorrow. The line will be that the Taus are calling a Kappa Rho a name and lying about what was seen.” She looked at the cold mug and did not pick it up. “They will say it is about honor. It will be about me, and I will not be consulted.”" },
    { t: 'p', text: "“What about—” he said, and tipped his head north, toward Jordan." },
    { t: 'p', text: "“Reid has been told. That I was unwell and left a dinner, and that a friend drove me, and which friend. Every word of that is true.”" },
    { t: 'p', text: "He could hear the arranging in it. She had not tried to hide it from him." },
    { t: 'p', text: "“I intend to try to stop it,” she said. “The line. Before it is three houses saying it instead of one. I’d ask you not to be grateful in advance.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“I mean that. I have not done it yet, and I am not certain that I can.”" },
    { t: 'p', text: "“I said okay.”" },
    { t: 'p', text: "It was past three before she said anything with a second edge on it, and when she did it was about somebody else." },
    { t: 'p', text: "“The news was delivered by our standards chair. A Miss Kessler. She came to Bitsy’s room at a quarter past nine and she sat on Bitsy’s bed the way one sits on a deposition.”" },
    { t: 'p', text: "He laughed. It was one short breath through the nose and then a little more, rusty, and it surprised him. It was the first one in two days." },
    { t: 'p', text: "She watched it happen. He caught her at it. She was looking at his mouth, and then at the rest of his face, closely, like someone checking that a lamp had really come on. When it was over she looked away, at the narrow window on the landing, and went on looking there after there was nothing in it to see." },
    { t: 'p', text: "After that she talked a little more easily. She explained to him how a chapter votes. There was a motion, and a second, and a show of hands, and a girl with a gavel who had waited all year for a reason to use it. A hundred and ten women would sit in one room and find that the hundred and eleventh had been wronged, and the hundred and eleventh would have a chair at the side and would not be called on." },
    { t: 'p', text: "“It is very orderly,” she said. “I have always rather admired it. I had not previously been the agenda.”" },
    { t: 'card', kind: 'time', text: "4:02 AM" },
    { t: 'p', text: "Around four it came back on him." },
    { t: 'p', text: "There was no reason for the hour. He had been all right, or level, for most of an hour; and then he was back on a front walk in daylight with nine girls looking at him, and a tired voice was saying *it wasn’t Kelsey.*" },
    { t: 'p', text: "“She’s right, though,” he said. “That’s the thing. I’ve been through it about forty times looking for the part she got wrong, so I’d have something. There isn’t one. I did all of it. I’d do it nice, and then I’d go.”" },
    { t: 'p', text: "He put his forearms on his knees and let his head hang between his shoulders. He was not crying. He was only very tired, and it had all landed at once." },
    { t: 'p', text: "Her hand came down into his hair." },
    { t: 'p', text: "It was not a pat. Her fingers went in above his ear, slowly, all four of them, and the heel of her hand came to rest against the side of his head. It stayed there. It was not heavy. Her hand was cool from the concrete." },
    { t: 'p', text: "“Wes,” she said." },
    { t: 'p', text: "Nothing came after that, either." },
    { t: 'choice', id: 's4e8c2_hand', style: 'action', prompt: "*Her hand is in his hair.*", options: [
      { tag: 'Lean', text: "Lean into her hand.",
        fx: { flag: { s4e8Hand: 'lean' }, log: "Mon Apr 12, about 4 AM. She put her hand in my hair. I leaned into it." },
        blocks: [
          { t: 'p', text: "He let his head go the half inch it wanted to go, into her palm." },
          { t: 'p', text: "Her hand stayed. He felt her take a breath and hold it. Then her thumb moved, once, a short stroke along the top of his ear, and stopped where it was, like something caught in the act." }
        ] },
      { tag: 'Still', text: "Stay exactly still.",
        fx: { flag: { s4e8Hand: 'still' }, log: "Mon Apr 12, about 4 AM. She put her hand in my hair. I didn't move." },
        blocks: [
          { t: 'p', text: "He did not move. He held as still as he would have under a doctor’s hand, so as not to be the one who ended it." },
          { t: 'p', text: "Her hand stayed where it was a moment longer. Then she took it back. She did it slowly, and he felt each finger come out of his hair. She laid the hand flat on the concrete between them, palm down, where he could see the side of it at the edge of his eye." }
        ] }
    ] },
    { t: 'choice', id: 's4e8c3_look', style: 'action', prompt: "*She is right above him.*", options: [
      { tag: 'Look up', text: "Look up.",
        fx: { flag: { s4e8Look: 'up' }, log: "Mon Apr 12, about 4 AM. I looked up at her. She started to say something and didn't. Nothing happened." },
        blocks: [
          { t: 'p', text: "He looked up." },
          { t: 'if', cond: "f.s4e8Hand === 'lean'", then: [
            { t: 'p', text: "Her face was a foot above his. Her hand was still in his hair, and it turned with his head, and did not let go." }
          ], else: [
            { t: 'p', text: "Her face was a foot above his. Her hand lay on the step between them, an inch from his hip." }
          ] },
          { t: 'p', text: "The light was behind her shoulder, and it put the near side of her face in shadow. She was not about to say anything. He saw that first, and it took him a second to know what he was seeing, because he had never seen it. There was always a sentence. As long as he had known her there had been one loaded behind her eyes, squared and ready, and she was only waiting for the gap. There was nothing there now. Her mouth was closed, and she was not holding it closed. Her eyes were on his and they were not composing." },
          { t: 'p', text: "He had asked for exactly this once, on a telephone. He was looking at it." },
          { t: 'p', text: "She let him. She did not look away and she did not arrange anything. He could see the two small dents the glasses had made on either side of her nose, and one hair come loose across her forehead, and her breath going in and out. He did not know how long it was. It was longer than he would have thought either of them could stand." },
          { t: 'p', text: "Then her mouth opened." },
          { t: 'p', text: "“Not—” she said." },
          { t: 'p', text: "She did not finish it. He watched her not finish it. The word stood there by itself with its dash on it." },
          { t: 'if', cond: "f.s4e8Hand === 'lean'", then: [
            { t: 'p', text: "She took her hand out of his hair. She put it under her own knee, between her leg and the step, and sat on it." }
          ], else: [
            { t: 'p', text: "She lifted her hand off the concrete. She put it under her own knee, between her leg and the step, and sat on it." }
          ] },
          { t: 'p', text: "Nothing happened. He thought afterward that there was no more exact way to put it. Nothing had happened, a foot away from him, for as long as it took, and then she had put a stop to it with half a word." }
        ] },
      { tag: 'Don’t', text: "Keep his eyes on the stair.",
        fx: { flag: { s4e8Look: 'down' }, log: "Mon Apr 12, about 4 AM. I didn't look up. She said thank you. Nothing happened." },
        blocks: [
          { t: 'p', text: "He kept his eyes on the stair. The third step down had a chip out of its edge the size of a thumbnail, and he looked at that." },
          { t: 'if', cond: "f.s4e8Hand === 'lean'", then: [
            { t: 'p', text: "Her hand stayed in his hair for a long count. He counted it. He had reached eleven when he felt her breathe out, above him, all the way down." }
          ], else: [
            { t: 'p', text: "Her hand stayed on the concrete, an inch from his hip, for a long count. He counted it. He had reached eleven when he heard her breathe out, above him, all the way down." }
          ] },
          { t: 'p', text: "“Thank you,” she said. It was very level." },
          { t: 'p', text: "He did not ask for what. She did not say." },
          { t: 'if', cond: "f.s4e8Hand === 'lean'", then: [
            { t: 'p', text: "Then her hand went out of his hair, a finger at a time, and he heard it settle somewhere in her lap." }
          ], else: [
            { t: 'p', text: "Then her hand went from the step, and he heard it settle somewhere in her lap." }
          ] },
          { t: 'p', text: "Nothing happened. He had seen to that himself, by looking at a chipped step, and she had thanked him for it. He did not know if he had done her a favor or done himself out of something. He could not ask." }
        ] }
    ] },
    { t: 'if', cond: "(s['caroline.tension'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'caroline.tension': 1 } } } ] },
    { t: 'p', text: "She moved after that. She slid along the step to the wall side, a full foot farther off, and settled there with her shoulder against the painted block and her knees drawn up. She did not go any farther than that. She did not go upstairs." },
    { t: 'p', text: "He tested himself, carefully, as you press on a tooth. He did not want more than this. He did not want to be any further along than a concrete stair with another foot of air on it and a girl who had not left. He was sure of that. It ought to have been a relief, and it wasn’t. He let it be." },
    { t: 'p', text: "They talked about nothing for an hour." },
    { t: 'p', text: "They talked about the wire guard on the light, and what it could be guarding a forty-watt bulb against. “Students,” she said. “It is the one thing in this building that is protected from them.” They talked about the newspaper in the latch. He said she had propped a fire door with the *Daily Student,* and she said it was page three, and that it was the first use anyone had found for page three all year. He knew what ran on page three, two inches at a time, without a name on it. He did not say so. They talked about the second-floor door, and whether Read had ever once fixed it. She said a man came every September with a ladder and looked at the closer, and she believed that the looking was the repair. The landing light was on a timer. It went out twice. Each time she reached behind her without turning and pressed the button on the wall, and it came on again and took up its buzzing, and neither of them said anything in the dark in between." },
    { t: 'p', text: "“My grandmother has a rule,” she said, at one point, to her knees. “Nothing may be decided after midnight except whether to go to bed. She regards anything else decided at that hour as weather.”" },
    { t: 'p', text: "“Is she right?”" },
    { t: 'p', text: "“She has been so far.”" },
    { t: 'card', kind: 'time', text: "5:15 AM" },
    { t: 'p', text: "His phone went against his leg." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "59.", time: 'Mon 5:15 AM' },
      { from: 'wes', text: "59.", time: 'Mon 5:15 AM' }
    ] },
    { t: 'p', text: "He answered it inside the minute, which he had not managed since Friday. Then he held the phone up over his shoulder so that she could see the screen." },
    { t: 'p', text: "“Fifty-nine what.”" },
    { t: 'p', text: "“Days. He counts.”" },
    { t: 'p', text: "She looked at the two numbers, his under the other. She did not ask days of what. He saw her work it back to a porch in March, and a boy who drank Coke with a lime in it, and saw her arrive." },
    { t: 'p', text: "“Of course he does,” she said. She said it very gently, and gave him back his arm." },
    { t: 'p', text: "Toward six a car came down Jordan with its windows open. They heard it from a long way off, through the three inches of window on the landing: a drum machine, and a man’s voice run through something that made it sound like it was coming out of a pipe. It was “Heartless.” Every car in Indiana had played it the winter before last. The car slowed for the stop sign below Read, so that they got most of a chorus about a woman being cold, and then it pulled away north and took the song with it." },
    { t: 'p', text: "“Appropriate,” Caroline said." },
    { t: 'p', text: "“It’s not about me.”" },
    { t: 'p', text: "“Nothing is. That’s the difficulty.”" },
    { t: 'p', text: "He turned that over for a block and a half of somebody’s taillights and could not get to the bottom of it, and she did not help him." },
    { t: 'card', kind: 'time', text: "6:28 AM" },
    { t: 'p', text: "The window went gray. It was not light yet. It was only that the glass had stopped being black, and there was the shape of a tree in it." },
    { t: 'p', text: "She saw it when he did. She took her glasses off and rubbed the two dents beside her nose with a finger and thumb, and put the glasses on again." },
    { t: 'p', text: "“Go on. Wes.”" },
    { t: 'p', text: "There was a full stop between the two. He heard it." },
    { t: 'p', text: "“I have a nine o’clock,” she said, “and a house with a position.”" },
    { t: 'p', text: "He stood up. His knees had set like the concrete. He put the mug down by the other one, and the saucer on top of it as he had found it, and he thought about what to say and found that everything on the list had been said, by one or the other of them, hours ago. He went down." },
    { t: 'p', text: "At the fire door he looked back, up the well. Between the rails he could see a piece of the landing, and her on it, bent over, getting two mugs into one hand by their handles. She did not look up. He pushed the door, and the folded newspaper fell out of the latch, and he picked it up and took it with him." },
    { t: 'p', text: "The door went shut behind him on its slow arm. Before the last hand’s width of it closed, she lifted her head and looked down the well at the place where he had been. He was already on the walk with his back to it." },
    { t: 'if', cond: "(s['caroline.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'caroline.bond': 1 } } } ] },
    { t: 'set', fx: { flag: { stairNight: true } } },
    { t: 'p', text: "Outside it was nearly day. The sprinkler had shut itself off. He walked north with a copy of Friday’s *Daily Student* folded in four in his back pocket. He had not slept, and he had been told the worst thing about himself twice in sixteen hours, once by a girl who was done with him and once in his own mouth. He felt better than he had at midnight. He knew whose doing that was. He did not look at it any harder than he had looked at the sign." }
  ],
  next: 'bad_coffee'
});
