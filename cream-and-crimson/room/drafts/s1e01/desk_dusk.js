PART('desk_dusk', {
  title: "For Security",
  location: "Briscoe Quad · the Center Desk",
  time: "Wed Aug 26, 2009 · 7:45 PM",
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "The slip under his door said PKG — CENTER DESK — KINCAID, W. in capitals pressed hard enough to come through on the back. He knew whose capitals they were before he got to the lobby." },
    { t: 'p', text: "The Briscoe Center Desk was a long counter of fake wood and real scratches between the mailroom window and a corkboard layered so deep in Welcome Week flyers (a hypnotist, a foam party, N.E.R.D.) that it had become a kind of sediment. Behind it, on a stool that brought her up to roughly regulation height, sat Dani Castellano in a staff polo two sizes too big, sleeves to her elbows, a name tag that said DANI in a font somebody had chosen to be friendly. A jar of peppermints. A dining-hall cup of ice. A radio on the shelf behind her playing “Paparazzi” at the volume of a secret." },
    { t: 'p', text: "She watched him cross the whole lobby without a word, which he understood was a technique." },
    { t: 'p', text: "“Name.”" },
    { t: 'p', text: "“You know my name.”" },
    { t: 'p', text: "“I know your *nickname.* This is a federal facility.” She ducked under the counter and came up with a box, and read the label with enormous satisfaction. “Wesley J. Kincaid.” She looked up. “So it *is* Wesley.”" },
    { t: 'p', text: "“I said Wesley.”" },
    { t: 'p', text: "“You said it like a question. What’s the J?”" },
    { t: 'p', text: "“James.”" },
    { t: 'p', text: "“Wesley James. Like an outlaw. Like a guy who robs a train in a cardigan.” She turned the box so he could see his mother’s handwriting, and the words THIS SIDE UP, underlined twice. “It’s sheets.”" },
    { t: 'p', text: "“How do you know?”" },
    { t: 'p', text: "“I’m on the desk. I know everything. Also it’s soft, and something in there’s fleece, and your mom wrote *this side up* on it anyway.” She set her chin on her fist. “Your mom mailed you sheets. To the building you were moving into. On the day you moved in.”" },
    { t: 'p', text: "“She mailed them Friday.”" },
    { t: 'p', text: "“To beat you here.”" },
    { t: 'p', text: "“In case.”" },
    { t: 'p', text: "“In case *what,* Carmel? In case the van went in a lake?” She was delighted. She slid a clipboard across the counter, and a pen on a beaded chain. “Sign.”" },
    { t: 'if', cond: "chose('c01_dock', 2)", then: [
      { t: 'p', text: "“You find me that RA yet?” she said while he signed. “I been waiting. The futon has some stuff it wants to talk about.”" }
    ], else: [
      { t: 'if', cond: "chose('c01_dock', 1)", then: [
        { t: 'p', text: "“Look at the doer,” she said while he signed, to nobody, to the lobby. “Doing paperwork.”" }
      ] }
    ] },
    { t: 'p', text: "He signed. She took the sheet off the clipboard, looked at it, put it in a tray and slid the clipboard back with a second sheet on it, identical." },
    { t: 'p', text: "“Again.”" },
    { t: 'p', text: "“What was the first one?”" },
    { t: 'p', text: "“The original. This is the duplicate. Keep up.”" },
    { t: 'p', text: "He signed the duplicate. She took it, considered it with the face of a woman at a bank who has been trained to notice things, and slid him a third." },
    { t: 'p', text: "“For security,” she said." },
    { t: 'p', text: "The third form was a different form. It was the same package log, more or less, except somebody had run it through the copier with a strip of paper taped across the bottom, and on the strip, in the same hard capitals as the slip under his door, it said PHONE # (FOR SECURITY) and then a line." },
    { t: 'p', text: "He looked at the line. She looked at the ceiling. Lady Gaga, on the shelf behind her, wanted to be somebody’s biggest fan." },
    { t: 'p', text: "He filled it in. He took his time with the sevens. He slid the clipboard back, and she took it without looking at it, which he could tell cost her something, and put it face down in the tray, and then picked it up again almost immediately and looked." },
    { t: 'p', text: "“Three-one-seven,” she said. “Figures.”" },
    { t: 'p', text: "“What’s yours?”" },
    { t: 'p', text: "“Classified.” She put a hand flat on a binder at her elbow: three inches thick, Residential Programs crimson, GUEST LOG — CENTER DESK on the spine in label tape, already fat with blank sign-in sheets for a semester nobody had lived yet. She had clearly been waiting all day for someone to ask her about it. Nobody had. She told him anyway." },
    { t: 'p', text: "“You know what this is? This is the power. After eleven, every guest gets signed in by a resident. Name, host, time in, time out, I see ID. I am basically the TSA. Nobody gets past me.” She slapped the cover, and the binder made a fat, satisfied sound, like a phone book hitting a table." },
    { t: 'p', text: "“That’s a lot of power for one binder.”" },
    { t: 'p', text: "“It’s a lot of power for one *me.* I been a resident for eleven hours.”" },
    { t: 'p', text: "“William the Conqueror did that,” he said. “In 1086. Sent men to every village in England to write down who had what.”" },
    { t: 'p', text: "“Why?”" },
    { t: 'p', text: "“So he could tax them.”" },
    { t: 'p', text: "“Okay, nerd.” She looked at the binder with new respect. “Yes. That. I’m William the Conqueror.”" },
    { t: 'p', text: "She took a peppermint out of the jar and slid it across the counter to him with two fingers, slowly, the way a man in a movie slides an envelope." },
    { t: 'p', text: "“What’s this for?”" },
    { t: 'p', text: "“Nothing. Goodwill. I’m building a relationship with the community.”" },
    { t: 'p', text: "He meant to take the box and go. He had come down for a box. Instead he leaned on the end of the counter and unwrapped the peppermint, and the lobby went on around them. A boy from six locked himself out (“*Six* lockouts. It’s day *one,*” Dani said, handing over the spare like a kidney). A father wanted a vacuum, and Wes got it out of the back closet, because he had watched her get it for somebody else. She talked to all of them at once. Between them she talked to him." },
    { t: 'p', text: "“Who drove you down?” he said, in the voice of a man reading a flyer." },
    { t: 'p', text: "“My dad.” Ice, crunched. “Dock to gone in eleven minutes. He had an interview at the Lowe’s in Hobart.” She said it the way you’d give the forecast. “It’s a good Lowe’s.”" },
    { t: 'p', text: "He did not say *I’m sorry.* He did not say *I’m sure it’ll go well.* He put a peppermint on the counter in front of her, the way she had put one in front of him. She looked at it. She looked at him." },
    { t: 'p', text: "“Don’t be nice at me,” she said. “I’m on the clock.” She ate the peppermint." },
    { t: 'card', kind: 'time', text: "9:41 PM" },
    { t: 'p', text: "The box of sheets was still on the counter. The peppermint wrappers were up to four. She had taught him two rules of euchre and refused to teach him the third (“You gotta earn the bowers”)." },
    { t: 'p', text: "The elevator opened and the fourth floor came out of it in a pack: Sully in front with his hat on backward, Juice cleaning his glasses on his shirt, Tanner in a fresh polo, Naveen narrating, Teo and Lincoln at the back, Isaiah head and shoulders over everybody, grinning." },
    { t: 'p', text: "“*Carmel!*” Sully saw him and threw both arms up like a touchdown. “There he is! Boar house! Let’s *go!*”" },
    { t: 'p', text: "Dani’s eyes went to Sully, and then narrowed, in a way Wes was already learning to read: she had heard someone else use the word. She looked at Wes. She looked at the pack. She took a piece of ice out of her cup and bit it in half." },
    { t: 'choice', id: 'c03b_slice', style: 'dialogue', prompt: "“If you’re going to a frat party I’ll kill you. …Okay, bring me back a slice, though.”", options: [
      { tag: 'Flirt', text: "“Pepperoni?”",
        fx: { stat: { 'dani.bond': 1 }, flag: { sliceVow: true }, log: "Promised Dani a slice from the party." },
        blocks: [
          { t: 'p', text: "She pointed a finger at him, and the corner of her mouth went before the rest of her face could stop it. “Pepperoni. Not sausage. If it’s sausage, don’t even come back. Live at the frat. Marry a frat.”" }
        ] },
      { tag: 'Push', text: "“Come with us.”",
        fx: { stat: { 'dani.trust': -1 }, flag: { sliceVow: true }, log: "Asked Dani to come to the party." },
        blocks: [
          { t: 'p', text: "Something went across her face fast, like a car on a road at night. “Some of us are on the clock, Carmel.” She tapped the name tag. Then it was gone, and she was grinning again, and it was a good grin, and it was a grin. “Pepperoni. Go. Bring me something greasy and tell me who threw up.”" }
        ] },
      { tag: 'Joke', text: "“Yes, ma’am.”",
        fx: { stat: { 'dani.bond': 1 }, flag: { sliceVow: true }, log: "Promised Dani a slice from the party." },
        blocks: [
          { t: 'p', text: "“Don’t ‘ma’am’ me, I’m five months older than you. Probably.” She narrowed her eyes. “When’s your birthday?”" },
          { t: 'p', text: "“March.”" },
          { t: 'p', text: "“October. Five months. I’m your elder. Show some respect. Pepperoni.”" }
        ] }
    ] },
    { t: 'p', text: "“I get off at midnight,” she said, as he picked up the box. She said it the way a sheriff says *sundown.*" },
    { t: 'p', text: "Dani reached over and took it back out of his hands. “Leave it. You’re not carrying sheets to a frat.” She set it behind the counter with the air of a woman taking custody of a hostage. Then the pack had him, and the doors were opening, and the night came in warm and loud and smelling like cut grass and somebody’s cologne." },
    { t: 'p', text: "He looked back through the glass once. She had the third form flat on the counter and her Razr flipped open beside it, and she was typing with one thumb, very deliberately not looking up." }
  ],
  next: 'walk_jordan'
});
