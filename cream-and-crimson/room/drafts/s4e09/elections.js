// S4E09 elections — "It's Yours" — the house; Lincoln; Colin's binder. Lambda Nu, the chapter room. Sun Apr 18, 5:00–6:20 PM.
// Sully: "Sixty-five." Lincoln counts (shoebox, the LINCOLN mug, three pencils; "I have no interest in the outcome. That is my
// qualification. It is also… a description."); rush UNMENTIONED. Drew president 27–3; "I'd like the three." / Colin returns
// "the four"; nine-word acceptance, no adjectives. Teo treasurer; Rhett social; house manager open (Tack's padlock key).
// Risk manager: VERBATIM "You wrote half the binder, Kincaid. Congratulations, it's yours."; Immy's pencil footnote (Berezina);
// binder due Apr 30. c12 s4e9c12_risk (yes | who | incident): riskManager on all; Lincoln: "Thirty. I counted." The succession,
// noticed (Rhett; Teo; Tack: "You done, Catcher?" / "Think harder."). "The thirtieth. I would rather it were someone who reads."
// NEVER: Lincoln on rush; Owen; the row campaign ending (E11); the hearing; Caroline; "Watch check."; "As friends do."
// Flags: riskManager, drewPresident, s4e9Risk. Stats: colin.bond +1, drew.bond +1.
PART('elections', {
  title: "It’s Yours",
  location: "Phi Lambda Nu · the chapter room",
  time: 'Sun Apr 18, 2010 · 5:00 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Chapter met in the big front room with the furniture pushed to the walls and the folding chairs set out in rows that did not stay rows for long. Thirty brothers, more or less in jackets, because it was elections and Colin had asked. Through the front windows the last of the sun was on the porch, and on the three oak letters over it. Herman B was asleep across Dell’s feet with his chin on Dell’s shoe, and Dell was not moving his feet for anybody." },
    { t: 'p', text: "Colin sat in the one good chair at the front, in the tweed, with the croquet mallet across his knees. It was the second-to-last time he would sit there. Everybody knew it and nobody said it, which was how the house handled most things it felt strongly about." },
    { t: 'p', text: "Sully slid into the chair beside Wes at one minute past, with a Coke with a lime in it and his bad knee out in the aisle." },
    { t: 'p', text: "“Sixty-five,” he said." },
    { t: 'p', text: "“Sixty-five.”" },
    { t: 'p', text: "Sully looked at him for a second, sideways, the whole of him, from the haircut down to the shoes. “You look like a man who’s been to three states,” he said, and turned to face the front." },
    { t: 'p', text: "By the door, at a card table nobody had used since rush, sat Lincoln Zhou. He had on a necktie. In front of him was a shoebox with a slot cut in the lid, three pencils sharpened to the same length, and the white mug with LINCOLN on it, which lived on the fourth hook in the kitchen and had been brought out for the occasion. He had been asked to count the ballots because he was the only person in the building who did not have one." },
    { t: 'p', text: "Rhett asked him, from the second row, whether he was nervous." },
    { t: 'p', text: "“No,” Lincoln said. “I have no interest in the outcome. That is my qualification.” He squared the shoebox to the edge of the table. “It is also,” and there was a pause there, which he did not fill, “a description.”" },
    { t: 'p', text: "Nobody laughed. A couple of people looked at their hands. Colin let it lie for exactly one second and then picked up the mallet." },
    { t: 'p', text: "“The chair has the honor,” he said, “of conducting its own replacement. Nominations for president.”" },
    { t: 'card', kind: 'time', text: "5:20 PM" },
    { t: 'p', text: "There were two names, and one of them was a junior from Fort Wayne who stood up and said he had been nominated as a joke and would like it known that he was voting for the other one. The ballots went into the shoebox, folded once. Lincoln took them out one at a time, unfolded each one flat, read it, laid it on a pile, and made a mark on an index card with a pencil, in total silence. Thirty people watched him do it as if he were defusing something." },
    { t: 'p', text: "“Thirty ballots cast,” Lincoln said. “Twenty-seven, three. Mr. Lindquist.”" },
    { t: 'p', text: "There was noise. Drew sat through it with his clipboard on his knee and the pen clipped to it, the way he sat through everything." },
    { t: 'p', text: "“I’d like the three,” Drew said." },
    { t: 'p', text: "“You once declined,” Colin said, “to give a man his four.”" },
    { t: 'p', text: "Drew looked at Wes. Wes looked back. A staircase in December went between them, a vote count and a man who would not say who had voted no." },
    { t: 'p', text: "“That’s fair,” Drew said, after a moment. “That’s the first fair thing that’s happened to me in this room.”" },
    { t: 'p', text: "He stood up to accept. He did not go to the front. He said it from where he was." },
    { t: 'p', text: "“Thank you. I’ll do the job. Pay your dues.”" },
    { t: 'p', text: "Then he sat back down. Teo, two seats over, counted it on his fingers and showed Gabe: nine." },
    { t: 'set', fx: { flag: { drewPresident: true } } },
    { t: 'if', cond: "(s['drew.bond'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'drew.bond': 1 } } } ] },
    { t: 'p', text: "It went fast after that. Teo was treasurer without a vote, unopposed, and held up the gray cash box he had been holding in his lap since five o’clock, to show that it had already happened. Rhett was made social chair by acclamation over his own loud motion that he not be, which Colin ruled out of order on the grounds that the gentleman had not meant it. House manager was left open. Tack, against the back wall with his cap on and his arms folded, said he was graduating and that the padlock key went to whoever asked him for it last, and that he would know." },
    { t: 'p', text: "“Risk manager,” Colin said." },
    { t: 'p', text: "The room found its shoes interesting." },
    { t: 'p', text: "It was the job national audited. It was the job that said no to the social chair, and filled in the form about the kegs, and stood on the porch at one in the morning asking people their names. It was also the job attached to a black binder due in Columbus on the thirtieth of April, and every man in the room knew it." },
    { t: 'p', text: "Colin let the quiet go on for about the length of a hymn. Then he held up the binder. Wes had handed it back to him at four o’clock, in the chair’s study, with sections four through nine rewritten, and had not been told what it was for." },
    { t: 'p', text: "“You wrote half the binder, Kincaid,” Colin said. “Congratulations, it’s yours.”" },
    { t: 'p', text: "He opened it on his knee and turned a page with one finger, and his face did nothing at all." },
    { t: 'p', text: "“The other half,” he said, “appears to have been written by Miss Daugherty, in pencil, who is not eligible. I have never before seen a risk management plan with a footnote disputing the date of the Berezina.” He turned another page. “I am leaving it in.”" },
    { t: 'p', text: "The house laughed, and the ones who had been at Abe Martin on Friday laughed loudest, and somebody at the back said “*Professor,*” fondly, to nobody." },
    { t: 'p', text: "Rhett put up his hand. “Point of information. Is the nominee currently an open incident?”" },
    { t: 'p', text: "Gabe, without putting up his: “Is ‘it’s yours’ a nomination or a verdict? Because those are different speech acts.”" },
    { t: 'p', text: "Tack spoke from the wall without unfolding his arms. “Somebody’s gotta be the one says no,” he said. “Might as well be the one knows what yes costs.”" },
    { t: 'p', text: "That ended the discussion. Thirty men turned around in their folding chairs and looked at Wes." },
    { t: 'p', text: "He thought, for no reason, of Reid in an elevator lobby last night with a room key in his fingers, telling him to run for something. He had not run. He had sat in a chair and been handed it." },
    { t: 'choice', id: 's4e9c12_risk', style: 'dialogue', prompt: "*Thirty folding chairs, turned round.*", options: [
      { tag: 'Yes', text: "“Yes.”",
        fx: { flag: { riskManager: true, s4e9Risk: 'yes' }, log: "Sun Apr 18, chapter. Colin handed me risk manager. I said yes." },
        blocks: [
          { t: 'p', text: "“Yes,” Wes said." },
          { t: 'p', text: "Colin nodded once, as if a figure had come out where he expected it, and did not say anything else, because nothing else was needed." }
        ] },
      { tag: 'Ask', text: "“Who nominated me?”",
        fx: { flag: { riskManager: true, s4e9Risk: 'who' }, log: "Sun Apr 18, chapter. Asked who'd nominated me for risk manager. I took it." },
        blocks: [
          { t: 'p', text: "“Who nominated me?”" },
          { t: 'p', text: "Colin held up the binder again, a quarter of an inch higher. “The binder,” he said." },
          { t: 'p', text: "Somebody seconded the binder. Wes said all right." }
        ] },
      { tag: 'Truth', text: "“I’ve been the incident.”",
        fx: { flag: { riskManager: true, s4e9Risk: 'incident' }, log: "Sun Apr 18, chapter. Told the house I'd been the incident. Colin said that was the qualification. I took it." },
        blocks: [
          { t: 'p', text: "“I’ve been the incident,” Wes said." },
          { t: 'p', text: "It was Colin’s phrase. Colin had said it to him across a desk ten days ago, and he saw Colin hear it come back. The chair took off the reading glasses he did not need." },
          { t: 'p', text: "“That is the qualification,” Colin said." }
        ] }
    ] },
    { t: 'p', text: "There was no other candidate, so there was nothing to put in the shoebox. Colin called for hands. They went up all over the room, unhurried, Sully’s first with the Coke still in it, Tack’s last, from the wall, two fingers." },
    { t: 'p', text: "Lincoln counted them. He did it standing, with a pencil, pointing at each hand in turn across the rows the way he would have counted chairs at Wells, and his lips moved." },
    { t: 'p', text: "“Thirty,” Lincoln said. “I counted.”" },
    { t: 'p', text: "He sat down and wrote it on the index card. A freshman held the office nobody else in the building would take. Herman B woke up, looked round at all the hands, and went back to sleep." },
    { t: 'card', kind: 'time', text: "6:15 PM" },
    { t: 'p', text: "Rhett moved to adjourn. Before anyone could second it he stood up with his legal pad, which had nothing written on it." },
    { t: 'p', text: "“Let the minutes show,” Rhett said, “that the incoming risk manager attended three formals in nine days. And a fountain.”" },
    { t: 'p', text: "“The minutes will not show that,” Teo said, not looking up from them." },
    { t: 'p', text: "It got its laugh. Not all of it was a nice laugh, and Rhett had not meant all of it nicely, and he sat down looking pleased and a little sorry at the same time. Colin seconded his own adjournment and tapped the mallet once on the arm of the chair, and the rows came apart." },
    { t: 'p', text: "Tack was at the door when Wes got there. He did not move out of it." },
    { t: 'p', text: "“You done, Catcher?” he said, low." },
    { t: 'p', text: "Wes knew what he meant. He thought about Friday and Saturday and Tuesday, and about a porch on Third Street a week ago this morning." },
    { t: 'p', text: "“I think so.”" },
    { t: 'p', text: "Tack looked at him from under the cap for a while, the way he looked at a man who was driving too fast on a road Tack did not own." },
    { t: 'p', text: "“Think harder,” he said, and let him by." },
    { t: 'p', text: "Colin caught him in the front hall. He held out the binder across the newel post, black, three-ring, two inches thick, with *RISK MANAGEMENT PLAN — DRAFT — DUE 30 APRIL* on the spine, and a second hand in the margins now, square, in pencil." },
    { t: 'p', text: "“The thirtieth,” Colin said. Then, as Wes took it, on purpose, the same words he had said in his study ten days before, when he had not said who he meant: “I would rather it were someone who reads.”" },
    { t: 'p', text: "He went back into the front room to help put the chairs away. Wes stood in the hall with the binder under his arm. It was heavier than it had been at four." },
    { t: 'if', cond: "(s['colin.bond'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'colin.bond': 1 } } } ] }
  ],
  next: 'i_told_you'
});
