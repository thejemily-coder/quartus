// S5E07 one_count — "One Count" — TIER-1 (part a: Wes/Caroline, by phone) + standard (part b: Julie Renner). sc 10 of 26.
// (a) Tue Aug 17, 2010, ~4:40 PM CDT (5:40 PM EDT). EXTERIOR, camera only (~200 words): the Dirksen Federal Building plaza, Chicago; Caroline
//     in the back row of the press scrum, E. Reade on a borrowed lanyard, notebook and the Torch. V: day fourteen of deliberations; guilty on
//     ONE count (false statements to the FBI); hung on twenty-three; the government will retry. Then CALL #134 (not printed); calls.count +1 -> 134.
//     Wes is on a late slab with a bull float. m6 s5e07m6_verdict (count | her | joke) -> s5e7Verdict; sets s5Verdict.
//     Political banter, level: Coats / Ellsworth (a lobbyist who moved back and a sheriff); Kirk / Giannoulias tied, a bank that failed in April.
//     "You'll have it at eleven on Thursday. One note." The ritual is intact, which tells them both that Sunday held. Her "Wes": 0.
//     Wed Aug 18, one paragraph: Facebook Places turns on that night (V; iPhone app and the touch site). Teddy (12, no phone) uses Wes's.
// (b) Thu Aug 19, 12:15 PM, the crew's lunch. Julie Renner rings: "August. Before." c9 s5e07c9_julie (plan | honest | ask) -> s5JulieAugust.
//     Her last line in all three: "Ask him." He says "Yes, ma'am." ONCE. julie.trust +1 (any; guarded at 25). Owen is NOT on the page; the ask is S6's.
// PROVISIONAL E6: none in this scene.
// NEVER: Robert Blagojevich's result; a quoted verdict form; any view of Wes's on anybody's father's politics; Owen on the page; lyrics.
// Flags: s5e7Verdict, s5Verdict, s5JulieAugust.
PART('one_count', {
  title: "One Count",
  location: "Chicago · the Dirksen Federal Building plaza · then a slab north of Indianapolis",
  time: 'Tue Aug 17, 2010 · 5:40 PM EDT',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'card', kind: 'time', text: "TUESDAY, AUGUST 17 · 4:40 PM CENTRAL · DEARBORN STREET, CHICAGO" },
    { t: 'p', text: "The plaza in front of the federal building, on the fourteenth day that the jury had been out. Satellite trucks stood nose to tail along Dearborn with their masts up. Behind a steel barricade was a bank of cameras, and behind the cameras the people who had no cameras: wire men, radio, a law student, a retired couple in matching visors who had come every day since July." },
    { t: 'p', text: "Caroline Whitlock stood in the back row. She wore the gray skirt and flat shoes, and a lanyard that had been made for somebody taller. She had a reporter’s notebook open on her left palm and the new telephone shut in her right hand. Beside her a man in a delivery uniform was eating a sandwich out of its paper." },
    { t: 'p', text: "The word came out of the revolving door ahead of anyone who was paid to carry it. It came down the line by mouth, from the front to the back, and she watched it come. A woman with a microphone turned and said it to a man with a tripod. He held up one finger to the row behind him." },
    { t: 'p', text: "“One?” said somebody. “One of what?”" },
    { t: 'p', text: "“Twenty-four.”" },
    { t: 'p', text: "The man with the sandwich stopped chewing. “That’s it?” he said. He said it to nobody; there was nobody there for him to say it to." },
    { t: 'p', text: "Caroline wrote that down. She put a box round it. Then she slid the telephone open with her thumb." },
    { t: 'card', kind: 'time', text: "5:41 PM EASTERN · THE SLAB" },
    { t: 'p', text: "The second truck had come two hours late, and so at twenty to six Wes was still at the edge of a garage floor on the north side, with the long handle of the bull float in both hands and four more passes to make before the water came up. He had not heard a radio all day. He had asked for that on Monday, and the crew had given it to him without asking why, which was how the crew gave things. The phone went against his leg. He looked at Walt. Walt looked at the slab, and at the sky, and gave him one finger: a minute." },
    { t: 'p', text: "Beto had his hand on the dial of the truck radio. “Leave it off a second,” Wes said. He leaned the handle into his shoulder and got the phone out with two clean fingers." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Tue 5:41 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, flag: { s5Verdict: true } } },
    { t: 'p', text: "“Corrections.” There was a city behind her: generators, a helicopter, a man shouting a name over and over. She was speaking close and fast. “I have ninety seconds, and then I must go and be in somebody’s way. Guilty on one count. Lying to the Federal Bureau of Investigation. On the other twenty-three the jury could not agree, after fourteen days. There will be a mistrial on those, and the government says that it will try him again. That is all there is.”" },
    { t: 'choice', id: 's5e07m6_verdict', style: 'dialogue', prompt: "*She is on the plaza with the noise behind her. He has ninety seconds and a bull float.*", options: [
      { tag: 'Count', text: "“One of twenty-four.”",
        fx: { flag: { s5e7Verdict: 'count' }, log: "Tue Aug 17, the slab. She rang from the courthouse plaza with the verdict before the radio had it. I said the count back to her." },
        blocks: [
          { t: 'p', text: "“One of twenty-four,” he said." },
          { t: 'p', text: "“One of twenty-four. Thank you. I have been saying it to myself for three minutes, and I wanted to hear it in another accent.” A horn. “It is no bigger in yours. I had hoped that it might be. A man beside me asked whether that was *it,* and I could not think of a single thing to tell him.”" }
        ] },
      { tag: 'Her', text: "“Where are you standing?”",
        fx: { flag: { s5e7Verdict: 'her' }, log: "Tue Aug 17, the slab. She rang from the courthouse plaza with the verdict before the radio had it. I asked her where she was standing." },
        blocks: [
          { t: 'p', text: "“Where are you standing?” he said." },
          { t: 'p', text: "She was quiet for a part of one of her ninety seconds. “At the back. On Dearborn, between a satellite truck from a station I have never heard of and a man with a sandwich. Across the street there is a very large red thing by Mr. Calder which has seen the whole trial and is not giving interviews.” A horn. “Nobody has asked me that today. They have all asked me who I am with.”" }
        ] },
      { tag: 'Joke', text: "“Fourteen days for one count. I’ve had group projects like that.”",
        fx: { flag: { s5e7Verdict: 'joke' }, log: "Tue Aug 17, the slab. She rang from the courthouse plaza with the verdict before the radio had it. I said I'd had group projects like that jury." },
        blocks: [
          { t: 'p', text: "“Fourteen days for one count,” he said. “I’ve had group projects like that.”" },
          { t: 'p', text: "“You have had one group project that I know of. I was in it. It met under fluorescent light and returned on every count by eleven o’clock.” A horn. “You are not to slander it from a building site. Mr. Zhou would want the remark struck, and so do I.”" }
        ] }
    ] },
    { t: 'p', text: "“I am not going to editorialize,” said Caroline. “I am a reporter this afternoon. I have a lanyard.” She breathed once. “Fourteen days. I have had a better week than this jury.”" },
    { t: 'p', text: "“How’s the lanyard?”" },
    { t: 'p', text: "“It has another woman’s name on it, in marker, and it hangs to my waist. I have turned it to face my blouse. I am the only person on this plaza whose credentials are shy.” Then, lower, as if she had put her hand round the telephone: “I was the first to ring anyone. I looked. The wire men were still writing it down.”" },
    { t: 'p', text: "He heard what was folded up inside *a better week,* and so, he knew, did she. Her week had had a Friday in it. She was telling him how it weighed by Tuesday, and she was doing it across two states with a helicopter over her head. It was the only way she would ever have done it." },
    { t: 'p', text: "“We’ve got a lobbyist who moved back and a sheriff,” he said. “That’s the whole Senate race. Nobody’s been indicted. It’s embarrassing.”" },
    { t: 'p', text: "“Mr. Coats and Mr. Ellsworth. I know. I read your state’s newspapers now; I am to cover its university in thirteen days.” She had started to walk. He could hear the scrum thin out round her. “We have Mr. Kirk and Mr. Giannoulias, who are tied. One of them has a bank in the family that failed in April. The other has a record that he remembered rather better than the Navy did. The voters are being asked which they mind less.”" },
    { t: 'p', text: "“The sheriff at least arrested people.”" },
    { t: 'p', text: "“And an ex-governor has at last been convicted of something. It is a banner day for law enforcement in both our states.” She did not give him the point, and he did not give her the other one. They left it level between them, as they always did." },
    { t: 'p', text: "“Who’s it about?” he said. “Not him.”" },
    { t: 'p', text: "“It will not be the man they came for. There are four hundred people on this pavement writing him, and most of them are taller than I am.” A door closed on the noise; she had got into a lobby, or a cab. “I have somebody. I have him in a box, on the page. You will meet him on Thursday.”" },
    { t: 'p', text: "“I am writing it tonight. It runs Thursday. You’ll have it at eleven on Thursday. One note.”" },
    { t: 'p', text: "“One note.”" },
    { t: 'p', text: "“Go and attend to your floor.” The line went." },
    { t: 'p', text: "He stood at the form a second longer with the phone in his fist. *One note.* She had said it as she had said it since June, as a rule of the house. It was the same rule she had told him the reason for on Friday night, in a voice he could still feel. She had put it back on the wall where it had hung. Then the sheen was coming up at the far corner, and Walt said “Son,” not loudly. Wes put the phone away and pushed the float out." },
    { t: 'p', text: "“Now,” he said to Beto, and Beto turned the radio on, and a man in a studio told the three of them what Wes had known for four minutes." },
    { t: 'p', text: "“One count,” said Walt. He looked at the garage floor, which had taken them a day. “Fourteen days. I could’ve poured them a courthouse.”" },
    { t: 'p', text: "“Doc knew already,” Beto said. “Doc’s got a wire service.”" },
    { t: 'p', text: "Wes pulled the float back toward him, flat, and said nothing, and neither of them asked. It was the best manners he had met all summer, and it came in steel-toed boots." },
    { t: 'p', text: "Wednesday night Facebook switched on a thing called Places, which let a telephone tell everybody where its owner was standing. Teddy had no telephone. He announced at dinner that he had used Wes’s, off the charger, and that *Kincaid Kitchen* was now a business with one customer checked in at it and a second one tagged. Nora put down her fork, went to the computer in the den, and removed herself. Jim asked what the business sold. Teddy said that was proprietary. Ellen said that a business paid its own electric, and Teddy wrote that down to dispute later." },
    { t: 'card', kind: 'time', text: "THURSDAY, AUGUST 19 · 12:15 PM · LUNCH" },
    { t: 'p', text: "He was on Garland’s tailgate with half a sandwich when the phone showed him a number he had carried for ten months on two inches of paper behind his student ID. She had said *August* to him on a stair in May. She had sent it in writing on the first of July, and again on the first of August. This was the nineteenth, and Julie Renner did not let a month run out on her." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Julie Renner', items: [
      { from: 'Julie Renner', text: "Julie Renner · incoming call", time: 'Thu 12:15 PM' }
    ] },
    { t: 'p', text: "He got down and walked out past the forms to take it, to where the crew could not hear. They would have pretended not to in any case." },
    { t: 'p', text: "“It’s Julie, honey. You said before the twentieth. I don’t care to see a thing go to its last day, so I’m calling on the one before.”" },
    { t: 'p', text: "“Yes, ma’am.”" },
    { t: 'p', text: "“August. Before.” He heard a spiral notebook opened flat, and the cap come off a pen. “I’ve got the third column in front of me. I don’t want what you’re fixing to say to him. I want what you’ve done.”" },
    { t: 'choice', id: 's5e07c9_julie', style: 'dialogue', prompt: "*Julie Renner, on the nineteenth:* “August. Before.”", options: [
      { tag: 'The plan', text: "Give her the plan, with dates.",
        fx: { flag: { s5JulieAugust: 'plan' }, log: "Thu Aug 19, lunch. Julie Renner called, as she said she would. I gave her the plan for asking Owen, with the dates." },
        blocks: [
          { t: 'p', text: "“I move into the house Sunday,” he said. “The twenty-second. Classes start the thirtieth. I find him that first week, on a weekday, in daylight. Not at my house, and not at his door. I ask him one time. If it’s no, it’s no, and nobody from that porch comes round behind me to ask it again. I’ll see to that part myself.”" },
          { t: 'p', text: "The pen went, square and slow. “The twenty-second. The thirtieth. A weekday.” It stopped. “You didn’t say the steps.”" },
          { t: 'p', text: "“You told me that in the winter. Not on the steps. He’d bolt.”" },
          { t: 'p', text: "“I did. I wanted to see if you’d kept it or if you’d just kept the date.” The pen again. “People keep dates. A date’s easy.”" }
        ] },
      { tag: 'Honest', text: "“I haven’t asked him yet. I’m going to.”",
        fx: { flag: { s5JulieAugust: 'honest' }, log: "Thu Aug 19, lunch. Julie Renner called, as she said she would. I told her straight that I hadn't asked Owen yet, and that I was going to." },
        blocks: [
          { t: 'p', text: "“I haven’t asked him yet,” he said. “I’m going to. What I’ve done is one thing. He wrote me in June, about a letter the house sent with nobody on the porch in the picture. I let it sit two months. On the first of August I wrote back that the porch was still there and so was I. That’s all of it. It isn’t much.”" },
          { t: 'p', text: "The pen went, square and slow. It took her longer to write than it had taken him to say." },
          { t: 'p', text: "“No. It isn’t,” said Julie Renner. “But it’s the right size, and you didn’t round it up. I’ve heard from a good many people at that school, honey. Every one of them rounded up.”" }
        ] },
      { tag: 'Ask her', text: "“What would you do first, ma’am?”",
        fx: { flag: { s5JulieAugust: 'ask' }, log: "Thu Aug 19, lunch. Julie Renner called, as she said she would. I asked her what she would do first." },
        blocks: [
          { t: 'p', text: "“Not enough to write down,” he said. “I answered one text of his, on the first. What would you do first, ma’am?”" },
          { t: 'p', text: "The pen did not move. He had the feeling that not many people asked her that." },
          { t: 'p', text: "“First I’d find out is he eating,” she said. “Then I’d talk about something else for ten minutes. Any old thing. He’ll know why you’ve come, he’s not slow. But he likes to see that a person can wait.” Now the pen went, square and slow. “I’m putting that you asked. That goes in the column the same as doing.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['julie.trust'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'julie.trust': 1 } } } ] },
    { t: 'p', text: "“All right. That’s August.” A page turned over. “I’m not going to tell you what he’ll say. I don’t know. I’d tell you if I did, and save you the walk. He’s got his own mind, and he’s had a year to make it up in, and he hasn’t shown me the inside of it.” Behind her an engine that had been running the whole time shut off. “Ask him.”" },
    { t: 'p', text: "She was gone. It was not a hard thing to ask. He had known since February what it was: whether a boy who had been left on a landing by one house on Jordan Avenue would care to walk up the steps of the one across from it, in daylight, and be fed. Every way he had of saying it sounded like a favor, and Owen Renner did not take favors. He would have to find a way that was only a question." },
    { t: 'p', text: "He sat on the tailgate with the half sandwich. Across the lot Walt was looking at his watch and pretending that he was not counting anything." }
  ],
  next: 'the_fifth_piece'
});
