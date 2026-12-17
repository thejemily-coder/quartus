// S6E06 under_caution — "Under Caution" — TIER-1 ★ (sc 2; Group B; target ~3,600 canon path). NO SEX (S6E06-1, -2, -9).
// Sat Oct 2, 2010, 8:30 PM – Sun Oct 3, 1:30 AM. Phi Lambda Nu: the front hall, the TV room, the third-floor front.
// She comes in the FRONT door on her own and sets the terms in her idiom ("Tonight runs under caution."; one night's flag, NOT a sixth rule).
// The late game from Eugene, then SNL (Cranston; Kanye West, "Power" and "Runaway") with the house. Hamilton wound at ten (m3).
// Upstairs by the front stairs: talk; c3 one true thing not about a girl; she falls asleep in the middle of a word. Night 13 = "slept".
// c2 s6e06c2_caution -> s6Caution (pace|ask|okay); m3 s6e06m3_watch -> s6e6Watch (plain|more); c3 s6e06c3_roomtrue -> s6RoomTrue (major|nail|print).
// piper.closer +1 (< 20); teo.bond +1 (< 30); s6PiperThirteen 'slept'. No kiss on the page. No "where I am" text (he is home).
// KNOWLEDGE FIXES vs the sheet: (1) the Declaration of Additional Major (History) was signed and FILED Feb 22, 2010 (ledger C17), so the
//   *major* option cannot be an unsigned form; the undeclared thing is what the major is FOR ("I'm going to teach", unsaid at home). Her line stands verbatim.
//   (2) Tanner and Juice are ZETAS (Briscoe Four; no house TV room this fall): they are guests at the card table, said so in one clause.
// NEVER: Caroline's name; any Kappa Rho; Piper knowing it is physical; her answer; the Hamilton's meaning told.
PART('under_caution', {
  title: "Under Caution",
  location: "Bloomington · Phi Lambda Nu, the TV room and the third-floor front",
  time: 'Sat Oct 2, 2010 · 8:30 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "At half past eight somebody knocked on the front door of Phi Lambda Nu." },
    { t: 'p', text: "Nobody knocked on that door. Brothers had keys, and everybody else in Bloomington simply opened it. The knock came twice, evenly, and the TV room went quiet, as if a telephone had rung on a landline nobody knew the house had." },
    { t: 'p', text: "Dell Fairbanks went. Wes heard the bolt from the second-floor landing, and then Dell’s voice, careful, like a man receiving a summons. “Hi?”" },
    { t: 'p', text: "“Hi. I’m here for Kincaid. I’m told this is the entrance.”" },
    { t: 'p', text: "He came down the front stairs. Piper Stroud was standing on the mat in a gray WIUX quarter-zip and jeans and the black Chucks, with her hair pushed behind her ears and a paper sack in one hand. The bottom of the sack had gone translucent. He could smell the fries from the fourth step. She did not look at him first. She looked at the staircase, the whole run of it, the dark banister and the worn place in the middle of each tread, and then she looked at him." },
    { t: 'p', text: "“So that’s the other one,” she said." },
    { t: 'p', text: "She had been up the back stair of this house more times than some of the pledges. She had never seen the front of it from the inside. He stopped on the last step. He did not go and get her, and she did not wait to be gotten. She wiped her feet once and walked in, and Dell shut the door behind her and stood there a second with his hand still on the knob, working out what he had just scored and out of how many." },
    { t: 'p', text: "“Fries,” Piper told him, and gave him the sack. “For the room. That’s the cover charge.” Dell carried it off down the hall in both hands." },
    { t: 'p', text: "That left the two of them in the front hall, under the composites, with the television going on the other side of the wall. She came one step closer and dropped her voice to the one she used when the microphone was live and the news was bad." },
    { t: 'p', text: "“Before you do the math,” she said. “Tonight runs under caution. Nobody passes. I want to see what we’re like at pace-car speed.”" },
    { t: 'p', text: "He started to answer and she held up a finger." },
    { t: 'p', text: "“I’m going to say it plain too, so nobody has to interpret the flag. I’m not sleeping with you tonight. That’s not a rule. There’s five rules and I’m not writing a sixth in your front hall. It’s one night’s flag.” She looked at him steadily. The scar through her eyebrow was white under the hall light. “You said it isn’t going away. Fine. I’m checking what’s here besides that.”" },
    { t: 'choice', id: 's6e06c2_caution', style: 'dialogue', prompt: "*“Tonight runs under caution. Nobody passes. I want to see what we’re like at pace-car speed.”*", options: [
      { tag: 'Match her', text: "“Then I’ll hold my line.”",
        fx: { flag: { s6Caution: 'pace' }, log: "Sat Oct 2. Piper came in the front door and said the night ran under caution. I said I'd hold my line." },
        blocks: [
          { t: 'p', text: "“Then I’ll hold my line,” Wes said." },
          { t: 'p', text: "She studied him a second to see whether he knew what he had said or had only liked the sound of it. He knew. He had spent a summer being taught, by telephone, from a porch in Speedway, what a driver was and was not allowed to do behind a pace car." },
          { t: 'p', text: "“That’s what I’m here to find out,” Piper said." }
        ] },
      { tag: 'Ask', text: "“What are you looking for?”",
        fx: { flag: { s6Caution: 'ask' }, log: "Sat Oct 2. Piper came in the front door and said the night ran under caution. I asked what she was looking for." },
        blocks: [
          { t: 'p', text: "“What are you looking for?” Wes said." },
          { t: 'p', text: "“If I knew,” Piper said, “I’d have phoned it in.” She did not say it unkindly. She said it like a person who had driven across town with fries on the seat because there were things a telephone could not find out." }
        ] },
      { tag: 'Plain', text: "“Okay. Front door’s open.”",
        fx: { flag: { s6Caution: 'okay' }, log: "Sat Oct 2. Piper came in the front door and said the night ran under caution. I said okay, the front door was open." },
        blocks: [
          { t: 'p', text: "“Okay,” Wes said. “Front door’s open.”" },
          { t: 'p', text: "“I noticed,” Piper said. “I used it.”" },
          { t: 'p', text: "She let him have the half second it took to understand that she had not come in that way by accident. On Eighth Street the night before, she had told him the back stair was the right amount, and not to fix it. He had not fixed it. She had." }
        ] }
    ] },
    { t: 'p', text: "She went into the TV room ahead of him." },
    { t: 'p', text: "It was a Saturday night after a loss, and the house had settled into it. Sully had the recliner, with his bad knee up and a cereal bowl of pretzels balanced on his chest. Teo was on the floor with his back against the couch. At the card table, Dell and Gabe Ostrowski were losing at euchre to Tanner and Juice, who were Zetas with a suspended house and no television room of their own this fall, and who had been turning up at the Lambdas’ on game nights since September. Lincoln and Owen stood just inside the door in their neckties with their hands behind them. They were not yet a week into being pledges and were not yet sure which of the chairs they were permitted to use." },
    { t: 'p', text: "“Sit down,” Sully said to them, not turning his head. “You’re making the furniture nervous.”" },
    { t: 'p', text: "They sat, on the two folding chairs, side by side, like men waiting for a train." },
    { t: 'p', text: "Nobody in the room was told what she was. Wes did not say a word about it, and found that nobody was waiting for him to. They knew her face. She had been in Teo’s girl’s backyard three weeks ago with a paper plate, and on this porch last night eating Junior Mints out of the box. And most of them knew the voice, because Dell kept the student station on in the kitchen on Wednesdays." },
    { t: 'p', text: "Sully’s eyes came around. “Speedway,” he said. “You played the Hold Steady twice in one hour.”" },
    { t: 'p', text: "“Once on purpose,” Piper said." },
    { t: 'p', text: "Teo got up off the floor. He did not make anything of it. He picked up his plate and his cup and went and sat on the arm of Sully’s recliner, which Sully permitted with a look, and that left the whole couch." },
    { t: 'if', cond: "(s['teo.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'teo.bond': 1 } } } ] },
    { t: 'p', text: "She sat down beside him. She did not sit on him or against him, and she did not leave a cushion between them like a chaperone either. She pulled one foot up under her and put her elbow on the back of the couch and looked at the set. Their knees touched. Neither of them moved the knee." },
    { t: 'p', text: "The late game was on from Eugene. Stanford had come out fast and gone up early, and now Oregon had started to run, in uniforms that looked as if they had been designed by somebody’s nephew. Dell had the sound down because Gabe had objected to the announcers on philosophical grounds." },
    { t: 'p', text: "Piper lasted four plays." },
    { t: 'p', text: "“Okay, somebody has to,” she said, and sat forward, and did it in the booth voice, quick and low and entirely sure of itself. “Second and six, Oregon’s ball at their own forty, and they are already at the line, folks, they do not huddle, they consider a huddle a personal failing. Back’s offset left. Stanford’s showing seven in the box and lying about two of them. Snap. He rides it, he rides it, he *keeps* it, and there’s the edge, he’s got a blocker and a prayer, he’ll take the prayer. Out of bounds at the Stanford forty-seven. That’s thirteen, that’s a first down, and that linebacker is going to see that fake in his sleep until Thanksgiving.”" },
    { t: 'p', text: "She called the whole series. She had no roster and no spotter, so she gave the players whatever they earned as they earned it: the tall one, the one with the towel, the gentleman who had been held and wished it known. By the fourth play the card game had stopped. Juice was holding a trick in the air. Lincoln had turned his folding chair eleven degrees toward the couch. When Oregon went in from the nine she said, “And *that* is what the fast team does to the smart team after dinner,” and sat back, and reached across Wes for the pretzels that had somehow left Sully’s chest and started around the room." },
    { t: 'p', text: "There was a silence. Then everybody looked at the television again, with great attention, as if they had been watching it all along." },
    { t: 'p', text: "“Eight,” said Dell, to his cards." },
    { t: 'p', text: "“Eight?” said Piper." },
    { t: 'p', text: "“He gave the national anthem a seven,” Wes said." },
    { t: 'p', text: "“Then I’ll take the eight.”" },
    { t: 'p', text: "He sat there with her knee against his and noticed something about himself. He was not managing anything. He had no route planned to the back stair. He was not counting who had seen what, and he had no account ready for anyone who asked. For a month he had brought girls into this house like a man carrying something past a guard. This one had knocked, and announced the terms in the hall, and paid in fries. There was nothing left for him to arrange. He did not know what to do with his hands. He ate pretzels." },
    { t: 'card', kind: 'time', text: "10:00 PM" },
    { t: 'p', text: "At ten he took the Hamilton off his wrist." },
    { t: 'p', text: "He did it on the couch, where he was. He had done it in stranger places. He turned the crown twenty times between his thumb and finger, counting, and felt the spring take up, and put the watch back on. Across the room Sully did not look over. Sully had watched him do it for a year and had never said a word." },
    { t: 'p', text: "Piper watched the whole thing. She watched it as she would have watched a crew chief check a tire, and she did not pretend that she was watching the game." },
    { t: 'p', text: "“Whose was it?” she said. “That’s a question. I know. It’s under the yellow. It doesn’t count.”" },
    { t: 'choice', id: 's6e06m3_watch', style: 'dialogue', prompt: "*“Whose was it?”*", options: [
      { tag: 'Plain', text: "“My grandfather’s.”",
        fx: { flag: { s6e6Watch: 'plain' }, log: "Sat Oct 2. Piper watched me wind the watch at ten and asked whose it was. I said my grandfather's." },
        blocks: [
          { t: 'p', text: "“My grandfather’s,” Wes said." },
          { t: 'p', text: "“It’s a good one.” She looked at it a moment longer on his wrist. “It runs loud. I heard it on my windowsill.”" }
        ] },
      { tag: 'A little more', text: "“My grandfather’s. Frank. Twenty turns.”",
        fx: { flag: { s6e6Watch: 'more' }, log: "Sat Oct 2. Piper watched me wind the watch at ten and asked whose it was. I told her my grandfather's, Frank, twenty turns." },
        blocks: [
          { t: 'p', text: "“My grandfather’s,” Wes said. “Frank. Twenty turns.”" },
          { t: 'p', text: "“Twenty,” Piper said. “Not twenty-one.”" },
          { t: 'p', text: "“Twenty-one’s too many. You can feel it.”" },
          { t: 'p', text: "“Frank,” she said, trying the name once, as she tried a name off a roster before she had to say it on the air. She nodded. It had gone in." }
        ] }
    ] },
    { t: 'p', text: "She did not ask why ten o’clock. He did not tell her. She had seen a man wind a watch, and she let it be only that, and turned back to the set, where Oregon was running again." },
    { t: 'card', kind: 'time', text: "11:30 PM" },
    { t: 'p', text: "Sully went up at half past eleven, because Sully got up at five and saw no reason why Sunday should be different. He stopped at the door. “Goodnight, Speedway. Fix the White Sox.”" },
    { t: 'p', text: "“I gave you the plan Friday. It’s on you now.”" },
    { t: 'p', text: "Dell turned it to NBC and turned the sound up. The fellow from the chemistry-teacher show was hosting, and he was very good, and the room mostly talked through him. Then the musical guest came on, and the room stopped talking." },
    { t: 'p', text: "Kanye West did “Power” first. The second time, the whole stage was white: white floor, white wall, and a line of dancers who came on like a snowfall. He stood at a sampler on a stand and hit one note, the same note, over and over, for a long time before anything else happened. The song was called “Runaway.” It went on and on. It was about every bad thing the man singing it had ever done to a woman, and it proposed a toast to that." },
    { t: 'p', text: "“That’s nine minutes of a guy apologizing to himself,” Juice said." },
    { t: 'p', text: "“It is a toast,” Lincoln said from the folding chair. He had not moved in two hours and had missed nothing. “He says so. One should take a man’s genre at his word.”" },
    { t: 'p', text: "“It’s a toast to *himself*, Linc.”" },
    { t: 'p', text: "“Most are. The form is older than he is.”" },
    { t: 'p', text: "They argued it. Gabe wanted to know whether an apology that was addressed to nobody could be said to have been made. Tanner said the ballerinas were cool. Owen thought the piano part was the saddest thing he had heard all year, and he said so quietly and was not heard. Wes watched the man at the microphone tell several million people what was wrong with him, with dancers. He kept his face still." },
    { t: 'p', text: "Piper leaned an inch toward him. She kept her eyes on the screen." },
    { t: 'p', text: "“He told on himself in front of everybody,” she said, for him only, “and then asked for a hand. Bold.”" },
    { t: 'p', text: "She did not look at him when she said it. She reached for the last of the pretzels." },
    { t: 'card', kind: 'time', text: "12:40 AM · the third floor front" },
    { t: 'p', text: "They went up by the front stairs. She put her hand on the banister at the bottom and kept it there for all three flights, sliding it, feeling where forty years of hands had rounded the rail. On the second-floor landing a sophomore in a towel flattened himself against the wall to let them by. “Evening,” Piper said to him, pleasantly, and went on up." },
    { t: 'p', text: "Sully’s door was shut and dark. Wes’s had the strip of masking tape on it with KINCAID in the president’s capitals. He opened it and turned on the overhead light." },
    { t: 'p', text: "She had been in this room before, and every time they had come up the back way in the dark and she had seen it by whatever came in off the street. Now she stood in the middle of the floor with her hands in the pocket of the quarter-zip and read it like a board. The desk was under the front window, with the pen and the bottle of ink squared on the blotter. A sixteen-penny nail stood on its head in a jar lid, with a flag of blue painter’s tape around the shank. Over the desk, on two pushpins, hung a black-and-white photograph of a back porch. On the shelf was a black binder, and beside it a newspaper, folded, with the fold turned to the wall. The bed was made, more or less." },
    { t: 'p', text: "“You’ve got a whole room,” she said. “I thought it was a mattress and a window. That’s on me.”" },
    { t: 'p', text: "She took the desk chair and turned it around and sat on it backward, with her arms folded on the top rail and her chin on her arms. He took the Hamilton off and set it on the windowsill, and sat down on the bed against the headboard with his shoes off and his legs out. There were six feet of floor between them. The lamp was on. Nobody was taking anything off." },
    { t: 'p', text: "She talked first, and he had not asked her anything. She did that when she had decided to be fair." },
    { t: 'p', text: "She told him about the garage in Speedway in October. The season wound down to one last race weekend, she said, and the shop got quiet in a way it was not quiet any other month. The cars were gone or on stands. Somebody always left the radio on the race anyway, up on the shelf over the air guns, and you would walk through at four in the afternoon and hear some guy calling laps to an empty building. She said that when she was little she had believed the radio was doing it for the tools." },
    { t: 'p', text: "She told him why she liked Mondays at the station better than Wednesdays. Wednesdays she had a show, and a show had listeners, eleven of them, and she could feel all eleven. Mondays she had the production room and a stack of station IDs to cut, and nobody on earth was listening. “So you can hear yourself,” she said. “You find out what your voice does when it isn’t trying to get anybody to stay. Mine goes down about a third. I sound like my grandmother selling parking.”" },
    { t: 'p', text: "He laughed. She let him." },
    { t: 'p', text: "Then she put her chin back down on her arms and looked at him over the top of the chair. He knew the look. She had worn it in the car on Eighth Street when she said she wanted the tape." },
    { t: 'p', text: "“Your turn,” Piper said. “Tell me one thing that isn’t about a girl.”" },
    { t: 'p', text: "It was not a question. She had been careful about that. It was a harder thing than a question. He looked around his own room for something that qualified, and was a little alarmed at how long he had to look." },
    { t: 'choice', id: 's6e06c3_roomtrue', style: 'dialogue', prompt: "*“Tell me one thing that isn’t about a girl.”*", options: [
      { tag: 'The plan', text: "Tell her what the History major is for.",
        fx: { flag: { s6RoomTrue: 'major' }, log: "Sat Oct 2, my room. Piper asked for one thing that wasn't about a girl. I told her I was going to teach, and that nobody at home had been told." },
        blocks: [
          { t: 'p', text: "“I’m in the business school,” he said. “That’s what it says at home. That’s what my father thinks I’m here for. I added History in February. There was a form. A professor signed it and walked it over himself.”" },
          { t: 'p', text: "“That’s a form. I asked for a thing.”" },
          { t: 'p', text: "“I’m going to teach it.” He heard it in the room. He had never said it out loud in this house. “High school, probably. I’ve known for a while. I’ve got an accounting class right now that I’m getting a B-minus in, and every Sunday my father asks how it’s going and I say fine. I haven’t told him what the other one’s for. I haven’t told anybody in Carmel. I just keep taking the classes.”" },
          { t: 'p', text: "Piper did not say that teaching was nice. She did not say anything for a moment. She was looking at him as she looked at a car that had turned up on the grid without a number." },
          { t: 'p', text: "“You’ve been running a car you didn’t enter,” she said." },
          { t: 'p', text: "“For a while.”" },
          { t: 'p', text: "“They let you do that for a while. Then somebody in a blazer walks out with a clipboard.” She tilted her head. “You’d be good. You explain things like you’re sorry they’re complicated. Kids go for that.”" }
        ] },
      { tag: 'The nail', text: "Hand her the nail off the desk.",
        fx: { flag: { s6RoomTrue: 'nail' }, log: "Sat Oct 2, my room. Piper asked for one thing that wasn't about a girl. I told her about Walt's nail and the date on the tape." },
        blocks: [
          { t: 'p', text: "He leaned over and took the nail out of the jar lid and held it out to her across the six feet, and she had to get up off the chair to take it. She turned it under the lamp. On the blue tape, in carpenter’s pencil, in a hand that pressed hard, it said *8-21*." },
          { t: 'p', text: "“I poured concrete this summer,” he said. “For a man named Walt, in Westfield. I was the worst one on the crew in May, and by August I was the second worst. The twenty-first was my last day. One of mine came out crooked, and he looked at it and kept it. It rode in the ashtray of his truck for a month. I went back up on a Saturday in September to help them finish a landing, and he gave it to me with the tape on it.”" },
          { t: 'p', text: "“What’d he say?”" },
          { t: 'p', text: "“I said thanks. He said, ‘Don’t thank me. It’s a nail.’”" },
          { t: 'p', text: "Piper laughed, one breath, through her nose. She weighed the nail on her palm. She had grown up in a shop, and he saw her understand all of it without being told. A man like that did not hand out certificates. He had carried a bent nail around in his truck for a month, and for him that was a long speech." },
          { t: 'p', text: "“He dated the bent one,” she said. “That’s a guy who likes you and would rather eat the nail than say so.” She gave it back to him point first, the handle of it toward his hand, as you hand somebody a tool. “Don’t straighten it.”" },
          { t: 'p', text: "“I wasn’t going to.”" },
          { t: 'p', text: "“Somebody will tell you to. Don’t.”" }
        ] },
      { tag: 'The photograph', text: "Tell her about the print over the desk.",
        fx: { flag: { s6RoomTrue: 'print' }, log: "Sat Oct 2, my room. Piper asked for one thing that wasn't about a girl. I told her about Nora's photograph of the porch and my boots." },
        blocks: [
          { t: 'p', text: "“Behind you,” he said. “Over the desk.”" },
          { t: 'p', text: "She turned around on the chair. The print was eight by ten, on heavy paper, and it had been printed a little dark on purpose. It showed the back porch of a house at six in the morning, in gray light, and on the top step a pair of work boots stood side by side with their laces loose. Nobody was in them." },
          { t: 'p', text: "“My sister took it. Nora. She’s seventeen. She printed it herself, and she gave it to me in August, the week I moved in here. She told me where I could hang it. Not over a radiator, and not where the sun comes in.”" },
          { t: 'p', text: "“Those are your boots.”" },
          { t: 'p', text: "“From the summer. I’d come off a concrete crew and leave them on the step so my mother wouldn’t kill me. Nora got up at six to shoot them. I didn’t know she’d done it until she handed it to me.”" },
          { t: 'p', text: "Piper got up and stood in front of it with her hands in the pocket of the quarter-zip. She looked at it for a good while. She tilted her head once to see how the light fell on the leather." },
          { t: 'p', text: "“Your sister shot where you’d been,” she said. “That’s a kid who watches you leave.”" },
          { t: 'p', text: "He had looked at that photograph every day for six weeks, and he had thought it was a picture of boots." },
          { t: 'p', text: "“She’d say it was about the light,” he said." },
          { t: 'p', text: "“Sure she would. I’d say that too.” She sat back down. “Call her more. That’s not a rule, I don’t make rules for other people’s sisters. It’s a note from the booth.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['piper.closer'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'piper.closer': 1 } } } ] },
    { t: 'p', text: "After a while she said that the chair was the hardest object she had ever been asked to sit on, and that she had sat on pit walls." },
    { t: 'p', text: "She got up, and stepped out of the Chucks without untying them, and came over to the bed. He moved and gave her the wall side. She lay down on top of the covers in her jeans and the quarter-zip, on her back, with one arm behind her head. He lay on his back beside her. Their shoulders were together because the bed required it. He turned off the overhead light from where he lay, with the switch he could just reach, and left the desk lamp on." },
    { t: 'p', text: "The room was different with the lamp low and somebody in it who was not undressing. He could hear her breathing, and his watch on the sill, and a car going down Jordan. She smelled of fryer oil and the soap they used at Sig Theta. He was aware of the whole length of her arm against his arm. It felt as if a warm line had been ruled down that side of him. He left it where it was." },
    { t: 'p', text: "“You know the longest caution I ever sat through,” she said to the ceiling." },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“The Brickyard. I was nine. Somebody put it in the wall in three and it rained oil all the way to the short chute, and they were out there with the brooms and the kitty litter for eleven minutes. I timed it. I had a stopwatch around my neck. Forty-three cars going around at fifty-five miles an hour in a line, in order, like ducks. Nobody gaining, nobody losing. I thought it was the most boring thing I’d ever seen in my life, and I said so, loud, and my grandmother didn’t even turn around.” Her voice had dropped. It had gone down about a third, as she had said it would when nobody was listening. “She said, ‘Nobody’s losing, baby. They’re just not allowed to win yet.’ And I said that’s the same thing. And she said no it isn’t. She said, you watch who takes care of their tires. She said under green you find out who’s fast, and under yellow you find out who’s… you find out who can stand to… they’re just not allow”" },
    { t: 'p', text: "The sentence stopped there, in the middle of the word." },
    { t: 'p', text: "He waited for the rest of it. It did not come. He turned his head on the pillow. Her mouth was a little open, and her arm had slid down from behind her head and lay across her own chest. Piper Stroud had not been quiet for five consecutive minutes since April, and she was asleep." },
    { t: 'p', text: "He reached over her, carefully, and turned off the lamp." },
    { t: 'p', text: "He lay back down in the dark in his clothes. On the nights he was out, he sent a few words to a telephone on the other side of Jordan to say where he was. He had nothing to send tonight, because he was home. He was lying still beside someone he had told the truth to, in the room where a pencil draft lay on that desk on Wednesday nights, and nobody had ever worked out a text for that." },
    { t: 'p', text: "He closed his eyes. They just slept." },
    { t: 'set', fx: { flag: { s6PiperThirteen: 'slept' } } }
  ],
  next: 'just_slept'
});
