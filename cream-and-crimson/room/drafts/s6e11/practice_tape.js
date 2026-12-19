// S6E11 practice_tape — "Practice Tape" — TIER-1 (sc 12; Group B; target ~2,000). DECISIONS S6E11-6, -6a, -B4; WES AND PIPER BECOME REAL.
// Wed Nov 3, 2010, 6:30 – 9:15 PM. Assembly Hall, the two student-radio seats at the end of press row. IT IS TAPE, never air.
// VERIFIED ONLY: Indiana 89, Franklin 37; 46-24 at the half; Christian Watford 25; Maurice Creek 16, first game action since his knee
//   in December; Franklin 28 turnovers. No other player, stat, time or fact. Isaiah Booker (fictional walk-on, #00): one rebound, no points.
// THE PIPER-CONNECTION BEAT: the second headset, one possession, "he passes it to the other one"; she marks the card; SHE KEEPS THE TAPE.
// m10: the stat he slides into her open hand; she uses it without looking; it is exactly the cup, and neither of them says so.
// The email, one line of hers. The status, once, straight (three versions keyed to s6ThisDumb). She does not mention the street.
// m10 s6e11m10_stat (turnovers | creek) -> s6e11Stat. Fixed: s6PracticeTape, s6HeadsetOn; piper.spark +1 (<30); isaiah.bond +1 (<30).
// NEVER: the dinner (next scene); Caroline in the building; a FRIENDS joke; Piper jealous, cold or fishing; "For now."
PART('practice_tape', {
  title: "Practice Tape",
  location: "Assembly Hall · press row, the last two seats",
  time: 'Wed Nov 3, 2010 · 6:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The student station had two seats at the far end of press row, past the newspapers and the real radio, where the table ran out and the pep band began. Piper had been in hers since six. She had built a booth out of it." },
    { t: 'p', text: "There was a headset with a foam ball on the mike. There was a recorder the size of a deck of cards with one red light. There was a manila folder opened flat, and on it both rosters, in her own hand, Indiana in red marker and Franklin in blue, with a box beside each name for things she meant to say about him. The red jacket hung on the back of her chair with *DOUG* to the crowd. A second headset lay at the next seat, on a splitter." },
    { t: 'p', text: "“You’re not on the air,” Wes said." },
    { t: 'p', text: "“I’m not on the air. Nobody’s carrying this. It’s an exhibition against a Division III school.” She did not look up from the folder. “I’m calling it to tape. Friday the sports director plays it back with a stopwatch and tells me everything I did to it. It’s like getting graded by your dentist.” She pushed a legal pad along the table to him. “You’re my stats guy.”" },
    { t: 'p', text: "“Last time I was pit crew.”" },
    { t: 'p', text: "“Last time you were decorative. This is a promotion from useless. Points, fouls, turnovers. Tick marks. Don’t write me a paragraph, I can’t read a paragraph at ninety miles an hour. Did you bring a pencil?”" },
    { t: 'p', text: "He took it out from behind his ear and showed it to her." },
    { t: 'p', text: "“Look at him,” Piper said. “He’s got a *job.*”" },
    { t: 'p', text: "“Teo says to tell you we’re undefeated in exhibitions.”" },
    { t: 'p', text: "“Tell Teo I don’t cover his house. It’s a conflict of interest and the house can’t go to its left.” She put the headset on, and pressed the red light, and held up a finger for him to be quiet. Then she breathed in. He knew the breath." },
    { t: 'card', kind: 'time', text: "The first half" },
    { t: 'p', text: "He had heard her do records at three in the morning, and a pit stop, and a state fair. He had not heard her do the thing she was actually for." },
    { t: 'p', text: "It came out a third lower than she talked, and it never stopped, and it never hurried. She had the ball and the man and the place on the floor in the same breath, every time, in that order. She did not say *um.* She did not say a thing twice. She called a game that got out of hand early as if somebody might turn it on at any second and need to know where he was." },
    { t: 'p', text: "“Watford from the wing,” Piper said, level, into the foam. “*Good.* And Christian Watford is having himself an evening, and Franklin is going to want a word with somebody about that.”" },
    { t: 'p', text: "Wes made a tick. He found that there was a rhythm to it. She said it and he marked it. He did not have to be anything else." },
    { t: 'p', text: "The loudest it got was not for a basket. It was for a man catching a pass." },
    { t: 'p', text: "“And listen to this,” Piper said. She let it run for two full seconds with nothing over it. He saw her decide to. “That’s for Maurice Creek. If you’re just joining us, and you’re not, because this is a tape, that is a guard who has not played a minute of basketball that counted since his knee in December. Eleven months. He’s got it on the right side. He’s looking at the rim like it owes him money.”" },
    { t: 'p', text: "The shot went in. The noise came up through the floor." },
    { t: 'p', text: "“There it is,” she said, and that was all she said about it. She let the building have the rest." },
    { t: 'p', text: "At the half it was forty-six to twenty-four. She gave the score twice, the way they had taught her, and clicked the red light off, and took the headset down around her neck, and drank half a bottle of water without stopping." },
    { t: 'p', text: "He turned the pad around for her. There was a long fence of tick marks under *FRANKLIN TO.*" },
    { t: 'p', text: "“That’s a lot of fence,” Piper said. “Keep building it.”" },
    { t: 'set', fx: { flag: { s6PracticeTape: true } } },
    { t: 'card', kind: 'time', text: "The second half" },
    { t: 'p', text: "It did not get closer. With the game long gone the bench began to empty onto the floor, a man at a time, and near the end the last one of all got up and pulled his warm-up over his head. He was very serious. He wore two zeros." },
    { t: 'p', text: "“Checking in for Indiana, number double-zero,” Piper said, without a change in her voice. “Isaiah Booker, a sophomore walk-on out of Indianapolis.” She glanced at the box beside his name. There was nothing in it. She did not need it." },
    { t: 'p', text: "Four rows up behind them, a girl stood and held a square of poster board over her head with both hands. It said ***00*** and nothing else. Simone did not shout." },
    { t: 'p', text: "Franklin missed. There were four men under it. One of them had been standing on the right spot since before the shot went up, with his arms out and his rear end in somebody’s stomach, and the ball came down to him as though it had been sent." },
    { t: 'p', text: "“Rebound, Booker,” Piper said. “He was there a long time ago.”" },
    { t: 'p', text: "She put her hand flat over the foam ball and leaned an inch toward Wes. “That’s your Isaiah.”" },
    { t: 'p', text: "“That’s him.”" },
    { t: 'p', text: "“He boxes out like he’s mad at somebody.”" },
    { t: 'p', text: "She took her hand off the mike and was back in the game before the ball crossed half court. Up the rows the sign stayed where it was. Isaiah ran the floor with his face shut. He did not look at the sign. He knew where it was." },
    { t: 'if', cond: "(s['isaiah.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'isaiah.bond': 1 } } } ] },
    { t: 'p', text: "A whistle. A timeout on the floor, and the band stood up." },
    { t: 'p', text: "Piper did not click the light off. She picked up the second headset in both hands. She looked at him. Then she put it on him herself. She settled the band behind his ears and bent the mike down to the corner of his mouth, and her thumb stayed against his jaw a second longer than the job took." },
    { t: 'p', text: "“No,” Wes said. It went into the foam." },
    { t: 'p', text: "“That’s on the tape now. That’s your open.” She pointed at the floor with two fingers. “One possession. When they inbound it. You’ve got eyes and you’ve got a pad. Go.”" },
    { t: 'p', text: "The horn went. They came out of the huddle. She sat back in her chair with her arms folded and her mouth shut tight, and she did not help him." },
    { t: 'p', text: "“Okay,” Wes said, to nobody, in his ordinary voice. “Indiana has the ball. Franklin has— no. That’s not first. They have it out of bounds. He throws it in. Indiana is ahead by a lot, I should have said that. He’s dribbling. He’s still dribbling. He passes it to the other one.” He looked at the pad. It did not have anybody’s name on it. “The other one shoots it. That’s good. That’s two. That’s a tick.”" },
    { t: 'p', text: "Franklin took it out. The whistle blew for something at the far end." },
    { t: 'p', text: "She had held it the whole way. Now she put her forehead down on the manila folder and laughed, with her shoulders, without any sound that the foam could get. When she came up her eyes were wet and the scar in her eyebrow had gone white." },
    { t: 'p', text: "“Keep that,” Piper said. She was saying it to the recorder as much as to him. “You said *he passes it to the other one.* That’s the truest thing anybody’s said in this building tonight. That is exactly what happened. I’ve been dressing it up for an hour and a half.”" },
    { t: 'p', text: "She looked at the little clock on the recorder and wrote the time on the corner of her card, small, and drew a box around it. “I’m keeping this one. Friday he gets a copy with that part cut out. This one’s mine.”" },
    { t: 'p', text: "She took the headset off him as carefully as she had put it on. She had a sentence of his in writing already, off a screen, and she had said she was keeping that. That was a fact, and she liked facts. This was him being bad at something, out loud, for forty seconds, because she had pointed. It was the first thing of his she had kept that was not a fact." },
    { t: 'set', fx: { flag: { s6HeadsetOn: true } } },
    { t: 'if', cond: "(s['piper.spark'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'piper.spark': 1 } } } ] },
    { t: 'p', text: "The horn ended it at eighty-nine to thirty-seven. She did not stop at the horn. She went straight into the wrap with her eyes on the floor, where the two teams were going down a line shaking hands, and she built it in whole sentences with nothing written down." },
    { t: 'p', text: "“—and that’ll do it from Assembly Hall, where Indiana takes the exhibition by fifty-two, and where the number that tells you about this one is—”" },
    { t: 'p', text: "Her left hand came off the folder. It came out to the side, palm up, open, at the height of the table. She did not turn her head. She was still talking." },
    { t: 'choice', id: 's6e11m10_stat', style: 'action', prompt: "Her hand is open and she is not looking. What do you put in it?", options: [
      { tag: 'Turnovers', text: "The fence. Franklin gave it away twenty-eight times.",
        fx: { flag: { s6e11Stat: 'turnovers' } },
        blocks: [
          { t: 'p', text: "He had counted the fence a minute before. He wrote ***28 TO*** across the top of the page, tore it off, and laid it in her palm." },
          { t: 'p', text: "Her fingers closed. She brought it around into the corner of her eye and did not look down at it." },
          { t: 'p', text: "“—twenty-eight,” Piper said, with no seam in it. “Twenty-eight Franklin turnovers. You cannot score on a possession you’ve already handed to the other fellow, and Indiana made them hand over twenty-eight. Christian Watford led everybody with twenty-five. Maurice Creek had sixteen in his first night back, and we’ll remember that one. The final again, Indiana eighty-nine, Franklin thirty-seven.”" }
        ] },
      { tag: 'Creek', text: "The knee. Creek, sixteen, first night back.",
        fx: { flag: { s6e11Stat: 'creek' } },
        blocks: [
          { t: 'p', text: "He had kept one column apart from the others all night. He wrote ***CREEK 16*** across the top of the page, tore it off, and laid it in her palm." },
          { t: 'p', text: "Her fingers closed. She brought it around into the corner of her eye and did not look down at it." },
          { t: 'p', text: "“—sixteen,” Piper said, with no seam in it. “Sixteen points for Maurice Creek, eleven months after the knee, and I’d trade you every other number on this page for that one. Christian Watford led everybody with twenty-five. Franklin turned it over twenty-eight times, and that’s the game. The final again, Indiana eighty-nine, Franklin thirty-seven.”" }
        ] }
    ] },
    { t: 'p', text: "She signed off with her own name and the station’s letters, and counted three in her head, and clicked the red light out." },
    { t: 'p', text: "He was looking at his own hand. It was still out over the table. He had not thought about it. A hand had come out sideways, from a person who did not look, and he had put the right thing in it at the right second and had it taken without a glance. He knew what that was. He knew where he had learned it, and from whom, and who had watched him do it across a front room on Saturday night." },
    { t: 'p', text: "Piper was looking at the piece of paper. She smoothed it flat on the folder with one finger. Then she put it inside the folder with the rosters and shut it. She did not say anything about it, and neither did he." },
    { t: 'card', kind: 'time', text: "8:55 PM" },
    { t: 'p', text: "The building emptied upward. The band cased its horns. She wound the cords around her hand, each one separately, and put the recorder in the inside pocket of the red jacket and zipped the pocket." },
    { t: 'p', text: "“Jo forwarded me a thing,” Piper said. “From the Greek office. To every house. I got an email that thinks you’re a hero and I’m an unfounded rumor.” She put her arms into the jacket. “I’m framing that too. I’m going to need a bigger wall.”" },
    { t: 'p', text: "“It doesn’t have my name in it. It commended the guys who stopped me.”" },
    { t: 'p', text: "“For what?”" },
    { t: 'p', text: "“Leadership.”" },
    { t: 'p', text: "“Oh, Teo’ll be impossible.” She got the folder under her arm. She stopped there, with one hand on the back of the chair, and it was the other voice when it came, the one with nothing under it. She did it once and she did it straight." },
    { t: 'if', cond: "f.s6ThisDumb === 'short'", then: [
      { t: 'p', text: "“The status. Monday’s. I didn’t say it right in a text.” She looked at the floor, where a man was pushing a wide mop along the baseline. “Nobody’s ever told a whole street to leave me out of it. By my whole name. *Have done nothing to any of you.* My bar’s on the floor, Lambda, but you cleared it.”" }
    ], else: [
      { t: 'if', cond: "f.s6ThisDumb === 'list'", then: [
        { t: 'p', text: "“The status. Monday’s. I didn’t say it right in a text.” She looked at the floor, where a man was pushing a wide mop along the baseline. “Nobody’s ever put my whole name first on a list in public. Number one, and a period after. *Knew everything in that story before you did.* My bar’s on the floor, Lambda, but you cleared it.”" }
      ], else: [
        { t: 'p', text: "“The status. Monday’s. I didn’t say it right in a text.” She looked at the floor, where a man was pushing a wide mop along the baseline. “Nobody’s ever put *isn’t dumb* and my whole name in public before. With a period after. My bar’s on the floor, Lambda, but you cleared it.”" }
      ] }
    ] },
    { t: 'p', text: "“It was true,” Wes said." },
    { t: 'p', text: "“I know it was. That’s why it’s going on the wall.”" },
    { t: 'p', text: "She did not say anything about an hour later on the same Monday. She did not say *North Jordan,* or *Teo,* or *lunch.* She had said all she was going to say about that in a few texts during a ball game, and since then she had left it alone so completely that he could feel where it was. She was saving it." },
    { t: 'p', text: "He put the pencil back behind his ear." },
    { t: 'card', kind: 'time', text: "9:15 PM" },
    { t: 'p', text: "They went the long way, around the stadium lot, because she had parked like a person who expected a crowd and there had not been one. It was cold enough for her to zip the jacket. Their shoes were loud on the gravel. The hatchback sat by itself under a light." },
    { t: 'p', text: "She got her keys out and did not unlock it yet. She stood with her hand on the roof." },
    { t: 'p', text: "“Come home with me,” Piper said. “I’ve got a question, and I’m not asking it in a parking lot.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "She opened her door. The car started on the second try." }
  ],
  next: 'nineteen'
});
