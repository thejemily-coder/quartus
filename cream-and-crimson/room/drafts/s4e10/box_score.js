// S4E10 box_score — "Fourteen Days" — TIER-1 (Wes/Caroline). Briscoe 4N-12, then the north stair. Tue Apr 20, 11:44 PM – Wed 12:34 AM. Call #80.
// m6 s4e10m6_formspring FIRST (Formspring #4: the shout has traveled; answer "Once. I'm not proud of it." | delete | leave). Call #80, 11:51
// PM, first ring. Banter (verified Apr 20: the only televised GOP Senate debate; five candidates; Coats's foreign policy; all vow to cut
// spending): "five men who agree about everything except which of them should be senator"; he argues the accounting. "They were in Franklin
// last night, I'm told." (half beat; she moves on). Envelope: "Fourteen days." Stevens filed BY HER (Kagan, Wood, Garland; Judge Wood sits in
// Chicago; "Entered."); he: the one who has never been a judge. No outcome. Warmest on a telephone: what did he eat; "I liked last night." /
// "So did I." Risk plan: the binder (Colin's eleven sections; a historian's pencil); afraid of the one kid nobody is watching; "Then write a
// sentence about him." Close: "Thursday. Twenty to five." / "Good night, Kincaid." (warm). AFTERMATH: "When she calls, you answer." -- first
// ring; he noticed; he always would. NEVER: "Wes"; Kelsey's name; "Noted."; the Monday walk re-argued; any result; Deepwater Horizon.
// Flags: s4e10Formspring, stevensFiled. Stats: calls.count +1 (80).
PART('box_score', {
  title: "Fourteen Days",
  location: "Briscoe Quad · 4N-12; the north stairs",
  time: 'Tue Apr 20, 2010 · 11:44 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "Isaiah was asleep with one arm over his eyes and the desk lamp still on, so Wes read his email by the light of somebody else’s lamp. There was one from Formspring. *You have a new question!*" },
    { t: 'p', text: "He opened it. Safari took its time; the little blue bar crawled across the top of the screen as if it were embarrassed to arrive." },
    { t: 'phone', app: 'news', owner: 'wes', thread: 'formspring.me/weskincaid', items: [
      { from: 'anonymous', text: "do u yell at all ur girlfriends or just the ones who dump u", time: 'Tue 11:39 PM' }
    ] },
    { t: 'p', text: "So it had got that far. A guy with a coffee had stopped on the steps, and two girls had turned round, and by one o’clock Teo had texted. Now it was on a website, lower-case, with no name on it. It was not even unfair. He had stood on limestone in front of whoever had been on those steps and done the one thing he had always said he did not do, and the internet had simply noticed." },
    { t: 'choice', id: 's4e10m6_formspring', style: 'action', prompt: "*Question #4.*", options: [
      { tag: 'Own it', text: "Answer it: *Once. I’m not proud of it.*",
        fx: { flag: { s4e10Formspring: 'answered' }, log: "Tue Apr 20. An anonymous Formspring question about the yelling. I answered: once, and I'm not proud of it." },
        blocks: [
          { t: 'phone', app: 'news', owner: 'wes', thread: 'formspring.me/weskincaid', items: [
            { from: 'wes', text: "Once. I'm not proud of it.", time: 'Tue 11:47 PM' }
          ] },
          { t: 'p', text: "It went up with his name over it. It was not clever, and it did not defend anything, and it would not make the person who had asked feel one way or another. It was only accurate. He put the phone face down on the desk and sat there with his hand flat on top of it, as if it might get up." }
        ] },
      { tag: 'Delete', text: "Delete it.",
        fx: { flag: { s4e10Formspring: 'deleted' }, log: "Tue Apr 20. An anonymous Formspring question about the yelling. I deleted it." },
        blocks: [
          { t: 'p', text: "He deleted it. Nobody would know it had been asked, except whoever asked it, and him. He did not feel any better. He had only wanted it off the screen while he was still looking at the screen." }
        ] },
      { tag: 'Leave it', text: "Leave it sitting there.",
        fx: { flag: { s4e10Formspring: 'left' }, log: "Tue Apr 20. An anonymous Formspring question about the yelling. I left it unanswered." },
        blocks: [
          { t: 'p', text: "He left it. It sat in the inbox where only he could see it, unanswered, a question in lower-case with no face. He did not delete it. He thought it was probably right that there should be one place where it was written down and he had to walk past it." }
        ] }
    ] },
    { t: 'p', text: "At 11:51 the phone buzzed against the desk. He had it before the second buzz." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Tue 11:51 PM' }
    ] },
    { t: 'p', text: "He took it into the hall and down to the north stairs, and sat on the third step with his back against the wall. The stairwell light hummed." },
    { t: 'p', text: "“Kincaid. The box score.”" },
    { t: 'p', text: "“I’m ready.”" },
    { t: 'p', text: "“The desk watched the first half hour at Kappa Rho, standing up, among women waiting for a program about weddings. It has since read the rest.” Paper moved. She had notes. Of course she had notes. “Your party has assembled five men who agree about everything except which of them ought to be senator. They agree that the government spends too much. They agree that they will stop it. Not one of them was asked what he would stop first, and not one of them volunteered.”" },
    { t: 'p', text: "“That’s not a party thing. That’s a debate thing. Nobody gives the line items on television.”" },
    { t: 'p', text: "“Mr. Coats explained that his experience of foreign policy set him apart.”" },
    { t: 'p', text: "“It does set him apart. It’s just not what the race is about.” He leaned his head back against the wall. “If you’re going to cut spending, you say where. You put the number next to the program and you sign it. Otherwise it’s a budget with no columns. I’d send it back.”" },
    { t: 'p', text: "“You are defending none of them.”" },
    { t: 'p', text: "“I’m defending arithmetic. They’re just standing near it.”" },
    { t: 'p', text: "She laughed, quick and low. “They were in Franklin last night, I’m told. At a college. The desk has no report of what was said there.”" },
    { t: 'p', text: "There was half a beat on the line after *Franklin.* He did not fill it. He had not known he was going to need to. She heard where the word had landed; he could tell, because the next thing she said came a fraction sooner than it would have, and was about something else." },
    { t: 'p', text: "“Fourteen days,” she said. “Has the correspondent’s envelope gone to Noblesville?”" },
    { t: 'p', text: "“It’s on my desk.”" },
    { t: 'p', text: "“That is not Noblesville.”" },
    { t: 'p', text: "“It’s stamped.”" },
    { t: 'p', text: "“The desk declines to be told about stamps.” She let that sit. “The desk has a second item. It is the correspondent’s. He failed to file it on the ninth, so the desk is filing it for him.” A page turned. “Justice Stevens’s seat. The papers have three names. Ms. Kagan, Judge Wood and Judge Garland. Judge Wood sits in Chicago. The desk is parochial and wishes it Entered.”" },
    { t: 'p', text: "“Entered.”" },
    { t: 'set', fx: { flag: { stevensFiled: true } } },
    { t: 'p', text: "“And the correspondent’s view?”" },
    { t: 'p', text: "“He’ll pick the one who’s never been a judge.”" },
    { t: 'p', text: "“On what evidence?”" },
    { t: 'p', text: "“Nobody can find anything she’s ruled on. That’s the evidence. You can’t vote against an opinion nobody’s read.”" },
    { t: 'p', text: "“That is the most cynical thing you have ever said to me, and it is very probably correct.” She sounded pleased with him. Then, with no change of voice at all: “What did you eat tonight?”" },
    { t: 'p', text: "“Teo made—”" },
    { t: 'p', text: "“Not who made it. What it was.”" },
    { t: 'p', text: "“Chicken. Rice. Some green beans.”" },
    { t: 'p', text: "“Then you had three green beans and pushed the rest where Mr. Villarreal would not see them. I know your plates.” She was quiet a moment. When she spoke again the desk had gone out of it. “I liked last night.”" },
    { t: 'p', text: "He looked at the painted cinder block across the landing. “So did I.”" },
    { t: 'p', text: "“I am aware that the first half of it was horrible. I liked it anyway. I’m saying so in case it wasn’t clear from my conduct.”" },
    { t: 'p', text: "“It was pretty clear from your conduct.”" },
    { t: 'p', text: "She laughed. It was the real one, the one she did with her head back. It came out of the little speaker so loud that he held the phone away from his ear and grinned at the wall like an idiot." },
    { t: 'p', text: "“Now,” she said, recovering. “What is in front of you.”" },
    { t: 'p', text: "He had brought the binder out with him without deciding to. It was on the step beside him, open: Colin’s eleven sections, typed, tabbed, with a historian’s pencil in the margins from a bus, and his own handwriting in the margins of those. Due the thirtieth. Saturday was the weekend it had been written for." },
    { t: 'p', text: "“The plan. Saturday’s the first real test. Eleven sections. Guest list, wristbands, who’s on the door, water. Colin did all of it. I just have to make it happen.”" },
    { t: 'p', text: "“And you are afraid of the party.”" },
    { t: 'p', text: "“No. The party’s fine. The party’s on paper.” He turned a page he was not reading. “I’m afraid of one kid. There’s always one. Somebody’s friend’s friend who came over the back fence. Who goes and sits down somewhere quiet, and everybody figures somebody else has got him. Nobody’s watching him because he isn’t on the list. There’s no section for him.”" },
    { t: 'p', text: "She did not say anything for a moment. He thought she might be writing." },
    { t: 'p', text: "“Then write a sentence about him,” Caroline said." },
    { t: 'p', text: "He looked at the binder. There was white space at the end of section eleven, half a page of it." },
    { t: 'p', text: "“Yeah,” he said. “Okay.”" },
    { t: 'p', text: "She asked whether he had slept the night before. He said some. She said *some* was not a number, and he said it was where he was from." },
    { t: 'p', text: "“Thursday,” she said at last. “Twenty to five.”" },
    { t: 'p', text: "“I’ll be there.”" },
    { t: 'p', text: "“I know you will.” A small pause. “Good night, Kincaid.”" },
    { t: 'p', text: "It was *Kincaid*, and it was the warm one. She hung up." },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "*43:06.* He sat on the step with the phone in his hand." },
    { t: 'p', text: "*When she calls, you answer.* He had picked it up before the second buzz. He had not decided to. The phone had moved and his hand had already been on it. He noticed that he had. He turned it over, looking for the part where it was not true. There was not one. He always answered. He was always going to." },
    { t: 'p', text: "He went back in and did not write the sentence yet. He wanted to get it right." }
  ],
  next: 'eleven_minutes'
});
