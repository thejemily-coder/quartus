PART('end_dani', {
  title: "Think About It",
  location: "Briscoe Quad · the Center Desk, the north stairwell, the fifth floor",
  time: "Thu Aug 27, 2009 · 1:28 AM",
  pov: 'wes',
  heat: 3,
  blocks: [
    { t: 'phone', app: 'sms', owner: 'wes', thread: '(219) 555-0148', items: [
      { from: '(219) 555-0148', text: 'turn around', time: '1:26 AM' }
    ] },
    { t: 'p', text: "He turned around. Through the glass doors, across forty feet of lobby carpet the color of a wet basement, the desk lamp was still on, and under it Dani Castellano was standing on the rung of her stool with the Razr held up over her head, screen out, like a cop with a badge." },
    { t: 'p', text: "She pointed at him. Then she pointed at the floor in front of the desk. Then she sat back down and crossed her arms, in case he had missed any of it." },
    { t: 'p', text: "The lobby at one-thirty in the morning was a different country. The vending machine by the mailroom hummed one long note. Behind the desk, in the little office with the door propped open, a sophomore in a Halo 3 shirt had an Xbox 360 hooked up to the ancient staff TV and was steering a Madden linebacker with the concentration of a surgeon. He did not look up when the doors opened." },
    { t: 'p', text: "“Ninety minutes,” Dani said, before Wes had reached the counter. “*Ninety.* He was supposed to be here at midnight. He shows up at one-twenty-four with an *Xbox* under his arm like it’s a baby he’s bringing to the hospital. I’ve been here since four. I been on this stool so long it knows my secrets.” She raised her voice at the office. “*Right, Xbox?*”" },
    { t: 'p', text: "Nothing. A field goal, distantly, was good." },
    { t: 'p', text: "“See? He agrees.” She turned back. She was not, Wes could tell, actually angry. She was performing angry the way some people perform a song in the car, for the joy of the material. Her name tag was crooked. She took a piece of ice out of her cup and bit it, looking at him." },
    { t: 'p', text: "“You smell like a frat,” she said." },
    { t: 'p', text: "“What does a frat smell like?”" },
    { t: 'p', text: "“Natty Light and somebody’s dad’s cologne and bad decisions.” She held out a hand, palm up, and snapped twice. “Well?”" },
    { t: 'if', cond: "has('sliceVow')", then: [
      { t: 'p', text: "He set the paper plate on the counter. It had gone soft at the corners somewhere on Jordan Avenue, and the slice on it had settled into the geological stillness of pizza that has given up. Pepperoni. He had checked." },
      { t: 'p', text: "Dani looked at it. She looked at him. Then she stood up off the stool, picked up the slice and ate it cold, standing, in four bites, chewing with her eyes on his face the entire time, like it was a dare and he was the one taking it." },
      { t: 'p', text: "“This is disgusting,” she said, with her mouth full. “You carried this how far?”" },
      { t: 'p', text: "“Eight-tenths of a mile.”" },
      { t: 'p', text: "She stopped chewing. “You *measured*.”" },
      { t: 'p', text: "“I estimated.”" },
      { t: 'p', text: "“You estimated *to the tenth*.” She swallowed and licked grease off her thumb and pointed the thumb at him. “That’s a sickness, Carmel. They got people for that.”" }
    ], else: [
      { t: 'p', text: "He showed her his empty hands. She ate a peppermint at him, slowly, as a punishment." }
    ] },
    { t: 'if', cond: "chose('c03b_slice', 'Push')", then: [
      { t: 'p', text: "“Some of us were on the clock,” she added, lightly, and it went by fast, and she made sure he saw it go by." }
    ] },
    { t: 'p', text: "Then she reached under the counter and came up with the binder. GUEST LOG — CENTER DESK, three inches of crimson vinyl. She opened it to the first page and turned it around and set the beaded pen on top of it." },
    { t: 'p', text: "“Sign in.”" },
    { t: 'p', text: "“I live here.”" },
    { t: 'p', text: "“It’s after eleven.” She tapped the columns with a chipped red nail: name, host, time in, ID. “You can be your own host. Your mom would be proud.”" },
    { t: 'p', text: "“What’s it for?”" },
    { t: 'p', text: "“For security,” she said, with tremendous dignity." },
    { t: 'p', text: "He wrote W. KINCAID under name and W. KINCAID under host and 1:31 under time in, and under ID he wrote *you know who I am,* and she read it upside down and made a sound in her nose that she turned into a cough. Behind her, in the office, the Xbox kid threw an interception and said, very quietly, “No.”" },
    { t: 'p', text: "She shut the binder, slid it home, grabbed her ice and came around the end of the counter. “I’m walking you up.”" },
    { t: 'p', text: "“That’s a service you provide?”" },
    { t: 'p', text: "“Tonight it is.” She hit the elevator button as she passed it, the way you jab a crosswalk button. The elevator had died at around ten. “Stairs. You know the stairs.”" },
    { t: 'p', text: "He knew the stairs. It was the same north stairwell, manila cinderblock and a caged bulb on every landing, and at night it was louder than it had been in the morning, because the building had stopped making daytime noise and you could hear everything else: a shower, a door, a laugh going down a hall like a dropped ball. Somebody’s bass was coming up through the concrete from a floor below, a slow beat with no song attached to it anymore. She took the steps ahead of him, one at a time for once, not talking, which on her was so strange that it was almost a sound of its own." },
    { t: 'p', text: "On the landing between four and five, under the bulb, she stopped and turned around." },
    { t: 'p', text: "It put them toe to toe on the same square of concrete, and she was exactly as tall as his sternum. She had to tip her head all the way back to look at him and she did it like it was his fault." },
    { t: 'p', text: "“Okay, Carmel,” she said. “Your lead. Try not to suck.”" },
    { t: 'p', text: "He kissed her." },
    { t: 'p', text: "He meant it as a question. She didn’t let it be one. She came up onto her toes and kissed him back like someone running a red light, both hands fisted in the front of his shirt, all at once and on purpose, and the ice cup hit the landing and rolled away down three steps, rattling, and neither of them went after it. She tasted like peppermint and ice. It should not have been good. It was." },
    { t: 'p', text: "Then she was walking him backward. She was five-two and she backed him into the cinderblock with the flat of one hand on his chest, and he went, and it was so obviously funny, the physics of it, that they both knew it at the same moment. She laughed into his mouth. He felt it in his teeth. He laughed back, and she bit his lip for it, not hard, a correction." },
    { t: 'p', text: "His right hand was flat on the wall beside her head. She looked at it." },
    { t: 'p', text: "She took it off the wall by the wrist and turned it over, then back, into the light from the caged bulb, so the little-finger knuckle showed, sunk and flat, the bone healed a few degrees off true. She looked at it for one beat. He felt the beat go by the way you feel a step that isn’t there. She didn’t ask. Her face didn’t do anything at all." },
    { t: 'p', text: "Then she pulled the hand down and put it on her waist, under the hem of the staff polo, against her skin." },
    { t: 'p', text: "Her skin was hot. Eight hours in a lobby with no air in it, and it had all gone into her. He could feel her ribs under his palm, the quick small rise of them. He held still. It was a big hand on a small person and he was aware of every finger." },
    { t: 'p', text: "“Is this okay?”" },
    { t: 'p', text: "“I put it there,” she said, like he was slow." },
    { t: 'p', text: "So he moved it. Up, over her ribs, until his thumb found the edge of her bra, a band of cotton gone soft from washing, and stopped there, asking again without asking. She pushed into it. She pushed her whole body into his hand and made a small impatient noise, and his thumb went over the cotton and found the shape of her breast under it, the nipple hard against the pad of his thumb, and she said “*Yeah,*” very low, the first word she had said all night at a normal volume." },
    { t: 'p', text: "Her hand was flat on his chest, over his heart, which was making a fool of him. Then it went down. Over his stomach, over his belt, over the front of his jeans, where he was hard and had been since roughly the second step, and she found that out and her eyebrows went up and she said, pleased, practical, the way she would lay down the right bower on a table, “Well. *Hi.*”" },
    { t: 'p', text: "He made a sound he did not recognize." },
    { t: 'p', text: "She got the button of his jeans with two fingers on the first try, which he would think about later, and the zipper, and then her hand was inside, around his cock, warm and sure. She stroked him slowly, five times, six, her grip a little tighter than he expected and exactly right, watching his face from very close like she was taking notes. He shut his eyes. He breathed into her hair, which smelled like the lobby and drugstore shampoo and her. His left hand was open on the wall behind him, fingers spread, pressing, as though if he let go of it the wall would come down. Two floors down the bass kept going, and none of it was happening anywhere near them." },
    { t: 'p', text: "He got his right hand down between her thighs, over her shorts, the cheap staff-issue khaki, and pressed with the heel of it, and she went up on her toes. She rocked against his hand once. Twice. On the second time a sound came out of her that was not on her schedule at all, high and short and surprised, and she put her forehead against his chest hard, as if she could push it back in." },
    { t: 'p', text: "He was careful. He was being careful the whole time, with his hands, with how much of his weight he let go, and she could feel him being careful; it was in every place he touched her, a governor on it, a hand always held a little back, and he let her think it was manners. He let her think it was Carmel." },
    { t: 'p', text: "And then she stopped." },
    { t: 'p', text: "Forehead on his chest, her hand still on him, laughing, out of breath, her shoulders going. She took the hand back. She stepped away one step and looked at him, flushed to the collarbone, curls wrecked, the polo rucked up on one side." },
    { t: 'p', text: "Then she buttoned him up herself. Briskly. Zipper, button, a pat on the belt buckle, efficient as a nurse squaring away a patient, and he stood against the wall with his arms at his sides and let her, because he could not think of a single other thing to do." },
    { t: 'p', text: "“Not tonight, Carmel,” she said. She was still breathing hard. She was grinning like she’d won something. “I want you to think about it.”" },
    { t: 'p', text: "“About what?”" },
    { t: 'p', text: "She went down three steps and picked up the ice cup and came back up past him, and she did not answer that, which was the answer." },
    { t: 'p', text: "The fifth-floor hall was dark except for the exit signs and one open door at the far end with a desk lamp on and a laptop playing “Paparazzi” at a tinny, faraway volume, as if Lady Gaga were very small and trapped in there. Her room was halfway down. He knew the color of its walls. It was strange to know that much about a room he had been in once." },
    { t: 'p', text: "She put her back against her door and her key in the lock and didn’t turn it." },
    { t: 'p', text: "“So,” she said." },
    { t: 'choice', id: 'c11_last', style: 'dialogue', prompt: "Her door.", options: [
      { tag: 'Okay', text: "“Okay.”",
        fx: { stat: { 'dani.bond': 1 }, log: "Said goodnight to Dani at her door." },
        blocks: [
          { t: 'p', text: "She squinted at him. “What kind of okay is that?”" },
          { t: 'p', text: "“The good kind.”" },
          { t: 'p', text: "“There’s *kinds*?” She looked at him like he had shown her a card trick. “How many kinds?”" },
          { t: 'p', text: "“A few.”" },
          { t: 'p', text: "“Unbelievable. You got a whole language.” She turned the key. “I’m gonna learn ’em all, Carmel. I’m gonna make flash cards.” And the door closed on the end of her laugh." }
        ] },
      { tag: 'Truth', text: "“I’ve only ever been with one person.”",
        fx: { stat: { 'dani.trust': 2, 'dani.bond': 1 }, log: "Told Dani he had only ever been with one person." },
        blocks: [
          { t: 'p', text: "He hadn’t known he was going to say it. It stayed there in the light of the exit sign, and she looked at it." },
          { t: 'p', text: "A beat. She didn’t laugh. She didn’t do the face people did. She took a piece of ice out of the cup and put it in her mouth and thought about it, seriously, as if he’d told her his blood type." },
          { t: 'p', text: "“Well,” she said. “She did okay.”" },
          { t: 'p', text: "Then, softer, so softly it was almost a different girl, with her hand on the doorknob and her eyes on his shirt: “Tomorrow.”" },
          { t: 'p', text: "The door closed. He heard her lean on the other side of it. He heard her say *oh my God* to the room." }
        ] },
      { tag: 'Flirt', text: "Kiss her once more, and go.",
        fx: { stat: { 'dani.bond': 2 }, log: "Kissed Dani once more at her door and left." },
        blocks: [
          { t: 'p', text: "He put his right hand flat on the door beside her head, the one she had turned over in the light, and bent and kissed her once, slow, the whole of it, the kind of kiss he actually knew how to give. Then he straightened up and stepped back and turned and walked away down the hall without saying anything at all." },
          { t: 'p', text: "Behind him, after a second, delighted, to the whole sleeping floor: “Oh, he *learns*.”" },
          { t: 'p', text: "A voice down the hall said *shut up,* and Dani said “*You* shut up, Kristen,” and her door banged." }
        ] }
    ] },
    { t: 'p', text: "He went down one flight. On the landing between five and four he stopped under the bulb, where the painted block was still warm in the shape of his shoulders, or he imagined it was, and stood there with his heart going like he had run the stadium steps, top to bottom and back." },
    { t: 'p', text: "Nobody had ever touched him like that, if he was honest, which at one-fifty in the morning in a stairwell he could afford to be: without wanting anything explained. She had looked at the hand for one second and decided it was hers to put somewhere." },
    { t: 'if', cond: "chose('c08_deserved','Lie') || chose('c08_deserved',3)", then: [
      { t: 'p', text: "Two hours ago a different girl had looked at him for one full second and said *No, it wasn’t*, and he had carried that down Jordan Avenue like a slice of cold pizza. He didn’t know yet what you were supposed to do with two of them." }
    ], else: [
      { t: 'p', text: "Two hours ago a different girl had looked at the same hand and said one word, and he had carried that word down Jordan Avenue like a slice of cold pizza. He didn’t know yet what you were supposed to do with two of them." }
    ] },
    { t: 'p', text: "He was eighteen. He had forgotten." }
  ],
  next: 'room_night'
});
