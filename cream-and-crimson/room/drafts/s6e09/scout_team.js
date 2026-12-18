// S6E09 scout_team — "Scout Team" (Group D). sc 11, target ~1,100.
// THU Oct 21, 2010, 8:10 AM and 12:20-1:05 PM. Lambda Nu, the kitchen.
// 8:10: Piper down the front stairs in Wes's gray sweatshirt, given eggs; TEO'S LAW observed so hard it shows (no friends joke; nobody says anything).
//   Teo: "Friday. Six-thirty. There's a leaf." / "A leaf?" / "In the table." She goes up for her bag and leaves in the red DOUG jacket (the sweatshirt stays upstairs: the_saab).
//   Dell's whiteboard (second-floor landing) gets a line in his time-stamp system; no number of anything.
// 12:20: Isaiah (first week of official practice; scout-team point guard; NOT re-using E7's "rumor of a point guard" / "very good Michigan State") and Simone.
//   m9 s6e09m9_scout (ask | listen) -> s6e9Scout; isaiah.bond +1 (< 30). No real opponent, no practice date, no roster claim.
// Simone on Facebook: one warm line, a look that asks nothing. Sully: no count. Tanner's midterm. Naveen's Google Alert: a letter from Bloomington in a Chicago paper;
//   nobody knows E. Reade; Wes does not look at the screen (he reads it tonight, in print). Lincoln's footnoted pledge book (Owen reports; Drew reads one).
// Out: "You good?" / "Yeah." / "You sure look it."
PART('scout_team', {
  title: "Scout Team",
  location: "Lambda Nu · the kitchen",
  time: 'Thu Oct 21, 2010 · 8:10 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Teo had set a place. It was at the end of the long table nearest the stove, with a fork on a folded paper towel, which in Teo’s kitchen was a tablecloth." },
    { t: 'p', text: "Piper came down the front stairs at ten past eight in Wes’s gray sweatshirt with the sleeves pushed up, and walked into a kitchen of eleven men who had been told on Monday exactly what they were not going to say in front of her." },
    { t: 'p', text: "Nobody said it. Nobody said anything. The kitchen observed the law with such force that it had a sound, a sort of hum, like a refrigerator. Juice opened his mouth and closed it again on a piece of toast. Gabe looked at her as though he had a question about the nature of promises and had decided to keep it for a seminar. Sully passed her the hot sauce with both hands, the way you would pass somebody a flag." },
    { t: 'p', text: "Teo put eggs in front of her. He did not ask how she took them." },
    { t: 'p', text: "“Thank you,” Piper said. She looked down the table at all of them, one at a time, like a starter checking a grid. “You guys are being so normal. It’s incredible. It’s like being at a wake for someone who owed you money.”" },
    { t: 'p', text: "Teo wiped the spatula on the towel over his shoulder. “Friday,” he said to her. “Six-thirty. There’s a leaf.”" },
    { t: 'p', text: "“A leaf?”" },
    { t: 'p', text: "“In the table.”" },
    { t: 'p', text: "She got it at once. Wes watched her get it, the small adjustment in her face as she saw the table and saw it one board longer, with her at it. “You’re adding wood,” she said. “For me. Nobody’s ever widened a track for me.” She pointed her fork at Teo. “Six-thirty. I’ll bring something. It won’t be homemade, and I won’t lie about it.”" },
    { t: 'p', text: "“That’s all I ask,” said Teo, and went back to the stove." },
    { t: 'p', text: "She ate fast, the way people eat who have a nine o’clock on the other side of campus, and went up for her bag, and came back down in the red jacket that said DOUG across the back. She put her hand on the top of Wes’s head on her way past his chair, once, as if checking that it was where she had left it, and went out the front door. The kitchen let out its breath." },
    { t: 'p', text: "Dell got up and went upstairs. When Wes passed the second-floor landing at noon, the whiteboard, which since Wednesday of last week had said only ***PROF. 3:05 AM***, had a second line under the first in Dell’s square capitals." },
    { t: 'p', text: "***THE RADIO. 8:10 AM. (EGGS.)***" },
    { t: 'p', text: "He had found a time. It was the whole system." },
    { t: 'card', kind: 'time', text: "12:20 PM · the kitchen" },
    { t: 'p', text: "Isaiah Booker came in through the back door between practice and a one o’clock with his hair still wet and Simone a step behind him, carrying both their coats. He sat down at the long table before he was asked, the way he sat first now at everything, and took the half sandwich off Wes’s plate without looking at it." },
    { t: 'p', text: "It was the first full week of official practice. On Friday his name had been said into a microphone. On Monday he had gone back to being the other team." },
    { t: 'p', text: "“Pinnie,” he said. “Every possession. I come down, I run their stuff, the starters try to stop me, and if they stop me they did their job and if they don’t stop me somebody gets yelled at, and it’s never me.” He chewed. “I’m the best guard they’re going to see until November and nobody’s going to write that down.”" },
    { t: 'p', text: "He was funny about it. Under the funny was a man who had been the best player in every gym he walked into until last year, and Wes could see what it cost him, a little every day, like a slow leak." },
    { t: 'choice', id: 's6e09m9_scout', style: 'dialogue', prompt: "Isaiah, in a pinnie, being somebody else.", options: [
      { tag: 'Ask', text: "“Whose game are you this week?”",
        fx: { flag: { s6e9Scout: 'ask' }, log: "Thu Oct 21, the kitchen. Isaiah's scout team. I asked whose game he was playing." },
        blocks: [
          { t: 'p', text: "“Whose game are you this week?”" },
          { t: 'p', text: "Isaiah thought about how much he was allowed to say, and said less. “A lefty who won’t pass. Coach says be selfish. I have never in my life been told to be selfish.” He shook his head slowly. “Kincaid. I’m *good* at it. That’s what scares me.”" },
          { t: 'p', text: "Simone patted his arm without looking up from her phone. “He came home Tuesday and wouldn’t pass me the salt.”" }
        ] },
      { tag: 'Listen', text: "Let him run. Let Simone finish it.",
        fx: { flag: { s6e9Scout: 'listen' }, log: "Thu Oct 21, the kitchen. Isaiah's scout team. I let him run and Simone finished the story." },
        blocks: [
          { t: 'p', text: "Wes let him run. Isaiah ran out of sandwich before he ran out of story, and Simone, sitting beside him with both coats on her knees, finished it for him." },
          { t: 'p', text: "“Tuesday he scored on the first five. Five straight. They stopped practice and the assistant yelled at a senior for two minutes.” She looked sideways at Isaiah. “He came home happier than I’ve seen him since August. About getting a man yelled at.”" },
          { t: 'p', text: "“I’m a team player,” Isaiah said. “For the other team.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['isaiah.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'isaiah.bond': 1 } } } ] },
    { t: 'p', text: "Simone put her phone down then and looked across the table at Wes. “I saw,” she said. “Monday. On Facebook. I’m glad for you.” It was warm and it was plain, and the look that came with it asked him nothing at all. He said thank you. She nodded once, as if a form had been filed, and went back to holding the coats." },
    { t: 'p', text: "The table had filled in. Tanner had a midterm at two and the face of a man who had learned that at eleven. Sully was at the far end with cereal and no number today; the number had had its party, and was resting." },
    { t: 'p', text: "Naveen had his laptop open beside his plate. He had a Google Alert on the university’s name, because Naveen read everything." },
    { t: 'p', text: "“Huh,” he said. “There’s a letter from Bloomington in a Chicago paper. About our calendar.” He scrolled. “Some free weekly. *A Letter from Downstate.* By E. Reade.” He looked up. “Who’s E. Reade?”" },
    { t: 'p', text: "Nobody knew. Juice said it sounded like a lady in Evanston." },
    { t: 'p', text: "Wes ate what Isaiah had left him. He knew exactly who E. Reade was, and that the column would come to him tonight folded in a car with the dash light on, the way it always came. He was not going to read it first off Naveen’s laptop. He did not look at the screen. He had had a lot of practice at not looking at things in this kitchen." },
    { t: 'p', text: "“It’s good,” Naveen said, reading, a little aggrieved. “It’s better than the IDS. That’s going to ruin my afternoon.”" },
    { t: 'p', text: "Owen, at the counter with the pledge book, said that he had something better than that, and that it was about Lincoln." },
    { t: 'p', text: "“His entries have footnotes,” Owen said. “Not some of them. All of them.”" },
    { t: 'p', text: "Lincoln, drying a pot, did not deny it. “They said to cite the house history.”" },
    { t: 'p', text: "Drew put down the sports page in the doorway and held out his hand for the book. He read down a page and stopped near the bottom." },
    { t: 'p', text: "“*Four,*” he read aloud. “*Interview, Mr. L. Tackett, Indiana Avenue, fifteen October, 2010. Mr. Tackett’s figures are anecdotal. They are also correct.*” He looked up. “You cited Tack.”" },
    { t: 'p', text: "“He is a primary source,” said Lincoln, and hung the pot on its hook." },
    { t: 'card', kind: 'time', text: "1:05 PM" },
    { t: 'p', text: "Isaiah stood up to go at five past one and put his coat on while Simone held it. At the back door he turned around and looked at Wes, only at Wes, across the whole length of the kitchen." },
    { t: 'p', text: "“You good?”" },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "“You sure look it,” Isaiah said, and went." },
    { t: 'p', text: "It was a compliment. He had meant it as one. Wes sat at the table with the plate and heard the other thing in it, the thing Isaiah had not put there, all by himself." }
  ],
  next: 'the_saab'
});
