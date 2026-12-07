// S3E09 hall_43 — "Date" — TIER-1 (Group A, the desk). Call #43, Tue Feb 23, 12:30-12:41 AM, the Teter second-floor hall by the
// fire extinguisher (callsWhere:'hall'; teter_hand ends with him staying). Card 11:04.
// Her register: a list. Mrs. Carrow's house-corporation dinner tonight at six; the pledge class serves; eleven husbands' names, sent by
// text at 12:26 and drilled. She gets all eleven. His two items: Lowell walked "a form" across the hall (NO major, no History word:
// SERIES_CANON says Caroline does not know the form exists, so he says "a form" and she does not press; the news stays news on #49);
// Kelsey sold out of scotcheroos.
// Major e9c3_strickfile (strickFiled filed|kept). FILED [canon]: the item verbatim; the silence is length only; "The desk will make a
// note of the date." / "Is she all right." / "She didn't like him." / "Good. The desk has always found her sound." then her spoon item.
// KEPT: one sentence of interior; the call ends on the husbands' names. No Strickland name from either; no "Wes" from her, no
// "Caroline" from him. Nothing about the tie, the porch or "I love you". calls.count +1 -> 43.
PART('hall_43', {
  title: "Date",
  location: "Teter Quad, the second-floor hall",
  time: 'Tue Feb 23, 2010 · 12:26 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The phone came up blue through the slats of the loft at twenty-six minutes past twelve, under the desk, face down. Kelsey did not wake. She had his right hand against her breastbone in both of hers and she kept it there while he worked it loose, one finger and then the next, the way you take a pen back from a sleeping child." },
    { t: 'p', text: "He went down the ladder without using the third rung, which talked. It was a text, and then it was a list." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Eleven. Ainsley, Richard. Bader, Tom. Coyle, Fritz. Dunning, Hal. Eberhardt, Gene. Fenn, Marcus. Gault, Peter. Holcomb, Doug. Kessler, Ward. Marchetti, Sal. Tolan, Bryce. The desk will telephone at half past to be examined. Until then the source will turn this face down and not study it, as the desk cannot.", time: 'Tue 12:26 AM' }
    ] },
    { t: 'p', text: "He studied it. He took it out into the hall and studied it by the fire extinguisher in its glass box, in his socks, under every third light. At twelve-thirty exactly it rang, and he let it ring once, for form." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: '12:30 AM' }
    ] },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "“The desk has eleven minutes and eleven husbands.” She was on a stair; a door went somewhere below her and settled. “Tonight at six the house corporation dines at the house, and the pledge class serves. Mrs. Carrow has asked that each of us be able to say a guest’s husband’s name to his face without consulting a card. The desk does not consult cards. Begin.”" },
    { t: 'p', text: "“Mrs. Gault.”" },
    { t: 'p', text: "“Peter.”" },
    { t: 'p', text: "“Mrs. Kessler.”" },
    { t: 'p', text: "“Ward. Like a hospital. The desk remembers him by his ward.”" },
    { t: 'p', text: "“Mrs. Coyle.”" },
    { t: 'p', text: "“Fritz. The desk has been assured there is a Fritz. It will believe it when he is seated.”" },
    { t: 'p', text: "He went out of order, then backwards, then by the ones that sounded alike, Dunning and Holcomb, Bader and Tolan. She did not miss, and did not hurry, which was how he knew she would not. On Marchetti he tried “Sam,” to see, and she said “Sal,” in the voice of a woman correcting a typesetter, and on the eleventh, Mrs. Tolan, there was a very small sound on the stair. Not the honk. A cousin of the honk." },
    { t: 'p', text: "“Eleven. The desk is pleased with the desk. That is not for the record.” A page went over. “The source.”" },
    { t: 'p', text: "“Lowell walked a form across the hall for me today. To the dean’s office. I was going to carry it, and he took it out of my hand and walked it over in both hands, like a man carrying a cake to a table.”" },
    { t: 'p', text: "“Which form.”" },
    { t: 'p', text: "“A form.”" },
    { t: 'p', text: "She let that sit a second, as if she were turning it to the light. “The desk will not press. The desk notes that Professor Lowell has a sense of occasion.”" },
    { t: 'p', text: "“And Kelsey sold out of scotcheroos by twelve-fifteen.”" },
    { t: 'p', text: "“Define.”" },
    { t: 'p', text: "“Rice cereal. Peanut butter. Butterscotch and chocolate on top. Bree says if you have to ask, you’re not from the Midwest.”" },
    { t: 'p', text: "“The desk is from the Midwest. That is not a food, Kincaid. That is a coalition.”" },
    { t: 'p', text: "There was one more thing. He had been carrying it since ten, like a stone in a shoe on a walk he was otherwise enjoying." },
    { t: 'choice', id: 'e9c3_strickfile', style: 'dialogue', prompt: "*Two items filed. There is a third, and it came to him through her.*", options: [
      { tag: 'File it', text: "“Item. A Zeta Chi bought a brownie from Kelsey for twenty dollars and told her to ask about my hand.”",
        fx: { flag: { strickFiled: 'filed' }, log: "Tue Feb 23. Filed the brownie with the desk." },
        blocks: [
          { t: 'p', text: "“Item. A Zeta Chi bought a brownie from Kelsey for twenty dollars and told her to ask about my hand.”" },
          { t: 'p', text: "The line went quiet. It stayed quiet while the radiator at the far end of the hall knocked its three, and then its three again, and somebody behind a door turned over in a bed with a spring in it." },
          { t: 'p', text: "“**The desk will make a note of the date.**”" },
          { t: 'p', text: "And in the same breath, before he could hear anything else in it: “Is she all right.”" },
          { t: 'p', text: "“She didn’t like him.”" },
          { t: 'p', text: "“Good. The desk has always found her sound.” A page, turned with some force. “Item. The soup spoon travels away from the body. This evening a pledge sister defended the opposite position for nine minutes, with a diagram. The desk did not intervene. The desk is going to let the soup decide.”" },
          { t: 'p', text: "He laughed into his sleeve, for the doors." },
          { t: 'p', text: "“Whose side’s the soup on?”" },
          { t: 'p', text: "“The soup is a professional. It is on the side of the record.”" }
        ] },
      { tag: 'Keep it', text: "Leave it off the list.",
        fx: { flag: { strickFiled: 'kept' } },
        blocks: [
          { t: 'p', text: "He left it where it was. It was Kelsey’s story and she had told it well, with all the voices, and he would only be telling it worse." },
          { t: 'p', text: "“That’s the file,” he said." },
          { t: 'p', text: "“Then one more pass. Backwards, and the desk will not be told the wives.”" },
          { t: 'p', text: "“Richard.”" },
          { t: 'p', text: "“Ainsley.”" },
          { t: 'p', text: "“Ward.”" },
          { t: 'p', text: "“Kessler. The hospital.”" },
          { t: 'p', text: "They went down the list like that, the husbands first and the wives after, in the hall and on the stair, until there was nobody left to seat. “Bryce,” he said, last." },
          { t: 'p', text: "“Tolan,” said the desk, and he could hear that it was smiling and did not intend to be caught at it." }
        ] }
    ] },
    { t: 'p', text: "“Good night, Kincaid.”" },
    { t: 'p', text: "“Good night, Whitlock.”" },
    { t: 'beat', text: "*11:04*" },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, log: "Tue Feb 23. Call forty-three. Eleven husbands." } },
    { t: 'p', text: "He went back in and up the ladder, missing the third rung. She had taken the whole pillow in his absence, and when he got in she found his hand again without waking, the same one, and put it back where it had been, as if it had only been out on loan." }
  ],
  next: 'tack_porch'
});
