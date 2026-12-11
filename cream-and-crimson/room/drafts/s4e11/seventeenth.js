// S4E11 seventeenth — "In Order" — SET PIECE — the IUPD interview. Briscoe 4N-12; the desk; the IUPD station on Seventeenth.
// Mon Apr 26, 8:50 AM–12:05 PM. Wes; Isaiah; Dani (no lines); the detective† (unnamed; reading glasses on a cord); Tack (on m2 yes).
// Isaiah works it out from the tie and the card: "Give him the fact. And then stop talkin'. You narrate when you're scared." (NOT "Don't
// narrate": that bit is tuesday_notice's). Simone named in his line only. Sully 73 by text (5:15). Dani: one look, no word (daiLook).
// The detective: recorder named aloud; "You're not under arrest." October first, briefly (Oct 8; the Dean's tomorrow).
// c3 s4e11c3_truth (order | hit | cole): the truth on all, EXACT TO S1E09 stairs_b (canon): Cole Mahler walked up by Hutch and Pratt;
// Strickland's hand on his neck; "Bow to the man, Mahler."; Wes in the doorway took the Hamilton off and pocketed it (aired: "It is
// off."); one straight right to the nose; three stairs; the spindle; a tooth opened his middle knuckle; he came down two stairs meaning a
// second; he was stopped (Calloway's statement covers by whom); Calloway drove Strickland; 1:13 AM. The prepared sentence.
// c4 s4e11c4_stairs (names | hospital): THREE names, Caroline's last (matches correct.js): Cole Mahler, Jimmy Calloway, Caroline
// Whitlock. The pad is not written on; "That matches a statement I took Thursday. Mr. Calloway came in on his own."
// April 2008: ONE sentence (a juvenile matter, Hamilton County, sealed). "signed in March for an event in November."
// Outside: Isaiah waiting (Q: "Isaiah waits"); Tack in the Ranger on m2 yes ("Straight." one line). Noon: Ellen, first ring, "All of
// what he asked?" Ballot into the blue box outside the station (item.js pays it).
// NEVER: Caroline's name by Wes before asked; a lawyer; provocation argued as defense; the detective tipping an outcome; Strickland's
// father; the sealed matter's detail; Dani speaking; "the Library"; Zeta's hearing outcome.
// Flags: iupdInterview, jimmyStatement, sealedSaid, ballotMailed, daniLook, s4e11Truth, s4e11Stairs.
// Stats: wes.exposure +2 (clamped 25 -> 21); isaiah.bond +1 (14).
PART('seventeenth', {
  title: "In Order",
  location: "IUPD · the station on Seventeenth Street",
  time: 'Mon Apr 26, 2010 · 8:50 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "73.", time: 'Mon 5:15 AM' },
      { from: 'wes', text: "73.", time: 'Mon 5:16 AM' }
    ] },
    { t: 'p', text: "He had been awake for that one, too. He had been awake for most things since about four." },
    { t: 'p', text: "At ten to nine Isaiah was on the edge of the bottom bunk, tying his shoes for a nine-oh-five he was going to be late to, double knots, the way he tied them before film. He finished the left one. He looked up at the gray tie, which Wes was knotting in the mirror on the closet door for the third time. He looked at the white card propped against the lamp on Wes’s desk, face up, where it had been since last night: *re: Oct.* and under it, in Wes’s pen, *4/26 · 10 AM.*" },
    { t: 'p', text: "He had not been one of the people told. Wes had not decided that. Isaiah had just been at the SRSC, and then asleep. He worked it out now from a tie and a card in about as long as it took to tie the right shoe." },
    { t: 'p', text: "“Give him the fact,” Isaiah said." },
    { t: 'p', text: "Wes looked at him in the mirror." },
    { t: 'p', text: "“And then stop talkin’. You narrate when you’re scared.” He stood up and got his bag on his shoulder. “You did it to Coach in January. Coach asked you what time it was and you told him about your whole morning.”" },
    { t: 'p', text: "“It was a long morning.”" },
    { t: 'p', text: "“It was eleven-fifteen. That’s the whole answer.” At the door he stopped with his hand on the frame. “Banneker’s tonight. Simone’s drivin’. She honks at five-thirty whether a man’s ready or not. Come if you ain’t in jail.”" },
    { t: 'p', text: "The door shut. Wes got the knot right on the fourth try, and put the card in his shirt pocket, and went down." },
    { t: 'p', text: "Dani was on the desk. She had the nine-to-one on Mondays. She had handed him that card across this same counter two weeks ago and told him not to make that face. She looked up as he came off the stairs. She looked at the tie. She looked at the clock over the mailboxes, which said four minutes past nine. Then she looked back down at her binder and turned a page." },
    { t: 'set', fx: { flag: { daniLook: true } } },
    { t: 'p', text: "She did not say anything. He did not stop. That was the whole of it, and he carried it out the front doors with him like something handed over a counter." },
    { t: 'card', kind: 'time', text: "9:52 AM · SEVENTEENTH STREET" },
    { t: 'p', text: "The station was a low tan building set back from Seventeenth, with a flagpole and a strip of mulch and a row of bicycles chained along the side. It looked like a branch library that had been told to stand up straight." },
    { t: 'if', cond: "f.tackTruck === true", then: [
      { t: 'p', text: "Tack’s Ranger was in the far corner of the lot, nose out, the way he parked everywhere. He had a geology text open against the steering wheel and his cap low. He did not look up. He turned a page." }
    ], else: [
      { t: 'p', text: "He had walked it, fifteen minutes up Jordan and along Seventeenth in a tie, and he had had the fifteen minutes, and they had not helped as much as he had expected. The lot had nobody in it that he knew." }
    ] },
    { t: 'p', text: "Inside there was a lobby with a rack of bicycle-registration forms and a paper visitor’s log on a clipboard. He wrote his name in it and the time, 9:54, and the purpose, and stood looking at the word he had written for purpose, which was *interview,* until a door opened." },
    { t: 'p', text: "The detective was in his fifties, in a tan sport coat, with reading glasses hung on a cord around his neck and a legal pad under one arm. He said his name at the door and shook hands, and the name went in one ear and out the other, as the name on the card had. He took Wes down a short hall to a small room with a table, three chairs, a box of tissues nobody had touched, and a window onto the bicycles." },
    { t: 'p', text: "He set a small digital recorder on the table between them." },
    { t: 'p', text: "“I’d like to turn this on. Is that all right with you.”" },
    { t: 'p', text: "“Yes, sir.”" },
    { t: 'p', text: "He turned it on and said the date and the time and both their names into it, in a flat clear voice, as if reading them off the side of a box. Then he squared the legal pad to the edge of the table with two fingers, though it was square already, and put the glasses on." },
    { t: 'p', text: "“You’re not under arrest. You can stop when you want. You can get up and walk out that door and nobody’ll stand in it. You know that.”" },
    { t: 'p', text: "“Yes, sir.”" },
    { t: 'p', text: "“October first.”" },
    { t: 'p', text: "October was short. The eighth of October, the third-floor landing in Briscoe, a boy named Owen Renner on his side in a puddle of his own sick, and Wes on his knees beside him at a little after one in the morning, keeping him there. He had said all of it to an officer that night, and to a dean after, and there was nothing new in it. The detective said so himself." },
    { t: 'p', text: "“That file closed in the fall. The Dean’s office has their own hearing on it tomorrow, and that’s theirs, not mine. I’m asking so I’ve got you in order.” He wrote two lines. “Now. November. October, and a little after.”" },
    { t: 'p', text: "He took his pen off the pad and folded his hands on it and waited." },
    { t: 'p', text: "There were three ways to begin. Wes had tried all three on the ceiling between four and six. He was going to tell all of it on every one of them. Only the first sentence was his to choose." },
    { t: 'choice', id: 's4e11c3_truth', style: 'dialogue', prompt: "*Where it starts.*", options: [
      { tag: 'In order', text: "Start at the front door and go up the stairs, in order.",
        fx: { flag: { iupdInterview: true, s4e11Truth: 'order' }, log: "Mon Apr 26, IUPD. I told the detective the whole truth about the Zeta stairs, starting at the front door and going up, in order." },
        blocks: [
          { t: 'p', text: "“I went to Zeta Chi that night to get a friend out,” Wes said. “Brendan Sullivan. He’d been hurt, his knee, and he couldn’t walk. Some of my brothers were carrying him to the door. It was a little after one. When I came into the foyer there were three men taking a fourth up the main staircase.”" },
          { t: 'p', text: "The detective nodded once, which meant *go on,* and did not write." }
        ] },
      { tag: 'Lead with it', text: "“I hit him. Once. I’ll tell you why after, if you want it.”",
        fx: { flag: { iupdInterview: true, s4e11Truth: 'hit' }, log: "Mon Apr 26, IUPD. I told the detective the whole truth about the Zeta stairs. I started with the punch: once, and why after." },
        blocks: [
          { t: 'p', text: "“I hit him,” Wes said. “Once. In the face, with my right hand, on the main stairs at Zeta Chi, a little after one in the morning. He went down three stairs. I’ll tell you why after, if you want it.”" },
          { t: 'p', text: "The detective looked at him over the glasses for a second." },
          { t: 'p', text: "“I want it,” he said. “I want all of it. Start where you came in the door.”" }
        ] },
      { tag: 'Cole', text: "Start with what Strickland was doing to Cole Mahler.",
        fx: { flag: { iupdInterview: true, s4e11Truth: 'cole' }, log: "Mon Apr 26, IUPD. I told the detective the whole truth about the Zeta stairs. I started with what Strickland was doing to Cole Mahler." },
        blocks: [
          { t: 'p', text: "“Garrett Strickland had his hand on the back of a pledge’s neck,” Wes said. “Cole Mahler. Two other pledges had Cole by the arms, and they were taking him up the main stairs, and he wasn’t fighting. That’s what I walked in on. That’s where it starts for me.”" },
          { t: 'p', text: "“Where it starts for you.” The detective did not write it down. “All right. Back up to the door and come forward from there.”" }
        ] }
    ] },
    { t: 'set', fx: { flag: { iupdInterview: true } } },
    { t: 'if', cond: "(s['wes.exposure'] || 0) <= 23", then: [
      { t: 'set', fx: { stat: { 'wes.exposure': 2 } } }
    ], else: [
      { t: 'set', fx: { setStat: { 'wes.exposure': 25 } } }
    ] },
    { t: 'p', text: "So he gave it to him in order." },
    { t: 'p', text: "Cole Mahler in pledge khakis, with a lanyard hanging out of his pocket, his feet finding each stair half a second late. Two pledges, one on each arm: one he knew only as Hutch, one called Pratt. Strickland behind them with his hand flat on the back of Cole’s neck, steering, and saying something about remedial reading. Wes going up the stairs past all of them, one at a time, and turning round in the doorway at the top." },
    { t: 'p', text: "“I asked him to let go,” Wes said. “He didn’t.”" },
    { t: 'p', text: "Then the part he had decided at four o’clock that he would not leave out, because it was the worst part and it was true." },
    { t: 'p', text: "“I took my watch off. Before. I put it in my pocket.” He looked at the detective’s hands on the pad, not his face. “I knew what I was doing when I did that. I want that on there.”" },
    { t: 'p', text: "The detective looked at him for a moment. Then he picked up the pen and wrote one line, the first since October." },
    { t: 'p', text: "Then Strickland put Cole’s face down toward the edge of the stair, the way you push a dog’s nose at a mess, and said, *Bow to the man, Mahler.* And Wes hit him. Once. A straight right, downhill, out of the doorway. On the bridge of the nose. Strickland went back three stairs and his head hit a banister spindle, and the spindle broke. The middle knuckle of Wes’s right hand came open on a tooth. He had not felt it until later. It had healed. He held it up, the white line across the knuckle, and the detective looked at it and nodded and did not write that down either." },
    { t: 'p', text: "“I came down two stairs after him,” Wes said. “I was going to hit him again. When he looked up. I was stopped.”" },
    { t: 'p', text: "“Stopped by who.”" },
    { t: 'p', text: "“Somebody who was on the stairs.”" },
    { t: 'p', text: "The detective turned a page back on his pad, looked at something, and turned it forward again. “I’ve got that from another statement. Go on.”" },
    { t: 'p', text: "So he went on. He walked out of the house. Jimmy Calloway put Strickland in his car and drove him to the hospital. It was thirteen minutes past one. He knew the minute because he had looked at the watch when he put it back on, on the sidewalk, with his hand shaking so that he could not do the buckle." },
    { t: 'p', text: "Then he said the sentence. He had made it on the ceiling at a quarter to five, and taken it apart, and put it back together, and he meant every word of it." },
    { t: 'p', text: "“He was doing something he shouldn’t have been. That’s not why it’s all right. It isn’t all right. I’m telling you what order it happened in.”" },
    { t: 'p', text: "Then he stopped talking. Isaiah would have been proud of him. It was the hardest part." },
    { t: 'p', text: "The recorder’s little red light went on being red. Outside the window a girl was unlocking a bicycle, and failing, and trying the combination again." },
    { t: 'p', text: "“Who else was on those stairs?” the detective said. “Not the two holding him. Who saw it.”" },
    { t: 'choice', id: 's4e11c4_stairs', style: 'dialogue', options: [
      { tag: 'Names', text: "The three names, flat.",
        fx: { flag: { s4e11Stairs: 'names', jimmyStatement: true }, log: "Mon Apr 26, IUPD. He asked who else saw it. I gave him three names, flat: Cole Mahler, Jimmy Calloway, Caroline Whitlock." },
        blocks: [
          { t: 'p', text: "“Cole Mahler. He sat down on the stairs after. Jimmy Calloway, in the foyer. And Caroline Whitlock.”" },
          { t: 'p', text: "He said the last name exactly as he had said the other two. It cost him something to make it come out the same, and he made it." }
        ] },
      { tag: 'Her one thing', text: "The names, and: “She did one thing. She told Calloway to get him to a hospital.”",
        fx: { flag: { s4e11Stairs: 'hospital', jimmyStatement: true }, log: "Mon Apr 26, IUPD. He asked who else saw it. I gave him three names, and said the one thing Caroline did: she told Calloway to get him to a hospital." },
        blocks: [
          { t: 'p', text: "“Cole Mahler. He sat down on the stairs after. Jimmy Calloway, in the foyer. And Caroline Whitlock.” He made the last name come out the same as the other two. “She did one thing. She told Calloway to get him to a hospital.”" }
        ] }
    ] },
    { t: 'p', text: "The detective did not write any of the three names down." },
    { t: 'p', text: "That was how Wes found out. The pen stayed where it was. The man only turned the legal pad a quarter inch on the table, as if to straighten it against something." },
    { t: 'p', text: "“That matches a statement I took Thursday,” he said. “Mr. Calloway came in on his own. Nobody sent for him.”" },
    { t: 'if', cond: "f.s4e11Stairs === 'hospital'", then: [
      { t: 'p', text: "“He said that too. About the hospital. Nearly the same words.”" }
    ] },
    { t: 'p', text: "Jimmy Calloway, in a cardigan, with a book. On Saturday, behind a tent, standing at Strickland’s elbow while Strickland said *audible,* he had looked at the grass. Wes had read that as a man ashamed of the company he kept. It had been a man who had already done the thing, two days before, and was standing next to the person he had done it to, and saying nothing about it, because there was nothing left to say." },
    { t: 'p', text: "The detective took the glasses off and let them hang." },
    { t: 'p', text: "“Anything before this I ought to hear from you and not from somebody else?”" },
    { t: 'p', text: "There was one sentence, and he had known since Thursday the fifteenth that he would say it in this room." },
    { t: 'p', text: "“There’s a juvenile matter in Hamilton County, from when I was seventeen. It’s sealed. I’m telling you it exists.”" },
    { t: 'set', fx: { flag: { sealedSaid: true } } },
    { t: 'p', text: "The detective looked at him for a moment, without anything on his face." },
    { t: 'p', text: "“I can’t see that,” he said, “and I’m not asking you to open it. I’ll write down that you said so.”" },
    { t: 'p', text: "He put the glasses back on and wrote one line, short. Wes watched the pen go across. In two years that fact had been in a court and in a drawer and in his mother’s kitchen, and in a few rooms where he had said it at night to one person at a time. It had never once gone onto paper by his own mouth. It took about four seconds. Then the pen lifted and it was done, and the room was the same size it had been." },
    { t: 'p', text: "“What happens now,” Wes said." },
    { t: 'p', text: "“It goes across the street with both statements. You’ll get a letter, or you won’t. Either one can take a while.” He said the date and the time into the recorder again and turned it off. The red light went out." },
    { t: 'p', text: "He stood up. He did not shake hands this time. He went to the door and held it open, and as Wes came level with him he spoke again, mildly, looking out into the hall and not at him." },
    { t: 'p', text: "“Mr. Kincaid. The complainant signed this in March, for an event in November. I’ve been doing this a long time. I notice a thing like that.”" },
    { t: 'p', text: "That was all he said about Garrett Strickland. Wes said, “Yes, sir,” because there was nothing else in the language that fit, and went out past the bicycle forms into the sun." },
    { t: 'card', kind: 'time', text: "11:10 AM" },
    { t: 'p', text: "Isaiah was sitting on the low wall by the flagpole in his practice sweats, with a blue Gatorade between his feet and his bag beside him." },
    { t: 'p', text: "“Class let out at nine-fifty-five,” he said, before Wes could ask. “It’s a twelve-minute walk. I’m a walk-on. I know how to wait.” He picked up the Gatorade and held it out. “You give him the fact?”" },
    { t: 'p', text: "“I gave him all of them.”" },
    { t: 'p', text: "“You stop talkin’ after?”" },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "Isaiah looked at him for a second, the long patient look he gave a free throw that had gone in ugly. “Okay,” he said. “Then that’s a make.”" },
    { t: 'set', fx: { stat: { 'isaiah.bond': 1 } } },
    { t: 'if', cond: "f.tackTruck === true", then: [
      { t: 'p', text: "Across the lot the Ranger’s engine turned over. Tack had closed the geology text. He lifted two fingers off the top of the wheel and looked at Wes through the windshield, a question with no words in it." },
      { t: 'p', text: "“Straight,” Wes said, across the lot, not loud." },
      { t: 'p', text: "Tack read it off his mouth. He nodded once and pulled out onto Seventeenth, and drove the limit." }
    ] },
    { t: 'p', text: "There was a blue mailbox at the curb by the bicycle rack. His absentee ballot for the primary had been riding in his bag since last Tuesday, sealed and stamped and addressed to the clerk in Noblesville in his mother’s handwriting, because she had addressed it before she gave it to him. He took it out and put it in the box. It went down with the small tin sound that a vote makes. Isaiah watched him do it and did not ask." },
    { t: 'set', fx: { flag: { ballotMailed: true } } },
    { t: 'p', text: "At noon he called the house from the sidewalk, as ordered." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'mom', items: [
      { from: 'wes', text: "Calling Mom (school)…", time: 'Mon 12:00 PM' }
    ] },
    { t: 'p', text: "His mother picked up before the first ring had finished, from the English office, with her coat plainly on." },
    { t: 'p', text: "“All of what he asked?”" },
    { t: 'p', text: "“All of it.”" },
    { t: 'p', text: "There was a pause on the line, about the length of one breath held and let go." },
    { t: 'p', text: "“Then come home in two weeks,” Ellen said, “and I’ll feed you.” And she hung up, because she had a fifth period, and because it was the kind of thing that was better left exactly that size." }
  ],
  next: 'one'
});
