PART('porch_rail', {
  title: "Night Four",
  location: "Phi Lambda Nu · the porch rail, North Jordan Avenue",
  time: "Sun Oct 4, 2009 · 10:50 PM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Phi Lambda Nu was voting in its basement. Rushees were barred from the property until it finished, under a rule the chair had invented on Thursday. Wes was on the porch." },
    { t: 'p', text: "Tack had put him there. At ten he had stopped in the front door on his way down, like a man going to a meeting he would rather have missed. “Somebody ought to watch the street while they argue about you,” he said. “Don’t touch my chair.” So Wes was in the other one. It was a wooden stool from the kitchen that had come out in September and had stood around ever since, as if it were waiting for somebody. He had his boots on the rail. Herman B lay along the boards beside him, bare-necked. Every few minutes the croquet mallet came up through the floor, like something wrong with the plumbing. The radiator in the front hall was knocking in Morse." },
    { t: 'p', text: "She crossed Jordan at ten to eleven, in the middle of the block. It took her eleven steps. He counted them now, too." },
    { t: 'p', text: "He had never seen her like this. The camel coat was new. Her hair was done, and it was a different doing than the one he knew. The pearls were on. She had lipstick on, at eleven o’clock on a Sunday night, to cross a street. Every surface of her was finished. He ought to have been knocked flat. He found instead that he wanted to put the back of his hand against her forehead, the way his mother did, and check her for a fever." },
    { t: 'p', text: "She came up the steps. She did not sit on the top one. She looked at Tack’s chair, standing empty at the head of the porch beside its coffee can, and read something on it that he could not see, and left it alone. She took the wicker thing from beside the canoe. She dragged it along the boards herself, in that coat, and set it at the rail. Thirty inches, with the dog between." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "She sat like a woman at a board meeting, and looked the dog over. “He’s out of uniform again.”" },
    { t: 'p', text: "“They’re voting. He’s recused.”" },
    { t: 'p', text: "“On what grounds?”" },
    { t: 'p', text: "“He knows all the candidates.”" },
    { t: 'p', text: "The mallet, below: twice, and a voice. She looked at the floorboards. “Is that you?”" },
    { t: 'p', text: "“That’s a croquet mallet.”" },
    { t: 'p', text: "“I meant are they voting on *you.*”" },
    { t: 'p', text: "“Among others.”" },
    { t: 'p', text: "“Area Man Awaits Verdict On Porch Of Own Trial.”" },
    { t: 'p', text: "“I was told to watch the street.”" },
    { t: 'p', text: "“And has it done anything?”" },
    { t: 'p', text: "“One thing. Eleven steps long.”" },
    { t: 'p', text: "“You *counted.*”" },
    { t: 'p', text: "“It’s a short street.”" },
    { t: 'p', text: "“It’s four lanes, Kincaid. I’ve crossed it more often than anyone living, and I’ve never once been met by a statistic.”" },
    { t: 'p', text: "She was very good tonight. She was about half a degree too good. Every line was coming off her finished, like the coat. He kept laughing, and he kept wanting to check the back of each one for a price tag." },
    { t: 'p', text: "“My father enjoyed you,” she said. It was a statement, addressed to the street. “He enjoys everyone; it’s a condition. My mother asked about your hand. At brunch.”" },
    { t: 'p', text: "He said nothing. His right hand was on the dog’s back. It stayed there." },
    { t: 'p', text: "“I told her you were holding a four-year-old. That’s all I said. I’d like it noted that I answered a question about you with a fact about a child.”" },
    { t: 'p', text: "“Noted.”" },
    { t: 'p', text: "“You note things now.”" },
    { t: 'p', text: "After that there was a silence, and it had a shape. Both of them knew the shape. It lasted about ten seconds. She straightened a pearl that was already straight. He looked at Zeta’s floodlights until they left a mark." },
    { t: 'p', text: "The dog sighed." },
    { t: 'p', text: "“Well,” said Caroline, to the dog." },
    { t: 'if', cond: "f.line === 'left'", then: [
      { t: 'p', text: "Then, briskly: “Friday. When you answered me. Where were you standing?”" },
      { t: 'p', text: "It was a daylight question. It had a time stamp on it. He told her: a parking garage, with the radio on. A man from this house, upstairs, eleven numbers from a window, by himself." },
      { t: 'p', text: "She was quiet for some time." },
      { t: 'p', text: "“Don’t do that.”" },
      { t: 'p', text: "“You asked me a question.”" },
      { t: 'p', text: "“I asked whether you were *watching.* I didn’t ask you to leave a soldier in a line.” The grammar had gone very straight. “I can’t have people paying for me, Kincaid. I’d have to start counting.”" },
      { t: 'set', fx: { stat: { 'caroline.trust': -1 } } }
    ] },
    { t: 'p', text: "He had had it since half past ten on Saturday morning. A printout on a card table, and a name read off it by a treasurer who would not look up. It had sat on his chest ever since, about where a child had been. He knew a thing about the house across the street. He knew, to the page, where she would put it." },
    { t: 'choice', id: 'e4c9_numbers', style: 'dialogue', prompt: "He knows a thing about the house across the street. He knows where she’d put it.", options: [
      { tag: 'Volunteer', text: "“I’m going to say a thing. It isn’t a question.”",
        fx: { flag: { numbers: 'told' }, log: "Volunteered something on a porch." },
        blocks: [
          { t: 'p', text: "“I’m going to say a thing,” he said. “It isn’t a question.”" },
          { t: 'p', text: "Her head came around." },
          { t: 'p', text: "He said it flat, as he would have read back a sign. “The alumni board across the street has a housing corporation. In September it paid for a survey of this lot; {{has('surveyorCard') ? 'I read the client off the clipboard myself' : 'I watched the man set up the tripod'}}. The corporation has a development partner. In Chicago. The partner needs a closing he can show by the end of the year. On Friday the board’s chairman sent an email telling them to hurry it up, in light of the day’s news. It went out at 4:02 in the afternoon. That was four hours after a vote in Copenhagen.”" },
          { t: 'p', text: "He did not say a surname. He did not say *your.* He had built it the way she built a brief, so that there was nothing in it you could take out. She had gone still at *partner.* She stayed still through the rest of it, with one hand in the air above the dog." },
          { t: 'p', text: "“Stop.” Her voice was very quiet. “Before you say one more word. On or off. Pick.”" }
        ] },
      { tag: 'Keep', text: "Keep it.",
        fx: { flag: { numbers: 'kept' }, log: "Kept something to himself on a porch." },
        blocks: [
          { t: 'p', text: "He put it back. It took a second, and it showed; he could feel it showing." },
          { t: 'p', text: "She watched him not say it. She was a professional watcher of that." },
          { t: 'p', text: "“You have a question you’re not asking.”" },
          { t: 'p', text: "“I have a fact I’m not volunteering.”" },
          { t: 'p', text: "“…That’s a different thing.”" },
          { t: 'p', text: "“I know.”" },
          { t: 'p', text: "“I know you know. I’m working out whether I’m grateful.”" },
          { t: 'p', text: "She worked on it for a while, with the dog’s ear between two fingers. She never did say." }
        ] },
      { tag: 'Ask', text: "“What does Reid’s father want with our lot?”",
        fx: { stat: { 'caroline.trust': -2 }, flag: { numbers: 'asked', rule4Pushed: true }, log: "Asked the one kind of question he had agreed not to." },
        blocks: [
          { t: 'p', text: "“What does Reid’s father want with our lot?”" },
          { t: 'p', text: "It was out before he had weighed it. It was a question, and it had two forbidden nouns in it. He heard both of them land on the boards." },
          { t: 'p', text: "She stood up. She did it without hurry. The wicker let her go with a small noise." },
          { t: 'p', text: "“That is a question about Reid, and it is a question about home.” Her voice was level, and every clause was armored. “And you agreed. In a parking lot. At eleven-fourteen at night.”" },
          { t: 'p', text: "“I know.”" },
          { t: 'p', text: "“Then I’ll assume you were tired.”" },
          { t: 'p', text: "She was not angry. He could have done something with angry. She was looking at him as she would have looked at a paragraph she had liked, in which she had found a mistake." }
        ] }
    ] },
    { t: 'if', cond: "f.numbers !== 'asked'", then: [
      { t: 'if', cond: "f.numbers === 'told'", then: [
        { t: 'p', text: "He started to answer, and she held up the hand." },
        { t: 'p', text: "“No. Listen first. If it’s off, I can’t use it. I can’t confirm it with anyone. I can’t act as though I know, and I can’t un-know it. It just sits. If it’s on, it’s mine, and I’ll do with it what a paper does. I won’t tell you what.” It was the most she had ever said to him about her work, and she said it to his face. “That’s the entire difference. I need you to choose it, and not me.”" },
        { t: 'choice', id: 'e4m7_record', style: 'dialogue', prompt: "“On or off. Pick.”", options: [
          { tag: 'Off', text: "“Off the record.”",
            fx: { stat: { 'caroline.trust': 1 }, flag: { lot: 'off' }, log: "Chose which way a fact would go." },
            blocks: [
              { t: 'p', text: "“Off the record.”" },
              { t: 'p', text: "“Then it never happened.”" },
              { t: 'p', text: "She looked across the street at the white columns and the floodlights on their timer. She spent her Saturdays in that house." },
              { t: 'p', text: "“You’ve just made me carry something I can’t put down.” She said it without complaint, like an invoice. “I want you to know I know you did that on purpose. And that it was the kinder one.”" }
            ] },
          { tag: 'On', text: "“On the record.”",
            fx: { stat: { 'caroline.trust': 1, 'caroline.bond': 1 }, flag: { lot: 'on' }, log: "Chose which way a fact would go." },
            blocks: [
              { t: 'p', text: "“On the record.”" },
              { t: 'p', text: "“Then say it again, slowly. Tell me what you saw, and tell me what you were told. Those are different columns.”" },
              { t: 'p', text: "The pad came out of the camel coat. It was the spiral one. For four minutes he watched her become somebody else. There was no charm in it and no hinge. There was a pencil. She asked him what time, and how he knew the time. She asked who had held the clipboard. When he said “a brother told me,” she waited to see whether he would say which, and he didn’t." },
              { t: 'p', text: "“Good. Don’t.”" },
              { t: 'p', text: "At the end she read one sentence back to him, exactly, with the pauses where he had put them." },
              { t: 'p', text: "“That’s what you said?”" },
              { t: 'p', text: "“That’s what I said.”" },
              { t: 'p', text: "“Then it’s yours, and I can’t change a word of it.” She closed the pad. It was 11:40. It took her a moment to come back from wherever the pencil lived." }
            ] }
        ] },
        { t: 'p', text: "“You’ll have noticed it wasn’t a question,” he said." },
        { t: 'p', text: "“I noticed.”" },
        { t: 'p', text: "“I noticed on Thursday. You said you’d be between two parents and a Halloran. I hadn’t asked.”" },
        { t: 'p', text: "She went back through Thursday in her head. He watched her do it: a parking lot, a car door, a stub. He watched her find it." },
        { t: 'p', text: "“…I *did* say that.”" },
        { t: 'p', text: "“Rule four says no questions about. It doesn’t say anything about statements.”" },
        { t: 'p', text: "“I wrote that rule.”" },
        { t: 'p', text: "“I know. I’ve read it more carefully than you have.”" },
        { t: 'p', text: "The honk got as far as her teeth. She strangled it at birth, with a hand flat over her mouth, and her eyes went wide above the hand. It was the first real thing on her face all night. He would have paid for it." },
        { t: 'p', text: "“That’s a very dangerous thing to have found,” she said, through her fingers." },
        { t: 'p', text: "“I’m not going to use it much.”" },
        { t: 'p', text: "“No.” The hand came down. “I don’t suppose you are. That’s what’s dangerous about it.”" }
      ] },
      { t: 'p', text: "She looked at his boots on the rail. She looked at Zeta’s porch, which was dark, and at the yellow bulb over their heads, and at the dog. Then Caroline Whitlock slid eight inches down in a wicker chair, in a camel coat, and put her feet up." },
      { t: 'p', text: "Brown loafers, crossed at the ankle, on the rail. They were eighteen inches from his. Nothing touched. The rail took the weight of both of them and creaked once, like a pew. He had seen her hand go out to a porch rail twice, across the street, and both times he had looked away. This was a different rail, and a different end of her. Neither of them looked at their feet." },
      { t: 'p', text: "“Don’t,” she said, pleasantly." },
      { t: 'p', text: "“I didn’t say anything.”" },
      { t: 'p', text: "“You were about to say something about the nineteenth century.”" },
      { t: 'p', text: "“I was going to say the rail’s rated for it.”" },
      { t: 'p', text: "“Citation needed.”" },
      { t: 'if', cond: "f.numbers !== 'told'", then: [
        { t: 'p', text: "It got half a note out before her hand arrived. “That,” she said through her fingers, “was a cough.”" }
      ] },
      { t: 'if', cond: "has('blogComment')", then: [
        { t: 'p', text: "They were his words. He had left seven on a web page, and those were the first two. She had never said them to his face before, and she knew it. She looked straight ahead and gave them time to arrive." }
      ] },
      { t: 'p', text: "Her left hand had gone down to the dog’s ear. His right was on the dog’s back. Herman B slept between two chairs with a hand at each end of him. He was the only thing on that porch they were both touching." },
      { t: 'p', text: "From down there she could see what he saw every night from this rail: the white columns, the swing, the floodlights on their timer. She looked at it past the toes of her loafers." },
    { t: 'p', text: "“So that’s what it looks like from over here.” A pause. “It’s smaller.”" },
    { t: 'p', text: "“It’s the same size.”" },
    { t: 'p', text: "“It is *not* the same size, Kincaid. I’ve measured it from both ends now.”" },
    { t: 'p', text: "“It’s night,” he said." },
      { t: 'p', text: "“It is.”" },
      { t: 'p', text: "“You owe me one.”" },
      { t: 'p', text: "“I owe you one. Off the record.”" },
      { t: 'p', text: "“Off the record.”" },
      { t: 'if', cond: "has('toldHerHeKnows')", then: [
        { t: 'p', text: "She asked it of the street. “When you told me you knew. About the page. Were you pleased with yourself, or frightened for me?”" }
      ], else: [
        { t: 'if', cond: "has('blogComment')", then: [
          { t: 'p', text: "She asked it of the street. “Why a comment? You had a porch. You had my name. You left seven words where anyone on earth could have, and no one on earth would have.”" }
        ], else: [
          { t: 'p', text: "She asked it of the street. “There is a web page. You’ve read it; I’ve known that for a week, from how carefully you don’t quote it. You knew for eleven days and said nothing. Was that tact or cowardice? I can’t tell with you. I can always tell.”" }
        ] }
      ] },
      { t: 'choice', id: 'e4m8_herq', style: 'dialogue', prompt: "Her question. It has to be answered true.", options: [
        { tag: 'Truth', text: "“The page didn’t have your name on it. I figured that was yours to put there.”",
          cond: "has('blogComment') && !has('toldHerHeKnows')",
          fx: { stat: { 'caroline.trust': 1 }, log: "Answered Caroline’s fourth off-the-record question." },
          blocks: [
            { t: 'p', text: "“The page didn’t have your name on it. I figured that was yours to put there.”" },
            { t: 'p', text: "She didn’t move. “You let me stay anonymous to you.”" },
            { t: 'p', text: "“You were anonymous to everybody. I didn’t want to be the exception you hadn’t chosen.”" },
            { t: 'p', text: "“…Noted,” she said. There was no pad. Her voice did something on the first syllable, and she let it." }
          ] },
        { tag: 'Truth', text: "“I wanted you to get one piece of mail from somebody who didn’t know your mother.”",
          cond: "has('blogComment') && !has('toldHerHeKnows')",
          fx: { stat: { 'caroline.bond': 1 }, log: "Answered Caroline’s fourth off-the-record question." },
          blocks: [
            { t: 'p', text: "“I wanted you to get one piece of mail from somebody who didn’t know your mother.”" },
            { t: 'p', text: "That one went in. He saw it go." },
            { t: 'p', text: "“You know my mother now.”" },
            { t: 'p', text: "“I’ve met her.”" },
            { t: 'p', text: "“That’s what I said.” A breath. “She’d have known it was you, too. From *footnote.* She’d have thought less of you for the colon.”" }
          ] },
        { tag: 'Deflect', text: "“Historically, there’s a distinguished tradition of—”",
          fx: { flag: { firstCorrection: true }, log: "Reached for history, and signed for it." },
          blocks: [
            { t: 'p', text: "“Historically, there’s a distinguished tradition of—”" },
            { t: 'p', text: "“Forfeit.”" },
            { t: 'p', text: "She had it written before he had closed his mouth. She used the back of a brunch receipt, on her knee, in the small slanted hand, and crossed nothing out. She set it on the dog with the pen on top. That was neutral ground." },
            { t: 'if', cond: "has('blogComment') && !has('toldHerHeKnows')", then: [
              { t: 'p', text: "*Correction: Mr. Kincaid has described his comment as “anonymous.” It was signed in every word. We regret his penmanship.*" }
            ], else: [
              { t: 'p', text: "*Correction: Mr. Kincaid was asked a question at 11:52 p.m. and replied with a century. It was the wrong one. We regret his sources.*" }
            ] },
            { t: 'p', text: "He signed it. “The subject retains the correction,” she said." },
            { t: 'if', cond: "has('wesCorrection')", then: [
              { t: 'p', text: "He folded it in four. That made two pages of hers in one wallet. He was starting to need a bigger wallet." }
            ], else: [
              { t: 'p', text: "He folded it in four and put it behind the student ID." }
            ] }
          ] },
        { tag: 'Truth', text: "“Frightened for you.”",
          cond: "has('toldHerHeKnows')",
          fx: { stat: { 'caroline.trust': 1 }, log: "Answered Caroline’s fourth off-the-record question." },
          blocks: [
            { t: 'p', text: "“Frightened for you. If I could work it out from a cane and a semicolon, so could somebody who didn’t like you.”" },
            { t: 'p', text: "“…Noted,” she said. There was no pad. Her voice did something on the first syllable, and she let it." }
          ] },
        { tag: 'Truth', text: "“Pleased with myself. For about a block.”",
          cond: "has('toldHerHeKnows')",
          fx: { stat: { 'caroline.bond': 1 }, log: "Answered Caroline’s fourth off-the-record question." },
          blocks: [
            { t: 'p', text: "“Pleased with myself. For about a block. Then I thought about who else reads.”" },
            { t: 'p', text: "“A block.” The cheek. “I’d have given you two. It was a good catch.”" }
          ] },
        { tag: 'Truth', text: "“Tact. It was yours to tell.”",
          cond: "!has('blogComment') && !has('toldHerHeKnows')",
          fx: { stat: { 'caroline.trust': 1 }, log: "Answered Caroline’s fourth off-the-record question." },
          blocks: [
            { t: 'p', text: "“Tact. It didn’t have your name on it. I figured that was yours to put there.”" },
            { t: 'p', text: "“…Noted,” she said. There was no pad. Her voice did something on the first syllable, and she let it." }
          ] },
        { tag: 'Truth', text: "“Cowardice. I liked having something of yours you hadn’t handed me.”",
          cond: "!has('blogComment') && !has('toldHerHeKnows')",
          fx: { stat: { 'caroline.bond': 1 }, log: "Answered Caroline’s fourth off-the-record question." },
          blocks: [
            { t: 'p', text: "“Cowardice. I liked having something of yours you hadn’t handed me.”" },
            { t: 'p', text: "That one went in. He saw it go. “That’s theft, Kincaid,” she said, to the street, quite gently. “I’d have done the same.”" }
          ] }
      ] },
      { t: 'p', text: "The mallet came up through the boards, once. Somebody down there had lost a point of order." },
      { t: 'p', text: "“Yours,” she said. She did not sit up for it this time. Her feet stayed where they were. “Not Reid. Not home. Not the hand.”" },
      { t: 'p', text: "He had one. He had had it since 9:43 on Saturday night. It was the only question he had." },
      { t: 'choice', id: 'e4c10_hisq', style: 'dialogue', prompt: "“Yours. Not Reid. Not home. Not the hand.”", options: [
        { tag: 'The work', text: "“What are you not writing?”",
          fx: { stat: { 'caroline.trust': 1 }, flag: { e4q: 'spike' }, log: "Night four. A rail on North Jordan." },
          blocks: [
            { t: 'p', text: "“Off the record. What are you not writing?”" },
            { t: 'p', text: "She could have forfeited. He watched her look at her loafers on the rail and decide against it." },
            { t: 'p', text: "“On Friday I wrote nine hundred words about a city that lost something. It was good. I deleted it at four o’clock, one letter at a time.”" },
            { t: 'p', text: "“Why?”" },
            { t: 'p', text: "“That’s a second question.” She let it lie there for a moment. Then she answered it anyway, and he could see that she had found she wanted to. “Because I was standing too close to it to see it. I’d have had to say so in the first paragraph. I couldn’t work out how to say so.”" },
            { t: 'p', text: "He left it there." }
          ] },
        { tag: 'Her', text: "“August. Three guesses. What did you get wrong?”",
          fx: { stat: { 'caroline.bond': 1 }, flag: { e4q: 'wrong' }, log: "Night four. A rail on North Jordan." },
          blocks: [
            { t: 'p', text: "“Off the record. August. Three guesses. What did you get wrong?”" },
            { t: 'if', cond: "chose('c06_guesses',0)", then: [
              { t: 'p', text: "“I didn’t get anything wrong. You conceded two and a half.”" }
            ], else: [
              { t: 'p', text: "“I didn’t get anything wrong. You conceded three, eventually.”" }
            ] },
            { t: 'p', text: "“The one you didn’t say out loud.”" },
            { t: 'p', text: "She looked at the side of his face for a long time." },
            { t: 'p', text: "“…That you were leaving. I had you as a person on his way out of every room he was in. I’d have put money on September.”" },
            { t: 'p', text: "“And?”" },
            { t: 'p', text: "“And you stay. You stay through the whole thing.” She said it to the street. “It’s extremely inconvenient.”" },
            { t: 'p', text: "It was as near as she could come to it from her side." }
          ] },
        { text: "“Saturday. Nine forty-one.”",
          cond: "false", lockedHint: "Not yet. She would have to answer, and then it would be true." },
        { tag: 'Withhold', text: "“I find I have nothing to ask you.”",
          fx: { stat: { 'caroline.trust': 1 }, flag: { e4q: 'withheld' }, log: "Night four. A rail on North Jordan." },
          blocks: [
            { t: 'p', text: "“I find I have nothing to ask you.”" },
            { t: 'p', text: "It was her own sentence, from the far end of this porch, two weeks old. She knew precisely which question he was not asking. There was only one." },
            { t: 'p', text: "“You always have a question.”" },
            { t: 'p', text: "“Then I’ve got one I’m not asking. That’s allowed. I checked the rules.”" },
            { t: 'p', text: "“…Somebody wrote those.”" },
            { t: 'p', text: "“Somebody did.”" },
            { t: 'p', text: "She did not thank him. She had been about to take her feet down; he had seen the ankles uncross. She crossed them again. They stayed on the rail four minutes longer than she had meant." }
          ] }
      ] },
      { t: 'set', fx: { stat: { 'otr.played': 1 } } },
      { t: 'if', cond: "s['caroline.trust'] > 10", then: [ { t: 'set', fx: { setStat: { 'caroline.trust': 10 } } } ] },
      { t: 'if', cond: "s['caroline.bond'] > 10", then: [ { t: 'set', fx: { setStat: { 'caroline.bond': 10 } } } ] },
      { t: 'p', text: "After that they sat. The yellow bulb had the last moths of the year. There were her loafers, and his boots, and eighteen inches of white rail between them, and under the gap a dog, asleep, as if he had been laid there to mark it. He had sat thirty inches from her on a floor, and on a step, and on a bench. He had never been given this: Caroline Whitlock tipped back with her ankles crossed, like somebody with nowhere to be. He knew it was a loan. He had a fair idea of the interest." },
      { t: 'p', text: "The mallet came down three times, and then no more. Under their feet a house had decided about four boys from Briscoe. Wes found that he had forgotten, for most of an hour, to care which way." },
      { t: 'p', text: "She took her feet down, one and then the other. By the time she was standing she was finished again: coat, pearls, spine. It was one motion. It hurt a little to watch, like seeing someone put a cast back on." },
      { t: 'p', text: "“Game’s over until tomorrow.”" },
      { t: 'p', text: "“Is there a—”" },
      { t: 'p', text: "“Don’t.” It was softer than the last time she had said it. She went down three steps and along the walk, and turned at public width." },
      { t: 'p', text: "“Kincaid.”" },
      { t: 'p', text: "He knocked twice on the porch post. He had got his knock back. “Whitlock.”" },
      { t: 'p', text: "She took Jordan in eleven steps. Behind him the front door opened. Rhett Strand was up from the basement for a bottle, with his tie over his shoulder. He had arrived in time to see two pairs of feet come down off one rail. His mouth opened. Then, for the first time since Wes had known him, he shut it." },
      { t: 'p', text: "“Don’t tell me,” Rhett said, to the dog. “I want to guess.”" },
      { t: 'p', text: "He went back down." }
    ], else: [
      { t: 'p', text: "She did not sit down again. She did not put her feet anywhere. Under the boards the mallet came down three times, and then no more, and a house had decided about four boys from Briscoe." },
      { t: 'p', text: "“There’s no game tonight,” she said. She buttoned the camel coat, bottom to top. She went down three steps and along the walk, and turned at public width. He had it coming, and she did it anyway." },
      { t: 'p', text: "“Kincaid.”" },
      { t: 'p', text: "He knocked twice on the porch post. “Whitlock.”" },
      { t: 'p', text: "She took Jordan in eleven steps. Behind him the front door opened. Rhett Strand was up from the basement for a bottle, with his tie over his shoulder. He saw one pair of boots on a rail, an empty wicker chair, and a girl walking away. His mouth opened. Then, for the first time since Wes had known him, he shut it." },
      { t: 'p', text: "“Don’t tell me,” Rhett said, to the dog. “I want to guess.”" },
      { t: 'p', text: "He went back down." }
    ] },
    { t: 'if', cond: "f.numbers === 'asked'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
        { from: 'CORRECTIONS DESK', text: "Correction: Rule four was described on Sept. 9 as 'agreed.' It was. The desk regrets the reminder. The desk is closed.", time: 'Mon 12:19 AM' }
      ] }
    ], else: [
      { t: 'if', cond: "f.numbers === 'kept'", then: [
        { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
          { from: 'CORRECTIONS DESK', text: "Correction: Mr. Kincaid was reported to have 'nothing to volunteer.' He had his feet up. The desk is closed.", time: 'Mon 12:19 AM' }
        ] }
      ], else: [
        { t: 'if', cond: "f.lot === 'on'", then: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "Correction: A source was described this evening as 'a rushee.' He is, as of 11:40, a source. The desk regrets the promotion and is closed.", time: 'Mon 12:19 AM' }
          ] }
        ], else: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "Correction: Nothing was said on a porch tonight. This desk has checked. The desk is closed.", time: 'Mon 12:19 AM' }
          ] }
        ] }
      ] }
    ] },
    { t: 'p', text: "He read it in the folding chair, with the bulb going over his head and the wicker thing still standing at the rail. It was the third night the desk had closed. Friday’s had come at 12:41. Saturday’s had not come. He did not put that anywhere. He left Tack’s chair exactly as he had found it, and went home." }
  ],
  next: 'cut_fifth'
});
