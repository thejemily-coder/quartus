// S5E06 timing_sheet — cap 900. Group D. Thu Jul 29, 2010, 5:40 PM EDT. Carmel: the Kincaid front hall, kitchen, back step, supper.
// B<-D seam: Piper's reply promises the mail she is "deciding if she's mad at" (data_plans: the iPhone 4 from Renee, arrived Tue Jul 27).
// E5 READ (P3): s5e5Laps (copy | checkers | road; REAL = road: he texted *lambda copies. only a three hour delay this time. every lap*
//   from the Skyway toll plaza at 6:19 PM CDT, S5E05 state_line). ONE if-block: her pencil note on the sheet; all three written.
//   She knows the three hours (the text said so); she does NOT know where it came from and does not ask.
// Address: Piper has never been given the Carmel address (ledger: she knows "north", not Wes's home). The page does not explain how she
//   found it; Wes notes she once found a job site with a napkin map from a Marathon (S5E05 lambda_lunch), and lets it go.
// Callbacks used (CALLBACK PLAN rows only): Doug/"Lambda"/tower (Piper's); Teddy's sheets (13 = 330; vacated in 24); "Hm." (Jim).
// "Rained." is NOT said by Wes here; it is reported as Garland's word (the beat's crew word). Walt's new line: the dawn pours.
// NEVER: Nora or Teddy learning who sent it; "Who's Doug"; Ellen remarking; Teddy asking who Lambda is.
// c2 s5e06c2_timing (scored | sorry | teddy) -> s5e6Timing. No fx.
PART('timing_sheet', {
  title: "Timing Sheet",
  location: "Carmel · the Kincaid front hall and kitchen",
  time: 'Thu Jul 29, 2010 · 5:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "By Thursday the word had been round the crew and come back as property. Garland used it for anything he did not mean to answer: where the second-level drawings had gone, whether Wanda had heard about the girl with the tenderloins, who had left the ladder on the wrong wall. *Rained,* he said, and squinted at a sky with nothing in it, and went on tying. It was ninety and some by two every day that week. By three the steel would print a man through his glove. On Wednesday Walt came out of the trailer, read something off the clipboard that was not on the clipboard, and said, “Pours go at five from Monday. Bring a light.” Then he went back in." },
    { t: 'p', text: "The hall table was where Ellen Kincaid left what belonged to anybody: the parish bulletin, a coupon for an oil change, a key nobody had claimed since spring. On top of them, squared to the edge, lay a manila envelope with a Speedway postmark, addressed in block capitals with a carpenter’s pencil:" },
    { t: 'p', text: "***LAMBDA, c/o KINCAID***" },
    { t: 'p', text: "He had never given her the house. He stood there a second with that. Then he remembered that she had found a job site in Noblesville with a napkin and a man at a Marathon, and that a house with a number on the mailbox would not have held her up past lunch." },
    { t: 'p', text: "Inside were four stapled pages off a copier with a streak down the left side: the official lap chart of the Brickyard 400, forty-three cars down the margin and a hundred and sixty laps across, in type the size of a phone book’s. Page three had a coffee ring on it like an extra oval. On page three, too, in pencil, one column was circled, twice round, hard enough to shine. Lap 140. Under the staple was a strip torn off the edge of a program." },
    // E5 READ (P3): s5e5Laps. Her pencil note; one if-block; every option written.
    { t: 'if', cond: "f.s5e5Laps === 'checkers'", then: [
      { t: 'p', text: "***you answered at the flag. tower logged the delay and waived it.*** He had sat on his answer for twenty laps, and she had sat through every one of them waiting for it, and here was the ruling, in pencil, with no penalty in it." }
    ], else: [
      { t: 'if', cond: "f.s5e5Laps === 'road'", then: [
        { t: 'p', text: "***lap 140 + 3 hrs. tower logged the delay. doug didn’t ask where from. – D.*** He had sent *lambda copies* from a line of cars at a toll plaza with his change in his hand, three hours after her capitals and long after the checkers, and it had found her somewhere around supper in Speedway. She had noticed every minute of the three hours. She had not asked what had held him up, or where he had been sitting while it did, and she was telling him so in pencil: both halves, the noticing and the not asking." }
      ], else: [
        { t: 'p', text: "***you copied at 140. scored it. – D.*** He had laughed out loud in a white room in another state and answered inside a minute, and she had sat in the grandstand with the whole place saying a word and seen *lambda copies* come in, and here was the score, in pencil, and no number on it." }
      ] }
    ] },
    { t: 'p', text: "She was not hurt that he had missed it. He could read that off a pencil now. The sheet was the whole of the reproach, and it was a present, and she had known both things at the post office." },
    { t: 'p', text: "“It came at eleven.” Teddy was in the kitchen doorway, where he had evidently been for some time. “I didn’t open it. It isn’t addressed to anybody in this house.” He came and stood at Wes’s elbow and looked down at page three, and his face did what it did in church at the part with the incense. “Is that every lap?”" },
    { t: 'p', text: "“Every lap. Every car.”" },
    { t: 'p', text: "“Every car on every lap.” Teddy breathed out through his nose. “That’s the best document anybody ever mailed to this house. That’s better than the Isner one. I want it for the archive.” He put a finger, carefully, on a word at the top of a column. “What’s a lead lap?”" },
    { t: 'p', text: "“The cars the leader hasn’t passed yet. If he laps you, you’re still running. You’re just not racing for it anymore.”" },
    { t: 'p', text: "Teddy thought about that with his whole face. He did not ask who Lambda was. He went and checked the refrigerator, where his sheet said in orange marker ***13 = 330 DAYS.***, and then the pantry door, where the other one said ***TO BE VACATED IN 24 DAYS***, and came back. “I’ll need it before then. For the archive. Which is your room.”" },
    { t: 'p', text: "Wes took the phone out to the back step. The yard was still holding the whole afternoon’s heat in it, the way a skillet does." },
    { t: 'choice', id: 's5e06c2_timing', style: 'phone', app: 'sms', thread: 'Doug', prompt: "*The timing sheet from Speedway. His answer.*", time: 'Thu 5:52 PM', options: [
      { tag: 'Scored', text: "Score it back.", sms: "sheet received. lambda scores it a nine. the circle’s a ten", time: 'Thu 5:52 PM',
        fx: { flag: { s5e6Timing: 'scored' }, log: "Thu Jul 29. Speedway mailed me the Brickyard lap chart with lap 140 circled. I scored it a nine and the circle a ten." } },
      { tag: 'Sorry', text: "Own the empty seat.", sms: "i owe you a brickyard", time: 'Thu 5:52 PM',
        fx: { flag: { s5e6Timing: 'sorry' }, log: "Thu Jul 29. Speedway mailed me the Brickyard lap chart with lap 140 circled. I told her I owed her a Brickyard." } },
      { tag: 'Teddy', text: "Report the competition.", sms: "my brother wants it for an archive. he’s twelve. he’s serious", time: 'Thu 5:52 PM',
        fx: { flag: { s5e6Timing: 'teddy' }, log: "Thu Jul 29. Speedway mailed me the Brickyard lap chart with lap 140 circled. I told her my brother wants it for his archive." } }
    ] },
    { t: 'p', text: "It took her four minutes, which for Piper was a full-course caution." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "tower copies. friday. come hungry and bring nothing. something came in the mail and i’m deciding if i’m mad at it", time: 'Thu 5:56 PM' }
    ] },
    { t: 'p', text: "He read it twice. Whatever had come in the mail, it was not a lap chart. She had sent one of those in a manila envelope, and she was not mad at it at all." },
    { t: 'p', text: "At supper Ellen passed the potatoes to her left and talked about the Hendersons’ tomatoes, which had split in the heat, and said nothing whatever about envelopes. Teddy had the four pages beside his plate, on loan, under a clean butter knife so nothing would get on them. Across the table Jim Kincaid read the top sheet upside down for about four seconds, the way he would read a chart at the foot of somebody else’s bed." },
    { t: 'p', text: "“Hm,” he said, and went back to his chop." },
    { t: 'p', text: "Teddy took the card out of his shirt pocket, made a mark in the current gate of five, and put it back without looking up." }
  ],
  next: 'the_fourth_piece'
});
