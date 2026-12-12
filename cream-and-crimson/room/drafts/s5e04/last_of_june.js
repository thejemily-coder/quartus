// S5E04 last_of_june — Tue Jun 29 – Fri Jul 2, 2010. Four dated movements. Group F. Cap 800.
// (1) Tue Jun 29, 3:05 PM: Whitney's second text of the summer (lowercase; "sugar" ONCE; the heat, her mother, whether Indiana has
//     produced anything interesting). m12 s5e04m12_sugar (kind | flat | morning). He answers once; she has the last word on all three.
//     whitney.interest +1 on the first. s5WhitneyText2 (renamed from the s5WhitneyTexts counter: flag collision; the count is now 2). A wink across a state line, not a plan. No hookup; not inside the visit.
// (2) Thu Jul 1, the crew radio: "Love the Way You Lie" named ONCE (M: not before Jul 1; discrepancy 13). Garland has a view.
// (3) Thu Jul 1: Lincoln's installment five posts (his capitals text); Julie's one line built on her own "August. Before."
// (4) Fri Jul 2, 5:15 AM: *140.* Then Jim's card on the brass tray, format exact: RECEIVED. L. ZHOU. 5 OF 15. J.R.K. 7/2/10.
// DEVIATION (minor): the sheet puts the card "that night" (Thu). The card is dated 7/2 and June's was dated the day the envelope
//   arrived (6/4 for a 6/1 posting), so it is shown Friday afternoon, when the envelope came. The leaf in the hall seams to bed_corners.
// PROVISIONAL E3 READS: none (Sully's reply rhythm is m8's in donovan; here he only sends the number and gets it back).
// SPENT: "a boy with a job. how organized."; Whitney's first-text heat joke ("nine hundred degrees") not repeated; Lincoln's June
//   notice wording; Owen not answered (August).
// Flags: s5WhitneyText2, s5e4Sugar, s5InstallmentFive, s5JulieLine, s5SullyOneForty.
PART('last_of_june', {
  title: "The Last of June",
  location: "Noblesville · the clinic site; Carmel",
  time: 'Tue Jun 29, 2010 · 3:05 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "TUESDAY, JUNE 29 · 3:05 PM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Whitney Blanton', items: [
      { from: 'Whitney Blanton', text: "it is a hundred and one on the porch and mama is having the pool house painted a color she calls oyster. i have seen an oyster. has indiana produced anything interesting yet, sugar, or should i stop asking", time: 'Tue 3:05 PM' }
    ] },
    { t: 'p', text: "He read it at the water cooler at twenty to four, with his gloves under his arm and the back of his shirt gone dark to the belt. The slab threw the heat back up at you by then; the air over it bent like the air over a grill. It was the second text from Louisville since May. The first had wanted something boring from Indiana, and he had given her a week of scraping concrete off a board." },
    { t: 'p', text: "This one asked for nothing either. It was a girl on a porch in a hot city with a glass of something going warm beside her, tapping on the window to see if anything inside it moved. He had seen her do it in a ballroom, to a whole table. She did it well. She had never once pretended it was anything else." },
    { t: 'choice', id: 's5e04m12_sugar', style: 'phone', app: 'sms', thread: 'Whitney Blanton', time: '3:41 PM', prompt: "*has indiana produced anything interesting yet*", options: [
      { tag: 'In kind', text: "A twelve-year-old with a yardstick and a slide deck. He lost on appeal.", sms: "A twelve-year-old with a yardstick and a slide deck. He lost on appeal.", time: 'Tue 3:41 PM',
        fx: { stat: { 'whitney.interest': 1 }, flag: { s5e4Sugar: 'kind' }, log: "Tue Jun 29. Whitney asked if Indiana had produced anything interesting. I told her about Teddy's appeal." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Whitney Blanton', items: [
            { from: 'Whitney Blanton', text: "send him to louisville. we will get him a pony and a lawyer", time: 'Tue 3:44 PM' }
          ] }
        ] },
      { tag: 'Flat', text: "Concrete. It’s hot here too.", sms: "Concrete. It’s hot here too.", time: 'Tue 3:41 PM',
        fx: { flag: { s5e4Sugar: 'flat' }, log: "Tue Jun 29. Whitney asked if Indiana had produced anything interesting. I said concrete." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Whitney Blanton', items: [
            { from: 'Whitney Blanton', text: "be still my heart", time: 'Tue 3:42 PM' }
          ] }
        ] },
      { tag: 'Morning', text: "Leave it till morning. Then answer it.", sms: "Sunrise over a slab in Noblesville. That’s the most interesting thing in the state.", time: 'Wed 6:04 AM',
        fx: { flag: { s5e4Sugar: 'morning' }, log: "Tue Jun 29. Whitney asked if Indiana had produced anything interesting. I answered at six the next morning: sunrise over a slab." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Whitney Blanton', items: [
            { from: 'Whitney Blanton', text: "you waited all night to tell me that. i am keeping it", time: 'Wed 6:09 AM' }
          ] }
        ] }
    ] },
    { t: 'set', fx: { flag: { s5WhitneyText2: true } } },
    { t: 'p', text: "Nothing came after it. That was the last word, and it was hers, and it was a wink across the Ohio and not a plan. Whitney did not make plans by text. She made them in person, with a gold pen, in a leather book, and she had not got the book out. He put the phone in his pocket and went back out onto the slab, where Walt was pointing at a column with his chin." },
    { t: 'card', kind: 'time', text: "THURSDAY, JULY 1" },
    { t: 'p', text: "The radio on Chuy’s cooler played the new Eminem after lunch, the one with Rihanna singing the part in between, “Love the Way You Lie.” Garland listened to all of it from under the column forms with a tie-wire reel whining on his belt, and when it was done he said it was a song about two people who ought to have their keys taken off them. Chuy turned it up anyway, and Beto, two columns over, mouthed every word of the part in between and would have denied it under oath. It was ninety-four at two o’clock by the bank sign on Conner Street, and the water jug on Walt’s tailgate had gone warm as tea, and nobody said anything else about the song, because nobody had the breath." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Lincoln', items: [
      { from: 'Lincoln', text: "INSTALLMENT 5 OF 15. POSTED 7/1, 8:02 AM, FIRST CLASS. ONE THIRD OF THE PRINCIPAL IS NOW RETIRED. I NOTE IT FOR THE MINUTES, WHICH DO NOT EXIST UNTIL AUGUST.", time: 'Thu 8:05 AM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Julie Renner', items: [
      { from: 'Julie Renner', text: "July 1. August is next. Before still stands. J.R.", time: 'Thu 4:12 PM' },
      { from: 'wes', text: "Yes, ma’am. It’s on the calendar.", time: 'Thu 4:20 PM' }
    ] },
    { t: 'p', text: "Lincoln had sent his at five past eight, from wherever Lincoln was this summer, before most people had found their shoes. Julie Renner had waited until four, the end of a day at the casket company, and written it the way she wrote everything, as if it were going in a column. Neither one asked him for anything. Owen’s text from June was still in the phone, unanswered, which was how Julie wanted it until August. She had a column for him. He was in it." },
    { t: 'set', fx: { flag: { s5InstallmentFive: true, s5JulieLine: true } } },
    { t: 'card', kind: 'time', text: "FRIDAY, JULY 2 · 5:15 AM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "140.", time: 'Fri 5:15 AM' },
      { from: 'wes', text: "140.", time: 'Fri 5:16 AM' }
    ] },
    { t: 'p', text: "He was already up. It was still dark in the kitchen, and the coffeemaker was ticking, and the number had come from wherever Sully was keeping his days this summer, at the hour he kept it, from a boy who was awake on purpose. A hundred and forty. Ten more was a Monday." },
    { t: 'p', text: "He came in at four with concrete dust in the creases of his knuckles. The leaf for the dining-room table was leaning against the wall in the front hall, wrapped in its old flannel sheet, which meant company. On the brass tray, squared to its edge, in the mechanical pencil:" },
    { t: 'p', text: "***RECEIVED. L. ZHOU. 5 OF 15. J.R.K. 7/2/10.***" },
    { t: 'p', text: "His father was on call and had written it before he left, standing up, by the look of the capitals. Beside it was the stamped envelope to L. ZHOU, addressed and not sealed, the same as June. Wes put the card back exactly where it had been, squared. A third of it, Lincoln said. Ten to go. Upstairs, somebody was opening the linen closet." },
    { t: 'set', fx: { flag: { s5SullyOneForty: true } } }
  ],
  next: 'line_cooks'
});
