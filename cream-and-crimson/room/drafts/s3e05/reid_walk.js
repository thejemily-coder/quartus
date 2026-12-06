// S3E05 reid_walk — "Good For You". Group D (Opus). heat 0. No meter moves on any road (reid.radar holds at 7).
// e5c2_jordan: reidCongrats ('thanks' canon expectation | 'group'); the third option is displayed locked: Wes does not use Kelsey to manage Reid.
// Reid: warm, oblivious, never a fool on the page, only wrong. He crossed the street; he did not have to.
// Deviations from the sheet, for the ledger: Reid's phone is his white iPhone 3GS (SERIES_CANON / cast bible; the sheet's header says blackberry),
// and Reid calls her "Care" (ledger and cast bible: "never 'Caroline'"); the sheet's audit line asked the reverse.
// Wes volunteers nothing about Kelsey that Reid did not ask. The inch is in the book under his arm; the narration registers the book once.
// Exit: PRINT goes to ids_counter; BOOK and CALL go to seminar_feb.
PART('reid_walk', {
  title: "Good For You",
  location: "North Jordan Avenue · between Zeta Chi and Lambda Nu",
  time: 'Mon Feb 1, 2010 · 12:20 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He got as far as the bottom of the walk." },
    { t: 'p', text: "Across Jordan, Zeta’s big front door opened and Reid Halloran came out of it and down the steps of the portico two at a time, with his coat open and no hat, the way a man goes out when the cold is something that happens to other people. He was on his phone. He saw Wes, and said something into it, and put the white iPhone away in his coat mid-sentence, and came straight across the street without looking either way, because on Jordan Avenue at twenty past twelve on a Monday the cars looked for him." },
    { t: 'p', text: "He did not have to. That was the thing Wes would think about afterward. Reid had a house full of people who were glad when he came into a room, and nothing on the Lambda Nu side of the street was owed him. He crossed anyway. He came up the curb with his hand already out." },
    { t: 'p', text: "“Kincaid.” The handshake was a real one, dry and warm, the kind his father’s friends had taught him at nine. “I saw. *Arnett,* right? Volleyball?”" },
    { t: 'p', text: "“Intramural.”" },
    { t: 'p', text: "“Still counts.” He let go and stood back to look at him properly, the way you look at a guy who has had a haircut, and his eyes did go once to the left ear and come back with nothing in them but good manners. “Good for you, man. I mean it. Good for you.”" },
    { t: 'p', text: "He meant it. That was the other thing. Wes had sat across a table from people who said things they did not mean, a week ago, in a room with the lights on, and could hear the difference now the way you can hear a cracked bat. Reid Halloran had looked at a thumbnail on a Sunday night and decided what the picture was, a pledge from the broke house across the street with a nice blonde and a status to prove it, and he liked the picture. He liked it for Wes. Nobody had built it for him. He had looked at it and been glad, which was a thing Reid was good at, and his life had never once required him to look twice at anything he was glad about." },
    { t: 'p', text: "“And you liked my post. Respect. Most guys would’ve deleted it.” He was pleased with that, as if it had been a test and Wes had passed it. He put his hands in his coat and rocked once on his heels, there on the Lambda Nu curb, as if he had nowhere else to be, and Wes understood he was going to hear Reid’s week, because that was what Reid did with a guy once he had decided he was all right." },
    { t: 'p', text: "“Wednesday’s her birthday. Care’s. I’m taking her to dinner, the place on the square with the fireplace. I got the table by the fireplace.” He looked across at his own house and back. “Don’t tell her this. I had to ask her roommate what day it was. I’ve known her since we were five. I had it as the fourth. Every year I have it as the fourth, and every year somebody saves me.” He shook his head at himself, fondly, as at a dog he liked who would not learn a trick. “Her roommate’s great, by the way. Doesn’t use contractions. It’s terrifying. She said, ‘It is the third. It has always been the third.’ Like I’d hurt her personally.”" },
    { t: 'p', text: "Wes had the Morrow under his left arm, against his ribs, with the coat over it. He did not move it. He did not need to." },
    { t: 'p', text: "“That’s a good table,” he said." },
    { t: 'p', text: "“It’s a great table. I tipped the guy in December.” Reid looked at him, open-faced, a guy who had crossed a street to say a nice thing and was standing in the result, enjoying it. “So. You and the volleyball girl. Good for you. Seriously.”" },
    { t: 'choice', id: 'e5c2_jordan', style: 'dialogue', prompt: "*Reid Halloran, on the curb, glad for him.*", options: [
      { tag: 'Take it', text: "“Thanks, Reid.”",
        fx: { flag: { reidCongrats: 'thanks' }, log: "Mon Feb 1. Reid crossed the street to say it." },
        blocks: [
          { t: 'p', text: "“Thanks, Reid.”" },
          { t: 'p', text: "Reid clapped him on the shoulder, the right one, twice, the way you knock on a door you know will open. “Bring her by the house sometime.” Then he heard himself, and made a face, and was kind about it, which Wes had not expected and did not know where to put. “Not this month. You know. When all your stuff’s sorted out. It’ll sort out, man. It always does.”" },
          { t: 'p', text: "He said it like a man who had never once in his life waited for an envelope. He said it like he believed it, and it was not his fault that he did." }
        ] },
      { tag: 'Correct him', text: "“The study group’s a study group.”",
        fx: { flag: { reidCongrats: 'group' }, log: "Mon Feb 1. Reid crossed the street to say it." },
        blocks: [
          { t: 'p', text: "Something in *good for you* had asked for it, and he gave it before he could look at what he was giving. “The study group’s a study group.”" },
          { t: 'p', text: "Reid looked at him for a second, puzzled, the way you look at a guy who has answered a question from a different conversation. Then it landed, and he laughed, easily, and put a hand up." },
          { t: 'p', text: "“I know it is, pal. God. I was kidding.” He was not suspicious. He was a little embarrassed for Wes, which was worse, and he covered it the way he covered everything, by being generous. “She says you’re the only one who does the reading. That’s a direct quote. She says it like it’s a medical condition.”" },
          { t: 'p', text: "Wes said nothing. He had taken a thing that was not being offered and handed it back, and Reid had politely declined to notice the handing." }
        ] },
      { tag: 'Use it', text: "“Yeah. It makes things simpler.”", cond: "false",
        lockedHint: "He does not use her for that." }
    ] },
    { t: 'p', text: "Reid’s coat buzzed. He took the phone out, looked, and laughed at whatever it was, and started back across Jordan the way he had come, without looking, already half in the next thing. In the middle of the street he turned round and walked backward a few steps, pointing at Wes with the phone." },
    { t: 'p', text: "“Wednesday,” he called. “The third. I had it as the fourth.”" },
    { t: 'p', text: "Then he was up the portico steps and in, and the big door shut behind him." },
    { t: 'p', text: "Wes stood on the curb a while. He liked Reid. That was the trouble with Reid, and always had been: he could not make himself not. The man had crossed a street in February with his coat open to tell him he was glad, and had meant every word, and had got the date right in the end, and was taking her somewhere with a fireplace." },
    { t: 'p', text: "He shifted the book to his other arm and went down Jordan toward Seventh, and did not look back at either porch, because there was nothing on either of them that wanted looking at." },
    { t: 'if', cond: "f.bday19 === 'print'", then: [ { t: 'goto', scene: 'ids_counter' } ], else: [ { t: 'goto', scene: 'seminar_feb' } ] }
  ],
  next: 'seminar_feb'
});
