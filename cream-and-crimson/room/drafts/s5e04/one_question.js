// S5E04 one_question — TIER-1 (Hannah) — heat 4 — cap 1,300. HANNAH NIGHT 3 (short).
// Mon Jun 21, 2010, 10:40 PM – 12:15 AM; Tue Jun 22, 7:52 AM. The Reyes basement, side door, Noblesville.
// Opens off `update` (her 10:15 text: *monday's nearly over. you've got forty minutes of it.*).
// HOUSE: Linda on nights; Andrés out. The boys are away; nobody under eighteen is in, near or mentioned. Hannah 18, Wes 19.
// TOLD AT THE DOOR FIRST, before anything: Saturday, Speedway, the third time (~48 h; before her night). She receives it; no grade.
// c2 VARIANT (ONE if-chain, marked): her one line about his new wallpaper, keyed to f.s5Wallpaper (hamilton | hole | porch | default).
// c7 s5e04c7_chicago (more | both | august) -> s5e4Chicago; s5HannahChicagoQ. ONE question; the narration marks the second, put down.
// The sex: forty minutes of a Monday; tired, direct, kind; six words; condom (his wallet); nothing new, which is the point.
// She sleeps ninety seconds against him and wakes annoyed. m7 s5e04m7_number (his | hers | short), Tue 7:52 AM.
// E3 READS: §1.5 #14 none (her Chicago question is new on every road). §1.5 #15: canon m9 = counted (Jun 8 he sent her own word back);
//   on m7 'short' ("short. counted.") her reply notes it is the second time (one if-block).
// Flags: s5HannahNight3 (boolean; s5HannahNights already exists on the canon save: validate_ep.js FLAG COLLISION; E3 convention),
//   s5HannahToldPiper3, s5HannahChicagoQ, s5e4Chicago. fx: hannah.bond +1 (23 -> 24; cap 25).
// SPENT, not reused: "Where were you just now?"; "Okay." as her initialing word; the Buick; the pulse; logged; verified at the scene.
// NEVER: romance register; a second question; Caroline's name; Piper's name; Immy (Saturday has not happened); a minor on the page.
PART('one_question', {
  title: "One Question",
  location: "Noblesville · the Reyes house, the basement",
  time: 'Mon Jun 21, 2010 · 10:40 PM',
  pov: 'wes',
  heat: 4,
  blocks: [
    { t: 'p', text: "The side door was off the latch. Her mother was on nights and her father was out, and the Camry stood alone in the drive. He took his boots off on the step inside and went down in his socks as far as the bottom stair, and stopped there, with the carpet in front of him." },
    { t: 'p', text: "Hannah was on the sound end of the sectional with a cushion under her head and one arm over her eyes. She had come off a twelve at seven. Half the tubes were on." },
    { t: 'p', text: "“Saturday,” he said from the stair. “Speedway. That’s the third time.”" },
    { t: 'p', text: "The arm did not move. “Saturday to Monday. Forty-eight and change.” She was not grading it. She was reading it back, as you read back an order to be sure of the dose. “That’s three. You can come off the stair.”" },
    { t: 'set', fx: { flag: { s5HannahToldPiper3: true } } },
    { t: 'p', text: "He came off the stair. She moved her feet and he sat where they had been, and she put them back in his lap. Then she held out her hand without uncovering her eyes." },
    { t: 'p', text: "“It’s the twenty-first. Every man on my shift had the new thing by supper and wouldn’t shut up about it. Show me yours.”" },
    { t: 'p', text: "He gave her the phone. She took the arm down and squinted at it, pushed the button, and looked at what came up." },
    // c2 VARIANT (s5Wallpaper): her one line about the wallpaper. One paragraph per value.
    { t: 'if', cond: "f.s5Wallpaper === 'hamilton'", then: [
      { t: 'p', text: "“That’s your watch,” Hannah said. “You’ve got the watch on your arm, and now you’ve got a picture of the watch in your pocket. In case of what?” She handed it back. “No, I like it. It’s redundant. Redundant’s how you keep people alive.”" }
    ], else: [
      { t: 'if', cond: "f.s5Wallpaper === 'hole'", then: [
        { t: 'p', text: "“It’s a hole,” Hannah said." },
        { t: 'p', text: "“It’s the site.”" },
        { t: 'p', text: "“It’s a hole in good light.” She turned the phone sideways and back. “You get a whole telephone to put anything on, and you put work. Okay. I’d have put the rig.”" }
      ], else: [
        { t: 'if', cond: "f.s5Wallpaper === 'porch'", then: [
          { t: 'p', text: "“I’ve heard that porch,” Hannah said. “It was louder.” She looked at it a second longer, at the steps and the door and nobody on either, and handed it back without telling him what she thought of that. He was fairly sure she thought something." }
        ], else: [
          { t: 'p', text: "“It’s raindrops,” Hannah said." },
          { t: 'p', text: "“It came like that.”" },
          { t: 'p', text: "“You had all night and a new thing, and you left it how it came.” She handed it back. “That’s the most *you* thing I’ve seen all week, and I didn’t even have to try.”" }
        ] }
      ] }
    ] },
    { t: 'p', text: "She lay looking at the ceiling tile. He had her feet. He put his thumbs into the arch of the left one, and she let out a breath." },
    { t: 'p', text: "“I’m going to ask you one thing about Chicago,” she said. “One. I’ve had a week to pick it.”" },
    { t: 'p', text: "“Go ahead.”" },
    { t: 'p', text: "“When you came back. Did you come back with more or less?”" },
    { t: 'choice', id: 's5e04c7_chicago', style: 'dialogue', prompt: "*She had not asked who, or what happened, or how it was. She had asked for a weight.*", options: [
      { tag: 'Truth', text: "“More.”",
        fx: { stat: { 'hannah.bond': 1 }, flag: { s5e4Chicago: 'more', s5HannahChicagoQ: true }, log: "Mon Jun 21. Hannah asked one question about Chicago: did I come back with more or less. I said more. She did not ask a second." },
        blocks: [
          { t: 'p', text: "“More,” Wes said." },
          { t: 'p', text: "She nodded at the ceiling. “Thought so. You’re carrying it like more. It’s in your shoulders.” She flexed her foot in his hand. “More’s heavier. Lift with your legs.”" }
        ] },
      { tag: 'Truth', text: "“Both.”",
        fx: { stat: { 'hannah.bond': 1 }, flag: { s5e4Chicago: 'both', s5HannahChicagoQ: true }, log: "Mon Jun 21. Hannah asked one question about Chicago: did I come back with more or less. I said both. She did not ask a second." },
        blocks: [
          { t: 'p', text: "“Both,” Wes said." },
          { t: 'p', text: "She turned her head on the cushion and looked at him, to see if it was a dodge. It was not one, and she saw that. “Both’s real. People pick one because it’s a neater thing to say.” She turned her head back. “Both, then. That’s a harder chart to keep. Keep it anyway.”" }
        ] },
      { tag: 'Her own line', text: "“Ask me in August.”",
        fx: { stat: { 'hannah.bond': 1 }, flag: { s5e4Chicago: 'august', s5HannahChicagoQ: true }, log: "Mon Jun 21. Hannah asked one question about Chicago. I gave her own line back: ask me in August. She allowed it once. She did not ask a second." },
        blocks: [
          { t: 'p', text: "“Ask me in August,” Wes said." },
          { t: 'p', text: "There was a silence. Then her foot kicked him, not hard, in the stomach. “That’s mine. You took that off my card.” She was nearly smiling at the ceiling. “Fine. You get it once. Don’t try it again, I built it and I know where it gives. August, then. I’ll have my question and you’ll have yours, and somebody’s going to have to go first.”" }
        ] }
    ] },
    { t: 'p', text: "He saw the second question arrive. It came up into her face quite plainly, and stayed there for the length of a breath, and she looked at it and put it down again. She had said one. She was a person who counted what she said." },
    { t: 'p', text: "“That’s Chicago.” She sat up, and pulled the gray shirt off over her head, and dropped it on the floor. “I’ve got about forty minutes before I’m no good to anybody. On top of me. Slow. Stay.”" },
    { t: 'p', text: "It was six words. There was no more ceremony to it than that, and none was wanted. He undressed, and she got out of the uniform trousers lying down, and lifted her hips for him to take the rest. He got the condom out of his wallet and put it on kneeling between her knees, and she watched him do it with her hands behind her head." },
    { t: 'p', text: "He lay down on her. She drew her knees up and took him in with one long push of her heels, and shut her eyes, and said “*Yes.* That,” to nobody." },
    { t: 'p', text: "He went slowly. It was what she had asked for, and it was all he had, after ten hours of steel. He moved in her deep and unhurried with his weight on his forearms and his face against her neck, where her hair was still damp from the shower and smelled of the green soap they kept at the station. She was warm and slick and easy round him. Her hands came down and settled flat on his back and stayed there. Nothing was tried. It was the plainest thing they did, on a couch that had lost a leg to it in December, and they knew every inch of how it went. He had not understood until this summer that there was a luxury in that." },
    { t: 'p', text: "“Little more,” she said, some time in. “There. Don’t speed up.”" },
    { t: 'p', text: "He did not speed up. She worked a hand down between them and touched herself, in no hurry either, and he felt it gather in her by degrees, in her thighs first and then deep where she held him. She came with a long shaking breath and her mouth open against his shoulder, loudly at the end, since there was nobody home. Her nails went into his back. He followed her in a few strokes, pressed all the way into her, and stayed." },
    { t: 'p', text: "He dealt with the condom and lay back down, and she turned in against his side with her head under his chin and one leg across him. Then she was asleep. It happened between two breaths, like a monitor going to standby. Her whole weight came onto him. He lay very still under the humming tubes with her hair in his mouth, and watched the clock on the cable box, because he knew she would ask." },
    { t: 'p', text: "She woke with a jerk. “How long?”" },
    { t: 'p', text: "“Ninety seconds.”" },
    { t: 'p', text: "“*Ninety*—” She pushed up on her elbow and glared at him, creased down one cheek, outraged. “I don’t do that. I’ve stayed awake through a four-hour extrication. That doesn’t go in anything. That was not charted.”" },
    { t: 'p', text: "“I didn’t see a thing.”" },
    { t: 'p', text: "“Good witness.” She dropped her head back on his chest. “Go home in ten minutes. I mean it. If I do it again you’ll still be here when my dad gets in.”" },
    { t: 'set', fx: { flag: { s5HannahNight3: true } } },
    { t: 'card', kind: 'time', text: "TUESDAY · 7:52 AM · the site" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "tuesday. i was unconscious for part of it so i need yours in writing. number.", time: 'Tue 7:52 AM' }
    ] },
    { t: 'choice', id: 's5e04m7_number', style: 'phone', app: 'sms', thread: 'hannah', time: 'Tue 7:53 AM', prompt: "*He read it kneeling on the mat with the reel on his hip.*", options: [
      { tag: 'His', text: "one. and ninety seconds.", sms: "one. and ninety seconds.", time: 'Tue 7:53 AM',
        fx: { flag: { s5e4Number: 'his' }, log: "Tue Jun 22. Hannah collected Monday's number. I sent mine, and the ninety seconds." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "the ninety seconds is struck from the record. the one stands. nights till july now. keep your hands taped.", time: 'Tue 7:55 AM' }
          ] }
        ] },
      { tag: 'Hers first', text: "yours first.", sms: "yours first.", time: 'Tue 7:53 AM',
        fx: { flag: { s5e4Number: 'hers' }, log: "Tue Jun 22. Hannah collected Monday's number. I asked for hers first." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "one, and a nap i'm not discussing. yours is one, i was there for that part. nights till july now. keep your hands taped.", time: 'Tue 7:55 AM' }
          ] }
        ] },
      { tag: 'Short', text: "short. counted.", sms: "short. counted.", time: 'Tue 7:53 AM',
        fx: { flag: { s5e4Number: 'short' }, log: "Tue Jun 22. Hannah collected Monday's number. I sent: short. counted." },
        blocks: [
          { t: 'if', cond: "f.s5e3Number === 'counted'", then: [
            { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
              { from: 'hannah', text: "short isn't a number. and that's twice you've sent me my own word. short was the order, though, so i'll take it. nights till july now. keep your hands taped.", time: 'Tue 7:55 AM' }
            ] }
          ], else: [
            { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
              { from: 'hannah', text: "short isn't a number. short was the order, though, so i'll take it. nights till july now. keep your hands taped.", time: 'Tue 7:55 AM' }
            ] }
          ] }
        ] }
    ] },
    { t: 'p', text: "He looked at his hands, which were taped, and put the phone away, and pulled a tail of wire off the reel." }
  ],
  next: 'donovan'
});
