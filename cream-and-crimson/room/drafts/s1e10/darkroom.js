PART('darkroom', {
  title: "Proof",
  location: "The Kincaid basement · the darkroom · the basement stairs",
  time: 'Thu Nov 26, 2009 · 11:10 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He had not gone to bed. At ten past eleven he went down to the basement in his socks." },
    { t: 'p', text: "It was his mother’s basement: the ping-pong table with laundry folded on it by owner, Connor’s weight bench, the Christmas boxes already pulled out to the front of the shelves. By the furnace, on a shelf of their own, were four of the birdhouses, the ones that had never been hung. He had gone past them all his life without slowing. He went past them now." },
    { t: 'p', text: "There was a towel laid along the bottom of the half-bath door, and a red line under the towel. He knocked the family knock, two and then one." },
    { t: 'p', text: "“It’s safe. Come in fast.”" },
    { t: 'p', text: "It was the size of a closet, and red. His father had plumbed it for her the summer before last. He had done it in one weekend, without being asked and without a word, the way he fixed everything. There was a tray, and tongs, and an enlarger with a timer on it. A clothesline ran over the utility sink with six prints pegged along it. Arcade Fire was coming out of a paint-spattered boom box on the floor, turned low. It was the one about the tunnels." },
    { t: 'p', text: "Nora stood at the tray in a Carmel Diving sweatshirt. She had not been entitled to it for a year. She wore it anyway." },
    { t: 'p', text: "“Dani snores,” she reported. “Like a small, confident dog. I’ve been exiled by my own sister for laughing.”" },
    { t: 'p', text: "“You like her.”" },
    { t: 'p', text: "“I *like* her. Don’t make it weird. You make things weird by being grateful.”" },
    { t: 'p', text: "“I’m not grateful.”" },
    { t: 'p', text: "“You’re radiating it. Mom wrote her on the board, you know. In the bad marker. The bad marker doesn’t come off. There’s a dentist appointment on there from 2004.”" },
    { t: 'p', text: "She turned a sheet over in the tray with the tongs, and studied him across it. The red light took the detail out of a face and left the shape." },
    { t: 'p', text: "“You were in the kitchen a long time.”" },
    { t: 'p', text: "“Dad wanted to see the hand.”" },
    { t: 'p', text: "“And?”" },
    { t: 'p', text: "“It’s fine. I was lucky in the tooth.”" },
    { t: 'p', text: "“That’s him talking.” She went on studying. “That’s a new face. I don’t have that one filed.”" },
    { t: 'p', text: "“It’s late.”" },
    { t: 'p', text: "“It’s eleven.” But she let it go. She put the tongs down, and unpegged one print, and held it out to him by its corners." },
    { t: 'p', text: "“Edges only. It’s not all the way dry.”" },
    { t: 'p', text: "Hoosier Hysteria, in October. It was him. He was in the middle of a laugh, with his head back and nothing in front of his face at all. Teddy was up on his shoulders with both fists in the air. The light came from the floor of an arena and got under both their chins." },
    { t: 'p', text: "It was very good. It was the kind of picture a family frames. He looked at the boy in it for some time, as you look at somebody you knew in grade school." },
    { t: 'p', text: "“First one since.”" },
    { t: 'p', text: "She did not say since what. In that house there was one since." },
    { t: 'p', text: "“I’ve been looking for a year and a half. Every time I got you, you were doing the face. The fine face. Then that.” She shrugged with one shoulder. “I wanted proof. So I’d have it. In case.”" },
    { t: 'p', text: "He did not ask in case of what." },
    { t: 'p', text: "On the shelf over the sink stood a steel tank with a lid on it. Today was in there, a whole cul-de-sac of it. He looked at the tank." },
    { t: 'p', text: "“No,” Nora said. “It’ll be whatever it is.”" },
    { t: 'p', text: "He looked down the line instead. Five prints hung facing the room. The sixth was at the far end, and it was pegged with its face to the tile." },
    { t: 'p', text: "A contact sheet lay on the lid of the toilet. One frame on it had a grease-pencil circle around it. He counted along the strip without meaning to. Nineteen. Under a safelight it was a gray thumbnail, the size of a stamp: a person, in a pale coat." },
    { t: 'p', text: "He looked. She saw him look." },
    { t: 'p', text: "“That one’s not for you. I met a photographer.”" },
    { t: 'p', text: "“The desk met a photographer,” he said, before he thought." },
    { t: 'p', text: "Nora’s head came up." },
    { t: 'p', text: "“…Who’s the desk?”" },
    { t: 'p', text: "“Nobody. A joke.”" },
    { t: 'p', text: "“Huh,” said his sister." },
    { t: 'p', text: "He had seen her type that. He had never had it from her out loud, in a small tiled room, with nothing else going on. It was flat, and it came down at the end like something set on a counter. It was not Carmel’s vowel, and it was not hers. He had heard it in exactly one other mouth. He stood in the red light and did not know where his sister had got it." },
    { t: 'p', text: "She was still holding the print." },
    { t: 'choice', id: 'e10c10_nora', style: 'dialogue', prompt: "*She is holding out a photograph of you laughing.*", options: [
      { tag: 'Ask her', text: "“Are you okay? Not the family version.”",
        fx: { stat: { 'wes.asks': 1, 'nora.trust': 1 }, flag: { nora10: 'asked', noraAskAgain: true }, log: "The basement. Red light. First one since." },
        blocks: [
          { t: 'p', text: "“Are you okay? Not the family version.”" },
          { t: 'p', text: "The timer on the enlarger ticked. She put the tongs down." },
          { t: 'p', text: "“That’s the first time you’ve asked that.”" },
          { t: 'p', text: "“I know.”" },
          { t: 'p', text: "“Like, ever. You ask if I’m okay. You never ask *that.*”" },
          { t: 'p', text: "She was a long time over it. She was deciding something, and he could see that it was not about him. The song on the floor ended and the next one started." },
          { t: 'p', text: "“Not at Thanksgiving.”" },
          { t: 'p', text: "“Okay.”" },
          { t: 'p', text: "“Don’t okay me. I mean it’s a real answer. I have one. It’s not for tonight.”" },
          { t: 'p', text: "She turned and pegged the print back up on the line, at his end, so that he would have to take it down himself." },
          { t: 'p', text: "“Ask again. Put it on a calendar. I’m serious.”" },
          { t: 'p', text: "“The one in the hall?”" },
          { t: 'p', text: "“God, no. Your own.”" }
        ] },
      { tag: 'Hers', text: "“What are you working on? The one in the tank.”",
        fx: { stat: { 'nora.trust': 1 }, flag: { nora10: 'work' }, log: "The basement. Red light. First one since." },
        blocks: [
          { t: 'p', text: "“What are you working on? The one in the tank.”" },
          { t: 'p', text: "She gave him a look, to find out whether he was being polite. He was not. So she told him. The yearbook would not run what she wanted to shoot, and she was shooting it anyway." },
          { t: 'p', text: "“Hands. People’s hands doing things. Dad washing a pan. Isaiah holding a sign. Yours, today, catching a ball wrong.”" },
          { t: 'p', text: "“Mine.”" },
          { t: 'p', text: "“You’ve got a new one. I got it before and after.”" },
          { t: 'p', text: "She did not say before and after what. She laid the print in his left hand, by the edges, and went back to her tray." }
        ] },
      { tag: 'Thanks', text: "“Thank you.”",
        fx: { flag: { nora10: 'thanks' }, log: "The basement. Red light. First one since." },
        blocks: [
          { t: 'p', text: "“Thank you.”" },
          { t: 'p', text: "“Don’t. It’s not a present. It’s evidence.” She very nearly smiled. “You can keep it, though. I made two.”" },
          { t: 'p', text: "She did not say who the second one was for. He took the print by its edges." }
        ] },
      { tag: 'Careful', text: "“You didn’t have to.”",
        fx: { stat: { 'nora.trust': -1 }, flag: { nora10: 'careful' }, log: "The basement. Red light. First one since." },
        blocks: [
          { t: 'p', text: "He took it by the edges. “You didn’t have to.”" },
          { t: 'p', text: "“Careful voice. That’s a strike.”" },
          { t: 'p', text: "She took the print back out of his hand. She looked at it, at the boy with his head back, and gave it to him again, harder." },
          { t: 'p', text: "“I know I didn’t have to. That’s what makes it a thing I did.”" }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "11:31 PM" },
    { t: 'p', text: "His phone went in his pocket, and lit, and showed through the denim." },
    { t: 'p', text: "“*Out.* That’s a light. I have paper open.”" },
    { t: 'p', text: "He went out, fast, and got the door shut behind him and the towel back along the bottom of it with his foot. He read the thing at the bottom of the basement stairs, by its own glow." },
    { t: 'if', cond: "f.offer === 'owen'", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'Julie Renner', items: [
        { from: 'Julie Renner', text: "He told me you asked him. Nobody has asked him anything since October. I have a list. You are on it twice now. Happy Thanksgiving. J. Renner", time: '11:31 PM' }
      ] },
      { t: 'p', text: "He had been on a list of hers since an ICU. He had not known that a person could be put on one twice. She had signed it, as she signed everything, as if a text could be subpoenaed." }
    ], else: [
      { t: 'if', cond: "f.offer === 'card'", then: [
        { t: 'phone', app: 'sms', owner: 'wes', thread: 'Lincoln', items: [
          { from: 'Lincoln', text: "A man telephoned the Briscoe desk today. He asked which resident of four north owns a camera. The clerk did not know. In my country we would now move the rice cooker. I have moved the rice cooker. This is a strange holiday.", time: '11:31 PM' }
        ] },
        { t: 'set', fx: { flag: { cardMoved: true } } },
        { t: 'p', text: "A man had telephoned. Wes had spent thirty-one frames in a trophy room without asking the person who had taken them. A week later that person was in East Chicago on a holiday that was not his, moving an appliance. The card was where nobody would look. It was only somewhere else now, and Wes did not know where, and that was correct." }
      ], else: [
        { t: 'phone', app: 'sms', owner: 'wes', thread: 'Julie Renner', items: [
          { from: 'Julie Renner', text: "He told me you said no to someone for him. I'd have said the same. He would like to have been asked. So would I. Happy Thanksgiving anyway. J. Renner", time: '11:31 PM' }
        ] },
        { t: 'p', text: "He read it twice. *He would like to have been asked.* It was fair. She had put it between a thank-you and a holiday so that it could not be mistaken for anything else. And she had signed it." }
      ] }
    ] },
    { t: 'p', text: "The door opened at the top of the stairs." },
    { t: 'p', text: "It was Dani, in a T-shirt of Maggie’s that said IU SCHOOL OF MEDICINE and came down to her knees. Her hair was up and she had a glass in her hand. She had come down for ice. She came down four steps toward him and stopped." },
    { t: 'p', text: "“That’s as far as I go. Your ma said bats.”" },
    { t: 'p', text: "“She said *ears* of a bat.”" },
    { t: 'p', text: "“I heard what I heard.” She shook the glass at him. “Saturday. One o’clock. Exit two fifty-three. Don’t be early, my ma’s not done with the garage.”" },
    { t: 'p', text: "“One o’clock.”" },
    { t: 'p', text: "“Bring the pie.” She looked past him, at the red line under the door. “What’s she got down there?”" },
    { t: 'p', text: "“Evidence.”" },
    { t: 'p', text: "“Of what.”" },
    { t: 'p', text: "“Me. Laughing.”" },
    { t: 'p', text: "“Good. I been saying. Nobody believes me.”" },
    { t: 'p', text: "He went up nine steps, to the one below hers. She kissed him once, quickly. Her mouth was cold from the ice." },
    { t: 'p', text: "“Night, Carmel. Good house.”" },
    { t: 'p', text: "She went up. The door shut. The ceiling creaked over his head in a line. It went along the hall as far as Maggie’s room, and stopped." }
  ],
  next: 'cut_winnetka'
});
