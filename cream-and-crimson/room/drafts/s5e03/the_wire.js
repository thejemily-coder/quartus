// S5E03 the_wire — "The Wire" — Wed Jun 2 – Fri Jun 4, 2010. The site, the truck, the back step. Group E. Cap 1,900 (no movement over 550).
// Wed 5:15 AM: SULLY *[Photo]* the forklift card + *110.* (no 120 here); Wes one line. The site: conduit tied to the mat.
// Wed noon: the Fifth Paper checked from the tailgate: nothing since the May comment; suspended, not dead. Crew radio (Beto's, on the cooler;
// E's item only: the Arkansas runoff, next Tuesday); Garland has a position; Walt has lunch.
// Wed 8:40 PM: IMMY (FOOTNOTES), her first argument call, opens mid-argument (the White River vs the Ohio; the river "at the third step" updates
// her own May line knowingly). Not bored, said first (his May line was "How will you know the difference?"; she said she'd ask; she asks).
// m3 s5e03m3_immy (argue | concede | "I'm not bored."): immy.spark +1 on argue only. s5ImmyCall.
// Thu 4:05 PM: RUTH ANN, Tracfone, "Good afternoon, Wesley." No contractions. "after work" only (no job invented). Caroline's letter: "I approve."
// What he will say first: he has not thought; "That is correct." m4 s5e03m4_ruthann (nervous | her summer | thanks). ruthann.bond +1. s5RuthAnnCall.
// Fri Jun 4 11:50 PM: #105 summarized (~150 words): four trains, the quiet car; Nora to Bloomington tomorrow; "Report the porch." calls +1 (-> 105).
// NEVER: Ruth Ann's reason; "backup"; Immy flirting in words; Whitney; Sully's girlfriend; the spill as a joke; the spill's day number.
PART('the_wire', {
  title: "The Wire",
  location: "Noblesville · the clinic site",
  time: 'Wed Jun 2, 2010 · 5:15 AM EDT',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "*[Photo]*", time: 'Wed 5:15 AM' },
      { from: 'sully', text: "110. passed the forklift test yesterday. they give you a card. look at this guy", time: 'Wed 5:15 AM' }
    ] },
    { t: 'p', text: "The card was laminated and slightly crooked in the photograph, held up against the dash of somebody’s truck in the dark. SULLIVAN, B. POWERED INDUSTRIAL TRUCK. OPERATOR. And a picture the size of a stamp, a red buzzcut and a squint, a man who had been told to look at the camera and had looked at it like it owed him money." },
    { t: 'p', text: "A year ago Sully had not been able to get himself to a nine o’clock class. Now there was a lumberyard on Western Avenue that would let him drive a machine at other people’s lumber, and had said so, in writing, with his face on it." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'wes', text: "110. congratulations, operator.", time: 'Wed 5:16 AM' }
    ] },
    { t: 'p', text: "Nothing came back. Nothing ever did. The number went out and the number came back and that was a conversation." },
    { t: 'p', text: "He lay another minute in the gray with the phone on his chest. In the kitchen below him the coffee maker his mother set the night before clicked on by itself and began to argue with the water. His boots were on the mat inside the back door, heels squared. Downstairs in nine minutes, on the road in twenty, on the slab by seven. He had a body now that knew the order of a morning without being told it, and he got up and went and did what it said." },
    { t: 'p', text: "The slab that week was the east wing, and the wire that week was the other kind. The electricians had laid gray conduit across the mat in long runs, stubbed up where the exam rooms would be, and Wes went behind them tying it down to the steel every four feet. Beto had explained it once, on Monday, with his hands: you did not tie it, the pour lifted it, and then you had a floor with a pipe floating in the middle of it like a straw in a milkshake, and somebody came with a saw, and the somebody was mad. Wes tied it. The reel sang. His knees had stopped filing complaints and started simply keeping records." },
    { t: 'p', text: "Chuy came down the run behind him at ten, checking, and found nothing to cut, and said so to Beto in Spanish loud enough to be heard on the next slab. Beto said something back that made Chuy laugh. Wes did not ask what. He had been on the crew three weeks and had learned that a thing said about you in a language you did not speak, while you were doing the work right, was the highest form of review the site offered, and that you did not spoil it by asking for a translation." },
    { t: 'card', kind: 'time', text: "Wed 12:10 PM" },
    { t: 'p', text: "At noon he sat on the tailgate with half a Chicken Wesley and opened the Fifth Paper with his thumb. *SUSPENDED THROUGH FALL 2010.* The comment from May was still under it, *so who’s watching zeta this summer,* and still had nothing under it but the little box that said *Leave a reply.* Nothing new in three weeks. A paper that was dead would have let the page go. Somebody was paying for this one to sit there. He closed it and finished the sandwich." },
    { t: 'p', text: "Beto’s radio was on the cooler, on the accordion station, and at the bottom of the hour the man came on and said that the senator from Arkansas was in a runoff next Tuesday against her own lieutenant governor, with the unions spending against her and her own side not sure it wanted her." },
    { t: 'p', text: "“She’s got both of them mad,” Garland Tuttle said, from his own tailgate. He was eating bologna off waxed paper and had his knee pads on, because taking them off and putting them back on was a lunch in itself. “The ones on her side and the ones on the other side. Anybody both sides are that mad at is doing something.” He considered it. “I couldn’t tell you what.”" },
    { t: 'p', text: "Walt ate his sandwich in four bites with the clipboard on his knee and said nothing at all about Arkansas, which on that site was also a position. The senator’s name was Lincoln. Wes thought of another Lincoln, in a sublet in Bloomington, who would already have the turnout from the primary on a card." },
    { t: 'card', kind: 'time', text: "Wed 8:40 PM" },
    { t: 'p', text: "He was on the back step when the phone lit. IMMY (FOOTNOTES). He had not seen that name on the screen since spring. He answered it, and she was already talking, as if he had been in the room for the first half and had stepped out for ice." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'IMMY (FOOTNOTES)', items: [
      { from: 'IMMY (FOOTNOTES)', text: "IMMY (FOOTNOTES) · incoming call", time: 'Wed 8:40 PM' }
    ] },
    { t: 'p', text: "“—and it isn’t one. I looked it up. The White River is a drainage proposal with a canoe livery. Hello, Kincaid. I’m not bored. I’m saying that first, so you don’t get to ask me how anybody would know the difference.”" },
    { t: 'p', text: "“Hello, Immy.”" },
    { t: 'p', text: "“The Ohio is at the third step. It was the second step when I told you about it. I’m calling to gloat, and also to establish, for the record, that a town is exactly as serious as its river, and that Madison has a river that drowned it in 1937 and Carmel has a river that a man in waders could cross while answering his phone. Carmel has *roundabouts.* That’s not a river. That’s a river that gave up and went in circles.” She took a breath. He heard a screen door and a moth against it. “Defend yourself. I have the whole evening and a porch.”" },
    { t: 'choice', id: 's5e03m3_immy', style: 'dialogue', prompt: "*“Defend yourself.”*", options: [
      { tag: 'Argue', text: "“The Ohio’s a border. A river you share with Kentucky is a custody arrangement.”",
        fx: { flag: { s5ImmyCall: 'argue' }, log: "Wed Jun 2. Immy called mid-argument about rivers. I argued back properly." },
        blocks: [
          { t: 'p', text: "“The Ohio’s a border,” he said. “Half of it’s Kentucky’s. You don’t have a river. You have a custody arrangement.”" },
          { t: 'p', text: "There was a silence on the porch in Madison, which he enjoyed more than he should have." },
          { t: 'p', text: "“Oh, that’s good,” she said. “That’s unfair and good. Those are my two favorite things, and you put them in one sentence, in *June,* with no notes.” He heard her shift on whatever she was sitting on. “Kentucky gets the weekends. I’m writing that down. I’ll be insufferable about it in a footnote and I won’t credit you.”" },
          { t: 'if', cond: "(s['immy.spark'] || 0) < 10", then: [ { t: 'set', fx: { stat: { 'immy.spark': 1 } } } ] }
        ] },
      { tag: 'Concede', text: "“Fine. Your river’s better.”",
        fx: { flag: { s5ImmyCall: 'concede' }, log: "Wed Jun 2. Immy called mid-argument about rivers. I conceded on purpose; she wouldn't take it." },
        blocks: [
          { t: 'p', text: "“Fine,” he said. “Your river’s better.”" },
          { t: 'p', text: "“No.” Flat, fast. “Absolutely not. You don’t get to concede. Conceding is how a man leaves a room without having to stand up. I refuse it. It’s returned unopened.” A pause. “Try again. Say something wrong with your whole chest.”" }
        ] },
      { tag: 'Not bored', text: "“I’m not bored, either.”",
        fx: { flag: { s5ImmyCall: 'notbored' }, log: "Wed Jun 2. Immy called mid-argument about rivers. I told her I'm not bored either." },
        blocks: [
          { t: 'p', text: "“I’m not bored, either,” he said." },
          { t: 'p', text: "“Nobody asked, Kincaid.” But she was pleased; he could hear it, the same way he had once heard her be pleased about an edition. “That’s a terrible answer. You’re very consistent.”" }
        ] }
    ] },
    { t: 'p', text: "They went on about rivers for twenty minutes. She had a position on levees and a position on the Corps of Engineers and a position on a bridge to Kentucky that she had walked across at fourteen in order to be, briefly, a foreign national. Then it was the Fourth of July, which in Madison involved a regatta and boats that went a hundred and fifty miles an hour on the river, and which in Carmel, he admitted, involved a parade with a great many lawn tractors in it." },
    { t: 'p', text: "“Lawn tractors,” she said, with deep satisfaction. “I rest my case. I don’t even need to make it. You made it for me, with a *tractor.*”" },
    { t: 'p', text: "Then she stopped in the middle of the next sentence." },
    { t: 'p', text: "“You’re not sad,” she said. “I said I’d ask. I’m asking.”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Good. That was the only question. The rest was rivers.” The screen door again. “Same time when I have another one, Kincaid. I always have another one.”" },
    { t: 'p', text: "She hung up. He sat on the step with the phone warm in his hand and found that he was smiling at the Hendersons’ maple, which had not done anything." },
    { t: 'card', kind: 'time', text: "Thu Jun 3 · 4:05 PM EDT" },
    { t: 'p', text: "Thursday the screen said her name, and he answered before the second ring, because a call from LaGrange County cost minutes and had been decided on before it was made." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Ruth Ann Yoder', items: [
      { from: 'Ruth Ann Yoder', text: "Ruth Ann Yoder · incoming call", time: 'Thu 4:05 PM' }
    ] },
    { t: 'p', text: "“Good afternoon, Wesley.”" },
    { t: 'p', text: "“Ruth Ann.”" },
    { t: 'p', text: "“I am after work, at the end of our lane, where the telephone consents to work also. I have bought minutes. I will not use all of them.” Somewhere behind her a truck went by on gravel and did not slow down. “I have had a letter from Caroline. She writes that you are coming on the tenth.”" },
    { t: 'p', text: "He was sitting in the Accord with the door open and the air conditioner going at nothing. He did not say anything for a second." },
    { t: 'p', text: "“I approve,” said Ruth Ann. “I wished you to know that from me, and not to wonder. Have you thought what you will say to her first?”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“That is correct. If you thought of it now, you would have it worn out by Thursday.”" },
    { t: 'p', text: "“She writes also that you tie steel now, for money. She did not say whether well.”" },
    { t: 'p', text: "“Two in three hold.”" },
    { t: 'p', text: "“That is better than my first injections. Arnold has forgiven me. He has very good veins and no memory.”" },
    { t: 'choice', id: 's5e03m4_ruthann', style: 'dialogue', prompt: "*“That is correct.”*", options: [
      { tag: 'Nervous', text: "“I’m nervous.”",
        fx: { flag: { s5RuthAnnCall: 'nervous' }, log: "Thu Jun 3. Ruth Ann called from LaGrange County. Caroline wrote her I'm coming on the tenth; she approves. I told her I'm nervous." },
        blocks: [
          { t: 'p', text: "“I’m nervous,” he said." },
          { t: 'p', text: "“Good. It would be strange if you were not. I would think less of the drive.”" }
        ] },
      { tag: 'Her summer', text: "“How’s your summer?”",
        fx: { flag: { s5RuthAnnCall: 'summer' }, log: "Thu Jun 3. Ruth Ann called from LaGrange County. Caroline wrote her I'm coming on the tenth; she approves. I asked after her summer." },
        blocks: [
          { t: 'p', text: "“How’s your summer?”" },
          { t: 'p', text: "“It is hot. I am reading ahead in pharmacology, which is a great many words that end the same way. The corn is knee-high, which at home is a date and not a measurement.” A pause. “Thank you for asking it. You did not have to.”" }
        ] },
      { tag: 'Thanks', text: "“Thanks. For writing to her.”",
        fx: { flag: { s5RuthAnnCall: 'thanks' }, log: "Thu Jun 3. Ruth Ann called from LaGrange County. Caroline wrote her I'm coming on the tenth; she approves. I thanked her for writing to Caroline." },
        blocks: [
          { t: 'p', text: "“Thanks,” he said. “For writing to her.”" },
          { t: 'p', text: "“You are thanking me for a thing I did for myself.” She did not sound cross; she sounded like a woman correcting a chart. “I wanted a friend who answers letters. I have one. It is not a kindness to you. You may have it anyway.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['ruthann.bond'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'ruthann.bond': 1 } } } ] },
    { t: 'p', text: "“I have used enough minutes,” she said. “Drive at the limit, Wesley, and not over it. Goodbye.”" },
    { t: 'p', text: "She hung up the way she shook hands, once and firmly. He sat a while with the door open. She was unhurt and she was his friend, and she had not said either thing, because she had decided some time ago that neither one needed saying." },
    { t: 'p', text: "*Have you thought what you will say to her first.* He had not. He tried, for about a block of the drive home, and the first thing that came was the weather, and the second was the traffic on the Ryan, and the third was nothing at all, just a person turning round in a crowd he could not picture yet, and he stopped trying. Ruth Ann was right. It would keep better unopened." },
    { t: 'card', kind: 'time', text: "Fri Jun 4 · 11:50 PM EDT" },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Fri 11:50 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "Friday she gave him the week like a bound volume. Four days of the lanyard, done, and four mornings on the six-fifty-two. She had learned that the third car from the front was the quiet one, by sitting in the second and being made to hear a man’s whole opinion of the Cubs’ bullpen, and had moved. She had been given a desk, and a lamp that did not work, and a great deal of paper to put in an order that somebody else had already decided on." },
    { t: 'p', text: "“The quiet car has rules,” she said. “Nobody wrote them. Everybody keeps them. It is the best-governed place in Illinois.”" },
    { t: 'p', text: "He told her he was taking Nora to Bloomington in the morning, for the tour." },
    { t: 'p', text: "She was quiet a second. Then: “Report the porch.”" },
    { t: 'p', text: "He said he would. She said his name, and that was the end of it." }
  ],
  next: 'sixty_five'
});
