PART('end_hannah', {
  title: "You Eating?",
  location: "Briscoe Quad · the front steps, then the Center Desk",
  time: "Thu Aug 27, 2009 · 1:27 AM",
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "He hadn’t put the phone down. That was the thing he would remember later: that he was still holding it, thumb over the screen, half deciding to type something else and take it back, when it lit up in his hand and started to play the plain marimba, which meant not Nora. HANNAH REYES, MOBILE. The contact photo was from junior prom. He had never changed it. He had never been able to figure out what you were supposed to change it to." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: 'You eating? Not “did you eat.” Are you *eating*.', time: '1:27 AM' },
      { from: 'wes', text: 'Hi.' },
      { from: 'hannah', text: 'That’s not an answer. That’s a greeting.' }
    ] },
    { t: 'p', text: "She was sitting on a counter. He knew it the way he knew the sound of his own car starting. There was a hollowness behind her voice, a small room with hard surfaces, and every few seconds a soft dull *thock*, which was her heel kicking a cabinet door, because she had kicked every cabinet door she had ever sat above, including his mother’s, including the ones in the Reyes kitchen on Morse that still had the scuffs. Forest, then. Her floor’s kitchenette. One-thirty in the morning, a girl on a counter with her knees up." },
    { t: 'p', text: "And the hoodie. He could hear the hoodie. Carmel cross-country, gray, the cuffs gone ragged because she chewed them when she was thinking, a small wet woolly sound in the gaps between sentences that he would have known in any room in the world. She was chewing the left cuff. She always started with the left." },
    { t: 'if', cond: "has('sliceVow')", then: [
      { t: 'p', text: "“I’m holding a slice of pizza,” he said." },
      { t: 'p', text: "“Holding.”" },
      { t: 'p', text: "“It’s for someone.”" },
      { t: 'p', text: "“That’s so you,” Hannah said. “That is so *you*, oh my God. Eat something that isn’t for someone, Wes.”" }
    ], else: [
      { t: 'p', text: "“I had some pretzels,” he said." },
      { t: 'p', text: "“A pretzel is a crouton for people who’ve given up,” Hannah said. “Eat a real thing tomorrow. I’m going to ask.”" }
    ] },
    { t: 'p', text: "Then it went the way it went, the way it had gone for two years, fast, in a shorthand that left out every word two people didn’t need. She had locked herself out twice. Not once, twice, the second time in a towel, and the RA on her floor was a senior named Mallory who had looked at her like a lost-and-found box." },
    { t: 'if', cond: "chose('c02b_fb', 0)", then: [
      { t: 'p', text: "“I got a lanyard,” she said. “Somebody commented. Some genius.”" },
      { t: 'p', text: "“Sounds like a smart guy.”" },
      { t: 'p', text: "“It’s purple. It was the only one left at the bookstore. I look like I work at a zoo.”" }
    ], else: [
      { t: 'p', text: "“Mallory says I have to get a lanyard,” she said. “I said I’d rather die. She said those were basically the options.”" }
    ] },
    { t: 'p', text: "He told her about Isaiah, the photograph on the wall before a single shirt was unpacked, and Reggie in the doorway at the volume of a revival. “He shook my hand and said, ‘Wes, from Carmel. We prayed on you.’”" },
    { t: 'p', text: "“*On* you?”" },
    { t: 'p', text: "“On me.”" },
    { t: 'p', text: "“Like a casserole,” Hannah said, and they laughed at the same time, in the same place, on the same breath, which was a thing they had always done and which he had stopped noticing sometime around junior year, and noticed now, on a concrete step in the dark, like the click of something going back into its socket." },
    { t: 'p', text: "There was a pause after the laugh. Not a bad one. On her end, somewhere down a hall, a door opened and let out a slice of somebody’s music, a girl’s voice over a bright guitar, “Fearless,” the title track, faint and tinny and then cut off when the door swung shut. Of course. Of course somebody on her floor was playing Taylor Swift at one-thirty in the morning. She had run to that album every morning for a year. He had heard it through her earbuds in his passenger seat so many times he could identify it from the hiss." },
    { t: 'p', text: "“So,” she said. “The Zeta thing.”" },
    { t: 'p', text: "“The Zeta thing.”" },
    { t: 'p', text: "“Scale of one to ten.”" },
    { t: 'p', text: "She asked it exactly the way her mother asked it in the delivery ward, the way Hannah had been asking him things since she was sixteen, as if the answer were a number you could chart and follow over time. It was the only way she had ever asked him anything that mattered. He had always liked it. It meant he didn’t have to describe the feeling, only rate it." },
    { t: 'p', text: "“Pretty good,” he said." },
    { t: 'p', text: "“That’s the understatement voice.” The cuff, the heel, *thock.* “That’s a seven. ‘Pretty good’ is a seven. What was the seven?”" },
    { t: 'p', text: "He looked out at Fee Lane, at the dark bulk of the stadium beyond the lot, at nothing. He thought about a steel staircase and a girl with her shoes beside her and a laugh like a goose. He thought about the word *Good*, all by itself." },
    { t: 'p', text: "“What’s a ten look like,” he said, “on the chart? Like, is there a face? Is it the guy crying?”" },
    { t: 'p', text: "There was a silence on the line about one breath long, and in it he heard her decide. He heard her see exactly what he was doing, which was the thing he always did, the better question laid over the real one like a coat over a puddle; and he heard her let him. She let him. It was a kindness and it was also a door closing very softly, and both of them heard it close." },
    { t: 'p', text: "“The ten is the guy crying,” Hannah said. “The ten has tears coming out. Like a cartoon. The four is just a guy who’s like, *hmm.*”" },
    { t: 'p', text: "“I’m a four, then.”" },
    { t: 'p', text: "“Okay,” she said." },
    { t: 'p', text: "Flat. A complete sentence. Period at the end of it, no lift. It was his word. It was exactly his word, the one he said when he was done talking about something and wanted you to know it without a fight, and she said it in his voice, his exact weight on it, because two years will do that, will put a person’s words in your mouth like a retainer. He heard himself in her mouth and hated it, a little. He hated it the way you hate hearing your voice on an answering machine." },
    { t: 'p', text: "*Thock.* The cuff." },
    { t: 'p', text: "“Can I tell you something?” she said." },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "“I’m having a really good week.” She said it fast, the way you pull off a bandage. “Like a really good one. I ran this morning, up past Dunn Meadow, at six, and I didn’t think about anything for four miles. Like, nothing. My roommate’s from Fort Wayne and she has a George Foreman grill she’s not supposed to have and she made me a grilled cheese on it at midnight, and I just. I don’t know. I feel weird saying that. To you.”" },
    { t: 'p', text: "He could see the dock. He didn’t want to and he could. The boards under his bare feet still warm at nine at night, the pontoon knocking against its bumpers, her parents’ porch light up the hill. Her at the very end with her feet in Morse Reservoir, not looking at him. Him saying *okay.* That okay. It was in the call, the dock, the whole way through, like a third person on the line who never spoke. Neither of them said one word about it." },
    { t: 'p', text: "“Say it anyway,” he said." },
    { t: 'p', text: "She breathed out, long, the way she did at the end of a run, bent over with her hands on her knees. “Okay.” A different okay. Hers." },
    { t: 'p', text: "Then she pulled the cuff out of her mouth, he heard that too, and her voice changed, came forward, got gentler and more clinical at the same time, the way it did when she had found the person in the room who was not okay and was walking over to sit next to them." },
    { t: 'choice', id: 'c11_last', style: 'dialogue', prompt: "“Are you okay? Like, actually.”", options: [
      { tag: 'Truth (hers)', text: "“I’m tired.”",
        fx: { stat: { 'hannah.bond': 1 }, log: "Told Hannah he was tired." },
        blocks: [
          { t: 'p', text: "She laughed, surprised into it, a real one. “That’s mine. You can’t use mine.”" },
          { t: 'p', text: "It was. *I’m tired* was what Hannah Reyes said instead of *I’m fine*, because she would not say *I’m fine* when she wasn’t; it was one of the only rules she had ever made for herself and she had never once broken it. He had borrowed it without asking. She knew exactly what it meant when he said it, because she had invented what it meant." },
          { t: 'p', text: "“Go to bed, then,” she said, softly. “Tired people go to bed. That’s the whole treatment.”" }
        ] },
      { tag: 'Truth', text: "“I met somebody weird tonight.”",
        fx: { stat: { 'hannah.bond': 2 }, flag: { toldHannahEarly: true }, log: "Told Hannah he met somebody." },
        blocks: [
          { t: 'p', text: "The pause was the length of a dock. He could have walked to the end of it and back." },
          { t: 'p', text: "“Good weird?” she said." },
          { t: 'p', text: "“I haven’t decided.”" },
          { t: 'p', text: "He heard whose phrase that was a second after it was out of his mouth. It wasn’t his. It wasn’t anything he had ever said in his life. He sat on the step with it and didn’t know where to put it." },
          { t: 'p', text: "“Okay,” Hannah said, and he could hear that she was smiling, and that it cost her something, and that she was going to pay it. “Well. Decide. And then tell me. I want the whole chart.”" }
        ] },
      { tag: 'Deflect', text: "“Yeah.”",
        fx: { stat: { 'hannah.bond': -1 }, log: "Told Hannah he was fine." },
        blocks: [
          { t: 'p', text: "“Okay,” Hannah said." },
          { t: 'p', text: "His okay. The flat one, the closing one. She handed it back to him across a mile of dark campus like a sweatshirt he had left in her car, folded, and didn’t say anything else, and he sat there holding it." }
        ] }
    ] },
    { t: 'p', text: "“Text me when you’re in your room,” she said. “Not in a weird way.”" },
    { t: 'p', text: "“You said that already.”" },
    { t: 'p', text: "“I’m going to keep saying it.” *Thock.* “Night, Wes.”" },
    { t: 'p', text: "The call ended. The screen showed 22:04 and then went back to their thread, the last bubble still his. *you eating?* He looked at it for a while. Then he got up and went inside." },
    { t: 'card', kind: 'time', text: "1:50 AM" },
    { t: 'p', text: "The desk lamp was still on. In the office behind the counter, with the door propped open, a sophomore in a Halo 3 shirt was playing Madden on the staff TV with his whole face, an Xbox 360 on the floor at his feet trailing cords. He did not look up." },
    { t: 'p', text: "Dani Castellano was sitting on top of the counter, which was surely against some policy, with her feet on her stool and her ice cup in her lap. She had been off for twenty minutes. She did not look like a person who was off." },
    { t: 'p', text: "“Ninety minutes late,” she announced, jerking her thumb at the office. “He shows up at one-thirty with *that* under his arm like it’s a newborn. I been training him. He’s untrainable. He’s like a cat.”" },
    { t: 'if', cond: "has('sliceVow')", then: [
      { t: 'p', text: "He held up the plate. She took the slice off it without a word and ate it cold in four bites, looking at him over it, and wiped her fingers on the plate and handed the plate back to him, as if it were his to dispose of, which he supposed it was." }
    ] },
    { t: 'p', text: "“You were out there twenty-two minutes,” she said. “On the phone.” She bit a piece of ice in half. “I’m not jealous. I’m *observant*. Different muscle.”" },
    { t: 'p', text: "He thought about saying *my mom.* It would have been easy. She would have believed it, or pretended to. It came right up to the front of his mouth and he didn’t say it." },
    { t: 'p', text: "“My ex,” he said. “From home. She’s at Forest.”" },
    { t: 'p', text: "Dani looked at him for a while. It was the same look as the dock that morning: the angle, the four inches, the part that caught. She was weighing it, not the ex, he could tell, but the fact that he had said so, the little plain weight of it. Her face did something complicated and then decided on something simple." },
    { t: 'p', text: "She slid down off the counter. She came around the end of it. Then she took a fistful of the front of his shirt, walked him three steps backward to the elevator that had died around ten, with an OUT OF ORDER sign taped to it in her own hard capitals, went up on her toes and kissed him." },
    { t: 'p', text: "Once. Quick and hard, her mouth cold from the ice and tasting like peppermint, her fist still tight in his shirt, the elevator’s steel door at his back like a held breath. It lasted about as long as it takes to say a name. It went through him like he’d touched a fence. Every part of him that had been sitting still on a concrete step for twenty-two minutes woke up at once and wanted to know what it had missed." },
    { t: 'p', text: "She let go. She smoothed his shirt flat with one hand, twice, like a mother before church." },
    { t: 'p', text: "“Tomorrow,” Dani said. “My lead.”" },
    { t: 'p', text: "Then she picked up her ice, said “Night, Xbox,” to the office, which did not answer, and pushed out through the side door to the stairs, and he stood in front of a broken elevator for a long time with his hand where her fist had been." }
  ],
  next: 'room_night'
});
