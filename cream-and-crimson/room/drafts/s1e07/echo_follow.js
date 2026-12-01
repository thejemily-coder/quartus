PART('echo_follow', {
  title: "Twenty-Four Hours",
  location: "The Accord, Second Street · Briscoe 4 North",
  time: 'Thu Oct 22, 2009 · 3:10 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'if', cond: "f['page.road'] === 'DEAN'", then: [
      { t: 'p', text: "He had come straight from a ficus. Dani had gone back to Briscoe to study with her blazer still on, and he had driven to Second Street with the heater doing nothing and the word *process* sitting in the passenger seat where she had been." }
    ] },
    { t: 'p', text: "Isaiah came out of the outpatient door at 3:10 holding his arms a little away from his body, like a man in a rented suit who had been told not to wrinkle it." },
    { t: 'p', text: "The white shirt again, ironed again. Clipped to his belt was a small gray box the size of a deck of cards, and out of it came five wires in five colors that went up under the shirt and disappeared." },
    { t: 'p', text: "He got in and sat with his arms held out from his ribs." },
    { t: 'p', text: "“Don’t narrate.”" },
    { t: 'p', text: "Second Street was cold and bright. The trees on the hospital side had all gone in one week, like somebody had made a decision." },
    { t: 'p', text: "“They want to listen to it for a day and a night,” Isaiah said. “That’s this. Twenty-four hours. Then they want me on a treadmill with a lady watching. The fifth. Two weeks from today. Then they’ll *say.* Everybody’s real committed to saying later.”" },
    { t: 'p', text: "He lifted one elbow half an inch and put it back. “I can shoot. Standing still. I asked. She looked at me like I asked could I shoot a *person.*”" },
    { t: 'p', text: "At the light on Walnut he eased a card out of his shirt pocket. TIME, ACTIVITY, SYMPTOMS." },
    { t: 'p', text: "“The box has got a button. If I feel a thing I’m supposed to press it and write down what I was doing.” He studied the card. “What I’m doing is riding in a Honda with a man from Carmel. I don’t know which column that goes in.”" },
    { t: 'p', text: "“Activity.”" },
    { t: 'p', text: "“That’s generous.” He wrote it anyway, *3:14 riding w/ Wes,* in the small capitals he used for box scores. Then: “Famous man driving me. I read it twice. Whoever wrote that don’t like a box either.” Two blocks. “You gonna tell your daddy?”" },
    { t: 'p', text: "“He’ll call. He’ll find a reason. I’ll tell him you went.”" },
    { t: 'p', text: "“That’s fine. That’s a fact. Give him the fact.”" },
    { t: 'if', cond: "f['page.road'] === 'DEAN'", then: [
      { t: 'card', kind: 'time', text: "5:14 PM" },
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
        { from: 'dani', text: "okafor called", time: '5:14 PM' },
        { from: 'dani', text: "off the desk. pending review. NOT fired. paid thru the 15th", time: '5:14 PM' },
        { from: 'dani', text: "she said thank u for coming forward. like i walked out of a lake", time: '5:15 PM' },
        { from: 'wes', text: "Coming down.", time: '5:15 PM' },
        { from: 'dani', text: "no. im studying. im fine", time: '5:16 PM' },
        { from: 'dani', text: "both of us. u said. so ur on the hook for pizza", time: '5:16 PM' }
      ] },
      { t: 'p', text: "He went down anyway, at six, with the pizza. There was a sophomore he didn’t know at the Center Desk, a boy with a lanyard and a biology textbook, who asked to see his ID although he lived there. Behind the boy, on the shelf between the lost-and-found log and the key log, the binder stood where it always stood, spine out, with every page in it." },
      ] },
    { t: 'card', kind: 'time', text: "8:40 PM" },
    { t: 'p', text: "The phone said DAD. Wes took it into the hall and leaned on the cinder block by the drinking fountain, in the voice for the hall, where it would not carry through a door with a man behind it wearing a box." },
    { t: 'p', text: "“Wes.”" },
    { t: 'p', text: "“Hey, Dad.”" },
    { t: 'p', text: "His father had the Colts: how long a team could go without losing before it became a superstition instead of a record. He had the Carhartt. Connor’s zipper had stuck at the bottom three Purdue winters; was it still sticking? It was. You held the tab angled left. He had a partner retiring, and a dinner where the man would be given a clock, “which at sixty-eight is a little on the nose.” He wanted to know whether the dining hall gave them vegetables, or a picture of vegetables." },
    { t: 'p', text: "Wes looked at the watch at the start out of habit and later out of something else. Eleven minutes. His father, who charged for minutes, had spent eleven on a porch in Carmel walking the long way round a door he had decided not to open." },
    { t: 'choice', id: 'e7m4_jim', style: 'dialogue', prompt: "*He hasn’t asked. He’s asked everything but.*", options: [
      { tag: 'The fact', text: "“He went, Dad. Today. They put a monitor on him.”",
        fx: { stat: { fatherSon: 1, 'isaiah.bond': 1 }, flag: { jimCall: 'fact' }, log: "Thursday. A father on a porch, eleven minutes." },
        blocks: [
          { t: 'p', text: "“He went, Dad. Today. They put a monitor on him.”" },
          { t: 'p', text: "A breath, through the nose, the one his father took when a film came up on the light box the way he had hoped." },
          { t: 'p', text: "“Good. That’s the right order of operations.”" },
          { t: 'p', text: "Then, off the script entirely, after a second in which Wes could hear the porch swing creak: “You didn’t have to tell me that.”" },
          { t: 'p', text: "“He said I could.”" },
          { t: 'p', text: "“Did he.”" },
          { t: 'p', text: "His father was quiet in the way that meant something had been revised, and revised upward. Wes had heard it perhaps four times in his life. Once it had been about a grade. He did not know what it was about now, and did not ask, and they said good night like men who had settled a bill." }
        ] },
      { tag: 'Leave it', text: "Let him not ask. Answer the vegetables.",
        fx: { flag: { jimCall: 'left' }, log: "Thursday. A father on a porch, eleven minutes." },
        blocks: [
          { t: 'p', text: "“Mostly corn,” Wes said. “Corn is a vegetable here. It’s a whole position.”" },
          { t: 'p', text: "“It’s a grain.”" },
          { t: 'p', text: "“Not in Briscoe.”" },
          { t: 'p', text: "They finished on the zipper. Angle it left. It was the most either of them knew for certain about anything that night, and they both stayed on it a while." },
          { t: 'p', text: "“Tell your roommate,” his father said, at the end, in exactly the voice he had used for Fenwick’s clock, “that the offer of a ride stands. Any hospital. Any hour.”" },
          { t: 'p', text: "It was the nearest he came. Wes said he would tell him. He would." }
        ] },
      { tag: 'Name it', text: "“You can just ask me, Dad.”",
        fx: { stat: { fatherSon: 1 }, flag: { jimCall: 'named' }, log: "Thursday. A father on a porch, eleven minutes." },
        blocks: [
          { t: 'p', text: "“You can just ask me, Dad.”" },
          { t: 'p', text: "The porch swing stopped creaking." },
          { t: 'p', text: "“…I’ve found that I can’t, actually.” Very evenly, the way he would tell a family that a knee would never be what it was. “Not you. I’ve been meaning to look at why.”" },
          { t: 'p', text: "There was a small click on the line: his glasses, coming off. Wes could see him do it, fold them one-handed, put the earpiece in his mouth." },
          { t: 'p', text: "“How’s the grip.”" },
          { t: 'p', text: "“Dad.”" },
          { t: 'p', text: "“I know,” his father said. “I heard it too.”" }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "Lights out" },
    { t: 'p', text: "Isaiah lay on his back because of the wires, arms at his sides like a man laid out at a viewing, and complained about it." },
    { t: 'p', text: "“I’m a side sleeper. I been a side sleeper since the womb. My mama says I came out on my left.”" },
    { t: 'p', text: "“Sleep on your left.”" },
    { t: 'p', text: "“The lady said *try not to dislodge.* I’m not trying to be a man who dislodged.”" },
    { t: 'p', text: "The radiator ticked. Then, across the room, a small definite click, like a ballpoint." },
    { t: 'p', text: "Wes was up on one elbow before he knew it." },
    { t: 'p', text: "“What’d you feel?”" },
    { t: 'p', text: "“Nothing.” Isaiah’s voice was perfectly calm. “I wanted to know did it work.”" },
    { t: 'p', text: "Wes lay back down. After a while Isaiah began, low, in his father’s cadence, the way he did every night." },
    { t: 'p', text: "“…and bless Mama and Daddy and Imani and Joy, and Teddy, who spelled me right. And bless my roommate Wes, who drove. And bless this machine, Lord, which is listening same as You, and has got a cord.” A pause. “Help it hear what it needs to. Help it not hear what it don’t. I ain’t asking You what it says. I’m asking You to be in the room when they read it. Amen.”" },
    { t: 'p', text: "Wes said amen, which he did not always. On Isaiah’s hip a small green light stayed on in the dark, taking everything down." }
  ],
  next: 'cut_minutes'
});
