// S5E05 one_fifty — TIER-1 (Hannah, NIGHT 4) — heat 4 — cap 1,300. Group D.
// Mon Jul 12, 2010: 5:15 AM (Sully's 150); 9:40 PM – 11:25 PM the Reyes basement, Noblesville; Tue Jul 13, 7:52 AM (her number).
// Dated break from sunday_catcher (Sun 11:50 PM call). No minor in, near or mentioned in the night: the boys are out of the house.
// NOTHING NEW TO TELL, said first (nobody since Jun 26, reported Jun 28). He over-reports the Sunday gas-stop call from Speedway
//   (sc 5): that is Hannah's first data point for vital_sign's "Speedway calls you on Sundays now." He also files north, the 23rd,
//   so vital_sign's "I know." is earned on the page.
// SCHEDULE RULED (deviation from sc 6 b5, to agree with the_top coda "site. 3. i'm bringing ice." and vital_sign b6):
//   next Monday (Jul 19) she is on nights, so she brings the cooler to the site at three; the Monday after (Jul 26) is a double.
// E4 R11 (s5SullyOneThirty: number | forklift | weekend; canon = forklift) and R18 (s5e4Number: his | hers | short; canon = his): one if-chain each.
// m4 s5e05m4_150 (number | unbearable | call) -> s5e5Sully; sully.bond +1 on every option (guarded < 30).
// hannah.bond +1 (24 -> 25, cap; guarded). Night counter: s5HannahNight4 (boolean, the S5E03/E04 convention: s5HannahNights
//   already exists on the canon save and validate_ep.js warns FLAG COLLISION; the continuity editor maps it to "Hannah nights 4").
// SPENT, not reused: "Lift with your legs."; "Where were you just now?"; the ninety seconds; "Good witness."; "Redundant's...".
// NEVER: Tack's truth; Caroline's name; Piper's name; a romance register.
PART('one_fifty', {
  title: "One Fifty",
  location: "Carmel · Noblesville, the Reyes house, the basement",
  time: 'Mon Jul 12, 2010 · 5:15 AM',
  pov: 'wes',
  heat: 4,
  blocks: [
    { t: 'card', kind: 'time', text: "MONDAY · 5:15 AM" },
    { t: 'p', text: "The phone went on the nightstand at a quarter past five exactly, the way it had every morning since February, and he had it in his hand before it finished." },
    // E4 R11 — Sully's 150 keys to f.s5SullyOneThirty (number | forklift | weekend). Canon: 'forklift' (his E4 reply: "upright. i am a licensed professional carmel.").
    { t: 'if', cond: "f.s5SullyOneThirty === 'forklift'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
        { from: 'sully', text: "150. forklift still upright. unloaded a whole truck with it sat. by myself. carmel.", time: 'Mon 5:15 AM' },
        { from: 'sully', text: "driver went to sleep in his cab. licensed professional did the load start to finish. foreman signed the sheet and didnt check one thing", time: 'Mon 5:16 AM' }
      ] }
    ], else: [
      { t: 'if', cond: "f.s5SullyOneThirty === 'weekend'", then: [
        { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
          { from: 'sully', text: "150. u missed 140 but ok", time: 'Mon 5:15 AM' },
          { from: 'sully', text: "sat a truck came in and the driver went to sleep in his cab. i unloaded the whole thing. by myself. foreman signed the sheet and didnt even look", time: 'Mon 5:16 AM' }
        ] }
      ], else: [
        { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
          { from: 'sully', text: "150.", time: 'Mon 5:15 AM' },
          { from: 'sully', text: "also. sat a truck came in and the driver went to sleep in his cab. i unloaded the whole thing. start to finish. by myself", time: 'Mon 5:15 AM' },
          { from: 'sully', text: "foreman signed the sheet and didnt even look. didnt check one thing carmel", time: 'Mon 5:16 AM' }
        ] }
      ] }
    ] },
    { t: 'p', text: "It was not the hundred and fifty. It was the sheet. Somebody had handed Brendan Sullivan a clipboard in a lumberyard off Western Avenue and taken it back without reading it, and Sully had noticed, and had wanted somebody else to know he had noticed." },
    { t: 'choice', id: 's5e05m4_150', style: 'phone', app: 'sms', thread: 'SULLY', prompt: "*150.*", options: [
      { tag: 'The number', text: "150.", sms: "150.", time: 'Mon 5:17 AM',
        fx: { flag: { s5e5Sully: 'number' }, log: "Mon Jul 12, 5:15 AM. Sully's hundred and fifty. I sent the number back." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
            { from: 'sully', text: "ok. thats the right answer. its a round one", time: 'Mon 5:18 AM' }
          ] }
        ] },
      { tag: 'Unbearable', text: "unbearable confirmed", sms: "unbearable confirmed", time: 'Mon 5:17 AM',
        fx: { flag: { s5e5Sully: 'unbearable' }, log: "Mon Jul 12, 5:15 AM. Sully's hundred and fifty. I confirmed he was unbearable." },
        blocks: [
          { t: 'if', cond: "f.s5SullyOneThirty === 'number'", then: [
            { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
              { from: 'sully', text: "called it in june. put it in the minutes. the 12th", time: 'Mon 5:18 AM' }
            ] }
          ], else: [
            { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
              { from: 'sully', text: "who told you unbearable. was it tack. its accurate but who told you", time: 'Mon 5:18 AM' }
            ] }
          ] }
        ] },
      { tag: 'Call him', text: "Call him.", noSend: true,
        fx: { flag: { s5e5Sully: 'call' }, log: "Mon Jul 12, 5:15 AM. Sully's hundred and fifty. I called him." },
        blocks: [
          { t: 'p', text: "He rang. It went twice, and then there was a chain running through a gate somewhere in Beverly, and Sully breathing like a man carrying something." },
          { t: 'p', text: "“It’s a text, Carmel. You text a text.”" },
          { t: 'p', text: "“He didn’t look at it?”" },
          { t: 'p', text: "There was a short silence on the South Side. “Not once. Signed it on the hood of his car and went in for coffee.” Another silence. “I stood there like an idiot. I wanted him to check something.”" },
          { t: 'p', text: "“You didn’t need him to.”" },
          { t: 'p', text: "“Yeah. I figured that out on the bus.” The gate clanged. “Go to work, man. I’m late for mine. One-fifty.” He hung up first. It was fifty seconds." }
        ] }
    ] },
    { t: 'if', cond: "(s['sully.bond'] || 0) < 30", then: [
      { t: 'set', fx: { stat: { 'sully.bond': 1 } } }
    ] },
    { t: 'card', kind: 'time', text: "MONDAY · 9:40 PM · NOBLESVILLE" },
    { t: 'p', text: "The side door opened before he knocked. Hannah stood in the doorway in a gray T-shirt and his old blue flannel shirt over it with the sleeves pushed up, looking like somebody awake for nineteen hours on purpose. Her mother was on nights. Her father had the boys at a cousin’s in Kokomo till Tuesday. The Camry sat nose out." },
    { t: 'p', text: "He said it on the step, before he was inside, because that was the rule and the rule did not have an exception for when there was nothing in it." },
    { t: 'p', text: "“Nothing new. Nobody since the twenty-eighth.” He thought. “Somebody from Speedway called me yesterday at a gas station past Bowling Green and did a man painting a fence in ninety seconds. That’s all it was. A phone call.”" },
    { t: 'p', text: "“You’re reporting phone calls now.” She looked at him the way she looked at a man who had come in for a splinter and listed every medication since 1998. “That’s over-reporting. I’ll allow it. Then we’re current.”" },
    { t: 'p', text: "She stood aside. On the stair she stopped him with two fingers at the back of his collar, where the line was. “That’s not the site. Site burn’s on your forearms. Where’d you sit?”" },
    { t: 'p', text: "“Tennessee. A bench by a splash pad.” He went down the stairs ahead of her and told her the rest in three sentences: a five-year-old who remembered sleeping on him in October and had promoted him to dozer man, a fountain she ran laps of while her father counted them out loud like pitches, fifty minutes in the back of a truck with nobody willing to be the one who moved." },
    { t: 'p', text: "“The dozer man.” Hannah sat down on the sound end of the sectional. “I like the dozer.”" },
    { t: 'p', text: "“I’m north the weekend of the twenty-third. Friday to Sunday.”" },
    { t: 'p', text: "“Filed.” She pulled the flannel off and dropped it over the arm. “I came off seven nights Thursday and I’ve slept like a baby since, which is to say every two hours, screaming. I want you and then I want to be unconscious. I would like those to happen in that order with no gap.”" },
    { t: 'p', text: "There was not much gap. She got the T-shirt off over her head and lay back, and he undressed standing, and she watched him do it the way she watched an IV run, to be sure it was going in. He got the condom out of his wallet. She held out her hand for it and put it on him herself, briskly, with her mouth set as if she were initialing something, and then pulled him down by the wrist." },
    { t: 'p', text: "She was on top for about a minute, which was what her legs had in them. She sank down on him slowly with her hands flat on his chest and her eyes shut, and moved, and then stopped dead and said a word her mother would not have allowed in the house." },
    { t: 'p', text: "“Calf,” she said. “Left. Twelve hours on a—*God.* Don’t move. Don’t you *dare* move.”" },
    { t: 'p', text: "He did not move, in one sense. He reached down, found the knot in her calf with his thumb and leaned into it, while she sat on him rigid and swearing and then, slowly, let go. She laughed, once, at the ceiling. “You’re still—” “Yes.” “That’s the most useful you’ve ever been.”" },
    { t: 'p', text: "She rolled them over without coming off him, which she had clearly been planning for some time, and lay under him with the leg stretched out flat and the other hooked over his hip. “Like that. Slow. I’m not going anywhere and neither is that calf.” He went slow. She was hot and wet round him and her breath came up short in his ear, and her hand went down between them and stayed there, working in small hard circles, and it came for her quietly this time, a long clench and a shudder and her mouth open on his shoulder, as though she were too tired to be loud and had decided it didn’t matter. He came a little after, deep in her, with his forehead on the cushion beside her head." },
    { t: 'p', text: "He dealt with the condom. When he lay back down she turned into him and put her cold feet on his shins and started talking about days." },
    { t: 'p', text: "“The thing about days,” Hannah said, “is everybody’s awake. On nights it’s just whoever’s in trouble. On days they all want to stand in the doorway and tell you exactly how it—”" },
    { t: 'p', text: "And she was gone, in the middle of the word, with her mouth still a little open on it." },
    { t: 'p', text: "He lay under the humming tubes and looked up at the ceiling tile with the water stain on it like Ohio. “—happened,” he told it, quietly, so that the sentence would be finished, and somebody would have heard the end of it." },
    { t: 'p', text: "At eleven he slid out from under her a limb at a time. He dressed by the light from the stairs. In the mirror over the treadmill there was the two of him, and in the corner of the frame the white card with the soft corners, *me: 6.*, in her small blue ballpoint. It said what it had said in May. He had been told when he could ask, and it was not August." },
    { t: 'p', text: "She surfaced as he reached the stair. “Did you finish my sentence.”" },
    { t: 'p', text: "“Somebody had to.”" },
    { t: 'p', text: "“Was it right?”" },
    { t: 'p', text: "“It was close.”" },
    { t: 'p', text: "She came up after him in the flannel to latch the door, and stood in it with one arm across herself. “Next Monday I’m back on nights for a week, so there’s no Monday. I’ll bring a cooler out to your site instead. Afternoon. Your guys look thirsty from the road.” She thought about the calendar the way she thought about a dose. “Monday after that is a double. So.”" },
    { t: 'p', text: "“So.”" },
    { t: 'p', text: "“Go home, Wes. Text me a number.” She shut the door on him gently, with her hip." },
    { t: 'if', cond: "(s['hannah.bond'] || 0) < 25", then: [
      { t: 'set', fx: { stat: { 'hannah.bond': 1 } } }
    ] },
    { t: 'set', fx: { flag: { s5HannahNight4: true } } },
    { t: 'card', kind: 'time', text: "TUESDAY · 7:52 AM · the site" },
    // E4 R18 — the morning number keys to f.s5e4Number (his | hers | short). Canon: 'his'.
    //   The ninety seconds (Jun 22) and its striking are known to both; not re-told. Nothing from Piper's half-second story.
    { t: 'if', cond: "f.s5e4Number === 'hers'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
        { from: 'hannah', text: "mine first, since you like it that way. one. and asleep mid-word, which goes under the turnaround and nowhere else. yours.", time: 'Tue 7:52 AM' },
        { from: 'wes', text: "one.", time: 'Tue 7:53 AM' },
        { from: 'hannah', text: "counted. not six. monday's the site.", time: 'Tue 7:55 AM' }
      ] }
    ], else: [
      { t: 'if', cond: "f.s5e4Number === 'short'", then: [
        { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
          { from: 'hannah', text: "number. and don't send me short. it was short, i know, i was there for most of it. short is still not a number.", time: 'Tue 7:52 AM' },
          { from: 'wes', text: "one.", time: 'Tue 7:53 AM' },
          { from: 'hannah', text: "counted. not six. monday's the site.", time: 'Tue 7:55 AM' }
        ] }
      ], else: [
        { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
          { from: 'hannah', text: "number. and before you start, i know i went first. that one can stay in the record. it's the turnaround.", time: 'Tue 7:52 AM' },
          { from: 'wes', text: "one. you were mid-word.", time: 'Tue 7:53 AM' },
          { from: 'hannah', text: "then you heard the end before i did. counted. not six. monday's the site.", time: 'Tue 7:55 AM' }
        ] }
      ] }
    ] },
    { t: 'p', text: "He put the phone in his shirt pocket and pulled a tail of wire off the reel. Beto, two mats over, did not look up, which meant he had seen the grin and was filing it." }
  ],
  next: 'drive'
});
