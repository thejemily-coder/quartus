// S3E06 monday_floor — "Forty-Two". Group E (Opus). heat 0.
// Mon Feb 8, 4:50 AM and after. In by the front door at ten to five to change for lifting (he slept at Teter; teter_jersey).
// "Forty-two." through the wall. e6m7_number (phone, hannah, 5:20 AM): numFeb8 '44' | '31' | '17'. Never six. Each reply ends "monday."
// No second text from either. The lounge in mourning; Pam's foil plate (FOR THE FLOOR. FROM A MOM.); Lincoln's ledger line.
// One retro sentence for call #29 (12:10, the east stair; presidents; sandpaper), no direct speech. calls.count +1 -> 29.
// No Dani. No Immy. Juice says nothing of a room or a stair. No player named but Peyton Manning; no snow figure.
PART('monday_floor', {
  title: "Forty-Two",
  location: "Briscoe Quad · 4 North",
  time: 'Mon Feb 8, 2010 · 4:50 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "4:50 AM" },
    { t: 'p', text: "He came in by the front door at ten to five with a foil plate off the back seat of the Accord and his good shirt over his arm. He had left Teter in the dark, down the ladder in his socks. She had not woken. He had stood at the foot of the ladder a moment anyway. It had been on him since the pew that he was the first person she had ever chosen like this, and it was still on him at the ladder, and it did not feel heavy. It felt like a thing to carry properly." },
    { t: 'p', text: "The lounge was dark except for the television, selling knives to nobody. A Colts flag hung at half-staff from a hockey stick wedged in the radiator. Two jerseys were asleep on the couch where the game had left them, one face-down with an arm on the floor, one upright with his hands folded on his stomach like a man at his own wake. Wes put the plate on the table between them. There was a Post-it on the foil in Kelsey’s hand, the capitals pressed hard enough to come through on the back." },
    { t: 'beat', text: "*FOR THE FLOOR. FROM A MOM.*" },
    { t: 'p', text: "He changed in the room with the light off. Isaiah’s bed was already empty. At a quarter past, through the wall, flat and to the point:" },
    { t: 'p', text: "“Forty-two.”" },
    { t: 'p', text: "“Forty-two,” Wes said, lacing a shoe. The wall did not thank him. The wall had had a hard night too." },
    { t: 'p', text: "Then the other thread. Last week’s was still the last thing in it: *one. finally an honest number. monday.*" },
    { t: 'choice', id: 'e6m7_number', style: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', time: 'Mon 5:20 AM', prompt: "*One number. It is Monday. The whole state is in mourning.*", options: [
      { tag: 'The game', text: "“44”", sms: "44",
        fx: { flag: { numFeb8: '44' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "44. roman numerals don't count. sorry about your team. monday.", time: 'Mon 5:24 AM' }
          ] }
        ] },
      { tag: 'The score', text: "“31”", sms: "31",
        fx: { flag: { numFeb8: '31' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "31. that's the other guys' number. who hurt you. monday.", time: 'Mon 5:24 AM' }
          ] }
        ] },
      { tag: 'Honest', text: "“17”", sms: "17",
        fx: { flag: { numFeb8: '17' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "17. ouch. that one's just honest. monday.", time: 'Mon 5:24 AM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "She would be at a corner by Forest with the phone going into its sleeve. Nothing else came. Nothing else was supposed to." },
    { t: 'card', kind: 'time', text: "6:50 AM" },
    { t: 'p', text: "When he came back up from the SRSC the floor had found the plate." },
    { t: 'p', text: "The wake had refreshments now. The upright jersey was eating ham without asking whose it was. Naveen sat cross-legged in the armchair with the MacBook, reading out what the internet thought of the onside kick, most of it in capitals. “This one says it was the bravest call in the history of the sport. This one is a man typing *WHY* forty times. I find him the most persuasive.”" },
    { t: 'p', text: "Juice was by the window in his Zeta pin with a cup of coffee he was holding rather than drinking. “It’s not that we lost,” he said, to Indianapolis, generally. “It’s that we were fourteen and oh. We had it. We had the whole thing. And we rested people.” He drank, at last. “There’s a lesson in that. I don’t want it.”" },
    { t: 'p', text: "The plate went round the couch like a collection basket. Somebody said the potatoes were illegal." },
    { t: 'p', text: "Lincoln came in already dressed, with the floor ledger, a composition book begun for the rice cookers that now recorded everything the floor owned, lent or was given. He looked at the plate. He wrote." },
    { t: 'p', text: "“Donor: Arnett, P.,” he said, aloud, as he wrote it. “Condition on receipt: excellent.” He looked round the couch at the condition now. He did not write that down." },
    { t: 'p', text: "It was empty by seven. Someone washed the plate in the bathroom sink and dried it on a T-shirt and put it on Wes’s desk with the Post-it stuck back on, crooked, so it would go home." },
    { t: 'p', text: "That night’s call, the twenty-ninth, came at ten past twelve from the east stair and was four minutes long: presidents, and the desk’s considered opinion of sandpaper, which was low." },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, log: "Mon Feb 8. A number sent. Forty-two." } }
  ],
  next: 'reid_owen'
});
