PART('fire_stairs_2', {
  title: "Off the Record",
  location: "Zeta Chi · the back fire stairs",
  time: "Thu Aug 27, 2009 · 12:35 AM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'if', cond: "chose('c06_guesses', 0)", then: [
      { t: 'p', text: "Somewhere in the last hour she had stopped interviewing him. He couldn’t have said when. The questions had quit arriving in threes, and she had started answering a few herself, and now there was a quiet on the stairs with nobody in charge of it. It was a warm one. He would not have guessed she kept any." }
    ], else: [
      { t: 'if', cond: "chose('c06_guesses', 1)", then: [
        { t: 'p', text: "They had fought Versailles to a draw, which was better than Versailles had done. What was left was the quiet after a long rally, when both people are still on their toes and neither wants to be the one to walk up and touch the net." }
      ], else: [
        { t: 'p', text: "The quiet had a different grain than the one at eleven. Each of them had put a hand, tonight, on something of the other’s that was not out for handling, and they had spent the hour since on senators, being careful, the way you get a dresser down a staircase. Nobody had dropped anything. It was not the same as nothing having happened." }
      ] }
    ] },
    { t: 'p', text: "She was two steps above him with her back to the brick and her feet tucked under her. There was an inch left in his cup. She had been holding it at an inch for twenty minutes, the way you keep a tab open." },
    { t: 'p', text: "He had hers. He had been turning it a quarter turn at a time since eleven o’clock, the way he used to turn a ball in the mitt between pitches, and he had not drunk any of it, and it had not improved. Nobody had proposed terms for the cups. It seemed late to raise it." },
    { t: 'p', text: "“You’re never going to drink that,” she said." },
    { t: 'p', text: "“It’s yours.”" },
    { t: 'p', text: "“It was *handed* to me. By a Hunter. I don’t think title passed.”" },
    { t: 'p', text: "“Then I’m holding it for him.”" },
    { t: 'p', text: "“You would be,” she said, and that was all, for a while. He found he was not looking for the door. He was looking at the strand of hair that had come loose sometime before eleven, which in an hour and a half she had never once reached up to fix." },
    { t: 'p', text: "The lot light came up through the grating and laid the stairs across his knees in bars. It laid them across his right hand, too, going around on the cup." },
    { t: 'p', text: "He felt her look get there. He knew what a look on that hand felt like; he’d had practice. They came in two kinds. One got off it fast, like a palm off a stove. The other stayed, and narrowed, and worked out the mechanism, and that kind usually came from men who golfed with his father." },
    { t: 'p', text: "This one stayed and did not narrow. She looked at the last knuckle the way she had looked at the two kids crossing the gravel: plainly, for as long as it took, missing nothing. It was a long moment. A moth went twice around the light in it." },
    { t: 'p', text: "“I hope he deserved it,” she said." },
    { t: 'p', text: "Lightly. The way you’d say you hoped the fish was fresh." },
    { t: 'p', text: "The cup stopped going around. People asked *what*. *What happened to your hand.* A what could be anything: a fastball, a garage, a door. She had skipped the what entirely and gone to a who, in the tone of a girl guessing the end of a movie, and then she had lifted his beer and looked at the lot, to show him how little she needed to be told whether she was right." },
    { t: 'choice', id: 'c08_deserved', style: 'dialogue', prompt: "“I hope he deserved it.”", options: [
      { tag: 'Silence', text: "Say nothing.",
        fx: { stat: { 'caroline.tension': 1, 'caroline.trust': 1 }, log: "Said nothing when Caroline guessed about his hand." },
        blocks: [
          { t: 'p', text: "He said nothing." },
          { t: 'p', text: "He owned several kinds of nothing, and he was good with all of them. There was the one that closed a subject and the one that waited a person out. This was neither. He just didn’t take it back. He left his hand where it was, in the light, and looked at the gravel, and let the sentence stand there between them with nobody arguing." },
          { t: 'p', text: "She gave it a slow count of five. He could tell, by now, when she was counting." },
          { t: 'p', text: "“Good,” she said." }
        ] },
      { tag: 'Truth', text: "“He did.”",
        fx: { stat: { 'caroline.trust': 2, 'wes.exposure': 1 }, flag: { saidHeDid: true }, log: "Told Caroline he deserved it." },
        hint: "Caroline will remember that.",
        blocks: [
          { t: 'p', text: "“He did.”" },
          { t: 'p', text: "It was two words, and it was more than he had said on the subject to anyone in Bloomington, and to most people in Carmel. He heard them go out over the lot. There was no rail on a sentence like that. He waited to find out how far down it went." },
          { t: 'p', text: "She went very still. It wasn’t the posture; this had nothing arranged about it. The cup stopped an inch from her mouth and stayed there. Whatever she had been expecting, a joke, a car door, a door of any kind, it had not been the plain answer, handed up two steps with no wrapping on it." },
          { t: 'p', text: "“Good,” she said. Quieter. She set the word down as if she’d found it might break." }
        ] },
      { tag: 'Deflect', text: "“Citation needed.”", cond: "has('citationNeeded')",
        fx: { stat: { 'caroline.tension': 1 }, log: "Asked Caroline for a citation on his hand." },
        blocks: [
          { t: 'p', text: "“Citation needed.”" },
          { t: 'p', text: "It got half a honk out of her before she caught it: the front half, the part with no dignity in it. She pressed the back of her wrist to her mouth and glared at him over it, a girl ambushed twice on the same road." },
          { t: 'p', text: "“You can’t use that on the things I get right, you realize. It’s for the other ones.”" },
          { t: 'p', text: "“Who says you got it right?”" },
          { t: 'p', text: "“You did. Just now. People who are innocent say *what are you talking about*. They don’t ask for my sources.” She took the wrist away. Her eyes went back to the knuckle, and the laugh went out of her face without taking the warmth with it." },
          { t: 'p', text: "“Good,” she said, anyway." }
        ] },
      { tag: 'Lie', text: "“It was a car door.”",
        fx: { stat: { 'caroline.trust': -1, 'wes.exposure': 1 }, flag: { carDoorLie: true }, log: "Told Caroline his hand got caught in a car door." },
        blocks: [
          { t: 'p', text: "“It was a car door.”" },
          { t: 'if', cond: "chose('c02_hand', 'Lie') || chose('c02_hand', 1)", then: [
            { t: 'p', text: "Second time today. It came out smoother than it had in the lounge, which he did not love about himself." }
          ], else: [
            { t: 'p', text: "It came out easy. It had been built to. It had a make and a model, if anybody asked, and a driveway." }
          ] },
          { t: 'p', text: "She looked at him for one full second. He had caught for pitchers who threw ninety and never had a second last that long. There was no suspicion in it and no offense. It was the look of someone reading a sentence back to check it against her notes." },
          { t: 'p', text: "“No, it wasn’t,” she said." },
          { t: 'p', text: "Pleasantly. And then she let it go. She did not ask what it was, if it wasn’t that. She drank from his beer and turned her eyes back to the lot, and the car door stayed where he’d put it, on the step between them, with nobody believing in it. It was worse. He would have known what to do with being called a liar." }
        ] }
    ] },
    { t: 'if', cond: "chose('c08_deserved', 3)", then: [
      { t: 'p', text: "He almost asked what made her so sure. It got as far as the breath." }
    ], else: [
      { t: 'p', text: "Not *sorry*. Not *what happened*. Not the half step back that people took with their eyes. *Good*, the way you’d initial a page." },
      { t: 'p', text: "It was the wrong thing to say. He was nearly sure of that. You did not hand a stranger a *good* for whatever that knuckle had been doing, on a guess, at a party. But for seventeen months every person who had looked at that hand had either flinched or started diagnosing, and it turned out he had nowhere to put a third thing. He sat there with it like a man handed a baby." },
      { t: 'p', text: "She didn’t seem to know what to do with it either. She had the expression of someone who has just heard her own voice on an answering machine." },
      { t: 'p', text: "*Why good.* He almost asked. It got as far as the breath." }
    ] },
    { t: 'p', text: "She saw it coming. She saw most things coming; it was what she did instead of relaxing. And for half a beat she did nothing at all. Then she took a breath, a small careful one that lifted the pearls and set them down again, the breath of somebody putting her first foot on ice she’s been told will hold." },
    { t: 'p', text: "“Off the record,” said Caroline Whitlock." },
    { t: 'p', text: "And then her face was bright again, and quick, and a step ahead of him." },
    { t: 'p', text: "“What is?”" },
    { t: 'p', text: "“Everything after I say so. It’s a game. I’ve just invented it; try to keep up.” She turned on her step to face him. “One question each. Per night. You answer true or you forfeit.”" },
    { t: 'p', text: "*Per night* was carrying a good deal for two words. It assumed nights. He decided not to be the one who pointed that out." },
    { t: 'p', text: "“What’s a forfeit cost?”" },
    { t: 'p', text: "“A correction. I write one about you. You sign it.”" },
    { t: 'p', text: "“And the answers?”" },
    { t: 'p', text: "“Never happened.” She was very sure of this one. “You can’t quote me, I can’t quote you. Not in a fight, not in daylight.”" },
    { t: 'p', text: "“Is there going to be a fight?”" },
    { t: 'p', text: "“I haven’t decided.”" },
    { t: 'p', text: "“I’d like some notice.”" },
    { t: 'p', text: "“You’ll get a correction. It’s the same thing, with better punctuation.”" },
    { t: 'p', text: "“And who rules on *true*?”" },
    { t: 'p', text: "“I do.”" },
    { t: 'p', text: "“That seems like a conflict.”" },
    { t: 'p', text: "“It’s a newspaper, Kincaid. It’s a monarchy with a masthead.”" },
    { t: 'p', text: "She slid the pen out of the spine of the notebook, capped, and laid it on the black cover, and laid the notebook on the step beside her and took her hand off it. She did it with some ceremony. It was the first time all night her hands had been empty of everything but his beer." },
    { t: 'p', text: "“I’ll go first,” she said, “since it’s my game.” Before he could. He noticed that, and that he was meant to take it for manners." },
    { t: 'p', text: "She sat up. She gave the question the whole face, the busy one, the one from out here." },
    { t: 'choice', id: 'c09_herq', style: 'dialogue', prompt: "“Off the record. What did you want to be, before somebody explained what was sensible?”", options: [
      { tag: 'Truth', text: "“A history teacher. High school. I wanted to coach, too.”",
        fx: { stat: { 'wes.want': 1, 'caroline.trust': 1, 'otr.played': 1 }, flag: { toldTeach: true }, log: "Told Caroline, off the record, what he had wanted to be." },
        blocks: [
          { t: 'p', text: "“A history teacher,” he said. “High school. I wanted to coach, too.”" },
          { t: 'p', text: "Nothing happened to the staircase. He had half expected something would. He had told six guys his major today and his mother that accounting was a language, and he had not said this sentence to one person in Bloomington, or out loud to anyone in a long time. It sounded smaller in the air than it did in his head. It also sounded finished, like a thing with four legs that would stand where you put it." },
          { t: 'p', text: "He waited for what people did with it. There was the *aw*. There was the arithmetic, done kindly, about what a teacher makes." },
          { t: 'p', text: "She did neither. Her mouth opened on the follow-up; he watched it get all the way to the gate: what would he coach, which century, who had done the explaining. Then she shut it." },
          { t: 'p', text: "“One question,” he said." },
          { t: 'p', text: "“I’m aware of the rules. I wrote them.” She looked like someone discovering a design flaw in her own bridge while standing on it." },
          { t: 'p', text: "Then, very gently, in small type: “Area Man Wants Something.”" },
          { t: 'p', text: "She didn’t tease it. She didn’t do anything with it at all. She just let it stay said, and of everything she had done tonight, that was the one he would not have bet on." }
        ] },
      { tag: 'Forfeit', text: "“Forfeit.”",
        fx: { stat: { 'caroline.tension': 2, 'otr.played': 1 }, flag: { firstCorrection: true, 'otr.corrections': ['s1e01_major'] }, log: "Forfeited his first off-the-record question and signed a correction." },
        blocks: [
          { t: 'p', text: "“Forfeit.”" },
          { t: 'p', text: "“*Already?*” She was delighted. She was trying to be offended and it wasn’t taking. “On the first question. In the first minute of the sport.”" },
          { t: 'p', text: "“You said there were forfeits.”" },
          { t: 'p', text: "“I said there were costs.” She had the pen in her hand already. He had not seen her pick it up. “I want it understood that you’d rather sign something than say something. It’s going in the file.”" }
        ] },
      { tag: 'Question back', text: "“What did *you* want to be?”",
        fx: { stat: { 'caroline.tension': 1, 'otr.played': 1 }, flag: { firstCorrection: true, 'otr.corrections': ['s1e01_major_questions'] }, log: "Answered Caroline’s first off-the-record question with a question, and signed a correction." },
        blocks: [
          { t: 'p', text: "“What did *you* want to be?”" },
          { t: 'p', text: "For a second there was an answer. He saw it get as far as her mouth, the real one, the wide one, and stand there with its coat on." },
          { t: 'p', text: "Then the chin came up." },
          { t: 'p', text: "“That’s a forfeit, Kincaid. Answering a question with a question is a forfeit.”" },
          { t: 'p', text: "“That wasn’t in the rules.”" },
          { t: 'p', text: "“I’m adding it.” She had the pen in her hand already. He had not seen her pick it up. “It’s a young game. The case law is still coming in.”" }
        ] }
    ] },
    { t: 'if', cond: "f.firstCorrection", then: [
      { t: 'p', text: "She opened the notebook from the back, where the pages were still clean, and tore one out. She did it slowly, a quarter inch at a time down the stitching, the way you’d take a check out of a book that had them numbered. Then she wrote on her knee, fast, without stopping to think and without crossing anything out. She’d had it composed. He wondered since when." },
      { t: 'p', text: "She laid the page on the step between them, turned it to face him, and put the pen on top." },
      { t: 'if', cond: "chose('c09_herq', 2)", then: [
        { t: 'p', text: "*Correction: Mr. Kincaid has represented himself as a business major. The record does not support a major of any kind, and he answers questions with questions. We regret the error.*" }
      ], else: [
        { t: 'p', text: "*Correction: Mr. Kincaid has represented himself as a business major. The record does not support a major of any kind. We regret the error.*" }
      ] },
      { t: 'p', text: "It was the hand from the notebook, tiny and slanted, except that every letter of this could be read. She could evidently do that when she wanted to. Under it she had ruled a line, and under the line, an X." },
      { t: 'p', text: "“This says I don’t have a major.”" },
      { t: 'p', text: "“The record doesn’t support one.”" },
      { t: 'p', text: "“I’m enrolled.”" },
      { t: 'p', text: "“You’re *registered*. It isn’t the same thing. Sign.”" },
      { t: 'p', text: "He picked the pen up off the paper. It was warm from her. That was as near as it got. He signed on the line, *Wes Kincaid*, and under her handwriting his looked enormous, a kid’s name on a cast." },
      { t: 'p', text: "He held the page out. She didn’t take it." },
      { t: 'p', text: "“The subject retains the correction.”" },
      { t: 'p', text: "“What does the paper keep?”" },
      { t: 'p', text: "“The paper has it.” She closed the notebook. She had not copied a word. He believed her completely." },
      { t: 'p', text: "He folded the page in half, and in half again, and put it in his shirt pocket. It was the first thing anyone had given him at college that he hadn’t had to carry up a flight of stairs." }
    ] },
    { t: 'p', text: "“Your turn,” she said. She sat the way you sit when you’ve decided to be good about the needle: straight, chin level, not looking at it." },
    { t: 'if', cond: "chose('c08_deserved', 3)", then: [
      { t: 'p', text: "He had one question. He had the feeling she already knew which ones he wouldn’t spend it on, and that she had built the game ninety seconds ago with that in mind." }
    ], else: [
      { t: 'p', text: "*Why good* was right there. She had built an entire game in ninety seconds to pitch around that one question, and he had been behind the plate long enough to know what that looked like from the other side. You don’t swing at those. You take the walk." }
    ] },
    { t: 'choice', id: 'c09b_hisq', style: 'dialogue', prompt: "One question. Make it count.", options: [
      { tag: 'Truth', text: "“Why are you actually out here?”",
        fx: { stat: { 'caroline.bond': 1, 'caroline.trust': 1 }, log: "Asked Caroline, off the record, why she was really out on the stairs." },
        blocks: [
          { t: 'p', text: "“Off the record,” he said. “Why are you actually out here?”" },
          { t: 'p', text: "“*Actually.*” She examined the word. “You’ve assumed there’s a decoy.”" },
          { t: 'p', text: "“You answer true or you forfeit.”" },
          { t: 'p', text: "He watched her go for the light one. There was a light one; he could see her reach for it, something about the punch, or Hunter, or the humidity and her hair. Her hand closed on something else." },
          { t: 'p', text: "“Because in there I’m a centerpiece,” she said. “Out here I’m a person on some stairs.”" },
          { t: 'p', text: "The inside of her left cheek went, hard, a second too late to stop it. She looked like someone who has watched a thing leave the house and cannot think who let it out." },
          { t: 'p', text: "He didn’t tell her it was all right. He didn’t tell her she was more than a centerpiece, which was what the lake-house boys would have said, and which she’d have had to thank them for. He nodded once, the way you do when a pitcher finally throws you the one he’s been shaking off all night." },
          { t: 'p', text: "“Okay,” he said." },
          { t: 'if', cond: "chose('c06_guesses', 2)", then: [
            { t: 'p', text: "Her shoulders came down, not much." }
          ], else: [
            { t: 'p', text: "Not the *okay* that finishes things. The other one, the one that pulls up a chair and waits. Her shoulders came down, not much." }
          ] }
        ] },
      { tag: 'Push', text: "“What’s in the planner?”",
        fx: { stat: { 'caroline.tension': 1 }, flag: { askedPlanner: true }, log: "Asked Caroline, off the record, what was in the planner." },
        blocks: [
          { t: 'p', text: "“Off the record,” he said. “What’s in the planner?”" },
          { t: 'p', text: "Her hand did not go to it. He gave her credit for that; it wanted to." },
          { t: 'p', text: "“Notes,” she said." },
          { t: 'p', text: "“On what?”" },
          { t: 'p', text: "“One question, Kincaid.”" },
          { t: 'p', text: "“That’s the label on the drawer.”" },
          { t: 'p', text: "“It’s a true answer. The rule says true. It says nothing about generous.” She was nearly smiling. “You’ll want to draft more carefully tomorrow.”" },
          { t: 'p', text: "It was true. It had also been trimmed to the bone before it left the building, and she knew he knew, and she held his eye while they both knew it. A planner had dates in it. He had seen an inch of that page under the lot light: no Monday, no Tuesday, nothing printed on it at all but lines, and her handwriting on every one of them, edge to edge." },
          { t: 'p', text: "He didn’t say so. He was out of questions. He was starting to see how the game worked on the person who’d invented it." }
        ] },
      { tag: 'Flirt', text: "“Are you having a good time? Out here. Not in there.”",
        fx: { stat: { 'caroline.bond': 2 }, log: "Asked Caroline, off the record, if she was having a good time." },
        blocks: [
          { t: 'p', text: "“Off the record,” he said. “Are you having a good time?”" },
          { t: 'p', text: "She opened her mouth. He could see which answer it was: the one from inside, in silver." },
          { t: 'p', text: "“Out here,” he said. “Not in there.”" },
          { t: 'p', text: "She closed it." },
          { t: 'p', text: "It was a long pause. Long enough to hear the gravel tick, and the sodium light, and a girl a block away on Jordan shouting somebody’s name three times. He let it be as long as it wanted. He was good at that part." },
          { t: 'p', text: "“…Yes.”" },
          { t: 'p', text: "She sounded surprised. Then she heard herself sound surprised, and was annoyed, visibly, the way you’d be annoyed to find you had been humming." },
          { t: 'p', text: "“That’s a wasted question,” she informed him. “You could have had anything. You had the whole store.”" },
          { t: 'p', text: "“I got what I came in for.”" },
          { t: 'p', text: "She looked at the dumpster for a while. It was doing a lot of work tonight, that dumpster." }
        ] }
    ] },
    { t: 'p', text: "Then it was quiet. What had been said sat on the steps between them, where it had officially never happened. Down in the lot the Jeep finally started, ran long enough to seem sincere, and shut off again." },
    { t: 'p', text: "“That’s one each,” she said. She slid the pen back into the spine of the notebook until it clicked. “Game’s over until tomorrow.”" },
    { t: 'p', text: "“Is there a tomorrow?”" },
    { t: 'p', text: "“Obviously.”" },
    { t: 'p', text: "She said it fast, the way you’d say it about gravity, and did not look at him while she did." },
    { t: 'if', cond: "has('citationNeeded')", then: [
      { t: 'p', text: "It was not obvious in any respect he could find. He thought about asking for a citation. He decided, this once, that it could stand." }
    ], else: [
      { t: 'p', text: "It was not obvious in any respect he could find. He had argued with everything else she’d said since eleven o’clock. He let that one stand." }
    ] },
    { t: 'beat', text: "The fire door banged open." },
    { t: 'p', text: "It hit the brick wall hard enough to send the other brick, the one on the floor, skating across the landing, and the party came out all at once like water out of a hydrant: heat, light, bass, and the Black Eyed Peas, announcing that tonight was going to be a good night. It was the same song as two hours ago. As if they had never stopped playing it. As if, in there, it had been ten-thirty the whole time." },
    { t: 'p', text: "He looked up at her, and the girl from the stairs was gone." },
    { t: 'p', text: "He hadn’t seen it happen. The spine, the chin, the mouth brought back in to its public width; the loose strand of hair was behind her ear, and the notebook was simply nowhere, and she was sitting on a steel step in bare feet as if it were a chair somebody had held for her. It had taken less time than the door. He thought of a stage crew in black, between scenes." },
    { t: 'p', text: "“There she is!”" },
    { t: 'p', text: "The smile came through the door first, and then the rest of him: white polo, a red cup in each hand, held high like a man wading. Wes was on his feet and down on the landing without having decided to be. Reid Halloran went past him up the steps two at a time, which on that staircase was one stride and a half." },
    { t: 'p', text: "“Care, you got kidnapped. I’ve had search parties. I sent Jimmy to the *roof*.” He held out a cup to her. She lifted the one she already had, an inch, pleasantly. He looked at it, and at the one he was offering, and laughed at himself, a big easy laugh with nothing held back in it. “And she’s got one. Of course she’s got one. Look at me, I’m a waiter.”" },
    { t: 'p', text: "“You’re a very good waiter,” she said. It was the laugh like silver. Wes had forgotten what it sounded like, and it had only been two hours." },
    { t: 'p', text: "Reid turned around. He got both cups into his left hand, pinched by the rims, without spilling either, and came down a step with the right one out. Up close he was bigger than he had looked across a room, and sunburned, and so plainly glad to be meeting whoever this was that it was hard to know where to stand." },
    { t: 'p', text: "“Reid Halloran. You’re keeping my girl company, I owe you a beer.”" },
    { t: 'p', text: "It was a good handshake. Dry, square, exactly as long as it should be: a handshake somebody’s father had taught on purpose. It closed all the way around Wes’s right hand, knuckle and all, and noticed nothing." },
    { t: 'choice', id: 'c09c_reid', style: 'dialogue', prompt: "Reid’s hand.", options: [
      { tag: 'Polite', text: "“Wes Kincaid. Good to meet you, sir.”",
        fx: { stat: { 'reid.radar': -1 }, log: "Called Reid Halloran “sir.”" },
        blocks: [
          { t: 'p', text: "“Wes Kincaid. Good to meet you, sir.”" },
          { t: 'p', text: "It was out before he had checked the man’s age. Twenty, maybe. It was the handshake’s fault." },
          { t: 'p', text: "“*Sir!*” Reid turned all the way around to share it, lit up like a kid with a sparkler. “Care, he called me sir. Did you hear that? Nobody in this house has called me sir in my life. I’ve got pledges who call me *dude*.”" },
          { t: 'p', text: "“He’s from a large family,” said Caroline Whitlock. “They’re issued manners in bulk.”" },
          { t: 'p', text: "Reid laughed. He would not have known it was a fact, or where she’d gotten it." }
        ] },
      { tag: 'Plain', text: "“Wes. She’s been keeping me company, mostly.”",
        fx: { log: "Shook Reid Halloran’s hand." },
        blocks: [
          { t: 'p', text: "“Wes. She’s been keeping me company, mostly.”" },
          { t: 'p', text: "“Yeah, that’s how it goes.” Reid said it with real pride, over his shoulder, up the stairs. “You come out here thinking you’ll have a quiet beer. An hour later you’ve told her your whole life and you can’t remember being asked. She did it to my dad at Easter. He’s still not over it.”" },
          { t: 'p', text: "“Your father volunteered,” she said. “At length.”" }
        ] },
      { tag: 'Joke', text: "“Wes. I think she’s been interviewing me.”",
        fx: { stat: { 'reid.radar': 1, 'caroline.tension': 1 }, log: "Told Reid Halloran he’d been interviewed." },
        blocks: [
          { t: 'p', text: "“Wes. I think she’s been interviewing me.”" },
          { t: 'p', text: "Reid laughed, loud and at once. “Oh, she does that. She *does* that. Did you get the job?”" },
          { t: 'p', text: "“They’re going to let me know.”" },
          { t: 'p', text: "Reid laughed again, harder, and hit him on the shoulder with the back of a hand. Two steps up, she did not quite laugh. The silver one started and then wasn’t used. He had said the word for what she did, out loud, in front of someone, as a joke. For one second her eyes on him were the ones from before the door, counting." }
        ] }
    ] },
    { t: 'p', text: "“Shoes,” Caroline said, to nobody, and went up the flight for them. Barefoot on the grating, not hurrying, his cup still in her hand." },
    { t: 'p', text: "Reid watched her go with open admiration, and then his eye fell on the cup in Wes’s hand, and his whole face changed." },
    { t: 'p', text: "“Oh, no. Buddy. Is that the pink? Who gave you the pink?” He looked honestly stricken. “Do not drink that. Hunter makes it in a cooler we use for *bait*. We lost a sophomore to it last spring. He’s fine, he’s in Muncie, but he’s not the same.”" },
    { t: 'p', text: "“I’m just holding it.”" },
    { t: 'p', text: "“Smartest guy at the party.” He lifted his two beers in salute, since they were what he had, and drank from one of them." },
    { t: 'p', text: "“So where’s home, Wes?” Reid asked it as though he had been wondering all day." },
    { t: 'p', text: "“Carmel.”" },
    { t: 'p', text: "“Carmel? No kidding.” He pointed with both cups. “You guys had that catcher, couple years back, the one everybody—” He snapped his fingers for the name, as well as a man can with two beers in the other hand. It didn’t come. “Kid was supposed to be unreal. You’d have been there for that.”" },
    { t: 'p', text: "He meant it as a present. He had gone looking through everything he knew about a town two hundred miles from his own, and had come back with the best thing in it, and was holding it out." },
    { t: 'p', text: "At the top of the flight a girl who had said *Catcher. Was.* two hours ago stood on one foot, putting on a shoe, without a hand on the rail. She didn’t look down. She gave the strap of that shoe her entire attention." },
    { t: 'p', text: "“That was a while ago,” Wes said." },
    { t: 'p', text: "“Well, he was something, is all I heard.” Reid let it go as easily as he’d picked it up. “You’re rushing, right? Come see us in September. I mean it. Ask for me.” He did mean it. That was the thing about him. He looked at you as if he had been waiting for somebody to bring you by." },
    { t: 'p', text: "She came down in the heels, on steel grating, with the wax jacket over her arm, and she did not look at her feet. The stairs were three feet wide. She passed him with all three of them, somehow, and nothing of hers touched anything of his, and he smelled cut grass and then didn’t." },
    { t: 'p', text: "Reid’s arm went around her waist. It turned her toward the door, ten degrees and then the rest, the way you’d turn a painting to the light." },
    { t: 'p', text: "“My girl,” he said, to Wes, happily, by way of good night. He found the brick with the side of his foot and walked it back into the gap as they went, a man who had been propping that door for three years and wasn’t going to leave it shut on anybody." },
    { t: 'p', text: "She stopped in the doorway. Only for the length of a word. She didn’t look back; she said it to the hall, in the voice for the hall, bright enough for thirty people." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock,” he said." },
    { t: 'p', text: "He was looking at the back of her head, so he didn’t get the mouth. He got her shoulders, which did nothing whatsoever, with considerable effort." },
    { t: 'p', text: "Then the door came back onto its brick, and the song went back into the wall, and she had taken his beer with her." },
    { t: 'p', text: "He stood on the landing with her cup. It was still full. It still smelled like a popsicle with a grievance. He looked at the step where she’d been sitting, the fourth one, wall side." },
    { t: 'if', cond: "f.firstCorrection", then: [
      { t: 'p', text: "There was nothing on it. Not a ring from the cup. Nothing had happened out here, by rule, and he had it in writing: he put two fingers to his shirt pocket and the page was there, folded in four, signed." }
    ], else: [
      { t: 'p', text: "There was nothing on it. Not a ring from the cup, not a hairpin. Nothing had happened out here, by rule. If it hadn’t been for the cup, he could not have proved she was ever on the stairs." }
    ] },
    { t: 'p', text: "The crickets came back up. He looked at his watch, because somebody tonight had taught him to want the minute." },
    { t: 'beat', text: "12:58." }
  ],
  next: 'walk_home'
});
