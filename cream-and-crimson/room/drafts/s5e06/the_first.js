// S5E06 the_first — "The First" — TIER-1 for the last beat (call #126). Sun Aug 1, 2010. Carmel. A day told by its telephone (EDT).
// 5:15 AM Sully *170.* (m5; day 170 Sun Aug 1 per ruling 11; 175 = Fri Aug 6, so "five more", not "six": DEVIATION, arithmetic).
// 9 AM Mass: Cole Mahler across the aisle beside his father (the nod). 1:12 PM Julie *August 1. It is August. J.R.* / "Yes, ma'am. Before
//   the twentieth." Then Owen's June text answered at last (*porch is still there. so am i. talk soon.*), which is not the ask.
// The wire: Naveen (Jordan Ave gossip page), Colin (Gary; Madison on the 20th). E5 READ (P19) s5e5ThirdQ (real: kind): the hayfield card against
//   the lamp, one clause per option; Ruth Ann's silence (her turn).
// 6:40 PM the first call from Piper's NEW phone: a car goes by in his ear before she speaks (she plays the memo into it). "Tower's calling
//   Lambda. New tower." Ninety seconds, no race; she hangs up first. s5PiperCalls 5. She does not ask about north.
// 7:30 PM Tack: "Sunday, Catcher." / "Report." Kindergarten in nine days (Kaylee is 5: ledger correction #43). E5 READ (P15)
//   s5e5Kaylee (real: hat) and (P2) s5TackTruth (real: ask): one if-chain each, all options written. The promise is NOT restated by Wes; on P2 'ask' Tack says
//   "In Bloomington" not knowing they are her two words; Wes hears it and says nothing (Tack knows the promise only).
// 9:00 PM Lincoln: installment 6 posted Friday; E5 READ (P7) s5e5Lincoln (real: now): the amended minutes; m6 s5e06m6_minutes (second |
//   stand | dispute) -> s5e6Minutes, lincoln.bond +1 (any; guarded at 30). Wes files next Sunday's festival with notice; no city named.
// 11:40 PM CALL #126: she is in the Saab in her drive with the engine off. "I left a party early last night. I am told it was noticed."
//   m7 s5e06m7_party: GREYED "Why?" (cond false; lockedHint "Rule four.") | pie | here | weather -> s5e6Party. He asks nothing.
//   Forty minutes on Butler's bulldog and the dress code of a field. NEVER: what party, whose, why; Sean; Wes guessing.
// fx: calls.count +1 (-> 126); lincoln.bond +1. Flags: s5e6OneSeventy, s5e6Minutes, s5e6Party, s5PiperCall5, s5TackSunday0801, s5LincolnSunday0801 (renamed: collisions).
PART('the_first', {
  title: "The First",
  location: "Carmel · the Kincaid house, all day",
  time: 'Sun Aug 1, 2010 · 5:15 AM EDT',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "August came in by text, at a quarter past five, before the birds." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "170.", time: 'Sun 5:15 AM' }
    ] },
    { t: 'choice', id: 's5e06m5_170', style: 'phone', app: 'sms', thread: 'SULLY', prompt: "*170.*", time: 'Sun 5:16 AM', options: [
      { tag: 'The number', text: "Send it back.", sms: "170.", time: 'Sun 5:16 AM',
        fx: { flag: { s5e6OneSeventy: 'number' }, log: "Sun Aug 1, 5:16 AM. Sully texted 170. I sent the number back." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
            { from: 'sully', text: "see thats the move. u just say it back. like a bank. go back to sleep carmel", time: 'Sun 5:17 AM' }
          ] }
        ] },
      { tag: 'Ahead', text: "Count him forward.", sms: "five more and youre at a rock show", time: 'Sun 5:16 AM',
        fx: { flag: { s5e6OneSeventy: 'rock' }, log: "Sun Aug 1, 5:16 AM. Sully texted 170. I told him five more and he'd be at a rock show." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
            { from: 'sully', text: "dont make it a countdown. ill get weird. 5 more", time: 'Sun 5:18 AM' }
          ] }
        ] },
      { tag: 'Call', text: "Call him.", noSend: true,
        fx: { flag: { s5e6OneSeventy: 'call' }, log: "Sun Aug 1, 5:16 AM. Sully texted 170. I called him." },
        blocks: [
          { t: 'p', text: "Sully picked up on the first ring and said, “It’s five in the morning, Carmel.”" },
          { t: 'p', text: "“You texted.”" },
          { t: 'p', text: "“I text. That’s the system. You don’t call on a good day. People’ll think something happened.” A truck backed up somewhere behind him, beeping. “Nothing happened. That’s the whole report. A hundred and seventy days of nothing happened.” He sounded pleased with it, the way a man is pleased with a fence. “Go back to sleep.”" }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "9:00 AM · Our Lady of Mount Carmel" },
    { t: 'p', text: "At the nine o’clock Mass Cole Mahler was across the aisle in a navy blazer, beside his father, in the same pew as at Christmas and in June. At the sign of peace they found each other over two rows of strangers. Cole nodded. Wes nodded. It was the same nod as June, no more and no less, and it would do." },
    { t: 'card', kind: 'time', text: "1:12 PM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Julie Renner', items: [
      { from: 'Julie Renner', text: "August 1. It is August. J.R.", time: 'Sun 1:12 PM' },
      { from: 'wes', text: "Yes, ma’am. Before the twentieth.", time: 'Sun 1:14 PM' }
    ] },
    { t: 'p', text: "She had said *before* in the spring and had meant it, and she had said it again in July, and now she did not have to say it at all. He scrolled up one thread to a text that had sat unanswered since the fifth of June, because that was how Julie had wanted it until August, and it was August." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'OWEN RENNER', items: [
      { from: 'owen', text: "your house sent me a letter. there’s a picture of the porch on it. nobody’s on the porch. i assume that’s on purpose.", time: 'Sat Jun 5 11:52 AM' },
      { from: 'wes', text: "porch is still there. so am i. talk soon.", time: 'Sun 1:20 PM' }
    ] },
    { t: 'p', text: "It was not the thing he owed Owen. That was coming, on a day with Julie in it. This was only the porch light, left on." },
    { t: 'p', text: "The afternoon brought in the rest of the wire. Naveen, from wherever Naveen went in summer:" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Naveen', items: [
      { from: 'naveen', text: "jordan ave confidential has had NOTHING on lambda nu since may. which is suspicious. what are you people doing", time: 'Sun 3:02 PM' }
    ] },
    { t: 'p', text: "He wrote back *tying steel* and got *thats exactly what someone hiding something would say* and left it there. Then Colin, from Gary, in full sentences and with the punctuation of a man who had read a great deal of Carr:" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Colin Ambrose', items: [
      { from: 'colin', text: "Madison on the 20th. I am leaving you a pen you already have and a binder you do not want.", time: 'Sun 4:40 PM' }
    ] },
    { t: 'p', text: "The pen was in his shirt pocket. He had signed a letter to LaGrange County with it. That letter’s answer stood on his desk against the lamp, hayfield out, and nothing had come after it, and nothing was owed. The next one was hers." },
    // E5 READ (P19): s5e5ThirdQ (his third question to Ruth Ann). One clause on the card; all three options written. No new letter in any.
    { t: 'if', cond: "f.s5e5ThirdQ === 'slow'", then: [
      { t: 'p', text: "He knew the card by heart by now. *Mine. I walk fast. He has had to learn, and he has.* He was glad, every time, that somebody had." }
    ], else: [
      { t: 'if', cond: "f.s5e5ThirdQ === 'laugh'", then: [
        { t: 'p', text: "He knew the card by heart by now. *When he cannot tell, he asks.* He was glad, every time, that somebody did." }
      ], else: [
        { t: 'p', text: "He knew the card by heart by now: an old woman of the congregation, driven to Goshen on Tuesdays for her dialysis, who had never once thanked the man who drove her, and the man had not noticed. Wes was glad, every time he read it, that the not noticing was the answer." }
      ] }
    ] },
    { t: 'card', kind: 'time', text: "6:40 PM" },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "Doug · incoming call", time: 'Sun 6:40 PM' }
    ] },
    { t: 'p', text: "He answered on the back step, and before anybody said a word a car went by in his ear: the whole of it, the rise and the tearing middle and the drop, off a Speedway curb two days old." },
    { t: 'p', text: "“Tower’s calling Lambda,” said Piper. “New tower.”" },
    { t: 'p', text: "“Lambda’s here.”" },
    { t: 'p', text: "“That was the first call off it. I wanted the first call to be a real one, and there’s no race, so you get a car.” A glider creaked. “Nothing ran. Edmonton’s done, Mid-Ohio’s next Sunday, and my dad’s in the shop with the Mid-Ohio car, talking to it. Nana Lou says the Fair butter cow’s going to be a disappointment. She says that every year. She’s been right four times.” He could hear her deciding something. “The phone’s good. I hate that it’s good. That’s the bulletin.”" },
    { t: 'p', text: "“It sounded good.”" },
    { t: 'p', text: "“It sounded like a car. Okay. Tower’s clear.”" },
    { t: 'p', text: "She was gone before he could say anything else. Ninety seconds; he looked. She had not asked where he would be on Friday. She knew it was north, and north was a place, and she had filed it." },
    { t: 'set', fx: { flag: { s5PiperCall5: true } } },
    { t: 'card', kind: 'time', text: "7:30 PM" },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Tack', items: [
      { from: 'Tack', text: "Tack · incoming call", time: 'Sun 7:30 PM' }
    ] },
    { t: 'p', text: "“Sunday, Catcher.”" },
    { t: 'p', text: "“Sunday.”" },
    { t: 'p', text: "“Report.”" },
    { t: 'p', text: "“Talked an hour on Tuesday about a fig tree. Thursday was ordinary. Nothing else to put in it.”" },
    { t: 'p', text: "There was a television on behind Tack, a ball game with the sound low, and a screen door. “School’s a week from Tuesday,” Tack said. “Kindergarten. I got the supply list on the icebox. Glue sticks. Twelve. Who needs twelve glue sticks.”" },
    // E5 READ (P15): s5e5Kaylee (what Wes brought her; REAL = hat: the kid's yellow hard hat, KAYLEE in Walt's white paint pen; Tack:
    //   "He letters good."). Tack's Kaylee item and Wes's answer; one if-chain; all three options written. Kaylee is FIVE.
    { t: 'if', cond: "f.s5e5Kaylee === 'chalk'", then: [
      { t: 'p', text: "“She chalked the stairs. Top to bottom, every one a color. Landlord come up ’em this mornin’ and stopped on every step like a man at a museum. Didn’t say nothin’. I think he liked it.”" },
      { t: 'p', text: "“Tell her it’s a good staircase.”" },
      { t: 'p', text: "“I told her. She said she knows.”" }
    ], else: [
      { t: 'if', cond: "f.s5e5Kaylee === 'hat'", then: [
        { t: 'p', text: "“She’s wore that hat to the day-care pickup every day for three weeks. Whole line of cars. Woman at the window asked was she on a crew. Kaylee said she was the foreman.” Something creaked; Tack had leaned back. “Now she wants it for the first day of school. I told her they got rules about hats in a school. She said Walt lettered it, so it’s official.”" },
        { t: 'p', text: "“Tell her Walt would back her.”" },
        { t: 'p', text: "“I told her that already. She said she knows.”" }
      ], else: [
        { t: 'p', text: "“That dozer went to day care in her backpack. Come home with a wheel gone. She says it’s a three-wheel dozer now, and they make ’em that way on purpose, for hills.”" },
        { t: 'p', text: "“Tell her it’ll still push.”" },
        { t: 'p', text: "“I told her. She said she knows.”" }
      ] }
    ] },
    // E5 READ (P2): s5TackTruth (what Wes did with the porch truth). Tack's one line; the promise is not restated by Wes in any.
    { t: 'if', cond: "f.s5TackTruth === 'carry'", then: [
      { t: 'p', text: "A pause, the length of a pitch. “Still standin’ next to it?”" },
      { t: 'p', text: "“Carrying some.”" },
      { t: 'p', text: "“Some’ll do till school.”" }
    ], else: [
      { t: 'if', cond: "f.s5TackTruth === 'quiet'", then: [
        { t: 'p', text: "Then Tack said nothing at all for a while, and Wes said nothing back." },
        { t: 'p', text: "“That’s a different quiet than last time,” Tack said. “All right.”" }
      ], else: [
        { t: 'p', text: "A pause, the length of a pitch. “You pick your small one yet? Don’t tell me. Tell her. In Bloomington.”" },
        { t: 'p', text: "They were her two words. Tack did not know that; Wes had kept them. He heard them come down the line from Tennessee in a voice that had never heard her say them, and he sat very still on the step and let them go by." }
      ] }
    ] },
    { t: 'p', text: "“Sunday, Catcher.” Tack hung up." },
    { t: 'set', fx: { flag: { s5TackSunday0801: true } } },
    { t: 'card', kind: 'time', text: "9:00 PM" },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Lincoln', items: [
      { from: 'Lincoln', text: "Lincoln · incoming call", time: 'Sun 9:00 PM' }
    ] },
    { t: 'p', text: "“Kincaid. It is nine. Installment six was posted Friday. The first fell on a Sunday, and I do not trust Sundays with mail. Your father’s envelope will read *six of fifteen* and contain forty dollars and no sentiment.” Paper moved. “It is August. There are minutes again. I move to amend the minutes of the twenty-fifth of July.”" },
    // E5 READ (P7): s5e5Lincoln (how Wes answered the missed call). The amendment Lincoln reads; all three options written.
    { t: 'if', cond: "f.s5e5Lincoln === 'text'", then: [
      { t: 'p', text: "“As follows. *Your text was received. It is not a cure. It is a receipt. I have stapled it.*”" }
    ], else: [
      { t: 'if', cond: "f.s5e5Lincoln === 'monday'", then: [
        { t: 'p', text: "“As follows. *You answered on a Monday. Sunday’s minutes do not know that, and I have not told them.* I am now telling them.”" }
      ], else: [
        { t: 'p', text: "“As follows. *The absence was cured within the hour. The minutes show both, in that order.*”" }
      ] }
    ] },
    { t: 'choice', id: 's5e06m6_minutes', style: 'dialogue', prompt: "*Lincoln moves to amend the minutes.*", options: [
      { tag: 'Second', text: "“Seconded.”",
        fx: { flag: { s5e6Minutes: 'second' }, log: "Sun Aug 1, 9 PM. Lincoln moved to amend the minutes of my missed Sunday. I seconded." },
        blocks: [
          { t: 'p', text: "“Seconded.”" },
          { t: 'p', text: "“The amendment carries, one to nothing, the chair abstaining out of vanity.” He sounded pleased. He did not often let it show, and he let a little of it show now." }
        ] },
      { tag: 'Own it', text: "“Let it stand. I missed it.”",
        fx: { flag: { s5e6Minutes: 'stand' }, log: "Sun Aug 1, 9 PM. Lincoln moved to amend the minutes of my missed Sunday. I told him to let it stand; I missed it." },
        blocks: [
          { t: 'p', text: "“Let it stand. I missed it.”" },
          { t: 'p', text: "A silence while Lincoln considered being refused a kindness. “The member declines his own amendment. That is irregular, and creditable, and I shall enter both.”" }
        ] },
      { tag: 'Joke', text: "“I dispute the denominator.”",
        fx: { flag: { s5e6Minutes: 'dispute' }, log: "Sun Aug 1, 9 PM. Lincoln moved to amend the minutes. I gave him his own line back: I dispute the denominator." },
        blocks: [
          { t: 'p', text: "“I dispute the denominator.”" },
          { t: 'p', text: "“That is my line.”" },
          { t: 'p', text: "“I know.”" },
          { t: 'p', text: "“It is a good line. You have used it without standing, and in the wrong motion.” A pause. “The amendment carries. The chair is amused, which is not a minute.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['lincoln.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'lincoln.bond': 1 } } } ] },
    { t: 'p', text: "“Next Sunday,” Wes said, “I’m at a festival. Nine o’clock’s going to be loud.”" },
    { t: 'p', text: "“Then you have filed a festival, with notice, a week ahead. I shall ring at nine regardless. Loud is not absent.” He did not ask what festival. He never asked for anything he would not use. “Drive with both hands.”" },
    { t: 'set', fx: { flag: { s5LincolnSunday0801: true } } },
    { t: 'card', kind: 'time', text: "11:40 PM · the back step" },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Sun 11:40 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Hey.”" },
    { t: 'p', text: "She was somewhere small and quiet. He heard leather creak, and no engine. “I am in my car,” said Caroline, “in my own drive, with the engine off, because the house has every light on in it and I am not ready to be in it yet.” A breath. “I left a party early last night. I am told it was noticed.”" },
    { t: 'p', text: "That was all she gave him. It lay on the line between them, set down very straight, the way she squared things on a desk." },
    { t: 'choice', id: 's5e06m7_party', style: 'dialogue', prompt: "*“I left a party early last night. I am told it was noticed.”*", options: [
      { tag: 'Ask', text: "“Why?”", cond: "false", lockedHint: "Rule four." },
      { tag: 'Joke', text: "“Was there pie?”",
        fx: { flag: { s5e6Party: 'pie' }, log: "Sun Aug 1, call #126. She said she'd left a party early and it was noticed. I asked if there was pie." },
        blocks: [
          { t: 'p', text: "“Was there pie?”" },
          { t: 'p', text: "Something in her let go; he heard it in the leather. “There was a tart. It was French, and it knew it, and nobody could get a fork into it without an incident. Your mother would have sent it back to the kitchen with a note.”" }
        ] },
      { tag: 'Steady', text: "“I’m here till you hang up.”",
        fx: { flag: { s5e6Party: 'here' }, log: "Sun Aug 1, call #126. She said she'd left a party early and it was noticed. I told her I was there till she hung up." },
        blocks: [
          { t: 'p', text: "“I’m here till you hang up.”" },
          { t: 'p', text: "“That may be a while,” said Caroline. “I warn you. The car is comfortable and the house is lit like a liner.” She did not hang up." }
        ] },
      { tag: 'Weather', text: "Give her Carmel’s weather. Slowly.",
        fx: { flag: { s5e6Party: 'weather' }, log: "Sun Aug 1, call #126. She said she'd left a party early and it was noticed. I gave her Carmel's weather, slowly." },
        blocks: [
          { t: 'p', text: "“It’s still eighty out here,” he said. “No wind. The Hendersons’ sprinkler’s on a timer and it just quit. There’s a moth on the porch light that’s been working the same corner for an hour. Somebody two streets over is grilling at midnight, which is a crime.”" },
          { t: 'p', text: "She listened to all of it. When he stopped she said, “Go on,” and he went on: the cicadas, the dew coming down on the Accord, the dog that barked at the paper. She did not interrupt. It was, he thought, the longest he had ever talked to her without being corrected." }
        ] }
    ] },
    { t: 'p', text: "She gave him nothing else about the party, and he asked for nothing else, and they stayed on the line for forty minutes. He told her about Butler: a folder on the counter with a bulldog on it, and Nora’s verdict, which was that it was nice and it was twenty minutes from Mom. Caroline took that very seriously. “That is the whole case,” she said, “for and against. Your sister should be a judge.” Then she reported that she had consulted Kasia about what a person wore to a field, and that Kasia had said *shorts,* and that this was a position and not an answer." },
    { t: 'p', text: "At twenty past twelve he heard her open the car door, and the night of another state come in, and a gravel drive under a shoe." },
    { t: 'p', text: "“I am going in,” she said. “The lights are still on. That is their business. Good night, Kincaid.”" },
    { t: 'p', text: "“Night.”" }
  ],
  next: 'three_thirty'
});
