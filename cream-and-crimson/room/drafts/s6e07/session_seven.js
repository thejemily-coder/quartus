// S6E07 session_seven — "Session Seven" — TIER-1 ★ on Wells (sc 8; Group C; target ~2,200). Tue Oct 12, 2010, 7:40 AM – 5:45 PM.
// Sully 242 by text (235 on Oct 5, one a day); Isaiah on Fee Lane, last week before official practice (Hysteria Friday): "a *rumor* of a point
// guard"; the IDS A-three BFC preview, fourteen inches, "set down" in the sixth paragraph (the third and last touch; spent); noon, Nora from
// Carmel: the hall board (***13 = 255 DAYS***; 264 on Oct 3) and the registration page (*nov 5. u host. mom said.*; m9 s6e07m9_nora yes | terms
// | ask -> s6NoraVisitSet; nora.trust +1 < 35 on all); m8 s6e07m8_dani (try | calendar) -> s6Invitational (plant; not flagged); 3:30 Wells
// session seven (Lincoln, Owen, Ruth Ann, Caroline, Wes): the shoe for four minutes; Lincoln's founders note to the historian; the rescue as
// coverage (Ruth Ann: indecent; Caroline: "who is being rescued from what"; Lincoln: "the only vertical procession"); the Fifth Paper's
// second reader comment (m10 s6e07m10_comment leave | show -> s6e7Comment; hold stands); the BFC on the 19th (press table; gallery).
// KNOWLEDGE FIX vs the sheet: Immy's visit is unannounced until her 8:04 PM text (news_or_theater), so at 3:30 Wes has NO "plans to argue";
// he says he will watch with the house, and Caroline's steps line is "Do not argue with the television." Owen present (member since Wells 6).
// Flags: s6Sully242, s6Wells7. NEVER: a kiss or a stacks beat; Caroline asking with whom; Wes telling her about Kasia; Ruth Ann told anything;
// the Fifth Paper answered; miners' names or numbers past "thirty-three"; Nora's visit given a sleeping arrangement or any name; the 23rd explained.
PART('session_seven', {
  title: "Session Seven",
  location: "Bloomington · Fee Lane, then the Wells Library, fourth floor",
  time: 'Tue Oct 12, 2010 · 7:40 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "242.", time: 'Tue 7:40 AM' }
    ] },
    { t: 'p', text: "Sully had gone back to texting it on Tuesdays when Wes was out of the kitchen before him. Digits, a period. Wes was on the walk to Kelley with a coffee and he stopped on the corner of Tenth to answer it, because it was the kind of thing that got answered." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'wes', text: "242.", time: 'Tue 7:41 AM' }
    ] },
    { t: 'set', fx: { flag: { s6Sully242: true } } },
    { t: 'card', kind: 'time', text: "8:15 AM · Fee Lane" },
    { t: 'p', text: "Isaiah Booker was on the sidewalk outside his building with a gym bag over his shoulder and a banana in his hand, waiting for nobody in particular. He fell in with Wes as if they had arranged it." },
    { t: 'p', text: "“Last week,” he said. “Friday’s official. Hysteria. They put us in the warm-ups and say every name into a microphone, and Assembly Hall makes a noise, and Monday I go back to being the other team.” He peeled the banana. “I’m a scout-team point guard. I am a *rumor* of a point guard. I run Michigan State’s offense at the starters for two hours so they know what it looks like. I’m a very good Michigan State.”" },
    { t: 'p', text: "“You’ll get your name said.”" },
    { t: 'p', text: "“I’ll get my name said.” He seemed to like that. He had sat down on the low wall by the bike rack before he started the banana, without thinking about it, as he sat first now at everything. “Simone’s making a sign. She won’t show me. She says it’s for the crowd and I’m not the crowd. I said I’d be in warm-ups, I’d see it. She said I’d see it Friday.”" },
    { t: 'p', text: "“What’s it say?”" },
    { t: 'p', text: "“If I knew what it said I’d be the crowd.” He bit the banana. “Darius thinks it’s my number. I think it’s my number with something under it. She asked me last week how you spell *cardiologist*, and I told her, and then I said if that’s on the sign I’m transferring.” He chewed. “She said it wasn’t. She said it fast.”" },
    { t: 'p', text: "He was in a good mood about all of it, the scout team and the microphone and the sign. Wes walked him as far as the corner and left him there, finishing the banana on the wall in the sun like a man with nowhere to be until three." },
    { t: 'p', text: "On the way back toward Kelley he took a *Daily Student* out of the rack by the bus stop and opened it standing up." },
    { t: 'p', text: "Page A-three. Her preview, under her byline, fourteen inches, to the line. The Bloomington Faculty Council would sit for the fourth time on the nineteenth, and a reformed calendar would move the break around Thanksgiving, and three schools had already written letters about their clinical rotations and one had not and would. She had the numbers in the third paragraph and the people in the fifth. In the sixth a committee had *set down* its recommendation in eleven pages. It was the plainest verb in the story, and he read it standing at the rack, and folded the paper, and put it under his arm." },
    { t: 'card', kind: 'time', text: "12:02 PM · the Kelley atrium" },
    { t: 'p', text: "At noon his phone went twice, from Carmel, from a number that was not his mother’s." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
      { from: 'nora', text: "[photo: the refrigerator door in Carmel, the ruled sheet under the magnet shaped like Indiana. The day’s box at the bottom of the column, in black marker capitals: 13 = 255 DAYS. Under it, in mom’s green felt-tip: take out recycling.]", time: 'Tue 12:01 PM' },
      { from: 'nora', text: "he made me send that. he says it counts as a visit.", time: 'Tue 12:01 PM' },
      { from: 'nora', text: "[photo: a monitor in the Carmel High library. An IU page with the seal at the top. A confirmation number. A date.]", time: 'Tue 12:02 PM' },
      { from: 'nora', text: "nov 5. u host. mom said.", time: 'Tue 12:02 PM' }
    ] },
    { t: 'p', text: "So that was what had a form. He looked at the confirmation number for a while, as if it might do something. His sister, seventeen, on a Friday in November, on this campus, walking around with a visitor’s lanyard and her camera and the look she had when she was deciding whether to take the picture." },
    { t: 'choice', id: 's6e07m9_nora', style: 'phone', app: 'sms', thread: 'nora', time: 'Tue 12:04 PM', prompt: "*nov 5. u host. mom said.*", options: [
      { tag: 'Yes', text: "*i host.*", sms: "i host.",
        fx: { flag: { s6NoraVisitSet: 'yes' }, log: "Tue Oct 12. Nora registered for an IU visit on Fri Nov 5. I told her I'd host." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'nora', text: "ok. that was easier than mom said it would be.", time: 'Tue 12:05 PM' }
          ] }
        ] },
      { tag: 'Terms', text: "*i host. you eat in the dining hall like everybody.*", sms: "i host. you eat in the dining hall like everybody.",
        fx: { flag: { s6NoraVisitSet: 'terms' }, log: "Tue Oct 12. Nora registered for an IU visit on Fri Nov 5. I told her I'd host and she eats in the dining hall like everybody." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'nora', text: "i was always going to eat in the dining hall. i want to photograph it. you have terms now. noted.", time: 'Tue 12:06 PM' }
          ] }
        ] },
      { tag: 'Ask', text: "*does dad know he's driving.*", sms: "does dad know he's driving.",
        fx: { flag: { s6NoraVisitSet: 'ask' }, log: "Tue Oct 12. Nora registered for an IU visit on Fri Nov 5. I asked her whether Dad knew he was driving." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'nora', text: "mom's driving. dad has been informed. he said hm. so yes u host.", time: 'Tue 12:06 PM' }
          ] }
        ] }
    ] },
    { t: 'if', cond: "(s['nora.trust'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'nora.trust': 1 } } } ] },
    { t: 'p', text: "The next one was from the Region, and cost somebody ten cents." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
      { from: 'dani', text: "oct 23. invitational. come watch me lie under oath. im a nurse who saw nothing.", time: 'Tue 12:09 PM' }
    ] },
    { t: 'choice', id: 's6e07m8_dani', style: 'phone', app: 'sms', thread: 'Dani (5)', time: 'Tue 12:10 PM', prompt: "Dani has a tournament and a perjury in mind.", options: [
      { tag: 'Try', text: "*i'll try.*", sms: "i'll try.",
        fx: { flag: { s6Invitational: 'try' }, log: "Tue Oct 12. Dani invited me to her mock trial invitational on Oct 23. I said I'd try." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
            { from: 'dani', text: "try is what witnesses say when they mean no. i'll allow it. 9am. wear the blazer face", time: 'Tue 12:11 PM' }
          ] }
        ] },
      { tag: 'Calendar', text: "*it's on the calendar.*", sms: "it's on the calendar.",
        fx: { flag: { s6Invitational: 'calendar' }, log: "Tue Oct 12. Dani invited me to her mock trial invitational on Oct 23. I told her it was on the calendar." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
            { from: 'dani', text: "u dont have a calendar carmel. u have a watch and a feeling. fine. 9am", time: 'Tue 12:11 PM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "He put the phone away. He did not know yet where he would be on the twenty-third. Nobody had asked him for it." },
    { t: 'card', kind: 'time', text: "3:30 PM · the Wells Library, fourth floor" },
    { t: 'p', text: "The roster was on the oak by the thermos, as every week. *ZHOU, L.* and *RENNER, O.* still had *(PLEDGE)* after them in pencil. Lincoln had his pin on his collar and Owen had his under the Tuesday tie, and the knot got touched once as Owen sat down, as it would be on Tuesdays until January. Ruth Ann Yoder had the green cushion and the Timex face up." },
    { t: 'p', text: "Ruth Ann looked at Wes across the oak, for as long as she would have looked at a witness. A week ago she had asked him why he was tired, and written something down, and it had turned out to be a dosage calculation." },
    { t: 'p', text: "“Good afternoon, Wesley,” she said. “You are not tired.”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "She considered that. She did not ask him why not. She uncapped her pen and wrote one short line on her pad, in her round hand, and capped the pen again, and he did not try to read it upside down. Whatever it was, it was correct. She was very seldom wrong. Caroline had said so in a basement a week ago, and that it was restful." },
    { t: 'p', text: "Caroline came in at twenty to four with her coat over her arm. She took the chair beside his without a word, and opened the bag, and took out the legal pad." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "She said it exactly as she always had. There was nothing in it that had not been in it on any Tuesday since August. Three days ago, in a car on a dark road, with both hands on his face, she had used the other name. Here was this one, in the same mouth, at a library table, with three witnesses and a Timex. It was the same word it had always been, and it was a different word, and only one person at the table could hear the difference." },
    { t: 'p', text: "Under the table, the side of her shoe came to rest against the side of his. Neither of them moved it. Ruth Ann read the agenda aloud. Lincoln corrected the date on it. For four minutes by the Timex the shoe stayed where it was, flat and still, while she wrote the date at the top of her pad. Then she crossed her legs the other way, because she needed the foot, and that was the whole of it." },
    { t: 'p', text: "“I have filed a note,” Lincoln said, “with the house historian.”" },
    { t: 'p', text: "Ruth Ann looked up. “On what matter?”" },
    { t: 'p', text: "“The number of our founders. The test on Sunday said seven. The charter in the front hall has eight signatures. I lost the point.” He said it without any sign of grievance. “The note asks which of the eight was not a founder. One of them may have been a witness. I asked the historian which. He does not know. Nobody in the house knows. I have found that I find that more interesting than having been right.”" },
    { t: 'p', text: "“That is a mature view,” said Ruth Ann." },
    { t: 'p', text: "“It is a recent one. I adopted it at about nine o’clock on Sunday.”" },
    { t: 'p', text: "Owen said quietly that he had gotten a hundred, and Lincoln said that it was true and that it had been squared to the table edge, which was the more impressive part, and Owen touched the knot of the tie." },
    { t: 'card', kind: 'time', text: "4:05 PM" },
    { t: 'p', text: "The rescue was on every screen in the lobby downstairs. They had all come up past it. A drill rig in a desert. A white capsule, narrow as a closet, being run up and down on a cable for the cameras. A camp of tents and flags at the top of a hill, with families sitting on plastic chairs in the sun, waiting. The networks had said it would begin tonight. In the break, the screens came up the stairs with them." },
    { t: 'p', text: "“I find the cameras indecent,” said Ruth Ann. “Those are men’s wives. They have been waiting since August. Someone should let them wait without a lens on them.”" },
    { t: 'p', text: "“Thirty-three men,” said Caroline, “and, I am told, about two thousand reporters. I should like to know who is being rescued from what.”" },
    { t: 'p', text: "“The reporters are being rescued from a slow week,” said Lincoln. “I intend to stay up for all of it. It is the only vertical procession I have ever been offered.”" },
    { t: 'p', text: "“It is news,” Ruth Ann said. “Men coming up out of the ground alive. That is the oldest news there is. I only object to the chairs.”" },
    { t: 'p', text: "Owen said that his mother had texted him at lunch to say that somebody would make a movie of it. He said it apologetically, as if he were passing on a rumor about a relative." },
    { t: 'p', text: "“Somebody will,” said Lincoln. “Everything is going to be a movie. We have just seen one about a website. I give it four years, and an actor who has lost weight for the part, and a scene in which a wife looks at the sky.”" },
    { t: 'p', text: "“That is the scene I object to,” said Ruth Ann. “In advance.”" },
    { t: 'p', text: "“The house will have it on all night,” Wes said. “I’ll be in front of it. I haven’t decided yet which one it is.”" },
    { t: 'p', text: "Caroline looked at him for one second. Then she looked at her legal pad, and wrote something on it, and did not say what." },
    { t: 'set', fx: { flag: { s6Wells7: true } } },
    { t: 'card', kind: 'time', text: "4:25 PM" },
    { t: 'p', text: "Lincoln had the other paper open on his laptop, as he did for eight minutes every week, so that they could look at what they were not allowed to use. The banner was still across the top of the page. *SUSPENDED THROUGH FALL 2010.* Under it, where it had been since September, was the one reader comment: *any chance this comes back?*" },
    { t: 'p', text: "There was a second one under it now. It was dated yesterday." },
    { t: 'p', text: "*the faculty votes on the calendar the 19th. is the fifth paper covering it or do we have to read the real one.*" },
    { t: 'p', text: "Lincoln turned the laptop a few degrees toward the middle of the table, so that it faced nobody in particular. Nobody touched it." },
    { t: 'choice', id: 's6e07m10_comment', style: 'action', prompt: "A second reader, under a suspended banner, asking about the nineteenth.", options: [
      { tag: 'Leave it', text: "Read it and leave it on the screen.",
        fx: { flag: { s6e7Comment: 'leave' }, log: "Tue Oct 12, Wells. A second reader comment appeared under the Fifth Paper's suspension banner. I read it and left it." },
        blocks: [
          { t: 'p', text: "He read it and sat back. Beside him Caroline had read it already, and was writing in the margin of her pad. She did not look at the screen a second time. After a while Lincoln turned the laptop back to himself and closed the window, and the room went on as if a stranger had not just asked it a fair question." }
        ] },
      { tag: 'Show her', text: "Turn the laptop the last few degrees, toward her.",
        fx: { flag: { s6e7Comment: 'show' }, log: "Tue Oct 12, Wells. A second reader comment appeared under the Fifth Paper's suspension banner. I turned the laptop toward Caroline." },
        blocks: [
          { t: 'p', text: "He put two fingers on the corner of the laptop and turned it the last few degrees, until it faced her." },
          { t: 'p', text: "She read it once. Her face did nothing at all." },
          { t: 'p', text: "“The reader has a point,” she said, “and a sense of humor, and an accurate date. I shall read him in the morning with my coffee and be glad of him.” She turned the laptop back toward Lincoln with one finger. “He will get no reply. That is the hold.”" },
          { t: 'p', text: "“The hold stands,” said Lincoln, and wrote it down." }
        ] }
    ] },
    { t: 'p', text: "Nobody answered it on the site. Nobody would. The outline went back into the green folder under Lincoln’s forearm, a little better than it had been last week, and the hold stood, as it had stood since August." },
    { t: 'p', text: "Ruth Ann folded her hands. “I shall be in the gallery on the nineteenth,” she said. “Our clinical rotations hang on that vote. I intend to watch it hang.”" },
    { t: 'p', text: "“I shall be at the press table,” said Caroline." },
    { t: 'p', text: "“Then you will be in print,” said Ruth Ann, “and I will be in the room.”" },
    { t: 'p', text: "“And Kincaid will be in class,” said Caroline, “and Lincoln will be minuting something.”" },
    { t: 'p', text: "“I minute everything,” said Lincoln. “It is a Tuesday. I will find something.”" },
    { t: 'card', kind: 'time', text: "5:40 PM · the steps of Wells" },
    { t: 'p', text: "There was no Range Rover on Tenth Street today. She had the desk until nine. They went down the main stair with the usual two feet of air between them, and at the bottom of the steps outside she put the bag on her shoulder and turned around, in the bright public voice that was for anybody passing." },
    { t: 'p', text: "“Enjoy your rescue, Kincaid,” she said. “Do not argue with the television. It cannot hear you, and it will not lose gracefully.”" },
    { t: 'p', text: "She went down the walk toward Ernie Pyle Hall. He watched her as far as the corner. Yesterday, in a basement that smelled of ink, Kasia Kowalczyk had told him that she was going to ask her right. She had not said when. He had told Kasia it was hers to ask, and he stood on the steps and watched Caroline go around the corner not knowing, and let her." }
  ],
  next: 'news_or_theater'
});
