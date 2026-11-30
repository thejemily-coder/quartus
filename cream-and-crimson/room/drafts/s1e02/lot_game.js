PART('lot_game', {
  title: "Rule Four",
  location: "The stadium lot · either side of a Saab",
  time: "Wed Sep 9, 2009 · 11:05 PM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "They took the stairs. Four flights of cinderblock the color of a manila folder, her heels and his sneakers, and neither of them said a word on the way down. It seemed understood that whatever she meant to raise was not going to be raised in a stairwell." },
    { t: 'p', text: "Dani was on the stool at the Center Desk, under the long fluorescent tube, with a cup of ice and a lanyard that said KELLEY. She watched a wax jacket cross her lobby. It took the jacket about nine seconds, and she did not miss one of them." },
    { t: 'p', text: "Caroline stopped at the binder without being asked. She turned it around herself, found her own line, and wrote in the last box: *11:04.* She capped the desk’s pen and laid it parallel to the edge of the counter. “Good night,” she said, bright enough for thirty people." },
    { t: 'p', text: "Dani looked at the box." },
    { t: 'p', text: "“To the minute,” she said, to the binder." },
    { t: 'p', text: "Then her eyes came up past the jacket and found him, and stayed. She put a piece of ice in her mouth and cracked it. He held the door. It was all he did, and she watched him do it." },
    { t: 'p', text: "September had come while they were inside. It was the first cool night: the asphalt was giving the day back and the air didn’t want it. The lot lights buzzed. Under one of them the Saab sat nose-in with its top up, a 900 older than either of them, the canvas gone soft and pale along the seams." },
    { t: 'p', text: "She went around to the driver’s side, opened the door, and stood in the angle of it with her keys in her hand. He stopped at the passenger side and put his forearms on the roof. The canvas was cold and gave a little, like a tent. So the car was between them. Nobody had arranged that, and it had been arranged." },
    { t: 'p', text: "A quarter of an hour ago there had been thirty inches of sheet metal and no room on it. Now there was five feet of Swedish canvas. She had walked him down four flights to put it there, and he noticed that some part of him was grateful, and that it was not the part he would have picked." },
    { t: 'p', text: "Past her shoulder, four spaces down, was his Accord. Past his, she had the lobby glass, and one lit desk. She set the thousand pages on the roof between them, squared, like a brief." },
    { t: 'p', text: "“It’s night,” she said." },
    { t: 'p', text: "“It’s been night for a while.”" },
    { t: 'if', cond: "has('wesInvoked')", then: [
      { t: 'p', text: "“Fourteen of them, Kincaid. You said it once. In a library, with your question showing.”" },
      { t: 'p', text: "“You said no.”" },
      { t: 'p', text: "“I said *not there*. I invented it. I’m not going to be the only one who uses it properly. It would look needy.”" }
    ], else: [
      { t: 'p', text: "“Fourteen of them, Kincaid. You never said it.”" },
      { t: 'p', text: "“Neither did you.”" },
      { t: 'p', text: "“I *invented* it. I’m not going to be the only one who uses it. It would look needy.”" }
    ] },
    { t: 'p', text: "It was three words. She made them look like nothing, like signing for a package. There was a half beat in front of them that he could not get rid of. He was new." },
    { t: 'p', text: "“Off the record,” he said." },
    { t: 'if', cond: "has('wesInvoked')", then: [
      { t: 'p', text: "“There it is again.” She closed her eyes for exactly as long as it took to enjoy it. “Better venue.”" }
    ], else: [
      { t: 'p', text: "She closed her eyes for exactly as long as it took to enjoy it. “There. Was that so hard?”" },
      { t: 'p', text: "“Yes.”" },
      { t: 'p', text: "“It’s meant to be.”" }
    ] },
    { t: 'p', text: "Then she held up one finger, over the roof of the car, like a woman stopping a waiter." },
    { t: 'p', text: "“Before we start. An amendment.”" },
    { t: 'p', text: "“You can amend it?”" },
    { t: 'p', text: "“It’s a monarchy with a masthead. Rule four. No questions about Reid. No questions about home.”" },
    { t: 'p', text: "“Yours or mine?”" },
    { t: 'p', text: "“Either. Home is home.”" },
    { t: 'p', text: "He had been in the room when that rule got built. Upstairs, on a lounge floor, he had asked about a family and been handed a sister, three words about her, and the time; and here was the wall going up over the place, in the open, with a number on it. She wasn’t even hiding the trowel. He thought about a whiteboard in a kitchen in Carmel, and left it on the car roof with everything else." },
    { t: 'choice', id: 'e2c9_rule4', style: 'dialogue', prompt: "“Rule four.”", options: [
      { tag: 'Canon', text: "“Agreed. And one of mine. No questions about my hand.”",
        fx: { stat: { 'caroline.trust': 1 }, flag: { rule4: 'hand', numbersSwapped: true }, log: "Accepted rule four, and added one of his own." },
        hint: "Caroline will remember that.",
        blocks: [
          { t: 'p', text: "“Agreed,” he said. “And one of mine. No questions about my hand.”" },
          { t: 'if', cond: "has('saidHeDid')", then: [
            { t: 'p', text: "She looked at it. It was right there, on the roof of her car, under a lot light, the last knuckle a few degrees from where knuckles go. She looked the way she had the first time: plainly, for as long as it took." },
            { t: 'p', text: "“You’ve said two words about it. On the record, incidentally; I’ve checked the chronology. I said the phrase about forty seconds *after*.”" },
            { t: 'p', text: "He had not known that." },
            { t: 'p', text: "He stood with his arms on a cold canvas roof and went back through it in order. *I hope he deserved it. He did. Good.* Then her breath, the careful one. Then the three words. She was right. For two weeks he had believed *He did* was sealed in with the rest, under rule, where nothing had happened. It had been out the entire time: loose, on the record, in the keeping of a girl with a notebook, a boyfriend and four newspapers." },
            { t: 'p', text: "“I’ve never repeated them,” she said. “I’d like that noted.”" },
            { t: 'p', text: "She didn’t say it like a kindness. She said it like a fact she wanted entered somewhere, in case anyone ever checked." },
            { t: 'p', text: "“Noted.”" },
            { t: 'p', text: "“Then it’s in. No hand.”" }
          ], else: [
            { t: 'p', text: "“Granted.” She didn’t look at it. It was right there on the roof of her car and she kept her eyes on his face, which was harder. “It’s the only thing I’d have asked.”" },
            { t: 'p', text: "He decided not to think about that until later. He thought about it immediately." }
          ] }
        ] },
      { tag: 'Accept', text: "“Agreed.”",
        fx: { flag: { rule4: 'plain', numbersSwapped: true }, log: "Accepted rule four." },
        blocks: [
          { t: 'p', text: "“Agreed.”" },
          { t: 'p', text: "She waited. He could see her doing it; she had left a space after the word, about the size of a clause. He didn’t put anything in it." },
          { t: 'p', text: "“And I’ll give you one free,” she said, without looking at it. “No questions about your hand. You didn’t ask. I’m noticing you didn’t ask.”" },
          { t: 'p', text: "It was right there on the roof of her car. He left it there. A thing you were handed was not the same as a line you drew yourself; he knew that, and so did she, and she had handed it over anyway, and he found he had no idea what the polite response was to being fenced in for your own good." },
          { t: 'p', text: "“Okay,” he said. It was a new one. He would have to work out later which." },
          { t: 'p', text: "“That isn’t a thank-you,” she observed." },
          { t: 'p', text: "“You didn’t ask for one.”" },
          { t: 'p', text: "“No.” Something at the corner of her mouth, there and gone. “I’m noticing that as well.”" }
        ] },
      { tag: 'Push', text: "“The sister. Does she count as home?”",
        fx: { stat: { 'caroline.tension': 2, 'caroline.trust': -2 }, flag: { rule4: 'pushed' }, log: "Asked what rule four covered." },
        goto: 'lot_early' }
    ] },
    { t: 'p', text: "“I’ll go first,” she said. “It’s still my game.”" },
    { t: 'p', text: "She laid the notebook on the roof beside the bill, and the pen on the notebook, and took her hand away from both. A freight train was going through town a long way south; you could hear how long it was." },
    { t: 'if', cond: "f.toldTeach && f.seminar", then: [
      { t: 'p', text: "“Off the record. A week ago Monday you walked into a room you weren’t enrolled in, and you stayed. What did it feel like?”" },
      { t: 'p', text: "He had never told her about the room. He had come out of Ballantine on a Thursday carrying a drop/add slip in his back pocket like an egg, and a girl on a sidewalk had drawn her own conclusions, down to the day. And she was the one person in Indiana who knew what that room was to him. She had it from a staircase, where it had never happened." }
    ], else: [
      { t: 'if', cond: "f.toldTeach", then: [
        { t: 'p', text: "“Off the record. You told me what you wanted. It’s been two weeks. Why haven’t you gone to look at it?”" },
        { t: 'p', text: "There were forty thousand people on this campus, and exactly one of them was in a position to ask him that. She had it from a staircase, where it had never happened. He had a paperback in his bag upstairs that he kept not returning." }
      ], else: [
        { t: 'p', text: "“Off the record. When was the last time you did something because you wanted to, and not because it was useful?”" },
        { t: 'p', text: "She asked it mildly. It went in like a splinter. He had carried three refrigerators, a futon and a redhead since he got to Bloomington, and she had apparently been keeping the list." }
      ] }
    ] },
    { t: 'choice', id: 'e2m7_herq', style: 'dialogue', prompt: "Her question. True, or forfeit.", options: [
      { tag: 'Truth', text: `{{ f.toldTeach ? (f.seminar ? "“Like catching. Like I knew where everything was going before it got there.”" : "“Because if I look at it I’ll want it.”") : "“Two weeks ago. A fire escape. I didn’t carry anything.”" }}`,
        fx: { stat: { 'caroline.trust': 1, 'wes.want': 1, 'otr.played': 1 }, log: "Answered Caroline’s second off-the-record question." },
        blocks: [
          { t: 'if', cond: "f.toldTeach && f.seminar", then: [
            { t: 'p', text: "“Like catching,” he said. “Like I knew where everything was going before it got there.”" },
            { t: 'p', text: "He hadn’t had the sentence until it was out. It surprised him. Twelve chairs and a rumpled man asking who decides what happened, and twice a week, for the length of a class, he knew where to set up." }
          ], else: [
            { t: 'if', cond: "f.toldTeach", then: [
              { t: 'p', text: "“Because if I look at it I’ll want it.”" },
              { t: 'p', text: "It came out level. He had not known it was that simple until he heard it land on the canvas: one line, no footnote." }
            ], else: [
              { t: 'set', fx: { stat: { 'caroline.tension': 2 } } },
              { t: 'p', text: "“Two weeks ago,” he said. “A fire escape. I didn’t carry anything.”" },
              { t: 'p', text: "He watched that arrive. It took a moment, and then it was all the way to her ears, and she looked at the roof of her own car as if someone had left something on it." }
            ] }
          ] },
          { t: 'p', text: "She took it in without a headline. Her mouth opened on the follow-up; he could see three of them lined up at the gate. The rule shut it for her. She stood there, having built the thing, on the wrong side of it for the second time." },
          { t: 'p', text: "Then one anyway. Softly, in small type:" },
          { t: 'p', text: "“Area Man Admits It.”" },
          { t: 'p', text: "The pen stayed on the notebook. Her hand stayed off the pen. It looked as if it cost about what a correction did, and she paid it standing up, and he understood that he had just been given the rarest thing she had: an answer of his, left exactly where he’d put it." }
        ] },
      { tag: 'Forfeit', text: "“Forfeit.”",
        fx: { stat: { 'caroline.tension': 2, 'otr.played': 1 }, flag: { firstCorrection: true, 'otr.corrections': ['s1e02_language'] }, log: "Forfeited, and signed a correction on the roof of a car." },
        blocks: [
          { t: 'p', text: "“Forfeit.”" },
          { t: 'p', text: "“On night two.” She was trying to be severe about it, and it wasn’t taking; the pen was in her hand already. “You would rather sign something than say something. I’d like that understood. It’s going in the file.”" },
          { t: 'p', text: "She opened the notebook from the back and took a page out against the roof of the car, a quarter inch at a time down the stitching, the way you’d take a check out of a book that had them numbered. Then she wrote on the canvas, fast, without crossing anything out. She’d had it composed. He wondered which Monday." },
          { t: 'p', text: "She turned the page to face him and pushed it across with one finger." },
          { t: 'p', text: "*Correction: Mr. Kincaid has represented accounting as “a language.” It is, in fact, a hiding place. We regret the error.*" },
          { t: 'p', text: "Tiny, slanted, and every letter of it readable. Under it, a ruled line, and an X." },
          { t: 'p', text: "“I said that to my mother.”" },
          { t: 'p', text: "“You said it to me, in an aisle, on the thirty-first of August. I’m not responsible for your earlier editions. Sign.”" },
          { t: 'p', text: "He signed. The canvas gave under the pen, so that *Wes Kincaid* came out looking as if it had been written on a boat. He held the page out to her across the roof. She didn’t take it." },
          { t: 'p', text: "“The subject retains the correction.”" },
          { t: 'p', text: "He folded it in four and put it in his wallet, behind the student ID." }
        ] },
      { tag: 'Question back', text: "“What did you think of the speech?”",
        fx: { stat: { 'caroline.tension': 1, 'otr.played': 1 }, flag: { firstCorrection: true, 'otr.corrections': ['s1e02_language_questions'] }, log: "Answered a question with a question, and signed a correction." },
        blocks: [
          { t: 'p', text: "“What did you think of the speech?”" },
          { t: 'p', text: "“Answering a question with a question is a forfeit. I’d have thought two weeks was long enough to learn the bylaws.”" },
          { t: 'p', text: "“There are bylaws?”" },
          { t: 'p', text: "“There’s case law. You’re most of it.” The pen was in her hand already." },
          { t: 'p', text: "She opened the notebook from the back and took a page out against the roof of the car, a quarter inch at a time down the stitching, the way you’d take a check out of a book that had them numbered. Then she wrote on the canvas, fast, without crossing anything out, turned the page to face him, and pushed it across with one finger." },
          { t: 'p', text: "*Correction: Mr. Kincaid has represented accounting as “a language.” It is, in fact, a hiding place, and he answers questions with questions. We regret the error.*" },
          { t: 'p', text: "Tiny, slanted, and every letter of it readable. Under it, a ruled line, and an X." },
          { t: 'p', text: "“That’s two charges.”" },
          { t: 'p', text: "“It’s one sentence. I’m very economical. Sign.”" },
          { t: 'p', text: "He signed. The canvas gave under the pen, so that *Wes Kincaid* came out looking as if it had been written on a boat. He held the page out to her across the roof. She didn’t take it." },
          { t: 'p', text: "“The subject retains the correction.”" },
          { t: 'p', text: "He folded it in four and put it in his wallet, behind the student ID." }
        ] }
    ] },
    { t: 'p', text: "“Your turn.”" },
    { t: 'p', text: "She stood straight in the angle of the door, chin level, the way you stand when you have decided to be good about the needle." },
    { t: 'p', text: "“One question. Not Reid. Not home. Not the hand.” She turned the keys over once in her palm. “And I’d steer you off idle remarks made after midnight. I make a great many. They don’t repay study.”" },
    { t: 'p', text: "She had pitched around it before he’d even come set. He had been behind a plate long enough to know what that told you about the pitch." },
    { t: 'choice', id: 'e2c10_hisq', style: 'dialogue', prompt: "One question. Not Reid. Not home. Not the hand.", options: [
      { tag: 'The real one', text: "“Why ‘good’?”",
        fx: { stat: { 'caroline.tension': 2, 'caroline.trust': 1 }, flag: { wesCorrection: true }, log: "Night two. Rule four." },
        hint: "Caroline will remember that.",
        blocks: [
          { t: 'p', text: "“Off the record,” he said. “Why ‘good’?”" },
          { t: 'p', text: "She had known for two weeks that it was coming. She had built a fence in front of it thirty seconds ago, out loud, with a joke on top. It got her anyway." },
          { t: 'beat', text: "One full second of nothing." },
          { t: 'p', text: "No cheek. No minute. Only a girl beside a car with her keys in her hand and her face gone as plain as a page somebody had turned to find the next one blank. South of campus the freight train leaned on its horn, and let off." },
          { t: 'p', text: "“Forfeit.”" },
          { t: 'p', text: "Fast, and light: the way you fold a hand you could have played." },
          { t: 'p', text: "“You can do that?”" },
          { t: 'p', text: "“I wrote the rule. Write it.”" },
          { t: 'p', text: "She tore the page out herself, a quarter inch at a time down the stitching, and put it on the roof in front of him with the pen on top. Caroline Whitlock did not lose. He had known her two weeks and would have put money on it. She stood on the other side of a Saab and waited to be written up, like someone holding out an arm for a shot." },
          { t: 'p', text: "He had never written one. He found that he knew the house style anyway. You could pick up the house style off her the way you pick up a pitcher’s tell, by catching him at it." },
          { t: 'p', text: "He wrote slowly, in block capitals, because his handwriting was not a thing you put on a document. The canvas gave under every stroke." },
          { t: 'p', text: "*Correction: Ms. Whitlock has described a remark made at 12:41 a.m. on August 27 as “idle.” The record does not support “idle.” We regret the error.*" },
          { t: 'p', text: "He had not known he had the minute until his hand wrote it. Somebody had taught him to want those." },
          { t: 'p', text: "She read it upside down, across the roof, once. He watched her eyes stop at the time, and again at *idle*, and go on to the end. She did not dispute a word of it. She took the pen by its far end, turned the page a quarter turn, and signed under his capitals: *C.E.W.*" },
          { t: 'p', text: "Three letters, like grass in wind. She had not given a reason. She had put her initials under the fact that there was one." },
          { t: 'p', text: "“The subject retains the correction,” he said, and held it out." },
          { t: 'p', text: "“The subject has nowhere to keep it.” She capped the pen. “You do.”" },
          { t: 'p', text: "He folded it in four and put it in his wallet, behind the student ID." }
        ] },
      { tag: 'The door', text: "“Where were you going, on Seventh Street?”",
        cond: "f.pyle !== 'asked'", lockedHint: "You spent that one in daylight.",
        fx: { stat: { 'caroline.trust': 2, 'caroline.bond': 1 }, flag: { knowsBuilding: true }, log: "Night two. Rule four." },
        blocks: [
          { t: 'p', text: "“Off the record,” he said. “Where were you going, on Seventh Street?”" },
          { t: 'p', text: "He’d had it for six days. He had stood on a sidewalk in daylight with the whole question in his hand and not spent it, and it had sat in his pocket ever since like a coin from another country." },
          { t: 'p', text: "She looked at him the way you look at a man who has just paid cash. She could have forfeited. He watched her price it." },
          { t: 'if', cond: "f.pyle === 'door'", then: [
            { t: 'p', text: "“I said a week. It’s been six days.”" },
            { t: 'p', text: "“I rounded.”" },
            { t: 'p', text: "“You would.” But it had gone in. He saw it go." }
          ] },
          { t: 'p', text: "“A building I haven’t gone into yet.”" },
          { t: 'p', text: "“Which—”" },
          { t: 'p', text: "“One question, Kincaid.”" },
          { t: 'p', text: "But she was nearly smiling. It was true. It had been trimmed to the bone before it left the premises, and it was also, he was fairly sure, more than anyone else on earth had been told. He knew which building. He had read the name over the door, and it was a name he knew. He let her not say it. *Yet* was carrying the whole sentence, and she had put it there herself." },
          { t: 'p', text: "“You’re not going to ask why I haven’t.”" },
          { t: 'p', text: "“I’m out of questions.”" },
          { t: 'p', text: "“You’re *out of questions*.” She repeated it like the label on an appliance that had turned out, against all experience, to do what it said. “Area Man Observes Limit. I’d frame that, if I had a wall.”" }
        ] },
      { tag: 'Soft', text: "“Did you like the speech? You. Not the room.”",
        fx: { stat: { 'caroline.bond': 2 }, log: "Night two. Rule four." },
        blocks: [
          { t: 'p', text: "“Off the record,” he said. “Did you like the speech? You. Not the room.”" },
          { t: 'p', text: "She had a paragraph ready about the room. He watched her set it down." },
          { t: 'p', text: "“I cried at the letter.” She said it to the roof of the car, quickly, like someone getting a splinter out. “Kennedy’s. I was on a windowsill next to a boy scoring the President’s applause, and I cried. If you ever repeat that—”" },
          { t: 'p', text: "“It never happened.”" },
          { t: 'p', text: "“…No. It didn’t.”" },
          { t: 'p', text: "He had looked at the windowsill once, during the letter. Her face had been turned to the glass. He had thought she was looking at the stadium lights." },
          { t: 'p', text: "“It was a good letter,” he said. That wasn’t repeating anything. That was a review." },
          { t: 'p', text: "“So I’m told.”" },
          { t: 'p', text: "“You were there.”" },
          { t: 'p', text: "“I’m *told*,” said Caroline Whitlock, with dignity, and he let the record show that she had learned of the letter from a third party. She was looking at him as she said it, though, straight across the roof, with her eyes a little too bright for the lot light to account for. She didn’t hide them. Hiding them would have meant something had happened." }
        ] }
    ] },
    { t: 'p', text: "The train was gone. The lot had the particular quiet of a place built for fifty thousand people with two in it." },
    { t: 'p', text: "“That’s one each,” she said. She slid the pen back into the spine of the notebook until it clicked. “Game’s over until tomorrow.”" },
    { t: 'p', text: "“Is there a—”" },
    { t: 'p', text: "“Don’t. I’ve had to say *obviously* once already this month, and it took something out of me.”" },
    { t: 'p', text: "She glanced over her own shoulder, then, down the row of cars, with the expression of someone doing a sum she already had the answer to." },
    { t: 'p', text: "“The silver one is yours. The one with the opinions.”" },
    { t: 'p', text: "“How do you know that?”" },
    { t: 'p', text: "“It’s the only car in this lot parked so it can see the exit.”" },
    { t: 'p', text: "He looked. The Accord sat four spaces down, backed in, nose to the lane, the way he had left it on move-in day. He had not thought of it as a decision. He had thought of it as parking." },
    { t: 'p', text: "“Area Car Faces Door,” said Caroline Whitlock, with great satisfaction. Then she held her hand out over the canvas, palm up. “Phone.”" },
    { t: 'p', text: "He set it in her palm the way you’d set a chip on felt. She typed with both thumbs, fast, on glass, with the faint distaste of a BlackBerry owner asked to play a piano that has no keys. She handed it back by the edges." },
    { t: 'p', text: "A new contact. Not her name." },
    { t: 'beat', text: "CORRECTIONS DESK" },
    { t: 'p', text: "And an 847 number." },
    { t: 'p', text: "“That’s not a name.”" },
    { t: 'p', text: "“It’s a department. You’ll find it keeps odd hours.”" },
    { t: 'p', text: "“In case anyone reads over your shoulder.”" },
    { t: 'p', text: "“Who’d read over my shoulder?”" },
    { t: 'p', text: "“I met her at seven forty-one.” A beat. “She’s very quick. I liked her. Don’t tell her that.”" },
    { t: 'p', text: "Behind him, through sixty yards of dark and a pane of lobby glass, there was a desk with a light over it. He did not turn around. It was the second time tonight she had put Dani Castellano in the conversation without once using her name, and the second time he had stood there and let her." },
    { t: 'p', text: "“You don’t text me. I text you. Anything with a time stamp is on the record, so it will read like the record. Do you understand?”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“You will.”" },
    { t: 'p', text: "“And if there’s something I have to tell you?”" },
    { t: 'p', text: "“Then write it down and see if it’s still true in the morning. Most things aren’t.” The keys went over in her hand. “The ones that are, I’ll have gotten to first.”" },
    { t: 'p', text: "The BlackBerry was already going back into the jacket. She had read his number off his own screen and put it in while he was reading hers. He didn’t get to see under what." },
    { t: 'p', text: "She took the thousand pages off the roof. She got in. He stayed on his side with the car between them and did not put a hand on the door. The starter ground, thought better of it, and caught on the second try." },
    { t: 'p', text: "Through the glass, at public width, to the windshield:" },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "He tapped the canvas twice with two fingers. “Whitlock.”" },
    { t: 'p', text: "She backed out, hands at ten and two, and did not look over. Two weeks ago she had gone through a door with his beer. Tonight she took nothing of his with her. She had left something instead, which he suspected was worse." },
    { t: 'if', cond: "has('wesCorrection')", then: [
      { t: 'p', text: "He had a page in his wallet with her initials on it. He had asked the one question, and she had chosen to lose rather than answer it, and then she had signed. He did not know what that was. He knew it was not nothing, because he had it in writing." }
    ], else: [
      { t: 'if', cond: "chose('e2m7_herq', 1) || chose('e2m7_herq', 2)", then: [
        { t: 'p', text: "He had a page in his wallet that said accounting was a hiding place. He had signed it. He had not, he noticed, disputed it." }
      ] }
    ] },
    { t: 'p', text: "The taillights went out of the lot and were gone. He looked at the phone once more. CORRECTIONS DESK had filed itself between his brother and his father, two lines above *Dani (5)*. The phone saw no difficulty with this." },
    { t: 'p', text: "He stood in the stadium lot at 11:50 with an 847 number, and the watch on, and the light." }
  ],
  next: 'desk_close'
});
