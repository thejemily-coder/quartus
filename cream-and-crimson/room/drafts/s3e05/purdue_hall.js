// S3E05 purdue_hall — "Gary". Group E (Opus). heat 0.
// Only the verified game facts: Purdue ranked No. 8; 7:00 tip; IU led 47-43 at the half; down five with eleven seconds;
// a three to 77-75; a foul, one of two, 78-75; the last shot missed. Purdue 78, Indiana 75. NO player or official named.
// "Seventeen thousand" appears only as the building's size (capacity), not as an attendance figure.
// e5m9_gary: refGary ('yelled'|'asked'). "Gary" is Kelsey's name for an official. Tack's popcorn is the verdict; no abeyance talk.
// Sully: "Thirty-eight." (Thu). Isaiah is a walk-on on the bench, so his follow-up to court_four (the sheet's lines, verbatim)
// is played in 4N-12 after the game, not in the student section. Call #25 is one sentence of narration, no dialogue.
// calls.count +1 -> 25 (counter).
PART('purdue_hall', {
  title: "Gary",
  location: "Assembly Hall · the student section",
  time: 'Thu Feb 4, 2010 · 6:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The floor had a row. It had taken Lincoln a spreadsheet and Teo a clipboard and Sully an argument with a man in a yellow jacket that Sully had won on charm and volume, but they had it, eleven seats across in the student section, and they had it half an hour before the tip, which in this building in this week was the same as owning land." },
    { t: 'p', text: "Purdue was in the building, ranked eighth in the country, warming up at the far end in a way that made the near end very quiet. Down on the floor, at the end of the Indiana bench, in a warm-up with no number showing, Isaiah Booker was sitting with his elbows on his knees, looking at nothing, the way he looked at a free-throw line. Wes did not wave. Isaiah would have hated it." },
    { t: 'p', text: "Kelsey had the seat beside him because she had walked up to it and sat in it. She was in a cream sweatshirt three sizes too big that had belonged to one of her brothers and then to another one, with a crimson T-shirt under it and a crimson ribbon tied in her hair, and she had painted nothing on her face and did not need to. She was already loud. She had been loud since the doors." },
    { t: 'p', text: "Two rows down, in house letters, sat Colin Ambrose and Tack. Colin had a sport coat on over his, because Colin went to a basketball game the way other men went to a deposition. Tack had a box of popcorn and his cap backward and the look of a man who had been in louder places and been shot at in some of them." },
    { t: 'p', text: "About ten minutes before the tip Tack turned round in his seat. He did not look at Wes. He looked at Kelsey. He looked at her the way he looked at a joist, slowly, from one end to the other, with an expression of formal assessment that went on long enough that Kelsey stopped talking in the middle of a sentence and looked back at him, chin up, and waited." },
    { t: 'p', text: "Tack held out the popcorn." },
    { t: 'p', text: "Kelsey took a handful. “Thank you!”" },
    { t: 'p', text: "“Ma’am.” He turned back round. Over his shoulder, to nobody: “Catcher.”" },
    { t: 'p', text: "“Was that good?” Kelsey said into Wes’s ear. “That felt like a test.”" },
    { t: 'p', text: "“That was the whole test.”" },
    { t: 'p', text: "“Did I pass?”" },
    { t: 'p', text: "“He gave you popcorn.”" },
    { t: 'p', text: "Then the band went into the fight song and she was on her feet before the second note, and she knew every word. She knew the clap, too, where it went and how many, the way you know a thing from before you could read. She had been coming to this building since she was small enough to be carried up these stairs asleep, the fifth of five in the back of a car from Franklin, and she sang it with her whole face, badly and on time, with one fist going, and Wes found he was standing too, and did not know the words, and was clapping in the right places anyway because she was." },
    { t: 'card', kind: 'time', text: "7:00 PM" },
    { t: 'p', text: "It was a real game from the tip. It was a game where the building leaned. Early in the first half an official in the near half called something on Indiana that the student section felt had not happened, and Kelsey stood up and pointed at him with her whole arm." },
    { t: 'p', text: "“*GARY.* Gary, you saw that. You were standing *right there,* Gary!”" },
    { t: 'choice', id: 'e5m9_gary', style: 'action', prompt: "*She has named an official. The row is listening.*", options: [
      { tag: 'Loud', text: "Yell it with her.",
        fx: { flag: { refGary: 'yelled' } },
        blocks: [
          { t: 'p', text: "“*Gary!*” Wes said, on his feet, at a volume he had last used to call a pitch out from behind the plate." },
          { t: 'p', text: "Kelsey turned and looked at him with a joy so total it was almost alarming, and grabbed his arm, and the two of them yelled it together. Then Sully yelled it, because Sully would yell anything. Then Teo, precisely. Then Lincoln, who said “*Gary,*” formally, as a man moves to adopt the minutes. By the second half it had gone down the row and up two rows and sideways into the next section, and forty people who had never been told anything about him were yelling *Gary* at a man in stripes every time he lifted his arm. He did not look up. Gary was a professional." }
        ] },
      { tag: 'Curious', text: "“Who’s Gary?”",
        fx: { flag: { refGary: 'asked' } },
        blocks: [
          { t: 'p', text: "“Who’s Gary?”" },
          { t: 'p', text: "“I don’t know his *name.*” She did not take her eyes off the man. “He looks like a Gary. Look at him. He’s reffed like a Gary since I was in eighth grade. I’ve been yelling at him since I was *fourteen,* bud, I’m not stopping now just because I’m in college.” She cupped her hands. “*Gary!*”" },
          { t: 'p', text: "Lincoln leaned across from Wes’s other side. “In my country we do not name the official.” He considered the floor. “But he is clearly a Gary.”" }
        ] }
    ] },
    { t: 'p', text: "At the half it was 47–43, Indiana, and the building believed it. You could feel it believe it. Kelsey sat down for the first time in twenty minutes and drank half of Wes’s Coke without asking and gave it back. Sully went for nachos and came back with a pretzel and no memory of the decision. Isaiah, on the screen for a second in a crowd shot of the bench, was looking at the floor." },
    { t: 'p', text: "The second half went the other way an inch at a time. Nobody could have said where. There was no run you could point at. Purdue simply kept being there, at the end of every possession, like water finding the low part of a floor, and the four points became two, and then became none, and then became the wrong way round, and stayed the wrong way round, and the building went from leaning to holding its breath to something worse than that, a kind of patience." },
    { t: 'p', text: "Down five. Eleven seconds." },
    { t: 'p', text: "Nobody in the section was sitting. Nobody had been sitting for a while. Kelsey had both hands knotted in the front of the big sweatshirt. The ball went around, and up, from a long way out, and in. Three. *77–75,* and the noise was a thing you could have leaned on. Kelsey screamed something with no words in it and hit Wes in the arm with her fist, hard, twice." },
    { t: 'p', text: "Then a foul, because there was nothing else to do. The man went to the line in the noise. The first one rolled off the rim, and the section made the sound a section makes when it is given a door. The second one went in. *78–75.*" },
    { t: 'p', text: "The last shot came from too far. Everybody knew it was too far as it left. It went up anyway, and it was in the air a long time, longer than a ball has any business being in the air, and the whole building watched it go, and it came down on the iron, and off." },
    { t: 'beat', text: "Purdue 78, Indiana 75." },
    { t: 'p', text: "The quiet of a building made to hold seventeen thousand is not like other quiet. It is not silence. It is a very large number of people deciding all at once not to say anything, and the sound of their coats." },
    { t: 'p', text: "Down the row, Sully looked at the scoreboard for a long time. “Thirty-eight,” he said." },
    { t: 'p', text: "Nobody asked him what. Teo, beside him, nodded as if it were the score." },
    { t: 'p', text: "Kelsey stood with both hands flat on top of her head, elbows out, the posture of a person who has watched a car she was fond of go into a lake. She stayed that way. Two rows down, Tack was folding the empty popcorn box into a smaller and smaller square. Colin had his eyes shut." },
    { t: 'p', text: "Then she took her hands down off her head and reached over, in front of the whole row, and Tack, and God, and took Wes’s hand, and held it, hard, like a railing." },
    { t: 'p', text: "“Okay,” she said. “Okay.” She breathed out through her nose. She looked at him, and her eyes were furious and bright and entirely dry. “Tomorrow’s still tomorrow.”" },
    { t: 'p', text: "She did not let go of his hand on the stairs, or on the concourse, or in the cold outside, where the whole building was walking away from the same thing in every direction at once. At the corner where the walk split for Teter she squeezed it once and gave it back. “Front circle,” she said. “Four. I’m being good.” And she went off toward Teter, still a little loud, telling a stranger about Gary." },
    { t: 'card', kind: 'time', text: "10:40 PM" },
    { t: 'p', text: "Isaiah came in at twenty to eleven with his bag over the good shoulder and his hair wet from the shower he had taken after a game he had not been in. He put the bag on his bed. He sat down beside it and unlaced his shoes and set them side by side, toes to the wall, and did not say anything about the game, because there was nothing to say about the game that both of them did not already know." },
    { t: 'p', text: "He looked across at Wes instead." },
    { t: 'p', text: "“She find you Tuesday?”" },
    { t: 'p', text: "“She found me.”" },
    { t: 'p', text: "“You good?”" },
    { t: 'p', text: "“I don’t know yet.”" },
    { t: 'p', text: "Isaiah considered that for about as long as it took to decide it would hold. “That’s a real answer.”" },
    { t: 'p', text: "He left it there. He turned off his lamp." },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "Call twenty-five came at ten to twelve and lasted five minutes; the desk had listened to the game on a radio and had views on the officiating." },
    { t: 'set', fx: { log: "Thu Feb 4. Purdue 78, Indiana 75. Tomorrow’s still tomorrow." } }
  ],
  next: 'friday_road'
});
