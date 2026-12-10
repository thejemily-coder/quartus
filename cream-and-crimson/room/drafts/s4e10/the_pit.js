// S4E10 the_pit — "Seventy-One" — the men's race, to the red flag. The grass lot (Zeta's tailgate tent, fiction); Bill Armstrong
// Stadium, Lambda Nu's pit. Sat Apr 24, ~12:50–3:45 PM. Wes, Sully, the riders, Tack, Teo; Reid, Strickland, Jimmy at the tent.
// 5:15 AM *71.*; Wes adds *today.* (never before). The tent with the chandelier (seen). Reid, verbatim: "The fountain *and* Brown
// County, Brother K? Save some for the rest of us." m11 s4e10m11_reid (laugh | easy). "Care's inside with the roommate… I've got my
// folks till four." Strickland (staged): "Wes. Education building, Monday. I heard you were *audible.*"; looks at the right hand;
// Jimmy looks at the grass; the watch stays on. The pit: Tack runs it; Teo's clipboard; Sully the catcher ("It's a horse.");
// the offering, all day, none of it dramatic ("I've got a job."); Wes hands the flask on; "It's not the wanting. It's that it's
// *free.*" The door shift texts on the half hour. Rain from ~lap 80; red flag lap 104, Cutters in front (verified). Tack: "Sully
// stays with me." Sully: "Seventy-one, Carmel. It's raining on seventy-one." (Sully's name for Wes is "Carmel"; beat had "Kincaid".)
// NEVER: a crash; an injury; Sully drinking, holding a drink, or wanting more than he says; Lambda Nu's position; Caroline; the
// joke answered with a number; Strickland baited further; the hearing named by Reid. Flags: reidSuccession, strickTent, sullyPit,
// s4e10Reid. Stats: sully.bond +1.
PART('the_pit', {
  title: "Seventy-One",
  location: "The grass lot · Bill Armstrong Stadium, Lambda Nu’s pit",
  time: 'Sat Apr 24, 2010 · 12:50 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "FRIDAY · 10:15 PM · JORDAN AVENUE" },
    { t: 'p', text: "Friday night Jordan was one long lawn. The women had raced, and every house with a team in it was toasting its team, and every house without one was toasting somebody else’s. Somebody near Seventh had built a podium out of three milk crates and was letting anyone stand on it who could name a rider from any year but this one. Nobody could. They stood on it anyway, and were cheered." },
    { t: 'p', text: "Caroline was at the dinner. Ruth Ann had come to the porch at ten all the same, by herself, as though it were on a schedule, and said she had been told this was the last night before the dangerous one and would like to see it. So he walked her down Jordan and back. She watched the milk crates with deep suspicion. When a girl in a race T-shirt hugged her by mistake she stood quite still and let it happen, and then said “Congratulations” correctly to the girl’s back." },
    { t: 'p', text: "“You’re a natural,” he said." },
    { t: 'p', text: "“I am a guest. Guests are hugged.” She walked a little way with her hands folded. “You watched the fence a long time today. At the end.”" },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "“I did not ask why. I am not asking now.” She looked straight ahead. “I wanted you to know that I saw, and did not ask.”" },
    { t: 'p', text: "He left her at the side door of Read at eleven. “Good night, Wesley,” she said, and went up, and he walked home along the lawns without thinking about it once." },
    { t: 'p', text: "The call came a little before midnight, from a corridor in a restaurant, with plates going by behind her. Reid’s father had ordered for the table and been wrong about the fish. She had heard that Teter won, she said, which he knew she had seen. She was tired and did not pretend otherwise. Before she rang off she said, “Tomorrow, Kincaid,” as though it were an appointment, and he said tomorrow back." },
    { t: 'card', kind: 'time', text: "SATURDAY · 5:16 AM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "71.", time: 'Sat 5:15 AM' },
      { from: 'wes', text: "71. today.", time: 'Sat 5:16 AM' }
    ] },
    { t: 'p', text: "He had sent it back inside the minute, from under the blanket, and then lain there looking at what he had typed. He had added words to the number before: proud, once; *I can see you,* a week ago Friday. He had not decided to now. His thumb had simply gone on after the period, because today was the day it would cost something, and Sully would know that, and would know that Wes knew." },
    { t: 'p', text: "Sully did not answer it. On a day like this one he would not." },
    { t: 'card', kind: 'time', text: "12:50 PM · THE LOT" },
    { t: 'p', text: "The air was gray and warm and heavy, like a towel just out of the washer. It had been the warmest April anybody could remember and the sky had decided to make a point about it. The grass lot west of the stadium was a city of tailgates: pickups with their gates down, grills, flags, a couch somebody had carried from a house on Tenth Street, a kiddie pool full of ice and cans with a boy lying in it fully clothed. Everybody was already loud. It was not one o’clock." },
    { t: 'p', text: "Zeta’s tent was in the middle of it, because of course it was. It was white and enormous, a wedding tent with the sides rolled up, and it took up the space of three trucks. There were round tables inside with cloths on them. There was a bar with a man behind it in a vest. And from the peak of the tent, on a chain, run off a generator that was hammering away behind a hedge, there hung a chandelier." },
    { t: 'p', text: "It was real. It had crystals. It swung a little when the wind moved the canvas, and threw small pieces of light over a hundred people in pastels drinking out of real glasses in a field." },
    { t: 'p', text: "He had to pass it to get to the gate." },
    { t: 'p', text: "Reid saw him from thirty feet and came out onto the grass to meet him with a drink in each hand, one of them plainly for somebody else. He was in a pink polo with the collar up and sunglasses on a cord, and he was happy. He looked like a man on the last good weekend of something. His house had a hearing on Tuesday, in a room with a dean in it, and nobody at this tent was going to say the word all day." },
    { t: 'p', text: "“Brother K!” He held both glasses wide, as if for a hug he could not give. Then he grinned, and lowered his voice exactly as far as he always lowered it, which was not far." },
    { t: 'p', text: "“The fountain *and* Brown County, Brother K? Save some for the rest of us.”" },
    { t: 'set', fx: { flag: { reidSuccession: true } } },
    { t: 'choice', id: 's4e10m11_reid', style: 'dialogue', prompt: "*Reid, a drink in each hand, delighted with you.*", options: [
      { tag: 'Laugh', text: "Laugh.",
        fx: { flag: { s4e10Reid: 'laugh' }, log: "Sat Apr 24, the lot. Reid made a joke about the fountain and Brown County. I laughed." },
        blocks: [
          { t: 'p', text: "He laughed. It came out easily and it sounded like his own laugh, which was the worst thing about it. Reid laughed with him, pleased, the way a man is pleased when a joke lands with the person it was about." },
          { t: 'p', text: "“*There* he is,” Reid said." }
        ] },
      { tag: 'Easy', text: "“Easy.”",
        fx: { flag: { s4e10Reid: 'easy' }, log: "Sat Apr 24, the lot. Reid made a joke about the fountain and Brown County. I said, \"Easy.\"" },
        blocks: [
          { t: 'p', text: "“Easy,” Wes said." },
          { t: 'p', text: "Reid laughed harder at that than at his own joke. He shifted one glass to the other hand and clapped Wes on the shoulder, twice. “*There* he is. Easy, he says. Look at him.”" }
        ] }
    ] },
    { t: 'p', text: "He was kind about it. He was proud of him, in the way he had been proud of him since the elevator at the Columbia Club, when he had told him to run for something. He had no idea at all. He thought Wes had had a good spring." },
    { t: 'p', text: "“Care’s inside with the roommate,” Reid said, and tipped his head at the stadium. “Go say hi after. I’ve got my folks till four.” Under the chandelier, a tall man in a navy blazer was telling a story to a table, and a woman in pearls was laughing at it before the end. “Dad brought his own gin. Don’t ask.”" },
    { t: 'p', text: "“I won’t.”" },
    { t: 'p', text: "“Go win something, Brother K.”" },
    { t: 'p', text: "He went. To get to the gate he had to go along the back of the tent, past the bar and the generator, and at the back of the tent, out of the light, stood Garrett Strickland." },
    { t: 'p', text: "He was in a navy quarter-zip with the little enamel flag on it, though the air was like soup. He had a glass he was not drinking from. Beside him stood a man of about fifty in a blazer, who had no glass at all and was looking at the crowd the way a man looks at a room he is going to be asked to describe later. Jimmy Calloway was at Strickland’s elbow with his cardigan over his arm." },
    { t: 'p', text: "Strickland did not come over. He did not need to. He waited until Wes was level with him and said it pleasantly, at an ordinary volume, as a man mentions the score of a game." },
    { t: 'p', text: "“Wes. Education building, Monday.” A small smile. “I heard you were *audible.*”" },
    { t: 'p', text: "Then he looked down at Wes’s right hand." },
    { t: 'p', text: "He looked at it for about a second, and then back up at Wes’s face, as at a thing confirmed. The man in the blazer did not look at anything. Jimmy Calloway looked at the grass." },
    { t: 'p', text: "Wes kept walking. His right hand was at his side and his left wrist was under it, and the watch was on, and it stayed on. He did not turn round. He could feel Strickland not watching him go." },
    { t: 'set', fx: { flag: { strickTent: true } } },
    { t: 'card', kind: 'time', text: "2:00 PM · THE PIT" },
    { t: 'p', text: "The men went off at two." },
    { t: 'p', text: "Lambda Nu’s pit was a rectangle of chalk on the cinders near the far end of the front stretch, with a hand-painted banner zip-tied to the wall behind it that said ΦΛΝ and, underneath, in smaller letters someone had added at two in the morning, *WE WON ONCE.* Tack ran it. He stood at the back of it in the blue Kentucky cap, worn backward, which meant business, with a stopwatch on a cord and his arms folded. He did not raise his voice once all afternoon. He did not have to. Teo stood beside him with a clipboard he was too frightened to write on, holding a pencil over it like a man waiting to sign for a package that might be a bomb." },
    { t: 'p', text: "Dobrowski took the first stint. They started at the back of the grid, where they had qualified, and when the pack was let go after the pace lap, the sound came down the stretch and hit the wall like weather." },
    { t: 'p', text: "Sully was at the exchange line." },
    { t: 'p', text: "He had a house jersey on that was two sizes too big for him and hung to his thighs, and cycling gloves, and the brace on his left knee under his shorts. He stood with his knees bent and his weight forward and his eyes on the turn. When their rider came in, he came off the bike at speed, and Sully’s job was to catch him: an arm across the chest and a hand on the saddle, so that the man stopped and the bike did not, and the next rider, already running beside it, could take the bars and go. It looked like a car crash every time. It took about a second and a half." },
    { t: 'p', text: "He was extremely good at it." },
    { t: 'p', text: "The first time Dobrowski came in, Sully took all two hundred pounds of him and the bike without moving his back foot, and Altman was gone before Dobrowski had finished swearing. Tack clicked the stopwatch and said, “Huh.” From Tack that was a medal." },
    { t: 'p', text: "“It’s a horse,” Sully said, to Wes, in the next lull, flexing his fingers in the gloves. “The bike. You just don’t let it know you’re scared.”" },
    { t: 'p', text: "“Are you scared?”" },
    { t: 'p', text: "“Not of the bike.”" },
    { t: 'p', text: "Wes was not on the crew. He was the risk manager, which on race day meant he stood at the back of the pit with his phone in his fist and was the person somebody would find if something went wrong. On the half hour it buzzed. The house was holding a party he was not at, on a porch he was not standing on, under a plan with his handwriting at the back of it." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'DELL', items: [
      { from: 'dell', text: "list holding. water out.", time: 'Sat 2:30 PM' },
      { from: 'dell', text: "list holding. water refilled. herman is fine", time: 'Sat 3:00 PM' }
    ] },
    { t: 'p', text: "The binder was working. He had not been sure it would. He put the phone away and felt, for the first time all week, that he had done one thing right on purpose." },
    { t: 'p', text: "The offering started before the first exchange and it went on all day, and none of it was dramatic." },
    { t: 'p', text: "An alumnus in a visor, class of something, came down the front of the stands to the wall with a cooler on a strap and wanted the pit crew to have a cold one each for luck, the way they had in his day. Sully looked at the cooler and then back at the turn. “I’ve got a job,” he said. The alumnus said good man and gave one to Teo, who held it as if it might go off." },
    { t: 'p', text: "Twenty minutes later a flask came along the top of the wall from a pit two down, hand to hand, the way things travel at a ballgame. It got to Sully’s shoulder. “I’ve got a job,” he said, without turning round. Wes reached over and took the flask and handed it on to the next pit without a word and without looking at it. That was the whole of his help, and it was the right size." },
    { t: 'p', text: "A girl from somewhere, in a sorority shirt from a school in Ohio, leaned over the rail behind them with a red cup and smiled at Sully as if she had been looking for him in particular. “You look like you need this.”" },
    { t: 'p', text: "“I’ve got a job,” Sully said. He smiled back, which was the hard part." },
    { t: 'p', text: "Somewhere around lap sixty, in a long stint with nothing coming in, he said it without looking away from the track." },
    { t: 'p', text: "“It’s not the wanting.” He shook out his hands. “I been wanting since February. I know what wanting is. I can hold that.” Down the stretch the pack went through like a train. “It’s that it’s *free.* Everything’s free today. Everybody’s got their hand out and there’s something in it.”" },
    { t: 'p', text: "Wes waited." },
    { t: 'p', text: "“That’s all,” Sully said. “I wanted it said to somebody.”" },
    { t: 'p', text: "Then Faircloth was coming in hot, too hot, and Teo said *oh no* very quietly, and there was a bicycle in the air. Sully had it. He had Faircloth by the jersey and a hand on the saddle, and he turned the bike half round on his planted foot and gave it to the line the right way up, and Raman was gone on it before anybody had finished breathing in." },
    { t: 'p', text: "Tack clicked the watch. “Huh,” he said, again." },
    { t: 'set', fx: { flag: { sullyPit: true } } },
    { t: 'if', cond: "(s['sully.bond'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'sully.bond': 1 } } } ] },
    { t: 'card', kind: 'time', text: "3:30 PM · LAP 90" },
    { t: 'p', text: "The rain started as a hiss on the cinders, a little past lap ninety. It came in big warm drops a foot apart, and people in the stands put programs on their heads and cheered it, as if it were part of the show." },
    { t: 'p', text: "By a hundred it was coming sideways." },
    { t: 'p', text: "It came out of the southwest in sheets and the track went dark and then shone. The riders went by black to the waist, spraying a rooster tail of cinder mud off the back wheel, faces striped with it. In the turns they slowed and went wide and the whole pack strung out. Lambda Nu was where it had started, near the back, and upright, which was what Lincoln had modeled on Tuesday and declined to elaborate on. The banner behind the pit came loose at one corner and slapped the wall. Teo’s clipboard was paper soup." },
    { t: 'p', text: "On lap 101 the yellow came out. Three laps later, on 104, the red flag came out." },
    { t: 'p', text: "The Cutters were in front. A man on the PA said so, and said the race was stopped, and the riders coasted round and down into their pits, and that was it: the whole field froze where it was, in the order it was in, and thirty-three pits broke for cover at once. People ran for the stands with jackets over their heads. Somebody’s banner went by on the wind." },
    { t: 'p', text: "Tack did not run. He turned his cap round the right way, which meant the business was over for now, and looked at the sky as at a man who had been rude to him." },
    { t: 'p', text: "“Go on,” he said to Wes. “We ain’t racin’ for an hour. Sully stays with me.”" },
    { t: 'p', text: "Sully was soaked through. The jersey was stuck to him and the water was running off the end of his nose, and his arms were shaking from forty catches, and he was grinning like a kid at the end of a pool day. He had not had anything in his hands all afternoon but other people’s bicycles." },
    { t: 'p', text: "“Seventy-one, Carmel,” he said. He held his hands out, palms up, into it. “It’s raining on seventy-one.”" },
    { t: 'p', text: "Wes put a hand on the back of his wet neck, once, and let go." },
    { t: 'p', text: "Then he ran for the stands." }
  ],
  next: 'under_the_stands'
});
