// S6E05 opening_night — "Opening Night" — Group D. sc 13 (the lobby is audited as TIER-1). Target ~2,200.
// Fri Oct 1, 2010, 9:05 AM to ~9:40 PM. A201 Friday section (the quiz back; Meera Iyer, third row); noon, the post office downtown:
//   INSTALLMENT EIGHT [S] (Lincoln, a manila envelope, a money order receipt; "I have a standing appointment." / "On the first?" / "On the first."; unexplained;
//   no link to anything else); Teddy's text via the mom thread (m12 s6e05m12_teddy review | rated -> s6e5Teddy); Rahm Emanuel resigned this morning (Teo).
// "The Showplace on the east side": no chain name, no showtime ("the early show"; out a little after half past nine). The lobby: Immy, one line (s6e5Immy);
//   Natalie at the butter pump (natalie.spark +1, < 30); Reid: "WHITLOCK'S DOG. Sit with us."; Caroline in Friday mode, the nod (pays twice.js "I shall nod");
//   Piper arrives with her roommate and a knot of Sig Thetas, NOT his date (plus-one rule: Kasia is here), buys Junior Mints, lifts her chin an inch, own row.
// c9 s6e05c9_seat (pledges | isaiah | dani) -> s6SocialNetwork. m11 s6e05m11_cards (take | monday) -> s6e5Cards, only on *isaiah*; isaiah.bond +1 (< 30) on *isaiah*.
// Dani comes with two of her Briscoe desk staff (bible §7.5; Dani is the Briscoe front desk and mock trial in the ledger; the_porch calls them "her sports desk": flag for the room).
// Caroline two rows ahead and to the left; twice her head turns a quarter toward the aisle. The film in three sentences; no dialogue quoted. Walk out under the credits.
// NEVER: a showtime; a chain name; film dialogue; Piper beside him; Lincoln explaining the envelope; Isaiah's recheck result; Caroline speaking to Piper.
PART('opening_night', {
  title: "Opening Night",
  location: "Bloomington · the Kelley School; the post office; the Showplace on the east side",
  time: 'Fri Oct 1, 2010 · 9:05 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The A201 quizzes came back in section on Friday, in the long low room in the basement with no windows. The associate instructor handed them down the rows face down, which was a courtesy, and the room turned them over all at once, which undid it." },
    { t: 'p', text: "He had passed. It was a fair pass, a B with a minus that somebody had considered and then left on. He looked at it for a while. Three rows down, Meera Iyer turned around in her seat for the first time since September. She looked at the paper on his desk, which was face up, and then at him, and then she turned back to the front without a word. She had not said a thing. That was how he knew. If she had been behind him she would have said so; she would have considered it a matter of record." },
    { t: 'p', text: "Fine, he would tell his father on Sunday. It was getting harder to say. Every week it was a little more like lifting something." },
    { t: 'card', kind: 'time', text: "11:40 AM" },
    { t: 'p', text: "Rahm Emanuel had resigned that morning as the President’s chief of staff to go home and run for mayor of Chicago, and Teo, who was from the Region and therefore regarded Chicago as an annex, was unbearable about it at lunch. He stood at the end of the long table with a sandwich and explained the Daley machine to six pledges in neckties who had not asked. “You don’t quit the White House,” Teo said. “You get promoted out of it. That’s the city. That’s how it works up there.” Jalen Mayfield wrote it down. Rhett, passing, told him to stop writing down Teo." },
    { t: 'p', text: "Rhett had a job for him. The pledge class’s paperwork had to go to the national office by certified mail, today, and the house’s postage meter had died in the spring. So at noon Wes was downtown, in the post office, in a line of four people under a poster about stamps with birds on them, holding a fat envelope addressed to Ohio." },
    { t: 'p', text: "Lincoln was at the counter." },
    { t: 'p', text: "He had a manila envelope of his own on the counter, sealed, with a typed label, and the clerk was weighing it. Lincoln paid for something else as well; the clerk tore a receipt off a money order and gave it to him, and Lincoln folded it once along a line that was already there, and put it in his wallet, behind the student ID. He did it with his back to the line. When he turned around with his wallet still in his hand he saw Wes, and Wes saw him see it." },
    { t: 'p', text: "Lincoln did not hurry, and he did not put the wallet away any faster than he had been going to." },
    { t: 'p', text: "“I have a standing appointment,” he said." },
    { t: 'p', text: "“On the first?”" },
    { t: 'p', text: "“On the first.”" },
    { t: 'p', text: "That was all of it. He did not say with whom, or how long it had been standing, or how long it had to stand. Wes did not ask. There were things a man did on the first of the month at a counter downtown, and the asking was not part of them. Lincoln nodded to him, and to the envelope addressed to Ohio, and went out into the noon sun with his collar buttoned, toward campus, by himself." },
    { t: 'set', fx: { flag: { s6InstallmentEight: true } } },
    { t: 'card', kind: 'time', text: "3:10 PM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
      { from: 'mom', text: "Facebook is in a MOVIE. Mom says I cant see it. —T.", time: 'Fri 3:10 PM' }
    ] },
    { t: 'choice', id: 's6e05m12_teddy', style: 'phone', app: 'sms', thread: 'mom', prompt: "Teddy, from your mother’s phone, on the way home from school.", options: [
      { tag: 'Review', text: "*ill write you a review. no spoilers.*", sms: "ill write you a review. no spoilers.", time: 'Fri 3:12 PM',
        fx: { flag: { s6e5Teddy: 'review' }, log: "Fri Oct 1. Teddy found out Facebook was in a movie and Mom wouldn't let him see it. I promised him a review with no spoilers." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
            { from: 'mom', text: "Single spaced. Cite your sources. —T.", time: 'Fri 3:14 PM' }
          ] },
          { t: 'p', text: "It was what Teddy would have said to a senator. Everything came back around with Teddy, single-spaced, with interest." }
        ] },
      { tag: 'Rated', text: "*its pg-13. youre 12. do the math. you like math.*", sms: "its pg-13. youre 12. do the math. you like math.", time: 'Fri 3:12 PM',
        fx: { flag: { s6e5Teddy: 'rated' }, log: "Fri Oct 1. Teddy found out Facebook was in a movie and Mom wouldn't let him see it. I told him it was PG-13 and to do the math." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
            { from: 'mom', text: "I did. 271 minus 5 is 266. I can wait 266 days. The MOVIE can't. —T.", time: 'Fri 3:15 PM' }
          ] },
          { t: 'p', text: "Thirteen, in two hundred and sixty-six days. Teddy did not need the sheet. He had done the subtraction in his head on the way home." }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "7:05 PM · the Showplace on the east side" },
    { t: 'p', text: "Everybody called it the Showplace on the east side, and on the first night of *The Social Network* half the row went to the early show. It was a movie about the website everybody in the lobby was on, and it was opening night, and that was reason enough for a fraternity and two sororities to stand in one carpeted room with their coats on and pretend they had come for the popcorn." },
    { t: 'p', text: "The Lambdas came as a clump. The six pledges came in neckties, because Drew had said neckties, and stood together near the concession stand like a delegation that had lost its embassy. Sully had a large Coke and his bad knee. Teo had a theory about Rahm that he was still having." },
    { t: 'p', text: "Immy Daugherty came through the lobby with three people from her seminar, in the gray cardigan and her glasses up on her head. She did not stop. She went past him at walking pace and looked up at him on the way." },
    { t: 'p', text: "“Kincaid,” she said. “I hear you’re a breed now.”" },
    { t: 'p', text: "And she was gone, into the big theater, before he could think of anything a breed would say. Her friends looked back at him over their shoulders. Immy did not." },
    { t: 'set', fx: { flag: { s6e5Immy: true } } },
    { t: 'p', text: "He was at the butter pump with Sully’s popcorn, because Sully could not stand at a butter pump on that knee, when a girl beside him in a Kappa Rho sweatshirt with a pen on a string around her neck put her own bucket under the spout, pumped twice, looked at what came out, and spoke to it. Natalie Weller. She had sat on his left in the television room on a Monday in September and wanted to know what a nickel was." },
    { t: 'p', text: "“Okay, so,” she said to the pump, and then to him, “is it literally butter, or is it a concept of butter.”" },
    { t: 'p', text: "He laughed. It got out of him before he had decided anything about it, a real laugh, at a butter pump. She looked pleased and surprised, as if she had thrown a ball at a wall and it had come back to her hand." },
    { t: 'p', text: "“It’s a concept,” he said." },
    { t: 'p', text: "“That’s what I thought. I’m pre-med. I’m going to look it up and be upset.” She pumped once more anyway, on principle, and went back to her sisters with the bucket held out in front of her like a lantern." },
    { t: 'if', cond: "(s['natalie.spark'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'natalie.spark': 1 } } } ] },
    { t: 'p', text: "Across the lobby an arm went up over the heads. Reid Halloran, in a quarter-zip, by the doors to the big theater, with Hayes on one side of him and the whole of his good mood on the other." },
    { t: 'p', text: "“WHITLOCK’S DOG,” Reid called, for the lobby. “Sit with us.”" },
    { t: 'p', text: "Thirty people looked at Wes. It had been a week. They looked the way people look at a thing they have already heard about." },
    { t: 'p', text: "“I’ve got the pledges,” Wes said." },
    { t: 'p', text: "“Good man.” Reid pointed at him across the lobby, delighted. “Raise ’em right.”" },
    { t: 'p', text: "Caroline was at Reid’s side, in a green sweater, with his arm around her waist and a half step of air between her shoulder and his that nobody in the lobby would have known to measure. Kasia and Bernie were behind them. She did not turn when Reid called. She looked across the lobby at the Lambda Nu clump the way she would have looked at any of them, and nodded once, to Wes, as one nods to a member of a house one knows. It was a very small nod. He had been told on Thursday night what it would be worth. He knew to the penny." },
    { t: 'p', text: "Kasia looked at him too, after Caroline had looked away. Then at the popcorn in his hands. Then at the ceiling." },
    { t: 'p', text: "Piper came in at ten past seven, on her own, with her roommate and a loose knot of Sig Thetas who had come down together from the house. She went to the counter and bought a box of Junior Mints, and while the boy made change she turned around and looked at the lobby, and found him in it. Her chin came up an inch. That was all. She took her change and went with the Sig Thetas into the big theater and to a row of their own, and he went with his house, and nothing about it looked like anything." },
    { t: 'p', text: "Inside, the lights were still up and the screen was showing trivia questions about other movies. The Kappa Rhos and Zetas went down the left aisle; Caroline and Reid took seats two rows ahead of the Lambdas and to the left, near the aisle. Natalie Weller ended up two seats from the end of the Lambda row. Bernie had seated her. Bernie seated everyone. The Lambdas spread out across the middle, and there was a moment, with a bucket of popcorn in each hand, when it was still possible to sit anywhere." },
    { t: 'choice', id: 's6e05c9_seat', style: 'action', prompt: "Theater six, the lights still up. Who you sit next to for two hours.", options: [
      { tag: 'The pledges', text: "Between Lincoln and Owen.",
        fx: { flag: { s6SocialNetwork: 'pledges' }, log: "Fri Oct 1, The Social Network. I sat between Lincoln and Owen, the house's two new pledges." },
        blocks: [
          { t: 'p', text: "He sat down between the two new pledges, in the middle of the row, with Sully’s popcorn on his knee for Sully to reach across Owen for." },
          { t: 'p', text: "Lincoln had his tie on and a small notebook on his thigh, closed, with a pencil in the spiral. He had come to a film about a valuation and he intended to check it. “I have read three estimates,” he said, low, before the trailers. “They differ by a factor of two. I shall be listening for which one the film believes.”" },
          { t: 'p', text: "Owen had his paperback in his jacket pocket, in case the film was bad. He took his card out of his shirt pocket, looked at the signatures on the back once in the light from the screen, and put it back. Then he looked past Wes at Lincoln, who had uncapped the pencil." },
          { t: 'p', text: "Later, in the dark, at a scene in a conference room, Lincoln leaned in and began whispering a correction to Wes about the share dilution, figure by figure, and on the far side Owen leaned in from the other direction." },
          { t: 'p', text: "“He talks like you, Linc,” Owen whispered." },
          { t: 'p', text: "“I have never been deposed,” said Lincoln, with dignity, and went on with the figures." }
        ] },
      { tag: 'Isaiah', text: "Beside Isaiah and Simone.",
        fx: { flag: { s6SocialNetwork: 'isaiah' }, log: "Fri Oct 1, The Social Network. I sat with Isaiah and Simone." },
        blocks: [
          { t: 'p', text: "Isaiah and Simone had come on their own and taken the end of the Lambda row, on the aisle, where Isaiah could get his legs out, and Wes went down the row and sat on Isaiah’s other side. Isaiah moved his elbow off the armrest for him without looking. They had shared a room for a year; it was the whole conversation." },
          { t: 'p', text: "Simone had a deck of index cards in her lap under the little light by the armrest, two rubber bands around it, and she was turning them over one at a time and holding each up in front of Isaiah’s face. On one side of each card was the name of a set, in her neat capitals. On the other was the set, drawn as circles and arrows, the way a manager had drawn it for a senior a year ago, and the senior for Isaiah. Isaiah was saying the names back to her, flat, like a man reading hymn numbers." },
          { t: 'p', text: "“Monday he has the doctor,” Simone said to Wes, over Isaiah, as if Isaiah were a piece of furniture they both knew. “So tonight he has me.” She held up a card. “Again.”" },
          { t: 'if', cond: "(s['isaiah.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'isaiah.bond': 1 } } } ] }
        ] },
      { tag: 'Dani', text: "Beside Dani and her desk.",
        fx: { flag: { s6SocialNetwork: 'dani' }, log: "Fri Oct 1, The Social Network. I sat with Dani and the two girls from the Briscoe desk." },
        blocks: [
          { t: 'p', text: "Dani had come with two of the girls from the Briscoe front desk, and the three of them had taken the far end of the Lambda row as if it were a jury box. Wes sat down next to Dani. She did not look at him. She held her popcorn out sideways for him without looking, which was an old courtesy, from a loading dock." },
          { t: 'p', text: "“If you say ‘dog,’” Dani said to the screen, “I’m moving.”" },
          { t: 'p', text: "“I wasn’t going to.”" },
          { t: 'p', text: "“You were thinking it. I could hear you thinking it, Carmel. It sounds like a bark.” She ate a kernel. “I’m watching this one for the depositions. Don’t talk during the depositions.”" },
          { t: 'p', text: "She watched them, when they came, the way a mock-trial witness watches another witness: leaning forward, her lips moving very slightly, grading. Once she said, under her breath, “Objection. Narrative,” and one of the desk girls laughed into her sleeve." }
        ] }
    ] },
    { t: 'if', cond: "f.s6SocialNetwork === 'isaiah'", then: [
      { t: 'choice', id: 's6e05m11_cards', style: 'action', prompt: "Simone holds out the deck. The trailers haven’t started.", options: [
        { tag: 'Take them', text: "Take the deck. Drill him.",
          fx: { flag: { s6e5Cards: 'take' }, log: "Fri Oct 1, the theater. Simone was drilling Isaiah on his sets with flash cards. I took the deck and drilled him on six of them before the trailers." },
          blocks: [
            { t: 'p', text: "He took the deck. Simone let it go with the look of a woman handing over a baby to a man she has seen hold one once. He held up the first card to the armrest light." },
            { t: 'p', text: "Isaiah said the name before Wes had it all the way up. Then the next. Wes went faster, and Isaiah went faster, and on the sixth Wes held up the card wrong way around, the drawing toward Isaiah, and Isaiah named the set off the arrows upside down without blinking." },
            { t: 'p', text: "“Six,” Wes said." },
            { t: 'p', text: "“Six,” said Isaiah. The lights went down. Simone took her deck back and snapped the rubber bands on it, and put it in her bag, and for the first time all night she sat back in her seat." }
          ] },
        { tag: 'Monday', text: "“Monday. Five-fifteen. I’ll be there.”",
          fx: { flag: { s6e5Cards: 'monday' }, log: "Fri Oct 1, the theater. Simone was drilling Isaiah on his sets. I told Isaiah I'd be there Monday at five-fifteen." },
          blocks: [
            { t: 'p', text: "“Monday,” Wes said, to Isaiah. “Five-fifteen. I’ll be there.”" },
            { t: 'p', text: "Isaiah did not look away from the card Simone was holding up. “That’s the program,” he said." },
            { t: 'p', text: "Simone looked at Wes over the top of the card, for about as long as it took to read it, and then went on to the next one. The lights went down on the eleventh." }
          ] }
      ] }
    ] },
    { t: 'p', text: "Then it was dark, and the trailers, and then the film." },
    { t: 'p', text: "Two rows ahead of him and to the left, against the light off the screen, he could see the back of Reid’s head and the line of a green shoulder beside it. Twice in two hours her head turned a quarter of the way toward the aisle, toward nothing in particular, and stayed there a second, and came back. That was all. He did not count anything else. He did not let himself." },
    { t: 'p', text: "It opened on a boy and a girl at a table in a bar, talking too fast for either of them to win. There were twins in a rowing shell on a river in England, losing by a length they could not believe. It ended on the boy alone at a long table in a borrowed office late at night, with a page open in front of him, pressing a key, and pressing it again, and waiting." },
    { t: 'p', text: "When the lights came up nobody said anything. That was the strange thing. Three hundred people from a campus where everybody was on the site, and nobody said a word. They stood up and put on their coats and went up the aisles toward the doors under the end credits, while a piano played the same few notes over and over, very quietly, under something darker that did not resolve. It followed them out into the lobby, a figure of four or five notes, like somebody pressing the same key." },
    { t: 'p', text: "In the lot it was a little after half past nine and mild. Teo said the grill was still warm if anybody was hungry, which meant that he was going to light it again, and the house began to drift toward its cars, and so did everybody else on the row." }
  ],
  next: 'the_porch'
});
