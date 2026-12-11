// S4E11 delivered — "Transmittal" — Friday; the plan; the ruling; the floor. Lambda Nu (Colin's room, the porch); Third Street; Briscoe 4N.
// Fri Apr 30, 1:50–5:40 PM (Sully's 77 at 5:15 AM). The risk plan signed and sent (Colin: "no marks"; the Sheaffer back in his own pocket);
// the ruling via Teo (Zeta suspended through fall 2010); c11 s4e11c11_ruling (porch / Owen / binder); Drew's sentence on the porch (informal);
// Tack: "Watch was on." (grudgeRetired). NO KELSEY CONTACT (Q11): one sentence why. Kelsey far off on A-D-Tau's steps, laughing; the race
// bedsheet down; she does not see him. 4N: Tanner's second letter; Naveen m11 s4e11m11_naveen (dead-ends); the Fifth Paper's 4:02 headline on
// Naveen's screen (HOLD untouched); Lincoln, one line. NEVER: a text to Kelsey; Caroline; Strickland; Dani; gloating; the pen given away.
// Flags: riskDelivered, zetaSuspended, grudgeRetired, kelseyDistance, bannerDown, naveenGuess, s4e11Ruling. Stats: colin.bond +1; owen.trust +1 (owen).
PART('delivered', {
  title: "Transmittal",
  location: "Phi Lambda Nu · Colin’s room and the porch; then Third Street and Briscoe",
  time: 'Fri Apr 30, 2010 · 1:50 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "77.", time: 'Fri 5:15 AM' },
      { from: 'wes', text: "77.", time: 'Fri 7:20 AM' }
    ] },
    { t: 'card', kind: 'location', text: "PHI LAMBDA NU · COLIN’S ROOM · 1:50 PM" },
    { t: 'p', text: "Colin’s room was in boxes. He had labeled them in Latin, in green marker, because he could: *LIBRI*, *LIBRI*, *LIBRI*, *VESTIMENTA*, and one small one on the windowsill that said *MISCELLANEA (FRAGILIS)* and had a stapler on top of it. The bookshelves were bare to the brackets. The bed was stripped. The only thing in the room still doing its job was the desk, and on the desk was the binder." },
    { t: 'p', text: "It was black, three inches, twelve tabs. It had been Colin’s forty pages in April and it was Wes’s eighty-one now. On top of it lay a single sheet, the transmittal page to Columbus, with a line for the chapter president and a line for the officer of record at the time of the sanction, which national’s form insisted on, because in February the officer of record had been Colin. Drew had signed his line at noon in his square accountant’s hand and gone to a final review. Colin had asked to be the one who read it last." },
    { t: 'p', text: "He read section twelve again. He had read it Tuesday, and on Thursday, and he read it now standing up, with the glasses he did not need on the end of his nose, the way he read anything he intended to be held to." },
    { t: 'p', text: "*If somebody is down, you call, and you stay with them, and this house stands behind whoever called.*" },
    { t: 'p', text: "He closed the binder. He took the glasses off, which meant a ruling." },
    { t: 'p', text: "“On the eighth of April,” he said, “I handed you forty pages and told you to mark every sentence that was a lie. You have handed me eighty-one with no marks in them. I have been signing things for this house for two years, Kincaid, and that has not happened before.”" },
    { t: 'p', text: "He took the Sheaffer out of his inside pocket. It was the president’s pen, the one that lived in the drawer and signed charters and live-in cards and, once, a thing Wes had carried across Jordan and back. He uncapped it and signed the second line in green-black ink with a flourish he had obviously practiced at fourteen." },
    { t: 'p', text: "“I wanted the last thing I signed in this house,” he said, “to be something somebody else wrote.”" },
    { t: 'p', text: "He capped the pen. He held it for a moment, turning it once in his fingers, as if he were weighing whether this was the moment for something else. Then he put it back in his own pocket, and patted the pocket, and that was all." },
    { t: 'p', text: "Under the two signatures there was a third line, for the man who had prepared the document. Wes took the house ballpoint off the desk and wrote *W. J. Kincaid, Risk Manager.* It was the first time he had ever written the title down. It looked like somebody else’s, and then it did not." },
    { t: 'if', cond: "(s['colin.bond'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'colin.bond': 1 } } } ] },
    { t: 'set', fx: { flag: { riskDelivered: true } } },
    { t: 'p', text: "“The envelope,” Colin said. “Priority. Columbus likes to be made to feel expensive.”" },
    { t: 'card', kind: 'time', text: "3:41 PM" },
    { t: 'p', text: "It came up the stairs before it came by any road that was official. Wes heard it first as feet, a great many of them on the front steps at once, and then as Teo, who took the house stairs two at a time and arrived in Colin’s doorway with his phone held out in front of him like something too hot to carry." },
    { t: 'p', text: "“The Dean,” Teo said. “Zeta. It’s out. *Suspended.* Through the fall. Fall *twenty-ten.* For October eighth.”" },
    { t: 'p', text: "He read the rest off the screen in the voice of a man reading a lottery number twice to make sure. The Associate Dean of Students’ office. On the basis of a student’s own statement, given in person, and a second statement, given the following day. No names. The notice did not have a single name in it." },
    { t: 'p', text: "Everybody in the room knew both of them." },
    { t: 'set', fx: { flag: { zetaSuspended: true } } },
    { t: 'choice', id: 's4e11c11_ruling', style: 'action', prompt: "*Suspended through the fall.*", options: [
      { tag: 'Go out', text: "Go out on the porch.",
        fx: { flag: { s4e11Ruling: 'porch' }, log: "Fri Apr 30. The ruling came up the stairs. I went out on the porch and took the one beer Tack counted." },
        blocks: [
          { t: 'p', text: "He went down. The porch was full and not cheering, exactly. Forty men were standing about on it with the look of men who had been told a thing would happen for six months and had stopped believing it would. Rhett was on the glider with Teo’s phone, reading the notice aloud to the street in the voice he used for questions at Examination, so that every clause landed like a charge." },
          { t: 'p', text: "Tack came out of the front room with two bottles by the necks. He put one in Wes’s hand." },
          { t: 'p', text: "“One,” he said." },
          { t: 'p', text: "He watched Wes take the first pull, and nodded, as if he had written it down somewhere, and leaned back on the rail." }
        ] },
      { tag: 'Owen', text: "Text Owen.",
        fx: { flag: { s4e11Ruling: 'owen' }, log: "Fri Apr 30. The ruling came up the stairs. I texted Owen. He said he'd see me in the fall." },
        blocks: [
          { t: 'p', text: "He did not go down. He sat on the edge of Colin’s stripped bed with his phone, and found the third floor of Briscoe in it, and wrote the shortest thing that was true." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'OWEN RENNER', items: [
            { from: 'wes', text: "heard. you said it yourself.", time: 'Fri 3:44 PM' },
            { from: 'owen', text: "i did.", time: 'Fri 3:45 PM' },
            { from: 'owen', text: "see you in the fall.", time: 'Fri 3:45 PM' }
          ] },
          { t: 'p', text: "A minute between the first and the second, and then the second came all at once, as if it had been typed and held. Wes looked at it for a while. A boy from Batesville had been found on a stair landing in October, and he had spent six months being talked about by people who used his first name. On Tuesday he had gone into a building and said it himself. Now he was going through rush in the fall, at a house across the street from the one that had done it, and he had said so in five words, in lowercase, like it was nothing." },
          { t: 'if', cond: "(s['owen.trust'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'owen.trust': 1 } } } ] },
          { t: 'p', text: "Then he went down to the porch." }
        ] },
      { tag: 'Finish', text: "Say nothing and finish the transmittal.",
        fx: { flag: { s4e11Ruling: 'binder' }, log: "Fri Apr 30. The ruling came up the stairs. I said nothing and finished the envelope to Columbus." },
        blocks: [
          { t: 'p', text: "He did not say anything. He took the binder and the transmittal page and the Priority envelope, and he squared the page on top of the binder, and slid the two of them in together, and wrote the address in Columbus in block capitals off the letterhead, and licked the flap." },
          { t: 'p', text: "Colin watched all of it from the window with his arms folded." },
          { t: 'p', text: "“That,” he said, “is the correct response, and nobody will ever thank you for it.”" },
          { t: 'p', text: "Wes pressed the flap down with the side of his fist. Then he went down to the porch with the envelope under his arm, because the post office closed at five." }
        ] }
    ] },
    { t: 'card', kind: 'location', text: "THE PORCH · 4:06 PM" },
    { t: 'p', text: "By four the whole house was outside. Somebody had put the stereo in a window and somebody else had taken it out again, because it felt wrong, and nobody could say why. Across the street Zeta Chi had every blind down. A car pulled up in front of it and sat with the engine running and then drove off without anybody getting out." },
    { t: 'p', text: "Drew came out last with the clipboard under his arm. He was president and had been for twelve days, and he stood at the top of the steps and waited, and the porch got quiet for him. It was quicker about it than it had been in April." },
    { t: 'p', text: "“As of four o’clock,” Drew said, “this house has no opinion about anybody on Third Street that it didn’t have in February. And I’ll say it again Sunday, with a gavel.”" },
    { t: 'p', text: "He went back inside. That was the whole speech. Every man on the porch understood exactly which street he meant and which house on it, and that the thing they had been doing since March, standing by their friends, as friends do, was over as of a sentence. Sully, on the steps with his Coke and his lime, lifted the glass about an inch, at nobody." },
    { t: 'p', text: "Tack was on the rail with the seeds. He was looking across at the house with all its blinds down, the way he looked at weather." },
    { t: 'p', text: "“Huh,” he said." },
    { t: 'p', text: "He split a shell. He spat it in the coffee can." },
    { t: 'p', text: "“He stood out there last night for you,” Tack said. “I heard. Half the street heard. Kid with a phone.”" },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "“And.”" },
    { t: 'p', text: "“Watch was on.”" },
    { t: 'p', text: "Tack nodded, once. He did not look round. He went back to the seeds and to the house across the street. That was the whole of the debrief, and it was enough. Garrett Strickland had had six months and a camera and had got nothing for it, and as of four o’clock he was the president of a house that could not so much as hold a mixer till Christmas." },
    { t: 'set', fx: { flag: { grudgeRetired: true } } },
    { t: 'if', cond: "f.s4e11Ruling !== 'binder'", then: [
      { t: 'p', text: "At twenty past four Colin came down the steps with the Priority envelope under his arm and went off toward the post office with it himself. It was the only errand he had left." }
    ] },
    { t: 'card', kind: 'location', text: "THIRD STREET · 4:31 PM" },
    { t: 'p', text: "He walked back to Briscoe by Third, because Jordan had had enough of him for one week." },
    { t: 'p', text: "He did not text Kelsey. There was no reason to. Nothing about a Dean and a fraternity was hers to be told by him, and it had nowhere to go if he tried. Her number had not rung through since the eleventh of April. She had blocked it, and his name on Facebook, and the block was the reason, as much as any." },
    { t: 'p', text: "Halfway down the block was the Alpha Delta Tau house. The sky-blue-and-yellow bedsheet from the race, which had hung from the porch rail all week, was down. Two sisters had it spread on the front lawn and were folding it the way you would fold a flag if nobody had ever shown you how: corner to corner, then lengthwise, then arguing." },
    { t: 'p', text: "And on the steps, far off, there was Kelsey." },
    { t: 'p', text: "She was in a Teter T-shirt two sizes too big, with a laundry basket on her hip, and she was saying something to Bree that made Bree shove her, hard, with both hands, so that the basket nearly went. Kelsey caught it. She was laughing. It was the real one, the one that went all the way up into her face and made her shut her eyes. From across Third Street he could not hear it. He could only see it." },
    { t: 'p', text: "She did not see him. He was on the far sidewalk and he stayed on it. He did not slow down, and he did not lift a hand, because there was nobody looking to lift it to. By the corner of Jordan she had gone inside with the basket, and the girls on the lawn had the sheet down to something about the size of a pillowcase, and he was past." },
    { t: 'set', fx: { flag: { kelseyDistance: true, bannerDown: true } } },
    { t: 'card', kind: 'location', text: "BRISCOE 4N · 4:58 PM" },
    { t: 'p', text: "The fourth floor had heard. The fourth floor heard everything about eleven minutes after Naveen did." },
    { t: 'p', text: "Tanner Hollis was standing in the hall outside his own door in a Zeta T-shirt, holding a letter on Zeta letterhead as though somebody had handed him a live fish. He was not talking to anyone in particular." },
    { t: 'p', text: "“We got a letter,” he said. “*Again.* I’ve been in that house ten weeks and I’ve got two letters. My dad’s going to ask me what I’m paying for.”" },
    { t: 'p', text: "Naveen’s door was open. Naveen was on his bed with the MacBook on his knees, as he had been on every afternoon of history, and he turned the screen round without being asked." },
    { t: 'p', text: "It was the Fifth Paper. 4:02 PM. One line." },
    { t: 'p', text: "***SUSPENDED THROUGH FALL 2010.***" },
    { t: 'p', text: "Three words and a year. Nothing above it. Nothing below it. Whoever ran it had beaten the *Indiana Daily Student* by an hour and a quarter and had not used one adjective doing it." },
    { t: 'p', text: "“That’s it,” Naveen said. “That’s the whole post. I respect it. I hate it, but I respect it.” He turned the screen back round and scrolled. “Different thing. The board thread. The first one. *Anyone else notice.* I’ve been reading it all week.”" },
    { t: 'p', text: "“Why.”" },
    { t: 'p', text: "“Because it’s bugging me. It’s got the *lol* and the double question marks and the *sorry, SISTER,* and it doesn’t type like a freshman. It types like somebody *dictating* to a freshman.” He looked up. “Somebody who doesn’t use the word *lol* told somebody else where to put it.”" },
    { t: 'choice', id: 's4e11m11_naveen', style: 'dialogue', prompt: "*Somebody dictating to a freshman.*", options: [
      { tag: 'Ask', text: "“Who.”",
        fx: { flag: { naveenGuess: 'who' }, log: "Fri Apr 30. Naveen thinks somebody dictated the first post on the board thread. I asked who. He doesn't know." },
        blocks: [
          { t: 'p', text: "“Who.”" },
          { t: 'p', text: "“I’ve got one source and a door. Same as always.” Naveen shrugged. “Ask me when I’ve got two.”" }
        ] },
      { tag: 'Leave it', text: "Let it lie.",
        fx: { flag: { naveenGuess: 'lie' }, log: "Fri Apr 30. Naveen thinks somebody dictated the first post on the board thread. I let it lie." },
        blocks: [
          { t: 'p', text: "He did not ask. He had had a whole spring of people telling him what other people had typed, and he had walked down Third Street ten minutes ago past the end of most of it." },
          { t: 'p', text: "Naveen watched him not ask, and nodded, as if that were a data point too, and went back to the screen. “Fine. I’m holding it. Naveen’s holding.”" }
        ] }
    ] },
    { t: 'p', text: "Lincoln came down the hall from the bathroom with the green Kelley ledger under his arm and his toothbrush in his shirt pocket. He did not stop. He looked at Tanner’s letter, and at Naveen’s screen, and at Wes in Naveen’s doorway, and kept walking." },
    { t: 'p', text: "“The chair has revised a calendar,” he said, to the hall. “That is all the chair has done.”" },
    { t: 'p', text: "His door shut. A second later Wes heard, through it, the small decisive sound of a ruler being laid across a page." },
    { t: 'p', text: "Wes went into his own room and sat on the bed with his shoes on. Isaiah was out. The masking tape on the lamp still said *sheets.* The sheets were clean. Through the window the light on the quad was going long and yellow, and somebody down there was throwing a Frisbee for a dog that would not bring it back, and it was the last Friday of classes, and the house he belonged to was in good standing through 2011, and the house across from it was not, and nobody had swung at anybody to get there." },
    { t: 'p', text: "He sat with that a while. It was a strange thing to have. It weighed about as much as a binder." }
  ],
  next: 'six_hundred'
});
