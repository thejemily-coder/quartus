// S3E09 dani_tuesday — "Coroner" — TIER-1 (small) (Group D, Dani). Tue Feb 23, 4:30 - 6:10 PM, Briscoe front desk; #44 that night.
// SMALL, WARM, FUNNY (DECISIONS: DANI'S TUESDAY E9). Canon path: daniPickle 'laugh' (she has not raised regionals; Kristen told him to
// say he heard), so WES brings up the certificate: e9m5_cert (daniCert coroner|heard). At 5:40 the drawer opens and the certificate is
// face up; nobody says so. ONE light echo of last week's answer (daniMidnight 'history'): "How's your history friend?", said lightly
// while she counts keys: e9m6_friend (historyFriend busy|quiz|week). Every answer is easy and true; the narration does not comment.
// Absent: the calls, the desk, court four, Franklin, the porch, Caroline's name, any anger beat. Kristen passes once. The vacuum boy is
// never explained. #44 is the verbatim single sentence (A's), calls.count +1 -> 44. The real turn is E10's.
PART('dani_tuesday', {
  title: "Coroner",
  location: "Briscoe Quad · the front desk",
  time: 'Tue Feb 23, 2010 · 4:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "4:30 PM" },
    { t: 'p', text: "The lounge on four had been taken over by Lincoln and a whiteboard and a subject Lincoln described only as “logistics,” so Wes brought the accounting down to the lobby and sat in the vinyl armchair nearest the desk, which was not the same as sitting at the desk. He had established this with her at four thirty-one." },
    { t: 'p', text: "“Near’s a lot of things, Carmel,” Dani had said. “Near’s how they get you.”" },
    { t: 'p', text: "She was in the desk fleece, the gray one, with the binder squared to the edge of the counter and the red pen capped beside it. The mail cart was parked at her elbow, three tiers of it, and she was working down the packages one at a time: read the label, check the slip, initial the slip, shelve the box, next. Today’s flash card from Kristen’s sister’s shoebox was propped against the stapler. *RES IPSA LOQUITUR.*" },
    { t: 'p', text: "“The thing speaks for itself,” she said, when she caught him reading it upside down. “It means sometimes you don’t need a witness. The thing just *happened,* and you can tell by lookin’ at it.”" },
    { t: 'p', text: "At ten to five a boy in basketball shorts and a parka came to the counter and asked if he could borrow the—" },
    { t: 'p', text: "He stopped. He put his hand over his mouth. He tried again. “The v—” He bent over the counter and laughed into his own arm, silently, shaking, for a long time." },
    { t: 'p', text: "Dani watched him with no expression at all. When he had more or less recovered she reached under the desk without looking, brought up the hall vacuum by its neck, set it on the counter, and turned the binder round. “Sign.”" },
    { t: 'p', text: "He signed, still shaking, and wheeled it away to the elevator. He did not say what it was for. Nobody asked." },
    { t: 'p', text: "Dani turned the binder back and looked at Wes over it." },
    { t: 'p', text: "“Don’t.”" },
    { t: 'p', text: "“I didn’t say anything.”" },
    { t: 'p', text: "“Res ipsa loquitur.” She initialed the line. “Next.”" },
    { t: 'p', text: "He did a page of the accounting. Journal entries; a company that had bought a truck and was depreciating it straight-line over five years, as if anybody would keep a truck five years. Somewhere in the second problem Dani reached over the counter without being asked, took the notebook out of his hands, ran the red pen down his columns, circled a number, and handed it back." },
    { t: 'p', text: "“Your debits don’t match.”" },
    { t: 'p', text: "They did not. He fixed it. She went back to the cart. It occurred to him that he had been carrying a thing around for eight days, since the snow, when Kristen had been covering this desk with her feet on the peppermint drawer and had said *Tell her Tuesday you heard.* Last Tuesday had come and gone with a pickle in it instead. Kristen had looked at him across the lobby afterward like a woman watching a field goal go wide." },
    { t: 'choice', id: 'e9m5_cert', style: 'dialogue', prompt: "*Kristen said Tuesday. It’s a week late. It’s still Tuesday.*", options: [
      { tag: 'Coroner', text: "“Kristen says you made a guy apologize to a coroner.”",
        fx: { flag: { daniCert: 'coroner' }, log: "Told Dani I heard about the coroner." },
        blocks: [
          { t: 'p', text: "“Kristen says you made a guy apologize to a coroner.”" },
          { t: 'p', text: "Dani put the box she was holding down on the counter very slowly." },
          { t: 'p', text: "“*Kristen.*” It came out outraged, and something in the middle of it was not outraged at all. “He said sorry to a *dead person’s representative,* Carmel. That’s different. That’s a *professional courtesy.*”" },
          { t: 'p', text: "And then, because he was grinning and it was a slow afternoon and there was nobody at the counter, she did it. Twelve seconds, start to finish. She was the kid from Ohio, leaning on the counter: “*Doctor, you’ll agree it’s an estimate.*” She was herself, flat as a table: “*No.*” The kid again, leaning further: “*Doctor, you’ll agree—*” Herself: “*I’ve agreed with you zero times.*” Then she picked up the stapler and banged it once on the binder, and was the judge, peering over glasses she did not have, and then was the kid again, small, sorry, to a lab coat from the Halloween store: “*…I’m sorry, Doctor.*”" },
          { t: 'p', text: "She put the stapler back exactly where it had been, squared to the flash card." },
          { t: 'p', text: "“Outstanding Witness,” she said, to the cart. “There’s a certificate. I ain’t sayin’ where.”" }
        ] },
      { tag: 'Heard', text: "“I heard about regionals.”",
        fx: { flag: { daniCert: 'heard' }, log: "Told Dani I heard about regionals." },
        blocks: [
          { t: 'p', text: "“I heard about regionals.”" },
          { t: 'p', text: "She did not look up from the label she was reading. “Who told you.”" },
          { t: 'p', text: "“Nobody.”" },
          { t: 'p', text: "“Kristen.”" },
          { t: 'p', text: "“Kristen.”" },
          { t: 'p', text: "“It was fine.” She shelved the box. She shelved it again, a quarter-inch to the left, so the label faced out. “It was a Saturday in a courtroom with a bunch of kids in blazers. They give everybody somethin’. It’s a participation thing.” It was not a participation thing; he could tell from the quarter-inch. She uncapped the red pen and capped it again. “I got a certificate. Whatever. It’s a piece of paper.”" },
          { t: 'p', text: "“Congratulations.”" },
          { t: 'p', text: "“Shut up.” She was not quite able to keep it out of her face, and she turned round to the shelves so it would not be on the record." }
        ] }
    ] },
    { t: 'p', text: "Kristen came down the stairs at five past five with her coat half on and her phone in her teeth, saw the two of them, saw Dani’s face, took the phone out of her teeth, and pointed at Wes with it from across the lobby." },
    { t: 'p', text: "“*Thank* you,” she said. “Was that so hard? A week, Wes.”" },
    { t: 'p', text: "“*Go away,* Kristen.”" },
    { t: 'p', text: "Kristen went away, out the front doors into the cold, looking extremely pleased with the state of the world." },
    { t: 'p', text: "The light outside went from gray to a darker gray. Residents came in stamping, and signed for things, and went up. Dani did the package slips and the guest log and a pink slip for a boy who had propped the side door with a shoe, and she did them all at the same speed, which was fast, without seeming to hurry, and Wes did four more journal entries and got three of them right on his own." },
    { t: 'p', text: "At twenty past five she pulled the key box off its hook and began the count. Loaner keys, every one on its own little ring with a paper tag, every one to be touched and spoken aloud and checked against the sheet. She did it under her breath in threes. *One, two, three. Four, five, six.*" },
    { t: 'p', text: "“How’s your history friend?”" },
    { t: 'p', text: "She said it between seven and eight, lightly, to the keys. It was the voice she used to ask what time the guest would be leaving." },
    { t: 'choice', id: 'e9m6_friend', style: 'dialogue', prompt: "*“How’s your history friend?”*", options: [
      { tag: 'Busy', text: "“Good. Busy.”",
        fx: { flag: { historyFriend: 'busy' }, log: "Told Dani my history friend was good. Busy." },
        blocks: [
          { t: 'p', text: "“Good,” he said. “Busy.”" },
          { t: 'p', text: "“Everybody’s busy.” She moved a key on the sheet. “February’s a month for busy.”" }
        ] },
      { tag: 'Quiz', text: "“Still quizzing me.”",
        fx: { flag: { historyFriend: 'quiz' }, log: "Told Dani my history friend was still quizzing me." },
        blocks: [
          { t: 'p', text: "“Still quizzing me.”" },
          { t: 'p', text: "“On what.”" },
          { t: 'p', text: "“Spouses.”" },
          { t: 'p', text: "She looked up from the keys, for the first time. “Weird friend.”" },
          { t: 'p', text: "“Yeah.”" }
        ] },
      { tag: 'Week', text: "“She’s got a big week.”",
        fx: { flag: { historyFriend: 'week' }, log: "Told Dani my history friend had a big week." },
        blocks: [
          { t: 'p', text: "“She’s got a big week.”" },
          { t: 'p', text: "“*She.*”" },
          { t: 'p', text: "There was a pause, about the size of a key. Dani opened the top drawer, took out a peppermint, and set it on the binder, on his side of the counter, under two fingers." },
          { t: 'p', text: "“Good for her,” she said." }
        ] }
    ] },
    { t: 'p', text: "“Eight,” said Dani, and went on. *Nine. Ten, eleven, twelve.* She did not lose her place. She never lost her place." },
    { t: 'p', text: "He went back to the truck. Straight-line, five years. It came out right." },
    { t: 'card', kind: 'time', text: "5:40 PM" },
    { t: 'p', text: "At twenty to six she needed a fresh pad of pink slips and opened the bottom drawer for it, the one under the peppermints, and left it open while she tore the cellophane." },
    { t: 'p', text: "There was a certificate in it, on top of everything else, on heavy cream card with a gold seal in the corner. REGIONAL TOURNAMENT · OUTSTANDING WITNESS. *Daniela Castellano,* in a calligrapher’s hand. It was face up, and it was squared to the corner of the drawer the way she squared the binder, the way she kept the things she had decided to keep." },
    { t: 'p', text: "Wes saw it. She saw him see it. She took out the pink slips and shut the drawer with her knee." },
    { t: 'p', text: "Nobody said anything about it at all." },
    { t: 'card', kind: 'time', text: "6:10 PM" },
    { t: 'p', text: "At ten past six he closed the accounting and stood up and stretched, and she said “Your truck’s gonna be worth nothin’ in five years, Carmel, I just want you to know that going in,” without looking up, and he said he knew, and went up. Behind him he heard the stapler, once, on the binder, like a gavel." },
    { t: 'card', kind: 'time', text: "12:10 AM" },
    { t: 'p', text: "The forty-fourth call came at ten past twelve and lasted six minutes, most of them a recipe for something called a hot water crust that the desk had been asked to produce by Thursday and did not believe in." },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, log: "Tue Feb 23. Dani had a certificate. Call forty-four, a recipe." } }
  ],
  next: 'union_wednesday'
});
