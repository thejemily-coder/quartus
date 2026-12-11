// S5E01 two_closings — "Two Closings" — TIER-1 (Wes/Caroline). CALL #96. The Kincaids' back step, Carmel.
// Sun May 9, 10:41 PM EDT. Heat 2. First voice since the porch: a second of nothing, both laughing at it. "Kincaid," not the old one.
// Two closing times (Lake Forest an hour behind; the 11:57 runner, new variant, #96 only). m7 s5e01m7_drive (hours | road | top).
// Lake Forest in the minutes voice. "To the face" defined: he starts the Ruth Ann sentence and she stops him at once; a short list of
// sentences she will not say by phone and a shorter one she will not let him say; "Until then the desk proposes to be unbearable."
// He hears only that she is happy. Eighteen minutes. Her surname four ways. Closing texts at 11:58 PM and 12:58 AM EDT.
// NEVER: Ruth Ann discussed; Reid; the words; a plan; "Wes"; politics; Wes saying "to the face". Stats: calls.count +1 (-> 96).
PART('two_closings', {
  title: "Two Closings",
  location: "Carmel · the Kincaids’ back step",
  time: 'Sun May 9, 2010 · 10:41 PM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "Mother’s Day was over in every room but the kitchen, where his mother was putting the good dishes away in the order they lived in. Maggie had gone back to Indianapolis with a foil pan on the passenger seat. Connor had gone back to West Lafayette and taken the doorframe with him on the way out, nearly, and apologized to it again. Teddy was asleep with the radio on." },
    { t: 'p', text: "Wes had been on the back step since ten. Nobody had told him she would ring. Nobody had told him she would not. He had the phone on his knee, face up, and he had stopped pretending to himself that he was out there for the air." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Sun 10:41 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "He answered it in the middle of the first ring." },
    { t: 'p', text: "Then neither of them said anything. It lasted about a second. He could hear her hearing him not say anything, and she could certainly hear him, and at the end of the second they both laughed at it, at the same time, at the plain foolishness of two people who had talked on the telephone ninety-five times and could not now think how to start." },
    { t: 'p', text: "“Kincaid,” she said." },
    { t: 'p', text: "It was not the old one. The old one had come from the far side of a room, a door held open for him by somebody who was staying where she was. This one came from close up. It had a laugh still in it, left there on purpose." },
    { t: 'p', text: "“Hi.”" },
    { t: 'p', text: "“It is nine forty-one here,” Caroline said, “and ten forty-one there. I have checked both clocks. The desk finds itself with two closing times. It proposes to observe both, and to be late for each.”" },
    { t: 'p', text: "“That’s a lot of closing.”" },
    { t: 'p', text: "“It is a great deal of desk. I have been sitting up straight since one o’clock. It has to go somewhere.”" },
    { t: 'p', text: "He could hear where she was: a hard echo, and leather that creaked when she moved. A car with the engine off, in a building." },
    { t: 'choice', id: 's5e01m7_drive', style: 'dialogue', prompt: "*She drove north at first light, on two hours’ sleep.*", options: [
      { tag: 'The hours', text: "“How long did it take you?”",
        fx: { flag: { s5e1Drive: 'hours' }, log: "Sun May 9, call #96. I asked how long her drive took." },
        blocks: [
          { t: 'p', text: "“How long did it take you?”" },
          { t: 'p', text: "“Four hours and a half, door to door. I was passed outside Lebanon by a man towing a boat, and I have not forgiven him. There is no water in Lebanon. I looked.”" }
        ] },
      { tag: 'The road', text: "“Which way’d you go?”",
        fx: { flag: { s5e1Drive: 'road' }, log: "Sun May 9, call #96. I asked her which way she drove." },
        blocks: [
          { t: 'p', text: "“Which way’d you go?”" },
          { t: 'p', text: "“Thirty-seven to the city. Sixty-five to Gary, of which the desk will say nothing, on advice. Then the Skyway, because it charges you, and a road that charges you must be the better road.” A pause. “It is not. I have taken it for nine years.”" }
        ] },
      { tag: 'The top', text: "“Was the top down?”",
        fx: { flag: { s5e1Drive: 'top' }, log: "Sun May 9, call #96. I asked whether she drove north with the top down." },
        blocks: [
          { t: 'p', text: "“Was the top down?”" },
          { t: 'p', text: "“It was up. The desk does not arrive at its mother’s table on Mother’s Day looking as though it has been pulled through a hedge.” She considered. “The window was down an inch. I allowed Indiana an inch.”" }
        ] }
    ] },
    { t: 'p', text: "He asked her how it had been, the day, and she gave it to him in the voice she kept for the minutes of meetings she had not wanted to attend." },
    { t: 'p', text: "“Lunch was held. It was held at one, for four persons, with lilies. My father carved, and announced the carving as he carves, stroke by stroke, like a man calling a horse race. My grandmother has ruled that Indiana agrees with me. There was no dissent. There was, I think, no opportunity for any.”" },
    { t: 'p', text: "“And your room?”" },
    { t: 'p', text: "“My room has kept its wallpaper and its opinions.”" },
    { t: 'p', text: "He laughed out loud, on the step, at a quarter to eleven at night, and a light went on next door and then thought better of it." },
    { t: 'p', text: "“Kincaid.” That was the second way: a ruler laid on a desk. “You will wake Carmel.”" },
    { t: 'p', text: "“Carmel goes to bed at nine.”" },
    { t: 'p', text: "He told her his own day, because she asked, and she listened to all of it as though it were news from a capital. His sister up from the city. His mother at the head of the table with all five of hers at it, happy in a way that he did not have a word for and did not try to find one. Teddy coming in from the den to report a perfect game, out by out, with a grandmother in it. His brother on this same step at four o’clock, asking him twice whether he was good." },
    { t: 'p', text: "“And are you?”" },
    { t: 'p', text: "“I’m on a step.”" },
    { t: 'p', text: "“That is not an answer. That is an address.”" },
    { t: 'p', text: "“Connor graduates Saturday. My mom’s doing chairs again. That’s mostly what I’ve got for news.”" },
    { t: 'p', text: "She let that go by without comment. He could hear her letting it go by." },
    { t: 'p', text: "Then there was the thing. He had carried it since Wednesday at midnight, when he had had the first word of it in his mouth on this same telephone and had let her talk over the space where it should have gone. He had been glad of that silence for about a day. Then he had not been glad of it at all. She ought to have it from him. He drew breath." },
    { t: 'p', text: "“Listen. There’s a thing about Ruth Ann I should have—”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "She said it lightly, and she said it at once, and it stopped him as a hand on his arm would have." },
    { t: 'p', text: "“It isn’t—”" },
    { t: 'p', text: "“Kincaid. Listen to me, because I have thought about this, and I had four and a half hours to think in.” Her voice was not the desk’s. It was quick, and warm, and very sure of itself. “There is a short list of sentences that I am not going to say to you down a telephone. There is a shorter list that I am not going to let you say down one. Every item on both of them is heavy. You will have every one of them to your face. I said so on a step, and I find that I meant it as a rule and not as a figure of speech.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“Until then,” said Caroline, “the desk proposes to be unbearable.”" },
    { t: 'p', text: "What he heard was that she was happy. He had heard her pleased, and amused, and once or twice he had heard her nearly kind to herself. He had never heard this. It came down the line from a car in a garage in Illinois like heat off a road. He let the sentence about Ruth Ann go back where it had come from. It would keep. It seemed to him tonight that everything would keep." },
    { t: 'p', text: "So she was unbearable, and he let her be. She wanted to know about the yard. He told her: a maple, a fence his father had put up badly in 1997 and defended ever since, and eleven birdhouses stacked by the shed, which were on his mother’s list for the week and had been on it, in one form or another, for three summers. She wanted to know whether his mother had a great many birds. He said she had a list. She said that the desk had found its people at last." },
    { t: 'p', text: "Then for a little while neither of them said anything. It was not the old kind of quiet, where he waited to find out what it meant. There was nothing in it to find out. He could hear her breathing in a cold building two hundred and seventy miles away, and the leather creak once as she moved." },
    { t: 'p', text: "“I have rung you to say nothing,” she said at last, and laughed, at herself, a short surprised laugh. “I have never in my life telephoned anybody to say nothing. I am finding it very restful. I may take it up.”" },
    { t: 'p', text: "“Kincaid?” That was the third way, a question, when the quiet came back and lasted. “Are you there?”" },
    { t: 'p', text: "“I’m here.”" },
    { t: 'p', text: "“Good. I wanted it confirmed. Tuesday, then. I shall telephone on Tuesday at three minutes past eleven. My eleven. The desk has never cared for a round number.”" },
    { t: 'p', text: "“I’ll be up.”" },
    { t: 'p', text: "“I had assumed so.” A pause, with the smile in it. “Kincaid.”" },
    { t: 'p', text: "That was the fourth way. It was not a greeting or a ruling or a question. It was the name said for its own sake, once, and then the line was closed. Eighteen minutes. He had been keeping count of the ways without meaning to, the way he had once kept count of pitches." },
    { t: 'p', text: "He stayed on the step. At two minutes to midnight the phone went on his knee." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "The desk is closed. Eastern edition. One minute late, as undertaken.", time: 'Sun 11:58 PM' }
    ] },
    { t: 'p', text: "He did not answer it. He did not text her; that was hers, and he had never had to be told. He went in and wound the watch and came back out with a glass of water, and sat, and was not tired." },
    { t: 'p', text: "At two minutes to one it went again." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "The desk is closed. Central edition. Late for both. It regrets nothing.", time: 'Mon 12:58 AM' }
    ] },
    { t: 'p', text: "He read it twice in the dark and grinned at his father’s fence, as though the fence had said it." }
  ],
  next: 'slide_one'
});
