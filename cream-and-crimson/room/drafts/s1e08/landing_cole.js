PART('landing_cole', {
  title: "Twice",
  location: "Briscoe Quad · the north stairs, third-floor landing",
  time: 'Wed Nov 4, 2009 · 4:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'if', cond: "s['wes.temper'] < 3", then: [ { t: 'set', fx: { setStat: { 'wes.temper': 3 } } } ] },
    { t: 'p', text: "Cole knew which stairs. He had been up them once before, at ten to three on a Friday morning, holding one end of Owen Renner. He climbed them now the way he did everything in that lanyard, without hurry and without touching the rail." },
    { t: 'p', text: "At the third-floor landing he stopped on his own." },
    { t: 'p', text: "There was the fire door with wire in its glass, and the window over the lot, and the radiator under the window. At half past four in November the sun came in flat and laid the window down on the floor. It lay on a square of linoleum that was cleaner than the rest. In October somebody had scrubbed exactly that much and gone home." },
    { t: 'p', text: "Cole stood at the edge of it. The toes of his loafers were an inch short of the line, and he did not put a foot over." },
    { t: 'p', text: "“This is where.”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "Wes had come to rest at the foot of the next flight, with the square between them. He had knelt on it at twenty past five on the ninth of October and counted a boy’s breathing. It was the one piece of floor in Indiana where nobody could say he had done anything but right. Cole Mahler had got to it two and a half hours ahead of him." },
    { t: 'p', text: "They had graduated in one line in May, alphabetical, a K and an M with the L’s between them. Cole had his brother’s build. Wes had known that since a tent on Dunn Meadow in September, and in eight weeks he had not looked at it for longer than it takes to nod. He looked now. That much was owed." },
    { t: 'p', text: "Cole turned around. He said it to Wes’s face, and quietly, the way both of them had been brought up to." },
    { t: 'p', text: "“A police officer came to McNutt on the fifteenth with a bag. She asked me one question. *Is this yours.* I said I lost it at a party. Garrett had me rewrite Thursday three times after that. Three.”" },
    { t: 'p', text: "*I can ask one person one question. That’s what this buys.* An officer had told Wes the price across a desk in October, and he had paid it. Nobody had said who would get the bill." },
    { t: 'p', text: "“You handed it to a cop.”" },
    { t: 'p', text: "“I did.”" },
    { t: 'p', text: "“You knew whose it was.”" },
    { t: 'p', text: "“I knew what town.”" },
    { t: 'p', text: "“It’s got one town on it.”" },
    { t: 'p', text: "It did. Cole had folded it inside out so the town would not show, and it had shown anyway, in a laundry room, the first time anybody turned it. Wes let that stand. He did not ask what it meant to rewrite a Thursday. He had a fair idea." },
    { t: 'p', text: "“I put it under his head.” Cole’s hands had not left his sides. A girl with a red pen had told him where to keep them, and he was a boy who did what a desk said. “I turned him. I checked his mouth. I said *call.* I said it twice. And the one thing I did right that whole night, you put in an evidence bag.”" },
    { t: 'p', text: "Two floors up a door shut, and somebody laughed behind it." },
    { t: 'p', text: "“That blog.” He had it by heart. He gave it without any expression, like a boy made to recite. “*It knows that somebody was.* That was me. Somebody was *me.*”" },
    { t: 'p', text: "Wes knew whose sentence that was. It had been aimed at a house. It had found the one person in the house who did anything." },
    { t: 'p', text: "On Halloween they had looked at each other across four lanes and a velvet rope for the length of a song. Each had known what the other had handed in. Neither had ever said it until now." },
    { t: 'p', text: "Then Cole said the other thing. It had been on the landing since they got there, like the radiator." },
    { t: 'p', text: "“My brother can’t see a car coming on his left.” His voice had gone level. “He turns his whole head now. Like an old man. He’s nineteen.”" },
    { t: 'p', text: "Wes did not look at his right hand. Everybody else in Bloomington had, this week." },
    { t: 'p', text: "Wes had not shifted his weight since he came off the last stair. He noticed it now. It was not the stillness that came up his forearms and wanted something. Nothing in him wanted anything from Cole Mahler." },
    { t: 'p', text: "This was the other one. He was owed nothing on this landing, and he owed all of it. And the boy who had come to collect had half the story." },
    { t: 'choice', id: 'e8c3_cole', style: 'dialogue', prompt: "*He has never once said your first name.*", options: [
      { tag: 'Listen', text: "Don’t defend yourself. “Tell me what you said. That night. In order.”",
        fx: { stat: { 'cole.thaw': 4, 'case.owen': 1, 'wes.temper': -1 }, flag: { cole: 'listened', coleAccount: true, benchTip: true }, log: "Wednesday, the landing. He said call. He said it twice." },
        blocks: [
          { t: 'p', text: "He did not say he was sorry about a bag. He did not say anything about a car on the left." },
          { t: 'p', text: "“Tell me what you said. That night. In order.”" },
          { t: 'p', text: "Cole had climbed three flights braced for something. This was not it. He looked at Wes the way you look at a door you have put your shoulder to and found open." },
          { t: 'p', text: "Then he told it. He kept it level and he used no adjectives. He had told it before, to nobody." },
          { t: 'p', text: "“Study table at nine. Phones in a shoebox at eight fifty-five. Halloran says *rule one,* and a senior says *nobody calls,* and everybody laughs. It’s a bit.”" },
          { t: 'p', text: "Wes had heard that bit once, in a kitchen, from a man drying a stockpot. It had been two years old then." },
          { t: 'p', text: "“They wrote numbers on our palms on the second-floor landing. Owen’s was fourteen. *Your dad’s number,* somebody said. We got sent upstairs one at a time.” He took a breath. “Owen went down at one-forty. I know because I looked at the hall clock and thought, remember this. He hit his head. On stone.”" },
          { t: 'p', text: "“I turned him. I said call 911. Halloran had his phone in his hand. His was never in the box. I said it again. Park said *hospital.*”" },
          { t: 'p', text: "The sun had moved a little way along the floor." },
          { t: 'p', text: "“Forty minutes. He called Garrett. Twice. Garrett called back at two-twenty. I heard half of it. I heard Halloran say *okay* three times. Then he said to us: *Take him home.*”" },
          { t: 'p', text: "*Okay,* three times. Wes knew how that word sounded when a person was using it to agree to something. He kept his own mouth shut." },
          { t: 'p', text: "“A guy brought a car around. I’m not giving you him. He never came in.” Cole’s chin came up half an inch on that, and went back down. “Hollis went ahead to sign us in. Halloran and I carried. Your elevator was out. We couldn’t find his key.” For the first time since he had started, he looked down at the square. “Halloran said the landing, on his side, *that’s what you do.* He said it like he’d read it somewhere.”" },
          { t: 'p', text: "“I walked back to McNutt and sat on my bed with my shoes on until it was light.”" },
          { t: 'p', text: "That was all of it. It had taken four minutes. Wes had it in order now, with the times on it, from the one person in that house who had looked at a clock in order to remember." },
          { t: 'p', text: "“Twice,” Wes said." },
          { t: 'p', text: "“Twice.”" },
          { t: 'p', text: "Neither of them moved for a while. The radiator knocked. When Cole spoke again nobody had asked him anything." },
          { t: 'p', text: "“And your guy. The pledge guy with the ear.” He said it fast, the way you get rid of something. “He comes in our back door on Tuesdays. Garrett calls him *the bench.* I don’t know what it means. I carry dry cleaning. I hear everything.”" },
          { t: 'p', text: "On Monday night the pledge guy with the ear had stood up in a basement and promised to find out what Wes was waiting on." },
          { t: 'p', text: "“I’m not doing this for you,” Cole said." },
          { t: 'p', text: "“I know.”" }
        ] },
      { tag: 'Ask', text: "“Did you give him the sentence? The one on the website.”",
        fx: { stat: { 'cole.thaw': 1, 'wes.temper': 1 }, flag: { cole: 'rumor' }, log: "Wednesday, the landing. He said call. He said it twice." },
        blocks: [
          { t: 'p', text: "“Did you give him the sentence? The one on the website.”" },
          { t: 'p', text: "Cole’s jaw worked once. He had come for a fight or an apology, and he had been asked a question. He answered it, because that was how he had been raised too." },
          { t: 'p', text: "“I gave Garrett one sentence in September. He asked who you were.” He shook his head. “I didn’t write that thing. I never said a word about your girlfriend. I don’t know your girlfriend.” A breath went out through his nose that was nearly something else. “She made me sign.”" },
          { t: 'p', text: "She had not, quite. She had taken the pen away from him and printed him herself. Wes did not correct the record." },
          { t: 'p', text: "Then he looked straight across the square." },
          { t: 'p', text: "“Which part’s wrong, Kincaid? I’ll wait.”" },
          { t: 'p', text: "He did wait. He stood with his hands at his sides and gave it the time a fair person gives. The radiator knocked. A girl went by on the stairs above them, saying *no, literally* into a phone, and was gone." },
          { t: 'p', text: "There were true sentences. Wes had all of them. There was not one he was allowed to say on a staircase, to this boy, in a building with a book at the desk. He stood there and said nothing. It cost him about what Cole had figured it would." },
          { t: 'p', text: "“That’s what I thought.”" },
          { t: 'p', text: "Cole glanced down once more at the clean linoleum, and then away from it." },
          { t: 'p', text: "“I said call. Twice. That’s what you get.”" }
        ] },
      { tag: 'Close it', text: "“You should go. I will walk you down.”",
        fx: { stat: { 'cole.thaw': -2, 'wes.temper': 1, 'wes.temperFloor': 1 }, flag: { cole: 'closed' }, log: "Wednesday, the landing. He said call. He said it twice." },
        blocks: [
          { t: 'p', text: "“You should go.” It came out lower than he had meant it to, and very civil. “I will walk you down.”" },
          { t: 'p', text: "Every word in it was whole. He heard that himself, a half second after it was too late to do anything about." },
          { t: 'p', text: "Cole heard it sooner. Something crossed his face that was close to satisfaction and was not enjoying itself." },
          { t: 'p', text: "“There it is.” He nodded slowly. “Grant said you got real polite right before.”" },
          { t: 'p', text: "*Right before.* Wes stayed where he was. He kept both hands open at his sides, where a desk could have read them, and he did not say one more courteous thing. There was nothing else to do with a sentence like that. It was a description, and it was accurate, and it had come from the person who would know." },
          { t: 'p', text: "Cole did not back up. He had not come here to back up. He stood a moment longer at the edge of the square and looked at Wes without hurry." },
          { t: 'p', text: "“I came here to tell you something,” he said. “Remember I came.”" },
          { t: 'p', text: "Wes would. He knew already that he would remember it longer than whatever the thing had been." }
        ] },
      { text: "Tell him why.", cond: "false", lockedHint: "It isn’t yours. It was never yours to tell." }
    ] },
    { t: 'if', cond: "s['cole.thaw'] < -5", then: [ { t: 'set', fx: { setStat: { 'cole.thaw': -5 } } } ] },
    { t: 'if', cond: "s['case.owen'] > 10", then: [ { t: 'set', fx: { setStat: { 'case.owen': 10 } } } ] },
    { t: 'p', text: "Cole went down first. At the turn of the stairs he stopped, with his hand an inch above the rail." },
    { t: 'p', text: "“I’d still put you in jail if I could.”" },
    { t: 'p', text: "There was no heat in it. He said it as a fact about himself that he thought Wes was entitled to have." },
    { t: 'p', text: "Then, as ever, without the other name: “Kincaid.”" },
    { t: 'p', text: "“Cole.”" },
    { t: 'p', text: "One of them could say it. Wes went down after him, because that was what *host* meant. He walked around the square to do it." },
    { t: 'card', kind: 'location', text: "The Center Desk" },
    { t: 'p', text: "She had the binder out before they reached the counter." },
    { t: 'if', cond: "f.cole === 'listened'", then: [
      { t: 'p', text: "She printed ***Out 4:57*** at the end of the line and looked at it. Thirty-one minutes. She could subtract." }
    ], else: [
      { t: 'if', cond: "f.cole === 'closed'", then: [
        { t: 'p', text: "She printed ***Out 4:36*** at the end of the line and looked at it. Ten minutes. She could subtract." }
      ], else: [
        { t: 'p', text: "She printed ***Out 4:44*** at the end of the line and looked at it. Eighteen minutes. She could subtract." }
      ] }
    ] },
    { t: 'p', text: "“Thank you, ma’am,” Cole said. He meant it. He looked at the line she had ruled, not at Wes, and went out through the front door with his hands in his pockets." },
    { t: 'p', text: "Dani waited until the door had shut all the way." },
    { t: 'if', cond: "f.cole === 'closed'", then: [
      { t: 'p', text: "“Your ears went red and your face didn’t. I never seen a guy blush from the sides.” She said it lightly, as she might note a new haircut, and left it there. “What’d he want?”" }
    ], else: [
      { t: 'p', text: "“You were real polite up there. You’re never that polite.” She said it lightly, as she might note a new haircut, and left it there. “What’d he want?”" }
    ] },
    { t: 'if', cond: "f.cole === 'closed'", then: [
      { t: 'p', text: "“Nothing I could use.”" },
      { t: 'p', text: "“…Okay.”" },
      { t: 'p', text: "She did not ask what *use* was doing in the sentence. She put it where she put things." }
    ], else: [
      { t: 'p', text: "“He was there that night. He’s the one who put Owen on his side.”" },
      { t: 'p', text: "“*He’s* the sweatshirt.”" },
      { t: 'p', text: "“Yeah.”" },
      { t: 'p', text: "“And he’s your door.”" },
      { t: 'p', text: "“His family is.”" },
      { t: 'p', text: "She took that in standing still, which was not how she took most things." },
      { t: 'p', text: "“Jesus, Carmel. Your door’s got a conscience. That’s inconvenient.”" }
    ] },
    { t: 'if', cond: "f.ledger === 'code'", then: [
      { t: 'p', text: "There was not going to be a better minute. “I told the study group the page is gone. Last night. As an accounting problem. No names.”" },
      { t: 'p', text: "“Before you asked me.”" },
      { t: 'p', text: "“Yes.”" },
      { t: 'p', text: "“Huh.” She shut the binder. “No, it’s fine. It’s a fact. She’d have got it. I just like to be asked. You’re usually good at that.”" }
    ] },
    { t: 'if', cond: "f.ledger === 'asked'", then: [
      { t: 'p', text: "There was not going to be a better minute. “The study group. The reporter. She doesn’t know the page is gone. I said I had to ask somebody first.”" },
      { t: 'p', text: "Dani looked at him for a moment as if he had brought her the extra sauce." },
      { t: 'p', text: "“Tell her. Tell her they left the holes.”" },
      { t: 'set', fx: { stat: { 'dani.trust': 1 } } },
      { t: 'if', cond: "s['dani.trust'] > 10", then: [ { t: 'set', fx: { setStat: { 'dani.trust': 10 } } } ] }
    ] },
    { t: 'p', text: "She carried the binder back to the office with the new line in it, a Mahler and a Kincaid in her capitals, and turned the key on it." },
  ],
  next: 'cut_bernie'
});
