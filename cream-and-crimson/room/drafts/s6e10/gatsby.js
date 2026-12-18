// S6E10 gatsby — "Gatsby" — TIER-1 (sc 13; Group B; target ~1,800). DECISIONS S6E10-2, -4, -B5.
// Sat Oct 30, 2010, 8:45 – 10:10 PM. Lambda Nu, the front rooms. "Like a G6" (named, no lyric). The door: Lincoln "a statistician" (n = 1),
// Owen a Chilean miner, Naveen the Fifth Paper SUSPENDED, Sully 260, Wes the Old Spice Guy by vote (s6Costume: towel | jeans | horse).
// 9:00 Piper at the front door (the DOUG jacket over last night's flag; she has until eleven). 9:15 Reid and Caroline: Gatsby and Daisy
// (Reid's choice; he has not finished the book). Reid meets Piper (their first real conversation) and pushes the dinner ONCE, no date; it is
// the first Piper has heard of it. Piper and Caroline: three civil sentences ("I was one of the twelve."). c8 to Daisy in front of Reid.
// Ten o'clock: the Hamilton; Piper holds his cup ("Frank."); Caroline, exterior, straightens what was straight.
// m7 s6e10m7_dinner (soon | her) -> s6e10Dinner. c8 s6e10c8_daisy (book | host | plain) -> s6DaisyLine.
// Fixed: s6ReidMetPiper; s6DinnerPushed; caroline.jealous +1 (< 40).
// CAROLINE'S COSTUME (hand-off to the_library and stinger): an ivory drop-waist dress with a beaded hem, T-strap shoes, pale stockings,
//   the beaded headband, Nonny's pearls worn long.
// KNOWLEDGE: Reid knows Piper as "the fountain girl" and by Facebook; "old sport" is new and his only; Caroline reveals that she listens to
//   the show and nothing else; s6DinnerForward = love (REAL save): Reid has "we'd love to" in writing.
// NEVER: a date for the dinner; a FRIENDS joke (Teo's elbow, once, wordless); Reid suspicious; Caroline unkind to Piper or performing
//   warmth; the cup pass (not_done); how Gatsby ends, aloud; a contraction or any interior for Caroline.
PART('gatsby', {
  title: "Gatsby",
  location: "Lambda Nu · the front rooms",
  time: 'Sat Oct 30, 2010 · 8:45 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "“Like a G6” was coming up through the floor from the basement speakers. It had been the number one song in the country for about a week, and Dell had taken that as an instruction." },
    { t: 'p', text: "Lincoln had the door, with the list. He had come as a statistician. He was wearing his own clothes, down to the pen, and a paper name tag that said *HELLO MY NAME IS* and under it, in marker, *n = 1.* He explained it to nobody, and when asked he said the sample spoke for itself. Owen stood beside him in a hard hat with a lamp on it and a pair of dark glasses. He was a Chilean miner. They had come up out of the ground two and a half weeks ago, all thirty-three of them, and Owen had watched every hour of it on the TV room floor. He would not take the glasses off, because the miners had not been allowed to." },
    { t: 'p', text: "Naveen came through the hall sideways with a poster board hung from his neck on a string. It said *THE FIFTH PAPER* and, under that, *SUSPENDED.* He had to turn to get through doors. Sully had a page off a desk calendar pinned to his shirt, and the page said 260, and that was the costume." },
    { t: 'if', cond: "f.s6Costume === 'jeans'", then: [
      { t: 'p', text: "Wes was the Old Spice Guy, by a vote of the chapter with one no. He had a white bath towel knotted over his jeans and a bottle of body wash in his hand, and no shirt, and that was as far as he had agreed to go. He would not do the voice. Juice had done it for him twice already, from behind, and been told to stop." }
    ], else: [
      { t: 'if', cond: "f.s6Costume === 'horse'", then: [
        { t: 'p', text: "Wes was the Old Spice Guy, by a vote of the chapter with one no. He had a white bath towel around his waist and a bottle of body wash in his hand, and no shirt. He also had Teo’s kitchen broom, which was the horse. He had been made to ride it in from the kitchen at eight o’clock, once. Since then he had been carrying it like a man who had been handed somebody’s umbrella." }
      ], else: [
        { t: 'p', text: "Wes was the Old Spice Guy, by a vote of the chapter with one no. He had a white bath towel around his waist and a bottle of body wash in his hand, and no shirt, and since eight o’clock he had been doing the voice on demand. The house had voted for a voice. He did it low and level, looking just past whoever had asked, and he did not smile while he did it. That turned out to be the whole joke." }
      ] }
    ] },
    { t: 'card', kind: 'time', text: "9:00 PM" },
    { t: 'p', text: "She came through the front door at nine exactly, by the clock in the hall. She had the red jacket on, with *DOUG* across the back, over last night’s checkered dress. The dowel was gone. She wiped her feet." },
    { t: 'p', text: "“Two-day event,” Piper said to Lincoln, who was looking at the dress. “Qualifying was yesterday.” Lincoln wrote something on the list. She came on down the hall with her hands in the jacket pockets and stopped in front of Wes. She read him from the top down, and it took her some time. “I’ve got till eleven. Then it’s me and Milo and the request line till the sun’s up.” She finished reading. “Mine was about us. Yours is about a body wash.”" },
    { t: 'p', text: "“It was a vote.”" },
    { t: 'p', text: "“I’d have voted for it.” She took the bottle out of his hand, smelled the cap, and gave it back. “You smell like a guy’s first apartment. Where do I put my coat? Kidding. It doesn’t come off. Doug works doors.”" },
    { t: 'p', text: "Teo met her at the dining room door with a cup already poured." },
    { t: 'p', text: "“Sprite,” he said. “You’re driving a radio station.”" },
    { t: 'p', text: "“Teo. Did he give you my message? About the meetings?”" },
    { t: 'p', text: "“He did.” Teo did not smile. “We met about it.”" },
    { t: 'p', text: "She laughed and took the cup. Sully lifted his chin at her from the couch, where he was sitting carefully so as not to crease the calendar page. She read the page from across the room and gave him a slow thumbs-up, like a man on a flag stand, and he gave it back. Dell asked whether the dress was the same dress. She said it was, and that a flag did not change for the second day, and Dell wrote that down as an eight. The house had stopped making a meeting of her. She had a place by the mantel inside of five minutes, with her elbow on it, as if it had been put up for her." },
    { t: 'card', kind: 'time', text: "9:15 PM" },
    { t: 'p', text: "Reid came in loudly, and so the house knew at once that he was there." },
    { t: 'p', text: "He was in a white suit with a pink tie and a straw boater, and he had his arms wide before he was through the door. Caroline was half a step behind his shoulder. She wore an ivory dress with a dropped waist and a beaded hem that stopped at the knee, and pale stockings, and shoes with a strap across the instep. There was a beaded band across her forehead with her hair pinned under it. Her grandmother’s pearls were looped once and let hang long, to the waist, and he had never seen her wear them that way. She wore all of it very exactly, like a uniform she had been issued and had signed for." },
    { t: 'p', text: "“*Old sport!*” Reid said, to the hall, and to Lincoln, and to a freshman holding a cup. “Gatsby. And Daisy. My idea. I’m on page ninety, nobody tell me anything.” He saw the towel and stopped with his whole body. “Brother K. *No.* Look at you. Care, look at him.”" },
    { t: 'p', text: "“I have seen the advertisement,” Caroline said. “Kincaid.” Her eyes went down to the towel once and came back up. Her face showed nothing." },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "Juice had come up on Wes’s left with his mouth already open. He had his two fingers halfway into the air. Teo, going by with a tray of cups, put an elbow into his ribs, once, without turning his head or slowing down. Juice shut his mouth and looked at his fingers and put them in his pocket." },
    { t: 'p', text: "Then Reid saw the jacket." },
    { t: 'p', text: "“*The voice,*” he said. He pointed at Piper with his whole arm. “Piper Stroud. I had you on in the *car!* Wednesday. I’m driving back from the Kroger and you’re telling some guy he can’t have his song. I sat in the lot till the break. I had ice cream in the back.” He took her hand in both of his. “Reid. I’m the one who likes your pictures too fast.”" },
    { t: 'p', text: "“Seven minutes,” Piper said. “You’re my record.”" },
    { t: 'p', text: "“I’ll get it down to five. This guy.” He had Wes by the back of the neck now, fondly. “This guy doesn’t tell anybody anything. I found out about you on *Facebook.* I’ve known him over a year. You must be something, because he’s been walking around all week like a guy who won a raffle.”" },
    { t: 'p', text: "“He did,” Piper said easily. “I’m a great prize. I come with a jacket.”" },
    { t: 'p', text: "She liked him. Wes watched it happen, and it took four seconds. Reid was loud and glad, and he meant every word he said. She had grown up around men who meant four words a day, and she knew what it was when she heard it. He had known she would like him. He had not thought about how much he would mind." },
    { t: 'set', fx: { flag: { s6ReidMetPiper: true } } },
    { t: 'p', text: "“Okay,” Reid said. He got one arm around Wes’s shoulders and the other around Piper’s, and bent them both in. “Dinner. The four of us. I’m serious. Care’s got the calendar.” He shook Wes a little. “You said you’d love to. I have it in *writing.*”" },
    { t: 'choice', id: 's6e10m7_dinner', style: 'dialogue', prompt: "*“Dinner. The four of us. I’m serious.”* Piper is under his other arm, hearing it for the first time.", options: [
      { tag: 'Stall', text: "“Soon.”",
        fx: { flag: { s6e10Dinner: 'soon' }, log: "Sat Oct 30, the Halloween party. Reid pushed the dinner in front of Piper. I said soon." },
        blocks: [
          { t: 'p', text: "“Soon,” Wes said." },
          { t: 'p', text: "“*Soon.* He says soon. That’s a yes in Kincaid. I speak it.” Reid turned his head. “Care?”" }
        ] },
      { tag: 'Deflect', text: "“Ask the one with the calendar.”",
        fx: { flag: { s6e10Dinner: 'her' }, log: "Sat Oct 30, the Halloween party. Reid pushed the dinner in front of Piper. I told him to ask the one with the calendar." },
        blocks: [
          { t: 'p', text: "“Ask the one with the calendar,” Wes said." },
          { t: 'p', text: "“I *do.* I ask her every day. It’s like asking the Fed.” Reid turned his head. “Care?”" }
        ] }
    ] },
    { t: 'p', text: "“I have the calendar,” Caroline said. “I have not opened it.”" },
    { t: 'p', text: "“She’ll open it. She opens it for the dentist.” Reid looked down at Piper, under his arm. “You in?”" },
    { t: 'p', text: "“I eat,” Piper said." },
    { t: 'p', text: "It was easy, and it committed her to nothing. Reid laughed and let them both go. She had not known there was a dinner until now. Wes saw her set that down somewhere without a mark on it. Then Reid was off across the room to tell Sully that two-sixty was a number a man could be proud of." },
    { t: 'set', fx: { flag: { s6DinnerPushed: true } } },
    { t: 'p', text: "That left the three of them, and the towel." },
    { t: 'p', text: "“You were very good on Wednesday,” Caroline said to Piper. She said it as she would have said it to a colleague, and she did not smile to help it along. “The gentleman from Ellettsville is persistent.”" },
    { t: 'p', text: "Piper’s head came up a quarter of an inch. She had caught it. “You’re one of the seventeen.”" },
    { t: 'p', text: "“I was one of the twelve.”" },
    { t: 'p', text: "Piper laughed. It was a real one, short, and it surprised her on the way out. Caroline inclined her head, about as far as the headband allowed. Neither of them said anything else. Both of them had learned something, and both of them were good at this, and he stood between them holding a bottle of body wash." },
    { t: 'p', text: "Reid was back, with a cup for Caroline and one for himself. “What’d I miss? Did he do the voice?”" },
    { t: 'choice', id: 's6e10c8_daisy', style: 'dialogue', prompt: "Gatsby has his arm around Daisy. Your girlfriend is at your elbow. Say one thing to Daisy.", options: [
      { tag: 'The book', text: "“Daisy. Whose idea was it?”",
        fx: { flag: { s6DaisyLine: 'book' }, log: "Sat Oct 30. Reid and Caroline came as Gatsby and Daisy. I asked Daisy whose idea it was." },
        blocks: [
          { t: 'p', text: "“Daisy,” Wes said. “Whose idea was it?”" },
          { t: 'p', text: "“*Mine!*” Reid said. “Redford, old sport. My mom has the movie.”" },
          { t: 'p', text: "“He has not finished it,” Caroline said." },
          { t: 'p', text: "“Don’t tell me how it ends.”" },
          { t: 'p', text: "“I would not dream of it.” She took a sip from the cup he had brought her. Over the rim her eyes rested on Wes for the length of the sip and no longer." }
        ] },
      { tag: 'Play along', text: "“Old sport. Mrs. Buchanan.”",
        fx: { flag: { s6DaisyLine: 'host' }, log: "Sat Oct 30. Reid and Caroline came as Gatsby and Daisy. I called them old sport and Mrs. Buchanan." },
        blocks: [
          { t: 'p', text: "“Old sport,” Wes said to Reid. Then, to her, “Mrs. Buchanan.”" },
          { t: 'p', text: "“*See?* He’s read it. Brother K’s read it.” Reid squeezed her shoulder. “Buchanan’s the husband, though. I’m not the husband. I’m the guy with the house.”" },
          { t: 'p', text: "Caroline did not correct either of them. She looked at Wes over the cup Reid had brought her, levelly, for about a second. She had been addressed by her married name and she let it stand. Then she drank." }
        ] },
      { tag: 'Plain', text: "“You look nice, Whitlock.”",
        fx: { flag: { s6DaisyLine: 'plain' }, log: "Sat Oct 30. Reid and Caroline came as Gatsby and Daisy. I told her she looked nice." },
        blocks: [
          { t: 'p', text: "“You look nice, Whitlock,” Wes said." },
          { t: 'p', text: "“I look like 1922. Thank you.”" },
          { t: 'p', text: "“She looks *incredible,*” Reid said. “I picked the headband. Tell him I picked the headband.”" },
          { t: 'p', text: "“He picked the headband,” Caroline said. She put one hand up and touched it at the temple." }
        ] }
    ] },
    { t: 'p', text: "Reid had chosen the couple, and he did not know which man he had come as." },
    { t: 'card', kind: 'time', text: "10:00 PM" },
    { t: 'p', text: "The clock in the hall said ten. He did not hear it. He never needed to." },
    { t: 'p', text: "He did it where he was, as he did it anywhere. He had done it on a job site and in a stadium and once in a dentist’s chair. He turned his left wrist up. He needed both hands, and one of them had a red cup in it." },
    { t: 'p', text: "Piper took the cup. She did not say anything and she did not look at him. She was in the middle of telling Owen that his lamp was on backward, and she went on telling him. She just had the cup now. Wes wound the Hamilton twenty turns, with his thumb and finger, and counted them." },
    { t: 'p', text: "“Frank,” Piper said to the watch, when he had finished, and gave him his cup back." },
    { t: 'p', text: "Across the room Caroline was standing beside Reid with her own cup held in front of her in both hands. She had seen it. She had seen a girl hold his drink, without being asked, while he wound his grandfather’s watch. She put one finger under the beaded band at her temple and straightened it. It had been straight." },
    { t: 'if', cond: "(s['caroline.jealous'] || 0) < 40", then: [ { t: 'set', fx: { stat: { 'caroline.jealous': 1 } } } ] },
    { t: 'p', text: "Reid came by once more before the hour was out, with the boater on the back of his head. He put a hand on Wes’s bare shoulder." },
    { t: 'p', text: "“And ignore the Taus, Brother K,” he said cheerfully. “They’re the Taus.” He did not ask anything. He had heard a joke with his friends’ names in it, and it had not occurred to him that there was anything to ask. He lifted his cup to Piper, and called a sophomore old sport, and went to see about the music." }
  ],
  next: 'not_done'
});
