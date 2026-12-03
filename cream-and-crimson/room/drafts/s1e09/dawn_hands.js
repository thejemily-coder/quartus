PART('dawn_hands', {
  title: "The Hands",
  location: "The HPER · the first-aid corner · a fire stairwell off the gym",
  time: 'Sat Nov 14, 2009 · 5:35 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Hour nine and a half. The windows up by the balcony were still black, and the gym had gone gray the way a room does when everybody in it has been awake together. Juice was vertical only in the technical sense. Isaiah was in his folding chair, on Hannah’s orders, asleep with his arms folded, exactly like a photograph on a wall in Briscoe." },
    { t: 'p', text: "Wes came in by the side door. Hannah saw him from the first-aid corner. She saw the hands before the face. She had always looked at him in that order." },
    { t: 'p', text: "She walked him to her two folding tables by the elbow of his jacket, and sat him on a cooler, and put a penlight in her teeth." },
    { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
      { t: 'p', text: "She turned both his hands over under the light, and then back. There was nothing on them. She took the penlight out of her mouth." },
      { t: 'p', text: "“I’ve heard four versions since two o’clock. In one of them you killed somebody. There isn’t a mark on you.”" },
      { t: 'p', text: "“Nobody was hit.”" },
      { t: 'p', text: "“Okay.” She said it his way, flat. She did not sound as if she thought that was the end of it." }
    ], else: [
      { t: 'if', cond: "f['incident.tier'] === 'C'", then: [
        { t: 'p', text: "She ran water from a bottle over both his hands into a basin. For a moment she said nothing. With Hannah that was a great deal." },
        { t: 'p', text: "“This one’s a mouth. That’s antibiotics, not a Band-Aid.” She did not ask whose mouth. She moved the light to the right hand, and her voice went careful. “And this one’s broken, Wes. Don’t tell me it isn’t. That’s a film and a splint, and it’s today, not Monday. I’m off at noon. I’m driving.”" }
      ], else: [
        { t: 'p', text: "She ran water from a bottle over the right hand into a basin, and looked." },
        { t: 'p', text: "“That’s a mouth. That’s antibiotics, not a Band-Aid. Student Health, Monday, eight. I’m walking Sullivan there anyway. I’ll get a group rate.”" },
        { t: 'p', text: "She did not ask whose mouth." },
        { t: 'p', text: "“If it goes red up past the wrist before Monday, it’s the ER, no argument. Keep it above your heart.”" }
      ] }
    ] },
    { t: 'p', text: "Two fingers went to his left wrist for the pulse. They stopped an inch short, as they had a week ago on the Forest steps." },
    { t: 'p', text: "“Wes. Where is it.”" },
    { t: 'p', text: "“In a car.”" },
    { t: 'p', text: "“Whose.”" },
    { t: 'p', text: "“…Caroline Whitlock’s.”" },
    { t: 'p', text: "Hannah looked at him for a while. Behind her a morale captain with no voice was trying to start a wave." },
    { t: 'p', text: "“I said I hoped she was careful with it. I meant it as a figure of speech.”" },
    { t: 'p', text: "“I know.”" },
    { t: 'p', text: "She took the pulse on bare skin, with her eyes on the Garmin." },
    { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
      { t: 'p', text: "“Eighty-eight. Sitting. Go find Dani before somebody else does.”" }
    ], else: [
      { t: 'if', cond: "f['incident.tier'] === 'C'", then: [
        { t: 'p', text: "“A hundred and eight. Sitting. Ruth Ann’s going to wrap those, and then you go find Dani before somebody else does.”" }
      ], else: [
        { t: 'p', text: "“Ninety-six. Sitting. Ruth Ann’s going to wrap that, and then you go find Dani before somebody else does.”" }
      ] }
    ] },
    { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
      { t: 'p', text: "Ruth Ann Yoder had the gauze out before she saw that there was nothing to put it on. She put it back in the box and brought him a paper cup of water instead." },
      { t: 'p', text: "“I am still afraid of you. I’d like that known.”" },
      { t: 'p', text: "“It’s known.”" },
      { t: 'p', text: "“Drink that.” She waited until he had. “They say you took your watch off.”" },
      { t: 'p', text: "“I did.”" },
      { t: 'p', text: "“And then?”" },
      { t: 'p', text: "“And then I didn’t hit him.”" },
      { t: 'p', text: "“I find that honest,” Ruth Ann said. She looked once at his left wrist, and took the empty cup away." }
    ], else: [
      { t: 'p', text: "Ruth Ann Yoder wrapped it. Gauze, then tape, quickly, with her eyes on the work. She had small square hands and she did not waste any of the roll." },
      { t: 'p', text: "“I am still afraid of you. I’d like that known.”" },
      { t: 'p', text: "“It’s known.”" },
      { t: 'p', text: "“Hold still.”" },
      { t: 'p', text: "She tore tape with her teeth." },
      { t: 'if', cond: "f['incident.tier'] === 'C'", then: [
        { t: 'p', text: "“Did the other man stop?”" },
        { t: 'p', text: "“He stopped at the first one. I did not.”" },
        { t: 'p', text: "“And then?”" },
        { t: 'p', text: "“I was stopped.”" },
        { t: 'p', text: "“I find that honest.” She pressed the last strip down. “I don’t find it anything else yet.”" }
      ], else: [
        { t: 'p', text: "“Did the other man stop?”" },
        { t: 'p', text: "“He fell.”" },
        { t: 'p', text: "“And then you stopped.”" },
        { t: 'p', text: "“I was stopped.”" },
        { t: 'p', text: "“I find that honest.”" }
      ] },
      { t: 'p', text: "She bent over the hand to check the tape, and breathed in once. Her eyes went to his left wrist, and the pale band there, and came back. She said nothing about either. She closed the box." }
    ] },
    { t: 'p', text: "Dani had seen him from the floor." },
    { t: 'p', text: "She came across it in the bandana, with glitter on one cheekbone and her FTK shirt knotted at the hip. She had a paper cup in her fist and a piece of ice in her cheek. She had been working on that cup since four. She looked at his face, and his left wrist, and his right hand, in that order." },
    { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
      { t: 'p', text: "“You lost your tenure.” A beat. “And you ain’t got a mark on you. So I heard it wrong or I heard it short.”" }
    ], else: [
      { t: 'if', cond: "f['incident.tier'] === 'C'", then: [
        { t: 'p', text: "“You lost your tenure.” A beat. “And you got a—”" },
        { t: 'p', text: "Then she saw the other one. She did not finish the joke." }
      ], else: [
        { t: 'p', text: "“You lost your tenure.” A beat. “And you got a hand.”" }
      ] }
    ] },
    { t: 'p', text: "She pushed the bar of a fire door with her hip. Behind it was a concrete stairwell with a caged bulb. The door swung shut on the music and left the bass. She sat down on the third stair, put the cup beside her, and held out both of her hands, palms up." },
    { t: 'p', text: "“I told you. You ever fight with anybody, I want the hands.”" },
    { t: 'p', text: "He sat on the stair below hers and gave them to her." },
    { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
      { t: 'p', text: "She turned them over, and back, like a cashier with a twenty. They were clean. They were also shaking a little, still, and she felt that, and closed her own around them." }
    ], else: [
      { t: 'if', cond: "f['incident.tier'] === 'C'", then: [
        { t: 'p', text: "She held them by the wrists. There was gauze on both. The right was splinted to a tongue depressor and had gone the wrong shape under it. She could not find a place to put her thumb." }
      ], else: [
        { t: 'p', text: "She turned the right one over by the wrist, above the tape, where it did not hurt." }
      ] }
    ] },
    { t: 'choice', id: 'e9c8_dani', style: 'dialogue', prompt: "*She has both your hands and she has asked for the night.*", options: [
      { tag: 'All of it', text: "All of it. In order. The stairs, the hand on your neck, the car, the question.",
        fx: { stat: { 'dani.trust': 1 }, flag: { daniTold9: 'all' }, log: "Hour ten. A stairwell. She wanted the hands." },
        blocks: [
          { t: 'if', cond: "s['dani.trust'] > 10", then: [ { t: 'set', fx: { setStat: { 'dani.trust': 10 } } } ] },
          { t: 'p', text: "He told it in order, because that was how she had taught him to. All of it. He started on Thursday." }
        ] },
      { tag: 'The facts', text: "What happened, in order. The stairs, that Whitlock drove you off the property, where the watch is. Not the hand. Not the question.",
        fx: { flag: { daniTold9: 'facts' }, log: "Hour ten. A stairwell. She wanted the hands." },
        blocks: [
          { t: 'p', text: "He told her what happened, in order, because that was how she had taught him to. There were two things in the night that were not exactly events. He left them where they were. He started on Thursday." }
        ] },
      { tag: 'The fight', text: "The fight. Sully, the stairs. Leave the car out.",
        fx: { flag: { daniTold9: 'fight', daniLiedTo: true }, log: "Hour ten. A stairwell. She wanted the hands." },
        blocks: [
          { t: 'p', text: "She had asked about a fight. He told her the fight. He started where it started, at twenty to one, with Sully." }
        ] }
    ] },
    { t: 'if', cond: "f.daniTold9 !== 'fight'", then: [
      { t: 'p', text: "He started with Brick’s truck on Thursday: the texts from across the street, the porch letters, and the hour he had picked for himself. Saturday, one o’clock, alone, when everybody who would stop it was in here dancing." },
      { t: 'p', text: "“And who’d you tell?”" },
      { t: 'p', text: "“Nobody. Not Tack. Not Colin.” He made himself finish. “Not you.”" },
      { t: 'p', text: "“Yeah, I got that from *nobody.* Keep going.”" },
    ] },
    { t: 'p', text: "He told it in order, the way she had taught him. Sully going over instead, high, for the house, with nobody to tell him what it was. “That part’s mine.” She did not interrupt, which was new." },
    { t: 'if', cond: "f.sullyRoad === 'teo'", then: [
      { t: 'p', text: "“I told Teo at the doors. All of it, in about forty seconds. He got there ahead of me.”" }
    ] },
    { t: 'if', cond: "f.sullyRoad === 'wait'", then: [
      { t: 'p', text: "“I didn’t go. Not right away. I sent Brick in by himself and I stood at those doors for fourteen minutes. By the time I got there they’d done his knee. The one with the surgery.”" },
      { t: 'p', text: "Dani shut her eyes, and opened them." }
    ] },
    { t: 'p', text: "The basement, and a wooden lambda across the back of Sully’s neck with a man leaning on it." },
    { t: 'if', cond: "f.denHit", then: [
      { t: 'p', text: "“I hit that one. Left hand, in the body. He folded up and he stayed down.”" },
      { t: 'p', text: "Her thumb moved on his wrist. She did not count that one out loud. She could tell it was not the one she was waiting for." }
    ] },
    { t: 'p', text: "Then the front stairs, and three men taking Cole Mahler up them by the arms and the belt. “He wasn’t fighting.”" },
    { t: 'p', text: "“Your door,” Dani said." },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“Not fighting how?”" },
    { t: 'p', text: "“Like he’d already been told what happens. Strickland had him by the back of the neck. I went up past them and stood at the top, in the doorway. I asked him to let go. He didn’t.”" },
    { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
      { t: 'p', text: "“I took the watch off. Myself. On their stairs.”" },
      { t: 'p', text: "“And?”" },
      { t: 'if', cond: "f.watchBackOn", then: [
        { t: 'p', text: "“And then I put it back on. In front of all of them. He let go.”" },
        { t: 'p', text: "“…You took it off and you put it *back.*” She was very still. “Carmel, that’s the best thing I ever heard, and I don’t know why I want to throw up.”" }
      ], else: [
        { t: 'p', text: "“And then I stood there. He let go.”" },
        { t: 'p', text: "“…You took it off and you *stood* there.” She was very still. “Carmel, that’s the best thing I ever heard, and I don’t know why I want to throw up.”" }
      ] }
    ], else: [
      { t: 'if', cond: "f['incident.tier'] === 'C'", then: [
        { t: 'p', text: "“I took the watch off. I felt it. Then I hit him.”" },
        { t: 'p', text: "“How many.”" },
        { t: 'p', text: "“I do not know.” He heard the contraction go, and could not get it back. “A boy on the stairs said five.”" },
        { t: 'p', text: "“Is he—”" },
        { t: 'p', text: "“Jimmy Calloway drove him. He was breathing.”" },
        { t: 'p', text: "“I said I didn’t have a drawer.” Her voice had gone up and thin. “I don’t have a *building.*”" },
        { t: 'p', text: "She was crying, and she was furious about it. She would not take either hand off his wrists to wipe her face." },
        { t: 'p', text: "“It’s glitter. It’s in my eye. Shut *up.*”" },
        { t: 'p', text: "“I didn’t—”" },
        { t: 'p', text: "“Keep *going.*”" }
      ], else: [
        { t: 'p', text: "“I took the watch off. I felt it. Then I hit him. Once.”" },
        { t: 'p', text: "“Once.”" },
        { t: 'p', text: "“I broke his nose. He went down three stairs on his back.” He looked at the tape. “There was going to be a second.”" },
        { t: 'p', text: "Her thumbs stopped on his wrist. For one breath she did nothing with her face at all." },
        { t: 'p', text: "“A second what.”" },
        { t: 'p', text: "“Hit.”" }
      ] }
    ] },
    { t: 'if', cond: "f.daniTold9 === 'all'", then: [
      { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
        { t: 'p', text: "“There’s more.”" },
        { t: 'p', text: "“’Course there is.”" },
        { t: 'p', text: "“He still had Cole by the neck. He was deciding. And Caroline Whitlock put her hand on the back of my neck.”" },
        { t: 'p', text: "The ice stopped moving in her cheek." },
        { t: 'p', text: "“Say that again.”" },
        { t: 'p', text: "He said it again." },
        { t: 'p', text: "“Before he let go.”" },
        { t: 'p', text: "“Yes.”" },
        { t: 'p', text: "“What for?”" },
        { t: 'p', text: "“I don’t know. I don’t think she does.”" }
      ], else: [
        { t: 'p', text: "“What stopped it?”" },
        { t: 'p', text: "“Caroline Whitlock put her hand on the back of my neck.”" },
        { t: 'p', text: "The ice stopped moving in her cheek." },
        { t: 'p', text: "“Say that again.”" },
        { t: 'p', text: "He said it again. It was not any easier the second time, and he did not make it shorter." },
        { t: 'p', text: "“And that worked.”" },
        { t: 'p', text: "“Yes.”" },
        { t: 'p', text: "“Tack had to take the watch,” she said. It was not a question. She did not go on to the rest of it." }
      ] },
      { t: 'p', text: "She took the ice out of her mouth. She did not put it in the cup. She held it in her fist, where it would melt. It was the third time he had ever seen her do that." },
      { t: 'p', text: "“She was in there looking for Halloran. She said I was going to walk her to her car. In front of the whole house, like I was a coat she’d come for. I walked.”" },
      { t: 'p', text: "“Then the car. The lake. Two hours, parked. She slept eleven minutes of it, sitting up. Then she let me out a block from here.”" },
      { t: 'p', text: "“Eleven.”" },
      { t: 'p', text: "“I had the watch to go by. It was in her hand.”" },
      { t: 'p', text: "Water was coming out of the bottom of Dani’s fist, a drop at a time, onto the concrete." },
      { t: 'if', cond: "f['incident.tier'] !== 'C'", then: [
        { t: 'p', text: "“I told her I was going to tell you. In the car, before I got out. All of it, and the car.”" },
        { t: 'p', text: "“What’d she say?”" },
        { t: 'p', text: "“That she’d think less of me otherwise. And to tell you the plate.”" },
        { t: 'p', text: "“Tell me the *plate.*” Dani looked up the stairwell, at the caged bulb. “Who talks like that.”" },
        { t: 'p', text: "“She does.”" },
        { t: 'p', text: "“Yeah. I met her.”" }
      ], else: [
        { t: 'p', text: "“I told her I was going to tell you. In the car, before I got out.”" },
        { t: 'p', text: "“What’d she say?”" },
        { t: 'p', text: "“*Yes. Before a website does.*”" },
        { t: 'p', text: "“Well. She can read a clock.”" }
      ] },
      { t: 'p', text: "“There’s one more. She started to ask me something. I stopped her.”" },
      { t: 'p', text: "“What was it?”" },
      { t: 'p', text: "“I don’t know. I didn’t let her get to it.”" },
      { t: 'p', text: "“How come?”" },
      { t: 'p', text: "He looked at their four hands." },
      { t: 'p', text: "“Because I’d have answered it.”" },
      { t: 'p', text: "Nothing, for the length of a morale song coming through a fire door. It had a chorus. They heard all of it." },
      { t: 'p', text: "Then Dani nodded, slowly, twice. She did it at his hands and not at him." },
      { t: 'p', text: "“…Okay.”" },
      { t: 'p', text: "“Which—”" },
      { t: 'p', text: "“Mine. That’s my okay. You can’t have it.”" }
    ] },
    { t: 'if', cond: "f.daniTold9 === 'facts'", then: [
      { t: 'if', cond: "f['incident.tier'] !== 'A'", then: [
        { t: 'p', text: "“What stopped it?”" },
        { t: 'p', text: "“…It stopped.”" },
        { t: 'p', text: "She took that. He saw her take it, like a receipt she meant to check against something later." }
      ] },
      { t: 'p', text: "“Whitlock was in the house. She was looking for Halloran. She said I was going to walk her to her car, and I walked.”" },
      { t: 'p', text: "“In front of everybody,” Dani said." },
      { t: 'p', text: "“Yes.”" },
      { t: 'p', text: "“So that’s how they’ll tell it. Halloran’s girl walked the Lambda Nu kid out.”" },
      { t: 'p', text: "“Probably.”" },
      { t: 'p', text: "“Good. Let ’em. It’s a better story than the one with a cop in it.”" },
      { t: 'p', text: "“She drove me off the property.”" },
      { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
        { t: 'p', text: "“Out to the lake. I got out and waited to be sick, and I wasn’t. My hands wouldn’t quit. I couldn’t do the buckle on the watch, so she held it. We were parked two hours. Then she let me out a block from here.”" }
      ], else: [
        { t: 'p', text: "“Out to the lake. I was sick over a guardrail. She had one of those little bottles of gin in the glovebox, and I poured it on this. I couldn’t do the buckle on the watch, so she held it. We were parked two hours. Then she let me out a block from here.”" }
      ] },
      { t: 'p', text: "“Two hours.”" },
      { t: 'p', text: "“Yes.”" },
      { t: 'p', text: "“That it?”" },
      { t: 'p', text: "“That’s what happened.”" },
      { t: 'p', text: "It was. Every word of it would hold up. He had left out a hand and half a sentence, and he had told himself they were not his to give. He noticed that he’d had to tell himself." },
      { t: 'p', text: "The ice went from one cheek to the other. “…Okay,” Dani said. It was hers. He did not ask which." }
    ] },
    { t: 'if', cond: "f.daniTold9 === 'fight'", then: [
      { t: 'if', cond: "f['incident.tier'] !== 'A'", then: [
        { t: 'p', text: "“What stopped it?”" },
        { t: 'p', text: "“…It stopped.”" },
        { t: 'p', text: "She took that." }
      ] },
      { t: 'p', text: "“Whitlock was in the house, looking for Halloran. She said I was going to walk her to her car. I walked her to her car.”" },
      { t: 'p', text: "“In front of everybody,” Dani said." },
      { t: 'p', text: "“Yes.”" },
      { t: 'p', text: "“So that’s how they’ll tell it. Halloran’s girl walked the Lambda Nu kid out.”" },
      { t: 'p', text: "“Probably.”" },
      { t: 'p', text: "“Good. Let ’em. It’s a better story than the one with a cop in it.”" },
      { t: 'p', text: "That was true as far as the curb on Jordan. He ended it at the curb. There was a road after that, and a lake, and two hours, and he left them parked where they were. He felt himself do it, the way he had felt a hand go for a buckle." },
      { t: 'p', text: "“And then here,” Dani said." },
      { t: 'p', text: "“And then here.”" },
      { t: 'p', text: "The ice went from one cheek to the other. “…Okay.”" }
    ] },
    { t: 'p', text: "And then, because she was who she was, she gave him the list. She did it out loud, with his wrists in her hands." },
    { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
      { t: 'p', text: "“I ain’t mad you went. Sully’s Sully. You were gonna go, I knew it when I said it. I’m mad I was in there doing the *line dance.*” Her voice went, and came back. “And I ain’t scared of you. I want that on the record. I’m scared of that street. They went looking for it, Carmel, and you showed ’em where it lives.”" }
    ], else: [
      { t: 'if', cond: "f['incident.tier'] === 'C'", then: [
        { t: 'p', text: "“I ain’t mad you went. Sully’s Sully. You were gonna go, I knew it when I said it. I’m mad there’s gonna be a cop. Not *some* cop. A real one, with a pen, this week. I’m mad I was in there doing the *line dance.*” Her voice went, and came back. “And I ain’t scared of you. I’m holding ’em, ain’t I? I want that on the record. I’m scared of a guy with a clipboard deciding what you are.”" }
      ], else: [
        { t: 'p', text: "“I ain’t mad you went. Sully’s Sully. You were gonna go, I knew it when I said it. I’m mad there’s some cop somewhere with a pen. I’m mad I was in there doing the *line dance.*” Her voice went, and came back. “And I ain’t scared of you. I want that on the record. I’m scared of a guy with a clipboard deciding what you are.”" }
      ] }
    ] },
    { t: 'p', text: "“I wasn’t angry,” he said. “I need you to have that part. It was the calmest I’ve ever been. I took that watch off and I knew I was doing it. I let it happen.”" },
    { t: 'p', text: "“I know.”" },
    { t: 'p', text: "“You can’t—”" },
    { t: 'p', text: "“Carmel. Last Saturday I laid a whole game of solitaire out on your back while you were in there. I know what it sounds like. I told you I ain’t scared of the quiet.” Her hands tightened. “I’m scared it’s gonna cost you everything you got, and you’re gonna stand there and let it, real polite.”" },
    { t: 'p', text: "“It makes me sick.”" },
    { t: 'p', text: "“Good. Stay sick about it. That’s the part of you I’d bail out.”" },
    { t: 'p', text: "“You said come back the same guy.”" },
    { t: 'p', text: "“Yeah.”" },
    { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
      { t: 'p', text: "She lifted his right hand and put her mouth to the third knuckle, once, without asking, the way she had the first night to a different one." }
    ], else: [
      { t: 'if', cond: "f['incident.tier'] === 'C'", then: [
        { t: 'p', text: "She bent and put her mouth to the gauze over the right hand, once, without asking, so lightly that he saw it and did not feel it. She had done that the first night, to a different knuckle." }
      ], else: [
        { t: 'p', text: "She lifted the hand and put her mouth to the tape over the third knuckle, once, without asking, the way she had the first night to a different one." }
      ] }
    ] },
    { t: 'if', cond: "f.daniTold9 === 'all'", then: [
      { t: 'p', text: "“You came back and you told me. In order. With the car in it. That’s the guy. That’s the whole guy.”" },
      { t: 'p', text: "She believed it. He could see that she did. " },
      { t: 'p', text: "She stood. She wiped her wet hand down the front of her shirt." },
      { t: 'p', text: "“Where’s the watch now?”" },
      { t: 'p', text: "“Still in her car. I left it.”" },
      { t: 'p', text: "“You *left* your grandpa in a Saab.”" },
      { t: 'p', text: "The laugh was real. It had a crack in it." },
      { t: 'p', text: "“She’ll bring it back.”" },
      { t: 'p', text: "“Oh, I know she will.”" }
    ] },
    { t: 'if', cond: "f.daniTold9 === 'facts'", then: [
      { t: 'p', text: "“You came back and you told me. In order. With the car in it. That’s the guy. That’s the whole guy.”" },
      { t: 'p', text: "He let her say *whole.* It was most of one." },
      { t: 'p', text: "She stood, and picked up her cup." },
      { t: 'p', text: "“Where’s the watch now?”" },
      { t: 'p', text: "“Still in her car. I left it.”" },
      { t: 'p', text: "“You *left* your grandpa in a Saab.”" },
      { t: 'p', text: "The laugh was real. It had a crack in it." },
      { t: 'p', text: "“She’ll bring it back.”" },
      { t: 'p', text: "“Oh, I know she will.”" }
    ] },
    { t: 'if', cond: "f.daniTold9 === 'fight'", then: [
      { t: 'p', text: "“You came back and you told me. In order. That’s the guy. That’s the whole guy.”" },
      { t: 'p', text: "She stood, and picked up her cup." },
      { t: 'p', text: "“Where’s the watch?”" },
      { t: 'p', text: "“…I took it off. It’s safe.”" },
      { t: 'p', text: "He had never before picked a word in order to get past her. He had told her hard things, and half things, and he had told her there was a door. This was the first one chosen for its fit. It was not even his word. Somebody had found it for him, after a week of checking, and sent it to his phone at 4:33 on a Sunday morning." },
      { t: 'p', text: "“Safe,” Dani said. She tried it once, like a key. “Okay. Good.”" },
      { t: 'p', text: "She believed him." }
    ] },
    { t: 'p', text: "“Go stand up. They’re doing that dance at six, and you owe a seven-year-old a juice.”" },
    { t: 'p', text: "At the fire door she stopped, with her hand on the bar and her back to him." },
    { t: 'p', text: "“Carmel. You were in the room Thursday. All the way. I noticed. I want you to know I noticed.”" },
    { t: 'p', text: "She pushed the bar and went out into the noise." }
  ],
  next: 'cut_after'
});
