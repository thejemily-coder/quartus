// S6E04 roster — "Roster" — TIER-1 · EXPLICIT (S6E04-5/-6: Piper night 11, Wednesday, before her 10 PM WIUX shift). Group D. sc 10, target 2,100.
// Wed Sep 22, 2010, 7:20–9:40 PM, Sigma Theta Rho, the second floor back (Jo at rehearsal). Then his room, 10:00 PM, the clock radio.
// Ends with call #148, 11:35 PM (moved here from pencil for time order).
// Friday's call: women's soccer, Northwestern at IU, 6:30 PM (V fixture; no result; no real player named). Her first live game; nervous, furious about it.
// He walks there alone; nobody from Lambda Nu knows; never paraded; up and down the iron. NOT "track's closed. good lap." (her ending; forward).
// m9 s6e04m9_quiz (quiz | steady) -> s6e4Quiz. m10 s6e04m10_twelve (twelve | lap) -> s6e4Twelve. Fixed: s6PiperEleven.
// caps piper.spark +1 (<30), piper.closer +1 (<20). "Checkered." earned (end of the sex). After: no joke first; "You came over on a Wednesday to hold a roster."
// A notch past casual on both sides; neither names it; ONE sentence that he would rather not leave yet. She does not ask about the fountain pen.
// Canon E3: c4 'pit' (he did a pit reporter, badly, at Richmond). Hamilton wound at ten by her top-of-the-hour ID.
// NEVER: Piper at Lambda Nu; anyone seeing them; "what are we"; Caroline named or guessed; a girlfriend scene.
PART('roster', {
  title: "Roster",
  location: "Bloomington · Sigma Theta Rho, the second floor back",
  time: 'Wed Sep 22, 2010 · 7:20 PM',
  pov: 'wes',
  heat: 5,
  blocks: [
    { t: 'p', text: "He walked over at ten past seven, by himself, with his hands in his pockets, down Jordan in the last of the light and round by the back of Sigma Theta Rho, where the iron went up the wall past the kitchen window. Nobody at the house had asked where he was going. Nobody at the house would have thought to. At the bottom of the iron he texted her one word." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'wes', text: "iron.", time: 'Wed 7:18 PM' },
      { from: 'Doug', text: "window. bring your eyes. i need a second set", time: 'Wed 7:18 PM' }
    ] },
    { t: 'p', text: "She was in the window when he got to the landing, sitting on the sill with her knees up, with a sheet of paper in her teeth and a highlighter behind each ear, yellow on the left and green on the right. Her white hair was scraped up off her neck with a pencil through it. She took the paper out of her mouth to talk and it had a bite in the corner." },
    { t: 'p', text: "“Lambda,” she said. “There are twenty-six of them, and one of them is named after a Welsh town.”" },
    { t: 'p', text: "WIUX was giving her the women’s soccer on Friday. Northwestern, at home, at half past six. She was to do color and half the play-by-play, the second half, if the first half went all right for the boy who was doing the first. It was her first live game. She had never called a sport in which the vehicles were people. She had found this out on Monday and had been, since Monday, by her own account, a disgrace." },
    { t: 'p', text: "“I’m nervous,” she said, as though reporting a fire in a neighbor’s garage. “I don’t get nervous. I called Richmond to a pit reporter who couldn’t find his own crew. I’m *nervous*, Lambda. About *soccer*. I’m so mad about it I could spit.”" },
    { t: 'p', text: "She swung her legs in and he came in after them. Jo’s side was empty; Jo was at a rehearsal for something with a cello in it until eleven. The PIT tin was on the sill where it lived. The checkered flag was on the wall over the bed. The roster was everywhere else: two copies taped to the closet door, one on the pillow, one in her hand, both teams, numbers and names and positions and hometowns, with the stresses pencilled in over the hard names in little accent marks, like a girl learning a hymn in a language she did not speak." },
    { t: 'p', text: "“Rule two,” Wes said, looking at the closet door, “is having a bad week.”" },
    { t: 'p', text: "“Rule two is *suspended* for the duration. It’s all names. It’s nothing *but* names. In racing they’ve got a number on the side of the car the size of a door. These girls have got a number the size of a sandwich, and they *move*.”" },
    { t: 'choice', id: 's6e04m9_quiz', style: 'action', prompt: "Twenty-six names, a highlighter behind each ear.", options: [
      { tag: 'Drill her', text: "Take the roster. Call numbers.",
        fx: { flag: { s6e4Quiz: 'quiz' }, log: "Wed Sep 22, Sig Theta. Piper's calling a soccer game Friday and she's nervous. I took the roster and drilled her on numbers." },
        blocks: [
          { t: 'p', text: "He took the roster out of her hand and sat on the end of the bed and called a number." },
          { t: 'p', text: "She gave him the name, and the position, and the hometown, a suburb of somewhere in Ohio, fast, with her eyes shut. He called another. She got it. He called six in a row and she got six in a row, and on the seventh she said a name with great confidence and it was the wrong girl, the one with the next number up." },
          { t: 'p', text: "“Yellow,” Wes said." },
          { t: 'p', text: "“It was *green*.” She opened her eyes. “I *had* it. I had it, and you said it in a voice.”" },
          { t: 'p', text: "“I said a number.”" },
          { t: 'p', text: "“You said it in a *yellow voice*.” She took the yellow highlighter from behind her left ear and marked the girl anyway, savagely. “Again. From the top. Don’t do the voice.”" },
          { t: 'p', text: "He went again from the top, in no voice at all, and she got the girl with the next number up and the one after that, and the Welsh town, and by the end she had all twenty-six of the home side and was hitting him on the knee with the roster for every one she got, which was all of them." }
        ] },
      { tag: 'Steady her', text: "“You called Richmond off a roof with a tin on the sill.”",
        fx: { flag: { s6e4Quiz: 'steady' }, log: "Wed Sep 22, Sig Theta. Piper's calling a soccer game Friday and she's nervous. I reminded her she'd called Richmond off a roof." },
        blocks: [
          { t: 'p', text: "“You called Richmond off a roof,” Wes said, “with a tin on the sill.”" },
          { t: 'p', text: "“To one guy. Who was terrible.” She looked at the tin. “Wednesdays it’s eleven people and a guy in Ellettsville.”" },
          { t: 'p', text: "“Friday’s the same eleven.”" },
          { t: 'p', text: "She stopped. She took the green highlighter out from behind her ear and looked at it, and at him, and something in her face that had been going since Monday came down a gear." },
          { t: 'p', text: "“*Mark* it,” Piper said." }
        ] }
    ] },
    { t: 'p', text: "She opened the laptop on the bed and found a clip, some college game from the spring, two teams in colors he did not know on a field he had never seen, and muted it, and stood up on the mattress in her socks with the roster in one hand and the laptop at her feet." },
    { t: 'p', text: "“Okay,” she said. “Okay. Booth.”" },
    { t: 'p', text: "She did a minute. It was not good for the first ten seconds. She went too fast and caught herself on a name and said a word that would have got the station fined. Then she slowed down. She found where the ball was and stayed on it, and let the names come when the ball came to them, and stopped trying to say everything at once. By thirty seconds it was good. By the minute it was very good: the booth voice, low and quick and certain, telling eleven people and a guy in Ellettsville exactly where to look." },
    { t: 'p', text: "She could hear it. He watched her hear it. She stopped in the middle of a sentence, standing on the bed, and looked down at him with her mouth a little open, and the nerves turned over in her and became something else." },
    { t: 'p', text: "“Oh,” she said. “Oh, I can *do* that.”" },
    { t: 'p', text: "“You can do that.”" },
    { t: 'p', text: "She shut the laptop with her foot. She dropped the roster. She stepped off the bed straight onto him, as if he were the floor." },
    { t: 'if', cond: "(s['piper.spark'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'piper.spark': 1 } } } ] },
    { t: 'card', kind: 'time', text: "8:05 PM" },
    { t: 'p', text: "She wanted it and said so, and kept saying so, which was how it went with her. She pulled his shirt off over his head before he had his balance and threw it at the closet door, at the roster, and said “Northwestern,” and got him down on the bed on his back and sat on him in her jeans and kissed him like a girl who had just found out she could do something and needed somewhere to put it." },
    { t: 'p', text: "“Hands,” she said. “Lambda. Hands.” He put them under her shirt, up her back, and she arched into them and pulled the shirt off herself and the pencil fell out of her hair. “There. No, there. *Yes.* Folks, he has been *briefed*.”" },
    { t: 'p', text: "He rolled her under him and got her jeans open and down and off, and she kicked them the rest of the way and they went somewhere near the sill. He put his mouth on her breasts, one and then the other, and she held his head there and told him to take his time and then, in the same breath, not to, and laughed at herself for it. He went down her. She was wet already. She opened her knees for him and put one foot flat on his back, and when he put his tongue on her she said a long low word that was not a name, and then she called it, in a whisper, like the last laps: “Inside. Inside, inside, he’s got the line, oh, he’s got the—” and stopped calling it, because she could not, and came against his mouth with her thighs shaking on either side of his head and her hand fisted in his hair." },
    { t: 'p', text: "She pulled him up by the hair. She got the tin off the sill without looking, as she always did, with one long arm, and got the lid off, and had the condom out and open with her teeth before he had his jeans down, and put it on him herself. Then she lay back and pulled him in by the hips, and he went into her slowly and all the way, and she let her breath out against his shoulder in a long shaking sigh, as if she had been holding it since Monday." },
    { t: 'p', text: "It was easy. It had always been easy with her, and tonight it was easy in a different way, slower, closer, with her eyes on his for more of it than usual. She talked to him in her own voice, not the booth and not the alley, low, *there* and *yes* and *like that, keep that.* She put her hands on his face. Once she held still under him and just looked at him, with him all the way in her, for a long second, as if checking a thing against the roster, and then she rolled her hips up and the second was over. He moved in her deep and steady and she met him every time. When she was close she said so, and dug her heels into the backs of his thighs and said “Now. Now, Lambda,” and came a second time, hard, tight round him, with her mouth open against his neck. He went with her. He came with his face in her hair and her arms locked round his back, holding him down on her as if he might otherwise float off." },
    { t: 'p', text: "They lay like that, breathing." },
    { t: 'p', text: "“Checkered,” Piper said, into his shoulder, quietly." },
    { t: 'p', text: "She had earned it. He did not say anything. He did not have to." },
    { t: 'card', kind: 'time', text: "9:05 PM" },
    { t: 'p', text: "She did not make a joke first." },
    { t: 'p', text: "She had always made a joke first. It was how the room went back to being a room. Tonight she lay along him with her chin on his chest and her hands folded under it, and looked at the ceiling over his shoulder, where a water stain was shaped roughly like Tennessee, and did not say anything for a while." },
    { t: 'p', text: "“You came over on a Wednesday,” she said finally, to the ceiling, “to hold a roster.”" },
    { t: 'p', text: "“I did.”" },
    { t: 'p', text: "“Huh,” said Piper." },
    { t: 'p', text: "That was all. She did not take it any further, and he did not either. Neither of them had a name for it and neither of them went looking for one. It was a little more than the arrangement had been, on both sides, and the room knew it, and let it be." },
    { t: 'p', text: "He noticed that he would rather not leave yet." },
    { t: 'if', cond: "(s['piper.closer'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'piper.closer': 1 } } } ] },
    { t: 'set', fx: { flag: { s6PiperEleven: true } } },
    { t: 'p', text: "She did not ask him anything. She did not ask about a woman with a fountain pen, or about somebody who couldn’t come to cookouts. Rule one held. It had never been a rule she had to work at, and he had never been sure, until tonight, lying under her, that he was grateful for it rather than relieved. He was grateful. He did not offer anything. There was nothing he could have offered that would not have cost her something, and she had a game Friday." },
    { t: 'p', text: "At half past nine she sat up and looked at Jo’s clock." },
    { t: 'p', text: "“Shift,” she said. “Ten. I have to be in the building by quarter to and I have to find a shirt that isn’t on your side of the room.”" },
    { t: 'p', text: "He dressed. She found the shirt. He went out by the window and down the iron, alone, before Jo was home, the way he had come. She leaned out of the window over him on the landing with the roster in her hand again, already, and her hair still down." },
    { t: 'p', text: "“Listen Friday,” she said." },
    { t: 'p', text: "“I’ll listen.”" },
    { t: 'p', text: "“Don’t tell me if I’m bad.”" },
    { t: 'p', text: "“You won’t be.”" },
    { t: 'p', text: "She looked at him a moment longer than the line needed. Then the window came down, and he went down the iron in the dark, and up the alley, and home by the back of Jordan, and nobody saw him go or come." },
    { t: 'card', kind: 'time', text: "10:00 PM · Phi Lambda Nu, the third floor front" },
    { t: 'p', text: "The clock radio was an old one with a dial, on the shelf by the bed, that had come with the room. He turned it to the student station and lay down with his shoes on." },
    { t: 'p', text: "A song ended. There was a breath of dead air, and a mic opened close on somebody’s chair creaking, and then her voice came up on the overnight, the station ID at the top of the hour, in the booth voice, as if nothing had happened to her all evening." },
    { t: 'p', text: "He wound the Hamilton while she said it. Twenty turns, at ten, by her ID. He had let ten o’clock go by the night before. Not tonight." },
    { t: 'choice', id: 's6e04m10_twelve', style: 'phone', app: 'sms', thread: 'Doug', time: 'Wed 10:04 PM', prompt: "Her voice on the clock radio.", options: [
      { tag: 'Twelve', text: "*twelve.*", sms: "twelve.",
        fx: { flag: { s6e4Twelve: 'twelve' }, log: "Wed Sep 22. Piper's overnight shift came up on my clock radio. I texted her: twelve." },
        blocks: [
          { t: 'p', text: "Eleven people, she always said, and a guy in Ellettsville. He had always taken the guy to be one of the eleven. Tonight there were twelve." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
            { from: 'Doug', text: "doug says don’t flatter the talent", time: 'Wed 10:08 PM' }
          ] },
          { t: 'p', text: "It came between two songs. On the radio, a second later, she said the name of the next band a fraction slower than she needed to, as a person smiles while speaking." }
        ] },
      { tag: 'Good lap', text: "*good lap.*", sms: "good lap.",
        fx: { flag: { s6e4Twelve: 'lap' }, log: "Wed Sep 22. Piper's overnight shift came up on my clock radio. I texted her: good lap." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
            { from: 'Doug', text: "track’s not closed yet lambda. i have three hours", time: 'Wed 10:08 PM' }
          ] },
          { t: 'p', text: "It came between two songs. He lay on his back with the phone on his chest and the radio on low, and listened to her start the first of the three." }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "11:35 PM" },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Wed 11:35 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "He was on his bed with the four sheets on his chest. The planner was in a manila envelope on the desk, and the clock radio was still on low, on the student station." },
    { t: 'p', text: "“I am in my room, and the door is shut,” she said. “I have the end. Listen.”" },
    { t: 'p', text: "She read it as she always did, with no expression at all, so that the sentences had to stand on their own feet." },
    { t: 'p', text: "“‘It is good to have a date. A date can be written on things. When the recovery reaches Hamilton County it will find the date waiting for it, and somebody will show it where to sign.’”" },
    { t: 'p', text: "A song ended on the radio. A girl’s voice came on, close to the microphone, and gave the name of the band and the hour." },
    { t: 'p', text: "“That’s right,” he said. “It’s right now.”" },
    { t: 'p', text: "“It is. I knew it when I had the word *sign*.” He heard her pencil go down on wood. There was a pause. “You have the wireless on.”" },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "“Mm.”" },
    { t: 'p', text: "She did not ask whose shift it was. She did not ask anything. She listened to it with him for the length of one sentence, from up Jordan and across." },
    { t: 'p', text: "“Goodnight,” he said." },
    { t: 'p', text: "As a rule she said it first, and went. Tonight there was a second of nothing. “Goodnight,” she said, second, for once. She stayed on the line a breath after it." }
  ],
  next: 'side_door'
})
