// S3E09 rule_four — "Statement" — TIER-1, THE ONE TIME (Group A, the desk). Call #45, Wed Feb 24, 11:50 PM - Thu Feb 25, 12:04 AM.
// Briscoe, the north stair, the step with the penny (he is in the new co-rec T-shirt; union_wednesday). She is in the Saab (the blower).
// She is slower than usual to start: two short items (the house-corporation dinner went perfectly; served from the left; the husbands).
// RULE FOUR verbatim (bible §6.2), surface only: no loan, no insolvency, no Halloran, no bridge, no demand note; she does not say
// "my father". His interior, sincere and uncorrected: LaSalle Street is the cream paper on Jim's garage bench in December (S2E05 page:
// the garage, "Steady as a metronome.", "No. You know the daughter."; the sheet's "kitchen island" is corrected to the page). He does
// not know why and does not ask. She broke a rule for his family; that is what a best friend does. No list, no dread.
// Major e9c4_rulefour (ruleFourSpent; ruleFourReply noticed|thanks|received). Fixed on every option: caroline.trust +2, clamped to 18
// (two guarded +1s; 17 -> 18 on canon). Then hot water crust (#44's recipe): "The desk was wrong about it. That has been noted, too."
// Card 13:50. calls.count +1 -> 45.
// CODA (cutaway 1 of 2; exterior; under 250 words): DEVIATION, canon over sheet: Ruth Ann and Caroline room in READ CENTER (SERIES_CANON;
// tag_rose), not "Kappa Rho, the third floor". Ruth Ann's column is the anatomy text's back endpaper, blue ink, in fives (as in E7).
// One stroke; the roommate at the window in her coat, the BlackBerry face down on the sill; one word in the margin we cannot read.
// No contractions in the coda's narration. No thought or named feeling of Caroline's. No "Not yet.", no "Wes", no "Caroline" from him.
PART('rule_four', {
  title: "Statement",
  location: "Briscoe Quad · the north stair",
  time: 'Wed Feb 24, 2010 · 11:50 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The north stair at Briscoe smelled of floor wax and somebody’s microwave popcorn from an hour ago, and the step between three and four still had the penny in the corner of the tread, heads up, where it had been since the fall. Nobody had ever taken it. He had a theory it was glued. He sat one step above it in the new T-shirt, gray, the vendor’s spelling across the chest like a typo in a ransom note, and his phone on his knee." },
    { t: 'p', text: "It rang at ten to twelve. Once." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: '11:50 PM' }
    ] },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "Then nothing. She was in the car; he could hear the blower, and under it the small knock of the engine idling in the cold. The desk usually had its minutes ready before he had his name out. Tonight it did not give him the minutes. He waited, and the blower went on, and the stair ticked somewhere in its pipes." },
    { t: 'p', text: "“Item,” she said at last. “The house corporation was served last night at six by twenty-six women who knew its husbands’ names. Mr. Kessler was called Ward to his face and appeared to be moved by it. Mr. Coyle exists.”" },
    { t: 'p', text: "“Fritz.”" },
    { t: 'p', text: "“Fritz. He is a large, mild man, and he ate everything. Item. The desk served from the left and cleared from the right, and no soup went toward anybody’s body. Mrs. Carrow said ‘Well done’ to the pledge class at a quarter to nine, collectively, once. The desk has entered it.”" },
    { t: 'p', text: "“That’s a good night.”" },
    { t: 'p', text: "“It was a correct night.”" },
    { t: 'p', text: "And then she did not say the next thing. He could hear her not saying it. It had a shape on the line, the way a held breath has a shape in a room, and he sat on the stair with the penny under his heel and did not fill it in for her. You did not fill things in for the desk. It wrote its own copy." },
    { t: 'p', text: "“**Statement,**” she said. Her voice was the desk’s voice exactly, level, every word set in its place with a pair of tweezers. “**Hypothetical, and the desk will not take questions. If a person’s father kept money with a firm on LaSalle Street, the desk would suggest that the father ask for a statement of holdings. In writing. This quarter.**”" },
    { t: 'p', text: "The blower. The engine. Somewhere below him on the stair a door opened and somebody went out into the cold and the door came back on its closer, slowly, and latched." },
    { t: 'p', text: "“**That is all of it. I have broken a rule I wrote. I would like the source to notice that I did and then not mention it.**”" },
    { t: 'p', text: "He knew the firm before she got to the end of the street. December, the garage at home, his father at the bench under the pegboard with the mail, turning a page of cream paper back and then forward again to make sure it said what it had said. *Steady as a metronome.* And then, over the glasses, a half second longer than the sentence needed: *No. You know the daughter.*" },
    { t: 'p', text: "He did not know why. He did not ask. The desk had said it would not take questions, and the desk had never once said a thing it did not mean. What he had was the sentence, and the fact of the sentence: that she kept a rule about home, that she had written it herself, at a table in Wells, in the first week he knew her, and that she had just walked down her own father’s street, in the cold, in a parked car, at ten to twelve, for his. She had broken a rule for his family. That was what a best friend did." },
    { t: 'choice', id: 'e9c4_rulefour', style: 'dialogue', prompt: "*She would like the source to notice, and then not mention it.*", options: [
      { tag: 'Noticed', text: "“Noticed.”",
        fx: { flag: { ruleFourSpent: true, ruleFourReply: 'noticed' }, log: "Wed Feb 24. The desk broke a rule. Noticed." },
        blocks: [
          { t: 'p', text: "“Noticed.”" },
          { t: 'p', text: "There was a silence on the line about the length of a breath. He could not have said whose." },
          { t: 'p', text: "“Thank you. Next item.”" }
        ] },
      { tag: 'Thanks', text: "“Thank you.”",
        fx: { flag: { ruleFourSpent: true, ruleFourReply: 'thanks' }, log: "Wed Feb 24. The desk broke a rule. I thanked it." },
        blocks: [
          { t: 'p', text: "“Thank you.”" },
          { t: 'p', text: "“**That is mentioning it, Kincaid.**”" },
          { t: 'p', text: "The blower ran. He did not take it back, and she did not ask him to." },
          { t: 'p', text: "“…It is received. Next item.”" }
        ] },
      { tag: 'Received', text: "“Received.”",
        fx: { flag: { ruleFourSpent: true, ruleFourReply: 'received' }, log: "Wed Feb 24. The desk broke a rule. Received." },
        blocks: [
          { t: 'p', text: "“Received.”" },
          { t: 'p', text: "“The desk uses that word.”" },
          { t: 'p', text: "“The desk taught it to me.”" },
          { t: 'p', text: "A pause, shorter than the last one. “Next item.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['caroline.trust'] || 0) < 18", then: [ { t: 'set', fx: { stat: { 'caroline.trust': 1 } } } ] },
    { t: 'if', cond: "(s['caroline.trust'] || 0) < 18", then: [ { t: 'set', fx: { stat: { 'caroline.trust': 1 } } } ] },
    { t: 'p', text: "“Item. Hot water crust.” And the desk was back, all of it, the tweezers and all. “The desk was asked to produce one by Thursday and did not believe in it. It boiled the lard and the water together as instructed, against every principle it holds about pastry, and raised the walls by hand around a jar, at four o’clock this afternoon, in the house kitchen, with a pledge sister reading the instructions aloud in the voice of a hostage. It stood up. It held. It is, as of nine o’clock, a pork pie, and eleven people have eaten it.”" },
    { t: 'p', text: "“So it worked.”" },
    { t: 'p', text: "“**The desk was wrong about it. That has been noted, too.**”" },
    { t: 'p', text: "He laughed, on the stair, with his head against the cinderblock. She let him finish." },
    { t: 'p', text: "“Two presidents,” she said. “For form.”" },
    { t: 'p', text: "He gave her two, and she gave him back their middle names without being asked, and the blower ran under all of it, and nothing else was said about anything else." },
    { t: 'p', text: "“Good night, Kincaid.”" },
    { t: 'p', text: "“Good night, Whitlock.”" },
    { t: 'beat', text: "*13:50*" },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, log: "Wed Feb 24. Call forty-five. A statement, and a pork pie." } },
    { t: 'p', text: "He sat on the stair a while longer with the phone dark on his knee. Then he went up to four, past the lounge, where somebody had left the television on to nobody, and went to bed in the T-shirt." },

    { t: 'card', kind: 'time', text: "READ CENTER. 12:05 AM." },
    { t: 'p', text: "Ruth Ann Yoder sat at her desk with the anatomy text open to its back endpaper, where there was a column in blue ink, in fives." },
    { t: 'p', text: "The door had opened at four minutes past and closed again. Her roommate had come in from the cold in her coat. She had not taken it off. She had crossed to the window, and set the telephone face down on the sill, and stayed there, with one hand on the sill beside it and the other in her coat pocket, looking out at the lot." },
    { t: 'p', text: "There was nothing in the lot. There was a navy car in it with frost starting on the windshield, and the light on its pole, and the snow under the light gone gray at the edges." },
    { t: 'p', text: "Ruth Ann uncapped the pen. She made one stroke, under the others, the same length as the others." },
    { t: 'p', text: "She did not ask. She looked at the back of the camel coat for as long as it took the radiator to come on, and then she wrote one word in the margin beside the column, small, in a hand nobody else in the building could have read, and closed the book on it." },
    { t: 'p', text: "Her roommate did not turn round. The telephone stayed face down on the sill." }
  ],
  next: 'thursday_floor'
});
