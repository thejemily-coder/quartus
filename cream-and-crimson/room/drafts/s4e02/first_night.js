// S4E02 first_night — "Everybody Out" — TIER-1 (Group B, Kelsey) — EXPLICIT #1 — heat 5 (IMPATIENT; STANDING; joyful).
// BOTH ARE ADULTS (Wes b. Mar 9, 1991, 19; Kelsey b. Jun 14, 1991, 18; the beat sheet's "Kelsey is 19" is not used: no age on the page).
// The master bedroom, the condo, Sat Mar 13, 9:40 PM CST - Sun Mar 14, 3:05 AM CDT. After eleven hours in separate cars (Sienna / Civic).
// SHAPE: the door (standing) -> the dresser (rattles) -> the bed's edge with him standing (it squeaks: "the worst bed in Florida").
// NOT slow, NOT a floor (s4e1Program 'slow'). Fast and greedy, then catches itself and gets kinder. She wants to be looked at in the
// lamp she brought ("*This* is why you bring a *lamp,* bud."). Sound discipline with sisters through a wall turns into a game. She
// finishes first and is triumphant ("Scoreboard."); he is laughing into her shoulder at the end. "Wes" from her once, in bed. Never
// "Wesley". Contraception: one sentence ("a *supply,* bud, I'm a *planner*"). No consent check-in beat. No duration phrasing before 18.
// ★ s4e2c2_door (s4e2Door open|closed): OPEN, she shushes HIM, laughing; CLOSED, the AC, the nightstand against the shared wall, and
// Bree's one knock ("*LAMPS,* Kels."). Texture only; the shape is the same on both roads.
// AFTER: cheek on his chest; the week; her dad called twice (she'll call tomorrow); Callie will cry every day (yes). 2:00 -> 3:00: his
// iPhone jumps by itself, her Razr does not: "We got *robbed.*" / "That's Bree's line." / "Bree can have it in the *morning.*"
// NOT IN THIS SCENE: any call, any thought of Caroline, the ledger. The only thing a player can read twice: the iPhone face down
// beside *Vol. 1.*; nothing happens with it. No meter. -> robbed.
PART('first_night', {
  title: "Everybody Out",
  location: "The condo, Front Beach Road · the master bedroom",
  time: 'Sat Mar 13, 2010 · 9:40 PM',
  pov: 'wes',
  heat: 5,
  blocks: [
    { t: 'p', text: "Kelsey shut the bedroom door by walking backward into it, which was how she shut every door when both her hands were full, and both her hands were full of his shirt." },
    { t: 'p', text: "The latch went. On the other side of it the condo was still going to bed at the top of its voice. Rhett was explaining to Teo that a pullout was just a couch that had made a *decision.* Sully said “Twenty-nine” to the living-room ceiling, the way he said it every night now, like a man checking that a door was locked. The girls’ door opened and shut twice, and Callie said “*Night,* you guys!” in a voice that was already close to tears about it, and then Shayna’s voice, lower, said “Lights,” and somebody’s lights went." },
    { t: 'p', text: "“*Eleven hours,*” Kelsey said." },
    { t: 'p', text: "She had her shoulders against the door and her fists in his T-shirt at the chest, as if she were about to shake him for something he had done. “Eleven hours, bud. In a *Civic.* Bree wouldn’t let anybody skip. Do you know what I did for eleven hours?”" },
    { t: 'p', text: "“Read the map.”" },
    { t: 'p', text: "“Bree read the map. Bree *highlighted* the map. I sat in the back with my knees up and thought about *this.*” She pulled on the shirt. “Through Kentucky. Through all of Tennessee. Tennessee is so *long,* bud, nobody tells you, it’s like a *hallway.* Bree played a whole album by a man with a *ukulele* and I sat there and thought about this in *detail,* and then you all pull in ten minutes after us in that minivan and you have to *unload,* and then there’s *shrimp,* and then Callie *cries,* and then everybody has to go look at the *ocean*—”" },
    { t: 'p', text: "“You wanted to look at the ocean.”" },
    { t: 'p', text: "“I *did* want to look at the ocean. The ocean was *great.*” She went up on her toes. “Everybody *out.*”" },
    { t: 'p', text: "There was sand on both of them. After the shrimp and the first round of Shayna’s margaritas the whole house had gone down the wooden steps over the dune in the dark, eight of them in a line with Teo at the back counting heads, because Kelsey had said you could not arrive at the Gulf of Mexico and not *touch* it. She had walked into it in her cover-up to the knee and screamed at the cold, a real scream, and walked straight back out and up the beach holding his hand with the wet hem of the thing slapping her legs. The sand had come back up with them. It was on her calves in a dry crust and in the creases of his knuckles and in two trails across the bedroom carpet from the door, and he could feel it now under his palm on her hip where the cover-up had ridden up, fine and warm from her." },
    { t: 'card', kind: 'location', text: "The master bedroom" },
    { t: 'p', text: "Bree had assigned them the master by text from the condo at twenty-five past five, under the subject line *DON’T MAKE IT WEIRD.* It had a king bed under a spread printed with seashells, a dresser with a big mirror bolted to the back of it, a nightstand on each side, and a ceiling fan turning slowly over all of it as if it had been turning since the Carter administration and saw no reason to stop. On the near nightstand was her lamp, unwrapped from its beach towel after eight hundred miles, plugged in and lit, beside his notebook with *Vol. 1.* on the spine. Beside the notebook, his phone, face down." },
    { t: 'p', text: "Across the room the slider to their little balcony stood open on the dark, and the whole Gulf was coming in through it: the long hush of a wave going up the sand and the hiss of it coming back, and under that a deeper sound, steady, like something very large breathing in another room. The wall on the left was the girls’ wall. Through it, faintly, Callie was telling somebody a story about her grandmother." },
    { t: 'choice', id: 's4e2c2_door', style: 'action', prompt: "*The slider is open and the Gulf is in the room. Her sisters are on the other side of the wall.*", options: [
      { tag: 'Open', text: "Leave the slider open. The Gulf stays in the room.",
        fx: { flag: { s4e2Door: 'open' }, log: "Sat Mar 13. First night at the condo. Left the slider open." },
        blocks: [
          { t: 'p', text: "He looked at the slider and she saw him look at it." },
          { t: 'p', text: "“Leave it,” she said. “I want to *hear* it. I’ve been hearing Bree’s ukulele man for eleven hours. I want the *ocean.*”" },
          { t: 'p', text: "“They’ll hear us.”" },
          { t: 'p', text: "“The ocean will hear us. The ocean doesn’t *care,* bud, the ocean’s seen *everything.*” She considered the open dark for a second with her chin up. “We’ll just be *quiet.* I’m very good at quiet.”" },
          { t: 'p', text: "Nobody in the history of Franklin, Indiana, had ever said this about Kelsey Arnett, and he told her so, and she put her hand over his mouth." }
        ] },
      { tag: 'Close', text: "Close it. Her sisters are right through that wall.",
        fx: { flag: { s4e2Door: 'closed' }, log: "Sat Mar 13. First night at the condo. Closed the slider." },
        blocks: [
          { t: 'p', text: "He crossed the room and slid the glass shut, and the Gulf went out of the room as if somebody had put a lid on it. The air conditioner in the wall under the window noticed the change, thought about it, and came on with a shudder and a rattle like a truck downshifting." },
          { t: 'p', text: "“Smart,” Kelsey said from the door. “Sneaky. I like it.” She listened. Through the left-hand wall Callie was still telling the grandmother story, and laughing at her own ending. “Those walls are made of *crackers,* bud.”" },
          { t: 'p', text: "“So we’ll be quiet.”" },
          { t: 'p', text: "“I’m very good at quiet,” she said, which nobody in the history of Franklin, Indiana, had ever said about Kelsey Arnett, and he told her so, and she put her hand over his mouth." }
        ] }
    ] },
    { t: 'p', text: "He kissed her palm. She took it away and kissed him instead, like she was late for it." },
    { t: 'p', text: "It was not a careful kiss. It was eleven hours of Interstate 65 and a whole day of a Civic’s back seat, and it came at him all at once: her mouth open and her hands up under his shirt flat on his back, her nails, the salt on her lip, the margarita under the salt. He put his hands under the cover-up. It was wet at the hem and dry above, and the bikini under it was still damp at the seams, and her skin was hot in bands from the day and cold below the knee where the Gulf had been, like a map of everywhere she had stood." },
    { t: 'p', text: "She pulled his shirt up over his head and it caught on his chin, and she left it there on purpose for a second and kissed his throat while he was blind, laughing against it. Then it was gone over her shoulder. She had the drawstring of his trunks in her fingers and did not bother untying it. She yanked, and he heard it go." },
    { t: 'p', text: "“*Kels*—”" },
    { t: 'p', text: "“They were *old,*” she said into his mouth. “I’ll buy you new ones. I’ll buy you *ten.*”" },
    { t: 'p', text: "He took the cover-up by the hem and lifted, and she put her arms straight up over her head like a kid being got ready for a bath and came out of it with her hair full of static and her eyes enormous. The bikini was yellow. It had been yellow since four o’clock and he had been looking at it since four o’clock through a balcony door and across a kitchen and on a staircase in front of four brothers, and he got the tie at her neck with one pull, and then could not do the one at her back at all; the knot was wet and his hands had stopped being any good. She reached behind herself and did it one-handed without looking." },
    { t: 'p', text: "“Rookie,” she said. The top went somewhere. She pressed herself against him, and her breasts were cool from the wet fabric and her nipples hard against his chest, and she shivered, and laughed at shivering, in Florida." },
    { t: 'p', text: "He put his hand down the front of the bikini bottoms. She was wet, slick and hot under the cold damp cloth, and when his fingers went into her she pushed down onto them and let her head go back against the door with a thump." },
    { t: 'p', text: "“*Yes,*” she said to the ceiling fan. “*That.* That’s what I was thinking about in Tennessee.”" },
    { t: 'p', text: "He stroked her with two fingers inside and his thumb on her clit, too fast, greedy, and she did not want it slower; she rode his hand with her shoulders against the door, and the door knocked in its frame every time, a small flat knock. She shoved his trunks down his hips with her free hand. They fell; the broken drawstring trailed. She took his cock in her fist, already hard, and stroked him once root to tip, firm, and watched his face do what it did, and her mouth went into a grin." },
    { t: 'p', text: "“Okay,” she whispered. “Okay. Not the door. The door is so *loud.*”" },
    { t: 'p', text: "He picked her up. She was five-nine and a volleyball player and not built to be picked up by anybody, and she yelped, and locked her ankles behind him out of pure reflex, and he carried her four steps across the room on legs that had squatted behind home plate for nine years and set her down on the edge of the dresser. Bottles went over behind her. Something rolled off and hit the carpet. In the mirror over her shoulder he could see the back of her, the white lines where the bikini had been and the red everywhere it hadn’t, and his own face, which he did not recognize." },
    { t: 'p', text: "She had unpacked the condoms before her swimsuits that afternoon—“a *supply,* bud, I’m a *planner*”—and she leaned back and dragged the top drawer open behind her without turning round, felt through his socks, which she had also unpacked, found the box, tore one off the strip with her teeth, and had it on him with both hands before he had his breath back, watching her own fingers do it with total concentration, the way she squared a stack of index cards." },
    { t: 'p', text: "She pulled the bikini bottoms aside rather than take them off. She did not have the patience to take them off. She put him at her entrance with one hand and hooked her heels behind his thighs and pulled, and he slid into her all at once, standing, to the root, and both of them said something that was not a word." },
    { t: 'p', text: "It was fast. He could not have made it anything else and she would not have let him. He held her by the hips at the edge of the dresser and fucked her in short hard strokes, and every one of them drove the dresser back against the wall, and the brass pulls on all six drawers jumped and chattered in their plates, and the mirror rocked on its bolts. She had both arms round his neck and her face in his shoulder and was saying *yes* into it, *yes,* in a whisper that was not much of a whisper, and her heels drummed on the backs of his legs." },
    { t: 'if', cond: "f.s4e2Door === 'open'", then: [
      { t: 'p', text: "He made a sound. He had not meant to; it came out of him low and loud at the bottom of a stroke, and Kelsey went rigid with delight against his chest and put her finger to his lips." },
      { t: 'p', text: "“*Shh,*” she said. “The *window.*”" },
      { t: 'p', text: "“You’re shushing *me*?”" },
      { t: 'p', text: "“I can shush whoever I want. It’s *open.* The whole *beach,* bud.” She was shaking with laughing and trying to hold it in and he was still inside her, and the shaking went through her into him, and it was outrageous, and he said so, and she shushed him again." }
    ] },
    { t: 'if', cond: "f.s4e2Door === 'closed'", then: [
      { t: 'p', text: "Under the dresser’s racket the air conditioner went on rattling, faithfully, like an accomplice. It covered a great deal. It did not cover the mirror." },
      { t: 'p', text: "Something knocked on the wall. One knock, flat, the side of a fist, from the girls’ room. Then Bree’s voice, perfectly clear through the crackers: “*LAMPS,* Kels.”" },
      { t: 'p', text: "Kelsey put her face in his neck and laughed so hard that she clenched round him and he had to grip the dresser with both hands. “She means the *mirror,*” she managed. “She’s been saying *lamps* all day. She means *everything.*”" }
    ] },
    { t: 'p', text: "Then he slowed. He did not decide to; it was something about her face when she lifted it off his shoulder, flushed and wild and happy, and something in him caught itself, and the greed went out of it and something kinder came in. He held still inside her and pushed her hair off her forehead with his thumb." },
    { t: 'p', text: "“Okay,” she said, breathing hard. “Wait. The *bed.* I want the lamp.”" },
    { t: 'p', text: "He carried her again, still inside her for two steps and then not, and she laughed at that, at the slip and the loss of it, and he set her down on the edge of the bed in the light. The bed received her with a long, rusted, wounded squeal from somewhere deep in its frame, the sound of a screen door in a horror movie. They both stopped and looked at it." },
    { t: 'p', text: "“Oh, *no,*” Kelsey said." },
    { t: 'p', text: "“That’s the worst bed in Florida.”" },
    { t: 'p', text: "“That’s the worst bed in the *South.* Bree is going to *murder* us.” She lay back across it anyway, on the seashells, with her hips at the edge and her feet on the carpet, and pulled the bikini bottoms off at last and flung them in the direction of the slider, and lay there in the lamp’s light with her arms up over her head and let him look." },
    { t: 'p', text: "“*This,*” she said, “is why you bring a lamp, bud.”" },
    { t: 'p', text: "He looked. She wanted him to; he could see her wanting it, her chin up and her eyes on his face to watch where his went. The lamp put a warm light down the whole length of her. The burn across her collarbones and the tops of her thighs, and the pale bikini shapes against it like something cut out of paper. The two small white scars on her knees from a gym floor in Franklin. Her nipples dark and tight. The dark trimmed hair between her legs, and her, swollen and wet and open where he had just been. There was sand on her shins and the arch of one foot. She was breathing hard enough that he could see it in her stomach." },
    { t: 'p', text: "“Okay,” she said after a while, very softly. “Okay, you looked. Come *here.*”" },
    { t: 'p', text: "He stood at the edge of the bed between her knees and she put her calves up over his forearms, and he went back into her slowly this time, all the way, watching her face take him in. Her mouth came open. The bed screamed. She put both hands over her own mouth and laughed into them with her eyes streaming, and he stayed in her, deep, without moving, waiting for her to be able to stand it, and the waiting made it worse, and that was funny too." },
    { t: 'p', text: "Then it became a game, because everything with her became a game. He moved in her slow and long and the bed squealed on every stroke, and so they found the speed the bed could not hear: short, deep, almost a rocking, his hips flush against her and grinding instead of thrusting, the frame silent, only her breath and the wet sound of them and the ceiling fan going round. She whispered scores. “Okay—that one was a *six.* That one squeaked. That’s a *four,* bud, *four*—” and then she stopped scoring." },
    { t: 'p', text: "He put his thumb on her clit. Her hands came off her mouth and gripped his wrists, both of them, not to stop him but to hold on, and her heels pressed into his back. She looked up at him in her lamp with her pupils huge. She did not look away and did not let him." },
    { t: 'p', text: "“*Wes,*” she said." },
    { t: 'p', text: "It went into him like a dart. He knew her voice saying *bud* better than he knew anything, and she almost never said his name, and when she did it was here, like this, in a bed, and only here. He kept the rhythm exactly as it was, deep and short and grinding, his thumb circling slow and steady on her clit, and felt her start to tighten round him in small hard flutters, and she was holding her breath and her whole face was concentrating, the way it concentrated at the net." },
    { t: 'p', text: "She came hard and nearly silent, which was the most surprising thing she had ever done in his presence. Her back came up off the seashells and her heels dug into him and she clamped round his cock in long hard pulses, one after another, and the only sound she made was a thin high breath through her nose, held and held, while her fingers bruised his wrists. Then it let go all at once, in a gasp and a laugh together." },
    { t: 'p', text: "“*First,*” she whispered, triumphant, to the ceiling fan. “*First.* Did you see that? That was *silent.* That’s a ten. That’s a *Scoreboard.*”" },
    { t: 'p', text: "He was laughing. He could not help it; he bent down over her with his forearms on the bed either side of her and his face in her shoulder, still inside her, laughing, and she held his head against her and said “*Scoreboard*” again, smugly, into his hair, and moved her hips under him once, on purpose, to make him stop laughing." },
    { t: 'p', text: "It worked. Three more strokes, the bed screaming on all three and neither of them caring now, and he came deep in her with his mouth open against her shoulder and the salt of her on his lips, and she wrapped both legs round him and held him in through all of it, and kissed his ear, and at the very end, when he was spent and heavy on her and still breathing hard, he started laughing again, into her shoulder, helplessly, and could not have said at what." },
    { t: 'p', text: "“What,” she said. She was laughing too. “*What.*”" },
    { t: 'p', text: "“The bed.”" },
    { t: 'p', text: "“The bed’s *ruined.* The bed’s going to need *counseling.*”" },
    { t: 'card', kind: 'time', text: "11:50 PM" },
    { t: 'p', text: "Later she had her cheek on his chest and one leg over both of his, and the bedspread with the shells on it had gone onto the floor, and they were lying the right way round on the worst bed in Florida under a sheet, with the lamp still on, because she would not let him turn it off. “I paid for that lamp in *gas,*” she said. “It’s staying on until it *earns* it.”" },
    { t: 'if', cond: "f.s4e2Door === 'open'", then: [
      { t: 'p', text: "The Gulf went on coming in through the open slider, wave and hiss, wave and hiss. It had not cared. It was still not caring. Somewhere down the beach a boy was shouting a girl’s name, happily, over and over, and getting no answer." }
    ] },
    { t: 'if', cond: "f.s4e2Door === 'closed'", then: [
      { t: 'p', text: "The air conditioner had settled down to a mutter. Through the left-hand wall there had been no sound from the girls since Bree’s knock, a long tactful silence, the silence of three people very carefully not saying anything." }
    ] },
    { t: 'p', text: "She talked. He had known she would; it was her way of coming down, the way some people smoked. She talked with her cheek on his chest so he felt the words as much as heard them." },
    { t: 'p', text: "She talked about the week. Tomorrow was nothing, tomorrow was the beach, the whole day, “sunscreen on the *hour,* bud, I’ll set a *timer,*” and Monday there was a pool deck down the road with a DJ, Shayna had read about it, and Tuesday—she wasn’t saying about Tuesday. She was not even going to *think* about Wednesday in front of him because he could read her face. He said he could not read her face. She said he could read it like a *menu.*" },
    { t: 'p', text: "She talked about her dad. Her dad had called twice. He had called once at noon while they were somewhere in Alabama and once at six while she was carrying the lamp up the outside stairs, and she had not picked up either time because she was busy being happy, and she felt bad about it, and she was going to call him tomorrow first thing." },
    { t: 'p', text: "“He leaves voicemails like they’re *letters.*” She put on a voice, low and slow, a man standing in a pole barn holding a phone a little away from his ear. “*Kelsey. This is your father. It is Saturday. I am at the shop.*” She dropped the voice. “He *knows* I know it’s him. It comes up *Dad.* He thinks it’s polite.”" },
    { t: 'p', text: "“It is polite.”" },
    { t: 'p', text: "“It *is* polite.” She was quiet a second, and smiling; he could feel it against his chest. “He said *Have a good time. Be smart. Call your mother.* That’s the whole message. Three rules. He’s like Teo’s mom with no laminator.”" },
    { t: 'p', text: "She talked about Callie. Callie was going to cry every day." },
    { t: 'p', text: "“Every day?”" },
    { t: 'p', text: "“Every *day,* bud. She cried at the *view.* She cried at the *condo.* She cried at a *towel* in the hall closet because it had a crab on it and the crab looked *happy.* She cried at *you.*”" },
    { t: 'p', text: "“She cried at me a little.”" },
    { t: 'p', text: "“She cried at you a *lot.* She said, and I quote, *Kels, he carries the cooler like it’s a person.*” Kelsey lifted her head to look at him in the lamplight, her chin on his breastbone, very satisfied. “She’s a *fan.* You have a fan. I’ve never had a boyfriend with a *fan* before.”" },
    { t: 'p', text: "“What about Shayna?”" },
    { t: 'p', text: "“Shayna’s not a fan. Shayna’s a *landlord.* Shayna likes you fine. Shayna likes everybody fine. She’ll have you on the schedule by Tuesday.”" },
    { t: 'p', text: "“I’m on the schedule. Dishes. Tuesday.”" },
    { t: 'p', text: "“*See?* That’s love, for Shayna. That’s Shayna’s *love language.*” She put her head back down. “Sheets of paper.”" },
    { t: 'card', kind: 'time', text: "1:59 AM" },
    { t: 'p', text: "They had been almost asleep twice, and both times one of them had said something and woken the other one up. She had got up once for water and come back with two glasses and drunk most of both. Now she was lying on her stomach across him with her chin on her stacked hands, wide awake, telling him about the time in seventh grade she had been sent home from a sleepover for organizing a *union,* and he reached over to the nightstand without looking and turned his phone over to see what time it was." },
    { t: 'p', text: "1:59." },
    { t: 'p', text: "He watched it. Kelsey stopped talking to watch him watch it. The minute went, and the phone thought about it, and the 1 and the 59 went away and it said 3:00." },
    { t: 'p', text: "“Whoa,” she said." },
    { t: 'p', text: "She sat up on him and grabbed her Razr off the other nightstand and flipped it open. It said 2:00, in its small blue unhurried way, as if nothing had happened anywhere." },
    { t: 'p', text: "She looked at her phone. She looked at his. She looked at her phone again and held both of them up side by side in the lamplight, the Razr saying 2:00 and the iPhone saying 3:00, like evidence in a trial." },
    { t: 'p', text: "“We got *robbed,*” Kelsey said." },
    { t: 'p', text: "“That’s Bree’s line.”" },
    { t: 'p', text: "Bree had warned them at dinner, with a shrimp tail in her fingers, in the voice of a woman announcing a death in the family: *Clocks spring forward tonight. Two becomes three. We’re going to* lose *an hour.* She had said it three times. She would say it again at breakfast. She would say it, he was fairly sure, for the rest of her life." },
    { t: 'p', text: "“Bree can have it in the *morning,*” Kelsey said. She snapped the Razr shut. “Right now it’s *mine.* An hour. Just *gone.* Where does it go? Somebody should be *in charge* of that.”" },
    { t: 'p', text: "“Teo says it’s lent.”" },
    { t: 'p', text: "“Teo would.” She put his phone back on the nightstand, face down, the way he kept it, beside the notebook and the lamp, and squared it to the edge of the wood without thinking, the way she squared index cards. “Okay. Well. I’m not *wasting* the next one.”" },
    { t: 'p', text: "She lay down on him again, and pulled the sheet up over both their heads like a tent, so that the lamp came through it soft and yellow and everything was close and warm and smelled of salt and her, and she kissed him in there, slowly, as if she had all the time in the world and not one hour less of it, and said “Hi” into his mouth, and then, a little while after that, fell asleep in the tent mid-kiss with her mouth on his cheek." },
    { t: 'card', kind: 'time', text: "3:05 AM" },
    { t: 'p', text: "He lay under the sheet with her breathing on his face and did not move. The lamp was still on. The fan went round. He was happy in the most ordinary way there was, the way you are happy when you are warm, and he did not think about anything, and then he was asleep too." },
    { t: 'p', text: "On the nightstand, beside the notebook and the lamp, his phone lay face down on the wood where she had squared it, and stayed there all night, and nothing happened with it." }
  ],
  next: 'robbed'
});
