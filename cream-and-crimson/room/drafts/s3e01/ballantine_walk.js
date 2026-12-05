PART('ballantine_walk', {
  title: "Under Three",
  location: "The walk past Ballantine Hall",
  time: 'Tue Jan 12, 2010 · 10:55 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "fifteen.", time: 'Tue 5:15 AM' },
      { from: 'wes', text: "fifteen.", time: 'Tue 5:16 AM' }
    ] },
    { t: 'p', text: "After that there was an eight o’clock, and after the eight o’clock a lecture in a hall with three hundred seats and one working radiator. After the lecture there was the walk." },
    { t: 'p', text: "Between bells the whole university used it. Four hundred people in coats were going two ways on one strip of concrete under bare trees, with old snow shoveled back to either side and everybody’s breath going straight up. Nobody was with anybody. You walked beside whoever the crowd had put there, for a hundred yards, and never saw them again." },
    { t: 'p', text: "He had his hands in the good coat and his eyes on the back of a red parka. He was thinking about nothing. It was a Tuesday in January and he was allowed." },
    { t: 'p', text: "Then there was somebody on his left who was not whoever the crowd had put there." },
    { t: 'p', text: "She had not come up from behind. He would have heard that. She had come in from the side, where a second path joined the first and the two crowds ran together and the walk was at its fullest, and she had come in already at his speed." },
    { t: 'p', text: "He knew it before he looked, and so he did not look, or not with his head. A navy coat he had never seen. A cream collar standing up out of it, and on the collar, small, catching what sun there was, a gold lamb. Books in the crook of her arm, spines in. Her eyes were on the middle of the walk, forty feet ahead, where there was nothing." },
    { t: 'p', text: "She was a yard away. He could have measured it. The walk was poured in squares, and there was one full square of concrete between her shoes and his, with a seam on either side of it." },
    { t: 'p', text: "It was broad day. He had sat with her on a fire stair at midnight, and on a porch at one in the morning, and had had her voice for seventeen nights down a telephone. There had been a Saturday in Chicago under a sky like a lid. He had never once walked beside her in the sun, on the campus where they both lived." },
    { t: 'p', text: "She did not turn her head. He did not turn his. From ten feet off nobody could have said who was walking with whom." },
    { t: 'p', text: "She spoke at walking pace, to the middle distance, like a woman going over a grocery list." },
    { t: 'p', text: "“The handbook permits conversation with fraternity men in daylight in groups under three. It forbids a new member to enter a men’s chapter house except at a function her chapter has registered. I have read it more carefully than they have. You are one man on a public walk. I can be seen with you now, Kincaid, in a crowd, between bells. I intend to be. It will not be often: the desk has a paddle and four people keeping its hours.”" },
    { t: 'p', text: "A boy on a longboard came down the middle of the walk with one glove out, and the crowd closed up to let him by. Wes went right. She went left. When the boy was through they came back to the square, each to a seam, and the square was still there between them." },
    { t: 'p', text: "*More carefully than they have.* It was his sentence. He had said it to her on a porch in October, about a rule she had written herself, and she had told him then that he’d left a thing lying around. He did not claim it. She had it in good condition." },
    { t: 'p', text: "*Four people keeping its hours.* She had been in that house one day. She already had the number of people watching her, and had put it in the same sentence as a paddle." },
    { t: 'p', text: "*Under three.* He did the count. It came to two. Somebody in an office had written a rule to keep a girl out of groups of boys, and had left her, in black and white, one boy at a time." },
    { t: 'choice', id: 'e1c7_daylight', style: 'dialogue', prompt: "*Daylight. One square of concrete. She has said her piece and is looking at nothing.*", options: [
      { tag: 'Daylight', text: "Talk.",
        fx: { flag: { dayWalk: 'talk' }, log: "Daylight. A yard apart." },
        blocks: [
          { t: 'p', text: "“Whitlock,” he said, to the red parka. “How’s the table of contents.”" },
          { t: 'p', text: "“Chapter four is listed twice and chapter six does not exist. I’ve written to them.”" },
          { t: 'p', text: "“You wrote to them.”" },
          { t: 'p', text: "“On their own stationery. It was in the packet.”" },
          { t: 'p', text: "He laughed. It went up with his breath, in the open, over a public walk. A girl ahead of them glanced back at the laugh. She did not glance at them; there was no *them* to glance at. There was a tall boy laughing at something, and a yard off a girl in a navy coat who had clearly not heard it." },
          { t: 'p', text: "“You have an eight o’clock,” she said. It was not a question. She almost never asked one." },
          { t: 'p', text: "“A man reads his slides to us. Then he reads them again in case we missed him.”" },
          { t: 'p', text: "“And did you?”" },
          { t: 'p', text: "“Not once.”" },
          { t: 'p', text: "“The desk has a paddle,” she said. “It is to be sanded. I was not aware until yesterday that sandpaper came in grades.”" },
          { t: 'p', text: "“It does.”" },
          { t: 'p', text: "“I have found that out. There are numbers. One begins at eighty and proceeds to two-twenty, and the girl who told me so said it as she might have told me about boys.” Her books moved an inch higher on her arm. “I am at one-fifty. I’m told I’m rushing.”" },
          { t: 'p', text: "It was ninety seconds of it. It was the most ordinary talk he had ever had with her, and it was about sandpaper, and he could not have said why it went by so fast." }
        ] },
      { tag: 'Daylight', text: "Let her set the distance.",
        fx: { flag: { dayWalk: 'hers' }, log: "Daylight. A yard apart." },
        blocks: [
          { t: 'p', text: "“Received,” he said, to the red parka." },
          { t: 'p', text: "Then he said nothing. He found her step, which was shorter than his and quicker, and he took his own down to it." },
          { t: 'p', text: "They walked a hundred yards like that. The crowd went by on both sides, talking about a quiz. Her shoes were on the seam and his were on the other one. Her breath went up, and his went up beside it, a yard off, at the same rate. Neither of them spoke at all." },
          { t: 'p', text: "It was the least lonely he had been since New Year’s. He had not expected a sidewalk to manage it." },
          { t: 'p', text: "A boy coming the other way had his whole face in a breakfast burrito. A girl was telling a telephone that she was *literally* outside. Nobody on that walk had any idea that anything was being done on it." },
          { t: 'p', text: "The steps came up on their right. She spoke to them." },
          { t: 'p', text: "“You’re a restful man to be seen with, Kincaid. I’ll remember that.”" },
          { t: 'p', text: "He laughed, once, through his nose. In four months she had called him a good many things, and several of them in writing, signed. Restful was new." }
        ] }
    ] },
    { t: 'p', text: "Ballantine stood over them, nine stories of limestone with its steps full of people going in. Across the Old Crescent the tower clock began on the hour. It went the long way round first, and took its time about it." },
    { t: 'p', text: "She stopped at the bottom step. She did not go up it." },
    { t: 'p', text: "He had had her Tuesdays by heart since October. Whatever she had next was back up the hill behind them, at the other end of the walk she had just come down. The books on her arm were for that room. Nothing she was carrying had any business in this building." },
    { t: 'p', text: "*She had an errand,* he thought. He filed it there. People had them." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "The clock got through its preamble and struck. She turned on the first stroke and went back the way they had come, against four hundred people who were all going the other way. She did not hurry and she did not look round. By the fourth stroke she was a navy coat among navy coats. By the sixth he could not have picked her out, and he was a catcher, and he tried." },
    { t: 'p', text: "It was good to have a friend who could walk next to him in the daytime. He stood on the bottom step of Ballantine with that, and it held his weight. Then he went up the steps with everybody else." }
  ],
  next: 'dani_tuesday'
});
