// S3E07 stadium_hill — "Don't Move Him". Group C (Opus, TIER-1 care: Hannah meets Kelsey). heat 0.
// Mon Feb 15, 11:00 AM – 12:20 PM, the hill behind the stadium. The snow day. Song title once ("Dog Days Are Over"), no lyric.
// Sully on day three with a thermos ("Three." / "Fourteen."). Owen's answer (ruling 14): not this spring; "Ask me in the fall.";
//   "And call my mom." e7m12_fall: owenFall 'fine' | 'call' (owen.trust +1, clamp 20); owenAnswer:'fall' on both. Julie stays live.
// Juice, standing on a tray, into a light-pole base. Hannah is the scene's competence and it is hers alone; Wes is a pair of hands.
//   e7c12_head: sledHead 'held' (hannah.bond +1, clamp 30) | 'deferred'. emtSled:true on both.
//   The yellow scarf is in her hand without either woman asking. A clavicle; no injury detail beyond it and a word.
// "Hi. I'm Hannah." / "I know! I'm Kelsey. That was— you're *good.*" / "I'm okay." One quarter-second look at Wes, and away.
//   e7c13_intro: hannahIntro 'said' | 'let' (canon). kMetHannah:true on both. The scarf comes back with Monday's number.
// Nothing physical between Wes and Hannah; no private word; nobody says "ex"; Hannah never names Caroline. Kelsey generous, not naive.
// kRepair 'road' only: Kelsey's one look at his hands, no line. Nobody remarks that a Zeta pledge is splinted by a Lambda Nu man's ex.
PART('stadium_hill', {
  title: "Don’t Move Him",
  location: "The hill behind the stadium",
  time: 'Mon Feb 15, 2010 · 11:00 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The hill behind the stadium had been a hill all year without anybody noticing. Overnight it had become the only place in Bloomington. By eleven it held three hundred people and everything they could carry out of a building and sit on: dining-hall trays, a mattress somebody would have to walk back a quarter of a mile, a laundry basket with a girl in it, and a canoe. The canoe was aluminum and dented and from somewhere. It had six Taus in it in sky-blue hats, and it went down backward every time, all six screaming in harmony." },
    { t: 'p', text: "The floor had come as a floor, half of Forest in clumps, Kelsey’s house in matching hats. Somebody’s speakers on a cooler at the top were playing “Dog Days Are Over” for what Isaiah said was the fifth time, and whenever the handclaps came round, people ran at the slope as if it had told them to." },
    { t: 'p', text: "Lincoln, who had signed for eleven trays under his own name and meant to return eleven, stood by the cooler counting them down the hill and back up it like ducklings across a road." },
    { t: 'p', text: "Kelsey went down headfirst on her first run, arms straight out like a girl diving for a ball she could not reach, in a race she had declared at the top against two of her sisters and Teo, who had not agreed to it. She won by a length, came up out of the drift at the bottom with snow in both ears, and turned to face the slope with her arms in the air." },
    { t: 'p', text: "“ARNETT,” she announced, to three hundred people. “WINS. The crowd is on its *feet.*”" },
    { t: 'p', text: "The crowd was mostly on its back. Somebody in the canoe cheered anyway." },
    { t: 'p', text: "Wes went down after her sitting up, both hands on the rim, weight exactly in the middle, and arrived at a reasonable speed in a straight line. Kelsey was waiting with her hands on her hips." },
    { t: 'p', text: "“You sled like an accountant.”" },
    { t: 'p', text: "“I’m in accounting.”" },
    { t: 'p', text: "“That’s what I’m *saying,* mister.” She knocked the snow off his shoulders with both mittens, harder than it needed. “You looked like you were going to *deduct* it.”" },
    { t: 'p', text: "“Again, captain?”" },
    { t: 'p', text: "“Again. And this time *lie down,* for the love of God.”" },
    { t: 'p', text: "He did not lie down. At the top he found Sully." },
    { t: 'p', text: "Sully was not sledding. He stood back from the lip in the brace and a Sox hat, with a steel thermos in one hand and a marker in the other, keeping a tally of wipeouts on the back of his left glove. Whatever was in the thermos steamed when he took the lid off. He held it close to his face, the way a man holds a cup at a bus stop." },
    { t: 'p', text: "“Three,” he said to Wes, about himself." },
    { t: 'p', text: "He had sent it at a quarter past five, and Wes had sent it back. He said it again anyway, the way you touch a pocket for keys you know are there." },
    { t: 'p', text: "“Three,” Wes said." },
    { t: 'p', text: "Sully nodded, and pointed the marker down the hill at the general wreckage. “Fourteen,” he said, about the hill. “Teo’s got four of ’em. Teo goes down like a dropped dresser.”" },
    { t: 'p', text: "On a tray a few feet off, waiting for the lane, sat Owen Renner in a borrowed hat with a pompom on it. He had gone down twice, alone, without a sound. Wes had not gone over. He had let Owen come, if Owen was coming." },
    { t: 'p', text: "Everybody on the hill who knew a Zeta had heard about the letter from the Dean by now. Owen had heard. He did not bring it up, and neither did Wes. He sat with his knees up and said it to the slope." },
    { t: 'p', text: "“I thought about your thing,” Owen said. “The house.”" },
    { t: 'p', text: "A breath hung in front of him and went. “Not this spring. I can’t walk into a house this spring. Any house. I’d be the kid from the letter.” He picked at the edge of the tray with a glove. “Ask me in the fall.”" },
    { t: 'p', text: "It was a date, not a yes, and he had not made it sound like one. It sounded like a thing he had worked on at a desk and decided to say on a hill, because a hill was a place you could leave quickly." },
    { t: 'p', text: "And then, because he was his mother’s son, he looked at Wes for the first time." },
    { t: 'p', text: "“And call my mom. She’s got a column, and you’re not in it yet.” He shrugged. “I’m not asking you to. She is.”" },
    { t: 'choice', id: 'e7m12_fall', style: 'dialogue', prompt: "*The fall, and a phone call. A date and a condition. Not a yes.*", options: [
      { tag: 'Easy', text: "“Fall’s fine.”",
        fx: { flag: { owenFall: 'fine', owenAnswer: 'fall' }, log: "Mon Feb 15. Owen said ask him in the fall." },
        blocks: [
          { t: 'p', text: "“Fall’s fine,” Wes said." },
          { t: 'p', text: "Owen looked at him a second longer, waiting for the rest of it. There was no rest of it." },
          { t: 'p', text: "“…Okay,” he said. “Good. You didn’t push.” Something in his shoulders came down an inch. “I was ready for you to push.”" }
        ] },
      { tag: 'Commit', text: "“I’ll call her this week.”",
        fx: { flag: { owenFall: 'call', owenAnswer: 'fall' }, log: "Mon Feb 15. Owen said ask him in the fall. Said I’d call his mom." },
        blocks: [
          { t: 'p', text: "“I’ll call her this week,” Wes said." },
          { t: 'p', text: "Owen took that in. He seemed to check it against something." },
          { t: 'p', text: "“She’ll ask you if you drink,” he said. “Say what you said to me.” Almost a smile, at the slope. “She’ll write it down.”" },
          { t: 'if', cond: "(s['owen.trust'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'owen.trust': 1 } } } ] }
        ] }
    ] },
    { t: 'p', text: "The lane cleared. Owen lay down on the tray on his stomach and pushed off with his boots, and went down the hill yelling, one long wordless yell the whole way, like somebody who was not anybody’s cause." },
    { t: 'p', text: "Juice had been getting braver all morning, by stages, from sitting to kneeling to a thing he called the Surfer, which nobody had seen him complete. His glasses were in his coat pocket. He was five days from his pin, and whatever that week was going to be, he had decided this morning would be the opposite of it." },
    { t: 'p', text: "At the top he set a tray down on the lip, flat, and stepped onto it with both feet." },
    { t: 'p', text: "Half the floor saw what he meant and began to chant his name. Trevor started it. Teo, who roomed with him and knew better, joined in because it was a good chant. *JUICE. JUICE. JUICE.* Juice put out his arms like a man on a high wire, bent his knees, and nodded to the crowd once, gravely, a surgeon about to begin." },
    { t: 'p', text: "Then he went, and for forty feet he was magnificent." },
    { t: 'p', text: "It was the best thing anybody did on that hill all day. He stood it through the first dip and over the hump the canoe had made and out onto the long fast middle of the slope, arms out, coat open, face lit like a lamp, and three hundred people who had not been watching turned and watched. The chant went up into a roar. He was shouting something nobody could hear." },
    { t: 'p', text: "The tray went one way. Juice went another." },
    { t: 'p', text: "He came off it sideways where the slope ran out toward the walk, and went into the concrete base of a light pole with his left shoulder. You heard it from the top of the hill. It was not loud. It was short and solid and wrong, like a bag of something set down hard." },
    { t: 'p', text: "He was on his back, laughing. The roar was still going." },
    { t: 'p', text: "Then he was not laughing. Then he was making a small, surprised sound, a sound with a question in it, and trying to sit up, and his left arm was not coming with him." },
    { t: 'p', text: "The crowd did what a crowd does. It made a ring, and a noise, and nobody put a hand in." },
    { t: 'p', text: "Wes was in the ring by then without having decided to run. He did not know what to do with his hands. Neither did anybody." },
    { t: 'p', text: "Hannah had been forty yards across the slope with four people in matching navy jackets, practicing nothing, just sledding. She was there before anybody else had decided it was serious. He did not see her come. She was not there, and then she was on her knees in the snow by Juice’s head with her gloves off and thrown behind her and the black watch on her wrist." },
    { t: 'p', text: "Her voice was entirely level. It went through the ring like a hand going through a curtain." },
    { t: 'p', text: "“Don’t move him. Juice. Juice, look at me, don’t sit up.” She did not look round. “Wes. Hold his head. Like that. Both hands, don’t let him turn it.”" },
    { t: 'choice', id: 'e7c12_head', style: 'action', prompt: "*She has not looked up. She has said your name the way she always has.*", options: [
      { tag: 'Hands', text: "Hold his head exactly as told.",
        fx: { flag: { sledHead: 'held', emtSled: true }, log: "Mon Feb 15. Held Juice’s head on the hill." },
        blocks: [
          { t: 'p', text: "He was on his knees at the crown of Juice’s head before he had finished hearing it, with a hand on either side of a skull and his thumbs along the jaw. Juice’s hat had come off. His hair was wet, and warm under it." },
          { t: 'p', text: "He had been arranged by this voice before, on Dunn Street, in November. He knew what it wanted. He did it right, and she did not look up to check that he had. That was the compliment." },
          { t: 'if', cond: "(s['hannah.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'hannah.bond': 1 } } } ] }
        ] },
      { tag: 'Defer', text: "“Shouldn’t one of your class take it?”",
        fx: { flag: { sledHead: 'deferred', emtSled: true }, log: "Mon Feb 15. Asked if one of her class should take his head." },
        blocks: [
          { t: 'p', text: "“Shouldn’t one of your class take it?”" },
          { t: 'p', text: "“They’re a month in and you’ve got the hands.” Still not looking. “*Hold his head, Wes.*”" },
          { t: 'p', text: "He held it. On his knees at the crown of Juice’s head, a hand either side, thumbs along the jaw, the way the voice had put him there before, on Dunn Street, in November. One of her classmates knelt in the snow beside him, a tall boy in the navy jacket, and watched how, with his lips moving, as if he were going to be tested on it later. He probably was." }
        ] }
    ] },
    { t: 'p', text: "Juice looked up past his own forehead, found Wes upside down, then found Hannah, and his face went very simple." },
    { t: 'p', text: "“Hi, Hannah,” he said." },
    { t: 'p', text: "“Hi, Juice. Don’t nod.”" },
    { t: 'p', text: "Her bare fingers went along his left collarbone from the middle out, lightly, over the coat and then under it, and stopped about two-thirds of the way along, and Juice said a word that was not in any of his textbooks." },
    { t: 'p', text: "“Yeah. That’s the one. That’s a clavicle.” She said it the way she might have said *that’s a cardinal.* “You’re okay. You’re going to hate tomorrow.”" },
    { t: 'p', text: "Then to the ring, not loud. “Somebody call. Not all of you.” Six phones had come out. She pointed without looking at the one nearest. “You, in the blue. Tell them the hill behind the stadium, conscious, breathing, shoulder.”" },
    { t: 'p', text: "It was Bree, in a sky-blue hat, already dialing. She turned her back on the noise and said it into the phone exactly as she had been given it, in order, like a setter calling a play." },
    { t: 'p', text: "“I need something long,” Hannah said, to the air beside her. “A scarf.”" },
    { t: 'p', text: "The girl kneeling next to her had already taken hers off. It was yellow. Neither of them asked, and neither offered. It went from one hand to the other over Juice’s chest, and then it was simply in Hannah’s hand." },
    { t: 'p', text: "She had him in a sling and swathe with it in under a minute. Wes watched from the other end of the boy: the forearm folded across the chest, the scarf under it and behind the neck without the neck moving, the tail brought round to bind the arm to the body, the knot tied flat and turned aside so it would not press. She tucked Juice’s good hand under his bad elbow, firmly, like setting down a dish." },
    { t: 'p', text: "“Hold your own arm. That’s your job.” She sat back on her heels. “Wes has your head.”" },
    { t: 'p', text: "Juice held his own arm. He looked very proud to have a job." },
    { t: 'p', text: "Tanner was crouched at Juice’s feet, gray, with one glove on Juice’s boot as if the boot might also try to leave. Teo had found Juice’s glasses in the snow and stood just inside the ring holding them open in both hands, like something he had been told to keep alive. Sully had come down the hill in the brace faster than the brace allowed, and stood over the boy he owed ninety dollars with the thermos held out at arm’s length and nowhere to put it." },
    { t: 'p', text: "Nobody said anything about any of that." },
    { t: 'p', text: "Wes held the head. He watched the boy’s eyes and the boy’s mouth, and kept his thumbs where they had been put, and did not think about anything else, because there was nothing else on the hill." },
    { t: 'p', text: "The truck came up the service road at the bottom with its lights going and no siren. Two men climbed the slope with a board between them and a bag, kicking steps. Hannah stood to meet them and gave it to them in four sentences while they were still walking. “Eighteen, male, standing on a tray, into the pole at speed with his left shoulder. Never out, talking the whole time. Closed clavicle, two-thirds out, good pulse at the wrist. Head held since contact, no neck pain, but he hit a pole.” Then she stepped back out of their way and picked her gloves up out of the snow." },
    { t: 'p', text: "One of the men slid his own hands in alongside Wes’s and said, “Got him. You can let go.” It took Wes’s hands a second to understand that. Then they let go, and he stayed on his knees in the place where a head had been, with the snow going to water in his palms." },
    { t: 'p', text: "Hannah stood, snow to the knee, working her gloves back on one finger at a time. Kelsey had stood up beside her, her neck bare and red with cold. For a moment they were two people in a ring, a step apart, watching two men lift a boy onto a board." },
    { t: 'p', text: "Then Hannah turned her head." },
    { t: 'p', text: "“Hi. I’m Hannah.”" },
    { t: 'p', text: "“I know!” Kelsey had known the face since January, a thumbnail on a wall that liked a status inside a minute. Her own face did not hide how glad she was to have the rest of it. “I’m Kelsey. That was— you’re *good.*”" },
    { t: 'p', text: "“I’m okay.”" },
    { t: 'p', text: "Hannah looked at Wes then, once, level, for about a quarter of a second, the way she looked at a monitor to see that the number was still the number. Then she looked away, at the board, and the straps going on." },
    { t: 'choice', id: 'e7c13_intro', style: 'action', prompt: "*Two of them, a step apart, and you on your knees in the snow.*", options: [
      { tag: 'Introduce', text: "Say it: “Hannah, Kelsey. Kelsey, Hannah.”",
        fx: { flag: { hannahIntro: 'said', kMetHannah: true } },
        blocks: [
          { t: 'p', text: "“Hannah, Kelsey,” he said, from the snow. “Kelsey, Hannah.”" },
          { t: 'p', text: "They both looked down at him." },
          { t: 'p', text: "“We got it, bud,” Kelsey said." },
          { t: 'p', text: "Hannah’s mouth did a thing at *bud.* It was small, and it went sideways, and she let it go wherever it was going. She did not look at him again." }
        ] },
      { tag: 'Let them', text: "Let them.",
        fx: { flag: { hannahIntro: 'let', kMetHannah: true } },
        blocks: [
          { t: 'p', text: "He said nothing. He was still kneeling where the head had been, and there was nothing for him to do there, and he understood that this was the right amount for him to do. They did it without him. It took about twenty seconds." }
        ] }
    ] },
    { t: 'p', text: "“You’ll want your scarf back,” Hannah said." },
    { t: 'p', text: "“Keep it till he’s got a sling.”" },
    { t: 'p', text: "“He’ll have one in an hour.”" },
    { t: 'p', text: "“Then keep it till Monday.” Kelsey said it straight across, like a line call. “He sends you numbers Mondays. I’ll put it with the number.”" },
    { t: 'p', text: "Hannah looked at her properly then, for the first time: the hat, the red neck, the snow in the ears, and a face that had not once tried to be anything but the face it was." },
    { t: 'p', text: "“…Okay,” she said. “That’s funny.” She nodded, once. “I’ll take that.”" },
    { t: 'p', text: "That was all of it. They liked each other in twenty seconds." },
    { t: 'p', text: "Hannah went back up the slope to her four in their navy jackets, who had watched all of it with their mouths a little open. She did not look back. Kelsey watched her all the way up." },
    { t: 'p', text: "“She’s exactly like you said,” Kelsey said. She sounded delighted. “She’s like if a nurse was a *knife.*”" },
    { t: 'p', text: "The men were carrying Juice down to the truck in short careful steps, the yellow scarf still bound round him. Juice was telling them about the Surfer. Naveen followed with Juice’s hat and the face of a local who knows where the hospital is." },
    { t: 'p', text: "“Naveen’s going with him,” Kelsey said, already turning him by the arm toward the road. “You should go with him. He’s on your floor.”" },
    { t: 'if', cond: "f.kRepair === 'road'", then: [
      { t: 'p', text: "At the bottom of the slope the truck doors shut. Kelsey looked at his hands. Both of them, red and wet, which had just held a boy’s head still for six minutes in the snow. Then she looked at his face. She nodded, once, to herself." }
    ] },
    { t: 'p', text: "Up at the top, somebody put the song on again." },
    { t: 'set', fx: { log: "Mon Feb 15. Juice’s collarbone. Hannah. They met." } }
  ],
  next: 'er_library'
});
