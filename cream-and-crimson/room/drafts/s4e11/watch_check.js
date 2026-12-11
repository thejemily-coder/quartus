// S4E11 watch_check — "Two Wrists" — Tack is told. Lambda Nu, the back steps. Sun Apr 25, 3:20–3:50 PM. Wes, Tack; Sully.
// THE SECOND OF FOUR (Q3). Sully, bottom step, a Coke: "Seventy-two." aloud, to nobody. Tack's register: a sergeant taking a time and a place.
// "Who's the detective." / "Didn't give a name." / "They do that." / "All of it. The part where he had it comin' and the part where that
// don't matter." "Watch check." / "On." (Tack's ONE ask this episode). The November remark CORRECTED TO AIRED: he held it Nov 6-8; on
// Nov 14 Wes took it off on the Zeta stairs in front of him ("It is off."). m2 s4e11m2_truck. "I'll hold his." recalled; Saturday set.
// NEVER: advice (Saturday's); the key; "Don't be a hero"; Caroline or Ruth Ann named; a drink; "in order" (noted counts three: RA, Jim, C).
// Flags: tackToldIupd, tackTruck (m2), marinaSet. Stats: tack.bond +1 (18).
PART('watch_check', {
  title: "Two Wrists",
  location: "Phi Lambda Nu · the back steps",
  time: 'Sun Apr 25, 2010 · 3:20 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The house was hosing a weekend off its porch. Teo had the green hose and Dobrowski had the push broom, and between them a brown tide of race-day went over the front steps and into the yard: cups, a sock, a program gone to paste, one shoe that would never be claimed." },
    { t: 'p', text: "Wes went round the side." },
    { t: 'p', text: "Sully was on the bottom of the back steps with a can of Coke between his sneakers and the blue Kentucky cap still on, a size too big, the brim pushed up with one finger the way he had pushed it up yesterday. He watched Wes come along the fence. He lifted the can an inch." },
    { t: 'p', text: "“Seventy-two,” Sully said." },
    { t: 'p', text: "He said it to the yard, to nobody. Then he picked up the can and got up, on the good knee first, and went in through the screen door, and let it close on its spring behind him without a bang." },
    { t: 'p', text: "Tack was on the top step with the Folgers can between his boots and a bag of seeds open on his knee. His own cap was a gray one today. He did not look up. He split a shell with his front teeth, worked it, and spat the hull into the can from three feet, which was the whole of his greeting and always had been." },
    { t: 'p', text: "Wes sat down two steps below him. He had done this once already today, on a bench, with somebody who listened with her hands folded. This was a different listener. He gave it to him in the fewest words he had." },
    { t: 'p', text: "“IUPD wants me tomorrow. Ten o’clock. The station on Seventeenth.” He looked at the yard. “It’s the stairs.”" },
    { t: 'p', text: "Tack had known about the stairs since the morning after them. He had been on the Zeta porch while they happened, close enough to see all of it and too far to get to any of it. He took in the time and the place as a sergeant takes them, and filed them, and spat." },
    { t: 'p', text: "“Who’s the detective.”" },
    { t: 'p', text: "“Didn’t give a name. It’s on the card. I didn’t keep it.”" },
    { t: 'p', text: "“They do that.” Another shell. “You gonna tell it straight.”" },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "“All of it. The part where he had it comin’ and the part where that don’t matter.”" },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "Tack nodded at the yard, slowly, as if the yard had said it." },
    { t: 'p', text: "“Watch check,” Tack said. Quietly. It was not a drill call. It never had been." },
    { t: 'p', text: "“On.”" },
    { t: 'p', text: "“Good.”" },
    { t: 'set', fx: { flag: { tackToldIupd: true }, stat: { 'tack.bond': 1 } } },
    { t: 'p', text: "He let that sit." },
    { t: 'p', text: "“I held that thing for you a weekend in November,” Tack said, “so you wouldn’t need to take it off. Wound it twenty. Give it back on a Sunday.” He spat. “Next Friday you took it off on a staircase anyhow. Right in front of me. I said the words from the door. You told me what it was.”" },
    { t: 'p', text: "*It is off.* Wes had said it to the whole house. He could hear his own voice saying it, very courteous, with no contractions in it." },
    { t: 'p', text: "“I been meanin’ to mention that,” Tack said, “for five months.”" },
    { t: 'p', text: "It was very nearly a joke. Wes laughed, once, through his nose, and Tack let the corner of his mouth go for about the length of one seed, and that was as close as either of them was going to come." },
    { t: 'p', text: "“Want me in the truck outside?” Tack said. “I ain’t comin’ in. That ain’t mine to come into. I’d sit in the lot and read.”" },
    { t: 'choice', id: 's4e11m2_truck', style: 'dialogue', options: [
      { tag: 'Yes', text: "“Yeah.”",
        fx: { flag: { tackTruck: true }, log: "Sun Apr 25, the back steps. Told Tack about the police. He offered to sit in the lot in his truck. I said yeah." },
        blocks: [
          { t: 'p', text: "“Yeah,” Wes said. He had not known he wanted it until he heard it. “Yeah. If you’ve got the morning.”" },
          { t: 'p', text: "“I got a geology text and a full tank. That’s a morning.”" }
        ] },
      { tag: 'Alone', text: "“No. I’ll walk it.”",
        fx: { flag: { tackTruck: false }, log: "Sun Apr 25, the back steps. Told Tack about the police. He offered to sit in the lot in his truck. I told him I'd walk it." },
        blocks: [
          { t: 'p', text: "“No,” Wes said. “I’ll walk it. It’s fifteen minutes. I want the fifteen minutes.”" },
          { t: 'p', text: "Tack looked at him a second longer than he had to, the look he gave a man’s knots before a load went up." },
          { t: 'p', text: "“Fair,” he said." }
        ] }
    ] },
    { t: 'p', text: "“Then that’s settled.”" },
    { t: 'p', text: "Tack would have the rest of the weekend from Teo, who logged things. The side gate at midnight. The yard. A girl from Read on the back steps after the beer pong, and who had walked her home, and how long it had taken him to come back up Jordan. He would have heard all of it by breakfast, and he had not said one word about any of it, and he was not going to. That was a thing about Tack. He knew which girl was under all of it. He had known since a kitchen phone rang at two in the morning in March. He did not ask about any of them." },
    { t: 'p', text: "He said: “Your uncle. The one with the boats.”" },
    { t: 'p', text: "“Denny.”" },
    { t: 'p', text: "“I said bring him by. I said I’d hold his. I got two wrists.” He held up the left one, bare, the hand loose on the end of it. “That was December. I said it again in February. I meant it both times. I got one Saturday left that ain’t a graduation.”" },
    { t: 'p', text: "Wes thought about Denny’s wrists, which were the same color all the way round and always had been. He kept that to himself. It seemed like something Tack ought to find out on a dock." },
    { t: 'p', text: "“This one,” Wes said." },
    { t: 'p', text: "“This one. Derby Day.” He folded the top of the bag over twice and put it in his shirt pocket. “Sullivan rides along. He likes water. It don’t offer him nothin’.”" },
    { t: 'set', fx: { flag: { marinaSet: true } } },
    { t: 'p', text: "Tack did not say it was a goodbye. He did not say anything else at all. It lay on the step between them like a tool somebody had set down and would pick up again in a minute, and they sat there with it and watched Teo chase Dobrowski round the side yard with the hose until Dobrowski went over the fence." },
    { t: 'p', text: "At ten to four Tack stood up, picked up the Folgers can, and went in. At the screen door he stopped, with the door half open on its spring." },
    { t: 'p', text: "“Ten o’clock,” he said, to the door frame." },
    { t: 'p', text: "“Ten o’clock.”" },
    { t: 'p', text: "The door shut gently. Wes sat on a while by himself on the back steps of his house, with his right hand resting on his left wrist, where the watch was, and listened to it go." }
  ],
  next: 'the_board'
});
