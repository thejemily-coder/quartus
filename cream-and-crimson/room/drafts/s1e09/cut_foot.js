PART('cut_foot', {
  title: "Sixteen",
  location: "Zeta Chi · the front walk, the porch, the foyer",
  time: 'Sat Nov 14, 2009 · 1:12 AM',
  pov: 'caroline',
  heat: 0,
  blocks: [
    { t: 'p', text: "Nine messages, since ten o’clock. Beside each one the BlackBerry had put a small gray D. *Delivered.* Not one had turned into an R." },
    { t: 'p', text: "So she had a reason to be on Jordan Avenue at ten past one. It would have satisfied a chapter president, a mother, and a column. She was looking for her boyfriend." },
    { t: 'p', text: "She had a second reason. It had been delivered to her beside a table of orange slices, by a boy in a necktie." },
    { t: 'if', cond: "f.sullyRoad === 'wait'", then: [
      { t: 'p', text: "*Ambassador. Wes has gone to the house of the boar. After the man with the whistle. In my country this is the second act.*" }
    ], else: [
      { t: 'p', text: "*Ambassador. Wes has gone to the house of the boar. With the man with the whistle. In my country this is the second act.*" }
    ] },
    { t: 'p', text: "She had not examined the second reason. She had put the Saab at the curb on Zeta’s side and got out." },
    { t: 'p', text: "Jimmy Calloway was on the porch swing in a cardigan, with a book shut on his finger. Somebody had put him there, or he had put himself." },
    { t: 'p', text: "“He’s not here, Caro.”" },
    { t: 'p', text: "“Where is he.”" },
    { t: 'p', text: "“Out.”" },
    { t: 'p', text: "“James.”" },
    { t: 'p', text: "“…I’d go back to the dance.”" },
    { t: 'p', text: "He did not tell her to go the long way. He did not stand up to stop her, either. He had never once stopped anybody." },
    { t: 'p', text: "Both leaves of the front door stood open to the cold. Two pledges had been put on it. One was Tanner Hollis. She did not know the other. In front of them stood a man in a Kentucky cap, with his hands open at his sides where anyone could see them. His voice carried, and it did not rise." },
    { t: 'p', text: "“Son, I ain’t gonna hit a pledge. I just need you to move.”" },
    { t: 'p', text: "Tanner was not moving. He looked as though he might be sick on his shoes." },
    { t: 'p', text: "Mr. Tackett saw her. He did not say *ma’am.* He gave her the look he had given her on a wall on Wednesday, and then he looked past her, and up." },
    { t: 'p', text: "Tanner stepped aside for her before she had asked." },
    { t: 'p', text: "“Miss Whitlock—”" },
    { t: 'p', text: "It was as simple as that. A sergeant could not get through that door. Reid Halloran’s girlfriend was not even slowed by it. She noted it, and whose name had done it, and she went through. She did not look back at the lawn. There was no reason to." },
    { t: 'p', text: "The foyer. The bass from the basement came up through her shoes. From overhead, a voice she knew said *relax.* Under it there was another voice, courteous, in no hurry. She knew whose it was. She had never heard it sound like that. She’d had it described to her once, on a telephone, from inside." },
    { t: 'p', text: "The staircase had a runner on brass rods. The banister was worn pale by forty years of hands. There were sixteen stairs. She had never needed to count them, and she found that she knew." },
    { t: 'p', text: "She had been in this house every weekend since August. In all that time she had not stood on its third stair." },
    { t: 'p', text: "She put her hand on the banister." },
    { t: 'p', text: "Her foot went onto the first stair, and the second. On the third it stopped." },
    { t: 'p', text: "The hand closed on the rail." },
    { t: 'beat', text: "The foot started again." },
    { t: 'p', text: "She climbed." },
    { t: 'if', cond: "s['wes.temper'] <= 4", then: [ { t: 'goto', scene: 'stairs_a' } ], else: [
      { t: 'if', cond: "s['wes.temper'] >= 8", then: [ { t: 'goto', scene: 'stairs_c' } ] }
    ] }
  ],
  next: 'stairs_b'
});
