// S5E02 pace_car — ROAD STINGER — "Like a Pace Car" — TIER-1 (Piper by text). I-465 north leg, then the cul-de-sac, Carmel.
// Mon May 31, 2010 (Memorial Day), 2:11 AM. Heat 0. The 2:11 AM text VERBATIM: she was awake; she let him do the stairs.
// m13 s5e02m13_pace (lead | noted | noSend: face down, answer at noon). The hall board: N. — ASLEEP. LEGALLY. (purple). The Hamilton,
// wound by feel, twenty turns. He has to tell somebody something by supper and would rather it were by lunch (seam to speedway_girl).
// NEVER: a second text from her; a call; the desk's thread reopened (he answered it at six); regret. Flag: s5e2Pace. No stat fx.
PART('pace_car', {
  title: "Like a Pace Car",
  location: "I-465, the north leg · then the cul-de-sac, Carmel",
  time: 'Mon May 31, 2010 · 2:11 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He had sat in the Accord at her curb a long while before he turned the key. The north leg of 465 at two in the morning belonged to trucks. He had the windows down and the radio off and the Accord at sixty-two, and the air that came through the car was the first cool thing that had touched him since Saturday. The phone was on the passenger seat. His boots were on the floor under it; he was driving in his socks." },
    { t: 'p', text: "The seat lit up as he came down the ramp at Meridian. He read it at the red light at the bottom, with nobody behind him for a mile." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "roof rules: what happens on the roof stays on the roof. also u snore. lightly. like a pace car.", time: 'Mon 2:11 AM' }
    ] },
    { t: 'p', text: "She had been awake. Flat on her back with her arms out and her mouth a little open, and awake, listening to a boy go down a flight of stairs on the edges of the treads with his boots in his hand. She had let him do the stairs." },
    { t: 'p', text: "He laughed once, alone, at a traffic light in Carmel, and the light went green and nobody cared." },
    { t: 'choice', id: 's5e02m13_pace', style: 'phone', app: 'sms', thread: 'Doug', prompt: "*Like a pace car.*", options: [
      { tag: 'Joke', text: "pace cars lead.", sms: "pace cars lead.", time: 'Mon 2:13 AM',
        fx: { flag: { s5e2Pace: 'lead' }, log: "Mon May 31, 2:11 AM. Doug informed me that I snore like a pace car. I pointed out that pace cars lead." },
        blocks: [
          { t: 'p', text: "He sent it and drove. Nothing came back. He had not thought anything would; she had got the last word in before he sent his, and they both knew it." }
        ] },
      { tag: 'Dry', text: "noted, doug.", sms: "noted, doug.", time: 'Mon 2:13 AM',
        fx: { flag: { s5e2Pace: 'noted' }, log: "Mon May 31, 2:11 AM. Doug informed me that I snore like a pace car. I noted it." },
        blocks: [
          { t: 'p', text: "He sent it and drove. Nothing came back. Doug, for once, had not written back the same minute, and he took that to mean that Doug was now actually asleep." }
        ] },
      { tag: 'Later', text: "Put the phone face down. Answer at noon.", noSend: true,
        fx: { flag: { s5e2Pace: 'noon' }, log: "Mon May 31, 2:11 AM. Doug informed me that I snore like a pace car. I left it until noon." },
        blocks: [
          { t: 'p', text: "He turned the phone over on the seat. Roof rules: nobody had to answer anything. It would keep until noon, and at noon he would know what was funny." }
        ] }
    ] },
    { t: 'p', text: "The cul-de-sac was dark from end to end. The keypad took its four numbers. He stood the boots on the mudroom bench where they had started, two weeks ago, with a note on them." },
    { t: 'p', text: "The hall board had a new line. In the corner where his father’s capitals had been, in purple, slanting uphill:" },
    { t: 'beat', text: "*N. — ASLEEP. LEGALLY.*" },
    { t: 'p', text: "He unbuckled the Hamilton in the dark and wound it by feel, twenty turns, and buckled it back on. It was Memorial Day. He had to tell somebody something by supper, and he would rather it were by lunch." }
  ],
  next: 'speedway_girl'
});
