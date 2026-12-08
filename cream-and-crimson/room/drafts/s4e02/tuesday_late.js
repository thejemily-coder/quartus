// S4E02 tuesday_late — "Suspended for Weather" — TIER-1 (Group D hosting A's call #57). Wed Mar 17 CDT. calls.count +1 (-> 57).
// The stairwell landing, third floor. Kelsey asleep (on LA VELA everyone asleep). Short and funny; ~11 minutes.
// TIMING (deviation, flagged): the sheet's 12:30 AM cannot hold on LA VELA (la_vela runs to 1:40 AM per its own entry), so on BOTH roads
// the desk rang at 11:51 PM, "about the time", while he was out (club / sand), and left one text; he calls back from the landing:
// LA VELA 1:52-2:03 AM; PIER 12:20-12:31 AM (the sheet's pier time). Same call otherwise.
// Material (sheet): her last night in Lake Forest; "Tomorrow the desk goes to *the mountains.*" "Which mountains?" "Colorado's. With the
// Hallorans. All of them." ... "It will be very healthy. There will be skiing and *Mass.*" s4e1LunchHow 'grad': "It is Tuesday. The desk
// notes that it is not at the table under the clock, and that you are not either. The schedule is suspended for weather." "It's
// seventy-five here." "*Our* weather, Kincaid." LA VELA: a little drunk; "The correspondent has been to a *club.*" "How can you tell?"
// "The correspondent is using his *outdoor* voice indoors." PIER: sober; she asks about the pier; he tells her about the bucket.
// "Good night, Kincaid." No "Wes" from her; no "Caroline" from him. Nobody names Kelsey. Her lines in bold (phone convention).
PART('tuesday_late', {
  title: "Suspended for Weather",
  location: "The condo · the stairwell landing, third floor",
  time: 'Wed Mar 17, 2010 · 1:52 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'if', cond: "f.s4e2Tuesday === 'pier'", then: [
      { t: 'card', kind: 'time', text: "12:20 AM" },
      { t: 'p', text: "Kelsey fell asleep the way she did everything, all at once and completely, face down across the bed in his hoodie with sand still on her feet. He brushed the sand off her heels into his palm and took it to the slider and threw it back at the Gulf, where it came from. Then he took his phone out of his pocket for the first time since the condo door." }
    ], else: [
      { t: 'card', kind: 'time', text: "1:52 AM" },
      { t: 'p', text: "The condo was asleep, all of it, in the way a house sleeps after a night like that: loudly, in several rooms. Rhett was snoring on the pullout with his shoes on. Kelsey was across the bed in the master in her sky-blue top, on top of the covers, one arm flung over the edge, and her sunglasses were folded on the nightstand where he had put them, beside her lamp and the notebook. The room tilted very slightly when he stood up straight. He took his phone out of his pocket for the first time since Thomas Drive." }
    ] },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', missed: true, time: 'Tue 11:51 PM', items: [] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "The desk will be up. The desk is packing for the mountains, and is doing it badly.", time: 'Tue 11:53 PM' }
    ] },
    { t: 'p', text: "He let himself out the front door and onto the landing of the stairwell, where there was a concrete floor and a fluorescent tube with a moth in it and a door that clicked behind him, and called her back." },
    { t: 'p', text: "“**Hello.**”" },
    { t: 'p', text: "“You called.”" },
    { t: 'p', text: "“**The desk called. The desk was informed by eleven rings that the correspondent was in the field.**”" },
    { t: 'if', cond: "f.s4e2Tuesday === 'pier'", then: [
      { t: 'p', text: "“**What field.**”" },
      { t: 'p', text: "“A pier.” He sat down on the top step. “There were two old guys at the end of it, fishing. They had a bucket. There was nothing in the bucket. They’d been out there since six and they hadn’t caught a thing, and they were thrilled about it.”" },
      { t: 'p', text: "“**Then why were they there.**”" },
      { t: 'p', text: "“That’s what we asked. The one guy said, *Ain’t about the fish.* And the other one said, *It’s about not being home.*”" },
      { t: 'p', text: "There was a pause on the line, a real one." },
      { t: 'p', text: "“**Yes,**” she said. And then, briskly, the desk again: “**The desk understands them completely and would like their names for the file.**”" }
    ], else: [
      { t: 'p', text: "“I was—”" },
      { t: 'p', text: "“**The correspondent has been to a *club*.**”" },
      { t: 'p', text: "“How can you tell?”" },
      { t: 'p', text: "“**The correspondent is using his *outdoor* voice indoors.**”" },
      { t: 'p', text: "“I’m in a stairwell.” He sat down on the top step, carefully. “It’s practically outdoors.”" },
      { t: 'p', text: "“**The desk can hear the stairwell, Kincaid. The stairwell is very concrete. The correspondent is shouting at it.**”" },
      { t: 'p', text: "He brought it down a notch. She heard him do it and made a small sound that was nearly the honk and was not quite." }
    ] },
    { t: 'p', text: "Then she told him she was packing. She was sitting on her bedroom floor in Lake Forest, it turned out, in the middle of a suitcase, and had been for an hour, and so far the suitcase contained four sweaters and no socks." },
    { t: 'p', text: "“**Tomorrow the desk goes to *the mountains*.**”" },
    { t: 'p', text: "“Which mountains?”" },
    { t: 'p', text: "“**Colorado’s. With the Hallorans. All of them.**”" },
    { t: 'p', text: "She let that sit for exactly one beat." },
    { t: 'p', text: "“**It will be very healthy. There will be skiing and *Mass*.**”" },
    { t: 'p', text: "He laughed, and the stairwell gave it back to him twice. She waited for it to finish." },
    { t: 'p', text: "“**It is Tuesday,**” she said." },
    { t: 'p', text: "“It’s Wednesday.”" },
    { t: 'p', text: "“**The desk has not been to bed. It is Tuesday until the desk has been to bed.**” He heard her shift on the floor, a zipper, a sweater going in. “**It is Tuesday, and the desk notes that it is not at the table under the clock, and that you are not either. The schedule is suspended for weather.**”" },
    { t: 'p', text: "“It was seventy-five here.”" },
    { t: 'p', text: "“***Our* weather, Kincaid.**”" },
    { t: 'p', text: "He leaned his head back against the cinderblock and looked at the moth in the light. He did not say anything to that. There was nothing that needed saying; it was a good line and it was hers and he let it stand." },
    { t: 'p', text: "They went on a little longer, about less. She asked whether the bed had been reviewed on appeal. He said it had been upheld. She said that she was going to put a pair of socks in the suitcase now, while he was listening, so that there would be a witness, and he listened to her do it." },
    { t: 'p', text: "“**Good night, Kincaid.**”" },
    { t: 'p', text: "“Night.”" },
    { t: 'p', text: "The screen said *11:04.* He sat on the top step a while after, in the hum of the light, and then went back in, and the door clicked behind him." },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'if', cond: "f.s4e2Tuesday === 'pier'", then: [
      { t: 'p', text: "In the master Kelsey had not moved. There was sand in the sheets where her feet were. He got in beside her and the bed said what it always said, and she reached back without waking and found the pocket of the hoodie she was wearing and put her hand in it, as if checking that something was still there." }
    ], else: [
      { t: 'p', text: "In the master Kelsey had not moved. He took her flip-flops off for her, one and then the other, and got in beside her on top of the covers, and the bed said what it always said, and she said, without waking, very clearly, “*Thank* you,” to somebody, and went on sleeping." }
    ] }
  ],
  next: 'green'
});
