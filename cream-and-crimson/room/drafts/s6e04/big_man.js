// S6E04 big_man — "Big Man" — TIER-1 ★. Group D. sc 8, target 2,100 (incl. Bailey cutaway ~250).
// Wed Sep 22, 2010, 12:10–12:55 PM. The Union, the Zeta table by the windows. Phone 1:05–1:40 PM. Cutaway (Bailey POV) 2:30 PM, East Tenth.
// S6E04-2/-3: Caroline is at the IDS and NOT here. Bailey tells it HERSELF (stands up ~12:30, per pencil.js); "So." only (the full line was sc 7's).
//   Her telling: the Glee premiere at the Lambda house, Dell's scores, "Brother K has notes", the back stair, "Upstage" — staging, no anatomy.
//   Wes confirms, corrects, adds nothing (c8 flat is a joke about a word, not a fact). Wes eats a fry (pencil.js: "I am told you ate a fry").
// ★ Reid: "Brother K. Sit." / "Big man." (knocks twice) / "That's my boy." (once each). Something in his shoulders lets go. Radar HOLDS 8.
// ★ c8 s6e04c8_bigman (grin | flat | table) -> s6BigMan. In all three: he did not build it; it is doing what the doorways were for;
//   he does not know what to do with it (said ONCE, plainly, unresolved). wes.cover UNCHANGED (2).
// Reid turns to Akron / the tailgate ("bring the big man"); says NOTHING about Caroline (Oct 6 reserved).
// Rachel Abrams two tables over; her BlackBerry comes out (Courtney thread). caps wes.rep +1 (<30), dani.bond +1 (<30).
// Phone: Hannah habit text 1:05 / 1:20; Dani 1:40 m8 s6e04m8_dani (care | who) -> s6e4Dani. Dani's witness role kept to E3's (the register).
// NEVER: Caroline present or mentioned by Reid; Wes confirming/correcting/adding a detail; Wes pleased; any Zeta on Caroline and Wes.
PART('big_man', {
  title: "Big Man",
  location: "Bloomington · the Union, the long table by the windows",
  time: 'Wed Sep 22, 2010 · 12:10 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He had a tray with a cheeseburger on it and a paper boat of fries, and he was looking for an empty end of anything, when an arm went up by the windows." },
    { t: 'p', text: "“Brother K. Sit.”" },
    { t: 'p', text: "Reid had the long table, as he had it most days at noon, the way some men have a pew. There were six Zetas round it and a spread of trays and an iPhone face up by every one of them. Hayes Albright was at Reid’s right hand, where the news came in. Pauly had the backward visor. Dez Fuller and Hunter were arguing about a fantasy draft with the desperation of men who had both lost money on the same running back. Reid pushed a chair out from the table with his foot." },
    { t: 'p', text: "Wes sat. You did not walk past that arm. Caroline was at the paper, and nobody at this table would have thought to wonder where she was." },
    { t: 'p', text: "Two tables over, a girl with dark hair in a Carbondale T-shirt was eating a salad with a fork in one hand and a highlighter in the other. Rachel Abrams. She did not look up. She did not have to. She had the kind of ear that did not need a face pointed at it." },
    { t: 'p', text: "Reid talked about Saturday in Bowling Green, the drive down, the cooler, the guy in the next lot with the smoker the size of a boat. Wes ate. He had been at the table four minutes, and nobody had said anything about anything, and he had begun to think he would get out of it with a cheeseburger." },
    { t: 'p', text: "At half past twelve Bailey Fischer came across the room like a curtain going up." },
    { t: 'p', text: "She had a tray with nothing on it but a cookie and a Diet Coke. She put it down at the end of the table and did not sit. She looked down the length of the table, at Reid, at Hayes, at the six of them and the iPhones, and then at Wes, with an expression of enormous fondness and no mercy whatsoever." },
    { t: 'p', text: "She did not ask him. He saw her decide not to." },
    { t: 'p', text: "“So,” said Bailey." },
    { t: 'p', text: "The table stopped." },
    { t: 'p', text: "“As we all know, *our* television is in jail.” A hand toward the windows, toward Jordan, toward the dark house with the notice on its door. “So last night, for the season premiere of the most important program in American life, I was a *refugee*. I was a woman without a couch. And I went, with my pizza rolls, like a missionary, to the *Lambda* house.”" },
    { t: 'p', text: "“The Lambda house,” said Pauly, in wonder." },
    { t: 'p', text: "“Where a man named Dell scores every song out of ten on a legal pad, and gave the bathroom number a nine, which is *correct*. Where a boy on the floor asked whether a song can be a threat. And where *this* one—” she swept an arm down the table at Wes, like a hostess revealing a prize “—has opinions about Puck. He has *notes*, you guys. On Mohawk. He said Mohawk is a *catcher*.”" },
    { t: 'p', text: "Hunter said that was actually a good point. Bailey said she knew it was a good point, she had been there." },
    { t: 'p', text: "She told it all. She told it beautifully. She did the couch: she bent backward at the waist over the end of the table, with her hair going down toward somebody’s tray of chili, to show them how she had been lying, upside down, when she made her suggestion. She did the suggestion, in a stage whisper that carried to the salad bar." },
    { t: 'if', cond: "f.s6e4Bailey === 'believe'", then: [
      { t: 'p', text: "“And he goes, *I believe it.* No fun! I said act surprised, and he did, he did a hand on his heart like a man in a melodrama, it was *terrible*, I gave it a six.”" }
    ] },
    { t: 'if', cond: "f.s6e4Bailey === 'program'", then: [
      { t: 'p', text: "“And he goes, *Is there a program?* And I said there is a *playbill*, sir.”" }
    ] },
    { t: 'if', cond: "f.s6e4Bailey === 'laugh'", then: [
      { t: 'p', text: "“And he just *laughs*. Which is the correct review. I told him. I said, that is the correct review.”" }
    ] },
    { t: 'p', text: "She did the stairs. Not the front stairs, she said; the *back*, the narrow ones, past the kitchen sink, like she was a duchess being smuggled out of a costume drama. She went up an imaginary staircase on the spot, with her knees, in rhythm, and the whole end of the table went up it with her. She did *Upstage*. She did not do anything past the door, not one thing, and the table could see the door shut, and it did not matter, because by then she had them and they would have followed her anywhere and she was not taking them there. She ended with her hand flat on her own heart." },
    { t: 'p', text: "“It was a *one-night engagement*,” said Bailey Fischer. “Strictly limited. No tour. Thank you. I’ll be here all week.”" },
    { t: 'p', text: "She sat down and opened the Diet Coke. Hayes Albright started the applause, slowly, and two of the others joined it." },
    { t: 'p', text: "Wes ate a fry." },
    { t: 'p', text: "He had not said anything. He had not been asked to. Every word of it had been true, and none of it had been his, and he sat at the table with the next fry in his fingers and understood that it was out of his hands, all of it, in a way that the other ones never had been." },
    { t: 'p', text: "Then Reid laughed." },
    { t: 'p', text: "It was the big one, the easy one, his whole head back. He looked down the length of the table at Wes, still laughing, and something in his shoulders let go." },
    { t: 'p', text: "Wes saw it go. He had not known there was anything in Reid’s shoulders to let go until it went. It was not much. It was the kind of thing a catcher sees from behind the plate, in the half second before a pitch: a hitter’s weight coming off his back heel. Reid had been carrying something, and he had not known he was carrying it, and Wes had not known either, and now it was set down on the table among the trays, and Reid did not know he had set it down." },
    { t: 'p', text: "“*Big man*,” Reid said." },
    { t: 'p', text: "He reached across the table and knocked twice with his knuckles on the wood in front of Wes’s tray, the way you knock on a door you already know is open." },
    { t: 'p', text: "“That’s my boy.”" },
    { t: 'p', text: "The whole table was looking at him now. Bailey was looking at him over the Diet Coke, with interest, to see what he would do with his line." },
    { t: 'choice', id: 's6e04c8_bigman', style: 'action', prompt: "“Big man.” The table is waiting for his face.", options: [
      { tag: 'Grin', text: "Grin.",
        fx: { flag: { s6BigMan: 'grin' }, log: "Wed Sep 22, the Union. The girl from Tuesday told the Zeta table the whole story herself. Reid called me big man. I grinned, because the table wanted one." },
        blocks: [
          { t: 'p', text: "He grinned, because a table wants one. It went up on his face the way the rest of them expected it to, and they laughed again, and Pauly shook his head at the ceiling." },
          { t: 'p', text: "It sat wrong on him, and he knew it. It was the right size for the table and the wrong size for his face, and he kept it there anyway, for as long as it took." }
        ] },
      { tag: 'Flat', text: "“It was a viewing, technically.”",
        fx: { flag: { s6BigMan: 'flat' }, log: "Wed Sep 22, the Union. The girl from Tuesday told the Zeta table the whole story herself. Reid called me big man. I said it was a viewing, technically." },
        blocks: [
          { t: 'p', text: "“It was a viewing,” Wes said, “technically.”" },
          { t: 'p', text: "The table came apart. Hayes put his forehead down on his own forearm." },
          { t: 'p', text: "“It was a *premiere*,” said Bailey, outraged, and pointed her cookie at him, and that got the second laugh, which was hers, as it should have been." }
        ] },
      { tag: 'The table', text: "Look at the table.",
        fx: { flag: { s6BigMan: 'table' }, log: "Wed Sep 22, the Union. The girl from Tuesday told the Zeta table the whole story herself. Reid called me big man. I looked at the table." },
        blocks: [
          { t: 'p', text: "He looked at the table. At the wood, where Reid’s knuckles had been." },
          { t: 'p', text: "Hayes read it as modesty and said so, warmly, to the iPhones. Bailey read it as stage fright, which she knew a great deal about, and covered for him at once, generously, with a story about a boy in her high-school *Guys and Dolls* who had frozen for a full minute in the crap game and been the hit of the show. The table went with her. Nobody was looking at him by the end of it, which was her gift, and she gave it without being asked." }
        ] }
    ] },
    { t: 'if', cond: "(s['wes.rep'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'wes.rep': 1 } } } ] },
    { t: 'p', text: "He had not built it. That was the thing he could not get round. For three weeks he had built them: the steps, the exit past the Zeta porch, whose table to walk a girl by and when. He had stopped on Sunday night in a car, and had meant it, and had told nobody on the row about Tuesday and never would have. And a girl who wanted a story had carried it in on a tray and handed it across a lunch table, and it was doing, in front of him, exactly what the doorways had been for. Better than the doorways. He had not lifted a finger." },
    { t: 'p', text: "He did not know what to do with that. He sat with it, and did not know, and the table went on round him." },
    { t: 'p', text: "Reid had already moved on, the way he moved on from everything, cheerfully and completely. Akron was Saturday. Home. He had solved the cooler, the one that plugged into the car, and would not say how, and it was going to change the tailgate as an institution." },
    { t: 'p', text: "“Saturday. The lot by the stadium,” he said. “Bring the big man.” And to the table, pointing his fork down it, “I’m serious. He’s coming. He’s my *guy*.”" },
    { t: 'p', text: "He did not say anything else about Wes. He did not say anything at all about anyone else. He talked about Akron’s quarterback, and Hunter’s running back, and a song somebody’s sister was going to sing at a wedding, and he did not once in twenty minutes look at Wes the way a man looks at something he is keeping an eye on. Wes had not been sure until now that he ever had. He was sure now, because it was gone." },
    { t: 'p', text: "Two tables over, Rachel Abrams capped her highlighter, took out her BlackBerry, and began to type with her thumb, without hurry and without once looking up." },
    { t: 'card', kind: 'time', text: "1:05 PM" },
    { t: 'p', text: "He was on the steps outside the Union, with the sun on them and people going past in both directions. He did what he did, every time, inside a day: one line, no name." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'wes', text: "zeta little sister. tuesday. she’s telling it better than it was.", time: 'Wed 1:05 PM' }
    ] },
    { t: 'p', text: "He was all the way to Ballantine before she answered. She would have been in a lab with her phone in a locker." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "counted. they always do.", time: 'Wed 1:20 PM' }
    ] },
    { t: 'p', text: "Twenty minutes later, in the back row of a lecture on the Gilded Age, the phone went against his leg again." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
      { from: 'dani', text: "whos bailey", time: 'Wed 1:40 PM' },
      { from: 'dani', text: "jk. i dont care", time: 'Wed 1:40 PM' },
      { from: 'dani', text: "ok i care a little", time: 'Wed 1:41 PM' }
    ] },
    { t: 'p', text: "The Union was a small building. It had taken an hour and ten minutes to get from a lunch table to the front desk at Briscoe, which for Bloomington was slow." },
    { t: 'choice', id: 's6e04m8_dani', style: 'phone', app: 'sms', thread: 'Dani (5)', time: 'Wed 1:42 PM', prompt: "*ok i care a little*", options: [
      { tag: 'Allow it', text: "*a little is allowed*", sms: "a little is allowed",
        fx: { flag: { s6e4Dani: 'care' }, log: "Wed Sep 22. Dani asked who Bailey was, then said she cared a little. I said a little was allowed." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
            { from: 'dani', text: "noted for the record", time: 'Wed 1:43 PM' },
            { from: 'dani', text: "deposition thursday btw. still on the register. still saw everything. objection sustained", time: 'Wed 1:44 PM' }
          ] },
          { t: 'p', text: "Nobody had objected to anything. That was Dani. She ruled on her own motions and did not wait for the other side." }
        ] },
      { tag: 'Cross-examine', text: "*who’s asking, counsel*", sms: "who's asking, counsel",
        fx: { flag: { s6e4Dani: 'who' }, log: "Wed Sep 22. Dani asked who Bailey was, then said she cared a little. I asked who was asking." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
            { from: 'dani', text: "the WITNESS. deposition thursday. still on the register. still saw everything", time: 'Wed 1:43 PM' },
            { from: 'dani', text: "including this", time: 'Wed 1:43 PM' }
          ] },
          { t: 'p', text: "He put the phone face down on his knee. On the screen at the front of the room, a man with a great deal of beard had bought a railroad." }
        ] }
    ] },
    { t: 'if', cond: "(s['dani.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'dani.bond': 1 } } } ] },
    { t: 'card', kind: 'time', text: "2:30 PM · East Tenth Street" },
    { t: 'p', text: "Bailey Fischer lay across the arm of the couch in her own apartment with her legs over the back of it and a second Diet Coke on her stomach, going up and down." },
    { t: 'p', text: "Mer was at the desk in the window with a statistics problem set and her earmuff headphones round her neck, not on, which was the most attention Mer gave anything before four." },
    { t: 'p', text: "“And *then*,” said Bailey, “at the top of the stairs, I turn, like this—” she turned, on the couch, a quarter turn, chin over her shoulder, with one hand lifted, the fingers spread, a silent-film heroine on a landing “—and I *look* at him.”" },
    { t: 'p', text: "Mer did not look up from the problem set." },
    { t: 'p', text: "“You didn’t do that one,” she said. “This morning you didn’t do that one.”" },
    { t: 'p', text: "“I’m workshopping.”" },
    { t: 'p', text: "“At the Union you didn’t do it either.”" },
    { t: 'p', text: "“You weren’t at the Union.”" },
    { t: 'p', text: "“I can tell from here.”" },
    { t: 'p', text: "Bailey considered the ceiling. Then she did the turn again, more slowly, with the hand a little higher, and held it, and decided that it was better, and that she would keep it. She had had a very good night with a nice boy who had notes on Puck. She had had a table of six, and an older guy who ran the table laughing so hard he had to hold on to it, and applause, and a cookie. She did not know she had done anything for anybody but herself. She would not have minded if she had. She was completely fine." },
    { t: 'p', text: "“It *was* a premiere,” she said to the ceiling, with satisfaction, and drank her Diet Coke." }
  ],
  next: 'pencil'
})
