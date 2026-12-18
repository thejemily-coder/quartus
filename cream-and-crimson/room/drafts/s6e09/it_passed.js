// S6E09 it_passed — "It Passed" (Group A). sc 6, target ~1,750 (REV-3: -150).
// TUE Oct 19, 2010, 8:35-11:10 PM. Lambda Nu: the TV room, the library (door open), the porch.
// She comes in the front door the day after the news and SITS ON THE ARM OF THE COUCH (she does not repeat her steps line; she does it).
// ONE FRIENDS JOKE (legal under Teo's law: neither Piper nor Halloran is in the house): DELL, new; her return; Teo: "That's one."
// THE VOTE (verified): a fall break, a whole week at Thanksgiving, an earlier start in August; none of it yet. No count, room or year.
// BANTER (bible, verbatim): Lincoln: "A whole week for Thanksgiving. Finally, a policy that understands the Midwest." /
//   Caroline (re-voiced, no contractions): "It passed. It does not begin. That is the Midwest." c6 s6e09c6_calendar (labor | break | begin) -> s6CalendarSide.
// LIBRARY, door open (Lolla template: the chair's arm, her shoulder; no kiss; Sully with a bowl). Pohl's comma. One sentence of hers.
// FIFTH PAPER: m3 s6e09m3_paper (open | closed) -> s6e9Paper; NOTHING POSTED; "A hold is not a deadline." not said.
// 10:00 the Hamilton, twenty turns, she watches. 11:10 the porch: Thursday's column; he tells her, unasked, where he is Wednesday (pairs with stats_guy beat 7).
// Effects: s6CalendarBanter, s6CalendarSide, s6e9Paper. No stat. NEVER: a kiss in the house; her interior; Monday's text explained again.
PART('it_passed', {
  title: "It Passed",
  location: "Lambda Nu · the TV room, the library",
  time: 'Tue Oct 19, 2010 · 8:35 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "She came in by the front door at twenty-five to nine. She had the reporter’s notebook under her arm and the press lanyard still around her neck over the camel coat, and she walked like a person who had filed." },
    { t: 'p', text: "The house saw her come in. It was the first time that she had come in since a kitchen full of men had read a sentence off a laptop, and the house was on its best behavior, which was worse. Gabe turned the playoff game down two notches without being asked. Owen stood up. Juice, who had never in his life greeted her, said, “Evening, Caroline,” in the voice of an usher." },
    { t: 'p', text: "“Gentlemen,” Caroline said. “You are all very upright. Has someone died?”" },
    { t: 'p', text: "Owen offered her his chair. He did it with his whole arm, like a boy at a wedding." },
    { t: 'p', text: "“Thank you, Mr. Renner. I have a seat.”" },
    { t: 'p', text: "She crossed the TV room without hurrying. Wes was at the end of the couch where he always was. She set the notebook on the side table, and turned, and sat down on the arm of the couch beside him. It was the same arm and the same eight inches of it. She crossed her ankles and looked at the television." },
    { t: 'p', text: "Nobody said anything about the arm. Nine men did not say it so hard that it had a sound." },
    { t: 'p', text: "Dell Fairbanks broke first. He had the clicker in his hand. He had been holding it since she came up the walk." },
    { t: 'p', text: "“Whitlock. Question for the house records.” He kept his face straight for nearly all of it. “Now that Kincaid has a girlfriend. Do his *friends* get a new title, or do you guys just keep the old one?”" },
    { t: 'p', text: "He put the word in the air with two fingers of each hand. A pledge on the floor looked at the ceiling." },
    { t: 'p', text: "Caroline turned her head and regarded him. She took her time over it." },
    { t: 'p', text: "“Mr. Fairbanks,” she said, “I have held the position since the first week of my freshman year. In that time it has come with no title, no salary, and one arm of one couch. I have inquired about a pension.” She looked back at the game. “I am told that it is under review.”" },
    { t: 'p', text: "The room let its breath go all at once, and it came out as a laugh. Dell clicked the clicker." },
    { t: 'p', text: "Teo came through from the kitchen with a stack of bowls. He did not stop. He did not look at her. He looked at Dell." },
    { t: 'p', text: "“That’s one,” Teo said." },
    { t: 'p', text: "“One what?”" },
    { t: 'p', text: "“One. I’m keeping track of how many you get.” He went on into the dining room with the bowls. Nobody asked him what the limit was. There was a law in the house as of yesterday morning, with two names in it, and neither of those names was in the building tonight. Everyone in the room had checked." },
    { t: 'p', text: "Wes had not said a word. He found that he did not need to. Her elbow was four inches from his shoulder, and the room had gone back to being a room." },
    { t: 'p', text: "“So,” Sully said from the floor. “Did they do it?”" },
    { t: 'p', text: "“Ruth Ann said you told her five,” Wes said." },
    { t: 'p', text: "“I told her five. The faculty had other views, and they expressed every one of them.” She looked at the clock on the cable box. “I filed at ten past eight, from a hallway, on my knee.”" },
    { t: 'p', text: "She unhooked the lanyard and wound it around two fingers. “They did it,” she told Sully. “The faculty have voted you a break in the fall, a whole week at Thanksgiving, and an earlier start in August to pay for the two of them. It runs tomorrow, under my name, above the fold if Pohl has any shame. And you will have none of it yet.”" },
    { t: 'p', text: "Lincoln Zhou had come to the kitchen doorway with a dish towel over his shoulder and a pot lid in his hand. He was a pledge, and he dried a lid as though it would be inspected." },
    { t: 'p', text: "“A whole week for Thanksgiving,” Lincoln said. “Finally, a policy that understands the Midwest.”" },
    { t: 'p', text: "“It passed,” Caroline said. “It does not begin. That is the Midwest.”" },
    { t: 'set', fx: { flag: { s6CalendarBanter: true } } },
    { t: 'p', text: "Lincoln inclined his head an inch to concede it. Then every man in the room looked at Wes, because that was the order things went in." },
    { t: 'choice', id: 's6e09c6_calendar', style: 'dialogue', prompt: "A fall break, a week at Thanksgiving, an earlier start. The room is waiting for your side of it.", options: [
      { tag: 'The start', text: "“Start early. Fine. Just don’t call August fall.”",
        fx: { flag: { s6CalendarSide: 'labor' }, log: "Tue Oct 19, the TV room. The calendar vote. I took the earlier start, and said August isn't fall." },
        blocks: [
          { t: 'p', text: "“I’m for the early start,” Wes said. “Somebody has to pay for the week, and August’s got the days. I just don’t want to hear it called fall semester. I worked a job site in August. If we’re moving in while the corn’s still up, call it what it is and turn the air on.”" },
          { t: 'p', text: "“You support the policy and you object to its name,” Caroline said. “That is a concurrence. I score it for the faculty, Kincaid, and I do not think that you will care for the company.”" },
          { t: 'p', text: "“I’ve been in worse.”" },
          { t: 'p', text: "“You have been in a great deal worse. I have sat beside you through most of it.”" }
        ] },
      { tag: 'The day', text: "“Give me the one day in October. A day’s worth more than they think.”",
        fx: { flag: { s6CalendarSide: 'break' }, log: "Tue Oct 19, the TV room. The calendar vote. I argued for the one day in October." },
        blocks: [
          { t: 'p', text: "“Keep the week,” Wes said. “I want the day. One day in October with nothing in it. That’s a paper, or it’s eight hours’ sleep, or it’s a drive home and back with supper in the middle. Nobody ever got that much out of a Thanksgiving Tuesday.”" },
          { t: 'p', text: "“You have argued for the smallest item on the agenda as though it were the Louisiana Purchase,” Caroline said. She thought about it. “I score it for you. Narrowly. Mr. Zhou keeps the week, and you may have your day, and neither of you is to take delivery.”" }
        ] },
      { tag: 'Ask', text: "“When does it start?”",
        fx: { flag: { s6CalendarSide: 'begin' }, log: "Tue Oct 19, the TV room. The calendar vote. I asked when it starts, and made her say 'later' twice." },
        blocks: [
          { t: 'p', text: "“When does it start?” Wes said." },
          { t: 'p', text: "“Later.”" },
          { t: 'p', text: "“Later this year? Later next year?”" },
          { t: 'p', text: "“Later, Kincaid.” She said it with great patience. “I sat four feet from the resolution. That is the word that I came away with, and I am not at liberty to improve it.”" },
          { t: 'p', text: "“That’s two laters.”" },
          { t: 'p', text: "“That was not a position. It was a cross-examination. I score it as one, and I note that the witness held.”" }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "9:20 PM · the library" },
    { t: 'p', text: "The library had one good chair, and a door that had stood open so long that the dictionary propping it had gone the color of the floor. He took the chair. She took the arm of it, with her shoulder against his and the laptop open across her knees and half across his. Anybody on the way to the stairs could see the two of them from the hall, and that was the whole idea. Sully went by with a bowl of cereal, looked in, lifted the spoon, and kept going." },
    { t: 'p', text: "He read the story on her screen. It was fourteen inches, and it was clean. In the fourth paragraph there was a sentence that he would not have thought to write." },
    { t: 'p', text: "*The calendar the council approved on Tuesday is, for now, a calendar of some other year.*" },
    { t: 'p', text: "“That one,” he said, and put his finger near the glass." },
    { t: 'p', text: "“Yes. I was rather pleased with that one.” She did not pretend otherwise. “Pohl changed a comma.”" },
    { t: 'p', text: "“Did you change it back?”" },
    { t: 'p', text: "“I am a sophomore with a byline and no standing in the matter of commas. I changed it back.”" },
    { t: 'p', text: "“She’ll see it.”" },
    { t: 'p', text: "“She will see it at seven tomorrow morning, in print, where it can no longer be helped. She will say nothing. On Sunday she will circle one of my commas in red, out of principle, and we shall both feel that the forms have been observed.”" },
    { t: 'p', text: "He laughed, and felt it go through her shoulder. She went down the hall to return a mug to Teo, who had not lent her one, and he sat alone in the good chair with her story still lit on his knees." },
    { t: 'p', text: "It was exactly the Paper’s kind of thing. A body of faculty had moved the students’ time around and marked it *later*. There was a suspended site, and a login that had been dead since the hold. There was a reader who had asked, eight days ago, whether the Fifth Paper would be covering this or whether they had to read the real one. And he had a draft. It was his alone." },
    { t: 'choice', id: 's6e09m3_paper', style: 'action', prompt: "A suspended site, a dead login, and a vote that is exactly its kind of thing.", options: [
      { tag: 'Open it', text: "Open the draft.",
        fx: { flag: { s6e9Paper: 'open' }, log: "Tue Oct 19, the library. I opened the Fifth Paper draft, wrote a title, and closed it. Nothing was posted." },
        blocks: [
          { t: 'p', text: "He set her laptop on the table and opened his own. The draft was where he had left it. He put the cursor at the top and wrote a title. *A Week, Later.* He looked at it. It was a good title, and under it there was nothing that anyone had agreed to let him say." },
          { t: 'p', text: "He closed the laptop. When she came back she looked at it, shut, on the table beside hers, and at him. She did not ask. She sat back down on the arm." }
        ] },
      { tag: 'Leave it', text: "Leave it shut. Tell her you wanted to.",
        fx: { flag: { s6e9Paper: 'closed' }, log: "Tue Oct 19, the library. I didn't open the Fifth Paper draft. I told her I'd wanted to." },
        blocks: [
          { t: 'p', text: "He left his own laptop in the bag. When she came back he said, “I wanted to post tonight. On yours. I didn’t open it.”" },
          { t: 'p', text: "“I know that you wanted to. You read my fourth paragraph with your jaw.” She sat back down on the arm. “It will be just as true in a week, Kincaid. That is the one advantage of a policy that does not begin.”" }
        ] }
    ] },
    { t: 'p', text: "At ten he took the Hamilton off. He did it there, in the chair, with her against his shoulder. He wound it the twenty turns, and he felt each one take." },
    { t: 'p', text: "She watched him do it. She had stopped reading. She did not say a word about the hour, or about the Thursday in the Saab when she had watched him wind it late and said nothing. She watched his thumb and finger on the crown as a person watches something that she has decided is hers to watch. When he buckled it she went back to her screen." },
    { t: 'card', kind: 'time', text: "11:10 PM · the porch" },
    { t: 'p', text: "The Saab was at the curb under the streetlight with one wheel on the line. He walked her as far as the top step." },
    { t: 'p', text: "“The fourth column is out Thursday,” she said, doing up the coat. “I should like to read it somewhere that is not a house.”" },
    { t: 'p', text: "“Thursday.”" },
    { t: 'p', text: "She nodded. She had the keys in her hand. He could have let her go on that, with Wednesday lying between tonight and Thursday like a day that nobody had mentioned." },
    { t: 'p', text: "“Tomorrow night I’m at the radio station,” he said. “With Piper. She’s got her show. I’m sitting in.”" },
    { t: 'p', text: "He had not been asked. He told her so that she would not hear it sideways, from a wall or a sister or a boy with a clicker. Caroline looked at him. It was the porch light, not the car’s dark, and whatever went across her face went across it in plain view and was gone." },
    { t: 'p', text: "“Then I shall listen,” she said." },
    { t: 'p', text: "He could not tell whether it was a joke. He thought about it while she went down the walk, and while the Saab failed to start and then started, and for some time after the taillights had turned north. He did not arrive at an answer." }
  ],
  next: 'briscoe_desk'
});
