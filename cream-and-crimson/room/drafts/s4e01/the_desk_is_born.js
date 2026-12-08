// S4E01 the_desk_is_born — "The Desk" — TIER-1 SET PIECE (Group A). Thu Mar 11, 8:00-11:25 PM. Lambda Nu: the porch, the front room,
// the basement pong table. DECISIONS (E1 THURSDAY AS STAGED): brothers plus two girlfriends (Drew's, Anneliese Kraft†; Teo's, Yesenia
// Ruiz†) and two longtime friends of the house (Pete Danko†, Hallie Rourke†). Kelsey NOT there (studying at the A-D-Tau house for a
// Friday-morning exam), knows Caroline is, unbothered, texts periodically (B's lines, verbatim: 8:30; 9:40 on s4e1Fs2 plain/binder
// only; 10:15 -> s4e1m6_kHi). A blast: talk, games, pong, music.
// s4e1m7_tack (tackKitchen:'caroline': the single eyebrow; meet = tack.bond +1 clamped 25). Pong: the format overheard, "The desk
// would like it entered that the source cannot throw." / "Received." / "Item." Rhett coins it VERBATIM: "Did she just call herself the
// desk? She's the Desk. Kincaid. The Desk is thirsty." Caroline pink -> reads the room (Zeta's porch is not this house) -> mildly pleased:
// "Thank you. The Desk is thirsty." s4e1c8_deskName (wince / grin [canon] / correct); deskNick on all roads. Sully "Twenty-seven."
// s4e1m8_dock. History trivia at ten (Treaty of Ghent; Colin "Hm."; seeds c10). Rationalization once: the house liked her; that was all
// it was. NO glider (porch rail, steps, couch arm). No touch. "Kincaid" only. Brick does not tell the house-phone story; nobody asks
// Caroline which brother has kitchen duty (E3). ★ s4e1c9_longWay at 11:25 -> long_way_meadow / long_way_kirkwood ("For exercise.").
PART('the_desk_is_born', {
  title: "The Desk",
  location: "Phi Lambda Nu · the porch, the front room, the basement",
  time: 'Thu Mar 11, 2010 · 8:00 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "It was warm for March, warm the way it only ever is for one night before the cold comes back to prove a point, and the house had every window up. You could hear it from the corner: the basement through the grates, a dock playing something with a lot of bass in it, somebody laughing at the top of the stairs, a ball going down a hallway that was not built for balls. Thursdays at Lambda Nu were always people. The Thursday before spring break was more people, and none of them had anywhere to be in the morning that they intended to go." },
    { t: 'p', text: "Wes was on the porch at five to eight with his back against a post. Tack was on the steps below him in the UK cap, eating sunflower seeds out of the bag and spitting the shells into a Folgers can he kept for the purpose, not talking, which in Tack was a kind of conversation." },
    { t: 'p', text: "At eight o’clock she came up the walk." },
    { t: 'p', text: "She had her coat over her arm because of the warm. Under it she was in a gray sweater and jeans, and no collar. She wore a collar to every place that had rules; he had never seen her without one, and he understood, looking at the sweater, that she had thought about it. She came up the walk at an ordinary pace, looking at the house, the open windows, the bass coming up through the grates, the way she looked at a page before she read it." },
    { t: 'p', text: "Tack looked up from the seeds." },
    { t: 'p', text: "He did not look at her. He looked at Wes, past her, up the steps, and raised one eyebrow. Only one. Tack had been in the kitchen doorway at two in the morning a week ago with the telephone cord across the linoleum, and had asked who calls a kitchen, and had been told. The eyebrow went up and stayed there." },
    { t: 'choice', id: 's4e1m7_tack', style: 'action', prompt: "*Tack’s eyebrow.*", options: [
      { tag: 'Meet it', text: "Meet it.",
        fx: { flag: { s4e1TackBrow: 'meet' }, log: "Thu Mar 11. Tack raised an eyebrow at me on the porch. I met it." },
        blocks: [
          { t: 'p', text: "He met it. He did not smile and he did not look away; he looked back down the steps at his Big the way you would answer a man who had asked you a question in a language you both spoke." },
          { t: 'p', text: "Tack held it a second. Then he lowered it, and turned his head, and touched the bill of the cap to her. “Evening, ma’am.”" }
        ] },
      { tag: 'Look away', text: "Look away.",
        fx: { flag: { s4e1TackBrow: 'away' }, log: "Thu Mar 11. Tack raised an eyebrow at me on the porch. I looked away." },
        blocks: [
          { t: 'p', text: "He looked at the street. A car went by with its windows down. When he looked back the eyebrow was still up, a beat longer than it needed to be, so that he would know it had been." },
          { t: 'p', text: "Then Tack turned his head and touched the bill of the cap to her. “Evening, ma’am.”" }
        ] },
      { tag: 'Raise one', text: "Raise one back.",
        fx: { flag: { s4e1TackBrow: 'back' }, log: "Thu Mar 11. Tack raised an eyebrow at me on the porch. I raised one back." },
        blocks: [
          { t: 'p', text: "He raised one back. He had never done it before and it was not as good as Tack’s; the other eyebrow came partway along with it." },
          { t: 'p', text: "Tack looked at it for a while, the way he looked at a pledge’s hospital corner. Something happened at the side of his mouth that, on another man, would have been the beginning of a smile. “Huh,” he said. Then he touched the bill of the cap to her. “Evening, ma’am.”" }
        ] }
    ] },
    { t: 'if', cond: "f.s4e1TackBrow === 'meet' && (s['tack.bond'] || 0) < 25", then: [
      { t: 'set', fx: { stat: { 'tack.bond': 1 } } }
    ] },
    { t: 'p', text: "“Good evening, Mr. Tackett,” said Caroline, who knew everybody’s name, and went up the steps past him and past Wes and into the house as a guest, through the front door, which nobody signed." },
    { t: 'card', kind: 'location', text: "The front room · 8:10 PM" },
    { t: 'p', text: "The front room had the couches pushed back and a card table set up in the middle of it with a game of euchre on it that nobody was winning. Drew was at the card table with Anneliese, his girlfriend, a Kelley senior who did his taxes and had once, famously, done the house’s; she looked up at Caroline over her cards with the face of one professional woman recognizing another across a crowded airport. Teo was in the dining-room doorway with Yesenia, from Hammond, in nursing, at the house for the first time and holding onto Teo’s belt loop as if the house might move. Pete Danko, who had been a brother at the Purdue chapter in another life and was now a geography PhD student and had come to Thursdays for four years without anybody ever voting on it, was asleep upright in the good chair with a beer balanced on his knee, which was a thing Pete could do. Hallie Rourke had dated a brother who graduated in 2008 and had kept the house in the breakup. She was on the arm of the couch, and she took one look at Caroline and patted the cushion beside her." },
    { t: 'p', text: "Caroline sat on the arm of the couch on the other side instead, so that the two of them bracketed it like bookends, and within four minutes she knew where Hallie was from, what Hallie’s ex had done that was unforgivable, what Hallie had done back that was more unforgivable, and why Hallie still came on Thursdays (“Because they’re mine. He got the stereo.”), and Hallie knew that Caroline was in Kappa Rho and nothing else at all, and did not notice." },
    { t: 'p', text: "He stood at the end of the couch with his hands in his pockets and watched her do it. It was like watching somebody very good at a sport play it on a court that was not quite regulation, and adjust." },
    { t: 'card', kind: 'time', text: "8:30 PM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
      { from: 'kelsey', text: "studying :( have fun!! dont let rhett name anything", time: 'Thu 8:30 PM' },
      { from: 'wes', text: "will try. go get an A captain", time: 'Thu 8:31 PM' }
    ] },
    { t: 'p', text: "She would be at the A-D-Tau house on Third Street at the long table in the chapter room with four sisters and a stack of flash cards for a Friday-morning exam in a class she called *Kids and Their Brains*, which was not its name. She had said on the phone at dinner that she was *so jealous,* in the voice that meant she was not jealous at all, and that he had to take Caroline to the basement and beat Rhett, *for me,* and that she loved him, and that she had to go because Shayna had made a schedule with a bathroom column." },
    { t: 'card', kind: 'location', text: "The basement · 8:50 PM" },
    { t: 'p', text: "The basement was low and long, with pipes along the ceiling that tall brothers had learned the hard way and a pong table at one end that had been a door until 1998, still with the hinge holes in it. The dock sat on a shelf by the stairs with an iPod in it that belonged to whoever had last been brave enough to plug one in. The cups were in triangles. Rhett Strand, social chair, in a shirt with flamingos on it in March, had the far end of the table with Hallie, and the near end belonged to Wes and Caroline, because Rhett had pointed at them on the stairs and said “You two. *Now,*” and that had been the draw." },
    { t: 'p', text: "She was bad at it. She was bad at it with the precision of a person who has never been bad at anything in public and has decided to treat it as research. Her first ball went over the table entirely and into the dark beyond it, where something metal rang. Her second hit a pipe. She watched each one go like a scientist watching a rat go the wrong way in a maze: with interest, and without taking it personally." },
    { t: 'p', text: "“The arc is the problem,” she said. “The desk is throwing as if the cup were a mailbox.”" },
    { t: 'p', text: "Then he missed one. He missed it clean, off the rim and onto the floor, and a pledge went after it under the stairs." },
    { t: 'p', text: "She did not even look at him. She said it to the table, in her full register, mock-grave, as if for a transcript:" },
    { t: 'p', text: "“**The desk would like it entered that the source cannot throw.**”" },
    { t: 'p', text: "“Received.”" },
    { t: 'p', text: "She picked up the next ball, held it at eye level, considered the far triangle for a long second as though it owed her money, and threw. It went in. It went in so cleanly that it did not touch the rim, just a small wet *plock* and the ball turning in the beer. Hallie said a word that Hallie’s mother would not have liked." },
    { t: 'p', text: "Caroline looked at the cup without any expression at all. “Item.”" },
    { t: 'p', text: "There was a pause in the basement. Not a silence; the dock was going, and somebody upstairs dropped something, and the pipes knocked. But the far end of the table had stopped." },
    { t: 'p', text: "Rhett had a cup halfway to his mouth. He put it down. He looked at Caroline, and then at Wes, and then at Caroline again, slowly, like a man in a museum who has just noticed that the painting is looking back." },
    { t: 'p', text: "“Did she just call herself *the desk?*”" },
    { t: 'p', text: "Nobody answered him. That was enough for Rhett. Rhett had never in his life needed an answer to go on." },
    { t: 'p', text: "“**She’s the Desk,**” he announced, to the basement, with both hands, as if unveiling something. “**Kincaid. The *Desk* is thirsty.**”" },
    { t: 'p', text: "And it went round the basement the way things go round a basement, which is all at once. “Desk’s up.” “Desk, you’re on the left.” Somebody on the couch by the dock said “*The Desk,*” in a deep voice, like a movie trailer. Sully, coming down the stairs, heard it from the fourth step and said “Who’s the Desk?” and four people pointed." },
    { t: 'p', text: "Caroline went pink." },
    { t: 'p', text: "It started at her ears. He had never seen it before; he had seen her go white, once, and he had seen her go very still, more than once, but he had never seen her go pink, and it went from her ears down her neck into the collar of the gray sweater as if somebody were filling her from the top. She looked at him. It was a quick look and it had a question in it, and he did not know the answer, and she did not wait for him to find it." },
    { t: 'p', text: "She looked at the room instead. He watched her do it. She read it the way she read every room, in order, from the top: Rhett, grinning with all his teeth, delighted with himself the way he was delighted with anything loud; Hallie, laughing at Rhett, not at her; Sully on the stairs with a Coke; the couch by the dock, where nobody was looking at anybody but the table. Across the street there was a porch where a name was a thing that got done to you, where there was a list of names that was a kind of weather. He watched her look for that here, carefully, the way you test ice, and not find it. Nobody in the basement meant anything by it. It was a name. It was the kind of thing Lambda Nu did to anybody it liked, the way it had made Lincoln House Statistician and Pete a permanent guest, because a house of broke history nerds would rather give you a title than a hard time." },
    { t: 'p', text: "Something in her shoulders let go a quarter of an inch." },
    { t: 'p', text: "Rhett held a fresh cup out to her across the table, at arm’s length, with a little bow." },
    { t: 'p', text: "She took it. “**Thank you,**” she said. “**The Desk is thirsty.**”" },
    { t: 'p', text: "The basement cheered as if she had sunk another one. The pink stayed where it was a while longer, but it had changed: he could see that it had, though he could not have said how. She was pleased. Not a lot. Mildly, and on purpose, and with her chin up, the way you are pleased by a compliment you have decided to keep." },
    { t: 'choice', id: 's4e1c8_deskName', style: 'dialogue', prompt: "*The Desk. The basement is looking at you.*", options: [
      { tag: 'Wince', text: "Wince.",
        fx: { flag: { s4e1DeskName: 'wince', deskNick: true }, log: "Thu Mar 11. The house named Caroline the Desk. I winced." },
        blocks: [
          { t: 'p', text: "He winced. He did not mean to; it got onto his face on its own, the face of a man watching somebody else open his mail." },
          { t: 'p', text: "Rhett saw it, because Rhett saw everything that might be funny. “Oh, he *hates* it. Look at him. Desk, he *hates* it.”" },
          { t: 'p', text: "Caroline did not look at him. She looked at the triangle, and chose a cup. “**The source is overruled.**”" }
        ] },
      { tag: 'Grin', text: "Grin.",
        fx: { flag: { s4e1DeskName: 'grin', deskNick: true }, log: "Thu Mar 11. The house named Caroline the Desk. I grinned." },
        blocks: [
          { t: 'p', text: "He grinned. He could not help it. It came up the way a laugh does in church." },
          { t: 'p', text: "“*He* likes it,” Rhett said, pointing at him with the cup. “Kincaid likes it. That’s binding. That’s *binding,* Desk.”" },
          { t: 'p', text: "By the end of the game nobody in the basement was calling her anything else." }
        ] },
      { tag: 'Correct him', text: "“She’s Caroline, Rhett.”",
        fx: { flag: { s4e1DeskName: 'correct', deskNick: true }, log: "Thu Mar 11. The house named Caroline the Desk. I told Rhett her name." },
        blocks: [
          { t: 'p', text: "“She’s Caroline, Rhett.”" },
          { t: 'p', text: "“I *know* she’s Caroline,” said Rhett, wounded. “Caroline is the Desk’s *name.* The Desk is her *title.* You don’t call the Queen of England *Liz,* Kincaid.”" },
          { t: 'p', text: "“Some people do,” said Caroline." },
          { t: 'p', text: "“Not in my *basement.*”" },
          { t: 'p', text: "It stuck anyway. It had stuck before he said anything." }
        ] }
    ] },
    { t: 'p', text: "Sully came the rest of the way down the stairs with the Coke and stood at the corner of the table. He was in shorts. He was always in shorts. He held the can up so they could see it, and said, to nobody in particular, the way he said it every day now, to the floor, to a text box, to whoever was nearest:" },
    { t: 'p', text: "“Twenty-seven.”" },
    { t: 'p', text: "Caroline did not know what it was. He could see her not know, and decide that she did not need to know to answer it. “Congratulations,” she said, as if to a man who had just been promoted." },
    { t: 'p', text: "Sully looked at her. Something moved in his face that did not usually get out of it. “Thanks, Desk,” he said, and went to find a chair." },
    { t: 'p', text: "They lost, ten cups to six, but four of the six were hers, which Rhett said was the most humiliating statistic he had ever seen and had Teo write down." },
    { t: 'p', text: "Losers picked the music. It was a house rule, older than the table, and Rhett enforced it with the gravity of a man who had lost a great deal of pong. He unplugged his own iPod from the dock, the one in the rhinestone case, and held out the cord to Wes like a sword being surrendered." },
    { t: 'choice', id: 's4e1m8_dock', style: 'action', prompt: "*Loser picks.*", options: [
      { tag: 'Fireflies', text: "“Fireflies.”",
        fx: { flag: { s4e1Dock: 'fireflies' } },
        blocks: [
          { t: 'p', text: "He put on “Fireflies,” because it was on his iPod and because it was the first thing he found, and the basement groaned as one body and then, within eight bars, half of it was swaying." },
          { t: 'p', text: "Caroline listened to it for a verse with her head on one side. “**This is a song about insomnia.**”" },
          { t: 'p', text: "“**It’s a song about *fireflies,* Desk,**” said Rhett, scandalized, from the couch." },
          { t: 'p', text: "“It is a song about a man who cannot sleep and has decided to blame the insects.”" },
          { t: 'p', text: "Rhett opened his mouth, and shut it, and pointed at her, and said to the room, “She’s *right,* that’s *worse,*” and turned it up." }
        ] },
      { tag: 'Empire', text: "“Empire State of Mind.”",
        fx: { flag: { s4e1Dock: 'empire' } },
        blocks: [
          { t: 'p', text: "He put on “Empire State of Mind,” and the basement knew what to do with it before the piano was done. When the hook came round, every person under the pipes sang it, badly, at the ceiling, with their cups up: Rhett, Hallie, Sully with his Coke, two pledges on the stairs, Teo, who did not sing, singing." },
          { t: 'p', text: "Caroline did not sing. She did not sing anywhere, ever, as far as he knew. But the second time the hook came round he saw her mouth it, once, the words and no sound, with her eyes on the triangle of empty cups, and then stop, as if she had caught herself at something." }
        ] }
    ] },
    { t: 'if', cond: "f.s4e1Fs2 === 'plain' || f.s4e1Fs2 === 'binder'", then: [
      { t: 'card', kind: 'time', text: "9:40 PM" },
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
        { from: 'kelsey', text: "ur formspring is so weird lol. YES gf knows. gf LOVES the study group. tell ur friend caroline HI", time: 'Thu 9:40 PM' }
      ] },
      { t: 'p', text: "He read it by the stairs with the dock going. He could hear her in it, all of it, the *lol* and the capitals and the *YES*, a girl at a long table with flash cards who had looked at her phone on a study break and decided to settle a stranger’s question once and for all, on his behalf, at the top of her voice. He grinned at the phone. He typed *she does. go study* and sent it and put the phone in his pocket, and nobody asked him what he was grinning at." }
    ] },
    { t: 'card', kind: 'location', text: "The front room · 10:00 PM" },
    { t: 'p', text: "At ten the house played its dumb Thursday game, which had no name, only a shoebox. In the shoebox were history questions on index cards, written by brothers in pencil and pen and on one occasion eyeliner since sometime in the nineties, some of them very good and some of them, like *WHO WAS THE BEST PRESIDENT (EXPLAIN)*, not questions at all. Brick read them out from the good chair, which Pete had vacated without waking up. Teams were whoever was on which couch." },
    { t: 'p', text: "Wes and Caroline were on the short couch, which made them a team of two, against Colin and Drew and Anneliese on the long one, and the long couch had won every Thursday since January." },
    { t: 'p', text: "It went back and forth. Colin took the Peace of Westphalia without looking up from his beer. Caroline took the year of the Glorious Revolution before Brick had finished saying *glorious*. Anneliese turned out to know everything about the Hanseatic League, for reasons she would not give." },
    { t: 'p', text: "Then it was tied, and Brick drew the last card, and squinted at it, and read it out in the voice of a man who has been handed a document in a foreign language." },
    { t: 'p', text: "“*The treaty that ended the War of 1812.* City, date it was signed, and—” he turned it over “—*what went wrong after.*”" },
    { t: 'p', text: "The long couch looked at Colin. Colin opened his mouth." },
    { t: 'p', text: "“Ghent,” said Caroline. “Christmas Eve, 1814.”" },
    { t: 'p', text: "“New Orleans,” said Wes, at the same time as the end of her sentence, so that it sounded like one person talking. “January eighth. Two weeks after the war was over. Nobody’d told Jackson.”" },
    { t: 'p', text: "“Nobody had told the British,” she said." },
    { t: 'p', text: "“Nobody had told anybody. It was a boat.”" },
    { t: 'p', text: "“The desk regrets the boat.”" },
    { t: 'p', text: "Brick looked at the card, and at the back of the card, and at Colin. “That’s—yeah. That’s what it says. Short couch.”" },
    { t: 'p', text: "Colin closed his mouth. He looked at the two of them on the short couch for a moment, and said “Hm,” the way he said it at a chapter meeting when somebody had made a better argument than he had expected from that side of the room. Something crossed his face that on anybody else would have been plain pleasure; on Colin it looked like a man putting a paper in a file he meant to keep. Then he toasted them, an inch, with the beer." },
    { t: 'p', text: "Rhett, from the doorway, where he had come up to watch: “The *Desk* knows *Ghent?*”" },
    { t: 'p', text: "“The Desk knows a great many things,” said Caroline, without turning round, “and has been waiting all evening for someone to ask about one of them.”" },
    { t: 'card', kind: 'location', text: "The porch · 10:15 PM" },
    { t: 'p', text: "The porch had filled up with the warm. Tack was where he had been, on the steps, a new bag of seeds. Hallie and Pete, awake now, were sitting on a cooler at the far end, arguing about whether Pete could be said to live here. Sully was on the rail with his Coke. Rhett came out behind them with a bottle of champagne he had been saving for an occasion and announced that Ghent was the occasion." },
    { t: 'p', text: "Caroline sat on the porch rail, at the corner post, with her coat folded beside her and her ankles crossed, and when Rhett needed the rail for the champagne she moved down to the top step, beside Tack, who moved over for her the exact amount and not an inch more, and went on with his seeds." },
    { t: 'p', text: "Wes’s phone went in his pocket." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
      { from: 'kelsey', text: "tell caroline hi!!!", time: 'Thu 10:15 PM' }
    ] },
    { t: 'choice', id: 's4e1m6_kHi', style: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', time: 'Thu 10:16 PM', prompt: "*Three exclamation points.*", options: [
      { tag: 'Show her', text: "Show Caroline the phone.", noSend: true,
        fx: { flag: { s4e1KHi: 'show' } },
        blocks: [
          { t: 'p', text: "He held the phone down to her on the step. She read it the way she read things, all of it, though there was not much of it; she seemed to count the exclamation points. Then she smiled, the small real one, the one that went and came back." },
          { t: 'p', text: "“Tell her hi from the Desk.”" },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
            { from: 'wes', text: "she says hi from the Desk", time: 'Thu 10:16 PM' },
            { from: 'kelsey', text: "THE DESK??? lol ok hi desk", time: 'Thu 10:17 PM' }
          ] },
          { t: 'p', text: "He showed her that too. Caroline read it, and her ears went faintly pink again at the edges, and she looked at the street and said, “The Desk has been acknowledged by the press.”" }
        ] },
      { tag: 'Out loud', text: "Read it aloud to the porch.", noSend: true,
        fx: { flag: { s4e1KHi: 'aloud' } },
        blocks: [
          { t: 'p', text: "“Kelsey says hi,” he said, to the porch." },
          { t: 'p', text: "“HI KELSEY,” said the porch, all of it, Rhett loudest, Tack not at all, Caroline in a clear voice a beat behind everybody else, as if she wanted to be sure it was counted." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
            { from: 'wes', text: "the porch says hi.", time: 'Thu 10:16 PM' },
            { from: 'kelsey', text: "hi porch!!!", time: 'Thu 10:17 PM' }
          ] }
        ] },
      { tag: 'Relay', text: "Relay her answer.", noSend: true,
        fx: { flag: { s4e1KHi: 'relay' } },
        blocks: [
          { t: 'p', text: "“Kelsey says hi.”" },
          { t: 'p', text: "Caroline considered it on the step, with her chin on her knees. Then she dictated, slowly, so that he could type it, as if to a stenographer:" },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
            { from: 'wes', text: "The desk returns the greeting.", time: 'Thu 10:16 PM' },
            { from: 'kelsey', text: "ur friend is so funny lol", time: 'Thu 10:17 PM' }
          ] },
          { t: 'p', text: "He read it to her. “She says you’re funny.”" },
          { t: 'p', text: "“The desk is aware. It is rarely told.”" }
        ] }
    ] },
    { t: 'p', text: "The hour went the way the good ones do, without anybody noticing it go. Rhett’s champagne went round in Solo cups. Pete explained to Caroline, at length, the geography of the Wabash, and she asked him three questions about it, each deeper than the last, and Pete, who had not been asked a question about the Wabash since his qualifying exam, looked at her as if she had handed him a puppy. Hallie told the story of the stereo. Sully told the one about the Applebee’s, both Applebee’s, and Caroline laughed, out loud, the real laugh, the one with the honk in it, and then put her hand flat over her mouth and looked astonished at herself, and the porch roared." },
    { t: 'p', text: "Caroline turned on the step, at some point, to Tack." },
    { t: 'p', text: "“Mr. Tackett. The Desk would like to know how long the eyebrow took.”" },
    { t: 'p', text: "Tack spat a shell into the Folgers can. “Basic.”" },
    { t: 'p', text: "“Just the one?”" },
    { t: 'p', text: "“Only need the one, ma’am.”" },
    { t: 'p', text: "Wes stood at the post where he had stood at eight and watched the porch have her. That was what it looked like: not that she was at the house, but that the house had her, the way it had Pete and Hallie and the shoebox and the Folgers can, as one of its things. Rhett had named her and the porch had said hi to Kelsey in one voice and Colin had raised his beer an inch. The house liked her; that was all it was. It was a good house. It liked people. He was glad she had seen it do that." },
    { t: 'card', kind: 'time', text: "11:25 PM" },
    { t: 'p', text: "At twenty-five past eleven she stood up off the step and picked her coat up off the rail and put it over her arm, because it was still warm, and stood at the top of the steps with it." },
    { t: 'p', text: "“The Desk should go back,” she said." },
    { t: 'p', text: "Rhett booed. Hallie said *noooo* in a long descending note. Tack moved his knees so she could get down." },
    { t: 'p', text: "“I’ll walk you,” Wes said." },
    { t: 'p', text: "Read was straight down Jordan. You could see the end of it from the porch, if you leaned: four minutes, five if the lights went against you, a straight line under streetlights with nothing on it to look at. He had walked it a hundred times. He looked at it now and found that he did not want to walk it at all." },
    { t: 'choice', id: 's4e1c9_longWay', style: 'dialogue', prompt: "*The short way is straight down Jordan.*", options: [
      { tag: 'The meadow', text: "“We could go the long way. Through Dunn Meadow.”",
        fx: { flag: { s4e1LongWay: 'meadow', s4e1WalkTouch: 'arm' }, log: "Thu Mar 11. Walked Caroline back to Read the long way, through Dunn Meadow." },
        blocks: [
          { t: 'p', text: "“We could go the long way,” he said. “Up to Seventh, through Dunn—”" },
          { t: 'p', text: "“Yes,” she said, before he had finished, already on the second step. “**For exercise.**”" }
        ], goto: 'long_way_meadow' },
      { tag: 'Kirkwood', text: "“We could go the long way. Down Kirkwood.”",
        fx: { flag: { s4e1LongWay: 'kirkwood', s4e1WalkTouch: 'shoulder' }, log: "Thu Mar 11. Walked Caroline back to Read the long way, down Kirkwood." },
        blocks: [
          { t: 'p', text: "“We could go the long way,” he said. “Over to Indiana, down Kirk—”" },
          { t: 'p', text: "“Yes,” she said, before he had finished, already on the second step. “**For exercise.**”" }
        ], goto: 'long_way_kirkwood' }
    ] }
  ]
});
