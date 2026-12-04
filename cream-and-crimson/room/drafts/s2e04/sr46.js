PART('sr46', {
  title: "South First",
  location: "The Accord · a red light at the bypass",
  time: 'Sat Dec 19, 2009 · 9:50 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The light at the bypass was red, and it was a long one. It always had been. Over it hung a green sign with an arrow: *37 NORTH, Indianapolis.* Home was that way, up the arrow, seventy miles and a cul-de-sac." },
    { t: 'p', text: "In the mirror was the other way." },
    { t: 'p', text: "He had known since August exactly where it was. Twenty minutes south, a marina on Lake Monroe, a shop building, a man who fixed outboards. He had crossed that water once, on the causeway, at two in the morning, in a car that was not his, and been sick over a guardrail at the north end of it. He had never once been down to it." },
    { t: 'p', text: "His left wrist was on the wheel. The watch was on, in its own hole. He thought of a painted board over a sink in South Bend that he had never seen, and that his father had described to him at another sink, washing a roasting pan, at Thanksgiving. A watch going down on that board. A boy out the back door before the strap was flat." },
    { t: 'p', text: "The boy was forty-nine now. He was twenty minutes away." },
    { t: 'p', text: "Ruth Ann was looking at him. She was not looking at the light. She was looking at him looking in the mirror, with her hands folded on the paper sack, the way she looked at a timetable with a gap in it." },
    { t: 'p', text: "In the back seat Lincoln lifted the Nikon and took a picture of the red light, because it was red, and he had not got one yet." },
    { t: 'choice', id: 'e4c9_denny', style: 'dialogue', prompt: "*The light is red. Home is north.*", options: [
      { tag: 'Ask the car', text: "“I need twenty minutes the wrong way. There’s somebody at the lake. You can say no.”",
        fx: { stat: { 'wes.asks': 1 }, log: "Saturday. A red light. He asked the car." },
        blocks: [
          { t: 'p', text: "“I need twenty minutes the wrong way,” he said. “There’s somebody at the lake. You can say no.”" },
          { t: 'p', text: "He meant it. He had his hand on the gear shift and he would have gone north on either word, and they could both see that he would." },
          { t: 'p', text: "Ruth Ann considered it. She took the time it took her, which was not long and was not short." },
          { t: 'p', text: "“I said toward,” she said. “I did not say straight.”" },
          { t: 'p', text: "From the back: “Is there water? I would like to photograph Indiana water. I have only Indiana corn.”" },
          { t: 'p', text: "“There’s water.”" },
          { t: 'p', text: "“Then yes. My vote is yes. Also the rice cooker votes yes.”" },
          { t: 'p', text: "The light went green. He put the signal on, left. It ticked in the quiet car like something being counted, and he went the wrong way, south, with two people in it who had been asked." }
        ],
        then: 'marina' },
      { tag: 'Not today', text: "Go north.",
        fx: { flag: { denny: 'no' }, log: "Saturday. A green light, sat through." },
        blocks: [
          { t: 'p', text: "The light went green." },
          { t: 'p', text: "He did not move." },
          { t: 'p', text: "It was green for all of its green. He sat through every second of it with both hands on the wheel and his eyes on the mirror. A pickup behind them waited. It was polite about it, for longer than he deserved, and then it went round them on the right with its blinker on, and the man driving it did not even look over." },
          { t: 'p', text: "Ruth Ann said nothing. She could do that like nobody he had ever met. It was not a silence that waited for him. It was only a silence, with room in it." },
          { t: 'p', text: "In the mirror the road south went on being there, with nobody on it. In November he had sat at the top of a stadium for a whole Saturday and looked at everything he could have walked to. All of it had been close. Close had never been the trouble." },
          { t: 'p', text: "The light went yellow, and red, and he sat through the red too." },
          { t: 'p', text: "On the second green he went north." },
          { t: 'p', text: "A mile on, past the Kroger and the place that sold sheds, Lincoln said, from behind the rice cooker: “We missed one.”" },
          { t: 'p', text: "“Yeah.”" },
          { t: 'p', text: "“I have it on film. It was green.”" },
          { t: 'p', text: "Ruth Ann was looking out her own window, at a field with nothing in it. She did not turn her head." },
          { t: 'p', text: "“You may tell me or not,” she said. “I am not asking.”" },
          { t: 'p', text: "He did not tell her. She did not ask. The arrow on the next sign said *Indianapolis,* and he followed it." }
        ],
        then: 'accord' }
    ] }
  ],
  next: 'accord'
});
