// S6E12 darkroom — "The Sink" (Group C). sc 2, target ~2,100.
// FRI Nov 5, 2010, 9:15 AM-12:10 PM. The admissions office (no street address); the tour; the Fine Arts Building (no named faculty).
// The info session (Brooke is one clause, June); Ivy walks backward; "Awake My Soul" from a window (narration only; no lyric);
//   the first frame (a bike, a crimson scarf); THREAD Wells/Lincoln (session eleven Tuesday; the dissent); the darkroom: Marguerite looks at
//   the camera first; Nora's question (keeping it or phasing it); Marguerite answers as to a photographer. c1 at the door.
// On hall: "two years" is NOT explained. Equipment on the page: a long sink, enlargers, red light, a drying rack. Wes explains nothing.
// c1 s6e12c1_door (hall | in | ask) -> s6Darkroom; nora.trust +1 on hall or ask (< 35). m2 s6e12m2_tour (hers | hand) -> s6e12Tour. Fixed: s6NoraDarkroom.
PART('darkroom', {
  title: "The Sink",
  location: "Indiana University · admissions; the tour; the Fine Arts Building",
  time: 'Fri Nov 5, 2010 · 9:15 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The information session was in a room with a carpet the color of oatmeal and forty chairs, and thirty-one of the chairs had a parent in them. The parents had folders. Some of them had brought the folder from the last school and were comparing." },
    { t: 'p', text: "Nora was the only prospective student in the room who had come with a brother instead of a mother. She was also the only one with a film camera on her wrist. A woman at the front with a clicker put up a slide of numbers, and the parents wrote the numbers down, and Nora wrote nothing down at all." },
    { t: 'p', text: "She sat forward, though. In June she had let a guide named Brooke do all the talking, and he had not been able to tell what she thought of any of it. Today she had her elbows on her knees and her chin up, like someone at a game who has money on it." },
    { t: 'p', text: "A father two rows up asked about parking for freshmen. A mother asked about the meal plan. Nora asked nothing. When the lights came up, she leaned over to Wes and said, “The third slide was wrong. She said ‘less’ and it was ‘fewer,’” and stood up, and that was her review." },
    { t: 'card', kind: 'time', text: "10:05 AM · the tour" },
    { t: 'p', text: "The guide was a junior named Ivy, who walked backward the whole way and was good at it. She never once looked behind her. She steered eleven people around a bike rack, a puddle and a boy carrying a bass drum, by feel, still talking, and Wes wanted to ask her how, and knew Nora would kill him." },
    { t: 'p', text: "On the path by the Showalter Fountain, Ivy stopped and turned her clipboard around. “Okay, quick show of hands. Who’s got a brother or sister here already?”" },
    { t: 'choice', id: 's6e12m2_tour', style: 'action', prompt: "Ivy wants a show of hands. Your sister is standing next to you. It’s her visit.", options: [
      { tag: 'Her call', text: "Keep your hands in your pockets. Let Nora decide.",
        fx: { flag: { s6e12Tour: 'hers' }, log: "Fri Nov 5, the tour. The guide asked who had a sibling at IU. I let Nora decide whether to raise her hand." },
        blocks: [
          { t: 'p', text: "He kept his hands in his pockets and looked at the fountain." },
          { t: 'p', text: "Nora’s hand did not move for a while. Then it went up about halfway, two fingers, like a bid at an auction she was not sure she wanted to win." },
          { t: 'p', text: "“Oh, nice. Who?”" },
          { t: 'p', text: "Nora tipped her head an inch toward him without looking. “Him.”" },
          { t: 'p', text: "“And how’s he like it?”" },
          { t: 'p', text: "“Unclear,” Nora said. Two of the mothers laughed. Ivy laughed and wrote nothing down, and moved them along, and Nora put her hand back on the camera, where it had been the whole time in spirit." }
        ] },
      { tag: 'Joke', text: "Raise your own hand.",
        fx: { flag: { s6e12Tour: 'hand' }, log: "Fri Nov 5, the tour. The guide asked who had a sibling at IU. I raised my own hand." },
        blocks: [
          { t: 'p', text: "He raised his own hand." },
          { t: 'p', text: "Ivy looked at him. She looked at the eleven people, and then at him again. “Wait. You’re the sibling? You’re on the tour?”" },
          { t: 'p', text: "“I’m the ride.”" },
          { t: 'p', text: "“He’s not the ride,” Nora said, to everybody. “I drove.”" },
          { t: 'p', text: "The parents laughed. A father in a Purdue fleece laughed hardest, which was brave of him. Nora did not look at Wes for the next hundred yards. He could feel that she was not looking at him, and he knew that she had liked it." }
        ] }
    ] },
    { t: 'p', text: "Somewhere along the route a dorm window was open on a high floor, in the cold, and Mumford & Sons was coming out of it, “Awake My Soul,” a banjo and a lot of men, loud enough to cross a quad. Ivy talked over it without noticing. Nora noticed. She looked up at the window, and then she looked down and to the left and stopped walking." },
    { t: 'p', text: "There was a bicycle locked to a railing by the steps, an old blue Schwinn with a basket, and somebody had tied a crimson scarf to the seat. It hung down to the spokes. It moved a little in the wind." },
    { t: 'p', text: "Nora lifted the Pentax, bent her knees an inch, and took it. One frame. She wound on with her thumb." },
    { t: 'p', text: "It was the first frame of the day. It was not the gates, or the clock, or the fountain. Wes knew better than to ask her why it was that one. He was pleased in a way he did not want to show her, so he looked at the bike instead." },
    { t: 'p', text: "They passed Wells Library on the way north, the long concrete cliff of it. Wes pointed up at the floor with the group rooms." },
    { t: 'p', text: "“That’s where we meet. Session eleven is Tuesday. Ruth Ann assigned me the dissent.”" },
    { t: 'p', text: "Nora looked up at the building and then at him. “You have homework with a guy named Lincoln about the Constitution.”" },
    { t: 'p', text: "“Federalist papers.”" },
    { t: 'p', text: "“That’s worse.”" },
    { t: 'p', text: "It was. He had not read the dissent yet. He had it on his desk under a ruler, where things went when he meant to read them." },
    { t: 'card', kind: 'location', text: "The Fine Arts Building" },
    { t: 'p', text: "The tour did not go into the Fine Arts Building. Ivy stopped across from it and said a sentence about the art museum and a sentence about the sculpture, and turned to walk backward toward the next thing." },
    { t: 'p', text: "Nora said, “Where’s the darkroom?”" },
    { t: 'p', text: "Ivy stopped. Nobody had asked her that before; it was all over her face. She thought about it, and pointed at a door. “Downstairs? I think it’s downstairs. Somebody in my hall’s in photo and she’s always down there.” She looked at the group, and at her clipboard, and at Nora. “We’re going to the IMU. You can catch up?”" },
    { t: 'p', text: "“We’ll catch up,” Wes said. They did not catch up. Nobody thought they would." },
    { t: 'p', text: "Downstairs, they smelled it before they found the door. It was sour and clean at once, vinegar and something under the vinegar, and Nora breathed in through her nose as if somebody had opened an oven at home. Her shoulders changed. She walked faster than he did for the first time all morning." },
    { t: 'p', text: "The door had a red light over it, unlit, and a sign about knocking. Nora knocked, two and then one, which was their family’s knock. She did not seem to know she had done it." },
    { t: 'p', text: "A woman opened the door with her hip. She was perhaps twenty-five, in a canvas apron with brown stains down the front and a pair of rubber tongs in one hand. Her sleeves were pushed to the elbows. She had the look of somebody who had been asked a great many questions that morning, most of them by people who wanted to know where the bathroom was." },
    { t: 'p', text: "She looked at the Pentax first. Then she looked at the girl." },
    { t: 'p', text: "Wes saw Nora see the order of it." },
    { t: 'p', text: "“Open lab’s till two,” the woman said. “Are you in a class?”" },
    { t: 'p', text: "“I’m a senior. In high school. I’m visiting.” Nora took a breath. She did not ask whether freshmen could use the room. “Are you keeping it? The wet darkroom. Or are you phasing it.”" },
    { t: 'p', text: "The woman did not answer right away." },
    { t: 'p', text: "“I read that some places are,” Nora said. “Going all digital. Selling the enlargers. I’m not going to pick a school and have it taken apart under me sophomore year.”" },
    { t: 'p', text: "The woman put the tongs down on a shelf by the door. She wiped her hands on the apron, slowly, both sides. It was a small thing. It was the thing a person does when she stops doing what she is doing." },
    { t: 'p', text: "“I’m Marguerite,” she said. “I run the open lab. I’m in the MFA, second year.” She leaned her shoulder on the doorframe and folded her arms, and answered the question as though a colleague had asked it." },
    { t: 'p', text: "“Here’s the honest version. Every couple of years somebody in an office looks at the chemistry budget and the ventilation and the square feet and asks what it’s for. And the answer has to be names. A full sign-up sheet. People down here on a Saturday. The faculty who still print fight for it, and they win, so far, because the sheet is full. That’s the fight. It’s bodies.”" },
    { t: 'p', text: "Nora nodded once." },
    { t: 'p', text: "“What it costs is people like me mixing developer at eight on a Saturday for kids who’d rather be on a laptop. And it costs money every year that somebody has to defend. I won’t tell you it’s safe. Nowhere is safe. I’ll tell you it’s fought for.” She tilted her head. “When you look at schools, don’t ask who’s famous. Ask who teaches second-level black and white, and go sit in on it. The ones worth studying with will make you print. If they let you scan everything, go somewhere else.”" },
    { t: 'p', text: "“Okay,” Nora said. It was her real one, quiet, with a period." },
    { t: 'p', text: "Marguerite looked at her a second longer. “What do you shoot?”" },
    { t: 'p', text: "“Hands, mostly. People’s hands, doing things.” Nora held up the Pentax a little, as evidence. “Tri-X. I push it sometimes. I print it too dark.”" },
    { t: 'p', text: "“How dark?”" },
    { t: 'p', text: "“A stop. On purpose.” She did not explain the on purpose, and Marguerite did not ask her to." },
    { t: 'p', text: "Marguerite did not say that was a good answer. She did something better, which was to look at the girl and not at the camera at all, for about as long as it took to read a sentence twice." },
    { t: 'p', text: "Then she pushed the door wide with her back. “Come look at the sink. You can get five people down that sink working a print each and nobody touches elbows. I’ve counted.”" },
    { t: 'set', fx: { flag: { s6NoraDarkroom: true } } },
    { t: 'p', text: "Nora went in without looking back. The door began to swing closed behind her on its arm, and Marguerite caught it with one hand and looked at Wes, politely, as at a man holding a coat." },
    { t: 'choice', id: 's6e12c1_door', style: 'action', prompt: "The darkroom door, held open, with the red light coming on inside. It’s her room.", options: [
      { tag: 'Stay out', text: "Stay in the hall. It’s her room.",
        fx: { flag: { s6Darkroom: 'hall' }, log: "Fri Nov 5, the Fine Arts Building. The TA took Nora into the darkroom. I stayed in the hall." },
        blocks: [
          { t: 'p', text: "He shook his head and lifted one hand an inch: go on. Marguerite nodded as though that were the correct answer to something, and let the door close." },
          { t: 'p', text: "He sat down on the floor of the corridor, with his back to the cinder block, under a glass case of student prints. Somebody’s grandmother in a kitchen. A parking garage at night. A dog asleep in a patch of sun, very sharp." },
          { t: 'p', text: "He could hear them through the door. Not the words, mostly. He could hear water running into a tray, and Marguerite’s voice, low, asking something. Then he could hear Nora." },
          { t: 'p', text: "She talked. She talked for a minute, and stopped, and Marguerite said a word, and Nora talked again, longer, going up at the end of things and then down, the way she used to tell a story from the back seat. He heard her laugh once, short. He heard her say “No, but—” and keep going." },
          { t: 'p', text: "He had not heard his sister talk at length to a stranger in two years, and he sat in the hallway for twenty minutes without moving his feet, so as not to be the thing that stopped it." },
          { t: 'if', cond: "(s['nora.trust'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'nora.trust': 1 } } } ] }
        ] },
      { tag: 'Go in', text: "Go in. Stand by the door with your hands in your pockets.",
        fx: { flag: { s6Darkroom: 'in' }, log: "Fri Nov 5, the Fine Arts Building. The TA took Nora into the darkroom. I went in and stood by the door." },
        blocks: [
          { t: 'p', text: "He went in. He stood just inside, by the door, with his hands in his pockets, and touched nothing." },
          { t: 'p', text: "The red light was on. Everything in the room turned the color of a brake light and lost its edges, and then, as his eyes came around, got them back. There was a row of enlargers along one wall like a line of tall birds. There was a drying rack with prints clipped on it. And there was the sink." },
          { t: 'p', text: "It ran half the length of the room, steel, waist-high, with trays down it in a line and water moving slowly through the last one. Two students were bent over trays at the far end, rocking them, not talking." },
          { t: 'p', text: "Marguerite walked Nora down the sink and back, pointing. Nora put her hand flat on the steel. She asked about the water temperature and the timer and the paper, and listened to the answers with her whole body, and asked the next question before the answer was done." },
          { t: 'p', text: "Somewhere around the third tray she forgot he was there. He watched it happen. He did not move, so that she would not remember." }
        ] },
      { tag: 'Ask', text: "“You want me in there or out here?”",
        fx: { flag: { s6Darkroom: 'ask' }, log: "Fri Nov 5, the Fine Arts Building. The TA took Nora into the darkroom. I asked her if she wanted me in there or out in the hall." },
        blocks: [
          { t: 'p', text: "“Nor,” he said. She turned in the doorway. “You want me in there or out here?”" },
          { t: 'p', text: "She thought about it. That was the gift; she thought about it, instead of saying whatever would cost her least." },
          { t: 'p', text: "“Out there,” she said." },
          { t: 'p', text: "The door started to close. A second later it stopped, with her hand on it. “Not far.”" },
          { t: 'p', text: "“I’ll be on the floor.”" },
          { t: 'p', text: "He sat down in the corridor under a case of student prints, where she could find him without looking, and the door shut, and the red light came on over it." },
          { t: 'if', cond: "(s['nora.trust'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'nora.trust': 1 } } } ] }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "11:40 AM" },
    { t: 'p', text: "She came out with her face wide open. She did not seem to know it was. She had a flyer for a visiting lecture folded in half in one hand, and on the back of it, in pencil, Marguerite had written a chart of developing times, and under the chart an email address, and under the address the word ***ten***, underlined." },
    { t: 'p', text: "“She said to send her ten frames,” Nora said. “Not my best ten. Ten in a row.”" },
    { t: 'p', text: "“What’s the difference?”" },
    { t: 'p', text: "Nora looked at him as if he had asked what the difference was between a lake and a picture of a lake. “Everything. *God.*”" },
    { t: 'p', text: "She put the flyer inside her jacket, on the left, flat, and zipped the pocket over it." },
    { t: 'p', text: "Outside, it was still bright and the wind had come up. She shot four more frames between the Fine Arts Building and the street, fast, without discussing any of them, and he walked half a step behind her and let her." },
    { t: 'p', text: "At noon by the Hamilton she stopped on the sidewalk and put the lens cap on." },
    { t: 'p', text: "“I’m hungry,” she said. “Is your girlfriend going to be weird?”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Are you?”" },
    { t: 'p', text: "He thought about it for half a block, which was an answer. She let it be one." }
  ],
  next: 'union_lunch'
});
