PART('chapter_two', {
  title: "Four Minutes",
  location: "The Phi Lambda Nu chapter room; then the porch",
  time: "Mon Sep 21, 2009 · 9:20 PM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "Across Jordan · 9:20 PM" },
    { t: 'p', text: "He was on his feet in a basement with thirty men looking at him. His hands were in his pockets. His watch was on his wrist. Rhett held the cocktail napkin up between two fingers, in case he had forgotten the question." },
    { t: 'choice', id: 'e3c7_debate', style: 'dialogue', prompt: "Resolved, that history is made by forces.", options: [
      { tag: 'Forces', text: "For. “Forces. People are how it shows up.”",
        fx: { stat: { 'colin.bond': 1 }, flag: { debate: 'forces' }, log: "Stood up in a basement on North Jordan." },
        blocks: [
          { t: 'p', text: "“For,” Wes said. “Forces. People are how it shows up.”" },
          { t: 'p', text: "“I got asked this three weeks ago by a man sitting on a table. I said forces. He said that’s not an opinion, it’s a mood; cite something. So. July 13, 1788. A hailstorm crosses northern France and flattens the wheat. That winter the Seine freezes. A year and a day after the hail, a four-pound loaf in Paris costs more than it has all century, and that’s the morning a crowd goes to the Bastille for the gunpowder. Swap every name in Paris for a different one. The bread costs the same.”" },
          { t: 'p', text: "“I should tell you I’ve been the bread guy for three weeks. There’s a man named Pruitt who calls me that to my face. I’ve made peace with it.”" },
          { t: 'p', text: "They laughed. He had needed a hand to show the hail going across France, and had taken one out, and then the other. He did not put them back." },
          { t: 'p', text: "“Here’s the one I’d want thrown at me. 1856. Preston Brooks of South Carolina walks onto the Senate floor and beats Charles Sumner with a cane until the cane breaks. One man, one arm, about a minute. That looks like a person to me. Except afterward they mailed him new ones. Canes, from all over the South. Dozens. So those canes were already out there, more or less, waiting on an arm. If Brooks stays home that week with a cold, I think another man gets on the train.”" },
          { t: 'p', text: "He had stopped looking at the napkin. He was looking at the paneling above the middle couch, as you look at a pitch you want to see again." },
          { t: 'p', text: "“That’s most of it, I think. The person is where it comes up. The force is why it was coming. And sometimes it’s smaller than a senate. Sometimes it’s a parking lot, and one person, and forty seconds, and nobody in it would call that a force. I would. I’d go looking for the hail. I’d want to know what bread cost that year, and who’d been short of it, and for how long.” He thought about it. “I think you’d find it. I think you nearly always do.”" },
          { t: 'p', text: "He sat down." }
        ] },
      { tag: 'People', text: "Against. “People. Somebody always decides.”",
        fx: { stat: { 'colin.bond': 2, 'wes.want': 1 }, flag: { debate: 'people' }, log: "Stood up in a basement on North Jordan." },
        blocks: [
          { t: 'p', text: "“Against,” Wes said. “People. Somebody always decides.”" },
          { t: 'p', text: "He heard himself say it." },
          { t: 'p', text: "“I should tell you I argued the other side three weeks ago, in Ballantine, to a man in corduroy. I did it pretty well. I had a hailstorm. I had the price of bread. He told me I was wrong in a way he could use, which is the nicest thing a teacher has said to me since the fourth grade.”" },
          { t: 'p', text: "They laughed, and he let them." },
          { t: 'p', text: "“So here’s what’s wrong with it. The gentleman gave you railroads. Okay. A railroad doesn’t pick anything up. 1856: the country’s been coming apart over Kansas for two years. That’s your force, and everybody in Washington can feel it. And on the twenty-second of May, one congressman from South Carolina walks onto the Senate floor and beats Charles Sumner at his desk until the cane breaks. There were other men in that chamber every bit as angry. Same speech, same weather. One of them lifted his arm. One held the others off. The rest watched.”" },
          { t: 'p', text: "His hands were out of his pockets. The left one was holding an aisle in the air in front of him, about the width of a desk. He did not know when that had happened." },
          { t: 'p', text: "“What I can’t get past is the minute before. I can’t cite it. Nobody wrote that minute down. But there is one. He’s standing in the aisle and it hasn’t happened yet, and the forces have done all they’re going to do. They got him to the aisle. They don’t lift the arm. You can say he was always going to. He’s the only one who’d know, and I’d bet he doesn’t.”" },
          { t: 'p', text: "Nobody was counting anything aloud now." },
          { t: 'p', text: "“And it isn’t always the Senate. Mostly it isn’t. Sometimes it’s a parking lot, and one person, and forty seconds, and nobody in it would call that a force. Nobody in it would tell you the weather did it. There’s a person, and afterward there’s what he—”" },
          { t: 'p', text: "The radiator knocked. On the stairs Tack’s head had come up." },
          { t: 'p', text: "“What they decided,” Wes said, level. “Somebody always does.”" },
          { t: 'p', text: "He sat down. On the stairs, Tack had stopped cracking seeds." }
        ] },
      { tag: 'Refuse the frame', text: "“The resolution’s wrong. Forces load it. A person pulls it. You don’t get to pick.”",
        fx: { stat: { 'colin.bond': 2, 'wes.want': 1, 'lambda.standing': 1 }, flag: { debate: 'frame' }, log: "Stood up in a basement on North Jordan." },
        blocks: [
          { t: 'p', text: "“The resolution’s wrong,” Wes said. “Forces load it. A person pulls it. You don’t get to pick.”" },
          { t: 'p', text: "“He’s moved to *amend,*” said Rhett. “As a guest. I’m aroused.”" },
          { t: 'p', text: "“The guest is out of order,” Colin said. He was writing it down. “The guest may go on being out of order.”" },
          { t: 'p', text: "“I was told three weeks ago that *both* is what people say when they’d like partial credit. I’m not asking for partial credit. I’m saying the question’s built wrong. Forces and people aren’t two answers. They’re two jobs.”" },
          { t: 'p', text: "“Paris, 1789. Hail the summer before, a frozen river, bread at its highest price in a century. That’s the load. I argued that in a classroom, and I’d have told you that was the whole thing. Swap every name in Paris; the bread costs the same. I was the bread guy. I’m in recovery.”" },
          { t: 'p', text: "They laughed. Somewhere in France his hands had come out of his pockets. One was the load and one was the person, and he was showing the room the distance between them." },
          { t: 'p', text: "“But loaded isn’t fired. 1856, the Senate. Two years of Kansas, everybody armed, everybody furious. All of that walks Preston Brooks up the aisle to Charles Sumner’s desk. None of it lifts the cane. He does that. And then, and this is why I can’t pick, they mail him new canes. Dozens, from all over the South. So the next man’s arm is already halfway up. The person turns back into a force. It goes around.”" },
          { t: 'p', text: "He was not arguing anymore. He was looking at it." },
          { t: 'p', text: "“And it’s not always that big. Sometimes it’s a parking lot, and one person, and forty seconds, and nobody in it would call that a force. But it got loaded somewhere. Years back, maybe, by people who never saw the lot. And somebody still pulled it, and it’s still his. Both are true at the same time, and neither one lets him off.” He stopped. “I don’t know what you do with that. I’ve been trying to work it out. But I’d rather have the right question than win the wrong one.”" },
          { t: 'p', text: "He sat down." }
        ] }
    ] },
    { t: 'p', text: "For a moment there was nothing but the radiator." },
    { t: 'p', text: "Then the room did what it was for. Three men tried to rebut him at once. Colin let them, with the mallet across his knees. The Wilco shirt came back with canals. Rhett wanted it known that Brooks had been a terrible dresser. A sophomore said it was all very well, but what about *disease,* and Wes answered that from his folding chair, and then answered the answer. It went eleven minutes. Somewhere in them he became aware that his face was doing something it did not usually do in front of thirty people, and that he was not going to be able to stop it." },
    { t: 'p', text: "Lincoln turned his notebook around so that Wes could see the page. It took up all of it. **STRONG AUDIENCE.**" },
    { t: 'p', text: "Colin Ambrose was looking at him over the card table. He wore the expression of a man who has been told by a colleague that a thing is in a certain drawer, and has opened the drawer. He had the sense to say something else." },
    { t: 'if', cond: "f.debate === 'forces'", then: [
      { t: 'p', text: "“Competent,” he said, kindly. “You don’t believe a word of it.” And then, to the room:" }
    ] },
    { t: 'p', text: "“The chair notes,” Colin said, “that the guest has gone four minutes without checking the door.”" },
    { t: 'p', text: "They laughed. Wes had not known that anyone was counting." },
    { t: 'p', text: "The mallet came down at ten. On the stairs Tack had not moved from the fourth step, and the room had to go up around him." },
    { t: 'p', text: "“Huh,” Tack said, to no one. Then, as Wes came level, lower, without turning his head: “That bit about the parking lot. You want to be careful who you hand that to, Catcher. I’m not asking. I’m saying I heard it.”" },
    { t: 'p', text: "Wes went on up. There wasn’t a sentence for it." },
    { t: 'p', text: "At the top a hand was flat on the doorframe at about the height of his chest. It belonged to Brick, who was smiling. It was a friendly hand, and it was in the way." },
    { t: 'p', text: "“Kincaid. You got a look. When you sat back down. Like you’re waiting on something.” The whistle swung on its lanyard, left, right. “I’m gonna find out what.”" },
    { t: 'choice', id: 'e3m8_brick', style: 'dialogue', prompt: "“I’m gonna find out what.”", options: [
      { tag: 'Okay', text: "“Okay.”",
        fx: { stat: { 'brick.interest': 1 }, log: "Gave Brick one word at the top of the stairs." },
        blocks: [
          { t: 'p', text: "“Okay.”" },
          { t: 'p', text: "The short one. Brick waited for the rest. There was no rest. He took his hand off the frame slowly, like a man who has knocked on a wall and heard that it is not hollow, and he was still thinking about it when Wes went by." }
        ] },
      { tag: 'Joke', text: "“It’s just my face.”",
        fx: { stat: { 'lambda.standing': 1 }, log: "Told Brick it was just his face." },
        blocks: [
          { t: 'p', text: "“It’s just my face.”" },
          { t: 'p', text: "Brick laughed and dropped the hand. “That’s what they all say. Right up until the barn.”" },
          { t: 'p', text: "“The what?”" },
          { t: 'p', text: "“The *bond,* Kincaid. I said the bond.” He clapped Wes on the shoulder, hard enough to move a smaller person, and went off whistling through his teeth." }
        ] },
      { tag: 'Push back', text: "“I’m sorry, could you say that again for me?”",
        fx: { stat: { 'brick.interest': 2, 'wes.temper': 1 }, log: "Asked Brick to say it again." },
        blocks: [
          { t: 'p', text: "Wes stopped on the top step. He stopped all the way." },
          { t: 'p', text: "“I am sorry. Could you say that again for me?”" },
          { t: 'p', text: "It was pleasant. It was the most courteous thing anybody had said in the house all night. Brick’s smile stayed where it was, and his eyes changed over the top of it, like a man who has put his hand in a creek for a rock and felt something move." },
          { t: 'p', text: "On the fourth step, below them, Tack had stopped chewing." },
          { t: 'p', text: "“Nah,” Brick said, after a while. He took the hand down. “I think I said it right.”" },
          { t: 'p', text: "It was the worst sentence he owned. It was September, and he had spent it on a doorframe, with a man from Kentucky looking on." }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "The porch · 11:02 PM" },
    { t: 'p', text: "The house fed its rushees a second time at eleven, because nobody in it had ever been told not to. A sophomore came out with the font full of Easy Mac, orange as a traffic cone, and a stack of bowls. Sully took two. Tack, on the rail, took none; he had a coffee. Colin went by with a bowl and put his free hand on Tack’s shoulder in passing. Tack let it stay there for one second, and then the shoulder was somewhere else." },
    { t: 'p', text: "Sully came and leaned on the post beside Wes. It was the first thing he had brought Wes unasked in better than two weeks, and he kept his voice down in his chest." },
    { t: 'p', text: "“He hasn’t eaten at one of these. Not once. I count food, Carmel. I got four sisters.”" },
    { t: 'p', text: "Wes had counted it too. He had sixty-one dollars in his wallet. He had a meal plan with guest swipes on it that he had never used. He had a father who would wire two hundred dollars tonight and not ask what for, which was a kind of asking. And on the rail was a man of twenty-four in a Kentucky cap, who had been offered a thank-you on Dunn Meadow by a boy in a blazer, and had declined it." },
    { t: 'choice', id: 'e3c8_tack', style: 'action', prompt: "He hasn’t eaten at one of these. Not once.", options: [
      { tag: 'Money', text: "Find him tomorrow. Offer him money, straight.",
        fx: { stat: { 'tack.bond': -1 }, flag: { tack: 'money', colinKnowsTack: true }, log: "Noticed who wasn’t eating." },
        goto: 'bunker_fight' },
      { tag: 'Food', text: "Say nothing. Put food on the shelf in the bunker.",
        fx: { stat: { 'tack.bond': 2, 'sully.bond': 2 }, flag: { tack: 'food', 'tack.food': true }, log: "Noticed who wasn’t eating." },
        hint: "Tack will remember that.",
        goto: 'bunker_shelf' },
      { tag: 'Wait', text: "It’s not his business. Wait.",
        fx: { stat: { 'wes.want': -1 }, flag: { tack: 'wait' }, log: "Noticed who wasn’t eating." },
        goto: 'porch_wait' }
    ] }
  ]
});
