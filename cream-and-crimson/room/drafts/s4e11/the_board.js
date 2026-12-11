// S4E11 the_board — "Hypothetically" — the parents are told. Briscoe 4N-12; Carmel by phone. Sun Apr 25, 7:30–7:52 PM.
// THE THIRD OF FOUR: the spring promise ("the first true sentence you have said in this kitchen since Christmas"). Teddy answers.
// m3 s4e11m3_who ("Is Dad there." | "Put me on speaker. Both of you."). Jim, a surgeon taking a history: "Hm." / "a sentence with a door
// in it" / "Do you want Feeney there." / "No, sir. I want to say it myself." / "the way you told it to me at the window" (aired: s1e10
// "Did you stop?" "I was stopped." "That's an honest verb.") / "In order. Don't decorate it." / "the answer is that you don't know."
// Ellen reverses April 2008's form rule without saying so: "You'll answer what he asks. All of what he asks." / telephone at noon, not a text.
// [S] THE PARCEL (plant 1 of 2): Fairfax, stakes north of the marina turn, a county record. Never explained. The Pyrex: the plate is
// Ruth Ann's. Nora 7:52 (her "ok." lent). Teddy once (a badge or a different thing).
// NEVER: April 2008 by name or detail; 1979; Kelsey; Ruth Ann beyond the Pyrex; the Whitlock statement; the parcel explained;
// Ellen saying "I have decided" (Ruth Ann's line; Ellen says "settled").
// Flags: parentsToldIupd, parcelRecord [S], pyrexHers. Stats: fatherSon +1 (17).
PART('the_board', {
  title: "Hypothetically",
  location: "Briscoe Quad · 4N-12; the house in Carmel, by telephone",
  time: 'Sun Apr 25, 2010 · 7:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "A week ago, in the kitchen in Carmel, his mother had put down a green pen and told him that a sentence of his was the first true one he had said in that room since Christmas. He had driven back to Bloomington with a foil plate on the passenger seat and that sentence in the car with him, and he had found that he did not want to go back to the other kind." },
    { t: 'p', text: "So at half past seven he sat on the edge of the bottom bunk in 4N-12, with Isaiah at the SRSC and the gray tie already over the chair, and dialed the house line before he could arrange anything to say into it." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Home', items: [
      { from: 'wes', text: "Calling Home…", time: 'Sun 7:30 PM' }
    ] },
    { t: 'p', text: "It rang twice. Somebody picked it up on the run and dropped it and picked it up again." },
    { t: 'p', text: "“Kincaid residence. It’s not Sunday-call time. Sunday-call time is after the Colts, and there’s no Colts, so it’s *whenever,* but it’s not now.”" },
    { t: 'p', text: "“Hey, bud.”" },
    { t: 'p', text: "“Oh. Hey.” A pause while Teddy adjusted the record. “You’re early. Is it something?”" },
    { t: 'choice', id: 's4e11m3_who', style: 'dialogue', options: [
      { tag: 'Dad', text: "“Is Dad there.”",
        fx: { log: "Sun Apr 25. Called the house about the police interview. Asked Teddy for Dad." },
        blocks: [
          { t: 'p', text: "“Is Dad there.”" },
          { t: 'p', text: "Teddy did not put his hand over the receiver. He never had. “*DAD.* It’s Wes and it’s *something.*”" },
          { t: 'p', text: "There was the sound of the kitchen: a chair, the refrigerator, the radio on the windowsill turned down. Then his father, on the cordless, unhurried." },
          { t: 'p', text: "“Hm. Go ahead.”" },
          { t: 'p', text: "He was halfway into the second sentence when there was a click on the line, small and definite, and a third presence on it. Somebody had lifted the old wall phone by the pantry, in the same kitchen, six feet from the cordless." },
          { t: 'p', text: "“This is Ellen Kincaid,” said his mother, who had been at the sink the whole time. “Go on. Don’t start over. Your father can fill me in on the part I missed, and he won’t.”" }
        ] },
      { tag: 'Both', text: "“Put me on speaker. Both of you.”",
        fx: { log: "Sun Apr 25. Called the house about the police interview. Asked to be put on speaker with both of them." },
        blocks: [
          { t: 'p', text: "“Put me on speaker, bud. I need Mom and Dad. Both of them.”" },
          { t: 'p', text: "There was a short silence in which a sixth-grader understood that something was a something." },
          { t: 'p', text: "“Okay,” Teddy said, in a smaller voice, and then, at the top of it: “*MOM. DAD. SPEAKER.*” There was the clatter of the cordless going down on the counter, and the kitchen came up around it all at once, the radio and the dishwasher and the hum of the overhead light." },
          { t: 'p', text: "“We’re here,” said his father." },
          { t: 'p', text: "“Theodore, go upstairs,” said his mother. “No, now. Go see if your sister is alive.” Then, closer to the phone: “This is Ellen Kincaid. Go on.”" }
        ] }
    ] },
    { t: 'p', text: "He told them. A detective from the campus police had left a card at the desk two weeks ago. He was looking again at some things from the fall. Tomorrow at ten, at the station on Seventeenth Street. The stairs at Zeta Chi, in November. They had both heard about the stairs in November. That was the only reason it took four sentences and not forty." },
    { t: 'p', text: "His father took it the way he took a history at a bedside: in silence, with the questions coming afterward, in a fixed order, as if from a printed form." },
    { t: 'p', text: "“When did he call you.”" },
    { t: 'p', text: "“I called him. The Thursday before last.”" },
    { t: 'p', text: "“Who asked for it. Him, or somebody over him.”" },
    { t: 'p', text: "“He didn’t say. He said he was taking another look. October, and a little after.”" },
    { t: 'p', text: "“Did he say whether you were the subject or a witness.”" },
    { t: 'p', text: "“He said I wasn’t in any trouble that he knew of.”" },
    { t: 'p', text: "“Hm.” A pause. “That’s a sentence with a door in it.”" },
    { t: 'p', text: "Wes waited. He could hear the dishwasher change cycles." },
    { t: 'p', text: "“Do you want Feeney there.”" },
    { t: 'p', text: "Bill Feeney was a careful man. He would sit at the table in a good suit and say *my client* and nothing would go wrong." },
    { t: 'p', text: "“No, sir,” he said. “I want to say it myself.”" },
    { t: 'p', text: "There was a silence in which his father did not say that he understood that. He did not have to. It was the silence he left after *I was stopped,* at a window in November, before he said it was an honest verb." },
    { t: 'p', text: "“Then say it the way you told it to me at the window,” Jim said. “In order. Don’t decorate it. And Wes. If he asks you a question you don’t know the answer to, the answer is that you don’t know. It’s the only answer nobody can take apart.”" },
    { t: 'p', text: "“Yes, sir.”" },
    { t: 'p', text: "Then his mother." },
    { t: 'p', text: "Two springs ago she had sat at that same kitchen table with a form, and made a decision about it, and told him the rule she had made: when a form asks, the answer is no. She had kept to that rule for two years in the face of a great deal of paper. She did not mention it now. She did not have to do that either." },
    { t: 'p', text: "“You’ll answer what he asks,” Ellen said. “All of what he asks.”" },
    { t: 'p', text: "A breath, through the receiver. He heard her decide not to say anything else about it, ever." },
    { t: 'p', text: "“And you will telephone this house at noon. Not a text. I teach until eleven-fifty. I will be in the English office with my coat on, and if that telephone has not rung by five past, I am getting in the van.”" },
    { t: 'p', text: "“Noon,” he said." },
    { t: 'p', text: "“Is a detective a badge,” said Teddy, from the bottom of the stairs, where he had plainly been the whole time, “or is it a different thing?”" },
    { t: 'p', text: "“*Theodore.*”" },
    { t: 'p', text: "Feet, going up. His father let the house settle." },
    { t: 'set', fx: { flag: { parentsToldIupd: true }, stat: { fatherSon: 1 } } },
    { t: 'p', text: "“While I have you,” Jim said. It came out as an afterthought, and it was not one; he had plainly been holding it since before the phone rang. “Your uncle’s road. The one down to the water. Fairfax.”" },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "“If you’re out that way, tell me whether anybody’s put survey stakes in, north of the marina turn. Stakes with tape on them. Orange, pink, whatever the county uses this year. Don’t ask anyone. Just look.”" },
    { t: 'p', text: "“Why?”" },
    { t: 'p', text: "“I sent to the county for a record. It’s a slow county.” A pause. “Hm.”" },
    { t: 'set', fx: { flag: { parcelRecord: true } } },
    { t: 'p', text: "That was all. Wes took it for something about Denny, a lease or a property line, the kind of thing brothers did not say to each other directly and so said through a third party. He said he would look." },
    { t: 'p', text: "“One more thing,” said his mother. “Tell Ruth Ann the pie plate is hers. It’s settled. She will write to decline, and I will not read it, and the remark stands.”" },
    { t: 'set', fx: { flag: { pyrexHers: true } } },
    { t: 'p', text: "“I’ll tell her.”" },
    { t: 'p', text: "He did not tell his mother anything else about Ruth Ann. She did not ask. He could hear her not asking, the way you can hear somebody standing very still in the next room, and she let it stand. She had taught for twenty-four years. She knew when a page had not been written yet." },
    { t: 'p', text: "“Be good,” she said, and hung up the wall phone. His father said “Hm,” once, to nobody in particular, and the cordless went dead." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
      { from: 'nora', text: "mom is doing the dish towel thing. thirds. then thirds again. what did you do", time: 'Sun 7:52 PM' },
      { from: 'wes', text: "something in november. telling the police about it tomorrow. it's ok", time: 'Sun 7:53 PM' },
      { from: 'nora', text: "ok.", time: 'Sun 7:53 PM' },
      { from: 'nora', text: "that's MY ok. you can borrow it", time: 'Sun 7:54 PM' }
    ] },
    { t: 'p', text: "He sat with the phone in his hand. He had told a kitchen in Carmel the truth before anybody in it had to drag it out of him, and nothing had fallen off a shelf. He looked at the gray tie on the chair. It had been his father’s, and his father had never once in his life, as far as Wes knew, decorated anything." }
  ],
  next: 'noted'
});
