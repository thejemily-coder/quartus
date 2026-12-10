// S4E08 multi_causal — "For Television" — Immy (Group C). Wed Apr 14. 4N-12 ~11:30 AM (Isaiah); the Ballantine steps ~3:00 PM.
// Seam in: wright ends ~6:10 AM, Wes walking back in Piper's too-small Speedway High track T-shirt, *61.* read. 11:30: he wakes in
// it; Isaiah at the desk: "That's not a number yet. That's an incident." + a Gatorade without turning round (smile #1). Why Immy:
// Lambda Nu's formal Fri Apr 16 (bus at three, Brown County, Abe Martin Lodge, cabins); his date was Kelsey; Tack Mon: seat paid,
// "Bring a human being." Whitney not on his mind. 3:00 PM Ballantine, a class letting out (NO course named). IMMY (FOOTNOTES): tote of
// library books, pencil through her hair, "KINCAID." DECISIONS (overrides the beat sheet's "she has heard nothing"): she HAS heard
// about the breakup (from his chapter president, no names given; she asks none). Her question, half-joking, half-serious: is he only
// asking because he wants to sleep with somebody during a rough patch. c14 s4e8c14_immy (causes | footnote | honest): every wording
// carries the user's content: NO; his house would love to hear her argue history and would argue back; AND he'd like to sleep with her.
// She laughs a lot: "Historiographically sound. Monocausal explanations are for television." Conditions: everything in order with
// dates; peer reviewer, not a rebound; a tie he tied himself. "FRIDAY. I'LL BRING A PENCIL." He has smiled twice today, neither time at
// the person he smiles at. NEVER: names (she learns none); the bookmark bit as new; a kiss; a course named; her E9 rule check.
// Flags: immyAsked, s4e8Immy.
PART('multi_causal', {
  title: "For Television",
  location: "Briscoe 4N-12; the steps of Ballantine Hall",
  time: 'Wed Apr 14, 2010 · 11:30 AM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "He woke at eleven-thirty on top of the covers in a T-shirt that was not his. Gray, too small across the shoulders, SPEEDWAY TRACK & FIELD on the front in cracked letters. He lay there and worked out where he was, and then where the shirt was from, and then he stopped working things out." },
    { t: 'p', text: "Isaiah was at his desk with his back to him, writing fractions on a legal pad. He had heard the bunk creak. He turned his head, not his chair, and took in the shirt, and the clock, and whatever the room smelled like, which Wes suspected was a fountain: old pennies and cold stone and something green." },
    { t: 'p', text: "Isaiah looked at him for a while." },
    { t: 'p', text: "“That’s not a number yet,” he said. “That’s an incident.”" },
    { t: 'p', text: "He reached across the desk without turning round any further and held a Gatorade up over his shoulder, the blue kind, until Wes leaned down off the bunk and took it. Then he went back to his fractions." },
    { t: 'p', text: "Wes smiled. He felt it happen, at the ceiling, with the Gatorade cold in his hand. It was the first one of the day and it surprised him." },
    { t: 'p', text: "Friday was the problem. He had known it since Monday and had been not looking at it, the way you don’t look at a bill. Lambda Nu’s spring formal was Friday the sixteenth: a bus from the house at three, down to Brown County, to the Abe Martin Lodge in the state park, cabins in the trees, a dinner, a dance in a room with a stone fireplace. His date had been Kelsey. Tack had told him at dinner Monday that the seat was paid for and to bring a human being, and Tack did not say things twice." },
    { t: 'p', text: "He lay there and went through the human beings he knew. It was a short list and most of it was wrong. Then he thought of one person who would find the entire week, all of it, every part, funny; who would find it funny accurately; who would argue with Colin about Napoleon over the salad and win, and who would not want anything from him that he could not afford to give. He drank half the Gatorade and got up." },
    { t: 'card', kind: 'location', text: "Ballantine Hall · the front steps · 3:02 PM" },
    { t: 'p', text: "Ballantine let out the way it always did on the hour, all at once, as if somebody had tipped it. He stood at the side by the railing in his own shirt and watched for her, and almost missed her anyway, because she came out last, reading." },
    { t: 'p', text: "She had a canvas tote bag on her shoulder so heavy with library books it pulled her a few degrees off true, and a pencil stuck through the knot of her hair, and her glasses on, and a book open in one hand that she was reading while walking down stone steps, which nobody should do and she plainly always did. She came down four steps like that. Then she looked up over the book and saw him and stopped dead in the stream, and two boys had to go round her." },
    { t: 'p', text: "“KINCAID.”" },
    { t: 'p', text: "She said it in capitals. He had not known that a person could, out loud. She shut the book on a finger." },
    { t: 'p', text: "“You look like a primary source that’s been left in the rain,” Immy said. She came down the rest of the steps to him. “Your president told me. Monday. He sits behind me and breathes like a man in a waiting room, and before class he leaned forward and said you’d had a breakup, a *public* one, and then he declined to elaborate. It’s the only discreet thing I’ve ever seen a fraternity president do.” She looked at him over the top of her glasses. “I didn’t ask him for names. You know my position on names.”" },
    { t: 'p', text: "“I know.”" },
    { t: 'p', text: "“So I don’t know anything. I want that understood. I know a man had a bad week in public and that the man is now standing outside my building at three o’clock looking as if he’d like to ask me something.” She waited. “Ask me something.”" },
    { t: 'p', text: "“Lambda Nu has a formal Friday,” he said. “In Brown County. A bus at three, a lodge in the woods, cabins. There’s a dinner and a dance and thirty men in ties. I’d like you to come. With me.”" },
    { t: 'p', text: "Immy looked at him for a long moment with the book on her finger. The pencil in her hair tilted a degree as she tipped her head." },
    { t: 'p', text: "“Well,” she said. “Here’s the correct question, and you’ll have to forgive me for asking it, because I’m a historian and we always ask the rude one first.” Half of her face was joking. The other half was not, and she let him see which half was which. “Are you asking me because you’d like to sleep with somebody during a rough patch, Kincaid, and I happen to be somebody?”" },
    { t: 'choice', id: 's4e8c14_immy', style: 'dialogue', prompt: "*“…and I happen to be somebody?”*", options: [
      { tag: 'Causes', text: "List the causes.",
        fx: { flag: { immyAsked: true, s4e8Immy: 'causes' }, log: "Wed Apr 14. Asked Immy to the Lambda Nu formal. She asked why. I gave her the causes, in order." },
        blocks: [
          { t: 'p', text: "“No,” he said. “Not only. There are two causes and I’d like to give them in order.” He held up one finger, like an answer on an exam. “One. I have thirty brothers who would pay money to watch you take the chapter president apart on Napoleon. They’ll argue back. They’ll lose. They’ll love it. Drew will try the Erie Canal on you and you should let him.” Second finger. “Two. Yes, I’d like to sleep with you. I’m including it for completeness. It’s a contributing cause. It isn’t the whole cause.”" },
          { t: 'p', text: "Immy laughed. It came out of her all at once, the way the building had let out, and she put her hand over her mouth with the book still in it and laughed into the book." }
        ] },
      { tag: 'Footnote', text: "Short version, and the footnote.",
        fx: { flag: { immyAsked: true, s4e8Immy: 'footnote' }, log: "Wed Apr 14. Asked Immy to the Lambda Nu formal. She asked why. I gave her the short version and the footnote." },
        blocks: [
          { t: 'p', text: "“No,” he said. “The short version is that my house would love to hear you argue about history, and they’d argue back, badly, all night, and I want to watch.” He looked at her. “The footnote is that I’d also like to sleep with you. It’s a long footnote. It runs onto the next page.”" },
          { t: 'p', text: "Immy laughed. It came out of her in a single bark that turned three heads on the steps, and then she kept going, helplessly, her shoulders shaking under the tote strap." }
        ] },
      { tag: 'Honest', text: "Tell her all of it, plainly.",
        fx: { flag: { immyAsked: true, s4e8Immy: 'honest' }, log: "Wed Apr 14. Asked Immy to the Lambda Nu formal. She asked why. I told her both reasons, plainly." },
        blocks: [
          { t: 'p', text: "“No,” he said. “Not only that. My house would love you. Thirty guys would sit at a table in the woods and listen to you argue history and they’d argue back, and they’d be wrong, and you’d tell them, and it would be the best dinner that house has had all year.” He did not look away from her. “And I’d like to sleep with you. That’s true too. I’m not going to pretend it’s one reason. You’d know.”" },
          { t: 'p', text: "Immy laughed. She tried not to, for about a second, and lost, and it came out of her loud and delighted, and she had to put the book down on the railing so as not to drop it." }
        ] }
    ] },
    { t: 'p', text: "She laughed a lot. She laughed longer than the answer deserved, with her whole tote bag, so that the books in it knocked together, and when she finally got her breath she pushed her glasses up her nose with one knuckle and looked at him with her eyes wet." },
    { t: 'p', text: "“Historiographically sound,” Immy said. “Monocausal explanations are for television.”" },
    { t: 'p', text: "“Is that a yes?”" },
    { t: 'p', text: "“It’s a yes with conditions. I’m a historian. Everything I own has conditions.” She took the pencil out of her hair, and her hair fell down on one side, and she pointed the pencil at him. “One. I am told everything. Not now; I have a thing at three-fifteen. On the bus. In order, Kincaid, with dates. I don’t want the version you’ve been telling people. I want the archive.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“Two. I am not a rebound. A rebound is a thing that happens to a ball. I am a peer reviewer.” She considered. “Peer reviewers are allowed to sleep with the author. It’s frowned on. It’s not prohibited.”" },
    { t: 'p', text: "He laughed. Out loud, on the steps of Ballantine, at three in the afternoon, with people going by." },
    { t: 'p', text: "“Three,” Immy said. “You wear a tie you tied yourself. If I see a clip-on I’ll get back on the bus.”" },
    { t: 'p', text: "“I tie my own.”" },
    { t: 'p', text: "“Then we’ll see.” She put the pencil back through her hair without looking, and it went in exactly where it had been, and she picked her book up off the railing. She went back up two steps toward the doors, against the last of the stream, and turned round." },
    { t: 'p', text: "“FRIDAY,” she said. “I’LL BRING A PENCIL.”" },
    { t: 'set', fx: { flag: { immyAsked: true } } },
    { t: 'p', text: "Then she was gone through the doors with the tote bag pulling her a few degrees off true, reading again before the doors had shut behind her." },
    { t: 'p', text: "He stood at the bottom of the steps with his hands in his pockets. The quad was full of sun and people going places. He could feel his face, and what it was doing, and he stood there and counted: once at the ceiling of 4N-12 with a Gatorade, and once just now. He had smiled twice today. Neither time had been at the person he smiled at." },
    { t: 'p', text: "He did not think about that any harder than that. He went to find something to eat." }
  ],
  next: 'i_tried'
});
