PART('party_usa', {
  title: "3 A.M.",
  location: "The HPER · the gym · the fire stairwell",
  time: 'Sun Nov 15, 2009 · 3:00 AM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "Three in the morning. Hour thirty-one. From the stage they had been promising one song since Friday night, the way you promise a child the park, and at three they played it." },
    { t: 'p', text: "It was ‘Party in the U.S.A.’ Two thousand people who could no longer feel their feet put their hands up, because the chorus said to. The balcony shook. Somebody’s mother, in a folding chair by the wall, had hers up too." },
    { t: 'p', text: "Dani had no voice left and was using it. She had been nice since about midnight, as forecast, and it was unsettling; she had said *excuse me* to a Dex. Teo had held out against this song for a day and a half on principle, and at the second chorus he gave in all at once, like a levee. Isaiah did the chorus from his chair, on Hannah’s stopwatch, arms only, and was better at it than anybody standing. Lincoln stood on a bleacher with a legal pad and scored the room. He showed Wes the page across forty heads. **STRONG AUDIENCE.**" },
    { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
      { t: 'p', text: "Wes danced *near.* He kept to his ten feet. He found that he was laughing. Then he found that he had been checking a bare wrist with his eyes all night, every few minutes, like a tongue going to a tooth. Then he found that both of those were true at once, and that nothing in the song minded." }
    ], else: [
      { t: 'if', cond: "f['incident.tier'] === 'C'", then: [
        { t: 'p', text: "Wes danced *near.* He kept to his ten feet. He had both hands against his chest, the splinted one inside the other, like something he was carrying for somebody. He found that he was laughing. Then he found that he had been checking a bare wrist with his eyes all night, every few minutes, like a tongue going to a tooth. Then he found that both of those were true at once, and that nothing in the song minded." }
      ], else: [
        { t: 'p', text: "Wes danced *near.* He kept to his ten feet. The right hand was taped, and he held it against his chest like something borrowed. He found that he was laughing. Then he found that he had been checking a bare wrist with his eyes all night, every few minutes, like a tongue going to a tooth. Then he found that both of those were true at once, and that nothing in the song minded." }
      ] }
    ] },
    { t: 'p', text: "At 3:20 she took him by the left sleeve and pulled him through the fire door." },
    { t: 'p', text: "It was the same stairwell, with the same caged bulb. She had glitter on her and thirty-one hours of sweat, and a ring of salt had dried into the bandana. She kissed him the way she had for eleven weeks, with both hands on his jaw. Her mouth was cold. It tasted of orange slices." },
    { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
      { t: 'p', text: "He kissed her back, and his hands went where they went. The small of her back, under the knot of the shirt. The back of her neck, under the bandana. He noticed them go. He had spent a day and a night not sure they would." },
      { t: 'p', text: "Dani noticed too. “There they are,” she said, against his mouth. “I been wondering did you leave ’em over there.”" },
      { t: 'p', text: "He picked her up. It was not difficult. Her back went against the painted block, and her legs went around his waist, and her sneakers crossed behind him." },
      { t: 'p', text: "“Oh, thank God. That’s the first time my feet been off a floor since Friday. Don’t you dare put me down.”" },
      { t: 'p', text: "He did not put her down. He held her there with one arm and his hips. She pulled the drawstring of her shorts herself and put his other hand where she wanted it. She was slick, and hot, and her whole body jumped when he touched her clit. He pushed two fingers up into her and kept his thumb where it was. She got a fistful of his hair. She put her open mouth on his neck and breathed there, and rode his hand in short hard rolls, and told him *there,* and then told him nothing at all." },
      { t: 'p', text: "The bass came through the fire door. Somewhere above them another door opened, and shut again, quickly." },
      { t: 'p', text: "“Witness,” Dani said, into his throat. She did not stop. Neither did he." },
      { t: 'p', text: "She came with her teeth in the collar of his shirt and her heels digging into the backs of his legs. She clenched on his fingers, four times, five. The sound she made was hoarse, with nothing left behind it. Then she hung on him with all her weight and laughed." },
      { t: 'p', text: "“Carmel. I can’t feel my feet and I just saw God. Is that the marathon? Is that what they been selling?”" },
      { t: 'p', text: "“It’s for the kids.”" },
      { t: 'p', text: "“Don’t.” She was shaking with it. “Don’t, I’ll pee.”" },
      { t: 'p', text: "They missed the four o’clock line dance. She said she had always hated that dance. She did the five o’clock with every count in the right place, ten feet off, and on the clap she looked over at him and did not look away." }
    ], else: [
      { t: 'p', text: "He kissed her back. He meant it." },
      { t: 'p', text: "And then his hands would not go where they went." },
      { t: 'if', cond: "f['incident.tier'] === 'C'", then: [
        { t: 'p', text: "They knew the way. The small of her back, under the knot of the shirt. The back of her neck, under the bandana. They had gone there every night since August without being sent. Tonight they stayed against his own chest, one inside the other. The right could not. The left would not." },
        { t: 'p', text: "He was standing in a stairwell with a girl he was crazy about. He could not put his hands on her, twenty-six hours after he had put them on a man." }
      ], else: [
        { t: 'p', text: "They knew the way. The small of her back, under the knot of the shirt. The back of her neck, under the bandana. They had gone there every night since August without being sent. Tonight they hung. The right one could not. The left one would not." },
        { t: 'p', text: "He was standing in a stairwell with a girl he was crazy about. He could not put his hands on her, twenty-six hours after he had put one on a man." }
      ] },
      { t: 'p', text: "She felt it. Of course she did. She did not make it a thing. She took half a step back, far enough to see him. She set her own hands flat on his chest, and one of them covered the taped one." },
      { t: 'p', text: "“Hey. I ain’t asking for ’em back yet. I’m just standing here.”" },
      { t: 'p', text: "“Dani—”" },
      { t: 'p', text: "“Nope. Standing. It’s a marathon. It’s the whole *point.*”" },
      { t: 'p', text: "They stood. The bass came through the fire door. Her hands went up and down with his breathing. After a while she began to sway a little, on the beat. It was not dancing. It was how you would rock a stroller with your foot. He swayed too. Nobody had been this near him all day." },
      { t: 'p', text: "“I keep waiting for it to feel like I did something to you,” he said." },
      { t: 'p', text: "“You didn’t do nothing to me. You did it to a guy who had a kid by the neck.” She patted the back of his taped hand twice, lightly, the way you check a stove. “These’ll come back. They know where I live.”" },
      { t: 'p', text: "At four they went back out for the line dance. She did every count of it ten feet off, and on the clap she looked over." }
    ] },
    { t: 'p', text: "Five o’clock. Juice had gone to sleep on his feet at the first-aid corner, with his forehead on Hannah Reyes’s shoulder. She had let him. She was filling out a form on a clipboard, around him, with her elbow held out so as not to wake him." },
    { t: 'if', cond: "f.sullyHurt", then: [
      { t: 'p', text: "Sully’s knee was under a bag of ice in a bed on Jordan Avenue. She had been to it at midnight, on her own break, and she would go again at eight." }
    ], else: [
      { t: 'p', text: "Sully was in a bed on Jordan Avenue with a dog lying across the door. She had been over at midnight, on her own break, and he had asked her to look at his eyes before she asked. She would go again at eight." }
    ] },
    { t: 'p', text: "Wes looked at Juice. Hannah looked at Wes looking." },
    { t: 'p', text: "“Expected value,” she said. She turned a page without moving the shoulder. “Still worth it, apparently.”" }
  ],
  next: 'cut_babcia'
});
