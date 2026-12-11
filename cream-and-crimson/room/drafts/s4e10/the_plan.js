// S4E10 the_plan — "Section Twelve" — the house; the risk manager; the team. Lambda Nu, the chapter room and the back steps.
// Thu Apr 22, 6:10–7:20 PM. Carbo dinner (Teo's ziti for forty); the riders seeded: Dobrowski (senior, captain), Altman and
// Faircloth (juniors), Raman (sophomore, the sprinter). The 1994 trophy off the piano; Colin: "We won once. We mention it." (knowingly).
// Sully named to the pit: "Sixty-nine." / Dobrowski: "…Sure." Tack knows. The risk manager's first week: m8 s4e10m8_rule
// (water | bands | alone), all three read. Section twelve: "call, and stay"; Rhett "liability"; Colin: "the only sentence in the
// binder I did not have to mark. Leave it in." Owen passes the bread. Tack: "Somebody's gotta be the one says no." / "You said that
// Sunday." Back steps: "Watch check." / "On." / the shout / "Once is a thing that happened. Twice is a thing you are."
// One line: the IUPD date on the card behind his ID (date only). NEVER: Caroline in person; Kelsey's name; Sully tempted yet;
// a finishing prediction; hazing; a drink in Wes's hand. Flags: riskFirstTest, callAndStay, s4e10Rule. Stats: colin.bond +1.
PART('the_plan', {
  title: "Section Twelve",
  location: "Phi Lambda Nu · the chapter room, then the back steps",
  time: 'Thu Apr 22, 2010 · 6:10 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Teo had made baked ziti for forty in six hotel pans borrowed from a church, and the whole house smelled of it from the porch in. He stood at the end of the kitchen pass in his apron with a spatula, serving it out in squares of exactly equal size. Anybody who tried to take a corner piece out of turn got looked at until he put it back." },
    { t: 'p', text: "The four riders sat at the head of the long table, and they ate like men the night before a hanging." },
    { t: 'p', text: "Walt Dobrowski was the captain, a senior, riding his third race. He had shaved his legs on Sunday and been embarrassed about it ever since. He was the only brother in the history of the house who had read the rulebook all the way through, and he had it beside his plate with a ziti stain on the cover. Jesse Altman and Ben Faircloth were juniors who had trained together since January. They could no longer finish their own sentences." },
    { t: 'p', text: "“What’d you turn on the—”" },
    { t: 'p', text: "“—thirty-four flat on the last one, but the wind—”" },
    { t: 'p', text: "“—the wind was garbage.”" },
    { t: 'p', text: "Dev Raman was a sophomore and nineteen, and he was the sprinter. He was on his third plate and had tasted none of it. Every so often he looked at the wall as if Saturday were written on it." },
    { t: 'p', text: "Somebody had brought the trophy down off the piano and set it in the middle of the table, among the garlic bread. It was from some year the house disagreed about. The little gold rider on top had lost his left pedal in some decade nobody remembered. Dobrowski kept moving the bread away from it." },
    { t: 'p', text: "Colin was halfway down the table, in the tweed, with his reading glasses on his nose for no reason. He looked at the trophy over them." },
    { t: 'p', text: "“We won once,” he said. “We mention it.”" },
    { t: 'p', text: "Every man at the table had heard him say it on a rush tour, with a dog sniffing his shoes. He knew it. He said it anyway, gravely, as a man says grace in a house that likes the sound. Half the table said the second sentence along with him." },
    { t: 'p', text: "Dobrowski tapped his rulebook. “Pit. Last thing. Sullivan catches.”" },
    { t: 'p', text: "Sully was on the bench across from Wes with a Coke with a lime in it and his bad knee out in the aisle. He lifted the glass an inch." },
    { t: 'p', text: "“Sixty-nine,” he said." },
    { t: 'p', text: "Dobrowski looked at him. Dobrowski had no idea what that was. It sounded like a lap count, or a bit, or a thing a South Side kid said when he was nervous." },
    { t: 'p', text: "“…Sure,” said Dobrowski, and wrote *SULLIVAN — CATCH* on a napkin." },
    { t: 'p', text: "Tack knew. He was at the far corner of the table with his cap on and his plate already clean, and he looked at Sully about one second longer than anybody else did. Wes saw him do it. Saturday was the biggest weekend of the year on Jordan Avenue. It would be two days of everybody Sully met holding something out to him, smiling, because it was free and it was race weekend and he had a jersey on." },
    { t: 'card', kind: 'time', text: "6:40 PM" },
    { t: 'p', text: "Drew stood up at the end of the meal with his clipboard. He had been president for four days and had not yet made a speech, and he did not make one now." },
    { t: 'p', text: "“Saturday,” he said. “Kincaid has the floor. Short.”" },
    { t: 'p', text: "Wes stood up with the binder." },
    { t: 'p', text: "It was Colin’s binder still, mostly. It had Colin’s eleven sections and a second hand in the margins in pencil, small and certain, disagreeing with the dates of things. Since Wednesday morning it also had a twelfth section, one page in his own handwriting. It had come out of a telephone call on Tuesday. He had written it at two in the morning at the desk in 4N-12 and gone over it four times, and it said less every time." },
    { t: 'p', text: "Thirty men looked at him over the ruins of the ziti. He had never stood up in this room with anything in his hands but a plate." },
    { t: 'choice', id: 's4e10m8_rule', style: 'action', prompt: "*The line he reads the house first.*", options: [
      { tag: 'Water', text: "The water table.",
        fx: { flag: { s4e10Rule: 'water' }, log: "Thu Apr 22, carbo dinner. Read the house the race-weekend plan. Started with the water table." },
        blocks: [
          { t: 'p', text: "“There’s going to be a table of water by the back gate,” he said. “All day Saturday, all night. Somebody fills it every hour. If it’s empty, that’s on me. If you see somebody who hasn’t been near it since noon, walk them over.”" },
          { t: 'p', text: "“Like a horse,” said Sully." },
          { t: 'p', text: "“Like a horse.”" }
        ] },
      { tag: 'Bands', text: "The wristbands.",
        fx: { flag: { s4e10Rule: 'bands' }, log: "Thu Apr 22, carbo dinner. Read the house the race-weekend plan. Started with the wristbands." },
        blocks: [
          { t: 'p', text: "“Wristbands,” he said. “Orange. You get one at the gate from whoever’s on the door, and you get it if you’re twenty-one and you can prove it, and not because you say so and you’ve got a beard.” He did not look at anyone. Several people touched their faces." },
          { t: 'p', text: "“What if I’m twenty-one in my *heart,*” said Rhett." },
          { t: 'p', text: "“Then you get water in your heart.”" }
        ] },
      { tag: 'Alone', text: "“Nobody walks home alone.”",
        fx: { flag: { s4e10Rule: 'alone' }, log: "Thu Apr 22, carbo dinner. Read the house the race-weekend plan. Started with: nobody walks home alone." },
        blocks: [
          { t: 'p', text: "“Nobody walks home alone,” he said. “Not a guest, not a brother, not a girl who says she lives two doors down. If she lives two doors down, it’s a short walk. You take it.”" },
          { t: 'p', text: "Nobody made a joke. Down the table Dell nodded, slowly, as at a thing he had already been doing for years with a dog." }
        ] }
    ] },
    { t: 'p', text: "Then he read them the page, top to bottom. A list at the gate, and if you were not on it you were not in. Orange wristbands for the ones who were twenty-one, and nothing for the ones who were not. The water table. Two sober brothers on the door at all times, in shifts, from noon on Saturday until it was over. “I’m on the first one tonight,” he said. Nothing but beer. No handles, no punch, nothing in a cooler that somebody had made in a bathtub. Nobody walked home alone." },
    { t: 'p', text: "Then he turned to the last page." },
    { t: 'p', text: "“Section twelve,” he said, and read it." },
    { t: 'p', text: "“*If somebody is down, you call, and you stay with them, and this house stands behind whoever called.*”" },
    { t: 'p', text: "That was the whole section. He had tried to make it longer at two in the morning and every word he added had been a word for a lawyer." },
    { t: 'set', fx: { flag: { riskFirstTest: true, callAndStay: true } } },
    { t: 'p', text: "Rhett had his hand up before he finished. “Point of order, darling. That’s not risk management.” He spread his fingers on the tablecloth. “That’s a *liability.* You have just written down, in a document we send to Columbus, that we will be standing next to the body.”" },
    { t: 'p', text: "There was a little noise of agreement from the Kelley end of the table. Wes opened his mouth." },
    { t: 'p', text: "Colin did not look up from his plate. He was cutting a piece of ziti into two smaller pieces of ziti, with great care." },
    { t: 'p', text: "“It is the only sentence in the binder,” he said, “that I did not have to mark.” He put down his knife. “Leave it in.”" },
    { t: 'p', text: "That was the end of it. Rhett lowered his hand and said, “Well, if the *chair* emeritus feels strongly,” and drank to it." },
    { t: 'if', cond: "(s['colin.bond'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'colin.bond': 1 } } } ] },
    { t: 'p', text: "At the far end of the table, below the composite wall, Owen Renner was eating with the house again, as a guest. He had not said anything all dinner. He reached for the bread basket, took one piece, and passed the basket on to the man beside him, and went on eating. He did not look up. Wes did not look at him for long." },
    { t: 'p', text: "Tack, from the corner, with his arms folded: “Somebody’s gotta be the one says no.”" },
    { t: 'p', text: "“You said that Sunday.”" },
    { t: 'p', text: "“I’m gonna keep sayin’ it.” He tipped his cap back a quarter inch. “It’s a short job description.”" },
    { t: 'card', kind: 'time', text: "7:10 PM" },
    { t: 'p', text: "Afterward the house went at the dishes like a fire drill and the riders were sent to bed at seven like children, under protest. Wes took the binder out the kitchen door to the back steps. Tack was already on the top one with a coffee can of shells between his boots. Wes sat down one step below him, which was where he had always sat." },
    { t: 'p', text: "The yard was going blue. Somebody’s Little 500 bike was upside down on the grass with its wheel turning slowly in the air, and nobody was near it." },
    { t: 'p', text: "“Watch check,” Tack said." },
    { t: 'p', text: "“On.”" },
    { t: 'p', text: "Tack thumbed a seed open. He did not look over. “Heard you got loud Monday.”" },
    { t: 'p', text: "Nobody at the table had said a word about it. Thirty men had known for three days and passed him the bread." },
    { t: 'p', text: "“Once.”" },
    { t: 'p', text: "“Fist?”" },
    { t: 'p', text: "“Shut. The other hand was on the watch.”" },
    { t: 'p', text: "Tack nodded slowly, the way he nodded at a weld. “Then you already know everything I was gonna say.” He spat the hull over the rail into the same square foot of dirt he always aimed at. “Don’t make it twice, Catcher. Once is a thing that happened. Twice is a thing you are.”" },
    { t: 'p', text: "He went back to his seeds. He did not ask what she had said, or what Wes had said back. He had asked the only question he thought was his." },
    { t: 'p', text: "Wes sat with the binder on his knees and his right hand over his left wrist. He could feel the watch going under his palm." },
    { t: 'p', text: "In his wallet, behind his student ID, there was a card with a date on it in his own pen: *Mon. 10:00.* He did not take it out. He knew what it said." }
  ],
  next: 'shopping_cart'
});
