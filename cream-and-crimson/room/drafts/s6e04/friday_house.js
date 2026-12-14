// S6E04 friday_house — "Friday, the House" — TIER-1 ★ (DECISIONS S6E04-1, -5, -6, -7, -13; HANNAH AND DANI ON CAMPUS; WES'S TIME). Group B. sc 15, target 2,700.
// Fri Sep 24, 2010, 6:20 PM to Sat 12:05 AM. Lambda Nu. The second good time: the Lolla template in a full house, NO KISS.
// Piper on WIUX (women's soccer, Northwestern at IU; NO score, NO scorer, no score state). Her text VERBATIM at 10:05.
// c12 s6e04c12_askme (ask | not) -> s6HannahAsked. Fixed flags: s6HannahSept, s6PiperOnAir, s6FridayHouse.
// REV-13: Caroline and Hannah have a LONGER TALK while Wes is on the door; he has it in pieces and from a distance.
// KNOWLEDGE FIX vs the sheet: Caroline and Hannah are NOT strangers. They met on a landing at Halloween 2009 and spoke by phone on
//   Sun Apr 25, 2010 (Hannah's four sentences in Caroline's piece; Hannah told Wes in May "I counted. Don't tell her."; he did not).
//   So Wes's "Hannah. From home." is for the room, and Caroline says they have met. Caroline was told by Wes in 2009 that Hannah is the
//   reason he knew what to do with a head; the sheet's "pulse" line is adapted to that. No partners' names; Hannah never says "Caroline"
//   and keeps what she knows of Wes's heart to herself; Caroline asks nothing (S5: "Do not tell me names").
// Reid ~10:50 (REV-7): Kasia "Car. Reid."; Friday mode before the door opens; the half-second is exterior only; Reid notices nothing.
// Hannah leaves at 11:40 with Jess and Mo, by the front; Wes at 12:05 by the back, alone. Caroline has been gone 75 minutes.
// NEVER: a kiss; Hannah saying Caroline's name; Piper in the house; a score; Reid suspicious; Wes parading Hannah.
PART('friday_house', {
  title: "Friday, the House",
  location: "Phi Lambda Nu · North Jordan Avenue",
  time: 'Fri Sep 24, 2010 · 6:20 PM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "He carried ice. There were eleven bags of it in the back of Teo’s car and two steel tubs on the kitchen floor, and for most of two hours on Friday evening Wes went between them with a bag on each shoulder while the kitchen radio, on top of the refrigerator, did women’s soccer." },
    { t: 'p', text: "It was the student station. It was Northwestern at Indiana, from Armstrong Stadium, and the voice calling it belonged to a girl he had left at a quarter to ten on Wednesday with a roster in her hand and the stresses pencilled in over every name." },
    { t: 'p', text: "“Indiana has it wide on the near side. One touch, two, and she is taken down from behind. That’s a whistle. Free kick, crimson, thirty yards.”" },
    { t: 'p', text: "She was quick. She did not lose the ball once in the time it took him to empty four bags. She had every name, and she said them as if she had grown up down the street from them." },
    { t: 'p', text: "“For those of you just joining us, this is women’s soccer on WIUX, I’m Piper Stroud, and I have been told that in this sport the clock goes up. I’ve checked. It goes up.”" },
    { t: 'p', text: "He laughed, by himself, at a refrigerator. Then she was back in it, with no seam: “Northwestern clears it long, Indiana brings it straight back, and nobody on this side of the stadium is sitting down.”" },
    { t: 'p', text: "Rhett came through with a floor lamp held out in front of him like a staff of office. He stopped and listened to the radio for a full sentence." },
    { t: 'p', text: "“You are listening to women’s soccer on purpose.”" },
    { t: 'p', text: "“I know somebody.”" },
    { t: 'p', text: "“One assumes,” Rhett said, and carried the lamp on into the front room." },
    { t: 'set', fx: { flag: { s6PiperOnAir: true, s6FridayHouse: true } } },
    { t: 'card', kind: 'time', text: "9:00 PM" },
    { t: 'p', text: "By nine the house was full. The big speakers were in the front room, and in the first hour they played Nelly twice, “Just a Dream,” with a sophomore guarding the laptop both times. The four freshmen from rush worked the room in clean shirts. Jalen Mayfield introduced everybody to everybody. He introduced Wes to Sully, and Sully shook his hand and said that he had heard good things." },
    { t: 'p', text: "Wes had one cup of beer and meant to keep it. He was at the foot of the stairs with it at twenty past nine when the front door opened on Caroline, with Kasia on one side of her and Bernie on the other." },
    { t: 'p', text: "“No Zetas,” somebody said." },
    { t: 'p', text: "“They’ve been in the basement since seven with a flip chart,” Bernie said, to the room at large, and went to find out about cookies." },
    { t: 'p', text: "Caroline did not go anywhere at large. She had on a dark green sweater and her hair was down. She looked across the room and found him, and she came straight to him through the middle of it. She took the cup out of his hand. She drank from it, and considered it, and gave it back." },
    { t: 'p', text: "“That is beer,” she said." },
    { t: 'p', text: "“It is.”" },
    { t: 'p', text: "“I had hoped for better and I am not surprised.” She put her arm through his." },
    { t: 'p', text: "Twenty people saw her do it. It was Monday night over again, in a full house, with the speakers on. It was also the night after a county road, where she had said three words to a windshield, and he could feel all three of them in the weight of her arm." },
    { t: 'p', text: "Kasia had stopped inside the door. She had the camera at her wrist. He watched her take in the cup and the arm. Then she looked at him, before she looked at Caroline. It was the first time she had ever taken them in that order. It lasted one second, and it was level. After that she looked at the front door, and he understood that she was going to be looking at it all night." },
    { t: 'card', kind: 'time', text: "9:40 PM" },
    { t: 'p', text: "Hannah Reyes came in at twenty to ten with two girls from the nursing school. She had jeans on, and the navy windbreaker over her arm with the star of life on its sleeve. She stopped just inside the door and read the room, the exits first, and then the stairs, and then who had had too much. Then she saw him, and saw whose arm was through his. Nothing whatever happened to her face." },
    { t: 'p', text: "“Hannah,” he said, for the benefit of Teo and the people round him. “From home.”" },
    { t: 'p', text: "“Jess. Mo,” Hannah said, with a thumb for each. Jess was small and had come straight from somewhere in clogs. Mo was tall, and was already laughing at the size of the speakers." },
    { t: 'p', text: "“Miss Reyes and I have met,” Caroline said. She held out her free hand. “Once on a landing, and once by telephone. I am told that you are the reason he is so steady when something goes wrong.”" },
    { t: 'p', text: "“He was already boring,” Hannah said, and shook it. “I just measured it.”" },
    { t: 'p', text: "They looked at each other for about the length of the handshake. He knew both faces. Each of them had liked what she saw and had filed it, and neither was going to do one thing about it. Hannah knew exactly whose hand she had hold of. She gave the room nothing at all." },
    { t: 'set', fx: { flag: { s6HannahSept: true } } },
    { t: 'p', text: "Teo had a card table set up in the library with the door open, and a deck, and a need for a fourth. It came out as Caroline and Wes against Teo and Hannah. Caroline had been taught euchre in Indiana and played it like a person settling a score with the state." },
    { t: 'p', text: "“Partner,” she said across the table, arranging her hand, “I would observe that hearts have been unkind to us, and that I do not expect them to improve.”" },
    { t: 'p', text: "“That is table talk,” Teo said." },
    { t: 'p', text: "“That is a remark upon the weather.”" },
    { t: 'p', text: "“It’s table talk,” Hannah said. She had not looked up from her cards. “I’ll allow it. She’s telling me what she’s short in.”" },
    { t: 'p', text: "“I am telling you what I should like you to believe that I am short in,” Caroline said, and ordered up the jack and went alone. She took all five tricks. She fed Wes a pretzel across the table while she did it, without looking at him or at the pretzel. Under the table her foot was on the rung of his chair." },
    { t: 'p', text: "Hannah watched that hand go by. She watched the pretzel. Then she led the next card." },
    { t: 'p', text: "At ten, by the clock on the library mantel, Caroline touched her own left wrist with two fingers. She did it across the table, between tricks, as she might have reminded him of a hat. He put his cards face down and wound the Hamilton, twenty turns. Hannah saw that as well. She had taken his pulse on that wrist more times than either of them could have said. Her eyes rested on the crown until he was done with it, and went back to her hand." },
    { t: 'card', kind: 'time', text: "10:05 PM" },
    { t: 'p', text: "The keg was on the back porch in one of the tubs. Hannah came out behind him with an empty cup and ran water into it from the spigot by the steps." },
    { t: 'p', text: "“I’m on at the stadium in the morning,” she said. “This is my whole night.” She drank half of it. “We’re going at twenty to twelve. The three of us, out the front, and we’ll be loud about it. You come after, by yourself. B tower, the side door. I’ll come down and let you in.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“If we walk out of here together, forty people get it right.”" },
    { t: 'p', text: "His phone went in his pocket. He got it out." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "Lambda. I have news. I called a women’s soccer game. On air. Nobody died.", time: 'Fri 10:05 PM' }
    ] },
    { t: 'p', text: "He read it under the porch light. He was grinning at a telephone, and he knew it, and he could not get it off his face." },
    { t: 'p', text: "“Ask me,” Hannah said." },
    { t: 'choice', id: 's6e04c12_askme', style: 'dialogue', prompt: "The back porch. You are grinning at a phone. Hannah, beside you: “Ask me.”", options: [
      { tag: 'Ask', text: "“Ask you what.”",
        fx: { flag: { s6HannahAsked: true }, log: "Fri Sep 24. Hannah caught me grinning at a text on the back porch and said to ask her. I asked." },
        blocks: [
          { t: 'p', text: "“Ask you what.”" },
          { t: 'p', text: "“What I’d say. Never mind. I already did. In August.” She said the rest of it in the voice she had used for it then, on the end of a treadmill, over a mug. “Speedway’s going to be more than Sundays by October. It’s the twenty-fourth.”" },
          { t: 'p', text: "She reached over and tapped the phone with one finger. She tapped the back of it and not the screen. She had not looked at the screen. She did not know the name on it, and she did not ask for it." },
          { t: 'p', text: "“I’m not grading it,” Hannah said." },
          { t: 'p', text: "She had not been grading it in August either. He stood there with six days of September left and a text on his phone that had made him laugh before he had finished reading it. He answered it in front of her." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
            { from: 'wes', text: "heard every minute. nobody died. one guy in ellettsville is a soccer fan now.", time: 'Fri 10:07 PM' },
            { from: 'Doug', text: "MARK it.", time: 'Fri 10:07 PM' }
          ] },
          { t: 'p', text: "Hannah finished her water and went in." }
        ] },
      { tag: 'Not tonight', text: "Put the phone away.",
        fx: { flag: { s6HannahAsked: false }, log: "Fri Sep 24. Hannah caught me grinning at a text on the back porch and said to ask her. I put the phone away." },
        blocks: [
          { t: 'p', text: "He put the phone in his pocket, with the grin still on him, and filled a cup that he did not want." },
          { t: 'p', text: "Hannah looked at the pocket. She looked at him. She had offered once, and she did not offer twice. She said nothing about Speedway. She did not say it then, and she did not say it later." },
          { t: 'p', text: "“Where’s the bathroom in this place,” she said." },
          { t: 'p', text: "“Second floor. Left at the top. The lock works if you lift the door.”" },
          { t: 'p', text: "“Of course it does,” Hannah said, and went in." }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "10:15 PM" },
    { t: 'p', text: "Dell Fairbanks found him in the kitchen and put the clicker in his hand. “Twenty minutes. Herman’s got to go out, and he won’t go for anybody else.” So Wes stood at the front door for the second Friday running, with a counter that said a hundred and six, and turned wrists over." },
    { t: 'if', cond: "!f.s6HannahAsked", then: [
      { t: 'p', text: "Nobody was next to him there. He got his phone out between two wristbands and answered her." },
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
        { from: 'wes', text: "heard every minute. nobody died. one guy in ellettsville is a soccer fan now.", time: 'Fri 10:17 PM' },
        { from: 'Doug', text: "MARK it.", time: 'Fri 10:17 PM' }
      ] }
    ] },
    { t: 'p', text: "From the door he had the front room at a slant: the stairs, the bookcase, the bench under the front windows. Hannah was at the bookcase by herself with her water, reading the spines. It was how she waited for people. He watched Caroline come out of the library, and see her, and cross to her. Nobody had sent her. She went as she went to a desk." },
    { t: 'p', text: "He could not hear the start of it. Nelly was being played a third time. He saw Caroline say something short. He saw Hannah turn round from the books without any hurry. For a moment they stood like two people who have each decided to be the taller, and have found that they are the same height." },
    { t: 'p', text: "Then the song ended, and for the eight seconds before the next one he had every word." },
    { t: 'p', text: "“You kept my four sentences in order,” Hannah was saying. “Every word. I counted. I told him not to tell you.”" },
    { t: 'p', text: "“He did not tell me.”" },
    { t: 'p', text: "“I know he didn’t. That’s why I’m telling you.”" },
    { t: 'p', text: "“You were not meant to have to count. That is the point of the exercise.” Caroline moved her cup from one hand to the other. “But I am glad that somebody checked.”" },
    { t: 'p', text: "The speakers came back. A boy with no wristband wanted to discuss it, and when Wes looked again the two of them had gone to the bench under the windows. They sat at either end of it with room for a third person between them, and turned toward each other. Caroline was asking something. Her forefinger ticked once on the rim of her cup. Hannah answered at length, for Hannah. It was three sentences. Caroline did not write any of it down, and he could see her not doing it." },
    { t: 'p', text: "Bernie came past him on her way out to the porch with a cookie in each hand." },
    { t: 'p', text: "“Your friend from home,” Bernie said, “just told Caroline that the first thing she looks at is hands. Then whoever’s standing closest and not saying anything, because that’s the one who saw it. And Caroline said, ‘That is the one I interview.’” She bit a cookie. “I’m going outside. They’re terrifying.”" },
    { t: 'p', text: "He clicked in a couple. He looked back." },
    { t: 'p', text: "Hannah had two fingers on the inside of Caroline’s wrist. She was looking at the watch on her own. Caroline sat for it with her arm out and her chin up, very straight, as she sat for a photograph. He did not know which of them had started it. It went on for fifteen seconds, and he counted them without wanting to. Then Hannah took her fingers away and said one short thing, and by its length it was a number." },
    { t: 'p', text: "Caroline said something back. Hannah smiled, with half her mouth and all at once. He had not seen that at a party since high school." },
    { t: 'p', text: "He was never going to be told the number. He knew it from the door." },
    { t: 'p', text: "Dell came back with the dog at twenty to eleven and took the clicker. Wes went across the room toward the bench. He was meant to hear the end of it, or else they had stopped caring whether he did." },
    { t: 'p', text: "“And I’m not going to tell you anything about him,” Hannah said." },
    { t: 'p', text: "“I have not asked.”" },
    { t: 'p', text: "“No. You’re good at not asking. I’m saying it so you can quit doing the work.”" },
    { t: 'p', text: "“That is very civil of you.”" },
    { t: 'p', text: "“It’s triage.”" },
    { t: 'p', text: "Caroline considered her. “Then I shall return it,” she said. “I shall not tell you anything about him either.”" },
    { t: 'p', text: "“Good. That’s two people in this house who can keep their mouths shut.” Hannah stood up. “He’s up two from freshman year.”" },
    { t: 'p', text: "Caroline very nearly laughed. He saw it get as far as her collarbones. Then she looked up and found him standing there." },
    { t: 'p', text: "“Kincaid. Miss Reyes and I have been comparing methods.”" },
    { t: 'p', text: "“Hers has better handwriting,” Hannah said, and went to find Jess and Mo." },
    { t: 'p', text: "Caroline got up off the bench and put her arm back through his. It went where it had been. She did not say one word about the last half hour. He did not ask. Her wrist lay along his forearm, the one that had just been read. He did not count anything." },
    { t: 'card', kind: 'time', text: "10:50 PM" },
    { t: 'p', text: "Kasia came to Caroline’s other shoulder. She did not look at Wes. She said two words, low." },
    { t: 'p', text: "“Car. Reid.”" },
    { t: 'p', text: "There were headlights at the kerb, through the front windows. Caroline did not start. She did not hurry. Her arm came out of his as a hand comes out of a glove, and she turned and said something to Bernie, who was back from the porch, about the cookies. Bernie answered. By the time the front door opened Caroline was three feet from Wes with her arm her own, laughing at what Bernie had said. Nobody could have told that she had been anywhere else all night." },
    { t: 'p', text: "Reid came in loud and happy, in a quarter-zip, straight from his flip chart. He was the happiest man in the room, and he had only just got there. He found Wes across the heads at once and shot him with a finger." },
    { t: 'p', text: "“Big man!”" },
    { t: 'p', text: "Several people turned round. Two of them knew why. Wes lifted his cup." },
    { t: 'p', text: "Reid shook Jalen Mayfield’s hand on the way through, since it was offered. He reached Caroline and put out an arm to gather her in, and she stepped into it. She stepped into it a half second late. It was not much. It was the length of time it takes to set a cup down, and she had a cup, and she set it down. Reid did not notice. He had never had to notice anything like that in his life." },
    { t: 'p', text: "“Stealing her,” Reid said to the room." },
    { t: 'p', text: "“Goodnight, Kincaid,” Caroline said." },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "They went. At the door she did not look back. Kasia, going out after them, did. She looked at Wes across the room for about as long as it takes to make one stroke with a pencil. It was not warm. She was keeping a tally, and that was a mark in it. He could not tell which column." },
    { t: 'p', text: "He stood there with the cup. Nelly came on again. After a while Hannah was beside him, with the windbreaker over her arm, looking where he was looking, at a shut door." },
    { t: 'p', text: "“Stay boring,” Hannah said." },
    { t: 'p', text: "It was the only thing she said about it, then or later." },
    { t: 'card', kind: 'time', text: "11:40 PM" },
    { t: 'p', text: "They left as she had said they would, the three of them, by the front, loudly. Mo was telling the porch a story about a mannequin arm. Jess had her clogs in her hand. Hannah turned round on the top step." },
    { t: 'p', text: "“Night, Kincaid.”" },
    { t: 'p', text: "“Night.”" },
    { t: 'p', text: "That was all of it. There was nothing in it for a room to read, and the room did not try. Somebody shut the door behind them." },
    { t: 'p', text: "He helped Teo carry the card table down. He poured the warm half of his one beer into the sink. At two minutes past midnight he stood in the back hall, outside a green door with a padlock on it, and sent the text he had got into the habit of sending." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "where i am: forest quad. back for the tailgate.", time: 'Sat 12:02 AM' },
      { from: 'CORRECTIONS DESK', text: "Noted. Wear the watch.", time: 'Sat 12:04 AM' }
    ] },
    { t: 'p', text: "She had been awake. She had been gone from this house for an hour and a quarter, and she had answered in two minutes, with a full stop after each thing. He read it twice. He could not hear a tone in it, and he had stopped expecting to be able to." },
    { t: 'p', text: "He went out the back at five past twelve, by himself, through the kitchen. The radio on the refrigerator was still on, turned down, playing somebody’s overnight shift to two steel tubs of water. Nobody saw him go." }
  ],
  next: 'forest'
});
