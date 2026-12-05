// S3E01 first_call — TIER-1. S3 caps: romance 30, others 20, wes.want -12..+12.
// The ONLY Caroline award in the episode: caroline.bond = Math.min(15, bond + 1), once, after e1c6 on every road.
// No tension / trust / jealous. calls.count 0 -> 1. wes.asks +1 only on "How was it?".
PART('first_call', {
  title: "Fourteen Minutes",
  location: "Briscoe Quad, the north stairs · a stairwell in Read Center (heard)",
  time: 'Mon Jan 11, 2010 · 11:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: '11:40 PM' }
    ] },
    { t: 'p', text: "He took it on the north stairs, on the step with the penny. The caged bulb was still going out, as it had been since August. It was twenty to twelve. That was not eleven in any zone he had a card for." },
    { t: 'p', text: "On the cinderblock at his shoulder it still said *Sully was here,* and under that, in the other pen, *prove it.* Over break somebody had added a third line in pencil. *he can’t.*" },
    { t: 'p', text: "“The desk has fourteen minutes, a pin and a paddle,” she said. “It is in a stairwell. Do not ask which.”" },
    { t: 'p', text: "He did not have to. Her end had an echo. It was concrete, with a fire door in it and a ventilator going somewhere overhead, and two floors above her a door banged and a girl said, to the building, “Read’s out of hot water *again.*”" },
    { t: 'p', text: "“I didn’t ask.”" },
    { t: 'p', text: "“You were told. That is not the same, and the desk will not be blamed for it.” A breath. “You’re on yours. I can hear the bulb.”" },
    { t: 'p', text: "“You can’t hear a bulb.”" },
    { t: 'p', text: "“I can hear that one. It has been dying since August and it hums about it. Some people do.”" },
    { t: 'p', text: "He found he had missed being insulted in complete sentences. It had been five days." },
    { t: 'p', text: "She was speaking low, and fast. He had had her on a back stair in Winnetka and in a cup holder at seventy, and neither had sounded like this. It was the voice of a person who had measured how far a voice goes down a stairwell, and had found it was farther than she liked." },
    { t: 'p', text: "“Bid Day,” she said. “For the record, and in order. Eight-fifteen, envelopes, in a ballroom. Nine-forty, buses. Ten o’clock, running, which I am told I did well.”" },
    { t: 'p', text: "“Who told you?”" },
    { t: 'p', text: "“A committee. It was unanimous. Ten thirty-five, a pin.”" },
    { t: 'p', text: "“What’s on it?”" },
    { t: 'p', text: "“A lamb. Gold, the size of a thumbnail, looking back over its own shoulder at something. I am wearing livestock, Kincaid. I have been congratulated on it by forty people.” She did not slow down. “Ten fifty-two, an interval. Eleven thirty-two, a telephone call to Lake Forest. Noon, chicken salad. There were grapes in it. I don’t propose to discuss the grapes. Two o’clock, a handbook. It is sixty-one pages, with a table of contents that does not match it.”" },
    { t: 'p', text: "He laughed. He kept it down in his chest, on account of the stairs, and it went up the well anyway." },
    { t: 'p', text: "She let a beat go by so that he could. He heard her let it." },
    { t: 'p', text: "“By how much?”" },
    { t: 'p', text: "“By two pages throughout. ‘Standards’ is listed on nineteen and is to be found on twenty-one. I thought that was telling, and I have told no one. Four o’clock, a paddle. It is unfinished. It is to be sanded, and presented to a junior named Bitsy, who is kind and will be my Big, a word I am required to say with a straight face.”" },
    { t: 'p', text: "“What does a Big do?”" },
    { t: 'p', text: "“I asked. I was told that she is *there for me.* I asked where, and was looked at. I am looked at a good deal in that house. I’ve begun to think it is the curriculum.”" },
    { t: 'p', text: "“How’d you do? With the straight face.”" },
    { t: 'p', text: "“Just now? Poorly. In the house, flawlessly.” The ventilator. “The birdhouse is received. The desk has no correction to a birdhouse.”" },
    { t: 'p', text: "“It’s still level.”" },
    { t: 'p', text: "“I’d have expected nothing else of it. And the source. Five days. In order of importance.”" },
    { t: 'choice', id: 'e1c5_report', style: 'dialogue', prompt: "*Five days of items, and fourteen minutes. First.*", options: [
      { tag: 'Desk', text: "Owen.",
        fx: { flag: { firstReport: 'owen' } },
        blocks: [
          { t: 'p', text: "“Batesville,” he said. “Friday. The third-floor landing.”" },
          { t: 'p', text: "“Standing?”" },
          { t: 'p', text: "“Fourteen minutes before he got there.”" },
          { t: 'p', text: "He gave it to her at her own speed. The duffel. The mother in the fire lane with the engine off. The yes, and the two things it cost: that Owen would say it himself, to the Dean, and that somebody else got asked first. He left the somebody’s name off. He gave her the exact words of the first condition, since words were her department. *Nobody types me.* And then what Owen had said when the list of costs was done: *You left out my mom reading it.*" },
          { t: 'p', text: "The echo held that a second." },
          { t: 'p', text: "“Nobody types him. Good. Whoever taught him that sentence should be thanked.”" },
          { t: 'p', text: "“Nobody taught him.”" },
          { t: 'p', text: "“Then thank him.”" }
        ] },
      { tag: 'Desk', text: "Purvis’s three sentences.",
        fx: { flag: { firstReport: 'purvis' } },
        blocks: [
          { t: 'p', text: "“Ohio called Friday,” he said. “They’re allowed to say now what they had. It was three sentences from a stranger.”" },
          { t: 'p', text: "He had them by heart. He gave them to her as Colin had read them to him off the back of a hand: the form, and the county, and *a concerned alumnus of another organization.* Then the twenty-fifth, and a consultant who wanted him in the room." },
          { t: 'p', text: "She did not take any time over it." },
          { t: 'p', text: "“A man who needs three sentences to ask one question has been told to ask it. You’ll answer the question and not the man.”" },
          { t: 'p', text: "“That’s Colin’s line.”" },
          { t: 'p', text: "“Then Colin and the desk have never met and agree. Enter that.”" },
          { t: 'p', text: "“Entered.”" }
        ] },
      { tag: 'Desk', text: "“How was it?”",
        fx: { stat: { 'wes.asks': 1 }, flag: { firstReport: 'her' } },
        blocks: [
          { t: 'p', text: "“How was it?”" },
          { t: 'p', text: "It was not an item. It was not in any order of importance she had asked for. There was a pause, and the ventilator ran through the whole of it." },
          { t: 'p', text: "“It was loud, and it was what it was supposed to be, and I was good at it. That is three answers. You may have one more.”" },
          { t: 'p', text: "“Did you like it?”" },
          { t: 'p', text: "“…I liked eleven minutes of it. I’ll let you guess which.”" },
          { t: 'p', text: "He did not guess aloud. He had her whole morning by the quarter hour, off her own schedule, and nothing on it had been given as eleven minutes long. He sat on a stair and left it where she had put it." }
        ] }
    ] },
    { t: 'p', text: "He gave her the rest in the time there was. She took it as she took copy over a telephone, with a short sound at the end of each thing." },
    { t: 'p', text: "“I was issued a shovel this morning. Number twenty-two. I had to initial for it.”" },
    { t: 'p', text: "“…The desk would like a copy of that form. It would like it framed.”" },
    { t: 'p', text: "“Indiana lost to Illinois on Saturday. They had a lead.”" },
    { t: 'p', text: "“And the boy?”" },
    { t: 'p', text: "“Has a theory. Somebody should’ve been rested.”" },
    { t: 'p', text: "“Somebody always should. He’ll be right one of these years, and insufferable.” A page turned, or a sleeve. “Go on.”" },
    { t: 'p', text: "“Lowell’s seminar met. It spent nine minutes on whether Napoleon should’ve stopped at Smolensk.”" },
    { t: 'p', text: "“He should have stopped at Paris. The desk has always thought so. Is that the whole of five days?”" },
    { t: 'p', text: "“That’s the part that fits in fourteen minutes.”" },
    { t: 'p', text: "“Then file the remainder. Items accumulate. I’m told it is laminated.”" },
    { t: 'p', text: "Then she spoke again. It was unprompted, and it came at the same low speed as the schedule, with nothing before it to say it was coming." },
    { t: 'p', text: "“One item for the record. The desk filed before it telephoned Lake Forest. I’d like that entered.”" },
    { t: 'p', text: "He had had 10:52 since 10:52. It was on four messages in his coat. What he had not had until tonight was 11:32. She had read him both off a schedule ten minutes ago, forty minutes apart, in order, and had gone on to the chicken salad. Now she had come back for it. She wanted it written down by somebody else." },
    { t: 'choice', id: 'e1c6_entered', style: 'dialogue', prompt: "*Before Lake Forest. She’d like that entered.*", options: [
      { tag: 'Desk', text: "“Entered.”",
        fx: { flag: { enteredHow: 'plain' }, log: "First call. Fourteen minutes. Entered." },
        blocks: [
          { t: 'p', text: "“Entered.”" },
          { t: 'p', text: "There was silence on the line. It lasted exactly as long as it took, and he did not put anything into it." },
          { t: 'p', text: "“Thank you,” she said." }
        ] },
      { tag: 'Desk', text: "“Entered. Before Lake Forest.”",
        fx: { flag: { enteredHow: 'twice' }, log: "First call. Fourteen minutes. Entered." },
        blocks: [
          { t: 'p', text: "“Entered. Before Lake Forest.”" },
          { t: 'p', text: "“The desk heard itself the first time.”" },
          { t: 'p', text: "The ventilator ran. Then, lower:" },
          { t: 'p', text: "“It does not mind hearing it twice.”" }
        ] },
      { text: "“What did the ring mean.”", cond: "false",
        lockedHint: "The desk declined to say how. Rule one: closed, not dead. Not tonight." }
    ] },
    // caroline.bond = Math.min(15, bond + 1): the one Caroline award of E1, on every road.
    { t: 'if', cond: "s['caroline.bond'] < 15", then: [
      { t: 'set', fx: { stat: { 'caroline.bond': 1 } } }
    ] },
    { t: 'set', fx: { setStat: { 'calls.count': 1 } } },
    { t: 'p', text: "“Is the handbook any good?” he said. “Apart from the numbering.”" },
    { t: 'p', text: "“It has two rules worth the paper, and I am saving them. It has a section on *deportment,* which I had thought went out with the bustle. It has a diagram of a place setting with the fish fork on the wrong side, and I’m to be examined on it. I shall have to choose between the handbook and the fork.”" },
    { t: 'p', text: "“Which way are you leaning?”" },
    { t: 'p', text: "“I was raised by the fork. But the handbook has the pin.”" },
    { t: 'p', text: "He laughed again, and got less of it back than the first time. Below him on three a door opened and somebody went down with a laundry basket, and he waited for the feet." },
    { t: 'p', text: "“That is twelve minutes,” she said. “The desk said twenty to the only person who asked, and it means to be back in fewer. It has never been early for anything on this campus. It would like to see what that buys.”" },
    { t: 'p', text: "“You’ve got a watch on you?”" },
    { t: 'p', text: "“I have a ventilator. It cycles every ninety seconds. I’ve been counting them since ‘Do not ask which.’”" },
    { t: 'p', text: "He looked at the Hamilton. It was 11:52. She had it to the minute, off a fan." },
    { t: 'p', text: "On her end a door opened. It was close. It was on her landing." },
    { t: 'p', text: "Her voice dropped to nearly nothing. It was all consonants." },
    { t: 'p', text: "“That is a girl with a clipboard. The desk has study hours, a pin and a paddle. It will call. It will not always be eleven.”" },
    { t: 'p', text: "“Received.”" },
    { t: 'p', text: "“Good night, Kincaid.”" },
    { t: 'p', text: "“Good night, Whitlock.”" },
    { t: 'p', text: "Something small clicked shut near the telephone, a clasp, and the line went." },
    { t: 'beat', text: "*14:02*" },
    { t: 'p', text: "The desk had run two seconds over. He did not propose to file it." },
    { t: 'p', text: "He sat on the step a moment, with the phone warm in his hand and the penny by his heel. She was Reid’s; he had watched that lifted off the snow at ten in the morning and turned once, and it was not his to amend. But a friend had filed to him before she called home, and had wanted it on the record that she had, and a person could be glad of that on a staircase and have it be all it was." },
    { t: 'p', text: "He went up to four. Isaiah had left the door on the latch." }
  ],
  next: 'cut_count'
});
