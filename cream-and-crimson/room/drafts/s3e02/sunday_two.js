// S3E02 sunday_two — TIER-1. No stats but calls.count +1 (6 -> 7). Flag: examSendoff. Forks on secondDate.
PART('sunday_two', {
  title: "No Paddle",
  location: "Briscoe Quad, 4N-12 and the north stairs · Read Center, the east stair (heard)",
  time: 'Sun Jan 17, 2010 · 2:10 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Sully’s *twenty.* had come at 5:15 and gone back at 5:16, lower-case, with a period. At two in the afternoon Wes had a clean shirt on. It was pressed, in the sense that it had hung in a bathroom through somebody else’s shower." },
    { t: 'p', text: "Isaiah was leaving for the Hall with his bag on his shoulder. He stopped in the door and looked at the shirt. He looked at it for some time, and then he went out without saying anything. From Isaiah that was a paragraph." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: '2:10 PM' }
    ] },
    { t: 'p', text: "It rang at ten past two, in daylight, as it had on Wednesday. He was through the fire door and on the step with the penny by the second ring." },
    { t: 'p', text: "“The desk has four minutes and no paddle. The paddle has been presented. The desk finds that it misses it.”" },
    { t: 'p', text: "She was on a stair of her own. He knew the concrete by now, and the ventilator. There was a fire door near her that had not quite latched, and two floors above her somebody was practising a song, slowly, a line at a time, with what sounded like clapping in it." },
    { t: 'p', text: "It was the first time he had heard that stair with a window in it. Less of her voice came back off the walls by day." },
    { t: 'p', text: "“You miss a paddle.”" },
    { t: 'p', text: "“The desk had a thing to carry. It now has two hands and a handbook, and does not know where to put the second hand.”" },
    { t: 'p', text: "“Is that the song?”" },
    { t: 'p', text: "“That is Miss Travers, learning the hand motions against her will. The examination is at four, in a dining room, in pencil. Forty questions and a song. The song is not graded. The desk asked.”" },
    { t: 'p', text: "“Who’d you ask?”" },
    { t: 'p', text: "“The girl who wrote it. She took it badly.”" },
    { t: 'p', text: "He laughed, and it went up four floors of an empty stairwell on a Sunday. On her end the goose laugh got out, short, and was put away again." },
    { t: 'p', text: "“What’s on it? Besides presidents.”" },
    { t: 'p', text: "“Six founders, with their home towns. The colors, with the reason for the colors, which is not a reason. A flower. And a diagram of a place setting.”" },
    { t: 'p', text: "“The fish fork.”" },
    { t: 'p', text: "“The fish fork. The desk has decided to answer as the handbook has it, and to append a note.”" },
    { t: 'p', text: "“In pencil.”" },
    { t: 'p', text: "“In ink. I have brought my own.” The ventilator. “Three years. Cold. The desk leaves for the house at three.”" },
    { t: 'p', text: "He had the photograph open already. He gave her 1973, 1996 and 2008, and she had each of them before he had got to the end of the number. He did not give her 2005. She did not ask for it." },
    { t: 'p', text: "“Three for three.”" },
    { t: 'p', text: "“Then the desk will stop while it is ahead. It has heard of people doing that.”" },
    { t: 'p', text: "“There will be no call tonight. There is a supper after and a sing after the supper, and the telephones go in a basket for both. The desk will call Monday and report.”" },
    { t: 'p', text: "“Received.”" },
    { t: 'choice', id: 'e2m7_sendoff', style: 'dialogue', prompt: "*An examination at four, in pencil. She has a minute left.*", options: [
      { tag: 'Desk', text: "“Nineteen eighty-four.”",
        fx: { flag: { examSendoff: 'eightyfour' } },
        blocks: [
          { t: 'p', text: "“Nineteen eighty-four.”" },
          { t: 'p', text: "“That is not a question.”" },
          { t: 'p', text: "“It’s the one you can’t miss. Start there.”" },
          { t: 'p', text: "“The desk will open with it. Thank you.”" }
        ] },
      { tag: 'Joke', text: "“Don’t be kind to them.”",
        fx: { flag: { examSendoff: 'unkind' } },
        blocks: [
          { t: 'p', text: "“Don’t be kind to them.”" },
          { t: 'p', text: "“The desk has never been kind to an examination in its life. It doesn’t propose to start in a dining room.”" }
        ] },
      { tag: 'Desk', text: "“Received. Go.”",
        fx: { flag: { examSendoff: 'go' } },
        blocks: [
          { t: 'p', text: "“Received. Go.”" },
          { t: 'p', text: "“Going.”" }
        ] }
    ] },
    { t: 'p', text: "Upstairs the song got to the end of a line and stopped, and began the line again." },
    { t: 'p', text: "“Good afternoon, Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'beat', text: "*3:51*" },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "She had come in nine seconds under. She would have the pencils sharpened already, he thought, and a spare." },
    { t: 'if', cond: "f.secondDate === 'rink'", then: [
      { t: 'p', text: "He had forty minutes and he was driving. He went back for his keys and found them on the hook by the door, and came out again." }
    ], else: [
      { t: 'p', text: "He had an hour, and the Hall was a walk. He went back for his coat and left the keys on the desk." }
    ] },
    { t: 'p', text: "He went down the north stairs, past the step with the penny." },
    { t: 'if', cond: "f.secondDate === 'rink'", then: [
      { t: 'goto', scene: 'rink_southern' }
    ], else: [
      { t: 'goto', scene: 'hall_overtime' }
    ] }
  ]
});
