// S3E08 dani_tuesday — "Fanned" — TIER-1 (Group D, Dani). Tue Feb 16, 4:10-4:40 PM and 7:55-8:05 PM, Briscoe front desk. heat 0.
// Canon path only: indict 'asked' (the half-piece is paid: "Better's the macaroni. That's the piece. Don't let it go to your head."),
// daniAfterK 'better', valPlan 'kitchen', maitreName 'Matteo', valPickle 'chips' ("Fanned."). Kristen told Wes Monday (s3e07) to say
// Tuesday that he heard about regionals; e8c1_pickle REGIONALS is the canon expectation (dani.trust +1, clamp 30 -> 18).
// THE PROBE (DECISIONS): ONE, casual, while she stamps a package slip; every answer true and partial; the full answer is displayed locked.
// She clocks it and says nothing: a peppermint on the binder, "Okay." The narration records the peppermint and the "Okay" and nothing else.
// No court four, no calls, no desk, no Franklin, no "pew", no Caroline's name from her; "Carmel" only with Kristen in earshot; no anger beat.
// The certificate stays face down. Tori's clue box is signed for at 7:55 (seam to desk_tuesday). The tie is a bad knot in his pocket.
// Real world: No. 11 Michigan State at Indiana, Tue Feb 16, 2010; MSU up ten at the half (40-30); no final on this page.
// New flags: daniPickle (laugh|okay|regionals), daniMidnight (history|up|wells).
PART('dani_tuesday', {
  title: "Fanned",
  location: "Briscoe Quad · the front desk",
  time: 'Tue Feb 16, 2010 · 4:10 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "4:10 PM" },
    { t: 'p', text: "Monday’s snow had gone gray along the curbs and frozen there in ridges, and the mat inside Briscoe’s front doors was soaked through to the rubber with what everybody had tracked in. He stood on it anyway, because there was a sign about the mat in her handwriting, and the sign had not been withdrawn. The tie was in his coat pocket with the bad knot in it. He could feel the knot against his hip like a walnut." },
    { t: 'p', text: "Tuesday. Dani was in the desk chair, not on the stool, tipped back with her boots on the drawer where the peppermints lived. Gray fleece. The binder squared to the counter’s edge, the red pen capped beside it, the spoon pen in its cup with the spoon up. She had a yellow highlighter in one hand and an index card in the other, and she was frowning at the card the way she frowned at a guest who said he was somebody’s cousin." },
    { t: 'p', text: "She looked up." },
    { t: 'p', text: "“Hi, Carmel.”" },
    { t: 'p', text: "Last week there had been one degree in it. This week there was the one degree and a little more, about the width of a match. She did not seem to know she had done it. He was not going to be the one to tell her." },
    { t: 'p', text: "“What’s the card?”" },
    { t: 'p', text: "“Stole it.” She held it up between two fingers. “Kristen’s sister’s in law school in Chicago. She mailed Kristen a whole shoebox of her old flash cards for Christmas. As a *threat.* Kristen ain’t opened it. I been goin’ through it a card a shift.” She turned it round and read the back. “*Hearsay.* An out-of-court statement offered to prove the truth of the matter asserted.” She looked at him over it. “It means you can’t say *my cousin said.* Your cousin’s gotta come in and say it himself.”" },
    { t: 'p', text: "“That seems fair.”" },
    { t: 'p', text: "“It’s *very* fair. It would’ve ruined my whole high school.” She put the card face down on the binder and the highlighter on top of it, parallel. Then she looked at him again, longer, and her mouth did something at one corner that it was not authorized to do." },
    { t: 'p', text: "“Trevor showed me the menu.”" },
    { t: 'p', text: "He shut his eyes briefly." },
    { t: 'p', text: "“It’s a pickle.” A breath. “Teo *posted* it, Carmel. On the Facebook. With a picture. *Salad, parenthesis, it’s a pickle, close parenthesis.* Trevor brought his laptop down here to show me. To my *desk.* Like it was the news.” Another breath, through her nose; it was not working. “And Trevor said—he says you didn’t just put a pickle on a plate. He says it was *fanned.* Fanned, Carmel. Like a hand of cards. Like you were dealin’ blackjack on a riverboat.”" },
    { t: 'p', text: "Something got out of her then. It was not much: one short breath of a laugh, the kind that comes out through the nose before anybody has signed off on it. She was annoyed with it at once. She looked at the binder as if the binder had done it." },
    { t: 'choice', id: 'e8c1_pickle', style: 'dialogue', prompt: "*A pickle. Fanned. She is trying very hard not to enjoy this, and she is losing.*", options: [
      { tag: 'Laugh', text: "Laugh with her.",
        fx: { flag: { daniPickle: 'laugh' }, log: "Laughed with Dani about the pickle." },
        blocks: [
          { t: 'p', text: "He laughed. He could not have helped it; she had said *riverboat.* And because he did, she did, properly this time, with her head going back against the chair and the boots coming down off the drawer, the real one, the one from the fall, the one he had heard through a lot of doors." },
          { t: 'p', text: "It lasted about four seconds. Then she sat up and pointed the highlighter at him like a gun in a cop show." },
          { t: 'p', text: "“Don’t. I’m on the clock.”" },
          { t: 'p', text: "“You started it.”" },
          { t: 'p', text: "“I *reported* it. That’s different. That’s a public service.” She wiped under one eye with the side of her thumb and was very stern with the binder for a while." }
        ] },
      { tag: 'Ask', text: "“You okay?”",
        fx: { flag: { daniPickle: 'okay' }, log: "Asked Dani if she was okay." },
        blocks: [
          { t: 'p', text: "“You okay?”" },
          { t: 'p', text: "“I’m at a desk eatin’ a peppermint.” She was not eating a peppermint. She opened the drawer with her boot and took one out and unwrapped it so that she would be. “I’m great.”" },
          { t: 'p', text: "He waited. She put the peppermint in her cheek and looked at him." },
          { t: 'p', text: "“That’s a real question. I know it is.” A beat, and her voice came down to its own size. “I’m okay, Carmel. Honest. I’m okay.”" }
        ] },
      { tag: 'Heard', text: "“How was regionals?”",
        fx: { flag: { daniPickle: 'regionals' }, log: "Asked Dani about regionals before she brought it up." },
        blocks: [
          { t: 'p', text: "“How was regionals?”" },
          { t: 'p', text: "She looked at him a second too long. Then her eyes went to the ceiling, through it, up five floors." },
          { t: 'p', text: "“Kristen.”" },
          { t: 'p', text: "“Kristen.”" },
          { t: 'p', text: "“She’s got a mouth like a screen door.” Her boot was on the drawer, the other drawer, the one under the peppermints. She did not open it. “It was fine.”" },
          { t: 'p', text: "“You were a coroner.”" },
          { t: 'p', text: "“I was a *great* coroner.”" },
          { t: 'if', cond: "(s['dani.trust'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'dani.trust': 1 } } } ] },
          { t: 'p', text: "And then, because he had asked first and had not made her be the one to bring it up, she told it. She sat forward with her elbows on the binder and did both sides." },
          { t: 'p', text: "“So there’s this kid from some school in Ohio—tall, junior, hair like a youth pastor, and he gets up on cross, and he goes, *Doctor, you’ll agree that the time of death is an estimate.* And I go, *No.* And he goes, *You’ll agree that it’s not an exact science.* And I go, *It’s a science.* And he goes, *Doctor, you’ll agree—* and I go, *Counselor, I’ve agreed with you zero times. I don’t know why you’d think the third one’s gonna take.*” She sat back. “Four minutes. In front of a judge. And at the end he goes, *I’m sorry, Doctor,* like he meant to say *No further questions* and the wrong thing came out. He said sorry. To a coroner. A *fake* coroner. I had a *lab coat* from the *Halloween store.*”" },
          { t: 'p', text: "Wes was grinning at the binder. He could not stop." },
          { t: 'p', text: "“They gave me a certificate,” she said, and something went out of her voice, or went further in. “It’s in the drawer.” She tapped the lower drawer once with her boot. “Face down. It can stay there. I know what it says.”" },
          { t: 'p', text: "She did not take it out. He did not ask her to. It seemed to him that being told the whole story by her, at her desk, at speed, was a better thing to have been handed than a piece of paper, and that she had known that when she did it." }
        ] }
    ] },
    { t: 'p', text: "The front doors let in a boy with a lacrosse stick and a lot of cold, and the boy went past to the elevators without signing for anything, which was legal. Dani watched him go. Then she picked up the highlighter and capped it, slowly, and set it down on the flash card again, square." },
    { t: 'p', text: "“I been thinkin’,” she said." },
    { t: 'p', text: "He stayed where he was." },
    { t: 'p', text: "“You asked me what better looks like. Last week, the week before. And I said I’d keep thinkin’, and I did.” She was looking at the highlighter. “I still don’t got the whole thing. I want that on the record. I don’t got it.”" },
    { t: 'p', text: "A beat. She looked up at him, and her face was perfectly level, the face she used for the binder, for a pink slip, for a man at the counter who said he lived here and did not." },
    { t: 'p', text: "“Better’s the macaroni,” Dani said. “That’s the piece.” And, before he could do anything at all with his face: “Don’t let it go to your head.”" },
    { t: 'p', text: "It was as warm as anything she had said to him since January, and she had said it like a citation. He did not say thank you, which she would have hated, and he did not say anything about a pickle, which she would have hated worse." },
    { t: 'p', text: "“Okay,” he said." },
    { t: 'p', text: "“Okay.” She pulled a package slip off the pad and inked the stamp." },
    { t: 'p', text: "She stamped the slip. RECEIVED, crooked, in purple. She looked at it and did not like it and stamped another, and that one was straight, and she wrote a room number on it in the red pen without looking up." },
    { t: 'p', text: "“Kristen says,” she said, to the slip, “which is hearsay, which I’m allowed, I’m a desk—Kristen says you’re on the north stair at midnight half the week with your phone.” She blew on the ink. “Who you talkin’ to at midnight these days, Carmel?”" },
    { t: 'p', text: "She did not look up. It was the voice she used to ask what time the guest would be leaving." },
    { t: 'choice', id: 'e8c2_midnight', style: 'dialogue', prompt: "*She is not looking at you. That is how you know it is a question.*", options: [
      { tag: 'True', text: "“A friend. We quiz each other. It’s mostly history.”",
        fx: { flag: { daniMidnight: 'history' }, log: "Told Dani: a friend, mostly history." },
        blocks: [
          { t: 'p', text: "“A friend. We quiz each other. It’s mostly history.”" },
          { t: 'p', text: "“History.”" },
          { t: 'p', text: "“Presidents.” He heard himself, and added the rest, because it was also true. “Chapter presidents, lately.”" }
        ] },
      { tag: 'Shrug', text: "“Whoever’s up.”",
        fx: { flag: { daniMidnight: 'up' }, log: "Told Dani: whoever's up." },
        blocks: [
          { t: 'p', text: "“Whoever’s up.”" },
          { t: 'p', text: "“Uh-huh.” She wrote the date on the slip. “You were always up.”" }
        ] },
      { tag: 'Wells', text: "“Somebody from Wells.”",
        fx: { flag: { daniMidnight: 'wells' }, log: "Told Dani: somebody from Wells." },
        blocks: [
          { t: 'p', text: "“Somebody from Wells.”" },
          { t: 'p', text: "“The study group.”" },
          { t: 'p', text: "“The study group.”" }
        ] },
      { tag: 'All of it', text: "“Caroline Whitlock. Every night.”", cond: "false",
        lockedHint: "Not yours to hand her on a Tuesday. Not like this." }
    ] },
    { t: 'p', text: "She opened the top drawer. She took out a peppermint, the soft white kind in the clear wrapper, and put it on the binder in front of him, under two fingers." },
    { t: 'p', text: "“Okay,” Dani said." },
    { t: 'p', text: "She put the slip in the outgoing tray." },
    { t: 'p', text: "Then the stair door banged open and Kristen came through it backward with a laundry basket on her hip, a fitted sheet hanging over the side like a flag of surrender. She saw Wes at the counter. She stopped in the middle of the lobby." },
    { t: 'if', cond: "f.daniPickle === 'regionals'", then: [
      { t: 'p', text: "“Did he say? Did he *ask?*” She looked from one of them to the other. “He asked. Look at your *face.*”" },
      { t: 'p', text: "“Go *away,* Kristen.”" },
      { t: 'p', text: "“A *coroner,* Wes. Did she tell you about the lab coat—”" },
      { t: 'p', text: "“*Go away,* Kristen.” Dani threw the flash card at her. It did not get far; flash cards do not. Kristen picked it up off the floor, read it, said “Hearsay, *nice,*” and took it with her into the laundry room with great dignity and the sheet trailing." }
    ], else: [
      { t: 'p', text: "“Did he say? Did he *ask?*” She looked from one of them to the other. “He didn’t ask. Wes. I *told* you. *Tuesday,* I said.”" },
      { t: 'p', text: "“Go *away,* Kristen.”" },
      { t: 'p', text: "“I’m just sayin’ there’s a *certificate—*”" },
      { t: 'p', text: "“*Go away,* Kristen.” Dani threw the flash card at her. It did not get far; flash cards do not. Kristen picked it up off the floor, read it, said “Hearsay, *nice,*” and took it with her into the laundry room with great dignity and the sheet trailing." }
    ] },
    { t: 'p', text: "A sophomore from three came down for a package. Dani looked at his ID and at the slip and at the box on the shelf, which said *M. OKONKWO,* and then at him, who was not." },
    { t: 'p', text: "“That’s not you, hon.”" },
    { t: 'p', text: "“He’s my roommate. He said I could.”" },
    { t: 'p', text: "“He said.” She held up one finger without looking at Wes. “That’s hearsay. He’s gotta come down and say it himself.” The sophomore went back upstairs to get his roommate, and Dani watched him all the way to the elevator, and then looked at Wes with a deep and private satisfaction. “Best shoebox I ever stole.”" },
    { t: 'p', text: "The little television under the counter had the sports on, with the sound down. Two coaches in suits, one after the other, and a graphic between them that nobody in Bloomington wanted to read." },
    { t: 'p', text: "“We got Michigan State tonight,” Wes said." },
    { t: 'p', text: "“*We* got nothin’. They got Michigan State.” Dani turned the set a quarter-inch toward her, as if it might help. “They should just send a card. *Thinking of you at this difficult time.* Save everybody the gas.”" },
    { t: 'p', text: "At twenty to five he took the peppermint off the binder and put it in his pocket with the tie, and went up." },
    { t: 'card', kind: 'time', text: "7:55 PM" },
    { t: 'p', text: "He came back down at the end of her shift because he had been conscripted. Kelsey had called at six from the A-D-Tau chapter room in a whisper that carried to the parking lot: her Big, whoever her Big was, had sent the last clue of the week to *his* building on purpose, so that Kelsey could not shake it, and Kelsey needed it brought to Teter tonight by a man she trusted, which was him, and he was not to shake it either." },
    { t: 'p', text: "It was on the counter when he got there. A box the size of a pair of boots, wrapped in sky-blue paper with a sky-blue bow on it the size of a cabbage, and a yellow ribbon curled to within an inch of its life. The label was in bubble letters, in silver paint pen, with little stars where the dots should have been." },
    { t: 'p', text: "***K. ARNETT c/o HER BOYFRIEND (THE CATCHER)***" },
    { t: 'p', text: "Dani was in her long black coat already, with her bag on the counter. She turned the binder round to him and set the spoon pen on it, spoon up." },
    { t: 'p', text: "“Sign.”" },
    { t: 'p', text: "He signed. *W. Kincaid, 7:56.* She read it left to right and put *D.C.* at the end of the row." },
    { t: 'p', text: "“Your girl’s Big is a *project* person,” Dani said. She pushed the box across the counter with one finger, the way you would push a cake that was not yours. “I can tell from the bow. Nobody does a bow like that unless they got a glue gun at home and somethin’ to prove.”" },
    { t: 'p', text: "“Is that bad?”" },
    { t: 'p', text: "“It’s the best kind.” She picked up her bag. “She’s gonna love it. Don’t shake it.”" },
    { t: 'p', text: "He did not shake it. He carried it to the stair door against his chest like a man carrying a cake, and she watched him do it with the look of someone who has been proved right about a person in a small way and is keeping it." },
    { t: 'card', kind: 'time', text: "8:05 PM" },
    { t: 'p', text: "He took it up to four for his books and his toothbrush. The lounge door was open and the lounge was full and dark, everybody lit blue by the television. Michigan State was up ten at the half. Nobody was saying much about it. Lincoln Zhou sat on the arm of a couch with a clipboard on his knee, keeping the possessions in two columns on a sheet he had ruled himself, with the face of a man who had begun a record and would see it through whatever it turned out to be a record of." },
    { t: 'p', text: "“Ten,” Lincoln said, without looking up, as Wes went by with the box. “It is not over. It is, however, ten.”" },
    { t: 'set', fx: { log: "Tue Feb 16. Dani gave him a piece of better. A peppermint, and okay." } }
  ],
  next: 'desk_tuesday'
});
