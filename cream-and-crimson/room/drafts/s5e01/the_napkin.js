// S5E01 the_napkin — "In Transit" — TIER-1 (Wes/Caroline). THE TALK, part three (bible 4.1 beat 8), and the user's ending (Q4).
// Sat May 15, 9:00-10:40 PM, the picnic table under one park lamp, then the lot. Heat 3. Colin's Sheaffer comes out of her bag
// (held since the porch, eight days). c9 s5e01c9_first (chicago | carmel): which he asks for first; all four lines go on the napkin:
// June: Chicago. / July 4: Carmel. / late July: the city. / August: ?   Signed C.E.W., dated. She caps the pen and gives it back
// ("It has been lent to a good cause twice."); napkin and pen to his shirt pocket. TOUCH #16: both her hands round his on the table;
// she is crying and smiling ("I am very happy. I should like that entered. I did not know one could be both."). The coat goes on at
// last; the gray LAMBDA NU sweatshirt has been folded inside it all day: "It is in transit. I have not said for how long."
// 10:30, the cars. TOUCH #17, THE LAST PHYSICAL MOMENT: her hand at the back of his neck, HER FOREHEAD TO HIS, eyes closed, four or
// five breaths. NO KISS. "To the face." / "Good night, Wes." (her S5 #6). Separate cars; she leaves first.
// NEVER: a kiss on any part of anyone; a hug; "That doesn't count."; the words from the step; a date for August; Reid; names; a promise.
// Flags: s5e1VisitFirst, s5NapkinPlan, s5PenReturned, s5Forehead. Stats: caroline.bond +1, trust +1, tension +1; wes.want +1.
PART('the_napkin', {
  title: "In Transit",
  location: "West Lafayette · Tapawingo Park, the picnic table",
  time: 'Sat May 15, 2010 · 9:00 PM',
  pov: 'wes',
  heat: 3,
  blocks: [
    { t: 'p', text: "The table was where they had left it, and so was the bag. Nobody had wanted two empty paper cups and a stack of napkins. There was one lamp in that end of the park, on a green pole by the path. It had come on while they were on the bridge. It made a room of the table and about ten feet of grass, and beyond that there was the dusk, and the sound of the river going by in it." },
    { t: 'p', text: "They sat down on the benches this time, like people, across from each other. She had taken her hand off his at the foot of the bridge, when the path narrowed. He could still feel where it had been, like a place on his arm where he had leaned on something a long time." },
    { t: 'p', text: "She looked into the paper bag. She took out a napkin and smoothed it flat on the boards with the side of her hand. It was white, with the name of the place across one corner in orange." },
    { t: 'p', text: "“This will do. It is a document of record in several states.” She held out her hand, palm up, as she had held it out along a porch rail for a half-sheet. “A pen.”" },
    { t: 'p', text: "He patted his shirt pocket, from habit. There was a phone in it. “I don’t have one.”" },
    { t: 'p', text: "“You do. You lent it to me on a porch.”" },
    { t: 'p', text: "She opened her bag and reached down past the wallet and the dark telephone, and brought out Colin’s Sheaffer." },
    { t: 'p', text: "He knew it at once. It had the white dot above the clip, and it was heavier than it looked. He had handed it up to her along the rail at two in the morning. She had signed with it. He had taken the half-sheet back by its near corner, and he had never once thought about the pen. It had gone into the pocket of a sweatshirt, and across a street, and north." },
    { t: 'p', text: "“You’ve had that for eight days.”" },
    { t: 'p', text: "“I have. It went into the pocket when I had signed, and my hands went in after it. I held on to it for the better part of four hours. I was in no condition to notice what I was holding.” She uncapped it. “It has been to Lake Forest. It has sat on my desk through four telephone calls and I have not said a word about it. I wanted one thing in my keeping that I should be obliged to bring back.”" },
    { t: 'p', text: "She tried the nib on the corner of the napkin, one short stroke. The ink took." },
    { t: 'p', text: "“Now. We are both employed. You begin on Monday at seven for your father. I begin after the holiday, downtown, four days in the week. Between us we have perhaps a dozen weekends and one national holiday, and I do not propose to waste them on the telephone. I want to see you this summer. As much as it can be done. It will not be a great deal, and I want every bit of it.” She looked up. “Where do you want to see me? Begin there.”" },
    { t: 'choice', id: 's5e01c9_first', style: 'dialogue', prompt: "*A napkin. A pen that has been to Lake Forest.*", options: [
      { tag: 'Hers', text: "“Chicago. I want to see where you’re from.”",
        fx: { flag: { s5e1VisitFirst: 'chicago', s5NapkinPlan: true }, log: "Sat May 15, 9 PM, the picnic table. She asked where I wanted to see her this summer. I said Chicago first. I want to see where she’s from." },
        blocks: [
          { t: 'p', text: "“Chicago,” he said. “I want to see where you’re from.”" },
          { t: 'p', text: "“You have seen Chicago. You were there in January. I walked you up and down it in a scarf.”" },
          { t: 'p', text: "“I saw it for a day, with a coat on. I want to see it when you live there.”" },
          { t: 'p', text: "She looked at him a moment. “I shall show you everything but the house,” she said. “You may have the lake, and the trains, and a place where I was once sick on a field trip. The house I shall describe. I describe it better than it is.”" },
          { t: 'p', text: "“I might have a futon. Strand’s got a sublet up by the ballpark.”" },
          { t: 'p', text: "“Mr. Strand and his private press. Of course he has.” She bent to the napkin. “And you will have me in Carmel. That is not a concession. I was going to ask.”" }
        ] },
      { tag: 'His', text: "“Carmel. Come meet the table.”",
        fx: { flag: { s5e1VisitFirst: 'carmel', s5NapkinPlan: true }, log: "Sat May 15, 9 PM, the picnic table. She asked where I wanted to see her this summer. I said Carmel first. I asked her to come meet the table." },
        blocks: [
          { t: 'p', text: "“Carmel,” he said. “Come meet the table.”" },
          { t: 'p', text: "“The table.”" },
          { t: 'p', text: "“There’s seven of us at it. There’s a list on the wall of what gets cooked. My little brother’ll show you a slide presentation. My dad says *Hm* and you won’t know which kind.”" },
          { t: 'p', text: "“I have met your mother’s pie plate,” said Caroline. “It lived in my room for some weeks, in a dish towel. I should like to meet its owner on her own ground.” She was quiet a second. “I should like that very much. You have no idea how much I should.”" },
          { t: 'p', text: "“And I come up there. I might have a futon. Strand’s got a sublet up by the ballpark.”" },
          { t: 'p', text: "“Mr. Strand and his private press. Of course he has.” She bent to the napkin. “Then Chicago goes first, since June does. I shall show you everything but the house.”" }
        ] }
    ] },
    { t: 'p', text: "She wrote. He watched the small slanted hand go down the napkin a line at a time. The paper was soft, and she wrote lightly so as not to tear it. She said each one as she set it down." },
    { t: 'p', text: "***June: Chicago.***" },
    { t: 'p', text: "“A weekend. You will telephone me a date when you know what your father does with Fridays.”" },
    { t: 'p', text: "***July 4: Carmel.***" },
    { t: 'p', text: "“I am told there are fireworks. I am told people sit on things to see them.”" },
    { t: 'p', text: "“They do. Lawn chairs, mostly.”" },
    { t: 'p', text: "“Then I shall learn the lawn chair. I am not too old.”" },
    { t: 'p', text: "***late July: the city.***" },
    { t: 'p', text: "She said the next thing levelly, as you read out a train time. “In the last week of July the Hallorans are in Canada, and the house on Green Bay Road is empty besides. I state it as a fact about July.”" },
    { t: 'p', text: "He took it as one. He did not ask a thing about it." },
    { t: 'p', text: "***August: ?***" },
    { t: 'p', text: "She made the question mark with some care, and put its dot on." },
    { t: 'p', text: "“I cannot see August from here,” she said. “I can see as far as about the twenty-fifth of July, and after that there is weather. I will not write down a month I cannot see. But I should like it left open, with its name on it.”" },
    { t: 'p', text: "“Leave it open.”" },
    { t: 'p', text: "Under the four lines she signed it, ***C.E.W.***, and beside that the date, as she would have dated a correction. She turned the napkin round with one finger and slid it across the boards to him. Then she capped the pen. She laid it on the table beside the napkin, with the clip up." },
    { t: 'p', text: "“It writes well,” she said. “It has been lent to a good cause twice. The desk returns it with thanks.”" },
    { t: 'p', text: "It was the first time since twenty past three that she had said *the desk.* He heard it come back. It did not sound like a wall going up. It sounded like somebody finding her coat at the end of a party." },
    { t: 'p', text: "He read the napkin through. It was four lines and three letters. He folded it once, with the writing in, and put it in his shirt pocket, behind the phone. He put the pen in beside it." },
    { t: 'set', fx: { flag: { s5PenReturned: true, s5NapkinPlan: true } } },
    { t: 'p', text: "His hand came back down onto the table. She took it." },
    { t: 'p', text: "She took it in both of hers. She had one under and one over, and she held on. It was not what she had done on the bridge. There she had set her hand on him as you set down a thing you mean to be able to pick up again. Here she held his hand as you hold on to a rail on a boat." },
    { t: 'p', text: "Nothing was said for a while. Moths had found the lamp. A car went by on the road with its windows down and a ball game on, and then the river came back." },
    { t: 'p', text: "She was crying. He saw it when he looked up. It was not much, and it made no sound. It was going down her face in the lamplight. She was also smiling. It was not the smile she had for rooms. It was a small, crooked one that he had seen perhaps four times, and it kept coming back while he watched. She did not take a hand away to see to her face. She did not turn it from the light. She did not tell him that it was nothing, or beg his pardon for it." },
    { t: 'p', text: "He did not try to fix it. He could think of nothing that was his to fix. He turned his hand over inside hers, so that it was palm up, and held still." },
    { t: 'p', text: "“I am very happy,” Caroline said. Her voice was thick, and quite clear. “I should like that entered. I am sitting in a public park in a county I could not have found last week, and I have just told a man I cannot give him a single date. I am very happy. I did not know one could be both.”" },
    { t: 'p', text: "“You can be both.”" },
    { t: 'p', text: "“Evidently. You might have told me. You have been both since about four o’clock.”" },
    { t: 'p', text: "“Twenty past three.”" },
    { t: 'p', text: "She laughed. It came out wet, with the honk in it, and she let it." },
    { t: 'card', kind: 'time', text: "10:20 PM" },
    { t: 'p', text: "It was cooler by the water once the dark was all the way down. She let go of his hand at last to rub her arms. Then she stood, and took the camel coat off the bench beside her. It had been over her arm and across her knees by turns since three o’clock in the afternoon." },
    { t: 'p', text: "She shook it out. Something gray came out of the inside of it, where it had been folded flat against the lining. She caught it before it reached the grass." },
    { t: 'p', text: "He knew that too." },
    { t: 'p', text: "She pulled it on over the navy dress and the pearls. She had to push the sleeves up. The house’s three letters came out across her chest under the park lamp, a hundred miles from the house. Then she put the coat on over it, at last, and left the coat open." },
    { t: 'p', text: "“You carried that around all day.”" },
    { t: 'p', text: "“I carried a coat. It is not my affair what a coat has in it.” She did up no buttons. “It is in transit. I have not said for how long.”" },
    { t: 'p', text: "They walked to the lot. It was a hundred yards, and they did not hurry it. The two cars were the only ones left. The Saab stood with its top down, and the Accord two spaces off. She put the top up. It took a minute, and it was a thing she did by herself, with two latches, and he stood and let her. She had a hundred and forty-five miles to drive, and an hour to gain at the state line." },
    { t: 'p', text: "Then there was nothing left to do with their hands." },
    { t: 'p', text: "They stood between the two cars. There was no question of a kiss. She had set down all afternoon what there was and what there was not, and he had agreed to it on a bridge. Both of them were standing in the question anyway. He could see that she was. She had her bag on her shoulder and her keys in her hand, and she was looking at his mouth, and then, with some effort, not." },
    { t: 'p', text: "She put the keys in the pocket of the coat." },
    { t: 'p', text: "She stepped in, and put her hand up to the back of his neck. It was her right hand. He knew the place. She had put it there once before, on a staircase in November, for about as long as it takes to say a sentence. He had been able to find the spot with his eyes shut ever since. Her fingers went up into the short hair there, and the palm was warm now. She brought his head down the two inches that it needed, and laid her forehead against his." },
    { t: 'p', text: "Her eyes were closed. He saw that, from no distance at all, before he closed his own." },
    { t: 'p', text: "It was very quiet. Her forehead was cool, and her hand was not. He could feel her breathing. It was not even. It came against his mouth and went away again, and came back. She smelled of the river, and of root beer, and of whatever she put on her wrists, and of his own sweatshirt, which had been in her house for a week. His hands were at his sides. He kept them there. It was harder than the step had been, because on the step there had been a foot and a half to work with." },
    { t: 'p', text: "Her mouth was an inch from his. It was no more than that. If either of them had lifted a chin, it would have been over. He did not move his by the width of a coin. Neither did she. It did not happen." },
    { t: 'p', text: "Four breaths. Five." },
    { t: 'p', text: "She let go first. Her hand came down off his neck slowly, the fingers last. She stepped back to where she had been. Her eyes opened. They were wet again, and she was smiling again, and she let him see both." },
    { t: 'p', text: "“To the face,” she said, as though it were a thing accomplished." },
    { t: 'p', text: "He nodded. He did not have a word that would have been any use." },
    { t: 'p', text: "She took the keys out of the coat. At the door of the Saab she stopped, with her hand on the top of it. “Good night, Wes.”" },
    { t: 'p', text: "“Good night.”" },
    { t: 'p', text: "She got in. The engine caught. The two white lamps came on and swung across him, and across the Accord and the dark grass, as she backed and turned. She put her hand up once inside the glass. Then the Saab went out of the lot and north on River Road, with its top up and a gray sweatshirt in it under a camel coat. He watched the tail lamps as far as the bend." },
    { t: 'set', fx: { stat: { 'caroline.bond': 1, 'caroline.trust': 1, 'caroline.tension': 1, 'wes.want': 1 }, flag: { s5Forehead: true } } },
    { t: 'p', text: "He stood in the lot. It was twenty to eleven. The lamp was still on over an empty table, and the river was going by behind it, at a walk." },
    { t: 'p', text: "He put his hand flat on his shirt pocket. There was a pen in it, and a paper napkin, over his heart." }
  ],
  next: 'taxi_cab'
});
