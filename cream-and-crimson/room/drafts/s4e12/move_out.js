// S4E12 move_out — "Sign Out Like a Person". Fri May 7, 9:10 AM–1:30 PM. The last final (one line), then Briscoe 4N on move-out day:
// carts, fathers, the elevator held with a box fan. A line or two apiece, in order:
// ISAIAH: Reggie Booker in the IndyGo jacket, early with the car (as Isaiah predicted Thursday); a deacon's handshake; the roommate
// goodbye: the roll of masking tape "for the new room"; "Rebound's at five-thirty at the HPER. I'm in town. You got no excuse all
// summer and I know you won't come."; "Kincaid." / "Booker." (S3E01, knowingly); Simone waves two fingers off the wheel.
// SULLY (most at risk; NO cast): "Eighty-four." aloud, in the doorway, in Tack's blue cap. Beverly; his sisters; a job his uncle found.
// "Summer's long, Carmel." m12 s4e12m12_sully (every | five | before). The 5:15 texts continue. His one thing: "Whatever it is, it
// ain't a pill problem, so you're ahead of me." TEO: East Chicago; a laminated card with the treasurer's summer number; Rule six for
// the Sienna one last time. OWEN + JULIE on 3N, the LeSabre idling below: handshake; "See you in the fall." aloud (his own text, back);
// Julie taps the third column and says "August. Before." / "Yes, ma'am." LINCOLN: one suitcase, two rice cookers; the envelope's
// instructions (installment three is in Wes's bag for Carmel); "Adjourned, in good order, with all members." NAVEEN, JUICE, TANNER: a
// line each. DANI, 1:20 PM: the key to 4N-12; "Sign out like a person."; checks key against tag; Merrillville till August; "You got my
// number. It's still ten cents a text on my end. Make 'em worth a dime." Last word: "Carmel." He carries the last box out past the dock.
// Transport (C24): Wes's own silver Accord, in the Briscoe lot; loaded; moved to Jordan for the night. No parent drives down.
// NEVER: a hug from Dani; a cast on Sully; anyone told about the bench; Kelsey; anyone asking what is wrong.
// Flags: movedOut, isaiahGoodbye, sully84, sullyPlan, s4e12Sully, owenFallSaid, daniKeys. Stats: sully.bond +1, isaiah.bond +1,
// owen.trust +1.
PART('move_out', {
  title: "Sign Out Like a Person",
  location: "Briscoe Quad · 4 North, move-out day",
  time: 'Fri May 7, 2010 · 9:10 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The last sentence of the last blue book of his first year of college went down at four minutes past nine, in the Kelley building, under a clock: a reconciliation, a figure for ending inventory, and the words *see schedule attached*, which was a lie, because nothing was attached, and he handed it in anyway and walked out into the morning with his pencil still in his hand." },
    { t: 'p', text: "Briscoe had turned inside out while he was gone. Every hall was a lane of carts and fathers. Somebody had propped the elevator door open with a box fan, which was against at least three rules, and a line of people stood waiting for it with lamps. There was a girl on the fourth-floor landing sitting on a duffel bag eating cereal out of the box. Doors stood open the length of 4 North, and through every one of them you could see a room going back to what it had been in August: a mattress, a desk, a window, nobody." },
    { t: 'p', text: "Reggie Booker was in the lot at a quarter past ten, exactly as predicted, with the engine off, in his IndyGo jacket, reading." },
    { t: 'p', text: "He came up anyway, at ten-thirty, because his son had said eleven and he did not like to be early in a way that showed. He shook Wes’s hand the way he always did, as a deacon shakes hands at the door after a service, with the other hand over the top, and said, “Wesley. You fed him?” and when Wes said he had tried, Reggie said, “That’s all a man can do with that one,” and picked up the box marked BOOKER — KEEP UPRIGHT and carried it down four flights on his shoulder as though it were empty." },
    { t: 'p', text: "Isaiah did the room last. He stood in the middle of it, turned once all the way round, and looked at the top bunk where the tape still said *say something.* to the ceiling. He did not take it down. Then he reached into his jacket and held out a roll of masking tape, the same roll, half used, the marker stuck through the middle of it." },
    { t: 'p', text: "“For the new room,” Isaiah said. “Somebody’s gotta label you.”" },
    { t: 'p', text: "Wes took it." },
    { t: 'p', text: "“Rebound’s at five-thirty at the HPER,” Isaiah said. “Every day. I’m in town. You got no excuse all summer, and I know you won’t come.” He put out his hand, and Wes shook it, and Isaiah held on one second past the handshake. “Kincaid.”" },
    { t: 'p', text: "“Booker.”" },
    { t: 'set', fx: { stat: { 'isaiah.bond': 1 }, flag: { isaiahGoodbye: true } } },
    { t: 'p', text: "From the window Wes watched him go out across the lot to a small red car with its trunk up and a sublet’s worth of boxes in the back seat. Simone was at the wheel. She saw Wes in the window, four floors up, and without taking her hand off the wheel she lifted two fingers from it, the way people do on county roads, and then she honked at Isaiah, because he was not walking fast enough." },
    { t: 'p', text: "Sully came at eleven." },
    { t: 'p', text: "He stood in the doorway in the blue Kentucky cap that was Tack’s and a size too big, the brim pushed up with one finger, both knees in their jeans and the bad one moving fine. He had cleared his own room in twenty minutes; he owned almost nothing he had not been given. He looked at the half of 4N-12 that was not done, and at Wes, and leaned on the frame." },
    { t: 'p', text: "“Eighty-four,” Sully said." },
    { t: 'set', fx: { flag: { sully84: true } } },
    { t: 'p', text: "He said it aloud, to the room, the way he had said them all since February, and then he came in and sat on Isaiah’s stripped mattress with his elbows on his knees. His sisters had driven down from Beverly that morning in somebody’s boyfriend’s car and were downstairs in the lobby buying out the vending machine. His uncle had found him a job at a lumberyard off Western Avenue. Forklift certification by June, if he could stand the class. Home by supper every night, his ma’s table, three sisters, a bathroom with a lock that did not lock." },
    { t: 'p', text: "“Summer’s long, Carmel,” Sully said. He said it to the floor. “That’s all. It’s long. Here there’s a house, there’s Tack, there’s Teo with a plate. There’s you at five-fifteen. Up there it’s my ma and a block I grew up on and every guy on it knows where to get anything.”" },
    { t: 'choice', id: 's4e12m12_sully', style: 'dialogue', prompt: "*Eighty-four. The summer is long.*", options: [
      { tag: 'Every day', text: "“Call me every day.”",
        fx: { flag: { s4e12Sully: 'every', sullyPlan: 'every' }, log: "Fri May 7, 4N-12. Sully said 84 and that the summer's long. I told him to call me every day." },
        blocks: [
          { t: 'p', text: "“Call me every day.”" },
          { t: 'p', text: "“Every day’s a lot of days, Carmel.” But he was pleased; it was in his neck. “I’ll text the number. I’ll call when it’s a bad one. You’ll know which. They got a different sound.”" }
        ] },
      { tag: 'Five-fifteen', text: "“Five-fifteen. I’ll be up.”",
        fx: { flag: { s4e12Sully: 'five', sullyPlan: 'five' }, log: "Fri May 7, 4N-12. Sully said 84 and that the summer's long. I told him five-fifteen, I'd be up." },
        blocks: [
          { t: 'p', text: "“Five-fifteen,” Wes said. “I’ll be up. I start at seven on a crew. I’ll be up anyway.”" },
          { t: 'p', text: "“You ain’t gonna be up.” Sully almost smiled. “You’re gonna be asleep with your boots on. But you’ll answer. You always answer. You answered the morning of the *race.*”" }
        ] },
      { tag: 'Before', text: "“Call me before. Not after.”",
        fx: { flag: { s4e12Sully: 'before', sullyPlan: 'before' }, log: "Fri May 7, 4N-12. Sully said 84 and that the summer's long. I told him to call me before, not after." },
        blocks: [
          { t: 'p', text: "“Call me before,” Wes said. “Not after. If it’s ever a night. Before.”" },
          { t: 'p', text: "Sully looked at him for a long moment under the brim of the borrowed cap. Then he nodded, just once, the way a man nods at a thing he knows he may not do and means to." },
          { t: 'p', text: "“Before,” he said. “Okay. Yeah. Before.”" }
        ] }
    ] },
    { t: 'set', fx: { stat: { 'sully.bond': 1 } } },
    { t: 'p', text: "He stood up and squared the cap. He had seen Wes’s face when he came in, and Wes had seen him see it, and he had sat there on Isaiah’s mattress for five minutes saying nothing about it, which for Sully was a feat of engineering. At the door he stopped." },
    { t: 'p', text: "“Whatever it is,” Sully said, “it ain’t a pill problem. So you’re ahead of me.”" },
    { t: 'p', text: "Then he went down to collect his sisters from the vending machine. Wes heard him on the stairs, *Put it back, you don’t even like those,* and a girl laughing, and the fire door." },
    { t: 'p', text: "He finished his half by noon. It did not take much. Three boxes, a duffel, a lamp, a fan, the navy blazer in its dry cleaner’s bag. The Accord took all of it, the way it had in August, with the back seat down and the lamp lying across the top like a passenger. He parked the fan in the footwell. Everything he owned in Bloomington fitted in a car that had been his sister’s and then his brother’s, and he found that he did not mind that at all." },
    { t: 'p', text: "Teo caught him on the fourth-floor landing on his second trip, with the Sienna double-parked below and his mother’s rosary hanging off the mirror. He put a laminated card into Wes’s hand. It had a phone number on it, a 317 number, and under it in Teo’s block capitals: *L.N. TREASURY — SUMMER — DREW SAYS CALL THIS ONE NOT THE OTHER ONE.*" },
    { t: 'p', text: "“In case,” Teo said. He did not say in case of what. He looked at the stairwell, at the cars below, and then at Wes, and something passed over his face and went. “Rule six,” he said. “For the Sienna. Whatever got said in that van in March, it stays in the van. All summer. I’m driving it home with it all still in there.”" },
    { t: 'p', text: "“Rule six,” Wes said." },
    { t: 'p', text: "Teo nodded once and went down the stairs two at a time to his mother’s van, where the horn was already going." },
    { t: 'p', text: "On the third floor the door to 3N was propped open with a laundry basket, and Owen Renner was coming out of it with the last box under one arm and his mother behind him. Through the stairwell window, down in the lot, a Buick LeSabre sat at the curb with its engine running and its flashers on. Julie Renner did not turn an engine off unless she meant to stay." },
    { t: 'p', text: "Owen shifted the box to his hip and put out his hand, and Wes shook it." },
    { t: 'p', text: "“See you in the fall,” Owen said. He said it aloud, at the speed of a person who had practiced talking slowly once and kept the habit; the same five words he had sent in lowercase a week ago, now with a face round them." },
    { t: 'set', fx: { stat: { 'owen.trust': 1 }, flag: { owenFallSaid: true } } },
    { t: 'p', text: "Julie had the spiral notebook in the crook of her arm, shut. She tapped it once with one finger, on the cover, about where the third column would be on the page inside, and looked at Wes over her reading glasses." },
    { t: 'p', text: "“August,” she said. “Before.”" },
    { t: 'p', text: "“Yes, ma’am.”" },
    { t: 'p', text: "She nodded, as if something had been written down in a square slow hand, and followed her son down the stairs." },
    { t: 'p', text: "Lincoln was standing in his doorway when Wes came back up, with one suitcase and the two rice cookers in a laundry bag at his feet, their cords wound round them eleven times each. The room behind him was so clean it looked as if it had been audited. He did not say goodbye; he gave instructions." },
    { t: 'p', text: "“Installment three. It is in your bag. The left pocket. I watched it go in.” He held up one finger. “Hand it to Dr. Kincaid. Not to the hall table. Not to your mother, although I have every respect for your mother. Obtain the receipt in his hand. Keep the receipt flat.” A second finger. “Installment four is due the first of June. I will mail it. You are relieved as courier for the summer. The relief is not a demotion.”" },
    { t: 'p', text: "“Understood.”" },
    { t: 'p', text: "Lincoln picked up the suitcase in one hand and the laundry bag in the other, and stood there with them, balanced, a small man very precisely carrying everything he owned in this country. “The session is adjourned,” he said. “In good order. With all members.” And he went to wait for the elevator with the fan in it." },
    { t: 'p', text: "Naveen went by with a monitor in his arms and said, “If anybody asks, I wasn’t here, I was never here, I’m a townie,” and kept going. Juice, passing the other way with a mini-fridge on a dolly, said, “Kincaid. Eat a vegetable this summer. I’m pre-med. It’s binding.” Tanner came out of his room last, with his pocket Constitution in his shirt pocket and his father’s HVAC van idling in the lot, and stopped in front of Wes and shook his hand like a candidate, which was the only way he knew how, and said, “Thanks for the controller,” and went, and did not explain, and did not need to." },
    { t: 'card', kind: 'time', text: "1:20 PM" },
    { t: 'p', text: "The lobby was almost empty by then. The carts were gone. The peppermint jar was empty, finally, with the lid off, and somebody had put a forwarding label on it as a joke. Dani was at the desk with the key box open in front of her and a clipboard, and a line of two." },
    { t: 'p', text: "He waited his turn. When it came he put the key to 4N-12 on the counter, the brass one on the blue plastic tag with the number in white, and slid it across the glass." },
    { t: 'p', text: "Dani picked it up. She turned the tag over and checked the number against her clipboard, and then the key against the number on the tag, and then the tag against the slot in the key box, the way she had once checked a package against a name, slowly, all three, so that he would see that she was doing it properly and not as a favor." },
    { t: 'p', text: "“Sign out like a person,” Dani said, and turned the clipboard round." },
    { t: 'set', fx: { flag: { movedOut: true, daniKeys: true } } },
    { t: 'p', text: "He signed. *KINCAID, W. 4N-12. 1:21 PM.* She took the clipboard back and initialed beside it, a small hard *D.C.*, and hung the key on its hook in the box." },
    { t: 'p', text: "She did not look at his face. She had not looked at it on Thursday either. She had done her one thing then, and one was what she owed, and she had paid it. She said, to the clipboard, “Merrillville till August. I’m answerin’ phones at my ma’s office, and my pop’s on second shift, so somebody’s gotta be home when Sophia gets off the bus. Gina’s got her permit. God help the Region.”" },
    { t: 'p', text: "“God help the Region,” he said." },
    { t: 'p', text: "“You got my number.” She closed the key box. “It’s still ten cents a text on my end. Make ’em worth a dime.”" },
    { t: 'p', text: "There was a pause, and in it there was nothing she was going to say and nothing he was going to say, and both of them knew it, and that was all right. She had never in her life wasted a sentence on him that she could keep." },
    { t: 'p', text: "“Carmel,” said Dani Castellano." },
    { t: 'p', text: "It was the last word she said to him that year. It was only the name of a town." },
    { t: 'p', text: "He went out the back, because the Accord was in the far corner of the lot and it was shorter, and because it was the way he had gone all year. Down the hall past the laundry, through the door with the sign that still said BACK DOOR IS A FIRE DOR, onto the loading dock. There was the yellow gouge in the bumper where the futon frame had gone in in August. There was the place where she had stood in March with two coffees and in April with a bad one. It was a concrete dock behind a dormitory and nothing more. He stood on it for about as long as it takes to count to ten, and then he went down the steps and across the lot to the car, and moved it to Jordan Avenue, behind the house, where it would be in the morning." }
  ],
  next: 'the_buick'
});
