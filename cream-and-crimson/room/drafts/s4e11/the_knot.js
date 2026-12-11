// S4E11 the_knot — "I'll Hold His" — SET PIECE (long, light). A marina on Lake Monroe (unnamed): the road in, the shop, the docks, the deck bar.
// Sat May 1, 1:30–6:50 PM. Wes, Tack, Sully ONLY (Q5); Denny; Teddy and Lincoln by text. Sully "Seventy-eight." at the causeway and to Denny.
// [S] the surveyor's lath with orange flagging north of the marina turn, along the back of the lot: one line, uninterpreted; 6:50 text to Jim
// *orange. yes.* / *Hm.* Denny: "You're the one thought of the watch." / Tack: "I'm the one held it." / "Ain't got one. Never did."
// THE KNOT (per showrunner + usual.js): Denny teaches Tack the cleat hitch, slowly, twice ("outranked by a cleat"); Tack shows him the Campbell
// rope knot back ("That ain't a boat knot."). "I'LL HOLD HIS" PAID: Tack takes Denny's bow line; Denny holds the beer; Denny laughs.
// Sully/Denny (four modest lines): "I ain't swung at a man since Reagan." (his phrase re-pointed, knowingly); Mishawaka; the streak (told Teddy
// at Christmas); "Then count. I ain't your mother." Derby on the bar TV: "My Old Kentucky Home" (Tack's gray cap off; Sully in the blue Kentucky cap), Super Saver and Borel on the
// rail in the slop (no post time, no favorite, no other horse); Denny "Rail. Shortest way round."; "Home" off a pontoon radio after (title only).
// m12 s4e11m12_derby (Lincoln's book). c12 s4e11c12_tack (temper / house / her): LAST ADVICE verbatim, same on all three. Ruth Ann and Caroline
// unnamed. NEVER: Ruth Ann/Ellen; a drink for Sully; the key; "Don't be a hero"; the marina named; Bloomington's sky; Jordan told to Denny; the misreading voiced twice; Tack ruling on her.
// Q12: THE VOICING (once, to Tack, common text before the LAST ADVICE; no names); flag limboVoiced.
// Flags: tackMetDenny, knotTaught, heldHisLine, sullySeventyEight, sinceReagan, tackLastAdvice, derbySaver, parcelStakes, s4e11Tack.
// Stats: tack.bond +1; sully.bond +1; lot.odds +1 on Super Saver.
PART('the_knot', {
  title: "I’ll Hold His",
  location: "A marina on Lake Monroe · the shop, the docks, the deck bar",
  time: 'Sat May 1, 2010 · 1:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Tack’s Ranger had a bench seat and a transmission with a personality, and they went south on 446 three across: Tack driving, in the gray cap, with his left elbow out the window; Sully in the middle with his bad knee folded up against the dash and the blue Kentucky cap on, a size too big, the brim pushed up with one finger; Wes on the door, with Lincoln’s envelope in his shirt pocket, buttoned in. Tack drove the limit. Cars stacked up behind them on the two-lane and went round on the straights, and Tack let every one of them go with a small nod, as though waving them through a gate." },
    { t: 'p', text: "The road dropped down through the trees and came out on the causeway, and all at once there was water on both sides of the truck, flat and brown-green and enormous, with the wind roughing it up in patches. The sky over the lake was low and the color of dishwater, and it spat and quit and spat again." },
    { t: 'p', text: "Sully looked out the windshield at it." },
    { t: 'p', text: "“Seventy-eight,” he said. To the windshield. To the lake, maybe. Not to either of them." },
    { t: 'p', text: "Nobody said it back. It was not that kind. Wes had sent the number back by text at seven that morning, and the lake did not need a copy." },
    { t: 'set', fx: { flag: { sullySeventyEight: true } } },
    { t: 'p', text: "There was a gravel apron at the north end of the causeway, with one light pole. He knew it. He had been sick over that guardrail in November at two in the morning, in a car that was not his, and he found he wanted to say so." },
    { t: 'p', text: "“I was sick over that rail once,” he said. “November.”" },
    { t: 'p', text: "Tack did not look over. “Which end.”" },
    { t: 'p', text: "“North.”" },
    { t: 'p', text: "“Then we’re past it.”" },
    { t: 'p', text: "Sully did not ask what November. He had his own Novembers." },
    { t: 'p', text: "North of the marina turn, on the right, there was a line of wooden lath stakes in the weeds with fresh orange flagging tied to the tops. It ran along the back of the marina lot and on into the trees. Wes looked at it, as he had been asked to. He did not ask anybody about it. Tack swung the Ranger in at the sign and the stakes went by in the side mirror, orange, orange, orange, and were gone." },
    { t: 'set', fx: { flag: { parcelStakes: true } } },
    { t: 'card', kind: 'location', text: "THE MARINA · 1:52 PM" },
    { t: 'p', text: "In December the lot had been a row of shrink-wrapped pontoons on trailers like a row of teeth. Now the teeth were in the water, every slip full, and the place smelled of gasoline and wet rope and somebody’s charcoal. By the fuel dock a deck bar stood out over the water, a plywood roof on four posts, a cooler of bait under one end and a cooler of beer under the other, and a dozen boat people in it already, in the kind of hats men buy on vacation and wear for thirty years." },
    { t: 'p', text: "The shop building was where it had been. The bay door was rolled up. A pontoon sat on a trailer in front of it with its engine cover off, and the blue S-10 was nosed up beside it, chalkier than in December. And Denny came out of the bay wiping his hands on a rag, in a clean flannel shirt with the sleeves rolled, and Wes understood from the shirt, and from the swept concrete behind him, that his uncle had been told they were coming and had cleaned something. Possibly everything." },
    { t: 'p', text: "Denny looked at Wes and nodded. Then he looked at Tack." },
    { t: 'p', text: "He looked at him the way he had looked at Wes in December: all the way up, slowly, from the boots to the cap, the way a man reads a hull." },
    { t: 'p', text: "“You’re the one thought of the watch,” Denny said." },
    { t: 'p', text: "“I’m the one held it.” Tack put his hand out. “Lyle Tackett. I told this one at Christmas, bring him by. I said I’d hold yours. I got two wrists.”" },
    { t: 'p', text: "Denny took the hand. The two of them shook once, two men who knew exactly how much a hand could take and did not need to find out. Then Denny let go and turned his own left wrist over, palm up, between them, so Tack could see it. It was bare. It was the same color all the way round." },
    { t: 'p', text: "“Ain’t got one,” Denny said. “Never did.”" },
    { t: 'p', text: "Tack looked at the wrist for some time. He looked at it the way he looked at a load that had been strapped wrong, with patience and a kind of grief." },
    { t: 'p', text: "“Well,” he said. “Hell. I come all this way.”" },
    { t: 'p', text: "Sully laughed out loud, one bark. Denny did not laugh, but something went on round his eyes that Wes had seen there maybe twice, and he jerked his head at the bay and said there was coffee, and that was Tack and Denny met." },
    { t: 'set', fx: { flag: { tackMetDenny: true } } },
    { t: 'card', kind: 'time', text: "2:40 PM" },
    { t: 'p', text: "Denny was one man, and a Saturday on a lake in May wanted about four. A rented pontoon had to come round from the fuel dock to slip nineteen, with a family from Columbus on its deck wearing the specific helplessness of people who had paid for something. Denny went down the dock to bring it in. Tack went with him without being asked. Sully went where Tack went, and took the stern with a fender." },
    { t: 'p', text: "Denny brought her in on the throttle so gently the hull kissed the bumpers. Tack was on the bow with the line, and when it came time to make it off he dropped to a crouch at the cleat and threw something on it, fast, a wrap and three tucks and a hitch over the top, and stood up and set his boot against it and leaned his weight back on the line. It held. It would have held a truck." },
    { t: 'p', text: "Denny looked at it." },
    { t: 'p', text: "“What’s that,” Denny said." },
    { t: 'p', text: "“Holds.”" },
    { t: 'p', text: "“Oh, it holds. It’ll hold till you want it off. Then it’s yours for about an hour.” Denny crouched. He had the whole thing undone in two pulls, with the hands that were his father’s, and he shook the line out and looked up at Tack from the dock planks. “Watch.”" },
    { t: 'p', text: "He showed him. Under the horn, round, across the top in a figure eight, once and again, then a turn flipped under itself so it locked, and the tail laid flat so the next man could see what had been done. Slowly. Twice." },
    { t: 'p', text: "Wes knew it already; Denny had shown him in December. Denny looked at him once over Tack’s shoulder, and Wes made the stern line off without being asked. Denny glanced at it and looked away, which from Denny was a diploma." },
    { t: 'p', text: "Tack got it on the third try. On the second he had put the locking turn the wrong way round, and the whole hitch had slid off the horn and lain on the dock like a dead snake, and Sully had said, “Sergeant,” in a voice of enormous respect, and Tack had not looked at him." },
    { t: 'p', text: "On the third it locked. Tack looked at it the way he had looked at the bare wrist. Then he looked at Denny." },
    { t: 'p', text: "“That’s good,” he said. “That’s a good knot.”" },
    { t: 'p', text: "“It’s a cleat hitch. They had ’em before the Army.”" },
    { t: 'p', text: "“They had about everything before the Army.” Tack picked up the tail of a spare line off the dock box and turned it over in his hands. “I’ll show you one back. Fort Campbell. For comin’ down a rope out of a thing that’s leavin’.”" },
    { t: 'p', text: "He showed him. It was a quick, ugly, beautiful thing, two loops and a pass through and a hard yank, and Denny watched it once with his head on one side." },
    { t: 'p', text: "“That ain’t a boat knot,” Denny said." },
    { t: 'p', text: "“No sir.”" },
    { t: 'p', text: "“Do it again. Slow.”" },
    { t: 'p', text: "Denny got it on his third try, as Tack had, and was more pleased than Wes had ever seen him, which in Denny’s case meant that he untied it and did it a fourth time without looking at anybody, and hung the line on its peg." },
    { t: 'if', cond: "(s['tack.bond'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'tack.bond': 1 } } } ] },
    { t: 'set', fx: { flag: { knotTaught: true } } },
    { t: 'card', kind: 'time', text: "4:15 PM" },
    { t: 'p', text: "The next boat in was a bass boat with two brothers in it who had caught nothing since six. Denny went down to it with a can of beer in his left hand, open, his first and only, which he had opened on the dock rail with the bottom of a lighter for the Derby and had been nursing since. He took the bow line in his right hand as the boat came in. He looked at the cleat. He looked at the beer. He was a man with one more job than he had hands for." },
    { t: 'p', text: "Tack reached over and took the line out of his hand." },
    { t: 'p', text: "“I said I’d hold somethin’,” Tack said, and crouched, and made it off with the hitch he had learned an hour and a half ago, tail laid flat." },
    { t: 'p', text: "Denny stood on the dock with nothing in his hands but a can of beer. He looked at the can. He looked at the man holding his rope." },
    { t: 'p', text: "And he laughed. Out loud, once, with his whole chest, his head going back. Wes had heard his uncle laugh perhaps four times in his life, and none of them had been like this." },
    { t: 'set', fx: { flag: { heldHisLine: true } } },
    { t: 'card', kind: 'location', text: "THE DECK BAR · 5:05 PM" },
    { t: 'p', text: "Sully had a Coke from the bait cooler, with the minnows. Denny had not offered him a beer. Denny had not made anything of not offering. He had said, at two o’clock, “Cooler’s there,” and pointed at both coolers with the same finger, and left it." },
    { t: 'p', text: "They were on the bench at the rail of the deck, the two of them, with the lake behind them and the television not yet on the race. Wes was four feet away on an upturned bucket with a bag of pork rinds Tack had bought on the grounds that they were Kentucky food." },
    { t: 'p', text: "Sully said it himself. Denny was the kind of man you found you had told something before you had decided to." },
    { t: 'p', text: "“Seventy-eight.”" },
    { t: 'p', text: "Denny looked at him. “Seventy-eight what.”" },
    { t: 'p', text: "“Days.”" },
    { t: 'p', text: "Denny looked at the Coke. He did not say good for you, or any of the things people said. He turned his own can a quarter turn on the rail." },
    { t: 'p', text: "“Mine’s in years,” he said. “It ain’t the same animal. I ain’t swung at a man since Reagan.”" },
    { t: 'p', text: "He said it on purpose. They were his own words from December, about a family table, and he had picked them up and pointed them at a bar in Mishawaka in 1987, and three and a half years, and a man who would not get his eye back." },
    { t: 'p', text: "“Man gets scared of his own streak,” Denny said. “I told the little one that at Christmas. About a football team. It’s true about more’n football. You get scared of it, that’s all right. That’s just it havin’ some weight.”" },
    { t: 'p', text: "Sully did not say anything for a while. He drank some of the Coke. Out on the water a pontoon full of girls in visors went by with its radio going, and he watched it all the way across." },
    { t: 'p', text: "“I’m gonna keep counting,” he said." },
    { t: 'p', text: "“Then count,” Denny said. “I ain’t your mother.”" },
    { t: 'p', text: "Sully laughed, the short one, through his nose. It had sounded like a kindness, and it was one." },
    { t: 'p', text: "Wes stayed on his bucket. He did not come nearer. *Since Reagan.* His uncle had swung once, and it had cost him three and a half years and a brother, and he had come out and gone south till there was a lake, and built a whole life on the side of a hill out of not doing it again. And two nights ago Wes had stood on North Jordan Avenue at eleven at night with his right hand closed on his left wrist, and walked." },
    { t: 'if', cond: "(s['sully.bond'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'sully.bond': 1 } } } ] },
    { t: 'set', fx: { flag: { sinceReagan: true } } },
    { t: 'p', text: "His phone went in his pocket. It was Carmel, by way of a twelve-year-old." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'teddy', items: [
      { from: 'teddy', text: "won 7-4. i caught all 6. PB 0. threw out 1 at 2nd. DNP 6 for 6", time: 'Sat 5:11 PM' },
      { from: 'teddy', text: "dad says hm. it was a good hm", time: 'Sat 5:11 PM' }
    ] },
    { t: 'p', text: "Six innings. No passed balls. *Did not panic*, six for six. He sent back *proud of you bud.* The phone went again." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Lincoln', items: [
      { from: 'lincoln', text: "The book is open on a horse race. I am informed that it is regional. State your selection or abstain. — L.Z.", time: 'Sat 5:14 PM' }
    ] },
    { t: 'choice', id: 's4e11m12_derby', style: 'phone', app: 'sms', thread: 'Lincoln', prompt: "*State your selection or abstain.*", options: [
      { tag: 'Pick', text: "Super Saver.", sms: "Super Saver.", time: '5:16 PM',
        fx: { flag: { derbySaver: 'saver' }, log: "Sat May 1. Lincoln opened a book on the Derby. I took Super Saver." },
        blocks: [
          { t: 'p', text: "He did not know one horse from another. He knew that one had a name like a coupon, and that the jockey on it, according to the man in the vacation hat at the end of the bar, liked to go up the inside like he had a key to it. That seemed like enough." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Lincoln', items: [
            { from: 'lincoln', text: "Entered. The book records that you have chosen a horse named for a discount. The book makes no comment.", time: 'Sat 5:17 PM' }
          ] }
        ] },
      { tag: 'Defer', text: "“whatever my uncle’s got”", sms: "whatever my uncle's got", time: '5:16 PM',
        fx: { flag: { derbySaver: 'denny' }, log: "Sat May 1. Lincoln opened a book on the Derby. I took whatever Denny had." },
        blocks: [
          { t: 'p', text: "He leaned over on the bucket. “Lincoln wants a horse. What’ve you got.”" },
          { t: 'p', text: "Denny looked at him as if he had been asked which of his teeth he liked best. “I don’t bet horses. I never been to Louisville. I watch the rail.”" },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Lincoln', items: [
            { from: 'lincoln', text: "Your uncle has no horse. Entered as an abstention by proxy. The book respects a man who watches the rail.", time: 'Sat 5:19 PM' }
          ] }
        ] },
      { tag: 'Abstain', text: "Abstain.", sms: "abstain. it's not my region.", time: '5:16 PM',
        fx: { flag: { derbySaver: 'abstain' }, log: "Sat May 1. Lincoln opened a book on the Derby. I abstained." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Lincoln', items: [
            { from: 'lincoln', text: "Entered. The book records that the region is yours by the width of one river. The book will not press.", time: 'Sat 5:17 PM' }
          ] }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "EARLY EVENING" },
    { t: 'p', text: "The television was bolted to the post over the bait cooler, an old tube set in a steel cage, and somebody had found NBC on it, mostly. Louisville was under rain. The track at Churchill Downs was soup. The men in the deck bar said so to each other knowledgeably, as though any of them had ever stood in it." },
    { t: 'p', text: "Then the band at the track started the song, and the crowd in Louisville started singing it in the rain, and Tack stood up off the bench and took his cap off. Beside him, a second late, Sully took off the blue one, which was Tack’s, and Kentucky’s. Tack did not look." },
    { t: 'p', text: "He did not make anything of it. He stood at the rail of a plywood bar in Indiana with the gray cap against his chest, and his face did nothing at all. He was from Pike County, and it was his state’s song, and a dozen men in vacation hats went quiet one after another without knowing why. When it was done he put the cap back on and sat down." },
    { t: 'p', text: "Sully looked at Wes behind Tack’s back. Wes shook his head a quarter of an inch. Sully nodded, and did not do a bit." },
    { t: 'p', text: "They went off in the slop, twenty horses in a wall of brown spray, and for a while you could not tell any of them from any other. Then one of them came up the inside. It went to the rail as if there were nowhere else on the track and stayed there the whole way round, mud flying off it in sheets, and in the stretch it went away from them." },
    { t: 'p', text: "The man on the television was shouting *Super Saver* and *Calvin Borel*, and somebody at the end of the bar was shouting *Bo-rail*, and it was Borel’s third Derby in four years. The deck bar made the noise a deck bar makes, a dozen men with no money on it slapping the rail and the posts and each other." },
    { t: 'p', text: "Denny had not moved. He took a swallow of the beer." },
    { t: 'p', text: "“Rail,” he said. “Shortest way round. Everybody knows it, and one fella does it.”" },
    { t: 'p', text: "Tack, beside him, looking at the television with his arms folded: “Huh.”" },
    { t: 'p', text: "From Tack, about anything that had happened in Kentucky, that was an anthem." },
    { t: 'if', cond: "f.derbySaver === 'saver'", then: [
      { t: 'if', cond: "(s['lot.odds'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'lot.odds': 1 } } } ] },
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'Lincoln', items: [
        { from: 'lincoln', text: "The discount has won. The book is paying out to one member, who is you. You are owed four dollars and the respect of the chair. — L.Z.", time: 'Sat 6:34 PM' }
      ] }
    ] },
    { t: 'p', text: "Out at the fuel dock somebody’s pontoon radio had come on, loud, and it was playing “Home,” the one with the whistling, and the girls in visors were singing along at the top of their lungs, badly, and getting the words wrong, and not caring." },
    { t: 'card', kind: 'location', text: "THE END OF THE FUEL DOCK" },
    { t: 'p', text: "Afterward Sully went up to the shop with Denny, because Denny had said the pontoon on the trailer had a fuel line he did not trust and Sully had said his old man had once had a boat on Wolf Lake that nobody trusted, and the two of them had gone off up the gravel discussing it as if it were a matter of theology." },
    { t: 'p', text: "Tack and Wes sat on the end of the fuel dock with their boots hanging over the water. The lake was cool. It was moving under them in small slaps against the pilings. Tack had the seeds out. He was not spitting the shells in the lake; he was putting them in his shirt pocket, because it was Denny’s lake." },
    { t: 'p', text: "It was Tack’s last Saturday that was not a graduation. Neither of them said so. Next Saturday there would be gowns, and after that the Ranger would point south. Wes had a question, and he had been carrying it around all day, and it was going to have to be now." },
    { t: 'choice', id: 's4e11c12_tack', style: 'dialogue', prompt: "*It is the last Saturday.*", options: [
      { tag: 'Temper', text: "Ask him about the temper.",
        fx: { flag: { s4e11Tack: 'temper' }, log: "Sat May 1, the end of the fuel dock. I asked Tack about the temper. He told me something else." },
        blocks: [
          { t: 'p', text: "“The temper,” Wes said. “After you’re gone. Who holds it.”" },
          { t: 'p', text: "Tack split a seed. “You do. You been doin’ it. Thursday you done it on a sidewalk with a phone in your face. That one’s handled, Catcher. I ain’t worried about that one.” He put the shell in his pocket. “It’s the other one.”" }
        ] },
      { tag: 'House', text: "Ask him about the house.",
        fx: { flag: { s4e11Tack: 'house' }, log: "Sat May 1, the end of the fuel dock. I asked Tack about the house. He told me something else." },
        blocks: [
          { t: 'p', text: "“The house,” Wes said. “In the fall. What do I watch for.”" },
          { t: 'p', text: "“Brickman’ll be fine. Sullivan’ll count. Lindquist’ll do the books and say no adjectives.” Tack split a seed. “The house is the easy one. You wrote it a rule. It’s a good rule. It’ll hold.” He put the shell in his pocket. “That ain’t what you’re askin’, though. It’s the other one.”" }
        ] },
      { tag: 'Her', text: "“What do I do about her.”",
        fx: { flag: { s4e11Tack: 'her' }, log: "Sat May 1, the end of the fuel dock. I asked Tack what to do about her." },
        blocks: [
          { t: 'p', text: "“What do I do about her,” Wes said." },
          { t: 'p', text: "Tack did not ask which her. He split a seed, slowly, and put the shell in his pocket, and looked out at the water for so long that Wes thought he was not going to answer." },
          { t: 'p', text: "“I ain’t gonna say a name on a dock,” he said. “It’s your uncle’s dock.”" }
        ] }
    ] },
    { t: 'p', text: "“A watch is a thing one man can hold for another,” Tack said. “I know. I done it. This here ain’t a watch.”" },
    { t: 'p', text: "He was quiet a minute. A boat went by, way out, towing nobody." },
    { t: 'p', text: "“I told you once, don’t carry it. Hold it or use it. That was about a thing in a truck, and I was right about that thing. This here’s a different animal. This one you don’t get to use. And nobody can hold it for you. I know which girl, Catcher. I been knowin’ since March. Kitchen phone rang at two in the mornin’, and I didn’t need tellin’ who.”" },
    { t: 'p', text: "He did not say her name. He was not going to say it on a dock." },
    { t: 'p', text: "Wes had not decided to say the rest. It was out over the water before he had." },
    { t: 'p', text: "“I think she’s done with it,” he said. “I think she’s let me go.”" },
    { t: 'p', text: "Tack split a seed. “She say that.”" },
    { t: 'p', text: "“She hasn’t said anything. All week. That’s the point.” Wes kept his eyes on the lake. “She calls every night. Wednesday she moved it out of my way, and Thursday she put it back. Lunch Tuesday, lunch Thursday. She’s kind. There’s a girl I’ve been walking home. The girl went and told her that same night, before I ever got the chance, and what came back was one word. Since then she’s been correct.”" },
    { t: 'p', text: "Tack cracked a seed and did not say anything." },
    { t: 'p', text: "“If it mattered to her she’d say something,” Wes said. “She’s a person who says things.” He stopped. “She’s keeping the telephone on so I don’t feel dropped. That’s what it is. I think she decided I ought to go and have it.”" },
    { t: 'p', text: "The shell went in the pocket." },
    { t: 'p', text: "“And it’s been a good week,” Wes said. “That’s the part I can’t get straight. I like who I’m walking home. I’m not looking for a way out of that. It’s just that this other thing is sitting right next to it, and it doesn’t care.”" },
    { t: 'p', text: "Tack did not say anything for a long time. Down the dock a halyard was ticking against a mast. He ate one seed, and took his time over it." },
    { t: 'p', text: "“You ask her?”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Then what you got’s a quiet,” Tack said. “And you’re readin’ it. Man can read a quiet whichever way he’s scared of.” He turned the bag over in his hand. “I ain’t on that phone. I don’t know what she’s done. I told you a long time back what kind it is, the kind you can’t even be sore at. Expensive kind. It ain’t got cheaper.”" },
    { t: 'p', text: "He put the shell with the others." },
    { t: 'p', text: "“That don’t change what I come out on this dock to say,” Tack said." },
    { t: 'set', fx: { flag: { limboVoiced: true } } },
    { t: 'p', text: "“What you been doin’ all spring,” he went on, “is handin’ it to people. Good women. I watched you. You set it in their hands and you said, hold this a minute while I go see about her. And they held it. And it was heavy, ’cause it’s heavy. And one at a time they set it down. One of ’em said so on a staircase. Loud. You told me.”" },
    { t: 'p', text: "Wes did not say anything. The water slapped the pilings." },
    { t: 'p', text: "“You carry it or you set it down, Catcher. Them’s the two. Don’t hand it to nobody to hold. Not a nice girl. ’Specially not a nice girl.”" },
    { t: 'p', text: "He split another seed. He looked at it, and put the shell in his pocket with the rest." },
    { t: 'p', text: "“Carryin’ it’s a job. I done fifteen months of a job like it, in a place didn’t have a tree. You can do it sober or you can do it stupid.” He shrugged, very slightly. “It’s the same weight either way.”" },
    { t: 'p', text: "Wes did not answer with a promise. He did not have one. He looked at the water." },
    { t: 'p', text: "“Yeah,” he said." },
    { t: 'p', text: "“Think harder,” said Tack. He had said it at the chapter-room door after elections, two weeks ago, and he knew he had, and he said it again anyway, because it had not been done the first time." },
    { t: 'set', fx: { flag: { tackLastAdvice: true } } },
    { t: 'p', text: "There was a girl at Read with eleven hairpins who had told him at a bike rack, a week ago tonight, that she had decided anyway. He had kissed her more than once since, and liked every one, and there was a night in his room he was still not done thinking about. Sitting on the end of his uncle’s fuel dock, he did not know which of Tack’s two he was doing with her. This morning he would have said neither. He tried to say it now, and could not get it to come out the same." },
    { t: 'card', kind: 'location', text: "THE LOT · 6:44 PM" },
    { t: 'p', text: "At the truck he took the envelope out of his shirt pocket, to make sure of it, and Denny, coming down the gravel with Sully, saw the block capitals on the front and stopped." },
    { t: 'p', text: "*J. R. KINCAID, M.D.*" },
    { t: 'p', text: "“That’s for Jimmy,” Denny said." },
    { t: 'p', text: "“It’s from Lincoln. Installment three.”" },
    { t: 'p', text: "“The Chinese kid.” Denny considered the envelope. “Still payin’.”" },
    { t: 'p', text: "“Fifteen of them.”" },
    { t: 'p', text: "“Huh.” He nodded at it as at an engine that had started on the first pull. “Tell your dad a man’s payin’ him by the month and ain’t late once. He won’t know what to do with himself.”" },
    { t: 'p', text: "He buttoned it back in. It would go to Carmel on the eighth, by hand, as the chair required." },
    { t: 'p', text: "Denny and Tack stood at the tailgate of the Ranger. They were the same height, near enough, and they stood the same way, weight back on the heels, hands in no pockets." },
    { t: 'p', text: "“You graduate,” Denny said." },
    { t: 'p', text: "“Saturday.”" },
    { t: 'p', text: "“Then what.”" },
    { t: 'p', text: "“Then I see about a little girl in Tennessee.”" },
    { t: 'p', text: "Denny nodded slowly, the way he would have nodded at a compass heading somebody had given him that he agreed with." },
    { t: 'p', text: "“Come by,” he said, “and I’ll show you that cleat back.”" },
    { t: 'p', text: "“I got it now.”" },
    { t: 'p', text: "“I know you got it. Come by.”" },
    { t: 'p', text: "Denny went back up the gravel wiping his hands on the rag, and did not wave, and did not go in either, until the trees had taken him." },
    { t: 'p', text: "The stakes went by again on the left, orange in the weeds. Wes got his phone out." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dad', items: [
      { from: 'wes', text: "orange. yes.", time: 'Sat 6:50 PM' },
      { from: 'jim', text: "Hm.", time: 'Sat 6:51 PM' }
    ] },
    { t: 'p', text: "That was all. He put the phone away." },
    { t: 'p', text: "They went north three across, with the lake going flat and bright behind them in the side mirror. Tack drove the limit. Sully was asleep before they reached the causeway, with the blue cap down over his eyes and his good knee against Wes’s and his bad one against the dash, and he snored like a generator all the way back to Bloomington, and nobody woke him, and nobody turned the radio down." }
  ],
  next: 'drawer'
});
