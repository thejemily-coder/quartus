// S3E08 read_steps — "Three" (Group D). Sun Feb 21, 3:50-4:10 PM, the Read Center steps; phone 4:20 PM. Wes, Ruth Ann; Hannah (text). heat 0.
// RUTH ANN USES NO CONTRACTIONS ANYWHERE. "It is three." (the amount: nine in September, four on Jan 8; s2e08 / s3e01 bio).
// The salt (verbatim): "You are a person who does the second thing without mentioning the first. My roommate has noticed it too. I am not
// telling you that for any reason." Her roommate is not named. She does not say why she is telling him. Wes neither confirms nor denies the
// February salt. Major e8c14_three (ruthThree two|thanks|bag); fixed ruthann.bond +1 (clamp; S3 stop 13).
// Hannah, 4:20 PM, light: "heard you won a t-shirt." Phone minor e8m10_shirt (shirtReply good|ruthann); she ends on "monday". No scarf.
// Seam: top_row ends with the team photo and the gloved wave; teter_sunday is 9:40 PM. Hannah's text is the only phone between.
PART('read_steps', {
  title: "Three",
  location: "Read Center · the front steps",
  time: 'Sun Feb 21, 2010 · 3:50 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Kelsey had gone off with Lindsay and Tori to argue about the light in the photographs, and Teo had gone to start dinner, and the ball bag was Bernie’s, and Bernie lived at Read. So he carried it to Read. It was a mesh sack with six balls in it, and it swung against the back of his knee the whole way along Seventh Street, and it was on his way to nothing." },
    { t: 'p', text: "Ruth Ann walked beside him on the building side of the sidewalk with the T-shirt folded over her forearm like a waiter’s towel. She had folded it in thirds in the gym, on the bleachers, before she would let anyone hug her a second time. She did not say anything for two blocks. That was usual. He had walked with her enough to know that two blocks was nothing; two blocks was her getting the words into order." },
    { t: 'p', text: "At Read she went up two of the steps and turned round on the second one, which made her a head taller than he was. She had done that once before, on other steps, in January. He thought she probably knew that." },
    { t: 'p', text: "“It is three,” Ruth Ann said." },
    { t: 'p', text: "He stood at the bottom with Bernie’s balls against his leg." },
    { t: 'p', text: "“You asked me in January what would get it there. I said more of this, and less of me noting it.” She looked at the T-shirt on her arm, and then at him. “I have noted it anyway. It was a team.”" },
    { t: 'p', text: "Three. It had been nine in September. It had been four in January, on other steps. He did not know what the unit was. He had never known. He had only ever known that she counted it honestly, and told him when it moved, and that it had never once moved because he asked it to." },
    { t: 'p', text: "“There was salt on the nursing building steps on the eighth of January,” she said. “You put it there. I watched you do it, corner to corner. On Monday, after the snow, there was salt on the same four steps before seven o’clock in the morning, and nobody from the grounds had been by yet, and you have not said one word about it.”" },
    { t: 'p', text: "He did not say one word about it now." },
    { t: 'p', text: "“You are a person who does the second thing without mentioning the first.” She said it as she said everything, as if it had been weighed on a kitchen scale and found to be the weight on the label. “My roommate has noticed it too. I am not telling you that for any reason.”" },
    { t: 'p', text: "A girl came out of the doors behind her with a laundry bag and went round them both, and down, and away toward the dining hall. Ruth Ann waited until she was gone. She did not add anything. She stood on the second step with the shirt on her arm and her hands still, and waited to see what he would do with it, the way a nurse waits after she has asked where it hurts." },
    { t: 'choice', id: 'e8c14_three', style: 'dialogue', prompt: "*Three. She has given you the number. She has given you something else besides, and said it was for no reason.*", options: [
      { tag: 'Ask', text: "“What gets it to two?”",
        fx: { flag: { ruthThree: 'two' }, log: "Asked Ruth Ann what gets it to two." },
        blocks: [
          { t: 'p', text: "“What gets it to two?”" },
          { t: 'p', text: "She thought about it. She took it seriously, as she took every question, even the ones that were half a joke; he had meant it about three-quarters, and she answered the three-quarters." },
          { t: 'p', text: "“I do not know yet. I will tell you when I do.” She shifted the T-shirt to the other arm. “I do not think it is a thing you do.”" }
        ] },
      { tag: 'Thanks', text: "“Thank you for telling me.”",
        fx: { flag: { ruthThree: 'thanks' }, log: "Thanked Ruth Ann for telling him." },
        blocks: [
          { t: 'p', text: "“Thank you for telling me.”" },
          { t: 'p', text: "“You are welcome.” She considered that, and then the thing under it, and decided to say that too. “It was not easy to say, and I said it anyway.” A small, precise nod, to herself. “I am noting that about myself.”" }
        ] },
      { tag: 'Carry', text: "Say nothing. Carry her bag up the steps.",
        fx: { flag: { ruthThree: 'bag' }, log: "Said nothing. Carried Ruth Ann's bag up the steps." },
        blocks: [
          { t: 'p', text: "He said nothing. He went up the steps past her, and took the canvas bag off her shoulder on the way, her court shoes and her water bottle and a nursing text with a bread bag over it against the weather, and carried it to the top with Bernie’s balls, and held the door." },
          { t: 'p', text: "She came up after him. At the door she took the bag back from him by its strap, without hurry." },
          { t: 'p', text: "“That is also an answer,” Ruth Ann said." }
        ] }
    ] },
    { t: 'if', cond: "(s['ruthann.bond'] || 0) < 13", then: [ { t: 'set', fx: { stat: { 'ruthann.bond': 1 } } } ] },
    { t: 'p', text: "She took Bernie’s balls from him at the door, which she said was the correct procedure, since he was not a resident and she was. She did not say goodbye. She said, “Thank you for the walk,” and went in with the sack in one hand and the T-shirt over her arm, and the door swung to on its closer behind her, slowly, the way doors in that building did." },
    { t: 'p', text: "He went back along Seventh with his hands in his pockets. The light was going early and gold down the length of the street, and the sidewalks were dry for the first time in a week." },
    { t: 'card', kind: 'time', text: "4:20 PM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "heard you won a t-shirt. any injuries?", time: 'Sun 4:20 PM' }
    ] },
    { t: 'p', text: "Nursing was a small school. He stopped at the corner of Seventh and Jordan to answer it, with the walk sign going and going." },
    { t: 'choice', id: 'e8m10_shirt', style: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', time: 'Sun 4:21 PM', prompt: "*It is not Monday. She wrote anyway.*", options: [
      { tag: 'Light', text: "“it’s a good t-shirt.”", sms: "it’s a good t-shirt.",
        fx: { flag: { shirtReply: 'good' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "they always are. stay boring. monday.", time: 'Sun 4:23 PM' }
          ] }
        ] },
      { tag: 'Credit', text: "“ruth ann served it out.”", sms: "ruth ann served it out.",
        fx: { flag: { shirtReply: 'ruthann' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "two underhand. i heard. good for her. face ok? monday.", time: 'Sun 4:23 PM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "Monday. He put the phone away and crossed on the last of the walk sign." },
    { t: 'set', fx: { log: "Sun Feb 21. Ruth Ann said three." } }
  ],
  next: 'teter_sunday'
});
