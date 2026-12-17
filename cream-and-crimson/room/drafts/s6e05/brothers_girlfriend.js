// S6E05 brothers_girlfriend — "Brother's Girlfriend" — TIER-1 ★ (DECISIONS S6E05-2, S6E05-9; CAROLINE AND REID: THE PHYSICAL SIDE IN S6). Group C. sc 2, target 1,900.
// Sat Sep 25, 2010, 5:35-10:15 PM. The Kappa Rho/Zeta tent, the north gate, the stadium. IU 35, Akron 20 (night game; four
// first-half TD passes by Chappell; 28-13 at the half; three and oh). No yardage, no drive charts, no kickoff time printed.
// Reid: touched first (the shoulder grip, "That's my guy. Brother's girlfriend."), then fond: "Whitlock's dog", "Best dog on the row",
// told twice to the tent. reid.radar holds 8. Caroline hears it from Reid at the tent: exterior only; "Did he," and nothing else;
// not one word to Wes; Friday mode (Reid's arm; the half step of air managed by turning to Bernie). Kasia's look (guard 6 -> 7).
// Reid to Hayes: tomorrow's Zeta vote, the flip chart, eight o'clock. Hannah at the north gate with the jump bag, waves once (m2).
// The Hamilton wound at ten in the stands (Sully sees). Tack's text; Wes answers Sunday.
// NEVER: Reid suspicious/ironic/testing; Caroline thanking or reproving Wes; Caroline saying "dog"; Hannah naming Caroline.
PART('brothers_girlfriend', {
  title: "Brother’s Girlfriend",
  location: "Bloomington · the tent, the north gate, Memorial Stadium",
  time: 'Sat Sep 25, 2010 · 5:35 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Reid came down the row by himself about half an hour later, with the sun behind him and no cup in his hand, which was how Wes knew he had heard." },
    { t: 'p', text: "He had had it from Pauly. Pauly had been standing next to Raskin for the whole of it and had walked straight up the row with it, the way a boy runs home with a report card. Wes saw Reid come out from under the canvas and stop and look down the gravel for him, and find him, and start walking. He did not hurry. He came the way he had once come down the Zeta steps to shake a freshman’s hand at a party, as though the lot were his house and Wes had just come in the door." },
    { t: 'p', text: "Wes put the sausage down on the tailgate." },
    { t: 'p', text: "Reid did not say anything at first. He took Wes by the shoulder. It was the whole hand, the palm and all five fingers, a grip with some weight behind it, and he kept it there." },
    { t: 'p', text: "“That’s my guy,” he said. “Brother’s girlfriend.”" },
    { t: 'p', text: "His voice did a thing on the second half that Wes had not heard it do before. Reid heard it too. He looked away, over Wes’s head, at the stadium, at the long gray side of it going gold in the last of the sun, and he gave that a second, two seconds, with his jaw working. Then he looked back. His eyes were wet at the corners and he did not seem to mind who saw it." },
    { t: 'p', text: "“Raskin’s a sophomore,” he said. “I’ll handle Raskin.”" },
    { t: 'choice', id: 's6e05c3_shoulder', style: 'dialogue', prompt: "Reid’s whole hand on your shoulder. He means every word of it.", options: [
      { tag: 'Easy', text: "“Anytime.”",
        fx: { flag: { s6BrothersGirl: 'anytime' }, log: "Sat Sep 25, the tailgate. Reid found me and thanked me for standing up for his girlfriend. I told him anytime." },
        blocks: [
          { t: 'p', text: "“Anytime,” Wes said." },
          { t: 'p', text: "“I know.” Reid squeezed. “That’s the thing, Brother K. I know.”" }
        ] },
      { tag: 'Deflect', text: "“Don’t make it a thing.”",
        fx: { flag: { s6BrothersGirl: 'thing' }, log: "Sat Sep 25, the tailgate. Reid found me and thanked me for standing up for his girlfriend. I asked him not to make it a thing." },
        blocks: [
          { t: 'p', text: "“Don’t make it a thing,” Wes said." },
          { t: 'p', text: "“Brother K.” Reid shook him by the shoulder, gently, as you shake a man to wake him up. “It’s a thing.”" }
        ] },
      { tag: 'Shrug', text: "“He’s got a mouth on him. That’s all.”",
        fx: { flag: { s6BrothersGirl: 'mouth' }, log: "Sat Sep 25, the tailgate. Reid found me and thanked me for standing up for his girlfriend. I said the kid had a mouth on him, that was all." },
        blocks: [
          { t: 'p', text: "“He’s got a mouth on him,” Wes said. “That’s all.”" },
          { t: 'p', text: "“He’s got a mouth on him and you’ve got a temper on you,” Reid said, “and I love you both. Him less.”" }
        ] }
    ] },
    { t: 'p', text: "Wes had been thanked by a lot of people for a lot of things. He had never been thanked for anything by a man who had less idea what he was thanking him for, and he stood in the gravel and let it go on, because there was nothing else to do with it." },
    { t: 'if', cond: "(s['wes.rep'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'wes.rep': 1 } } } ] },
    { t: 'p', text: "Reid did not take the hand off. He walked him up the row with it, forty yards of gravel, past the trucks and the cornhole boards and the boy from Pittsburgh, and in under the canvas, where it was cooler and smelled of charcoal lighter and sunscreen. He steered Wes to the plug-in cooler as if it were an altar." },
    { t: 'p', text: "“So listen to this,” he said to the tent, which had heard it, all of it, from three directions. “Listen. Raskin goes, *ice queen*, whatever, Raskin’s an idiot, and this guy”—the hand on the shoulder, a shake—“goes over there like a *truck*. Like a truck, guys. And he goes, that’s your brother’s girlfriend. You don’t talk about your brother’s girlfriend like that. To a *Zeta*. And Hayes goes—”" },
    { t: 'p', text: "“I went,” Hayes said modestly." },
    { t: 'p', text: "“—Hayes goes, *Whitlock’s dog’s off the leash*. Which, fine. Fine! Best dog on the row. I’d take a dog like that. I’d take ten.”" },
    { t: 'p', text: "The tent laughed again. It was a different laugh from the first one. This one had Reid in it, and so it was warm all the way through, and Wes stood in the middle of it with Reid’s hand on him and took it." },
    { t: 'p', text: "Caroline was four feet away." },
    { t: 'p', text: "She was holding a cup with both hands, low, in front of her, the way she held a cup when she was not going to drink from it. She had turned when Reid began. She looked at Reid the whole time he was telling it. She did not look at Wes at all." },
    { t: 'p', text: "“Did he,” she said, when Reid got to the end." },
    { t: 'p', text: "That was all. It was not a question; there was no question mark anywhere in it. Reid took it as applause. He let go of Wes at last and put the same arm around her, and she stood inside it as she stood inside it on Fridays, upright and correct and a half step of air away from him at the hip. When the arm settled she turned, with no hurry, to say something to Bernie about the ice, and the half step stayed where it was. Reid did not notice. He was telling it again, to Dez Fuller, who had come in late." },
    { t: 'p', text: "“Best dog on the row,” Wes heard him say, from the other side of the cooler. “I’m serious. Best dog on the row.”" },
    { t: 'p', text: "There was no suspicion in it anywhere, and no test. Reid had found a man who had gone across a parking lot for him, and he had put that man in the place where he kept the people he did not have to think about. He looked lighter than Wes had ever seen him, lighter than at noon, as if he had been carrying something all day that he had not known was in his pocket and had just taken it out and found it was nothing." },
    { t: 'p', text: "Kasia was on the far side of the cooler with a can of pop and the camera at her wrist, cap on. She looked at Wes across the lid of it. She did it for exactly as long as it took Bernie to finish a sentence about whether ice counted as a food, which was a long sentence. Her face did nothing. It was not warm. It was a look that had been told one thing at a side door on Thursday and had just seen another thing in a parking lot, and was putting the two side by side. Then Bernie got to the end of the sentence and Kasia said, “It doesn’t,” and looked away." },
    { t: 'if', cond: "(s['kasia.guard'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'kasia.guard': 1 } } } ] },
    { t: 'p', text: "Reid caught Hayes going past with a fresh cup and took him by the back of the collar." },
    { t: 'p', text: "“Tomorrow night,” Reid said. “Eight o’clock. The flip chart. Everybody.”" },
    { t: 'p', text: "“The flip chart,” Hayes said, as a man says *the dentist*." },
    { t: 'p', text: "“And wear a shirt, Albright. With buttons. It’s a vote.”" },
    { t: 'p', text: "Hayes said that a vote was exactly when a man ought to be free, and went on with his cup. He nodded to Wes as he passed, a friendly nod, the nod of a man who had given the afternoon a name and was content with the name. Wes nodded back, because it was the cheapest thing to do with his head." },
    { t: 'p', text: "Caroline did not look at him for the rest of the hour. She talked to Bernie. She talked to a Kappa Rho junior about a professor. She let Reid feed her a chip. When the drums started somewhere over toward the stadium, she turned her head to listen to the drums. When the canvas began to empty toward the gates, she went with Reid and with the canvas, and she did not look back, and Wes, who knew where she was the way a man knows where the sun is, did not have to watch her go to know that she had not." },
    { t: 'card', kind: 'time', text: "6:50 PM" },
    { t: 'p', text: "The Lambdas went in by the north gate in a clump, Sully limping in the middle of it like a man being escorted to his own coronation." },
    { t: 'p', text: "Hannah was at the gate." },
    { t: 'p', text: "She was in the navy polo with the star of life on the sleeve and black trousers and the black boots he had last seen standing at the foot of a twin bed, and her hair was up, and she had a jump bag at her feet and a radio clipped at her hip. She was beside a gray-haired paramedic with a mustache who was explaining something to her with his hands. She was nodding at him and watching the crowd come through the gate, both at once, the way she did everything." },
    { t: 'p', text: "She saw him. She lifted one hand, once, the way you wave at a neighbor across a street when you are both carrying groceries." },
    { t: 'choice', id: 's6e05m2_wave', style: 'action', prompt: "Hannah at the north gate, one hand up. She is working.", options: [
      { tag: 'Wave', text: "Wave back.",
        fx: { flag: { s6e5Wave: 'wave' }, log: "Sat Sep 25. Hannah was working the north gate at the game. She waved once. I waved back." },
        blocks: [
          { t: 'p', text: "He lifted a hand. She turned back to the gate before it was all the way up, and the paramedic said something, and she said something back that made him laugh. The crowd carried Wes past her and into the stadium." }
        ] },
      { tag: 'Go over', text: "Go over for thirty seconds.",
        fx: { flag: { s6e5Wave: 'over' }, log: "Sat Sep 25. Hannah was working the north gate at the game. I went over for half a minute." },
        blocks: [
          { t: 'p', text: "He came out of the clump and went over. The paramedic looked at him once, catalogued him, and went back to watching the gate." },
          { t: 'p', text: "“Day shift, then this,” Hannah said. “I’ve been up since five.”" },
          { t: 'p', text: "“You look it.”" },
          { t: 'p', text: "“You look like you nearly did something.” She had not looked at his face to say it. She had looked at his hands. They were hanging at his sides and holding nothing, and she read them anyway, as she read anything that came through a gate. Then she looked up. “Go on. You’re blocking my exit.”" },
          { t: 'p', text: "He went. Behind him he heard the paramedic ask who that was, and Hannah say, “From home,” and nothing else." }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "7:00 PM" },
    { t: 'p', text: "The game took a page." },
    { t: 'p', text: "Chappell threw a touchdown pass in the first quarter and another in the first quarter, and the student section, which had come in loud, got louder. He threw a third before Akron had worked out what was happening to it, and a fourth before the half, and every one of them was before the half. At the break it was twenty-eight to thirteen and the band came out onto the field under the lights as if somebody had given it a raise. Sully tried to count the offense’s plays and lost count in the second quarter and started again and lost it again in the same place. When Akron had the ball on third down the whole section held up its keys and shook them, a sound like a thousand drawers of silverware, and Wes held up his and shook them too." },
    { t: 'p', text: "The second half was slower. Nobody minded. Indiana scored once more in the third quarter and Akron once in the fourth, and the lights went on burning white over all of it, and the crowd thinned in the fourth quarter the way crowds at Memorial Stadium thin, a few rows at a time, as if the stands were draining. Thirty-five to twenty. Three and oh." },
    { t: 'p', text: "At ten o’clock, by his own wrist, with the fourth quarter half gone, he put his left hand in his lap and wound the Hamilton. Twenty turns. He did it with his eyes on the field." },
    { t: 'p', text: "Sully saw. Sully had been seeing it since the second of the month, on porches and in kitchens and once on a staircase, and he had never said a word about it, and he did not say one now. He shifted his bad knee into the aisle and went on counting plays he had lost count of." },
    { t: 'card', kind: 'time', text: "10:15 PM" },
    { t: 'p', text: "The phone went in his pocket on the walk out, in the long crowd going north and west toward Jordan under the streetlights." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Tack', items: [
      { from: 'Tack', text: "saw the score. 35. good D, catcher.", time: 'Sat 10:14 PM' }
    ] },
    { t: 'p', text: "Akron had scored twenty. That was the joke, and it was a good one, and it was all of Tack in seven words. Wes read it twice going up Fee Lane and put the phone away. He would answer it tomorrow. He was not sure yet what else he would say, and Tack would ask." }
  ],
  next: 'open_door'
});
