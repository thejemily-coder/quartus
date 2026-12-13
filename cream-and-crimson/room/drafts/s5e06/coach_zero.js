// S5E06 coach_zero — cap 1,500. Group D. Sat Jul 31, 2010. The Noblesville clinic site, 9:10 AM (the half Saturday, making up Fri Jul 23);
//   a park court on Indianapolis's east side, 1:30 – 3:40 PM (no park name on the page: U).
// Ruling 9 (fixed wording; NEW, not any earlier Hannah text): Wes 9:10 AM "speedway, friday. five. a quiet one. monday, with the paperwork."
//   / Hannah 9:31 AM "paperwork accepted. 9:40. monday." Piper night 5 began ~10:15 PM Fri; this text is ~11 h after. Hannah opens on it (the_map).
// Isaiah: Banneker (Bloomington) ended Fri Jul 30; he is home in Warren Township. "COACH ZERO" is the Banneker kid's coinage (Wes already
//   knew the name and the cellist from S5E05; he told Caroline). The boy (9; unnamed) spends weekends with his grandmother on the east side.
// Callbacks used (CALLBACK PLAN rows only): "I sit first now." (as "Sit first."), "Give him the fact." (as "You gave me the fact."),
//   "Don't narrate." (not said; Wes doesn't); "an Incomplete" NOT restated (the look carries it); Hannah's morning-text form ends *monday.*
// m3 s5e06m3_ball (sit | run | feed) -> s5e6Ball. c4 s5e06c4_isaiah (group | list | fact) -> s5e6Isaiah. isaiah.bond +1 fixed (cap 25).
// No PROVISIONAL E5 dependency in this scene.
// NEVER: the diagnosis explained or named; anyone fainting; Isaiah asking who; a name for the park; Caroline's name from Isaiah.
PART('coach_zero', {
  title: "Coach Zero",
  location: "Noblesville · the site; Indianapolis · an east-side court",
  time: 'Sat Jul 31, 2010 · 9:10 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The half Saturday was Walt’s price for last Friday, and Walt collected it the way he collected everything, without remarking on it. Six men, one pour of curb, the site quiet enough to hear a mourning dove on the trailer roof. At the nine o’clock water Wes sat on the tailgate with the cooler between his boots and took out the phone." },
    { t: 'p', text: "Eleven hours since the outside stair. The rule was three days and in person, and he meant to come in early on both." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'wes', text: "speedway, friday. five. a quiet one. monday, with the paperwork.", time: 'Sat 9:10 AM' }
    ] },
    { t: 'p', text: "He put it back in his pocket and finished the water and went back to the forms. At 9:31 it buzzed against his leg, and he did not look until the next break, because he knew what it would say, roughly, and he wanted to have earned it." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "paperwork accepted. 9:40. monday.", time: 'Sat 9:31 AM' }
    ] },
    { t: 'card', kind: 'time', text: "1:30 PM · THE EAST SIDE" },
    { t: 'p', text: "Two full courts behind a chain-link fence, chain nets that rang when the ball went through clean, a cottonwood at the south end throwing the only shade for a quarter mile, and fourteen men waiting on it. The asphalt had been patched so many times it was mostly patch. Winner stays. Losers walk to the fence and say who’s got next, and somebody always does." },
    { t: 'p', text: "It was ninety-three on the bank sign out on Washington Street, and the court gave back another ten off the asphalt. There was a spigot on the fence post that everybody drank from. It ran hot for the first ten seconds and then tasted like a penny, and men stood in line for it without a word, the way they stood in line at the fence." },
    { t: 'p', text: "Isaiah had next, and then he had the court for forty minutes." },
    { t: 'p', text: "He did it quietly. That was the thing Wes noticed, standing at the top of the key where he had been told to stand and set screens like a catcher blocking the plate. Isaiah Booker was the best player on that asphalt by a distance that would have embarrassed everybody on it, and he spent the whole game hiding it. He passed up the open look. He gave the ball to a man in a Pacers jersey with a bad hitch in his shot until the man made one, and then he gave it to him again. Once a game, when it was close and somebody on the other side had started to talk, he took one step back from eighteen feet and let it go, and the chain said so, and the talking stopped." },
    { t: 'p', text: "After the third win a man with a knee brace and a whistle he never blew, who seemed to run the court by seniority, stopped Isaiah at the fence with two fingers on his chest. “You play somewhere?”" },
    { t: 'p', text: "“Church league,” said Isaiah." },
    { t: 'p', text: "The man looked at him a long time, and then at Wes, who had been a catcher for eleven years and kept his face like one. “Church league,” the man said. “Which church.”" },
    { t: 'p', text: "“The one that wins,” said Isaiah, and the man laughed and let him by, and told the next five to guard the quiet one, and they did not, and it did not matter." },
    { t: 'p', text: "Between games, he sat. First." },
    { t: 'p', text: "Before he had a drink, before anybody had picked sides for the next one, he walked to the bench under the cottonwood and sat down on it, feet flat, forearms on his knees. Beside him on the slats was a big plastic bottle with a strip of masking tape down the side, marked off in ballpoint with times: 1:30, 2:00, 2:30, 3:00, like a chart somebody had to hand in. A sleeve of saltines. He drank to the line. He ate four crackers. He looked at the game." },
    { t: 'p', text: "Nobody said a word about it. A man about Reggie Booker’s age, gray in his beard, in church socks and slides, glanced at the bottle on his way by and nodded once at it, the way a man nods at a seat belt somebody else’s kid has put on without being told." },
    { t: 'p', text: "The card was on the bench too, which was the other thing nobody mentioned. It was the size of a pizza box, poster board folded down the middle, and on the front in seven colors of marker, with the Z backward, it said ***COACH ZERO.*** Inside there were forty signatures, give or take, some in cursive, some in capitals, one entirely in stars." },
    { t: 'p', text: "Wes read some of them, because Isaiah let him. *THANK YOU FOR THE FRACTIONS.* *YOU ARE NOT A ZERO YOU ARE A COACH.* *MR. BOOKER YOU ARE TOO TALL.* Someone had drawn a basketball going through a hoop with motion lines, and someone else, later, had added a second ball, going in the other direction, at speed." },
    { t: 'p', text: "“Banneker’s last day was yesterday,” Isaiah said, before Wes could ask. “I left it on the radiator in the gym.”" },
    { t: 'p', text: "“You left it.”" },
    { t: 'p', text: "“I set it down. There’s a difference.” He tipped his head toward the side basket. “He brought it back.”" },
    { t: 'p', text: "At the side basket, by himself, a nine-year-old in high-tops two sizes too big was rebounding for whoever would let him, which right now was nobody, and doing it anyway. On a folding chair by the fence sat a woman in a sun visor with a cooler of her own and a paperback, not reading it. His grandmother lived four blocks from this court. The boy had established that on Wednesday by asking Mr. Booker eleven questions in a row, and he had established the rest by Thursday." },
    { t: 'p', text: "“He drove up with his grandmother last night with that card on his lap. She said he wouldn’t sleep till it was delivered.” Isaiah ate a cracker. “Simone’s cellist found the mute Thursday. The night before I came home. That’s God’s sense of humor, right there. Simone’s back the fifteenth.”" },
    { t: 'p', text: "Somebody hollered for the next five. Isaiah looked at the tape on the bottle, and at the time, and did not get up." },
    { t: 'choice', id: 's5e06m3_ball', style: 'action', prompt: "*Next game. Isaiah sits this one.*", options: [
      { tag: 'Sit', text: "Sit with him.",
        fx: { flag: { s5e6Ball: 'sit' }, log: "Sat Jul 31, the east side. Isaiah sat a game out. I sat it out with him." },
        blocks: [
          { t: 'p', text: "Wes sat down on the other end of the bench, and the five went on without either of them. Isaiah did not look over. After a while he held the saltines out sideways, and Wes took one, and they watched the man in the Pacers jersey miss with his hitch and get the ball back anyway, from somebody who had learned it in the last hour." },
          { t: 'p', text: "“Two men on a bench,” Isaiah said. “They’re gonna think we’re old.”" }
        ] },
      { tag: 'Run', text: "Take his spot.",
        fx: { flag: { s5e6Ball: 'run' }, log: "Sat Jul 31, the east side. Isaiah sat a game out. I took his spot and got scored on." },
        blocks: [
          { t: 'p', text: "Wes took his spot. A sixteen-year-old with a headband and no visible bones scored on him three times in four trips, once going left, once going right, and once going through him as though he were a rumor. From the bench, between crackers, Isaiah said one word every time it happened, and the word was “Feet.”" },
          { t: 'p', text: "They lost by four. Wes walked to the fence. “Feet,” Isaiah said, kindly, a last time." }
        ] },
      { tag: 'Feed', text: "Go rebound for the kid.",
        fx: { flag: { s5e6Ball: 'feed' }, log: "Sat Jul 31, the east side. Isaiah sat a game out. I went and rebounded for the kid from Banneker." },
        blocks: [
          { t: 'p', text: "Wes went to the side basket and stood under it. The boy looked at him with deep suspicion and then shot, an underhanded heave that came off the front of the rim, and Wes caught it and gave it back to him chest-high, the way you give a ball back to a pitcher. The boy shot again. Wes gave it back again." },
          { t: 'p', text: "After the ninth one the boy said, without looking at him, “Coach Zero says follow your shot.” He did not follow his shot. Wes followed it for him. That seemed to be the arrangement, and nobody at the side basket objected." }
        ] }
    ] },
    { t: 'if', cond: "(s['isaiah.bond'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'isaiah.bond': 1 } } } ] },
    { t: 'p', text: "By twenty to four the shade had moved off the bench and onto the fence, and the bottle was down to the 3:30 line, and Isaiah had played two more and won both. He sat again. Wes sat beside him, which by now did not need deciding. His shirt had gone dark to the hem. Isaiah’s had a salt line on it like a tide mark, and he did not seem to know it was there." },
    { t: 'p', text: "“You said you can’t next Saturday.”" },
    { t: 'p', text: "“I took the Friday too.”" },
    { t: 'p', text: "“What’s this weekend.” It was not quite a question. Isaiah asked most things that way, as if the answer already existed and he was only asking where it had been put." },
    { t: 'choice', id: 's5e06c4_isaiah', style: 'dialogue', prompt: "*Isaiah, between games: “What’s this weekend.”*", options: [
      { tag: 'Group', text: "“It’s a group thing.”",
        fx: { flag: { s5e6Isaiah: 'group' }, log: "Sat Jul 31, the east side. Isaiah asked what next weekend was. I told him it was a group thing." },
        blocks: [
          { t: 'p', text: "“It’s a group thing. Chicago. A festival. Rhett’s got a floor.”" },
          { t: 'p', text: "Isaiah looked at him for about as long as it takes to make a free throw: the dribble, the breath, the elbow, the wait. Then he looked back at the court." },
          { t: 'p', text: "“A group thing. Okay.” He screwed the cap on the bottle. “That’s a fact with a coat on.”" }
        ] },
      { tag: 'The list', text: "Name the group. Leave her off.",
        fx: { flag: { s5e6Isaiah: 'list' }, log: "Sat Jul 31, the east side. Isaiah asked what next weekend was. I gave him the list of who was going, and left one name off." },
        blocks: [
          { t: 'p', text: "“Chicago. Rhett. Teo and Yesenia. Sully. Kasia’s got a three-day pass.”" },
          { t: 'p', text: "Isaiah looked at him for about as long as it takes to make a free throw: the dribble, the breath, the elbow, the wait. He held up one hand and folded the fingers down one at a time, and looked at the fist." },
          { t: 'p', text: "“That’s five names,” he said. “You left a chair.”" }
        ] },
      { tag: 'The fact', text: "“She’ll be there. Friday with him. Saturday not.”",
        fx: { flag: { s5e6Isaiah: 'fact' }, log: "Sat Jul 31, the east side. Isaiah asked what next weekend was. I gave him the fact: she'll be there, Friday with him, Saturday not." },
        blocks: [
          { t: 'p', text: "“Chicago. She’ll be there. Friday with him. Saturday not.”" },
          { t: 'p', text: "Isaiah looked at him for about as long as it takes to make a free throw: the dribble, the breath, the elbow, the wait. Then he nodded, slowly, the way he nodded at a kid who had finally shown his work." },
          { t: 'p', text: "“There it is. You gave me the fact.” He handed Wes the last saltine in the sleeve. “Friday’s gonna be long, roommate. Sit first.”" }
        ] }
    ] },
    { t: 'p', text: "Out on the court somebody’s jumper went through clean and the chain said so. At the side basket the boy from Banneker had found a man in church socks to rebound for him, and was explaining something to him at length." },
    { t: 'p', text: "“Five-fifteen starts back the twenty-third,” Isaiah said. “SRSC.” He did not look at Wes. “Except you’re across Jordan now. Not across the room.”" },
    { t: 'p', text: "“It’s Jordan. It’s not Ohio.”" },
    { t: 'p', text: "“It’s Jordan at five in the morning.” Isaiah stood, finally, and picked up the card by its fold, carefully, like something that could still be left on a radiator. “You’ll walk.”" },
    { t: 'p', text: "“I’ll walk.”" }
  ],
  next: 'twenty_minutes'
});
