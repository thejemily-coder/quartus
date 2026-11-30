PART('briscoe_steps', {
  title: "Two Texts",
  location: "Briscoe Quad · the front steps",
  time: "Thu Aug 27, 2009 · 1:25 AM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He came back around the lot and sat down on the Briscoe steps, on the second one from the top, because it was the right height for his knees. The concrete still had the day in it. Behind him, through the glass, the lobby was dim except for the long fluorescent tube over the Center Desk, still on, the only lit thing on the ground floor. From the steps he couldn’t see who was under it." },
    { t: 'if', cond: "f.sliceVow", then: [
      { t: 'p', text: "He set the plate down beside him. The slice had gone cold and a little translucent somewhere on Fee Lane, and the pepperoni had curled up into small red cups, each holding a bead of orange grease, like it was saving them for something." }
    ] },
    { t: 'p', text: "He took the phone out. Both threads were where he had left them, one above the other, a number and a name." },
    { t: 'p', text: "The number was a door he hadn’t opened. Behind it was a girl who had known him for seventeen hours and who knew, in total, his shirt, his town, his middle name and his handwriting. She didn’t know anything else. She hadn’t asked. Every hour of her, so far, was happening for the first time, and she talked like she knew it, like there wasn’t time to wait for the second." },
    { t: 'p', text: "The name was a house he knew by heart. Forest Quad was a mile and a half south, past the dark campus, and somewhere in it a girl was awake on purpose, because she had told him to text her and she would wait until he did. He knew which side she slept on. He knew what she would say before she said it, which had been the best thing about her for two years, and then, for about a month, the worst." },
    { t: 'p', text: "The desk light hummed behind the glass. A sprinkler ticked. Somewhere above him on four, Sully laughed at something, once, enormously, and then the floor was quiet again. Wes had been awake since five that morning, when it was still Carmel out the window, and he did not feel tired. He felt like a phone with two bars." },
    { t: 'choice', id: 'c10_texts', style: 'action', prompt: "1:25 AM.", options: [
      { tag: 'The number', text: "Text the 219 number: “outside. i have a slice. it’s seen some things.”",
        fx: { stat: { 'dani.bond': 2 }, log: "Answered Dani first." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: '(219) 555-0148', items: [
            { from: 'wes', text: "outside. i have a slice. it's seen some things.", time: '1:25 AM' }
          ] },
          { t: 'p', text: "He hit send before he could improve it. Behind him, through the glass, something on the Center Desk lit up and buzzed against the wood." }
        ], then: 'end_dani' },
      { tag: 'The name', text: "Text Hannah: “home. i’m fine.” And then, before he can stop: “you eating?”",
        fx: { stat: { 'hannah.bond': 2 }, log: "Answered Hannah first." },
        hint: "Hannah will remember that.",
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'wes', text: "home. i'm fine.", time: '1:25 AM' }
          ] },
          { t: 'p', text: "That was the whole message. That was the right size. He had his thumb over the screen to put it away, and his thumb did something else." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'wes', text: "you eating?", time: '1:25 AM' }
          ] }
        ], then: 'end_hannah' },
      { tag: 'Neither', text: "Put the phone face-down on the step.",
        fx: { stat: { 'wes.want': -1 }, log: "Answered nobody." },
        blocks: [
          { t: 'p', text: "He set it face-down on the concrete, gently, as if it were sleeping. The glow went out around its edges, and the step was just a step again. He sat beside it with his hands hanging between his knees and let it lie there." }
        ], then: 'end_neither' }
    ] }
  ]
});
