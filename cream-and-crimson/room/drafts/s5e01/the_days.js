// S5E01 the_days — "Before, Not After" — Mon May 10 – Thu May 13, 2010, Carmel. Phone scene. Wes POV. heat 0.
// A week with no job in it: his mother's other list (gutters, the pegboard, the eleven birdhouses), the Monon at six, the Fifth Paper's
// page refreshed at the kitchen counter (the top post still *SUSPENDED THROUGH FALL 2010.*). He is visibly happy and tells nobody.
// MON 4:30 PM, HANNAH'S MONDAY (call; ruling 3): "Monday." He says there is a number and a story, and he wants to tell her the story to
// her face; "Give me a week." She takes it as a reading: "A week. Okay. That's a real answer." Her first night shift is Saturday. Text:
// *a week. i'm writing it down. monday.* She learns nothing else (not the number). Nobody remarks on "to your face."
// SULLY *88.* Tue; *90.* Thu with *lumberyard smells like a church.* m10 s5e01m10_sully (before-texts; nothing wrong).
// ISAIAH (Tue, call, after rebounding at 5:15 without him): "You sound like a man who got a grade back." He notes, knowingly, that Wes
// is not narrating (a callback to his own "That's worse", not a re-coin). m9 s5e01m9_isaiah. DOUG (Wed) m6 s5e01m6_doug. WHITNEY: one
// sentence of silence. REID: nothing, and he is glad, and does not like being glad. TUE NIGHT: LOST ("Across the Sea", May 11);
// Ellen's notes; Teddy does not like "wait".
// NEVER: Hannah told anything; Isaiah told the porch; Piper invited to anything; a text to Caroline; Kelsey; "Not yet."
// Flags: s5HannahWeek, s5e1Isaiah, s5e1Sully, s5e1Doug. Stats: sully.bond +1 (21 -> 22; cap 30), isaiah.bond +1 (15 -> 16; cap 25).
PART('the_days', {
  title: "Before, Not After",
  location: "Carmel · the Kincaid house",
  time: 'Mon May 10, 2010 · 6:00 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "It was a week with no job in it, and his mother had seen it coming." },
    { t: 'p', text: "There was a second list, on the inside of the garage door, held up with painter’s tape, in the same hand as the one on the refrigerator. This one had no title. It did not need one. *Gutters (all). Pegboard: re-hang, by SIZE. Birdhouses (11): clean, repair, re-hang BEFORE the wrens.* Under the last item, smaller, in a different pen, as if she had come back to it: *A wren holds a grudge.*" },
    { t: 'p', text: "He ran the Monon at six, north past the backs of houses he had known his whole life, with the sprinklers going and the light low across the trail. He was not training for anything. He ran because at six in the morning, running, he could grin like an idiot and anybody who saw him would assume it was endorphins." },
    { t: 'p', text: "Then he came home and ate standing at the kitchen counter, and took out his phone, and refreshed the Fifth Paper." },
    { t: 'p', text: "It had not changed since the Friday before last. The top post was still ***SUSPENDED THROUGH FALL 2010.***, which had been about Zeta Chi when she wrote it and had begun, in a week of looking at it, to look like it was about the paper. He refreshed it every morning anyway, the way his father opened the *Star* to the obituaries: not expecting anybody, but because it was the kind of thing you checked." },
    { t: 'p', text: "Then he went out and got up on the ladder." },
    { t: 'card', kind: 'time', text: "Mon 4:30 PM" },
    { t: 'p', text: "He called her from the top of the ladder, with one glove off and the gutter half emptied into a bucket hung on a rung, because it was Monday and he was not going to text a Monday to Hannah Reyes from twenty minutes up the road." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'hannah', items: [
      { from: 'wes', text: "Calling Hannah…", time: 'Mon 4:30 PM' }
    ] },
    { t: 'p', text: "She picked up on the second ring. There was a lawnmower in the phone, a long way off, and a screen door, and her mother’s voice saying something about a colander. She was home, on the back step at the lake." },
    { t: 'p', text: "“Monday,” Hannah said." },
    { t: 'p', text: "“There’s a number,” he said, “and there’s a story with it. And I want to tell you the story to your face. Not on a phone. Give me a week.”" },
    { t: 'p', text: "There was a pause on the line. It was not a hurt pause; he knew those, he had caused a few. It was the pause she took with two fingers on a wrist and her eyes on a watch: counting, not grading, taking the reading." },
    { t: 'p', text: "“You’re calling,” she said. “I know what calling means. I’ve known since April.” Another second. “A week. Okay.” And then, in the voice with nothing in front of it: “That’s a real answer. People don’t give me those. They give me *fine.*”" },
    { t: 'p', text: "“Then it keeps a week.” He heard her shift on the step. “My first night’s Saturday. Eleven to seven. Two guys who knew me when I had a retainer. If I live, I’ll be very tired on Sunday and extremely interested in your face.”" },
    { t: 'p', text: "“You’ll live.”" },
    { t: 'p', text: "“I always live. It’s everybody else I’m worried about.” The screen door again; her mother again, closer. “I have to go hold a colander. Apparently it’s a two-person job.”" },
    { t: 'p', text: "“Go.”" },
    { t: 'p', text: "“Okay,” said Hannah, and hung up first." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "a week. i'm writing it down. monday.", time: 'Mon 4:38 PM' }
    ] },
    { t: 'set', fx: { flag: { s5HannahWeek: true } } },
    { t: 'p', text: "She had asked him nothing: not which number, or whose story, or why a face and not a phone. She had written down a week, which she would hold him to the minute, and gone to hold a colander. He put the glove back on." },
    { t: 'card', kind: 'time', text: "Tue 5:15 AM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "88.", time: 'Tue 5:15 AM' },
      { from: 'wes', text: "88.", time: 'Tue 5:16 AM' }
    ] },
    { t: 'p', text: "Beverly, a quarter past five: Sully on the edge of a bed in his mother’s house, with a shift at his uncle’s lumberyard at six. A before-text. *Call me before. Not after.* So far, all week, it had been before." },
    { t: 'card', kind: 'time', text: "Tue 6:40 PM" },
    { t: 'p', text: "Isaiah called at twenty to seven, from what sounded like the parking lot outside the SRSC with a car door open and Simone’s radio going." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Isaiah', items: [
      { from: 'Isaiah', text: "Isaiah · incoming call", time: 'Tue 6:40 PM' }
    ] },
    { t: 'p', text: "“Rebounded myself at five-fifteen,” Isaiah said, with no hello, the way he had said everything for a year. “Two hundred shots. Ball comes back slower when nobody’s under it. I’m not complainin’. I’m reportin’.” A sip of something. “Banneker starts in June. Simone’s already made a chart. I’m on it in red, and I ain’t been late yet.”" },
    { t: 'p', text: "Then a pause, and Wes could hear him listening down the line, the way he listened in the dark of 4N-12 to whether Wes was asleep. “You sound like a man got a grade back.”" },
    { t: 'p', text: "“Do I?”" },
    { t: 'p', text: "“A good one. One you ain’t told your mama yet.” Another pause. “And you ain’t narratin’. That’s twice now. Last time it was worse.” He let it sit. “This ain’t worse.”" },
    { t: 'choice', id: 's5e01m9_isaiah', style: 'dialogue', prompt: "*A grade back.*", options: [
      { tag: 'Something', text: "“Something happened. I’ll tell you when I know what it is.”",
        fx: { flag: { s5e1Isaiah: 'something' }, log: "Tue May 11. Isaiah called from the SRSC lot. He said I sound like a man who got a grade back. I told him something happened, and I'd tell him when I know what it is." },
        blocks: [
          { t: 'p', text: "“Something happened,” Wes said. “I’ll tell you when I know what it is.”" },
          { t: 'p', text: "“That’s a fact with no fact in it.” Isaiah sounded pleased, as though Wes had run a play correctly. “I’ll hold it. I’m good at holdin’. I’m a walk-on.”" }
        ] },
      { tag: 'Later', text: "“Ask me next week.”",
        fx: { flag: { s5e1Isaiah: 'nextweek' }, log: "Tue May 11. Isaiah called from the SRSC lot. He said I sound like a man who got a grade back. I told him to ask me next week." },
        blocks: [
          { t: 'p', text: "“Ask me next week.”" },
          { t: 'p', text: "“I’ll ask you next week.” Wes could hear him write it somewhere: the back of a hand, a strip of tape. “And you’ll tell me. And you won’t narrate. Two conditions. Simone’s my witness. She can’t hear you but she’s noddin’.”" }
        ] },
      { tag: 'Rebounds', text: "“How many did you make?”",
        fx: { flag: { s5e1Isaiah: 'rebounds' }, log: "Tue May 11. Isaiah called from the SRSC lot. He said I sound like a man who got a grade back. I asked him how many shots he made." },
        blocks: [
          { t: 'p', text: "“How many did you make?”" },
          { t: 'p', text: "“A hundred and sixty-one. Free throws, eighty-four of a hundred.” Isaiah let a silence go by that was exactly as long as it needed to be. “That was a nice change of subject. Smooth. You changed it like a man that’s got one.” He laughed, low. “Okay. Keep it. I’ll ask you when you can’t change it.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['isaiah.bond'] || 0) <= 24", then: [ { t: 'set', fx: { stat: { 'isaiah.bond': 1 } } } ] },
    { t: 'p', text: "Simone honked, twice, in the background, a sound with a whole schedule in it. “That’s my ride,” Isaiah said. “Kincaid.” And he was gone, the way he always went, on a name." },
    { t: 'card', kind: 'time', text: "Tue 9:00 PM" },
    { t: 'p', text: "The house watched *LOST.* Ellen sat in the corner of the couch with her yellow legal pad and took notes, which nobody else in the family was allowed to read. Tonight’s hour went back, as far as Wes could tell, about two thousand years, by way of a mother nobody had known was in it. Ellen wrote steadily through all of it. Once she underlined something twice." },
    { t: 'p', text: "At the end Ellen announced, from the pad, that there were two episodes left: next Tuesday, and then a Sunday." },
    { t: 'p', text: "“I don’t like *wait,*” said Teddy, from the floor, to the television. “*Wait* isn’t an answer. *Wait* is just an answer that’s late.”" },
    { t: 'p', text: "“Hm,” said Jim, from the good chair." },
    { t: 'p', text: "Wes, at the end of the couch with his phone face up on his knee, laughed out loud at that, much harder than it deserved, and his mother looked up from her legal pad and looked at him for a moment over her reading glasses, and wrote something else down, and did not show anybody what it was." },
    { t: 'card', kind: 'time', text: "Wed 1:12 PM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "congrats on surviving year one lambda. the car is no longer on fire. it is now only fast. this is worse for everyone", time: 'Wed 1:12 PM' }
    ] },
    { t: 'p', text: "He read it on the third rung of the ladder at birdhouse number four, which had a wasps’ nest in it that was going to be a conversation. *Fire is part of the month.* It had been a week and a half. The month was going about how Doug had said." },
    { t: 'choice', id: 's5e01m6_doug', style: 'phone', app: 'sms', thread: 'Doug', prompt: "*Only fast.*", options: [
      { tag: 'Proud', text: "tell the car i'm proud of it", sms: "tell the car i'm proud of it", time: 'Wed 1:14 PM',
        fx: { flag: { s5e1Doug: 'proud' }, log: "Wed May 12. Doug reported that the car is no longer on fire, only fast. I told her to tell the car I'm proud of it." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
            { from: 'Doug', text: "the car says thank you. the car has never been told that. the car is doing 40 in the driveway about it", time: 'Wed 1:15 PM' }
          ] }
        ] },
      { tag: 'Phase', text: "fast is a phase. fire is a lifestyle", sms: "fast is a phase. fire is a lifestyle", time: 'Wed 1:14 PM',
        fx: { flag: { s5e1Doug: 'phase' }, log: "Wed May 12. Doug reported that the car is no longer on fire, only fast. I told her fast is a phase and fire is a lifestyle." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
            { from: 'Doug', text: "my dad says that about me", time: 'Wed 1:15 PM' },
            { from: 'Doug', text: "the phase part. he hasnt decided about the lifestyle", time: 'Wed 1:15 PM' }
          ] }
        ] },
      { tag: 'Correct', text: "surviving is a strong word", sms: "surviving is a strong word", time: 'Wed 1:14 PM',
        fx: { flag: { s5e1Doug: 'survived' }, log: "Wed May 12. Doug congratulated me on surviving year one. I told her surviving is a strong word." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
            { from: 'Doug', text: "ok. congrats on ATTENDING year one lambda", time: 'Wed 1:15 PM' },
            { from: 'Doug', text: "doug would like it noted that he survived it in a closet. jackets dont have finals", time: 'Wed 1:16 PM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "That was all. She did not ask him anything or suggest anything. He got down off the ladder grinning and went to find the wasp spray." },
    { t: 'p', text: "There was nothing from Whitney Blanton. Her last word to him had been *Have a good summer,* with his first name in it, from behind a pair of sunglasses tipped down one inch, and there had been nothing since, and he had not looked for anything, and he noticed on Wednesday that he had not looked, and that was the whole of it." },
    { t: 'p', text: "There was nothing from Reid, either. He was glad of that. He did not like that he was glad of it, and he did not take it any further than that, and he went back up the ladder." },
    { t: 'card', kind: 'time', text: "Thu 5:15 AM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "90.", time: 'Thu 5:15 AM' },
      { from: 'sully', text: "lumberyard smells like a church. dont tell my ma i said that", time: 'Thu 5:16 AM' }
    ] },
    { t: 'p', text: "He was awake, for no reason, in his old room with the window open and the birds starting up, thinking about nothing in a way that kept arriving at the same place. Ninety. Sawdust and the big doors open on Western Avenue at dawn. A before-text with a joke in it, which was the best kind." },
    { t: 'choice', id: 's5e01m10_sully', style: 'phone', app: 'sms', thread: 'SULLY', prompt: "*Ninety.*", options: [
      { tag: 'The number', text: "90.", sms: "90.", time: 'Thu 5:17 AM',
        fx: { flag: { s5e1Sully: 'number' }, log: "Thu May 13, 5:15 AM. Sully texted 90, and that the lumberyard smells like a church. I sent the number back." },
        blocks: [
          { t: 'p', text: "The number back. The way it had gone back every morning since January, like a man checking that a door is locked. It did not need anything on it. Ninety did not need decorating." }
        ] },
      { tag: 'Round', text: "Ninety. Round number.", sms: "Ninety. Round number.", time: 'Thu 5:17 AM',
        fx: { flag: { s5e1Sully: 'round' }, log: "Thu May 13, 5:15 AM. Sully texted 90, and that the lumberyard smells like a church. I told him ninety's a round number." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
            { from: 'sully', text: "theyre all round carmel. thats the trick. you just gotta get to the next one", time: 'Thu 5:18 AM' }
          ] }
        ] },
      { tag: 'Call', text: "Call him.", noSend: true,
        fx: { flag: { s5e1Sully: 'call' }, log: "Thu May 13, 5:15 AM. Sully texted 90, and that the lumberyard smells like a church. I called him. Forty seconds." },
        blocks: [
          { t: 'phone', app: 'call', owner: 'wes', thread: 'SULLY', items: [
            { from: 'wes', text: "Calling Sully… 0:40", time: 'Thu 5:17 AM' }
          ] },
          { t: 'p', text: "Sully picked up on the first ring, already outside; Wes could hear a truck backing up somewhere behind him, beeping. “Carmel. It’s five in the morning. Who died.”" },
          { t: 'p', text: "“Nobody. Ninety.”" },
          { t: 'p', text: "“Ninety.” A pause. “You called to say ninety.” Another. “That’s a weird thing to do, man.” He did not sound like he minded. “It smells like a church in here. Like a church where they cut wood. I got a forklift test in three weeks. I’m gonna pass it. Go back to sleep.”" },
          { t: 'p', text: "Forty seconds. Wes went back to sleep." }
        ] }
    ] },
    { t: 'if', cond: "(s['sully.bond'] || 0) <= 29", then: [ { t: 'set', fx: { stat: { 'sully.bond': 1 } } } ] },
    { t: 'p', text: "By Thursday afternoon the gutters were done, all of them, and the pegboard was re-hung by size, and seven of the eleven birdhouses were clean and back on their posts, before the wrens. He had told nobody anything. Teddy had asked him at lunch on Wednesday why he kept humming, and Wes had said he didn’t know he was, and Teddy had said, “Well, you are, and it’s the same three notes, and it’s *driving me insane.*”" },
    { t: 'p', text: "His mother had not said anything at all. On Thursday, at four, she brought him a glass of iced tea at the foot of the ladder, and stood there with her hand shading her eyes while he drank it, and took the glass back, and said, “Seven of eleven,” and went back inside. On the garage door that evening, under *A wren holds a grudge,* in the same pen, she had added a line: *W. is in a good mood. Do not ask him why.*" },
    { t: 'p', text: "He saw it at nine, putting the ladder away, and stood in the garage and laughed out loud, by himself, in the dark, with the phone face up in his shirt pocket and the whole night still to go before midnight." }
  ],
  next: 'ohio'
});
