// S3E06 reid_owen — "Is He Okay". Group E (Opus). heat 0. reid.radar holds at 7 on every road; no meter moves.
// Mon Feb 8, 12:15 PM, North Jordan, between the two porches. Wes on Lambda Nu's walk with shovel twenty-two.
// Reid: warm, sharp, oblivious about Wes and Caroline, never a fool. Says "Care". White iPhone. Two coffees from Kirkwood.
// "Three years ago, in the rain" = Super Bowl XLI (Feb 4, 2007, Colts 29 Bears 17, Miami, rain): kept (well known).
// e6c8_owen: reidOwen 'reasons' (canon) | 'room' | 'notme'; [LOCKED] "He went to the Dean." with the sheet's hint.
// On every road Wes neither lies nor gives Owen away (no Dean, Franklin Hall, Cole or date); never uses Kelsey as cover.
// Reid's mention of Arnett is his own. "Tell him the door's open. Mine. Not the house's. Mine." Tack's one line after.
// Nothing sealed about Reid surfaces; no hint of the Dean's notice (Feb 12).
PART('reid_owen', {
  title: "Is He Okay",
  location: "North Jordan Avenue · between the two porches",
  time: 'Mon Feb 8, 2010 · 12:15 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Saturday’s snow had gone to a gray rind along the walk, and the rind had gone to ice where the porch shaded it, and Wes was taking it up with shovel twenty-two and the ice chisel, a foot at a time. Abeyance did not cover porches. Tack had said so in January, and nobody had ever repealed it. It was, though nobody on the porch knew it, the last day it would need to." },
    { t: 'p', text: "Across Jordan the big door opened, and Reid Halloran came down the portico in a camel topcoat with a coffee in each hand. He crossed without looking, the way he always crossed, and came up the Lambda Nu curb, and held one of the cups out at arm’s length." },
    { t: 'p', text: "“For the state of Indiana,” he said." },
    { t: 'p', text: "Wes leaned the chisel on the rail and took it. It was from the place on Kirkwood, and it was hot all the way through the sleeve." },
    { t: 'p', text: "“I’m from Chicago,” Reid said. “You people did this to us three years ago, in the rain. I swore I’d gloat if it ever came round.” He drank, and looked at the Lambda Nu flag, which somebody had lowered to half-staff that morning on his own authority. “I looked. I don’t have it in me. That onside kick, man. That was a mugging.”" },
    { t: 'p', text: "“That’s what my dad said. More or less.”" },
    { t: 'p', text: "“Your dad’s right.” He was warm, and it was real; it came off him like the steam off the cups. “Care watched the whole thing on the floor at her house with a paddle in her lap. Sanding it. And afterward she texts me, *What is a safety.* Not during. *After.* She’d been sitting on it for four hours.” He shook his head at the street, delighted. “That’s the best thing I’ve ever heard.”" },
    { t: 'p', text: "Wes drank his coffee. She had asked him on Sunday what an onside kick was. It had been a fair question too." },
    { t: 'p', text: "Then he looked at his own house, across the street, and something went out of his face and something else came in, and for a moment he was a different man: older, and careful, a man standing in his own yard looking at a window." },
    { t: 'p', text: "“Can I ask you a thing.” Lower. “Renner. Owen. The kid you found in the fall.”" },
    { t: 'p', text: "Wes held the cup." },
    { t: 'p', text: "“He’s stopped coming around. Not to dinner, not to anything. I texted him twice, nice texts, nothing. I went by his room and his roommate said he was at the library.” A breath through the nose that was nearly a laugh. “Nobody’s at the library that much.”" },
    { t: 'p', text: "He turned the cup in his hand, a quarter turn, and another." },
    { t: 'p', text: "“I liked that kid. I vouched for that kid. If something happened over there that I ought to know about, I want to know about it. I’m not stupid, Kincaid.” He looked straight at Wes. “And if he’s just done with us, fine. People get done. I’d just like to hear he’s all right. You’d know. You’re the one he trusts.”" },
    { t: 'p', text: "It was a good question, asked well, by a man who suspected his own house of something and would rather be told than find out. He was asking it of the one person on Jordan Avenue who could not answer it. Owen had said the thing on Wednesday, in a room, to the person he chose, and had walked out and sat on a step. It had been his to say. It was still his." },
    { t: 'choice', id: 'e6c8_owen', style: 'dialogue', prompt: "*Reid Halloran, with a coffee, asking as a friend. It is not yours.*", options: [
      { tag: 'Truth', text: "“He’s okay. He’s got his reasons. Ask him.”",
        fx: { flag: { reidOwen: 'reasons' }, log: "Mon Feb 8. Reid asked about Owen. I didn’t say." },
        blocks: [
          { t: 'p', text: "“He’s okay. He’s got his reasons. Ask him.”" },
          { t: 'p', text: "“He won’t tell me.”" },
          { t: 'p', text: "“Then he’s not ready to.”" },
          { t: 'p', text: "Reid looked at him for a long moment. It was not a hostile look. It was the look of a man reading a contract he has been told is standard, and finding that it is." },
          { t: 'p', text: "“That’s a real answer,” he said. “I don’t love it.”" },
          { t: 'p', text: "“I know.”" }
        ] },
      { tag: 'Steady', text: "“Give him room, Reid.”",
        fx: { flag: { reidOwen: 'room' }, log: "Mon Feb 8. Reid asked about Owen. I didn’t say." },
        blocks: [
          { t: 'p', text: "“Give him room, Reid.”" },
          { t: 'p', text: "Reid’s eyes came up quick. “That bad.”" },
          { t: 'p', text: "“I didn’t say bad. I said room.”" },
          { t: 'p', text: "Reid weighed that. He nodded, slowly, three times, as if each nod were a separate decision." },
          { t: 'p', text: "“Okay,” he said. “Room.”" }
        ] },
      { tag: 'Deflect', text: "“I’m not the one to ask.”",
        fx: { flag: { reidOwen: 'notme' }, log: "Mon Feb 8. Reid asked about Owen. I didn’t say." },
        blocks: [
          { t: 'p', text: "“I’m not the one to ask.”" },
          { t: 'p', text: "“You’re exactly the one to ask. That’s why I walked over.”" },
          { t: 'p', text: "“Then I’m not the one to answer.”" },
          { t: 'p', text: "Reid laughed, short, and pointed the coffee at him. “Care says you do that. She says it’s like questioning a door.”" }
        ] },
      { tag: 'Tell', text: "“He went to the Dean.”", cond: "false",
        lockedHint: "It is Owen’s to say. Owen said it once already, to the person he chose." }
    ] },
    { t: 'p', text: "Reid stood a moment longer. Then he said the next thing to the sidewalk between them, as if he had decided it on the way over." },
    { t: 'p', text: "“Tell him the door’s open. Mine. Not the house’s.” He looked up. “Mine.”" },
    { t: 'p', text: "He meant that too. Wes could hear the difference between the two doors in it, and so, plainly, could Reid." },
    { t: 'p', text: "“If he asks me,” Wes said." },
    { t: 'p', text: "“That’s all I’m asking.” And then he was Reid again, all at once, as if a light had come back on in a room. “And bring Arnett by. Not this month. This month’s a zoo. March. I’ll do burgers.”" },
    { t: 'p', text: "He went back across Jordan without looking either way. On his own top step he turned and lifted the coffee, like a man at the end of a dock, and went in." },
    { t: 'p', text: "Wes picked up the chisel." },
    { t: 'p', text: "Behind him the porch boards creaked once. Tack was in the doorway in the UK cap, with the coffee can of sunflower seeds under his arm, and had been there long enough. He split a seed with his front teeth and looked across the street at the door Reid had gone in by." },
    { t: 'p', text: "“That one’s gonna be a good man or a real good liar,” Tack said. “Ain’t decided.”" },
    { t: 'p', text: "He went in. Wes went back to the ice. It came up in a single plate the size of a tray, the way it does when you have been at the edge of it long enough." }
  ],
  next: 'ruling_noon'
});
