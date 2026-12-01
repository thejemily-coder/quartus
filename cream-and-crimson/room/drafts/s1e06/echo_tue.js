PART('echo_tue', {
  title: "A Picture of a Heart",
  location: "The Accord; Bloomington Hospital, outpatient cardiology, first floor",
  time: "Tue Oct 13, 2009 · 9:35 AM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Isaiah had made a team on Monday and was going to a hospital on Tuesday, in that order, the way he had said he would." },
    { t: 'p', text: "He had dressed for it. The collared shirt, the white one, ironed at seven on a bath towel on the desk. He had the appointment card in his teeth while he fixed the collar in the visor mirror, and he talked around it." },
    { t: 'p', text: "“You dress up for a picture.”" },
    { t: 'p', text: "The Accord sat at the light on Second Street with the heater on high and doing nothing about it yet. Isaiah put the card in his shirt pocket. Then he prayed, eyes open, looking out the windshield at the light, with his lips only. Wes watched the light too, and let it be red as long as it wanted." },
    { t: 'if', cond: "f.icu === 'alone' || f.icu === 'isaiah'", then: [
      { t: 'p', text: "It was the same building as Sunday. A different door." }
    ], else: [
      { t: 'p', text: "It was the building Owen Renner was in. A different door." }
    ] },
    { t: 'p', text: "The waiting room had carpet the color of oatmeal and a fish tank against the far wall, with one angelfish in it going back and forth like a man waiting on a call. Isaiah looked at it with real pleasure." },
    { t: 'p', text: "“Everybody in this town with bad news has got a fish tank,” he said, sunny, and took the clipboard from the window." },
    { t: 'p', text: "Wes read it over his shoulder, because he was a surgeon’s son and could not help reading forms. Name. Date of birth. Medications. Then, halfway down, in the same type as everything else: *Have you ever fainted or nearly fainted during exercise?*" },
    { t: 'p', text: "Isaiah held the pen over it. He looked at Wes. He did not say anything, and Wes did not either." },
    { t: 'p', text: "He checked *yes.* It took him about as long as a free throw." },
    { t: 'p', text: "Then he went on to the next one, which was allergies, and wrote NONE in capitals, like a man who had finally been handed an easy one." },
    { t: 'p', text: "At ten past ten a woman in a cardigan opened the inside door with a chart against her chest. “Isaiah?”" },
    { t: 'p', text: "He stood up. He buttoned the top button of the shirt, which he had left open in the car, and then he turned around in the middle of the oatmeal carpet." },
    { t: 'p', text: "“You coming in, or you holding the door?”" },
    { t: 'choice', id: 'e6m6_echo', style: 'dialogue', prompt: "*“You coming in, or you holding the door?”*", options: [
      { tag: 'Ask', text: "“Which do you want?”",
        fx: { stat: { 'wes.asks': 1, 'isaiah.bond': 1 }, flag: { echoRoom: 'asked' }, log: "Tuesday at ten. He told me the day." },
        blocks: [
          { t: 'p', text: "“Which do you want?”" },
          { t: 'p', text: "Isaiah gave it the time he gave a free throw. Nobody had ever asked him that in a doorway, and it showed." },
          { t: 'p', text: "“…In.” He pointed at Wes. “Don’t narrate.”" }
        ] },
      { tag: 'In', text: "Go in.",
        fx: { stat: { 'isaiah.bond': 1 }, flag: { echoRoom: 'in' }, log: "Tuesday at ten. He told me the day." },
        blocks: [
          { t: 'p', text: "Wes stood up." },
          { t: 'p', text: "“All right,” Isaiah said. “You already seen me gray.”" }
        ] },
      { tag: 'Door', text: "“I’ve got the door.”",
        fx: { flag: { echoRoom: 'out' }, log: "Tuesday at ten. He told me the day." },
        blocks: [
          { t: 'p', text: "“I’ve got the door.”" },
          { t: 'p', text: "“That’s yours. You keep it.” Not unkind. He said it the way he said it about everything, and went in after the cardigan." }
        ] }
    ] },
    { t: 'if', cond: "f.echoRoom === 'out'", then: [
      { t: 'p', text: "Forty minutes. Wes had the fish tank and a *Sports Illustrated* from August with the address label torn off, and he read the same page of it until he could have recited the ads." },
      { t: 'p', text: "He knew how it was done. On the left side, his father had said once over a pot roast, because Teddy had asked, so the heart comes forward against the wall of the chest where the wand can find it. Wes sat with the magazine and pictured Isaiah on his side in there, top knee bent, and stopped picturing it." },
      { t: 'p', text: "Across from him an old man in a feed cap had a crossword folded small on his knee. At some point he looked up over it. “Your dad in there?”" },
      { t: 'p', text: "“My roommate.”" },
      { t: 'p', text: "“Huh.” The man considered that. “Young for it.”" },
      { t: 'p', text: "“He’s eighteen.”" },
      { t: 'p', text: "The man nodded as though that settled something, and went back to his crossword, and did not look up again." },
      { t: 'p', text: "The angelfish went back and forth. Somewhere behind the wall, faint, under the hum of the building, a sound came and went that was like a washing machine heard from the next apartment. He did not know it was anything. He listened to it anyway, and looked at his watch, and did not look at his watch." },
      { t: 'p', text: "At ten to eleven Isaiah came out buttoning the collar, one button at a time, from the bottom." },
      { t: 'p', text: "“It’s a picture. I told you.” He tucked the shirt in with the flat of his hand. “She put jelly on me like a biscuit.”" }
    ], else: [
      { t: 'p', text: "The room was dim and small. A table with paper on it, a machine on a cart, a screen. Isaiah hung the white shirt on a hook by its collar so it wouldn’t crease, and stood there a second in his undershirt, and then took that off too." },
      { t: 'p', text: "The tech had done nine of these today and was gentle about all of it. “It’s cold, hon. Everybody says.” She had a radio on the counter, very low. Kings of Leon, the one that was on every station that year, a man asking to be of use to somebody." },
      { t: 'p', text: "Isaiah lay down on his left side. Top knee bent. Chin down. Exactly the position." },
      { t: 'p', text: "Wes saw it and put it somewhere and kept his face where it was." },
      { t: 'p', text: "The screen was turned half away. What he could see of it was gray weather, a storm in a small space, and in the middle of the weather something opening and closing like a hand. Then she turned the sound on, and the room filled with it: a washing machine heard through a wall, a slosh and a thud, a slosh and a thud." },
      { t: 'p', text: "Isaiah looked at the ceiling tiles. “That’s me?”" },
      { t: 'p', text: "“That’s you, hon.”" },
      { t: 'p', text: "“It’s loud in there.”" },
      { t: 'p', text: "Wes thought of a four-year-old asleep with her ear on his breastbone, two hours, a Saturday in a different life. She had been listening to this. He had never heard it from the outside." },
      { t: 'p', text: "The tech stopped the picture twice. Each time she ran a cursor across the gray and clicked, and clicked again, and wrote nothing down that he could see. Her face was a professional’s face. Wes had been reading his father’s across a dinner table for eighteen years, and he read hers, and got nothing." },
      { t: 'if', cond: "f.echoRoom === 'asked'", then: [
        { t: 'p', text: "He did not narrate. Isaiah, flat on his side, found him with his eyes once, checking, and Wes gave him nothing to listen to but the machine." }
      ] },
      { t: 'p', text: "Afterward she wiped him off with paper towels, brisk, like a mother with a kid at a picnic. Isaiah put the undershirt on, and the white shirt, and buttoned the collar from the bottom." },
      { t: 'p', text: "“Jelly,” he said to Wes, low, delighted. “Like a biscuit.”" }
    ] },
    { t: 'p', text: "They went out through the oatmeal room and down the long hall toward the front." },
    { t: 'p', text: "“The doctor reads it,” Isaiah said. “They call.”" },
    { t: 'p', text: "“When?”" },
    { t: 'p', text: "“She said a week, about. She said it like weather.”" },
    { t: 'p', text: "At the automatic doors he stopped. They opened for him and stayed open, waiting, letting the cold in around both of them." },
    { t: 'p', text: "“You notice she didn’t say *looks fine.*”" },
    { t: 'p', text: "“They’re not allowed to.”" },
    { t: 'p', text: "“I know they’re not allowed to.” He looked out at the lot. “I’m saying I noticed.”" },
    { t: 'p', text: "Behind them, past the information desk, was the bank of elevators. Upstairs, on four now, there was a boy from Batesville who was off the monitors. They both knew it." },
    { t: 'if', cond: "f.icu === 'alone' || f.icu === 'isaiah'", then: [
      { t: 'p', text: "“Tell him I said he owes me a morning,” Isaiah said, and went out through the doors into the cold, collar buttoned, like a man leaving church." }
    ], else: [
      { t: 'p', text: "Nobody said anything about it. The elevator was right there. They walked past it, and the doors let them out into the cold." }
    ] },
    { t: 'p', text: "In the car Wes had the phone in his pocket and his father two buttons down in it. He did not call. It was not his to call about. Isaiah had told him the day, and the day was what he had been told." }
  ],
  next: 'wells_two'
});
