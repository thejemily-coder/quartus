// S4E05 undefeated — "Scoreboard: Undefeated" — TIER-1 (Group D, the good week). Thu Apr 1, 2010 (April Fools' Day).
// First line recalls call #65 (Wed night, 12:20 AM, thirty-one minutes; one sentence; calls +1). 5:15 Sully *48.* (one clause).
// 7:10 AM Briscoe 4N-12: a text from *Kelsey (Scoreboard: Undefeated)*; she renamed herself in his phone Wednesday night at Teter while he
// brushed his teeth. m5 s4e5m5_fools keep (canon) / change. 7:15 her wall post *APRIL FOOLS!!!! jk i really am undefeated. ask him.*
// m6 s4e5m6_wall like (canon; Bree *ugh.*) / reply "Confirmed." (Lindsay likes it) / leave. The relationship line under his name never
// changed (one line). Isaiah: "Your phone's very happy." 12:15 the clock table: Kelsey at 12:14, "I set my watch." (her bare wrist, the
// steps' gesture, now a joke); CHANGE road "You *demoted* me."; LEAVE road "You didn't *like* it." Caroline: "The desk does not observe
// the holiday." / "That's what someone who's *been* got would say." / "The desk has been got. Once. In 1999. It does not discuss it."
// Kelsey laughs for real, once, surprised. Jordyn two tables off, flip phone at hip level. Caroline leaves 1:05 for a 1:10. Kelsey: "She's
// really funny. I hate it." Close: Thursday night's call (#66, 12:31 AM Fri; one sentence; calls +1). No touch W/C; no "Wes"/"Caroline".
PART('undefeated', {
  title: "Scoreboard: Undefeated",
  location: "Briscoe Quad · 4N-12; then the Commons, the table under the clock",
  time: 'Thu Apr 1, 2010 · 7:10 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Wednesday night’s call had come at 12:20, on the third step, with the radiator ticking, and run thirty-one minutes, and the desk had filed the dinner as *a very pleasant evening* and not one word more, and he had not asked for one." },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "Sully’s *48.* came through the wall at 5:15. He sent it back and slept again, hard, the way he had not slept in a week, and at 7:10 the phone went off on the mattress by his ear." },
    // Contact rename (Wed night): the thread keeps its id 'KELSEY (SCOREBOARD)' so the history stays in one conversation; the display
    // name changes via fx.cast (engine applyFx). CHANGE road renames it back. E6's header must not re-set this cast entry's name.
    { t: 'set', fx: { cast: { 'KELSEY (SCOREBOARD)': { name: 'KELSEY (SCOREBOARD: UNDEFEATED)' } } } },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
      { from: 'kelsey', text: "good morning. check ur contacts. APRIL FOOLS. jk. its true.", time: 'Thu 7:10 AM' }
    ] },
    { t: 'p', text: "He looked at the top of the screen." },
    { t: 'p', text: "*Kelsey (Scoreboard: Undefeated).*" },
    { t: 'p', text: "He had not done that. He lay there with the phone over his face and worked out when she had. Last night at Teter, in the ten minutes he had spent at the sink down the hall with his toothbrush, because she had an eight o’clock and practice after and had sent him home at a quarter to twelve with the toothbrush in its cup. She had sat cross-legged on the loft with his phone in both hands and her tongue in the corner of her mouth. He could see it. She had not said a word when he came back. She had kissed him at the door and said *Night, bud*, and looked, he remembered now, unbearably pleased about something." },
    { t: 'choice', id: 's4e5m5_fools', style: 'action', prompt: "*Kelsey (Scoreboard: Undefeated).*", options: [
      { tag: 'Keep it', text: "Leave it the way she typed it.",
        fx: { flag: { s4e5Fools: 'keep' }, log: "Thu Apr 1, 7:10 AM. Kelsey renamed herself in my phone: Scoreboard: Undefeated. I kept it." },
        blocks: [
          { t: 'p', text: "He left it. It was not a joke. She had said so herself, in the text, in capitals and then in lowercase, the way she said true things: *jk. its true.*" }
        ] },
      { tag: 'Change it back', text: "Change it back to *Kelsey (Scoreboard)*.",
        fx: { flag: { s4e5Fools: 'change' }, cast: { 'KELSEY (SCOREBOARD)': { name: 'KELSEY (SCOREBOARD)' } }, log: "Thu Apr 1, 7:10 AM. Kelsey renamed herself in my phone: Scoreboard: Undefeated. I changed it back." },
        blocks: [
          { t: 'p', text: "He went into the contact and backspaced over *: Undefeated* one letter at a time, and saved it, and it was *Kelsey (Scoreboard)* again, the name she had typed into it herself in January, the night of the flip cup. He felt, doing it, like a man taking down somebody else’s Christmas lights." }
        ] }
    ] },
    { t: 'p', text: "At 7:15 it went again. Facebook." },
    { t: 'phone', app: 'fb', owner: 'wes', items: [
      { kind: 'post', from: 'kelsey', to: 'wes', text: "APRIL FOOLS!!!! jk i really am undefeated. ask him.", time: 'Thu at 7:15am' }
    ] },
    { t: 'p', text: "On his wall, at the top, where his whole floor would see it on the way to breakfast. Under his name, where it had been since January and had not moved once in all of Saturday and Sunday, the line still said *In a relationship with Kelsey Arnett*, her name in blue, a link you could click." },
    { t: 'choice', id: 's4e5m6_wall', style: 'phone', app: 'fb', owner: 'wes', time: 'Thu 7:16 AM', prompt: "*APRIL FOOLS!!!! jk i really am undefeated. ask him.*", options: [
      { tag: 'Like', text: "Like it.", noSend: true,
        fx: { flag: { s4e5Wall: 'like' }, log: "Thu Apr 1, 7:16 AM. Kelsey posted on my wall that she's undefeated. I liked it." },
        blocks: [
          { t: 'phone', app: 'fb', owner: 'wes', items: [
            { kind: 'news', from: 'Wes Kincaid', text: "likes this.", time: 'Thu at 7:16am' },
            { from: 'Bree Novak', text: "ugh.", time: 'Thu at 7:31am' }
          ] },
          { t: 'p', text: "Bree’s came at 7:31. One word, lowercase, a period. He took it, from Bree, this week, as something close to a blessing." }
        ] },
      { tag: 'Confirmed', text: "Reply: “Confirmed.”", sms: "Confirmed.",
        fx: { flag: { s4e5Wall: 'confirmed' }, log: "Thu Apr 1, 7:16 AM. Kelsey posted on my wall that she's undefeated. I replied: Confirmed." },
        blocks: [
          { t: 'phone', app: 'fb', owner: 'wes', items: [
            { from: 'Wes Kincaid', text: "Confirmed.", time: 'Thu at 7:16am' },
            { kind: 'news', from: 'Lindsay Arnett', text: "likes this.", time: 'Thu at 7:40am' }
          ] },
          { t: 'p', text: "Lindsay liked it at 7:40. Lindsay, who had sent her sister to his floor with one question. He looked at her name under his one word for a long time." }
        ] },
      { tag: 'Leave it', text: "Leave it.", noSend: true,
        fx: { flag: { s4e5Wall: 'leave' }, log: "Thu Apr 1, 7:16 AM. Kelsey posted on my wall that she's undefeated. I left it alone." },
        blocks: [
          { t: 'p', text: "He left it where she had put it. It did not need anything from him. It was hers, and true, and at the top of his wall, and he lay and looked at it." }
        ] }
    ] },
    { t: 'p', text: "Below him the bottom bunk creaked. Isaiah was sitting up, lacing a shoe, and had watched the phone light the ceiling three times in five minutes." },
    { t: 'p', text: "“Your phone’s very happy,” Isaiah said." },
    { t: 'p', text: "He finished the lace, double knot, and stood, and went to shower, and did not say anything else about it, which from Isaiah was a paragraph." },
    { t: 'p', text: "Wes lay there a minute longer with the phone on his chest." },
    { t: 'p', text: "Saturday at four-thirty she had stood on her own front steps and asked him to choose, and on Third Street she had said *please leave me alone*, twice, the second time quietly, which was worse. Sunday she had been on her sister’s couch. Monday she had held up one finger in a doorway. It was Thursday. She had renamed herself in his phone and written on his wall in capitals, and Bree had said *Hi, Wes* in a doorway with a towel over her arm, and the Taus had unfrozen him at Monday’s chapter because Kelsey had said so. It had all come back so fast. It had come back better, if anything; she laughed more; she touched his arm when she passed him as if to check he was still the size she remembered. He did not know what to do with a week this good except be in it." },
    { t: 'p', text: "He got up. He was going to be late to his nine o’clock, and he did not mind at all." },
    { t: 'card', kind: 'location', text: "The Commons · the table under the clock · 12:14 PM" },
    { t: 'p', text: "The clock said eighteen past, which meant fourteen past." },
    { t: 'p', text: "Caroline was already there, back to the wall, the two trays: her salad and tea, his grilled cheese and the Cherry Coke sweating its ring. It was Thursday, and Thursday was this. He sat. She pushed his tray an inch toward him." },
    { t: 'p', text: "And then there was a third tray." },
    { t: 'p', text: "Kelsey put it down at the end of the table, at the corner between them, with a bang that made the tea jump: a cheeseburger and a mountain of fries and a chocolate milk, the lunch of a woman who had been at practice at seven. She pulled out the chair and dropped into it. She had the yellow scarf on again. She held up her left wrist, bare, no watch on it, and tapped it twice with two fingers, the same two taps she had given it on Saturday on her own front steps, when she had quoted the thread at him." },
    { t: 'p', text: "“I set my watch,” Kelsey said." },
    { t: 'p', text: "She smiled. It was very nearly a real smile. It was most of the way there, and the rest of the way was a decision she had made on the walk over, and he could see her making it again, sitting down." },
    { t: 'p', text: "Caroline inclined her head. “The desk keeps its hours in ink,” she said. “It is glad to have them kept.”" },
    { t: 'if', cond: "chose('s4e5m5_fools', 1)", then: [
      { t: 'p', text: "Kelsey held out her hand, palm up, without a word. He gave her his phone. She opened his contacts with her thumb, fast, like a girl who had done it before in the dark, and looked, and looked up at him with her mouth open." },
      { t: 'p', text: "“You *demoted* me.”" },
      { t: 'p', text: "“It was April Fools.”" },
      { t: 'p', text: "“It was *true.* I *said.*” She looked at the screen a second longer, and then she handed it back to him without changing a thing. “Fine. Keep me humble. I’ll win it back.”" }
    ] },
    { t: 'if', cond: "chose('s4e5m6_wall', 2)", then: [
      { t: 'p', text: "She stole a fry off his tray and pointed it at him. “You didn’t *like* it.”" },
      { t: 'p', text: "“I read it.”" },
      { t: 'p', text: "“Reading’s not *liking,* bud. Bree liked it, and Bree *hates* it.” She ate the fry. “Lindsay saw it. *Lindsay.*”" }
    ] },
    { t: 'p', text: "It was easier than Wednesday. He could feel that it was, the way you can feel a fever go down. April Fools’ Day gave them something to hold between them that was not him." },
    { t: 'p', text: "“So did anybody get you?” Kelsey said to Caroline. “Today. Did you get got.”" },
    { t: 'p', text: "“The desk does not observe the holiday.”" },
    { t: 'p', text: "Kelsey pointed a fry at her. “That’s what someone who’s *been* got would say.”" },
    { t: 'p', text: "Caroline put down her fork. She folded her hands on the edge of the tray and looked at Kelsey with enormous gravity, the face of a woman about to give testimony at some personal cost." },
    { t: 'p', text: "“The desk has been got,” she said. “Once. In 1999. It does not discuss it.”" },
    { t: 'p', text: "Kelsey laughed." },
    { t: 'p', text: "It was the real one. It got away from her. It came straight up out of her before she could do anything about it, loud, the goose in it, her head going back, and half the tables near them looked over. And then she stopped and looked surprised, at herself, as though she had found something in her own pocket that she did not remember putting there." },
    { t: 'p', text: "Caroline picked her fork back up. Her mouth did something very small at one corner and then was correct again." },
    { t: 'p', text: "He ate his grilled cheese and did not say a word. There was no word he could have said that would have helped either of them, and both of them, he thought, would have known it." },
    { t: 'p', text: "Two tables over, by the pillar, Jordyn was eating a yogurt very slowly. She had her flip phone out on her knee under the edge of the table, at hip level, closed, her thumb on the hinge. She was not taking a picture. She was just holding it, the way people at a game hold a foam finger they have not decided whether to wave. Kelsey did not look at her. Kelsey had seen her the moment she sat down. He knew because she had moved her chair four inches closer to his." },
    { t: 'p', text: "“What are you doing for Easter?” Kelsey said, around a fry. It was a real question. She wanted to know." },
    { t: 'p', text: "“Lake Forest,” said Caroline. “My mother’s, and then the Hallorans’ for luncheon. There will be a ham that has been to boarding school, and a hymn with a descant, and my grandmother, who has views on eggs.”" },
    { t: 'p', text: "“We’re doing Franklin.” Kelsey jerked her thumb at him without looking. “*He’s* coming. To church. My mamaw has him on the calendar in pen. And Butler’s Saturday, so it’s basically a high holy weekend, it’s Butler and then Jesus.”" },
    { t: 'p', text: "“In that order,” said Caroline." },
    { t: 'p', text: "“In *that* order.”" },
    { t: 'p', text: "Caroline looked at Wes for the first time since Kelsey had sat down: one look, level, brief, the look you give a man whose weekend has just been read aloud to you. “The desk hopes Franklin is ready,” she said." },
    { t: 'p', text: "“Franklin was *born* ready,” said Kelsey, and took his pickle." },
    { t: 'p', text: "They talked about the iPad, which was going on sale on Saturday and which Kelsey said her brother Cody would buy and use exclusively as a coaster. They talked about Butler, which was playing on Saturday, in Indianapolis, in the Final Four, and which nobody at the table was neutral about. Caroline said that the desk’s position on Butler was a matter of public record. Kelsey said that the Arnetts’ position on Butler was a matter of *religious* record. They did not finish each other’s sentences. Nobody laughed a beat too long. His right hand went to his left wrist once, and he took it away." },
    { t: 'p', text: "At 1:05 Caroline put the pen in the notebook and the notebook in the bag. “The desk has a one-ten,” she said, and stood, and put on the coat." },
    { t: 'p', text: "“Bye!” said Kelsey." },
    { t: 'p', text: "“Kelsey.” A nod. “Kincaid.” And she went off across the Commons between the tables, not hurrying, and Jordyn’s eyes went with her to the doors." },
    { t: 'p', text: "Kelsey watched her go too. She ate three fries, one after the other, looking at the doors after they had shut." },
    { t: 'p', text: "“She’s really funny,” Kelsey said. She said it to the fries. “I hate it.”" },
    { t: 'p', text: "Then she bumped his shoulder with hers and stole the last of his fries, and that was the end of that." },
    { t: 'card', kind: 'time', text: "12:31 AM" },
    { t: 'p', text: "Thursday’s call came at 12:31, Friday by the clock, on the third step with the penny two steps down, and she had further views on the iPad’s press release that she had not finished having on Tuesday, and they did not hang up until ten past one." },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } }
  ],
  next: 'glider_friday'
});
