// S3E06 arnett_game — TIER-1 (Kelsey), SET PIECE part two, heat 0. Super Bowl XLIV in the Arnetts' front room.
// VERIFIED GAME FACTS ONLY: 10-0 after one (a field goal, then a touchdown); 10-6 at the half; The Who, "Baba O'Riley" in the
// medley; the Saints' onside kick to open the second half, recovered; the lead goes, comes back, goes; a late interception returned
// for a touchdown with the Colts driving to tie; 31-17. "Fourteen and oh" / "fourteen and two" / "nineteen and oh". No clock time
// on any play (scene time carries no clock, so phone items carry no stamp); no score spoken between 10-6 and the end; no player
// named but Peyton Manning. The four CORRECTIONS DESK items are VERBATIM from the sheet. No interior about the desk: the narration
// records that the phone lit and what it said. Jim does not text: "onside. guts." comes through Teddy (11; nothing but football).
// e6m6_teddy (teddyHalf wes|kelsey); e6c5_rick (rickPorch silence|back|dad; dad kelsey.family +1 clamp 6);
// e6c6_field (fieldReport dateline|ice|plain; a, b: kSawField, kelsey.ledger +1 clamp 6). bullpen and rickDad stingers.
// No "I love you" (Feb 20's). The car north is silent. No "bud" in this scene.
PART('arnett_game', {
  title: "Forty-Four",
  location: "The Arnetts’ · the front room, the porch, the driveway",
  time: 'Sun Feb 7, 2010 · Evening',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "There were two televisions. One was in the front room, in an oak cabinet with the family’s school pictures along the top of it, five to a row. The other was the set on the workbench in the pole barn. That one was for the smokers, and for Travis’s friends, who had come in three trucks and brought their own chairs. A path had been trodden between the two across the gravel, and people went back and forth along it with plates." },
    { t: 'p', text: "There were about thirty in the house. Rick had the ottoman. He had watched every game from it since the couch filled up with sons, Kelsey said. He sat on it now three feet from the screen, with his elbows on his knees and a cup in both hands, like a man at a fire. Tyler and Cody had the couch. Wes had been put at the end of it by Pam, who had pointed. Travis stood in the kitchen doorway with his arm in against his ribs. Mamaw Jean had the one good chair, and a blanket over her knees, and a rule: nobody swore before halftime." },
    { t: 'p', text: "Kelsey was on the floor between Wes’s knees, in the jersey, with her back against the couch and the back of her head against his leg. She was calling the game. She called the coin toss. She called a commercial with a baby in it and gave it a six. She had five dollars on the game with Lindsay, in marker, on the whiteboard on the refrigerator, under ARNETT V. ARNETT. Lindsay had taken the other team, on the principle that somebody in the family had to be an adult, and nobody had forgiven her. Peyton was asleep by the cabinet on a towel that somebody’s brother-in-law had brought as a joke. It was black and gold. He had not been told." },
    { t: 'p', text: "“Arnett is looking at this offensive line,” she said, in the low smooth voice, “and Arnett likes what she sees. These are large men. These men have eaten.” The commercials were watched too, in full, and judged aloud, and the judging was by acclamation. A talking animal got a nine from the couch. A car got nothing. Mamaw Jean gave a four to a man in his underwear and said that she was being generous." },
    { t: 'p', text: "“Say Peyton and nod,” Travis said, from the doorway, to nobody. Then he asked Wes three things about the season. He asked them one after another, flatly, like a man checking a level in three places." },
    { t: 'p', text: "Wes had read up. He answered the three of them, correctly, and added nothing." },
    { t: 'p', text: "“…Huh,” Travis said." },
    { t: 'p', text: "“Told you,” said Kelsey, without turning round. “He loves finding stuff out.”" },
    { t: 'if', cond: "f.bullpen === 'caught'", then: [
      { t: 'p', text: "Wes sat back. There was a place on his breastbone, the size of a baseball, that knew when he did." }
    ] },
    { t: 'p', text: "The first quarter was joy. It was a field goal, and then a touchdown, and Kelsey called both. The room went up all together. A cousin fell over the dog. Mamaw Jean beat on the arm of the good chair with her flat hand." },
    { t: 'p', text: "**Ten to nothing.** Rick was standing on the ottoman. He was a big man and it was not a big ottoman. He had his cup over his head, and he was saying one word again and again, and the word was *Peyton.* Nobody told him to get down. The dog had woken at his name. He looked up at Rick for a moment, and went back to sleep on the wrong towel." },
    { t: 'p', text: "Wes’s phone was on the cushion by his knee, face up. It lit." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "The desk is in a room with forty women and one television. It has been asked to care about a 'Peyton.' It is attempting to." }
    ] },
    { t: 'p', text: "He read it where it lay, with the phone low. He did not turn it over, and he did not hold it up. Kelsey’s head was against his knee, and she was explaining a holding call to a second cousin with both hands. He put the phone back on the cushion and passed the chips to Cody, who had put out his hand for them without looking." },

    { t: 'p', text: "**Ten to six** at the half. Nobody in the room was worried, and several people said so, more than once." },
    { t: 'p', text: "Halftime at the Arnetts’ was a second dinner. Things came out of the oven that had not been mentioned before. Wes was sent for the ice, since the ice was his, and found that somebody had been into the left cooler without closing it, and closed it, and felt about that as a man feels about his own fence." },
    { t: 'p', text: "His phone rang in the middle of the nachos. It was *HOME.* That meant the landline in Carmel, and at this hour of this day it meant one person." },
    { t: 'choice', id: 'e6m6_teddy', style: 'action', prompt: "*HOME. It is halftime in Carmel too.*", options: [
      { tag: 'Take it', text: "Take Teddy’s call himself.",
        fx: { flag: { teddyHalf: 'wes' } },
        blocks: [
          { t: 'p', text: "He took it out to the side door, by the coat hooks, with a finger in his other ear." },
          { t: 'p', text: "“*Wes.* Okay. The two-minute drill.” Teddy was out of breath. He had a theory, and the theory had three parts and a diagram, and he drew the diagram aloud. Wes listened to all of it. It was not a bad theory. He said so." },
          { t: 'p', text: "“I *know.* Dad said hm.” There was a pause, in which a bigger question had come up. “Are her brothers big?”" },
          { t: 'p', text: "“One of them’s a deputy.”" },
          { t: 'p', text: "Nobody spoke in Carmel. It was a silence of pure respect." },
          { t: 'p', text: "“Like a real one?”" },
          { t: 'p', text: "“He’s got the boots on right now.”" },
          { t: 'p', text: "“*Okay,*” Teddy said, faintly, and then, “Mom says I have to go, it’s starting,” and was gone." }
        ] },
      { tag: 'Hand it over', text: "Hand the phone to Kelsey.",
        fx: { flag: { teddyHalf: 'kelsey' } },
        blocks: [
          { t: 'p', text: "He answered it, and said, “Hang on,” and put it down over his knee into her hand." },
          { t: 'p', text: "“Is this *Teddy?*” She was up on her knees at once. “Teddy, it’s Kelsey. Your brother’s sitting here not eating.” She listened. “The two-minute drill. Okay. Go. No, I’ve got time, it’s halftime, go.”" },
          { t: 'p', text: "She got all three parts of the theory. She said “*Right,*” at the places where it was right, and at one place she said, “No, see, but then who’s got the flat,” and there was a long, shaken silence on the other end. Wes could hear his brother’s whole voice from the couch, small and fast. Teddy was hers inside a minute." },
          { t: 'p', text: "“Have I ever *caught?* No. I’ve *dug.* It’s harder.” She listened again, grinning. “It is *so.* Ask him. Okay. Okay, go, your mom’s right. Bye, Teddy!”" },
          { t: 'p', text: "She handed the phone back up. “He asked if my brothers were big. I said one’s a deputy. He didn’t say anything for like five seconds.”" }
        ] }
    ] },
    { t: 'p', text: "The Who were on the television when he looked up. They were small figures on a stage in the middle of the field, in a great deal of light. They played pieces of several things. Then there was a synthesizer, going round and round, and it was “Baba O’Riley.”" },
    { t: 'p', text: "Rick Arnett had not sung in church in thirty years. He knew every word of this. He sang it at the television, from the ottoman, in a baritone nobody had warned Wes about, and at the place where the drums come in he hit his own knee on the beat." },
    { t: 'p', text: "“*Richard,*” Pam said, in the doorway, with a dish towel." },
    { t: 'p', text: "He stopped. He was the color of the Colts flag in reverse. He looked at the towel, and his wife, and the screen. Then he went on with it, a little lower, because the song was not over." },
    { t: 'p', text: "A plate came in front of Wes from the left. It had ham on it, and a roll, and something with noodles. Cody was holding it. He did not say anything, and he did not look away from the television. He held the plate out until it was taken." },

    { t: 'p', text: "The second half opened, and the ball did not go deep." },
    { t: 'p', text: "It went a little way, along the ground, and the wrong men were running at it. The room understood before the announcers had finished saying what it was. There was a pile, and it took a long time to come apart, and when it had the ball belonged to the men in white." },
    { t: 'p', text: "Nobody spoke. Travis had come one step in from the doorway." },
    { t: 'p', text: "“Well,” Mamaw Jean said, “that’s not *nice.*”" },
    { t: 'p', text: "“It’s legal,” said Cody, from the couch. He wrote tickets for a living. “I looked it up once.”" },
    { t: 'p', text: "“It’s still not nice,” said Mamaw Jean." },
    { t: 'p', text: "The phone lit on the cushion." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Query: what is an onside kick and why has the room stopped breathing." },
      { from: 'wes', text: "The kicking team is allowed to keep it if they get there first. They got there first." },
      { from: 'CORRECTIONS DESK', text: "Received. The desk withdraws its interest in the sport." }
    ] },
    { t: 'p', text: "He sent the one line with his thumb, down by his knee, and read the answer, and put the phone down. It lit again inside a minute. This was a different thread, and it had no capital letters in it." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'teddy', items: [
      { from: 'teddy', text: "dad says onside. guts. he said it to the tv" }
    ] },
    { t: 'p', text: "His father had said two words aloud to a television in Carmel, and an eleven-year-old had judged them worth sending forty miles. Wes looked at them for a second. Then he held the phone down where Kelsey could see." },
    { t: 'p', text: "“*Guts?*” She was outraged. “Tell your dad it’s *rude.* Tell him Mamaw said.”" },
    { t: 'p', text: "Pam came through with a pan of something and went round the room with it. She did not ask who wanted any. She put a square on every plate that had a bare place. Wes got two." },
    { t: 'p', text: "After that it slid. It did not go all at once. The lead went, and it came back for a few minutes, and the room came back with it, louder than before, to prove something. Then it went again. Nobody said the score aloud. The room got quieter a section at a time: the cousins first, and then the kitchen, and then the couch. Kelsey had stopped calling it. She had her arms round her knees and her chin on them. Tyler had not told the television anything for some time." },
    { t: 'p', text: "Brody had found Wes’s shoe again somewhere in the third quarter. He was asleep across it now, with his cheek on the laces. Amber came to get him and looked at Wes’s face, and at her father-in-law’s back, and left him where he was. It was not a time to be moving people." },
    { t: 'p', text: "Then it was late, and they were driving. It was a real drive, down the field, to tie it, and people who had gone to the kitchen came back and stood behind the couch. Kelsey had hold of Wes’s ankle. Rick had put his cup on the floor." },
    { t: 'p', text: "Peyton Manning threw the ball, and a man in a white jersey stepped in front of it." },
    { t: 'p', text: "He ran the other way with it. He ran for a long time. There was nobody near him, and the camera stayed on him the whole way, and the whole way nobody in the Arnetts’ front room said one word." },
    { t: 'p', text: "Rick stood up off the ottoman. He picked his cup up off the floor and set it on top of the television, carefully, on a coaster. He went out the front door in his shirtsleeves. The storm door shut behind him on its spring." },
    { t: 'p', text: "Nobody followed him. Nobody looked at the door. They had all seen him do it before, in other years, and they let him have it, as they let him have the ottoman." },
    { t: 'p', text: "Wes sat for a minute. Then he took Kelsey’s hand off his ankle, and put it on her own knee, and got up. She looked up at him. Her eyes were already wet. She did not stop him." },
    { t: 'p', text: "He went out as he was. The cold took hold of the wet place on his collar, where he had been sweating in a room with thirty people in it, and the storm door shut behind him too." },
    { t: 'p', text: "The thermometer on the porch post said fourteen. Rick had both hands on the rail. He was looking at the truck in the drive, the one with his name on the door, and his breath went out in front of him and hung there. Wes went and stood beside him." },
    { t: 'choice', id: 'e6c5_rick', style: 'dialogue', prompt: "*Fourteen degrees. A man in his shirtsleeves, looking at his own truck.*", options: [
      { tag: 'Stay', text: "Stand there and say nothing.",
        fx: { flag: { rickPorch: 'silence' } },
        blocks: [
          { t: 'p', text: "He stood there. He put his hands on the rail too, which was cold enough to feel through to the bone, and he looked at the truck. It was about two minutes. A dog barked across the field at some other house where a game had been on." },
          { t: 'p', text: "“Fourteen and oh,” Rick said, at last, to the yard. “They were fourteen and oh, and they sat him down.”" },
          { t: 'p', text: "“Yes, sir.”" },
          { t: 'p', text: "“You don’t have to stand out here.”" },
          { t: 'p', text: "“I know.”" },
          { t: 'p', text: "Rick nodded. He stayed a little longer, and Wes stayed with him, and then they went in together." }
        ] },
      { tag: 'Comfort', text: "“They’ll be back.”",
        fx: { flag: { rickPorch: 'back' } },
        blocks: [
          { t: 'p', text: "“They’ll be back.”" },
          { t: 'p', text: "Rick breathed out through his nose. It made a long plume." },
          { t: 'p', text: "“They always say that,” he said. “Sometimes it’s even true.”" },
          { t: 'p', text: "He took one hand off the rail and clapped it down on the back of Wes’s neck, once, hard. He did that to his sons. It was like being hit with a warm board. Then he left the hand there a second, and took it away." }
        ] },
      { tag: 'Truth', text: "“My dad would’ve gone outside too.”",
        fx: { flag: { rickPorch: 'dad' } },
        blocks: [
          { t: 'p', text: "“My dad would’ve gone outside too.”" },
          { t: 'p', text: "Rick turned his head." },
          { t: 'if', cond: "f.rickDad === 'birdhouses'", then: [
            { t: 'p', text: "“The birdhouse man.”" }
          ], else: [
            { t: 'if', cond: "f.rickDad === 'knees'", then: [
              { t: 'p', text: "“The knee man.”" }
            ], else: [
              { t: 'p', text: "“The surgeon.”" }
            ] }
          ] },
          { t: 'p', text: "“He goes and stands in the garage.”" },
          { t: 'p', text: "“Does it help?”" },
          { t: 'p', text: "“He says it doesn’t. He goes every time.”" },
          { t: 'p', text: "Rick laughed. It was once, low down, and it sounded like a furnace catching. He looked at the truck again, and the laugh was still on his face." },
          { t: 'p', text: "“Tell him the porch is colder,” he said. “It’s better.”" }
        ] }
    ] },
    { t: 'if', cond: "f.rickPorch === 'dad' && (s['kelsey.family'] || 0) < 6", then: [
      { t: 'set', fx: { stat: { 'kelsey.family': 1 } } }
    ] },
    { t: 'p', text: "Rick got to the storm door first. He pulled it open and stood back against it and held it, and Wes went in under his arm, as Mamaw Jean had gone in under Wes’s at the church. Pam was in the kitchen doorway with the dish towel. She saw which of them was holding the door." },

    { t: 'p', text: "**Thirty-one to seventeen.** The other team was on the screen with its arms up, and somebody turned the sound down." },
    { t: 'p', text: "Kelsey cried. She had held it off for a quarter, and now she let it go. She cried with her whole face, out loud, as she laughed. Then she heard herself. She heard an Arnett sobbing on a carpet over a football game, and she began to laugh at it, and could not stop the crying either, so that she was doing both. She turned round on her knees and wiped all of it on his sleeve, both eyes and her nose. Then she drew back and looked at the sleeve." },
    { t: 'p', text: "“Sorry. I ruined the white one.”" },
    { t: 'p', text: "“It was for church. Church is over.”" },
    { t: 'p', text: "“*Nineteen and oh* in my *heart,*” she said, to the room, with her voice gone to pieces." },
    { t: 'p', text: "“Fourteen and two,” Tyler said. He did not turn his head." },
    { t: 'p', text: "She threw a pillow at the back of it. It hit. It was the only thing Tyler had said to the room all night that was not about the defense, and he took the pillow and put it behind his own back and kept it." },
    { t: 'p', text: "Lindsay did not say anything. She only held out her hand, low, palm up. Kelsey looked at it. Then she got a five out of her shoe, folded very small, and put it there. “Arnett pays her debts,” she said, thickly. “Arnett is not *happy* about it.” Mamaw Jean reached over, took the five out of Lindsay’s hand, and put it in her own purse, and that was the end of it." },
    { t: 'p', text: "The room began to come apart, slowly, as a room does after a service. Pam was already wrapping. It was what she did about a loss: she tore foil, and she wrote names on it in marker, and nobody was going to leave that house with empty hands either. Travis’s friends came in from the barn in a line with their chairs folded under their arms. Each of them stopped at the ottoman and said something short to the man on it, and Rick nodded at each." },
    { t: 'p', text: "“Next year,” one of them said." },
    { t: 'p', text: "“Next year,” Rick said. It was said as a thing is said in church, and it got the same answer round the room." },
    { t: 'p', text: "The phone lit on the cushion, and then, a minute after, it lit again." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "The desk regrets the outcome on the source's behalf and on behalf of a state it has lived in since August." },
      { from: 'CORRECTIONS DESK', text: "File from the field, Kincaid." }
    ] },
    { t: 'choice', id: 'e6c6_field', style: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', prompt: "*The desk wants copy. Kelsey is blowing her nose on a napkin, eight inches from the screen.*", options: [
      { tag: 'Dateline', text: "The dateline, the score, the mother.", sms: "FRANKLIN, Ind. — Saints 31, Colts 17. A church, a family and a football game, in that order. The mother can cook. More by voice.",
        fx: { flag: { fieldReport: 'dateline', kSawField: true } },
        blocks: [
          { t: 'p', text: "He typed it where he sat, with the phone on his knee, and she read it over his arm as it went. She could not have helped it, and he had not tried to make her." },
          { t: 'p', text: "“Are you *reporting* us?” She had stopped crying. She was delighted. She took hold of his wrist to keep the screen still. “To the Ethels girl? Is that the study group thing? Put that I cried. No. Don’t put that I cried.” She read it again to the end. “Put that Mom can cook. Good. You got that. *Mom!* You’re in the *paper!*”" }
        ] },
      { tag: 'The job', text: "The state, and the ice.", sms: "FRANKLIN — A state was asked to sit through it and has. The correspondent was given a job. Ice.",
        fx: { flag: { fieldReport: 'ice', kSawField: true } },
        blocks: [
          { t: 'p', text: "He typed it where he sat, with the phone on his knee, and she read it over his arm as it went. She could not have helped it, and he had not tried to make her." },
          { t: 'p', text: "“*Correspondent.*” She said it through her nose, into the napkin. She was charmed by it, and it showed all over her wet face. “She’s going to think we made you work.”" },
          { t: 'p', text: "“You did.”" },
          { t: 'p', text: "“We *did.*” She was laughing again. “You did the trash. Nobody even told you the trash. Put the trash.”" }
        ] },
      { tag: 'Plain', text: "Plain, from the porch.", sms: "Franklin. 31-17. I'm all right. They're not.",
        fx: { flag: { fieldReport: 'plain' } },
        blocks: [
          { t: 'p', text: "He did not answer it on the couch. There was a cooler to go out, and he took it, and set it down on the porch boards under the thermometer. He sent it from there, with his thumb going stiff, by himself. Nobody saw the screen. Through the front window he could see the back of Kelsey’s head, and Lindsay down on the carpet beside her with an arm round it." }
        ] }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Entered. The desk will take the rest by telephone." }
    ] },
    { t: 'if', cond: "f.kSawField && (s['kelsey.ledger'] || 0) < 6", then: [
      { t: 'set', fx: { stat: { 'kelsey.ledger': 1 } } }
    ] },

    { t: 'p', text: "Then there were coats. The porch light was on and the yard was full of engines warming, each with its own cloud. People who had come in trucks went away in them, slowly, with their arms out the windows, as from a funeral where the food had been good." },
    { t: 'p', text: "Pam came down the steps after him with a plate. It was done up in foil, and it weighed about what a brick does. She gave it to him. Then she produced a second one from behind it." },
    { t: 'p', text: "“That’s for the floor. Kelsey says there’s a floor.” She hugged him. It was the same hug as on the church steps, sudden and complete. This time he knew how to stand for it, and he had both arms. “You come back and eat.”" },
    { t: 'p', text: "“Yes, ma’am.”" },
    { t: 'p', text: "“I mean it. Mostly.” She shook her head and went up the steps." },
    { t: 'p', text: "Mamaw Jean was being walked out to Pam’s car on Tyler’s arm. She stopped the whole procession at Wes, and took hold of his cuff, and turned the sleeve to the porch light. It had mascara on it, and a good deal else." },
    { t: 'p', text: "“That was a nice shirt,” she said. “This morning.” She let go of it. “Cold water. Not hot. Hot sets it.”" },
    { t: 'p', text: "“Yes, ma’am.”" },
    { t: 'p', text: "“I’ll look at it next time,” said Mamaw Jean, and went on to the car." },
    { t: 'p', text: "Lindsay’s car was beside the Accord with the window down and the beagle sitting up in the back seat. “Thursday,” she said. “My kitchen. I’m doing your neckline. I can’t look at it.” She put the window up on whatever he said." },
    { t: 'if', cond: "f.bullpen === 'caught'", then: [
      { t: 'p', text: "Travis was backing the white truck round. He stopped it level with them and looked down from the cab." },
      { t: 'p', text: "“Bring your own mitt,” he said, and drove on to the barn." }
    ], else: [
      { t: 'p', text: "Travis was backing the white truck round. He did not stop it or look down. But somebody had been out to the Accord before them, and the catcher’s mitt was sitting on the hood, pocket up, with a little frost on it already. Wes picked it up. He stood holding it for a moment, and then he put it on the back seat." }
    ] },
    { t: 'p', text: "Cody went by in a county cruiser that he was not supposed to have taken home. He lifted two fingers off the wheel. Tyler shut Mamaw’s door for her and got into his own car, and said nothing to anybody. On the porch Rick had his coat on at last. He raised one hand, flat, and held it up." },
    { t: 'p', text: "Wes backed out. Rick’s hand was still up when the Accord got to the road." },
    { t: 'p', text: "She had her feet on the dash by then and the jersey pulled down over her knees, with a foil plate in her lap and the other on the floor. She reached out and turned the radio off, at the end of the driveway, herself. Then she counted on her fingers." },
    { t: 'if', cond: "f.bullpen === 'caught'", then: [
      { t: 'p', text: "“**Three out of four and the dog,**” she said. Her voice was thick. “That’s a good day for a new guy. Tyler’s a project.”" }
    ], else: [
      { t: 'p', text: "“**Two out of four and the dog,**” she said. Her voice was thick. “Travis is a week. Tyler’s a project.”" }
    ] },
    { t: 'p', text: "“Which was your dad?”" },
    { t: 'p', text: "“Dad’s not in the four. Dad’s the *judge.*” She put her head against the window. “He held the door. Mom told me in the kitchen. She told me *twice.*”" },
    { t: 'p', text: "The road north had nothing on it, and the car had nothing on in it. The fields were blue on either side and the sky had cleared. Before Bargersville she was asleep against the glass, with her mouth a little open and her hand on his knee. It had got there before she went, and it stayed." },
    { t: 'p', text: "He drove. He was tired, and he was full. He had been all day in a place where people handed him things. He was happy. He drove with the window down an inch to stay awake, and did not turn the radio back on." },
    { t: 'set', fx: { log: "Sun Feb 7. Saints 31, Colts 17. Rick held the door." } }
  ],
  next: 'lot_dateline'
});
