// S3E03 teter_clipboard — TIER-1 (Kelsey), heat 0. S3 caps: romance 30, others 20.
// kelsey.bond +1 fixed, behind a clamp at 8 (the E3 stop). ruthann.bond +1 on digServer 'asked' only, clamp 13.
// Flags: digServer ('asked'|'flyer'), digVote ('dig'|'sets'|'abstain'), jerseyNum ('22'|'8'|'1').
// Canon (shipped S3E02): she is an OUTSIDE HITTER, five-nine; Bree is the setter. No touch beyond the clipboard.
// Nobody says whose league it is; no fee, bracket or official name. She never asks who the girl is.
PART('teter_clipboard', {
  title: "I Brought the Wednesday",
  location: "Teter Quad · the lobby",
  time: 'Tue Jan 19, 2010 · 4:45 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "She had a table. It was the long one by the mailboxes, where people sold tickets to things, and she had it to herself. On it were a clipboard, a coffee tin full of markers, a stack of flyers, and a sheet of paper she had ruled into columns with something that had not been a ruler." },
    { t: 'p', text: "She did not get up. She pointed at the chair across from her with a purple marker." },
    { t: 'p', text: "“Bud. Sit. You said I bring the Sunday. I brought the Sunday. This,” and she turned the clipboard round to face him, “is me bringing the Wednesday.”" },
    { t: 'p', text: "He sat. Across the top of the sheet, in capitals an inch high, it said **CO-REC VOLLEYBALL.** Under that there was a line for a team name, with nothing on it. Under that there were eight lines, numbered, and seven of them were full." },
    { t: 'p', text: "“Wednesdays. The late court. Six on the floor, and half of them have to be girls, and you need four girls on the sheet or they don’t let you in the door. I read the rules. You didn’t, don’t make a face like you did.”" },
    { t: 'p', text: "He read the roster instead. It was in purple." },
    { t: 'p', text: "**Kelsey (C). Bree. Shayna. ______. Wes. Teo. Sully. Lincoln.**" },
    { t: 'p', text: "“You put Lincoln down.”" },
    { t: 'p', text: "“You talked about him for ten minutes at the Hall. A guy who writes a motion shows up on time.” She tapped the three names under his. “I put your friends down. They don’t know yet. That’s your job.”" },
    { t: 'p', text: "“I don’t play.”" },
    { t: 'p', text: "“I know you don’t, I’ve seen you hold a cup. I don’t need players. I need three guys who’ll stand where I say and a fourth who’ll yell.” She capped the marker and uncapped it. “I hit outside in Franklin for four years and I’m five foot nine.” She said it as one fact. “It’s handled.”" },
    { t: 'p', text: "There was a couch against the far wall with a girl lying on it full length, holding a chemistry book over her face at arm’s length. It was Bree Novak. She did not lower the book." },
    { t: 'p', text: "“She made regionals,” Bree said. “She’ll tell you in a minute.”" },
    { t: 'p', text: "“I was *going* to let him ask.”" },
    { t: 'p', text: "“He wasn’t going to ask. He doesn’t know what regionals are. Look at him.”" },
    { t: 'p', text: "“It’s the one after sectionals, bud. We went out in five games, to a school I don’t say the name of.” Kelsey held up a hand. “I’m not over it. I’ve made my peace with not being over it. It’s a whole system.”" },
    { t: 'p', text: "“What’s the system?”" },
    { t: 'p', text: "“I win everything else.”" },
    { t: 'p', text: "She looked at him to see how that had gone over. So did the girl in the armchair beside the couch, who was six feet tall sitting down and had been eating dry cereal out of the box since he came in. That was Shayna Briggs. She had gone fifth on Friday, and through, and she looked at him now as she had then, like a bowling pin that had fallen over eight times." },
    { t: 'p', text: "“Hi, tables,” Shayna said." },
    { t: 'p', text: "“Hi.”" },
    { t: 'p', text: "Kelsey put the point of the marker on the fourth line, the empty one, and left it there." },
    { t: 'p', text: "“So here’s my problem. I need one more girl or we forfeit before we start. Everybody in A-D-Tau’s on a house team already, I asked forty people, I asked the *cook.*” She looked up. “You know any girls, rookie?”" },
    { t: 'p', text: "She put no weight on it at all. It was a question about a roster, from a captain, and her face was wide open. Behind the chemistry book Bree had stopped turning pages." },
    { t: 'p', text: "He knew girls. He knew two she should not meet this week, and he knew it that fast. That left one. She lived at Read and kept a tally in blue ink, and had never to his knowledge run for anything, and he could not have said why hers was the name that came." },
    { t: 'choice', id: 'e3c1_server', style: 'dialogue', prompt: "*One empty line, in purple. She is waiting with the cap off.*", options: [
      { tag: 'Honest', text: "“I might know somebody. I’ll ask her myself.”",
        fx: { flag: { digServer: 'asked' }, log: "She brought the Wednesday." },
        blocks: [
          { t: 'p', text: "“I might know somebody. I’ll ask her myself.”" },
          { t: 'p', text: "“Can she play?”" },
          { t: 'p', text: "“I have no idea.”" },
          { t: 'p', text: "“Can she stand up?”" },
          { t: 'p', text: "“She’s very good at standing up.”" },
          { t: 'p', text: "“Then she’s a volleyball player.” She drew a small star at the end of the empty line, to hold it. She did not ask who. “Ask nice. Tell her I’ve got a shirt for her.”" },
          { t: 'if', cond: "(s['ruthann.bond'] || 0) < 13", then: [
            { t: 'set', fx: { stat: { 'ruthann.bond': 1 } } }
          ] }
        ] },
      { tag: 'Deflect', text: "Take a flyer off the stack, for the board at Read.",
        fx: { flag: { digServer: 'flyer' }, log: "She brought the Wednesday." },
        blocks: [
          { t: 'p', text: "He took a flyer off the stack. It said **GIRL WANTED (VOLLEYBALL) (NOT WEIRD)** and had a row of tabs cut along the bottom, each with her number on it." },
          { t: 'p', text: "“There’s a board at Read. I’ll pin it up.”" },
          { t: 'p', text: "“Coward’s way.” She took a pushpin out of the tin and slid it across the table to him with one finger. “I respect it.”" }
        ] }
    ] },
    { t: 'p', text: "“Next. The name.” She tore a sheet into thirds against the edge of the table and dealt them out, one for herself, one to him, and one sailed across the lobby onto Bree’s stomach. “Secret ballot. Two on the ticket. Mine is NOTORIOUS D.I.G. Bree’s is SETS ON THE BEACH. Shayna counts, because Shayna’s a middle, and middles are neutral.”" },
    { t: 'p', text: "“That’s not a thing,” Shayna said." },
    { t: 'p', text: "“It’s a thing today.”" },
    { t: 'choice', id: 'e3m2_ballot', style: 'dialogue', prompt: "*A third of a sheet of paper, and a marker that has been chewed.*", options: [
      { tag: 'Loyal', text: "Vote NOTORIOUS D.I.G.",
        fx: { flag: { digVote: 'dig' } },
        blocks: [
          { t: 'p', text: "He wrote it out, with the periods, and folded it. Shayna collected all three in the cereal box, shook the box, and read them aloud like a girl who expected to be asked for a recount." },
          { t: 'p', text: "“Dig. Dig. Dig.”" },
          { t: 'p', text: "Kelsey turned round in her chair, toward the couch. “You voted for *mine?*”" },
          { t: 'p', text: "“It was funnier at eleven,” Bree said, to the book." }
        ] },
      { tag: 'Joke', text: "Vote SETS ON THE BEACH.",
        fx: { flag: { digVote: 'sets' } },
        blocks: [
          { t: 'p', text: "He wrote it and folded it. Shayna collected all three in the cereal box, shook the box, and read them aloud." },
          { t: 'p', text: "“Dig. Beach. Dig.”" },
          { t: 'p', text: "Kelsey looked at him across the table for some time. “I’m not mad. I want to say that first. I’m keeping the slip.”" },
          { t: 'p', text: "“I didn’t even vote for it,” Bree said. “It was funnier at eleven.”" }
        ] },
      { tag: 'Deflect', text: "“I’m a pledge. I don’t vote.”",
        fx: { flag: { digVote: 'abstain' } },
        blocks: [
          { t: 'p', text: "“I’m a pledge. I don’t vote.”" },
          { t: 'p', text: "“Not on my court you’re not. On my court you’re a registered voter.” She pushed the marker across. “Write.”" },
          { t: 'p', text: "He wrote. Shayna collected all three in the cereal box and read them aloud. It was three to nothing. Bree said that it had been funnier at eleven." }
        ] }
    ] },
    { t: 'p', text: "Kelsey wrote **NOTORIOUS D.I.G.** on the top line and underlined it twice. Then she ran the marker down the margin to his name." },
    { t: 'p', text: "“Number. I’m ironing them on tonight.”" },
    { t: 'choice', id: 'e3m3_jersey', style: 'dialogue', prompt: "*She wants a number. Any number.*", options: [
      { tag: 'Plain', text: "“Twenty-two.”",
        fx: { flag: { jerseyNum: '22' } },
        blocks: [
          { t: 'p', text: "“Twenty-two.”" },
          { t: 'p', text: "She wrote it down without asking why. He did not tell her that it was painted on the handle of a snow shovel. It was the only number anybody had ever issued him at this school, and he found he was attached to it." }
        ] },
      { tag: 'Flirt', text: "“Eight.”",
        fx: { flag: { jerseyNum: '8' } },
        blocks: [
          { t: 'p', text: "“Eight.”" },
          { t: 'p', text: "She looked up. “That’s *my* number. That’s how many I’ve got on you.”" },
          { t: 'p', text: "“I know what it is.”" },
          { t: 'p', text: "“You know my number of losses to you? Zero. You want zero?” She thought it over with the marker in her teeth. “No. I’ll take eight. You wear it and I’ll look at it.”" }
        ] },
      { tag: 'Easy', text: "“Whatever’s left.”",
        fx: { flag: { jerseyNum: '1' } },
        blocks: [
          { t: 'p', text: "“Whatever’s left.”" },
          { t: 'p', text: "She wrote a 1 beside his name, with a foot on it. “Because that’s how many you’ve got.”" },
          { t: 'p', text: "“So you admit it.”" },
          { t: 'p', text: "“On your *shirt.* That’s how many you’ve got on your shirt.”" }
        ] }
    ] },
    { t: 'p', text: "The score had come up, so they had it out. She held that it was eight to nothing. Nothing that happened on a sidewalk counted toward a flip-cup series, and she had thrown herself. He held that it was eight to one. A catch was a catch, and he had nine years of them. Neither gave. Shayna was asked to rule, and said she was a middle." },
    { t: 'p', text: "Kelsey capped the marker. She handed him the clipboard so that he could copy down the time. That was all that passed between them in the lobby, a clipboard, under two roommates and a boy at the front desk." },
    { t: 'p', text: "“Wednesday. Nine-forty. Wear shorts you can fall down in.”" },
    { t: 'p', text: "She got up then, for the first time, and walked him to the doors. She had her socks pulled up over the cuffs of her sweatpants. At the doors she stopped, and her voice did not get any louder." },
    { t: 'p', text: "“And after. If you want. Bree’s at Shayna’s on Wednesdays.”" },
    { t: 'p', text: "“I want.”" },
    { t: 'p', text: "“Okay. Good.”" },
    { t: 'p', text: "It was his word. She heard herself use it, and went red from the collar of the sweatshirt up to the hair, all at once. Then she laughed at herself, out loud, with a hand over her eyes." },
    { t: 'p', text: "“Don’t. I’m *aware.* Go tell your friends they play volleyball.”" },
    { t: 'p', text: "She thanked the door when he opened it. He was most of the way down the walk before he noticed he was carrying a purple marker." },
    { t: 'if', cond: "(s['kelsey.bond'] || 0) < 8", then: [
      { t: 'set', fx: { stat: { 'kelsey.bond': 1 } } }
    ] }
  ],
  next: 'read_steps'
});
