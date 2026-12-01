PART('exec_numbers', {
  title: "A Lifeboat",
  location: "Phi Lambda Nu · the basement chapter room",
  time: "Sat Oct 3, 2009 · 10:30 AM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'if', cond: "has('surveyorCard')", then: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'drew', items: [
        { from: 'drew', text: "need you to say what the clipboard said. in front of people. 10:30 basement", time: 'Sat 9:02 AM' }
      ] }
    ], else: [
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'drew', items: [
        { from: 'drew', text: "need you to say what you saw in the side yard. in front of people. 10:30 basement", time: 'Sat 9:02 AM' }
      ] }
    ] },
    { t: 'p', text: "At half past ten on a Saturday the chapter room smelled like Thursday. The stain on the ceiling was still the shape of Ohio, which today was in poor taste." },
    { t: 'p', text: "There were five officers. Colin had the card table, the croquet mallet and a mug. Drew sat across from him with one sheet of paper face-down under his hand. Rhett Strand lay along the middle couch in sunglasses. Brick straddled a chair backward, with the whistle on his chest. Tack was on the fourth stair with a paper cup; he ran the house’s boiler and its fuse box, and he attended its meetings from there." },
    { t: 'if', cond: "has('surveyorCard')", then: [
      { t: 'p', text: "“The chair notes the presence of a guest,” Colin said. “The chair notes that the guest is our only primary source.”" }
    ], else: [
      { t: 'p', text: "“The chair notes the presence of a guest,” Colin said. “The chair notes that the guest is our only witness who was not laughing at the time.”" }
    ] },
    { t: 'p', text: "“The guest is *loud,*” said Rhett. Nobody had spoken above a murmur." },
    { t: 'if', cond: "has('surveyorCard')", then: [
      { t: 'p', text: "Wes said it standing, since that was what he had been sent for. Thursday the seventeenth, about half past six. A man named Dale, from Monroe Land Surveying, shooting the side yard. The work order on his clipboard had a line for the client. “ZX Housing Corp. of Indiana. I read it upside down. Colin has the card.”" },
      { t: 'p', text: "“ZX,” Drew said. “They didn’t even pay somebody to name it.”" }
    ], else: [
      { t: 'p', text: "Wes said it standing, since that was what he had been sent for. Thursday the seventeenth, about half past six. A truck with MONROE LAND SURVEYING on the door. A man in a vest, and a tripod in the side yard. “I never got the client. I turned on the hose.”" },
      { t: 'p', text: "“I’ve got the client,” Drew said. “ZX Housing Corp. of Indiana. They didn’t even pay somebody to name it.”" }
    ] },
    { t: 'p', text: "He turned the sheet over. It was an email, printed." },
    { t: 'p', text: "Drew’s father had been a Zeta in 1979. He was still on the alumni housing board’s list, and in two years he had never once taken his son off the family forward. Drew read it out the way he read a balance. Friday, 4:02 p.m. The board’s chairman, to the board. Subject: *the Jordan Ave assemblage.* The chairman wished to “expedite in light of today’s news.” He noted that “our development partner needs a closing he can show by year-end.” And in the third paragraph, so that the board should understand the seller’s position, he gave Phi Lambda Nu’s house-corporation arrears as of August 31." },
    { t: 'p', text: "Drew did not read that figure out. He put a finger under it. From where Wes stood it was upside down, and it had cents on it." },
    { t: 'p', text: "“I know exactly what Zeta owes its own bank,” Drew said. “I’m saying it out loud for the first time right now.” He said it. One million, three hundred and forty thousand dollars, on a renovation note from 2006, with two quarters missed. “They’re under water. Their partner’s under water. And yesterday somebody pulled the plug on his bathtub. That’s not a land deal. That’s a lifeboat with our porch on it.”" },
    { t: 'p', text: "“So they want the lot,” Brick said. “They’ve wanted the lot since my dad was here.”" },
    { t: 'p', text: "“They’ve never had a date before.”" },
    { t: 'p', text: "Rhett sat up. He took the sunglasses off, for the first time that morning, and there was nothing hungover behind them at all. “Who’s the partner?”" },
    { t: 'p', text: "Drew looked at the table. “Halloran Development.”" },
    { t: 'p', text: "Rhett turned his head and looked across the street. There was fake-wood paneling in the way, and a foundation, and four lanes of Jordan Avenue. He looked anyway. He said nothing, and for Rhett that was a paragraph." },
    { t: 'p', text: "Wes said nothing either. He felt a rule he had agreed to in a parking lot close over a second subject, quietly, like a lid." },
    { t: 'p', text: "“What do *we* owe, Colin.” It came from the stair. Tack had not raised his voice. “Not them. Us.”" },
    { t: 'p', text: "Colin had the mallet up, to rule it out of order. He had brought it down early on this question once before, on a Monday in September, and Wes had watched him do it. This time he looked at the mallet. Then he laid it on the table, on its side." },
    { t: 'p', text: "“The national wrote in July. The house corporation cures the note by January, or they”—he gave it its quotation marks—“‘review the charter.’ I have had the letter in a drawer for ten weeks.” He took off the glasses he did not need. “I thought I could fix it before anyone had to carry it.”" },
    { t: 'p', text: "“That’s what officers always think,” Tack said." },
    { t: 'p', text: "It was not unkind. It was not kind, either. A shell went into the paper cup." },
    { t: 'p', text: "“January,” Brick said, the way he would have said the date of a game. “Okay. Then we fill the house. Every bid we got, dues on the first, and I’ll collect ’em myself.”" },
    { t: 'p', text: "“You will not,” said Drew. But he wrote down the rest of it." },
    { t: 'p', text: "Nobody said the other thing. Drew was looking at it: one line in the third paragraph, with cents on it. He folded the printout in four and put it in his shirt pocket, and buttoned the pocket." },
    { t: 'p', text: "The mallet never did come down. They adjourned by standing up." },
    { t: 'p', text: "At the foot of the stairs Colin stopped Wes with two fingers on his sleeve. “You understand you were not here.”" },
    { t: 'p', text: "“I understand I was a primary source.”" },
    { t: 'p', text: "“God help us. He’s learned to footnote.”" },
    { t: 'p', text: "Tack let him by on the fourth step without looking up. Wes went up into the daylight with nothing in his hands. He had not needed to take a page out of that room. He had it." }
  ],
  next: 'brandi_curb'
});
