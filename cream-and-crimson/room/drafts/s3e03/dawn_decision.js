// S3E03 dawn_decision — TIER-1 (Kelsey), heat 0. stoppedOthers:true is set on EVERY road, before the choice.
// e3c6_dawn: stopTold 'said' (kelsey.trust +1, clamp 7) | 'held'. e3m9_morning: kMorning 'score'|'wall'|'noon'.
// backWay +1 (the fourth morning; the fifth on GO). The word "exclusive" is not said by anyone (that is Tue Jan 26).
// No weather. He does not know who is opening the desk, and the page does not remind him. Ends with him taking the dock.
PART('dawn_decision', {
  title: "Front or Back",
  location: "Teter Quad · her doorway, then the walk to Briscoe",
  time: 'Thu Jan 21, 2010 · 6:25 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Her alarm was a rooster. It was a small plastic one on the shelf by her pillow, and it went off at twenty-five past six like a real one. She hit it without opening her eyes." },
    { t: 'p', text: "“Sorry,” she said, to the rooster. “Sorry, Reggie. You did great.”" },
    { t: 'p', text: "He had been awake for some time, in the dark, with her back against him and his arm asleep. He had decided something there, and it had not taken long. He was done with Collins, and with anything like Collins. He had not made a speech about it, even to himself. He had only found that there was nothing left on that side to weigh." },
    { t: 'set', fx: { flag: { stoppedOthers: true } } },
    { t: 'if', cond: "f.immyLast === 'went'", then: [
      { t: 'p', text: "It was decided as of this morning. That made it a day late. He could do that arithmetic, and he did it once and let it stand." }
    ], else: [
      { t: 'p', text: "It had been true since Tuesday, when he had picked up a telephone instead of his coat. This morning he was only noticing it." }
    ] },
    { t: 'p', text: "She walked him to the door. She had put his gray sweatshirt on over the T-shirt without discussing it. It came down to the middle of her thighs, and she had pushed the sleeves up twice. Her hair was flat on one side. She opened the door on the hall and leaned in the frame, under the two Post-its, with one sock foot on top of the other." },
    { t: 'p', text: "“You’re keeping that,” he said." },
    { t: 'p', text: "“I don’t know what you’re talking about. I’ve had this for years.”" },
    { t: 'choice', id: 'e3c6_dawn', style: 'dialogue', prompt: "*6:25, a doorway, and a thing he knows that she does not.*", options: [
      { tag: 'Truth', text: "Tell her now: “I’m not seeing anybody else.”",
        fx: { flag: { stopTold: 'said' }, log: "A morning in a doorway." },
        blocks: [
          { t: 'p', text: "“I’m not seeing anybody else. I wasn’t sure you’d want to know. I wanted you to know.”" },
          { t: 'p', text: "She went very still. He had not seen her do it before, and it changed her whole face. She stood in the door with her arms inside his sleeves and looked at him. This time she was not checking. She seemed to have been handed something, and to be finding out what it weighed." },
          { t: 'p', text: "“Okay,” she said. Then, faster: “I wasn’t going to ask till, like, next week. I had it on a list.”" },
          { t: 'p', text: "“What number was it?”" },
          { t: 'p', text: "“Three. One and two were dumb.” She did not say it back to him as a question. She did not ask who else there had been. She pushed one sleeve up again. “We’ll do the rest of that sentence Tuesday. I want to be awake for it.”" },
          { t: 'p', text: "Then she kissed him on the bruise, carefully, as if checking it was still there." },
          { t: 'if', cond: "(s['kelsey.trust'] || 0) < 7", then: [
            { t: 'set', fx: { stat: { 'kelsey.trust': 1 } } }
          ] }
        ] },
      { tag: 'Hold', text: "Hold it for a better hour than this one.",
        fx: { flag: { stopTold: 'held' }, log: "A morning in a doorway." },
        blocks: [
          { t: 'p', text: "It was twenty-five past six in a dormitory hallway, and somebody two doors down was running a hair dryer. He had the sentence. It could have a better hour than this one." },
          { t: 'p', text: "She watched him not say it. She did not know what it was, only that there was one. She came up on her toes and kissed him on the bruise." },
          { t: 'p', text: "“Go. You’ve got a face like you’re doing long division.”" },
          { t: 'p', text: "“I’m not.”" },
          { t: 'p', text: "“You’re carrying the one, bud. I can see it.”" }
        ] }
    ] },
    { t: 'p', text: "He signed out. The binder was on the same page, and the pen was on its string." },
    { t: 'p', text: "He was forty feet down the walk when the phone went in his coat." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
      { from: 'kelsey', text: "good morning from 40 feet away. you left a sock. it's mine now", time: 'Thu 6:40 AM' }
    ] },
    { t: 'choice', id: 'e3m9_morning', style: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', time: 'Thu 6:41 AM', prompt: "*He looked back. An end window, upstairs. Somebody waved a sock.*", options: [
      { tag: 'Flirt', text: "“morning. scoreboard.”", sms: "morning. scoreboard.",
        fx: { flag: { kMorning: 'score' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
            { from: 'kelsey', text: "that's MY word", time: 'Thu 6:41 AM' },
            { from: 'kelsey', text: "SAY IT BACK", time: 'Thu 6:41 AM' },
            { from: 'wes', text: "...scoreboard", time: 'Thu 6:42 AM' }
          ] }
        ] },
      { tag: 'Joke', text: "“morning. i owe you a wall.”", sms: "morning. i owe you a wall.",
        fx: { flag: { kMorning: 'wall' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
            { from: 'kelsey', text: "you owe me a SERVE", time: 'Thu 6:42 AM' },
            { from: 'kelsey', text: "the sock says hi", time: 'Thu 6:42 AM' }
          ] }
        ] },
      { tag: 'Wait', text: "Leave it till noon.", noSend: true,
        fx: { flag: { kMorning: 'noon' } },
        blocks: [
          { t: 'p', text: "He put the phone back. He answered it at twelve. By then there was a photograph. It was the sock, hung by its toe from the nail beside her light switch." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
            { from: 'kelsey', text: '[Picture message]', time: 'Thu 9:14 AM' },
            { from: 'kelsey', text: "hostage", time: 'Thu 9:15 AM' },
            { from: 'wes', text: "what are the terms", time: 'Thu 12:00 PM' },
            { from: 'kelsey', text: "one SERVE. overhand. wednesday", time: 'Thu 12:01 PM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "Sully’s had been there since a quarter past five. He sent it back, and then he sent the other one." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "twenty-four.", time: 'Thu 5:15 AM' },
      { from: 'wes', text: "twenty-four.", time: 'Thu 6:43 AM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'wes', text: "1", time: 'Thu 6:44 AM' }
    ] },
    { t: 'p', text: "Nothing came back for the 1. She would be running. She ran with the phone zipped in a pocket at her back, and read it afterward, standing still." },
    { t: 'p', text: "He came at Briscoe from the Fee Lane side. The front doors were across the lot, under the big lamp, and the lobby was lit behind them. He could see the corner of the desk through the glass, and a lamp of its own on it. He could not see who was at it. Somebody would be, by seven. Somebody had to unlock the drawer and turn the binder round." },
    { t: 'p', text: "To the left the drive went down along the side of the building to the dock." },
    { t: 'p', text: "He had on the shorts he had played in, under his coat, and a shirt with a number ironed on it, and one sock. There was a bruise coming up over his eye. He had not slept in his own bed. A desk was the first thing in that lobby. Whoever was opening it ought to get a quiet first hour. Nobody should have him to look at before coffee, like this, with the rest left to work out alone." },
    { t: 'p', text: "It seemed a small courtesy. He had done it before, and nobody had been hurt by it." },
    { t: 'p', text: "He took the drive." },
    { t: 'set', fx: { stat: { backWay: 1 } } }
  ],
  next: 'dock_minute'
});
