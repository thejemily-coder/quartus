// S3E09 saturday_desk — "Notice" — TIER-1 (Group A, the desk). Call #48, Sat Feb 27, 11:40 PM - Sun Feb 28, 12:02 AM. The Accord in the
// Briscoe lot; he is back from Teter, where Kelsey is still baking. Card 21:40. calls.count +1 -> 48.
// He files tomorrow: Carmel, the twenty-eighth (the desk has had the date since he gave Ellen notice). Kelsey's baking as a beat
// reporter's item: the voice she did while it was in the oven; the filling is withheld by Kelsey herself as bad luck (so this scene
// names no flavor and cannot contradict carmel_morning; B names it there). One technical question about lattice (woven), approved.
// Pam's pie, one sentence, consistent with the sheet (drove it down at noon, stood in the lot twenty minutes, drove home).
// The desk's advice VERBATIM ("eat what is passed, praise the gravy, and let the guest be better company than you. The source has a
// head start on the third."); "The desk would like a report. Not tonight. Tomorrow. It understands that tomorrow is the last one for a
// week."; the basket as procedure only: "Initiation week. Telephones are to be surrendered Monday at one." No feeling attached.
// On formspringHow:'desk' ONLY: the vampire item and "The desk has been called worse." ... "She said *the best.* The desk heard that
// part as well. Next item." Dry, not hurt. No porch, no rule four, no tie, no History word. No "Wes" from her; no "Caroline" from him.
PART('saturday_desk', {
  title: "Notice",
  location: "Briscoe Quad · the lot, in the Accord",
  time: 'Sat Feb 27, 2010 · 11:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He had been sent home from Teter at eleven with a kiss on the jaw and a dish towel over his shoulder that nobody had noticed until the lot. The floor kitchen in the basement had a four-burner range from the Carter administration and an oven that ran thirty degrees hot on the left, and Kelsey had spent the evening learning the left side the way she learned a setter. At a quarter to eleven she had stood in front of it with her arms folded and announced that the pie needed to be alone with her now, and that he was a distraction, and that she meant that as a compliment, and that he should go." },
    { t: 'p', text: "He sat in the Accord in the Briscoe lot with the engine running for the heat and the towel in his lap. The lot was mostly empty. Saturday had taken everybody somewhere and not brought them back yet." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: '11:40 PM' }
    ] },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "“The desk has twenty minutes and a mop.” Somewhere behind her a bucket was set down on tile, with feeling. “The pledge class has been issued the kitchen floor for initiation week, one toothbrush each, for the grout. The desk has done its square. It is told the grout is from 1958. It believes it. The source.”" },
    { t: 'p', text: "“Tomorrow’s Carmel.”" },
    { t: 'p', text: "“The twenty-eighth. The desk has had the date in its book since the source gave his mother notice. It is underlined.” A pause. “Once.”" },
    { t: 'p', text: "“We leave at nine.”" },
    { t: 'p', text: "“And the third party.”" },
    { t: 'p', text: "“Is baking. Still. In the basement at Teter. I was sent away at a quarter to eleven because the pie needed to be alone with her.”" },
    { t: 'p', text: "“The desk respects that. Go on.”" },
    { t: 'p', text: "He told it as a story, because it was one. How she had rolled the dough on the counter with a wine bottle somebody on the floor had donated, empty, with the label still on, because Teter did not own a rolling pin and would not, she said, until somebody wrote to the governor. How she would not let him see the filling go in. How she said it was bad luck to tell a filling before the table, like telling a wish, and that her Mamaw had once told a filling at a church supper and a whole lemon meringue had slid off a card table in front of the whole fellowship hall. How, while it was in the oven, she had sat on the counter and narrated the pie through the oven window in the voice of an Englishman on public television watching a lioness. *And here, at the forty-minute mark, the crust, she begins to brown. She is unaware that she is observed.*" },
    { t: 'p', text: "There was a sound on the line he had heard before. The honk. Short, caught, a hand going over the phone a quarter-second too late." },
    { t: 'p', text: "“The desk has a technical question.” The voice was entirely restored. “The top. Lattice?”" },
    { t: 'p', text: "“Lattice.”" },
    { t: 'p', text: "“Woven or laid?”" },
    { t: 'p', text: "“Woven. Over, under, every strip. She says laying them across is a lie you tell a pie.”" },
    { t: 'p', text: "“That is the correct answer, and the desk did not supply it to her.” A beat. “The desk approves of the answer. It approves of Mamaw. Enter it.”" },
    { t: 'p', text: "“And her mom drove a second pie down from Franklin at noon. Stood in the lot at Teter for twenty minutes with it. Said an Arnett pie doesn’t go up 37 with a girl who brakes like Kelsey. Then drove home.”" },
    { t: 'p', text: "“Two pies.” She let it stand. “The desk finds the source is entering his mother’s house with a delegation.”" },
    { t: 'if', cond: "f.formspringHow === 'desk'", then: [
      { t: 'p', text: "“One more. Item. Kelsey’s been asked on the internet if her boyfriend always takes calls at midnight. She said he has a study buddy who’s a vampire.”" },
      { t: 'p', text: "A silence. The bucket, somewhere, was moved six inches." },
      { t: 'p', text: "“**The desk has been called worse.**”" },
      { t: 'p', text: "A beat." },
      { t: 'p', text: "“She said *the best.* The desk heard that part as well. Next item.”" }
    ] },
    { t: 'p', text: "“The desk has a view,” she said, “on the conduct of a first family dinner. It will give it once.”" },
    { t: 'p', text: "“Go ahead.”" },
    { t: 'p', text: "“**The desk is of the view that the correct conduct at a first family dinner is to eat what is passed, praise the gravy, and let the guest be better company than you. The source has a head start on the third.**”" },
    { t: 'p', text: "He laughed at the windshield. “That’s it?”" },
    { t: 'p', text: "“That is all of it. The gravy is the one men forget. Praise it before the second helping, so it is not mistaken for appetite.”" },
    { t: 'p', text: "“What if it’s bad gravy?”" },
    { t: 'p', text: "“It is a mother’s gravy at a first dinner. It will have been practised since Tuesday. Praise it by name.”" },
    { t: 'p', text: "A car went through the far end of the lot, slowly, looking for a space it did not need, and its lights crossed his windshield and went away." },
    { t: 'p', text: "“The desk would like a report,” she said. “Not tonight. Tomorrow. It understands that tomorrow is the last one for a week.”" },
    { t: 'p', text: "“The last one.”" },
    { t: 'p', text: "“Initiation week. Telephones are to be surrendered Monday at one.” It was the voice she used for a fire drill, or the date a book was due. “It is in the handbook. It is a basket.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“Two presidents. For form.”" },
    { t: 'p', text: "He gave her two. She gave him back their years in office, which he had not asked for, and one of their husbands, which he had not known she had." },
    { t: 'p', text: "“Good night, Kincaid.”" },
    { t: 'p', text: "“Good night, Whitlock.”" },
    { t: 'beat', text: "*21:40*" },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, log: "Sat Feb 27. Call forty-eight. The desk’s view on gravy." } },
    { t: 'p', text: "He sat in the car with the engine running a minute more and the dish towel in his lap. It said, in blue, across one end, FRANKLIN COMMUNITY VOLLEYBALL BOOSTERS 2007. He folded it in four and put it on the passenger seat, where she would be at nine." }
  ],
  next: 'carmel_morning'
});
