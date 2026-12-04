PART('bus_stop', {
  title: "Toward",
  location: "Tenth Street · a bus shelter by the nursing building",
  time: 'Thu Dec 17, 2009 · 12:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The shelter on Tenth was three panes of scratched plexiglass and a bench nobody sat on in December. Somebody had taped a timetable to the inside of the glass, and Ruth Ann Yoder was reading it with one finger on a line, the way a person reads scripture or a dosage, without moving her lips." },
    { t: 'p', text: "She had the cream cardigan on under a plain gray coat, buttoned to the throat. Her hair was pinned, all of it, every pin accounted for. The prepaid phone was in her other hand, shut. He was going past with the folder under his arm and the cold in his ears, and he would have gone past, and she said his name first." },
    { t: 'p', text: "“Mr. Kincaid.” She looked him over once, top to bottom, the whole of him, as she had presumably looked at Arnold. “You are upright.”" },
    { t: 'p', text: "“So I’m told.”" },
    { t: 'p', text: "She accepted that. She did not say who had told her anything otherwise. She turned back to the glass." },
    { t: 'p', text: "“I have a problem in arithmetic,” she said. “The bus north on Saturday does not connect at Indianapolis until the evening. I would sit in the station four hours. I have sat in that station. My father will drive down from LaGrange County if I ask him, but his truck does not like the hills south of Indianapolis.” A pause. “Neither does he. He says they are showing off.”" },
    { t: 'p', text: "He looked at the timetable over her shoulder. The line under her finger had a gap in the middle of it like a missing tooth." },
    { t: 'choice', id: 'e4m4_ride', style: 'dialogue', prompt: "*He has a car, a Saturday, and a seat.*", options: [
      { tag: 'Plain', text: "“I’m driving to Carmel Saturday morning. There’s a seat. It’s yours if you want it.”",
        fx: { flag: { ruthRide: true } },
        blocks: [
          { t: 'p', text: "“I’m driving to Carmel Saturday morning,” he said. “There’s a seat. It’s yours if you want it.”" }
        ] },
      { tag: 'Her terms first', text: "“Carmel’s on your way. I can take you that far and you tell me where to stop.”",
        fx: { flag: { ruthRide: true } },
        blocks: [
          { t: 'p', text: "“Carmel’s on your way,” he said. “I can take you that far, and you tell me where to stop.”" },
          { t: 'p', text: "Her finger came off the timetable. She had heard him put the stopping first." }
        ] },
      { tag: 'Dry', text: "“Lincoln’s in the back with a rice cooker. You’d be doing me a favor.”",
        fx: { flag: { ruthRide: true } },
        blocks: [
          { t: 'p', text: "“Lincoln’s in the back with a rice cooker,” he said. “You’d be doing me a favor.”" },
          { t: 'p', text: "“That is not true,” she said, “but it is kind, and Mr. Zhou is good company. I will count it as half true.”" }
        ] }
    ] },
    { t: 'p', text: "She looked at the timetable. Then she looked at him. He could see her doing it, holding the offer up to the light the way Lincoln held a negative, for flaws, for the place where it would tear." },
    { t: 'p', text: "“As far as Carmel,” Ruth Ann said. “My father will fetch me from there. He can manage Carmel. It is flat.” She folded her hands in front of her, the phone inside them. “I would rather not be driven home. I would like to be driven *toward* it.”" },
    { t: 'p', text: "“Toward it.”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "A half-second. A truck downshifted on Tenth." },
    { t: 'p', text: "“You asked that once and stopped,” she said. “I noticed.”" },
    { t: 'p', text: "He did not know what to do with that, so he did nothing with it, which seemed to be correct." },
    { t: 'p', text: "“I have one box,” she said. “It is books. It is heavier than it looks, and I cannot carry it down three flights on Saturday with a coat on and a case in the other hand. I have tried it in my mind. I fall at the second landing.” “It can go in your trunk tomorrow at three. I am at the nursing building until four.”" },
    { t: 'p', text: "She did not look at him for a moment. She looked at a heart somebody had keyed into the plexiglass years ago." },
    { t: 'p', text: "“My roommate will be loading her car at three,” Ruth Ann said. “She will show you which box.”" },
    { t: 'p', text: "That was all she said about three o’clock. She did not explain it, and he did not ask her to." },
    { t: 'p', text: "“Three,” he said." },
    { t: 'p', text: "“Three.” She put the phone in her coat pocket and buttoned the pocket. “And I will tell you the amount, because I said I would tell you when it changed, and it has.”" },
    { t: 'p', text: "He waited. You did not hurry her arithmetic." },
    { t: 'p', text: "“It is smaller than a walk on ice,” Ruth Ann said. “It is not yet smaller than a car.”" },
    { t: 'p', text: "“That’s fair.”" },
    { t: 'p', text: "“It is only accurate.”" },
    { t: 'p', text: "The bus she was not going to take came round the corner and sighed at the curb and opened its doors on both of them. The driver looked at Ruth Ann. Ruth Ann shook her head, once, politely, the way you decline a second helping, and the doors shut, and it pulled out into Tenth Street, and took its warm air with it." },
    { t: 'p', text: "“I have a practical at one,” she said. “Good afternoon, Mr. Kincaid.”" },
    { t: 'p', text: "She went up the walk toward the nursing building with her coat buttoned to the throat. She did not look back. He found he had not expected her to, and that he had looked anyway." }
  ],
  next: 'bunker_card'
});
