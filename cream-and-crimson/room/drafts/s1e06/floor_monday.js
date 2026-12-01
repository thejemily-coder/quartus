PART('floor_monday', {
  title: "Three Names",
  location: "Briscoe Quad · the fourth-floor hall; the room",
  time: "Mon Oct 12, 2009 · 5:30 PM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "By half past five on Monday the fourth floor had a seam in it. You could not put a finger on it. You could feel where it was." },
    { t: 'p', text: "Juice’s door was shut with a towel rolled along the bottom, the way you do against smoke. Through it, low, Kid Cudi went around the same song and came back to the top and went around again. It had been going since Saturday. It was Teo’s door too, but Teo was at the house until eleven every night this week, running the kitchen, and nobody had said why, and nobody on the floor needed it said." },
    { t: 'p', text: "Wes was in the hall because he could not be in the room. Isaiah had been in a gym since two with forty men and one door." },
    { t: 'p', text: "Tanner came out of the bathroom with a towel over his shoulder and saw him at the end of the hall. He found something on his phone. He clicked at the Storm all the way back to his room without looking up, and shut the door with both hands." },
    { t: 'p', text: "Naveen was in his own doorway with the MacBook open on his forearm like a waiter’s towel." },
    { t: 'p', text: "“My mother has been crying since seven a.m.,” he said. “Not her prize. She’s in math. It’s a solidarity cry.” He scrolled. “Also, the *IDS* ran it. Page three.”" },
    { t: 'p', text: "He did not need to say what. Wes had heard the other thing at seven, from a radio in the bathroom. It had not gone to a man from Chicago. He had thought one sentence under the water and texted it to nobody." },
    { t: 'p', text: "“How much?”" },
    { t: 'p', text: "“Three inches.” Naveen shut the lid. “Which in column terms is a shrug.”" },
    { t: 'p', text: "Reid Halloran came up the north stairs at twenty to six, because the elevator still said OUT OF ODER, in Trevor’s handwriting. He had a hunter-green quarter-zip and a sack of sandwiches from the place that delivers on bicycles, and he worked the hall the way he worked a room, clockwise." },
    { t: 'p', text: "“My guys,” he said, to the hall in general. He knocked on Juice’s door with one knuckle. “Jason. Sandwich. Open up, it’s medicinal.”" },
    { t: 'p', text: "The song went around. Reid waited a decent interval with his head tipped toward the wood, listening. Then he crouched, set a sandwich on the towel against the door, label out, and squared it with two fingers." },
    { t: 'p', text: "Tanner’s door opened all the way. “Reid. *Man.*” A one-armed hug, something said low into Tanner’s wet hair that the hall did not get, a sandwich. Tanner closed the door looking at the carpet." },
    { t: 'p', text: "Then Reid was in Wes’s doorway, and the smile got there about when he did." },
    { t: 'p', text: "Up close he looked like a man who had slept in a chair for three nights, because he had. The sunburn across his nose had gone sallow. The nails on the hand holding the sack were bitten down to nothing." },
    { t: 'p', text: "“Kincaid. You are a hard man to thank.”" },
    { t: 'if', cond: "f.reidReply === 'sent'", then: [
      { t: 'p', text: "“*Anybody would have,*” he said, the way you read a fortune cookie out loud. “I got it. I’m choosing to ignore it.”" }
    ] },
    { t: 'p', text: "“How’d you get my number?”" },
    { t: 'p', text: "“Jason.” A thumb down the hall. “Don’t be mad at him. I asked nice.” He held out a sandwich and Wes took it, because it was being held out. “I’ve been up there every day. Julie’s a rock. She brought *me* a sandwich. I’m supposed to be—”" },
    { t: 'p', text: "He didn’t finish it. He touched his nose." },
    { t: 'if', cond: "f.icu === 'alone' || f.icu === 'isaiah'", then: [
      { t: 'p', text: "Wes had read it upside down on a legal pad, in the handwriting of a woman who wrote down who sent what. *Reid Halloran: phone charger; Owen’s phone (left at the house); a fruit thing; here Fri, Sat, Sun.* It was the longest entry on the page." }
    ] },
    { t: 'p', text: "Reid looked past him into the room, at the bunk beds, at the top one, as if working out how a man got up there. He asked the next thing lightly." },
    { t: 'p', text: "“Did he say anything? When you were with him. Before the ambulance.”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "Something went out of Reid’s shoulders. It could have been grief. It could have been three nights in a chair. Wes stood in his own doorway holding a sandwich and could not tell, and he had been reading faces across a dinner table all his life." },
    { t: 'choice', id: 'e6m4_reid', style: 'dialogue', prompt: "*“You are a hard man to thank.”*", options: [
      { tag: 'Deflect', text: "“Anybody would’ve.”",
        fx: { flag: { reidDoor: 'anybody' }, log: "Monday. Two people came to the door." },
        blocks: [
          { t: 'p', text: "“Anybody would’ve.”" },
          { t: 'p', text: "“No,” Reid said. “They wouldn’t. That’s the—” He stopped. For one second there was a person in the doorway who was about to say a true thing, and Wes watched him stand at the edge of it." },
          { t: 'p', text: "Then: “No. They wouldn’t. You’re a good dude, Kincaid.”" },
          { t: 'p', text: "He meant it. That was the part Wes could not get around." }
        ] },
      { tag: 'What he saw', text: "“He was already on his side when I got there. Somebody knew what they were doing.”",
        fx: { stat: { 'reid.radar': 2, 'case.owen': 1 }, flag: { reidDoor: 'side' }, log: "Monday. Two people came to the door." },
        blocks: [
          { t: 'p', text: "“He was already on his side when I got there. Somebody knew what they were doing.”" },
          { t: 'p', text: "The smile was a half second late. “Huh.” The nose. “Lucky.”" },
          { t: 'p', text: "He looked at Wes a moment longer than the sentence needed. Then the smile caught up all the way. “That’s lucky, man.”" }
        ] },
      { tag: 'Kind', text: "“How’s his mom doing?”",
        fx: { flag: { reidDoor: 'mom' }, log: "Monday. Two people came to the door." },
        blocks: [
          { t: 'p', text: "“How’s his mom doing?”" },
          { t: 'p', text: "Reid lit up, and it was real. He told the sandwich story in full: ham on white, in wax paper, from her own tote, with a note on it that said *REID* in capitals. She was teaching him euchre in the waiting room on a tray table. “I am *terrible.* She trumps me and then she apologizes. In Batesville that’s a combination.”" },
          { t: 'p', text: "Wes laughed. Standing there, he liked him. He actually liked him, and he filed that he did." }
        ] }
    ] },
    { t: 'p', text: "At the door Reid turned back, already halfway to the stairs, with the sack swinging." },
    { t: 'p', text: "“Hey. Care says your study group’s got you on accruals and you’re hopeless, and she’s taking it personally. Don’t tell her I told you she said it. She’d issue a statement.”" },
    { t: 'p', text: "He laughed at his own joke, first and loudest. It was a good joke. Then he was gone down the north stairs, and the song behind the towel went around." },
    { t: 'p', text: "Wes stood in the doorway with that. A study group, in a boyfriend’s mouth, said fondly, on the fourth floor of Briscoe. It was the safest place in Indiana for it to be said." },
    { t: 'p', text: "He put the sandwich on Isaiah’s desk, for later." },
    { t: 'card', kind: 'time', text: "6:15 PM" },
    { t: 'p', text: "Isaiah came in with no expression on at all. He was in the practice shirt. He had worn it to the tryout, which was either faith or tempting it. He sat on the bottom bunk and started unlacing the left shoe." },
    { t: 'p', text: "Wes had learned not to ask a man a question he was carrying up four flights. He sat on the desk chair backward and waited." },
    { t: 'p', text: "“Forty guys,” Isaiah said. “One door.” The left shoe came off. He set it down square. He started on the right. “They don’t post it. I had it in my head they’d post it. They *read* it. A manager with a clipboard, in the tunnel. Three names.”" },
    { t: 'p', text: "The right shoe. He set it beside the other. Then he looked up." },
    { t: 'p', text: "“Third one was *Booker.* He said it like it was a word.”" },
    { t: 'p', text: "Wes didn’t trust what it would come out as. He nodded, once and then again, and Isaiah watched him do it, and the expression came on all at once, the whole porch light." },
    { t: 'p', text: "He took out the Samsung and dialed Warren Township and put it on speaker, flat on his palm, held out between them like a plate." },
    { t: 'p', text: "It did not finish the first ring." },
    { t: 'p', text: "“Daddy.”" },
    { t: 'p', text: "“Say it.”" },
    { t: 'p', text: "“They read it.”" },
    { t: 'p', text: "Nothing. A whole room in Indianapolis with nothing in it. Then a sound came down the line that a deacon makes, and it was not a word, and then it was. “Thank You. Thank You, Lord. You heard him. You heard my boy—” and behind it Yvette Booker shouting to the back of the house, *Reggie, what, Reggie,* and two girls screaming the way girls scream at a concert, high and not stopping." },
    { t: 'p', text: "Isaiah held the phone out at arm’s length and laughed with his whole face. His other hand was flat on his own chest, over the breastbone, and it stayed there." },
    { t: 'p', text: "His father prayed for four minutes. Isaiah let him have every one of them." },
    { t: 'p', text: "Afterward the room was quiet. Isaiah lay back on the bunk with his socks on and his hands folded on his stomach, and looked at the slats of the bunk over him." },
    { t: 'p', text: "“Tomorrow at ten,” he said." },
    { t: 'p', text: "“I know.”" },
    { t: 'p', text: "“I said I’d tell you the day, and I told you. I’m not telling you twice.”" },
    { t: 'p', text: "“I’m driving.”" },
    { t: 'p', text: "A while. “…Yeah.” He closed his eyes. “You’re driving.”" }
  ],
  next: 'chapter_commons'
});
