// S6E13 cove_side — "Cove Side" — SEALED PLANT (§14.1) (sc 18; Group D; target ~800). Thu Nov 11, 2010, 5:45 – 5:56 PM.
// Lambda Nu, third floor front; Jim by telephone from the kitchen landline in Carmel. Thanksgiving logistics in Jim's economy; "How's the grip?";
//   fatherSon +1 (< 35) on the unprompted "You all right?" beat.
// THE PLANT [S], EXACT, NEVER EXPLAINED: a cell rings on Jim's end; the receiver goes down on the counter; Jim's half only, at a distance:
//   "A trailer." / "On the cove side." / "No. I'll come down." Then to Wes: "Wednesday. Drive careful." Not a word of Denny's half. Jim says nothing
//   after "Drive careful." on any option. Wes infers only that a cove means the lake, and the lake means Denny; he does not investigate.
// REV-1's Thursday dip is carried ONCE, in lights_on (the walk to Collins); it is NOT repeated here. The ink on his hand is from a_whole_backstory.
// c14 s6e13c14_drive (will | you | ask) -> s6DriveCareful. Fixed: s6JimWednesday, s6DennyTrailer.
PART('cove_side', {
  title: "Cove Side",
  location: "Lambda Nu · third floor front",
  time: 'Thu Nov 11, 2010 · 5:45 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He was at the bathroom sink at the end of the hall with the water running, washing his hands around the writing on the back of the left one, when the phone went in his pocket. He dried the right hand on his jeans and answered it with that." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Dad', items: [
      { from: 'dad', text: "Dad · incoming call", time: 'Thu 5:45 PM' }
    ] },
    { t: 'p', text: "It was the kitchen landline. He could tell by the refrigerator. His father called from the kitchen phone at the end of a clinic day, standing up, before dinner, with his coat still on, and the refrigerator in Carmel had hummed under every one of those calls since the week Wes moved into Briscoe." },
    { t: 'p', text: "“Wes.”" },
    { t: 'p', text: "“Hi, Dad.”" },
    { t: 'p', text: "“Thanksgiving.” Jim Kincaid did not believe in the warm-up. “When does your last class let out Wednesday.”" },
    { t: 'p', text: "“Eleven-fifteen.”" },
    { t: 'p', text: "“Hm.” A short one: a receipt. “Then you’re on the road by noon. Thirty-seven to the interstate. How are the tires.”" },
    { t: 'p', text: "“They’re fine.”" },
    { t: 'p', text: "“Look at them. Put a penny in. Lincoln’s head. If you can see the top of his head, you call me.” A pause, in which Wes could hear him look out the kitchen window. “There’s weather in the forecast for that week.”" },
    { t: 'p', text: "“There’s always weather in the forecast.”" },
    { t: 'p', text: "“There is always weather in the forecast,” his father agreed, as if it were a point in Wes’s favor. “That’s why you look at the tires.” Another pause. “How’s the grip?”" },
    { t: 'p', text: "Wes looked at his right hand, around the phone. It had been fine for a year. His father had asked about it on every call in that year, and Wes had stopped minding somewhere in the first one." },
    { t: 'p', text: "“Fine.”" },
    { t: 'p', text: "“Good.”" },
    { t: 'p', text: "That was usually the end of it. Wes waited for “Call your mother,” and it did not come. Instead there was a silence on the line that his father was doing on purpose. He could hear him decide to go on." },
    { t: 'p', text: "“Your mother says the girl called it off.”" },
    { t: 'p', text: "“Sunday.”" },
    { t: 'p', text: "His father did not fill the pause with anything. He did not say there were other fish, or that it was a long life, or that he had never liked her, which he could not have said, having never met her. He let the pause be the length it needed and then he asked the one question." },
    { t: 'p', text: "“You all right?”" },
    { t: 'p', text: "“I’m all right.”" },
    { t: 'p', text: "“Hm.” A different one. It went down at the end, the way it did over an X-ray he was satisfied with. “You sound it.”" },
    { t: 'p', text: "It was not the first time this week somebody had told him so. It was the first time that the person did not want to know why." },
    { t: 'if', cond: "(s.fatherSon || 0) < 35", then: [ { t: 'set', fx: { stat: { fatherSon: 1 } } } ] },
    { t: 'p', text: "“I am,” Wes said." },
    { t: 'p', text: "On his father’s end a cell phone began to ring. It was the cell phone Teddy had set up for him last winter, with a ring that Teddy had chosen and nobody had ever changed." },
    { t: 'p', text: "“Hold on,” Jim said." },
    { t: 'p', text: "The receiver went down on the counter. Wes heard it knock against the tile and settle. He heard the refrigerator, closer now, and the ring cut off, and his father’s voice go away across the kitchen toward the window, where he always stood with a telephone as if the light helped." },
    { t: 'p', text: "Then nothing, for a while. Somebody was talking to his father and his father was listening." },
    { t: 'p', text: "“A trailer.”" },
    { t: 'p', text: "A long silence. The refrigerator cycled off. In the quiet Wes could hear the kitchen clock, the one over the stove with the rooster on it, which had been slow by four minutes for as long as he could remember." },
    { t: 'p', text: "“On the cove side.”" },
    { t: 'p', text: "Another silence, longer. His father did not say *Hm* into it. He said nothing at all." },
    { t: 'p', text: "“No. I’ll come down.”" },
    { t: 'p', text: "The cell phone snapped shut. It was a sound like a small door. Footsteps came back across the kitchen floor, and the receiver came up off the tile." },
    { t: 'set', fx: { flag: { s6DennyTrailer: true } } },
    { t: 'p', text: "“Wednesday,” his father said. His voice was the same voice. “Drive careful.”" },
    { t: 'set', fx: { flag: { s6JimWednesday: true } } },
    { t: 'choice', id: 's6e13c14_drive', style: 'dialogue', prompt: "*Wednesday. Drive careful.* Your father is back on the line, in the same voice, as if he had never set the phone down.", options: [
      { tag: 'Will', text: "“I will.”",
        fx: { flag: { s6DriveCareful: 'will' }, log: "Thu Nov 11. Dad called about Thanksgiving. I'm driving home Wednesday. I told him I'd drive careful." },
        blocks: [
          { t: 'p', text: "“I will,” Wes said." },
          { t: 'p', text: "His father grunted, once, which was agreement, and hung up." }
        ] },
      { tag: 'You too', text: "“You too. If you go down.”",
        fx: { flag: { s6DriveCareful: 'you' }, log: "Thu Nov 11. Dad called about Thanksgiving. I'm driving home Wednesday. I told him to drive careful too, if he went down." },
        blocks: [
          { t: 'p', text: "“You too,” Wes said. “If you go down.”" },
          { t: 'p', text: "His father grunted, once. It was not yes and it was not no. He hung up." }
        ] },
      { tag: 'Ask', text: "“Everything all right with Denny?”",
        fx: { flag: { s6DriveCareful: 'ask' }, log: "Thu Nov 11. Dad called about Thanksgiving. I'm driving home Wednesday. I asked him if everything was all right with Uncle Denny." },
        blocks: [
          { t: 'p', text: "“Everything all right with Denny?”" },
          { t: 'p', text: "It was a guess. A cove was the lake, and the lake was his uncle, and nobody else his father knew lived on a cove." },
          { t: 'p', text: "There was one breath on the line. Then there was the dial tone." },
          { t: 'p', text: "His father had not said yes. He had not said the name back. He had not said anything." }
        ] }
    ] },
    { t: 'p', text: "Wes stood in the hall with the phone against his ear a second longer than there was any reason to." },
    { t: 'p', text: "Denny was Uncle Denny, at the lake. He fixed outboards and winterized pontoons at a marina on the lake, south of town. He had a blue truck and no watch, and a birdhouse on a fence post in Carmel. That was what Wes knew. He did not know anything else, and he did not go looking. It was his father’s brother and his father’s kitchen, and his father had not asked him for anything." },
    { t: 'p', text: "He put the phone in his pocket. The water in the sink at the end of the hall was still running. He went back and turned it off, and looked at the back of his left hand, where the writing had come through the soap just fine." },
    { t: 'p', text: "He had somewhere to be at eight." }
  ],
  next: 'lights_on'
});
