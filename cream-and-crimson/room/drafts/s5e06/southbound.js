// S5E06 southbound — TIER-1 (Hannah, by phone) — cap 600. Group B.
// Sun Aug 8, 2010, 11:35 PM CDT – Mon Aug 9, ~1:50 AM EDT. The Skyway; I-65 south; a pump at Remington.
// Clocks: Remington (Jasper County) keeps Central time; the Hamilton has stayed on Carmel time all weekend (as in Tennessee, S5E05), so
//   the choice's "2:05 AM" is the Hamilton's reading at the pump; phone stamps are Central (1:05 AM), the zone he stands in.
//   lafayette follows at ~2:50 AM EDT.
// E5 READ (P12; REAL = tack): the state line southbound keys to f.s5e5StateLine (tack | twelve | name). ONE if-block.
//   'twelve' -> "Thirteen days." (Mon Aug 9 -> Sun Aug 22, move-in). 'name' does not say her name (not counted either way).
// Doug: "south. give me mid-ohio." (Mid-Ohio ran Sun Aug 8.) No reply; she is asleep.
// c12 s5e06c12_hannah (call | text | monday) -> s5e6Road. No fx (hannah.bond at cap).
//   *call* VERBATIM: "Vitals." / "Pulse is up." / "What happened." / "She asked me not to. I didn't." / "Okay. That's two people doing a
//   hard thing. Drive. Monday." Hannah gets the FACT only: no words of Caroline's, no name, nothing of the promise.
//   AUDIT-RUN F2 (USER): ON THE CALL ONLY he also tells her, in passing, plainly, first and in order, about Freya's gate kiss:
//   "Friday a girl from DePaul kissed me at a gate. That was all of it." Hannah files it without grading it ("Logged.") and moves on.
//   Sets s5HannahKnowsGateKiss true (call only). No name is given (he says "a girl from DePaul").
//   *text*: "home by 4. monday." / "copy. after-pulse monday. drive."   *monday*: he keeps it whole for Monday, in person.
//   On *text* and *monday* the kiss WAITS for their next Monday (E7, first thing, before anything): one clause here marks that it rides along.
// NEVER: the promise to Hannah; Caroline's words quoted; her name from Hannah; "Piper" to Hannah.
// Flags: s5e6Road; s5HannahKnowsGateKiss (true on *call* only; E7 reads it: if absent, he tells her first thing Monday).
PART('southbound', {
  title: "Southbound",
  location: "The Skyway · I-65 south",
  time: 'Sun Aug 8, 2010 · 11:35 PM CDT',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The Accord smelled of sunscreen and a long weekend shut up in a hot car. He took it up onto the Skyway at twenty-five to midnight with the windows down and the city standing behind him in the mirror, lit to the top. He did not look at it for longer than a mirror needed. Two fingers of one hand had been borrowed for a second at a gate. They were back on the wheel with the others now and did not feel like the others." },
    { t: 'p', text: "The road came down off the bridge. The sign went by on its gantry, green and plain." },
    // E5 READ (P12): the state line southbound keys to f.s5e5StateLine (tack | twelve | name). Canon = tack.
    { t: 'if', cond: "f.s5e5StateLine === 'tack'", then: [
      { t: 'p', text: "Two weeks ago he had said Tack’s sentence to this windshield. He did not say it tonight. He had used it for the one thing it was good for, by a candle, and it had done its work, and he had run out of uses for it. He crossed into Indiana with his mouth shut." }
    ], else: [
      { t: 'if', cond: "f.s5e5StateLine === 'twelve'", then: [
        { t: 'p', text: "Two weeks ago he had given this windshield a count. He gave it the new one. “Thirteen days,” he said. It was to a Sunday with a car packed, and a town where a thing he had said would come due. It sounded like a count, and it was the only kind of promise the glass had ever had from him." }
      ], else: [
        { t: 'p', text: "Two weeks ago he had said her name to this windshield, once, to nobody. He did not say it tonight. He had been asked, last night on a rise of grass, not to do a thing, and he had not done it. The name felt like part of what he had been asked. He crossed into Indiana with his mouth shut." }
      ] }
    ] },
    { t: 'p', text: "He drove the mills, and the long dark after the mills, with the radio off. He was not sad. He kept checking for it, the way you press on a place that ought to be bruised, and it kept not being there. He had no name for what he had instead. A thing had been asked of him on Saturday, and he had been able to do it. He had not known that about himself on Friday." },
    { t: 'if', cond: "f.s5e6Hands === 'still'", then: [
      { t: 'p', text: "His hands remembered how not to move." }
    ], else: [
      { t: 'if', cond: "f.s5e6Hands === 'down'", then: [
        { t: 'p', text: "His palms remembered the cool of the grass." }
      ], else: [
        { t: 'p', text: "His hands still held the shape of a shaking one." }
      ] }
    ] },
    { t: 'card', kind: 'time', text: "REMINGTON · THE PUMP" },
    { t: 'p', text: "The pump said five past one. The Hamilton had been left on Carmel time all weekend and said five past two. South of the lot the wind farm was going, a few hundred red lights out over the corn, all blinking on one beat like a crowd that had been taught a single clap. He stood in the hard white light with the nozzle running and wrote to the thread that had filed from a butter cow on Friday." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'wes', text: "south. give me mid-ohio.", time: 'Mon 1:05 AM' }
    ] },
    { t: 'p', text: "Nothing came back. In Speedway it was the middle of the night, and a black telephone was lying face down somewhere, not ringing. That was all right. She would call the race when she was up, and it would take her ninety seconds, and she would hang up first." },
    { t: 'p', text: "There was one other person. She was on shift tonight, in the back of a truck somewhere in Hamilton County, and she was owed a number." },
    { t: 'choice', id: 's5e06c12_hannah', style: 'phone', app: 'sms', thread: 'hannah', prompt: "*I-65 south. 2:05 AM by the Hamilton. Hannah is on shift, and she asked for the after.*", options: [
      { tag: 'Call', text: "Ring her between runs.", noSend: true,
        fx: { flag: { s5e6Road: 'call', s5HannahKnowsGateKiss: true }, log: "Mon Aug 9, a pump at Remington. I rang Hannah on shift and gave her the weekend in order: Friday, a girl from DePaul kissed me at a gate, and that was all of it. Saturday, the after, in two sentences." },
        blocks: [
          { t: 'phone', app: 'call', owner: 'wes', thread: 'hannah', items: [
            { from: 'wes', text: "Hannah · outgoing call", time: 'Mon 1:06 AM' }
          ] },
          { t: 'p', text: "She picked up on the fourth ring with a diesel idling behind her and a radio going in somebody else’s hand." },
          { t: 'p', text: "“Vitals.”" },
          { t: 'p', text: "“Pulse is up.”" },
          { t: 'p', text: "“What happened.”" },
          { t: 'p', text: "He looked at the numbers turning on the pump. He gave it to her in order, the small one first. “Friday a girl from DePaul kissed me at a gate. That was all of it.”" },
          { t: 'p', text: "“Logged.” It was the voice she used for a temperature that was normal. She did not ask what the girl was like, or whether he had kissed back. Nothing in the rule had required him to say it, and she let that go by as well. “That’s not what’s got your pulse up. Keep going.”" },
          { t: 'p', text: "“Saturday she asked me not to. I didn’t.”" },
          { t: 'p', text: "There was a silence on the line. He knew it. It was Hannah writing something down where there was no paper." },
          { t: 'p', text: "“Okay,” she said. “That’s two people doing a hard thing.” She did not ask what he had been asked not to do. She had been able to do the arithmetic for a week. “Drive. Monday.”" },
          { t: 'p', text: "The diesel took her. He stood a moment with the phone against his leg. She had not said it was good, and she had not said she was sorry. She had counted both people. Nobody else was going to do that." },
          { t: 'p', text: "He hung up the nozzle and drove." }
        ] },
      { tag: 'Text', text: "home by 4. monday.", noSend: true,
        fx: { flag: { s5e6Road: 'text' }, log: "Mon Aug 9, a pump at Remington. I texted Hannah that I’d be home by four, and kept the rest for Monday." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'wes', text: "home by 4. monday.", time: 'Mon 1:06 AM' },
            { from: 'hannah', text: "copy. after-pulse monday. drive.", time: 'Mon 1:17 AM' }
          ] },
          { t: 'p', text: "She had answered from the back of a truck, between one stranger’s bad night and the next. She had asked nothing. She had put it on the schedule. There were two things for Monday now, a small one from a gate on Friday and the other, and neither was a thing to thumb into a telephone at a pump. He hung up the nozzle and drove." }
        ] },
      { tag: 'Hold', text: "Keep it for Monday. Whole.", noSend: true,
        fx: { flag: { s5e6Road: 'monday' }, log: "Mon Aug 9, a pump at Remington. I didn’t call Hannah. I kept it for Monday, to tell her in person." },
        blocks: [
          { t: 'p', text: "He had her name up on the glass and his thumb over it, and he put the phone back in his pocket." },
          { t: 'p', text: "All summer he had told her things soon. That was the rule: soon, inside three days, a place and a day. This was the first thing since May that he did not want to tell her soon. He wanted to tell it to her face, on a step, with her two fingers on his wrist while he said it, so that there would be a number for it afterward and somebody who had taken it. It would keep till Monday. It was the kind of thing that kept. The small one from Friday, the gate, could ride along and go first." },
          { t: 'p', text: "He hung up the nozzle and drove." }
        ] }
    ] }
  ],
  next: 'lafayette'
});
