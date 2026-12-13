// S5E04 cold_open — "One Note" — TIER-1 (Wes/Caroline). Thu Jun 17, 2010, 9:58 PM EDT (8:58 CDT). The Kincaids' back step.
// Call #111 (number NOT printed). She is in the Saab, parked, engine off, in the dark, Lake Forest. Caroline EXTERIOR ONLY.
// THE RITUAL, FIRST TIME: he read it first (lunch, Garland's tailgate; nobody shown); he reads it TO her; "Your one note." (hers,
// coined here; he never says it); c1 s5e04c1_note (paragraph | word | name); SHE IGNORES IT; the four rules of the desk; Thursdays.
// E. Reade's prose on the page: 3 excerpts, ~100 words total (cap 120). Honors: the cab radio's two million (estimate + a sentence
// about estimating; NOT "Somebody stood on a roof and multiplied"); the man crying in a jersey; nothing about a red hat; no buses.
// E3 READ (§1.5 #1): her first line after hello, keyed on s5e3First (again | save | text); canon = text ("thursday." from the Remington pump).
// The breath on the recording is heard only on 'again'; the late beat branches on it.
// NEVER: the whole piece; anyone in the house hearing; Reid; "Not yet."; the $150; her interior; a promise beyond "Sixteen days."
// Flags: s5ReadeRitual 1, s5e4Note. fx: caroline.trust +1; calls.count +3 (#109 Sun Jun 13 off page, #110 Tue Jun 15, #111 tonight).
// Her "Wes": 1 (close). Touches: none.
PART('cold_open', {
  title: "One Note",
  location: "Carmel · the Kincaids’ back step",
  time: 'Thu Jun 17, 2010 · 9:58 PM EDT',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "He had read it at noon, on Garland’s tailgate, with a sandwich he did not start until he was done. It had gone up on the paper’s site that morning. He had read it through three times and put the phone back in his shirt." },
    { t: 'p', text: "Now it was open on the laptop, on his knees, on the back step. *The Lakefront Weekly* had a gray masthead and an advertisement for a futon store. Under the headline it said ***E. READE***, in small capitals, and nothing else about her." },
    { t: 'p', text: "She had called on Sunday night, from Lake Forest, to learn that he was home. She had called on Tuesday. Neither time had she said one word about it. Tonight the phone went at two minutes to ten, which was nearly two hours early." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Thu 9:58 PM' }
    ] },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“You’re early.”" },
    // E3 READ (§1.5 #1): s5e3First. Canon = 'text'.
    { t: 'if', cond: "f.s5e3First === 'save'", then: [
      { t: 'p', text: "“I am. You saved the recording. Mr. Strand would say filed.” Behind her voice there was canvas, and something ticking. “I am in the car. It is not going anywhere. It is in my own drive with the lamps off, because it is the one room in this house that locks.”" }
    ], else: [
      { t: 'if', cond: "f.s5e3First === 'text'", then: [
        { t: 'p', text: "“I am. You sent me one word on Sunday, and you put a full stop after it. It is Thursday.” Behind her voice there was canvas, and something ticking. “I am in the car. It is not going anywhere. It is in my own drive with the lamps off, because it is the one room in this house that locks.”" }
      ], else: [
        { t: 'p', text: "“I am. You did not answer the recording. I took that for obedience.” Behind her voice there was canvas, and something ticking. “I am in the car. It is not going anywhere. It is in my own drive with the lamps off, because it is the one room in this house that locks.”" }
      ] }
    ] },
    { t: 'p', text: "“Your blinker’s on.”" },
    { t: 'p', text: "“It is. I find that I like the company.” She did not turn it off. “You have read it.”" },
    { t: 'p', text: "“At lunch. Before anybody.”" },
    { t: 'p', text: "“And shown it to whom?”" },
    { t: 'p', text: "“Nobody.”" },
    { t: 'p', text: "“No.” It was not surprise. “Then you are to read it to me. All of it. In your voice, which is not a newspaper’s.”" },
    { t: 'p', text: "“You wrote it.”" },
    { t: 'p', text: "“I wrote it on a Friday night with my shoes off. Since then it has been set in a column, next to a futon, and it has gone quite strange. I can no longer hear it. I should like to know whether it is any good, and I cannot find out from here.” The signal ticked. “Begin at the beginning. Do not do a voice.”" },
    { t: 'p', text: "The kitchen light was off behind him. Upstairs somebody ran a tap. He turned the laptop so the screen was out of the window’s line, and he read." },
    { t: 'p', text: "*“The city says two million. It is a figure arrived at from a height, and it has the confidence of all such figures. From the pavement on Washington Street the count was nearer forty, and I can vouch for every one of them.”*" },
    { t: 'p', text: "He had been beside her when a cab radio said that number, at a light, with its windows down. She had said a sharper thing about it then, out loud, and written something in the notebook. The sharper thing was not in the paper. What was in the paper was politer, and he thought it was better." },
    { t: 'p', text: "He had not read anything aloud at any length since a tenth-grade English class, and that had been his mother’s. His voice was flat and it came from Hamilton County. Her sentences were longer than anything he said in a day, and he found out where they turned by getting there. By the second paragraph he had stopped hearing himself. There was a child asleep on its father’s head. There was a woman selling water out of a stroller, with the baby on her hip. There was not a bus in it anywhere. There was nothing about a red hat; he had looked for one at noon, twice, and had been relieved, and something else." },
    { t: 'p', text: "*“A man of fifty in a jersey stood with his mouth open and wept. His three friends looked at a bank, a bus stop and the sky. It was the most considerate thing I saw done all day, and nobody was thanked for it.”*" },
    { t: 'p', text: "She was breathing. He could hear it between the paragraphs, under the canvas, and the signal going on like a clock in another room. She did not say *go on.* She did not make a sound at the man in the jersey. He read to the end." },
    { t: 'p', text: "*“By four the street was only a street again, and rather pleased with itself.”*" },
    { t: 'p', text: "He stopped. He did not say anything. He had no idea what a person said. In the yard the Hendersons’ sprinkler came round and hit the fence. On the telephone there was a girl in a parked car, two hundred miles off, who had just heard eight hundred of her own words come back to her out of Indiana, and she was not saying anything either." },
    { t: 'p', text: "One. Two. Three. Four." },
    { t: 'p', text: "“Your one note,” said Caroline." },
    { t: 'choice', id: 's5e04c1_note', style: 'dialogue', prompt: "*“Your one note.”*", options: [
      { tag: 'Plain', text: "“The second paragraph. Cut it.”",
        fx: { stat: { 'caroline.trust': 1 }, flag: { s5e4Note: 'paragraph', s5ReadeRitual: 1 }, log: "Thu Jun 17, the back step. I read her first piece to her over the phone. She asked for one note. I told her to cut the second paragraph." },
        blocks: [
          { t: 'p', text: "“The second paragraph,” he said. “Where it says what a parade is for. Everything after that shows it. Cut it.”" },
          { t: 'p', text: "There was a pause with a good deal of canvas in it." },
          { t: 'p', text: "“You have found it. That is the one.” She sounded pleased, and a little as if she had been pickpocketed. “I am keeping it. I should like to be reminded, every time I look, that I can write badly on a deadline. It will be good for me.”" }
        ] },
      { tag: 'Exact', text: "“Last line. Lose ‘rather.’”",
        fx: { stat: { 'caroline.trust': 1 }, flag: { s5e4Note: 'word', s5ReadeRitual: 1 }, log: "Thu Jun 17, the back step. I read her first piece to her over the phone. She asked for one note. I told her to lose one word in the last line." },
        blocks: [
          { t: 'p', text: "“Last line,” he said. “‘Rather pleased.’ Lose ‘rather.’ The street’s pleased or it isn’t.”" },
          { t: 'p', text: "“One word.”" },
          { t: 'p', text: "“You said one note.”" },
          { t: 'p', text: "“I did. I had not thought you would be so economical with it.” He heard her say the line over, under her breath, both ways. “The word stays. I shall think of you every time I regret it.”" }
        ] },
      { tag: 'Truth', text: "“Your name’s wrong. It should be yours.”",
        fx: { stat: { 'caroline.trust': 1 }, flag: { s5e4Note: 'name', s5ReadeRitual: 1 }, log: "Thu Jun 17, the back step. I read her first piece to her over the phone. She asked for one note. I said the name on it should be hers. She asked for a real one." },
        blocks: [
          { t: 'p', text: "“Your name’s wrong,” he said. “The one on top. It should be yours.”" },
          { t: 'p', text: "The signal ticked five times. He counted them." },
          { t: 'p', text: "“That is not a note,” said Caroline. “That is a wish. I am going to let it go by, and I am telling you that I have. Give me a note.”" },
          { t: 'p', text: "“Last line. ‘Rather pleased.’ Lose ‘rather.’”" },
          { t: 'p', text: "“Thank you.” He heard her say the line over, under her breath, both ways. “The word stays. I shall think of you every time I regret it.”" }
        ] }
    ] },
    { t: 'p', text: "“So you’re not taking it.”" },
    { t: 'p', text: "“Certainly not. I asked for it. I did not say what I should do with it.” She was enjoying herself now; he could hear her sit back. “These are the rules of the desk, and I shall say them once. You read it first. You read it to me. You are allowed one. I am allowed to ignore it.”" },
    { t: 'p', text: "“Every time.”" },
    { t: 'p', text: "“Thursdays. When there is one.” The signal went on. “You were good at the man in the jersey. You slowed down for him. I had not told you to.”" },
    { t: 'p', text: "“It’s good,” he said. “All of it. I read it three times before I ate.”" },
    { t: 'if', cond: "f.s5e3First === 'again'", then: [
      { t: 'p', text: "She did not answer that at once. He heard her breathe in, and let it go, and he thought of another breath, on a recording, that he had been given by accident and was never going to mention. When she spoke it was the desk again, and brisk." }
    ], else: [
      { t: 'p', text: "She did not answer that at once. He heard her breathe in, and let it go. When she spoke it was the desk again, and brisk." }
    ] },
    { t: 'p', text: "“You have a slab at seven. Shut the machine. I am going to sit here a little longer and then go in and be asked where I have been.” A click; the ticking stopped. “Sixteen days.”" },
    { t: 'p', text: "“Sixteen days.”" },
    { t: 'p', text: "“Wes.”" },
    { t: 'p', text: "She was gone. He sat with the screen lit on his knees and the small capitals at the top of it, and read the second paragraph again, to see whether it was as bad as she thought. It was not very bad. He shut the machine." },
    { t: 'set', fx: { stat: { 'calls.count': 3 } } },
    { t: 'card', kind: 'act', text: "THE FOURTH" }
  ],
  next: 'the_fourteenth'
});
