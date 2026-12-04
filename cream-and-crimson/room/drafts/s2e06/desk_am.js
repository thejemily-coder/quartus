PART('desk_am', {
  title: "The Desk Did Not Sleep",
  location: "The Marsh lot, 116th Street · the Accord, idling",
  time: 'Thu Dec 24, 2009 · 7:21 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Teddy was belting the oranges into the middle seat. He ran the strap through both handles of the bag and pulled it tight, and then he tested it, as his mother tested his." },
    { t: 'p', text: "“They’re fruit,” Wes said." },
    { t: 'p', text: "“They’re for the *mantel.*”" },
    { t: 'p', text: "The phone was on the dash, face up. It had been face up since Sunday. The wipers went over once, on the slow setting, and it lit." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Correction: The desk did not fall asleep on Dec. 23. The desk closed without notice. The procedure has been reviewed and found adequate.", time: 'Thu 7:21 AM' },
      { from: 'CORRECTIONS DESK', text: "Also: 60–39. In September this desk reported the public option as “resting.” It was not on the floor this morning. The desk is updating the obituary. The desk was awake for the roll and would like that entered.", time: 'Thu 7:21 AM' }
    ] },
    { t: 'p', text: "He read it twice. In September it would have been four times. He did not need four any more." },
    { t: 'p', text: "It was 6:21 in Illinois. A clerk had read the roll in the dark, and she had sat up for every name on it, in a house he had been given in objects: four newspapers, a tree that came, a telephone with a cord. She had a mother at seven and a fitting after. She had filed first." },
    { t: 'p', text: "The second item was three months old. It had begun at 2:16 on a September morning, with a thing she had called dead, and then corrected. He had argued it with her on a porch. She had kept the file open ever since, and she had closed it on Christmas Eve, before breakfast, with the score." },
    { t: 'p', text: "The first item he had a figure for. It was in his call log, under Wednesday." },
    { t: 'choice', id: 'e6m1_deskam', style: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', time: '7:23 AM', prompt: "*Two items. One of them he has the duration of.*", options: [
      { tag: 'Dry', text: "The receipt. “The source has a call log. 53:40. The last minute of it was very quiet.”", sms: "The source has a call log. 53:40. The last minute of it was very quiet.",
        fx: { flag: { deskAm: 'receipt' } },
        blocks: [
          { t: 'p', text: "He did not say what the minute had sounded like. He had clocked it on his wrist, sixty seconds, and hung up after. That was his procedure, and he had found it adequate too." }
        ] },
      { tag: 'Shop', text: "The vote. “Entered. A boy of eleven asked if it was a good score. The source said Indiana tied.”", sms: "Entered. A boy of eleven asked if it was a good score. The source said Indiana tied.",
        fx: { flag: { deskAm: 'score' } },
        blocks: [
          { t: 'p', text: "He left the sleeping where she had put it. He gave her the back seat, where the United States Senate had been scored like a ball game by somebody in a Colts hat." }
        ] },
      { tag: 'His way', text: "Both, short. “Entered. Both items.”", sms: "Entered. Both items.",
        fx: { flag: { deskAm: 'entered' } },
        blocks: [
          { t: 'p', text: "One of the items was not true, and he had a call log that said so. He entered it anyway. It was her desk." }
        ] }
    ] },
    { t: 'p', text: "The Santa with the hose had worked his way down to the cart corral by the time the dash lit again." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Entered. The desk is closed until eleven. There is a holiday. It is being observed around me.", time: '7:26 AM' }
    ] },
    { t: 'p', text: "*Around me.* It was the one place in either item where she had dropped the third person. He did not think she had missed it. She did not miss a pronoun." },
    { t: 'p', text: "“You are doing the face,” Lincoln said, from the back." },
    { t: 'p', text: "“What face.”" },
    { t: 'p', text: "“Nora has a name for it. I am not permitted to say.”" },
    { t: 'p', text: "“It’s the *phone* face,” Teddy said. He said it kindly, like a boy reading a brother his temperature." },
    { t: 'p', text: "Nobody in the car asked whose phone. Wes laid it back on the dash, face up, and put the car in gear. Nine oranges rode home in a seat belt." }
  ],
  next: 'oranges'
});
