// S4E12 the_step — "Nothing, for Hours" — TIER-1 (Wes/Caroline). SET PIECE, part one. The Lambda Nu front porch, North Jordan.
// Sat May 8, 1:56–5:40 AM. Heat 3 (charge; no touch). Zeta dark; Jordan empty; he is sitting up straight (Tack).
// She crosses from the Saab at the far curb in the gray Lambda Nu sweatshirt, nothing in her hands. THE PRETEXT (Q12): "I have come to
// return a sweatshirt." / "You're wearing it." / "Then it is in transit." Never mentioned again; it never comes off.
// THE CHAIR: she reads the strip (*WHITLOCK'S.*) and sits: the desk saying goodbye to its chair. THE HALF-SHEET (Apr 20; in his wallet
// since race week): signed in the chair, with Colin's Sheaffer if he has it (f.colinPen) else her own pen: *C.E.W.* / *Corrections.*
// "Paid. In a good chair." Handed back WITHOUT touching his hand. THE STEP: the top step of the Mar 9 hug, air between them.
// c13 s4e12c13_first (came | goodbyes | nothing): what he says first; none pre-empts her.
// NOTHING, FOR HOURS: Tack, a cleat and a grandmother; who authorized a label maker; what Herman B dreams; Lincoln's drawers; the
// Erie Canal, unresolved; commencement as a genre. Her real laugh, TWICE. The desk's voice loosens until, after four, she is saying "I".
// HIS ARC: the misery does not lift, it goes quiet; he believes this is the goodbye, done beautifully, and decides to have it; he nearly
// thanks her for being kind about it and does not. 5:15 AM SULLY: *85.* / *85.* ("Sullivan. Eighty-five." / "Correct."): the last phone
// item of the season. About half past five the street gets its edges back. No one comes out; no one drives by.
// NEVER: Ruth Ann, Reid, Kelsey, Lake Forest, the lie, "what happens now", any touch, "Wes", "not yet", music, the glider used.
// Flags: sweatshirtOnHer, halfSheetSigned, s4e12First, talkedAboutNothing, sully85. Stats: none.
PART('the_step', {
  title: "Nothing, for Hours",
  location: "North Jordan Avenue · the Lambda Nu porch",
  time: 'Sat May 8, 2010 · 1:56 AM',
  pov: 'wes',
  heat: 3,
  blocks: [
    { t: 'p', text: "He was sitting up straight. He had been told to, from a doorway, by a man going in with two empty bottles. It was very likely the last order Tack would ever give him in that house, and he was carrying it out. He sat on the top step with his back off the post and his hands on his knees." },
    { t: 'p', text: "Behind him the house was half in boxes and all asleep. Across Jordan the big house had shut its door at half past twelve, on a song that everybody in it knew the words to. Since then the windows had gone out one at a time. It was dark now from the gutters down. The chairs on its porch were stacked. He had watched the last light go out an hour ago, because there was nothing else to watch." },
    { t: 'p', text: "At about one he had stopped expecting her. He had not gone in. She had said late, and he had said he would be there, and the porch light was on. Somewhere in the last hour it had become simpler to sit than to decide anything." },
    { t: 'p', text: "A car came up Jordan from the south, slowly, with its top up. It did not turn in anywhere. It came to the far curb, straight across from him, and stopped. The headlights went out." },
    { t: 'p', text: "For a minute nothing happened. Then the door opened. She got out and shut it behind her, and stood a moment, and crossed the street." },
    { t: 'p', text: "She crossed it in his sweatshirt." },
    { t: 'p', text: "He saw that before he saw anything else. He saw the gray of it under the one streetlight, and the house’s three letters across the chest. It hung to her hip, over a dress. The sleeves were shoved up to the elbow. Her hair was down. She had nothing in her hands, no bag and no book, and he could not remember ever having seen her without something to carry. She came across Jordan Avenue at her even pace, with the same weight on every step, and up the walk, and stopped at the foot of the steps." },
    { t: 'p', text: "“Kincaid. I have come to return a sweatshirt.”" },
    { t: 'p', text: "“You’re wearing it.”" },
    { t: 'p', text: "She looked down at the letters, and up again. “Then it is in transit.”" },
    { t: 'p', text: "Neither of them mentioned it again. It did not come off." },
    { t: 'set', fx: { flag: { sweatshirtOnHer: true } } },
    { t: 'p', text: "She came up the steps. She passed him with a foot of air to spare and went along the rail to the end of it, to the folding chair with the cushion that nobody had ever admitted to buying. She bent a little and read the strip across its back. She had read it before. She read it now like something just put up." },
    { t: 'p', text: "“*Whitlock’s,*” she said. “And the apostrophe is where it ought to be. I checked it in April and I have checked it again. One so seldom gets a possessive out of a machine.”" },
    { t: 'p', text: "She sat down in it. She sat as she sat in everything, with her back straight and her ankles crossed, and looked out at the street from there. It was the view the chair had: a walk, a curb, a dark house, a Saab." },
    { t: 'p', text: "“It commands a prospect of nothing whatever,” she said. “I approve of it. A number of things have been deeded to me, Kincaid. This is the only one I should have picked out myself.” She held out her hand, palm up, toward him along the rail. “The half-sheet.”" },
    { t: 'p', text: "He had it. He had been told to bring it. It was in his wallet behind his license, folded in four, where it had been since the Tuesday of race week. He opened it on his knee. *Item. Five members of the correspondent’s party were on public television this evening, at length.* Under it was his own line, in pencil, about a box score. He reached it up along the rail to her." },
    { t: 'if', cond: "f.colinPen", then: [
      { t: 'p', text: "He gave her the Sheaffer with it, out of his shirt pocket. She turned it once in her fingers and knew it." },
      { t: 'p', text: "“This is Mr. Ambrose’s pen.”" },
      { t: 'p', text: "“He assigned it.”" },
      { t: 'p', text: "“To you. Yes. He would.” She uncapped it." }
    ], else: [
      { t: 'p', text: "She took a pen out of the front pocket of the sweatshirt. She had crossed a street at two in the morning with nothing in her hands and a pen in his pocket. She uncapped it." }
    ] },
    { t: 'p', text: "She signed against her knee, under the porch light, in the small slanted hand." },
    { t: 'p', text: "***C.E.W.***" },
    { t: 'p', text: "And under it, as promised on a sidewalk in April:" },
    { t: 'p', text: "***Corrections.***" },
    { t: 'p', text: "“Paid,” she said. “In a good chair.”" },
    { t: 'p', text: "She held it out to him by the far corner. He took it by the near one. Her fingers were three inches from his, and they came no nearer. He folded it in four along its old creases and put it back behind the license." },
    { t: 'set', fx: { flag: { halfSheetSigned: true } } },
    { t: 'p', text: "Then she got up out of the chair. She rested one hand flat on the strip across its back for a moment. She came back along the rail and sat down on the top step." },
    { t: 'p', text: "It was the top step. He knew which step it was. On the ninth of March she had stood on it in a camel coat, with her gloves on, and had not gone down. She sat on it now, at the other end of it from him, with her knees together and the hem of the sweatshirt over them. There was a foot and a half of May between the sleeve of the sweatshirt she wore and his arm. It was never less than that, the whole night. He knew, because he never stopped knowing where it was." },
    { t: 'choice', id: 's4e12c13_first', style: 'dialogue', prompt: "*The top step. A foot and a half of air.*", options: [
      { tag: 'Plain', text: "“You came.”",
        fx: { flag: { s4e12First: 'came' }, log: "Sat May 8, 2 AM, the porch. She came across Jordan in my sweatshirt. The first thing I said was that she came." },
        blocks: [
          { t: 'p', text: "“You came,” he said." },
          { t: 'p', text: "“I said that I would.”" },
          { t: 'p', text: "“You said late.”" },
          { t: 'p', text: "“And I have been late. I have been late to the minute. It is the only way I know how to do it.”" }
        ] },
      { tag: 'Ask', text: "“How were the goodbyes?”",
        fx: { flag: { s4e12First: 'goodbyes' }, log: "Sat May 8, 2 AM, the porch. She came across Jordan in my sweatshirt. The first thing I did was ask about her goodbyes." },
        blocks: [
          { t: 'p', text: "“How were the goodbyes?” he said." },
          { t: 'p', text: "“Numerous.” She considered the street. “I have been wept on by eleven women and a house mother, in descending order of sincerity. The house mother went first.”" },
          { t: 'p', text: "“Did you cry?”" },
          { t: 'p', text: "“I supervised.”" }
        ] },
      { tag: 'Quiet', text: "Say nothing. Let her have the first word.",
        fx: { flag: { s4e12First: 'nothing' }, log: "Sat May 8, 2 AM, the porch. She came across Jordan in my sweatshirt. I said nothing and let her have the first word." },
        blocks: [
          { t: 'p', text: "He said nothing. He looked at the street, and she looked at it too. A minute went by on the porch with nobody doing anything about it." },
          { t: 'p', text: "“You are permitted to say nothing,” she said. “It is a porch. It is what they are for.”" },
          { t: 'p', text: "“I know what they’re for.”" },
          { t: 'p', text: "“Then you are ahead of most of this street.”" }
        ] }
    ] },
    { t: 'p', text: "After that they talked about nothing." },
    { t: 'p', text: "He had not known that it could be done for so long. They had done an hour of it on the telephone, some nights, and once most of a morning in a city. This was a night of it, with no item under it and no hour to keep. She began with Tack." },
    { t: 'p', text: "“Mr. Tackett graduates this morning,” she said. “In a gown. The desk would like to know who persuaded him.”" },
    { t: 'p', text: "“His mamaw. She’s at a motel on the bypass. She brought an aunt.”" },
    { t: 'p', text: "“Then within one week he has been outranked by a cleat and by a grandmother. The Army prepared him for neither.”" },
    { t: 'p', text: "“The cleat was worse. The cleat didn’t bring an aunt.”" },
    { t: 'p', text: "From there she went to the chair, and from the chair to the machine that had named it. “The desk has a question of procedure. Who authorized the label maker? An instrument was acquired by a house that has a treasurer. It has since been used to deed me a seat and to label Mr. Zhou’s folders. The desk would like to know which line it came out of.”" },
    { t: 'p', text: "“It’s Rhett’s. He bought it himself. Drew’s never let him put it through the books.”" },
    { t: 'p', text: "“Then Mr. Strand has been issuing titles from a private press.” She was very pleased. “That is how every revolution has begun, and most of the bad novels.”" },
    { t: 'p', text: "“He tried to label Brick once.”" },
    { t: 'p', text: "“As what?”" },
    { t: 'p', text: "“*BRICK.*”" },
    { t: 'p', text: "She laughed. It was the real one. It went out over the lawn into an empty street, and she did not put her wrist up to stop it. There was nobody to hear." },
    { t: 'set', fx: { flag: { talkedAboutNothing: true } } },
    { t: 'card', kind: 'time', text: "3:10 AM" },
    { t: 'p', text: "What he had carried since Wednesday did not lift. He had not thought that it would. But it went quiet, as a room does when somebody stops running a tap in it. He was no less sure of anything. She had made up her mind in April, and she had sent him off at 9:31 on Tuesday, and on Thursday she had made an appointment. This was the appointment. It was the goodbye. She was doing it beautifully, as she did everything, and all the way through." },
    { t: 'p', text: "At about three he decided to have it. If this was what there was, he would take the whole night as it was handed to him. He would not turn it over to see what was written on the back." },
    { t: 'p', text: "Behind them, inside the door, something heavy turned over on the floorboards and sighed. Claws scrabbled briefly at nothing." },
    { t: 'p', text: "“Is that the dog?”" },
    { t: 'p', text: "“He’s dreaming.”" },
    { t: 'p', text: "“What does a dog of that construction dream about?”" },
    { t: 'p', text: "“Stairs,” Wes said. “He dreams there’s only one.”" },
    { t: 'p', text: "That got the second one out of her. It was shorter, with the honk in it. She bent forward over her knees with her arms wrapped round them in the gray sleeves. He looked at the street, because it seemed the safest place to look." },
    { t: 'p', text: "He told her that Lincoln had put the rush in the fall drawer, and had not opened the drawer, and had noted where it was. She said that she would give a good deal to see an inventory of Mr. Zhou’s drawers. She believed there was a drawer for the drawers. He said there was probably a key to that one in a third. She asked whether Drew Lindquist had ever reached the end of a sentence about the Erie Canal; she had given him the last word on it a week ago Wednesday and still could not say what it was. He said nobody had, in three years." },
    { t: 'p', text: "“Then it is the one cliffhanger on this street,” she said." },
    { t: 'p', text: "Some time after that she turned on the step. She put her back against the post at her end and drew her feet up, and sat facing along the porch, toward him. Her shoes were on the step below, side by side, and he had not seen them come off. Her stockinged feet were on the boards between them. They were perhaps ten inches from his leg. She had rearranged the whole foot and a half without crossing it." },
    { t: 'p', text: "He kept his hands on his knees. He had caught for nine years. He knew how to hold still with something coming at him. It had never before taken this much of his attention." },
    { t: 'p', text: "“The accounting,” she said. “It occurs to me that the desk never asked.”" },
    { t: 'p', text: "“Done. I wrote the last sentence at four minutes past nine.”" },
    { t: 'p', text: "“What was the sentence?”" },
    { t: 'p', text: "“It was about straight-line.”" },
    { t: 'p', text: "“Of course it was.” He could hear her smiling. He did not look to see. “A thing is worth a little less every year, and one simply says so. The desk has thought about that since Tuesday. It has decided it is the saddest thing anybody has said at that table, and Mr. Zhou once read out the mean time of adjournment.”" },
    { t: 'p', text: "“It’s not sad. It’s just accurate.”" },
    { t: 'p', text: "“Those have never been different things, Kincaid. That is the whole trouble with being accurate.”" },
    { t: 'p', text: "Twice he nearly thanked her. It got as far as his teeth: *thanks for being kind about it.* He did not say it. She would have asked *about what,* and then he would have had to tell her about a bench, and he was not going to carry a bench up onto this porch. A third time it got no farther than his chest. After that it stopped coming up." },
    { t: 'card', kind: 'time', text: "4:20 AM" },
    { t: 'p', text: "He could not have said which sentence the desk left in." },
    { t: 'p', text: "She had been saying *the desk would like* and *the desk observes* since she sat down. Some time after four he noticed that it had stopped. She was only saying *I.* *I never liked that. I think so. I had a bicycle like that once, and I hated it.* The sentences had got shorter, and some of them had contractions in them. She did not seem to know that anything had changed. He did not point it out. You do not tell a person who has stopped limping." },
    { t: 'p', text: "“I’ve never cared for commencement,” she said. She was looking at the dark house across the street, or past it. “As a genre. In a few hours several thousand people in rented gowns will sit in a basketball arena and be told about themselves by somebody reading off a card. It is the one ceremony at which the building says goodbye to the people. I’ve always thought it ought to be the other way about.”" },
    { t: 'p', text: "“The people say goodbye to the building.”" },
    { t: 'p', text: "“One of them. On behalf of the rest. Briefly, and without a card.”" },
    { t: 'p', text: "“You’d want the job.”" },
    { t: 'p', text: "“I’d be very good at it,” said Caroline. She said it simply, as a fact about herself, and for once she did not dress it up." },
    { t: 'p', text: "She asked him what a catcher thought about, between pitches. He said mostly the next pitch, and sometimes lunch. She said that she had thought so, and that it explained a good deal. He asked what she thought about between items. She was quiet for a while." },
    { t: 'p', text: "“The last one,” she said. “Whether I got it right.”" },
    { t: 'p', text: "He let that go by. It was not a night for asking her what she meant. He had decided that at three." },
    { t: 'p', text: "It was not cold. The sky over the roof across the street was still black. The streetlight at the corner had a moth on it. In four hours there had not been one car." },
    { t: 'card', kind: 'time', text: "5:15 AM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "85.", time: 'Sat 5:15 AM' },
      { from: 'wes', text: "85.", time: 'Sat 5:15 AM' }
    ] },
    { t: 'set', fx: { flag: { sully85: true } } },
    { t: 'p', text: "The phone lit in his shirt pocket. He took it out and answered it with two keys and a period, and put it away." },
    { t: 'p', text: "“Who’s awake?”" },
    { t: 'p', text: "“Sullivan. Eighty-five.”" },
    { t: 'p', text: "“Correct,” she said." },
    { t: 'p', text: "Neither of them said anything for a little while after that. It was eighty-five days. A boy with a red buzz cut was awake in a bedroom in Beverly, on the South Side of Chicago, on the first morning of his summer, counting them." },
    { t: 'p', text: "At about half past five the street got its edges back. It was not light yet. It was the thing that comes before it. The curb came up out of the dark, and then the shape of the Saab, with its top up, and then the line of the roof across the way. The streetlight began to look as though it were trying too hard." },
    { t: 'p', text: "Nobody had come out of either house. Nothing had driven by. The sleeves of the sweatshirt had slid down over her hands some time ago, and she had let them stay." },
    { t: 'p', text: "He thought that there was perhaps an hour of it left. He meant to have all of it." }
  ],
  next: 'not_yet'
});
