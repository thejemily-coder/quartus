// S5E06 the_fourth_piece — "The Fourth Piece" — TIER-1 (Wes/Caroline, by phone). Thu Jul 29, 2010, 9:50 – 11:20 PM EDT.
// The Kincaids' back step. CALL #125 (and #124, Tue Jul 27, recalled in one clause: the fig tree; nobody said "four o'clock").
// RITUAL #4: "Corrections." / "Desk." / "Do not do a voice." / he reads the flood piece aloud / "Your one note." -> s5ReadeRitual4 (renamed: collision).
// THE CLAUSE (agrees word for word with cold_open): *a man carried buckets and asked nothing* (inside her sentence: "...; a man carried
//   buckets and asked nothing; and at three..."). "Asked nothing" is TRUE under the promise: he has asked her nothing.
// c1 s5e06c1_found (tell | straight | note) -> s5e6Found. On 'note' she rules it is NOT his note ("That is not a note..."), so m1 still stands.
// E5 READ (P16): s5e5Note (keep | verb | last; REAL = verb: "She's not 'presiding.' She's selling tamales."; she kept the word: "The word
//   stays. I should like it on the record that you found it.") -> ONE if-chain, her line before "Your one note."; all three written.
// m1 'hat' also reads s5e5Note (her July "I suspected you of a policy", S5E05 capped): 'keep' = twice running he kept a printed thing;
//   verb/last = a new policy. One inner if, both written.
// m1 s5e06m1_note (hat | count | end) -> s5e6Note. In all: "Marisol cut eleven words and I have forgiven her nine."
// IDS: Pohl has the six hundred on the trustees, filed Tuesday ("more than one sentence in the lot I would cross the street for": her own
//   June/July phrase, grown, knowingly). The Fifth Paper: his interior only (banner unmoved; the lone comment, three months old); the hill
//   owns the spoken exchange about it, so nothing about the comment is said aloud here.
// Reid, once, by her: "Mr. Halloran is returned from Canada with a sunburn and a pike." / "Good fish." He asks nothing about Canada.
// Eight days to the park: nobody says the number. "I shall need to know what one wears to a field."
// NEVER: the promise; "Not yet."; her byline said to anyone; "Noted."; a question from him about Canada. Her "Wes": 0.
// fx: calls.count +2 (#124, #125 -> 125). Flags: s5e6Found, s5e6Note, s5ReadeRitual4 (renamed: collision).
PART('the_fourth_piece', {
  title: "The Fourth Piece",
  location: "Carmel · the Kincaids’ back step",
  time: 'Thu Jul 29, 2010 · 9:50 PM EDT',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "Tuesday had been the first call since the city. It had lasted an hour, and the whole of the hour had been about a fig tree: whether eleven leaves was a census or a cry for help, whether a tree in a tub knew it was in Lakeview, whether her sister would be told. Neither of them had said *four o’clock.* They had gone all the way round it, the way you walk round a wet floor, and both of them had known where it was the entire time." },
    { t: 'p', text: "On Thursday he was on the step by half past nine with the laptop on his knees and the piece open, and he did not look at it again. He had read it at one minute past midnight in a dark kitchen. He had read it twice more on Garland’s tailgate. He knew where the semicolons were." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Thu 9:50 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 2 }, flag: { s5ReadeRitual4: true } } },
    { t: 'p', text: "“Corrections.”" },
    { t: 'p', text: "“Desk.” There was a window open wherever she was; he could hear a sprinkler, and somebody else’s dog. “It went up at a minute past twelve. I have not looked at it. I never look until it has been read to me, and I am not going to begin with this one.”" },
    { t: 'p', text: "“It’s up.”" },
    { t: 'p', text: "“I know that it is up, Kincaid. Marisol sent a line at four minutes past to say so, with an exclamation point, which she has never done.” A breath. “Do not do a voice.”" },
    { t: 'p', text: "He read it." },
    { t: 'p', text: "He read the church hat and the soup pot. He read the sofas on the curbs facing the houses they had come out of, and the recliner set beside one as if to keep it company, and the figure for the rain, given once, like a bill put down on a table. He read the ping-pong table. The yard was dark and the Hendersons’ sprinkler went *tick, tick, tick* across the fence, and he kept his voice level, as he had been told, and it stayed level all the way down to the sentence about who came." },
    { t: 'p', text: "*By noon there were others. Two boys crossed the street, because a mother on a porch had said* now*; a man carried buckets and asked nothing; and at three the water stood at a foot, and she fed them all.*" },
    { t: 'p', text: "He did not slow down at it. He had made up his mind on the tailgate that he would not, and he didn’t. His voice did something anyway, somewhere in *asked,* a small thing, like a foot finding the step it expected one lower. He heard it go. So did she." },
    { t: 'p', text: "On the other end she was silent for exactly the length of a breath. He knew her silences by now, the long ones and the short ones and the ones she used for a full stop. This one was none of those. It was a breath, taken and held and let go." },
    { t: 'choice', id: 's5e06c1_found', style: 'dialogue', prompt: "*He has found himself in it. Does he say so?*", options: [
      { tag: 'Truth', text: "“That’s me. With the buckets.”",
        fx: { flag: { s5e6Found: 'tell' }, log: "Thu Jul 29, the back step. I read her the flood piece. At the sentence about the buckets I stopped and told her that was me." },
        blocks: [
          { t: 'p', text: "He stopped. “That’s me,” he said. “With the buckets.”" },
          { t: 'p', text: "“I know who it is,” said Caroline. “I was there.” The dog two yards over gave up and went in. “I wanted one true thing in it that nobody could check. Every other line in that piece has a person who could ring Marisol and complain. That one has nobody. That one is mine.”" },
          { t: 'p', text: "He read the rest. His voice behaved." }
        ] },
      { tag: 'Straight', text: "Read on. Let the half second after it say whatever it says.",
        fx: { flag: { s5e6Found: 'straight' }, log: "Thu Jul 29, the back step. I read her the flood piece straight through and said nothing about the sentence with the buckets in it." },
        blocks: [
          { t: 'p', text: "He read on. He read the lunch, and the chicken, and the tea with no ice, and the end, and he stopped, and the sprinkler went round once more." },
          { t: 'p', text: "“You read that sentence,” said Caroline, “as if you had not met him.”" },
          { t: 'p', text: "“I’ve met him.”" },
          { t: 'p', text: "“Yes.” He could hear that she was looking at something, a wall, a ceiling. “I gathered that from the half second.”" }
        ] },
      { tag: 'The note', text: "Make it his one note: “Keep ‘asked nothing.’”",
        fx: { flag: { s5e6Found: 'note' }, log: "Thu Jul 29, the back step. I read her the flood piece and tried to make my one note 'Keep asked nothing.' She ruled it wasn't a note." },
        blocks: [
          { t: 'p', text: "He read on to the end. Then he said, “I’ve got my note. Keep ‘asked nothing.’”" },
          { t: 'p', text: "“That is not a note,” said Caroline. “That is a man asking to stay in.”" },
          { t: 'p', text: "“Keep it.”" },
          { t: 'p', text: "“It was never coming out.” It came very quickly, before she could tidy it, and he heard her hear that. “The desk rules that you have not yet given your note. You may try again. Something with a verb in it.”" }
        ] }
    ] },
    // E5 READ (P16): s5e5Note (his note on the Pilsen piece, Jul 15). Her line before "Your one note." One if-chain; all three options written.
    { t: 'if', cond: "f.s5e5Note === 'verb'", then: [
      { t: 'p', text: "“Last time you came for a verb,” she said, “and found the one I had already argued with myself about at that corner, and lost. It stayed. I have been through this one since, with a pencil, for verbs only. They are all doing exactly what I asked of them, and nobody presides. Mind them anyway.”" }
    ], else: [
      { t: 'if', cond: "f.s5e5Note === 'last'", then: [
        { t: 'p', text: "“Last time you moved my ending,” she said. “Or tried to. This one is nailed down. I went round it with a hammer on Sunday.”" }
      ], else: [
        { t: 'p', text: "“You told me last time what to keep,” she said. “It was the first note I ever obeyed, and I obeyed it before it was given. I am braced for generosity.”" }
      ] }
    ] },
    { t: 'p', text: "“Your one note.”" },
    { t: 'choice', id: 's5e06m1_note', style: 'dialogue', prompt: "*“Your one note.”*", options: [
      { tag: 'Keep', text: "“The church hat. Keep it in the first line.”",
        fx: { flag: { s5e6Note: 'hat' }, log: "Thu Jul 29, the back step. My one note on the flood piece: keep the church hat in the first line." },
        blocks: [
          { t: 'p', text: "“The church hat,” he said. “First line. Keep it there.”" },
          { t: 'if', cond: "f.s5e5Note === 'keep'", then: [
            { t: 'p', text: "“It is there. It is printed.” A pause. “That is twice running you have told me to keep a thing that is already printed. In July I said I suspected a policy. I withdraw *suspected.*”" }
          ], else: [
            { t: 'p', text: "“It is there. It is printed.” A pause. “In July I said I suspected you of a policy: a single word, every time. Now you have come to keep a thing nobody was going to cut. That is a second policy. I cannot run against two.”" }
          ] },
          { t: 'p', text: "“Somebody’s going to want to move it. Somebody always does.”" },
          { t: 'p', text: "“Marisol did. She wanted it in the third line, behind the weather. I said a woman in her own hat comes before weather. I find I am very glad to have it seconded by somebody who was there.”" }
        ] },
      { tag: 'Cut', text: "“Cut the rainfall. You don’t need the number.”",
        fx: { flag: { s5e6Note: 'count' }, log: "Thu Jul 29, the back step. My one note on the flood piece: cut the rainfall figure." },
        blocks: [
          { t: 'p', text: "“The rain,” he said. “The inches. You don’t need them. Everybody in that city knows how much it rained. They had it in their basements.”" },
          { t: 'p', text: "There was a long quiet in which he could hear a pencil being turned end over end." },
          { t: 'p', text: "“It is the only number in the piece that is not about a person,” she said at last. “I put it in so that the piece would look like a newspaper. That is not a reason. That is a costume.” The pencil stopped. “It is printed and it cannot be helped. It will not happen twice.”" }
        ] },
      { tag: 'Sooner', text: "“End one sentence sooner.”",
        fx: { flag: { s5e6Note: 'end' }, log: "Thu Jul 29, the back step. My one note on the flood piece: end it one sentence sooner." },
        blocks: [
          { t: 'p', text: "“End it one sooner,” he said. “On the hat on the nail. Not on her going back down the stairs.”" },
          { t: 'p', text: "“She went back down the stairs.”" },
          { t: 'p', text: "“I know. I was holding the other bucket. But the hat’s the end. The stairs are just the next thing.”" },
          { t: 'p', text: "“The next thing is the whole point of a basement.” She was quiet a moment. “No. You are right, and I hate it, and it is printed. I am going to sit here and be right about it privately for some time.”" }
        ] }
    ] },
    { t: 'p', text: "“Marisol cut eleven words,” said Caroline, “and I have forgiven her nine.”" },
    { t: 'p', text: "“Which two?”" },
    { t: 'p', text: "“They were adjectives. They were very good adjectives. They are in a drawer now with my grandmother’s silver.”" },
    { t: 'p', text: "Then the other copy, because there was always other copy. Pohl had the six hundred words on the trustees. They had gone in on Tuesday, four days before they were due, which Caroline described as “a breach of my own character I do not propose to repeat.” Pohl had answered with a single line that said *Received,* and Caroline had printed that out as well." },
    { t: 'p', text: "“I told you once that there was not a sentence in the lot I should cross the street to read. There are now several. I should cross a fairly busy street for the fourth paragraph.” A page turned over. “That will do for Pohl. Pohl does not hand out more than that, and nor do I.”" },
    { t: 'p', text: "He did not bring up the other paper. He had looked at it at lunch, as he did, on the 3GS with his back to the trailer. The banner had not moved: ***SUSPENDED.*** There was one comment under it, three months old, and it was still the only one. He had begun to think of whoever left it as a sort of neighbor. He let it lie. It was hers to raise, and she did not raise it." },
    { t: 'p', text: "“Mr. Halloran,” she said, in the same voice she had used for Pohl, “is returned from Canada with a sunburn and a pike.”" },
    { t: 'p', text: "“Good fish.”" },
    { t: 'p', text: "That was all. She said it the way she would have read him the weather in another county, flat and complete, and then she left it on the table between them, and he did not pick it up. He did not ask how big. He did not ask anything." },
    { t: 'p', text: "They talked a while longer about nothing they could have repeated: the heat; Teddy and a lap chart. It was past eleven. Next Friday was eight days off. He knew the number. She knew it. It sat in the dark between Carmel and wherever she was, and neither of them touched it." },
    { t: 'p', text: "“I shall need to know,” said Caroline, “what one wears to a field.”" },
    { t: 'p', text: "“Shoes.”" },
    { t: 'p', text: "“That is not advice. That is a minimum.”" },
    { t: 'p', text: "“Shoes you don’t care about.”" },
    { t: 'p', text: "“I do not own any. I shall have to go out and acquire some, and then learn not to care about them, by Friday week.” She let that go by as if it were only a date. “Good night, Kincaid.”" },
    { t: 'p', text: "“Night.”" },
    { t: 'p', text: "The line went. He sat on the step with the laptop warm on his knees. On the screen the piece was still open where he had left it, two-thirds down, the cursor blinking just after a semicolon." }
  ],
  next: 'data_plans'
});
