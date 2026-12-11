// S4E05 smith_avenue_tuesday — "He Said That" — TIER-1 (Group B, Kelsey) — [ext] EXTERIOR. Tue Mar 30, 5:30 - 6:20 PM. Lindsay's house,
// Smith Avenue: the kitchen, then the back step. No interior for either sister. Lindsay at the counter with the PT-school paperwork under the
// Indiana magnet; chore-wheel arrow still on BATHROOMS. Kelsey tells her: Dani's reason (known to Kelsey on both c1 roads), then the
// answer to Lindsay's question, REPEATED IN KELSEY'S OWN VOICE ("He said if he wanted to be with her like that, he would be. He wouldn't be
// with me."). Lindsay's long measuring look (the look only). "Okay. That's a real answer." / "I'm glad I
// made you ask." Vouch +1 to cap 5 (clamped); lindsayHeardLie. "No rules. I told him no rules." / "Good. Rules are for people who already
// decided not to." Then K - CALL MOM on the back step, Peyton's chin on her knee; Kelsey's side only: "a big fight... We got through it."
// "Yes, he's still coming. Yes, Saturday. *Mom.* Yes, he eats." Pam delighted (read in Kelsey's face). Nov 14 not mentioned (branch-free).
PART('smith_avenue_tuesday', {
  title: "He Said That",
  location: "Smith Avenue · Lindsay’s house",
  time: 'Tue Mar 30, 2010 · 5:30 PM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'p', text: "Kelsey came in the back way, through the chain-link gate and past the neighbor’s trampoline and up the two wooden steps, and this time nobody had to bring her. She had the hood of her sweatshirt up and her book bag over one shoulder, and she let the screen door bang behind her." },
    { t: 'p', text: "Lindsay was at the kitchen counter in a pair of reading glasses she did not need for anything but paperwork. The three envelopes were where they had been since March, flat and unopened under the magnet shaped like Indiana; on the counter were a highlighter, a cold mug of coffee and a form. By the door the chore wheel’s arrow was still on BATHROOMS." },
    { t: 'p', text: "Peyton came out from under the table, looked at Kelsey’s face, and wagged." },
    { t: 'p', text: "Lindsay looked at the dog, and at the face the dog had looked at, and took the reading glasses off." },
    { t: 'p', text: "“Well,” she said." },
    { t: 'p', text: "“Well,” said Kelsey." },
    { t: 'p', text: "She dropped the book bag on a chair and sat down at the table. Peyton lay on her foot." },
    { t: 'p', text: "Lindsay waited. She waited the way she waited with the scissors open, for somebody to stop fidgeting in the chair." },
    { t: 'p', text: "Kelsey told her." },
    { t: 'p', text: "She told it in order, the way she told a match, point by point, with her hands. The door. The floor. “And I read him the bottom,” and Lindsay nodded; she had read the bottom too. The other piece of paper out of his back pocket, her own questions in his handwriting. Each answer. *Most nights. Since before Christmas.* She said that part slowly." },
    { t: 'p', text: "Then she said, “And then I asked him about Dani,” and Lindsay put the highlighter down." },
    { t: 'if', cond: "f.s4e5Dani==='partial'", then: [
      { t: 'p', text: "“Dani broke up with him because she thought he wasn’t over somebody.” Kelsey said it flat, to the table. “Somebody, Linds. And the somebody’s Caroline. I had to say it for him. And he didn’t tell me because he was scared it’d happen again.” She turned her scarf once round her finger. “I signed in at her *desk.*”" }
    ], else: [
      { t: 'p', text: "“Dani broke up with him because she thought he was in love with Caroline.” Kelsey said it flat, to the table. “In December. On a dock. She said it right to him, and then she ended it. And he didn’t tell me because he was scared it’d happen again.” She turned her scarf once round her finger. “I signed in at her *desk,* Linds.”" }
    ] },
    { t: 'p', text: "Lindsay did not say anything. Her mouth had gone into a line." },
    { t: 'p', text: "“So then I asked yours,” Kelsey said." },
    { t: 'p', text: "Lindsay’s eyebrows went up a quarter of an inch." },
    { t: 'p', text: "“I did it how you said. One thing. I said, why aren’t you with her. If she’s everything Dani thought.” Kelsey looked up from the table at her sister. She said the rest in her own voice, not doing his, carefully, the way you carry a full cup across a room." },
    { t: 'if', cond: "f.s4e5Lie==='light'", then: [
      { t: 'p', text: "“He said if he wanted to be with her, he’d be with her. He said he’s on my floor.” She stopped. “He said he loves me. He said he’s meant it every time.”" }
    ] },
    { t: 'if', cond: "f.s4e5Lie==='heavy'", then: [
      { t: 'p', text: "“He said he doesn’t want to be. If he did, he would be, and he’s not.” She stopped. “He said he loves me. He said he’s meant it every time.”" }
    ] },
    { t: 'if', cond: "f.s4e5Lie!=='light' && f.s4e5Lie!=='heavy'", then: [
      { t: 'p', text: "“He said if he wanted to be with her like that, he would be. He wouldn’t be with me.” She stopped. “He said he loves me. He said he’s meant it every time.”" }
    ] },
    { t: 'p', text: "The refrigerator hummed. Peyton sighed on Kelsey’s foot." },
    { t: 'p', text: "Lindsay did not answer right away. She looked at her sister across the kitchen for a long time, a level, unhurried look, the look she gave the back of somebody’s neck in the chair before she touched it with the comb, as if she were checking a line from three sides and would not be rushed into saying it was straight. Kelsey let her. She sat there and let herself be looked at." },
    { t: 'p', text: "“Okay,” Lindsay said finally. “That’s a real answer.”" },
    { t: 'p', text: "Kelsey let out a breath." },
    { t: 'p', text: "“A boy dodging says *she’s just a friend* and looks at the dog,” Lindsay said. “That’s a boy who thought about it.” She picked the highlighter back up. “I’m glad I made you ask.”" },
    { t: 'if', cond: "(s['lindsay.vouch'] || 0) < 5", then: [ { t: 'set', fx: { stat: { 'lindsay.vouch': 1 } } } ] },
    { t: 'set', fx: { flag: { lindsayHeardLie: true } } },
    { t: 'p', text: "“Me too.” Kelsey put her chin on her fist. Then: “No rules. I told him no rules.”" },
    { t: 'p', text: "Lindsay looked at her over the counter." },
    { t: 'p', text: "“I said I want to trust him. So I’m going to.” Kelsey lifted one shoulder. “I didn’t make any.”" },
    { t: 'p', text: "“Good,” said Lindsay." },
    { t: 'p', text: "Kelsey blinked at her." },
    { t: 'p', text: "“Rules are for people who already decided not to.” Lindsay went back to her form. “You either trust a person or you’re running a jail.”" },
    { t: 'p', text: "Kelsey laughed, loud, her head going back, and then put her face down on her arms for a second." },
    { t: 'p', text: "“Go call Mom,” Lindsay said, without looking up. “Bree says it’s been on your whiteboard for a week.”" },
    { t: 'card', kind: 'time', text: "6:02 PM" },
    { t: 'p', text: "The back step was still warm from the afternoon. Kelsey sat on the top one with her knees up and her Razr open, and Peyton came out after her and lay down on the step and put his chin across her knee." },
    { t: 'p', text: "Through the kitchen window, the top of her head and one hand. Her half of it carried." },
    { t: 'p', text: "“Hi, Mom. —No, I’m at Linds’s. —No, nothing’s wrong. —Mom. Nothing’s *wrong.* Can I—can I just say a thing?”" },
    { t: 'p', text: "A pause. Kelsey’s free hand went into Peyton’s ear." },
    { t: 'p', text: "“We had a big fight. Me and Wes. Like a *big* one. Saturday.” She was looking out at the trampoline next door. “I’m fine. We’re fine. We got through it. —Yeah. We talked yesterday. For a long time. —Yeah. All of it.” She listened. “No, I’m not going to tell you what about, it’s *mine.* —Because it’s mine, Mom.”" },
    { t: 'p', text: "She listened for a long time, then. Her face fought something, and lost, and broke into a smile so wide it took her whole chin." },
    { t: 'p', text: "“Mom. *Mom.* Stop. You’re going to tell Dad it’s a good *sign*—” She laughed. “Okay. Fine. It’s a good sign. Tell Dad.”" },
    { t: 'p', text: "A pause." },
    { t: 'p', text: "“Yes, he’s still coming. —Yes. Saturday. For the game. —*Mom.*” Kelsey put her forehead down on her knees, on top of Peyton’s head, and the dog bore it. “Yes. He eats. —He *eats,* Mom. I’ve watched him. —Okay. Love you. Tell Dad *Saturday.*”" },
    { t: 'p', text: "She shut the phone and sat with it closed in her hand." },
    { t: 'p', text: "In the kitchen Lindsay looked at the window for a while, at the back of her sister’s head and the dog’s chin on her knee, and then went back to her form." }
  ],
  next: 'the_cares_call'
});
