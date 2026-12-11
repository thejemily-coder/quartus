// S4E12 shorter_hours — "Confirmed" — TIER-1 (Wes/Caroline). CALL #95. Briscoe, the 4N north stair, third step.
// Thu May 6, 11:58 PM (1:38; the shortest real call since #88's 0:51, and the opposite of it). "Kincaid. The desk is confirming an
// appointment." Tomorrow, late, no hour ("declines to invent one"); "You are last on the list. That is not an order of importance."
// "You need bring nothing. Bring the half-sheet." (the unsigned race-week half-sheet in his wallet; "I owe a signature, and I pay in
// a good chair."; he has to think to remember). She closes cleanly: NO held line tonight.
// HIS LENS: the last item of business before a summer; a debt being cleared; people clear debts when they close an account.
// NEVER: "Wes"; why; the porch named as anything but "the house"; him telling her; warmth he can read. Flag: fridayConfirmed.
// Stats: calls.count +1 (-> 95).
PART('shorter_hours', {
  title: "Confirmed",
  location: "Briscoe Quad · the 4 North stairs",
  time: 'Thu May 6, 2010 · 11:58 PM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "Behind the fire door 4 North was still going, more quietly now: a last round of something in Teo’s room, a rice cooker clicking over to *warm*, Tanner explaining a thing to Juice that Juice had already understood. Wes had come out at ten to twelve and sat down on the third step with the door shut on all of it. He had not decided to. He had simply found himself there, at the hour, with the phone in his hand, the way a dog finds itself at the door at six." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Thu 11:58 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, flag: { fridayConfirmed: true } } },
    { t: 'p', text: "“Kincaid. The desk is confirming an appointment.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“Tomorrow. Late. I cannot give you an hour, and I decline to invent one.” She was not reading it off anything. He could hear that there was no list tonight. “It will be after everyone else has been said goodbye to. You are last on the list.” The smallest pause. “That is not an order of importance.”" },
    { t: 'p', text: "“I’ll be at the house.”" },
    { t: 'p', text: "“I know where you will be. I am confirming it, not arranging it.” Another pause, shorter. “You need bring nothing.”" },
    { t: 'p', text: "Then, before he could answer that:" },
    { t: 'p', text: "“Bring the half-sheet.”" },
    { t: 'p', text: "He had to think. It took him longer than it should have, and he knew it took too long, and could not make it go faster. There had been a good many half-sheets. The one from the last Tuesday of the sessions, which she had kept inside the back cover of the Hobsbawm. Whatever she had written on two nights ago at a table with no chair at the head of it. And one in his wallet, behind his license, soft at the folds by now: race week, her Item and his line under it, held out to her back on somebody’s lawn with *Would the desk sign this.* *That is once,* she had said. And three days later, in a grandstand, *I owe a signature, and I pay in a good chair.* He had carried it more than two weeks and she had never once asked for it." },
    { t: 'p', text: "“Okay,” he said. “I’ve got it.”" },
    { t: 'p', text: "“I know that you have.”" },
    { t: 'p', text: "There was a moment then where she might have said something else. He heard the place for it, the way you hear a step that is missing from a staircase you know. She did not use it." },
    { t: 'p', text: "“Good night, Kincaid.”" },
    { t: 'p', text: "“Night.”" },
    { t: 'p', text: "The line closed." },
    { t: 'p', text: "It closed at once. No two seconds, no six, no room at Read with a drawer in it. It closed the way a door closes when somebody on the other side has her whole hand flat against it. He did not hear it that way. He heard a call that had nothing left on it to hold open for." },
    { t: 'p', text: "One minute, thirty-eight seconds." },
    { t: 'p', text: "He sat on the step and turned the phone over in his hand. The last item of business before a summer. An appointment confirmed, a time she would not give, a half-sheet to be signed. She owed him a signature, and she was the kind of person who paid what she owed before she left a place. She would cross the street tomorrow night with the sweatshirt and a pen, and clear the one thing on the books with his name on it, and go home to Lake Forest with nothing outstanding. That was what people did when they closed an account. They did it nicely. They did it last, so it was the thing you remembered." },
    { t: 'p', text: "*You are last on the list.* He believed the first half of that. The second half he put down to manners." },
    { t: 'p', text: "Behind the door somebody laughed at something Tanner said, the whole floor at once, and he stayed where he was until it stopped." }
  ],
  next: 'move_out'
});
