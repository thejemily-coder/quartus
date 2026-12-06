// S3E04 desk_likes — TIER-1 (W/C). Call #16, six minutes by her count (5:47 on the card). calls.count 15 -> 16.
// Choice e4c7_likes (deskLikes noted|source; third option displayed and locked, hint verbatim). stmtCorrected:true fixed.
// He files the correction FIRST (ruling 11). Statement and replies verbatim. Reads kWord. No Caroline meter moves.
// "Need You Now" titled once, never quoted, never remarked on. Exits by coleAskWhere (gym is the fallback).
PART('desk_likes', {
  title: "More Convenient Not To",
  location: "Briscoe Quad, the north stairs · Read Center, the east stair (heard)",
  time: 'Wed Jan 27, 2010 · 12:50 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Ten to one. It was not an hour she had used. He had been on the step with the penny since twenty past twelve, in his coat, and he did not ask himself why he had come down early. He had a correction to file. A man with a correction ought to be at his post." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: '12:50 AM' }
    ] },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "“The desk has six minutes and no silver. It was relieved of the silver at midnight by a girl who wept on a fork.”" },
    { t: 'p', text: "“On a fork.”" },
    { t: 'p', text: "“A fish fork. The desk had done the tines.”" },
    { t: 'p', text: "“Tarnish?”" },
    { t: 'p', text: "“Gratitude. It is worse. It does not come off with a cloth.” The radiator knocked on her stair. “Miss Arnett thanked the fourth-floor door. The desk then observed her, from the east window, thank a bus.”" },
    { t: 'p', text: "“She does that.”" },
    { t: 'p', text: "“It pulled away rather tenderly, I thought.”" },
    { t: 'p', text: "He laughed, and had to put his hand over it; it was nearly one in the morning and the well carried. She waited. He heard her wait." },
    { t: 'p', text: "“The quorum scored it,” he said. “Strong audience. Strong guest.”" },
    { t: 'p', text: "“The desk saw him write it. He underlined ‘guest.’ He has not underlined the desk since October, and the desk finds it can bear that.”" },
    { t: 'if', cond: "f.studyCard === 'ka'", then: [
      { t: 'p', text: "“And the card?”" },
      { t: 'p', text: "“The card has a flourish on it. The house has never been shown one. The desk is rather looking forward to Friday.”" }
    ] },
    { t: 'p', text: "That was two minutes, and all of it had been hers. He took the third." },
    { t: 'p', text: "He had meant to file since the third-floor landing. She had a name in that file and a town, and a line on a statement that was five days out of date. She was not going to ask. That was why he was not going to make her." },
    { t: 'p', text: "“Correction. A statement filed on the twenty-second reported no determination as to status. A determination has been made. As of tonight.”" },
    { t: 'p', text: "He counted. He got to three." },
    { t: 'p', text: "“Received. What is the term of art?”" },
    { t: 'if', cond: "f.kWord === 'captain'", then: [
      { t: 'p', text: "“The captain picked ‘girlfriend.’”" }
    ], else: [
      { t: 'if', cond: "f.kWord === 'score'", then: [
        { t: 'p', text: "“It’s what comes after eight-nothing. Girlfriend.”" }
      ], else: [
        { t: 'p', text: "“Girlfriend.”" }
      ] }
    ] },
    { t: 'p', text: "“Entered. The desk had inferred as much from the manner in which Miss Arnett stood beside a chair.”" },
    { t: 'p', text: "“She sat in it.”" },
    { t: 'p', text: "“She turned it round first. The desk has looked at that chair for two weeks, and it had not occurred to the desk that it turned.”" },
    { t: 'set', fx: { flag: { stmtCorrected: true } } },
    { t: 'p', text: "Then she went on, of her own motion. She was level and quick, like a person reading out a telephone number before she can lose it." },
    { t: 'p', text: "“Statement. The desk likes her. The desk finds it would have been more convenient not to.”" },
    { t: 'choice', id: 'e4c7_likes', style: 'dialogue', prompt: "*It is her form. It is filed. The line is open.*", options: [
      { tag: 'Desk', text: "“Noted.”",
        fx: { flag: { deskLikes: 'noted' } },
        blocks: [
          { t: 'p', text: "“Noted.”" },
          { t: 'p', text: "“It is not noted. It is merely true. Good night, Kincaid.”" }
        ] },
      { tag: 'Truth', text: "“So does the source.”",
        fx: { flag: { deskLikes: 'source' } },
        blocks: [
          { t: 'p', text: "“So does the source.”" },
          { t: 'p', text: "“The desk had gathered. It was in the minutes.” A breath, and only one. “…It is merely true, Kincaid. Both halves. Good night.”" }
        ] },
      { tag: 'Ask', text: "“Is that a problem?”", cond: "false",
        lockedHint: "She has told him what it is. A question would be asking her to say more than she can." }
    ] },
    { t: 'p', text: "She did not wait for his. In the second before the line shut, a car went by under the window on her stair with its radio up. It was “Need You Now.” Then it was farther off, and then it was not there. Neither of them said anything." },
    { t: 'p', text: "The clasp clicked." },
    { t: 'beat', text: "*5:47*" },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, log: "Call sixteen. The desk likes her." } },
    { t: 'p', text: "He sat with the phone on his knee. She had said six minutes and used them. She had got a bus into it, and a fork, and a chair, and then had filed two sentences on her own account and shut the drawer." },
    { t: 'p', text: "It was the driest thing she had said all week, and he took it upstairs with him the way a man takes a good line home." },
    { t: 'p', text: "The hall on four was dark. Isaiah had left the desk lamp on for him, turned to the wall. Wes set the alarm, and put the phone on the desk face up, and was asleep before he had finished being pleased with the day." },
    { t: 'if', cond: "f.coleAskWhere === 'porch'", then: [ { t: 'goto', scene: 'cole_porch' } ], else: [ { t: 'goto', scene: 'cole_gym' } ] }
  ],
  next: 'cole_gym'
});
