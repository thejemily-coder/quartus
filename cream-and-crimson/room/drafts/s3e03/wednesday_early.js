// S3E03 wednesday_early — TIER-1 (W/C). Call #10 (nine minutes, by her count; the Saab). calls.count 9 -> 10.
// Flags: numWed, teamReport. No Caroline meter moves. No captain's name; no year spoken; the March is not transcribed.
PART('wednesday_early', {
  title: "The Desk Has Been Given a Wednesday",
  location: "Briscoe Quad, 4N-12 and the north stairs · a parked Saab on North Jordan Avenue (heard)",
  time: 'Wed Jan 20, 2010 · 5:15 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'if', cond: "f.immyLast === 'went'", then: [
      { t: 'p', text: "He had been asleep forty minutes." }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "twenty-three.", time: 'Wed 5:15 AM' },
      { from: 'wes', text: "twenty-three.", time: 'Wed 5:15 AM' }
    ] },
    { t: 'p', text: "Sully’s came in on the minute, as it had for twenty-three mornings, and he sent it back before his feet were on the floor. Across the room Isaiah had a pillow over his head and one long arm out, feeling for a clock that was not ringing yet." },
    { t: 'p', text: "Then the other one. Yesterday’s had been forty. He looked at the ceiling to find out what today’s was." },
    { t: 'choice', id: 'e3m6_number', style: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', time: '5:16 AM', prompt: "*Today’s number.*", options: [
      { tag: 'Plain', text: "“12”", sms: "12",
        fx: { flag: { numWed: '12' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "12. ok. eat something.", time: 'Wed 6:02 AM' }
          ] }
        ] },
      { tag: 'Honest', text: "“2”", sms: "2",
        fx: { flag: { numWed: '2' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "2?? is that out of 2", time: 'Wed 6:02 AM' },
            { from: 'wes', text: "it's a count", time: 'Wed 6:03 AM' },
            { from: 'hannah', text: "of what", time: 'Wed 6:03 AM' }
          ] },
          { t: 'p', text: "He did not send anything to that. She let him not. She had Saturday coming, and she ran at nine." }
        ] },
      { text: "“6”", sms: "6", cond: "false", lockedHint: "Not that one. Not to her." }
    ] },
    { t: 'card', kind: 'time', text: "6:40 PM" },
    { t: 'p', text: "He was on the floor of 4N-12 with his arm under the bed to the shoulder, looking for shorts a person could fall down in, when the desk rang. It was twenty to seven in the evening. People were at supper. He got his arm out and was on the step with the penny in one sock." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: '6:40 PM' }
    ] },
    { t: 'p', text: "It was the car. The heater was going and there was no radio under it, and now and then something large went by her window and took a second to finish going." },
    { t: 'p', text: "“The desk has been given a Wednesday. It is using it now, as the source appears to have a sporting engagement.”" },
    { t: 'p', text: "He had not told her. He went back over Tuesday’s five minutes to be sure of it, and he had not." },
    { t: 'p', text: "“How does the desk know that?”" },
    { t: 'p', text: "“The desk’s roommate has borrowed a pair of court shoes from across the hall and used the word ‘forfeit’ at breakfast. The desk reads a file.”" },
    { t: 'p', text: "“She used it at breakfast.”" },
    { t: 'p', text: "“Over an egg. She said she had been told that without her there would be a forfeit, and that she did not care to be the cause of one. Then she salted the egg. I have shared a room with her since August and have never before heard her mention a game.” The heater ran. “Whom does the source take the court with?”" },
    { t: 'choice', id: 'e3m7_engagement', style: 'dialogue', prompt: "*The desk reads a file. It is asking for the rest of it.*", options: [
      { tag: 'Desk', text: "Give the roster.",
        fx: { flag: { teamReport: 'roster' }, log: "Nine minutes, in a parked car." },
        blocks: [
          { t: 'p', text: "“By position,” he said. “Novak and Briggs, outside. Villarreal, middle. Sullivan, who has never played. Zhou, who says he has and won’t say where. Yoder, serving; you have her shoes. Kincaid, wherever he’s put. And a setter from Johnson County, who does the putting.”" },
          { t: 'p', text: "“Seven, and a setter. Then you are the weakness. Stand where you can do the least harm.”" },
          { t: 'p', text: "“I’ve got Sullivan.”" },
          { t: 'p', text: "“Mr. Sullivan will be enjoying himself, and nobody serves at a man who is enjoying himself. They will serve at the one who is trying.”" },
          { t: 'p', text: "She did not ask the setter’s name. A roster was surnames. He had given her seven, and she had counted them." }
        ] },
      { tag: 'Deflect', text: "“The source declines to field a lineup.”",
        fx: { flag: { teamReport: 'declined' }, log: "Nine minutes, in a parked car." },
        blocks: [
          { t: 'p', text: "“The source declines to field a lineup.”" },
          { t: 'p', text: "“Declined. Then the desk will have it from the shoes.”" },
          { t: 'p', text: "“The shoes talk?”" },
          { t: 'p', text: "“The shoes come home, Kincaid. It is all I have ever required of a source.”" }
        ] }
    ] },
    { t: 'p', text: "After that it was Sunday’s business. The staircase was eleven hundred faces in frames, and the examiners allowed two seconds to a face. The composites were made in March, she said, every March, by a man from Indianapolis and after him his son, and to her eye not one of the eleven hundred had enjoyed it." },
    { t: 'p', text: "“The desk will recite one March. It will not say which. The source has no page and needs none; he has a watch. Call anything over two.”" },
    { t: 'p', text: "He put her on his knee, on the speaker, low, and took the Hamilton off his wrist and held it in his palm. He had timed pitchers like this, and Teddy, underwater." },
    { t: 'p', text: "She went. They were surnames with a Christian name after each, top row first, left to right, like the roll of a school that had never once admitted a boy. He did not know a single one of them. He watched the second hand and listened for the holes. Twenty names. Thirty. A truck went by her and she did not wait for it." },
    { t: 'p', text: "“Three,” he said." },
    { t: 'p', text: "“That was a breath.”" },
    { t: 'p', text: "“It was three, Whitlock.”" },
    { t: 'p', text: "“…Entered. She has a hyphen. The desk dislikes her on principle and will learn her out of spite.” She took the row again from its left-hand end, and went through the hyphen like a door somebody had been holding, and on down to the last girl in the last row, who was a Z." },
    { t: 'p', text: "“Time.”" },
    { t: 'p', text: "“Clean. Nothing over one and a half.”" },
    { t: 'p', text: "“Good.”" },
    { t: 'p', text: "She asked nothing about a walk. He offered nothing. It was the last call on which that was true." },
    { t: 'p', text: "The heater went off. He heard the key come out." },
    { t: 'p', text: "“That is nine. Do not be struck in the face, Kincaid.”" },
    { t: 'p', text: "“The source will try.”" },
    { t: 'p', text: "“The source will fail. Entered.”" },
    { t: 'p', text: "The clasp clicked, and the line went." },
    { t: 'beat', text: "*8:47*" },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "He strapped the watch back on. It was a good thing to have a friend back, and a better one to have a friend who had gone to the trouble of forecasting his injuries. He went up to find the other sock." }
  ],
  next: 'wildermuth_first'
});
