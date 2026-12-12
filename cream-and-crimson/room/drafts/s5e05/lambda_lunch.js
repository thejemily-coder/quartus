// S5E05 lambda_lunch — TIER-1 (Piper; NON-SEXUAL) — cap 900. Group D.
// Wed Jul 14, 2010, 11:50 AM – 12:35 PM. The Noblesville clinic site. Jim is in surgery (Wednesdays): not on site, not mentioned by the crew.
// Piper finds the site off "Noblesville" and "a clinic" (said on a call, off the page); she tells the gas-station joke herself.
// m6 s5e05m6_name (piper | tower | friend) -> s5e5LunchName. No stat moves; wes.exposure does not move (crew only; Walt reports nothing).
// PROVISIONAL E4 R17 (s5e4Tower: scored | lap | laugh): ONE if-block. scored -> she reports Nana Lou's score before he asks;
//   lap / laugh -> he asks first.
// Walt: "Son." at nobody; does not write it down. Car door: Friday, the Georgetown 14, the nine-forty; two knuckle raps on the hard hat;
//   "Track's open, Lambda." No kiss. No surname. Nothing about Chicago.
PART('lambda_lunch', {
  title: "Lunch",
  location: "Noblesville · the clinic site",
  time: 'Wed Jul 14, 2010 · 11:50 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The car at the gate was not a supplier’s. Suppliers did not drive silver hatchbacks with a crack across the dash and a fan of parking passes on the mirror, and they did not get out wearing sunglasses and a plain black team cap with four white diner bags in their arms and a drinks carrier held level in their teeth." },
    { t: 'p', text: "Piper set the carrier on the hood, took the sunglasses off and looked across the slab at eleven men in hard hats, all of whom had stopped." },
    { t: 'p', text: "“Which one of you is in charge of a man they call Lambda?”" },
    { t: 'p', text: "Beto straightened up off a mat with the reel whining on his belt and considered her. “We got a Doc.”" },
    { t: 'p', text: "Piper found Wes, at the end of the east wing with a tail of wire in his fist, and pointed at him with a sunglass arm. “Same guy. Different booth.”" },
    { t: 'p', text: "He came over the steel. He did not know what his face was doing and had a strong sense that eleven men did. “How did you find this?”" },
    { t: 'p', text: "“You said Noblesville and you said a clinic. Do you know how many clinics they’re building in Noblesville, Lambda? One. I asked a man at a Marathon. He drew me a map on a napkin, with a cow on it for a landmark. The cow was there.” She handed him a bag. “Tenderloins. Off Sixteenth. I told the window I was feeding a crew, and she gave me the look, and then she gave me these. They’re the size of the bag. Nobody’s ever going to believe me about the bag.”" },
    { t: 'p', text: "She fed the crew off the tailgate of Garland’s truck, with his radio going, as if she had been doing it for years: a tenderloin in wax paper to every man, a fist of napkins, the drinks handed out by a system nobody could see. Garland took one bite, put it down, and asked her to marry him. He mentioned in the same sentence that he was married to Wanda, and that Wanda would understand. Chuy asked if she had a sister." },
    { t: 'p', text: "“I have a Nana Lou,” said Piper. “She’ll charge you twenty dollars to park and she doesn’t take checks.”" },
    { t: 'p', text: "Chuy appeared to think about it." },
    { t: 'p', text: "Somebody had a spare hard hat off the trailer step. She put it on backwards, over the team cap, and sat on the tailgate in it with her boots swinging, and Beto came round the end of the truck, wiping his hands, and stood beside Wes and looked at her the way he had looked at Wes’s first eleven ties." },
    { t: 'p', text: "“Doc,” he said. “Who’s the lunch?”" },
    { t: 'choice', id: 's5e05m6_name', style: 'dialogue', prompt: "*Beto, quietly. Eleven men not listening.*", options: [
      { tag: 'Her name', text: "“That’s Piper.”",
        fx: { flag: { s5e5LunchName: 'piper' }, log: "Wed Jul 14, the site. Piper brought the crew lunch. Beto asked who she was. I told him her name." },
        blocks: [
          { t: 'p', text: "“That’s Piper.”" },
          { t: 'p', text: "“Piper.” Beto tried it, to see if it held weight. Then he nodded, once. “She feeds people. That’s a good thing to know about somebody, Doc.”" }
        ] },
      { tag: 'Her title', text: "“That’s the tower.”",
        fx: { flag: { s5e5LunchName: 'tower' }, log: "Wed Jul 14, the site. Piper brought the crew lunch. Beto asked who she was. I told him she was the tower." },
        blocks: [
          { t: 'p', text: "“That’s the tower.”" },
          { t: 'p', text: "Beto looked at the backwards hard hat, and at Wes, and at the hard hat. “The tower,” he said, in the voice he used for things he had decided not to understand. “Okay, Doc.”" }
        ] },
      { tag: 'Cover', text: "“A friend from school.”",
        fx: { flag: { s5e5LunchName: 'friend' }, log: "Wed Jul 14, the site. Piper brought the crew lunch. Beto asked who she was. I said a friend from school. Piper heard." },
        blocks: [
          { t: 'p', text: "“A friend from school.”" },
          { t: 'p', text: "“We met under a *ceiling,*” Piper called from the tailgate, who had heard every word, and took a long pull of her drink. Beto looked at Wes for a while. “A friend from school,” he said, and went back to his tenderloin, entirely satisfied." }
        ] }
    ] },
    // PROVISIONAL E4 R17 — Nana Lou's score keys to f.s5e4Tower (scored | lap | laugh). Provisional: 'scored'.
    { t: 'if', cond: "f.s5e4Tower === 'scored'", then: [
      { t: 'p', text: "“And before you ask,” Piper said, when he sat on the tailgate beside her, “because you will, you asked last time: I told Nana Lou I was taking lunch to a boy on a job site. She scored it a seven. Eight if he says thank you to the window. I said you would. She said they all say they would.”" }
    ], else: [
      { t: 'p', text: "He sat on the tailgate beside her. “What does Nana Lou give this?”" },
      { t: 'p', text: "“You’re learning.” She was pleased. “I told her I was taking lunch to a boy on a job site. She scored it a seven. Eight if he says thank you to the window. I said you would. She said they all say they would.”" }
    ] },
    { t: 'p', text: "The trailer door opened. Walt Ziegler came out onto the step with the clipboard, took in the silver hatchback at his gate, the white bags, the eleven men eating, and the girl in the backwards hard hat swinging her boots on Garland’s tailgate." },
    { t: 'p', text: "“Son.” Walt said it to nobody whatsoever, and went back in. He did not write it down." },
    { t: 'p', text: "At twenty-five past twelve she gathered the papers into one bag and the bags into one fist, and he walked her to the car. She stood in the open door with her arm along the top of it." },
    { t: 'p', text: "“Friday. The Georgetown 14. The nine-forty, opening night, the one where the city folds up like a map. I’ve been told it’s a puzzle.” She put the sunglasses back on. “I need a civilian to tell me what happened in it. I’ll be too busy calling it.”" },
    { t: 'p', text: "“Friday.”" },
    { t: 'p', text: "There was a moment where, anywhere else, there would have been something more. She looked past him at the eleven men who were not watching, and the trailer window, which was, and reached up instead and rapped twice on the front of his hard hat with one knuckle, as if knocking to come in." },
    { t: 'p', text: "“Track’s open, Lambda.”" },
    { t: 'p', text: "The hatchback went out the gate in a little cloud of the site. He went back to the steel. Nobody said a word to him for an hour, which was its own kind of remark, and at a quarter to two Chuy came by with the reel and said, to the rebar, “She got a cousin, maybe,” and kept walking." }
  ],
  next: 'capped'
});
