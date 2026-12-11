// S5E01 the_camry — "The Car Stops" — TIER-1 (Hannah) — TAG — pov wes — heat 2 (no touch beyond a pulse).
// Sun May 16, 2010, 7:22–8:10 AM. The Kincaids' front step, the cul-de-sac. USER BEAT (6), S5E01 Q3 (replaces the bible's tag).
// Sully's *93.* (sent 5:15, answered 7:22). The Camry does not go past: it stops. Hannah off her first night shift (11 to 7):
// navy uniform trousers, black boots, Carmel Fire T-shirt. "You said a week. It's been six days. I rounded." His wrist: ninety-four.
// Her night in four lines ("Both hands. You know."). c11 s5e01c11_tellhannah (in order / the river first / Ruth Ann first): on every
// road ALL that is his: zero (Ruth Ann ended it May 5, kindly; he let her finish); the step (she said it, he said it back; the words
// are not performed); the lie to Kelsey and why; the river (she stays where she is, no date, she wants it anyway, she would understand
// if he did not wait; he is not waiting alone and not moving on); Caroline asked for no names. NONE of Caroline's confidences:
// "What she said back is hers." Hannah is not hurt; she knew (a party in November). Her terms as her own callback; "Carmel only."
// c12 s5e01c12_terms (three answers; AGREED on all; s5HannahTerms). NOT STARTED: "Not today." Jim and the Sunday paper. The LG enV3.
// 7:58 *stay boring. monday.* The hall board: MON 7:00. NOBLESVILLE. BOOTS. END CARD.
// NEVER: a kiss; a move toward sex; a love-word; Caroline's confidences; Hannah hurt, jealous or noble; the number of years; "Not yet."
// Flags: s5e1HannahOrder, s5HannahTold, s5e1Terms, s5HannahTerms. Stats: hannah.bond +2 (20).
PART('the_camry', {
  title: "The Car Stops",
  location: "Carmel · the Kincaids’ front step",
  time: 'Sun May 16, 2010 · 7:22 AM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "He was on the front step by twenty past seven, with coffee, on four hours of sleep. Nobody else in the house was up. Two doors down a sprinkler was going round. The Sunday *Star* lay at the foot of the drive in its plastic sleeve, where it had been thrown. He had not gone down for it. The paper was his father’s to bring in." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "93.", time: 'Sun 5:15 AM' },
      { from: 'wes', text: "93.", time: 'Sun 7:22 AM' }
    ] },
    { t: 'p', text: "It had come at a quarter past five, as it came every morning, to a phone lying face down under a watch. It was a week short of a hundred. He sent the number back and put the phone on the step beside the mug." },
    { t: 'p', text: "A car turned into the street." },
    { t: 'p', text: "He knew it before he looked. It was a 2001 Camry with a belt that sang for the first minute of any morning, and it had been coming down this street for years. It had come down it to get him for school, and to bring him back. It had come down it late at Christmas, with the radio off. He could have told it from any other car in the county with his eyes shut." },
    { t: 'p', text: "It did not go round the circle and out again. It came in to the curb at the foot of the walk, and stopped, and the engine went off." },
    { t: 'p', text: "Hannah got out." },
    { t: 'p', text: "She was in navy uniform trousers and black boots and a gray T-shirt with *CARMEL FIRE* across the back, and her ponytail was coming out of its knot. That ponytail never came out. She had done eleven at night to seven in the morning in the back of a rig, and she had not been to bed. She came up the walk like someone whose feet had been right for eight hours and had just been told they could stop." },
    { t: 'p', text: "He had been going to call her tomorrow. He had it planned for the afternoon, after a night’s sleep, in a clean shirt, with the three parts in their order. In all the time he had known her she had never once let him plan a thing." },
    { t: 'p', text: "“You said a week,” Hannah said. “It’s been six days. I rounded.”" },
    { t: 'p', text: "She did not wait for an answer to that. She took his left wrist off his knee, below the watch, two fingers, without asking. She looked at nothing. She did not stop at fifteen seconds. She went the full thirty, which she only did when she did not like the first fifteen." },
    { t: 'p', text: "“Ninety-four. You’re sitting down.” She gave him his wrist back. “Okay.”" },
    { t: 'p', text: "She sat on the step below his, sideways, with her back against the iron rail and her boots out on the walk. She looked at his coffee and he handed it to her. She drank a third of it and handed it back." },
    { t: 'p', text: "“How was it?”" },
    { t: 'p', text: "“Eleven times somebody called me *kid.* I kept count on my hand. They let me drive nothing and carry everything.” She shut her eyes and opened them. “Four runs. Three were nothing. A lift assist, a smoke alarm, a lady who wanted her pressure taken by somebody who’d talk to her. One mattered. Home Place, a little after three. A man on his kitchen floor.” She looked down at her own two hands, turned up on her knees. “I held his head. Both hands. You know.”" },
    { t: 'p', text: "“He okay?”" },
    { t: 'p', text: "“He was arguing with the medic about his shoes when we rolled him in. Arguing’s good.”" },
    { t: 'p', text: "That was all she did with it. She did not make it a story. She set it down and turned her face up to him. Her eyes were red at the rims and entirely awake." },
    { t: 'p', text: "“So. There’s a number, and there’s a story, and you wanted my face for it. Here it is. It hasn’t slept, so talk slow.”" },
    { t: 'choice', id: 's5e01c11_tellhannah', style: 'dialogue', prompt: "*All of it that was his to give.*", options: [
      { tag: 'In order', text: "In order: the bench, the porch, the river.",
        fx: { flag: { s5e1HannahOrder: 'order', s5HannahTold: true }, log: "Sun May 16, 7:30 AM, the front step. Hannah's car stopped. I told her all of it that was mine to tell, in the order it happened." },
        blocks: [
          { t: 'p', text: "“In order,” he said. “It’s three places.”" },
          { t: 'p', text: "“A bench. A week ago Wednesday, two in the afternoon, outside Read. Ruth Ann ended it. She was kind. She had it in an order and I let her finish. So the number’s zero. It was zero on Monday, when I asked you for the week. Same reason you gave me at Christmas. She just had hers in an outline.”" },
          { t: 'p', text: "Hannah’s mouth moved. She did not interrupt." },
          { t: 'p', text: "“A porch. Last Saturday, the house, first light. Caroline came across the street at two in the morning and sat on the step till the sun came up, and then she said it. To the side of my head. She said it first.” He turned the mug a quarter turn on the concrete. “I owed her something from March. Kelsey asked me why I wasn’t with Caroline. I looked right at her and told her that if I’d wanted to be, I would be. I said it so she’d stay. It wasn’t true. It’s the only flat lie I told anybody all year, and I told it about that. So I gave Caroline the lie first. Then I said it back.”" },
          { t: 'p', text: "“You said it back.”" },
          { t: 'p', text: "“Yeah.”" },
          { t: 'p', text: "“A river. Yesterday. She drove down to Lafayette and we sat by the Wabash from three o’clock till dark. She’s staying where she is. There’s no date on it. She won’t give me one she can’t see. She wants it anyway, and she said so in plain words. And she said she’d understand if I didn’t wait.” The sprinkler came round. “I told her it hurt. I told her I’m not going to sit by myself all summer looking across the street at it. I told her I’m not moving on, and that I want her the same as I did on that step. All of that’s true at once. I checked.”" },
          { t: 'p', text: "“And one more, because it’s about you. She asked me not to tell her names.”" }
        ] },
      { tag: 'The upshot', text: "The river first. Then how he got there.",
        fx: { flag: { s5e1HannahOrder: 'river', s5HannahTold: true }, log: "Sun May 16, 7:30 AM, the front step. Hannah's car stopped. I told her all of it that was mine to tell. I gave her where it came out first." },
        blocks: [
          { t: 'p', text: "“I’ll give you where it came out,” he said. “Then how I got there.”" },
          { t: 'p', text: "“Yesterday I sat by a river in West Lafayette with Caroline Whitlock, from three o’clock till dark. She’s staying where she is. There’s no date on it. She won’t give me one she can’t see. She wants it anyway, and she said so in plain words. And she said she’d understand if I didn’t wait.” The sprinkler came round. “I told her it hurt. I told her I’m not going to sit by myself all summer looking across the street at it. I told her I’m not moving on, and that I want her exactly the same. All of that’s true at once. I checked. And she asked me not to tell her names. That one’s about you, so you get it.”" },
          { t: 'p', text: "Hannah nodded once, as she did when a number was in range and she still wanted the history." },
          { t: 'p', text: "“Back up. Why is there a river.”" },
          { t: 'p', text: "“Because of a porch. Last Saturday, the house, first light. She came across the street at two in the morning and sat on the step till the sun came up, and then she said it. First. And I owed her something from March. Kelsey asked me why I wasn’t with Caroline. I looked right at her and told her that if I’d wanted to be, I would be. I said it so she’d stay. It wasn’t true. It’s the only flat lie I told anybody all year. I gave Caroline that. Then I said it back.”" },
          { t: 'p', text: "“You said it back.”" },
          { t: 'p', text: "“Yeah.” He turned the mug a quarter turn on the concrete. “And the number’s zero. Ruth Ann ended it the Wednesday before that, on a bench, at two in the afternoon. She was kind. She had it in an order and I let her finish. Same reason you gave me at Christmas. That’s what I was holding on Monday, when I asked you for the week.”" }
        ] },
      { tag: 'The number', text: "Ruth Ann first. The number he owed her on Monday.",
        fx: { flag: { s5e1HannahOrder: 'ruthann', s5HannahTold: true }, log: "Sun May 16, 7:30 AM, the front step. Hannah's car stopped. I told her all of it that was mine to tell. I started with the number I owed her from Monday." },
        blocks: [
          { t: 'p', text: "“I owe you a number from Monday,” he said. “Start there.”" },
          { t: 'p', text: "“Zero. It was zero on Monday too. I didn’t want to say it down a phone and have you hear the rest of it in my voice. Ruth Ann ended it. Wednesday the fifth, two in the afternoon, a bench outside Read. She was kind. She had it in an order and I let her finish. Same reason you gave me at Christmas. I didn’t tell anybody. Not you, not Tack. I was a mess for three days and I told nobody why.”" },
          { t: 'p', text: "“I’d have taken that call.”" },
          { t: 'p', text: "“I know.” He turned the mug a quarter turn on the concrete. “Then Saturday. First light, the porch at the house. Caroline came across the street at two in the morning and sat on the step till the sun came up, and then she said it. First. And I owed her something from March. Kelsey asked me why I wasn’t with Caroline. I looked right at her and told her that if I’d wanted to be, I would be. I said it so she’d stay. It wasn’t true. It’s the only flat lie I told anybody all year. I gave Caroline that. Then I said it back.”" },
          { t: 'p', text: "“You said it back.”" },
          { t: 'p', text: "“Yeah. And yesterday she drove down to Lafayette, and we sat by the Wabash from three o’clock till dark. She’s staying where she is. There’s no date on it. She won’t give me one she can’t see. She wants it anyway, and she said so in plain words. And she said she’d understand if I didn’t wait.” The sprinkler came round. “I told her it hurt. I told her I’m not going to sit by myself all summer looking across the street at it. I told her I’m not moving on, and that I want her exactly the same. All of that’s true at once. I checked.”" },
          { t: 'p', text: "“And one more, because it’s about you. She asked me not to tell her names.”" }
        ] }
    ] },
    { t: 'p', text: "Hannah had listened to it as she listened to a chest. She kept her head a little to one side, and she did not help. When he had finished she went on listening for a second or two, in case there was more under it." },
    { t: 'p', text: "“Okay,” she said. It was his word, flat. She had taken it off him years ago and declined to give it back. “Zero. That’s a real number.”" },
    { t: 'p', text: "“And the March thing. You’ve been carrying that since March.”" },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "“Okay. It’s out. Don’t pick it back up.” She said it as she would have said it about a splinter. She did not tell him what she thought of the lie, or of the boy who had told it. She had never once graded him, and she had been given better chances than this." },
    { t: 'p', text: "She pulled one knee up and put her chin on it." },
    { t: 'p', text: "“One question. It’s not a girl question. Is she okay? Up there, where she’s staying?”" },
    { t: 'p', text: "He thought about a picnic table, and about what had been said across it in a low voice between five o’clock and sundown. None of it was his." },
    { t: 'p', text: "“I think she’s unhappy. I told her so. What she said back is hers.”" },
    { t: 'p', text: "Hannah looked at him for some time." },
    { t: 'p', text: "“That’s the right answer,” she said. “I’m annoyed that it is.”" },
    { t: 'p', text: "“You’re not surprised. By any of it.”" },
    { t: 'p', text: "“Wes.” She almost laughed. “I’ve known since a party in November. I put my hand on your neck and you looked at a staircase.” She said it dryly, and it cost her nothing that it had not cost her already, a long time ago, and been paid. “I told you at Christmas. You told me in April, on the phone, out loud. I watched the two of you under a grandstand in the rain. I’m about the least surprised person in Hamilton County. The only news in it is that she finally said it, and that took her long enough.”" },
    { t: 'p', text: "She rubbed one eye with the heel of her hand." },
    { t: 'p', text: "“So she gets no names and I get the whole chart. Guess which one of us sleeps.”" },
    { t: 'p', text: "He laughed. It was the first time since yesterday afternoon, and it surprised him, and she looked pleased with her work." },
    { t: 'p', text: "“Okay. Summer.” She sat up straight against the rail. She held up her left hand, with *11* on the heel of it in blue ballpoint, and went down the fingers like a checklist read off the wall of a rig." },
    { t: 'p', text: "“Same as April. Both single. Talking counts as not single. I’m not your recovery room. And you tell me. That’s the one.”" },
    { t: 'p', text: "“And here’s what’s new since April. I’ve heard all of it. All of it you’re allowed to say, which I notice is most of it. I’m picking this anyway, with my eyes open, on four cups of firehouse coffee, and nobody talked me into it. I’m not waiting for anything either. Not for you to get over her. You won’t. Not for us. We don’t get back together. That’s still line one. This is you and me, at home, like it was at Christmas, because it’s good and it’s honest and I’d rather it was you than somebody I’d have to explain myself to. By the rule you’re single. She’s with somebody and you’re with nobody. I checked it while you were talking. The day either one of us isn’t, it stops. That day. Nobody’s sorry and nobody makes a speech.”" },
    { t: 'p', text: "She put the hand down." },
    { t: 'p', text: "“Carmel only. I go back to Bloomington in August, and this doesn’t get in the car.”" },
    { t: 'choice', id: 's5e01c12_terms', style: 'dialogue', prompt: "*“And you tell me. That’s the one.”*", options: [
      { tag: 'Truth', text: "“Same as April. And I tell you. Every time.”",
        fx: { flag: { s5e1Terms: 'everytime', s5HannahTerms: true }, log: "Sun May 16, the front step. Hannah said her terms: both single, Carmel only, and I tell her. I said yes. Every time." },
        blocks: [
          { t: 'p', text: "“Same as April,” he said. “And I tell you. Every time. Before you have to ask.”" },
          { t: 'p', text: "“How long before.”" },
          { t: 'p', text: "“Three days. Inside three days, every time, whoever it is.”" },
          { t: 'p', text: "She looked at him. “You already had a number.”" },
          { t: 'p', text: "“I picked it on sixty-five.”" },
          { t: 'p', text: "“Three days.” She nearly smiled. She wrote it in the air over the heel of her hand, under the eleven. “Okay. That goes in.”" }
        ] },
      { tag: 'Check', text: "“You sure you want the one where you hear everything?”",
        fx: { flag: { s5e1Terms: 'sure', s5HannahTerms: true }, log: "Sun May 16, the front step. Hannah said her terms: both single, Carmel only, and I tell her. I asked if she was sure she wanted to hear everything. She was. I said yes." },
        blocks: [
          { t: 'p', text: "“You sure you want the one where you hear everything?”" },
          { t: 'p', text: "“I’m sure I don’t want the other one.” She did not have to think about it. “Hearing it isn’t what keeps a person up. Guessing is. I can sleep on anything I’ve been told. I’ve slept on worse than you this week, and I did it in a chair.”" },
          { t: 'p', text: "She tipped her head back against the rail." },
          { t: 'p', text: "“That wasn’t an answer, by the way. I’m still waiting on yours.”" },
          { t: 'p', text: "“Yes. Same as April. All five.”" },
          { t: 'p', text: "“Okay,” said Hannah." }
        ] },
      { tag: 'Tender', text: "“Okay.” Then add one thing: “You’re not a consolation.”",
        fx: { flag: { s5e1Terms: 'consolation', s5HannahTerms: true }, log: "Sun May 16, the front step. Hannah said her terms: both single, Carmel only, and I tell her. I said okay. Then I told her she wasn't a consolation." },
        blocks: [
          { t: 'p', text: "“Okay,” he said. He meant every line of it." },
          { t: 'p', text: "Then he said the other thing. It was true, and she would never have asked for it." },
          { t: 'p', text: "“You’re not a consolation, Hannah. I want that on the chart. You’re not what I’m doing instead of something.”" },
          { t: 'p', text: "She looked at him for a moment with her chin on her knee. She did not go soft about it. She examined it as she would have examined a reading she had not expected." },
          { t: 'p', text: "“I know I’m not. I’d have caught it. I’m very good at catching it.” She pulled the lace of one boot tight. “It’s still good to hear it from the patient.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['hannah.bond'] || 0) < 24", then: [ { t: 'set', fx: { stat: { 'hannah.bond': 2 } } } ] },
    { t: 'p', text: "So it was agreed. It had taken a quarter of an hour, on a front step, with the neighbor’s sprinkler going. In April she had said that she did not want to be saying it for the first time in a driveway in June with the sprinklers on. It was May, and it was the walk and not the drive. She had got in ahead of it by two weeks." },
    { t: 'p', text: "And that was all that happened. He did not reach for her. She did not lean. There was a foot of concrete between his knee and her shoulder, and it stayed a foot." },
    { t: 'p', text: "“Not today,” Hannah said, as though he had asked. “It’s Sunday, I smell like a rig, and your dad’s about to come out for the paper.”" },
    { t: 'p', text: "She stood up. Both her knees cracked, and she swore at them mildly, by name." },
    { t: 'p', text: "“I’ll text you a Monday.”" },
    { t: 'p', text: "She meant a day. It was not going to be a number." },
    { t: 'p', text: "The front door opened behind him." },
    { t: 'p', text: "His father came out in yesterday’s khakis and his reading glasses, and went down the walk between the two of them without breaking step, as a man goes down a hospital corridor." },
    { t: 'p', text: "“Hannah.”" },
    { t: 'p', text: "“Dr. Kincaid.”" },
    { t: 'p', text: "“How was the first night.”" },
    { t: 'p', text: "“Long. Good.”" },
    { t: 'p', text: "“Hm,” said Jim Kincaid. It was the long one, which was approval. He picked the *Star* up off the drive and shook the dew from its sleeve and carried it back up the walk and into the house. He had not looked at Wes. He had not asked what an EMT trainee in uniform was doing at his curb at half past seven on a Sunday. He did not ask that kind of thing. He knew what day the crew started." },
    { t: 'p', text: "The door shut." },
    { t: 'p', text: "“He likes me,” Hannah said. “It’s the boots.”" },
    { t: 'p', text: "She took the phone out of her back pocket and thumbed it open on its hinge and shut again, once, without looking at it. She did that before she drove anywhere. Then she went down the walk and got into the Camry. The belt sang. She did not wave, and he did not expect her to. He watched the car all the way to the corner and round it. He had not always done that." },
    { t: 'p', text: "He sat on a while with the cold coffee." },
    { t: 'p', text: "He had told one person all of it, and she had weighed it and found that it was what he said it was. He felt lighter by about that much. It had changed nothing about a river. He wanted the girl who had driven north on River Road exactly as much as he had at half past ten last night, with her forehead against his. He knew now that he could say so out loud to somebody and still be let to finish his coffee." },
    { t: 'card', kind: 'time', text: "7:58 AM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "stay boring. monday.", time: 'Sun 7:58 AM' }
    ] },
    { t: 'p', text: "He went in. The house smelled of coffee and newsprint. In the hall the board had been added to while he sat outside. ***W. — HOME.*** was still there in his mother’s green felt-tip, with ***finally.*** under it, smaller, in purple. Under both, in black marker, in the capitals his father used for index cards and consent forms:" },
    { t: 'p', text: "***MON 7:00. NOBLESVILLE. BOOTS.***" },
    { t: 'card', kind: 'act', text: "END OF EPISODE ONE." },
    { t: 'card', kind: 'act', text: "Next: “Boots.”" },
    { t: 'end', summary: "Saturday a gown in a parking lot, and a house with one door. Sunday a schedule put down flat, both pages. Four calls, each one lighter and stranger than the last, and every hard sentence held for your face. Then a river, a picnic table, a bridge at sundown, and a napkin in a small slanted hand. Her forehead against yours, and two cars. A sister who noted your face and let it go. One word sent at half past one. And in the morning a car that came down the street and stopped." }
  ]
});
