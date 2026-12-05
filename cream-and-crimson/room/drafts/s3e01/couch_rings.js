// S3E01 couch_rings — "The last thing". S3 caps: romance 30, others 20, wes.want -12..+12.
// The Lambda Nu PORCH couch (Wes in abeyance; he does not cross the threshold). No stat on any road.
// hannahReview:'cleared' set on every road. Hannah lower-case, no emoji, nothing flirtatious. Carmel rule not mentioned.
PART('couch_rings', {
  title: "The Last Thing",
  location: "The Lambda Nu porch · the couch under the front window",
  time: 'Mon Jan 11, 2010 · 5:20 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The porch couch lived under the front window, where it had been put out to die in some year nobody could fix, and had declined. It was plaid, in colors that had been several colors once. One arm was held on with duct tape and the other with faith." },
    { t: 'p', text: "Brick had gone round the side of the house to his truck." },
    { t: 'p', text: "Tanner Hollis was on the couch." },
    { t: 'p', text: "He was in a gray T-shirt with somebody’s green parka over it, no pin on him anywhere, knees up and sneakers on the cushion: a Zeta pledge on the wrong porch, one street from where he was supposed to be." },
    { t: 'p', text: "“Sully said the couch was neutral ground,” Tanner said, before Wes could ask. “He said it’s like Switzerland. Except Teo’s Switzerland. So it’s like, the couch is like a different Switzerland.”" },
    { t: 'p', text: "“That sounds like Sully.”" },
    { t: 'p', text: "“He’s inside doing a thing. He can’t tell me the thing.” Tanner moved his feet. Wes sat at the duct-tape end. The couch received him with a noise." },
    { t: 'p', text: "He had been on this couch the whole time, behind the glass, ten feet from the rail. He had heard none of it, Wes thought, and guessed most. Tanner had the kind of face that showed you its homework." },
    { t: 'p', text: "“I saw her do the rings,” Tanner said." },
    { t: 'p', text: "He said it to the street." },
    { t: 'p', text: "“November second. That was the last thing I ever gave him.”" },
    { t: 'p', text: "Wes did not say anything. Something came up out of November and stood in front of him. The Briscoe lobby at seven in the morning, a binder open on the counter, three small torn collars of paper on three steel rings, and a pair of tweezers. A boy coming out of the stairwell with a laundry basket on his hip and his chin on a box of Tide, who saw two people and an open book and took the long way round the couches, eyes front." },
    { t: 'p', text: "And then a fire in a trophy room, and a pleasant voice listing what it knew: *three little paper rings that the desk girl swept up and dated, bless her.*" },
    { t: 'p', text: "So that was the how." },
    { t: 'p', text: "He got that much. He did not get the rest, the thing in Tanner’s voice, which was not guilt exactly. It was how people talk about a last visit. As if there had been a friend there once, and Tanner had gone on being useful to him in the wrong direction until there was nothing left, and the end of it had been a box of Tide." },
    { t: 'p', text: "He let Tanner have it. It did not seem to be his to take apart." },
    { t: 'p', text: "“So if anybody’s still counting envelopes,” Tanner said. “That’s the count.”" },
    { t: 'p', text: "“Nobody’s counting.”" },
    { t: 'p', text: "“Naveen’s counting.”" },
    { t: 'p', text: "“Naveen’s holding.”" },
    { t: 'p', text: "Tanner thought about the difference. Then he let out a breath that went up in front of him and hung there, and he looked a pound lighter for it, which was about what the thing had weighed." },
    { t: 'p', text: "He reached into the parka. He came out with a controller. It was black, with a crack across the back, and Tanner held it in both hands the way some people hold a rosary." },
    { t: 'p', text: "There was no console on the porch. There was a couch and a street." },
    { t: 'p', text: "Tanner held it out anyway." },
    { t: 'choice', id: 'e1m4_thumbs', style: 'action', prompt: "*A controller, on a porch, with nothing to plug it into.*", options: [
      { tag: 'Play', text: "Take it.",
        fx: { flag: { ctrlBack: 'took' } },
        blocks: [
          { t: 'p', text: "He took it. It was warm from the parka." },
          { t: 'p', text: "Tanner looked straight ahead at Jordan Avenue as if it were a screen, and began. “Okay. Valhalla. You’ve got the sniper because I gave you the sniper.” His thumbs moved on nothing. “There’s a guy on the ridge. There’s a guy on the ridge, Kincaid. *There’s a guy—*”" },
          { t: 'p', text: "Wes moved his thumbs. He had no idea what he was doing." },
          { t: 'p', text: "“Oh no,” Tanner said, with feeling. “Oh, *no.* You threw a grenade and stood near it.”" },
          { t: 'p', text: "“I didn’t do anything.”" },
          { t: 'p', text: "“In my head. You did it in my head.” He shook his head slowly at the street. “Every time. Even in my head.”" },
          { t: 'p', text: "Wes handed it back. Tanner put it back in the parka, smiling at the street a little, without wanting anybody to see." }
        ] },
      { tag: 'Keep', text: "“Keep it warm.”",
        fx: { flag: { ctrlBack: 'kept' } },
        blocks: [
          { t: 'p', text: "“Keep it warm,” Wes said." },
          { t: 'p', text: "Tanner looked at the controller, and then at him, and put it back inside the parka against his chest, where it had been." },
          { t: 'p', text: "“Mine,” he said. “You’re on mine. Standing offer.”" },
          { t: 'p', text: "“I know.”" },
          { t: 'p', text: "“You’re terrible.”" },
          { t: 'p', text: "“I know that too.”" },
          { t: 'p', text: "“That’s not why,” Tanner said, and did not explain, and did not have to." }
        ] }
    ] },
    { t: 'p', text: "At 5:41 the phone went in Wes’s coat, on the right." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "three people and a table. i made them say the sentence. 'no violation.' also your number this morning was 17 and i liked it.", time: 'Mon 5:41 PM' }
    ] },
    { t: 'p', text: "He could see the table. Fake wood, three people on one side with a folder each, and Hannah on the other in her good sweater with her hands flat and her Garmin on, waiting them out. She had called 911 for a girl who was blue, and been ticketed for it, and now three adults had had to open their mouths and say two words to her face." },
    { t: 'p', text: "He found that he was grinning at a porch light." },
    { t: 'choice', id: 'e1m5_sentence', style: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', time: 'Mon 5:42 PM', prompt: "*No violation.*", options: [
      { tag: 'Dry', text: "“out loud? with their mouths?”", sms: "out loud? with their mouths?",
        fx: { flag: { hannahSentence: 'mouths', hannahReview: 'cleared' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "with their mouths. one of them had to clear his throat first. it was the best part.", time: 'Mon 5:44 PM' }
          ] },
          { t: 'p', text: "He could hear her not smiling at it, at the table, and smiling at it now." }
        ] },
      { tag: 'Ahead', text: "“good. 8 am tomorrow?”", sms: "good. 8 am tomorrow?",
        fx: { flag: { hannahSentence: 'emt', hannahReview: 'cleared' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "8 am. dwayne is driving. dwayne brakes like it's a suggestion.", time: 'Mon 5:44 PM' }
          ] },
          { t: 'p', text: "Dwayne was a dummy. In Hannah’s accounts he had a full and difficult inner life. Wes felt he could pick him out of a lineup." }
        ] },
      { tag: 'Plain', text: "“no violation. congratulations, hannah.”", sms: "no violation. congratulations, hannah.",
        fx: { flag: { hannahSentence: 'plain', hannahReview: 'cleared' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "thank you. you can say it normal, i'm not fragile about it. tomorrow's number better be weird.", time: 'Mon 5:44 PM' }
          ] },
          { t: 'p', text: "*Tomorrow’s number better be weird.* He would have to think about that. He had about twelve hours." }
        ] }
    ] },
    { t: 'p', text: "He put the phone away. That was the size of it, and it was the right size: a friend in another building who had had a good day and told him. He was glad back. It sat in him easily, like a thing that was paid for." },
    { t: 'p', text: "Tanner had watched him read it, out of the side of his face." },
    { t: 'p', text: "“Good news?”" },
    { t: 'p', text: "“A friend got told she didn’t do anything wrong.”" },
    { t: 'p', text: "Tanner nodded slowly, at the street, for a while." },
    { t: 'p', text: "“That must be nice,” he said. It was not bitter. It was a boy from Evansville saying a true thing about the weather. Then he settled into the parka, a different Switzerland, and they watched Jordan Avenue get dark the rest of the way." }
  ],
  next: 'monday_night'
});
