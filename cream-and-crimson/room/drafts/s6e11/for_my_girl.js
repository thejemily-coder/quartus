// S6E11 for_my_girl — "For My Girl" (sc 4; Group D; target ~1,400). DECISIONS S6E11-3, S6E11-4; REID'S RADAR; THE WRONG RUMOR.
// Mon Nov 1, 2010, 1:48 – 1:59 PM (Reid rings Caroline at two: rather beat 9). Lambda Nu, third floor front (Wes's room). Reid by phone (iPhone 4).
// Verbatim opening (user): "You went after a guy for my girl?" Half proud, half alarmed. c3 s6e11c3_girl (word | yours | stupid) -> s6ForMyGirl.
// s6Costume = towel (REAL save): one line. The status is quoted exactly as leash wrote it (s6ThisDumb names | short | list), separate versions.
// The Collins question on the same call; Wes answers in plain_account's facts and words, nothing else; Reid believes at once.
// Fixed: s6ReidAsked, s6ReidBelieves; reid.radar -1, -1 (guards > 0): 7 -> 5. No date (s6e10Dinner = her). PR line unspent.
// NEVER: a false sentence from Wes; Reid suspicious or cooler; the word in Reid's mouth; a dinner date; Reid asking Caroline on the page.
PART('for_my_girl', {
  title: "For My Girl",
  location: "Lambda Nu · third floor front",
  time: 'Mon Nov 1, 2010 · 1:48 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The door was shut because Rhett had suggested it, in the voice he used for suggestions that were not. Wes sat on the end of the bed with his elbows on his knees. The laptop was downstairs where he had left it. Somebody had closed the lid. Somebody had brought his jacket up from the kitchen hook and hung it on the back of the chair, and his forearms still had the cold of the street on them, under the sleeves, an hour later." },
    { t: 'p', text: "The 3GS went on the desk. It walked a quarter inch toward the edge on the vibration. *Reid* was on the screen, with the photo Reid had put in himself in August, which was of Reid." },
    { t: 'p', text: "He let it go twice. He picked it up on the third." },
    { t: 'p', text: "“You went after a guy for my girl?”" },
    { t: 'p', text: "Reid was somewhere with a hard floor and a lot of people on it. Wes could hear a door with a push bar, and somebody behind Reid laughing at something else entirely. Reid was not laughing. He was at full volume, and both halves of him were in it at once." },
    { t: 'p', text: "“I’m standing in the business school. I came out of a lunch, I turn on my phone, I’ve got eleven things. *Eleven.* Hunter sends me the post. Then the comment, before it came down. *Kincaid just stormed out of here.* Then a picture. Your red-haired guy with his hands up like he’s stopping traffic, and the big one wrapped around you from behind, on a curb, in front of the Nu Psis. I know that curb. I’ve thrown up on that curb.” He breathed. “Brother K. You went up *Jordan.* For *Care.*”" },
    { t: 'choice', id: 's6e11c3_girl', style: 'dialogue', prompt: "*“You went after a guy for my girl?”*", options: [
      { tag: 'The word', text: "“He put that word next to her name. I didn’t think. I went.”",
        fx: { flag: { s6ForMyGirl: 'word' }, log: "Mon Nov 1. Reid called about North Jordan. I told him the man put that word next to her name and I didn't think. I went." },
        blocks: [
          { t: 'p', text: "“He put that word next to her name,” Wes said. “I didn’t think. I went.”" },
          { t: 'p', text: "There was a short silence on Reid’s end, under the hallway." },
          { t: 'p', text: "“Next to her *name,*” Reid said, more quietly, as if he had been handed something to hold and had found that it was heavy. “Yeah. Yeah, I saw. I saw it before it came down.” Then he came back up to volume. “And you didn’t think. You *went.* That’s the whole thing, right there. That’s a guy.”" }
        ] },
      { tag: 'Yours', text: "“Somebody had to, and you weren’t on Jordan.”",
        fx: { flag: { s6ForMyGirl: 'yours' }, log: "Mon Nov 1. Reid called about North Jordan. I told him somebody had to, and he wasn't on Jordan." },
        blocks: [
          { t: 'p', text: "“Somebody had to,” Wes said, “and you weren’t on Jordan.”" },
          { t: 'p', text: "“I was in a *lunch!*” Reid said, wounded and delighted. “I was eating a *chicken breast* with a guy from Deloitte! I’d have come. You know I’d have come.” A pause, while he heard what Wes had done with that. “You covered for me. That’s what that is. You covered my shift.”" }
        ] },
      { tag: 'Stupid', text: "“I know. I was out the door before I knew I was going.”",
        fx: { flag: { s6ForMyGirl: 'stupid' }, log: "Mon Nov 1. Reid called about North Jordan. I told him I know, I was out the door before I knew I was going." },
        blocks: [
          { t: 'p', text: "“I know,” Wes said. “I was out the door before I knew I was going.”" },
          { t: 'p', text: "“Before you *knew.*” Reid made a noise that would have been a laugh if he had let it out. “That’s the scariest sentence I ever heard. That’s also the best sentence I ever heard. I’m going to need a minute with both of those.”" }
        ] }
    ] },
    { t: 'p', text: "He did not take a minute. He went straight on, and it came out in the order it was happening to him." },
    { t: 'p', text: "“I love you for it. I’m serious. Do not ever do it again.” The push-bar door went. “I mean it, Brother K. You know what your file looks like. You’ve got a file with your name on it, and I’m not even supposed to know that. And I’ve got a law-school application with a box on it about *character,* and I know exactly how far a guy gets up a street before that’s a different box.” He breathed. “I’m so proud of you. I’m *serious.* Don’t do it again.”" },
    { t: 'p', text: "“I hear you,” Wes said. It was true. It was all he could have sworn to." },
    { t: 'if', cond: "f.s6Costume === 'towel'", then: [
      { t: 'p', text: "“Saturday you were a man on a horse in a towel,” Reid said. “Monday you’re a man on Jordan with no jacket. Pick a lane, Brother K.”" }
    ] },
    { t: 'p', text: "Then his voice changed. It got smaller and more careful, which in Reid was a whole new instrument." },
    { t: 'p', text: "“And I read the thing. Your thing. This morning.”" },
    { t: 'if', cond: "f.s6ThisDumb === 'names'", then: [
      { t: 'p', text: "“*Reid Halloran isn’t dumb either. He’s the best friend I’ve got on this street.*” He read it slowly, off his own screen, as if it might change. “Nobody has ever put my name next to *isn’t dumb* in writing. I’ve had teachers, man. I had a guy at Loyola who wrote *effort* on everything like it was a diagnosis.” He stopped. “I’m putting that on a plaque. ‘Best friend I’ve got on this street.’ I’m serious. Brass. For the wall in Winnetka. My mom will cry.”" }
    ], else: [
      { t: 'if', cond: "f.s6ThisDumb === 'short'", then: [
        { t: 'p', text: "“*Piper Stroud and Reid Halloran have done nothing to any of you.*” He read it slowly, off his own screen, as if it might change. “Capital letters. Periods. You wrote my whole name like it was on a check.” He stopped. “Nobody’s ever left me out of anything on purpose before, man. For my own good. That’s a new one. I’m having a feeling about it in a hallway.”" }
      ], else: [
        { t: 'p', text: "“*Two. Reid Halloran has been better to me than I’ve earned.*” He read it slowly, off his own screen, as if it might change. “*Earned.* Brother K, you don’t have to earn it. That’s the whole point of me.” He stopped. “I read it four times. I read it to Jimmy. Jimmy said it was a good list. Jimmy doesn’t say anything’s good. He said *good list* and went back to his book.”" }
      ] }
    ] },
    { t: 'p', text: "Wes looked at the floor between his shoes. Every word of the status was true, and he had meant every word of it at the kitchen table, and he meant it now. He did not have anything to say to that, so he said, “You’re welcome,” which was not right either." },
    { t: 'p', text: "Then the line went quiet in a way he had not heard from Reid. It was a man getting ready to do something he did not want to do." },
    { t: 'p', text: "“Okay. So.” Reid cleared his throat. “I wasn’t going to ask. I want that on the record. I wasn’t going to. But I’m at this lunch, and one of the old guys, Class of Eighty-something, big ring, he leans over and he goes, *Your buddy Kincaid. The Collins thing. You ought to ask him, son.* Like it’s a favor. Like he’s doing me a *favor.*” A breath. “And now I feel like a jerk, because I’m asking. So I’m asking like a jerk. The Collins thing. Is there a thing?”" },
    { t: 'p', text: "The room was very still. Somebody downstairs dropped a pan lid and did not pick it up for a while." },
    { t: 'p', text: "He had said these sentences before. He had walked them into a windstorm to a fire escape, and he had put them on a screen in his own capitals. He said them again now, in the same order, at the same speed, and he did not add one." },
    { t: 'p', text: "“The Friday of Homecoming I was single,” Wes said. “There was a girl in Collins. I wasn’t a good guy about it. I let her think she’d see me again. That part’s mine.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“The next Friday she saw me at the Union with Caroline. We were sharing a coffee. Apparently she decided that meant we were together.”" },
    { t: 'p', text: "“A *coffee.*”" },
    { t: 'p', text: "“And my girlfriend’s Piper.”" },
    { t: 'p', text: "That was all of it that he had been asked for. Every sentence in it was so. He heard it go down the line to the business school and arrive." },
    { t: 'p', text: "“*That’s what I said!*” Reid shouted. Somebody near him must have turned, because he said, “Sorry. Sorry, ma’am,” and then, lower and just as glad, “That’s what I *said.* I said that to Hayes. Thursday. I said, it’s a coffee, Hayes. Care has coffee with *everybody.* She had coffee with my *dad.* A coffee! They built a whole thing on a coffee!” He was walking now. Wes could hear the push bar again, and then the outdoors, and wind across the phone. “That’s how you know it’s garbage, Brother K. If they’ll say that, they’ll say anything. Next week it’s gonna be me and Lincoln. Me and Lincoln at the *Waffle House.*”" },
    { t: 'if', cond: "(s['reid.radar'] || 0) > 0", then: [ { t: 'set', fx: { stat: { 'reid.radar': -1 } } } ] },
    { t: 'if', cond: "(s['reid.radar'] || 0) > 0", then: [ { t: 'set', fx: { stat: { 'reid.radar': -1 } } } ] },
    { t: 'set', fx: { flag: { s6ReidAsked: true, s6ReidBelieves: true } } },
    { t: 'p', text: "“Is Piper okay?” Reid said." },
    { t: 'p', text: "Wes looked up." },
    { t: 'p', text: "“I mean it. Being called that, in front of everybody. *Dumb.* By some Tau who never met her.” The wind went across the phone again. “She was so great Saturday. I’d hate that, if it was me. I’d pretend I didn’t, and I’d hate it.”" },
    { t: 'p', text: "“She’s okay,” Wes said. “She’s tougher than anybody who typed it.”" },
    { t: 'p', text: "“Tell her the Zeta says the Theta is smarter than both of us.” He laughed at that, at his own sentence, pleased with it. “Naveen’s gonna have to draw a chart.”" },
    { t: 'p', text: "Then, because he was Reid, and it was in front of him, he said, “And we’re still doing dinner. Don’t think I forgot. I asked Care Saturday and I’m asking her again today.”" },
    { t: 'p', text: "Wes said nothing to that. Reid did not need him to." },
    { t: 'p', text: "“Okay. I gotta go. I gotta call Care.” Reid was already moving faster. “I gotta tell her. She’s gonna act like it’s nothing. She’s gonna say *That was very foolish of him* in the voice. But she’s gonna like it. You defended her *honor,* man. Nobody does that anymore. Nobody since, like, the Civil War.” A car horn somewhere near him. “I love you, Brother K. Don’t do it again. I’m so proud of you. Bye.”" },
    { t: 'p', text: "The line went. The screen went back to the time, which was 1:59." },
    { t: 'p', text: "Wes sat with the phone in his hand. Down the hall a shower started. Out in the side yard somebody was dragging the recycling bins out to the street, one at a time, because it was Monday." },
    { t: 'p', text: "Reid had thanked him." },
    { t: 'card', kind: 'time', text: "4:30 PM · the kitchen" },
    { t: 'p', text: "The onions had become, over the afternoon, a soup. The chair from lunch was still on its side on the linoleum. Thirty men had walked around it since one o’clock, and not one of them had decided it was his job." },
    { t: 'p', text: "Dell’s whiteboard was back on its nail in the hall outside the kitchen door, where anyone going in or out would have to read it. He had found a new use for it. He had lettered it in red, with the ruler, at the height of a man’s eyes:" },
    { t: 'p', text: "***DAYS SINCE KINCAID LEFT THE HOUSE AT SPEED: 0***" },
    { t: 'p', text: "“Erase that,” said Rhett, passing." },
    { t: 'p', text: "“It’s a safety record,” Dell said. “You don’t erase a safety record. You improve it.”" },
    { t: 'p', text: "Rhett opened his mouth, and shut it, and went on into the kitchen. The board stayed." },
    { t: 'set', fx: { flag: { s6SafetyBoard: true } } },
    { t: 'p', text: "Gabe stood in the doorway with his phone and read the afternoon to the room, once each. He had concluded, after some thought, that a man could not stay off a thing without knowing where it was. Wes sat with his back to him and his laptop closed and listened." },
    { t: 'p', text: "There had been a photograph since one o’clock. A Nu Psi named Brynn Colvin had posted it from her own porch: Teo’s arms, Sully’s palms, the curb. ***From our porch. Two of his own brothers had to hold him. #LambdaLies***" },
    { t: 'p', text: "Then Brett Kiefer, of Theta Mu: ***He came up OUR street. Over a hashtag. For a girl who’s “just a friend.” We know what we saw x2. #LambdaLies***" },
    { t: 'p', text: "Then Hunter Dawes, for the Zetas, who had meant well last Wednesday and meant well now: ***A guy put a girl’s whole name next to that word and you’re mad at the one who took a walk? He didn’t touch anybody. #ADTRASH***" },
    { t: 'p', text: "Under it, a good while later, a comment. Gabe read the name first, and then the lowercase, exactly as typed. “Reid Halloran. *nobody talks about care like that. brother k just walks faster than me.*”" },
    { t: 'p', text: "Wes did not turn around. He looked at the closed laptop." },
    { t: 'p', text: "And Meghan Doyle, of Kappa Rho, who had told a Theta Mu at 12:37 that his post was a weather report and had evidently been thinking about it since: ***He DELETED it. People don’t delete things they’re proud of. #ADTRASH***" },
    { t: 'p', text: "It was the same photograph on both sides of the street." },
    { t: 'p', text: "The back door let in the cold, and Lincoln, without the envelope. He looked at the chair on the floor, and the soup, and Wes, and Gabe with the phone, and he had the whole afternoon before he had his scarf off. Nobody asked him where he had been. He sat down across from Wes and took out the pledge book and wrote, reading aloud as he wrote, because it was the record." },
    { t: 'p', text: "“*Monday, one November. At twelve thirty-four a brother left the house at speed toward Theta Mu Xi and was returned by two brothers at one-oh-five, without incident.*” He added two small figures. “Footnote four. ***The pledge was not present.*** Footnote five.” He wrote it more slowly. “***The pledge regrets this as a matter of data.***”" },
    { t: 'card', kind: 'time', text: "4:40 PM" },
    { t: 'p', text: "Drew came in, poured coffee, typed with one thumb, and turned the screen around so the kitchen could see." },
    { t: 'p', text: "***Kincaid’s our guy.***" },
    { t: 'p', text: "Juice was on the counter by the sink, eating dry cereal from the box. He looked around the kitchen first, the way a man looks both ways on a one-way street. No Piper. No Halloran. He took his glasses off." },
    { t: 'p', text: "“I just want to point out,” he said, “as a matter of observation, that nobody walks four blocks like that for a *girlfriend.* A girlfriend, you text. You text her a heart.” He put the glasses back on. “That was a *friend* walk.” Two fingers of each hand went up, and bent twice, around *friend.*" },
    { t: 'p', text: "The kitchen went up. Sully put his face in the peas." },
    { t: 'p', text: "Teo did not turn from the soup. “Law,” he said. It was a ruling this time, and it was in Juice’s favor. The room was legal. Juice bowed to the back of Teo’s head." },
    { t: 'p', text: "Owen came in last, from the pledge room, and went to the refrigerator before he said anything." },
    { t: 'p', text: "“Did you eat?” Owen said." },
    { t: 'p', text: "Wes thought about it. He had had coffee at a quarter to twelve. He had not." },
    { t: 'p', text: "Owen made it at the counter without asking what he wanted and put it in front of him on a paper towel, cut corner to corner. Teo looked over at the sandwich and said nothing, which from Teo was a grade." }
  ],
  next: 'true_sentences'
});
