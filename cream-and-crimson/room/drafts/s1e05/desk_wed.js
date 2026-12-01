PART('desk_wed', {
  title: "Trevor",
  location: "Briscoe Quad · the Center Desk",
  time: "Wed Oct 7, 2009 · 8:40 PM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Slice number five, from the Union, on a paper plate. He set it on the counter beside the binder. Dani folded it the long way without looking at it. She was looking at a rubric." },
    { t: 'p', text: "“A-minus,” she said. “On a cross. I made a sophomore say ‘I don’t recall’ four times, Carmel, he was *sweating,* and I get a minus. I want the minus explained. I want God to come down personally and walk me through it.”" },
    { t: 'p', text: "“It’s an A.”" },
    { t: 'p', text: "“It’s an A with a *note.*” She ate a third of the slice. She had the ruler out, and it wasn’t Monday. “I’m pre-auditing. You know why? Trevor. Overnight guy. Trevor copies names off IDs like he’s being charged by the letter, plays Halo in the back from two to six, and has never once made a guest write their own name. Monday I fix Trevor’s pages. I am Trevor’s *editor.*”" },
    { t: 'p', text: "Behind her, taped to the elevator doors, a sheet of printer paper said OUT OF ODER. It was Trevor’s work. She was leaving it up. She said it was the most honest thing he had ever written." },
    { t: 'p', text: "The ruler went down a line. She spoke to the binder." },
    { t: 'p', text: "“Jess is gone at four tomorrow. No Friday classes and a boyfriend in Valpo. I’m not saying a word that starts with S and ends in *leepover.* I’m saying Thursday. Wear the gray one.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“Don’t you dare okay me.” The ruler went down another line. She was grinning at Tuesday’s page. “No, that one you can okay.”" },
    { t: 'p', text: "The front doors let in the cold and three women. Lincoln was already in the lobby, in the moose, walking his five minutes up and down beside the mailboxes. He stopped and stood up straight. “Ambassador.”" },
    { t: 'p', text: "Caroline Whitlock had the wax jacket buttoned to the pearls. On her left was Kasia Kowalczyk, with her hood up and a Sidekick in her fist like a stone. Its screen was lit and nothing was on it. On her right was Ruth Ann Yoder. Ruth Ann had never been to a comedy show, and she had dressed for church." },
    { t: 'p', text: "“I’m told there’s a book,” said Caroline. “I’d like to do it properly this time.”" },
    { t: 'p', text: "She took the pen on its string and wrote it herself, very small. *C. WHITLOCK. Host L. ZHOU, 4N. In 8:44.* She had the time down before Dani could open her mouth." },
    { t: 'p', text: "Dani looked at the line. She turned back one page, to Saturday, and looked at that. Then she looked at the person who had written both of them. It was easy, and there was no knife in it anywhere. He knew what her knives looked like." },
    { t: 'p', text: "“Hey. You came up Saturday. You should’ve stayed. That kid would’ve lost her mind over your necklace.”" },
    { t: 'p', text: "For half a second Caroline’s face did nothing at all. She had been talked about at this desk, with a ruler, and she had just been told so kindly. Her eyes went to Wes." },
    { t: 'choice', id: 'e5m2_desk', style: 'action', prompt: "*She’s looking at you. She knows you told.*", options: [
      { tag: 'Own it', text: "Hold her eye. One small nod: *yes, I did.*",
        fx: { flag: { deskOwned: true, e5desk: 'owned' } },
        blocks: [
          { t: 'p', text: "He held it. He gave her one nod, about an inch of it. *Yes. I did.*" },
          { t: 'p', text: "She took it as she would take an answer to a direct question. He watched it go into a drawer, and he watched the drawer shut. It was not the drawer he had been afraid of." }
        ] },
      { tag: 'Away', text: "Look at the binder.",
        fx: { stat: { 'caroline.trust': -1 }, flag: { e5desk: 'away' } },
        blocks: [
          { t: 'p', text: "He looked at the binder. Saturday’s page had a K on it the size of a quarter, facing the wrong way." },
          { t: 'p', text: "She had covered before his eyes were all the way down. He heard it happen, the way you hear a door close in another part of a house." }
        ] },
      { tag: 'Joke', text: "“For the record, the kid outranks all of us.”",
        fx: { stat: { 'caroline.trust': -1 }, flag: { e5desk: 'joke' } },
        blocks: [
          { t: 'p', text: "“For the record,” he said, “the kid outranks all of us.”" },
          { t: 'p', text: "Dani laughed. Caroline laughed too. It was the silver one, the social one, and it came out of her like change from a machine. He had not heard that laugh pointed at him since August. He had forgotten how well made it was." }
        ] }
    ] },
    { t: 'p', text: "Then the finished face came down, and there was something real under it. She gave it to Dani." },
    { t: 'p', text: "“She told me her whole name. On a sidewalk. I’ve been outranked by fewer syllables.”" },
    { t: 'p', text: "Dani laughed, the big one, with her head back. “You talk like a hostage video. I say that with love now.”" },
    { t: 'p', text: "“I know you do. It’s most alarming.”" },
    { t: 'p', text: "They were both smiling. He stood at a counter between two women who liked each other, and he could not think where to put his hands. He put them in his pockets." },
    { t: 'p', text: "Kasia had not signed. She was looking at the binder as if it were something in a museum." },
    { t: 'p', text: "“Is that a sign-in book? For a *dorm?*” They were the first words she had said in the building." },
    { t: 'p', text: "“I don’t care if you’re the Pope.”" },
    { t: 'p', text: "“I’m from Kokomo.”" },
    { t: 'p', text: "“Then you sign twice.”" },
    { t: 'p', text: "Kasia signed twice. The second time she drew a small skull for the dot on an *i.* Dani initialed the skull. Ruth Ann signed once, in schoolroom cursive, and asked if she should put her county." },
    { t: 'p', text: "At ten to nine Dani’s relief came on with a Sudoku, and Dani went in the back for her jacket. Teo and Sully came down the stairs, on account of the elevator, and Naveen came behind them with the Flip. For about as long as it takes to zip a coat, Wes and Caroline stood at public width beside the mailboxes." },
    { t: 'if', cond: "has('deskOwned')", then: [
      { t: 'p', text: "She spoke sideways, to the mailboxes. “She asked you who it was.”" },
      { t: 'p', text: "“She asked.”" },
      { t: 'p', text: "“And you answer those.”" },
      { t: 'p', text: "“I answer those.”" },
      { t: 'p', text: "“…Noted,” said Caroline. She did not seem to mind having it." }
    ], else: [
      { t: 'if', cond: "f.e5desk === 'away'", then: [
        { t: 'p', text: "She read the names on the mailboxes, one row and then the next. She did not bring it up. That was how he knew." }
      ], else: [
        { t: 'p', text: "She said something pleasant about the lobby. It would have done for anyone." }
      ] }
    ] },
    { t: 'p', text: "Then there were nine of them in a loose herd going down Fee Lane in the cold. Caroline was at the front. Lincoln had offered his arm formally, and she had taken it formally, like a treaty. Kasia and Ruth Ann came behind, and Sully was walking backward ahead of them explaining the White Sox. Dani was at the back with her hand in Wes’s back pocket. She kept it there all the way to Walnut." }
  ],
  next: 'open_mic'
});
