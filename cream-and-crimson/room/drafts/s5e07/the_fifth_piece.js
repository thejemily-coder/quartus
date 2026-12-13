// S5E07 the_fifth_piece — "The Fifth Piece" — TIER-1 (Wes/Caroline, by phone). Thu Aug 19, 2010, 11:00 PM EDT. sc 11 of 26.
// The Kincaid kitchen table (user: he reads it at the Kincaid table at 11 PM while Teddy pretends to sleep on the couch). CALL #135
//   (not printed); calls.count +1 -> 135. RITUAL #5, the last of the summer: "Corrections." / "Desk." / he reads / "Your one note."
// SEAM WITH THE PAGE: pieces one to four were read to her from the BACK STEP (S5E04 x2, S5E05, S5E06). Tonight is the only one at the table.
//   Her count is therefore "Five. Four from a step and one from a table. I counted the table." (sheet: "Five. At that table.") Reported.
//   He reads on his laptop (the canon object of rituals 1-4); no family desktop is established on the page. Reported.
// The byline is never spoken in the house: he reads low and leaves off the top line. Teddy (12) is on the den couch; family framing only.
// E. Reade's piece: summary + TWO invented sentences in her voice (the word "one"; the man with the sandwich). Not about the governor.
// E6 read (§1.5 #17): s5e6Found (tell | straight | note) -> her question about whether he is in this one. ONE if-chain, all written. REAL SAVE: 'tell'
//   (s5e06 the_fourth_piece, Thu Jul 29: he stopped the reading: "That's me. With the buckets.").
// c8 s5e07c8_note (cut | keep | none) -> s5e7Note5; sets s5ReadeRitual5. wes.belief +1 on 'none' (guarded at 10).
// The column, touched ONCE, by her, and closed: "If there's a sixth, it won't be because you asked. I want that understood." / "Understood."
// Name budget: her "Wes" 1 (E7 4 of 6). His "Caroline": 0.
// Sheets (arithmetic, seam with sc 15): fridge *13 = 309 DAYS.*; pantry *TO BE VACATED IN 3 DAYS*.
// Needle-drop: the Cee Lo song (released Thu Aug 19, V), four seconds, no title, no lyrics.
// NEVER: the HOLD draft (sc 25's, hers alone); the promise; lyrics; "the column" raised by him.
// Flags: s5e7Note5, s5ReadeRitual5.
PART('the_fifth_piece', {
  title: "The Fifth Piece",
  location: "Carmel · the Kincaids’ kitchen table",
  time: 'Thu Aug 19, 2010 · 11:00 PM EDT',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "The other four had gone up at a minute past midnight, and he had read them at lunch off a tailgate. This one went up at eleven at night, because a verdict would not keep until morning, and so for once there was no tailgate. There was the kitchen table and the laptop, and the light over the stove." },
    { t: 'p', text: "The back step belonged to the mosquitoes by the third week of August. The house was down for the night. On the refrigerator the orange sheet said ***13 = 309 DAYS.*** On the pantry door the other one said ***TO BE VACATED IN 3 DAYS.*** Through the wide doorway to the den Teddy lay on the couch under an afghan, with the television turned down to nothing. He had one arm over his eyes, and he was breathing a good deal more evenly than anybody did who was asleep." },
    { t: 'p', text: "Wes read it once to himself at one minute past eleven. At four minutes past the phone lit on the table. He had it before it could ring." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Thu 11:04 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, flag: { s5ReadeRitual5: true } } },
    { t: 'p', text: "“Corrections.”" },
    { t: 'p', text: "“Desk,” he said, low." },
    { t: 'p', text: "“You are whispering. You are not on your step.”" },
    { t: 'p', text: "“Kitchen table. It’s all bugs out there. Teddy’s on the couch.”" },
    { t: 'p', text: "“Asleep?”" },
    { t: 'p', text: "Wes looked through the doorway. The arm had not moved. “He’s asleep the way a cat is.”" },
    { t: 'p', text: "“Then you will read it low, and you will leave off the top line. He may have the rest. There is nothing in it that a boy on a couch ought not to hear, which I cannot say of the trial.” A window was open on her end, and the sprinkler was going round. “I have not looked at it. You know the rule. You know the other one, too, about voices.”" },
    { t: 'p', text: "He read it." },
    { t: 'p', text: "He read it across the table to the dark window, with his voice down in his chest. The governor was in it for a single clause, going by behind glass. The rest was a sidewalk. She had a law student who had brought a folding stool every day for a fortnight and never once sat on it. She had a retired couple in matching visors, a sound man asleep on his feet, and a clock on a bank. Then she had the news itself, which she had not written as news." },
    { t: 'p', text: "*The word came out of the building on foot, a little ahead of the people who were paid to carry it, and it was a small word. One.*" },
    { t: 'p', text: "She had it go down the line from mouth to mouth, getting no larger. It ended at the back row, at a man in a delivery uniform who had been eating his lunch standing up." },
    { t: 'p', text: "*“That’s it?” he said, to no one; and of the four hundred people on Dearborn Street who were there to answer questions, not one of us had an answer for him.*" },
    { t: 'p', text: "There was one sentence after that, about the plaza at six, and who it belonged to once the trucks had gone. He read it, and stopped. In the den the breathing had gone still." },
    { t: 'p', text: "“*Us,*” he said." },
    { t: 'p', text: "“I was there. I was asked nothing, and I had no answer. It seemed dishonest to stand outside the count.” She let a pass of the sprinkler go by." },
    // E6 read (§1.5 #17): s5e6Found — what he did at the buckets clause in the flood piece (tell | straight | note). Her question
    //   about whether he is in this one. On 'tell' he told her outright in July; on 'straight' / 'note' he did not say it plainly.
    { t: 'if', cond: "f.s5e6Found === 'tell'", then: [
      { t: 'p', text: "“You will tell me if you are in it,” she said. “You do now. You stopped a reading in July to tell me so, and I have rather counted on it since.”" }
    ], else: [
      { t: 'if', cond: "f.s5e6Found === 'note'", then: [
        { t: 'p', text: "“You won’t tell me if you’re in it,” she said. “You will try to pass it off as a note, as you did in July, and I shall rule against you again. So I shall save us the motion.”" }
      ], else: [
        { t: 'p', text: "“You won’t tell me if you’re in it,” she said. “You read straight through the last one, and left me a half second to go on. So I shall ask outright, and save us both the half second.”" }
      ] }
    ] },
    { t: 'p', text: "“I’m not in it. I was running a float.”" },
    { t: 'p', text: "“No. You are not in it. I looked for somewhere to put you, and you were in Indiana with a floor. It is the first one since June that has had to stand up without you. I wished to see if it could.”" },
    { t: 'p', text: "“It stands up.”" },
    { t: 'p', text: "“That is a view. It is not the form.” He heard her sit straighter. “Marisol took out a semicolon and put in a full stop. It was the only semicolon I had on me that day. I have not got to forgiveness yet.” A page was squared against a desk. “Your one note.”" },
    { t: 'choice', id: 's5e07c8_note', style: 'dialogue', prompt: "*“Your one note.”*", options: [
      { tag: 'Cut', text: "“Cut the last sentence. The count’s the ending.”",
        fx: { flag: { s5e7Note5: 'cut' }, log: "Thu Aug 19, the kitchen table. I read her the courthouse piece. My one note: cut the last sentence; the count is the ending." },
        blocks: [
          { t: 'p', text: "“Cut the last sentence,” he said. “The plaza at six. You end on the man. *Not one of us had an answer for him.* That’s the count. Everything after it is you walking to the train.”" },
          { t: 'p', text: "The pencil turned over twice." },
          { t: 'p', text: "“I was walking to the train,” said Caroline. “I wrote it on the platform. I thought that it wanted a door to go out by.” A breath. “It does not. The man is the door. It is printed, and it cannot be helped, and I am going to mind it all the way to Bloomington.”" }
        ] },
      { tag: 'Keep', text: "“Keep the man with the sandwich.”",
        fx: { flag: { s5e7Note5: 'keep' }, log: "Thu Aug 19, the kitchen table. I read her the courthouse piece. My one note: keep the man with the sandwich." },
        blocks: [
          { t: 'p', text: "“Keep the man with the sandwich,” he said." },
          { t: 'p', text: "“He is printed. He cannot be got out now with a crowbar.”" },
          { t: 'p', text: "“I mean keep him. The next time there’s four hundred people looking at one door. Find the guy who’s eating lunch.”" },
          { t: 'p', text: "The pencil stopped. He knew, a second late, how near that had gone to a thing he had said on a Friday. He had not meant it to. He kept still and let her decide what it was." },
          { t: 'p', text: "“That is a note about a method,” said Caroline slowly. “It is not a note about a future. I shall take it as the first, because that is how it was offered. He is kept.”" }
        ] },
      { tag: 'None', text: "“No note. It’s done.”",
        fx: { flag: { s5e7Note5: 'none' }, log: "Thu Aug 19, the kitchen table. I read her the courthouse piece. I had no note. I told her it was done." },
        blocks: [
          { t: 'p', text: "“No note,” he said. “It’s done.”" },
          { t: 'p', text: "“You are permitted one. You have never declined it.”" },
          { t: 'p', text: "“I’ve never had one that was done. I went through it twice for a word. There isn’t one. I’m not going to make one up to keep the form.”" },
          { t: 'p', text: "The pencil was put down. It was a while before she spoke, and when she did her voice had less desk in it than usual." },
          { t: 'p', text: "“I have had a note from you on every piece that I have ever let you read. I had prepared to be corrected. I find that I do not know how to stand when I am not.” A breath. “Thank you. That is entered.”" },
          { t: 'if', cond: "(s['wes.belief'] || 0) < 10", then: [ { t: 'set', fx: { stat: { 'wes.belief': 1 } } } ] }
        ] }
    ] },
    { t: 'p', text: "“That was the last one that you will read me from that house,” she said." },
    { t: 'p', text: "He looked round the kitchen. He had not counted. There were boxes in the front hall, and a marker on a string, and he had not thought of this as a thing that ended with them. On Sunday his father would drive those boxes sixty miles south. Whatever she wrote next, she would write it in the same town as the room where he read it." },
    { t: 'p', text: "“Five,” said Caroline. “Four from a step and one from a table. I counted the table.”" },
    { t: 'p', text: "“It’s a good table.”" },
    { t: 'p', text: "“I have sat at it. I know which chair you are in.” She did; she had eaten at it in July. The sprinkler went round. When she spoke again she had picked each word up and looked at it first." },
    { t: 'p', text: "“If there’s a sixth, it won’t be because you asked. I want that understood, Wes.”" },
    { t: 'p', text: "“Understood.”" },
    { t: 'p', text: "He said it at once, and plainly, and he found that it was true. He had asked on Friday. He would not ask twice. Whatever she filed from Bloomington, or did not, she would file it past him and not through him, and he would read it on a Thursday like anybody else. He could live with that. It was a good deal better than a no." },
    { t: 'p', text: "“Then it is closed, and I shall not open it on the telephone again.” The desk came back into her voice like a coat going on. “Go to bed. You have a boy to carry up a stair, and he is going to be dead weight out of spite. Good night, Kincaid.”" },
    { t: 'p', text: "“Night.”" },
    { t: 'p', text: "He shut the piece. Under it was the mail. Sully had sent one line to everybody he had ever met, at 9:52, with no subject and no comment: a link, blue, and nothing else. Wes clicked it. A piano came out of the laptop, bright as a toothpaste ad, and a man’s voice, very happy; it was the Cee Lo song, and it had been in the world since that morning. The link had the title in it, which was warning enough. It got four seconds before Wes had the lid down on it." },
    { t: 'p', text: "The kitchen was quiet. The refrigerator hummed under its orange sheet." },
    { t: 'p', text: "“I already know that one, I was awake for it,” said Teddy, from the couch, without moving the arm." }
  ],
  next: 'walts_last'
});
