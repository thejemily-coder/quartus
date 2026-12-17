// S6E06 witness — "Hostile Witness" — Group D. sc 11, target ~1,900 incl. CUTAWAY: CAROLINE (~230; [S]; exterior; audited as tier 1; Group A reviews).
// Thu Oct 7, 2010: 9:30 AM Dani's text; 12:05 PM the Ballantine steps (the third Letter on the 3GS; he holds his note for tonight: the_lot plays it);
//   3:00 PM mock-trial practice in a borrowed Ballantine classroom; ~4:15 PM the steps, a Diet Coke; 6:10 PM CUTAWAY: CAROLINE, the IDS basement.
// m11 s6e06m11_sad (deny | concede | deflect) -> s6e6Sad. m12 s6e06m12_dry (shrug | inch) -> s6e6DaniPiper. dani.bond +1 (< 30).
// DECISIONS S6E06-6: Dani does NOT learn the warning, the Saturday, or anything of Caroline. No option tells her. She is dry about Piper.
// KNOWLEDGE: Dani MET Piper at the cooler Oct 1 and liked her ("You're a night voice."; Piper: "Oh, I like you."); texted "too nice for u" (Wes: *agreed.*).
//   So the sheet's "looked at me like a call letter she couldn't place" is replaced; Dani reuses her own "night voice" knowingly.
//   Dani's "fine" is independent (she does not know Piper used it). "weather report" is Dani's own (S6E03 text), reused knowingly. No "Briscoe" (sheet NEVER).
// The Letter: the_lot already gives the hardware man's "unveiled" line; here Wes reads it and picks a note without the page naming it.
// CUTAWAY: [S] Marisol Tran's forward; two fragments only (*Dear Mr. or Ms. Reade,* / *from that county.*); laptop closed; hands flat; Pohl calls a page. Wes absent.
// NEVER: the sender named; the email explained; Caroline's interior; Dani jealous; Wes reading the column aloud to anyone.
PART('witness', {
  title: "Hostile Witness",
  location: "Ballantine Hall; a borrowed classroom; Ernie Pyle Hall, the IDS basement",
  time: 'Thu Oct 7, 2010 · 9:30 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Dani texted at half past nine, while he was crossing Tenth Street against the light with a coffee and a K201 problem set that had beaten him at midnight and was beating him again in daylight." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
      { from: 'dani', text: "ur sad. i can hear it in ur texts. thats not a thing but it is.", time: 'Thu 9:30 AM' }
    ] },
    { t: 'p', text: "He stopped on the far curb and read it again. He had sent her four texts since Saturday, none longer than six words, and one of them had been about a parking ticket. She had read a weather system off four texts. She paid ten cents for every text she sent, and she had spent one on this." },
    { t: 'choice', id: 's6e06m11_sad', style: 'phone', app: 'sms', thread: 'Dani (5)', time: 'Thu 9:32 AM', prompt: "*ur sad. i can hear it in ur texts. thats not a thing but it is.*", options: [
      { tag: 'Deny', text: "*im not sad.*", sms: "im not sad.",
        fx: { flag: { s6e6Sad: 'deny' }, log: "Thu Oct 7. Dani texted that she could hear I was sad in my texts. I told her I wasn't." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
            { from: 'dani', text: "thats the saddest text uve ever sent me", time: 'Thu 9:33 AM' }
          ] }
        ] },
      { tag: 'Concede', text: "*it's a thing.*", sms: "it's a thing.",
        fx: { flag: { s6e6Sad: 'concede' }, log: "Thu Oct 7. Dani texted that she could hear I was sad in my texts. I told her it was a thing." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
            { from: 'dani', text: "i know its a thing. i invented it. 9:30 am", time: 'Thu 9:33 AM' }
          ] }
        ] },
      { tag: 'Deflect', text: "*objection. speculation.*", sms: "objection. speculation.",
        fx: { flag: { s6e6Sad: 'deflect' }, log: "Thu Oct 7. Dani texted that she could hear I was sad in my texts. I objected: speculation." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
            { from: 'dani', text: "overruled. witness has personal knowledge. witness dated u", time: 'Thu 9:33 AM' }
          ] }
        ] }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
      { from: 'dani', text: "3pm. practice. ballantine 3rd floor. i need a hostile witness and ur free.", time: 'Thu 9:34 AM' }
    ] },
    { t: 'p', text: "He was not free. He had a Kelley study group at three that had met twice, and he had been to both, and the second time he had been the only one who had done the reading. He looked at the text and thought about the four people who would be at the study group and about Dani, who had spent twenty cents on him before ten in the morning." },
    { t: 'p', text: "He went." },
    { t: 'card', kind: 'time', text: "12:05 PM · the steps of Ballantine Hall" },
    { t: 'p', text: "The *Weekly* put its pages up at noon. Nobody in Bloomington knew that except him and one other person." },
    { t: 'p', text: "He sat on the steps where he had sat yesterday and loaded it on the 3GS, which took its time, the way the phone took its time with anything from Chicago. The masthead came first, and then the ads for a dentist in Edgewater and a church rummage sale, and then, on what would be page eleven of a paper that lay free in doorways up and down the lakefront, *A Letter from Downstate*. By E. Reade." },
    { t: 'p', text: "He read it with his thumb, a screen at a time. The Pledge to America, twenty-one pages of it. The lumber aisle in Virginia where it had been introduced, with the men in shirtsleeves and the plywood behind them. Then a hardware store in Lawrence County, an hour south, and the man who owned it, whom she had actually telephoned. He had not known she was going to. He read what the man had told her and laughed out loud on the steps, alone, like a lunatic." },
    { t: 'p', text: "He read it a second time slowly, for the note. She would ask him for one, tonight, and only one, and she would be allowed to ignore it. He knew what he would tell her by the bottom of the second screen. He did not rehearse it, because it was not his to fix. He held it, the way you hold a coin you mean to hand somebody." },
    { t: 'p', text: "Eleven-fifteen. The lot. One note." },
    { t: 'p', text: "He put the phone away. Two girls went past him up the steps talking about a professor who had cried in lecture, and neither of them had any idea that page eleven of anything existed, and he liked that more than he could have explained." },
    { t: 'card', kind: 'time', text: "3:00 PM · Ballantine Hall, a classroom on the third floor" },
    { t: 'p', text: "The mock-trial team borrowed the room on Thursdays from a German section that met in the mornings, and nobody had wiped the board. *Ich habe* was still up in one corner. The team had pushed the desks into the shape of a courtroom, a jury box of six chairs along the windows with nobody in them, a table for each side, and a witness chair that was an ordinary chair turned to face the room, which was the only difference between a chair and a witness chair." },
    { t: 'p', text: "Dani had on a navy blazer over a Merrillville High T-shirt and a pair of jeans, which she said was regulation from the waist up. She had her binder under her arm, three inches thick, tabbed in four colors, with the case on the spine in her handwriting. It was the gas-station robbery. In competition she was on the register and she saw everything. Today their coach, a law student in a fleece vest who said *great, great* about everything, wanted every witness to take one cross from the other chair, so that they would know what it felt like to hold the knife." },
    { t: 'p', text: "Wes was the claims adjuster for the gas station’s insurance company. He had been handed a page of facts in the hallway and four minutes to read it. On direct, the team’s sophomore had walked him through the inspection, and somewhere in there, filling a silence, he had said that the register drawer had been fine when he looked at it. It was not on the page. He had made it up because it sounded like something an adjuster would say." },
    { t: 'p', text: "Dani stood up for the cross and buttoned the blazer." },
    { t: 'p', text: "She was very good. He had known she would be, and it was still something to watch. She did not raise her voice once. She asked him short questions that could only be answered yes, and stacked them like a person laying brick, and every time he tried to add a word she said, “Just yes or no, sir,” with a kindness that made the back of his neck hot. She took him through his own page of facts line by line until he had agreed to all of it. Then she stood beside the empty jury box and looked at it as if it were full." },
    { t: 'p', text: "“Mr. Kincaid. Ten minutes ago, on direct, you told this jury the drawer was fine.”" },
    { t: 'p', text: "“I believe I said—”" },
    { t: 'p', text: "“Yes or no, sir.”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“It’s not in your report.”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“You just like the word.”" },
    { t: 'p', text: "“Objection,” said the sophomore, a beat late." },
    { t: 'p', text: "“I’ll rephrase.” She did not look at the sophomore. She looked at Wes, and her face did not do anything at all. “Mr. Kincaid. You’ve told a lot of people you’re *fine*. Would you like to see your own text messages?”" },
    { t: 'p', text: "The sophomore laughed out loud, and put his hand over his mouth, and the coach said *great, great*, and laughed too. Dani did not. She stood beside the jury box with her binder closed against her chest and waited for an answer, as if the court had all afternoon. He found that he had nothing, and that she knew it, and that she was going to let him sit there in the plain wooden chair and have nothing for one more second, because it was good for him." },
    { t: 'p', text: "“Nothing further,” said Dani." },
    { t: 'card', kind: 'time', text: "4:15 PM · the side steps of Ballantine" },
    { t: 'p', text: "She bought a Diet Coke out of the machine by the stairs with quarters she counted out of the blazer pocket, and they sat on the side steps with it between them, passing it back and forth, as they had once passed things on a loading dock. The sun had gone around the building. She had taken the blazer off and folded it on her knees with the lining out." },
    { t: 'p', text: "“You did okay,” she said. “For a guy who lied on direct.”" },
    { t: 'p', text: "“I didn’t lie. I improvised.”" },
    { t: 'p', text: "“That’s what a lie says in a blazer, Carmel.” She drank and handed the can back. Then, without looking at him, in the same flat voice she used for a guest log: “How’s your radio girl. The night voice.”" },
    { t: 'choice', id: 's6e06m12_dry', style: 'dialogue', prompt: "Dani, on the steps, with the can: *How’s your radio girl.*", options: [
      { tag: 'Shrug', text: "Shrug.",
        fx: { flag: { s6e6DaniPiper: 'shrug' }, log: "Thu Oct 7, the Ballantine steps. Dani asked how my radio girl was. I shrugged." },
        blocks: [
          { t: 'p', text: "He shrugged." },
          { t: 'p', text: "“Wow,” said Dani. “Put that in the record. Witness shrugged. Let the record reflect a whole shoulder.” She took the can back. “I liked her. I told you that. I’m not gonna stop liking her ’cause you shrug at me.”" }
        ] },
      { tag: 'One true inch', text: "“She’s thinking about something. I’m letting her.”",
        fx: { flag: { s6e6DaniPiper: 'inch' }, log: "Thu Oct 7, the Ballantine steps. Dani asked how my radio girl was. I told her Piper was thinking about something and I was letting her." },
        blocks: [
          { t: 'p', text: "“She’s thinking about something,” he said. “I’m letting her.”" },
          { t: 'p', text: "Dani looked at him for a long second over the can." },
          { t: 'p', text: "“Thinking,” she said. “God. I’d have just yelled.”" },
          { t: 'p', text: "She did not ask what about. He saw her decide not to. She put it on the list she kept of what she was not asking, which she had told him once was laminated, and she drank." }
        ] }
    ] },
    { t: 'p', text: "“She clocked something on that porch,” Dani said after a while. “Friday. I seen her do it. I was facing the other way for the part that mattered. Story of my life.” She said it lightly, to the parking lot, and she let it lie there, and she did not pick it back up." },
    { t: 'p', text: "He did not pick it up either." },
    { t: 'if', cond: "(s['dani.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'dani.bond': 1 } } } ] },
    { t: 'p', text: "She finished the Diet Coke and stood the can on the step between his feet, upright, like a pawn. Then she put the blazer back on, because she had a shift at four-thirty and the desk was a federal facility." },
    { t: 'p', text: "“You want your weather report,” she said. “You’re owed one. I did one after the party.”" },
    { t: 'p', text: "“Go ahead.”" },
    { t: 'p', text: "She looked at him the way she had looked at the empty jury box, as if it were full." },
    { t: 'p', text: "“You look like a guy who got good news,” she said, “and is waiting for the bill.”" },
    { t: 'p', text: "She went down the steps with the binder under her arm and did not look back, which was how she said goodbye when she meant it kindly. He sat with the empty can until the step got cold." },
    { t: 'card', kind: 'time', text: "Thursday · 6:10 PM · Ernie Pyle Hall, the IDS basement" },
    { t: 'p', text: "The newsroom at ten past six on a Thursday was half full and getting louder. Somebody was eating chili out of a Styrofoam cup at the sports desk. The police scanner on the filing cabinet said something about Third Street and nobody turned around." },
    { t: 'p', text: "Caroline Whitlock had her own laptop open on her desk, not the paper’s terminal, with the screen tipped back away from the room. Her budget story was in a window behind it, three paragraphs, a cursor waiting in the fourth. In front of it was an email." },
    { t: 'p', text: "*Fwd: for E. Reade, re your Sept. 23 letter.* The forward was from Marisol Tran, two lines of it, above a longer message. The message was four paragraphs. It began *Dear Mr. or Ms. Reade,* and ended, above a signature, with three words: *from that county.*" },
    { t: 'p', text: "She read it once, from the top to the bottom, without scrolling back. She did not move while she did it. Her pencil stayed behind her ear." },
    { t: 'p', text: "Then she closed the laptop. She did it slowly, so that the lid made no sound, and when it was shut she laid both her hands flat on top of it, side by side, and left them there." },
    { t: 'p', text: "“Whitlock,” said Gretchen Pohl from the far end of the room, not looking up. “Budget. A-three or A-five?”" },
    { t: 'p', text: "“A-five,” said Caroline. “Fourteen inches. It will be in by eight.”" },
    { t: 'p', text: "Her voice was her ordinary voice. Pohl wrote it on the budget sheet. Caroline sat with her palms flat on the lid of the laptop for a moment more. Then she opened it again, and the budget story was there, and the cursor in the fourth paragraph, and she began to type." }
  ],
  next: 'the_lot'
});
