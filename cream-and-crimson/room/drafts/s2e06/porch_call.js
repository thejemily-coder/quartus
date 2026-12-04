PART('porch_call', {
  title: "The Desk Knows the Porch",
  location: "The front steps of Lambda Nu, Jordan Avenue · the back stairs, Lake Forest (heard)",
  time: 'Tue Dec 29, 2009 · 12:00 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He was on the top step of Lambda Nu with the Accord in sight at the curb. The engine was running for the heat. In the back seat a boy of eleven was asleep in his coat, with a foam finger on." },
    { t: 'p', text: "He had never seen Jordan Avenue shut. There was no bass in any wall. There was not a cup on any lawn. The cold had the whole street, and it was doing nothing with it." },
    { t: 'p', text: "Across the way Zeta Chi was dark. The shutters were closed, and the two letters over the door were not lit. He had been looking at them for a minute. He had seen them smaller than that, lately." },
    { t: 'p', text: "The phone rang on the hour." },
    { t: 'p', text: "“Statement,” he said. “I’m on a porch.”" },
    { t: 'p', text: "It took her half a second." },
    { t: 'p', text: "“The desk knows the porch.”" },
    { t: 'p', text: "“It’s dark over there.”" },
    { t: 'p', text: "“I should hope so. It’s the twenty-eighth.”" },
    { t: 'p', text: "“Twenty-ninth, here.”" },
    { t: 'p', text: "“…The desk stands corrected by a time zone. Kincaid. That has never happened.”" },
    { t: 'p', text: "“There’s nobody on this street. Nineteen houses. I counted four lights.”" },
    { t: 'p', text: "“Then there is nobody left on that street to keep a column,” she said, “and you may say what you like.”" },
    { t: 'p', text: "He did not say what he would like. He looked at it. It was the most room she had given him since a staircase. He took the next thing along instead." },
    { t: 'p', text: "“Isaiah played. Two minutes. One rebound.”" },
    { t: 'p', text: "“Is he in the box score?”" },
    { t: 'p', text: "“He’s in the box score.”" },
    { t: 'p', text: "“A man who plays is in a box score. I shall have it framed. Does he know he’s been entered?”" },
    { t: 'p', text: "“His dad pointed at him.”" },
    { t: 'p', text: "There was a silence. It was not one of the kinds he had a name for." },
    { t: 'p', text: "“…In front of people?”" },
    { t: 'p', text: "“In front of whoever was there.”" },
    { t: 'p', text: "“How extraordinary,” she said, quite quietly. He could hear her not saying something. He thought it had a toast in it." },
    { t: 'if', cond: "f.card === 'read'", then: [
      { t: 'p', text: "“And I read a man his mail.”" }
    ], else: [
      { t: 'p', text: "“And I sat with a man while he read his mail.”" }
    ] },
    { t: 'p', text: "“Was it good mail?”" },
    { t: 'p', text: "“It was from a mother.”" },
    { t: 'p', text: "“Then it was accurate,” she said, “whatever else it was.”" },
    { t: 'p', text: "A stair creaked in Illinois. On Jordan Avenue the Accord ticked over at the curb. Between the two of them there was a street, and he was the only one on it." },
    { t: 'choice', id: 'e6m11_porch', style: 'dialogue', prompt: "*Nobody is keeping a column. He may say what he likes.*", options: [
      { tag: 'Near it', text: "“I’d rather be on this porch with the lights on.”",
        fx: { flag: { porchCall: 'lights' } },
        blocks: [
          { t: 'p', text: "“I’d rather be on this porch with the lights on,” he said." },
          { t: 'p', text: "He meant both sides of the street. He did not say so. She did not make him." },
          { t: 'p', text: "“That is in January. The desk has a calendar.”" },
          { t: 'p', text: "A breath." },
          { t: 'p', text: "“The desk has, in fact, looked at it.”" }
        ] },
      { tag: 'Home, as an object', text: "“Nora printed Christmas Eve. I’m not allowed to have it till January.”",
        fx: { flag: { porchCall: 'print' } },
        blocks: [
          { t: 'p', text: "“Nora printed Christmas Eve,” he said. “I’m not allowed to have it till January.”" },
          { t: 'if', cond: "f.xmasNight === 'stay'", then: [
            { t: 'p', text: "He had rocked it in the stop bath himself, for thirty seconds, under instruction. It had a hair on it. He had been told what month." }
          ], else: [
            { t: 'p', text: "He had seen it on Saturday, on a shower rod, held by a clothespin. He had been told not to touch it, and what month." }
          ] },
          { t: 'p', text: "“What is it of?”" },
          { t: 'p', text: "“Three guys under a light bulb.”" },
          { t: 'p', text: "She had been handed a year on Christmas night, and a birdhouse, and a man with an orange. He heard her count to three." },
          { t: 'p', text: "“Then I should like to see it. That is not a request. It is a statement about what I should like.”" }
        ] },
      { tag: 'Quiet', text: "Say nothing. Let her hear the street.",
        fx: { flag: { porchCall: 'street' } },
        blocks: [
          { t: 'p', text: "He said nothing. He took the phone an inch off his ear and held it toward the road." },
          { t: 'p', text: "Six seconds of a dark avenue in Indiana went down a line to a staircase in Illinois. A furnace came on in somebody’s basement. That was all there was in it." },
          { t: 'p', text: "“Thank you,” she said. “I’d forgotten what it sounds like with nobody performing on it.”" }
        ] },
      { text: "“What did you mean by ‘yet’?”", cond: "false",
        lockedHint: "She said two words. He has both of them. Asking for a third would be a way of not believing the first two." }
    ] },
    { t: 'p', text: "She let that stand as long as she let anything. Then she went to the vehicle." },
    { t: 'p', text: "“Is the boy of eleven in the vehicle?”" },
    { t: 'p', text: "“Asleep. With a foam finger on.”" },
    { t: 'p', text: "“Then drive the limit, Kincaid. A witness on file says you do.”" },
    { t: 'p', text: "It was in blue ballpoint on his mother’s refrigerator, under a magnet shaped like Indiana. The witness shared a room with her and wrote a very upright hand." },
    { t: 'p', text: "“Good night, Whitlock.”" },
    { t: 'p', text: "“Good night. The desk is closed.”" },
    { t: 'p', text: "A click." },
    { t: 'beat', text: "*11:04*" },
    { t: 'p', text: "He sat one more minute on a dark street, looking at two unlit letters. Then he went down to the car." }
  ],
  next: 'cut_steak'
});
