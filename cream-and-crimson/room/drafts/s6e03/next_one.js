// S6E03 next_one — "The Next One" — TIER-1. Group C. sc 7, target 2,000. heat 1.
// Sun Sep 12, 2010, 1:50 – 7:10 PM. A gas-station lot on West Third; the Accord; Yesenia's yard on the west side [M].
// DECISIONS S6E03-7: Piper is the plus-one (Kasia at the Kappa Rho retreat; Bernie not on the list). The cake and the note arrive through Wes;
//   Yesenia reads the note aloud in the kitchen doorway and pins it to the fridge WITH PIPER AT THE COUNTER. Piper says nothing there (S6E03-11).
// Tack verbatim: "Watch check." / "On." / "You ask her yet?" / "Once." / "Ask her twice, Catcher." Not glossed. tack.bond +1.
// m5 s6e03m5_cake (hers | tall | note) -> s6CakeSaid; said to YESENIA on the back step while Piper is at the grill. teo.bond +1 (the pocket).
// piper.closer +1 at the gate. Sets s6e3PiperCookout. s6TeoCookout already true (paid here; no flag change).
// Callbacks: Teo's *ice* text (alluded: "You brought ice. And a person."); "the other tall one"; Yesenia's August gate line ("Come to the next
//   cookout. For real." / "I should like that very much.", Grant Park, S5E06); Simone's "Mm." (NOT "two places"); the Hamilton wound 8:30 AM.
// Long_way (Wed) has "Was the cake eaten?" / "All of it.": the cake is eaten to the plate here.
// DEVIATIONS (minor): the man who thinks he owns the grill is Yesenia's cousin's husband, not Teo's uncle; Teo's mother is on speakerphone
//   (her plantains, by instruction) rather than present, to avoid putting an unestablished family member in Bloomington.
// NEVER: Piper asking the name; Wes saying "Caroline" in Piper's hearing; anyone here knowing of a kiss; Kasia or Bernie; Yesenia scolding.
PART('next_one', {
  title: "The Next One",
  location: "Bloomington · a gas station on West Third; Yesenia’s yard on the west side",
  time: 'Sun Sep 12, 2010 · 1:50 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "There were two bags of ice on the passenger floor of the Accord, sweating through the plastic onto a mat nobody had cleaned since Carmel, and on the back seat there was a cake box tied with kitchen string. He was in the lot of the gas station on West Third with the engine running for the air when the phone went." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Tack', items: [
      { from: 'Tack', text: "Tack · incoming call", time: 'Sun 1:50 PM' }
    ] },
    { t: 'p', text: "“Watch check.”" },
    { t: 'p', text: "“On.”" },
    { t: 'p', text: "It was true. He had wound it at half past eight that morning on Fee Lane, walking, twenty turns, ten and a half hours late. He did not say so. Tack had asked whether it was on, not when." },
    { t: 'p', text: "The Titans were on in Clarksville, at home, the first Sunday of the year, and Kaylee was explaining the game to the television in a voice that did not expect to be contradicted. Tack let her finish a sentence. Then, without any change in his own voice at all:" },
    { t: 'p', text: "“You ask her yet?”" },
    { t: 'p', text: "Wes looked at the cake box in the mirror. “Once.”" },
    { t: 'p', text: "There was a pause on the line about as long as it takes a man to set a coffee cup down on a porch rail." },
    { t: 'p', text: "“Ask her twice, Catcher,” Tack said, and was gone." },
    { t: 'if', cond: "(s['tack.bond'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'tack.bond': 1 } } } ] },
    { t: 'p', text: "He sat with the phone on his knee. Tack had never in two years said what he meant, and had never once been unclear. Wes put the car in gear." },
    { t: 'p', text: "Caroline was not coming. The Kappa Rho fall retreat was today, at somebody’s lake house far enough north to need a chartered bus, and Kasia had gone on the bus with her. At ten that morning a sophomore he did not know had come up the Lambda Nu steps holding a cake box level in both hands, with an envelope under the string, and had asked for Mr. Kincaid, and handed it over, and fled. There was a rule now, his own, and he had kept it without having to look it up: when she could not come to a thing of theirs, he did not go alone. He brought somebody. Piper, if Kasia and Bernie were not going to be there. Kasia was on a bus. Bernie had never been on the list." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'wes', text: "cookout. west side. i need a second person and you eat.", time: 'Sun 12:02 PM' },
      { from: 'Doug', text: "is there a grill. is there a man who thinks he owns the grill. in.", time: 'Sun 12:04 PM' }
    ] },
    { t: 'card', kind: 'time', text: "2:05 PM · West Third" },
    { t: 'p', text: "She rode with her Chuck Taylors up on the ice, because it was there, and called the traffic." },
    { t: 'p', text: "“And they’re bunched up at the light by the Kroger, folks, four-wide, nobody wants to be the one who lifts. Minivan on the inside, that’s a church van, that’s a veteran, he’s seen things. Accord’s boxed in. Accord’s got a cake on board and he’s driving like it.” The light changed. “Green, green, and the minivan *jumps* it—”" },
    { t: 'p', text: "“He didn’t jump it.”" },
    { t: 'p', text: "“Booth’s ruling. Booth saw it.” The radio was on to whatever it had been on, a man selling mattresses, and she turned him down a notch to call over him. Her hair was nearly white in the sun through the windshield. “What’s the cake.”" },
    { t: 'p', text: "“Lemon.”" },
    { t: 'p', text: "“You didn’t bake that.”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Okay,” Piper said, and called the next light." },
    { t: 'card', kind: 'time', text: "2:20 PM · the west side" },
    { t: 'p', text: "Yesenia’s house was a one-story rental with a chain-link fence and a gate that had to be lifted to close. The yard behind it was mostly dust and partly grass, the grass gone the color of a paper bag in a month without rain. There was a charcoal kettle going in the far corner, a folding table under the one tree, and a hose running in a thin bright line across the dirt, which Yesenia’s cousin’s two kids had been told not to touch and were standing in." },
    { t: 'p', text: "Teo came to the gate and took the ice, both bags, one in each hand, and held them up to the light as though he had been told there might be something wrong with them. Then he looked at Piper." },
    { t: 'p', text: "“You brought ice,” Teo said. “And a person.”" },
    { t: 'p', text: "Yesenia was behind him with a dish towel over her shoulder. She looked from Piper to the cake box in Wes’s arms and back to Piper, and he watched her understand the whole table in one pass, who was not coming and who had come instead. It took her about a second." },
    { t: 'p', text: "“This is Piper,” Wes said. “A friend.”" },
    { t: 'p', text: "“I’m the ice’s plus-one,” Piper said, and put out her hand." },
    { t: 'p', text: "Yesenia shook it. She had decided to like her, he could see that too, and it had cost her something, and she paid it without remark, as you pay a toll. “Food’s at four,” she said. “Drinks are in the cooler. The kids are named Nico and Lupe and they are not allowed in the hose.”" },
    { t: 'p', text: "Piper’s eyes had already gone past her to the far corner of the yard. A big man in a Bears cap stood at the kettle with a pair of long tongs, holding them the way a man holds a thing that has been deeded to him." },
    { t: 'p', text: "“Excuse me,” Piper said. “I’ve got to go see about a grill.” And she went." },
    { t: 'p', text: "Isaiah and Simone were in two lawn chairs in the shade by the fence. Simone had a chemistry book face down on her knee. She looked at Piper crossing the yard, and at Wes, and at the cake box, one, two, three, the way she read a line of figures." },
    { t: 'p', text: "“Mm,” Simone said." },
    { t: 'p', text: "Isaiah did not look up from the hose, which he was watching the children not touch. “Tuesday. Five-fifteen. Bring your legs.”" },
    { t: 'p', text: "Wes carried the box to the back step. Yesenia came up it behind him and held the screen door with her hip, and he gave it to her there, with the yard between them and the grill." },
    { t: 'choice', id: 's6e03m5_cake', style: 'dialogue', prompt: "Yesenia, at the screen door, takes the box.", options: [
      { tag: 'Plain', text: "“It’s from Caroline. She’s sorry.”",
        fx: { flag: { s6CakeSaid: 'hers' }, log: "Sun Sep 12, Teo and Yesenia's cookout. I handed Yesenia the cake and told her who it was from." },
        blocks: [
          { t: 'p', text: "“It’s from Caroline,” he said, low. “She’s sorry.”" },
          { t: 'p', text: "Yesenia looked down at the string, tied in a bow with both loops the same length. “She sent a whole cake. That’s not sorry, that’s manners.” She weighed it in her hands. “Sorry’s a card from the Kroger. I know which one she is.”" }
        ] },
      { tag: 'Joke', text: "“From the other tall one.”",
        fx: { flag: { s6CakeSaid: 'tall' }, log: "Sun Sep 12, Teo and Yesenia's cookout. I handed Yesenia the cake. From the other tall one, I said." },
        blocks: [
          { t: 'p', text: "“From the other tall one,” he said." },
          { t: 'p', text: "“I know whose it is. I asked for her by height.” Yesenia weighed it in her hands. “It’s heavy. That’s a cake somebody meant.”" }
        ] },
      { tag: 'Quiet', text: "“There’s a note.”",
        fx: { flag: { s6CakeSaid: 'note' }, log: "Sun Sep 12, Teo and Yesenia's cookout. I handed Yesenia the cake and told her there was a note." },
        blocks: [
          { t: 'p', text: "“There’s a note,” he said." },
          { t: 'p', text: "“Course there’s a note.” Yesenia touched the envelope under the string and did not take it out. “Later. In the kitchen. A note’s for a kitchen.”" }
        ] }
    ] },
    { t: 'set', fx: { flag: { s6e3PiperCookout: true } } },
    { t: 'p', text: "By the grill Piper had the man in the Bears cap in four sentences. Wes heard only the last two, from the back step. Something about briquettes being the gas-station coffee of charcoal, and lump going hotter and dirtier and honest about it, “like a short track.” The man looked at her for a long moment, and then at his kettle, and then handed her the tongs, and went to get a beer as if it had been his idea." },
    { t: 'p', text: "The plantains were Teo’s mother’s, made by Teo, by instruction. The instruction had begun at noon on speakerphone from East Chicago and was still going at three, from the windowsill, in two languages, every time Teo turned one. Teo answered her in the voice he used for Drew’s budget." },
    { t: 'card', kind: 'time', text: "4:40 PM · the kitchen" },
    { t: 'p', text: "Piper was at the counter with a paper plate, putting together a taco of her own design, when Yesenia came in from the yard with a knife for the cake and stopped in the kitchen doorway with the envelope open in her hand." },
    { t: 'p', text: "It was one card, heavy, cream, folded once. The ink was blue-black and had dried with a shine on the downstrokes. Wes knew the hand from across a room. He had known it for two years, on index cards and in margins." },
    { t: 'p', text: "Yesenia read it out loud, to the kitchen, as you read a thing aloud that has been addressed to the house." },
    { t: 'p', text: "“*I should have liked this very much. The next one, for real.*”" },
    { t: 'p', text: "Then she read it again, to herself, and her mouth went sideways. In August, in Chicago, at a gate, Yesenia had said *Come to the next cookout. For real,* and somebody tall had said *I should like that very much.* Yesenia had been quoted back to herself, both halves, by a woman with a fountain pen, and she knew it, and she was as pleased as a person is who has been cited." },
    { t: 'p', text: "“Well,” Yesenia said. “Somebody listens.”" },
    { t: 'p', text: "There was a magnet on the fridge in the shape of a red chile. She moved a pizza coupon to make room and pinned the card up at eye level, square, beside a photograph of Teo asleep in a lawn chair." },
    { t: 'p', text: "Piper had looked up from the counter when the reading started. She looked at the card on the fridge now, for about as long as it took to read it, and then a moment longer, at the hand: the long tails, the ink that had pooled in the full stops. She did not look at Wes. She took a bite of her taco, and chewed it, and said nothing in that kitchen at all. It was not her kitchen." },
    { t: 'p', text: "He stood by the sink with a plate he had forgotten he was holding. *I should have liked.* It was the mood she kept for things she was not going to be allowed. She had never once said she was sorry to him in plain words, and he did not need her to. She had put a cake in a box, tied it level, and sent the nearest thing to it there was across a town by a sophomore. It was on a fridge now, under a chile, for anybody to read." },
    { t: 'p', text: "The cake went in eleven minutes. Nico and Lupe had the corners. The man in the Bears cap had two pieces and said it was dry and had a third. Simone ate hers with a fork, slowly, and looked at Wes over it, and did not say anything. By five there was only the plate, and Isaiah ran his finger round it." },
    { t: 'p', text: "Teo had noticed something else, and Wes saw him notice it. Wes’s phone was in the front pocket of his jeans, screen turned in against his leg, where it never was. Twice in an hour, talking to Isaiah about the walk-on tryout that still had no date, his hand had gone to the pocket and rested there, flat, and come away. Teo watched it go the second time. He said nothing. He brought Wes a plate of rice he had not asked for, with a fork laid across it, and went back to his mother on the windowsill." },
    { t: 'if', cond: "(s['teo.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'teo.bond': 1 } } } ] },
    { t: 'card', kind: 'time', text: "6:50 PM · the gate" },
    { t: 'p', text: "At the gate Yesenia lifted the latch for them and held it. She had the dish towel on her shoulder still. Piper had a paper plate under foil that Teo had put into her hands without a word, plantains, and a smudge of charcoal along her jaw she did not know about." },
    { t: 'p', text: "“You come back too,” Yesenia said to her." },
    { t: 'p', text: "Piper looked at her for a second, surprised, and then grinned with the chipped tooth. “Copy.”" },
    { t: 'p', text: "Piper went on to the car. Yesenia let the gate down to its latch, and said to Wes, low, in the voice she had used at a gate in August:" },
    { t: 'p', text: "“Tell her it was pinned.”" },
    { t: 'p', text: "“I will.”" },
    { t: 'if', cond: "(s['piper.closer'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'piper.closer': 1 } } } ] },
    { t: 'card', kind: 'time', text: "7:05 PM · West Third" },
    { t: 'p', text: "He stopped for gas on the way back because the light was on, and Piper got out and took the nozzle off him, because, she said, a crew chief does not pump his own fuel. She stood at the pump in the low sun with her hip against the Accord and narrated the gallons. He sat in the driver’s seat with the door open and took the phone out of his pocket." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "pinned to the fridge. yesenia read it out loud.", time: 'Sun 7:05 PM' },
      { from: 'CORRECTIONS DESK', text: "Good. Was the cake level.", time: 'Sun 7:06 PM' },
      { from: 'wes', text: "level.", time: 'Sun 7:06 PM' },
      { from: 'CORRECTIONS DESK', text: "Then I am content with the cake.", time: 'Sun 7:08 PM' }
    ] },
    { t: 'p', text: "She was somewhere north of Indianapolis on a bus full of her sisters, and she had chosen every word of that, and left the last three where he would find them. She was content with the cake. She had not said what she was not content with. She did not need to. Since Thursday every sentence she had sent him had been built that way, with the weight in what it left out." },
    { t: 'p', text: "“Eleven point four,” Piper said, at the window, and hung up the nozzle. “That’s a clean stop, Lambda. Nobody’s going to write about it, but it’s clean.”" }
  ],
  next: 'charcoal'
});
