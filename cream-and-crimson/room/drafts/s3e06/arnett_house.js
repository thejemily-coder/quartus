// S3E06 arnett_house — TIER-1 (Kelsey), SET PIECE part one, heat 0. The Arnetts', Sunday afternoon. He is handed things and takes
// every one. Arnetts are funnier than Kincaids and know it; nothing satirizes HVAC, casseroles or the town; money is not discussed;
// nobody apologizes for the house. Wes never says "teach". Cody's plates line is ONE line (red herring by design; about Wes's own
// sealed matter; never followed up). Travis gives no speech. "'Sup" is Tyler's only word unless tried.
// e6m3_campaign (lindsayCampaign let|oversold); e6c2_father (rickDad knees|surgeon|birdhouses; birdhouses kelsey.family +1);
// e6c3_bullpen FORK inline (bullpen caught|declined; caught kelsey.family +1); e6c4_plates (platesJoke laughed|ticket|nothing);
// e6m4_tyler (tylerTry tried|left); e6m5_brody (brodyLeg stays|handed). Fixed: kelsey.family +1; wes.want +1 (clamp 12).
// Every kelsey.family award is clamped at the E6 stop of 6. "Chicken Fried" is the kitchen radio (title only).
// DEVIATION (reported): e6m4_tyler's question names no player ("the end with the ankle"), to honor audit §11 "no player named
// but Peyton Manning" episode-wide. "bud" not used in this scene.
PART('arnett_house', {
  title: "A Job",
  location: "The Arnetts’ · a county road east of Franklin",
  time: 'Sun Feb 7, 2010 · 12:15 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The Arnetts lived four miles east of the square, on a county road that had a number for a name. It was a brick ranch with a gravel drive, and the drive had been plowed square to its edges by somebody who owned the plow. Behind the house there was a pole barn the size of the house. A white truck stood in front of the barn. On its door it said **ARNETT & SONS HEATING & AIR,** with a telephone number, and under the number was a furnace in black paint with a little window of flame." },
    { t: 'p', text: "“Travis drew that,” Kelsey said. “In 1998. He was thirteen. Dad was going to get it done right when there was money, and then everybody in the county knew the furnace.”" },
    { t: 'p', text: "She changed in the car, in the driveway, with the engine off. She gave notice first. “Arnett is going for the record. You can look. Don’t *help.*” The coat came off, and the dress went up over her head with the scarf still in it. For about two seconds there was a girl in a slip in the passenger seat of his car. Then there was a blue jersey with a white **18** on it, front and back. It had been Travis’s. It came to her knees. She got a pair of sweatpants on underneath it without his seeing how." },
    { t: 'p', text: "“Eleven seconds. That’s with a scarf.” She folded the dress in four. “Church clothes, game clothes. Okay. Now you can meet people.”" },
    { t: 'p', text: "They went in by the side door, and it was a kitchen, and it was full. He counted nine people and stopped counting. There was a crockpot plugged in at every outlet he could see. He had one arm out of his coat when Pam Arnett put a casserole dish into his hands. It was heavy and it was hot through the towel." },
    { t: 'p', text: "“Table. By the rolls. Not on the cloth, there’s a trivet.”" },
    { t: 'p', text: "He took it to the table. He found the trivet. When he turned round there was a stack of plates waiting for him, held out by a woman he had not met, and after the plates a gallon of sweet tea. Nobody said it. He had it by the third trip all the same: in that kitchen nobody stood with empty hands. He was handed things all afternoon, and he took every one of them." },

    { t: 'p', text: "Lindsay was at the kitchen table. She had a small boy on two telephone books with a bath towel round his neck, and the long scissors going, and a radio on the windowsill behind her was playing “Chicken Fried” to nobody. She saw Wes come by with the tea and pointed the comb at him." },
    { t: 'p', text: "“That’s him. I told you. Mom, didn’t I tell you? Look at that neckline, I did that.” She turned the boy’s head to the front with two fingers. “The left side’s a work in progress. Don’t look at the left side.”" },
    { t: 'p', text: "She had been campaigning for nine days. He could tell, because everybody in the kitchen had turned to look at his left side." },
    { t: 'choice', id: 'e6m3_campaign', style: 'dialogue', prompt: "*She has the floor, and the scissors.*", options: [
      { tag: 'Let her', text: "Let Lindsay campaign.",
        fx: { flag: { lindsayCampaign: 'let' } },
        blocks: [
          { t: 'p', text: "He stood with the tea and let her. It was a good campaign. She had the ironed shirt in it, and the tenth question, and a thing he had said about his sister that he had forgotten saying. She worked up to the end of it without once stopping the scissors." },
          { t: 'p', text: "“And he dug a car out with a *dustpan,* Dad. Out of a drift. There’s a picture.”" },
          { t: 'p', text: "“I saw the picture,” Rick said, from the far end of the kitchen. He said it to the coffee." }
        ] },
      { tag: 'Modest', text: "“She’s overselling me.”",
        fx: { flag: { lindsayCampaign: 'oversold' } },
        blocks: [
          { t: 'p', text: "“She’s overselling me.”" },
          { t: 'p', text: "Lindsay’s scissors came up and pointed at him across the boy’s head. She looked round at the whole kitchen in triumph." },
          { t: 'p', text: "“See? See that? That’s what I said he’d say. I said, he’s going to stand there holding something and say I’m overselling him.” She went back to the hair. “I’m not. I undersold the dustpan.”" }
        ] }
    ] },
    { t: 'p', text: "Something moved under the table. It was a beagle, old, white in the muzzle, lying on a folded towel between the chair legs. It had one eye open, and the eye was on Wes’s shoes." },
    { t: 'p', text: "“That’s Peyton,” Kelsey said, at his shoulder. “Okay. This is it. Say it and nod.”" },
    { t: 'p', text: "“Peyton,” he said, and nodded." },
    { t: 'p', text: "Nothing happened. The eye shut. Across the kitchen somebody’s uncle said, “Oof,” softly." },
    { t: 'p', text: "“Again. He’s deciding.”" },
    { t: 'p', text: "“Peyton.”" },
    { t: 'p', text: "The dog got up, in sections. He came out from under the table and stood over Wes’s left shoe and considered it for some time. Then he sat down on the foot, with all his weight, and sighed, and looked at the refrigerator." },
    { t: 'p', text: "“Prelim’s confirmed,” Lindsay said. She did not look up from the hair." },

    { t: 'p', text: "The kitchen ran on at one end into what had been a garage. The coffee was there, on a workbench that had been made into a counter, with the mugs on nails above it. Rick Arnett was there too, with his tie off and in his pocket. He poured himself a cup and held it without drinking. He looked at Wes, who had been sent for the creamer." },
    { t: 'p', text: "“**What’s your father do?**”" },
    { t: 'choice', id: 'e6c2_father', style: 'dialogue', prompt: "*It is the first thing he has asked you. He has had all morning to pick it.*", options: [
      { tag: 'Plain', text: "“He’s a doctor. He fixes knees.”",
        fx: { flag: { rickDad: 'knees' } },
        blocks: [
          { t: 'p', text: "“He’s a doctor. He fixes knees.”" },
          { t: 'p', text: "“Knees.” Rick looked down at his own. They had been up and down a good many basement stairs, with a good many furnaces. “I’ll keep him in mind.”" }
        ] },
      { tag: 'Exact', text: "“Orthopedic surgeon.”",
        fx: { flag: { rickDad: 'surgeon' } },
        blocks: [
          { t: 'p', text: "“Orthopedic surgeon.”" },
          { t: 'p', text: "Rick nodded, once, slowly. It took about as long as the two words had." }
        ] },
      { tag: 'Truth', text: "“He’s a surgeon. He builds birdhouses. He’s prouder of the birdhouses.”",
        fx: { flag: { rickDad: 'birdhouses' } },
        blocks: [
          { t: 'p', text: "“He’s a surgeon. He builds birdhouses. He’s prouder of the birdhouses.”" },
          { t: 'p', text: "Rick looked at him. It was the first time he had done it properly. In the church doorway he had looked at a boy his daughter had brought, and now he looked at Wes." },
          { t: 'p', text: "“What kind of joint’s he use?”" },
          { t: 'p', text: "Wes knew. He had held the pieces while the glue went on. “Rabbets at the corners. He cuts them on the table saw, and he glues them and puts two brads in. The floor he leaves loose. He clips the corners off it, so it drains.”" },
          { t: 'p', text: "“Cedar?”" },
          { t: 'p', text: "“Cedar. He won’t paint the inside.”" },
          { t: 'p', text: "“No. You don’t.” Rick listened to the whole answer, and for a little while after it." }
        ] }
    ] },
    { t: 'if', cond: "f.rickDad === 'birdhouses' && (s['kelsey.family'] || 0) < 6", then: [
      { t: 'set', fx: { stat: { 'kelsey.family': 1 } } }
    ] },
    { t: 'p', text: "He looked out the window over the coffee. The truck was there with his name on the door, and beyond it a silver Accord with a Carmel dealer’s frame round the plate." },
    { t: 'p', text: "“**Huh,**” he said. “**Well. Somebody’s gotta.**”" },
    { t: 'p', text: "It was the only moment all day when the two driveways were both in the room. Rick was the one who closed it. He took a second mug down off its nail and filled it, and handed it across. Wes had not asked for coffee. He took it." },

    { t: 'p', text: "Travis Arnett came in from the barn at one o’clock with the cold still on him. He was twenty-five and the eldest, and the truck’s *SONS* meant him first. He had his father’s shoulders. He kept his right arm a little bent when he was not using it, and nobody looked at it. He had a catcher’s mitt in his left hand, and he held it out to Wes before he had said a word to him." },
    { t: 'p', text: "“Kels says you caught.”" },
    { t: 'choice', id: 'e6c3_bullpen', style: 'action', prompt: "*The mitt is old. Somebody has kept it oiled.*", options: [
      { tag: 'Catch', text: "Take the mitt.",
        fx: { flag: { bullpen: 'caught' } },
        blocks: [
          { t: 'p', text: "He took the mitt. It had been broken in by another hand and it closed where that hand had closed it. He worked it twice. Travis watched him do that, and went out, and Wes went out after him in his church shirt." },
          { t: 'p', text: "The pole barn had a concrete floor and a space heater glowing orange at one end. There was a mound, built of plywood and two-by-fours, with a real rubber screwed to the top of it. Sixty feet and six inches from the rubber a strip of green carpet had been tacked down for a plate. Somebody had measured that; there was a paint mark. A television with a curved screen sat on the workbench behind the carpet, dark, with a folding chair in front of it." },
          { t: 'p', text: "There was no mask, and no gear. There was the mitt. Wes went to the carpet and got down behind it." },
          { t: 'p', text: "His knees knew it first, and then his back, and then his left arm came up of itself and the glove was a target. He had not told any of it to happen. His head stayed out of the way." },
          { t: 'p', text: "Travis threw. The first ten were fastballs, at about three-quarters, and each one made the sound in the pocket that Wes had not heard in a long while. It was a flat, short sound, like a door shut in the next room. He threw them back. Travis did not watch the ball go in. He watched the glove. He watched where it was before the ball got there, and whether it moved after." },
          { t: 'p', text: "He threw harder. He did not say that he was going to. There was a grown man on a mound, throwing in earnest, with his breath going up white, and a strike was a strike and the low ones had to be brought up an inch and held there. Wes brought them up and held them. He was warm to the elbows. The heater ticked. It was good, plainly, and he let it be good, and did not ask it what it meant." },
          { t: 'p', text: "He was counting, since he counted everything. The thirtieth was a slider. He saw the spin from the hand, and he saw it was going to be in the dirt, and that it had been meant to be." },
          { t: 'p', text: "He did not decide anything. He went down on both knees with the glove between them and his shoulders rounded and his chin tucked, and he took it off the chest. A catcher’s body does that with a ball in the dirt, and does not ask first whether there is a man on third. It came up off the concrete and hit him on the breastbone. It was the same place, to the inch, where a girl’s open hand had landed on Friday night." },
          { t: 'p', text: "The ball dropped dead in front of him, where it was supposed to. He picked it up bare-handed and stood and threw it back on a line." },
          { t: 'p', text: "Travis caught it. He looked at it in his own glove for a second or two." },
          { t: 'p', text: "“…Okay,” he said." },
          { t: 'p', text: "They walked back to the house across the gravel. Travis had the bent arm in against his ribs. He held the storm door with his foot." },
          { t: 'p', text: "“You frame the low one good.”" },
          { t: 'p', text: "That was all of the speech. Kelsey was at the kitchen window, where she had been the whole time. She had both fists up beside her face and she was not making a sound." }
        ] },
      { tag: 'Decline', text: "“I don’t catch anymore.”",
        fx: { flag: { bullpen: 'declined' } },
        blocks: [
          { t: 'p', text: "“I don’t catch anymore.”" },
          { t: 'p', text: "It was true, and he said it plainly, and did not put anything after it. The mitt stayed out in the air between them. The kitchen had been loud, and it was not as loud." },
          { t: 'p', text: "“Travis,” Lindsay said, from the table, through a comb. “He’s a guest. He’s not a tryout.”" },
          { t: 'p', text: "Travis shrugged. He was not offended. He was a man who had asked a question and been answered. He reached up and put the mitt on top of the refrigerator, pocket out, where everybody in the kitchen could see it. It stayed there all afternoon. Nobody moved it and several people looked at it." },
          { t: 'p', text: "Later Kelsey came and dried beside him while he rinsed. She kept her voice down under the tap." },
          { t: 'p', text: "“You don’t have to tell me why. You do have to tell me sometime.”" },
          { t: 'p', text: "“Sometime.”" },
          { t: 'p', text: "“Okay.” She took the plate out of his hand. “He’ll ask again. He’s not mad. He just doesn’t know what else to do with a person.”" }
        ] }
    ] },
    { t: 'if', cond: "f.bullpen === 'caught' && (s['kelsey.family'] || 0) < 6", then: [
      { t: 'set', fx: { stat: { 'kelsey.family': 1 } } }
    ] },

    { t: 'p', text: "Dinner was at two. The table had both its leaves in and a card table butted up against the end. Mamaw Jean said the grace, and it was eleven words long. He ate. He was watched while he did it, from the stove, by a woman in a blue cardigan with a serving spoon. When his plate got down to half she put something else on it." },
    { t: 'p', text: "The Arnetts talked across one another, and no story was allowed to be finished by the person who had begun it. He was given the end of the persimmon. He had been owed it since Friday." },
    { t: 'p', text: "“Cody ate one green,” Lindsay told him across the rolls, as if she were reading it into a record. “He’s on shift till five, so he can’t defend himself. Nine years old. On a dare.”" },
    { t: 'p', text: "“Couldn’t shut his mouth till the next afternoon,” said Pam, from the stove." },
    { t: 'p', text: "“Mamaw gave him tea through a straw.”" },
    { t: 'p', text: "“Two straws,” said Mamaw Jean. “He bit the first one.”" },
    { t: 'p', text: "“Who dared him?” Wes said." },
    { t: 'p', text: "Everybody looked down the table. Travis ate a roll." },
    { t: 'p', text: "“He had to mow the church,” Kelsey said." },
    { t: 'p', text: "“Twice,” Travis said. It was his one contribution to the meal." },
    { t: 'p', text: "“Because you did it *badly,*” said Lindsay." },
    { t: 'p', text: "Kelsey had her foot on top of Wes’s under the table. Every so often she looked sideways at his plate, and then at her mother, and the two of them agreed about something." },
    { t: 'p', text: "Afterward Rick sat down on the arm of the couch beside him and explained load calculations. Nobody had asked him to and he did not lead up to it. A furnace was sized to a house, he said, and not the other way. You wanted the square footage, and the windows, and what was in the walls, and which way the place faced. A south wall was a different animal. He went on for twenty minutes. He used his hands for the house and a coaster for the sun." },
    { t: 'p', text: "Wes asked two questions. The first was what happened when a man put in a furnace that was too big for the house." },
    { t: 'p', text: "“Now *that,*” Rick said, and moved the coaster. It came on hard and shut off, was what happened, and came on and shut off, all night, and never ran long enough to do the back bedrooms. It wore itself out in eight years, and the fellow who sold it was in Florida. The second question was who had taught him." },
    { t: 'p', text: "“My dad. He did it by walking through the house and guessing.” Rick turned the coaster over. “He guessed pretty good.”" },
    { t: 'p', text: "Pam stood at the stove with the spoon in her hand, not stirring, and watched the boy listen. She did not say anything about it, and neither did anyone else." },

    { t: 'p', text: "By five the food was moving to the front room for the game, and Wes was moving it. He was in the back hall with the second casserole dish, in both hands, when the back door opened on him. A man came in, in a brown uniform shirt and duty boots, with the belt already off and over his shoulder. He was twenty-three, and he had the chin. He stopped, and looked at Wes as he might have looked at a form somebody had handed him through a window." },
    { t: 'p', text: "“**Kincaid. Carmel. ’99 Accord, silver, registration’s good through August.**” He let it sit there. Then his face came apart. “I’m kidding. I didn’t run your plates.”" },
    { t: 'p', text: "He had not. All of it was on the back of the car, for anybody trained to read the back of a car." },
    { t: 'p', text: "Wes’s hands had gone still on the dish. Kelsey was behind him in the hall. She saw the hands, and she did not know why, and she put it down to her brother being a lot." },
    { t: 'choice', id: 'e6c4_plates', style: 'dialogue', prompt: "*A deputy, grinning, in his mother’s back hall. The dish is hot.*", options: [
      { tag: 'Laugh', text: "Laugh.",
        fx: { flag: { platesJoke: 'laughed' } },
        blocks: [
          { t: 'p', text: "He laughed. It came half a second late. But it was a real one by the time it arrived, and Cody Arnett had heard enough of the other kind in his line of work to know the difference." },
          { t: 'p', text: "“He’s fine,” Cody said, to his sister, over Wes’s shoulder. He took the casserole out of Wes’s hands, towel and all, and carried it on into the front room himself." }
        ] },
      { tag: 'Joke', text: "“You’d have found a parking ticket.”",
        fx: { flag: { platesJoke: 'ticket' } },
        blocks: [
          { t: 'p', text: "“You’d have found a parking ticket.”" },
          { t: 'p', text: "“Bloomington?”" },
          { t: 'p', text: "“Bloomington.”" },
          { t: 'p', text: "“Those don’t count. Those are a tax.” Cody was grinning the same grin. He took the casserole out of Wes’s hands, towel and all. “He’s fine, Kels.”" }
        ] },
      { tag: 'Silence', text: "Say nothing.",
        fx: { flag: { platesJoke: 'nothing' } },
        blocks: [
          { t: 'p', text: "He did not say anything. He meant to, and the second in which a person says something went by, and after it there was another." },
          { t: 'p', text: "“Cody Allen,” Pam said, from the kitchen. She had not seen any of it. She did not need to." },
          { t: 'p', text: "“I’m *kidding,* Mom.” Cody held up both hands, and went round Wes in the hall, sideways, to hang up the belt. He was not put out. He would want a little longer, and that was all." }
        ] }
    ] },
    { t: 'p', text: "The front room had a couch, and at the far end of the couch was the fourth of them. Tyler Arnett was twenty and a linebacker at the college in town, and he had on a different sweatshirt than the letter jacket and the same face. He looked up when Wes set down a bowl." },
    { t: 'p', text: "“’Sup,” Tyler said." },
    { t: 'p', text: "He looked back at the television, where four men at a desk were talking about the defense. He told the television what he thought of that." },
    { t: 'choice', id: 'e6m4_tyler', style: 'dialogue', prompt: "*He has the opinion about the defense. You were told not to have one.*", options: [
      { tag: 'Try', text: "Try him once.",
        fx: { flag: { tylerTry: 'tried' } },
        blocks: [
          { t: 'p', text: "“The end with the ankle,” Wes said. “Does he go?”" },
          { t: 'p', text: "Tyler turned his head. He looked at Wes for some time. He might have been looking at a tight end he had not seen on film." },
          { t: 'p', text: "“He goes.”" },
          { t: 'p', text: "He turned back. It was not warmth. It was an answer, and Wes took it out to the kitchen with him as he would have taken a dish." }
        ] },
      { tag: 'Leave it', text: "Leave him be.",
        fx: { flag: { tylerTry: 'left' } },
        blocks: [
          { t: 'p', text: "He set the bowl down square and went back for another." },
          { t: 'p', text: "“Good instinct,” Kelsey said, in the doorway, without moving her lips much. “He’s like a cat. You have to not want it.”" }
        ] }
    ] },
    { t: 'p', text: "In the hall something took hold of his leg. It was the boy from the telephone books. His name was Brody, and he was four, and he had a new haircut that was even on both sides. He had sat down on Wes’s shoe and wrapped both arms and both legs round the shin, and he looked up from there without any expression at all." },
    { t: 'choice', id: 'e6m5_brody', style: 'action', prompt: "*He has a good grip. He appears to live here now.*", options: [
      { tag: 'Carry', text: "The leg stays.",
        fx: { flag: { brodyLeg: 'stays' } },
        blocks: [
          { t: 'p', text: "He walked. He went stiff in the one knee and swung the foot, and the boy rode it, down the hall and through the kitchen and out to the garage and back." },
          { t: 'p', text: "“You can peel him off,” said Amber, who was Travis’s wife. She had a baby on her hip and no hand free to do it herself." },
          { t: 'p', text: "“He’s fine.”" },
          { t: 'p', text: "“He’ll stay on there till *Easter.*”" },
          { t: 'p', text: "“He’s fine,” Wes said. From the shoe, Brody looked at his mother, to see that she had got that." }
        ] },
      { tag: 'Hand back', text: "Hand him back to Amber.",
        fx: { flag: { brodyLeg: 'handed' } },
        blocks: [
          { t: 'p', text: "He bent and undid the arms, one at a time, gently. He lifted the boy under the shoulders and carried him to Amber, who was Travis’s wife and had a baby on her other hip." },
          { t: 'p', text: "“He’s got a good grip,” Wes said. “I’d put him at first base.”" },
          { t: 'p', text: "“He’s got *something,*” Amber said, and took him. Brody watched Wes go with no hard feelings. He was biding his time. He found the other leg at halftime." }
        ] }
    ] },
    { t: 'p', text: "Then Pam gave him a job. She did not hand it to him. She told it to him, at the sink, as a thing that was his now. “Ice. Both coolers. There’s a chest freezer in the barn, the scoop’s on a nail. Don’t let Travis tell you it’s done, it’s never done.”" },
    { t: 'p', text: "He did the ice. It was four trips across the gravel with a five-gallon bucket, and the light was going, and the snow in the field behind the barn had turned blue. He filled both coolers to the lip. On the last trip he saw that the kitchen trash was full, and he tied it off and took it out to the can by the barn, and put a new bag in. Nobody had given him that one." },
    { t: 'p', text: "Pam was at the counter when he came in. She was spooning something onto a plate. It was for him, and he had not asked." },
    { t: 'p', text: "Nineteen years, she had told him at dinner. She ran the office at the elementary school in town. She ran the school too, but nobody had to know that. She looked through the door at the hall, where Brody sat on the floor in a spot from which he could see Wes’s shoes." },
    { t: 'p', text: "“You’ve got little ones at home.”" },
    { t: 'p', text: "“A brother. He’s eleven. He catches.”" },
    { t: 'p', text: "“Mm.” The spoon went on. “Kelsey’s going to have room nine. Mrs. Dunlap’s room. I’ve had it picked out since she was twelve. It’s got the good windows.” She lowered her voice, though there was a crockpot between them and everybody else. “Don’t tell Mrs. Dunlap.”" },
    { t: 'p', text: "He looked where she was looking. Past the hall, in the front room, Kelsey was on the carpet in the jersey with Amber’s baby propped against her knees. She had a wooden spoon in her hand, and the spoon was talking. It had a voice, low and anxious, and it was explaining to the baby that it did not know how it had got out of the drawer. The baby was Kenzie, and she watched the spoon as people in the third pew had watched the minister." },
    { t: 'p', text: "He did not say what he thought. His coat was on the hook by the side door. The form was in the inside pocket of it, folded once." },
    { t: 'p', text: "“Eat that,” Pam said, and put the plate in his hands." },
    { t: 'if', cond: "(s['wes.want'] || 0) < 12", then: [
      { t: 'set', fx: { stat: { 'wes.want': 1 } } }
    ] },
    { t: 'p', text: "Kelsey came by him a minute later with a crockpot held out in front of her in two oven mitts. She did not stop. She leaned as she passed, and put her mouth by his ear." },
    { t: 'p', text: "“You’re doing so good,” she said. “Mom gave you a *job.*”" },
    { t: 'if', cond: "(s['kelsey.family'] || 0) < 6", then: [
      { t: 'set', fx: { stat: { 'kelsey.family': 1 } } }
    ] },
    // Dossiers (assembler): road-neutral; nothing from e6c2_father, e6c3_bullpen or e6c4_plates.
    { t: 'set', fx: { cast: {
      pam:    { bio: 'Kelsey’s mother. Small, quick, about fifty, with Kelsey’s chin; a Colts-blue cardigan over church clothes. Has run the office at the elementary school in town for nineteen years, and the school too. Does not text: she stands behind Lindsay and dictates. Asked whether the boy was eating; you said mostly. “We’re going to fix mostly.” In her kitchen nobody stands with empty hands. She gave you a job: ice, both coolers, the scoop on a nail in the barn. Has had room nine picked out for Kelsey since she was twelve. “Don’t tell Mrs. Dunlap.”' },
      rick:   { role: 'Kelsey’s father · Arnett & Sons Heating & Air · Franklin',
                bio: 'Kelsey’s father. Arnett & Sons Heating & Air, on the door of a white truck with a furnace on it that Travis drew in 1998. When a furnace is past saving he will not say it is dead: “She’s tired.” Fifty-two and broad, gray in the mustache, with the largest hand you have ever shaken. “Wes.” Once, checking it. Asked what your father does, and said: “Huh. Well. Somebody’s gotta.” Then he handed you coffee you had not asked for. Explained load calculations to you from the arm of the couch: a furnace is sized to the house, and not the other way.' },
      travis: { bio: 'The eldest of the five, twenty-five, and the first of the *SONS* on the truck. Has his father’s shoulders, and keeps his right arm a little bent when he is not using it; nobody looks at it. Helped carry his sister round the house like a football till she was twelve: “He says I owe the floor.” Met you with a catcher’s mitt before he had said a word. “Kels says you caught.”' },
      cody:   { bio: 'Twenty-three, a deputy, in a brown uniform shirt and duty boots, with the Arnett chin. Came in the back door off shift as you were carrying a casserole, and looked at you like a form. Once ate a persimmon green, on a dare, and could not close his mouth till the next afternoon; Mamaw fed him tea through a straw.' },
      tyler:  { bio: 'Twenty, a linebacker at the college in town. Has the opinion about the defense, and delivers it to the television. Lindsay cut his hair once and told him it would grow. “’Sup.”' }
    } } },
    { t: 'set', fx: { log: "Sun Feb 7. Franklin. I was given ice." } }
  ],
  next: 'cut_forty'
});
