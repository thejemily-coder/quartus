// S6E05 night_twelve — "Night Twelve" — TIER-1 ★ · EXPLICIT (S6E05-8: PIPER NIGHT 12; S6E05-18: quieter than usual). Group B. sc 17, target 2,100 incl. the cutaway.
// Sat Oct 2, 2010, 12:45–2:00 AM, Sigma Theta Rho, the second floor back (Jo out). Cutaway (Piper POV) 3:00 AM, the fire escape.
// m13 s6e05m13_dani (agree | counsel) on the iron -> s6e5DaniText (new color flag; the sheet's s6e5Dani belongs to the cooler in sc 14).
// Heat 5, quiet: she does not narrate, which she always does; eyes open; slower; she holds his face still once. A condom from the PIT tin.
//   Her two catchphrases are simply not said tonight; the page does not point at either.
// After: "Don't say anything nice. I'll think it's part of the practice." He says nothing. Asleep by two.
// Cutaway: she calls the porch in the booth voice and stops before the finish. No name in the call; no thought that anything is physical; no answer; no sixth rule.
// piper.spark +1 (guarded < 30). Flag s6PiperTwelve. Both adults (she is 19, stated).
PART('night_twelve', {
  title: "Night Twelve",
  location: "Bloomington · Sigma Theta Rho, the second floor back",
  time: 'Sat Oct 2, 2010 · 12:45 AM',
  pov: 'wes',
  heat: 5,
  blocks: [
    { t: 'p', text: "She parked in the alley and they went up the iron, as they always did. She opened the padlock in the dark with three turns of her thumb. On the landing, while she worked her own window up, his phone went against his leg." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
      { from: 'dani', text: "ur friend piper is nice. too nice for u. thats a compliment to her.", time: 'Sat 12:44 AM' }
    ] },
    { t: 'choice', id: 's6e05m13_dani', style: 'phone', app: 'sms', thread: 'Dani (5)', time: 'Sat 12:45 AM', prompt: "*too nice for u. thats a compliment to her.*", options: [
      { tag: 'Agree', text: "*agreed.*", sms: "agreed.",
        fx: { flag: { s6e5DaniText: 'agree' }, log: "Sat Oct 2. Dani texted that Piper was nice, and too nice for me. I agreed." },
        blocks: [
          { t: 'p', text: "Nothing came back. From Dani that was a ruling in his favor." }
        ] },
      { tag: 'Deflect', text: "*noted, counsel.*", sms: "noted, counsel.",
        fx: { flag: { s6e5DaniText: 'counsel' }, log: "Sat Oct 2. Dani texted that Piper was nice, and too nice for me. I called her counsel, and she told me not to." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
            { from: 'dani', text: "dont call me that. thats hers.", time: 'Sat 12:46 AM' }
          ] },
          { t: 'p', text: "He read it and put the phone away, face in, as a man puts away a thing he has been correctly told." }
        ] }
    ] },
    { t: 'p', text: "The window went up. Piper went in over the sill and he went in after her." },
    { t: 'p', text: "Jo was out; Jo’s side was made. Piper’s side was as she had left it at six, when she had thought she was going to a movie. The rosters from the soccer game were still taped to the closet door with the stresses pencilled in. Her headphones hung on the neck of the lamp. The flag was on the wall over the bed, and the red coffee can was on the sill, and beside it the phone lay face down, where she had left it on purpose so as to watch one thing for two hours without it." },
    { t: 'p', text: "She turned the lamp on. She did not turn on anything else. She took the red jacket off and hung it on the closet door over the rosters, and stood with her back to him for a second, looking at it." },
    { t: 'p', text: "He took the Hamilton off and set it face up on the sill, by the can." },
    { t: 'p', text: "She was nineteen, and she had been talking for about eighteen of those years, and she had talked through every one of the eleven nights before this one. She had called his buttons like a pit stop. She had said hello to parts of him. She had counted laps out loud and lost the count and blamed the feed. He was used to being told, in a voice built for a grandstand, exactly how he was doing." },
    { t: 'p', text: "Tonight she came across the room and put her hands flat on his chest, and looked at them there." },
    { t: 'p', text: "“You don’t have to,” he began." },
    { t: 'p', text: "“I know what I don’t have to,” Piper said. “I drove.”" },
    { t: 'p', text: "It was the last whole sentence either of them said for an hour." },
    { t: 'p', text: "She kissed him. It was slow, and she kept her eyes open for the first of it, which she did not usually do. He could see the lamp in them. She undid his shirt a button at a time, from the top, without calling one. She pushed it back off his shoulders and put her mouth on his collarbone, and then on the place below it, and stayed there a moment with her forehead against him, breathing. He put his hand on the back of her head. Her hair was soft at the roots where the brown was coming in." },
    { t: 'p', text: "She took off her own shirt and what was under it. She got her jeans open and pushed them down and stepped out of them, and stood in front of him bare in the lamplight, small and freckled across the shoulders, with her arms at her sides. She was not making anything of it. She waited while he got the rest of his own things off, and she watched him do it, steadily. He felt more looked at than he had in the eleven nights put together." },
    { t: 'p', text: "They lay down on the narrow bed on their sides, facing each other." },
    { t: 'p', text: "He touched her. He ran his hand down her side and over her hip and between her legs, and she lifted her knee to let him. She was wet. He slid his fingers along her, slowly, and then into her, two of them, and brought his thumb up onto her clit and kept it there. She let out a breath that shook. She did not shut her eyes. She kept them on his the whole time. He watched everything he did arrive in her face a half second after he did it: her mouth coming open, the line between her eyebrows, the color going up her throat. She put her hand around his wrist. She did not steer him. She only held on to it." },
    { t: 'p', text: "She came like that, quietly, against his hand. Her whole body pulled in toward him, and her fingers went tight on his wrist, and she made one small sound in the back of her throat that was not a word. She did not call it. Her eyes went unfocused for a second and then came back to him." },
    { t: 'p', text: "After a while she reached behind her to the sill. She got the lid off the can without looking. She tore the packet with her fingers and not her teeth, and rolled the condom down over him with both hands, carefully, watching what she was doing. Then she put her leg over his hip and drew him in." },
    { t: 'p', text: "He went into her on their sides like that, face to face, slowly, as deep as the angle allowed, and she closed her eyes for exactly as long as that took and opened them again. They moved together without much room and without any hurry. He had one arm under her neck. His other hand was on the small of her back, holding her against him. She was hot and close around him, and every time he pushed into her she pressed back to meet it, and her breath came out against his mouth." },
    { t: 'p', text: "Then she pushed at his shoulder, and he rolled onto his back and brought her over with him. She sat up on him. She took him all the way in and stayed there, not moving, with her hands on his ribs and her head down, getting her breath. When she moved it was slow, a long deliberate roll of her hips, forward and back, as if she were learning the shape of it for some later purpose. He held her thighs. He watched her. Her lips were parted and she was looking at him as she had looked at the streetlight." },
    { t: 'p', text: "Once she stopped altogether." },
    { t: 'p', text: "She leaned down over him, with him still deep in her, and took his face in both her hands and held it still. Her thumbs were on his cheekbones. She turned his head a little toward the lamp, like a person checking a thing against the light, and looked at him for a long moment, at his eyes and then his mouth and then his eyes. He did not know what she was looking for. He let her look. He had not let many people." },
    { t: 'p', text: "Whatever it was, she either found it or did not. She kissed him once, hard, and sat back up, and began to move again, faster now, grinding down against him at the bottom of every stroke. He put his thumb where she wanted it without being told. Her breathing broke up. Her hands closed on his forearms. She came a second time with her head thrown back and her whole body clenched tight around his cock, shuddering, and she said nothing, not his name and not the other one she had for him. He felt her pulse through all of it. He came a moment after, up into her, holding her hips down against him with both hands while it took him." },
    { t: 'p', text: "She folded down onto his chest. Neither of them said anything." },
    { t: 'if', cond: "(s['piper.spark'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'piper.spark': 1 } } } ] },
    { t: 'set', fx: { flag: { s6PiperTwelve: true } } },
    { t: 'card', kind: 'time', text: "1:40 AM" },
    { t: 'p', text: "She had turned the lamp off at some point. The room had the light from the alley in it, through the blind, in thin gray bars." },
    { t: 'p', text: "She lay with her head on his arm and one leg over both of his. She had not told him to find his socks. He had told somebody he would be back by morning, and nobody in this room had said anything different. On the sill his watch ticked beside her phone. Down the hall a door shut and somebody ran water. The house had a hundred and ten girls in it, and tonight all of them seemed to be somewhere else." },
    { t: 'p', text: "He was thinking about what to say. He had the feeling that the night was owed something, and he had begun to line it up." },
    { t: 'p', text: "“Don’t say anything nice,” Piper said, into his arm. “I’ll think it’s part of the practice.”" },
    { t: 'p', text: "He said nothing." },
    { t: 'p', text: "She laughed once into his shoulder, a short, real one that he felt more than heard. Then she moved her head to a better place on his arm and was quiet. She did not answer anything. He had not thought she would, and he found that he was not waiting for it. He was only lying in a narrow bed on the second floor of a house on probation, next to somebody who had heard all of it at a curb and had told him to get in the car." },
    { t: 'p', text: "He was asleep by two." },
    { t: 'card', kind: 'time', text: "3:00 AM · the fire escape" },
    { t: 'p', text: "Piper sat on the grating with her knees up inside a Speedway sweatshirt and her bare feet on the cold iron." },
    { t: 'p', text: "Below her the alley was empty. A cat was working along the top of the dumpster enclosure. Behind her, through the open window, she could hear him breathing, slow and even, like a car left idling by somebody who trusted the neighborhood." },
    { t: 'p', text: "There was a thing she did with anything she had to understand. She had done it as a kid in a shop with the radio on, and with a soccer game eight days ago. She called it." },
    { t: 'p', text: "“Okay,” she said, under her breath, in the booth voice, low and quick, for one listener. “We’re on the porch. It’s five after ten, the grill’s lit, we’ve got about twenty people and one plate of bratwurst. Screen door closes, stage left. And here she comes, green sweater, crossing left to right, she is *not* in a hurry, folks, she has never been in a hurry in her life.” She wet her lips. “Hand goes on the forearm. Stays there. She takes the plate. She takes it right out of his hand, and he lets her, nobody on this porch even looks up. She eats off it. She gives it back. She says a thing. He laughs.”" },
    { t: 'p', text: "The cat stopped on the wall and looked up at the voice." },
    { t: 'p', text: "“And you can see it now from up here, you couldn’t see it till she moved. He’s turned. He’s been turned the whole—”" },
    { t: 'p', text: "She stopped." },
    { t: 'p', text: "She knew how the call ended. She had known for half a sentence. It ended the way every call ended, with a number and a name and the word *final*, and a booth did not get to hold that word back because it liked one of the cars. But a booth could go to break. She was not ready to be the one who said it. Not at three in the morning, in her bare feet, to a cat." },
    { t: 'p', text: "She sat a while longer. Then she got up off the grating and went back in over the sill." },
    { t: 'p', text: "He had not moved. He was on his back with one arm out across the place where she had been. She looked at the arm. She got in on the cold side, by the wall, and lay there with her eyes open, thinking, with him in the room." }
  ],
  next: 'stinger'
});
