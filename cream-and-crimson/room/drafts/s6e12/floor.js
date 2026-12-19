// S6E12 floor — "The Floor" (Group C). sc 5, target ~1,500.
// FRI Nov 5, 2010, 2:15-5:10 PM. Assembly Hall; the Lambda Nu kitchen, ten minutes, daylight, NOBODY DRINKING; the Kappa Rho front walk.
// Isaiah (#00) walks Nora onto the floor; "Seventeen thousand. You get used to it. No you don't."; three frames, the third. Isaiah's one mention of Jordan
//   (he already spoke of the walk Tue in E11, so he says this is "the other piece"; a walk-on: "my spot", not "scholarship").
// Kitchen: Teo's grilled cheese; Sully 266; Dell's board 4 (Nora photographs it; nobody explains the row); Lincoln's line EXACT; "A count."
//   THREAD: the canvass uncertified; he does not collect on an uncertified count (Ruth Ann holds Tuesday's card; the Ambassador holds the September stakes).
// No brother remarks on Nora; no FRIENDS bit; the row's words are not said. Teddy 3:52 PM (m3); 231. —T.
// 5:00 Kappa Rho front walk: Caroline on the steps; Kasia (septum ring in, portfolio) never warm to Wes; m4; "Nine o'clock. I have it in writing."; Wes not inside.
// Effects: s6NoraFloor, s6LincolnMetNora; m3 s6e12m3_teddy (true | metric) -> s6e12Teddy; m4 s6e12m4_handoff (list | nine) -> s6e12Handoff; isaiah.bond +1 (< 30).
PART('floor', {
  title: "The Floor",
  location: "Assembly Hall",
  time: 'Fri Nov 5, 2010 · 2:15 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Isaiah Booker met them at a side door in practice gear, with a towel around his neck and an hour before he had to be anywhere. He had told Wes on Tuesday that he would do this, and he had said it the way he said everything, as if it were already entered in a ledger." },
    { t: 'p', text: "He did not make a speech. He shook Nora’s hand, formally, and walked her down a concrete tunnel that smelled of floor polish and cold air, and out of the end of it, onto the floor." },
    { t: 'p', text: "Assembly Hall was empty. The lights were half up. The seats went up and up on both sides in red, steep as a quarry, to the dark. The banners hung at the far end." },
    { t: 'p', text: "Isaiah had a ball under his arm. He bounced it once, hard, at center court, and caught it, and let her hear the room give it back from every direction, a second later and a hundred feet up." },
    { t: 'p', text: "“Seventeen thousand,” he said. “You get used to it.” He bounced it again. “No you don’t.”" },
    { t: 'p', text: "Nora stood on the court with her head back, turning slowly, the way people stand in a cathedral when they are not Catholic. She did not lift the camera for nearly a minute. Then she looked at Isaiah." },
    { t: 'p', text: "“Can I shoot?”" },
    { t: 'p', text: "“Shoot what?”" },
    { t: 'p', text: "“You.”" },
    { t: 'p', text: "Isaiah considered it. He walked to the free-throw line. He set his feet. “Left side,” he said. “Left’s my side.”" },
    { t: 'p', text: "She went down on one knee on the hardwood, to his left, with the banners behind him gone soft in the half-light. He took three free throws. She took three frames, one on each, without a word. The first two went in. The third rattled around and out, and he looked at the rim with total disgust, and she wound on." },
    { t: 'p', text: "“The third one,” Nora said, standing. “That’s the one.”" },
    { t: 'p', text: "“I missed the third one.”" },
    { t: 'p', text: "“I know.”" },
    { t: 'p', text: "Isaiah looked at her for a second, and then at Wes, and nodded slowly, as at a coach who had said something true and unwelcome." },
    { t: 'p', text: "She sat down on the bottom row to change the roll. Isaiah came over to Wes at the scorer’s table and stood beside him with the ball on his hip, looking at the floor and not at him. He spoke low." },
    { t: 'p', text: "“I said my piece Tuesday about the time. This is the other piece.” He turned the ball a quarter turn. “I heard about Jordan. All of it. I’d have walked up there with you, and I’d have lost my spot on this team, and I’d have done it. Don’t do me like that again.”" },
    { t: 'p', text: "“Okay,” Wes said." },
    { t: 'p', text: "“That is not a promise. I know what a promise sounds like. I’m a deacon’s son.”" },
    { t: 'p', text: "“I won’t do you like that again.”" },
    { t: 'p', text: "“Thank you.” Isaiah bounced the ball once, softly. That was the only mention, and he went back to the line." },
    { t: 'if', cond: "(s['isaiah.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'isaiah.bond': 1 } } } ] },
    { t: 'set', fx: { flag: { s6NoraFloor: true } } },
    { t: 'card', kind: 'location', text: "Lambda Nu · the kitchen · 3:40 PM" },
    { t: 'p', text: "On the way up the front steps Nora looked at the top step and the door. She had taken one frame of them in June, with nobody on either. She did not take another. She had it." },
    { t: 'p', text: "The kitchen at twenty to four on a Friday was all daylight and dish soap. There was a gallon of milk on the counter and nothing stronger in sight, and Wes had made sure of that from the hall before he let her through the door." },
    { t: 'p', text: "Teo was at the stove. He looked up once, took in a seventeen-year-old with a camera bag and a jacket two sizes too big, and without a word put a second pan on the burner and buttered two slices of bread. Four minutes later there was a grilled cheese in front of her on a paper plate, cut on the diagonal, which was how Teo cut them when he respected the person." },
    { t: 'p', text: "“Thank you,” Nora said." },
    { t: 'p', text: "“It’s a kitchen,” Teo said, and went back to the stove, as if that were an explanation." },
    { t: 'p', text: "Sully was at the table with his knee up on a second chair and a Sox cap on backward. He raised a hand at Wes without looking up from the box score in the *Daily Student*." },
    { t: 'p', text: "“Two sixty-six,” Sully said." },
    { t: 'p', text: "Wes had told her on the walk over what Sully’s number was. He had not told her anything else, and she had not asked." },
    { t: 'p', text: "Nora looked at Sully over the grilled cheese. “That’s a lot of days.”" },
    { t: 'p', text: "Sully lowered the paper. He looked at her, and then at Wes, and then at the ceiling. “That’s the nicest thing anybody’s ever said to me in this kitchen,” he said. “And I’ve been in here for some stuff.”" },
    { t: 'p', text: "In the hall by the kitchen door hung the whiteboard. Dell had ruled it in red, with a ruler, and in Dell’s square capitals it said: ***DAYS SINCE KINCAID LEFT THE HOUSE AT SPEED: 4.***" },
    { t: 'p', text: "Nora read it. She read it again. She turned her head and looked at her brother for exactly as long as it took him to decide not to say anything." },
    { t: 'p', text: "Then she lifted the Pentax and photographed it." },
    { t: 'p', text: "“We have a board,” she said to nobody, and wound on." },
    { t: 'p', text: "Lincoln Zhou came down the back stairs in the pledge shirt with a manila folder under his arm. He was on his way out; he had his coat over the other arm and his keys already in his hand. He stopped in the kitchen doorway when he saw the camera, and looked at it, and at the girl, with the attention he gave a new data set." },
    { t: 'p', text: "“You’re the photographer,” Lincoln said. “I’m the statistician. We should never be in a room together; we’d find out everything.”" },
    { t: 'p', text: "Nora looked at the folder. “What’s in the folder?”" },
    { t: 'p', text: "“A count.”" },
    { t: 'set', fx: { flag: { s6LincolnMetNora: true } } },
    { t: 'p', text: "He went past Wes on the way to the front door and said, without slowing, at a volume meant for one person: “The county has not certified. I do not collect on an uncertified count. Ruth Ann holds Tuesday’s card. The Ambassador holds September’s stakes, which I owe, standing, and which I will also not pay until the canvass is in.” He opened the door. “Good afternoon.”" },
    { t: 'p', text: "The door shut. Nora ate the second half of the grilled cheese and thought about it." },
    { t: 'p', text: "“He’s the one with the Constitution,” she said." },
    { t: 'p', text: "“He’s the one with everything.”" },
    { t: 'p', text: "At 3:52 his phone went. It was their mother’s number, which on a school day at that hour meant one person." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
      { from: 'mom', text: "Nora says IU has a darkroom with a sink \"the size of a car.\" —T.", time: 'Fri 3:52 PM' }
    ] },
    { t: 'p', text: "Wes looked across the table. Nora was looking very hard at a paper plate." },
    { t: 'choice', id: 's6e12m3_teddy', style: 'phone', app: 'sms', thread: 'mom', time: 'Fri 3:53 PM', prompt: "Teddy, from Mom’s phone, checking a fact.", options: [
      { tag: 'Confirm', text: "*it is the size of a car. —W.*", sms: "it is the size of a car. —W.",
        fx: { flag: { s6e12Teddy: 'true' }, log: "Fri Nov 5. Teddy texted from Mom's phone to check Nora's sink. I confirmed it, and signed it." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
            { from: 'wes', text: "it is the size of a car. —W.", time: 'Fri 3:53 PM' },
            { from: 'mom', text: "231. —T.", time: 'Fri 3:54 PM' }
          ] },
          { t: 'p', text: "“You signed it,” Nora said, reading upside down. “He’s going to be unbearable.”" }
        ] },
      { tag: 'Audit', text: "*which car.*", sms: "which car.",
        fx: { flag: { s6e12Teddy: 'metric' }, log: "Fri Nov 5. Teddy texted from Mom's phone to check Nora's sink. I asked him which car." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
            { from: 'wes', text: "which car.", time: 'Fri 3:53 PM' },
            { from: 'mom', text: "231. —T.", time: 'Fri 3:54 PM' }
          ] },
          { t: 'p', text: "“He’s going to measure the Odyssey,” Nora said, reading upside down. “Tonight. With Dad’s tape.”" }
        ] }
    ] },
    { t: 'p', text: "The number was not an answer to anything. It was the number. Teddy sent it the way Sully said his." },
    { t: 'card', kind: 'location', text: "Kappa Rho · the front walk · 5:00 PM" },
    { t: 'p', text: "Caroline was on the steps, as stated. She was standing on the second one from the top in the camel coat with her hands in its pockets, and the porch light was not on yet because it was not yet dark, and she looked at her watch once as they came up the walk, so that they would see her do it." },
    { t: 'p', text: "Kasia Kowalczyk stood in the open doorway behind her, with a black portfolio under one arm and the septum ring in. She looked at Wes the way she had looked at him since October, which was the way you look at weather you have already planned around. Then she looked at Nora’s cameras." },
    { t: 'p', text: "Her face changed. It was the first professional interest Wes had ever seen her take in anything belonging to a Kincaid. She looked at the Pentax on its wrist strap and the Nikon in the open bag, and then at the girl, and said to Nora, not to him:" },
    { t: 'p', text: "“Medium format next. Tell your brother it’s expensive.”" },
    { t: 'p', text: "She went inside. The door stayed open behind her." },
    { t: 'p', text: "Nora had stopped at the foot of the steps. She had the bag on her shoulder and the strap around her wrist, and she was looking up at the house, at the letters, at the windows, at Caroline, as she had looked at the empty arena: not yet lifting anything." },
    { t: 'choice', id: 's6e12m4_handoff', style: 'dialogue', prompt: "The hand-off. You don’t go up these steps. Say something to your sister.", options: [
      { tag: 'The list', text: "“Follow the list.”",
        fx: { flag: { s6e12Handoff: 'list' }, log: "Fri Nov 5, the Kappa Rho front walk. I handed Nora over and told her to follow the list." },
        blocks: [
          { t: 'p', text: "“Follow the list,” he said." },
          { t: 'p', text: "Caroline, on the step, did not smile. Something near her mouth considered it." }
        ] },
      { tag: 'Terms', text: "“Nine o’clock. I told Mom nine.”",
        fx: { flag: { s6e12Handoff: 'nine' }, log: "Fri Nov 5, the Kappa Rho front walk. I handed Nora over and reminded her I'd told Mom nine o'clock." },
        blocks: [
          { t: 'p', text: "“Nine o’clock,” he said. “I told Mom nine.”" },
          { t: 'p', text: "Nora closed her eyes briefly, with the patience of the youngest daughter of an English teacher." }
        ] }
    ] },
    { t: 'p', text: "“Go away,” Nora said. “I’m fine.”" },
    { t: 'p', text: "Caroline spoke over her head, to Wes, one line, level, as if reading back a correction. “Nine o’clock. I have it in writing.”" },
    { t: 'p', text: "He knew whose writing. He nodded. He went." },
    { t: 'p', text: "From the sidewalk, a house and a half down, he looked back once. The two of them were standing on the second step. Nora had unwound the Pentax strap from her own wrist, and she was showing Caroline Whitlock how to wind it twice around hers, slowly, the way you would show someone a knot, and Caroline was holding very still to be shown." }
  ],
  next: 'twenty'
});
