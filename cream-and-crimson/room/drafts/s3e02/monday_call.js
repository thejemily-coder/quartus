// S3E02 monday_call — TIER-1. No Caroline meter moves (ruling 6). calls.count 7 -> 8. Flag: monRecord.
// The locked "Statement." option is displayed on every road. The friend-back refrain is used here, once.
PART('monday_call', {
  title: "One Wrong",
  location: "Briscoe Quad, the north stairs · Read Center, the east stair (heard)",
  time: 'Mon Jan 18, 2010 · 10:15 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: '10:15 PM' }
    ] },
    { t: 'p', text: "He was on the step with the penny when it rang. He had been there since ten, with the Caulaincourt open on his knee, on the theory that a man could read anywhere." },
    { t: 'p', text: "There had been no classes, and the building had the loose sound of a holiday in it. Doors stood open. Somebody on three was frying something he was not allowed to fry. It was a quarter past ten, which was a new hour. She had not used that one before." },
    { t: 'p', text: "“The desk has twelve minutes and a duster.”" },
    { t: 'p', text: "It was her stair. He heard the concrete and the ventilator, and the fire door that never quite shut." },
    { t: 'p', text: "“It’s a quarter past ten.”" },
    { t: 'p', text: "“The desk had study hours until ten. It studied. I’d like that noted, since nobody in that house will believe it.”" },
    { t: 'p', text: "“Noted. A duster.”" },
    { t: 'p', text: "“The paddle has a successor. The desk has been assigned the lower landing, Saturdays, by Miss Blanton, from a clipboard, with every appearance of regret.”" },
    { t: 'p', text: "“Is it a good duster?”" },
    { t: 'p', text: "“It is feathers on a stick, Kincaid. It was put into my hand by a woman with a towel over her arm, who said, ‘Corners, dear. They look at the corners.’ I have been wondering since supper who *they* are.”" },
    { t: 'p', text: "“Alumnae.”" },
    { t: 'p', text: "“That is the desk’s guess. It has met several. They would.” The ventilator. “I tested it on the newel post. It moves dust from one place to a nearby place. I am told that is the trade.”" },
    { t: 'p', text: "“And the examination?”" },
    { t: 'p', text: "“The desk sat its examination. Thirty-nine of forty. It will not be saying which.”" },
    { t: 'if', cond: "f.quiz2005 === 'caught'", then: [
      { t: 'p', text: "He did not ask which. He had a guess, and he kept it under his thumb." }
    ], else: [
      { t: 'p', text: "He did not ask which." }
    ] },
    { t: 'p', text: "“Thirty-nine’s a good paper.”" },
    { t: 'p', text: "“It is the best paper in the room. The desk takes no pleasure in it, and has learned not to say so on this telephone.”" },
    { t: 'p', text: "“Entered as a lie.”" },
    { t: 'p', text: "“Thank you. The song was not graded. The desk would like it known that it would have passed the song.”" },
    { t: 'p', text: "“With the hand motions?”" },
    { t: 'p', text: "“With all of them. I’d sooner you did not picture it.”" },
    { t: 'p', text: "“And the fork?”" },
    { t: 'p', text: "“The desk answered as the handbook has it and appended a note. The note came back with a check mark beside it. I do not know what a check mark means on a note. I have chosen to take it as surrender.”" },
    { t: 'if', cond: "f.examSendoff === 'eightyfour'", then: [
      { t: 'p', text: "“Did you open with it?”" },
      { t: 'p', text: "“It was question thirty-one. The desk turned to thirty-one, did it first and went back to the top. Advice is to be taken as given.”" }
    ] },
    { t: 'p', text: "He was still picturing the hand motions. He said nothing about that, and she went on to the schedule. She gave it as she gave everything, by the clock, and it did not slow down for any of the stations." },
    { t: 'p', text: "“Four o’clock, the examination, in pencil, on a tablecloth. Five-forty, supper. A casserole the color of the carpet. I do not say that to be unkind to the casserole; somebody had plainly matched them. Six-thirty, a sing. Eleven songs, and one of them is about a lamb and has a descant. Seven-ten, assignments, read on the stairs. Miss Travers has the kitchen and is the only one of us who knows how a kitchen works. She asked where the knives were kept and there was a silence. Miss Kowalczyk has been given the porch, which is where she already lives.”" },
    { t: 'p', text: "“Did they give you the pencil?”" },
    { t: 'p', text: "“They issued one. It had been sharpened at both ends, which I thought showed a want of confidence in us.”" },
    { t: 'p', text: "“And Kowalczyk. Did she take it well?”" },
    { t: 'p', text: "“She bowed. It was the best thing anybody did all evening.” The ventilator cycled. “Next Sunday is the staircase. Every composite, every face, by year. The desk is to dust what it is to memorize. It is the only efficient thing that house has ever done.”" },
    { t: 'p', text: "He laughed. It got away from him and went up the well, and on five a door opened to see what it was, and shut again. She let the beat go by." },
    { t: 'p', text: "“And the source. Four days. One item; the desk is still rationing.”" },
    { t: 'p', text: "Four days. He had them. There had been a staircase, and a square of sidewalk, and a side door with a light over it. There had been a Sunday that ran long. He turned them over. He found that he did not have a word for what they came to, and the desk was a place where you brought the word." },
    { t: 'choice', id: 'e2c13_weekend', style: 'dialogue', prompt: "*Four days. One item.*", options: [
      { tag: 'Desk', text: "The porch at dusk.",
        fx: { flag: { monRecord: 'porch' }, log: "Monday. Twelve minutes and a duster." },
        blocks: [
          { t: 'p', text: "“Saturday. They initiated the class at dusk. I did the walk first, end to end. Then the door shut and the windows went over to candles, one at a time.”" },
          { t: 'p', text: "“And the source?”" },
          { t: 'if', cond: "f.initWatched === 'stayed'", then: [
            { t: 'p', text: "“On the rail, with the dog. The dog had a tie on.”" },
            { t: 'p', text: "“Naturally.”" },
            { t: 'p', text: "“They sang. In Latin.”" },
            { t: 'p', text: "“Was it good Latin.”" },
            { t: 'p', text: "“I wasn’t supposed to hear it.”" },
            { t: 'p', text: "“Then the desk did not ask.”" }
          ], else: [
            { t: 'if', cond: "f.initWatched === 'walked'", then: [
              { t: 'p', text: "“Walked the block. The dog came. I got back for the last line of something, from the sidewalk, and then it was quiet.”" },
              { t: 'p', text: "“Then the source had the notice and not the performance. It is often the better seat.”" }
            ], else: [
              { t: 'p', text: "“Hung up the shovel and went home. They came and found me after. Two of them, in ties, in the lounge. They’d been to the porch first.”" },
              { t: 'p', text: "“In ties, on a Saturday. Then they wanted it witnessed, and went and found a witness.”" }
            ] }
          ] },
          { t: 'p', text: "“Sully’s a brother. I asked him how it was. He said, ‘It’s a lot of standing.’”" },
          { t: 'p', text: "“That is the most accurate account of a ceremony the desk has ever been given. Were they happy?”" },
          { t: 'p', text: "“They were.”" },
          { t: 'p', text: "“Enter that. The desk would like a happy thing entered against a Saturday.”" },
          { t: 'p', text: "“Entered.”" },
          { t: 'p', text: "“And the walk?”" },
          { t: 'p', text: "“Down to concrete.”" },
          { t: 'p', text: "“The desk expected nothing else of it.”" }
        ] },
      { tag: 'Desk', text: "The Colts.",
        fx: { flag: { monRecord: 'colts' }, log: "Monday. Twelve minutes and a duster." },
        blocks: [
          { t: 'p', text: "“Twenty to three.”" },
          { t: 'p', text: "“The desk was told. A football team has won and a state is behaving accordingly.”" },
          { t: 'if', cond: "chose('e2m6_teddy', 1)", then: [
            { t: 'p', text: "“My father said ‘Hm’ five times.”" }
          ], else: [
            { t: 'p', text: "“My father said ‘Hm’ four times.”" }
          ] },
          { t: 'p', text: "She laughed. It was the real one, the private one, and the stair on her end kept some of it." },
          { t: 'if', cond: "chose('e2m6_teddy', 1)", then: [
            { t: 'p', text: "“Five. Then it was a very good game. The desk withdraws its indifference for one night only.”" }
          ], else: [
            { t: 'p', text: "“Four. Then it was a very good game. The desk withdraws its indifference for one night only.”" }
          ] },
          { t: 'p', text: "“Teddy counted.”" },
          { t: 'p', text: "“Of course he did. Somebody in that house had to keep the book.”" },
          { t: 'p', text: "“He’s got them winning the whole thing. There’s a bracket.”" },
          { t: 'p', text: "“Then forward the bracket. The desk will check his arithmetic and nothing else.”" }
        ] },
      { tag: 'Desk', text: "Mr. Zhou’s motion.",
        fx: { flag: { monRecord: 'lincoln' }, log: "Monday. Twelve minutes and a duster." },
        blocks: [
          { t: 'p', text: "“Mr. Zhou wishes to hold an exchange.”" },
          { t: 'p', text: "“With whom.”" },
          { t: 'p', text: "“A floor of comparable standing.”" },
          { t: 'p', text: "“There is no such floor.”" },
          { t: 'p', text: "“It’s in committee.”" },
          { t: 'p', text: "“He is the committee.”" },
          { t: 'p', text: "“He is.”" },
          { t: 'p', text: "“Then it will pass. Tell him the Ambassador sends regrets in advance and would like the minutes.”" },
          { t: 'p', text: "“He’s defined the term. It ends ‘with snacks.’”" },
          { t: 'p', text: "“Then it is a better definition than the handbook’s. Ours ends ‘by midnight.’”" },
          { t: 'p', text: "“There’s a budget. It’s in rice.”" },
          { t: 'p', text: "“Then it is the soundest budget on this campus. The desk has seen the others.”" }
        ] },
      { text: "“Statement.”", cond: "false",
        lockedHint: "There is nothing to state. A kiss and a Sunday are not a status. When it is one, the desk will have it first." }
    ] },
    { t: 'p', text: "She did not ask for a second item. He did not offer one. Everything he had given her was so. It generally was, with her, and it had never once been work." },
    { t: 'if', cond: "f.minuteWhy === 'said'", then: [
      { t: 'p', text: "“The desk has had no further scores reported,” she said. “It assumes there were none or that they were worse.”" },
      { t: 'p', text: "“No comment.”" },
      { t: 'p', text: "“Good. The source is learning that, too.”" }
    ] },
    { t: 'p', text: "Somewhere below her a cart went along a corridor on one bad wheel." },
    { t: 'p', text: "“The landing is to be done by nine. On Saturdays. The desk has not seen nine on a Saturday from the upright side since it was twelve.”" },
    { t: 'p', text: "“I’ve seen it. It’s mostly shoveling.”" },
    { t: 'p', text: "“Then we shall each have an implement. Yours has a number. Mine, I’m told, is shared.”" },
    { t: 'p', text: "“Ask them to issue it. You initial a sheet.”" },
    { t: 'p', text: "“I have drafted the sheet. It has a line for condition on return.”" },
    { t: 'p', text: "“What’ll you put?”" },
    { t: 'p', text: "“‘Feathered.’” A page turned. “That’s twelve.”" },
    { t: 'p', text: "He looked at the Hamilton." },
    { t: 'p', text: "“It’s eleven.”" },
    { t: 'p', text: "“The desk rounds up. Good night, Kincaid.”" },
    { t: 'p', text: "“Good night, Whitlock.”" },
    { t: 'p', text: "The clasp clicked, and the line went." },
    { t: 'beat', text: "*11:09*" },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "He sat a moment on the step. The bulb hummed in its cage. On three the frying had been found out; a smoke detector gave one short opinion and was fanned quiet with a towel. The Caulaincourt had shut itself on his knee, and he had lost the page." },
    { t: 'p', text: "It was still a good thing to have a friend back. He had thought so a week ago today, on a porch, with a shovel in his hands. Nothing in the week had changed it." },
    { t: 'p', text: "He went up to four. He set the alarm for five, and put the phone on the desk, face up." }
  ],
  next: 'tag_clipboard'
});
