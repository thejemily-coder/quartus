// S6E02 a_day_not_a_promise — "A Day, Not a Promise" — standard (DECISIONS S6E02-8: Dani's Sunday). Group D. sc 4, target 1,600, cap 1,700.
// Sun Sep 5, 2010, 10:40 AM to about 12:30 PM, and a call at 4:02 PM. North Jordan (the blue box); the Briscoe center desk; Wes's room.
// Scene order (S6E02-9): next is her_own_room (moved to Sunday night, Sep 5), which then leads to the_tally.
// b1 [S] the postcard at the blue box: EXTERIOR ONLY, <=120 words, no interior, nobody remarks; sets s6PostcardSeen.
// b2 E1 READ P7 (s6e1Dani this | coffee | name): how the Sunday got fixed; one if-chain; the scene is otherwise identical.
// b3 easy from the first line: the third floor, the box fan; the desk (eleven clerks, two can spell); "I owned a hot plate."
// b4 ★ the one rib: E1 READ P8 (s6Defense name | again) + P9 (s6TwistName full | first | last) in ONE if-chain (all six combinations written);
//    then "And then a Pi Theta. Busy Thursday, Carmel." m3 s6e02m3_rib (take | duck | ask) -> s6e2Rib; sets s6DaniHeard. She does not come back to it.
//    She never says the two words; the page does not remark on it.
// b5 her own fall: mock trial re-auditions Tuesday; "Lawyers ask. Witnesses *know.*"; "too good"; Pop's Sundays (Warsaw, the room over the bait shop;
//    home to Nonna's table every Sunday since July; nobody has said why; she is watching, not asking); Trevor and *elevator*.
// b6 ★ "Sunday's a day, Carmel, not a promise." c2 s6e02c2_dani (real | april | books) -> s6DaniSunday. dani.bond +1 any (<30); dani.trust +1 on april (<30).
// b7 Isaiah's shoe box gone ("He came. I told you he'd smell 'em."); she walks him to the door; no hug; "Go do your homework..."
// b8 4:02 PM Tack (<=140 words): "Watch check." / "On."; Titans open next Sunday; Clarksville, no rain in three weeks; Tack asks nothing (E3 owns "You ask her yet?").
// NEVER: a hookup or the offer of one; Caroline named by Dani; any kiss told; "backup boyfriend" aloud; Kelsey quoted; Piper; the postcard explained.
PART('a_day_not_a_promise', {
  title: "A Day, Not a Promise",
  location: "Bloomington · North Jordan; the Briscoe center desk",
  time: 'Sun Sep 5, 2010 · 10:40 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Sunday the fifth came up bright and empty. Half of Jordan was still at somebody’s lake. At twenty to eleven he was walking down toward Briscoe, and half a block ahead of him, at the blue box on the corner, a girl in a navy cardigan was mailing a card. She pulled the flap down, let the card go, and pulled the flap again to be sure. Then she turned, saw him, and waited for him there, the way a neighbour waits." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "She put her arm through his for twenty yards of Jordan, in broad daylight, and took it back at the corner, and turned off toward Ernie Pyle. He did not ask what she had mailed." },
    { t: 'set', fx: { flag: { s6PostcardSeen: true } } },
    // E1 READ (P7: s6e1Dani — how the Sunday got fixed)
    { t: 'if', cond: "f.s6e1Dani === 'coffee'", then: [
      { t: 'p', text: "He had the time from her on Saturday afternoon, in a text that had cost her a dime and that she had clearly composed to be worth one." },
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
        { from: 'dani', text: "tomorrow. 11. desk. this is the coffee. the sunday is separate.", time: 'Sat 3:12 PM' }
      ] },
      { t: 'p', text: "He was on time." }
    ], else: [
      { t: 'if', cond: "f.s6e1Dani === 'name'", then: [
        { t: 'p', text: "He had the time from her on Saturday afternoon, by text, in the voice of a woman reading out a verdict." },
        { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
          { from: 'dani', text: "naming it. tomorrow. 11. desk.", time: 'Sat 3:12 PM' }
        ] },
        { t: 'p', text: "He was on time." }
      ], else: [
        { t: 'p', text: "He was on time. Six days ago she had written *Fifth* on the back of a clipboard and said *Don’t be late, Kincaid* over the head of a freshman, and he had understood that it was not a figure of speech." }
      ] }
    ] },
    { t: 'p', text: "The Briscoe lobby on the Sunday of Labor Day weekend was a lobby nobody was using. The carpet had been shampooed again. The mail slots were full of nothing. A boy in a towel came out of the elevator, saw the desk, thought better of it, and went back up." },
    { t: 'p', text: "Dani Castellano was behind the center desk in the desk-staff polo, buttoned to the neck, with the lanyard she had always worn and a second one over it, newer, that said *DESK LEAD* in white on red. There were two coffees on the counter from the C-store, with the lids on. She pushed one an inch toward him without looking at it, the way she pushed the binder at everybody." },
    { t: 'p', text: "“You’re on time,” she said. “Sit. That stool’s for staff. Today you’re staff. Don’t touch nothin’.”" },
    { t: 'p', text: "He came round the end of the counter and sat. It was a different view from that side. You could see the whole lobby and the front doors and the bank of mailboxes, and you could see who was coming before they knew they were being seen. He understood several things about the last year all at once." },
    { t: 'p', text: "“So,” Dani said. “The house. You got air on three?”" },
    { t: 'p', text: "“A box fan.”" },
    { t: 'p', text: "“That ain’t air. That’s a opinion about air.” She took the lid off her own coffee and blew across it. “Front or back?”" },
    { t: 'p', text: "“Front.”" },
    { t: 'p', text: "“Look at you. Front.” She said it as if he had been made a bishop. “How’s Sullivan.”" },
    { t: 'p', text: "“Two hundred and five.”" },
    { t: 'p', text: "She stopped with the cup halfway up. Then she put it down and drew a short line on the edge of the blotter with the red pen, the way she had once marked a column that footed, and said nothing about it at all, which was the most Dani thing he had seen her do in a year." },
    { t: 'p', text: "He asked about the desk. She had eleven clerks. Two of them could spell. Ms. Okafor had given her the lanyard in August, and a ring of keys, and a speech about consistency, and had then gone home for the holiday weekend and left the building in her hands." },
    { t: 'p', text: "“And it’s mine now,” Dani said. “The rules. I gotta *enforce* ’em. I wrote up a guy Thursday for a hot plate. Nice kid. Ramen. I *owned* a hot plate, Carmel. Freshman year. I kept it in a boot. I’m writin’ this kid up and I felt like a cop.”" },
    { t: 'p', text: "“Did you take it?”" },
    { t: 'p', text: "“It’s in the back office. It’s evidence.” She drank. “I’m gonna give it back in May. I’m not a monster.”" },
    { t: 'p', text: "A girl came down with a laundry bag and asked whether the machines on two took quarters or the card, and Dani told her the card, and which machine ate the card, and how to get it back from the one that ate it, all without turning her head. The girl went. Dani put her cup down." },
    { t: 'p', text: "“So I heard,” she said." },
    { t: 'p', text: "He waited." },
    { t: 'p', text: "“Everything comes to the desk, Carmel. Not right away. It comes down the stairs on a Tuesday in a towel. I heard you went round a pong table Thursday in front of half the row.”" },
    // E1 READ (P8: s6Defense; P9: s6TwistName — the version Dani was given; one block, every combination written)
    { t: 'if', cond: "f.s6Defense === 'again'", then: [
      { t: 'if', cond: "f.s6TwistName === 'first'", then: [
        { t: 'p', text: "“‘Say it to me. Not to the table.’ At a *pong* table, Carmel.” She shook her head slowly. “And then ‘Reid is my friend.’ Just Reid. First name. Like you were his emergency contact.”" }
      ], else: [
        { t: 'if', cond: "f.s6TwistName === 'last'", then: [
          { t: 'p', text: "“‘Say it to me. Not to the table.’ At a *pong* table, Carmel.” She shook her head slowly. “And then ‘Halloran’s my friend.’ Last name. Like you two were in a war.”" }
        ], else: [
          { t: 'p', text: "“‘Say it to me. Not to the table.’ At a *pong* table, Carmel.” She shook her head slowly. “And then ‘Reid Halloran is my friend.’ His whole name. Like you were swearing him in.”" }
        ] }
      ] }
    ], else: [
      { t: 'if', cond: "f.s6TwistName === 'first'", then: [
        { t: 'p', text: "“‘Say her name right.’ Like you were takin’ attendance.” She shook her head slowly. “And then ‘Reid is my friend.’ Just Reid. First name. Like you were his emergency contact.”" }
      ], else: [
        { t: 'if', cond: "f.s6TwistName === 'last'", then: [
          { t: 'p', text: "“‘Say her name right.’ Like you were takin’ attendance.” She shook her head slowly. “And then ‘Halloran’s my friend.’ Last name. Like you two were in a war.”" }
        ], else: [
          { t: 'p', text: "“‘Say her name right.’ Like you were takin’ attendance.” She shook her head slowly. “And then ‘Reid Halloran is my friend.’ His whole name. Like you were swearing him in.”" }
        ] }
      ] }
    ] },
    { t: 'p', text: "She picked the red pen up and put it down again a quarter inch to the left." },
    { t: 'p', text: "“And then a Pi Theta. Busy Thursday, Carmel.”" },
    { t: 'choice', id: 's6e02m3_rib', style: 'dialogue', prompt: "“Busy Thursday, Carmel.”", options: [
      { tag: 'Take it', text: "“Yeah. It was.”",
        fx: { flag: { s6e2Rib: 'take', s6DaniHeard: true }, log: "Sun Sep 5, the Briscoe desk. Dani had heard about Thursday. I said yeah, it was." },
        blocks: [
          { t: 'p', text: "“Yeah,” he said. “It was.”" },
          { t: 'p', text: "Dani looked at him for about as long as it took to check a guest’s face against the guest’s ID. “Okay,” she said. “That’s a real answer. I’ll allow it.”" }
        ] },
      { tag: 'Duck', text: "“I’m told I was magnificent.”",
        fx: { flag: { s6e2Rib: 'duck', s6DaniHeard: true }, log: "Sun Sep 5, the Briscoe desk. Dani had heard about Thursday. I told her I was told I was magnificent." },
        blocks: [
          { t: 'p', text: "“I’m told I was magnificent.”" },
          { t: 'p', text: "“You’re told.” She pointed the red pen at him. “Hearsay, Carmel. Inadmissible. Strike it. Jury will disregard the magnificent.”" }
        ] },
      { tag: 'Ask', text: "“Who told you?”",
        fx: { flag: { s6e2Rib: 'ask', s6DaniHeard: true }, log: "Sun Sep 5, the Briscoe desk. Dani had heard about Thursday. I asked her who told her." },
        blocks: [
          { t: 'p', text: "“Who told you?”" },
          { t: 'p', text: "“A freshman on four whose sister’s a Beta O little sis.” She said it like a chain of custody. “It took thirty-six hours to get to me. I’ve had slower.”" }
        ] }
    ] },
    { t: 'p', text: "That was all of it. She did not come back to it, then or later. She turned the coffee cup a half turn on the counter and started on her own week instead, which was what she had wanted to talk about since he walked in, and which was better." },
    { t: 'p', text: "Mock trial was Tuesday. “And yes I’m *on* the team, before you say it. Everybody re-auditions. It’s how they cast. You could be Outstanding Witness at Regionals and come in Tuesday and they hand you a bailiff.” She did not want an attorney part. Everybody wanted the attorney parts. She wanted a witness." },
    { t: 'p', text: "“Lawyers ask,” she said. “Witnesses *know.* You ever watch a jury when a good witness sits down? They lean. They don’t lean for a lawyer. A lawyer’s a guy in a suit who wants somethin’. A witness was *there.*”" },
    { t: 'p', text: "Last spring the coach had told her she was too good. He had meant it as a note. The judges had believed her over the facts in the packet, twice, and lost the other side a round they ought to have won." },
    { t: 'p', text: "“Which is a *problem,*” Dani said, with deep satisfaction. “I’m a problem. I’m gonna be a problem Tuesday at seven.”" },
    { t: 'p', text: "Her father was still doing his Sundays. That had been the thing all summer. Pop worked second shift up in Warsaw and slept in the room over the bait shop, and Sundays used to be the day he slept, with the minnow tanks humming under the floor. Now every Sunday since July he drove down to the Region after his Saturday shift, slept four hours on the couch and went to Nonna’s in a shirt with buttons, and ate the braciole, and told Sophia her hair looked nice." },
    { t: 'p', text: "“Nobody’s said why,” Dani said. “Ma’s not sayin’. I quit askin’ out loud. I’m doin’ it the other way now.” She tapped the counter with one finger. “I’m watchin’. Witness.”" },
    { t: 'p', text: "Trevor was back on weekends. Trevor had made a sign on Friday for the elevator. *ELEVATOR* had two *L*s in it now and one of them was in the wrong place. Dani had left it up. “It’s a historical document,” she said. “People are gonna study it.”" },
    { t: 'p', text: "The coffee was gone. The lobby clock said ten past twelve. He sat on the staff stool in the dead building and found that he had not looked at it once until then." },
    { t: 'p', text: "“So that’s the Sunday,” he said. “The one I owed you.”" },
    { t: 'p', text: "Dani turned her head and gave him a look he had been getting across counters for a year." },
    { t: 'p', text: "“Sunday’s a day, Carmel,” she said. “Not a promise.”" },
    { t: 'choice', id: 's6e02c2_dani', style: 'dialogue', prompt: "“Sunday’s a day, Carmel, not a promise.” What he owes her, said.", options: [
      { tag: 'Still owed', text: "“This is a coffee. I still owe you a real one.”",
        fx: { flag: { s6DaniSunday: 'real' }, log: "Sun Sep 5. Coffee with Dani at the Briscoe desk. I told her I still owe her a real Sunday." },
        blocks: [
          { t: 'p', text: "“This is a coffee,” he said. “I still owe you a real one.”" },
          { t: 'p', text: "“Then it stays owed.” She capped the red pen. “I like you owin’ me. It’s the only thing of yours I ever got to keep.”" },
          { t: 'p', text: "She said it to the binder, lightly, and he let it go by lightly, because that was how she had thrown it." }
        ] },
      { tag: 'April', text: "“You sat with Kelsey in April when I’d earned nobody. I owe you for that, not for a Sunday.”",
        fx: { flag: { s6DaniSunday: 'april' }, log: "Sun Sep 5. Coffee with Dani at the Briscoe desk. I told her what I owe her is for April, for sitting with Kelsey, not for a Sunday." },
        blocks: [
          { t: 'p', text: "“You sat with Kelsey in April,” he said, “when I’d earned nobody. That’s what I owe you for. Not a Sunday.”" },
          { t: 'p', text: "Dani looked at the clipboard for a second. She did not write anything on it." },
          { t: 'p', text: "“She’s good,” she said. “I’m not tellin’ you more than that. She’s good.”" },
          { t: 'if', cond: "(s['dani.trust'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'dani.trust': 1 } } } ] }
        ] },
      { tag: 'Books', text: "“Put it on the books. In pen.”",
        fx: { flag: { s6DaniSunday: 'books' }, log: "Sun Sep 5. Coffee with Dani at the Briscoe desk. I told her to put the Sunday on the books, in pen." },
        blocks: [
          { t: 'p', text: "“Put it on the books,” he said. “In pen.”" },
          { t: 'p', text: "“It’s been on the books since December, Carmel.” She held up the red pen so he could see what kind it was. “You don’t have that kind of ink.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['dani.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'dani.bond': 1 } } } ] },
    { t: 'p', text: "He looked behind her, at the floor by the back-office door, where on Monday she had set a box down without looking at it." },
    { t: 'p', text: "“Booker’s shoes.”" },
    { t: 'p', text: "“Gone. He came Tuesday.” She did not turn round. “I told you he’d smell ’em.”" },
    { t: 'p', text: "She walked him to the front doors, because a desk lead could leave a dead desk for forty feet. She did not hug him. She held the door with her hip and squinted out at the empty Sunday on Fee Lane, and then at him, up and down, the once-over she gave a guest who said he lived here." },
    { t: 'p', text: "“Go do your homework,” she said. “You got the face of a guy with no homework done.”" },
    { t: 'p', text: "He had two problem sets and a reading. She was right, which she generally was, about things she could see from a desk." },
    { t: 'card', kind: 'time', text: "4:02 PM" },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Tack', items: [
      { from: 'Tack', text: "Tack · incoming call", time: 'Sun 4:02 PM' }
    ] },
    { t: 'p', text: "“Watch check.”" },
    { t: 'p', text: "“On.”" },
    { t: 'p', text: "Kaylee’s ball game was on the television behind him in Clarksville, with Kaylee’s commentary over it. Tack did not ask about the girl who had crossed the street. He said the Titans opened next Sunday at home and that Clarksville had not had rain in three weeks, and the grass on the base was the color of a paper bag. Wes said the house was fine and Sully was at two-oh-five." },
    { t: 'p', text: "He did not say anything about a gate, or a parking lot, or a library window. He noticed himself not saying it, the way you notice a step you have skipped." },
    { t: 'p', text: "“All right, Catcher,” Tack said, and was gone." }
  ],
  next: 'her_own_room'
})
