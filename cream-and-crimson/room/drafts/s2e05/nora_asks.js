PART('nora_asks', {
  title: "Five Miles, Three Hours",
  location: "The Kincaid house · the top of the stairs",
  time: 'Wed Dec 23, 2009 · 9:10 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Nora was sitting on the third stair down with her back against the wall and her knees up, in a Carmel Diving sweatshirt and wool socks, where she could see the hall board through the banister. From there it read like a ledger." },
    { t: 'beat', text: "*19.  JAN 3 — ASK.  24 — DEN (4:00).  28 — BRYANT (W. TAKES T. — CONTRACT).*" },
    { t: 'p', text: "The tree lights were still on in the front room. Somebody had left them for him, or for nobody. He had come out of his room for water. She did not look up." },
    { t: 'p', text: "“Five miles,” she said. “Three hours.”" },
    { t: 'p', text: "“Nora.”" },
    { t: 'p', text: "“I’m not Mom. I’m not asking carefully.” She pulled the sweatshirt cuffs down over her hands. “Either you got slow or you weren’t running.”" },
    { t: 'p', text: "He sat down two steps above her, because standing over her was not going to work and going back into his room was not going to work either. The stair creaked where it had always creaked. Below them the hall table was clear. Nothing on it but a dish for keys." },
    { t: 'p', text: "She had had the name since Saturday at five-forty. She had been patient with it, by her own lights, which meant she had said it once at pancakes and then for four days had not. Now she laid it out the way she laid out a contact sheet, frame by frame, in order, with no captions." },
    { t: 'p', text: "“Saturday. A text, face up on the hall table, the night you came home single. Sunday, the Monon, *by accident.* Monday, the Monon, not by accident, because you set an alarm, and I can hear your alarm, it’s the marimba. Tuesday, Mom reading your text out loud at dinner like it was a telegram from the front. ‘Ran into Hannah at the Marsh. Back late. I have the foil.’ You got in at eleven-thirty-five. I heard the door. Your door, not the front one. The front one was eleven-thirty-five. Yours was eleven-thirty-six.”" },
    { t: 'if', cond: "f.camryWed === 'in'", then: [
      { t: 'p', text: "“Today, a Camry in the driveway, and a girl on the counter by the bread box eating soup, where *I’m* not allowed to sit, and Mom handing her a bowl like it was 2007.”" }
    ], else: [
      { t: 'p', text: "“Today, a Camry in the driveway, and a girl who wouldn’t come in. Mom waved a dish towel at her. Twice. With dignity. I was on the stairs. I saw the whole thing.”" }
    ] },
    { t: 'p', text: "“And the phone,” she said. “Every night. Till two.” She shrugged into her knees. “Which, fine. I guess that’s her too.”" },
    { t: 'p', text: "He did not correct it." },
    { t: 'p', text: "He could see exactly what correcting it would take. Not a lie, and not a speech. One word, in this house, on this stair, to this sister, at nine at night two days before Christmas. And then every word after that one, because Nora did not take one word and stop. She would want the next, and the one after, and she would be right to, and the words led to a staircase in Bloomington, and to two words he had been given there, which were not his to hand round. He sat with all of it on the step and said none of it." },
    { t: 'p', text: "Nora waited to see if he would. When he didn’t, she nodded, as if that were also information, and filed it." },
    { t: 'p', text: "“‘I’m not going to.’” She said it in his voice, roughly, the way all of them could do each other. “That’s a quote. I said don’t mess that up, and you said, ‘I’m not going to.’ Parking lot, after Kentucky. Dad had Mellencamp on.”" },
    { t: 'p', text: "“I didn’t mess it up.”" },
    { t: 'p', text: "“You said. I believed you. I said that was worse.”" },
    { t: 'p', text: "Then she turned round at last, on the stair, with her shoulder against the wall, and looked up at him. It was how she looked at a print coming up in the tray: waiting to see what was actually there, and not what she had shot." },
    { t: 'p', text: "“So was it Hannah?”" },
    { t: 'p', text: "Downstairs the furnace came on, for nine people." },
    { t: 'p', text: "“Is that why there’s no name on the nineteenth.” It was not a question by the time she got to the end of it. “Because I liked Dani, Wes. I liked her a *lot.* She liked my pictures. And she didn’t do the voice. Not once. Do you know how many people don’t do the voice?”" },
    { t: 'p', text: "He knew exactly how many." },
    { t: 'choice', id: 'e5c11_nora', style: 'dialogue', prompt: "*She is wrong about who. She is not wrong that there is a who.*", options: [
      { tag: 'True, partial', text: "“We’re not back together. We’re not going to be. That’s her rule, and it’s a good one.”",
        fx: { flag: { noraHannahQ: 'notback' }, log: "Wednesday. The third stair. “So was it Hannah?”" },
        blocks: [
          { t: 'p', text: "“That’s not what I asked.”" },
          { t: 'p', text: "“I know.”" },
          { t: 'p', text: "“You answered a different question.”" },
          { t: 'p', text: "“…I know.”" },
          { t: 'p', text: "“Huh.” She had caught him at it, the way a man in a bunker had caught him at it once, and she had never met the man. She looked almost pleased, in the way a person looks pleased to find the thing that was wrong with a print. “Okay. So there’s a question you’re not answering. I can work with that.”" }
        ] },
      { tag: 'The fact', text: "“Dani ended it. She was kind. That’s the whole fact I’ve got for you.”",
        fx: { flag: { noraHannahQ: 'fact' }, log: "Wednesday. The third stair. “So was it Hannah?”" },
        blocks: [
          { t: 'p', text: "“That’s what you gave Mom.”" },
          { t: 'p', text: "“It’s what there is.”" },
          { t: 'p', text: "“It’s what there is *for Mom.*”" },
          { t: 'p', text: "She waited him out. She gave it five full seconds, looking at him, not blinking much, which from Nora was a siege with artillery. He held." },
          { t: 'p', text: "“Fine.” She turned back to face the board. “I’ll find out. I usually do. I’d just rather you told me.”" }
        ] },
      { tag: 'Lets it stand', text: "“Dani was right. About something. That’s all I can say.”",
        fx: { flag: { noraHannahQ: 'right' }, log: "Wednesday. The third stair. “So was it Hannah?”" },
        blocks: [
          { t: 'p', text: "Her face changed. He watched it happen and did nothing to stop it." },
          { t: 'p', text: "“About *Hannah.*”" },
          { t: 'p', text: "He said nothing. Every word he had said was true." },
          { t: 'p', text: "“Wow.” She was quiet for a while. She pulled at a thread in the cuff of the sweatshirt and did not break it. “I can’t even be mad. It’s *Hannah.* Everybody in this house has been waiting for it to be Hannah since July.”" },
          { t: 'p', text: "She believed it completely now. He could see it settle in her, the way a print settles in the fixer and stops changing. By morning, he knew, it would be in the kitchen, and by Christmas it would be a thing the whole house knew and nobody had said, which was how this house kept most things; and he would have put it there without telling a single lie." }
        ] }
    ] },
    { t: 'p', text: "She stood up. She went past him up the two stairs, careful not to touch him, which in their family was not unkind; it was a way of saying a thing was still being worked on. At her door she stopped, with one hand flat on the frame, and did not turn round." },
    { t: 'p', text: "“January third’s still on the board,” she said. “That one’s not about this.”" },
    { t: 'p', text: "“I know.”" },
    { t: 'p', text: "“I know you know.”" },
    { t: 'p', text: "It was a thing they all said, the four older ones; somebody had started it years ago and nobody could remember who. Her door shut. It was only a bedroom door, hollow-core, from Menards, but it shut with the darkroom’s sound." },
    { t: 'p', text: "He sat on the stair a while longer, two steps above where she had been, and read the board through the banister. Nineteen, and nothing after it. He went down for the water, and on the way back up he did not look at his phone, which was in his pocket, which was warm." }
  ],
  next: 'call_wed'
});
