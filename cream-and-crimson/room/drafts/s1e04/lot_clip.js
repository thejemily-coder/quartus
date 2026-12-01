PART('lot_clip', {
  title: "Page Five",
  location: "The Briscoe lot · at the Accord",
  time: "Thu Oct 1, 2009 · 10:50 PM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "At ten to eleven he was cleaning out the passenger seat of a silver 1999 Accord, for a man who folded his T-shirts into squares." },
    { t: 'p', text: "The dome light was on and the door was open. He had the summer in a pile on the roof: three of Dani’s hair ties off the gearshift, a rubber-banded stack of box scores that Teddy cut out of the *Star* and mailed him with no letter, a parking stub from August, and a fork. The car was backed in, as it always was, with its nose to the lane. He had the floor mat out and was beating it against the rear tire when somebody crossed the lot behind him. She came from the north, from Seventeenth Street. It was the wrong direction for Read. It was the wrong direction for anything of hers that he knew about." },
    { t: 'p', text: "He knew who it was by the sound of someone declining to hurry." },
    { t: 'p', text: "“Area Man Expects Company,” said Caroline Whitlock." },
    { t: 'p', text: "She had the wax jacket buttoned to the neck, and the pearls above it, and a newspaper folded small in one hand. She stopped on the far side of the open door, so that there was a car door between them, with the window rolled down." },
    { t: 'p', text: "“One of the brothers. From the house. I’m driving him to Indianapolis at six.”" },
    { t: 'p', text: "“In the morning.”" },
    { t: 'p', text: "“They only have the one.”" },
    { t: 'p', text: "She did not ask which brother. She did not ask what was in Indianapolis at an hour when nothing was. He watched her not ask, the way you would watch a pitcher hold a runner, and it cost her nothing he could see. It occurred to him that she knew better than anyone what it was to be asked." },
    { t: 'p', text: "“I had a spare,” she said, and held the newspaper out through the window of the door." },
    { t: 'p', text: "She had never had a spare. She bought five papers a day, and she had read all five by lunch; he had seen what she did with a section she had no use for. He took it by the other end. It was today’s *Daily Student,* folded in quarters to page five, with a thumbnail crease beside a column of briefs. The second one down had no name on it." },
    { t: 'p', text: "It was four sentences. The university expected its first doses of the H1N1 vaccine this month. The Health Center would say when. It told you who would be first in line, and what to do in the meantime, which was wash your hands. He read it under the dome light. There was not a word in it you could have taken out." },
    { t: 'p', text: "She was not watching him read. She had picked the parking stub off the roof of the car and was reading that instead, front and then back, with enormous attention. He had done the same thing three weeks ago, with a card in a glass case in a lobby, while she walked into a room for the first time. Neither of them mentioned it." },
    { t: 'p', text: "“There’s no semicolon,” he said." },
    { t: 'p', text: "“She took it out again. I’ve decided to keep respecting her.” She turned the stub over. “Four dollars. On the twenty-sixth of August. For what?”" },
    { t: 'p', text: "“I don’t remember.”" },
    { t: 'p', text: "“It does. Things with clocks on them generally do.” She had said that date to a wall, that afternoon, without looking anything up. She did not say it twice." },
    { t: 'choice', id: 'e4m2_clip', style: 'action', prompt: "Page five. No byline. She had a spare.", options: [
      { tag: 'Read', text: "Read it again under the dome light, and say one true thing. “I know when to show up now.”",
        fx: { stat: { 'caroline.bond': 1 }, log: "Read page five in a parking lot." },
        blocks: [
          { t: 'p', text: "He read it a second time, slower, the way he read a play before he called it. Then he folded it along her crease." },
          { t: 'p', text: "“I know when to show up now.”" },
          { t: 'p', text: "“That’s what it’s for.”" },
          { t: 'p', text: "It had been her line, on a porch, at one in the morning. She heard it come back to her across a car door. Her hand went to the pearls, once, and she took it away again and put it in her jacket pocket, where it could be supervised." }
        ] },
      { tag: 'Keep', text: "Fold it in four and put it in his wallet.",
        fx: { stat: { 'caroline.tension': 1 }, flag: { clipKept: true }, log: "Kept page five." },
        blocks: [
          { t: 'p', text: "He tore the page down her crease, which was straight, and folded the brief in four, and got out his wallet." },
          { t: 'if', cond: "has('wesCorrection')", then: [
            { t: 'p', text: "There was a page in there already, behind the student ID, with three initials on it. He put this one behind that." },
            { t: 'p', text: "“Is that where you keep things?”" },
            { t: 'p', text: "“It’s where I keep things you signed.”" },
            { t: 'p', text: "“I didn’t sign that.”" },
            { t: 'p', text: "“No.”" },
            { t: 'p', text: "It was a long moment for a parking lot. A moth walked the length of the dome light. She looked at the wallet until he had put it away, and then she looked at the place where it had been." },
            { t: 'p', text: "“…Obviously,” said Caroline, about nothing at all." }
          ], else: [
            { t: 'p', text: "He put it behind the student ID." },
            { t: 'p', text: "“Is that where you keep things?”" },
            { t: 'p', text: "“It’s where I keep things I’d want on me.”" },
            { t: 'p', text: "“It’s three paragraphs about a vaccine.”" },
            { t: 'p', text: "“Four.”" },
            { t: 'p', text: "It was a long moment for a parking lot. A moth walked the length of the dome light. She looked at the wallet until he had put it away, and then she looked at the place where it had been." },
            { t: 'p', text: "“…Obviously,” said Caroline, about nothing at all." }
          ] }
        ] },
      { tag: 'Shop talk', text: "“Who’s the source?”",
        fx: { stat: { 'caroline.trust': 1 }, log: "Asked a reporter a professional question." },
        blocks: [
          { t: 'p', text: "“Who’s the source?”" },
          { t: 'p', text: "She put the stub down. All of her came around to face him, like a weathervane." },
          { t: 'p', text: "“A nurse practitioner who would like her name spelled correctly a great deal more than she would like it printed. I called four times. She called back from a supply closet.” She had been waiting all day for somebody to ask her that, and she had thought she would have to wait a good deal longer. She was hiding it about as well as you can hide a bicycle under a rug. “I had a second one. He wanted to be ‘an official.’ I said an official *what,* and he hung up.”" },
          { t: 'p', text: "“So you went with the closet.”" },
          { t: 'p', text: "“One always goes with the closet, Kincaid.”" }
        ] }
    ] },
    { t: 'if', cond: "s['caroline.tension'] > 10", then: [ { t: 'set', fx: { setStat: { 'caroline.tension': 10 } } } ] },
    { t: 'if', cond: "s['caroline.trust'] > 10", then: [ { t: 'set', fx: { setStat: { 'caroline.trust': 10 } } } ] },
    { t: 'if', cond: "s['caroline.bond'] > 10", then: [ { t: 'set', fx: { setStat: { 'caroline.bond': 10 } } } ] },
    { t: 'if', cond: "!has('numbersSwapped')", then: [
      { t: 'p', text: "She had never been given this number. She had taken it off a floor roster taped beside a vending machine on the ninth of September, and called that reporting, and he had never been able to work out a way to object that didn’t begin with thanking her." }
    ] },
    { t: 'p', text: "A car came down the row, looking for a space, and its headlights went across the two of them and on. They had last stood in a parking lot three weeks ago, with a car between them, and it had taken forty-six minutes and produced a rule. Tonight there was nothing to settle. Neither of them seemed to know quite what to do with that." },
    { t: 'p', text: "“It’s night,” he said." },
    { t: 'p', text: "“I’m aware.”" },
    { t: 'p', text: "“You owe me one.”" },
    { t: 'p', text: "“I owe you one, and I have one, and it wants a porch and more than ten minutes.” She laid the stub back on the roof, square to the box scores. “Saturday.”" },
    { t: 'p', text: "“There’s a game Saturday.”" },
    { t: 'p', text: "“I know. I’ll be between two parents and a Halloran until the half. I’ll find a door.”" },
    { t: 'p', text: "It went by him like a car with one headlight out. He noticed it. He could not have said yet what was wrong with it. He had not asked her anything. She was already looking at the passenger seat." },
    { t: 'p', text: "It was bare. He had vacuumed it at a gas station on Tenth Street with a dollar in quarters, and he had wiped the dash with a sock." },
    { t: 'p', text: "“You’ve made it very neat for him.”" },
    { t: 'p', text: "“He’d notice.”" },
    { t: 'p', text: "“*You’d* notice him noticing.” A beat. The dome light buzzed. “That isn’t a criticism. I’m told I do it.”" },
    { t: 'p', text: "She looked over the pile on the roof, item by item, and passed over three of them. “And the fork?”" },
    { t: 'p', text: "“Sully’s.”" },
    { t: 'p', text: "“That isn’t an explanation.”" },
    { t: 'p', text: "“It’s the only one anybody’s ever had.”" },
    { t: 'p', text: "“I’ll allow it.”" },
    { t: 'p', text: "He laughed. It went out across forty parked cars. She looked pleased, and then she looked at the stub again, so as to have somewhere to put it." },
    { t: 'p', text: "She did not open the game, or sit, or lean on the car. She put two knuckles on the roof of the Accord, above the door, and knocked twice." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "It was his knock. He had used it on a vending machine, a news box, a porch post, and, that afternoon, a wall. He had never thought of it as something a person could take." },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "She went back the way she had come, north, toward nothing. He stood with a floor mat in one hand until the wax jacket was the color of the lot. Then he put the hair ties in the glove box and the box scores on top of them, and looked at the stub for a while, and kept that too." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Correction: A brief in today's paper ran on page five. This desk had said three. The desk regrets its vanity and is closed until morning.", time: '11:58 PM' }
    ] },
    { t: 'p', text: "He read it on the top bunk, with the alarm set for five and Isaiah breathing below him. He counted the breaths, which was a new habit. The desk had been sending him corrections for three weeks. It had never told him it was closed. He read the last five words again. He understood that she had not used them before, and that she meant to use them again. It was the first time anyone had ever said good night to him in the third person." }
  ],
  next: 'va_line'
});
