// S3E03 wildermuth_first — TIER-1 (Kelsey), heat 0. kelsey.bond +1 fixed, clamp 8. Flag: firstServe ('over'|'under').
// The forehead line and "I did warn them." are verbatim. "Whatcha Say": title once, no lyric. Building: Wildermuth.
// No league name, standings, referee name or opponent house. Canon (shipped S3E02): Kelsey hits outside, Bree sets.
// Ruth Ann: no contractions. Her one look across the gym is the only weight, and nobody picks it up. No kiss in the gym.
PART('wildermuth_first', {
  title: "Notorious D.I.G.",
  location: "Wildermuth · a late court",
  time: 'Wed Jan 20, 2010 · 9:25 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Wildermuth was ten courts under one roof. The old running track hung over them on iron rods, like a balcony nobody had been sold a seat on, and there were nets up on half the floors. Everything in the place squeaked. Somebody two courts down had a speaker going." },
    { t: 'p', text: "Kelsey had a laundry bag. She turned it upside down on the bench and eight sky-blue shirts fell out, and she dealt them round by number without looking at the numbers. They had been ironed on, in white. Most of them were straight." },
    { t: 'p', text: "“I did them with Bree’s hair straightener,” she said. “Don’t tell Bree.”" },
    { t: 'p', text: "“I was *there,*” said Bree." },
    { t: 'if', cond: "f.jerseyNum === '22'", then: [
      { t: 'p', text: "His was the 22. The second two had gone on a little lower than the first, and looked as if it were following it downstairs." }
    ], else: [
      { t: 'if', cond: "f.jerseyNum === '8'", then: [
        { t: 'p', text: "His was the 8. She had put it on dead center and perfectly straight. She had taken trouble over that one." }
      ], else: [
        { t: 'p', text: "His was the 1. It was the only number in the bag that could not go on crooked, and it had." }
      ] }
    ] },
    { t: 'p', text: "The speaker two courts down had got to “Whatcha Say.” Bree was at the net with her back to everyone, rolling a ball up the tape, and her mouth was moving. She knew every word of it. She saw Wes see, and gave him a look that promised a short life." },
    { t: 'p', text: "Sully had a brace on the knee and a shirt with a 5 on it, and had never been so happy. He could not play. He established this in the first minute of warm-ups, off his own face, and was delighted. Teo had brought a clipboard and a stopwatch and was ruling a page into columns." },
    { t: 'p', text: "Kelsey took the clipboard out of his hands and put it on the bench." },
    { t: 'p', text: "“You’re a middle. Middles don’t hold things.”" },
    { t: 'p', text: "“Somebody has to keep the book.”" },
    { t: 'p', text: "“The book’s on my arm. Go stand by Shayna and be tall at people.”" },
    { t: 'p', text: "It was Lincoln nobody had expected. He stood at the back in a shirt tucked into his shorts and passed the first ball that came to him off both forearms, flat, to the exact place Bree was standing. Then he did it again. Sully stopped where he was." },
    { t: 'p', text: "“Linc. You *play?*”" },
    { t: 'p', text: "“In my country it is taught in school.” Lincoln passed a third. “It is not ideal to say so beforehand. People form expectations.”" },
    { t: 'p', text: "At twenty-five to ten Ruth Ann Yoder came in at the far door, walking. She walked the whole length of the building along the wall, past nine courts, and did not hurry for any of them. She had on a pair of court shoes that were not hers and were half a size large. She had laced them to the top. Her hair was pinned as it was pinned for church." },
    { t: 'if', cond: "f.digServer === 'flyer'", then: [
      { t: 'p', text: "She had one of the paper tabs off the flyer in her hand, with the number on it. She had brought it like a ticket, in case anybody asked to see it." }
    ] },
    { t: 'p', text: "Kelsey met her at the sideline with a hand out and an enormous smile." },
    { t: 'p', text: "“You’re my sixth! I’m Kelsey. I’ve got a shirt for you.”" },
    { t: 'p', text: "“Ruth Ann Yoder. Thank you.” She shook the hand. She took the shirt and looked at the 4 on it, and put it on over what she was wearing, and buttoned her cardigan up over that. “I should tell you that I am not kind at the net.”" },
    { t: 'p', text: "“Oh, I love you already.”" },
    { t: 'p', text: "Ruth Ann considered this. She appeared to accept it as a statement about volleyball. She looked along the line of blue until she got to Wes, and gave him one nod, like a person signing for a parcel." },
    { t: 'p', text: "The other side were six people in gray who had played together before. They did not talk. A boy in a striped shirt climbed a stepladder at the post and put a whistle in his mouth." },
    { t: 'card', kind: 'time', text: "9:41 PM" },
    { t: 'p', text: "Kelsey had put him in the back row on the left. “Knees. Arms out. If it comes to you, you say ‘mine.’ That’s the whole job.”" },
    { t: 'p', text: "On the far side a tall boy threw the ball up a long way, and ran under it, and left the floor. Wes had caught for nine years. He knew a great deal about a ball coming at his face, and all of it concerned a ball that somebody had thrown overhand from sixty feet. It did not cover this. The ball came over the tape white and getting larger. He got his arms out. He had time for one thought, which was that it was rotating." },
    { t: 'p', text: "It took him on the forehead. It went straight up, a good deal higher than the track, and he sat down." },
    { t: 'p', text: "“**That’s okay, bud! The floor needed that one!**”" },
    { t: 'p', text: "She was delighted. It came from his left at the top of her lungs, and the ball had not yet landed. It landed. The whistle went. Somewhere behind him Sully was laughing as if he had been saving it up since Christmas." },
    { t: 'p', text: "Then she was down on one knee in front of him. She turned his face to the lights with two fingers and pushed his eyelid up with her thumb, like a nurse. Then the other one. Her face was four inches away and very serious and it was not fooling anybody." },
    { t: 'p', text: "“How many captains?”" },
    { t: 'p', text: "“One.”" },
    { t: 'p', text: "“He’s fine!”" },
    { t: 'p', text: "“His pupils are equal,” said Ruth Ann, from the sideline. “I looked from here.”" },
    { t: 'p', text: "“*Thank* you! See, we’ve got a medical staff.” Kelsey was up. She was already pointing. “Okay. Shayna, slide. Linc, you’ve got his seam. Bud, you’re fine, you’re great, you didn’t say ‘mine.’” She had the rotation reset before he had got his feet under him. Then she looked up at the ball, which the boy on the ladder was holding, and said, “Thank you!” to that too." },
    { t: 'p', text: "After that he watched her, as far as the game allowed. Everybody on four courts did, sooner or later." },
    { t: 'p', text: "She never stopped talking. She called every ball before it was over the net. She said short, and deep, and line, and *yours Bree,* and *mine mine mine,* and she was right every time. When Sully put one into the track she said, “Great height!” When Teo let one drop a foot in front of him and stood looking at it she said, “That’s on me, I didn’t call it,” and she had called it twice. She did not blame anybody for anything, all night. He was listening for it. He had played for coaches who were kind, and every one of them had quit somewhere around the fifth error." },
    { t: 'p', text: "And she could hit. Bree put the ball up on the left side, a yard off the net, and Kelsey came in from outside the court in three steps and went up. For a second she was not on the floor at all. Then the ball was on the far side, down, between two people in gray who had not moved. She landed and said, “Thank you, Bree!” and clapped twice and went back to her place. The court beside theirs had stopped to watch. She did not notice. She was telling Lincoln he had beautiful platform." },
    { t: 'p', text: "She was the best athlete on four courts, and she spent the whole of it on other people. He had not seen that done before. He had mostly seen the other thing." },
    { t: 'p', text: "They took the first game. Teo said it was twenty-five to nineteen, and Kelsey said it was whatever Teo said, and let him have the clipboard back for one minute as a treat." },
    { t: 'p', text: "Between games she got all seven of them into a ring with their hands piled in the middle, and found that she had not prepared anything to say." },
    { t: 'p', text: "“Okay. ‘Notorious’ on three. No. ‘Dig’ on three. No, that sounds like we garden. Just, on three. One, two—”" },
    { t: 'p', text: "Everybody said something different. Sully said “Lambda.” Teo said “Three.” Ruth Ann said nothing, and kept her hand in with the others until she was sure that it was over." },
    { t: 'p', text: "In the second game the rotation brought Wes round to serve." },
    { t: 'p', text: "“You got this,” she said, from the net, without turning round. “It’s a ball. You’ve met.”" },
    { t: 'choice', id: 'e3m8_serve', style: 'action', prompt: "*The line, the ball, and nine people waiting.*", options: [
      { tag: 'Bold', text: "Serve overhand.",
        fx: { flag: { firstServe: 'over' } },
        blocks: [
          { t: 'p', text: "He threw it up and hit it as he had seen the tall boy hit it. It left his hand fast and dead flat, and went into the middle of the net, low, hard enough to shake both posts." },
          { t: 'p', text: "“*Loved* the idea!” She was clapping. “Loved it! Wrong building! Next one.”" }
        ] },
      { tag: 'Careful', text: "Serve underhand.",
        fx: { flag: { firstServe: 'under' } },
        blocks: [
          { t: 'p', text: "He held it out in his left hand and hit it off the heel of his right, underhand, as people serve at church picnics. It went over. It came down in the middle of the gray side, and a girl there passed it without any trouble at all, but it was in." },
          { t: 'p', text: "“See, he *learns.*” She said it to the whole court. She did not turn round. He could see one of her ears, and the ear was pleased." }
        ] }
    ] },
    { t: 'p', text: "A little after that Bree dug a hard ball off the floor with one arm and went over on her shoulder, which left her side without its setter. Kelsey took the second ball herself. She got under it with her hands up and turned her whole body to face him. He was standing at the net on the right side, because she had told him to." },
    { t: 'p', text: "“Bud. *Now.*”" },
    { t: 'p', text: "The ball came to him on a string. It did not rotate. It went up to a point a foot above the tape and eighteen inches in front of his right hand, and stopped there, and waited. A child could have hit it. He jumped, and hit it. It was not hard, but it went down, inside the line, between a boy in gray and a girl in gray who each thought it was the other’s." },
    { t: 'p', text: "The noise she made was not a word. She ran at him with both hands up and he got his up in time, and she hit them so hard that his palms stung until the next point. That was all. She was back in her place before the whistle, bouncing, calling the serve." },
    { t: 'p', text: "At fourteen to twelve the rotation brought round the 4." },
    { t: 'p', text: "Ruth Ann took her cardigan off and folded it and set it on the bench. She walked to the line. She held the ball out at the length of her left arm and looked over the net for a time, as she might have looked at a shelf. Then she swung her right arm once from the shoulder, underhand, with the fist closed." },
    { t: 'p', text: "The ball went over a foot above the tape, flat, with no spin on it at all. It came down in the back corner on the left side, two inches inside both lines. Nobody in gray had moved." },
    { t: 'p', text: "The boy on the ladder rolled it back. She did it again. It was the same ball, in the same corner." },
    { t: 'p', text: "On the third Kelsey stopped calling. It was the first time her mouth had been shut since the laundry bag. On the fourth the captain in gray said something sharp and moved a man back to stand in the corner. On the fifth Ruth Ann served the place he had left." },
    { t: 'p', text: "She did not celebrate. She did not look at anybody. Between serves she pushed one pin back into her hair with her thumb. Sully had begun counting out loud at six, and by nine the next court was counting with him. Teo had quit writing. She took no notice of that either." },
    { t: 'p', text: "At eleven the game was over. The whistle went and Ruth Ann handed the ball up to the boy on the ladder. She went to the bench and got her cardigan." },
    { t: 'p', text: "“**I did warn them,**” she said. She said it to no one, doing up the buttons." },
    // Beat sheet §0: Ruth Ann's dossier gains one line here (every road). Engine fx.cast merges; the full bio is repeated.
    { t: 'set', fx: { cast: { ruthann: { bio: 'From LaGrange County. Nursing. Cannot tell a lie and can tell when she hears one. Writes in blue ink, on one side. Would not put a number in a letter, because a number in a letter can be shown to people. Said it to you on Tenth Street instead: “It was nine in September. It is four.” Met you on Tenth Street at five to seven on a holiday, coming from the wrong direction, and chose not to ask. “You are smiling at a parking meter.” You said you lost a game on Friday. “That is not a reason I have heard before. I will keep it.” Serves underhand. Did warn them.' } } } },
    { t: 'p', text: "It was two games to none. Sully ran at Lincoln with his chest out and his arms back, from some distance. Lincoln watched him come, and understood what it was, and stood his ground and let it happen. It moved him four feet. Bree lay down flat on the court. Kelsey took the cap off the purple marker with her teeth and wrote the score on the inside of her wrist, both games, and blew on it." },
    { t: 'p', text: "“*Scoreboard,*” she said, to the wrist." },
    { t: 'p', text: "He was at the drinking fountain when Ruth Ann came to it. She waited her turn a yard off. It was a measured yard." },
    { t: 'p', text: "“Eleven,” he said." },
    { t: 'p', text: "“At home the net was between the wash-line poles, and my mother’s beans were behind the one corner. I was told what would happen if a ball went into the beans.” She drank and straightened up. “So I learned the other corner.” “Your captain thanks the ball.”" },
    { t: 'p', text: "“She thanks most things.”" },
    { t: 'p', text: "“Yes. She thanked me for the shoes, and they are not hers either.”" },
    { t: 'p', text: "Ruth Ann looked across the gym. Kelsey was down at the far bench, stuffing blue shirts back into the laundry bag and telling Shayna something with both arms. Ruth Ann looked at her for the length of one breath." },
    { t: 'p', text: "“I find that honest,” she said." },
    { t: 'p', text: "She did not say what else she found. She dried her mouth with the back of her wrist and looked down at her feet. “These are Bernadette’s. I told her ten o’clock.” She went back along the wall the way she had come, walking, past nine courts." },
    { t: 'p', text: "Kelsey came up with the laundry bag over one shoulder and her coat over the other. Her hair had come out of its band on one side. There was a red place on each forearm, and purple on her wrist. She stopped in front of him closer than a captain needed to, and no closer than that." },
    { t: 'p', text: "“Walk me?”" },
    { t: 'p', text: "It was not a question about walking. He took the bag off her shoulder." },
    { t: 'if', cond: "(s['kelsey.bond'] || 0) < 8", then: [
      { t: 'set', fx: { stat: { 'kelsey.bond': 1 } } }
    ] }
  ],
  next: 'teter_third'
});
