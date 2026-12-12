// S5E03 first_day — "Lanyard" — TIER-1 (Wes/Caroline). CALL #104. The Kincaids' back step, Carmel.
// Tue Jun 1, 11:50 PM EDT. Stamp: EIGHT DAYS EARLIER. Heat 2.
// Her first day at the Loop firm, in order: the train, the lobby, the lanyard photograph ("appears to be apologizing").
// Filing and listening. Politics (C's items only): Kirk's record and the Giannoulias bank, "two halves of the same lunch";
// the crew's version (Beto's radio, Garland's opinion of everybody; no spill, no Arkansas: those are E's).
// Bernie one-liner (postcard from Ferdinand). The other thing "has acquired a street." To the face. m2 s5e03m2_lanyard.
// The tenth: nine days; the planner's line stands; "the trains run." Close on "Wes."
// NEVER: the firm's name; the arranger; the byline; Marisol Tran; SPENT closers; her asking about his evenings.
// fx: calls.count +1 (-> 104).
PART('first_day', {
  title: "Lanyard",
  location: "Carmel · the Kincaids’ back step",
  time: 'Tue Jun 1, 2010 · 11:50 PM EDT',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'card', kind: 'time', text: "EIGHT DAYS EARLIER" },
    { t: 'p', text: "The step was still warm from the day. It held heat the way the slab did, long after the sun had quit on it, and he sat on it in clean socks with his boots on the mat behind him and his hands hanging off his knees. They had stopped hurting around Saturday. Now they only reported." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Tue 11:50 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "“Kincaid. I am employed.”" },
    { t: 'p', text: "“How was it?”" },
    { t: 'p', text: "“In order. You will want it in order.” She was in a room with a door; he could hear that the door was shut. “The six-fifty-two from Lake Forest, which is a train full of men who have each read the same newspaper and do not discuss it. Fifty-one minutes. Then a station, and a bridge over the river, and then a lobby with a good deal more marble in it than the purpose requires. A man at a desk in the lobby looked at my lanyard and then at me, to see whether we agreed.”" },
    { t: 'p', text: "“Did you?”" },
    { t: 'p', text: "“He allowed it. It was a near thing. In the photograph I appear to be apologizing.”" },
    { t: 'p', text: "He laughed, quietly, because of the windows. Upstairs his mother’s light was still on." },
    { t: 'choice', id: 's5e03m2_lanyard', style: 'dialogue', prompt: "*She had given him the day in order. There was a question at the end of it.*", options: [
      { tag: 'The photo', text: "“Apologizing for what?”",
        fx: { flag: { s5e3Lanyard: 'photo' }, log: "Tue Jun 1, call #104. Her first day in the Loop. I asked about the lanyard photograph." },
        blocks: [
          { t: 'p', text: "“I have been studying it on the train, to find out. I believe it is for the lanyard. One does not like to be worn round anyone’s neck on a first meeting.” A pause. “The woman with the camera said *chin up* and I put it up and she said *not that far.* I have lived nineteen years without being told my chin goes too far. I find it a very specific failure. I may submit it to the drawer.”" }
        ] },
      { tag: 'The work', text: "“What’s the work?”",
        fx: { flag: { s5e3Lanyard: 'work' }, log: "Tue Jun 1, call #104. Her first day in the Loop. I asked what the work was." },
        blocks: [
          { t: 'p', text: "“Filing and listening. In that order, and then the other way round.” She considered it. “I am put in a room at the end of a table where men decide things, and afterward I am given the paper that says what they decided, and I put it where it goes. It is very restful. Nobody asks me anything. It is the first time since I was eleven that a room has had no interest at all in what I think, and I find I can hear a great deal more in it.”" },
          { t: 'p', text: "“That sounds like a job somebody’d pay you for twice.”" },
          { t: 'p', text: "“They are paying me for it once. The second is my own affair.”" }
        ] },
      { tag: 'Whose', text: "“Whose kindness was it?”",
        fx: { flag: { s5e3Lanyard: 'whose' }, log: "Tue Jun 1, call #104. Her first day in the Loop. I asked whose kindness got her the job. She didn't say, and she wasn't cross." },
        blocks: [
          { t: 'p', text: "There was a short silence, not an unfriendly one." },
          { t: 'p', text: "“That is a fair question and the desk is not going to file it,” she said, “and it is not cross with you for asking. It would be cross if you had not.”" }
        ] }
    ] },
    { t: 'p', text: "“And your day,” she said. “From the field.”" },
    { t: 'p', text: "“Wire. Ninety-one on the slab by eleven. Walt let me run a whole mat by myself and didn’t look at it till the end.”" },
    { t: 'p', text: "“And when he looked.”" },
    { t: 'p', text: "“He said, *All right.* And walked off.”" },
    { t: 'p', text: "“Then you have been decorated. I know the form. My father says *Fine* to the newspaper when it has agreed with him.”" },
    { t: 'p', text: "“What’s the elevator talking about? Up there.”" },
    { t: 'p', text: "“The Senate. Nothing else. A man from up here, from along the lake, who has been obliged to correct his own war record in several particulars, in public, with a little card. And the other man, whose family’s bank was closed in April by the people who close banks.” She said it as if reading two items off the same page. “At lunch the men at my end of the table had the first half, and the men at the other end had the second, and they passed them up and down with the rolls. I gather it is to be a choice between them in November. Nobody I sat with seemed to think it was much of one.”" },
    { t: 'p', text: "“Kirk and the bank guy.”" },
    { t: 'p', text: "“Mr. Kirk, and Mr. Giannoulias, and his late bank. The desk is neutral. It is neutral in the way a person is who has read both of them.”" },
    { t: 'p', text: "“Beto has a radio,” Wes said. “It sits on the cooler. He keeps it on a station out of Indianapolis that plays mostly accordion, and when the news comes on he turns it up. Garland’s position is that every one of them is lying and he’s not paying to find out which.”" },
    { t: 'p', text: "“That is a whole political philosophy.”" },
    { t: 'p', text: "“It saves him reading.”" },
    { t: 'p', text: "“It saves him a great deal. I envy Garland. I should like to see the Senate from the top of a cooler.” Paper moved, close to the phone. “The post. Bernie has written. A postcard from Ferdinand, with the monastery on the front, on its hill, looking down on everybody. On the back it says, *Ninety-one. Four of us to one fan. Still keeping score.* And a *B.*”" },
    { t: 'p', text: "“Ninety-one there too.”" },
    { t: 'p', text: "“It appears to be ninety-one wherever one is fond of anybody.” She did not stop on that. She went straight on past it, as if it had been put there by somebody else. “And the other thing.”" },
    { t: 'p', text: "He waited. He had learned to." },
    { t: 'p', text: "“The other thing has acquired a street,” said Caroline. “That is the whole of what the desk will say tonight.”" },
    { t: 'p', text: "He did not ask which street. There were three million people in that city and he had seen one day of it, in January, in a coat. Any street she named would only be a word to him. And she had not offered it, which was its own kind of answer, and he had stopped needing those spelled out sometime in May." },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“You will be told,” she said. “To the face. It is not a thing for a telephone. It would sound like nothing on a telephone, and it is not nothing, and I should hate to hear myself make it small.”" },
    { t: 'p', text: "The Hendersons’ sprinkler came on next door with a cough and began to tick across the dark. Somewhere down the cul-de-sac a garage door went up and nobody came out." },
    { t: 'p', text: "“Nine days,” he said." },
    { t: 'p', text: "“I have the planner open. The line is still through the eleventh and the twelfth. Nobody has written anything beside it. My mother has had three committees this week and not one of them has found its way into that square.” A breath. “There is a train back up to Lake Forest at a quarter past six, and one after that, and one after that. I looked. They run.”" },
    { t: 'p', text: "She did not say she was glad. She said the trains ran. He had been listening to her for a hundred and four calls, and he could hear the difference between a timetable and a timetable." },
    { t: 'p', text: "“I’ll be on time,” he said." },
    { t: 'p', text: "“You will be early and you will announce that you are late. I know the form.” The door on her end opened a crack; a woman’s voice said something about the lights. “Go to sleep. You have a mat in the morning and Mr. Walt is going to look at it.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "There was a little pause, the kind she had begun leaving at the end, as if to make sure he was still there to hear it." },
    { t: 'p', text: "“Wes.”" }
  ],
  next: 'the_wire'
});
