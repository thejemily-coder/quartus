// S3E06 cold_open — "The White One". Group E (Opus). heat 0. No meter moves.
// Sun Feb 7, 7:55-8:50 AM. Sully's count is the title's second meaning: "Forty-one." through the wall (he is on four; canon "Forty." Sat night).
// Lincoln's iron since August and his doctrine; he irons the back himself. Lincoln is not a brother and says nothing about the house.
// Isaiah: "Church." "Church." "Whose." "Hers." "Tuck it."
// e6m1_iron (phone, KELSEY (SCOREBOARD), 8:12): ironReply 'both' | 'photo'. Her reply on each road.
// The desk paragraph: one clause, a thing he looks forward to. The user's note (her first time ever) lands in arnett_pew, not here.
// No weather amount. Nobody on the floor is told where Friday was. Ends with the Accord starting; arnett_pew opens at Teter at nine.
PART('cold_open', {
  title: "The White One",
  location: "Briscoe Quad · 4N-12, then the lot",
  time: 'Sun Feb 7, 2010 · 7:55 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "7:55 AM" },
    { t: 'p', text: "Through the wall, before anything, in a voice like a man reading the weather off a card:" },
    { t: 'p', text: "“Forty-one.”" },
    { t: 'p', text: "He had sent it back once already, at a quarter past five, from under the pillow. Since Saturday Sully had been saying it out loud as well, as though the number had got too big for a text." },
    { t: 'p', text: "“Forty-one,” Wes said to the wall." },
    { t: 'p', text: "“Thank you,” said the wall, and a door shut." },
    { t: 'p', text: "The white oxford lay on the desk on a bath towel, arms folded across its chest like a man in state. It had been in the bottom of his bag since Christmas and had creases that knew things. He stood over it in his good pants, and there was no iron, and there had never been an iron." },
    { t: 'p', text: "Lincoln had one." },
    { t: 'p', text: "He came through the door without knocking, holding it by the handle with the cord wrapped round it eleven times, flat. He had bought it in August off a list headed AMERICAN DORM, and it had sat on his shelf in its box for five months, waiting for somebody on four to need it." },
    { t: 'p', text: "“You can do it,” Lincoln said, before Wes could say so. “You cannot do it correctly.” He plugged it in and turned the dial without looking. “The collar first. The collar is done from the points in. This is not a matter of taste.”" },
    { t: 'p', text: "“Who says?”" },
    { t: 'p', text: "“I was taught. It is a long story and it is about a collar.” He touched the plate with a wet finger, and it hissed, and he nodded at it. “Then the yoke, the cuffs, the sleeves, the back. The fronts last. The fronts are what she sees.”" },
    { t: 'p', text: "Wes did the collar from the points in, and the yoke, and a sleeve, badly, while Lincoln watched with his face held neutral at some cost. When Wes turned the shirt over, Lincoln took the iron out of his hand." },
    { t: 'p', text: "“No,” he said. “I am sorry. I cannot watch this part. It is like watching a man park.”" },
    { t: 'p', text: "He did the back himself, in long strokes from the yoke to the tail, turning the shirt by its shoulders as though it were asleep. Wes was allowed to hold the cord." },
    { t: 'p', text: "Isaiah came to the doorway with a bowl of cereal and a spoon standing up in it. He looked at Lincoln ironing. He looked at Wes holding the cord." },
    { t: 'p', text: "“Church,” Isaiah said." },
    { t: 'p', text: "“Church.”" },
    { t: 'p', text: "“Whose.”" },
    { t: 'p', text: "“Hers.”" },
    { t: 'p', text: "Isaiah ate a spoonful and considered the shirt. He had sat beside a deacon every Sunday of his life, in collars his mother pressed on Saturday night. His face said he had opinions about shirts and was choosing one." },
    { t: 'p', text: "“Tuck it,” he said, and went back down the hall." },
    { t: 'card', kind: 'time', text: "8:12 AM" },
    { t: 'p', text: "The phone lit on the bed." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
      { from: 'kelsey', text: "IRON IT. the back too. mamaw checks backs", time: 'Sun 8:12 AM' }
    ] },
    { t: 'p', text: "The back was finished. Lincoln was on the fronts, with his tongue in the corner of his mouth." },
    { t: 'choice', id: 'e6m1_iron', style: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', time: 'Sun 8:13 AM', prompt: "*She has a mamaw. The mamaw checks backs. The back is done.*", options: [
      { tag: 'Report', text: "“ironed. both sides.”", sms: "ironed. both sides.",
        fx: { flag: { ironReply: 'both' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
            { from: 'kelsey', text: "who ARE you", time: 'Sun 8:14 AM' }
          ] },
          { t: 'p', text: "He did not tell her who had done the back. Lincoln, reading over his arm without shame, said that was correct; a man does not report his staff." }
        ] },
      { tag: 'Evidence', text: "Send a photo of the shirt on the towel.", sms: "[Picture message]",
        fx: { flag: { ironReply: 'photo' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
            { from: 'kelsey', text: "is that a TOWEL. bud. ok. it counts", time: 'Sun 8:15 AM' }
          ] },
          { t: 'p', text: "Lincoln, reading over his arm without shame, said that the towel was a correct surface in an emergency and that he would like that entered somewhere." }
        ] }
    ] },
    { t: 'p', text: "Lincoln wound the cord eleven times and left before he could be thanked. From the hall he said, “Tuck it,” in an Isaiah that was not bad." },
    { t: 'p', text: "The shirt was still warm across the shoulders. He tucked it. He did his cuffs at the window, the watch back on over the left one, and found that he was going over a paragraph." },
    { t: 'p', text: "He had had its first sentence since midnight, on the step, for a desk that had never had a Franklin dateline and would like one. He moved a word in it now, with a cuff half done. He did not know yet what would go in it. He was looking forward to finding out, the way he was looking forward to all of it: the church, the mother, the town, and a game at which he had been told to say Peyton and nod." },
    { t: 'card', kind: 'location', text: "The Briscoe lot · 8:50 AM" },
    { t: 'p', text: "The snow had a crust on it. It took his weight for a step and then let him through with a sound like somebody biting toast. The Accord wore a white lid. He cleared the windshield with his sleeve, then remembered the shirt and checked the cuff. It had held." },
    { t: 'p', text: "He got in and turned the key. The Accord was eleven years old and it was February, and it took the question seriously, the way it took every question. Then it started." },
    { t: 'set', fx: { log: "Sun Feb 7. Ironed. Both sides. Forty-one." } }
  ],
  next: 'arnett_pew'
});
