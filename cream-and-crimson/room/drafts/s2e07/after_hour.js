PART('after_hour', {
  title: "Last Year There",
  location: "The Brandts’ basement stairs · or the Kincaid front hall",
  time: 'Fri Jan 1, 2010 · 1:05 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'if', cond: "f.nye === 'brandts'", then: [
      { t: 'p', text: "He came back in with cold ears. The basement had thinned to twenty people and a projector showing a street being swept. Kyle Brandt was asleep on the pool table under the Colts lamp, with a paper horn still in his mouth." },
      { t: 'p', text: "Hannah was on the stairs, with the cooler lid under her for a seat." },
      { t: 'p', text: "“How’s Illinois?”" },
      { t: 'p', text: "“It’s still last year there. It just turned.”" },
      { t: 'p', text: "“Figures.”" },
      { t: 'p', text: "She looked at him properly. It took about as long as a pulse." },
      { t: 'if', cond: "f.justNow === 'illinois'", then: [
        { t: 'p', text: "“You look like somebody gave you something.”" },
        { t: 'p', text: "“I got asked to drive to Chicago.”" },
        { t: 'p', text: "“*Asked.*”" },
        { t: 'p', text: "“Not asked.”" },
        { t: 'p', text: "“…Oh, I like her. I don’t want to, but that’s funny.”" }
      ], else: [
        { t: 'p', text: "“You look like somebody gave you something. Don’t tell me what. I’ve been doing rounds since nine.”" }
      ] },
      { t: 'p', text: "She stood, and yawned with her whole face, and did not cover it." },
      { t: 'p', text: "“Help me carry this to the car. Second time’s not free.”" },
      { t: 'p', text: "He took the other handle. It weighed about ten pounds now. Most of it was water." }
    ], else: [
      { t: 'p', text: "He came in with cold ears. The front room was dark. There was a record sleeve on the couch and the ruin of a cheese ball on the piano bench, and upstairs somebody was running a tap." },
      { t: 'p', text: "Nora was on the third stair, with the Nikon in her lap." },
      { t: 'p', text: "“That was fifty-six minutes on the driveway.”" },
      { t: 'p', text: "“You timed it.”" },
      { t: 'p', text: "“The porch light’s on a timer. It went off on you twice.”" },
      { t: 'p', text: "She turned the lens cap over in her fingers, once." },
      { t: 'p', text: "“Hannah’s at Kyle’s. Somebody’s uploading from a phone. She’s holding a cooler, and the projector clock behind her says 12:10.”" },
      { t: 'p', text: "She did not ask. She had one theory fewer than she had had at dinner, and she took it up the stairs with her, and shut her door." }
    ] },
    { t: 'p', text: "At 1:12 the phone went again in his hand. It was the number with an 847 in front of it, which he had still never put a name to." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: '(847) 555-0142', items: [
      { from: 'reid', text: "HAPPY NEW YEAR ZETA NATION!!!", time: 'Fri 1:12 AM' },
      { from: 'reid', text: "hny kincaid!! 2010 baby. come by the house when ur back", time: 'Fri 1:12 AM' }
    ] },
    { t: 'p', text: "The first had gone to everybody. The second had his name in it, and had been typed to him alone, at twelve minutes past midnight in Winnetka." },
    { t: 'p', text: "Wes had just been on the telephone for fifty-six minutes with the back stairs of that man’s house." },
    { t: 'choice', id: 'e7m6_reid', style: 'phone', app: 'sms', owner: 'wes', thread: '(847) 555-0142', time: '1:13 AM', prompt: "*“hny kincaid!!”*", options: [
      { tag: 'Sent', text: "“happy new year, man.”", sms: "happy new year, man.",
        fx: { flag: { reidNYE: 'sent' } },
        blocks: [
          { t: 'p', text: "He sent it. The bar went across the top of the screen and was gone. It was four words. Reid Halloran would be glad of every one." }
        ] },
      { tag: 'Left', text: "Leave it.", noSend: true,
        fx: { flag: { reidNYE: 'left' } },
        blocks: [
          { t: 'p', text: "He left it. It sat at the top of the list. The thread under it was the desk’s." }
        ] }
    ] }
  ],
  next: 'sauerkraut'
});
