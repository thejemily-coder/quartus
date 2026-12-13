// S5E06 one_ten — "One-Ten" — TIER-1 (Wes/Caroline, by phone). CALL #129 (user Q2 ADDENDUM: the late Friday call, on the counter).
// Sat Aug 7, 2010, 1:10 – 1:50 AM CDT. Rhett's area-way steps on Sheffield; a bedroom in Lake Forest (heard only).
// SEAM (bad_romance): the phone is already ringing in his hand on Rhett's floor; this opens on the steps.
// E6 READ s5e6Stand (sc 16, c6: near | north | fountain): "You danced." On 'near' she SAW it (one chorus); on 'north' and 'fountain' she
//   did not see it and has it from Reid in the car. ONE if-block, both written. In all: Reid's one reported phrase (*Brother K's doing fine.*).
// He asks her NOTHING (not one question mark of his on the page). She asks nothing: not who, not where the girl is now. No name is offered.
// Her "Wes": #1 of the visit ("Go to sleep, Wes."). NOT "Good night, Wes." (the gate's). NOT "I did not enquire." (the hill's).
// NEVER: the promise; Freya's name; the gate kiss told (ONE interior line marks that he carries it; rule four: she asks nothing);
//   any account of the car beyond Reid's phrase. NO reference to her Friday words ("I hate this. That is all. I wished it said.");
//   Saturday is set HERE (the ten-forty; the gate), not on the blanket.
// fx: calls.count +1 (-> 129); caroline.jealous +1 (guarded at 30). Flags: s5FridayCall.
PART('one_ten', {
  title: "One-Ten",
  location: "Chicago · Sheffield Avenue, the area-way steps",
  time: 'Sat Aug 7, 2010 · 1:10 AM CDT',
  pov: 'wes',
  heat: 3,
  blocks: [
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Sat 1:10 AM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, flag: { s5FridayCall: true } } },
    { t: 'p', text: "He got over Teo’s legs with it lit against his chest, and out the door, and up the four concrete steps to the pavement. Sheffield was empty and still warm. A train went over on the Brown Line, two blocks west, with nobody in it." },
    { t: 'p', text: "“Corrections.”" },
    { t: 'p', text: "“Desk.” She was whispering. “The house is asleep. I am under a blanket with this, like a child with a torch. I was returned at midnight. He has a tee time at seven-forty and has gone home to be worthy of it.”" },
    { t: 'p', text: "That was all of Reid there was. It came from her, as a timetable, and he let it go by." },
    { t: 'p', text: "He sat down on the top step. He could hear her breathing, and behind it a clock with a pendulum, in a hall." },
    { t: 'p', text: "“You danced,” said Caroline." },
    { t: 'p', text: "“I danced.”" },
    // E6 READ (s5e6Stand): on 'near' she saw it; otherwise it was brought to her in the car. One if-block; both written.
    { t: 'if', cond: "f.s5e6Stand === 'near'", then: [
      { t: 'p', text: "“I am told that it was competent. I was told so for the length of the Edens Expressway, by a man who had watched it over a hundred heads and was as proud as if he had taught you. *Brother K’s doing fine.* He said that four times.” The whisper was quite level. “I saw it for myself, as it happens. I should like it entered that I looked for one chorus, and then did not look.”" }
    ], else: [
      { t: 'p', text: "“I am told that it was competent. I was not there to see it. I was at the wrong concert, and the news was brought to me in a car, by a man who had it on no evidence whatever and was as proud as if he had taught you. *Brother K’s doing fine.* He said that four times.” The whisper was quite level. “I should like it entered that I did not ask him one thing about it, and that I listened to every word.”" }
    ] },
    { t: 'p', text: "“Entered.”" },
    { t: 'p', text: "“You are smiling. I can hear it. Stop.”" },
    { t: 'p', text: "“I’m not doing anything.”" },
    { t: 'p', text: "“You are sitting on a curb in Lakeview being pleased that it was noticed.” There was a small sound, pushed down into a pillow, that was nearly a laugh. “I am pleased that you are pleased. I find that I am also rather cross about it, and I have nobody to send the bill to.”" },
    { t: 'if', cond: "s['caroline.jealous'] < 30", then: [ { t: 'set', fx: { stat: { 'caroline.jealous': 1 } } } ] },
    { t: 'p', text: "She did not ask who. She did not ask where the girl had got to, or how a person went from a dance to a telephone on a step. He had seven numerals on the back of his hand under the street light. She had watched every one of them go on. She left them where they were. She did not ask what else there had been, either. There had been one thing else, at a gate, and by the rule the two of them kept it was his to carry and not hers to be handed." },
    { t: 'p', text: "There were things he did not ask, and they stood in a row. He did not ask how the car had been. He did not ask if she was all right, in a house with a pendulum in it. He did not ask what she was going to do. He looked at them, one after another, as he might have looked at tools he had been told not to pick up. He said what he had instead." },
    { t: 'p', text: "“I’m on a floor. Strand has a drain.”" },
    { t: 'p', text: "“I have a canopy. It was put up when I was nine and nobody has had the courage to take it down. It is ridiculous.” She let her breath go. “I should rather have the drain.”" },
    { t: 'p', text: "“Sully went home on the train. A hundred and seventy-five, done.”" },
    { t: 'p', text: "“Then the day had one sound result in it. Tell him that the desk counted along.” A board creaked somewhere in her house, and she waited it out. “He gave you his lemonade to hold. I saw that. I thought it the kindest thing done on that blanket all afternoon, and I include my own manners.”" },
    { t: 'p', text: "A cab went by, slowly, with its light on, and found nobody. He turned his hand over so that the numerals were against his knee." },
    { t: 'p', text: "“I had a good night,” he said. “I’m having a better one tomorrow.”" },
    { t: 'p', text: "He had not meant it as anything but true. The line went quiet. The pendulum went on in its hall, and for the length of five or six strokes there was no desk on the other end, and no Whitlock, and nobody who had sat on the far side of a blanket all afternoon. There was a girl under a canopy, not saying anything." },
    { t: 'p', text: "When she spoke she had most of the voice back, and none of the distance." },
    { t: 'p', text: "“The ten-forty. It gets in at eleven forty-six. You are not to meet the train. Meet the gate.” She took a breath. “I intend to walk up to you in front of people.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“Go to sleep, Wes.”" },
    { t: 'p', text: "She was gone before he could say good night. He knew what that was. She did it when the last thing said had been the real one and she did not trust the next." },
    { t: 'p', text: "He sat a while longer on the step. He was tired, and a little drunk yet, and his feet hurt, and he could not remember when he had last felt so well. Down the area-way the dehumidifier ran, and through the door Rhett Strand was snoring like a man of property. He went down and got back over Teo’s legs and lay on the floor with the telephone on his chest. It was ten hours until the eleven forty-six." }
  ],
  next: 'untagged'
});
