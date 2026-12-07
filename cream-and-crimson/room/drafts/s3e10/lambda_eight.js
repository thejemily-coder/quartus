// S3E10 lambda_eight — "Legal Document" — TIER-1 (Group D, the houses; Lincoln; Ruth Ann; the slips and the cards). Tue Mar 9. Heat 0.
// The day in one paragraph: 5:15 AM Sully "25." (sent back); Mom at seven, Teddy the last twenty seconds ("you're *old*"); Ellen's card
// (green pen) *Opened on time, I trust. — Mom.*; JEAN — 3/9 (by Kelsey's Sunday report). 7:40 PM Briscoe desk, KRISTEN (not Dani):
// Hannah's card (envelope *19.*; inside *me: 6.*; unexplained; she does not come, her own rule about girlfriends' parties); the pink slip
// *HBD CARMEL. SIGN FOR IT.*; the log signed *W. Kincaid, 7:41.*; "She's still mad." "I know." "It's still your birthday." 7:55 Kelsey:
// "at kroger w the truck. theyre LOST. dont eat. DONT." (she is off the page until 8:40). 8:00 Lambda Nu by the front door with his key;
// coat on the banister (seam: coat_hook); the hooks by the door are empty; the floor (Isaiah forty seconds taller, Juice in a sling,
// Naveen, Owen nobody's cause; Trevor with the sign); the sign goes up over the mantel, KINCAID IS 19 / THIS IS A LEGAL DOCUMENT, and a
// laptop on the piano plays "Home" (title only); Brick fans a pickle, flag *FANNED.* 8:03/8:04 Nora "ok." / "happy birthday";
// e10m12_nora thanks [canon] (no reply; 8:31 "teddy says ur old") / ok ("ok." at 8:30) / more ("i know. ok." "happy birthday wes").
// 8:10 Teddy on speaker via Isaiah's phone: "you're OLD. game 8 is SATURDAY." and the dollar. 8:15 Lincoln: the gavel, the motion, House
// Statistician, Non-Member, for Life; thirty to nothing (Brick votes twice, counted once; Lincoln: "Thirty. I counted."); Tack hangs a
// white mug, LINCOLN in black capitals, on the fourth hook by the front door ("So he sees it comin' in."; seam: birthday_truck's hooks);
// "The quorum is not able to speak at this time." Lb +1 (clamp 20). 8:25 Ruth Ann on the porch with a pie in Ellen's Pyrex; the count
// line VERBATIM; he does not ask; the two (ruling 15), "It is two." NO CONTRACTIONS. Ra +1 written as a clamp at the 13 stop (no-op).
// DEVIATION: the sheet's "She stays forty minutes" is dropped (birthday_door has her on the piano bench until 10:40, "It was two."); she
// sits on the piano bench, eats a piece of her own pie and talks to Lincoln about his title, no duration stated. 8:38 headlights; Isaiah:
// "There's a truck out here says ARNETT AND SONS."; "Tik Tok" (title only). Kelsey off the page; no Caroline; Hannah and Dani absent,
// their documents present. Flags: daniHBD, hannahCard, noraBday, lincolnTitle, ruthTwo.
PART('lambda_eight', {
  title: "Legal Document",
  location: "Briscoe Quad · the front desk; Phi Lambda Nu · the porch, the big front room",
  time: 'Tue Mar 9, 2010 · 7:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'act', text: "TUESDAY. NINETEEN." },
    { t: 'p', text: "At 5:15 in the morning, while he stood under the far basket at the SRSC feeding Isaiah the ball in the half dark, his phone went in the pocket of his sweatpants." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "25.", time: 'Tue 5:15 AM' },
      { from: 'wes', text: "25.", time: 'Tue 5:16 AM' }
    ] },
    { t: 'p', text: "His mother called at seven. She said “Nineteen,” as if confirming a reservation, asked whether he was eating, and said she had a letter to write today to Kelsey’s Mamaw Jean which she was not going to discuss with him. (She had written *JEAN — 3/9* on the back of her hand a week ago Sunday, so as not to forget, and since then, Pam had reported on speaker, the two of them had talked on the telephone for forty-five minutes, which in his mother’s system did not excuse the letter.) Teddy got the phone for the last twenty seconds. “You’re *old,*” Teddy said, with satisfaction, and gave it back. Her card, a week in his desk drawer under orders, he opened on the stair before his eight o’clock. Green pen. *Opened on time, I trust. — Mom.* Then classes happened, the way they do on birthdays, exactly as if they were not." },

    { t: 'card', kind: 'time', text: "7:40 PM" },
    { t: 'p', text: "Kristen was on the desk, not Dani. Tuesday was Dani’s, four to eight, but Kristen had taken the last hour of it, and sat in Dani’s chair with Dani’s red pen in the cup and the look of somebody holding a thing for somebody else." },
    { t: 'p', text: "She saw him come down the stair and put two things on the counter, squared to the edge, like evidence." },
    { t: 'p', text: "The first was a card in a plain white envelope. On the front, in black ballpoint, in a hand he had known since he was fifteen, it said:" },
    { t: 'beat', text: "*19.*" },
    { t: 'p', text: "No name. Inside, a plain card, and in the middle of the blank, in the same pen, small, as if entered on a chart:" },
    { t: 'beat', text: "*me: 6.*" },
    { t: 'p', text: "Hannah did not come to girlfriends’ parties. It was a rule of hers, and she kept her rules. She had brought the card to the desk at four, Kristen said, in scrubs, and left without sitting down. In all the Mondays of numbers it was the first she had ever given him of her own." },
    { t: 'set', fx: { flag: { hannahCard: true } } },
    { t: 'p', text: "The second thing was a pink slip, one of the ones from the drawer. Red capitals, ruled underneath with a single straight line:" },
    { t: 'beat', text: "*HBD CARMEL. SIGN FOR IT.*" },
    { t: 'p', text: "Kristen turned the desk log round on the counter so that it faced him, and laid the pen across it." },
    { t: 'p', text: "“She says you gotta sign for it.”" },
    { t: 'p', text: "He signed. *W. Kincaid, 7:41.* Kristen turned the log back round and looked at the signature as if she would be asked about it." },
    { t: 'p', text: "“She’s still mad,” Kristen said." },
    { t: 'p', text: "“I know.”" },
    { t: 'p', text: "“It’s still your birthday.”" },
    { t: 'p', text: "He folded the slip once and put it behind his student ID, with the other one, and the card in his inside pocket, and said thank you, and Kristen said “Yeah, well,” which was Dani’s, and which she had clearly been told to say." },
    { t: 'set', fx: { flag: { daniHBD: true } } },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
      { from: 'kelsey', text: "at kroger w the truck. theyre LOST. dont eat. DONT.", time: 'Tue 7:55 PM' }
    ] },

    { t: 'card', kind: 'time', text: "8:00 PM · PHI LAMBDA NU" },
    { t: 'p', text: "He went in by the front door, with his key." },
    { t: 'p', text: "Drew had handed it to him three weeks ago with the live-in card. He had come to parties at this house before, in the fall, as a guest, as a pledge, as a man in abeyance, and he had come in the back, or through the kitchen. He put the key in the front door at eight o’clock on his birthday and turned it, and the door opened on the whole house, and the house turned round and saw him and made a noise." },
    { t: 'p', text: "He threw his coat on the banister, where everybody’s coats went. Nobody used the iron hooks by the door. They ran along a board by the frame, a row of them, black, and they were empty, the way they had been all year." },
    { t: 'p', text: "Sully, by the stairs with a plastic cup of water, lifted it an inch at him and said nothing, which from Sully was a second text." },
    { t: 'p', text: "The floor was all there. They had walked over from Briscoe in a body and taken the big front room the way a tide takes a beach. Isaiah by the fireplace, holding himself a little differently since Saturday, as if he had grown forty seconds taller and was getting used to the ceiling. Juice with his arm still in the sling, eating chips with the other hand. Naveen filming nothing, for later. Owen, who had said in February that he could not walk into a house this spring, any house, had walked into this one, and said at the door, to nobody, “It’s not a house. It’s a birthday,” and had been nobody’s cause tonight, and was eating a pickle." },
    { t: 'p', text: "And Trevor, the overnight desk, a thermos-and-crossword man who did not come to parties, had come to this one, with the sign rolled under his arm in butcher paper. He climbed onto a dining chair in front of the mantel with a roll of masking tape round his wrist like a bracelet and put it up. It went up crooked and he made it straight. In his capitals, a foot high:" },
    { t: 'beat', text: "KINCAID IS 19\nTHIS IS A LEGAL DOCUMENT" },
    { t: 'p', text: "As it went up, somebody’s laptop on the piano started “Home,” the whistled one that had been on a lot of laptops since January, and half the room sang it badly and the other half shouted at the first half, and Trevor got down and looked at the sign from the middle of the rug with his arms folded, and nodded once, like a man who had notarized it." },
    { t: 'p', text: "Through the arch, on the dining-room table, Brick had a plate with a single dill pickle on it, sliced lengthwise nearly to the stem and spread in a fan, and stuck in the uncut end a toothpick with a paper flag:" },
    { t: 'beat', text: "*FANNED.*" },
    { t: 'p', text: "Brick stood beside it with his hands behind his back, waiting to be asked." },

    { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
      { from: 'nora', text: "ok.", time: 'Tue 8:03 PM' },
      { from: 'nora', text: "happy birthday", time: 'Tue 8:04 PM' }
    ] },
    { t: 'p', text: "A minute apart. He could see the minute: Nora on the third stair in Carmel, sending the first one, which was the one that was hers, and then sitting with it, and deciding, and sending the other." },
    { t: 'choice', id: 'e10m12_nora', style: 'phone', app: 'sms', owner: 'wes', thread: 'nora', time: 'Tue 8:05 PM', prompt: "*Nora. One minute between the two.*", options: [
      { tag: 'Thanks', text: "“thanks nor”", sms: "thanks nor",
        fx: { flag: { noraBday: 'thanks' } },
        blocks: [
          { t: 'p', text: "Nothing came back. Nothing was supposed to. He put the phone away." }
        ] },
      { tag: 'ok.', text: "“ok.”", sms: "ok.",
        fx: { flag: { noraBday: 'ok' } },
        blocks: [
          { t: 'p', text: "Nothing came back at once. He put the phone away." }
        ] },
      { tag: 'More', text: "“you’re allowed to say more than ok”", sms: "you’re allowed to say more than ok",
        fx: { flag: { noraBday: 'more' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'nora', text: "i know. ok.", time: 'Tue 8:06 PM' },
            { from: 'nora', text: "happy birthday wes", time: 'Tue 8:07 PM' }
          ] },
          { t: 'p', text: "Another minute between them. He put the phone away." }
        ] }
    ] },

    { t: 'card', kind: 'time', text: "8:10 PM" },
    { t: 'p', text: "Isaiah came across the room holding his own phone out in front of him at arm’s length, on speaker, the way you would carry something that might spill." },
    { t: 'p', text: "“It’s for you,” Isaiah said. “He called *me.* He said your line’s a birthday line and he don’t trust it.”" },
    { t: 'p', text: "“*You’re OLD,*” said the phone, at a volume that turned heads at the piano. “*Game eight is SATURDAY.* And you owe me a *dollar.* USA *lost.* I have it in *writing.*”" },
    { t: 'p', text: "“I know USA lost, Ted.”" },
    { t: 'p', text: "“Then *pay.*” A pause, and a rustle, as of a boy changing ears. “Is Isaiah there?”" },
    { t: 'p', text: "“I’m holding the phone,” Isaiah said." },
    { t: 'p', text: "There was a silence in Carmel, of a boy who had prepared remarks and lost them." },
    { t: 'p', text: "“Forty seconds,” Teddy said finally, in a different voice." },
    { t: 'p', text: "“Forty seconds,” said Isaiah." },
    { t: 'p', text: "“Okay,” said Teddy. “Okay. Bye.” And hung up, overwhelmed, without saying happy birthday, which Wes understood to have been covered by *old.*" },

    { t: 'card', kind: 'time', text: "8:15 PM" },
    { t: 'p', text: "Colin called the room to order with the house gavel, the one he never used. He used it. He knocked it three times on the mantel under Trevor’s sign. The room went quiet the way that room went quiet for Colin, not all at once but in a spreading circle, as if somebody had dropped a stone in it." },
    { t: 'p', text: "He had a sheet of paper. He put on the glasses he did not need, and read from it." },
    { t: 'p', text: "“The chair has a motion. That Lincoln Zhou, who was denied a bid by this house by two votes in October, and who has since, without a bid, run this house’s phone bank, kept its spreadsheet, managed a co-ed volleyball team to a championship and opened a restaurant, be named, by this house, House Statistician. Non-Member. For Life.”" },
    { t: 'p', text: "Lincoln was on the piano bench. He did not move. He had his hands on his knees and his face had gone entirely still, the way a face goes when a man has prepared for every outcome but one." },
    { t: 'p', text: "“Is there a second.”" },
    { t: 'p', text: "Every brother in the room said *second* at once." },
    { t: 'p', text: "“All in favor.”" },
    { t: 'p', text: "The hands went up. Tack’s, flat, like an oath. Sully’s. Drew’s. Brick put up both, and then stood on a chair, and was told by Colin he would be counted once, and said that was all he had ever asked." },
    { t: 'p', text: "“Opposed.”" },
    { t: 'p', text: "Nothing. The laptop on the piano had stopped between songs. You could hear the radiator." },
    { t: 'p', text: "“Thirty to nothing,” said Colin. “The motion carries.”" },
    { t: 'p', text: "“Thirty,” Lincoln said from the piano bench, in a voice not quite his own. “I counted.”" },
    { t: 'p', text: "Then Tack came out of the hall from the direction of the bunker stair with a thing in his hand. It was a white coffee mug, new, with LINCOLN printed on it in black capitals, spelled right, which he had checked twice at the counter of a shop on Kirkwood that did lettering in three days and spelling in its own time. He did not give it to Lincoln. He walked past him, through the room, to the front door, to the row of iron hooks that nobody used, and he hung it by its handle on the fourth hook from the door, and straightened it, so that the name faced out." },
    { t: 'p', text: "“So he sees it comin’ in,” Tack said, and went back toward the stair, and that was the speech." },
    { t: 'p', text: "Everybody looked at Lincoln. Lincoln stood up. He opened his mouth and closed it. He put one hand flat on the piano as if for balance, and looked at the mug on its hook across the room, and said, with great care, in a voice with a crack down the middle of it like a plate:" },
    { t: 'p', text: "“The quorum is not able to speak at this time.”" },
    { t: 'p', text: "He sat down. The room came apart. Juice hit the piano with his good hand. Somebody put “Home” back on. Isaiah, who was standing nearest, put one hand on Lincoln’s shoulder and left it there for a while without looking at him, the way you hold a ladder." },
    { t: 'set', fx: { flag: { lincolnTitle: true }, log: "Tue Mar 9. Thirty to nothing. Lincoln has a mug on a hook." } },
    { t: 'if', cond: "(s['lincoln.bond'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'lincoln.bond': 1 } } } ] },

    { t: 'card', kind: 'time', text: "8:25 PM" },
    { t: 'p', text: "Naveen, at the front window, with the curtain held back an inch: “There’s a girl on your porch with a pie. She’s not ringing.”" },
    { t: 'p', text: "He went out." },
    { t: 'p', text: "Ruth Ann Yoder stood on the porch in her long gray coat, buttoned to the top, with a pie held in both hands at the level of her belt, looking at the door. It was his mother’s Pyrex, the clear one, the one from the end of the counter in Carmel that had gone out full on a Sunday and was meant to come home clean. It had come back to this street full again, of something of her own: a cherry pie with a lattice top, woven as tight as a basket. She had stood on this porch before. This made four times. She had never rung the bell." },
    { t: 'p', text: "“Hi,” he said." },
    { t: 'p', text: "“Happy birthday.” She did not move toward the door. She looked at it, and then at him, and then she said what she had come out of the dark to say, as plainly as she said everything, in the order she had put it in on the walk over." },
    { t: 'p', text: "“**I counted forty-nine. Then a week of none, and one I do not count because it was mine. Then three. I am not going to tell you what the number is for. I think you should know there is one.**”" },
    { t: 'p', text: "Inside, the house was singing along to something." },
    { t: 'p', text: "He did not ask." },
    { t: 'p', text: "She saw him not ask. She gave a small nod, one inch, the nod of a person whose estimation has been confirmed and who will not make a fuss about it." },
    { t: 'p', text: "Then she shifted the pie a little in her hands, the way she had shifted the T-shirt from one arm to the other on the steps of Read, two weeks ago, when he had asked her, three-quarters in fun, what got it to two." },
    { t: 'p', text: "“You asked me what gets it to two. I did not know. A week ago tonight I gave away something you gave me, and nobody made me. And I have carried a pie in a dish from your mother’s kitchen to a house of men, at night, and I am going to walk into it.”" },
    { t: 'p', text: "She looked at the door. Behind it somebody was shouting the word *Lincoln* in rhythm, and somebody else was shouting at him to stop." },
    { t: 'p', text: "“**It is two.**”" },
    { t: 'p', text: "He opened the door for her. She went in past him holding the pie out in front of her like a document to be entered into the record, and the room saw her and was loud about her, and she bore it. She went straight to the piano bench, where Lincoln was, and sat down beside him, and somebody brought her a knife and a paper plate, and she cut a piece of her own pie and ate it with a plastic fork, sitting very straight, and began to talk to Lincoln about his title, as one professional to another." },
    { t: 'set', fx: { flag: { ruthTwo: true }, log: "Tue Mar 9. Ruth Ann on the porch with a pie. It is two." } },
    { t: 'if', cond: "(s['ruthann.bond'] || 0) < 13", then: [ { t: 'set', fx: { stat: { 'ruthann.bond': 1 } } } ] },

    { t: 'if', cond: "f.noraBday === 'ok'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
        { from: 'nora', text: "ok.", time: 'Tue 8:30 PM' }
      ] },
      { t: 'p', text: "A second one. Same two letters, same period. He knew that one. That was the pleased one." }
    ] },
    { t: 'if', cond: "f.noraBday === 'thanks' || !f.noraBday", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
        { from: 'nora', text: "teddy says ur old", time: 'Tue 8:31 PM' }
      ] },
      { t: 'p', text: "Which was a reply. Which was, from the third stair, a great deal." }
    ] },

    { t: 'card', kind: 'time', text: "8:38 PM" },
    { t: 'p', text: "Headlights came round the side of the house and went slowly across the front-room ceiling, the way lights go when somebody is looking for a place to park a thing too big for the lot." },
    { t: 'p', text: "Isaiah was at the window. He held the curtain back with one finger and looked out for a while, without expression, the way he looked at a defense." },
    { t: 'p', text: "“There’s a truck out here,” Isaiah said, “says ARNETT AND SONS.”" },
    { t: 'p', text: "On the piano somebody’s laptop went from “Home” to “Tik Tok” without asking anyone, the song six porches had played at once on Bid Day in January, a half-beat apart, and the floor knew every word of it and was obliged to prove so. Wes was already moving, through the hall, past the banister and the coats and the row of hooks with one white mug on it, to the front door." }
  ],
  next: 'birthday_truck'
});
