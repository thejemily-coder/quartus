PART('nikon', {
  title: "Six Hundred, Firm",
  location: "Briscoe Quad · the 4 North lounge",
  time: 'Wed Nov 18, 2009 · 9:15 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "*Left 4 Dead 2* was a day old and the lounge already smelled like it: Hot Pockets, a radiator, four boys who had not opened a window since Tuesday at midnight. Naveen had bought it at the strip mall at 12:01 and said, in line, to nobody, “I am a Bloomington native, I can buy a zombie game at midnight in my own town, this is not a rite of passage, this is an errand.” Then he had run home with it." },
    { t: 'p', text: "Four controllers, one couch. Naveen, Teo, Sully, and Wes, who was playing left-handed with the right hand held up on the back of the couch like a man answering a question in class, and who was dying a great deal." },
    { t: 'p', text: "Isaiah had been ruled out of the fourth controller by acclamation on Tuesday." },
    { t: 'p', text: "“He keeps reviving the zombies,” Teo said." },
    { t: 'p', text: "“They look tired,” said Isaiah, from the armchair, peeling an orange in one long strip." },
    { t: 'p', text: "The team was flying to San Juan in the morning for a tournament with palm trees in it. Walk-ons did not travel. Isaiah had taken the news the way he took everything, sitting perfectly upright. “I’m guarding the building,” he said. “Coach said somebody’s got to.” Nobody had heard Coach say it. Nobody asked." },
    { t: 'p', text: "Teo had his ledger open on his knee between rounds. The hundred and thirty-nine dollars was due Friday. He had a hundred and forty. He was annoyed about the dollar. “A dollar’s not a cushion. A dollar’s an insult. A dollar’s the bank telling you it saw you.”" },
    { t: 'p', text: "Naveen was winning, and was quieter than a boy winning had any reason to be. He shot things accurately and said nothing about it, and twice Wes caught him looking not at the screen but at his phone, face down on the carpet by his foot, as if it might do something on its own." },
    { t: 'p', text: "Sully was on the floor with his back against the couch between Teo’s knees and Wes’s, his controller in his lap, calling the game like the Blackhawks radio guy. “Villarreal to the *safe room,* Villarreal with the *pipe bomb,* oh, he’s *spent* it, he’s spent it on *one zombie,* folks, a *grandmother* zombie, the man’s a *socialist*—” He was loud and warm and funny, and pink across the cheekbones, and his eyes were small in the middle in a lounge at seventy degrees. Everybody laughed. Wes laughed. It was funny, and that was the problem with it." },
    { t: 'p', text: "At nine-thirty Juice came in from the cold with his coat still zipped to the chin. He had come from the Dex. He did not say so, and he did not take the coat off. “Sunday’s fee is paid,” he told the room, which had not asked. “Handled. It’s handled. If it’s handled it isn’t a problem, and if it isn’t a problem why did I just say handled twice.” He did not say what with." },
    { t: 'p', text: "He sat at the table by the window with his laptop and put on Kid Cudi, “Pursuit of Happiness,” low. He did not look at Sully. Sully called out “Park! Park’s here! Park, get the fourth, Kincaid’s playing like a man with one hand—” and Juice said “I’m good” to the screen and did not turn around." },
    { t: 'p', text: "Somewhere in Juice there was a sentence a nursing student had said to him at a snack machine a week ago, about the boy on the floor. *Don’t tell him I said I’m proud of him.* It was in the room. Only Juice could hear it. He turned the music up one notch." },
    { t: 'p', text: "Lincoln came in at a quarter to ten in the necktie, with the camera bag over his shoulder, and stood at the end of the couch until somebody paused the game. Teo did. Lincoln did not sit. He had the air of a man about to read a statement on behalf of the family." },
    { t: 'p', text: "“Brothers. A boy from the Dex has offered me six hundred dollars for the D90. Cash. Tomorrow at noon. He would like it without the lens cap, because he is the kind of person who does not believe in lens caps.”" },
    { t: 'p', text: "“Six hundred’s fair,” Naveen said, without looking up from his phone. “Body only, used, a year old. That’s fair. That’s the number.”" },
    { t: 'p', text: "“It is the number,” Lincoln agreed. “A camera is a tool. I have used the tool. In my country we do not marry tools.” He said it pleasantly. His hand was flat on the bag, the whole palm, the way you keep a hand on a dog in a vet’s waiting room." },
    { t: 'p', text: "Through the open door of Lincoln and Naveen’s room across the hall, Wes could see Lincoln’s desk. The rice cooker was on it, plugged in, its little orange light on, making rice. Under the inner pot, in a sandwich bag, there was a card the size of a postage stamp with thirty-one pictures on it of a staircase on Jordan Avenue. Nobody on this floor but Lincoln and Wes knew that. The rice did not know either. It smelled wonderful." },
    { t: 'p', text: "Lincoln looked at Wes. Not for permission. For something next to it." },
    { t: 'choice', id: 'e10c3_nikon', style: 'dialogue', prompt: "*The card is safe wherever the camera goes. The camera is his.*", options: [
      { tag: 'The floor', text: "“Don’t sell it tomorrow. Give the floor till Friday.”",
        fx: { stat: { 'lincoln.bond': 2, 'teo.bond': 1 }, flag: { nikon: 'floor' }, log: "Wednesday. A camera, and who it belongs to." },
        blocks: [
          { t: 'if', cond: "s['lincoln.bond'] > 10", then: [ { t: 'set', fx: { setStat: { 'lincoln.bond': 10 } } } ] },
          { t: 'p', text: "“Don’t sell it tomorrow,” Wes said. “Give the floor till Friday.”" },
          { t: 'p', text: "Teo had already turned to a clean page. He wrote across the top of it in capitals, and underlined it twice, and held it up: **D90 (L. ZHOU). A LOAN, NOT A GIFT.** “Nobody puts in a dollar,” he said. “A dollar is an insult.”" },
          { t: 'p', text: "By ten the next morning Dani was running it from the Center Desk like a strike fund, a coffee can by the sign-in binder and a strip of tape on the can in her capitals. “Sign for a package,” she told anybody from four who came past. “The package is his dignity.”" },
          { t: 'p', text: "By Friday the page said four hundred and twelve dollars from fourteen people. Forty of it was Sully’s, in two twenties, and nobody asked where it had come from, and Teo wrote it down without a pause and looked at it for a while after." },
          { t: 'p', text: "It was not six hundred. It was December. Lincoln kept the camera and owed fourteen people money, in a ledger, in Teo’s hand. “This is the first time,” he said, “that I have felt American.”" }
        ] },
      { tag: 'Jim’s money', text: "“I can cover it. My dad sends more than I use.”",
        fx: { stat: { 'lincoln.bond': -1, 'wes.want': -1 }, flag: { nikon: 'jim' }, log: "Wednesday. A camera, and who it belongs to." },
        blocks: [
          { t: 'p', text: "“I can cover it,” Wes said. “My dad sends more than I use.”" },
          { t: 'p', text: "Lincoln was very polite. That was how Wes knew." },
          { t: 'p', text: "“You are generous,” he said. “In Wenzhou we would now be related, and I would resent you for forty years.” He smiled, so it was a joke. “I accept. I am not stupid. I am only proud, and proud is cheaper.”" },
          { t: 'p', text: "He wrote a receipt on a page of his notebook, AMERICAN ROOMMATE QUESTIONS, in English and then in Chinese underneath, the characters very small and very straight. *Six hundred dollars. Forty dollars a month from January. Fifteen months.* He signed both. He tore it out and handed it to Wes, and it was real. Forty a month was real to him in a way it was not to the man who had sent the money." },
          { t: 'p', text: "It was a lobby in September again. A card held out to a man in a clean Carhartt, a device plant up in Warsaw, and a word Wes had said to his own father in front of people. He heard it one sentence too late. He folded the receipt into his wallet behind his student ID and did not know what else to do with it." }
        ] },
      { tag: 'His call', text: "“It’s yours to sell.”",
        fx: { flag: { nikon: 'sold' }, log: "Wednesday. A camera, and who it belongs to." },
        blocks: [
          { t: 'p', text: "“It’s yours to sell,” Wes said." },
          { t: 'p', text: "Lincoln nodded once, as at a correct answer on a quiz he had hoped would be harder." },
          { t: 'p', text: "He sold it Thursday at noon on the Union steps. The buyer was not the boy from the Dex but a smaller boy sent by him, an errand boy for a sophomore in a peacoat who stood forty feet away and did not come closer. Six hundred, in twenties, counted twice, once by each of them. The errand boy put the D90 over his shoulder by the strap without a lens cap and walked back up the hill toward a house with a porch full of furniture." },
          { t: 'p', text: "Lincoln came back to four lighter by a strap. He put his hands in the pockets of his moose sweatshirt. “Now I am a photographer with no camera,” he said. “This is called a critic.”" },
          { t: 'p', text: "The rice cooker stayed where it was. So did what was under it." }
        ] }
    ] },
    { t: 'p', text: "Teo unpaused. Sully found the pipe bomb and threw it at the wrong thing and called it, perfectly, against himself. Isaiah revived nothing. At eleven the orange peel went in the trash in one piece." },
    { t: 'card', kind: 'time', text: "11:40 PM" },
    { t: 'p', text: "Wes was coming back from the bathroom with a toothbrush when Tanner Hollis appeared in the doorway of the lounge, which had emptied." },
    { t: 'p', text: "He had a pocket Constitution in one hand. He had carried it all fall. Wes had come to understand it was how Tanner held his hands when there was nothing else to hold them with. He was in a Zeta pledge pullover, and his face was the face of a man who had walked the length of the hall to say a thing and had used every door of it to rehearse." },
    { t: 'p', text: "“Kincaid. You got a—”" },
    { t: 'p', text: "Wes waited. He took the toothbrush out of his mouth so there would be nothing between them but the hall." },
    { t: 'p', text: "Tanner looked at the gauze. He looked toward the end of the hall, at the stairwell door, toward three. His thumb went around the ring on his right hand, once, all the way." },
    { t: 'p', text: "“Have a good Thanksgiving, man.”" },
    { t: 'p', text: "“It’s Wednesday.”" },
    { t: 'p', text: "“I know what day it is.”" },
    { t: 'p', text: "He went back across the hall to his own door. It opened four inches for him, the way it opened for a person who did not want the room to see him come in, and it closed." }
  ],
  next: 'cut_court'
});
