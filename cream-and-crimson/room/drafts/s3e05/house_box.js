// S3E05 house_box — "February 3" ★. Group D (Opus). heat 0.
// Fixed: wes.want +1 (clamp 12; this-episode ceiling +2) -> 10, on every road. colin.bond +1 (clamp 20) -> 12 on both e5m2 options.
// e5m2_mailbox: colinFirst ('asked'|'left'). e5c1_inch ★: bday19 ('print' canon expectation | 'book' | 'call'), one interior paragraph per road before the pick.
// The inch's text is fixed here and quoted verbatim downstream (midnight_nineteen). It names no event, person or chapter.
// 1984 is the only link to her mother and the narration does not state it. The box label's initials (R.H.) are not explained.
// Wes does not know the K-Rho no-association rule [WDK]; his reason on CALL is the handbook's rules about being seen, which he has heard.
PART('house_box', {
  title: "February 3",
  location: "Phi Lambda Nu · the basement library, then the front hall",
  time: 'Mon Feb 1, 2010 · 11:40 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The Lambda Nu library was a room in the basement with no window and four thousand books in it, and the house was proud of both facts. The shelves leaned a little toward the furnace, all of them, as if they had heard something. The books were in an order. Nobody living could say what it was." },
    { t: 'p', text: "Tack stood in the doorway in the blue UK cap with the coffee can of sunflower seeds under his arm and pointed with a seed at the north wall." },
    { t: 'p', text: "“Bottom shelf. All of it. There’s a valve back there the plumber needs at one, and the plumber ain’t movin’ books. He’s a plumber.”" },
    { t: 'p', text: "“Yes, sir.”" },
    { t: 'p', text: "“Abeyance don’t cover plumbin’, Catcher.” He split the seed and looked at the place over Wes’s left ear where the hair was shorter than the right by the width of a finger. He decided not to. “Watch check.”" },
    { t: 'p', text: "“On.”" },
    { t: 'p', text: "“Good.” He went back up, and the stairs told the whole house about it." },
    { t: 'p', text: "The bottom shelf was not books. It was banker’s boxes, eight of them, gone soft at the corners, under a pipe painted cream so many times it looked like the wall had a vein. It sweated. The box tops were spotted where it had been sweating on them since before he was born. Each said the same thing in black marker, in the capitals of somebody who expected to be obeyed:" },
    { t: 'p', text: "**IDS 83-85 / DO NOT TOSS (R.H.)**" },
    { t: 'p', text: "Nobody had tossed them. Nobody had opened them either, by the tape, which had gone the color of weak tea." },
    { t: 'p', text: "He carried four across to the fake-wood paneling and stacked them two and two, and the fifth one’s bottom gave out and put a year of newspapers across the linoleum, in no order at all. So he sat down on the floor and put them in order. It seemed like the least a man could do." },
    { t: 'p', text: "The *Indiana Daily Student* of 1984 was narrower than the one in the bins outside Ballantine, and gray, and it smelled faintly sweet, like an old pencil box. He read it while he sorted. He did not decide to. Volleyball scores, a loss in four games. A bookstore ad for typewriter ribbon. A front page about a blizzard nobody remembered, with a boy holding a cafeteria tray over his head like a roof. A want ad for a typist, three thirty-five an hour, must be accurate. A letter about parking that could have run that morning word for word." },
    { t: 'p', text: "It was the thing he could never explain to his father: that nobody in it knew yet. Every page was the front edge of something. The boy with the tray did not know how the blizzard came out. The man who wanted a typist wanted one *accurate*, underlined, as if he had been burned, and he was out there somewhere now, sixty, with no idea the ad was still in a box under a pipe, still asking. Wes sat on a basement floor with newsprint on the sides of his hands and was happier than he had been all morning, and did not notice that either." },
    { t: 'if', cond: "(s['wes.want'] || 0) < 12", then: [ { t: 'set', fx: { stat: { 'wes.want': 1 } } } ] },
    { t: 'p', text: "Then Friday, February 3, 1984. Page two, the bottom of the left column, under a notice about a blood drive: a box one column wide and one inch tall, ruled on all four sides, with nothing in it but this:" },
    { t: 'beat', text: "**CORRECTION**" },
    { t: 'p', text: "*Because of an editing error, a date in Wednesday’s campus calendar was incorrect. The correct date is Feb. 3. The IDS regrets the error.*" },
    { t: 'p', text: "He read it four times." },
    { t: 'p', text: "It was the only thing in eight boxes that was about a date and nothing else. It did not say what had happened on the third, or to whom. Somebody at a desk had put a thing on the wrong day, and somebody at the same desk had caught it, and by Friday the paper had said so in public, in an inch, and moved on. It touched nobody." },
    { t: 'p', text: "And it was from that year. He knew one other thing about that year on Jordan Avenue, from a photograph of a page, and the inch had nothing to do with it, which was the whole point of the inch. It was a date in a box. It was a correction. He laughed, once, out loud, by himself on a basement floor, and the furnace answered." },
    { t: 'p', text: "He was halfway up the stairs before he knew what for, and he did not think the word until he heard himself say, at the bunker door, “I need a pair of scissors,” and then, inside his own head and nowhere else, *gift*, which sat down in him like it had been waiting in the hall." },
    { t: 'p', text: "Tack was on the couch with the television off. He held out his hand, and Wes put the page in it, and Tack read it with his jaw going on a seed. He looked at the date at the top. He did not look at Wes at all, which was a way of looking at him." },
    { t: 'p', text: "“It’s house property.”" },
    { t: 'p', text: "Wes waited." },
    { t: 'p', text: "Tack spat the shell into the coffee can. “It’s also been under a pipe since Reagan.” He reached into the end-table drawer, past a deck of cards and a photograph of a little girl in a bee costume, and came out with orange-handled scissors, which he held out handles first. “Cut it straight.”" },
    { t: 'p', text: "Wes cut it straight, slowly, along the outside of the rule, so the box kept all four sides and a hair of white beyond them. It lay on his palm, an inch of 1984, weighing nothing. Tack had gone back to the television that was not on." },
    { t: 'p', text: "He did not ask what it was for. He had a face for not asking that he had brought home from somewhere a long way off, and he kept it on, and Wes was grateful to it." },
    { t: 'p', text: "He opened the Morrow at the back, past the Russian campaign, and laid the inch flat against the endpaper and pressed it under his palm the way his mother pressed a leaf in a phone book. Then he went down and moved the last three boxes and swept up. The valve was where Tack had said, green and perfectly reachable, waiting for a man who wasn’t going to move books." },
    { t: 'p', text: "At five to twelve he came up into the front hall with the book under his arm and newsprint to the wrist, and Colin was standing at the mailbox." },
    { t: 'p', text: "The mail did not come until afternoon. Everybody in the house knew that, Colin best of all, and he was standing at the black iron box by the door in his tweed with his hands in his pockets and a paperback in the left one, looking at the flap as if it had said something rude and he was deciding whether to let it go." },
    { t: 'choice', id: 'e5m2_mailbox', style: 'action', prompt: "*Colin, at a mailbox, before the mail.*", options: [
      { tag: 'Ask', text: "Ask him what he’s waiting for.",
        fx: { flag: { colinFirst: 'asked' } },
        blocks: [
          { t: 'p', text: "“Expecting something?”" },
          { t: 'p', text: "Colin put on the reading glasses he did not need. “It’s the first,” he said. “Things come on the first.”" },
          { t: 'p', text: "He meant Columbus. Columbus had heard Wes in a room a week ago and said nothing since, and a ruling would come in an envelope, and envelopes came on the first, if there was any order in the world, and Colin needed there to be." },
          { t: 'p', text: "He looked at Wes over the glasses and seemed to hear himself. “Nothing,” he said. “Go to class.”" }
        ] },
      { tag: 'Leave it', text: "Say “It’s the first” and leave it.",
        fx: { flag: { colinFirst: 'left' } },
        blocks: [
          { t: 'p', text: "“It’s the first,” Wes said." },
          { t: 'p', text: "Colin did not look round. “It is.”" },
          { t: 'p', text: "They stood there a moment longer, a senior and a pledge who was not quite one, looking at an iron flap that would not open for three hours, in the same direction, which in that house was a way of keeping a man company." }
        ] }
    ] },
    { t: 'if', cond: "(s['colin.bond'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'colin.bond': 1 } } } ] },
    { t: 'p', text: "Nothing had come. Colin went into the dining room. Wes stood by the radiator with the gray cordless on it and the book under his arm, and felt the inch in there, which was not possible; but he felt it." },
    { t: 'p', text: "He had until Wednesday to get an inch from a basement on Jordan Avenue to a girl on a stair at Read without walking it there, and he stood on the worn place in the hall rug and thought about it the way he had been taught to think about a runner on first: all the ways there were, and then the one." },
    { t: 'p', text: "He could keep the inch, and buy her the same thing over again in her own register: a classified in Wednesday’s *Daily Student*, cash at a counter, no name, saying that the date was right and where the real one could be found. She read everything set in type as though it might be lying to her. Anybody on campus could read it. Nobody on campus could read it but her." },
    { t: 'p', text: "Or he could give her the thing itself. Tomorrow night at Wells her handbook would lie open at her elbow at the page with the forty names, the buff card standing in the gutter with his initials on it. The inch would go behind the card. One object, no words, where only she would open it, under Lincoln’s nose." },
    { t: 'p', text: "Or nothing would change hands at all. He would read it to her at midnight, all three sentences and the date, and keep it for her. Her handbook had a great many rules about what a new member could be seen doing with a fraternity man, and they came down to being seen. An object was a thing that could be seen. A sentence on a telephone at midnight was not." },
    { t: 'choice', id: 'e5c1_inch', style: 'action', prompt: "*One column inch. How does it get to her?*", options: [
      { tag: 'Print', text: "Print it. Buy the classified; keep the inch.",
        fx: { flag: { bday19: 'print' }, log: "Mon Feb 1. One column inch, Feb. 3, 1984. Cut straight." },
        blocks: [
          { t: 'p', text: "He looked at his watch. Twelve-oh-two. Ernie Pyle Hall was a ten-minute walk and he had a class at two, and he had cash in his wallet, which was the only way a thing like this could be paid for." },
          { t: 'p', text: "The real one would stay flat at the back of a library book, and the one with his money in it would go out to every bin on campus, and only one person would know there was anything in it to find." }
        ] },
      { tag: 'Book', text: "Put it in the book. Behind the card, at Wells, tomorrow.",
        fx: { flag: { bday19: 'book' }, log: "Mon Feb 1. One column inch, Feb. 3, 1984. Cut straight." },
        blocks: [
          { t: 'p', text: "Tomorrow night, then. Eleven seconds, if she got up for anything, and she always got up for something. He did not plan the eleven seconds. He had caught for nine years and knew that the throw you planned was the throw that went into center field." },
          { t: 'p', text: "He left it where it was, flat at the back of the Morrow, between Napoleon and the endpaper. It would ride to Wells under his arm. It had come twenty-six years in a box; it could come one more day in a book." }
        ] },
      { tag: 'Call', text: "Read it to her on the call. Keep it for her.",
        fx: { flag: { bday19: 'call' }, log: "Mon Feb 1. One column inch, Feb. 3, 1984. Cut straight." },
        blocks: [
          { t: 'p', text: "Midnight, then. He would read it to her and hold it, and it would be hers in every way except the one that could get her in trouble, and when the day came that she could be seen collecting things, he would hand it over in daylight." },
          { t: 'p', text: "He checked that it was flat. It was flat. He closed the Morrow on it the way you close a door on a sleeping kid." }
        ] }
    ] },
    { t: 'p', text: "He washed the 1984 off his hands at the kitchen sink and went out the front door with the book, into a cold noon with no shadows in it." }
  ],
  next: 'reid_walk'
});
