PART('jordan_tue', {
  title: "Résumé",
  location: "North Jordan Avenue · the crosswalk between the two houses",
  time: "Tue Oct 20, 2009 · 8:50 AM",
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "Teo kept the kitchen ledger in a green composition book and initialed Wes’s line without looking up from the walk-in: *KINCAID, steward, 6:40 to 8:35, pans.* “You missed a spot on the big one.” “I didn’t.” “No. I was seeing if you’d argue. Go to class.”" },
    { t: 'p', text: "Out the side door the cold met him at the step. Forty-four degrees by the thermometer Tack had screwed to the porch post. Wet leaves pasted flat in the gutters of North Jordan. In the side yard the surveyor’s stakes were still in the grass where a man named Dale had left them a month ago, and the orange ribbons had frost on them and stood out stiff, like flags in a photograph." },
    { t: 'p', text: "He had the Kelley accounting book under his arm. It weighed what it always weighed. He knew to the page what was folded inside it." },
    { t: 'p', text: "He was two steps into the crosswalk when a navy fleece fell into step beside him." },
    { t: 'p', text: "Quarter-zip. A small enamel flag on the chest. A haircut that had cost money and been made to look as though it hadn’t. Wes had seen the man across a lawn, across a tent, across this street. He had never been this close. Up close Garrett Strickland was handsome the way a brochure is, every part of it approved." },
    { t: 'p', text: "He offered his hand at a walk without breaking stride, which was a skill. He took it, because Ellen Kincaid had raised him. It was dry and warm and exactly long enough." },
    { t: 'p', text: "“Garrett Strickland. We haven’t done this properly. You’ve met my whole house except me.”" },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“I know.” Pleased, as if Wes had got the answer right. “Kitchen steward. Pans. Your roommate’s the walk-on, Booker; I hear Coach likes his hands. And your father’s a surgeon. Orthopedics.” He said it like a compliment to the whole state. “That’s a wonderful thing for a family to have. Somebody who puts people back together.”" },
    { t: 'p', text: "They were at the yellow line. Strickland slowed, so Wes slowed. Manners, used on him." },
    { t: 'p', text: "“Mrs. Renner wrote the Dean of Students a letter. Very organized. Numbered.” The smile again, a good one. “Somebody’s been helping her with her list. I think that’s admirable. I really do. I’d want my mother to have a friend.”" },
    { t: 'p', text: "“Your little Briscoe friends should be careful, Wes. Some temper looks great on a résumé. Some looks great on a police report.”" },
    { t: 'p', text: "Then the other half, lighter, as a favor." },
    { t: 'p', text: "“Your national has a risk form. Every pledge signs one in November. Question nine. I’d read it before you sign it.” A beat. “I’d read it before somebody signs it for you.”" },
    { t: 'p', text: "*Wes.*" },
    { t: 'p', text: "Nobody at this university who disliked him had ever used it. Cole said *Kincaid* like a verdict. Brick said *Kincaid.* The visor on the Zeta lawn had said *walk-on* to somebody else. The first name was for people who had been handed it, and this man had picked it up off a table somewhere, the way you pick up somebody’s keys." },
    { t: 'p', text: "He did not need to read question nine. Every door he had gone through since Carmel had a question nine on it somewhere." },
    { t: 'p', text: "He stopped moving." },
    { t: 'p', text: "That was one. The crosswalk went on without him. The light for Jordan went green, and a gray Civic with a Kelley lanyard on the mirror pulled up to the line and waited, the girl behind the wheel not honking, because nobody honks at a boy standing perfectly still in the road." },
    { t: 'choice', id: 'e7c2_strickland', style: 'action', prompt: "*He said your first name. The light has changed twice.*", options: [
      { tag: 'Walk', text: "Walk. Finish crossing. Say “Have a good one” to the air.",
        fx: { setStat: { 'wes.temper': 1 }, flag: { strick: 'walked' }, log: "Tuesday. A man with a flag pin used your first name." },
        blocks: [
          { t: 'p', text: "He walked. He finished crossing, and the Civic went by behind him at last. “Have a good one,” he said, to the air in front of him, the way you say it to a cashier." },
          { t: 'p', text: "Strickland let him get four steps." },
          { t: 'p', text: "“Good talk, Wes.” Pleasantly. Not following." },
          { t: 'p', text: "It was worse, being let go, than being followed. It meant he had been held. On the far curb he found that his left hand had opened and closed once at his side, slowly, and he had not felt it do it. He put it on the strap of his bag and kept it there." }
        ] },
      { tag: 'The sentence', text: "“I am sorry. Could you say that again for me?”",
        fx: { stat: { 'wes.temper': 3, 'strickland.grudge': 1, 'brick.interest': 1, 'wes.exposure': 1 }, flag: { strick: 'again' }, log: "Tuesday. A man with a flag pin used your first name." },
        blocks: [
          { t: 'p', text: "“I am sorry,” Wes said. “Could you say that again for me?”" },
          { t: 'p', text: "No contractions. That was two. His voice had come down from where it lived and gone courteous." },
          { t: 'p', text: "Then his ears. He felt the heat climb them in the cold air while his face stayed exactly where it was. That was three." },
          { t: 'p', text: "Strickland looked at the ears. He looked at them the way a man looks at a gauge on a dashboard, and he was *pleased.* Somebody had told him about this, in a room, and now he had seen it in daylight, and it was real." },
          { t: 'p', text: "“There it is,” he said gently. “No. I think you heard me.”" },
          { t: 'p', text: "From the Lambda Nu porch behind them, at normal volume, not loud at all:" },
          { t: 'p', text: "“Catcher. Trash goes out Tuesdays.”" },
          { t: 'p', text: "A job. It went into him and found the place where jobs went, and his feet turned before anything else did. He walked back across Jordan in front of the Civic, raised a hand to the girl, and went around the side of the house to the cans. His hands were glad of the handles." },
        ] },
      { tag: 'Laugh', text: "Laugh. One breath of it. “Question nine. You read our forms. That’s a lot of interest in a house you say isn’t worth the dirt.”",
        fx: { stat: { 'strickland.grudge': 2, 'lot.odds': 1 }, flag: { strick: 'laughed' }, log: "Tuesday. A man with a flag pin used your first name." },
        blocks: [
          { t: 'p', text: "He laughed. One breath, out of his nose, white in the cold." },
          { t: 'p', text: "“Question nine,” he said. “You read our forms. That’s a lot of interest in a house you say isn’t worth the dirt.”" },
          { t: 'p', text: "The warmth went out of the politician’s face for exactly one frame, like the dark between two slides, and came back." },
          { t: 'p', text: "“I never said that about the dirt.” The smile, restored, a little too fast. “The dirt’s lovely.”" },
          { t: 'p', text: "He had told Wes something, and he knew it, and he walked off toward his own steps with the air of a man who has decided to remember a license plate." },
          { t: 'p', text: "Tack said it that night at dinner, passing the potatoes without looking at him. “You made him say a true thing this morning, Catcher. He’ll bill you for it.”" }
        ] }
    ] },
    { t: 'p', text: "Across the street, on the Zeta steps, Cole Mahler had stopped halfway down with somebody’s dry cleaning over his shoulder: five shirts on wire hangers in long plastic, a pledge’s errand. He was not looking away. He looked at Wes, and at Strickland, and at Wes, and his face did nothing at all, which on Cole was a whole sentence. He did not say a word. Neither did Wes." },
    { t: 'if', cond: "f.strick !== 'again'", then: [
      { t: 'p', text: "Behind him, on the Lambda Nu porch, Tack Tackett stood at the rail with a coffee mug and the Kentucky cap. He did not call out. He just became visible, the way a man in a tree line becomes visible, so that anyone across the street doing arithmetic could add him in." }
    ] },
    { t: 'p', text: "Strickland went up his own walk past his own pledge, and on the way he touched the dry cleaning once with two fingers, lightly, the way you check that a thing is still yours." },
    { t: 'set', fx: { flag: { questionNine: true, stricklandUsedFirstName: true } } },
    { t: 'if', cond: "s['wes.exposure'] > 9", then: [ { t: 'set', fx: { setStat: { 'wes.exposure': 9 } } } ] }
  ],
  next: 'wells_three'
});
