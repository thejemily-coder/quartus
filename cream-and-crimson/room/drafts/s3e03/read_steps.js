// S3E03 read_steps — "Not kind at the net". Floor/house group (Opus). Two variants on digServer ('asked' canon expectation | 'flyer').
// ruthann.bond: the +1 for 'asked' is already awarded inside teter_clipboard's e3c1 option (clamp 13); NOT repeated here.
// Flag: ruthShoes ('shoes'|'ride'). Ruth Ann: no contractions, not Greek, LaGrange County, no car; says "Wesley".
// "I should tell you that I am not kind at the net." verbatim on both roads. She never says Caroline's name and does not
// mention the desk, the stair or any telephone. meterSmile:'game' (canon E2) is called back on the asked road.
PART('read_steps', {
  title: "Not Kind at the Net",
  location: "Read Center · the front steps",
  time: 'Tue Jan 19, 2010 · 5:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'if', cond: "f.digServer === 'asked'", then: [
      { t: 'p', text: "He waited on the steps of Read, in the open, at the hour she came back from lab." },
      { t: 'p', text: "He knew the hour because he had seen it kept. She came up the walk from the south at twenty to six on the days she had lab, with her books in front of her and her braid down her back, at the speed of a person who had decided long ago what speed was correct. He did not wait round the side, or by the bike rack, or inside the doors where it was warm. He stood on the third step in the last of the daylight, where anybody going in or out of the building could see a boy from Briscoe waiting for somebody, and two people did, and one of them looked twice." },
      { t: 'p', text: "He had a purple marker in his coat pocket and nothing to write on, and a line on a clipboard across campus that had a star at the end of it." },
      { t: 'p', text: "She saw him from a long way off. She did not change her speed. She came up the walk and stopped at the foot of the steps, a measured yard below him, so that for once they were of a height." },
      { t: 'p', text: "“Ruth Ann.”" },
      { t: 'p', text: "“Wesley.”" },
      { t: 'p', text: "He had worked out on the walk over how to put it, and it went out of him at once, and what came out instead was in the wrong order. A team. A Wednesday. They needed somebody. It was a sport. It was late at night, but not very late, nine-forty, and it was co-rec, which meant some of them had to be girls, and they had the rest of them already, and it was volleyball. He said “volleyball” last, as if it were a confession." },
      { t: 'p', text: "She heard all of it out with her books held in front of her in both arms, flat, like a tray she had been asked to carry into a room full of people." },
      { t: 'p', text: "“Is this the game,” she said, “that was lost on Friday?”" },
      { t: 'p', text: "“No. Friday was cups.”" },
      { t: 'p', text: "“I see.” She did not, and did not ask to. She was quiet a moment. He watched her decide to be accurate, which with Ruth Ann was a thing you could watch, like weather crossing a field." },
      { t: 'p', text: "“I have played.” A pause. “I should tell you that I am not kind at the net.”" },
      { t: 'p', text: "“It’s intramural.”" },
      { t: 'p', text: "“That is what the others said.”" },
      { t: 'p', text: "He found he had no answer to that and that he did not need one. She shifted the books a half inch, which was the most she ever moved anything she was holding." },
      { t: 'p', text: "“Who is the captain?”" },
      { t: 'p', text: "“A friend.”" },
      { t: 'p', text: "She took that as it was handed to her, at its face, and did not turn it over to see what kind." },
      { t: 'p', text: "“Wednesday is tomorrow.”" },
      { t: 'p', text: "“It’s tomorrow. I know. It’s short notice.”" },
      { t: 'p', text: "“You said a need.” She looked at him over the books. “I wondered whether you meant it or were being polite. People from Carmel are often being polite.”" },
      { t: 'p', text: "“I meant it. She’s got seven. Without you she forfeits before she’s started.”" },
      { t: 'p', text: "“Then it is a need,” Ruth Ann said, as if that settled a question of law." }
    ], else: [
      { t: 'p', text: "The board by the mailboxes in Read was cork, and every square inch of it had been sold at least twice. A sublease. A lost cat with a face like a judge. Guitar lessons, tear here. A notice from Residence Life about space heaters in a font that had lost patience. He found a gap under a flyer for a Bible study and pinned his into it, with the pushpin she had slid across the table to him with one finger." },
      { t: 'p', text: "**GIRL WANTED (VOLLEYBALL) (NOT WEIRD)**, it said, with a row of tabs along the bottom, each with her number on it." },
      { t: 'p', text: "He knew one girl in this building he could ask and one he could not, and he was asking neither of them. He was asking a corkboard. It seemed, on the walk over, like the considerate way to do it: nobody could be put on the spot by a corkboard, and nobody could be told no by one. Behind him the lobby went about its supper hour, the doors going and the mail slots banging shut, and nobody looked at a boy from Briscoe with a pushpin. He pressed the pin in with his thumb and was stepping back to see if it hung straight when somebody came down the stairs behind him and stopped." },
      { t: 'p', text: "She read it over his shoulder. She read it from the top down to the last tab, the way she read a label on a bottle of something she was about to give a patient. Then she read it again." },
      { t: 'p', text: "“Is this yours?”" },
      { t: 'p', text: "“A friend’s.”" },
      { t: 'p', text: "“It says ‘girl wanted.’”" },
      { t: 'p', text: "“It does.”" },
      { t: 'p', text: "“It also says that it is not weird.”" },
      { t: 'p', text: "“That part’s true.”" },
      { t: 'p', text: "Ruth Ann considered the flyer a while longer, and him beside it. He had the strong impression of being read from the top down as well, and of being found to have a row of tabs along the bottom." },
      { t: 'p', text: "“I have played. I should tell you that I am not kind at the net.”" },
      { t: 'p', text: "Then she reached past him, took the pushpin out of the cork, and lifted the flyer down. She folded it in half and in half again, so that the tabs were inside, and put it in the pocket of her coat. She gave him back the pushpin." },
      { t: 'p', text: "“There,” she said. “It has been answered.”" },
      { t: 'p', text: "“You don’t even know what night it is.”" },
      { t: 'p', text: "“Then you will tell me.”" },
      { t: 'p', text: "So he told her, out of order, the way it had been told to him: Wednesday, the late court, nine-forty, co-rec, which meant some of them had to be girls, and they had seven and needed eight or the whole thing was over before it began. She listened to all of it with her books flat against her coat, like a tray she had been asked to carry into a crowded room." },
      { t: 'p', text: "“It’s intramural,” he said, at the end, in case it helped." },
      { t: 'p', text: "“That is what the others said.”" },
      { t: 'p', text: "“Who is the captain?”" },
      { t: 'p', text: "“The number on the tabs.”" },
      { t: 'p', text: "“That is not a person.”" },
      { t: 'p', text: "“A friend.”" },
      { t: 'p', text: "She took that at its face, as it was handed to her, and did not turn it over to see what kind." }
    ] },
    { t: 'p', text: "“What colour are the shirts?”" },
    { t: 'p', text: "It was not a question he had expected to be asked by anybody, and he had the answer only because he had been shown a laundry bag." },
    { t: 'p', text: "“Sky blue.”" },
    { t: 'p', text: "Something went across her face. It went across and was put away, as you would put a thing away in a drawer and shut it, not hard. He could not have said what it was. She looked at a spot somewhere past his shoulder for exactly as long as it took, and then back at him, and she was the same." },
    { t: 'choice', id: 'e3m4_shoes', style: 'dialogue', prompt: "*She has said yes. She has not said it in those words.*", options: [
      { tag: 'Practical', text: "“Do you own shoes for it?”",
        fx: { flag: { ruthShoes: 'shoes' } },
        blocks: [
          { t: 'p', text: "“Do you own shoes for it?”" },
          { t: 'p', text: "“I own a pair. They are three hours north, in LaGrange County, under my bed, and they are not for courts. They are for grass.” She thought about it. “I will ask Bernie. She has feet.”" },
          { t: 'p', text: "“Most people do.”" },
          { t: 'p', text: "“Most people do not lend them,” Ruth Ann said. It took him until she had turned for the door to see that she had made a joke, and by then it was too late to laugh at it where she could hear." }
        ] },
      { tag: 'Practical', text: "“Do you need a ride?”",
        fx: { flag: { ruthShoes: 'ride' } },
        blocks: [
          { t: 'p', text: "“Do you need a ride?”" },
          { t: 'p', text: "“I walk.” She said it kindly, as you would tell somebody the time. “I have no car, and I arrive in a better temper for it. You will want me in a better temper.”" },
          { t: 'p', text: "“Noted.”" },
          { t: 'p', text: "“I shall need to borrow shoes. Mine are in LaGrange County, and they are not for courts.” She considered. “I will ask across the hall. Bernie has feet.”" }
        ] }
    ] },
    { t: 'p', text: "She went up past him onto the top step. At the door she turned round, with one hand on the bar of it and her books still in the other arm, flat." },
    { t: 'p', text: "“Wednesday,” she said. “Nine-forty.” It was not a question. It was a person writing a thing down where she could find it." },
    { t: 'p', text: "“Nine-forty.”" },
    { t: 'p', text: "“Good evening, Wesley.”" },
    { t: 'p', text: "The door shut behind her on its closer, slowly, the whole way. He stood on the steps a minute longer with the marker in his pocket. He had come to fill a line on a clipboard, and it was filled, and he had the odd sense, walking away down the walk toward Briscoe and the desk, that he had been accepted onto something, and that it was not the team." },
    { t: 'set', fx: { log: "A sixth. She did warn him." } }
  ],
  next: 'dani_tuesday2'
});
