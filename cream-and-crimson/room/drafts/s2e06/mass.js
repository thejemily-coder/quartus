PART('mass', {
  title: "Peace Be With You",
  location: "Our Lady of Mount Carmel · Carmel",
  time: 'Thu Dec 24, 2009 · Christmas Eve, the vigil',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The lot was wet under the sodium lights, and every family in Carmel was crossing it in its good coat. Camel and charcoal and navy, little boys in clip-on ties steered round puddles by the back of the neck. The Odyssey had brought eight of them. The ninth was at home in a folding chair, watching a ham stay finished." },
    { t: 'p', text: "Lincoln got out with the camera inside his coat and the lens cap on, and buttoned the coat over both. “I have promised your sister I will not use the flash,” he told Wes, crossing the lot. “I have also promised the building.”" },
    { t: 'p', text: "Inside it was warm and bright and smelled of wet wool and pine and, faintly, of last year’s incense, which got into the plaster and never came out. The crèche was up at the front, on straw, with the manger still empty; the baby went in later, and you were not supposed to ask where he was in the meantime." },
    { t: 'p', text: "His mother did the pew. She did it the way she did a seating chart, fast and under her breath and final, and the family went in in the order it came out of her: his father on the aisle, then Connor, because of his legs; Lincoln, so that he could see the procession; Maggie; Teddy. Then his mother. Then Nora. Then Wes, at the inside end, against the pillar. Teddy had ended up between his mother and Maggie by nobody’s arrangement. His mother had ended up beside Nora by hers." },
    { t: 'p', text: "They knelt. The kneeler was the same kneeler, with the same split in the vinyl at his end that he had picked at with a thumbnail when he was six. He put his forehead on his knuckles out of habit and looked up out of habit, and that was when he saw them." },
    { t: 'p', text: "Two pews ahead, a little to the left. The backs of three heads. A man’s gray hair, barbered close and square at the neck, the way a man gets it done for a court date or for Christmas. A woman’s hat, dark green, with a small pin in the band. And a neck he had known since Little League, in a navy collar, held very straight." },
    { t: 'p', text: "Doug Mahler. His wife. Cole." },
    { t: 'set', fx: { cast: { doug: { name: 'Douglas Mahler', role: 'Cole’s father', bio: 'Cole’s father. A lawyer in Indianapolis. He and your father say each other’s first names and nothing else.' } } } },
    { t: 'p', text: "Three." },
    { t: 'p', text: "Not four. Beside the mother, on her right-hand side, there was a space on the pew the width of a coat. Nobody had put a coat in it. Nobody had put a purse there, or a program. It was just pew." },
    { t: 'p', text: "Nobody in the Kincaid pew said a word. His father was looking at the altar. Connor was looking at his own hands. Maggie had gone still, the way she went still on rounds when an attending said something wrong. Beside him, Nora had been turning the missalette, a page every few seconds, the way she flipped through anything she was not going to read. She had stopped turning it. That was how he knew she had seen." },
    { t: 'p', text: "His mother’s hand came up and found the back of Nora’s coat. It went flat between her shoulder blades and stayed there." },
    { t: 'p', text: "Nora did not turn her head. She said it at the volume of a page." },
    { t: 'p', text: "“Don’t do the hand.”" },
    { t: 'p', text: "The hand came off. For a second his mother did not seem to know where to put it. It hung in the air beside her like a question somebody had answered before she asked it. Then she gave it to Teddy, on her other side, and straightened his collar, which did not need it." },
    { t: 'p', text: "The organ started. Everybody rose for the procession, all at once, a church full of coats standing up. Wes was on his feet at the end of the pew with the pillar at his shoulder and his sister at his left, and the backs of three heads two pews up, and the space beside the third. From where Nora stood she was looking straight at it. From where he stood he could fix that. One step to his left, half a step forward to the lip of the kneeler, and his shoulders would be the only thing in front of her." },
    { t: 'choice', id: 'e6c3_pew', style: 'action', prompt: "*One step to his left and she can’t see them. She has not asked him to take it.*", options: [
      { tag: 'Shield', text: "Step left. Stand between.",
        fx: { flag: { pewStand: 'between' }, log: "The vigil. Two pews ahead. He stepped." },
        blocks: [
          { t: 'p', text: "He did it the way you stand in front of a plate: without deciding to, facing the thing coming, set." },
          { t: 'p', text: "Nora looked at the middle of his back for the whole length of the entrance hymn. He could feel her doing it, between the shoulder blades, where their mother’s hand had been. Then she stepped round him, forward, to the edge of the kneeler, where she could see all three heads again and the space beside them." },
          { t: 'p', text: "“I can see over you,” she said." },
          { t: 'p', text: "She could not. She was five foot four." },
          { t: 'p', text: "“Move anyway.”" },
          { t: 'p', text: "He moved. She was not angry. It was worse than that. She was patient with him, the way you are patient with somebody who keeps getting a thing wrong for a good reason." }
        ] },
      { tag: 'Hers', text: "Stay where he is. Let her stand.",
        fx: { flag: { pewStand: 'let' }, stat: { 'nora.trust': 1 }, log: "The vigil. Two pews ahead. He kept his feet." },
        blocks: [
          { t: 'p', text: "He kept his feet where they were." },
          { t: 'p', text: "She stood in her own coat with her chin up and looked straight down the nave, over two pews and three heads and a space on a bench, at a crèche with nobody in the manger yet. She did not look at him. He did not look at her." },
          { t: 'p', text: "At the Gloria her elbow came to rest against his. It stayed there for one verse. That was all it was, and he did not look down at it." }
        ] }
    ] },
    { t: 'p', text: "Then it was Mass, the way it was every year, which was the point of it. A thurifer about Teddy’s size was too small for the chain and swung the censer as if it might get away from him, and the smoke went up in lumps. The pastor made his Christmas joke, which was the same joke, about how wonderful it was to see so many faces he would be seeing again at Easter, and it got the same laugh, a little bigger from the people it was about. A baby three rows back had opinions about all of it and gave them." },
    { t: 'p', text: "At the offertory a soprano sang “O Holy Night” from the loft. She taught fourth grade the rest of the year; half the church had been in her room. She took the high note near the end the way you take a dare, and got it, and the church let its breath out together, and a man somewhere near the back said *yes* under his breath as though she had stuck a landing." },
    { t: 'p', text: "Lincoln knelt when they knelt and stood when they stood, a quarter of a second behind, like a man following a dance off another man’s feet. At the consecration he leaned along the pew and whispered across Maggie and Teddy and their mother, so that it reached Nora, and from Nora reached Wes." },
    { t: 'p', text: "“The kneeling. It is like a plank. For the soul.”" },
    { t: 'p', text: "“Sure,” Wes said." },
    { t: 'p', text: "His father sang every hymn in bass, on pitch, out of the hymnal, as if to the hymnal and nobody else. You could have set an instrument by him." },
    { t: 'p', text: "Then the Our Father, and the pastor’s hands out, and the words everybody knew were coming. *Let us offer each other the sign of peace.*" },
    { t: 'p', text: "The church turned to itself. The old couple in the pew between them turned round, both at once, in matching car coats, and shook his mother’s hand and Nora’s and his with dry warm small hands, *peace be with you, peace be with you,* delighted with everybody." },
    { t: 'p', text: "Past them, Cole Mahler turned all the way round." },
    { t: 'p', text: "Navy blazer, white shirt, no tie. No Greyhounds lanyard; for once nothing round his neck at all. His hands were at his sides. His father did not turn. His father was shaking hands with the pew in front, and laughing at something, and did not turn. His mother turned just far enough to see who her son was looking at, and turned back, and put her hand on the empty pew beside her, on her right, flat, as if to hold the place." },
    { t: 'p', text: "Cole’s right hand came up. It came up over the shoulder of the old woman in the car coat, past her ear, into the air between the two pews, and stopped there, open. He did not say the words. He did not say anything. He held it there in front of the whole parish of Our Lady of Mount Carmel, and waited, and his face did not do anything at all." },
    { t: 'p', text: "Wes had stopped moving." },
    { t: 'p', text: "He had not decided to. His weight was on both feet. His hands were at his sides. Then his left hand opened once against the seam of his trousers, slowly, all the way, and closed." },
    { t: 'set', fx: { stat: { 'wes.temper': 1 } } },
    { t: 'p', text: "The old woman, between them, looked from one young man to the other, and smiled." },
    { t: 'choice', id: 'e6c4_peace', style: 'action', prompt: "*A hand, held out over somebody else’s shoulder. Nobody has said a word.*", options: [
      { tag: 'Take it', text: "Take his hand.",
        fx: { flag: { mass: 'hand' }, stat: { 'cole.thaw': 1 }, log: "The sign of peace. A hand, over a stranger’s shoulder." },
        blocks: [
          { t: 'p', text: "He put out his right. It was the one with the knuckle that sat wrong, and there was no hiding it, so he did not try." },
          { t: 'p', text: "Cole took it. Dry, two seconds, no squeeze from either of them; the handshake of two men signing something. Cole looked down at the knuckle. He had been on a staircase when it opened. Then he looked up at Wes’s face, and held it there." },
          { t: 'p', text: "“Kincaid.”" },
          { t: 'p', text: "“Mahler.”" },
          { t: 'p', text: "Cole let go and turned back round. The old woman patted Wes’s sleeve, pleased with them both." },
          { t: 'p', text: "His mother had seen it. He knew because he could see her face out of the corner of his eye, and her face did three things, one after the other, and settled on a fourth, which was nothing." }
        ] },
      { tag: 'Half', text: "Nod.",
        fx: { flag: { mass: 'nod' }, log: "The sign of peace. A hand, over a stranger’s shoulder." },
        blocks: [
          { t: 'p', text: "He nodded. One inch. The inch a man gives another man who has paid a bill." },
          { t: 'p', text: "Cole’s hand stayed up a second longer with nothing in it. Then it went sideways to the old woman’s, who took it in both of hers and was delighted, *peace be with you,* and Cole said it back to her, the only one he said it to. He nodded too, at last, not quite at Wes. At the pew." }
        ] },
      { tag: 'Not here', text: "Look at the altar.",
        fx: { flag: { mass: 'altar' }, log: "The sign of peace. A hand, over a stranger’s shoulder." },
        blocks: [
          { t: 'p', text: "He turned his face to the front, to the altar, to the candles and the empty manger, and kept it there." },
          { t: 'p', text: "After a while, at the edge of what he could see, the hand went down." },
          { t: 'p', text: "Nora, beside him, had seen all of it. She said nothing. She looked down at the missalette in her hands, which she had been holding upside down since the Gloria, and turned it right side up." }
        ] }
    ] },
    { t: 'p', text: "At Communion the Mahlers went up by the other aisle." },
    { t: 'card', kind: 'location', text: "The lot" },
    { t: 'p', text: "Outside it had started again, not rain exactly, a wet that hung in the sodium light without seeming to fall. People were calling *Merry Christmas* across car roofs." },
    { t: 'p', text: "The Mahlers’ car was two rows over from the Odyssey, and the two families came to it at the same moment from opposite ends, which in a parking lot cannot be helped. Doug Mahler had his keys out. He looked across the wet hood of his own car at Wes’s father, and smiled, and it was a pleasant smile and a real one, and it came half a second too quick." },
    { t: 'p', text: "“Jim.”" },
    { t: 'p', text: "“Doug.”" },
    { t: 'p', text: "“Merry Christmas to your family.” A small lift of the keys, taking in the Odyssey, the eight of them, the coats. “All of them.”" },
    { t: 'p', text: "“And yours.”" },
    { t: 'p', text: "That was all of it. Doug Mahler got into his car. His wife was already in. His father unlocked the Odyssey with the button, and the lights blinked once, cheerful, for everybody." },
    { t: 'if', cond: "f.mass === 'hand'", then: [
      { t: 'p', text: "Cole stood a second at his own door with his hand on it. He looked across the two rows of cars at Wes, the way you check a mirror you already know is clear, and got in." }
    ] },
    { t: 'if', cond: "f.mass === 'nod'", then: [
      { t: 'p', text: "Cole got in the back without looking over. Then, through the wet glass, as the car backed out, he did look. It was hard to say at what." }
    ] },
    { t: 'if', cond: "f.mass === 'altar'", then: [
      { t: 'p', text: "Cole got in the back. He did not look across the cars." }
    ] },
    { t: 'p', text: "His mother walked beside Nora with her hands in her own coat pockets. She had Nora by nothing at all." },
    { t: 'p', text: "Nora opened the sliding door herself and got in herself and put her own seat belt on. Wes got in beside her. Lincoln got in behind them, with the camera inside his coat and the lens cap still on; he had not taken a single picture in the church." },
    { t: 'p', text: "The door slid shut. Nora was looking out the window at the lot, at the wet, at the brake lights going red and pulling away one after another in a line toward 116th." },
    { t: 'p', text: "“There were three,” she said, to the window." },
    { t: 'p', text: "Nobody answered her. His father put the car in reverse. His mother looked straight ahead." },
    { t: 'p', text: "Then Lincoln, from behind them, who counted everything." },
    { t: 'p', text: "“There were three,” he said. “I also saw.”" }
  ],
  next: 'garage_79'
});
