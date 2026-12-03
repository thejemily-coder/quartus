PART('letters', {
  title: "For Sale by Owner",
  location: "Zeta Chi’s front lawn, then 4 North lounge",
  time: 'Wed Nov 11, 2009 · 11:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'act', text: "Act Two · Who Wasn’t at It" },
    { t: 'p', text: "Eleven-forty, because midnight was the law." },
    { t: 'p', text: "Ten pledges came across Jordan Avenue in a column with forty yard signs under their arms. Teo had gotten them from a print shop on Walnut at a bulk rate and had the receipt folded in his wallet, in case anybody ever asked. Corrugated plastic, red on white, stakes like tuning forks. Sully’s Razr was in his breast pocket playing the Dropkick Murphys, “I’m Shipping Up to Boston,” through a speaker the size of a dime, so that the bagpipes came out sounding like a kettle with ambitions." },
    { t: 'p', text: "It took six minutes. They went in rows a surveyor would have respected, because Gabe had brought a tape measure." },
    { t: 'p', text: "**FOR SALE BY OWNER. MOTIVATED. INQUIRE WITHIN.**" },
    { t: 'if', cond: "has('colinKnowsJRD')", then: [
      { t: 'p', text: "The copy had come down from the chair that afternoon on an index card, in Colin’s telegraph hand, with one change to the last line. On every sign in the back row it read **INQUIRE: J.R.D.** Nobody on the lawn knew what that meant but Wes. Colin was at the library with four witnesses, and in the morning he would be very calm about it." }
    ] },
    { t: 'p', text: "Dell was ecstatic. He kept stepping back to the sidewalk to look at the whole effect, like a man hanging a picture. Gabe planted the last stake and stood up. “It is,” he announced, “unambiguously a speech act.”" },
    { t: 'p', text: "Sully did a cartwheel. On a surgically repaired knee, on cold grass, in the dark, and he landed it, arms up, a gymnast in a Sox hat, and Teo said a word in Spanish that his mother would have made him take back." },
    { t: 'p', text: "Wes planted his four along the front edge, where the lawn met the sidewalk, and he planted them from the concrete. He did not step onto the grass once. He had a girlfriend who had asked him, on a loading dock with ice in her mouth, to stay on this side of that street. He was keeping the letter of it by about eleven inches of curb, and he knew exactly what that was worth, and he kept it anyway." },
    { t: 'p', text: "A light came on on the second floor. A curtain moved, an inch, and stayed moved." },
    { t: 'p', text: "Nobody came out." },
    { t: 'p', text: "Brick stood at the curb with his hands in the pouch of his hoodie and did not plant anything. “Home by eleven fifty-nine, ladies.” It was 11:51. He counted them back across Jordan by name, all ten, and his voice did not do anything on any of them. He was proud of the signs. He was proud nobody had touched a door. Wes could see both, and could see the curtain, and could not see Brick’s phone, which was the point of a pocket." },
    { t: 'card', kind: 'time', text: "Thursday · 2:10 PM" },
    { t: 'p', text: "Naveen turned the laptop around on the lounge table without a word." },
    { t: 'phone', app: 'fb', owner: 'wes', items: [
      { kind: 'photo', from: 'Dane Loomis', album: 'Mobile Uploads', text: "phi lambda WHO. new decor in the den. come visit.", time: 'Thu Nov 12 at 1:12pm',
        likes: ['reid','z1','z2','z3','z4','z5','z6','z7','z8','z9','z10','z11','z12','z13','z14','z15','z16','z17','z18','z19','z20','z21','z22','z23','z24','z25','z26','z27','z28','z29','z30','z31','z32','z33','z34','z35','z36','z37','z38','z39','z40'],
        comments: [
          { from: 'reid', text: "lol be nice", time: '1:20pm' }
        ] }
    ] },
    { t: 'p', text: "Three wooden letters hung crooked over a basement bar, Φ Λ Ν, the Λ chipped at its left foot. Above them, on the paneling, a mounted boar’s head with a crimson paper party hat on, and a Lambda Nu pledge pin pushed through one ear. There was nobody in the frame. Forty-one people liked it in an hour. One of them was Reid Halloran, who meant nothing by it, which was how he meant most things." },
    { t: 'p', text: "Juice was on the end of the couch with a bag of pretzels. He looked at the photograph, and then at the pretzels, and then he stood up. “I have a thing,” he said, to no one, and left with the pretzels, and did not say that he had wiped down the bar in that picture himself, on his knees, on Tuesday night, with a pledge’s rag." },
    { t: 'p', text: "Wes’s phone buzzed." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
      { from: 'mom', text: "Ask Isaiah: sweet potatoes with marshmallows or without. There is a correct answer. Love, Mom", time: '2:14 PM' }
    ] },
    { t: 'p', text: "Isaiah read it over his shoulder. “With. Tell her with.” He thought. “Tell her my mama says thank you, and she’s sending a pie, and it’s gonna win.”" },
    { t: 'p', text: "Sully had been reading the laptop over Naveen’s shoulder, very still, which nobody on the floor had ever seen him be. Then very loud." },
    { t: 'p', text: "“Oh, we’re *visiting.*”" },
    { t: 'p', text: "“We are not visiting,” Teo said." },
    { t: 'p', text: "“Teo. Buddy.” Sully put a hand flat on the screen, on the boar. “They put a *hat* on it.”" }
  ],
  next: 'cut_juice'
});
