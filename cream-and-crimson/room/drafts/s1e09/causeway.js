PART('causeway', {
  title: "Eleven Minutes",
  location: "The Saab · North Jordan · State Road 446 south · a gravel pull-off at the north end of the Lake Monroe causeway",
  time: 'Sat Nov 14, 2009 · 1:25 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "She unlocked his door from the inside. She did not get out to do it." },
    { t: 'p', text: "“Seatbelt.”" },
    { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
      { t: 'p', text: "His hands had begun to shake somewhere on her side of the street. The tongue of the belt went everywhere but the buckle." }
    ], else: [
      { t: 'p', text: "His right hand would not close on the tongue of the belt. It had begun to swell across the knuckles, and the fingers did as they liked." }
    ] },
    { t: 'p', text: "She did not help. She sat with both hands on the wheel, at ten and two, with the engine off, and waited for him to do it left-handed. It took a while." },
    { t: 'p', text: "Across the street was a porch with no letters over it, and a dog alone on the top step." },
    { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
      { t: 'p', text: "On Zeta’s porch Jimmy Calloway stood with a telephone at his ear. He was looking at the Saab. He did not wave." }
    ], else: [
      { t: 'p', text: "On Zeta’s lawn a Grand Cherokee was backing up to the front steps, very fast, with its tailgate already open." }
    ] },
    { t: 'p', text: "The belt clicked. She turned the key." },
    { t: 'p', text: "The tape deck came on with the engine, as it always did. It was her father’s sailing tape. There was a bass line going back and forth between two notes, and a woman’s voice four bars into ‘Dreams.’" },
    { t: 'p', text: "She turned it off." },
    { t: 'p', text: "“Not tonight.”" },
    { t: 'p', text: "It was the first thing either of them had said in that car that was not an instruction." },
    { t: 'p', text: "She went east, and then south. She drove the way she wrote, under the limit and exact, with both hands. Nobody said where. They passed the mall, and the last traffic light, and came onto a two-lane with the trees close on both sides. He did not ask." },
    { t: 'p', text: "When a streetlight went over the car he looked at her right hand, on the wheel. It was the one. It looked like any hand. He kept his own in his lap, the one on top of the other, and they were not his to look at yet." },
    { t: 'p', text: "After some miles he understood that he knew the road. It went to a lake. On the lake there was a marina, and at the marina there was a man with his last name. He had known since August exactly where that was. He said nothing about that either." },
    { t: 'p', text: "“Pull over,” he said. “Please.”" },
    { t: 'p', text: "There was a gravel apron where the causeway began. Black water lay on both sides of the road. One sodium light stood on a pole." },
    { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
      { t: 'p', text: "He got out and stood at the guardrail with both hands on the cold steel, and waited to be sick. He was not. Nobody had been hit. His stomach had been told so and did not believe it." }
    ], else: [
      { t: 'if', cond: "f['incident.tier'] === 'C'", then: [
        { t: 'p', text: "He got out and was sick over the guardrail again. There was nothing left to be sick with, and it went on anyway. He had his left forearm on the cold steel, and he held both hands out past the rail, away from himself." }
      ], else: [
        { t: 'p', text: "He got out and was sick over the guardrail, twice. He had his left hand on the cold steel. He held the right one out away from his body, as if it belonged to somebody else. He could still hear the sound. It had been a small sound. That was the part he could not get past: how small it was, and how easy." }
      ] }
    ] },
    { t: 'p', text: "She stayed in the car. She left the headlights on, so that he could see the rail. That was all she did. He knew it had been chosen." },
    { t: 'if', cond: "f['incident.tier'] !== 'A'", then: [
      { t: 'p', text: "When he got back in, the glovebox was open. It held an owner’s manual, a tire gauge, a stack of cocktail napkins with a crowned boar on them, and one miniature bottle of gin." },
      { t: 'p', text: "“It was a favor at a function. I don’t drink gin. I keep meaning to throw it away.”" },
      { t: 'p', text: "“Do not.”" },
      { t: 'p', text: "“No.”" },
      { t: 'p', text: "She set the bottle and four napkins on the console between them, on his side of the gearshift. She put her hands back on the wheel." },
      { t: 'p', text: "“Over the cut, not the napkin. Then the napkin. Then again.”" },
      { t: 'if', cond: "f['incident.tier'] === 'C'", then: [
        { t: 'p', text: "Both hands wanted it. He could not hold the bottle in the right. He poured with the left, over the right, and then there was the left to do and nothing to do it with." },
        { t: 'p', text: "She did not reach across. “Put it between your knees. Tip the hand to it. Now. Stop. The napkin. Again.”" },
        { t: 'p', text: "He did as he was told. It was like putting his hands into a light socket. Hers stayed on the wheel the whole time. She held it the way you hold the rail of a boat." }
      ], else: [
        { t: 'p', text: "He did it himself. He got the cap off with his teeth and his left hand. It was like putting his knuckle into a light socket." },
        { t: 'p', text: "She looked at it from where she sat. “That’s a tooth.”" },
        { t: 'p', text: "“Yes.”" },
        { t: 'p', text: "“Whose?”" },
        { t: 'p', text: "“…The president’s.”" },
        { t: 'p', text: "“Then it’s a clean one. He flosses. He’s told me. At length.”" },
        { t: 'p', text: "The laugh surprised both of them. It was short, and it was horrible, and it was real. It was over almost before it was out. The car smelled of juniper." }
      ] }
    ] },
    { t: 'if', cond: "f.watchBackOn", then: [
      { t: 'p', text: "The Hamilton was on his wrist. He had put it there himself, on a staircase, in front of everybody. It had weighed nothing then. He could not stand the weight of it now. He undid the buckle, and knew that he was doing it, and put the watch in his pocket. That took three tries." }
    ] },
    { t: 'choice', id: 'e9m4_watch', style: 'action', prompt: "*It is in your pocket and your wrist is cold. You cannot do up a buckle.*", options: [
      { tag: 'Ask', text: "Hold it out. “Would you hold this.”",
        fx: { flag: { watchGiven: 'asked' } },
        blocks: [
          { t: 'p', text: "He took it out by the end of the strap and held it over the console." },
          { t: 'p', text: "“Would you hold this.”" },
          { t: 'p', text: "She took it by the other end of the strap. Her fingers did not come near his. It was done the way a scalpel is passed." },
          { t: 'p', text: "“Until when?”" },
          { t: 'p', text: "“I do not know.”" },
          { t: 'p', text: "“Then until you do.”" }
        ] },
      { tag: 'Try', text: "Try to put it on. Fail.",
        fx: { flag: { watchGiven: 'tried' } },
        blocks: [
          { t: 'p', text: "He tried three times. The strap went around the wrist. The pin would not find the hole. It skated on the leather, and found the wrong one, and came out." },
          { t: 'p', text: "“Give it here. I can’t watch you do that.”" },
          { t: 'p', text: "He set it on the console. She picked it up from there." }
        ] },
      { tag: 'Keep', text: "Leave it in your pocket.",
        fx: { flag: { watchGiven: 'kept' } },
        blocks: [
          { t: 'p', text: "“Where is it?”" },
          { t: 'p', text: "“Pocket.”" },
          { t: 'p', text: "“Take it out of your pocket. I’d like to see what all the fuss is.”" },
          { t: 'p', text: "He put it on the console. She picked it up, and turned it over, and read the back." },
          { t: 'p', text: "“There’s a year on it.”" },
          { t: 'p', text: "“Yes.”" },
          { t: 'p', text: "She went on holding it. Neither of them mentioned that." }
        ] }
    ] },
    { t: 'p', text: "She had it in her right hand, in her lap, face up." },
    { t: 'p', text: "“It’s heavier than it looks.”" },
    { t: 'p', text: "“It is my grandfather’s.”" },
    { t: 'p', text: "He had never told her that. She did not write it down." },
    { t: 'p', text: "“You’re still doing that.”" },
    { t: 'p', text: "“Doing what.”" },
    { t: 'p', text: "“Talking like a subpoena.”" },
    { t: 'p', text: "“I am aware.”" },
    { t: 'p', text: "“When does it stop?”" },
    { t: 'p', text: "“When the hand does.”" },
    { t: 'p', text: "“Which hand?”" },
    { t: 'p', text: "He held up both. Both were shaking. It was not the cold. The heater was on." },
    { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
      { t: 'p', text: "“Nobody was hit,” she said." },
      { t: 'p', text: "“No.”" },
      { t: 'p', text: "“Then why—”" },
      { t: 'p', text: "“Because I took it off.”" }
    ] },
    { t: 'p', text: "She clicked the dome light on, and looked once at the clock on the dash. They had been parked most of an hour. She took the black notebook out of the door pocket and slid the elastic off, and wrote one line in the tiny hand." },
    { t: 'p', text: "“What is that.”" },
    { t: 'p', text: "“Two forty-one. When you held them up. I’ll put down when it stops. Somebody ought to keep it. You were busy.”" },
    { t: 'p', text: "He looked at the windshield for a while. The sodium light made the hood the color of a bad tooth." },
    { t: 'p', text: "“I felt it,” he said. “My hand. Tack told me I do it, and I had never once felt it. Tonight I stood there and felt it go for the buckle. I knew whose hand it was. And I let it.”" },
    { t: 'p', text: "“Could you have stopped it?”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“Did you want to?”" },
    { t: 'p', text: "It was a long time. The heater ticked." },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Thank you.”" },
    { t: 'p', text: "“For what?”" },
    { t: 'p', text: "“For not saying yes.”" },
    { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
      { t: 'p', text: "“I took it off. Me. And then I put my body in a doorway and said good night. I do not know which of those was me.”" },
      { t: 'if', cond: "f.watchBackOn", then: [
        { t: 'p', text: "He looked at the watch in her lap. “I put it back on. I have never seen anyone do that. I did not know it went that direction.”" }
      ] },
      { t: 'p', text: "“Both of them were on the stairs,” she said. “I counted one man.”" },
      { t: 'p', text: "“I was happy, up there. For about a second, when it came off. I want that understood. It makes me sick, and it was the best second of the night.”" },
      { t: 'p', text: "She did not tell him otherwise. She did not write that down either." },
      { t: 'p', text: "“He called me a psycho. In front of four men. He said it the way a doctor says a thing.”" },
      { t: 'p', text: "“He said it going down the stairs. A man who is sure of a word says it facing you.”" },
      { t: 'p', text: "“It will be on a website by breakfast.”" },
      { t: 'p', text: "“Probably. Garrett has a gift for reading people. He’s told me. At length. He then called me Catherine.”" },
      { t: 'p', text: "The laugh surprised both of them. It was short, and it was horrible, and it was real, and it was over almost before it was out." },
      { t: 'p', text: "“I am afraid he is right,” he said. “I am saying that so that somebody has heard it.”" },
      { t: 'p', text: "“Somebody has.”" },
      { t: 'p', text: "“My sister reads that website.”" },
      { t: 'p', text: "She did not say it would be all right." },
      { t: 'p', text: "“Then she’ll want it from you before she gets it from them.”" }
    ], else: [
      { t: 'if', cond: "f['incident.tier'] === 'C'", then: [
        { t: 'p', text: "He looked at his hands under the dome light, with the napkins going brown on them." },
        { t: 'p', text: "“I do not know how many. I have a list, and it stops at five, and I do not know that five was the last.”" },
        { t: 'p', text: "“It was the last. I was there.”" },
        { t: 'p', text: "“Was he—”" },
        { t: 'p', text: "“Breathing. Loudly. James had his head.”" },
        { t: 'p', text: "“The second one to the ribs was easier than the first. I noticed that while I was doing it. I noticed it the way you notice the time.” He turned his face to the side window. “He had stopped covering up. I saw that he had. It is on the list. It makes me sick, and I was not sick while I was doing it. I was the calmest I have ever been.”" },
        { t: 'p', text: "She did not tell him that he was not. She did not write it down. She let it be said in the car, and it stayed said." },
        { t: 'p', text: "“They are going to arrest me.”" },
        { t: 'p', text: "“There will be a police officer. I don’t know what day. When he comes you will say one sentence, and it will be that you’d like to telephone your father. Say it back to me.”" },
        { t: 'p', text: "“I would like to telephone my father.”" },
        { t: 'p', text: "“Again.”" },
        { t: 'p', text: "He said it again. His voice was not good on the last word." },
        { t: 'p', text: "“I am afraid,” he said. “Of that. And of the other thing. That it works on me. That it is the best my head ever works.”" },
        { t: 'p', text: "“I know which thing.”" },
        { t: 'p', text: "“My sister reads that website.”" },
        { t: 'p', text: "She did not say it would be all right." },
        { t: 'p', text: "“Then she’ll want it from you before she gets it from them.”" }
      ], else: [
        { t: 'p', text: "He looked at his right hand under the dome light, with the napkin going brown on it." },
        { t: 'p', text: "“There was a second one. It was already going. I was not angry. I want that understood. I have never in my life been as calm as I was on those stairs. That is the part that—”" },
        { t: 'p', text: "He did not finish it. She did not finish it for him. She had the end of that sentence already. He had said it into a telephone six nights ago." },
        { t: 'p', text: "“He pulled his knees up,” he said. “When I walked past him. The way my brother does when he is asleep. He is eleven.” He looked at the hand. “I heard his nose go. It makes me sick. I do not know yet if it is the sorry kind.”" },
        { t: 'p', text: "She did not tell him which. She did not write it down. She let it be said in the car, and it stayed said." },
        { t: 'p', text: "“He is going to the police.”" },
        { t: 'p', text: "“He is going to a hospital, with a story about why three men were carrying a freshman up a staircase at one in the morning. I’d like to read that story. I’d like to *edit* it.”" },
        { t: 'p', text: "“Cole.”" },
        { t: 'p', text: "“Mr. Mahler walked down those stairs on his own feet. I saw that. It is the only thing in that house I would swear to.”" },
        { t: 'p', text: "“I am afraid,” he said. “Of the police. And of the other thing. That it works on me.”" },
        { t: 'p', text: "“I know which thing.”" },
        { t: 'p', text: "“My sister reads that website.”" },
        { t: 'p', text: "She did not say it would be all right." },
        { t: 'p', text: "“Then she’ll want it from you before she gets it from them.”" }
      ] }
    ] },
    { t: 'p', text: "A while went by with only the heater in it." },
    { t: 'p', text: "“You were not afraid,” he said." },
    { t: 'p', text: "“Is that a question?”" },
    { t: 'p', text: "“A statement.”" },
    { t: 'if', cond: "f['incident.tier'] === 'C'", then: [
      { t: 'p', text: "“…Received.” Her voice went, once, in the middle of the word, and came back for the end of it." }
    ], else: [
      { t: 'p', text: "“Received.”" }
    ] },
    { t: 'p', text: "Nothing else came with it. He waited, and nothing did." },
    { t: 'p', text: "“You went up the stairs.”" },
    { t: 'p', text: "“I did.”" },
    { t: 'p', text: "“You do not go upstairs in that house.”" },
    { t: 'p', text: "“Is that a statement?”" },
    { t: 'p', text: "“It is an observation.”" },
    { t: 'p', text: "“Noted.”" },
    { t: 'p', text: "She looked at the water. She did not explain. He had a door of his own, and he did not ask." },
    { t: 'p', text: "“You put your hand—”" },
    { t: 'p', text: "“I know where I put it.”" },
    { t: 'p', text: "“Rule six.”" },
    { t: 'p', text: "“Rule six is suspended for emergencies. It has been un-suspended. It’s in the supplement.”" },
    { t: 'p', text: "Her hands had not left the wheel since Jordan Avenue, except for a pen and a watch. The watch was in her lap. The hands were at ten and two, in a parked car, with the engine running." },
    { t: 'p', text: "“It is going to cost you.”" },
    { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
      { t: 'p', text: "“It’s cost me a column.”" },
      { t: 'p', text: "He knew which. A senior with a pink BlackBerry kept it. She had told him on a porch in October that she needed it empty until January." }
    ], else: [
      { t: 'p', text: "She turned her left wrist to the dome light. There was a rust-brown smear on the camel cuff, the size of a thumbprint." },
      { t: 'p', text: "“It’s cost me a cuff.”" },
      { t: 'p', text: "“And a column.”" },
      { t: 'p', text: "A senior with a pink BlackBerry kept it. She had told him on a porch in October that she needed it empty until January." },
      { t: 'p', text: "“…Yes.”" }
    ] },
    { t: 'p', text: "“Caroline. I am—”" },
    { t: 'p', text: "“Don’t. It’s a word. People use it to feel better. You don’t get to feel better yet and neither do I.”" },
    { t: 'p', text: "He took that. It was fair, and it was the only thing all night that had been." },
    { t: 'p', text: "“The desk may want to revisit a word,” he said. “From Sunday.”" },
    { t: 'p', text: "“The desk doesn’t correct on the night. The desk sleeps on things.”" },
    { t: 'p', text: "“You have not slept since Thursday.”" },
    { t: 'p', text: "“Then the desk will be late.”" },
    { t: 'p', text: "She had sent that word six nights ago, with a time on it, before she had seen anything. Now she had seen it. She did not take the word back. She did not say it again either." },
    { t: 'p', text: "His hands stopped. She saw it before he did. She looked at the watch in her lap, and uncapped the pen, and wrote the time under the other one." },
    { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
      { t: 'p', text: "“Two fifty-two,” she said." }
    ], else: [
      { t: 'if', cond: "f['incident.tier'] === 'C'", then: [
        { t: 'p', text: "“Three thirty-one,” she said." }
      ], else: [
        { t: 'p', text: "“Three-oh-six,” she said." }
      ] }
    ] },
    { t: 'p', text: "She turned to the inside of the back cover, to check it against something. For about as long as it takes to read a road sign from a moving car, there was a rectangle of newsprint taped there. It was yellowed, and one column wide: a block of small type under a darker line that he could not read by a dome light. The corners had gone soft from being opened to. Then the cover was shut and the elastic was on." },
    { t: 'p', text: "He had no idea what he had seen. He did not ask about that either." },
    { t: 'p', text: "It was quiet. There was the heater, and the black water. The sodium light made the inside of the car the color of an old photograph. She was looking straight ahead through the windshield. When her voice came it was the small one, the one from a fire stair in August, and there was the half beat in front of it that there had always been." },
    { t: 'p', text: "“Off the record—”" },
    { t: 'choice', id: 'e9c7_otr', style: 'dialogue', prompt: "*She has started the sentence. She has not asked the question yet.*", options: [
      { tag: 'Stop it', text: "“Don’t. Not tonight. I’d answer.”",
        fx: { stat: { 'wes.want': 1 }, flag: { causeway: 'answer' }, log: "A causeway. Two forty-one to three-oh-six. A question you did not let her ask." },
        blocks: [
          { t: 'p', text: "“Don’t,” he said. “Not tonight. I’d answer.”" },
          { t: 'p', text: "There were two contractions in it. His voice had come back with his hands, and neither of them remarked on it." },
          { t: 'p', text: "She did not move for a long time. Her hands were on the wheel, and the knuckles were a different color." },
          { t: 'p', text: "“…Received.”" },
          { t: 'p', text: "It was the smallest he had ever heard it." },
        ] },
      { tag: 'Just stop it', text: "“Don’t.”",
        fx: { flag: { causeway: 'dont' }, log: "A causeway. Two forty-one to three-oh-six. A question you did not let her ask." },
        blocks: [
          { t: 'p', text: "“Don’t.”" },
          { t: 'p', text: "She kept her eyes on the windshield. “Is that a forfeit?”" },
          { t: 'p', text: "“It is a don’t.”" },
          { t: 'p', text: "“On what grounds?”" },
          { t: 'p', text: "“…Tonight.”" },
          { t: 'p', text: "She accepted it as she would a ruling she meant to appeal." },
          { t: 'p', text: "“Noted.”" },
          { t: 'p', text: "He had stopped it, and he had kept the reason. She would be a long time over the reason." }
        ] },
      { text: "“Ask.”", cond: "false", lockedHint: "Not tonight. Not like this. Not while somebody is holding his Saturdays." }
    ] },
    { t: 'if', cond: "s['wes.want'] > 10", then: [ { t: 'set', fx: { setStat: { 'wes.want': 10 } } } ] },
    { t: 'p', text: "After it there was a silence with a floor in it. A person could have stood on it." },
    { t: 'p', text: "“That’s the first time you’ve refused one before it was asked.”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“It isn’t in the rules.”" },
    { t: 'p', text: "“Add it.”" },
    { t: 'p', text: "“Rule nine.”" },
    { t: 'p', text: "“What is rule nine?”" },
    { t: 'p', text: "“You just said it.”" },
    { t: 'p', text: "She capped the pen. She put the notebook back in the door pocket, and turned off the dome light, and the water came back into the windows." },
    { t: 'p', text: "“I’m going to shut my eyes,” she said. “For the length of a paragraph.”" },
    { t: 'p', text: "She was asleep before the sentence was quite over. She slept upright in the driver’s seat, with her head back against the rest and her mouth a little open. Her face had tipped a few degrees toward her own window. His grandfather’s watch lay loosely in her right hand, in her lap, face up." },
    { t: 'p', text: "He did not move. He did not look at her for long. His hand hurt in time with something, and he did not turn the light on to see. He looked at the watch, upside down, and read it." },
    { t: 'if', cond: "f['incident.tier'] === 'C'", then: [
      { t: 'p', text: "It was 3:44." },
      { t: 'p', text: "A truck crossed the causeway going south. Its lights went over both of them, and she did not wake. He counted its axles. He had nothing else that he could stand to count." },
      { t: 'p', text: "At 3:55 her hand tightened on the strap. She was back all at once, like a person coming up from under water." }
    ], else: [
      { t: 'p', text: "It was 3:19." },
      { t: 'p', text: "A truck crossed the causeway going south. Its lights went over both of them, and she did not wake. He counted its axles. He had nothing else that he could stand to count." },
      { t: 'p', text: "At 3:30 her hand tightened on the strap. She was back all at once, like a person coming up from under water." }
    ] },
    { t: 'p', text: "“How long.”" },
    { t: 'p', text: "“Eleven minutes.”" },
    { t: 'p', text: "“You timed it.”" },
    { t: 'p', text: "“You are holding the instrument.”" },
    { t: 'p', text: "The honk. It was the real one, and it was half of it. She caught the rest in her free hand and held it there, with her eyes shut, until it had gone back down." },
    { t: 'p', text: "She started the car. The tape deck came on. She turned it off again, and did not say anything that time." },
    { t: 'p', text: "They went north. He did not see what she had done with the watch, and he did not look for it. Her hands were on the wheel." },
    { t: 'p', text: "Near town he said it. He said it plainly, so that it had been said in the car and not afterward." },
    { t: 'if', cond: "f['incident.tier'] === 'C'", then: [
      { t: 'p', text: "“I am going to tell Dani. All of it. Tonight. The car too.”" },
      { t: 'p', text: "“Yes. Before a website does.” A light went by overhead and was gone. “It’s a car, Kincaid. It has a license plate. Tell her the plate.”" }
    ], else: [
      { t: 'p', text: "“I’m going to tell Dani all of this. Tonight. The car too.”" },
      { t: 'p', text: "“I should think less of you otherwise.” A light went by overhead and was gone. “It’s a car, Kincaid. It has a license plate. Tell her the plate.”" }
    ] },
    { t: 'p', text: "On Seventh Street she stopped under a tree, a block short of the HPER doors. There was bass coming out of the building. Two thousand people were in there, standing up for children, and had been all night." },
    { t: 'p', text: "“The desk doesn’t deliver to doors.”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "He undid the belt left-handed and got out. He thanked her for the ride, as he would have thanked anybody." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "The Saab went. It signaled at the corner, with nobody behind it." },
    { t: 'set', fx: { flag: { watchInSaab: true } } },
    { t: 'p', text: "He was forty feet along the sidewalk before his right hand went to his left wrist, of its own accord, and found skin." },
    { t: 'p', text: "He did not go after the car. She had not offered. A man in a Kentucky hat had kept it a day once, so that he would feel where it was not." }
  ],
  next: 'cut_cuff'
});
