// S6E11 talked_down — "Talked Down" (sc 3; Group C; target ~1,500). Mon Nov 1, 2010, 1:05 – 1:40 PM, the chapter room. (The 4:30 PM kitchen block moved to the end of for_my_girl for time order.)
// DECISIONS S6E11-1 (the house talks him down), S6E11-10 (Rhett's ask; off Facebook from here on). Rhett, plainly: the prosecutor's file, the Dean
//   of Students' form, the spring pairings; "You did not touch him. Keep that sentence. It's the only one you've got." Wes is not sorry for the direction.
// m1 s6e11m1_ban (phone | word) -> s6e11Ban. Fixed: s6FacebookBan, s6SafetyBoard, s6HouseTalkedDown.
// Comic (new): Dell defends the comment on procedure; Rhett: "a weather report with our letters on it"; Sully's asterisk; Drew posts W3-6 himself;
//   Dell's board DAYS SINCE KINCAID LEFT THE HOUSE AT SPEED: 0; Lincoln's footnotes 4-5 (nobody asks where he was); Juice's FRIENDS joke (week's first;
//   the room is legal) and Teo's "Law."; Owen: "Did you eat?" Afternoon wave W3-1 to W3-4 + W3-3a read once each by Gabe; the photo in three details.
// NEVER: "liar"; a number; Wes apologizing for going; Wes on Facebook after the ask; anything E10 (timeline, airtight, Alleged); Lincoln asked.
PART('talked_down', {
  title: "Talked Down",
  location: "Lambda Nu · the chapter room",
  time: 'Mon Nov 1, 2010 · 1:05 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The chapter room door was shut, because Rhett had shut it. The house closed that door twice a year, for initiation and for money." },
    { t: 'p', text: "Rhett sat at the head of the long table with his legal pad and no robe. Teo leaned on the wall by the composite of the class of 1987, his arms folded and a dish towel still through his belt. Sully had the good chair, the one with arms, with his left leg up on a second chair and a bag of frozen peas from the kitchen balanced on the knee. Drew stood at the door with his back against it, as if somebody might try to get in. Dell sat at the far end, very upright, a man who had recently been told what a comment section is." },
    { t: 'p', text: "Wes sat where Rhett pointed, his hands on the table. They had stopped shaking somewhere on the walk back." },
    { t: 'p', text: "“I’m going to say this once,” Rhett said, “and I’m not going to do the voice.” He did not do the voice. It was strange to hear him without it, like seeing a man without his glasses. “You have one file with your name on it that a prosecutor looked at and declined. A prosecutor who declines a man once remembers it. He does not decline the second envelope. He’s been waiting for it.”" },
    { t: 'p', text: "He turned a page on the pad." },
    { t: 'p', text: "“The Dean of Students has a form for this. I’ve seen it. It has a box for *the student’s affiliation,* and the box is big enough for our letters. And this house has three spring pairings on the calendar that it did not earn, from three houses who are being kind to us because of which side of the street we ended up on. Kindness has a shelf life. Today you walked it up North Jordan in front of every porch on the row.”" },
    { t: 'p', text: "He set the pen down." },
    { t: 'p', text: "“You did not touch him,” Rhett said. “Keep that sentence. It’s the only one you’ve got.”" },
    { t: 'p', text: "Wes heard all of it. Every item was correct. He was not sorry about the direction he had been walking, and he did not pretend to be, and he did not say so either. He looked at Rhett and let him see that he had heard." },
    { t: 'p', text: "Rhett did not ask for an apology. He seemed to know he would think less of the one he got." },
    { t: 'p', text: "“And don’t do it again,” Rhett said, more quietly. “I know what you’ll do. I’m saying it so it’s been said in this room.”" },
    { t: 'p', text: "“It was accurate,” Dell said, from the far end." },
    { t: 'p', text: "Every head turned." },
    { t: 'p', text: "“The comment. It was accurate.” Dell had his legal pad too, and he consulted it. “It had a recommended action. *Delete this and apologize.* And it had a status update. *Kincaid just stormed out of here.* That’s the two parts. That’s what you put out. When the river’s up at Linton they put out the same thing on the radio. What to do, and where it is.”" },
    { t: 'p', text: "“Dell,” Rhett said. “It was a weather report with our letters on it.”" },
    { t: 'p', text: "Dell considered that. “It was a good weather report.”" },
    { t: 'p', text: "“It was the best weather report this house has ever filed. It told three hundred people which way to look.”" },
    { t: 'p', text: "Sully lifted the peas an inch, looked at the knee, and put them back. “I want it on the board,” he said. “The sprint. Two sixty-two, asterisk.” He drew the asterisk in the air. “*Ran.*”" },
    { t: 'p', text: "Drew had not moved from the door. “The whole statement is still ‘Kincaid’s our guy,’” he said. “I’m putting it up myself this afternoon. Three words, my name on it. So nobody in this house improvises.” He looked down the table, once, at Dell." },
    { t: 'p', text: "When Rhett spoke again it was to Wes, and only to Wes." },
    { t: 'p', text: "“I’m not telling you. I’m asking you.” He turned the pen over in his fingers. “Stay off it. Through Thanksgiving. Gabe reads you anything you need and nothing you don’t.”" },
    { t: 'choice', id: 's6e11m1_ban', style: 'dialogue', prompt: "*“Stay off it. Through Thanksgiving.”*", options: [
      { tag: 'Plain', text: "Take out the 3GS and hand it to Drew.",
        fx: { flag: { s6e11Ban: 'phone' }, log: "Mon Nov 1. Rhett asked me to stay off Facebook through Thanksgiving. I handed Drew my phone and he took the app off." },
        blocks: [
          { t: 'p', text: "Wes took the phone out of his pocket and slid it down the table to the door. Drew stopped it with one hand." },
          { t: 'p', text: "“The app,” Wes said. “Take it off. The laptop’s logged out when I get back to it.”" },
          { t: 'p', text: "Drew held his thumb on the little blue square until it shook, and pressed the corner, and it was gone. He slid the phone back. It looked exactly the same. Sully watched it come down the table as though it had just had surgery." }
        ] },
      { tag: 'Truth', text: "“You have my word. Through Thanksgiving.”",
        fx: { flag: { s6e11Ban: 'word' }, log: "Mon Nov 1. Rhett asked me to stay off Facebook through Thanksgiving. I gave him my word." },
        blocks: [
          { t: 'p', text: "“You have my word,” Wes said. “Through Thanksgiving.”" },
          { t: 'p', text: "Rhett looked at him a second longer, and then wrote something small on the pad and underlined it. He did not ask for the phone. In this house a man’s word was a thing you could build on, and Rhett had seen Wes keep worse ones." }
        ] }
    ] },
    { t: 'set', fx: { flag: { s6FacebookBan: true } } },
    { t: 'set', fx: { flag: { s6HouseTalkedDown: true } } },
    { t: 'p', text: "Teo pushed himself off the wall. “I have a pan,” he said, to the composite of 1987, and opened the door around Drew and went back to it." },
  ],
  next: 'for_my_girl'
});
