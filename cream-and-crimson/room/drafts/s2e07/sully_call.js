PART('sully_call', {
  title: "Three Days",
  location: "The Kincaid house · the garage, the kitchen door shut",
  time: 'Thu Dec 31, 2009 · 2:06 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'set', fx: { cast: { sully: { name: 'Brendan “Sully” Sullivan', role: 'Lambda Nu pledge · Briscoe 4', bio: 'From Beverly, on Chicago’s South Side. Red buzzcut, Sox hat, four sisters, and a race call for everything, including stairs. Lord of Misrule at Saturnalia. Lent you a plastic horse with one leg up “till January” and wants it back.' } } } },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'SULLY', items: [
      { from: 'SULLY', text: "SULLY · incoming call", time: '2:06 PM' }
    ] },
    { t: 'p', text: "It was the cold of a room with cars in it. The Audi sat with its nose to the pegboard, and the pegboard ran the length of the wall, every tool inside its black line. At the end of the bottom row, past the level, was the newest line, a small house with a pitched roof and nothing in it. He sat down on the step stool by the door, where he had sat on Christmas Eve, lower than everything." },
    { t: 'p', text: "“Carmel.”" },
    { t: 'p', text: "There was a door shut behind Sully too. He could hear it in the size of the sound. A furnace kicked on somewhere near the phone, with a bang and then a roar, and Sully waited it out." },
    { t: 'p', text: "Wes had known the voice since August with something lit under it. It was in the hall at two in the morning, and on its feet in two hats calling a race between two bay leaves, and it came a half beat ahead of every joke, as if it were afraid of being late. There was nothing lit under it now. It was just a voice, and it was slower, and it sounded like a person." },
    { t: 'p', text: "“I’m telling one person,” Sully said, “and you sat in a plastic chair for two hours, so it’s you. Not since Monday. The twenty-eighth. That’s three days. I flushed Juice’s whole envelope and I owe him ninety dollars and I don’t want a speech.”" },
    { t: 'p', text: "It was the most words in a row Wes had ever heard out of him without a joke on the end, and Sully knew it, and let them sit there and be that." },
    { t: 'p', text: "The furnace ran. On the bench the coffee can of wood screws sat in its outline." },
    { t: 'p', text: "“I called the house Tuesday,” Sully said. “About the truck. Tack picked up.” A breath. “Tack said you read him his mail. He said it like it was a thing a person could just do.”" },
    { t: 'p', text: "He had not told Tack. Wes could hear that too. He had called about an alternator and hung up with this still in his mouth, and carried it two more days, and brought it here." },
    { t: 'p', text: "There were a great many things a person could say to that. Wes did not know any of them. He knew a lobby, and a list on a clipboard, and Hannah Reyes on her break with a sleeve of crackers, telling him *he leaves if nobody’s in the chair.* That was all he had ever known about this. He had sat in the chair." },
    { t: 'choice', id: 'e7c4_sully', style: 'dialogue', prompt: "*Three days. No speech.*", options: [
      { tag: 'No speech', text: "“Okay.”",
        fx: { stat: { 'sully.bond': 1 }, flag: { sullyCall: 'wes', sullyDry: '12/28', sullyAnswer: 'okay' }, log: "New Year’s Eve. A garage. He let it be three days." },
        blocks: [
          { t: 'p', text: "“Okay.”" },
          { t: 'p', text: "A long breath went out on the other end, all of it." },
          { t: 'p', text: "“…That’s it?”" },
          { t: 'p', text: "“You said no speech.”" },
          { t: 'p', text: "“I didn’t think you’d *listen.*” A laugh came, with a crack down the middle of it. “Okay. Okay. Happy New Year, Wesley.”" }
        ] },
      { tag: 'Ask', text: "“Who else knows?”",
        fx: { stat: { 'sully.bond': 1, 'wes.asks': 1 }, flag: { sullyCall: 'wes', sullyDry: '12/28', sullyAnswer: 'who' }, log: "New Year’s Eve. A garage. He asked who else knew." },
        blocks: [
          { t: 'p', text: "“Who else knows?”" },
          { t: 'p', text: "“Nobody. My mom thinks I got the flu.” A pause. “I kind of do.”" },
          { t: 'p', text: "“Does Juice know about the ninety?”" },
          { t: 'p', text: "“Juice knows about the ninety before I know about the ninety.”" },
          { t: 'p', text: "“Then tell Teo. Teo’s Switzerland.”" },
          { t: 'p', text: "“Switzerland’s closed till the eighth.”" },
          { t: 'p', text: "“He’d open for this.”" },
          { t: 'p', text: "The furnace shut off. In the quiet it left, Sully did not say anything for a while, and Wes let him not." },
          { t: 'p', text: "“…Yeah,” Sully said. “Maybe.”" }
        ] },
      { tag: 'A job', text: "“Call me tomorrow.”",
        fx: { stat: { 'sully.bond': 1 }, flag: { sullyCall: 'wes', sullyDry: '12/28', sullyAnswer: 'tomorrow' }, log: "New Year’s Eve. A garage. He asked for a number in the morning." },
        blocks: [
          { t: 'p', text: "“Call me tomorrow.”" },
          { t: 'p', text: "“What for?”" },
          { t: 'p', text: "“To tell me it’s four.”" },
          { t: 'p', text: "“…That’s a speech.”" },
          { t: 'p', text: "“It’s a number.”" },
          { t: 'p', text: "Sully breathed through his nose for a while, like a man looking at a contract for the clause that would get him." },
          { t: 'p', text: "“…Fine. It’s a number.”" }
        ] }
    ] },
    { t: 'p', text: "“Hey. You still got my horse?”" },
    { t: 'p', text: "Through the little windows in the garage door he could see the Accord in the drive, and on the dash, an inch and a half of brown plastic with one leg up." },
    { t: 'p', text: "“On the dashboard. Facing the road.”" },
    { t: 'p', text: "“Good. Keep him looking forward. He’s a nervous horse. He sees a bag blow by, he’s in Wisconsin.” Something on Sully’s end scraped, a lawn chair maybe, being sat in. “I want him back on the eighth. Don’t get attached. He don’t love you, Carmel. He’s a professional.”" },
    { t: 'p', text: "“Where are you?”" },
    { t: 'p', text: "“My old man’s garage. Hiding.” The voice got some of its size back, just some. “My sister’s new boyfriend brought a fondue pot. To *Beverly.* To a sergeant’s house. On New Year’s. My dad’s been looking at it for an hour like it’s evidence. Nobody’s touched it. It’s just sitting on the table, *bubbling,* like a threat. I gotta get back in there before somebody books it.”" },
    { t: 'p', text: "Wes laughed. It came out of him before he knew it was there, in an empty garage, and it was loud against the concrete." },
    { t: 'p', text: "“There he is,” Sully said, pleased with himself, as though he had been sent for that and got it. “Kincaid is alongside. Hang up first, I’m bad at it.”" },
    { t: 'p', text: "Wes hung up first." },
    { t: 'if', cond: "f.sullyAnswer === 'okay'", then: [
      { t: 'p', text: "Sully did not call again until the eighth. He had said what he had to say to one person, and the one person had let it stand." }
    ] },
    { t: 'p', text: "He sat on the step stool a while longer with the phone on his knee. The furnace in his own house came on, somewhere under the floor. On the pegboard the empty outline waited at the end of the row, a sixteenth of an inch of line, with the board showing through." }
  ],
  next: 'nye_fork'
});
