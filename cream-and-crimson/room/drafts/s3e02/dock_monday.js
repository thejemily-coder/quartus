// S3E02 dock_monday. S3 caps: romance 30, others 20. backWay +1 (2 -> 3; uncapped count), every road. No other stat:
// ruthann.bond holds at 9 (10 is E3's), hannah.bond/line hold (her +1 is E3's, in person). Flags: meterSmile, hannahDifferent.
// Ruth Ann uses no contractions and asks nothing. Dani is not on the dock. Hannah gets 22, never six, and names nobody.
PART('dock_monday', {
  title: "The Meter",
  location: "Tenth Street · the Briscoe loading dock · the north stairs",
  time: 'Mon Jan 18, 2010 · 6:55 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Nobody was on Tenth Street but a salt truck. It came along at the speed of a parade float with its amber light going round, and salted a road that had no cars on it. There were no classes today. The university had let the whole day go, and the day had not yet thought of anything to do." },
    { t: 'p', text: "He walked with his coat open. He was two blocks along before he noticed that, and he left it open." },
    { t: 'p', text: "The phone had been in the coat since yesterday afternoon. He took it out at a corner where there was nothing to wait for and he waited anyway, because the light was red and he was a person in no hurry." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "twenty-one.", time: 'Mon 5:15 AM' },
      { from: 'wes', text: "twenty-one.", time: 'Mon 6:57 AM' }
    ] },
    { t: 'p', text: "It was an hour and forty-two minutes late. It was the first one he had sent back late, and Sully was a brother now and asleep somewhere with a pin on, and would not check the stamp. Wes checked it for him." },
    { t: 'p', text: "There was nothing else on the phone. Nothing else was due. The desk had called at ten past two yesterday afternoon and had said it would not call again that night, and it had not. The desk kept its word about telephones." },
    { t: 'p', text: "He put the phone away and went on. The snow along the curb was a week old and gray, and had been rained on and frozen since, and it had the look of something left out of a refrigerator. The parking meters stood up out of it in a row. Each one had a small cap of ice." },
    { t: 'p', text: "Outside Read a girl was coming the other way. She had a braid down the back of a dark coat, and a canvas bag on her shoulder with something square in the bottom of it. She was coming from the direction of somewhere that opened early. She walked like a person who had been up for two hours and had found them useful." },
    { t: 'p', text: "She stopped a yard off. It was a measured yard. Ruth Ann Yoder stood on her side of it with both hands on the strap of the bag, and looked at him, and then at the thing beside him." },
    { t: 'p', text: "“You are smiling at a parking meter.”" },
    { t: 'p', text: "He looked. There was a meter there. It was the one he had happened to be facing." },
    { t: 'p', text: "“Am I.”" },
    { t: 'p', text: "“It has not done anything.”" },
    { t: 'choice', id: 'e2m10_meter', style: 'dialogue', prompt: "*The meter has no comment.*", options: [
      { tag: 'Dry', text: "“It’s a holiday.”",
        fx: { flag: { meterSmile: 'holiday' } },
        blocks: [
          { t: 'p', text: "“It’s a holiday.”" },
          { t: 'p', text: "“It is.” She looked at the meter again. The flag in its window was red, and said EXPIRED to an empty curb. “The meter does not know that either.”" },
          { t: 'p', text: "It took him about a second, and then he laughed. She had started walking before he did. That was how she liked it timed." }
        ] },
      { tag: 'Honest', text: "“I lost a game on Friday.”",
        fx: { flag: { meterSmile: 'game' } },
        blocks: [
          { t: 'p', text: "“I lost a game on Friday.”" },
          { t: 'p', text: "She turned that over. She did it visibly, as she would have turned over a jar to read the bottom." },
          { t: 'p', text: "“That is not a reason I have heard before,” Ruth Ann said. “I will keep it.”" },
          { t: 'p', text: "She did not ask what game, or how badly, or to whom. He had the score ready. He found he was a little sorry not to be asked for it." }
        ] },
      { tag: 'Plain', text: "“I’ll stop.”",
        fx: { flag: { meterSmile: 'stop' } },
        blocks: [
          { t: 'p', text: "“I’ll stop.”" },
          { t: 'p', text: "“I did not say to stop.” She shifted the strap on her shoulder. “I said what you were doing.”" },
          { t: 'p', text: "So he did not stop. It would have been hard to, anyway, with her standing there being exact about it." }
        ] }
    ] },
    { t: 'p', text: "“Good morning, Mr. Kincaid.”" },
    { t: 'p', text: "“Morning.”" },
    { t: 'p', text: "She went on toward Read with her bag. She took the cleared part of the walk and did not hurry on it." },
    { t: 'p', text: "It was five to seven on a day with no classes, and he was coming along Tenth Street in Sunday’s shirt, from the wrong direction for a man who lived where he lived. She had seen all of that from a yard off. She saw most things. She had not asked where he had been, and he could see that it had not slipped her mind. She had chosen not to. She had given him the meter and kept the question, and he thought that was a courtesy, and that he owed her one." },
    { t: 'card', kind: 'time', text: "7:05 AM" },
    { t: 'p', text: "He came at Briscoe from the Fee Lane side. The front doors were right there across the lot, under the big lamp, and the lamp was still on. They were unlocked. He could see the lobby through the glass, and the corner of the desk, with nobody at it but a lamp of its own." },
    { t: 'p', text: "He went past the bike racks and round the north side to the dock." },
    { t: 'set', fx: { stat: { backWay: 1 } } },
    { t: 'p', text: "He had been somewhere overnight. That was what the dock was for. He did not take it any further than that. It was his third morning at this door, and his feet knew the three steps up." },
    { t: 'p', text: "Nobody was on the dock. The steel door stood open the width of a recycling bin, because a recycling bin was holding it. It was five’s, empty, on its side, with the handle toward him. Whoever had tipped it had gone back up without it. He stepped over the bin and left it where it was. It had a job." },
    { t: 'p', text: "The north stairs smelled of radiator and floor wax. He went up them at the pace of a man coming home, and above him, on five, a door was just closing." },
    { t: 'p', text: "He stopped between three and four. The penny was there, heads up. He sat down beside it for a minute before the room, with his coat still open, and got the phone out again." },
    { t: 'p', text: "She was owed a number. She had had one every morning for a week, and Saturday’s had been seven, which she had called living dangerously. He did not have to think about today’s. It came off the handle of a shovel on Jordan Avenue, where somebody had painted it in white. He typed it and did not say where it was from. A number explained was a number spent." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'wes', text: "22", time: 'Mon 7:29 AM' },
      { from: 'hannah', text: "22. you sound different. it's a number, i know. still.", time: 'Mon 7:31 AM' }
    ] },
    { t: 'p', text: "He read it twice. He had sent her two digits. She had been taking his pulse since the tenth grade, and it seemed she could do it now off a two and another two." },
    { t: 'choice', id: 'e2c12_different', style: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', time: 'Mon 7:33 AM', prompt: "*It’s a number. She knows. Still.*", options: [
      { tag: 'Honest', text: "“maybe.”", sms: "maybe.",
        fx: { flag: { hannahDifferent: 'maybe' }, log: "Told Hannah maybe." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "maybe's a real answer. keep it.", time: 'Mon 7:34 AM' },
            { from: 'hannah', text: "eat something.", time: 'Mon 7:34 AM' }
          ] },
          { t: 'p', text: "It was a real answer. It was the only one he had, and she had taken it at face value and filed it and moved on to breakfast. He was grateful for the order she had done that in." }
        ] },
      { tag: 'Honest', text: "“tell you saturday.”", sms: "tell you saturday.",
        fx: { flag: { hannahDifferent: 'saturday' }, log: "Told Hannah he would tell her Saturday." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "so there's a thing to tell.", time: 'Mon 7:34 AM' },
            { from: 'hannah', text: "saturday. i run at 9. come after, i'll be gross and honest.", time: 'Mon 7:35 AM' }
          ] },
          { t: 'p', text: "He had not said there was a thing. He had said Saturday, and she had worked back from it, the way she got a history out of a patient who thought he was only giving his name. He did not know yet how much of a thing it was. He had until Saturday to find out, and she would be in the Forest lobby in running clothes, and would know by looking." }
        ] },
      { tag: 'Honest', text: "“23”", sms: "23",
        fx: { flag: { hannahDifferent: 'number' }, log: "Sent Hannah tomorrow’s number." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "that's tomorrow's.", time: 'Mon 7:34 AM' },
            { from: 'wes', text: "i know.", time: 'Mon 7:34 AM' },
            { from: 'hannah', text: "ok. different. noted. write that down.", time: 'Mon 7:35 AM' }
          ] },
          { t: 'p', text: "He had never sent two in a day. There was no rule against it; there had only been no day that had more than one in it. She had seen that, and had entered it as a finding, and had not asked him what it was a finding of." }
        ] }
    ] },
    { t: 'p', text: "He sat a little longer than a minute. Then he went up." },
    { t: 'p', text: "The hall on four was dark and smelled of somebody’s microwave popcorn from the night before. He let himself into 4N-12 with the key held flat so it would not ring on the others. The blind was down. Isaiah was face down on the far bed with one arm hanging off it and the ankle up on a folded towel, and he did not move at all." },
    { t: 'if', cond: "f.secondDate === 'rink'", then: [
      { t: 'p', text: "“Overtime,” Isaiah said, into the pillow. “Eighty-one, seventy-eight. You missed *overtime.* For what.”" },
      { t: 'p', text: "“Skating.”" },
      { t: 'p', text: "The pillow took that in. It took a while." },
      { t: 'p', text: "“…Go to sleep.”" }
    ], else: [
      { t: 'p', text: "“I saw you,” Isaiah said, into the pillow. “I saw *her.* We’ll discuss it.”" },
      { t: 'p', text: "“When?”" },
      { t: 'p', text: "“Not now. It’s a holiday.” The arm that was hanging came up off the floor and pointed two fingers at the ceiling, and dropped." }
    ] },
    { t: 'p', text: "He took his shoes off sitting on the edge of his own bed. It was made. It had been made since Sunday morning, and it looked at him as if it had waited up." },
    { t: 'set', fx: { log: "The back way. A third morning." } }
  ],
  next: 'floor_holiday'
});
