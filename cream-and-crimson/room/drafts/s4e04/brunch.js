// S4E04 brunch — "Their Way" — [ext] EXTERIOR (Group C). Sun Mar 28, 11:30 AM – 12:05 PM. Alpha Delta Tau, Third Street: the dining
// room; the porch rail through the window (the darty banner, the N's paint run). Tori, Jordyn, Callie, Shayna, Bree, seniors (unnamed).
// No interior for anyone; exterior narration may state what happened yesterday. Sunday weather unverified: no sky, no temperature.
// A-D-Tau's DISLIKE BEGINS (bible runner): the story improves around the table: "He said he loves her." (He said it to Kelsey.) "He
// picked the Kappa. On our *steps.*" "He chased her down Third Street *yelling.*" (He didn't; she did.) Bree corrects once: "That's not
// what he said." Overruled by volume; she stops; leaves early (the bakery later; time left open so the_letter / smith_avenue_sunday
// can find her at Teter at 3:04 and late for the bakery at 3:40). Callie: "He looked like *he* was going to cry, though." / "Callie, you
// cry at *commercials.*" / "Only *happy* ones!" m6 per road (s4e4Status): CHANGE "And he changed his *Facebook* at like one in the
// morning." / LEAVE "He didn't even change his Facebook. Which is like, *weird?*" Shayna listens to both versions: "Noted." (due at the
// Teter desk at two). Tori's ruling: Lambda Nu off the calendar; the banner comes down, folded letters-in. adtauDislike. Kelsey absent;
// named once (Tori), not discussed.
PART('brunch', {
  title: "Their Way",
  location: "Alpha Delta Tau · the dining room · Third Street",
  time: 'Sun Mar 28, 2010 · 11:30 AM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'p', text: "Sunday brunch at Alpha Delta Tau was cinnamon rolls on sheet pans, scrambled eggs in a chafing dish with a can of blue flame under it, and a juice machine that made orange and nothing else and made a noise about it. The seniors sat at the long table under the windows; the pledge class sat at the two round tables by the kitchen door, close enough to be sent for more." },
    { t: 'p', text: "Some of them had come in from church. There were palm crosses on the table by three of the plates, folded small, and one tucked into the band of somebody’s visor." },
    { t: 'p', text: "Through the window behind the seniors you could see the porch rail, and the banner still tied along it from yesterday, sky blue and yellow: *SPRING DARTY w/ ΛΝ*. The paint on the N had run while it was wet, in three long drips." },
    { t: 'p', text: "Tori Halvorsen sat at the head of the first round table with a cinnamon roll she was not eating and her hands flat on either side of the plate." },
    { t: 'p', text: "“We are not going to talk about it at brunch,” Tori said. “Kelsey is my Little, and she is at her sister’s, and she is fine, and we are not going to—”" },
    { t: 'p', text: "“He said he *loves* her,” said Jordyn." },
    { t: 'p', text: "Tori closed her eyes." },
    { t: 'p', text: "“Who?” said a senior at the long table, turning all the way round in her chair. She had a French braid and had not been on the lawn; she had been at the library, and looked as though she regretted it." },
    { t: 'p', text: "“The *Kappa,*” said Jordyn. “He stood on our steps and he said he loves her. Like, *out loud.*”" },
    { t: 'p', text: "He had said it out loud. Sixty people had heard him say it. He had said it to Kelsey. Between four thirty-one on Saturday and eleven thirty on Sunday the sentence had gone hand to hand down Third Street and across Greek Row and back, the way a dollar goes round a town, and had come back to this table with a different name on it." },
    { t: 'p', text: "“He picked the Kappa,” said the senior with the French braid, slowly, getting it. “On our *steps.*”" },
    { t: 'p', text: "“On our *steps,*” said three people." },
    { t: 'p', text: "“And then,” said a girl at the second table, leaning in over her eggs, “he chased her down Third Street *yelling.*”" },
    { t: 'p', text: "He had not yelled. She had. A car had stopped for it at the corner of Jordan. That had been yesterday. This was the dining room." },
    { t: 'p', text: "Bree Novak put down her fork." },
    { t: 'p', text: "“That’s not what he said,” Bree said." },
    { t: 'p', text: "It came out clear, at an ordinary volume, the voice she used to call a set. For a second the table heard it." },
    { t: 'p', text: "“Bree, I was *there,*” said Jordyn." },
    { t: 'p', text: "“I was on the *step.*”" },
    { t: 'p', text: "“*Everybody* was there,” said the girl with the eggs, and the senior with the braid said, “He *picked* her, though, right? Like, that part’s true,” and somebody said, “He didn’t pick *Kelsey,*” and somebody else said, “On our *steps,*” again, as though it were the chorus, and the table rose up over Bree like water over a stone." },
    { t: 'p', text: "Bree looked at them a moment longer. Then she picked her fork back up and ate a piece of egg and did not say anything else." },
    { t: 'p', text: "Callie Duvall had been quiet. It was a measurable thing, Callie being quiet, like a power outage. She had her yellow disposable camera in her lap, the one she had not wound on the lawn yesterday, and was turning it over in her fingers." },
    { t: 'p', text: "“He looked like *he* was going to cry, though,” Callie said." },
    { t: 'p', text: "The senior with the braid looked at her with real affection. “Callie. You cry at *commercials.*”" },
    { t: 'p', text: "“Only *happy* ones!”" },
    { t: 'p', text: "The table laughed, all of it, the first laugh of the morning, and it let the air out of something, and for about ten seconds nobody was angry at anybody. Then Jordyn put her phone on the table." },
    { t: 'if', cond: "f.s4e4Status === 'change'", then: [
      { t: 'p', text: "“And he changed his *Facebook,*” Jordyn said, “at like *one in the morning.*”" },
      { t: 'p', text: "She turned the phone round so they could see it, though nobody could see anything on a flip phone from across a round table. It did not matter. The table had seen enough feeds to know what it would have said. Somebody said “*Wow,*” in a low voice, and somebody else said “*Already?*”, and the girl with the eggs said, “See, that’s what I mean.”" }
    ], else: [
      { t: 'p', text: "“He didn’t even change his *Facebook,*” Jordyn said. “I checked. Like, at *one in the morning,* I checked. It still says.” She looked round the table for help with what she felt about this. “Which is like, *weird?*”" },
      { t: 'p', text: "Nobody could tell her whether it was weird. In the end the table decided, without a vote, that it was worse, because it was confusing." }
    ] },
    { t: 'p', text: "At the end of the second round table Shayna Briggs had listened to all of it." },
    { t: 'p', text: "She sat folded down into a dining chair built for somebody a foot shorter, with an organic chemistry textbook open beside her plate and her reading glasses on their beaded chain, and she had not said one word. She had heard the version with the yelling and the version with the Kappa, and she had heard Bree say *that’s not what he said*, and watched the table go over Bree. She was due behind the Teter front desk at two." },
    { t: 'p', text: "She closed the textbook on her finger." },
    { t: 'p', text: "“Noted,” said Shayna." },
    { t: 'p', text: "Nobody asked what she meant. At Alpha Delta Tau, by now, nobody ever did." },
    { t: 'card', kind: 'time', text: "11:52 AM" },
    { t: 'p', text: "Bree left before the cinnamon rolls came round a second time. She stood up and pushed her chair in, and said she had the bakery later and had to go, which was true, and was not why she went. Tori watched her go with a face like a mother watching a child walk to the bus." },
    { t: 'p', text: "Then Tori stood up herself, at the head of the table, and the room quieted the way a room quiets when the person who holds the clipboard stands." },
    { t: 'p', text: "“Okay,” Tori said. “I’m not going to say anything about anybody. I said that. But as of right now, nothing with Lambda Nu goes on our calendar until Kelsey says it does.” The seniors nodded down the long table, one by one, the social chair last and slowest. “No exchanges, no darties. Not until she says.”" },
    { t: 'p', text: "Nobody argued. Somebody said “*Good,*” and somebody else said nothing, which at that table was the same thing." },
    { t: 'p', text: "Tori pointed at two pledges at the second table, one after the other, without looking, the way she counted heads onto a bus." },
    { t: 'p', text: "“The banner,” she said." },
    { t: 'set', fx: { flag: { adtauDislike: true } } },
    { t: 'p', text: "From the dining room they could watch it come down. The two pledges went out in their slippers and untied it from the rail and folded it between them the way you fold a flag, end to end, so that the two Greek letters with the running paint went inside, last, and were gone." },
    { t: 'p', text: "Then they brought it in and put it in the hall closet, on the top shelf, behind the Christmas lights." },
    { t: 'p', text: "At the long table the senior with the French braid had turned back round to her eggs. “On our *steps,*” she said, to no one, shaking her head, and that was how A-D-Tau was going to tell it from now on." }
  ],
  next: 'across_the_street'
});
