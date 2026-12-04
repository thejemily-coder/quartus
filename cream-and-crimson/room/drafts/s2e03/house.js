PART('house', {
  title: "Sitting Down",
  location: "Phi Lambda Nu · the front hall, the bar, the bunker",
  time: 'Mon Dec 14, 2009 · 5:45 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The house in finals week smelled of radiator dust and pepperoni and a great many people trying not to sleep. Somebody had left every lamp on. From the basement stairs came four voices taking turns at flash cards, *Elasticity—* *Of what?* *Of demand, Gabe, it’s always demand,* and the sound of a pizza box being folded the wrong way to make it fit a bin." },
    { t: 'p', text: "Drew Lindquist had the long table in the front room to himself, with the ledger open and the calculator and a stack of envelopes. He was doing the gas bill instead of his own studying. He looked up when the door went, and then he looked at Wes’s face, and then he went back to the gas." },
    { t: 'if', cond: "f.where === 'house'", then: [
      { t: 'p', text: "Wes put the Tupperware down on the end of the bar because his arm had stopped wanting it. It sat there with its masking tape facing the room. *Return on the 19th.*" }
    ] },
    { t: 'p', text: "Nobody had wiped the mirror. Strand’s minutes were still on it in grease pencil from Friday, gone soft at the edges where the heat off the bar lamp had got to them. *SATURNALIA MMIX. Present: everyone. Sober: the dog.* Further down, *DOOR (Kincaid).* Under that, underlined, *FUTON (Kincaid).* And at the bottom, in a hand that had been laughing: *The Queen has kissed a pledge. So noted. Nothing may be held against her.*" },
    { t: 'p', text: "He read it. He read all of it, top to bottom, as if somebody might test him." },
    { t: 'p', text: "The stereo behind the bar was still on Friday’s disc. Somebody had turned it down and not off, and it had been going round on repeat for three days to an empty room. An accordion, low. An old ruined voice asking a question and answering it, and then going back through the whole list." },
    { t: 'p', text: "Gabe Ostrowski came up the basement stairs with the folded pizza box under one arm and flash cards in his teeth. He took the cards out to talk." },
    { t: 'p', text: "“Columbus write back?”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“They will. They’re slow.” Gabe said it kindly, the way a man pats a car. “It’s Ohio.”" },
    { t: 'p', text: "Wes let it stand. It was a thing the house could carry for him, and they had carried it once already this week, all thirty of them, without being asked. He did not have it in him to hand them a heavier one." },
    { t: 'p', text: "Gabe went to the kitchen with the box. Brick came out of it." },
    { t: 'p', text: "He had a dish towel over his shoulder and a pot in his hands that he had been drying. He saw Wes’s face and stopped in the doorway. He did not ask. He stood there with the pot a second longer, and then he set it on the radiator and went behind the bar." },
    { t: 'p', text: "He took down a bottle of Evan Williams from the back of the shelf, the black label, with the seal still on it. He broke the seal with his thumb and put the bottle on the wood. He took down one glass, a short one, and put it next to the bottle, and turned it right side up." },
    { t: 'p', text: "“This one’s on nobody,” Brick said." },
    { t: 'p', text: "He walked away from it. He went back into the kitchen, and after a second Wes heard the water go on in there and the next pot go under it. He was a man held to January for something of his own, and he had nothing to give anybody this week but a bottle and his back." },
    { t: 'p', text: "Wes looked at it. He did not touch it yet." },
    { t: 'p', text: "Tack was in the door to the back hall. Nobody had heard him come. He had his Kentucky cap on and a can of Ale-8 in his hand and his sock feet on the cold boards. He looked at the bottle. Then he looked at Wes’s left wrist." },
    { t: 'p', text: "“Watch check.”" },
    { t: 'p', text: "Wes turned his wrist up. The buckle was on the worn hole. It was where she had put it." },
    { t: 'p', text: "“On.”" },
    { t: 'p', text: "Tack nodded, once, at the wrist, as if it had answered him and not Wes." },
    { t: 'p', text: "“Then drink sitting down.”" },
    { t: 'p', text: "He crossed the front room in his socks. He went behind the bar and reached past Brick’s bottle to the stereo, and turned it off in the middle of a bar. The accordion stopped with its mouth open. The list was nowhere near the end. The room was very quiet after it, and the four voices in the basement went on without noticing." },
    { t: 'p', text: "“Been four days of that,” Tack said." },
    { t: 'p', text: "Drew’s calculator went on adding behind them, a small dry sound like someone tapping a pencil on a desk. In the kitchen Brick had the tap running. Up the main stairs a shower started on two, and somebody yelled down it for whoever had taken the good towel, and nobody answered him. The house was doing what it did in finals week, which was carry on loudly around a man as long as he looked like he was studying." },
    { t: 'p', text: "Wes was not studying. He stood at the bar with his coat on and both hands flat on the wood either side of the empty glass, the way you stand at a counter waiting for a prescription, and the bottle stood there with its seal broken and waited with him." },
    { t: 'choice', id: 'e3c3_sit', style: 'action', prompt: "*He does not want anyone. He does not want to be alone with it.*", options: [
      { tag: 'The bunker', text: "Tack.",
        fx: { flag: { sat: 'tack' }, log: "Monday night. A bottle on a bar. You sat down." },
        blocks: [
          { t: 'p', text: "He looked at Tack. That was all he did, and it was enough." },
          { t: 'p', text: "“Door’s shut,” Tack said. “It ain’t locked.”" },
          { t: 'p', text: "He went down the back hall ahead of him. Wes took the bottle by the neck and the glass in his other hand and followed. In the bunker Tack turned the space heater on with the toe of his sock, and it ticked and began to smell of burnt dust, and the coil came up orange." }
        ] },
      { tag: 'The floor', text: "Wait. Teo will come.",
        fx: { flag: { sat: 'teo' }, stat: { 'teo.bond': 1 }, log: "Monday night. A bottle on a bar. You sat down." },
        blocks: [
          { t: 'p', text: "He sat on the bar stool at the end. He poured one, a short one, and did not drink it. Tack looked at him and at the glass and went back down the hall without a word, and Wes sat with his hands on either side of the glass on the bar and the mirror in front of him, while Drew ran the gas bill twice." },
          { t: 'p', text: "At seven o’clock exactly the front door opened. Teo Villarreal came in with his coat still on and frost in his mustache, as if somebody had sent for him." },
          { t: 'p', text: "“Nobody sent me,” Teo said. “I can count. One of you’s on five with the door shut and one of you ain’t in the building.” He had a square of foil in one hand, flat and warm-looking. He took one look at the glass and the bottle and Wes. “Not up here. Where’s the big guy live?”" },
          { t: 'p', text: "Wes took him down the back hall. Tack’s door was shut. It was not locked." }
        ] },
      { tag: 'Alone', text: "Nobody.",
        fx: { flag: { sat: 'nobody' }, log: "Monday night. A bottle on a bar. You sat down." },
        blocks: [
          { t: 'p', text: "He took the bottle and the glass through the kitchen, past Brick at the sink, who did not turn round, and out to the back steps. Three concrete steps and a dead porch light. Brick had shown him a phone out here in November." },
          { t: 'p', text: "He sat on the middle one. He poured. The cold came up through his jeans. The yard was dark, and beyond the yard the alley, and beyond the alley the backs of other houses with their own lit windows and nobody in any of them looking out." },
          { t: 'p', text: "He had perhaps twenty minutes of that. Then the boards of the kitchen behind him took a man’s weight, and the screen door went." },
          { t: 'p', text: "“I said sitting down,” Tack said. “I didn’t say by yourself. Bunker. Bring that.”" }
        ] }
    ] },
    { t: 'p', text: "The bunker was the back room off the end of the hall, which had been a pantry once and still had the shelves to prove it. The cot was made with the Army blanket tight enough to bounce a quarter. The little television sat dark on its milk crate with foil on the rabbit ears. On the workbench were the Ranger’s alternator in its rows of parts, and the cardboard box it had come in, with its lid shut on something Brick had put in there on Saturday." },
    { t: 'p', text: "On the alternator, where Dani had set it Friday night and straightened it, was the wreath." },
    { t: 'p', text: "Two jars of Kroger bay leaves and florist wire, and a staple where the wire had given up. It had gone a little brown at the tips. Nobody had moved it. With the heater on it smelled like a pot roast. He looked at it once and did not go near it." },
    { t: 'p', text: "He found a five-gallon bucket by the door, a joint-compound bucket, and turned it over and sat on it. Tack had the folding chair. Wes put his hand in his coat pocket for no reason and found under the cap and the lanyard a small hard thing in a crouch. He took it out. It was the catcher. He had not known he still had it on him. He set it on the crate by the cot, on its two-inch feet, facing the room with its mask on." },
    { t: 'if', cond: "f.sat === 'teo'", then: [
      { t: 'p', text: "Teo put the foil square down on the crate beside it." },
      { t: 'p', text: "“That’s a grilled cheese,” he said. “From the dining hall. I’m not asking you to eat it. I’m putting it in the room.”" },
      { t: 'p', text: "He sat on the end of the cot with his coat still on." }
    ] },
    { t: 'p', text: "He poured. He drank it sitting down, with the glass on his knee between swallows. It went down hot and lay in his stomach like a coal and did nothing else. Tack did not drink. He had the can of Ale-8 and he had a handful of sunflower seeds out of his shirt pocket, and he did not crack any of them." },
    { t: 'p', text: "The clock radio on the shelf over the cot was on, low, the way Tack kept it, a station out of Indianapolis that played old country after dark and did not talk much between songs. Somebody was singing about a train. Tack reached up without looking and turned it down another notch, not off." },
    { t: 'p', text: "Wes poured a second. He drank half of it and held the rest on his knee. The bucket was not a good seat. It had a lip that bit into the backs of his legs, and he did not move, because moving would have been something to do, and he had decided without deciding that he was not going to do anything." },
    { t: 'p', text: "Wes kept waiting." },
    { t: 'p', text: "There was nothing in his hands. He kept looking for it. The quiet didn’t come. He had thought it would, and that it would at least be something to do." },
    { t: 'p', text: "He knew the quiet. He had known it a long time. It came up from his feet when something was wrong with the world and he could see whose fault it was, and it made everything slow and clear and very simple, and it put a thing in his hands. He sat on the bucket and waited for it to come up, and nothing came. There was no one to give it to. There was a dock and a girl in her brother’s coat who had cried and been kind, and there was nothing in that for a pair of hands to do." },
    { t: 'p', text: "Tack had been looking at him wait." },
    { t: 'p', text: "“It ain’t that kind,” Tack said. “That kind you can hit. This kind you just got.”" },
    { t: 'p', text: "Wes looked at the glass." },
    { t: 'p', text: "“Dani ended it,” he said. “At four. On the dock.”" },
    { t: 'p', text: "Tack took his cap off. He turned it over in his hands and looked at the inside of it, the sweatband, the size tag, as if something might be written in there. Then he put it back on." },
    { t: 'p', text: "“She do it mean?”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“No. She wouldn’t.” The heater ticked. “Then you can’t even be sore. That’s the expensive kind.”" },
    { t: 'p', text: "Somebody had been standing on the bottom step of the back hall for some of that. It was Rhett Strand, in a cardigan over a Lady Gaga T-shirt, with an empty hand out for a legal pad that lived on the bunker shelf. He had heard enough. It was on his face, which was not a face built for hiding things; it had never been asked to. He stood in the doorway and visibly decided to be kind." },
    { t: 'p', text: "“Plenty of fish, Kincaid.”" },
    { t: 'choice', id: 'e3m2_fish', style: 'dialogue', prompt: "*“Plenty of fish, Kincaid.”*", options: [
      { tag: 'Dry', text: "“You wrote her into the minutes, Strand.”",
        fx: { flag: { fish: 'dry' } },
        blocks: [
          { t: 'p', text: "“You wrote her into the minutes, Strand.”" },
          { t: 'p', text: "Strand opened his mouth. He shut it." },
          { t: 'p', text: "“…I did. I did do that.” He looked down at his own hand, as if the grease pencil might still be in it. “In grease pencil.” He was, for once in his life, genuinely stricken. “I’ll, uh. I’ll get my pad.”" },
          { t: 'p', text: "He got it off the shelf without looking at the wreath. At the door he turned round." },
          { t: 'p', text: "“For the record, the house liked her.”" },
          { t: 'p', text: "“I know,” Wes said. “So did I.”" }
        ] },
      { tag: 'Sharp', text: "“Don’t.”",
        fx: { flag: { fish: 'sharp' }, setStat: { 'wes.temper': 3 } },
        blocks: [
          { t: 'p', text: "“Don’t.”" },
          { t: 'p', text: "It was one word, and quiet, and it came out of him from somewhere lower than the others. His thumb went to the buckle and moved on it." },
          { t: 'p', text: "Tack did not look up from the seeds in his palm." },
          { t: 'p', text: "“Watch check.”" },
          { t: 'p', text: "Wes looked at his own thumb. He took it off the buckle." },
          { t: 'p', text: "“…On.”" },
          { t: 'set', fx: { setStat: { 'wes.temper': 2 } } },
          { t: 'p', text: "“Understood,” Strand said. “Withdrawn. Stricken from the record.” He reached the legal pad down off the shelf by feel, and went back up the steps the way he had come, backwards, with his eyes on the two of them." }
        ] },
      { tag: 'Let it go', text: "Let him have it. He means well.",
        fx: { flag: { fish: 'let' } },
        blocks: [
          { t: 'p', text: "“Thanks, Rhett.”" },
          { t: 'p', text: "Strand brightened. He had been forgiven for something and was a man who always took the second helping. “And honestly, if you think about it, statistically, a campus of forty thousand—”" },
          { t: 'p', text: "“Legal pad’s on the shelf behind you,” said Tack." },
          { t: 'p', text: "That was the end of the second sentence. Strand took the pad and went." }
        ] }
    ] },
    { t: 'if', cond: "f.sat !== 'teo'", then: [
      { t: 'p', text: "It was after nine when the bunker door opened again. Teo Villarreal stood in it with his coat still on and the walk from Briscoe on him, frost in his mustache and his ears red." },
      { t: 'p', text: "“Nobody sent me,” he said. “I can count. One of you’s on five with the door shut and one of you ain’t in the building.”" },
      { t: 'p', text: "He came in. He had a square of foil in his hand, folded flat. He put it down on the crate, next to the catcher." },
      { t: 'p', text: "“That’s a grilled cheese. I’m not asking you to eat it. I’m putting it in the room.”" },
      { t: 'p', text: "He sat on the end of the cot with his coat on." }
    ] },
    { t: 'p', text: "“You keep it this hot in here?” Teo said, after a while, to Tack." },
    { t: 'p', text: "“I been in a desert. I’m owed.”" },
    { t: 'p', text: "“My dad keeps the house at sixty-two. He says the furnace is a union job and he ain’t paying it overtime.”" },
    { t: 'p', text: "“Your dad and me’d get along.”" },
    { t: 'p', text: "“Nobody gets along with my dad. He likes it.” Teo unbuttoned the top of his coat, one button, as a concession. “He’d like you, though. You count stuff.”" },
    { t: 'p', text: "It was the kind of talk two men make over a third one so that he does not have to, the way you keep a radio on in a room where somebody is sick. Wes knew what it was. He was grateful for it, in the part of him that was still doing anything, and he let it go on over his head." },
    { t: 'p', text: "Teo did not say her name. He did not say what five had looked like on his way out of the building, and Wes did not ask him. He sat with his elbows on his knees and looked at the heater with Tack, and the three of them watched it be orange." },
    { t: 'p', text: "After a while Wes unfolded the foil. The sandwich had gone soft and the cheese had set. He ate half of it. Teo pretended not to see that, very badly." },
    { t: 'p', text: "Near eleven Teo stood up. “I got chem at eight,” he said, “and I got a floor.” He put a hand on top of Wes’s head on his way past, flat, for a second, the way you count heads getting off a bus, and took it off, and went." },
    { t: 'p', text: "The bunker got quieter after he had gone. The heater clicked off and on by itself. Upstairs the flash cards had stopped. Tack cracked a seed at last, and spat the shell into the can, and spoke to the space heater." },
    { t: 'p', text: "“She give you a reason, or she give you a speech?”" },
    { t: 'p', text: "“A reason.”" },
    { t: 'p', text: "“You gonna say it?”" },
    { t: 'choice', id: 'e3c4_tack', style: 'dialogue', prompt: "*She said a name on the dock. Once.*", options: [
      { tag: 'Told', text: "Tell him the name. “She says I’m in love with Caroline Whitlock.”",
        fx: { flag: { tackName: 'told' }, stat: { 'tack.bond': 1 } },
        blocks: [
          { t: 'p', text: "“She says I’m in love with Caroline Whitlock.”" },
          { t: 'p', text: "Tack did not move. Two weeks ago, in this room, with a West Point speech on the little set, he had said *Huh* about that name. Tonight he said nothing at all, for long enough that the heater clicked off and the coil went from orange to gray." },
          { t: 'p', text: "“The one put her hand on your neck.”" },
          { t: 'p', text: "“Yes.”" },
          { t: 'p', text: "“On them stairs.”" },
          { t: 'p', text: "“Yes.”" },
          { t: 'p', text: "Tack nodded, slowly, several times, to the floor." },
          { t: 'p', text: "“I ain’t gonna tell you what I think,” he said. “You’d take it for a fact, and it’s only what I think.” He stood and set the can on the shelf. “I will say the desk girl ain’t never been wrong in front of me. Not one time.”" }
        ] },
      { tag: 'Kept', text: "“A reason. It’s hers. I’m not saying it for her.”",
        fx: { flag: { tackName: 'kept' } },
        blocks: [
          { t: 'p', text: "“A reason. It’s hers. I’m not saying it for her.”" },
          { t: 'p', text: "“Good,” Tack said. “Then I don’t want it.”" },
          { t: 'p', text: "The heater ran. Tack rolled a seed between his finger and his thumb and did not crack it." },
          { t: 'p', text: "“You know which, though.”" },
          { t: 'p', text: "“…Yeah.”" },
          { t: 'p', text: "“Then you got it and I don’t. And that’s the right way round.”" }
        ] },
      { tag: 'Half', text: "“She says there’s somebody else. There isn’t. I didn’t do anything.”",
        fx: { flag: { tackName: 'half' } },
        blocks: [
          { t: 'p', text: "“She says there’s somebody else. There isn’t. I didn’t do anything.”" },
          { t: 'p', text: "“I believe you didn’t do nothing.”" },
          { t: 'p', text: "Tack looked at him then, straight, for one second longer than a man looks at another man in a small room." },
          { t: 'p', text: "“That ain’t what you said she said, though. You answered a different question.” He leaned over and set his own can on the crate by the catcher, and slid it across. “Drink your pop.”" }
        ] }
    ] },
    { t: 'p', text: "By midnight the bottle was a quarter down. Tack looked at the level in it the way he had looked at Sully’s cup on the mantel on Friday." },
    { t: 'p', text: "“That’s a third by one o’clock, at that rate,” he said. “And a third’s where I take it off you. I ain’t your mother. I’m the guy counting.”" },
    { t: 'p', text: "He went up the back hall for the dog’s water dish. Wes heard the tap go in the kitchen, and Tack saying something to Herman B in the voice he kept for the dog, which was the same voice with the edges sanded off." },
    { t: 'p', text: "Wes sat on the bucket by himself for the first time all night. The catcher looked at him from the crate through its mask, crouched, ready for a pitch nobody was going to throw. Forty-nine of them standing up, Tack had said. They only had the one position." },
    { t: 'p', text: "The wreath was on the alternator. With the heater on, the whole room had her in it." },
    { t: 'p', text: "He picked up the bottle by its neck and the catcher off the crate, and went up the back hall after Tack, and past the kitchen, and through the front room, where the mirror still said *nothing may be held against her,* and out the front door into the cold." }
  ],
  next: 'porch_one'
});
