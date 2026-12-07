// S3E09 teter_hand — "The Right" — TIER-1 (Group B, Kelsey). Mon Feb 22, 9:15 - 11:40 PM. Heat 3.
// THE KNUCKLE, ADAPTED (ruling 4; DECISIONS STRICKLAND AND KELSEY): on `road` she already has Range Line Road in outline. She tells
// the brownie story cheerfully, with voices, using D's verbatim lines ("Keep it. You're Wes's Kelsey." / "Ask him about his hand
// sometime. The right. It's a good story. He tells it well when he tells it."); "I already asked. In the Arboretum. With mittens.";
// "He was really nice. I didn't like him at all." Two sentences of interior: aimed at him, through her. e9c1_knuckle (aim|scared|fund;
// LOCKED displayed: "The knuckle's November. It's him."). No meter on any option. NO cause, name, sister, Cole or November.
// THE PAPERWORK (ruling 5; every road): abeyance, Question nine, Columbus, "deemed", told plainly. abeyanceToldK; kelsey.trust +1
// (clamp 18; the E9 stop). On `road`: "So the paperwork was the parking lot." The History form: "It's done." "I'm sitting on my hands."
// Heat 3: the floor against the ladder; her hand inside his shirt; her laugh in his mouth at Bree through the wall. Nothing explicit;
// not a fade. Last line before sleep by road. He stays; #43 is in her hall at 12:30 (hall_43, Group A).
PART('teter_hand', {
  title: "The Right",
  location: "Teter Quad · Kelsey’s room",
  time: 'Mon Feb 22, 2010 · 9:15 PM',
  pov: 'wes',
  heat: 3,
  blocks: [
    { t: 'p', text: "She had his right hand in both of hers." },
    { t: 'p', text: "They were on the floor, where Kelsey sat when she had a thing to say and did not yet know its length. Her back was against the loft ladder and his was against the side of her desk, and their legs were in a pile in the middle of the carpet that nobody had sorted out. The lamp on the loft rail was on. The yellow scarf was over the back of the desk chair, folded in thirds the way it had come back in a Kroger bag that morning, and she had not put it away, and she had worn it all day, and she had taken it off and folded it again on the same folds. Over the desk the paper heart was pinned at its four corners with his capitals on it." },
    { t: 'p', text: "Through the wall, in Shayna’s room, Bree was watching a dating show with the commitment of a jury." },
    { t: 'p', text: "Kelsey was running her thumb over his knuckles. Not all of them. The last one, the one that sat lower than the others, flattened and a few degrees off, as if the hand had been set down once by somebody in a hurry. She went over it and back, idly, the way she spun a volleyball on one finger between points, and he had been with her five weeks and knew that the thumb meant a thing was coming and that she was deciding which door to bring it in by." },
    { t: 'p', text: "“A guy named Garrett,” she said, “paid twenty dollars for a brownie.”" },
    { t: 'p', text: "The room changed temperature. He did not move. He was sure he did not move, and it made no difference, because she was holding the hand and she felt it go, and she looked up from the knuckle to his face and watched the rest of it go there. She did not let go. She watched it the way she watched a server toss the ball, without blinking, to see which way it broke." },
    { t: 'p', text: "Then she told it. She told it the way she told everything, all the way through and with the parts, cheerfully, as if it had happened to a girl in a movie she had liked." },
    { t: 'p', text: "“So I’m at the bake table. There’s a shovel on the banner, it looks like a spoon with a *problem.* I’m doing every price in a voice. Fifty cents in the voice of a man who’s been wronged by fifty cents.” She did it. It was a man in a bus station who had never got over it. “And this guy comes across the lobby. Nice coat. Nice face. Like a *dentist’s* face. And he knows the scarf. He says nice scarf before he reads my tag, which, okay, it’s a good scarf.”" },
    { t: 'p', text: "She went on. He let her. There was a sister, who had played against Franklin, and here Kelsey did Garrett, and did him well, a low easy pleasant voice with nothing sticking out of it anywhere: “*You guys had a setter who’d look at you and then not.*” “And I said that’s *Amanda,* she’d look you dead in the eye and set the other side, she was a *menace,* and he laughed. He knew the house. He held the door for a girl with a whole tray, and she said *thank you* like he’d saved her life. It was a door.” She frowned at the knuckle. “Six minutes. Nobody stays at a bake table six minutes.”" },
    { t: 'p', text: "“And he bought a brownie with a twenty and I went for change, we had like nine dollars in ones, and he goes,” and here her voice dropped into his, easy, warm, “*Keep it. You’re Wes’s Kelsey.*”" },
    { t: 'p', text: "She let that sit a second. “And I was so happy. *Yes,* I’m Wes’s Kelsey, small world. For about a second. And then I didn’t know how he knew.”" },
    { t: 'p', text: "“And then he says, like he’s telling me a good movie: *Ask him about his hand sometime. The right. It’s a good story. He tells it well when he tells it.*” She lifted the hand a little, his, in both of hers, an inch off her knee, as an exhibit. “And then he’s *gone,* bud. Like a magician. Bree said, that guy *tipped a brownie.* The twenty’s in the box. It’s the Dig’s now.”" },
    { t: 'p', text: "She put the hand back down on her knee and kept it." },
    { t: 'p', text: "“I already asked,” she said. “In the Arboretum. With mittens.”" },
    { t: 'p', text: "“You did.”" },
    { t: 'p', text: "“So I already *know.* So I just stood there with my change.” She went over the knuckle with her thumb, once more, and stopped. Then she said the next thing plainly, with no voice in it at all, still holding on. “He was really nice. I didn’t like him at all.”" },
    { t: 'p', text: "A beat. The television next door went to a commercial with a song in it." },
    { t: 'p', text: "“Is that crazy?”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "It had not been for her at all; it had been addressed to him, and delivered through the one person on this campus he would least have chosen for a stranger to use. He kept his hand where it was, open, in both of hers." },
    { t: 'choice', id: 'e9c1_knuckle', style: 'dialogue', prompt: "*He wanted her to bring it to you. She brought it.*", options: [
      { tag: 'Aim', text: "“He wanted you to hear it from him first. You heard it from me.”",
        fx: { flag: { knuckleTold: 'aim' }, log: "Mon Feb 22. Kelsey told me about the brownie. I told her who she’d heard it from first." },
        blocks: [
          { t: 'p', text: "“He wanted you to hear it from him first,” he said. “You heard it from me.”" },
          { t: 'p', text: "Kelsey thought about that. Her face did the thing it did at a scoreboard when she was adding." },
          { t: 'p', text: "“I *did,*” she said. “The parking lot. With mittens on. So he’s *late.*” She lifted his hand and kissed the low knuckle once, briskly, the way a woman at a post office stamps a thing, done, next. “Scoreboard.”" }
        ] },
      { tag: 'Scared', text: "“Did he scare you?”",
        fx: { flag: { knuckleTold: 'scared' }, log: "Mon Feb 22. Kelsey told me about the brownie. I asked if he scared her." },
        blocks: [
          { t: 'p', text: "“Did he scare you?”" },
          { t: 'p', text: "“No. He was *nice.* That’s what I didn’t like.” She thought about it honestly. “Nice like he’d practiced it on a mirror.” She looked up at him. “Is he the kind of guy you should be scared of?”" },
          { t: 'p', text: "“He’s the kind of guy who buys a brownie with a twenty.”" },
          { t: 'p', text: "“That’s not an answer, bud.”" },
          { t: 'p', text: "“It’s most of one.”" },
          { t: 'p', text: "She looked at him a while longer, weighing it, and then she nodded once, as if she had put it on a shelf where she could find it later." }
        ] },
      { tag: 'Fund', text: "“Twenty dollars. Good for the Dig.”",
        fx: { flag: { knuckleTold: 'fund' }, log: "Mon Feb 22. Kelsey told me about the brownie. I made it a joke." },
        blocks: [
          { t: 'p', text: "“Twenty dollars,” he said. “Good for the Dig.”" },
          { t: 'p', text: "She laughed. Then she didn’t, and looked at him a second longer than the joke had lasted, the way she looked at a ball she had thought was going out." },
          { t: 'p', text: "“Okay,” she said. “You don’t want to.”" },
          { t: 'p', text: "“Not tonight.”" },
          { t: 'p', text: "“Okay.” She did not let go of the hand." }
        ] },
      { tag: 'November', text: "“The knuckle’s November. It’s him.”", cond: "false", lockedHint: "Not because Garrett Strickland sent her to ask." }
    ] },

    { t: 'p', text: "He could have left it there. She would have let him; she was already looking at the hand again, as though it were done. But tonight was the night somebody had tried to hand her something sideways, and he would rather hand her the rest of it straight, while she was sitting on the floor and he could see her face." },
    { t: 'p', text: "“The paperwork,” he said. “The thing that was on hold. You know it was on hold.”" },
    { t: 'p', text: "“Cleared,” she said. “The nineteenth. You got your pin.”" },
    { t: 'p', text: "“It had a name. *Abeyance.* Since December. The national has a form, and it asked one question, Question nine, about whether I’d ever been in trouble. And the answer was sealed. A judge sealed it. So the answer was no, and that was legal, and it was also a lie, and I knew it was when I wrote it. My mom moved one comma in what I sent them after. Columbus thought about it for two months. They wrote back in February. *Deemed.* In good faith. It’s over. That’s why I got to be initiated.”" },
    { t: 'p', text: "When he looked up she was watching him with her head on one side, the way she listened to a coach." },
    { t: 'p', text: "“So the paperwork was the parking lot,” she said." },
    { t: 'p', text: "“The paperwork was the parking lot.”" },
    { t: 'p', text: "“Okay.” She thought. She turned the hand over in hers, palm up, and looked at the palm as if it might have a footnote. “Okay. Thank you for telling me the word. I like having the word.” She tried it. “*Abeyance.* That’s a church word. That sounds like something Mamaw does on purpose.”" },
    { t: 'set', fx: { flag: { abeyanceToldK: true }, log: "Mon Feb 22. Told Kelsey the paperwork’s name. Abeyance, Question nine, Columbus." } },
    { t: 'if', cond: "(s['kelsey.trust'] || 0) < 18", then: [ { t: 'set', fx: { stat: { 'kelsey.trust': 1 } } } ] },
    { t: 'p', text: "“And I filed the History form today,” he said. “It’s done.”" },
    { t: 'p', text: "Her face. It went bright all at once, the whole of it, the way a gym does when somebody finds the big switch. She opened her mouth and he watched her shut it again on everything that was in it." },
    { t: 'p', text: "“I’m sitting on my hands,” she said, and let go of his and did, literally, both palms flat under her, with a little bounce on the carpet to settle them. “Look. Sitting. On them.” She bounced once more. “*Sunday.*”" },
    { t: 'p', text: "“Sunday.”" },
    { t: 'p', text: "“I’m going to be so quiet your mom’s going to think *what a nice quiet girl.*” She leaned forward off the ladder with her hands still under her, which meant she had nothing to stop herself with, and she did not try to, and he caught her." },

    { t: 'p', text: "They kissed on the floor for a long time. She got her hands back for it. She came over onto his side of the pile, onto her knees and then across his lap, and the ladder was at his back now instead of hers, the rungs in his spine, and he did not move them. She kissed the way she talked, all the way through and with the parts. He had his hands on her waist, under the hem of her sweater, on the warm skin over her hips, and his thumbs found the two dimples at the base of her back and stayed in them." },
    { t: 'p', text: "Her hand went inside his shirt at the back. It found the small of it and spread there, flat, warm, the rough heel of her palm from the net and the floor, and pressed, as if she were holding him up against the ladder by that one place. He breathed out into her mouth. She felt that too, and pressed harder." },
    { t: 'p', text: "Through the wall, Bree’s voice came, clear as a whistle: “*Oh my gosh, LEAVE him.*”" },
    { t: 'p', text: "Kelsey laughed into his mouth. She could not stop it; it went straight from her into him, a whole laugh, and he felt it in his teeth. She put her forehead on his and laughed with her eyes shut, and her hand did not leave his back." },
    { t: 'p', text: "“She’s really upset,” she said against his lips. “She’s been upset since *January.*”" },
    { t: 'p', text: "“About a show.”" },
    { t: 'p', text: "“It’s not *about* the show, Wes. It’s never *about* the show.”" },
    { t: 'p', text: "She kissed him again to make the point. It went on. It went slow, and down, and somewhere in it her sweater came off over her head and went onto the desk chair on top of the scarf, and his shirt came open, and she put her mouth on his collarbone and stayed there a while, breathing. His hands went up her back to the clasp and stopped there, and stayed, and did not open it. It was a Monday. She had an eight o’clock. They both knew the length of the evening, and neither of them was in any hurry to get to the end of it, and they did not." },
    { t: 'p', text: "At some point she said, with her mouth on his neck, “I’m going to be so *tired,*” and did not move." },

    { t: 'card', kind: 'time', text: "11:40 PM" },
    { t: 'p', text: "She went up the ladder first in her A-D-Tau T-shirt and fell into the loft face down. He turned off the lamp and went up after her, and she found his hand in the dark without looking for it, the right one, and pulled it over her, and held it against her breastbone in both of hers." },
    { t: 'if', cond: "f.knuckleTold === 'aim'", then: [
      { t: 'p', text: "“Late,” she said into the pillow, pleased with it, as if it were the final score." }
    ] },
    { t: 'if', cond: "f.knuckleTold === 'scared'", then: [
      { t: 'p', text: "“Nice like a mirror,” she said into the pillow, to nobody, as if writing it down." }
    ] },
    { t: 'if', cond: "f.knuckleTold === 'fund'", then: [
      { t: 'p', text: "“Twenty dollars,” she said into the pillow, without the joke in it." }
    ] },
    { t: 'p', text: "Then she was asleep. It went like a switch, as it always did. Her thumb was still on the knuckle, the low one, and it stayed there after the rest of her had gone." },
    { t: 'p', text: "He lay in the dark with the radiator ticking and the lot light on the ceiling and his hand where she had put it. He did not go anywhere. His phone was on the desk below the loft, face down, and he left it there." }
  ],
  next: 'hall_43'
});
