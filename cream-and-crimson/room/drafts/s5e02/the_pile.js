// S5E02 the_pile — "Son" — Mon May 17, 7:00 AM–9:40 PM, the Noblesville site, then home. USER BEAT (1), Q1.
// Walt Ziegler: "You Kincaid's?" c1 s5e02c1_walt (wes | crew | five) -> "Son." (a verdict). The hard hat with a name inked out.
// The pile: every form board since March, nails in, concrete on one face; cat's paw, flat bar, bucket. Nobody else is sent.
// Beto Salinas at the cooler at ten: "Then you're Doc." m2 s5e02m2_doc (wes | stand | pile). The cat's paw, shown once.
// Noon: Jim with the architect; nine minutes at the trailer rail; a floor drain to Walt; gone. No word to Wes, none at supper.
// Lunch: cold Chicken Wesley on white bread; "Need You Now"; the top-of-hour news, Coats and Ellsworth; Garland on both.
// Home: the hand will not close; Ellen's moleskin, nothing said about hands; Jim, the paper, the Gulf, "Hm."; Teddy's count: one.
// 9:31 PM Hannah. m3 s5e02m3_monday (next | arms | monday).
// NEVER: Jim commenting, praising, warning or explaining; Walt explaining; Wes complaining aloud; teaching; Dan/Marisol/Ray/Pruett.
// Flags: s5e2Walt, s5CrewStarted, s5BetoDoc, s5e2Doc, s5e2Monday.
PART('the_pile', {
  title: "Son",
  location: "Noblesville · the clinic site, behind the trailer",
  time: 'Mon May 17, 2010 · 7:00 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The superintendent came down the trailer stair one step at a time. He was in his fifties and built like a mailbox. His hard hat had been white once and was now the color of a tooth. He had a clipboard under one arm with a pen clipped to it, and the pen had the look of a pen that had never been taken off." },
    { t: 'p', text: "He looked at the boots first, from the toe to the top of the laces, as though they had come by themselves and he was waiting to see who belonged to them. Then he looked up." },
    { t: 'p', text: "“You Kincaid’s?”" },
    { t: 'choice', id: 's5e02c1_walt', style: 'dialogue', prompt: "*The first question of the summer.*", options: [
      { tag: 'Plain', text: "“Yes, sir. Wes.”",
        fx: { flag: { s5e2Walt: 'wes', s5CrewStarted: true }, log: "Mon May 17, 7:00 AM, the Noblesville site. The superintendent asked if I was Kincaid's. I said yes, sir, and gave him my name." },
        blocks: [
          { t: 'p', text: "“Yes, sir. Wes.”" },
          { t: 'p', text: "The man received the name as though it were a piece of mail addressed to somebody else at this address, and he would see it got there." }
        ] },
      { tag: 'Crew', text: "“I’m on your crew, sir. Whatever you’ve got.”",
        fx: { flag: { s5e2Walt: 'crew', s5CrewStarted: true }, log: "Mon May 17, 7:00 AM, the Noblesville site. The superintendent asked if I was Kincaid's. I told him I was on his crew, whatever he had." },
        blocks: [
          { t: 'p', text: "“I’m on your crew, sir. Whatever you’ve got.”" },
          { t: 'p', text: "Something happened at the corner of the man’s mouth. It was not a smile. It was a note, made to himself, about a boy who had said *whatever you’ve got* to a man who had something." }
        ] },
      { tag: 'Joke', text: "“For five more minutes. After that I’m yours.”",
        fx: { flag: { s5e2Walt: 'five', s5CrewStarted: true }, log: "Mon May 17, 7:00 AM, the Noblesville site. The superintendent asked if I was Kincaid's. I said for five more minutes, and after that I was his." },
        blocks: [
          { t: 'p', text: "“For five more minutes,” Wes said. “After that I’m yours.”" },
          { t: 'p', text: "The man looked at his watch. It was a long look, the length of a man actually counting off five minutes and finding them already spent." }
        ] }
    ] },
    { t: 'p', text: "“Son,” the superintendent said." },
    { t: 'p', text: "That was all. It was not a greeting. It came down like a gavel on a matter that had been decided before Wes got out of the car, and there was no appeal in it and no unkindness either, only finality, the way a doctor says *Hm*." },
    { t: 'p', text: "“Walt Ziegler.” He did not put out his hand; he had the clipboard in one and was reaching into the trailer’s doorway with the other. He came out with a hard hat, yellow, scuffed white along the brim. There had been a name on the front in black marker and somebody had gone over the name with more black marker until it was a bar. “Wear it. Don’t ask me whose it was. He don’t want it back.”" },
    { t: 'p', text: "He walked. Wes went after him, round the end of the trailer, past the dumpster, into the sun." },
    { t: 'p', text: "Behind the trailer was the pile." },
    { t: 'p', text: "It was every form board that had come off every footing on the lot since March. Two-by-tens, two-by-twelves, plywood in strips, every length a saw could make, thrown down as they came off in a heap as long as a car and higher than Wes’s chest. The nails were still in them, standing up out of the wood in every direction, bent and straight, double-headed, rusted at the points. One face of almost every board was crusted gray where the concrete had cured against it, in places a whole lip of it where the pour had come over the top." },
    { t: 'p', text: "“Every nail out,” Walt said. “Into the bucket. Every board scraped. Then stack it. By length. Stickers between, every course, so it dries. It gets used again or it gets sold. Either way it don’t go anywhere looking like that.”" },
    { t: 'p', text: "He pointed with the clipboard at a short rusted bar with a claw on the end of it, lying on top of the pile; at a long flat one beside it; at an orange five-gallon bucket, empty." },
    { t: 'p', text: "“Cat’s paw. Flat bar. Bucket.” He considered the bucket. “When the bucket’s full, there’s another bucket.”" },
    { t: 'p', text: "Then he went back round the trailer, and Wes heard him go up the stair one step at a time, and the door shut." },
    { t: 'p', text: "Nobody else was sent. Out on the slab he could hear men talking in two languages and steel being dropped on steel, and behind the trailer there was Wes and the pile, and the sun had found them both." },
    { t: 'p', text: "He picked up the cat’s paw." },
    { t: 'card', kind: 'time', text: "10:00 AM" },
    { t: 'p', text: "By ten he had filled a third of a bucket and learned that he had been holding the cat’s paw wrong for three hours." },
    { t: 'p', text: "He knew only that his right wrist had a heat in it like a coal set in the joint, and that the knuckle he had sunk on a man’s tooth in November had begun to talk to him again. He had sweated through his gloves by eight-thirty. He was at the water cooler at ten, wringing the right one out over the gravel, when a man came up beside him with a paper cone." },
    { t: 'p', text: "He was in his forties, short and broad, with a sweat-dark bandanna under his hard hat. On his belt a reel of tie wire turned on a spindle, and when he walked it gave out a thin small whine, like a fishing line going out. He drank the cone and filled it again and watched Wes wring the glove." },
    { t: 'p', text: "“You the doctor’s kid,” he said." },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“The Audi. Comes with the drawings, Mondays sometimes. Stands on my slab in good shoes.” He looked at Wes’s face the way you look at a car you have seen the year before in another color. “You got his chin.”" },
    { t: 'p', text: "“So they tell me.”" },
    { t: 'p', text: "“Then you’re Doc.”" },
    { t: 'choice', id: 's5e02m2_doc', style: 'dialogue', prompt: "*Doc.*", options: [
      { tag: 'Correct him', text: "“It’s Wes.”",
        fx: { flag: { s5e2Doc: 'wes', s5BetoDoc: true }, log: "Mon May 17, 10 AM, the water cooler. The crew lead decided I was Doc. I told him it was Wes. It's Doc." },
        blocks: [
          { t: 'p', text: "“It’s Wes.”" },
          { t: 'p', text: "“Sure,” the man said, comfortably. “Okay, Doc.”" },
          { t: 'p', text: "It was settled. Wes had been in the room for it." }
        ] },
      { tag: 'Let it stand', text: "Let it stand.",
        fx: { flag: { s5e2Doc: 'stand', s5BetoDoc: true }, log: "Mon May 17, 10 AM, the water cooler. The crew lead decided I was Doc. I let it stand." },
        blocks: [
          { t: 'p', text: "Wes put the glove back on, wet, and said nothing. The man nodded, as though a form had been filled in correctly and he could file it." }
        ] },
      { tag: 'Joke', text: "“My dad’s the doctor. I’m the pile.”",
        fx: { flag: { s5e2Doc: 'pile', s5BetoDoc: true }, log: "Mon May 17, 10 AM, the water cooler. The crew lead decided I was Doc. I told him my dad's the doctor and I'm the pile. It's Doc." },
        blocks: [
          { t: 'p', text: "“My dad’s the doctor,” Wes said. “I’m the pile.”" },
          { t: 'p', text: "The man laughed, one bark, surprised out of him, and spilled water down his shirt. “Okay. Pile.” He tried it again and shook his head. “No. That’s no good. Doc.”" }
        ] }
    ] },
    { t: 'p', text: "“Beto,” the man said. “Salinas. That’s my slab out there, my steel. Walt’s the boss. I’m the guy the boss yells at.” He held out a hand for the cat’s paw and Wes gave it to him." },
    { t: 'p', text: "Beto did not lecture. He turned the bar in his fist so the heel sat in his palm and his wrist was straight behind it, set the claw under a nail head, and leaned. He did not pull. The bar went over on its heel like a lever in a textbook, and the nail came up with a squeak and stood there, half out, surprised. He hit the heel once with the flat of his hand, and it was out." },
    { t: 'p', text: "“The bar works,” Beto said. “Not you. You work, you’re done by lunch. Your wrist, it’s done by Wednesday.”" },
    { t: 'p', text: "He handed it back and went off toward his slab with the reel whining on his belt. He did not look back to see whether Wes had it. He did not show him twice." },
    { t: 'p', text: "Wes had it. The next nail came out on the first lean. So did the one after." },
    { t: 'card', kind: 'time', text: "12:02 PM" },
    { t: 'p', text: "The Audi came through the gate at two minutes past noon." },
    { t: 'p', text: "Wes saw it through the gap between the trailer and the dumpster: the long silver nose, the slow way his father took a gravel lot, as though gravel had feelings. His father got out, took a white hard hat from the trunk, his own, and changed his shoes on the bumper. They were boots, twenty years old at least, oiled so many times they had gone black, creased at the flex like the palm of an old glove. Wes had lived in that man’s house for nineteen years and had never once seen those boots." },
    { t: 'p', text: "A man in a polo shirt got out of the passenger side with a roll of drawings. The architect. They walked out onto the slab, and Beto came to meet them, and they unrolled the drawings among the steel and held the corners down with their hands, and his father pointed at things." },
    { t: 'p', text: "Wes pulled a nail. He pulled another." },
    { t: 'p', text: "When the drawings were rolled up again his father did not get back into the car. He walked to the trailer and stood at the stair rail, one hand on it, and turned, and looked at the pile." },
    { t: 'p', text: "Wes knew because he looked up. He looked up once, and his father was standing at the rail with his hand on it, looking, and Wes looked down again and set the claw under the next nail and leaned." },
    { t: 'p', text: "He did not look up again. He could feel exactly where the man was, the way a catcher feels a runner leading off first without turning his head, and he could feel that he did not move. A minute. Three. He pulled a nail and dropped it in the bucket, and it rang. He scraped the gray off a board in long strokes. Six minutes. Eight." },
    { t: 'p', text: "His father did not nod. He did not lift a hand. He did not come down off the rail and walk the thirty feet across the gravel and say anything at all, not *How’s the grip,* not *Hm,* not his name." },
    { t: 'p', text: "At about nine minutes Walt came out of the trailer, and the two of them spoke. Wes heard four words of it on the wind. *That floor drain in two.* Then his father went down the stair and changed his boots on the bumper, and the car went back out through the gate as slowly as it had come in, and was gone." },
    { t: 'p', text: "Beto had come round the trailer for water. He stood with the paper cone and watched the Audi go." },
    { t: 'p', text: "“That’s him,” Beto said." },
    { t: 'p', text: "“That’s him.”" },
    { t: 'p', text: "“He always like that?”" },
    { t: 'p', text: "Wes turned the board over. “He said hello to me once,” he said. “It was Christmas.”" },
    { t: 'p', text: "Beto laughed so suddenly the water went up his nose, and went back to his slab coughing and shaking his head. Wes scraped the board. It was not true. It was close enough to true to be worth saying, and he was not sure whether that made him feel better or worse." },
    { t: 'p', text: "He ate lunch on an upturned bucket in the trailer’s shadow, which was eighteen inches wide at noon and moving." },
    { t: 'p', text: "The sack had two sandwiches in it and an apple. The sandwiches were Chicken Wesley. Cold. On white bread. Somebody had taken the tetrazzini out of the long white dish with the chip in the corner at five in the morning and spread it on Wonder Bread like egg salad and cut the crusts off, and then written a *W.* on the sack and denied it. He ate both. They were, without argument, the best thing he had ever eaten on a bucket." },
    { t: 'p', text: "Somebody’s truck by the dumpster had its tailgate down and its radio on the country station. Lady Antebellum came on, the one about a quarter after one and a phone. He did not think about a phone, or anything in particular, and the song went on thinking about it for him." },
    { t: 'p', text: "At the top of the hour the news came on. A man read it like he was reading a feed report. The Senate race: the Republican, the one who’d had the job before and gone off to Germany and Washington and come back to ask for it again, and now the Democrats’ man, the congressman from Evansville, the one who had been the sheriff down there." },
    { t: 'p', text: "An old man sat on the tailgate eating a bologna sandwich out of wax paper, long and dry as a fence post, knee pads pushed down round his ankles and a trowel beside him like a pet. He had been finishing a curb on his knees all morning. He listened with his head on one side." },
    { t: 'p', text: "“Coats,” the old man said, to nobody, when it was done. “Coats is all right. Went off to Germany and come back with a accent, but he’s all right. Man’s allowed to come home.” He chewed. “The sheriff’s all right too. I’d have the sheriff over for dinner. I just wouldn’t send him to Washington. They send a sheriff to Washington, and next thing you know he votes for the health bill, and then where are you.”" },
    { t: 'p', text: "Nobody answered him. He did not seem to require it. He folded the wax paper into a square and put it in his shirt pocket and went back to his curb." },
    { t: 'p', text: "“Garland Tuttle,” Beto said, going by. “Got a opinion on everybody and gives you both sides, so you can’t never fight him. He’s a Coats man.”" },
    { t: 'card', kind: 'time', text: "3:00 PM" },
    { t: 'p', text: "The heat was already in it, and it was only May. By two the gravel threw it back up at him, so that he was cooked from both directions. By three the boards were too hot to hold by the concrete face; the gray took the sun and kept it. He picked them up by the clean side, and then the clean side got hot too, and he picked them up anyway." },
    { t: 'p', text: "For a while he counted nails. Counting had got him through things before. He got to four hundred and stopped, because four hundred nails had made no difference to the pile that a person could see from the trailer, and a number that did not help you was only another thing to carry." },
    { t: 'p', text: "He pulled nails. He did not count them. Nobody came round the trailer. At three-thirty an air horn went on the slab, once, and the men out there began to coil hoses and throw tools into the beds of trucks, and Wes put the cat’s paw on top of the pile where he had found it, and looked at what he had done." },
    { t: 'p', text: "There was a stack beside the pile that came up to his knee. There was a bucket and a half of nails. The pile looked exactly as it had looked at seven in the morning." },
    { t: 'card', kind: 'time', text: "6:30 PM" },
    { t: 'p', text: "He could not close his right hand." },
    { t: 'p', text: "He found it out at the supper table, reaching for his fork. The fingers came in about halfway and stopped, and the sunk knuckle ached deep in the bone the way it did the day before rain. He put the fork in his left hand." },
    { t: 'p', text: "His mother got up from the table without a word and went into the laundry room and came back with a roll of moleskin and the kitchen scissors. She took the hand and turned it palm up on the tablecloth and looked at it the way she looked at an essay she had been warned about. Then she cut four pieces, one for the base of every finger but the thumb, each the size of the blister it was for, rounded the corners, and pressed them down with her own thumb, one at a time, as though she were sealing envelopes." },
    { t: 'p', text: "She did not say anything about hands. She did not say anything at all. She put the scissors back in the drawer and sat down and passed him the green beans." },
    { t: 'p', text: "His father had the *Star* folded small beside his plate. The front page had the Gulf on it, a tube they had got down into the broken pipe that was catching some of it now, though nobody would say how much. He read it while he ate. He looked, once, down the table, at the hand with the moleskin on it holding a fork in the wrong fist." },
    { t: 'p', text: "“Hm,” his father said." },
    { t: 'p', text: "It was the short one. It was the one for a thing that had come in and been seen. Then he went back to the paper." },
    { t: 'p', text: "That was all. He did not ask how the day had been. He did not mention a noon, or a rail, or a pile. He talked to Connor about when Purdue would mail the diploma, and to Teddy about a pitcher on the Reds, and to Ellen about the Hendersons’ sprinkler, and to Wes he said nothing, and Wes ate his supper left-handed and said nothing back. It was the same nothing on both sides. He was not sure which of them had started it." },
    { t: 'p', text: "Across the table, Teddy pushed up the sleeve of his T-shirt and made a single small mark on his forearm in blue ballpoint." },
    { t: 'p', text: "“One,” Teddy said, to his arm. He looked up, at his father and then at Wes, and seemed to find the number disappointing for a Monday, and pulled the sleeve down over it." },
    { t: 'card', kind: 'time', text: "9:31 PM" },
    { t: 'p', text: "He was on his bed on top of the covers with his boots still on, which his mother would have had a word about, when the phone went on the nightstand. He reached for it with the wrong hand and got it with the right one, and it hurt, and he held it anyway." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "monday still exists. not this one. you can't lift your arms. next one. go to bed, crew.", time: 'Mon 9:31 PM' }
    ] },
    { t: 'p', text: "He read it on his back with the phone held up over his face. She had not asked how it went. She had done a first night of her own, eleven to seven in the back of a rig, and she knew what a first day did to arms. She had sent a Monday and taken it back in the same breath, so that neither of them had to be the one to say so." },
    { t: 'choice', id: 's5e02m3_monday', style: 'phone', app: 'sms', thread: 'hannah', prompt: "*Go to bed, crew.*", options: [
      { tag: 'Agree', text: "next one.", sms: "next one.", time: 'Mon 9:33 PM',
        fx: { flag: { s5e2Monday: 'next' }, log: "Mon May 17, 9:31 PM. Hannah texted that Monday still exists, just not this one. I said next one." },
        blocks: [
          { t: 'p', text: "Two words. He sent them and felt the week rearrange itself round a date seven days off, without anybody having made a speech about it, and liked that very much." }
        ] },
      { tag: 'Joke', text: "can't lift my arms to argue", sms: "can't lift my arms to argue", time: 'Mon 9:33 PM',
        fx: { flag: { s5e2Monday: 'arms' }, log: "Mon May 17, 9:31 PM. Hannah texted that Monday still exists, just not this one. I told her I couldn't lift my arms to argue." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "you typed that. arms work. sleep anyway", time: 'Mon 9:34 PM' }
          ] },
          { t: 'p', text: "She had him there. He had typed it with one thumb, and the thumb had complained the whole way." }
        ] },
      { tag: 'Her word', text: "monday.", sms: "monday.", time: 'Mon 9:33 PM',
        fx: { flag: { s5e2Monday: 'monday' }, log: "Mon May 17, 9:31 PM. Hannah texted that Monday still exists, just not this one. I sent her own word back: monday." },
        blocks: [
          { t: 'p', text: "Her word, in her lowercase, with her period on it. He sent it back to her the way you hand somebody their own pen. It meant *next one* and *yes* and *I know*, and she would read all three." }
        ] }
    ] },
    { t: 'p', text: "He put the phone down. It occurred to him that he had not once all day said out loud that it was hard. Not to Walt, not to Beto, not at the table. Nobody had asked. He found he was a little pleased about that and a little worried by it, both at once, and too tired to decide which." },
    { t: 'p', text: "He undid his boots. It took a while; the hand did not want to. Then he carried them downstairs and stood them on the mat inside the back door, side by side, heels squared, because they were real ones, and real ones did not sleep on the carpet." }
  ],
  next: 'item_one_hundred'
});
