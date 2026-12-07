// S3E07 monday_number — "A Good One". Group C (Opus; TIER-1 care, Hannah by text). heat 0.
// Mon Feb 15, 8:30 – 11:10 PM. Briscoe front desk: Kristen covering (Dani off the page, at regionals); the outstanding-witness award
// reaches Wes through Kristen only. Upstairs: Trevor's sign on Juice's door; Sully's television through the wall.
// 10:52 PM, hannah, under his morning number (numFeb15, set in snow_morning): '1988' | '3' | '19'; then on every road, verbatim:
// "she's great. don't be weird about me being fine. send me a good one next monday." Never six. Hannah names nobody.
// He reads it in the hall phone nook, believes her, is not weird about it (one sentence). The scarf is not mentioned.
// Call #36, 12:15 AM, the north stair, the step with the penny: the sheet's one sentence, no direct speech. Wes does not tell the desk
// that Hannah met Kelsey, and the page does not say so. Wes sends Dani nothing. calls.count +1 -> 36 (deliberate counter increment).
PART('monday_number', {
  title: "A Good One",
  location: "Briscoe Quad · the front desk and 4 North",
  time: 'Mon Feb 15, 2010 · 8:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He came in by the front door at half past eight with snow to his shins and the floor’s last two trays under his arm, which Lincoln had entrusted to him in writing." },
    { t: 'p', text: "It was not Dani’s night. Kristen was covering, tipped back in the desk chair with her feet up on the drawer the peppermints lived in and a highlighter in her teeth. She took it out to look at him." },
    { t: 'p', text: "“Front’s open, I see.”" },
    { t: 'p', text: "“It’s always open.”" },
    { t: 'p', text: "“Uh-huh.” She put the highlighter back, and took it out again, because she had never in her life been able to hold anything. “She won, by the way. Regionals. Outstanding witness.” She pointed the highlighter at him. “She was a *coroner.* She made a guy on the other team apologize to her on cross. In front of the judge. He said sorry to a coroner.”" },
    { t: 'p', text: "Wes stood there with the trays and found he was grinning at the binder." },
    { t: 'p', text: "“Don’t tell her I told you. She put the certificate in a drawer.” Kristen considered him over her knees. “Tell her Tuesday you heard. She’ll act like she doesn’t care.” A beat. “She cares.”" },
    { t: 'p', text: "“Tuesday,” he said." },
    { t: 'p', text: "“Go away. I’m highlighting.”" },
    { t: 'p', text: "Upstairs the floor was quiet in the way it was quiet after a day outside, everybody pink and slow and lying on things. Juice’s door had a sheet of notebook paper taped to it in Trevor’s capitals: QUIET. HE IS HIGH AND BROKEN. Through the wall of 4N-12, from Sully’s side, a television, low, and once Sully’s laugh at it." },
    { t: 'p', text: "He did a problem set. He did the reading for Lowell. At eight minutes to eleven he was in the hall by the phone nook, on his way back from the bathroom with a toothbrush, when the phone went in his pocket." },
    { t: 'p', text: "It was the thread he sent one thing to a week. This morning’s number was still sitting at the bottom of it, his, where he had left it." },
    { t: 'if', cond: "f.numFeb15 === '1988'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
        { from: 'hannah', text: "1988. what happened in 1988. don't tell me.", time: 'Mon 10:52 PM' }
      ] }
    ], else: [
      { t: 'if', cond: "f.numFeb15 === '19'", then: [
        { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
          { from: 'hannah', text: "19. that's not yours. yours is in three weeks.", time: 'Mon 10:52 PM' }
        ] }
      ], else: [
        { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
          { from: 'hannah', text: "3. small. whose is it.", time: 'Mon 10:52 PM' }
        ] }
      ] }
    ] },
    { t: 'p', text: "He started to answer it. Before he had a word in, the phone went again." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "she's great. don't be weird about me being fine. send me a good one next monday.", time: 'Mon 10:53 PM' }
    ] },
    { t: 'p', text: "He read it standing in the phone nook with the toothbrush in his other hand, and he believed her, and he was not weird about it." },
    { t: 'p', text: "He put the phone away. Down the hall Juice said something in his sleep, cheerfully, to someone who was not there." },
    { t: 'p', text: "The thirty-sixth call came at a quarter past twelve, and he took it on the north stair, on the step with the penny: the desk had read that a senator had declined to run and wished to know whether that was permitted; it had also been told, by a pledge sister with a cousin in Briscoe, that a boy had broken himself on a tray, and it asked after the boy." },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, log: "Mon Feb 15. Hannah wrote back. Monday." } }
  ],
  next: 'tag_rose'
});
