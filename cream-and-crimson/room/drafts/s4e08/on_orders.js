// S4E08 on_orders — "Sugar" — TIER-1 (Group B; Wes/Caroline; Kelsey by absence). The lunch; Whitney; the group.
// The Commons under the clock, Thu Apr 15, 12:15–1:20 PM; Briscoe 4N-12, ~4:30 PM. Wes, Caroline; Whitney; Isaiah.
// LUNCH: she is there FIRST (as always; Tue was the exception), his lunch on a second tray; she watches him cross the whole room; a composed face by the time he sits. Q10 by
// behavior only; her interior never written; THE FACE IS NOT NAMED. THE WITHDRAWN NOTE: "I had a note for you. About something you
// do." / "It's been withdrawn. The desk reserves the right to refile." Quarter-turn. facePlant true (E10 pays it; content never said).
// c11 s4e8c11_orders (make the first joke / let her): both reach the three coined jokes, "for appearances", "on orders from the
// house", "I've been told to enjoy this"; orders.jokes setStat 3. Weight: "the first instruction that house has ever given me that
// I'd have followed anyway" (to the salt). She leaves 12:58. No touch. No "Wes" from her (Kincaid). Sully: 62 (one clause).
// WHITNEY, 1:05 (Q7): waited four tables off until Caroline was through the doors; sits in Caroline's chair. SAVE NOTE: on the canon
// save (e2m2_whitney = "Kincaid. Apparently.") she never said "Wes. See, that's so much friendlier." in the aisle; she has run
// "Kincaid. Apparently." ever since. So the line is said here for the FIRST time, pointedly, against her own running bit, and she
// waits to see whether he catches the change. He does. First to say "single" aloud. The ask: Kappa Rho's formal, Sat Apr 17, the
// Columbia Club; "You need a date who isn't in a war. I need one who is."; the arithmetic, all true; "Mama says never waste a scandal
// you didn't have to pay for." He says yes ("Okay." / "Yes. Okay."): he will be in the room. Planner, gold pen, older dates (camera
// only). "Oh, you're *good*." Air kiss. whitneyAsked true; no Whitney meter; caroline.jealous +0.
// 4:30: Isaiah's laptop: the Facebook group "We Know What We Saw", 212 members. m12 s4e8m12_group (open / close). No post from
// Kelsey. Then his own Formspring: *was she lying* -> the public line, third venue, on the record with his name.
// NOT here: Caroline present for Whitney; Whitney's spent lines; a hookup hinted beyond the planner; Kelsey posting.
PART('on_orders', {
  title: "Sugar",
  location: "Indiana Memorial Union · the Commons, the table under the clock",
  time: 'Thu Apr 15, 2010 · 12:15 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "On Thursday she was there first, as she always was." },
    { t: 'p', text: "Tuesday had been the one exception, and the order of things had put itself back. Sully’s text that morning had said *62.* He had slept five hours, which was the most since Saturday. He came through the doors of the Commons at a quarter past twelve with nothing in his hands, and looked where he always looked, and she was at the table under the clock with two trays, hers and his, the second one squared across from her." },
    { t: 'p', text: "So it was he who had to cross the room." },
    { t: 'p', text: "It was a long room, and full at that hour, and it had been turning its head at him since Monday. He went down the middle aisle past the registers and the salad bar and a table of Zetas who stopped talking, and the whole way he could see her, at the far end, sitting very straight, with the tea in front of her and its tag over the rim." },
    { t: 'p', text: "She was not reading. She was not looking at her tray, as people do when somebody is coming toward them across forty yards of cafeteria. She was watching him come. She watched all of it, from the doors, with her chin up a little and her hands folded on the table’s edge; and he saw her see him. Somewhere around the salad bar the room got easier to walk through. He could not have said why." },
    { t: 'p', text: "About ten feet out, something crossed her face, quickly, and she looked down at the salt." },
    { t: 'p', text: "By the time he pulled out his chair she had composed one that was not doing anything at all." },
    { t: 'p', text: "“You’re early,” he said. “Even for you.”" },
    { t: 'p', text: "“The desk was released from a lecture on depreciation eleven minutes ahead of schedule. It did not know what to do with itself.” She nodded at the second tray. “The grilled cheese. Eat the whole of it; I shall be watching.”" },
    { t: 'p', text: "He sat. Above them the clock said nineteen past, four minutes wrong, as it had been all year." },
    { t: 'p', text: "“I had a note for you,” Caroline said." },
    { t: 'p', text: "“A note.”" },
    { t: 'p', text: "“About something you do.”" },
    { t: 'p', text: "He put the sandwich down. “What do I do.”" },
    { t: 'p', text: "She did not answer at once. She looked at him across the two trays, and it was plain that she was actually considering it. She was not doing the bit. She was weighing something, with her mouth a little tight, as she weighed a sentence before she let it into print. It went on for long enough that he felt it in the back of his neck." },
    { t: 'p', text: "“It’s been withdrawn,” she said. “The desk reserves the right to refile.”" },
    { t: 'p', text: "“You can’t tell me there’s a note and then—”" },
    { t: 'p', text: "“I can. It was easily done.” She put two fingers on the base of her water glass and gave it a quarter-turn on the tray, and looked at the glass, and that was all there was going to be of it. He went back over the week for anything he did. He could not find it, and she did not help him look." },
    { t: 'set', fx: { flag: { facePlant: true } } },
    { t: 'p', text: "Then there was only lunch, which this week was the hard part. Three tables in every direction had gone a little too quiet. He was sitting across from the person he had been ordered to sit across from, by her boyfriend and by her house, and she knew that he knew, and each of them was holding a fork." },
    { t: 'choice', id: 's4e8c11_orders', style: 'dialogue', prompt: "*Two people at a table, being seen.*", options: [
      { tag: 'Joke', text: "Make the first joke.",
        fx: { setStat: { 'orders.jokes': 3 }, flag: { s4e8Orders: 'wes' }, log: "Thu Apr 15, the clock table. We were under orders to be seen together. I made the first joke about it." },
        blocks: [
          { t: 'p', text: "He moved his tray an inch toward the middle of the table and squared it." },
          { t: 'p', text: "She looked down at the tray, and then at him." },
          { t: 'p', text: "“Sorry,” he said. “I’ve been told to be seen.”" },
          { t: 'p', text: "Her mouth went. It went at one corner first, against instructions, and then she got hold of it, and then she lost it again. He had been waiting all week to see that happen to her." },
          { t: 'p', text: "“The desk is under instruction to be seen with you,” she said, gravely. “On orders from the house.”" },
          { t: 'p', text: "“Which house?”" },
          { t: 'p', text: "“Both. They have conferred. It is the only thing Zeta Chi and Kappa Rho have ever agreed on that did not involve a tent.” She unfolded her napkin. “I’ve been told to enjoy this.”" },
          { t: 'p', text: "“By whom?”" },
          { t: 'p', text: "“By the president of my chapter, with the standards chair as witness, under forty portraits. It was a formal instruction. There was water.” She speared a piece of lettuce. “So I am enjoying it. For appearances.”" },
          { t: 'p', text: "“For appearances.”" },
          { t: 'p', text: "“Strictly.”" }
        ] },
      { tag: 'Wait', text: "Let her.",
        fx: { setStat: { 'orders.jokes': 3 }, flag: { s4e8Orders: 'her' }, log: "Thu Apr 15, the clock table. We were under orders to be seen together. She made the first joke about it." },
        blocks: [
          { t: 'p', text: "He waited. He ate a fry." },
          { t: 'p', text: "Caroline put one finger on top of the salt shaker and slid it across the table, slowly, past the napkin dispenser, until it stood beside his tray." },
          { t: 'p', text: "“I didn’t ask for the salt,” he said." },
          { t: 'p', text: "“No. I am passing it to you on orders from the house.”" },
          { t: 'p', text: "“Which one?”" },
          { t: 'p', text: "“Both. They have conferred. I’m told you’re mandatory.” Her mouth went. It went at one corner first, against instructions, and then she got hold of it, and then she lost it again. He had been waiting all week to see that happen to her. “I’ve been told to enjoy this, as well. By the president of my chapter, with the standards chair as witness. It was a formal instruction. There was water.”" },
          { t: 'p', text: "He picked up the salt and salted a fry that did not need it, and held it up, so that the room could see." },
          { t: 'p', text: "“For appearances,” he said." },
          { t: 'p', text: "“Strictly.”" }
        ] }
    ] },
    { t: 'p', text: "And then they were laughing. It was not loud. It was the low kind, mostly in the shoulders, hers with a hand flat on the table to keep it down, his into the grilled cheese. It came up out of him rusty and surprised." },
    { t: 'p', text: "It took them the rest of the half hour to use it up. By the end there were three of them, and they knew the three by heart: *on orders from the house,* and *I’ve been told to enjoy this,* and *for appearances.* She asked him, for appearances, whether he had slept. He reported five hours, on orders from the house. She said she had been told to enjoy that, and found that she did." },
    { t: 'p', text: "Every table in the Commons could see it: Reid Halloran’s girlfriend and the Lambda Nu, under the clock, at noon, laughing. It was exactly what Kappa Rho had asked for. He did not think it was what Kappa Rho had meant." },
    { t: 'p', text: "At four minutes to one by the wrong clock she squared her knife and fork on the plate." },
    { t: 'if', cond: "f.s4e8Orders === 'her'", then: [
      { t: 'p', text: "She looked at the salt shaker, which was still on his side." }
    ], else: [
      { t: 'p', text: "She looked at the salt shaker between the two trays." }
    ] },
    { t: 'p', text: "“It’s the first instruction that house has ever given me,” she said to it, “that I’d have followed anyway.”" },
    { t: 'p', text: "She did not look up to see how that had landed. She took her tray and her bag, and said, “Kincaid,” in the voice for leaving, and went up the long aisle toward the doors at her usual pace. He watched her as far as the registers. Then he made himself look at his plate, and ate the rest of the sandwich, since she had told him to." },
    { t: 'card', kind: 'time', text: "1:05 PM" },
    { t: 'p', text: "The chair across from him was pulled out again before he had finished." },
    { t: 'p', text: "He had not seen her come. She had been four tables off for the whole of lunch, behind a pillar, with a yogurt, and had waited until the doors closed behind Caroline. Then she had crossed the floor and set a monogrammed tote on the table and sat down in the chair. It was still warm." },
    { t: 'p', text: "Platinum hair, blown out as for an occasion. A white phone in a case with a *W* on it. A leather planner, which she laid on the table and kept one hand on. Whitney Blanton looked at him for a moment with great friendliness, as you look at a house you have driven past all year and have now got the key to." },
    { t: 'p', text: "“Wes,” she said." },
    { t: 'p', text: "Kentucky, sweet tea all the way down." },
    { t: 'p', text: "“See, that’s so much friendlier than ‘Kincaid.’”" },
    { t: 'p', text: "She waited, with her head a little on one side, to see whether he caught it. He did. He had given her his last name in an accounting aisle in August, with an *apparently* on the end, and she had laughed and kept it; and all year, passing him on a stair or at a tailgate, it had been *Kincaid. Apparently.* like a thing she had bought from him. She had never used the other one. She had been saving it up. She saw that he remembered the aisle, and was pleased with him." },
    { t: 'p', text: "“I’m going to say a thing,” Whitney said, “because nobody else will. You’re single, sugar.”" },
    { t: 'p', text: "“Everybody on Third Street knows it. They’ve known it since Sunday at nine in the morning, and not one of them has said it to your face. They’ll say everything else. I think that’s rude.” She folded her hands on the planner. “So. You’re single.”" },
    { t: 'p', text: "It was the first time anyone had used the word. For four days people had told him what he had done, and what the houses thought; nobody had said the plain fact. It went into him like cold water. He found, to his surprise, that he was grateful." },
    { t: 'p', text: "“I’m single,” he said." },
    { t: 'p', text: "“There. Didn’t hurt a bit.” She opened the planner without looking at it. “Now. Kappa Rho’s formal is Saturday. The Columbia Club, up in Indianapolis, with a band and a chicken. My date has the flu.”" },
    { t: 'p', text: "“I’m sorry.”" },
    { t: 'p', text: "“Oh, he doesn’t have it *yet.* He’ll have it by supper.” She smiled. “You need a date who isn’t in a war. I need one who is.”" },
    { t: 'p', text: "“You’re asking me to Kappa Rho’s formal.”" },
    { t: 'p', text: "“I’m asking you to Kappa Rho’s formal. Listen to the arithmetic, you’re an accountant, you’ll like it.” She counted it off on the table with one fingernail. “The house has told Caro to be seen with you. I watched her do it just now; she did it beautifully. That’s lunch. Lunch is fine. But a Kappa Rho walking you into Kappa Rho’s own formal, on her arm, in front of the alumnae and the band? That says this house isn’t afraid of one single thing. It’s the best thing that could happen to Caro this week. And I’m so fond of Caro.”" },
    { t: 'p', text: "Every piece of that was true. He went over it and could not find the one that was not. It was only that they had been laid end to end by somebody who knew what the whole would look like from across a room." },
    { t: 'p', text: "“And I’ll tell you the rest, because I’d rather you heard it from me,” Whitney said. “I would also like to walk into that ballroom with the most talked-about boy in Bloomington. I’d like that very much. Mama says never waste a scandal you didn’t have to pay for.”" },
    { t: 'p', text: "He had a date for Friday; he had asked her yesterday on the steps of Ballantine, and she had laughed a good deal and said yes. Saturday had nothing in it. He knew whose formal this was. He knew who would be at the next table in a ballroom in Indianapolis, and on whose arm, and that the two of them were under orders to be glad to see each other." },
    { t: 'p', text: "“Okay,” he said." },
    { t: 'p', text: "Whitney waited, pleasantly, until he had said it in a form she could use." },
    { t: 'p', text: "“Yes. Okay.”" },
    { t: 'p', text: "He would be in the room." },
    { t: 'set', fx: { flag: { whitneyAsked: true } } },
    { t: 'p', text: "She uncapped a gold pen. She turned the planner toward herself, so that the cover stood between him and the page, and wrote something short. He did not see what. He saw only, as the page went over, that it was not an empty one. There was a column of other entries down it in the same small hand, each a few characters long, and they went back a good way." },
    { t: 'p', text: "“Oh, you’re *good,*” Whitney said, capping the pen. He had not done anything." },
    { t: 'p', text: "She stood, and came round the table with the tote on her shoulder, and bent, and kissed the air an inch from his ear. Then she went up the aisle Caroline had gone up, a good deal faster, saying hello to people." },
    { t: 'p', text: "He sat at the table under the clock with two empty chairs. All over the Commons, phones were coming out." },
    { t: 'if', cond: "f.iupdCard === 'thu'", then: [
      { t: 'card', kind: 'location', text: "Ballantine Hall · the third-floor stairwell · 2:05 PM" },
      { t: 'p', text: "He had said Thursday. He took the card out from behind his ID between classes and stood in the stairwell with the door shut on the hall noise, and dialed the printed number, and then the four digits written beside it in blue ballpoint." },
      { t: 'p', text: "It rang three times. A man picked up and said his own last name, and then, after Wes gave his, “Mr. Kincaid. Thanks for calling back.” A level voice. Somewhere behind it, a radio turned low and a printer working." },
      { t: 'p', text: "“I got your card. At the desk.”" },
      { t: 'p', text: "“You did. I appreciate it.” Paper moved. “I’m taking another look at some things from the fall. October, and a little after. You’re not in any trouble that I know of. I’d like to sit down with you for half an hour and hear it in your own words.”" },
      { t: 'p', text: "He had been told in the fall that the file was closed. He did not say so. Files were not his to open or close." },
      { t: 'p', text: "“Okay. When?”" },
      { t: 'p', text: "“My next two weeks are spoken for. Monday the twenty-sixth, ten in the morning, the station on Seventeenth. Bring yourself. You don’t need to bring anything else.” A pause, not unkind. “If you want somebody with you, that’s your right. Most people your age don’t bother.”" },
      { t: 'p', text: "“Monday the twenty-sixth. Ten.”" },
      { t: 'p', text: "“Ten.” The man said thank you again and hung up first." },
      { t: 'p', text: "Wes wrote it on the back of the card, under *re: Oct.*, in his own pen: *4/26 · 10 AM.* Then he put it back behind his ID, where his own face looked out over it, and went down the stairs to his two-thirty, and did not think about it for the whole of the class except twice." },
      { t: 'set', fx: { flag: { iupdCalled: true, iupdAppt: 'apr26' } } }
    ] },
    { t: 'card', kind: 'location', text: "Briscoe Quad · 4N-12 · 4:30 PM" },
    { t: 'p', text: "Isaiah was at his desk with the laptop open and his practice bag packed at his feet. When Wes came in he did not say hello. He looked at him for a second. Then he turned the laptop round on the desk so that it faced the room." },
    { t: 'p', text: "“Simone sent it to me. I’d rather you had it from here than from the hall.”" },
    { t: 'p', text: "It was a Facebook group. It had a title in blue across the top, **We Know What We Saw,** and under the title, *212 members,* and under that a wall." },
    { t: 'choice', id: 's4e8m12_group', style: 'action', prompt: "***We Know What We Saw.*** *212 members.*", options: [
      { tag: 'Read', text: "Open it.",
        fx: { flag: { weKnowGroup: 'opened' }, log: "Thu Apr 15. Isaiah showed me a Facebook group about Sunday, 212 members. I read the wall." },
        blocks: [
          { t: 'p', text: "He sat down on the edge of Isaiah’s bed and read it." },
          { t: 'p', text: "It was Alpha Delta Taus, mostly, and their roommates, and boys who wanted to be thought well of by them. Somebody had put up a photograph of the Briscoe lot taken from a long way off, through a window: asphalt, the roofs of cars, two figures the size of grains of rice. It proved that there was a parking lot. Forty people had liked it. Under it Bree Novak had written, with no capital and no apostrophe, *she doesnt lie.* A girl whose last name was Duvall and whose picture was a high-school cheer squad had written *praying for you kels* and a row of hearts. Tori had posted a sunflower." },
          { t: 'p', text: "He went all the way down. There was nothing from Kelsey. Her name was in other people’s sentences and nowhere else. Near the bottom somebody he had never heard of, a boy with a truck for a picture, had written: *the K-Rhos would know about arranging things.*" },
          { t: 'p', text: "He read that one twice. Then he reached over and shut the laptop, gently, with the flat of his hand." },
          { t: 'p', text: "“Two hundred twelve,” Isaiah said. He did not say anything else about it. He picked up his bag." }
        ] },
      { tag: 'Decline', text: "Close the laptop.",
        fx: { flag: { weKnowGroup: 'closed' }, log: "Thu Apr 15. Isaiah showed me a Facebook group about Sunday, 212 members. I closed the laptop without reading it." },
        blocks: [
          { t: 'p', text: "He read the title, and the number. He could see the top of the first post below them, a photograph, gray, with the roofs of cars in it." },
          { t: 'p', text: "He reached out and shut the laptop, gently, with the flat of his hand. He knew what he had seen on Sunday. He had been closer to it than any of them." },
          { t: 'p', text: "“Two hundred twelve,” Isaiah said. He turned the laptop back round the way it had been, and squared it to the edge of his desk, and did not open it. He picked up his bag." }
        ] }
    ] },
    { t: 'p', text: "After Isaiah had gone to practice he opened his own. There was a page with his name on it where anybody could ask him a thing without signing, and since Monday he had been checking it as you check a stove." },
    { t: 'p', text: "There was a new one at the top, from a quarter past three." },
    { t: 'beat', text: "*was she lying*" },
    { t: 'p', text: "It had no capital and no question mark. Anybody on that street could have written it, from either side. He had said his answer at a dinner table on Monday and on a porch last night. He had not yet put it anywhere that it would stay." },
    { t: 'if', cond: "f.s4e8Line === 'gracious'", then: [
      { t: 'p', text: "He typed the porch’s version, the kinder one. He did not change a word of it." },
      { t: 'beat', text: "*No. She’s not a liar. She saw something real and read it wrong. That’s all it is.*" }
    ] },
    { t: 'if', cond: "f.s4e8Line === 'short'", then: [
      { t: 'p', text: "He typed the porch’s version, the short one. He did not change a word of it." },
      { t: 'beat', text: "*No. She told the truth. She got it wrong. Both.*" }
    ] },
    { t: 'if', cond: "f.s4e8Line !== 'gracious' && f.s4e8Line !== 'short'", then: [
      { t: 'p', text: "He typed it. He did not change a word." },
      { t: 'beat', text: "*No. She told the truth about what she saw. She just didn’t understand it.*" }
    ] },
    { t: 'p', text: "He pressed the button. It went up under the question, in black, with *Wes Kincaid* over it and the date; and it was on the record now, his, where two hundred and twelve people and three houses could quote it at each other. He read it once on the page. It was as much of the truth as he could tell without telling whose it was." },
    { t: 'set', fx: { flag: { publicLine: true } } }
  ],
  next: 'tax_day'
});
