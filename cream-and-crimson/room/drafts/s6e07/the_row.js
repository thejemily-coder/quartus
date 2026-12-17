// S6E07 the_row — "The G" — Group D. sc 13, target ~1,900. Heat 0. Not tier-1.
// Thu Oct 14, 2010, 9:15-10:35 PM. Phi Lambda Nu, the front lawn and porch. The night before Homecoming (parade Fri 5:30 PM).
// S6E07-5(b): the short party beat folded into the house's Thursday. Annika Vogel [NEW; 19, sophomore, Pi Theta; across the hall from Courtney Haskell at the
//   Pi Theta annex]: put off by his NAME; no sex; no number. Rachel Abrams (Pi Theta annex, per ledger S6E01-02) says his name. Courtney is not on the page.
// VARIETY (named): against the template (curious about him; wants one night): WHY HIM: she is not curious and did not pick him; she did not know who he was;
//   the talk was about a banner. WHAT SHE WANTS: nothing from him; once she has his name, not to be counted. HOW IT ENDS: her call, before anything starts;
//   no sex; no number. Three of three differ. First woman on the page for whom the reputation is a reason to leave, with a name in the reason (Courtney).
// Thursday attaboys (different speakers from Wednesday's kitchen; no line repeated): Drew (Hospitality), Jalen Mayfield (pledge; office hours),
//   Rhett (the one who does not join). Tanner (a ZETA; ledger S6E06) replaced by Jalen: no Zeta on the lawn.
// "Jesus, Kincaid": Corey Dalton, a junior from the house next door (no letters named). His info: "the radio girl" (false as counted: Oct 2 she slept),
//   "some professor Tuesday" (true, REV-4), and Annika wrong. General number, high ("twenty").
// REV-4: the interior's three stories = one false (the radio girl), one true and filed in the wrong drawer (Tuesday), one not what it looked like (Annika);
//   the true one nobody has (the dome).
// Hamilton at ten on the porch steps; Sully "Two forty-four." (242 on Tue + 2); Wes's "On." misused. Piper 10:05 text. Caroline arrives AFTER Annika has gone.
// Kasia walks Bernie ahead: hands to only_his_part ("Tell me about the soup.").
// m14 s6e07m14_tack (couch | door | ok) -> s6e7TackText; m13 s6e07m13_jesus (shrug | half | grin) -> s6e7Jesus. Reads s6LetThem (grin | true | nothing).
// Effects: s6RepTurnedOff true; s6JesusKincaid true. No stat.
// NEVER: Wes pursuing Annika; Annika cruel, preachy or tempted; a true count; "friends"; Reid, any Zeta or Piper on the lawn; Kasia speaking to Wes;
//   a real Greek pairing or a real house's letters next door; a named opponent.
PART('the_row', {
  title: "The G",
  location: "Phi Lambda Nu · the front lawn and porch",
  time: 'Thu Oct 14, 2010 · 9:15 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The night before Homecoming the front lawn of Phi Lambda Nu was a bedsheet." },
    { t: 'p', text: "It was a king-size flat sheet, bought new because a used one would have had to be explained, and it lay on the grass under the porch light weighted at the corners with four bricks out of the side yard. Brothers and pledges knelt around it with brushes and paper cups of house paint. Lincoln had ruled the letters in pencil that afternoon with a yardstick and a protractor, and he was now going around the edge of the sheet on his knees measuring the heights again, in case they had changed. Owen painted inside the lines Lincoln had ruled and nowhere else. Drew supervised from a lawn chair at the head of it, which as president was what he had been elected to do." },
    { t: 'p', text: "There was a keg on the front walk and the porch was full. People were drifting up and down Jordan between houses in the first real cold of the fall, in sweatshirts with their hands in the sleeves, and every lawn on the row had a sheet on it or a sheet already up. Isaiah came by with Simone for twenty minutes and said it was his last free Thursday before official practice and he was spending it watching other people work. Simone painted one leg of an *H* and was thanked by Lincoln, formally." },
    { t: 'card', kind: 'time', text: "9:20 PM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Tack', items: [
      { from: 'Tack', text: "HOMECOMING. STILL ON. I'LL BE THE ONE IN THE TRUCK.", time: 'Thu 9:20 PM' }
    ] },
    { t: 'choice', id: 's6e07m14_tack', style: 'phone', app: 'sms', thread: 'Tack', time: 'Thu 9:21 PM', prompt: "Tack is coming up for Homecoming. Tomorrow.", options: [
      { tag: 'Couch', text: "*couch is yours. it’s the good one.*", sms: "couch is yours. it's the good one.",
        fx: { flag: { s6e7TackText: 'couch' }, log: "Thu Oct 14. Tack texted that Homecoming was still on. I told him the couch was his, the good one." },
        blocks: [
          { t: 'p', text: "There was a good couch, in the chapter room, and there was the one in the TV room that ate change and pledges. Tack would know which he meant. Tack had broken in the good one." }
        ] },
      { tag: 'Door', text: "*your name’s still on a door.*", sms: "your name's still on a door.",
        fx: { flag: { s6e7TackText: 'door' }, log: "Thu Oct 14. Tack texted that Homecoming was still on. I told him his name was still on a door." },
        blocks: [
          { t: 'p', text: "It was true. Nobody had taken the strip of masking tape off the bunker door by the furnace, and nobody had been asked not to. It said ***TACKETT*** in marker, in Tack’s own hand, and it had outlasted the paint." }
        ] },
      { tag: 'Short', text: "*on.*", sms: "on.",
        fx: { flag: { s6e7TackText: 'ok' }, log: "Thu Oct 14. Tack texted that Homecoming was still on. I texted back: on." },
        blocks: [
          { t: 'p', text: "It was the answer to a different question, and it was the only one Tack had ever needed from him." }
        ] }
    ] },
    { t: 'p', text: "No answer came. Tack did not answer answers." },
    { t: 'p', text: "“Kincaid,” Drew said from the lawn chair, without looking up from the banner. “You’re not painting. You’re on a different committee. Hospitality.”" },
    { t: 'p', text: "“He’s got office hours now,” said Jalen Mayfield, on his knees in his Thursday necktie with a brush in his teeth, around the brush. “The Professor holds them.”" },
    { t: 'p', text: "“Pledge Mayfield,” Drew said. “Paint.” But he was grinning at the sheet." },
    { t: 'p', text: "Rhett Strand was on the porch rail with his legal pad, which he had brought to a banner painting for reasons nobody had asked about. He was the only one on the lawn who did not join in. “Leave him alone,” he said, mildly. “He’s got a clean shirt on. That’s a cry for help.”" },
    { t: 'if', cond: "f.s6LetThem === 'true'", then: [
      { t: 'p', text: "“Show us the mine, Kincaid,” somebody on the porch called, and the porch thought that was the best thing anybody had said all night." }
    ] },
    { t: 'if', cond: "f.s6LetThem === 'grin'", then: [
      { t: 'p', text: "Somebody on the porch did the grin back at him, his own, badly, with too many teeth. It had been going around the house since breakfast yesterday like a cold." }
    ] },
    { t: 'if', cond: "f.s6LetThem === 'nothing'", then: [
      { t: 'p', text: "He said nothing, as he had said nothing over the eggs, and found that nobody needed him to say anything any more. The house had the story now. It told it for him." }
    ] },
    { t: 'card', kind: 'time', text: "9:35 PM" },
    { t: 'p', text: "She had wandered up from the row with a friend and stopped at the edge of the sheet because something on it was wrong and she could not walk past it. He saw that before he saw anything else about her. She stood with her head tipped, the way a person stands in front of a crooked picture in somebody else’s house, and then she crouched and took the brush out of Quentin Dunphy’s hand." },
    { t: 'p', text: "“Sorry,” she said. “I have to. Your gaps are all over the place.”" },
    { t: 'p', text: "“Thank you, ma’am,” said Quentin, who thanked everybody for everything." },
    { t: 'p', text: "She was small and dark-haired, in a Pi Theta sweatshirt with some other house’s paint already on the cuff. Wes was the brother standing nearest. She looked up at him as at the person who would be responsible." },
    { t: 'p', text: "“Who ruled these?”" },
    { t: 'p', text: "“Lincoln. With a yardstick and a protractor.”" },
    { t: 'p', text: "“Your Lincoln ruled the letters. Nobody ruled the gaps. Look at the *O* and the *M*. You could park a car in there. And then the *I* and the *N* are practically married.” She sketched a correction in the air with the brush, not touching the sheet. “The gaps are where the reading happens. Everybody thinks it’s the letters.”" },
    { t: 'p', text: "“He’ll want that in writing.”" },
    { t: 'p', text: "“I’ll give it to him in writing. I’m Annika. I’m a sophomore. I’m nineteen, before you ask, I got carded at the keg by a boy in a tie.”" },
    { t: 'p', text: "For ten minutes they simply talked. It was about the banner. Whether a bedsheet would take latex house paint (it took it, she said, and then it drank it, so you wanted two coats, the second when the first went tacky). Her opinion of Homecoming as a typographic event, which was low: every house on Jordan was about to hang the same word off a porch in the same typeface, and the typeface was Bedsheet Bold, and she was going to walk the whole length of the row tomorrow and grade them. He said she should do it in red pen. She said pencil: pencils could be erased, and that was the whole difference between a critic and a vandal. She was quick and dry and a little too pleased with herself, and so was he, and it was easy." },
    { t: 'p', text: "He was not working at anything. He had not thought about whether he was. She had not asked his name, and he had not offered it, because it had not come up; they were talking about the letter *G*, which she said was the hardest capital in the alphabet to paint freehand, because it was a *C* that had changed its mind." },
    { t: 'p', text: "Then her friend came back from the keg with two cups." },
    { t: 'p', text: "He knew her face. It took him a second to place it: Kirkwood, in September, outside the smoothie place, the friend who had looked at him one second longer than she needed to, with no expression at all. She looked at him now, and then at Annika crouched at the sheet with somebody else’s brush, and said his name in two flat syllables, like a word on a spelling test." },
    { t: 'p', text: "“That’s *Kincaid.*”" },
    { t: 'p', text: "Annika looked up at him again. She looked at the whole of him this time, and he watched the last ten minutes get re-read on her face, from the beginning, with a new key. It was not anger. It was a door being closed politely by somebody who had been brought up to close doors that way." },
    { t: 'p', text: "“Oh,” she said. “You’re him.”" },
    { t: 'p', text: "“I’m somebody.”" },
    { t: 'p', text: "“No, you’re him.” She stood up. “I live across the hall from Courtney Haskell.”" },
    { t: 'p', text: "He did not say anything. Anything would have been worse." },
    { t: 'p', text: "“She’s fine,” Annika said, as though he had asked. “She’s completely fine. She went to the Runcible Spoon by herself two Sundays in a row in September, with a book, and ordered the pancakes, and said it was for the pancakes. I’m the one who told her to stop going.” She said it without any heat. She was reporting it. “I’m not making a speech. Rachel will tell you I don’t make speeches.”" },
    { t: 'p', text: "Rachel did not tell him anything. She held out the second cup to Annika, and Annika did not take it yet." },
    { t: 'p', text: "“You were nice just now,” Annika said. “I think you probably are nice. I just don’t want to be a Tuesday.” She crouched again and put the brush back into Quentin’s hand, and closed his fingers around it, kindly. “Your *M* is fine. Fix the *G*.”" },
    { t: 'p', text: "Then she took the cup from Rachel and they went down the walk together, past the keg, out onto Jordan and south. She did not look back. She was not performing not looking back, either." },
    { t: 'p', text: "“Okay,” Wes said, to nobody, a little late. It was the only right thing he had, and there was nobody left to hear it." },
    { t: 'set', fx: { flag: { s6RepTurnedOff: true } } },
    { t: 'p', text: "Corey Dalton, a junior from the house next door, had watched the whole of it from the sidewalk with a red cup. He had a voice that carried, and meant nothing by most of what it carried. He came up the walk shaking his head." },
    { t: 'p', text: "“Jesus, Kincaid.”" },
    { t: 'p', text: "He said it half impressed and half appalled, and not unkindly. “The radio girl. Some professor on a Tuesday. And you’re out here on a Thursday working a Pi Theta over a *bedsheet.* What is it, twenty? Leave some for the rest of the street.”" },
    { t: 'choice', id: 's6e07m13_jesus', style: 'dialogue', prompt: "*“Jesus, Kincaid.”* A guy from next door, half impressed, half appalled.", options: [
      { tag: 'Shrug', text: "Shrug.",
        fx: { flag: { s6e7Jesus: 'shrug' }, log: "Thu Oct 14. A guy from next door said Jesus, Kincaid, and asked if it was twenty. I shrugged." },
        blocks: [
          { t: 'p', text: "He shrugged." },
          { t: 'p', text: "“He *shrugs,*” Corey told the walk. “Look at that. Twenty, and he shrugs.” He went back down toward the keg, shaking his head, delighted, and told the first person he passed." }
        ] },
      { tag: 'Truth', text: "“It’s about half of what you heard.”",
        fx: { flag: { s6e7Jesus: 'half' }, log: "Thu Oct 14. A guy from next door said Jesus, Kincaid, and asked if it was twenty. I told him it was about half of what he'd heard." },
        blocks: [
          { t: 'p', text: "“It’s about half of what you heard,” Wes said." },
          { t: 'p', text: "“*Half.*” Corey turned to the porch for a witness. “Listen to him. *Half.*” He went back down toward the keg, delighted, already telling it. It was true, and it had gone in as modesty, and modesty was worth more on the row than a number." }
        ] },
      { tag: 'Cover', text: "Give him the grin.",
        fx: { flag: { s6e7Jesus: 'grin' }, log: "Thu Oct 14. A guy from next door said Jesus, Kincaid, and asked if it was twenty. I gave him the grin." },
        blocks: [
          { t: 'p', text: "He gave Corey the grin." },
          { t: 'p', text: "“There it is.” Corey lifted the red cup to him like a man toasting a horse that had won at long odds. “God help us all.” He went back down toward the keg, and told the first person he passed." }
        ] }
    ] },
    { t: 'set', fx: { flag: { s6JesusKincaid: true } } },
    { t: 'p', text: "Three stories about his week were walking around Jordan Avenue now, in other people’s mouths. One of them was false: the radio girl had come in his front door twelve days ago and gone to sleep. One of them was true and had been filed in the wrong drawer. One of them had not been what it looked like at all. He had only been talking to her. He had not been doing anything. It was the first time the name had cost him something he actually wanted, and what he had wanted was ten more minutes about the letter *G*. The fourth story, the true one, a dome and a floor and a road north in the dark, nobody had. Nobody would." },
    { t: 'card', kind: 'time', text: "10:00 PM · the porch steps" },
    { t: 'p', text: "At ten he sat down on the porch steps and wound the Hamilton, twenty turns, on time. Sully came out of the house and lowered himself onto the step beside him, bad knee first, with two cups of the coffee Teo had made for the painters, and handed him one. He said nothing about Tuesday, or the Saturday before it, or the Pi Theta, and he had seen at least two of the three." },
    { t: 'p', text: "“Two forty-four,” Sully said, of his own number." },
    { t: 'p', text: "“On,” Wes said." },
    { t: 'p', text: "It was not the right call and response; it was Tack’s, and it belonged to a watch. Sully let it stand. They drank Teo’s coffee and looked at the bedsheet." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "eleven homecoming IDs. i hate all of them. sunday, lambda.", time: 'Thu 10:05 PM' }
    ] },
    { t: 'card', kind: 'time', text: "10:15 PM" },
    { t: 'p', text: "The Kappa Rhos came up the walk from the direction of Ernie Pyle: Caroline, and Kasia, and Bernie with a tin of cookies held out in front of her like a lantern. Caroline had a proof in her coat pocket; the corner of it was showing. Somebody said “Bernie brought *cookies,*” as though cookies had been abolished and were now back." },
    { t: 'p', text: "She came straight to him, in front of everybody, which was the rule and had been since a park in Chicago. She took the cup out of his hand, and drank from it, and gave it back. Then she looked at the banner." },
    { t: 'p', text: "“Your *G* is wrong.”" },
    { t: 'p', text: "“I’ve been told.”" },
    { t: 'p', text: "“By whom?”" },
    { t: 'p', text: "“A critic.”" },
    { t: 'p', text: "“Then you should listen. Critics are very seldom wrong about a *G*.” She went to stand over Lincoln and said, “Mr. Zhou, your capitals are very straight,” and Lincoln said, “I used a yardstick,” and she said, “I can see that you did,” and he was not sure for the rest of the night whether he had been praised." },
    { t: 'p', text: "For twenty minutes it was the easy public thing, the one they had been allowed for a year. Bernie got down on the grass in her good coat and painted an *O*, carefully, and it was the best letter on the sheet." },
    { t: 'p', text: "Kasia did not paint. She stood at the end of the walk, where she could see the street, with her hands in the pockets of her jacket. Once she looked at Wes. It was not the look from September, and it was not warm. He could not tell which column he was in. He could tell there was a new one." },
    { t: 'card', kind: 'time', text: "10:35 PM" },
    { t: 'p', text: "“I have a nine o’clock,” Caroline told the lawn in general, “and a parade to cover. Kincaid, you may walk me as far as you usually do.”" },
    { t: 'p', text: "Kasia was already moving. “Bernie,” she said, flatly. “Walk with me. I want to hear about your lunch.”" },
    { t: 'p', text: "“I had soup,” Bernie said." },
    { t: 'p', text: "“Tell me about the soup.”" },
    { t: 'p', text: "They went ahead, down the walk and out onto Jordan, Bernie with both hands already busy. Kasia did not look back. It was the first thing Kasia had ever done for the two of them on purpose, and nobody else on the lawn saw it done." }
  ],
  next: 'only_his_part'
});
