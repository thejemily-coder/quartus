PART('grade_sheet', {
  title: "The Half",
  location: "The old Kelley building · second-floor hallway, outside the lecture hall",
  time: "Thu Oct 1, 2009 · 4:15 PM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The accounting department posted exam one on a wall. One sheet, taped beside the lecture hall doors: the last four digits of a student ID, a row of dots, a number. Thirty people stood in the second-floor hallway reading it, and nobody was talking. In 1862 they had hung the lists outside the newspaper offices, and people had stood in the street exactly like this, running a finger down a column, looking for one line and hoping it was short." },
    { t: 'p', text: "He found his. He ran the finger back along the dots to be sure, which was the surgeon’s son in him." },
    { t: 'p', text: "**81.**" },
    { t: 'p', text: "He had studied for it in the gaps: forty minutes on a fraternity porch with a dog asleep on his boot, an hour on the north stairs before five in the morning, waiting for Isaiah. He stood and waited to feel something about it. Relief was available. So was pride, in a small size. Nothing came. He noted that, the way you note that a tooth has stopped hurting, and wondered whether it was good news. Somewhere on the floor below, a polisher was going up and down a corridor like a man mowing a lawn nobody would ever see." },
    { t: 'p', text: "“Kincaid. Apparently.”" },
    { t: 'p', text: "Whitney Blanton was at his elbow, platinum and unhurried, with a green pen capped in her fist. It was his own line, from the first week of class, handed back with interest. She was not looking at the wall. She had the air of a woman who had already been to the wall and found it satisfactory." },
    { t: 'p', text: "Up at the front a boy in a Colts hat put his finger on the top of the column. “Ninety-eight. Who *is* that?”" },
    { t: 'p', text: "Whitney did not turn her head. Her thumb took the cap off the green pen and put it back on." },
    { t: 'p', text: "“Did we survive?”" },
    { t: 'p', text: "“Eighty-one.”" },
    { t: 'p', text: "“The median was seventy-four, so you’re seven clear of it, and I’d frame that.”" },
    { t: 'p', text: "She smiled at him, all sweet tea, and went. It had been pleasant, and exact, and it had taken about as long as a toll booth. At the stairwell door she looked back once, the way you check that you have turned off a stove. Wes didn’t see it. He was looking at the other end of the hall." },
    { t: 'p', text: "Caroline Whitlock was coming up it from the Tenth Street side, in the wax jacket, with five newspapers under her arm. At the trash can outside the dean’s corridor she drew one section out of the stack, without breaking stride, and dropped it in. That left four and a remainder." },
    { t: 'p', text: "There were thirty people in that hallway looking at a wall. She did not look at the wall. She looked at him; and then, having placed him, at the sheet, as at something he happened to be standing beside." },
    { t: 'p', text: "“You threw away the sports section,” he said." },
    { t: 'p', text: "“It lost to Michigan on Saturday and it is still talking about it on Thursday. I can’t have that under my arm.”" },
    { t: 'p', text: "“You’re not going to look?”" },
    { t: 'p', text: "“Ninety-four.”" },
    { t: 'p', text: "“You haven’t looked.”" },
    { t: 'p', text: "“I know what I wrote, Kincaid.” She moved the papers to her other arm. “Regrettably. I’d hoped to be bad at it; it would have simplified things.”" },
    { t: 'p', text: "He did not ask which things. He had held a door on Seventh Street; he knew a few of them." },
    { t: 'p', text: "She turned to the sheet then, and gave it her whole attention, and spoke to it." },
    { t: 'p', text: "“It’s October.”" },
    { t: 'p', text: "“It’s the first.”" },
    { t: 'p', text: "“I said October. I didn’t say I’d be gracious about which day.”" },
    { t: 'if', cond: "chose('c06_guesses',0)", then: [
      { t: 'p', text: "He had known it when he woke up. He had known it on the stairs at 5:14, counting another man’s steps. Five weeks ago, on a steel stair behind a party she was supposed to be enjoying, a girl he didn’t know had made three guesses about him, and he had tried to pay for the third on credit." },
      { t: 'p', text: "“August the twenty-sixth,” Caroline told the sheet. She consulted nothing. She had never needed to. “That you caught. That you’d be the last one out of the building, carrying somebody. And that you hated business school. You conceded two and a half. On the third you said, and I’m quoting, ‘I don’t hate it yet.’ I told you that wasn’t a rebuttal. It was a payment plan.”" },
      { t: 'p', text: "She tipped her head, an inch, at the wall: the column, the dots, the 81, the mourners." },
      { t: 'p', text: "“I’m here for the *yet.*”" }
    ], else: [
      { t: 'p', text: "Five weeks ago, on a steel stair behind a party she was supposed to be enjoying, a girl he didn’t know had made three guesses about him, and he had not paid for a single one. He had changed the subject instead. He had thought, at the time, that he had got away with it." },
      { t: 'p', text: "“August the twenty-sixth,” Caroline told the sheet. She consulted nothing. She had never needed to. “That you caught. That you’d be the last one out of the building, carrying somebody. And that you hated business school. You never conceded one of them. You changed the subject, which I noted, and I gave you until October, which I didn’t mention. It seemed unsporting.”" },
      { t: 'p', text: "She tipped her head, an inch, at the wall: the column, the dots, the 81, the mourners." },
      { t: 'p', text: "“I’m here for the third.”" }
    ] },
    { t: 'choice', id: 'e4c1_half', style: 'dialogue', prompt: "{{chose('c06_guesses',0) ? '“I’m here for the yet.”' : '“I’m here for the third.”'}}", options: [
      { tag: 'Pay', text: "“I hate it. I’m good enough at it to know.”",
        fx: { stat: { 'wes.want': 1 }, flag: { half: 'paid' }, log: "October first. A debt from August, in a hallway." },
        blocks: [
          { t: 'p', text: "“I hate it,” he said. “I’m good enough at it to know.”" },
          { t: 'p', text: "He had not said it out loud before. It went into the hallway among thirty people with their own arithmetic, and none of them turned around, and the building stayed up." },
          { t: 'p', text: "“Three for three.”" },
          { t: 'p', text: "He had braced for the gloat. He’d have enjoyed the gloat. It didn’t come. For about half a second she looked like someone who had been hoping, for his sake, to be wrong; then that was put away, wherever she put things." },
          { t: 'p', text: "“What are you going to do about it?”" },
          { t: 'p', text: "“I haven’t decided.”" },
          { t: 'p', text: "It was hers. She had said it to him a dozen times, and it had meant a dozen things. Her cheek went in, hard, to stop the smile, and nearly managed." },
          { t: 'p', text: "“A paid debt gets a receipt,” she said. He looked at the pad in her hand, the narrow spiral one, the reporter’s. It stayed shut. The bag on her shoulder, with whatever else was in it, stayed zipped. “Not here. Receipts are issued by text. Office hours are irregular.”" }
        ] },
      { tag: 'Hold', text: "“I got an eighty-one in a language nobody speaks at my house. That isn’t hate.”",
        fx: { stat: { 'wes.want': -1 }, flag: { half: 'owed' }, log: "October first. A debt from August, in a hallway." },
        blocks: [
          { t: 'p', text: "“I got an eighty-one in a language nobody speaks at my house,” he said. “That isn’t hate.”" },
          { t: 'p', text: "She considered it, as a banker considers a man’s hat." },
          { t: 'p', text: "“Then I’ll collect in November. There’s interest.”" },
          { t: 'p', text: "“What’s the rate?”" },
          { t: 'p', text: "“Usurious.”" },
          { t: 'p', text: "She meant it kindly. He could hear that she meant it kindly. It landed as a verdict anyway, and stayed where it landed." },
          { t: 'p', text: "“You’ll have a notice,” she said. He looked at the pad in her hand, the narrow spiral one, the reporter’s. It stayed shut. The bag on her shoulder, with whatever else was in it, stayed zipped. “Not here. Notices are issued by text. Office hours are irregular.”" }
        ] },
      { tag: 'The Carmel answer', text: "“It’s fine. It’s a language. I can learn a language.”",
        fx: { stat: { 'caroline.trust': -1, 'wes.want': -1 }, flag: { half: 'lied' }, log: "October first. A debt from August, in a hallway." },
        hint: "Caroline heard that.",
        blocks: [
          { t: 'p', text: "“It’s fine,” he said. “It’s a language. I can learn a language.”" },
          { t: 'p', text: "It was the line he gave his mother on Sundays. It came out the way it came out on the phone: level, finished, sanded at the edges. Caroline had never heard it. She knew it at once for something recited, the way you know a hymn in a language you don’t speak." },
          { t: 'p', text: "“That was for someone else,” she said. “I’ll wait for mine.”" },
          { t: 'p', text: "She said it without heat. The pad in her hand stayed shut; nothing was issued. The debt stayed open on the wall between them, and the hallway was two degrees colder than it had been, and both of them stood in it." }
        ] },
      { tag: 'On the record', text: "“I hate it less than I like the other thing. There’s a history seminar. Since September. Carmel doesn’t know.”",
        cond: "has('seminar')",
        fx: { stat: { 'wes.want': 1, 'caroline.bond': 1 }, flag: { half: 'paid', seminarOnRecord: true }, log: "October first. A debt from August, in a hallway." },
        hint: "That is on the record.",
        blocks: [
          { t: 'p', text: "“I hate it less than I like the other thing,” he said. “There’s a history seminar. Since September. Carmel doesn’t know.”" },
          { t: 'p', text: "He had said it at conversational volume, in a corridor, under a clock. She took one beat. He watched her check where they were standing." },
          { t: 'if', cond: "has('toldTeach')", then: [
            { t: 'p', text: "“I wondered when you’d say it where it counted.” She had had the first half of it since a steel stair, and the room since a parking lot. Neither of those had a time stamp. This did." }
          ] },
          { t: 'p', text: "“You understand you’ve just told a reporter something your parents don’t have. In a hallway. At four-nineteen.”" },
          { t: 'p', text: "“I know what time it is.”" },
          { t: 'p', text: "Her eyes went over his face once, quickly, left to right, like a line of type." },
          { t: 'p', text: "“…Then I’ll take very good care of it.”" },
          { t: 'p', text: "She did not write it down. The pad in her hand, the narrow spiral one, stayed shut; the bag on her shoulder stayed zipped. “That’s three for three, incidentally. A paid debt gets a receipt. Receipts are issued by text. Office hours are irregular.”" }
        ] }
    ] },
    { t: 'if', cond: "s['caroline.bond'] > 10", then: [ { t: 'set', fx: { setStat: { 'caroline.bond': 10 } } } ] },
    { t: 'if', cond: "!has('seminarOnRecord')", then: [
      { t: 'p', text: "A girl with a lacrosse stick went between them to get at the wall, found her line, and said a word that was also on the record." },
      { t: 'p', text: "“It’s daylight,” he said. “So that was on the record.”" },
      { t: 'p', text: "“It isn’t the *daylight.* Everything with a clock on it is on the record, Kincaid.” She did not look at a clock. “It’s four-nineteen. I’d say you’ve been warned, but I prefer it when you haven’t.”" }
    ], else: [
      { t: 'p', text: "A girl with a lacrosse stick went between them to get at the wall, found her line, and said a word that was also on the record." }
    ] },
    { t: 'p', text: "She had not asked about his week. She had not asked the last three times, either. It was a very well-made conversation; he had been through it twice since she turned up, looking for the seam, and there wasn’t one." },
    { t: 'p', text: "He got there first, for once." },
    { t: 'p', text: "“Whitlock.” He knocked twice on the plaster beside the sheet." },
    { t: 'p', text: "“Kincaid,” she said, at public width, and went back the way she had come, four papers and a remainder, toward Tenth Street and whatever was on Seventh." },
    { t: 'p', text: "She had not once looked for her own line. He did it for her, when she was gone. It took a while; he didn’t have her digits. He had her number, ninety-four, and a column to read it against. Second from the top. **94.** Regrettably." },
    { t: 'if', cond: "f.half === 'paid'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
        { from: 'CORRECTIONS DESK', text: "Receipt: Rec'd of W. Kincaid, {{chose('c06_guesses',0) ? 'one half (1/2)' : 'one guess (1 of 3)'}}, in full, 4:17 p.m. The desk's forecast of Aug. 26 stands. We regret nothing.", time: '4:31 PM' }
      ] },
      { t: 'p', text: "He read it on the front steps, with the building behind him. He had been given a great many pieces of paper by that building. This was the first one he wanted to keep, and it wasn’t paper." }
    ], else: [
      { t: 'if', cond: "f.half === 'owed'", then: [
        { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
          { from: 'CORRECTIONS DESK', text: "Notice: Balance outstanding, {{chose('c06_guesses',0) ? 'one half (1/2)' : 'one guess (1 of 3)'}}. Terms: November. The desk is patient. It is not that patient.", time: '4:31 PM' }
        ] },
        { t: 'p', text: "He read it on the front steps, with the building behind him. He owed {{chose('c06_guesses',0) ? 'a half' : 'a guess'}} to a girl with a filing system. As debts in that building went, he thought, it was the only one he’d ever meant to pay." }
      ], else: [
        { t: 'p', text: "His phone rode in his pocket all the way down Fee Lane and did nothing. He had not known he was waiting for it until he noticed it doing nothing." }
      ] }
    ] }
  ],
  next: 'porch_ask'
});
