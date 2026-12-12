// S5E02 the_week — "Nobody's Son" — Tue May 18–Fri May 21, the site, lunch breaks, the mudroom. USER BEAT (1); THREADS.
// Tue: day two in the body; the grammar of nails; stacking by length (the pegboard, by SIZE); Sully 95. Lunch: the Fifth Paper's banner and
// the unanswered reader comment. Wed: Arizona on the radio; Beto's birth certificate in a sandwich bag; m4 s5e02m4_beto (ask | water | law);
// "You asked. Most of them just turn the radio up." Doug's practice-week text (Wed 2:10 PM), answered Thu lunch; "doug is lapping you."
// Thu 4 PM: Jim at the fence, public side, alone; "Doc. Your Christmas." Fri: the stack at 2:20; Walt's second "Son."; the one sentence;
// "Monday you're with Salinas. Steel." Beto teaches the tie; eleven before one holds; ten in the shirt pocket, "For your father."
// 6 PM: the tin of mink oil, no note. Supper: Jim asks Connor about a lease. Night: the boots oiled on the back step (twice).
// NEVER: Jim speaking to or about Wes's work; "proud"; Wes answering the comment; the paper's author named or hinted; Beto as a sermon; a slur.
// Flags: s5JimTested, s5OffThePile, s5MinkOil, s5ReaderComment, s5e2Beto. fx: fatherSon +1 (unconditional, capped); m4 "law" wes.politics -1.
PART('the_week', {
  title: "Nobody’s Son",
  location: "Noblesville · the clinic site",
  time: 'Tue May 18, 2010 · 5:15 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "On the second morning his body sent him an itemized bill." },
    { t: 'p', text: "It began at the hand and went on into territory he had not known he owned: the forearms, a cord down each shin from crouching, a knot between the shoulder blades. He lay in the dark taking inventory, and the phone lit on the nightstand, and it was a quarter past five, and it was Sully." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "95.", time: 'Tue 5:15 AM' },
      { from: 'wes', text: "95.", time: 'Tue 5:15 AM' }
    ] },
    { t: 'p', text: "He was already awake for it. That was new. All year Sully had been the only one of them up at that hour; now there were two. Wes thought Sully would have liked to know it, and did not tell him, because the number was the whole message and always had been." },
    { t: 'p', text: "By nine on Tuesday he had learned that nails had a grammar." },
    { t: 'p', text: "The double-headed ones had been made to come out, a second head above the first for the claw to bite, and they came up almost polite. The sixteens had been driven flush by some man in March in a hurry, and those you dug for. And the bent ones, folded over into the grain, fought; you had to straighten them before you could pull them, and they fought you on that too. He began to know them by the sound they made coming out." },
    { t: 'p', text: "He stacked the clean boards by length, long face down, a sticker every four feet between the courses. Walt had said *by length* and nothing else. But there was a list inside the garage door at home that said *pegboard by SIZE*, underlined, in green, and a boy who grew up looking at that wall could not put a twelve-footer on top of an eight. Nobody had asked for square ends. He squared them." },
    { t: 'p', text: "At noon he sat on Garland’s tailgate, which Garland had silently allowed, and ate left-handed and opened Safari with his thumb." },
    { t: 'p', text: "He looked at the Fifth Paper every day. At home it had been mornings, at the counter, with his cereal. On the site it had moved to noon, because at noon nobody was watching the pile." },
    { t: 'phone', app: 'news', owner: 'wes', thread: 'The Fifth Paper', items: [
      { from: 'The Fifth Paper', text: "SUSPENDED THROUGH FALL 2010.", time: 'Fri Apr 30, 4:02 PM' },
      { from: 'anonymous', text: "so who's watching zeta this summer", time: 'Sun May 16, 11:47 PM' }
    ] },
    { t: 'p', text: "The banner had not moved. It was eighteen days old and still one line, and still had not got an adjective in it." },
    { t: 'p', text: "But under it, new since the weekend, there was a comment. One. No name, no capital, no question mark, so that it did not quite ask; it lay under the banner like something left on a porch by a person who had not rung the bell." },
    { t: 'p', text: "He read it twice." },
    { t: 'p', text: "He did not answer it. It was not his paper. He knew whose it was, and had known since September, from a semicolon, and that was why his thumb stayed off the little box that said *Leave a reply*. A paper that had decided to hold its breath did not need a man on a tailgate in Noblesville breathing for it." },
    { t: 'set', fx: { flag: { s5ReaderComment: true } } },
    { t: 'p', text: "He shut the browser. He ate the apple. He went back to the pile." },
    { t: 'card', kind: 'time', text: "Wed May 19 · 10:40 AM" },
    { t: 'p', text: "On Wednesday Beto set up on the end of Wes’s pile with a coil of wire and an armful of bar to tie into mats, because the pile was a good height for a bench. He worked and talked at once. He never seemed to stop doing either." },
    { t: 'p', text: "The radio was on Garland’s tailgate. Between two songs the news came round, and there was a piece about Arizona: the law the governor out there had signed in April, and the people suing over it, and a city somewhere that had voted not to do business with the state." },
    { t: 'p', text: "“What’s that one about?” Wes said. He had heard of it. He had not, he found, ever heard anybody talk about it who was not on television." },
    { t: 'p', text: "Beto did not stop tying. “You don’t know?”" },
    { t: 'p', text: "“I know what the radio says.”" },
    { t: 'p', text: "“Okay. The radio.” He cut a tail of wire with the nips and it pinged off somewhere into the gravel. “The radio says now in Arizona, a cop stops you for whatever, a taillight, and he don’t like how you look, he can ask for your papers. To see are you supposed to be here.” He twisted, cut. “Me, I was born in Brownsville. Texas. You know where’s that?”" },
    { t: 'p', text: "“The bottom.”" },
    { t: 'p', text: "“The bottom. You go any lower you need a boat. I been in Indiana twenty years. My kids talk like Garland. My wife makes a sugar cream pie better than his wife’s, and his wife knows it. And since April I got my birth certificate in the glove box of my truck. My own truck. In Hamilton County, Indiana. In a sandwich bag. Because my cousin, out in Mesa, he says now they can ask. If they don’t like how you look standing on a slab tying steel.”" },
    { t: 'p', text: "Across the gravel, Chuy, who was twenty-two and Beto’s sister’s son and tied steel faster than anyone on the crew and talked about it more, laughed out loud from the slab. “He didn’t laminate it,” Chuy called. “Twenty years in this country and he don’t laminate nothing. He *bags* it. He bags everything. He bags his *sandwiches.*”" },
    { t: 'p', text: "“A bag is waterproof,” Beto said, with dignity." },
    { t: 'p', text: "On his knees at the curb, Garland Tuttle sat back on his heels and thought about it. “Law’s the law,” he said. He thought about it some more. “I wouldn’t care to be asked for mine, though. I don’t know where mine is. I believe Wanda’s got it. I couldn’t tell you if I was born.” He went back to the curb." },
    { t: 'choice', id: 's5e02m4_beto', style: 'dialogue', prompt: "*A sandwich bag in a glove box in Hamilton County.*", options: [
      { tag: 'Ask', text: "“What do you do about it?”",
        fx: { flag: { s5e2Beto: 'ask' }, log: "Wed May 19, the site. Beto keeps his birth certificate in his glove box since the Arizona law. I asked him what he does about it." },
        blocks: [
          { t: 'p', text: "“What do you do about it?”" },
          { t: 'p', text: "Beto shrugged, a big slow shrug that used both shoulders and the reel. “I tie steel. I vote in November. I keep the bag in the glove box.” He cut a tail. “And I don’t go to Arizona. My cousin, he tells me it’s beautiful. I say, good. Send me a picture.”" }
        ] },
      { tag: 'Listen', text: "Listen. Hand him the water.",
        fx: { flag: { s5e2Beto: 'water' }, log: "Wed May 19, the site. Beto keeps his birth certificate in his glove box since the Arizona law. I listened, and brought him water." },
        blocks: [
          { t: 'p', text: "Wes did not say anything. He went to the cooler and filled two paper cones, and came back and held one out." },
          { t: 'p', text: "Beto looked at it for a second. Then he took it and drank it all at once with his head back and crushed the cone in his fist and put it in his pocket, because Walt did not care for paper on the gravel." }
        ] },
      { tag: 'Opinion', text: "“It’s a bad law.”",
        fx: { stat: { 'wes.politics': -1 }, flag: { s5e2Beto: 'law' }, log: "Wed May 19, the site. Beto keeps his birth certificate in his glove box since the Arizona law. I told him it's a bad law." },
        blocks: [
          { t: 'p', text: "“It’s a bad law.”" },
          { t: 'p', text: "“Tell Arizona,” Beto said. “I been telling Arizona. Arizona don’t call me back.” But he looked at Wes sideways for a second, the way he had looked at the boots on Monday, adjusting something." }
        ] }
    ] },
    { t: 'p', text: "Then Beto pointed at him with the nips." },
    { t: 'p', text: "“You asked,” he said. “Most of them just turn the radio up.”" },
    { t: 'p', text: "He went back to his slab with the wire. Garland’s radio went on to the weather, which was going to be hot, and then to a song, and nobody turned it up." },
    { t: 'p', text: "At ten past two his phone went in his pocket. He did not look at it until the air horn at three-thirty, sitting in the Accord with the door open and the air conditioner roaring at nothing." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "practice report from the booth. the car you have never heard of is very quick in the heat and very miserable in traffic. same as me", time: 'Wed 2:10 PM' },
      { from: 'Doug', text: "i carry coffee up four flights to a booth with a lanyard on. the lanyard says CREDENTIAL. i have never been so happy to be described by a noun", time: 'Wed 2:11 PM' },
      { from: 'Doug', text: "nobody has asked me to stop talking yet which is how i know its going well", time: 'Wed 2:11 PM' }
    ] },
    { t: 'p', text: "You did not read Piper’s texts, exactly. You heard them, in a voice that came over the top of a crowd at a slight angle, and you could not hear them without grinning. He grinned, with concrete under his fingernails. Then he went home and fell asleep at nine and did not answer it." },
    { t: 'p', text: "He answered it Thursday, at lunch, on Garland’s tailgate." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'wes', text: "tell the lanyard it suits you. i can tell from here", time: 'Thu 12:14 PM' },
      { from: 'Doug', text: "doug writes back the same day. doug is lapping you", time: 'Thu 12:15 PM' },
      { from: 'Doug', text: "(the lanyard says thank you)", time: 'Thu 12:15 PM' }
    ] },
    { t: 'p', text: "Fair. He had been lapped since April. He went back to the pile, which was more a stack now than a pile; you could see that from the trailer, if anybody had been looking from the trailer." },
    { t: 'card', kind: 'time', text: "Thu May 20 · 4:00 PM" },
    { t: 'p', text: "On Thursday the crew stayed late to finish a pour, and at four o’clock Wes was still behind the trailer with the last third of the pile when Beto, going by with a hose over his shoulder, said, without stopping or lowering his voice:" },
    { t: 'p', text: "“Doc. Your Christmas.”" },
    { t: 'p', text: "Wes looked up." },
    { t: 'p', text: "His father was at the fence." },
    { t: 'p', text: "He had not come in. The Audi was on the shoulder of the county road, and his father stood on the public side of the chain-link, alone, in shirtsleeves, his hands in his pockets. He was looking at the stack. Not at Wes. He looked at it from one end to the other the way you would read a line of print, the whole length, without hurrying." },
    { t: 'p', text: "Wes looked down. He set the claw. He leaned on it and the nail came up, and he hit the heel with his palm, and it was out. He dropped it in the bucket, and it rang." },
    { t: 'p', text: "When he looked up again the Audi was gone, and a little dust hung over the shoulder where it had been." },
    { t: 'p', text: "Nobody said anything about it. Beto did not look round. That night at supper his father talked about the price of mulch and a patient who had brought him a jar of honey. Teddy kept the count. It was two." },
    { t: 'card', kind: 'time', text: "Fri May 21 · 2:20 PM" },
    { t: 'p', text: "He lifted the last board off the ground at twenty past two on Friday." },
    { t: 'p', text: "It was a four-foot two-by-four with one bent nail in it. He pulled the nail, scraped the gray, laid it on the short stack, squared its end, and stood back." },
    { t: 'p', text: "Where the pile had been there was a rectangle of pale flattened gravel. Beside it stood six stacks, six lengths, the sixteens at the far end and the fours by the dumpster, stickered, level, every end square, so that from the trailer it looked like a flight of stairs built by somebody who had never been told what stairs were for. The nail buckets stood in a row, five of them, full, with a board laid across their tops so nobody would kick one over." },
    { t: 'p', text: "On Garland’s radio Miranda Lambert was singing the one about going back to the house she grew up in. It had been on all week. He had not, until now, listened to the words." },
    { t: 'p', text: "Walt came round the end of the trailer with the clipboard." },
    { t: 'p', text: "He looked at the stack for a long time, longer than Wes had seen him look at anything. He walked down one side of it and touched the end of a sixteen-footer with two fingers, as though checking it was square, and it was. He looked at the buckets, and the board across the buckets." },
    { t: 'p', text: "Then he took the pen off the clipboard. Wes had not known it came off. He wrote something, three or four words, and clipped the pen back." },
    { t: 'p', text: "“Son,” Walt said." },
    { t: 'p', text: "It was the same word. It was not the same sentence. On Monday it had come down like a gavel. Today it came down the same way, from the same height, and it meant that the matter had been reviewed, and the man in charge had reconsidered, and the sentence was commuted, with time served." },
    { t: 'p', text: "Walt looked off toward the gate, toward the county road, toward the place on the shoulder where an Audi had been parked yesterday at four o’clock. He seemed to think about whether to say the next thing. He was not a man who said next things." },
    { t: 'p', text: "“Your daddy told me to give you the job I’d give a man I wanted to quit,” Walt said. “I told him I don’t do favors. He said, ‘Then do him that.’”" },
    { t: 'p', text: "He let it stand there between them on the gravel for exactly as long as it took to be heard." },
    { t: 'p', text: "“Monday you’re with Salinas,” Walt said. “Steel.” And went back round the trailer, and up the stair, one step at a time, and the door shut." },
    { t: 'set', fx: { flag: { s5JimTested: true, s5OffThePile: true } } },
    { t: 'p', text: "Wes stood there with the flat bar in his hand. He did not know what his face was doing. There was nobody behind the trailer to see it." },
    { t: 'p', text: "He had thought, all week, that a pile was what you gave the new man, and the new man happened to be his father’s. He had not thought that his father had stood in that trailer before Monday and asked for the worst there was. And then driven out twice to look at it, and said nothing, not to him, not at the table, so that whatever happened behind this trailer would belong to nobody but the one who did it. *Then do him that.* He had done it by doing nothing at all where anybody could see." },
    { t: 'p', text: "He raked up the nails." },
    { t: 'p', text: "Beto found him at three with a reel of wire in one hand and a pair of nips in the other." },
    { t: 'p', text: "“Come on, Doc. You got one hour. I’m not waiting till Monday to find out you’re stupid.”" },
    { t: 'p', text: "Out on the slab, in the full sun, Beto showed him the tie. A snap tie first, for where two bars crossed flat: wire under the crossing, up, the ends twisted back on themselves with the nips, two turns, cut. Then a saddle, for corners, a loop that went over and round and under like a man swinging a leg over a horse. Beto’s hands did it so fast it was not a knot, it was a sound. *Shhk.*" },
    { t: 'p', text: "“Don’t choke it,” Beto said. “You’re not mad at it.”" },
    { t: 'p', text: "Wes choked it. The wire snapped at the twist. The next held for one second and went slack, like a handshake from somebody who did not mean it. He tied the fourth too loose and the fifth too tight and the sixth, somehow, round the wrong bar. Chuy came over to watch with his arms folded and the face of a man watching a dog try to climb a ladder." },
    { t: 'p', text: "The eleventh one held." },
    { t: 'p', text: "He knew it before he let go. The nips turned it twice and it seated, with a small dry sound, *tk*. He put his boot on the bar and pushed, and the crossing did not move." },
    { t: 'p', text: "Beto bent and looked at it. He did not say good. He went down the line with his nips and cut out the other ten, *snip, snip,* and collected them in his palm, ten little twisted ends of black wire, and dropped them in the pocket of Wes’s shirt." },
    { t: 'p', text: "“For your father,” Beto said." },
    { t: 'p', text: "And the air horn went." },
    { t: 'card', kind: 'time', text: "6:05 PM" },
    { t: 'p', text: "He came in through the garage with the cooler, and the mudroom bench was not empty." },
    { t: 'p', text: "There was a tin on it, flat and round, a little larger than a can of shoe polish, with MINK OIL on the lid. It was new; the seal round the lid had not been broken. It sat in the exact place where the boots had stood on Monday morning, squared to the edge." },
    { t: 'p', text: "There was no note on it." },
    { t: 'p', text: "He turned it over, because he was his mother’s son. A price sticker, and nothing else. He held it for a while. Then he put it in the shirt pocket that did not have the ten bad ties in it, so that he was carrying both, one over each side, and went in to supper." },
    { t: 'if', cond: "(s['fatherSon'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'fatherSon': 1 } } } ] },
    { t: 'set', fx: { flag: { s5MinkOil: true } } },
    { t: 'p', text: "At supper his father asked Connor about the lease in Columbus. Whether the deposit was in writing. Whether Connor had read the part about the lawn. Connor had not. His father said *Hm* in the voice that meant he would be reading it tonight, and Teddy marked it on his arm, and nobody said one word about a pile, or a fence, or a tin. Wes’s hand closed on the fork now. Nobody remarked on that either." },
    { t: 'p', text: "That night, after the house had gone up, he sat on the back step with the boots between his feet and one of his mother’s dead dish towels, the one with the burn on it from Easter, and broke the seal on the tin." },
    { t: 'p', text: "It smelled like the inside of a catcher’s mitt. He worked it in with two fingers and then the towel, in small circles, the toes, the creases, the seams, the heel. The brown went dark under his hands. When he had done both he looked at them under the porch light and did them both again, from the toes, because once had not seemed like enough of an answer." },
    { t: 'p', text: "The ten ties shifted in his shirt pocket when he leaned. The Hendersons’ sprinkler came on across the circle and began ticking round in the dark. He sat there with oil on his hands and the boots shining on the step, and did not go in." }
  ],
  next: 'a_mile_east'
});
