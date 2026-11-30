PART('cold_open', {
  title: "The Fifth Time",
  location: "Seventh Street · the steps of Ernie Pyle Hall",
  time: "Thu Sep 10, 2009 · 3:46 PM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'set', fx: { setStat: { 'wes.temper': 0, 'dani.bond': 10, 'cole.thaw': -2, 'lot.odds': 5, 'lambda.standing': 5 } } },
    { t: 'if', cond: "has('seminar')", then: [
      { t: 'p', text: "He was walking fast down Seventh Street from a window where a woman had stamped a late-add slip without looking up, torn it along a perforation, and kept the half that mattered. The carbon was in his back pocket. It was pink, it was legible, and it was true. As of 3:31 that afternoon Wesley J. Kincaid was enrolled in a history seminar, and the State of Indiana had it in writing before either of his parents did." }
    ], else: [
      { t: 'p', text: "He was walking fast down Seventh Street with nowhere on it he was required to be until four-thirty." }
    ] },
    { t: 'p', text: "He had slept three hours. A text had come in at 2:16 and he had not answered it, per the terms, and he had read it four times, which the terms did not cover. He was not thinking about it. He had been not thinking about it since breakfast, with real discipline." },
    { t: 'if', cond: "f.pyle === 'door'", then: [
      { t: 'p', text: "He got to the bike rack at 3:46 by the watch. Last Thursday it had been ten to four. *Ask me again in a week,* she had said, and he had decided to hear that as an appointment, and had not checked whether she’d meant it as one. He sat down on the low wall facing three limestone steps and a brass handle, with the street on his left where he could see it, and found he was early for something that might not exist." }
    ], else: [
      { t: 'p', text: "He got to the bike rack at 3:46 by the watch. Last Thursday it had been ten to four, and she had stood at the foot of these steps and looked at the door the way you look at a way out. Nobody had made an appointment. He sat down on the low wall facing three limestone steps and a brass handle, with the street on his left where he could see it, and found he was early for something that did not exist." }
    ] },
    { t: 'p', text: "A Jetta went by with the windows down and gave the block three seconds of “Fireflies.”" },
    { t: 'p', text: "At 3:49 she came up Seventh from the direction of the Union with the wax jacket over her arm and the newspapers under her elbow. He counted the papers; five. She saw him on the wall, and her heel came down a little late." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "“You found me.”" },
    { t: 'if', cond: "f.pyle === 'door'", then: [
      { t: 'p', text: "“You gave me a day and a sidewalk. That’s not finding. That’s a deposition schedule.”" },
      { t: 'p', text: "“I gave you a *week*. A person could have meant Friday.”" }
    ], else: [
      { t: 'p', text: "“You walk past here every Thursday at ten to four. That’s not finding. That’s a deposition schedule.”" },
      { t: 'p', text: "“I walk past here every *day*. A person could have picked Friday.”" }
    ] },
    { t: 'p', text: "“A person could have.”" },
    { t: 'p', text: "“You’re sitting on my wall.”" },
    { t: 'p', text: "“It’s the university’s wall.”" },
    { t: 'p', text: "“I’ve been looking at it for a week. I have equity.”" },
    { t: 'p', text: "She let that stand, which he was learning to count. She looked very good for a girl who had been up at 2:16; she looked like eight hours and a breakfast. He would have believed it if he had not had the time stamp." },
    { t: 'p', text: "“You look terrible,” she said pleasantly. “Is it the accounting?”" },
    { t: 'p', text: "“It’s a language. I was up late conjugating.”" },
    { t: 'p', text: "“Area Man Blames Verbs.” Her BlackBerry was in the jacket pocket, a rectangle against the lining. She did not take it out. Neither of them had said a word about a public option, or about how it was resting. The text stood on the sidewalk between them like a third coat somebody had forgotten to claim." },
    { t: 'p', text: "“Tomorrow is your meadow,” she said. “I’m told there are forty tables and a personality at each. You go from one to the next until somebody hands you yours.”" },
    { t: 'p', text: "“It’s mandatory. Two to five.”" },
    { t: 'p', text: "“Mandatory fun. They’ve finally found a use for you.” She shifted the papers to the other elbow. “Take the table that doesn’t hand you a pen. That’s free. I don’t usually.”" },
    { t: 'p', text: "“I’ve noticed.”" },
    { t: 'p', text: "“Have you. Good.”" },
    { t: 'p', text: "The door behind her opened. A boy with a camera bag came out, held it with his foot for nobody, from habit, and let it go. The closer brought it home with a long hydraulic sigh. She did not turn around. He watched her listen to it." },
    { t: 'if', cond: "f.pyle === 'door'", then: [
      { t: 'p', text: "So he asked again, in last week’s words, because he kept his sentences. “They’ve got his things in a case in there, I think. I’ve been meaning to look. You could come hold the door.”" },
      { t: 'p', text: "“You’ve said that wrong. Last week *I* was the one holding it.”" }
    ], else: [
      { t: 'p', text: "So he asked, in words he had had a week to choose. “They’ve got his things in a case in there, I think. I’ve been meaning to look. You could come hold the door.”" },
      { t: 'p', text: "“You’ve said that wrong. It’s my building. I’d be the one holding it.”" }
    ] },
    { t: 'p', text: "“I’ve had a week to think about who should.”" },
    { t: 'p', text: "She turned and looked at the handle, worn pale at hand height by generations of people who had gone in without thinking about it. The inside of her left cheek went. When she spoke it was to the brass, and it was not a draft. He had never heard her say anything that wasn’t one." },
    { t: 'p', text: "“I have a sentence. I’ve had it since Monday. It has my name in it, and I don’t like the verb.”" },
    { t: 'p', text: "He could have asked what the verb was. He got up off the wall." },
    { t: 'p', text: "“Hold the door, then,” said Caroline Whitlock." },
    { t: 'choice', id: 'e3c1_door', style: 'action', prompt: "“Hold the door, then.”", options: [
      { tag: 'Hold', text: "Hold it. Stay on the sidewalk.",
        fx: { stat: { 'caroline.trust': 1 }, flag: { e3door: 'held' }, log: "Held a door on Seventh Street." },
        blocks: [
          { t: 'p', text: "He went up the three steps, pulled it open, and put his foot against it, the way the boy with the camera bag had. It was heavier than it looked. Most doors he’d held were." },
          { t: 'p', text: "She went past him without a glance, close enough that the jacket on her arm crossed the air in front of his shirt and touched nothing. Up the worn treads. At the corkboard she did look back, once, quick, over the shoulder with the newspapers: checking whether he had followed." },
          { t: 'p', text: "He hadn’t. He was standing on a top step with one shoe against a door, in the daylight, exactly where he’d been put." },
          { t: 'p', text: "“You said hold it,” he told nobody. “You didn’t say come in.”" },
          { t: 'p', text: "He took his foot away and let the closer have it." }
        ] },
      { tag: 'Follow', text: "Hold it, and walk in behind her.",
        fx: { stat: { 'caroline.bond': 1, 'caroline.tension': 1 }, flag: { e3door: 'followed' }, log: "Held a door on Seventh Street." },
        blocks: [
          { t: 'p', text: "He pulled it open and she went through, and he went through after her, because nobody had said where the job stopped." },
          { t: 'p', text: "The lobby was cool and smelled like floor wax and toner. There was a glass case on the left wall. He took up a position in front of it, eight feet behind her, and read a typed card about a dead man’s things with enormous attention. He did not take in one word of the card. He could hear his own heartbeat, and under it a room full of keyboards." },
          { t: 'p', text: "He heard one word of hers. “Whitlock.” She said it the way other people said it, the way he did: as a name, with nothing hanging off the end." },
          { t: 'p', text: "On her way to wherever she’d been pointed she passed behind him, and slowed by half a step." },
          { t: 'p', text: "“You’re in my shot, Kincaid.”" },
          { t: 'p', text: "It was not a complaint. He left by the door he’d come in." }
        ] },
      { tag: 'Ask', text: "“What’s the verb?”",
        fx: { stat: { 'caroline.tension': 1, 'caroline.trust': -1 }, flag: { e3door: 'asked' }, log: "Held a door on Seventh Street." },
        blocks: [
          { t: 'p', text: "“What’s the verb?”" },
          { t: 'p', text: "She shut her eyes briefly, like someone who has put her hand in her bag and found the thing she hoped she’d left at home." },
          { t: 'p', text: "“*Want.* ‘I want to write for you.’ It’s a child’s verb.”" },
          { t: 'p', text: "“It’s the right one.”" },
          { t: 'p', text: "“It’s the accurate one. They’re not always the same.” She squared the newspapers, which were square. “Don’t look at me while I say it.”" },
          { t: 'p', text: "He pulled the door open, put his back to it, and looked at Seventh Street: a bus, two bikes, a kid running with a trombone case, late again. She went by behind him. He had made her say it to him first. She would not thank him for that, and he was fairly sure she would use the sentence exactly as it stood." }
        ] }
    ] },
    { t: 'if', cond: "f.e3door === 'followed'", then: [
      { t: 'p', text: "What he had seen from the case, before he went: a corkboard shingled three deep, and past it a wide interior window standing open on a long room. A woman of about twenty-five sat nearest it, with a pencil behind her ear and the face of somebody who had cut a thousand words that week and regretted none of them. She looked up. Caroline said her sentence. The woman took the pencil from behind her ear and pointed it at a chair." }
    ], else: [
      { t: 'p', text: "Through the glass in the door he got the rest without sound. The worn treads; a corkboard shingled three deep; past it, a wide interior window standing open on a long room. A woman of about twenty-five sat nearest it, with a pencil behind her ear and the face of somebody who had cut a thousand words that week and regretted none of them. She looked up. Caroline’s back was to him, very straight. He watched her say her sentence. The woman took the pencil from behind her ear and pointed it at a chair." }
    ] },
    { t: 'p', text: "Behind the woman, nine people went on typing." },
    { t: 'beat', text: "Nobody looked up." },
    { t: 'p', text: "He had never seen her walk into a room that did not turn its head. He didn’t think she had either. She sat down in the chair." },
    { t: 'if', cond: "f.e3door === 'held'", then: [
      { t: 'p', text: "She was in there forty minutes. He was not on Seventh Street for any of them. He was on time for Finite, in the seat next to Teo, with a carbon in his back pocket and nothing written under the date." }
    ], else: [
      { t: 'p', text: "She was in there forty minutes. He had thirty-five of them on the low wall before Finite won, and he walked into it nine minutes late, and Teo slid a sheet of notes across the desk without turning his head." }
    ] },
    { t: 'p', text: "It was on the walk north that the arithmetic caught up with him. She had a number for him. He had one for her that he was not permitted to use. He could not ask her how it went. He would not be able to until she decided he could, and then it would arrive when she chose, with a time on it, phrased as somebody’s mistake." },
    { t: 'card', kind: 'act', text: "CREAM & CRIMSON" },
    { t: 'card', kind: 'act', text: "Rush" }
  ],
  next: 'dunn_meadow'
});
