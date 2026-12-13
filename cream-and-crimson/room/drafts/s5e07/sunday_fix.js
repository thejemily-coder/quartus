// S5E07 sunday_fix — "Before Anyone" — TIER-1 ★ (Wes/Caroline, by phone). Sun Aug 15, 2010. sc 7 of 26.
// (1) 4:00 PM, the Kincaid garage: Tack's Sunday, by phone (~250 words). "Watch check." / "On." said ONCE. Kaylee (FIVE) has had four days
//     of kindergarten (Tue Aug 10 – Fri Aug 13). Tack knows the promise and knows this is not that; he does not know there is a column and
//     asks nothing. "Tell her. In Bloomington." is NOT repeated. Q8: Wes stood on the sidewalk Tue Aug 10 (the_sidewalk); Tack refers to it ONCE,
//     knowingly, through Kaylee ("he's on the crew"); nobody re-tells the day. tack.bond +1 (guarded at 30). Lincoln postpones nine to ten, by text.
// (2) 9:00 PM, the back step. CALL #133 (not printed). calls.count +1 -> 133. He rings; she answers on the first ring.
// c5 s5e07c5_sunday (sorry | right | wait) -> s5e7Sunday; sets s5ColumnFixed.
// USER BEAT (Q1, the Sunday fix): she rang Marisol on SATURDAY and did not say no; she said she will THINK ABOUT IT; the offer keeps until
//   Labor Day. She tells Wes before anyone. The column stays OPEN (s5ColumnOpen). She does not concede the fight; he does not repeat the ask.
// Seam with C (sc 4-6): "I was at the State Fair yesterday. With somebody." / "I know what a fair is." MUTUAL JEALOUSY, level: a wedding in
//   Winnetka on Saturday; she was taken; she danced. Neither asks a follow-up. Reid is not named.
// PROVISIONAL E6 (§1.5 #20): caroline.trust +1 guarded at 35 (34 -> 35 on the provisional path; 33 -> 34 if E6 pays nothing).
// Name budget: her "Wes" 1 (E7 3 of 6, in the fixed speech). His "Caroline": 0.
// NEVER: "I'm keeping it"; "for you"; the promise; a decision; "Good." as her verdict (spent).
// Flags: s5e7Sunday, s5ColumnFixed, s5ColumnOpen, s5TackSunday0815, s5LincolnSunday0815.
PART('sunday_fix', {
  title: "Before Anyone",
  location: "Carmel · the Kincaids’ garage · then the back step",
  time: 'Sun Aug 15, 2010 · 4:00 PM EDT',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "He was in the garage with the door up, sorting a coffee can of drill bits for no reason he could have given, when Tennessee rang." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Tack', items: [
      { from: 'Tack', text: "Tack · incoming call", time: 'Sun 4:00 PM' }
    ] },
    { t: 'p', text: "“Sunday, Catcher. Watch check.”" },
    { t: 'p', text: "“On.”" },
    { t: 'p', text: "“All right.” A screen door, and a child’s voice going past it at speed. “She’s had four days of kindergarten and she’s got findings. Says they line up wrong. Says a line oughta go by who’s ready, not by the alphabet, and she told the woman so. They got her hat in a cubby. She checks on it at recess like it’s a dog in a truck. Teacher asked her Friday was the man on the sidewalk Tuesday her uncle. She said no ma’am, he’s on the crew.”" },
    { t: 'p', text: "“Who’s winning?”" },
    { t: 'p', text: "“School is. So far. I wouldn’t put money on October.” Something creaked; Tack had leaned back. “How you doin’.”" },
    { t: 'p', text: "“Fine. Yeah.”" },
    { t: 'p', text: "Tack let that sit a while. He knew what Wes had promised her in Chicago. He knew what a man sounded like when that was the trouble, and he could tell this was some other thing. He did not ask what." },
    { t: 'p', text: "“Catcher. You sound like a man who lost on a call.”" },
    { t: 'p', text: "“It’s not over.”" },
    { t: 'p', text: "“Then you didn’t lose.” The screen door again. “I gotta go rule on a popsicle. Sunday.”" },
    { t: 'if', cond: "(s['tack.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'tack.bond': 1 } } } ] },
    { t: 'set', fx: { flag: { s5TackSunday0815: true } } },
    { t: 'p', text: "He put the bits back in the can by size. At ten to six the phone went again on the workbench." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Lincoln', items: [
      { from: 'Lincoln', text: "Kincaid. Tonight's session is moved from nine to ten. Reasons: (1) a dinner in my honor that I did not request and cannot leave before the fruit; (2) a suitcase, which I am packing by category, and which has raised objections. The minutes will show a postponement. They will not show an absence.", time: 'Sun 5:50 PM' },
      { from: 'wes', text: "ten. seconded", time: 'Sun 5:52 PM' }
    ] },
    { t: 'set', fx: { flag: { s5LincolnSunday0815: true } } },
    { t: 'card', kind: 'time', text: "9:00 PM · THE BACK STEP" },
    { t: 'p', text: "He had not heard her voice since four minutes past two on Saturday morning. Sunday was one of their nights. At nine exactly he did not wait to find out whether she would ring. He rang her." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "CORRECTIONS DESK · outgoing call", time: 'Sun 9:00 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "It did not get through one ring. It got through about half of one." },
    { t: 'p', text: "“Corrections,” said Caroline. She had had the thing in her hand." },
    { t: 'choice', id: 's5e07c5_sunday', style: 'dialogue', prompt: "*Sunday. She has answered on the first ring.*", options: [
      { tag: 'Own it', text: "“I pushed. I’m sorry I pushed.”",
        fx: { flag: { s5e7Sunday: 'sorry', s5ColumnFixed: true }, log: "Sun Aug 15, nine o'clock. I rang her. I said I was sorry I had pushed." },
        blocks: [
          { t: 'p', text: "“Desk. I pushed,” he said. “I’m sorry I pushed.”" },
          { t: 'p', text: "“You are sorry for the pushing.” She weighed that, audibly. “You are not sorry for the asking.”" },
          { t: 'p', text: "“No.”" },
          { t: 'p', text: "“No. I should not have believed you if you had been. Then we have it straight, and you may sit down. I have something to report.”" }
        ] },
      { tag: 'Truth', text: "“You were right that I was asking.”",
        fx: { flag: { s5e7Sunday: 'right', s5ColumnFixed: true }, log: "Sun Aug 15, nine o'clock. I rang her. I told her she was right: I had been asking." },
        blocks: [
          { t: 'p', text: "“Desk. You were right,” he said. “I was asking. I said it was only a column and it was, and I was still asking. That’s all I’ve got.”" },
          { t: 'p', text: "“It is a good deal.” There was a small silence, with no sprinkler in it yet. “I was right. I have been right since Friday, and I have not enjoyed one hour of it. You may sit down. I have something to report.”" }
        ] },
      { tag: 'Wait', text: "Say “Desk,” and let her go first.",
        fx: { flag: { s5e7Sunday: 'wait', s5ColumnFixed: true }, log: "Sun Aug 15, nine o'clock. I rang her, and then I let her go first." },
        blocks: [
          { t: 'p', text: "“Desk,” he said, and that was all he said." },
          { t: 'p', text: "The line hummed. He could hear her deciding what to do with a man who had rung her and then left the floor to her." },
          { t: 'p', text: "“You rang,” said Caroline, “and now you are waiting. That is either manners or strategy, and I find that tonight I do not mind which. Sit down. I have something to report.”" }
        ] }
    ] },
    { t: 'p', text: "He sat down on the step." },
    { t: 'p', text: "“I rang Marisol yesterday morning, as I said that I would. I had the sentence ready. I had had it ready since Thursday.” A breath. “I did not say it. I said that I should have to think about it. She said that the offer keeps until Labor Day, and that she had expected to be told no, and that *think about it* was the best news she had had from a writer all month.”" },
    { t: 'p', text: "He did not say anything. He kept very still, as you do when a bird has come down nearer than it meant to." },
    { t: 'p', text: "He knew what it had cost. She did not leave a sentence unsaid once she had it ready. She had carried that one from Thursday to Saturday morning, through a fight and a night with the line open, and then she had rung a woman in Chicago and put it back in her pocket. She had not done it for him. She would have said no out of spite before she did it for him, and he was glad of that." },
    { t: 'p', text: "“I am telling you before I tell anyone, Wes. There isn’t anyone else I’d tell.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“You are not to hear a decision in it. There is none. I have gone from a no to a question, and the question is mine, and it will be answered in Bloomington or it will not.” Her voice sharpened a very little. “And you are not to hear a concession. You were not wrong about the column. You were wrong to be the one who said it. I haven’t worked out how both are true.”" },
    { t: 'p', text: "He turned that over. There was a way to help her with it. He could feel the shape of the sentence that would do it, and he left it where it was." },
    { t: 'p', text: "“Okay,” he said." },
    { t: 'p', text: "“You are not going to assist.”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Thank you. I had braced for assistance.” She breathed out. “I have not finished being cross with you. I have only stopped for the evening. They are separate departments, and I should not like you to confuse them.”" },
    { t: 'p', text: "“I won’t.”" },
    { t: 'p', text: "The Hendersons’ sprinkler came on behind the fence. He let it go round once." },
    { t: 'p', text: "“I liked the ping-pong table,” he said. “In the flood one. Out on the curb with everybody’s sofas. That’s all. I just liked it.”" },
    { t: 'p', text: "He stopped there. He did not say *keep,* or *more,* or anything that had a Thursday in it. He had said what he liked about a thing that was already printed, and that was as far as he meant to go." },
    { t: 'p', text: "“So did I,” said Caroline, after a moment. “It is the one thing in that piece that I put in for no reason whatever. I am told that a writer is permitted one.”" },
    { t: 'if', cond: "s['caroline.trust'] < 35", then: [ { t: 'set', fx: { stat: { 'caroline.trust': 1 } } } ] },
    { t: 'set', fx: { flag: { s5ColumnOpen: true } } },
    { t: 'p', text: "After that it loosened, a notch at a time, the way a rope does when the load has come off it. She asked after the crew, and he gave her Walt, who would not count the days, and Beto, who would. He told her that a five-year-old in Tennessee had notified a kindergarten that its lines were out of order. Caroline said the child was correct, that the alphabet was a filing system and not a merit, and that she wished to be kept informed." },
    { t: 'p', text: "Then he told her the other thing, because it was Sunday. She had asked in May not to be given particulars. A fair was not a particular. It was a place he had been." },
    { t: 'p', text: "“I was at the State Fair yesterday,” he said. “With somebody.”" },
    { t: 'p', text: "“I know what a fair is.”" },
    { t: 'p', text: "It came back flat and fast. She did not ask who. She had never once asked who. The sprinkler went round, and he heard her set something down." },
    { t: 'p', text: "“I was at a wedding yesterday,” said Caroline. “In Winnetka. A cousin of the family’s, under a tent, with a band. I was taken. I danced.”" },
    { t: 'p', text: "He looked at the dark end of the yard. He knew whose family, and who had taken her, and what she looked like when a band was good. “Okay,” he said." },
    { t: 'p', text: "“Yes. That is very much what I said about the fair.”" },
    { t: 'p', text: "Neither of them asked the next question. There were two of them now, one on each side. They let them lie in the grass between Carmel and Lake Forest, like two rakes with the tines up, and stepped round them." },
    { t: 'p', text: "“Tuesday,” she said. “I am to haunt a plaza this week, at every hour the firm can spare me, until twelve people come out of a building. Marisol has lent me a lanyard. When they come out, you will hear it from me before you hear it from a radio.”" },
    { t: 'p', text: "“I’ll keep the radio off.”" },
    { t: 'p', text: "“See that you do. Good night, Kincaid.”" },
    { t: 'p', text: "“Night.”" },
    { t: 'p', text: "The line went, and it went the ordinary way, after the last word and not on top of it. He sat a minute longer. Nothing was settled. The column was a question in somebody else’s keeping, and it would go south with her in a car in two weeks, and he would not get to touch it. He felt better than he had since Friday, and he knew exactly why. She had told him first." },
    { t: 'p', text: "At ten the phone went again, and it was Lincoln, on the minute, with a point of order." }
  ],
  next: 'last_monday'
});
