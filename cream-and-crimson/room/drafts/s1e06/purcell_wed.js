PART('purcell_wed', {
  title: "The Box I Check",
  location: "Briscoe Quad · the RA office, third floor; the hall by the north stairs",
  time: "Wed Oct 14, 2009 · 5:30 PM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Same chair. Same fish. Somebody had fed it again; the flakes rode the water, and the pump hummed under the fire-drill maps." },
    { t: 'p', text: "Officer R. Purcell had asked the RA to find him. She could have mailed a form. She had a folder under her hand, and waited until he sat." },
    { t: 'p', text: "“I closed it this afternoon,” she said. “Accidental. Alcohol. Self-administered. Hospital’s number was point three one.”" },
    { t: 'p', text: "“Point three one.”" },
    { t: 'p', text: "“You know what that is?”" },
    { t: 'p', text: "“My dad’s a surgeon.”" },
    { t: 'p', text: "“Then you know he didn’t get there on what’s in a freshman’s mini-fridge.” She let it sit. The pump ran. “I didn’t say that. I wrote down what I can write down.”" },
    { t: 'set', fx: { flag: { iupdClosed: true } } },
    { t: 'p', text: "She opened the folder far enough for him to see his own signature, upside down, and the three lines above it in her hand. She had not shortened them." },
    { t: 'p', text: "“Your three lines are in the file. They don’t change the box I check. They’re why I’m telling you to your face.” She closed it. “Dean of Students gets a copy. They’ll call it *reviewed.* The chapter’s writing its own report.” Her mouth did something brief. “I expect it’ll be thorough.”" },
    { t: 'p', text: "She took a card out of her breast pocket and put it on the desk between them, squared to the edge. Her name, a number, a seal. She had her mouth open on the next thing. *If anything.* He heard her not say it. She heard him hear it." },
    { t: 'p', text: "Then she was standing, folder under her arm." },
    { t: 'p', text: "One floor up, on the shelf over his desk, there was a navy sweatshirt that had been through a wash on cold. On Friday it had been folded on his knee in this chair while he said *it wasn’t his,* and she had taken it for his. Right side out, it had a town across the chest." },
    { t: 'choice', id: 'e6c6_sweatshirt', style: 'action', prompt: "*She took it for yours. It has a town on it.*", options: [
      { tag: 'Hold', text: "Keep it. It is the only thing in this that came to you.",
        fx: { stat: { 'wes.temperFloor': 1 }, flag: { sweatshirt: 'kept' }, log: "Wednesday. A file was closed." },
        blocks: [
          { t: 'p', text: "He picked up her card by the edges." },
          { t: 'p', text: "“Thank you,” he said. “For coming yourself.”" },
          { t: 'p', text: "“Don’t thank me for that,” said Purcell. “It’s the least of it.” She went out. The pump went on humming about nothing." }
        ] },
      { tag: 'Hand it over', text: "“The sweatshirt under his head. It wasn’t mine. It’s upstairs. It says Carmel Lacrosse.”",
        fx: { stat: { 'case.owen': 2, 'wes.exposure': 1, 'strickland.grudge': 1, 'cole.thaw': -1 }, flag: { sweatshirt: 'iupd' }, log: "Wednesday. A file was closed." },
        blocks: [
          { t: 'p', text: "“The sweatshirt under his head,” he said. “It wasn’t mine. The one on my knee Friday. It’s upstairs. It says Carmel Lacrosse.”" },
          { t: 'p', text: "She sat back down. It took her a while. “I’m not reopening anything,” she said. “I want that clear. I can’t, on a sweatshirt.”" },
          { t: 'p', text: "He went up and got it. She put it in a brown paper bag from her trunk and wrote him a property receipt on a pad with carbons, in the same unhurried hand." },
          { t: 'p', text: "“Don’t give me a name,” she said, when he opened his mouth. “If you say a name I write it, and then it’s yours. Carmel has a roster. I can read.” She tore off his copy. “I can ask one person one question. That’s what this buys.”" },
          { t: 'p', text: "He folded the receipt into his wallet. He understood, holding it, that there was exactly one person in Indiana who would know where a police officer had got that sweatshirt." }
        ] },
      { tag: 'Hers', text: "Say nothing here. Take it to Julie Renner. “This was under his head. It isn’t his.”", cond: "f.visitedOwen",
        fx: { stat: { 'wes.asks': 1, 'julie.trust': 1, 'cole.thaw': 1 }, flag: { sweatshirt: 'julie' }, log: "Wednesday. A file was closed." },
        blocks: [
          { t: 'p', text: "He picked up her card and thanked her, and watched her out the door. He kept the other thing. Tonight it belonged to somebody, and it wasn’t a file." }
        ] }
    ] },
    { t: 'card', kind: 'location', text: "The hall by the north stairs" },
    { t: 'p', text: "Teo was in the hall with his back to the cinder block by the stairwell door. His student ID was already in his hand, held at chest height, though nobody had asked to see it since Friday." },
    { t: 'p', text: "“She done?”" },
    { t: 'p', text: "“She’s done. It’s closed.”" },
    { t: 'p', text: "“Closed how?”" },
    { t: 'p', text: "“He did it to himself.”" },
    { t: 'p', text: "Teo looked at the fire door for a while, at the wire in the glass. He put the ID away. It took him two tries to find the pocket." },
    { t: 'p', text: "“My ma called,” he said. “Somebody from the university left a message on the house phone. *Your son’s residence hall.* A recording.” He breathed out through his nose. “She don’t call back numbers she don’t know. She don’t answer official phones. She thought it was—” He stopped. “Never mind what she thought.”" },
    { t: 'p', text: "It had been the parent-notification line. Every family on Briscoe had got the same one, in the same pleasant recorded voice." },
    { t: 'p', text: "“Change the number on your form,” Wes said. “Put mine. I’m already your emergency contact. Make it the only one they’ve got.”" },
    { t: 'p', text: "Teo looked at him. Wes watched him work out what it cost and what it bought, all the way down." },
    { t: 'p', text: "“…Yeah,” Teo said. “Okay. That’s—yeah.”" },
    { t: 'set', fx: { setStat: { 'teo.bond': 5 }, flag: { teoContactWes: true } } },
    { t: 'p', text: "He took out the Boost flip and had Wes say the number, and thumbed it into a draft to himself, and read it back twice. Then he pushed off the wall." },
    { t: 'p', text: "“Kincaid.” He had the stairwell door half open. “Whatever you just did in there. I don’t want to know which.”" },
    { t: 'p', text: "The door hissed shut. Wes stood with a policewoman’s card in his hand and listened to Teo go down two flights, fast, back to forty men who wanted dinner." },
    { t: 'if', cond: "f.sweatshirt === 'kept'", then: [
      { t: 'p', text: "Upstairs it was on the shelf where he had left it, folded in a square, right side out now, the letters cracked from somebody’s dryer." },
      { t: 'p', text: "Before he went to bed he took it down and turned it inside out again, the way it had come to him, and folded it the same, and put it back. He could not have told you why." }
    ] },
    { t: 'if', cond: "f.sweatshirt === 'julie'", then: [
      { t: 'card', kind: 'location', text: "Bloomington Hospital · the fourth floor · 9:40 PM" },
      { t: 'p', text: "Owen was asleep under the blue blanket. Julie came out to the hall in her reading glasses, with the tote on her shoulder." },
      { t: 'p', text: "He held it out. “This was under his head. It isn’t his.”" },
      { t: 'p', text: "She took it by the shoulders, the way she would have at work, and turned it once to read the front. CARMEL LACROSSE. She looked at the letters a long time." },
      { t: 'p', text: "“Then somebody was kind to my son,” Julie Renner said." },
      { t: 'p', text: "“Somebody washed it on cold,” Wes said. “I just put it in front of you.”" },
      { t: 'p', text: "She folded it with the letters turned in, and laid it in the tote on top of the legal pad. “You find out who, you tell him Julie Renner has his sweatshirt. And she wants to say thank you to his face.”" },
      { t: 'p', text: "He said he would. In the elevator, between four and one, he thought about a line on her list in her own hand, about a boy by these elevators on Saturday night, in a T-shirt, in forty degrees." }
    ] }
  ],
  next: 'cold_lineup'
});
