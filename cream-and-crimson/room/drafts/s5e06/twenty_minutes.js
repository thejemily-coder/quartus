// S5E06 twenty_minutes — cap 1,000. Group D. Sat Jul 31, 2010, 9:05 PM EDT. Carmel: the Kincaid kitchen. Nora (16) and Ellen are back from
//   a Butler visit; Ellen is on the phone to Maggie in the den (heard only as a rhythm). Teddy (12) with his clipboard. Jim offstage.
// Family framing only: Nora's crush is a crush, seen from a brother's distance; Teddy and Nora never near any sexual framing.
// Callbacks used (CALLBACK PLAN rows only): "It's twenty minutes from Mom." (new, Nora); "It's the guy with the light meter. That's all you
//   get." (S5E05; Wes knows and keeps it; not re-said); *this one. why?* (Dale's; unanswered); Teddy's sheets (13 = 328; vacated in 22).
// Nora's two looks: the one that ended the Fourth's argument about the potato salad (to Teddy); half a second, a receipt (to Wes).
// E5 READ (P18): s5e5Sheet (ask | leave; REAL = ask). ONE if-block: Nora's line about Dale's sheet; both written.
//   s5e5Drive (drive | radio | mirror; REAL = radio): one clause after "It was a receipt." (the Monon pool, Tue Jul 13); all three written.
//   Nora's line avoids the spent "Get in line, pal." (S1E10).
// m4 s5e06m4_lifeguard (true | days | quiet) -> s5e6Lifeguard. nora.trust +1 (any; cap 25).
// NEVER: the boy's name; "Eli"; a lifeguard existing; Ellen on Caroline; anything about Friday's Speedway.
PART('twenty_minutes', {
  title: "Twenty Minutes",
  location: "Carmel · the Kincaid kitchen",
  time: 'Sat Jul 31, 2010 · 9:05 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "There was a folder on the counter with a bulldog on it, a glossy one, the dog wearing a spiked collar and an expression of great personal confidence. Under the folder was a campus map with a route traced on it in green felt-tip, the admissions building to the library to something circled twice and labeled ***DINING (ASK)***. From the den came Ellen’s voice on the telephone to Maggie, too far off for words, only the shape of it: up, and level, and up, and a pause where Maggie was being allowed to say something, and then level again for a long time. It was the voice of a woman who had been walked round a university since nine in the morning by a sophomore going backward, and had views." },
    { t: 'p', text: "Nora was at the island eating cereal for supper, which was allowed in the house on any day that had contained a campus tour. She had the D40 beside the bowl with the strap wound round it." },
    { t: 'p', text: "“How was it?”" },
    { t: 'p', text: "She thought about it with the spoon in her mouth. Then she took it out." },
    { t: 'p', text: "“It’s nice,” Nora said. “It’s twenty minutes from Mom.”" },
    { t: 'p', text: "She said it in one flat line, and went back to the cereal, and he understood that it was the whole of the case, for and against, both sides argued and the jury sent home. Twenty minutes was close enough to come back for laundry. Twenty minutes was close enough that nobody would ever have to come and get you, because they could simply drive over." },
    { t: 'p', text: "He turned the camera round on the counter and she let him. She had taken forty-one frames at Butler. All forty-one were of the stone steps up to the bell tower, from the bottom, from the top, from halfway with a shadow across them, from flat on the ground with the steps going up out of the picture like a ladder." },
    { t: 'p', text: "“You went to a college and photographed a staircase.”" },
    { t: 'p', text: "“It was the best thing there.” She took the camera back. “Everything else had a guide in front of it.”" },
    { t: 'p', text: "Teddy came in from the hall with the clipboard. Not the one on the nail by his window; the other one, the working one, with a pen on a string taped to the clip so it could not be borrowed. He had the look he got before Part Four of anything." },
    { t: 'p', text: "“I’ve been building a file,” he said, to Wes, as if Nora were a piece of furniture he had been asked to describe. “Wednesday the fourteenth and Thursday the twenty-second. The Monon Center. The fence by the deep end. Both times.” He turned a page. He had times. “Ask her about the lifeguard.”" },
    { t: 'p', text: "There was no lifeguard. There was a boy behind the counter at Merriman’s with a gray cardigan in July and ink on two of his fingers and a light meter on a cord, and Wes knew that, because he had been told in a car on Main Street exactly that much and not one syllable more, and Teddy knew none of it. Nora’s spoon had stopped. Her ears had not gone red yet, but they were considering it." },
    { t: 'choice', id: 's5e06m4_lifeguard', style: 'dialogue', prompt: "*Teddy: “Ask her about the lifeguard.”*", options: [
      { tag: 'True', text: "“There’s no lifeguard, Ted.”",
        fx: { flag: { s5e6Lifeguard: 'true' }, log: "Sat Jul 31, the kitchen. Teddy wanted me to ask Nora about 'the lifeguard.' I told him there's no lifeguard." },
        blocks: [
          { t: 'p', text: "“There’s no lifeguard, Ted.”" },
          { t: 'p', text: "Teddy looked at him with real betrayal, and then, because he was twelve and had been raised in this house, with real interest. “Then who’s at the fence?” He uncapped the pen on its string. “How do you know there’s no lifeguard? Did you ask? Is that in writing?”" }
        ] },
      { tag: 'Days', text: "“How many days is it now?”",
        fx: { flag: { s5e6Lifeguard: 'days' }, log: "Sat Jul 31, the kitchen. Teddy wanted me to ask Nora about 'the lifeguard.' I asked him how many days were left on his countdown instead." },
        blocks: [
          { t: 'p', text: "“How many days is it now?”" },
          { t: 'p', text: "“Three hundred and twenty-eight. I don’t put it up till bed. That’s the rule.” It was out before he could stop it; a number asked for was a number given. Then his eyes narrowed. “That’s a change of subject. I know what that is. I want it entered that you changed the subject.”" }
        ] },
      { tag: 'Quiet', text: "Say nothing. Hand Nora the bread.",
        fx: { flag: { s5e6Lifeguard: 'quiet' }, log: "Sat Jul 31, the kitchen. Teddy wanted me to ask Nora about 'the lifeguard.' I didn't say anything. I handed her the bread." },
        blocks: [
          { t: 'p', text: "Wes said nothing at all. He reached past Teddy for the bread box and took out the loaf and set it down at Nora’s elbow, beside the cereal, as if that were what she had asked for." },
          { t: 'p', text: "Nora looked at the bread. Then she took a slice and buttered it, to the edges, slowly, and ate it with the cereal, which made no sense, and which was the most eloquent thing anybody in the kitchen had done all day. Teddy watched the knife go round. “That’s not an answer,” he said. “That’s toast.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['nora.trust'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'nora.trust': 1 } } } ] },
    { t: 'p', text: "Nora put down the spoon. She turned on her stool and looked at Teddy." },
    { t: 'p', text: "It was the look that had ended the argument about the potato salad on the Fourth, with the whole table watching. It did not have anything in it, particularly. It simply went on for a while, until whoever it was pointed at had arrived at a decision about their own life." },
    { t: 'p', text: "Teddy closed the clipboard. “I’m reopening it in August,” he said, with dignity, and left, and they heard him go up, and the fourth stair said something under him." },
    { t: 'p', text: "Then Nora looked at Wes. That was a different look entirely, and it lasted about half a second, and he knew what it was because he had heard her name it once, at supper on the Third, to someone else, over a camera screen. It was a receipt." },
    // E5 READ (P18): s5e5Drive. What else the receipt covered; one if-chain; all three written.
    { t: 'if', cond: "f.s5e5Drive === 'radio'", then: [
      { t: 'p', text: "It covered tonight, and it covered a Tuesday at the Monon pool: two notches of radio on the way past a chain-link fence, so that the car would not sound like a car with two people in it thinking. She had never said a word about the radio. This was the word." }
    ], else: [
      { t: 'if', cond: "f.s5e5Drive === 'mirror'", then: [
        { t: 'p', text: "It covered tonight, and it covered a Tuesday at the Monon pool: one look in the mirror at the end of a chain-link fence, which she had seen him take and had let him have. She had never said a word about the mirror. This was the word." }
      ], else: [
        { t: 'p', text: "It covered tonight, and it covered a Tuesday at the Monon pool: his eyes kept on the road the whole length of a chain-link fence. She had never said a word about the fence. This was the word." }
      ] }
    ] },
    { t: 'p', text: "On the cork board by the wall phone, among the pizza magnets and the fall calendar for the high school, was Dale’s index sheet from Merriman’s, with frame thirty-one still ringed in red grease pencil and ***this one. why?*** still in the margin in his square capitals. Dale had sent it home with her on Friday. Nora said that was Dale’s way of raising his voice. She had pinned it up where the whole house could ask her, which was as good as not answering it in front of all of them." },
    // E5 READ (P18): s5e5Sheet (ask | leave). Nora's line about the sheet; one if-block; both written.
    { t: 'if', cond: "f.s5e5Sheet === 'leave'", then: [
      { t: 'p', text: "He did not look at it. He made a point of not looking at it, and she watched him make the point. “You can look,” Nora said, and rinsed the bowl. “It doesn’t bite.”" }
    ], else: [
      { t: 'p', text: "She saw where his eyes had gone. “Dale still wants to know why,” Nora said, and rinsed the bowl. “So do you. He asked first.”" }
    ] },
    { t: 'p', text: "She took the camera and went up. On the board in the front hall, in the exact middle, the purple box with the ten digits in it and ***NO NAME*** underneath was still there, two and a half weeks old now. Nobody had wiped it. Every person in the house had walked past it twice a day, and nobody had so much as smudged a corner." },
    { t: 'p', text: "At twenty to ten Teddy came back down in his pajamas, without the clipboard, and went to the refrigerator with the orange marker. He did not look at Wes. He took down the old sheet, put up the new one, and squared it, and wrote it in his own hand, pressing hard:" },
    { t: 'p', text: "***13 = 328 DAYS.***" },
    { t: 'p', text: "Then the pantry door: ***TO BE VACATED IN 22 DAYS.*** He capped the marker and went back up. The fourth stair said the same thing as before." }
  ],
  next: 'yearbook'
});
