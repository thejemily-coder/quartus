PART('maeve_post', {
  title: "Mobile Uploads",
  location: "The Kincaid house · the den",
  time: 'Sat Dec 26, 2009 · 12:08 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The family Dell lived on a desk in the corner of the den, beside the pull-out, which had been folded back into a couch at seven and still had the shape of a man in it. The mouse pad was Teddy’s third-grade school picture, laminated at a Walgreens. You moved the arrow across a boy with no front teeth and a clip-on tie." },
    { t: 'p', text: "Teddy wanted to know whether the Jets were any good. The Colts had them tomorrow at four-fifteen. Teddy had their record, obviously, but he wanted it *confirmed,* by a second source, on a screen, and he stood at Wes’s shoulder with half a ham sandwich to watch it happen." },
    { t: 'p', text: "Facebook came up first, because somebody in that house had made it the home page and nobody would admit to it. He logged in. The News Feed. Somebody’s ham. Somebody’s bowl picks. Somebody’s dog in a sweater that it had not consented to. Then:" },
    { t: 'phone', app: 'fb', owner: 'wes', items: [
      { kind: 'photo', from: 'maeve', album: 'Mobile Uploads', text: "— with Reid Halloran. CARE GOT LAVALIERED!!!!!! ♥ ZX ♥ finally REID", time: 'Today at 9:02am',
        likes: ['Jimmy Calloway','l2','l3','l4','l5','l6','l7','l8','l9','l10','l11','l12','l13','l14','l15','l16','l17','l18','l19','l20','l21','l22','l23','l24','l25','l26','l27','l28','l29','l30','l31','l32','l33','l34','l35','l36','l37','l38','l39','l40','l41','l42','l43','l44','l45','l46','l47','l48','l49','l50','l51','l52','l53','l54','l55','l56','l57','l58'] },
      { kind: 'news', from: 'Jordan Ave Confidential', text: "Zeta locks it down. Ring loading…", time: 'Today at 10:15am' }
    ] },
    { t: 'p', text: "There was no face in the photograph." },
    { t: 'p', text: "It had been taken from about four inches. It was a throat: the hollow at the base of it, the long edge of a collarbone, the line of a jaw held up and a little to one side, as if somebody had just told it to be. Across the hollow lay a gold chain as fine as a thread, and on the chain, the size of a thumbnail, two Greek letters." },
    { t: 'p', text: "He knew the letters. They were nailed up in wood across the front of a house on Jordan Avenue, and he had looked at them out of a window every day since August." },
    { t: 'p', text: "He knew the throat, too, though he had no right to. He had sat across a table from it on the fourth floor of Wells, under a clipboard that said minutes would be kept, for the better part of a semester, and he would have known it on a screen the size of a stamp." },
    { t: 'p', text: "It was in his feed because Reid Halloran was in it, by tag, and Reid Halloran had accepted his friend request the week of bid night, with a thumbs-up in the message, because Reid accepted everybody. He and Caroline Whitlock were not friends on Facebook. Nobody looking at this screen could have drawn a line from one of them to the other. That had been the point of a great many things." },
    { t: 'p', text: "Under it, Jordan Ave Confidential had already been and gone. Fifty-eight people liked it. There were eleven comments, mostly by girls with three names." },
    { t: 'p', text: "So that was the tick." },
    { t: 'p', text: "He had had it against his ear for twenty-seven minutes, small and metal on the case of a BlackBerry, every time she moved on the stair. He had listened for it. He had thought it was the phone." },
    { t: 'if', cond: "f.jewelry === 'fit'", then: [
      { t: 'p', text: "*It was fastened for me. I’m told they sit high at first.*" },
      { t: 'p', text: "She had told him. She had told him in the only way the rule left open, and he had found the one question inside it, and she had answered that and nothing else." }
    ], else: [
      { t: 'p', text: "*Statement. I was given jewelry.*" },
      { t: 'p', text: "She had told him. She had told him in the only way the rule left open, and taken it back before he could be made to carry it." }
    ] },
    { t: 'p', text: "He was carrying it anyway, at noon, in his parents’ den, with his hand on a third-grader’s face." },
    { t: 'set', fx: { stat: { 'wes.belief': -2 }, flag: { lavalierSeen: true } } },
    { t: 'p', text: "“What’s lavaliered?” said Teddy, with his mouth full." },
    { t: 'p', text: "Connor was on the couch under a thermodynamics book he had been on the same page of since Wednesday. He had done three years in West Lafayette, where it was done, and he did not look up." },
    { t: 'p', text: "“It’s when a guy gives his girlfriend his letters. On a necklace. It’s the thing before you pin her.”" },
    { t: 'p', text: "“What’s pinning?”" },
    { t: 'p', text: "“It’s the thing before a ring.”" },
    { t: 'p', text: "Teddy worked it out. “So it’s, like, a pre-pre-ring.”" },
    { t: 'p', text: "“It’s a pre-pre-ring.”" },
    { t: 'p', text: "Teddy leaned in over Wes’s shoulder and considered the screen with the seriousness he gave a box score. “She doesn’t have a head.”" },
    { t: 'p', text: "“It’s a close-up, Ted.”" },
    { t: 'p', text: "“Is she happy?”" },
    { t: 'p', text: "Nobody in the den could answer that from a photograph. Connor tried. He looked up from the book for the first time, at the monitor across the room, from the couch." },
    { t: 'p', text: "“She’s probably smiling, bud. You just can’t see it.”" },
    { t: 'p', text: "“Then how do you know?”" },
    { t: 'p', text: "Connor thought about it, honestly, as he thought about everything. “You don’t,” he said, and went back to the page he had been on since Wednesday." },
    { t: 'choice', id: 'e6m7_post', style: 'action', prompt: "*A girl with no head, and fifty-eight people who like this.*", options: [
      { tag: 'Shut it', text: "Close the window. Look up the Jets.",
        fx: { flag: { postSeen: 'closed' }, log: "Saturday, noon. Somebody’s little sister posts a photograph of a throat." },
        blocks: [
          { t: 'p', text: "He closed it. The Jets came up on the next page with their helmet and their numbers." },
          { t: 'p', text: "“Seven and seven,” he told Teddy. “They’re not good. They’re alive.”" },
          { t: 'p', text: "“Is that enough?”" },
          { t: 'p', text: "“Sometimes.”" }
        ] },
      { tag: 'Look', text: "Look at it until the screen saver comes.",
        fx: { flag: { postSeen: 'looked' }, log: "Saturday, noon. Somebody’s little sister posts a photograph of a throat." },
        blocks: [
          { t: 'p', text: "Teddy lost interest and went to find out about the Jets from Connor, who knew. Wes left his hand off the mouse and looked." },
          { t: 'p', text: "Chin up. Somebody had told her chin up. He had caught for nine years and he could tell a posed thing from a thing at rest, a runner leading off from a runner who meant it. This was a jaw doing what it had been asked." },
          { t: 'p', text: "The screen went dark, and then the screen saver came: the family at the Dunes in 2003, everybody squinting, Teddy a baby in a hat. Nora was laughing in it, with her mouth wide open, at something just out of the frame." }
        ] },
      { tag: 'Read', text: "Click the name under it. Read the comments.",
        fx: { flag: { postSeen: 'read' }, log: "Saturday, noon. Somebody’s little sister posts a photograph of a throat." },
        blocks: [
          { t: 'p', text: "He clicked. The page took its time, the way that Dell took its time with everything." },
          { t: 'p', text: "*OMG CARE!!* *so deserved* *future mrs. H* *ZX sweetheart 2010 calling it.* Eleven, and then a twelfth while he was reading, from a girl in Wilmette, who just wrote *STOP.*" },
          { t: 'p', text: "One from Reid himself, an hour old." },
          { t: 'p', text: "*luckiest guy in winnetka.*" },
          { t: 'p', text: "He meant it. That was the worst of the comments. Wes read it twice." }
        ] }
    ] },
    { t: 'p', text: "He did not text anyone. There was nobody to text it to, and the one person there was had a rule about it, and he had a rule about her rule. He got up and let Teddy have the chair." },
    { t: 'p', text: "That night, before eleven Central, he looked once more, standing up, with his coat still on. Two hundred and twelve people liked this." }
  ],
  next: 'cut_louisville'
});
