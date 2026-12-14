// S6E02 still_stands — "Still Stands" — standard. Group D. sc 20, target 900, cap 950.
// Fri Sep 10, 2010, 5:15 AM to 10:00 PM. The far court (one sentence); the third floor; Kirkwood (2:40 PM); the porch at dusk.
// b1 5:15 at the far court, one sentence (s6FiveFifteenBack paid); Sully's 210 on the whiteboard.
// b2 m11 s6e02m11_immy (standing | argue | unread) -> s6e2Immy; sets s6ImmyEleventh. Immy 9:14 AM, capitals, then lower case. Her argument is NOT stated.
// b3 m13 s6e02m13_halo (in | rusty | who) -> s6e2Halo; sets s6HaloFourteenth. Tanner 11:30 AM (Reach out Tue Sep 14, V). Naveen = "an independent" in narration.
// b4 ★ Courtney across Kirkwood, 2:40 PM, with Rachel Abrams (smoothie, the lavaliere). She does not speak or cross. E1 READ P21 (s6CourtneyMorning porch | library)
//    = the shape of her look and wave, one if-block. Rachel looks a second longer and takes her elbow. He lifts a hand: the wrong size; there is no right one. sets s6CourtneySeen.
// b5 the porch at dusk: Dell's laptop in the front-room window, "Only Girl (In the World)" (online Tue Sep 7; on sale today; laptop only, never radio), four times, Drew closes it with one finger.
//    DEVIATION (minor): the sheet says "Friday before a home game"; IU has a bye on Sat Sep 11, 2010 (at Western Kentucky Sep 18; next home game Akron, Sep 25), so no game is named.
// b6 the CORRECTIONS DESK thread: nothing since the semicolon; the lamp on at seven; he does not text. S6E02-15 (user; NO PHONE RULE; calls as usual):
//    call #141, Fri 9:31 PM, 11 min, outgoing (calls.count +1; after careful's #139 Sat and the_sixth's #140 Mon). The habit (shown in full in careful
//    and the_sixth) is only referenced in one clause: he tells her first who is on the porch. Ordinary: her philanthropy shift tomorrow 4-6 (okay_so's
//    sheet), face painting. Thursday is not mentioned by either; nothing resolved. Caroline's voice only (no contractions; no "Wes").
// b7 the Hamilton wound at ten, on time, twenty turns.
// NEVER: Courtney speaking; Wes crossing; Caroline in person; Kendra seen; Immy's argument; a reconciliation by text or call; any phone rule.
PART('still_stands', {
  title: "Still Stands",
  location: "Bloomington · Kirkwood; the Lambda Nu porch",
  time: 'Fri Sep 10, 2010 · 5:15 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "At a quarter past five on Friday he was under the basket on the far court with the lights on, and Isaiah made the first one without looking round, and that was all that needed saying about it. When he got back up Jordan at seven Sully had written *210* on the whiteboard on his door, in blue, with a line under it." },
    { t: 'card', kind: 'time', text: "9:14 AM" },
    { t: 'p', text: "Immy wrote in capitals when it mattered. It had mattered in August. It evidently still mattered." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'IMMY (FOOTNOTES)', items: [
      { from: 'immy', text: "THE 11TH STILL STANDS", time: 'Fri 9:14 AM' },
      { from: 'immy', text: "bring an argument. i have had 5 weeks to prepare mine.", time: 'Fri 9:14 AM' }
    ] },
    { t: 'p', text: "In August he had not known which eleventh. He knew now. It was tomorrow. She had been back in Bloomington since the end of August, and she had held a date for him through all of it, the way she had once held a library book, without approving of him and without letting him off. He did not know what her argument was. He knew she would win it." },
    { t: 'choice', id: 's6e02m11_immy', style: 'phone', app: 'sms', thread: 'IMMY (FOOTNOTES)', time: 'Fri 9:20 AM', prompt: "*THE 11TH STILL STANDS*", options: [
      { tag: 'Standing', text: "*standing*", sms: "standing",
        fx: { flag: { s6e2Immy: 'standing', s6ImmyEleventh: true }, log: "Fri Sep 10. Immy texted that the eleventh still stands. I told her it was standing." },
        blocks: [
          { t: 'p', text: "Nothing came back. With Immy, nothing coming back meant it had been entered." }
        ] },
      { tag: 'Argue', text: "*bringing an argument*", sms: "bringing an argument",
        fx: { flag: { s6e2Immy: 'argue', s6ImmyEleventh: true }, log: "Fri Sep 10. Immy texted that the eleventh still stands. I told her I was bringing an argument." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'IMMY (FOOTNOTES)', items: [
            { from: 'immy', text: "you are bringing an ATTEMPT. noted.", time: 'Fri 9:23 AM' }
          ] }
        ] },
      { tag: 'Leave it', text: "Leave it. He’ll just turn up.", noSend: true,
        fx: { flag: { s6e2Immy: 'unread', s6ImmyEleventh: true }, log: "Fri Sep 10. Immy texted that the eleventh still stands. I didn't answer. I'll just turn up." },
        blocks: [
          { t: 'p', text: "He left it. He would just turn up. That was an argument too, of a kind, and he suspected she had already prepared for it." }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "11:30 AM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Briscoe 4', items: [
      { from: 'tanner', text: "reunion. halo. the 14th.", time: 'Fri 11:30 AM' },
      { from: 'tanner', text: "reach. my room. naveen says he's good now. naveen is lying.", time: 'Fri 11:31 AM' }
    ] },
    { t: 'p', text: "In August Tanner had asked when the floor would get back together, and Wes had told him when he had a floor. Tanner had evidently got a floor. The game came out next Tuesday; Tanner had it on preorder. Naveen, an independent now and forever, with a MacBook and opinions, said he was good. Naveen was always lying about Halo." },
    { t: 'choice', id: 's6e02m13_halo', style: 'phone', app: 'sms', thread: 'Briscoe 4', time: 'Fri 11:33 AM', prompt: "Tanner: *reunion. halo. the 14th.*", options: [
      { tag: 'In', text: "*in*", sms: "in",
        fx: { flag: { s6e2Halo: 'in', s6HaloFourteenth: true }, log: "Fri Sep 10. Tanner called a 4N reunion for the new Halo on Tuesday the 14th. I'm in." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Briscoe 4', items: [
            { from: 'tanner', text: "the floor is back", time: 'Fri 11:33 AM' }
          ] }
        ] },
      { tag: 'Rusty', text: "*i’m going to be terrible*", sms: "i’m going to be terrible",
        fx: { flag: { s6e2Halo: 'rusty', s6HaloFourteenth: true }, log: "Fri Sep 10. Tanner called a 4N reunion for the new Halo on Tuesday the 14th. I told him I'm going to be terrible." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Briscoe 4', items: [
            { from: 'tanner', text: "you were always terrible. that's not new information", time: 'Fri 11:34 AM' }
          ] }
        ] },
      { tag: 'Who', text: "*who’s bringing naveen*", sms: "who’s bringing naveen",
        fx: { flag: { s6e2Halo: 'who', s6HaloFourteenth: true }, log: "Fri Sep 10. Tanner called a 4N reunion for the new Halo on Tuesday the 14th. I asked who was bringing Naveen." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Briscoe 4', items: [
            { from: 'tanner', text: "naveen brings himself. naveen is the problem", time: 'Fri 11:34 AM' }
          ] }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "2:40 PM · Kirkwood" },
    { t: 'p', text: "He came out of the bookstore on Kirkwood with a used A201 workbook he had paid too much for, into the hot, slow afternoon, and she was across the street." },
    { t: 'p', text: "Courtney Haskell, with Rachel Abrams, outside the smoothie place, with a cup in her hand and a straw in it, and the lavaliere on its chain catching the light at her collarbone. She saw him. He watched her see him, across two lanes and a parked delivery truck, in the same second that he saw her." },
    // E1 READ (P21: s6CourtneyMorning — the shape of her look and her wave)
    { t: 'if', cond: "f.s6CourtneyMorning === 'library'", then: [
      { t: 'p', text: "She had not seen him in daylight since the stairs. She looked at him for a moment the way you look at a name you are trying to place, in a list, at a party. Then she placed it. He saw it land. She did what a polite girl does then: a small wave at hip height, the smile at half its size, and *sorry* already on her face for having been seen seeing him." }
    ], else: [
      { t: 'p', text: "She lifted her hand with the phone in it, an inch, at hip height. It was the same wave she had given him from the sidewalk in front of his own house at twenty past six, a week ago this morning. This time she did not finish it. The hand stopped halfway, and came down, and the smile stopped at half its size, and *sorry* was already on her face for having been seen seeing him." }
    ] },
    { t: 'p', text: "She did not cross. Rachel Abrams, beside her, looked at him one second longer than Courtney did. There was no expression in it at all, none, and that was worse than an expression. Then Rachel took Courtney by the elbow, lightly, the way you take somebody across a street, and turned her up Kirkwood the other way." },
    { t: 'p', text: "He lifted a hand. It was the wrong size. He knew it while it was still in the air. There was no right size. He had known that for a week, and had not said so to anybody." },
    { t: 'set', fx: { flag: { s6CourtneySeen: true } } },
    { t: 'card', kind: 'time', text: "7:00 PM · the porch" },
    { t: 'p', text: "In the early evening he was in the *KINCAID* chair, with the light going long and yellow down Jordan. The street was warm and loud, a Friday going off on every porch on Jordan at once." },
    { t: 'p', text: "Through the open front-room window Dell had his laptop on the sill and a pair of borrowed speakers, and he had found a song that had been put on the internet on Tuesday and could be bought, as of that morning, for a dollar twenty-nine. It was the Rihanna one, “Only Girl (In the World).” Dell played it four times. He played it as though he had been waiting all week to be allowed. On the fourth time Drew came through the front room, reached past him without stopping, and closed the laptop with one finger, and the porch went on without it." },
    { t: 'p', text: "Wes had the phone on the arm of the chair. The *CORRECTIONS DESK* thread had nothing in it since Thursday night. The last thing in it was a semicolon, ruled correct." },
    { t: 'p', text: "Across the street and up, second floor front, at seven o’clock exactly, the lamp came on behind the linen shade." },
    { t: 'p', text: "Sully came out at half past seven with two Cokes and handed him one without asking, and sat on the rail with his bad knee out straight. He looked at Wes, and at the phone on the arm of the chair, face down, and at the street." },
    { t: 'p', text: "“You’re quiet,” Sully said." },
    { t: 'p', text: "“It’s Friday.”" },
    { t: 'p', text: "“That’s not an answer, Carmel.” He drank. “But it’s two-ten, so I’ll take it. Two-ten, I take most things.”" },
    { t: 'p', text: "He did not text. There was nothing he could have put in a text that a text would hold. He kept his face on the street, and not on the window." },
    { t: 'p', text: "At half past nine he called her, as he would have on any night of the week." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "CORRECTIONS DESK · outgoing call", time: 'Fri 9:31 PM' }
    ] },
    { t: 'p', text: "He told her first who was on the porch, as he did now, and she said, “Then Mr. Sullivan may take the minutes,” and Sully raised his Coke to the street." },
    { t: 'p', text: "“I am at my own desk, in my room, with the door shut,” she said. “Tomorrow from four until six I am at a philanthropy table on the lawn of the house, painting the faces of children. I have been given the butterflies.”" },
    { t: 'p', text: "“You’ll be terrible at butterflies.”" },
    { t: 'p', text: "“I shall be exact at them. A child does not want a butterfly. A child wants to have been chosen for one.” She talked for eleven minutes, about the butterflies and the tiger the girl beside her would be doing, and the tiger’s known faults. Neither of them said Thursday. When she said goodnight it was to the porch as much as to him, and Sully said, “Night,” toward the phone, and she said, “Goodnight, Mr. Sullivan,” and was gone." },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "At ten he wound the Hamilton, on time, twenty turns, in the chair, with the porch going on round him. It was the first thing all week that had been exactly what it was supposed to be." }
  ],
  next: 'pass_the_bread'
})
