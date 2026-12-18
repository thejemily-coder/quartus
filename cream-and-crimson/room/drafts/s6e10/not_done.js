// S6E10 not_done — "We're Not Done" — TIER-1 (sc 14; Group B; target ~2,200). DECISIONS S6E10-2, -3, -B1; KASIA'S THIRD TALK WITH WES;
// KASIA AND WES: THE START OF A FRIENDSHIP.
// Sat Oct 30, 2010, 10:10 – 11:05 PM. Lambda Nu: the front room; the back hall by the coats; the porch; a cutaway to the WIUX booth.
// 10:12 THE ONE THING: Caroline, mid-sentence, holds her cup out sideways without turning; Wes, passing with a bag of ice, takes it, drinks,
//   puts it back in her hand; neither looks. Piper, eight feet off with Sully, sees all of it. WES DOES NOT KNOW SHE SAW (narration steps
//   outside him for it, once). Caroline (exterior) knows a second late and carries the cup in her other hand afterward.
// 10:25 KASIA'S THIRD TALK: every beat through "Go away now." and the tipped cup; never warm; no line from Sep 23 or Oct 11 reused; she
//   does not say "Walk." (spent). s6KasiaBusy = help (REAL save): one clause, hers. He does not answer her second question.
// 10:50 the porch: Dani and Piper pass ("Speedway." / "Desk."); "Stay at your own house's party, Lambda. I had you last night." c9; she
//   kisses him under the porch light and goes, and says nothing about the cup.
// 11:05 CUTAWAY, the booth, VERBATIM: "Pit crew's at his own house tonight. That's allowed." / "And Kincaid's running" and no next word.
// c9 s6e10c9_pitcrew (walk | radio | okay) -> s6PitCrewReply. Every option is TRUE (on *radio* he does turn it on, upstairs).
// Fixed: s6PiperSawIt; s6KasiaWhyDate; s6BoothCutawayTwo; kasia.guard +1 (< 30). Reads s6Costume for one clause.
// NEVER: Piper raising it tonight; Wes noticing that she saw; Kasia warm or lecturing; Kasia telling Caroline; Caroline or Reid in
//   earshot of the back hall; "For now." (spent); a contraction or interior for Caroline.
PART('not_done', {
  title: "We’re Not Done",
  location: "Lambda Nu · the front room",
  time: 'Sat Oct 30, 2010 · 10:10 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "At ten past ten the ice ran out in the front room. Teo put a ten-pound bag into Wes’s arms at the kitchen door and pointed, and Wes carried it." },
    { t: 'p', text: "The way to the cooler went behind the couch. Caroline was standing at the end of it with Reid and two Zetas, with her back to the room. She was telling them about the Rally. She had filed a brief on it that afternoon and she was not done being right about it." },
    { t: 'p', text: "“—which is the difficulty with a crowd that has come out in order to be reasonable,” she was saying. “It has nowhere to go afterward. A march ends at a building. This one ended at—”" },
    { t: 'p', text: "She did not turn her head. Her right hand came out to the side, level, with her cup in it." },
    { t: 'p', text: "He was passing behind her with the bag on his left hip. He took the cup with his free hand. He drank from it, and it was the punch, and it was mostly ice. He put the cup back into her hand. Her fingers closed on it." },
    { t: 'p', text: "“—three o’clock,” Caroline said, “and then everyone went home pleased.”" },
    { t: 'p', text: "The Zetas laughed. Reid said that was his girl. Wes went on to the cooler and broke the bag against his knee. He had not looked at her and she had not looked at him. It had taken about two seconds. Reid had seen nothing, because nothing had happened that anybody could have pointed to." },
    { t: 'p', text: "He did not think about it. He never had. He could not have said how many times they had done it since the first one." },
    { t: 'p', text: "He did not see the rest, and nobody told him." },
    { t: 'p', text: "Piper was eight feet away with her elbow on the mantel, beside Sully. She had been watching him carry the ice, because she liked to watch him carry things. She saw the hand come out. She saw him take the cup and drink and give it back. She saw that neither head turned. Her face did not change. She had the look of a person who has been given a lap time and has written it down." },
    { t: 'p', text: "Caroline finished her sentence. A second later her eyes went across the room to the mantel, and found the red jacket, and came back. She answered something Reid had asked. Then she moved the cup from her right hand to her left, and she carried it in the left for the rest of the night." },
    { t: 'set', fx: { flag: { s6PiperSawIt: true } } },
    { t: 'p', text: "Piper turned to Sully. “What day are you on?”" },
    { t: 'p', text: "Sully looked down at his own shirt. “It’s pinned to me.”" },
    { t: 'p', text: "“I know it is. Say it anyway. I want to hear a number out loud.”" },
    { t: 'p', text: "“Two hundred and sixty.”" },
    { t: 'p', text: "“That’s a good one,” Piper said. “That’s a number somebody did on purpose.” She pushed off the mantel." },
    { t: 'p', text: "Ten minutes later she had Lincoln and Owen at the dining room table with four red cups turned over. She was teaching them a four-tire stop. Owen was the car. Lincoln had been made the jack man, over his objection that he lacked the upper body. “Off, off, off, *on,*” Piper said, slapping the cups. “No. You went on before he was off. That’s a wheel in the grandstand. Again.” She had her phone out to time them. She looked like a girl having a very good night, and Wes, who was watching from the hall, believed it." },
    { t: 'p', text: "Somebody stopped at his elbow." },
    { t: 'card', kind: 'time', text: "10:25 PM · the back hall" },
    { t: 'p', text: "Kasia was in black jeans and boots and a white T-shirt. There was a blot on the front of the shirt, in black ink, the size of a dinner plate. She had printed it herself. It was the same on both sides, as those are. The ring was in." },
    { t: 'p', text: "“I’m a Rorschach,” she said, before he could ask. “Tell me what you see and I’ll tell you what’s wrong with you.”" },
    { t: 'p', text: "He did not tell her what he saw. She had not expected him to. She did not say the word she had used on him earlier in the month, outside Ballantine. She pointed two fingers down the back hall, toward the coats, and went, and he followed her." },
    { t: 'p', text: "The back hall was where the house hung everything. There were forty coats on a row of pegs, and more on the floor, and the door to the kitchen porch at the end, with the cold coming under it. The music came through the wall as a thud. From where she stopped he could see the dining room table through the doorway, and Piper’s white head over it." },
    { t: 'p', text: "Kasia leaned on the coats with her arms folded under the blot. She looked him over. He was holding a red cup and wearing a towel." },
    { t: 'p', text: "“This one is for me,” she said. “Not Caroline. I’m just trying to understand you, since you’re apparently going to keep being around.” She took her time with the next part. She had clearly had it for a while. “You told me at the tailgate it didn’t help. Fine. So that’s one kind of thing. Why would you *start* dating someone while you and Caroline are doing…” Her hand turned over once in the air. “What you do.”" },
    { t: 'p', text: "It was a fair question, and she had not dressed it as anything else. She was the only person in the house tonight who was not being nice to him. He found that he wanted to answer her correctly." },
    { t: 'p', text: "“I want to be with Caroline,” Wes said. “I’ve got no idea when that happens. Or if it does. Nobody’s told me a date.” He kept his voice under the music. “And I can’t just stand around and watch her with Reid. I tried that. I did it for a year. I’m not good when I do that.”" },
    { t: 'p', text: "Kasia said nothing. Her eyes did not leave his face." },
    { t: 'p', text: "“And I like Piper. I’m not saying that so it sounds better. I do. She’s great.” Through the doorway Piper slapped a cup and said *again.* “And she knows I’m in love with someone else. I told her before anything started. I didn’t want what happened with Dani and Kelsey to happen again.”" },
    { t: 'p', text: "“Does she know what you two are doing about that love?”" },
    { t: 'p', text: "He did not say anything." },
    { t: 'p', text: "He had answers to a good many questions that week. He had given most of them out loud, in order, to faces. He did not have one for this, and he was not going to make one up for her. He stood there in a towel with forty coats around him and let her watch him not have it." },
    { t: 'p', text: "Kasia’s whole face went. It pulled up on one side and shut, like the face of a person who has bitten down on foil. She put her head back against somebody’s parka and looked at the ceiling of the hall." },
    { t: 'p', text: "“Jesus *Christ,* Kincaid.”" },
    { t: 'set', fx: { flag: { s6KasiaWhyDate: true } } },
    { t: 'p', text: "She stayed like that for a moment. The wall thudded. When she brought her head down again she had put the face away, and what was left was tired, and was not unkind, and was not kind." },
    { t: 'p', text: "“You make it very hard to root for you,” Kasia said." },
    { t: 'p', text: "He laughed. He had not meant to. It was a small one, mostly breath. “So you are rooting for me.”" },
    { t: 'p', text: "Her eyes narrowed. “Don’t get cute with me. I’m on Caroline’s side. Not yours.”" },
    { t: 'p', text: "“I’m on her side too.”" },
    { t: 'p', text: "She did not answer that at once. She looked at him for a while, at his face and at the cup and at his face again. He had seen her look at a print that way, before she decided whether it went on the wall or in the drawer." },
    { t: 'p', text: "“I would very much like to believe that,” Kasia said." },
    { t: 'p', text: "“Then believe it.”" },
    { t: 'p', text: "She did not say whether she would. She unfolded her arms and pushed herself off the coats. Then she tipped her head at the doorway. In the dining room Owen was holding a red cup over his head with both hands, and Piper was reading him his time off her phone, and Lincoln was disputing it." },
    { t: 'p', text: "“Your girlfriend needs you.”" },
    { t: 'p', text: "He looked. Piper had never needed anybody less. “She does not.”" },
    { t: 'p', text: "“The problem in that sentence,” Kasia said, “was supposed to be *your girlfriend.*”" },
    { t: 'p', text: "“Yeah. I got that from the context.”" },
    { t: 'p', text: "“We’re not done.”" },
    { t: 'p', text: "“I didn’t think we were.”" },
    { t: 'p', text: "“Go away now.”" },
    { t: 'p', text: "He tipped the red cup toward her, an inch, and went. She did not tip anything back. When he looked around from the doorway she was going through the pockets of a black coat for her gloves, and she had already stopped thinking about him, or she was doing a good job of looking as if she had." },
    { t: 'if', cond: "(s['kasia.guard'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'kasia.guard': 1 } } } ] },
    { t: 'p', text: "It was the first conversation he had had in that house all week in which nobody defended him. He had liked it better than the others." },
    { t: 'card', kind: 'time', text: "10:50 PM · the porch" },
    { t: 'p', text: "Piper came out onto the porch ahead of him with her keys in her hand. It had got cold. The wind had dropped on Thursday and left the cold behind it." },
    { t: 'if', cond: "f.s6Costume === 'jeans'", then: [
      { t: 'p', text: "He stood on the boards in his jeans and a bath towel and no shirt, and felt the whole of October on his back." }
    ], else: [
      { t: 'p', text: "He stood on the boards in a bath towel and nothing else to speak of, and felt the whole of October at once." }
    ] },
    { t: 'p', text: "Dani was coming up the walk. She was a dead prom queen. She had on a torn satin dress the color of a bruise and a sash, and gray under her eyes, and behind her were two Briscoe RAs who had died of something worse. She and Piper met on the second step." },
    { t: 'p', text: "“Speedway,” Dani said." },
    { t: 'p', text: "“Desk.” Piper looked the dress over from the hem up. “I like your corpse.”" },
    { t: 'p', text: "“Took me an hour. I had help, they’re both pre-med.” Dani’s eyes went past her to Wes on the porch, and to the towel. She raised one eyebrow at him and saved the rest for later. She took her court inside." },
    { t: 'p', text: "Piper stood on the top step and zipped the red jacket. She zipped it all the way to her chin. She never did that. She wore that jacket open in January." },
    { t: 'p', text: "“Stay at your own house’s party, Lambda,” she said. “I had you last night.”" },
    { t: 'choice', id: 's6e10c9_pitcrew', style: 'dialogue', prompt: "*“Stay at your own house’s party, Lambda. I had you last night.”*", options: [
      { tag: 'Walk her', text: "“I’m walking you to the curb. That’s still my house’s party.”",
        fx: { flag: { s6PitCrewReply: 'walk' }, log: "Sat Oct 30. Piper left for her overnight and told me to stay at my own house's party. I walked her to the curb." },
        blocks: [
          { t: 'p', text: "“I’m walking you to the curb,” Wes said. “That’s still my house’s party.”" },
          { t: 'p', text: "“In a towel.”" },
          { t: 'p', text: "“It’s my curb.”" },
          { t: 'p', text: "“Then hold on. I’m doing this part up here, where there’s a light.” She came back up one step." }
        ] },
      { tag: 'The radio', text: "“I’ll have it on. Seventeen listeners.”",
        fx: { flag: { s6PitCrewReply: 'radio' }, log: "Sat Oct 30. Piper left for her overnight and told me to stay at my own house's party. I told her I'd have the show on." },
        blocks: [
          { t: 'p', text: "“I’ll have it on,” Wes said. “Seventeen listeners.”" },
          { t: 'p', text: "“Eighteen, if you’re counting yourself. Don’t call the line. Milo cries.” She came back up one step." }
        ] },
      { tag: 'Let her go', text: "“Okay. Go be good at it.”",
        fx: { flag: { s6PitCrewReply: 'okay' }, log: "Sat Oct 30. Piper left for her overnight and told me to stay at my own house's party. I told her to go be good at it." },
        blocks: [
          { t: 'p', text: "“Okay,” Wes said. “Go be good at it.”" },
          { t: 'p', text: "“I’m going to be *so* good at it. I’m going to be good at it till six.” She came back up one step." }
        ] }
    ] },
    { t: 'p', text: "She kissed him. It was under the porch light, with the front window behind him and whoever was standing at it. She did it squarely and took her time, with one cold hand flat on his bare chest. Then she took the hand away and looked at him from very close. She had the look she got before she said a thing. He waited for it." },
    { t: 'if', cond: "f.s6PitCrewReply === 'walk'", then: [
      { t: 'p', text: "“Okay,” Piper said. “Curb.”" },
      { t: 'p', text: "He went down the walk beside her in his bare feet, on concrete that had been in the shade all day. She did not slow down for him. At the hatchback she looked at him over the roof. “Now go in. You’re a health code violation.”" }
    ], else: [
      { t: 'p', text: "“Go in,” Piper said. “You’re a health code violation.”" }
    ] },
    { t: 'p', text: "That was all she said. She got into the hatchback and it started on the second try. She did not wave from the window. She lifted two fingers off the wheel at the corner, and the taillights went south on Jordan. She had said nothing about a cup. She took that with her." },
    { t: 'if', cond: "f.s6PitCrewReply === 'radio'", then: [
      { t: 'p', text: "He went in and up both flights to the third floor, in the towel, and turned on the clock radio on his desk. He tuned it and set it low. Milo was reading the weather. Then he went back down to the party, and the radio played in the empty room, as he had said it would." }
    ] },
    { t: 'card', kind: 'time', text: "CUTAWAY · 11:05 PM · WIUX" },
    { t: 'p', text: "The booth was a room the size of a walk-in closet with carpet on the walls. Milo had the parka on indoors. He had a stack of request slips under his thumb and a pumpkin on the console that somebody had carved a transmitter into." },
    { t: 'p', text: "A record was running. Piper sat down at the second microphone in the red jacket and unzipped it, and put the headphones around her neck." },
    { t: 'p', text: "“Where’s the stats guy?” Milo said. “I thought the stats guy came to things now.”" },
    { t: 'p', text: "“Pit crew’s at his own house tonight,” Piper said. “That’s allowed.”" },
    { t: 'p', text: "Milo nodded and went back to his slips. He had three for the same song about a monster and he was upset about it." },
    { t: 'p', text: "Piper pulled the microphone over on its arm. The fader was down. She put her mouth to the foam anyway and dropped her voice a third, into the murmur." },
    { t: 'p', text: "“And Kincaid’s running—” she said." },
    { t: 'p', text: "There was a word that came next. She had used it on the telephone the Sunday before. It was *clean.* She sat with her mouth an inch from the microphone and did not say it." },
    { t: 'p', text: "The record ran out. She pushed the fader up, read the next slip in her own voice, with a girl’s name and a dorm on it, and played what the girl had asked for." },
    { t: 'set', fx: { flag: { s6BoothCutawayTwo: true } } }
  ],
  next: 'eleven_to_one'
});
