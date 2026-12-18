// S6E10 eleven_to_one — "Eleven to One" (sc 15; Group C; target ~1,200). Hannah's texts are TIER-1 (write to the ledger).
// SAT Oct 30, 11:00 PM - SUN Oct 31, 12:44 AM. Lambda Nu, the party (Piper left at ~10:55 for the WIUX overnight; the booth cutaway is not_done's).
// Isaiah and Simone, blue (Avatar; she did the ears); his comic beat ("I declined to have heard it." / "He declined out loud. Twice."); leaving at one.
// Dani, a dead prom queen (sash MOST LIKELY TO), two Briscoe RAs; her beat out of Reid's hearing; "That's a costume and a half." VERBATIM, to Simone.
//   m8 s6e10m8_dani (meet | drink) -> s6e10Dani; dani.bond +1 on meet (<30).
// 11:30 Hannah (LG enV3; lowercase; "ur"): picture message, her own clinical scrubs, paper sign "a nurse, ironically."; the sheet's texts VERBATIM; she names
//   nobody; m9 s6e10m9_hannah (chart | ironic) -> s6e10Hannah; her last: "carmel."; hannah.bond +1 (<35).
// Natalie Weller at the cooler (Kappa Rho; a Ghostbuster, her costume): she looked up the butter; one extra second; she does NOT ask. m10 s6e10m10_natalie
//   (concept | nod) -> s6e10Natalie; natalie.spark +1 (<30). Reid as Gatsby, "old sport". 12:35 Caroline not in the front room. 12:44 her text, her form:
//   "Where I am: your library. The door is shut." The flannel over the banister since eleven (every c5 version); he goes up (hand-off to the_library).
// isaiah.bond +1 (<30). NEVER: Hannah at Lambda Nu; Hannah naming Caroline; Dani guessing the physical; a FRIENDS joke in Reid's hearing; Natalie flirting or asking.
PART('eleven_to_one', {
  title: "Eleven to One",
  location: "Lambda Nu · the party",
  time: 'Sat Oct 30, 2010 · 11:00 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Piper had been gone five minutes when the Na’vi arrived." },
    { t: 'p', text: "Isaiah came through the front door blue from the hairline to the collar, with Simone behind him the same blue, a shade more even. She had done his ears. They were good ears, glued on with something from a hardware store, and he held his head very still, like a man carrying a full glass." },
    { t: 'p', text: "“Film ran long,” Isaiah said. He had come straight from watching tape, where walk-ons were not asked their opinion. “I have practice. I’m leaving at one.” He said it with great dignity, as a blue man, and the room believed him." },
    { t: 'p', text: "He took a cup from Wes and did not drink from it. He looked at Wes for a moment over the rim, the way he had looked at him across a dorm room for two years." },
    { t: 'p', text: "“I heard a thing in the weight room,” Isaiah said. “I declined to have heard it.”" },
    { t: 'p', text: "Simone took his elbow. “He declined out loud,” she said. “Twice. To a walk-on from Muncie. He said, *I decline to have heard that, Patrick.* Patrick didn’t know what to do with his hands.”" },
    { t: 'p', text: "“It was a formal declining,” Isaiah said." },
    { t: 'if', cond: "(s['isaiah.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'isaiah.bond': 1 } } } ] },
    { t: 'p', text: "Dani came in at ten past eleven, dead." },
    { t: 'p', text: "She wore a pink satin dress torn at the hem, a tiara at a slant, and a sash that said ***MOST LIKELY TO*** and then nothing, because the rest had been cut off with scissors. Behind her were two Briscoe RAs in tuxedo T-shirts and green faces, her court, carrying her purse between them by its handles like a stretcher." },
    { t: 'p', text: "She came straight across the front room to Wes. Reid was in the dining room behind two closed pocket doors, calling a freshman old sport; Dani had checked where he was the way she checked a sign-in sheet." },
    { t: 'if', cond: "f.s6Costume === 'jeans'", then: [
      { t: 'p', text: "She looked him up and down, towel over jeans and all. “You came as a man who got out of the shower halfway.”" }
    ], else: [
      { t: 'if', cond: "f.s6Costume === 'horse'", then: [
        { t: 'p', text: "She looked him up and down, towel and broom. “You came as a guy who’s about to mop.”" }
      ], else: [
        { t: 'p', text: "She looked him up and down, all of the towel. “You came as a guy who lost a bet with his own bathroom.”" }
      ] }
    ] },
    { t: 'p', text: "“It was a vote.”" },
    { t: 'p', text: "“It’s always a vote with you people.” She adjusted the tiara. “So. I’m told you cheated on a girl in pearls.” She held up one finger, as at the desk. “I checked. You don’t have a girl in pearls. You have a girl in a headset. I met her on your steps. She liked my corpse.”" },
    { t: 'p', text: "“She does that.”" },
    { t: 'p', text: "“I liked her. Don’t tell her. I ain’t done deciding.”" },
    { t: 'p', text: "Then Dani looked past him, across the front room, to where Daisy Buchanan stood by the fireplace in ivory and beads, her pearls worn long, talking to Kasia. She looked at that for a while. Then she looked back at Wes, in a towel, with a bottle of body wash in his hand. She turned to Simone, who always knew where the good part of a room was." },
    { t: 'p', text: "“That’s a costume and a half,” Dani said." },
    { t: 'p', text: "Simone did not ask which. Simone looked where Dani had looked, and then at her own blue hands, and said nothing at all, which was its own review." },
    { t: 'p', text: "Dani’s eyes came back to him. They were made up to look dead, and they were not." },
    { t: 'choice', id: 's6e10m8_dani', style: 'action', prompt: "Dani’s look, across the eight inches between you. She knows who you’re in love with. She has never said the name.", options: [
      { tag: 'Meet it', text: "Hold it.",
        fx: { flag: { s6e10Dani: 'meet' }, log: "Sat Oct 30, the party. Dani came as a dead prom queen and said something to Simone. She looked at me after. I held it." },
        blocks: [
          { t: 'p', text: "He held it. He did not explain anything with his face, and he did not look away first. Dani watched him for as long as it took one of her RAs to find a cup. Then she nodded, once. It was not approval. It was a desk clerk initialing a line." },
          { t: 'if', cond: "(s['dani.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'dani.bond': 1 } } } ] }
        ] },
      { tag: 'Drink', text: "Look at your cup.",
        fx: { flag: { s6e10Dani: 'drink' }, log: "Sat Oct 30, the party. Dani came as a dead prom queen and said something to Simone. She looked at me after. I looked at my cup." },
        blocks: [
          { t: 'p', text: "He looked at his cup. There was nothing in it worth looking at. When he looked up she had turned to her court and was telling them where the bathroom was, and she did not look at him again for an hour." }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "11:30 PM" },
    { t: 'p', text: "The 3GS buzzed against the towel. It was a picture message, which took the phone some time to believe." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "[photo]", time: 'Sat 11:30 PM' }
    ] },
    { t: 'p', text: "Hannah, in a Forest Quad lounge across campus, against a cinder-block wall with paper bats taped to it. She was in her own clinical scrubs, the blue ones she wore on a hospital floor on Mondays. She was holding a sheet of notebook paper against her chest. On it, in black marker, in her handwriting: ***a nurse, ironically.*** She was not smiling. That was the joke." },
    { t: 'p', text: "The texts came one after another, as though they had been written in advance and were being released on a schedule." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "also. heard u cheated on a girl ur not dating with a girl u werent dating. efficient.", time: 'Sat 11:31 PM' },
      { from: 'hannah', text: "i have the timestamps kincaid. friday was friday. u were single till sunday noon.", time: 'Sat 11:32 PM' },
      { from: 'hannah', text: "ur innocent of the only thing theyre saying.", time: 'Sat 11:33 PM' },
      { from: 'hannah', text: "not of the sure.", time: 'Sat 11:33 PM' }
    ] },
    { t: 'p', text: "Dani had told her the week. He did not have to be told that." },
    { t: 'p', text: "She had kept her own chart, and her own chart cleared him of the only thing the row was saying. She had not let him off the other thing. She had never once in his life let him off the other thing." },
    { t: 'choice', id: 's6e10m9_hannah', style: 'phone', app: 'sms', thread: 'hannah', time: 'Sat 11:36 PM', prompt: "*not of the sure.* Hannah, in scrubs, across campus, waiting for the reply.", options: [
      { tag: 'Chart', text: "*put it in the chart.*", sms: "put it in the chart.",
        fx: { flag: { s6e10Hannah: 'chart' }, log: "Sat Oct 30. Hannah sent a photo in her scrubs. She'd heard the rumor and had the timestamps. Not innocent of the sure. I told her to put it in the chart." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'wes', text: "put it in the chart.", time: 'Sat 11:36 PM' },
            { from: 'hannah', text: "its in. its been in since monday.", time: 'Sat 11:38 PM' },
            { from: 'hannah', text: "carmel.", time: 'Sat 11:38 PM' }
          ] }
        ] },
      { tag: 'Ironic', text: "*the scrubs are ur actual clothes reyes*", sms: "the scrubs are ur actual clothes reyes",
        fx: { flag: { s6e10Hannah: 'ironic' }, log: "Sat Oct 30. Hannah sent a photo in her scrubs. She'd heard the rumor and had the timestamps. Not innocent of the sure. I told her the scrubs are her actual clothes." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'wes', text: "the scrubs are ur actual clothes reyes", time: 'Sat 11:36 PM' },
            { from: 'hannah', text: "thats what makes it ironic. three people here think im a sexy nurse. im a tired one.", time: 'Sat 11:38 PM' },
            { from: 'hannah', text: "carmel.", time: 'Sat 11:38 PM' }
          ] }
        ] }
    ] },
    { t: 'if', cond: "(s['hannah.bond'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'hannah.bond': 1 } } } ] },
    { t: 'card', kind: 'time', text: "11:52 PM · the cooler" },
    { t: 'p', text: "Natalie Weller was at the cooler on the back porch in a tan jumpsuit with a name patch and a backpack with dryer hose coming out of it. She was a Ghostbuster. She had built the proton pack herself, she told anyone who looked at it, out of a Jansport and a trip to Lowe’s." },
    { t: 'p', text: "She saw him and held up a finger, the way a person does who has been waiting three weeks to finish a sentence." },
    { t: 'p', text: "“I looked it up,” Natalie said. “The butter. At the movies.” She had clearly been carrying it since the first week of October. “It *is* a concept. It’s palm oil and a dream. There’s a flavoring, and the flavoring has a *name.* I was upset for a whole day.”" },
    { t: 'choice', id: 's6e10m10_natalie', style: 'dialogue', prompt: "Natalie Weller, in a proton pack, three weeks after the butter pump, delivering the findings.", options: [
      { tag: 'Concept', text: "“Told you. A concept.”",
        fx: { flag: { s6e10Natalie: 'concept' }, log: "Sat Oct 30, the cooler. Natalie Weller looked up the movie butter. Palm oil and a dream. I told her I told her: a concept." },
        blocks: [
          { t: 'p', text: "“Told you,” Wes said. “A concept.”" },
          { t: 'p', text: "“You did. I want it on the record that you were right and I was upset.” She pointed the dryer hose at him, lightly, as a ruling. “Nobody’s ever right about anything I can look up.”" }
        ] },
      { tag: 'Nod', text: "Nod, gravely, like a man accepting a lab result.",
        fx: { flag: { s6e10Natalie: 'nod' }, log: "Sat Oct 30, the cooler. Natalie Weller looked up the movie butter. Palm oil and a dream. I nodded like a man getting a lab result." },
        blocks: [
          { t: 'p', text: "He nodded gravely, as a man nods who has been told his levels." },
          { t: 'p', text: "Natalie laughed, a real one, surprised out of her. “That’s exactly the face. That’s the face I made.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['natalie.spark'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'natalie.spark': 1 } } } ] },
    { t: 'p', text: "She filled her cup. She had heard there was a story going around with his name in it; he could see that she had, in one extra second of looking at him over the cooler lid, the way a person looks at a car they have heard was in the paper. She did not ask. She said, “Happy Halloween, Old Spice,” and went back inside with the proton pack bumping the door frame." },
    { t: 'p', text: "Inside, Reid was working the front room in a white suit, a hand on any shoulder that came near it. He called a freshman old sport, and the freshman said thank you, sir, and Reid said *no, old sport,* and the freshman said it back, and Reid was so pleased he poured the boy a cup himself." },
    { t: 'card', kind: 'time', text: "12:35 AM" },
    { t: 'p', text: "At twenty-five to one Wes was in the front hall with a cup he was not drinking, and Caroline was not in the front room." },
    { t: 'p', text: "He did not look for her. He knew without looking, the way he knew the hour. Reid was by the fireplace with two Zetas, telling them about the Northwestern game as though he had played in it. Kasia was on the bottom stair, with nobody, looking at the front door." },
    { t: 'p', text: "At 12:44 the phone buzzed in his hand." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'caroline', text: "Where I am: your library. The door is shut.", time: 'Sun 12:44 AM' }
    ] },
    { t: 'p', text: "He read it once. It did not need a second time. It had a capital and a colon and a period, and every one of them had been decided." },
    { t: 'p', text: "His flannel had been over the newel post of the banister since eleven, when the porch door started standing open and the hall went cold. He took it down and put it on and did not button it. He set the cup on the stair rail, where it would be found by someone in the morning, and went up." }
  ],
  next: 'the_library'
});
