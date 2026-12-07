// S3E10 desk_open — "The Desk Is Open" — TIER-1 (Group A, the desk). Sat Mar 6, 4:05 PM - Sun Mar 7, 12:20 AM.
// 4:05 THE WALK past Kappa Rho (initiation at four): every ground-floor curtain drawn, no sound, a car in the drive with a national's
// sticker. e10c9_krhoWalk stop (the bare tree, forty seconds not counted, the beagle man: "Afternoon.") / past [canon]. No interior on
// either road; nobody from the house sees him.
// 9:14 PM, Briscoe 4N-12: the Saturday desk text VERBATIM (bible), signed "— C." (the only signed text of the episode). e10c10_deskOpen
// (phone): standing [canon] -> "Noted. Eleven forty-five." / all -> "That is not how a desk works. Eleven forty-five." / nothing -> (a
// pause long enough to see) "The desk is aware of the precedent. Eleven forty-five." (identical on ASK; the ASK stinger waits for #51).
// P30 [SEALED] + the Read coda: ONE exterior cutaway in two rooms, UNDER 300 WORDS together. Bernie's 1970s badge from Dot Pemberton's
// drawer ("Huh."); Kasia's septum ring at the first allowed minute; the back stair: white, the gold badge, the BlackBerry an hour back;
// the screen shows "L."; she sits on the third step; "…Bird? Did they feed you? They never fed us." / "Hi." Her free hand flat on the
// step. Face never given a feeling. Read, 11:20 PM: the garment bag; the made-up second bed; Ruth Ann, not turning, VERBATIM; "Thank you."
// 11:45 PM #51: the north stair; she is in the Saab behind Read, blower on, radio OFF ("Dreams" does not play). Opens on lastCrack
// 'saturday': "Saturday." "Saturday." Then "The desk is open." The shorter handbook; a registered function on Tuesday on Jordan Avenue,
// eight to midnight, learned from Facebook, from a Kelsey Arnett, eleven exclamation points (Kelsey's event WES IS 19!!!); she does not
// say whether she will come. His report in order: Isaiah's one of two ("Enter the one."); Kelsey initiated, cried on Tori ("The desk is
// glad. Tell her so from the desk."); Hannah's practical ("The desk approves of Mr. Jenkins's nurse."); DANI FILED TRUTHFULLY: "Dani
// knows about the calls. I told her. Tuesday." / "And court four. That I told you." / "Thank you for filing it." ASK road only: "The
// source asked a question on Thursday. The desk has not forgotten that it did not answer." "You don't have to." "No. It does not."
// TALK road: Thursday is not mentioned by either of them. She tells nothing of the stair, the telephone or "L." Close "Good night,
// Kincaid." 12:20 AM. calls.count +1 -> 51. No interior about her; no "more to say"; no "Wes"; no "Caroline".
// Flags: krhoWalk, deskOpenReply, cInitiated, bernieBadge, birdAnswered [SEALED].
PART('desk_open', {
  title: "The Desk Is Open",
  location: "Jordan Avenue; Briscoe Quad, 4N-12 and the north stair",
  time: 'Sat Mar 6, 2010 · 4:05 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Kappa Rho initiated at four." },
    { t: 'p', text: "He had no reason to be on that block. He was on it anyway, at five past, coming down Jordan Avenue the long way from Assembly Hall, an hour out, with his ears still ringing from the last forty seconds of overtime and his voice gone somewhere around the second free throw, on the way to nothing in particular. It was on the way to nothing. That was the only thing it was on the way to." },
    { t: 'p', text: "An hour back the hall had emptied in red, people coming down the steps in clumps and saying *eleven* to each other, eleven straight, the way you say the length of a bad winter once it is over. A man in a striped overall had been selling the last of somebody’s programs for a dollar. A boy with his face painted had been explaining overtime to his grandmother, who had watched it. Wes had walked out of all of it by streets he did not need, and come down to Jordan, where it was quieter, and the afternoon had the flat, clean light of a day that had not decided yet what month it was." },
    { t: 'p', text: "The house was the big white one with the columns, and every curtain on the ground floor was drawn. Not half drawn, the way a house draws them in the afternoon against the sun; drawn all the way, edge to edge, the way you draw them against people. There was no sound from it. No music, no voices, no door. A long car was parked in the drive with a sticker in its back window, a crest and three Greek letters and the word NATIONAL, as if somebody might otherwise mistake it for a car that belonged to a person." },
    { t: 'choice', id: 'e10c9_krhoWalk', style: 'action', prompt: "*The house is shut. The sidewalk keeps going.*", options: [
      { tag: 'Stop', text: "Stop across the street.",
        fx: { flag: { krhoWalk: 'stop' }, log: "Sat Mar 6. Stopped across the street from the Kappa Rho house." },
        blocks: [
          { t: 'p', text: "He stopped on the far sidewalk, under a tree that had not got its leaves yet, and stood there with his hands in his coat. He did not count how long. It was about forty seconds." },
          { t: 'p', text: "The curtains did not move. Nothing came out of the house: not a sound, not a light going on, not a girl at a window. It sat there being a house." },
          { t: 'p', text: "A man in a Purdue windbreaker came along the sidewalk with a beagle on a long red leash. The beagle was very interested in the tree. The man was not interested in anything. “Afternoon,” he said." },
          { t: 'p', text: "“Afternoon,” Wes said." },
          { t: 'p', text: "That ended it. The beagle finished with the tree. Wes walked on." }
        ] },
      { tag: 'Keep walking', text: "Keep walking.",
        fx: { flag: { krhoWalk: 'past' }, log: "Sat Mar 6. Walked past the Kappa Rho house. I didn’t stop." },
        blocks: [
          { t: 'p', text: "He did not slow down. He did not look at the windows. He looked at the street, at the cars parked along it and a lost glove somebody had set on a hydrant, and he was at the corner before he would have reached the door." }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "9:14 PM" },
    { t: 'p', text: "4N-12 smelled like Icy Hot. Isaiah was asleep on top of his covers at a quarter past nine on a Saturday night, in his warm-ups, with a bag of frozen peas balanced on one knee that did not need it and the game ball, which he had not been given, because walk-ons are not given the game ball, nowhere in the room. He had been given a box score by a student manager. It was on his desk under a can of Sprite, flattened. His line was one row long." },
    { t: 'p', text: "Everybody’s phones were back. Wes had heard it happen all evening through the walls and the windows, a whole campus of girls getting their lives back at once: a scream from the courtyard at half past eight, then a run of them, and Kelsey’s at brunch already, eleven texts in a row, the eleventh just *BUD*." },
    { t: 'p', text: "At 9:14 the phone went on the desk." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "The desk is open. The desk has read the handbook for initiated members. It is nine pages shorter. It has a telephone. It finds it has rather a lot to file and does not know yet which of it is for the record. — C.", time: 'Sat 9:14 PM' }
    ] },
    { t: 'p', text: "He read it standing up. Then he sat down on his bed, across from the peas, and read it again." },
    { t: 'p', text: "It was the longest thing she had ever sent him. It was signed. She had not signed a text since the fall; the desk did not need to sign things, the desk was the desk. He looked at the *C.* for a while, the dash in front of it, which she had gone to the trouble of making a long one." },
    { t: 'p', text: "Then he typed four different answers with his thumb and deleted three of them, and Isaiah said, from under the peas, without opening his eyes, “Send one,” and turned his face to the wall." },
    { t: 'choice', id: 'e10c10_deskOpen', style: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', time: 'Sat 9:16 PM', prompt: "*The desk is open.*", options: [
      { tag: 'Standing by', text: "“The source is standing by.”", sms: "The source is standing by.",
        fx: { flag: { deskOpenReply: 'standing' }, log: "Sat Mar 6. The desk was open again. The source stood by." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "Noted. Eleven forty-five.", time: 'Sat 9:16 PM' }
          ] }
        ] },
      { tag: 'File it all', text: "“File all of it. The source will sort.”", sms: "File all of it. The source will sort.",
        fx: { flag: { deskOpenReply: 'all' }, log: "Sat Mar 6. The desk was open again. I told it to file everything." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "That is not how a desk works. Eleven forty-five.", time: 'Sat 9:17 PM' }
          ] }
        ] },
      { tag: 'Nothing', text: "“File nothing. Talk about nothing.”", sms: "File nothing. Talk about nothing.",
        fx: { flag: { deskOpenReply: 'nothing' }, log: "Sat Mar 6. The desk was open again. I asked for nothing." },
        blocks: [
          { t: 'p', text: "The screen sat there. Long enough to see it sit." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "The desk is aware of the precedent. Eleven forty-five.", time: 'Sat 9:19 PM' }
          ] }
        ] }
    ] },
    { t: 'card', kind: 'location', text: "Kappa Rho · the back hall · 9:40 PM" },
    { t: 'p', text: "Bernie Travers stood in the back hall in white, with a badge on her dress that had come out of Mrs. Pemberton’s drawer of returned ones, because the new ones cost what they cost. It was from the seventies. The gold had gone soft at the edges, from somebody else. She looked down at it." },
    { t: 'p', text: "“Huh.”" },
    { t: 'set', fx: { flag: { bernieBadge: true, cInitiated: true } } },
    { t: 'p', text: "Kasia was at the hall mirror, putting her septum ring back in at the first minute she was allowed to." },
    { t: 'p', text: "On the back stair Caroline sat in white, with the gold badge on her collar and the BlackBerry in her hand, an hour back. It rang. The screen said *L.*" },
    { t: 'p', text: "She sat down on the third step before she answered." },
    { t: 'p', text: "A woman’s voice, wry, with a kitchen behind it: a pan, a radio, a tap running. “…Bird? Did they feed you? They never fed us.”" },
    { t: 'p', text: "“Hi.”" },
    { t: 'p', text: "Her free hand went flat on the step beside her." },
    { t: 'set', fx: { flag: { birdAnswered: true } } },
    { t: 'card', kind: 'location', text: "Read Center · 11:20 PM" },
    { t: 'p', text: "Caroline came in with a garment bag over her arm. The second bed had been empty since Monday and had been made up every morning anyway, hospital corners." },
    { t: 'p', text: "Ruth Ann was at her desk. She did not turn round." },
    { t: 'p', text: "“I did not read it. I am telling you so that you will not have to wonder.”" },
    { t: 'p', text: "“Thank you.”" },
    { t: 'p', text: "Caroline hung the garment bag on the closet door and went out again with her keys." },
    { t: 'card', kind: 'time', text: "11:45 PM" },
    { t: 'p', text: "He went out at twenty to. He went out early because he had been going out early since January and had never once been early enough for the desk, which rang when it said and not a second after, and he liked to be on the step when it did. He had the Hamilton on. He watched the second hand go round twice, which was a thing he had not done all week, because all week there had been nothing for it to go round toward." },
    { t: 'p', text: "The north stair at Briscoe had a window on every landing and a radiator under each window, and the radiator between three and four knocked once every few minutes like somebody downstairs with a question. He sat on the step above it with his back against the cinderblock. It was a quarter to twelve. The phone lit at a quarter to twelve." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: '11:45 PM' }
    ] },
    { t: 'p', text: "She was in the car. He knew the car by now the way you know a room with your eyes shut: the blower, on low, and the tick of the engine settling, and under it a kind of padded quiet, the Saab’s own. The radio was off. He could hear that it was off." },
    { t: 'p', text: "“**Saturday.**”" },
    { t: 'p', text: "“Saturday.”" },
    { t: 'p', text: "That was the whole of it. Neither of them did anything else with it. She let a breath of the blower go by." },
    { t: 'p', text: "“**The desk is open.**”" },
    { t: 'p', text: "“The source heard.”" },
    { t: 'p', text: "“The desk has read the handbook for initiated members, as reported. It is nine pages shorter. The desk has been through all nine to see what was taken out, and it would like the source to know that most of it concerned where a member may be, and when, and with whom, and that it is gone.” A page turned; she had the notebook. “**The desk is informed that a member in good standing may be seen at a registered function. It is told there is one on Tuesday, on Jordan Avenue, from eight until midnight. It has been told by Facebook, by a Kelsey Arnett, with eleven exclamation points.**”" },
    { t: 'p', text: "“Which nine.”" },
    { t: 'p', text: "“Page fourteen. *A new member shall not be seen in the company of a gentleman not her escort in any public place within one mile of the chapter house after the hour of ten.* Page fourteen is gone.” The page turned. “Page fifteen, which defined *escort*, is also gone, being now without a purpose. Page sixteen concerned slacks. The desk will not speak of page sixteen.”" },
    { t: 'p', text: "“The desk has a mile now.”" },
    { t: 'p', text: "“The desk has whatever it is not forbidden, which is a great deal more than a mile, and it has been told so in writing.” A breath of the blower. “It does not propose to spend it all at once. It is not a sailor on leave.”" },
    { t: 'p', text: "He laughed. He could not help it. Kelsey had made the event on Wednesday from the lounge computer at Teter and called it WES IS 19!!!, and invited everybody she had ever met at a table, and every one of them had told him so." },
    { t: 'p', text: "“Eleven,” he said." },
    { t: 'p', text: "“The desk counted them twice. There are three in the title and eight in the description, distributed without regard to need.” A pause. “The desk has been following the story. It finds the coverage enthusiastic.”" },
    { t: 'p', text: "She did not say whether she was coming. He did not ask. The radiator on the landing knocked once and thought better of it." },
    { t: 'p', text: "“The source,” she said." },
    { t: 'p', text: "He had them in order. He gave them to her in order." },
    { t: 'p', text: "“Item. Isaiah played. Last forty seconds of overtime, Senior Day, the lead was safe. He got a rebound off a long miss, the way he gets them at five-fifteen, and got fouled, and went to the line. One of two. The first one went in and the building came apart. The second one rimmed out. He jogged back and didn’t look up.”" },
    { t: 'p', text: "“**Enter the one.**”" },
    { t: 'if', cond: "f.isaiahAfter === 'reggie'", then: [
      { t: 'p', text: "“His dad was in row nine. He stood up when Isaiah checked in and he didn’t sit down again. After, he said, *I been saving him the trip. Twenty-four years.* He didn’t explain it. I didn’t ask.”" },
      { t: 'p', text: "The blower ran a while on the line." },
      { t: 'p', text: "“Enter that as well,” she said. “On the same line as the one.”" }
    ], else: [
      { t: 'p', text: "“I went down to the rail and yelled *one of two* at him when he came off. He pointed at me. He didn’t break stride. He said, *Don’t narrate.*”" },
      { t: 'p', text: "“The desk agrees with Mr. Booker. It so often does.”" }
    ] },
    { t: 'p', text: "“Entered. He’s asleep with a bag of peas on the wrong knee.”" },
    { t: 'p', text: "“The desk would expect him to be prepared for an injury he does not have. Go on.”" },
    { t: 'p', text: "“Item. My brother texted at two-forty. He watched it on television in the den with the sound up. All lower case. *tell isaiah forty seconds is a lot.*”" },
    { t: 'p', text: "“It is a lot.” She said it at once, without the desk in it, and then put the desk back. “The desk concurs with the junior correspondent in Carmel. Forty seconds is a great deal of time to a person who has been waiting all season for it. The desk has it on good authority. Go on.”" },
    { t: 'p', text: "“Item. Kelsey was initiated last night. They came down the steps on Third Street at half past ten, all in white. She was the fourth one out. She can’t tell me anything. She says it was so pretty. She cried on Tori, and Lindsay cried on her.”" },
    { t: 'if', cond: "f.sidewalkQ === 'lindsay'", then: [
      { t: 'p', text: "“Lindsay had to sit down on the stairs. She says it was allergies. She said it to my face.”" }
    ] },
    { t: 'p', text: "“I had a sunflower. From the grocery store on Third. A dozen guys out there with roses in cellophane, and me with a sunflower with the price sticker still on it. She saw the sunflower before she saw me. She peeled the sticker off and stuck it on her wrist. It was still on there at breakfast.”" },
    { t: 'p', text: "There was a pause on the line of the kind she made when she was writing something down in full." },
    { t: 'p', text: "“The desk would like the price.”" },
    { t: 'p', text: "“It was on the sticker. She has the sticker.”" },
    { t: 'p', text: "“Then the price is filed on the wrist of the third party, which is the best place the desk can think of to file a price.” The pencil. “It is a better review than anything got from the dozen in cellophane.”" },
    { t: 'p', text: "“**The desk is glad. Tell her so from the desk.**”" },
    { t: 'p', text: "“I will.”" },
    { t: 'p', text: "“The desk has followed that story since a flip-cup table. It considers this a satisfactory development and a well-reported one.” Another page. “Go on.”" },
    { t: 'p', text: "“Item. Hannah passed her practical. Vitals, a sterile dressing, and a bed bath on a mannequin named Mr. Jenkins. She says Mr. Jenkins has no dignity left. She says she did what she could for him.”" },
    { t: 'p', text: "“**The desk approves of Mr. Jenkins’s nurse.**”" },
    { t: 'p', text: "He had one more. He had known since Tuesday at eight o’clock that he would have it, and he had carried it through the week with no desk to put it on, the way you carry a thing in your coat that you mean to hand somebody. He said it the way he had said the others." },
    { t: 'if', cond: "f.daniDec13Slip === 'id'", then: [
      { t: 'p', text: "His wallet was in his back pocket, against the step. Behind his student ID, folded once, with Pam’s five dollars and two inches of an ICU visitor list, there was a pink slip in red capitals. He did not take it out." }
    ] },
    { t: 'p', text: "“Item. Dani knows about the calls. I told her. Tuesday.”" },
    { t: 'p', text: "The blower. The tick of the engine, settling." },
    { t: 'p', text: "“And court four. That I told you.”" },
    { t: 'p', text: "The pause was longer. He did not fill it. Through the glass of the landing window the lot was empty under its lights, and across it a girl was walking a suitcase home from somewhere, late, the wheels loud on the cold blacktop." },
    { t: 'p', text: "“**Thank you for filing it.**”" },
    { t: 'p', text: "That was all she said about it. She did not say anything else, and she did not turn a page." },
    { t: 'p', text: "“That’s the file,” he said." },
    { t: 'p', text: "“Received.” Then, in the same voice, a little drier: “The desk notes that it has been initiated. It has a badge. The badge is gold, and is worn on the collar, and is said to have cost what it cost.”" },
    { t: 'p', text: "“Congratulations.”" },
    { t: 'p', text: "“**Received.**”" },
    { t: 'if', cond: "f.nothingCall === 'ask'", then: [
      { t: 'p', text: "They went on a while about nothing. A sister of hers who had cried at the wrong moment, magnificently, into a candle; a boy explaining overtime to his grandmother; the proper way to hang a garment bag. And then, near the end, when he thought she was about to close the desk, she said it in the voice of an item that had been waiting at the bottom of the pile." },
      { t: 'p', text: "“**The source asked a question on Thursday. The desk has not forgotten that it did not answer.**”" },
      { t: 'p', text: "“You don’t have to.”" },
      { t: 'p', text: "“No,” she said. “It does not.”" },
      { t: 'p', text: "Nothing more. The blower ran." }
    ], else: [
      { t: 'p', text: "They went on a while about nothing." },
      { t: 'p', text: "“The desk will not describe the ceremony,” she said, “which is no one’s business and is very old. The desk will say that a sister cried at the wrong moment. Magnificently. At length. Into a candle. The desk will not say which moment, and the source is not to guess.”" },
      { t: 'p', text: "“I wasn’t going to guess.”" },
      { t: 'p', text: "“The source’s face was guessing. The desk could hear it.”" },
      { t: 'p', text: "He told her about the boy with the painted face on the hill after the game, explaining overtime to his grandmother, who had watched it, and who had let him, all the way down to the corner. She told him the proper way to hang a garment bag, which was not the way anybody did it, and he said he did not own a garment bag, and she said the desk had assumed as much and was preparing him for a future in which he did. Neither of them said anything about Thursday. It was the only thing they did not say anything about." }
    ] },
    { t: 'p', text: "At twenty past twelve the blower went up a notch and came down again, as if she had reached for it and changed her mind." },
    { t: 'p', text: "“**Good night, Kincaid.**”" },
    { t: 'p', text: "“Good night, Whitlock.”" },
    { t: 'beat', text: "*35:02*" },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, log: "Sat Mar 6, 11:45 PM. Call fifty-one. The desk was open." } },
    { t: 'p', text: "He stayed on the step a while with the phone in his hand, over the radiator, which knocked once more and then gave it up for the night. Then he went down the hall to 4N-12, where Isaiah had turned over in his sleep and the peas had gone onto the floor, and he picked them up and put them back in the freezer, because somebody should." }
  ],
  next: 'oscars'
});
