// S4E07 six_forty_eight — "A Block Out" — TIER-1 (Group A; Kelsey by text). CALL #73 (calls.count +1 -> 73). Sat Apr 10, 6:36 – 7:12 PM.
// Logistics, once, plainly: drove from Briscoe 6:25 (he is the ride home; Mamaw Jean does not walk on brick); parked on Kirkwood two
// blocks east of the square at 6:40, a free two-hour space (NO meters); early on purpose ("Be *exactly.*"); evening sun in his eyes;
// the Malibu Grill's awning and door at the corner of the square, a block out, in sight. 6:48: *Corrections Desk*; NOT the desk's
// voice: "Wes. Can you come get me." ("Wes" S4 #8; s4e7WesCount 1). c7 s4e7c7_call (where | hurt | five): he turns around on the
// sidewalk on EVERY road; FIVE = twenty more yards, the table through the glass, Lindsay in the window seat (lindsaySawTurn; he does
// not know she saw). 0:41. The car 6:53: Kelsey's CD four seconds, off. c8 s4e7c8_text (emergency | caroline | noname), sent 6:54.
// The light at Indiana Avenue: *Anyone would go.* ONCE, sincere, UNCORRECTED. 7:02 at the stop sign on Jordan: *ok*. 7:04 the alley lot
// behind Zeta; c9 s4e7c9_backdoor (wait | door: Jimmy Calloway, "She's coming. Stay with the car, Kincaid."). 7:05 she comes out:
// no coat, black dress, pearls; she is WHITE; she does not cry. "What happened." / "Drive, please." He never asks again. His read
// (s4e01 runner), unsaid. NEVER here: any alumnus's name, Reid in person, a touch, the word "sister", why. Her interior never written.
// Flags: choseCrisis, s4e7Call, lindsaySawTurn (five only), s4e7Text, s4e7BackDoor, s4e7WesCount 1.
PART('six_forty_eight', {
  title: "A Block Out",
  location: "Kirkwood Avenue · walking west toward the square",
  time: 'Sat Apr 10, 2010 · 6:40 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "He had driven. It was a mile and a half from Briscoe and he would have walked it any other night, but he had on the pressed shirt and the tie, and he was the ride back to Teter afterward, and Mamaw Jean did not walk on brick. So at twenty-five past six he had backed the Accord out of the Briscoe lot, and at six forty he put it against the curb on Kirkwood two blocks east of the square, in a two-hour space under a tree that was just coming into leaf, and locked it, and stood on the sidewalk with twenty minutes in hand." },
    { t: 'p', text: "He was early on purpose. *Don’t be early. Don’t be late. Be exactly.* She had said it at the curb at four thirty-five with her mother standing right there, and he meant to do it to the minute: to walk through that door at seven o’clock precisely, with his hair combed, and watch her check the clock over the bar and try not to look pleased. He had even worked out how to spend the extra. He would walk down slowly, and stand at a shop window for a while, and go the last of it at five till." },
    { t: 'p', text: "He stood at a shop window, and looked at a display of maps, and in the glass over them fixed the knot of the tie by a quarter inch it did not need." },
    { t: 'p', text: "The evening was warm and the sun was still well up. It was coming straight down Kirkwood out of the west, into his eyes, so that everything ahead of him was edged in gold and hard to look at: the parked cars, a couple at a sidewalk table, the courthouse dome at the end of the street with the light behind it. People were out. It was the first Saturday of the year you could eat outside, and the whole town had noticed." },
    { t: 'p', text: "He could still feel the afternoon on him. There was the place on the back of his neck where Pam had put her hand for one second going by with a pie carrier, and his cheek where Mamaw Jean had patted it twice, hard. He had eaten everything Pam Arnett had handed him off a foil plate, standing on a lawn, all of it, without noticing that he was doing it. He was, by any count he knew how to make, doing well. He put a hand up against the sun and went on down toward the square." },
    { t: 'p', text: "At the next corner he could see it. The awning was a block ahead, on the corner where Kirkwood ran into the square, and under it was the door, and the big front windows going along the Walnut side. The low sun was full on the glass. He could see color through it even from here, at one of the window tables, a patch of sky blue and beside it something yellow. He looked at the Hamilton. It was six forty-seven. He had thirteen minutes to walk one block, and he took his hand off the knot of the tie and made himself slow down." },
    { t: 'card', kind: 'time', text: "6:48 PM" },
    { t: 'p', text: "His pocket started in on “Mr. Brightside.”" },
    { t: 'p', text: "He thought it was Kelsey, telling him to hurry or not to. He had the phone out and was smiling at it before he read it." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Sat 6:48 PM' }
    ] },
    { t: 'p', text: "He stopped walking. A man with a stroller went round him." },
    { t: 'p', text: "It was ten to seven on a Saturday. She rang late, from a stair, when the houses were dark. When the sun was up she sent for him by text, if she sent at all. He stood there with it going in his hand and the dome ahead of him, and then he answered it the way he always did." },
    { t: 'p', text: "“Hey.”" },
    { t: 'p', text: "There was no *Good evening.* There was no *Item,* and no clerk. For a second there was nothing at all but an open line, and behind it, a long way off, a kitchen fan." },
    { t: 'p', text: "“Wes,” she said. “Can you come get me.”" },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, flag: { s4e7WesCount: 1 } } },
    { t: 'p', text: "It was not a question. It had no lift at the end. It was flat and quiet and every word of it was exactly placed, the way a person talks who is carrying something full across a room. He had never heard that voice. He had heard her drunk, and he had heard her at three in the morning from a farmhouse, and he had heard her furious. This was none of those. It did not have anything on it at all." },
    { t: 'choice', id: 's4e7c7_call', style: 'dialogue', prompt: "*A block out. The door in sight.*", options: [
      { tag: 'Go', text: "“Where are you.”",
        fx: { flag: { s4e7Call: 'where', choseCrisis: true }, log: "Sat Apr 10, 6:48 PM. She called. Not the desk. I went." },
        blocks: [
          { t: 'p', text: "“Where are you.”" },
          { t: 'p', text: "“The back of Zeta. The kitchen lot.”" },
          { t: 'p', text: "“Ten minutes. Fifteen. I’m downtown, I’ve got the car.”" },
          { t: 'p', text: "“Yes,” she said, and the line closed. She did not say thank you. She did not say why, or please, or ask him where he was or what he had been about to do. The screen said *0:41.*" },
          { t: 'p', text: "He was already turned around. He did not remember doing it. He was facing east, with the sun on the back of his neck where Pam’s hand had been, and his own shadow lying out long in front of him up the sidewalk toward the car, and the awning was behind him. He had not looked at it again. Nobody at that window had seen him; he had not come close enough to be anything but a boy in a tie a block away with the sun behind him." }
        ] },
      { tag: 'Ask', text: "“Are you hurt?”",
        fx: { flag: { s4e7Call: 'hurt', choseCrisis: true }, log: "Sat Apr 10, 6:48 PM. She called. Not the desk. I went." },
        blocks: [
          { t: 'p', text: "“Are you hurt?”" },
          { t: 'p', text: "“No.” A breath went in on the other end, and it was not steady. “Come get me. The back of Zeta. The kitchen lot.”" },
          { t: 'p', text: "“I’m coming. I’m downtown, I’ve got the car. Ten minutes.”" },
          { t: 'p', text: "The line closed. She did not say thank you. She did not say why, or please, or ask him where he was or what he had been about to do. The screen said *0:41.*" },
          { t: 'p', text: "He was already turned around. He did not remember doing it. He was facing east, with the sun on the back of his neck where Pam’s hand had been, and his own shadow lying out long in front of him up the sidewalk toward the car, and the awning was behind him. He had not looked at it again. Nobody at that window had seen him; he had not come close enough to be anything but a boy in a tie a block away with the sun behind him." }
        ] },
      { tag: 'Five minutes', text: "“Give me five minutes.”",
        fx: { flag: { s4e7Call: 'five', choseCrisis: true, lindsaySawTurn: true }, log: "Sat Apr 10, 6:48 PM. She called. Not the desk. I went." },
        blocks: [
          { t: 'p', text: "“Give me five minutes,” he said. “I have to tell somebody. Five minutes and I’m in the car.”" },
          { t: 'p', text: "There was a silence on the line. He could not tell what was in it." },
          { t: 'p', text: "“…Okay,” she said. “The back of Zeta. The kitchen lot.” The line closed. She did not say thank you. She did not say why, or please, or ask him who the somebody was. The screen said *0:41.*" },
          { t: 'p', text: "He went on toward the awning, fast now. He had it worked out by the second stride: go in, go straight to the table, say it to Kelsey with his hand on the back of her chair, *Caroline’s in some kind of trouble, I have to go get her, I’ll be back before the entrées,* say it in front of Pam so it was plain, and go. It would take two minutes. It was the decent way to do it. He went twenty yards on that." },
          { t: 'p', text: "Then he was close enough to see through the glass, and he stopped." },
          { t: 'p', text: "It was a table for five, in the front window, with a white cloth. There were four of them at it. A boy in a black apron was holding a chair for Mamaw Jean and she was lowering herself into it by stages, with one hand on his arm, saying something that made him laugh. Pam was not sitting yet. She was bent over the place beside her own, the empty one, with a little white card in her fingers, and she set it down above the plate and squared it, and looked at it, and squared it again. Kelsey had her back to the street. He could see her shoulders, and the sky blue, and her hands going; she was telling a story. And in the corner seat beside the window, next to Mamaw Jean, facing out, was Lindsay." },
          { t: 'p', text: "He knew it then, as plainly as he had ever known anything. If he went through that door he would not come out again. Pam would stand up. Mamaw Jean would take hold of his sleeve. Kelsey would turn round with her whole face, and he would sit down in the chair with his name on it, and he would stay there until nine o’clock with his phone against his leg. Whoever was standing in a kitchen lot on Jordan Avenue in that voice would go on standing there." },
          { t: 'p', text: "He turned around." },
          { t: 'p', text: "Lindsay’s head was up, toward the glass. He saw that much. The sun was full on the window from his side, and he did not think anybody at that table could see anything in it but themselves; and he did not stay to find out. He had five minutes, and he did not use them." }
        ] }
    ] },
    { t: 'p', text: "He walked. He made himself walk as far as the corner, because a person running up Kirkwood in a tie is a thing people remember. Past the corner he ran." },
    { t: 'card', kind: 'time', text: "6:53 PM" },
    { t: 'p', text: "The car had been in the sun and smelled of warm vinyl. He turned the key, and the stereo came up with the engine, in the middle of a song, as loud as she had left it the last time she rode in it: a banjo, going flat out, from a disc with *OKAY. READ INTO THIS.* on it in purple marker. It played for about four seconds. He put his thumb on the button and it stopped, and the car was quiet. The disc stayed in the slot." },
    { t: 'p', text: "He had to tell her. He got the phone up against the wheel with the engine running and her name at the top of the screen, *Kelsey (Scoreboard: Undefeated).* His thumbs were not good. He typed it and took it out and typed it again." },
    { t: 'choice', id: 's4e7c8_text', style: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', time: 'Sat 6:54 PM', prompt: "*The engine is running.*", options: [
      { tag: 'Short', text: "“Emergency. Caroline. I’m so sorry. I’ll explain.”", sms: "Emergency. Caroline. I'm so sorry. I'll explain.",
        fx: { flag: { s4e7Text: 'emergency' }, log: "Sat Apr 10, 6:54 PM. I texted Kelsey from the car: an emergency, Caroline, I'm so sorry, I'll explain." },
        blocks: [
          { t: 'p', text: "It was four pieces, like a telegram. It was all he could make his hands do. He looked at her name in it, the second word, and left it there, because it was true and Kelsey had said she wanted to trust him and you could not trust a person who left the name out. He pressed send, and it went up the screen, green." }
        ] },
      { tag: 'Whole', text: "“Something’s wrong with Caroline. I have to go get her. I’m so sorry. Start without me.”", sms: "Something's wrong with Caroline. I have to go get her. I'm so sorry. Start without me.",
        fx: { flag: { s4e7Text: 'caroline' }, log: "Sat Apr 10, 6:54 PM. I texted Kelsey from the car: something's wrong with Caroline, I have to go get her, start without me." },
        blocks: [
          { t: 'p', text: "He put all of it in: who, and what he was doing about it, and that he was sorry. *Start without me.* He looked at that last part longest. It meant he was coming. It meant there was a dinner still going on that he would walk into the middle of, in half an hour, forty minutes, with the bread already on the table. He believed it. He pressed send, and it went up the screen, green." }
        ] },
      { tag: 'No name', text: "“I can’t come. I’m so sorry. I’ll explain tonight.”", sms: "I can't come. I'm so sorry. I'll explain tonight.",
        fx: { flag: { s4e7Text: 'noname' }, log: "Sat Apr 10, 6:54 PM. I texted Kelsey from the car: I can't come, I'm so sorry, I'll explain tonight." },
        blocks: [
          { t: 'p', text: "He typed her name, Caroline’s, and looked at it sitting there in a message that Kelsey would open at a table between her mother and her grandmother, and he took it out. He was not hiding it. He would say it tonight, to her face, the whole thing, where he could see her hear it. It was only that a name looked like so much more on a telephone than it was. He pressed send, and it went up the screen, green." }
        ] }
    ] },
    { t: 'p', text: "He pulled out. He went east up Kirkwood with the sun behind him now, filling all three mirrors, and caught the light at Indiana Avenue, at the top of the street, with the Sample Gates straight ahead of him across the intersection. That afternoon he had stood under those for a photograph, with Pam Arnett working a camera on a wrist strap. He sat at the red with both hands on the wheel." },
    { t: 'p', text: "*Anyone would go.*" },
    { t: 'p', text: "He thought it out very clearly and in order, and all of it was tidy. A friend calls you. She says come get me, and she says it in that voice, with no reason given, because whatever the reason is it is too big to say on a sidewalk. You go. You do not ask her to hold on while you finish something. He would have gone for Sully at any hour there was. He would have gone for Isaiah, or for Lincoln, who had never once asked anybody for anything. Tack would have been out the door before the phone was back in his pocket. It was not about who it was. It was the plainest rule there was, the one under all the others: somebody you care about says *I need you to come,* and you come. And Kelsey would go. Kelsey, of all people; she would be the first one out the door, with her shoes in her hand, telling the door thank you. He would explain it to her tonight, and she would be mad about the dinner for about as long as it took him to get to the word *voice,* and then she would say *well, of* course *you went,* and ask whether Caroline was okay. That was who she was. It was the whole reason he could do this." },
    { t: 'p', text: "The light changed. He went north on Indiana, too fast, and east." },
    { t: 'card', kind: 'time', text: "7:02 PM" },
    { t: 'p', text: "The phone went on the passenger seat as he came up to the stop sign on Jordan. It buzzed once." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
      { from: 'kelsey', text: "ok", time: 'Sat 7:02 PM' }
    ] },
    { t: 'p', text: "It was two letters. There was no exclamation mark, and no capitals, and no second text coming up under it with the rest. She had never sent him a bare *ok* in her life. She sent four at a time, with the punctuation of a girl falling down a staircase, and then two more to correct the first four. He read it at the stop sign with a car waiting behind him. Then the car behind him tapped its horn, politely, and he put the phone face down on the seat and turned." },
    { t: 'p', text: "The Zeta Chi house had its flag out and every light on. Along the front, on Jordan, the curb was solid with cars that did not belong to students, long dark sedans and an SUV or two, with Illinois plates on half of them and alumni decals in the back glass. He went past the front without slowing and took the alley." },
    { t: 'card', kind: 'location', text: "Zeta Chi · the kitchen lot · 7:04 PM" },
    { t: 'p', text: "Behind, it was a gravel lot and two dumpsters and a kitchen fan going in the wall, blowing out the smell of beef. More cars were back here, nosed in anyhow; a black Range Rover he knew stood by the fence. The dining-room windows ran along this side of the house too. They were lit, and he could see straight in: the long table, white cloths, candles, and down the near side of it a row of men’s backs in navy blazers, thirty of them shoulder to shoulder, and the gray or bald backs of their heads. Somebody at the far end was on his feet with a glass. A laugh went down the table. Through the glass it made no sound at all." },
    { t: 'p', text: "The kitchen door was at the top of three concrete steps, with a screen. It was shut. Nobody was on the steps." },
    { t: 'choice', id: 's4e7c9_backdoor', style: 'action', prompt: "*The engine is running. The kitchen door is shut.*", options: [
      { tag: 'Wait', text: "Wait in the car.",
        fx: { flag: { s4e7BackDoor: 'wait' }, log: "Sat Apr 10, 7:04 PM, the lot behind Zeta. I waited in the car." },
        blocks: [
          { t: 'p', text: "He stayed where he was. She had said the lot; she had not said the door. He turned the car so the passenger side was toward the steps and left it running, and sat with his hands on the wheel at ten and two, as if somebody were going to grade it, and watched the screen door. It was a minute. He counted it." }
        ] },
      { tag: 'Go to the door', text: "Go to the door.",
        fx: { flag: { s4e7BackDoor: 'door' }, log: "Sat Apr 10, 7:04 PM, the lot behind Zeta. I went to the kitchen door. I was sent back to the car." },
        blocks: [
          { t: 'p', text: "He left it running and got out. The gravel was loud. He had a foot on the bottom step when the inner door opened, and a man was standing behind the screen." },
          { t: 'p', text: "It was Jimmy Calloway. He had a cardigan on under his blazer, and a paperback in one hand, shut, with a finger in it to keep the place. He did not look surprised. He looked at Wes, and at the tie, and past him at the Accord with its door hanging open, and he seemed to add it up without any hurry." },
          { t: 'p', text: "“She’s coming,” he said, through the screen. He said it low. “Stay with the car, Kincaid.”" },
          { t: 'p', text: "“Is she—”" },
          { t: 'p', text: "“Stay with the car.”" },
          { t: 'p', text: "It was not unfriendly. It was the way you tell a man where to stand at a funeral. Wes took his foot off the step. He went back across the gravel and got in, and when he looked up again the doorway behind the screen was empty." }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "7:05 PM" },
    { t: 'p', text: "The screen door opened and she came out." },
    { t: 'p', text: "She had no coat. She was in a black dress with her arms bare and a short string of pearls, and black heels, and she stood on the top step for a moment with one hand on the iron rail. Then she came down the three steps one at a time, like a person who has been told how many there are. She started across the gravel. The heels were wrong for it. She did not look at them, or put a hand out, or hurry; she walked to the passenger door of his car as though it were a long way off across a field and she had decided beforehand how she was going to get there." },
    { t: 'p', text: "She was white. He had read that in books and thought it was a way of talking. All the color had gone out of her face; it had gone out of her mouth. Her eyes were dry, and wide, and fixed on the door handle." },
    { t: 'p', text: "She did not cry. She was nowhere near it. Crying would have meant something had loosened, and nothing had." },
    { t: 'p', text: "She got in. She pulled the door shut, not hard. She drew the seat belt across the black dress and found the buckle on the second try and clicked it, and then she put her hands in her lap and looked at the dashboard, at the place where the clock was." },
    { t: 'p', text: "“What happened,” he said." },
    { t: 'p', text: "“Drive, please.”" },
    { t: 'p', text: "He drove. He took it out of the lot and down the alley with the gravel popping under the tires, and he did not ask her again. He did not ask at the end of the alley, or that night. He had asked once, and he had been answered." },
    { t: 'p', text: "But he could read, and he read it, turning out onto the street with the lit house going by on her side and her not looking at it. Her boyfriend was in that dining room. He was forty feet from the kitchen door in a blazer, and he was a decent man who would have had his keys out before she finished the sentence. She had not gone to him. Her own house was a walk from here, with a house mother in it and a hundred girls who would have closed round her like water, and she could have made it in those shoes. She had not gone there either. She had stood by a dumpster and telephoned across town for a ’99 Accord, and he did not know what that meant, only that it meant something." },
    { t: 'p', text: "He put the visor down against the last of the sun and waited to be told where." }
  ],
  next: 'the_chair'
});
