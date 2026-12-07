// S3E07 no_number — "Five-Fifteen". Group E (Opus). heat 0. No meter moves.
// Fri Feb 12, 5:15-6:40 AM (and the rest of Friday in one paragraph). Back in his own bed (Kelsey has a pledge thing at seven).
// Nothing through the wall: a wall that is a wall. Isaiah: "He's late." "He's never late." "Then he's late for the first time.
// Don't narrate. Rebound." e7m5_fortysix (sullyText 'sent' | 'waited' | 'knocked'); sullyNoNumber true.
// Nobody says relapse, slip or drink; no flashback; no guess; Tack not consulted; Kelsey not in the scene.
// Wes gives the number a day to come. (Sully leaves cicero_chair before dessert, Thursday; sully_one opens on Thursday's shirt.)
PART('no_number', {
  title: "Five-Fifteen",
  location: "Briscoe Quad · 4N-12, then the SRSC",
  time: 'Fri Feb 12, 2010 · 5:15 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "5:15 AM" },
    { t: 'p', text: "He was back in his own bed. Kelsey had a pledge thing at seven that involved a sheet cake and a vow of secrecy, so he had turned off her lamp at midnight and walked home across Tenth to be out of its way." },
    { t: 'p', text: "So it was the old ceiling, and the radiator knocking twice like somebody who wanted in, and the red numbers on Isaiah’s clock across the room turning over to 5:15." },
    { t: 'p', text: "He was awake for it. He was awake for it the way a man who lives by a railroad is awake for the train that comes through at night: not listening, exactly, only arranged around it." },
    { t: 'p', text: "Nothing." },
    { t: 'p', text: "No boots in the hall. No door. The phone on his chest did not light. The wall behind his head was cinderblock painted the color of oatmeal, and it was only that. Every morning since New Year’s there had been a number, by text and then, since a week ago Saturday, through the plaster, getting bigger, said out loud as though it had got too big to type. This morning the wall was a wall." },
    { t: 'p', text: "He watched the clock go to 5:16, and 5:17." },
    { t: 'p', text: "At 5:25 Isaiah sat up, put his feet on the floor, and began to tie his shoes in the dark without turning on the light, the way he had done every weekday since September. He did the left. He stopped with the laces of the right in his hands." },
    { t: 'p', text: "“He’s late,” Isaiah said." },
    { t: 'p', text: "“He’s never late.”" },
    { t: 'p', text: "“Then he’s late for the first time.” He pulled the bow tight. “Don’t narrate. Rebound.”" },
    { t: 'choice', id: 'e7m5_fortysix', style: 'action', prompt: "*Forty-six. If anybody says it.*", options: [
      { tag: 'Send it', text: "Text him “forty-six.” anyway.",
        fx: { flag: { sullyText: 'sent', sullyNoNumber: true } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
            { from: 'wes', text: "forty-six.", time: 'Fri 5:27 AM' }
          ] },
          { t: 'p', text: "*Delivered,* the phone said, in its small gray voice under the bubble." },
          { t: 'p', text: "He watched it while he found his socks. It went on saying *Delivered.* It did not say anything else, all the way down the stairs." }
        ] },
      { tag: 'Wait', text: "Wait.",
        fx: { flag: { sullyText: 'waited', sullyNoNumber: true } },
        blocks: [
          { t: 'p', text: "He did not send anything. It was not his number to say first. He put the phone in his pocket face out, and gave it till six." },
          { t: 'p', text: "At six he gave it till noon." }
        ] },
      { tag: 'Knock', text: "Knock twice on the wall.",
        fx: { flag: { sullyText: 'knocked', sullyNoNumber: true } },
        blocks: [
          { t: 'p', text: "He reached back over his head and knocked on the cinderblock with two knuckles, twice, the way you knock on a car roof to tell the driver he can go." },
          { t: 'p', text: "Nothing. Then, from the far side, a voice that came up through the wall like something through a floor." },
          { t: 'p', text: "“He’s not in,” said Tanner, thick with sleep." },
          { t: 'p', text: "Then a bedspring, and nothing again." }
        ] }
    ] },
    { t: 'card', kind: 'location', text: "The SRSC · 5:50 AM" },
    { t: 'p', text: "The far court was theirs at that hour, with the lights on half and a janitor’s radio somewhere playing country to nobody. Isaiah shot. Wes rebounded. That was the arrangement, and it did not need talking about." },
    { t: 'p', text: "Forty rebounds. He counted them, because he counted everything, and because there was a number this morning that he did not have, and forty was a number he did." },
    { t: 'p', text: "Isaiah did not bring it up again. He shot from the left elbow, and from the top, and from the corner where he was weakest, and every so often he looked over at the bench where Wes’s phone lay face up on his towel, and then he shot again. He did not bring it up the whole time, which was him bringing it up." },
    { t: 'p', text: "At 6:40 Isaiah caught his own last ball, held it against his hip, and said, “Same time,” which he said every morning, and which this morning had a little more weight on it than the words could account for." },
    { t: 'p', text: "By noon it was still nothing. He looked at the phone between classes the way you look at a mailbox you have already checked. A Friday is a long thing with that in it. It sat in Accounting with him, and in the line at the Union, and it did not say anything about itself, and he did not say anything to it." },
    { t: 'p', text: "He did not go looking. He thought about it, on the stairs, with his hand on the rail. He had a number that had always come to him, every morning for six weeks, without his having to go and get it. He thought that was worth something. He gave it a day to come." },
    { t: 'set', fx: { log: "Fri Feb 12. No number through the wall. I gave it a day." } }
  ],
  next: 'cut_served'
});
