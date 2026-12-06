// S3E03 forest_lobby — TIER-1. Hannah in person (hannahDifferent:'saturday': "So. The thing."; gross and honest).
// e3c14_saturday: hannahTold 'plain' (hannah.bond +1, clamp 15) | 'weird'. kToldHannah:true. Fixed: hannah.line +1 (13 -> 14, clamp 30), hannahNumbers:'mondays'.
// Lower-case, never flirtatious; the only touch is the punch on the arm. She never gets six. Caroline is "Illinois", never named; Immy not mentioned.
// Kelsey's name is not said (Hannah declines it). Order of tellings follows stmtKelsey. Sully's "twenty-six." comes late, at the lobby door (bunker_jets).
PART('forest_lobby', {
  title: "Just Mondays",
  location: "Forest Quad · the lobby",
  time: 'Sat Jan 23, 2010 · 10:08 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He had looked at the phone at a quarter past five, and at six, and at seven, and had not sent anything first, because that was not how it went. At the outer doors of Forest, with his shoulder on the glass, it went." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "twenty-six.", time: 'Sat 10:08 AM' },
      { from: 'sully', text: "alarm.", time: 'Sat 10:08 AM' },
      { from: 'wes', text: "twenty-six.", time: 'Sat 10:08 AM' }
    ] },
    { t: 'p', text: "He stood there a second longer than he needed to. Then he went in." },
    { t: 'p', text: "The boy in the Pacers hat was on the desk again, with chemistry again. Wes had not sent Hannah a number that morning. He was the number. He sat on the bench by the mailboxes and waited, and at ten past the doors went and she came in off her run red to the hairline, with her breath still going in clouds and both gloves in her teeth." },
    { t: 'p', text: "She saw him and pointed at him, and then at the bench he was already on, which was the whole of signing him in. The boy in the Pacers hat looked at the binder. She shook her head at him round the gloves. *Lobby.* You did not sign for the lobby. Nothing went in the book." },
    { t: 'p', text: "She dropped onto the bench a full person-width off, spat the gloves into her lap and put her head back against the wall. She was steaming slightly. Her hair was stuck to her neck in dark points." },
    { t: 'p', text: "“I said I’d be gross,” Hannah said. “I keep my promises.”" },
    { t: 'p', text: "Then she rolled her head on the wall and looked at him properly." },
    { t: 'p', text: "“Okay. So. The thing.” She stopped. “Why’s your face doing that?”" },
    { t: 'p', text: "“Doing what.”" },
    { t: 'p', text: "“That. It’s got corners.” She sat up to look closer, and then she saw his forehead, where the ball had been on Wednesday night, and the bruise there, gone the yellow-green of a pear at the edges, with a faint curved line across it where the panel seam had printed. She looked at it for one clinical second. Then she started laughing, and did not stop for some time." },
    { t: 'p', text: "“It’s a *seam,*” she said. “You’ve got the *ball* on your *face.* You can read the brand.”" },
    { t: 'p', text: "“Sully says it’s a good bruise.”" },
    { t: 'p', text: "“Sully’s right, it’s the best bruise I’ve ever seen.” She held up two fingers, close together, a pen light with no light in it, and moved them slowly across his eyes, left to right, and back. She did not touch him. “Follow. Okay. Check. You’re fine. You’re an idiot, but you’re tracking.”" },
    { t: 'p', text: "Then she held up one finger, for wait, and took a bottle of water out of her fleece and drank the whole thing in one go with her eyes shut. She made him wait on purpose." },
    { t: 'if', cond: "f.numWed === '2'", then: [
      { t: 'p', text: "She had dated him for three years and left him, and now she was his friend, and she was good at all three. Most mornings she got a number from him and nothing else, and she had the right to read it. This week she had read forty, and then two, which was out of nothing she could find, and then one, and then eleven." }
    ], else: [
      { t: 'p', text: "She had dated him for three years and left him, and now she was his friend, and she was good at all three. Most mornings she got a number from him and nothing else, and she had the right to read it. This week she had read forty, and then twelve, and then one, and then eleven." }
    ] },
    { t: 'p', text: "She screwed the cap back on the empty bottle. “I had a theory by Thursday,” she said. “I’m not going to tell you what it was. Go.”" },
    { t: 'choice', id: 'e3c14_saturday', style: 'dialogue', prompt: "*She is sweaty and honest, as promised. It is his turn.*", options: [
      { tag: 'Honest', text: "Say it plain.",
        fx: { flag: { kToldHannah: true, hannahTold: 'plain' }, log: "Told Hannah. Mondays now." },
        blocks: [
          { t: 'p', text: "“I’m seeing somebody,” he said. “It started last Friday. I didn’t want you to get it from a number.”" },
          { t: 'if', cond: "(s['hannah.bond'] || 0) < 15", then: [
            { t: 'set', fx: { stat: { 'hannah.bond': 1 } } }
          ] }
        ] },
      { tag: 'Nerves', text: "“This is weird.”",
        fx: { flag: { kToldHannah: true, hannahTold: 'weird' }, log: "Told Hannah. Mondays now." },
        blocks: [
          { t: 'p', text: "“This is weird,” he said." },
          { t: 'p', text: "“It’s *you.* Weird’s the floor. Go.”" },
          { t: 'p', text: "“There’s a — ” He stopped. “I’ve been, since last — ” He stopped again. She waited, the way she had waited for him to finish sentences in a Camry for three years, without helping." },
          { t: 'p', text: "“I’m seeing somebody,” he said. “Since last Friday.”" },
          { t: 'p', text: "“There,” Hannah said. “Third try. That’s about average for you. Write that down.”" }
        ] }
    ] },
    { t: 'p', text: "She took it with her whole face; she did not have a second face to take things with. It went glad, plainly and at once, the way it went glad at a good pulse. And under the gladness, for about the length of a breath, something else moved. It was not hurt. It was more like a hand going to a door in the dark to check that it was shut, and finding it shut, properly, and coming away. Then she was only glad." },
    { t: 'p', text: "“We’re not anything,” he said. It came out before he had decided to say it. “I don’t know why I’m reporting.”" },
    { t: 'p', text: "She bumped the empty bottle against her knee. “Because I asked you to be honest once and you took it as a job. I like that about you.”" },
    { t: 'p', text: "Somebody went out with a laundry bag." },
    { t: 'p', text: "“Is she nice?”" },
    { t: 'p', text: "He started to say her name and Hannah put up a hand." },
    { t: 'p', text: "“No. Pronoun for now. I’ll be nicer about her as a pronoun. Names make me fair, and fair’s exhausting.” The hand came down. “Is she *nice,* Wes.”" },
    { t: 'p', text: "There was a great deal he could have said, most of it a scoreboard, and a court, and a girl in a gray sweatshirt in a doorway at twenty-five past six. What came out was the best thing anybody had said about her all week, and he had not been the one to say it." },
    { t: 'p', text: "“She thanks doors.”" },
    { t: 'p', text: "“She what.”" },
    { t: 'p', text: "He explained it badly. At recruitment, in January, all down the street, nineteen houses, and every time somebody held a door for her on the way out she said thank you to the door. Not the girl. The door. Separately. He did not know how to say how he knew it, so he said somebody had counted, and Hannah did not ask who." },
    { t: 'p', text: "She sat with that for a second with her mouth open. Then she put her head back against the wall again and looked at the ceiling as though the ceiling had done something wonderful." },
    { t: 'p', text: "“That’s the best thing I’ve ever heard about a person,” Hannah said. “I’m going to start doing it. No, I’m not. I’d be faking it. She’s not faking it, is she.”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“No. You can’t fake doors.” She nodded at the ceiling, several times, as if it had been settled in committee. Then she brought her head down and turned on the bench to face him, one knee up, the way she sat when she was taking a history. “Who knows. In what order. I’m asking professionally.”" },
    { t: 'p', text: "“Dani. Thursday morning. On a loading dock.”" },
    { t: 'p', text: "Hannah winced, a small one, on Dani’s behalf, and let it go by. “How’d she take it?”" },
    { t: 'p', text: "“She asked for a minute.”" },
    { t: 'p', text: "“Then give her one. A real one. Not a minute like you count them.” She waited. “And then?”" },
    { t: 'p', text: "He paused. She knew the pause. She had heard it once before, in December, in a basement on Morse with the lights on, and she had asked him then where he was, and he had told her." },
    { t: 'p', text: "“…Illinois.”" },
    { t: 'if', cond: "f.stmtKelsey === 'wells'", then: [
      { t: 'p', text: "Thursday night. Across a table, in a library, with a witness gone for coffee." }
    ], else: [
      { t: 'if', cond: "f.stmtKelsey === 'text'", then: [
        { t: 'p', text: "Thursday night. Two minutes to midnight, by text, and then a telephone." }
      ], else: [
        { t: 'p', text: "Thursday, midnight. By telephone." }
      ] }
    ] },
    { t: 'p', text: "“And then me,” Hannah said." },
    { t: 'p', text: "“And then you.”" },
    { t: 'p', text: "He watched her do the arithmetic. She found where she had come in it, and who had come second, and she nodded, once, as if a set of vitals had come back in the range she expected, and she was neither pleased nor sorry, only informed." },
    { t: 'p', text: "“Okay. Thank you.”" },
    { t: 'p', text: "It was what she had said the last time, in the dark, after the same word. She meant the same thing by it now that she had then. It was not for the order. It was for being told at all." },
    { t: 'p', text: "Then she sat back, lightly, and did the next part herself, before he had to find a way into it." },
    { t: 'p', text: "“So that’s Carmel off. Forever, no appeal. I wrote it, I know what it says.” She said it the way you read a label back to a pharmacist. “It was a good rule. It did what it was for.”" },
    { t: 'p', text: "He opened his mouth and she shook her head, and he shut it. She had already said it better, seven floors up, with a clementine." },
    { t: 'p', text: "She put two fingers on the inside of her own left wrist, beside the black watch that would have told her if she had asked it. She never asked it. She counted fifteen seconds against the clock over the mailboxes, and multiplied." },
    { t: 'p', text: "“A hundred and eight,” she said. “That’s the run. That’s not you.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“I’m just telling you so you don’t do the face.” She let go of her wrist. “Does she get up early?”" },
    { t: 'p', text: "“She has an alarm shaped like a rooster.”" },
    { t: 'p', text: "Hannah closed her eyes for a second, as if she were being given more than she could carry." },
    { t: 'p', text: "“Of course she does.” She opened them, and he could see that she had decided it somewhere around the bottom of the water bottle and had only been waiting for a place to set it down. “Then send me Mondays. Just Mondays. You’ve got somebody to count for now.”" },
    { t: 'p', text: "“That’s not what the number — ”" },
    { t: 'p', text: "“I know what the number is. I made it up. I know exactly what it is.” She said it kindly, and with no give in it anywhere. “It’s still hers to get first. Mornings are hers. Mondays are mine. I’ll be mad if you skip one.”" },
    { t: 'p', text: "She was not stepping back from him. She was stepping back for somebody, a girl she had never met and had declined to know the name of, so that the girl would never find an ex’s number in his phone at a quarter past five every day, like a standing order. It was a courtesy, extended in advance, the way she would have wanted it extended to her." },
    { t: 'p', text: "“Mondays,” he said." },
    { t: 'p', text: "“Mondays. Not six. I’ll still know if it’s six.”" },
    { t: 'set', fx: { flag: { hannahNumbers: 'mondays' } } },
    { t: 'if', cond: "(s['hannah.line'] || 0) < 30", then: [
      { t: 'set', fx: { stat: { 'hannah.line': 1 } } }
    ] },
    { t: 'p', text: "She stood up, creaking, and collected her gloves and her bottle and her dignity, in that order. At the foot of the stairs she turned round." },
    { t: 'p', text: "“Does she know about the numbers?”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Tell her. Not today.” She considered him from the bottom step, steaming faintly, with her hair drying in points. “Before it’s weird.”" },
    { t: 'p', text: "She came back two steps and punched him on the arm, hard, which was the only time she touched him all morning, and then she went up the stairs two at a time, seven flights, because the elevator was for people with luggage." },
    { t: 'p', text: "He sat on the bench a while with his arm aching in a friendly way. The boy in the Pacers hat looked at him over the chemistry, and then looked at the binder, where there was nothing with his name on it, and went back to the chemistry." }
  ],
  next: 'bunker_jets'
});
