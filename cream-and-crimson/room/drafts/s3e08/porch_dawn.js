// S3E08 porch_dawn — "Brother Mahler". Group C (Opus). heat 0.
// Sat Feb 20, 6:55-7:30 AM, Jordan Avenue. EXTERIOR first (~150 words, before Wes is in frame; ruling 13): Zeta's new class on its porch
// in blazers after its night: Cole, Tanner, Juice with a sling under his blazer (Owen not among them: one clause, unexplained). Cole's new
// pin; a senior: "Brother Mahler." Cole looks at Lambda Nu's porch. e8c9_hand: lift a hand [canon] (Cole lifts two fingers off his cup;
// does not cross; cole.thaw +1, clamp 20) / nothing (Cole looks away first). Juice paid: Sully in a towel and a parka, ninety in fives into
// the good hand. "We're square. Don't come to my door." Sully says his number (eight: Sat Feb 20 is day eight on the canon count; the
// sheet's "Eight, tomorrow" is read as today's number, see report). "I know what day it is, man." Reid (ruling 7): last night's shirt,
// tie in pocket; "Brother Kincaid!" e8m7_brother (reidPin thanks|brother); the Feb 1 handshake; "Same night as ours. That's a good night
// for this street." Turning back: GIVE road "and you took the watch off, I've never seen that"; then "And somebody finally fixed your tie.
// I saw the pictures. That's a girlfriend knot, pal. Good for Arnett." Gone. No answer possible; the narration does not remark.
// 7:30 to Teter: Kelsey on the curb in Tori's scarf, a whistle on a lanyard, two coffees.
// Audit: Cole does not cross and says nothing; no Library; reid.radar 7; Wes builds nothing; Kelsey not in earshot.
PART('porch_dawn', {
  title: "Brother Mahler",
  location: "Jordan Avenue · Zeta Chi’s porch, then Lambda Nu’s",
  time: 'Sat Feb 20, 2010 · 6:55 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "At five to seven the sky over Jordan Avenue was just going from black to the color of dishwater. The doors of Zeta Chi opened and its new class came out onto the portico in blazers, slowly, the way men come out of a building after a long night in it." },
    { t: 'p', text: "There were not many of them. Tanner Hollis, with his collar open and his hair flat on one side. Juice Park, with his left arm in a sling under the blazer, the empty sleeve pinned across his chest like a flag on a holiday. Owen Renner was not among them, and nobody on that porch said so. And Cole Mahler, last, with a coffee in a paper cup and a small gold pin on his lapel that had not been there yesterday." },
    { t: 'p', text: "A senior in shirtsleeves came out behind him and clapped him on the shoulder hard enough to slop the coffee." },
    { t: 'p', text: "“Brother Mahler.”" },
    { t: 'p', text: "Cole let it land. Then he looked across the street, for a second, at the porch of the house opposite." },
    { t: 'p', text: "Wes was on that porch. He had slept on the couch off the kitchen under somebody’s fleece blanket and woken at six with the pin still on the coat across the chair. Now he was on the top step in a sweatshirt with a coffee, his overnight bag at his feet, waiting for it to be late enough to drive to Teter." },
    { t: 'p', text: "Across sixty feet of street, Cole Mahler was looking at him. They had graduated in the same class in Carmel, and at Christmas, at Mass, Cole had taken his hand at the peace. Neither of them had a hand free now that was not holding something hot." },
    { t: 'choice', id: 'e8c9_hand', style: 'action', prompt: "*Cole Mahler, across the street, with a new pin.*", options: [
      { tag: 'Lift a hand', text: "Lift a hand.",
        fx: { flag: { coleLook: 'hand' } },
        blocks: [
          { t: 'p', text: "Wes took his hand off the cup and lifted it. Not a wave. Just the hand, up, open, the way you acknowledge a car that has let you out." },
          { t: 'p', text: "Cole looked at it for a long moment. Then, without moving anything else, he lifted two fingers off the side of his coffee cup, and held them there, and put them back." },
          { t: 'p', text: "He did not cross. He did not say anything. He went back inside with the others, and the door shut behind him." },
          { t: 'if', cond: "(s['cole.thaw'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'cole.thaw': 1 } } } ] }
        ] },
      { tag: 'Nothing', text: "Nothing.",
        fx: { flag: { coleLook: 'none' } },
        blocks: [
          { t: 'p', text: "Wes held the cup and did nothing, and held the look, because it was not his to drop." },
          { t: 'p', text: "Cole dropped it first. He looked down at his coffee as if something had floated to the top of it, and turned, and went back inside with the others, and the door shut behind him." }
        ] }
    ] },
    { t: 'p', text: "Juice did not go in." },
    { t: 'p', text: "He came down Zeta’s steps one-handed, holding the rail, and crossed Jordan Avenue in the middle, in his blazer and his sling and his glasses, with the walk of a man doing arithmetic. He stopped on the sidewalk at the foot of Lambda Nu’s walk and did not come up it." },
    { t: 'p', text: "Behind Wes the front door opened, and Sully came out." },
    { t: 'p', text: "Sully was in a towel, and a parka zipped to the chin over the towel, and flip-flops, with the brace on over all of it, and his wet hair steaming in the cold. He had a fold of bills in his fist. He had evidently been watching from a window, straight out of the shower, and did not care who knew it." },
    { t: 'p', text: "He went down the walk through the snow and counted it into Juice’s good hand, out loud, in fives." },
    { t: 'p', text: "“…seventy-five. Eighty. Eighty-five. Ninety.”" },
    { t: 'p', text: "Juice closed his hand on it and did not count it again. He looked at Sully for a second, at the towel and the wet red hair, and something went across his face that he did not let stay there." },
    { t: 'p', text: "“We’re square,” Juice said. “Don’t come to my door.”" },
    { t: 'p', text: "It was kind. It was as kind as Juice knew how to make it, and both of them heard that it was." },
    { t: 'p', text: "Sully nodded. Then, because it was what he said now, to whoever needed it: “Eight.”" },
    { t: 'p', text: "“I know what day it is, man.”" },
    { t: 'p', text: "Juice went back across the street in the middle, carefully, and Sully came up the walk with his flip-flops full of snow and went in without a word, and the door banged." },
    { t: 'card', kind: 'time', text: "7:20 AM" },
    { t: 'p', text: "The next one across the street was Reid." },
    { t: 'p', text: "He came down Zeta’s steps two at a time, in last night’s shirt with his tie stuffed in his trouser pocket and one end hanging out, golden and wrecked and pleased with the whole world. He saw Wes from the middle of the street and put both arms up." },
    { t: 'p', text: "“*Brother Kincaid!*”" },
    { t: 'choice', id: 'e8m7_brother', style: 'dialogue', prompt: "*Reid Halloran, in the middle of Jordan Avenue, delighted.*", options: [
      { tag: 'Plain', text: "“Thanks, Reid.”",
        fx: { flag: { reidPin: 'thanks' } },
        blocks: [
          { t: 'p', text: "“Thanks, Reid.”" },
          { t: 'p', text: "“Don’t thank me, I didn’t do anything, I was across the street doing my own thing.” He came up the walk." }
        ] },
      { tag: 'Return it', text: "“Brother Halloran.”",
        fx: { flag: { reidPin: 'brother' } },
        blocks: [
          { t: 'p', text: "“Brother Halloran.”" },
          { t: 'p', text: "Reid laughed, delighted, the whole laugh, with his head back. “*Look* at you. One night and he’s *fluent.*” He came up the walk." }
        ] }
    ] },
    { t: 'p', text: "He shook Wes’s hand the way he had on the first of February, on this street: not a slap, not a grip contest, a man’s hand held a beat longer than it had to be, meaning it." },
    { t: 'p', text: "“Same night as ours,” Reid said. “That’s a good night for this street.” He let go and looked at Wes in the gray light with real pleasure, the kind he had never had to fake. “Congratulations, pal. You earned that one twice.”" },
    { t: 'p', text: "Then he was already turning, already halfway down the walk, and he said the rest over his shoulder, cheerfully, as an afterthought." },
    { t: 'if', cond: "f.watchRitual === 'tack'", then: [
      { t: 'p', text: "“And you took the watch off. I saw that. I’ve never seen that.”" }
    ] },
    { t: 'p', text: "“And somebody finally fixed your tie. I saw the pictures. That’s a girlfriend knot, pal.” He pointed at Wes from the street, grinning. “Good for Arnett.”" },
    { t: 'p', text: "And he went back across Jordan Avenue in the middle, and up Zeta’s steps two at a time, and in." },
    { t: 'card', kind: 'time', text: "7:30 AM" },
    { t: 'p', text: "Wes put the bag in the Accord and drove to Teter." },
    { t: 'p', text: "She was on the curb when he turned in, forty minutes early for her own appointment, in Tori’s sky-blue-and-yellow scarf, with a whistle on a lanyard and two coffees in a carrier. She saw the car and blew the whistle once, short, at him, like a referee calling a foul on a whole street." },
    { t: 'p', text: "He rolled the window down." },
    { t: 'p', text: "“Morning, captain.”" },
    { t: 'p', text: "“You’re *early,* bud.” She came round to the passenger side with the coffees. “I was gonna yell at you. I had a whole thing.”" },
    { t: 'set', fx: { log: "Sat Feb 20. Dawn on Jordan Avenue. Brother Kincaid, both sides of the street." } }
  ],
  next: 'franklin_day'
});
