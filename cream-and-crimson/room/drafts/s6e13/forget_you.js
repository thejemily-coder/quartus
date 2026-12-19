// S6E13 forget_you — "Forget You" — COLD OPEN, TIER-1 (sc 1; Group B; target ~600). Mon Nov 8, 2010, 3:05 – 3:16 PM. The Starbucks on Kirkwood.
// DECISIONS S6E13-1, -2 (the good-mood breakup; the contrast with Dani and Kelsey twice), S6E13-3 (his text to Hannah, EXACT).
// m1 s6e13m1_hannah (time | thanks) -> s6e13Hannah. Fixed: s6HannahOwed.
// NEVER: the pour (next scene); a lyric; the song's unedited title; Caroline's name, even in his head, at this table ("a girl").
PART('forget_you', {
  title: "Forget You",
  location: "The Starbucks on Kirkwood",
  time: 'Mon Nov 8, 2010 · 3:05 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He was ten minutes early. He had a two-top by the window and a hot coffee that he had paid for himself, and he was wearing an oxford shirt with the collar buttoned down. He had been told last night to wear a collar. Nobody in the Starbucks on Kirkwood knew that." },
    { t: 'p', text: "The store speaker was playing Cee Lo Green. It was “Forget You,” the version they could play in a coffee shop at three in the afternoon. The girl at the register was mouthing along to it while she made change." },
    { t: 'p', text: "Wes looked down. His right foot was keeping time against the table leg." },
    { t: 'p', text: "He had been dumped twenty-eight hours ago, in his own room, by a girl who had been right about all of it. He was sitting in a window with his foot going. He knew how that looked. He stopped the foot, and it stayed stopped for about a bar and a half." },
    { t: 'p', text: "The phone was face up beside the cup. There were two threads on it that mattered. The first had come in that morning from a prepaid Razr on the fifth floor of Briscoe." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
      { from: 'dani', text: "starbucks kirkwood. 315. dont be late. thats a dime.", time: 'Mon 11:02 AM' }
    ] },
    { t: 'p', text: "The second one was his. Hannah had texted him on Sunday night, and he had let it sit, because she had told him not to answer if the answer was no. He had answered it at 8:41 this morning, on the walk to his eight o’clock, and he had gotten every word right before he sent it." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'wes', text: "piper and i broke up. sunday. theres a version going around thats kinder than i deserve. id like to give you the real one to your face. whenever youre free.", time: 'Mon 8:41 AM' }
    ] },
    { t: 'p', text: "Nothing had come back all day. She would be on a floor somewhere with her phone in a locker. He turned the cup a little, and the phone lit." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "wed. off at 11. forest. bring nothing.", time: 'Mon 3:09 PM' },
      { from: 'hannah', text: "carmel.", time: 'Mon 3:09 PM' }
    ] },
    { t: 'set', fx: { flag: { s6HannahOwed: true } } },
    { t: 'choice', id: 's6e13m1_hannah', style: 'phone', app: 'sms', thread: 'hannah', time: 'Mon 3:10 PM', prompt: "*wed. off at 11. forest. bring nothing.* She has given you a day, a time, a place and an order.", options: [
      { tag: 'Confirm', text: "*wed. 1115.*", sms: "wed. 1115.",
        fx: { flag: { s6e13Hannah: 'time' }, log: "Mon Nov 8. Hannah gave me Wednesday at Forest, after her shift. I gave her a time back." },
        blocks: [
          { t: 'p', text: "He gave her a time, in her own style, because a time was what she could use. Nothing came back. From Hannah that was a signature." }
        ] },
      { tag: 'Thanks', text: "*thank you. wed.*", sms: "thank you. wed.",
        fx: { flag: { s6e13Hannah: 'thanks' }, log: "Mon Nov 8. Hannah gave me Wednesday at Forest, after her shift. I thanked her." },
        blocks: [
          { t: 'p', text: "He thanked her first and put the day second. Nothing came back. She did not answer thanks. She filed them." }
        ] }
    ] },
    { t: 'p', text: "He put the phone face down and sat with the cup in both hands." },
    { t: 'p', text: "He knew what the day after was supposed to feel like. He had three of them to go by. After Dani, in December of freshman year, he had not eaten for three days. After Kelsey the first time he had slept in his shoes. After the second he had gone up a street in his socks. He had been good at misery. He had a record in it." },
    { t: 'p', text: "This was not that. He had slept. He had eaten a breakfast, and gone back for toast. He was sorry about Piper in a way that had weight and edges, and he was going to go on being sorry. And under that, the whole time, there was the other thing. It was two sentences. A girl had said them on Saturday night, astride him, with her hands flat on his chest, and she had taken the trouble to say each one slowly so that he could not mishear it." },
    { t: 'p', text: "He had not earned it. He was not going to pretend that he did not have it." },
    { t: 'p', text: "On the speaker the song came around to its chorus again, and his foot started up, and he let it." },
    { t: 'p', text: "At 3:15 exactly the door opened and Dani came in off Kirkwood." },
    { t: 'p', text: "She had the DESK LEAD lanyard on over her jacket. She was carrying a large iced coffee, in November, in a clear cup with a gas-station lid on it. It had not come from here. She had bought it somewhere else and walked it in past a counter that sold the same thing, and she did not so much as look at the counter." },
    { t: 'p', text: "She came to the two-top and did not sit. She stood over it with the cup sweating in her hand and looked at his face. She took four full seconds over it. It was how she read a sign-in sheet, down the column, for the line that did not match." },
    { t: 'p', text: "“Huh,” Dani said." }
  ],
  next: 'second_cup'
});
