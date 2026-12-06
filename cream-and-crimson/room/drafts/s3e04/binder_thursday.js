// S3E04 binder_thursday — TIER-1 (Dani). Group C. S3 caps: romance 30, others 20.
// e4c10_binder: binderStood ('beside'|'back'). Fixed on every road: kSignedBinder, daniMetK, daniKnowsName; dani.anger +1, clamp 7 (4 -> 5).
// Dani is WARM AND KIND to Kelsey in every line (DECISIONS S3E04 round). Wes gets nothing: no look, no word, and "Carmel" is NOT said.
// Wes speaks no word to Dani. Dani's interior is never entered. A covered Thursday is said to be covered (guardrail 14).
// Kelsey does not learn who Dani is here; nobody says it. Verbatim spine per s3e04_beats.md. The peppermints are hers; there is no bowl.
PART('binder_thursday', {
  title: "Sign for It",
  location: "Briscoe Quad · the front desk",
  time: 'Thu Jan 28, 2010 · 7:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Lincoln’s motion had come due. It had carried on a quorum of one, and had since acquired a folder, a budget line for rice and, tonight, a guest list, carried down four flights in a plastic sleeve so it would not crease. **4 NORTH / EXCHANGE (INFORMAL).** Under that, three names, and under those, in smaller type, *Host of record: L. Zhou.*" },
    { t: 'p', text: "Wes held the front door. Three girls in sky blue came in out of the dark behind him, loud, which was how A-D-Tau came into buildings: Bree first, with her hands up, as if there were a crowd; Shayna, tall, with a bag of microwave popcorn for the host; and Kelsey, last, in the yellow scarf, with her cheeks red from the walk." },
    { t: 'p', text: "“Thank you!” she said to him, going past, because he was holding the door, and a person holding a door got thanked." },
    { t: 'p', text: "The lobby was warm and smelled of the radiators. The slow clock said half past seven. Lincoln was already at the counter in a collared shirt, holding out his sheet in its sleeve like a passport." },
    { t: 'p', text: "Dani was on the stool." },
    { t: 'p', text: "It was Thursday. Thursdays were Trevor and his crossword. Wes had not expected anything else, and he saw Lincoln not expect it either." },
    { t: 'p', text: "“I was informed Thursdays are Trevor,” Lincoln said." },
    { t: 'p', text: "“Trevor’s got a practical.” Dani took the sheet out of its sleeve and read it top to bottom, the way she read every sheet anyone had ever handed her. “Tuesdays is mine. This one’s money.” She looked at the header. “Informal. You typed informal.”" },
    { t: 'p', text: "“It is a category.”" },
    { t: 'p', text: "“It’s in bold, Zhou.”" },
    { t: 'p', text: "Kelsey had arrived at the counter on the far side of Lincoln. She put both hands flat on it and looked at the binder, the red pen, the little television showing a dumpster, the nail on the board behind the desk with three student IDs hanging from it, all of it, with the face she brought to a new gym." },
    { t: 'choice', id: 'e4c10_binder', style: 'action', prompt: "*She is at the counter. So is the binder. So is Dani.*", options: [
      { tag: 'Steady', text: "Stand beside her at the counter.",
        fx: { flag: { binderStood: 'beside' } },
        blocks: [
          { t: 'p', text: "He went and stood at the counter beside Kelsey, at her shoulder, on the lobby side of the flap, where a resident stood. Her elbow was against his arm. She did not seem to know it was there, and he did not move his arm." }
        ] },
      { tag: 'Quiet', text: "Hang back by the mailboxes.",
        fx: { flag: { binderStood: 'back' } },
        blocks: [
          { t: 'p', text: "He stayed by the mailboxes, a little behind, with his hands in his coat, the way a man waits for a bus he is in no hurry to see. It was ten feet. He told himself it was so the guests could have the counter." }
        ] }
    ] },
    { t: 'p', text: "“Hi!” Kelsey said. “Is this where I sign? I’ve never been in this one.”" },
    { t: 'p', text: "Dani turned the binder round to her with one hand and set the pen on it with the other." },
    { t: 'p', text: "“Right there, hon. Guest prints. Host prints. Your ID goes on the nail till you’re out. You get it back. I ain’t lost one yet.”" },
    { t: 'p', text: "Kelsey picked up the pen. It was the cheap black desk pen with the plastic spoon taped to the end of it, and she held it up and turned it, delighted, the way you hold up a fish." },
    { t: 'p', text: "“I love your pen.” She bent to the line and printed her name, big, the A in Arnett taking more than its share of the box. She looked at the other pen, the red one, lying by itself at Dani’s elbow. “Is the red one for mistakes?”" },
    { t: 'p', text: "“It’s for audits.”" },
    { t: 'p', text: "“That’s a mistake pen with a job.”" },
    { t: 'p', text: "Dani laughed." },
    { t: 'p', text: "It was a real one. It was short, a single note through the nose with her mouth shut on it, and she looked, for the half second after, as if it had got out past her while she was looking the other way. Then she reached across and turned the binder a quarter turn, and turned the spoon pen toward the host’s box, and held it there by its cap." },
    { t: 'if', cond: "f.binderStood === 'back'", then: [
      { t: 'p', text: "Kelsey looked round for him and found him at the mailboxes and waved him in with her whole arm, like a coach calling a sub off the bench." },
      { t: 'p', text: "“Host signs too, bud.”" },
      { t: 'p', text: "“Host signs,” Dani said, to the binder." },
      { t: 'p', text: "He came the ten feet. They were longer than ten feet." }
    ] },
    { t: 'p', text: "He took the pen from where she held it, by the body, so that their fingers were never on the same inch of it. He printed his name and his room in the host’s box. *W. Kincaid, 4N-12.* He put the pen down where it had been." },
    { t: 'p', text: "Dani turned the binder back round to her side and read the line. She read every line. She read this one the same way, left to right, with the tip of the red pen an inch above the paper, not touching it." },
    { t: 'p', text: "*Guest: K. Arnett. Host: W. Kincaid, 4N-12.*" },
    { t: 'p', text: "“Arnett,” she said. “Two T’s. Okay.”" },
    { t: 'p', text: "She had the name now. Wes watched her have it. He watched for it the way he would once have watched a runner’s hip on first base, for the lean that tells you, and there was nothing. Nothing in her face did anything at all. She wrote the time in the column, *7:34,* and put *D.C.* at the end of the row." },
    { t: 'p', text: "“ID, hon.”" },
    { t: 'p', text: "Kelsey dug it out of her coat and handed it over and then put her hand on top of Dani’s for a second, to stop her. “Don’t look at the picture. It’s from orientation. I’d been at the pool all day, I look like a boiled ham.”" },
    { t: 'p', text: "Dani looked at the picture. “Hon. You should see mine. I look like I’m bein’ booked.” She hung it on the nail with the others, face out, and patted it once, flat, the way you settle a kid’s collar." },
    { t: 'p', text: "Then she pulled open the drawer on her side of the desk, the shallow one by her knee, and took out a peppermint, the soft white kind in the clear wrapper, and set it on the counter in front of Kelsey." },
    { t: 'p', text: "“For the stairs. Elevator’s slow.”" },
    { t: 'p', text: "There was no bowl. There had never been a bowl on that counter. They came out of the drawer by her knee, and they were hers." },
    { t: 'p', text: "“You need anything in this building, a vacuum, a light bulb, somebody bein’ loud, you come down here and you ask for Dani.”" },
    { t: 'p', text: "“Thank you, Dani!”" },
    { t: 'p', text: "Kelsey said it with her whole face, the way she said it to bus drivers and dogs and doors, and meant it more than that, because she had been given a peppermint out of somebody’s own drawer and she had seen exactly where it came from. She put it in her coat pocket and kept her hand on it." },
    { t: 'p', text: "Bree and Shayna signed under Lincoln’s name, Bree with a smiley face in the o of Novak. They got the same: guest prints, host prints, the nail, you get it back. Shayna got told the microwave on three had been broke since Christmas. Neither of them got a peppermint." },
    { t: 'p', text: "Wes got nothing." },
    { t: 'p', text: "She did not look at him. She had not looked at him since the doors. He went back over it and could not find the moment, because there was not one; she had not said *Carmel* when he came in holding the door, and she had not said it over the binder, and he understood, a beat late, standing at her counter with his name drying in her book, that she was not going to say it in front of this girl. Not tonight. Not one time." },
    { t: 'p', text: "He said nothing. He had been told not to, on a dock, and he had kept it for a week. And there was nothing he could have said across that counter, to that stool, with Kelsey’s ID hanging on the nail behind it, that would not have been for himself." },
    { t: 'p', text: "Lincoln collected his sheet, slid it back into its sleeve and said, “The exchange is now in session,” to nobody in particular, and led the way." },
    { t: 'p', text: "At the inner doors Kelsey went through first, and caught the right-hand door on her palm as it swung back, and held it a second longer than she needed to." },
    { t: 'p', text: "“Thank you!” she told it." },
    { t: 'p', text: "Behind them, at the desk, the red pen had been moving down the log. It stopped. Then it went on." },
    { t: 'set', fx: { flag: { kSignedBinder: true, daniMetK: true, daniKnowsName: true } } },
    { t: 'if', cond: "(s['dani.anger'] || 0) < 7", then: [
      { t: 'set', fx: { stat: { 'dani.anger': 1 } } }
    ] },
    { t: 'set', fx: { log: "Kelsey signed Dani’s book." } }
  ],
  next: 'floor_exchange'
});
