PART('one_forty', {
  title: "You Up",
  location: "Wes’s bedroom, Carmel",
  time: 'Sat Dec 26, 2009 · 1:38 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The phone had been against his ear for twenty-seven minutes and it was still warm. He could not stop hearing the tick." },
    { t: 'p', text: "He was not sad. Sad would have been easier. A person could carry sad across a county to somebody and be let in with it. This was a mood, a specific one, and it had a small piece of metal in it." },
    { t: 'p', text: "Twelve minutes north there was a girl on a reservoir who had told him, in a parked Camry, what she would be and what she would not. He had it in her words. *“I just know I don’t want to be the one who ends up hurt because you’re in love with Caroline Whitlock.”* And then, as you would say you had already had the chicken pox: *“I did the knowing-things job already.”*" },
    { t: 'p', text: "Her thread was under the call log. The last thing in it was from Wednesday, and it was an order with a time on it. They all were. She had never once sent him a question mark she did not mean." },
    { t: 'p', text: "She had not asked him not to come. She had asked not to be the one who had to work out why he had." },
    { t: 'p', text: "He wanted to go over there. He was also in a mood about another woman’s jewelry. It was 1:40 in the morning, and both of those were true, and down the hall the red was still under the door." },
    { t: 'choice', id: 'e6c7_night', style: 'action', prompt: "*1:40 AM. A thread that says HANNAH. A red light under a door.*", options: [
      { tag: 'Go', text: "Text Hannah.",
        fx: { log: "1:41 AM. Two letters." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'wes', text: "you up", time: 'Sat 1:41 AM' },
            { from: 'hannah', text: "it's christmas wes", time: '1:43 AM' },
            { from: 'wes', text: "yes", time: '1:43 AM' },
            { from: 'hannah', text: "side door. shoes off. if you wake my dad i never met you.", time: '1:44 AM' }
          ] },
          { t: 'p', text: "He got his keys off the hook without letting them touch each other." }
        ],
        then: 'morse_door' },
      { tag: 'Stay', text: "Put the phone on the desk. Go and knock on the red light.",
        fx: { flag: { xmasNight: 'stay' }, log: "1:41 AM. He left the phone on the desk." },
        blocks: [
          { t: 'p', text: "He put the Morrow on the desk and the phone face down on the Morrow. It had not been face down since Sunday. Down the hall he gave the door frame the family knock, two and one." }
        ],
        then: 'red_light' }
    ] }
  ],
  next: 'morse_door'
});
