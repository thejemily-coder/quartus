// S6E11 session_ten — "Session Ten" (sc 8; Group D; target ~1,400). Election Day. THREADS: the Wells group; political banter; Caroline's IDS work.
// Tue Nov 2, 2010, 8:30 – 10:05 AM, Wells Library, the group room; 10:15 AM the Union; 12:05 PM, Reid's text.
// Session ten at 8:30 because Ruth Ann moved it and won (s6RuthAnnAgainst). Federalist No. 53: annual against biennial elections; the
//   maxim Madison takes up, "where annual elections end, tyranny begins". The text could not be fetched this session, so the page quotes the
//   maxim only (as Madison cites it, a current saying) and paraphrases the argument; no other wording is attributed to the paper.
// Ruth Ann on Monday (new comic beat). Wes votes absentee in Hamilton County (Noblesville): no ballot in the Ninth. Lincoln cannot vote.
// c6 s6e11c6_bet (under | four) -> s6Election. Honors the Sep 1 bet (S6E01 m8 "Young, by four."; Lincoln took the incumbent; county returns,
//   Caroline holds). Lincoln concedes the winner and opens a SECOND wager on the margin: "Young, over ten." Second stake: the loser enters the result in the pledge book
//   in his own hand with a footnote conceding; Ruth Ann declines to hold the stakes on religious grounds and holds them anyway (the index card).
// Caroline excused ("at the paper since Sunday"); Pohl's condition for the back table: a laptop, a legal pad and silence.
// Isaiah and Simone, stickers on. Hannah; Teddy (234). Reid's date text: TALLENT, Tue Nov 9, 7:30. m6 s6e11m6_date (see | got) -> s6e11Date.
// Fixed: s6SessionTen, s6DinnerDate; ruthann.bond +1 (< 30). Sully 263.
// NEVER: how Wes voted; Ruth Ann on Thursday nights; the certified margin; a yes to Reid; Teddy told anything about Monday; Facebook for Wes.
PART('session_ten', {
  title: "Session Ten",
  location: "Wells Library · the group room",
  time: 'Tue Nov 2, 2010 · 8:30 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "At half past eight on Election Day the fourth floor of Wells belonged to the people who had lost a vote about it. The radiator had not been told what time it was and knocked as if it were afternoon." },
    { t: 'p', text: "Lincoln was in the room before anyone. He had the spreadsheet open on the laptop and a second one printed beside it, so that whichever a person preferred was available to him. The thermos was at his right hand. The cards were in their rubber band." },
    { t: 'p', text: "Owen came in behind Wes with a cardboard tray of four coffees from the cart downstairs, which nobody had asked him to bring. He set one in front of each chair, including his own, and then stood beside his own as if it might not be his until somebody said so." },
    { t: 'p', text: "Ruth Ann Yoder was on the green cushion with the Timex face up on the oak. She had won the hour, and she had come to it on time and with her coat buttoned, so as not to make anything of having won it." },
    { t: 'p', text: "She looked at Wes when he sat down. She looked for a little longer than was usual, the way she looked at a chart before she signed it." },
    { t: 'p', text: "“I am told that two men were required,” she said. “I should have thought one, and a better reason than a telephone.”" },
    { t: 'p', text: "Owen put his coffee down very carefully. Lincoln found something to do with the rubber band." },
    { t: 'p', text: "“It was a laptop,” Wes said." },
    { t: 'p', text: "“I do not know the difference, and I am not going to learn it on Election Day.” She turned the Timex a quarter inch, for no reason. Then, because she did not keep the second half of a true thing in her pocket when the first half was already out: “I did not enjoy hearing it. I am glad that nobody was struck.”" },
    { t: 'p', text: "“Nobody was.”" },
    { t: 'p', text: "“Then that is the part I will keep.” She opened her book." },
    { t: 'if', cond: "(s['ruthann.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'ruthann.bond': 1 } } } ] },
    { t: 'p', text: "“The Ambassador is excused,” Lincoln said, and made the small mark. “She is at the paper. She has been at the paper since Sunday.” He took the rubber band off the cards. “Number Fifty-Three.”" },
    { t: 'card', kind: 'time', text: "8:41 AM" },
    { t: 'p', text: "He read the card the way he read all of them, flatly, so that nobody could accuse him of having a favorite. Madison began by admitting that people would throw a saying at him. *Where annual elections end, tyranny begins.* It was a current saying. Everybody had it. He was going to take it apart." },
    { t: 'p', text: "“The House again,” Lincoln said. “Last week, two years. This week, why not one. Counsel.”" },
    { t: 'p', text: "Wes had read it at the kitchen table at seven with the house asleep around him and Teo’s radio on low. “Everybody back then thought a year was the safe number. Send them home every spring before they get ideas. He says the number’s not magic. It’s just the one people are used to. What you actually need is a guy who knows enough to do the job, and you can’t learn the job in a year when the job is the whole country. So two. Long enough to learn it. Short enough that you still have to come home and be looked at.”" },
    { t: 'p', text: "“Short enough to be fired,” said Ruth Ann." },
    { t: 'p', text: "“That too.”" },
    { t: 'p', text: "“Then it is a good day to be reading it.” She wrote a line in her round hand. “There are men going home tonight who thought two years was a long time.”" },
    { t: 'p', text: "Owen read the next card aloud, slowly. It was the part about a man needing to know the laws and affairs of every state, not just his own, if he was going to sit in a room making laws for all of them. He got through it without stumbling and looked up, surprised at himself, and Wes nodded at him once, as a catcher nods. Owen wrote the nod down in the margin of his pledge book. Wes did not ask how." },
    { t: 'p', text: "The polls had been open since six. They would close at six. Lincoln said so, as a fact about the day, and then said, as a second fact, that he would spend all twelve hours of it with an opinion and no ballot." },
    { t: 'p', text: "“A green card is not a vote,” he said. “Neither is the absence of one. I have checked both.” He squared the cards. “I have, instead, a spreadsheet, which is how a man without a vote participates in a democracy. He watches it very closely and is right about it.”" },
    { t: 'p', text: "“Wes cannot vote here either,” Ruth Ann said." },
    { t: 'p', text: "It was true. He was registered in Hamilton County, and his ballot had gone in the mail in October to the county clerk in Noblesville. The district he had lived in for fourteen months was about to find out what it thought of its congressman, and he did not get a say." },
    { t: 'p', text: "“Then I am in good company,” Lincoln said. “And you are already on the record.”" },
    { t: 'card', kind: 'time', text: "9:52 AM" },
    { t: 'p', text: "He meant it. He turned the laptop around. The Ninth District was on the screen: Hill, the Democrat, five terms, the man whose signs had been on half the lawns south of Third Street since September; Young, the Republican, a former Marine with a campaign that had knocked on Lincoln’s door twice, which Lincoln considered a clerical error on their part." },
    { t: 'p', text: "“The first of September, the Union. *Young, by four.* I took the incumbent, as a matter of form. The loser reads the winner’s county returns aloud, in November, standing, every township. The Ambassador holds those stakes.” He did not look at the cards. “I am revising only the margin. Young, over ten.” He said it as a man reads a temperature off a thermometer. “I say it as a statistician. I have the polling. I have the national weather. The winner is not in dispute between us, Counsel. The number is. I should like a second wager, on the number, and I should like it in the book.”" },
    { t: 'choice', id: 's6e11c6_bet', style: 'dialogue', prompt: "Lincoln: Young, over ten. You said four in September. Take the other side.", options: [
      { tag: 'Under ten', text: "“Young, under ten. It’s a college town. I said four, and I’m not moving.”",
        fx: { flag: { s6Election: 'under' }, log: "Tue Nov 2, Wells. A second bet with Lincoln on the Ninth, on the margin: he said Young over ten; I said under ten, because it's a college town, and I wasn't moving off four." },
        blocks: [
          { t: 'p', text: "“Young,” Wes said, “but under ten. It’s a college town. Half the people who live here are twenty and mad about something. I said four, and I’m not moving.”" },
          { t: 'p', text: "“Half the people who live here are twenty,” Lincoln agreed, “and asleep until noon. The polls close at six. I have accounted for the noon.”" }
        ] },
      { tag: 'Four', text: "“Four. I said it in September. Write it down.”",
        fx: { flag: { s6Election: 'four' }, log: "Tue Nov 2, Wells. A second bet with Lincoln on the Ninth, on the margin: he said Young over ten; I said four, same as September, and told him to write it down." },
        blocks: [
          { t: 'p', text: "“Four,” Wes said. “I said it in September. Write it down.”" },
          { t: 'p', text: "“I do not need to write it down. You will.” Lincoln was pleased. “That is in fact the stakes. I was coming to them.”" }
        ] }
    ] },
    { t: 'p', text: "The first stake stood where it was, with the Ambassador. The second was Lincoln’s and he had brought it prepared. Whoever lost would enter the result in the pledge book in his own hand, and under it a footnote, conceding. Lincoln did not say what the footnote had to say. He said only that it had to concede, and that he would know." },
    { t: 'p', text: "“Ruth Ann holds these,” he said." },
    { t: 'p', text: "“I do not,” said Ruth Ann. “I do not gamble. My father would not have a deck of cards in the house. I am not holding anything for two boys who are betting on Congress before ten in the morning.”" },
    { t: 'p', text: "She held out her hand." },
    { t: 'p', text: "Lincoln wrote the terms of the second wager on an index card, both names, both numbers, and the date, and gave it to her. She read it twice, folded it once, and put it inside her book, in Federalist Fifty-Three, at the page about the saying." },
    { t: 'p', text: "“I am not holding this,” she said, and closed the book on it." },
    { t: 'p', text: "“Tonight,” Lincoln said. “The Ambassador has asked the editor, and the editor has permitted it. The back table of the newsroom. You and I.” He held up a finger for each item. “A laptop. A legal pad. And silence. Those are Miss Pohl’s conditions, and she said them in that order, and she said the third one twice.”" },
    { t: 'set', fx: { flag: { s6SessionTen: true } } },
    { t: 'p', text: "They adjourned at five past ten by the Timex. Ruth Ann went down first, with the book under her arm, and the card in it." },
    { t: 'card', kind: 'time', text: "10:15 AM · the Union" },
    { t: 'p', text: "Isaiah and Simone came up the stairs from the south doors with their coats open and matching stickers on their coats, the oval ones that said *I Voted*, which they had placed at the identical height, which was Simone’s doing. Isaiah saw Wes and slowed with great dignity, as a man slows who has something he has prepared." },
    { t: 'p', text: "“I heard you walked the row,” Isaiah said. “I saw the photo. I timed it against the photo.” He shook his head. “Kincaid. For that distance. That is not a time.”" },
    { t: 'p', text: "“He means he’s glad you’re not in jail,” Simone said." },
    { t: 'p', text: "“I mean both things,” said Isaiah. “I am capable of two.” He touched the sticker, to be sure it was level." },
    { t: 'card', kind: 'time', text: "11:20 AM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "voted absentee. dont tell me i didnt.", time: 'Tue 11:18 AM' }
    ] },
    { t: 'p', text: "He did not tell her she didn’t. He sent back *i believe you.* She sent back a single *ok*, which from Hannah was a medal." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
      { from: 'mom', text: "Mock election at school. I voted for Lugar. He's not running. It's a protest. —T.", time: 'Tue 11:31 AM' },
      { from: 'mom', text: "234.", time: 'Tue 11:31 AM' }
    ] },
    { t: 'p', text: "He laughed out loud, alone, in the Union line, and a girl in front of him turned around to see what was funny." },
    { t: 'card', kind: 'time', text: "12:05 PM" },
    { t: 'p', text: "The phone went again in his hand before he had put it away." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Reid', items: [
      { from: 'Reid', text: "TALLENT. tues the 9th. 7:30. i asked the one with the calendar and she OPENED IT. you + piper. im buying dont fight me", time: 'Tue 12:05 PM' }
    ] },
    { t: 'set', fx: { flag: { s6DinnerDate: true } } },
    { t: 'p', text: "A week from tonight. A tablecloth. Reid at the head of it, with his arm along the back of her chair." },
    { t: 'choice', id: 's6e11m6_date', style: 'phone', app: 'sms', thread: 'Reid', time: 'Tue 12:06 PM', prompt: "*TALLENT. tues the 9th. 7:30.* She opened the calendar.", options: [
      { tag: 'Check', text: "*let me check with piper.*", sms: "let me check with piper.",
        fx: { flag: { s6e11Date: 'see' }, log: "Tue Nov 2. Reid set the dinner: Tallent, Tuesday the 9th, 7:30. I told him I'd check with Piper." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Reid', items: [
            { from: 'wes', text: "let me check with piper.", time: 'Tue 12:06 PM' },
            { from: 'Reid', text: "CHECK. its a lock. tell her the zeta says hi", time: 'Tue 12:06 PM' }
          ] }
        ] },
      { tag: 'Got it', text: "*got it.*", sms: "got it.",
        fx: { flag: { s6e11Date: 'got' }, log: "Tue Nov 2. Reid set the dinner: Tallent, Tuesday the 9th, 7:30. I wrote back 'got it.'" },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Reid', items: [
            { from: 'wes', text: "got it.", time: 'Tue 12:06 PM' },
            { from: 'Reid', text: "GOT IT he says. a man of few words. tuesday brother k", time: 'Tue 12:06 PM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "Sully came by on the bad knee with a tray and a bowl of chili on it and did not stop. “Two sixty-three,” he said, to the air above Wes’s head, and went on toward the windows." }
  ],
  next: 'the_desk'
});
