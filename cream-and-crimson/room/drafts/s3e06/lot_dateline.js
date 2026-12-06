// S3E06 lot_dateline — TIER-1 (Group A, the desk). Call #28, Sun 11:50 PM, the Accord in the Teter lot. Card 3:52. calls.count 27 -> 28.
// callsKnown working as set up: he tells Kelsey the call is coming before it rings. She sends "tell her we lost" down the line.
// He files the Franklin paragraph asked for on Saturday (church, family, game, score, whether the mother can cook; no color).
// Beat-reporter register. She says "Miss Arnett", never a first name, never a word against her. No jealousy beat (caroline.jealous holds at 11).
// "It was told once to stay out of a kitchen. It was six." touches no sealed fact (no sister, no year, no name) and is moved on from at once.
// One president (1977, Vandeveer; chapter list, SERIES_CANON #50). No interior that teter_jersey would have to answer; the narration
// does not set the call beside the stairs. Reads fieldReport only for her opening line ('plain' sent no dateline). Ends on her lamp.
PART('lot_dateline', {
  title: "A Franklin Dateline",
  location: "Teter Quad, the lot · the Accord, engine running",
  time: 'Sun Feb 7, 2010 · 11:48 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He put the Accord in the end space, against the wall the plow had left, and she woke all at once, which was how she did everything. Her hand came off his knee. She had both foil plates in her lap and a crease down one cheek from the window." },
    { t: 'p', text: "“Are we *home?*”" },
    { t: 'p', text: "“You are.”" },
    { t: 'p', text: "His phone was in the cup holder, face up, where it always was. The dash said 11:48. He left the engine running for the heat." },
    { t: 'p', text: "“Caroline’s going to call in about a minute,” he said. “The desk. It’ll be five minutes, and then I’m up.”" },
    { t: 'p', text: "Kelsey was getting her legs under her, with a plate in the crook of each arm. She did not look at the phone. She looked at him, puffy and solemn." },
    { t: 'p', text: "“Tell her we lost. Tell her your girlfriend’s in mourning and requires a witness.” She found the door handle with her elbow. “I’m going up to evict Bree. It’s in the treaty. Thirty seconds, then she has to go.”" },
    { t: 'p', text: "She leaned over both plates and kissed him. She tasted of ham and sleep. Then she was out in fourteen degrees in a Manning jersey with her coat open, and she shut the door with her hip." },
    { t: 'p', text: "“Thank you,” she told it, through the glass." },
    { t: 'p', text: "She went up the walk on the crust with the plates held level. The door of Teter got thanked too. He saw her say it." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: '11:50 PM' }
    ] },
    { t: 'p', text: "Ten to twelve. One ring." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'if', cond: "f.fieldReport === 'plain'", then: [
      { t: 'p', text: "“The desk has a score on its screen and no dateline over it. It was promised a dateline.”" }
    ], else: [
      { t: 'p', text: "“The desk has a dateline on its screen and nothing under it.”" }
    ] },
    { t: 'p', text: "“The correspondent has the rest. He’s in a parking lot.”" },
    { t: 'p', text: "“Then he may file sitting down. Go ahead.”" },
    { t: 'p', text: "He had been carrying it since midnight on the step. It had got shorter all day. He gave it to her at dictation speed, with his eyes on the windshield, where the defroster was losing a small argument." },
    { t: 'p', text: "“Franklin, Indiana. Sunday. A church, a family and a football game. The church has a flag by the pulpit. The family hands a man a dish before it asks his name. The game was the Super Bowl. Saints thirty-one, Colts seventeen. The mother can cook. The correspondent was given a job.”" },
    { t: 'p', text: "He heard a pencil. She was taking it down, on a stair in Read, at midnight, and she did not ask him to slow up." },
    { t: 'p', text: "“What job.”" },
    { t: 'p', text: "“Ice.”" },
    { t: 'p', text: "“The desk has never in its life been trusted with ice.” The pencil stopped. “It was told once to stay out of a kitchen. It was six.”" },
    { t: 'p', text: "It was the smallest true thing about her own house that she had offered in a week. She had gone on before he could pick it up." },
    { t: 'p', text: "“Second graf. The dish. He ate what was in it.”" },
    { t: 'p', text: "“Four times. There are witnesses.”" },
    { t: 'p', text: "“The desk will not need them. It can hear that he has been fed. He is speaking more slowly.”" },
    { t: 'p', text: "“The desk asked for no color. It notes that the correspondent has filed none and that the piece is nevertheless not dry. It does not know how he does that.”" },
    { t: 'p', text: "“He left out the dog.”" },
    { t: 'p', text: "“There is a dog.”" },
    { t: 'p', text: "“Named Peyton.”" },
    { t: 'p', text: "“Naturally there is. Strike it; that is color, and the desk supplies its own.” A page went over. “The desk’s end is reported, since it is owed. Forty women, one television, a floor. A first down was explained to it in bobby pins. It inquired at one point whether a thing was good and was told, *for Indiana.*”" },
    { t: 'p', text: "“That’s about right.”" },
    { t: 'p', text: "“It thought so.”" },
    { t: 'p', text: "The heater ticked. He had a message to deliver, and he delivered it." },
    { t: 'p', text: "“One item from the field. The third party sends word that she is in mourning.”" },
    { t: 'p', text: "“The desk sends its condolences to Miss Arnett. It has been informed that it also lives here.”" },
    { t: 'p', text: "“I’ll pass it up.”" },
    { t: 'p', text: "“Do. And one for the examiners, since the correspondent has the list in his head and no light to read by.”" },
    { t: 'p', text: "“Nineteen seventy-seven.”" },
    { t: 'p', text: "“Vandeveer. Joan Vandeveer.”" },
    { t: 'p', text: "“One for one.”" },
    { t: 'p', text: "“It is a low bar and the desk is over it.” Her radiator knocked, twice. “The desk has a paddle and four minutes. It will not keep a correspondent in a parking lot. Good night, Kincaid.”" },
    { t: 'p', text: "“Good night, Whitlock.”" },
    { t: 'beat', text: "*3:52*" },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, log: "Sun Feb 7, 11:50 PM. Filed from the lot. No color." } },
    { t: 'p', text: "He turned the engine off. The fan ran down, and the lot was quiet, with a crust on it." },
    { t: 'p', text: "On the third floor a lamp came on in her window." },
    { t: 'p', text: "He took the keys and went up." }
  ],
  next: 'teter_jersey'
});
