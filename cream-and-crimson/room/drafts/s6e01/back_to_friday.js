// S6E01 back_to_friday — "Back to Friday" — TIER-1 ★ (DECISIONS S6E01-6). Group C. sc 4, cap 2,300, target 2,150.
// Sun Aug 29, 2010. 4:02 PM Wes's room (Tack's call); 7:30 to about 9:15 PM, the Lambda Nu front lawn (the cookout).
// Reads s6Crossing (hey | name | nothing) in Tack's call. Tack does NOT know the promise; "Tell her. In Bloomington." is NOT quoted.
// m2 s6e01m2_plate (corn | burnt | both) -> s6e1Plate. m3 s6e01m3_reid (step | stay) -> s6e1Cookout; sets s6BackToFriday. radar +1 on stay (guarded 15).
// fx: tack.bond +1 (35), isaiah.bond +1 (30), teo.bond +1 (30), all guarded.
// LOLLA TEMPLATE: 8:15 her arm through his, his plate; leaning, looking; NO kissing, no cheek, no hand held. 8:30 Reid arrives; she is Friday.
// Rhett's line to Wes only. Nobody says "the Desk". Piper's text read, not answered. Needle-drop: Arcade Fire, "Ready to Start" (Aug 2010; no lyric).
// Caroline exterior only; no contractions. Reid pleased, not suspicious.
PART('back_to_friday', {
  title: "Back to Friday",
  location: "Bloomington · the Lambda Nu house; the front lawn",
  time: 'Sun Aug 29, 2010 · 4:02 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "At two minutes past four the phone went on the desk in his room. The window was up and the box fan was in it, and he had washed his hands twice and could still smell the ladder." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Tack', items: [
      { from: 'Tack', text: "Tack · incoming call", time: 'Sun 4:02 PM' }
    ] },
    { t: 'p', text: "“Watch check.”" },
    { t: 'p', text: "“On.”" },
    { t: 'p', text: "“Well?”" },
    { t: 'p', text: "One word, and Tack let it stand there by itself on three hundred miles of line. He did not say what it was about. He did not have to. He had said a thing on a telephone at the beginning of August, and Wes was in Bloomington now, and Tack was a man who could add." },
    { t: 'p', text: "“She crossed,” said Wes." },
    { t: 'p', text: "There was a pause on the line. Somewhere in Tennessee a television was on with a ball game in it." },
    { t: 'p', text: "“She drove up yesterday,” Wes said. “Parked across the street. Got out and walked over. In front of the whole house.”" },
    { t: 'p', text: "“Across the street.”" },
    { t: 'p', text: "“Across Jordan. To the steps.”" },
    { t: 'p', text: "“And you said what.”" },
    { t: 'if', cond: "f.s6Crossing === 'hey'", then: [
      { t: 'p', text: "“I said hey.”" },
      { t: 'p', text: "“Hey.” Tack tried it, and gave it back to him as if it were a tool with a bent handle. “Three months on the phone and you said hey.”" },
      { t: 'p', text: "“It’s what came.”" }
    ] },
    { t: 'if', cond: "f.s6Crossing === 'name'", then: [
      { t: 'p', text: "“Her name.”" },
      { t: 'p', text: "“Just the name.”" },
      { t: 'p', text: "“Her whole first name. With eleven guys sitting there.”" }
    ] },
    { t: 'if', cond: "f.s6Crossing === 'nothing'", then: [
      { t: 'p', text: "“Nothing. I let her go first.”" },
      { t: 'p', text: "“You let her go first.”" },
      { t: 'p', text: "“She’d driven four hours. She’d crossed the street. It was her turn.”" }
    ] },
    { t: 'p', text: "“Huh,” said Tack." },
    { t: 'p', text: "The ball game did something on the television, and someone in the room with him said a word about it that Kaylee was not supposed to hear. Tack let that go too." },
    { t: 'p', text: "“Then you got work, Catcher.”" },
    { t: 'p', text: "“I know.”" },
    { t: 'p', text: "“I know you know. I’m sayin’ it so it’s been said.” A chair scraped. “I got a shift. Sunday.”" },
    { t: 'p', text: "He was gone. Wes sat with the phone on his knee. He had not told Tack why it mattered that she had crossed a street, and Tack had not asked, and it had mattered to Tack anyway, on its face, the way a man’s face had mattered to him behind a plate for eighteen innings at a time." },
    { t: 'if', cond: "(s['tack.bond'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'tack.bond': 1 } } } ] },
    { t: 'p', text: "There was a text under the call log that he had seen at twenty to three and left. It was still there." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "Track’s open. I said so.", time: 'Sun 2:40 PM' }
    ] },
    { t: 'p', text: "He read it. He put the phone face down on the desk, and went downstairs to see about the charcoal." },
    { t: 'card', kind: 'time', text: "7:30 PM" },
    { t: 'p', text: "There were two grills on the front lawn by half past seven, a kettle and a gas grill with one dead burner, and Teo Villarreal was on the kettle by acclamation. He had an apron that said nothing and a spatula he had brought from East Chicago in his suitcase, and Yesenia was at his elbow correcting his charcoal. She did it the way she took a blood pressure: briskly, without looking at his face. “That’s not a pile. That’s a mood. Spread it.” Teo spread it." },
    { t: 'p', text: "Naveen had put his speakers in the front-room window and turned them to face the lawn, and the new Arcade Fire came out over the grass, “Ready to Start,” which Naveen had been playing since the record came out four weeks ago and defended at intervals as the best thing that had happened to the suburbs. The song drove. It went in under the smoke and the talk and kept time for the whole lawn whether the lawn liked it or not." },
    { t: 'p', text: "Isaiah and Simone came up Jordan on foot, as a unit, her arm through his and her other hand holding a foil pan of something that had been someone’s grandmother’s. With them was a boy who had to duck under the porch-light cord. He was six-five if he was an inch, and eighteen, and all elbows, in a Fort Wayne Snider T-shirt with the sleeves cut off." },
    { t: 'p', text: "“Darius Pryce,” said Isaiah. “Roommate. Fee Lane. Walk-on. Freshman. Say hey, Darius.”" },
    { t: 'p', text: "“Hey, sir.” Darius shook Wes’s hand with enormous care, as though Wes might be returned to the store." },
    { t: 'p', text: "“He’s going to stop doing that,” said Isaiah." },
    { t: 'p', text: "“Yes sir,” said Darius." },
    { t: 'p', text: "Isaiah looked at the sky. Simone patted Darius on the arm, high up, as you would pat a horse you liked. Wes laughed, and Isaiah gave him the nod he gave from the free-throw line, which meant he had been seen and could go on with his day." },
    { t: 'if', cond: "(s['isaiah.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'isaiah.bond': 1 } } } ] },
    { t: 'p', text: "Yesenia waved her tongs at all of them. “Sunday the twelfth. My yard. Everybody here is invited and everybody here is bringing a side, and if I get four bags of chips I’m sending people home.”" },
    { t: 'p', text: "“She will,” said Teo, from the smoke, with pride. “She’s done it.”" },
    { t: 'if', cond: "(s['teo.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'teo.bond': 1 } } } ] },
    { t: 'card', kind: 'time', text: "8:15 PM" },
    { t: 'p', text: "She came down Jordan from the south at a quarter past eight, from the direction of Ernie Pyle, at a newspaper’s pace. She had changed since the afternoon. Jeans, a white shirt with the sleeves rolled, the small gold watch, and a reporter’s notebook in her back pocket with a pencil through the spiral. She had come straight from the budget meeting and it was still on her: something brisk in her walk, as if she had been deciding things for two hours and had not yet run out of them. There was nobody with her." },
    { t: 'p', text: "She did not stop on the sidewalk to be introduced. She came across the grass through the smoke and the music, past Teo’s grill and two sophomores and Darius, who stood up for her, and she came straight to Wes, and she put her arm through his." },
    { t: 'p', text: "In front of the house." },
    { t: 'p', text: "She did it as she had done it on a Saturday in a park in Chicago, as if it were the most ordinary thing in the world and there were nothing to remark on. Her hand came to rest in the crook of his elbow. Her shoulder was against his arm. The wire on her watchband was cool against the inside of his wrist. He could feel, through his shirt, that she had walked fast." },
    { t: 'p', text: "“They wish to run four pages on parking,” said Caroline. “I have talked them down to two. It was the finest work I have done in Indiana.”" },
    { t: 'p', text: "“Congratulations.”" },
    { t: 'p', text: "“Thank you. I have not eaten since a granola bar at noon. It was a bad granola bar. It was mostly a decision.”" },
    { t: 'p', text: "He had a paper plate in his free hand. She took it. She did not ask. She took it from him as though the plate had been issued to the two of them jointly and she was only now drawing on her half." },
    { t: 'choice', id: 's6e01m2_plate', style: 'action', prompt: "She has taken his plate before he has.", options: [
      { tag: 'Corn', text: "Give her the corn.",
        fx: { flag: { s6e1Plate: 'corn' }, log: "Sun Aug 29. At the cookout she ate off my plate. I gave her the corn." },
        blocks: [
          { t: 'p', text: "He put the ear of corn on it. She ate it in tidy rows, left to right, like a typewriter, and handed the cob back to him when she was finished as if he were a department that dealt in cobs." }
        ] },
      { tag: 'Burnt', text: "Give her the burnt one. She prefers them.",
        fx: { flag: { s6e1Plate: 'burnt' }, log: "Sun Aug 29. At the cookout she ate off my plate. I gave her the burnt one." },
        blocks: [
          { t: 'p', text: "He found her the burnt one on the edge of Teo’s grill, the one Teo had given up on, black along one side. She looked at it, and then at him. “Correct,” she said, and ate it standing with every sign of contentment." }
        ] },
      { tag: 'Both', text: "Load it for two and hold it.",
        fx: { flag: { s6e1Plate: 'both' }, log: "Sun Aug 29. At the cookout I loaded one plate for two and held it." },
        blocks: [
          { t: 'p', text: "He took it back from her and went down the table and loaded it for two, and came back and held it between them. She ate from it without comment, and so did he, and from ten feet away it looked like exactly what it was." }
        ] }
    ] },
    { t: 'p', text: "Simone came over with Isaiah, and Caroline let go of his arm only long enough to shake hands. Simone had heard about her for a year, from Isaiah, in the four words Isaiah used for things he was not going to explain: *Kincaid’s on the phone.* She looked at Caroline now for exactly as long as she wanted to, which was a while." },
    { t: 'p', text: "“You’re the phone,” said Simone." },
    { t: 'p', text: "“I was,” said Caroline. “I have been promoted to a person.”" },
    { t: 'p', text: "Simone laughed out loud. Isaiah, at her side, said nothing at all and looked at Wes, which from Isaiah was a paragraph." },
    { t: 'p', text: "Caroline’s arm came back through his as if it had only stepped out. They stood there. She leaned on him a little when she laughed, and she laughed twice, once at Darius and once at Teo, who called across from the kettle that he owed her a cookout, that it was on the books, that his girl had a yard." },
    { t: 'p', text: "“I have heard about the yard,” said Caroline. “I am told there is a policy on chips.”" },
    { t: 'p', text: "He did not know what to do with any of it, so he did nothing, and that was right. He stood on his own lawn with her arm in his and the smoke going up past the porch light, and for a quarter of an hour there was no performance in it, nobody to perform it for. She looked at him when she liked. She told him the budget meeting in order, item by item, with the parts left out that she would tell him later. He listened to all of it. He would have listened to the parking." },
    { t: 'p', text: "The house saw it. The house saw all of it. Gabe stopped talking in the middle of a sentence about speech acts and did not resume. Dell, at the cooler, opened a can and forgot to drink it. Drew Lindquist went up the porch steps without a word and came down with the two chairs off the end of the rail, the one with the tape and the one with the paint, one in each hand. He set them on the grass side by side, a foot apart, square to the street, and walked away to talk to somebody about the gas grill. He did not look back to see if they were sat in." },
    { t: 'p', text: "Nobody said the word that was on a map. Nobody had to." },
    { t: 'card', kind: 'time', text: "8:30 PM" },
    { t: 'p', text: "At half past eight the Range Rover took the curb." },
    { t: 'p', text: "He heard it before he saw it. The engine had a particular note, like a well-fed animal, and he had heard it on this street for a year. The headlights came across the lawn and went off. A door shut." },
    { t: 'choice', id: 's6e01m3_reid', style: 'action', prompt: "The Range Rover at the curb. 8:30.", options: [
      { tag: 'Step', text: "Go and turn something on the grill.",
        fx: { flag: { s6e1Cookout: 'step', s6BackToFriday: true }, log: "Sun Aug 29. When Reid's car pulled up at the cookout I went to the grill." },
        blocks: [
          { t: 'p', text: "“The corn needs turning,” he said, and went. Teo looked at him as he arrived at the kettle and handed him the tongs without comment, which was a kindness. From the grill Wes watched her arm. It was already by her side. Her weight had gone to the other foot. By the time Reid was across the grass she was a girl at a cookout holding a paper plate, and the plate was the only evidence, and it could have been anybody’s." },
          { t: 'p', text: "“Kincaid has been feeding me,” she told Reid." }
        ] },
      { tag: 'Stay', text: "Stay where he is. Let her be the one who moves.",
        fx: { flag: { s6e1Cookout: 'stay', s6BackToFriday: true }, log: "Sun Aug 29. When Reid's car pulled up at the cookout I stayed put and let her move." },
        blocks: [
          { t: 'p', text: "He stayed where he was. He did not take his arm away. He left it to her." },
          { t: 'p', text: "She did not hurry. Her arm slid out of his as if it had finished a sentence. Simone was saying something about a yard, and Caroline took half a step toward her to hear it better, and turned her head to listen, and when Reid came up the lawn there was a clean yard of grass between her and Wes that had been there, to look at it, all night." },
          { t: 'p', text: "Reid clapped Wes on the shoulder on the way past. For one second his eyes went to the two chairs on the grass, side by side, a foot apart. Then they came off them, and he was already talking." },
          { t: 'if', cond: "(s['reid.radar'] || 0) < 15", then: [ { t: 'set', fx: { stat: { 'reid.radar': 1 } } } ] }
        ] }
    ] },
    { t: 'p', text: "It was Friday." },
    { t: 'p', text: "Reid’s arm went round her waist and she let it. He kissed her hair. “Care, you met these animals?” She had met them; she said so, pleasantly, as if she had met them once at a wedding. She was gracious. She was a little bored. She asked Darius where he was from and listened to the answer with the attention you give a stranger on a train. She stood so that Reid was between her and Wes, and it did not look arranged, because she did not arrange things so that they looked it." },
    { t: 'p', text: "“Kincaid, is there anything to drink that is not beer?” And a minute later, to the air in his direction: “Kincaid knows. Ask Kincaid.”" },
    { t: 'p', text: "Twice in a minute. A quarter of an hour ago she had told him the budget meeting with the parts left out that she would tell him later. It was very well done. He had watched her do it in a park in Chicago, on a blanket, and he had thought then that he would get used to it, and he found that he had not, and that he was going to have to." },
    { t: 'p', text: "Rhett Strand arrived at his shoulder with a beer. He did not hand it to him. He stood beside him and looked where Wes was looking, at the far side of the lawn, where Reid was showing Darius how to hold a bottle by the neck." },
    { t: 'p', text: "“And she’s back to Friday,” said Rhett, low." },
    { t: 'p', text: "He did not smile. He drank." },
    { t: 'p', text: "“Don’t,” said Wes." },
    { t: 'p', text: "“Strand isn’t, darling.” Rhett watched Caroline laugh at something Reid had said; it was a good laugh, and it was the wrong one. “Strand is admiring the equipment.”" },
    { t: 'p', text: "By nine the song was long over and Naveen had lost control of his window to a sophomore with an iPod. The smoke had thinned. The two chairs stood empty on the grass where Drew had put them, and nobody sat in them, and nobody moved them either. Reid had Darius by the elbow and was telling him about the first night he ever met Kincaid, a freshman at a party in a borrowed shirt who shook his hand and called him sir, and Darius said, “Yes sir,” in the right places, and Reid said, “He calls me sir. Kincaid, he calls me *sir.* It’s you all over again. I love this guy.”" },
    { t: 'p', text: "Caroline was across the lawn from him, past the last of the grill smoke, not looking at him. She stood next to Reid and listened to the story about the freshman as if it were about somebody she had never met. She still had the paper plate in her hand. It was his plate. She had not put it down." }
  ],
  next: 'first_day'
});
