// S6E13 second_cup — "Second Cup" — TIER-1 (sc 2; Group B; target ~2,300). Mon Nov 8, 2010, 3:16 – 4:05 PM. The Starbucks on Kirkwood; Kirkwood, walking east.
// DECISIONS: DANI'S THIRD COFFEE, REWORKED (she pours ICED, calmly; sits; buys a second; he confirms nothing; she SUSPECTS, does not KNOW).
// c1 s6e13c1_serious (hers | quiet | ask) -> s6DaniCoffee. c2 s6e13c2_wet (fair | iced | april) -> s6DaniWet. m2 s6e13m2_second (thanks | owe) -> s6SecondCoffee.
// Fixed: s6DaniPour, s6DaniSuspects; dani.anger +2 (guard < 30), dani.bond +1 (guard < 30).
// NEVER: "Random girl", "hickey", "cheated"; Dani told anything; Dani knowing the kiss era, Saturday, the mark or the vow; Caroline's name from Wes;
// a lie from Wes; hot coffee; Dani crying, shouting or leaving angry; "So don't make me right"; "you're my jackass"; any hint of Saturday the 13th.
PART('second_cup', {
  title: "Second Cup",
  location: "The Starbucks on Kirkwood",
  time: 'Mon Nov 8, 2010 · 3:16 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "“Trevor read it to me off the desk computer,” Dani said. She had not sat down. “Sunday night. He ain’t allowed on the Facebook at the desk and he read me the whole thing anyway, like a bailiff. ‘He wanted the long race.’” She gave it its due. “She wrote that good. I’ll give her that. I couldn’t have wrote it better, and I get graded on it.”" },
    { t: 'p', text: "“Hi, Dani.”" },
    { t: 'p', text: "“Don’t hi me. I’m standin’ up.” She shifted the iced coffee to her other hand. It left a wet ring on her palm. “So that’s the story. He wanted the long race, she wanted the season. Friendly. Be nice to him.” She looked down at him along the length of the cup. “You? Wanted more serious? From a Sig Theta who calls races?”" },
    { t: 'choice', id: 's6e13c1_serious', style: 'dialogue', prompt: "*“You? Wanted more serious? From a Sig Theta who calls races?”* She is waiting. You are not going to lie to her, and you are not going to tell her.", options: [
      { tag: 'Stand on it', text: "“That’s how she tells it. I’m not telling it different.”",
        fx: { flag: { s6DaniCoffee: 'hers' }, log: "Mon Nov 8, Starbucks. Dani didn't buy the friendly story. I said that's how Piper tells it, and I'm not telling it different." },
        blocks: [
          { t: 'p', text: "“That’s how she tells it,” Wes said. “I’m not telling it different.”" },
          { t: 'p', text: "“I didn’t ask how she tells it. I can read.” Dani nodded slowly. “I asked you a yes or no, and you gave me whose story it is. That’s a real careful answer, Carmel. I know a careful answer. I give ’em for trophies.”" }
        ] },
      { tag: 'Silent', text: "Say nothing. Turn the cup a quarter turn.",
        fx: { flag: { s6DaniCoffee: 'quiet' }, log: "Mon Nov 8, Starbucks. Dani didn't buy the friendly story. I said nothing, and turned my cup a quarter turn." },
        blocks: [
          { t: 'p', text: "He did not say anything. He put two fingers on the lid of his cup and turned it a quarter turn on the table." },
          { t: 'p', text: "Dani watched the cup go around. “There it is,” she said. “You done that at my desk in October. You do it when you’re about to not tell me somethin’. You ever play cards, you’re gonna lose a car.”" }
        ] },
      { tag: 'Hold the line', text: "“Ask me something I can answer, Dani.”",
        fx: { flag: { s6DaniCoffee: 'ask' }, log: "Mon Nov 8, Starbucks. Dani didn't buy the friendly story. I told her to ask me something I can answer." },
        blocks: [
          { t: 'p', text: "“Ask me something I can answer, Dani,” Wes said." },
          { t: 'p', text: "Her eyebrows went up. “Oh, so there’s a list. There’s ones you can and ones you can’t.” She nodded slowly, as though he had handed her an exhibit and she was deciding where to put the sticker. “That’s more than you meant to give me. I’ll take it, though.”" }
        ] }
    ] },
    { t: 'p', text: "She did not press it. That was the first thing that worried him." },
    { t: 'p', text: "“See, that ain’t even what gives you away,” Dani said. “I had a whole cross ready about the story. I had it numbered. I worked on it on the walk over. I don’t need it.”" },
    { t: 'p', text: "She counted on her fingers with the hand that held the cup, so that the ice knocked each time." },
    { t: 'p', text: "“After me, you looked like a basement. After Kelsey, the first time, you looked like you’d been left out in the rain. Second time I had to tell a grown man to put shoes on.” Knock. Knock. Knock. “And today you’re sittin’ in a window with your foot goin’. I seen it from the sidewalk. I stood out there a second to make sure.”" },
    { t: 'p', text: "He kept his foot where it was. It was too late to do anything else with it." },
    { t: 'p', text: "“You got dumped yesterday and you look *fed,* Carmel,” Dani said, flatly." },
    { t: 'p', text: "The song on the speaker was still going. Neither of them said anything over it for a moment." },
    { t: 'p', text: "“There’s one person puts that on your face,” she said. “And she don’t call races.”" },
    { t: 'p', text: "He looked at her. He did not nod, and he did not shake his head. He was careful about that. It was the only thing in the room he was in charge of." },
    { t: 'p', text: "“You told that girl up front,” Dani said. “First of October, at her car. You told me so yourself, at my desk, and you didn’t smile when you said it. ‘In love with somebody I can’t be with.’ I gave you credit for it. I told Kelsey you said it. I went on the record for you.” She tilted the cup an inch toward him and looked at it, and then at him. “Can’t.” She let the word sit there. “Huh.”" },
    { t: 'p', text: "She did not ask him what had changed. She did not know that anything had. She had a word he had said five weeks ago and a face he was wearing today, and she could count." },
    { t: 'p', text: "“I told you in April,” Dani said. “Third go-round.”" },
    { t: 'p', text: "She took the lid off with her thumb. She did it calmly, and set the lid on the table, flat, beside his phone. Then she tipped the cup." },
    { t: 'p', text: "She poured the whole of it. She started at his lap and brought it up the front of the oxford shirt, slowly and evenly, like somebody filling in a form. It was very cold. It went through the cotton at once and down inside his waistband, and the ice came after it in a rush and a clatter. Two cubes went down inside the collar. One stopped at his breastbone and stayed there." },
    { t: 'p', text: "The store stopped. A milk steamer cut off in the middle of its noise. A man at the next table held a laptop up off the floor with both hands, though nothing had come near it." },
    { t: 'p', text: "The speaker did not stop. Cee Lo Green went on, very cheerfully, about the same thing as before." },
    { t: 'p', text: "Dani shook the last of the ice out over his knee and stood the empty cup on the table." },
    { t: 'set', fx: { flag: { s6DaniPour: true } } },
    { t: 'if', cond: "(s['dani.anger'] || 0) < 30", then: [
      { t: 'set', fx: { stat: { 'dani.anger': 2 } } }
    ] },
    { t: 'choice', id: 's6e13c2_wet', style: 'dialogue', prompt: "You are wet from the collar to the knees, in a Starbucks, with a song on. She is standing there with her hands empty. You get the first word.", options: [
      { tag: 'Take it', text: "“That’s fair.”",
        fx: { flag: { s6DaniWet: 'fair' }, log: "Mon Nov 8, Starbucks. Dani poured a large iced coffee down my shirt, slowly. I said that's fair." },
        blocks: [
          { t: 'p', text: "“That’s fair,” Wes said." },
          { t: 'p', text: "“I know it’s fair. I measured.” She looked him over, collar to knees, like a job she had finished. “I got the large. I thought about the medium. I thought, no. He’s tall.”" }
        ] },
      { tag: 'Dry', text: "“You went with iced.”",
        fx: { flag: { s6DaniWet: 'iced' }, log: "Mon Nov 8, Starbucks. Dani poured a large iced coffee down my shirt, slowly. I said: you went with iced." },
        blocks: [
          { t: 'p', text: "“You went with iced,” Wes said." },
          { t: 'p', text: "“I went with iced. Hot’s a charge. Iced is a statement.” She looked him over, collar to knees, like a job she had finished. “I walked two extra blocks for it, too. I wasn’t gonna pay these people four dollars to pour on you.”" }
        ] },
      { tag: 'Remember', text: "“You said you would. In April.”",
        fx: { flag: { s6DaniWet: 'april' }, log: "Mon Nov 8, Starbucks. Dani poured a large iced coffee down my shirt, slowly. I said she told me she would, in April." },
        blocks: [
          { t: 'p', text: "“You said you would,” Wes said. “In April.”" },
          { t: 'p', text: "“I did say.” She was pleased that he had it right, and she did not hide that. “I say what I’m gonna do and then I do it. You could try it. It saves a lot of coffee.”" }
        ] }
    ] },
    { t: 'p', text: "Then she pulled out the other chair and sat down." },
    { t: 'p', text: "She sat across from him with her hands folded on the table and the empty cup between them. She was not breathing hard. She had not raised her voice once since the door. A cube of ice slid off his thigh and hit the floor, and they both heard it." },
    { t: 'p', text: "“I’m not askin’,” Dani said. “I’m tellin’ you I’m not stupid.”" },
    { t: 'p', text: "It was the third layer of her, and he knew all three by now. The first was hurt, and she never called it that. The second was a kind of impatience with him that had a name in it that she would not say. The third was whatever she decided to say out loud, and this fall it had gotten shorter and truer every time." },
    { t: 'p', text: "He did not tell her anything. There was nothing he could say that was both true and his to give, and she was not owed a lie. He sat in the cold shirt and let her look at him. She looked for as long as she wanted to." },
    { t: 'set', fx: { flag: { s6DaniSuspects: true } } },
    { t: 'p', text: "A barista had come around the end of the counter with a rag in her hand. Nobody had asked her to. She stopped a yard off, the way people stop at the edge of a spill." },
    { t: 'p', text: "“He’s fine,” Dani said, without turning her head. “It was iced. I’m not a monster.”" },
    { t: 'p', text: "The barista put the rag down on the corner of the table and went away again, quickly." },
    { t: 'p', text: "Dani looked at the rag. She looked at his cup, the one he had bought, which had a third of an iced coffee floating in it now. She got up. She went to the counter and stood in the line, which was two people, and when she got to the register she opened the pouch on the lanyard and counted out ones. He watched her do it. She did not look back at the table once." },
    { t: 'p', text: "She came back with a hot coffee and a stack of napkins as thick as a paperback. She put the napkins in front of him, and the coffee beside them, with the sleeve already on it." },
    { t: 'p', text: "“That one’s to drink,” Dani said." },
    { t: 'choice', id: 's6e13m2_second', style: 'dialogue', prompt: "The first one is in your lap. The second one is in front of you, hot, with a sleeve on it.", options: [
      { tag: 'Thanks', text: "“Thanks, Dani.”",
        fx: { flag: { s6SecondCoffee: 'thanks' }, log: "Mon Nov 8, Starbucks. Dani bought me a second coffee, to drink. I thanked her." },
        blocks: [
          { t: 'p', text: "“Thanks, Dani,” Wes said." },
          { t: 'p', text: "“Don’t thank me. It’s two-ten I ain’t gettin’ back.” She sat down again. “Drink it. You’re shiverin’ and it’s makin’ me feel bad, and I had a whole plan not to.”" }
        ] },
      { tag: 'Pay up', text: "Put a dime on the table. For the text that got you here.",
        fx: { flag: { s6SecondCoffee: 'owe' }, log: "Mon Nov 8, Starbucks. Dani bought me a second coffee, to drink. I put a dime on the table for the text that summoned me." },
        blocks: [
          { t: 'p', text: "He got two wet fingers into his pocket and found a dime, and put it on the table between the empty cup and the full one." },
          { t: 'p', text: "“For the text,” Wes said. “Eleven-oh-two. Don’t be late.”" },
          { t: 'p', text: "Dani looked at the dime. She put one finger on it and slid it to her side of the table, and left it there in plain view. “You’re still out about four of those,” she said. “But I see it. Drink your coffee.”" }
        ] }
    ] },
    { t: 'p', text: "He drank some. It was hot, and it was the best thing that had happened to him in six minutes. He understood what she had done, and he thought that she had meant him to. The first coffee was the indictment. The second one was the friendship. She wanted him to have both receipts." },
    { t: 'if', cond: "(s['dani.bond'] || 0) < 30", then: [
      { t: 'set', fx: { stat: { 'dani.bond': 1 } } }
    ] },
    { t: 'p', text: "He worked on his lap with the napkins. Around them the store started up again, a table at a time. Dani watched him blot for a while with her chin on her fist." },
    { t: 'p', text: "“You wore a collar,” she said. “To this. I send a man a time and a place and no reason, and he shows up ironed.”" },
    { t: 'p', text: "“I figured you were coming with something.”" },
    { t: 'p', text: "“You figured a talkin’-to. You dressed for a talkin’-to.” She looked at the shirt with some regret. It had gone the color of weak tea from the third button down. “That’ll come out. Cold water, tonight, before it sets. Don’t put it in with towels.”" },
    { t: 'p', text: "“Cold water.”" },
    { t: 'p', text: "“I’m not sayin’ it twice.” She took a napkin off the top of the stack and passed it across the table. He had run out of dry ones in his hand, and she had seen that before he had. She had been doing that kind of thing for him since the fall of freshman year. It had gone on through a loading dock in December and two girlfriends and one large iced coffee. He did not think that either of them knew how to stop." },
    { t: 'p', text: "A girl at the pickup counter was pretending to wait for a drink that she already had. Dani turned her head and looked at her, pleasantly, until the girl left." },
    { t: 'p', text: "“The radio girl,” she said then. “I get one. She hurt?”" },
    { t: 'p', text: "“She’s mad.”" },
    { t: 'p', text: "“Good. She should be.” Dani nodded, at something of her own. “She liked my corpse. Halloween, on your steps. I don’t forget a thing like that.”" },
    { t: 'p', text: "She let that stand as the whole of her ruling on Piper Stroud. Then she sat up a little, and he saw her decide to pay something that she owed. “You never got the invitational. You went to Speedway, and then you went and had a whole month.”" },
    { t: 'p', text: "“I want it.”" },
    { t: 'p', text: "“So I’m the nurse. Defense witness. Twelve-hour shift, saw nothin’, real sorry about it. And this boy from Purdue gets up to cross me. He’s got a legal pad. He’s got a *tie clip,* Carmel. And he’s gonna impeach me on a date. He says, isn’t it true your shift started on the fourteenth, and you testified on direct it was eleven days before the incident, and the incident was the twenty-sixth.” She folded her hands, and for a second she was the nurse, sorry and helpful and made of stone. “And I said, counsel, that’s twelve days. I said, I’d like to help you. I said, did you want to try it with the calendar?”" },
    { t: 'p', text: "“From the stand.”" },
    { t: 'p', text: "“From the stand. I fixed his arithmetic under oath. His own co-counsel laughed. The judge wrote somethin’ down.” She shook her head. “We took it. And I get my ballot back after, and my coach has wrote across the top of it, in capitals. *DON’T ENJOY IT SO MUCH.*”" },
    { t: 'p', text: "He laughed. It came up out of him all at once, with a cold shirt stuck to his chest and ice melting in his shoe, and it was loud enough that the man with the laptop looked over again." },
    { t: 'p', text: "Dani did not laugh with him. She watched him do it. She watched all of it, to the end, the way she would have watched a witness walk back to his seat." },
    { t: 'p', text: "“That,” she said. “That right there. That’s what I mean. You weren’t laughin’ in December.”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“You weren’t laughin’ in April, neither.” She turned the empty cup around once by its rim. When she spoke again she had dropped her voice, and the Region had gone out of it, as it did about twice a year." },
    { t: 'p', text: "“Whatever it is that’s got you fed. I hope it’s feeding everybody at the table.” She looked up. “I’m not asking if it is.”" },
    { t: 'p', text: "He did not answer it. He could not have, and she had told him that he did not have to. But he took it. He let it come all the way in and he did not look away from her while it did. She saw that he had. She nodded once." },
    { t: 'p', text: "Then she stood up and hung the lanyard straight." },
    { t: 'p', text: "“I got the desk at five. Go change your pants,” Dani said. “You look like an accident.”" },
    { t: 'if', cond: "f.s6SecondCoffee === 'owe'", then: [
      { t: 'p', text: "She picked up the empty cup, and the lid, and the dime, and went out onto Kirkwood. She did not say goodbye." }
    ], else: [
      { t: 'p', text: "She picked up the empty cup and the lid and went out onto Kirkwood. She did not say goodbye." }
    ] },
    { t: 'p', text: "He sat in the window a minute longer and finished the second coffee, all of it, while it was hot." },
    { t: 'card', kind: 'time', text: "4:05 PM · Kirkwood Avenue" },
    { t: 'p', text: "Dani Castellano walked east on Kirkwood toward campus with an empty cup in her hand. It was cold and clear, and she had her jacket zipped to the lanyard. She went past the bookstore and the bank without looking in either window." },
    { t: 'p', text: "“Bought him a second coffee,” she said, out loud, to nobody." },
    { t: 'p', text: "A boy coming the other way with earbuds in glanced at her and kept going. She was smiling. She noticed it about four steps later, and scowled, and that did not get rid of it." },
    { t: 'p', text: "At Indiana Avenue there was a trash can chained to a lamppost. She dropped the cup in it and waited for the light. Behind her, three blocks back, a tall boy in a wet shirt was sitting in a window. She did not look back at the window. She crossed with the light and went in under the gates." }
  ],
  next: 'one_sixty_one'
});
