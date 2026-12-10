// S4E08 the_dex — "The Cup" — Group D (Piper). Wed Apr 14, 2010, 12:20 AM (4N-12) → c7 go: Delta Eta Xi, E. Third, ~12:25-1:40 AM
// | c7 stay: Lambda Nu's porch, ~1:00-1:40 AM. Rhett in the 4N-12 doorway (signed in; Dani off), Teo behind: "You have been indoors
// for three days and it's a health matter." Sully by text from down the hall: *60. not that house. go.* (declines; no reason on page;
// Sully never enters the Dex). c7 s4e8c7_go ★. GO: the basement, the banner, "Dog Days Are Over" through the floor (title only); Trip
// Vandermeer: "Kincaid! Heard you're a free man."; the row is nice to him, which is worse; the cup, nine seconds, a hand takes it.
// STAY: the glider (nobody's at one in the morning), somebody's beer on the rail; "Dog Days Are Over" from a passing car; 1:00 Rhett
// and Teo up the walk with a girl carrying Rhett's cup; she takes his beer off the rail instead. CONVERGE: Piper (18; "eighteen and a
// half" in her mouth here): pixie growing out, chipped tooth ("It's structural. Don't ask it questions."), scar through the left
// eyebrow, DOUG ("Doug's fine. Doug has other jackets."), Chucks; "Oops." (never sorry); "You're Lambda."; the race call; the far curb
// paid ("I watched you get told on Third Street. That was a *clinic.*" / "sixty hours"); first name, Sig Theta, Speedway (tax_day needs
// all three); Formspring #3 owned (keyed to s4e8Fs3); the different laugh, not ranked; the dare; Rhett "Go. I'll tell the minutes." /
// Teo "I won't."; piper.spark setStat 3. NEVER: sorry; load-bearing; Caroline's name; Whitney; Sully inside.
PART('the_dex', {
  title: "The Cup",
  location: "Briscoe 4N-12 · Delta Eta Xi, East Third · Phi Lambda Nu, the porch",
  time: 'Wed Apr 14, 2010 · 12:20 AM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'card', kind: 'location', text: "BRISCOE · 4N-12 · 12:20 AM" },
    { t: 'p', text: "He had his shoes off and one sock off and was holding the other sock, sitting on the edge of the bed in the dark with every intention in the world, when the door opened without a knock and the hall light came in around Rhett Strand." },
    { t: 'p', text: "Rhett was in a linen shirt the color of a peach and had a visitor’s sticker on the pocket of it. He had signed himself in at the desk downstairs in a hand that took up two lines; Dani was off, and whoever was on had not known to stop him. Teo was behind him in the Bulls jersey with his hands in his pockets, which meant he had come along to keep count of something." },
    { t: 'p', text: "“Darling,” said Rhett. “Put the sock back on.”" },
    { t: 'p', text: "“I’m going to bed.”" },
    { t: 'p', text: "“You have been indoors for three days and it’s a health matter. Strand has consulted the literature.” He leaned on the frame. “The Dex is having a Tuesday. A Tuesday at the Dex is not a party. It’s a waiting room with a keg in it. Nobody will speak to you. You’ll stand against a wall and be a man who is out of his room, and at two I’ll walk you home, and you’ll sleep like a Methodist.”" },
    { t: 'p', text: "“It’s Tuesday,” Teo said. “I’m going to watch him drink two. Then I’m going to watch him drink water. I’m not here for fun.”" },
    { t: 'p', text: "Wes’s phone lit up on the desk. It was from down the hall, three doors down, where Rhett had stopped first." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "60. not that house. go.", time: 'Wed 12:21 AM' }
    ] },
    { t: 'p', text: "That was all of it. *Not that house* was Sully’s, and he had not put a reason on it, and Wes did not need to go down the hall and ask for one. *Go* was his too." },
    { t: 'p', text: "He sat on the bed with the sock in his hand. Twenty-five minutes ago he had told somebody he was going to sleep eight hours, and he had meant every hour of the eight. Rhett waited in the doorway with the sticker on his chest, very patient, as if he could wait all night and had in fact cleared the night for it." },
    { t: 'choice', id: 's4e8c7_go', style: 'action', prompt: "*Rhett is holding the door.*", options: [
      { tag: 'Go', text: "Put the sock back on. Go to the Dex.",
        fx: { flag: { s4e8Dex: 'went' }, log: "Tue night, after midnight. Rhett and Teo came for me. I went to the Dex." },
        blocks: [
          { t: 'card', kind: 'location', text: "DELTA ETA XI · EAST THIRD STREET · 12:40 AM" },
          { t: 'p', text: "The Dex was a brick house on Third with a sagging gutter and every window lit, and on a Tuesday it kept its party in the basement, where the neighbors could only feel it. A bedsheet hung across the cinderblock wall at the bottom of the stairs with the letters sprayed on it in silver, the delta gone a little runny at one corner. Upstairs somebody had a stereo with real speakers, and “Dog Days Are Over” was coming down through the floor joists, through the drywall dust, so that the whole ceiling seemed to be clapping." },
          { t: 'p', text: "Trip Vandermeer, whose house it was, came across the room as soon as he saw them with his arms open. Trip knew everyone’s name and was known by his, and wore a puka-shell necklace in April as a matter of policy. He clapped Wes on the back hard enough to move him." },
          { t: 'p', text: "“*Kincaid!* Heard you’re a free man.”" },
          { t: 'p', text: "People turned. That was the first thing, and he had expected it. What he had not expected was the second thing. On the row, by Tuesday, the word was that nothing had happened, and that a sorority had said something ugly about a girl from another sorority, and that the boy in the middle of it had been done wrong. So people were nice to him. A girl he did not know touched his arm on her way past and said *you’re holding up so good.* A Dex he had once seen fall off a porch told him, man to man, that the Taus were like that. It was all kind, and every bit of it was about Sunday, and it was much worse than being left alone against a wall." },
          { t: 'p', text: "Teo found the one corner with a sightline on everything and put himself in it. Rhett was absorbed by a circle near the keg. Somebody put a red cup in Wes’s hand. He did not see who." },
          { t: 'p', text: "He had had it for nine seconds when a hand came over his shoulder and took it." }
        ] },
      { tag: 'Stay', text: "Stay home.",
        fx: { flag: { s4e8Dex: 'stayed' }, log: "Tue night, after midnight. Rhett and Teo came for me. I stayed home." },
        blocks: [
          { t: 'p', text: "“Not tonight,” he said." },
          { t: 'p', text: "Rhett looked at him a while. Then he lifted one hand off the frame and laid it flat on his own chest, over the sticker, as if he had been shot there in a modest way, and went. Teo looked at him a second longer and went after Rhett, and the door swung to." },
          { t: 'p', text: "He lay down. He lay there for half an hour with the window open and the ceiling over him and the eight hours nowhere at all. At ten to one he put both socks on and his shoes and went down the stairs past whoever was on the desk and walked down Fee Lane in the dark to the house, because the house was somewhere to be that was not this room." },
          { t: 'card', kind: 'location', text: "PHI LAMBDA NU · THE PORCH · 1:00 AM" },
          { t: 'p', text: "The porch was empty. The house behind him was mostly dark; somebody upstairs had a lamp on, and the television in the front room was talking to nobody about knives. He sat on the glider at the end by the rail. It was nobody’s at one in the morning. Somebody had left a beer on the rail, a bottle with an inch gone out of it, and he took it, because it was there." },
          { t: 'p', text: "A car went by on Jordan slowly, with all its windows down, playing “Dog Days Are Over” loud enough to rattle its own mirror. He listened to it go on up the street until he couldn’t hear it." },
          { t: 'p', text: "At one o’clock Rhett and Teo came back up the walk. They had a girl between them. She was carrying a red cup with STRAND written down the side of it in grease pencil, and she was carrying it the way you carry a thing you have won, up and out in front, and Rhett was walking beside her with the face of a man who has lost something fair and square and intends to write to his congressman." },
          { t: 'p', text: "She saw Wes on the glider and stopped at the foot of the steps. She looked at him. Then she came up the steps, set Rhett’s cup down on the top one without looking at it, walked the length of the porch, and took his beer off the rail where he had just set it down." }
        ] }
    ] },
    { t: 'p', text: "She was small, and she had white-blond hair, bleached nearly to nothing, that had been a pixie cut a while ago and was growing out into something nobody had planned. Her eyebrows were brown and she had clearly decided they could stay that way. There was a thin white scar through the left one. She had on black Chuck Taylors and a letter jacket three sizes too big for her, red with cream sleeves, that said DOUG across the back in felt script." },
    { t: 'if', cond: "f.s4e8Dex==='went'", then: [
      { t: 'p', text: "She drank from his cup while she looked at him over the rim of it. She did not hurry. When she lowered it there was a chip out of one of her front teeth, a neat corner missing, as though somebody had taken a bite out of the tooth." }
    ], else: [
      { t: 'p', text: "She drank from his beer while she looked at him over the bottle. She did not hurry. When she lowered it there was a chip out of one of her front teeth, a neat corner missing, as though somebody had taken a bite out of the tooth." }
    ] },
    { t: 'p', text: "“Oops,” she said." },
    { t: 'p', text: "It was not an apology. It had the shape of one and nothing whatever inside it. She said it the way you would say *ta-da.*" },
    { t: 'p', text: "“You’re Lambda,” she said." },
    { t: 'p', text: "“I’m Wes.”" },
    { t: 'p', text: "“No, I know. You’re Lambda.” She took another drink." },
    { t: 'if', cond: "f.s4e8Dex==='went'", then: [
      { t: 'p', text: "Then, low and fast, in a voice that was not quite hers, the voice of a man in a booth with a headset on: “And she’s got the cup, folks, she’s *got* the cup, she came up the inside and nobody saw her, and the favorite is just *standing* there. Look at him. He doesn’t know what happened. Nobody knows what happened.”" }
    ], else: [
      { t: 'p', text: "Then, low and fast, in a voice that was not quite hers, the voice of a man in a booth with a headset on: “And she’s got the bottle, folks, she’s *got* the bottle, she came up the inside off the steps and nobody saw her, and the favorite is just *sitting* there. Look at him. He doesn’t know what happened. Nobody knows what happened.”" }
    ] },
    { t: 'p', text: "Rhett, at the edge of it, listened to this with the narrow professional face of one broadcaster hearing another, and said nothing, which for Rhett was a review." },
    { t: 'p', text: "“What happened to your tooth?”" },
    { t: 'p', text: "“It’s structural. Don’t ask it questions.”" },
    { t: 'p', text: "“Who’s Doug?”" },
    { t: 'p', text: "She looked down at the jacket as if she had only now noticed she was in it. “Doug’s fine. Doug has other jackets.”" },
    { t: 'p', text: "He knew her from somewhere. It sat in the back of his head the way a word does when you can’t get it, and he looked at her, at the hair, at the jacket that didn’t fit, and could not put her anywhere." },
    { t: 'p', text: "She watched him try. She let him go on trying for a while, because she was enjoying it. Then she put him out of his misery." },
    { t: 'p', text: "“Sunday,” she said. “Third Street. I was on the far curb with a Slurpee. I watched you get *told,* Lambda. In front of everybody. And you just stood there and took it and walked off, and you didn’t say *one word.*” She shook her head slowly, with something very like respect. “That was a *clinic.* I’ve been wanting to meet you for like sixty hours.”" },
    { t: 'p', text: "“Who are you?”" },
    { t: 'p', text: "“Piper. Sig Theta. Before you ask, yes, we’re the ones on probation. We’re always the ones on probation. It’s like a sport with us.” She tipped her head at him. “Did you get my question?”" },
    { t: 'p', text: "“What question?”" },
    { t: 'p', text: "“The hottest girl in Sig Theta. The mixer in February.” She pointed the drink at herself. “There wasn’t a mixer. I made it up Monday in the computer lab in Wright. I wanted to see what you’d do with a question.”" },
    { t: 'if', cond: "f.s4e8Fs3==='answered'", then: [
      { t: 'p', text: "“*I don’t remember being asked,*” she quoted, in a deep solemn voice that was meant to be his. “Lambda. That’s the most honest thing anybody’s ever put on that website. I read it out loud in the lab. A guy at the next computer clapped.”" }
    ], else: [
      { t: 'p', text: "“You didn’t answer it. Rude.” She considered. “Correct. But rude. I checked it like nine times.”" }
    ] },
    { t: 'p', text: "“Where did you learn to talk like that?” he said. “The voice.”" },
    { t: 'p', text: "“Speedway. My dad’s a crew chief, for a car you’ve never heard of. I grew up in the shop with the radio on.” She shrugged inside DOUG. “I learned to talk off the radio. I’m in Telecom now, so it turns out it was school.”" },
    { t: 'p', text: "He laughed." },
    { t: 'p', text: "He heard himself do it, a short surprised sound that got out before he had decided anything about it. She was the first person in three days who was neither careful with him nor cruel to him. She did not want to know how he was. She had a beer that was his and a jacket that was Doug’s and a tooth she would not discuss, and she was having a perfectly good time, and she seemed to assume he might, too. It was a different laugh from the one the stairwell had been getting out of him at eleven at night, all year. He did not set the two of them side by side." },
    { t: 'p', text: "She heard it. She looked extremely pleased, as if she had called it in advance." },
    { t: 'if', cond: "f.s4e8Dex==='went'", then: [
      { t: 'p', text: "She tipped the cup up and finished it and put it down empty on top of the dryer behind her, upside down, with a little click, as you would set down a trophy you had already decided you did not need." }
    ], else: [
      { t: 'p', text: "She tipped the bottle up and finished it and set it down empty on the rail where it had been, exactly where it had been, with a little click, as you would set down a trophy you had already decided you did not need." }
    ] },
    { t: 'p', text: "“Showalter,” she said. “Right now. I’ve never been in it, and I’m eighteen and a half. That’s embarrassing. Everybody’s been in it. My *RA* has been in it.”" },
    { t: 'p', text: "“The fountain.”" },
    { t: 'p', text: "“The fountain, Lambda. Keep up.”" },
    { t: 'p', text: "He looked at Rhett. Rhett had his arms folded and was looking at the girl in Doug’s jacket with the bleak admiration he usually reserved for a good hat." },
    { t: 'p', text: "“Go,” Rhett said. “I’ll tell the minutes.”" },
    { t: 'p', text: "Teo looked at Wes, and at the girl, and at whatever number he had been keeping in his head since midnight, and let it go." },
    { t: 'p', text: "“I won’t,” said Teo." },
    { t: 'set', fx: { setStat: { 'piper.spark': 3 } } }
  ],
  next: 'fountain'
});
