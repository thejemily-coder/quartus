// S3E07 sully_one — "One". Group D (Opus). heat 0. No needle-drop.
// Seams: Sully left cicero_chair before dessert in the green button-down ("Senior thing. Off campus. I'm the token child."); Friday
// was silent (no_number, Group E: Tanner, "He's not in."). He has slept on the bunker floor since and is still in THURSDAY'S SHIRT.
// He says it BEFORE HE IS ASKED: "One. That's today's. I didn't send yesterday's 'cause there wasn't one to send." Two, then six;
// Thursday; a senior's thing off Atwater; NO PILLS, said twice; he walked back; told Tack through the bunker door at 2 AM; eggs;
// "That's Friday. Friday's used. You get Saturday." (reported, not shown).
// e7c5_one: sit [canon] / "What do you need?" / noon meeting, Tack circled it (church basement on Fourth†) / [LOCKED] "It was one
// night. It doesn't count." -> sullyDid sat|asked|walked; sullySlip true. e7c6_colin: "It's yours to say." [canon] kept / tell Colin.
// Fixed sully.bond +1; +1 on kept (15 -> 17; cap 20). told: colin.bond +1 (12 -> 13).
// Audit: Wes does not fix, absolve or lecture; no plan, no drawer searched, no promise asked; no slogans; nobody says "relapse" or
// "slip"; Juice not in it and not blamed; Sully funny inside it and stops himself; nobody cries.
PART('sully_one', {
  title: "One",
  location: "Briscoe · 4N-12, the door and the floor",
  time: 'Sat Feb 13, 2010 · 9:00 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "At nine on Saturday somebody knocked on 4N-12, twice, flat. It was not Lincoln’s knock. Lincoln knocked in threes, like a man calling a meeting to order." },
    { t: 'p', text: "Isaiah was at his desk in his sweats with a highlighter, already dressed for leaving, and Wes was nearest. He opened it." },
    { t: 'p', text: "Sully was in Thursday’s shirt. It was the green button-down from dinner, the one he had ironed for the occasion, and it had been slept in twice since; there was a long crease down the back of it like a seam, and the third button was in the fourth hole. The brace was strapped on over his jeans. His hair was wet and combed flat with his fingers, the way you do it at a sink that is not yours. He smelled of somebody else’s coffee and a space heater." },
    { t: 'p', text: "Isaiah looked once. Then he capped the highlighter, picked his bag up off the bed, and came round the desk." },
    { t: 'p', text: "“I got film.”" },
    { t: 'p', text: "He went past Sully sideways in the doorway, and down the hall, and did not look back, which was the kindest thing he had on him." },
    { t: 'p', text: "Sully did not come in. He stood on the line where the hall carpet stopped and the room’s tile started, with his hands in the front pockets of his jeans, and before Wes could ask him anything, before Wes had worked out what there was to ask, he said it." },
    { t: 'p', text: "“One. That’s today’s. I didn’t send yesterday’s ’cause there wasn’t one to send.”" },
    { t: 'p', text: "Then he said all of it, standing, fast, the way a man reads out a charge against himself so that nobody else has to." },
    { t: 'p', text: "“Thursday. After dinner. The senior thing, off Atwater. A house with a— doesn’t matter what kind of house. Somebody had Old Style. In *Bloomington.* In a cooler, on ice, like it drove down from Beverly to wait for me, like a—” He stopped. He shut his mouth on it, visibly, the way you catch a door. “No. I had two. I meant two. I want you to know I went in there meaning two. And then it was six. I don’t have the middle of that. I got two, and then I got six, and nothing in between, like somebody cut the tape.”" },
    { t: 'p', text: "He took one hand out of his pocket and held it up, flat, like a man being sworn." },
    { t: 'p', text: "“No pills. Carmel. No pills. I want that said twice, so I’m saying it twice. No pills.”" },
    { t: 'p', text: "The hand went back in the pocket." },
    { t: 'p', text: "“I walked back. Nobody carried me. I walked to the house on both legs, the good one and the other one. And I already told Tack. Thursday night. I knocked on the bunker at two in the morning and said it through the door, and he opened it and made me eggs. He didn’t say a word till I ate ’em. Then he said, ‘That’s Friday. Friday’s used. You get Saturday.’”" },
    { t: 'p', text: "He looked at the tile. “I been on his floor since. He snores like a generator. I didn’t want to come back here and do it through the wall. Not this one.”" },
    { t: 'p', text: "Then, because there was nothing left on the list: “So. One.”" },
    { t: 'if', cond: "f.sullyText === 'sent'", then: [
      { t: 'p', text: "Then, as if he had found one more thing on it: “You sent forty-six. Yesterday. I saw it. I didn’t know what to do with it, so I didn’t do anything with it.”" }
    ], else: [
      { t: 'if', cond: "f.sullyText === 'knocked'", then: [
        { t: 'p', text: "Then, as if he had found one more thing on it: “Tanner said you knocked.”" }
      ] }
    ] },
    { t: 'p', text: "Wes had taken forty-four of them, by text and lately through the plaster, and sent every one of them back, and not once had he thought about what the number was for on a morning it went back to one. He thought about it now, in his own doorway, in his socks." },
    { t: 'choice', id: 'e7c5_one', style: 'action', prompt: "*He said it first. Nobody asked.*", options: [
      { tag: 'Sit', text: "Sit down on the floor across from him.",
        fx: { flag: { sullyDid: 'sat', sullySlip: true } },
        blocks: [
          { t: 'p', text: "Wes went back into the room and sat down on the floor with his back against his own bed frame and his knees up, and left the doorway to Sully." },
          { t: 'p', text: "After a second Sully came in. He shut the door behind him with his heel and let himself down against the side of Isaiah’s bed, with the brace leg out straight and the other one up, and the hospital corners at his back. Two men on a dorm floor, five feet of tile between them." },
          { t: 'p', text: "Nothing was said for a while. The radiator knocked. Down the hall a shower ran and stopped. Somebody’s alarm went off for a class that was not happening on a Saturday and was put out of its misery. It was the right amount of nothing, and they both seemed to know how long that was." },
          { t: 'p', text: "Then Sully, to the ceiling: “You’re not gonna say anything.”" },
          { t: 'p', text: "“You said it.”" },
          { t: 'p', text: "“…Yeah. I did, didn’t I.” He breathed out, long, as if he had been holding it since Atwater. “Forty-five was a good number, man. I liked forty-five.”" },
          { t: 'p', text: "“One’s a number.”" },
          { t: 'p', text: "“One’s a *terrible* number. It’s the loneliest—” He caught it and stopped. He put a hand flat over his own mouth, actually, for a second, and took it away. “Don’t. Don’t let me do a bit.”" },
          { t: 'p', text: "“I won’t.”" },
          { t: 'p', text: "They sat. Sully worked at a corner of the brace’s velcro with his thumbnail, open and shut, open and shut, a small tearing sound in the quiet." },
          { t: 'p', text: "“You were good Thursday,” he said, after a while. “On the chair. I saw the whole thing before I— I saw it.” He did not finish that one either, and nobody made him. “Catiline holding meetings. Brick’s been waiting his whole life to give somebody a four.”" },
          { t: 'p', text: "“It was a fair four.”" },
          { t: 'p', text: "“It was a *generous* four. You said *abutere* like it was a cheese.” And that time he let himself laugh, short, at the ceiling, and Wes laughed with him, and it was all right that they did." }
        ] },
      { tag: 'Ask', text: "“What do you need?”",
        fx: { flag: { sullyDid: 'asked', sullySlip: true } },
        blocks: [
          { t: 'p', text: "“What do you need?”" },
          { t: 'p', text: "Sully came in, then, as if that had been the door. He turned Isaiah’s desk chair round and sat on it backward with his arms folded on the top and the brace leg out, and thought about the question as though it might have a trick in it." },
          { t: 'p', text: "“Honestly? I need you to say the number back. Like every day. I need it to be boring again.”" },
          { t: 'p', text: "“One.”" },
          { t: 'p', text: "“Yeah.” Something in his shoulders came down an inch. “Okay.” He looked round the room, at Isaiah’s hospital corners and the lamp and the window, the way you look round a room for something you put down. “…That’s all I had. I had a whole list and that’s all that’s on it.”" }
        ] },
      { tag: 'Walk', text: "“There’s a noon meeting. I’ll walk you to the door.”",
        fx: { flag: { sullyDid: 'walked', sullySlip: true } },
        blocks: [
          { t: 'p', text: "“There’s a noon meeting,” Wes said. “I’ll walk you to the door.”" },
          { t: 'p', text: "He had not found one. He did not know where one was. He had only known there would be one, the way you know there is a hospital." },
          { t: 'p', text: "“I got one.” Sully took a page out of his back pocket, torn from a phone book and folded in four, and held it up. A box near the bottom was circled twice in gray. “Tack circled it Thursday night with a carpenter’s pencil. It’s a church basement on Fourth. Noon.” He put it away and gave Wes a look. “You can walk me to the door. You can’t come in. And you can’t wait outside like a dad.”" },
          { t: 'p', text: "“It’s nine-fifteen.”" },
          { t: 'p', text: "“Then you got three hours to not make it weird.” He came in at last and sat on the end of Isaiah’s bed, carefully, as though the corners might go off." }
        ] },
      { tag: 'Wave it off', text: "“It was one night. It doesn’t count.”", cond: 'false',
        lockedHint: "It counts. He just told you it counts." }
    ] },
    { t: 'p', text: "After that he talked for a while, though not about Thursday. He talked about the eggs." },
    { t: 'p', text: "“He’s got a pan he says was his mamaw’s. Cast iron. Nobody’s allowed to wash it, you wipe it, there’s a whole theology. And he put cheese in ’em, Carmel, out of one of the Easy Mac packets. The powder.” He shook his head. “That’s how I knew it was bad. Tack used the *cheese packet.* For him that’s a state funeral.”" },
    { t: 'p', text: "He laughed, and it was a real one, and then he looked down at his hands as if they had done it without asking him." },
    { t: 'p', text: "“He didn’t say anything the whole time. Just sat on the cot in the cap and watched me eat, like I was something he had to count back in. And then that.” *Friday’s used.* He did not say it again. He did not have to. “I been thinking about it for a day and a half. It’s the best thing anybody ever said to me, and he said it to a frying pan.”" },
    { t: 'p', text: "Wes did not ask whose house it was off Atwater, or which senior." },
    { t: 'p', text: "“Isaiah knew,” Sully said. “Did you see him? Looked at me one time and went and found *film.* On a Saturday.” He looked at the empty desk with something close to love. “They don’t even have film. They’re in *Madison.*”" },
    { t: 'if', cond: "f.kRepair && f.kRepair !== 'joke'", then: [
      { t: 'p', text: "On Thursday, on a bench, Wes had told somebody that there was a thing he worked at every day. He had not said, because nobody had asked and because he had not known until this minute that it was a question, what a person did on a day the work did not hold. He thought he was looking at it. You walked back, and you knocked, and you said it through the door." }
    ] },
    { t: 'p', text: "Nobody made a plan for him. Nobody went through a drawer. Nobody asked him to promise anything." },
    { t: 'p', text: "Sully stood up the way he stood up now, good leg first, a hand on the bed. At full height he looked at the poster over Wes’s desk for a moment as if he had not seen it before." },
    { t: 'p', text: "“Colin doesn’t know,” he said. “I’m a brother now, there’s a— he’s the president. Somebody’s supposed to tell him things.”" },
    { t: 'choice', id: 'e7c6_colin', style: 'dialogue', prompt: "*Colin. Somebody’s supposed to tell him things.*", options: [
      { tag: 'His', text: "“It’s yours to say.”",
        fx: { flag: { sullyColin: 'kept' } },
        blocks: [
          { t: 'p', text: "“It’s yours to say.”" },
          { t: 'p', text: "Sully nodded slowly, at the poster." },
          { t: 'p', text: "“…Yeah. Okay. That’s what Tack said too.” A corner of his mouth went. “He said it with more teeth.”" },
          { t: 'if', cond: "(s['sully.bond'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'sully.bond': 1 } } } ] }
        ] },
      { tag: 'Carry it', text: "Tell Colin.",
        fx: { flag: { sullyColin: 'told' } },
        blocks: [
          { t: 'p', text: "“I’ll tell him. Today.”" },
          { t: 'p', text: "Sully nodded. He looked relieved, and a little smaller, both, the way a man looks when somebody takes a box off him that he had been ready to carry." },
          { t: 'p', text: "“Tell him I said it first,” he said. “Before anybody asked.”" },
          { t: 'p', text: "Wes did, that afternoon, on the cellar stairs at Jordan Avenue, in one sentence. Colin heard it out with a book under his arm and took his reading glasses off, which he never needed, and looked at them." },
          { t: 'p', text: "“Then he’s ahead of most of the men who’ve sat in this house,” Colin said." },
          { t: 'if', cond: "(s['colin.bond'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'colin.bond': 1 } } } ] }
        ] }
    ] },
    { t: 'if', cond: "(s['sully.bond'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'sully.bond': 1 } } } ] },
    { t: 'if', cond: "f.sullyDid === 'walked'", then: [
      { t: 'p', text: "At five to twelve they were on Fourth Street, outside a limestone church with a side door propped open on a rubber wedge and a hand-lettered sign taped to the glass. Down a short flight of steps there was a coffee urn and a ring of folding chairs and a man in a Carhartt coat setting out a plate of cookies as if it were the most serious job in Monroe County. Sully stopped at the top step." },
      { t: 'p', text: "“Tomorrow,” Wes said." },
      { t: 'p', text: "“Two.” Then, at once, alarmed: “Don’t jinx it. You say it *after.*”" },
      { t: 'p', text: "He went down the steps one at a time, good leg first. Wes did not wait outside like a dad. He walked back up Fourth Street toward campus, with his hands in his pockets, and did not look round once, though it cost him something not to, all the way to the corner." }
    ], else: [
      { t: 'p', text: "At the door Sully stopped with his hand on the frame, on the line where the carpet started, where he had been standing when he said it." },
      { t: 'p', text: "“Tomorrow,” Wes said." },
      { t: 'p', text: "“Two.” Then, at once, alarmed: “Don’t jinx it. You say it *after.*”" },
      { t: 'p', text: "He went the six feet down the hall to his own door, in Thursday’s shirt, to go and find a different one. Wes stood in his doorway in his socks until the other door shut." }
    ] },
    { t: 'p', text: "At a quarter past five that afternoon, exactly, because he could not wait for the morning, the phone went." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "one.", time: 'Sat 5:15 PM' },
      { from: 'wes', text: "one.", time: 'Sat 5:15 PM' }
    ] },
    { t: 'set', fx: { log: "Sat Feb 13. Sully: one. He said it first." } }
  ],
  next: 'library_1974'
});
