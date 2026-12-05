PART('four_minutes', {
  title: "Not Always Eleven",
  location: "Briscoe Quad · the north stairwell, between three and four",
  time: 'Wed Jan 13, 2010 · 6:55 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "It rang at five to seven." },
    { t: 'p', text: "That had never happened. He was in the hall outside 4N-12 with a towel over his shoulder and a toothbrush in his fist, and the phone went in his pocket, and it said CORRECTIONS DESK, at an hour when people were still eating. He was through the fire door and on the step with the penny before the third ring. The toothbrush came too." },
    { t: 'p', text: "“The desk has four minutes and a paddle. It told you it would not always be eleven.”" },
    { t: 'p', text: "“It did.”" },
    { t: 'p', text: "“You sound surprised. The desk gave notice on Monday. It was in the last paragraph.”" },
    { t: 'p', text: "“I read the last paragraph. I didn’t think it meant supper.”" },
    { t: 'p', text: "She was not on a stair and she was not in a car. She was in a hallway with a carpet in it. Somewhere near her a vacuum cleaner was being run by a person with a grudge; it went up to a baseboard and hit it, and backed off, and hit it again." },
    { t: 'p', text: "“The desk is outside a study room,” she said, low. “It has been excused for the length of one drink of water. There is a fountain. I am standing at it. That is the whole of my alibi and it is four minutes deep.”" },
    { t: 'p', text: "“Report.”" },
    { t: 'p', text: "“The paddle has a first coat.”" },
    { t: 'p', text: "“What color?”" },
    { t: 'p', text: "“Cream, obviously; I asked for any other color and was shown the same color under two names. One was ‘ivory.’ The other was ‘heritage.’ I held them to a window. Kincaid, they were the same can.”" },
    { t: 'p', text: "He laughed with a toothbrush in his hand. It went up the stairwell and he let it." },
    { t: 'p', text: "“I took heritage. I was told it was the popular choice.” The vacuum struck the baseboard. “Also: Miss Blanton has been elected president of the pledge class. By a margin, after the desk declined.”" },
    { t: 'p', text: "He waited. That was all she said about that." },
    { t: 'p', text: "“Entered,” he said." },
    { t: 'p', text: "“Thank you. Now the source. One item; you can see what I have to work with.”" },
    { t: 'p', text: "“Lincoln’s got the whiteboard up. Text the word, ten dollars, it goes on your phone bill. He’s keeping a tally for the floor.”" },
    { t: 'p', text: "“What does it stand at?”" },
    { t: 'p', text: "“Fourteen at noon.”" },
    { t: 'p', text: "“Then it’s past twenty by now. Floors are competitive. Tell Mr. Zhou the desk gave from Lake Forest’s telephone bill and enjoyed it.”" },
    { t: 'p', text: "“He’ll want it for the board.”" },
    { t: 'p', text: "“He may not have it for the board. He may have it for the minutes.” A door opened near her, and the vacuum was louder, and then the door shut on it. Her voice came down to almost nothing. “That’s time. Good night, Kincaid. Early.”" },
    { t: 'p', text: "“Good night, Whitlock.”" },
    { t: 'beat', text: "*4:03*" },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "It was 6:59. He had been told about a can of paint and an election, and he had told about a whiteboard. She had not asked what he was doing with his evening, and he could not have told her. At 6:59 he had the whole of it, and nothing in it." },
    { t: 'p', text: "He went and brushed his teeth." },
    { t: 'card', kind: 'time', text: "8:20 PM" },
    { t: 'p', text: "He was at his desk with chapter fifteen when the phone lit up next to it." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'IMMY (FOOTNOTES)', items: [
      { from: 'immy', text: "KINCAID. PAGE 412 IS A LIE AND I CAN PROVE IT. COLLINS. I BOUGHT THE VAMPIRE WEEKEND YESTERDAY. BRING NOTHING.", time: 'Wed 8:20 PM' }
    ] },
    { t: 'p', text: "Through the wall and down the hall, from the lounge, at the same moment, came Lincoln’s voice. He had it pitched for a trading floor." },
    { t: 'p', text: "“Twenty-two! Who is twenty-three!”" },
    { t: 'p', text: "His coat was on the back of the chair. The door was open on the hall." },
    { t: 'choice', id: 'e1c10_wednesday', style: 'phone', app: 'sms', owner: 'wes', thread: 'IMMY (FOOTNOTES)', time: '8:22 PM', prompt: "*It is Wednesday and it is his. Collins is eight minutes one way. The lounge is forty feet the other.*", options: [
      { tag: 'Want', text: "“on my way. 412 is fine.”", sms: "on my way. 412 is fine.",
        fx: { flag: { immyS3: 1 } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'IMMY (FOOTNOTES)', items: [
            { from: 'immy', text: "412 IS NOT FINE. SIDE DOOR. EIGHT MINUTES.", time: 'Wed 8:23 PM' }
          ] },
          { t: 'p', text: "He was grinning at a telephone. He took the coat off the chair. In the lounge they had found twenty-three, and somebody was beating on a table." }
        ],
        then: 'collins_cousins' },
      { tag: 'Want', text: "“can’t tonight. floor’s doing a thing for haiti. monday, bring the proof.”", sms: "can’t tonight. floor’s doing a thing for haiti. monday, bring the proof.",
        fx: { flag: { immyS3: 0 } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'IMMY (FOOTNOTES)', items: [
            { from: 'immy', text: "ACCEPTABLE. THAT IS A BETTER REASON THAN MOST. TEN DOLLARS FROM ME IN SPIRIT AND TEN IN FACT, I JUST SENT IT. MONDAY. 412 WILL KEEP. IT HAS KEPT SINCE 1935.", time: 'Wed 8:24 PM' }
          ] },
          { t: 'p', text: "He was grinning at a telephone. He left the coat where it was. In the lounge nobody had come forward as twenty-three, and Lincoln was asking again, by room number." }
        ],
        then: 'floor_drive' }
    ] }
  ]
});
