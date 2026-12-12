// S5E04 donovan — Group E — cap 1,000. Tue Jun 22, 5:15 AM (Sully, in passing); Wed Jun 23, 6:10 AM the Kincaid kitchen;
// 11:25-11:55 AM EDT a dirt pile at the Noblesville clinic site.
// SULLY *130.* (count checked: 120 Sat Jun 12 -> 130 Tue Jun 22). E3 READ §1.5 #19 (ONE if-block): f.s5SullyOneTwenty
//   (number | beverly | monday) colors the reply-rhythm line. Canon = beverly (Sully: "dont tell me why... next time carmel. 120"). m8 s5e04m8_sully (number | forklift | weekend)
//   -> s5SullyOneThirty; sully +1 on the first two (cap 30). 150 is Mon Jul 12 (Sully says so on one road).
// BREAKFAST: Jim over the *Star*: McChrystal summoned over the magazine profile (V: relieved that afternoon; not stated here). One sentence, to nobody.
// THE PILE: lunch called early; Beto's phone on an upturned bucket, a matchbook picture that freezes; the radio on the cooler in Spanish a few
//   seconds ahead (discrepancy 12: no app, no carrier). 0-0 into stoppage time; a draw puts the US out (England led Slovenia). The radio screams
//   first; the matchbook catches up: Donovan, 91st minute, following in a save (V). Beto, Chuy, Garland, Wes, a plumber nobody knows.
//   E3 READ §1.5 #6 (ONE if-block): f.s5e3Cheer (feet | sit | tie). Canon = tie: NO clause (he gave her the tie in the fortieth minute).
//   Walt, from the truck, the season's one named heat line: "It's June and it's already August. Drink something." Not "Son."
// THE BRISCOE 4 THREAD (the floor's existing thread): Juice, Tanner, Naveen, one line each; Isaiah from Banneker; Wes sends one.
// NEVER: a named app or carrier; a heat record; Caroline; "Doc, your Christmas" (spent); Garland's spent lines.
// Flags: s5SullyOneThirty, s5Donovan.
PART('donovan', {
  title: "Stoppage Time",
  location: "Noblesville · the clinic site",
  time: 'Tue Jun 22, 2010 · 5:15 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "130.", time: 'Tue 5:15 AM' }
    ] },
    // E3 READ (§1.5 #19): f.s5SullyOneTwenty. Canon = 'beverly'.
    { t: 'if', cond: "f.s5SullyOneTwenty === 'beverly'", then: [
      { t: 'p', text: "Since the Saturday he had been half an hour from Beverly, Sully had told him not to say why and had said *next time carmel,* and the thread had carried a little more than numbers: the yard, a sister, a forklift that had looked at him funny. This morning there was only the number, in the dark, the way it had started." }
    ], else: [
      { t: 'if', cond: "f.s5SullyOneTwenty === 'monday'", then: [
        { t: 'p', text: "He had sent the hundred and twentieth two days late, from the truck, and Sully had answered it *ok* and said nothing else about it, which from Sully was a remark. This one he had in his hand at five-fifteen, on time." }
      ], else: [
        { t: 'p', text: "Numbers both ways, since May. It was the whole shape of the thread, and neither of them had ever wanted it any other shape." }
      ] }
    ] },
    { t: 'choice', id: 's5e04m8_sully', style: 'phone', app: 'sms', thread: 'SULLY', prompt: "*130.*", options: [
      { tag: 'The number', text: "130.", sms: "130.", time: 'Tue 5:16 AM',
        fx: { flag: { s5SullyOneThirty: 'number' }, log: "Tue Jun 22, 5:15 AM. Sully's hundred and thirty. I sent the number back." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
            { from: 'sully', text: "150 is the 12th. july. im gonna be unbearable", time: 'Tue 5:17 AM' }
          ] }
        ] },
      { tag: 'Forklift', text: "forklift still upright?", sms: "forklift still upright?", time: 'Tue 5:16 AM',
        fx: { flag: { s5SullyOneThirty: 'forklift' }, log: "Tue Jun 22, 5:15 AM. Sully's hundred and thirty. I asked if the forklift was still upright." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
            { from: 'sully', text: "upright. i am a licensed professional carmel. its on the card. 130", time: 'Tue 5:17 AM' }
          ] }
        ] },
      { tag: 'Weekend', text: "Leave it till the weekend.", noSend: true,
        fx: { flag: { s5SullyOneThirty: 'weekend' }, log: "Tue Jun 22, 5:15 AM. Sully's hundred and thirty. I left it till the weekend." },
        blocks: [
          { t: 'p', text: "He put the phone in his shirt pocket with the number unanswered. It rode there all day against the napkin, owed, and was lighter than it ought to have been." }
        ] }
    ] },
    { t: 'if', cond: "(f.s5SullyOneThirty === 'number' || f.s5SullyOneThirty === 'forklift') && (s['sully.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'sully.bond': 1 } } } ] },
    { t: 'card', kind: 'time', text: "TUESDAY · 4:10 PM" },
    { t: 'p', text: "Drew forwarded it from his phone to the executive list, which still had Colin on it because nobody had had the heart: the Dean of Students’ summer letter to chapter presidents, four pages, a PDF with a seal on it. Drew’s whole cover note was one line." },
    { t: 'p', text: "It came through on the 3GS at the edge of the slab at ten past four, while Chuy was coiling the last of the hose, and Wes read the subject line, which was long and began *IMPORTANT:*, and the cover note, which was not." },
    { t: 'p', text: "*Risk, this is yours. I’m at a lake.*" },
    { t: 'p', text: "Teo replied all, from East Chicago, eleven minutes later, with one word: *Amen.* Teo had never in Wes’s hearing wasted a word on a Dean, and did not appear to think he had wasted one now." },
    { t: 'p', text: "Colin did not reply all. Colin texted, from Gary, in full sentences, with the punctuation in." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Colin Ambrose', items: [
      { from: 'colin', text: "Read section twelve before you answer anyone. Then answer them in its voice, not theirs. That is all the advice I have left in me until August.", time: 'Tue 4:31 PM' }
    ] },
    { t: 'p', text: "Wes printed it on the family Dell in the den, four pages and the seal, and stapled it in the corner, and did not read it yet. It looked like what it was, which was a building telling a house how to behave in August. He put it in his work shirt’s pocket, folded in thirds, where a thing goes when you mean to read it to somebody." },
    { t: 'set', fx: { flag: { s5DeanLetter: true } } },
    { t: 'card', kind: 'time', text: "WEDNESDAY · 6:10 AM" },
    { t: 'p', text: "His father was at the counter with the *Star* folded to the front page and his coffee going cold beside it. A general had let a magazine ride along with him for a month, and his staff had said things about the Vice President within earshot of it, and he had been called home to Washington to explain. Jim read it the way he read a film." },
    { t: 'p', text: "“A man who lets a reporter in the car,” he said, to nobody, “has already written his letter. He just hasn’t signed it.”" },
    { t: 'p', text: "He turned to the sports. Wes took his lunch off the dryer and went." },
    { t: 'card', kind: 'time', text: "11:25 AM" },
    { t: 'p', text: "Walt called lunch early because nobody was working anyway. It was ninety-one degrees on the slab at half past eleven, and the United States was nil-nil with Algeria in Pretoria, and if it stayed nil-nil the United States was going home. Everybody on the site seemed to know this, including men who had said in May that soccer was a thing for kids in shin guards." },
    { t: 'p', text: "They watched it on the dirt pile at the back of the lot, because that was where the signal was. Beto had his phone propped against a thermos on an upturned bucket, and on it, in a picture the size of a matchbook, small green men ran back and forth and froze and ran again. On the cooler beside it a radio was playing the same game in Spanish, a few seconds ahead of the picture, so that every time the man on the radio drew in his breath they all leaned toward the matchbook to see what he had seen." },
    { t: 'p', text: "Chuy squatted with his elbows on his knees. Garland sat on his tailgate at the foot of the pile with his bologna on its wax paper and said he did not know one thing about it and was for us. A plumber nobody knew had come over from the other trailer and stood with his hands on his hips at the edge of the group, and nobody asked who he was. The radio said *noventa*, and then something about *descuento*, and Beto translated it for nobody: “Extra. Couple minutes. That’s it.”" },
    { t: 'p', text: "The radio screamed first." },
    { t: 'p', text: "It was one long word, and it went on, and Beto was up off his heels before the picture had done anything at all. For three seconds they were all yelling at a phone on which nothing had happened. Then the matchbook caught up: a run up the middle, a shot, the keeper getting a hand to it, a second one, the keeper getting a hand to that, and Donovan, who had been running the whole way behind it, arriving on the ball and putting it in." },
    // E3 READ (§1.5 #6): f.s5e3Cheer. Canon = 'tie' (no clause; the else-branch).
    { t: 'if', cond: "f.s5e3Cheer === 'feet'", then: [
      { t: 'p', text: "Wes was on his feet on a dirt pile with three men he worked with and one he did not, the second time in eleven days he had been on his feet for this, yelling, with Chuy hanging on his neck." }
    ], else: [
      { t: 'if', cond: "f.s5e3Cheer === 'sit'", then: [
        { t: 'p', text: "Wes was on his feet on a dirt pile with three men he worked with and one he did not, and this time he did not stay sitting, and he did not watch anybody watch it. He yelled, with Chuy hanging on his neck." }
      ], else: [
        { t: 'p', text: "Wes was on his feet on a dirt pile with three men he worked with and one he did not, yelling, with Chuy hanging on his neck." }
      ] }
    ] },
    { t: 'p', text: "The plumber hugged Garland. Garland allowed it. Beto stood with both fists up and the radio man still going under him, and said a great many things in Spanish that were not about soccer and were not for a site, and nobody minded." },
    { t: 'p', text: "Walt’s truck window came down at the edge of the lot. He had been watching them, not the game." },
    { t: 'p', text: "“It’s June and it’s already August,” Walt said. “Drink something.”" },
    { t: 'p', text: "The window went back up. They drank something." },
    { t: 'set', fx: { flag: { s5Donovan: true } } },
    { t: 'p', text: "The phone in Wes’s shirt pocket had been going the whole time. The thread was the floor’s, *Briscoe 4*, the one that had been going since October." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Briscoe 4', items: [
      { from: 'juice', text: "my mom screamed in a costco. a whole costco. i am in fishers and i have never been prouder of fishers", time: 'Wed 11:53 AM' },
      { from: 'tanner', text: "evansville just honked. the entire city. one honk", time: 'Wed 11:53 AM' },
      { from: 'naveen', text: "jordan ave confidential has a sports desk as of 11:52. it is me. i am the sports desk", time: 'Wed 11:54 AM' },
      { from: 'isaiah', text: "the director had it on a radio. 30 kids on a gym floor. we lost the fractions. worth it", time: 'Wed 11:55 AM' },
      { from: 'wes', text: "on a dirt pile in noblesville. a plumber hugged an old man in knee pads", time: 'Wed 11:55 AM' }
    ] },
    { t: 'p', text: "Beto picked his phone up off the bucket. The little men had frozen again, mid-pile, all of them on top of one another in a corner of the field, and he looked at that a while before he put it in his pocket." }
  ],
  next: 'the_post'
});
