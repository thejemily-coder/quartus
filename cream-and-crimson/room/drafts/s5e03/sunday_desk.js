// S5E03 sunday_desk — "Report the Porch" — TIER-1 (Wes/Caroline). CALL #106. The Kincaids' back step, Carmel.
// Sun Jun 6, 11:50 PM EDT. Heat 2. Seam 3: Wes WITHHOLDS Nora's ask and yes, Kelsey's three confidences, and "Is she why?".
// "Report the porch." (hers, #105): empty, a couch, a bicycle; Nora took one photograph. She asks nothing about Kelsey.
// The Fifth Paper: "not since April"; he knows otherwise (her own #101 ruling on the comment) and does not say it.
// Pohl: six hundred words on the trustees by August; she has two hundred and dislikes all of them.
// The other thing has acquired a subject (not "a deadline": spent); to the face, inside the week. Four days: he counts; the planner agrees.
// Close on "Wes." NEVER: the byline; Monday or Tuesday; "A paper holding its breath..." repeated; "Not yet."
// fx: calls.count +1 (-> 106).
PART('sunday_desk', {
  title: "Report the Porch",
  location: "Carmel · the Kincaids’ back step",
  time: 'Sun Jun 6, 2010 · 11:50 PM EDT',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "The house had gone to bed in the order it always did, Teddy first and under protest, Jim last and without comment. The line under Nora’s door had gone out at ten, which was early for her. He had stood in the hall a second outside it and not knocked." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Sun 11:50 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "“The porch,” said Caroline. “You were instructed.”" },
    { t: 'p', text: "“It’s empty.”" },
    { t: 'p', text: "“That is a beginning. Go on.”" },
    { t: 'p', text: "“There’s a couch on it nobody wanted to carry home. Somebody chained a bicycle to the rail in May and never came back for it, and the front tire’s flat now, and there’s a parking ticket in the spokes. A real one. Somebody wrote a bicycle a ticket.”" },
    { t: 'p', text: "“The city of Bloomington is very thorough.” He heard her settle; a chair, or a bed, something that took her weight and said so. “And the house?”" },
    { t: 'p', text: "“Locked. Blinds down. The grass needs doing. It looked like a house that’s waiting to be told it can start again.”" },
    { t: 'p', text: "“It will be told. In August, very loudly, by Mr. Strand.” A pause. “And your sister. Did she approve of it?”" },
    { t: 'p', text: "“She took one picture of it.”" },
    { t: 'p', text: "“One.”" },
    { t: 'p', text: "“She’s got a camera she only uses when it counts. She stood on the walk a long time and then she took one.”" },
    { t: 'p', text: "Caroline was quiet for a second, as if she had been handed something and was turning it over to find which side was up." },
    { t: 'p', text: "“Then it counted,” she said, and let it be." },
    { t: 'p', text: "There was more. There was a porch step, and a question asked for the second time, and an answer Nora had given in her own voice and then told him was hers to carry. There were three things a girl from Franklin had said to his sister that his sister had kept for months, and handed him yesterday on State Road 37, one at a time, like change counted back. And there was a question at the end of the drive he had not answered. Caroline did not ask about any of it. She had not been told that Kelsey came up. Nobody had told her there was anything to come up. He kept it where it was, which was Nora’s, and found that it fit there." },
    { t: 'p', text: "“I looked at the paper today,” he said. “At noon. Still says suspended.”" },
    { t: 'p', text: "“I should hope so. I have not opened it since April.”" },
    { t: 'p', text: "He let that go by. On the twenty-first of May she had told him the comment would stay where it was, with nothing under it. That had been a ruling. Somebody who had not looked at a page since April did not make rulings about what was on it." },
    { t: 'p', text: "“Pohl has written again,” she went on. “She wants six hundred words on the trustees by August, which I knew, and now she wants to know how many I have, which is new. I have two hundred. I dislike every one of them. They are all accurate. There is not one in the lot I should cross the street to read.”" },
    { t: 'p', text: "“Send her the two hundred and tell her the other four are coming.”" },
    { t: 'p', text: "“Pohl does not believe in words that are coming. She believes in words that have arrived. She has a little scale on her desk, I am almost sure of it.” Something rustled. “And the other thing.”" },
    { t: 'p', text: "He waited for it." },
    { t: 'p', text: "“The other thing has acquired a subject,” said Caroline. “I shall not say it on a telephone. It is the sort of subject that sounds very grand when you say it aloud and is in fact a great many people standing about in the heat. You will be told. To the face. Inside the week.”" },
    { t: 'p', text: "“Inside the week is Thursday.”" },
    { t: 'p', text: "“I am aware of where the week ends, Kincaid.”" },
    { t: 'p', text: "The moths were back at the light over the door, doing what they did. Across the yard the Hendersons’ maple had gone black against a sky that was not quite. He had mowed the yard in stripes and talked to Lincoln about a sublet on East Tenth Street, and somewhere in the middle of the afternoon he had laughed out loud by the shed with his head back, and none of that was tired yet. He did not know where it had all gone. He thought it was probably waiting for Thursday too." },
    { t: 'p', text: "“Four days,” he said." },
    { t: 'p', text: "She did not say anything for a moment. He heard paper: the heavier page, the ribbon." },
    { t: 'p', text: "“The planner agrees with you,” said Caroline. “I have just asked it. It is not in the habit of agreeing with anybody.”" },
    { t: 'p', text: "“Tell it thanks.”" },
    { t: 'p', text: "“I shall do no such thing. It will only get above itself.” The ribbon went back across the page. “Go in. Your mother keeps a light on for you and I can hear it from here.”" },
    { t: 'p', text: "He looked up. She was right; there was a lamp in the upstairs hall, and he had not noticed it, and she had." },
    { t: 'p', text: "“Wes,” she said." }
  ],
  next: 'the_friday'
});
