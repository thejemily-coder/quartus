PART('truck_back', {
  title: "Allowed",
  location: "Brick’s Dodge Ram, State Road 46 east · then the Lambda Nu porch",
  time: 'Sat Nov 7, 2009 · 12:01 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "At 11:59 by the dashboard clock Brick said, “Give ’em back.” It was the first thing he had said since the gravel. Teo passed the feed bucket over the seat." },
    { t: 'p', text: "Wes’s phone had three from the fifth floor on it, and one from a desk." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
      { from: 'dani', text: "u alive", time: 'Fri 9:14 PM' },
      { from: 'dani', text: "carmel", time: 'Fri 10:40 PM' },
      { from: 'dani', text: "ok im going to bed. be alive.", time: 'Fri 11:30 PM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Correction: The desk has reviewed the matter and finds that “legal” is not a synonym for “home by 11:59.” The desk is closed.", time: 'Fri 11:57 PM' }
    ] },
    { t: 'p', text: "Dani paid for texts by the piece. She had spent three of them finding out, ninety minutes apart, and each was shorter than she had wanted it to be." },
    { t: 'p', text: "She had had the curfew since Tuesday. She had sent this at 11:57, as on any other night, to a phone lying in a bucket in a barn." },
    { t: 'p', text: "He owed one word upstairs first, and he had been told which word it could not be." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
      { from: 'wes', text: "alive.", time: 'Sat 12:01 AM' },
      { from: 'dani', text: "good. doors open if u want. or dont. alive is good.", time: 'Sat 12:03 AM' }
    ] },
    { t: 'p', text: "He did not answer the desk. He never had." },
    { t: 'p', text: "Brick drove with both hands on the wheel and no music. In the back seat Sully lay against the door under Tack’s field jacket. Tack had put it over him at the tailgate without a word, and was riding home in a gray T-shirt with his coffee cup empty in his hand. The breast pocket was still buttoned. It rested an inch from Sully’s collarbone. Wes knew exactly where it was, the way you know where the last stair is in your own house in the dark." },
    { t: 'if', cond: "f.barn === 'watch'", then: [
      { t: 'p', text: "Teo had got him out of the wet things in the barn and into a dry T-shirt of Moose’s, and the heater was on high." }
    ] },
    { t: 'p', text: "Up front Teo had the spiral notebook shut on his knee. He had written the trucks down on the way out, and the times. He had not opened it since the gravel. Wes had seen him look at the cover and decide." },
    { t: 'p', text: "Sully spoke low, under the heater fan." },
    { t: 'p', text: "“It ain’t the swine, Carmel. I ran out Tuesday. The knee stuff. I ain’t getting more. That’s all that is.” His eyes were shut. “Don’t tell Strand.”" },
    { t: 'choice', id: 'e8m7_sully', style: 'dialogue', prompt: "*“It ain’t the swine, Carmel.”*", options: [
      { tag: 'Ask', text: "“Can I tell one person? Somebody who’d know what to do.”",
        fx: { stat: { 'wes.asks': 1, 'sully.bond': 1 }, flag: { sully: 'hannah' }, log: "The truck home. Sully told you what it wasn’t." },
        blocks: [
          { t: 'p', text: "It was a long mile. A reflector post went by, and another." },
          { t: 'p', text: "“…The nurse. The one who bossed you on Halloween.” Sully breathed out through his nose. “Yeah. Her. Nobody in the house.”" }
        ] },
      { tag: 'Keep it', text: "“Okay.”",
        fx: { stat: { 'sully.bond': 1, 'wes.temperFloor': 1 }, flag: { sully: 'kept' }, log: "The truck home. Sully told you what it wasn’t." },
        blocks: [
          { t: 'p', text: "Sully opened one eye. “That’s the one where it’s mine?”" },
          { t: 'p', text: "“That’s the one.”" },
          { t: 'p', text: "“Good. I like that one.”" },
          { t: 'p', text: "He was asleep before Ellettsville." },
          { t: 'p', text: "Wes watched him sleep and shake at the same time, and held the promise, and found there was not one useful thing he could do with it except keep it. It got heavier every mile." }
        ] },
      { tag: 'Push', text: "“You have to tell Colin.”",
        fx: { stat: { 'sully.bond': -1 }, flag: { sully: 'push' }, log: "The truck home. Sully told you what it wasn’t." },
        blocks: [
          { t: 'p', text: "“I’ll tell Colin when I’m dead. He can footnote it.”" },
          { t: 'p', text: "He turned his face to the window and kept it there." }
        ] }
    ] },
    { t: 'if', cond: "f.barn === 'quit'", then: [
      { t: 'p', text: "Past Ellettsville, Brick spoke. He said it almost shyly, eyes on the road." },
      { t: 'p', text: "“You can still say it, Kincaid. In the truck. That’s the rule.”" },
      { t: 'p', text: "Wes said nothing. Brick nodded, like a man who has been forgiven and knows he hasn’t." }
    ] },
    { t: 'p', text: "People quit in the truck on the way home. That was allowed. Ten pledges rode back to Bloomington in three vehicles, and nobody did. Nobody said a word about the barn, either. It was twenty-four miles." },
    { t: 'card', kind: 'location', text: "The porch · 12:40 AM" },
    { t: 'p', text: "The class went in, or went home. Teo took Sully down the walk to the Accord and put him in the back seat. Sully said he could walk, and walked. Tack came up the steps last, with the lawn chair under his arm and his jacket back on. The pocket was buttoned." },
    { t: 'p', text: "Wes held out his hand. He did not say what for." },
    { t: 'p', text: "Tack looked at the hand." },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "The porch thermometer said thirty-four. Tack leaned the chair against the rail." },
    { t: 'p', text: "“Not tonight. Not tomorrow. Sunday, breakfast. I want one whole day of you without it. I want you to feel where it ain’t.”" },
    { t: 'p', text: "“You do not get to—”" },
    { t: 'p', text: "“There. *Do not.* You hear that?” Tack had not raised his voice. “I’m your number. Chair said. Go to bed, Wesley.”" },
    { t: 'p', text: "It was the serious name. He kept it for when he meant a thing." },
    { t: 'p', text: "Wes went. He did not say good night to him. He would not say anything to him for a day." },
    { t: 'if', cond: "f.barn === 'quit'", then: [
      { t: 'p', text: "He got as far as the top step. The front door stood open behind the storm door, and Colin Ambrose was sitting on the hall stairs in a bathrobe with a paperback shut on one finger. He had heard the trucks come in early. He came out as far as the mat." },
      { t: 'p', text: "“The chair has been informed that a pledge attempted to tender a resignation in a barn.”" },
      { t: 'p', text: "“Yes.”" },
      { t: 'p', text: "“The chair does not accept resignations tendered in barns, trucks, or the month of November. You’re a pledge until I say otherwise. Go to bed.”" },
      { t: 'p', text: "He had now been sent to bed twice in one minute, by two men, on the same porch. Colin went back in to his book." },
      { t: 'set', fx: { flag: { quitRefused: true } } }
    ] },
    { t: 'card', kind: 'location', text: "Briscoe 4 · 1:10 AM" },
    { t: 'p', text: "Teo saw Sully to his room. There was a door open for Wes on five. He took the stairs as far as four." },
    { t: 'p', text: "Isaiah was asleep. Wes went up the ladder in his socks and lay down with his left arm outside the blanket. His thumb and finger went looking for the crown, to give it its twenty turns, and found skin. There was nothing to wind. He lay and felt where it was not." },
    { t: 'if', cond: "s['wes.temperFloor'] >= 2", then: [
      { t: 'set', fx: { setStat: { 'wes.temper': 2 } } }
    ], else: [
      { t: 'set', fx: { setStat: { 'wes.temper': 1 } } }
    ] },
    { t: 'choice', id: 'e8c6_saturday', style: 'action', prompt: "*Saturday. No watch. Nobody is owed anything until Sunday.*", options: [
      { tag: 'Denny', text: "Lake Monroe. Twenty minutes. He has always known exactly where the marina is.",
        fx: { stat: { 'wes.temperFloor': -2 }, flag: { sat: 'denny', denny: true }, log: "Saturday. A day with no watch on it." },
        blocks: [
          { t: 'if', cond: "s['wes.temperFloor'] < 0", then: [ { t: 'set', fx: { setStat: { 'wes.temperFloor': 0 } } } ] },
          { t: 'goto', scene: 'sat_denny' }
        ] },
      { tag: 'Hartsock', text: "The card in his wallet. A number in Fishers.",
        fx: { stat: { 'wes.temperFloor': -1 }, flag: { sat: 'hartsock' }, log: "Saturday. A day with no watch on it." },
        blocks: [
          { t: 'if', cond: "s['wes.temperFloor'] < 0", then: [ { t: 'set', fx: { setStat: { 'wes.temperFloor': 0 } } } ] },
          { t: 'goto', scene: 'sat_hartsock' }
        ] },
      { tag: 'Steps', text: "The stadium steps, before anyone is up. Alone.",
        fx: { stat: { 'wes.want': -2, 'isaiah.bond': -1 }, flag: { sat: 'steps' }, log: "Saturday. A day with no watch on it." },
        goto: 'sat_steps' }
    ] }
  ],
  next: 'sat_steps'
});
