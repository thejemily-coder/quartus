PART('its_january', {
  title: "it’s january.",
  location: "The Brandts’ driveway, Carmel · or the Kincaid front step",
  time: 'Fri Jan 1, 2010 · 12:01 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'if', cond: "f.nye === 'brandts'", then: [
      { t: 'p', text: "He was halfway down the Brandts’ drive, between a Jeep and somebody’s mother’s Lexus. Behind him seventy people were still shouting at a wall. The phone was in his coat with the ringer up." }
    ], else: [
      { t: 'p', text: "Teddy had been called in off the front step, and Wes had not gone with him. Two pot lids were still going in the hall. The phone was in his pocket with the ringer up." }
    ] },
    { t: 'p', text: "Midnight in Indiana was eleven in Illinois, and eleven in Illinois had been an appointment for three weeks. It went off in his hand at a minute past. It was not the desk." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'OWEN RENNER', items: [
      { from: 'owen', text: "it's january.", time: 'Fri 12:01 AM' }
    ] },
    { t: 'p', text: "Lower case, and the one period. It had come from Batesville. In December the boy had said *not the first.* He had sent it at a minute past anyway, so that nobody would have to count." },
    { t: 'set', fx: { flag: { owenJan: true } } },
    { t: 'choice', id: 'e7m5_owen', style: 'phone', app: 'sms', owner: 'wes', thread: 'OWEN RENNER', time: '12:02 AM', prompt: "*Two words from Batesville.*", options: [
      { tag: 'A date', text: "“It is. I’m asking on the 8th. In person.”", sms: "It is. I'm asking on the 8th. In person.",
        fx: { flag: { owenReply: 'asking' } },
        blocks: [
          { t: 'p', text: "Nothing came back. He had not thought it would. It was a date now, and it was in writing." }
        ] },
      { tag: 'Light', text: "“happy new year, renner.”", sms: "happy new year, renner.",
        fx: { flag: { owenReply: 'hny' } },
        blocks: [
          { t: 'p', text: "Nothing came back. A man could be wished a year without being asked for anything in it." }
        ] },
      { tag: 'Morning', text: "Leave it until morning.", noSend: true,
        fx: { flag: { owenReply: 'left' } },
        blocks: [
          { t: 'p', text: "He left it. It would still be January at breakfast." }
        ] }
    ] },
    { t: 'p', text: "At 12:04 it lit again." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Statement. The desk is informed it is next year in Indiana. The desk is still in the old one and would like a report.", time: 'Fri 12:04 AM' }
    ] },
    { t: 'p', text: "It was 11:04 on a BlackBerry in Illinois. Eleven Central was the hour the desk called. Tonight it had filed instead." },
    { t: 'p', text: "A statement asked for nothing. That was the form, and she had built it. This one would like a report." },
    { t: 'if', cond: "f.nye === 'brandts'", then: [
      { t: 'p', text: "He got into the Accord and turned the key for the heat." }
    ], else: [
      { t: 'p', text: "He sat down on the cold step, with the lids still ringing behind him." }
    ] },
    { t: 'p', text: "He called." }
  ],
  next: 'hour'
});
