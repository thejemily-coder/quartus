// S6E03 debits — "Debits on the Left" — TIER-1. Group B. sc 16, target 1,300. heat 2.
// Thu Sep 16, 2010, 7:00 – 9:20 PM. A Kelley classroom (the A201 review session before Friday's first quiz); then Tenth Street.
// MEERA IYER (APPROVED profile): 18 (b. Dec 3, 1991; nineteen in December; said on the page), a freshman from Columbus, Indiana; in his lecture and his
//    Friday 9:05 section. HOW a freshman is in A201 stays OFF the page (unverified for 2010); "direct admit" is never said.
//    FIXED, each once: "Debits on the left. That's not a rule, it's a personality." / "I don't do maybe. I do yes, no, and after the quiz." /
//    "I'm going to ask you something, and you can say no." / "That's the whole offer. It doesn't have a second page."
// m10 s6e03m10_taccount (thanks | argue) -> s6e3TAccount. She was right on both.
// KENDRA (thread touch): the hallway at the break, the far end, with two women in lanyards; a quarter inch of chin; she does not come over. Meera is still in
//    the classroom (never the same frame). "You stayed. Huh." is NOT repeated. Sets s6KendraHall.
// She is sober, exact and unbothered; it is her plan, with terms: McNutt, roommate on the overnight desk Thursdays, an alarm for one. He says yes. Sets s6Meera.
// NOT cover: no Zeta in the hall; nobody on Jordan hears; Caroline never learns.
PART('debits', {
  title: "Debits on the Left",
  location: "Bloomington · the Kelley School, a second-floor classroom; Tenth Street",
  time: 'Thu Sep 16, 2010 · 7:00 PM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "The first quiz in A201 was Friday morning, in section. So on Thursday night at seven there was a review, in a classroom on the second floor of the business school. A graduate assistant with a laser pointer ran it. Forty people had come. Most of them had come to be told that it would be all right." },
    { t: 'p', text: "Wes sat at the end of a row with the workbook he had paid too much for. He did not need telling. He was good at this. He had said once that he was good at it the way he was good at holding his breath, and three weeks of class had not changed that. But he had been up until half past twelve on Wednesday, in a grass lot by the stadium. He had not slept much after it. He had been tired all day and had not been able to settle." },
    { t: 'p', text: "The red dot went across a company that sold bicycles. It had bought a year of insurance in advance. Wes drew the T-account, put the cash on the wrong side of it, and looked at it for a while. He knew that something was the matter with it, and was too tired to find what." },
    { t: 'p', text: "A finger came in from his left. It rested on the corner of his page and turned the page a quarter turn, toward its owner. A mechanical pencil crossed out one figure and wrote it again, small and square, on the other side of the line. Then the finger turned the page back to him." },
    { t: 'p', text: "“Debits on the left,” the girl beside him said, not loudly, with her eyes on the screen. “That’s not a rule, it’s a personality.”" },
    { t: 'p', text: "He looked at her. He had the impression that he ought to know her, and after a moment he knew why. She sat three rows in front of him in the lecture hall on Mondays and Wednesdays, and in the third row of the basement room on Fridays. She had done it for three weeks. He knew the back of her head. She had a long black braid, very straight, and a gray cardigan. When the instructor asked the room a question she put her hand up exactly as high as her shoulder, and she was always right. He had never once looked at her face. It was a narrow, composed, intelligent face with dark eyes, and it was not waiting to see how he would take being corrected." },
    { t: 'choice', id: 's6e03m10_taccount', style: 'dialogue', prompt: "She has fixed his T-account in pencil and turned the page back.", options: [
      { tag: 'Thanks', text: "“Thanks.”",
        fx: { flag: { s6e3TAccount: 'thanks' }, log: "Thu Sep 16, the A201 review. The girl next to me fixed my T-account without asking. I thanked her." },
        blocks: [
          { t: 'p', text: "“Thanks,” he said." },
          { t: 'p', text: "“You’d have found it. You were looking right at it.” She wrote something on her own page. “You just didn’t want to.”" }
        ] },
      { tag: 'Push back', text: "“I had it. It’s an asset. It goes up.”",
        fx: { flag: { s6e3TAccount: 'argue' }, log: "Thu Sep 16, the A201 review. The girl next to me fixed my T-account without asking. I argued. I was wrong." },
        blocks: [
          { t: 'p', text: "“I had it,” he said. “It’s an asset. It goes up.”" },
          { t: 'p', text: "“The prepaid goes up. That’s your debit. The cash went *out.* You credited the wrong asset.” She did not turn her head. She did not sound pleased about it or sorry. “You had the right idea on the wrong side. It’s the most common error on the first quiz. She told us that in week one. You were there. You were behind me.”" },
          { t: 'p', text: "He looked at the page. She was right. He had not been right at all." }
        ] }
    ] },
    { t: 'p', text: "Her name was Meera Iyer. He got it from the top of her page, where she had printed it, with the date. She was a freshman. He got that from her as well, a problem later, when he said he hadn’t seen many freshmen in the class, and she said, “You haven’t seen me, and I’m in front of you,” and left it there. She was from Columbus. Not Ohio. The Indiana one, an hour east, the one with the architecture. Both her parents were engineers at the engine company there. She said it as she might have given him two entries that explained a balance." },
    { t: 'p', text: "“Accounting and finance,” she said, of herself. “Both. I’m eighteen. I’ll be nineteen in December, and I’ll have this class behind me by then, which is the order I wanted them in.”" },
    { t: 'p', text: "The laser pointer went on to accruals. She took notes in two colours. She did not whisper to him, and she did not look to see whether he was looking. It was her first September away from home, and she was going about it as she would have gone about a set of books. She knew what she had and what she wanted, and what a thing would cost her. He gathered, somewhere in the second hour, that he had been looked over and entered. He had gone down as nothing that could hurt anything she cared about." },
    { t: 'p', text: "“You think she’ll put the insurance one on it?” he said. “Tomorrow.”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“Maybe not that exact—”" },
    { t: 'p', text: "“I don’t do maybe. I do yes, no, and after the quiz.” She capped the blue pen. “That one’s a yes.”" },
    { t: 'card', kind: 'time', text: "8:05 PM · the break" },
    { t: 'p', text: "The graduate assistant gave them ten minutes. Meera stayed where she was and ate six almonds out of a bag. Wes went out into the hall for the water fountain." },
    { t: 'p', text: "The hall was long and bright and smelled of carpet. At the far end of it, by the vending machines, three women stood with their coats on. They had come out of some other room and some other meeting, and all three wore lanyards. The one in the middle had dark hair cut blunt at the jaw, and a man’s white shirt with the cuffs turned back, and a planner held flat against her ribs." },
    { t: 'p', text: "Kendra Pryor saw him as he saw her. It was sixty feet. She did not wave, and she did not look away, and she did not look him over. She lifted her chin a quarter of an inch. That was all she did. It said he had been seen and put down somewhere, and it did not say what colour of ink. Then one of the others said something, and she turned her head to answer, and the three of them went on round the corner toward the stairs." },
    { t: 'p', text: "He stood at the fountain with the water running. A week ago this morning he had rinsed a coffee cup in her kitchen. He let the water run a second longer, and drank, and went back in." },
    { t: 'set', fx: { flag: { s6KendraHall: true } } },
    { t: 'card', kind: 'time', text: "9:10 PM · Tenth Street" },
    { t: 'p', text: "It was full dark when they let out. The forty went down the front steps in threes and fours, talking about deferred revenue, and scattered. Tenth Street was dry and warm. A bus went by with nobody on it. Meera Iyer came down the steps with her bag strap over her head and across her chest, and stopped on the sidewalk next to him as if they had arranged it. They had not arranged anything." },
    { t: 'p', text: "“I’m going to ask you something,” she said, “and you can say no.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "She looked up the street while she said it, toward Fee Lane, with her thumbs under the bag strap. She was not nervous. He could have told if she had been. She was a person reading from a page she had written out earlier and checked." },
    { t: 'p', text: "“I live in McNutt. It’s across the street and up. My roommate works the overnight desk on Thursdays. She leaves at nine-thirty and she’s back at seven. I’d like you to come up. I mean to bed. I’ve thought about it since the second week, and I’ve decided I’d like to, and that it should be somebody who isn’t on my floor and isn’t going to be strange about it.” She breathed. “I’ll set an alarm for one o’clock, and at one you go, because the quiz is at nine-oh-five and I’m going to outscore you on it. I haven’t been drinking and I’d rather you hadn’t. I’m not asking for anything on Friday, or after.” She turned and looked at him then, levelly. “That’s the whole offer. It doesn’t have a second page.”" },
    { t: 'p', text: "He had not had a drink that day. He stood on the sidewalk and looked at her." },
    { t: 'p', text: "All week he had been handed things without being told what they were. He had been kissed in a newsroom and a car and a parking lot by a woman who was furious with him and had her hands in his shirt. He had seen a single letter in a square in a planner that was not his to read. Now a girl with two pencils had told him what a thing was, start to finish, with the hours on it. It was the first time since Saturday that anybody had." },
    { t: 'p', text: "“Yes,” he said." },
    { t: 'p', text: "“Good.” She nodded once. She did not smile. She looked, for a moment, like someone whose columns had come out even. “It’s this way. Walk on the outside. The bicycles come down Fee on the inside and they don’t look.”" },
    { t: 'set', fx: { flag: { s6Meera: true } } }
  ],
  next: 'mcnutt'
})
