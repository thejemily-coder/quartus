// S3E06 desk_plain — TIER-1 (Group A, the desk). Call #31, Wed 11:44 PM. calls.count 30 -> 31. The last Wes/Caroline contact of the episode.
// Minor e6m12_filed: tell the desk about the fight / keep it -> deskFight 'told' | 'kept'. Cards: 8:55 (told) / 5:10 (kept).
// On told, verbatim: "The desk has no standing and one observation. The source goes formal when he ought to go plain. The desk has been on
// the receiving end and did not care for it. Go and be plain, Kincaid." and "She is good for you, Kincaid. The desk has had that on file for
// two weeks. Do not make it issue a correction." His filing reads bitHow (said | later | left; said is the fallback) so it is true on every road.
// She knows what the hand is and it is not explained. No tell, no interior for her, no jealousy beat, no "Wes"; "more to say" is not paid or
// alluded to; the narration does not remark on who is giving the instruction. She never undermines Kelsey by word or pause.
// On kept: presidents and Ohio State; "The correspondent is short tonight." The narration says only that he did not file it.
// wes.belief does not move. He does not text Kelsey on any road. Presidents are from the chapter's page nineteen (SERIES_CANON #50; never 2005).
PART('desk_plain', {
  title: "Go and Be Plain",
  location: "Briscoe Quad, the north stairs · Read Center, the east stair (heard)",
  time: 'Wed Feb 10, 2010 · 11:44 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He was on the step early. He had been on it since half past eleven, with his back against the wall that said *prove it* and the penny heads up by his heel. The stairwell had dried out since Saturday. Somebody had taken the boots in." },
    { t: 'p', text: "The phone lay beside him on the concrete, face up. There were two threads at the top of it. He had not opened the second one since noon." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: '11:44 PM' }
    ] },
    { t: 'p', text: "Sixteen minutes to twelve. One ring." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "“Business first. The desk sat at a table today. It reports that the table is well run and that its charter is on a napkin.”" },
    { t: 'p', text: "“You were waved down.”" },
    { t: 'p', text: "“The desk could hardly have refused. It would have been remarked on.” It was dry, and it was the end of the subject. Nothing more was said about the aisle. “It was given a doughnut from the previous day by a founder with two votes. It has no complaint to enter.”" },
    { t: 'p', text: "“The secretary logged you at nine minutes.”" },
    { t: 'p', text: "“The secretary is accurate. The card was signed at two minutes to one. The desk does not cut things fine. It was cut fine for it, by a salad.”" },
    { t: 'p', text: "“You didn’t eat the salad.”" },
    { t: 'p', text: "“The desk was not aware that it was being covered. It ate a third of a doughnut and would like that weighed.”" },
    { t: 'p', text: "“Entered. A third.”" },
    { t: 'p', text: "“The desk has nine minutes tonight as well. It notes the coincidence and declines to be superstitious.” A page went over. “One. The desk has a paddle to letter and would like its mind taken off the serif.”" },
    { t: 'p', text: "“What’s wrong with the serif?”" },
    { t: 'p', text: "“The house letters its paddles in a face with feet on it. The desk was raised on newspapers and has no objection to feet. It objects to these feet.”" },
    { t: 'p', text: "“Nineteen ninety-one.”" },
    { t: 'p', text: "“Ostrander. Leigh Ostrander.”" },
    { t: 'p', text: "“One for one.”" },
    { t: 'p', text: "Then it was quiet on the line. It was quiet a half-second longer than their quiets usually ran. Her radiator knocked in it. She did not fill it, and she did not ask. She never asked." },
    { t: 'choice', id: 'e6m12_filed', style: 'dialogue', prompt: "*The line is open. She will not ask.*", options: [
      { tag: 'File it', text: "Tell her about the fight.",
        fx: { flag: { deskFight: 'told' }, log: "Wed Feb 10. The desk said go and be plain." },
        blocks: [
          { t: 'p', text: "“The correspondent has an item,” he said. “It isn’t a good one.”" },
          { t: 'p', text: "“The desk is open.”" },
          { t: 'p', text: "He gave it to her in the form. It was the form he had for hard things, and he could keep it short that way." },
          { t: 'p', text: "“After the desk left the table, the third party did a bit. Last night’s match. The serve, the rotation, a number nine on the other side of the net sitting down. It was good. Then she did the correspondent. The fist. The other hand on the wrist. In a voice. In front of the table.”" },
          { t: 'if', cond: "f.bitHow === 'later'", then: [
            { t: 'p', text: "“He laughed. He let her finish, and she took a bow. Then he took it up with her on the Union steps, afterward, in order, like an agenda. She said he had looked right at her and laughed, and let her go on. She is correct. They have not spoken since noon.”" }
          ], else: [
            { t: 'if', cond: "f.bitHow === 'left'", then: [
              { t: 'p', text: "“He stood up, took his tray and left the table. He did not say a word. He thought that was the correct way to leave. She came out after him onto the Union steps and said he had walked out on her in front of nine people. She is correct. They have not spoken since noon.”" }
            ], else: [
              { t: 'p', text: "“He asked her to stop. He asked in the wrong voice. On the Union steps she told him he had said it like a principal. He then did it again. They have not spoken since noon.”" }
            ] }
          ] },
          { t: 'p', text: "He did not explain the hand. He had never had to, on this line. She had known what the hand was since the fall." },
          { t: 'p', text: "There was a pause. A pencil was set down on her side, on concrete." },
          { t: 'p', text: "“**The desk has no standing and one observation. The source goes formal when he ought to go plain. The desk has been on the receiving end and did not care for it. Go and be plain, Kincaid.**”" },
          { t: 'p', text: "He heard *source.* He had not been one since Friday." },
          { t: 'p', text: "“Source,” he said. “I was reclassified.”" },
          { t: 'p', text: "“A correspondent files. A source is corrected. The desk is using the correct term.”" },
          { t: 'p', text: "“For how long?”" },
          { t: 'p', text: "“For the length of the correction. It is nearly over.”" },
          { t: 'p', text: "He turned the penny a quarter turn with his heel and turned it back." },
          { t: 'p', text: "“He meant it gently,” he said. “The voice. It was the gentlest one he had on him.”" },
          { t: 'p', text: "“The desk knows that it was. That is why the observation is one sentence and not a column.” She did not hurry it. “Gentle and plain are different instruments. He reached for the one he keeps polished. She cannot hear the care in it. Nobody can, from the outside. It sounds like a door being closed quietly, and one would rather it were slammed.”" },
          { t: 'p', text: "“He’s been trying to do right by her. He’d like that in the file.”" },
          { t: 'p', text: "“It has been in the file for some time. The desk can hear it. It is why he is on a step at a quarter to twelve, sounding like a man who has dropped something of somebody else’s.” A breath. “Then do right by her in a short sentence. It need not be a good one.”" },
          { t: 'p', text: "He let that stand. Down on two, a door shut." },
          { t: 'p', text: "“She was trying to make Ruth Ann laugh.”" },
          { t: 'p', text: "“Did she.”" },
          { t: 'p', text: "“No.”" },
          { t: 'p', text: "“No. She would not have.” The pencil tapped, once." },
          { t: 'p', text: "“Then she was doing a kind thing badly, and so were you. That is two people, not a catastrophe.” A breath. “**She is good for you, Kincaid.** The desk has had that on file for two weeks. Do not make it issue a correction.”" },
          { t: 'p', text: "“The desk hates issuing those.”" },
          { t: 'p', text: "“It runs them in six-point type at the bottom of page two and resents every one.”" },
          { t: 'p', text: "“What does plain sound like? For the file.”" },
          { t: 'p', text: "“The desk is the last authority in Monroe County on that question and it knows it. It can tell the correspondent what plain is not. It is not a sentence with *would* and *rather* in it. It does not have a subject in the third person.” The pencil was picked up again. “The desk observes that it is in no position to throw that particular stone, and has thrown it, and feels fine.”" },
          { t: 'p', text: "He laughed. It was the first time since noon, and it was short, and the stairwell kept it." },
          { t: 'p', text: "“Correspondent,” she said. “Restored. The desk has a minute left and it is going to spend it on a serif. Find the sentence. Do not draft it.”" },
          { t: 'p', text: "“Entered.”" },
          { t: 'p', text: "“Good night, Kincaid.”" },
          { t: 'p', text: "“Good night, Whitlock.”" },
          { t: 'beat', text: "*8:55*" }
        ] },
      { tag: 'Hold', text: "Keep it. Ask about her night.",
        fx: { flag: { deskFight: 'kept' }, log: "Wed Feb 10. Didn’t file it." },
        blocks: [
          { t: 'p', text: "“And the house,” he said. “What did the house do tonight?”" },
          { t: 'p', text: "“The house watched a basketball game tonight in silence. The desk is told this is customary.”" },
          { t: 'p', text: "“Sixty-nine to fifty-two. That’s five in a row.”" },
          { t: 'p', text: "“Then the silence has had rehearsal. The desk thought it very well done.” A page. “Two more. It is not finished with the serif.”" },
          { t: 'p', text: "“Nineteen seventy.”" },
          { t: 'p', text: "“Pell. Constance R. Pell, who heads the page.”" },
          { t: 'p', text: "“Two thousand one.”" },
          { t: 'p', text: "“Lindley. Margaret.”" },
          { t: 'p', text: "“Three for three.”" },
          { t: 'p', text: "“Noted.”" },
          { t: 'p', text: "The radiator knocked. He could have put something into that one too. He looked at the penny." },
          { t: 'p', text: "“The correspondent is short tonight,” she said." },
          { t: 'p', text: "“Long day.”" },
          { t: 'p', text: "“Then the desk will be short as well.” There was nothing in it but the words. “Good night, Kincaid.”" },
          { t: 'p', text: "“Good night, Whitlock.”" },
          { t: 'beat', text: "*5:10*" },
          { t: 'p', text: "He had had an item, and he had not filed it." }
        ] }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "He stayed on the step. The bulb hummed in its cage." },
    { t: 'if', cond: "f.deskFight === 'told'", then: [
      { t: 'p', text: "He had his instruction. It was four words long and he did not argue with it." }
    ] },
    { t: 'p', text: "The phone was face up beside him on the concrete, and the second thread was where it had been since noon, with Tuesday’s donuts at the bottom of it. He looked at it. He did not type. It was not pride. He did not have the plain sentence yet, and he had been reminded today that the other kind was worse than nothing." },
    { t: 'p', text: "Upstairs a door opened on four. Sully’s voice came down the well. He was on the telephone to somebody, and easy about it." },
    { t: 'p', text: "“Forty-four, man. Forty-four.”" }
  ],
  next: 'tag_zeta'
});
