PART('lights_mon', {
  title: "General",
  location: "Briscoe Quad · 4 North, their room",
  time: 'Mon Nov 2, 2009 · 11:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "Lights out" },
    { t: 'p', text: "Isaiah lay on his back with his arms at his sides. The wires had gone back to the clinic ten days ago. He had kept the position." },
    { t: 'p', text: "“Lincoln read me the thing,” he said. “Off his laptop. He read it like the weather.”" },
    { t: 'p', text: "The radiator ticked. On the top bunk Wes had his eyes open." },
    { t: 'p', text: "“I heard a story my junior year. Conference stuff. A catcher up in Carmel.”" },
    { t: 'p', text: "A while went by. Down the hall somebody ran water and shut it off. Isaiah’s school had played Carmel twice a year, in everything, and stories rode home on those buses with the box scores. Wes had known since August that this one might have had a seat." },
    { t: 'p', text: "“That’s yours. You keep it.” There was no weight on it at all. He might have been passing the salt. “But I’m asking.”" },
    { t: 'choice', id: 'e8m4_isaiah', style: 'dialogue', prompt: "*Kindly, and once.*", options: [
      { tag: 'True, his half', text: "“It happened. Before here. I can’t say the rest.”",
        fx: { stat: { 'isaiah.bond': 1 }, flag: { isaiahAsked: 'happened' }, log: "Monday, lights out. Isaiah asked, once." },
        blocks: [
          { t: 'p', text: "“It happened,” Wes said. “Before here. I can’t say the rest.”" },
          { t: 'p', text: "The bunk under him did not creak. Isaiah had not moved." },
          { t: 'p', text: "“Okay. Then I know what to pray. I been praying general.”" },
          { t: 'p', text: "He started low, in his father’s cadence, the way he did every night." },
          { t: 'p', text: "“…and bless Mama and Daddy and Imani and Joy, and Teddy. And bless my roommate Wes, for a thing that happened before here. You know which one. I don’t need to. Amen.”" }
        ] },
      { tag: 'The other one', text: "“Pray for the other kid too.”",
        fx: { stat: { 'isaiah.bond': 1 }, flag: { isaiahAsked: 'other' }, log: "Monday, lights out. Isaiah asked, once." },
        blocks: [
          { t: 'p', text: "“Pray for the other kid too.”" },
          { t: 'p', text: "The quiet went on long enough that the radiator ticked twice in it." },
          { t: 'p', text: "“I been. Since Lincoln read it. Didn’t have his name.” The mattress shifted. “Lord’s got it.”" },
          { t: 'p', text: "He started low, in his father’s cadence, the way he did every night." },
          { t: 'p', text: "“…and bless Mama and Daddy and Imani and Joy, and Teddy. And bless a boy up in Carmel I can’t call by name. And bless my roommate Wes, who said to. Amen.”" }
        ] },
      { tag: 'Not yet', text: "“Not tonight.”",
        fx: { flag: { isaiahAsked: 'later' }, log: "Monday, lights out. Isaiah asked, once." },
        blocks: [
          { t: 'p', text: "“Not tonight.”" },
          { t: 'p', text: "“Then I’ll ask again in a while.” He sounded as comfortable as a man can be on his back. “I ain’t in a hurry. I’m four feet from you.”" },
          { t: 'p', text: "He started low, in his father’s cadence, the way he did every night." },
          { t: 'p', text: "“…and bless Mama and Daddy and Imani and Joy, and Teddy. And bless my roommate Wes. General. Till he tells me different. Amen.”" }
        ] }
    ] },
    { t: 'p', text: "Wes said amen. In a few minutes the breathing below him went long and even." },
    { t: 'p', text: "At 11:57 the phone lit a square of the ceiling." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Correction: A publication on Jordan Avenue ran a sentence about Mr. Kincaid on Sunday without a source. This desk does not run those, and wishes it noted that it has not asked.", time: 'Mon 11:57 PM' }
    ] },
    { t: 'p', text: "There was no sympathy in it anywhere. It was a policy, with the date on it. He read *has not asked* twice." },
    { t: 'p', text: "The second one came while he still had the first in his hand." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "The Tuesday room has been re-reserved, with a quorum. Mr. Kincaid will bring one (1) classmate. The desk suggests the one who writes everything down. The desk is closed.", time: 'Mon 11:58 PM' }
    ] },
    { t: 'p', text: "The one who wrote everything down was asleep on the other side of the wall. A week ago the room had been released. Now it was back, and it had a third chair in it, and she had counted the chair for him in parentheses." },
    { t: 'p', text: "He did not reply. He never had." },
    { t: 'p', text: "He wound the watch in the dark, by feel. Twenty turns." }
  ],
  next: 'cut_fafsa'
});
