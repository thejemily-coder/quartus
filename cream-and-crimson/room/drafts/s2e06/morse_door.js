PART('morse_door', {
  title: "Shoes Off",
  location: "The Reyes house on Morse Reservoir, Noblesville · the side door",
  time: 'Sat Dec 26, 2009 · 2:05 AM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "He rolled the Accord down the cul-de-sac in neutral with the lights off. It had been done that way from that driveway since Maggie was sixteen. Nobody had ever been caught at it, which in his family meant only that nobody had ever been mentioned." },
    { t: 'p', text: "Then twelve minutes of wet county road, with no radio. It had rained on Christmas and the fields had a shine on them." },
    { t: 'p', text: "The Reyes house was dark but for the light over the stove. The reservoir lay behind it, black, with the one dock bulb on. On the lawn an inflatable snowman was down on its face with the motor off, like the last man at a party." },
    { t: 'p', text: "He came up the gravel on the edge of it, where it was mostly grass, with his keys shut in his fist so that they would not ring." },
    { t: 'p', text: "The side door opened before he could knock." },
    { t: 'p', text: "Hannah had on gray sweatpants and the cross-country hoodie with the chewed cuffs. Her hair was down. It still had the crease in it where the elastic had been. She was holding a retainer case, and she put it in her pocket without embarrassment, as she would have put away a pen." },
    { t: 'p', text: "She looked at him. Then she looked down." },
    { t: 'p', text: "Under his coat he was in the flannel. There were about forty reindeer between his waist and his shoes, and the light from the stove had come out past her and found every one." },
    { t: 'p', text: "“…Your mom dressed you for this.”" },
    { t: 'p', text: "“They’re issued.”" },
    { t: 'p', text: "“*Issued.*” Her hand went over her own mouth and stayed there until she could trust it." },
    { t: 'p', text: "She did not move out of the doorway. There was nothing unkind in it. She stood there as she stood beside a bed, with her weight even on both feet." },
    { t: 'p', text: "“You texted me at one forty-one. On Christmas. That’s not a time people have a good reason.”" },
    { t: 'p', text: "She waited. She was very good at waiting. It was most of nursing. Behind her the kitchen clock was tapping its pen, and out on the lawn the gutter let a drop go onto the snowman’s back, and then, after a while, another." },
    { t: 'p', text: "She had not asked him a question. She had read him a time and left the rest of the line blank." },
    { t: 'choice', id: 'e6c8_door', style: 'dialogue', prompt: "*She has not moved out of the doorway. She asked for one thing, once, in a parked car.*", options: [
      { tag: 'Said', text: "“I’m in a mood about somebody’s jewelry. And I wanted to come over. Both.”",
        fx: { stat: { 'hannah.line': 1, 'hannah.bond': 1 }, flag: { xmasNight: 'said' }, log: "2:05 AM. A side door at Morse. He said it." },
        blocks: [
          { t: 'p', text: "He looked straight at her. He had done that on Tuesday, in her car, and had said nothing. This time he said it." },
          { t: 'p', text: "“I’m in a mood about somebody’s jewelry. And I wanted to come over. Both.”" },
          { t: 'p', text: "She took it in. One breath, through her nose." },
          { t: 'p', text: "“Okay. At least you said it.”" },
          { t: 'p', text: "She stepped back from the door." },
          { t: 'p', text: "“Come in. Be quiet. Everyone’s asleep on the other side of the house.”" }
        ],
        then: 'morse_said' },
      { tag: 'Unsaid', text: "“Couldn’t sleep.”",
        fx: { stat: { 'hannah.line': -2 }, flag: { xmasNight: 'unsaid' }, log: "2:05 AM. A side door at Morse. He said he couldn’t sleep." },
        blocks: [
          { t: 'p', text: "“Couldn’t sleep.”" },
          { t: 'p', text: "She looked at him one second longer than the sentence needed." },
          { t: 'p', text: "“Okay,” she said, and stepped back from the door. “Come in. Be quiet. Everyone’s asleep on the other side of the house.”" },
          { t: 'p', text: "It was a sentence for a visitor. She said it to him the way she would have read it off the door." }
        ],
        then: 'morse_unsaid' }
    ] }
  ],
  next: 'morse_said'
});
