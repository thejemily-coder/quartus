// S3E08 wells_stair — "Half-Windsor" — TIER-1 (Group A, the desk). THE SEASON'S ONE TOUCH. Thu Feb 18; the 1:10 PM summons is shown as
// he rereads it on the walk (the scene opens 4:46 so the episode clock stays forward after cut_plate's 2:55); 4:50-4:53 PM on the landing
// between two and three, Wells east stairwell. She chose the place and the hour by text and is already there (the arranging is shown).
// THE TIE at a brother's temperature: she pulls the bad knot out; FOUR MOVES, counted; her knuckles ONCE against his collar through two
// layers of cotton (his shirt, the tie's cloth); four inches of air otherwise; thirty seconds; her eyes on the knot, never on him. No breath
// held, no inch measured, no hand lingering, no look up. The prose counts the moves and nothing else.
// Major e8c3_tie (tieLook wall|hands|thanks). "Not yet." exists ONLY on the Thanks option (canon), before she is done, about the knot on
// its face; nothing explains or underlines it; the next line is the next line. "Half-Windsor..." and "...It has been told what a Friday is."
// verbatim. Fixed on every option: tieTied:true; caroline.tension +1 (clamp; S3 stop 18). Wes's interior: one clause, his own valuation.
// "Kincaid", never "Wes". Nothing about Kelsey, Reid, Sunday's roses or the timer. "More to say" not paid or alluded to.
PART('wells_stair', {
  title: "Half-Windsor",
  location: "Wells Library · the east stairwell, between two and three",
  time: 'Thu Feb 18, 2010 · 4:46 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "He had tied it on the walk over, on the corner of Tenth and Jordan while the light was red, and again at the foot of the Wells steps, where a girl with a cello case watched him do it. Each time it came out worse. By the doors of Wells it sat low and to the left under his coat collar, the size and roughly the shape of a plum." },
    { t: 'p', text: "He got the phone out in the lobby, under the clock, which said 4:46 and in Wells could have meant anything, and read it again. It had come at ten past one, in the middle of a lecture on depreciation, and he had read it then under the desk and had not answered, because it had not been a question." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "The desk requires the source on the east stair of Wells at ten minutes to five, wearing the tie. It is not a question.", time: 'Thu 1:10 PM' }
    ] },
    { t: 'p', text: "Wearing the tie. She had a gift for the clause that did the work." },
    { t: 'card', kind: 'time', text: "4:50 PM" },
    { t: 'p', text: "The east stairwell of Wells was the one nobody used, because the elevators were on the other side and people would wait four minutes for an elevator to go up one floor. It was concrete and handrail and a long window of wired glass on each landing, and it had its own light, which was gray, and its own sound, which was the building breathing somewhere below." },
    { t: 'p', text: "She was on the landing between two and three. She had her coat on and her bag on the step above her, as if she had happened to be on a staircase and had stopped to consider it. Her gloves were on the step beside the bag, one laid on top of the other, already off. There was nobody above and nobody below. He had heard the door at the bottom close behind him and no other door. It was ten to five by his watch, and he had the impression it was ten to five by hers, to the second, and that she had been standing there since a quarter to." },
    { t: 'p', text: "She looked once up the well, at the turn of the rail above, and once down it, the way you check a street before you cross. Then she looked at his neck." },
    { t: 'p', text: "“**The source was seen on Jordan Avenue on Sunday in an offense.**”" },
    { t: 'p', text: "He came up the last of the steps. “I’ve been practising.”" },
    { t: 'p', text: "“The desk can see that. Tied once by accident, it was a misfortune. This has been rehearsed.”" },
    { t: 'p', text: "“At red lights.”" },
    { t: 'p', text: "“The desk does not doubt it. It looks like a knot that has been tied at red lights.”" },
    { t: 'p', text: "“**That is an offense, Kincaid. Stand still.**”" },
    { t: 'p', text: "He stood still. He undid the top of his coat so she could get at it, which seemed the least he could do, and she took hold of the plum by its two ends and pulled, once, and the whole knot came apart in her hands as if it had only been waiting to be asked." },
    { t: 'p', text: "One. The wide end over the narrow and round it." },
    { t: 'p', text: "Two. Up through the neck and down the near side." },
    { t: 'p', text: "She did it quickly, without hurry, the way a person does a thing she has done before. Her eyes were on the knot. They were not on him at any point, and he could see that from where he stood without having to look for it." },
    { t: 'choice', id: 'e8c3_tie', style: 'action', prompt: "*Two moves done. Where do you put yourself?*", options: [
      { tag: 'Still', text: "Stand still and look at the wall.",
        fx: { flag: { tieLook: 'wall' } },
        blocks: [
          { t: 'p', text: "He looked at the wall. There was a fire-code placard on it, behind a sheet of scratched plastic, saying how many people the landing would hold. He read it twice. The second time he learned that the landing had been inspected in 2008 by a D. Hahn, who had signed it with the confidence of a man who would never be asked." },
          { t: 'p', text: "Three. Across the front." },
          { t: 'p', text: "Four. Up through the neck, down through the loop, and drawn." }
        ] },
      { tag: 'Watch', text: "Look at her hands.",
        fx: { flag: { tieLook: 'hands' } },
        blocks: [
          { t: 'p', text: "He watched the knot happen. Her hands were quick and sure and did not stop to think, and they had done this before for somebody, a father or a cousin or nobody, a practice tie on a bedpost. It was not his business whose." },
          { t: 'p', text: "Three. Across the front." },
          { t: 'p', text: "Four. Up through the neck, down through the loop, and drawn." }
        ] },
      { tag: 'Thanks', text: "Say “Thanks.” before she is done.",
        fx: { flag: { tieLook: 'thanks' } },
        blocks: [
          { t: 'p', text: "Three. Across the front." },
          { t: 'p', text: "“Thanks,” he said." },
          { t: 'p', text: "“**Not yet.**”" },
          { t: 'p', text: "Four. Up through the neck, down through the loop, and drawn." }
        ] }
    ] },
    { t: 'p', text: "She slid the knot up to his collar. Her knuckles went against the collar once as it got there, on the left side, through his shirt and the tie’s own cloth: two layers of cotton. Otherwise there were four inches of February air between her hands and him, and she kept them." },
    { t: 'p', text: "Thirty seconds. Perhaps a little less. Somewhere below them a book cart went over the sill of a door with a bang and rolled on, and nobody came up the stairs behind it." },
    { t: 'p', text: "She stepped back a full pace, up onto the step where her bag was, and looked at the result the way she looked at clean copy." },
    { t: 'p', text: "“**Half-Windsor. A full one is for men with something to prove.**”" },
    { t: 'p', text: "“What’s a half one for?”" },
    { t: 'p', text: "“Men who have been told.” She looked at it a moment longer, and found nothing to correct, and seemed, if anything, put out by it. “Do not touch it. Do not *loosen* it to be charming. Take it off over your head tonight and put it back on over your head tomorrow and the desk will not have to come out again.”" },
    { t: 'p', text: "“Over my head.”" },
    { t: 'p', text: "“It is a practice that has kept men decent for a century. You will not be the one to end it.”" },
    { t: 'p', text: "He laughed, and the stairwell took it up and down two floors, and she pressed her mouth flat against whatever it did and picked up her bag." },
    { t: 'p', text: "“**…Go be initiated. The desk will not call tomorrow. It has been told what a Friday is.**”" },
    { t: 'p', text: "Then she went down the stairs, at an ordinary pace, with the bag on her shoulder and one gloved hand on the rail, and did not look back up, and the door at the bottom opened and let in the noise of the lobby and closed on it." },
    { t: 'set', fx: { flag: { tieTied: true }, log: "Thu Feb 18. The tie. Half-Windsor." } },
    { t: 'if', cond: "(s['caroline.tension'] || 0) < 18", then: [ { t: 'set', fx: { stat: { 'caroline.tension': 1 } } } ] },
    { t: 'p', text: "He went up. He had a reading due, so he went to the third floor and stood among the stacks by a window that looked over Tenth Street, where the buses were putting their lights on, and he put his hand up to his throat. A girl at a carrel looked up at him, and at the tie, with the suspicion a library keeps for a man in a tie, and went back to her book." },
    { t: 'p', text: "It was a good knot. It was small and hard and sat exactly in the middle, and when he moved his head it did not move. A friend had fixed his tie, which he could not do, and which she could, and he was going to look like a brother on Friday." },
    { t: 'p', text: "He stood there for a while with it. He thought about Colin seeing it, and Brick, and Tack, who would say nothing about it and would see it anyway. Then he did his coat up over it, carefully, so as not to disturb anything, and went down by the elevator, which took four minutes." }
  ],
  next: 'teter_knot'
});
