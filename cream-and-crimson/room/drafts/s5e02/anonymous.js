// S5E02 anonymous — "Anonymous" — Wed May 26 – Thu May 27, Carmel and the Noblesville site. Phone scene. pov wes. Heat 0.
// Wed: Facebook's simpler-controls news (Nora locked her albums in April; Jim: "A man tells you it's simpler, count your fingers.").
// Wed 7:20 PM WHITNEY's first summer text (capitals, full stops, "sugar"); m10 s5e02m10_whitney; her reply on every road, a minute
// after his: "A boy with a job. How organized." (her S4E09 line turned). Not inside a partner beat; no plan; the wink undecoded.
// Wed 9:05 PM, the family Dell: Formspring (Kelsey made the page in March; he answered three in April; the inbox is private until answered).
// Q: *do u even feel bad about what u did to kelsey arnett* (anonymous; NOT Kelsey; someone loyal; never identified). He types a true
// answer and does not post it. c6 s5e02c6_formspring ★ block / delete / ignore; greyed: post the answer. s5FsChoice. Exposure +1 on ignore.
// Thu 4:10 PM, a 219 number: Dani on the restaurant's wall phone; "You drank the coffee. You get one phone call." m11 s5e02m11_dani.
// Thu 6:30 PM LINCOLN: the envelope photo, East Tenth Street, Bloomington; INSTALLMENT 4; "Flat." / "Flat."
// NEVER: Kelsey as asker; a guess at the asker; a public answer; contact with Kelsey/Lindsay/Bree/A-D-Tau; Whitney plan; Dani told the
// porch; Naveen. Flags s5FsChoice, s5FsQuestion, s5WhitneyTexts 1, s5e2Whitney, s5DaniCall, s5e2Dani, s5LincolnAddress.
// fx whitney.interest +1; dani.bond +1; wes.exposure +1 (ignore only; cap 30).
PART('anonymous', {
  title: "Anonymous",
  location: "Carmel · the Kincaid house; the Noblesville site",
  time: 'Wed May 26, 2010 · 6:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The little television on the kitchen counter had the news on with the sound low, and the news was Facebook. The man who had made it had stood up in California that afternoon and said that they had missed the mark, and that the fifty settings, the hundred and seventy options, the page of switches nobody had ever found the bottom of, were going to become a few. A simpler way. One page." },
    { t: 'p', text: "Nora, at the table with a bowl of cereal at twenty to seven in the evening, did not look up from the D40’s little screen." },
    { t: 'p', text: "“I locked my albums in April,” she said. “I did it in ten minutes with a pencil. I don’t need a press conference.”" },
    { t: 'p', text: "Their father was at the end of the table with the paper, which was that morning’s and had none of this in it, reading it anyway. He looked at the television over his glasses for the length of one sentence from California." },
    { t: 'p', text: "“A man tells you it’s simpler,” he said, and went back to the paper, “count your fingers.”" },
    { t: 'p', text: "Wes was at the counter eating chili out of the pot with a spoon, which was against every law of the house and which his mother had not seen. He had been on wire since Monday. He was too tired to be anything but happy, and he was." },
    { t: 'card', kind: 'time', text: "Wed 7:20 PM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Whitney Blanton', items: [
      { from: 'Whitney Blanton', text: "Louisville is nine hundred degrees and Mama has found religion in a tennis instructor. Tell me something boring from Indiana, sugar. I know you have it.", time: 'Wed 7:20 PM' }
    ] },
    { t: 'p', text: "He read it twice on the back step. Capitals; full stops; the whole sentence put on like a dress. The last thing he had had from Whitney Blanton was *Have a good summer, Wes,* and a pair of sunglasses tipped down one inch on North Jordan, and a wink with something folded inside it that he had not been able to unfold. This did not unfold it either. It was not meant to. It was a girl in a hot city with nothing to do, poking a stick through a fence to see what came out." },
    { t: 'choice', id: 's5e02m10_whitney', style: 'phone', app: 'sms', thread: 'Whitney Blanton', prompt: "*Tell me something boring from Indiana, sugar.*", options: [
      { tag: 'Boring', text: "I scraped concrete off a board for a week.", sms: "I scraped concrete off a board for a week.", time: 'Wed 7:24 PM',
        fx: { flag: { s5e2Whitney: 'concrete', s5WhitneyTexts: 1 }, log: "Wed May 26. Whitney texted from Louisville for something boring from Indiana. I told her I scraped concrete off a board for a week." },
        blocks: [
          { t: 'p', text: "It was the most boring true thing he had. He sent it as it was." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Whitney Blanton', items: [
            { from: 'Whitney Blanton', text: "A boy with a job. How organized.", time: 'Wed 7:25 PM' }
          ] }
        ] },
      { tag: 'Push back', text: "Define boring.", sms: "Define boring.", time: 'Wed 7:24 PM',
        fx: { flag: { s5e2Whitney: 'define', s5WhitneyTexts: 1 }, log: "Wed May 26. Whitney texted from Louisville for something boring from Indiana. I asked her to define boring." },
        blocks: [
          { t: 'p', text: "Two words. Let her do the work; she liked doing the work. Then, because two words from a man with his hands looked like a sulk, he sent a third line after them." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Whitney Blanton', items: [
            { from: 'wes', text: "I tie steel for a living now. Since Monday.", time: 'Wed 7:24 PM' },
            { from: 'Whitney Blanton', text: "A boy with a job. How organized.", time: 'Wed 7:25 PM' }
          ] },
          { t: 'p', text: "She had defined it." }
        ] },
      { tag: 'Later', text: "Answer it in the morning.", noSend: true,
        fx: { flag: { s5e2Whitney: 'morning', s5WhitneyTexts: 1 }, log: "Wed May 26. Whitney texted from Louisville for something boring from Indiana. I let it sit and answered in the morning: Carmel's quiet, I'm not." },
        blocks: [
          { t: 'p', text: "He put the phone face down on the step. Whitney Blanton liked to be the one who made people wait. It would do her no harm to sit on the other side of it for a night. He found he was grinning about that, alone, and did not examine it." }
        ] }
    ] },
    { t: 'if', cond: "(s['whitney.interest'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'whitney.interest': 1 } } } ] },
    { t: 'if', cond: "chose('s5e02m10_whitney', 0) || chose('s5e02m10_whitney', 1)", then: [
      { t: 'p', text: "Her own line, from April, turned over and handed back. *A boy with an exit.* She knew she was doing it; that was the point of doing it. Nothing came after. He waited a minute to see whether anything would, and nothing did, and that was the whole of the conversation, and he understood it had gone exactly the length she had meant it to." }
    ] },
    { t: 'card', kind: 'time', text: "Wed 9:05 PM, the den" },
    { t: 'p', text: "The family Dell lived on their grandfather’s desk in the den, under a lamp with a green glass shade. Wes sat down at it to look up a rebar tie he had been told the name of at lunch and could not picture." },
    { t: 'p', text: "There was an email in his IU account, under three from the Bursar and one from the Dean of Students’ office he had not opened since the eighth. It was from Formspring. *You have a new question.*" },
    { t: 'p', text: "Kelsey had made the page in March, laughing, typing his name in, because everybody had one and it was funny that he didn’t. He had never once looked at it on purpose. In April it had found him three times anyway, and he had answered all three, with his name over each, for anyone to read. He had not been asked anything since. He had thought the page had died the way those things died, of being unvisited." },
    { t: 'p', text: "He clicked. The page came up slow, top to bottom, blue." },
    { t: 'phone', app: 'news', owner: 'wes', thread: 'formspring.me/weskincaid', items: [
      { from: 'anonymous', text: "do u even feel bad about what u did to kelsey arnett", time: 'Wed 8:51 PM' }
    ] },
    { t: 'p', text: "No capitals. No question mark. Her whole name, first and last, the way a stranger types it, or the way somebody types it who wants you to hear the whole name, as if it were being read out in a room." },
    { t: 'p', text: "It went into him low and to the left, where things like that went." },
    { t: 'p', text: "The knuckle, first. It was always the knuckle first: the sunk fifth one on his right hand, which he looked at now, on the mouse. Then a Monday morning in April on the steps of the Education building with his voice up, loud enough that people on the walk below had slowed down, and Kelsey’s face, and the word he had used for himself afterward, and the word she had used for him, which was worse because it was accurate." },
    { t: 'p', text: "Yes. He felt bad. He felt it at red lights. He had felt it on a pile behind a trailer with a cat’s paw in his hand at about two in the afternoon on Wednesday for no reason at all. He had felt it on a step at dawn not three weeks ago in the middle of the best hour of his life, for about a second, and had let it be there, because it was true and it was his." },
    { t: 'p', text: "That was the thing. It was his. It was not the asker’s to have." },
    { t: 'p', text: "It was not Kelsey. He knew that the way he knew his own handwriting. Kelsey had not said one word to him since the middle of April. She had blocked him in every place a person could be blocked and then, by every account that reached him, which was almost none, gone home to Franklin and got on with her life, the way she did everything, all the way. And Kelsey did not type like this; Kelsey typed with three exclamation points and a heart. This was somebody else. This was somebody who loved her and had a laptop and a free evening, defending a friend in the only way that was available to them at nine o’clock at night in May, which was to throw something at him from behind a wall." },
    { t: 'p', text: "He would never know who. He found that he did not want to. He did not let himself start the list." },
    { t: 'p', text: "He clicked into the answer box. He typed." },
    { t: 'p', text: "*Yes. Every day.*" },
    { t: 'p', text: "*I lied to her once and I yelled at her once and either one would have been enough.*" },
    { t: 'p', text: "*She was right to end it. She didn’t do anything wrong.*" },
    { t: 'p', text: "*That’s the whole answer and it isn’t for you.*" },
    { t: 'p', text: "He read it. It was true. Every word of it was true, and the cursor sat blinking after the last word, and the button under it said *Answer*, and he did not touch it." },
    { t: 'p', text: "Because the last line was the only one that was for anybody, and it was the one that made the rest of it a performance. And because the first three were Kelsey’s, not his to hand out on a website to someone who would screenshot them by ten. He had answered three of these in April, true each time. He knew exactly what answering did. It put your name on the thing, forever, in public, and gave the person behind the wall something to hold up." },
    { t: 'p', text: "He selected the four lines and deleted them. The box went white." },
    { t: 'choice', id: 's5e02c6_formspring', style: 'action', prompt: "*do u even feel bad about what u did to kelsey arnett*", options: [
      { tag: 'Block', text: "Go into Settings. Turn off anonymous questions.",
        fx: { flag: { s5FsChoice: 'block', s5FsQuestion: true }, log: "Wed May 26. An anonymous Formspring question asked if I even feel bad about what I did to Kelsey. I didn't answer it. I turned off anonymous questions." },
        blocks: [
          { t: 'p', text: "Settings was a link at the top in small gray type, where it would be. There was a page of it, and near the bottom of the page a line: *Allow questions from anonymous users.* A box beside it, checked, since March." },
          { t: 'p', text: "He unchecked it. He clicked *Save*. The page thought about it, and the Dell thought about it louder, and then a green bar came up across the top that said *Your settings have been saved.*" },
          { t: 'p', text: "The page would stay. The three April answers would stay, with his name over them. Anybody who wanted to ask him anything could still ask, as long as they were willing to sign it. He did not think anybody would. That was rather the point." },
          { t: 'p', text: "The question sat in the inbox, unanswered, where only he could see it. He left it there. It was not going anywhere and neither, apparently, was he." }
        ] },
      { tag: 'Delete', text: "Delete the page. All of it.",
        fx: { flag: { s5FsChoice: 'delete', s5FsQuestion: true }, log: "Wed May 26. An anonymous Formspring question asked if I even feel bad about what I did to Kelsey. I didn't answer it. I deleted the page, the April answers with it." },
        blocks: [
          { t: 'p', text: "It took some finding. The people who made these things did not want them deleted, and had put the door at the bottom of the bottom page in the smallest type they had. *Delete my account.*" },
          { t: 'p', text: "He clicked it. A box came up in the middle of the screen." },
          { t: 'p', text: "*Are you sure? This will permanently delete your profile, your questions and all of your answers. This cannot be undone.*" },
          { t: 'p', text: "All of your answers. The three from April, true, with his name over them: the one about February, the one about whether she was lying, the one about whether he yelled. They would go too. He sat with that for a second. It was not nothing, to take back three true things. But they had done what they were going to do. Nobody needed to find them in September." },
          { t: 'p', text: "He was sure. He clicked it. The page went white and then came back as the Formspring front page, cheerful, orange, asking him if he would like to sign up." }
        ] },
      { tag: 'Ignore', text: "Leave it in the inbox. Shut the laptop.",
        fx: { flag: { s5FsChoice: 'ignore', s5FsQuestion: true }, log: "Wed May 26. An anonymous Formspring question asked if I even feel bad about what I did to Kelsey. I didn't answer it and didn't do anything about it. I shut the laptop." },
        blocks: [
          { t: 'p', text: "He did nothing. That was a thing a person could do. He left the question exactly where it was, in an inbox only he could see, unanswered, with the white box under it empty and the cursor still going in it like a pulse." },
          { t: 'p', text: "Then he logged out of everything, because it was the family Dell and Teddy used it for box scores, and he closed the lid. The lid was the kind that had to be pushed the last inch. He pushed it. The fan inside went on running for a while in the dark under the green lamp, working on something, and then it stopped." },
          { t: 'p', text: "The page was still out there. The door on it was still open. He knew that, and left it open, and went to bed." }
        ] },
      { tag: 'Answer', text: "Post the answer he typed.", cond: 'false', lockedHint: "He had answered three in April. He knew what answering did." }
    ] },
    { t: 'if', cond: "f.s5FsChoice === 'ignore' && (s['wes.exposure'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'wes.exposure': 1 } } } ] },
    { t: 'p', text: "He did not tell anybody. There was nobody it would have helped to tell, and two or three people it would have hurt, and one of them was a girl in Franklin who did not know the question existed and would not have wanted it asked." },
    { t: 'if', cond: "chose('s5e02m10_whitney', 2)", then: [
      { t: 'card', kind: 'time', text: "Thu 6:12 AM" },
      { t: 'p', text: "In the Accord, in the drive, with the engine running and the coffee going cold in the cupholder, he picked up Whitney’s text where he had left it and answered it." },
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'Whitney Blanton', items: [
        { from: 'wes', text: "Carmel’s quiet. I’m not. Leaving for a job site.", time: 'Thu 6:12 AM' },
        { from: 'Whitney Blanton', text: "A boy with a job. How organized.", time: 'Thu 6:13 AM' }
      ] },
      { t: 'p', text: "A minute flat, at six in the morning, in Louisville. Her own line, from April, turned over and handed back: *a boy with an exit.* Nothing came after it. He understood that the conversation had gone exactly the length she had meant it to, and he backed out of the drive." }
    ] },
    { t: 'card', kind: 'time', text: "Thu 4:10 PM, the site" },
    { t: 'p', text: "The phone went in his back pocket at ten after four while he was down in the mat with the nips, and it was a number he did not know, a 219, which was the Region, which was one person." },
    { t: 'phone', app: 'call', owner: 'wes', thread: '(219) 555-0183', items: [
      { from: '(219) 555-0183', text: "(219) 555-0183 · incoming call", time: 'Thu 4:10 PM' }
    ] },
    { t: 'p', text: "Behind her there was a fryer, and a man shouting a number, and a door opening onto traffic on Broadway. She was calling from the wall phone by the kitchen of the place she was working all summer, because the wall phone was free and the Razr was rationed like gasoline. He could smell oregano. He could not possibly smell oregano. He could smell oregano." },
    { t: 'p', text: "“You drank the coffee,” Dani said. “You get one phone call. This is it.”" },
    { t: 'p', text: "He had. The Thursday of finals week she had pushed a paper cup one inch across the Briscoe desk with two fingers, a good one, made the way he took it, which he had never told her, and he had drunk it there, at the counter, standing up, while she went back to her binder and did not look up." },
    { t: 'p', text: "“I’m on a double,” she said. “The owner’s got me on the register ’cause I do change in my head and the other girl does it on her fingers, slow, like a prayer. So I got four minutes. How you doin’, Carmel. Real answer.”" },
    { t: 'choice', id: 's5e02m11_dani', style: 'dialogue', prompt: "*“Real answer.”*", options: [
      { tag: 'Report', text: "“I’ve got a job and a sunburn.”",
        fx: { flag: { s5e2Dani: 'job', s5DaniCall: true }, log: "Thu May 27. Dani called from the restaurant's wall phone in Merrillville: one free phone call. I told her I've got a job and a sunburn." },
        blocks: [
          { t: 'p', text: "“I’ve got a job and a sunburn.”" },
          { t: 'p', text: "“That’s two things. I asked for one. I’ll allow it.” Somebody yelled; she yelled back, away from the phone, *Two minutes, Ronnie, it’s family.* “Where’s the sunburn.”" },
          { t: 'p', text: "“Back of my neck. One line.”" },
          { t: 'p', text: "“Collar. Rookie.”" }
        ] },
      { tag: 'Better', text: "“Better than Friday. Still.”",
        fx: { flag: { s5e2Dani: 'better', s5DaniCall: true }, log: "Thu May 27. Dani called from the restaurant's wall phone in Merrillville: one free phone call. I told her better than Friday, still." },
        blocks: [
          { t: 'p', text: "“Better than Friday,” he said. “Still.”" },
          { t: 'p', text: "There was a pause in Merrillville. She had had *better than friday* from him by text two weeks ago, a dime’s worth, and had not asked then what Friday had been, and she heard now that it had held." },
          { t: 'p', text: "“Still,” she said. “Okay. Still’s good. Still’s a lot of days in a row.”" }
        ] },
      { tag: 'Challenge', text: "“Ask me a real one.”",
        fx: { flag: { s5e2Dani: 'real', s5DaniCall: true }, log: "Thu May 27. Dani called from the restaurant's wall phone in Merrillville: one free phone call. I told her to ask me a real one. She asked if I was eating." },
        blocks: [
          { t: 'p', text: "“That was a real one,” he said. “Ask me a real one.”" },
          { t: 'p', text: "“Fine.” He heard her decide, and decide against the first thing, and pick the second. “You eatin’?”" },
          { t: 'p', text: "“Chili. Out of the pot.”" },
          { t: 'p', text: "“Your ma know?”" },
          { t: 'p', text: "“No.”" },
          { t: 'p', text: "“Good,” said Dani. “That’s the realest thing you said all spring.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['dani.bond'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'dani.bond': 1 } } } ] },
    { t: 'p', text: "She could hear the job in him. She said so. “You sound like a guy who carries stuff. Good. Carry stuff.”" },
    { t: 'p', text: "She did not ask him about anything on Jordan Avenue, or anybody on it, and he did not offer. If she had asked he would not have lied to her; he had decided that a long time ago, on a loading dock. She did not ask." },
    { t: 'p', text: "“Gotta go,” she said. “Ronnie’s got a ticket in his teeth. Make it worth a dime, Carmel.”" },
    { t: 'p', text: "It had been free. She said it anyway. The line went, and the fryer with it, and he was back in a mat of steel in Noblesville with the sun on the back of his neck in one line, grinning at a number he would never be able to call back." },
    { t: 'card', kind: 'time', text: "Thu 6:30 PM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Lincoln', items: [
      { from: 'Lincoln', text: "*[Photo]*", time: 'Thu 6:30 PM' },
      { from: 'Lincoln', text: "INSTALLMENT 4. NOTICE OF INTENT TO POST, 6/1. THE FOOTNOTE IS ENCLOSED. THE SUNDAY SCHEDULE STANDS.", time: 'Thu 6:30 PM' }
    ] },
    { t: 'p', text: "The photograph had been taken with the good Nikon and emailed by Lincoln to his own phone and forwarded, which accounted for its arriving at an hour that was exactly the hour on the card. It was an envelope on a desk. A plain white business envelope, stamped, squared to the desk’s edge with a ruler; Wes could see the ruler. It was addressed in block capitals copied, letter for letter, from Jim’s own, the ones on the receipt card in *Vol. 1.*: ***DR. J. R. KINCAID.*** Their street. Carmel. The zip." },
    { t: 'p', text: "And in the corner, smaller, the return address. ***L. ZHOU. EAST TENTH STREET. BLOOMINGTON, IN.***" },
    { t: 'set', fx: { flag: { s5LincolnAddress: true } } },
    { t: 'p', text: "So that was where *elsewhere* was. Not Chicago, where Lincoln had gone for two weeks to a family friend and come back from without comment; Bloomington, in the summer, in a sublet on East Tenth with a desk and a ruler, in a town that had emptied out around him, keeping his books. Wes looked at the envelope a long time. Lincoln had copied his father’s capitals. Of course he had." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Lincoln', items: [
      { from: 'wes', text: "Flat.", time: 'Thu 6:33 PM' },
      { from: 'Lincoln', text: "Flat.", time: 'Thu 6:33 PM' }
    ] },
    { t: 'p', text: "He put the phone in his shirt pocket. It was a quarter to seven and still bright, and the Hendersons’ sprinkler had five hours yet before it came on." }
  ],
  next: 'not_exactly_nothing'
});
