PART('closing', {
  title: "Last Man on Jordan",
  location: "Phi Lambda Nu · the house and the front steps · North Jordan Avenue",
  time: 'Tue Nov 24, 2009 · 9:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Colin had left the checklist taped to the inside of the front door, at eye level, in fountain pen, on house letterhead." },
    { t: 'p', text: "*Thermostat to 55. NOT 50 (pipes). Drip the kitchen tap and the third-floor bath. Den lights OFF, check twice, they lie. Space heaters unplugged, not switched off. Unplugged. Dog fed 6 a.m. (he will claim otherwise). Front, then back, then front again. C.A.*" },
    { t: 'p', text: "Mrs. Fairbanks was coming up from Linton for Herman B at seven. Until then: one pledge, one bulldog, twenty-six rooms." },
    { t: 'p', text: "Jordan had been emptying since noon, a laundry basket at a time. Colin had gone at five, the last officer out. By nine there were two cars left on Lambda Nu’s side of the street, and both were trucks." },
    { t: 'card', kind: 'time', text: "9:40 PM" },
    { t: 'p', text: "Tack came out with a duffel over one shoulder and the Kentucky cap on. His truck was running at the curb. He stopped on the walk, below the step where Wes sat." },
    { t: 'p', text: "“Watch check.”" },
    { t: 'p', text: "Wes turned his left wrist up into the porch light." },
    { t: 'p', text: "“On.”" },
    { t: 'if', cond: "f.tack10 === 'cant'", then: [
      { t: 'p', text: "Tack looked at the wrist a second longer, as if something were written on it that he had decided not to read. He nodded once, the way you nod at a man who has his own reasons. Then he went down the walk, and the truck went south on Jordan, and at Third it turned and was gone." }
    ], else: [
      { t: 'p', text: "Tack looked at it longer than anybody needs to look at a watch." },
      { t: 'p', text: "“Who done the buckle.”" },
      { t: 'p', text: "“Dani.”" },
      { t: 'p', text: "“Good hands.” He looked across the street at Zeta’s dark windows, and back. “You square with him?”" },
      { t: 'if', cond: "f.offer === 'owen'", then: [
        { t: 'p', text: "“He gets an answer tonight.”" }
      ] },
      { t: 'if', cond: "f.offer === 'no'", then: [
        { t: 'p', text: "“I said no.”" }
      ] },
      { t: 'if', cond: "f.offer === 'card'", then: [
        { t: 'p', text: "“He knows there’s a picture.”" }
      ] },
      { t: 'p', text: "“Then it’s a long winter. I been in those. You eat, you sleep, you don’t go looking.” At the truck door he lifted two fingers off the strap without turning around. The truck went south on Jordan, and at Third it turned and was gone." }
    ] },
    { t: 'card', kind: 'time', text: "9:55 PM" },
    { t: 'p', text: "Across the street a Grand Cherokee backed up to Zeta’s steps. It had backed up to those steps once before, at one in the morning. Jimmy Calloway put two duffels in the back. Hutch locked the front door and tried it twice. He had a garment bag over his arm. He laid it across the porch swing, pinned a note to the hanger, and left it. The Cherokee went north. Zeta’s porch lights stayed on. They were on a timer, for nobody." },
    { t: 'card', kind: 'time', text: "10:15 PM" },
    { t: 'p', text: "Brick was the last brother out, the kegs returned. He brought the Ram around from the gravel lot and stopped it at the walk with the window down." },
    { t: 'if', cond: "f.tack10 === 'told'", then: [
      { t: 'p', text: "Wes had said on Monday that he would tell him. He went down to the window." },
      { t: 'p', text: "“I told Tack. All of it.”" },
      { t: 'p', text: "Brick took that with both hands on the wheel." },
      { t: 'p', text: "“Figured. He’s been looking at me all week like a guy reading a gauge.”" }
    ] },
    { t: 'if', cond: "f.tack10 === 'brick'", then: [
      { t: 'p', text: "“Tackett bought me a coffee this morning,” Brick said. “Set it on the keg. Didn’t say nothing. Just bought it.” He thought about that. “I don’t know what that means and I ain’t gonna ask.”" }
    ] },
    { t: 'p', text: "Two fingers off the wheel." },
    { t: 'p', text: "“Keep your head down over break, Carmel. Eat your ma’s food.”" },
    { t: 'p', text: "He said nothing about a phone. The Ram went south, and the sound of it went on a long time after the lights." },
    { t: 'card', kind: 'time', text: "10:40 PM" },
    { t: 'if', cond: "f.offer === 'owen'", then: [
      { t: 'p', text: "The Tahoe came down from the north at a walking pace and stopped at Lambda Nu’s curb with the passenger window already down. Strickland, in his coat. The splint was gone; a strip of white tape crossed the bridge of his nose, and his eyes had gone from plum to the yellow of a bruised pear. He did not get out. It was not his lawn." },
      { t: 'p', text: "“Well?”" },
      { t: 'p', text: "Wes did not get up. He answered from his own top step." },
      { t: 'p', text: "“He says not yet. So it’s no.”" },
      { t: 'p', text: "“Not yet is a yes with a calendar on it.”" },
      { t: 'p', text: "“Then you’ll have to wait for the calendar.”" },
      { t: 'p', text: "A breath through the mouth. Then a smile, a real one, which was worse." },
      { t: 'p', text: "“Happy Thanksgiving, Wesley.”" },
      { t: 'p', text: "The window went up. The Tahoe went south at the speed limit and signaled at Third, for nobody." }
    ], else: [
      { t: 'p', text: "The Tahoe came down from the north at about twenty with its brights on. It did not slow at Lambda Nu. A hand did not lift from the wheel. For one second the porch was lit like a stage, and then the taillights went down Jordan and turned at Third." }
    ] },
    { t: 'p', text: "After that, nothing came." },
    { t: 'p', text: "He knew because he was counting. At eleven a cat crossed at the corner, in no hurry. At twenty past, every radiator in the house knocked at once and stopped, like a meeting called to order. No car came down Jordan from either end. No door opened. Up and down the street the porches sat dark, one after another, all the way to the bend." },
    { t: 'p', text: "By midnight the only lights on North Jordan were Zeta’s, on their timer, and his own, because the dog liked it. He sat on the top step in his coat with six pages of Caulaincourt, the Emperor in his sleigh outside Vilna. Herman B slept with his head on Wes’s boot, an animal who had been fed at five and intended to say he hadn’t." },
    { t: 'p', text: "The watch said 12:51." },
    { t: 'p', text: "A car came down Jordan from the north with one headlight a little yellow." },
    { t: 'p', text: "He knew the headlight before he knew the car. He had ridden in that car in the dark with his hands held up in front of him, and had left something in it once." },
    { t: 'p', text: "Zeta’s curb was painted yellow the whole length, and everybody who visited Zeta parked across the street. So it parked at his curb, forty feet from his step. The engine stopped. The headlight stayed on." },
    { t: 'p', text: "A figure in a camel coat got out and crossed the street. She did not look at the porch. Or she had looked at it already, through a windshield, and was not showing that she had. She went up Zeta’s walk and up three steps to the swing. She did not try the door. She read the note on the hanger by the timer’s light, put it in her pocket, and came back down with the bag over her arm." },
    { t: 'p', text: "He did not call out. It was not a street you called across." },
    { t: 'p', text: "She crossed again, laid the bag flat on the back seat, smoothed it once, and got in the front." },
    { t: 'p', text: "The starter turned over and did not catch." },
    { t: 'p', text: "Again." },
    { t: 'p', text: "A third time, slower, the sound going down like a voice at the end of a long day." },
    { t: 'p', text: "Then one click. Then nothing. The yellow headlight went brown, and then it went out." }
  ],
  next: 'porch'
});
