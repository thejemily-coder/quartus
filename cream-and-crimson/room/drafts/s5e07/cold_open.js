// S5E07 cold_open — "Reserved Seating" — standard — no heat — cap 1,100. Group E. sc 1 of 26.
// Mon Aug 9, 2010, 6:40 AM (the crew lot, a slab on the north side of Carmel) through Wed Aug 11, 7:02 AM.
// b1 ΛΝ SUMMER: Rhett's *the Desk's a summer thing.* (2:48 AM EDT = 1:48 AM CDT) and eleven replies. DEVIATION: the sheet's Naveen and Cole
//   are not Lambda Nu (Naveen is a Briscoe neighbour, Cole is Zeta Chi) and "nobody outside the house is on the thread", so the replies are
//   brothers': Drew (*reserved seating*), Dell, Gabe, Teo, Tack. Nobody decodes "the Desk" (ledger flag 8). Sully, who was there, posts nothing.
// PROVISIONAL E6 (§1.5 #4) s5e6Gate (pass | plain | look): Rhett's follow-up quotes what Wes gave him at the gate; Drew echoes. One if-chain.
// PROVISIONAL E6 (§1.5 #5) s5e6Stand (near | north | fountain): what Kasia's albums show of Wes. Caroline is in neither Day 2 nor Day 3 in all.
// m1 s5e07m1_thread (joke | silent) -> s5e7Thread. DEVIATION (period): an iPhone SMS group cannot be muted in 2010; *silent* = he says nothing
//   on the thread and turns the phone face down.
// Walt's new line; Beto's count (ten and a half: Aug 9-13, 16-20, the half Saturday). Tue Aug 10: Tack's picture message (Kaylee, five, first
//   day of kindergarten; the KAYLEE hat, Walt's paint pen). Call #130 Tue night, four sentences: the hat; no column; a new phone Thursday.
//   calls.count +1 -> 130. Wed Aug 11: Sully's 180 at 5:15 as always, answered at 7:02; 98 degrees (V); Hannah's text.
// Needle-drop: Arcade Fire, *The Suburbs*, through Nora's door. NEVER: her name on the thread; a Hannah scene.
PART('cold_open', {
  title: "Reserved Seating",
  location: "Carmel · a slab on the north side",
  time: 'Mon Aug 9, 2010 · 6:40 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "MONDAY, AUGUST 9 · 6:40 AM" },
    { t: 'p', text: "No truck was coming until Wednesday, so Monday started at a civilized seven, and Wes was early. He sat on the tailgate of the crew pickup in a lot of red clay and survey paint on the north side of Carmel, on three hours of sleep and the last of a gas-station coffee, with the phone face up on his knee." },
    { t: 'p', text: "He had read it in the driveway at ten to three. It had not changed." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'ΛΝ SUMMER', items: [
      { from: 'Strand', text: "the Desk’s a summer thing.", time: 'Mon 2:48 AM' },
      { from: 'Drew', text: "reserved seating", time: 'Mon 6:02 AM' },
      { from: 'Dell', text: "whats the desk", time: 'Mon 6:05 AM' },
      { from: 'Gabe', text: "is “summer thing” a description or is he doing something by saying it", time: 'Mon 6:09 AM' },
      { from: 'Teo', text: "The house does not own a desk. I have the inventory.", time: 'Mon 6:10 AM' },
      { from: 'Tack', text: "Strand it’s 3 in the morning in two time zones.", time: 'Mon 6:14 AM' }
    ] },
    { t: 'p', text: "Eleven replies by twenty to seven, from five states and two time zones. Nobody outside the house was on it. Nobody on it knew what the Desk was, except the man who had named it and the man it was about, and the brother who had been there for all three days and had stood nine minutes at the back of a beer tent and not gone in. Sully had posted nothing. Wes noticed that, and was grateful for it, and could not say so on a thread." },
    // PROVISIONAL E6 (§1.5 #4): s5e6Gate (pass | plain | look). Rhett quotes back what Wes gave him at the gate; Drew echoes the same value.
    { t: 'if', cond: "f.s5e6Gate === 'plain'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'ΛΝ SUMMER', items: [
        { from: 'Strand', text: "For the record, the subject states: “She’s my friend. She was here.” Strand has nothing to add, darling. Strand rarely does.", time: 'Mon 6:21 AM' },
        { from: 'Drew', text: "friend. noted.", time: 'Mon 6:23 AM' }
      ] }
    ], else: [
      { t: 'if', cond: "f.s5e6Gate === 'look'", then: [
        { t: 'phone', app: 'sms', owner: 'wes', thread: 'ΛΝ SUMMER', items: [
          { from: 'Strand', text: "For the record, the subject declined to comment and looked at Strand until Strand laughed. Strand laughed.", time: 'Mon 6:21 AM' },
          { from: 'Drew', text: "no comment. noted.", time: 'Mon 6:23 AM' }
        ] }
      ], else: [
        { t: 'phone', app: 'sms', owner: 'wes', thread: 'ΛΝ SUMMER', items: [
          { from: 'Strand', text: "For the record, the subject describes it as “a three-day pass.” Strand has nothing to add, darling.", time: 'Mon 6:21 AM' },
          { from: 'Drew', text: "three-day pass. noted.", time: 'Mon 6:23 AM' }
        ] }
      ] }
    ] },
    { t: 'p', text: "Under it, a notification from Facebook. Kasia had been up too." },
    // PROVISIONAL E6 (§1.5 #5): s5e6Stand (near | north | fountain). Caroline is in neither Day 2 nor Day 3 on every path.
    { t: 'if', cond: "f.s5e6Stand === 'near'", then: [
      { t: 'p', text: "*LOLLA DAY 2* at four in the morning, *LOLLA DAY 3* at five. Caroline was in neither. Kasia had seen to that with a care he could feel in every frame. He went back to Day 1 anyway, which was a mistake, and found the one he had been bracing for since Saturday: the south field under the Gaga stage, Reid’s lime polo and his raised telephone in the foreground, and thirty yards back over a hundred heads, untagged, a face that was plainly Wes’s. Days 2 and 3 added nothing to it. That was something." }
    ], else: [
      { t: 'p', text: "*LOLLA DAY 2* at four in the morning, *LOLLA DAY 3* at five. Caroline was in neither. Kasia had seen to that with a care he could feel in every frame. He went through all three albums anyway, the way you walk a slab for a crack you know is not there. He was in plenty of them: Teo’s schedules, Sully’s lemonade, Rhett’s straw hat. On no day was he anywhere near her. On Days 2 and 3 she was nowhere at all." }
    ] },
    { t: 'p', text: "Under Day 1 there was still only the one comment, from Bernie Travers on Saturday morning. *huh.* Nobody had answered it." },
    { t: 'choice', id: 's5e07m1_thread', style: 'phone', app: 'sms', thread: 'ΛΝ SUMMER', prompt: "*ΛΝ SUMMER. Eleven replies under Strand.*", time: 'Mon 6:41 AM', options: [
      { tag: 'Joke', text: "strand saw a girl once in 2008 and has been reporting on it since", sms: "strand saw a girl once in 2008 and has been reporting on it since", time: 'Mon 6:41 AM',
        fx: { flag: { s5e7Thread: 'joke' }, log: "Mon Aug 9. Rhett told the house thread the Desk was a summer thing. I said Strand saw a girl once in 2008 and has been reporting on it since." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'ΛΝ SUMMER', items: [
            { from: 'Drew', text: "lol", time: 'Mon 6:42 AM' },
            { from: 'Strand', text: "Strand saw TWO, darling. Strand has range.", time: 'Mon 6:44 AM' }
          ] },
          { t: 'p', text: "It bought him a lol from the president and a correction from the source. It did not buy him a subject change. Nothing on that thread ever had." }
        ] },
      { tag: 'Silent', text: "Say nothing on the thread. Turn the phone face down.", noSend: true,
        fx: { flag: { s5e7Thread: 'silent' }, log: "Mon Aug 9. Rhett told the house thread the Desk was a summer thing. I didn't say anything on the thread." },
        blocks: [
          { t: 'p', text: "He turned the phone over on his knee. It buzzed twice against his jeans before seven, and he let it, the way you let a dog bark at a mailman until the mailman has gone." }
        ] }
    ] },
    { t: 'p', text: "Walt came round the back of the truck at five to seven with the clipboard and the pen that had never been taken off it, and sat down on the far end of the tailgate, which tipped an inch under him. He did not look at Wes. He looked at the forms." },
    { t: 'p', text: "“Two weeks,” Walt said. “I’m not counting. Beto’s counting.”" },
    { t: 'p', text: "“Ten and a half, Doc.” Beto, from the cab, with his eyes shut and his bandanna over them. “This week, next week, and the Saturday your father owes us.”" },
    { t: 'p', text: "Garland, at his own tailgate across the lot, was unwrapping a bologna sandwich from its wax paper at five to seven in the morning, slowly, like a letter he had been expecting. Chuy had the radio on low. “Ten and a half,” Garland said. “I couldn’t tell you if I’ll miss him. Ask me in September. *Rained.*” Chuy laughed so hard he had to set the radio down. Wes put the phone in his shirt pocket, buttoned the flap over it, and got down off the tailgate to go and be counted." },
    { t: 'card', kind: 'time', text: "TUESDAY · 12:20 PM" },
    { t: 'p', text: "Tack, from Clarksville, at lunch, two picture messages and no greeting. In the first a five-year-old stood at a bus stop in a new backpack and a yellow hard hat that came down to her eyebrows, *KAYLEE.* in white paint pen across the front, chin up, ready for the foreman’s job. In the second the hat was in Brandi’s hand and Kaylee was looking at it like a union steward." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Tack', items: [
      { from: 'Tack', text: "[photo]", time: 'Tue 12:19 PM' },
      { from: 'Tack', text: "[photo]", time: 'Tue 12:19 PM' },
      { from: 'Tack', text: "She asked the teacher who the foreman was. Catcher I about died.", time: 'Tue 12:20 PM' }
    ] },
    { t: 'p', text: "He showed Walt. Walt looked at his own lettering on a kindergartner’s head in Tennessee for a long moment and handed the phone back and said nothing whatever, which Beto said later was the most Walt had said since May. Then Walt wrote something on the clipboard, three or four words, with the pen that never came off it, and did not show anybody." },
    { t: 'p', text: "That night on the back step Caroline asked about the hat before he could tell her. He had said a week ago that it would happen on the tenth, once, in passing, and she had kept the date. Nobody mentioned the *Weekly* and nobody mentioned anything else. Near the end she said she was getting a new telephone on Thursday. She did not say why, and he did not ask; that was the rule, and she seemed to have counted on it." },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'card', kind: 'time', text: "WEDNESDAY · 5:15 AM" },
    { t: 'p', text: "It went in his pocket on the slab at a quarter past five, as it went every morning, while he was on his knees under a headlamp and could not get at it. Through the open window of the house above the lot a radio said it would be ninety-eight in Indianapolis by afternoon, and Walt said, “Then we’re done by eleven,” to nobody." },
    { t: 'p', text: "At the water break, two hours later, he took his gloves off with his teeth." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "180.", time: 'Wed 5:15 AM' },
      { from: 'wes', text: "180.", time: 'Wed 7:02 AM' }
    ] },
    { t: 'p', text: "Under it, from Noblesville, a thread he had not opened since Monday’s small hours on a highway. She had covered a shift on the ninth, so there had been no Monday this week. She did not like owing a Monday." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "you owe me a pulse. monday. it’s the last one.", time: 'Wed 6:48 AM' },
      { from: 'wes', text: "monday.", time: 'Wed 7:03 AM' }
    ] },
    { t: 'p', text: "He put the phone away and the gloves back on. By eleven the slab was down and wet-cured under its blankets, and the thermometer screwed to the trailer said a hundred and one, which Walt called a liar to its face before he sent them home. At home that night the new Arcade Fire came through Nora’s door at a volume that meant she was printing and did not want to be asked anything, and on the pantry door Teddy’s sheet said eleven days, and he went to bed at nine like a man who poured concrete." }
  ],
  next: 'corrections'
});
