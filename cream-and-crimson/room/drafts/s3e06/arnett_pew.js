// S3E06 arnett_pew — TIER-1 (Kelsey), heat 0. The road (37/144, "American Honey"), the church doorway, the third pew on the left.
// THE USER'S NOTE LANDS HERE: her first time ever; this pew is where she decides; Dani's "better" beside it; he resolves to deserve
// her. Sincere resolve ("setting his feet"), no guilt, no wink. ONE flicker of Caroline's "better": one clause, unexamined, unnamed.
// Not a conversion scene; nobody asks him anything; the church is Methodist, unnamed, unsatirized. No lyric quoted; no hymn titled.
// Order of service on the page: opening hymn (Tyler arrives), sermon ("ready"), SECOND HYMN (K.M.A.; e6c1_hymnal; the thought),
// then the doxology and benediction. teter_jersey's "During the second hymn." depends on this order.
// e6m2_voice (announcerAns voice|plain); e6c1_hymnal (pewHymn sang|held|watched). Fixed: metArnetts; kelsey.bond +1 (clamp 30;
// Franklin stop 18); kelsey.family +1 (clamp 6). "bud" once (remembered, the radio). Pam has heard "mostly" (eatReply).
PART('arnett_pew', {
  title: "Third Pew on the Left",
  location: "Teter circle · State Road 37 and 144 · a Methodist church in Franklin, Indiana",
  time: 'Sun Feb 7, 2010 · 9:00 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "She came out of Teter at nine exactly, in a navy dress he had not seen and her good coat, with the yellow scarf, walking carefully in shoes that were not sneakers. She had something blue folded square against her chest, like a flag. She got in on the passenger side and set it on her lap and thanked the seat belt." },
    { t: 'p', text: "“**Captain drives. Today you’re captain. Don’t get used to it.**” She looked at his collar, and then took him by the shoulder and tipped him forward off the seat and looked down his back. “Okay. Mamaw’s going to check that. I’m just the pre-check.”" },
    { t: 'p', text: "“What’s the blue?”" },
    { t: 'p', text: "“Church clothes, then game clothes. There’s an order. Mom’s got a rule about the order.” She smoothed it with both hands. It was a jersey, and all he could see of it was a white shoulder stripe. “You can’t wear a man’s number in the pew. She says it’s confusing for the Lord.”" },
    { t: 'p', text: "He took the circle slowly. In January the radio in this car had given her static, and she had looked at it and said, “Bud. No.” It had one station now. She had set it herself, on the first button, a country one out of Indianapolis, and had told him the other five buttons were his to waste." },
    { t: 'p', text: "37 was clear and wet, and the fields beside it were white to the fence lines. She talked through Bloomington’s last stoplight and a good way past it. Then, a little south of Martinsville, a song came on, and she turned it up one notch and stopped talking and sang it." },
    { t: 'p', text: "It was “American Honey.” He had heard it through two walls at Teter without knowing its name. She sang all of it. She had every word in its place, which in three weeks she had never once managed with the Train song, and she did not do a voice. She sang it at the windshield with her hands flat on the jersey, as other people say grace. He drove, and listened. He thought that there were songs she liked and songs that were hers, and that he could now tell them apart. The ones that were hers she got right." },
    { t: 'p', text: "They left 37 at Waverly and went east on 144. It was two lanes and a grain elevator. Bargersville went by in under a minute. Then there were porches, and a water tower, and Franklin came up round them all at once: a courthouse on its square with a clock in the tower, a movie theater with its marquee lit in the daytime, and the brick of the college beyond the trees." },
    { t: 'p', text: "“**A courthouse and a college and a Dairy Queen. I told you. In that order.**” She pointed at each of them through the glass. The Dairy Queen was shut for the winter and had a sign that said so, with an apology." },
    { t: 'p', text: "The church was red brick with a white steeple, on a corner, and the lot behind it was half full of trucks. He put the Accord between two of them and turned the engine off. Nobody got out. She had turned in her seat, and made a fist, and was holding it under her chin." },
    { t: 'p', text: "“And making his first start in Johnson County,” she said into it, low and smooth, “a rookie out of Carmel. Six feet. Bats right. Irons his own shirts—”" },
    { t: 'p', text: "The fist came across the car and stopped under his mouth." },
    { t: 'choice', id: 'e6m2_voice', style: 'dialogue', prompt: "*She is holding the microphone. It is a church parking lot.*", options: [
      { tag: 'Joke', text: "Answer in the announcer’s voice.",
        fx: { flag: { announcerAns: 'voice' } },
        blocks: [
          { t: 'p', text: "He leaned down to the fist. He had been listening to the voice for three weeks, and it turned out he had it." },
          { t: 'p', text: "“Kincaid’s just happy to be here, Jim.”" },
          { t: 'p', text: "She shrieked. It filled the car. A man getting a casserole out of a truck bed two spaces down looked over, and saw who it was, and went back to his casserole." },
          { t: 'p', text: "“You *did* it! You did the *voice!* Who’s Jim?”" },
          { t: 'p', text: "“There’s always a Jim.”" },
          { t: 'p', text: "“There *is* always a Jim.” She was wiping her eyes with the side of her hand, carefully, for the mascara. “Okay. Okay. I can’t go in like this. Give me a second, I have to get reverent.”" }
        ] },
      { tag: 'Plain', text: "“I’m not doing the voice in a church lot.”",
        fx: { flag: { announcerAns: 'plain' } },
        blocks: [
          { t: 'p', text: "“I’m not doing the voice in a church lot.”" },
          { t: 'p', text: "She considered that. She took the fist back, and opened it, and looked up through the windshield at the back door of the church, where a very small woman in a gray coat was being helped over the sill." },
          { t: 'p', text: "“That’s fair,” she said. “That’s actually correct. Mamaw can lip-read.”" }
        ] }
    ] },

    { t: 'p', text: "They walked round to the front. A woman was on the top step before he had the car door shut; she had come out without her coat. She was about fifty, and small, and quick, in a Colts-blue cardigan over a church dress, and she had Kelsey’s chin. She came down two steps to meet them. She hugged him. It happened before he had decided how to stand, and he stood wrong, with one arm, and she did not appear to notice." },
    { t: 'p', text: "Then she held him off by both arms and looked at him, up and down. It was her younger daughter’s look and her older daughter’s too." },
    { t: 'p', text: "“**Mostly,**” said Pam Arnett. “I got a text that said *mostly.* I’ve been thinking about it since Monday.” She let go of one arm to pat the other. “We’re going to fix mostly.”" },
    { t: 'p', text: "“Yes, ma’am.”" },
    { t: 'p', text: "“See? He’s fine,” she said, to Kelsey. “He’s thin.”" },
    { t: 'p', text: "There was a man behind her in the doorway. He was fifty-two and broad, with gray in a mustache, and he wore a tie that had been to one wedding and had been kept for others. His hand, when it came out, was the largest hand Wes had ever shaken, and dry, and it had a white scar across the back from something hot. He did not squeeze. He held on for some time, as a man holds a fitting to see if it will leak." },
    { t: 'p', text: "“Wes,” said Rick Arnett. He said it once, checking the fit. Then he let go, and nodded, and that was all there was of it for now." },
    { t: 'p', text: "The small woman in the gray coat had arrived at Wes’s elbow and taken it. She did not ask. She was eighty or near it, and she held his arm as she would have held a rail." },
    { t: 'p', text: "“This is Mamaw,” Kelsey said. “Mamaw, this is—”" },
    { t: 'p', text: "“I know who it is. Somebody young ought to be useful.” Mamaw Jean turned him toward the door. He held it for her. She went through under his arm, and on the way she looked at the back of his shirt, the whole of it, from the yoke to the tail, and said nothing at all. He understood that he had passed." },
    { t: 'p', text: "“Thank you!” Kelsey said, behind him. She said it to the usher, who gave her a bulletin, and to the door, and, going by it in the vestibule, to the radiator." },

    { t: 'p', text: "It was the third pew on the left. Nobody else had sat in it, though the church was filling. Rick took the aisle, and then Pam, and then Mamaw Jean, who put Wes down beside her by the elbow. Kelsey was on his other side. Beyond Kelsey there was a space, and nobody remarked on the space." },
    { t: 'p', text: "He looked about him. It was a plain church, with white walls and tall clear windows, and the snow lit it from outside. For this one Sunday a Colts flag stood on a stand beside the pulpit, a little apart from the other two. Along the altar rail the youth group had stacked its cans for the food pantry in a pyramid. It leaned at one corner, where somebody’s little brother had already tested it." },
    { t: 'p', text: "They stood for the first hymn before he had found where the hymnals were kept. He stood with his hands at his sides. In the middle of the second verse a boy of twenty came up the side aisle in a letter jacket, with his hair still wet, and stepped into the space past Kelsey. He looked at Wes over her head and did not nod. Pam did not turn round, but her shoulders came down an inch." },
    { t: 'p', text: "Nobody asked him anything. They sat, and he sat. A lay reader read. The minister was a tall, patient man with his glasses pushed up, and his sermon was on being ready: lamps, and oil, and a bridegroom who came late. He allowed himself one joke, about a team that had rested its starters, and the whole room looked at him in silence, and he knew what he had done. He went back to the lamps." },
    { t: 'p', text: "Then the organ gave out a number. There was a rack on the back of the pew in front, and Wes got the hymnal out of it in good time. It fell open at the inside of the cover." },
    { t: 'p', text: "Somebody had written in it in pencil. The printing was a child’s, pressed hard, and each letter had been gone over twice: **K.M.A.** Under that, later, in ballpoint, was a small volleyball. It had all its seams." },
    { t: 'p', text: "Kelsey saw him see it. She went pink from the scarf up. “I was *eight,*” she said, with no voice, only breath. She took the book out of his hand and found the page, and held it open between them." },
    { t: 'choice', id: 'e6c1_hymnal', style: 'action', prompt: "*The second hymn. The whole pew is standing. The page is open between you.*", options: [
      { tag: 'Sing', text: "Sing.",
        fx: { flag: { pewHymn: 'sang' } },
        blocks: [
          { t: 'p', text: "He could not sing. He had known that since the fourth grade, when a music teacher had asked him, kindly, to mouth it. He sang. He kept it low and stayed near the tune, and when the tune went up he did not follow it up; he waited for it below." },
          { t: 'p', text: "Kelsey was an alto, and she meant every word. She did not turn her head. Her shoulder came over against his arm and stayed there, and he felt her voice through it." },
          { t: 'p', text: "On his other side Mamaw Jean nodded once at the front of the church. It was not at anybody." }
        ] },
      { tag: 'Follow', text: "Hold the hymnal and follow her finger.",
        fx: { flag: { pewHymn: 'held' } },
        blocks: [
          { t: 'p', text: "He took the book back from her and held it for both of them. She put her finger under the first word and ran it along the line as she sang. She kept it a little ahead of the tune, so that a person who was lost could find the place. She would do exactly that in a year or two, for somebody eight years old." },
          { t: 'p', text: "He did not sing. He read every word of it, a word at a time, behind her finger. There were four verses. He had not read anything so carefully since the Purvis letter." }
        ] },
      { tag: 'Watch', text: "Watch her sing.",
        fx: { flag: { pewHymn: 'watched' } },
        blocks: [
          { t: 'p', text: "He did not look at the page. He looked at her. She sang with her chin up and her eyes on the hymn board. She was an alto, and she was not doing a voice. He had never seen her face with nothing funny in it for so long together." },
          { t: 'p', text: "She caught him at the second verse. She did not stop. Her mouth went up at one corner round the words. She turned a quarter of the way toward him, and sang the rest of it a little at him, as far as a person can in the third pew with her grandmother two feet off." }
        ] }
    ] },
    { t: 'p', text: "It was somewhere in the third verse. He did not go looking for it." },
    { t: 'p', text: "She had stood in this pew every Sunday of her life. He could see it in how she stood, with her weight on one foot and her thumb in the book, like a person in her own kitchen. She had told him, on the night she first said the word girlfriend, that she had decided about him on a Sunday. *In church, kind of.* So it had been here, between her grandmother and her brother’s letter jacket, and probably during a hymn. This was where she did her deciding." },
    { t: 'p', text: "And Friday had been her first time with anybody. He had known that. He had known it for a week as a fact, like her room number. On Friday night he had been inside the fact, and happy, and he had not once stepped outside it to look at what she had handed him. He looked at it now. Here was a girl who waited until she was sure, and she had been sure about him." },
    { t: 'p', text: "He thought of a racquetball court, and a front wall that gave a person’s words back a quarter second late. *You’re a better guy than you’re bein’.* He had asked what better would look like. Dani had thought about it all one day and had not had it." },
    { t: 'p', text: "He thought he had one piece of it. It looked like being the person this pew took him for. He decided that he would be. It was not a heavy thought. It was more like setting his feet. He liked her more this week than he had the week before, and he wanted to be good to her, and he meant to be. The wanting was not complicated." },
    { t: 'p', text: "The hymn ended, and the pew sat down together. The word went over in him once more, by itself, *better,* and for the length of it the voice that had it was a different voice, on a stair, saying that he had made something better. Then Mamaw Jean’s hand came down on his, on the cushion, and patted it twice, for no reason that he could find, and the organ started again, and he stood." },
    { t: 'p', text: "She did not take the hand away afterward. She kept it through the doxology and through the benediction, small and cold and dry, with a wedding ring worn thin as wire. He let it stay. Kelsey looked down past him and saw it, and looked at the front of the church again with her whole face shut tight." },
    { t: 'p', text: "The steps were full of coats and breath. A woman said, “This is the one with the dustpan,” and went on down to her car. The boy in the letter jacket had gone out by the side door before the postlude was done." },
    { t: 'if', cond: "f.pewHymn === 'sang'", then: [
      { t: 'p', text: "Pam was buttoning Mamaw’s coat at the neck. “You sang,” she said, to him, without looking up from the button." },
      { t: 'p', text: "“I’m sorry about that.”" },
      { t: 'p', text: "“Don’t you be sorry. Rick hasn’t sung in that pew in thirty years. I’ll take what I can get.”" }
    ], else: [
      { t: 'if', cond: "f.pewHymn === 'held'", then: [
        { t: 'p', text: "Pam was buttoning Mamaw’s coat at the neck. “You followed along,” she said, to him, without looking up from the button. “Every word. I watched you. Rick hasn’t opened that book in thirty years.”" }
      ], else: [
        { t: 'p', text: "Pam was buttoning Mamaw’s coat at the neck. “You watched her,” she said, to him, without looking up from the button. “I saw you. That’s all right.” She did up the last one and patted it flat. “I’d watch her too.”" }
      ] }
    ] },
    { t: 'p', text: "Rick had come down past them to the walk. He had his keys out, a great many on one ring, and he was sorting through them for the truck. He found it. He looked at Wes, and at the Accord, and at the sky, which was white." },
    { t: 'p', text: "“Game’s on at the house,” he said." },
    { t: 'p', text: "It was the first whole sentence he had given him. Kelsey took Wes’s arm in both of hers and squeezed it hard, twice, down where nobody on the steps could see." },
    { t: 'set', fx: { flag: { metArnetts: true } } },
    // Dossiers (assembler): Rick is named for the first time in the doorway; Pam and Mamaw Jean extend their opening bios.
    { t: 'set', fx: { cast: {
      pam:   { bio: 'Kelsey’s mother. Small, quick, about fifty, with Kelsey’s chin; a Colts-blue cardigan over church clothes. Does not text: she stands behind Lindsay and dictates. Asked, through her, whether the boy was eating; you said mostly. Was on the church’s top step before the car door shut, and hugged you before you had decided how to stand. “I got a text that said *mostly.* We’re going to fix mostly.” “He’s fine. He’s thin.”' },
      rick:  { name: 'Rick Arnett', role: 'Kelsey’s father · Franklin',
               bio: 'Kelsey’s father. Does furnaces, and when one is past saving he will not say it is dead: “She’s tired.” Fifty-two and broad, gray in the mustache, in a tie that has been to one wedding and kept for the others. The largest hand you have ever shaken, with a white scar across the back of it, and he held on as a man holds a fitting. “Wes.” Once, checking it. On the church steps, sorting his keys: “Game’s on at the house.” It was his first whole sentence.' },
      mamaw: { name: 'Mamaw Jean', bio: 'Kelsey’s grandmother, eighty or near it. Wanted to know in January whether you needed a casserole. Took your elbow at the church door as she would a rail: “Somebody young ought to be useful.” Looked at the back of your shirt, yoke to tail, and said nothing; you had passed. Sat you beside her in the third pew on the left, and patted your hand twice, for no reason you could find.' }
    } } },
    { t: 'if', cond: "(s['kelsey.bond'] || 0) < 18", then: [
      { t: 'set', fx: { stat: { 'kelsey.bond': 1 } } }
    ] },
    { t: 'if', cond: "(s['kelsey.family'] || 0) < 6", then: [
      { t: 'set', fx: { stat: { 'kelsey.family': 1 } } }
    ] },
    { t: 'set', fx: { log: "Sun Feb 7. Third pew on the left. K.M.A., in pencil." } }
  ],
  next: 'arnett_house'
});
