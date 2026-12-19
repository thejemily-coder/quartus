// S6E13 kelsey_five — "Noted" — CUTAWAY (Kelsey #5; sc 11; Group D; target ~700). DECISIONS S6E13-11; REV-4 (B4): in person, on the steps.
// WED Nov 10, 2010, 4:25 – 4:40 PM. The front steps of the WIUX station house. EXTERIOR ONLY: no interior for either woman. Wes absent, never told.
// Kelsey (A-D-Tau; second-grade placement, Mrs. Dowd's room; thanks doors; blue Razr) comes not to dig but to say she knows what it is like.
//   Hurt-and-precise; never a scold or a fool; above the row. She knows (from Dani, E10) that he told Piper something up front; she does not know what.
// Piper is civil and gives her NOTHING: no reason, no hint, no confirming look, no name, no house. "Him" only. s6PiperKnows is never spent.
// Fixed: s6KelseyFive, s6KelseyPiper. No song titles. The building's address is unverified: "the station house" only.
PART('kelsey_five', {
  title: "Noted",
  location: "WIUX · the front steps of the station house",
  time: 'Wed Nov 10, 2010 · 4:25 PM',
  pov: 'kelsey',
  heat: 0,
  blocks: [
    { t: 'p', text: "The radio station was a house. It had a porch and six concrete steps and an iron rail painted black, and somebody had zip-tied a hand-lettered sign to the rail about the door sticking. Kelsey Arnett sat on the third step with her coat buttoned to the neck and a lanyard still around it, *ARNETT · STUDENT TEACHER*, over a tote bag of second-grade spelling tests." },
    { t: 'p', text: "She had been there eleven minutes. A boy with headphones had held the door for her, and she had said, “Thank you,” to him and to the door, and had not gone in." },
    { t: 'p', text: "In her coat pocket, folded in half, was a crown made out of yellow construction paper with points cut along the top and *MS ARNET* across the band in purple marker, one T. A girl named Marisa had made it at indoor recess." },
    { t: 'p', text: "At lunch, at the long table at A-D-Tau, Ashlyn Pace had said that somebody should just ask the radio girl, and then she had looked down the table at Kelsey and kept looking. Kelsey had said that she was not going to ask anybody anything. Then she had finished her salad and gotten her coat." },
    { t: 'p', text: "The door stuck, as advertised, and came open with a shove from the inside." },
    { t: 'p', text: "Piper Stroud came out backward with a milk crate of records against her hip and the red jacket on, and her hair under a knit cap. She got the crate turned around and saw who was on the steps, and stopped." },
    { t: 'p', text: "She knew who it was. Everybody on the row knew who it was." },
    { t: 'p', text: "Kelsey stood up. She did it carefully, with the tote bag, so as not to drop the tests." },
    { t: 'p', text: "“I’m Kelsey,” she said. “You know that. I’m not here to find anything out. I’d like it noted that I mean it.”" },
    { t: 'p', text: "Piper looked at her for a second over the crate." },
    { t: 'p', text: "“Noted,” she said." },
    { t: 'p', text: "“My house is saying things. About you and him.” Kelsey kept her hands on the strap of the tote. “I’m not saying them. I haven’t said one of them. I wanted you to hear that from a person, and not a hashtag.”" },
    { t: 'p', text: "Piper did not say anything to that. She waited." },
    { t: 'p', text: "“And I wanted to ask if you’re okay,” Kelsey said. “That’s the whole errand.”" },
    { t: 'p', text: "Piper set the crate on the iron rail and kept one hand on it." },
    { t: 'p', text: "“I’m mad,” she said. “And I’m fine. In that order. That’s normal for four days.”" },
    { t: 'p', text: "“It is,” Kelsey said. “I did it twice.”" },
    { t: 'p', text: "Piper laughed. It was short, and it came out of her before she had decided to let it, and she looked faintly surprised at it afterward. “Yeah,” she said. “I heard that too.”" },
    { t: 'p', text: "When Kelsey spoke again it was slower, and more exact, as if she had written it out first." },
    { t: 'p', text: "“He told you something up front,” she said. “Before anything. I heard that. I’m not asking what it was. Nobody told me anything up front. I just think it’s better that somebody got told.”" },
    { t: 'p', text: "Piper looked at her for a long time. Her face did not do anything. It was a pleasant face and it stayed pleasant and it stayed shut, the way a good door stays shut, without any slamming." },
    { t: 'p', text: "“What I posted is the call, Kelsey,” she said. “I called it clean. I’m not calling it again.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“Not to you, not to them, not on the air.” Her voice was not unkind. It was only finished." },
    { t: 'p', text: "“Thank you for not asking,” Piper said." },
    { t: 'set', fx: { flag: { s6KelseyPiper: true } } },
    { t: 'p', text: "Kelsey nodded. The crate had started to slide on the rail, the way a crate does on painted iron, and she reached out and lifted it off without being asked and held it out, because that was what her hands did when something was about to fall." },
    { t: 'p', text: "Piper took it back against her hip. “Thanks.”" },
    { t: 'p', text: "“Good show tonight.”" },
    { t: 'p', text: "“Listen if you want,” Piper said. “I count.”" },
    { t: 'p', text: "Kelsey went down the three steps to the sidewalk. Behind her the door stuck and then gave, and shut." },
    { t: 'p', text: "At the corner she took out the blue Razr. There was a text from Ashlyn, sent four minutes after she had left the lunch table, and nothing since." },
    { t: 'phone', app: 'sms', owner: 'kelsey', thread: 'Ashlyn', items: [
      { from: 'ashlyn', text: "well??", time: 'Wed 12:51 PM' },
      { from: 'kelsey', text: "i asked how she was. she's fine. that's all i asked.", time: 'Wed 4:39 PM' }
    ] },
    { t: 'p', text: "She sent it, and closed the phone, and put it away. Then she took the paper crown out of her pocket and unfolded it and put it on, and walked home in it with her tote bag of spelling tests. It was not a joke. A seven-year-old had made it for her, and it fit." },
    { t: 'set', fx: { flag: { s6KelseyFive: true } } }
  ],
  next: 'table_for_two'
});
