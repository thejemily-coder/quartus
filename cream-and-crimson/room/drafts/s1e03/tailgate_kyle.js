PART('tailgate_kyle', {
  title: "Catcher",
  location: "The grass lots by Memorial Stadium",
  time: "Sat Sep 12, 2009 · 11:20 AM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "By twenty past eleven the hatch of the Odyssey had become a buffet, and the buffet had become a jurisdiction. Ellen ran it. Ham sandwiches in wax paper, the ends folded like hospital corners, in ranks of twelve in the cooler. And in the place of honor on the cargo carpet, still in its foil, Nonna’s lasagna. Ray Castellano had not stayed. He had left his mother’s pan and his son as collateral." },
    { t: 'p', text: "Little Ray was on loan. He had a paper plate and the air of a boy who had been told to be no trouble and was finding it easy, because there was so much ham." },
    { t: 'p', text: "The floor had found the van the way pigeons find a bench. Sully, brace and all, was teaching Teddy to hold a cornhole bag. “Flat. Like a pancake. Like you’re mad at it.” Teddy was mad at it. It went in. Sully limped a victory lap around somebody’s Buick. Lincoln was crouched with the Nikon over the next tailgate’s green-bean casserole, which its owner, a woman from Martinsville in a rhinestone IU sweatshirt, had allowed as if he were from the paper. “It has fried onions on top,” he told his notebook. “On purpose.”" },
    { t: 'p', text: "Isaiah and Teddy held a press conference on the bumper with a Gatorade for a microphone. “Isaiah. How are the legs?” “Legs feel good, Ted. Got to give a lot of credit to my rebounder.” Teddy disapproved of the rebounder, on the record." },
    { t: 'p', text: "Over the cooler, Jim and Teo found out that they both knew what a rotator cuff cost: Jim to the dollar, from the inside of one; Teo to the week, from his father, who had hung drywall through one for a whole winter in East Chicago because the other choice was not hanging drywall. Jim listened with his whole face. He did not reach for anything. Wes watched him not reach." },
    { t: 'p', text: "Somebody’s tailgate two rows over put on “Party in the U.S.A.,” and the floor sang it, all of it, at the volume of men who had not agreed to know the words. Everybody knew the bridge." },
    { t: 'p', text: "At 12:04 Dani came across the grass off shift, the polo untucked, his lanyard still around her neck. Ellen had a sandwich in her hand before Dani could open her mouth." },
    { t: 'p', text: "“I ate,” Dani said, holding it." },
    { t: 'p', text: "“Of course you did, honey.”" },
    { t: 'if', cond: "f.warsaw === 'quiet'", then: [
      { t: 'p', text: "She stayed on the far side of the hatch. She talked to Little Ray, and to Ellen, and to the lasagna. She had come for her brother and for the ham, and she let Wes see that, precisely, and not one thing more." }
    ], else: [
      { t: 'p', text: "She ate the sandwich in five bites, standing hip to hip with his mother, and told Ellen the lasagna was better cold, and Ellen agreed with her as if it had been a ruling." }
    ] },
    { t: 'p', text: "Nora found him at the back bumper. She had the old film camera out of the bag, and she photographed his hands on the cooler lid without asking, click and thumb-wind, the way she had photographed everything for a year." },
    { t: 'p', text: "“Who are you down here?”" },
    { t: 'p', text: "Her two-in-the-morning text from his first week, out loud now, with *there* turned into *here*. “Still working on it.”" },
    { t: 'p', text: "“She’s loud.”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“I like her.” Nora wound the film. “Don’t make it weird.”" },
    { t: 'p', text: "Forty seconds. Then, from thirty yards, across a whole lot of grills:" },
    { t: 'p', text: "“DUDE! *CATCHER!*”" },
    { t: 'p', text: "Ellen’s sandwich hand stopped in the air. Jim’s did not. Jim was a surgeon." },
    { t: 'p', text: "“Nora,” Ellen said, in the voice she used to ask for the salt, “take your brother to see the band.”" },
    { t: 'p', text: "Teddy had Nora by the sleeve before the sentence was over, because the drumline was warming up behind the stadium and there was nothing on earth he would rather see. Little Ray went with them because Teddy did. Nora did not look back. She let herself be towed." },
    { t: 'p', text: "Kyle Brandt arrived in a Carmel Baseball pullover with two beers in him and one in his hand. He hugged Wes and lifted him off the grass and set him down like a prize from a fair. “Mrs. K! Dr. K!” Ellen had taught him *Gatsby*. He had not read it. She said “Kyle” with every bit of that in it, and he heard none of it. He had always been loud and glad and blind in the same direction. He had always been a boy who wanted to show you things." },
    { t: 'p', text: "“Picture. Picture. My mom’ll kill me.” He pushed a little silver Canon PowerShot at the nearest person, who was Juice, and then he saw the lanyard. “Wait. Is this the girlfriend? Get in here, girlfriend.”" },
    { t: 'p', text: "He pulled Dani in by the elbow. She came the way you go into cold water, laughing at the size of the man doing it, and the pull put her under Wes’s arm because there was nowhere else for her to go." },
    { t: 'p', text: "The flash went off in broad daylight. Juice turned the camera around so they could see the little screen. Kyle, red-faced, mid-shout. Wes, caught turning toward the girl. Dani under his arm in his crimson lanyard, mid-laugh, head back. And at the left edge, out of focus, his mother, who was not looking at the camera. She was looking at her son." },
    { t: 'p', text: "“*Classic*,” said Kyle, and took the camera back, and kept going at the volume of a man in a parking lot. “Club tryouts are Monday, you should come catch, we need a— oh, dude. Holy— you remember *Mahler*? He’s *here.* Not him. His little brother. I saw him at the frat thing. Whatever happened with all that?”" },
    { t: 'p', text: "His mother’s face. His father’s stillness, which was his own stillness thirty-five years older and better practiced. And eight feet away, with half a sandwich, Dani, who had heard a surname, and stopped chewing, and put it somewhere." },
    { t: 'choice', id: 'e3c4_kyle', style: 'dialogue', prompt: "“Whatever happened with all that?”", options: [
      { tag: 'Steer', text: "Give him a job. “Kyle. Walk with me. Show me where club tryouts are.”",
        fx: { stat: { 'wes.exposure': 0 }, flag: { e3kyle: 'steered' }, log: "IU 23, Western Michigan 19. A photograph." },
        blocks: [
          { t: 'p', text: "“Kyle. Walk with me. Show me where club tryouts are.”" },
          { t: 'p', text: "Kyle went like a retriever. Somebody had asked him for something; it was the best thing that could happen to him. Forty yards down the row, by a Porta-John, out of earshot of anybody who mattered, Wes stopped walking." },
          { t: 'p', text: "“I do not talk about that. You are a good guy. Do not make me ask twice.”" },
          { t: 'p', text: "“Dude.” Kyle’s face did a whole season in a second. “Yeah. Totally. My bad.” He meant it. He would also forget it by Thursday. He clapped Wes on the back and pointed, accurately, at the intramural fields." }
        ] },
      { tag: 'Old times', text: "“Good to see you, man. It’s been a minute.”",
        fx: { stat: { 'wes.exposure': 2 }, flag: { e3kyle: 'oldtimes', juiceHeardPsycho: true }, log: "IU 23, Western Michigan 19. A photograph." },
        blocks: [
          { t: 'p', text: "“Good to see you, man. It’s been a minute.”" },
          { t: 'p', text: "He let Kyle be Kyle, because stopping him would have been a scene, and a scene was a thing people remembered. Kyle took it as an invitation. He addressed the tailgate at large." },
          { t: 'p', text: "“This guy. Went full *psycho* on a kid junior year, I never saw anything like it, and then, like, catches a two-hitter the next week—”" },
          { t: 'p', text: "He hadn’t. He had been off the team by then. Nobody corrected it." },
          { t: 'p', text: "Juice was still standing there with his hands out where the camera had been. He reached into the pocket of his hoodie, took out his glasses, unfolded them, and put them on." }
        ] },
      { tag: 'Walk away', text: "Walk. “I’m going to get ice.”",
        fx: { stat: { 'wes.want': -1, 'fatherSon': 1 }, flag: { e3kyle: 'left' }, log: "IU 23, Western Michigan 19. A photograph." },
        blocks: [
          { t: 'p', text: "“I’m going to get ice.”" },
          { t: 'p', text: "He left it lying in the grass and walked. Behind him his father stepped into the space where his son had been, and put a hand on Kyle’s shoulder, light, the hand of a man who knew to the ounce what a shoulder could take." },
          { t: 'p', text: "“Kyle. How’s your dad’s knee?”" },
          { t: 'p', text: "And Kyle told him, at length, with gestures. From the ice chest Wes watched his father nod at a meniscus. It was the first time he had ever seen him do it for him. He stood there with a bag of ice going to water in his hands and did not know where to put it." }
        ] }
    ] },
    { t: 'p', text: "Down the hill the drums started, the drumline running its cadence, and the whole lot turned toward the sound like a field of something toward the sun." },
    { t: 'p', text: "The game happened. IU 23, Western Michigan 19; two and oh." },
    { t: 'p', text: "The photograph went up at 4:52." },
    { t: 'phone', app: 'fb', owner: 'wes', items: [
      { kind: 'news', from: 'kyle', text: 'tagged **Dani Castellano** and you in a photo.', time: 'Today at 4:52pm' },
      { kind: 'photo', from: 'kyle', album: 'IU!!!!', text: "CATCHER IS AT IU!!! (and has a GIRLFRIEND??)", time: 'Today at 4:52pm',
        likes: ['sully','naveen','isaiah','lincoln','teo','tanner','k1','k2','k3','k4','k5','k6','k7','k8','k9','k10','k11','k12','k13','k14','k15','k16','k17','k18','k19','k20','k21','k22','k23','k24','k25'],
        comments: [
          { from: 'dani', text: "objection. assumes facts not in evidence.", time: '5:38pm' },
          { from: 'sully', text: "sustained.", time: '5:41pm' }
        ] }
    ] },
    { t: 'p', text: "Thirty-one likes by nine. The word was on the record now, in Kyle’s handwriting, before either of them had said it." },
    { t: 'if', cond: "f.warsaw === 'quiet'", then: [
      { t: 'p', text: "He read her comment twice and could not tell what kind of objection it was. That was the point of it, he thought. She was good." },
      { t: 'goto', scene: 'two_days' }
    ] },
    { t: 'goto', scene: 'ray_dock' }
  ]
});
