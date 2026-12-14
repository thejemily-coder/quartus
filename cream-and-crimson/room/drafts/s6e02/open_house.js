// S6E02 open_house — "Open House" — standard. Group D. sc 10, target 2,050, cap 2,150.
// Tue Sep 7, 2010, 5:42 PM (Colin's call, third floor front) and 6:30-8:40 PM (the Lambda Nu front hall, porch, lawn). The first night of open houses [I]; DRY.
// b1 ★ Colin from Madison (<=450 words on any option): the Sheaffer; the second Skrip, seal unbroken; the black binder, green-ink tabs, on the shelf.
//    "as a courtesy to the office, not to the man." c10 s6e02c10_binder (open | honest | done) -> s6ColinBinder; colin.bond +1 on open/honest (<30).
//    Fixed close: who is coming through; "Lincoln Zhou has a card."; "Then the house is about to acquire a statistician with a vote. God help the minutes."; the front-door key still sticks.
// b2 6:30: Drew's laminated sheet; ties; name tags in three colours; lemonade where Thursday's jungle juice was; Teo's food; forty rushees; Rhett receiving; Sully on the wall, 207.
// b3 m4 s6e02m4_teo (both | one | side) -> s6e2Teo; sets s6TeoCookout. Teo by text from eight feet, plating: "the other tall one" (= Caroline; whether she comes is E3's).
// b4 Lincoln at 6:31 by the Hamilton; the card. CONTINUITY NOTE: the drawer card (*ZHOU, LINCOLN.*, the rest blank) is in Wes's notebook per the ledger;
//    Lincoln presents a NEW card with every line filled. PROVISIONAL E1 P15 (s6e1Card noted | cost | quiet) = his line to Drew. One of everything, in order;
//    "statistically distinguishable"; the mug on the fourth hook stays: "I am here in another capacity."
// b5 ★ Owen at 7:05, alone, glasses; he walked past the Zeta house and looks at it from the porch. PROVISIONAL E1 P16 (s6e1Owen plain | julie | joke).
//    c9 s6e02c9_owen (mine | food | leave) -> s6OwenHouse; sets s6OpenHouse1; owen.trust +1 any (<30). Wes never tells Owen's story.
//    Owen and Lincoln confer, backs to the room. "Does Cole know I'm here?" asked of nobody, answered by nobody.
// b6 ★ 7:40, last light: Reid's Range Rover up Jordan, window down, two fingers lifted; Rhett watches it, then looks at Wes ONCE; no darling, no Strand;
//    the drawer stays shut (s6DrawerShut). Wes looks at the lemonade.
// b7 8:30 done; Drew counts name tags; Lincoln to Owen: "The food is, as reported, the same." Owen laughs before he means to.
// b8 the tie off on the stairs at 8:40; two hours and a half and a combination he was told not to write down (seam to rule_three).
// DECISIONS "LAMBDA NU FALL RUSH IS MORE THAN OWEN AND LINCOLN": four named freshman rushees, light sketches (names checked against cast, rosters and the
//    freshman one-off draft: no collisions): Jalen Mayfield (Indianapolis, north side; learned the composite), Nate Brueggemann (Jasper; four tacos,
//    German sausage), Quentin Dunphy (Zionsville; the blazer; the house GPA), Keegan Wendt (Elkhart; writes Sully's line on his name tag).
//    Wes, a sophomore brother, is on the other side of rush from last fall (one paragraph). Owen and Lincoln stay the two that matter.
// NEVER: alcohol at the open house; a bid, a vote, "Unanimous"; Owen's father or 2007 aloud; any line from Rhett's drawer; Reid stopping; Caroline present; an IFC date, rule number or venue.
PART('open_house', {
  title: "Open House",
  location: "Bloomington · the Lambda Nu house, North Jordan",
  time: 'Tue Sep 7, 2010 · 5:42 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He had the tie loosened and his feet on the desk for eleven minutes before the phone went. On the desk beside it were the Sheaffer and the second bottle of Skrip, blue-black, with the seal on it still unbroken. On the shelf above, squared to the edge where a man in tweed had squared it in August, was the black binder with the green-ink tabs." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Colin Ambrose', items: [
      { from: 'Colin Ambrose', text: "Colin Ambrose · incoming call", time: 'Tue 5:42 PM' }
    ] },
    { t: 'p', text: "“Kincaid.” It was the chair’s voice, from four hundred miles off, the voice of a man who had once read an email from Columbus off the back of his own hand. “I am calling the risk manager on the first night of rush. I want it understood that it is a courtesy to the office, not to the man. The man is fine. The office has never been fine in its history.”" },
    { t: 'p', text: "“How’s Madison?”" },
    { t: 'p', text: "“Cold in a way that has not started yet. Everyone here speaks of it in the future tense, like a war.” A pause, with a radiator in it. “Have you opened it?”" },
    { t: 'choice', id: 's6e02c10_binder', style: 'dialogue', prompt: "Colin, from Madison: “Have you opened it?”", options: [
      { tag: 'Open it', text: "Take it off the shelf now, with him on the phone.",
        fx: { flag: { s6ColinBinder: 'open' }, log: "Tue Sep 7. Colin called from Madison on the first night of rush. I took his binder off the shelf and opened it with him on the phone." },
        blocks: [
          { t: 'p', text: "He took his feet off the desk, reached up and took the binder down. It was heavier than it looked. The corners were soft. He put the phone between his ear and his shoulder and opened it on his knees." },
          { t: 'p', text: "The first tab was green, in Colin’s small upright hand: *RUSH: DRY MEANS DRY.* Under it was a page in the same hand, and it began, *You will be asked to pretend you did not see a cooler. See the cooler.*" },
          { t: 'p', text: "“I can hear the rings,” Colin said. “Good. You have now read more of it than my last two predecessors combined.”" },
          { t: 'if', cond: "(s['colin.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'colin.bond': 1 } } } ] }
        ] },
      { tag: 'Honest', text: "“No. It’s on the shelf. I look at it.”",
        fx: { flag: { s6ColinBinder: 'honest' }, log: "Tue Sep 7. Colin called from Madison on the first night of rush. I told him the truth: the binder's on the shelf and I look at it." },
        blocks: [
          { t: 'p', text: "“No,” Wes said. “It’s on the shelf. I look at it.”" },
          { t: 'p', text: "“That is the first stage. I looked at it for a semester.” Colin let that sit. “Open it before somebody is on a floor, Kincaid, not after. That is the whole of my advice, and I drove to Wisconsin to avoid giving it in person.”" },
          { t: 'if', cond: "(s['colin.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'colin.bond': 1 } } } ] }
        ] },
      { tag: 'Covered', text: "“I’ve got the night covered. Tell me what’s on page one.”",
        fx: { flag: { s6ColinBinder: 'done' }, log: "Tue Sep 7. Colin called from Madison on the first night of rush. I told him I had the night covered and asked what was on page one. He told me from memory." },
        blocks: [
          { t: 'p', text: "“I’ve got the night covered,” Wes said. “Tell me what’s on page one.”" },
          { t: 'p', text: "There was a short silence, of a kind Wes knew well. Then Colin told him. He told him the first tab and the first page from memory, the cooler and the seeing of it, word for word, in the voice he used for reading minutes." },
          { t: 'p', text: "“You have just had the binder read to you over a telephone,” he said, when he was done. “It is a thing I said I would never do. I note that I did it inside a week.”" }
        ] }
    ] },
    { t: 'p', text: "“Who’s coming through tonight?” Colin said. “Anybody I would know.”" },
    { t: 'p', text: "“Lincoln Zhou has a card.”" },
    { t: 'p', text: "There was a silence in Madison. It was a long one, and Wes could hear a door open somewhere in it and somebody say something in German and the door close." },
    { t: 'p', text: "“Then the house,” Colin said, “is about to acquire a statistician with a vote. God help the minutes.” He did not ask about the ink. He asked whether the front-door key still stuck." },
    { t: 'p', text: "“It sticks.”" },
    { t: 'p', text: "“Good. Lift it and pull. Don’t let Lindquist oil it. It is the last honest lock in Monroe County.” And he was gone, back into his cold future tense." },
    { t: 'card', kind: 'time', text: "6:30 PM" },
    { t: 'p', text: "By half past six the house had been turned into the house it pretended to be once a year. Drew’s laminated sheet was on the hall table under the lamp. There were name tags in three colours, crimson for brothers, cream for rushees, and a gray that Drew would not explain. The punch bowl that had held Thursday’s jungle juice now held lemonade, with lemons in it, actual slices, and it was the most sober object Wes had ever seen in that hall." },
    { t: 'p', text: "Teo had done the food. He had been told sandwiches and had produced a table: little pork tacos on corn tortillas, elote cut off the cob with lime and cheese, a tray of something with plantains, chocolate cookies the size of a fist. It was better than the occasion. It was better than most occasions." },
    { t: 'p', text: "Forty boys in new shirts came up Jordan in clumps of three. Rhett received them at the door in a seersucker jacket as though the house were a small embassy and he had been posted to it for his charm, which he had. Sully was on the wall of the front room with a Coke, two hundred and seven days dry, and he turned out to be the easiest brother in the house to talk to, because he had nothing to sell and asked every freshman where he was from and then listened to the answer." },
    { t: 'p', text: "A year ago Wes had come up these same steps in a shirt that was not his, and been looked at. Now he was one of the ones doing the looking, with a crimson tag on his pocket, and he found he did not much like how easy it was. You could tell a good deal about a boy from the way he held a cup of lemonade. Wes had been told that once, and had thought it was a joke." },
    { t: 'p', text: "Jalen Mayfield, from the north side of Indianapolis, had stood in the front hall in front of the composite for ten minutes before anybody shook his hand, and when they did he said each brother’s name back to him, with the year, and got every one of them right but two. Nate Brueggemann, from Jasper, ate four of Teo’s tacos, asked whether the plantains were Teo’s grandmother’s, was told they were his mother’s, and said that everything his grandmother made was German and most of it was sausage, and the two of them shook hands on it over the tray. Quentin Dunphy, from Zionsville, kept a navy blazer on all night in eighty degrees and asked Drew the house grade-point average the way a man asks the mileage on a car. Drew told him to the hundredth. Quentin wrote nothing down and remembered it, visibly." },
    { t: 'p', text: "At six twenty-eight the phone moved in Wes’s pocket. Teo was eight feet away, plating, and had both hands full, and had texted him anyway." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Teo', items: [
      { from: 'Teo', text: "the 12th. yesenia says bring the tall one. and the other tall one.", time: 'Tue 6:28 PM' }
    ] },
    { t: 'p', text: "The tall one was Wes. That had been Yesenia’s name for him since the spring. The other tall one was new. He knew exactly who it was." },
    { t: 'choice', id: 's6e02m4_teo', style: 'phone', app: 'sms', thread: 'Teo', time: 'Tue 6:29 PM', prompt: "*the 12th. yesenia says bring the tall one. and the other tall one.*", options: [
      { tag: 'Both', text: "*both tall ones confirmed*", sms: "both tall ones confirmed",
        fx: { flag: { s6e2Teo: 'both', s6TeoCookout: true }, log: "Tue Sep 7. Teo's cookout is Sunday the 12th; Yesenia asked for both tall ones. I confirmed both." },
        blocks: [
          { t: 'p', text: "Across the room Teo read it with a tortilla in his other hand, and nodded once at the tray, as if the tray had confirmed it." }
        ] },
      { tag: 'One', text: "*one tall one. i’ll ask the other*", sms: "one tall one. i’ll ask the other",
        fx: { flag: { s6e2Teo: 'one', s6TeoCookout: true }, log: "Tue Sep 7. Teo's cookout is Sunday the 12th; Yesenia asked for both tall ones. I said I'd come and I'd ask the other." },
        blocks: [
          { t: 'p', text: "Teo read it and did not look up. *ask her nice,* came back, a minute later. *yesenia will know if you didnt.*" }
        ] },
      { tag: 'Side', text: "*what side am i bringing*", sms: "what side am i bringing",
        fx: { flag: { s6e2Teo: 'side', s6TeoCookout: true }, log: "Tue Sep 7. Teo's cookout is Sunday the 12th; Yesenia asked for both tall ones. I asked what side to bring." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Teo', items: [
            { from: 'Teo', text: "ice. you are bringing ice. you are not trusted with a side", time: 'Tue 6:30 PM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "At six thirty-one by the Hamilton, Lincoln Zhou came up the front walk in his short sleeves and his necktie. He had a card in his hand." },
    { t: 'p', text: "It was not the card from the drawer. That one was in Wes’s notebook upstairs, with the crease down the middle and only a name on it. This one was new, and every line on it was filled, in fountain pen, in small upright capitals. Hometown. Major. Year. And on the line that asked what he hoped to get from the fraternity experience, Lincoln had written one word, and it was *Minutes.*" },
    { t: 'p', text: "He handed it to Drew at the door, squarely, the way a man hands over a ballot." },
    // PROVISIONAL E1 (P15: s6e1Card — Lincoln's line at the door)
    { t: 'if', cond: "f.s6e1Card === 'cost'", then: [
      { t: 'p', text: "“It cost me a drawer,” Lincoln said. “I have itemized that elsewhere.”" }
    ], else: [
      { t: 'if', cond: "f.s6e1Card === 'quiet'", then: [
        { t: 'p', text: "“Counsel held a door,” Lincoln said. “I ruled a column for it. This is the column.”" }
      ], else: [
        { t: 'p', text: "“It has been noted by Counsel,” Lincoln said. “I am told that is sufficient.”" }
      ] }
    ] },
    { t: 'p', text: "Drew read the whole card, front and back, including *Minutes.* Then he put it on the top of the stack and set the stapler on it, so it would not blow away, and gave Lincoln a cream name tag. Lincoln wrote *ZHOU* on it and nothing else, and put it on exactly over his heart." },
    { t: 'p', text: "He went to the table and ate one of everything, in the order it was laid out, left to right, with a napkin under each. Then he went back to the beginning and told Teo, gravely, which of them were statistically distinguishable from one another and which were not. The plantains were. The two kinds of taco were not. Teo took it as the highest praise he had ever been paid in that kitchen, which it was." },
    { t: 'p', text: "Lincoln’s mug was on the fourth hook in the kitchen, where it had hung since he was voted House Statistician. He looked at it on his way past and did not take it down." },
    { t: 'p', text: "“I am here,” he said, to nobody, “in another capacity.”" },
    { t: 'card', kind: 'time', text: "7:05 PM" },
    { t: 'p', text: "Owen Renner came at five past seven, alone, in a collared shirt with the fold-lines still in it from the package and the new glasses he kept touching. He had come up Jordan from the south. That meant he had walked past the Zeta house to get here, past the notice on its door, and Wes, on the porch, watched him look at it as he went by. Not long. About as long as it takes to read a sign you already know." },
    { t: 'p', text: "He came up the steps and stood at the top, and turned round. From the Lambda Nu porch you could see the Zeta house across the street and down, the paper on the door, the second floor lit. He looked at it from there. He had said he would be looking at it from this porch, and here he was, doing it." },
    { t: 'p', text: "Then he turned back to Wes." },
    // PROVISIONAL E1 (P16: s6e1Owen — Owen on the porch)
    { t: 'if', cond: "f.s6e1Owen === 'julie'", then: [
      { t: 'p', text: "“My mother says hi,” Owen said. “She doesn’t know I’m here. She will in an hour.”" }
    ], else: [
      { t: 'if', cond: "f.s6e1Owen === 'joke'", then: [
        { t: 'p', text: "“You said you had a bad feeling about how it sounded,” Owen said. “It sounded fine. I’m here for the food.”" }
      ], else: [
        { t: 'p', text: "“You said once,” Owen said. “I’m holding you to once. I’m here for the food.”" }
      ] }
    ] },
    { t: 'p', text: "Wes took him in and stood him at the door, where Dell Fairbanks had the cream name tags and a Sharpie. Dell was from Linton and kept score at everything, and he looked at Owen with a scorekeeper’s fair interest, and then at Wes, and lowered his voice, not unkindly, to about half." },
    { t: 'p', text: "“Who’s that?” Dell said. “He looks like a Zeta legacy.”" },
    { t: 'choice', id: 's6e02c9_owen', style: 'dialogue', prompt: "Dell, at the door, about the kid with the glasses: “He looks like a Zeta legacy.”", options: [
      { tag: 'Mine', text: "“He’s mine. I asked him. That’s all you need.”",
        fx: { flag: { s6OwenHouse: 'mine', s6OpenHouse1: true }, log: "Tue Sep 7, the first open house. Owen Renner came. When Dell asked who he was, I said he's mine, I asked him, that's all you need." },
        blocks: [
          { t: 'p', text: "“He’s mine,” Wes said. “I asked him. That’s all you need.”" },
          { t: 'p', text: "Dell looked at him for a second and then wrote *OWEN* on a cream tag in his scorekeeper’s capitals. “Yours,” he said. “Okay.” He held it out." },
          { t: 'p', text: "Owen took it. He had heard three words of it, and the three were *I asked him*. Nothing else had been said about him, by anybody, at a door. He put the tag on a little crooked, and left it crooked." }
        ] },
      { tag: 'Food', text: "“He’s here for the food. So are you.”",
        fx: { flag: { s6OwenHouse: 'food', s6OpenHouse1: true }, log: "Tue Sep 7, the first open house. Owen Renner came. When Dell asked who he was, I said he was here for the food, and so was Dell." },
        blocks: [
          { t: 'p', text: "“He’s here for the food,” Wes said. “So are you.”" },
          { t: 'p', text: "Dell laughed, because it was true; he had a taco in his other hand. He wrote *OWEN* on a cream tag and gave it over." },
          { t: 'p', text: "Owen had heard the end of it. He looked at Wes once, the way he had looked at him on the Ballantine steps, checking a figure. It was the same figure. Nobody at that door had been told anything about him." }
        ] },
      { tag: 'Ask him', text: "“Ask him. He talks.”",
        fx: { flag: { s6OwenHouse: 'leave', s6OpenHouse1: true }, log: "Tue Sep 7, the first open house. Owen Renner came. When Dell asked who he was, I told Dell to ask him himself." },
        blocks: [
          { t: 'p', text: "“Ask him,” Wes said. “He talks.”" },
          { t: 'p', text: "So Dell asked him. Owen touched his glasses. “Owen Renner. Sophomore. Batesville.”" },
          { t: 'p', text: "“Dell. Linton. I keep score.” Dell wrote *OWEN* on a cream tag. “Of what?” Owen said, and Dell said, “Everything,” and Owen said, “Huh,” which from Owen meant yes, mostly. Whatever there was to tell, Owen had been left to tell it, and he had told three words of it, and that was his business." }
        ] }
    ] },
    { t: 'if', cond: "(s['owen.trust'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'owen.trust': 1 } } } ] },
    { t: 'p', text: "Owen found Lincoln by the food without being told where he was. The two of them stood at the end of the table with their backs to the room, Lincoln with a napkin and Owen with a cookie he did not eat, and conferred, low, like two men at a bus stop comparing timetables. Wes did not go over." },
    { t: 'p', text: "Once, in the middle of it, Owen said, to nobody, “Does Cole know I’m here?” Lincoln did not answer. Nobody answered. It went out of the front window toward the street and stayed out there." },
    { t: 'p', text: "At a quarter past seven he did the thing the office was for. He went through the kitchen and out the back, and down the basement stairs, and round the side yard by the cans, and looked. He looked behind the furnace and in the bunker, which had been Tack’s and was nobody’s now, and under the back steps, which was where a cooler would go if anybody on Jordan were going to put one anywhere. There was no cooler. There was a rake, and a bicycle with no seat, and a Frisbee that had been under the steps since the Bush administration. He came back up through the kitchen with nothing in his hands and Teo looked at him and said, “Clean?” and he said, “Clean,” and it was the first time in his life that a word like that had been his to say about a house." },
    { t: 'p', text: "In the front room a freshman from Elkhart named Keegan Wendt had backed Sully into the corner by the fireplace and was asking him, very earnestly, what the house was *like*. Sully thought about it with the Coke against his chest." },
    { t: 'p', text: "“Loud,” he said. “Then it’s not. You find out which guys are there for the not.” He drank. “That’s the house.”" },
    { t: 'p', text: "The freshman wrote it down on the back of his name tag. Wes saw him do it and did not tell Sully, who would have died." },
    { t: 'card', kind: 'time', text: "7:40 PM" },
    { t: 'p', text: "At twenty to eight the light was going, long and orange down Jordan. The rushees were out on the lawn with lemonade, and the porch had Wes on it, and Rhett at the door with a tray of name tags." },
    { t: 'p', text: "Down the street the Range Rover pulled out from the Zeta kerb. It came up Jordan slowly, with the lake still on its wheel wells and the window down, and Reid’s arm out of it, brown to the elbow. As it passed the Lambda Nu lawn he lifted two fingers off the roof, to the porch, to the whole bright busy house he could not join this fall, and smiled the easy smile, and was gone toward Third." },
    { t: 'p', text: "Rhett watched it the whole way. He watched it until it turned the corner. Then he looked at Wes." },
    { t: 'p', text: "Once. About as long as it takes to hold a door for somebody. He did not say *darling* and he did not say *Strand.* He said nothing at all. Whatever he had in the drawer where he kept the things he had been told at a gate in Chicago, he left it in there, and the drawer stayed shut." },
    { t: 'set', fx: { flag: { s6DrawerShut: true } } },
    { t: 'p', text: "Wes looked at the lemonade in his cup. There was a slice of lemon in it, going round." },
    { t: 'card', kind: 'time', text: "8:30 PM" },
    { t: 'p', text: "At half past eight the sheet said done, and it was done. The rushees went down Jordan in their threes toward the next house, or the dorms, or the rest of their lives. Drew stood at the hall table and counted the unused name tags, in three colours, and wrote the number on the back of the sheet." },
    { t: 'p', text: "Lincoln and Owen went out together. On the walk, Lincoln, buttoning nothing, said to Owen, about the mixers he still regarded as a category error, “The food is, as reported, the same.”" },
    { t: 'p', text: "Owen laughed. It came out of him before he meant it to, and he looked surprised at it, and then he let it go on a little." },
    { t: 'p', text: "Wes took the tie off on the stairs, between the second floor and the third. It was twenty to nine. He had two hours and a half, and a combination he had been told not to write down." }
  ],
  next: 'rule_three'
})
