// S3E03 name_call — TIER-1 (W/C). Call #12 (nine minutes, by her count). calls.count 11 -> 12 (bunker_jets counts #13 inline).
// Flags: deskAskedName, nameGiven. kelsey.ledger +1 every road (0 -> 1). No Caroline meter moves.
// The opening and the nineteen doors are verbatim. She does not disparage Kelsey by a syllable; she asks nothing a file does not need.
PART('name_call', {
  title: "A Different Sort of File",
  location: "Briscoe Quad, the north stairs · the Kappa Rho house, a back stair (heard)",
  time: 'Sat Jan 23, 2010 · 12:10 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He had been on the step since a quarter to twelve. Nobody had told him to be. She had said Saturday, for the examining, and that she would not say when. It was not Saturday yet, and he did not think the first ten minutes of it were what she had meant. He had come down anyway, with the watch. Above him, through the fire door, the lounge television was still going, turned down, for the four or five who could not leave a man alone with his last night at a desk." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: '12:10 AM' }
    ] },
    { t: 'p', text: "Ten past. It was not an hour she had used. He answered on the first ring, and she did not say his name, and did not wait for hers." },
    { t: 'p', text: "“Statement. A name is how one starts a file. The desk declined two in December. It finds that this is a different sort of file.”" },
    { t: 'p', text: "There was a house round her voice. It was a narrow stair, with carpet on it, and a long way below her somebody was stacking plates." },
    { t: 'p', text: "She was asking. Twenty-four hours ago, very nearly to the minute, she had said in so many words that she was not, and she knew he had that entered. She had decided to be seen changing her mind. She was doing it once, and by the form." },
    { t: 'choice', id: 'e3c13_file', style: 'dialogue', prompt: "*Last night the desk was not asking a name. Tonight it has filed for one.*", options: [
      { tag: 'Plain', text: "Give it.",
        fx: { flag: { deskAskedName: true, nameGiven: 'once' }, log: "The desk asked a name." },
        blocks: [
          { t: 'p', text: "“Kelsey,” he said." }
        ] },
      { tag: 'Desk', text: "“The desk said it wasn’t asking.”",
        fx: { flag: { deskAskedName: true, nameGiven: 'twice' }, log: "The desk asked a name." },
        blocks: [
          { t: 'p', text: "“The desk said it wasn’t asking.”" },
          { t: 'p', text: "“The desk has amended. It is asking.”" },
          { t: 'p', text: "“Kelsey.”" },
          { t: 'p', text: "She did not thank him for it. She let about a second go by instead, as she did for anyone who had read a rule back to her correctly, and he would sooner have had that." }
        ] }
    ] },
    { t: 'p', text: "“Kelsey what.”" },
    { t: 'p', text: "“Arnett.”" },
    { t: 'p', text: "“From.”" },
    { t: 'p', text: "“Franklin.”" },
    { t: 'p', text: "Nothing. Then there was a sound, cloth and a board, that was a person sitting down on a stair." },
    { t: 'p', text: "“…Sky blue. A scarf.”" },
    { t: 'p', text: "The scarf was yellow. The sky blue was the house. She had them in the order she had seen them, and he let the order stand." },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "“Alpha Delta Tau. A pledge.”" },
    { t: 'p', text: "“Yes.” He had the rail in his hand again. “You know her?”" },
    { t: 'p', text: "“I stood behind her at nineteen doors. She thanked every one. It was the only sincere thing said on this street that week. I counted.”" },
    { t: 'p', text: "He had been on a porch that week, with a shovel." },
    { t: 'p', text: "“Why’d you count?”" },
    { t: 'p', text: "“The desk counts. It was a long week, and there was very little else on offer that repaid the arithmetic.”" },
    { t: 'p', text: "“She thanked the doors.”" },
    { t: 'p', text: "“‘Thank you so much.’ Not the girl holding it; that girl had her own, separately. The door got one to itself, on the way out, every time. By the ninth the desk had begun to listen for it. By the fourteenth it minded when one was shut too quickly for her to finish.”" },
    { t: 'p', text: "“She thanks the ball,” he said. “In volleyball.”" },
    { t: 'p', text: "“Then she is consistent. The desk rates that above nearly anything.”" },
    { t: 'if', cond: "f.teamReport === 'roster'", then: [
      { t: 'p', text: "“Johnson County,” she said, after a moment. “Then the setter is accounted for. The desk was given a roster on Wednesday with seven surnames and a hole in it. It did not ask about the hole.”" },
      { t: 'p', text: "“No.”" },
      { t: 'p', text: "“The desk reads a file, Kincaid. It does not go through the pockets.”" }
    ] },
    { t: 'p', text: "He did not know what to do with nineteen doors. He had come down here braced, a little, for a clerk. He had got a witness instead, and the witness had been standing two feet behind a girl he had not met yet, counting, while he salted a walk across the street. Nothing in the stairwell told him what that was. The bulb hummed." },
    { t: 'set', fx: { stat: { 'kelsey.ledger': 1 } } },
    { t: 'p', text: "The plates had stopped. She let the quiet run a little and then put something into it." },
    { t: 'p', text: "“One item, Kincaid. Not this one.”" },
    { t: 'p', text: "“A man on television said goodbye to his desk tonight. The floor stayed up for it. He’d had it seven months.”" },
    { t: 'p', text: "“The desk was told. Seven months is no tenure at all. The desk does not care to watch a desk being taken from anybody. It will say no more. It has an interest.”" },
    { t: 'p', text: "“Declared.”" },
    { t: 'p', text: "“Thank you. Was he gracious?”" },
    { t: 'p', text: "“He asked people not to be cynical. Sully says he’s getting forty million dollars.”" },
    { t: 'p', text: "“Then he may ask what he likes. And the can?”" },
    { t: 'p', text: "“Thirty-some strokes on the board. Isaiah put in a ten and took one stroke for it. He says he only did it once.”" },
    { t: 'p', text: "“Mr. Booker is correct, and should be let alone. The house gave by check, in an envelope with the crest on it. The desk gave separately, and without stationery.” She got up; he heard the board give her back. “The file.”" },
    { t: 'p', text: "She closed it aloud. It was how she closed everything, so that it could be heard to shut." },
    { t: 'p', text: "“Arnett, Kelsey. Franklin. Thanks doors. The desk has what it requires and will not ask for more.”" },
    { t: 'p', text: "“Entered.”" },
    { t: 'p', text: "“That is nine.” She was already going; the carpet had her. “You were struck in the face on her account.”" },
    { t: 'p', text: "“On the floor’s.”" },
    { t: 'p', text: "“Mm. Good night, Kincaid.”" },
    { t: 'p', text: "“Good night, Whitlock.”" },
    { t: 'p', text: "The clasp clicked, and the line went." },
    { t: 'beat', text: "*8:53*" },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "He stayed on the step with the penny by his heel. The file had three things in it. One was a name, and one was a town, and the third was the best thing anybody had said about her yet. He had not been the one to say it." },
    { t: 'p', text: "Upstairs the television was off. Somebody had left the coffee can on the arm of the couch, and the board said what it said. He counted the strokes on his way past, because she would have." }
  ],
  next: 'forest_lobby'
});
