// S3E02 dusk_porch — "Dusk" ★ (fork of place: the rail / the block / the 4N lounge, all inside this scene).
// S3 caps: romance 30, others 20, wes.want -12..+12. sully.bond +1 and teo.bond +1 on e2c8 'word' or 'hand' only, each clamped at 20 (14 -> 15, 7 -> 8).
// Flags: tackToward (e2m5_tack), initWatched (e2c7_dusk ★), saidBrother (e2c8_brothers).
// Wes is outside on every road. Rows of shapes and candles; the song is in Latin on the stay road only; no title, words or object but a small pin.
// Tack: "That one walks toward, too." verbatim; never called his Big. Sully: "It's a lot of standing." verbatim on every road. Nobody pities him. Brick is inside, unseen.
PART('dusk_porch', {
  title: "Dusk",
  location: "The Lambda Nu walk and porch, North Jordan Avenue",
  time: 'Sat Jan 16, 2010 · 4:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "There was nothing new to shovel. There was what the week had left: a gray crust along the edges, salt gone to slush and slush gone back to ice, a rind of old snow on the bottom step that somebody had stood on all week and nobody had cleared. He had shovel twenty-two, and a bag of rock salt, and the ice chisel off the porch, a flat blade on an ash handle that was older than the house’s mortgage." },
    { t: 'p', text: "He did the walk end to end. He did the steps. Then he went back to the one square, four from the curb, and did that again with the chisel, on his knees, in short strokes, until the blade rang on concrete and there was nothing left on it but concrete. He salted it. He stood up and looked at it, a gray square of nothing among the others, for a moment longer than a square needs. Then he put the chisel back." },
    { t: 'p', text: "At five they began to come." },
    { t: 'p', text: "They came by twos, up Jordan from the lot and down it from the bus stop, in overcoats with ties under them, the good ties, the ones mothers had bought. Some of them were carrying things under cloths. They nodded to him going by. Dell Fairbanks nodded twice, which from Dell was a remark." },
    { t: 'p', text: "Colin was on the top step in the one good suit, the charcoal, with his hands in its pockets and his breath going up. He looked down at the walk, the length of it, and then at Wes at the foot of it with the shovel." },
    { t: 'p', text: "“Walk’s good,” he said. “Thank you. That’s all we need from you today, and I dislike the sentence.”" },
    { t: 'p', text: "“It’s a fair sentence.”" },
    { t: 'p', text: "“It’s an accurate one. Those aren’t the same, and I’m aware of it.”" },
    { t: 'p', text: "“Accurate will do for January.”" },
    { t: 'p', text: "He went in. Through the storm door, for a second, there was the smell of the hall, wax and radiator and something else under them, sweet, warm, like a church on a weekday." },
    { t: 'p', text: "Tack came last. He came up the walk from the bunker side in a dark suit that fit him across the shoulders like it had been issued, with a tie knotted hard and small, and the UK cap in his hand for once instead of on his head." },
    { t: 'p', text: "He stopped at the rail. He looked at the walk, and at the square, and at Wes." },
    { t: 'p', text: "“Saw you lose last night.”" },
    { t: 'p', text: "“Seven times.”" },
    { t: 'p', text: "“Saw your face while you done it.” He had a seed going. He split it, and turned his head, and spat the hull downwind over the rail into the yews." },
    { t: 'p', text: "“That one walks toward, too.”" },
    { t: 'choice', id: 'e2m5_tack', style: 'dialogue', prompt: "*Tack, at the rail, in a suit, with his cap in his hand.*", options: [
      { tag: 'Plain', text: "“She won.”",
        fx: { flag: { tackToward: 'won' } },
        blocks: [
          { t: 'p', text: "“She won.”" },
          { t: 'p', text: "“That’s what I said.”" },
          { t: 'p', text: "He put the cap on the newel post, crown down, like a man setting a hat on a pew, and went up the steps." }
        ] },
      { tag: 'Watch', text: "“Watch check.”",
        fx: { flag: { tackToward: 'watch' } },
        blocks: [
          { t: 'p', text: "“Watch check,” Wes said." },
          { t: 'p', text: "Tack looked at him a moment. Then he turned his own left wrist out of the suit cuff and looked at it. “On,” he said. “Mine too. Go on and sit.”" },
          { t: 'p', text: "He went up the steps." }
        ] },
      { tag: 'Quiet', text: "Say nothing.",
        fx: { flag: { tackToward: 'nothing' } },
        blocks: [
          { t: 'p', text: "Wes said nothing. Tack nodded, as if that had been the right answer and he had been waiting to see whether Wes knew it, and went up the steps." }
        ] }
    ] },
    { t: 'p', text: "The storm door opened once more, from inside, and Herman B was put out onto the porch in his bow tie by a hand Wes did not see. The dog stood on the boards and looked back at the door as it shut on him, wounded, a member of the household with a function to attend. Then he came down the steps and leaned on Wes’s shin." },
    { t: 'p', text: "The door shut. The porch light went off from inside." },
    { t: 'p', text: "The street went on being a street. The sky over the houses was going from gray to the deep blue that only comes for about ten minutes and that nobody ever stops for." },
    { t: 'p', text: "One by one the front windows of the house went from electric to candle." },
    { t: 'p', text: "It went from the left. The bay in the front room went first, all at once, as if the switch had been thrown on a whole wall; then a gold, low and uneven, came up in it, a point at a time. Then the dining room. Then the window over the door, where the stair was. The house had been yellow, and now it was the other kind of yellow, the kind that moves." },
    { t: 'choice', id: 'e2c7_dusk', style: 'action', prompt: "*The windows have gone to candles. The walk is done.*", options: [
      { tag: 'Loyalty', text: "Stay.",
        fx: { flag: { initWatched: 'stayed' }, log: "You stayed. The house sang." },
        blocks: [
          { t: 'p', text: "He leaned the shovel on the post and sat on the rail, at the far end, by the bunker steps, where Tack sat. Herman B came and lay along the boards with his chin across Wes’s boot, the tie gone round under one ear." },
          { t: 'p', text: "The street went blue, and then darker blue. Lights came on along Jordan at the houses that were having an ordinary Saturday. Somebody at Kappa Rho drew a curtain." },
          { t: 'p', text: "Through the glass of the bay there were shapes. He could not see faces. He could see that they were men, and that they were standing, and that they stood in rows, two rows and then three, with the candles low in front of them so that the light came up from underneath. Now and then one shape moved and the rest did not. That was all there was. He did not lean to see more of it, and there was no more of it to see." },
          { t: 'p', text: "Then the house sang." },
          { t: 'p', text: "It came through the windows and the door and, it seemed to him, the boards under him. Men’s voices, thirty of them, not good, not trained, in Latin, to a tune a hymn would have had, slow and low and certain where it was going. He was not supposed to hear it, and he heard all of it. He did not try to make out the words." },
          { t: 'p', text: "He knew two of the voices. One was flat, and held its flat note all the way through as though it had been ordered to. The other was a tenor that had not expected to be a tenor and was getting through it with dignity." },
          { t: 'p', text: "At the second verse the dog’s ears went up. He lifted his head off Wes’s boot and looked at the door with his whole face, and his tail went once on the boards, and then he lay down again, satisfied, as if it were a sound he had been hearing through that door for years and was glad to have back." },
          { t: 'p', text: "Wes sat on the rail with his hands between his knees. The song came to its end on a long note and stopped, and after it there was a quiet that was a part of it. He sat in that too." }
        ] },
      { tag: 'Loyalty', text: "Walk the block.",
        fx: { flag: { initWatched: 'walked' }, log: "You walked the block." },
        blocks: [
          { t: 'p', text: "He leaned the shovel against the rail and went down the walk, over the clean square, and turned up Jordan. He did not call the dog. The dog came anyway and fell in at his heel in his tie, as if this had always been the arrangement." },
          { t: 'p', text: "He walked slowly. There was no reason to walk fast. Zeta’s porch was dark and empty. He did not look at it longer than that." },
          { t: 'p', text: "The Tudor had its curtains drawn, every window, cream against the glass. But there was somebody on its front step, in a parka with the hood up, with a cigarette: a small orange point going bright and dull." },
          { t: 'p', text: "Kasia watched him come up the sidewalk with a dog in a bow tie. She looked past him, down the street, at the dark house with the moving gold in its windows. Then she looked back at him." },
          { t: 'p', text: "“They kick you out for the good part?”" },
          { t: 'p', text: "“Something like that.”" },
          { t: 'p', text: "She drew on the cigarette and let it go up into the blue." },
          { t: 'p', text: "“Mine do it with a staircase,” she said." },
          { t: 'p', text: "He did not know what that meant and she did not tell him. She gave him two fingers off the eyebrow, as she had last night, and he gave them back, and Herman B, who had never been saluted, sat down on the sidewalk to see what would happen next. Nothing happened next. She went back to her cigarette, and he went on to the corner." },
          { t: 'p', text: "At the corner he stood under the streetlight for a minute while it buzzed and decided to come on. Then he turned round and walked back down the other side, past the bus stop, past a house where somebody was frying onions with the window open, with the dog at his heel." },
          { t: 'p', text: "He was two doors short of the walk when he heard it: men’s voices coming through glass, a lot of them, holding the last line of something and letting it go. He stopped on the sidewalk. He heard the last of it, and then the quiet after, which went on longer than the line had." },
          { t: 'p', text: "Then he went up to the rail and sat down on it, and the dog lay on his boot." }
        ] },
      { tag: 'Loyalty', text: "Go back to Briscoe.",
        fx: { flag: { initWatched: 'left' }, log: "You went back to Briscoe. They found you." },
        blocks: [
          { t: 'p', text: "He took the shovel round the side of the house to the bunker door, where Drew had nailed the shovel board for the week, and hung twenty-two on its nail. There was a clipboard on a string under the board. He initialed the sheet, *W.K., 5:40, 22 in,* and squared the clipboard against the wall." },
          { t: 'p', text: "Herman B had followed him round. Wes bent and put the tie straight. “Stay,” he said. “Porch.” The dog went back round the corner to the porch, without enthusiasm, but went." },
          { t: 'p', text: "He walked back down Jordan with his hands in his coat and did not turn his head. Behind him, he knew without looking, the gold was in all the front windows now. He did not hear the house sing. He was on Tenth Street by then, with the traffic." },
          { t: 'p', text: "Four North at six on a Saturday was nobody’s idea of anything. Naveen was on the lounge couch with the MacBook on his stomach. Somebody had a game on the big set with the sound off, so that the room was lit green and the only noise was Lincoln’s rice cooker clicking over to WARM, like a man clearing his throat." },
          { t: 'p', text: "“Kincaid,” Lincoln said. He had a legal pad. “Teo tells me that last night there was an exchange.”" },
          { t: 'p', text: "“There was.”" },
          { t: 'p', text: "“I have looked it up. The internet is divided.” He made a note. “I will need to know more.”" },
          { t: 'p', text: "Wes sat in the chair by the window with his coat still on and watched men in helmets move in silence. It was a quarter past six. Across Tenth Street and up Jordan the windows were gold, and here they were green, and he found that he did not mind which he was looking at, very much. He minded a little. A little was fair." },
          { t: 'p', text: "At ten to seven the stair door banged open at the end of the hall, hard, the way it banged when somebody came up four flights at a run." },
          { t: 'p', text: "Sully and Teo came into the lounge in their ties, with their coats open and their faces red from the cold and the stairs, and stopped in the door." },
          { t: 'p', text: "“We went to the porch first,” Sully said, out of breath. “The dog was there. The dog said you’d left.”" }
        ] }
    ] },
    { t: 'if', cond: "f.initWatched !== 'left'", then: [
      { t: 'p', text: "At twenty to seven the door was thrown open from inside, all at once, and the porch was full of light and noise, the electric kind again, and men in ties spilling out of it laughing and shaking hands and hitting one another on the back in the cold like a team off a bus. Herman B was on his feet and barking at all of them, delighted, as if they had been gone a year." },
      { t: 'p', text: "Sully and Teo came out of it together and down the steps to the rail." }
    ] },
    { t: 'p', text: "Each of them had a pin on his shirt, on the pocket over the heart, small, worn where a hand could find it, and both their hands kept finding it. Teo had already logged his. Wes could see the line on the clipboard under his arm: *Pin, 1 — HELD 1/16.* He had not left a column for RETURNED. He was not going to need one." },
    { t: 'p', text: "Sully was gray. He was gray all over with tiredness, under the eyes and in the lips, a man who had not sat down since some time on Wednesday, and he was lit from inside like the windows had been. Nineteen days." },
    { t: 'p', text: "“It’s a lot of standing,” Sully said." },
    { t: 'p', text: "“And reading,” Teo said. “So much reading.”" },
    { t: 'p', text: "“I can’t tell you anything, Carmel. I want that understood before you ask.” Sully put two fingers on the pin. “I can tell you I didn’t fall over.”" },
    { t: 'choice', id: 'e2c8_brothers', style: 'dialogue', prompt: "*Sully and Teo, with pins on their shirts. Nineteen days.*", options: [
      { tag: 'Loyalty', text: "“Brother.”",
        fx: { flag: { saidBrother: 'word' }, log: "“Brother.” To each of them, by name." },
        blocks: [
          { t: 'if', cond: "(s['sully.bond'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'sully.bond': 1 } } } ] },
          { t: 'if', cond: "(s['teo.bond'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'teo.bond': 1 } } } ] },
          { t: 'p', text: "He said it to each of them, once, by name. “Teo. Brother.” Teo’s chin went up an inch, which was a lot of chin for Teo. “Sully. Brother.”" },
          { t: 'p', text: "Sully looked down at the pin on his own shirt, and then up at Wes." },
          { t: 'p', text: "“You say it better than they did,” he said. “They had to read it.” Then, quickly, before anybody could make anything of that: “You’re next. I counted the chairs. There’s one they didn’t put away.”" }
        ] },
      { tag: 'Joke', text: "A joke.",
        fx: { flag: { saidBrother: 'joke' }, log: "A pin or a punch card. Sully laughed." },
        blocks: [
          { t: 'p', text: "“So what do I get,” Wes said, “a pin or a punch card?”" },
          { t: 'p', text: "“It’s dues,” Teo said. “It’s mostly dues.”" },
          { t: 'p', text: "Sully laughed. It was a real one, from the bottom, the first one Wes had heard out of him since December, and it went on longer than the joke deserved and turned into a cough and came back as a laugh again. He leaned on Teo to finish it." },
          { t: 'p', text: "“He’s gonna be unbearable,” Sully said, wiping his eyes, “when it’s him.”" }
        ] },
      { tag: 'Loyalty', text: "Nothing. A hand.",
        fx: { flag: { saidBrother: 'hand' }, log: "A hand. “Nineteen.”" },
        blocks: [
          { t: 'if', cond: "(s['sully.bond'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'sully.bond': 1 } } } ] },
          { t: 'if', cond: "(s['teo.bond'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'teo.bond': 1 } } } ] },
          { t: 'p', text: "He put out his right hand, the one with the sunk knuckle." },
          { t: 'p', text: "Teo shook it like a contract, twice, firmly, and let go, and wrote nothing down." },
          { t: 'p', text: "Sully took it and did not let go right away. He stood there holding it, in his tie, with his other hand on the pin." },
          { t: 'p', text: "“Nineteen,” he said. He did not say it as a number." }
        ] }
    ] },
    { t: 'if', cond: "f.initWatched !== 'left'", then: [
      { t: 'p', text: "Colin was in the doorway behind them with his tie loosened and the light on his back." },
      { t: 'p', text: "“There’s a dinner,” he said. “It’s a great deal of sitting. Kincaid—”" },
      { t: 'p', text: "He stopped, because the sentence had no good end, and he was a man who did not start sentences he could not finish and had started this one anyway." },
      { t: 'p', text: "From inside the hall, behind him, flat, Tack’s voice finished it for him." },
      { t: 'p', text: "“Bunker’s got a door of its own. Kickoff’s quarter past eight.”" }
    ], else: [
      { t: 'p', text: "“We have to go back,” Teo said. “There’s a dinner.” He consulted the clipboard. “Colin said to tell you. He said, ‘There’s a dinner. It’s a great deal of sitting. Kincaid—’ and then he stopped.” Teo showed Wes the line. It ended in a dash. “He didn’t have an end for it.”" },
      { t: 'p', text: "“Tack had one,” Sully said." },
      { t: 'p', text: "Teo read it off the sheet in his own voice, which made it stranger and better. “‘Bunker’s got a door of its own. Kickoff’s quarter past eight.’”" }
    ] },
    { t: 'p', text: "Wes looked at his watch. It was on." }
  ],
  next: 'bunker_colts'
});
