// S5E07 year_of_pigs — "Year of Pigs" — TIER-1 (Piper). Sat Aug 14, 2010, 2:30 PM to dusk. sc 4 of 26. Group C.
// Indiana State Fairgrounds, East 38th Street. Hot (adjectives only). Cap 1,700.
// Ruling 2 (DECISIONS Q9): the dairy sculpture is CHEESE in the Dairy Barn; "the butter cow" is Nana Lou's family name for it, owned once by Piper.
//   Deviation: her ruling line ends "to a man who was north" (not "at a rock show"): Piper has never been told where north was or what.
// Ruling 8: no Giant Slide. Generic Midway: a wheel, a ring toss. Year of Pigs (V); the World's Largest Boar, asleep, name not printed.
// E6 reads (real save: s5e6Fair 'copy', s5e6Timing 'sorry'): s5e6Fair (b1, her first line); s5e6Timing (b3, the Swine Barn line).
//   Timing 'sorry' quotes his E6 text (*i owe you a brickyard*) and the pencil circle (lap 140, twice round); she is not collecting.
// Seam A->C: Wes carries Friday's call for exactly one sentence at the gate.
// m3 s5e07m3_cow (call | play) -> s5e7Cow. c3 s5e07c3_wins (fish | flag | lost) -> s5PiperFair.
// NEVER: the Giant Slide; a butter cow as an object; Mick or Nana Lou in person; the Bloomington question (sc 5's).
// Flags: s5PiperFair, s5e7Cow, s5FairCheese.
PART('year_of_pigs', {
  title: "Year of Pigs",
  location: "Indianapolis · the Indiana State Fairgrounds, East 38th Street",
  time: 'Sat Aug 14, 2010 · 2:30 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "The lot was a hayfield with a man in an orange vest standing in it, waving cars into rows by a system known only to him. The man did not charge him, which Wes took for a bad sign, and he walked to Gate 1 through heat that came up off the grass as well as down from the sky. He had not slept well. Twelve hours ago a woman in Lake Forest had said goodnight to him and hung up on the last letter of his name, and he had brought that with him across a hayfield, and he set it down at the gate because there was somebody waiting there." },
    { t: 'p', text: "Piper was leaning on the ticket booth in cutoffs and a Speedway shirt washed so many times the checkered flag on it had gone gray. Her sunglasses were pushed up in her hair. The black phone stuck out of her back pocket like a pencil behind an ear. She had her arms folded, and she was timing him across the gravel. He could see her doing it." },
    // E6 read (§1.5 #6): Piper's first line at the gate, per s5e6Fair (copy | hold). One paragraph each; same warmth.
    { t: 'if', cond: "f.s5e6Fair === 'hold'", then: [
      { t: 'p', text: "“Sixty-one hours,” she said, before he got to her. “I filed from a butter cow at five past twelve on a Friday, and Lambda answered at five past one on a Monday morning from a gas pump. Doug ran the clock. Doug’s not mad. Doug’s *impressed.* Nobody’s ever held one of mine that long and come back.”" }
    ], else: [
      { t: 'p', text: "“Lambda copied,” she said, before he got to her. She checked the phone in her back pocket without taking it out, by feel, the way a man checks for his keys. “Lambda is on time. Lambda is, in fact, four minutes early. Mark it. Somebody mark it. I want it in the record that he showed up before the green.”" }
    ] },
    { t: 'p', text: "She pushed off the booth and took two ride wristbands out of her pocket. She had bought them already, and she put his on him herself, and she did not use her teeth this time. “It’s the Fair,” she said. “You’re not livestock today. Today you’re a *guest.*”" },
    { t: 'card', kind: 'location', text: "THE DAIRY BARN" },
    { t: 'p', text: "She took him there first, at a fast walk, past a line for milkshakes and a man selling hats with corn on them, and in at the big doors of the Dairy Barn. Inside, the air was ten degrees cooler and smelled of hay. Under the lights was a refrigerated case with a crowd around it, three deep. Children had their hands flat on the glass." },
    { t: 'p', text: "Behind the glass was a block of cheddar the size of a deep freeze, and coming out of it, carved to the waist, was a football player in pads with his arm cocked to throw. It was very orange. It was extremely well done. A sign said how many pounds it was, and the number was large enough that a man next to Wes read it aloud to his wife, as if it were a score." },
    { t: 'choice', id: 's5e07m3_cow', style: 'dialogue', prompt: "*It is cheese, and it is not a cow.*", options: [
      { tag: 'Call it', text: "“Stroud. That’s cheese.”",
        fx: { flag: { s5e7Cow: 'call' }, log: "Sat Aug 14. The butter cow turned out to be cheese. I said so." },
        blocks: [
          { t: 'p', text: "“Stroud,” Wes said. “That’s cheese.”" },
          { t: 'p', text: "“It *is* cheese.” She said it with enormous satisfaction, like a steward upholding a protest. “Thank you. Somebody finally said it out loud at this fair.”" }
        ] },
      { tag: 'Play it', text: "“Nana Lou’s right. Six.”",
        fx: { flag: { s5e7Cow: 'play' }, log: "Sat Aug 14. The butter cow turned out to be cheese. I scored it a six, like her grandmother." },
        blocks: [
          { t: 'p', text: "Wes looked at it a while, the way he had seen her look at a car. “Nana Lou’s right,” he said. “Six.”" },
          { t: 'p', text: "Piper put both hands over her face. “Oh, you can’t *do* that. You can’t back her up. She has never once in her life been backed up, she’ll be insufferable.” She took her hands down. “It’s cheese, Lambda.”" }
        ] }
    ] },
    { t: 'set', fx: { flag: { s5FairCheese: true } } },
    { t: 'p', text: "“Here’s the ruling,” she said, and dropped her voice, because there were children. “Indiana’s never had a butter cow. Iowa’s got the butter cow. Nana Lou’s been calling this thing the butter cow since 1961, and she scores it every year, and it’s always been cheese. I wasn’t going to explain that to a man who was north.” She looked at the football player. “Also it wasn’t out yet when I texted. It was a sheet with a shape under it, and Nana Lou scores the sheet. She says it keeps her honest. I called it a cow early.”" },
    { t: 'p', text: "“You’re always early.”" },
    { t: 'p', text: "“Half a second. Every time. It’s my one thing.” She took the phone out, stood on the toe of his boot for height, and photographed the cheese over the heads of four children. “Doug needs this. Doug’s been waiting all week to see what he scored.”" },
    { t: 'card', kind: 'location', text: "THE SWINE BARN" },
    { t: 'p', text: "The banner over the Swine Barn door said it was the Year of Pigs. Inside it was loud and close and smelled exactly the way it should, and the pens went back in rows a long way under the fans. The World’s Largest Boar had a pen to himself and a card with his name on it, and he was asleep on his side with the whole barn walking past him, the size of a sofa, breathing like the ocean. A girl in a 4-H shirt was hosing down the aisle around him with the care of somebody watering a lawn she was proud of." },
    // E6 read (§1.5 #8): by the Swine Barn, the timing sheet, per s5e6Timing (scored | sorry | teddy).
    { t: 'if', cond: "f.s5e6Timing === 'sorry'", then: [
      { t: 'p', text: "Piper looked at him over the rail for a long time. “That’s the most relaxed thing I’ve ever seen,” she said. “He’s got a whole fair going on around him and he’s just not in it.” She did not look at Wes. “You still owe me a Brickyard, by the way. Don’t think the pig got you out of it.”" },
      { t: 'p', text: "He had sent her that from his mother’s kitchen in July, five words in lowercase, with the lap chart still lying on the hall table behind him. She had them by heart, and she said them like a lap time. “It’s on the books,” he said." },
      { t: 'p', text: "“It’s on the books in pencil. I went round it twice.” She watched the boar breathe. Her thumb was going on the rail, once a second, keeping count of nothing. “I’m not collecting, Lambda. I just like knowing where it’s parked.”" }
    ], else: [
      { t: 'if', cond: "f.s5e6Timing === 'teddy'", then: [
        { t: 'p', text: "Piper looked at him over the rail for a long time. “That’s the most relaxed thing I’ve ever seen,” she said. She took a picture of the card with his name on it, and then one of the boar. “How’s my archivist. Tell him this is for the archive. Tell him it’s a primary source and he can’t have it till Thanksgiving.”" }
      ], else: [
        { t: 'p', text: "Piper looked at him over the rail for a long time. “That’s the most relaxed thing I’ve ever seen,” she said. Then, in his own flat lowercase, which she had by heart off a text from July: “Tower scores the boar a nine. The ears are a ten.” She looked at Wes to see if he had caught it. He had." }
      ] }
    ] },
    { t: 'p', text: "Outside, the sun came down on them like a lid. There was a line forty people long for the lemon shake-ups, and she stood at the back of it and looked up the midway, and he watched the voice arrive. It came up in her like a car coming out of the pits." },
    { t: 'p', text: "“And we’re *green* here on a Saturday afternoon at the Indiana State Fair, folks, half the state on the grounds and every one of them on old tires. Lambda and the Tower have pitted at the shake-up stand, and that is a long, long stop. That’s a strategy call. You don’t get a lemon in this heat without paying for it in track position.” She leaned out of the line to see. “Stroller on the inside. Double stroller. That is a wide car, and she is *holding her line,* and the man in the corn hat is going to have to go around her, and he will not. He will not. He has lifted. Look at him lift. That is a man who has been passed by a stroller in front of his whole family, and he has to live with it now.” A golf cart nosed through with two old women in it. “And here comes the safety car. Everybody bunch it up. Nobody passes the safety car. One time, at this fair, a boy passed the safety car, and they still talk about it in Brownsburg.” Somebody ahead of them got their shake-up and left. “Movement up front! The leader’s out of the pits, and he has taken the *large,* and he is spilling on the restart. He’s spilling. Sticky track in turn one. Everybody note that. And Lambda and the Tower move up to thirty-eighth, and there’s a lot of race left, and she has never once in her life been happier to be running thirty-eighth.”" },
    { t: 'p', text: "Three people in the line had turned round to listen. One of them clapped. Piper bowed from the waist without losing her place." },
    { t: 'p', text: "He paid for lunch at a stand with a hand-lettered sign. The pork tenderloin was breaded and pounded out so thin and wide that the bun sat in the middle of it like a coaster on a dinner plate. They split it standing at a tall table, and she took the pickles off his half without asking." },
    { t: 'p', text: "“You let me pay,” he said." },
    { t: 'p', text: "“I let you pay.” She ate a pickle. “That’s not upkeep. That’s lunch. Lunch is a different series.” She looked at the tenderloin. “I owed you a hubcap in May. This is more of a wheel. We’re square.”" },
    { t: 'card', kind: 'location', text: "THE MIDWAY" },
    { t: 'p', text: "The Midway was the Midway everywhere: rides that folded up onto trucks, barkers with headset microphones, a wheel turning slowly over all of it, and the ring toss, where a boy with a pierced lip leaned on the counter and told them it was three rings for five dollars and there were no tricks. Piper said that was the first trick. She bought six rings. She gave him three." },
    { t: 'choice', id: 's5e07c3_wins', style: 'action', prompt: "*A ring toss. What he walks away with.*", options: [
      { tag: 'Fish', text: "A goldfish in a bag.",
        fx: { flag: { s5PiperFair: 'fish' }, log: "Sat Aug 14, the State Fair. I won a goldfish at the ring toss. Piper called it upkeep." },
        blocks: [
          { t: 'p', text: "His third ring went over the neck of a bottle on the back row and stayed there, and the boy with the pierced lip, looking betrayed, handed down a goldfish in a plastic bag of water knotted at the top." },
          { t: 'p', text: "Piper looked at the fish. The fish looked at Piper. “That’s upkeep, Lambda,” she said. “That is a living thing that needs feeding. That’s the *definition.*” She took the bag off him by the knot and held it up to the light. “Fine. He’s mine. His name’s Upkeep. He rides in the cupholder.”" }
        ] },
      { tag: 'Flag', text: "A checkered flag on a dowel.",
        fx: { flag: { s5PiperFair: 'flag' }, log: "Sat Aug 14, the State Fair. I won a checkered flag on a stick at the ring toss and gave it to Piper." },
        blocks: [
          { t: 'p', text: "His third ring went over the neck of a bottle on the back row and stayed there. The boy with the pierced lip, looking betrayed, let him choose off the bottom shelf, and Wes chose a little checkered flag on a wooden dowel, the kind they sold to children at the track for a dollar." },
          { t: 'p', text: "He handed it to her. Piper held it like a person holding something that had been handed to her across a fence on the last lap. “Oh, that’s not fair,” she said. She waved it once, very small, at nobody. “You can’t just *give* somebody a flag. They’re earned. There are rules.” She did not give it back." }
        ] },
      { tag: 'Lose', text: "Nothing. She wins him one.",
        fx: { flag: { s5PiperFair: 'lost' }, log: "Sat Aug 14, the State Fair. I lost at the ring toss. Piper won me a pink plastic pig." },
        blocks: [
          { t: 'p', text: "He missed with all three. The rings came off the bottle necks as if the bottles had been greased, which Piper said they had." },
          { t: 'p', text: "Then she threw hers, underhand and fast, without seeming to aim at all, and the third one rang round a neck and settled. She chose off the bottom shelf without looking at anything else on it: a pink plastic pig the size of a fist, with *YEAR OF PIGS* on a ribbon round its middle. She put it in his hand. “There,” she said. “Now you’ve got something to show for it. Don’t tell anybody how.”" }
        ] }
    ] },
    { t: 'p', text: "She sent Doug the cheese while they walked. Then her thumbs went on a while longer, and his phone went in his pocket, and she stopped walking and watched him take it out and read it, standing beside her in the middle of the Midway." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "[photo]", time: 'Sat 6:12 PM' },
      { from: 'Doug', text: "lambda is at the fair. lambda is taller in daylight.", time: 'Sat 6:13 PM' }
    ] },
    { t: 'p', text: "“That’s Doug’s opinion,” she said. “I don’t have one.”" },
    { t: 'p', text: "Her phone went once more in her back pocket while they were looking at a man who could guess your weight. She took it out and read it, and put it away, and then took it out again and typed something short. “Renee,” she said. “Second one today. She wants to know if the phone takes good pictures at a fair. I answered one of them.” She put it back. “Fifty percent. That’s a personal best.”" },
    { t: 'p', text: "The sun was low behind the barns. The lights came on along the Midway all at once, and the wheel lit up spoke by spoke, and from the far side of the Grandstand somebody hit a snare drum four times in a half-empty bowl of seats and said *check, check* into a microphone the whole east side of Indianapolis could hear." },
    { t: 'p', text: "Piper lifted her head at it like a dog hearing its name. “Come on,” she said. “I know a fence.”" }
  ],
  next: 'the_midway'
});
