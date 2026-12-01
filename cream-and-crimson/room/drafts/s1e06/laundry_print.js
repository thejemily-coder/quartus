PART('laundry_print', {
  title: "Right Side Out",
  location: "Briscoe Quad · the basement laundry room",
  time: 'Sat Oct 10, 2009 · 11:10 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He had run the stadium in shorts, and showered, and then put Friday’s jeans back on. He could not have defended it to a jury. Dani found him in them at ten, at his desk, reading the same page of managerial accounting he had been reading at nine. The jeans had a stiff place at the left knee. She looked at the knee once." },
    { t: 'p', text: "“Three people told you to change,” she said. “I’m the fourth and I got a key to this building.”" },
    { t: 'p', text: "So at ten past eleven he was in the basement in gym shorts and her Bears fleece, holding a pillowcase of his own clothes like a boy who had been walked to the office. Nine dryers were going. The room smelled of hot lint and somebody’s mountain spring." },
    { t: 'p', text: "The jeans went into number four by themselves. She set the dial to hot with two fingers, dropped the lid and stood on it a second with the flat of her hand, and her face while she did it was the face of a woman disposing of a witness. Then she got her cup of ice off the next machine and chewed a piece at him." },
    { t: 'p', text: "“They’re clean now. Legally. Whatever comes out of there is just pants.”" },
    { t: 'p', text: "She had his lanyard on over the track shirt, and the red polish was down to islands. She sorted his pillowcase onto a washer lid in two piles, and she hummed while she did it. It was Rihanna, the one with the *bum bum be-dum* in it. She hummed like she sang, with total commitment and about a county off." },
    { t: 'p', text: "The folding table was empty. It was a Saturday morning with every dryer in the room turning, and nobody had folded a stranger’s clothes on it. Somebody’s pajama pants were in a wad on top of number six. They had cupcakes on them." },
    { t: 'p', text: "Dani looked at the pants. She looked at him. She had been on the landing Friday; she had heard him tell a kid on the floor where they knew each other from." },
    { t: 'p', text: "She took the pants down and folded them. She did it badly, in halves that didn’t meet, and she put them in the exact middle of the table and went back to his socks. Neither of them said a word about it." },
    { t: 'p', text: "“He got it,” she said, to a sock. It was the weather voice. “My dad. Warsaw. Second shift, starts December when some guy retires. He used your dad’s card himself. Called the number like he was calling a bookie.”" },
    { t: 'p', text: "“Dani. That’s—”" },
    { t: 'p', text: "“It’s two hours each way. Or it’s a room over a bait shop four nights a week, there’s a guy. Ma’s doing the math out loud at people. Gina wants his parking spot.” She matched two socks that did not match and rolled them anyway. “I told your dad not to. You told your dad not to. And my dad did it anyway, and it worked. I don’t know who I’m supposed to be mad at, Carmel. I’m real mixed.”" },
    { t: 'p', text: "“What’s it do to January?”" },
    { t: 'p', text: "“Don’t. I do that math at night. It’s daytime.”" },
    { t: 'p', text: "She went into the pillowcase up to the shoulder for whatever was left. What was left was at the bottom, where he had put it on Friday afternoon so that he would stop looking at it. It was navy, and inside out, and still folded in a square." },
    { t: 'p', text: "“This yours? It’s a medium.”" },
    { t: 'p', text: "She shook it out. She turned it right side out to go through the pockets, the way you do, and held it up by the shoulders to see what she had." },
    { t: 'p', text: "White block letters went across the chest, cracked from a dryer. **CARMEL LACROSSE.** Under them, small: *’09.*" },
    { t: 'p', text: "He stopped moving. All of it stopped: the hand that had been going for the detergent, the weight coming off the bad knee. He stood there in gym shorts with one arm out." },
    { t: 'p', text: "Dani had seen him still. She had watched him hold still for two hours under a sleeping four-year-old, on purpose, and had liked him for it. This was a different still, and she knew that in under a second. She did not say his name. She held the sweatshirt exactly where it was, at arm’s length, like something that might go off." },
    { t: 'p', text: "*He knew one person at Indiana who had played lacrosse for Carmel in the class of 2009. He had known it since the letters came around. The sweatshirt had been under a kid’s head on a landing, folded, with care, by somebody.*" },
    { t: 'p', text: "A dryer buzzed, long and flat. He breathed. His arm came down." },
    { t: 'p', text: "“Whose is it, Carmel?”" },
    { t: 'choice', id: 'e6m2_print', style: 'dialogue', prompt: "*She is holding it at arm’s length.*", options: [
      { tag: 'The door', text: "“It’s the door. That’s the name on it. I still can’t hand it to you.”",
        fx: { stat: { 'dani.trust': 1 }, flag: { print: 'door', daniKnowsPrint: true } },
        blocks: [
          { t: 'if', cond: "s['dani.trust'] > 10", then: [ { t: 'set', fx: { setStat: { 'dani.trust': 10 } } } ] },
          { t: 'p', text: "“It’s the door,” he said. “That’s the name on it. I still can’t hand it to you.”" },
          { t: 'p', text: "She looked at the letters. Then she looked at him." },
          { t: 'p', text: "“So the door plays lacrosse.”" },
          { t: 'p', text: "“Yes.”" },
          { t: 'p', text: "She took a breath on it, the same one she took on Warsaw. “Okay. I’m still not knocking. But it’s laundry now, Carmel. It’s in my building.” She folded it over her own arm, sleeves in, like a thing she had signed for." }
        ] },
      { tag: 'Home', text: "“A kid from home. He’s across the street.”",
        fx: { flag: { print: 'home', daniKnowsPrint: true } },
        blocks: [
          { t: 'p', text: "“A kid from home,” he said. “He’s across the street.”" },
          { t: 'p', text: "“Across the street like Zeta across the street.”" },
          { t: 'p', text: "“Yes.”" },
          { t: 'p', text: "“And his sweatshirt was under that kid.”" },
          { t: 'p', text: "“Yes.”" },
          { t: 'p', text: "There was a third question. He could see it; it had its coat on. She did not ask it, and he watched her not ask it." },
          { t: 'p', text: "“You people and your one town,” Dani said, and laid the thing over her arm." }
        ] },
      { tag: 'Lie', text: "“I don’t know. It was just there.”",
        fx: { stat: { 'dani.trust': -1, 'wes.temperFloor': 1 }, flag: { print: 'lie' } },
        blocks: [
          { t: 'p', text: "“I don’t know,” he said. “It was just there.”" },
          { t: 'p', text: "“Mm.”" },
          { t: 'p', text: "It was not the good one. She had watched him stop. Now she had watched him lie about why, and he had never done that to her, not once since a loading dock. She looked at the letters a moment more. Then she put it over her arm with the print turned in. It was the look she gave one of Trevor’s pages: something to be fixed Monday, with a ruler." }
        ] }
    ] },
    { t: 'p', text: "She washed it. It went into the machine farthest from the jeans, by itself, on cold." },
    { t: 'p', text: "“Like evidence,” she said. “I seen a show.”" },
    { t: 'p', text: "It was on the rinse when Naveen came down the basement stairs with the MacBook open on his forearm, like a waiter with a bad tray. He didn’t say hello. He turned the screen around." },
    { t: 'phone', app: 'fb', owner: 'wes', items: [
      { kind: 'status', from: 'Owen Renner', text: "He opened his eyes. He asked for his socks. Thank you all for the prayers. — Julie (his mom)", time: 'Today at 6:15am' }
    ] },
    { t: 'p', text: "Forty-one people liked it. Wes read it twice. He had last seen those socks in a pillowcase, warm, held open like a collection plate to a girl with cold hands." },
    { t: 'p', text: "“The waiting room takes non-family,” Naveen said. “Juice went at nine. He was back by nine-forty and he’s been in the shower since.”" },
    { t: 'p', text: "Nobody said anything. Number four changed gears. Dani bit a piece of ice in half." },
    { t: 'p', text: "“Go,” she said. “Or don’t. But decide it. Don’t just stand there getting older.”" },
    { t: 'choice', id: 'e6c2_icu', style: 'action', prompt: "*He opened his eyes. He asked for his socks.*", options: [
      { tag: 'Go', text: "Go. Tomorrow, when they’ll let somebody in. Alone.",
        fx: { stat: { 'owen.trust': 3 }, flag: { icu: 'alone', visitedOwen: true }, log: "Saturday, the laundry room. A sweatshirt, right side out." },
        blocks: [
          { t: 'p', text: "“Tomorrow,” he said. “When they’ll let somebody in.”" },
          { t: 'p', text: "“You want company?”" },
          { t: 'p', text: "“No.”" },
          { t: 'p', text: "“Good. I hate a hospital.” She handed him his own socks, rolled wrong. “Wear the other jeans.”" }
        ],
        then: 'cut_kasia' },
      { tag: 'Together', text: "Ask Isaiah. “You found him. You want to see him found?”",
        fx: { stat: { 'owen.trust': 2, 'isaiah.bond': 1, 'wes.asks': 1 }, flag: { icu: 'isaiah', visitedOwen: true }, log: "Saturday, the laundry room. A sweatshirt, right side out." },
        blocks: [
          { t: 'p', text: "“I’m going to ask Isaiah,” he said. “He found him. He ought to get to see him found.”" },
          { t: 'p', text: "Dani looked at Naveen. “He *asks* people now. Write that down.”" },
          { t: 'p', text: "“I’m not his biographer,” said Naveen, and typed something." }
        ],
        then: 'cut_kasia' },
      { tag: 'Don’t', text: "“He’s got people. He doesn’t need a guy from the laundry room.”",
        fx: { stat: { 'wes.want': -1 }, flag: { icu: 'no' }, log: "Saturday, the laundry room. A sweatshirt, right side out." },
        blocks: [
          { t: 'p', text: "“He’s got people,” he said. “He doesn’t need a guy from the laundry room.”" },
          { t: 'p', text: "Dani didn’t argue. She looked at the folding table, where the cupcake pants sat in the middle by themselves. She looked for about as long as it took him to notice." },
          { t: 'p', text: "“Okay,” she said. It was not one of his." }
        ],
        then: 'cut_kasia' }
    ] }
  ],
  next: 'cut_kasia'
});
