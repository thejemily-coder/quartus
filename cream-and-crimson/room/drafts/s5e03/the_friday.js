// S5E03 the_friday — "The Friday" — Mon Jun 7, 2010. The site, 4:10 PM EDT (crew staying late on a pour); the Kincaid den and kitchen, 6:30 PM;
// the back step, 8:40 PM. Group E. Cap 1,400.
// He asks Jim for Friday at the crew truck, in front of nobody, i.e. in front of Walt; does not say where. Jim, the site copy of the schedule:
// "Take it. You'll make it up Saturday." Walt, coiling a cord, not looking up: "Son." (third use; it means what it meant). Jim asks nothing.
// fatherSon +1. s5JimFriday.
// Teddy's slide three: the S5E01 PAGE names part three RESPONSIBILITY (part one was SAFETY), so the slide is PART THREE: RESPONSIBILITY
// (sheet/bible "SAFETY" overruled by never-contradict). Orange board line; Nora's laptop on the big TV; yardstick; the new phone announced
// today in California, "which makes the old ones cheaper, which is economics." Jim: "Hm." Teddy records it. m8 s5e03m8_slide. s5TeddySlide 3.
// Ellen at the bills (SEED ONLY, the Kincaids ask): the AT&T envelope thicker than usual; turned over once, weighed, set on the weekend stack
// UNOPENED. Wes sees from the sink. Nothing said. Teddy's handout (appendix: WES IS EXPENSIVE) on the same counter; the rhyme not underlined.
// Hannah's text (Sun), reread on the back step: the swap died; days; monday exists; side door after nine. His reply, one word (Sun).
// NEVER: a parent asking about Kelsey; Ellen opening the bill; Chicago said to a parent; the Cup or parade on a slide; Hannah's swap explained beyond her text.
// Flags: s5JimFriday, s5EllenBillSeed, s5HannahRotation, s5TeddySlide3 (renamed from s5TeddySlide = 3: flag collision; precedent s5TeddySlide2), s5e3Slide.
PART('the_friday', {
  title: "The Friday",
  location: "Noblesville · the clinic site",
  time: 'Mon Jun 7, 2010 · 4:10 PM EDT',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The trucks had been promised for noon and came at two, so at ten past four the whole crew was still on the east wing, and the pour was still going, and the air over the slab shook with the heat coming off it. Walt had said nobody went home till it was floated. Nobody had argued. You did not argue with a pour. It did not care what time it was." },
    { t: 'p', text: "His father’s Audi was on the shoulder. His father was at the crew truck in the old black oiled boots, reading the schedule taped inside the door, which was the site copy. The other copy, page two of Wes’s own, was still on the desk at home under the lamp, squared to the edge. Nobody had mentioned that one either." },
    { t: 'p', text: "Wes went over with his gloves in his hand. Nobody was at the truck but his father, which on a site meant his father and Walt, who was ten feet off coiling an extension cord over his elbow in long, exact loops." },
    { t: 'p', text: "“I need Friday,” Wes said. “The eleventh. If I can have it.”" },
    { t: 'p', text: "He did not say what for. He had thought about what he would say if he was asked, all the way across the gravel, and had nothing ready, and found when he got there that he was not going to be asked." },
    { t: 'p', text: "His father ran a finger down the schedule to the week, and stopped, and looked at the line for a moment the way he looked at a film on a light box." },
    { t: 'p', text: "“Take it,” he said. “You’ll make it up Saturday.”" },
    { t: 'p', text: "That was all. He did not ask where. He did not ask who, or why a man who had not missed a day in three weeks needed a Friday in the middle of June. He went back to the schedule, as though there had been a second thing on it he wanted to read." },
    { t: 'p', text: "Walt did not look up from the cord. He made one more loop, and tucked the end through, and hung the coil on the truck’s rack." },
    { t: 'p', text: "“Son,” he said." },
    { t: 'p', text: "Three times now. The first time it had been a verdict, and the second a sentence commuted. This one was just the word, set down where Wes could find it, the way a man leaves a tool where the next man will need it." },
    { t: 'p', text: "He went back to the slab. Beto was on his knees at the edge of the pour with a hand float, and looked up at him, and at the crew truck behind him, and back down at the concrete." },
    { t: 'p', text: "“Doc,” he said. It was a whole sentence. It said that he had seen a man ask his father for something in front of Walt, and get it, and come back to work, and that this was the correct order for those things." },
    { t: 'if', cond: "(s['fatherSon'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'fatherSon': 1 } } } ] },
    { t: 'set', fx: { flag: { s5JimFriday: true } } },
    { t: 'card', kind: 'time', text: "6:30 PM" },
    { t: 'p', text: "The board in the front hall had a new line in orange, underlined twice, with a ruler, under the old *RESULTS PENDING,* which Teddy had refused to erase on the grounds that the results were still pending: ***MON. PART THREE: RESPONSIBILITY. ATTENDANCE MANDATORY.***" },
    { t: 'p', text: "At supper their mother reported that Connor had a desk. He had sent a photograph of it from Columbus at lunch, from above, the way you photograph evidence: a desk, a chair, a phone with too many buttons, a mug that said nothing yet. “He says the coffee is free and he’s already sorry about it,” she said. Their father said Connor would be fine. Nobody had suggested otherwise. He said it anyway, to the potatoes." },
    { t: 'p', text: "After supper they attended. Nora ran her laptop into the big television without being asked and without comment, the way a stagehand runs a cable, and sat on the arm of the couch. Teddy had the yardstick from Menards and a stapled handout for each chair, warm from the printer." },
    { t: 'p', text: "The first slide was a list. ***THINGS I AM ALREADY RESPONSIBLE FOR.*** Every IU box score since the fourth grade, on a clipboard ruled with a ruler. All of his catcher’s gear, every game, nothing lost, *including both shin guards.* The pitch-back. ***LUIS REYES (PITCHER),*** whom it was Teddy’s job to calm down in the fifth inning. And, at the bottom, ***THE HM COUNT (DAD).***" },
    { t: 'p', text: "“Hm,” said their father." },
    { t: 'p', text: "Teddy made a mark on his forearm without looking down. Then he clicked." },
    { t: 'p', text: "The second slide was a photograph from a website, a man on a stage in front of an enormous screen. ***TODAY IN CALIFORNIA.*** “There’s a new phone,” Teddy said. “They announced it this afternoon. You can see the person you’re calling. It comes out on the twenty-fourth.” The yardstick tapped the screen. “Which makes the old ones cheaper. Which is economics.”" },
    { t: 'p', text: "Their father looked at the screen. He looked at it for some time." },
    { t: 'p', text: "“Hm.”" },
    { t: 'p', text: "Teddy made the mark. “That’s a vote,” he told the room, as a matter of procedure, and turned to Wes. “You’re the only one who has the old one. You’re a witness.”" },
    { t: 'choice', id: 's5e03m8_slide', style: 'dialogue', prompt: "*“You’re a witness.”*", options: [
      { tag: 'Rule', text: "“Responsibility’s proven. Cost is still a problem.”",
        fx: { flag: { s5e3Slide: 'rule' }, log: "Mon Jun 7. Teddy's slide three: responsibility. I ruled it proven and told him cost is still a problem." },
        blocks: [
          { t: 'p', text: "“Responsibility’s proven,” Wes said. “Cost is still a problem.”" },
          { t: 'p', text: "Teddy wrote it on the back of his handout in pencil, word for word, and showed it to Wes to sign. Wes signed it. “Split decision,” Teddy announced. “Part two goes back to committee. Part three passes.” Nobody had told him there was a committee. There was now." }
        ] },
      { tag: 'Defer', text: "“Ask Mom.”",
        fx: { flag: { s5e3Slide: 'defer' }, log: "Mon Jun 7. Teddy's slide three: responsibility. I deferred to Mom." },
        blocks: [
          { t: 'p', text: "“Ask Mom,” Wes said." },
          { t: 'p', text: "Every head in the den turned to the doorway, where their mother stood with a dish towel." },
          { t: 'p', text: "“I’m not the committee,” she said. “I’m the court of appeals. Nobody has appealed anything. I’m drying a pan.” She went back into the kitchen. Teddy wrote *APPEALS: CLOSED* on his handout, looking satisfied, as if that had been the plan." }
        ] },
      { tag: 'Slide four', text: "“Put slide four in writing.”",
        fx: { flag: { s5e3Slide: 'four' }, log: "Mon Jun 7. Teddy's slide three: responsibility. I asked for slide four in writing." },
        blocks: [
          { t: 'p', text: "“I want part four in writing,” Wes said. “Before.”" },
          { t: 'p', text: "“Part four is a surprise.”" },
          { t: 'p', text: "“Then put the surprise in writing.”" },
          { t: 'p', text: "Teddy considered this with real suffering. “Then it’s not a surprise.”" },
          { t: 'p', text: "“Then it’s a document.”" },
          { t: 'p', text: "Teddy went out to the hall and came back with orange on his fingers. The board now said, at the bottom, ***PART FOUR: IN WRITING (WES).*** He had not said when." }
        ] }
    ] },
    { t: 'set', fx: { flag: { s5TeddySlide3: true } } },
    { t: 'card', kind: 'time', text: "7:45 PM" },
    { t: 'p', text: "He did the pans, because nobody had asked him to and that was how you did them in that house. His mother was at the kitchen desk behind him with the checkbook open and the green felt-tip, and the week’s envelopes fanned out at her elbow: the electric, the water, the Visa, the gas company." },
    { t: 'p', text: "He watched her in the window over the sink, the way you see a room in a window at night, backwards and lit." },
    { t: 'p', text: "She picked up the AT&T one. It was thicker than the others. Thicker than it usually was; he could see that from the sink. She turned it over once, and held it a second flat on her palm, as if she were weighing a letter at the post office, and then she put it on the other stack, the one for the weekend, unopened, and squared the stack, and wrote the Visa." },
    { t: 'p', text: "Teddy’s handout lay on the counter beside the weekend stack, turned to the appendix, which was slide two again, for the record. All capitals." },
    { t: 'p', text: "Nobody said anything. His mother capped the pen. He rinsed the last pan and stood it in the rack to drain." },
    { t: 'set', fx: { flag: { s5EllenBillSeed: true } } },
    { t: 'card', kind: 'time', text: "8:40 PM" },
    { t: 'p', text: "On the back step he had the thread open again, for no reason except that he had already read it four times since yesterday and a fifth was free." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "update: the wedding got postponed. swap's dead. i'm on days tomorrow. so monday exists. side door, after nine.", time: 'Sun 2:48 PM' },
      { from: 'wes', text: "there.", time: 'Sun 2:49 PM' }
    ] },
    { t: 'set', fx: { flag: { s5HannahRotation: true } } },
    { t: 'p', text: "That was the whole of the rearrangement. Somebody’s wedding had been put off to August, and a Monday that had not existed did. She had not explained it past that. She would not. She sent the facts and let you do the arithmetic, and he had done it, and it came out nine o’clock." },
    { t: 'p', text: "He put the phone in his pocket. Through the screen door he could hear Teddy reading the handout aloud to Nora, who was not listening, and his father in the garage, setting a tack. He got his keys." }
  ],
  next: 'monday_exists'
});
