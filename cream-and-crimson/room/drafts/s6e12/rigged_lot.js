// S6E12 rigged_lot — "Switzerland" (sc 9; Group D; target ~2,400). DECISIONS S6E12-9 (THE COMEDY STANDOFF); GREEK ROW TENSION LINGERS; WES AND 'HO'.
// Sat Nov 6, 2010, 10:00 AM to the walk-up. NO KICKOFF CLOCK, NO NETWORK. The tailgate fields north of Memorial Stadium. Weather by adjective only (gray; a wind).
// The Greek Life office "randomized" the lots (Thursday's one-line notice; described, not quoted beyond the word). Side one (Zeta's legal tent, Kappa Rho's,
//   Lambda's grill between) is DIRECTLY BESIDE side two (A-D-Tau's tent, Theta Mu Xi and Alpha Nu Psi under it). Eight feet of grass: Switzerland.
// Posts VERBATIM per §17A: Gabe reads W6-1..W6-3 at the lot; W6-6 and W6-4 as they happen; W6-5 appears only on Gabe's screen (overlay). W6-7 (6:20 PM)
//   falls after this scene and is NOT placed here. #RhoHo is typed by nobody. Lambda calls nobody a liar.
// WES IS MILD (c7, three ways); the house watching it is the joke. Derek Lundgren referees side two in the striped shirt with a whistle; he NEVER speaks
//   to Wes and never looks straight at him; NO apology. Hayes Albright nods once (s6Dog = answer) and says nothing.
// Reid present and delighted: the FRIENDS theme on the Zeta speaker, innocently; NOBODY laughs or says why (Teo's law; Reid is here).
// Cornhole rematch: CANON S4E01 (Mar 12, 2010, the Lambda cookout; s4e1Cornhole = kelsey): Wes and Kelsey beat Reid and Caroline 21-18; REID asked
//   "Rematch after break." The sheet's "first week of freshman year" is corrected to March; Kelsey is alluded to once, unnamed. Today: Reid and Caroline
//   beat Wes and Sully 21-17. The Desk's foot-fault ruling (S6E05, Sat Sep 25) is cited as precedent, not re-coined. A two-second handshake.
// THREADS: Wells (session eleven Tuesday, Federalist 78; Wes has Brutus, "the dissent", unread); the Fifth Paper as ONE INTERIOR CLAUSE ONLY (Lincoln
//   does not know the stapler pages are Fifth Paper material: knowledge rule; the sheet's Lincoln line is moved to Wes's head); political banter
//   (the lame duck; Coats in Bayh's seat; the House, sixty-some).
// c7 s6e12c7_mild (morning | dog | call) -> s6Tailgate. m8 s6e12m8_board (hold | five) -> s6e12Board.
// Fixed: s6RiggedLot, s6CornholeRematch, s6ReidIndy; lambda.standing +1 (< 30); wes.rep +1 (< 30); wes.temper -1 (> 0).
// Counts: Sully 267; Dell's board 5 (the paper-plate travel version). Reid's hamburger (s6DinnerHelp = whole): brats do not count; still owed.
// NEVER: Wes on side two's grass; an edge to Brett, Lexi or Derek; Derek speaking to him; the word from Monday; Kelsey present or located; Piper; Nora.
PART('rigged_lot', {
  title: "Switzerland",
  location: "The tailgate fields north of Memorial Stadium",
  time: 'Sat Nov 6, 2010 · 10:00 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "On Thursday the Greek Life office had sent every chapter president one line about the Iowa tailgate. The spaces had been assigned, it said, and the assignment had been *randomized.* Nobody had thought about the word until Saturday morning, when the houses came up the lots with their tents and their coolers and found out what it had done." },
    { t: 'p', text: "Zeta Chi’s tent was white and enormous; the house was suspended through the fall, but the alumni had paid for a tent. Kappa Rho’s stood against it. Lambda Nu’s grill had been wedged in at the end by Teo, who would wedge a grill into a church. And eight feet to the east of all three, across one strip of grass, stood the tent of Alpha Delta Tau, with Theta Mu Xi and Alpha Nu Psi under it." },
    { t: 'p', text: "Wes had come from the visitor lot, where his sister was already on her way north. It was gray, with a wind across the lots, and the strip of grass lay between the two camps like the aisle between two families at a wedding." },
    { t: 'p', text: "“Nobody steps on the grass,” Rhett announced to his own people, in the scarf. “The grass is Switzerland.”" },
    { t: 'p', text: "Gabe was on a cooler with his phone. He had been reading the morning to the grill since half past nine, once each, in the voice he used for it, which was the voice of a man reading a gas meter." },
    { t: 'p', text: "“Brett Kiefer. Last night, nine-forty.” ***Tailgate tomorrow. Bring your own referee, ours got an email. #RiggedRow***" },
    { t: 'p', text: "“Meghan Doyle. Nine-twelve this morning.” ***To whoever \"randomized\" the lots: very funny. #ADTRASH***" },
    { t: 'p', text: "“Ashlyn Pace. Nine thirty-one.” Gabe paused. Then he read it exactly as flat as the others. ***we're next to them. we didn't pick it. apparently nobody picks anything on this row. #RiggedRow***" },
    { t: 'p', text: "Reid arrived at a quarter past ten in a Zeta alumni quarter-zip, stopped at the edge of his tent, and looked at the arrangement like a man led blindfolded into his own birthday party." },
    { t: 'p', text: "“They put us *next* to them,” Reid said. “Next to them. Eight feet. Who do I thank. Is there a person? I want to send a basket.” He kissed Caroline, who was under the Kappa Rho canvas with a cider, and came straight on to the Lambda grill and put an arm around Wes’s neck. “Brother K. I owe this man a hamburger, and I’m paying it in brats.”" },
    { t: 'p', text: "“Brats don’t count,” Wes said." },
    { t: 'p', text: "“Brats don’t count, he says. Fine. Fine! The hamburger stands. Teo, give him two anyway.” “I can’t stay after. I’ve got the alumni thing in Indy, the big one, the steak one, I have to leave straight from my seat. I’m sorry. I’m the worst.”" },
    { t: 'set', fx: { flag: { s6RiggedLot: true, s6ReidIndy: true } } },
    { t: 'p', text: "There were two sets of cornhole boards, which was the trouble: one on each side, at regulation distance, eight feet apart and dead parallel, like a pair of bowling lanes with nobody in charge of either." },
    { t: 'p', text: "Side two had brought a referee." },
    { t: 'p', text: "It was Derek Lundgren, of Theta Mu Xi, in the striped shirt he had worn to the Sig Theta party, with a whistle on a cord. He had clearly been told by his own president to be a joke today and nothing else. He blew the whistle for everything on his own game, and then, pointedly, for things on the other one." },
    { t: 'p', text: "He blew it eight feet from Wes for twenty minutes and never once looked straight at him or said a word to him, and nobody on either side mentioned the last time they had been this close." },
    { t: 'p', text: "Juice, as acting chair of nothing, appointed a linesman. Lincoln Zhou came forward in the pledge shirt with a tape measure and the pledge book under his arm. He measured Switzerland at the south end, and again at the north, and wrote in the book, and read the entry aloud." },
    { t: 'p', text: "***The strip is 7 ft 10 in at the north end. The pledge declines to say who is encroaching.***" },
    { t: 'p', text: "A groan went up from both tents at once. It was the first thing all morning that the two sides had done together." },
    { t: 'p', text: "Then Derek blew the whistle at a Zeta throw that had not been anywhere near a line, and both tents turned, the way a room turns, to see what Kincaid would do." },
    { t: 'choice', id: 's6e12c7_mild', style: 'action', prompt: "A whistle six feet away, a striped shirt, a man who will not look at you. Both tents are watching your face. Monday is five days old.", options: [
      { tag: 'Polite', text: "“Morning, Derek.” And nothing else, all day.",
        fx: { flag: { s6Tailgate: 'morning' }, log: "Sat Nov 6, the Iowa tailgate. Derek Lundgren refereed side two in his stripes. I said “Morning, Derek.” and nothing else all day." },
        blocks: [
          { t: 'p', text: "“Morning, Derek,” Wes said." },
          { t: 'p', text: "He said it at a conversational volume, pleasantly, as a man says it to his neighbor over a fence while the neighbor is getting the paper. Derek blew the whistle at nothing. Wes nodded, as if that were an answer, and turned back to the grill." },
          { t: 'p', text: "That was all he said across the grass for the rest of the morning. Every time the whistle went, the Lambda tent glanced at him, and every time he was turning a bratwurst, or handing somebody a bun, or looking at the sky with mild interest, like a farmer. By the fourth whistle Drew had started to laugh silently into his cup." }
        ] },
      { tag: 'Polite', text: "Hold out a hot dog on a paper plate. Wait.",
        fx: { flag: { s6Tailgate: 'dog' }, log: "Sat Nov 6, the Iowa tailgate. Derek Lundgren refereed side two in his stripes. I held out a hot dog on a paper plate until somebody took it." },
        blocks: [
          { t: 'p', text: "Wes took a hot dog off Teo’s grill and put it in a bun and put the bun on a paper plate, and walked to the edge of Lambda Nu’s grass, and held it out across Switzerland toward the referee." },
          { t: 'p', text: "He did not say anything. He held it there. Derek blew the whistle at his own game and did not look at it. Wes went on holding it, at arm’s length, perfectly still, with the patience of a man feeding a deer." },
          { t: 'p', text: "It went on long enough to become unbearable for everybody but Wes. At last a Nu Psi, a sophomore in a crimson beanie who could not stand it, came to the edge of the A-D-Tau grass and took the plate out of his hand. “Okay,” she said, to nobody. “*Okay.*” She carried it back and set it down on a cooler next to Derek, who did not eat it. Nobody did. It sat there all morning with the wind on it, and both tents kept looking at it." }
        ] },
      { tag: 'Polite', text: "“Good call.” After every whistle, to no one.",
        fx: { flag: { s6Tailgate: 'call' }, log: "Sat Nov 6, the Iowa tailgate. Derek Lundgren refereed side two in his stripes. I said “Good call.” after every whistle, to no one." },
        blocks: [
          { t: 'p', text: "“Good call,” Wes said, to no one." },
          { t: 'p', text: "Derek blew the whistle again a minute later, at a bag that had landed fair." },
          { t: 'p', text: "“Good call,” Wes said, to the grill." },
          { t: 'p', text: "He said it after every one. He said it the way you say *bless you* to a stranger on a bus, warmly and without looking. By the sixth time both tents were waiting for it. By the ninth, a Theta Mu on side two said it with him, under his breath, and was elbowed by his own brother, and Derek began, visibly, to ration the whistle." }
        ] }
    ] },
    { t: 'if', cond: "(s['lambda.standing'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'lambda.standing': 1 } } } ] },
    { t: 'if', cond: "(s['wes.rep'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'wes.rep': 1 } } } ] },
    { t: 'if', cond: "(s['wes.temper'] || 0) > 0", then: [ { t: 'set', fx: { stat: { 'wes.temper': -1 } } } ] },
    { t: 'p', text: "The house watched him do it all morning. They watched him the way men watch somebody carry a full tray across a crowded room: nobody saying anything, everybody leaning a little, waiting for the sound. It did not come. It was the funniest thing any of them had seen in a week, and they could not say why, and it got funnier every time it did not come." },
    { t: 'p', text: "Across the lot, at the Zeta cooler, Hayes Albright looked up from a beer and found Wes looking back. Hayes nodded at him once. He did not say anything. It was the first thing Hayes had given him since a tent in September, and he did not give him another." },
    { t: 'p', text: "Dell had brought a travel version of the board, on a paper plate with a string through it. Around the rim, in red Sharpie, it said ***DAYS SINCE KINCAID LEFT THE HOUSE AT SPEED***, and in the middle, very large, ***5***." },
    { t: 'p', text: "“It’s harder to keep a streak on the road,” Dell said, and held his phone up. “Can I get one with it?”" },
    { t: 'choice', id: 's6e12m8_board', style: 'action', prompt: "Dell, the paper plate, a five in red Sharpie, a phone held up for the record.", options: [
      { tag: 'Play along', text: "Hold it up for the picture.",
        fx: { flag: { s6e12Board: 'hold' }, log: "Sat Nov 6, the tailgate. Dell brought the board on a paper plate. I held it up for his picture." },
        blocks: [
          { t: 'p', text: "Wes took the plate and held it up beside his face, chest high, square to the lens, the way the guys in the newspaper hold the big check. He did not smile. Dell took four pictures and studied them. “That’s the one,” he said. “You look like a man with nothing on his mind.”" }
        ] },
      { tag: 'Joke', text: "“Make it a six by tonight, Dell.”",
        fx: { flag: { s6e12Board: 'five' }, log: "Sat Nov 6, the tailgate. Dell brought the board on a paper plate. I told him to make it a six by tonight." },
        blocks: [
          { t: 'p', text: "“Make it a six by tonight, Dell,” Wes said." },
          { t: 'p', text: "“That’s not how days work,” Dell said, wounded. “It turns over at midnight. It’s a safety record. You don’t get days for asking.”" }
        ] }
    ] },
    { t: 'p', text: "Sully lowered himself onto the cooler beside the grill with the bad knee out in front of him and looked at the plate." },
    { t: 'p', text: "“Two sixty-seven days,” he said. “And you’re on five. I’m lapping you, Carmel.”" },
    { t: 'card', kind: 'time', text: "10:20 AM" },
    { t: 'p', text: "Each tent had a speaker. Side two put on the new Taylor Swift record, twelve days old and already known by heart on every porch on the row, and played “Better Than Revenge” toward the west. When that got a cheer from the wrong tent, they switched to “Mean.”" },
    { t: 'p', text: "Kappa Rho answered. Meghan Doyle, at the iPod dock, put on “You’re So Vain” and stood beside it with her arms folded, like a woman guarding a painting. Theta Mu came back with “Maneater.” It was a war conducted entirely in other people’s choruses." },
    { t: 'p', text: "Then Reid took the Zeta speaker." },
    { t: 'p', text: "He had no idea. He had no idea of anything, and he was very happy, and he wanted everybody to clap. He held the iPod up over his head as if bringing it to a podium. “Okay. *Okay.* Everybody knows this one. It’s a *tailgate.* Everybody knows the claps.”" },
    { t: 'p', text: "It was the theme from *Friends.* “I’ll Be There for You,” the Rembrandts, the whole song, from the guitar." },
    { t: 'p', text: "Under the Lambda tent, nine brothers who were bound by Teo’s law did not laugh. They did not laugh so hard that the effort could be seen from space. Juice turned around and walked, very steadily, directly into the hedge at the edge of the lot, and stayed there with his back to everybody. Gabe looked at his phone and did not scroll it. Dell studied his paper plate. Lincoln wrote something down and then crossed it out. Naveen, who had never in his life understood what was funny about anything to do with that word, did the four claps in the chorus, sincerely and on the beat, alone. Teo turned a bratwurst." },
    { t: 'p', text: "Wes and Caroline stood twelve feet apart, she under the Kappa Rho canvas and he at the grill, and did not look at each other. They did not look at each other so completely that it took both of them, and the effort showed. It showed only to the people who knew to look for it, and there were two. Sully was one. Teo, over the grill, was the other." },
    { t: 'p', text: "Reid lowered the iPod, beaming. “See? *That’s* a song.”" },
    { t: 'card', kind: 'time', text: "10:25 AM" },
    { t: 'p', text: "Reid wanted a game. Him and Care, against Kincaid and whoever. “I’ve been waiting since *March,*” he said. “I said rematch. You were there. I said it on your lawn.”" },
    { t: 'p', text: "Caroline came out from under the canvas and took a bag from him and weighed it in her hand." },
    { t: 'p', text: "“Mr. Halloran asked for a rematch in March and has never collected it,” she said. “I am collecting it for him. Mr. Kincaid’s partner that afternoon is not available.” She looked along the Lambda grill. “Mr. Sullivan will do.”" },
    { t: 'p', text: "Nobody took that up. Sully got off the cooler, knee and all, said “Mr. Sullivan will *do,*” in a tone of great injury, and took his place beside Wes." },
    { t: 'set', fx: { flag: { s6CornholeRematch: true } } },
    { t: 'p', text: "She was good and she was merciless. She threw underhand and flat, with the same small flick of the wrist she had in March and no follow-through at all, and the bags slid up the board and went in as if they had been asked politely. Reid could not hit the board and cheered for everything anyway." },
    { t: 'p', text: "Eight feet away, on the other set, Derek blew the whistle at a Theta Mu foot. Then, by reflex, at one of Sully’s." },
    { t: 'p', text: "Caroline did not turn around. She was lining up her next throw. She spoke over her shoulder to Lincoln, who was standing at the line with the tape measure as if appointed by a court." },
    { t: 'p', text: "“The Desk ruled on foot faults in September,” Caroline said. “Kindly inform the gentleman in stripes that he is citing a superseded opinion.”" },
    { t: 'p', text: "Lincoln wrote it down. He did not need to inform anybody; Derek had heard it, and the next whistle was a long time coming." },
    { t: 'p', text: "Reid and Caroline won, twenty-one to seventeen. Reid ran a lap of his own tent with both arms up. Caroline came to the end of the board and held out her hand to Wes, formally, as if at the end of a match at a club, in front of her boyfriend and two tents." },
    { t: 'p', text: "He shook it. It lasted two seconds. Her hand was cold from the wind and the bags. It was the only time they touched before dark." },
    { t: 'card', kind: 'time', text: "10:36 AM" },
    { t: 'p', text: "A Nu Psi on the other set threw wild. The bag left her hand at an angle that had nothing to do with her board, sailed over Switzerland, and landed in the grass at Wes’s feet." },
    { t: 'p', text: "Both tents stopped." },
    { t: 'p', text: "Wes looked down at the bag. He bent and picked it up. He walked it to the last blade of Lambda’s grass, squatted, and set it down on the line, squared, with both hands. Then he went back to the grill." },
    { t: 'p', text: "On side two, Lexi Voorhees already had her phone up." },
    { t: 'p', text: "Brett Kiefer, under the A-D-Tau tent, said it loud enough to carry. “Leash is working.”" },
    { t: 'if', cond: "f.s6Tailgate === 'morning'", then: [
      { t: 'p', text: "Wes did not answer him. He had said his one thing for the day at ten o’clock, and it had been *Morning, Derek,* and he was not going to spend another on Brett Kiefer. He handed Owen a bun." }
    ] },
    { t: 'if', cond: "f.s6Tailgate === 'dog'", then: [
      { t: 'p', text: "Wes looked at the paper plate on the cooler next to Derek, where the hot dog still sat with the wind on it, untouched. Then he looked at Brett, mildly, and at the plate again, and went back to the grill. Under the A-D-Tau tent somebody laughed and turned it into a cough." }
    ] },
    { t: 'if', cond: "f.s6Tailgate === 'call'", then: [
      { t: 'p', text: "“Good call,” Wes said, to no one." },
      { t: 'p', text: "Brett opened his mouth and found nothing in it. Under the A-D-Tau tent somebody laughed and turned it into a cough." }
    ] },
    { t: 'p', text: "Gabe’s phone buzzed. He read it to the grill without looking up. “Lexi Voorhees. Just now.” ***Lol okay. Kincaid just set a beanbag down like it was a baby. Somebody check that leash for a tag. #RiggedRow***" },
    { t: 'p', text: "“Like a *baby,*” Juice said, coming out of the hedge at last, with leaves on him. “He did, though.”" },
    { t: 'p', text: "Colby Ackley had been keeping score of both games on the Zeta cooler lid under the heading ***AGGREGATE***, and at ten to eleven he stood on the cooler and announced it to the lot like a bowl result. Then he typed it, and Gabe read it to the grill a minute later." },
    { t: 'p', text: "***Final from the lots. Our boards 4, their boards 2, and one bag returned by Kincaid like a library book. #ADTRASH***" },
    { t: 'p', text: "A few minutes after that Gabe made a small sound and turned the phone around so Wes could see the screen. He did not read this one out. He did not have to." },
    { t: 'phone', app: 'fb', owner: 'gabe', thread: 'News Feed', items: [
      { from: 'Shane Mulroy', text: "Lundgren called a clean game. They brought a pledge with a tape measure. Tell me again who's rigged. #RiggedRow", time: 'Sat 10:52 AM' }
    ] },
    { t: 'p', text: "Lincoln, at Gabe’s elbow, read it upside down and wound the tape back into its case. Then, still looking at the case: “Tuesday is Seventy-eight. Ruth Ann has given you Brutus. You have the dissent, and you have not read it.”" },
    { t: 'p', text: "Wes did not argue. He thought, for no reason, of two pages of legal pad folded in thirds under a stapler at the back table of the newspaper’s basement, where they had been since Tuesday night and where, as far as he knew, they still were. Then Reid was back with a brat in each hand." },
    { t: 'p', text: "“Okay, serious question, for the smart people,” Reid said, giving Wes one of the brats. “Lame duck. December. My dad says extend all of them, the tax thing, every bracket, done. Care, yours says pay for it. Brother K says what?”" },
    { t: 'p', text: "“Brother K says Dan Coats is going to inherit Evan Bayh’s parking space and complain about where it is,” Wes said. “And that you guys picked up fifty-some seats and you’re going to want all of them to have an opinion by Christmas.”" },
    { t: 'p', text: "“Sixty-some,” said Caroline, from under the canvas. “More than sixty, and there are races still being counted. You are low by a whole state’s delegation.”" },
    { t: 'p', text: "Reid looked from one of them to the other with enormous satisfaction, a brat in his hand, a man surveying his property. “*This* is why I keep you two around.”" },
    { t: 'card', kind: 'location', text: "The walk-up" },
    { t: 'p', text: "Then it was time; the lot knew it. The tents on both sides emptied toward the gates in long crimson streams that did not mix." },
    { t: 'p', text: "Reid had his seats with the old Zetas on the forty. He kissed Caroline goodbye at the Kappa Rho table as if he would not see her for a month. Then he came back to the grill one more time and put both hands on Wes’s shoulders." },
    { t: 'p', text: "“Stay boring,” he said. “I’m serious. You were so boring today. I’m proud of you.” He let go. “Straight from my seat, I’m sorry. I’ll call you from the road tomorrow.”" },
    { t: 'p', text: "He went off up the lot waving at people on both sides of the grass, and both sides waved back. He was the happiest person on the lot." },
    { t: 'p', text: "Wes put out the grill with Teo. Caroline went with the Kappa Rho tent toward the student gate without looking back, and he did not look after her, and Sully, folding the cooler, did not look at either of them." },
    { t: 'p', text: "Behind them, on an empty strip of grass between two empty tents, Derek Lundgren blew the whistle one last time, at nobody." }
  ],
  next: 'fourth_and_ten'
});
