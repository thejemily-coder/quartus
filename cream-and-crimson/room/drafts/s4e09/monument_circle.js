// S4E09 monument_circle — "Whitney Chose Well" — TIER-1 (Group B; Wes/Caroline in public). Sat Apr 17, 2010, 5:55–8:05 PM.
// The Accord up 37; Sully's 64; the Columbia Club front desk: Whitney BLANTON's card declined once, a second produced, never
// explained (the episode's one sealed plant; m8 s4e9m8_card). He waits in the lobby; m7 s4e9m7_navy: the only navy in the building,
// and Whitney reads at sight who dressed him (whitney.interest +1). The tenth floor; Bernie ("Huh.") and Kasia (the salute, seen).
// 7:20 Caroline and Reid: dark green (not the Tallent dress; nobody says whose idea); "Brother K! They let you out of the woods."
// First flash: she sees the navy from the door and for one step does not come forward. THE LINE: "You look very well, Kincaid.
// Whitney chose well." c5 ★ s4e9c5_chosewell dry +1 / warm +2 / nothing +0 (caroline.jealous, clamped 25). Whitney: "Isn't he
// *good.*" The foursome photograph = touch #9 (her hand on his left arm, for the camera); c4 s4e9c4_photo placed / behind. His read
// (runner). wes.exposure +1. Caroline says "Kincaid" only; "Whitney" twice, both beautifully. No jealousy line; no "library"; the
// card is never explained; Reid's read is intact.
PART('monument_circle', {
  title: "Whitney Chose Well",
  location: "Indianapolis · the Columbia Club, Monument Circle",
  time: 'Sat Apr 17, 2010 · 5:55 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Whitney Blanton rode north in the Accord with her shoes off and one stockinged heel up on the dash, on top of a stack of Teddy’s box scores that had lived in the passenger footwell since Easter. She had a garment bag laid across the back seat like a third person. Somewhere past Martinsville she took the top sheet out from under her foot and read it, all nine innings." },
    { t: 'p', text: "“It’s *darling,*” she said. “This whole car. It’s like being driven by somebody’s mother.” She put the sheet back and her heel on it. “That’s a compliment, sugar.”" },
    { t: 'p', text: "His phone was in the cup holder. She picked it up, as she would have picked up anything within reach, and read him the last thing on it." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "64.", time: 'Sat 5:15 AM' },
      { from: 'wes', text: "64.", time: 'Sat 9:40 AM' }
    ] },
    { t: 'p', text: "“Sixty-four. And you said sixty-four right back.” She looked at him over the phone. “Is it a code?”" },
    { t: 'p', text: "“It’s a friend’s number. He sends it. I send it back.”" },
    { t: 'p', text: "“Well, isn’t that the nicest thing I never understood,” Whitney said, and put the phone down where she had found it, and asked nothing else. She had not asked how he was, either, at any point since Bloomington. All week people had handled him like something with a crack in it. Whitney handled him like a date." },
    { t: 'card', kind: 'location', text: "The Columbia Club · the front desk · 5:55 PM" },
    { t: 'p', text: "The Circle was in shadow on the west side and gold on the east. In the middle of it the monument went up out of its fountains, gray, enormous. The club stood on the curve: ten stories of limestone with a canopy, a cathedral tucked in beside it like a younger brother, and a man in a cap who took the Accord away as if it had been a better car and held out a paper ticket for it. Whitney took the ticket. “I’ll mind that,” she said. “You’d put it in a pocket and forget which.”" },
    { t: 'p', text: "Inside there was marble, and brass, and a quiet with carpet in it. The clerk at the desk wore a blazer with a crest. Whitney set the monogrammed tote on the counter." },
    { t: 'p', text: "“Blanton. Whitney. One night.”" },
    { t: 'p', text: "The room was in her own name. Wes had known that since Thursday. He stood a yard back with the garment bag over his arm, as he had been raised to, and so he heard it and did not see it: the small machine, and the wait, and the machine again." },
    { t: 'p', text: "“Do you have another card, Miss Blanton?” the clerk said. He said it very quietly." },
    { t: 'p', text: "“Of course I do, sugar,” Whitney said. Not a flicker; the same sweet tea all the way down. “That one’s Daddy’s. It’s shy.”" },
    { t: 'choice', id: 's4e9m8_card', style: 'action', prompt: "*“Do you have another card, Miss Blanton?”*", options: [
      { tag: 'Courtesy', text: "Look at the ceiling.",
        fx: { log: "Sat Apr 17, the Columbia Club. Whitney's card was declined. Looked at the ceiling." },
        blocks: [
          { t: 'p', text: "It was a good ceiling. It had plaster fruit in the corners. He studied the fruit until he heard the second card go through, and the pen, and the key come across the marble; and when he looked down again Whitney had turned round and was regarding him with her head on one side." },
          { t: 'p', text: "“Good boy,” she said, and patted the navy sleeve, twice, and took the garment bag off his arm." }
        ] },
      { tag: 'Step in', text: "Reach for your wallet.",
        fx: { log: "Sat Apr 17, the Columbia Club. Whitney's card was declined. Reached for my wallet; she stopped me." },
        blocks: [
          { t: 'p', text: "He had his wallet out before he had thought about it. He had got it as far as the edge of the counter when her hand came down flat on top of his, wallet and all, and stayed there. It was a small hand with a good deal of decision in it." },
          { t: 'p', text: "“Don’t you *dare,*” Whitney said, smiling at the clerk. “I asked you. A lady who asks, pays. Put it away before somebody sees and thinks you were raised right.”" },
          { t: 'p', text: "He put it away. Her other hand had already found the second card. It went through." }
        ] }
    ] },
    { t: 'set', fx: { flag: { whitneyFormal: true, whitneyCard: true } } },
    { t: 'p', text: "Nothing more was said about it by anyone. The first card went back into the tote, in a different pocket from the second." },
    { t: 'p', text: "She went up to dress. He sat for forty minutes in a leather chair in the lobby of a private club, nineteen years old, in the blazer, with a tie he had knotted himself, while boys in gray suits came through the doors with girls on their arms. He counted, because there was nothing else to do. Charcoal. Dove. A gray with a stripe. By a quarter to seven thirty-one jackets had crossed the marble and not one of them was blue." },
    { t: 'p', text: "*It is that sort of room; they are issued it at the door.* She had told him on Thursday night, to the letter." },
    { t: 'p', text: "The elevator opened and Whitney came out of it in a dress the color of the inside of a shell, with her hair up, and stopped." },
    { t: 'p', text: "“Well, look at *that,*” she said. She came all the way across the lobby looking at him as you would look at a horse somebody else had bought. “One blue boy in a gray room. Who *dressed* you?” She held up a finger before he had opened his mouth. “No. Don’t tell me. I know exactly who dressed you.”" },
    { t: 'choice', id: 's4e9m7_navy', style: 'dialogue', prompt: "*“Who dressed you? No. Don’t tell me.”*", options: [
      { tag: 'Truth', text: "“Somebody told me to.”",
        fx: { log: "Sat Apr 17, the lobby. Told Whitney somebody told me to wear the navy." },
        blocks: [
          { t: 'p', text: "“Somebody told me to,” Wes said." },
          { t: 'p', text: "“I know she did. I’d have known it from the *street.*” Whitney was delighted; it went over her whole face like a light coming on in a house. “Gray is what a boy picks. Navy is what gets picked *for* him, by a person who has thought about the room. And you just did as you were told! Sugar. That is the sweetest thing I’ve heard all semester.”" }
        ] },
      { tag: 'Deflect', text: "“It’s what I own.”",
        fx: { log: "Sat Apr 17, the lobby. Told Whitney the navy was what I owned." },
        blocks: [
          { t: 'p', text: "“It’s what I own,” Wes said." },
          { t: 'p', text: "“It’s one of the things you own. You own a gray, too; every boy on Jordan Avenue owns a gray, they come with the meal plan.” Whitney was delighted; it went over her whole face like a light coming on in a house. “You were *told,* and you’re not telling. That’s even better. I do love a man who’ll lie to me about a jacket. It means there’s something in the pockets.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['whitney.interest'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'whitney.interest': 1 } } } ] },
    { t: 'p', text: "She opened her bag, which was the size of an envelope, and took out a square of white silk, and folded it in three movements against her palm, and tucked it into his breast pocket and stood back." },
    { t: 'p', text: "“There. Now one inch of you is mine.” She took his arm. “Up we go. Walk slow through the door, they like to count.”" },
    { t: 'card', kind: 'location', text: "The tenth floor · the ballroom · 7:00 PM" },
    { t: 'p', text: "The ballroom was long, and all down one side of it were tall windows, and in the windows was the monument. It was level with them here. You looked straight across the Circle at the carved stone, with the evening going orange on the west face of it, so near and so large that the room seemed to have been built to give it somewhere to be looked at from. A band was setting up under it. In the corner a boy with headphones round his neck had a table of his own for the breaks." },
    { t: 'p', text: "Round tables, white cloths, low white flowers. Kappa Rho in the dresses it had been planning since January. Alumnae in pearls, with name tags that gave a year. The dates stood about in gray with their hands in their pockets. From behind a pair of swinging doors came the smell of the chicken, as promised." },
    { t: 'p', text: "They did count. He felt it go down the room ahead of him, table by table: the turn of a head, and then the head beside it, and a hand coming up to a mouth. *That’s him.* He had walked into Kappa Rho’s own formal on a Kappa Rho’s arm, in the only blue coat in the building, six days after a parking lot. It was what Whitney had asked him for on Thursday, and she was getting every cent of it; she bowed left and right like a girl on a float." },
    { t: 'if', cond: "(s['wes.exposure'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'wes.exposure': 1 } } } ] },
    { t: 'p', text: "Bernie Travers was by the second window in a green dress that had plainly been somebody else’s first and had plainly been taken in since, by her, with a needle. She had a boy from home with her. She looked at the navy. She looked at Wes." },
    { t: 'p', text: "“Huh,” Bernie said." },
    { t: 'p', text: "It was a verdict, and it was a friendly one." },
    { t: 'p', text: "Across the floor, Kasia Kowalczyk stood with a long black dress on and her Docs under it, and the ring turned up out of sight for the alumnae, beside a tall date who was somebody’s brother. She saw him. Two fingers came off her eyebrow, an inch, and went back to her glass." },
    { t: 'p', text: "They had been a table once, the three of them and some others, on Wednesdays, with trays. He found, standing there in a pocket square, that he missed it." },
    { t: 'card', kind: 'time', text: "7:20 PM" },
    { t: 'p', text: "“*Brother K!*”" },
    { t: 'p', text: "It came down the whole length of the ballroom. Reid Halloran was in the doorway in a gray suit that fitted him as his own skin did, golden, enormous, with one hand already up and waving and the other at the back of Caroline Whitlock’s neck." },
    { t: 'p', text: "“They let you out of the *woods!*”" },
    { t: 'p', text: "She was in dark green." },
    { t: 'p', text: "It was not the dress from the restaurant on the square. It was longer, and plainer, and it left her shoulders bare, and the gold chain lay on her skin above it with its two letters. Her hair was up. She had come in with her face for the building on, the pleasant one; and then she looked down the room." },
    { t: 'p', text: "He watched her see it." },
    { t: 'p', text: "It was nothing anyone else in that ballroom could have picked out. She saw the navy, from the door, across sixty feet of gray. And for one step she did not come forward. Reid went on, with his hand where it had been, and for the length of that step his arm had to straighten to keep hold of her. Then she came, and the face was on, and it was perfect." },
    { t: 'p', text: "“Look at *this* guy.” Reid had him by the hand and the shoulder both. “Look at this. You clean up, Brother K. Whitney, you look like a million bucks, I’m not going to say it twice, Care’ll have me killed.”" },
    { t: 'p', text: "“Reid, you’re a *menace,*” Whitney said, and gave him her cheek. “Caro! That *green.* I’m so glad you came over to us first. I told him you would.”" },
    { t: 'p', text: "“Good evening, Whitney,” Caroline said. She said the name beautifully, every letter of it, as you would set down a full glass. Then her eyes came to him: to the blazer, the lapel, the white square in the pocket that had not been his idea, the knot of the tie; and up." },
    { t: 'p', text: "“You look very well, Kincaid,” she said, in the silver voice. “Whitney chose well.”" },
    { t: 'p', text: "The polish was the cut. Whitney had not chosen it. Three of the four people standing there knew who had, and at what hour, and from what telephone; and one of the three was Whitney, on his arm, perfectly still." },
    { t: 'choice', id: 's4e9c5_chosewell', style: 'dialogue', prompt: "*“You look very well, Kincaid. Whitney chose well.”*", options: [
      { tag: 'Dry', text: "“I had advice.”",
        fx: { flag: { choseWell: 'dry' }, log: "Sat Apr 17, the ballroom. \"Whitney chose well.\" Said I'd had advice." },
        blocks: [
          { t: 'if', cond: "(s['caroline.jealous'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'caroline.jealous': 1 } } } ] },
          { t: 'p', text: "“I had advice,” Wes said." },
          { t: 'p', text: "Her eyes came to his. A quarter of a second, no more; it was the only quarter-second of the evening so far in which he had been looked at by the person he knew. Then it was gone." },
          { t: 'p', text: "“One hopes it was good advice,” Caroline said, to the pocket square." }
        ] },
      { tag: 'Warm', text: "“I think she did.”",
        fx: { flag: { choseWell: 'warm' }, log: "Sat Apr 17, the ballroom. \"Whitney chose well.\" Said I thought she did." },
        hint: "Caroline will remember that.",
        blocks: [
          { t: 'if', cond: "(s['caroline.jealous'] || 0) < 24", then: [ { t: 'set', fx: { stat: { 'caroline.jealous': 2 } } } ], else: [ { t: 'set', fx: { setStat: { 'caroline.jealous': 25 } } } ] },
          { t: 'p', text: "“I think she did,” Wes said." },
          { t: 'p', text: "He meant it kindly, of Whitney; she had asked him, and paid, and folded a square of silk. It was the wrong thing to be kind about. He knew it while the last word was still in his mouth." },
          { t: 'p', text: "“How fortunate,” Caroline said." },
          { t: 'p', text: "The temperature of the place where he stood went down by one degree. He felt it on his face. He could not have named what had changed in hers, because nothing had." }
        ] },
      { tag: 'Silence', text: "Hold her look. Say nothing.",
        fx: { flag: { choseWell: 'nothing' }, log: "Sat Apr 17, the ballroom. \"Whitney chose well.\" Held her look and said nothing." },
        blocks: [
          { t: 'p', text: "He said nothing at all. He looked at her, and went on looking, and let the sentence stand there between them with nobody claiming it." },
          { t: 'p', text: "She held it a little longer than the face for the building is meant to hold anything. Then she said, “Well,” to no one, lightly, and turned to take the hand of an alumna who had been waiting at her elbow with a name tag that said *1971.*" }
        ] }
    ] },
    { t: 'p', text: "“Isn’t he *good,*” Whitney said." },
    { t: 'p', text: "She said it to Reid, and squeezed the navy sleeve; she had watched the whole of it, from six inches, like a tennis match she had money on. Reid said he was the best, he was a prince, and looked round for a drink." },
    { t: 'p', text: "There was a photographer. He had a gray backdrop on a stand by the far doors, and Reid had him by the elbow before anyone could have stopped it. “The four of us. One of the four of us. Come on, I’m ordering six of these.”" },
    { t: 'p', text: "The photographer arranged them as a man arranges flowers he has not chosen. Boy, girl, boy, girl: Reid on the end; then Caroline; then Wes; then Whitney. “Closer. Closer than that, folks, I’m not charging by the foot. Ladies, a hand on a gentleman’s arm.”" },
    { t: 'p', text: "Whitney took his right arm in both of hers and laid her head an inch from his shoulder." },
    { t: 'p', text: "On his left, a hand came to rest on the navy sleeve, above the elbow." },
    { t: 'p', text: "It was put there for the camera. It weighed nothing; it lay on the wool as lightly as a place card on a plate, four fingers, not closing. She was looking straight ahead at the lens. He did not turn his head. He would not have needed to. It was the first time she had touched him since a stair at Read, at four in the morning, in the dark, and she was doing it under a flash with her boyfriend’s arm around her waist." },
    { t: 'choice', id: 's4e9c4_photo', style: 'action', prompt: "The photographer is waiting. Your right hand is free.", options: [
      { tag: 'Go along', text: "Let Whitney put it where she wants it.",
        fx: { flag: { s4e9Photo: 'placed', krhoPhoto: true }, log: "Sat Apr 17, the foursome photograph. Let Whitney put my hand at her waist." },
        blocks: [
          { t: 'p', text: "Whitney did not wait to be asked. She took his right hand off his own side and carried it round behind her and set it at her waist, on the shell-colored silk, and patted it there to make it stay. “He’s shy,” she told the photographer. “It’s the best thing about him.”" },
          { t: 'p', text: "So he stood with one hand on a girl and another girl’s hand on him. Whitney’s arm was warm and took possession, cheerfully, like a signature. The hand on his left sleeve took nothing. He could have told the two of them apart in the dark." }
        ] },
      { tag: 'Hold back', text: "Put it behind your own back.",
        fx: { flag: { s4e9Photo: 'behind', krhoPhoto: true }, log: "Sat Apr 17, the foursome photograph. Kept my free hand behind my back." },
        blocks: [
          { t: 'p', text: "He put his right hand behind his own back, in the small of it, as his father stood for photographs. Whitney looked down at where the hand was not, and up at him, and her mouth tucked in at one corner. “Like a little *admiral,*” she told the photographer. “Leave him. It goes with the coat.”" },
          { t: 'p', text: "So he stood at attention between two girls with a hand on each arm. Whitney’s was warm and took possession, cheerfully, like a signature. The hand on his left sleeve took nothing. He could have told the two of them apart in the dark." }
        ] }
    ] },
    { t: 'p', text: "“And *smile.* That’s the one.”" },
    { t: 'p', text: "The flash went. For the length of it the four of them were white, and the monument in the windows behind the backdrop was black." },
    { t: 'p', text: "Her hand was gone from his sleeve before the photographer said “Got it.”" },
    { t: 'p', text: "Reid was already asking how soon for prints. Wes stood where he had been stood, and he knew what the picture was; he had known what the cookout was, and the dinner on the square. Reid had wanted this photograph. His girl, and her best friend, a good guy, and a Kappa Rho on the good guy’s arm: everybody settled, in one frame, to put on a mantel. He had wanted it out of plain good nature. Whitney had wanted to stand close enough to read the temperature, and had read it. And Caroline had wanted to be standing exactly where she was, with two fewer people in the picture." },
    { t: 'p', text: "He knew that as he knew his own middle name. He knew that he wanted the same. And he knew, from the pressure of two hands on his right arm, friendly, in no hurry, that Whitney Blanton had just watched him know it." },
    { t: 'p', text: "“Dinner, y’all,” Whitney said. “I did the place cards myself. You’re going to *love* where I’ve put you.”" }
  ],
  next: 'the_table'
});
