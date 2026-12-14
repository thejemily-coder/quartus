// S6E03 two_minutes — "Two Minutes Apart" — TIER-1. Group E. sc 23, target 1,200.
// Fri Sep 17, 2010, 11:44 PM – Sat Sep 18, 1:00 AM. The house; the Accord on 37; an apartment across town (Aisha's cutaway).
// Reads s6ClosetFirst (her | him): separate text. On BOTH paths Kasia (on the stair) sees only Caroline come back into the front room alone,
//   from the kitchen side, face fixed, sweater straight. Kasia never sees Wes come from the same hall.
//   'her': he counted 120 in the room and locked it (green_door); out through the kitchen and the yard, in by the front porch.
//   'him': he is already at the front door with the clicker; after the three leave he goes back down the hall and locks the padlock
//   (he told her in green_door that he would come back and lock it).
// c12 s6e03c12_kasia (meet | not) -> s6KasiaLook; wes.exposure +1 on meet (< 40). Kasia says nothing to anyone tonight.
// m14 s6e03m14_weather (true | fine) -> s6e3DaniWeather; dani.bond +1 on true (< 30). Dani's text VERBATIM. s6DaniSunday = april (thread above).
// Aisha's number: s6e3AishaNumber. NO CAUTION by word or text (S6E03-6). Wes drinks nothing; drives north on 37 at 12:30 for Walt's Saturday.
// Last line of his: his shirt smells of her. Then Aisha cutaway (1:00 AM).
// NEVER: Kasia seeing them together; a caution or rule; Wes drinking; Aisha told anything; Caroline's interior; "Wes" from Caroline.
PART('two_minutes', {
  title: "Two Minutes Apart",
  location: "Phi Lambda Nu · North Jordan Avenue; then State Road 37",
  time: 'Fri Sep 17, 2010 · 11:44 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'if', cond: "f.s6ClosetFirst === 'her'", then: [
      { t: 'p', text: "He snapped the padlock shut on the hasp and stood a moment in the back hall with his hand flat on the green paint, as if the door might need steadying. It did not. He put the key back down his shirt. It was warm." },
      { t: 'p', text: "He did not go through the front room. He went out through the kitchen, past Teo’s empty trays, and out the back door into the yard. The grass crackled under him. He walked the length of the house in the dark, the long way, and came up the front steps from the street like a man who had been seeing somebody to a car." },
      { t: 'p', text: "The front room was as loud as he had left it. Caroline was already in it." },
      { t: 'p', text: "She stood just inside the arch from the hall, by the bookcase, with a cup of water that she must have taken from the kitchen on her way through. Her sweater was straight. Her hair was in order. Her face was fixed, as a picture is fixed to a wall: level, and not going anywhere." },
      { t: 'p', text: "Kasia was on the stairs, four steps up, with the camera at her wrist. She was looking at Caroline. She had seen her come out of the hall from the kitchen side, alone. She had not seen anything else, because there had been nothing else to see from there. He had come in by the porch." }
    ] },
    { t: 'if', cond: "f.s6ClosetFirst === 'him'", then: [
      { t: 'p', text: "He came out of the back hall into the kitchen, said “Basement” to a sophomore who wanted cups, and went straight through the front room to the door. He took the clicker out of his pocket. It said a hundred and two. He clicked a couple in who had been on the porch the whole time and did not need clicking, and they looked at him oddly, and he let them." },
      { t: 'p', text: "He stood at the door and counted, the way he had been counting all night. At a hundred and twenty he did not turn round." },
      { t: 'p', text: "He did not have to. Kasia was on the stairs, four steps up, with the camera at her wrist, and Kasia turned her head, and he watched it turn." },
      { t: 'p', text: "Caroline had come into the front room alone, from the hall on the kitchen side. She had a cup of water that she must have taken from the kitchen on her way through. Her sweater was straight. Her hair was in order. Her face was fixed, as a picture is fixed to a wall: level, and not going anywhere. She went and stood by the bookcase." },
      { t: 'p', text: "Kasia had seen her come out of that hall by herself. She had not seen him come out of it. He had been at the front door for two minutes with a clicker in his hand, in front of everybody." }
    ] },
    { t: 'p', text: "Kasia looked at Caroline for a while. She did not go down to her. She did not raise the camera. He watched her put it somewhere. He had watched women on this street put things somewhere all year, and he knew the look of a drawer being shut on something." },
    { t: 'p', text: "A minute later Kasia’s look came off Caroline and went across the room, slowly, as if it had been looking for something else all along and had only now remembered what. It found him." },
    { t: 'choice', id: 's6e03c12_kasia', style: 'action', prompt: "Kasia, from the stair. Her look has found you.", options: [
      { tag: 'Meet it', text: "Hold it.",
        fx: { flag: { s6KasiaLook: 'meet' }, log: "Fri Sep 17. Kasia looked at me from the stairs after Caroline came back alone. I held it." },
        blocks: [
          { t: 'p', text: "He held it. He did not know what his face was doing and did not try to arrange it. He looked back at her across the room and the noise." },
          { t: 'p', text: "Kasia tipped her head, perhaps a degree. It was the smallest possible acknowledgment that a question existed. Then she looked away first, at nothing, and went down the stairs to Bernie." },
          { t: 'if', cond: "(s['wes.exposure'] || 0) < 40", then: [ { t: 'set', fx: { stat: { 'wes.exposure': 1 } } } ] }
        ] },
      { tag: 'Look away', text: "Check a wristband.",
        fx: { flag: { s6KasiaLook: 'not' }, log: "Fri Sep 17. Kasia looked at me from the stairs after Caroline came back alone. I looked at a wristband." },
        blocks: [
          { t: 'p', text: "He looked down. A boy in a fleece vest was coming up from the basement, and Wes took his wrist, turned it, read the orange band as if it might be forged, and let it go. The boy said, “Dude.” When Wes looked up again Kasia was on her way down the stairs to Bernie, and her back told him nothing at all." }
        ] }
    ] },
    { t: 'p', text: "Kasia said nothing to anyone. Not that night." },
    { t: 'card', kind: 'time', text: "11:55 PM" },
    { t: 'p', text: "They left at five to twelve, the three of them, the way they had come. At the door Drew was beside him, and two sophomores were on the rail with their cups." },
    { t: 'p', text: "“Goodnight, Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "She went down the steps without looking back. There was no Saab at the curb. They had walked, and they walked home, up Jordan under the streetlights toward the Kappa Rho end." },
    { t: 'p', text: "Bernie turned round on the sidewalk, walking backward for three steps, and called up to the porch, “Great house. Great cookies.” She had not heard one word of anything. She had had a lovely time." },
    { t: 'p', text: "That was all. No text came after, and he did not wait for one. Nothing came about the door at the end of the back hall, or the house, or the next time. She had said two minutes apart, and they had been two minutes apart, and she had gone home." },
    { t: 'if', cond: "f.s6ClosetFirst === 'him'", then: [
      { t: 'p', text: "He went back down the hall and found the green door shut, as she had said she was able to shut it. He snapped the padlock through the hasp and stood for a second with his hand on the paint. Then he went back to the front door." }
    ] },
    { t: 'p', text: "Dani had come in at eleven with four people from mock trial, all of them very pleased with themselves. He had clicked them in himself. She had said “Carmel,” and gone past, and taken up a position by the front windows with a cup of pop and a view of the room, which was how Dani attended parties. She had been at the windows when he came back in. She caught his eye across the room once, after that, and did not come over." },
    { t: 'p', text: "At ten past twelve his phone moved in his pocket." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
      { from: 'dani', text: "u looked like a weather report at the party. not a nice one.", time: 'Sat 12:10 AM' }
    ] },
    { t: 'p', text: "He looked across the room. She was not looking at him. She was talking to a boy from mock trial and holding her phone face down against her leg like a verdict in an envelope." },
    { t: 'choice', id: 's6e03m14_weather', style: 'phone', app: 'sms', thread: 'Dani (5)', time: 'Sat 12:11 AM', prompt: "*u looked like a weather report at the party. not a nice one.*", options: [
      { tag: 'True', text: "*accurate*", sms: "accurate",
        fx: { flag: { s6e3DaniWeather: 'true' }, log: "Sat Sep 18, past midnight. Dani said I looked like a bad weather report at the party. I told her it was accurate." },
        blocks: [
          { t: 'p', text: "Across the room he watched her turn the phone over and read it. She did not look up. She typed one thing with her thumb." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
            { from: 'dani', text: "i know. i was standin right there.", time: 'Sat 12:12 AM' }
          ] },
          { t: 'if', cond: "(s['dani.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'dani.bond': 1 } } } ] }
        ] },
      { tag: 'Fine', text: "*i’m fine*", sms: "i’m fine",
        fx: { flag: { s6e3DaniWeather: 'fine' }, log: "Sat Sep 18, past midnight. Dani said I looked like a bad weather report at the party. I told her I was fine." },
        blocks: [
          { t: 'p', text: "Across the room he watched her turn the phone over and read it. She did not look up and she did not answer. She put it in her back pocket. It was the way she had always told him he was lying: by not bothering to say so." }
        ] }
    ] },
    { t: 'p', text: "At twenty past twelve Aisha came to the front door with her flannel over her arm. The linebacker’s cousin was nowhere. She stopped in front of him." },
    { t: 'p', text: "“You left in the middle of my sentence.”" },
    { t: 'p', text: "“I did.”" },
    { t: 'p', text: "“It was a good sentence.”" },
    { t: 'p', text: "She held out her hand, and after a second he understood and put his phone in it. She typed with her thumb, fast, the white tape still on two fingers. She handed it back." },
    { t: 'p', text: "“Finish it some time,” she said, and went down the steps into the dark, and did not look back either." },
    { t: 'p', text: "There was a new contact on his screen. *Aisha Bellamy.* He looked at it. He did not decide anything about it. He put the phone away." },
    { t: 'set', fx: { flag: { s6e3AishaNumber: true } } },
    { t: 'card', kind: 'time', text: "12:30 AM" },
    { t: 'p', text: "He gave Drew the clicker. It said a hundred and nineteen, which was nine over and which they agreed not to discuss. He told him the room off the furnace was locked, and that for the next thirty hours anything behind a locked door in the house was the president’s problem. Drew said, “Drive safe,” and meant the words exactly, and nothing else." },
    { t: 'p', text: "The Accord was behind the house. He drove out past the dark Zeta house and down to Third and out to 37 and north. He had had nothing all night but Coke, and he was more awake than he had been in a week. He ran the windows down. The air came in warm and dry and smelled of cut fields and diesel. He was due on a roof in Westfield at seven." },
    { t: 'p', text: "His shirt smelled of her." },
    { t: 'card', kind: 'time', text: "1:00 AM · South Dunn Street" },
    { t: 'p', text: "Aisha Bellamy sat on her couch with a bag of ice on her own left knee, out of habit; nothing was wrong with it. Her roommate came out in a towel and asked how the frat party was." },
    { t: 'p', text: "“Fine. There’s a guy.”" },
    { t: 'p', text: "“Cute?”" },
    { t: 'p', text: "“Cute.” Aisha thought about it, and laughed at herself, once, for having to. “Belongs to somebody. He doesn’t know it and she does.”" },
    { t: 'p', text: "She got up and changed the ice." }
  ],
  next: 'stinger'
});
