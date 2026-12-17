// S6E05 same_stair — "Same Stair" — TIER-1 ★ (Whitney; call #149). Group B. sc 11, target 2,500 incl. the cutaway. EXPLICIT (S6E05-16: FULL, her register).
// Wed Sep 29, 2010, 6:15 PM – Thu Sep 30, 4:00 AM. Lambda Nu: the back steps (call), the back stair, the third floor front. Cutaway (Whitney POV) Thu 4:20–4:35 AM.
// Call #149 (outgoing, 6:15 PM, nine minutes; calls.count +1): the faxed calendar; four dates on an index card, a box around the last.
//   The body is NOT named here ("they"): on the S6E03 page and in the bible the BFC is the faculty council; the sheet's "Budget and Finance Committee"
//   (also in griffy) and "the Law School's line" are unverified. No dates printed. Fix pass: align griffy's wording.
// c8 s6e05c8_stair (unlocked | define | okay) -> s6e5Whitney; s6WhitneyOne true on all. m9 s6e05m9_four (down | when | thanks) -> s6e5Four.
// whitney.interest +1 (guarded < 30). Thread name is "Whitney Blanton" (the S5E07 page; the sheet's "saved as W." would open a second thread).
// S6E05-4: back stair; gone by four; in before Kappa Rho unlocks at six; she asks about no one and names no one; NO narrated comment on the juxtaposition:
//   the narration never mentions the day before, in his head or outside it. No Hannah text. Both adults (she is 19, stated).
// Callbacks (hers, Aug 22): the maple, the silver case, "Discreetly. Which means infrequently.", "I'll be the one who says when.", "Lock it behind me, Wes."
// Cutaway: her key is the brass legacy key she has had since before she was initiated (ledger; she is a sophomore NOW, so the sheet's "since sophomore year" is corrected).
// NEVER: Caroline, Reid or the formal in Whitney's mouth; whose door has the light; a Hannah text; the two-word phrase reserved for sc 10.
PART('same_stair', {
  title: "Same Stair",
  location: "Bloomington · Phi Lambda Nu, the back steps",
  time: 'Wed Sep 29, 2010 · 6:15 PM',
  pov: 'wes',
  heat: 5,
  blocks: [
    { t: 'p', text: "At a quarter past six, as instructed, he sat down on the back steps of the house with the phone and an index card and dialed." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "CORRECTIONS DESK · outgoing call", time: 'Wed 6:15 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "He heard the newsroom before he heard her. Two phones were going, and a police scanner, and a boy was shouting for a count on a headline." },
    { t: 'p', text: "“Kincaid. Where I am: the copy desk, with a calendar that somebody has finally faxed.” A page turned. “*Faxed*, Kincaid. In the year two thousand and ten a public body has sent a public document to a newspaper sideways, through a telephone, and I am expected to be grateful.”" },
    { t: 'p', text: "“Are you?”" },
    { t: 'p', text: "“I am, rather. That is the humiliating part.”" },
    { t: 'p', text: "He had a card on his knee. They would sit four times before the vote, and she had all four dates now, in type, with a fax header across the top of each page. She read them to him with no expression at all. He wrote them down the card in a column, in capitals, and drew a box around the last." },
    { t: 'p', text: "“The fourth is the vote,” she said. “The first three are where it will be decided. That is a different thing, and it is the only one worth sitting through.”" },
    { t: 'p', text: "“You’re going to all four.”" },
    { t: 'p', text: "“I am going to all four. I told the city editor so. He said that nobody goes to all four. I said that this was my impression also.”" },
    { t: 'p', text: "He laughed. There was something in her voice all the way through that had not been in it a week ago. It was under the newsroom, lower than the room required. He did not put a name to it." },
    { t: 'p', text: "“I shall be here until one,” she said. “Do not wait up on my account.”" },
    { t: 'p', text: "“I wasn’t going to.”" },
    { t: 'p', text: "“You were. You are a person who waits up. It is on file in several places.” The scanner said something about a car on Walnut. “Kincaid.”" },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "“Nothing. Eat something.”" },
    { t: 'p', text: "Nine minutes, by the phone. He put the card in his shirt pocket and went in." },
    { t: 'p', text: "He had already eaten once that day on somebody else’s money. At noon Reid had taken him to a place on Kirkwood with booths, and ordered for both of them, and told the waitress the story of the north lot before the water came. In Reid’s telling there was a brother’s honor in it, and it ended on the name Hayes Albright had given it, which Reid said twice, tenderly, like the name of a boat. He had not asked Wes one question from the bread to the check." },
    { t: 'card', kind: 'time', text: "9:40 PM" },
    { t: 'p', text: "He was at his desk with the A201 problem set when the phone lit. He had not had anything from that number since August." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Whitney Blanton', items: [
      { from: 'Whitney Blanton', text: "Tonight. Late. Same stair.", time: 'Wed 9:40 PM' }
    ] },
    { t: 'p', text: "Three sentences, each with its capital and its full stop, and no question mark anywhere. She had told him in August that she would be the one who said when. This was her saying it." },
    { t: 'choice', id: 's6e05c8_stair', style: 'phone', app: 'sms', thread: 'Whitney Blanton', time: 'Wed 9:43 PM', prompt: "*Tonight. Late. Same stair.*", options: [
      { tag: 'Plain', text: "*it’s unlocked.*", sms: "it's unlocked.",
        fx: { flag: { s6e5Whitney: 'unlocked', s6WhitneyOne: true }, log: "Wed Sep 29. Whitney texted: Tonight. Late. Same stair. I told her it was unlocked." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Whitney Blanton', items: [
            { from: 'Whitney Blanton', text: "Good.", time: 'Wed 9:44 PM' }
          ] },
          { t: 'p', text: "It was not unlocked. He went down in his socks and drew the bolt, so that it would be true by the time she read it." }
        ] },
      { tag: 'Tease', text: "*define late.*", sms: "define late.",
        fx: { flag: { s6e5Whitney: 'define', s6WhitneyOne: true }, log: "Wed Sep 29. Whitney texted: Tonight. Late. Same stair. I asked her to define late." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Whitney Blanton', items: [
            { from: 'Whitney Blanton', text: "After the house is asleep, sugar. You'll know.", time: 'Wed 9:46 PM' }
          ] },
          { t: 'p', text: "He had asked her to define a word once before and had not been given a number then either. He put the phone face down and went back to the problem set." }
        ] },
      { tag: 'One word', text: "*okay.*", sms: "okay.",
        fx: { flag: { s6e5Whitney: 'okay', s6WhitneyOne: true }, log: "Wed Sep 29. Whitney texted: Tonight. Late. Same stair. I wrote back one word." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Whitney Blanton', items: [
            { from: 'Whitney Blanton', text: "One word. I approve.", time: 'Wed 9:44 PM' }
          ] },
          { t: 'p', text: "He read that and found he was sitting up straighter, like a man who had been marked present." }
        ] }
    ] },
    { t: 'p', text: "The house went down by degrees. Through the wall Sully’s light went off at half past eleven, as it did every night, because Sully got up at five. At midnight Wes went down the back stair in his socks and put his hand on the bolt. It was drawn. He left it drawn." },
    { t: 'card', kind: 'time', text: "12:50 AM" },
    { t: 'p', text: "The door at the foot of the stair opened and was let down onto its latch." },
    { t: 'p', text: "From the stairwell window he could see the side street through the maple, which had begun to turn at the top. The white Lexus was under it, in the one place the streetlight could not reach. She had come in from the far end of the block, the long way around, so as not to drive past a single porch." },
    { t: 'p', text: "Whitney Blanton came around the turn of the stair in a trench coat, belted, with the collar up and her platinum hair pinned off her neck. She was nineteen and from Louisville, and she climbed a fraternity’s back stair as though it had been carpeted for her. She had flat shoes on and a slim silver case in one hand. She stopped two steps below him." },
    { t: 'p', text: "“It’s colder than it was in August, sugar,” she said, low. “I dressed for it.”" },
    { t: 'p', text: "“Is that what that is.”" },
    { t: 'p', text: "“That’s nearly all that is.”" },
    { t: 'p', text: "In his room she stood a moment and took the inventory: the bed, the shelf, the desk under the window with the problem set squared on it and the pen and the bottle of ink. He had taken the Hamilton off to work. It lay face up on the blotter. She set the silver case down next to it and looked at the watch for about a second." },
    { t: 'p', text: "“Still ticking,” Whitney said. “How loyal.”" },
    { t: 'p', text: "She made nothing more of it. She opened the case with her thumbnail and took out two flat packets and laid them side by side on the blotter like place cards. Then she shut the case. It closed with a click, small and exact." },
    { t: 'p', text: "“There. That’s the paperwork.” She turned around and put her back to the desk. “Now. Here’s the order of service, because I’ve had all day with it and you’ve had since twenty to ten. You’re going to shut that door. You’re going to come here and undo this belt, and you’re not going to remark on what you find. Then I’m going to sit on this desk, which I’ve been looking at since I walked in, and you’re going to kneel. After that we’ll see. I like to leave a little room at the bottom of a program.”" },
    { t: 'p', text: "He shut the door. He came and undid the belt. Under the coat she had on a slip the color of the inside of a shell, about as long as a man’s shirt, and nothing else at all, and he did not remark on it. Her mouth went small and pleased." },
    { t: 'p', text: "“I’m moving the ink,” she said, and moved it to the shelf herself, and the pen after it. “I will not be the girl who spilled the ink.”" },
    { t: 'p', text: "She sat up onto the edge of the desk with the coat still on her shoulders and open, and drew the slip up over her hips with both hands, without hurry, and let her knees fall apart. He knelt. She put one bare heel on his shoulder and one hand in his hair. He kissed the inside of her thigh, and then he put his mouth on her. She was wet already and warm, and she tasted clean and a little of salt." },
    { t: 'p', text: "“Lower. No, sugar. *There.* Flat. Not the point of it, the flat.” The hand in his hair steered him half an inch. “Yes. Now stay there and don’t get ideas. I’ll tell you when I want an idea.” He stayed. He kept his tongue flat and slow against her clit, the same stroke over and over, and slid two fingers into her when she said “Now your hand,” and curled them when she said “Up.” She talked to him the whole way in a low voice, in complete sentences. Her hips came up off the wood toward his mouth." },
    { t: 'p', text: "“I’m about to come,” Whitney said, quite evenly, “and I’d like you not to change one thing.”" },
    { t: 'p', text: "He did not change one thing. She came with her thighs shut hard against his ears and her free hand flat on the blotter beside the watch. Her whole body drew tight and shook, and she did not make a sound above her own breathing. He felt it go through her around his fingers, twice. When she let his head go her hair was coming out of its pins." },
    { t: 'p', text: "“Well,” she said. “Somebody’s kept in practice. Up. Bed. No, not on your back. I was on top in August, and I don’t repeat a program.”" },
    { t: 'p', text: "She let the coat fall on his chair. She pulled the slip off over her head and stood there in the light from the street with nothing on, pale and long and entirely at her ease, and undressed him with her own hands, as she might have cleared a table. She picked up one of the packets from the blotter and tore it along its edge. She rolled the condom down his cock with two fingers and her thumb, and patted him once on the hip." },
    { t: 'p', text: "“Through that wall is Sully,” he said. “He’s up at five.”" },
    { t: 'p', text: "“Then we’ll be considerate. I was raised considerate.” She lay back across his bed and drew her knees up and reached down between them and took hold of him. “Slowly. All of it. I’m going to watch your face while you do it.”" },
    { t: 'p', text: "He went into her slowly, all of it, and she watched his face. She was slick and tight around him and very hot. When he was all the way in she hooked her ankles behind his thighs and kept him there for a moment, not moving, and tightened on him once, on purpose, to see what it did. She laughed under her breath." },
    { t: 'p', text: "“There he is. Now. Long ones. I’m not catching a train.”" },
    { t: 'p', text: "He gave her long ones. She set the pace with her heels and corrected it with her hands on his hips, a little deeper, a little to the left, “*that*, sugar, that, keep that,” and he kept it. After a while the sentences got shorter. Her hand went down between them and worked in small quick circles, and her other arm came up around his neck and pulled his face down into her shoulder. She came again with her teeth shut on the muscle there, hard, clenching around him in long pulses. He came a few strokes after her, deep in her, with her heels locked behind him and her palm on the back of his head." },
    { t: 'card', kind: 'time', text: "2:10 AM" },
    { t: 'p', text: "She lay on her back on top of his blanket with one ankle crossed over the other knee and her hands folded on her stomach, like a girl on a dock." },
    { t: 'p', text: "“You’re in the papers, sugar,” she said to the ceiling. “Well. The oral papers.”" },
    { t: 'p', text: "“Meaning.”" },
    { t: 'p', text: "“Meaning I heard a story about a parking lot. I don’t want it.” She turned her foot at the ankle and looked at it. “I’m telling you I’ve got it, that’s all. I like to disclose my inventory.”" },
    { t: 'p', text: "He waited. Nothing came after it. She did not ask what had been said in the lot, or to whom, or about whom. She did not say one name. She had told him what was on her shelf, and she left it there." },
    { t: 'p', text: "“Discreetly,” Whitney said, after a while, pleased with herself. “Which means infrequently.”" },
    { t: 'p', text: "“You said that in August.”" },
    { t: 'p', text: "“I’m consistent. It’s my one vice.” She turned her head on his pillow. “Five weeks and three days, if you’re keeping the books, and I know you are. That’s infrequent. I’d call that a lady keeping her word.” She sat up. “I’m going to turn over now, and you’re going to use the other one of those. And this time I’d like you not to be quite so polite about it.”" },
    { t: 'p', text: "She turned over. She put a pillow under her hips and her cheek on her folded arms, and looked back at him over her shoulder while he got the second one on, and said, “Go on, then.” He knelt behind her and took her by the hips and pushed into her from behind in one stroke, and her eyes shut, and she said “*Yes*. That,” into her own arm. He was not polite about it. He fucked her hard and steady with his hands on her waist, and she pushed back against every stroke and told him so, in pieces, “there, right there, don’t you dare slow down,” until she ran out of pieces. She got a hand under herself. She came with her face pressed into the mattress and her back arched and one long shaking breath that she kept, by an effort he could see in her shoulders, from being a sound. He held still in her while it went through her, and then she said “Now you,” and he let go." },
    { t: 'p', text: "The house made no noise at all." },
    { t: 'if', cond: "(s['whitney.interest'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'whitney.interest': 1 } } } ] },
    { t: 'card', kind: 'time', text: "3:50 AM" },
    { t: 'p', text: "She read the time off his watch without picking it up." },
    { t: 'p', text: "“Ten to four. I have a house that unlocks at six, and I mean to be asleep in it when it does.” She dressed in order: the slip, the coat, the belt, the flat shoes. She dropped the two torn wrappers into the coat pocket with the silver case. “I don’t leave paper,” she said." },
    { t: 'choice', id: 's6e05m9_four', style: 'dialogue', prompt: "Ten to four. Her hand is on the door.", options: [
      { tag: 'Walk her down', text: "Walk her down the back stair.",
        fx: { flag: { s6e5Four: 'down' }, log: "Thu Sep 30, ten to four. I walked Whitney down the back stair and locked it behind her." },
        blocks: [
          { t: 'p', text: "He pulled on his jeans and walked her down. She went ahead of him and placed her feet at the outside of each tread, where a stair does not creak. He had lived in the house five weeks and had not worked that out." },
          { t: 'p', text: "At the bottom she opened the door on the cold yard and turned around in it." },
          { t: 'p', text: "“Lock it behind me, Wes.”" },
          { t: 'p', text: "He locked it behind her." }
        ] },
      { tag: 'Ask', text: "“When.”",
        fx: { flag: { s6e5Four: 'when' }, log: "Thu Sep 30, ten to four. I asked Whitney when. She said when she says." },
        blocks: [
          { t: 'p', text: "“When,” he said." },
          { t: 'p', text: "She stopped with her hand on the knob and gave him the whole smile, slowly." },
          { t: 'p', text: "“When I say. That hasn’t changed either.” She opened the door. “Stay put, sugar. I know the way down, and one of us on that stair is quieter than two.”" },
          { t: 'p', text: "He did not hear her on one tread. He heard the door at the bottom let down onto its latch, and went down a minute later in his bare feet and shot the bolt." }
        ] },
      { tag: 'Thank her', text: "“Thanks for coming up.”",
        fx: { flag: { s6e5Four: 'thanks' }, log: "Thu Sep 30, ten to four. I thanked Whitney for coming up. She told me not to." },
        blocks: [
          { t: 'p', text: "“Thanks for coming up,” he said." },
          { t: 'p', text: "“Don’t thank me.” She said it kindly, with her hand on the knob. “It makes it sound like a favor. I don’t do favors, sugar. I do exactly what I like and I’m punctual about it.” She opened the door. “Stay where you are. You look comfortable, and I can find a stair.”" },
          { t: 'p', text: "He heard nothing on the stair, and then the door at the bottom being let down onto its latch. He went down a minute later in his bare feet and shot the bolt." }
        ] }
    ] },
    { t: 'p', text: "She was gone by four. From the stairwell window he watched the Lexus back out from under the maple with its lights off. They came on at the corner, low, and went away east." },
    { t: 'p', text: "He went back up. The blotter was bare except for his watch. He put the ink back where it lived. In an hour Sully’s alarm would go through the wall. He lay down on top of the blanket to wait for it and was asleep before it came." },
    { t: 'card', kind: 'time', text: "Thu 4:20 AM · North Jordan Avenue" },
    { t: 'p', text: "Whitney Blanton drove the long way around and came down Jordan from the north with her lights on low, at twenty miles an hour." },
    { t: 'p', text: "She passed Lambda Nu. The porch was dark and the glider on it was empty. She did not look back at it in the mirror." },
    { t: 'p', text: "Kappa Rho’s side door was locked until six, by a house rule older than she was. She put the Lexus in its own space, nose out. She went around by the trash enclosure to the kitchen and took out a brass key, which she was not supposed to have and had had since before she was initiated." },
    { t: 'p', text: "The kitchen smelled of bleach and tomorrow’s bread. She carried her shoes. She was on the back stairs by half past four." },
    { t: 'p', text: "On the second-floor landing one door had light under it. Whitney did not slow down. She went by the light on the balls of her feet and on up." },
    { t: 'p', text: "In her own room she did not turn on a lamp. She hung the coat in the dark. She took her earrings out in the dark, one and then the other, and laid them in the dish by feel, where they made two small sounds, and then she stood for a moment with her hand on the dish before she went to bed." }
  ],
  next: 'twice'
});
