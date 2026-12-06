// S3E04 cole_porch — "Standing Up" (PORCH road). Group D (Opus). heat 0.
// cole.thaw is fixed at 8 by the place: porch_both's e4c8_where gives +1 (clamp 9); the guard below only lifts a value under 8
// to 8, so it never double-counts. Every e4c9_silence option therefore reads "Twice." coleWait ('waited'|'column'|'church');
// coleSaid 'twice'; coleAsked ◆. No thaw from the options on this road.
// Verbatim: "I'm not going to tell you that." / "Then say that." "Three weeks" to the pin. Wes never sets foot on Zeta property.
// Strickland and Reid are not present. The parka is unnamed. Stinger is camera only [WDK]; the clipboard line is verbatim.
// Sully: thirty (the same number the gym road carries). No weather; cold and breath only.
PART('cole_porch', {
  title: "Standing Up",
  location: "North Jordan Avenue · the public walk in front of Zeta Chi",
  time: 'Wed Jan 27, 2010 · 12:05 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'if', cond: "(s['cole.thaw'] || 0) < 8", then: [
      { t: 'set', fx: { stat: { 'cole.thaw': 1 } } }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "thirty.", time: 'Wed 5:15 AM' },
      { from: 'wes', text: "thirty.", time: 'Wed 5:15 AM' }
    ] },
    { t: 'p', text: "He read the morning’s number again at the corner of Jordan, for something to do with his hands. Thirty. Then he put the phone away and walked up the street on the Lambda Nu side, past his own porch, where nobody was, and crossed at the place where everybody crossed." },
    { t: 'p', text: "Zeta Chi was taking delivery of chairs. A rental truck stood at the curb with its back rolled up, and a line of pledges went from the truck to the portico and up the steps and in under the columns, two folding chairs each, one in each hand, like men carrying buckets to a fire. Somebody inside was counting them in. Thirty-one. Thirty-two. The windows looked down on all of it. There were a great many windows. Tack had said so on Monday, from the step, with a seed in his teeth, and had not said whether he thought that was good." },
    { t: 'p', text: "Wes stopped at the foot of the walk." },
    { t: 'p', text: "The walk was brick, and it was theirs. The sidewalk it ran into was the city’s. He stood on the city’s with the toes of his shoes an inch short of the first brick, and put his hands in his coat pockets, and waited. A man in abeyance at another house’s curb. He had thought about the inch on the way up the street. It was the whole point of the inch." },
    { t: 'p', text: "A pledge going up with chairs saw him and said something over his shoulder. The line slowed. Somebody near the top missed a step." },
    { t: 'p', text: "Cole Mahler was fourth from the truck. He saw Wes at the bottom of the walk, and stopped, and set his two chairs down on the brick, folded, one against the other so they would not fall. Then he came down the walk. He did not hurry and he did not slow. He came all the way down, past the last brick, and onto the public sidewalk, and stopped in front of Wes on concrete that belonged to nobody." },
    { t: 'p', text: "He did not ask Wes up. Wes had not thought he would. That was the other half of the inch." },
    { t: 'p', text: "Cole had the Greyhounds lanyard round his neck with a house key on it, and a pledge’s green jacket open over a Carmel lacrosse shirt, and his brother’s shoulders. Wes had known those shoulders before he knew Cole’s face. He had spent a long time since learning not to look at them. He looked at Cole’s face now, which was the face of a boy who had spent sixteen months watching somebody he loved learn to check his left side twice at every corner, and who had then, at a Christmas vigil, held his hand out over a stranger’s shoulder until Wes took it. Both of those were true. Wes did not have to choose one to stand in front of." },
    { t: 'p', text: "So they stood there, the two of them, in their coats, in the middle of the day, in front of the house, with their breath going up between them. Behind Cole a chair went over on the steps with a sound like a dropped tray, and nobody picked it up." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Owen’s going to the Dean,” Wes said. “Franklin Hall, a week from today. He said you get asked first. I’m asking.”" },
    { t: 'p', text: "Cole looked past him. Not at the street: at the porch across it, Lambda Nu’s, where the letters hung over the door. A long look. Up on Zeta’s steps the counting had stopped." },
    { t: 'p', text: "“…What do you want me to say?”" },
    { t: 'p', text: "Wes had known it would come. It was the only question on the street. It would have been easy to answer it, and kind, and he had stood at a kitchen table once while somebody who loved him chose a word for him to write on a form. He knew what that cost, and when the bill came." },
    { t: 'p', text: "“I’m not going to tell you that.”" },
    { t: 'p', text: "Cole’s jaw moved. Somewhere above them a window went up, and stayed up. A pledge on the steps had stopped with a chair in each hand and was holding them out from his sides, like a man who has been told not to move and is taking it literally." },
    { t: 'choice', id: 'e4c9_silence', style: 'dialogue', prompt: "*He has asked. Cole has not answered. Forty windows are waiting with him.*", options: [
      { tag: 'Wait', text: "Wait it out.",
        fx: { flag: { coleWait: 'waited' }, log: "Asked Cole in front of his own house. He'll go." },
        blocks: [
          { t: 'p', text: "He said nothing else. He let it be Cole’s." },
          { t: 'p', text: "He counted it, as he had counted every silence since he was nine years old behind a plate. Five. The truck’s engine ticked. Ten. A pledge on the steps said “Is that—” and another one said “Shut up.” Fifteen. Cole breathed out, and the breath went up white and was gone." },
          { t: 'p', text: "At nineteen Cole looked at him." }
        ] },
      { tag: 'Truth', text: "“Owen’s mother keeps a list. There’s a column on it for who asked.”",
        fx: { flag: { coleWait: 'column' }, log: "Asked Cole in front of his own house. He'll go." },
        blocks: [
          { t: 'p', text: "“Owen’s mother keeps a list,” Wes said. “There’s a column on it for who asked.”" },
          { t: 'p', text: "“Jesus.”" },
          { t: 'p', text: "It was true, and it landed on him like a bill. Cole looked down at the concrete between their shoes, where the brick stopped, as if somebody had drawn the line there for him to read." },
          { t: 'p', text: "“A column.”" },
          { t: 'p', text: "“Yes.”" }
        ] },
      { tag: 'Remind', text: "“You took my hand in a church.”",
        fx: { flag: { coleWait: 'church' }, log: "Asked Cole in front of his own house. He'll go." },
        blocks: [
          { t: 'p', text: "“You took my hand in a church.”" },
          { t: 'p', text: "Cole’s eyes came back from the other porch." },
          { t: 'p', text: "“In front of my mother.”" },
          { t: 'p', text: "“Yes.”" },
          { t: 'p', text: "Cole had told him on a deck not to make it a thing. He had not. Here it was anyway, on Jordan Avenue at noon, being one." }
        ] }
    ] },
    { t: 'set', fx: { flag: { coleSaid: 'twice' } } },
    { t: 'p', text: "Cole said it to Wes. He said it a little louder than a man needs to say anything to somebody two feet away." },
    { t: 'p', text: "“I said call. Twice.”" },
    { t: 'p', text: "On the steps a pledge with a chair in each hand turned his head." },
    { t: 'p', text: "“Then say that.”" },
    { t: 'p', text: "Cole nodded, very slightly, the way a man nods at a price he has already decided to pay." },
    { t: 'p', text: "“They’ll know it was me.” He did not look round at the house. He did not have to. “They know now.”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“I get my pin in three weeks.”" },
    { t: 'p', text: "“I know.”" },
    { t: 'p', text: "“I’ll go,” Cole said. “Not the same day as him. The day after. Thursday.”" },
    { t: 'p', text: "“I’ll tell him.”" },
    { t: 'p', text: "Wes had the next thing halfway out. Cole saw it coming." },
    { t: 'p', text: "“Don’t thank me. I didn’t do it standing up the first time.”" },
    { t: 'set', fx: { flag: { coleAsked: true } } },
    { t: 'p', text: "Then he turned and went back up his own walk at exactly the speed he had come down it. He picked up his two chairs where he had left them, one in each hand, and went up the steps in the line, and the line closed round him, and the counting started again inside the door. Thirty-three. Thirty-four." },
    { t: 'p', text: "Wes was already crossing Jordan. He did not look back at the windows. He had stood under them for four minutes, and he had not put a foot on the brick, and that was what there was to see." },
    { t: 'p', text: "On the far side, at the corner, he let himself breathe out. His hands had been fists in his coat pockets the whole time. He had not known it. He took them out and opened them and looked at them, the right one with its sunk knuckle, as though they belonged to a man he was keeping an eye on for somebody. They were fine. He had asked a man a question standing up, in daylight, and the man had answered it, and nobody had touched anybody. On Jordan Avenue that was nearly a parade." },
    { t: 'card', kind: 'location', text: "Zeta Chi · the porch rail" },
    { t: 'p', text: "Up on the rail at the end of the portico, out of the line of chairs, a boy in a parka sat with the hood up and a clipboard on his knee. He had not carried anything. He watched the coat go across the street and away down Jordan, and looked at his watch, and turned a page." },
    { t: 'beat', text: "*Wed. K. at our walk w/ Mahler. 12:07. 4 min.*" },
    { t: 'p', text: "He let the page fall back. Inside, somebody counted to forty, and called for more chairs." }
  ],
  next: 'lounge_union'
});
