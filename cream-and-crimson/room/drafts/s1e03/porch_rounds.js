PART('porch_rounds', {
  title: "Monroe Land Surveying",
  location: "The Phi Lambda Nu house · porch and side yard",
  time: "Thu Sep 17, 2009 · 6:30 PM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'if', cond: "has('pokerNight')", then: [
      { t: 'p', text: "On Wednesday he had crossed Jordan behind Juice, who knew the door. He had lost eleven dollars at a felt table in the Den. He had been called *honest man* four times, twice by people he hadn’t met, and had used the first-floor bathroom, where the hand towels had a boar on them. Cole Mahler had stood by the main stairs all night with a pitcher, and had never once sat down. Around eleven Reid had walked him out under the portico and looked across the street at the limestone. “My dad keeps asking what they owe. Like I’d know. Do *you* know?” “No,” Wes had said. It was true." }
    ] },
    { t: 'p', text: "Rush, it turned out, was mostly dinners. Lambda Nu’s was spaghetti, out of a pot the size of a baptismal font, eaten on the porch with the plate on your knees. Four of the floor had come: Wes, Sully, Lincoln and Teo. Juice and Tanner were across the street tonight. You could see the lights strung in Zeta’s tent from here, and Tanner under them, and Tanner saw the porch and waved with his whole arm. Sully waved back with a fork. It was an uncomplicated wave. Wes noticed that, the way you notice a nice day." },
    { t: 'p', text: "Before the food there had been a tour, which Colin gave as a lecture with footnotes. The radiators, knocking in September: “Morse. We’ve never decoded it.” The grand piano in the front room, with a lamp on it and a ring where a glass had been: “Given in 1961 by a widow, on the understanding that someone here would learn to play. Footnote: no one has.” The 1994 Little 500 trophy, on its own shelf, dusted. “We won once. We mention it.” The stair wall of composites, a frame for every year, and among them one pale rectangle of unfaded paint. “Stolen. In the nineties. We know by whom.” He did not look toward the street when he said it, and every brother within earshot did." },
    { t: 'p', text: "At the back of the first floor a door had been standing open, and a clock radio behind it was playing Dwight Yoakam, low. Wes had looked in the way he looked into any room, once, for the count. Gray T-shirts on a shelf, folded into squares you could have cut yourself on. A Razr with its battery taped in. A hot plate. And on the shelf above it, by itself, one blue box of the Easy Mac that the house bought by the case for pledges, with a name on it in Sharpie. The name was not Tackett." },
    { t: 'p', text: "Rhett had found out about the open mic. He was on the porch swing with his feet in Lincoln’s lap. “Wednesday. Darling, I’m bringing the entire house. We’ll be a *wall* of support. We will be unbearable.”" },
    { t: 'p', text: "Lincoln took out the notebook and wrote it down, under a heading. Wes could read the heading from the rail. It said THREATS." },
    { t: 'p', text: "Brick had Sully carrying a full keg up the porch steps. There was no reason for the keg to be on the porch. “For form,” Brick said. “Knees, Sullivan. Hips. There he goes.” Sully was loose and loud and red in the face and loving it. On the top step he was half a second slow putting his foot down, as if the step had arrived early. Brick didn’t see it. Nobody saw it but Wes, who filed it with a thing he had once seen under a White Sox schedule in a top drawer, and said nothing." },
    { t: 'p', text: "“This one’s gonna be my favorite,” Brick told the porch. He had Sully by the back of the neck, fondly, like a puppy. “I can tell. You, I’m gonna love to death.”" },
    { t: 'p', text: "“Coach,” said Sully." },
    { t: 'p', text: "The whistle went. Everybody laughed, Wes included." },
    { t: 'p', text: "At the far end of the rail Drew Lindquist had a spreadsheet, printed, and he had Teo. He kept his voice at the level of the paper." },
    { t: 'p', text: "“Six-fifty. There’s a payment plan nobody uses, because nobody asks. I’m telling you it exists.”" },
    { t: 'p', text: "“Why are you telling me?”" },
    { t: 'p', text: "“Because you asked what it cost. You were the only one all day who wanted the answer.”" },
    { t: 'p', text: "Teo looked at him for a while. Then he folded the sheet in four and put it in his back pocket, and went and got a second plate, like a man who has been told the price of something and has not yet been insulted by it." },
    { t: 'p', text: "It was Herman B who noticed the side yard. He lifted his head off the boards and looked at it, which was as near as he came to barking." },
    { t: 'p', text: "Between the house and the lot line stood a man in a hi-vis vest with a tripod. A second man was not in evidence; the rod was leaning on the hedge. He was shooting along the property toward Jordan and writing on a clipboard. At the curb sat a white truck with a magnet sign on the door: MONROE LAND SURVEYING." },
    { t: 'p', text: "“Did we order a survey?” Rhett asked." },
    { t: 'p', text: "“We did not,” said Drew." },
    { t: 'p', text: "Colin had been in the middle of a sentence about Eugene Debs. He stopped. He was a man who talked with his whole body, and it all went still at once, the paperback halfway out of the pocket." },
    { t: 'p', text: "Sully had put down the keg. He had gone around the side of the porch, and when he came back into view he was holding the garden hose in both hands, kinked, with the face of someone who has been waiting for this his whole life." },
    { t: 'choice', id: 'e3m5_surveyor', style: 'action', prompt: "Sully has the hose.", options: [
      { tag: 'Chase', text: "Let Sully run him off. Help.",
        fx: { stat: { 'sully.bond': 2 }, log: "Helped run a surveyor out of the side yard." },
        blocks: [
          { t: 'p', text: "Wes went down the steps and turned on the spigot." },
          { t: 'p', text: "It was glorious. There is no other word for a grown man in a reflective vest sprinting for a truck with his clipboard over his head, pursued across a lawn by a redhead in a knee brace who was shouting “*Private property!*” in the accent of the South Side of Chicago. The truck left a strip of rubber on Jordan. The tripod stood abandoned in the grass. Lincoln folded its legs and carried it to the curb, and set it down, and bowed to it. Brick laughed until he had to sit on the keg." },
          { t: 'p', text: "“Carmel!” Sully was soaked to the hip and radiant. “You turned it *on*.”" },
          { t: 'p', text: "Nobody had learned a thing. The truck came back for the tripod after dark." }
        ] },
      { tag: 'Card', text: "Walk over first. “Evening. Who’s the client?” Take his card.",
        fx: { stat: { 'lot.odds': 1, 'colin.bond': 1 }, flag: { surveyorCard: true }, log: "Asked a surveyor who the client was." },
        blocks: [
          { t: 'p', text: "“Brendan,” Wes said, to the hose. “One minute.” He went down the steps and across the grass with his hands where the man could see them. “Evening. Who’s the client?”" },
          { t: 'p', text: "The man was just a man. His name was Dale, it said so on the vest, and he had four more of these to shoot before dark. “Couldn’t tell you, bud. Office sends me the sheet.” He dug out a card, glad to be asked something he could answer. While he dug, the clipboard hung face-out from his other hand. The work order had a line for the client." },
          { t: 'if', cond: "has('wesCorrection')", then: [
            { t: 'p', text: "Wes read it upside down. He had watched somebody do that once, in a parking lot, and had been practicing. *ZX Housing Corp. of Indiana.*" }
          ], else: [
            { t: 'p', text: "Wes read it upside down. He was a surgeon’s son and had been reading charts off the far side of a desk since he was ten. *ZX Housing Corp. of Indiana.*" }
          ] },
          { t: 'p', text: "He thanked Dale. He walked back and gave Colin the card and the six words. Colin put the card in the pocket with the paperback. “Thank you,” he said. He looked across the street at the portico. “Thank you.”" },
          { t: 'p', text: "*Then* Sully got him with the hose." }
        ] }
    ] },
    { t: 'p', text: "The pot went around a second time. Tack was on the rail with a mug of coffee and the Kentucky cap pulled down. He had not taken a plate the first time, and he passed the pot along the second like a hymnal." },
    { t: 'p', text: "“Ate earlier,” he said, to nobody who had asked." },
    { t: 'p', text: "On the Meadow he had been eating seeds. Wes thought about a blue box with another man’s name on it. He knew how people took their coffee after one time; he could not have stopped noticing things like this if he had tried. He noticed it. He did nothing with it tonight." },
    { t: 'p', text: "Somebody called dishes. The porch emptied into the house, and from an upstairs window, Colin’s, came Springsteen, the late kind, a man and a guitar and a steel mill. Tack stayed on the rail. He was looking at the street." },
    { t: 'p', text: "“You sat with your back to the post all through supper.”" },
    { t: 'p', text: "“It’s a good post.”" },
    { t: 'p', text: "“Mm. Everybody in this house is scared of the wrong thing.” He spat a shell over the rail. “Who was the boy in the green tent?”" },
    { t: 'p', text: "“Somebody from home.”" },
    { t: 'p', text: "“That’s twice you’ve said that to somebody, I’d bet.”" },
    { t: 'p', text: "It was twice. Wes said nothing. Tack nodded as if that were an answer, and from Tack it was, and he took his coffee inside." },
    { t: 'p', text: "The yellow bulb over the door came on, because Drew had turned it on. Across Jordan, half a minute later, Zeta’s floodlights came up all at once, white, on a timer. Nobody over there had needed to touch a thing." }
  ],
  next: 'dani_stopwatch'
});
