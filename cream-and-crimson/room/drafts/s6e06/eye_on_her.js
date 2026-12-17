// S6E06 eye_on_her — "Keep an Eye" — TIER-1 ★ (S6E06-11 / REV-4). Group A. sc 14, target 1,300.
// Fri Oct 8, 2010, 3:20 PM (the Kappa Rho curb) and 10:40 PM (his room; call #152, hers, twelve minutes).
// Reid's ask VERBATIM: "Keep an eye on her, she'll work all weekend." c13 s6e06c13_eye (will | joke | deflect) -> s6EyeOnHer.
// Radar: ONE fond line, his, never repeated: "You two are funny. You talk like you're passing notes." reid.radar +1 (< 15) -> 9. He blames the paper.
// Reid is never suspicious, foolish or cruel. Caroline is not cold to him (she kisses him back, properly). Wes does not smirk at the errand.
// Call: nothing of Wednesday or Thursday; two sentences of the budget story and a verb; if s6TackTruth === 'cost', "Tack says hi. He didn't, but he would." /
//   "Tell Mr. Tackett I return it."; "I am free tomorrow from four o'clock. I mention it as a fact." / "Noted." She hangs up first.
// Does NOT refer to the noon hour (Group B's scene). Her "Wes": zero. His "Caroline": zero. The dance is not named; "I'll ask" is not re-said.
PART('eye_on_her', {
  title: "Keep an Eye",
  location: "Bloomington · the curb at Kappa Rho",
  time: 'Fri Oct 8, 2010 · 3:20 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The Range Rover was at the Kappa Rho curb with its hazards going. There was a garment bag hooked in the back window, and a red Blackhawks sweater laid out flat on the passenger seat by itself." },
    { t: 'p', text: "Wes was coming up the row from Ballantine with a book under his arm. He saw the car from two houses off. He would have had to cross the street to miss it, and before he could think about that an arm came out of the driver’s window and flagged him down like a cab." },
    { t: 'p', text: "“Brother K! Get over here. I’m late.”" },
    { t: 'p', text: "He did not look late. He was sitting sideways in the seat with the engine running and his elbow on the sill, in a quarter-zip, with his sunglasses pushed up in his hair. The flight was out of Indianapolis at six-something and it was an hour to the airport on a Friday. Reid Halloran had never in his life been worried by a clock." },
    { t: 'p', text: "“Tomorrow night,” he said. “They raise it to the rafters. My dad got the seats in June. He’s been wearing the hat to *work*. I’m back Sunday, I’ll have the whole thing on my phone, you’re going to watch all of it.”" },
    { t: 'p', text: "“I’ll watch all of it.”" },
    { t: 'p', text: "“You will. You’re a good audience.” He looked up at the house, at the second floor. When he looked back his face had changed a little. He was still cheerful, but he was thinking about something. “She’s been quiet since Wednesday. It’s the paper. It’s always the paper. She gets this look like she’s doing long division.”" },
    { t: 'p', text: "He said it kindly, and he was partly right. Wes put the book under his other arm." },
    { t: 'p', text: "“Keep an eye on her, she’ll work all weekend,” Reid said. “She won’t eat. She’ll tell you she ate. Make her show you a plate.”" },
    { t: 'choice', id: 's6e06c13_eye', style: 'dialogue', prompt: "He is asking you a favor through a car window. He means it. He is looking at you as he looks at a man he trusts.", options: [
      { tag: 'Plain', text: "“I will.”",
        fx: { flag: { s6EyeOnHer: 'will' }, log: "Fri Oct 8, the curb. Reid was leaving for Chicago and asked me to keep an eye on her. I said I would." },
        blocks: [
          { t: 'p', text: "“I will,” Wes said." },
          { t: 'p', text: "It was true. It was the truest thing that he had said to Reid Halloran in a year, and he could hardly stand to hear it." },
          { t: 'p', text: "Reid knocked twice on the outside of the door panel with his knuckles. “That’s my guy.”" }
        ] },
      { tag: 'Joke', text: "“She doesn’t need an eye. She needs an intern.”",
        fx: { flag: { s6EyeOnHer: 'joke' }, log: "Fri Oct 8, the curb. Reid was leaving for Chicago and asked me to keep an eye on her. I said she needed an intern, not an eye." },
        blocks: [
          { t: 'p', text: "“She doesn’t need an eye,” Wes said. “She needs an intern.”" },
          { t: 'p', text: "Reid laughed with his head back against the headrest. “She’s *got* one. It’s you. You just don’t get paid.” He pointed through the window. “Plate. I’m serious.”" },
          { t: 'p', text: "“Plate,” Wes said. He found it very hard to say." }
        ] },
      { tag: 'Deflect', text: "“Bring me back a puck.”",
        fx: { flag: { s6EyeOnHer: 'deflect' }, log: "Fri Oct 8, the curb. Reid was leaving for Chicago and asked me to keep an eye on her. I asked him to bring me back a puck." },
        blocks: [
          { t: 'p', text: "“Bring me back a puck,” Wes said." },
          { t: 'p', text: "“I’ll bring you a puck. I’ll bring you a puck and a program.” Reid was pleased to be asked for something. Then he tipped his head toward the house and waited. He was not letting it go. He rarely held on to a thing, and he was holding on to this one." },
          { t: 'p', text: "“Yeah,” Wes said. “I’ll look in.” That was the thing he had been trying not to say, and Reid had got it out of him by waiting." }
        ] }
    ] },
    { t: 'set', fx: { flag: { s6ReidChicago: true } } },
    { t: 'p', text: "The front door of the house opened. Caroline came down the steps with a steel travel mug in her hand. She had on a navy sweater and no coat, and her hair was pinned, and there was a pencil behind her ear that she had forgotten. She came around the front of the car to the driver’s window. She did not look at Wes on the way." },
    { t: 'p', text: "“It is the dark roast,” she said, and handed it through. “You will be asleep by Martinsville otherwise.”" },
    { t: 'p', text: "“See, this,” Reid said to Wes, with the mug, and did not finish. He leaned out of the window and kissed her." },
    { t: 'p', text: "She kissed him back. She did it properly, with her hand on the sill and her face tipped up, and it was not short. Wes looked at the garment bag. It was gray, and it had a dry cleaner’s tag stapled to the hanger, with a number on it. He read the number." },
    { t: 'p', text: "“Text me when you land.”" },
    { t: 'p', text: "“Always do.”" },
    { t: 'p', text: "She straightened. She turned then, for the first time, and spoke to Wes in the voice that she used at the long table. It was bright and public and meant for Reid to hear." },
    { t: 'p', text: "“Kincaid. I am told that you are to keep an eye on me.”" },
    { t: 'if', cond: "f.s6EyeOnHer === 'will'", then: [
      { t: 'p', text: "“That’s the assignment.”" }
    ] },
    { t: 'if', cond: "f.s6EyeOnHer === 'joke'", then: [
      { t: 'p', text: "“I’m supposed to ask to see a plate.”" }
    ] },
    { t: 'if', cond: "f.s6EyeOnHer === 'deflect'", then: [
      { t: 'p', text: "“I’m getting a puck out of it.”" }
    ] },
    { t: 'p', text: "“I shall try to be worth watching,” she said." },
    { t: 'p', text: "Reid looked from one of them to the other, over the lid of the mug. He was grinning." },
    { t: 'p', text: "“You two are funny,” he said. “You talk like you’re passing notes.”" },
    { t: 'p', text: "He thought that it was charming. It was all over his face. He liked that his girl and his favorite sophomore had a way of talking, and he liked that he had noticed it. Wes kept his hands where they were. Caroline said, “We are both very badly brought up,” and touched the windowsill once with two fingers. Reid laughed and put the car in gear." },
    { t: 'if', cond: "(s['reid.radar'] || 0) < 15", then: [ { t: 'set', fx: { stat: { 'reid.radar': 1 } } } ] },
    { t: 'p', text: "The hazards went off. The Range Rover pulled out and went down the row, and an arm came out of the window at the stop sign and waved without looking back." },
    { t: 'p', text: "She watched it to the corner. She stood on the curb with her arms crossed against the cold. She did not look at Wes while the car was in sight. When it had turned she looked at him once, briefly." },
    { t: 'p', text: "“I have a budget story,” she said, and went up the steps and in." },
    { t: 'p', text: "He stood on the sidewalk with the book. Reid had handed her to him through a car window, with instructions about a plate. He did not want to laugh at it. He found that he could not get any distance from it at all." },
    { t: 'card', kind: 'time', text: "10:40 PM" },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Fri 10:40 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "The house was loud two floors down. He had the door shut and the watch wound. He answered on the first ring." },
    { t: 'p', text: "“Kincaid. I am at my desk, and the window is open, and there is a party across the street that has one song. He has landed. I was texted a photograph of a hot dog.”" },
    { t: 'p', text: "“How’s the budget?”" },
    { t: 'p', text: "“Listen.” Paper moved. She read it aloud in her copy-desk voice, flat and even. “‘The committee trimmed four hundred thousand dollars from the libraries’ acquisitions line. It left athletics untouched.’ Now. ‘Trimmed.’ Or ‘cut.’”" },
    { t: 'p', text: "“Cut. Trimmed is a haircut.”" },
    { t: 'p', text: "“That is what I said to the desk. The desk said that ‘cut’ was editorializing. I said that four hundred thousand dollars was editorializing, and that I had merely written it down.” He heard the pencil. “‘Cut.’ Thank you. I had wanted a second vote, and you are a registered one.”" },
    { t: 'p', text: "She talked for twelve minutes. She told him about a dean who would not be quoted and had talked for half an hour anyway. Bernie had brought her a plate, unasked, and stood over her while she ate what was on it. She did not say anything about a basement, or about a parking lot. He did not either. He could hear the open window, and under her voice the one song from across the street." },
    { t: 'if', cond: "f.s6TackTruth === 'cost'", then: [
      { t: 'p', text: "He nearly told her about Sunday. He had told Tack on the phone that he had said a true thing to somebody and that it had cost him something. Tack had given him one sentence back, and he had been carrying it since. He could feel the beginning of it in his mouth. It would have needed the rest of the story after it, and he did not have the rest to give her." },
      { t: 'p', text: "“Tack says hi,” he said instead. “He didn’t. But he would.”" },
      { t: 'p', text: "“Tell Mr. Tackett that I return it,” she said gravely. “In the same spirit.”" }
    ] },
    { t: 'p', text: "Somebody called her name in the hall behind her, and she answered, “In a minute,” with her hand over the phone. Then she came back." },
    { t: 'p', text: "“I am free tomorrow from four o’clock,” she said. “I mention it as a fact.”" },
    { t: 'p', text: "“Noted,” he said." },
    { t: 'p', text: "It was her own word, and he gave it back to her on purpose. She had sent it to him at one in the morning on a dozen nights that fall, by itself, with a period." },
    { t: 'p', text: "There was a short silence on the line. He could tell that she was smiling. She had never said so on any call, and she did not say so now." },
    { t: 'p', text: "“Goodnight, Kincaid.”" },
    { t: 'p', text: "She hung up first. He sat on the edge of the bed with the phone in his hand. From four o’clock. He had said in July that he would ask. He had until four o’clock to find a floor with nobody they knew within a mile of it." }
  ],
  next: 'stinger'
});
