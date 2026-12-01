PART('va_lot', {
  title: "Kaylee",
  location: "A parking garage off Pennsylvania Street · then State Road 37 south",
  time: "Fri Oct 2, 2009 · 12:25 PM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The check was in the folder, and Tack did not look at it again after he had looked at it once, at the window, to see that his name was spelled right. It was a Treasury check, pale green, with the eagle on it. He carried the folder out of the building the way he had carried it in, flat against his ribs." },
    { t: 'p', text: "“Three thousand,” he said, on the garage ramp. “They’ll take it back out of the first real one.”" },
    { t: 'p', text: "He sat in the Accord’s passenger seat with the door open and one boot out on the concrete, and did arithmetic with his lips, the way old women do it in church. Now and then a number got out. *Twenty-one. Four-eighty. Ninety for the truck, if the truck.* Wes sat behind the wheel and did not start the car, and did not ask what any of the numbers were, and kept his eyes on the concrete wall in front of him so that the arithmetic could have the car to itself. Somewhere on the level below, a car alarm went off, considered things, and stopped." },
    { t: 'if', cond: "f.tack === 'money'", then: [
      { t: 'p', text: "Then Tack opened the folder again and took out a photograph, and Wes knew it before it was all the way out. It was the drugstore print that had lain face-down on the top shelf of the bunker in September, with one corner curled up off the wood, and a small hand in the inch the corner showed. Tack set it on the dashboard, against the windshield, where the twenty had been." }
    ], else: [
      { t: 'p', text: "Then Tack opened the folder again and took out a photograph. It was a drugstore print, unframed, curled at one corner the way drugstore prints curl. Wes had stood in the bunker and squared four cans of soup to the edge of a shelf, and he had not seen it anywhere. Wherever it had been, it had been put where nobody would. Tack set it on the dashboard, against the windshield, where the twenty had been." }
    ] },
    { t: 'p', text: "A little girl, squinting into a lot of sun. Four, maybe. A gap between her two front teeth you could have posted a letter through. She was wearing a University of Kentucky cheerleader outfit at least two sizes too big, so that the skirt came to her shins, and she was holding one blue pom-pom over her head like a prize she had taken off someone." },
    { t: 'p', text: "“That’s mine,” Tack said. “That’s Kaylee.”" },
    { t: 'p', text: "Wes looked at the picture. He did not look at Tack. It seemed like the thing to do." },
    { t: 'p', text: "“She’s in Clarksville with her mama. Tennessee, outside Campbell. Twenty-one hundred of that’s hers.” He tapped the folder once. “And it’s two months late, and her mama’s been real decent about it. Which is worse.” A breath. “I never married Brandi. I’ll say that before you wonder it. We were nineteen, both of us, and I was getting on a plane, and we weren’t stupid enough to think a plane was a reason.”" },
    { t: 'p', text: "Wes said nothing. It was the right amount." },
    { t: 'p', text: "“They’re coming up tomorrow. For the game. I got Brandi two tickets off a boy in my lab.” He turned the photograph a quarter-inch on the dash, so it was straight to the glass. “I ain’t told the house.”" },
    { t: 'if', cond: "f.tack === 'money'", then: [
      { t: 'p', text: "“You’re the only one who’s already seen me broke.”" }
    ], else: [
      { t: 'if', cond: "f.tack === 'wait'", then: [
        { t: 'p', text: "“You drove.” A shell. “That’s all of it.”" }
      ], else: [
        { t: 'p', text: "“You put soup on a shelf and didn’t sign it.” He nodded at the dash. “I figured that was a man I could show it to.”" }
      ] }
    ] },
    { t: 'if', cond: "f.line === 'left'", then: [
      { t: 'p', text: "He said the next thing looking at the photograph, not at Wes, in exactly the same voice." },
      { t: 'p', text: "“You had somewhere to be this morning. Around two-fourteen.” A shell. “That’s yours. I ain’t asking. I’m just telling you I can count.”" },
      { t: 'p', text: "That was all. He never mentioned it again, then or later, and Wes would learn that a man who never mentions a thing again has not forgotten it. He has filed it." }
    ] },
    { t: 'p', text: "Then he looked over, for the first time since the ramp. Not at Wes. At Wes’s face, looking at the picture. He looked at it a while, the way he had looked at the line on Pennsylvania Street from the end of it." },
    { t: 'p', text: "“You got a little one at home.”" },
    { t: 'p', text: "It was not a guess." },
    { t: 'choice', id: 'e4c3_sister', prompt: "*“You got a little one at home.”*", options: [
      { tag: 'Truth', text: "“I have a sister. Nora. She’s sixteen. She set my ringtone so I’d have to think about her in public.”",
        fx: { stat: { 'tack.bond': 1 }, flag: { tackNora: true }, log: "A photograph on a dashboard." },
        blocks: [
          { t: 'p', text: "He meant to stop there." },
          { t: 'p', text: "“What’s the song?” Tack said. “On the phone.”" },
          { t: 'p', text: "“‘Mr. Brightside.’ Ninety-nine cents. She says it’s a tax on not picking up.”" },
          { t: 'p', text: "“She pick it herself?”" },
          { t: 'p', text: "“She picks everything herself. She prints in a darkroom after school. Too dark, on purpose. Says that’s how things look.” He heard himself, the voice he was using, and did not stop. “She’s funnier than me. Meaner about it.”" },
          { t: 'p', text: "“Mm,” Tack said. He was quiet for a bit. “You say her name like it’s a place. Boys over there said their towns like that. Pikeville. Hazard. Like you could drive to it if you just had the gas.”" },
          { t: 'p', text: "He left it there." }
        ] },
      { tag: 'Deflect', text: "Hand the photograph back carefully, by the edges. “She looks like she gives orders.”",
        fx: { log: "A photograph on a dashboard." },
        blocks: [
          { t: 'p', text: "“She does.” Tack took the picture back by its edges, the same way. He waited a three-count for the rest, and the rest did not come, and he nodded as if that were also an answer. “That’s all right. You drove.”" },
          { t: 'p', text: "He put the photograph back in the folder, behind the check. Then, a while later, to the windshield: “You had a look just now. Boys over there got it when somebody said the name of their town. I ain’t asking which town.”" },
          { t: 'p', text: "He left it there." }
        ] },
      { tag: 'The edge of it', text: "“A sister. My family had a thing. With her. I was part of how it got handled.”",
        fx: { stat: { 'tack.bond': 3, 'wes.exposure': 1 }, flag: { tackKnowsThing: true }, log: "A photograph on a dashboard." },
        blocks: [
          { t: 'p', text: "It was more than he had said to a man in Bloomington. It was more than he had said to a man anywhere, out loud, in a sentence with a verb in it. He heard it go out into the car and could not get it back." },
          { t: 'p', text: "Tack did not ask what thing." },
          { t: 'p', text: "“Handled.” He turned the word over like a rock he might know the name of. Then he looked out the windshield at the concrete wall of the garage. “I wrote a letter once. To a boy’s mama. Everybody said I handled it real well.”" },
          { t: 'p', text: "There was a long quiet. The car alarm downstairs went off again, and stopped again." },
          { t: 'p', text: "“You don’t owe me the rest,” Tack said. “I’ll know it when it walks in.” And then, after a while: “You say *sister* like it’s a place. Boys over there said their towns like that.”" },
          { t: 'p', text: "He left it there." }
        ] }
    ] },
    { t: 'card', kind: 'location', text: "State Road 37 south" },
    { t: 'p', text: "At ten to one, somewhere around the county line, the radio found Rio: a crowd on a beach, a noise like the ocean had won something. Tack reached over and turned it off, and ejected nothing, and pressed play on the Avetts himself. He had learned which button. The man from North Carolina picked up where he had left off, still sorry. Wes drove the speed limit the whole way, which he never did, and noticed it around Waverly, and went on doing it." },
    { t: 'p', text: "They stopped for gas in Martinsville. Wes used the twenty. Tack came out of the station with two sandwiches in plastic triangles, ham and something that called itself Swiss, and handed one across, and ate the other in the passenger seat with the door shut, in front of a person, all of it, down to the crust and the last of the crust. Then he folded the triangle flat and put it in the cup with the shells." },
    { t: 'p', text: "Wes’s phone went while he was hanging up the nozzle." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "juice says you drove a soldier to indy. say thank you from me. you eating?", time: '1:15 PM' },
      { from: 'wes', text: "yes. a bad sandwich.", time: '1:16 PM' },
      { from: 'hannah', text: "that counts.", time: '1:16 PM' }
    ] },
    { t: 'p', text: "Hannah only ever asked whether he was eating when she had heard something, and she had always heard something. He did not say thank you from her. He did not know how you would. Tack had his cap down over his eyes and the folder flat on his knee and both hands on top of it, and by Bloomington he was asleep, or doing a very good job of it, and the photograph was not on the dashboard anymore. Wes had not seen him take it down." }
  ],
  next: 'floor_friday'
});
