// S6E05 the_hall — "The Hall" — (sc 4; Group C; target 1,700). Sun Sep 26, 2010, 7:00 AM - 7:40 PM.
// Willkie at seven (REV-1: Lacey lives in Willkie); Hannah, fixed texts (7:40 AM / 9:05 AM); Colin's call from Madison (the binder:
// door count 212, zero incidents, the margin); Ellen's Sunday call (family only: Teddy 271, Nora's roll of Tri-X, Jim "Saw the score.");
// Tack's call at 4 (Watch check / On; Kaylee's question about the nail; m5 tell/keep); the 7 PM chapter meeting: Lincoln on the
// bench in the basement hall, his condition; the GARAGE carton [S] ("That isn't a Lambda's handwriting."; nobody answers; Wes, one
// clause); the ballot NOT shown; Rhett: "Cards go out tomorrow. Nobody in this house has a face until then."
// KNOWLEDGE FIXES vs the sheet: Colin is in Madison (risk binder lives with Wes; Colin calls, as he did Sep 7); Kaylee is Tack's
// daughter, so her nail question comes on Tack's call, not Ellen's; Tanner is a Zeta, so Dell sets the chapter-room chairs.
// NEVER: the count shown or hinted; anyone explaining the carton; Wes drawing a conclusion; Hannah learning a name; Nora or Teddy told
//   anything about Saturday night.
PART('the_hall', {
  title: "The Hall",
  location: "Bloomington · Willkie; Phi Lambda Nu, the porch and the basement hall",
  time: 'Sun Sep 26, 2010 · 7:00 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "She walked him to the stairwell door at seven in a Rushville Lions T-shirt that came to the middle of her thighs, with her hair flat on one side and a pen behind her ear that she had apparently slept with. She held the door with her hip." },
    { t: 'p', text: "“Still a good one,” Lacey said. She had said it once already, last night, and she said it now as she might have confirmed a grade on a paper that had surprised her. “I’m keeping it.”" },
    { t: 'p', text: "Then she let the door go, and it shut on its closer with a long sigh, and he went down five flights of cinderblock and out into the morning." },
    { t: 'p', text: "It was bright and cool, a morning that made the whole town smell of somebody else’s coffee. On Tenth Street a girl in pajama pants carried a box of doughnuts across the road with both hands, like a ring bearer. Wes walked east with his hands in his pockets, and with the rest of it, and got the phone out at the corner of Jordan." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'wes', text: "saturday, after the game. she knew what she wanted. i didn't say one true thing.", time: 'Sun 7:40 AM' }
    ] },
    { t: 'p', text: "He let himself in the back and slept until half past ten in his clothes." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "two nights running. not mad. paying attention.", time: 'Sun 9:05 AM' }
    ] },
    { t: 'p', text: "It was waiting when he woke. Friday had been hers, and she was counting it, and letting him know she was counting it, and that was all. He did not answer. She had not asked a question." },
    { t: 'card', kind: 'time', text: "11:20 AM" },
    { t: 'p', text: "He took the binder out onto the porch with a cup of coffee. The house was asleep the way a fraternity house sleeps on a Sunday after a win, loudly, with a sock on the stairs. Under the GAME DAYS tab, on a fresh page, he wrote the date in Colin’s format, and under his own *186* from ten to one, the final count off the clicker, which Dell had left on the hall table with the number still in the window: *212*. Under that: *Incidents: 0.*" },
    { t: 'p', text: "He was looking at the zero when the phone went." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Colin Ambrose', items: [
      { from: 'Colin Ambrose', text: "Colin Ambrose · incoming call", time: 'Sun 11:24 AM' }
    ] },
    { t: 'p', text: "“Kincaid.” Colin, from Madison, where it was an hour earlier and already, by his account, colder. “I am calling the risk manager after the first home win of the season. It is a courtesy to the office. Numbers.”" },
    { t: 'p', text: "“Two hundred and twelve on the door. Zero incidents.”" },
    { t: 'p', text: "“Zero.” Colin let the number sit on the line. He had written every page of that binder and had distrusted every zero anybody ever entered in it. “On premises.”" },
    { t: 'p', text: "Wes looked at the page." },
    { t: 'p', text: "“Off premises there was one that nearly was,” he said. “About five o’clock. In the lot.”" },
    { t: 'p', text: "“Whose?”" },
    { t: 'p', text: "“The office’s.”" },
    { t: 'p', text: "There was a silence from Wisconsin long enough for a car to pass on Jordan." },
    { t: 'p', text: "“Then it is not the binder’s,” Colin said at last. “The binder covers the house. Write it in the margin. Not the line. The margin. In your own hand, so that the next man knows it was entered by the man it happened to, and that he did not lose the page.”" },
    { t: 'p', text: "Wes wrote it in the margin, small, beside the zero: *5 PM, the north lot, off premises. One who nearly was. W.K.* He told Colin he had." },
    { t: 'p', text: "“Good,” said Colin. “That is the first honest margin in that binder that I did not write.”" },
    { t: 'if', cond: "(s['colin.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'colin.bond': 1 } } } ] },
    { t: 'card', kind: 'time', text: "2:00 PM" },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'mom', items: [
      { from: 'mom', text: "Mom · incoming call", time: 'Sun 2:00 PM' }
    ] },
    { t: 'p', text: "Sundays at two his mother called, and Sundays at two he was somewhere he could take it. Today it was the back steps, in the sun, with his shoes off." },
    { t: 'p', text: "Teddy was on the kitchen extension before Ellen had finished saying hello. “Two seventy-one,” he said, with the satisfaction of a man reporting a stock that had moved the right way. “I’m keeping a new sheet. The old one was getting crowded.”" },
    { t: 'p', text: "“Teddy, let your brother say hello.”" },
    { t: 'p', text: "“He can say hello at two seventy.”" },
    { t: 'p', text: "Ellen had the news in the order she kept it in. Maggie had worked a double. Nora had shot one whole roll of the Tri-X." },
    { t: 'p', text: "“Of what?”" },
    { t: 'p', text: "“I asked her that. She said, ‘Nothing. On purpose.’” Ellen let that stand, as she let most of Nora stand. “She won’t let me pay to have it developed. And she has that card of yours on her mirror, the one with the date.”" },
    { t: 'p', text: "" },
    { t: 'p', text: "His father came on last, as he did, for about ten seconds." },
    { t: 'p', text: "“Saw the score.”" },
    { t: 'p', text: "“Thirty-five.”" },
    { t: 'p', text: "“Hm,” said Jim Kincaid, which from him on the subject of an Indiana football game was something close to a parade. Then Ellen said that she loved him and that he should eat, in that order, and hung up. Nobody in Carmel had heard a word about a parking lot. He sat on the step with the phone in his hand a while longer anyway." },
    { t: 'card', kind: 'time', text: "4:00 PM" },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Tack', items: [
      { from: 'Tack', text: "Tack · incoming call", time: 'Sun 4:00 PM' }
    ] },
    { t: 'p', text: "“Watch check.”" },
    { t: 'p', text: "“On.”" },
    { t: 'p', text: "It was. He had wound it at ten last night in the stands with the fourth quarter going on below him." },
    { t: 'p', text: "There was a television on in Clarksville and a small person arguing with it. Tack let the argument finish." },
    { t: 'p', text: "“Kaylee wants to know does your nail have a name,” Tack said. “I told her about it last week. She’s been at me since. I said I’d ask.”" },
    { t: 'p', text: "Wes thought of it on his desk upstairs, standing on its head in the jar lid with Walt’s pencil on the tape." },
    { t: 'p', text: "“Tell her it’s got a date,” he said. “That’s better than a name.”" },
    { t: 'p', text: "“She won’t take that. She’ll name it herself.”" },
    { t: 'p', text: "“Then I’ll take whatever she gives it.”" },
    { t: 'p', text: "“That’s the right answer. She’ll call it Princess. I’m tellin’ you now so you can get your face ready.” The television in Clarksville went off. Tack waited a beat. “Thirty-five. How was it.”" },
    { t: 'choice', id: 's6e05m5_tack', style: 'dialogue', prompt: "Tack asked how it was. He means the game, and he means whatever else you want him to mean.", options: [
      { tag: 'Tell', text: "Tell him about the lot.",
        fx: { flag: { s6e5Tack: 'tell' }, log: "Sun Sep 26. Tack called. I told him about the lot: a Zeta said a thing about Caroline, I went over there, and I kept it to words." },
        blocks: [
          { t: 'p', text: "He told it in four sentences. A Zeta sophomore had said a thing about her in a parking lot. He had been in the kid’s face before he had decided to be. He had seen the phones and turned it into a thing about Reid. Somebody had made a joke, and the joke was going to last." },
          { t: 'p', text: "Tack did not say anything for a while. A screen door went on his end." },
          { t: 'p', text: "“Words?” he said." },
          { t: 'p', text: "“Words.”" },
          { t: 'p', text: "“Then you did it right,” Tack said, “and you’ll hate it for a week.” He let that be the whole of it. “What’s the joke?”" },
          { t: 'p', text: "Wes told him. Tack laughed once, short, through his nose, the laugh of a man who had been called worse in better places. “Well,” he said. “There’s worse things to be on a row than loyal. I’ve met most of ’em.”" }
        ] },
      { tag: 'Keep', text: "Give him the score.",
        fx: { flag: { s6e5Tack: 'keep' }, log: "Sun Sep 26. Tack called. I gave him the game and kept the lot to myself." },
        blocks: [
          { t: 'p', text: "He gave him the game. Four touchdown passes before the half. Keys in the air on third down. Sully counting plays and losing count in the same place twice. Twenty points was a lot of D, he said, and Tack said that was his point, and Wes said he knew it was." },
          { t: 'p', text: "Tack listened to all of it. When it was done he said nothing for a second." },
          { t: 'p', text: "“You sound like you ran,” he said." },
          { t: 'p', text: "“I walked.”" },
          { t: 'p', text: "“Uh-huh.” Tack did not push it. He never pushed anything. He just set it down where Wes would have to step over it. “Tell Sully I said that knee’s a liar.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['tack.bond'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'tack.bond': 1 } } } ] },
    { t: 'card', kind: 'time', text: "6:50 PM" },
    { t: 'p', text: "Chapter met at seven in the basement, in the room at the end of the hall past the furnace, where the house had met since before anybody’s father. There were six names on the ballot. Wes came down the basement stairs at ten to seven in a clean shirt, because Drew had said clean shirts, and found Lincoln on the bench in the hall." },
    { t: 'p', text: "He was in a collar and a tie knotted as if for a deposition, sitting very straight with his hands on his knees. The house had asked him to come. He had declared a conflict in April and named a condition, and the chapter wanted the condition stated in person, on the record, before it voted. Lincoln had said that this was correct procedure and had come at half past six." },
    { t: 'p', text: "“Counsel.”" },
    { t: 'p', text: "“Linc.”" },
    { t: 'p', text: "“I am not permitted to discuss the matter with a voting member. I have asked Mr. Strand. I may discuss the furnace.” He nodded at it. “It is a Carrier. It is older than both of us combined. I would not stand beside it in January.”" },
    { t: 'p', text: "The chapter-room door was propped open. Dell Fairbanks was inside slapping folding chairs open in rows, and Herman B was lying across the threshold declining to move for anybody. Just inside the door was a steel shelf of the house’s own cartons: *BANNERS*, *COMPOSITES 04-07*, *RUSH: SIGNS*, all in the same fat red marker that had labeled everything in the building since before Wes came." },
    { t: 'p', text: "One carton was not like the others. It was on the bottom shelf, at the end, in a different cardboard, browner and stiffer, the kind that came from a moving company and not a liquor store. The word on its side was in black marker, in capitals." },
    { t: 'p', text: "Lincoln read it from the bench. He read everything within reach; he could not help it any more than he could help breathing." },
    { t: 'p', text: "“*Garage*,” he said." },
    { t: 'p', text: "He looked at it a moment longer, with his head a little on one side, as he looked at a figure on a spreadsheet that had been entered in the wrong format." },
    { t: 'p', text: "“That isn’t a Lambda’s handwriting,” he said." },
    { t: 'p', text: "Nobody answered him. Dell said that he had not put it there, and that he was setting chairs. Herman B did not lift his head." },
    { t: 'p', text: "Wes looked at the carton for as long as it takes to read one word. He had seen that word in that hand once before, in May, on the side of a box going down the Zeta steps into the back of a black SUV, and that was as far as the thought went before Rhett came down the hall in a jacket and tie and stopped in the doorway, with the ballots under his arm in a legal envelope." },
    { t: 'p', text: "“Statistician,” Rhett said. “The house is ready to hear you.”" },
    { t: 'p', text: "Lincoln stood. He did not go in; he stood on the threshold, with his toes at the line where the hall tile met the chapter-room carpet, and he spoke into the room to the men who were coming in behind Wes and finding chairs." },
    { t: 'p', text: "“A member cannot be a non-member,” Lincoln said. “If you vote for me, you are voting to abolish an office I hold for life. It was given to me by this house, thirty to nothing. I want that on the record before the ballots. I do not ask you to weigh it. I ask you to know that it is there.”" },
    { t: 'p', text: "Drew, at the front of the room, wrote something down." },
    { t: 'p', text: "“So noted, Statistician,” Rhett said. He said it gravely, without any theater at all, which in Rhett was the highest form of theater. “Wait on the bench, if you would, in case the house has questions.”" },
    { t: 'p', text: "Lincoln sat back down on the bench and put his hands on his knees." },
    { t: 'p', text: "“Doors,” Rhett said." },
    { t: 'p', text: "Herman B consented at last to be moved, and the door shut on the hall and the bench and the man on it." },
    { t: 'p', text: "Nine minutes later Drew put his head out and told Lincoln there were no questions. Wes heard it from his chair. He heard Lincoln say, “Then I have been sufficient,” and heard the bench creak, and heard him go up the basement stairs at an even pace, one step at a time, without hurrying, as a man leaves a room in which he has done his business." },
    { t: 'p', text: "Then the house voted." },
    { t: 'card', kind: 'time', text: "7:40 PM" },
    { t: 'p', text: "At twenty to eight Rhett came out of the chapter room with the legal envelope under his arm, sealed, and stood in the hall with his back to the furnace while the house filed past him up the stairs." },
    { t: 'p', text: "“Cards go out tomorrow,” Rhett said, to each of them and to all of them. “Nobody in this house has a face until then.”" },
    { t: 'p', text: "Nobody had one. Wes went up the stairs with the rest of them, past the empty bench, and did not look back at the shelf." },
    { t: 'set', fx: { flag: { s6GarageLabel: true } } }
  ],
  next: 'consulted'
});
