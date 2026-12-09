// S4E06 seventy — "The Paper Has a Request" — TIER-1 (Group A, the desk). Call #70. Tue Apr 6, 12:42 – 1:06 AM (Mon night).
// Briscoe north stairs, the third step. Nothing has changed (noTerms): the same hour as ever; ONE sentence on the lie under the call.
// The game through glass (if s4e6Stand: 'porch' | 'inside'; two plain versions); "It was two inches." / "It is always two inches,
// Kincaid. That is what makes it a sport." Her IDS week: three inches on the parking operations committee, cut to two, no name;
// "the one about the parking" (alluded, not re-quoted); Gretchen Pohl's offer: the Greek-life beat for the fall, with a byline;
// unanswered ("One cannot cover a street one lives on." / "One can, evidently. One cannot sign it."). THE REQUEST (Q3 REDO):
// "This is not the desk. This is the paper." She asks Wes to ask Owen whether he would give the Fifth Paper his account in his own
// words. "Asked. Not informed." (his own s1e01 distinction, given back as policy). "He said nobody types him." / "Ask him standing up."
// "Ask me in the fall" is NEVER cited: the fall is the house (rushing Lambda Nu), set aside in one clause, unquoted.
// She reconvenes the full Tuesday group (notice of change of venue; "The desk has been remiss."). "Goodnight, Kincaid." She hangs up first.
// Stats: calls.count +1 (-> 70). No flags. "Kincaid" throughout; no "Wes"; no "Caroline" from him.
PART('seventy', {
  title: "The Paper Has a Request",
  location: "Briscoe Quad · the north stairs, the third step",
  time: 'Tue Apr 6, 2010 · 12:42 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The stairwell had not heard about the game. That was what he liked about it. Every room in Indiana had spent the night leaning toward one television, and here was the bulb in its cage and the wire-glass door and the radiator, shut off for the year and still ticking as it cooled, out of habit, like a man who has retired and keeps setting the alarm. The penny lay heads up against the riser. He sat on the third step with his heels on the second and the phone on his knee." },
    { t: 'p', text: "At 12:42 it lit." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Tue 12:42 AM' }
    ] },
    { t: 'p', text: "“Hey.”" },
    { t: 'p', text: "“Good evening.”" },
    { t: 'p', text: "It was the same hour it had been all year, and what he had told Kelsey on her floor a week ago Monday was where it had been all week, under the call, holding it up; he did not look down." },
    { t: 'p', text: "“The desk,” Caroline said, “watched a sporting event this evening through a pane of glass. It found that the glass improved it.”" },
    { t: 'if', cond: "f.s4e6Stand === 'porch'", then: [
      { t: 'p', text: "“I had the same glass for the last three seconds.”" },
      { t: 'p', text: "“The correspondent did. He will have noticed that one cannot hear Mr. Strand through it. One sees the mouth go, and is spared the rest. The desk considers that the chief improvement and recommends it for all sports.”" }
    ], else: [
      { t: 'p', text: "“Improved it how?”" },
      { t: 'p', text: "“It removes Mr. Strand. One sees the mouth go, and is spared the rest. Forty men stood up at once and the desk heard a porch swing. It recommends the arrangement for all sports.”" }
    ] },
    { t: 'p', text: "“It was two inches.”" },
    { t: 'p', text: "“It is always two inches, Kincaid. That is what makes it a sport. If it were a foot they would call it something else and nobody would paint his face.”" },
    { t: 'p', text: "He laughed, down into his collar, so it would not go up the stairwell. On her end a door closed somewhere below her and she waited for it, the way she always waited for a door, and went on." },
    { t: 'p', text: "“The desk filed three inches today. On the parking operations committee, which met for two hours in a room without a window and reviewed the permit zones. Miss Pohl cut it to two and ran it without a name, as she has run every word the desk has given her since September.” A page, or a sleeve. “The headline is ‘Committee Reviews Permit Zones.’ The desk would have preferred the one it wrote in the fall. The one about the parking.”" },
    { t: 'p', text: "He remembered the one about the parking. He had been at college about two weeks and had thought it was the funniest thing a girl had ever said to him on purpose. He did not quote it back. It was hers; she knew where it was." },
    { t: 'p', text: "“Two inches,” he said. “It’s going around.”" },
    { t: 'p', text: "“The desk walked into that and would like it struck.” But there had been a breath before it, the short one through the nose that she did not count as a laugh. Then, in the same level voice, as if it were the next item on a list and no larger than the one before: “She has offered the desk a beat. For the fall. Greek life. With a byline.”" },
    { t: 'p', text: "He sat up off the cinderblock." },
    { t: 'p', text: "“Your name on it.”" },
    { t: 'p', text: "“Above it. In the bold. She may know where the desk eats its dinner; the desk has never asked her; she offered it regardless. The desk has not determined whether that is confidence or short staffing.”" },
    { t: 'p', text: "“What’d you tell her?”" },
    { t: 'p', text: "“Nothing. The desk said it would think, and went back to its permit zones.” A pause. “One cannot cover a street one lives on.”" },
    { t: 'p', text: "He waited. The radiator ticked." },
    { t: 'p', text: "“One can, evidently,” she said. “One cannot sign it.”" },
    { t: 'p', text: "That was as near as she had come in a month to saying the name of the other paper out loud, the one with no name on it anywhere, and he knew better than to walk toward it. He let it sit on the line between them. She had been wanting a byline since before he met her. He had watched her read the ones on the front page of the *IDS* at the clock table the way some people read a menu they could not afford. And somebody had finally held one out, and it was for the one street in Bloomington where her name would be a lie of omission by the second paragraph." },
    { t: 'p', text: "“You’d be good at it,” he said. “For the record.”" },
    { t: 'p', text: "“The desk is aware of what it would be good at, Kincaid. That has never once been the difficulty.”" },
    { t: 'p', text: "Then she was quiet, and it was the quiet before she moved a piece. He heard her set something down. When she spoke again the voice had changed by a degree, not warmer and not colder; it had only taken its gloves off." },
    { t: 'p', text: "“This is not the desk,” she said. “This is the paper.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“The house across from yours has a hearing coming. This month. The paper does not yet know the day, and it means to. It has had a piece in a drawer since the twenty-third of November, and it has sat there for one reason that the paper respects: the person it happened to had not said yes to it. He had not said anything. He was in no condition to be asked.” A breath. “He has since said it himself. To the Dean, in February, in his own words. You told me. So the paper has exactly one question left, and it is not mine to put to him. He does not know me. He knows you.”" },
    { t: 'p', text: "He knew what was in the drawer, or knew its shape: the draft she had told him about in December, the one about a fraternity president, and the chain at her throat that wore that man’s letters. She did not mention that part and neither did he. It was the oldest thing they did not mention." },
    { t: 'p', text: "“You want me to ask Owen.”" },
    { t: 'p', text: "“The paper would like Mr. Renner asked whether he would give it his account. His words, not the paper’s; he would see every one of them before anyone else did. And Kincaid.” She said the next part slowly, each word set down square. “Asked. Not informed.”" },
    { t: 'p', text: "It went through him like a hand on the back of the neck. Those were his. He had said them to her on a fire stair in August, the first night, before he knew her last name was going to be the only thing he called her: that people could tell *asked* from *informed,* that they could tell at eight years old. He had not known she had kept it. He should have. She kept everything, and gave it back when it had become policy." },
    { t: 'p', text: "“He said nobody types him,” Wes said. “In January. That was the condition. He says it himself or it doesn’t get said.”" },
    { t: 'p', text: "“Then he will say it again, and the paper will have its answer, and it will be the right one whichever it is. I am not asking you to bring me a yes.” *I,* he noticed; she had slipped clean out of the third person and had not gone back for it. “I am asking you to carry a question to a person and carry back what he says. Ask him standing up.”" },
    { t: 'p', text: "That was Owen’s too. Wes had given it to her on a call in the winter, the kid’s own phrase for how a thing ought to be put to a person, and she had it exactly, the way she had everybody exactly." },
    { t: 'p', text: "He thought about the kid on three. Owen was holding a different question of Wes’s until the fall, and that one was the house: whether he would rush Lambda Nu, and come through the door of it, and it had nothing to do with this; Wes left it where it was. This was April’s. He would have to find him tomorrow somewhere with no brothers in it and say it plainly and take whatever came back." },
    { t: 'p', text: "“Tomorrow,” he said. “I’ll find him.”" },
    { t: 'p', text: "“Thank you.” The gloves went back on; he could hear them go. “And Kincaid. Tuesday. Eight o’clock. The whole of it.”" },
    { t: 'p', text: "“The whole of what?”" },
    { t: 'p', text: "“The group. Mr. Zhou. Ruth Ann, if she will. The quorum has been sent a notice of change of venue, or will have been within six minutes of this call. The desk moved a table in March and told no one who was owed telling. The desk has been remiss.”" },
    { t: 'p', text: "He opened his mouth and found there was nothing in it to say. He had not thought about Lincoln on a Tuesday in three weeks. He knew it only now, as she said it, the way you find out you have left a burner on: not by remembering, but by the smell. Lincoln lived eleven feet from his bed, through one wall. Lincoln had a folder." },
    { t: 'p', text: "“We’ve both been remiss,” he said." },
    { t: 'p', text: "“The desk does not apportion at this hour. Eight. The west windows. Bring the accounting.” A click on her end, the clasp of something. “Goodnight, Kincaid.”" },
    { t: 'p', text: "“Night, Whitlock.”" },
    { t: 'p', text: "She hung up first. The screen said *24:10* and went dark." },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "He sat a minute longer on the step with the dark phone. Down the hall, behind the door next to his own, a boy from Wenzhou was asleep, or was not, and at six minutes past one in the morning was about to receive an email with a heading on it. Wes picked up the penny, and looked at it, and put it back heads up where it had been, and went down the hall in his socks." }
  ],
  next: 'the_pitch'
});
