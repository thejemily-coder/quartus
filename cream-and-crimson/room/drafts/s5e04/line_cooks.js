// S5E04 line_cooks — "More Ice" seam / "Line Cooks" — TIER-1 (Wes/Caroline). CALL #116. Thu Jul 1, 2010, 9:55 PM EDT (8:55 CDT). The back step.
// One clause each: #114 Sun Jun 27 (short; she had the Hallorans); #115 Tue Jun 29 (Kagan's hearings, V: began Mon Jun 28; her father's view of
//   Quinn and Brady, his opinion reported and hers withheld).
// THE RITUAL, SECOND TIME, as settled form (seam 1 with cold_open; NOT re-explained): he read it first at lunch (Garland's tailgate, a sandwich in
//   his other hand: seam with speaker); he reads it to her; one note; she ignores it; both quicker, and both notice. Piece #2: the people who
//   cook at the Taste of Chicago (V: Jun 25-Jul 4), reported the opening weekend. E. Reade's prose on the page: ~90 words incl. the FIXED sentence
//   (seam 2: identical to speaker, to the comma):
//   "A man who has fed four hundred strangers before noon does not ask what they thought of it. He asks if there is more ice."
// Saturday: Lake Forest at nine, Hamilton County by two his time. Reid knows and approves, verbatim from him as she reports it: "Have fun with the
//   Kincaids, Care. Bring me a pie." She takes it as an instruction. Wes will tell his mother (seam: main_street, Ellen's pie "for the young man who
//   asked"; speaker, Reid's "a pie with my name on it"). What she is bringing his mother: decided, not told (seam: hamilton_county "I was not told
//   what one carries, so I have had to guess"; the round tin). Shoes on a back step (seam: low_things, bare feet); she reports practice, not the old line.
// SPENT: "Your one note." as a surprise (she says "Note." now: the form); "I mean to be good at it by the Fourth." (progress only).
// NEVER: the byline in anyone else's hearing; where she sleeps as a charged thing (the board says Maggie's room, in green, since Wednesday).
// Flags: s5ReadeRitual 2, s5ReadeTaste. fx: calls.count +3 (#114, #115, #116). Her "Wes": 1 (close). Touches: none.
PART('line_cooks', {
  title: "Line Cooks",
  location: "Carmel · the Kincaids’ back step",
  time: 'Thu Jul 1, 2010 · 9:55 PM EDT',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "Sunday’s call had been short; she had had the Hallorans to dinner, and rang from a hallway with a great many voices in it to say so. Tuesday’s had disposed of the Supreme Court hearings in four minutes and the governor’s race in six. Her father thought Brady would win and had said so through an entire leg of lamb. Wes had been given the father’s opinion in full. Hers she had kept back, as she said, for a better offer." },
    { t: 'p', text: "Thursday he read it at lunch. It had gone up overnight. He sat on Garland’s tailgate with a sandwich in one hand and the phone in the other, and the sandwich waited, and he read it through twice and then a third time for one sentence, and put the phone back in his shirt and finished the sandwich without tasting it. Nobody asked what he was reading. Nobody had last time either." },
    { t: 'p', text: "In the front hall, on the board, in his mother’s green, a line had gone up on Wednesday: ***C. WHITLOCK — MAGGIE’S ROOM.*** He had walked past it eleven times since. He had counted the first four." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Thu 9:55 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 3 }, flag: { s5ReadeRitual: 2, s5ReadeTaste: true } } },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“I read it.”" },
    { t: 'p', text: "“I know you read it. Read.”" },
    { t: 'p', text: "He had the laptop open on his knees already, the screen turned from the kitchen window. The kitchen was dark. Upstairs Teddy’s fan was going. He read it to her the way he had the first one, in his own voice, which had not got any more like a newspaper’s in two weeks." },
    { t: 'p', text: "It was about the people behind the booths, not the crowd; the crowd was in every other paper in the city." },
    { t: 'p', text: "*“Behind the counters at the Taste there is a town of about four hundred people. It has no name and no mayor. It has a generator, a hose, and a woman from Cicero who knows where everything is.”*" },
    { t: 'p', text: "He read on. There was a boy of seventeen who had burned his forearm on Friday and was proud of it by Sunday. There was a pierogi stand run by three sisters who did not speak to one another and did not need to. There was a man with tongs. He came to the sentence and read it slower without meaning to." },
    { t: 'p', text: "*“A man who has fed four hundred strangers before noon does not ask what they thought of it. He asks if there is more ice.”*" },
    { t: 'p', text: "He read to the end. He stopped. He did not wait four seconds this time; she did not let him." },
    { t: 'p', text: "“Note.”" },
    { t: 'p', text: "“The man with the tongs. You call him a gentleman twice.”" },
    { t: 'p', text: "“Once is a description. Twice is a policy. It stays.”" },
    { t: 'if', cond: "f.s5e4Note === 'paragraph'", then: [
      { t: 'p', text: "“Your first note was a paragraph. This one is a word. You are getting smaller as you get better, which is the right direction.”" }
    ], else: [
      { t: 'if', cond: "f.s5e4Note === 'word'", then: [
        { t: 'p', text: "“Your first note was a word, and this one is a word. I begin to suspect you of a policy.”" }
      ], else: [
        { t: 'p', text: "“Your first was a wish. This is a note. I have entered that you can do both.”" }
      ] }
    ] },
    { t: 'p', text: "That was all of it. Two weeks ago it had taken a turn signal’s worth of ticking. Tonight he had given it and she had thrown it out in about the time it takes to turn a page. He heard her hear it too." },
    { t: 'p', text: "“We are getting quick,” said Caroline." },
    { t: 'p', text: "“Is that bad?”" },
    { t: 'p', text: "“It is efficient. I am not sure that it is anything else yet. I shall let you know.” Then, in a different voice, lower, not the desk’s: “You slowed down. At the ice.”" },
    { t: 'p', text: "“It’s the best one.”" },
    { t: 'p', text: "“I know which one it is.” A pause. “I wrote it on the Sunday night, at the kitchen table, at a quarter to two, and then I went and stood in front of the open refrigerator for some time. I am not going to tell you what I was doing there.”" },
    { t: 'p', text: "He did not ask. He was smiling at the dark yard like an idiot, and there was nobody to see it, which was the point of a back step." },
    { t: 'p', text: "“Saturday,” she said. “I leave at nine. My nine. I shall be in Hamilton County by two, your time, unless I am sent round your roundabouts again, in which case I shall be in Hamilton County by two and on your street at a quarter past.”" },
    { t: 'p', text: "“They’re easy.”" },
    { t: 'p', text: "“Everything is easy to a man who was born inside it.” The bed, or the chair; something took her weight. “Reid knows. I told him last week, in front of his mother, which is how one tells Reid a thing so that it stays told. He thought it was a very good idea. He said—” and the voice dropped and widened again, the volume and the pleasure, “—*Have fun with the Kincaids, Care. Bring me a pie.*”" },
    { t: 'p', text: "“A pie.”" },
    { t: 'p', text: "“He was perfectly serious. He has heard there are pies in Indiana. I regard it as an instruction, and I intend to carry it out. I do not yet know how. I do not bake. I have never been allowed near an oven in that house except to be photographed beside one at Christmas.”" },
    { t: 'p', text: "“I’ll tell my mother.”" },
    { t: 'p', text: "“You will do no such thing. Your mother has a houseguest coming. She does not need a man in Winnetka on her list.”" },
    { t: 'p', text: "“She’ll want him on it,” Wes said. “You don’t know her. Somebody asks for a pie and she takes it personally.”" },
    { t: 'p', text: "Caroline was quiet a second. “Then I shall be grateful, and I shall carry it level. And the thing I am bringing her is decided.”" },
    { t: 'p', text: "“What is it?”" },
    { t: 'p', text: "“You were consulted, a week ago Wednesday, and you were no use at all. You told me the whole Midwest in a sentence and nothing I could buy. So it is decided, and you will see it when she does.” A rustle of paper. “It is round. That is all you are getting.”" },
    { t: 'p', text: "He laughed, quietly. Somewhere over the trees somebody was setting off bottle rockets three days early, one at a time, like a man testing a microphone." },
    { t: 'p', text: "“One more question,” said Caroline, “and then you may go to bed. Does one wear shoes on a back step? I ask as a matter of form.”" },
    { t: 'p', text: "“Not after June.”" },
    { t: 'p', text: "“I thought not.” She sounded pleased, the way she did when the facts came out on her side. “I have been practicing on ours. There are four, behind the kitchen. On Tuesday evening the man who does the lawn found me on the second one in my stockings and said good evening as though he found me there every night of the week.”" },
    { t: 'p', text: "“It’s progress.”" },
    { t: 'p', text: "“Thank you. That makes two of us.” The planner shut; he knew the sound now the way he knew the screen door. “Two days. I shall not say it again before Saturday. It is a number that does not improve with handling.”" },
    { t: 'p', text: "“Two days.”" },
    { t: 'p', text: "“Wes,” she said." }
  ],
  next: 'bed_corners'
});
