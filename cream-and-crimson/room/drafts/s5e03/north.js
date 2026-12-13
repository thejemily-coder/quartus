// S5E03 north — "One Closing Time" — TIER-1 (Wes/Caroline). CALL #108. Thu Jun 10, 2010, 3:30 PM EDT – 11:10 PM CDT.
// The site; the Kincaid hall (the board: one clause, Ellen); I-65 north (Lafayette, the turbines at Remington, the Central line
// in Jasper County, Chicago radio from Merrillville: the parade is tomorrow); Rhett's sublet, six blocks from Wrigley.
// Seam 1: no restaging of the Cup (one clause of radio). c6 s5e03c6_pack (envelope only | Nora's CD | the nine left home in the
// work shirt). Rhett in lanyard and undershirt: "The futon is yours. The window unit is mine. The roof is the landlord's."
// Vampire Weekend "Giving Up the Gun" on Rhett's laptop (the episode's one use). c7 s5e03c7_rhett (truth | a friend | nothing).
// #108 10:50 PM CDT: ONE closing time (new observation); describe the room; "attempt work until ten and then concede";
// she will find him; "I have been told." Close on "Wes." Seam 2: ends on "she will find him."
// NEVER: a named corner; "Good night, Kincaid."; "two closing times" as new; Rhett naming Reid; Rhett texting; the iPhone 4; the robe.
// Flags: (s5RhettSublet already true on the save; not re-set), s5e3Pack, s5e3RhettTold. fx: calls.count +2 (-> 108: #107 Wed, seen; #108 tonight).
PART('north', {
  title: "One Closing Time",
  location: "Carmel; I-65 north; Wrigleyville",
  time: 'Thu Jun 10, 2010 · 3:30 PM EDT',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "At three-thirty Walt said “That’s it,” the way he said it every day, as if he were faintly disappointed in the clock. Wes coiled his wire and hung the nips on his belt and walked to the truck with the rest of them." },
    { t: 'p', text: "Beto was on the tailgate getting his boots off. He looked up at Wes, and at Wes’s face, and at the sky over Wes, which had nothing in it, and nodded as if it had told him something." },
    { t: 'p', text: "“Doc.”" },
    { t: 'p', text: "“See you Monday.”" },
    { t: 'p', text: "“Drive like your mother’s in the car.” He pulled the second boot. “Both ways.”" },
    { t: 'p', text: "Garland hung his knee pads on the cooler handle and gave him one nod, which on that site was a send-off." },
    { t: 'p', text: "At home he showered and stood in the hall in a towel, dripping on the runner, reading the board. Under Nora’s purple *MERRIMAN 10-4 SAT* was his own hand from that morning, in the black marker that was nearly dead: *Chicago, friend’s place, back Sunday.* His mother had been past it twice since. The green felt-tip was in the tray, capped, and she had written nothing under it." },
    { t: 'p', text: "The bag was on his bed. Three shirts, the jeans that were not for work, the good shoes, which were the only shoes. And in the side pocket, flat, an envelope. It had the date on it in his writing, the day it had failed, and inside it one twisted end of black tie-wire that had looked fine to him at the time and had come apart in Beto’s fingers. He had owed it since May. He had been told what drawer it was for." },
    { t: 'p', text: "He stood there with the bag open." },
    { t: 'choice', id: 's5e03c6_pack', style: 'action', prompt: "*The tie was going. The question was what else.*", options: [
      { tag: 'Just that', text: "Zip it. The envelope’s enough.",
        fx: { flag: { s5e3Pack: 'tie' }, log: "Thu Jun 10. I packed for Chicago: clothes, and the one failed tie in its envelope. Nothing else." },
        blocks: [
          { t: 'p', text: "He looked at the envelope a second longer, and zipped the side pocket over it, and then the bag. There was nothing else that needed to go. Whatever else he was bringing her he was bringing in the car, on his own, and it did not fit in a pocket." }
        ] },
      { tag: 'The CD', text: "Nora’s CD. For the drive.",
        fx: { flag: { s5e3Pack: 'cd' }, log: "Thu Jun 10. I packed for Chicago: the failed tie in its envelope, and the CD Nora burned for the car." },
        blocks: [
          { t: 'p', text: "On the dresser was the CD from Saturday, back in its paper sleeve. Nothing written on the sleeve, nothing on the disc. Nora had not said she had made it for him. She had put it in the player on I-65 and looked out the window. He put it in the bag on top of the shirts, where his hand would find it in the car." }
        ] },
      { tag: 'The nine', text: "Take the rest out of the work shirt. Leave them home.",
        fx: { flag: { s5e3Pack: 'nine' }, log: "Thu Jun 10. I packed one failed tie for Chicago. The other nine stayed home in my work shirt, where they've been since Beto put them there." },
        blocks: [
          { t: 'p', text: "The work shirt was on its hook on the back of the door, stiff with the week. He put two fingers in the pocket and the other nine were there, a little nest of black wire, *For your father,* Beto had said, and put them in. He had carried them every day since. He thought about bringing them all, the whole record, ten tries and one that held." },
          { t: 'p', text: "He left them in the pocket. One was a present. Ten was a confession. And nine of them had somebody else’s name on them, even if Beto had only been being funny." }
        ] }
    ] },
    { t: 'p', text: "He was on 65 by four-thirty." },
    { t: 'p', text: "North of Indianapolis the road went flat and stayed that way, the corn knee-high on both sides in rows as straight as if somebody had combed it. Lafayette came and went. Then the land opened up the rest of the way and there were the turbines." },
    { t: 'p', text: "He had heard about them. They stood in the fields on both sides of the interstate for miles, white, enormous, each one alone in its own square of corn, turning together but not in time, slow as men treading water. Remington. A gas station at the exit, a grain elevator, a water tower. He noted it the way you note a place you will come back through." },
    { t: 'if', cond: "f.s5e3Pack === 'cd'", then: [
      { t: 'p', text: "He had Nora’s CD in by Lebanon and had let it run, the track she had put first and then the rest, which he did not know and did not skip. Somewhere among the turbines it came round to the first one again. He let it." }
    ], else: [
      { t: 'p', text: "He had the radio on, Indianapolis, then Lafayette, then mostly static and a preacher out of somewhere near Rensselaer, and he left the preacher on because nobody else was talking." }
    ] },
    { t: 'p', text: "Two miles short of the Remington exit the dashboard clock was wrong. His phone on the seat said 4:52; the dash said 5:52. He had crossed into Central time in the middle of a cornfield, in Indiana, without a sign he noticed, and been given an hour back. He did not know what to do with an hour. He drove it." },
    { t: 'p', text: "By Merrillville every station was Chicago, and every station had one subject. A man on the AM dial said *last night* in the voice other men used for weddings. The city had announced it that morning: a parade, tomorrow, downtown, from ten. The buses. The route. Bring water. Two million, somebody said, and somebody else said three." },
    { t: 'p', text: "He had not planned for a parade. Nobody had. A month ago the napkin had said June, and twelve days ago he had told her the tenth, after work, because it was a Thursday, and the city had gone and put two million people in the middle of it." },
    { t: 'p', text: "The Ryan was stopped and then wasn’t. The skyline came up out of the haze the way it had in January, too big for the windshield. He got off where Rhett had told him and parked on the fourth try." },
    { t: 'p', text: "Six blocks from Wrigley. A brown brick three-flat with a bay on every floor. Somebody on the corner had a Blackhawks flag hung out a window like laundry, and somebody across the street had two." },
    { t: 'p', text: "Rhett Strand opened the third-floor door in an undershirt and dress trousers, barefoot, with his lanyard still round his neck. He had evidently come in from the Loop and stopped undressing at the point where the evening became interesting." },
    { t: 'p', text: "“Kincaid,” he said. “You said you might be. Strand wrote it down. Strand writes everything down. Come in, darling, before the hall gets the air.”" },
    { t: 'p', text: "It was one big room at the front and a hall going back. A Northwestern boy’s posters on the walls, curling at the corners: a Radiohead tour, a map of the Paris Métro, a print of a dog in a beret. A laptop open on the windowsill was playing Vampire Weekend, the new one, small and tinny and very pleased with itself. Under the window was a futon with a bar across the middle you could see from the door." },
    { t: 'p', text: "Rhett swept a hand down the room like a man showing a house he could not afford." },
    { t: 'p', text: "“The futon is yours. The window unit is mine.” He pointed up, at the ceiling, past it. “The roof is the landlord’s. The landlord is a Mr. Szymanski, and he has *feelings* about the roof, and he has expressed them in a laminated sign.”" },
    { t: 'p', text: "“Thanks for this.”" },
    { t: 'p', text: "“Do not thank Strand. Strand is reporting.” He held up an imaginary straw, thought better of it, and used the lanyard instead, holding the card to his mouth. “This is Rhett Strand, in a third-floor walk-up in Lakeview, where the situation is fluid. Tomorrow the Loop closes for joy. Strand’s firm has informed its staff by memorandum that it will be *open,* in the sense that the doors will not be locked. Nobody believes it. The partners have been seen buying sweaters.” He lowered the lanyard. “The towel on the chair is the good towel. Strand has one. It is yours.”" },
    { t: 'p', text: "Then he stood in the doorway to the hall with one hand on the frame and did not say anything else, which in Rhett was a question." },
    { t: 'choice', id: 's5e03c7_rhett', style: 'dialogue', prompt: "*Rhett had not asked. He was standing there not asking.*", options: [
      { tag: 'Truth', text: "“I’m here to see Caroline.”",
        fx: { flag: { s5e3RhettTold: 'truth' }, log: "Thu Jun 10, Rhett's sublet. He didn't ask who I'd come to see. I told him: Caroline." },
        blocks: [
          { t: 'p', text: "Rhett did not move for a second. Then he nodded, once, slowly, the way he had nodded to a child on a train, as if something had been confirmed that he had been told in confidence some time ago." },
          { t: 'p', text: "“The Desk,” he said." },
          { t: 'p', text: "That was the whole of it. He went down the hall, and came back with a second pillow, and put it on the futon, and went into his own room and shut the door to a crack. For Rhett Strand it was practically a vow of silence." }
        ] },
      { tag: 'A friend', text: "“A friend.”",
        fx: { flag: { s5e3RhettTold: 'friend' }, log: "Thu Jun 10, Rhett's sublet. He didn't ask who I'd come to see. I said a friend." },
        blocks: [
          { t: 'p', text: "“A friend.” Rhett tried it out. “Strand has friends, darling. Strand has a great many. Not one of them has ever required a four-hour drive. Most of them require a cab and a little light encouragement.”" },
          { t: 'p', text: "He let it sit, long enough that Wes knew he had been heard all the way down. Then he went down the hall for a second pillow and dropped it on the futon without remark." }
        ] },
      { tag: 'Nothing', text: "Say nothing. Put the bag down.",
        fx: { flag: { s5e3RhettTold: 'nothing' }, log: "Thu Jun 10, Rhett's sublet. He didn't ask who I'd come to see, and I didn't say." },
        blocks: [
          { t: 'p', text: "Wes put the bag down on the futon. Rhett looked at the bag, and then at him." },
          { t: 'p', text: "“Towels,” he said, “are in the hall closet, behind the vacuum, which does not work. The bathroom door sticks. You lift and push. Like a sonnet.” He showed him the closet. He showed him the door. He showed him, with ceremony, the cold tap that ran hot. It was how Rhett asked, and it was how he let you not answer." }
        ] }
    ] },
    { t: 'p', text: "They ate gyros out of paper on the front steps, with the whole street coming home red. A man went by in his work clothes and a Hossa jersey and high-fived a stranger without breaking stride. At nine Rhett went in to iron a shirt he said he would not need, and Wes went up and lay on the futon on the near side of the bar with his feet off the end and listened to the window unit in the other room going like a truck idling." },
    { t: 'p', text: "At ten to eleven the phone went on his chest." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Thu 10:50 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 2 } } },
    { t: 'p', text: "“Kincaid. Where are you.”" },
    { t: 'p', text: "“On a futon. In Lakeview.”" },
    { t: 'p', text: "She was quiet for a second. When she spoke again it was in the voice she used for reading something off a wall." },
    { t: 'p', text: "“It is ten minutes to eleven in Lake Forest,” said Caroline. “I am informed that it is ten minutes to eleven where you are. The desk has kept two closing times since May, and been late for both. Tonight it finds there is only the one. There is nothing to adjust. It is not sure it cares for the sensation.”" },
    { t: 'p', text: "“You can make it anyway. If it helps.”" },
    { t: 'p', text: "“It would be a correction to nothing. The desk has standards.” Something on her end creaked: a window, or a door to outside. He could hear insects, and under them, a long way off, a car horn that had not stopped since last night. “Describe the room.”" },
    { t: 'p', text: "He described the room. The futon and the bar. The Métro map. The dog in the beret. A Radiohead poster from a tour he had been fifteen for. The streetlight through the blinds in stripes on the floor. The window unit, which was Rhett’s and which he could hear through two walls, making the sound of a truck that would not commit." },
    { t: 'p', text: "“Mr. Strand has a window unit,” she said. “Naturally he has. And you are on the side of the futon without it.”" },
    { t: 'p', text: "“I’m on the side with the window.”" },
    { t: 'p', text: "“That is the same side. I have been on a futon.” A pause, which he did not fill. “The firm is to attempt work tomorrow. It has announced as much. We are to be at our desks at eight, and we shall attempt it until ten, and then we shall concede. I gather every firm in the Loop has written the same memorandum and is waiting to see who goes first.”" },
    { t: 'p', text: "“Where do I go?”" },
    { t: 'p', text: "“Downtown. Take the train in with Mr. Strand. Everyone else will be on it.”" },
    { t: 'p', text: "“And then where?”" },
    { t: 'p', text: "“And then I shall find you.”" },
    { t: 'p', text: "He looked at the ceiling. A water stain up there was shaped like nothing in particular, and he looked at it anyway." },
    { t: 'p', text: "“There’s going to be a lot of people. The radio said two million.”" },
    { t: 'p', text: "“I have been told,” said Caroline. “I have been told by the radio, and the newspaper, and my father, at length, and by a woman on the platform at Lake Forest this morning who had not been asked. I have been told there will be a great many people.” The insects. The far horn. “I shall find you, Kincaid. You are the one who stands still.”" },
    { t: 'p', text: "He could not think of a thing to say to that. He did not try very hard." },
    { t: 'p', text: "“Okay,” he said." },
    { t: 'p', text: "“Okay,” she said back, like a woman trying on a coat in a shop she did not intend to buy. Then the door on her end creaked again, coming shut. “You drove three and a half hours to lie on a bar.”" },
    { t: 'p', text: "“It’s a good bar.”" },
    { t: 'p', text: "A breath down the line that was nearly the honk and was stopped in time." },
    { t: 'p', text: "“Wes,” she said." },
    { t: 'p', text: "The phone went dark. He lay with it on his chest, and it rose and fell, and the window unit idled two walls away, and somewhere north of him, thirty miles up the lake, she was closing a door. Tomorrow two million people were going to stand in the street. He did not know where in it he would be. He knew she would find him." }
  ],
  next: 'parade'
});
