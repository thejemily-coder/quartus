// S6E06 daylight — "Daylight" — TIER-1 ★ (sc 13; Group B; target ~1,100 canon path). Heat 0.
// Fri Oct 8, 2010, 12:10–1:05 PM. A diner on Kirkwood (unnamed): a counter, a pie case. S6E06-10: one lunch in daylight, just the two of them;
//   their first plain daytime thing; STILL NO ANSWER ("I'm still thinking.").
// Plus-one rule: Kasia and Bernie are NOT here (Kappa Rho's Friday lunch is on the row, one clause). No Zetas. No names of Caroline or Reid.
// Piper knows WHO by sight and assumes "can't" means not at all; she does NOT deduce anything physical. Nothing about the weekend is planned.
// Kansas (Sun Oct 3): Biffle won, Johnson second. Needle-drop: Bruno Mars, "Just the Way You Are" (one clause, the diner's radio).
// m14 s6e06m14_lunch -> s6Daylight (him|split|her). "It's on the books. In pencil." is her own Brickyard-debt line (Aug 14), reused knowingly, on *her* only.
// Opens on her 11:02 text. sc 14 must not refer to this lunch.
PART('daylight', {
  title: "Daylight",
  location: "Bloomington · a diner on Kirkwood",
  time: 'Fri Oct 8, 2010 · 12:10 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "lunch. kirkwood. the place with the pie case. i'm buying or you are, we'll see.", time: 'Fri 11:02 AM' }
    ] },
    { t: 'p', text: "The place with the pie case was a diner at the east end of Kirkwood. It had a counter with eleven stools and a glass case beside the register in which four pies turned slowly under a light, as though for sale by auction. The waitress called everybody *hon*, and it was plain that she had done so since before the people she said it to were born. A radio on the shelf over the coffee machine was playing the Bruno Mars song that had been on every radio in Indiana for two weeks." },
    { t: 'p', text: "Piper was already in a booth, facing the door. She had the red jacket on and a menu standing open in front of her that she was not reading. When he came in she lifted two fingers off the table. She did not wave." },
    { t: 'p', text: "He looked the room over once on his way to her. He could not have stopped himself. It was Friday noon, and Kappa Rho ate Friday lunch at its own table, on the row. Nobody from Zeta would cross Kirkwood for a tuna melt. Two girls in Sig Theta letters were at the counter. They nodded to Piper and went back to their fries. That was the entire audience. He sat down." },
    { t: 'p', text: "“You cased it,” Piper said." },
    { t: 'p', text: "“Habit.”" },
    { t: 'p', text: "“I know. I picked a place where it would come up empty. Eat something.”" },
    { t: 'p', text: "They ordered. She had a grilled cheese and he had a club sandwich, and the waitress brought a plate of fries that neither of them had asked for and set it in the middle. “You’ll want them, hon,” she said, to the table generally." },
    { t: 'p', text: "They were easy. He noticed it some minutes in, as a man notices that a noise has stopped. It was noon. There was a window beside them with the whole street in it. Nothing was scheduled for afterward, and neither of them was watching a clock or a stair. She talked and he ate." },
    { t: 'p', text: "She gave him Kansas. Biffle had won it and Johnson had run second, and she had lost five dollars to a sister who knew nothing about racing and had picked by the color of the car. Piper held that it had been decided on fuel, and she had opinions about who had blinked. She drew the pit sequence for him on a napkin with a fry. He understood about a third of it. She could tell which third, and went back over the rest without making him ask." },
    { t: 'p', text: "She gave him Monday at the station. She had cut eleven station IDs and thrown out nine." },
    { t: 'p', text: "“I asked a guy a hypothetical,” she said. “Between takes. A sophomore, very serious, wears his headphones like a scarf. I got a useless answer.” She turned her water glass a quarter turn. “It was the right useless answer.”" },
    { t: 'p', text: "He did not ask what the hypothetical had been. He picked up his sandwich." },
    { t: 'p', text: "“You didn’t ask,” Piper said." },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Mark it,” she said, to the napkin. Then she picked up a fry and pointed it at him. She looked at him properly. Under a window at noon, that was different from being looked at under a lamp. “You look like you had a week.”" },
    { t: 'p', text: "He thought about what was true and was his to give. There turned out to be some." },
    { t: 'p', text: "“A friend of mine had a doctor’s appointment Monday that could have gone two ways,” he said. “It went the good way. Same as before. I was in the waiting room. I didn’t know how much I’d been carrying that until about ten-thirty.”" },
    { t: 'p', text: "“Good.” She meant it. She let it be good for a second before she went on. “That’s Monday. You don’t look like Monday.”" },
    { t: 'p', text: "“I had a bad lunch on Wednesday.”" },
    { t: 'p', text: "He did not say where. He did not say whose table, or who had told what story at it, or who had sat through the story with her hands in her lap. He said five words and reached for his water." },
    { t: 'p', text: "Piper looked at him a second longer than the answer needed. He could see her set it down beside something she already had. She had a porch, and ninety seconds, and a camel coat. She had a sentence from a sidewalk with the word *can’t* in it. Now she had a bad lunch. He watched her put it together. It came out a sad, simple shape. A man had sat near something and had not been able to have it. He let her build it. Every piece of it was true. It was the same shape he had given Tack." },
    { t: 'p', text: "“Copy,” Piper said." },
    { t: 'p', text: "She reached across and took the pickle off his plate and ate it in two bites, looking out the window. She was not consoling him. She was levying a tax." },
    { t: 'p', text: "The waitress put the check face down between them, exactly on the center line of the table. She had been doing that for a long time too." },
    { t: 'choice', id: 's6e06m14_lunch', style: 'action', prompt: "*i’m buying or you are, we’ll see.* The check is on the center line.", options: [
      { tag: 'Take it', text: "Take the check.",
        fx: { flag: { s6Daylight: 'him' }, log: "Fri Oct 8. Lunch with Piper at the diner on Kirkwood, in daylight. I paid." },
        blocks: [
          { t: 'p', text: "He put his hand on it first." },
          { t: 'p', text: "“You texted me,” Piper said." },
          { t: 'p', text: "“You brought fries on Saturday. This is the same fries.”" },
          { t: 'p', text: "She thought that over. She found that it held. “Okay. But I’m tipping. You tip like somebody’s father.”" },
          { t: 'p', text: "She put three ones under the ketchup. He paid at the register beside the pies." }
        ] },
      { tag: 'Split it', text: "Split it down the middle.",
        fx: { flag: { s6Daylight: 'split' }, log: "Fri Oct 8. Lunch with Piper at the diner on Kirkwood, in daylight. We split the check." },
        blocks: [
          { t: 'p', text: "He turned it over and read it and put down half, to the quarter." },
          { t: 'p', text: "“Even,” Piper said. She counted out her half beside his, and squared the two stacks with one finger so that they touched. “I can work with even. Even’s a thing I can score.”" },
          { t: 'p', text: "They left the two stacks on the center line where the check had been." }
        ] },
      { tag: 'Let her', text: "Leave it for her.",
        fx: { flag: { s6Daylight: 'her' }, log: "Fri Oct 8. Lunch with Piper at the diner on Kirkwood, in daylight. She paid, and put it on the books in pencil." },
        blocks: [
          { t: 'p', text: "He left his hands where they were. Piper waited a beat to be sure, and then pulled the check to her side with one finger, like a card." },
          { t: 'p', text: "“It’s on the books,” she said. “In pencil.”" },
          { t: 'p', text: "He knew the line. She had said it to him in August, by a sleeping pig, about a race he still owed her. She knew that he knew it. Things that she wrote in pencil had a way of staying written." },
          { t: 'p', text: "“What do I owe?”" },
          { t: 'p', text: "“A club sandwich and a Brickyard. I’m not collecting. I just like knowing where it’s parked.”" }
        ] }
    ] },
    { t: 'p', text: "Out on the sidewalk it was bright and nearly warm, and Kirkwood was full of people with an hour to kill. A bus went by. Two Lambda Nu sophomores were across the street outside the bookstore. He did not move away from her, and she did not notice him not moving. She had noticed, he thought, and filed it." },
    { t: 'p', text: "She did not kiss him. She did not stand a careful yard off either, like a girl who was nobody’s business. She zipped the red jacket and knocked her shoulder into his arm, once, solidly. He had seen her do the same to a soundboard that was working." },
    { t: 'p', text: "“I’m still thinking,” Piper said. “Don’t ask me Monday.”" },
    { t: 'p', text: "“I wasn’t going to ask you Monday.”" },
    { t: 'p', text: "“I know. I’m saying it so I don’t ask myself.”" },
    { t: 'p', text: "She went up Kirkwood toward the station with her hands in the jacket pockets and DOUG across her back, getting smaller. She did not look around. He stood outside the diner with the bell on its door still moving behind him." },
    { t: 'p', text: "It had been a nice hour. He turned the phrase over. Nobody had lied in it. Nobody had gone up a back stair or come down one. It had been lunch. He stood there with it on the sidewalk in the sun. He did not know what you did with a nice hour." }
  ],
  next: 'eye_on_her'
});
