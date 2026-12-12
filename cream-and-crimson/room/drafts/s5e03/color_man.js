// S5E03 color_man — "Color Man" — TIER-1 (Piper). USER BEAT (5), Q9. The room over the Stroud garage, Speedway. Piper night 2.
// Tue Jun 8, 2010, 7:40 PM – 11:00 PM. Heat 5 [X]: explicit, fun, its own night. NOT a send-off, NOT consolation, no comparison.
// Both 18+ (Wes 19, Piper 18). Mick is at the shop late (never met, never home). Nana Lou: a porch light across the yard, seen, not met.
// The car in the bay: no number, no driver, no sponsor given.
// THE GAME: an old race on VHS (no year, no winner), sound off. She PRACTICES in front of him (the actual work; this is closer +1):
// two laps called straight, and for four seconds she is not being funny. Then the Folgers PIT can is a microphone and he is the color man.
// m10 s5e03m10_color (straight | terrible on purpose | quiet: "Dead air, Lambda. That's a firing."). New figures only.
// The sex: she narrates until she can't; his project is the lap where the booth goes silent. She calls a caution that is not a real one.
// NEW for night two: she stops narrating on her own, early, and looks at him, and covers it with a joke two beats late. Not explained.
// Condom from the nightstand drawer (the can's contents relocated for the broadcast). After: the floor, the fan, the restrictor plate, cereal.
// Thursday: "I'm out of state Thursday. Through Sunday." / "Tower." She does not ask where. Rule four pointed at, not requoted.
// Doug may text the weekend; he answers when he is back. The Saturday after next: Nana Lou's porch and the story she owes (not told).
// He leaves by the outside stair at eleven. One line: he will text Hannah in the morning.
// NEVER: Mick arriving; her mother's story; where Thursday goes; Hannah, Carmel or Caroline named; a love-word; the held May line;
// any E2 race figure; the constitution quoted; "I'm a caller"; the truck/booth exchange.
// Flags: s5PiperNight2 (renamed from s5PiperNights = 2: flag collision), s5DougWeekend, s5e3Color. Stats: piper.spark +1 (11 -> 12; cap 20), piper.closer +1 (1 -> 2; cap 10).
PART('color_man', {
  title: "Color Man",
  location: "Speedway · the room over the Stroud garage",
  time: 'Tue Jun 8, 2010 · 7:40 PM',
  pov: 'wes',
  heat: 5,
  blocks: [
    { t: 'p', text: "He put the Accord at the same curb, two doors down, with the sun still well up over the west end of Sixteenth Street. The driveway had nothing in it. One bay door stood open a yard for the air, and under it he could see a car on jack stands beneath a gray cover, with no wheels on it. Whatever number it wore was under the cover." },
    { t: 'p', text: "Across the back yard, on the porch of a white house the size of a stamp, a light was already on in broad daylight. Somebody small sat under it in a glider, not gliding. He did not wave. He had been told what waving cost." },
    { t: 'p', text: "He went up the outside stair. The door at the top was open on the screen, and through the screen came the hum of a box fan and one voice, low and level, that he took at first for a radio." },
    { t: 'p', text: "Piper was cross-legged on the floor at the foot of the bed with her back to him, a yard from a television with a tape slot under the screen. She was wearing cutoffs and a blue oxford shirt with the sleeves rolled to the elbow. It was his. He had last seen it wet, in April. She did not turn round. She put one finger up over her shoulder." },
    { t: 'p', text: "“Bed. Don’t talk. I’m working.”" },
    { t: 'p', text: "He sat on the end of the bed. On the screen, in the washed-out color of something taped off the air a long time ago, a field of cars came round behind a pace car with the sound off. They were low and wide, with numbers on them as big as doors. There was no year in the corner of the picture and she did not offer one. She ran the tape back with a thumb, a whine and a clunk, and let it go again." },
    { t: 'p', text: "Then she called it. It was not the voice from the fence, or the one from Sunday. It was half the volume and all of the speed, and there was not a joke anywhere in it." },
    { t: 'p', text: "“Green flag. The back half’s still in four when they get it. Blue car has the jump, he’s clear into one. White car second. Orange car third and he’s gone high, he likes it up there, he’s going to try the outside. He’s by the white car off of two. Down the back he’s got a nose on the leader. Even into three. Blue car holds the bottom. Holds it. Off of four they’re side by side to the stripe, and that’s one lap, and nobody’s lifted.” She took a breath where there was room for one. “Lap two. Same two cars, same two lanes. Orange car carries it all the way round the outside of one, and he clears him off of two. He leads. That took him a lap and a quarter, and he never once looked at the brake.”" },
    { t: 'p', text: "She stopped the tape. The picture shivered and held on the orange car." },
    { t: 'p', text: "She sat looking at it. He could see a quarter of her face. For about four seconds there was nothing in it he had ever been shown: no grin, no audience. She looked like her father’s daughter with a part in her hand that had not come out to tolerance." },
    { t: 'p', text: "“I was early on the pass,” she said. “Half a second. I said he was clear before he was clear. You can’t be ahead of it. They haven’t seen it yet.” She ran the tape back. “I do this every night. Forty minutes. You’re just here for it.”" },
    { t: 'p', text: "“It sounded right to me.”" },
    { t: 'p', text: "“It sounds right to everybody. That’s the trouble with everybody.” Then she spun round on the seat of her cutoffs, and there she was again, lit up, with the red Folgers can off the nightstand held out to him in both hands. The tape across it still said *PIT.* It weighed nothing. “Okay. *Now* you’re in it. I told you to bring your voice. That’s a microphone.”" },
    { t: 'p', text: "“It was full, last time.”" },
    { t: 'p', text: "“The contents have been relocated to the drawer for the length of the broadcast. Focus. I do the play-by-play, I say what happened. You’re the color man. You say *why,* and you say it like you used to drive. Did you used to drive?”" },
    { t: 'p', text: "“A ninety-nine Accord.”" },
    { t: 'p', text: "“*Perfect.* That’s every color man who ever lived.” She hit the button. The field came round again. “Orange car to the outside—and for more on that, we go upstairs.”" },
    { t: 'choice', id: 's5e03m10_color', style: 'dialogue', prompt: "*She pointed at the coffee can. The orange car was going by the white one.*", options: [
      { tag: 'Straight', text: "Play it straight. Say what the orange car is actually doing.",
        fx: { stat: { 'piper.spark': 1, 'piper.closer': 1 }, flag: { s5e3Color: 'straight', s5PiperNight2: true }, log: "Tue Jun 8, Speedway. Piper let me watch her practice, then made me the color man. I played it straight." },
        blocks: [
          { t: 'p', text: "He held the can up under his chin. “He’s using more road than anybody else out there. He turns in later than the blue car every time, and he’s on the gas sooner coming out. That’s why it works up high.”" },
          { t: 'p', text: "The tape ran on by itself. Piper was staring at him." },
          { t: 'p', text: "“That’s what he’s doing. That is *exactly*— who told you that?”" },
          { t: 'p', text: "“You ran it three times. I watched.”" },
          { t: 'p', text: "“You’re not supposed to be *right,* Lambda. You’re supposed to say he wants it more. Now I’ve got a color man with *information.* I’ll never work again.”" }
        ] },
      { tag: 'Joke', text: "Be terrible, on purpose, in a deep voice.",
        fx: { stat: { 'piper.spark': 1, 'piper.closer': 1 }, flag: { s5e3Color: 'terrible', s5PiperNight2: true }, log: "Tue Jun 8, Speedway. Piper let me watch her practice, then made me the color man. I was terrible on purpose." },
        blocks: [
          { t: 'p', text: "He held the can up under his chin and dropped his voice a full floor. “Well, Piper, I’ve said it for years. In this sport, the car that gets there first is very often the winner.”" },
          { t: 'p', text: "She fell over sideways on the carpet." },
          { t: 'p', text: "“And you can’t teach that,” he said into the can. “You’re born with a car or you aren’t.”" },
          { t: 'p', text: "“That’s the *job!*” She was flat on her back with her knees up, pointing at the ceiling. “That is the whole entire job! There are men with *boats* off that sentence! Say he wants it more. Say it. Say he’s a *racer.*”" },
          { t: 'p', text: "“He’s a racer, Piper.”" },
          { t: 'p', text: "“I’m going to be sick. Never stop.”" }
        ] },
      { tag: 'Listen', text: "Hold the can and say nothing. Let her call it.",
        fx: { stat: { 'piper.spark': 1, 'piper.closer': 1 }, flag: { s5e3Color: 'quiet', s5PiperNight2: true }, log: "Tue Jun 8, Speedway. Piper let me watch her practice, then made me the color man. I held the microphone and let her call it." },
        blocks: [
          { t: 'p', text: "He held the can up under his chin and looked at the screen, and did not say anything. The orange car went round the outside. He wanted to hear her do it once more, the low way, and he waited for it." },
          { t: 'p', text: "The tape ran. The fan turned its head." },
          { t: 'p', text: "“Dead air, Lambda,” Piper said, not looking away from the picture. “That’s a firing.”" },
          { t: 'p', text: "“I was listening.”" },
          { t: 'p', text: "“Nobody gets paid to listen. I mean, nobody gets paid, at present, but in *principle.*” She looked round at him then, and whatever she saw on his face, she took the can out of his hand quite gently. “Okay. You’re a crowd. I can use a crowd.”" }
        ] }
    ] },
    { t: 'p', text: "She got up off the floor with the can and set it on top of the television, and left the tape running with nobody calling it." },
    { t: 'p', text: "“And we’ll be right back,” she said, and climbed into his lap." },
    { t: 'p', text: "She kissed like she talked. She was quick and all over the road, with her fingers already at his belt. She tasted of cereal. He got his hands up under the oxford and found nothing under it but her, the narrow warm back, the ribs; her shoulders had peeled since May and were new and pink and no longer closed. He undid the buttons from the bottom." },
    { t: 'p', text: "“That’s my shirt.”" },
    { t: 'p', text: "“That’s been ruled on. It’s the top of my stack.” She shrugged out of it and sat astride him bare to the waist, small-breasted and freckled across the breastbone, and pulled his T-shirt up over his head and threw it at the lanyards. They rattled on their nails. “Here’s the format. Tonight’s not a qualifying run. Tonight’s the race. Two hundred laps, flag to flag, and I’m calling every one. I’ve been in training.”" },
    { t: 'p', text: "“Two hundred.”" },
    { t: 'p', text: "“Your job is to try and get me off the air. You won’t. But it’s nice to have goals.”" },
    { t: 'p', text: "He stood up with her and put her down on her back across the bed and took the cutoffs off her by the hems, and what was under them. She lay with her arms flung up and one foot planted on his chest and watched him get out of his jeans. Then she rolled, got the nightstand drawer open, and came back with the foil in her teeth. She put the condom on him herself, kneeling up, with her tongue in the chip of her tooth and one small hand going slowly down the length of his cock afterward to check her work. She did that part twice." },
    { t: 'p', text: "“Roll it,” Piper said, lying back and opening her knees, and pulled him down by the back of the neck." },
    { t: 'p', text: "She was wet and narrow and very warm, and she took him in a little at a time with her heels in the backs of his thighs and her eyes wide open, pleased. When he was all the way in she let her breath go and began to broadcast." },
    { t: 'p', text: "“Green, green, green. And we are racing in Speedway. Leader gets away clean. Lap one. Lap two. Leader is in no hurry at *all,* folks, the leader thinks this is a Sunday drive—” He moved in her, long and slow, and her voice rode it without a seam. “—lap five, and that’s a nice rhythm, that is a *sustainable* pace, your caller could do this all night. Six. Seven.”" },
    { t: 'p', text: "He hooked her knee over his arm and went deeper." },
    { t: 'p', text: "“*Eight*—that’s a new line. He’s found a different line through there, I don’t—nine—I don’t hate it. Ten. She’s fine. Your caller’s fine. Eleven.”" },
    { t: 'p', text: "She was grinning up at him, flushed to the throat, proud of every number. The lanyards had started to tick where the headboard touched the wall. He kissed her in the middle of twelve and she said thirteen into his mouth." },
    { t: 'p', text: "“Fourteen. And the leader—”" },
    { t: 'p', text: "She stopped." },
    { t: 'p', text: "Nothing had broken it. He had not done anything new. She was looking up at him from the pillow with her mouth a little open and the next word not in it, and her hand had come up and was lying against the side of his face. There was no bit on her anywhere. He looked back at her. The fan turned its head once across them, and went away, and started back." },
    { t: 'p', text: "“Sorry, folks,” Piper said, a shade too loud. “We lost the picture there for a second. It’s back. That was fifteen. Sixteen.”" },
    { t: 'p', text: "He let it be sixteen. He went on, and bent and put his mouth on her breast, his tongue across the nipple, and felt her whole body pull up tight round him." },
    { t: 'p', text: "“Seventeen—*caution.* Caution’s out.”" },
    { t: 'p', text: "He stopped dead. “What for?”" },
    { t: 'p', text: "“Nothing! It’s not a real one. I wanted to see if you’d lift.” She was shaking with it under him, he could feel her laughing all the way down where he was inside her. “You lifted *so fast.* You’re a very safe driver.”" },
    { t: 'p', text: "“That’s cheating.”" },
    { t: 'p', text: "“It’s *strategy.* I needed a breath. Green, green—”" },
    { t: 'p', text: "He pulled out of her and turned her over. She went with a shriek, laughing into the mattress, “That’s an unscheduled stop, that is an *unscheduled*—” He put a pillow under her hips and knelt between her legs and went back into her from behind, slowly, to the hilt. The word turned into a long vowel. He lay down along her back with his weight on one forearm and got his other hand under her, and found her clit with two fingers, slick, and began to move." },
    { t: 'p', text: "“Eighteen,” she said, into the sheet. It had lost its consonants. “Nineteen. Leader’s—leader has found something. Twenty.”" },
    { t: 'p', text: "He kept it exactly there. He did not go faster. He drove into her deep on each stroke and held his fingers to the same small circle, and put his mouth against the back of her neck below the white-blond hair, and listened. The numbers kept coming, and there was less and less round them. Twenty-four. Twenty-five. Her hand shot out and took a fistful of the checkered curtain. Twenty-eight came out as a breath with a number’s shape. Then there was “Lam—” and half of thirty, and after that there was nothing." },
    { t: 'p', text: "The booth went dark. She came without one word, her back arched up into his chest and every part of her clenched, shaking in long hard waves round his cock with her face turned sideways on the sheet and her mouth open. The curtain rings rattled along the rod. He stayed with her through all of it. When she went loose under him he let go, and came hard, deep in her, with his forehead between her shoulder blades and a noise in his throat he did not try to keep down." },
    { t: 'p', text: "They lay there. The lanyards settled a few at a time." },
    { t: 'p', text: "“Thirty-one,” said Piper, into the mattress." },
    { t: 'p', text: "“What?”" },
    { t: 'p', text: "“It was lap thirty-one. For the record. I knew the number the whole time, I just couldn’t get it up to the microphone.” She turned her face out of the sheet. She was scarlet and wrecked and beaming. “Thirty-one out of two hundred. That’s a *did not finish.* I’ll want to see the tape.”" },
    { t: 'p', text: "“There’s no tape.”" },
    { t: 'p', text: "“Thank *God.*”" },
    { t: 'card', kind: 'time', text: "10:05 PM" },
    { t: 'p', text: "They ended up on the floor, because the fan was on the floor. They sat against the side of the bed with their legs out, she in the oxford again and he in his jeans, and a box of Cap’n Crunch stood open between them, which was dinner. The restrictor plate hung on its nail over their heads. The tape had run out long ago to a blue screen, and neither of them had got up to stop it." },
    { t: 'p', text: "“I’m out of state Thursday,” Wes said. “Through Sunday.”" },
    { t: 'p', text: "“Tower.” She said it with her hand in the box. It meant understood, and nothing else was coming behind it. She did not ask which state. She picked out three yellow squares and ate them one at a time. “Four’s still on the books, though. You know what Doug says.”" },
    { t: 'p', text: "“I know what Doug says.”" },
    { t: 'p', text: "“Good. And Doug’s going to send you the weekend. There’s always something running somewhere. You don’t have to answer till you’re back over the line.” She shook the box to bring up the good ones. “Then it’s the Saturday after next. Nana Lou’s porch. Real chairs. I owe you a story.”" },
    { t: 'p', text: "“The June one.”" },
    { t: 'p', text: "“It’ll be more June by then.” That was all she said about it. She threw a square at his head and he caught it, which annoyed her." },
    { t: 'set', fx: { flag: { s5DougWeekend: true } } },
    { t: 'p', text: "Then she crawled to the television and ran the tape back to the green flag, and came and lay with her head on his stomach and the coffee can held up over her at arm’s length, and made him do the color for eleven laps while she called them. She did it the low way, the working way, and did not seem to notice that she had. He got better. She told him so, and docked him for it." },
    { t: 'p', text: "At eleven he went out by the door and down the outside stair. The driveway was still empty. Across the yard the porch light was on and the glider was not occupied. Sixteenth Street had gone quiet enough to hear a train." },
    { t: 'p', text: "He would text Hannah in the morning, from the site, before seven." }
  ],
  next: 'counted'
});
