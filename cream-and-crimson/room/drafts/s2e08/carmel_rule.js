PART('carmel_rule', {
  title: "Carmel Only",
  location: "Forest Quad · her room; then the lobby desk",
  time: 'Fri Jan 8, 2010 · 3:10 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "She was up before he was. She stood at the window in the blue flannel, with two buttons done, and peeled a clementine. An aunt in Fishers had sent a net bag of them south with her, in case Bloomington had no fruit. She took the peel off in one piece, as she did everything she could, and looked down at Third Street. The plow was on its fourth trip." },
    { t: 'p', text: "He sat on the edge of the bed with his jeans on and one boot. The Hamilton said ten past three." },
    { t: 'if', cond: "f.fridayHead === 'after'", then: [
      { t: 'p', text: "“Okay,” she said, to the glass. “After. Go.”" },
      { t: 'p', text: "He had had an order for it at one-thirty-five. It had not kept." },
      { t: 'p', text: "“Tonight the sororities walk the street. In lines. They go right past my porch, and there’s one of them I’m not allowed to say hello to.” He picked up the other boot and held it. “I wanted to be here. That should’ve gone first. And there’s a pink slip in my coat from the desk at Briscoe. It says after six.”" },
      { t: 'p', text: "“That’s three.”" },
      { t: 'p', text: "“That’s all three.”" },
      { t: 'p', text: "She pulled a section off the clementine and looked at it. “Same size as it was at one-forty.”" },
      { t: 'p', text: "“Yeah.”" },
      { t: 'p', text: "“Okay. Thank you.” She ate the section. “At least you said it.”" }
    ] },
    { t: 'if', cond: "s['hannah.line'] >= 12", then: [
      { t: 'p', text: "She turned round with her back to the sill. She had started to grin at the plow, and she brought the grin with her, and by the time she got the first word out she was laughing." }
    ], else: [
      { t: 'p', text: "She turned round with her back to the sill. Her face was level. She said it the way she would read a number off a cuff: clearly, once, to the person it belonged to." }
    ] },
    { t: 'p', text: "“Okay. That was the experiment. Carmel only.”" },
    { t: 'p', text: "He looked at the bed, which had a pillow jammed down behind it, and then at her." },
    { t: 'p', text: "“…Was it bad?”" },
    { t: 'p', text: "“It was great. That’s the data.” She pointed at the floor with a piece of clementine, down through seven stories of it. “Wes, you signed a book. There’s a line downstairs with your name and my name and a time on it. Do that three Fridays and it’s a thing, and I told you in a Camry it wasn’t going to be a thing.”" },
    { t: 'p', text: "She ate the piece. She did not hurry the rest." },
    { t: 'p', text: "“Home’s home. Down here you’re somebody’s— whatever you are. I’m not doing this in a dorm with her name in the air.”" },
    { t: 'p', text: "She had not said whose. She did not need to, and she did not look at his coat on the door." },
    { t: 'p', text: "There was nothing in it for him to argue. She had told him on a bridge what she wanted to find out, and she had found it out in daylight, and this was the number. He did not try to round it." },
    { t: 'p', text: "“Carmel only,” he said." },
    { t: 'p', text: "“Carmel only. And only when it’s nobody’s turn. If either of us is seeing somebody, it’s off, forever, no appeal.” She shrugged inside his shirt. “That’s not a rule. That’s just me.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'if', cond: "s['hannah.line'] >= 12", then: [
      { t: 'p', text: "She was still laughing a little. She came across the room and stood over him and held up two fingers, close together, like a pen light, and moved them slowly across his eyes, left to right, and back." },
      { t: 'p', text: "“Was anybody hurt? Check.”" },
      { t: 'p', text: "He checked. It did not take long, and he did it honestly." },
      { t: 'p', text: "“No.”" },
      { t: 'p', text: "“Me neither. Good. Write that down.” She put half the clementine in his hand and closed his fingers on it." }
    ], else: [
      { t: 'p', text: "She came across the room and put half the clementine in his hand." },
      { t: 'p', text: "“Nobody got hurt. I checked. You don’t have to.”" },
      { t: 'p', text: "She did not laugh and she did not hold up any fingers. It was still true. He could tell that she had checked herself first, and carefully, and him second." }
    ] },
    { t: 'p', text: "He ate it. It was cold from the sill, and sweet. He got the other boot on. She found her sweatpants under the desk and her shower shoes in two places, and she did not give him the flannel, and he did not reach for it." },
    { t: 'p', text: "“The shirt’s not under the rule,” she said. “The shirt lives here now. It’s enrolled.”" },
    { t: 'p', text: "She took his coat down off the hook and held it for him by the collar. He got his arms into it. There was a slip in the left side and a card behind the slip. She squared the shoulders on him and turned the collar down with her thumb." },
    { t: 'p', text: "The hall phone was back on its hook, with the cord in a heap under it. They took the stairs, seven flights, because she said the elevator was for people with luggage. She went down ahead of him, flat-footed, with one hand on the rail, and gave him the rest over her shoulder." },
    { t: 'p', text: "“Monday they review me. Tuesday I keep a dummy alive. Text me a number like your guy does.”" },
    { t: 'p', text: "Three mornings that week his phone had lit on the Monon at a quarter past six, with a number in it and nothing else. She had seen it each time. She had asked only whether it was a good number." },
    { t: 'p', text: "“What number?”" },
    { t: 'p', text: "“Any number. I just want to know you counted something.” She went round a landing. “Tomorrow. Start tomorrow.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“Not six. I’ll know if it’s six.”" },
    { t: 'p', text: "The lobby was as they had left it. The boy in the Pacers hat had finished the cereal and was getting on with the chemistry. The binder lay open at the same page. Wes found the line. It was not hard to find. He pulled the pen to the end of its chain and read his watch, and under *OUT* he wrote ***3:41.***" },
    { t: 'p', text: "Hannah read it upside down from across the counter, with her cuffs over her hands." },
    { t: 'p', text: "“Two hours and six minutes. I’m not adding that up to anything.” She put two fingers in the middle of his chest and pushed him toward the doors. “Go shovel.”" },
    { t: 'p', text: "He went. In the glass of the outer door he saw her turn for the stairwell, already taking the steps two at a time. Then he was through it, and it was snowing on Third Street, and his collar was down." },
    { t: 'p', text: "Behind him the line stayed in the book. It had two names on it and two times. Nobody in that building had any reason to read it." },
    { t: 'if', cond: "s['hannah.line'] >= 12", then: [
      { t: 'set', fx: { flag: { carmelRule: true }, log: "Forest Quad. He signed a book. She made a rule, laughing." } }
    ], else: [
      { t: 'set', fx: { flag: { carmelRule: true }, log: "Forest Quad. He signed a book. She made a rule." } }
    ] }
  ],
  next: 'jordan_dusk'
});
