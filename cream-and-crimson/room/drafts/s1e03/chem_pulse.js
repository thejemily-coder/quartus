PART('chem_pulse', {
  title: "Fifty-Eight",
  location: "Outside the Chemistry Building · the Kirkwood Avenue side",
  time: "Tue Sep 15, 2009 · 4:10 PM",
  pov: 'wes',
  heat: 0,
  blocks: [
    // warsaw:'quiet' road: the Monday reconciliation plays here, after the Sunday VMAs (moved from two_days)
    { t: 'if', cond: "f.warsaw === 'quiet'", then: [
        { t: 'card', kind: 'time', text: "MONDAY · 7:50 PM" },
        { t: 'p', text: "Ten minutes before her shift ended he was at the end of the counter again. He did not lean on it." },
        { t: 'p', text: "She finished a sign-in. She capped the pen. Then she talked, to the binder." },
        { t: 'p', text: "“He practiced it in the truck, you know that? The lasagna thing. *She’s seen the map.* Three hours, he practiced a joke. So he’d have one. For your people.”" },
        { t: 'p', text: "She closed the binder and looked up, and it was the first time she had looked straight at him since a lobby." },
        { t: 'p', text: "“And your dad hands him a job like a twenty. And my little brother’s standing there. And you.” She let it sit. “*You.* I told you I’m not a lamp. I didn’t know I had to tell you not to be one.”" },
        { t: 'p', text: "There were several things to say. He could hear all of them. Each one, turned over, had a request on the back: *tell me it’s all right*. He had been raised by people who apologized beautifully. He put all of those down and said the one that asked her for nothing." },
        { t: 'p', text: "“I saw it happen and I let it.”" },
        { t: 'p', text: "She looked at him for a long time. She had a piece of ice in her cheek and she did not chew it." },
        { t: 'p', text: "“Yeah,” she said. “Okay. That’s the right answer and I’m still mad.”" },
        { t: 'p', text: "“Okay.”" },
        { t: 'p', text: "“Don’t you dare okay me.” She checked the clock over the mailroom window, the way she checked it for everything, lockouts, relief, the end of the world. “I’m done being mad at eight. It’s seven fifty-four. Stand there.”" },
        { t: 'p', text: "He stood there." },
        { t: 'p', text: "It was six minutes. She signed in a pizza. She told a boy from two that he could not have the good stapler, that nobody could, that there was litigation. She did not look at Wes, and he did not shift his weight, and the clock over the mail window went around like something being paid off." },
        { t: 'p', text: "At eight she stood up off the stool. She lifted the lanyard over her head, the crimson one, KELLEY, his, and held it in her fist and looked at it. He watched her look. There was a second in which it could have gone on the counter." },
        { t: 'p', text: "She put it back on." },
        { t: 'set', fx: { stat: { 'dani.trust': 1 } } },
        // clamp (beats: dani.bond / dani.trust cap 10; the engine does not clamp)
        { t: 'if', cond: "s['dani.bond'] > 10", then: [ { t: 'set', fx: { setStat: { 'dani.bond': 10 } } } ] },
        { t: 'if', cond: "s['dani.trust'] > 10", then: [ { t: 'set', fx: { setStat: { 'dani.trust': 10 } } } ] },
      { t: 'card', kind: 'time', text: "TUESDAY" }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'juice', items: [
      { from: 'juice', text: "GOGGLES. on the couch. lab is 1:25", time: '12:51 PM' },
      { from: 'juice', text: "if i lose an eye my mother will learn english specifically to", time: '12:52 PM' },
      { from: 'juice', text: "WES", time: '12:58 PM' }
    ] },
    { t: 'p', text: "He had read them at a quarter to four, coming out of a lecture with his phone off. Now he was standing at the bottom of the Chemistry Building steps holding a pair of safety goggles, three hours late, like a man who has run a long way to deliver a pardon after the hanging." },
    { t: 'p', text: "The doors opened at ten past and let out C127 in a wave of hand sanitizer. Juice came down in the middle of it with a borrowed pair of goggles still pushed up on his forehead, talking to himself in probabilities. Beside him, in running shoes and a nursing-school quarter-zip, laughing at something he had not meant as a joke, was Hannah." },
    { t: 'p', text: "“Wes! You came. That’s beautiful. That’s useless, but it’s beautiful.” Juice took the goggles, looked at them, and put them in his hoodie with the dignity of a widower accepting a casserole. “This is Hannah. She’s my bench partner. She titrates like a *surgeon*.”" },
    { t: 'p', text: "Hannah did not say hello." },
    { t: 'p', text: "She took his left wrist, two fingers on the inside of it, and turned it a few degrees so she could see the face of his watch. She had her own on, a black Garmin that came with a chest strap she was not wearing. She used his. She looked at the second hand and her lips did not move, and the lot went on around them, and Juice stood there holding his breath as if it were his." },
    { t: 'p', text: "Thirty seconds. Juice, under it, barely: “Twenty-nine. Times two.”" },
    { t: 'p', text: "“Fifty-eight,” Hannah said, and let go. “You’re sleeping. Some.”" },
    { t: 'p', text: "“Some.”" },
    { t: 'p', text: "“Hi.”" },
    { t: 'p', text: "“Hi.”" },
    { t: 'p', text: "Juice looked from one to the other. “Is that a thing? Are we doing vitals? Do I get vitals?”" },
    { t: 'p', text: "“Carmel,” Hannah said, which was not an answer to any of it. “Since sophomore fall.”" },
    { t: 'p', text: "Then she sat on the low wall by the bike rack, because Hannah had never in her life stood when there was something to sit on, and the next three minutes were the easiest Wes had spent in a month." },
    { t: 'p', text: "She had a flu-clinic shift at five, at the Health Center: seasonal shots, a folding table, a basket of lollipops for grown men. The other one wasn’t coming till October. She ran at six. She liked her floor. She liked her anatomy professor, who was mean, and she liked that he was mean. She was really good, she said, and he looked, the way he would have looked at a runner coming home on a single, and it was true. She watched him check. She let him." },
    { t: 'p', text: "“There’s a guy,” she said. “A junior. Marcus. He rides for a Little 500 team and he thinks a bike is a lifestyle.”" },
    { t: 'p', text: "“Is it?”" },
    { t: 'p', text: "“He says it’s a lifestyle with a chain.” She rolled her eyes at the ceiling, which was the sky. Behind them Juice was quietly doing long division." },
    { t: 'p', text: "“The girl I work the clinic with,” she said. “Ruth Ann. She asked me yesterday why somebody would be that careful all the time. I didn’t know she meant you till she described how you sit.”" },
    { t: 'p', text: "“How do I sit?”" },
    { t: 'p', text: "“Like the chair’s on loan.” A small smile. “I told her it’s because you’re kind. That’s true. I left it there.”" },
    { t: 'p', text: "It was like going down a staircase in the dark at home. You did not reach for the rail; your feet knew. He had not known how tired he was of reaching until he wasn’t." },
    { t: 'p', text: "“I saw the picture,” she said." },
    { t: 'p', text: "Not the Saturday one, she meant; not only. The card one first, a week ago Sunday, in Forest, the lanyard and the jack of hearts. And now Saturday, with the lanyard again and his mother at the edge of it." },
    { t: 'p', text: "“She’s got your lanyard and your mother at the same tailgate.” Hannah looked at him the way she had looked at the watch. “That’s fast for you.”" },
    { t: 'choice', id: 'e3m3_pulse', style: 'dialogue', prompt: "“That’s fast for you.”", options: [
      { tag: 'Truth', text: "“It is. I like it.”",
        fx: { stat: { 'hannah.bond': 1, 'wes.want': 1 }, log: "Told Hannah the truth about fast." },
        blocks: [
          { t: 'p', text: "“It is. I like it.”" },
          { t: 'p', text: "“Good.” She meant it. It cost her about four percent, and he saw the four percent go, and she saw him see it." },
          { t: 'p', text: "“Don’t apologize with your face,” she said. “I left *you*, remember.”" }
        ] },
      { tag: 'Deflect', text: "“It’s not like that.”",
        fx: { stat: { 'hannah.bond': -1 }, log: "Told Hannah it wasn’t like that." },
        blocks: [
          { t: 'p', text: "“It’s not like that.”" },
          { t: 'p', text: "“Please.” She didn’t even look up from retying her shoe. “I’ve met your face.”" }
        ] },
      { tag: 'Question back', text: "“What’s she like, from the picture?”",
        fx: { log: "Asked Hannah what she saw in a picture." },
        blocks: [
          { t: 'p', text: "“What’s she like, from the picture?”" },
          { t: 'p', text: "“Loud. Happy. Like somebody who’d tell you to your face.” A beat. “You answered a question with a question. You’re hiding something from *her*, not me. I’m retired.”" }
        ] }
    ] },
    { t: 'p', text: "She stood up and brushed off the back of her shorts and looked across Kirkwood at the traffic, not at him, for the last thing. The thing she had come down the steps to say." },
    { t: 'p', text: "“Cole’s here. McNutt. You know that.”" },
    { t: 'p', text: "“I know.”" },
    { t: 'if', cond: "f.e3cole === 'brother'", then: [
      { t: 'p', text: "“And you asked about Grant. In front of people. Carmel knew by dinner.” Then his name, once, at normal volume, which had always worked on him and still did. “Wes.”" },
      { t: 'p', text: "“I meant it.”" },
      { t: 'p', text: "“I know you meant it. That’s not the same as it being yours to ask.”" }
    ], else: [
      { t: 'p', text: "“Okay,” she said: flat, a whole sentence, his word. He had taught it to her without meaning to, and he heard himself in it and hated it a little, the way you hate your voice on a machine." }
    ] },
    { t: 'p', text: "That was all. She could have said more. She was the only person at this school who could have, and she was choosing, on a Tuesday, on a wall, to be eighteen. She hitched her bag up and crossed Kirkwood against the light, ponytail going like a metronome." },
    { t: 'p', text: "Juice watched her the whole way. A campus bus went by between them and he leaned to see around it." },
    { t: 'p', text: "“Probability she notices me: low,” he said. “Probability I survive her noticing me: lower. Expected value—” He stopped. Something in his face reorganized. “Wait. *Carmel* Hannah. Your-mom-asks-every-Sunday Hannah. *Your* Hannah.”" },
    { t: 'p', text: "“She’s not mine.”" },
    { t: 'p', text: "“That makes it worse. That makes the math *so much worse*.” He took his glasses off, cleaned them on the hem of his hoodie, and put them back on." },
    { t: 'if', cond: "has('juiceHeardPsycho')", then: [
      { t: 'p', text: "He looked at Wes then, a beat longer than the joke needed. He had been doing that since Saturday. Then he let it go, the way you let go of a number you will need later." }
    ] },
    { t: 'p', text: "“I’m still doing it,” Juice said." },
    { t: 'p', text: "He walked Wes back toward Tenth humming something under his breath, low and on the beat, a song about going down down down that he did not know he knew." }
  ],
  next: 'pyle_night'
});
