PART('desk_hour', {
  title: "Two",
  location: "Briscoe Quad · the Center Desk",
  time: 'Sun Nov 8, 2009 · 6:45 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Sunday desk. The jar of peppermints was on the left and the cup of ice on the right, and between them, where the binder had sat since August, there was a rectangle of laminate a shade cleaner than the rest. She had not put anything on it. It looked like the place on a wall where a picture used to hang." },
    { t: 'p', text: "Dani was on the stool in the staff polo, with a peppermint going. She saw his left wrist before she saw the rest of him. She reached over the counter and tapped the crystal, twice." },
    { t: 'if', cond: "f.wrist === 'lie'", then: [
      { t: 'p', text: "“There it is. Tenure reinstated.” She kept her nail on the glass a second. “Runs good. They do nice work out there.”" },
      { t: 'p', text: "She did not ask who *they* were. She took her hand back and it was done, and he would have paid a good deal for her to make it harder." }
    ], else: [
      { t: 'if', cond: "f.wrist === 'told'", then: [
        { t: 'p', text: "“There it is. Tenure reinstated.” She kept her nail on the glass a second. “I owe a guy a pop. I ain’t forgot.”" }
      ], else: [
        { t: 'p', text: "“There it is. Tenure reinstated.” She kept her nail on the glass a second. “I ain’t asking. I’m saying welcome back to it.”" }
      ] }
    ] },
    { t: 'p', text: "Then the small real things, in order, because she liked to clear a docket." },
    { t: 'p', text: "“Okafor wants me Tuesday at ten. ‘About the incident note.’ That’s all the email says. I been reading it like a horoscope.” She turned a sheet of printer paper around on the counter so he could have it right side up. It said, in marker, BINDER IN BACK ASK CLERCK. “Trevor. He got *binder.* I want that noted. He got *binder* and he died on the last hill.”" },
    { t: 'p', text: "“Clerck.”" },
    { t: 'p', text: "“It’s got a *c* in it, he just wasn’t sure where, so he put two.” She moved the peppermint to the other cheek. “And my ma wants to know are you a turkey person or a ham person. Don’t read into it. She asks the mailman.”" },
    { t: 'p', text: "“Ham.”" },
    { t: 'p', text: "“Wrong.”" },
    { t: 'p', text: "“It was a question.”" },
    { t: 'p', text: "“It was a question with a right answer. I’m gonna tell her you said turkey. I’m protecting you.”" },
    { t: 'p', text: "She was in a good mood. He could see the whole of it from where he stood: Sunday, a slow lobby, a boy with his watch on. At 8:31 that morning he had sent her one word, *here,* and she had sent back *there he is.* It had not been the first thing to happen to his phone that day." },
    { t: 'choice', id: 'e8c9_hour', style: 'dialogue', prompt: "*She asked for a word this morning and got one. There was something else this morning.*", options: [
      { tag: 'Tell her', text: "“Caroline Whitlock called me. Three in the morning, from her roommate’s family’s place. We talked till four-thirty.”",
        fx: { flag: { hour: 'told', daniKnowsHour: true }, log: "Sunday, the desk. You signed for a package three times." },
        blocks: [
          { t: 'p', text: "“Caroline Whitlock called me,” he said. “Three in the morning, from her roommate’s family’s place. We talked till four-thirty.”" },
          { t: 'p', text: "The peppermint stopped against her teeth. He heard it." },
          { t: 'p', text: "“An hour and a half.”" },
          { t: 'p', text: "“Yeah.”" },
          { t: 'p', text: "“About what.”" },
          { t: 'p', text: "“A funeral. How dark it is up there. Accounting.”" },
          { t: 'p', text: "All of that was true. The rest was not his to quote, and she did not ask for it. She went at the part she could weigh." },
          { t: 'p', text: "“You picked up at three.”" },
          { t: 'p', text: "“Yeah.”" },
          { t: 'p', text: "“You sleep like a dead guy. I called you at two once in September and your *roommate* answered.” She let about a second go by. “And last night you had about eleven words for me. I counted. I ain’t proud of it.”" },
          { t: 'p', text: "“Dani—”" },
          { t: 'p', text: "“No. Hey. No.” She had a hand up, flat, like stopping a car in a crosswalk. “You told me. You always tell me. That’s the deal, and you keep it, and I’m not gonna punish a guy for keeping the deal.”" },
          { t: 'p', text: "He did not say anything after that. There was nothing in it to take back, and he was not going to stand at her desk and act as though there were. She looked at him not doing it, and seemed to think better of him for it, and no worse of the evening." },
          { t: 'p', text: "Her other hand was below the edge of the counter, where he could not see it. It did something down there." },
          { t: 'p', text: "“That’s two.”" },
          { t: 'p', text: "“Two what?”" },
          { t: 'p', text: "“Nothing. Sign for a package.”" }
        ] },
      { tag: 'Not yet', text: "Say nothing about it tonight.",
        fx: { flag: { hour: 'held', hourOwed: true }, log: "Sunday, the desk. You signed for a package three times." },
        blocks: [
          { t: 'p', text: "He had the sentence. It had a name in it and two times, and it would take four seconds to say. He looked at her being happy on a stool and he did not say it." },
          { t: 'p', text: "It was not a lie. He had never told her one and he was not telling one now. It was a true thing he was carrying past her desk in his coat, on a night when she had cleared her docket. He told himself it would keep. He noticed that he had needed telling." },
          { t: 'p', text: "“What,” said Dani." },
          { t: 'p', text: "“Nothing. Turkey’s fine.”" },
          { t: 'p', text: "“Turkey’s *fine,* he says. I’m gonna have that put on a pillow.” She slid the clipboard across. “Sign for a package.”" }
        ] },
      { tag: 'Half', text: "“She called late. It was about the page.”",
        fx: { stat: { 'dani.trust': -2 }, flag: { hour: 'half' }, log: "Sunday, the desk. You signed for a package three times." },
        blocks: [
          { t: 'p', text: "“The reporter. She called late. It was about the page.”" },
          { t: 'p', text: "“How late.”" },
          { t: 'p', text: "“Three.”" },
          { t: 'p', text: "“At three.”" },
          { t: 'p', text: "“Late.”" },
          { t: 'p', text: "“…Okay.”" },
          { t: 'if', cond: "f.ledger === 'asked'", then: [
            { t: 'p', text: "The page had come up. It had been a statement and a *received,* a minute and a half out of ninety. So the sentence was half true, which was the worst kind, because he could have defended it." }
          ], else: [
            { t: 'p', text: "The page had not come up. Not once in ninety minutes. He had reached for the one subject she would not question, and it was a lie with a true time on it." }
          ] },
          { t: 'p', text: "She did not believe the *about.* He could see her not believing it, pleasantly, the way she took an ID with the wrong birthday on it. Nobody called a freshman at three in the morning about a piece of paper. She worked a desk. She knew what people called about at three." },
          { t: 'p', text: "She did not say any of that. She cracked the peppermint in her back teeth and slid the clipboard across. “Sign for a package.”" }
        ] }
    ] },
    { t: 'p', text: "“I don’t have a package.”" },
    { t: 'p', text: "“Sign anyway. Three times. For security.”" },
    { t: 'p', text: "It was the oldest rule she had, older than the lanyard. He took the pen on its chain and signed the package log on three lines, *W. Kincaid, W. Kincaid, W. Kincaid,* for nothing, while she read each one upside down as it went on." },
    { t: 'if', cond: "f.hour === 'told'", then: [
      { t: 'p', text: "When he looked up she was smiling. It was a real smile, and it had arithmetic in it." }
    ], else: [
      { t: 'if', cond: "f.hour === 'half'", then: [
        { t: 'p', text: "When he looked up she was smiling at the three of them. It was the desk smile. He had never been on that side of it for longer than a joke." }
      ], else: [
        { t: 'p', text: "When he looked up she was smiling, all of it, at a boy who would sign for nothing because she said to. He had the pen in his hand and the sentence in his coat." }
      ] }
    ] },
    { t: 'p', text: "She took a peppermint out of the jar and slid it across the clean rectangle, like a man in a movie sliding an envelope." },
    { t: 'p', text: "“Go eat. It’s the chicken that’s shaped like a different chicken. Take Isaiah, he’ll say grace over it, it needs the help.”" },
    { t: 'p', text: "He took the peppermint and went up the north stairs, and did not look back at the desk, because he never had and it would have meant something to start." },
    { t: 'beat', text: "When he was on the stairs she unlocked the back office and brought the binder out." },
    { t: 'beat', text: "Wednesday, in her own capitals: *Guest: C. Mahler. Host: W. KINCAID.*" },
    { t: 'beat', text: "Then five weeks back, in the smallest handwriting on the page: *C. WHITLOCK. Host L. ZHOU, 4N. In 9:41. Out 9:43.*" },
    { t: 'beat', text: "She shut it." }
  ],
  next: 'teddy_sun'
});
