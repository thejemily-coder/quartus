// S6E07 let_them — "Let Them" — Group D. sc 11, target ~1,500. Heat 0. Not tier-1.
// Wed Oct 13, 2010, 6:00 AM – 5:30 PM. CUTAWAY: IMMY (Fourth Street, her desk; exterior); Phi Lambda Nu, the kitchen; Kelley (A201); his room.
// REV-4 / DECISIONS S6E07-13 SUPERSEDE S6E07-3: Tuesday was a real night (news_or_theater). The house's assumption is RIGHT this time.
//   The attaboys stay general and exaggerated; nobody knows a count; the house is still wrong about Sat Oct 2 (Piper slept: Sully alone has the truth).
// Speakers (Wednesday set; none reused Thursday): Dell (the whiteboard, a score), Gabe ("Thirty?"), Teo (the grocery line), Keegan/Owen, Nate/Lincoln (declines to count).
//   Sully silent. Tanner and Juice are ZETAS (ledger S6E06): not at the Lambda Nu breakfast table.
// "Speedway" is house usage via Sully (S6E06 under_caution: "Speedway. You played the Hold Steady twice in one hour."), so Gabe may use it.
// Teo's line is the grocery budget (kitchen steward/treasury), clear of his Sep 30 "We just set a place for it." (spent).
// Hannah m12: REV-4 makes Tuesday a partner night, so the habit text is SENT either way (the habit is "after every partner"; not_thinking: "he did not skip it,
//   whoever it had been"). The choice is HOW (in order | short). "Countersigned." is her report word; "noted." is left to not_thinking's Thursday reply.
//   Hannah's name for Immy is "the river"/"river girl" (S5E04-05).
// A201: no unsigned form (the additional major was FILED Feb 22, 2010; ledger C17). The undisclosed thing is what the History is FOR.
// Piper's Wednesday show runs ten to one (ledger S6E02; not_thinking).
// c11 s6e07c11_house (grin | true | nothing) -> s6LetThem; m12 s6e07m12_hannah (order | short) -> s6HannahImmy.
// Effects: s6ImmyCutaway true; wes.rep +1 (< 30); wes.cover +1 (< 30) on grin only; hannah.bond +1 (< 35).
// NEVER: a true count; "friends"; Reid; Immy's interior; September's line read; Sully telling; Lincoln counting; a clock time for any miner.
PART('let_them', {
  title: "Let Them",
  location: "Fourth Street; Phi Lambda Nu, the kitchen; Kelley",
  time: 'Wed Oct 13, 2010 · 6:00 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "CUTAWAY · 6:00 AM · Fourth Street, the upstairs apartment" },
    { t: 'p', text: "The lamp on the desk was the only light in the frame house on Fourth. Immy Daugherty sat under it in the gray cardigan with her shoes still on. She had not been to bed. She did not look as though she held that against anybody. A mug of tea had gone cold at her elbow with the bag still in it. Outside the window Fourth Street was still dark, and the one streetlight had a moth at it that had outlasted September." },
    { t: 'p', text: "She drew the map toward her. It was the photocopy in its four taped pieces, face down, and near the top of the blank side there was one line in her small pencil hand from September. She did not reread it. She wrote under it, smaller." },
    { t: 'p', text: "***good mood confirmed.***" },
    { t: 'p', text: "She underlined it once. Under that she wrote ***cause: external. cf. lacuna***, and sat back, and looked at it for some time, and then leaned in and gave it its period." },
    { t: 'p', text: "Then she wrote ***also:*** and stopped with the pencil on the paper. She turned the pencil over and rubbed the word out with the eraser, carefully, and blew the crumbs off the edge of the desk. In its place she wrote ***argument: won (both).***" },
    { t: 'p', text: "She squared the map to the corner of the desk, face down, as she had left it in September. She hummed four bars of a record that had been out for exactly one day. Then she put the pencil back through the knot of her hair and pulled the seminar reading across in front of her. The seminar was at nine." },
    { t: 'set', fx: { flag: { s6ImmyCutaway: true } } },
    { t: 'card', kind: 'time', text: "8:10 AM · Phi Lambda Nu, the kitchen" },
    { t: 'p', text: "He had slept four hours and most of it had counted. The kitchen smelled of eggs and the industrial coffee Teo bought by the drum. On the eight hooks over the sink the LINCOLN mug hung fourth from the left, where Naveen had photographed it in 1977. The table had been waiting for him. He could tell by how it went quiet." },
    { t: 'p', text: "“Professor left at three-oh-five,” Dell said. “I put it on the board.”" },
    { t: 'p', text: "The whiteboard by the refrigerator was Teo’s, for the grocery order. Under ***EGGS (2 FLATS)*** and ***PAPER TOWELS (AGAIN)***, in Dell’s square scorekeeper capitals, it now said ***PROF. 3:05 AM***, and beside that, circled, a ***9***. Dell had given the national anthem a seven. Wes looked at the nine a while." },
    { t: 'p', text: "“Why not a ten?”" },
    { t: 'p', text: "“She said you lost,” Dell said. “I took a point off for the loss.”" },
    { t: 'p', text: "Gabe Ostrowski had his spoon up like a man about to make a distinction. “Speedway on a Saturday. The Professor on a Tuesday. That’s not a social life, that’s a rotation. What does that make, on the year? Thirty?”" },
    { t: 'p', text: "“On the *year*,” somebody at the far end said, appalled, and somebody else said, “Thirty’s since August,” and the table liked that better and kept it." },
    { t: 'p', text: "Teo did not look up from the eggs he was serving. “I put a line in the grocery order,” he said. “*Guests, Kincaid.* It’s the fastest-growing line in the budget. I had to take it out of paper towels.”" },
    { t: 'p', text: "“Paper towels are a public good,” Gabe said. “You can’t fund a private good out of a public good. That’s the whole problem with this country.”" },
    { t: 'p', text: "“Then he can buy his own eggs,” Teo said, and put two more on Wes’s plate anyway, the way a man tips a waiter he likes." },
    { t: 'p', text: "A senior whom Wes knew mostly from the back of his head at chapter clapped him on the shoulder on the way to the sink, the way Reid did, as though Wes had won something on behalf of everybody present. “Proud of you, man,” he said. “Somebody in this house has to have a life. I’ve got a lab report.” He rinsed his bowl with great dignity and left." },
    { t: 'p', text: "At the end of the bench, in their Wednesday clothes, the pledges were eating as fast as pledges ate. Keegan Wendt leaned toward Owen and said, low, “Is it always like this?”" },
    { t: 'p', text: "“I’ve been here two weeks,” Owen said." },
    { t: 'p', text: "Nate Brueggemann leaned the other way. “Lincoln. You’d know. What’s the number?”" },
    { t: 'p', text: "Lincoln Zhou set down his fork and lined it up with the knife. “I have been asked for a figure,” he said. “I don’t keep that statistic. It isn’t a number. It is a rumor with a denominator.” He picked the fork back up. “I am minuting that I declined. I keep the minutes.”" },
    { t: 'p', text: "Sully said nothing. He was at the corner of the table with his knee out straight and both hands around his coffee, and he looked at Wes over the rim of it, once, and then looked at the window. Ten days ago Sully had stood in the front hall in his bathrobe at ten past eight on a Sunday and heard a girl in a red jacket tell him she had slept. He was the one man in the kitchen who knew the arithmetic was off. He did not spend it. He drank his coffee." },
    { t: 'choice', id: 's6e07c11_house', style: 'dialogue', prompt: "The table has decided what Tuesday was. This time the table is right. It has also decided on a number, and the number is not.", options: [
      { tag: 'Cover', text: "Give them the grin.",
        fx: { flag: { s6LetThem: 'grin' }, log: "Wed Oct 13. The house had decided about the Professor's Tuesday, and had a number for my year. I gave them the grin." },
        blocks: [
          { t: 'if', cond: "(s['wes.cover'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'wes.cover': 1 } } } ] },
          { t: 'p', text: "He gave the table the grin. It went on easily. It had been going on more easily all fall, and that was the trouble with it: it fit." },
          { t: 'p', text: "The table took it the way a crowd takes a curtain call. Dell got up, and uncapped the marker, and drew a small plus sign after the nine." }
        ] },
      { tag: 'Truth', text: "“We watched the mine.”",
        fx: { flag: { s6LetThem: 'true' }, log: "Wed Oct 13. The house had decided about the Professor's Tuesday, and had a number for my year. I told them we watched the mine. Nobody believed it was the whole of it." },
        blocks: [
          { t: 'p', text: "“We watched the mine,” Wes said." },
          { t: 'p', text: "“Is *that* what we’re calling it,” said Dell." },
          { t: 'p', text: "The table howled. Gabe put his head down on his arms. It was true, as far as it went, and everybody at the table knew exactly how far it went. He had said a true thing and it had bought him precisely what the grin would have." }
        ] },
      { tag: 'Silent', text: "Eat your eggs.",
        fx: { flag: { s6LetThem: 'nothing' }, log: "Wed Oct 13. The house had decided about the Professor's Tuesday, and had a number for my year. I ate my eggs and said nothing." },
        blocks: [
          { t: 'p', text: "He ate his eggs. He salted them first, and ate them, and did not look up." },
          { t: 'p', text: "The table took the silence for confirmation, as tables do. Somebody said, “Look at him. *Modest,*” and that went around twice." }
        ] }
    ] },
    { t: 'if', cond: "(s['wes.rep'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'wes.rep': 1 } } } ] },
    { t: 'p', text: "They had Tuesday right. That was the strange part. They had the Saturday before it wrong, and nobody would ever correct it, and the number they had hung on him was wrong by a distance he did not bother to measure. Tuesday they had right in every particular they could see from the TV room, and it was nothing like what they thought. On Saturday, in a car, he had said what the others were for, and that it had stopped working. Tuesday had not been one of those. Tuesday had been a woman who beat him in front of his whole house and then decided the rest of it herself. By tonight it would be a number on the row, in the same column as everything else. He let them. He sat at the table and watched the story go on working without him." },
    { t: 'card', kind: 'time', text: "8:40 AM · the front steps" },
    { t: 'p', text: "There was one person who got a sentence from him the morning after, plainly put. This morning the sentence had something in it." },
    { t: 'choice', id: 's6e07m12_hannah', style: 'phone', app: 'sms', thread: 'hannah', time: 'Wed 8:40 AM', prompt: "Hannah gets a sentence the morning after. Last night was the river.", options: [
      { tag: 'In order', text: "*the river. last night, my room. she came by to argue, won, and stayed till 3. the house watched her leave.*", sms: "the river. last night, my room. she came by to argue, won, and stayed till 3. the house watched her leave.",
        fx: { flag: { s6HannahImmy: 'order' }, log: "Wed Oct 13. I sent Hannah the report in order: the river, last night, my room, till three." },
        blocks: [
          { t: 'if', cond: "(s['hannah.bond'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'hannah.bond': 1 } } } ] },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "countersigned.", time: 'Wed 8:43 AM' },
            { from: 'hannah', text: "ur in a good mood. i can tell by the punctuation.", time: 'Wed 8:43 AM' },
            { from: 'hannah', text: "and it isnt from her. it was there before she showed up. dont answer.", time: 'Wed 8:44 AM' }
          ] },
          { t: 'p', text: "He did not answer. He read the last one twice, on the front steps, with the row going by to class. She had done it from a text message, at a quarter to nine." }
        ] },
      { tag: 'Short', text: "*the river. last night. here.*", sms: "the river. last night. here.",
        fx: { flag: { s6HannahImmy: 'short' }, log: "Wed Oct 13. I sent Hannah the short report: the river, last night, here." },
        blocks: [
          { t: 'if', cond: "(s['hannah.bond'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'hannah.bond': 1 } } } ] },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "countersigned.", time: 'Wed 8:42 AM' },
            { from: 'hannah', text: "short. ur in a good mood. u only do short when ur in a good mood.", time: 'Wed 8:42 AM' },
            { from: 'hannah', text: "carmel. who put it there. dont answer.", time: 'Wed 8:43 AM' }
          ] },
          { t: 'p', text: "He did not answer. He had sent her six words and she had read the seventh, the one he had not typed. She had been doing it since they were sixteen." }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "11:15 AM · Kelley, A201" },
    { t: 'p', text: "In A201 he was tired, and it was fine. The professor did deferred revenue for fifty minutes: money that had come in and could not yet be called earned, carried on the books as a liability until the work was done. He took it down. In eleven days he had told two people what the History was for, one in his own room and one in a car on a state road, and nobody at home had it yet. He wrote ***deferred*** in the margin, and looked at it, and left it there." },
    { t: 'card', kind: 'time', text: "5:30 PM · the third-floor front" },
    { t: 'p', text: "Downstairs the rescue was on every set in the house again, and every so often the house cheered, as if each man coming up were the first one. Up here it was quiet. The bed had been made, by him, at four in the morning, which he had never done in his life at that hour, and the desk chair was still turned around to face it, where a bare foot had hooked it around. He left it there. He lay down on top of the covers with the A201 text open on his chest and did not read a word of it. He thought about a floor sixty miles south, under a dome, for no reason at all, and then for a very good one, and let himself, since nobody was watching. Piper’s show was at ten. There had been nothing from her all day. He did not ask. Rule one was no questions, and today he found he liked keeping it." }
  ],
  next: 'not_thinking'
});
