// S5E04 main_street — "Main Street" — TIER-1 (Wes/Caroline) — [S]. Mon Jul 5, 2010, 7:40-10:20 AM EDT; then 9:10 PM. The kitchen; Main Street, Carmel
// (EXTERIOR, Wes absent, <=250 words); the driveway; then the drawer and the back step (Monday night <=300 words).
// Caroline EXTERIOR ONLY. Nora EXTERIOR ONLY (the frame means nothing; never stated). Ellen EXTERIOR ONLY.
// Q8 (DECISIONS, audit-run; FIXED, not a choice): in the driveway, after the Saab has gone and the others have gone in, Ellen asks ONE question:
//   "How long?" He answers truthfully and specifically: since the fire escape at the Zeta house, the night they moved him in (Wed Aug 26, 2009;
//   s1e01: she came out at ten forty-six, sitting on the wax jacket, shoes off; two hours). Ellen does not know what the fire escape is and does not
//   ask; she says nothing more of substance ("Bring the chairs in off the lawn."). Not the telephone, not the bill; no feeling named.
// c13 s5e04c13_mail (drop | walk | point): on every option she thanks him and goes herself, on foot: "It is a thing I post." trust +1 on the third only
//   (choice index; §0.1 "he lets her post it"). He does not see what it is; does not ask (rule four reaches a mailbox).
// E3 READ (§1.5 #5; REAL save: s5e3Building = her): one interior clause keyed on s5e3Building (look | her), ONE if-block.
// [S] PLANT 2 of 2: the card into the blue box outside a shut bank, picture side in; Nora's single D40 frame (s5PostcardFrame). Never explained.
// The pie (seam: speaker, two on the sill, one spoken for; line_cooks, Wes said he would tell his mother): Ellen's box and kitchen string,
//   "For the young man who asked. Nobody north of Kokomo has had a proper one." (s5PieForReid).
// The driveway: Jim "Miss Whitlock."; Teddy as opposing counsel, his form of address by c10 (s5e4Teddy audit | name | witness: one if-block);
//   Ellen's brief hug; Nora's two fingers off the camera; Connor's half-smile. WES AND CAROLINE DO NOT TOUCH (hugs stay 3; touches stay 32).
//   c14 s5e04c14_driveway (weeks | belt | thanks). Her last word "Wes." The Saab takes the cul-de-sac the right way round.
// Monday night: the phone out of the drawer (in it since Saturday noon, by his own hand); Doug's Watkins Glen (V: Power won from pole), Immy's
//   all-caps Regatta (V: the hometown boat won), Dani's ten-cent Fourth text (E3 READ §1.5 #20, keyed on s5DaniParade; REAL save: photo -> she asks for another picture; pictures are a quarter).
//   m13 s5e04m13_dime (dime | pie (dani.bond +1) | k). He answers Doug in one line. Nobody tonight. The step is empty; he sits on it.
// SPENT (not used): "Tower."; "Make it worth a dime, Carmel."; "Drive carefully. Wear the hat."; "The family's asked for privacy".
// NEVER: Wes seeing the card's face or address; Nora understanding the frame; Caroline explaining; a hug or kiss; Ellen saying more than her one
//   question; the tie (its two beats are hamilton_county's and the roof's); a partner tonight.
// Flags: s5PostcardFrame [S], s5PieForReid, s5e4Mail, s5e4Driveway, s5DaniFourth (new; m13 record, zero-hit checked). Her "Wes": 1 (driveway).
PART('main_street', {
  title: "Main Street",
  location: "Carmel · the kitchen, Main Street, the driveway",
  time: 'Mon Jul 5, 2010 · 7:40 AM EDT',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "The lawn still smelled of last night: sulfur and wet grass and the paper ends of things in the gutter. In the kitchen the coffee was made. His mother was at the sink in her robe with a cup she was not drinking from, and Caroline was at the table, dressed for the road, the cardigan over the back of the chair and the pearls on, with a cup of her own that she was. She had been down before anyone in the house but his mother. He could tell by the cups." },
    { t: 'p', text: "“Good morning,” said Caroline." },
    { t: 'p', text: "“Morning.”" },
    { t: 'p', text: "She had something in her left hand, flat on the table under her palm, about the size of a postcard. The picture side was down. She did not move it and did not hide it, and he did not look at it longer than he would have looked at a napkin." },
    { t: 'p', text: "Nora came through at a quarter to eight with the D40 on its strap and a piece of toast in her mouth. She took the toast out to say, “Merriman’s. Eight to ten. Everybody in the county’s got a roll from last night,” and put it back, and went out the front." },
    { t: 'p', text: "Caroline finished her coffee. She stood, and carried the cup to the sink, and his mother took it from her without a word, which was a thing his mother did not do for guests on the third day." },
    { t: 'p', text: "“Where,” said Caroline, “does one post a thing, in this town?”" },
    { t: 'choice', id: 's5e04c13_mail', style: 'dialogue', prompt: "*“Where does one post a thing, in this town?”*", options: [
      { tag: 'Offer', text: "“Give it here. I’ll drop it in the box on my way.”",
        fx: { flag: { s5e4Mail: 'drop' }, log: "Mon Jul 5, the kitchen. She had something to mail. I offered to drop it in the box for her. She went herself." },
        blocks: [
          { t: 'p', text: "“Give it here,” he said. “I’ll drop it in the box.”" },
          { t: 'p', text: "“Thank you.” Her hand did not move on the table. “No. It is a thing I post.”" },
          { t: 'p', text: "“Main Street. Left at the end, then straight. There’s a blue box outside the bank.”" }
        ] },
      { tag: 'Walk', text: "“I’ll walk you down.”",
        fx: { flag: { s5e4Mail: 'walk' }, log: "Mon Jul 5, the kitchen. She had something to mail. I offered to walk her to the box. She went herself." },
        blocks: [
          { t: 'p', text: "“I’ll walk you down,” he said. “It’s a mile.”" },
          { t: 'p', text: "“Thank you. That is kind, and I should like it on another day.” She picked the card up off the table, picture side in, against her palm. “It is a thing I post.”" },
          { t: 'p', text: "“Main Street. Left at the end, then straight. There’s a blue box outside the bank.”" }
        ] },
      { tag: 'Point', text: "“Main Street. Left at the end, then straight. Blue box outside the bank.”",
        fx: { stat: { 'caroline.trust': 1 }, flag: { s5e4Mail: 'point' }, log: "Mon Jul 5, the kitchen. She had something to mail. I told her where the box was and let her go." },
        blocks: [
          { t: 'p', text: "“Main Street,” he said. “Left at the end of ours, then straight. There’s a blue box outside the bank. It’s a mile.”" },
          { t: 'p', text: "She looked at him a moment, as if he had handed her something she had not asked for and had wanted." },
          { t: 'p', text: "“Thank you,” said Caroline. “It is a thing I post.”" }
        ] }
    ] },
    { t: 'p', text: "She went out the front door with the card held flat against her side, in a blue shirt with the sleeves turned back, and down the walk, and left at the end of the street without looking back at the house, because she knew the way now." },
    // E3 READ (§1.5 #5): s5e3Building (real save: her).
    { t: 'if', cond: "f.s5e3Building === 'her'", then: [
      { t: 'p', text: "On West 18th Street, in June, she had gone at half her speed past a front door she never turned her head to, and he had looked at her and not at the building. He looked at her now, as far as the corner, and then the corner had her." }
    ], else: [
      { t: 'p', text: "On West 18th Street, in June, she had slowed at a green door, and he had looked where she looked, once, at a window with a plant in it, and learned nothing he could use. He did not look where she was going now. He looked at the corner after she had gone round it." }
    ] },
    { t: 'p', text: "He did not know what it was. There was a rule about that, and it had turned out to reach a street in Chicago, and now a mailbox in Hamilton County. Behind him his mother rinsed the two cups and set them upside down on the rack." },
    { t: 'card', kind: 'time', text: "MAIN STREET · 8:05 AM" },
    { t: 'p', text: "Main Street was shut for the holiday. The bank on the corner had its blinds down and a paper sign in the door. The flags were still up on the lampposts." },
    { t: 'p', text: "The blue box stood on the curb outside the bank. A girl in a blue shirt came up the sidewalk to it at a walk, not hurrying, with a card in her hand. She stopped. She turned the card over and read the side with the writing on it, once, all the way down. Then she opened the slot and let it go." },
    { t: 'p', text: "She kept her hand on the lid for a second after." },
    { t: 'p', text: "Across the street, outside Merriman’s, Nora Kincaid had two coffees in a cardboard tray for Dale and the studio key in her teeth. She set the tray on a newspaper box. The D40 was up before she had decided anything about it." },
    { t: 'p', text: "One frame. The shutter made its small sound." },
    { t: 'p', text: "She looked at the screen. A girl at a mailbox, outside a shut bank, on a Monday. Nora looked at it for about as long as she looked at anything, and did not delete it, and took the key out of her teeth. When she looked up again the sidewalk across the way was empty, and she went in." },
    { t: 'set', fx: { flag: { s5PostcardFrame: true } } },
    { t: 'card', kind: 'time', text: "10:10 AM" },
    { t: 'p', text: "His mother had boxed the second pie. It sat on the counter in a white bakery box she had been keeping since Easter for exactly nothing, tied across both ways with kitchen string, the ends of the bow cut on the slant." },
    { t: 'p', text: "She held it out to Caroline in both hands." },
    { t: 'p', text: "“For the young man who asked,” said his mother. “Nobody north of Kokomo has had a proper one.”" },
    { t: 'p', text: "Caroline took it in both hands, level, as she had carried the tin up the walk on Saturday, and looked at the bow and then at his mother." },
    { t: 'p', text: "“I shall deliver it myself, Mrs. Kincaid,” she said, “and report.” She said it the way another person would have said *thank you,* and it was plainly the larger word." },
    { t: 'set', fx: { flag: { s5PieForReid: true } } },
    { t: 'p', text: "The driveway at twenty past ten. Connor’s truck was at the curb behind the Saab, loaded for Columbus. The family stood about on the concrete the way they stood for photographs, in no order." },
    { t: 'p', text: "His father shook her hand. “Miss Whitlock.”" },
    { t: 'p', text: "“Dr. Kincaid. Thank you for the ladder.”" },
    { t: 'p', text: "“Hm,” said his father, and somewhere behind him Teddy made a mark on his own wrist." },
    { t: 'p', text: "Teddy came forward and shook her hand like opposing counsel after a verdict, once, firmly, looking her in the eye." },
    { t: 'if', cond: "f.s5e4Teddy === 'audit'", then: [
      { t: 'p', text: "“Audit Lady.”" }
    ], else: [
      { t: 'if', cond: "f.s5e4Teddy === 'name'", then: [
        { t: 'p', text: "“Caroline.”" }
      ], else: [
        { t: 'p', text: "“Witness.”" }
      ] }
    ] },
    { t: 'p', text: "“Counsel.” She did not let go of his hand at once. “Three of them. From their mothers. In writing.”" },
    { t: 'p', text: "“I *know,*” said Teddy, and went red, and stood back with his hands behind him like a manager who has been told to leave the field." },
    { t: 'p', text: "Connor lifted his mug an inch from the tailgate. That was Connor’s whole goodbye, and she had learned it by Sunday; she lifted the pie box an inch back." },
    { t: 'p', text: "His mother hugged her. It was brief, and it was on purpose, one arm round the shoulders and the other hand flat between the shoulder blades for a count of two, the way she hugged the girls from her senior class on the last day. She let go first. She did not say anything." },
    { t: 'p', text: "Nora was on the porch rail with her heels hooked on the spindles. She had come in from Merriman’s at five past ten and said nothing about it. She lifted two fingers off the side of the camera, and put them back." },
    { t: 'p', text: "Then there was nobody left but him." },
    { t: 'p', text: "They stood a yard apart on his father’s concrete with the car door open between them and did not touch. He had known that they would not. Everyone he was related to was standing within thirty feet. He found that he did not want anything done about it; he wanted to look at her for as long as the door was open, and he did." },
    { t: 'choice', id: 's5e04c14_driveway', style: 'dialogue', prompt: "*The door is open. She is waiting for him to say it.*", options: [
      { tag: 'Plain', text: "“Three weeks.”",
        fx: { flag: { s5e4Driveway: 'weeks' }, log: "Mon Jul 5, the driveway. The last thing I said to her before she drove off was three weeks." },
        blocks: [
          { t: 'p', text: "“Three weeks,” he said." },
          { t: 'p', text: "“That is not a promise,” said Caroline. “That is a measurement. I accept it as one.” She looked at the house behind him, all of it, the porch and the rail and the maple and his sister on the rail. “I shall check it against the planner. In ink.”" }
        ] },
      { tag: 'Play', text: "“Wear the seat belt on the pie.”",
        fx: { flag: { s5e4Driveway: 'belt' }, log: "Mon Jul 5, the driveway. The last thing I told her before she drove off was to put the seat belt on the pie." },
        blocks: [
          { t: 'p', text: "“Wear the seat belt on the pie,” he said." },
          { t: 'p', text: "She looked at him. Then she went round to the passenger side, set the box on the seat, drew the belt across it and clicked it home, and tugged once to see that it held, while his entire family watched from the concrete and Teddy said, “*Yes,*” under his breath." },
          { t: 'p', text: "“It is a passenger,” said Caroline, coming back round. “It has been entrusted.”" }
        ] },
      { tag: 'Truth', text: "“Thank you for coming to my house.”",
        fx: { flag: { s5e4Driveway: 'thanks' }, log: "Mon Jul 5, the driveway. The last thing I said to her before she drove off was thank you for coming to my house." },
        blocks: [
          { t: 'p', text: "“Thank you,” he said, “for coming to my house.”" },
          { t: 'p', text: "It came out plainer than he had meant it to, and it stayed out there on the driveway where everybody could hear it, and he let it." },
          { t: 'p', text: "Caroline looked at him for a long moment, and then at the house, all of it, the porch and the rail and the maple and his sister on the rail, as she had looked at it on Saturday from the end of the walk." },
          { t: 'p', text: "“Thank you for having me in it,” she said." }
        ] }
    ] },
    { t: 'p', text: "She got in. She put her sunglasses on, and the window down, and looked up at him through it." },
    { t: 'p', text: "“Wes.”" },
    { t: 'p', text: "The Saab went down the drive and into the cul-de-sac and took it the right way round, once, past the Hendersons’ and the goal and the Dalys’ flag, and out onto the street and gone. Nobody on the concrete moved until it had. Then his father went in, and the others after him, and Connor’s truck started at the curb." },
    { t: 'p', text: "His mother did not go in. She stood beside him with a dish towel over her shoulder and looked where he was looking, at a stretch of road that did not have anything on it." },
    { t: 'p', text: "“How long?” she said." },
    { t: 'p', text: "She did not say how long what. She had taught English for twenty-four years, and she did not leave a thing out of a sentence by accident." },
    { t: 'p', text: "“Since the fire escape,” he said." },
    { t: 'p', text: "His mother waited, as she waited for a boy to finish a sentence he had started well." },
    { t: 'p', text: "“At the Zeta house. The night you moved me in. There’s a steel stair off the back of it. She’d gone out there at ten forty-six; she told me the time. She was sitting on a wax jacket, in August, with her shoes off. I went out and sat down on the steps, and we talked for two hours.” He kept his eyes on the road. “That’s how long.”" },
    { t: 'p', text: "She had been in Bloomington that day herself, with a clipboard, and had driven home hours before any of it. She did not say so. She did not ask what a fire escape had to do with anything, or what had been said on one. She took the towel off her shoulder and folded it in half, and in half again." },
    { t: 'p', text: "“Bring the chairs in off the lawn,” she said, and went up the walk and in." },
    { t: 'card', kind: 'time', text: "9:10 PM" },
    { t: 'p', text: "He had left the phone in the drawer all afternoon. He had not decided to. At ten past nine he opened the drawer for a dish towel, and it was there where he had put it on Saturday at noon. It had eleven percent left and a great deal on it." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "the glen. power on pole. power leads lap 1. power leads lap 2. this is going to be a very long afternoon for anybody who isn't power", time: 'Sun 1:09 PM' },
      { from: 'Doug', text: "checkers. power. pole to flag. nana lou scored it a 6 for drama. doug out", time: 'Sun 3:31 PM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'IMMY (FOOTNOTES)', items: [
      { from: 'immy', text: "THE TOWN BOAT WON. THIS PROVES NOTHING ABOUT RIVERS.", time: 'Sun 6:47 PM' },
      { from: 'immy', text: "IT PROVES SOMETHING ABOUT MADISON. I'LL ALLOW IT.", time: 'Sun 6:48 PM' }
    ] },
    // E3 READ (§1.5 #20): s5DaniParade (real save: photo; E3: "pictures r a quarter. worth it. showed ronnie").
    { t: 'if', cond: "f.s5DaniParade === 'photo'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
        { from: 'dani', text: "send another picture. ronnie still talks about the bus. ill eat the quarter. happy 4th. the region set half of broadway on fire. not the restaurant. yet", time: 'Sun 10:41 PM' }
      ] }
    ], else: [
      { t: 'if', cond: "f.s5DaniParade === 'later'", then: [
        { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
          { from: 'dani', text: "u still owe me for june. this ones on credit. happy 4th. the region set half of broadway on fire. not the restaurant. yet", time: 'Sun 10:41 PM' }
        ] }
      ], else: [
        { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
          { from: 'dani', text: "u still standin in it? happy 4th. the region set half of broadway on fire. not the restaurant. yet", time: 'Sun 10:41 PM' }
        ] }
      ] }
    ] },
    { t: 'choice', id: 's5e04m13_dime', style: 'phone', app: 'sms', thread: 'Dani (5)', time: '9:14 PM', prompt: "*happy 4th.*", options: [
      { tag: 'A dime', text: "happy 4th. cul-de-sac's still standing. one lawn chair didn't make it.", sms: "happy 4th. cul-de-sac's still standing. one lawn chair didn't make it.", time: 'Mon 9:14 PM',
        fx: { flag: { s5DaniFourth: 'dime' }, log: "Mon Jul 5. Dani's ten-cent Fourth text, a day late. I answered it worth a dime." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
            { from: 'dani', text: "rip lawn chair. worth it", time: 'Mon 9:16 PM' }
          ] }
        ] },
      { tag: 'Pie', text: "Send her a picture of the last slice of pie.", sms: "[photo: the last slice of sugar cream pie, under foil, on a plate]", time: 'Mon 9:14 PM',
        fx: { stat: { 'dani.bond': 1 }, flag: { s5DaniFourth: 'pie' }, log: "Mon Jul 5. Dani's ten-cent Fourth text, a day late. I sent her a picture of the last slice of my mom's pie." },
        blocks: [
          { t: 'if', cond: "f.s5DaniParade === 'photo'", then: [
            { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
              { from: 'dani', text: "ok now im hungry. thats 2 quarters this summer. worth it", time: 'Mon 9:15 PM' }
            ] }
          ], else: [
            { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
              { from: 'dani', text: "ok now im hungry. thats another dime. worth it", time: 'Mon 9:15 PM' }
            ] }
          ] }
        ] },
      { tag: 'k.', text: "k.", sms: "k.", time: 'Mon 9:14 PM',
        fx: { flag: { s5DaniFourth: 'k' }, log: "Mon Jul 5. Dani's ten-cent Fourth text, a day late. I sent her back her own k." },
        blocks: [
          { t: 'p', text: "Nothing came back. She was not going to spend a dime on a period, and he had known she would not." }
        ] }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'wes', text: "lambda was off the air. caught the whole race on a thirty-hour delay. good call", time: 'Mon 9:17 PM' }
    ] },
    { t: 'p', text: "He did not answer Immy. He did not go anywhere. He went out the back with the phone in his shirt pocket and the screen door held so it would not bang." },
    { t: 'p', text: "The step was empty. There was a bottle rocket stick in the grass at the foot of it, and the Hendersons’ sprinkler was ticking along the fence, and it looked the way it had looked every night since May, except that he knew now exactly how much of it she took up. He sat down on his side of it and did not move over." }
  ],
  next: 'frame_thirty_one'
});
