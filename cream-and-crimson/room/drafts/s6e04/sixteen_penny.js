// S6E04 sixteen_penny — "Sixteen-Penny" — TIER-1 · cold open (DECISIONS R5 WALT; S6E04 sheet sc 1). Group C. target 2,100.
// Sat Sep 18, 2010, 6:50 AM – 5:10 PM, Westfield (a roof, then a stoop). Card break: 11:40 PM, Carmel, his old room (Teddy's archive now).
// m1 s6e04m1_radio (knows | denies) -> s6e4Radio. c1 s6e04c1_nail (thanks | know | pocket) -> s6Walt. m3 s6e04m3_call (tell | keep) -> s6e4NailTold.
// Call #146 (hers; calls.count +1). s6FifthDraft true. Hamilton wound at ten at the kitchen sink (sunday_saab relies on this).
// Callbacks used here only: Beto "Doc." (arrival; + m1 denies), Walt "Son." (once), Garland "Rained." (once), the nail / *8-21*, card rule 1.
// Garland: a finisher on the summer site, a roofer when there is roofing; short weeks since spring (the column's unnamed roofer, sc 9/12).
// WKU: kickoff 5 PM; only Doss's opening return on the truck radio; no final, no announcer, no station.
// NEVER: a speech from Walt; the August sentence repeated aloud or quoted; the fight; Caroline warm in words; contractions in her mouth.
PART('sixteen_penny', {
  title: "Sixteen-Penny",
  location: "Westfield, Indiana · a new house off 161st Street",
  time: 'Sat Sep 18, 2010 · 6:50 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He had slept three hours, in his clothes, on top of the covers in his old room. He was in Westfield by ten to seven with a gas-station coffee and a sandwich in a triangle box. The sky was clear and very high, and it was cold enough that the coffee steamed when he took the lid off." },
    { t: 'p', text: "The house stood at the end of a new street that had been a bean field in the spring: a green sign, curbs, three houses, and stakes where the other eleven would go. This one was framed and sheathed, with the felt down on the roof and a pallet of shingle bundles on the lawn under a tarp. There was dew on the tarp and on the felt and on everything." },
    { t: 'p', text: "Beto was at the tailgate of the white truck threading a nail coil into a gun. He did not turn round." },
    { t: 'p', text: "“Doc.”" },
    { t: 'p', text: "“Beto.”" },
    { t: 'p', text: "Chuy was asleep in the red truck with his hood up. Walt Ziegler stood in the drive with his clipboard and his tooth-colored hard hat, drinking coffee from a thermos lid. Garland Tuttle sat on his own bumper strapping on his knee pads. He was past sixty. He finished concrete when there was concrete and roofed when there was roofing, and since the spring there had been four days of either in most weeks, and some weeks three." },
    { t: 'p', text: "“Cold one,” Wes said to him." },
    { t: 'p', text: "“Rained,” said Garland, and buckled the second strap." },
    { t: 'p', text: "It had not rained in a month. It was what Garland said to anything he did not intend to discuss, and on a Saturday at seven that was most things." },
    { t: 'p', text: "They waited twenty minutes for the dew to come off the felt. Nobody went up on wet felt for Walt; a man had done it once, years ago, and Walt still referred to him only as *the one from Kokomo*. At twenty past seven Walt capped the thermos and said, “Up.”" },
    { t: 'card', kind: 'time', text: "7:20 AM · the roof" },
    { t: 'p', text: "Wes carried bundles, eighty pounds apiece, up the ladder on his right shoulder, and set them along the ridge in twos so they would not slide. Beto and Garland laid shingle. Chuy snapped the chalk lines, and the blue chalk hung in the air after each snap like breath." },
    { t: 'p', text: "His hands remembered more than he had expected; three weeks of holding a pen had not got into them yet. By nine he was on his knees on the south slope beside Garland, feeding him shingles off the stack in the order Garland liked them. Garland drove four nails into each one with the gun, *chuff chuff chuff chuff*, and did not look up, and held out his hand for the next one, and Wes put it there." },
    { t: 'p', text: "The roof went up in courses, and the black granules came off on the knees of his jeans. Below them Garland’s radio sat on his tailgate playing for nobody, and every half hour it came round to the song that was on every station in America that month." },
    { t: 'choice', id: 's6e04m1_radio', style: 'action', prompt: "“Teenage Dream,” for the third time since seven. His mouth has been moving. Chuy has seen it.", options: [
      { tag: 'Own it', text: "He knows the words. He lives with forty men.",
        fx: { flag: { s6e4Radio: 'knows' }, log: "Sat Sep 18. On the roof in Westfield Chuy caught me knowing the words to the Katy Perry song. I owned it." },
        blocks: [
          { t: 'p', text: "Chuy caught him on the second chorus. He was snapping a line, and he stopped with the string in his hand and pointed at Wes down the length of it like a man identifying a suspect." },
          { t: 'p', text: "“He knows it. Beto. He knows every word.”" },
          { t: 'p', text: "“I live with forty men,” Wes said. “It’s a hazard.”" },
          { t: 'p', text: "Chuy laughed so hard he had to sit down on the roof. Beto said something to him in Spanish, and Chuy laughed harder, and Wes did not ask." }
        ] },
      { tag: 'Deny it', text: "“Never heard it.”",
        fx: { flag: { s6e4Radio: 'denies' }, log: "Sat Sep 18. On the roof in Westfield Chuy caught me knowing the words to the Katy Perry song. I said I'd never heard it." },
        blocks: [
          { t: 'p', text: "Chuy caught him on the second chorus. He was snapping a line, and he stopped with the string in his hand and pointed at Wes down the length of it like a man identifying a suspect." },
          { t: 'p', text: "“He knows it. Beto. He knows every word.”" },
          { t: 'p', text: "“Never heard it,” Wes said, and fed Garland a shingle." },
          { t: 'p', text: "Beto did not stop nailing. “Doc lies like a doctor,” he said, to the roof." }
        ] }
    ] },
    { t: 'p', text: "They capped the ridge at a quarter to twelve. Walt walked the whole roof once along the peak, slowly, looking down at it on both sides, and climbed down without a word, which was the inspection." },
    { t: 'card', kind: 'time', text: "1:05 PM · the stoop" },
    { t: 'p', text: "At lunch Garland unwrapped his bologna from waxed paper as if it had come in the mail. Then he went back up to finish the flashing, because the roof was what he was being paid for, and the rest of them set to the front stoop." },
    { t: 'p', text: "The forms had gone in on Thursday: three steps and a landing, and a short apron where the walk would meet the drive. A truck came at half past one with a short load and grumbled about it. Wes ran the screed with Walt on the other end. Then they waited for the bleed water to come up and go off again. That was most of finishing, the waiting. Concrete would tell you when." },
    { t: 'p', text: "At ten past two Walt took the mag float off the tailgate and held it out to him. He did not say anything." },
    { t: 'p', text: "Wes took it." },
    { t: 'p', text: "He knelt on a board on the landing and worked it. Long arcs, the leading edge just up, until the paste came up and the surface went from rough to closed. He ran the edger round the forms and cut the joint across the apron against a straight two-by-four. He did the treads from the top down and came off backward onto the grass. Then he waited, and pressed a thumb at the margin, and pulled the broom across the whole of it in one direction." },
    { t: 'p', text: "Partway through the landing he looked up. Beto was standing at the foot of the walk with his arms folded, watching. He watched for about forty seconds. Then he unfolded his arms and went back to the truck and began coiling hose." },
    { t: 'p', text: "That was the review. Wes had worked for Beto all summer, and he knew that there would not be another." },
    { t: 'card', kind: 'time', text: "4:50 PM · the tailgate" },
    { t: 'p', text: "Walt and he were alone at the white truck for a minute while the others loaded out the barrows. The stoop was going gray in the low sun behind them, with the broom lines across it." },
    { t: 'p', text: "Walt asked him one question about school, and it was not about school." },
    { t: 'p', text: "“You eating.”" },
    { t: 'p', text: "“Yes sir.”" },
    { t: 'p', text: "“Son.”" },
    { t: 'p', text: "That was the whole of it. Then Walt leaned in through the window of the truck and slid the ashtray out of the dash, and took something out of it, and held it out to him across the tailgate." },
    { t: 'p', text: "It was a sixteen-penny nail. It was the nail. In August, on the last Saturday, Walt had put it in his hand over a slab of wet concrete, and Wes had written the date in the slab with it, one number crooked, and Walt had taken the nail back. It had been in the ashtray ever since, by the look of it, with the receipts and a quantity of sand. There was a turn of blue painter’s tape round the shank now, below the head. On the tape, in carpenter’s pencil, in Walt’s square block hand, was *8-21*." },
    { t: 'p', text: "Walt held it out. He did not explain it. He was not a man who explained a nail." },
    { t: 'choice', id: 's6e04c1_nail', style: 'action', prompt: "A sixteen-penny nail with a turn of blue tape on it, held out across a tailgate. *8-21*, in Walt’s hand.", options: [
      { tag: 'Thank him', text: "“Thanks, Walt.”",
        fx: { flag: { s6Walt: 'thanks' }, log: "Sat Sep 18. Walt gave me back the nail from August with the date on a piece of tape. I thanked him." },
        blocks: [
          { t: 'p', text: "He took it. “Thanks, Walt.”" },
          { t: 'p', text: "“Don’t thank me,” Walt said. “It’s a nail.”" },
          { t: 'p', text: "He went back to his clipboard. But he had said six words, which for Walt at the end of a day was a speech, and they both knew it." }
        ] },
      { tag: 'Say so', text: "“I know what it is.”",
        fx: { flag: { s6Walt: 'know' }, log: "Sat Sep 18. Walt gave me back the nail from August with the date on a piece of tape. I told him I knew what it was." },
        blocks: [
          { t: 'p', text: "He took it. “I know what it is.”" },
          { t: 'p', text: "Walt looked at him. He looked at him for longer than he had looked at the roof." },
          { t: 'p', text: "“Then I don’t have to say it,” he said, and went back to his clipboard." }
        ] },
      { tag: 'Pocket it', text: "Put it in his shirt pocket and button the pocket.",
        fx: { flag: { s6Walt: 'pocket' }, log: "Sat Sep 18. Walt gave me back the nail from August with the date on a piece of tape. I buttoned it into my shirt pocket." },
        blocks: [
          { t: 'p', text: "He took it, and put it point down in the pocket of his shirt, and buttoned the pocket over it." },
          { t: 'p', text: "Walt looked at the buttoned pocket. He nodded at it once, the way a teacher nods at the right answer on a test he had not been sure the class would get, and went back to his clipboard." }
        ] }
    ] },
    { t: 'p', text: "Nobody said the rest of it. In August, over that slab, Walt had told him a thing about coming back, and had told him particularly what it was not. Now he had put it in his hand, with a turn of tape on it, so that it could not get lost in a drawer." },
    { t: 'p', text: "At five o’clock they loaded out. Garland turned up the radio on his tailgate. Indiana was kicking off at Western Kentucky, and almost at once the man on the radio began to shout: Tandon Doss had taken the opening kick and gone eighty-seven yards with it, and nobody had laid a hand on him." },
    { t: 'p', text: "“Huh,” said Garland." },
    { t: 'p', text: "“Called it,” said Chuy. “Beto. I said Doss. This morning I said Doss.”" },
    { t: 'p', text: "Nobody waited for the first down. The trucks went off down the new street past the stakes, one after the other, with the game going in both of them." },
    { t: 'card', kind: 'time', text: "11:40 PM · Carmel" },
    { t: 'p', text: "His old room was not his room. Teddy had ruled it an archive in August, in writing, and the archive had arrived: four banker’s boxes under the window, labeled in orange marker by decade, *IU BOX SCORES 1976–1989* and onward. His mother had made the bed with hospital corners anyway." },
    { t: 'p', text: "He had wound the Hamilton at ten at the kitchen sink, standing, while his mother wrapped the end of a meatloaf for him in foil and did not ask him anything. Now he lay on top of the bed with his shoulder aching in a way that pleased him, and the room smelled of cardboard." },
    { t: 'if', cond: "f.s6Walt === 'pocket'", then: [
      { t: 'p', text: "The shirt was over the back of the desk chair, and the nail was still in the pocket, and the pocket was still buttoned. He had not taken it out. He found he did not want to." }
    ], else: [
      { t: 'p', text: "The nail lay on the windowsill, on its side, with the tape turned up so he could read it from the bed. *8-21*. Walt’s nines and his eights were the same shape." }
    ] },
    { t: 'p', text: "The phone went at twenty to twelve." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Sat 11:40 PM' }
    ] },
    { t: 'p', text: "He heard Kappa Rho first. Music, a door, a great many girls laughing at one thing on a staircase. Then a door shut and the house went away all at once, as though it had been switched off." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "“I am in my room. The door is shut. Downstairs they are watching the highlights of a football game, and screaming at a young man named Doss as if he could hear them.”" },
    { t: 'p', text: "“I heard it live. On a truck.”" },
    { t: 'p', text: "“Then you have the advantage of them.” A pause; the creak of a chair. “Tell me what you did with your hands today. I should like the particulars.”" },
    { t: 'p', text: "She was not angry. He listened for it, and it was not there. She did not tell him that it was not there, either, which was like her." },
    { t: 'p', text: "He gave her the particulars: the dew, the bundles in twos, the float, and the waiting, which was most of it, and the broom pulled one way only so that whoever lived there would not go down the steps on his back in January." },
    { t: 'p', text: "“You finished it,” she said. “Yourself.”" },
    { t: 'p', text: "“He handed me the float.”" },
    { t: 'p', text: "“That is not what I asked.”" },
    { t: 'p', text: "“I finished it myself.”" },
    { t: 'p', text: "“Good.”" },
    { t: 'choice', id: 's6e04m3_call', style: 'dialogue', prompt: "She has the particulars. There is one more, on the windowsill, with a turn of tape on it.", options: [
      { tag: 'Tell her', text: "Tell her about the nail.",
        fx: { flag: { s6e4NailTold: true }, log: "Sat Sep 18. Caroline called from Kappa Rho. I told her about Walt's nail." },
        blocks: [
          { t: 'p', text: "He told her about the nail. He had to begin in August to do it, with the slab and the date in it and the crooked number, and Walt taking the nail back. Then the ashtray, and the tape, and *8-21* in pencil. He told it in order, and plainly, as she liked things told." },
          { t: 'p', text: "She was quiet for a while. It was not her pencil sort of quiet. It was the other sort." },
          { t: 'p', text: "“He gave you the date back,” she said." },
          { t: 'p', text: "“Yeah.”" },
          { t: 'p', text: "She did not do anything else with it. She let it lie where he had put it. Then she said that she had a column to file by Wednesday and nothing to put in it, and asked him whether anybody on the roof had said anything worth having." },
          { t: 'p', text: "“Garland’s been on four-day weeks since spring,” he said, “and some weeks three, and he roofs on Saturdays for whoever’ll have him, and today that was Walt.”" }
        ] },
      { tag: 'Keep it', text: "Keep the nail. Give her Garland instead.",
        fx: { flag: { s6e4NailTold: false }, log: "Sat Sep 18. Caroline called from Kappa Rho. I didn't tell her about the nail. I told her about Garland." },
        blocks: [
          { t: 'p', text: "He looked at the nail and did not tell her about it. He did not know why. It was not a secret. It was only that it was the size of a nail, and if he said it out loud it would become the size of a sentence." },
          { t: 'p', text: "She said that she had a column to file by Wednesday and nothing to put in it, and asked him whether anybody on the roof had said anything worth having." },
          { t: 'p', text: "“There’s a man on the crew named Garland,” he said. “He’s been on four-day weeks since spring, and some weeks three, and he roofs on Saturdays for whoever’ll have him, and today that was Walt.”" }
        ] }
    ] },
    { t: 'p', text: "In the silence on the line he heard the pencil, a soft sound on a notebook held on a knee. It went for about as long as his sentence had, and stopped." },
    { t: 'p', text: "“What does he say about it?”" },
    { t: 'p', text: "“He says ‘Rained.’”" },
    { t: 'p', text: "“I beg your pardon?”" },
    { t: 'p', text: "“That’s what he says when he doesn’t want to talk about a thing. It hasn’t rained in a month.”" },
    { t: 'p', text: "“I do not yet have a subject,” she said. “I have a man on a roof. It is a start.” Then: “Reid is in Bowling Green until tomorrow. I am going to sleep now. I was up until three reading about the Federal Reserve, which is the same as a roof.”" },
    { t: 'p', text: "“It’s not the same thing.”" },
    { t: 'p', text: "“It is very nearly. Goodnight, Kincaid.”" },
    { t: 'p', text: "She waited." },
    { t: 'p', text: "“Goodnight.”" },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'card', kind: 'time', text: "12:25 AM · the den" },
    { t: 'p', text: "He could not sleep after that. He went down in his socks, stepped over the fourth stair, and woke the family Dell under the green glass lamp in the den." },
    { t: 'p', text: "He opened the Fifth Paper. He did that most days, wherever he was. It was a black banner across the top of a white page, and three words under it and a year: *SUSPENDED THROUGH FALL 2010.* Below that, the one line a reader had left, unanswered." },
    { t: 'p', text: "It was hers. He had no way into it and had never wanted one. But the first rule on the laminated card he had carried since winter was about a different thing that had gone quiet once, and he found it was the sentence he wanted." },
    { t: 'p', text: "He opened a blank document beside it, and typed." },
    { t: 'p', text: "*It is closed. It is not dead. A paper that is not printing is still a paper, the way a house with the lights off is still somebody’s house. Somewhere in Hamilton County a man is on short weeks and nobody has telephoned him to ask how that is going, and this paper would have telephoned him. It would have asked the question once, and written down the answer, and printed only what it could prove. It is closed. When it opens it will not have to explain where it has been.*" },
    { t: 'p', text: "He read it through. It was a reader’s paragraph, written at half past midnight in his father’s den, and he knew exactly what she would do to the second sentence with a pencil." },
    { t: 'p', text: "He saved it. He named the file *draft*, because that was what it was, and closed it. He did not send it to anybody. It was not his to post, and he had never meant it to be posted. He had only wanted it to exist somewhere, on a night when a man had handed him back a date." },
    { t: 'set', fx: { flag: { s6FifthDraft: true } } },
    { t: 'p', text: "He turned off the lamp, and went up, and stepped over the fourth stair again, out of habit." }
  ],
  next: 'seventeen'
});
