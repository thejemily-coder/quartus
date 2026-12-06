// S3E04 bank_saturday — "A Book From 1987". Group D (Opus). heat 0. No clock on the card (tip time unverified).
// e4m9_opener: bankOpener ('roof'|'owed'|'book'); Drew grades each. No meter on the opener.
// calls.count +2 here: Friday's #19 (11:30 PM, eight; written only in sunday_like's retrospect) and Saturday's #20 (near midnight,
// six), per the A-group seam ("two there"). One sentence states Saturday's call; no Caroline speech is quoted.
// Real world, verified facts only: at Illinois; IU back from thirteen down; tied at seventy at the line late; lost at the horn,
// 72-70. No player, coach, arena, tip time. "Bad Romance" titled once, no lyric. The Fort Wayne man (pledged fall 1962) is unnamed.
// Nobody on the Lambda side says "June," "JRD" or "note." Wes dials as a pledge and says so. Running total $4,905. No weather.
PART('bank_saturday', {
  title: "A Book From 1987",
  location: "The Lambda Nu house · the dining room, then the front room",
  time: 'Sat Jan 30, 2010',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The house owed six thousand four hundred and ten dollars, and it owed it tomorrow." },
    { t: 'p', text: "Drew Lindquist had written the number on a sheet of poster board in black marker and propped it against the sideboard, where the dining room could not help seeing it, and under it, smaller, in red: *SUNDAY.* Then he had sat down at the head of the table with a 1987 alumni directory whose spine had given up years ago, a yellow legal pad, and a pencil he had sharpened twice with a knife." },
    { t: 'p', text: "The legal pad was everyone who had been telephoned for money in this decade. It was a long list. Most of it was crossed out, and beside some of the crossings Drew had written a word: *dead,* or *Arizona,* or once, underlined, *hung up on Colin.*" },
    { t: 'p', text: "Wes came in by the kitchen door with his coat still on. Tack was in the doorway between the kitchen and the dining room, leaning on the frame with a cup of coffee and his UK cap on backward, which meant business." },
    { t: 'p', text: "“I can stuff envelopes,” Wes said. “In the kitchen.”" },
    { t: 'p', text: "Tack looked at him over the coffee." },
    { t: 'p', text: "“Abeyance don’t cover dialin’, Catcher. Sit.”" },
    { t: 'p', text: "So he sat. There were eleven of them round the table and one who was not of them, every man with his own cell phone and a page torn out of the directory. Colin had the far end, in the tweed, a stack of certified-mail envelopes at his elbow. Sully was on Wes’s left with his phone already at his ear and his other hand flat on the table, as if holding it down. Teo had the clipboard, with columns ruled for CALLED, PLEDGED, and MAILED. Brick was at the corner by the window and did not say anything to anybody." },
    { t: 'p', text: "The one who was not of them was Lincoln, at the sideboard, with a laptop and a spreadsheet that turned green when a number came in." },
    { t: 'p', text: "“I am not a member,” he had said, at the door. “I am a contractor. My fee is rice.”" },
    { t: 'p', text: "“How much rice?” Drew had said." },
    { t: 'p', text: "“Net thirty.”" },
    { t: 'p', text: "Somebody’s phone, at the window end, had been on hold with a law office in Evansville for twenty minutes. The law office had chosen to play “Bad Romance” to its callers, on a loop, from a speaker that made it sound as if it were being performed in a mailbox. Nobody could explain this. The phone was set face up on the table with the speaker on so its owner could hear when a human came back, and Strand had put down his pen and was conducting it, with both hands, with great tenderness, to the end of each chorus, while the table dialed round him." },
    { t: 'p', text: "Drew tore Wes a page out of the M’s." },
    { t: 'p', text: "“You know how to do this?”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Good. People who know how are worse. Open however you want. I’ll grade it.”" },
    { t: 'choice', id: 'e4m9_opener', style: 'dialogue', prompt: "*A man who graduated before you were born picks up in Muncie. Drew has the pencil up.*", options: [
      { tag: 'Plain', text: "“Sir, I’m a pledge at your chapter and I’m calling about the roof.”",
        fx: { flag: { bankOpener: 'roof' } },
        blocks: [
          { t: 'p', text: "“Sir, I’m a pledge at your chapter and I’m calling about the roof.”" },
          { t: 'p', text: "There was a pause in Muncie. “What’s wrong with the roof?”" },
          { t: 'p', text: "Wes looked up at the dining-room ceiling, where a brown map of Indiana had been spreading out from the light fixture since about Thanksgiving. “Most of it, sir.”" },
          { t: 'p', text: "The man laughed, and gave twenty-five dollars, and asked whether the radiators still knocked. Drew wrote on the pad. *Roof. Honest. B-plus. Roofs are always honest.*" }
        ] },
      { tag: 'Bold', text: "“Sir, do you remember what you owed the house in 1987?”",
        fx: { flag: { bankOpener: 'owed' } },
        blocks: [
          { t: 'p', text: "“Sir, do you remember what you owed the house in 1987?”" },
          { t: 'p', text: "Muncie was quiet for a long time. Then it said, “Who told you that?” and then, before Wes could answer, “Forty dollars. It was forty dollars. I’ve thought about it for twenty-three years.” He gave forty, and then, on reflection, interest." },
          { t: 'p', text: "Drew wrote on the pad. *Owed. A mugging. A-minus. Never do it again.*" }
        ] },
      { tag: 'Odd', text: "“Sir, I’ve got your name in a book.”",
        fx: { flag: { bankOpener: 'book' } },
        blocks: [
          { t: 'p', text: "“Sir, I’ve got your name in a book.”" },
          { t: 'p', text: "“What kind of book?” said Muncie, in the voice of a man reaching for a lawyer." },
          { t: 'p', text: "“A directory, sir. From 1987. The spine’s broken.”" },
          { t: 'p', text: "“Oh, *that* book.” Relief came down the line like warm air. He gave twenty dollars and asked to be taken out of the next one. Drew wrote on the pad. *Book. Sounds like a subpoena. C. Got paid anyway.*" }
        ] }
    ] },
    { t: 'p', text: "He did two more. Each time he said who he was first, the same way: a pledge, at their chapter, in a house that could not initiate him this term. It seemed to him a man was owed that before he was asked for money. One woman said, “Well, that’s honest,” and gave thirty dollars." },
    { t: 'p', text: "His fourth call was Fort Wayne." },
    { t: 'p', text: "The man had pledged in the fall of 1962. He listened to the whole of it without interrupting: the house, the date, the number, the pledge in abeyance asking. When Wes had finished there was a silence on the line that was not a refusal. It was a man sitting down." },
    { t: 'p', text: "“Son, are the letters still up?”" },
    { t: 'p', text: "“Yes, sir. They were down for a week in November. They’re back.”" },
    { t: 'p', text: "“The N. Look at the N for me.”" },
    { t: 'p', text: "Wes got up. Drew raised the pencil and let him go. He went out through the front room and the front door onto the porch, and down two steps, and turned round with the phone at his ear and looked up at the letters over the door. Oak, dark with a lot of winters. He had walked under them since August." },
    { t: 'p', text: "“What am I looking for?”" },
    { t: 'p', text: "“It leans. About a degree. I carved it. I was the only one with a steady hand and I’d had two beers.”" },
    { t: 'p', text: "Wes looked. He had to step back to the walk to see it, and then he could not stop seeing it. The N leaned. Not much. About a degree, to the right, as if it were listening to something the other letters could not hear." },
    { t: 'p', text: "“It leans, sir.”" },
    { t: 'p', text: "There was a sound in Fort Wayne that might have been a laugh or might have been something else. “Well,” the man said. “Good.” He gave fifty dollars. Then he said, “You telephone me when there’s a class to initiate. I’d like to know who’s under it.”" },
    { t: 'p', text: "“Yes, sir.”" },
    { t: 'p', text: "He stood on the walk a while after, looking at it. Then he went back in." },
    { t: 'card', kind: 'location', text: "The front room" },
    { t: 'p', text: "In the front room the television had the game on, at Illinois, and the sound up, and for most of the afternoon nobody had watched it, because there was work. Then IU had been down thirteen, and nobody had watched that either, because there was no point. Then the thirteen had started to come off a basket at a time, and men had drifted in from the dining room with their phones still at their ears, saying “Yes, sir” to Naples and Terre Haute with their eyes on the screen." },
    { t: 'p', text: "Late, at the line, it was tied at seventy." },
    { t: 'p', text: "The dining room stopped dialing. Somebody in Arizona was left talking to a table. Sully stood up on a chair. Teo did not write anything down, which for Teo was prayer." },
    { t: 'p', text: "There were seconds left. Illinois had the ball. Wes had been on a field enough times to know the shape of what came next before it came, the way you know a pitch is wrong as it leaves the hand: an inbound, a drive, a shot going up with the clock going down." },
    { t: 'p', text: "It went in at the horn." },
    { t: 'p', text: "Seventy-two, seventy." },
    { t: 'p', text: "Nobody said anything. That was the thing about it. A house of men who could not be stopped from talking about anything, about a roof or a war or the cheapest beer in the county, and for four seconds nobody in it said a word. Sully got down off the chair as if it had been taken out from under him slowly. Strand let his hands fall." },
    { t: 'p', text: "Drew was the first to move. He did not look at the television. He looked at the poster board." },
    { t: 'p', text: "“Phones,” he said." },
    { t: 'p', text: "Nobody could talk about it, so they talked to alumni instead. It turned out the alumni had seen it too, in Carmel and Tucson and a car outside Lafayette, and gave money in a kind of grief." },
    { t: 'p', text: "At the end of the day Lincoln turned the laptop round so the table could see. The number at the bottom of the green column was $4,905." },
    { t: 'p', text: "Drew looked at it, and at the poster board, and did the subtraction in his head where everybody could see him do it." },
    { t: 'p', text: "“Tomorrow,” he said." },
    { t: 'p', text: "The desk rang near midnight, six minutes, and the first thing he filed with it was four seconds of a house gone quiet all at once." },
    { t: 'set', fx: { stat: { 'calls.count': 2 }, log: "A phone bank. The N leans." } }
  ],
  next: 'bank_sunday'
});
