// S3E07 macaroni — TIER-1 (Kelsey), SET PIECE, heat 0. Two full restaurants by valPlan (kitchen | lounge; chosen in library_1974).
// Goofy, earnest, entirely unironic: the warmest scene of the season. The prose does not stand outside it; nobody in the room is
// making fun of anything. Less extravagant than Reid's and not in the same place; nobody mentions roses, a piano, a video, Reid or
// Caroline; the phone does not ring. No alcohol on the table (Vernors). Sully is in the kitchen doorway on day two; nothing is made of it.
// His one tie, badly: "Did you tie that, or did it happen to you?" (noticed, left alone; E8's set-up). Menu verbatim.
// e7m7_maitre / e7m7_sommelier on the lounge road (maitreName; road-specific options; two ids because one scene may not repeat a choice id), e7c9_heart (valHeart fifteen|you|stupid), e7m8_pickle (valPickle spear|chips|whole),
// e7c10_duet (duetHow commit|mumble|teo; on the lounge road the third option is Lincoln, same flag value).
// The $3 sticker [guardrail 16]: she is touched and says so; not defensive; no speech about class; nobody gives a speech.
// Her gifts: a catcher's-mitt key ring (bullpen 'caught') and her SECOND mix CD, "OKAY. READ INTO THIS." (track seven starred).
// The duet is "the one with the whistling": title once, no lyric quoted, chorus and whistling described only.
// kRepair 'road' only: her one light line about the weird day (Saturday, during waffles). She never makes the thing a bit.
// Fixed: kelsey.bond +1 (clamp 30; E7 stop 20). "bud" at most once on any path; "mister" once; he says "captain" once.
// Road stingers: KITCHEN Tack's clean plate on the hall floor; LOUNGE Lincoln's typed review in the north stairwell.
PART('macaroni', {
  title: "Party of Two",
  location: "A restaurant that isn’t one",
  time: 'Sun Feb 14, 2010 · 6:45 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He had told her to dress up and bring an appetite. She came out of Teter’s front doors into the circle and stopped under the light, on purpose, so that he could see how far she had taken it." },
    { t: 'p', text: "The dress was sky blue, the blue of her house’s letters, and it stopped at her knees. She had her mother’s earrings on, small gold ones that had been to every wedding in Johnson County for thirty years. Over the dress was her winter coat, open, and the yellow scarf. Under it were her snow boots. She held up a grocery sack." },
    { t: 'p', text: "“The shoes are in the bag. I’m not walking on ice in the shoes. The shoes are for *indoors.*” She looked at him narrowly. “There’s an indoors?”" },
    { t: 'p', text: "“There’s an indoors.”" },
    { t: 'p', text: "Then she saw the tie. It was the only one he owned. He had on the white shirt, ironed on both sides, and the tie hung down the front of it with the knot low and somewhat to the left, about the size of a plum. She came right up to him to look." },
    { t: 'p', text: "“Did you tie that, or did it happen to you?”" },
    { t: 'p', text: "“Eleven minutes.”" },
    { t: 'p', text: "“I love it. Don’t fix it.” She put one finger on the knot, lightly, and took it away again, as a person does in a museum." },
    { t: 'p', text: "“You look—” he said, and found that there was a good deal of it, and that he did not have the word. “You dressed up a lot.”" },
    { t: 'p', text: "“You *said* a lot. I can follow directions.” She was pink, and pleased, and she got into the Accord with the sack on her knees and buckled herself in like cargo. “Arnett has been told nothing,” she informed the windshield. “Arnett is *thriving.*”" },
    { t: 'p', text: "He drove her out Tenth Street and up Fee Lane past the stadium, and round by the bypass, and back in along Seventeenth. It took a quarter of an hour to go about nine blocks. She called every turn of it. She guessed the Olive Garden, and then the *nice* Olive Garden, and then, when he doubled back, a kidnapping." },
    { t: 'p', text: "“Where are we going, mister?”" },
    { t: 'p', text: "“You’ll know it when you see it.”" },
    { t: 'p', text: "“Will I?”" },
    { t: 'p', text: "“No.”" },
    { t: 'if', cond: "f.valPlan === 'lounge'", then: [
      { t: 'p', text: "He parked behind Briscoe, in his own lot. She looked up at the tower through the windshield, with its windows lit in rows." },
      { t: 'p', text: "“This is your *dorm.*”" },
      { t: 'p', text: "“It’s the fourth floor of it.”" },
      { t: 'p', text: "She changed her shoes on the third-floor landing, holding on to his shoulder, and gave him the boots to carry. The shoes had a heel. She was his height in them, nearly, and she went up the last flight carefully, like somebody on a balance beam." },
      { t: 'p', text: "There was a sign on the lounge door, in Trevor’s lettering, which had done signs for this floor since August: *CLOSED FOR A PRIVATE EVENT BY PROCLAMATION OF THE FLOOR GOVERNMENT.* In front of it stood Isaiah Booker with his arms crossed. He had a clean shirt on, and an index card." },
      { t: 'p', text: "“Name.”" },
      { t: 'p', text: "“Arnett.”" },
      { t: 'p', text: "He read the card for some time. Down the hall three doors were open about a hand’s width each. Bree Novak was not behind any of them; she was standing out in plain sight with Kristen from the fifth floor, eating a waffle out of a napkin. “I zipped that,” she said, of the dress, to the hall. “I’m here to see my work.”" },
      { t: 'p', text: "“…You’re on the list,” Isaiah said. “It’s a short list.” He opened the door." },
      { t: 'p', text: "The couches had been pushed back to the walls. In the middle of the lounge stood the folding table from the Lambda Nu basement with a bedsheet over it, and two chairs. A desk lamp was on the floor in the corner with a red T-shirt over the shade, and it had turned the whole room the color of a darkroom. On the windowsill a rice cooker was steaming up the glass." },
      { t: 'p', text: "Lincoln Zhou stood beside the table in his interview jacket. He had a dish towel over one arm and a two-liter of Vernors in the crook of the other, held with the label out." },
      { t: 'p', text: "“Arnett, party of two. I am your sommelier.” He showed her the bottle. “This is a 2010. It is from Michigan. It is aggressive.”" },
      { t: 'p', text: "Kelsey had both hands over her mouth. She took them down. “What do we call you?”" },
      { t: 'p', text: "Lincoln looked at Wes. The quorum had drafted a proclamation, a seating plan and a fire exit, and it had not thought to take a name for the evening." },
      { t: 'choice', id: 'e7m7_sommelier', style: 'dialogue', prompt: "*He is waiting. So is she. Tonight he answers to:*", options: [
        { tag: 'Italian', text: "“Lorenzo.”",
          fx: { flag: { maitreName: 'Lorenzo' } },
          blocks: [
            { t: 'p', text: "“Lorenzo,” Wes said." },
            { t: 'p', text: "Lincoln considered it. “It is not my name in any country,” he said. “I accept.”" }
          ] },
        { tag: 'Title', text: "“Sommelier.”",
          fx: { flag: { maitreName: 'Sommelier' } },
          blocks: [
            { t: 'p', text: "“Sommelier,” Wes said." },
            { t: 'p', text: "“A title. Good.” Lincoln inclined his head. “Names are for people who are not working.”" }
          ] },
        { tag: 'Formal', text: "“Mr. Zhou.”",
          fx: { flag: { maitreName: 'Mr. Zhou' } },
          blocks: [
            { t: 'p', text: "“Mr. Zhou,” Wes said." },
            { t: 'p', text: "“That is my father. He would not pour ginger ale for a pledge.” Lincoln thought about his father. “I will.”" }
          ] }
      ] },
      { t: 'p', text: "“Before we begin,” he said. “The exits are the door you came in by and, in an emergency, the window, which I do not recommend. The floor government has waived the quiet-hours rule until a quarter past nine. I moved it. I seconded it. I am the quorum.”" },
      { t: 'p', text: "“Who voted against?” Kelsey said faintly." },
      { t: 'p', text: "“No one. That is the advantage.” He took her coat and scarf and the boots, and hung all of it on the fire extinguisher’s bracket, and noted that he had. “Our specials tonight are on the menu. The menu is the specials.”" },
      { t: 'p', text: "He drew her chair out. He poured two paper cups of Vernors from a height, with his other hand behind his back, and did not spill any, and was seen to be relieved." }
    ], else: [
      { t: 'p', text: "He parked on the gravel behind Lambda Nu, by the trash cans. She looked up through the windshield at the back of the house, the fire escape and the one lit window." },
      { t: 'p', text: "“This is your *house.*”" },
      { t: 'p', text: "“It’s the back of it.”" },
      { t: 'p', text: "She changed her shoes on the back step, holding on to his shoulder, and gave him the boots to carry. The shoes had a heel. She was his height in them, nearly, and she stood on the step carefully, like somebody on a balance beam." },
      { t: 'p', text: "The door opened before he could knock. Teo Villarreal stood in it in a white shirt and a clip-on tie, with a dish towel over one arm and his clipboard against his chest. He looked at the clipboard, and then at her, as if there might have been a mistake and there had not." },
      { t: 'p', text: "“Arnett, party of two,” he said. “We’ve been expecting you.”" },
      { t: 'p', text: "The kitchen had been cleared. It was a big old kitchen with a black range and steel counters, and every counter was bare and wiped, and the floor had been mopped while somebody stood over the mopper. In the middle of it was a card table with a bedsheet on it, and two chairs, and two candles burning in ginger-ale bottles. Under the table lay Herman B, in a bow tie. He thumped his tail once and did not get up." },
      { t: 'p', text: "Behind the swing door to the pantry a pot lid rang. “Chef ain’t comin’ out,” said Tack’s voice." },
      { t: 'p', text: "The house had been told to stay out. It was standing three deep in the dining-room doorway, pretending to look for something. Brick was reading the tag on the fire extinguisher. Drew had a directory open. Sully had a can of Vernors and was not pretending anything; he lifted it to her." },
      { t: 'p', text: "Kelsey had both hands over her mouth. She took them down. “What do we call you?”" },
      { t: 'p', text: "Teo looked at Wes. There were two pages on the clipboard, and a seating plan, and it was not on either." },
      { t: 'choice', id: 'e7m7_maitre', style: 'dialogue', prompt: "*He is waiting. So is she. Tonight he answers to:*", options: [
        { tag: 'Italian', text: "“Matteo.”",
          fx: { flag: { maitreName: 'Matteo' } },
          blocks: [
            { t: 'p', text: "“Matteo,” Wes said." },
            { t: 'p', text: "“That’s on my birth certificate.” Teo wrote it down. “Nobody’s used it since my confirmation. Okay. Matteo’s working tonight.”" }
          ] },
        { tag: 'French', text: "“Garçon.”",
          fx: { flag: { maitreName: 'Garçon' } },
          blocks: [
            { t: 'p', text: "“Garçon,” Wes said." },
            { t: 'p', text: "“That means *boy.* I took two years.” Teo held his eye. Then he wrote it down. “I’ll allow it. Tonight.”" }
          ] },
        { tag: 'Formal', text: "“Mr. Villarreal.”",
          fx: { flag: { maitreName: 'Mr. Villarreal' } },
          blocks: [
            { t: 'p', text: "“Mr. Villarreal,” Wes said." },
            { t: 'p', text: "Teo stood an inch taller. “That’s my dad,” he said. He wrote it down anyway. “I’ll tell him he worked a double.”" }
          ] }
      ] },
      { t: 'p', text: "“Coat,” he said, and held out the arm with the towel on it. She gave him the coat, and the scarf, and Wes gave him the boots. He wrote all four down. *COAT (1). SCARF (YELLOW). BOOTS (PR.).* “I don’t lose things. I’m from East Chicago. You’ll get a ticket.”" },
      { t: 'p', text: "He tore the corner off the page and gave it to her. It said *1.*" },
      { t: 'p', text: "“Our specials tonight are on the menu,” he said. “The menu is the specials. The wine list is Vernors. It comes in the can or out of the can.”" },
      { t: 'p', text: "“Out of the can,” Kelsey said faintly. “It’s an occasion.”" },
      { t: 'p', text: "He drew her chair out. He poured two jelly glasses of Vernors from the can, with his other hand behind his back, and did not spill any, and was seen to be relieved." }
    ] },
    { t: 'p', text: "“After you, captain,” Wes said, and she sat." },
    { t: 'if', cond: "f.valPlan === 'lounge'", then: [
      { t: 'p', text: "He sat down across from her. He had lived on this floor since August, and eaten a great deal of cereal in this room, and watched it mourn a football game on Monday. Now it had pushed its couches back for him, and put a T-shirt on a lamp, and posted a guard. Nobody had been asked twice." }
    ], else: [
      { t: 'p', text: "He sat down across from her. On Tuesday the house had got him back. This was how it said so: it had mopped a floor, and put a tie on a dog, and it was standing in a doorway lying about a fire extinguisher. Nobody had been asked twice." }
    ] },
    { t: 'p', text: "The menu stood in the middle of the table. It was a manila folder, opened and set up like a tent, and he had lettered it himself with a ruler." },
    { t: 'p', text: "***MACARONI & CHEESE (BLUE BOX).***" },
    { t: 'p', text: "***MACARONI & CHEESE (BLUE BOX, WITH HOT DOGS).***" },
    { t: 'p', text: "***SALAD (IT’S A PICKLE).***" },
    { t: 'p', text: "She read it through to the end, moving her lips. When she got to the salad she made a small sound and put her hand flat on the bedsheet, to steady the table." },
    { t: 'p', text: "Against the salt shaker leaned a heart. He had cut it out of red construction paper the night before, and one side of it had come out a size bigger than the other. He had written on it with a marker." },
    { t: 'choice', id: 'e7c9_heart', style: 'action', prompt: "*Red construction paper, cut badly. Last night, in marker, you wrote:*", options: [
      { tag: 'The rematch', text: "BEST OF FIFTEEN?",
        fx: { flag: { valHeart: 'fifteen' } },
        blocks: [
          { t: 'p', text: "*BEST OF FIFTEEN?*" },
          { t: 'p', text: "It was what he had asked her on the fifteenth of January, across a wet table, having lost seven straight. She read it, and looked up at him with great pity." },
          { t: 'p', text: "“Bud. You’re *still down seven.*”" },
          { t: 'p', text: "“I know.”" },
          { t: 'p', text: "“Eight, if we count the one you asked for.” She held the heart against her chest with both hands. “I accept. I accept the series. You’re going to lose it so bad.”" }
        ] },
      { tag: 'Her word', text: "SCOREBOARD: YOU.",
        fx: { flag: { valHeart: 'you' } },
        blocks: [
          { t: 'p', text: "*SCOREBOARD: YOU.*" },
          { t: 'p', text: "It was her own word, handed across to her. She went pink from the collar of the dress up." },
          { t: 'p', text: "“You can’t just *give* me the scoreboard. I have to *take* it.”" },
          { t: 'p', text: "“Then take it.”" },
          { t: 'p', text: "She took it. She took it off the salt shaker with two fingers, like a card from a dealer, and held it against her chest with both hands. “Fine. It’s taken. It was *contested.*”" }
        ] },
      { tag: 'Her sentence', text: "I LIKE YOU SO MUCH IT’S STUPID.",
        fx: { flag: { valHeart: 'stupid' } },
        blocks: [
          { t: 'p', text: "*I LIKE YOU SO MUCH IT’S STUPID.*" },
          { t: 'p', text: "It was her own sentence, from last Sunday night, in his capitals. She read it twice. She did not do a voice." },
          { t: 'p', text: "“You wrote it down,” she said." },
          { t: 'p', text: "“You said it. It seemed like it ought to be on file.”" },
          { t: 'p', text: "She held the heart against her chest with both hands, and for a second she did not say anything at all." }
        ] }
    ] },
    { t: 'p', text: "There was a dish towel at her place with something standing up under it. She looked at him. He nodded. She lifted the towel off by one corner." },
    { t: 'p', text: "It was a bowling trophy. A gold plastic man stood on a block of imitation marble with one arm drawn back and a ball in it, and his whole face set on some far lane. The plate on the base said 1988. Over the rest of the plate there was white athletic tape, and on the tape, in marker:" },
    { t: 'p', text: "***FLIP CUP — LAMBDA NU INVITATIONAL — K. ARNETT — 7-0.***" },
    { t: 'p', text: "She laughed until she had to sit down, and she was sitting down already. She went sideways off the chair. The staff got hold of the chair back in time, and of her elbow, and held on to both until it passed. It took a while. Twice she got as far as “seven and—” and went off again. She had tears on her face, and she was holding the bowler round the middle like a microphone." },
    { t: 'p', text: "“He’s so *focused,*” she said, when she could. “Look at him. He doesn’t even know it’s flip cup. He thinks he’s still *bowling.*”" },
    { t: 'if', cond: "f.valPlan === 'lounge'", then: [
      { t: 'p', text: "“Is that a sanctioned result?” Trevor said, from the door, where he had no business. “I’m asking as the guy who does the signs.”" },
      { t: 'p', text: "“It has been entered in the floor ledger,” Lincoln said, without turning round. “Seven to nothing. Condition on receipt: humiliating.”" }
    ], else: [
      { t: 'p', text: "“Is that a sanctioned event?” Brick said, from the doorway. He asked it heavily, like a man who had lately been removed from an office and missed the paperwork. “The invitational. I don’t remember sanctioning an invitational.”" },
      { t: 'p', text: "“It’s on the clipboard,” Teo said, without turning round. “Seven to nothing. I was there. I wrote it down while it was happening to him.”" }
    ] },
    { t: 'p', text: "Then she turned it over. She turned everything over; she always had. On the bottom of the marble there was a round orange sticker from the thrift store on the west side. It said *$3.*" },
    { t: 'p', text: "She went quiet for a second." },
    { t: 'p', text: "“You *bought* me this.”" },
    { t: 'p', text: "“It was three dollars.”" },
    { t: 'p', text: "“You went to a *store.* You saw a bowling guy and you thought of me and you paid *money.*” Her eyes were wet again, and it was not the laughing now. She was not embarrassed about it. She did not look round to see who was watching, though a number of people were. “Nobody’s ever bought me a trophy. I had to *win* all mine.”" },
    { t: 'p', text: "Nobody made a speech. She turned the bowler right side up and set him down by her plate, facing her, and moved the candle an inch so that he had the light." },
    { t: 'p', text: "Then she sat back and looked the room over. Something came up into her face that he had not seen since Wednesday noon, and he found he had been waiting for it. She took a sip of her Vernors, and held it in her mouth, and swallowed. When she spoke it was through her nose, in the voice of a woman who wrote about restaurants for a newspaper and had not enjoyed one since the seventies." },
    { t: 'p', text: "“The room,” she said, “is *intimate.* One is seated near enough to the kitchen to hear the chef refuse to meet one. The linen is a fitted sheet. I can see the elastic. The service is attentive to the point of *surveillance.*” She turned her head slowly toward the door, and several people there found something to look at. “The centerpiece is an athlete at the height of his powers. Four stars. I have not been asked to leave.”" },
    { t: 'p', text: "It was the best one she had ever done, and she knew it, and she grinned at him across the candles in her own face." },

    { t: 'p', text: "The first course came under a pot lid. {{f.valPlan === 'lounge' ? 'Lincoln carried it from the windowsill with the towel wrapped round the handles, and it had been made in a rice cooker, which he did not conceal.' : 'Teo carried it from the pantry door, where it had been handed out to him by an arm in a flannel sleeve.'}} He lifted the lid at the table. It was exactly what it said it was. It was very orange, and it steamed." },
    { t: 'p', text: "“Blue box,” Kelsey said, with her eyes shut. “That’s real blue box. Somebody used the whole butter.” She ate four forkfuls without a word, which with her was a review. Then she tapped the menu. “And the second one. For the table.”" },
    { t: 'if', cond: "f.valPlan === 'lounge'", then: [
      { t: 'p', text: "Lincoln came back to the table after exactly two minutes. He had timed it. “How are the first few bites tasting? I am required to ask. I read that it is asked.”" },
      { t: 'p', text: "“Orange,” Kelsey said. “In a good way.”" },
      { t: 'p', text: "“The kitchen will be told.” He went to the windowsill and told the rice cooker." }
    ], else: [
      { t: 'p', text: "Teo came back to the table after exactly two minutes. He had timed it. “How are the first few bites tasting? I’m supposed to ask. It’s on here.”" },
      { t: 'p', text: "“Orange,” Kelsey said. “In a good way.”" },
      { t: 'p', text: "He went and said so to the pantry door. “Tell her it’s got the whole stick in it,” said the door. He came back and told her, word for word, though she was nine feet away and had heard." }
    ] },
    { t: 'p', text: "The second one came, with the hot dogs cut into coins. After it, on a plate of its own, came the salad." },
    { t: 'choice', id: 'e7m8_pickle', style: 'action', prompt: "*The salad course. How did the kitchen plate it?*", options: [
      { tag: 'Classic', text: "A dill spear, plated.",
        fx: { flag: { valPickle: 'spear' } },
        blocks: [
          { t: 'p', text: "It was a single dill spear, laid on the diagonal across a saucer, with nothing else on the saucer at all." }
        ] },
      { tag: 'Elegant', text: "Bread-and-butter chips, fanned.",
        fx: { flag: { valPickle: 'chips' } },
        blocks: [
          { t: 'p', text: "It was nine bread-and-butter chips, fanned round the rim of a saucer like a hand of cards. Somebody had counted them." }
        ] },
      { tag: 'Bold', text: "One whole pickle, on a dinner plate, with a steak knife.",
        fx: { flag: { valPickle: 'whole' } },
        blocks: [
          { t: 'p', text: "It was one whole pickle, alone in the middle of a dinner plate, with a steak knife laid beside it." }
        ] }
    ] },
    { t: 'p', text: "She dealt with it ceremoniously, and gave him the bigger share on the point of her fork, and looked up gravely at the staff." },
    { t: 'p', text: "“It’s a *pickle,*” she said." },
    { t: 'p', text: "“Yes, ma’am,” said {{f.valPlan === 'lounge' ? 'Lincoln' : 'Teo'}}, and wrote it down." },
    { t: 'p', text: "They ate. It was the first long talk they had had since the bench, and it went easily, the way it had gone in January before either of them had anything to be careful of. She told him about Galentine’s. Bree’s constitution had run to eleven articles and one amendment, which was about syrup, and nine girls had signed it, and the waffle iron had tripped a breaker on the second floor during the preamble." },
    { t: 'p', text: "He told her about the library in the basement, and the brass tags, and an old man in Fort Wayne who shelved books by the room they had been read aloud in. She stopped eating to hear that. She said it was the best system she had ever heard of, and that she was going to do her classroom that way, and that Mrs. Dunlap would have a stroke." },
    { t: 'p', text: "“Five days,” she said. “Till you’re a real one. I’m still bringing donuts. I priced it. For a pledge class of one I can get the good kind.”" },
    { t: 'p', text: "“Did you spend Mom’s five dollars?”" },
    { t: 'p', text: "“It’s in my wallet.”" },
    { t: 'p', text: "“You have to *spend* it. It’s for a pop. If you don’t spend it she can tell. I don’t know how she can tell. Then she sends another one, and now you’ve got ten dollars and a problem.” She speared a coin of hot dog. “And Mamaw told the whole Sunday school about your shirt. The back of it. She said somebody raised that boy. She doesn’t say that. She said it about one of the Colts once.”" },
    { t: 'if', cond: "f.kRepair === 'road'", then: [
      { t: 'p', text: "She ate for a moment. Then, not looking up, and lightly, “I had my weird day already, by the way. It was yesterday, during waffles. It was like forty minutes. I’m telling you so you know I had it.”" },
      { t: 'p', text: "“Okay.”" },
      { t: 'p', text: "“Okay.” She looked up, and it was all there in her face, and it was all right. She pushed the last of the hot dogs across to his side of the dish with her fork, and went on about the breaker." }
    ] },
    { t: 'p', text: "{{f.valPlan === 'lounge' ? 'A second pot lid came and went. Lincoln refilled the paper cups without being asked, and stood off by the windowsill with his back half turned, as he had seen waiters do in a film.' : 'A second helping came out round the pantry door without anybody having ordered it. Herman B was given a coin of hot dog under the bedsheet, by her, and took it like a sacrament.'}}" },
    { t: 'p', text: "“I never had one of these,” Kelsey said. She had her chin on her fist. “A Valentine’s. Not a real one. In fourth grade a boy named Dustin gave me a card with a truck on it, and it said *you’re wheel-y great,* and then he wouldn’t look at me till June. That’s the list.” She turned her fork over on the plate. “I used to think it was a dumb holiday. I think I just thought that so I didn’t have to mind.”" },
    { t: 'p', text: "“How is it so far?”" },
    { t: 'p', text: "“There’s a *bowling* guy, Wes.” She said it as if he had not been paying attention. “There’s a pickle with a job. Your tie looks like it got in a fight. It’s the best one anybody ever had. I’m going to be telling this to third graders who didn’t ask.”" },
    { t: 'p', text: "He was happy." },
    { t: 'p', text: "When the plates had gone she reached down for the grocery sack. Her boots were not in it; he had those. There was a box in it, a small one, done up in the Sunday comics." },
    { t: 'p', text: "“Okay. Mine’s not a trophy. I didn’t know there’d be a trophy, I’d have brought a bigger box.” She put it in front of him. “Open it. No. Wait. Okay, open it.”" },
    { t: 'p', text: "There was a key ring in it. It was a catcher’s mitt, in real leather, stitched, about the size of his thumb, with a pocket in it you could have kept a pea in." },
    { t: 'p', text: "“Travis says you frame the low one good,” she said. “He said it at *dinner.* In front of Dad. Mom dropped a spoon.” She watched him turn it over. “You don’t have a mitt here. I thought you ought to have one on you.”" },
    { t: 'p', text: "“Do you miss it? Catching.”" },
    { t: 'p', text: "“Every spring.”" },
    { t: 'p', text: "“Travis said bring your own mitt. That’s him asking you back. That’s as good as he asks.” She nodded at the key ring. “So that’s your own mitt. Technically. Till you get a real one.”" },
    { t: 'p', text: "He got his keys out then and there, and worked the Accord’s key onto the ring, and the key to 4N-12. It took him a minute, with his thumbnail. She watched him do the whole thing, and did not help." },
    { t: 'p', text: "Under the key ring, flat in the bottom of the box, was a CD in a jewel case. She had done the track list by hand, in bubble letters, in four colors, and there was a title up the spine." },
    { t: 'p', text: "***OKAY. READ INTO THIS.***" },
    { t: 'p', text: "He looked at it. Then he looked at her." },
    { t: 'p', text: "“The other one said not to.”" },
    { t: 'p', text: "“The other one was January, kind of.” She was pink again, and she talked fast. “I mean it was February fifth, but it was *January* in my head. This is the new edition.”" },
    { t: 'p', text: "He read down the list. He knew four of the twelve. Two of them had been in her brother’s truck, and one was a hymn, and that one had an exclamation point after it." },
    { t: 'p', text: "There were twelve tracks. Track seven had a star beside it, in yellow, gone over twice. He did not ask about the star. He put his thumb over it, and she saw him do that, and looked at the bowler." },

    { t: 'if', cond: "f.valPlan === 'lounge'", then: [
      { t: 'p', text: "There was a knock at the lounge door. Isaiah put his head in. “Got a guy says he’s the entertainment. He’s on the list. I don’t know who put him on the list.” He let Naveen by, with a guitar, and three more people got in under his arm before he could shut the door. Then he stopped trying to shut it." }
    ], else: [
      { t: 'p', text: "Teo put the clipboard down. He went down on one knee beside the table, like a man about to propose to the dog, and came up from under the bedsheet with a guitar. It had been there the whole evening. Herman B had been lying on the strap." }
    ] },
    { t: 'p', text: "Kelsey sat straight up. “Do you know ‘Home’? The one with the whistling. Do you know the one with the whistling?”" },
    { t: 'p', text: "He knew the one with the whistling. Everybody she knew did, that winter. It had been in the Civic on Highway 46, on the first CD, and she had whistled the top of it at the windshield through the sleet with both hands on the wheel. There were two singers on it, a man and a woman, and they took it turn about, and in the middle they stopped singing and simply talked to each other for a while." },
    { t: 'p', text: "“Can you whistle?”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“Prove it.”" },
    { t: 'p', text: "He whistled two notes. They were the same note." },
    { t: 'p', text: "“Okay. You’re not whistling. That’s decided.”" },
    { t: 'p', text: "The guitar started. It was not complicated. She whistled the opening, clean and loud, an athlete’s whistle, and sang the woman’s lines in a voice with Franklin all through it. Then she pointed across the candles." },
    { t: 'p', text: "“You’re the guy. Do the guy.”" },
    { t: 'p', text: "“I can’t sing.”" },
    { t: 'p', text: "“I’ve stood next to you in *church,* I know what you can’t do. So talk it. He practically talks it anyway. *Go.*”" },
    { t: 'choice', id: 'e7c10_duet', style: 'action', prompt: "*The guitar comes round to the man’s half. The whole doorway is looking at you.*", options: [
      { tag: 'Commit', text: "Speak his half. Loud. To her face.",
        fx: { flag: { duetHow: 'commit' } },
        blocks: [
          { t: 'p', text: "He did it to her face. He did not sing a note of it. He spoke the man’s half across the table, level and loud and in time, like a foreman reading out a verdict, and he looked straight at her the whole way through. He did not hurry a word." },
          { t: 'p', text: "Somewhere in the second line it stopped being only funny. She had gone still, with her mouth open and her eyebrows up. Then her turn came, and she got it in on time." },
          { t: 'p', text: "When they came to the place where the two of them talk, he talked. He told her, in the rhythm of it, about a flip-cup table. She answered him about a boy who asked for best of fifteen. Neither of them had planned it." },
          { t: 'if', cond: "f.valPlan === 'lounge'", then: [
            { t: 'p', text: "The chorus came in from the hall. The door had gone altogether; Isaiah had stepped aside with his arms still folded and was singing bass. It was thirty voices, the whole of 4 North and some of 5, and Bree’s was on top of all of them, flat and joyful. Kelsey was laughing too hard to sing her own part, and she sang it anyway." }
          ], else: [
            { t: 'p', text: "The chorus came in from the dining-room doorway. It was thirty voices, the whole house, and Brick’s was among them, a big slow one, a half-beat behind and getting every word. Kelsey was laughing too hard to sing her own part, and she sang it anyway." }
          ] }
        ] },
      { tag: 'Mumble', text: "Get through it, to the plate.",
        fx: { flag: { duetHow: 'mumble' } },
        blocks: [
          { t: 'p', text: "He got through it. He spoke the man’s half down into the macaroni dish, in time, at about the level he used for telling a waitress his order. The tops of his ears were hot. The doorway was kind about it, and that made it worse." },
          { t: 'p', text: "Kelsey reached across the candles. She took his chin in her hand and turned it up." },
          { t: 'p', text: "“At *me,*” she said. “I’m the one you’re talking to.”" },
          { t: 'p', text: "The guitar came round again. There was one line of his left. He said it at her, plainly, with her hand still under his jaw, and that one landed. He watched it land. She let go of his chin and sat back, and missed her own entrance by a full bar." },
          { t: 'p', text: "{{f.valPlan === 'lounge' ? 'The hall had the chorus by then, thirty voices through a door Isaiah had stopped trying to hold, with Bree on top of all of them.' : 'The doorway had the chorus by then, thirty voices, the whole house, with Brick a half-beat behind and getting every word.'}} Kelsey sang hers at last, over them, laughing." }
        ] },
      { tag: 'Delegate', text: "Make the staff do it.",
        fx: { flag: { duetHow: 'teo' } },
        blocks: [
          { t: 'if', cond: "f.valPlan === 'lounge'", then: [
            { t: 'p', text: "He looked at Lincoln. Lincoln looked at him, and understood, and handed him the Vernors to hold." },
            { t: 'p', text: "The sommelier did the man’s half. He did it to Kelsey, with the towel on his arm, in an accent he had invented for the purpose and which was not from Michigan either. He delivered each line like the description of a vintage. At the talking part he told her a short grave story about a rice cooker. The hall came apart. Naveen had to stop playing to wipe his eyes." }
          ], else: [
            { t: 'p', text: "He looked at Teo. Teo looked at him, and sighed, as a man does who is given more work." },
            { t: 'p', text: "The maître d’ did the man’s half. He did it to Kelsey, over the guitar, with the towel on his arm, in an accent that had started the evening as French and was by now from no country at all. He delivered each line like a special. At the talking part he told her, with feeling, about a clipboard. The doorway came apart. Sully had to sit down on the floor." }
          ] },
          { t: 'p', text: "Kelsey sang her part to him with her hand on her heart. Then she leaned across the table toward Wes, under the noise, with her eyes very bright." },
          { t: 'p', text: "“Coward,” she said. “I’ll get you at home.”" },
          { t: 'p', text: "{{f.valPlan === 'lounge' ? 'The chorus came in from the hall, thirty voices, with Bree on top.' : 'The chorus came in from the doorway, thirty voices, with Brick a half-beat behind.'}} He sang that much. Everybody could sing that much." }
        ] }
    ] },
    { t: 'p', text: "It went round three times, because nobody would let it stop. The whistling came back at the end, and by then half the room could do it and the other half was trying. {{f.valPlan === 'lounge' ? 'The red light shook on the ceiling. Somebody on the third floor knocked on a pipe, twice, and was ignored.' : 'Herman B came out from under the table at last, with his bow tie round under one ear, and barked on the beat.'}} Kelsey had one hand on the bowler’s head through the whole of it, as if he might be frightened." },
    { t: 'p', text: "Wes looked at her across the two candles, flushed, with her mother’s earrings swinging and her mouth pursed up to whistle. He did not think anything about it. He was just in it, all the way, with the rest of the room, and he could not have said when that had last been so." },

    { t: 'p', text: "She thanked everyone. It took some time. She thanked the staff by the name he had gone by, with both of his hands in hers. “Thank you, {{f.maitreName}}. I’m serious. That was the best restaurant I’ve ever been to, and I’ve been to the Red Lobster in Greenwood *twice.*”" },
    { t: 'if', cond: "f.valPlan === 'lounge'", then: [
      { t: 'p', text: "She thanked security. She stood in front of Isaiah in her heels and looked him in the eye, and thanked him for holding the door for as long as he had. He looked down at her. He had not uncrossed his arms all night." },
      { t: 'p', text: "“Ma’am,” he said." },
    ], else: [
      { t: 'p', text: "She thanked the chef. She went to the pantry door and did it through the wood, loudly, with her mouth near the crack: the butter, and the coins, and the pickle. There was no answer. Then a hand came round the edge of the door. It was a big hand, with a dish towel in it. It stayed for one second, and went back." },
      { t: 'p', text: "“Thank you!” Kelsey said, to where it had been." }
    ] },
    { t: 'p', text: "She would not let him carry the trophy. She put her coat on and wound the scarf, and changed back into her boots with the heels in the sack, and the mitt and the heart in her pocket. Then she took the bowler up in both hands and carried him out to the Accord herself, slowly, level, like a thing that could spill." },
    { t: 'p', text: "“Seven and oh,” she told him, on the way. “It’s in *writing.*”" },
    { t: 'p', text: "She would not hold him on her lap, either, in case of a sudden stop. She put him in the back seat, in the middle, and ran the belt across his marble base and clicked it. Then she got in front and turned all the way round in her seat to look at him there, gold and intent, with his arm drawn back, being driven through Bloomington at twenty miles an hour." },
    { t: 'p', text: "“He’s never been in a car,” she said. “You can tell.”" },
    { t: 'if', cond: "f.valPlan === 'lounge'", then: [
      { t: 'p', text: "By ten o’clock there was a sheet of paper taped up in the north stairwell, between the third floor and the fourth. It had been typed. *THE LOUNGE (4N). Food: 19. Decor: 11. Service: 30. “The pickle is the pickle.”* A photograph of the menu was on Lincoln’s wall by then as well, with six people tagged in it who had not been at the table." }
    ], else: [
      { t: 'p', text: "Later, when the card table was folded and the bedsheet was back on somebody’s bed, there was a plate on the floor of the back hall, outside the kitchen door. It was a dinner plate, and it was clean. A fork lay across it, squared. Nobody had seen him come out. By ten o’clock a photograph of the menu was on Teo’s wall, with six people tagged in it who had not been at the table." }
    ] },
    { t: 'if', cond: "(s['kelsey.bond'] || 0) < 20", then: [
      { t: 'set', fx: { stat: { 'kelsey.bond': 1 } } }
    ] },
    { t: 'set', fx: { log: "Sun Feb 14. Macaroni. A trophy. She found the sticker." } }
  ],
  next: 'teter_trophy'
});
