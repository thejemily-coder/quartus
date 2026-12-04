PART('desk_sun', {
  title: "Fourteen and One",
  location: "Wes’s bedroom · the upstairs hall, Carmel",
  time: 'Sun Dec 27, 2009 · 11:15 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "It was forty-five minutes before the hour. He was on the bed with his shoes off, and the phone was face up on the Morrow. Down the hall a boy of eleven had gone to bed without being sent." },
    { t: 'p', text: "The phone lit early." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Correction: On Dec. 20 this desk described a boy of eleven as having “a future in audit.” The boy’s team was at that time fourteen and nothing. The figure has been revised by management. The desk wishes the boy to be told that it was correct when filed.", time: 'Sun 11:15 PM' },
      { from: 'CORRECTIONS DESK', text: "The desk was watching. The desk does not follow football. The desk makes no further statement.", time: 'Sun 11:15 PM' }
    ] },
    { t: 'p', text: "He read it, and he heard his father. Hands laced, eyes on a bench with two men in caps on it. *You don’t rest a thing that’s working.* It had been about a football team." },
    { t: 'p', text: "She did not follow football. She had sat in a room in Illinois with a game on, all the same, and had known which score in it belonged to a boy she had never met. She had carried his figure for a week. When management took it off him, she had filed on his behalf." },
    { t: 'choice', id: 'e6m9_desksun', style: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', time: '11:18 PM', prompt: "*The desk was watching. It makes no further statement.*", options: [
      { tag: 'Carry it', text: "Jim’s line. “The source’s father says you don’t rest a thing that’s working.”", sms: "The source’s father says you don’t rest a thing that’s working.",
        fx: { flag: { deskSun: 'working' } },
        blocks: [
          { t: 'p', text: "He sent it as his father had said it, about a quarterback. He looked at it sitting in the thread, under a week of items. It had stopped being about a quarterback somewhere between his thumb and the screen." }
        ] },
      { tag: 'Report', text: "The boy. “He says they didn’t lose, they quit. He says it’s not the same thing.”", sms: "He says they didn’t lose, they quit. He says it’s not the same thing.",
        fx: { flag: { deskSun: 'quit' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "The boy is correct. Promote him.", time: '11:19 PM' }
          ] },
          { t: 'p', text: "He would not be able to tell Teddy that either. He thought he might get the word *promote* in sideways." }
        ] },
      { tag: 'Plain', text: "Thanks. “I’ll tell him. Thank you for watching.”", sms: "I’ll tell him. Thank you for watching.",
        fx: { flag: { deskSun: 'thanks' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "The desk was in a room with a television. It is not the same thing.", time: '11:19 PM' }
          ] },
          { t: 'p', text: "It was not the same thing. She had still known the score, and the boy, and what the one had done to the other." }
        ] }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "The desk declines to comment on what is working. The desk will call at the usual time.", time: '11:21 PM' }
    ] },
    { t: 'p', text: "*What is working.* He read that once and left it where it was." },
    { t: 'p', text: "*The usual time.* There was one of those now." },
    { t: 'p', text: "He had thirty-nine minutes. He went down the hall in his socks and knocked on Teddy’s door frame, two and one." },
    { t: 'p', text: "The room was dark. The Colts hat hung on the bedpost, with nothing folded in the brim. The shape in the bed had its back to the door." },
    { t: 'p', text: "“Somebody says to tell you it was correct when filed.”" },
    { t: 'p', text: "Nothing. Then a face came round, off a wet pillow." },
    { t: 'p', text: "“…Who?”" },
    { t: 'p', text: "“Somebody. From school. Fourteen and oh was right when you said it. She said you had a future in audit.”" },
    { t: 'set', fx: { flag: { teddyHeardShe: true } } },
    { t: 'p', text: "He heard the *she* after it was out. Nobody under that roof had been told there was one at school. Now a person of eleven had, in the dark, while thinking about something else." },
    { t: 'p', text: "There was a long pause." },
    { t: 'p', text: "“What’s audit?”" },
    { t: 'p', text: "“It’s where you check if people did what they said.”" },
    { t: 'p', text: "“…I’d be good at that.”" },
    { t: 'p', text: "“That’s what she said.”" }
  ],
  next: 'gate_b'
});
