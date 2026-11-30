PART('pyle_sidewalk', {
  title: "A Door",
  location: "Seventh Street · Ernie Pyle Hall to the Union",
  time: "Thu Sep 3, 2009 · 3:50 PM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'if', cond: "has('seminar')", then: [
      { t: 'p', text: "He was coming from Lowell’s office hours in Ballantine with a drop/add slip in his back pocket, signed, and an office to find before five that would make it true. He had checked the pocket twice on the stairs. It was a piece of paper. He was carrying it like an egg." }
    ], else: [
      { t: 'p', text: "He was walking to the Union with a paperback in his bag that did not belong to him. E. H. Carr, *What Is History?*, another man’s handwriting in every margin. He had meant to give it back on Monday. He had meant it again on Wednesday. It was Thursday, and the book had now been to more of his classes than some of the people enrolled in them." }
    ] },
    { t: 'p', text: "Seventh Street at ten to four was everyone going somewhere: bikes, a bus, a kid sprinting with a trombone case. He saw her because she was the one thing on the block that wasn’t." },
    { t: 'p', text: "He knew her from behind, which he would not have guessed about himself. The jacket over the arm. The posture, like a bookmark. She was standing at the bottom of three limestone steps with a stack of newspapers under her elbow and one foot up, and all of her weight on the other foot." },
    { t: 'p', text: "A catcher knows that. A runner with a lead off first and his weight on the back leg is going nowhere; he hasn’t decided, and he is waiting for somebody to decide it for him. Wes looked where she was looking. It was a door." },
    { t: 'p', text: "He could have kept walking. He said her name instead, at about the volume you would use in a library." },
    { t: 'p', text: "She turned, and by the end of the turn she was finished: hair, pearls, the papers squared, the mouth at public width. It took less time than the turn did. He had seen it once before, on a fire escape, when a door banged." },
    { t: 'p', text: "“Kincaid. You’re a long way from a spreadsheet.”" },
    { t: 'p', text: "“They let us out for exercise.”" },
    { t: 'p', text: "“I’m meeting Bernie at the Union at four-ten,” she said." },
    { t: 'p', text: "Nobody had asked. His eyes went to his wrist before he could stop them: 3:51. Nineteen minutes, then, to walk a hundred and fifty feet. She had done this on the stairs, too, and looked the same: perfectly easy, like a table set for company." },
    { t: 'p', text: "Over the door behind her, cut into the stone: ERNIE PYLE HALL." },
    { t: 'p', text: "He knew who that was. Of course he did. A small man from Dana, Indiana, who wrote about infantrymen the way you would write about the neighbors, and was killed by a machine gun on an island nobody could find, with the war nearly over." },
    { t: 'p', text: "He looked at exits. He had for a long time. He had never seen anyone look like that at a way in." },
    { t: 'choice', id: 'e2c5_pyle', style: 'dialogue', prompt: "She is looking at a door.", options: [
      { tag: 'Let it stand', text: "Don’t ask. “Then you’ve got twenty minutes. Walk?”",
        fx: { stat: { 'caroline.trust': 2, 'caroline.bond': 1 }, flag: { pyle: 'silent' }, log: "Found Caroline Whitlock outside Ernie Pyle Hall." },
        blocks: [
          { t: 'p', text: "She had the next sentence ready. He could see it sitting in her mouth, fully punctuated, and he watched it find that it had nowhere to go." },
          { t: 'p', text: "A breath. “…Walk.”" },
          { t: 'p', text: "They walked. Three steps on, to the sidewalk ahead of her: “You’re not going to ask.”" },
          { t: 'p', text: "“No.”" },
          { t: 'p', text: "“Why not?”" },
          { t: 'p', text: "“You’d tell me the time again.”" },
          { t: 'p', text: "She stopped walking. A bicycle went around them, annoyed. Then she started again, and for the length of that building and the next one she said nothing at all, which from her was a speech." }
        ] },
      { tag: 'Ask', text: "“What’s in the building?”",
        fx: { stat: { 'caroline.tension': 2, 'caroline.trust': -1 }, flag: { pyle: 'asked' }, log: "Found Caroline Whitlock outside Ernie Pyle Hall." },
        blocks: [
          { t: 'p', text: "“Journalists, presumably. It’s named for one.”" },
          { t: 'p', text: "“Ernie Pyle. Dana, Indiana. He left here a semester short of graduating.”" },
          { t: 'p', text: "“I *know* who Ernie Pyle is, Kincaid.”" },
          { t: 'p', text: "It came out with real heat in it, like a palm landing flat on a table. She heard it. So did he. The inside of her left cheek went hard, and when she spoke again she had a foil in her hand." },
          { t: 'p', text: "“He left for a paper in La Porte. Then Washington. He wrote the first aviation column in the country.”" },
          { t: 'p', text: "“Killed on Ie Shima. April of forty-five.”" },
          { t: 'p', text: "“The eighteenth.”" },
          { t: 'p', text: "She had him by a date, and collected it. Neither of them mentioned that he had asked one question and she had answered six others. They started walking, because to go on standing in front of that door would have been an answer." }
        ] },
      { tag: 'A job', text: "Give her a door. “They’ve got his things in a case in there, I think. I’ve been meaning to look. You could come hold the door.”",
        fx: { stat: { 'caroline.tension': 1, 'caroline.trust': 1, 'caroline.bond': 1 }, flag: { pyle: 'door' }, log: "Found Caroline Whitlock outside Ernie Pyle Hall." },
        blocks: [
          { t: 'p', text: "He watched her see it, the whole move, start to finish: a reason that wasn’t hers, handed over as if it were nothing, so that she could walk through on somebody else’s errand." },
          { t: 'p', text: "“I’ve seen that one,” she said. “Last time it had Bernie’s name on it.” Her head tipped a few degrees. “That’s very smooth. Does it always work?”" },
          { t: 'p', text: "*Seen*, she had said. Not *heard about*. He noticed the verb and let it go by." },
          { t: 'p', text: "“Twice so far.”" },
          { t: 'p', text: "“That’s presumptuous.” She gave the door a long look, the look you give a horse you have been told is gentle. “Not today.”" },
          { t: 'p', text: "“Okay.”" },
          { t: 'p', text: "“Ask me again in a week.”" },
          { t: 'p', text: "“I don’t have your number.”" },
          { t: 'p', text: "“Then you’ll have to find me.”" },
          { t: 'p', text: "It was his own line. He had said it to her on a steel stair eight days ago, and she had kept it somewhere, in good condition, and handed it back with the tag still on. She was already walking." }
        ] }
    ] },
    { t: 'p', text: "Fifty yards of Seventh Street, in daylight, side by side. It was the first time they had ever been in motion together; until now they had been furniture. He shortened his step. She saw him do it and lengthened hers, out of spite, and they settled at a pace that belonged to neither of them. There was a foot of air between a waxed sleeve and his arm. It stayed a foot. He was aware of it the way you are aware of a step that isn’t there." },
    { t: 'p', text: "She took the top paper off her stack, shook it open one-handed, and read him the front page in a voice he remembered from a fire escape." },
    { t: 'p', text: "“‘Area University Begins Semester; Parking Still Bad.’”" },
    { t: 'p', text: "“It doesn’t say that.”" },
    { t: 'p', text: "“It’s what it means. I’ve translated.” She ran her eye down a column. “There’s a comma splice in the second graf.”" },
    { t: 'p', text: "“The second what?”" },
    { t: 'p', text: "The cheek. “Paragraph.” The paper was folded and back under her arm in one motion, like a card going up a sleeve. He put the word with the time." },
    { t: 'p', text: "“That’s five,” he said. “Your father reads four.”" },
    { t: 'p', text: "Half a step where her heel came down a little late. “You retained that.”" },
    { t: 'p', text: "“You said it out loud.”" },
    { t: 'p', text: "“I did say it out loud.” She seemed to be deciding whether she minded being quoted accurately, and to be finding, with some irritation, that she did not. “The fifth is local color.”" },
    { t: 'p', text: "A boy in a hunter-green ZETA CHI PHILANTHROPY shirt came the other way and lit up from twenty feet. “Caroline! Tell Reid we need him Saturday.”" },
    { t: 'p', text: "“I’ll tell him. Hi, Brooks. How’s the ankle?” The silver one, exactly the right length; the boy went on down Seventh Street an inch taller, and she had not broken stride or moved one degree nearer to or farther from the person walking beside her."},
    { t: 'p', text: "“The football team opens tonight,” he said, to give her something to hit." },
    { t: 'p', text: "“Against whom?”" },
    { t: 'p', text: "“Eastern Kentucky.”" },
    { t: 'p', text: "“Is that a school or a direction?”" },
    { t: 'p', text: "“It’s the Colonels. My floor’s going painted. One letter a chest. They’re spelling HOOSIER and they’ve got six guys.”" },
    { t: 'p', text: "She made a sound. It was the first half of a goose, and she got it turned into a cough with the speed of long practice, and looked across the street at a parking meter until it had passed. “Area Men Short One Letter,” she told the meter." },
    { t: 'p', text: "“They’re going to ask me.”" },
    { t: 'p', text: "“And?”" },
    { t: 'p', text: "“I haven’t decided.”" },
    { t: 'p', text: "That got him a look, sidelong, brief, and very nearly friendly. It was her sentence, and she knew what he was doing with it." },
    { t: 'p', text: "Ten yards from the Union she said, to the doors ahead of them: “You never did come find me. Thursday.”" },
    { t: 'p', text: "“You said you hadn’t decided.”" },
    { t: 'p', text: "“I hadn’t.”" },
    { t: 'p', text: "“And?”" },
    { t: 'p', text: "“I’m still not sure I have.” A step. “I’m noticing it’s been a week.”" },
    { t: 'p', text: "A week. She had counted it. So had he. A bus went by and took a while about it." },
    { t: 'p', text: "At the Union doors she stopped." },
    { t: 'p', text: "Bernie was not there. Bernie was not on the steps, or on the bench, or coming up the walk in a gray hoodie, because Bernie had never been coming. Wes did not look around for her. He did not check the bench or the watch. He kept his eyes where they were, which was on Caroline Whitlock, and he watched her notice that he hadn’t." },
    { t: 'p', text: "It went on a second longer than either of them had planned for. Somebody held the door, gave up, and let it go." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "She went in. The door closed on a white blouse and five newspapers, and the glass gave him back the street." },
    { t: 'if', cond: "f.pyle === 'silent'", then: [
      { t: 'p', text: "He stood there with an entire building’s worth of question, and the odd, clean feeling of having put it down. He had not known he could do that. He was not sure anyone had ever let him." }
    ], else: [
      { t: 'if', cond: "f.pyle === 'asked'", then: [
        { t: 'p', text: "He stood there with an entire building’s worth of question. He had asked it, out loud, in daylight, and had been told about La Porte. The eighteenth of April. He would have bet his car she had not needed to look that up." }
      ], else: [
        { t: 'p', text: "He stood there with an entire building’s worth of question and a date to ask it by. A week. He looked back down Seventh Street at three steps and a brass handle, the way you look at a house when you have been told someone you know lives there." }
      ] }
    ] }
  ],
  next: 'eku_night'
});
