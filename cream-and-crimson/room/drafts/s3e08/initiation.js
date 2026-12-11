// S3E08 initiation — "Brother Kincaid". Group C (Opus). SET PIECE. heat 0.
// Fri Feb 19: 5:15 AM Sully "seven." / "seven." Then dusk (6:40 PM), the house dark; Tack runs it (he asked; Colin let him). THE RITUAL IS
// NOT TRANSCRIBED: the stairs in the dark; the chapter-room floor cold through dress socks; a candle; one question asked three times (not
// quoted); a hymn in Latin, unnamed (the Latin he heard through a floor in January); the 1962 pin from Fort Wayne in a 1962 envelope inside
// a 2010 one. e8c6_watch ★ watchRitual: ANSWER "On." (wrist) / GIVE [canon] (tack; Tack holds it in his fist through the oath; returns it
// without a word at the kitchen door; tack.bond +2, clamp 17). The kitchen (eggs, the cast iron nobody washes; Brick's onions; Sully
// "Seven." "Seven."; Teo answers to "Matteo" once; Colin "Brother Kincaid. For the minutes."; Brick: GIVE "I've never seen you without
// it." / ANSWER "On. Christ."). Drew: the front-door key and the 2010-11 live-in card. e8m11_ring (keyRing mitt|accord). e8c7_livein ★
// liveIn: SIGN / SIGN AND ASK [canon] "Is there going to be a house?" -> Tack: "House is where the men are, Catcher. The rest is lumber."
// (on SIGN, said anyway, to the eggs). Phones: Kelsey 9:58; Jim 10:14 "Proud of you." (his first text ever) e8m5_proud (jimProud
// thanks|tack|called; 10:31 second text on called); Nora 10:20 e8m6_shake (noraShake yes|paperwork); Ellen 10:22 (photo by Lincoln).
// GIVE road: the first kitchen photograph has the pale band (taken at the door as the watch comes back). Facebook album by 11:47.
// Fixed: fatherSon +1 (clamp 20) -> 14; lambda.standing +1 (clamp 20) -> 10; wesInitiated true. Ends in the kitchen by 11:50.
// Audit: no hazing, humiliation or forced drinking on any road; nothing of the ritual quoted; watch back on before the kitchen proper;
// no Caroline; Kelsey not present; "June" not said; the stakes seen, not explained.
PART('initiation', {
  title: "Brother Kincaid",
  location: "Phi Lambda Nu · the stairs, the chapter room, the kitchen",
  time: 'Fri Feb 19, 2010 · 5:15 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "seven.", time: 'Fri 5:15 AM' },
      { from: 'wes', text: "seven.", time: 'Fri 5:15 AM' }
    ] },
    { t: 'p', text: "Boring again. On purpose. He went back to sleep with the phone on his chest." },
    { t: 'card', kind: 'time', text: "6:15 PM" },
    { t: 'p', text: "He dressed in 4N-12 with the door shut: the white shirt, ironed on both sides; the gray trousers; the navy coat from the Carmel High banquet that was a size and a half too hopeful in the shoulders and that Ellen had said he would grow into, which he had, a little. The tie had spent the night on the bedpost. He had not trusted himself to make another knot like it, so on Thursday he had loosened it and lifted it off over his head, as you take off a medal, and hung it up whole. Now he put it back on the same way and drew it up, and it sat where it had sat, small and straight." },
    { t: 'p', text: "The key on the bootlace was under the shirt. The watch was on his wrist." },
    { t: 'p', text: "Isaiah, at his desk with a highlighter, looked up once and looked at all of it, the coat and the knot and the face above them." },
    { t: 'p', text: "“Go on,” Isaiah said, and went back to his highlighting, which was the whole of his speech, and was enough." },
    { t: 'card', kind: 'time', text: "6:40 PM" },
    { t: 'p', text: "The house on Jordan Avenue was dark. Every window. Even the porch light was off, for the first time since he had known it, and the white columns stood up out of the snow with nothing on them, like a house in a photograph of a house. Across the street Zeta was lit from top to bottom and loud, getting ready for a night of its own. Lambda Nu showed nothing at all. It looked shut. It looked, if you did not know better, abandoned, and Wes stood on the walk in his coat and tie at dusk and knocked on his own front door." },
    { t: 'p', text: "Tack opened it." },
    { t: 'p', text: "He was in a coat and tie himself, and without the cap, which was rarer. He had a candle in one hand that was not lit. He did not say anything. He looked at Wes the way he had looked at the light in the corridor, as though checking that it worked, and stood back to let him in." },
    { t: 'p', text: "In the hall Colin was a shape by the foot of the stairs. He spoke very low, so that it was only for one person." },
    { t: 'p', text: "“He asked to run it. It’s his last. I said yes before he’d finished asking.”" },
    { t: 'p', text: "Then the shape was gone, up into the dark, and it was only Tack." },
    { t: 'p', text: "What happened after that, the house keeps. It always has." },
    { t: 'p', text: "There were the stairs, in the dark, with his shoes left at the bottom of them in a row with nobody else’s, and Tack’s hand flat between his shoulder blades, not pushing, only there, the way it had been on the ladder. There was the cold of the chapter-room floor coming up through his dress socks, old boards that had been waxed by pledges since Truman and had kept every winter in them. There was a candle, one, lit from a match he heard struck and did not see, and in its light only the near edge of things: the front table, a cloth on it, a man’s folded hands. Beyond that, all round him, close, the house. He could not see them. He could hear them breathe. Thirty men in a dark room breathing is a sound like weather." },
    { t: 'p', text: "There was a question. Tack asked it. It was short, and it was asked three times, in the same words each time, and each time it was a different question, because of what he had answered the time before. He answered all three. He would not have told anyone what he said if they had asked him, and nobody would ever ask." },
    { t: 'p', text: "And there, by the candle, before the next thing, with the whole chapter in the dark around them, Tack stopped. It was not in the order of things. Wes knew that from the way the room changed: thirty men who knew what came next, and this was not it. A board creaked somewhere at the back. Somebody stopped breathing to listen." },
    { t: 'p', text: "“Watch check,” Tack said." },
    { t: 'choice', id: 'e8c6_watch', style: 'action', prompt: "*In front of all of them. Off the script.*", options: [
      { tag: 'Answer', text: "“On.”",
        fx: { flag: { watchRitual: 'wrist' } },
        blocks: [
          { t: 'p', text: "“On.”" },
          { t: 'p', text: "He said it at an ordinary volume, the way he had said it in a barn and a bunker and a kitchen and on a porch, and it went out into the dark room and the room did not know what it had heard." },
          { t: 'p', text: "Three of them did. He felt it rather than saw it, the way you feel a draft: something gone still at the front table where Colin was, and something on his left where Sully was, and, at the back by the window, a big man shifting his weight off one foot and onto the other. Three, out of thirty. Then Tack nodded, once, and the order of things came back." }
        ] },
      { tag: 'Give', text: "Take it off and hand it to him.",
        fx: { flag: { watchRitual: 'tack' } },
        blocks: [
          { t: 'p', text: "He took it off." },
          { t: 'p', text: "His fingers knew the buckle in the dark: the tongue, the keeper, the hole that was his. He drew the strap through and the watch came off his wrist warm, and he held it out across the candle." },
          { t: 'p', text: "Tack took it. He closed his fist around it, the whole thing, face and strap, and held the fist against his own chest, low, the way a man holds something in a crowd. He did not look at it. He did not put it in a pocket. He kept it in his hand." },
          { t: 'p', text: "Nobody else had held it since December. His wrist felt light, and cold where the strap had been, and he was aware of it the whole time after, a band of air." },
          { t: 'if', cond: "(s['tack.bond'] || 0) < 17", then: [ { t: 'set', fx: { stat: { 'tack.bond': 1 } } } ] },
          { t: 'if', cond: "(s['tack.bond'] || 0) < 17", then: [ { t: 'set', fx: { stat: { 'tack.bond': 1 } } } ] }
        ] }
    ] },
    { t: 'p', text: "Then the oath. It was not long. He said it after Tack, a line at a time, and it was in English, and he meant it, which surprised him only by how little it surprised him." },
    { t: 'if', cond: "f.initWatched === 'stayed'", then: [
      { t: 'p', text: "Then the room sang. It sang in Latin, all of it at once out of the dark, low, thirty men who could not sing doing it anyway, and badly, and as one. He had heard it before. He had heard it in January, from the far end of the porch rail, in the cold, through the bay window, while two other men went up the stairs he had just come up. He had sat outside it then. He stood inside it now and did not know the words, and nobody expected him to, and he found that it did not matter in the least." }
    ], else: [
      { t: 'p', text: "Then the room sang. It sang in Latin, all of it at once out of the dark, low, thirty men who could not sing doing it anyway, and badly, and as one. He had heard it before. He had heard it in January, through a floor, from a bunker, with a bowl of chili on his knees and a football game with the sound down, while two other men went up the stairs he had just come up. He had sat outside it then. He stood inside it now and did not know the words, and nobody expected him to, and he found that it did not matter in the least." }
    ] },
    { t: 'p', text: "Colin came to the candle with an envelope." },
    { t: 'p', text: "It was two envelopes. The outer one was new, a long white business envelope with a Fort Wayne postmark from last week and the chapter’s address typed on it by somebody who still used a typewriter on purpose. Out of it Colin drew another, small and soft and the color of weak tea, with a four-cent stamp on it and a postmark from 1962, a jeweler’s return address in Attleboro, Massachusetts, and a name on it that was not Wes’s. Colin opened that one too. He tipped it, and a pin came out into his palm." },
    { t: 'p', text: "It was small and gold and plain. The letters on it had been worn soft at the edges by forty-eight years of somebody’s lapels." },
    { t: 'p', text: "Tack pinned it on him. His big hands were slow and very careful with the clasp, the way they were careful with a seed, and Wes stood still for it and looked at nothing, at the candle, at the dark, and felt the small weight of it go through the cloth over his heart." },
    { t: 'if', cond: "f.watchRitual === 'tack'", then: [
      { t: 'p', text: "Tack’s left hand stayed a fist the whole time. He did all of it, the clasp and the pin and the hand on Wes’s shoulder after, with his right." }
    ] },
    { t: 'p', text: "Then the lights came on. All of them, everywhere, at once, and the chapter room went white, and there they all were, thirty men in coats and ties blinking at each other, and somebody at the back was already cheering, and the house came down on him from every side." },
    { t: 'card', kind: 'time', text: "9:40 PM" },
    { t: 'if', cond: "f.watchRitual === 'tack'", then: [
      { t: 'p', text: "Tack gave it back at the kitchen door." },
      { t: 'p', text: "He stopped in the doorway with the house pouring past them into the light and the smell of butter, and held out his fist, and opened it. The watch lay in his palm, warm through, face up. He did not say anything. Wes took it, and in the second before he got it buckled, standing in the doorway in his coat with his left cuff pushed back and the strap in his fingers, a flash went off." },
      { t: 'p', text: "Lincoln was on the step stool by the pantry, with the D90. He had been let in the back door by Teo half an hour before, as photographer of record, a post he had created himself that afternoon. He lowered the camera and looked at the screen on the back of it, and frowned, and showed it to nobody." },
      { t: 'p', text: "The watch went on. The buckle, the keeper, the hole that was his. It had been thirty minutes." }
    ], else: [
      { t: 'p', text: "Lincoln was on the step stool by the pantry, with the D90. He had been let in the back door by Teo half an hour before, as photographer of record, a post he had created himself that afternoon. The flash went off as Wes came through the kitchen door, and again, and Lincoln looked at the screen on the back of the camera and nodded at it, as at a witness who had given a good account." }
    ] },
    { t: 'p', text: "The kitchen at Lambda Nu was the biggest room in the house that anybody used, and it was full. Tack had gone straight to the stove, coat off, tie still on, sleeves rolled, and had the cast-iron pan on the big burner: his mamaw’s pan, the one nobody was allowed to wash, with a theology. He was breaking eggs into it two at a time, one-handed, from a flat of thirty that somebody had bought and nobody had paid for. Butter went in on top. It was the only sound for a second, the butter, and then the whole room started talking at once." },
    { t: 'p', text: "Brick was crying. He was standing by the refrigerator with a spatula he had been given so that he would have something to hold, and tears were running down his big face into his collar, freely, as if a tap had been left on." },
    { t: 'p', text: "“It’s the onions,” Brick said, to anybody." },
    { t: 'p', text: "“There ain’t any onions,” Tack said, from the stove, without turning round." },
    { t: 'p', text: "“It’s the *idea* of onions.”" },
    { t: 'p', text: "Nobody argued with that. Strand handed him a dish towel, and he used it, and gave it back, and went on crying, with dignity, and holding the spatula." },
    { t: 'p', text: "Sully was on Wes’s left and Teo on his right, and they had been since the chapter room, and they did not seem to plan to stop. They stood with him at the counter like two men holding up a third at a bar, except that nobody was drinking anything stronger than the coffee Teo had made, which was strong enough. Sully had his tie off already and around his head. He leaned in close, so that it was only for one person." },
    { t: 'p', text: "“Seven,” Sully said." },
    { t: 'p', text: "“Seven,” said Wes." },
    { t: 'p', text: "Sully nodded, as if the number had arrived safely, and took his tie off his head and put it round Wes’s neck on top of the other one, for reasons he did not explain." },
    { t: 'p', text: "The eggs came off in batches onto paper plates. Strand, at the end of the counter, looked down the length of the kitchen with his hand out." },
    { t: 'p', text: "“Matteo. The salt.”" },
    { t: 'p', text: "Teo handed it to him. He had it halfway across the counter before he understood what he had done, and then he stopped with his hand still out and the salt still in it and closed his eyes." },
    { t: 'p', text: "“One T,” Teo said. “It’s one T, and it’s not *that.*”" },
    { t: 'p', text: "The kitchen took it like a home run. Teo let go of the salt and wrote something on the back of his hand with a pen, and would not say what, and looked, for the rest of the night, like a man who had been ambushed by his own restaurant." },
    { t: 'p', text: "Colin came through the middle of it with a paper plate in one hand and the green minute book in the other, open, a pencil in his teeth. He took the pencil out. He wrote, and then he looked up, and said it to the whole kitchen, though he was looking only at one man." },
    { t: 'p', text: "“Brother Kincaid,” Colin said. “For the minutes.”" },
    { t: 'p', text: "And the kitchen said it back to him, ragged, with its mouth full, in thirty different voices: *Brother Kincaid.* Herman B, under the table, barked once at the noise, to be included." },
    { t: 'card', kind: 'time', text: "9:58 PM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
      { from: 'kelsey', text: "BROTHER BUD!!!!! im in the lounge refreshing like a widow. proud of you. i cried a little. tell no one. saturday 8:15 dont be late i have a WHISTLE", time: 'Fri 9:58 PM' }
    ] },
    { t: 'p', text: "He read it at the counter with Sully reading it over his shoulder, which Sully did not pretend not to be doing. She had a whistle. Of course she had a whistle. He could see her in the Teter lounge in a sweatshirt with her knees up, hitting refresh on a page that would not change because nobody in this house was going to post anything until Lincoln got home, and crying a little, and telling no one." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
      { from: 'wes', text: "brother bud reports eggs. 8:15. i will be early, captain", time: 'Fri 9:59 PM' }
    ] },
    { t: 'p', text: "“Captain,” Sully said, in a voice of enormous meaning, and Wes put the phone away." },
    { t: 'p', text: "Drew came across the kitchen then with the treasurer’s face on, the one he wore for money, and a manila envelope, and the kitchen, which knew what that face meant on this night, went quieter round him without being asked." },
    { t: 'p', text: "Out of the envelope he took a key. It was a plain brass house key, new-cut, still sharp at the teeth. “Front door,” Drew said, and put it on the counter." },
    { t: 'p', text: "Then a card, white, printed, with blanks. *PHI LAMBDA NU · RESIDENCE AGREEMENT · ACADEMIC YEAR 2010-2011.* A room was typed in the first blank: third floor, the front, the one with the window over the porch roof. A line for the deposit, which Drew had pencilled in himself and would ask for in April, with a look. A line at the bottom for a signature." },
    { t: 'p', text: "Wes picked up the key first. He got his keys out of his trouser pocket, and there they were on the counter in the light: the catcher’s mitt, a thumb’s length of real stitched leather with a pocket you could have kept a pea in, with the Accord and 4N-12 on it; and beside it the old steel ring the Accord had come on from the dealer, which now held only the key to the house in Carmel and a Kroger card." },
    { t: 'choice', id: 'e8m11_ring', style: 'action', prompt: "*A key to the front door. Which ring does it go on?*", options: [
      { tag: 'The mitt', text: "The catcher’s-mitt key ring.",
        fx: { flag: { keyRing: 'mitt' } },
        blocks: [
          { t: 'p', text: "He worked it onto the mitt with his thumbnail, next to the Accord. It took him a minute. Nobody helped. When it was on, the three keys hung together off the little leather mitt: a car, a dorm, a house. Sully, who had been watching every second of it, said “Aw,” with no irony at all." }
        ] },
      { tag: 'The old ring', text: "The old ring the Accord came on, with the key to Carmel.",
        fx: { flag: { keyRing: 'accord' } },
        blocks: [
          { t: 'p', text: "He put it on the old steel ring, beside the key to the house in Carmel. It went on easily; the ring had been made to hold more than it held. Two front doors on one ring. He put it back in his pocket and felt it there, heavier by exactly one key, and Teo, on his right, who had watched him choose, nodded once and said nothing about it at all." }
        ] }
    ] },
    { t: 'p', text: "Then the card. Drew put a pen beside it: the chapter’s Sheaffer, a black fountain pen with a gold clip worn silver, which lived in the president’s desk and came out for charters and residence agreements and nothing else, and which had signed every live-in card on Jordan Avenue since before anybody in the room was born." },
    { t: 'p', text: "Wes uncapped it. Over the sink the kitchen window looked out on the side lot, and the yard light was on, and in the yard light, in the snow, a row of wooden stakes went across the grass with pink ribbon tied to their tops. Everyone in the kitchen had walked past them every day for a week and more. Everyone in the kitchen had seen him look." },
    { t: 'choice', id: 'e8c7_livein', style: 'dialogue', prompt: "*Third floor, the front. A line for your name.*", options: [
      { tag: 'Sign', text: "Sign it. *W.J. Kincaid,* with the Sheaffer.",
        fx: { flag: { liveIn: 'signed' } },
        blocks: [
          { t: 'p', text: "He signed it. *W.J. Kincaid.* The Sheaffer was heavy and the nib was wide and the ink went on wet and black and a little too thick, so that the J had to be blotted with the corner of a paper plate. Drew took the card back, and looked at the signature, and blew on it, and put it in the envelope like a deed." },
          { t: 'p', text: "Nobody said anything about the window. Behind them, at the stove, Tack broke two more eggs into the pan, one-handed, and watched them go white, and said it anyway, to the eggs, quietly, as though they had asked." },
          { t: 'p', text: "“House is where the men are, Catcher. The rest is lumber.”" }
        ] },
      { tag: 'Ask', text: "Sign it, and ask: “Is there going to be a house?”",
        fx: { flag: { liveIn: 'asked' } },
        blocks: [
          { t: 'p', text: "He signed it first. *W.J. Kincaid.* The Sheaffer was heavy and the nib was wide and the ink went on wet and black and a little too thick, so that the J had to be blotted with the corner of a paper plate. Then he capped the pen and set it down square beside the card, and looked at the window, and asked it, plainly, at an ordinary volume, the way you ask the time." },
          { t: 'p', text: "“Is there going to be a house?”" },
          { t: 'p', text: "The kitchen went quiet in a way it had not gone quiet all night. Drew did not look at the window. Colin, at the far end, closed the minute book on his pencil. It was the question every man in the room had walked past for a week and more and nobody had said out loud in this room, and it had been said now, by the newest man in it, on his first night, with ink on his fingers." },
          { t: 'p', text: "Tack answered it from the stove. He did not turn round." },
          { t: 'p', text: "“House is where the men are, Catcher. The rest is lumber.”" },
          { t: 'p', text: "He broke two more eggs into the pan." },
          { t: 'p', text: "Drew took the card, and looked at the signature, and blew on it, and put it in the envelope like a deed, and the kitchen started talking again, all at once, louder than before." }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "10:14 PM" },
    { t: 'p', text: "The phone went in his coat. It was a thread he did not have. It had been made that minute, by the message in it." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dad', items: [
      { from: 'jim', text: "Proud of you.", time: 'Fri 10:14 PM' }
    ] },
    { t: 'p', text: "His father had never sent a text message in his life. His father held that a telephone was for calling the hospital and for being called by it, and that anything that could not wait for a conversation could be written on a card. Somebody had set the phone up for him. Wes could see exactly who: Teddy, at the kitchen table in Carmel, with his tongue between his teeth, explaining the keypad three times, and Jim at last pressing the letters himself one by one with the end of his finger, as he would have scrubbed in, and reading it over, and taking out nothing, and sending it." },
    { t: 'p', text: "Three words, and a period. Jim Kincaid had put a period on it." },
    { t: 'choice', id: 'e8m5_proud', style: 'phone', app: 'sms', owner: 'wes', thread: 'Dad', time: '10:16 PM', prompt: "*The first text your father has ever sent anyone.*", options: [
      { tag: 'Plain', text: "“Thanks, Dad.”", sms: "Thanks, Dad.",
        fx: { flag: { jimProud: 'thanks' } },
        blocks: [
          { t: 'p', text: "He wrote it with a capital and a period, because it was going to his father. Nothing came back. Nothing would. It was past ten, and Jim had said what he had to say and gone to bed, and the thread sat there with two lines in it, which was more than it had ever held." }
        ] },
      { tag: 'Credit', text: "“Thank you. It was Tack’s night.”", sms: "Thank you. It was Tack’s night.",
        fx: { flag: { jimProud: 'tack' } },
        blocks: [
          { t: 'p', text: "Nothing came back. He had not expected it to. Teddy had come home in December talking for a week about a man in a bunker with an Army blanket, and Jim had listened to all of it, and Wes thought his father would know exactly whose night it was, and what it meant that his son had said so." }
        ] },
      { tag: 'Call', text: "Call him.", noSend: true,
        fx: { flag: { jimProud: 'called' } },
        blocks: [
          { t: 'p', text: "He went out the back door onto the step, into the cold, and called." },
          { t: 'p', text: "It rang. It rang six times in Carmel and went to a voicemail box that had never been set up, and said so in a woman’s voice. Jim Kincaid did not answer telephones after nine o’clock unless they were the hospital, and he had known for twenty-five years which ring was which. Wes stood on the step in his coat and listened to the woman say it, and hung up, and was not sorry he had tried." },
          { t: 'p', text: "At 10:31, back inside, the phone went again." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dad', items: [
            { from: 'jim', text: "In bed. Proud of you. Dad", time: 'Fri 10:31 PM' }
          ] },
          { t: 'p', text: "He had signed it. As if there could have been some doubt." }
        ] }
    ] },
    { t: 'if', cond: "(s.fatherSon || 0) < 20", then: [ { t: 'set', fx: { stat: { fatherSon: 1 } } } ] },
    { t: 'card', kind: 'time', text: "10:20 PM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
      { from: 'nora', text: "teddy wants to know if you have a secret handshake. i told him yes and that you can't tell him.", time: 'Fri 10:20 PM' }
    ] },
    { t: 'p', text: "So that was where Teddy had been all evening: next to Jim, at the kitchen table, at the keypad." },
    { t: 'choice', id: 'e8m6_shake', style: 'phone', app: 'sms', owner: 'wes', thread: 'nora', time: '10:21 PM', prompt: "*Nora, for Teddy.*", options: [
      { tag: 'Keep it', text: "“yes. i can’t tell him.”", sms: "yes. i can't tell him.",
        fx: { flag: { noraShake: 'yes' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'nora', text: "ok. thats MY ok.", time: 'Fri 10:22 PM' }
          ] },
          { t: 'p', text: "He had not been given Nora’s ok in some time. He put it with the key." }
        ] },
      { tag: 'Deflate', text: "“tell him it’s mostly paperwork.”", sms: "tell him it's mostly paperwork.",
        fx: { flag: { noraShake: 'paperwork' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'nora', text: "he says thats what a guy with a handshake would say", time: 'Fri 10:22 PM' }
          ] },
          { t: 'p', text: "He laughed out loud at the counter, and Sully demanded to see, and was refused." }
        ] }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
      { from: 'mom', text: "Send a picture in the coat. — Mom", time: 'Fri 10:22 PM' }
    ] },
    { t: 'p', text: "Lincoln took it. He took it properly, which meant it took four minutes: Wes against the one bare stretch of wall by the pantry, Lincoln on the step stool, Teo holding a dish towel over the overhead light to soften it, at Lincoln’s direction, with an expression of deep personal suffering. Coat, shirt, the knot, the pin. Lincoln looked at the screen and said “Yes,” as if at the end of a long negotiation, and sent it from the camera to the laptop to Wes’s phone by some route only he understood." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
      { from: 'wes', text: "[photo]", time: 'Fri 10:29 PM' },
      { from: 'mom', text: "Your father has looked at it twice. He says the coat fits. — Mom", time: 'Fri 10:33 PM' }
    ] },
    { t: 'card', kind: 'time', text: "11:20 PM" },
    { t: 'p', text: "The kitchen thinned the way a kitchen does, a few at a time, the old men first, then the ones with eight o’clocks, then everybody else. The eggs ran out and Tack made more. The flat of thirty was down to a carton lid. Somebody put the radio on low and somebody else turned it off again, and nobody minded either way." },
    { t: 'p', text: "Brick had stopped crying at some point that nobody could identify. He came along the counter with his spatula and stood next to Wes for a while without saying anything, the way he had sat by the window on Wednesday, looking at the pan." },
    { t: 'if', cond: "f.watchRitual === 'tack'", then: [
      { t: 'p', text: "Then he said, quietly, to the pan, “I’ve never seen you without it.”" },
      { t: 'p', text: "He went back along the counter with his spatula." }
    ], else: [
      { t: 'p', text: "Then he said, quietly, to the pan, “*On.* Christ.”" },
      { t: 'p', text: "He shook his head slowly, as at a play he had seen the end of without having been told the beginning, and went back along the counter with his spatula." }
    ] },
    { t: 'p', text: "At a quarter to twelve Lincoln sat on the counter by the toaster with the laptop on his knees and the card reader blinking, and uploaded the night, one bar at a time, over the house’s wireless, which ran on a router in the pantry that Drew had bought used in 2006 and spoke to like a horse." },
    { t: 'phone', app: 'fb', owner: 'wes', items: [
      { kind: 'photo', from: 'Lincoln Zhou', album: 'JORDAN AVE · 2.19.10 · THE KITCHEN', text: "Brother Kincaid. For the minutes. (Photographer of record.)", time: 'Today at 11:47pm' }
    ] },
    { t: 'p', text: "Twenty-two photographs. A coat. A tie in a half-Windsor. Brick with a spatula, weeping, cropped tactfully at the face. Sully with his tie round his head. Teo, mid-salt. Eggs, in a pan nobody was allowed to wash." },
    { t: 'if', cond: "f.watchRitual === 'tack'", then: [
      { t: 'p', text: "And first in the album, because it was first on the card: a man in a kitchen doorway in a navy coat, with his left cuff pushed back and a pale band of skin across his wrist where a strap had been, and at the edge of the frame, out of focus, somebody’s closed fist." }
    ] },
    { t: 'p', text: "By ten to twelve it was nearly empty. The radio was off. The pan was on the back burner, wiped, not washed. Wes stood at the counter in his coat with the pin on it and the key in his pocket and the watch on his wrist and two ties round his neck, one of them Sully’s, and did not want to go anywhere at all." },
    { t: 'set', fx: { flag: { wesInitiated: true }, log: "Fri Feb 19. Initiated. Brother Kincaid, for the minutes." } },
    { t: 'if', cond: "(s['lambda.standing'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'lambda.standing': 1 } } } ] }
  ],
  next: 'brother_kincaid'
});
