// S4E12 this_much — "Not This Week" — TIER-1 (Ruth Ann) — SET PIECE — heat 4 [X-lite].
// Briscoe 4N-12. Tue May 4, 9:58 PM – Wed May 5, 12:44 AM. Wes, Ruth Ann. Isaiah at the Banneker lock-in (tape on the door: *behave.*).
// m7 s4e12m7_phone (desk | drawer) before the knock; the ONE flicker (a laptop shut at 9:31) lives there and nowhere else.
// DISTINCT from Apr 28: lamp on without discussion; pins out uncounted; she looks; she says what she wishes to learn; by hand, mutual;
// her first time bringing him off; his belt crossed by her hand only; her slip stays; his hand over cotton as on the 28th, easier.
// HER LINE (c4 s4e12c4_line: plain | thanks | where): "This much. Not that. I am not saying never. I am saying not this week."
// After: the telephone that did not light ("We studied. In person." / "Ah."). Hair down under the coat; the Read side vestibule,
// both panes; a kiss behind the door; "Good night, Wesley."
// NEVER: "not yet"; "fence"; intercourse or oral; girlfriend/together; love; her doubting; a comparison; Caroline beyond the telephone.
// Flags: raSecondNight, raThisMuch, s4e12Line, s4e12Phone. Stats: ruthann.bond +1 (20); ruthann.heat set 5.
PART('this_much', {
  title: "Not This Week",
  location: "Briscoe Quad · 4N-12",
  time: 'Tue May 4, 2010 · 9:58 PM',
  pov: 'wes',
  heat: 4,
  blocks: [
    { t: 'p', text: "There was a strip of masking tape on the outside of the door of 4N-12, at eye level, in Isaiah’s small lowercase." },
    { t: 'p', text: "*behave.*" },
    { t: 'p', text: "Isaiah had left at four with a duffel bag and a whistle. Banneker was locking forty children into a gymnasium until seven in the morning, to celebrate the end of the school year, and Simone had put him down for the overnight. He had labelled the door on his way out. Wes read it standing in the hall with his bag on his shoulder. He left it where it was." },
    { t: 'p', text: "The room was already put away. He had done that at five, before the library, so that he would not be doing it at ten. The sheets on the bottom bunk were clean, and this time the stapler had been allowed to stay where it lived." },
    { t: 'p', text: "She had told him on Sunday, at the side door of Read, in one breath. *Tuesday. Ten. Mr. Booker will be in a gymnasium. I have asked him, and he looked at the ceiling again.* She had told Caroline on Monday morning where she would be, as she had the week before. Ruth Ann did not let a thing be found out. She announced it, to everyone it touched, in the order they were owed it." },
    { t: 'p', text: "He took his phone out of his pocket." },
    { t: 'p', text: "Last Wednesday it had lit on this desk among her hairpins, and she had looked at it a moment longer than she had looked at anything else all night. It was not going to light tonight. The person who rang it had sat across a table from him since half past six. At 9:31 a laptop had shut. *You will be late, Kincaid.* He stood with the phone in his hand, and it went through him once, the whole length of him: the click of the lid, and two cups of tea on a table, and a girl who had not opened a book. Then it was through." },
    { t: 'p', text: "He was not bringing a library into this room. Somebody was coming here on purpose. She had told everyone concerned, and she was owed the whole of him. He found, a little to his surprise, that the whole of him was available." },
    { t: 'choice', id: 's4e12m7_phone', style: 'action', prompt: "*It is four minutes to ten.*", options: [
      { tag: 'Desk', text: "Put the phone face down on the desk.",
        fx: { flag: { s4e12Phone: 'desk' }, log: "Tue May 4, 4N-12. Before Ruth Ann knocked I put my phone face down on the desk." },
        blocks: [
          { t: 'p', text: "He set it face down on the desk, by the lamp, square to the edge. It was in plain sight and it was not looking at anybody." }
        ] },
      { tag: 'Drawer', text: "Put it in the desk drawer.",
        fx: { flag: { s4e12Phone: 'drawer' }, log: "Tue May 4, 4N-12. Before Ruth Ann knocked I put my phone in the desk drawer." },
        blocks: [
          { t: 'p', text: "He opened the desk drawer and laid it in on top of the index cards, and shut the drawer on it. He had never put it in a drawer for anyone." }
        ] }
    ] },
    { t: 'p', text: "Two knocks, evenly spaced." },
    { t: 'p', text: "She stood in the hall in the long gray coat with her hands folded in front of her. She was exactly on time, and she was reading the door." },
    { t: 'p', text: "“Good evening, Wesley. I have signed your building’s book. Mr. Trevor wished you to come down and fetch me. I said that you would be putting things away, and that I knew the stair.” She had not looked away from the tape. “I have also written half past twelve in his margin. He did not object. I believe he has given me the margin.”" },
    { t: 'p', text: "“That’s Isaiah,” Wes said. “The tape. He’s at a lock-in till seven.”" },
    { t: 'p', text: "“It does not say which of us he means.”" },
    { t: 'p', text: "“Me. It’s always me.”" },
    { t: 'p', text: "A half second." },
    { t: 'p', text: "“That is a pity,” said Ruth Ann. “I had thought to take a share of it.”" },
    { t: 'set', fx: { flag: { raSecondNight: true } } },
    { t: 'p', text: "She came in. He shut the door, and she hung her own coat on the hook behind it, without being shown the hook. It was the dark green dress under it, the one from race night, and the cream cardigan. The flat brown shoes went under his desk chair, heel to heel." },
    { t: 'p', text: "The lamp was on. She looked at it, and then at him, and neither of them said a word about it. She sat down sideways on the desk chair with one arm along the back of it. Then she reached up and began taking the pins out of her hair as another girl would have taken off her earrings, by the handful, into the pocket of the cardigan. She did not count them." },
    { t: 'p', text: "“What does Mr. Booker do with forty children for fifteen hours?”" },
    { t: 'p', text: "“Dodgeball till ten. Then a movie. He says the trick is to wear them out before they find out they’re not tired.”" },
    { t: 'p', text: "“That is the trick with calves also.” The last pin went into the pocket. Her hair came down over the chair back in its long loose turns, and she shook her head once to settle it, and did not wait to be looked at. “My examination is at nine. I have studied since Friday. There is a point past which a person is only moving the book. I reached it at four o’clock, and I was glad, because I had somewhere to be.”" },
    { t: 'p', text: "Last Wednesday she had stood in that doorway and given him her terms like a person reading out a lease. Tonight she was in his chair in her stocking feet with her hair down, and she seemed entirely comfortable. She was looking at him with open, unhurried interest. He realized he had been looked at that way once before, by a girl deciding whether to drink a beer." },
    { t: 'p', text: "“I have decided what I would like to learn tonight,” Ruth Ann said." },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“Last week I was looked at. You were good at it. I learned a great deal, and nearly all of it was about myself.” She folded her hands on the chair back. “I have thought since that it was an uneven lesson. I have had the body on four examinations, Wesley. I can name everything on you in two languages. In all that time nobody has asked me what I wanted from one, and I have not asked myself. I am asking tonight. I would like to look. And I would like to learn how it is done, to you, with my hand. I would like to be shown it once and then left to it.”" },
    { t: 'p', text: "His mouth had gone dry somewhere in the middle of that. “Okay,” he said again." },
    { t: 'p', text: "“You say it as though it were a small thing.”" },
    { t: 'p', text: "“It’s not a small thing.”" },
    { t: 'p', text: "A half second." },
    { t: 'p', text: "“No,” said Ruth Ann. “I saw the outline last week.”" },
    { t: 'p', text: "He laughed, and she looked pleased with herself, and got up, and crossed the three feet of floor while he was still laughing, and kissed him. It was not a test and she was not finding anything out. She kissed him as someone who had done it eight or nine times now, and liked it, and had been thinking about it during beta-blockers. Her hands went up under the back of his T-shirt, both of them, cool and square, and stayed." },
    { t: 'p', text: "“Off,” she said, into his mouth. He took it off. She did not fold it this time." },
    { t: 'p', text: "She stepped back and undid the cardigan and laid it on the chair. Then she gathered the green dress in both hands and drew it off over her head, in one motion, hair and all, and laid it on the cardigan. She stood under his lamp in the white cotton slip with its narrow straps. Her arms and shoulders were bare. The straps stayed up." },
    { t: 'p', text: "“This remains,” she said, with a hand flat on the slip at her stomach. “I would like you to lie down.”" },
    { t: 'p', text: "He lay back on the bottom bunk. She knelt up beside him on the mattress with her hair hanging forward, and laid her palm on his chest as she had a week ago, and drew it down over his ribs and his stomach to the buckle of his belt. Last week it had stopped there." },
    { t: 'p', text: "“I have changed my mind about this,” said Ruth Ann. “Only about this. I will tell you about the rest when we come to it.”" },
    { t: 'p', text: "She undid the buckle herself. She was slow at it, and she did not let him help. She took the jeans and his shorts together in both hands, and he lifted his hips, and she drew them down to his thighs. He had been hard since *I saw the outline.* She sat back on her heels and looked." },
    { t: 'p', text: "She looked for a long time. It was not shy, and it was not a performance of not being shy. She had been examined on this and never shown it. He felt it jump under her eyes, and saw her see that." },
    { t: 'p', text: "“It is not like the drawing,” she said." },
    { t: 'p', text: "“Which way?”" },
    { t: 'p', text: "“The drawing is at rest. It is a poor drawing.” She reached out and put one fingertip on him, low, and drew it up the underside to the head, slowly, and watched his stomach tighten. “And nobody told me it was warm. It is the warmest part of you.” She closed her hand round him. “Show me. Once. Then take your hand away.”" },
    { t: 'p', text: "He put his hand over hers. He tightened her grip, a good deal more than she would have dared, and moved her hand the length of him, up over the head and down. He did it twice. Then he took his hand away and laid it on the sheet." },
    { t: 'p', text: "She had it in three strokes. After that she watched his face and not her hand. Her fist went up and down him in a long even pull, firm, and in no hurry at all. When the skin dragged she stopped. She lifted her palm to her mouth and licked it, flat, like a woman wetting a thread for a needle, and took hold of him again. His breath came out through his teeth." },
    { t: 'p', text: "“Your breathing tells me before you do,” she said. “That is convenient. No. Do not help. You said you would leave me to it.”" },
    { t: 'p', text: "He left her to it, with his fists in the sheet. She learned, in about a minute, that her thumb across the head on the upstroke brought his hips up off the bed. Having learned it she did it every time, and did not vary it to be clever. Her hair swung against his thigh. Her other hand was spread flat on his stomach, feeling what the muscle did." },
    { t: 'p', text: "“Ruth Ann. I’m going to—”" },
    { t: 'p', text: "“Yes. I know what it is going to do. I would like to see it done.”" },
    { t: 'p', text: "She did not speed up and she did not let go. He came with his back arched off Isaiah’s clean sheet and a sound in his throat, hard, in long pulses across his own stomach and over her wrist. She kept her fist moving through all of it, more gently each time, and then held him, quite still, while he shook. He had held still for her in the same way a week ago, and she had not forgotten it." },
    { t: 'p', text: "Then she looked at her wrist, and at his stomach, and at his face. She smiled with her whole mouth, which he had seen perhaps four times since September." },
    { t: 'p', text: "“That,” said Ruth Ann, “is a result.”" },
    { t: 'p', text: "A half second." },
    { t: 'p', text: "“The textbook gives a volume. I think the textbook was being modest.”" },
    { t: 'p', text: "He laughed until the bunk shook. She took the towel he reached down for her and cleaned him with it herself, his stomach and then her own wrist, folding it to a fresh side between. Then she lay down along him in the slip and put her mouth against his jaw." },
    { t: 'p', text: "“Now I would like mine. As it was on Wednesday. Outside the cloth.”" },
    { t: 'p', text: "He turned on his side to her and put his hand up under the hem of the slip, along the inside of her thigh. The plain cotton was hot, and wet through before he had touched it. She let her knee fall open against his hip. He found the place through the cloth at once, and she breathed out, a long breath, into his neck." },
    { t: 'p', text: "“It is easier,” she said, with interest. “I thought that it might be. I know where it is going this time. I do not have to watch the road.”" },
    { t: 'p', text: "He kissed her and kept his fingers circling. His other hand found her breast through the slip, and the nipple standing hard under the cotton, and he rolled it under his thumb until her hips began to lift into his hand. He wanted more of her. His fingertips went to the elastic at the crease of her thigh and slid under it, a half inch, onto bare skin and damp hair. They stopped there. It was a question." },
    { t: 'p', text: "Her hand came down over his wrist before he could take it back. She did not push it away. She held it where it was." },
    { t: 'p', text: "“This much,” said Ruth Ann. Her voice was low and entirely steady. “Not that.”" },
    { t: 'p', text: "She opened her eyes and looked at him from four inches." },
    { t: 'p', text: "“I am not saying never, Wesley. I am saying not this week.”" },
    { t: 'choice', id: 's4e12c4_line', style: 'dialogue', prompt: "*“I am saying not this week.”*", options: [
      { tag: 'Plain', text: "“This much.”",
        fx: { flag: { raThisMuch: true, s4e12Line: 'plain' }, log: "Tue May 4, 4N-12. Ruth Ann said this much, not that, and not this week. I said it back to her and meant it." },
        blocks: [
          { t: 'p', text: "“This much,” he said." },
          { t: 'p', text: "He brought his fingers back out from under the elastic and laid them where they had been, over the cloth. It cost him nothing he was not glad to spend. She kept her hand on his wrist a moment longer, to feel that he had meant it, and then let go." },
          { t: 'p', text: "“Yes,” she said. “You have it exactly.”" }
        ] },
      { tag: 'Thanks', text: "“Thank you for saying it before I had to guess.”",
        fx: { flag: { raThisMuch: true, s4e12Line: 'thanks' }, log: "Tue May 4, 4N-12. Ruth Ann said this much, not that, and not this week. I thanked her for saying it before I had to guess." },
        blocks: [
          { t: 'p', text: "“Thank you,” he said. “For saying it before I had to guess.”" },
          { t: 'p', text: "He brought his fingers back out from under the elastic and laid them where they had been, over the cloth. She kept her hand on his wrist and regarded him." },
          { t: 'p', text: "“I told you at this door that you would not have to,” she said. “I am glad to find that I keep my word in the dark as well. It is not dark. You take my meaning.”" }
        ] },
      { tag: 'Ask', text: "“Show me where. Same as last time.”",
        fx: { flag: { raThisMuch: true, s4e12Line: 'where' }, log: "Tue May 4, 4N-12. Ruth Ann said this much, not that, and not this week. I asked her to show me where, as I did on the 28th." },
        blocks: [
          { t: 'p', text: "“Show me where,” he said. “Same as last time.”" },
          { t: 'p', text: "She took him by the wrist. She drew his hand out from under the elastic, and brought it back a few inches, and set his fingers down over the cotton where they had been. She pressed them there with her own." },
          { t: 'p', text: "“Here,” she said. “You have been here before. It has not moved.”" },
          { t: 'p', text: "A half second." },
          { t: 'p', text: "“I have moved everything else. I thought one thing should be left for you to find.”" }
        ] }
    ] },
    { t: 'set', fx: { setStat: { 'ruthann.heat': 5 }, stat: { 'ruthann.bond': 1 } } },
    { t: 'p', text: "She was not troubled by it. She had said where the line ran as she would have said where she kept her keys, and then she put her arm round his neck and moved against his hand again. It had not been a refusal of him. She had only been telling him how to get her there." },
    { t: 'p', text: "He got her there. It came up through her slowly this time, and she let it, with her forehead against his cheek and her thighs closing hard on his wrist. Near the end she said his name once, the whole of it, quietly. Then she went taut all along him and shuddered, long and nearly silent, with her fingers tight in the hair at the back of his neck. He held his hand still until she had finished." },
    { t: 'p', text: "After a while she laughed, once, low, against his shoulder." },
    { t: 'p', text: "“I saw that one coming,” said Ruth Ann. “I had expected to prefer the surprise. I do not. I prefer to see it coming.”" },
    { t: 'card', kind: 'time', text: "12:09 AM" },
    { t: 'p', text: "They lay on the narrow bed with the lamp on. She had her head on his shoulder and her hair over his chest and one knee across his legs. The slip was twisted round her and she had not straightened it, which from Ruth Ann was something like a speech. She was describing the route by which heparin leaves the body. It was the last thing she had read before four o’clock, and she wanted to see whether it was still there. It was still there. She seemed to find that very satisfactory." },
    { t: 'if', cond: "f.s4e12Phone === 'drawer'", then: [
      { t: 'p', text: "She stopped in the middle of the kidneys." },
      { t: 'p', text: "“I have not heard your telephone,” she said. “It is past her hour.”" },
      { t: 'p', text: "“It’s in the drawer.”" },
      { t: 'p', text: "“A drawer would not stop it. I have heard one through a wall.” She said it mildly, to the underside of the top bunk. “It has not sounded.”" }
    ], else: [
      { t: 'p', text: "She stopped in the middle of the kidneys. She had turned her head on his shoulder. She was looking at the desk, where his phone lay face down by the lamp with no light under its edges." },
      { t: 'p', text: "“Your telephone has not lit,” she said, mildly. “It is past her hour.”" }
    ] },
    { t: 'p', text: "“We studied,” Wes said. “Tonight. In person. At the library.”" },
    { t: 'p', text: "“Ah.”" },
    { t: 'p', text: "She took it in the way she took in a figure somebody read out to her. It went wherever she kept such things. Then she finished the kidneys." },
    { t: 'p', text: "He lay under her hair and listened to the end of heparin. He could not remember when a night had last asked so little of him. She knew the name. He had said it to her under a lamp at Read, and she had decided anyway. She had told everyone, and come up his stairs on time. She had said in a full sentence what she wanted, and had got it. There was nothing in this room for him to manage. He had forgotten that a person could be wanted with nothing held against him. It was a relief like taking off a wet coat, and he was still feeling it at half past twelve." },
    { t: 'p', text: "She sat up at twenty-eight past, by his watch, which she lifted off the desk to consult and handed to him without winding. She put on the dress and the cardigan and the shoes. She did not put up her hair. She gathered it in both hands and dropped it down the back of the gray coat, inside the collar." },
    { t: 'p', text: "“It is half past twelve in the week of examinations,” she said, to his look. “Nobody on Jordan Avenue is awake enough to tell a bishop.”" },
    { t: 'p', text: "He walked her to Read. It was section twelve, and it was also that he wanted another eleven minutes of her. The night was warm. Every window in Teter was lit, and behind each one somebody was bent over a book. She walked with her hands in her coat pockets, among the pins, and told him that a calf, when it is finally tired, lies down in the middle of whatever it was doing." },
    { t: 'p', text: "At the side door she looked through both panes, both ways, the outer door and the inner. The vestibule was empty. She drew him in onto the rubber mat and kissed him behind the door. It was a long kiss. She had both hands inside his jacket, and she took her time about ending it." },
    { t: 'p', text: "“I am going to sleep well,” she said. She had her card out. “I wished you to know whose doing that is.”" },
    { t: 'p', text: "“Good luck at nine.”" },
    { t: 'p', text: "“I do not require luck. I require the kidneys, and I have them.” She put the card to the reader. “Good night, Wesley.”" },
    { t: 'p', text: "She went in, and up, with her hair down her back." },
    { t: 'p', text: "He was on four north again by a quarter to one. The tape was still on the door. He left it for Isaiah to take down." }
  ],
  next: 'the_other_bed'
});
