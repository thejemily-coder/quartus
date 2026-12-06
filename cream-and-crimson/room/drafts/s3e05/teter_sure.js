// S3E05 teter_sure — TIER-1 (Kelsey), heat 1. Canon path only (numbersTold 'now', kWord 'captain', lindsayTrim 'yes').
// e5m4_eating (eatReply yes|mostly): the relay comes from LINDSAY, because on the page Pam is the mother ("mom says...").
// e5c3_sure (kSure friday|too|hand): no option is a question. kelsey.bond +1, clamp 30, E5 stop 16.
// She does NOT say she moved the booking or why (that is Friday night). "bud" once. Nothing about Caroline in the room.
// Call #22 is one sentence of narration, no quoted dialogue. calls.count +1 -> 22.
// She is driving Bree's Civic (Kelsey has no car on the page; the car Wes jumped in E4 is Bree's). Not explained here.
PART('teter_sure', {
  title: "So",
  location: "Teter Quad · her room, then the stairwell",
  time: 'Mon Feb 1, 2010 · 9:10 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "He signed the binder. The boy in the headset had stopped turning it round for him; it lived that way now, on Mondays, facing out. He went up with the Morrow under his arm and forty pages of it owing." },
    { t: 'p', text: "She was on the floor on her side of the tape with her back against the desk and a deck of index cards fanned in one hand. They were for ed psych, and the quiz was Wednesday. She was not looking at them. She had the top card against her chin and was looking at the door when he opened it." },
    { t: 'p', text: "“Hi. Shoes.”" },
    { t: 'p', text: "He took his shoes off. She watched him do both of them. She had something, he could see that; she had the look of a person holding a full glass on a bus. But she let him get the second one unlaced and set beside the first, square to the tape, before she said anything at all." },
    { t: 'p', text: "“Did you send your number?”" },
    { t: 'p', text: "“At five-twenty.”" },
    { t: 'p', text: "“What’d she say?”" },
    { t: 'if', cond: "f.numFeb1 === '19'", then: [
      { t: 'p', text: "“I sent nineteen. She said, ‘Nineteen. Somebody’s nineteen. Not asking. Monday.’”" },
      { t: 'p', text: "Kelsey laughed. It was the real one, with her head back against the desk drawer. “‘Not *asking.*’ Oh, she’s good. She’s so good.” She pointed the cards at him. “She’s not asking, so I’m not asking. It’s her thing. I’m a guest in it.”" }
    ], else: [
      { t: 'if', cond: "f.numFeb1 === '1'", then: [
        { t: 'p', text: "“I sent one. She said, ‘One. Finally an honest number. Monday.’”" },
        { t: 'p', text: "Kelsey laughed. It was the real one, with her head back against the desk drawer. “‘*Finally.*’ Oh, she’s good. She’s so good.” She pointed the cards at him. “I don’t even know what a one is and I feel like she got you.”" }
      ], else: [
        { t: 'p', text: "“I sent zero again. She said, ‘You can’t send the same zero twice. That’s a streak. Monday.’”" },
        { t: 'p', text: "Kelsey laughed. It was the real one, with her head back against the desk drawer. “It *is* a streak. Two’s a streak, she’s right, that’s just math.” She pointed the cards at him. “Oh, she’s good. She’s so good.”" }
      ] }
    ] },
    { t: 'p', text: "“She signs them all Monday,” he said." },
    { t: 'p', text: "“Like a newspaper. I *like* her. I’m still a little mad about it.” She said it cheerfully. It had been six days and she had not got any madder, and he did not think she was going to." },
    { t: 'p', text: "The phone went on the desk above her head. It was the blue slider, and it buzzed itself an inch toward the edge. She reached up without looking and brought it down, and slid it open, and read. Then she turned it round and held it up to him at arm’s length, steady, as a lawyer holds up a paper he would like the witness to identify." },
    { t: 'phone', app: 'sms', owner: 'kelsey', thread: 'LINDS', items: [
      { from: 'lindsay', text: "mom says is the boy eating", time: 'Mon 9:14 PM' }
    ] },
    { t: 'p', text: "“That’s my sister, doing my mother. She won’t text. She stands behind Linds and dictates.” She kept the phone up. “The boy has to answer. I’m not allowed to answer for the boy, she can tell.”" },
    { t: 'choice', id: 'e5m4_eating', style: 'dialogue', prompt: "*A question from Franklin, by relay. The witness is under oath.*", options: [
      { tag: 'Plain', text: "“Tell her yes.”",
        fx: { flag: { eatReply: 'yes' } },
        blocks: [
          { t: 'p', text: "“Tell her yes.”" },
          { t: 'p', text: "She typed it with one thumb, saying it aloud as it went. “‘He… says… yes.’ She won’t believe it. She’s going to count your plate on Sunday. She counts everybody’s plate, she counted the *mailman’s.*”" },
          { t: 'phone', app: 'sms', owner: 'kelsey', thread: 'LINDS', items: [
            { from: 'kelsey', text: "he says yes", time: 'Mon 9:15 PM' }
          ] }
        ] },
      { tag: 'Honest', text: "“Tell her mostly.”",
        fx: { flag: { eatReply: 'mostly' } },
        blocks: [
          { t: 'p', text: "“Tell her mostly.”" },
          { t: 'p', text: "“*Mostly.* You’re going to tell Pam Arnett mostly.” She typed it with one thumb, shaking her head. “You don’t know what you just did. You think you know.”" },
          { t: 'p', text: "The answer came inside the minute. She did not turn the phone round this time. She only read it out, flatly, in the voice she kept for rulings." },
          { t: 'phone', app: 'sms', owner: 'kelsey', thread: 'LINDS', items: [
            { from: 'kelsey', text: "he says mostly", time: 'Mon 9:15 PM' },
            { from: 'lindsay', text: "mom says sunday then", time: 'Mon 9:15 PM' }
          ] },
          { t: 'p', text: "“‘Mom says Sunday then.’ That’s a casserole. That’s two casseroles. Wear a belt you can let out.”" }
        ] }
    ] },
    { t: 'p', text: "Sunday was already on the calendar. It was written on the whiteboard in purple, *FRANKLIN* and a time, under a tally that Bree had not been allowed to erase." },
    { t: 'p', text: "She shut the phone. She put it on the rug face down, which she never did, and squared it with one finger. Then she got up off the floor as far as her knees and stayed there, sitting back on her heels, with her hands flat on her thighs and the cards forgotten in a spill beside her. It brought her eyes about level with his where he sat on the rug." },
    { t: 'p', text: "“**So.**”" },
    { t: 'p', text: "She took a breath. He watched her take it; it went all the way down." },
    { t: 'p', text: "“**I’m sure.**”" },
    { t: 'p', text: "She did not make him ask about what. She went straight on, and fast, because she had practiced it, and he could hear the practice getting away from her as she went." },
    { t: 'p', text: "“**Friday. I booked a place. It’s in Brown County, it’s a bed and breakfast, it’s got a porch, it’s cheap because it’s February and nobody goes. I’m driving. You don’t have to do anything except be in the car at four.**”" },
    { t: 'p', text: "She stopped. The fast part was used up. What came next came slower, and she looked right at him for the whole of it." },
    { t: 'p', text: "“**I’m telling you now so it’s not a surprise and so neither one of us spends all week wondering. I said you’d know because I’d tell you. I’m telling you.**”" },
    { t: 'p', text: "Down the hall a door banged and somebody ran past in flip-flops. The radiator ticked. She had gone pink at the collar of the T-shirt, and she had not looked away, and she was not going to." },
    { t: 'choice', id: 'e5c3_sure', style: 'dialogue', prompt: "*She has said it, with a day and a place. It does not need asking.*", options: [
      { tag: 'Plain', text: "“Okay. Friday.”",
        fx: { flag: { kSure: 'friday' } },
        blocks: [
          { t: 'p', text: "“Okay. Friday.”" },
          { t: 'p', text: "The breath came out of her. He had not known she was still holding any of it." },
          { t: 'p', text: "“Okay. Friday. Good. Great.” She nodded several times, quickly, to herself. “I’m going to be weird until Friday, bud, just so you know. I’m going to be weird at *volleyball.* Don’t take it personally.”" },
          { t: 'p', text: "“I won’t.”" },
          { t: 'p', text: "“It’s not about you. It’s a little about you.”" }
        ] },
      { tag: 'Truth', text: "“I’m sure too.”",
        fx: { flag: { kSure: 'too' } },
        blocks: [
          { t: 'p', text: "“I’m sure too.”" },
          { t: 'p', text: "The pink went up from the collar to her ears, all at once, as a thermometer goes in a cartoon." },
          { t: 'p', text: "“Well. Good.” She looked at the ceiling, and at the rooster on the shelf, and back at him. “That’s both of us. That’s the whole roster.” She pressed the backs of her hands against her face. “Don’t look at me, I’m a *stoplight.*”" }
        ] },
      { tag: 'Quiet', text: "Say nothing. Take her hand.",
        fx: { flag: { kSure: 'hand' } },
        blocks: [
          { t: 'p', text: "He did not say anything. He reached across the tape and took her hand off her knee. It was warm, and the ridge of callus lay across his fingers." },
          { t: 'p', text: "She looked down at the hand. She looked at it as she looked at a ball that had landed on the line." },
          { t: 'p', text: "“That’s a yes,” she said. “I’m entering that as a yes.” Then she turned her own hand over under his and held on, hard, like a person shaking on a truck." }
        ] }
    ] },
    { t: 'if', cond: "(s['kelsey.bond'] || 0) < 16", then: [ { t: 'set', fx: { stat: { 'kelsey.bond': 1 } } } ] },
    { t: 'p', text: "She would not let it get solemn. He saw her decide not to. She sat down off her heels with a bump and held up a hand with the fingers spread." },
    { t: 'p', text: "“Rules. There’s three.” A finger. “You’re not buying anything. Not dinner, not gas, not a *mint.*” A second. “You’re not planning anything. There’s a plan. It’s in a folder.” A third, and she pointed it at the side of his head, where the hair lay shorter over the left ear by the width of that finger. “And you’re not getting a haircut. You’ve had one.”" },
    { t: 'p', text: "“I’ve got a car,” he said." },
    { t: 'p', text: "“I know you’ve got a car. I’m driving. Captain drives.”" },
    { t: 'p', text: "“What’s it cost?”" },
    { t: 'p', text: "“It’s paid.” She said it pleasantly, and there was no door in it. “It’s my Christmas money and it’s mine to be dumb with.”" },
    { t: 'p', text: "“What’s in the folder?”" },
    { t: 'p', text: "“Directions. A confirmation number. A list.”" },
    { t: 'p', text: "“A list of what?”" },
    { t: 'p', text: "“‘Not planning anything’ includes asking, I just decided.”" },
    { t: 'p', text: "He did not argue the money. He would have liked to, and he could see that she knew it. She had said it once, and she watched to see whether she would have to say it twice, and when she did not she nodded and put the three fingers down." },
    { t: 'p', text: "“Okay. Now we read. I have Piaget and you have dead Frenchmen. Nobody talk to me about Friday.”" },
    { t: 'p', text: "They went up the ladder. For forty minutes they did the reading, and did it badly, at opposite ends of the bed with their backs against opposite walls and their feet touching in the middle of the quilt. He read the same page of the Morrow three times. A marshal crossed a river on it and he could not have said which. Her sock was against his ankle. Every so often it pressed, once, and went still again." },
    { t: 'p', text: "He looked at her over the top of the book. She had a pencil through her hair and her lips were moving on a definition. He had known her seventeen days. She had got up on her knees and told him what she was sure of, to his face, with a day on it and an hour, and then she had made him do his reading. He did not know anybody else who went about things like that. He had not known that it could be done so. It seemed to him a very good way to be told anything." },
    { t: 'p', text: "She looked up and caught him at it. “Page,” she said, and pointed at his book. He turned one." },
    { t: 'p', text: "At ten she threw the cards down the bed at him. “Quiz me. Not in order.”" },
    { t: 'p', text: "He did them out of order. She had the stages cold, and the man with the dogs, and a thing called scaffolding that she explained with her hands, as if she were putting it up. He turned over a card. “Zone of proximal development.”" },
    { t: 'p', text: "“What a kid can do with help that she can’t do alone yet. That’s the zone. You teach in the zone.”" },
    { t: 'p', text: "“Says here it’s Piaget.”" },
    { t: 'p', text: "Her foot came off his ankle. “It does not say that.”" },
    { t: 'p', text: "“It’s your handwriting.”" },
    { t: 'p', text: "“It’s Vygotsky. With a Y, and then another Y. You’re *testing* me.” She had him by the sleeve and had the card out of his hand before he could turn it. She read the back. She looked up. “You got one wrong on purpose to see if I’d fight you.”" },
    { t: 'p', text: "“Did you?”" },
    { t: 'p', text: "“I’d have fought the *professor.*” She put the card on the bottom of the deck, very pleased, and marked something in the air on her own side of the quilt." },
    { t: 'card', kind: 'time', text: "10:50 PM" },
    { t: 'p', text: "She walked him down. Bree was at the study tables on the ground floor with a highlighter in her teeth and her back to the stair. She did not turn round. She held up a hand over her shoulder as they went by, and the hand said it knew everything and would be told the rest by eleven." },
    { t: 'p', text: "At the side door Kelsey stopped on the step above his, which she liked, and did up the top button of his coat for him. It had been done up already. She undid it and did it again." },
    { t: 'p', text: "“**Four o’clock. Front circle.**” She had hold of the button. “**If you’re late I’m leaving and having a very nice weekend by myself.**”" },
    { t: 'p', text: "“Would you?”" },
    { t: 'p', text: "“I’d take a book. I’d sit on that porch in a blanket and I’d be *fine.*” She thought about it honestly. “I’d be so mad, though.”" },
    { t: 'p', text: "“I’ll be there at ten to.”" },
    { t: 'p', text: "“Be there at four. If you’re there at ten to I have to see you standing there for ten minutes and I’ll throw up.” She kissed him, quickly, and then not quickly. Then she let go of the button and thanked the door, and went back up two stairs at a time." },
    { t: 'p', text: "The desk rang at eleven-forty and had seven minutes, and he took it on the step with the penny and gave it the fourth and fifth chapters, and did not say the word Friday." },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, log: "Mon Feb 1. She told me. Friday, four o’clock, the front circle." } }
  ],
  next: 'court_four'
});
