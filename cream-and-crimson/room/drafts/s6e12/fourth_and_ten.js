// S6E12 fourth_and_ten — "Fourth and Ten" (sc 10; Group D; target ~600). Sat Nov 6, 2010, the game. NO CLOCK on the page (no kickoff time, no network,
//   no clock on the drop). Memorial Stadium, the student section.
// VERIFIED ONLY (sheet §13): Iowa ranked; field goals only in the first half, 6-6 at the half; Ben Chappell 1-yard TD run in the third; Iowa field goals;
//   Ricky Stanzi's long TD pass to Marvin McNutt late; Indiana inside the Iowa 20; fourth-and-10; Damarlo Belcher's drop in the end zone; Iowa 18, Indiana 13;
//   42,991 ("forty-three thousand"). Intermediate scores beyond the half are NOT stated.
// Wes with Sully, Juice, Dell and the pledges; the Kappa Rho block two sections over: one headband, once. Wes and Caroline NOT together in the stands.
// Piper's text (Doug) EXACT, and the reply exchange EXACT. Fixed: s6IowaLoss. No choice.
PART('fourth_and_ten', {
  title: "Fourth and Ten",
  location: "Memorial Stadium · the student section",
  time: 'Sat Nov 6, 2010 · the game',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Lambda Nu had a row and a half of the student section, high, on the aisle, with Sully on the end for the knee. Wes sat between Juice and Dell with the pledges strung out below them. The Kappa Rho block was two sections over. He could find one velvet headband in it without trying, and he found it once, and then he watched the game." },
    { t: 'p', text: "Iowa came in ranked, and big, and patient, and for a half it was a game of kickers. Three points, three points, three points, three points. At the half it was six to six, the wind had found the student section, and nobody in the student section could feel their hands." },
    { t: 'p', text: "“This is a soccer score,” Juice said. “I didn’t pay for a soccer score.”" },
    { t: 'p', text: "“You didn’t pay,” said Dell." },
    { t: 'p', text: "Below them Keegan Wendt turned around in his seat with his hands in his armpits. “Is it always like this?” he said. He meant the cold, and the kickers, and the nine-month wait for anything better." },
    { t: 'p', text: "“No,” said Sully. “Sometimes it’s worse.” He said it with a great deal of affection, the way a man talks about a dog that has eaten a couch." },
    { t: 'p', text: "In the third quarter Ben Chappell sneaked it in from the one, and the building stood up and believed it. It believed it for most of a quarter. Iowa kept kicking. The lead got thin. Then, late, Iowa’s quarterback stood in and threw it a long way down the field, over the top of everybody, and Marvin McNutt was under it alone, and it was eighteen to thirteen, and the Iowa section made the only noise in the place." },
    { t: 'p', text: "Indiana came back down the field anyway. It was the best thing about them that year. Inside the Iowa twenty. The student section was on its feet and had been for some time. Fourth-and-ten." },
    { t: 'p', text: "Chappell threw it into the end zone, to Damarlo Belcher, and Wes saw it the whole way: the ball coming down, the ball in his hands. It was in his hands. Then it was on the grass." },
    { t: 'p', text: "Forty-three thousand people made one sound. It was not a word. It was the sound a house makes when the power goes." },
    { t: 'p', text: "Nobody in the Lambda rows said anything for a while. Dell had both hands on top of his head." },
    { t: 'p', text: "“That’s a catchable ball,” Dell said finally." },
    { t: 'p', text: "Sully did not take his eyes off the field. “Everything’s a catchable ball, Dell. That’s what makes it a sport.”" },
    { t: 'set', fx: { flag: { s6IowaLoss: true } } },
    { t: 'p', text: "Iowa eighteen, Indiana thirteen. They filed out with everybody else, down the ramps, in a crowd that was going home quiet. Halfway down, in the press of coats, his phone buzzed in his pocket." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "that was in his hands. i'd have had to say so on air. glad it wasn't my booth. six o'clock, wear a tie, it's a derby.", time: 'Sat' }
    ] },
    { t: 'p', text: "He read it on the ramp, against the rail, with Sully’s shoulder bumping his. It was the first thing all afternoon that made him smile, and he did not ask himself about that." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'wes', text: "what kind of derby.", time: 'Sat' },
      { from: 'Doug', text: "the kind with a field. don't be late for the post parade.", time: 'Sat' }
    ] },
    { t: 'p', text: "“Who’s that?” Juice said." },
    { t: 'p', text: "“Piper. I have to wear a tie.”" },
    { t: 'p', text: "“To what?”" },
    { t: 'p', text: "“A horse race,” Wes said, and Juice, who had just watched forty-three thousand people lose a football game by one dropped ball, decided that he did not want to know." }
  ],
  next: 'post_time'
});
